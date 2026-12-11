import type { MessageInitShape } from "@bufbuild/protobuf";
import type { Figure, InputSpec, ItemDef, KnowledgePointLesson, PassageView, Problem, ProblemRef, Sound, Text } from "@ga/content";
import { MAX_SPEECH_SECONDS } from "@ga/content";
import {
  byHeartPlan,
  type DiagnosticProgress,
  diagnosticBound,
  diagnosticCandidates,
  diagnosticStart,
  homeCourse,
  type ItemMemory,
  isRecallDue,
  kpAnswers,
  kpNeeded,
  kpPassOf,
  type LearnerState,
  openFaces,
  pendingRemedial,
  quizTimeLimitMs,
  quizXp,
  type RecallState,
  recallDueAt,
  recallSummary,
  reviewXp,
  supplementalCandidates,
  type Task,
} from "@ga/engine";
import type { FigureSchema } from "@ga/proto/common/v1/figure_pb";
import type { TextSchema } from "@ga/proto/common/v1/text_pb";
import type {
  AnsweredPartSchema,
  ByHeartReviewSchema,
  ByHeartSchema,
  FeedbackSchema,
  InputSchema,
  ItemEntrySchema,
  ItemViewSchema,
  KnowledgePointIntroSchema,
  PassageSchema,
  ProblemViewSchema,
  QuestionSchema,
  RecallOutcomeSchema,
  ResultSchema,
  SessionSchema,
  SoundSchema,
  TaskSchema,
  TrailSchema,
} from "@ga/proto/learning/v1/learning_pb";
import { ItemFace, ItemKind, ItemStanding, TopicStatus } from "@ga/proto/learning/v1/learning_pb";

import type { CourseEntry } from "./registry.ts";
import { type Asked, canSkip, type PartAnswer, questionIndex, quizRun, type RunState, runTask } from "./runner.ts";

/** illustrationPath is the path, from the site's root and without an extension, of a subject's illustration; "" for none. */
export function illustrationPath(subject: string, name: string | undefined): string {
  return name ? `illustrations/${subject}/${name}` : "";
}

/** audioPath is the path, from the site's root and without an extension, of a subject's recording; "" for none. */
export function audioPath(subject: string, name: string | undefined): string {
  return name ? `audio/${subject}/${name}` : "";
}

/** passageMessage converts what a reader sees of a passage. */
export function passageMessage(subject: string, passage: PassageView): MessageInitShape<typeof PassageSchema> {
  return {
    title: text(passage.title),
    body: passage.body,
    illustration: illustrationPath(subject, passage.illustration),
    audio: audioPath(subject, passage.audio),
    ...(passage.accent && { accent: text(passage.accent) }),
    speak: passage.speak ?? "",
    ...(passage.work && {
      work: {
        title: text(passage.work.title),
        author: text(passage.work.author),
        published: text(passage.work.published),
        part: passage.work.part,
        parts: passage.work.parts,
      },
    }),
  };
}

/** sounds converts the recordings of a solution. */
export function sounds(list: readonly Sound[] | undefined): MessageInitShape<typeof SoundSchema>[] {
  return (list ?? []).map(({ text, audio }) => ({ text, audio }));
}

/** text converts a content text to its message. */
export function text(t: Text): MessageInitShape<typeof TextSchema> {
  const { audio, speak, ...values } = t;
  return {
    values,
    ...(audio && { audio: Object.fromEntries(Object.entries(audio).map(([l, paths]) => [l, { paths: [...paths] }])) }),
    ...(speak && { speak: { ...speak } }),
  };
}

/** figure converts a content figure to its message. */
export function figure(f: Figure): MessageInitShape<typeof FigureSchema> {
  return { svg: f.svg, alt: text(f.alt), picture: f.picture ?? "" };
}

function input(spec: InputSpec): MessageInitShape<typeof InputSchema> {
  switch (spec.kind) {
    case "choice":
      return { kind: { case: "choice", value: { options: spec.options.map(text), figures: (spec.figures ?? []).map(figure) } } };
    case "math":
      return { kind: { case: "math", value: { prefix: spec.prefix ?? "", suffix: spec.suffix ?? "", keyboard: spec.keyboard ?? "" } } };
    case "text":
      return { kind: { case: "text", value: spec.hint ? { hint: text(spec.hint) } : {} } };
    case "order":
      return { kind: { case: "order", value: { items: spec.items.map(text) } } };
    case "plot":
      return { kind: { case: "plot", value: { ...spec.grid, points: spec.points } } };
    case "writing":
      return {
        kind: {
          case: "writing",
          value: {
            minWords: spec.minWords,
            maxChars: spec.maxChars,
            spoken: spec.spoken ?? "",
            maxSeconds: spec.spoken ? (spec.maxSeconds ?? MAX_SPEECH_SECONDS) : 0,
            talk: spec.maxSeconds !== undefined,
          },
        },
      };
    case "arrows":
      return {
        kind: {
          case: "arrows",
          value: {
            origins: spec.origins.map(({ x, y }) => ({ x, y })),
            labels: spec.labels.map((l) => ({ symbol: l.symbol, name: text(l.name) })),
            length: spec.length,
          },
        },
      };
    case "strokes":
      return { kind: { case: "strokes", value: { strokes: spec.strokes, trace: spec.trace ?? "" } } };
    case "speech":
      return {
        kind: { case: "speech", value: { language: spec.language, mode: spec.mode, text: spec.text ?? "", maxSeconds: spec.maxSeconds } },
      };
  }
}

/** problemView converts what the learner may see of a problem before answering. */
export function problemView(p: Problem): MessageInitShape<typeof ProblemViewSchema> {
  return {
    prompt: text(p.prompt),
    input: input(p.answer.input),
    ...(p.figure && { figure: figure(p.figure) }),
    listen: [...(p.listen ?? [])],
    picture: p.picture ?? "",
    difficulty: p.difficulty ?? "",
    part: p.part ? p.part.index + 1 : 0,
    parts: p.part?.count ?? 0,
    ...(p.part?.scenario && { scenario: text(p.part.scenario) }),
    ...(p.part?.ask && { ask: text(p.part.ask) }),
    ...(p.hear && { hear: text(p.hear) }),
  };
}

/** fromCourse names the earlier course a foundation of the course comes from, as Math Academy labels such tasks. */
function fromCourse(c: CourseEntry, topic: string): { fromCourse?: ReturnType<typeof text> } {
  if (c.planner.scope.inCourse.has(topic)) return {};
  const home = homeCourse(c.index, c.id, topic);
  const course = home === undefined ? undefined : c.subject.courses.get(home);
  return course ? { fromCourse: text(course.def.title) } : {};
}

/**
 * taskMessage describes an engine task for the dashboard. A diagnostic under way gives its own progress, whose bound
 * and topics were fixed when it began; one not begun is measured as it would begin now.
 */
export function taskMessage(
  c: CourseEntry,
  task: Task,
  state: LearnerState,
  begun?: DiagnosticProgress,
): MessageInitShape<typeof TaskSchema> {
  const topic = (id: string) => c.subject.topics.get(id)!;
  switch (task.kind) {
    case "diagnostic": {
      const supplemental = task.supplemental === true;
      const candidates = begun
        ? begun.candidates
        : supplemental
          ? supplementalCandidates(c.planner, state)
          : diagnosticCandidates(c.planner, state);
      const d = begun ?? diagnosticStart(c.planner, state, candidates);
      return { kind: { case: "diagnostic", value: { maxQuestions: diagnosticBound(d), supplemental, topics: candidates.length } } };
    }
    case "lesson": {
      const t = topic(task.topic);
      return {
        kind: {
          case: "lesson",
          value: {
            topicId: t.id,
            title: text(t.title),
            xp: t.xp,
            knowledgePoints: t.knowledgePoints.length,
            again: state.topics[t.id]?.reteach === true,
            prerequisites: t.prerequisites.flatMap((id) => {
              const p = c.subject.topics.get(id);
              return p ? [{ topicId: id, title: text(p.title), status: standing(c, state, id) }] : [];
            }),
            ...fromCourse(c, t.id),
          },
        },
      };
    }
    case "review": {
      const t = topic(task.topic);
      return {
        kind: {
          case: "review",
          value: { topicId: t.id, title: text(t.title), xp: reviewXp(t.xp), covers: [...task.covers], ...fromCourse(c, t.id) },
        },
      };
    }
    case "reading": {
      const passage = c.subject.passages.get(task.passage)!;
      return {
        kind: {
          case: "reading",
          value: { passageId: passage.id, title: text(passage.title), xp: passage.xp, questions: passage.questions, words: passage.words },
        },
      };
    }
    case "recall":
      return { kind: { case: "recall", value: { items: task.items } } };
    case "quiz": {
      const learned = c.planner.scope.topics.filter((id) => state.topics[id]?.learned).length;
      const p = c.ctx.params;
      const questions = task.retake ? (state.lastQuiz?.topics.length ?? 0) : Math.min(p.quizQuestions, learned);
      const minutes = Math.round(quizTimeLimitMs(p, questions) / 60_000);
      // A retake earns only the answers the last quiz missed.
      const missed = task.retake ? questions - (state.lastQuiz?.correct ?? 0) : questions;
      return { kind: { case: "quiz", value: { questions, xp: quizXp(p, Math.max(0, missed)), retake: task.retake === true, minutes } } };
    }
    case "conversation": {
      const def = c.subject.conversations.get(task.conversation)!;
      return {
        kind: {
          case: "conversation",
          value: {
            conversationId: def.id,
            title: text(def.title),
            task: text(def.task),
            minutes: def.minutes,
            xp: def.minutes,
            illustration: illustrationPath(c.subject.def.id, def.illustration),
            criteria: def.criteria?.length ?? 0,
          },
        },
      };
    }
  }
}

/** knowledgePointIntro converts a knowledge point's lesson and a worked example of it. */
export function knowledgePointIntro(
  kp: KnowledgePointLesson,
  example: Problem,
  index: number,
  count: number,
): MessageInitShape<typeof KnowledgePointIntroSchema> {
  return {
    index,
    count,
    title: text(kp.title),
    explanation: text(kp.explanation),
    example: {
      problem: problemView(example),
      solution: text(example.solution),
      answer: example.canonical,
      ...(example.solutionFigure && { solutionFigure: figure(example.solutionFigure) }),
      solutionFigures: (example.solutionFigures ?? []).map(figure),
      solutionSounds: sounds(example.solutionSounds),
    },
    ...(kp.figure && { figure: figure(kp.figure) }),
    figures: (kp.figures ?? []).map(figure),
    ...(kp.topicIntro && { topicIntro: text(kp.topicIntro.text) }),
    topicIntroFigures: (kp.topicIntro?.figures ?? []).map(figure),
  };
}

/** reference is the lesson of a question's knowledge point, as a review shows it when it is looked at. */
async function reference(c: CourseEntry, ref: { readonly topic: string; readonly kp: number }) {
  const kp = await c.source.lesson(ref.topic, ref.kp);
  const count = c.subject.topics.get(ref.topic)?.knowledgePoints.length ?? 1;
  return {
    index: ref.kp,
    count,
    title: text(kp.title),
    explanation: text(kp.explanation),
    ...(kp.figure && { figure: figure(kp.figure) }),
    figures: (kp.figures ?? []).map(figure),
  };
}

/** reviewTotal is how many questions a review asks if every answer from now on is right: one more for each wrong answer so far. */
function reviewTotal(c: CourseEntry, run: RunState): number {
  const correct = run.asked.filter((a) => a.correct).length;
  return run.asked.length + Math.max(1, c.ctx.params.reviewPass - correct);
}

/** answersAtOnce tells whether a run's answers get feedback at once: lessons, reviews, reading and By Heart. */
export function answersAtOnce(run: RunState): boolean {
  return run.kind === "lesson" || run.kind === "review" || run.kind === "reading" || run.kind === "recall";
}

const ITEM_KINDS = { character: ItemKind.CHARACTER, word: ItemKind.WORD, text: ItemKind.TEXT } as const;
const ITEM_FACES = { recognize: ItemFace.RECOGNIZE, recall: ItemFace.RECALL, produce: ItemFace.PRODUCE } as const;

/** itemStanding is how firmly an item is held: never asked, kept, or stable enough to be given whole. */
function itemStanding(c: CourseEntry, m: ItemMemory | undefined): ItemStanding {
  if (!m) return ItemStanding.FRESH;
  return m.stability >= c.ctx.params.recallProduceDays ? ItemStanding.HELD : ItemStanding.KEPT;
}

/** itemEntry is an open item as the collection lists it. */
export function itemEntry(c: CourseEntry, item: ItemDef, m: ItemMemory | undefined, now: number): MessageInitShape<typeof ItemEntrySchema> {
  return {
    id: item.id,
    kind: ITEM_KINDS[item.kind],
    text: item.card.text,
    reading: item.card.reading ?? "",
    standing: itemStanding(c, m),
    due: m ? isRecallDue(c.ctx.params, m, now) : false,
    dueAt: BigInt(m ? Math.round(recallDueAt(c.ctx.params, m)) : 0),
  };
}

/** itemView is an item whole, to look at: its card, with its picture and recordings, and how it is held. */
export function itemView(c: CourseEntry, item: ItemDef, m: ItemMemory | undefined): MessageInitShape<typeof ItemViewSchema> {
  const { card } = item;
  return {
    id: item.id,
    kind: ITEM_KINDS[item.kind],
    text: card.text,
    reading: card.reading ?? "",
    ...(card.gloss && { gloss: text(card.gloss) }),
    ...(card.details && { details: text(card.details) }),
    picture: card.picture ?? "",
    audio: [...(card.audio ?? [])],
    say: card.say ?? "",
    sayLang: card.sayLang ?? "",
    accents: (card.accents ?? []).map((a) => ({ name: text(a.name), lang: a.lang, reading: a.reading, audio: [...(a.audio ?? [])] })),
    standing: itemStanding(c, m),
    dueAt: BigInt(m ? Math.round(recallDueAt(c.ctx.params, m)) : 0),
  };
}

/** nextDueAt is when the next open item not yet due falls due; 0 when there is none. */
function nextDueAt(c: CourseEntry, state: LearnerState, recall: RecallState, now: number): number {
  const p = c.ctx.params;
  let next = 0;
  for (const item of c.ctx.items?.order ?? []) {
    const m = recall.items[item.id];
    if (!m || isRecallDue(p, m, now) || openFaces(state, item).length === 0) continue;
    const at = recallDueAt(p, m);
    if (next === 0 || at < next) next = at;
  }
  return Math.round(next);
}

/**
 * byHeartMessage counts a learner's items for the dashboard and the By Heart page, with the session in progress and
 * the topics of the task in progress, which a session leaves out; undefined in a subject without items.
 */
export function byHeartMessage(
  c: CourseEntry,
  state: LearnerState,
  recall: RecallState,
  now: number,
  active?: { readonly sessionId?: string; readonly busy?: ReadonlySet<string> },
): MessageInitShape<typeof ByHeartSchema> | undefined {
  if (!c.ctx.items) return undefined;
  const summary = recallSummary({ params: c.ctx.params, items: c.ctx.items }, state, recall, now);
  const session = byHeartPlan(c.planner, c.ctx.items, state, recall, now, active?.busy ? { busy: active.busy } : {}).length;
  return {
    ...summary,
    week: [...summary.week],
    session,
    open: summary.kept + summary.fresh,
    activeSessionId: active?.sessionId ?? "",
    nextDueAt: BigInt(nextDueAt(c, state, recall, now)),
  };
}

/** recallReviews are the reviews a By Heart session made, as shown. */
export function recallReviews(c: CourseEntry, run: Extract<RunState, { kind: "recall" }>): MessageInitShape<typeof ByHeartReviewSchema>[] {
  return (run.reviews ?? []).map((r) => ({
    topicId: r.topic,
    title: text(c.subject.topics.get(r.topic)?.title ?? { en: r.topic, "zh-CN": r.topic }),
    correct: r.correct,
    total: r.total,
    xp: r.xp,
  }));
}

/** ItemsNow are a learner's items as they stand when a result is shown, for the outcome of a By Heart session. */
export interface ItemsNow {
  readonly recall: RecallState;
  readonly now: number;
}

/** recallOutcome is how a By Heart session left its items: the share first answered right, the misses, and what is due next. */
export function recallOutcome(
  c: CourseEntry,
  run: Extract<RunState, { kind: "recall" }>,
  state: LearnerState,
  { recall, now }: ItemsNow,
): MessageInitShape<typeof RecallOutcomeSchema> | undefined {
  if (!c.ctx.items) return undefined;
  const p = c.ctx.params;
  const missed = [...new Set(run.results.filter((r) => r.grade === 1).map((r) => r.item))].flatMap((id) => {
    const def = c.subject.items.get(id);
    return def ? [itemEntry(c, def, recall.items[id], now)] : [];
  });
  return {
    right: run.results.filter((r) => r.grade > 1).length,
    graded: run.results.length,
    missed,
    due: recallSummary({ params: p, items: c.ctx.items }, state, recall, now).due,
    session: byHeartPlan(c.planner, c.ctx.items, state, recall, now).length,
    nextDueAt: BigInt(nextDueAt(c, state, recall, now)),
    reviews: recallReviews(c, run),
  };
}

/**
 * answeredPart is a problem, or a part of one, with the response given and, where answers get feedback at once, the
 * feedback on it again: the checker's message is asked for anew, and an answer a model judged keeps its verdict.
 */
async function answeredPart(
  c: CourseEntry,
  ref: ProblemRef,
  answer: PartAnswer,
  feedback: boolean,
): Promise<MessageInitShape<typeof AnsweredPartSchema>> {
  const [problem] = await c.source.problems([ref]);
  const p = problem!;
  const view = { problem: problemView(p), response: answer.response };
  if (!feedback) return view;
  // A response a model judged, or none, is not checked again: the verdict kept is the one shown.
  const again = !p.answer.judged && answer.response !== "" ? (await c.source.judge(ref, answer.response)).verdict : undefined;
  const message = again && again.correct === answer.correct ? again.feedback : undefined;
  return {
    ...view,
    feedback: {
      correct: answer.correct,
      ...(message && { message: text(message) }),
      solution: text(p.solution),
      ...(p.solutionFigure && { solutionFigure: figure(p.solutionFigure) }),
      solutionFigures: (p.solutionFigures ?? []).map(figure),
      solutionSounds: sounds(p.solutionSounds),
      answer: p.canonical,
    },
  };
}

/** answeredParts are the parts of an asked question, or the question itself when it was not asked in parts. */
function answeredParts(c: CourseEntry, a: Asked, feedback: boolean) {
  const { topic, kp, seed, difficulty } = a;
  const ref = { topic, kp, seed, ...(difficulty && { difficulty }) };
  const parts: readonly PartAnswer[] = a.parts ?? [a];
  return Promise.all(parts.map((p, i) => answeredPart(c, a.parts ? { ...ref, part: i } : ref, p, feedback)));
}

/** workedExample is the worked example of a lesson's knowledge point: a multistep one shows its last part, whose prompt carries the earlier parts with their answers. */
export async function workedExample(c: CourseEntry, topic: string, kp: number, seed: number): Promise<Problem> {
  const [first] = await c.source.problems([{ topic, kp, seed }]);
  const steps = first!.part;
  if (!steps || steps.index + 1 >= steps.count) return first!;
  return (await c.source.problems([{ topic, kp, seed, part: steps.count - 1 }]))[0]!;
}

/**
 * trail is what a run went through before its current question: the lessons of the knowledge points a lesson reached,
 * and the questions answered with their feedback, where answers get it at once. The worked example of a knowledge
 * point takes the seed before its first question.
 */
async function trail(c: CourseEntry, run: RunState): Promise<MessageInitShape<typeof TrailSchema>> {
  const feedback = answersAtOnce(run);
  const answered = feedback
    ? await Promise.all(
        run.asked.map(async (a, index) => ({
          index,
          knowledgePoint: a.kp,
          parts: await answeredParts(c, a, true),
          referenced: a.referenced === true,
        })),
      )
    : [];
  if (run.kind !== "lesson" || run.practice || run.lesson.essay) return { answered };
  const count = run.lesson.kpCount;
  const intros = await Promise.all(
    Array.from({ length: run.lesson.kp + 1 }, async (_, kp) => {
      const first = run.asked.find((a) => a.kp === kp);
      const seed = kp === run.lesson.kp ? run.example : first ? first.seed - 1 : undefined;
      if (seed === undefined) return undefined;
      const [lesson, example] = await Promise.all([c.source.lesson(run.topic, kp), workedExample(c, run.topic, kp, seed)]);
      return knowledgePointIntro(lesson, example, kp, count);
    }),
  );
  return { intros: intros.filter((i) => i !== undefined), answered };
}

async function question(
  c: CourseEntry,
  run: RunState,
  judging: { readonly delayed: boolean; readonly failed: boolean } | undefined,
): Promise<MessageInitShape<typeof QuestionSchema>> {
  const ref = run.current!;
  // A multistep problem's later parts are the same question, so only its first part comes after the intro.
  const intro = run.kind === "lesson" && run.lesson.kpAsked === 0 && !run.practice && !ref.part;
  const [[problem], example] = await Promise.all([
    c.source.problems([ref]),
    intro ? workedExample(c, run.topic, run.lesson.kp, run.example) : undefined,
  ]);
  // The parts of a multistep problem answered before the part asked now.
  const { part: _, ...whole } = ref;
  const earlier = await Promise.all((run.partial ?? []).map((p, i) => answeredPart(c, { ...whole, part: i }, p, answersAtOnce(run))));
  const q: MessageInitShape<typeof QuestionSchema> = {
    index: questionIndex(run),
    problem: problemView(problem!),
    feedback: answersAtOnce(run),
    earlier,
    canSkip: canSkip(run),
    total:
      run.kind === "review"
        ? reviewTotal(c, run)
        : run.kind === "quiz"
          ? run.topics.length
          : run.kind === "reading"
            ? run.questions
            : run.kind === "recall"
              ? run.steps.reduce((n, step) => n + step.refs.length, 0)
              : 0,
    attempt: run.attempt ?? 0,
    deadline: BigInt(run.kind === "quiz" ? (run.deadline ?? 0) : 0),
    essay: run.kind === "lesson" && run.lesson.essay === true,
    canReference: run.kind === "review",
    referenceCredit: run.kind === "review" ? c.ctx.params.referenceCredit : 0,
    ...(run.kind === "review" && run.referenced && { reference: await reference(c, ref) }),
    ...(run.pending && {
      judging: { response: run.pending.response, delayed: judging?.delayed ?? false, failed: judging?.failed ?? false },
    }),
  };
  if (run.kind === "recall") {
    const step = run.steps[run.at]!;
    const before = run.steps.slice(0, run.at).reduce((n, s) => n + s.refs.length, 0);
    return {
      ...q,
      recall: {
        step: run.at,
        steps: run.steps.length,
        kind: ITEM_KINDS[c.ctx.items?.byId.get(step.item)?.kind ?? "word"],
        face: ITEM_FACES[step.face],
        again: step.retry !== undefined,
        question: run.asked.length - before,
        questions: step.refs.length,
      },
    };
  }
  if (run.kind === "reading") {
    const passage = await c.source.passage(run.passage);
    return {
      ...q,
      passage: passageMessage(c.subject.def.id, passage),
    };
  }
  if (run.kind === "quiz") {
    // A quiz's questions are answered in any order: the sheet shows which have answers, and the open one its own.
    const { slots, at } = quizRun(run);
    const sheet = {
      slots: slots.map((s, i) => ({
        answered: s.answer !== undefined,
        locked: s.answer?.locked === true || (i === at && (run.partial?.length ?? 0) > 0),
      })),
    };
    const open = slots[at]?.answer;
    return { ...q, sheet, saved: open && !open.parts ? open.response : "" };
  }
  if (run.kind !== "lesson") return q;
  const l = run.lesson;
  const lesson = {
    knowledgePoint: l.kp,
    knowledgePoints: l.kpCount,
    streak: kpAnswers(l).correct,
    needed: kpNeeded(c.ctx.params, l),
    practice: run.practice === true,
    pass: kpPassOf(c.ctx.params, l),
  };
  if (!intro) return { ...q, lesson };
  const kp = await c.source.lesson(run.topic, l.kp);
  return {
    ...q,
    lesson,
    intro: knowledgePointIntro(kp, example!, l.kp, l.kpCount),
  };
}

/** standing is a learner's standing on a topic as a result shows it: known or not, without the frontier. */
function standing(c: CourseEntry, state: LearnerState, id: string): TopicStatus {
  const t = state.topics[id];
  if (c.planner.scope.assumed.has(id)) return TopicStatus.ASSUMED;
  if (t?.learned) return TopicStatus.LEARNED;
  return t?.failedAt !== undefined ? TopicStatus.FAILED : TopicStatus.LOCKED;
}

/** ResultRow is a line of a result: a question, or a part of a multistep one; ref is missing for a question never drawn. */
interface ResultRow {
  readonly ref?: ProblemRef;
  readonly topic: string;
  readonly kp: number;
  readonly question: number;
  readonly part?: number;
  readonly response: string;
  readonly correct: boolean;
  readonly elapsedMs: number;
  readonly late?: boolean;
  readonly unanswered?: boolean;
}

/** answerRows lists an answered question, a multistep problem part by part. */
function answerRows(a: Omit<Asked, "skipped">, question: number): ResultRow[] {
  const { topic, kp, seed, difficulty } = a;
  const base = { ref: { topic, kp, seed, ...(difficulty && { difficulty }) }, topic, kp, question, ...(a.late && { late: true }) };
  return a.parts
    ? a.parts.map((p, part) => ({ ...base, part, response: p.response, correct: p.correct, elapsedMs: p.elapsedMs }))
    : [{ ...base, response: a.response, correct: a.correct, elapsedMs: a.elapsedMs }];
}

async function result(
  c: CourseEntry,
  run: RunState,
  state: LearnerState,
  feedback: MessageInitShape<typeof FeedbackSchema> | undefined,
  guardian = false,
  itemsNow?: ItemsNow,
): Promise<MessageInitShape<typeof ResultSchema>> {
  const r = run.result!;
  const outcome = run.kind === "recall" && itemsNow ? recallOutcome(c, run, state, itemsNow) : undefined;
  const link = (id: string) => {
    const t = c.subject.topics.get(id);
    return t ? [{ topicId: id, title: text(t.title), status: standing(c, state, id) }] : [];
  };
  const lessonTopic = run.kind === "lesson" ? c.subject.topics.get(run.topic) : undefined;
  const prerequisites = lessonTopic ? lessonTopic.prerequisites.flatMap(link) : [];
  const remedial = lessonTopic && !r.passed ? pendingRemedial(c.planner, state, lessonTopic.id).flatMap(link) : [];
  // The diagnostic, which measures rather than teaches, lists its questions to a guardian only: to the learner, mostly
  // wrong answers on topics not taught yet would only discourage.
  const listed = run.kind !== "diagnostic" || guardian;
  // A multistep problem is listed part by part; a quiz lists its questions in order, those left unanswered among them.
  const rows: ResultRow[] = !listed
    ? []
    : run.kind === "quiz" && run.slots
      ? run.slots.flatMap((s, question) => {
          const topic = run.topics[question]!;
          if (!s.answer)
            return [
              { ref: s.ref, topic, kp: s.ref?.kp ?? 0, question, response: "", correct: false, elapsedMs: s.spentMs, unanswered: true },
            ];
          return answerRows({ ...s.ref!, ...s.answer, elapsedMs: s.spentMs }, question);
        })
      : run.asked.flatMap((a, question) => answerRows(a, question));
  const drawn = rows.filter((r) => r.ref);
  const problems = new Map(
    (
      await c.source.problems(
        drawn.map(({ ref, part }) => {
          const { topic, kp, seed, difficulty } = ref!;
          return { topic, kp, seed, ...(difficulty && { difficulty }), ...(part !== undefined && { part }) };
        }),
      )
    ).map((p, i) => [drawn[i]!, p] as const),
  );
  // A lesson's questions are grouped by knowledge point, under its title.
  const topic = run.kind === "lesson" ? run.topic : undefined;
  const kps = topic ? [...new Set(run.asked.map((a) => a.kp))] : [];
  const kpTitles = new Map(await Promise.all(kps.map(async (kp) => [kp, text((await c.source.lesson(topic!, kp)).title)] as const)));
  const unanswered = run.kind === "quiz" ? Math.max(0, run.topics.length - run.asked.length) : 0;
  const items = rows.map((row) => {
    const { question, part, response, correct, elapsedMs, kp } = row;
    const p = problems.get(row);
    // A part that practices another topic is listed under that topic.
    const topicId = p?.part?.topic && c.subject.topics.has(p.part.topic) ? p.part.topic : row.topic;
    return {
      topicId,
      title: text((c.subject.topics.get(topicId) ?? c.subject.passages.get(topicId)!).title),
      correct,
      ...(p && { problem: problemView(p), solution: text(p.solution), answer: p.canonical }),
      response,
      ...(p?.solutionFigure && { solutionFigure: figure(p.solutionFigure) }),
      solutionFigures: (p?.solutionFigures ?? []).map(figure),
      solutionSounds: sounds(p?.solutionSounds),
      elapsedMs: BigInt(Math.max(0, Math.round(elapsedMs))),
      late: row.late === true,
      knowledgePoint: kp,
      ...(kpTitles.has(kp) && { knowledgePointTitle: kpTitles.get(kp) }),
      question,
      ...(part !== undefined && { part }),
      unanswered: row.unanswered === true,
    };
  });
  const passage = run.kind === "reading" ? await c.source.passage(run.passage) : undefined;
  return {
    passed: r.passed,
    correct: r.correct,
    asked: r.asked,
    xp: r.xp,
    fullXp: r.full ?? r.xp,
    blownOff: r.blownOff ?? false,
    placed: r.placed,
    items,
    unanswered,
    prerequisites,
    remedial,
    ...(feedback && { feedback }),
    ...(outcome && { recall: outcome }),
    ...(passage && {
      passage: passageMessage(c.subject.def.id, passage),
    }),
  };
}

/**
 * EssayView is what a session's message shows of its essay: the draft kept while it is written, submitted and
 * waiting, or the verdict on its result.
 */
export interface EssayView {
  readonly draft?: string;
  readonly submitted?: { readonly response: string; readonly failed: boolean };
  readonly feedback?: MessageInitShape<typeof FeedbackSchema>;
}

/** runTaskMessage describes the task of a session under way, a diagnostic by its own progress. */
export function runTaskMessage(c: CourseEntry, run: RunState, state: LearnerState): MessageInitShape<typeof TaskSchema> {
  return taskMessage(c, runTask(run), state, run.kind === "diagnostic" ? run.diagnostic : undefined);
}

/** sessionMessage describes a session: its task and its current question, its submitted essay, or its result. */
export async function sessionMessage(
  c: CourseEntry,
  id: string,
  run: RunState,
  state: LearnerState,
  judging?: { readonly delayed: boolean; readonly failed: boolean },
  essay?: EssayView,
  guardian = false,
  itemsNow?: ItemsNow,
): Promise<MessageInitShape<typeof SessionSchema>> {
  const answered = run.kind === "quiz" && !run.result ? quizRun(run).slots.filter((s) => s.answer).length : run.asked.length;
  const base = { id, courseId: c.id, task: runTaskMessage(c, run, state), answered };
  if (essay?.submitted) return { ...base, step: { case: "submitted", value: essay.submitted } };
  if (run.result) return { ...base, step: { case: "result", value: await result(c, run, state, essay?.feedback, guardian, itemsNow) } };
  const [q, behind] = await Promise.all([question(c, run, judging), trail(c, run)]);
  const value = essay?.draft ? { ...q, saved: essay.draft } : q;
  return { ...base, step: { case: "question", value }, trail: behind };
}
