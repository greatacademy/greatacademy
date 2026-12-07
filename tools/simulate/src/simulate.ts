import { type CompiledSubject, createRng, type Rng } from "@ga/content";
import {
  answerDiagnostic,
  answerLesson,
  applyEvent,
  applyRecallEvent,
  byHeartPlan,
  byHeartReviews,
  chanceNow,
  courseScope,
  DAY,
  defaultParams,
  diagnosticCandidates,
  diagnosticStart,
  type EngineEvent,
  engineGraph,
  engineItems,
  finishDiagnostic,
  initialRecall,
  initialState,
  type LearnerState,
  lessonKind,
  memory,
  newTopicState,
  nextDiagnosticTopic,
  nextTasks,
  openFaces,
  type Params,
  type Planner,
  quizPlan,
  type RecallResult,
  type RecallState,
  recallSummary,
  retakeEvent,
  reviewOutcome,
  startLesson,
  supplementalCandidates,
} from "@ga/engine";

/** ITEMS_PER_MINUTE is how many items a By Heart session asks in a minute, the time it takes from the day. */
const ITEMS_PER_MINUTE = 4;

/** Student describes a simulated learner. */
export interface Student {
  /** ability is the probability of answering a freshly learned question correctly. */
  readonly ability: number;
  /** xpPerDay is the XP the student earns each study day before stopping. */
  readonly xpPerDay: number;
  /** knows are topics the student knows before starting; the diagnostic should find them. */
  readonly knows?: readonly string[];
  /** learned are topics the student learned in lessons of earlier courses, a week before starting; they also know them. */
  readonly learned?: readonly string[];
  /**
   * weak gives the student steps they are weak at whatever their prerequisites, as writing a character from memory: a
   * share of the knowledge points, the same ones on every attempt, answered at this lower ability, which each failed
   * lesson on the step raises by gain.
   */
  readonly weak?: { readonly share: number; readonly ability: number; readonly gain: number };
  /** diagnostic is the chance of a right answer on a diagnostic question known and not known; 0.95 and 0.05 when absent. */
  readonly diagnostic?: { readonly known: number; readonly unknown: number };
  /** retakeOn is the study day, from 0, on which the supervisor has the course's diagnostic taken again. */
  readonly retakeOn?: number;
  /** absent is a stretch of days without study: from the study day `from`, for `days` days. */
  readonly absent?: { readonly from: number; readonly days: number };
  /** byHeart is how many By Heart sessions the student does each study day, before the tasks; none when absent. */
  readonly byHeart?: number;
}

/** ByHeart counts a student's By Heart sessions and what a learner should never meet in them (docs/by-heart.md §9). */
export interface ByHeart {
  readonly sessions: number;
  /** graded counts the items graded; kept, the items ever asked; held, those stable enough to be given whole. */
  readonly graded: number;
  /** reviews counts the reviews of topics the sessions made; the path's own are the report's. */
  readonly reviews: number;
  readonly kept: number;
  readonly held: number;
  /** mostDue is the most items due at the start of a study day. */
  readonly mostDue: number;
  /** untaught counts items asked whose topics were not learned; twice, items graded again within the gap; beyond, the days whose due items exceeded what the day's sessions hold. Each is 0 for an engine that never does it. */
  readonly untaught: number;
  readonly twice: number;
  readonly beyond: number;
}

/**
 * Experience counts what a learner should never meet (docs/engine-field-notes.md §1), each 0 for an engine that never
 * does it.
 */
export interface Experience {
  /**
   * retaughtHeld counts lessons on a topic already learned whose latest evidence was in its favor: its lesson passed
   * with every answer right, a review of it passed, or a quiz answer on it right.
   */
  readonly retaughtHeld: number;
  /**
   * unfoundedFoundationLessons counts lessons, after a diagnostic, on foundations that no answer of it spoke against:
   * neither answered wrongly nor depending on a topic that was.
   */
  readonly unfoundedFoundationLessons: number;
  /** sameLessonInADay is the most attempts at one lesson within one day. */
  readonly sameLessonInADay: number;
  /** failuresAtOneStep is the most failures in a row of one lesson at the same knowledge point. */
  readonly failuresAtOneStep: number;
  /** reviewsInARow is the most reviews taken in a row with no lesson between, while a lesson could be learned. */
  readonly reviewsInARow: number;
}

/** Report summarizes a simulation. */
export interface Report {
  readonly days: number;
  readonly finished: boolean;
  readonly lessons: number;
  readonly failedLessons: number;
  readonly reviews: number;
  readonly quizzes: number;
  /** passages counts the passages read; readingXp is the XP they earned. */
  readonly passages: number;
  readonly readingXp: number;
  readonly taughtTopics: number;
  readonly reviewsPerTopic: number;
  readonly xp: number;
  /** foundationLessons counts the lessons on foundations before the first lesson on a topic of the course. */
  readonly foundationLessons: number;
  /** firstQuizPlaced counts the topics of the first quiz that a diagnostic placed. */
  readonly firstQuizPlaced: number;
  readonly experience: Experience;
  /** byHeart is absent for a student who does no By Heart sessions. */
  readonly byHeart?: ByHeart;
}

/**
 * simulate runs a student through a course one study day at a time, always
 * taking the first offered task, until every course topic is learned or
 * maxDays pass. The chance of a correct answer is ability, reduced as the
 * engine's memory estimate decays: ability · (0.6 + 0.4 · memory). A student may also be weak at some steps, careless in
 * the diagnostic, absent for a while, or have the diagnostic taken again (Student), and the report counts what a
 * learner should never meet (Experience).
 */
export function simulate(
  subject: CompiledSubject,
  courseId: string,
  student: Student,
  seed: number,
  maxDays = 365,
  params: Params = defaultParams,
): Report {
  const graph = engineGraph(subject.graph);
  const course = subject.courses.get(courseId);
  if (!course) throw new Error(`unknown course ${courseId}`);
  const pl: Planner = { params, graph, scope: courseScope(graph, course) };
  const items = engineItems(subject);
  const ctx = { params, graph, items };
  const rc = { params, items };
  let recall: RecallState = initialRecall;
  const kept = { sessions: 0, graded: 0, reviews: 0, mostDue: 0, untaught: 0, twice: 0, beyond: 0 };
  const rng: Rng = createRng(seed);
  const knows = new Set([...(student.knows ?? []), ...(student.learned ?? [])]);
  const start = Date.UTC(2026, 0, 5, 16);
  let state: LearnerState = {
    ...initialState,
    topics: Object.fromEntries((student.learned ?? []).map((t) => [t, newTopicState(start - 7 * DAY, 2, 1, false)])),
  };
  let lessons = 0;
  let failedLessons = 0;
  let reviews = 0;
  let foundationLessons = 0;
  let courseLessons = 0;
  let firstQuizPlaced: number | undefined;
  // What the learner met: the latest evidence on each topic, the topics the last diagnostic spoke against, the attempts
  // at each lesson today, and the run of failures at one step.
  const favor = new Map<string, boolean>();
  let against: Set<string> | undefined;
  let today = new Map<string, number>();
  const failing = new Map<string, { kp: number; n: number }>();
  const met = { retaughtHeld: 0, unfoundedFoundationLessons: 0, sameLessonInADay: 0, failuresAtOneStep: 0, reviewsInARow: 0 };
  let reviewRun = 0;
  const practice = new Map<string, number>();
  const stepAbility = (topic: string, kp: number) => {
    const w = student.weak;
    if (!w || createRng(`weak:${seed}:${topic}:${kp}`).next() >= w.share) return student.ability;
    return Math.min(student.ability, w.ability + w.gain * (practice.get(`${topic}:${kp}`) ?? 0));
  };
  const diagnostic = student.diagnostic ?? { known: 0.95, unknown: 0.05 };
  const record = (e: EngineEvent) => {
    recall = applyRecallEvent(ctx, recall, e);
    state = applyEvent(ctx, state, e);
  };
  /**
   * byHeart runs one By Heart session: an item asked before is recalled with the chance its memory gives, scaled by
   * ability, and a new one as a lesson's question is answered; the topics its answers covered well enough are reviewed.
   * It returns the minutes it took beyond the XP its reviews earned.
   */
  const byHeart = (now: number): number => {
    const plan = byHeartPlan(pl, items, state, recall, now);
    if (plan.length === 0) return 0;
    const results: RecallResult[] = plan.map((a) => {
      const item = items.byId.get(a.item)!;
      if (openFaces(state, item).length === 0) kept.untaught++;
      const m = recall.items[a.item];
      if (m && now - m.last < params.recallMinGapHours * (DAY / 24)) kept.twice++;
      // An item asked before is recalled as its memory says, a weaker student forgetting a little more; a new one, as a lesson's question.
      const right = rng.bool(m ? chanceNow(params, m, now) ** (1 / student.ability) : student.ability);
      return { item: a.item, face: a.face, grade: right ? 3 : 1 };
    });
    const before = state.xp;
    // As the API's runner does: the reviews follow the session's event, judged on the state before it.
    const made = byHeartReviews(pl, items, state, { at: now, results });
    record({ type: "recall", at: now, results });
    for (const r of made) record(r);
    kept.sessions++;
    kept.graded += results.length;
    kept.reviews += made.length;
    return plan.length / ITEMS_PER_MINUTE - (state.xp - before);
  };
  const chance = (topic: string, now: number) => {
    const s = state.topics[topic];
    return student.ability * (s ? 0.6 + 0.4 * memory(params, s, now) : knows.has(topic) ? 1 : 0.15);
  };

  let away = 0;
  for (let day = 0; day < maxDays; day++) {
    if (student.absent && day === student.absent.from) away = student.absent.days;
    let now = start + (day + away) * DAY;
    today = new Map();
    if (day === student.retakeOn) record(retakeEvent(pl, state, now));
    let xpGoal = state.xp + student.xpPerDay;
    if (student.byHeart) {
      const due = recallSummary(rc, state, recall, now).due;
      kept.mostDue = Math.max(kept.mostDue, due);
      if (due > student.byHeart * params.recallSessionItems) kept.beyond++;
      // A session takes its minutes from the day whether or not it earns XP.
      for (let i = 0; i < student.byHeart; i++) xpGoal -= byHeart(now + i * 60_000);
    }
    let guard = 0;
    while (state.xp < xpGoal && guard++ < 50) {
      const task = nextTasks(pl, state, now)[0];
      if (!task) break;
      if (task.kind === "diagnostic") {
        // As the API's runner does: a supplemental diagnostic asks only about the gaps, and the event lists what was asked about.
        const supplemental = task.supplemental === true;
        let d = diagnosticStart(pl, state, supplemental ? supplementalCandidates(pl, state) : diagnosticCandidates(pl, state));
        for (let t = nextDiagnosticTopic(graph, d); t; t = nextDiagnosticTopic(graph, d))
          d = answerDiagnostic(graph, d, t, rng.bool(knows.has(t) || state.topics[t]?.learned ? diagnostic.known : diagnostic.unknown));
        const placement = finishDiagnostic(pl, d);
        against = new Set([
          ...(supplemental ? (against ?? []) : []),
          ...placement.missed.flatMap((t) => [t, ...(graph.descendants.get(t) ?? [])]),
        ]);
        record({ type: "placed", at: now, course: courseId, ...placement, ...(supplemental && { supplemental }), checked: d.candidates });
      } else if (task.kind === "lesson") {
        const kpCount = graph.graph.topics.get(task.topic)!.knowledgePoints.length;
        const again = state.topics[task.topic]?.learned === true;
        if (again && favor.get(task.topic) === true) met.retaughtHeld++;
        if (against && !again && !pl.scope.inCourse.has(task.topic) && !against.has(task.topic) && !failing.has(task.topic))
          met.unfoundedFoundationLessons++;
        const attempts = (today.get(task.topic) ?? 0) + 1;
        today.set(task.topic, attempts);
        met.sameLessonInADay = Math.max(met.sameLessonInADay, attempts);
        reviewRun = 0;
        let l = startLesson(task.topic, kpCount, lessonKind(graph.graph.topics.get(task.topic)));
        let kp = 0;
        while (!l.outcome) {
          kp = l.kp;
          l = answerLesson(params, l, rng.bool(stepAbility(task.topic, kp)));
        }
        lessons++;
        if (pl.scope.inCourse.has(task.topic)) courseLessons++;
        else if (courseLessons === 0) foundationLessons++;
        const passed = l.outcome === "passed";
        if (!passed) failedLessons++;
        if (passed) {
          failing.delete(task.topic);
          favor.set(task.topic, l.correct === l.asked);
        } else {
          const run = failing.get(task.topic);
          const n = run?.kp === kp ? run.n + 1 : 1;
          failing.set(task.topic, { kp, n });
          met.failuresAtOneStep = Math.max(met.failuresAtOneStep, n);
          practice.set(`${task.topic}:${kp}`, (practice.get(`${task.topic}:${kp}`) ?? 0) + 1);
          if (again) favor.set(task.topic, false);
        }
        record({ type: "lesson", at: now, topic: task.topic, passed, asked: l.asked, correct: l.correct, ...(!passed && { kp }) });
      } else if (task.kind === "review") {
        let correct = 0;
        let total = 0;
        let outcome: "passed" | "failed" | undefined;
        while (!outcome) {
          if (rng.bool(chance(task.topic, now))) correct++;
          total++;
          outcome = reviewOutcome(params, correct, total);
        }
        reviews++;
        favor.set(task.topic, outcome === "passed");
        if (nextTasks(pl, state, now).some((x) => x.kind === "lesson")) met.reviewsInARow = Math.max(met.reviewsInARow, ++reviewRun);
        record({ type: "review", at: now, topic: task.topic, correct, total, passed: outcome === "passed" });
      } else if (task.kind === "reading") {
        // Reading comprehension follows ability; the student has met the words, so memory does not lower it.
        const total = graph.graph.passages.get(task.passage)!.questions;
        const correct = Array.from({ length: total }, () => rng.bool(student.ability)).filter(Boolean).length;
        record({ type: "reading", at: now, passage: task.passage, correct, total });
      } else {
        const topics = quizPlan(pl, state, rng);
        firstQuizPlaced ??= topics.filter((t) => state.topics[t]?.placed).length;
        const results = topics.map((topic) => ({ topic, correct: rng.bool(chance(topic, now)) }));
        for (const r of results) favor.set(r.topic, r.correct);
        record({ type: "quiz", at: now, results });
      }
      now += 20 * 60_000;
    }
    const learned = [...pl.scope.inCourse].every((t) => state.topics[t]?.learned);
    if (learned) return report(day + 1, true);
  }
  return report(maxDays, false);

  function report(days: number, finished: boolean): Report {
    const taught = Object.values(state.topics).filter((s) => s.learned && !s.placed).length;
    return {
      days,
      finished,
      lessons,
      failedLessons,
      reviews,
      quizzes: state.quizzes,
      passages: state.read?.length ?? 0,
      readingXp: state.readingXp ?? 0,
      taughtTopics: taught,
      reviewsPerTopic: taught === 0 ? 0 : reviews / taught,
      xp: state.xp,
      foundationLessons,
      firstQuizPlaced: firstQuizPlaced ?? 0,
      experience: { ...met },
      ...(student.byHeart && {
        byHeart: {
          ...kept,
          kept: Object.keys(recall.items).length,
          held: Object.values(recall.items).filter((m) => m.stability >= params.recallProduceDays).length,
        },
      }),
    };
  }
}
