// Texts read aloud for a reader who cannot read them yet (docs/chinese-curriculum.md §8.4): a text of Markdown is read
// paragraph by paragraph, each paragraph a recording, so that a paragraph many problems share is recorded once. The
// marks of Markdown and the pinyin written over characters are not read; pinyin in the text is said as the syllables
// it writes, an initial or a final alone as it is said when the table of pinyin is read aloud.

import { type Text, withAudio } from "@ga/content";
import { plainOf } from "@ga/subject-chinese";

import { heardAloud, heardSyllable, isRecorded, readAs, saidSsml, speak } from "./audio.ts";
import { wholeSsml } from "./opening.ts";
import { carrierOf, isSyllable, toneLast } from "./reach.ts";
import { WHOLE_TEXT } from "./recitation/poems.ts";

/** INITIAL_SAID are the syllables the initials, and y and w, are said by when read alone. */
const INITIAL_SAID: Readonly<Record<string, string>> = {
  b: "bo",
  p: "po",
  m: "mo",
  f: "fo",
  d: "de",
  t: "te",
  n: "ne",
  l: "le",
  g: "ge",
  k: "ke",
  h: "he",
  j: "ji",
  q: "qi",
  x: "xi",
  zh: "zhi",
  ch: "chi",
  sh: "shi",
  r: "ri",
  z: "zi",
  c: "ci",
  s: "si",
  y: "yi",
  w: "wu",
};

/** FINAL_SAID are the syllables finals that are no syllable as written are said by when read alone. */
const FINAL_SAID: Readonly<Record<string, string>> = {
  i: "yi",
  u: "wu",
  ü: "yu",
  v: "yu",
  ia: "ya",
  ie: "ye",
  iao: "yao",
  iu: "you",
  iou: "you",
  ian: "yan",
  in: "yin",
  iang: "yang",
  ing: "ying",
  iong: "yong",
  ua: "wa",
  uo: "wo",
  uai: "wai",
  ui: "wei",
  uei: "wei",
  uan: "wan",
  un: "wen",
  uen: "wen",
  uang: "wang",
  ueng: "weng",
  üe: "yue",
  ve: "yue",
  üan: "yuan",
  van: "yuan",
  ün: "yun",
  vn: "yun",
  ong: "weng",
};

/** said is the syllable and tone a word of pinyin is said as, or undefined for letters that say no syllable. */
function said(word: string): { readonly plain: string; readonly tone: number } | undefined {
  const lower = word.normalize("NFC").toLowerCase();
  const numbered = /^([a-zü]+)([1-5])$/u.exec(lower);
  const key = numbered ? `${numbered[1]}${numbered[2]}` : toneLast(lower);
  const m = /^([a-zü]+)([1-5])?$/u.exec(key);
  if (!m) return undefined;
  const plain = m[1]!.replaceAll("v", "ü");
  const tone = m[2] ? Number(m[2]) : 0;
  if (tone === 0 && INITIAL_SAID[plain]) return { plain: INITIAL_SAID[plain], tone: 1 };
  const final = FINAL_SAID[plain];
  if (final) return { plain: final, tone: tone === 0 ? 1 : tone };
  // A final of the table that no taught character is read as, such as eng, is still said as itself.
  if (!isSyllable(plain) && !/^(?:a|o|e|ai|ei|ao|ou|an|en|ang|eng|er)$/u.test(plain)) return undefined;
  return { plain, tone: tone === 0 ? (/^(a|o|e|ai|ei|ao|ou|an|en|ang|eng|er)$/u.test(plain) ? 1 : 5) : tone };
}

/**
 * heardPinyin asks for the recording of a syllable of pinyin, an initial or a final, as it is said when the table of
 * pinyin is read aloud, and gives its path; a word that says no syllable fails.
 */
export function heardPinyin(word: string): string {
  const s = said(word);
  if (!s) throw new Error(`aloud: ${word} says no syllable`);
  return heardSyllable(carrierOf(s.plain, s.tone), s.plain, s.tone);
}

/** PINYIN is a word of letters, with tone marks or a tone number: pinyin, or letters of the alphabet. */
const PINYIN = /[A-Za-zÀ-ɏ]+[1-5]?/gu;

/**
 * speakable is a paragraph of Markdown as it is read aloud: without its marks, the pinyin over its characters or its
 * drawings; the cells of a table are parted as words are.
 */
export function speakable(paragraph: string): string {
  return plainOf(paragraph)
    .replace(/\{\{figure \d+\}\}/gu, "")
    .replace(/<\/t[dh]>/gu, " ")
    .replace(/<[^>]*>/gu, "")
    .replace(/\$[^$]*\$/gu, "")
    .replace(/^\s*(?:[-*+]|\d+\.)\s+/gmu, "")
    .replace(/[*_`#>|~]/gu, " ")
    .replace(/[＿ˉˊˇˋ]/gu, " ")
    .replace(/\s+/gu, " ")
    .trim();
}

/** aloudSsml is the SSML that reads a paragraph aloud, each word of pinyin said as its syllable, other letters left out. */
export function aloudSsml(paragraph: string): string {
  const text = speakable(paragraph);
  let inner = "";
  let at = 0;
  for (const m of text.matchAll(PINYIN)) {
    inner += readAs(text.slice(at, m.index));
    at = m.index + m[0].length;
    const s = said(m[0]);
    if (!s) continue;
    inner += saidSsml(carrierOf(s.plain, s.tone), s.plain, s.tone);
  }
  inner += readAs(text.slice(at));
  return speak(inner);
}

/** paragraphsOf are the paragraphs of a text of Markdown that say something aloud. */
export const paragraphsOf = (markdown: string): readonly string[] =>
  markdown
    .split(/\n\s*\n/u)
    .map((p) => p.trim())
    .filter((p) => /[\p{Script=Han}\p{N}]/u.test(speakable(p)));

/**
 * readAloud gives a text with the recordings of its Chinese read aloud, paragraph by paragraph, when every one is
 * made; `always` asks for them even when tools/audio is not sampling, as for a text built once, such as an explanation.
 */
export function readAloud(text: Text, always: boolean): Text {
  // A whole text that opens an introduction is read as a text, a pause between its rows, in the readings over it.
  const paths = paragraphsOf(text["zh-CN"]).map((p) => heardAloud(p, () => (WHOLE_TEXT.test(p) ? wholeSsml(p) : aloudSsml(p)), always));
  return paths.length > 0 && paths.every(isRecorded) ? withAudio(text, "zh-CN", paths) : text;
}
