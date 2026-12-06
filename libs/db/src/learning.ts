import { type EngineEvent, initialRecall, type LearnerState, type RecallState } from "@ga/engine";
import { and, asc, desc, eq, gte, inArray, isNotNull, isNull, ne, or, sql, sum } from "drizzle-orm";

import type { Db } from "./db.ts";
import { answer, draft, enrollment, event, learner, learnerState, type SessionStatus, taskSession } from "./schema/learning.ts";

/** learnerFor returns the learner of a user, creating it on first use. */
export async function learnerFor(db: Db, userId: string): Promise<string> {
  const [created] = await db.insert(learner).values({ userId }).onConflictDoNothing().returning({ id: learner.id });
  if (created) return created.id;
  const [found] = await db.select({ id: learner.id }).from(learner).where(eq(learner.userId, userId));
  if (!found) throw new Error(`no learner for user ${userId}`);
  return found.id;
}

/**
 * chooseCourse makes a course the learner's current course of its subject at
 * `at`: the one it replaces ends, and a course taken before becomes current
 * again with its history. Choosing the current course changes nothing.
 * `promotedFrom` names the course whose end made it current, when finishing
 * that course did.
 */
export async function chooseCourse(
  db: Db,
  learnerId: string,
  subjectId: string,
  courseId: string,
  at: Date,
  promotedFrom?: string,
): Promise<void> {
  await db.transaction(async (tx) => {
    await tx
      .update(enrollment)
      .set({ endedAt: at })
      .where(
        and(
          eq(enrollment.learnerId, learnerId),
          eq(enrollment.subjectId, subjectId),
          isNull(enrollment.endedAt),
          ne(enrollment.courseId, courseId),
        ),
      );
    await tx
      .insert(enrollment)
      .values({ learnerId, subjectId, courseId, createdAt: at, chosenAt: at, promotedFrom: promotedFrom ?? null })
      .onConflictDoUpdate({
        target: [enrollment.learnerId, enrollment.courseId],
        set: {
          chosenAt: sql`case when ${enrollment.endedAt} is null then ${enrollment.chosenAt} else excluded.chosen_at end`,
          promotedFrom: sql`case when ${enrollment.endedAt} is null then ${enrollment.promotedFrom} else excluded.promoted_from end`,
          endedAt: null,
        },
      });
  });
}

/** CurrentCourse is a learner's current course of a subject. */
export interface CurrentCourse {
  readonly subjectId: string;
  readonly courseId: string;
  /** decided tells that its diagnostic report was answered: the course kept or another taken. */
  readonly decided: boolean;
  /** promotedFrom is the course finishing which made this one current, until the learner starts a task in it; else empty. */
  readonly promotedFrom: string;
}

/** currentCourses lists a learner's current courses, one per subject, the one most recently chosen or worked on first. */
export async function currentCourses(db: Db, learnerId: string): Promise<CurrentCourse[]> {
  const rows = await db
    .select({
      subjectId: enrollment.subjectId,
      courseId: enrollment.courseId,
      decidedAt: enrollment.decidedAt,
      promotedFrom: enrollment.promotedFrom,
    })
    .from(enrollment)
    .where(and(eq(enrollment.learnerId, learnerId), isNull(enrollment.endedAt)))
    .orderBy(
      desc(
        sql`greatest(${enrollment.chosenAt}, (
          select max(${taskSession.startedAt}) from ${taskSession}
          where ${taskSession.learnerId} = ${enrollment.learnerId} and ${taskSession.courseId} = ${enrollment.courseId}
        ))`,
      ),
      asc(enrollment.courseId),
    );
  return rows.map((r) => ({
    subjectId: r.subjectId,
    courseId: r.courseId,
    decided: r.decidedAt !== null,
    promotedFrom: r.promotedFrom ?? "",
  }));
}

/** subjectCourses lists the courses a learner has taken in a subject: the current one first, then the others, the one left last first. */
export async function subjectCourses(db: Db, learnerId: string, subjectId: string): Promise<string[]> {
  const rows = await db
    .select({ courseId: enrollment.courseId })
    .from(enrollment)
    .where(and(eq(enrollment.learnerId, learnerId), eq(enrollment.subjectId, subjectId)))
    .orderBy(sql`${enrollment.endedAt} desc nulls first`, asc(enrollment.courseId));
  return rows.map((r) => r.courseId);
}

/** currentCourse gives a learner's current course if it is `courseId`. */
export async function currentCourse(db: Db, learnerId: string, courseId: string): Promise<CurrentCourse | undefined> {
  return (await currentCourses(db, learnerId)).find((c) => c.courseId === courseId);
}

/** settlePromotion forgets which course a learner's course was promoted from, once they start working in it. */
export async function settlePromotion(db: Db, learnerId: string, courseId: string): Promise<void> {
  await db
    .update(enrollment)
    .set({ promotedFrom: null })
    .where(and(eq(enrollment.learnerId, learnerId), eq(enrollment.courseId, courseId), isNotNull(enrollment.promotedFrom)));
}

/** decidePlacement records that the diagnostic report of a learner's course was answered. */
export async function decidePlacement(db: Db, learnerId: string, courseId: string, at: Date): Promise<void> {
  await db
    .update(enrollment)
    .set({ decidedAt: at })
    .where(and(eq(enrollment.learnerId, learnerId), eq(enrollment.courseId, courseId), isNull(enrollment.decidedAt)));
}

/** reopenPlacement makes a course's diagnostic report wait for an answer again, as after the diagnostic is started over. */
export async function reopenPlacement(db: Db, learnerId: string, courseId: string): Promise<void> {
  await db
    .update(enrollment)
    .set({ decidedAt: null })
    .where(and(eq(enrollment.learnerId, learnerId), eq(enrollment.courseId, courseId)));
}

/** placedEvent gives the event that ended a course's diagnostic for a learner, if it ended; a supplemental diagnostic is not that. */
export async function placedEvent(
  db: Db,
  learnerId: string,
  subjectId: string,
  courseId: string,
): Promise<Extract<EngineEvent, { type: "placed" }> | undefined> {
  const [row] = await db
    .select({ data: event.data })
    .from(event)
    .where(
      and(
        eq(event.learnerId, learnerId),
        eq(event.subjectId, subjectId),
        eq(event.type, "placed"),
        eq(event.courseId, courseId),
        sql`not coalesce((${event.data}->>'supplemental')::boolean, false)`,
      ),
    )
    .orderBy(desc(event.seq))
    .limit(1);
  return row?.data.type === "placed" ? row.data : undefined;
}

/** StoredState is a learner's state in a subject and the seq of the last event folded into it (0 for none). */
export interface StoredState {
  readonly seq: number;
  readonly state: LearnerState;
  /** items is the learner's memory of the subject's items kept by heart. */
  readonly items: RecallState;
}

/** loadState reads the state snapshot; `lock` locks it until the transaction ends, serializing writers. */
export async function loadState(db: Db, learnerId: string, subjectId: string, initial: LearnerState, lock = false): Promise<StoredState> {
  const q = db
    .select({ seq: learnerState.seq, state: learnerState.state, items: learnerState.items })
    .from(learnerState)
    .where(and(eq(learnerState.learnerId, learnerId), eq(learnerState.subjectId, subjectId)));
  const [row] = lock ? await q.for("update") : await q;
  return row
    ? { seq: row.seq, state: { ...initial, ...row.state }, items: row.items ?? initialRecall }
    : { seq: 0, state: initial, items: initialRecall };
}

/** NewEvent is an event to append with the state that results from it. */
export interface NewEvent {
  readonly learnerId: string;
  readonly subjectId: string;
  /** seq must be the stored seq plus one; a concurrent append makes the insert fail. */
  readonly seq: number;
  readonly event: EngineEvent;
  readonly xp: number;
  readonly state: LearnerState;
  /** items is the item state after the event; given only when the event changed it. */
  readonly items?: RecallState;
  readonly courseId?: string;
  readonly sessionId?: string;
}

/** appendEvent appends an event and stores the resulting state. Call it in a transaction. */
export async function appendEvent(db: Db, e: NewEvent): Promise<void> {
  const at = new Date(e.event.at);
  await db.insert(event).values({
    learnerId: e.learnerId,
    subjectId: e.subjectId,
    seq: e.seq,
    at,
    type: e.event.type,
    courseId: e.courseId ?? null,
    sessionId: e.sessionId ?? null,
    xp: e.xp,
    data: e.event,
  });
  await db
    .insert(learnerState)
    .values({
      learnerId: e.learnerId,
      subjectId: e.subjectId,
      seq: e.seq,
      state: e.state,
      ...(e.items && { items: e.items }),
      updatedAt: at,
    })
    .onConflictDoUpdate({
      target: [learnerState.learnerId, learnerState.subjectId],
      set: { seq: e.seq, state: e.state, ...(e.items && { items: e.items }), updatedAt: at },
    });
}

/** events reads a learner's event log in a subject, in order. */
export async function events(db: Db, learnerId: string, subjectId: string): Promise<EngineEvent[]> {
  const rows = await db
    .select({ data: event.data })
    .from(event)
    .where(and(eq(event.learnerId, learnerId), eq(event.subjectId, subjectId)))
    .orderBy(asc(event.seq));
  return rows.map((r) => r.data);
}

/** courseLessons reads a learner's latest lessons in a course, at most `limit`, in order. */
export async function courseLessons(db: Db, learnerId: string, subjectId: string, courseId: string, limit: number): Promise<EngineEvent[]> {
  const rows = await db
    .select({ data: event.data })
    .from(event)
    .where(and(eq(event.learnerId, learnerId), eq(event.subjectId, subjectId), eq(event.courseId, courseId), eq(event.type, "lesson")))
    .orderBy(desc(event.seq))
    .limit(limit);
  return rows.map((r) => r.data).reverse();
}

/** learnedTopics counts the topics a learner passed a lesson of in a subject, in any course. */
export async function learnedTopics(db: Db, learnerId: string, subjectId: string): Promise<number> {
  const [row] = await db
    .select({ n: sql<number>`count(distinct ${event.data}->>'topic')` })
    .from(event)
    .where(
      and(
        eq(event.learnerId, learnerId),
        eq(event.subjectId, subjectId),
        eq(event.type, "lesson"),
        sql`(${event.data}->>'passed')::boolean`,
      ),
    );
  return Number(row?.n ?? 0);
}

/** totalXp sums the XP of a learner's events in a subject, or across subjects when subjectId is omitted. */
export async function totalXp(db: Db, learnerId: string, subjectId?: string): Promise<number> {
  const [row] = await db
    .select({ xp: sum(event.xp) })
    .from(event)
    .where(and(eq(event.learnerId, learnerId), subjectId === undefined ? undefined : eq(event.subjectId, subjectId)));
  return Number(row?.xp ?? 0);
}

/**
 * xpByDay sums a learner's XP per calendar day in a time zone, for events at or after since, in a subject or across
 * subjects when subjectId is omitted. Days are "YYYY-MM-DD".
 */
export async function xpByDay(db: Db, learnerId: string, since: Date, timeZone: string, subjectId?: string): Promise<Map<string, number>> {
  const day = sql<string>`to_char(${event.at} at time zone ${timeZone}, 'YYYY-MM-DD')`;
  const rows = await db
    .select({ day, xp: sum(event.xp) })
    .from(event)
    .where(and(eq(event.learnerId, learnerId), gte(event.at, since), subjectId === undefined ? undefined : eq(event.subjectId, subjectId)))
    .groupBy(sql`1`);
  return new Map(rows.map((r) => [r.day, Number(r.xp ?? 0)]));
}

/** SessionRow is a stored task session. */
export type SessionRow = typeof taskSession.$inferSelect;

/** activeSession returns a learner's task in progress in a course, if any; a By Heart session beside it is activeRecall's. */
export async function activeSession(db: Db, learnerId: string, courseId: string): Promise<SessionRow | undefined> {
  const [row] = await db
    .select()
    .from(taskSession)
    .where(
      and(
        eq(taskSession.learnerId, learnerId),
        eq(taskSession.courseId, courseId),
        eq(taskSession.status, "active"),
        ne(taskSession.kind, "recall"),
      ),
    );
  return row;
}

/** activeRecall returns a learner's By Heart session in progress in a subject, if any. */
export async function activeRecall(db: Db, learnerId: string, subjectId: string): Promise<SessionRow | undefined> {
  const [row] = await db
    .select()
    .from(taskSession)
    .where(
      and(
        eq(taskSession.learnerId, learnerId),
        eq(taskSession.subjectId, subjectId),
        eq(taskSession.status, "active"),
        eq(taskSession.kind, "recall"),
      ),
    );
  return row;
}

/** recallSessions returns a learner's finished By Heart sessions in a subject, newest first. */
export async function recallSessions(db: Db, learnerId: string, subjectId: string, limit: number): Promise<SessionRow[]> {
  return db
    .select()
    .from(taskSession)
    .where(
      and(
        eq(taskSession.learnerId, learnerId),
        eq(taskSession.subjectId, subjectId),
        eq(taskSession.kind, "recall"),
        eq(taskSession.status, "completed"),
      ),
    )
    .orderBy(desc(taskSession.completedAt))
    .limit(limit);
}

/** lastSession returns the session a learner touched last, if any. */
export async function lastSession(db: Db, learnerId: string): Promise<Pick<SessionRow, "status" | "updatedAt"> | undefined> {
  const [row] = await db
    .select({ status: taskSession.status, updatedAt: taskSession.updatedAt })
    .from(taskSession)
    .where(eq(taskSession.learnerId, learnerId))
    .orderBy(desc(taskSession.updatedAt))
    .limit(1);
  return row;
}

/**
 * completedSessions returns a learner's finished sessions in a course, newest first: the tasks, and the By Heart
 * sessions that reviewed topics, whose reviews the history lists in their place.
 */
export async function completedSessions(db: Db, learnerId: string, courseId: string, limit: number): Promise<SessionRow[]> {
  return db
    .select()
    .from(taskSession)
    .where(
      and(
        eq(taskSession.learnerId, learnerId),
        eq(taskSession.courseId, courseId),
        eq(taskSession.status, "completed"),
        or(ne(taskSession.kind, "recall"), sql`jsonb_array_length(coalesce(${taskSession.state}->'reviews', '[]'::jsonb)) > 0`),
      ),
    )
    .orderBy(desc(taskSession.completedAt))
    .limit(limit);
}

/** topicSessions returns a learner's finished lessons and reviews of a topic in a subject, newest first. */
export async function topicSessions(db: Db, learnerId: string, subjectId: string, topicId: string, limit: number): Promise<SessionRow[]> {
  return db
    .select()
    .from(taskSession)
    .where(
      and(
        eq(taskSession.learnerId, learnerId),
        eq(taskSession.subjectId, subjectId),
        eq(taskSession.topicId, topicId),
        inArray(taskSession.kind, ["lesson", "review"]),
        eq(taskSession.status, "completed"),
      ),
    )
    .orderBy(desc(taskSession.completedAt))
    .limit(limit);
}

/** submittedSessions returns up to limit submitted sessions of every learner, the longest waiting first. */
export async function submittedSessions(db: Db, limit: number): Promise<SessionRow[]> {
  return db.select().from(taskSession).where(eq(taskSession.status, "submitted")).orderBy(asc(taskSession.updatedAt)).limit(limit);
}

/**
 * essaySessions returns a learner's sessions of a course on the given topics that are submitted, or that completed at
 * or after since, newest first.
 */
export async function essaySessions(
  db: Db,
  learnerId: string,
  courseId: string,
  topicIds: readonly string[],
  since: Date,
): Promise<SessionRow[]> {
  if (topicIds.length === 0) return [];
  return db
    .select()
    .from(taskSession)
    .where(
      and(
        eq(taskSession.learnerId, learnerId),
        eq(taskSession.courseId, courseId),
        inArray(taskSession.topicId, [...topicIds]),
        or(eq(taskSession.status, "submitted"), and(eq(taskSession.status, "completed"), gte(taskSession.completedAt, since))),
      ),
    )
    .orderBy(desc(taskSession.updatedAt));
}

/** DraftKey names an essay's draft: the learner, the course and the essay topic. */
export interface DraftKey {
  readonly learnerId: string;
  readonly courseId: string;
  readonly topicId: string;
}

const draftWhere = (k: DraftKey) => and(eq(draft.learnerId, k.learnerId), eq(draft.courseId, k.courseId), eq(draft.topicId, k.topicId));

/** saveDraft keeps the text of an essay being written, replacing what was kept of it before. */
export async function saveDraft(db: Db, k: DraftKey, text: string, at: Date): Promise<void> {
  await db
    .insert(draft)
    .values({ ...k, text, updatedAt: at })
    .onConflictDoUpdate({ target: [draft.learnerId, draft.courseId, draft.topicId], set: { text, updatedAt: at } });
}

/** draftOf returns the kept text of an essay, or undefined when none is kept. */
export async function draftOf(db: Db, k: DraftKey): Promise<string | undefined> {
  const [row] = await db.select({ text: draft.text }).from(draft).where(draftWhere(k));
  return row?.text;
}

/** draftTopics returns the essay topics of a course whose drafts a learner keeps, the latest written first. */
export async function draftTopics(db: Db, learnerId: string, courseId: string): Promise<string[]> {
  const rows = await db
    .select({ topicId: draft.topicId })
    .from(draft)
    .where(and(eq(draft.learnerId, learnerId), eq(draft.courseId, courseId)))
    .orderBy(desc(draft.updatedAt));
  return rows.map((r) => r.topicId);
}

/** deleteDraft drops the kept text of an essay, once it is handed in. */
export async function deleteDraft(db: Db, k: DraftKey): Promise<void> {
  await db.delete(draft).where(draftWhere(k));
}

/** NewSession is a session to create. */
export interface NewSession {
  readonly learnerId: string;
  readonly subjectId: string;
  readonly courseId: string;
  readonly kind: string;
  readonly topicId?: string;
  readonly state: unknown;
  readonly at: Date;
}

/** createSession creates an active session. It fails if the learner already has one in the course. */
export async function createSession(db: Db, s: NewSession): Promise<SessionRow> {
  const [row] = await db
    .insert(taskSession)
    .values({
      learnerId: s.learnerId,
      subjectId: s.subjectId,
      courseId: s.courseId,
      kind: s.kind,
      topicId: s.topicId ?? null,
      state: s.state,
      startedAt: s.at,
      updatedAt: s.at,
    })
    .returning();
  return row!;
}

const uuidShape = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** getSession reads a learner's session; `lock` locks it until the transaction ends. */
export async function getSession(db: Db, learnerId: string, id: string, lock = false): Promise<SessionRow | undefined> {
  // Ids come from addresses and are stored as uuids: anything else names no session, and PostgreSQL would reject it.
  if (!uuidShape.test(id)) return undefined;
  const q = db
    .select()
    .from(taskSession)
    .where(and(eq(taskSession.id, id), eq(taskSession.learnerId, learnerId)));
  const [row] = lock ? await q.for("update") : await q;
  return row;
}

/** updateSession stores a session's new state and status. */
export async function updateSession(db: Db, id: string, state: unknown, status: SessionStatus, at: Date): Promise<void> {
  await db
    .update(taskSession)
    .set({ state, status, updatedAt: at, ...(status !== "active" && { completedAt: at }) })
    .where(eq(taskSession.id, id));
}

/** NewAnswer is a judged response. */
export type NewAnswer = Omit<typeof answer.$inferInsert, "id">;

/** recordAnswer appends a judged response to the answer log. */
export async function recordAnswer(db: Db, a: NewAnswer): Promise<void> {
  await db.insert(answer).values(a);
}
