import type { EngineContext, EngineEvent, TaskEvent } from "./events.ts";
import type { Params } from "./params.ts";
import { creditedCorrect, reviewPassed } from "./review.ts";
import type { LearnerState } from "./state.ts";

/** reviewXp is the full XP of a review of a topic: a third of its lesson, at least 3. */
export function reviewXp(topicXp: number): number {
  return Math.max(3, Math.round(topicXp / 3));
}

/**
 * fullXp is the XP an event's task is worth when done well, before any bonus. A quiz retake is worth the share of the
 * answers the last quiz missed, since it earns only those it improves on.
 */
export function fullXp(ctx: EngineContext, state: LearnerState, e: TaskEvent): number {
  const topicXp = (id: string) => ctx.graph.graph.topics.get(id)?.xp ?? 0;
  switch (e.type) {
    case "placed":
      return 0;
    case "lesson":
      return topicXp(e.topic);
    case "review":
      return reviewXp(topicXp(e.topic));
    case "quiz": {
      const n = e.results.length;
      const before = quizBefore(state, e);
      return n === 0 ? 0 : Math.round((quizXp(ctx.params, n) * Math.max(0, n - before)) / n);
    }
    case "reading":
      return ctx.graph.graph.passages.get(e.passage)?.xp ?? 0;
    case "recall":
      // XP belongs to learning: By Heart earns only by the reviews it makes, events of their own.
      return 0;
    case "conversation":
      return e.minutes;
  }
}

/** quizXp is the full XP of a quiz of n questions: its time limit in minutes, the most focused work it can take. */
export function quizXp(p: Params, n: number): number {
  return Math.round((n * p.quizSecondsPerQuestion) / 60);
}

/** perfectBonus is the XP a task with every answer right earns on top of its full XP: a share of it, at least 1. */
export function perfectBonus(p: Params, full: number): number {
  return full > 0 ? Math.max(1, Math.round(full * p.xpPerfectBonusShare)) : 0;
}

/** quizBefore is how many answers a quiz starts from: the last quiz's correct ones for a retake, none otherwise. */
function quizBefore(state: LearnerState, e: Extract<TaskEvent, { type: "quiz" }>): number {
  return e.retake ? (state.lastQuiz?.correct ?? 0) : 0;
}

/** lessonXp is the XP of a lesson by how it went: a bonus when perfect, full when nearly so, a share when passable, a little when nearly passable. */
function lessonXp(p: Params, full: number, passed: boolean, asked: number, correct: number): number {
  const accuracy = asked === 0 ? 0 : correct / asked;
  if (passed) {
    if (accuracy === 1) return full + perfectBonus(p, full);
    return accuracy >= p.xpNearlyPerfect ? full : Math.round(full * accuracy);
  }
  return accuracy >= p.xpNearlyPassable ? Math.max(1, Math.round(full * p.xpNearlyPassableShare)) : 0;
}

/**
 * earnedXp is the XP a task done in good faith earns; it is what a blown-off task forgoes. A quiz earns its share of
 * correct answers, with no bonus for a perfect one; a retake earns the share of the answers it improved on.
 */
function earnedXp(ctx: EngineContext, state: LearnerState, e: TaskEvent): number {
  const { params: p } = ctx;
  const full = fullXp(ctx, state, e);
  switch (e.type) {
    case "placed":
      return 0;
    case "lesson":
      return lessonXp(p, full, e.passed, e.asked, e.correct);
    case "review":
      if (!reviewPassed(e)) return 0;
      // An answer looked up in the reference earns part of its XP, and the review no perfect bonus.
      return e.correct === e.total && !e.referenced ? full + perfectBonus(p, full) : Math.round((full * creditedCorrect(p, e)) / e.total);
    case "reading":
      return readingPassed(e) ? full : Math.round(full * p.readingFailedXpShare);
    case "recall":
      return 0;
    case "conversation":
      // As a lesson: full once every criterion is met, a little when at least half are, else nothing.
      if (conversationDone(e)) return full;
      return e.criteria > 0 && e.met / e.criteria >= p.xpNearlyPassable ? Math.max(1, Math.round(full * p.xpNearlyPassableShare)) : 0;
    case "quiz": {
      const n = e.results.length;
      const correct = e.results.filter((r) => r.correct).length;
      if (n === 0) return 0;
      return Math.round((quizXp(p, n) * Math.max(0, correct - quizBefore(state, e))) / n);
    }
  }
}

/** conversationDone tells whether a conversation is done: every one of its criteria met. */
export function conversationDone(e: { readonly met: number; readonly criteria: number }): boolean {
  return e.criteria > 0 && e.met >= e.criteria;
}

/** readingPassed tells whether a passage's check shows it was understood: at least half of the answers right. */
export function readingPassed(e: { readonly correct: number; readonly total: number }): boolean {
  return e.correct * 2 >= e.total;
}

/** blowOffPenalty is the XP a blown-off task costs after count earlier ones: nothing for the first few, more as they continue, never more than the task is worth. */
export function blowOffPenalty(p: Params, count: number, full: number): number {
  return Math.min(Math.floor(count / p.blowOffStep), p.blowOffMaxPenalty, full);
}

/** eventXp is the XP an event changes the state's total by; a blown-off task can lose XP, but the total never falls below zero. */
export function eventXp(ctx: EngineContext, state: LearnerState, e: EngineEvent): number {
  if (e.type === "retake" || e.type === "reset" || e.type === "skip") return 0;
  if (e.type !== "placed" && e.blownOff) return 0 - Math.min(state.xp, blowOffPenalty(ctx.params, state.blowOffs, fullXp(ctx, state, e)));
  return earnedXp(ctx, state, e);
}

/** nextBlowOffs is the count of recent blown-off tasks after an event: one more after a blown-off task, a little less after a passed one. */
export function nextBlowOffs(p: Params, state: LearnerState, e: EngineEvent): number {
  if (e.type === "reset") return 0;
  // A By Heart session earns nothing, and so neither counts as a task blown off nor makes up for one.
  if (e.type === "placed" || e.type === "retake" || e.type === "skip" || e.type === "recall") return state.blowOffs;
  if (e.blownOff) return state.blowOffs + 1;
  return taskPassed(e) ? Math.max(0, state.blowOffs - p.blowOffDecay) : state.blowOffs;
}

function taskPassed(e: Exclude<TaskEvent, { type: "placed" } | { type: "recall" }>): boolean {
  switch (e.type) {
    case "lesson":
      return e.passed;
    case "review":
      return reviewPassed(e);
    case "quiz":
      return e.results.filter((r) => r.correct).length * 2 >= e.results.length;
    case "reading":
      return readingPassed(e);
    case "conversation":
      return conversationDone(e);
  }
}

/** TimedAnswer is one answer of a task and how long after the question was served it arrived. */
export interface TimedAnswer {
  readonly correct: boolean;
  readonly elapsedMs: number;
}

/**
 * isBlownOff tells whether a task looks blown off rather than failed in good
 * faith: not passed, with several wrong answers sent too quickly to have been
 * thought through, and these make up at least half of the wrong answers.
 * Failing slowly is never blowing off, and neither is passing quickly.
 */
export function isBlownOff(p: Params, passed: boolean, answers: readonly TimedAnswer[]): boolean {
  if (passed) return false;
  const wrong = answers.filter((a) => !a.correct);
  const rushed = wrong.filter((a) => a.elapsedMs < p.rushSeconds * 1000).length;
  return rushed >= p.rushMinAnswers && rushed * 2 >= wrong.length;
}

/**
 * isReadingBlownOff tells whether a passage looks blown off: its check failed,
 * after less time than reading it at readingRushWpm takes. A fast reader who
 * understood is never blowing off.
 */
export function isReadingBlownOff(p: Params, passed: boolean, words: number, elapsedMs: number): boolean {
  return !passed && elapsedMs < (words / p.readingRushWpm) * 60_000;
}
