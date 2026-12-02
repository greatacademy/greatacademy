import { decryptSecret } from "@ga/api";
import { MAX_TALK_SECONDS, spokenWords } from "@ga/content";
import { type Db, type NewCall, prices, providers, recordCalibration, recordCalls } from "@ga/db";
import {
  type Configured,
  type CriterionDef,
  callCost,
  criterionKey,
  familyOf,
  type ProviderConfig,
  readWav,
  type SpeechConfig,
  SpeechFailed,
  type SpeechProvider,
  speechProvider,
  spokenCriterion,
} from "@ga/judge";

import { type GoldText, goldLabels } from "./gold.ts";
import { openRoute, pool, type Usage } from "./route.ts";
import { wordErrors } from "./speech.ts";

/** MIN_SPOKEN_LABELS is how many labels a spoken run must compare before its judge's route can pass it (*starting*). */
export const MIN_SPOKEN_LABELS = 300;

/**
 * MIN_SPOKEN is the share of labels on which a judge's route must give the same verdict on what was heard as on what
 * was written (*starting*): the recognizer may not change the result.
 */
export const MIN_SPOKEN = 0.95;

/** SPOKEN_TRIES is how many times a talk is sent while the speech service says it is busy (429), waiting longer each time. */
const SPOKEN_TRIES = 6;

/**
 * SpokenClip is one talk of a gold set said by a synthetic voice: the gold text it says, by id, and the voice, so that
 * a report can tell which voices the recognizer heard worst.
 */
export interface SpokenClip {
  readonly id: string;
  /** text is the id of the gold text the clip says. */
  readonly text: string;
  /** audio is the path of a WAV of 16 kHz mono 16-bit PCM. */
  readonly audio: string;
  readonly voice: string;
}

/** parseSpokenSet reads a spoken set in JSON Lines, one SpokenClip per line, and throws naming the first bad line. */
export function parseSpokenSet(jsonl: string): SpokenClip[] {
  const out: SpokenClip[] = [];
  const seen = new Set<string>();
  jsonl.split("\n").forEach((line, i) => {
    if (!line.trim()) return;
    const bad = (why: string) => new Error(`line ${i + 1}: ${why}`);
    let v: Record<string, unknown>;
    try {
      v = JSON.parse(line) as Record<string, unknown>;
    } catch {
      throw bad("not JSON");
    }
    for (const k of ["id", "text", "audio", "voice"] as const) if (typeof v[k] !== "string" || !v[k]) throw bad(`no ${k}`);
    if (seen.has(v.id as string)) throw bad(`id ${v.id} repeats`);
    seen.add(v.id as string);
    out.push({ id: v.id as string, text: v.text as string, audio: v.audio as string, voice: v.voice as string });
  });
  return out;
}

/**
 * sampleTalks picks n texts of a gold set to be spoken, spread evenly: the texts of each topic, named by the id before
 * its last dash, taken in turn, so that every topic and every quality of text is heard.
 */
export function sampleTalks(set: readonly GoldText[], n: number): GoldText[] {
  const byTopic = new Map<string, GoldText[]>();
  for (const t of set) {
    const topic = t.id.slice(0, t.id.lastIndexOf("-"));
    byTopic.set(topic, [...(byTopic.get(topic) ?? []), t]);
  }
  const lists = [...byTopic.values()];
  const out: GoldText[] = [];
  for (let i = 0; out.length < n && lists.some((l) => i < l.length); i++)
    for (const l of lists) if (i < l.length && out.length < n) out.push(l[i]!);
  return out;
}

/**
 * addNoise mixes white noise into 16-bit samples at a signal-to-noise ratio in decibels, as a room behind a learner
 * would; the noise follows its seed, so that a clip is made the same way each time.
 */
export function addNoise(samples: Int16Array, snrDb: number, seed: number): Int16Array {
  let power = 0;
  for (const x of samples) power += x * x;
  const rms = Math.sqrt(power / Math.max(1, samples.length));
  const scale = rms / 10 ** (snrDb / 20);
  let s = seed >>> 0 || 1;
  const uniform = () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return (s >>> 0) / 0x1_0000_0000;
  };
  const out = new Int16Array(samples.length);
  // Uniform noise on [-√3, √3] has a power of one.
  for (const [i, x] of samples.entries())
    out[i] = Math.max(-32768, Math.min(32767, Math.round(x + scale * Math.sqrt(3) * (2 * uniform() - 1))));
  return out;
}

/** SpokenRun names the speech route that hears the talks, the judgment route that judges them, and the clips. */
export interface SpokenRun {
  readonly speech: { readonly providerId: string; readonly model: string; readonly language: string };
  readonly judge: { readonly providerId: string; readonly model: string; readonly promptVersion: string };
  readonly clips: readonly SpokenClip[];
  /** set is the gold set the clips say; each clip's text is judged as written and as heard on its gold criteria. */
  readonly set: readonly GoldText[];
  readonly criteria: readonly CriterionDef[];
  readonly aiKeysSecret: string;
  /** read reads a clip's audio. */
  readonly read: (path: string) => Uint8Array;
  readonly concurrency?: number;
  readonly minLabels?: number;
  /** hear builds the speech provider; tests pass a fake. */
  readonly hear?: (config: SpeechConfig) => SpeechProvider;
  /** connect builds the model client; tests pass one backed by pi-ai's faux provider. */
  readonly connect?: (config: ProviderConfig, model: string) => Configured;
  /** wait waits a number of milliseconds before a clip is sent again; tests pass one that does not. */
  readonly wait?: (ms: number) => Promise<void>;
}

/** SpokenReport is what a spoken run measured and stored. */
export interface SpokenReport {
  readonly judge: string;
  readonly clips: number;
  readonly labels: number;
  /** same is how many labels got the same verdict on what was heard as on what was written. */
  readonly same: number;
  readonly passed: boolean;
  /** wordErrorRate is the words heard wrong over the words said, over every clip heard. */
  readonly wordErrorRate: number;
  /** changed are the clips whose verdict moved, with the criteria it moved on. */
  readonly changed: readonly { readonly id: string; readonly voice: string; readonly keys: readonly string[] }[];
  /** failed are the clips not heard or not judged, with the reason; each of their labels counts as changed. */
  readonly failed: readonly { readonly id: string; readonly reason: string }[];
  readonly seconds: number;
  /** cost is of the speech and the judgment calls together, at their prices in the console. */
  readonly cost: number;
  readonly usage: Usage;
}

/**
 * runSpokenCalibration checks a judge's route end to end: each clip is heard whole by the speech route, as a learner's
 * talk is, and its text is judged on each of its gold criteria twice, as written and as heard. The route passes when at
 * least MIN_SPOKEN_LABELS labels were compared and at least MIN_SPOKEN of them got the same verdict; a clip not heard or
 * not judged counts against it on every criterion. The result is recorded as the calibration `spoken:<judge>` of the
 * judge's route, which a judge whose texts are heard needs before it serves (HEARD_JUDGES), and every call as a
 * calibration call with its cost.
 */
export async function runSpokenCalibration(db: Db, run: SpokenRun, at: Date): Promise<SpokenReport> {
  const judge = familyOf(run.judge.promptVersion);
  const own = run.criteria.filter((c) => c.judge === judge);
  const keys = new Set(own.map(criterionKey));
  const texts = new Map(run.set.map((t) => [t.id, t]));
  const stray = run.clips.filter((c) => !texts.has(c.text)).map((c) => c.text);
  if (stray.length) throw new Error(`clips of texts not in the set: ${stray.slice(0, 5).join(", ")}`);
  // A text is compared on the criteria where it has a gold label: those not settled as ambiguous.
  const gold = goldLabels([...new Set(run.clips.map((c) => texts.get(c.text)!))], keys);
  const labelled = new Map<string, CriterionDef[]>();
  for (const c of own)
    for (const item of gold.byKey.get(criterionKey(c)) ?? []) labelled.set(item.text.id, [...(labelled.get(item.text.id) ?? []), c]);

  const p = (await providers(db)).find((x) => x.id === run.speech.providerId);
  if (!p) throw new Error(`no provider ${run.speech.providerId}`);
  if (!p.keyCipher) throw new Error(`provider ${p.name} has no key`);
  const provider = (run.hear ?? speechProvider)({ baseUrl: p.baseUrl, apiKey: await decryptSecret(run.aiKeysSecret, p.keyCipher) });
  const price = (await prices(db)).find((x) => x.providerId === p.id && x.model === run.speech.model);
  const route = await openRoute(db, run.judge, run.aiKeysSecret, at, run.connect);
  const wait = run.wait ?? ((ms: number) => new Promise<void>((done) => setTimeout(done, ms)));

  const calls: NewCall[] = [];
  const changed: { id: string; voice: string; keys: string[] }[] = [];
  const failed: { id: string; reason: string }[] = [];
  let labels = 0;
  let same = 0;
  let seconds = 0;
  let speechCost = 0;
  let said = 0;
  let wrongWords = 0;
  await pool(run.clips.length, run.concurrency ?? 2, async (i) => {
    const clip = run.clips[i]!;
    const text = texts.get(clip.text)!;
    const criteria = labelled.get(text.id) ?? [];
    labels += criteria.length;
    const lost = (reason: string) => {
      failed.push({ id: clip.id, reason });
      changed.push({ id: clip.id, voice: clip.voice, keys: criteria.map(criterionKey) });
    };
    const bytes = run.read(clip.audio);
    let length: number;
    try {
      length = readWav(bytes, MAX_TALK_SECONDS).seconds;
    } catch (e) {
      return lost(e instanceof Error ? e.message : "not-wav");
    }
    seconds += length;
    const cost = price ? callCost({ input: length, output: 0 }, price) : 0;
    const call = (ok: boolean): NewCall => ({
      providerId: p.id,
      model: run.speech.model,
      use: "calibration",
      learnerId: null,
      inputTokens: Math.ceil(length),
      outputTokens: 0,
      cost,
      ok,
      at,
    });
    let heard: string;
    try {
      for (let k = 1; ; k++) {
        try {
          heard = (await provider.hear({ wav: bytes, language: run.speech.language, seconds: length, whole: true })).text;
          break;
        } catch (e) {
          if (!(e instanceof SpeechFailed && e.reason === "status-429") || k === SPOKEN_TRIES) throw e;
          await wait(1000 * 2 ** k);
        }
      }
      calls.push(call(true));
      speechCost += cost;
    } catch (e) {
      calls.push(call(false));
      speechCost += cost;
      return lost(e instanceof SpeechFailed ? e.reason : "error");
    }
    const words = spokenWords(text.text);
    said += words.length;
    wrongWords += wordErrors(words, spokenWords(heard));
    const moved: string[] = [];
    for (const c of criteria) {
      const [written, spoken] = await Promise.all([route.label(text.task, c, text.text), route.label(text.task, c, heard)]);
      if ("met" in written && "met" in spoken && written.met === spoken.met) same++;
      else moved.push(criterionKey(c));
      const reason = !("met" in written) ? written.reason : !("met" in spoken) ? spoken.reason : undefined;
      if (reason) failed.push({ id: clip.id, reason: `${criterionKey(c)}: ${reason}` });
    }
    if (moved.length) changed.push({ id: clip.id, voice: clip.voice, keys: moved });
  });
  await recordCalls(db, calls);
  await route.record();

  const passed = labels >= (run.minLabels ?? MIN_SPOKEN_LABELS) && same / labels >= MIN_SPOKEN;
  await recordCalibration(db, {
    criterion: spokenCriterion(judge),
    providerId: run.judge.providerId,
    model: run.judge.model,
    promptVersion: run.judge.promptVersion,
    measured: labels ? same / labels : 0,
    bar: MIN_SPOKEN,
    passed,
    at,
  });
  const sorted = <T extends { id: string }>(xs: T[]) => xs.sort((a, b) => a.id.localeCompare(b.id));
  return {
    judge,
    clips: run.clips.length,
    labels,
    same,
    passed,
    wordErrorRate: said ? wrongWords / said : 0,
    changed: sorted(changed),
    failed: sorted(failed),
    seconds,
    cost: speechCost + route.usage.cost,
    usage: route.usage,
  };
}

const pct = (x: number) => `${(x * 100).toFixed(1)}%`;

/** renderSpokenReport writes a report in Markdown, naming clips by id only. */
export function renderSpokenReport(
  r: SpokenReport,
  route: { speechName: string; speechModel: string; judgeName: string; judgeModel: string; promptVersion: string },
): string {
  const lines = [
    `# Spoken calibration of ${r.judge}`,
    "",
    `Heard by: ${route.speechName}, ${route.speechModel}. Judged by: ${route.judgeName}, ${route.judgeModel}, prompt ${route.promptVersion}`,
    "",
    `Same verdict as written on ${r.same} of ${r.labels} labels in ${r.clips} clips: ${r.labels ? pct(r.same / r.labels) : "none"} against ${pct(MIN_SPOKEN)}. ` +
      (r.passed ? "Passed." : r.labels < MIN_SPOKEN_LABELS ? `Not passed: fewer than ${MIN_SPOKEN_LABELS} labels.` : "Not passed."),
    `Word error rate: ${pct(r.wordErrorRate)}. Audio: ${Math.round(r.seconds)} seconds. Cost: $${r.cost.toFixed(4)}.`,
  ];
  if (r.changed.length) lines.push("", "Verdict moved on:", ...r.changed.map((c) => `- ${c.id} (${c.voice}): ${c.keys.join(", ")}`));
  if (r.failed.length) lines.push("", `Not heard or not judged: ${r.failed.map((f) => `${f.id} (${f.reason})`).join(", ")}`);
  return `${lines.join("\n")}\n`;
}
