// Grades 1 and 2 for a child who is learning to read (docs/chinese-curriculum.md §8.4): in the Chinese of their topics,
// a character not taught by the topic or the topics before it has its pinyin written over it, as a first-grade
// textbook writes it, and the introduction, explanations, questions and feedback are read aloud; a solution, longer,
// is for the adult beside the child and has pinyin only. A
// character a question asks about keeps no pinyin, which would give the answer away: one in its options or answer, and
// every character of a question whose options are pinyin or letters. What the child would write, they say instead.

import { type CourseDef, createRng, DIFFICULTIES, type Mistake, type Problem, type Text, type TopicDef } from "@ga/content";
import { withPinyin } from "@ga/subject-chinese";

import { readAloud } from "./aloud.ts";
import { askAloud } from "./audio.ts";
import { readRun, type Taught, taughtBy } from "./reach.ts";

/** CHILD_COURSES are the courses of a child learning to read: grades 1 and 2. */
export const CHILD_COURSES: readonly string[] = ["chinese-grade-1", "chinese-grade-2"];

/** childTopicIds are the ids of the topics of grades 1 and 2. */
export const childTopicIds = (courses: readonly CourseDef[]): ReadonlySet<string> =>
  new Set(courses.filter((c) => CHILD_COURSES.includes(c.id)).flatMap((c) => c.units.flatMap((u) => u.modules.flatMap((m) => m.topics))));

const HAN = /\p{Script=Han}/gu;
const hanOf = (s: string): readonly string[] => s.match(HAN) ?? [];

/** asked are the characters a problem asks about, which keep no pinyin. */
export function asked(problem: Problem): ReadonlySet<string> {
  const input = problem.answer.input as { options?: readonly Text[] } | undefined;
  const options = (input?.options ?? []).map((o) => o["zh-CN"]);
  const parts = [problem, ...(problem.parts ?? [])];
  const answers = [...options, ...parts.map((p) => p.canonical), ...parts.flatMap((p) => p.wrong ?? [])];
  const out = new Set(answers.flatMap(hanOf));
  // Options of pinyin or letters, as the reading of a character or the letter it is looked up by, name what the
  // prompt shows, so nothing of the prompt is written in pinyin.
  if (options.some((o) => /[A-Za-zÀ-ɏ]/u.test(o)))
    for (const c of [problem.prompt, ...parts.map((p) => p.prompt)].flatMap((p) => hanOf(p["zh-CN"]))) out.add(c);
  return out;
}

/** Known tells whether a character may be written without pinyin over it. */
type Known = (char: string) => boolean;

/** annotated writes pinyin over a text's untaught Chinese. */
const annotated = (text: Text, known: Known): Text => ({
  en: text.en,
  "zh-CN": withPinyin(text["zh-CN"], known, readRun),
  // A recording of the English form, as of a whole text that opens the introduction, still reads it.
  ...(text.audio?.en && { audio: { en: text.audio.en } }),
});

/** forChild writes pinyin over a text's untaught Chinese and has it read aloud. */
const forChild = (text: Text, known: Known, always: boolean): Text => readAloud(annotated(text, known), always);

/** childProblem writes pinyin over a problem's untaught Chinese and has its prompt, solution and feedback read aloud. */
function childProblem(problem: Problem, taught: Known): Problem {
  const keep = asked(problem);
  const known: Known = (c) => taught(c) || keep.has(c);
  const text = (t: Text) => forChild(t, known, false);
  const mistakes = (m: readonly Mistake[] | undefined) => m?.map((x) => ({ ...x, feedback: text(x.feedback) }));
  const input = problem.answer.input as { kind: string; items?: readonly Text[] };
  return {
    ...problem,
    // A child who cannot write yet says what they would write; the speech service writes it down.
    ...(problem.answer.input.kind === "writing" && {
      answer: { ...problem.answer, input: { ...problem.answer.input, spoken: "zh-CN" } },
    }),
    prompt: text(problem.prompt),
    solution: annotated(problem.solution, known),
    // The words of an order are what the child reads to put them in order, so they carry pinyin too.
    ...(input.kind === "order" &&
      input.items && {
        answer: {
          ...problem.answer,
          input: { ...input, items: input.items.map((i) => ({ ...i, "zh-CN": withPinyin(i["zh-CN"], known, readRun) })) },
        } as Problem["answer"],
      }),
    ...(problem.mistakes && { mistakes: mistakes(problem.mistakes) }),
    ...(problem.parts && {
      parts: problem.parts.map((p) => ({
        ...p,
        prompt: text(p.prompt),
        solution: annotated(p.solution, known),
        ...(p.mistakes && { mistakes: mistakes(p.mistakes) }),
      })),
    }),
  };
}

/** Generate is a knowledge point's generator. */
type Generate = TopicDef["knowledgePoints"][number]["generate"];

/** CHILD_SEEDS is how many seeds a knowledge point of grades 1 and 2 draws its problems from, every one recorded by tools/audio. */
export const CHILD_SEEDS = 100;

/** SEEDS are the seeds the problems of grades 1 and 2 are drawn from. */
const SEEDS: readonly number[] = Array.from({ length: CHILD_SEEDS }, (_, i) => i + 1);

/** unbounded are the generators of grades 1 and 2 by the bounded generator that draws from them, for tools/audio to sample. */
const unbounded = new WeakMap<Generate, Generate>();

/**
 * bounded draws a generator's problems from CHILD_SEEDS seeds, so that every problem a child is given has been
 * sampled by tools/audio and is read aloud; beyond about a hundred seeds the problems of these grades mostly repeat.
 */
function bounded(generate: Generate): Generate {
  // Consecutive seeds walk the seeds in turn, as cycle does, so that they still give different problems.
  const out: Generate = (rng, difficulty) => generate(createRng(rng.cycle(SEEDS)), difficulty);
  unbounded.set(out, generate);
  return out;
}

/** childTopic writes pinyin over a topic's untaught Chinese and has it read aloud. */
function childTopic(topic: TopicDef, taught: Taught): TopicDef {
  const known: Known = (c) => taught.has(c);
  return {
    ...topic,
    ...(topic.intro && { intro: forChild(topic.intro, known, true) }),
    knowledgePoints: topic.knowledgePoints.map((kp) => ({
      ...kp,
      explanation: forChild(kp.explanation, known, true),
      generate: bounded((rng, difficulty) => childProblem(kp.generate(rng, difficulty), known)),
    })),
  };
}

/** forChildren shows the topics of grades 1 and 2 to a child learning to read; other topics stay as they are. */
export function forChildren(topics: readonly TopicDef[], courses: readonly CourseDef[]): readonly TopicDef[] {
  const ids = childTopicIds(courses);
  const taught = taughtBy(topics);
  return topics.map((topic) => (ids.has(topic.id) ? childTopic(topic, taught(topic.id)) : topic));
}

/** askChildRecordings samples every problem of grades 1 and 2, asking for the recordings of what they read aloud. */
export function askChildRecordings(topics: readonly TopicDef[], courses: readonly CourseDef[]): void {
  const ids = childTopicIds(courses);
  askAloud(true);
  try {
    for (const topic of topics) {
      if (!ids.has(topic.id)) continue;
      for (const kp of topic.knowledgePoints) {
        const generate = unbounded.get(kp.generate) ?? kp.generate;
        for (let seed = 1; seed <= CHILD_SEEDS; seed++) {
          generate(createRng(seed));
          if (kp.tiered) for (const d of DIFFICULTIES) generate(createRng(seed), d);
        }
      }
    }
  } finally {
    askAloud(false);
  }
}
