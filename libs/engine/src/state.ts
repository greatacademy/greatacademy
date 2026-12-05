import { DAY, type Params } from "./params.ts";

/** TopicState is a learner's repetition state on one topic. */
export interface TopicState {
  /** learned is true once the lesson is passed or the diagnostic placed the topic as known. */
  readonly learned: boolean;
  /** placed marks topics learned through the diagnostic rather than a lesson. */
  readonly placed?: boolean;
  /** placedIn is the course whose diagnostic placed the topic; absent for topics placed before it was kept. */
  readonly placedIn?: string;
  /** conditional marks a topic the diagnostic placed on evidence partly against it: it is taught again if its first review fails. */
  readonly conditional?: boolean;
  /** learnedAt is when the topic was learned. */
  readonly learnedAt?: number;
  /** repNum is the (fractional) number of successful spaced repetitions. */
  readonly repNum: number;
  /** last is the effective time of the last repetition: memory is 1 at last and halves every interval. */
  readonly last: number;
  /** speed is how quickly the learner masters this topic, in [minSpeed, maxSpeed]; 1 is typical. */
  readonly speed: number;
  /** failedAt is when the learner last failed the topic's lesson; the lesson waits for its key prerequisites to be reviewed. */
  readonly failedAt?: number;
  /** failedKp is the knowledge point the last failed lesson stopped at, and failures how many lessons in a row failed there. */
  readonly failedKp?: number;
  readonly failures?: number;
  /** failingSince is when the run of failures at failedKp began: the first of them. */
  readonly failingSince?: number;
  /** reteach marks a learned topic to be taught again: a failed lesson's key prerequisite that a review or a second failure showed is not held. */
  readonly reteach?: boolean;
  /** passedAt is when a review of this topic was last passed, or it was last answered right on a quiz: a key prerequisite passed since a run of failures began is held. */
  readonly passedAt?: number;
  /** remedialMisses counts the remedial reviews of this topic failed in a row (pendingRemedial). */
  readonly remedialMisses?: number;
  /** explicitReviews counts the reviews done on this topic, for analysis. */
  readonly explicitReviews: number;
}

/** LastQuiz is what the engine keeps of the last quiz: what it asked, how it went and what it still asks for. */
export interface LastQuiz {
  readonly at: number;
  /** topics are the topics the quiz asked, one question each. */
  readonly topics: readonly string[];
  readonly correct: number;
  /** followUps are the topics missed on the quiz that are still to be reviewed. */
  readonly followUps: readonly string[];
  /** retaken tells that the quiz was taken again. */
  readonly retaken?: boolean;
}

/** LearnerState is everything the engine knows about a learner in one subject. */
export interface LearnerState {
  readonly topics: Readonly<Record<string, TopicState>>;
  /** diagnosed lists the courses whose diagnostic the learner took or skipped. */
  readonly diagnosed: readonly string[];
  readonly xp: number;
  /** xpAtLastQuiz is the XP total when the last quiz was taken, without the XP of conversations (studyXp). */
  readonly xpAtLastQuiz: number;
  readonly quizzes: number;
  /** reviewsSinceLesson counts the reviews taken since the last lesson, so that reviews never crowd out new learning. */
  readonly reviewsSinceLesson: number;
  /** blowOffs is the recent count of blown-off tasks, which sets the next penalty; it decays as tasks are passed. */
  readonly blowOffs: number;
  /** read lists the passages read, in order; absent until the first. A passage read before no longer tests comprehension. */
  readonly read?: readonly string[];
  /** readingXp is the XP earned by reading; absent until the first passage. */
  readonly readingXp?: number;
  /** recallXp is the XP earned in By Heart sessions; absent until the first. */
  readonly recallXp?: number;
  /**
   * conversationXp is the XP earned in spoken conversations; absent until the first. Conversations are optional, so it
   * counts toward goals and leagues but not toward when the next quiz comes or how much reading and By Heart are worth.
   */
  readonly conversationXp?: number;
  /** talked lists the conversations done, every criterion met; absent until the first. Neither is offered again. */
  readonly talked?: readonly string[];
  /** skipped lists the conversations the learner chose to skip; absent until the first. */
  readonly skipped?: readonly string[];
  /** lastQuiz is the last quiz taken; absent until the first. */
  readonly lastQuiz?: LastQuiz;
  /** supplemented lists the topics a diagnostic was about since they were recorded, which no supplemental diagnostic asks again. */
  readonly supplemented?: readonly string[];
}

/** initialState is the state of a new learner. */
export const initialState: LearnerState = {
  topics: {},
  diagnosed: [],
  xp: 0,
  xpAtLastQuiz: 0,
  quizzes: 0,
  reviewsSinceLesson: 0,
  blowOffs: 0,
};

/** studyXp is the XP total without the XP of conversations: what the schedule of quizzes and the shares of reading and By Heart are measured on. */
export function studyXp(state: LearnerState): number {
  return state.xp - (state.conversationXp ?? 0);
}

/** newTopicState is the state of a topic just learned at time at. */
export function newTopicState(at: number, repNum: number, speed: number, placed: boolean): TopicState {
  return { learned: true, ...(placed && { placed }), learnedAt: at, repNum, last: at, speed, explicitReviews: 0 };
}

/** intervalMs is the review interval for a repetition number. */
export function intervalMs(p: Params, repNum: number): number {
  return Math.min(p.baseIntervalDays * p.intervalGrowth ** repNum, p.maxIntervalDays) * DAY;
}

/** memory is the estimated probability-like retention of a topic at time now, 1 right after a repetition and halving every interval. */
export function memory(p: Params, s: TopicState, now: number): number {
  return 2 ** (-Math.max(0, now - s.last) / intervalMs(p, s.repNum));
}

/** isDue tells whether a learned topic needs review at time now. */
export function isDue(p: Params, s: TopicState, now: number): boolean {
  return s.learned && memory(p, s, now) <= p.dueMemory;
}

/** dueAt is when a topic becomes due: memory reaches dueMemory. */
export function dueAt(p: Params, s: TopicState): number {
  return s.last + intervalMs(p, s.repNum) * Math.log2(1 / p.dueMemory);
}

/**
 * heldSince tells whether a topic was passed in a review after `since`, the start of a run of failures of a lesson that
 * builds on it: it is held, so the lesson waits neither for its review nor for its being taught again.
 */
export function heldSince(s: TopicState | undefined, since: number): boolean {
  return (s?.passedAt ?? Number.NEGATIVE_INFINITY) > since;
}

/** clampSpeed bounds a speed to the parameters' range. */
export function clampSpeed(p: Params, speed: number): number {
  return Math.min(p.maxSpeed, Math.max(p.minSpeed, speed));
}
