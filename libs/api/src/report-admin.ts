// The methods of AdminService that read and resolve learners' reports of the content, and that show and end the
// sessions granted to programs such as the admin command line (docs/admin.md §7, §8).

import { Code, ConnectError, type HandlerContext, type ServiceImpl } from "@connectrpc/connect";
import {
  cliSessions,
  countReports,
  type Db,
  getReport,
  listReports,
  logChange,
  type ReportFilter,
  type ReportGrouping,
  type ReportKind,
  type ReportRow,
  type ReportStatus,
  type ReportStep,
  reportersOf,
  resolveReports,
  revokeCliSession,
  schema,
} from "@ga/db";
import type { AdminService, ReportFilter as FilterMessage } from "@ga/proto/admin/v1/admin_pb";
import { eq } from "drizzle-orm";

import type { Registry } from "./registry.ts";
import { currentStep, REPORT_KINDS, REPORT_STATUSES, REPORT_STEPS } from "./reports.ts";

/** ReportMethods are the methods of AdminService about reports, sessions of programs, and who is signed in. */
export type ReportMethods = Pick<
  ServiceImpl<typeof AdminService>,
  "whoAmI" | "listReports" | "countReports" | "getReport" | "resolveReports" | "listCliSessions" | "revokeCliSession"
>;

const GROUPINGS: readonly ReportGrouping[] = ["subject", "course", "topic", "kind", "step", "target", "status"];

/** oneOf checks a value against the values allowed, an empty value allowing any. */
function oneOf<T extends string>(what: string, value: string, allowed: readonly T[]): T | undefined {
  if (!value) return undefined;
  if (!allowed.includes(value as T)) throw new ConnectError(`${what} is one of ${allowed.join(", ")}`, Code.InvalidArgument);
  return value as T;
}

/** filterOf checks a filter of the API. */
function filterOf(f: FilterMessage | undefined): ReportFilter {
  if (!f) return {};
  const status = oneOf<ReportStatus>("status", f.status, REPORT_STATUSES);
  const kind = oneOf<ReportKind>("kind", f.kind, REPORT_KINDS);
  const step = oneOf<ReportStep>("step", f.step, REPORT_STEPS);
  return {
    ...(status && { status }),
    ...(kind && { kind }),
    ...(step && { step }),
    ...(f.subjectId && { subjectId: f.subjectId }),
    ...(f.courseId && { courseId: f.courseId }),
    ...(f.topicId && { topicId: f.topicId }),
    ...(f.target && { target: f.target }),
    ...(f.since > 0n && { since: new Date(Number(f.since)) }),
  };
}

const bounded = (n: number, fallback: number, max: number) => (n <= 0 ? fallback : Math.min(n, max));

/** reportMessage converts a report, with how many reports its target has. */
const reportMessage = (r: ReportRow, reports: number) => ({
  id: r.id,
  subjectId: r.subjectId,
  courseId: r.courseId,
  topicId: r.topicId,
  step: r.step,
  target: r.target,
  kind: r.kind,
  comment: r.comment,
  status: r.status,
  note: r.note,
  commit: r.commit,
  version: r.version,
  createdAt: BigInt(r.createdAt.getTime()),
  resolvedAt: BigInt(r.resolvedAt?.getTime() ?? 0),
  reports,
  learner: r.learnerId !== null,
});

/** reportMethods implements the methods about reports; admin checks the role and fails otherwise. */
export function reportMethods(
  registry: Registry | undefined,
  admin: (ctx: HandlerContext) => Promise<{ db: Db; userId: string; at: Date }>,
): ReportMethods {
  return {
    async whoAmI(_req, ctx) {
      const { db, userId } = await admin(ctx);
      const [u] = await db.select({ email: schema.user.email }).from(schema.user).where(eq(schema.user.id, userId));
      return { userId, email: u?.email ?? "" };
    },

    async listReports(req, ctx) {
      const { db } = await admin(ctx);
      const page = await listReports(db, filterOf(req.filter), bounded(req.limit, 50, 200), req.cursor);
      const counts = await reportersOf(
        db,
        page.reports.map((r) => r.target),
      );
      return { reports: page.reports.map((r) => reportMessage(r, counts.get(r.target) ?? 1)), next: page.next };
    },

    async countReports(req, ctx) {
      const { db } = await admin(ctx);
      const by = oneOf<ReportGrouping>("by", req.by || "topic", GROUPINGS)!;
      return { counts: await countReports(db, filterOf(req.filter), by, bounded(req.limit, 50, 500)) };
    },

    async getReport(req, ctx) {
      const { db } = await admin(ctx);
      const r = await getReport(db, req.id);
      if (!r) throw new ConnectError("no such report", Code.NotFound);
      const counts = await reportersOf(db, [r.target]);
      return {
        report: reportMessage(r, counts.get(r.target) ?? 1),
        shown: JSON.stringify(r.snapshot),
        now: registry ? await currentStep(registry, r) : "",
      };
    },

    async resolveReports(req, ctx) {
      const { db, userId, at } = await admin(ctx);
      const status = oneOf<ReportStatus>("status", req.status, REPORT_STATUSES);
      if (!status) throw new ConnectError(`status is one of ${REPORT_STATUSES.join(", ")}`, Code.InvalidArgument);
      if (req.ids.length === 0 || req.ids.length > 200) throw new ConnectError("name 1 to 200 reports", Code.InvalidArgument);
      const rows = await resolveReports(db, req.ids, { status, note: req.note.trim(), commit: req.commit.trim(), by: userId, at });
      for (const r of rows)
        await logChange(db, {
          actor: userId,
          action: `report.${status}`,
          target: r.id,
          detail: `${r.target}${r.commit ? ` commit=${r.commit}` : ""}`,
          at,
        });
      return { resolved: rows.map((r) => r.id) };
    },

    async listCliSessions(_req, ctx) {
      const { db } = await admin(ctx);
      const sessions = await cliSessions(db);
      return {
        sessions: sessions.map((s) => ({
          id: s.id,
          client: s.client,
          email: s.email,
          createdAt: BigInt(s.createdAt.getTime()),
          lastUsedAt: BigInt(s.updatedAt.getTime()),
          expiresAt: BigInt(s.expiresAt.getTime()),
        })),
      };
    },

    async revokeCliSession(req, ctx) {
      const { db, userId, at } = await admin(ctx);
      if (!(await revokeCliSession(db, req.id))) throw new ConnectError("no such session", Code.NotFound);
      await logChange(db, { actor: userId, action: "cli.revoke", target: req.id, at });
      return {};
    },
  };
}
