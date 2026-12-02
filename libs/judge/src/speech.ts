import type { Heard, HeardSound, HeardWord } from "@ga/content";

import { iflytekSpeech, isIflytek } from "./iflytek.ts";

/** SPEECH_RATE is the sample rate a recording must have: 16 kHz, what speech services expect. */
export const SPEECH_RATE = 16_000;

/** WavInfo is what a recording's header says. */
export interface WavInfo {
  /** seconds is how long the recording lasts. */
  readonly seconds: number;
  /** pcm are the samples, mono 16-bit little-endian. */
  readonly pcm: Uint8Array;
}

/** WavRejected tells why a recording was not taken. */
export class WavRejected extends Error {}

const ascii = (b: Uint8Array, at: number, n: number) => String.fromCharCode(...b.subarray(at, at + n));

/**
 * readWav checks that a recording is a WAV of 16 kHz mono 16-bit PCM no longer
 * than maxSeconds (with half a second to spare), and returns its length and samples.
 */
export function readWav(bytes: Uint8Array, maxSeconds: number): WavInfo {
  if (bytes.length < 44 || ascii(bytes, 0, 4) !== "RIFF" || ascii(bytes, 8, 4) !== "WAVE") throw new WavRejected("not-wav");
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let at = 12;
  let format = false;
  while (at + 8 <= bytes.length) {
    const id = ascii(bytes, at, 4);
    const size = view.getUint32(at + 4, true);
    const body = at + 8;
    if (id === "fmt ") {
      if (size < 16 || body + 16 > bytes.length) throw new WavRejected("bad-format");
      const pcm = view.getUint16(body, true) === 1;
      const channels = view.getUint16(body + 2, true);
      const rate = view.getUint32(body + 4, true);
      const bits = view.getUint16(body + 14, true);
      if (!pcm || channels !== 1 || rate !== SPEECH_RATE || bits !== 16) throw new WavRejected("bad-format");
      format = true;
    } else if (id === "data") {
      if (!format) throw new WavRejected("bad-format");
      const end = Math.min(bytes.length, body + size);
      const pcm = bytes.subarray(body, end - ((end - body) % 2));
      const seconds = pcm.length / (2 * SPEECH_RATE);
      if (seconds > maxSeconds + 0.5) throw new WavRejected("too-long");
      if (seconds < 0.2) throw new WavRejected("too-short");
      return { seconds, pcm };
    }
    at = body + size + (size % 2);
  }
  throw new WavRejected("no-data");
}

/** writeWav wraps mono 16-bit samples at 16 kHz in a WAV header. */
export function writeWav(pcm: Uint8Array): Uint8Array {
  const out = new Uint8Array(44 + pcm.length);
  const view = new DataView(out.buffer);
  const put = (at: number, s: string) => {
    for (let i = 0; i < s.length; i++) out[at + i] = s.charCodeAt(i);
  };
  put(0, "RIFF");
  view.setUint32(4, 36 + pcm.length, true);
  put(8, "WAVE");
  put(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, SPEECH_RATE, true);
  view.setUint32(28, SPEECH_RATE * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  put(36, "data");
  view.setUint32(40, pcm.length, true);
  out.set(pcm, 44);
  return out;
}

/** SpeechConfig is a speech vendor as an administrator configured it, with its key decrypted on the server. */
export interface SpeechConfig {
  readonly baseUrl: string;
  readonly apiKey: string;
}

/** HearRequest is one recording to hear, and the text it should say when pronunciation is to be assessed against it. */
export interface HearRequest {
  readonly wav: Uint8Array;
  readonly language: string;
  readonly seconds: number;
  /** reference is the text to assess pronunciation against; without it the recording is only transcribed. */
  readonly reference?: string;
  /**
   * phrases are words and phrases the recording is expected to hold, such as the text to repeat or read and its names,
   * which the service favors when it transcribes; they are ignored when pronunciation is assessed against a reference.
   */
  readonly phrases?: readonly string[];
  /**
   * whole asks for every sentence of a long recording, such as a talk, rather than the first utterance: a service that
   * stops at the first pause would drop the rest.
   */
  readonly whole?: boolean;
}

/** SpeechProvider hears a recording: a speech service, or a fake in tests. */
export interface SpeechProvider {
  hear(request: HearRequest): Promise<Heard>;
}

/** SpeechFailed tells that a speech service could not hear a recording; only a reason is kept, never the service's message. */
export class SpeechFailed extends Error {
  readonly reason: string;
  constructor(reason: string) {
    super(reason);
    this.reason = reason;
  }
}

/** SpeechProtocol is the protocol a speech vendor speaks, told by its base URL: Azure's, or iFlytek's assessment. */
export type SpeechProtocol = "azure" | "iflytek";

/** speechProtocol tells which protocol a speech vendor's base URL speaks, or undefined when none is supported. */
export function speechProtocol(baseUrl: string): SpeechProtocol | undefined {
  try {
    const host = new URL(baseUrl).hostname;
    if (/\.(stt|tts)\.speech\.microsoft\.com$|\.api\.cognitive\.microsoft\.com$/.test(host)) return "azure";
    return isIflytek(host) ? "iflytek" : undefined;
  } catch {
    return undefined;
  }
}

/** azureRegion is the region of an Azure speech base URL: the first label of its host. */
export function azureRegion(baseUrl: string): string {
  return new URL(baseUrl).hostname.split(".")[0]!;
}

/** AzurePhoneme is a sound of a word in Azure's detailed result, with the sounds it heard there when asked for them. */
interface AzurePhoneme {
  readonly Phoneme?: string;
  readonly NBestPhonemes?: readonly { readonly Phoneme?: string; readonly Score?: number }[];
  readonly PronunciationAssessment?: { readonly NBestPhonemes?: readonly { readonly Phoneme?: string; readonly Score?: number }[] };
}

/** AzureWord is a word of Azure's detailed result, in the older flat form or the newer nested one. */
interface AzureWord {
  readonly Word?: string;
  readonly AccuracyScore?: number;
  readonly ErrorType?: string;
  readonly PronunciationAssessment?: { readonly AccuracyScore?: number; readonly ErrorType?: string };
  readonly Phonemes?: readonly AzurePhoneme[];
}

/** SOUND_CANDIDATES is how many sounds Azure names for each sound of a word, most likely first. */
const SOUND_CANDIDATES = 5;

/**
 * MAX_WORD_SOUNDS and KEPT_BELOW bound the sounds of a word that are kept, the weakest two scored below 90, so that what
 * was heard in a text of 45 words read aloud stays well within MAX_HEARD_CHARS.
 */
const MAX_WORD_SOUNDS = 2;
const KEPT_BELOW = 90;

/** soundsOf are the sounds of a word Azure heard less likely than KEPT_BELOW, weakest first, with the sound heard most likely. */
function soundsOf(w: AzureWord): HeardSound[] {
  return (w.Phonemes ?? [])
    .flatMap((p): HeardSound[] => {
      const best = p.PronunciationAssessment?.NBestPhonemes ?? p.NBestPhonemes;
      if (!p.Phoneme || !best?.length) return [];
      const score = best.find((n) => n.Phoneme === p.Phoneme)?.Score ?? 0;
      if (score >= KEPT_BELOW) return [];
      const top = best[0]?.Phoneme;
      return [{ sound: p.Phoneme, score, ...(top && top !== p.Phoneme && { heard: top }) }];
    })
    .sort((a, b) => a.score - b.score)
    .slice(0, MAX_WORD_SOUNDS);
}

interface AzureBest {
  readonly Confidence?: number;
  readonly Lexical?: string;
  readonly Display?: string;
  readonly AccuracyScore?: number;
  readonly FluencyScore?: number;
  readonly CompletenessScore?: number;
  readonly PronunciationAssessment?: {
    readonly AccuracyScore?: number;
    readonly FluencyScore?: number;
    readonly CompletenessScore?: number;
  };
  readonly Words?: readonly AzureWord[];
}

/** AzureResult is the part of Azure's short-audio answer that is read. */
export interface AzureResult {
  readonly RecognitionStatus?: string;
  readonly Duration?: number;
  readonly DisplayText?: string;
  readonly NBest?: readonly AzureBest[];
}

const ERRORS: Readonly<Record<string, HeardWord["error"]>> = {
  Omission: "omission",
  Insertion: "insertion",
  Mispronunciation: "mispronunciation",
};

/** heardFromAzure turns Azure's detailed answer into what was heard; nothing recognized is heard with no confidence. */
export function heardFromAzure(r: AzureResult, seconds: number): Heard {
  const best = r.NBest?.[0];
  if (r.RecognitionStatus !== "Success" || !best) return { text: "", confidence: 0, seconds };
  const pa = best.PronunciationAssessment;
  const accuracy = pa?.AccuracyScore ?? best.AccuracyScore;
  const fluency = pa?.FluencyScore ?? best.FluencyScore;
  const completeness = pa?.CompletenessScore ?? best.CompletenessScore;
  const words = best.Words?.flatMap((w): HeardWord[] => {
    if (!w.Word) return [];
    const a = w.PronunciationAssessment?.AccuracyScore ?? w.AccuracyScore;
    const e = ERRORS[w.PronunciationAssessment?.ErrorType ?? w.ErrorType ?? ""];
    const sounds = soundsOf(w);
    return [{ word: w.Word, ...(a !== undefined && { accuracy: a }), ...(e && { error: e }), ...(sounds.length > 0 && { sounds }) }];
  });
  return {
    text: best.Display ?? r.DisplayText ?? best.Lexical ?? "",
    ...(best.Lexical && { lexical: best.Lexical }),
    confidence: best.Confidence ?? 0,
    seconds: r.Duration ? Math.min(seconds, r.Duration / 1e7) : seconds,
    ...(accuracy !== undefined && { accuracy }),
    ...(fluency !== undefined && { fluency }),
    ...(completeness !== undefined && { completeness }),
    ...(words && words.length > 0 && { words }),
  };
}

/** AzureTranscription is the part of Azure's fast transcription answer that is read. */
export interface AzureTranscription {
  readonly durationMilliseconds?: number;
  readonly combinedPhrases?: readonly { readonly text?: string }[];
  readonly phrases?: readonly { readonly text?: string; readonly durationMilliseconds?: number; readonly confidence?: number }[];
}

/**
 * heardFromTranscription turns Azure's fast transcription into what was heard: its phrases joined, with their
 * confidence weighted by how long each lasts. It has no lexical form, so numbers are as the service wrote them.
 */
export function heardFromTranscription(r: AzureTranscription, seconds: number): Heard {
  const phrases = (r.phrases ?? []).filter((p) => (p.text ?? "").trim() !== "");
  const text = (r.combinedPhrases?.map((p) => p.text ?? "").join(" ") ?? phrases.map((p) => p.text).join(" ")).trim();
  if (!text || phrases.length === 0) return { text: "", confidence: 0, seconds };
  const weight = (p: (typeof phrases)[number]) => Math.max(1, p.durationMilliseconds ?? 0);
  const total = phrases.reduce((n, p) => n + weight(p), 0);
  const confidence = phrases.reduce((n, p) => n + weight(p) * (p.confidence ?? 0), 0) / total;
  return { text, confidence, seconds: r.durationMilliseconds ? Math.min(seconds, r.durationMilliseconds / 1000) : seconds };
}

/** TRANSCRIPTION_VERSION is the version of Azure's speech-to-text REST API whose fast transcription takes a phrase list. */
export const TRANSCRIPTION_VERSION = "2025-10-15";

/** SPEECH_TIMEOUT_MS is how long a speech service has to answer. */
export const SPEECH_TIMEOUT_MS = 15_000;

/** WHOLE_TIMEOUT_MS is how long a speech service has to answer for a whole long recording, such as a talk. */
export const WHOLE_TIMEOUT_MS = 60_000;

const base64 = (s: string) => btoa(String.fromCharCode(...new TextEncoder().encode(s)));

/**
 * azureSpeech hears recordings with Azure AI Speech's short-audio REST API,
 * which takes up to 60 s of audio and keeps none of it. With a reference it
 * also assesses pronunciation, word by word, on a scale of 100. With phrases and
 * no reference it uses fast transcription instead, the REST API that takes a
 * phrase list, so that a name such as Tomas is written as the text spells it.
 * A whole recording, such as a talk, also goes to fast transcription, which
 * hears every sentence of files longer than a minute.
 */
export function azureSpeech(config: SpeechConfig, fetcher: typeof fetch = fetch): SpeechProvider {
  const region = azureRegion(config.baseUrl);
  const send = async (url: URL, init: RequestInit, timeout = SPEECH_TIMEOUT_MS): Promise<unknown> => {
    let res: Response;
    try {
      res = await fetcher(url, { ...init, signal: AbortSignal.timeout(timeout) });
    } catch {
      throw new SpeechFailed("unreachable");
    }
    if (!res.ok) throw new SpeechFailed(`status-${res.status}`);
    try {
      return await res.json();
    } catch {
      throw new SpeechFailed("bad-answer");
    }
  };
  return {
    async hear(request) {
      if ((request.phrases?.length || request.whole) && !request.reference) {
        const url = new URL(`https://${region}.api.cognitive.microsoft.com/speechtotext/transcriptions:transcribe`);
        url.searchParams.set("api-version", TRANSCRIPTION_VERSION);
        const form = new FormData();
        form.set("audio", new Blob([new Uint8Array(request.wav)], { type: "audio/wav" }), "answer.wav");
        const phrases = request.phrases?.length ? { phraseList: { phrases: request.phrases } } : {};
        form.set("definition", JSON.stringify({ locales: [request.language], ...phrases }));
        const headers = { "Ocp-Apim-Subscription-Key": config.apiKey };
        const body = await send(url, { method: "POST", headers, body: form }, request.whole ? WHOLE_TIMEOUT_MS : SPEECH_TIMEOUT_MS);
        return heardFromTranscription(body as AzureTranscription, request.seconds);
      }
      const url = new URL(`https://${region}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1`);
      url.searchParams.set("language", request.language);
      url.searchParams.set("format", "detailed");
      const headers: Record<string, string> = {
        "Ocp-Apim-Subscription-Key": config.apiKey,
        "Content-Type": `audio/wav; codecs=audio/pcm; samplerate=${SPEECH_RATE}`,
        Accept: "application/json",
      };
      if (request.reference) {
        headers["Pronunciation-Assessment"] = base64(
          JSON.stringify({
            ReferenceText: request.reference,
            GradingSystem: "HundredMark",
            Dimension: "Comprehensive",
            EnableMiscue: true,
            // Only en-US names the sounds heard: each sound with the sounds most likely said there, in IPA.
            ...(request.language === "en-US"
              ? { Granularity: "Phoneme", PhonemeAlphabet: "IPA", NBestPhonemeCount: SOUND_CANDIDATES }
              : { Granularity: "Word" }),
          }),
        );
      }
      const body = await send(url, { method: "POST", headers, body: new Uint8Array(request.wav) });
      return heardFromAzure(body as AzureResult, request.seconds);
    },
  };
}

/** speechProvider builds the provider of a speech vendor from its configuration. */
export function speechProvider(config: SpeechConfig, fetcher?: typeof fetch): SpeechProvider {
  const protocol = speechProtocol(config.baseUrl);
  if (protocol === "azure") return azureSpeech(config, fetcher);
  if (protocol === "iflytek") return iflytekSpeech(config);
  throw new SpeechFailed("unsupported-vendor");
}

/** fakeSpeech hears every recording as the text it is given, for tests and local runs without a vendor. */
export function fakeSpeech(hear: (request: HearRequest) => Heard): SpeechProvider {
  return { hear: async (request) => hear(request) };
}
