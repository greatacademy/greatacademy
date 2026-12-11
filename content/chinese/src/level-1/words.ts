// The word topics of level 1 (docs/chinese-curriculum.md §8.3): a batch of ten words of one theme, each found by its
// meaning, read in pinyin and put into a short sentence written with the characters taught so far.

import { type Generator, type Problem, same, slimmed, type Text, type TopicDef, t } from "@ga/content";
import { joinPinyin, pinyinSpellings, point, spokenSyllables, toneless, typed, typedGenerator, zhQuote } from "@ga/subject-chinese";

import { heard } from "../audio.ts";
import { toneName, typedAs } from "../characters/teach.ts";
import { type Clue, clueKey } from "../words/clues.ts";
import type { LevelOneCharacter } from "./characters.ts";
import { companionOf } from "./companions.ts";
import { type Asked, askedGenerator, dataLines, fields, masked, nearOf, spread, three, threeOf, toneOf, withTone } from "./kit.ts";

/** GAP marks where the word goes in a sentence. */
export const GAP = "＿＿";

/**
 * LevelOneWord is a level 1 word: its syllables, its meaning, a sentence to fill, the words kept apart from it and the
 * clue of its sentence, written by hand, once its level has clues.
 */
export interface LevelOneWord {
  readonly word: string;
  readonly syllables: readonly string[];
  /** breaks are what stands between each syllable and the next: nothing, a space or a hyphen. */
  readonly breaks: readonly string[];
  /** written is the word's pinyin as written by GB/T 16159: a word joined, the words of a phrase apart, the halves of an idiom hyphened. */
  readonly written: string;
  readonly meaning: Text;
  readonly sentence: string;
  readonly near: readonly string[];
  /** confusable are the words of the batch most often taken for this one, offered first among its wrong options. */
  readonly confusable: readonly string[];
  readonly clue?: Clue;
}

/** parseLevelOneWords reads a batch of level 1 words (see word-data.ts). */
export function parseLevelOneWords(data: string): readonly LevelOneWord[] {
  return parseLevelWords(data, 1);
}

/**
 * parseLevelWords reads a batch of words of a level, written as in level 1, naming the level in its errors; with the
 * level's clues, keyed by clueKey with the sentence counted as 1, each word takes the clue of its sentence.
 */
export function parseLevelWords(data: string, level: number, clues?: ReadonlyMap<string, Clue>): readonly LevelOneWord[] {
  return dataLines(data).map((line) => {
    const [word = "", pinyin = "", en = "", zh = "", sentence = "", near = ""] = fields(line, 5, 6, `level ${level}`);
    const tokens = pinyin.split(" ").map((s) => s.normalize("NFC"));
    const written = tokens.filter((s) => !SEPARATORS.has(s));
    if ([...word].length !== written.length) throw new Error(`level ${level} words: the pinyin of ${word}`);
    const syllables = spokenSyllables(word, written);
    if (zh.includes(word)) throw new Error(`level ${level} words: the meaning of ${word} uses it`);
    if (sentence.split(GAP).length !== 2) throw new Error(`level ${level} words: the sentence of ${word} needs one gap`);
    if (sentence.includes(word)) throw new Error(`level ${level} words: the sentence of ${word} gives it away`);
    const clue = clues?.get(clueKey(word, 1));
    const breaks = breaksOf(word, tokens, level);
    return {
      word,
      syllables,
      breaks,
      written: writeSyllables(syllables, breaks),
      meaning: t(en, zh),
      sentence,
      near: tokensOf(near).filter((n) => !n.startsWith(CONFUSABLE)),
      confusable: tokensOf(near)
        .filter((n) => n.startsWith(CONFUSABLE))
        .map((n) => n.slice(CONFUSABLE.length)),
      ...(clue ? { clue } : {}),
    };
  });
}

/** CONFUSABLE marks a word of the near column that is not kept apart but offered first: the word of the set most often taken for it. */
const CONFUSABLE = "≠";

/** tokensOf are the words of a column, none for an empty one. */
const tokensOf = (column: string): readonly string[] => (column === "" ? [] : column.split(" "));

/** SEPARATORS are the marks a word line puts between the syllables of two words: / for a space, - for the hyphen of an idiom. */
const SEPARATORS = new Map([
  ["/", " "],
  ["-", "-"],
]);

/**
 * breaksOf reads the marks of a word line's pinyin: what stands between each syllable and the next, nothing within a
 * word, a space between two words of a phrase, a hyphen between the halves of a four-character idiom.
 */
function breaksOf(word: string, tokens: readonly string[], level: number): readonly string[] {
  const breaks: string[] = [];
  let count = 0;
  for (const [i, token] of tokens.entries()) {
    const mark = SEPARATORS.get(token);
    if (mark === undefined) {
      if (count > 0 && breaks.length < count) breaks.push("");
      count++;
      continue;
    }
    if (count === 0 || i === tokens.length - 1 || SEPARATORS.has(tokens[i + 1]!))
      throw new Error(`level ${level} words: the pinyin of ${word} has a mark out of place`);
    if (mark === "-" && (tokens.length !== 5 || count !== 2))
      throw new Error(`level ${level} words: only the halves of a four-character idiom take a hyphen, not ${word}`);
    breaks.push(mark);
  }
  return breaks;
}

/** writeSyllables writes syllables as pinyin with the breaks between them, each word's syllables joined (see joinPinyin). */
export function writeSyllables(syllables: readonly string[], breaks: readonly string[]): string {
  const words: string[][] = [[]];
  const marks: string[] = [];
  syllables.forEach((s, i) => {
    words.at(-1)!.push(s);
    const mark = breaks[i] ?? "";
    if (i < syllables.length - 1 && mark !== "") {
      marks.push(mark);
      words.push([]);
    }
  });
  return words.map((w, i) => (i === 0 ? "" : marks[i - 1]) + joinPinyin(w)).join("");
}

/** pinyinOf writes the syllables of a word as one word of pinyin (see joinPinyin). */
export const pinyinOf = joinPinyin;

/** KEPT are characters whose tone changes in speech; their syllables are not changed to make wrong readings. */
const KEPT = new Set(["一", "不"]);

/** WrongReading is a reading of a word with the syllable `at` changed to `as`. */
interface WrongReading {
  readonly text: string;
  readonly at: number;
  readonly as: string;
}

/** wrongReadings are readings of a word with one tone changed, the syllables taking turns, then the neutral syllables. */
function wrongReadings(w: LevelOneWord, chars: ReadonlyMap<string, LevelOneCharacter>): readonly WrongReading[] {
  const own = [...w.word];
  const single = own.length === 1 ? chars.get(own[0]!) : undefined;
  const others = new Set(single ? single.others.map((r) => r.normalize("NFC")) : []);
  const variants = (index: number, tones: readonly number[]): readonly WrongReading[] =>
    tones
      .filter((k) => k !== toneOf(w.syllables[index]!))
      .map((k) => withTone(w.syllables[index]!, k))
      .filter((s) => !others.has(s))
      .map((s) => ({
        text: writeSyllables(
          w.syllables.map((x, j) => (j === index ? s : x)),
          w.breaks,
        ),
        at: index,
        as: s,
      }));
  const indices = w.syllables.map((_, i) => i).filter((i) => !KEPT.has(own[i]!));
  const toned = indices.filter((i) => toneOf(w.syllables[i]!) !== 0).map((i) => variants(i, [1, 2, 3, 4]));
  const neutral = indices.filter((i) => toneOf(w.syllables[i]!) === 0).map((i) => variants(i, [1, 2, 3, 4]));
  const turns = (lists: readonly (readonly WrongReading[])[]): readonly WrongReading[] =>
    [0, 1, 2, 3].flatMap((r) => lists.map((l) => l[r]).filter((s): s is WrongReading => s !== undefined));
  return [...turns(toned), ...turns(neutral)];
}

/** LevelOneWordSpec describes a level 1 word topic. */
export interface LevelOneWordSpec {
  readonly id: string;
  readonly title: Text;
  readonly theme: Text;
  readonly prerequisites: readonly string[];
  readonly batch: readonly LevelOneWord[];
  /** chars are all the level 1 characters, whose other readings are never offered as wrong readings of a one-character word. */
  readonly chars: ReadonlyMap<string, LevelOneCharacter>;
  /** level names the level in errors; it is 1 when left out. */
  readonly level?: number;
  /**
   * earlier are the words of the level's batches before this one, offered where a meaning holds a character of its word:
   * a function, so that a slim topic holds no list of its own of every word before it.
   */
  readonly earlier?: () => readonly LevelOneWord[];
}

/** syllablesOf names each character of a word with its syllable and tone, in a locale. */
function syllablesOf(w: LevelOneWord, locale: "en" | "zh-CN"): string {
  return [...w.word]
    .map((ch, i) => {
      const s = w.syllables[i]!;
      return locale === "en" ? `${ch} ${s} (${toneName(s).en})` : `“${ch}”${s}（${toneName(s)["zh-CN"]}）`;
    })
    .join(locale === "en" ? ", " : "，");
}

/** joinedNote says how the syllables of a word are joined, naming an apostrophe where one is written. */
function joinedNote(w: LevelOneWord): Text {
  const marked = w.syllables.filter((s, i) => i > 0 && /^[aoe]/u.test(toneless(s)));
  if (w.syllables.length === 1) return t("It is one syllable, written alone.", "它只有一个音节，单独写。");
  if (w.breaks.includes("-"))
    return t(
      `An idiom of two halves, it is written ${w.written}: each half joined, a hyphen between them.`,
      `成语分成前后两半，写作 ${w.written}：每一半连写，中间加连接号。`,
    );
  if (w.breaks.includes(" "))
    return t(
      `It is a phrase of several words, written ${w.written}: each word's syllables joined, a space between words.`,
      `它由几个词组成，写作 ${w.written}：每个词的音节连写，词和词之间空格。`,
    );
  return marked.length > 0
    ? t(
        `Written as one word, they are joined, with an apostrophe before ${marked.join(", ")}, which starts with a, o or e.`,
        `连成一个词来写，${marked.join("、")} 以 a、o、e 开头，前面加隔音符号“'”。`,
      )
    : t("Written as one word, they are joined with no space.", "连成一个词来写，音节之间不空格。");
}

/**
 * backCheck checks a reading of a word the other way. A word of one character is read in a second word that has it,
 * so the check does not repeat the answer; a longer word is read back from each syllable of the pinyin to its character.
 */
function backCheck(w: LevelOneWord, level: number): Text {
  const chars = [...w.word];
  const right = w.written;
  const [only] = w.syllables;
  if (chars.length === 1 && only !== undefined) {
    const other = companionOf(w.word, only, level);
    return t(
      `**Check.** Find ${w.word} in another word: in ${other.word} (${other.pinyin}) it is read ${only} as well, so ${right} is its reading here too.`,
      `**检验。** 在别的词里找“${w.word}”：“${other.word}”（${other.pinyin}）里的“${w.word}”也读 ${only}，所以这里读 ${right}。`,
    );
  }
  return t(
    `**Check.** Read ${right} back into characters: ${w.syllables.map((s, i) => `${s} is ${chars[i]}`).join(", ")}, which writes ${w.word}, the word asked about.`,
    `**检验。** 从拼音 ${right} 读回汉字：${w.syllables.map((s, i) => `${s} 是“${chars[i]}”`).join("，")}，合起来写作“${w.word}”，和题目里的词一致。`,
  );
}

/** saidNote says how 一 and 不 of a word are marked: in the tone said before the next syllable, or in their own tone. */
function saidNote(w: LevelOneWord): Text {
  const notes = [...w.word].flatMap((ch, i): Text[] => {
    if (!KEPT.has(ch) || w.syllables.length === 1) return [];
    const s = w.syllables[i]!;
    const tone = toneOf(s);
    if (ch === "一" && tone === 2)
      return [t(`${ch} is marked ${s}, as it is said before a fourth tone.`, `“一”在第四声前读第二声，标作 ${s}。`)];
    if (ch === "一" && tone === 4)
      return [
        t(`${ch} is marked ${s}, as it is said before a first, second or third tone.`, `“一”在第一、二、三声前读第四声，标作 ${s}。`),
      ];
    if (ch === "不" && tone === 2)
      return [t(`${ch} is marked ${s}, as it is said before a fourth tone.`, `“不”在第四声前读第二声，标作 ${s}。`)];
    if (tone === 0) return [t(`${ch} is light here, ${s}.`, `“${ch}”在这里读轻声，标作 ${s}。`)];
    return [t(`${ch} keeps its own tone here, ${s}.`, `“${ch}”在这里读原调 ${s}。`)];
  });
  return t(notes.map((n) => ` ${n.en}`).join(""), notes.map((n) => n["zh-CN"]).join(""));
}

/** buildLevelOneWordTopic builds a level 1 word topic with its three knowledge points. */
function buildLevelOneWordTopic(spec: LevelOneWordSpec): TopicDef {
  const { batch, id } = spec;
  const level = spec.level ?? 1;
  const byWordAll = new Set(batch.map((w) => w.word));
  const near = nearOf(
    batch.map((w) => ({ key: w.word, near: w.near })),
    `level ${level}`,
  );
  for (const [i, w] of batch.entries()) {
    for (const v of batch.slice(i + 1)) {
      if (w.meaning.en === v.meaning.en || w.meaning["zh-CN"] === v.meaning["zh-CN"]) {
        throw new Error(`level ${level} words: ${w.word} and ${v.word} mean the same`);
      }
    }
  }
  // A word's confusable words come first among its mates, in either direction (see LevelOneWord).
  const confusable = (w: LevelOneWord, v: LevelOneWord) => w.confusable.includes(v.word) || v.confusable.includes(w.word);
  for (const w of batch)
    for (const c of w.confusable)
      if (!byWordAll.has(c) || near.get(w.word)!.has(c))
        throw new Error(`level ${level} words: ${c}, offered first against ${w.word}, is not in its batch or is kept apart`);
  const mates = (w: LevelOneWord, i: number): readonly LevelOneWord[] => {
    const all = spread(batch, i).filter((v) => !near.get(w.word)!.has(v.word));
    return [...all.filter((v) => confusable(w, v)), ...all.filter((v) => !confusable(w, v))];
  };
  const pinyin = (w: LevelOneWord): string => w.written;
  const byWord = new Map(batch.map((w) => [w.word, w]));
  const earlier = spec.earlier?.() ?? [];
  const known = new Map([...earlier, ...batch].map((w) => [w.word, w]));
  const whole = (w: LevelOneWord, put: string = w.word): string => w.sentence.replace(GAP, put);
  const inSentence = (w: LevelOneWord): Text =>
    t(
      `**Check.** Put it in a sentence: ${whole(w)} It reads well, so the meaning went to the right word.`,
      `**检验。** 把它放进句子里读一读：${whole(w)}句子通顺，说明意思和词对上了。`,
    );
  const otherWord = (w: LevelOneWord, v: LevelOneWord): Text =>
    t(
      `${v.word} (${pinyin(v)}) means "${v.meaning.en}", not "${w.meaning.en}".`,
      `“${v.word}”（${pinyin(v)}）的意思是${zhQuote(v.meaning["zh-CN"])}，不是${zhQuote(w.meaning["zh-CN"])}。`,
    );

  const form: readonly Asked[] = batch.map((w, i) => {
    // A meaning that holds a character of its word is matched against words that hold it too, from this batch or before.
    const others = [...mates(w, i), ...earlier.filter((v) => !w.near.includes(v.word) && v.meaning["zh-CN"] !== w.meaning["zh-CN"])];
    const wrong = masked(
      w.word,
      w.meaning["zh-CN"],
      threeOf(
        `the word of ${w.word}`,
        w.word,
        mates(w, i).map((v) => v.word),
        `level ${level}`,
      ),
      others.map((v) => v.word),
      2,
    ) as [string, string, string];
    return {
      shown: w.meaning,
      right: same(w.word),
      wrong: three(wrong),
      ...(wrong[0] !== undefined && byWord.has(wrong[0]) && confusable(w, byWord.get(wrong[0])!) && { first: true }),
      solution: t(
        `The meaning "${w.meaning.en}" is the word **${w.word}**, read ${pinyin(w)}.\n\n${inSentence(w).en}`,
        `${zhQuote(w.meaning["zh-CN"])}这个意思，是词语 **${w.word}**，读 ${pinyin(w)}。\n\n${inSentence(w)["zh-CN"]}`,
      ),
      reasons: [otherWord(w, known.get(wrong[0])!), otherWord(w, known.get(wrong[1])!), otherWord(w, known.get(wrong[2])!)],
    };
  });

  const reading: readonly Asked[] = batch.map((w, i) => {
    const right = pinyin(w);
    const changed = new Map<string, WrongReading>();
    for (const r of wrongReadings(w, spec.chars)) if (!changed.has(r.text)) changed.set(r.text, r);
    const ofWord = new Map<string, LevelOneWord>();
    for (const v of spread(batch, i)) if (!changed.has(pinyin(v)) && !ofWord.has(pinyin(v))) ofWord.set(pinyin(v), v);
    const wrong = threeOf(`the reading of ${w.word}`, right, [...changed.keys(), ...ofWord.keys()], `level ${level}`);
    const notThe = (x: string): Text => {
      const r = changed.get(x);
      if (r) {
        const ch = [...w.word][r.at]!;
        const s = w.syllables[r.at]!;
        return t(
          `${x} changes one tone: ${ch} is read ${s}, with ${toneName(s).en}, not ${r.as}.`,
          `${x} 有一个声调错了：“${ch}”读 ${s}，${toneName(s)["zh-CN"]}，不读 ${r.as}。`,
        );
      }
      const v = ofWord.get(x)!;
      return t(
        `${x} is the pinyin of ${v.word}, another word of this set, which means "${v.meaning.en}".`,
        `${x} 是这一组另一个词“${v.word}”的拼音，“${v.word}”的意思是${zhQuote(v.meaning["zh-CN"])}。`,
      );
    };
    const keptNote = saidNote(w);
    return {
      shown: same(w.word),
      right: same(right),
      wrong: three(wrong),
      solution: t(
        `**${w.word}** means "${w.meaning.en}". Syllable by syllable: ${syllablesOf(w, "en")}.${keptNote.en}\n\n${joinedNote(w).en}\n\n${backCheck(w, level).en}`,
        `**${w.word}**的意思是${zhQuote(w.meaning["zh-CN"])}。一个字一个字地读：${syllablesOf(w, "zh-CN")}。${keptNote["zh-CN"]}\n\n${joinedNote(w)["zh-CN"]}\n\n${backCheck(w, level)["zh-CN"]}`,
      ),
      reasons: [notThe(wrong[0]), notThe(wrong[1]), notThe(wrong[2])],
    };
  });

  const use: readonly Asked[] = batch.map((w, i) => {
    const wrong = threeOf(
      `the gap of ${w.word}`,
      w.word,
      mates(w, i).map((v) => v.word),
      `level ${level}`,
    );
    const clue = w.clue;
    const notThe = (x: string): Text => {
      const v = byWord.get(x)!;
      if (clue)
        return t(
          `${clue.why.en} ${v.word} means "${v.meaning.en}", so it does not fit.`,
          `线索是${zhQuote(clue.why["zh-CN"])}，而“${v.word}”的意思是${zhQuote(v.meaning["zh-CN"])}，填不进去。`,
        );
      return t(
        `With ${v.word}, "${v.meaning.en}", the sentence would read ${whole(w, v.word)} That is wrong or makes no sense.`,
        `填“${v.word}”（${v.meaning["zh-CN"]}），句子成了${zhQuote(whole(w, v.word))}，意思不对或说不通。`,
      );
    };
    return {
      shown: same(w.sentence),
      right: same(w.word),
      wrong: three(wrong),
      ...(wrong[0] !== undefined && byWord.has(wrong[0]) && confusable(w, byWord.get(wrong[0])!) && { first: true }),
      solution: t(
        clue
          ? `The sentence is ${whole(w)}\n\n${clue.why.en} **${w.word}** (${pinyin(w)}) means "${w.meaning.en}".\n\n**Check.** Read the sentence whole with ${w.word} in the gap: ${whole(w, `**${w.word}**`)} It reads as one sentence, and "${w.meaning.en}" is what the words around the gap ask for.`
          : `The sentence is ${whole(w)} **${w.word}** (${pinyin(w)}) means "${w.meaning.en}".\n\n**Check.** Read the sentence whole with ${w.word} in the gap: ${whole(w, `**${w.word}**`)} It reads as one sentence, and "${w.meaning.en}" is what the words around the gap ask for.`,
        clue
          ? `完整的句子是：${whole(w)}\n\n线索是${zhQuote(clue.why["zh-CN"])}，“**${w.word}**”（${pinyin(w)}）的意思正是${zhQuote(w.meaning["zh-CN"])}。\n\n**检验。** 把“${w.word}”放进横线，完整读一遍：${whole(w, `**${w.word}**`)}句子通顺，横线前后的词要的正是${zhQuote(w.meaning["zh-CN"])}这个意思。`
          : `完整的句子是：${whole(w)}“**${w.word}**”（${pinyin(w)}）的意思是：${w.meaning["zh-CN"]}。\n\n**检验。** 把“${w.word}”放进横线，完整读一遍：${whole(w, `**${w.word}**`)}句子通顺，横线前后的词要的正是${zhQuote(w.meaning["zh-CN"])}这个意思。`,
      ),
      reasons: [notThe(wrong[0]), notThe(wrong[1]), notThe(wrong[2])],
    };
  });

  // Producing the word, not only finding it: its pinyin typed from its characters, the word typed from its sound and meaning.
  const typedPinyin = batch.map((w, i) => {
    const accepted = [...new Set([pinyin(w), ...pinyinSpellings(w.word, w.syllables)])];
    const keys = new Set(accepted.map((a) => toneless(a)));
    const wrong = wrongReadings(w, spec.chars)
      .map((r) => r.text)
      .filter((x) => !accepted.includes(x) && keys.has(toneless(x)))
      .slice(0, 3);
    return { item: typed(w.word, accepted, wrong), solution: reading[i]!.solution };
  });
  const pinyinSolution = new Map(typedPinyin.map((x) => [x.item.shown, x.solution]));
  // The meaning in Chinese may hold the word itself, which would give it away; it is shown with a swung dash instead.
  const meaningOf = (w: LevelOneWord): Text => ({ ...w.meaning, "zh-CN": w.meaning["zh-CN"].replaceAll(w.word, "～") });
  for (const w of batch) heard(w.word);
  const writeWord: Generator = (rng): Problem => {
    const w = rng.cycle(batch);
    const i = batch.indexOf(w);
    const shown = meaningOf(w);
    return {
      prompt: t(
        `Listen, then type in characters the word you hear. It means "${shown.en}".`,
        `听录音，用汉字写出听到的词语。它的意思是${zhQuote(shown["zh-CN"])}。`,
      ),
      listen: [heard(w.word)],
      answer: { checker: "hanzi", expected: [w.word], input: { kind: "text" } },
      solution: t(
        `The recording says ${pinyin(w)}, and "${w.meaning.en}" is the word **${w.word}**. Type its pinyin and pick ${w.word} among the characters offered.\n\n${inSentence(w).en}`,
        `录音读的是 ${pinyin(w)}，意思是${zhQuote(w.meaning["zh-CN"])}的词语是 **${w.word}**。输入拼音，再从候选的字里选出“${w.word}”。\n\n${inSentence(w)["zh-CN"]}`,
      ),
      canonical: w.word,
      wrong: mates(w, i)
        .slice(0, 2)
        .map((v) => v.word),
    };
  };

  const list = (locale: "en" | "zh-CN"): string =>
    batch.map((w) => `- **${w.word}** ${pinyin(w)}${locale === "en" ? ":" : "："} ${w.meaning[locale]}`).join("\n");
  const words = batch.map((w) => w.word).join("、");
  const first = batch[0]!;
  // The instances: a word and one of the set kept apart from it, a word of several syllables, a sentence and a word that does not fit it.
  const firstMate = mates(first, 0)[0]!;
  const oneWord = batch.filter((w) => w.breaks.every((b) => b === ""));
  const joined =
    oneWord.find((w) => w.syllables.some((s, i) => i > 0 && /^[aoe]/u.test(toneless(s)))) ??
    oneWord.find((w) => w.syllables.length > 1) ??
    oneWord[0] ??
    first;
  // A set with phrases or idioms says how their pinyin is written in parts.
  const phrase = batch.find((w) => w.breaks.includes(" "));
  const idiom = batch.find((w) => w.breaks.includes("-"));
  const phraseRule = t(
    [
      phrase ? ` A phrase is written word by word, a space between its words: **${phrase.word}** is ${pinyin(phrase)}.` : "",
      idiom ? ` An idiom of two halves is written with a hyphen between them: **${idiom.word}** is ${pinyin(idiom)}.` : "",
    ].join(""),
    [
      phrase ? `词组按词分写，词和词之间空格：“${phrase.word}”写作 ${pinyin(phrase)}。` : "",
      idiom ? `能分成两半的成语，两半之间加连接号：“${idiom.word}”写作 ${pinyin(idiom)}。` : "",
    ].join(""),
  );
  const joinedWrong = wrongReadings(joined, spec.chars)[0];
  const readWatch = joinedWrong
    ? t(
        `> **Watch out.** One wrong tone makes another reading: ${joinedWrong.text} is not ${pinyin(joined)}. Read the tone mark of every syllable.`,
        `> **注意。** 一个声调错了，就是另一个读音：${joinedWrong.text} 不是 ${pinyin(joined)}。每个音节的声调符号都要看清。`,
      )
    : t(
        `> **Watch out.** 一 and 不 are marked in the tone they are said in, which depends on the syllable after them: ${pinyin(joined)}.`,
        `> **注意。** “一”“不”按实际读的变调标写，读什么调要看后面的音节：${pinyin(joined)}。`,
      );
  return {
    id,
    title: spec.title,
    summary: t(
      `Ten words about ${spec.theme.en.toLowerCase()}, ${words}: finding each by its meaning, reading it, using it in a sentence, and writing it.`,
      `“${spec.theme["zh-CN"]}”的十个词语：${words}。按意思找词，读准拼音，在句子里用对，再自己写出来。`,
    ),
    intro: t(
      `These ${batch.length} words are about ${spec.theme.en.toLowerCase()}, each written with characters you know. Take **${first.word}**: it is read **${pinyin(first)}** and means "${first.meaning.en}", as in ${whole(first)} You will find each word by its meaning, read it in pinyin and put it into a sentence.\n\n${list("en")}`,
      `这${batch.length}个词语都和“${spec.theme["zh-CN"]}”有关，都是用学过的字写的。比如 **${first.word}**：读 **${pinyin(first)}**，意思是${zhQuote(first.meaning["zh-CN"])}，可以说：${whole(first)}下面要按意思找词，读准拼音，再把词用进句子里。\n\n${list("zh-CN")}`,
    ),
    prerequisites: [...spec.prerequisites],
    encompasses: [],
    strand: "words",
    knowledgePoints: [
      point(
        `${id}-meaning`,
        t("Finding the Word", "按意思找词"),
        t(
          `Each word is written with characters you know. Think of what each character means, then of the word they make together. Take "${first.meaning.en}": it is the word **${first.word}**, read ${pinyin(first)}.\n\n> **Watch out.** The words of one set share a theme, so they are easy to swap: ${first.word} means "${first.meaning.en}", but ${firstMate.word} means "${firstMate.meaning.en}". Match the whole meaning, not only the theme.`,
          `这些词都是用学过的字写的。想一想每个字的意思，再想它们合起来是什么词。比如${zhQuote(first.meaning["zh-CN"])}，就是词语 **${first.word}**，读 ${pinyin(first)}。\n\n> **注意。** 同一组的词说的是同一类事，容易混：“${first.word}”的意思是${zhQuote(first.meaning["zh-CN"])}，“${firstMate.word}”的意思却是${zhQuote(firstMate.meaning["zh-CN"])}。要对上整个意思，不能只看是哪一类。`,
        ),
        askedGenerator(t("Which word has this meaning?", "哪个词语是这个意思？"), form),
      ),
      point(
        `${id}-reading`,
        t("Reading the Word", "读准词语"),
        t(
          `A word of pinyin is written as one: its syllables are joined, and an apostrophe comes before a syllable that starts with a, o or e. A syllable with no tone mark is read in the neutral tone, light and short. 一 and 不 are marked in the tone they are said in: yí and bú before a fourth tone, yì before the other tones, and 一 keeps yī at the end of a word or as a number.${phraseRule.en} Take **${joined.word}**: ${syllablesOf(joined, "en")}; joined, it is **${pinyin(joined)}**.\n\n${readWatch.en}`,
          `一个词的拼音连在一起写；以 a、o、e 开头的音节前面加隔音符号“'”。没有调号的音节读轻声，又轻又短。“一”“不”按实际读的变调标写：在第四声前标 yí、bú，“一”在其他声调前标 yì，在词尾或表示数目、次序时标 yī。${phraseRule["zh-CN"]}比如 **${joined.word}**：${syllablesOf(joined, "zh-CN")}，连起来写作 **${pinyin(joined)}**。\n\n${readWatch["zh-CN"]}`,
        ),
        askedGenerator(t("Which is the pinyin of this word?", "这个词语的拼音是什么？"), reading),
      ),
      point(
        `${id}-use`,
        t("Using the Word", "选词填空"),
        t(
          `Read the whole sentence first, then try each word in the gap: only one makes the sentence say something true and complete. Take ${first.sentence}${first.clue ? ` ${first.clue.why.en}` : ""} With **${first.word}** it reads ${whole(first)}\n\n> **Watch out.** A word of the same theme can look right at a glance: with ${firstMate.word} the sentence would read ${whole(first, firstMate.word)}${first.clue ? ` ${firstMate.word} means "${firstMate.meaning.en}", which is not what the sentence needs.` : ""} Read the words just before and after the gap with the word in place.`,
          `先读完整个句子，再把每个词放进横线处试一试：只有一个词能让句子通顺、意思完整。比如${zhQuote(first.sentence)}，${first.clue ? `线索是${zhQuote(first.clue.why["zh-CN"])}，` : ""}填 **${first.word}**，就是：${whole(first)}\n\n> **注意。** 同一类的词乍一看也像能填：填“${firstMate.word}”，句子成了${zhQuote(whole(first, firstMate.word))}，${first.clue ? `而“${firstMate.word}”的意思是${zhQuote(firstMate.meaning["zh-CN"])}，不是句子需要的。` : "意思不对或说不通。"}要把词放进去，连着横线前后的词一起读。`,
        ),
        askedGenerator(t("Which word fills the gap?", "横线处填哪个词语？"), use),
      ),
      point(
        `${id}-typing`,
        t("Typing the Pinyin", "写出拼音"),
        t(
          `Now write the pinyin yourself, every syllable with its tone, as the word is said. Take **${joined.word}**: type **${pinyin(joined)}**, or with a number after each syllable, ${joined.syllables.map(typedAs).join(" ")}.\n\n${readWatch.en}`,
          `现在自己写出拼音，每个音节都带上声调，按词语实际的读音写。比如 **${joined.word}**：输入 **${pinyin(joined)}**，也可以在每个音节后面写数字：${joined.syllables.map(typedAs).join(" ")}。\n\n${readWatch["zh-CN"]}`,
        ),
        typedGenerator(
          "pinyin",
          t("Type the pinyin of this word.", "写出这个词语的拼音。"),
          typedPinyin.map((x) => x.item),
          (_canonical, shown) => pinyinSolution.get(shown)!,
        ),
      ),
      point(
        `${id}-writing`,
        t("Writing the Word", "听写词语"),
        t(
          `Write the word from its sound: listen, think of its meaning, then type its pinyin and pick its characters among those offered. Take "${first.meaning.en}", said ${pinyin(first)}: the word is **${first.word}**.\n\n> **Watch out.** Words of one sound can be written with other characters. Check that the characters you pick write the meaning you are given.`,
          `听音写词：听录音，想一想意思，再输入拼音，从候选的字里选出这个词。比如${zhQuote(first.meaning["zh-CN"])}，读 ${pinyin(first)}，这个词是 **${first.word}**。\n\n> **注意。** 同一个读音可以写成别的字。要看清选出的字写的是不是给出的意思。`,
        ),
        writeWord,
      ),
    ],
  };
}

/** levelOneWordTopic builds a level 1 word topic, keeping its problem banks only while they are used (see slimmed). */
export const levelOneWordTopic = slimmed(buildLevelOneWordTopic);

/** firstTwice is the first item that appears a second time in a list, or undefined when each appears once. */
export function firstTwice(items: readonly string[]): string | undefined {
  const seen = new Set<string>();
  for (const x of items) {
    if (seen.has(x)) return x;
    seen.add(x);
  }
  return undefined;
}
