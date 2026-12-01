// The check of E4.6's set before any route hears it: a voice told through SSML phonemes to change a sound does not
// always change it, and a clip labeled changed that was read right would count against a route that heard it right.
// Every clip read right is kept, since its label holds by construction and the accented clips among them are what the
// test is for; a clip read with a sound changed is kept only when two independent checks confirm the change: it
// differs from the same voice's clip read right, and a phoneme recognizer that knows nothing of the route hears it
// closer to the changed word than to the right one.

import { pinyin } from "pinyin-pro";

import type { SoundChange } from "./sounds.ts";

/**
 * MIN_DIFFERENCE is the mean absolute difference of samples, of 32768, below which a clip changed is the same voice's
 * clip read right: the voices say the same text the same way to within 1, and a sound changed differs by over 250.
 */
export const MIN_DIFFERENCE = 10;

/** samplesOf gives the samples of a WAV of 16-bit mono PCM, as clips.ts writes them. */
export function samplesOf(wav: Uint8Array): Int16Array {
  const view = new DataView(wav.buffer, wav.byteOffset, wav.byteLength);
  // Find the data chunk after the RIFF header.
  for (let at = 12; at + 8 <= wav.byteLength; ) {
    const id = String.fromCharCode(...wav.subarray(at, at + 4));
    const size = view.getUint32(at + 4, true);
    if (id === "data") {
      const n = Math.floor(Math.min(size, wav.byteLength - at - 8) / 2);
      const out = new Int16Array(n);
      for (let i = 0; i < n; i++) out[i] = view.getInt16(at + 8 + 2 * i, true);
      return out;
    }
    at += 8 + size + (size % 2);
  }
  throw new Error("not a WAV with a data chunk");
}

/** difference is the mean absolute difference of two clips' samples, the shorter padded with silence. */
export function difference(a: Int16Array, b: Int16Array): number {
  const n = Math.max(a.length, b.length);
  if (n === 0) return 0;
  let sum = 0;
  for (let i = 0; i < n; i++) sum += Math.abs((a[i] ?? 0) - (b[i] ?? 0));
  return sum / n;
}

/** ipaKey writes IPA in the form the recognizer writes it: without stress, spaces or syllable dots, one r and one g. */
export function ipaKey(ipa: string): string {
  return ipa
    .replace(/[ˈˌ\s.]/g, "")
    .replace(/r/g, "ɹ")
    .replace(/ɚ/g, "ɝ")
    .replace(/ɡ/g, "g")
    .replace(/ᵻ/g, "ɪ");
}

/** editDistance is the number of characters added, dropped or changed between two strings. */
export function editDistance(a: string, b: string): number {
  const x = [...a];
  const y = [...b];
  const d = Array.from({ length: y.length + 1 }, (_, j) => j);
  for (let i = 1; i <= x.length; i++) {
    let diagonal = d[0]!;
    d[0] = i;
    for (let j = 1; j <= y.length; j++) {
      const above = d[j]!;
      d[j] = Math.min(above + 1, d[j - 1]! + 1, diagonal + (x[i - 1] === y[j - 1] ? 0 : 1));
      diagonal = above;
    }
  }
  return d[y.length]!;
}

/**
 * ctcPhonemes reads the phonemes of a recognizer's scores, `frames` rows of `tokens` each: the likeliest token of each
 * frame, a token repeated in successive frames once, without the blank and other special tokens, and | as a space.
 */
export function ctcPhonemes(scores: ArrayLike<number>, frames: number, tokens: number, vocab: Readonly<Record<string, number>>): string {
  const names = new Map(Object.entries(vocab).map(([name, id]) => [id, name]));
  let out = "";
  let last = -1;
  for (let t = 0; t < frames; t++) {
    let best = 0;
    for (let v = 1; v < tokens; v++) if (scores[t * tokens + v]! > scores[t * tokens + best]!) best = v;
    const name = names.get(best);
    if (best !== last && name !== undefined && !name.startsWith("<")) out += name === "|" ? " " : name;
    last = best;
  }
  return out.trim();
}

/** heardAsChanged tells whether the phonemes heard are closer to the word changed than to the word read right. */
export function heardAsChanged(heard: string, change: SoundChange): boolean {
  const h = ipaKey(heard);
  return editDistance(h, ipaKey(change.changed)) < editDistance(h, ipaKey(change.right));
}

/** syllableKeys are the syllables of SAPI pinyin, "lv 4 se 4", each as its letters and tone, ["lü4", "se4"]. */
export function syllableKeys(sapi: string): string[] {
  const parts = sapi.trim().split(/\s+/);
  const out: string[] = [];
  for (let i = 0; i + 1 < parts.length; i += 2) out.push(`${parts[i]!.replace(/v/g, "ü")}${parts[i + 1]}`);
  return out;
}

/** readingKeys are every reading of a character, as syllableKeys writes them, the neutral tone as 5. */
function readingKeys(char: string): string[] {
  return (pinyin(char, { toneType: "num", multiple: true, type: "array" }) as string[]).map((r) => r.replace(/0$/, "5"));
}

/**
 * pinyinDistance is how many syllables must be added, dropped or changed between the characters heard and the
 * syllables of a reading, a character matching a syllable when any of its readings is that syllable with its tone.
 */
export function pinyinDistance(heard: string, syllables: readonly string[]): number {
  const chars = [...heard].filter((c) => /\p{Script=Han}/u.test(c));
  const readings = chars.map(readingKeys);
  const d = Array.from({ length: syllables.length + 1 }, (_, j) => j);
  for (let i = 1; i <= chars.length; i++) {
    let diagonal = d[0]!;
    d[0] = i;
    for (let j = 1; j <= syllables.length; j++) {
      const above = d[j]!;
      d[j] = Math.min(above + 1, d[j - 1]! + 1, diagonal + (readings[i - 1]!.includes(syllables[j - 1]!) ? 0 : 1));
      diagonal = above;
    }
  }
  return d[syllables.length]!;
}

/** pinyinHeardAsChanged tells whether the characters a recognizer heard read closer to the word changed than to it read right. */
export function pinyinHeardAsChanged(heard: string, change: SoundChange): boolean {
  return pinyinDistance(heard, syllableKeys(change.changed)) < pinyinDistance(heard, syllableKeys(change.right));
}

/** SoundTake is one clip of the set, with what it was made from. */
export interface SoundTake {
  readonly id: string;
  readonly change: SoundChange;
  /** label is true for the word read right, false for it read with the sound changed. */
  readonly label: boolean;
  /** twin is the id of the same voice's clip of the word read right. */
  readonly twin: string;
  readonly samples: Int16Array;
}

/** SoundCheck is what the check found of one clip, and whether the set keeps it. */
export interface SoundCheck {
  readonly id: string;
  readonly kept: boolean;
  readonly difference?: number;
  readonly heard?: string;
}

/**
 * checkSounds checks each clip of the set, hearing with hear only the clips changed that differ from their twin, and
 * keeping those that asChanged finds heard as changed: phonemes in IPA by default, or characters by pinyinHeardAsChanged.
 */
export async function checkSounds(
  takes: readonly SoundTake[],
  hear: (samples: Int16Array) => Promise<string>,
  asChanged: (heard: string, change: SoundChange) => boolean = heardAsChanged,
): Promise<SoundCheck[]> {
  const byId = new Map(takes.map((t) => [t.id, t]));
  const out: SoundCheck[] = [];
  for (const t of takes) {
    if (t.label) {
      out.push({ id: t.id, kept: true });
      continue;
    }
    const twin = byId.get(t.twin);
    if (!twin) throw new Error(`${t.id}: the clip read right, ${t.twin}, is missing`);
    const d = difference(t.samples, twin.samples);
    if (d < MIN_DIFFERENCE) {
      out.push({ id: t.id, kept: false, difference: d });
      continue;
    }
    const heard = await hear(t.samples);
    out.push({ id: t.id, kept: asChanged(heard, t.change), difference: d, heard });
  }
  return out;
}
