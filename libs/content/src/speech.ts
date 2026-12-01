import { t } from "./text.ts";
import type { Checker, Json } from "./types.ts";

/** HeardWord is one word of what a speech service heard, with its score when pronunciation was assessed. */
export interface HeardWord {
  readonly word: string;
  /** accuracy is how well the word was pronounced, from 0 to 100, when assessed. */
  readonly accuracy?: number;
  /** error is what an assessment against a reference found: a word left out, added, or said so that it was hard to recognize. */
  readonly error?: "omission" | "insertion" | "mispronunciation";
  /** pinyin is the reading the reference gives a syllable of Chinese, when the service says it. */
  readonly pinyin?: string;
  /** wrong are the parts of a syllable of Chinese the assessment found wrong. */
  readonly wrong?: readonly SyllablePart[];
  /** sounds are the sounds of the word the assessment did not hear as clearly as it could, when it names the sounds heard. */
  readonly sounds?: readonly HeardSound[];
}

/** HeardSound is a sound of a word as an assessment heard it: the sound expected, in IPA, and how likely it was said. */
export interface HeardSound {
  readonly sound: string;
  /** score is how likely the sound expected was said, from 0 to 100, among the sounds the assessment heard there. */
  readonly score: number;
  /** heard is the sound most likely said there, when it is another. */
  readonly heard?: string;
}

/** SyllablePart is a part of a syllable of Chinese that can be said wrong: its initial, its final or its tone. */
export type SyllablePart = "initial" | "final" | "tone";

/**
 * Heard is what a speech service heard in a recording: the response to a
 * spoken problem. The server writes it from the service's answer, never the
 * client, and the checker reads it.
 */
export interface Heard {
  /** text is the words heard, as the service wrote them for reading. */
  readonly text: string;
  /** lexical is the words heard as said, when the service gives them: numbers and symbols in words, as "fifteen dollars" for "$15". */
  readonly lexical?: string;
  /** confidence is the service's confidence in the text, from 0 to 1. */
  readonly confidence: number;
  /** seconds is how long the speech lasted. */
  readonly seconds: number;
  /** accuracy, fluency and completeness are the assessment's scores from 0 to 100, when pronunciation was assessed. */
  readonly accuracy?: number;
  readonly fluency?: number;
  readonly completeness?: number;
  readonly words?: readonly HeardWord[];
}

/** SpeechMode is what a spoken problem asks: to repeat what was heard, to read a text aloud, or to say a sentence of one's own under a rule. */
export type SpeechMode = "repeat" | "read" | "say";

/** SpeechExpected is the speech checker's data. */
export interface SpeechExpected {
  readonly mode: SpeechMode;
  /** reference is the text to repeat or read. */
  readonly reference?: string;
  /** accept are the sentences that answer a "say" problem; any of them, in its normal form, is correct. */
  readonly accept?: readonly string[];
  /** minAccuracy is the pronunciation accuracy needed when pronunciation was assessed (*starting* 60). */
  readonly minAccuracy?: number;
  /**
   * minWordsPerMinute is the pace a text read aloud needs, in words heard in order per minute of speech
   * (wordsPerMinute), for a timed reading.
   */
  readonly minWordsPerMinute?: number;
}

/** MIN_CONFIDENCE is the confidence below which a recording that would be wrong is asked again and counts nothing (*starting*). */
export const MIN_CONFIDENCE = 0.5;

/**
 * RECHECK_CONFIDENCE is the confidence below which a recording that would be wrong is asked again, up to MAX_UNCLEAR
 * times for a question, before it counts (*starting*): a service unsure of what it heard is often wrong about it.
 */
export const RECHECK_CONFIDENCE = 0.75;

/** MAX_UNCLEAR is how many times a question asks again for a recording heard with less than RECHECK_CONFIDENCE (*starting*). */
export const MAX_UNCLEAR = 2;

/** MIN_ACCURACY is the pronunciation accuracy a word or text needs when assessed (*starting*): low enough that an accent that is understood passes. */
export const MIN_ACCURACY = 60;

/**
 * MIN_SOUND_SCORE is how likely each sound expected must be among the sounds an assessment heard, when it names them
 * (*starting*): a word's accuracy averages its sounds, so one sound changed, ship said as sheep, leaves it high, while
 * the sound's own score falls; 50 passes an understood accent and fails most sounds changed.
 */
export const MIN_SOUND_SCORE = 50;

/**
 * READ_SHARE is the share of a reference's words that must be heard in order (*starting*): 95%, the accuracy at which a
 * text is read independently, so that a word read wrong fails a sentence of fewer than twenty words and a speech service's
 * slip in a longer text does not.
 */
export const READ_SHARE = 0.95;

/** MAX_HEARD_CHARS is the longest response a spoken problem takes. */
export const MAX_HEARD_CHARS = 8000;

/** heardResponse writes what was heard as the response of a spoken problem. */
export function heardResponse(heard: Heard): string {
  return JSON.stringify(heard);
}

const score = (v: unknown) => (typeof v === "number" && v >= 0 && v <= 100 ? v : undefined);

/** parseHeard reads a spoken problem's response, or undefined when it is not one. */
export function parseHeard(response: string): Heard | undefined {
  let v: unknown;
  try {
    v = JSON.parse(response);
  } catch {
    return undefined;
  }
  if (!v || typeof v !== "object") return undefined;
  const o = v as Record<string, unknown>;
  if (typeof o.text !== "string" || typeof o.confidence !== "number" || typeof o.seconds !== "number") return undefined;
  const words = Array.isArray(o.words)
    ? o.words.flatMap((w): HeardWord[] => {
        if (!w || typeof w !== "object" || typeof (w as { word?: unknown }).word !== "string") return [];
        const x = w as Record<string, unknown>;
        const error = x.error === "omission" || x.error === "insertion" || x.error === "mispronunciation" ? x.error : undefined;
        const sounds = Array.isArray(x.sounds)
          ? x.sounds.flatMap((d): HeardSound[] => {
              if (!d || typeof d !== "object") return [];
              const y = d as Record<string, unknown>;
              const sc = score(y.score);
              if (typeof y.sound !== "string" || y.sound.length > 8 || sc === undefined) return [];
              return [{ sound: y.sound, score: sc, ...(typeof y.heard === "string" && y.heard.length <= 8 && { heard: y.heard }) }];
            })
          : [];
        const wrong = Array.isArray(x.wrong)
          ? x.wrong.filter((p): p is SyllablePart => p === "initial" || p === "final" || p === "tone")
          : [];
        return [
          {
            word: x.word as string,
            ...(score(x.accuracy) !== undefined && { accuracy: score(x.accuracy) }),
            ...(error && { error }),
            ...(typeof x.pinyin === "string" && x.pinyin.length <= 8 && { pinyin: x.pinyin }),
            ...(wrong.length > 0 && { wrong: [...new Set(wrong)] }),
            ...(sounds.length > 0 && { sounds }),
          },
        ];
      })
    : undefined;
  return {
    text: o.text,
    ...(typeof o.lexical === "string" && { lexical: o.lexical }),
    confidence: o.confidence,
    seconds: o.seconds,
    ...(score(o.accuracy) !== undefined && { accuracy: score(o.accuracy) }),
    ...(score(o.fluency) !== undefined && { fluency: score(o.fluency) }),
    ...(score(o.completeness) !== undefined && { completeness: score(o.completeness) }),
    ...(words && { words }),
  };
}

const CONTRACTIONS: readonly (readonly [RegExp, string])[] = [
  [/\bcan't\b/g, "cannot"],
  [/\bwon't\b/g, "will not"],
  [/\bshan't\b/g, "shall not"],
  [/\b(\w+)n't\b/g, "$1 not"],
  [/\bi'm\b/g, "i am"],
  [/\b(\w+)'re\b/g, "$1 are"],
  [/\b(\w+)'ve\b/g, "$1 have"],
  [/\b(\w+)'ll\b/g, "$1 will"],
  [/\b(\w+)'d\b/g, "$1 would"],
  [/\b(he|she|it|that|there|what|who|where|here)'s\b/g, "$1 is"],
  [/\blet's\b/g, "let us"],
  [/\bok\b/g, "okay"],
];

const ONES = [
  "zero",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "ten",
  "eleven",
  "twelve",
  "thirteen",
  "fourteen",
  "fifteen",
  "sixteen",
  "seventeen",
  "eighteen",
  "nineteen",
];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];

/** numberWords says a whole number below 100 in words, as "twenty five", or gives it back as it is. */
function numberWords(w: string): string {
  if (!/^\d{1,2}$/.test(w)) return w;
  const n = Number(w);
  if (n < 20) return ONES[n]!;
  return n % 10 === 0 ? TENS[n / 10]! : `${TENS[Math.floor(n / 10)]} ${ONES[n % 10]}`;
}

/**
 * spokenWords turns a text into the words a listener hears: lower case, no
 * punctuation, a clitic written apart joined to its word, contractions said in full, "OK" as "okay" and numbers below 100 in
 * words, since a speech service may write either form of what was said. A
 * Chinese character is a word of its own, one syllable, since Chinese is written
 * without spaces.
 */
export function spokenWords(text: string): string[] {
  let s = text
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[‘’]/g, "'")
    // A service may write a clitic apart, as "grandmother 's" or "do n't"; it is one word with the one before.
    .replace(/(\p{L})\s+('(?:s|re|ve|ll|d|m)|n't)(?![\p{L}'])/gu, "$1$2");
  for (const [re, by] of CONTRACTIONS) s = s.replace(re, by);
  return s
    .replace(/[^\p{L}\p{N}'\s-]/gu, " ")
    .replace(/(^|\s)'|'(\s|$)/g, " ")
    .replace(/\p{Script=Han}/gu, " $& ")
    .split(/[\s-]+/u)
    .filter(Boolean)
    .flatMap((w) => numberWords(w).split(" "));
}

/** MAX_PHRASES is the most phrases a recording is heard with. */
const MAX_PHRASES = 200;

/**
 * referencePhrases are what a speech service is told to expect in a recording of a text repeated or read: only the
 * words it might spell another way, names with their capitals and compounds with their hyphens, so that it writes
 * Tomas and not Thomas. Never the text itself or its other words: given those, a service hears a word read wrong as the
 * word meant ("I buyed" as "I bought"), which calibration measured on a third of sentences with an error. A word that
 * opens a sentence counts as a name only where the text capitalizes it elsewhere too, since phrases also send a
 * recording to a service that smooths grammar more.
 */
export function referencePhrases(reference: string): string[] {
  const tokens = reference
    .normalize("NFKC")
    .replace(/[‘’]/gu, "'")
    .split(/[\s—–"“”«»()[\]{}]+/u)
    .filter(Boolean);
  const bare = (w: string) => w.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");
  // Words capitalized where no sentence opens: names, whatever the text writes at a sentence's start.
  const ends = (w: string) => /[.!?:]$/u.test(w) && !/^(Mr|Mrs|Ms|Dr|St|Mt)\.$/u.test(w);
  const inside = new Set(tokens.filter((_, i) => i > 0 && !ends(tokens[i - 1]!)).map(bare));
  const words = tokens.map(bare).filter((w) => /\p{L}/u.test(w) && w !== "I" && (w.includes("-") || (/\p{Lu}/u.test(w) && inside.has(w))));
  return [...new Set(words)].slice(0, MAX_PHRASES);
}

/** heardInOrder is how many words of a reference were heard, in order: the longest common subsequence. */
export function heardInOrder(reference: readonly string[], heard: readonly string[]): number {
  let row = new Array<number>(heard.length + 1).fill(0);
  for (const r of reference) {
    const next = [0];
    for (let j = 1; j <= heard.length; j++) next.push(r === heard[j - 1] ? row[j - 1]! + 1 : Math.max(row[j]!, next[j - 1]!));
    row = next;
  }
  return row[heard.length]!;
}

/** BRITISH are endings spelled two ways that sound the same, British first, as a speech service may write either. */
const BRITISH: readonly (readonly [RegExp, string])[] = [
  [/our(s|ed|ing|ite|ites|able)?$/u, "or$1"],
  [/tre(s|d)?$/u, "ter$1"],
  [/is(e|es|ed|ing|ation|ations)$/u, "iz$1"],
  [/ys(e|es|ed|ing)$/u, "yz$1"],
  [/ogue(s)?$/u, "og$1"],
  [/ll(ed|ing|er|ers)$/u, "l$1"],
];

/** spelling is a word with the endings that sound the same written one way: colour and color, travelled and traveled. */
function spelling(word: string): string {
  let w = word;
  for (const [re, by] of BRITISH) w = w.replace(re, by);
  return w;
}

/** nameSound is a loose key of a name by its sound, so that Tomas and Thomas, or Katherine and Catherine, are one. */
const nameSound = (name: string) =>
  name
    .replace(/ph/gu, "f")
    .replace(/c(?=[aou])|ck|q/gu, "k")
    .replace(/(?<=.)h/gu, "")
    .replace(/(.)\1+/gu, "$1")
    .replace(/[aeiouy]+/gu, "a");

/** namesOf are the names of a text: its words with a capital that do not begin a sentence, in lower case. */
function namesOf(text: string): Set<string> {
  const names = new Set<string>();
  const tokens = text.normalize("NFKC").split(/\s+/u);
  tokens.forEach((raw, i) => {
    const word = raw.replace(/^[^\p{L}]+|[^\p{L}]+$/gu, "");
    const begins = i === 0 || /[.!?:]["”’)]*$/u.test(tokens[i - 1]!);
    if (!begins && word !== "I" && /^\p{Lu}\p{Ll}+$/u.test(word)) names.add(word.toLowerCase());
  });
  return names;
}

/**
 * asWritten rewrites what was heard where it sounds the same as the text but is written another way, so that the words
 * are compared by how they sound: a compound written whole or apart (lunchbox, lunch box), an ending spelled the British
 * or the American way, a name spelled another way (Thomas for Tomas), and a final t or d run into a next word that
 * begins with t or d, as in "got to" heard as "go to". A word heard that the text has is kept as it is, so a word read
 * wrong is never turned into a right one.
 */
export function asWritten(reference: string, heard: readonly string[]): string[] {
  const ref = spokenWords(reference);
  const has = new Set(ref);
  const names = namesOf(reference);
  const out: string[] = [];
  for (let j = 0; j < heard.length; j++) {
    const h = heard[j]!;
    if (has.has(h)) {
      out.push(h);
      continue;
    }
    const next = heard[j + 1];
    const split = ref.findIndex((r, i) => i + 1 < ref.length && r + ref[i + 1] === h);
    if (split >= 0) {
      out.push(ref[split]!, ref[split + 1]!);
      continue;
    }
    if (next !== undefined && !has.has(next) && has.has(h + next)) {
      out.push(h + next);
      j++;
      continue;
    }
    const same = ref.find(
      (r, i) =>
        spelling(r) === spelling(h) ||
        (names.has(r) && nameSound(r) === nameSound(h)) ||
        ((r === `${h}t` || r === `${h}d`) && /^(?:t|d)/u.test(ref[i + 1] ?? "")),
    );
    out.push(same ?? h);
  }
  return out;
}

/** FILLERS are the sounds a reader makes while thinking, which are never words added to a text. */
const FILLERS: ReadonlySet<string> = new Set(["um", "umm", "uh", "uhm", "er", "erm", "ah", "eh", "hmm", "mm"]);

/**
 * addedWords are the words heard that a reference does not have, beyond those read in place of one of its words, which
 * count once as missed: "more" in "more better". A filler is not one, nor a word of the text said again, as when a
 * reader goes back to the start of a phrase.
 */
export function addedWords(reference: readonly string[], heard: readonly string[]): string[] {
  const words = new Set(reference);
  const extra = heard.filter((w) => !words.has(w) && !FILLERS.has(w));
  const missed = reference.length - heardInOrder(reference, heard);
  return extra.slice(Math.min(missed, extra.length));
}

/** missedWords lists the words of a reference that were not heard in order, at most a few. */
function missedWords(reference: readonly string[], heard: readonly string[]): string[] {
  const missed: string[] = [];
  let j = 0;
  for (const r of reference) {
    const at = heard.indexOf(r, j);
    if (at < 0) missed.push(r);
    else j = at + 1;
  }
  return missed.slice(0, 5);
}

/** PARTS name the parts of a syllable of Chinese said wrong. */
const PARTS: Readonly<Record<SyllablePart, { en: string; zh: string }>> = {
  initial: { en: "initial", zh: "声母" },
  final: { en: "final", zh: "韵母" },
  tone: { en: "tone", zh: "声调" },
};

/** weakSounds are the sounds of a word heard less likely than MIN_SOUND_SCORE. */
const weakSounds = (w: HeardWord) => (w.sounds ?? []).filter((d) => d.score < MIN_SOUND_SCORE);

/** saidWrong tells whether a word was heard with a sound changed: a sound expected heard unlikely, or a part of a Chinese syllable said wrong. */
const saidWrong = (w: HeardWord) => weakSounds(w).length > 0 || (w.wrong?.length ?? 0) > 0;

/**
 * weakWords are the words an assessment scored below the bar or heard with a sound changed, at most a few, in English
 * and Chinese with the parts of a syllable said wrong or the sounds heard as others.
 */
function weakWords(heard: Heard, bar: number): { en: string; zh: string } {
  const weak = (heard.words ?? [])
    .filter((w) => w.error === "mispronunciation" || (w.accuracy !== undefined && w.accuracy < bar) || saidWrong(w))
    .slice(0, 5);
  const named = (w: HeardWord, lang: "en" | "zh") => {
    const sounds = weakSounds(w);
    if (sounds.length > 0) {
      const each = sounds.map((d) =>
        d.heard ? (lang === "en" ? `/${d.sound}/ heard as /${d.heard}/` : `/${d.sound}/ 听起来像 /${d.heard}/`) : `/${d.sound}/`,
      );
      return lang === "en" ? `${w.word} (${each.join(", ")})` : `${w.word}（${each.join("、")}）`;
    }
    return !w.wrong?.length
      ? w.word
      : lang === "en"
        ? `${w.word} (${w.wrong.map((p) => PARTS[p].en).join(", ")})`
        : `${w.word}（${w.wrong.map((p) => PARTS[p].zh).join("、")}）`;
  };
  return { en: weak.map((w) => named(w, "en")).join(", "), zh: weak.map((w) => named(w, "zh")).join("、") };
}

/**
 * speechChecker judges what was heard in a recording; expected is
 * SpeechExpected. Repeating and reading aloud need the reference's words heard
 * in order (all of a short one, READ_SHARE of a longer one), each word added
 * counting as one missed (addedWords), compared by how
 * they sound where a service spells them otherwise (asWritten), and, when
 * pronunciation was assessed, an accuracy that an understood accent reaches and, where the assessment names the sounds
 * heard, each sound expected heard as likely as MIN_SOUND_SCORE, and no part of a Chinese syllable said wrong;
 * a timed reading also needs minWordsPerMinute; saying a sentence needs one of the accepted sentences, word for word.
 */
export const speechChecker: Checker = {
  id: "speech",
  maxLength: MAX_HEARD_CHARS,
  check(expected, response) {
    const e = expected as unknown as SpeechExpected;
    const heard = parseHeard(response);
    if (!heard) return { correct: false };
    const said = spokenWords(heard.lexical ?? heard.text);
    // What was heard is said back, so that a learner can tell a word read wrong from a word not heard.
    const quoted = heard.text.trim().replace(/[.!?。！？]+$/u, "");
    const we = { en: `We heard “${quoted}”.`, zh: `我们听到的是“${quoted}”。` };
    if (e.mode === "say") {
      const ok = (e.accept ?? []).some((a) => spokenWords(a).join(" ") === said.join(" "));
      return ok ? { correct: true } : { correct: false, feedback: t(we.en, we.zh) };
    }
    const reference = spokenWords(e.reference ?? "");
    const as = asWritten(e.reference ?? "", said);
    const got = heardInOrder(reference, as);
    const need = reference.length <= 4 ? reference.length : Math.ceil(reference.length * READ_SHARE - 1e-9);
    const added = addedWords(reference, as);
    if (got < need && added.length === 0) {
      const missed = missedWords(reference, as).join(", ");
      return {
        correct: false,
        feedback: t(`${we.en} Listen again for: ${missed}.`, `${we.zh}再听一听这些词：${missed}。`),
      };
    }
    if (got - added.length < need) {
      const extra = added.slice(0, 5).join(", ");
      const missed = missedWords(reference, as).join(", ");
      return {
        correct: false,
        feedback: missed
          ? t(
              `${we.en} Listen again for: ${missed}. Say only the words of the text, without: ${extra}.`,
              `${we.zh}再听一听这些词：${missed}。只说原文中的词，不要加：${extra}。`,
            )
          : t(`${we.en} Say only the words of the text, without: ${extra}.`, `${we.zh}只说原文中的词，不要加：${extra}。`),
      };
    }
    const bar = e.minAccuracy ?? MIN_ACCURACY;
    if ((heard.accuracy !== undefined && heard.accuracy < bar) || (heard.words ?? []).some(saidWrong)) {
      const weak = weakWords(heard, bar);
      return {
        correct: false,
        feedback: weak.en
          ? t(`Listen again and copy these words closely: ${weak.en}.`, `再听一遍，仔细模仿这些词：${weak.zh}。`)
          : t("Listen again and copy the sounds closely.", "再听一遍，仔细模仿其中的音。"),
      };
    }
    const pace = e.minWordsPerMinute;
    if (pace !== undefined && heard.seconds > 0) {
      const read = wordsPerMinute(e.reference ?? "", heard);
      if (read < pace)
        return {
          correct: false,
          feedback: t(
            `You read every word, at ${read} words a minute; the aim is ${pace}. Read it again in phrases, without stopping at each word.`,
            `每个词都读到了，速度是每分钟 ${read} 个词；目标是 ${pace} 个。再读一遍，按意群连着读，不要每个词都停一下。`,
          ),
        };
    }
    return { correct: true };
  },
};

/** wordsPerMinute is how fast a text was read: the reference's words heard in order, per minute of speech. */
export function wordsPerMinute(reference: string, heard: Heard): number {
  if (heard.seconds <= 0) return 0;
  const said = asWritten(reference, spokenWords(heard.lexical ?? heard.text));
  return Math.round((heardInOrder(spokenWords(reference), said) * 60) / heard.seconds);
}

/** speechExpected checks that a checker's data is a SpeechExpected, for the compiler. */
export function speechExpected(v: Json): v is Json & SpeechExpected {
  if (!v || typeof v !== "object" || Array.isArray(v)) return false;
  const o = v as Record<string, Json>;
  if (o.mode === "say") return Array.isArray(o.accept) && o.accept.length > 0 && o.accept.every((a) => typeof a === "string");
  if (o.minWordsPerMinute !== undefined && !(typeof o.minWordsPerMinute === "number" && o.minWordsPerMinute > 0)) return false;
  return (o.mode === "repeat" || o.mode === "read") && typeof o.reference === "string" && spokenWords(o.reference).length > 0;
}
