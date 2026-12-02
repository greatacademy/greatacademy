// Makes the synthetic speech set of E4.5: each sentence of errors.ts said by one of several voices with Azure AI
// Speech, once with its error and once corrected, as WAVs of 16 kHz mono 16-bit PCM, and clips.jsonl listing them for
// `calibrate --speech stt:<language>`: the corrected sentences test how well a route hears (stt), the sentences with
// errors whether it keeps them (stt-verbatim). Synthetic voices test the route; recordings of learners remain.
// With --language zh-CN it makes the same set in Chinese from errors-zh.ts, said by Chinese voices.
// With --talks it makes the spoken set of the talks instead, for `calibrate --spoken`: a sample of the talks of the gold
// sets named, each said by one of several voices at a learner's pace with a quiet room's noise mixed in, and talks.jsonl.
// With --sounds it makes E4.6's set for `calibrate --speech pronunciation:<language>` instead: each word of sounds.ts
// read right and with one sound changed through SSML phonemes by each of several voices, each labeled by how it was
// made, of which it keeps those sound-check.ts confirms, and the checks in sound-checks.json; with --language zh-CN
// too, the words of sounds-zh.ts, read in SAPI pinyin by Mandarin voices and by multilingual voices of other languages.
// With --sentences it makes the same set from the sentences of sentences-zh.ts, read by the four Mandarin voices with
// only their word read through phonemes, and writes sentences.jsonl.
//
//   pnpm nx run calibrate:clips -- --out <folder> [--sounds | --sentences | --language zh-CN | --talks <gold set>… [--per <n>]]
//
// The key and region come from AZURE_SPEECH_KEY and AZURE_SPEECH_REGION in .env.local at the repository's root; the
// key is never printed.

import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";

import { writeWav } from "@ga/judge";

import { errorSentences } from "./errors.ts";
import { zhErrorSentences } from "./errors-zh.ts";
import { parseGoldSet } from "./gold.ts";
import { phonemeHearer } from "./phonemes.ts";
import { sentenceChanges } from "./sentences-zh.ts";
import { checkSounds, pinyinHeardAsChanged, type SoundTake, samplesOf } from "./sound-check.ts";
import { SOUND_CHANGES } from "./sounds.ts";
import { ZH_SOUND_CHANGES } from "./sounds-zh.ts";
import { addNoise, sampleTalks } from "./spoken.ts";

/** VOICES are the voices the sentences are said in, in turn: American, British, Australian and Indian English. */
const VOICES = [
  ["en-US", "en-US-AvaNeural"],
  ["en-US", "en-US-AndrewNeural"],
  ["en-GB", "en-GB-SoniaNeural"],
  ["en-GB", "en-GB-RyanNeural"],
  ["en-AU", "en-AU-NatashaNeural"],
  ["en-IN", "en-IN-PrabhatNeural"],
] as const;

/** ZH_VOICES are the voices the Chinese sentences are said in, in turn: women's and men's voices of Mandarin. */
const ZH_VOICES = [
  ["zh-CN", "zh-CN-XiaoxiaoNeural"],
  ["zh-CN", "zh-CN-YunxiNeural"],
  ["zh-CN", "zh-CN-XiaoyiNeural"],
  ["zh-CN", "zh-CN-YunjianNeural"],
  ["zh-CN", "zh-CN-XiaochenNeural"],
  ["zh-CN", "zh-CN-YunyangNeural"],
] as const;

/**
 * SOUND_VOICES read the words of sounds.ts: neural voices, which follow phonemes written in IPA, of American, British,
 * Australian and Indian English, and a multilingual Chinese voice speaking English.
 */
const SOUND_VOICES = [
  ["en-US", "en-US-AvaNeural"],
  ["en-US", "en-US-AndrewNeural"],
  ["en-GB", "en-GB-SoniaNeural"],
  ["en-AU", "en-AU-WilliamNeural"],
  ["en-IN", "en-IN-NeerjaNeural"],
  ["zh-CN", "zh-CN-XiaoxiaoMultilingualNeural"],
] as const;

/**
 * ZH_SOUND_VOICES read the words of sounds-zh.ts: four Mandarin voices, and two multilingual American voices speaking
 * Chinese with an accent, as learners whose first language is English do.
 */
const ZH_SOUND_VOICES = [
  ["zh-CN", "zh-CN-XiaoxiaoNeural"],
  ["zh-CN", "zh-CN-YunxiNeural"],
  ["zh-CN", "zh-CN-XiaoyiNeural"],
  ["zh-CN", "zh-CN-YunjianNeural"],
  ["en-US", "en-US-AvaMultilingualNeural"],
  ["en-US", "en-US-AndrewMultilingualNeural"],
] as const;

/**
 * TALK_VOICES say the talks, in turn: American, British, Australian and Indian English, and multilingual Chinese voices
 * speaking English, as the Chinese-speaking learners of the first markets do.
 */
const TALK_VOICES = [
  ["en-US", "en-US-AvaNeural"],
  ["en-GB", "en-GB-RyanNeural"],
  ["en-AU", "en-AU-NatashaNeural"],
  ["en-IN", "en-IN-PrabhatNeural"],
  ["zh-CN", "zh-CN-XiaoxiaoMultilingualNeural"],
  ["zh-CN", "zh-CN-YunyiMultilingualNeural"],
] as const;

/** TALK_RATE slows the voices to a learner's pace, and TALK_SNR_DB is the noise of a quiet room behind them. */
const TALK_RATE = "-10%";
const TALK_SNR_DB = 25;

const { values } = parseArgs({
  options: {
    out: { type: "string" },
    sounds: { type: "boolean" },
    sentences: { type: "boolean" },
    language: { type: "string" },
    talks: { type: "string", multiple: true },
    per: { type: "string" },
  },
});
if (!values.out) throw new Error("name --out <folder>");
const env = Object.fromEntries(
  readFileSync(new URL("../../../.env.local", import.meta.url), "utf8")
    .split("\n")
    .map((l) => l.match(/^\s*([A-Z_]+)\s*=\s*"?([^"]*)"?\s*$/))
    .filter((m) => m !== null)
    .map((m) => [m[1], m[2]]),
);
const key = env.AZURE_SPEECH_KEY;
const region = env.AZURE_SPEECH_REGION;
if (!key || !region) throw new Error("AZURE_SPEECH_KEY and AZURE_SPEECH_REGION are missing from .env.local");

const xml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
mkdirSync(values.out, { recursive: true });
const lines: string[] = [];
/** speak writes the WAV of one clip from the inside of its voice element, unless it is there already. */
const speak = async (id: string, lang: string, voice: string, inner: string) => {
  const file = `${id}.wav`;
  const path = join(values.out!, file);
  if (existsSync(path)) return file;
  const ssml = `<speak version="1.0" xml:lang="${lang}"><voice name="${voice}">${inner}</voice></speak>`;
  for (let k = 1; ; k++) {
    const res = await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
      method: "POST",
      headers: {
        "Ocp-Apim-Subscription-Key": key,
        "Content-Type": "application/ssml+xml",
        "X-Microsoft-OutputFormat": "riff-16khz-16bit-mono-pcm",
        "User-Agent": "greatacademy-calibrate",
      },
      body: ssml,
    });
    if (res.status === 429 && k < 6) {
      await new Promise((done) => setTimeout(done, 1000 * 2 ** k));
      continue;
    }
    if (!res.ok) throw new Error(`${id}: ${res.status}`);
    writeFileSync(path, new Uint8Array(await res.arrayBuffer()));
    return file;
  }
};
if (values.language && values.language !== "en-US" && values.language !== "zh-CN") throw new Error("--language is en-US or zh-CN");
const zh = values.language === "zh-CN";
const voices = zh ? ZH_VOICES : VOICES;

/** transcribe has Azure's speech-to-text write what it hears in a clip of Chinese, the independent check of sounds-zh.ts. */
const transcribe = async (samples: Int16Array): Promise<string> => {
  const wav = new Uint8Array(44 + samples.length * 2);
  const v = new DataView(wav.buffer);
  const text = (at: number, s: string) => {
    for (const [i, c] of [...s].entries()) v.setUint8(at + i, c.charCodeAt(0));
  };
  text(0, "RIFF");
  v.setUint32(4, wav.length - 8, true);
  text(8, "WAVEfmt ");
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true);
  v.setUint16(22, 1, true);
  v.setUint32(24, 16000, true);
  v.setUint32(28, 32000, true);
  v.setUint16(32, 2, true);
  v.setUint16(34, 16, true);
  text(36, "data");
  v.setUint32(40, samples.length * 2, true);
  for (const [i, x] of samples.entries()) v.setInt16(44 + 2 * i, x, true);
  for (let k = 1; ; k++) {
    const res = await fetch(
      `https://${region}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=zh-CN&format=detailed`,
      {
        method: "POST",
        headers: { "Ocp-Apim-Subscription-Key": key, "Content-Type": "audio/wav; codecs=audio/pcm; samplerate=16000" },
        body: wav,
      },
    );
    if (res.status === 429 && k < 6) {
      await new Promise((done) => setTimeout(done, 1000 * 2 ** k));
      continue;
    }
    if (!res.ok) throw new Error(`speech-to-text: ${res.status}`);
    const heard = (await res.json()) as { NBest?: { Lexical?: string }[] };
    return heard.NBest?.[0]?.Lexical ?? "";
  }
};
const say = (id: string, text: string, n: number) => {
  const [lang, voice] = voices[n % voices.length]!;
  return speak(id, lang, voice, xml(text));
};

if (values.talks?.length) {
  const files = values.talks.flatMap((p) =>
    statSync(p).isDirectory()
      ? readdirSync(p)
          .filter((f) => f.endsWith(".jsonl"))
          .sort()
          .map((f) => join(p, f))
      : [p],
  );
  const seen = new Set<string>();
  const set = files.flatMap((f) => parseGoldSet(readFileSync(f, "utf8"), seen).map((l) => l.gold));
  for (const [i, text] of sampleTalks(set, Number(values.per ?? "100")).entries()) {
    const [lang, voice] = TALK_VOICES[i % TALK_VOICES.length]!;
    // A voice of another language speaks the talk in English.
    const said = `<prosody rate="${TALK_RATE}">${xml(text.text)}</prosody>`;
    const inner = lang.startsWith("en") ? said : `<lang xml:lang="en-US">${said}</lang>`;
    const id = `${text.id}--v${i % TALK_VOICES.length}`;
    const clean = await speak(`${id}--clean`, lang, voice, inner);
    const file = `${id}.wav`;
    const noisy = addNoise(samplesOf(readFileSync(join(values.out, clean))), TALK_SNR_DB, i + 1);
    writeFileSync(join(values.out, file), writeWav(new Uint8Array(noisy.buffer)));
    lines.push(JSON.stringify({ id, text: text.id, audio: file, voice }));
  }
  writeFileSync(join(values.out, "talks.jsonl"), `${lines.join("\n")}\n`);
  console.log(`${lines.length} talks in ${values.out}`);
  process.exit(0);
}

if (values.sounds) {
  // Each word read right and changed by every voice, so that each changed clip has the same voice's word read right
  // beside it, against which sound-check.ts tells whether the voice made the change.
  const takes: SoundTake[] = [];
  for (const s of zh ? ZH_SOUND_CHANGES : SOUND_CHANGES) {
    for (const [v, [lang, voice]] of (zh ? ZH_SOUND_VOICES : SOUND_VOICES).entries()) {
      for (const [ipa, label] of [
        [s.right, true],
        [s.changed, false],
      ] as const) {
        const phoneme = `<phoneme alphabet="${zh ? "sapi" : "ipa"}" ph="${xml(ipa)}">${xml(s.word)}</phoneme>`;
        // A voice of another language speaks the word in the language of the set.
        const own = zh ? "zh-CN" : "en";
        const inner = lang.startsWith(own) ? phoneme : `<lang xml:lang="${zh ? "zh-CN" : "en-US"}">${phoneme}</lang>`;
        // A Chinese word is named by its reading, so that file names stay in ASCII.
        const name = zh ? `zh-${s.right.replace(/ /g, "")}` : s.word;
        const id = `sound-${name}-${label ? "right" : "changed"}-v${v}`;
        const file = await speak(id, lang, voice, inner);
        const samples = samplesOf(readFileSync(join(values.out, file)));
        takes.push({ id, change: s, label, twin: `sound-${name}-right-v${v}`, samples });
        lines.push(JSON.stringify({ id, audio: file, said: s.word, reference: s.word, label, source: "synthetic" }));
      }
    }
  }
  const checks = zh ? await checkSounds(takes, transcribe, pinyinHeardAsChanged) : await checkSounds(takes, await phonemeHearer());
  writeFileSync(join(values.out, "sound-checks.json"), `${JSON.stringify(checks, null, 1)}\n`);
  const kept = lines.filter((_, i) => checks[i]!.kept);
  writeFileSync(join(values.out, "sounds.jsonl"), `${kept.join("\n")}\n`);
  const changed = takes.filter((t, i) => !t.label && checks[i]!.kept).length;
  console.log(`${kept.length} of ${lines.length} clips kept in ${values.out}: ${kept.length - changed} read right, ${changed} changed`);
  process.exit(0);
}

if (values.sentences) {
  // Each sentence read right and with its word changed by each Mandarin voice, only the word through phonemes, so that
  // the two clips of a voice differ in that word alone.
  const takes: SoundTake[] = [];
  const counts = new Map<string, number>();
  for (const { change, word } of sentenceChanges()) {
    const name = word.right.replace(/ /g, "");
    const k = counts.get(name) ?? 0;
    counts.set(name, k + 1);
    for (const [v, [lang, voice]] of ZH_SOUND_VOICES.slice(0, 4).entries()) {
      for (const [sapi, label] of [
        [word.right, true],
        [word.changed, false],
      ] as const) {
        const at = change.word.indexOf(word.word);
        const inner = `${xml(change.word.slice(0, at))}<phoneme alphabet="sapi" ph="${xml(sapi)}">${xml(word.word)}</phoneme>${xml(change.word.slice(at + word.word.length))}`;
        const id = `sentence-zh-${name}-${k}-${label ? "right" : "changed"}-v${v}`;
        const file = await speak(id, lang, voice, inner);
        const samples = samplesOf(readFileSync(join(values.out, file)));
        takes.push({ id, change, label, twin: `sentence-zh-${name}-${k}-right-v${v}`, samples });
        lines.push(JSON.stringify({ id, audio: file, said: change.word, reference: change.word, label, source: "synthetic" }));
      }
    }
  }
  const checks = await checkSounds(takes, transcribe, pinyinHeardAsChanged);
  writeFileSync(join(values.out, "sentence-checks.json"), `${JSON.stringify(checks, null, 1)}\n`);
  const kept = lines.filter((_, i) => checks[i]!.kept);
  writeFileSync(join(values.out, "sentences.jsonl"), `${kept.join("\n")}\n`);
  const changed = takes.filter((t, i) => !t.label && checks[i]!.kept).length;
  console.log(`${kept.length} of ${lines.length} clips kept in ${values.out}: ${kept.length - changed} read right, ${changed} changed`);
  process.exit(0);
}

const sentences = zh ? zhErrorSentences() : errorSentences();
for (const [i, s] of sentences.entries()) {
  const file = await say(s.id, s.said, i);
  lines.push(JSON.stringify({ id: s.id, audio: file, said: s.said, reference: s.correct, source: "synthetic" }));
  // The corrected sentence in the next voice, so that each voice says both kinds.
  const right = await say(`${s.id}--correct`, s.correct, i + 1);
  lines.push(JSON.stringify({ id: `${s.id}--correct`, audio: right, said: s.correct, source: "synthetic" }));
}
writeFileSync(join(values.out, "clips.jsonl"), `${lines.join("\n")}\n`);
console.log(`${lines.length} clips in ${values.out}`);
