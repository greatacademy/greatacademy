import { decryptSecret } from "@ga/api";
import { type Heard, heardResponse, referencePhrases, speechChecker, spokenWords } from "@ga/content";
import { type Db, type NewCall, prices, providers, recordCalibration, recordCalls } from "@ga/db";
import { callCost, readWav, type SpeechConfig, SpeechFailed, type SpeechProvider, speechProvider } from "@ga/judge";

import { type Agreement, agreement } from "./agreement.ts";

/** MIN_CLIPS is how many recordings a speech route needs to be tested on before it can pass (*starting*). */
export const MIN_CLIPS = 200;

/**
 * MIN_KEPT is the share of sentences with an error a speech-to-text route must
 * hear so that the checker still marks them wrong, and of correct sentences so
 * that it marks them right, to hear answers aloud (*starting*).
 */
export const MIN_KEPT = 0.95;

/** RETRIED are the failures of a speech service that a calibration tries again, after a wait. */
const RETRIED = new Set(["status-429", "status-401"]);

/**
 * MIN_CAUGHT is the share of clips read with one sound changed that a pronunciation route, at the checker's low bar,
 * must mark wrong (*starting*): below MIN_KEPT, since rejecting an accented learner who was right matters more than
 * missing one changed sound.
 */
export const MIN_CAUGHT = 0.8;

/**
 * ZH_MIN_KEPT and ZH_MIN_CAUGHT are the bars of pronunciation in Chinese, lenient by the owner's choice: a reading right
 * is failed almost never, in each group of speakers (people, synthetic voices) and of lengths (two characters or fewer,
 * three or more), and at least a quarter of the clips changed, in each group of lengths, fail.
 */
export const ZH_MIN_KEPT = 0.97;
export const ZH_MIN_CAUGHT = 0.25;

/** lengthOf groups a clip by its reference: "word" for two Han characters or fewer, else "text". */
const lengthOf = (c: SpeechClip) => (((c.reference ?? c.said).match(/\p{Script=Han}/gu) ?? []).length <= 2 ? "word" : "text");

/** MAX_WER is the share of words a speech-to-text route may get wrong in recordings said correctly (*starting*). */
export const MAX_WER = 0.05;

/** TRIES is how many times a clip is sent while the service says it is busy (429), waiting longer each time. */
export const TRIES = 6;

/** MAX_CLIP_SECONDS is the longest recording a set may hold, as long as the longest a learner may send. */
const MAX_CLIP_SECONDS = 60;

/**
 * SpeechClip is one recording of a speech set: what was said in it, word for
 * word with its errors, and for pronunciation, the text the speaker meant to
 * say and whether it was said well enough: by how the clip was made, or by two
 * people's judgment.
 */
export interface SpeechClip {
  readonly id: string;
  /** audio is the path of a WAV of 16 kHz mono 16-bit PCM. */
  readonly audio: string;
  readonly said: string;
  /** source says who speaks: "person" or "synthetic"; a report counts each. */
  readonly source: "person" | "synthetic";
  readonly reference?: string;
  readonly ratings?: readonly [boolean, boolean];
  /** label tells, for pronunciation, how a synthetic clip was made: read right (true), or with one sound changed (false). */
  readonly label?: boolean;
}

/** parseSpeechSet reads a speech set in JSON Lines, one SpeechClip per line, and throws naming the first bad line. */
export function parseSpeechSet(jsonl: string): SpeechClip[] {
  const out: SpeechClip[] = [];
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
    if (typeof v.id !== "string" || !v.id) throw bad("no id");
    if (seen.has(v.id)) throw bad(`id ${v.id} repeats`);
    if (typeof v.audio !== "string" || !v.audio) throw bad("no audio");
    if (typeof v.said !== "string" || spokenWords(v.said).length === 0) throw bad("no said");
    if (v.source !== "person" && v.source !== "synthetic") throw bad('source is "person" or "synthetic"');
    if (v.reference !== undefined && typeof v.reference !== "string") throw bad("reference is a text");
    const r = v.ratings;
    if (r !== undefined && (!Array.isArray(r) || r.length !== 2 || r.some((x) => typeof x !== "boolean")))
      throw bad("ratings are two booleans");
    if (v.label !== undefined && typeof v.label !== "boolean") throw bad("label is true or false");
    seen.add(v.id);
    out.push({
      id: v.id,
      audio: v.audio,
      said: v.said,
      source: v.source,
      ...(typeof v.reference === "string" && { reference: v.reference }),
      ...(r !== undefined && { ratings: r as [boolean, boolean] }),
      ...(typeof v.label === "boolean" && { label: v.label }),
    });
  });
  return out;
}

/** wordErrors is how many words must change, be added or dropped to turn one list into another. */
export function wordErrors(said: readonly string[], heard: readonly string[]): number {
  let row = Array.from({ length: heard.length + 1 }, (_, j) => j);
  for (let i = 1; i <= said.length; i++) {
    const next = [i];
    for (let j = 1; j <= heard.length; j++)
      next.push(Math.min(row[j]! + 1, next[j - 1]! + 1, row[j - 1]! + (said[i - 1] === heard[j - 1] ? 0 : 1)));
    row = next;
  }
  return row[heard.length]!;
}

/** SpeechRun names the speech route to test, the language and the set. */
export interface SpeechRun {
  readonly use: "stt" | "pronunciation";
  readonly language: string;
  readonly providerId: string;
  readonly model: string;
  readonly clips: readonly SpeechClip[];
  readonly aiKeysSecret: string;
  /** read reads a clip's audio. */
  readonly read: (path: string) => Uint8Array;
  readonly concurrency?: number;
  readonly minClips?: number;
  /** hear builds the speech provider; tests pass a fake. */
  readonly hear?: (config: SpeechConfig) => SpeechProvider;
  /** wait waits a number of milliseconds before a clip is sent again; tests pass one that does not. */
  readonly wait?: (ms: number) => Promise<void>;
}

/** SpeechReport is what a speech run measured and stored for one criterion. */
export interface SpeechReport {
  readonly criterion: string;
  readonly clips: number;
  readonly people: number;
  /** verbatim is the share of clips heard word for word; wordErrorRate the words wrong over the words said. */
  readonly verbatim: number;
  readonly wordErrorRate: number;
  /**
   * kept is, for stt-verbatim, the share of clips with an error that the checker still marks wrong as heard, and
   * accepted the share of correct clips it marks right. For stt, kept is the share of clips with an error, heard with
   * the sentence meant as phrases and read against it, that are still marked wrong: what the phrases hide.
   */
  readonly kept?: number;
  /** accepted is, for stt-verbatim, the share of correct clips marked right; for pronunciation labeled by construction, the share of clips read right that pass. */
  readonly accepted?: number;
  /** caught is, for pronunciation labeled by construction, the share of clips read with one sound changed that fail. */
  readonly caught?: number;
  /** groups are, for pronunciation in Chinese, each group's share: of its clips read right passed, or changed failed. */
  readonly groups?: readonly { readonly name: string; readonly clips: number; readonly share: number }[];
  /** corrected are the ids of clips whose errors were heard as the correct sentence: the silent correction E4.5 looks for. */
  readonly corrected: readonly string[];
  /** agreement compares, for pronunciation, the checker's verdicts on what was heard with the people's ratings. */
  readonly agreement?: Agreement;
  readonly failed: readonly { readonly id: string; readonly reason: string }[];
  readonly seconds: number;
  readonly cost: number;
  readonly passed: boolean;
}

/** hasError tells whether a clip says something other than what its speaker meant: a sentence with an error in it. */
const hasError = (c: SpeechClip) => !!c.reference && spokenWords(c.reference).join(" ") !== spokenWords(c.said).join(" ");

/** readRight tells whether the checker would accept what was heard as the sentence given read aloud. */
const readRight = (heard: Heard, sentence: string) =>
  speechChecker.check({ mode: "read", reference: sentence }, heardResponse(heard)).correct;

/** judgedRight tells whether the checker would accept what was heard as an answer whose one accepted sentence is given. */
const judgedRight = (heard: Heard, sentence: string) =>
  speechChecker.check({ mode: "say", accept: [sentence] }, heardResponse(heard)).correct;

/**
 * runSpeechCalibration has a speech route hear every clip of a set and records
 * the calibrations it measures, passed or not, which the console needs before
 * it sets a speech route live. Speech-to-text hears every clip twice and is
 * measured twice. Heard as repeating and reading aloud hear, with the sentence
 * meant as phrases (referencePhrases), it records `stt:<language>`, passed when
 * at least MIN_CLIPS said correctly were heard with a word error rate of at most
 * MAX_WER and, when the set holds clips with an error, MIN_KEPT of those read
 * against the sentence meant are still marked wrong, so that the phrases do not
 * hide a word read wrong. Heard alone, it also records
 * `stt-verbatim:<language>`, what answering aloud needs, since a service that
 * hears "She go" as "She goes" would pass a wrong answer: each clip is checked
 * as heard against the sentence its speaker meant, as a spoken answer is, and
 * the criterion passes when at least MIN_CLIPS of each kind were heard, and
 * MIN_KEPT of those with an error are still marked wrong and MIN_KEPT of the
 * correct ones right. An error heard as another error ("She go" as "She
 * goes") keeps the verdict and counts as kept; word for word is reported too. Pronunciation (`pronunciation:<language>`) needs
 * clips labeled by how they were made, and passes when the speech checker, at its low bar, passes MIN_KEPT of those read
 * right and fails MIN_CAUGHT of those read with one sound changed; on clips rated by two people instead, it passes when
 * the checker's verdicts agree with them as the people agree with each other. A clip the
 * route could not hear counts against it. Every call is recorded as a
 * calibration call with its cost.
 */
export async function runSpeechCalibration(db: Db, run: SpeechRun, at: Date): Promise<SpeechReport[]> {
  const clips = run.use === "pronunciation" ? run.clips.filter((c) => c.reference && (c.ratings || c.label !== undefined)) : run.clips;
  if (clips.length === 0) throw new Error(`no clip of the set serves ${run.use}:${run.language}`);
  const p = (await providers(db)).find((x) => x.id === run.providerId);
  if (!p) throw new Error(`no provider ${run.providerId}`);
  if (!p.keyCipher) throw new Error(`provider ${p.name} has no key`);
  const provider = (run.hear ?? speechProvider)({ baseUrl: p.baseUrl, apiKey: await decryptSecret(run.aiKeysSecret, p.keyCipher) });
  const price = (await prices(db)).find((x) => x.providerId === p.id && x.model === run.model);
  const calls: NewCall[] = [];
  const heardWords: (string[] | undefined)[] = new Array(clips.length);
  const heardAs: (Heard | undefined)[] = new Array(clips.length);
  // Speech-to-text hears each clip again as repeating and reading aloud hear it: with the text meant as phrases.
  const guided = run.use === "stt";
  const guidedWords: (string[] | undefined)[] = new Array(clips.length);
  const guidedAs: (Heard | undefined)[] = new Array(clips.length);
  const verdicts: (boolean | undefined)[] = new Array(clips.length);
  const failed: { id: string; reason: string }[] = [];
  let seconds = 0;
  let next = 0;
  const worker = async () => {
    while (next < clips.length) {
      const i = next++;
      const clip = clips[i]!;
      let wav: { seconds: number };
      const bytes = run.read(clip.audio);
      try {
        wav = readWav(bytes, MAX_CLIP_SECONDS);
      } catch (e) {
        failed.push({ id: clip.id, reason: e instanceof Error ? e.message : "not-wav" });
        continue;
      }
      seconds += wav.seconds;
      const cost = price ? callCost({ input: wav.seconds, output: 0 }, price) : 0;
      const call = (ok: boolean): NewCall => ({
        providerId: p.id,
        model: run.model,
        use: "calibration",
        learnerId: null,
        inputTokens: Math.ceil(wav.seconds),
        outputTokens: 0,
        cost,
        ok,
        at,
      });
      const wait = run.wait ?? ((ms: number) => new Promise<void>((done) => setTimeout(done, ms)));
      const hear = async (phrases?: readonly string[]) => {
        for (let k = 1; ; k++) {
          try {
            return await provider.hear({
              wav: bytes,
              language: run.language,
              seconds: wav.seconds,
              ...(run.use === "pronunciation" && clip.reference && { reference: clip.reference }),
              ...(phrases && { phrases }),
            });
          } catch (e) {
            // Azure answers a busy key with 429 and, now and then, 401; both pass, and a wrong key fails every try.
            if (!(e instanceof SpeechFailed && RETRIED.has(e.reason)) || k === TRIES) throw e;
            await wait(1000 * 2 ** k);
          }
        }
      };
      try {
        const heard = await hear();
        calls.push(call(true));
        heardWords[i] = spokenWords(heard.lexical ?? heard.text);
        heardAs[i] = heard;
        if (clip.reference) {
          // The checker's own bar for the reference.
          const expected = { mode: "read", reference: clip.reference };
          verdicts[i] = speechChecker.check(expected, heardResponse(heard)).correct;
        }
      } catch (e) {
        calls.push(call(false));
        failed.push({ id: clip.id, reason: e instanceof SpeechFailed ? e.reason : "error" });
        continue;
      }
      if (!guided) continue;
      try {
        const heard = await hear(referencePhrases(clip.reference ?? clip.said));
        calls.push(call(true));
        guidedWords[i] = spokenWords(heard.lexical ?? heard.text);
        guidedAs[i] = heard;
      } catch (e) {
        calls.push(call(false));
        failed.push({ id: `${clip.id} (with phrases)`, reason: e instanceof SpeechFailed ? e.reason : "error" });
      }
    }
  };
  await Promise.all(Array.from({ length: Math.max(1, run.concurrency ?? 4) }, worker));
  await recordCalls(db, calls);

  const minClips = run.minClips ?? MIN_CLIPS;
  const cost = calls.reduce((n, c) => n + c.cost, 0);
  const index = new Map(clips.map((c, i) => [c.id, i]));
  const judged = (criterion: string) => criterion.startsWith("stt-verbatim:");
  const measure = async (criterion: string, part: readonly SpeechClip[]): Promise<SpeechReport> => {
    // stt is measured as repeating and reading hear: with phrases; stt-verbatim and pronunciation as heard alone.
    const withPhrases = criterion.startsWith("stt:");
    const words_ = withPhrases ? guidedWords : heardWords;
    const as_ = withPhrases ? guidedAs : heardAs;
    let errors = 0;
    let words = 0;
    let verbatim = 0;
    let kept = 0;
    let accepted = 0;
    const corrected: string[] = [];
    for (const clip of part) {
      const said = spokenWords(clip.said);
      const heard = words_[index.get(clip.id)!];
      // A clip not heard is marked neither way: it counts against the route.
      const as = as_[index.get(clip.id)!];
      if (hasError(clip)) {
        // Read against the sentence meant, a clip with an error must still be marked wrong.
        const right = as && (withPhrases ? readRight(as, clip.reference!) : judgedRight(as, clip.reference!));
        if (as && !right) kept++;
        else if (as) corrected.push(clip.id);
        if (withPhrases) continue;
      } else if (as && judgedRight(as, clip.said)) accepted++;
      words += said.length;
      errors += heard ? wordErrors(said, heard) : said.length;
      if (heard && heard.join(" ") === said.join(" ")) verbatim++;
    }
    const errorClips = part.filter(hasError).length;
    const rightClips = part.length - errorClips;
    const share = verbatim / (withPhrases ? rightClips || 1 : part.length);
    const keptShare = errorClips ? kept / errorClips : 0;
    const acceptedShare = rightClips ? accepted / rightClips : 0;
    const wer = words ? errors / words : 0;
    // Pronunciation labeled by construction: what is read right must pass, and what has a sound changed must fail.
    const labeled = run.use === "pronunciation" && part.every((c) => c.label !== undefined);
    const verdictOf = (c: SpeechClip) => verdicts[index.get(c.id)!];
    const made = part.filter((c) => c.label === true);
    const changed = part.filter((c) => c.label === false);
    // In Chinese, the least share among the groups of speakers and lengths, each judged apart.
    const lenient = run.language.startsWith("zh");
    const groups = (of: readonly SpeechClip[], by: (c: SpeechClip) => string) => {
      const out = new Map<string, SpeechClip[]>();
      for (const c of of) out.set(by(c), [...(out.get(by(c)) ?? []), c]);
      return [...out.values()];
    };
    const least = (of: readonly SpeechClip[][], ok: (c: SpeechClip) => boolean) =>
      of.length ? Math.min(...of.map((g) => g.filter(ok).length / g.length)) : 0;
    const named: { name: string; clips: number; share: number }[] = [];
    if (lenient) {
      for (const g of groups(made, (c) => `${c.source} ${lengthOf(c)}`))
        named.push({
          name: `read right, ${g[0]!.source}, ${lengthOf(g[0]!)}`,
          clips: g.length,
          share: least([g], (c) => verdictOf(c) === true),
        });
      for (const g of groups(changed, lengthOf))
        named.push({ name: `changed, ${lengthOf(g[0]!)}`, clips: g.length, share: least([g], (c) => verdictOf(c) === false) });
    }
    const madeShare = lenient
      ? least(
          groups(made, (c) => `${c.source} ${lengthOf(c)}`),
          (c) => verdictOf(c) === true,
        )
      : least([made], (c) => verdictOf(c) === true);
    const caughtShare = lenient
      ? least(groups(changed, lengthOf), (c) => verdictOf(c) === false)
      : least([changed], (c) => verdictOf(c) === false);
    const keptBar = lenient ? ZH_MIN_KEPT : MIN_KEPT;
    const caughtBar = lenient ? ZH_MIN_CAUGHT : MIN_CAUGHT;
    const agreed =
      run.use === "pronunciation" && !labeled
        ? agreement(
            part.map((c) => c.id),
            part.map((c) => c.ratings!),
            part.map((c) => verdicts[index.get(c.id)!]),
            minClips,
          )
        : undefined;
    const verbatimRun = judged(criterion);
    // With phrases, a set that holds errors must also show that the phrases do not hide them.
    const passed = labeled
      ? part.length >= minClips && madeShare >= keptBar && caughtShare >= caughtBar
      : agreed
        ? agreed.passed
        : verbatimRun
          ? errorClips >= minClips && rightClips >= minClips && keptShare >= MIN_KEPT && acceptedShare >= MIN_KEPT
          : rightClips >= minClips && wer <= MAX_WER && (errorClips === 0 || keptShare >= MIN_KEPT);
    // A speech calibration stores, as measured, what it measured on a scale where more is better (the checker's kappa
    // with people, the lesser of the shares kept and accepted, the share of right clips passed, or one less the word error
    // rate), and as bar what it was held to.
    await recordCalibration(db, {
      criterion,
      providerId: p.id,
      model: run.model,
      promptVersion: "",
      measured: labeled ? madeShare : agreed ? agreed.kappa : verbatimRun ? Math.min(keptShare, acceptedShare) : 1 - wer,
      bar: labeled ? keptBar : agreed ? agreed.humanKappa : verbatimRun ? MIN_KEPT : 1 - MAX_WER,
      passed,
      at,
    });
    return {
      criterion,
      clips: part.length,
      people: part.filter((c) => c.source === "person").length,
      verbatim: share,
      wordErrorRate: wer,
      ...(verbatimRun && { kept: keptShare, accepted: acceptedShare }),
      ...(labeled && { accepted: madeShare, caught: caughtShare }),
      ...(named.length > 0 && { groups: named }),
      ...(withPhrases && errorClips > 0 && { kept: keptShare }),
      corrected,
      ...(agreed && { agreement: agreed }),
      failed: failed.filter((f) => part.some((c) => c.id === f.id)),
      seconds,
      cost,
      passed,
    };
  };
  if (run.use === "pronunciation") return [await measure(`pronunciation:${run.language}`, clips)];
  const right = clips.filter((c) => !hasError(c));
  const wrong = clips.filter(hasError);
  const out: SpeechReport[] = [];
  if (right.length) out.push(await measure(`stt:${run.language}`, clips));
  if (wrong.length) out.push(await measure(`stt-verbatim:${run.language}`, clips));
  return out;
}

/** renderSpeechReport writes a speech report in Markdown, naming clips by id only. */
export function renderSpeechReport(r: SpeechReport, route: { providerName: string; model: string }): string {
  const lines = [
    `# Calibration of ${r.criterion}`,
    "",
    `Route: ${route.providerName}, ${route.model}`,
    "",
    r.criterion.startsWith("stt-verbatim:")
      ? `Clips with an error and correct clips, checked as heard against the sentence meant; passed when at least ${(MIN_KEPT * 100).toFixed(0)}% of those with an error are still marked wrong and ${(MIN_KEPT * 100).toFixed(0)}% of the correct ones right.`
      : r.criterion.startsWith("stt:")
        ? `Clips heard with the sentence meant as phrases, as repeating and reading aloud hear them; passed when at most ${(MAX_WER * 100).toFixed(0)}% of the words of the correct ones are heard wrong and, when the set holds errors, at least ${(MIN_KEPT * 100).toFixed(0)}% of those, read against the sentence meant, are still marked wrong.`
        : r.caught !== undefined
          ? r.criterion.startsWith("pronunciation:zh")
            ? `Clips read right and with one sound changed, labeled by how they were made; passed when the checker passes at least ${(ZH_MIN_KEPT * 100).toFixed(0)}% of those read right in each group of speakers and lengths, and fails ${(ZH_MIN_CAUGHT * 100).toFixed(0)}% of those changed in each group of lengths.`
            : `Clips read right and with one sound changed, labeled by how they were made; passed when the checker passes at least ${(MIN_KEPT * 100).toFixed(0)}% of those read right and fails ${(MIN_CAUGHT * 100).toFixed(0)}% of those changed.`
          : "Clips rated by two people, passed when the checker agrees with them as they agree with each other.",
    "",
    "| Clips | By people | Word for word | Word error rate | Passed |",
    "| ---: | ---: | ---: | ---: | :--- |",
    `| ${r.clips} | ${r.people} | ${(r.verbatim * 100).toFixed(1)}% | ${(r.wordErrorRate * 100).toFixed(1)}% | ${r.passed ? "yes" : "no"} |`,
    "",
    ...(r.caught !== undefined && r.accepted !== undefined
      ? [`Read right and passed: ${(r.accepted * 100).toFixed(1)}%. One sound changed and failed: ${(r.caught * 100).toFixed(1)}%.`, ""]
      : []),
    ...(r.groups
      ? [
          "| Group | Clips | Share |",
          "| :--- | ---: | ---: |",
          ...r.groups.map((g) => `| ${g.name} | ${g.clips} | ${(g.share * 100).toFixed(1)}% |`),
          "",
        ]
      : []),
    ...(r.kept !== undefined && r.accepted !== undefined
      ? [`Errors still marked wrong: ${(r.kept * 100).toFixed(1)}%. Correct sentences marked right: ${(r.accepted * 100).toFixed(1)}%.`, ""]
      : r.kept !== undefined
        ? [`Errors read against the sentence meant and still marked wrong: ${(r.kept * 100).toFixed(1)}%.`, ""]
        : []),
    `${r.seconds.toFixed(0)} s of audio in the run, cost ${r.cost.toFixed(4)}.`,
  ];
  if (r.people < r.clips)
    lines.push("", `${r.clips - r.people} clips are synthetic: a test of the route, not of learners' voices; people's recordings remain.`);
  if (r.agreement)
    lines.push("", `Checker κ with people ${r.agreement.kappa.toFixed(3)}, people's κ ${r.agreement.humanKappa.toFixed(3)}.`);
  if (r.corrected.length) lines.push("", `Errors heard as the correct sentence (${r.corrected.length}): ${r.corrected.join(", ")}`);
  if (r.failed.length) lines.push("", `Not heard (${r.failed.length}): ${r.failed.map((f) => `${f.id} (${f.reason})`).join(", ")}`);
  return `${lines.join("\n")}\n`;
}
