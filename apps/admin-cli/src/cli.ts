import type { MessageInitShape } from "@bufbuild/protobuf";
import { type Client, createClient, type Interceptor } from "@connectrpc/connect";
import { createConnectTransport } from "@connectrpc/connect-web";
import {
  AdminService,
  CliSessionSchema,
  ContentReportSchema,
  GetCostsResponseSchema,
  LogEntrySchema,
  PreviewTopicResponseSchema,
  ReportCountSchema,
  type ReportFilterSchema,
  RouteSchema,
  TryProblemResponseSchema,
} from "@ga/proto/admin/v1/admin_pb";

import { type Parsed, parseCommandLine, parseInteger, parseSince } from "./args.ts";
import { type LoginIo, pollForToken, requestDeviceCode, SESSION_LIFE, signOut } from "./auth.ts";
import {
  type AccessToken,
  accessPath,
  accessToken,
  type Credential,
  configPath,
  getCredential,
  resolveApi,
  setCredential,
} from "./config.ts";
import { authError, CliError, EXIT, type ExitCode, toCliError, usageError } from "./errors.ts";
import { type Printed, plain, render, renderError } from "./output.ts";
import { findRepoRoot, findSources, idOfTarget } from "./source.ts";
import { commandHelp, GROUPS, mainHelp, SPECS } from "./specs.ts";

/** Io is everything the command line reaches outside itself, injectable for tests. */
export interface Io extends LoginIo {
  readonly env: Readonly<Record<string, string | undefined>>;
  readonly home: string;
  readonly cwd: string;
  readonly stdout: (text: string) => void;
  readonly stderr: (text: string) => void;
  /** openBrowser opens a URL in the user's browser; failures are ignored. */
  readonly openBrowser: (url: string) => void;
}

/** Admin is a client of the admin service. */
export type Admin = Client<typeof AdminService>;

/** Context is what a command runs with. */
interface Context {
  readonly parsed: Parsed;
  readonly io: Io;
  readonly api: string;
  readonly config: string;
  /** access is the Access service token sent with calls of the admin service, if any. */
  readonly access: AccessToken | undefined;
  /** admin returns a client signed in with the stored token, failing when there is none or it has expired. */
  readonly admin: () => Admin;
  /** emit prints one JSON line at once, ahead of the result. */
  readonly emit: (value: unknown) => void;
}

/**
 * adminClient makes a client of the admin service at an API URL sending a bearer token and, where the edge asks for one,
 * a Cloudflare Access service token.
 */
export function adminClient(fetch: typeof globalThis.fetch, api: string, token: string, access?: AccessToken): Admin {
  const bearer: Interceptor = (next) => (req) => {
    req.header.set("authorization", `Bearer ${token}`);
    if (access) {
      req.header.set("cf-access-client-id", access.client_id);
      req.header.set("cf-access-client-secret", access.client_secret);
    }
    return next(req);
  };
  return createClient(AdminService, createConnectTransport({ baseUrl: `${api}/api/rpc`, fetch, interceptors: [bearer] }));
}

/** storedCredential returns the stored credential of the API, failing when there is none or it has expired. */
function storedCredential(io: Io, config: string, api: string): Credential {
  const credential = getCredential(config, api);
  if (!credential?.token) throw authError(`not signed in to ${api}`, "not_signed_in");
  if (credential.expires_at && Date.parse(credential.expires_at) <= io.now()) throw authError("the session has expired", "expired");
  return credential;
}

/** call runs a call of the admin service, mapping its failure; on WhoAmI, not found means not an administrator. */
async function call<T>(promise: Promise<T>, whoAmI = false): Promise<T> {
  try {
    return await promise;
  } catch (error) {
    throw toCliError(error, whoAmI);
  }
}

const str = (p: Parsed, name: string) => {
  const v = p.flags[name];
  return typeof v === "string" ? v : "";
};

/** reportFilter builds the filter of the report flags; status "all" leaves the status open. */
function reportFilter(ctx: Context, defaultStatus: string): MessageInitShape<typeof ReportFilterSchema> {
  const p = ctx.parsed;
  const status = str(p, "status") || defaultStatus;
  const since = str(p, "since");
  return {
    status: status === "all" ? "" : status,
    subjectId: str(p, "subject"),
    courseId: str(p, "course"),
    topicId: str(p, "topic"),
    kind: str(p, "kind"),
    step: str(p, "step"),
    target: str(p, "target"),
    since: since ? BigInt(parseSince(since, ctx.io.now())) : 0n,
  };
}

const CONTENT_KEYS_ONLY_SHOWN = ["response", "correct", "lines", "kept"];

/** contentOf is a step's JSON without what only the learner saw: their response, its verdict, a conversation's lines. */
export function contentOf(step: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(Object.entries(step).filter(([k]) => !CONTENT_KEYS_ONLY_SHOWN.includes(k)));
}

/** stableJson is JSON with the keys of every object sorted, so that equal values print equally. */
export function stableJson(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(stableJson).join(",")}]`;
  if (value && typeof value === "object")
    return `{${Object.keys(value)
      .sort()
      .map((k) => `${JSON.stringify(k)}:${stableJson((value as Record<string, unknown>)[k])}`)
      .join(",")}}`;
  return JSON.stringify(value);
}

const parseJson = (text: string): Record<string, unknown> | null => {
  if (!text) return null;
  try {
    return JSON.parse(text) as Record<string, unknown>;
  } catch {
    return { raw: text };
  }
};

const isoIn = (io: Io, ms: number) => new Date(io.now() + ms).toISOString();

type Handler = (ctx: Context) => Promise<Printed>;

const object = (value: unknown): Printed => ({ kind: "object", value });

/** HANDLERS run the commands that talk to the server. */
const HANDLERS: Record<string, Handler> = {
  async login(ctx) {
    const { io, api } = ctx;
    const code = await requestDeviceCode(io, api);
    ctx.emit({ verification_uri_complete: code.verification_uri_complete, user_code: code.user_code, expires_in: code.expires_in });
    if (ctx.parsed.flags["no-browser"] !== true) {
      try {
        io.openBrowser(code.verification_uri_complete);
      } catch {
        // The URL was printed; a browser that does not open is no failure.
      }
    }
    const token = await pollForToken(io, api, code);
    const expires_at = isoIn(io, SESSION_LIFE);
    setCredential(ctx.config, api, { token, email: "", expires_at });
    const me = await call(adminClient(io.fetch, api, token, ctx.access).whoAmI({}), true);
    setCredential(ctx.config, api, { token, email: me.email, expires_at });
    return object({ ok: true, email: me.email, expires_at });
  },

  async logout(ctx) {
    const credential = getCredential(ctx.config, ctx.api);
    if (!credential?.token) return object({ ok: true, signed_out: false });
    try {
      await signOut(ctx.io, ctx.api, credential.token);
    } finally {
      setCredential(ctx.config, ctx.api, undefined);
    }
    return object({ ok: true, signed_out: true });
  },

  async whoami(ctx) {
    const credential = storedCredential(ctx.io, ctx.config, ctx.api);
    const me = await call(ctx.admin().whoAmI({}), true);
    return object({ user_id: me.userId, email: me.email, api: ctx.api, expires_at: credential.expires_at || null });
  },

  async "reports list"(ctx) {
    const limit = parseInteger("--limit", str(ctx.parsed, "limit") || "50", 1, 200, "reports list");
    const res = await call(ctx.admin().listReports({ filter: reportFilter(ctx, "open"), limit, cursor: str(ctx.parsed, "cursor") }));
    return {
      kind: "list",
      items: res.reports.map((r) => plain(ContentReportSchema, r)),
      next: res.next,
      columns: ["id", "status", "kind", "step", "target", "reports", "created_at", "comment"],
    };
  },

  async "reports stats"(ctx) {
    const limit = parseInteger("--limit", str(ctx.parsed, "limit") || "50", 1, 500, "reports stats");
    const by = str(ctx.parsed, "by") || "topic";
    const res = await call(ctx.admin().countReports({ filter: reportFilter(ctx, ""), by, limit }));
    return { kind: "list", items: res.counts.map((c) => plain(ReportCountSchema, c)) };
  },

  async "reports show"(ctx) {
    const res = await call(ctx.admin().getReport({ id: ctx.parsed.positionals[0]! }));
    if (!res.report) throw new CliError("no such report", "not_found", EXIT.notFound);
    const report = plain(ContentReportSchema, res.report);
    const shown = parseJson(res.shown) ?? {};
    const now = parseJson(res.now);
    const changed = now === null || stableJson(contentOf(shown)) !== stableJson(contentOf(now));
    const root = findRepoRoot(ctx.io.cwd);
    const id = idOfTarget(res.report.target, res.report.topicId);
    return object({
      report,
      shown,
      now,
      changed,
      ...(root && { source: findSources(root, id, res.report.subjectId) }),
    });
  },

  async "reports resolve"(ctx) {
    const status = str(ctx.parsed, "status");
    if (!status) throw usageError("--status is required: fixed|wontfix|duplicate|open", "reports resolve");
    const res = await call(
      ctx.admin().resolveReports({
        ids: [...ctx.parsed.positionals],
        status,
        note: str(ctx.parsed, "note"),
        commit: str(ctx.parsed, "commit"),
      }),
    );
    return object({ resolved: res.resolved });
  },

  async "content problem"(ctx) {
    const [courseId, topicId, kp, seed] = ctx.parsed.positionals as [string, string, string, string];
    const ref = {
      courseId,
      topicId,
      kp: parseInteger("<kp>", kp, 0, 2 ** 31 - 1, "content problem"),
      seed: parseInteger("<seed>", seed, -(2 ** 31), 2 ** 31 - 1, "content problem"),
    };
    const res = await call(ctx.admin().tryProblem({ ref }));
    return object(plain(TryProblemResponseSchema, res));
  },

  async "content topic"(ctx) {
    const [courseId, topicId] = ctx.parsed.positionals as [string, string];
    const exampleSeed = parseInteger("--seed", str(ctx.parsed, "seed") || "1", -(2 ** 31), 2 ** 31 - 1, "content topic");
    const res = await call(ctx.admin().previewTopic({ courseId, topicId, exampleSeed }));
    return object(plain(PreviewTopicResponseSchema, res));
  },

  async "sessions list"(ctx) {
    const res = await call(ctx.admin().listCliSessions({}));
    return {
      kind: "list",
      items: res.sessions.map((s) => plain(CliSessionSchema, s)),
      columns: ["id", "email", "client", "created_at", "last_used_at", "expires_at"],
    };
  },

  async "sessions revoke"(ctx) {
    const id = ctx.parsed.positionals[0]!;
    await call(ctx.admin().revokeCliSession({ id }));
    return object({ ok: true, id });
  },

  async log(ctx) {
    const res = await call(ctx.admin().listLog({ kind: str(ctx.parsed, "kind") }));
    return {
      kind: "list",
      items: res.entries.map((e) => plain(LogEntrySchema, e)),
      columns: ["at", "actor", "action", "target", "detail"],
    };
  },

  async costs(ctx) {
    return object(plain(GetCostsResponseSchema, await call(ctx.admin().getCosts({}))));
  },

  async routes(ctx) {
    const res = await call(ctx.admin().listRoutes({}));
    return {
      kind: "list",
      items: res.routes.map((r) => plain(RouteSchema, r)),
      columns: ["use", "target", "position", "provider_id", "model", "live", "qualifies", "calibrated", "priced"],
    };
  },
};

/** helpText is the help a "help" command or --help asks for. */
export function helpText(words: readonly string[]): string {
  const name = words.join(" ");
  if (!name) return mainHelp();
  const spec = SPECS[name];
  if (spec) return commandHelp(spec);
  if (GROUPS.has(name)) {
    const subs = Object.values(SPECS).filter((s) => s.name.startsWith(`${name} `));
    const width = Math.max(...subs.map((s) => s.name.length));
    return [
      `ga-admin ${name} <command>`,
      "",
      ...subs.map((s) => `  ${s.name.padEnd(width)}  ${s.summary}`),
      "",
      `More: ga-admin ${name} <command> --help`,
    ].join("\n");
  }
  throw usageError(`unknown command: ${name}`);
}

/** schemaOf is the JSON Schema of a command's output. */
export function schemaOf(words: readonly string[]): Record<string, unknown> {
  const spec = SPECS[words.join(" ")];
  if (!spec) throw usageError(`unknown command: ${words.join(" ") || "(none)"}`, "schema");
  return {
    $schema: "https://json-schema.org/draft/2020-12/schema",
    title: `ga-admin ${spec.name}`,
    ...(spec.list && { description: 'one object per line (JSONL); a final line {"next_cursor": string} when there is a next page' }),
    ...spec.output,
  };
}

/** run runs the command line and returns its exit code; output goes to io.stdout, errors to io.stderr. */
export async function run(argv: readonly string[], io: Io): Promise<ExitCode> {
  try {
    const parsed = parseCommandLine(argv);
    if (parsed.help || parsed.command === "help") {
      const words = parsed.command === "help" ? parsed.positionals : parsed.command.split(" ");
      io.stdout(helpText(words));
      return EXIT.ok;
    }
    if (parsed.command === "schema") {
      io.stdout(JSON.stringify(schemaOf(parsed.positionals), null, 2));
      return EXIT.ok;
    }
    const api = resolveApi(parsed.api, io.env);
    const config = configPath(io.env, io.home);
    const access = accessToken(io.env, accessPath(io.env, io.home), api);
    const ctx: Context = {
      parsed,
      io,
      api,
      config,
      access,
      admin: () => adminClient(io.fetch, api, storedCredential(io, config, api).token, access),
      emit: (value) => io.stdout(JSON.stringify(value)),
    };
    const handler = HANDLERS[parsed.command];
    if (!handler) throw usageError(`unknown command: ${parsed.command}`);
    const printed = await handler(ctx);
    io.stdout(render(printed, parsed.format));
    return EXIT.ok;
  } catch (error) {
    const e = toCliError(error);
    io.stderr(renderError(e));
    return e.exit;
  }
}
