import { applyRepetition, credited } from "./fire.ts";
import { type EngineGraph, remedialSet } from "./graph.ts";
import { kpPassOf, lessonSpeed } from "./lesson.ts";
import type { Params } from "./params.ts";
import { applyRecall, type EngineItems, type RecallResult, type RecallState } from "./recall.ts";
import { creditedCorrect, reviewPassed, reviewResult } from "./review.ts";
import { clampSpeed, heldSince, type LearnerState, newTopicState, type TopicState } from "./state.ts";
import { conversationDone, eventXp, nextBlowOffs, readingPassed } from "./xp.ts";

/** TaskEvent is a completed task, as recorded in the event log. */
export type TaskEvent =
  /** placed ends the diagnostic of a course; skipping it places nothing. */
  | {
      readonly type: "placed";
      readonly at: number;
      readonly course: string;
      readonly known: readonly string[];
      readonly tested: readonly string[];
      /** missed are the topics answered wrongly; absent when none were. */
      readonly missed?: readonly string[];
      /** supplemental marks a supplemental diagnostic (supplementalCandidates). */
      readonly supplemental?: boolean;
      /** checked lists the topics the diagnostic was about, placed or not, which no supplemental diagnostic asks again. */
      readonly checked?: readonly string[];
      /** conditional are the known topics placed only conditionally: taught again at their first failed review. */
      readonly conditional?: readonly string[];
    }
  /** lesson ends a lesson, passed or failed. */
  | {
      readonly type: "lesson";
      readonly at: number;
      readonly topic: string;
      readonly passed: boolean;
      readonly asked: number;
      readonly correct: number;
      /** kp is the knowledge point a failed lesson stopped at; absent in lessons failed before it was recorded. */
      readonly kp?: number;
      /** blownOff marks a task rushed through rather than attempted; see isBlownOff. */
      readonly blownOff?: boolean;
    }
  /** review ends an explicit review. */
  | {
      readonly type: "review";
      readonly at: number;
      readonly topic: string;
      readonly correct: number;
      readonly total: number;
      /** passed tells whether the review passed; see reviewOutcome and reviewPassed. */
      readonly passed?: boolean;
      /** referenced counts the correct answers given after looking at the reference; each earns referenceCredit of a correct answer's credit. */
      readonly referenced?: number;
      /** blownOff marks a task rushed through rather than attempted; see isBlownOff. */
      readonly blownOff?: boolean;
      /** byHeart marks a review a By Heart session made of a topic due for review, at its end (byHeartReviews). */
      readonly byHeart?: boolean;
    }
  /** reading ends a passage: how many of its comprehension questions were answered correctly. */
  | {
      readonly type: "reading";
      readonly at: number;
      readonly passage: string;
      readonly correct: number;
      readonly total: number;
      /** blownOff marks a task rushed through rather than attempted; see isReadingBlownOff. */
      readonly blownOff?: boolean;
    }
  /** quiz ends a quiz: one result per question, by topic. */
  | {
      readonly type: "quiz";
      readonly at: number;
      /** results are the answers by topic; late marks a question answered or left unanswered after the time limit, counted wrong. */
      readonly results: readonly { readonly topic: string; readonly correct: boolean; readonly late?: boolean }[];
      /** retake marks the last quiz taken again after its follow-up reviews. */
      readonly retake?: boolean;
      /** blownOff marks a task rushed through rather than attempted; see isBlownOff. */
      readonly blownOff?: boolean;
    }
  /**
   * conversation ends a spoken conversation once it is judged: how many of its criteria were met. Its full XP is the
   * minutes it was planned to last, recorded with it, since the engine's graph does not hold conversations.
   */
  | {
      readonly type: "conversation";
      readonly at: number;
      readonly conversation: string;
      readonly minutes: number;
      readonly met: number;
      readonly criteria: number;
      /** blownOff marks a conversation in which the learner said nothing. */
      readonly blownOff?: boolean;
    }
  /** recall ends a By Heart session: each item's first answer, by the face asked and the grade read from it (recall.ts). */
  | {
      readonly type: "recall";
      readonly at: number;
      readonly results: readonly RecallResult[];
      /** blownOff marks a session rushed through rather than attempted; see isBlownOff. */
      readonly blownOff?: boolean;
    };

/**
 * StartOverEvent is a decision to start part of a subject over, made by whoever decides for the learner. Both keep the
 * XP earned, the quizzes taken and the passages read: they change what the engine believes is known, not the record.
 */
export type StartOverEvent =
  /**
   * retake forgets the topics of a course's scope that its own diagnostic placed, so the diagnostic is offered again;
   * topics taught in lessons, or placed by another course's diagnostic, stay. See retakeEvent.
   */
  | { readonly type: "retake"; readonly at: number; readonly course: string; readonly forgotten: readonly string[] }
  /** reset forgets every topic of the subject and every diagnostic, as if the learner had just started. */
  | { readonly type: "reset"; readonly at: number };

/** SkipEvent is the learner's choice to skip an optional task: a conversation, which is then not offered again. */
export type SkipEvent = { readonly type: "skip"; readonly at: number; readonly conversation: string };

/**
 * EngineEvent is an entry of the event log: a completed task, a skipped one or a decision to start over. Learner state
 * is the fold of applyEvent over these events, so changing a parameter of the engine only requires a replay.
 */
export type EngineEvent = TaskEvent | StartOverEvent | SkipEvent;

/** EngineContext is what applying events needs besides the state. */
export interface EngineContext {
  readonly params: Params;
  readonly graph: EngineGraph;
  /** items are the subject's items kept by heart; absent for a subject without any. */
  readonly items?: EngineItems;
}

/**
 * applyRecallEvent folds one event into the item state: a `recall` event grades its items, and every other event
 * leaves them as they are. Starting a subject over keeps the memory of its items; they are asked again once their
 * topics are learned again.
 */
export function applyRecallEvent(ctx: EngineContext, recall: RecallState, e: EngineEvent): RecallState {
  return e.type === "recall" ? applyRecall(ctx.params, recall, e.at, e.results) : recall;
}

/** replayRecall folds a whole event log into the item state. */
export function replayRecall(ctx: EngineContext, events: readonly EngineEvent[], initial: RecallState): RecallState {
  return events.reduce((s, e) => applyRecallEvent(ctx, s, e), initial);
}

function setTopic(state: LearnerState, id: string, s: TopicState): LearnerState {
  return { ...state, topics: { ...state.topics, [id]: s } };
}

/** applyEvent folds one event into the learner state. */
export function applyEvent(ctx: EngineContext, state: LearnerState, e: EngineEvent): LearnerState {
  if (e.type === "retake" || e.type === "reset") return startOver(state, e);
  if (e.type === "skip")
    return state.skipped?.includes(e.conversation) ? state : { ...state, skipped: [...(state.skipped ?? []), e.conversation] };
  return { ...applyTask(ctx, state, e), blowOffs: nextBlowOffs(ctx.params, state, e) };
}

/**
 * startOver applies a retake or a reset. A retake forgets the topics its event names, those the course's own diagnostic placed; a
 * reset forgets every topic. Either way the next task of the course is its diagnostic again.
 */
function startOver(state: LearnerState, e: StartOverEvent): LearnerState {
  if (e.type === "reset") {
    const { lastQuiz: _, supplemented: __, ...rest } = state;
    return { ...rest, topics: {}, diagnosed: [], reviewsSinceLesson: 0, blowOffs: 0 };
  }
  const forgotten = new Set(e.forgotten);
  const topics = Object.fromEntries(Object.entries(state.topics).filter(([id]) => !forgotten.has(id)));
  return { ...state, topics, diagnosed: state.diagnosed.filter((c) => c !== e.course) };
}

/**
 * placementDepth gives each topic a placement places firmly its depth among them, by teaching order: 0 for the latest, 1
 * for the earliest. A topic far below the newest placed ones was answered for, or inferred from, every topic above it.
 */
function placementDepth(g: EngineGraph, topics: readonly string[]): Map<string, number> {
  const rank = new Map(g.graph.order.map((t, i) => [t, i]));
  const sorted = [...new Set(topics)].sort((a, b) => rank.get(b)! - rank.get(a)!);
  return new Map(sorted.map((t, i) => [t, sorted.length > 1 ? i / (sorted.length - 1) : 0]));
}

/**
 * placedRepNum is the repetition number of a topic placed at a depth: its first interval lies evenly between those of
 * placedRepNum and placedDeepRepNum, so the reviews of a placement are spread over days rather than due on one.
 */
function placedRepNum(p: Params, depth: number): number {
  const days = (r: number) => p.baseIntervalDays * p.intervalGrowth ** r;
  const interval = days(p.placedRepNum) + depth * (days(p.placedDeepRepNum) - days(p.placedRepNum));
  return Math.log(interval / p.baseIntervalDays) / Math.log(p.intervalGrowth);
}

function applyTask(ctx: EngineContext, state: LearnerState, e: TaskEvent): LearnerState {
  const { params: p, graph: g } = ctx;
  const xp = state.xp + eventXp(ctx, state, e);
  switch (e.type) {
    case "placed": {
      const tested = new Set(e.tested);
      const diagnosed = state.diagnosed.includes(e.course) ? state.diagnosed : [...state.diagnosed, e.course];
      const supplemented = e.checked ? [...new Set([...(state.supplemented ?? []), ...e.checked])] : state.supplemented;
      let next: LearnerState = { ...state, diagnosed, ...(supplemented && { supplemented }) };
      const conditional = new Set(e.conditional ?? []);
      const depth = placementDepth(
        g,
        e.known.filter((t) => !state.topics[t]?.learned && g.graph.topics.has(t) && !conditional.has(t)),
      );
      for (const t of e.known) {
        if (next.topics[t]?.learned || !g.graph.topics.has(t)) continue;
        const repNum = placedRepNum(p, depth.get(t) ?? 0) + (tested.has(t) ? 0.5 : 0);
        const s = { ...newTopicState(e.at, repNum, 1, true), placedIn: e.course };
        next = setTopic(next, t, conditional.has(t) ? { ...s, conditional: true } : s);
      }
      return next;
    }
    case "lesson": {
      const topic = g.graph.topics.get(e.topic);
      const prev = state.topics[e.topic];
      if (!topic) return state;
      if (!e.passed) {
        const failed: TopicState = prev ?? { learned: false, repNum: 0, last: e.at, speed: 1, explicitReviews: 0 };
        if (failed.learned) {
          // A topic taught again and failed stays learned: the failure is a failed repetition, and it is not taught a
          // third time, so that the lesson waiting for it is tried again rather than the learner held here.
          const after = applyRepetition(p, g, state, e.topic, 0, e.at);
          const { reteach: _, remedialMisses: __, ...kept } = after.topics[e.topic]!;
          return { ...setTopic(after, e.topic, kept), xp, reviewsSinceLesson: 0 };
        }
        const again = e.kp !== undefined && failed.failedKp === e.kp;
        const failures = again ? (failed.failures ?? 1) + 1 : 1;
        const failingSince = again ? (failed.failingSince ?? failed.failedAt ?? e.at) : e.at;
        const at = e.kp === undefined ? {} : { failedKp: e.kp, failures, failingSince };
        let next = setTopic(state, e.topic, { ...failed, failedAt: e.at, ...at });
        // Failing at the same knowledge point again shows that its key prerequisites may not be held: those not passed in
        // a review since the run of failures began are taught again, once; later failures there go back to remedial
        // reviews. One passed meanwhile is held, and the gap is in the knowledge point itself, which setting aside meets.
        if (failures === p.reteachAfterFailures) {
          const unheld = remedialSet(g, e.topic, e.kp).filter((k) => !heldSince(next.topics[k], failingSince));
          next = reteach(next, unheld);
        }
        return { ...next, xp, reviewsSinceLesson: 0 };
      }
      if (prev?.learned) {
        const after = applyRepetition(p, g, state, e.topic, 1, e.at);
        const { reteach: _, failedAt: __, remedialMisses: ___, failingSince: ____, ...taught } = after.topics[e.topic]!;
        return { ...setTopic(after, e.topic, taught), xp, reviewsSinceLesson: 0 };
      }
      // One essay says nothing about how fast its writer learns.
      const speed = topic.essay ? 1 : clampSpeed(p, lessonSpeed(p, topic.knowledgePoints.length, e.asked, kpPassOf(p, topic)));
      const learned = setTopic(state, e.topic, newTopicState(e.at, 0, speed, false));
      // A lesson is also a full repetition of the topics it encompasses. The new topic itself starts at repNum 0.
      const after = applyRepetition(p, g, learned, e.topic, 1, e.at);
      return { ...setTopic(after, e.topic, learned.topics[e.topic]!), xp, reviewsSinceLesson: 0 };
    }
    case "review": {
      const prev = state.topics[e.topic];
      if (!prev?.learned) return state;
      const result = reviewResult({ ...e, correct: creditedCorrect(p, e) });
      const after = applyRepetition(p, g, state, e.topic, result, e.at);
      const s = after.topics[e.topic]!;
      const speed = clampSpeed(p, 0.8 * s.speed + 0.2 * (0.5 + e.correct / e.total));
      const reviewsSinceLesson = state.reviewsSinceLesson + 1;
      const passedAt = reviewPassed(e) ? { passedAt: e.at } : {};
      let reviewed: LearnerState = {
        ...setTopic(after, e.topic, { ...s, speed, explicitReviews: s.explicitReviews + 1, ...passedAt }),
        xp,
        reviewsSinceLesson,
      };
      // Remedial reviews of a key prerequisite a failed lesson waits for that fail twice in a row show it is not held:
      // it is taught again.
      if (remedialFor(g, state, e.topic)) {
        const r = reviewed.topics[e.topic]!;
        const misses = reviewPassed(e) ? 0 : (r.remedialMisses ?? 0) + 1;
        const { remedialMisses: _, ...rest } = r;
        reviewed = setTopic(reviewed, e.topic, misses > 0 ? { ...rest, remedialMisses: misses } : rest);
        if (misses >= p.reteachAfterFailures) reviewed = reteach(reviewed, [e.topic]);
      }
      // A topic placed conditionally holds once a review of it passes, and falls back to a lesson when one fails.
      if (prev.conditional) {
        const { conditional: _, ...held } = reviewed.topics[e.topic]!;
        reviewed = setTopic(reviewed, e.topic, held);
        if (!reviewPassed(e)) reviewed = reteach(reviewed, [e.topic]);
      }
      // A review of a topic missed on the last quiz is its follow-up, passed or not.
      const quiz = state.lastQuiz;
      return quiz?.followUps.includes(e.topic)
        ? { ...reviewed, lastQuiz: { ...quiz, followUps: quiz.followUps.filter((t) => t !== e.topic) } }
        : reviewed;
    }
    case "reading": {
      const read = state.read?.includes(e.passage) ? state.read : [...(state.read ?? []), e.passage];
      const readingXp = (state.readingXp ?? 0) + Math.max(0, xp - state.xp);
      const passage = g.graph.passages.get(e.passage);
      const topics: Record<string, TopicState> = { ...state.topics };
      // Understanding a passage is partial practice of what it depends on. A failed check says too little to penalize: the passage may just be hard.
      if (passage && readingPassed(e) && !e.blownOff) {
        for (const { topic, weight } of passage.topics) {
          const s = topics[topic];
          if (s?.learned && s.speed >= 1) topics[topic] = credited(p, s, p.readingCredit * weight, e.at);
        }
      }
      return { ...state, topics, xp, read, readingXp };
    }
    case "conversation": {
      // A conversation applies what the unit taught; it is no repetition of its topics, and leaves the rest of the
      // schedule as it is: the next quiz, the share of reading, the run of reviews.
      const conversationXp = Math.max(0, (state.conversationXp ?? 0) + (xp - state.xp));
      const done = conversationDone(e) && !state.talked?.includes(e.conversation);
      return { ...state, xp, conversationXp, ...(done && { talked: [...(state.talked ?? []), e.conversation] }) };
    }
    case "recall":
      // A By Heart session keeps its items, a state of their own (applyRecallEvent); it changes no topic and earns
      // nothing. The reviews it makes follow it as review events of their own (byHeartReviews).
      return state;
    case "quiz": {
      let next = state;
      for (const r of e.results) next = applyRepetition(p, g, next, r.topic, r.correct ? p.quizCredit : 0, e.at);
      // A topic answered right on a quiz is shown to be held, as by a passed review: a key prerequisite a failed lesson
      // waits for is then not taught again.
      for (const r of e.results) {
        const s = next.topics[r.topic];
        if (r.correct && s?.learned) next = setTopic(next, r.topic, { ...s, passedAt: e.at });
      }
      // A retake leaves the schedule of quizzes alone and asks for no further reviews.
      if (e.retake) return { ...next, xp, ...(state.lastQuiz && { lastQuiz: { ...state.lastQuiz, retaken: true } }) };
      const topics = e.results.map((r) => r.topic);
      const missed = e.results.filter((r) => !r.correct && next.topics[r.topic]?.learned).map((r) => r.topic);
      const correct = e.results.filter((r) => r.correct).length;
      const lastQuiz = { at: e.at, topics, correct, followUps: [...new Set(missed)] };
      return { ...next, xp, xpAtLastQuiz: xp - (state.conversationXp ?? 0), quizzes: state.quizzes + 1, lastQuiz };
    }
  }
}

/** remedialFor tells whether a review of topic k is a remedial one: k is a key prerequisite a failed lesson waits for. */
function remedialFor(g: EngineGraph, state: LearnerState, k: string): boolean {
  const p = state.topics[k];
  const last = p?.last ?? 0;
  return Object.entries(state.topics).some(
    ([t, s]) =>
      !s.learned &&
      s.failedAt !== undefined &&
      last <= s.failedAt &&
      !heldSince(p, s.failingSince ?? s.failedAt) &&
      remedialSet(g, t, s.failedKp).includes(k),
  );
}

/** reteach marks the learned topics among ids to be taught again. */
function reteach(state: LearnerState, ids: readonly string[]): LearnerState {
  let next = state;
  for (const k of ids) {
    const s = next.topics[k];
    if (s?.learned) next = setTopic(next, k, { ...s, reteach: true });
  }
  return next;
}

/** replay rebuilds the learner state from the event log. */
export function replay(ctx: EngineContext, events: readonly EngineEvent[], from: LearnerState): LearnerState {
  return events.reduce((s, e) => applyEvent(ctx, s, e), from);
}
