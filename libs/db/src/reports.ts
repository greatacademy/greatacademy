import { and, count, desc, eq, gte, inArray, isNotNull, isNull, lt, ne, or, type SQL, sql } from "drizzle-orm";

import type { Db } from "./db.ts";
import { contentReport, type ReportKind, type ReportStatus, type ReportStep } from "./schema/learning.ts";

/** ReportRow is a stored report of a step of the content. */
export type ReportRow = typeof contentReport.$inferSelect;

/** NewReport is what a learner reports, with what the server rebuilt of the step. */
export interface NewReport {
  readonly learnerId: string;
  readonly subjectId: string;
  readonly courseId: string;
  readonly topicId: string;
  readonly step: ReportStep;
  readonly target: string;
  readonly kind: ReportKind;
  readonly comment: string;
  readonly snapshot: Readonly<Record<string, unknown>>;
  readonly version: string;
  readonly at: Date;
}

/**
 * saveReport stores a report. A learner who reports a step again while their report of it is open changes that
 * report instead of adding another.
 */
export async function saveReport(db: Db, r: NewReport): Promise<ReportRow> {
  const { at, ...fields } = r;
  const [open] = await db
    .select({ id: contentReport.id })
    .from(contentReport)
    .where(and(eq(contentReport.learnerId, r.learnerId), eq(contentReport.target, r.target), eq(contentReport.status, "open")));
  if (open) {
    const [row] = await db
      .update(contentReport)
      .set({ kind: r.kind, comment: r.comment, snapshot: r.snapshot, version: r.version, updatedAt: at })
      .where(eq(contentReport.id, open.id))
      .returning();
    return row!;
  }
  const [row] = await db
    .insert(contentReport)
    .values({ ...fields, createdAt: at, updatedAt: at })
    .returning();
  return row!;
}

/** reportsSince counts the reports a learner made since a time. */
export async function reportsSince(db: Db, learnerId: string, since: Date): Promise<number> {
  const [row] = await db
    .select({ n: count() })
    .from(contentReport)
    .where(and(eq(contentReport.learnerId, learnerId), gte(contentReport.createdAt, since)));
  return row?.n ?? 0;
}

/** ReportFilter narrows a listing of reports; an empty field leaves it open. */
export interface ReportFilter {
  readonly status?: ReportStatus;
  readonly subjectId?: string;
  readonly courseId?: string;
  readonly topicId?: string;
  readonly kind?: ReportKind;
  readonly step?: ReportStep;
  readonly target?: string;
  /** since keeps the reports made at or after a time. */
  readonly since?: Date;
}

const where = (f: ReportFilter): SQL[] =>
  [
    f.status && eq(contentReport.status, f.status),
    f.subjectId && eq(contentReport.subjectId, f.subjectId),
    f.courseId && eq(contentReport.courseId, f.courseId),
    f.topicId && eq(contentReport.topicId, f.topicId),
    f.kind && eq(contentReport.kind, f.kind),
    f.step && eq(contentReport.step, f.step),
    f.target && eq(contentReport.target, f.target),
    f.since && gte(contentReport.createdAt, f.since),
  ].filter((c): c is SQL => !!c);

/** ReportPage is a page of reports, newest first, and the cursor of the next page, empty after the last. */
export interface ReportPage {
  readonly reports: ReportRow[];
  readonly next: string;
}

/** listReports lists the reports a filter keeps, newest first, a page at a time; cursor is the next of the page before. */
export async function listReports(db: Db, f: ReportFilter, limit: number, cursor = ""): Promise<ReportPage> {
  const conditions = where(f);
  const [time, id] = cursor.split("|");
  if (time && id) {
    const at = new Date(time);
    conditions.push(or(lt(contentReport.createdAt, at), and(eq(contentReport.createdAt, at), lt(contentReport.id, id)))!);
  }
  const rows = await db
    .select()
    .from(contentReport)
    .where(and(...conditions))
    .orderBy(desc(contentReport.createdAt), desc(contentReport.id))
    .limit(limit + 1);
  const reports = rows.slice(0, limit);
  const last = reports.at(-1);
  return { reports, next: rows.length > limit && last ? `${last.createdAt.toISOString()}|${last.id}` : "" };
}

/** getReport finds a report by id; an id that is not a UUID finds none. */
export async function getReport(db: Db, id: string): Promise<ReportRow | undefined> {
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) return undefined;
  const [row] = await db.select().from(contentReport).where(eq(contentReport.id, id));
  return row;
}

/** Resolution is what was decided about reports, by whom and when. */
export interface Resolution {
  readonly status: ReportStatus;
  readonly note: string;
  readonly commit: string;
  readonly by: string;
  readonly at: Date;
}

/**
 * resolveReports records what was decided about reports and returns those changed. Setting a report open again
 * clears its resolution, and a report fixed again is told to its learner again.
 */
export async function resolveReports(db: Db, ids: readonly string[], r: Resolution): Promise<ReportRow[]> {
  const valid = ids.filter((id) => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id));
  if (valid.length === 0) return [];
  const open = r.status === "open";
  return db
    .update(contentReport)
    .set({
      status: r.status,
      note: r.note,
      commit: r.commit,
      resolvedBy: open ? null : r.by,
      resolvedAt: open ? null : r.at,
      seenAt: null,
      updatedAt: r.at,
    })
    .where(inArray(contentReport.id, valid))
    .returning();
}

/** ReportGroup is a value of a field and how many reports a filter keeps have it. */
export interface ReportGroup {
  readonly key: string;
  readonly count: number;
}

/** ReportGrouping is a field reports are counted by. */
export type ReportGrouping = "subject" | "course" | "topic" | "kind" | "step" | "target" | "status";

const columns = {
  subject: contentReport.subjectId,
  course: contentReport.courseId,
  topic: contentReport.topicId,
  kind: contentReport.kind,
  step: contentReport.step,
  target: contentReport.target,
  status: contentReport.status,
} as const;

/** countReports counts the reports a filter keeps by a field, the most reported first. */
export async function countReports(db: Db, f: ReportFilter, by: ReportGrouping, limit: number): Promise<ReportGroup[]> {
  const column = columns[by];
  const n = count();
  const rows = await db
    .select({ key: column, count: n })
    .from(contentReport)
    .where(and(...where(f)))
    .groupBy(column)
    .orderBy(desc(n), column)
    .limit(limit);
  return rows.map((r) => ({ key: String(r.key), count: r.count }));
}

/** fixedReports are a learner's reports fixed since they last dismissed the news, newest first. */
export async function fixedReports(db: Db, learnerId: string): Promise<ReportRow[]> {
  return db
    .select()
    .from(contentReport)
    .where(and(eq(contentReport.learnerId, learnerId), eq(contentReport.status, "fixed"), isNull(contentReport.seenAt)))
    .orderBy(desc(contentReport.resolvedAt))
    .limit(50);
}

/** dismissReports records that a learner saw the news that their reports were fixed. */
export async function dismissReports(db: Db, learnerId: string, ids: readonly string[], at: Date): Promise<number> {
  const valid = ids.filter((id) => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id));
  if (valid.length === 0) return 0;
  const rows = await db
    .update(contentReport)
    .set({ seenAt: at })
    .where(and(eq(contentReport.learnerId, learnerId), inArray(contentReport.id, valid), isNull(contentReport.seenAt)))
    .returning({ id: contentReport.id });
  return rows.length;
}

/**
 * clearReportComments clears the comments of reports resolved before a time, and of reports whose learner's account
 * is gone; the reports remain.
 */
export async function clearReportComments(db: Db, resolvedBefore: Date): Promise<number> {
  const rows = await db
    .update(contentReport)
    .set({ comment: "" })
    .where(
      and(
        ne(contentReport.comment, ""),
        or(isNull(contentReport.learnerId), and(isNotNull(contentReport.resolvedAt), lt(contentReport.resolvedAt, resolvedBefore))),
      ),
    )
    .returning({ id: contentReport.id });
  return rows.length;
}

/** reportersOf counts, for each target, the reports a filter keeps of it. */
export async function reportersOf(db: Db, targets: readonly string[]): Promise<Map<string, number>> {
  if (targets.length === 0) return new Map();
  const rows = await db
    .select({ target: contentReport.target, n: sql<number>`count(*)::int` })
    .from(contentReport)
    .where(inArray(contentReport.target, [...new Set(targets)]))
    .groupBy(contentReport.target);
  return new Map(rows.map((r) => [r.target, r.n]));
}
