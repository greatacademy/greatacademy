import { and, asc, count, desc, eq, gte, isNotNull, isNull, sql } from "drizzle-orm";

import type { Db } from "./db.ts";
import { judgment } from "./schema/learning.ts";
import { calibration, routeTally, verdictCheck } from "./schema/privacy.ts";

/** NewCheck is a sampled criterion of a live judgment. */
export type NewCheck = typeof verdictCheck.$inferInsert;

/** CheckRow is a sampled criterion as stored. */
export type CheckRow = typeof verdictCheck.$inferSelect;

/** addChecks records sampled criteria. */
export async function addChecks(db: Db, rows: readonly NewCheck[]): Promise<void> {
  if (rows.length > 0) await db.insert(verdictCheck).values([...rows]);
}

const hasText = sql`${judgment.response} <> ''`;

/** WaitingCheck is a sample waiting for a person, with the learner's text as stored. */
export interface WaitingCheck {
  readonly check: CheckRow;
  readonly text: string;
}

/** nextCheck finds the oldest sample waiting for a person whose text has not expired. */
export async function nextCheck(db: Db): Promise<WaitingCheck | undefined> {
  const [row] = await db
    .select({ check: verdictCheck, text: judgment.response })
    .from(verdictCheck)
    .innerJoin(judgment, eq(judgment.id, verdictCheck.judgmentId))
    .where(and(isNull(verdictCheck.checkedAt), hasText))
    .orderBy(asc(verdictCheck.sampledAt), asc(verdictCheck.id))
    .limit(1);
  return row;
}

/** waitingChecks counts the samples waiting for a person whose text has not expired. */
export async function waitingChecks(db: Db): Promise<number> {
  const [row] = await db
    .select({ n: count() })
    .from(verdictCheck)
    .innerJoin(judgment, eq(judgment.id, verdictCheck.judgmentId))
    .where(and(isNull(verdictCheck.checkedAt), hasText));
  return row?.n ?? 0;
}

/** saveCheck records a person's verdict on a waiting sample, returning it, or nothing when it was already checked or is gone. */
export async function saveCheck(db: Db, id: string, personMet: boolean, by: string, at: Date): Promise<CheckRow | undefined> {
  const [row] = await db
    .update(verdictCheck)
    .set({ personMet, checkedBy: by, checkedAt: at })
    .where(and(eq(verdictCheck.id, id), isNull(verdictCheck.checkedAt)))
    .returning();
  return row;
}

/** checkedSince lists the samples a person checked since a time. */
export async function checkedSince(db: Db, since: Date): Promise<CheckRow[]> {
  return db
    .select()
    .from(verdictCheck)
    .where(and(isNotNull(verdictCheck.checkedAt), gte(verdictCheck.checkedAt, since)));
}

/** CalibrationAgreement is what a route measured in its newest passing calibration of an item. */
export interface CalibrationAgreement {
  readonly criterion: string;
  readonly providerId: string;
  readonly model: string;
  readonly promptVersion: string;
  readonly measured: number;
}

/** passingAgreements lists, for each route and item with a passing calibration, what its newest one measured. */
export async function passingAgreements(db: Db): Promise<CalibrationAgreement[]> {
  const rows = await db
    .select({
      criterion: calibration.criterion,
      providerId: calibration.providerId,
      model: calibration.model,
      promptVersion: calibration.promptVersion,
      measured: calibration.measured,
    })
    .from(calibration)
    .where(eq(calibration.passed, true))
    .orderBy(desc(calibration.at));
  const seen = new Set<string>();
  return rows.filter((r) => {
    const key = `${r.criterion}|${r.providerId}|${r.model}|${r.promptVersion}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/** TallyRow is what one route gave on one criterion in one UTC day (YYYY-MM-DD). */
export type TallyRow = typeof routeTally.$inferSelect;

/** NewTally is what to add to a route's tally of a criterion and day; the counts are added to those already there. */
export type NewTally = Pick<TallyRow, "day" | "criterion" | "providerId" | "model" | "promptVersion"> &
  Partial<Pick<TallyRow, "judged" | "met" | "crossed" | "split">>;

/** addTallies adds counts to routes' tallies, creating a day's row the first time. */
export async function addTallies(db: Db, rows: readonly NewTally[]): Promise<void> {
  for (const r of rows) {
    const add = { judged: r.judged ?? 0, met: r.met ?? 0, crossed: r.crossed ?? 0, split: r.split ?? 0 };
    await db
      .insert(routeTally)
      .values({ ...r, ...add })
      .onConflictDoUpdate({
        target: [routeTally.day, routeTally.criterion, routeTally.providerId, routeTally.model, routeTally.promptVersion],
        set: {
          judged: sql`${routeTally.judged} + ${add.judged}`,
          met: sql`${routeTally.met} + ${add.met}`,
          crossed: sql`${routeTally.crossed} + ${add.crossed}`,
          split: sql`${routeTally.split} + ${add.split}`,
        },
      });
  }
}

/** talliesSince lists the tallies of every route from a UTC day (YYYY-MM-DD) on. */
export async function talliesSince(db: Db, day: string): Promise<TallyRow[]> {
  return db.select().from(routeTally).where(gte(routeTally.day, day));
}
