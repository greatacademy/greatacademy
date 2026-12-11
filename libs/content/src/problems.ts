import { MAX_ARROW_ORIGINS, MAX_ARROWS, parseArrows } from "./arrows.ts";
import { MAX_WRITING_CHARS, orderIndexes } from "./checkers.ts";
import type { CompiledSubject, Issue } from "./compile.ts";
import { type Figure, figureIssue, placementIssue, plottedPoints } from "./figure.ts";
import { createRng } from "./rng.ts";
import { speechExpected } from "./speech.ts";
import { MAX_STROKES, parseStrokes } from "./strokes.ts";
import type { Locale, Text } from "./text.ts";
import { isText, locales } from "./text.ts";
import {
  DIFFICULTIES,
  type Difficulty,
  type Face,
  type ItemDef,
  type ItemFaceDef,
  type KnowledgePointDef,
  type PlotGrid,
  type Problem,
  type ProblemPart,
  type TopicDef,
} from "./types.ts";

/** RECORDING matches the path of a recording from the site's root, without its extension. */
const RECORDING = /^audio\/[a-z][a-z0-9-]*\/[0-9a-f]{16}$/u;

/** ProblemRef identifies a problem instance: the knowledge point that generates it, its seed and the tier asked for. */
export interface ProblemRef {
  readonly topic: string;
  readonly kp: number;
  readonly seed: number;
  /** difficulty is the tier asked for; a knowledge point that is not tiered ignores it. */
  readonly difficulty?: Difficulty;
  /** part is the part asked of a multistep problem (partOf); the first when absent. */
  readonly part?: number;
}

/**
 * tierRange scales the range lo..hi that a generator draws its numbers from
 * to a tier: easy keeps to the bottom fifth, hard reaches from the middle to
 * five times as far, and medium, or no tier, is the range itself.
 */
export function tierRange(difficulty: Difficulty | undefined, lo: number, hi: number): readonly [number, number] {
  if (difficulty === "easy") return [lo, Math.max(lo + 4, Math.ceil(hi / 5))];
  if (difficulty === "hard") return [Math.max(lo, Math.ceil(hi / 2)), hi * 5];
  return [lo, hi];
}

/** multistep builds a multistep problem from its scenario, the prompt with any figure, and its parts. */
export function multistep(
  scenario: Omit<Problem, "answer" | "solution" | "canonical" | "wrong" | "mistakes" | "parts" | "part">,
  parts: readonly ProblemPart[],
): Problem {
  const last = parts[parts.length - 1];
  if (!last || parts.length < 2) throw new Error("a multistep problem needs at least two parts");
  const { prompt: _, topic: __, ...answer } = last;
  return { ...scenario, ...answer, parts };
}

/**
 * partOf makes part index of a multistep problem into a problem of its own: the
 * scenario, the parts before it with their answers, then its question. A
 * problem without parts is its own part.
 */
export function partOf(problem: Problem, index: number): Problem {
  const { parts } = problem;
  if (!parts) return problem;
  const part = parts[index];
  if (!part) throw new Error(`the problem has no part ${index}`);
  const join = (locale: Locale, answered: string) =>
    [
      problem.prompt[locale],
      ...parts.slice(0, index).map((p, i) => `**${i + 1}.** ${p.prompt[locale]} ${answered}${answerShown(p, locale)}`),
      `**${index + 1}.** ${part.prompt[locale]}`,
    ].join("\n\n");
  const { parts: _, topic: __, ...rest } = { ...problem, ...part };
  return {
    ...rest,
    prompt: { en: join("en", "Answer: "), "zh-CN": join("zh-CN", "答案：") },
    part: { index, count: parts.length, ...(part.topic && { topic: part.topic }), scenario: problem.prompt, ask: part.prompt },
  };
}

/** answerShown is how an earlier part's answer is shown under it: the option chosen, or its canonical response, as math for a math input. */
function answerShown(p: ProblemPart, locale: Locale): string {
  const { input } = p.answer;
  if (input.kind === "choice") return input.options[p.answer.expected as number]?.[locale] ?? p.canonical;
  if (input.kind === "math") return `$${input.prefix ?? ""}${p.canonical}${input.suffix ?? ""}$`;
  return p.canonical;
}

/** generateAt runs a knowledge point's generator at a tier, marking the problem with it when the knowledge point is tiered. */
export function generateAt(kp: KnowledgePointDef, seed: number, difficulty: Difficulty | undefined): Problem {
  if (!kp.tiered || !difficulty) return kp.generate(createRng(seed));
  return { ...kp.generate(createRng(seed), difficulty), difficulty };
}

/** ItemRef identifies one asking of an item: its face and a number that picks among the problems that ask it. */
export interface ItemRef {
  readonly item: string;
  readonly face: Face;
  /** n is any non-negative integer; consecutive n walk through the item's slots, then through its bank again. */
  readonly n: number;
  /** topic is the topic whose face is asked, for an item several topics teach; the first with the face when absent. */
  readonly topic?: string;
}

/**
 * itemSeed is the n-th seed at which a face's knowledge point asks the item: its seeds in turn, then again with the
 * period added, so that a generator walking through its bank by seed (Rng.cycle) lands on the item each time. Without
 * seeds every seed asks it.
 */
export function itemSeed(face: ItemFaceDef, n: number): number {
  if (face.seeds === undefined) return n;
  return face.seeds[n % face.seeds.length]! + (face.period ?? 0) * Math.floor(n / face.seeds.length);
}

/** ItemSource is what finding an item's problems needs of a subject, compiled or read from its manifest. */
export interface ItemSource {
  readonly items: ReadonlyMap<string, ItemDef>;
  readonly topics: ReadonlyMap<string, { readonly knowledgePoints: readonly { readonly id: string }[] }>;
}

/** itemProblems are the problems one asking of an item's face holds: one, or the face's questions, in order of its seeds when it says so. */
export function itemProblems(subject: ItemSource, ref: ItemRef): ProblemRef[] {
  const item = subject.items.get(ref.item);
  const face = item?.faces.find((f) => f.face === ref.face && (ref.topic === undefined || f.topic === ref.topic));
  if (!item || !face) throw new Error(`item ${ref.item} has no face ${ref.face}`);
  const kp = subject.topics.get(face.topic)?.knowledgePoints.findIndex((k) => k.id === face.kp) ?? -1;
  if (kp < 0) throw new Error(`item ${ref.item}: no knowledge point ${face.kp}`);
  const count = face.questions ?? 1;
  const seeds = face.seeds?.length ?? 1;
  return Array.from({ length: count }, (_, q) => {
    // In order, question q is seed q of round n; otherwise the questions are consecutive askings from n on.
    const n = face.inOrder ? q + seeds * ref.n : ref.n + q;
    return { topic: face.topic, kp, seed: itemSeed(face, n) };
  });
}

/** generateProblem generates the problem of ref. */
export function generateProblem(subject: CompiledSubject, ref: ProblemRef): Problem {
  const topic = subject.topics.get(ref.topic);
  if (!topic) throw new Error(`unknown topic ${ref.topic}`);
  const kp = topic.knowledgePoints[ref.kp];
  if (!kp) throw new Error(`topic ${ref.topic} has no knowledge point ${ref.kp}`);
  const problem = generateAt(kp, ref.seed, ref.difficulty);
  return problem.parts ? partOf(problem, ref.part ?? 0) : problem;
}

/** ProblemView is what a client may see of a problem before answering: no answer, no solution. */
export interface ProblemView {
  readonly prompt: Text;
  readonly figure?: Figure;
  /** listen are the recordings played to answer. */
  readonly listen?: readonly string[];
  /** hear is the text the device reads aloud to answer, unseen. */
  readonly hear?: Text;
  readonly input: Problem["answer"]["input"];
}

/** viewOf strips a problem down to its ProblemView. */
export function viewOf(problem: Problem): ProblemView {
  return {
    prompt: problem.prompt,
    ...(problem.figure && { figure: problem.figure }),
    ...(problem.listen && { listen: problem.listen }),
    ...(problem.hear && { hear: problem.hear }),
    input: problem.answer.input,
  };
}

/** SampleOptions controls sampleGenerators. */
export interface SampleOptions {
  /** samples is the number of seeds tried per knowledge point. */
  readonly samples?: number;
  /** minDistinct is the fewest distinct prompts (with their figures and sets of options) expected among the samples before a warning; a prompt played from other recordings counts as another. */
  readonly minDistinct?: number;
  /** shard limits sampling to the topics at positions index, index + count, … so that test files can sample in parallel. */
  readonly shard?: { readonly index: number; readonly count: number };
  /** textIssue reports what is wrong with a prompt, solution or option in one locale, if anything, so that a subject can enforce its own writing rules. */
  readonly textIssue?: (text: string, locale: Locale) => string | undefined;
  /** maxPositionShare is the largest share of a choice generator's samples whose answer may sit at one option position before an error. */
  readonly maxPositionShare?: number;
}

/** optionsOf lists the options of a choice or order problem in a fixed order, so that shuffling them does not make a new problem. */
function optionsOf(problem: Problem): readonly string[] {
  const { input } = problem.answer;
  if (input.kind === "order") return input.items.map((item) => item.en).sort();
  if (input.kind !== "choice") return [];
  return (input.figures?.map((f) => f.svg) ?? input.options.map((o) => o.en)).sort();
}

/**
 * sampleGenerators runs every knowledge point's generator over many seeds and
 * reports generators that throw, are not deterministic, produce invalid texts,
 * use unknown checkers, reject their canonical response, accept a listed wrong
 * response, break the subject's writing rules, keep the answer at one option
 * position, or lack variety.
 */
export function sampleGenerators(subject: CompiledSubject, options: SampleOptions = {}): Issue[] {
  const samples = options.samples ?? 200;
  const minDistinct = options.minDistinct ?? Math.min(10, samples);
  const issues: Issue[] = [];
  const topics = [...subject.topics.values()].filter((_, i) => !options.shard || i % options.shard.count === options.shard.index);
  for (const topic of topics) {
    topic.knowledgePoints.forEach((kp, index) => {
      const path = `topic ${topic.id} › kp ${kp.id}`;
      const prompts = new Set<string>();
      const positions = new Map<number, number>();
      // A tiered knowledge point is also sampled at each tier, on a quarter of the seeds each.
      const tiers = kp.tiered ? DIFFICULTIES : [];
      for (const difficulty of tiers)
        for (let seed = 1; seed <= Math.ceil(samples / 4); seed++) {
          const found = checkSample(subject, topic, index, seed, options.textIssue, difficulty);
          if (found) {
            issues.push({ severity: "error", path: `${path} › ${difficulty} › seed ${seed}`, message: found });
            return;
          }
        }
      for (let seed = 1; seed <= samples; seed++) {
        const found = checkSample(subject, topic, index, seed, options.textIssue);
        if (found) {
          issues.push({ severity: "error", path: `${path} › seed ${seed}`, message: found });
          return;
        }
        const p = generateProblem(subject, { topic: topic.id, kp: index, seed });
        prompts.add(JSON.stringify([p.prompt, p.figure?.svg, p.listen, p.hear?.en, optionsOf(p), spokenTextOf(p)]));
        if (p.answer.input.kind === "choice")
          positions.set(p.answer.expected as number, (positions.get(p.answer.expected as number) ?? 0) + 1);
      }
      const top = Math.max(0, ...positions.values());
      if (options.maxPositionShare !== undefined && top > options.maxPositionShare * samples)
        issues.push({ severity: "error", path, message: `the answer sits at one option position in ${top} of ${samples} samples` });
      if (prompts.size < minDistinct)
        issues.push({ severity: "warning", path, message: `only ${prompts.size} distinct prompts in ${samples} samples` });
    });
  }
  return issues;
}

/** spokenTextOf is the text a spoken problem shows to repeat or read, which tells two problems apart. */
const spokenTextOf = (p: Problem) => (p.answer.input.kind === "speech" ? p.answer.input.text : undefined);

/** plotIssue tells what keeps a plot's canonical response from being marked on its grid. */
function plotIssue(grid: PlotGrid, points: number, canonical: string): string | undefined {
  if (!(grid.step > 0) || !(grid.scale > 0) || grid.xMin >= grid.xMax || grid.yMin >= grid.yMax) return "the grid of a plot is empty";
  const marked = plottedPoints(canonical);
  if (!marked || marked.length !== points) return `canonical response ${JSON.stringify(canonical)} does not list ${points} points`;
  const onGrid = (v: number, from: number) => Math.abs((v - from) / grid.step - Math.round((v - from) / grid.step)) < 1e-9;
  for (const [x, y] of marked) {
    if (x < grid.xMin || x > grid.xMax || y < grid.yMin || y > grid.yMax) return `(${x}, ${y}) lies outside the grid of the plot`;
    if (!onGrid(x, grid.xMin) || !onGrid(y, grid.yMin)) return `(${x}, ${y}) is not a point of the grid of the plot`;
  }
  return undefined;
}

/** judgedIssue tells what is wrong with a problem judged by a model: its input, its criteria or its length limits. */
function judgedIssue(topic: TopicDef, problem: Problem): string | undefined {
  const { input, judged, checker, expected } = problem.answer;
  if (input.kind !== "writing" || !judged) return "a writing input and a judged answer go together";
  if (checker !== "writing") return "a judged problem is checked by the writing checker";
  if (!topic.criteria) return "a judged problem must be in a topic with criteria";
  if (judged.criteria.length === 0) return "a judged problem needs at least one criterion";
  const known = new Set(topic.criteria.map((c) => c.id));
  const unknown = judged.criteria.find((c) => !known.has(c));
  if (unknown) return `criterion ${unknown} is not one of the topic's`;
  if (new Set(judged.criteria).size !== judged.criteria.length) return "a judged problem lists a criterion twice";
  if (!(Number.isInteger(input.minWords) && input.minWords > 0)) return "minWords must be a positive whole number";
  if (!(Number.isInteger(input.maxChars) && input.maxChars > 0 && input.maxChars <= MAX_WRITING_CHARS))
    return `maxChars must be a whole number from 1 to ${MAX_WRITING_CHARS}`;
  const e = expected as { minWords?: unknown; maxChars?: unknown };
  if (e.minWords !== input.minWords || e.maxChars !== input.maxChars) return "the writing checker must expect the input's limits";
  if (input.spoken !== undefined && !/^[a-z]{2,3}-[A-Z]{2}$/u.test(input.spoken))
    return "a spoken writing input names a language such as zh-CN";
  if (topic.spoken) {
    if (input.spoken !== topic.spoken) return `a talk is spoken in its topic's language, ${topic.spoken}`;
    if (!(Number.isInteger(input.maxSeconds) && input.maxSeconds! > 0 && input.maxSeconds! <= MAX_TALK_SECONDS))
      return `a talk's maxSeconds must be a whole number from 1 to ${MAX_TALK_SECONDS}`;
  } else if (input.maxSeconds !== undefined) return "only a talk, in a spoken topic, sets maxSeconds";
  return undefined;
}

/** MAX_SPEECH_SECONDS is the longest recording a spoken problem may ask for: a service's short-audio limit, with room. */
export const MAX_SPEECH_SECONDS = 30;

/** MAX_TALK_SECONDS is the longest recording a talk may ask for: two minutes, heard by a service that takes whole files. */
export const MAX_TALK_SECONDS = 120;

/** spokenIssue tells what is wrong with a spoken problem: its input, its topic or its checker's data. */
function spokenIssue(topic: TopicDef, problem: Problem): string | undefined {
  const { input, checker, expected } = problem.answer;
  if (input.kind !== "speech" || checker !== "speech" || !topic.spoken)
    return "a speech input, the speech checker and a spoken topic go together";
  if (input.language !== topic.spoken) return `a spoken problem is in its topic's language, ${topic.spoken}`;
  if (!(Number.isInteger(input.maxSeconds) && input.maxSeconds > 0 && input.maxSeconds <= MAX_SPEECH_SECONDS))
    return `maxSeconds must be a whole number from 1 to ${MAX_SPEECH_SECONDS}`;
  if (!speechExpected(expected)) return "the speech checker needs a mode with a reference, or accepted sentences to say";
  if (expected.mode !== input.mode) return "the speech checker must expect the input's mode";
  if (input.mode === "say" ? input.text !== undefined : input.text !== expected.reference)
    return "a text to repeat or read is shown as the reference; a sentence to say shows none";
  return undefined;
}

function checkSample(
  subject: CompiledSubject,
  topic: TopicDef,
  kp: number,
  seed: number,
  textIssue: SampleOptions["textIssue"],
  difficulty?: Difficulty,
): string | undefined {
  let a: Problem;
  let b: Problem;
  try {
    a = generateProblem(subject, { topic: topic.id, kp, seed, ...(difficulty && { difficulty }) });
    b = generateProblem(subject, { topic: topic.id, kp, seed, ...(difficulty && { difficulty }) });
  } catch (e) {
    return `generator threw: ${(e as Error).message}`;
  }
  if (JSON.stringify(a) !== JSON.stringify(b)) return "generator is not deterministic";
  const whole = generateAt(topic.knowledgePoints[kp]!, seed, difficulty);
  if (!whole.parts) return problemIssue(subject, topic, a, textIssue);
  if (whole.parts.length < 2) return "a multistep problem needs at least two parts";
  for (let i = 0; i < whole.parts.length; i++) {
    const part = partOf(whole, i);
    if (part.answer.judged || part.answer.input.kind === "writing" || part.answer.input.kind === "speech")
      return `part ${i + 1}: a part is checked by rules, not judged or spoken`;
    const issue = problemIssue(subject, topic, part, textIssue);
    if (issue) return `part ${i + 1}: ${issue}`;
  }
  return undefined;
}

/** problemIssue tells what is wrong with one generated problem, or one part of a multistep problem. */
function problemIssue(subject: CompiledSubject, topic: TopicDef, a: Problem, textIssue: SampleOptions["textIssue"]): string | undefined {
  if (!isText(a.prompt)) return "prompt must be non-empty in every locale";
  if (!isText(a.solution)) return "solution must be non-empty in every locale";
  if (a.answer.input.kind === "text" && a.answer.input.hint && !isText(a.answer.input.hint))
    return "an input's hint must be non-empty in every locale";
  for (const locale of ["en", "zh-CN"] as const) {
    for (const s of [a.prompt[locale], a.solution[locale]]) {
      if (/NaN|undefined|Infinity|\[object Object\]/.test(s))
        return `text contains ${s.match(/NaN|undefined|Infinity|\[object Object\]/)![0]}`;
    }
  }
  if (textIssue) {
    const texts = [
      a.prompt,
      a.solution,
      ...(a.answer.input.kind === "choice" ? a.answer.input.options : []),
      ...(a.answer.input.kind === "order" ? a.answer.input.items : []),
      ...(a.answer.input.kind === "text" && a.answer.input.hint ? [a.answer.input.hint] : []),
      ...(a.mistakes ?? []).map((m) => m.feedback),
    ];
    for (const locale of locales) {
      for (const text of texts.filter(isText)) {
        const found = textIssue(text[locale], locale);
        if (found) return `${found}: ${text[locale]}`;
      }
    }
  }
  for (const drawn of [a.figure, a.solutionFigure, ...(a.solutionFigures ?? [])]) {
    const figure = drawn && figureIssue(drawn);
    if (figure) return figure;
  }
  const placedIssue = placementIssue("solution", a.solution, a.solutionFigures ?? []);
  if (placedIssue) return placedIssue;
  for (const sound of a.solutionSounds ?? []) {
    if (sound.text.trim() === "") return "a sound needs its text";
    if (!RECORDING.test(sound.audio)) return `a sound's path is not a recording's: ${sound.audio}`;
  }
  for (const path of a.listen ?? []) if (!RECORDING.test(path)) return `a recording to listen to has no recording's path: ${path}`;
  if (a.hear) {
    if (!isText(a.hear)) return "a text to hear must be non-empty in every locale";
    if (!locales.every((locale) => a.hear?.speak?.[locale])) return "a text to hear must be read by the device in every locale";
  }
  const { answer } = a;
  if (!subject.checkers.has(answer.checker)) return `unknown checker ${answer.checker}`;
  if (answer.input.kind === "choice") {
    const options = answer.input.options;
    if (options.length < 2) return "a choice needs at least two options";
    if (!options.every(isText)) return "every option must be non-empty in every locale";
    if (new Set(options.map((o) => o.en)).size !== options.length) return "options must be distinct";
    const { figures } = answer.input;
    if (figures) {
      if (figures.length !== options.length) return "a choice with figures needs one figure for each option";
      if (new Set(figures.map((f) => f.svg)).size !== figures.length) return "the figures of a choice must be distinct";
      const issue = figures.map(figureIssue).find(Boolean);
      if (issue) return issue;
    }
    if (typeof answer.expected !== "number" || answer.expected < 0 || answer.expected >= options.length)
      return "expected must be an option index";
  }
  if (answer.input.kind === "order") {
    const { items } = answer.input;
    if (items.length < 2) return "an order needs at least two items";
    if (!items.every(isText)) return "every item must be non-empty in every locale";
    const listed = orderIndexes(a.canonical);
    if ([...listed].sort((x, y) => x - y).join() !== items.map((_, i) => i).join())
      return "the canonical response must list every item once";
  }
  if (answer.input.kind === "plot") {
    if (!a.figure) return "a plot needs a figure to mark";
    const issue = plotIssue(answer.input.grid, answer.input.points, a.canonical);
    if (issue) return issue;
  }
  if (answer.input.kind === "arrows") {
    if (!a.figure) return "arrows need a figure to draw on";
    const { origins, labels, length } = answer.input;
    if (origins.length < 1 || origins.length > MAX_ARROW_ORIGINS) return `arrows need 1 to ${MAX_ARROW_ORIGINS} origins`;
    if (!origins.every((o) => Number.isFinite(o.x) && Number.isFinite(o.y))) return "the origins of arrows must be points";
    if (labels.length < 2 || labels.length > MAX_ARROWS) return `arrows need 2 to ${MAX_ARROWS} labels`;
    if (!labels.every((l) => /^\S{1,8}$/.test(l.symbol) && isText(l.name)))
      return "every label of arrows needs a short symbol and a name in every locale";
    if (new Set(labels.map((l) => l.symbol)).size !== labels.length) return "the symbols of arrows must be distinct";
    if (!(length > 0)) return "the length of a new arrow must be positive";
    const drawn = parseArrows(a.canonical);
    if (!drawn) return "the canonical response must draw arrows";
    if (drawn.some((d) => d.label >= labels.length || d.origin >= origins.length))
      return "the canonical response names a label or origin that does not exist";
  }
  if (answer.input.kind === "strokes") {
    const { strokes, trace } = answer.input;
    if (!Number.isInteger(strokes) || strokes < 1 || strokes > MAX_STROKES) return `a character to write needs 1 to ${MAX_STROKES} strokes`;
    if (trace !== undefined && [...trace].length !== 1) return "a character to trace must be one character";
    if (parseStrokes(a.canonical)?.length !== strokes) return `the canonical response must draw ${strokes} strokes`;
  }
  if (answer.input.kind === "writing" || answer.judged) {
    const issue = judgedIssue(topic, a);
    if (issue) return issue;
  }
  if (answer.input.kind === "speech" || answer.checker === "speech" || (topic.spoken && !topic.criteria)) {
    const issue = spokenIssue(topic, a);
    if (issue) return issue;
  }
  const verdict = subject.checkers.check(answer.checker, answer.expected, a.canonical);
  if (!verdict.correct) return `canonical response ${JSON.stringify(a.canonical)} is rejected`;
  for (const w of a.wrong ?? []) {
    if (subject.checkers.check(answer.checker, answer.expected, w).correct) return `wrong response ${JSON.stringify(w)} is accepted`;
  }
  for (const m of a.mistakes ?? []) {
    if (!isText(m.feedback)) return "the feedback of a mistake must be non-empty in every locale";
    if (subject.checkers.check(answer.checker, answer.expected, m.response).correct)
      return `mistake ${JSON.stringify(m.response)} is accepted`;
    if (!subject.checkers.same(answer.checker, answer.expected, m.response, m.response))
      return `mistake ${JSON.stringify(m.response)} does not match itself`;
  }
  return undefined;
}
