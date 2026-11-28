// Keeping the levels and the HSK courses within the learner's reach (docs/chinese-curriculum.md §8.3): in what a learner
// of Chinese as a foreign language reads, the English text, a character not taught by the topic or the topics before it
// has its pinyin written over it, and the questions of levels 1 to 3 gloss their words on demand. The Chinese text is
// for readers of Chinese and stays as it is. Options stay as they are too: pinyin over one option would tell that it is
// a character not yet taught, and so not the answer.

import type { CourseDef, Problem, Text, TopicDef } from "@ga/content";
import { type Glossed, longestWords, pinyinKey, withGlosses, withPinyin } from "@ga/subject-chinese";

import { componentReadings } from "./characters/components.ts";
import { knownCharacters, recognitionByGrade } from "./characters/index.ts";
import { rareReadings } from "./characters/rare.ts";
import { levelData } from "./hsk/data.ts";
import { levelCharacterId, levelWordId } from "./level-2/level.ts";
import { PLACES, STROKES } from "./strokes/index.ts";

/** GLOSSED_LEVELS are the levels whose questions gloss their words on demand. */
export const GLOSSED_LEVELS = 3;

/** reachCourses are the courses kept within reach: the levels and the HSK courses. */
export const reachCourses = (courses: readonly CourseDef[]): readonly CourseDef[] =>
  courses.filter((c) => /^chinese-(level|hsk)-/u.test(c.id));

/** glossCourses are the courses whose questions gloss their words: levels 1 to 3 and HSK 1 to 3. */
export const glossCourses = (courses: readonly CourseDef[]): readonly CourseDef[] =>
  courses.filter((c) => new RegExp(`^chinese-(level|hsk)-[1-${GLOSSED_LEVELS}]$`, "u").test(c.id));

/** topicsOf are the ids of a course's topics. */
const topicsOf = (course: CourseDef): readonly string[] => course.units.flatMap((u) => u.modules.flatMap((m) => m.topics));

/** ownCharacters are the characters each character topic teaches, of the levels and of the native grades. */
export const ownCharacters: ReadonlyMap<string, ReadonlySet<string>> = (() => {
  const out = new Map<string, ReadonlySet<string>>();
  for (const l of levelData)
    l.characters.forEach((b, i) => {
      out.set(levelCharacterId(l.level, i + 1), new Set(b.map((c) => c.char)));
    });
  for (const g of recognitionByGrade) for (const b of g.batches) out.set(b.topic.id, new Set(b.entries.map((e) => e.char)));
  // The topics of strokes teach the characters of the strokes' names: the basic strokes, then the turns and hooks.
  const basic = new Set(STROKES.slice(0, 6).join(""));
  out.set("strokes-basic", basic);
  out.set("strokes-turning", new Set([...STROKES.join("")].filter((c) => !basic.has(c))));
  // The topic of stroke order teaches the characters of its rules' names, such as 先横后竖.
  out.set("strokes-order", new Set(Object.keys(PLACES).join("")));
  return out;
})();

/** ownWords are the words each word topic of the levels teaches. */
const ownWords: ReadonlyMap<string, ReadonlySet<string>> = (() => {
  const out = new Map<string, ReadonlySet<string>>();
  for (const l of levelData)
    l.words.forEach((b, i) => {
      out.set(levelWordId(l.level, i + 1), new Set(b.map((w) => w.word)));
    });
  return out;
})();

/** taughtBy gives the characters taught by a topic and every topic before it in the graph. */
export function taughtBy(topics: readonly TopicDef[]): (id: string) => ReadonlySet<string> {
  const defs = new Map(topics.map((t) => [t.id, t]));
  const memo = new Map<string, ReadonlySet<string>>();
  const of = (id: string): ReadonlySet<string> => {
    const done = memo.get(id);
    if (done) return done;
    const out = new Set(ownCharacters.get(id) ?? []);
    memo.set(id, out);
    for (const p of defs.get(id)?.prerequisites ?? []) for (const c of of(p)) out.add(c);
    return out;
  };
  return of;
}

/** wordReadings are the syllables of every word of the levels, each character's in order. */
const wordReadings: ReadonlyMap<string, readonly string[]> = new Map(
  levelData.flatMap((l) => l.words.flat().map((w) => [w.word, w.syllables])),
);

/** charReadings are each character's usual reading: the levels' first, then the native grades', then the rarer look-alikes', then the components'. */
const charReadings: ReadonlyMap<string, string> = (() => {
  const out = new Map<string, string>();
  for (const l of levelData) for (const c of l.characters.flat()) if (!out.has(c.char)) out.set(c.char, c.reading);
  for (const [char, e] of knownCharacters) if (!out.has(char)) out.set(char, e.reading);
  for (const [char, reading] of rareReadings) if (!out.has(char)) out.set(char, reading);
  for (const [form, reading] of componentReadings) if (!out.has(form)) out.set(form, reading);
  return out;
})();

/** readingOf is a character's usual reading, or a component's, if it has one. */
export const readingOf = (char: string): string | undefined => charReadings.get(char);

/** inWords are the readings a character has in the words the native grades teach it with, by word. */
const inWords: ReadonlyMap<string, ReadonlyMap<string, string>> = (() => {
  const out = new Map<string, Map<string, string>>();
  for (const [char, e] of knownCharacters)
    for (const w of e.words) {
      const m = out.get(w.text) ?? new Map<string, string>();
      m.set(char, w.reading);
      out.set(w.text, m);
    }
  return out;
})();

const MOST = 8;
const isWord = (w: string): boolean => wordReadings.has(w) || inWords.has(w);

/** readRun gives the reading of each character of a run of characters: a word's where it stands in one, else its own. */
export function readRun(run: string): readonly (string | undefined)[] {
  return longestWords(run, isWord, MOST).flatMap((w) => {
    const syllables = wordReadings.get(w);
    if (syllables && syllables.length === [...w].length) return [...syllables];
    const within = inWords.get(w);
    return [...w].map((c) => within?.get(c) ?? charReadings.get(c));
  });
}

/**
 * glossMeaning is an English meaning as a gloss shows it, where no pinyin can be written over a character: a note in
 * brackets that names Chinese words is left out, and any other character is written in pinyin.
 */
export function glossMeaning(meaning: string): string {
  return meaning
    .replace(/\s*[(（][^)）]*\p{Script=Han}[^)）]*[)）]/gu, "")
    .replace(/\p{Script=Han}+/gu, (run) => readRun(run).join(""))
    .trim();
}

/** glossWords are the words of levels 1 to 3 and their glosses: pinyin and an English meaning. */
const glossWords: ReadonlyMap<string, { readonly pinyin: string; readonly meaning: string }> = (() => {
  const out = new Map<string, { pinyin: string; meaning: string }>();
  for (const l of levelData.slice(0, GLOSSED_LEVELS)) {
    for (const c of l.characters.flat()) if (!out.has(c.char)) out.set(c.char, { pinyin: c.reading, meaning: glossMeaning(c.meaning.en) });
    for (const w of l.words.flat()) out.set(w.word, { pinyin: w.written, meaning: glossMeaning(w.meaning.en) });
  }
  return out;
})();

/** enOnly rewrites the English of a text. */
const enOnly = (text: Text, rewrite: (s: string) => string): Text => ({ ...text, en: rewrite(text.en) });

/** optionsOf are the texts of a problem's options and its answer, which a gloss must not give away. */
function shownAnswers(problem: Problem): readonly string[] {
  const input = problem.answer.input as { options?: readonly Text[] } | undefined;
  const parts = [problem, ...(problem.parts ?? [])];
  return [
    ...(input?.options ?? []).flatMap((o) => [o.en, o["zh-CN"]]),
    ...parts.map((p) => p.canonical),
    ...parts.flatMap((p) => p.wrong ?? []),
  ];
}

/** glossSplit splits a run into words, glossing those that give nothing away. */
function glossSplit(own: ReadonlySet<string>, answers: readonly string[]): (run: string) => readonly Glossed[] {
  const lower = answers.map((a) => a.toLowerCase());
  return (run) =>
    longestWords(run, (w) => glossWords.has(w), MOST).map((w) => {
      const g = glossWords.get(w);
      if (!g || own.has(w) || [...w].some((c) => own.has(c))) return { text: w };
      const meaning = g.meaning.toLowerCase();
      if (answers.some((a) => a.includes(w)) || lower.some((a) => a.includes(meaning) || (a.length > 2 && meaning.includes(a))))
        return { text: w };
      return { text: w, gloss: `${g.pinyin} · ${g.meaning}` };
    });
}

/** Reach is how a topic's English is kept within reach: the characters it may use, and whether its questions gloss. */
interface Reach {
  readonly known: (char: string) => boolean;
  readonly gloss?: ReadonlySet<string>;
}

/** reachProblem writes pinyin over a problem's untaught characters and, when it glosses, glosses its questions. */
function reachProblem(problem: Problem, reach: Reach): Problem {
  const pinyin = (s: string) => withPinyin(s, reach.known, readRun);
  const split = reach.gloss ? glossSplit(reach.gloss, shownAnswers(problem)) : undefined;
  const ask = (s: string) => pinyin(split ? withGlosses(s, split) : s);
  // An option in English, such as a meaning, may name a character; an option in Chinese stays as it is.
  const option = (o: Text): Text => (/[A-Za-z]/u.test(o.en) ? enOnly(o, pinyin) : o);
  const input = problem.answer.input as { kind: string; options?: readonly Text[] } | undefined;
  const mistakes = (m: Problem["mistakes"]) => m?.map((x) => ({ ...x, feedback: enOnly(x.feedback, pinyin) }));
  return {
    ...problem,
    prompt: enOnly(problem.prompt, ask),
    solution: enOnly(problem.solution, pinyin),
    ...(input?.options && { answer: { ...problem.answer, input: { ...input, options: input.options.map(option) } } as Problem["answer"] }),
    ...(problem.mistakes && { mistakes: mistakes(problem.mistakes) }),
    ...(problem.parts && {
      parts: problem.parts.map((p) => ({
        ...p,
        prompt: enOnly(p.prompt, ask),
        solution: enOnly(p.solution, pinyin),
        ...(p.mistakes && { mistakes: mistakes(p.mistakes) }),
      })),
    }),
    ...(problem.part && {
      part: {
        ...problem.part,
        ...(problem.part.scenario && { scenario: enOnly(problem.part.scenario, ask) }),
        ...(problem.part.ask && { ask: enOnly(problem.part.ask, ask) }),
      },
    }),
  };
}

/** reachTopic keeps a topic's English within reach: its introduction, explanations, questions, solutions and feedback. */
function reachTopic(topic: TopicDef, reach: Reach): TopicDef {
  const pinyin = (s: string) => withPinyin(s, reach.known, readRun);
  return {
    ...topic,
    ...(topic.intro && { intro: enOnly(topic.intro, pinyin) }),
    knowledgePoints: topic.knowledgePoints.map((kp) => ({
      ...kp,
      explanation: enOnly(kp.explanation, pinyin),
      generate: (rng, difficulty) => reachProblem(kp.generate(rng, difficulty), reach),
    })),
  };
}

/** withinReach keeps the topics of the levels and the HSK courses within the learner's reach; other topics stay as they are. */
export function withinReach(topics: readonly TopicDef[], courses: readonly CourseDef[]): readonly TopicDef[] {
  const reached = new Set(reachCourses(courses).flatMap(topicsOf));
  const glossed = new Set(glossCourses(courses).flatMap(topicsOf));
  const taught = taughtBy(topics);
  return topics.map((topic) => {
    if (!reached.has(topic.id)) return topic;
    const own = taught(topic.id);
    const gloss = glossed.has(topic.id) ? new Set([...(ownWords.get(topic.id) ?? []), ...(ownCharacters.get(topic.id) ?? [])]) : undefined;
    return reachTopic(topic, { known: (c) => own.has(c), ...(gloss && { gloss }) });
  });
}

/** toneLast writes a syllable of pinyin with its tone as a number after it, as hao3; pinyinKey puts it after the vowel. */
export function toneLast(syllable: string): string {
  const key = pinyinKey(syllable);
  return `${key.replace(/\d/gu, "")}${key.match(/[1-5]/u)?.[0] ?? ""}`;
}

/** carriers are, for each syllable of a character's usual reading without its tone and with it, as hao3, a character so read; built when first needed. */
let carriers: ReadonlyMap<string, string> | undefined;

/** syllableCarriers builds carriers once. */
function syllableCarriers(): ReadonlyMap<string, string> {
  if (carriers) return carriers;
  const out = new Map<string, string>();
  for (const [char, reading] of charReadings) {
    if (/\s/u.test(reading)) continue;
    const key = toneLast(reading);
    const plain = key.replace(/\d/gu, "");
    if (!out.has(plain)) out.set(plain, char);
    if (!out.has(key)) out.set(key, char);
  }
  carriers = out;
  return out;
}

/** isSyllable tells whether a syllable without its tone, as hao, is the reading of a character. */
export const isSyllable = (plain: string): boolean => syllableCarriers().has(plain);

/** carrierOf is a character read as a syllable in a tone, else one read as the syllable in any, else 啊. */
export const carrierOf = (plain: string, tone: number): string =>
  syllableCarriers().get(`${plain}${tone}`) ?? syllableCarriers().get(plain) ?? "啊";
