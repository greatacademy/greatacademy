import { wordCount } from "./checkers.ts";
import { createRng } from "./rng.ts";
import type { Locale } from "./text.ts";
import type { CourseDef, InputSpec, Problem, SubjectDef, TopicDef } from "./types.ts";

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
  /** problemsPerPoint is the fewest practice problems a knowledge point passes with. */
  problemsPerPoint: 2,
  /** entryMinutes is the time of giving an answer of each kind, once it is known. */
  entryMinutes: { choice: 0.25, order: 0.5, text: 0.5, math: 0.75, plot: 1, strokes: 0.5, speech: 0.5, writing: 1 } satisfies Record<
    InputSpec["kind"],
    number
  >,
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

/** workMinutes is the time of working one problem: reading it, working it through, and giving each answer. */
function workMinutes(problem: Problem, locale: Locale): number {
  const p = PRICING;
  const heard =
    (problem.listen?.length ?? 0) * p.listenMinutes + (problem.hear ? readingWords(problem.hear[locale]) / p.hearWordsPerMinute : 0);
  const steps = problem.parts ?? [problem];
  const answers = steps.reduce(
    (sum, s) =>
      sum +
      p.entryMinutes[s.answer.input.kind] +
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
 * problems that pass it. Problems are sampled with fixed seeds, at medium difficulty when tiered, so the time is
 * deterministic.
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
    minutes += p.problemsPerPoint * work;
  }
  return minutes * options.pace;
}

/** standardXp is a topic's XP: its standard minutes, rounded, at least 1. */
export function standardXp(topic: TopicDef, options: PricingOptions): number {
  return Math.max(1, Math.round(standardMinutes(topic, options)));
}

/**
 * authorPriced tells whether a topic is priced by its author rather than by its standard minutes: one judged by a
 * model, such as an essay or a talk, whose time is the writing or speaking, which its texts do not show.
 */
export function authorPriced(topic: TopicDef): boolean {
  return topic.criteria !== undefined;
}

/** pricingCourses maps each topic to the course it is priced by: the first course of the subject that has it. */
export function pricingCourses(def: SubjectDef): ReadonlyMap<string, CourseDef> {
  const by = new Map<string, CourseDef>();
  for (const course of def.courses)
    for (const unit of course.units) for (const mod of unit.modules) for (const id of mod.topics) if (!by.has(id)) by.set(id, course);
  return by;
}

/**
 * priceTopics gives the standard XP of every topic of a subject its author does not price, by id in definition order:
 * what SubjectDef.prices holds, written by `pnpm nx run audit:prices`.
 */
export function priceTopics(def: SubjectDef): Record<string, number> {
  const courses = pricingCourses(def);
  const prices: Record<string, number> = {};
  for (const topic of def.topics) {
    if (authorPriced(topic) || topic.xp !== undefined) continue;
    const course = courses.get(topic.id);
    prices[topic.id] = standardXp(topic, { locale: course?.explanationLocale ?? "en", pace: course?.pace ?? 1 });
  }
  return prices;
}

/**
 * handPriced lists the topics given an xp that are not judged: in content, only a judged topic is priced by its author,
 * and every other one by its standard minutes, which each content package's tests hold it to.
 */
export function handPriced(def: SubjectDef): string[] {
  return def.topics.filter((t) => t.xp !== undefined && !authorPriced(t)).map((t) => t.id);
}

/** stalePrices lists the topics whose price in SubjectDef.prices differs from their standard XP, or is missing or left over. */
export function stalePrices(def: SubjectDef): string[] {
  const now = priceTopics(def);
  const kept = def.prices ?? {};
  return [...new Set([...Object.keys(now), ...Object.keys(kept)])].filter((id) => now[id] !== kept[id]);
}

/** renderPrices writes a subject's prices as the TypeScript module its content package keeps them in. */
export function renderPrices(prices: Readonly<Record<string, number>>): string {
  const lines = Object.entries(prices).map(([id, xp]) => `  "${id}": ${xp},`);
  return `/** PRICES are the standard XP of the topics their authors do not price, written by \`pnpm nx run audit:prices\`. */\nexport const PRICES: Readonly<Record<string, number>> = {\n${lines.join("\n")}\n};\n`;
}
