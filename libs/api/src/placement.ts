import type { SequenceDef } from "@ga/content";
import {
  chooseCourse,
  courseLessons,
  currentCourse,
  type Db,
  decidePlacement,
  guardiansOf,
  placedEvent,
  subjectCourses,
  subjectSettings,
  updateSubjectSettings,
} from "@ga/db";
import {
  courseFinished,
  courseRoute,
  courseStanding,
  diagnosticDue,
  isKnown,
  keepsPace,
  type LearnerState,
  nextCourse,
  placementAdvice,
  routeTarget,
} from "@ga/engine";

import { accessOf, speechRoute } from "./capabilities.ts";
import { forLearner } from "./judging.ts";
import type { CourseEntry, Registry } from "./registry.ts";
import { learnerState } from "./sessions.ts";
import { speakingOff, spokenTopics } from "./speech.ts";

/** foundationsLeft counts the course's foundations the learner has not shown they know. */
export function foundationsLeft(c: CourseEntry, s: LearnerState): number {
  const { scope } = c.planner;
  return scope.topics.filter((id) => !scope.inCourse.has(id) && !scope.assumed.has(id) && !isKnown(c.planner, s, id)).length;
}

/**
 * placementReport sums up what a course's diagnostic found, with the course it recommends (docs/learning-engine.md §9).
 * It counts the course's topics the learner can be taught, as the course's progress does.
 */
export function placementReport(
  c: CourseEntry,
  s: LearnerState,
  placed: { known: readonly string[]; tested: readonly string[]; missed?: readonly string[] },
  route: SequenceDef | undefined,
) {
  const own = c.course.topics.filter((id) => c.planner.scope.inCourse.has(id));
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

/** PlacementReport is what placementReport sums up. */
export type PlacementReport = ReturnType<typeof placementReport>;

/**
 * speakingWaits tells whether spoken topics of a course are left unlearned only because the learner turned speaking
 * off: the course is not finished then, since they come back when speaking does.
 */
export async function speakingWaits(db: Db, full: CourseEntry, learnerId: string, s: LearnerState, now: number): Promise<boolean> {
  if (!(await speakingOff(db, learnerId, now))) return false;
  for (const g of spokenTopics(full)) {
    if (g.ids.some((id) => !s.topics[id]?.learned) && (await speechRoute(db, "stt", g.language, learnerId, now, g.verbatim))) return true;
  }
  return false;
}

/**
 * learnerDecides tells whether a learner is their own supervisor, who chooses their course and sets their goals and
 * end date: an adult, or a teen no guardian follows (docs/experience.md §5).
 */
export async function learnerDecides(db: Db, learnerId: string, now: number): Promise<boolean> {
  const band = (await accessOf(db, learnerId, now)).age.band;
  return band === "adult" || (band === "teen" && (await guardiansOf(db, learnerId)).length === 0);
}

/**
 * routeOf finds the route a learner follows from their current course of a subject and how well they are doing in
 * it (docs/learning-engine.md §9), with the courses they took before it and the course they set out to take, if
 * they moved back from one and the route still leads to it.
 */
export async function routeOf(db: Db, learnerId: string, c: CourseEntry) {
  const taken = (await subjectCourses(db, learnerId, c.subject.def.id)).filter((id) => id !== c.id);
  const aim = (await subjectSettings(db, learnerId, c.subject.def.id)).targetCourseId;
  const aimed = aim && aim !== c.id && c.index.courses.has(aim) ? aim : undefined;
  const p = c.ctx.params;
  const { state: s } = await learnerState(db, learnerId, c);
  const standing = courseStanding(p, s, await courseLessons(db, learnerId, c.subject.def.id, c.id, p.standingLessons));
  const route = courseRoute(c.index, c.id, taken, aimed, keepsPace(p, standing));
  return { taken, target: routeTarget(c.index, route, aimed), route };
}

/**
 * waitingReport gives the diagnostic report of a learner's current course while it waits for an answer. A report that
 * recommends no other course asks nothing: it is answered then, the course kept, and none is given.
 */
export async function waitingReport(
  db: Db,
  learnerId: string,
  c: CourseEntry,
  s: LearnerState,
  decided: boolean,
  now: number,
): Promise<PlacementReport | undefined> {
  if (decided || diagnosticDue(c.planner, s)) return undefined;
  const placed = await placedEvent(db, learnerId, c.subject.def.id, c.id);
  if (!placed || (placed.tested.length === 0 && (placed.missed?.length ?? 0) === 0)) return undefined;
  const report = placementReport(c, s, placed, (await routeOf(db, learnerId, c)).route);
  if (report.recommended) return report;
  await decidePlacement(db, learnerId, c.id, new Date(now));
  return undefined;
}

/**
 * followingOf names the course a learner who finished their current course would be promoted into: none when no course
 * follows on their route, or it is retired.
 */
export async function followingOf(db: Db, registry: Registry, learnerId: string, c: CourseEntry) {
  const { route, target } = await routeOf(db, learnerId, c);
  const next = nextCourse(c.index, route, c.id, target);
  const entry = next ? await registry.course(next) : undefined;
  return next && entry && !entry.course.def.retired ? { next, target } : undefined;
}

/**
 * promote moves a learner who finished their current course on to the course they are promoted into
 * (docs/learning-engine.md §9) and returns it; it returns undefined when they stay: when no course follows, or while
 * the course's diagnostic report, which recommends another course, waits for an answer.
 */
export async function promote(
  db: Db,
  registry: Registry,
  learnerId: string,
  c: CourseEntry,
  s: LearnerState,
  now: number,
  decided: boolean,
): Promise<string | undefined> {
  if (!courseFinished(c.planner, s) || (await speakingWaits(db, (await registry.course(c.id)) ?? c, learnerId, s, now))) return undefined;
  if (await waitingReport(db, learnerId, c, s, decided, now)) return undefined;
  const following = await followingOf(db, registry, learnerId, c);
  if (!following) return undefined;
  const { next, target } = following;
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
}

/**
 * settledCourse is a learner's current course of a subject as they see it, narrowed to what they can be taught (free,
 * on the subject's free part): promoted first through every course they finished, as the dashboard would, with its
 * diagnostic report while it waits for an answer.
 */
export async function settledCourse(
  db: Db,
  registry: Registry,
  learnerId: string,
  entry: CourseEntry,
  decided: boolean,
  now: number,
  free: boolean,
) {
  let c = await forLearner(db, entry, learnerId, now, free);
  let { state: s } = await learnerState(db, learnerId, c);
  for (
    let next = await promote(db, registry, learnerId, c, s, now, decided);
    next;
    next = await promote(db, registry, learnerId, c, s, now, decided)
  ) {
    const promoted = await registry.course(next);
    if (!promoted) break;
    c = await forLearner(db, promoted, learnerId, now, free);
    ({ state: s } = await learnerState(db, learnerId, c));
    decided = (await currentCourse(db, learnerId, next))?.decided ?? false;
  }
  return { c, s, report: await waitingReport(db, learnerId, c, s, decided, now) };
}
