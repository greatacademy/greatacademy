import { MAX_CONVERSATION_MINUTES } from "@ga/content";
import { type Db, speechSecondsSince } from "@ga/db";

/** DAILY_SPEECH_MINUTES is how many minutes a learner may speak in 24 hours, recordings and conversations together (*starting*). */
export const DAILY_SPEECH_MINUTES = 30;
/** MONTHLY_SPEECH_MINUTES is how many minutes a learner may speak in 30 days, recordings and conversations together (*starting*). */
export const MONTHLY_SPEECH_MINUTES = 400;

const DAY = 24 * 3600_000;
const MONTH = 30 * DAY;

/** SpeakingTime is what is left of a learner's speaking time. */
export interface SpeakingTime {
  /** seconds is what is left, the lesser of what is left of the last 24 hours and of the last 30 days; never below zero. */
  readonly seconds: number;
  /** minutes is seconds in whole minutes, rounded down. */
  readonly minutes: number;
  /** limit is the allowance that leaves less: "daily" or "monthly". */
  readonly limit: "daily" | "monthly";
}

/**
 * speakingTime tells what is left of a learner's speaking time at now: DAILY_SPEECH_MINUTES in the last 24 hours and
 * MONTHLY_SPEECH_MINUTES in the last 30 days, counting the recordings heard and the conversations had.
 */
export async function speakingTime(db: Db, learnerId: string, now: number): Promise<SpeakingTime> {
  const at = new Date(now);
  const cap = MAX_CONVERSATION_MINUTES * 60;
  const day = DAILY_SPEECH_MINUTES * 60 - (await speechSecondsSince(db, learnerId, new Date(now - DAY), at, cap));
  const month = MONTHLY_SPEECH_MINUTES * 60 - (await speechSecondsSince(db, learnerId, new Date(now - MONTH), at, cap));
  const seconds = Math.max(0, Math.min(day, month));
  return { seconds, minutes: Math.floor(seconds / 60), limit: month < day ? "monthly" : "daily" };
}
