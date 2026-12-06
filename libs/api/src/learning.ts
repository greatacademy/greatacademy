import { Code, ConnectError, type HandlerContext, type ServiceImpl } from "@connectrpc/connect";
import { createRng, type Heard, type Judged, MAX_WRITING_CHARS, type Problem, type Rng, type SequenceDef, type Verdict } from "@ga/content";
import {
  activeRecall,
  activeSession,
  chooseCourse,
  completedSessions,
  conversationEvents,
  courseLessons,
  createJudgment,
  createSession,
  currentCourse,
  currentCourses,
  type Db,
  decidePlacement,
  deleteDraft,
  dismissReports,
  draftOf,
  draftTopics,
  essaySessions,
  fixedReports,
  getSession,
  guardiansOf,
  isGuardian,
  type JudgmentRow,
  judgedConversations,
  latestJudgment,
  learnedTopics,
  learnerFor,
  placedEvent,
  recallSessions,
  reopenPlacement,
  type SessionRow,
  saveDraft,
  settlePromotion,
  speakingOffUntil,
  subjectCourses,
  subjectSettings,
  topicSessions,
  updateSession,
  updateSubjectSettings,
} from "@ga/db";
import {
  conversationCandidates,
  conversationDone,
  courseFinished,
  courseRoute,
  courseStanding,
  coursesAfter,
  diagnosticCandidates,
  diagnosticDue,
  frontier,
  isKnown,
  keepsPace,
  type LearnerState,
  memory,
  nextCourse,
  nextTasks,
  openFaces,
  placementAdvice,
  type RecallState,
  remainingXp,
  retakeEvent,
  routeTarget,
  supplementalCandidates,
  supplementalDue,
  type Task,
  xpSinceQuiz,
} from "@ga/engine";
import { criterionKey } from "@ga/judge";
import type { LearningService, Task as TaskMessage } from "@ga/proto/learning/v1/learning_pb";

import { FREE_LESSONS, planCovers } from "./billing.ts";
import { accessOf, requireStudy, speechRoute, studiedToday } from "./capabilities.ts";
import { dbKey, userIdKey } from "./context.ts";
import { playableConversation } from "./conversation.ts";
import {
  answersAtOnce,
  byHeartMessage,
  figure,
  itemEntry,
  itemView,
  knowledgePointIntro,
  recallReviews,
  sessionMessage,
  sounds,
  taskMessage,
  text,
} from "./convert.ts";
import { requireJudgingQuota } from "./costs.ts";
import { ESSAY_NOTICE_MS, essayRun, essayTopics, finishEssay, judgeEssay } from "./essays.ts";
import { forLearner, type JudgingDeps, judgedCriteria, runJudgment, viewJudgment } from "./judging.ts";
import { courseStats, strengthOf, topicStatus, unitStats } from "./progress.ts";
import type { CourseEntry, Registry } from "./registry.ts";
import { placeOf, reportContent } from "./reports.ts";
import {
  answerRun,
  canSkip,
  closeRecall,
  dropRecallTopics,
  finishQuiz,
  freshen,
  type Given,
  openQuizQuestion,
  questionIndex,
  quizRun,
  quizTimeUp,
  RECENT_RUNS,
  type RunState,
  recentKeys,
  resumeRun,
  runTask,
  runTopics,
  startRecall,
  startRun,
} from "./runner.ts";
import { appendTo, learnerState, settleAnswer } from "./sessions.ts";
import { speakingTime } from "./speaking-time.ts";
import { hearRecording, SPEAKING_OFF_FOREVER, setSpeaking, speakingAvailable, speakingOff, speakingUntil, spokenTopics } from "./speech.ts";
import { xpSummary } from "./summary.ts";

/** maxDailyGoal bounds a weekday's goal, far above what anyone studies in a day. */
const maxDailyGoal = 1000;

/** checkGoals validates goals: seven weekdays, or none. */
function checkGoals(goals: { weekdays: readonly number[]; paused: boolean } | undefined): { goals: number[] | null; goalsPaused: boolean } {
  const days = goals?.weekdays ?? [];
  if (days.length !== 0 && days.length !== 7) throw new ConnectError("goals need seven weekdays", Code.InvalidArgument);
  if (days.some((d) => !Number.isInteger(d) || d < 0 || d > maxDailyGoal))
    throw new ConnectError("goal out of range", Code.InvalidArgument);
  return { goals: days.length === 0 ? null : [...days], goalsPaused: goals?.paused ?? false };
}

/** checkDate validates a calendar day, "YYYY-MM-DD"; empty means none. */
function checkDate(day: string): string | null {
  if (day === "") return null;
  const parsed = /^\d{4}-\d{2}-\d{2}$/.test(day) ? new Date(`${day}T00:00:00Z`) : undefined;
  if (!parsed || Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== day)
    throw new ConnectError("a date is YYYY-MM-DD", Code.InvalidArgument);
  return day;
}

/** sequenceSide is how many courses the course sequence lists on each side of the current one: taken before, and next. */
const sequenceSide = 3;

/** historyLength bounds the finished sessions a learner's history lists. */
const historyLength = 100;

/** placementReport sums up what a course's diagnostic found, with the course it recommends (docs/learning-engine.md §9). */
function placementReport(
  c: CourseEntry,
  s: LearnerState,
  placed: { known: readonly string[]; tested: readonly string[]; missed?: readonly string[] },
  route: SequenceDef | undefined,
) {
  const own = c.course.topics;
  const known = new Set(placed.known);
  const advice = placementAdvice(c.planner, c.index, s, { known: placed.known, tested: placed.tested, missed: placed.missed ?? [] }, route);
  return {
    placed: own.filter((id) => known.has(id)).length,
    total: own.length,
    foundations: foundationsLeft(c, s),
    recommended: advice.kind === "stay" ? "" : advice.course,
    earlier: advice.kind === "earlier",
  };
}

/** foundationsLeft counts the course's foundations the learner has not shown they know. */
function foundationsLeft(c: CourseEntry, s: LearnerState): number {
  const { scope } = c.planner;
  return scope.topics.filter((id) => !scope.inCourse.has(id) && !scope.assumed.has(id) && !isKnown(c.planner, s, id)).length;
}

/**
 * startEarlier is the course a learner new to the subject may start with instead: while the diagnostic is due and the
 * course needs more topics of earlier courses than it has of its own, the course before it on their route, else the
 * first it builds on; empty otherwise.
 */
function startEarlier(c: CourseEntry, diagnosed: boolean, foundations: number, route: SequenceDef | undefined): string {
  if (diagnosed || foundations <= c.planner.scope.inCourse.size) return "";
  const at = route?.courses.indexOf(c.id) ?? -1;
  return (at > 0 ? route?.courses[at - 1] : undefined) ?? c.course.def.buildsOn?.[0] ?? "";
}

/** LearningDeps are the learning service's dependencies besides the request context. */
export interface LearningDeps {
  readonly registry: Registry;
  /** now is the clock, in milliseconds since the epoch. */
  now(): number;
  /** seed draws a fresh 32-bit seed; problem instances and plans derive from it. */
  seed(): number;
  /** billing limits a learner to a subject's free part until a plan covers it (docs/billing.md §1, §6). */
  readonly billing?: boolean;
  /** freeLessons is how many new topics the free part of a subject teaches; FREE_LESSONS by default. */
  readonly freeLessons?: number;
  /** judging lets answers be judged by models; without it no topic judged by a model is taught. */
  readonly judging?: JudgingDeps;
  /**
   * defer keeps work running after the response is sent, given a database that
   * outlives the request. Without it a judgment runs when GetJudgment first asks after it.
   */
  readonly defer?: (work: Promise<unknown>) => void;
  /** version is the build of the server, recorded with each report of the content. */
  readonly version?: string;
  /** voice tells that the voice service is configured; without it no conversation is offered on the path. */
  readonly voice?: boolean;
}

/**
 * speakingWaits tells whether spoken topics of a course are left unlearned only because the learner turned speaking
 * off: the course is not finished then, since they come back when speaking does.
 */
async function speakingWaits(db: Db, full: CourseEntry, learnerId: string, s: LearnerState, now: number): Promise<boolean> {
  if (!(await speakingOff(db, learnerId, now))) return false;
  for (const g of spokenTopics(full)) {
    if (g.ids.some((id) => !s.topics[id]?.learned) && (await speechRoute(db, "stt", g.language, learnerId, now, g.verbatim))) return true;
  }
  return false;
}

/** speakingOf tells whether spoken topics are taught to a learner, and whether a speech service serves them at all. */
async function speakingOf(db: Db, learnerId: string, now: number) {
  const available = await speakingAvailable(db, learnerId, now);
  const until = await speakingOffUntil(db, learnerId);
  const off = until !== null && until.getTime() > now;
  return {
    speaking: available && !off,
    speakingAvailable: available,
    speakingBackTomorrow: off && until.getTime() < SPEAKING_OFF_FOREVER.getTime(),
  };
}

/**
 * feedbackOf is the feedback on an answer, with a model's verdict when one judged it; a text sent back for a rewrite
 * shows no model answer. A question skipped with "I don't know" shows its solution, the question being over.
 */
function feedbackOf(problem: Problem, verdict: Verdict, judged?: { readonly row: JudgmentRow; readonly revise: boolean }, skipped = false) {
  const hide = judged?.revise || (!verdict.correct && problem.answer.judged !== undefined && !judged && !skipped);
  return {
    correct: verdict.correct,
    ...(verdict.feedback && { message: text(verdict.feedback) }),
    ...(!hide && {
      solution: text(problem.solution),
      ...(problem.solutionFigure && { solutionFigure: figure(problem.solutionFigure) }),
      solutionFigures: (problem.solutionFigures ?? []).map(figure),
      solutionSounds: sounds(problem.solutionSounds),
      answer: problem.canonical,
    }),
    ...(judged?.row.verdict && {
      criteria: judged.row.verdict.criteria.map(({ id, met, quotation, note }) => ({ id, met, quotation, note })),
      points: judged.row.verdict.feedback.map(({ point, quotation }) => ({ point, quotation })),
      score: judged.row.score ?? 0,
      revise: judged.revise,
    }),
    ...(hide && !judged && { revise: true }),
  };
}

function auth(ctx: HandlerContext): { db: Db; userId: string } {
  const db = ctx.values.get(dbKey);
  if (!db) throw new ConnectError("no database", Code.Internal);
  const userId = ctx.values.get(userIdKey);
  if (!userId) throw new ConnectError("sign in first", Code.Unauthenticated);
  return { db, userId };
}

/** sameTask tells whether a requested task is the engine task. */
function sameTask(req: TaskMessage | undefined, task: Task): boolean {
  const k = req?.kind;
  if (!k?.case || k.case !== task.kind) return false;
  if (k.case === "reading") return task.kind === "reading" && k.value.passageId === task.passage;
  if (k.case === "quiz") return task.kind === "quiz" && k.value.retake === (task.retake === true);
  if (k.case === "diagnostic") return task.kind === "diagnostic" && k.value.supplemental === (task.supplemental === true);
  // A By Heart session and a conversation are not started as tasks are.
  if (k.case === "recall" || k.case === "conversation") return false;
  return "topic" in task && k.value.topicId === task.topic;
}

/** learningService implements LearningService over the event log. */

export function learningService(deps: LearningDeps): ServiceImpl<typeof LearningService> {
  const { registry } = deps;

  const course = async (id: string): Promise<CourseEntry> => {
    const c = await registry.course(id);
    if (!c) throw new ConnectError(`unknown course ${id}`, Code.NotFound);
    return c;
  };

  /** learner resolves the learner a request is about: the caller, or a learner the caller is a guardian of. */
  const learner = async (ctx: HandlerContext, guardedId = "") => {
    const { db, userId } = auth(ctx);
    if (guardedId && !(await isGuardian(db, userId, guardedId))) throw new ConnectError("no such learner", Code.NotFound);
    return { db, learnerId: guardedId || (await learnerFor(db, userId)), guardian: guardedId !== "" };
  };

  /**
   * canDecide tells whether the caller is the learner's supervisor, who chooses the course and sets the goals and the
   * end date: a guardian of the learner, or the learner themself when an adult, or a teen no guardian follows.
   */
  const canDecide = async (db: Db, learnerId: string, guardian: boolean) => {
    if (guardian) return true;
    const band = (await accessOf(db, learnerId, deps.now())).age.band;
    return band === "adult" || (band === "teen" && (await guardiansOf(db, learnerId)).length === 0);
  };

  /** free tells whether a learner studies only the free part of a subject: billing is on and no plan covers it (docs/billing.md §1). */
  const free = async (db: Db, learnerId: string, subjectId: string, at: number) =>
    !!deps.billing && !(await planCovers(db, learnerId, subjectId, at));

  const freeLessons = deps.freeLessons ?? FREE_LESSONS;

  /** lessonsLeft is how many new topics a learner may still be taught in a subject: unlimited with a plan, freeLessons in all without. */
  const lessonsLeft = async (db: Db, learnerId: string, subjectId: string, isFree: boolean) =>
    isFree ? Math.max(0, freeLessons - (await learnedTopics(db, learnerId, subjectId))) : Number.POSITIVE_INFINITY;

  /** current resolves the learner and checks the course is their current one; a guardian can name a learner they follow. */
  const current = async (ctx: HandlerContext, courseId: string, guardedId = "") => {
    const { db, learnerId, guardian } = await learner(ctx, guardedId);
    const entry = await course(courseId);
    if (!guardian) await requireStudy(db, learnerId, deps.now());
    const isFree = await free(db, learnerId, entry.subject.def.id, deps.now());
    const c = await forLearner(db, entry, learnerId, deps.now(), isFree);
    const chosen = await currentCourse(db, learnerId, courseId);
    if (!chosen) throw new ConnectError(`${courseId} is not the current course`, Code.FailedPrecondition);
    return { db, c, learnerId, guardian, free: isFree, decided: chosen.decided, promotedFrom: chosen.promotedFrom };
  };

  /**
   * inSubject resolves a course a learner may look at: the current course of its subject, read for the learner, or
   * another course of that subject, which the learner's state of the subject answers for as well.
   */
  const inSubject = async (ctx: HandlerContext, courseId: string, guardedId = "") => {
    const { db, learnerId, guardian } = await learner(ctx, guardedId);
    const viewed = await course(courseId);
    const now = deps.now();
    if (!guardian) await requireStudy(db, learnerId, now);
    const chosen = (await currentCourses(db, learnerId)).find((e) => e.subjectId === viewed.subject.def.id);
    if (!chosen) throw new ConnectError(`no current course in ${viewed.subject.def.id}`, Code.FailedPrecondition);
    const isFree = await free(db, learnerId, viewed.subject.def.id, now);
    const c = chosen.courseId === courseId ? await forLearner(db, viewed, learnerId, now, isFree) : viewed;
    return { db, c, learnerId, currentId: chosen.courseId };
  };

  /** decider resolves a learner whose course, goals or end date the caller is changing, refusing anyone but their supervisor. */
  const decider = async (ctx: HandlerContext, guardedId: string) => {
    const { db, learnerId, guardian } = await learner(ctx, guardedId);
    if (!guardian) {
      await requireStudy(db, learnerId, deps.now());
      if (!(await canDecide(db, learnerId, false))) throw new ConnectError("the learner's guardian decides", Code.PermissionDenied);
    }
    return { db, learnerId };
  };

  /** subject checks that a subject is served. */
  const subject = (id: string) => {
    if (!registry.listings.some((s) => s.id === id)) throw new ConnectError(`unknown subject ${id}`, Code.NotFound);
    return id;
  };

  const state = learnerState;
  const append = appendTo;
  const settle = settleAnswer;

  /** handIn ends a quiz with the answers saved, records them and appends its event. */
  const handIn = async (
    tx: Db,
    learnerId: string,
    c: CourseEntry,
    row: SessionRow,
    run: Extract<RunState, { kind: "quiz" }>,
    now: number,
  ) => {
    const { state: before } = await state(tx, learnerId, c, true);
    const { pending: _, ...rest } = run;
    return settle(tx, learnerId, c, row, finishQuiz(c, rest, before, now), now);
  };

  /** view describes a session; an essay shows as submitted until it is judged, then its result carries the verdict. */
  /** view describes a session for its learner; a question answered by speaking carries the speaking time left. */
  const view = async (db: Db, learnerId: string, row: SessionRow) => {
    const session = await described(db, learnerId, row);
    const step = session.step;
    const kind = step?.case === "question" ? step.value.problem?.input?.kind : undefined;
    const spoken = kind?.case === "speech" || (kind?.case === "writing" && !!kind.value.spoken);
    return spoken ? { ...session, speechMinutesLeft: (await speakingTime(db, learnerId, deps.now())).minutes } : session;
  };

  /** described describes a session; for a guardian, a finished diagnostic lists its questions, which its learner's does not. */
  const described = async (db: Db, learnerId: string, row: SessionRow, guardian = false) => {
    const c = await course(row.courseId);
    const { state: s, items: recall } = await state(db, learnerId, c);
    const run = row.state as RunState;
    if (essayRun(run) && run.pending && (row.status === "submitted" || row.status === "abandoned")) {
      const submitted = { response: run.pending.response, failed: row.status === "abandoned" };
      return sessionMessage(c, row.id, run, s, undefined, { submitted });
    }
    if (essayRun(run) && run.result) {
      const j = await latestJudgment(db, row.id, run.asked.length - 1);
      if (j?.status === "done") {
        const [problem] = await c.source.problems([{ topic: j.topicId, kp: j.kp, seed: j.seed }]);
        const feedback = feedbackOf(problem!, { correct: viewJudgment(j).passed }, { row: j, revise: false });
        return sessionMessage(c, row.id, run, s, undefined, { feedback }, guardian);
      }
    }
    // An essay being written starts from its kept draft.
    if (essayRun(run) && row.status === "active" && !run.pending && !run.result && row.topicId) {
      const draft = await draftOf(db, { learnerId, courseId: c.id, topicId: row.topicId });
      if (draft) return sessionMessage(c, row.id, run, s, undefined, { draft });
    }
    const j = run.pending ? await latestJudgment(db, row.id, questionIndex(run)) : undefined;
    const judging = j && { delayed: j.status === "pending" && j.error !== null, failed: j.status === "failed" };
    return sessionMessage(c, row.id, run, s, judging, undefined, guardian, { recall, now: deps.now() });
  };

  /**
   * settleEssays settles the learner's submitted essays of a course whose judgments ended, and carries on, after the
   * response, those whose judgment is due. It returns the topics of the essays still being judged, which are not
   * offered again meanwhile.
   */
  const settleEssays = async (db: Db, c: CourseEntry, learnerId: string, now: number): Promise<Set<string>> => {
    const waiting = new Set<string>();
    for (const row of await essaySessions(db, learnerId, c.id, essayTopics(c), new Date(now))) {
      if (row.status !== "submitted") continue;
      const after = await finishEssay(db, c, learnerId, row.id, now, deps.seed());
      if (after) continue;
      if (row.topicId) waiting.add(row.topicId);
      const { judging, defer } = deps;
      if (judging && defer) defer(judgeEssay(db, c, row, judging, now, deps.seed()).catch(() => undefined));
    }
    return waiting;
  };

  /**
   * offered are the tasks the planner offers, without the lesson of an essay still being judged, and with the lessons
   * of essays set aside half written first, while they are still to be learned.
   */
  const offered = (
    c: CourseEntry,
    s: LearnerState,
    now: number,
    waiting: ReadonlySet<string>,
    drafted: readonly string[] = [],
    left = Number.POSITIVE_INFINITY,
    playable?: ReadonlySet<string>,
  ) => {
    // Without a plan, lessons stop once the subject's free new topics are learned; reviews and quizzes go on.
    const tasks = nextTasks(c.planner, s, now, undefined, playable).filter(
      (t) => !(t.kind === "lesson" && (waiting.has(t.topic) || left <= 0)),
    );
    if (drafted.length === 0 || tasks[0]?.kind === "diagnostic") return tasks;
    const open = new Set(frontier(c.planner, s));
    const resumed = drafted.filter((topic) => open.has(topic) && !waiting.has(topic));
    const first = new Set(resumed);
    return [
      ...resumed.map((topic): Task => ({ kind: "lesson", topic })),
      ...tasks.filter((t) => !(t.kind === "lesson" && first.has(t.topic))),
    ];
  };

  /**
   * playable is the conversation the path may offer a learner now, as a set for nextTasks: none on the free part, which
   * leaves conversations out, nor while speaking is off; else the first candidate that playableConversation allows.
   */
  const playable = async (db: Db, c: CourseEntry, learnerId: string, s: LearnerState, isFree: boolean, now: number) => {
    const candidates = conversationCandidates(c.planner, s);
    if (isFree || !deps.voice || candidates.length === 0 || (await speakingOff(db, learnerId, now))) return undefined;
    const id = await playableConversation(db, c, learnerId, candidates, true, now);
    return id ? new Set([id]) : undefined;
  };

  /**
   * keeping is the learner's By Heart session in progress in a course's subject. One left for longer than an item's
   * least gap between gradings ends with the answers it has, so that its grades are not dated long after they were given.
   */
  const keeping = async (tx: Db, learnerId: string, c: CourseEntry, now: number) => {
    const row = await activeRecall(tx, learnerId, c.subject.def.id);
    if (!row || now - row.updatedAt.getTime() < c.ctx.params.recallMinGapHours * 3_600_000) return row;
    await leaveRecall(tx, learnerId, await course(row.courseId), row, now);
    return undefined;
  };

  /** byHeartNow counts a learner's items, with the By Heart session in progress and the topics of the task in progress. */
  const byHeartNow = async (
    db: Db,
    learnerId: string,
    c: CourseEntry,
    s: LearnerState,
    recall: RecallState,
    now: number,
    task?: RunState,
  ) => {
    const row = await activeRecall(db, learnerId, c.subject.def.id);
    const live = row && now - row.updatedAt.getTime() < c.ctx.params.recallMinGapHours * 3_600_000 ? row.id : undefined;
    return byHeartMessage(c, s, recall, now, { ...(live && { sessionId: live }), busy: runTopics(task) });
  };

  /** leaveRecall ends a By Heart session left before its end: what it graded is kept, and nothing is asked again for it. */
  const leaveRecall = async (tx: Db, learnerId: string, c: CourseEntry, row: SessionRow, now: number) => {
    const run = row.state as RunState;
    if (run.kind !== "recall") return;
    if (run.results.length === 0) {
      await updateSession(tx, row.id, run, "abandoned", new Date(now));
      return;
    }
    const { state: before } = await state(tx, learnerId, c, true);
    await settle(tx, learnerId, c, row, closeRecall(c, run, before, now), now);
  };

  /** judgeLater runs a judgment after the response, where work can be deferred. */
  const judgeLater = (db: Db, c: CourseEntry, id: string) => {
    const { judging, defer } = deps;
    if (judging && defer) defer(runJudgment(db, c, id, judging, deps.now()).catch(() => undefined));
  };

  const rng = (): Rng => createRng(deps.seed());

  /**
   * routeOf finds the route a learner follows from their current course of a subject and how well they are doing in
   * it (docs/learning-engine.md §9), with the courses they took before it and the course they set out to take, if
   * they moved back from one and the route still leads to it.
   */
  const routeOf = async (db: Db, learnerId: string, c: CourseEntry) => {
    const taken = (await subjectCourses(db, learnerId, c.subject.def.id)).filter((id) => id !== c.id);
    const aim = (await subjectSettings(db, learnerId, c.subject.def.id)).targetCourseId;
    const aimed = aim && aim !== c.id && c.index.courses.has(aim) ? aim : undefined;
    const p = c.ctx.params;
    const { state: s } = await state(db, learnerId, c);
    const standing = courseStanding(p, s, await courseLessons(db, learnerId, c.subject.def.id, c.id, p.standingLessons));
    const route = courseRoute(c.index, c.id, taken, aimed, keepsPace(p, standing));
    return { taken, target: routeTarget(c.index, route, aimed), route };
  };

  /** placedReport gives the diagnostic report of a learner's current course while it waits for an answer. */
  const placedReport = async (db: Db, learnerId: string, c: CourseEntry, s: LearnerState, decided: boolean) => {
    if (decided || diagnosticDue(c.planner, s)) return undefined;
    const placed = await placedEvent(db, learnerId, c.subject.def.id, c.id);
    return placed && (placed.tested.length > 0 || (placed.missed?.length ?? 0) > 0) ? placed : undefined;
  };

  /**
   * promote moves a learner who finished their current course on to the course they are promoted into
   * (docs/learning-engine.md §9) and returns it; it returns undefined when they stay: when no course follows, or while
   * the course's diagnostic report, which may recommend the next course itself, waits for an answer.
   */
  const promote = async (
    db: Db,
    learnerId: string,
    c: CourseEntry,
    s: LearnerState,
    now: number,
    decided: boolean,
  ): Promise<string | undefined> => {
    if (!courseFinished(c.planner, s) || (await speakingWaits(db, await course(c.id), learnerId, s, now))) return undefined;
    if (await placedReport(db, learnerId, c, s, decided)) return undefined;
    const { route, target } = await routeOf(db, learnerId, c);
    const next = nextCourse(c.index, route, c.id, target);
    const entry = next ? await registry.course(next) : undefined;
    if (!next || !entry || entry.course.def.retired) return undefined;
    const at = new Date(now);
    const subjectId = c.subject.def.id;
    await db.transaction(async (tx) => {
      await decidePlacement(tx, learnerId, c.id, at);
      await updateSubjectSettings(tx, learnerId, subjectId, {
        endDate: null,
        ...((next === target || !target) && { targetCourseId: null }),
      });
      await chooseCourse(tx, learnerId, subjectId, next, at, c.id);
    });
    return next;
  };

  /** dashboard is GetDashboard: a learner who finished the course is promoted first, and the dashboard is the next course's. */
  const dashboard = async (req: { courseId: string; learnerId: string; timeZone: string }, ctx: HandlerContext) => {
    const { db, c, learnerId, guardian, free: isFree, decided, promotedFrom } = await current(ctx, req.courseId, req.learnerId);
    const now = deps.now();
    const waiting = await settleEssays(db, c, learnerId, now);
    const left = await lessonsLeft(db, learnerId, c.subject.def.id, isFree);
    const { state: s, items: recall } = await state(db, learnerId, c);
    const promoted = await promote(db, learnerId, c, s, now, decided);
    if (promoted) return dashboard({ ...req, courseId: promoted }, ctx);
    const active = await activeSession(db, learnerId, c.id);
    const essays = await essaySessions(db, learnerId, c.id, essayTopics(c), new Date(now - ESSAY_NOTICE_MS));
    const run = active?.state as RunState | undefined;
    const xp = await xpSummary(db, learnerId, now, req.timeZone, c.subject.def.id);
    const settings = await subjectSettings(db, learnerId, c.subject.def.id);
    const { route } = await routeOf(db, learnerId, c);
    const diagnosed = !diagnosticDue(c.planner, s);
    const placed = await placedReport(db, learnerId, c, s, decided);
    const report = placed && placementReport(c, s, placed, route);
    const foundations = foundationsLeft(c, s);
    return {
      courseId: c.id,
      diagnosed,
      ...(report && { report }),
      finished: courseFinished(c.planner, s) && !(await speakingWaits(db, await course(c.id), learnerId, s, now)),
      promotedFrom,
      canDecide: await canDecide(db, learnerId, guardian),
      subjectId: c.subject.def.id,
      goals: { weekdays: [...(settings.goals ?? [])], paused: settings.goalsPaused },
      endDate: settings.endDate ?? "",
      foundations,
      startEarlier: startEarlier(c, diagnosed, foundations, route),
      tasks: offered(
        c,
        s,
        now,
        waiting,
        await draftTopics(db, learnerId, c.id),
        left,
        await playable(db, c, learnerId, s, isFree, now),
      ).map((t) => taskMessage(c, t, s)),
      ...(c.ctx.items && { byHeart: await byHeartNow(db, learnerId, c, s, recall, now, run) }),
      ...(isFree && { free: { lessons: freeLessons, lessonsLeft: left } }),
      essays: essays.map((row) => ({
        sessionId: row.id,
        title: text(c.subject.topics.get(row.topicId ?? "")?.title ?? { en: "", "zh-CN": "" }),
        judged: row.status === "completed",
        passed: (row.state as RunState).result?.passed ?? false,
      })),
      ...(active && run && { active: { id: active.id, task: taskMessage(c, runTask(run), s) } }),
      stats: courseStats(c.planner, c.ctx.params, s, now),
      xp,
      xpToQuiz: Math.max(0, c.ctx.params.quizEveryXp - xpSinceQuiz(s)),
      remainingXp: remainingXp(c.planner, s),
      pace: (xp.days ?? []).reduce((a, b) => a + b, 0) / 14,
    };
  };

  return {
    async getProfile(req, ctx) {
      const { db, userId } = auth(ctx);
      const learnerId = await learnerFor(db, userId);
      const now = deps.now();
      const list = [];
      for (const e of await currentCourses(db, learnerId)) {
        const entry = await registry.course(e.courseId);
        if (!entry) continue;
        // The learner's own view, as on the dashboard: without the topics no route may judge for them, or that their plan leaves out.
        const isFree = await free(db, learnerId, e.subjectId, now);
        let c = await forLearner(db, entry, learnerId, now, isFree);
        let { state: s } = await state(db, learnerId, c);
        // A learner who finished the course is promoted, as the dashboard would, so that the profile names the course.
        let decided = e.decided;
        for (let next = await promote(db, learnerId, c, s, now, decided); next; next = await promote(db, learnerId, c, s, now, decided)) {
          c = await forLearner(db, await course(next), learnerId, now, isFree);
          ({ state: s } = await state(db, learnerId, c));
          decided = (await currentCourse(db, learnerId, next))?.decided ?? false;
        }
        list.push({
          courseId: c.id,
          subjectId: e.subjectId,
          stats: courseStats(c.planner, c.ctx.params, s, now),
          xp: await xpSummary(db, learnerId, now, req.timeZone, e.subjectId),
        });
      }
      return {
        enrollments: list,
        xp: await xpSummary(db, learnerId, now, req.timeZone),
        canDecide: await canDecide(db, learnerId, false),
        ...(await speakingOf(db, learnerId, now)),
      };
    },

    async chooseCourse(req, ctx) {
      const { db, learnerId } = await decider(ctx, req.learnerId);
      const c = await course(req.courseId);
      if (c.course.def.retired && !(await currentCourses(db, learnerId)).some((e) => e.courseId === c.id))
        throw new ConnectError(`course ${c.id} is retired`, Code.FailedPrecondition);
      const at = new Date(deps.now());
      const subjectId = c.subject.def.id;
      await db.transaction(async (tx) => {
        // Taking another course answers the report of the one replaced, and drops its end date.
        const replaced = (await currentCourses(tx, learnerId)).find((e) => e.subjectId === subjectId && e.courseId !== c.id);
        if (replaced) {
          await decidePlacement(tx, learnerId, replaced.courseId, at);
          // Moving back to an earlier course keeps the course set out for, to be promoted back into
          // (docs/learning-engine.md §9): the one set out for before, if still ahead, else the one replaced.
          const before = (id: string | null) => (id ? c.index.earlier.get(id)?.includes(c.id) : false);
          const aim = (await subjectSettings(tx, learnerId, subjectId)).targetCourseId;
          const targetCourseId = before(aim) ? aim : before(replaced.courseId) ? replaced.courseId : null;
          await updateSubjectSettings(tx, learnerId, subjectId, { endDate: null, targetCourseId });
        }
        await chooseCourse(tx, learnerId, subjectId, c.id, at);
      });
      return {};
    },

    async setGoals(req, ctx) {
      const { db, learnerId } = await decider(ctx, req.learnerId);
      await updateSubjectSettings(db, learnerId, subject(req.subjectId), checkGoals(req.goals));
      return {};
    },

    async setEndDate(req, ctx) {
      const { db, learnerId } = await decider(ctx, req.learnerId);
      await updateSubjectSettings(db, learnerId, subject(req.subjectId), { endDate: checkDate(req.endDate) });
      return {};
    },

    async keepCourse(req, ctx) {
      const { db, learnerId } = await decider(ctx, req.learnerId);
      const c = await course(req.courseId);
      if (!(await currentCourse(db, learnerId, c.id))) throw new ConnectError(`${c.id} is not the current course`, Code.FailedPrecondition);
      await decidePlacement(db, learnerId, c.id, new Date(deps.now()));
      return {};
    },

    async getDashboard(req, ctx) {
      return dashboard(req, ctx);
    },

    async listCourseProgress(req, ctx) {
      const { db, c, learnerId } = await current(ctx, req.courseId, req.learnerId);
      const now = deps.now();
      const { state: s } = await state(db, learnerId, c);
      const { taken, target, route } = await routeOf(db, learnerId, c);
      // The course set out for lies ahead, even when taken before.
      const before = taken
        .filter((id) => id !== target)
        .slice(0, sequenceSide)
        .reverse();
      const after = coursesAfter(c.index, route, c.id, sequenceSide, before, target);
      const courses = [];
      for (const id of [...before, c.id, ...after]) {
        // A course taken before may have left the catalog; the current one is read for the learner, as the map is.
        const e = id === c.id ? c : await registry.course(id);
        if (!e) continue;
        const units = unitStats(e.planner, e.ctx.params, s, now, e.course.def.units);
        courses.push({
          courseId: e.id,
          title: text(e.course.def.title),
          stats: courseStats(e.planner, e.ctx.params, s, now),
          units: e.course.def.units.map((u, i) => ({ title: text(u.title), ...units[i] })),
        });
      }
      return { courses, currentCourseId: c.id };
    },

    async getCourseProgress(req, ctx) {
      const { db, c, learnerId } = await inSubject(ctx, req.courseId, req.learnerId);
      const now = deps.now();
      const { state: s } = await state(db, learnerId, c);
      const p = c.ctx.params;
      const open = new Set(frontier(c.planner, s));
      return {
        topics: c.planner.scope.topics.map((id) => {
          const t = s.topics[id];
          return {
            topicId: id,
            status: topicStatus(c.planner, c.ctx.params, s, open, id, now),
            placed: t?.placed === true,
            memory: t?.learned ? memory(p, t, now) : 0,
            foundation: !c.planner.scope.inCourse.has(id),
            strength: t?.learned ? strengthOf(t.repNum) : 0,
          };
        }),
        remainingXp: remainingXp(c.planner, s),
      };
    },

    async getTopic(req, ctx) {
      const { db, c, learnerId } = await current(ctx, req.courseId);
      const topic = c.subject.topics.get(req.topicId);
      if (!topic) throw new ConnectError("no such topic", Code.NotFound);
      const now = deps.now();
      const { state: s } = await state(db, learnerId, c);
      const open = new Set(frontier(c.planner, s));
      const count = topic.knowledgePoints.length;
      const indexes = Array.from({ length: count }, (_, kp) => kp);
      const [lessons, examples] = await Promise.all([
        Promise.all(indexes.map((kp) => c.source.lesson(topic.id, kp))),
        c.source.problems(indexes.map((kp) => ({ topic: topic.id, kp, seed: req.exampleSeed + 1 }))),
      ]);
      const link = (id: string) => ({
        topicId: id,
        title: text(c.subject.topics.get(id)!.title),
        status: topicStatus(c.planner, c.ctx.params, s, open, id, now),
      });
      const dependents = c.planner.scope.topics.filter((id) => c.subject.topics.get(id)?.prerequisites.includes(topic.id));
      return {
        topicId: topic.id,
        title: text(topic.title),
        summary: text(topic.summary),
        status: topicStatus(c.planner, c.ctx.params, s, open, topic.id, now),
        knowledgePoints: indexes.map((kp) => knowledgePointIntro(lessons[kp]!, examples[kp]!, kp, count)),
        prerequisites: topic.prerequisites.map(link),
        dependents: dependents.map(link),
      };
    },

    async reportContent(req, ctx) {
      const { db, learnerId } = await learner(ctx);
      const row = await reportContent(db, deps, learnerId, req, deps.now());
      return { reportId: row.id };
    },

    async listFixedReports(_req, ctx) {
      const { db, learnerId } = await learner(ctx);
      const rows = await fixedReports(db, learnerId);
      const reports = await Promise.all(
        rows.map(async (r) => {
          const place = await placeOf(registry, r);
          return {
            id: r.id,
            courseId: r.courseId,
            step: r.step,
            ...(place && { place: text(place) }),
            reportedAt: BigInt(r.createdAt.getTime()),
            fixedAt: BigInt(r.resolvedAt?.getTime() ?? 0),
          };
        }),
      );
      return { reports };
    },

    async dismissFixedReports(req, ctx) {
      const { db, learnerId } = await learner(ctx);
      await dismissReports(db, learnerId, req.ids, new Date(deps.now()));
      return {};
    },

    async listSessions(req, ctx) {
      const { db, c, learnerId } = await current(ctx, req.courseId, req.learnerId);
      const { state: s } = await state(db, learnerId, c);
      const rows = await completedSessions(db, learnerId, c.id, historyLength);
      const talks = await judgedConversations(db, learnerId, c.id, historyLength);
      const settled = await conversationEvents(
        db,
        learnerId,
        talks.map((t) => t.id),
      );
      // Conversations are judged on the voice service's transcript, and appear once their event is in.
      const conversations = talks.flatMap((row) => {
        const e = settled.get(row.id);
        if (!e || !c.subject.conversations.has(row.conversationId)) return [];
        return [
          {
            id: row.id,
            task: taskMessage(c, { kind: "conversation", conversation: row.conversationId }, s),
            completedAt: BigInt(e.event.at),
            passed: conversationDone(e.event),
            correct: e.event.met,
            asked: e.event.criteria,
            xp: e.xp,
            fullXp: e.event.minutes,
            blownOff: e.event.blownOff ?? false,
          },
        ];
      });
      const tasks = rows.flatMap((row) => {
        const run = row.state as RunState;
        const r = run.result;
        if (!r) return [];
        // A By Heart session is no task: the history lists the reviews it made in its place, each with its XP.
        if (run.kind === "recall")
          return (run.reviews ?? []).map((v) => ({
            id: row.id,
            task: taskMessage(c, { kind: "review", topic: v.topic, covers: [] }, s),
            completedAt: BigInt(row.completedAt?.getTime() ?? row.updatedAt.getTime()),
            passed: true,
            correct: v.correct,
            asked: v.total,
            xp: v.xp,
            fullXp: v.full,
            blownOff: false,
            byHeart: true,
          }));
        return [
          {
            id: row.id,
            task: taskMessage(c, runTask(run), s),
            completedAt: BigInt(row.completedAt?.getTime() ?? row.updatedAt.getTime()),
            passed: r.passed,
            correct: r.correct,
            asked: r.asked,
            xp: r.xp,
            fullXp: r.full ?? r.xp,
            blownOff: r.blownOff ?? false,
          },
        ];
      });
      return {
        sessions: [...tasks, ...conversations].sort((a, b) => Number(b.completedAt - a.completedAt)).slice(0, historyLength),
      };
    },

    async startTask(req, ctx) {
      const { db, c, learnerId, free: isFree, promotedFrom } = await current(ctx, req.courseId);
      const now = deps.now();
      if (promotedFrom) await settlePromotion(db, learnerId, c.id);
      const left = await lessonsLeft(db, learnerId, c.subject.def.id, isFree);
      const { age } = await requireStudy(db, learnerId, now);
      const timeLimit = age.dailyMinutes;
      const row = await db.transaction(async (tx) => {
        const active = await activeSession(tx, learnerId, c.id);
        if (active) return active;
        if (timeLimit !== null && (await studiedToday(tx, learnerId, now, req.timeZone)) >= timeLimit * 60_000)
          throw new ConnectError("today's study time is used up", Code.ResourceExhausted);
        const waiting = new Set(
          (await essaySessions(tx, learnerId, c.id, essayTopics(c), new Date(now))).flatMap((r) =>
            r.status === "submitted" && r.topicId ? [r.topicId] : [],
          ),
        );
        const { state: s } = await state(tx, learnerId, c, true);
        const task = offered(c, s, now, waiting, await draftTopics(tx, learnerId, c.id), left).find((t) => sameTask(req.task, t));
        if (!task) throw new ConnectError("that task is not offered now", Code.FailedPrecondition);
        const started = startRun(c, task, s, now, rng());
        // A lesson or review does not ask again what the learner's latest ones on the topic asked.
        const recent =
          task.kind === "lesson" || task.kind === "review"
            ? await recentKeys(
                c,
                task.topic,
                (await topicSessions(tx, learnerId, c.subject.def.id, task.topic, RECENT_RUNS)).map((r) => r.state as RunState),
              )
            : [];
        const run = recent.length > 0 ? await freshen(c, { ...started, avoid: recent }) : started;
        // A By Heart session in progress beside it no longer asks the items of the task's topics, which the task asks.
        const keeping = await activeRecall(tx, learnerId, c.subject.def.id);
        const kept = keeping?.state as RunState | undefined;
        if (keeping && kept?.kind === "recall") {
          const left = dropRecallTopics(c, kept, runTopics(run));
          if (left !== kept) await updateSession(tx, keeping.id, left, "active", keeping.updatedAt);
        }
        return createSession(tx, {
          learnerId,
          subjectId: c.subject.def.id,
          courseId: c.id,
          kind: task.kind,
          ...("topic" in task && { topicId: task.topic }),
          state: run,
          at: new Date(now),
        });
      });
      return { session: await view(db, learnerId, row) };
    },

    async skipDiagnostic(req, ctx) {
      const { db, c, learnerId } = await current(ctx, req.courseId);
      const now = deps.now();
      await db.transaction(async (tx) => {
        const { state: s } = await state(tx, learnerId, c, true);
        // Skipping places nothing; the topics it was about are taught, and no supplemental diagnostic asks them again.
        const due = diagnosticDue(c.planner, s);
        if (!due && !supplementalDue(c.planner, s)) return;
        const active = await activeSession(tx, learnerId, c.id);
        if (active) await updateSession(tx, active.id, active.state, "abandoned", new Date(now));
        const checked = due ? diagnosticCandidates(c.planner, s) : supplementalCandidates(c.planner, s);
        await append(tx, learnerId, c, {
          type: "placed",
          at: now,
          course: c.id,
          known: [],
          tested: [],
          ...(!due && { supplemental: true }),
          checked,
        });
      });
      return {};
    },

    async skipConversation(req, ctx) {
      const { db, c, learnerId } = await current(ctx, req.courseId);
      const now = deps.now();
      await db.transaction(async (tx) => {
        const { state: s } = await state(tx, learnerId, c, true);
        // Only a conversation the path could offer is skipped; one done, or skipped before, is left as it is.
        if (!conversationCandidates(c.planner, s).includes(req.conversationId))
          throw new ConnectError(`${req.conversationId} is not offered now`, Code.FailedPrecondition);
        await append(tx, learnerId, c, { type: "skip", at: now, conversation: req.conversationId });
      });
      return {};
    },

    async retakeDiagnostic(req, ctx) {
      const { db, learnerId } = await decider(ctx, req.learnerId);
      const c = await course(req.courseId);
      if (!(await currentCourse(db, learnerId, c.id))) throw new ConnectError(`${c.id} is not the current course`, Code.FailedPrecondition);
      const now = deps.now();
      await db.transaction(async (tx) => {
        const { state: s } = await state(tx, learnerId, c, true);
        // A diagnostic still to be taken has nothing to start over.
        if (diagnosticDue(c.planner, s)) return;
        const active = await activeSession(tx, learnerId, c.id);
        if (active) await updateSession(tx, active.id, active.state, "abandoned", new Date(now));
        await append(tx, learnerId, c, retakeEvent(c.planner, s, now));
        await reopenPlacement(tx, learnerId, c.id);
      });
      return {};
    },

    async resetKnowledge(req, ctx) {
      const { db, learnerId } = await decider(ctx, req.learnerId);
      const subjectId = subject(req.subjectId);
      const enrolled = (await currentCourses(db, learnerId)).find((e) => e.subjectId === subjectId);
      if (!enrolled) throw new ConnectError(`no course in ${subjectId}`, Code.FailedPrecondition);
      const c = await course(enrolled.courseId);
      const now = deps.now();
      await db.transaction(async (tx) => {
        const active = await activeSession(tx, learnerId, c.id);
        if (active) await updateSession(tx, active.id, active.state, "abandoned", new Date(now));
        // A By Heart session in progress ends with the answers it has, before the topics are forgotten.
        const keeping = await activeRecall(tx, learnerId, c.subject.def.id);
        if (keeping) await leaveRecall(tx, learnerId, await course(keeping.courseId), keeping, now);
        await append(tx, learnerId, c, { type: "reset", at: now });
        await reopenPlacement(tx, learnerId, c.id);
      });
      return {};
    },

    async getSession(req, ctx) {
      if (req.learnerId) {
        // A guardian opens a finished task's result, read-only, as the learner's history lists it; a task in progress
        // stays the learner's until it is done.
        const { db, learnerId } = await learner(ctx, req.learnerId);
        const found = await getSession(db, learnerId, req.id);
        const run = found?.state as RunState | undefined;
        if (!found || !run || found.status !== "completed" || !run.result) throw new ConnectError("no such session", Code.NotFound);
        return { session: await described(db, learnerId, found, true) };
      }
      const { db, userId } = auth(ctx);
      const learnerId = await learnerFor(db, userId);
      await requireStudy(db, learnerId, deps.now());
      const found = await getSession(db, learnerId, req.id);
      if (!found) throw new ConnectError("no such session", Code.NotFound);
      // A task opened again after a while starts its question's clock anew. The time of the last change stays, so the
      // time away does not count as time studied.
      const resumed = found.status === "active" ? resumeRun(found.state as RunState, deps.now()) : undefined;
      if (resumed) await updateSession(db, found.id, resumed, "active", found.updatedAt);
      const row = resumed ? { ...found, state: resumed } : found;
      // A submitted essay whose judgment has ended is settled when it is looked at.
      const settled =
        row.status === "submitted"
          ? await finishEssay(db, await course(row.courseId), learnerId, row.id, deps.now(), deps.seed())
          : undefined;
      return { session: await view(db, learnerId, settled ?? row) };
    },

    async submitAnswer(req, ctx) {
      const { db, userId } = auth(ctx);
      const learnerId = await learnerFor(db, userId);
      const now = deps.now();
      await requireStudy(db, learnerId, now);
      // A recording is heard before the answer is taken, outside the transaction: what was heard is the response.
      let response = req.response;
      let heard: Heard | undefined;
      if (req.audio.length > 0 && !req.skip) {
        const row = await getSession(db, learnerId, req.sessionId);
        if (!row) throw new ConnectError("no such session", Code.NotFound);
        const run = row.state as RunState;
        if (row.status !== "active" || req.index !== questionIndex(run) || !run.current)
          throw new ConnectError("that question was already answered", Code.FailedPrecondition);
        if (!deps.judging) throw new ConnectError("speaking is not available", Code.FailedPrecondition);
        const entry = await course(row.courseId);
        const [problem] = await entry.source.problems([run.current]);
        const verbatim = !!entry.subject.topics.get(run.current.topic)?.verbatim;
        const hearing = await hearRecording(db, deps.judging, learnerId, problem!, req.audio, now, verbatim, run.unclear ?? 0);
        if ("again" in hearing) {
          // A recording heard without confidence counts towards the times the question asks again.
          if (hearing.unclear)
            await db.transaction(async (tx) => {
              const fresh = await getSession(tx, learnerId, req.sessionId, true);
              const state = fresh?.state as RunState | undefined;
              if (!fresh || !state || fresh.status !== "active" || req.index !== questionIndex(state)) return;
              await updateSession(tx, fresh.id, { ...state, unclear: (state.unclear ?? 0) + 1 }, "active", new Date(now));
            });
          return { recordAgain: text(hearing.again), session: await view(db, learnerId, row) };
        }
        ({ response, heard } = hearing);
      }
      const out = await db.transaction(async (tx) => {
        const row = await getSession(tx, learnerId, req.sessionId, true);
        if (!row) throw new ConnectError("no such session", Code.NotFound);
        if (row.status !== "active") throw new ConnectError("the session is over", Code.FailedPrecondition);
        const run = row.state as RunState;
        if (req.index !== questionIndex(run)) throw new ConnectError("that question was already answered", Code.FailedPrecondition);
        const c = await course(row.courseId);
        const ref = run.current!;
        if (run.pending) {
          const j = await latestJudgment(tx, row.id, req.index);
          const failed = j?.status === "failed";
          if (req.skip && failed) {
            // A judgment that failed for good leaves the question with no result: the session ends without an event.
            await updateSession(tx, row.id, run, "abandoned", new Date(now));
            return { kind: "abandoned" as const, row: { ...row, status: "abandoned" as const } };
          }
          if (!failed && !j?.error) throw new ConnectError("the answer is still being judged", Code.FailedPrecondition);
        }
        const skipping = req.skip && canSkip(run);
        const judged: Judged | undefined = skipping ? undefined : await c.source.judge(ref, response);
        // A talk is said, never typed: a spoken topic is answered only with a recording.
        if ((judged?.problem.answer.input.kind === "speech" || c.subject.topics.get(ref.topic)?.spoken) && !heard)
          throw new ConnectError("a spoken question is answered with a recording", Code.InvalidArgument);
        if (judged?.problem.answer.judged) {
          if (!judged.verdict.correct) return { kind: "rejected" as const, row, judged };
          await requireJudgingQuota(tx, learnerId, now);
          const j = await createJudgment(tx, {
            sessionId: row.id,
            learnerId,
            index: req.index,
            attempt: (run.attempt ?? 0) + 1,
            topicId: ref.topic,
            kp: ref.kp,
            seed: ref.seed,
            response,
            criteria: judgedCriteria(c, ref.topic, judged.problem).map(criterionKey),
            createdAt: new Date(now),
            nextAt: new Date(now),
          });
          const next = { ...run, pending: { judgment: j.id, response } } as RunState;
          // An essay ends its session when it is submitted, its draft no longer kept; it is judged after.
          const status = essayRun(run) ? ("submitted" as const) : ("active" as const);
          if (status === "submitted") await deleteDraft(tx, { learnerId, courseId: row.courseId, topicId: ref.topic });
          await updateSession(tx, row.id, next, status, new Date(now));
          return { kind: "pending" as const, row: { ...row, status, state: next }, c, judgment: j.id };
        }
        if (run.kind === "quiz" && quizRun(run).slots[questionIndex(run)]?.answer?.locked)
          throw new ConnectError("that answer is final", Code.FailedPrecondition);
        const { state: before } = await state(tx, learnerId, c, true);
        let answered = await answerRun(c, run, before, response, req.skip, now, rng(), judged as Given | undefined);
        // A quiz turns to the question asked for once the answer is saved, unless a multistep problem goes on.
        if (req.open !== undefined && answered.run.kind === "quiz" && !answered.event && !answered.run.partial?.length)
          answered = { ...answered, run: openQuizQuestion(c, answered.run, req.open, now, rng()) };
        // A By Heart asking that this answer ended shows its item whole.
        const after = answered.run;
        const ended =
          run.kind === "recall" && after.kind === "recall" && (after.at > run.at || after.result) ? run.steps[run.at]?.item : undefined;
        return { kind: "answered" as const, row: await settle(tx, learnerId, c, row, answered, now), answered, c, ended };
      });
      if (out.kind === "pending" && out.row.status === "submitted") {
        const { judging, defer } = deps;
        const { c, row } = out;
        if (judging && defer) defer(judgeEssay(db, c, row, judging, now, deps.seed()).catch(() => undefined));
      } else if (out.kind === "pending") judgeLater(db, out.c, out.judgment);
      const session = await view(db, learnerId, out.row);
      if (out.kind === "pending") return { pending: true, session };
      if (out.kind === "rejected") return { feedback: feedbackOf(out.judged.problem, out.judged.verdict), session };
      if (out.kind === "abandoned") return { session };
      const run = out.row.state as RunState;
      const item = out.ended ? out.c.subject.items.get(out.ended) : undefined;
      return {
        ...(answersAtOnce(run) && {
          feedback: {
            ...feedbackOf(out.answered.problem, out.answered.verdict, undefined, out.answered.skipped),
            ...(heard && { heard: heard.text }),
          },
        }),
        ...(item && { item: itemView(out.c, item, (await state(db, learnerId, out.c)).items.items[item.id]) }),
        session,
      };
    },

    async getByHeart(req, ctx) {
      const { db, c, learnerId } = await current(ctx, req.courseId, req.learnerId);
      const now = deps.now();
      const { state: s, items: recall } = await state(db, learnerId, c);
      const task = (await activeSession(db, learnerId, c.id))?.state as RunState | undefined;
      const summary = c.ctx.items && (await byHeartNow(db, learnerId, c, s, recall, now, task));
      if (!summary || !c.ctx.items) throw new ConnectError("the subject has nothing kept by heart", Code.FailedPrecondition);
      const items = c.ctx.items.order.flatMap((i) => {
        const def = c.subject.items.get(i.id);
        return def && openFaces(s, i).length > 0 ? [itemEntry(c, def, recall.items[i.id], now)] : [];
      });
      return { summary, items };
    },

    async getItem(req, ctx) {
      const { db, c, learnerId } = await current(ctx, req.courseId, req.learnerId);
      const { state: s, items: recall } = await state(db, learnerId, c);
      const item = c.ctx.items?.byId.get(req.itemId);
      const def = c.subject.items.get(req.itemId);
      // An item not yet taught is not shown: By Heart keeps what was learned, and teaches nothing.
      if (!item || !def || openFaces(s, item).length === 0) throw new ConnectError("no such item", Code.NotFound);
      return { item: itemView(c, def, recall.items[item.id]) };
    },

    async startByHeart(req, ctx) {
      const { db, c, learnerId } = await current(ctx, req.courseId);
      const now = deps.now();
      const { age } = await requireStudy(db, learnerId, now);
      const timeLimit = age.dailyMinutes;
      const row = await db.transaction(async (tx) => {
        const kept = await keeping(tx, learnerId, c, now);
        if (kept) return kept;
        if (timeLimit !== null && (await studiedToday(tx, learnerId, now, req.timeZone)) >= timeLimit * 60_000)
          throw new ConnectError("today's study time is used up", Code.ResourceExhausted);
        const { state: s, items: recall } = await state(tx, learnerId, c, true);
        // It runs beside the task in progress, without the items of the task's topics.
        const task = (await activeSession(tx, learnerId, c.id))?.state as RunState | undefined;
        const chosen = req.itemIds.length > 0 ? new Set(req.itemIds) : undefined;
        const run = startRecall(c, s, recall, now, { busy: runTopics(task), ...(chosen && { chosen: (i) => chosen.has(i.id) }) });
        if (!run) throw new ConnectError("nothing is to be asked now", Code.FailedPrecondition);
        return createSession(tx, { learnerId, subjectId: c.subject.def.id, courseId: c.id, kind: "recall", state: run, at: new Date(now) });
      });
      return { session: await view(db, learnerId, row) };
    },

    async listByHeartSessions(req, ctx) {
      const { db, c, learnerId } = await current(ctx, req.courseId, req.learnerId);
      const rows = await recallSessions(db, learnerId, c.subject.def.id, historyLength);
      const sessions = await Promise.all(
        rows.map(async (row) => {
          const run = row.state as RunState;
          if (run.kind !== "recall") return [];
          const at = await course(row.courseId).catch(() => undefined);
          return [
            {
              id: row.id,
              completedAt: BigInt(row.completedAt?.getTime() ?? row.updatedAt.getTime()),
              right: run.results.filter((r) => r.grade > 1).length,
              graded: run.results.length,
              reviews: at ? recallReviews(at, run) : [],
            },
          ];
        }),
      );
      return { sessions: sessions.flat() };
    },

    async saveDraft(req, ctx) {
      const { db, userId } = auth(ctx);
      const learnerId = await learnerFor(db, userId);
      const now = deps.now();
      await requireStudy(db, learnerId, now);
      if (req.text.length > MAX_WRITING_CHARS) throw new ConnectError("the draft is too long", Code.InvalidArgument);
      await db.transaction(async (tx) => {
        const row = await getSession(tx, learnerId, req.sessionId, true);
        if (!row) throw new ConnectError("no such session", Code.NotFound);
        const run = row.state as RunState;
        if (row.status !== "active" || !essayRun(run) || run.pending || run.result || !row.topicId)
          throw new ConnectError("only an essay being written keeps a draft", Code.FailedPrecondition);
        const key = { learnerId, courseId: row.courseId, topicId: row.topicId };
        if (req.text.trim()) await saveDraft(tx, key, req.text, new Date(now));
        else await deleteDraft(tx, key);
        // Setting the essay aside ends the session with no event; its lesson is offered first until it is handed in.
        if (req.setAside) await updateSession(tx, row.id, run, "abandoned", new Date(now));
      });
      return {};
    },

    async openReference(req, ctx) {
      const { db, userId } = auth(ctx);
      const learnerId = await learnerFor(db, userId);
      const now = deps.now();
      await requireStudy(db, learnerId, now);
      const row = await db.transaction(async (tx) => {
        const row = await getSession(tx, learnerId, req.sessionId, true);
        if (!row) throw new ConnectError("no such session", Code.NotFound);
        const run = row.state as RunState;
        if (row.status !== "active" || !run.current) throw new ConnectError("the session is over", Code.FailedPrecondition);
        if (req.index !== questionIndex(run)) throw new ConnectError("that question was already answered", Code.FailedPrecondition);
        if (run.kind !== "review") throw new ConnectError("only a review shows the reference", Code.FailedPrecondition);
        if (run.referenced) return row;
        const next = { ...run, referenced: true } as RunState;
        await updateSession(tx, row.id, next, "active", new Date(now));
        return { ...row, state: next };
      });
      return { session: await view(db, learnerId, row) };
    },

    async openQuestion(req, ctx) {
      const { db, userId } = auth(ctx);
      const learnerId = await learnerFor(db, userId);
      const now = deps.now();
      await requireStudy(db, learnerId, now);
      const row = await db.transaction(async (tx) => {
        const row = await getSession(tx, learnerId, req.sessionId, true);
        if (!row) throw new ConnectError("no such session", Code.NotFound);
        const run = row.state as RunState;
        if (row.status !== "active" || !run.current) throw new ConnectError("the session is over", Code.FailedPrecondition);
        if (run.kind !== "quiz") throw new ConnectError("only a quiz opens its questions in any order", Code.FailedPrecondition);
        if (run.pending) throw new ConnectError("the answer is still being judged", Code.FailedPrecondition);
        if (req.index < 0 || req.index >= run.topics.length) throw new ConnectError("the quiz has no such question", Code.InvalidArgument);
        const c = await course(row.courseId);
        // A quiz whose time is up is handed in as it stands.
        if (quizTimeUp(run, now)) return handIn(tx, learnerId, c, row, run, now);
        const next = openQuizQuestion(c, run, req.index, now, rng());
        await updateSession(tx, row.id, next, "active", new Date(now));
        return { ...row, state: next };
      });
      return { session: await view(db, learnerId, row) };
    },

    async finishQuiz(req, ctx) {
      const { db, userId } = auth(ctx);
      const learnerId = await learnerFor(db, userId);
      const now = deps.now();
      await requireStudy(db, learnerId, now);
      const row = await db.transaction(async (tx) => {
        const row = await getSession(tx, learnerId, req.sessionId, true);
        if (!row) throw new ConnectError("no such session", Code.NotFound);
        const run = row.state as RunState;
        if (row.status !== "active" || !run.current) throw new ConnectError("the session is over", Code.FailedPrecondition);
        if (run.kind !== "quiz") throw new ConnectError("only a quiz is handed in", Code.FailedPrecondition);
        if (run.pending && !quizTimeUp(run, now)) throw new ConnectError("the answer is still being judged", Code.FailedPrecondition);
        return handIn(tx, learnerId, await course(row.courseId), row, run, now);
      });
      return { session: await view(db, learnerId, row) };
    },

    async setSpeaking(req, ctx) {
      const { db, userId } = auth(ctx);
      const learnerId = await learnerFor(db, userId);
      const now = deps.now();
      await requireStudy(db, learnerId, now);
      await setSpeaking(db, learnerId, req.on ? null : speakingUntil(req.todayOnly, now, req.timeZone || "UTC"));
      if (req.on) return {};
      // A session waiting on a spoken question is left with nothing counted, so that study goes on without speaking.
      for (const e of await currentCourses(db, learnerId)) {
        const row = await activeSession(db, learnerId, e.courseId);
        const c = row && (await registry.course(row.courseId));
        const ref = (row?.state as RunState | undefined)?.current;
        if (row && c && ref && c.subject.topics.get(ref.topic)?.spoken)
          await updateSession(db, row.id, row.state, "abandoned", new Date(now));
      }
      return {};
    },

    async getJudgment(req, ctx) {
      const { db, userId } = auth(ctx);
      const learnerId = await learnerFor(db, userId);
      const now = deps.now();
      await requireStudy(db, learnerId, now);
      const found = await getSession(db, learnerId, req.sessionId);
      if (!found) throw new ConnectError("no such session", Code.NotFound);
      if (found.status === "submitted") {
        // A learner still on the page of a submitted essay sees its verdict as soon as it comes.
        const after = await judgeEssay(db, await course(found.courseId), found, deps.judging, now, deps.seed());
        return { pending: !after, session: await view(db, learnerId, after ?? found) };
      }
      let j = await latestJudgment(db, found.id, req.index);
      if (!j) throw new ConnectError("no judgment for that question", Code.NotFound);
      const c = await course(found.courseId);
      if (j.status === "pending" && deps.judging && j.nextAt.getTime() <= now) {
        await runJudgment(db, c, j.id, deps.judging, now);
        j = (await latestJudgment(db, found.id, req.index))!;
      }
      if (j.status !== "done") return { pending: true, session: await view(db, learnerId, found) };
      const done = j;
      const [problem] = await c.source.problems([{ topic: done.topicId, kp: done.kp, seed: done.seed }]);
      const verdict = viewJudgment(done);
      const row = await db.transaction(async (tx) => {
        const r = (await getSession(tx, learnerId, req.sessionId, true))!;
        const run = r.state as RunState;
        if (r.status !== "active" || run.pending?.judgment !== done.id) return r;
        if (verdict.revise) {
          const next: Record<string, unknown> = { ...run, attempt: (run.attempt ?? 0) + 1, servedAt: now };
          delete next.pending;
          await updateSession(tx, r.id, next as unknown as RunState, "active", new Date(now));
          return { ...r, state: next };
        }
        const { state: before } = await state(tx, learnerId, c, true);
        const given = { problem: problem!, verdict: { correct: verdict.passed }, score: done.score ?? 0 };
        const answered = await answerRun(c, run, before, done.response, false, now, rng(), given);
        return settle(tx, learnerId, c, r, answered, now);
      });
      return {
        ...(answersAtOnce(row.state as RunState) && { feedback: feedbackOf(problem!, { correct: verdict.passed }, verdict) }),
        session: await view(db, learnerId, row),
      };
    },
  };
}
