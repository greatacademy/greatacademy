// The recordings of English, read aloud by a synthetic voice and made by tools/audio: passages, and the words,
// sentences and sounds of words that problems play with their solutions. A recording is named by a hash of the SSML it
// was made from, so that a text whose words, voice or speed change has no recording until it is made again. tools/audio
// uploads them to the R2 bucket greatacademy under audio/english/, and the web app serves them at the same path; in
// development, from content/english/audio/files.

import { type ConversationDraft, type PassageDef, type ReadingUnitDef, type Sound, type Text, t } from "@ga/content";

import { type Accent, accents } from "./accents.ts";

import { recordings } from "./recordings.ts";
import { wordAtlasBritish } from "./word-atlas.ts";

export { recordings };

/** Voice is a voice that reads aloud, its language, and how much slower than its usual speed it reads. */
export interface Voice {
  readonly name: string;
  readonly lang: string;
  readonly rate: string;
}

/** voice reads passages, words and sentences aloud. */
export const voice: Voice = { name: "en-US-Ava:DragonHDLatestNeural", lang: "en-US", rate: "-10%" };

/** AccentVoice is the voice that reads the passages of an accent, and the accent's name shown beside their player. */
export interface AccentVoice {
  readonly voice: Voice;
  readonly label: Text;
}

/** accentVoices are the voices of the passages read in an accent other than the usual one. */
export const accentVoices: Readonly<Record<Accent, AccentVoice>> = {
  gb: { voice: { name: "en-GB-Ada:DragonHDLatestNeural", lang: "en-GB", rate: "-10%" }, label: t("British accent", "英式口音") },
  au: {
    voice: { name: "en-au-cyanspark:DragonHDOmniLatestNeural", lang: "en-AU", rate: "-10%" },
    label: t("Australian accent", "澳大利亚口音"),
  },
};

/**
 * soundVoice says the sounds of words, one phoneme at a time: the same speaker without HD, since the HD voice does not
 * follow phonemes written in IPA and turns a lone /t/ into a syllable.
 */
export const soundVoice: Voice = { name: "en-US-AvaNeural", lang: "en-US", rate: "-10%" };

/** speak wraps the inside of an SSML document in a voice and its speed. */
const speak = (v: Voice, inner: string) =>
  `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="${v.lang}">` +
  `<voice name="${v.name}"><prosody rate="${v.rate}">${inner}</prosody></voice></speak>`;

/** PARAGRAPH_BREAK is the pause between two paragraphs of a passage. */
const PARAGRAPH_BREAK = "700ms";

const escapeXml = (s: string) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

/** passageSsml is the SSML that reads a passage's body aloud in a voice: its paragraphs in order, with a pause between them. */
export function passageSsml(body: string, v: Voice = voice): string {
  const paragraphs = body
    .split(/\n\s*\n/u)
    .map((p) => escapeXml(p.replace(/\s+/gu, " ").trim()))
    .filter((p) => p !== "");
  return speak(v, paragraphs.join(`<break time="${PARAGRAPH_BREAK}"/>`));
}

/** textSsml is the SSML that reads one line aloud, a word or a sentence. */
export function textSsml(text: string): string {
  return speak(voice, escapeXml(text.replace(/\s+/gu, " ").trim()));
}

/** partner is the second speaker of a dialogue, a man's voice beside the usual one, at the same speed. */
export const partner: Voice = { name: "en-US-Andrew:DragonHDLatestNeural", lang: "en-US", rate: "-10%" };

/** TURN_BREAK is the pause between two lines of a dialogue. */
const TURN_BREAK = "500ms";

/** Line is one line of a dialogue: who says it, the usual voice "a" or its partner "b", and what is said. */
export interface Line {
  readonly speaker: "a" | "b";
  readonly text: string;
}

/**
 * dialogueSsml is the SSML that reads a dialogue aloud, each line in its speaker's voice with a pause between lines:
 * one speaker throughout makes an announcement or a message.
 */
export function dialogueSsml(lines: readonly Line[]): string {
  const inner = lines
    .map((line, i) => {
      const v = line.speaker === "a" ? voice : partner;
      const pause = i < lines.length - 1 ? `<break time="${TURN_BREAK}"/>` : "";
      return `<voice name="${v.name}"><prosody rate="${v.rate}">${escapeXml(line.text.replace(/\s+/gu, " ").trim())}${pause}</prosody></voice>`;
    })
    .join("");
  return `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="${voice.lang}">${inner}</speak>`;
}

/** SOUND_BREAK is the pause between two sounds of a word, and before the whole word. */
const SOUND_BREAK = "400ms";

/** Phoneme is one sound of a word: the letters that spell it and the sound in IPA, "" for a silent letter. */
export interface Phoneme {
  readonly letters: string;
  readonly ipa: string;
}

/** soundsSsml is the SSML that says the sounds of a word one at a time and then the whole word: "k, æ, t, cat". */
export function soundsSsml(sounds: readonly Phoneme[], word: string): string {
  const each = sounds
    .filter((p) => p.ipa !== "")
    .map((p) => `<phoneme alphabet="ipa" ph="${escapeXml(p.ipa)}">${escapeXml(p.letters)}</phoneme>`);
  return speak(soundVoice, [...each, escapeXml(word)].join(`<break time="${SOUND_BREAK}"/>`));
}

/** recordingName names the recording made from some SSML: 16 hex digits of its 64-bit FNV-1a hash. */
export function recordingName(ssml: string): string {
  let h = 0xcbf29ce484222325n;
  for (const byte of new TextEncoder().encode(ssml)) h = BigInt.asUintN(64, (h ^ BigInt(byte)) * 0x100000001b3n);
  return h.toString(16).padStart(16, "0");
}

/** passageVoice is the voice that reads a passage: that of its accent, or the usual one. */
const passageVoice = (passage: PassageDef): Voice => {
  const accent = accents.get(passage.id);
  return accent ? accentVoices[accent].voice : voice;
};

/** passageRecording names the recording of a passage's body, made or not. */
export const passageRecording = (passage: PassageDef): string => recordingName(passageSsml(passage.body, passageVoice(passage)));

/** Format is how a recording is encoded: Azure AI Speech's name for it and the file's extension. */
export interface Format {
  readonly azure: string;
  readonly ext: "mp3" | "wav";
}

/** MP3 is 24 kHz mono MP3 at 48 kbit/s, ample for speech, which both apps play. */
export const MP3: Format = { azure: "audio-24khz-48kbitrate-mono-mp3", ext: "mp3" };

/** WAV is 16 kHz 16-bit mono PCM, the audio of the voice service, which plays it as it is. */
export const WAV: Format = { azure: "riff-16khz-16bit-mono-pcm", ext: "wav" };

/**
 * RecordingKind is what a recording reads: a passage, a word, a sentence, the sounds of a word, a conversation's
 * opening, a dialogue or announcement a listening problem plays, or a recording taken from elsewhere, which tools/audio
 * copies in instead of making.
 */
export type RecordingKind = "passage" | "word" | "sentence" | "sounds" | "opening" | "dialogue" | "imported";

/** Wanted is a recording the content asks for: what it reads, the SSML and format it is made in, and, for a passage, its unit. */
export interface Wanted {
  readonly kind: RecordingKind;
  readonly ssml: string;
  readonly format: Format;
  readonly unit?: string;
}

/** fileName is the file of the recording of some SSML in a format: its name and the format's extension. */
export const fileName = (ssml: string, format: Format): string => `${recordingName(ssml)}.${format.ext}`;

const made = new Set(recordings);

/** wanted maps the file of each recording the content asks for to how it is made; it fills as the content modules build. */
const wanted = new Map<string, Wanted>();

/** wantedRecordings are the recordings the content asks for, made or not, by file name. */
export const wantedRecordings = (): ReadonlyMap<string, Wanted> => wanted;

/** want asks for a recording and tells whether it is made, giving its name without the extension. */
function want(w: Wanted): string | undefined {
  const file = fileName(w.ssml, w.format);
  if (!wanted.has(file)) wanted.set(file, w);
  return made.has(file) ? file.slice(0, -(w.format.ext.length + 1)) : undefined;
}

/** recorded asks for the recording of a text and gives its Sound, with that text on its button, once it is made. */
function recorded(kind: RecordingKind, ssml: string, text: string): Sound | undefined {
  const name = want({ kind, ssml, format: MP3 });
  return name ? { text, audio: `audio/english/${name}` } : undefined;
}

/** spoken is the Sound of a word read aloud, or of a sentence when the text has a space, once it is recorded. */
export const spoken = (text: string): Sound | undefined => recorded(/\s/u.test(text.trim()) ? "sentence" : "word", textSsml(text), text);

/** sounded is the Sound of a word said one sound at a time and then whole, once it is recorded; its button shows the letters of each sound, "c-a-t". */
export const sounded = (word: string, sounds: readonly Phoneme[]): Sound | undefined =>
  recorded("sounds", soundsSsml(sounds, word), sounds.map((p) => p.letters).join("-"));

/**
 * heard asks for the recording of a word or sentence, or of a dialogue when given lines, that a listening problem
 * plays, and gives its path whether it is made or not: a test fails while one is missing, since the problem cannot be
 * answered without it.
 */
export function heard(said: string | readonly Line[]): string {
  const ssml = typeof said === "string" ? textSsml(said) : dialogueSsml(said);
  const kind: RecordingKind = typeof said !== "string" ? "dialogue" : /\s/u.test(said.trim()) ? "sentence" : "word";
  want({ kind, ssml, format: MP3 });
  return `audio/english/${recordingName(ssml)}`;
}

/** britishVoice says a word in British English on its card where Word Atlas has no recording of it. */
export const britishVoice: Voice = accentVoices.gb.voice;

/**
 * importedSsml stands for a recording taken from elsewhere in place of the SSML it would be made from: it names the
 * source, its vendor and voice, and the entry, so that its name changes with any of them.
 */
export const importedSsml = (source: string, vendor: string, voice: string, entry: string): string =>
  `<import source="${source}" vendor="${vendor}" voice="${voice}" entry="${escapeXml(entry)}"/>`;

/** britishSsml is how the British recording of a word is had: from Word Atlas where it has the word, else made. */
function britishSsml(word: string): { kind: RecordingKind; ssml: string } {
  const entry = wordAtlasBritish[word];
  return entry !== undefined
    ? { kind: "imported", ssml: importedSsml("Word Atlas", "ElevenLabs", "Alice", entry) }
    : { kind: "word", ssml: speak(britishVoice, escapeXml(word.trim())) };
}

/** saidBritish asks for the British recording of a word on its card and gives its path once it is made. */
export function saidBritish(word: string): string | undefined {
  const name = want({ ...britishSsml(word), format: MP3 });
  return name && `audio/english/${name}`;
}

/** RecordingSource is who made a recording and in which voice, so that the subject can be recorded again in one voice. */
export interface RecordingSource {
  readonly vendor: string;
  readonly voice: string;
}

/** recordingSource is the vendor and voice of a recording the content asks for, read from its SSML. */
export function recordingSource(w: Wanted): RecordingSource {
  const imported = /^<import source="[^"]*" vendor="([^"]+)" voice="([^"]+)"/u.exec(w.ssml);
  if (imported) return { vendor: imported[1]!, voice: imported[2]! };
  const voices = [...new Set([...w.ssml.matchAll(/<voice name="([^"]+)">/gu)].map((m) => m[1]!))];
  return { vendor: "Azure AI Speech", voice: voices.join(" + ") };
}

/**
 * heardParts asks for the recording of the parts of a word said apart, without the word itself, such as its first sound
 * and the rest, "k … æt", that a problem plays for a child to put together; it gives its path whether it is made or not.
 */
export function heardParts(parts: readonly Phoneme[]): string {
  const ssml = speak(
    soundVoice,
    parts
      .map((p) => `<phoneme alphabet="ipa" ph="${escapeXml(p.ipa)}">${escapeXml(p.letters)}</phoneme>`)
      .join(`<break time="${SOUND_BREAK}"/>`),
  );
  want({ kind: "sounds", ssml, format: MP3 });
  return `audio/english/${recordingName(ssml)}`;
}

/** withSounds gives a problem the sounds that are recorded among those given, when there are any. */
export const withSounds = (...sounds: readonly (Sound | undefined)[]): { solutionSounds?: readonly Sound[] } => {
  const given = sounds.filter((s): s is Sound => s !== undefined);
  return given.length > 0 ? { solutionSounds: given } : {};
};

/** withRecordings gives each passage whose recording has been made its audio, and the name of its accent when it has one. */
export const withRecordings = (units: readonly ReadingUnitDef[]): ReadingUnitDef[] =>
  units.map((u) => ({
    ...u,
    passages: u.passages.map((p) => {
      const name = want({ kind: "passage", ssml: passageSsml(p.body, passageVoice(p)), format: MP3, unit: u.id });
      const accent = accents.get(p.id);
      return name ? { ...p, audio: name, ...(accent && { accent: accentVoices[accent].label }) } : p;
    }),
  }));

/** withOpenings gives each conversation whose opening has been recorded, for the voice service to play, its openingAudio. */
export const withOpenings = (conversations: readonly ConversationDraft[]): ConversationDraft[] =>
  conversations.map((c) => {
    const name = want({ kind: "opening", ssml: textSsml(c.opening), format: WAV });
    return name ? { ...c, openingAudio: name } : c;
  });
