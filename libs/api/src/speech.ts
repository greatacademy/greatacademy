import { Code, ConnectError } from "@connectrpc/connect";
import {
  type Heard,
  heardResponse,
  MAX_SPEECH_SECONDS,
  MAX_UNCLEAR,
  MIN_CONFIDENCE,
  type Problem,
  RECHECK_CONFIDENCE,
  referencePhrases,
  type SpeechExpected,
  speechChecker,
  spokenWords,
  type Text,
  t,
} from "@ga/content";
import {
  callsSince,
  type Db,
  type NewCall,
  providers,
  recordCalls,
  type SpeechOutcome,
  setSpeakingOffUntil,
  speakingOffUntil,
} from "@ga/db";
import { callCost, readWav, type SpeechConfig, SpeechFailed, type SpeechProvider, speechProvider, WavRejected } from "@ga/judge";

import { SPEECH_LANGUAGES } from "./admin.ts";
import { type QualifiedRoute, speechRoute, startOfDay } from "./capabilities.ts";
import type { CourseEntry } from "./registry.ts";
import { decryptSecret } from "./secrets.ts";
import { speakingTime } from "./speaking-time.ts";

/** RECORDINGS_PER_MINUTE is how many recordings a learner may send in one minute, against scripts (*starting*). */
export const RECORDINGS_PER_MINUTE = 12;

/** DAILY_RECORDINGS is how many recordings a learner may send in 24 hours (*starting*): far more than a day of study asks. */
export const DAILY_RECORDINGS = 300;

/** SPEAKING_OFF_FOREVER is when speaking that a learner turned off comes back by itself: never. */
export const SPEAKING_OFF_FOREVER = new Date(Date.UTC(3000, 0, 1));

/** SpeechDeps are what hearing a recording needs from the deployment. */
export interface SpeechDeps {
  readonly aiKeysSecret: string;
  /** hear builds a speech provider; tests pass a fake. */
  readonly hear?: (config: SpeechConfig) => SpeechProvider;
}

/** Hearing is a recording heard: the response to check, and what was heard; or a request to record again, saying why. */
export type Hearing =
  | { readonly response: string; readonly heard: Heard }
  /** unclear marks a recording asked again because it was heard without confidence, which counts towards MAX_UNCLEAR. */
  | { readonly again: Text; readonly unclear?: true };

const DAY = 24 * 3600_000;

const RECORD_SHORT = t("We could not hear you. Press record, speak, then press stop.", "我们没有听到声音。请按下录音，说完后再按停止。");
const RECORD_UNCLEAR = t(
  "We could not make out the words. Find a quiet place, hold the device close, and try again.",
  "我们没听清。请到安静的地方，把设备靠近一些，再试一次。",
);
/** heardUnclearly asks for another recording, saying what was heard so that the learner can tell what went wrong. */
const heardUnclearly = (text: string): Text =>
  t(
    `We heard “${text.trim().replace(/[.!?。！？]+$/u, "")}”, but not clearly. Find a quiet place, hold the device close, and try again.`,
    `我们听到的是“${text.trim().replace(/[.!?。！？]+$/u, "")}”，但没听清。请到安静的地方，把设备靠近一些，再试一次。`,
  );
const RECORD_FAILED = t("We could not hear that just now. Please try again.", "刚才没能听取录音，请再试一次。");

/**
 * hearRecording has a speech service hear a learner's recording of a spoken
 * problem, and returns what was heard as the response to check. The recording
 * goes to the route allowed to hear this learner (one that assesses
 * pronunciation when there is a text to repeat or read and such a route
 * qualifies, and one that hears errors as said when the topic is verbatim) and is kept nowhere; a text to repeat or read
 * that is not assessed sends its names and compounds with it as phrases, so that the service writes them as the text
 * does; writing said aloud is
 * heard the same way, and what was heard is the text to judge; a talk is heard whole, up to its own maxSeconds. The call is recorded with its seconds and
 * cost. A recording too short, not understood, or not heard by the service asks
 * for another and counts nothing, as does one heard with low confidence that would be wrong: below MIN_CONFIDENCE always,
 * below RECHECK_CONFIDENCE up to MAX_UNCLEAR times for a question, counted in `unclear`.
 */
export async function hearRecording(
  db: Db,
  deps: SpeechDeps,
  learnerId: string,
  problem: Problem,
  audio: Uint8Array,
  now: number,
  verbatim = false,
  unclear = 0,
): Promise<Hearing> {
  const input = problem.answer.input;
  // Writing said aloud by a learner who cannot write yet is heard as a sentence of their own, and what was heard is
  // the text judged.
  const writing = input.kind === "writing" && input.spoken !== undefined;
  // A talk sets how long it may run, and is heard whole, every sentence of it.
  const talk = input.kind === "writing" && input.maxSeconds !== undefined;
  const spec =
    input.kind === "speech" ? input : writing ? { language: input.spoken!, maxSeconds: input.maxSeconds ?? MAX_SPEECH_SECONDS } : undefined;
  if (!spec) throw new ConnectError("this question is not answered by speaking", Code.InvalidArgument);
  const refuse = (message: string) => new ConnectError(message, Code.ResourceExhausted);
  if ((await callsSince(db, learnerId, "speech", new Date(now - 60_000))) >= RECORDINGS_PER_MINUTE)
    throw refuse("too many recordings in a minute; wait a moment");
  if ((await callsSince(db, learnerId, "speech", new Date(now - DAY))) >= DAILY_RECORDINGS)
    throw refuse("today's recordings are used up; come back tomorrow");
  const left = await speakingTime(db, learnerId, now);
  if (left.seconds <= 0)
    throw refuse(
      left.limit === "daily"
        ? "today's speaking time is used up; come back tomorrow"
        : "this month's speaking time is used up; it comes back day by day",
    );
  let seconds: number;
  try {
    seconds = readWav(audio, spec.maxSeconds).seconds;
  } catch (e) {
    if (!(e instanceof WavRejected)) throw e;
    if (e.message === "too-short") return { again: RECORD_SHORT };
    if (e.message === "too-long") return { again: t(`Keep it under ${spec.maxSeconds} seconds.`, `请控制在 ${spec.maxSeconds} 秒以内。`) };
    throw new ConnectError("a recording is a WAV of 16 kHz mono 16-bit PCM", Code.InvalidArgument);
  }
  const expected = writing ? undefined : (problem.answer.expected as unknown as SpeechExpected);
  const reference = !expected || expected.mode === "say" ? undefined : expected.reference;
  const assessing = reference ? await speechRoute(db, "pronunciation", spec.language, learnerId, now) : undefined;
  const route = assessing ?? (await speechRoute(db, "stt", spec.language, learnerId, now, verbatim));
  if (!route) throw new ConnectError("speaking is not available", Code.FailedPrecondition);
  const vendor = (await providers(db)).find((p) => p.id === route.providerId);
  if (!vendor?.keyCipher) throw new ConnectError("speaking is not available", Code.FailedPrecondition);
  const config = { baseUrl: vendor.baseUrl, apiKey: await decryptSecret(deps.aiKeysSecret, vendor.keyCipher) };
  const call = (route: QualifiedRoute, ok: boolean, outcome?: SpeechOutcome): NewCall => ({
    providerId: route.providerId,
    model: route.model,
    use: "speech",
    learnerId,
    inputTokens: Math.ceil(seconds),
    outputTokens: 0,
    cost: callCost({ input: seconds, output: 0 }, route.price),
    ok,
    ...(outcome && { outcome }),
    at: new Date(now),
  });
  let heard: Heard;
  try {
    const provider = (deps.hear ?? speechProvider)(config);
    // A text to repeat or read is assessed against, or else its names and compounds are given as phrases to expect,
    // so that they are written as it writes them; a sentence of the learner's own is heard as said.
    const phrases = reference && !assessing ? referencePhrases(reference) : [];
    heard = await provider.hear({
      wav: audio,
      language: spec.language,
      seconds,
      ...(reference && assessing && { reference }),
      ...(phrases.length > 0 && { phrases }),
      ...(talk && { whole: true }),
    });
  } catch (e) {
    if (!(e instanceof SpeechFailed)) throw e;
    // The reason, such as unreachable or status-401, is what tells a passing failure from a broken route.
    console.warn(`speech failed: ${route.providerId} ${e.message}`);
    await recordCalls(db, [call(route, false)]);
    return { again: RECORD_FAILED };
  }
  const hearing = outcomeOf(problem, heard, writing, unclear);
  // The call keeps what came of the recording, never what was said, so that the pilot report can watch the route.
  await recordCalls(db, [call(route, true, hearing.outcome)]);
  return hearing.result;
}

/** outcomeOf decides what a recording heard comes to: the response to check, or a request for another. */
function outcomeOf(problem: Problem, heard: Heard, writing: boolean, unclear: number): { result: Hearing; outcome: SpeechOutcome } {
  if (spokenWords(heard.text).length === 0) return { result: { again: RECORD_UNCLEAR }, outcome: "again" };
  // What a judge reads must be what was said: writing heard with low confidence is said again.
  if (writing)
    return heard.confidence < MIN_CONFIDENCE
      ? { result: { again: RECORD_UNCLEAR }, outcome: "again" }
      : { result: { response: heard.text, heard }, outcome: "heard" };
  const response = heardResponse(heard);
  const right = speechChecker.check(problem.answer.expected, response).correct;
  // Low confidence only keeps a recording from counting against the learner: a service is often unsure of a single
  // word said clearly, so what it heard still counts when it is what was asked. Heard with little confidence, it is
  // always asked again; with some, up to MAX_UNCLEAR times, saying what was heard, and then it counts.
  const unsure = heard.confidence < MIN_CONFIDENCE || (heard.confidence < RECHECK_CONFIDENCE && unclear < MAX_UNCLEAR);
  if (unsure && !right) return { result: { again: heardUnclearly(heard.text), unclear: true }, outcome: "again" };
  return { result: { response, heard }, outcome: right ? "right" : "wrong" };
}

/** speakingAvailable tells whether some speech route may hear a learner in any language spoken problems use. */
export async function speakingAvailable(db: Db, learnerId: string, now: number): Promise<boolean> {
  for (const language of SPEECH_LANGUAGES) if (await speechRoute(db, "stt", language, learnerId, now)) return true;
  return false;
}

/** speakingOff tells whether a learner has turned speaking off at a time. */
export async function speakingOff(db: Db, learnerId: string, now: number): Promise<boolean> {
  const until = await speakingOffUntil(db, learnerId);
  return until !== null && until.getTime() > now;
}

/** speakingUntil is when speaking turned off comes back: never, or the start of the learner's next day. */
export function speakingUntil(todayOnly: boolean, now: number, timeZone: string): Date {
  return todayOnly ? new Date(startOfDay(now + DAY, timeZone)) : SPEAKING_OFF_FOREVER;
}

/** setSpeaking turns a learner's speaking on, or off until a time. */
export function setSpeaking(db: Db, learnerId: string, until: Date | null): Promise<void> {
  return setSpeakingOffUntil(db, learnerId, until);
}

/** SpokenGroup is the spoken topics of a course that are heard in one language, and whether word for word. */
export interface SpokenGroup {
  readonly language: string;
  readonly verbatim: boolean;
  readonly ids: readonly string[];
}

/** spokenTopics are the spoken topics of a course in scope, grouped by the language they are spoken in and verbatim. */
export function spokenTopics(c: CourseEntry): SpokenGroup[] {
  const out = new Map<string, { language: string; verbatim: boolean; ids: string[] }>();
  for (const id of c.planner.scope.topics) {
    const topic = c.subject.topics.get(id);
    if (!topic?.spoken) continue;
    const verbatim = !!topic.verbatim;
    const key = `${topic.spoken}|${verbatim}`;
    const group = out.get(key) ?? { language: topic.spoken, verbatim, ids: [] };
    group.ids.push(id);
    out.set(key, group);
  }
  return [...out.values()];
}
