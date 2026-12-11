import { wordCount } from "./checkers.ts";
import { createRng } from "./rng.ts";
import type { Locale } from "./text.ts";
import type { AnswerSpec, CourseDef, InputSpec, PassageDef, Problem, SubjectDef, TopicDef } from "./types.ts";

/**
 * PRICING holds the constants of a lesson's standard minutes: how long a serious learner at the lesson's level takes
 * to read it and to work its practice. 1 XP is one such minute (Content §3).
 */
export const PRICING = {
  /** readWordsPerMinute is the pace of studying an intro, an explanation or a worked example. */
  readWordsPerMinute: 120,
  /** workWordsPerMinute is the pace of working a problem through, read from its prompt and its worked solution. */
  workWordsPerMinute: 100,
  /** hearWordsPerMinute is the pace of a text read aloud. */
  hearWordsPerMinute: 130,
  /** listenMinutes is the time of one recording played to answer, heard once or twice. */
  listenMinutes: 0.5,
  /** problemsPerPoint is the fewest practice problems a knowledge point passes with, unless a model judges them: then one. */
  problemsPerPoint: 2,
  /** entryMinutes is the time of giving an answer of each kind, once it is known. */
  entryMinutes: {
    choice: 0.25,
    order: 0.5,
    text: 0.5,
    math: 0.75,
    plot: 1,
    arrows: 1,
    strokes: 0.5,
    speech: 0.5,
    writing: 1,
  } satisfies Record<InputSpec["kind"], number>,
  /**
   * composeWordsPerMinute is the pace of writing a text a model judges: planning, drafting and checking it, as exams
   * allow about forty minutes for 250 words. A Chinese character counts as half a word, as in reading.
   */
  composeWordsPerMinute: 6,
  /** talkMinutesPerMinute is the time of a talk for each minute it may last: preparing it, then saying it. */
  talkMinutesPerMinute: 3,
  /** samples are the seeds a knowledge point's problems are sampled with. */
  samples: [1, 2, 3],
} as const;

/**
 * YOUNG_PACE is the pace of a course for children of about five to seven, who are learning to read: they take half as
 * long again over reading, thinking and answering as an older learner over work of their own level.
 */
export const YOUNG_PACE = 1.5;

/** PricingOptions say whom a topic is priced for: the locale its texts are read in, and how long its learners take. */
export interface PricingOptions {
  readonly locale: Locale;
  /** pace multiplies the standard minutes, more than 1 for young children (CourseDef.pace). */
  readonly pace: number;
}

/**
 * readingWords counts the words of a text as a reader takes them: markup, pictures and the pinyin over characters left
 * out, each formula as one word, and each Chinese character as half a word, since a reader takes in about twice as many
 * characters as words a minute.
 */
export function readingWords(text: string): number {
  const plain = text
    .replace(/<(rt|rp)>[\s\S]*?<\/\1>/g, "")
    .replace(/<[^>]*>/g, "")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\$\$[\s\S]*?\$\$|\$[^$]*\$/g, " x ");
  const han = plain.match(/\p{Script=Han}/gu)?.length ?? 0;
  return wordCount(plain) - han / 2;
}

/**
 * entryMinutes is the time of giving an answer once it is known; a text a model judges takes its writing, at least
 * its fewest words at the pace of composing, and a talk its preparing and saying.
 */
function entryMinutes(answer: AnswerSpec, canonical: string): number {
  const p = PRICING;
  const input = answer.input;
  if (input.kind !== "writing" || answer.judged === undefined) return p.entryMinutes[input.kind];
  if (input.spoken !== undefined && input.maxSeconds !== undefined) return (input.maxSeconds / 60) * p.talkMinutesPerMinute;
  // minWords counts each Chinese character as a word; the model answer tells how many words a reader takes them for.
  const counted = wordCount(canonical);
  const scale = counted > 0 ? readingWords(canonical) / counted : 1;
  return Math.max(p.entryMinutes.writing, (input.minWords * scale) / p.composeWordsPerMinute);
}

/** workMinutes is the time of working one problem: reading it, working it through, and giving each answer. */
function workMinutes(problem: Problem, locale: Locale): number {
  const p = PRICING;
  const heard =
    (problem.listen?.length ?? 0) * p.listenMinutes + (problem.hear ? readingWords(problem.hear[locale]) / p.hearWordsPerMinute : 0);
  const steps = problem.parts ?? [problem];
  const answers = steps.reduce(
    (sum, s) =>
      sum +
      entryMinutes(s.answer, s.canonical) +
      (readingWords(s.prompt[locale]) + readingWords(s.solution[locale])) / p.workWordsPerMinute,
    0,
  );
  // A multistep problem's own prompt sets the scene its parts work in.
  const scene = problem.parts ? (readingWords(problem.prompt[locale]) + readingWords(problem.solution[locale])) / p.workWordsPerMinute : 0;
  return heard + answers + scene;
}

/**
 * standardMinutes is the time a serious learner at the topic's level takes over its lesson: reading the intro, and for
 * each knowledge point its explanation and worked example, unless the topic is practice-only, then working the fewest
 * problems that pass it: two, or one text when a model judges them. Problems are sampled with fixed seeds, at medium
 * difficulty when tiered, so the time is deterministic.
 */
export function standardMinutes(topic: TopicDef, options: PricingOptions): number {
  const p = PRICING;
  const { locale } = options;
  let minutes = topic.intro ? readingWords(topic.intro[locale]) / p.readWordsPerMinute : 0;
  for (const kp of topic.knowledgePoints) {
    let work = 0;
    let example = 0;
    for (const seed of p.samples) {
      const problem = kp.generate(createRng(seed), kp.tiered ? "medium" : undefined);
      work += workMinutes(problem, locale);
      example += (readingWords(problem.prompt[locale]) + readingWords(problem.solution[locale])) / p.readWordsPerMinute;
    }
    work /= p.samples.length;
    example /= p.samples.length;
    if (!topic.practiceOnly) minutes += readingWords(kp.explanation[locale]) / p.readWordsPerMinute + example;
    minutes += (topic.criteria ? 1 : p.problemsPerPoint) * work;
  }
  return minutes * options.pace;
}

/** standardXp is a topic's XP: its standard minutes, rounded, at least 1. */
export function standardXp(topic: TopicDef, options: PricingOptions): number {
  return Math.max(1, Math.round(standardMinutes(topic, options)));
}

/**
 * passageMinutes is the time a serious reader at the passage's level takes over it: reading the body at the pace of
 * study, then reading each question with its options and choosing one.
 */
export function passageMinutes(passage: PassageDef, options: PricingOptions): number {
  const p = PRICING;
  const { locale } = options;
  let minutes = readingWords(passage.body) / p.readWordsPerMinute;
  for (const q of passage.questions) {
    const words = [q.prompt, q.right, ...q.wrong].reduce((sum, text) => sum + readingWords(text[locale]), 0);
    minutes += words / p.workWordsPerMinute + p.entryMinutes.choice;
  }
  return minutes * options.pace;
}

/** passageXp is a passage's XP: its standard minutes, rounded, at least 1. */
export function passageXp(passage: PassageDef, options: PricingOptions): number {
  return Math.max(1, Math.round(passageMinutes(passage, options)));
}

/** pricingCourses maps each topic and passage to the course it is priced by: the first course of the subject that has it. */
export function pricingCourses(def: SubjectDef): ReadonlyMap<string, CourseDef> {
  const by = new Map<string, CourseDef>();
  const units = new Map((def.reading ?? []).map((u) => [u.id, u]));
  for (const course of def.courses) {
    for (const unit of course.units) {
      for (const mod of unit.modules) for (const id of mod.topics) if (!by.has(id)) by.set(id, course);
      for (const id of unit.reading ?? [])
        for (const passage of units.get(id)?.passages ?? []) if (!by.has(passage.id)) by.set(passage.id, course);
    }
    for (const id of course.reading ?? [])
      for (const passage of units.get(id)?.passages ?? []) if (!by.has(passage.id)) by.set(passage.id, course);
  }
  return by;
}

/** pricingOptions are the locale and pace an item is priced at: those of its course, else English at the usual pace. */
export function pricingOptions(course: CourseDef | undefined): PricingOptions {
  return { locale: course?.explanationLocale ?? "en", pace: course?.pace ?? 1 };
}

/**
 * standardPrices gives the standard XP of every topic and passage of a subject not given an xp, by id in definition
 * order, topics first: what SubjectDef.prices holds, written by `pnpm nx run audit:prices`.
 */
export function standardPrices(def: SubjectDef): Record<string, number> {
  const courses = pricingCourses(def);
  const prices: Record<string, number> = {};
  for (const topic of def.topics) if (topic.xp === undefined) prices[topic.id] = standardXp(topic, pricingOptions(courses.get(topic.id)));
  for (const unit of def.reading ?? [])
    for (const passage of unit.passages)
      if (passage.xp === undefined) prices[passage.id] = passageXp(passage, pricingOptions(courses.get(passage.id)));
  return prices;
}

/**
 * handPriced lists the topics and passages given an xp: in content every one is priced by its standard minutes, which
 * each content package's tests hold it to; an xp is for tests of the engine and the compiler.
 */
export function handPriced(def: SubjectDef): string[] {
  return [
    ...def.topics.filter((t) => t.xp !== undefined).map((t) => t.id),
    ...(def.reading ?? []).flatMap((u) => u.passages.filter((p) => p.xp !== undefined).map((p) => p.id)),
  ];
}

/** stalePrices lists the ids whose price in SubjectDef.prices differs from their standard XP, or is missing or left over. */
export function stalePrices(def: SubjectDef): string[] {
  const now = standardPrices(def);
  const kept = def.prices ?? {};
  return [...new Set([...Object.keys(now), ...Object.keys(kept)])].filter((id) => now[id] !== kept[id]);
}

/** renderPrices writes a subject's prices as the TypeScript module its content package keeps them in. */
export function renderPrices(prices: Readonly<Record<string, number>>): string {
  const lines = Object.entries(prices).map(([id, xp]) => `  "${id}": ${xp},`);
  return `/** PRICES are the standard XP of the topics and passages, written by \`pnpm nx run audit:prices\`. */\nexport const PRICES: Readonly<Record<string, number>> = {\n${lines.join("\n")}\n};\n`;
}
