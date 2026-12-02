import type { MessageInitShape } from "@bufbuild/protobuf";
import { Code, ConnectError, createClient, createRouterTransport, type Interceptor } from "@connectrpc/connect";
import { compileSubject, type SubjectDef, same, t } from "@ga/content";
import { type Db, deleteUserData, exportLearner, grantAdmin, schema } from "@ga/db";
import { createTestDb, createUser } from "@ga/db/testing";
import { AdminService } from "@ga/proto/admin/v1/admin_pb";
import { LearningService, type ReportContentRequestSchema, type Session } from "@ga/proto/learning/v1/learning_pb";
import { eq } from "drizzle-orm";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { adminService } from "./admin.ts";
import { dbKey, userIdKey } from "./context.ts";
import { learningService } from "./learning.ts";
import { localGateway, Registry } from "./registry.ts";
import { REPORTS_PER_DAY } from "./reports.ts";
import { RETENTION, runRetention } from "./retention.ts";

const def: SubjectDef = {
  id: "report-test",
  title: t("Reports", "报告"),
  mark: "R",
  hue: 30,
  checkers: [],
  topics: [
    {
      id: "adding",
      title: t("Adding", "加法"),
      summary: t("Adding", "加法"),
      prerequisites: [],
      encompasses: [],
      xp: 10,
      knowledgePoints: [
        {
          id: "kp",
          title: t("Add one", "加一"),
          explanation: t("Add one to a number.", "给一个数加一。"),
          generate: (rng) => {
            const n = rng.int(1, 9);
            return {
              prompt: same(`${n} + 1?`),
              answer: { checker: "text", expected: [String(n + 1)], input: { kind: "text" } },
              solution: same(`${n} + 1 = ${n + 1}`),
              canonical: String(n + 1),
              wrong: ["0"],
            };
          },
        },
      ],
    },
  ],
  courses: [
    {
      id: "report-course",
      title: t("Reports", "报告"),
      description: t("Reports", "报告"),
      units: [{ title: t("Unit", "单元"), modules: [{ title: t("Module", "模块"), topics: ["adding"] }] }],
    },
  ],
};
const registry = await Registry.open([localGateway(compileSubject(def))]);
const COURSE = "report-course";

let db: Db & { close(): Promise<void> };
let now: number;

const interceptor =
  (userId: string): Interceptor =>
  (next) =>
  (req) => {
    req.contextValues.set(dbKey, db);
    req.contextValues.set(userIdKey, userId);
    return next(req);
  };

const learningFor = (userId: string) =>
  createClient(
    LearningService,
    createRouterTransport(
      (router) => router.service(LearningService, learningService({ registry, now: () => now, seed: () => 7, version: "abc123" })),
      { router: { interceptors: [interceptor(userId)] } },
    ),
  );

const forms = { put: async () => {}, get: async () => undefined, delete: async () => {} };
const adminFor = (userId: string) =>
  createClient(
    AdminService,
    createRouterTransport(
      (router) =>
        router.service(
          AdminService,
          adminService({ now: () => now, forms, notify: async () => {}, aiKeysSecret: "x".repeat(32), registry }),
        ),
      { router: { interceptors: [interceptor(userId)] } },
    ),
  );

let learning: ReturnType<typeof learningFor>;
let admin: ReturnType<typeof adminFor>;

beforeEach(async () => {
  db = await createTestDb();
  await createUser(db, "u1");
  await createUser(db, "boss");
  await grantAdmin(db, "boss", null, new Date(0));
  now = Date.UTC(2026, 11, 1, 8);
  learning = learningFor("u1");
  admin = adminFor("boss");
  await learning.chooseCourse({ courseId: COURSE });
  await learning.skipDiagnostic({ courseId: COURSE });
});
afterEach(() => db.close());

async function startLesson(): Promise<Session> {
  const { tasks } = await learning.getDashboard({ courseId: COURSE, timeZone: "UTC" });
  const task = tasks.find((x) => x.kind.case === "lesson");
  if (!task) throw new Error("no lesson");
  return (await learning.startTask({ courseId: COURSE, task })).session!;
}

const report = (fields: Omit<MessageInitShape<typeof ReportContentRequestSchema>, "$typeName">) =>
  learning.reportContent({ courseId: COURSE, kind: "unclear", ...fields });

const error = (p: Promise<unknown>) => p.then(() => undefined).catch((e: unknown) => ConnectError.from(e));

describe("reports", () => {
  it("rebuilds what was shown of each step, and keeps one open report per learner and step", async () => {
    const session = await startLesson();
    const explained = await report({ step: "explanation", sessionId: session.id, knowledgePoint: 0, comment: "  Too short.  " });
    const example = await report({ step: "example", sessionId: session.id, knowledgePoint: 0, kind: "typo" });
    const asked = await report({ step: "question", sessionId: session.id, index: 0, kind: "wrong-content" });

    const [first] = await db.select().from(schema.contentReport).where(eq(schema.contentReport.id, explained.reportId));
    expect(first).toMatchObject({
      step: "explanation",
      target: `${COURSE}/adding/0/explanation`,
      topicId: "adding",
      subjectId: "report-test",
      comment: "Too short.",
      version: "abc123",
    });
    expect(first?.snapshot).toMatchObject({
      lesson: { title: { values: { en: "Add one" } }, explanation: { values: { en: "Add one to a number." } } },
    });
    const shown = await admin.getReport({ id: example.reportId });
    expect(shown.report?.target).toMatch(new RegExp(`^${COURSE}/adding/0/example/\\d+$`));
    expect(JSON.parse(shown.shown)).toMatchObject({ example: { problem: {}, solution: {} } });
    expect(JSON.parse(shown.now)).toMatchObject(JSON.parse(shown.shown));

    // Answered wrongly, the question is reported with the response and its verdict; reported again, the open report changes.
    const q = await admin.getReport({ id: asked.reportId });
    expect(JSON.parse(q.shown)).not.toHaveProperty("response");
    await learning.submitAnswer({ sessionId: session.id, index: 0, response: "0" });
    const again = await report({ step: "question", sessionId: session.id, index: 0, kind: "wrong-verdict", comment: "I was right" });
    expect(again.reportId).toBe(asked.reportId);
    const verdict = await admin.getReport({ id: asked.reportId });
    expect(verdict.report).toMatchObject({ kind: "wrong-verdict", comment: "I was right", step: "question", reports: 1, learner: true });
    expect(JSON.parse(verdict.shown)).toMatchObject({ response: "0", correct: false, answer: { solution: {} }, problem: {} });

    // A topic's page places a worked example by its seed, and a step not shown is refused.
    const page = await report({ step: "example", topicId: "adding", knowledgePoint: 0, exampleSeed: 4 });
    expect((await admin.getReport({ id: page.reportId })).report?.target).toBe(`${COURSE}/adding/0/example/5`);
    expect((await error(report({ step: "question", sessionId: session.id, index: 9 })))?.code).toBe(Code.NotFound);
    expect((await error(report({ step: "explanation", sessionId: session.id, knowledgePoint: 3 })))?.code).toBe(Code.NotFound);
    expect((await error(report({ step: "question", sessionId: session.id, kind: "rude" })))?.code).toBe(Code.InvalidArgument);
    expect((await error(report({ step: "explanation", sessionId: session.id, comment: "x".repeat(501) })))?.code).toBe(
      Code.InvalidArgument,
    );
    // Another learner cannot report a step of this session.
    await createUser(db, "u2");
    const other = learningFor("u2");
    await other.chooseCourse({ courseId: COURSE });
    expect(
      (await error(other.reportContent({ courseId: COURSE, step: "question", sessionId: session.id, index: 0, kind: "other" })))?.code,
    ).toBe(Code.NotFound);
  });

  it("bounds the reports a learner makes in a day", async () => {
    const session = await startLesson();
    for (let i = 0; i < REPORTS_PER_DAY; i++) await report({ step: "example", topicId: "adding", knowledgePoint: 0, exampleSeed: i });
    const e = await error(report({ step: "explanation", sessionId: session.id }));
    expect(e).toMatchObject({ code: Code.ResourceExhausted, rawMessage: "today's reports are used up; come back tomorrow" });
    now += 25 * 3600_000;
    await report({ step: "explanation", sessionId: session.id });
  });

  it("lists, counts and resolves reports, and thanks the learner for one fixed", async () => {
    const session = await startLesson();
    const a = await report({ step: "explanation", sessionId: session.id, kind: "typo" });
    now += 1000;
    const b = await report({ step: "question", sessionId: session.id, index: 0, kind: "wrong-content" });
    now += 1000;
    await report({ step: "example", topicId: "adding", knowledgePoint: 0, exampleSeed: 1, kind: "typo" });

    const first = await admin.listReports({ filter: { status: "open" }, limit: 2 });
    expect(first.reports.map((r) => r.step)).toEqual(["example", "question"]);
    const rest = await admin.listReports({ filter: { status: "open" }, limit: 2, cursor: first.next });
    expect(rest).toMatchObject({ reports: [{ id: a.reportId }], next: "" });
    expect((await admin.listReports({ filter: { kind: "typo" } })).reports).toHaveLength(2);
    expect((await admin.countReports({ filter: {}, by: "kind" })).counts).toEqual([
      expect.objectContaining({ key: "typo", count: 2 }),
      expect.objectContaining({ key: "wrong-content", count: 1 }),
    ]);
    expect((await error(admin.listReports({ filter: { status: "closed" } })))?.code).toBe(Code.InvalidArgument);
    expect((await error(adminFor("u1").listReports({})))?.code).toBe(Code.NotFound);

    const resolved = await admin.resolveReports({
      ids: [b.reportId, "nope"],
      status: "fixed",
      note: "Solution fixed.",
      commit: "deadbeef",
    });
    expect(resolved.resolved).toEqual([b.reportId]);
    await admin.resolveReports({ ids: [a.reportId], status: "wontfix", note: "Reads well." });
    expect((await admin.getReport({ id: b.reportId })).report).toMatchObject({ status: "fixed", commit: "deadbeef" });
    expect((await admin.listLog({ kind: "report" })).entries.map((e) => e.action).sort()).toEqual(["report.fixed", "report.wontfix"]);

    const fixed = await learning.listFixedReports({});
    expect(fixed.reports).toEqual([
      expect.objectContaining({
        id: b.reportId,
        step: "question",
        place: expect.objectContaining({ values: expect.objectContaining({ en: "Adding" }) }),
      }),
    ]);
    await learning.dismissFixedReports({ ids: [b.reportId] });
    expect((await learning.listFixedReports({})).reports).toEqual([]);
  });

  it("clears comments 180 days after a report is resolved, and at once when the learner's account goes", async () => {
    const session = await startLesson();
    const a = await report({ step: "explanation", sessionId: session.id, comment: "Hard to follow" });
    const b = await report({ step: "question", sessionId: session.id, index: 0, comment: "Odd numbers" });
    await admin.resolveReports({ ids: [a.reportId], status: "fixed" });
    const comment = async (id: string) => (await admin.getReport({ id })).report?.comment;
    now += RETENTION.reportComments + 1000;
    const forms = { put: async () => {}, get: async () => undefined, delete: async () => {} };
    expect((await runRetention(db, now, { forms, notify: async () => {} })).comments).toBe(1);
    expect(await comment(a.reportId)).toBe("");
    expect(await comment(b.reportId)).toBe("Odd numbers");
    // The learner's copy of their data holds their reports.
    const [mine] = await db.select().from(schema.learner).where(eq(schema.learner.userId, "u1"));
    const copy = await exportLearner(db, mine!.id);
    expect(copy.reports).toEqual(expect.arrayContaining([expect.objectContaining({ kind: "unclear", comment: "Odd numbers" })]));
    await deleteUserData(db, "u1");
    expect((await admin.getReport({ id: b.reportId })).report).toMatchObject({ comment: "", learner: false });
  });
});
