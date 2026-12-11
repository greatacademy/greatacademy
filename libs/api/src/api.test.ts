import { type Client, Code, ConnectError, createClient, createRouterTransport, type Interceptor } from "@connectrpc/connect";
import { createRng, generateProblem } from "@ga/content";
import { compileMath } from "@ga/content-math";
import { addGuardian, currentCourse, type Db, events, getSession, learnerFor, loadState, schema, setMarketLaunch } from "@ga/db";
import { createTestDb, createUser } from "@ga/db/testing";
import { applyEvent, DAY, defaultParams, frontier, initialState, type LearnerState, replay } from "@ga/engine";
import { AccountService } from "@ga/proto/account/v1/account_pb";
import { CatalogService } from "@ga/proto/catalog/v1/catalog_pb";
import { LearningService, type Session, TopicStatus } from "@ga/proto/learning/v1/learning_pb";
import { eq } from "drizzle-orm";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { accountService } from "./account.ts";
import { CLIENT_HEADER, catalogService } from "./catalog.ts";
import { dbKey, userIdKey } from "./context.ts";
import { sessionMessage } from "./convert.ts";
import { learningService } from "./learning.ts";
import { STRENGTHS, strengthOf } from "./progress.ts";
import { localGateway, Registry } from "./registry.ts";
import { answerRun, finishQuiz, openQuizQuestion, type RunState, startRun } from "./runner.ts";
import { appendTo } from "./sessions.ts";

const compiled = compileMath();
const registry = await Registry.open([localGateway(compiled)]);
const COURSE = "algebra-foundations";

let db: Db & { close(): Promise<void> };
let now: number;
let seed: number;
let learning: Client<typeof LearningService>;
let anonymous: Client<typeof LearningService>;
let catalog: Client<typeof CatalogService>;
let transport: (user?: string) => ReturnType<typeof createRouterTransport>;

beforeEach(async () => {
  db = await createTestDb();
  await createUser(db, "u1");
  now = Date.UTC(2026, 9, 1, 8);
  seed = 1;
  // The host authenticates and opens the database; here a header names the user.
  const auth: Interceptor = (next) => (req) => {
    req.contextValues.set(dbKey, db);
    const user = req.header.get("x-user");
    if (user) req.contextValues.set(userIdKey, user);
    return next(req);
  };
  transport = (user?: string) =>
    createRouterTransport(
      (router) => {
        router.service(CatalogService, catalogService(registry));
        router.service(LearningService, learningService({ registry, now: () => now, seed: () => seed++ }));
        router.service(AccountService, accountService({ registry, now: () => now }));
      },
      {
        router: { interceptors: [auth] },
        transport: {
          interceptors: [
            (next) => (req) => {
              if (user) req.header.set("x-user", user);
              return next(req);
            },
          ],
        },
      },
    );
  learning = createClient(LearningService, transport("u1"));
  anonymous = createClient(LearningService, transport());
  catalog = createClient(CatalogService, transport());
});
afterEach(() => db.close());

/** correctAnswer peeks at the server's state to answer the current question correctly, as a perfect student would. */
async function correctAnswer(session: Session): Promise<string> {
  const row = await getSession(db, await learnerFor(db, "u1"), session.id);
  const run = row!.state as RunState;
  return generateProblem(compiled, run.current!).canonical;
}

function question(session: Session | undefined) {
  if (session?.step.case !== "question") throw new Error(`expected a question, got ${session?.step.case}`);
  return session.step.value;
}

/** finish answers every question of a session: correctly while `right` says so. */
async function finish(session: Session, right: (i: number) => boolean = () => true): Promise<Session> {
  let s = session;
  while (s.step.case === "question") {
    const q = s.step.value;
    const response = right(q.index) ? await correctAnswer(s) : "this is wrong";
    s = (await learning.submitAnswer({ sessionId: s.id, index: q.index, response })).session!;
  }
  return s;
}

async function expectCode(p: Promise<unknown>, code: Code) {
  const err = await p.then(
    () => undefined,
    (e: unknown) => e,
  );
  expect(ConnectError.from(err).code).toBe(code);
}

/** placeKnowingUnits takes the course's diagnostic as a learner who knows its first `units` units and nothing after. */
async function placeKnowingUnits(units: number) {
  const knows = new Set(
    (await registry.course(COURSE))!.course.def.units.slice(0, units).flatMap((u) => u.modules.flatMap((m) => m.topics)),
  );
  const dash = await learning.getDashboard({ courseId: COURSE });
  let s = (await learning.startTask({ courseId: COURSE, task: dash.tasks[0] })).session!;
  while (s.step.case === "question") {
    const step = s.step.value;
    const row = await getSession(db, await learnerFor(db, "u1"), s.id);
    const topic = (row!.state as RunState).current!.topic;
    s = (
      await learning.submitAnswer(
        knows.has(topic)
          ? { sessionId: s.id, index: step.index, response: await correctAnswer(s) }
          : { sessionId: s.id, index: step.index, skip: true },
      )
    ).session!;
  }
}

async function skipToLessons() {
  await learning.chooseCourse({ courseId: COURSE });
  await learning.skipDiagnostic({ courseId: COURSE });
}

describe("strengthOf", () => {
  it("shades a learned topic by its whole repetitions, from 0 to the darkest", () => {
    expect([0, 0.9, 1.5, 3, 4.99, 12, -1].map(strengthOf)).toEqual([0, 0, 1, 3, 4, STRENGTHS - 1, 0]);
  });
});

describe("rereading", () => {
  it("returns a topic's lesson with its links, and worked examples chosen by a seed", async () => {
    await skipToLessons();
    const { tasks } = await learning.getDashboard({ courseId: COURSE, timeZone: "UTC" });
    const lesson = tasks.find((t) => t.kind.case === "lesson");
    if (lesson?.kind.case !== "lesson") throw new Error("no lesson");
    const topic = await learning.getTopic({ courseId: COURSE, topicId: lesson.kind.value.topicId });
    expect(topic.knowledgePoints.length).toBe(lesson.kind.value.knowledgePoints);
    expect(topic.status).toBe(TopicStatus.AVAILABLE);
    expect(topic.knowledgePoints[0]?.example?.solution?.values.en).toBeTruthy();
    expect(topic.dependents.length).toBeGreaterThan(0);
    await expectCode(learning.getTopic({ courseId: COURSE, topicId: "nope" }), Code.NotFound);
    await expectCode(anonymous.getTopic({ courseId: COURSE, topicId: lesson.kind.value.topicId }), Code.Unauthenticated);
  });

  it("lists finished sessions, newest first, and reopens them with their questions", async () => {
    await skipToLessons();
    expect((await learning.listSessions({ courseId: COURSE })).sessions).toEqual([]);
    const { tasks } = await learning.getDashboard({ courseId: COURSE, timeZone: "UTC" });
    const task = tasks.find((t) => t.kind.case === "lesson");
    const started = await learning.startTask({ courseId: COURSE, task });
    const done = await finish(started.session!);
    const { sessions } = await learning.listSessions({ courseId: COURSE });
    expect(sessions.map((s) => s.id)).toEqual([done.id]);
    expect(sessions[0]?.passed).toBe(true);
    expect(sessions[0]?.task?.kind.case).toBe("lesson");
    expect(Number(sessions[0]?.completedAt)).toBe(now);
    const reopened = await learning.getSession({ id: done.id });
    expect(reopened.session?.step.case === "result" && reopened.session.step.value.items.length).toBe(sessions[0]?.asked);
  });
});

describe("CatalogService", () => {
  it("lists courses and returns the outline of one", async () => {
    const { courses } = await catalog.listCourses({});
    expect(courses.map((c) => c.id)).toContain(COURSE);
    const { course } = await catalog.getCourse({ courseId: COURSE });
    expect(course?.topicCount).toBe(20);
    expect(course?.title?.values["zh-CN"]).toBe("代数基础");
    const topics = course?.units.flatMap((u) => u.modules.flatMap((m) => m.topics)) ?? [];
    expect(topics).toHaveLength(20);
    // Each topic names the topics of the course it builds on, and only those.
    const ids = new Set(topics.map((t) => t.id));
    expect(topics.some((t) => t.prerequisites.length > 0)).toBe(true);
    for (const t of topics) for (const p of t.prerequisites) expect(ids.has(p)).toBe(true);
    await expectCode(catalog.getCourse({ courseId: "nope" }), Code.NotFound);
  });
});

describe("courses of other subjects, references and the calculator", () => {
  // A second subject with one course, made from a course of mathematics, which requires two courses of mathematics,
  // one of them alongside, and one of a subject not served, and offers two references; a third is not offered. The
  // subject offers a scientific calculator, which mathematics does not.
  const sheet = (id: string, en: string, zh: string) => ({
    id,
    title: { en, "zh-CN": zh },
    body: { en: `$g = 9.8\\ \\mathrm{m/s^2}$ (${en})`, "zh-CN": `$g = 9.8\\ \\mathrm{m/s^2}$（${zh}）` },
  });
  const base = compiled.courses.get(COURSE)!;
  const other = {
    ...compiled,
    def: {
      ...compiled.def,
      id: "toy",
      calculator: "scientific" as const,
      references: [sheet("constants", "Constants", "常量"), sheet("unused", "Unused", "未用"), sheet("equations", "Equations", "公式")],
    },
    courses: new Map([
      [
        "toy-course",
        {
          ...base,
          def: {
            ...base.def,
            id: "toy-course",
            buildsOn: [],
            requires: [
              { subject: "math", course: "prealgebra" },
              { subject: "math", course: COURSE, alongside: true },
              { subject: "chemistry", course: "chemistry" },
            ],
            references: ["equations", "constants"],
          },
        },
      ],
    ]),
  };
  const both = async () => {
    const reg = await Registry.open([localGateway(compiled), localGateway(other)]);
    return createClient(
      CatalogService,
      createRouterTransport((router) => router.service(CatalogService, catalogService(reg))),
    );
  };

  it("names a course's requirements in other subjects, with their titles, in the list and the course", async () => {
    const client = await both();
    const expected = [
      {
        subjectId: "math",
        subjectTitle: { values: { en: "Mathematics", "zh-CN": "数学" } },
        courseId: "prealgebra",
        alongside: false,
      },
      { subjectId: "math", courseId: COURSE, courseTitle: { values: { "zh-CN": "代数基础" } }, alongside: true },
    ];
    const listed = (await client.listCourses({})).courses.find((c) => c.id === "toy-course");
    expect(listed?.requires).toMatchObject(expected);
    expect(listed?.requires[0]?.courseTitle?.values.en).toBe("Prealgebra");
    const { course } = await client.getCourse({ courseId: "toy-course" });
    expect(course?.requires).toMatchObject(expected);
    // A course without requirements lists none.
    expect((await client.getCourse({ courseId: COURSE })).course?.requires).toEqual([]);
  });

  it("lists a web-only subject to the web app alone", async () => {
    const reg = await Registry.open([localGateway(compiled), localGateway(other)]);
    const otherId = reg.listings[1]!.id;
    const client = (header?: string) =>
      createClient(
        CatalogService,
        createRouterTransport((router) => router.service(CatalogService, catalogService(reg, { webOnly: [otherId] })), {
          transport: {
            interceptors: [
              (next) => (req) => {
                if (header) req.header.set(CLIENT_HEADER, header);
                return next(req);
              },
            ],
          },
        }),
      );
    const app = await client().listCourses({});
    expect(app.subjects.map((s) => s.id)).not.toContain(otherId);
    expect(app.courses.some((c) => c.subjectId === otherId)).toBe(false);
    const web = await client("web").listCourses({});
    expect(web.subjects.map((s) => s.id)).toContain(otherId);
    expect(web.courses.some((c) => c.subjectId === otherId)).toBe(true);
  });

  it("returns the references a course offers, in its order and in both locales", async () => {
    const client = await both();
    const { references } = await client.listReferences({ courseId: "toy-course" });
    expect(references.map((r) => r.id)).toEqual(["equations", "constants"]);
    expect(references[0]?.title?.values).toMatchObject({ en: "Equations", "zh-CN": "公式" });
    expect(references[1]?.body?.values["zh-CN"]).toBe("$g = 9.8\\ \\mathrm{m/s^2}$（常量）");
    expect((await client.listReferences({ courseId: COURSE })).references).toEqual([]);
    await expectCode(client.listReferences({ courseId: "nope" }), Code.NotFound);
  });

  it("says which calculator a course offers, and none for one whose subject offers none", async () => {
    const client = await both();
    expect((await client.listCourses({})).courses.find((c) => c.id === "toy-course")?.calculator).toBe("scientific");
    expect((await client.getCourse({ courseId: "toy-course" })).course?.calculator).toBe("scientific");
    expect((await client.getCourse({ courseId: COURSE })).course?.calculator).toBe("");
  });
});

describe("LearningService", () => {
  it("requires a signed-in learner in their current course", async () => {
    await expectCode(anonymous.getProfile({}), Code.Unauthenticated);
    await expectCode(learning.getDashboard({ courseId: COURSE }), Code.FailedPrecondition);
    await expectCode(learning.chooseCourse({ courseId: "nope" }), Code.NotFound);
    await expectCode(learning.getProfile({ timeZone: "Mars/Olympus" }), Code.InvalidArgument);
  });

  it("offers the diagnostic first and places the learner from it", async () => {
    await learning.chooseCourse({ courseId: COURSE });
    const dash = await learning.getDashboard({ courseId: COURSE });
    expect(dash.diagnosed).toBe(false);
    expect(dash.tasks.map((t) => t.kind.case)).toEqual(["diagnostic"]);

    const { session } = await learning.startTask({ courseId: COURSE, task: dash.tasks[0] });
    const q = question(session);
    expect(q.canSkip).toBe(true);
    expect(q.feedback).toBe(false);
    // A learner who knows the first two units: answer correctly on integer and expression topics only.
    const knows = new Set((await registry.course(COURSE))!.course.def.units.slice(0, 2).flatMap((u) => u.modules.flatMap((m) => m.topics)));
    let s = session!;
    while (s.step.case === "question") {
      const step = s.step.value;
      const row = await getSession(db, await learnerFor(db, "u1"), s.id);
      const topic = (row!.state as RunState).current!.topic;
      const res = await learning.submitAnswer(
        knows.has(topic)
          ? { sessionId: s.id, index: step.index, response: await correctAnswer(s) }
          : { sessionId: s.id, index: step.index, skip: true },
      );
      expect(res.feedback).toBeUndefined();
      s = res.session!;
    }
    expect(s.step.case).toBe("result");
    const placed = s.step.case === "result" ? s.step.value.placed : 0;
    expect(placed).toBe(knows.size);

    const after = await learning.getDashboard({ courseId: COURSE });
    expect(after.diagnosed).toBe(true);
    expect(after.stats?.learned).toBe(knows.size);
    const firstLesson = after.tasks.find((t) => t.kind.case === "lesson");
    expect(firstLesson?.kind.case === "lesson" && firstLesson.kind.value.topicId).toBe("one-step-equations-addition");
    // A report that recommends no other course asks nothing: the course is kept without an answer.
    expect(after.report).toBeUndefined();
    expect(after.awaitingGuardian).toBe(false);
    expect(after.canDecide).toBe(true);
    expect((await currentCourse(db, await learnerFor(db, "u1"), COURSE))?.decided).toBe(true);

    // Another course of the subject has its own diagnostic, over the topics not placed yet.
    await learning.chooseCourse({ courseId: "prealgebra" });
    const other = await learning.getDashboard({ courseId: "prealgebra" });
    expect(other.diagnosed).toBe(false);
    const task = other.tasks[0]?.kind;
    const { topics, assumed } = (await registry.course("prealgebra"))!.planner.scope;
    const open = topics.filter((t) => !knows.has(t) && !assumed.has(t));
    const max = task?.case === "diagnostic" ? task.value.maxQuestions : 0;
    expect(max).toBeGreaterThanOrEqual(Math.min(open.length, defaultParams.diagnosticMinQuestions));
    expect(max).toBeLessThanOrEqual(open.length);
    await learning.skipDiagnostic({ courseId: "prealgebra" });
    expect((await learning.getDashboard({ courseId: "prealgebra" })).diagnosed).toBe(true);
    // One course of a subject is current; progress stays with the subject.
    await expectCode(learning.getDashboard({ courseId: COURSE }), Code.FailedPrecondition);
    expect((await learning.getProfile({ timeZone: "UTC" })).enrollments.map((e) => e.courseId)).toEqual(["prealgebra"]);
    await learning.chooseCourse({ courseId: COURSE });
    expect((await learning.getDashboard({ courseId: COURSE })).stats?.learned).toBe(knows.size);
    // The course sequence: the courses taken before, the current one, then those that follow, each unit by unit.
    const { courses, currentCourseId } = await learning.listCourseProgress({ courseId: COURSE });
    const ids = courses.map((c) => c.courseId);
    expect(currentCourseId).toBe(COURSE);
    expect(ids.slice(0, 2)).toEqual(["prealgebra", COURSE]);
    expect(ids.length).toBeGreaterThan(2);
    expect(ids.length).toBeLessThanOrEqual(5);
    // Another course of the subject reads from the same state.
    const before = await learning.getCourseProgress({ courseId: "prealgebra" });
    expect(before.topics.length).toBeGreaterThan(0);
    // Its forecast is what it still takes, as the dashboard's is for the current course.
    expect((await learning.getCourseProgress({ courseId: COURSE })).remainingXp).toBe(
      (await learning.getDashboard({ courseId: COURSE })).remainingXp,
    );
    const units = courses[1]?.units ?? [];
    expect(units.length).toBe((await registry.course(COURSE))!.course.def.units.length);
    expect(units.reduce((n, u) => n + u.total, 0)).toBe(courses[1]?.stats?.total);
    expect(units.reduce((n, u) => n + u.learned, 0)).toBe(courses[1]?.stats?.learned);
    expect(units[0]?.title?.values.en).toBeTruthy();
  });

  it("suggests the course a course builds on while its diagnostic is due and it needs more earlier topics than its own", async () => {
    await learning.chooseCourse({ courseId: "7th-grade-math" });
    const due = await learning.getDashboard({ courseId: "7th-grade-math" });
    const c = (await registry.course("7th-grade-math"))!;
    expect(due.foundations).toBeGreaterThan(c.course.topics.length);
    expect(due.startEarlier).toBe("6th-grade-math");
    await learning.skipDiagnostic({ courseId: "7th-grade-math" });
    expect((await learning.getDashboard({ courseId: "7th-grade-math" })).startEarlier).toBe("");

    // A course that needs fewer earlier topics than its own suggests none.
    await learning.chooseCourse({ courseId: COURSE });
    const own = await learning.getDashboard({ courseId: COURSE });
    expect(own.diagnosed).toBe(false);
    expect(own.startEarlier).toBe("");
  });

  it("promotes a learner who finishes a course into the next on their route, back toward the course set out for", async () => {
    await learning.chooseCourse({ courseId: "algebra-ii" });
    // Moving back to an earlier course keeps algebra-ii as the course set out for.
    await learning.chooseCourse({ courseId: COURSE });
    const back = await learning.listCourseProgress({ courseId: COURSE });
    expect(back.courses.map((c) => c.courseId)).toEqual([COURSE, "algebra-i", "geometry", "algebra-ii"]);

    // Knowing everything, the learner is placed in the whole course; the report waits for an answer first.
    const dash = await learning.getDashboard({ courseId: COURSE });
    const { session } = await learning.startTask({ courseId: COURSE, task: dash.tasks[0] });
    await finish(session!);
    const placed = await learning.getDashboard({ courseId: COURSE });
    expect(placed.courseId).toBe(COURSE);
    expect(placed.report?.recommended).toBe("algebra-i");
    // Finished, but a course follows: the learner is promoted once the report is answered, not congratulated.
    expect(placed.finished).toBe(false);
    await learning.keepCourse({ courseId: COURSE });

    const promoted = await learning.getDashboard({ courseId: COURSE });
    expect(promoted.courseId).toBe("algebra-i");
    expect(promoted.promotedFrom).toBe(COURSE);
    expect(promoted.finished).toBe(false);
    expect((await learning.getProfile({ timeZone: "UTC" })).enrollments.map((e) => e.courseId)).toEqual(["algebra-i"]);
    await expectCode(learning.getDashboard({ courseId: COURSE }), Code.FailedPrecondition);
    const on = await learning.listCourseProgress({ courseId: "algebra-i" });
    expect(on.courses.map((c) => c.courseId)).toEqual([COURSE, "algebra-i", "geometry", "algebra-ii", "precalculus"]);

    // Starting work in the new course settles the promotion.
    await learning.startTask({ courseId: "algebra-i", task: promoted.tasks[0] });
    expect((await learning.getDashboard({ courseId: "algebra-i" })).promotedFrom).toBe("");
  });

  it("holds a learner who does not choose their course while a report that recommends another waits for their guardian", async () => {
    await learning.chooseCourse({ courseId: COURSE });
    // The learner turns out a teen whom a guardian follows: the guardian chooses their course.
    const learnerId = await learnerFor(db, "u1");
    await setMarketLaunch(db, { country: "US", minorsOpen: true, updatedAt: new Date(now), updatedBy: "root" });
    await db.update(schema.learner).set({ band: "teen" }).where(eq(schema.learner.userId, "u1"));
    await createUser(db, "parent");
    await addGuardian(db, "parent", learnerId);

    // Knowing most of the course, the diagnostic recommends the course after it.
    await placeKnowingUnits(3);
    const held = await learning.getDashboard({ courseId: COURSE });
    expect(held.report?.recommended).toBe("algebra-i");
    expect(held.canDecide).toBe(false);
    expect(held.awaitingGuardian).toBe(true);
    expect(held.tasks.every((t) => t.kind.case === "review")).toBe(true);
    // No lesson starts meanwhile, though one is open.
    const c = (await registry.course(COURSE))!;
    const { state: s } = await loadState(db, learnerId, "math", initialState);
    const open = frontier(c.planner, s);
    expect(open.length).toBeGreaterThan(0);
    await expectCode(
      learning.startTask({ courseId: COURSE, task: { kind: { case: "lesson", value: { topicId: open[0]! } } } }),
      Code.FailedPrecondition,
    );
    await expectCode(learning.keepCourse({ courseId: COURSE }), Code.PermissionDenied);

    // The guardian sees the report waiting, on the list of learners and on the learner's dashboard, and answers it.
    const parentLearning = createClient(LearningService, transport("parent"));
    const parentAccount = createClient(AccountService, transport("parent"));
    const [listed] = (await parentAccount.listGuardedLearners({ timeZone: "UTC" })).learners;
    expect(listed?.enrollments.map((e) => [e.courseId, e.awaitingDecision])).toEqual([[COURSE, true]]);
    const seen = await parentLearning.getDashboard({ courseId: COURSE, learnerId });
    expect(seen.report?.recommended).toBe(held.report?.recommended);
    expect(seen.canDecide).toBe(true);
    expect(seen.awaitingGuardian).toBe(true);
    await parentLearning.keepCourse({ courseId: COURSE, learnerId });

    const free = await learning.getDashboard({ courseId: COURSE });
    expect(free.report).toBeUndefined();
    expect(free.awaitingGuardian).toBe(false);
    expect(free.tasks.some((t) => t.kind.case === "lesson")).toBe(true);
    const [after] = (await parentAccount.listGuardedLearners({ timeZone: "UTC" })).learners;
    expect(after?.enrollments[0]?.awaitingDecision).toBe(false);
  });

  it("holds a learner who chooses their course until they answer a report that recommends another", async () => {
    await learning.chooseCourse({ courseId: COURSE });
    await placeKnowingUnits(3);
    const placed = await learning.getDashboard({ courseId: COURSE });
    expect(placed.report?.recommended).toBe("algebra-i");
    expect(placed.canDecide).toBe(true);
    expect(placed.awaitingGuardian).toBe(false);
    expect(placed.tasks.every((t) => t.kind.case === "review")).toBe(true);
    const c = (await registry.course(COURSE))!;
    const { state: s } = await loadState(db, await learnerFor(db, "u1"), "math", initialState);
    const open = frontier(c.planner, s);
    expect(open.length).toBeGreaterThan(0);
    await expectCode(
      learning.startTask({ courseId: COURSE, task: { kind: { case: "lesson", value: { topicId: open[0]! } } } }),
      Code.FailedPrecondition,
    );
    await learning.keepCourse({ courseId: COURSE });
    const kept = await learning.getDashboard({ courseId: COURSE });
    expect(kept.report).toBeUndefined();
    expect(kept.tasks.some((t) => t.kind.case === "lesson")).toBe(true);
  });

  it("keeps a learner on the honors route only while they keep its pace", async () => {
    await learning.chooseCourse({ courseId: "integrated-math-i-honors" });
    await learning.chooseCourse({ courseId: "prealgebra" });
    const route = async () => (await learning.listCourseProgress({ courseId: "prealgebra" })).courses.map((c) => c.courseId);
    const honors = ["prealgebra", "integrated-math-i-honors", "integrated-math-ii-honors", "integrated-math-iii-honors"];
    expect(await route()).toEqual(honors);

    const c = (await registry.course("prealgebra"))!;
    const learnerId = await learnerFor(db, "u1");
    const lessons = async (n: number, passed: boolean) => {
      for (let i = 0; i < n; i++) {
        await appendTo(db, learnerId, c, { type: "lesson", at: now, topic: "composite-shapes", passed, asked: 2, correct: passed ? 2 : 0 });
      }
    };
    // Failing most lessons: the integrated route, the fallback of honors, which no longer leads to the honors course.
    await lessons(10, false);
    expect(await route()).toEqual([
      "integrated-math-i-honors",
      "prealgebra",
      "integrated-math-i",
      "integrated-math-ii",
      "integrated-math-iii",
    ]);
    // Learning quickly and passing every lesson leads back to the honors course.
    await lessons(20, true);
    expect(await route()).toEqual(honors);
  });

  it("starts middle school with Prealgebra only for a learner who keeps its pace", async () => {
    await learning.chooseCourse({ courseId: "5th-grade-math" });
    const next = async () => (await learning.listCourseProgress({ courseId: "5th-grade-math" })).courses.map((c) => c.courseId)[1];
    expect(await next()).toBe("6th-grade-math");
    const c = (await registry.course("5th-grade-math"))!;
    const learnerId = await learnerFor(db, "u1");
    const topic = c.course.topics.at(-1)!;
    for (let i = 0; i < 20; i++) {
      await appendTo(db, learnerId, c, { type: "lesson", at: now, topic, passed: true, asked: 2, correct: 2 });
    }
    expect(await next()).toBe("prealgebra");
  });

  it("follows the route of the course chosen, and offers the course before on it", async () => {
    await learning.chooseCourse({ courseId: "integrated-math-i-honors" });
    const honors = await learning.listCourseProgress({ courseId: "integrated-math-i-honors" });
    expect(honors.courses.map((c) => c.courseId)).toEqual([
      "integrated-math-i-honors",
      "integrated-math-ii-honors",
      "integrated-math-iii-honors",
      "ap-calculus-bc",
    ]);
    await learning.chooseCourse({ courseId: "integrated-math-i" });
    const plain = await learning.listCourseProgress({ courseId: "integrated-math-i" });
    expect(plain.courses.map((c) => c.courseId).slice(1)).toEqual([
      "integrated-math-i",
      "integrated-math-ii",
      "integrated-math-iii",
      "precalculus",
    ]);
  });

  it("retakes a diagnostic and resets a subject, keeping lessons' topics, XP and history as each says", async () => {
    await skipToLessons();
    const dash = await learning.getDashboard({ courseId: COURSE });
    const { session } = await learning.startTask({ courseId: COURSE, task: dash.tasks.find((t) => t.kind.case === "lesson")! });
    await finish(session!);
    const taught = await learning.getDashboard({ courseId: COURSE });
    expect(taught.stats?.learned).toBe(1);
    const xp = taught.xp?.total ?? 0;
    expect(xp).toBeGreaterThan(0);

    await learning.retakeDiagnostic({ courseId: COURSE });
    const retaken = await learning.getDashboard({ courseId: COURSE });
    expect(retaken.diagnosed).toBe(false);
    expect(retaken.tasks.map((t) => t.kind.case)).toEqual(["diagnostic"]);
    // Knowing everything, the learner is placed in the rest; retaking again forgets only what was placed.
    const diagnostic = await learning.startTask({ courseId: COURSE, task: retaken.tasks[0] });
    await finish(diagnostic.session!);
    const placed = await learning.getDashboard({ courseId: COURSE });
    expect(placed.stats?.learned).toBe(placed.stats?.total);
    expect(placed.report).toBeDefined();
    await learning.keepCourse({ courseId: COURSE });
    await learning.retakeDiagnostic({ courseId: COURSE });
    const again = await learning.getDashboard({ courseId: COURSE });
    expect(again.stats?.learned).toBe(1);
    expect(again.xp?.total).toBe(xp);
    expect(again.report).toBeUndefined();

    await learning.resetKnowledge({ subjectId: "math" });
    const reset = await learning.getDashboard({ courseId: COURSE });
    expect(reset.stats?.learned).toBe(0);
    expect(reset.tasks.map((t) => t.kind.case)).toEqual(["diagnostic"]);
    expect(reset.xp?.total).toBe(xp);
    expect((await learning.listSessions({ courseId: COURSE })).sessions.length).toBeGreaterThan(0);
    await expectCode(learning.resetKnowledge({ subjectId: "english" }), Code.NotFound);
  });

  it("lists every question of a quiz handed in, those left unanswered with their problems and solutions", async () => {
    const c = (await registry.course(COURSE))!;
    const state = c.course.topics
      .slice(0, 12)
      .reduce(
        (s, topic, i) => applyEvent(c.ctx, s, { type: "lesson", at: now - (30 - i) * DAY, topic, passed: true, asked: 5, correct: 5 }),
        initialState,
      );
    const rng = createRng(1);
    const run = startRun(c, { kind: "quiz" }, state, now, rng);
    expect(run.kind === "quiz" && run.topics.length).toBeGreaterThan(2);
    if (run.kind !== "quiz") return;
    // The first question is answered, the third opened and left, the rest never opened.
    const first = await answerRun(c, run, state, "", false, now + 10_000, rng);
    const opened = openQuizQuestion(c, first.run as never, 2, now + 20_000, rng);
    const done = finishQuiz(c, opened as never, state, now + 30_000, rng).run;
    const step = (await sessionMessage(c, "s", done, state)).step;
    expect(step?.case).toBe("result");
    if (step?.case !== "result") return;
    const items = step.value.items!;
    expect(new Set(items.map((i) => i.question)).size).toBe(run.topics.length);
    expect(step.value.unanswered).toBe(run.topics.length - 1);
    const left = items.filter((i) => i.unanswered);
    expect(new Set(left.map((i) => i.question))).toEqual(new Set(run.topics.map((_, i) => i).filter((i) => i !== 0)));
    expect(left.every((i) => !i.correct && i.response === "" && i.problem && i.answer !== undefined)).toBe(true);
    expect(items.find((i) => i.question === 0)?.unanswered).toBe(false);
  });

  it("starts a practice-only lesson with practice, unless the learner failed it", async () => {
    const c = (await registry.course("sat-math-prep"))!;
    const topic = c.course.topics.find((t) => t.includes("-exam-"))!;
    const intro = async (state: LearnerState) => {
      const run = startRun(c, { kind: "lesson", topic }, state, now, createRng(1));
      const step = (await sessionMessage(c, "s", run, state)).step;
      return step?.case === "question" ? step.value.intro : undefined;
    };
    expect(await intro(initialState)).toBeUndefined();
    const failed = applyEvent(c.ctx, initialState, { type: "lesson", at: now, topic, passed: false, asked: 5, correct: 1 });
    expect((await intro(failed))?.example?.answer).not.toBe("");
  });

  it("teaches a lesson knowledge point by knowledge point and awards its XP", async () => {
    await skipToLessons();
    const dash = await learning.getDashboard({ courseId: COURSE, timeZone: "Asia/Shanghai" });
    const lesson = dash.tasks.find((t) => t.kind.case === "lesson")!;
    expect(lesson.kind.case === "lesson" && lesson.kind.value.topicId).toBe("integers-and-opposites");

    const { session } = await learning.startTask({ courseId: COURSE, task: lesson });
    const q = question(session);
    expect(q.intro?.index).toBe(0);
    expect(q.intro?.example?.answer).not.toBe("");
    expect(q.lesson).toMatchObject({ knowledgePoint: 0, streak: 0, needed: 2 });

    // Resuming returns the same session, whatever task is asked for.
    const again = await learning.startTask({ courseId: COURSE, task: dash.tasks[1] });
    expect(again.session?.id).toBe(session!.id);
    expect((await learning.getDashboard({ courseId: COURSE })).active?.id).toBe(session!.id);

    // A correct answer gets feedback; the second question has no intro.
    const first = await learning.submitAnswer({ sessionId: session!.id, index: 0, response: await correctAnswer(session!) });
    expect(first.feedback).toMatchObject({ correct: true });
    expect(question(first.session).intro).toBeUndefined();
    expect(question(first.session).lesson?.streak).toBe(1);
    // A stale index is rejected.
    await expectCode(learning.submitAnswer({ sessionId: session!.id, index: 0, response: "1" }), Code.FailedPrecondition);
    // A wrong answer reveals the answer and the solution.
    const wrong = await learning.submitAnswer({ sessionId: session!.id, index: 1, response: "this is wrong" });
    expect(wrong.feedback?.correct).toBe(false);
    expect(wrong.feedback?.answer).not.toBe("");
    expect(wrong.feedback?.solution?.values.en).not.toBe("");

    const done = await finish(wrong.session!);
    // One slip in five or fewer earns the lesson's full XP, its price.
    const price = compiled.topics.get("integers-and-opposites")!.xp;
    expect(done.step.case === "result" && done.step.value).toMatchObject({ passed: true, xp: price });
    const after = await learning.getDashboard({ courseId: COURSE, timeZone: "Asia/Shanghai" });
    expect(after.active).toBeUndefined();
    expect(after.xp).toMatchObject({ total: price, today: price });
    expect(after.xp?.days).toHaveLength(14);
    expect(after.stats?.learned).toBe(1);
  });

  it("lets a lesson question be skipped with I don't know, counted as wrong and showing the solution", async () => {
    await skipToLessons();
    const dash = await learning.getDashboard({ courseId: COURSE });
    const { session } = await learning.startTask({ courseId: COURSE, task: dash.tasks.find((t) => t.kind.case === "lesson")! });
    expect(question(session).canSkip).toBe(true);
    const skipped = await learning.submitAnswer({ sessionId: session!.id, index: 0, response: "", skip: true });
    expect(skipped.feedback).toMatchObject({ correct: false });
    expect(skipped.feedback?.answer).not.toBe("");
    expect(skipped.feedback?.solution?.values.en).not.toBe("");
    expect(question(skipped.session).lesson).toMatchObject({ knowledgePoint: 0, streak: 0 });
  });

  it("only starts offered tasks", async () => {
    await skipToLessons();
    const task = { kind: { case: "lesson" as const, value: { topicId: "two-step-equations" } } };
    await expectCode(learning.startTask({ courseId: COURSE, task }), Code.FailedPrecondition);
    await expectCode(learning.startTask({ courseId: COURSE, task: { kind: { case: "diagnostic", value: {} } } }), Code.FailedPrecondition);
  });

  it("fails a lesson after repeated mistakes and holds the topic back until its prerequisites are reviewed", async () => {
    await skipToLessons();
    const lessonTask = async () => (await learning.getDashboard({ courseId: COURSE })).tasks.find((t) => t.kind.case === "lesson")!;
    const first = await learning.startTask({ courseId: COURSE, task: await lessonTask() });
    await finish(first.session!);
    now += 10 * 60_000;

    const next = await lessonTask();
    const topicId = next.kind.case === "lesson" ? next.kind.value.topicId : "";
    const { session } = await learning.startTask({ courseId: COURSE, task: next });
    const done = await finish(session!, () => false);
    expect(done.step.case === "result" && done.step.value).toMatchObject({ passed: false, xp: 0, asked: 3 });
    const status = async () => (await learning.getCourseProgress({ courseId: COURSE })).topics.find((t) => t.topicId === topicId)?.status;
    expect(await status()).toBe(TopicStatus.FAILED);
    expect(
      (await learning.getDashboard({ courseId: COURSE })).tasks.some((t) => t.kind.case === "lesson" && t.kind.value.topicId === topicId),
    ).toBe(false);
  });

  it("reviews a topic once it is due, and the log replays to the stored state", async () => {
    await skipToLessons();
    const dash = await learning.getDashboard({ courseId: COURSE });
    const { session } = await learning.startTask({ courseId: COURSE, task: dash.tasks.find((t) => t.kind.case === "lesson") });
    await finish(session!);

    now += 2 * DAY;
    const later = await learning.getDashboard({ courseId: COURSE });
    expect(later.stats?.due).toBe(1);
    const review = later.tasks.find((t) => t.kind.case === "review")!;
    expect(review.kind.case === "review" && review.kind.value.covers).toEqual(["integers-and-opposites"]);
    const started = await learning.startTask({ courseId: COURSE, task: review });
    expect(question(started.session).total).toBe(3);
    // A wrong answer adds a question.
    const done = await finish(started.session!, (i) => i !== 1);
    expect(done.step.case === "result" && done.step.value).toMatchObject({ passed: true, correct: 3, asked: 4 });
    expect(done.step.case === "result" && done.step.value.items.map((i) => i.correct)).toEqual([true, false, true, true]);
    expect((await learning.getDashboard({ courseId: COURSE })).stats?.due).toBe(0);

    const learnerId = await learnerFor(db, "u1");
    const stored = await loadState(db, learnerId, "math", initialState);
    expect(stored.seq).toBe(3);
    expect(replay((await registry.subject("math"))!.ctx, await events(db, learnerId, "math"), initialState)).toEqual(stored.state);
  });

  it("asks a multistep problem of a lesson part by part, as one question", async () => {
    // Placed knowing everything but one topic, whose second knowledge point is a multistep problem in three parts.
    const course = "prealgebra";
    await learning.chooseCourse({ courseId: course });
    const known = [...compiled.topics.keys()].filter((id) => id !== "composite-shapes");
    const c = (await registry.course(course))!;
    await appendTo(db, await learnerFor(db, "u1"), c, { type: "placed", at: now, course, known, tested: known });
    // The report recommends a later course; the learner keeps this one.
    await learning.keepCourse({ courseId: course });
    const dash = await learning.getDashboard({ courseId: course });
    const lesson = dash.tasks.find((t) => t.kind.case === "lesson" && t.kind.value.topicId === "composite-shapes")!;
    let s = (await learning.startTask({ courseId: course, task: lesson })).session!;
    const parts: { part: number; intro: boolean; example?: number }[] = [];
    while (s.step.case === "question") {
      const q = s.step.value;
      if (q.problem?.parts) parts.push({ part: q.problem.part, intro: q.intro !== undefined, example: q.intro?.example?.problem?.part });
      s = (await learning.submitAnswer({ sessionId: s.id, index: q.index, response: await correctAnswer(s) })).session!;
    }
    // The knowledge point's intro comes before the first part only, and its worked example is shown through its last part.
    expect(parts.slice(0, 3)).toEqual([
      { part: 1, intro: true, example: 3 },
      { part: 2, intro: false },
      { part: 3, intro: false },
    ]);
    expect(s.step.case === "result" && s.step.value).toMatchObject({ passed: true });
  });

  it("summarizes the profile", async () => {
    await skipToLessons();
    const { enrollments, xp } = await learning.getProfile({ timeZone: "UTC" });
    expect(enrollments).toHaveLength(1);
    expect(enrollments[0]).toMatchObject({ courseId: COURSE, stats: { learned: 0, total: 20, due: 0 } });
    expect(xp).toMatchObject({ total: 0, today: 0 });
  });
});

describe("retired courses", () => {
  // A copy of the subject in which Prealgebra is retired.
  const retired = {
    ...compiled,
    courses: new Map(
      [...compiled.courses].map(([id, c]) => [id, id === "prealgebra" ? { ...c, def: { ...c.def, retired: true } } : c] as const),
    ),
  };

  it("lists a retired course as such, and lets only its own learners choose it", async () => {
    const reg = await Registry.open([localGateway(retired)]);
    const transport = createRouterTransport((router) => router.service(CatalogService, catalogService(reg)));
    const auth: Interceptor = (next) => (req) => {
      req.contextValues.set(dbKey, db);
      req.contextValues.set(userIdKey, "u1");
      return next(req);
    };
    const client = createClient(
      LearningService,
      createRouterTransport(
        (router) => router.service(LearningService, learningService({ registry: reg, now: () => now, seed: () => seed++ })),
        { router: { interceptors: [auth] } },
      ),
    );
    const listed = (await createClient(CatalogService, transport).listCourses({})).courses;
    expect(listed.find((c) => c.id === "prealgebra")?.retired).toBe(true);
    expect(listed.find((c) => c.id === COURSE)?.retired).toBe(false);

    await expectCode(client.chooseCourse({ courseId: "prealgebra" }), Code.FailedPrecondition);
    // A learner already in the course keeps it: choosing it again changes nothing.
    await learning.chooseCourse({ courseId: "prealgebra" });
    await client.chooseCourse({ courseId: "prealgebra" });
  });
});
