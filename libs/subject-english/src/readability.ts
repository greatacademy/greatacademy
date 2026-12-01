// The readability of an English text by the Flesch–Kincaid grade level (Kincaid, Fishburne, Rogers and Chissom,
// 1975), the formula the CCSS appendix on text complexity lists among its quantitative measures: 0.39 times the words
// per sentence, plus 11.8 times the syllables per word, minus 15.59. Syllables are counted by the usual rules of
// thumb, which are close enough for a measure of a whole passage.

/** Readability is what a text was measured by: its words, sentences and syllables, and the grade they give. */
export interface Readability {
  readonly words: number;
  readonly sentences: number;
  readonly syllables: number;
  /** grade is the Flesch–Kincaid grade level, rounded to one decimal place. */
  readonly grade: number;
}

/** WORD matches a word: letters, with apostrophes and hyphens inside it. */
const WORD = /[A-Za-z]+(?:['’-][A-Za-z]+)*/gu;

/** syllables counts the syllables of an English word by its groups of vowels, at least one. */
export function syllables(word: string): number {
  const w = word.toLowerCase().replace(/['’]s?$/u, "");
  if (w.includes("-")) return w.split("-").reduce((n, part) => n + (part ? syllables(part) : 0), 0);
  if (w.length <= 3) return 1;
  const trimmed = w
    // A final e is silent, but not in -le after a consonant (ta-ble); nor is -ed after t or d (want-ed), or -es after a
    // hissing sound (box-es). Short words such as be and the are one syllable already.
    .replace(/(?:[^laeiouysxzcgh]es|[^laeiouydt]ed|[^laeiouy]e)$/u, (m) => m.slice(0, 1))
    .replace(/^y/u, "");
  const groups = trimmed.match(/[aeiouy]+/gu)?.length ?? 0;
  return Math.max(1, groups);
}

/** sentencesOf counts the sentences of a text: runs ended by a full stop, question or exclamation mark, at least one. */
function sentencesOf(text: string): number {
  const ends = text.match(/[.!?]+(?=["'”’)\]]*(?:\s|$))/gu)?.length ?? 0;
  // A last sentence without its mark, such as a line of a poem, still counts.
  const trailing = /[A-Za-z]["'”’)\]]*\s*$/u.test(text) ? 1 : 0;
  return Math.max(1, ends + trailing);
}

/** readability measures an English text by the Flesch–Kincaid grade level; a text with no words is grade 0. */
export function readability(text: string): Readability {
  const words = text.match(WORD) ?? [];
  const sentences = sentencesOf(text);
  const count = words.reduce((n, w) => n + syllables(w), 0);
  if (words.length === 0) return { words: 0, sentences, syllables: 0, grade: 0 };
  const grade = 0.39 * (words.length / sentences) + 11.8 * (count / words.length) - 15.59;
  return { words: words.length, sentences, syllables: count, grade: Math.round(grade * 10) / 10 };
}
