// Learners' reports of problems with the content: each step a learner is shown can be reported, the server rebuilds
// what was shown from the session, and administrators list, read and resolve the reports (docs/admin.md §7).

import { create, type DescMessage, type MessageInitShape, toJson } from "@bufbuild/protobuf";
import { Code, ConnectError } from "@connectrpc/connect";
import type { Problem, ProblemRef } from "@ga/content";
import {
  type Db,
  getConversation,
  getSession,
  type ReportKind,
  type ReportRow,
  type ReportStatus,
  type ReportStep,
  reportsSince,
  saveReport,
} from "@ga/db";
import {
  FeedbackSchema,
  KnowledgePointIntroSchema,
  PassageSchema,
  ProblemViewSchema,
  type ReportContentRequest,
  WorkedExampleSchema,
} from "@ga/proto/learning/v1/learning_pb";

import { figure, knowledgePointIntro, passageMessage, problemView, sounds, text, workedExample } from "./convert.ts";
import type { CourseEntry, Registry } from "./registry.ts";
import type { RunState } from "./runner.ts";

/** REPORTS_PER_DAY is how many reports a learner may make in 24 hours (*starting*). */
export const REPORTS_PER_DAY = 20;

/** MAX_REPORT_COMMENT is the longest comment a report keeps, in characters. */
export const MAX_REPORT_COMMENT = 500;

/** REPORT_KINDS are what a learner may say is wrong with a step. */
export const REPORT_KINDS: readonly ReportKind[] = ["wrong-verdict", "wrong-content", "unclear", "typo", "media", "other"];

/** REPORT_STATUSES are where a report may stand. */
export const REPORT_STATUSES: readonly ReportStatus[] = ["open", "fixed", "wontfix", "duplicate"];

/** REPORT_STEPS are the kinds of step a learner may report. */
export const REPORT_STEPS: readonly ReportStep[] = ["explanation", "example", "question", "passage", "conversation"];

const DAY = 24 * 3600_000;

/**
 * StepRef is the address of a step, enough to show it again from the content: a knowledge point's explanation, a
 * worked example or a question by its seed, a passage, or a line of a conversation.
 */
export type StepRef =
  | { readonly step: "explanation"; readonly topic: string; readonly kp: number }
  | { readonly step: "example"; readonly topic: string; readonly kp: number; readonly seed: number }
  | { readonly step: "question"; readonly problem: ProblemRef }
  | { readonly step: "passage"; readonly passage: string }
  | { readonly step: "conversation"; readonly conversation: string; readonly line: number };

/** targetOf is the stable address of a step in a course, by which reports of the same step group together. */
export function targetOf(courseId: string, ref: StepRef): string {
  switch (ref.step) {
    case "explanation":
      return `${courseId}/${ref.topic}/${ref.kp}/explanation`;
    case "example":
      return `${courseId}/${ref.topic}/${ref.kp}/example/${ref.seed}`;
    case "question": {
      const p = ref.problem;
      return `${courseId}/${p.topic}/${p.kp}/question/${p.seed}${p.part !== undefined ? `/${p.part}` : ""}`;
    }
    case "passage":
      return `${courseId}/passage/${ref.passage}`;
    case "conversation":
      return `${courseId}/conversation/${ref.conversation}/${ref.line}`;
  }
}

/** topicOfRef is the topic a step belongs to: the topic, or the passage a passage's questions belong to; empty for a conversation. */
const topicOfRef = (ref: StepRef): string =>
  ref.step === "question" ? ref.problem.topic : ref.step === "passage" ? ref.passage : ref.step === "conversation" ? "" : ref.topic;

const json = <D extends DescMessage>(schema: D, init: MessageInitShape<D>) =>
  toJson(schema, create(schema, init)) as Record<string, unknown>;

/** answerOf is a problem's answer and solution, as shown with feedback. */
const answerOf = (p: Problem) =>
  json(FeedbackSchema, {
    correct: true,
    solution: text(p.solution),
    answer: p.canonical,
    ...(p.solutionFigure && { solutionFigure: figure(p.solutionFigure) }),
    solutionFigures: (p.solutionFigures ?? []).map(figure),
    solutionSounds: sounds(p.solutionSounds),
  });

/**
 * renderStep shows a step from the content as it is now, as JSON: what a learner is shown of it, with a question's
 * answer and solution. A conversation's lines are not content, so a conversation shows its title and task.
 */
export async function renderStep(c: CourseEntry, ref: StepRef): Promise<Record<string, unknown>> {
  switch (ref.step) {
    case "explanation":
    case "example": {
      const topic = c.subject.topics.get(ref.topic);
      if (!topic) throw new ConnectError(`no topic ${ref.topic}`, Code.NotFound);
      const count = topic.knowledgePoints.length;
      if (ref.kp < 0 || ref.kp >= count) throw new ConnectError(`no knowledge point ${ref.kp} of ${ref.topic}`, Code.NotFound);
      const lesson = await c.source.lesson(ref.topic, ref.kp);
      const example = await workedExample(c, ref.topic, ref.kp, ref.step === "example" ? ref.seed : 1);
      const intro = knowledgePointIntro(lesson, example, ref.kp, count);
      if (ref.step === "example")
        return { title: json(KnowledgePointIntroSchema, intro).title, example: json(WorkedExampleSchema, intro.example!) };
      const { example: _, ...explanation } = intro;
      return { lesson: json(KnowledgePointIntroSchema, explanation) };
    }
    case "question": {
      const [p] = await c.source.problems([ref.problem]);
      return { problem: json(ProblemViewSchema, problemView(p!)), answer: answerOf(p!) };
    }
    case "passage":
      return { passage: json(PassageSchema, passageMessage(c.subject.def.id, await c.source.passage(ref.passage))) };
    case "conversation": {
      const def = c.subject.conversations.get(ref.conversation);
      if (!def) throw new ConnectError(`no conversation ${ref.conversation}`, Code.NotFound);
      return { conversation: { title: def.title, task: def.task } };
    }
  }
}

/** Located is a step a learner reports, found in their session, with what they answered and saw of it. */
interface Located {
  readonly courseId: string;
  readonly ref: StepRef;
  /** seen is what the learner saw that the content does not hold: their answer and its verdict, or a conversation's lines. */
  readonly seen: Record<string, unknown>;
}

const lessonSeed = (run: RunState & { kind: "lesson" }, kp: number): number | undefined => {
  if (kp === run.lesson.kp) return run.example;
  const first = run.asked.find((a) => a.kp === kp);
  return first ? first.seed - 1 : undefined;
};

/** locate finds the step a request reports, refusing one the learner was not shown. */
async function locate(db: Db, learnerId: string, req: ReportContentRequest): Promise<Located> {
  const missing = (what: string) => new ConnectError(`no such ${what}`, Code.NotFound);
  if (req.step === "conversation") {
    const row = await getConversation(db, req.sessionId);
    if (!row || row.learnerId !== learnerId) throw missing("conversation");
    const lines = row.lines ?? [];
    if (lines.length > 0 && (req.index < 0 || req.index >= lines.length)) throw missing("line");
    // The tutor's lines only: what the learner said is theirs, kept no longer than the transcript (docs/minors-data.md §10).
    const near = lines
      .slice(Math.max(0, req.index - 2), req.index + 1)
      .filter((l) => l.speaker === "tutor")
      .map((l) => ({ speaker: l.speaker, text: l.text }));
    return {
      courseId: row.courseId,
      ref: { step: "conversation", conversation: row.conversationId, line: req.index },
      seen: { lines: near, kept: row.lines !== null },
    };
  }
  if (!req.sessionId) {
    // A topic's page shows each knowledge point with a worked example drawn by the page's seed (GetTopic).
    if (req.step !== "explanation" && req.step !== "example") throw missing("step");
    const ref: StepRef =
      req.step === "example"
        ? { step: "example", topic: req.topicId, kp: req.knowledgePoint, seed: req.exampleSeed + 1 }
        : { step: "explanation", topic: req.topicId, kp: req.knowledgePoint };
    return { courseId: req.courseId, ref, seen: {} };
  }
  const row = await getSession(db, learnerId, req.sessionId);
  if (!row) throw missing("session");
  const run = row.state as RunState;
  if (req.step === "passage") {
    if (run.kind !== "reading") throw missing("passage");
    return { courseId: row.courseId, ref: { step: "passage", passage: run.passage }, seen: {} };
  }
  if (req.step === "explanation" || req.step === "example") {
    if (run.kind !== "lesson") throw missing("lesson");
    const seed = lessonSeed(run, req.knowledgePoint);
    if (seed === undefined || req.knowledgePoint > run.lesson.kp) throw missing("knowledge point");
    const ref: StepRef =
      req.step === "example"
        ? { step: "example", topic: run.topic, kp: req.knowledgePoint, seed }
        : { step: "explanation", topic: run.topic, kp: req.knowledgePoint };
    return { courseId: row.courseId, ref, seen: {} };
  }
  if (req.step !== "question") throw missing("step");
  const part = req.part;
  // A quiz's questions are its slots, before and after it is handed in.
  const slot = run.kind === "quiz" && run.slots ? run.slots[req.index] : undefined;
  const asked = slot ? undefined : run.asked[req.index];
  const base = slot?.ref ?? asked ?? (req.index === run.asked.length ? run.current : undefined);
  if (!base) throw missing("question");
  const { topic, kp, seed, difficulty } = base;
  const answer = slot?.answer ?? asked;
  const partAnswer = part !== undefined ? (answer?.parts ?? slot?.partial ?? run.partial)?.[part] : undefined;
  const given = part !== undefined ? partAnswer : answer;
  const problem: ProblemRef = {
    topic,
    kp,
    seed,
    ...(difficulty && { difficulty }),
    ...(part !== undefined ? { part } : base.part !== undefined && { part: base.part }),
  };
  return {
    courseId: row.courseId,
    ref: { step: "question", problem },
    seen: given ? { response: given.response, correct: given.correct } : {},
  };
}

/** ReportDeps are what reporting needs besides the request. */
export interface ReportDeps {
  readonly registry: Registry;
  /** version is the build of the server, recorded with each report. */
  readonly version?: string;
}

/**
 * reportContent records a learner's report of a step: it finds the step in their session, rebuilds what they were
 * shown, and stores it with the kind and comment. REPORTS_PER_DAY bounds how many a learner makes.
 */
export async function reportContent(
  db: Db,
  deps: ReportDeps,
  learnerId: string,
  req: ReportContentRequest,
  now: number,
): Promise<ReportRow> {
  if (!REPORT_STEPS.includes(req.step as ReportStep)) throw new ConnectError(`unknown step ${req.step}`, Code.InvalidArgument);
  if (!REPORT_KINDS.includes(req.kind as ReportKind)) throw new ConnectError(`unknown kind ${req.kind}`, Code.InvalidArgument);
  const comment = req.comment.trim();
  if ([...comment].length > MAX_REPORT_COMMENT)
    throw new ConnectError(`a comment is at most ${MAX_REPORT_COMMENT} characters`, Code.InvalidArgument);
  if ((await reportsSince(db, learnerId, new Date(now - DAY))) >= REPORTS_PER_DAY)
    throw new ConnectError("today's reports are used up; come back tomorrow", Code.ResourceExhausted);
  const found = await locate(db, learnerId, req);
  const c = await deps.registry.course(found.courseId);
  if (!c) throw new ConnectError(`unknown course ${found.courseId}`, Code.NotFound);
  const shown = await renderStep(c, found.ref);
  // A text the learner wrote or said is theirs, kept no longer than their answers are: the report keeps its verdict only.
  let seen = found.seen;
  if (found.ref.step === "question" && "response" in seen) {
    const [p] = await c.source.problems([found.ref.problem]);
    const kind = p?.answer.input.kind;
    if (kind === "writing" || kind === "speech") seen = { correct: seen.correct };
  }
  return saveReport(db, {
    learnerId,
    subjectId: c.subject.def.id,
    courseId: c.id,
    topicId: topicOfRef(found.ref),
    step: found.ref.step,
    target: targetOf(c.id, found.ref),
    kind: req.kind as ReportKind,
    comment,
    snapshot: { ref: found.ref, ...shown, ...seen },
    version: deps.version ?? "",
    at: new Date(now),
  });
}

/** placeOf names where a reported step is: its topic, passage or conversation. */
export async function placeOf(registry: Registry, r: ReportRow) {
  const c = await registry.course(r.courseId);
  const ref = (r.snapshot as { ref?: StepRef }).ref;
  if (!c || !ref) return undefined;
  if (ref.step === "conversation") return c.subject.conversations.get(ref.conversation)?.title;
  if (ref.step === "passage") return c.subject.passages.get(ref.passage)?.title;
  const id = topicOfRef(ref);
  return c.subject.topics.get(id)?.title ?? c.subject.passages.get(id)?.title;
}

/** currentStep shows a report's step as the content shows it now, as JSON text; empty when the step is gone. */
export async function currentStep(registry: Registry, r: ReportRow): Promise<string> {
  const c = await registry.course(r.courseId);
  const ref = (r.snapshot as { ref?: StepRef }).ref;
  if (!c || !ref) return "";
  try {
    return JSON.stringify({ ref, ...(await renderStep(c, ref)) });
  } catch {
    return "";
  }
}
