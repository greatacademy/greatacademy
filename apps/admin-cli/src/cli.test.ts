import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { contentOf, helpText, run, schemaOf, stableJson } from "./cli.ts";
import { configPath, setCredential } from "./config.ts";
import { EXIT } from "./errors.ts";
import { SPECS } from "./specs.ts";
import { fakeIo, json, rpcError } from "./testing.ts";

const API = "http://api.test";
const RPC = "/api/rpc/ga.admin.v1.AdminService";
let dir: string;
let env: Record<string, string>;

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), "ga-admin-cli-"));
  env = { XDG_CONFIG_HOME: dir, GA_API_URL: API };
});
afterEach(() => rmSync(dir, { recursive: true, force: true }));

const signIn = (expires_at = "2026-12-30T00:00:00.000Z") =>
  setCredential(configPath(env, "/"), API, { token: "tok.sig", email: "boss@example.com", expires_at });

describe("help", () => {
  it("fits on one screen and names every command and the workflow", async () => {
    const f = fakeIo({}, { env });
    expect(await run([], f.io)).toBe(EXIT.ok);
    const text = f.out.join("\n");
    expect(text.split("\n").length).toBeLessThanOrEqual(40);
    for (const name of Object.keys(SPECS)) expect(text).toContain(name);
    expect(text).toContain('ga-admin reports resolve <id...> --status fixed --note "..." --commit <sha>');
    const again = fakeIo({}, { env });
    await run(["help"], again.io);
    expect(again.out).toEqual(f.out);
  });

  it("shows a command's usage, flags, example and output fields", async () => {
    const f = fakeIo({}, { env });
    expect(await run(["reports", "list", "--help"], f.io)).toBe(EXIT.ok);
    const text = f.out.join("\n");
    for (const part of ["Usage: ga-admin reports list", "--since", "--cursor", "Example:", "Fields: id,", "next_cursor"])
      expect(text).toContain(part);
    expect(helpText(["reports"])).toContain("reports resolve");
  });

  it("prints a command's output schema", async () => {
    const f = fakeIo({}, { env });
    expect(await run(["schema", "reports", "show"], f.io)).toBe(EXIT.ok);
    const schema = JSON.parse(f.out[0]!);
    expect(schema.required).toEqual(["report", "shown", "now", "changed"]);
    expect(schemaOf(["reports", "list"]).description).toContain("next_cursor");
    for (const name of Object.keys(SPECS)) expect(schemaOf(name.split(" "))).toHaveProperty("title");
    const bad = fakeIo({}, { env });
    expect(await run(["schema", "nope"], bad.io)).toBe(EXIT.usage);
  });

  it("refuses unknown flags with exit 2 and one JSON line on stderr", async () => {
    const f = fakeIo({}, { env });
    expect(await run(["reports", "list", "--frob"], f.io)).toBe(EXIT.usage);
    expect(JSON.parse(f.err[0]!)).toMatchObject({ code: "usage", hint: "see ga-admin reports list --help" });
    expect(f.out).toEqual([]);
  });
});

describe("login", () => {
  it("prints the code, opens the browser, polls, stores the signed header token and prints who signed in", async () => {
    const f = fakeIo(
      {
        "/api/auth/device/code": () =>
          json({
            device_code: "dev",
            user_code: "ABCD",
            verification_uri: `${API}/device`,
            verification_uri_complete: `${API}/device?user_code=ABCD`,
            expires_in: 900,
            interval: 5,
          }),
        "/api/auth/device/token": [
          () => json({ error: "authorization_pending" }, 400),
          () => json({ error: "slow_down" }, 400),
          () => json({ access_token: "raw" }, 200, { "set-auth-token": "raw.signed" }),
        ],
        [`${RPC}/WhoAmI`]: () => json({ userId: "u1", email: "boss@example.com" }),
      },
      { env },
    );
    expect(await run(["login"], f.io)).toBe(EXIT.ok);
    expect(JSON.parse(f.out[0]!)).toEqual({
      verification_uri_complete: `${API}/device?user_code=ABCD`,
      user_code: "ABCD",
      expires_in: 900,
    });
    expect(f.opened).toEqual([`${API}/device?user_code=ABCD`]);
    const last = JSON.parse(f.out[1]!);
    expect(last).toMatchObject({ ok: true, email: "boss@example.com" });
    expect(Date.parse(last.expires_at) - f.io.now()).toBe(30 * 86_400_000);
    const stored = JSON.parse(readFileSync(configPath(env, "/"), "utf8"));
    expect(stored[API]).toMatchObject({ token: "raw.signed", email: "boss@example.com" });
    expect(f.calls.find((c) => c.path.endsWith("/WhoAmI"))!.headers.get("authorization")).toBe("Bearer raw.signed");
    expect(f.out.join("\n")).not.toContain("raw.signed");
  });

  it("does not open a browser with --no-browser", async () => {
    const f = fakeIo(
      {
        "/api/auth/device/code": () =>
          json({ device_code: "d", user_code: "U", verification_uri: "v", verification_uri_complete: "vc", expires_in: 5, interval: 5 }),
        "/api/auth/device/token": () => json({ error: "access_denied" }, 400),
      },
      { env },
    );
    expect(await run(["login", "--no-browser"], f.io)).toBe(EXIT.auth);
    expect(f.opened).toEqual([]);
    expect(JSON.parse(f.err[0]!)).toMatchObject({ code: "access_denied", hint: "run ga-admin login" });
  });
});

describe("signed-in commands", () => {
  it("fail with exit 3 when not signed in or expired", async () => {
    const f = fakeIo({}, { env });
    expect(await run(["whoami"], f.io)).toBe(EXIT.auth);
    expect(JSON.parse(f.err[0]!)).toMatchObject({ code: "not_signed_in", hint: "run ga-admin login" });
    signIn("2026-12-01T00:00:00.000Z");
    const g = fakeIo({}, { env });
    expect(await run(["reports", "list"], g.io)).toBe(EXIT.auth);
    expect(JSON.parse(g.err[0]!)).toMatchObject({ code: "expired" });
  });

  it("map unauthenticated, not admin, not found and network failures to exit codes", async () => {
    signIn();
    const cases: [string[], () => Response, number, string][] = [
      [["whoami"], () => rpcError("unauthenticated", "no session", 401), EXIT.auth, "unauthenticated"],
      [["whoami"], () => rpcError("not_found", "", 404), EXIT.auth, "not_admin"],
      [["reports", "show", "r9"], () => rpcError("not_found", "no report r9", 404), EXIT.notFound, "not_found"],
      [["reports", "show", "r9"], () => rpcError("internal", "boom", 500), EXIT.server, "internal"],
    ];
    for (const [argv, answer, exit, code] of cases) {
      const f = fakeIo({ [`${RPC}/WhoAmI`]: answer, [`${RPC}/GetReport`]: answer }, { env });
      expect(await run(argv, f.io)).toBe(exit);
      expect(JSON.parse(f.err[0]!).code).toBe(code);
    }
    const down = fakeIo({}, { env });
    expect(await run(["costs"], down.io)).toBe(EXIT.server);
  });

  it("whoami sends the bearer token and prints snake_case", async () => {
    signIn();
    const f = fakeIo({ [`${RPC}/WhoAmI`]: () => json({ userId: "u1", email: "boss@example.com" }) }, { env });
    expect(await run(["whoami"], f.io)).toBe(EXIT.ok);
    expect(f.calls[0]!.headers.get("authorization")).toBe("Bearer tok.sig");
    expect(JSON.parse(f.out[0]!)).toEqual({ user_id: "u1", email: "boss@example.com", api: API, expires_at: "2026-12-30T00:00:00.000Z" });
  });

  it("sends the Access service token from the environment when there is one", async () => {
    signIn();
    const access = { ...env, GA_ACCESS_CLIENT_ID: "id.access", GA_ACCESS_CLIENT_SECRET: "secret" };
    const f = fakeIo({ [`${RPC}/WhoAmI`]: () => json({ userId: "u1", email: "boss@example.com" }) }, { env: access });
    expect(await run(["whoami"], f.io)).toBe(EXIT.ok);
    expect(f.calls[0]!.headers.get("cf-access-client-id")).toBe("id.access");
    expect(f.calls[0]!.headers.get("cf-access-client-secret")).toBe("secret");
    const plain = fakeIo({ [`${RPC}/WhoAmI`]: () => json({ userId: "u1", email: "boss@example.com" }) }, { env });
    expect(await run(["whoami"], plain.io)).toBe(EXIT.ok);
    expect(plain.calls[0]!.headers.has("cf-access-client-id")).toBe(false);
  });

  it("reports list sends the filters and prints JSONL with the next cursor", async () => {
    signIn();
    const f = fakeIo(
      {
        [`${RPC}/ListReports`]: () =>
          json({
            reports: [
              { id: "r1", target: "alg/t/0/explanation", createdAt: "1764633600000", status: "open" },
              { id: "r2", target: "alg/t/1/question/3", createdAt: "1764633600000", status: "open" },
            ],
            next: "cur2",
          }),
      },
      { env },
    );
    expect(await run(["reports", "list", "--kind", "typo", "--since", "24h", "--limit", "2"], f.io)).toBe(EXIT.ok);
    expect(f.calls[0]!.body).toEqual({
      filter: { status: "open", kind: "typo", since: String(f.io.now() - 86_400_000) },
      limit: 2,
    });
    const lines = f.out[0]!.split("\n").map((l) => JSON.parse(l));
    expect(lines).toHaveLength(3);
    expect(lines[0]).toMatchObject({ id: "r1", created_at: "2025-12-02T00:00:00.000Z", resolved_at: null, course_id: "" });
    expect(lines[2]).toEqual({ next_cursor: "cur2" });
  });

  it("reports list --status all leaves the status open, and --format table prints a table", async () => {
    signIn();
    const f = fakeIo({ [`${RPC}/ListReports`]: () => json({ reports: [{ id: "r1", kind: "typo" }] }) }, { env });
    expect(await run(["reports", "list", "--status", "all", "--format", "table"], f.io)).toBe(EXIT.ok);
    expect(f.calls[0]!.body).toEqual({ filter: {}, limit: 50 });
    expect(f.out[0]!.split("\n")[0]).toMatch(/^ID\s+STATUS\s+KIND/);
  });

  it("reports stats counts by topic over every status by default", async () => {
    signIn();
    const f = fakeIo({ [`${RPC}/CountReports`]: () => json({ counts: [{ key: "t1", count: 3 }] }) }, { env });
    expect(await run(["reports", "stats"], f.io)).toBe(EXIT.ok);
    expect(f.calls[0]!.body).toEqual({ filter: {}, by: "topic", limit: 50 });
    expect(f.out[0]).toBe('{"key":"t1","count":3}');
  });

  it("reports show parses shown and now, tells whether the content changed and finds the sources", async () => {
    signIn();
    const repo = join(dir, "repo");
    mkdirSync(join(repo, "content", "math", "src", "topics"), { recursive: true });
    writeFileSync(join(repo, "content", "math", "src", "topics", "lines.ts"), 'export const t = { id: "slope-of-a-line" };\n');
    writeFileSync(join(repo, "content", "math", "src", "other.ts"), "export const x = 1;\n");
    // A file that only refers to the topic, though found first, comes after the one that defines it.
    writeFileSync(join(repo, "content", "math", "src", "a-later.ts"), 'export const after = ["slope-of-a-line"];\n');
    mkdirSync(join(repo, "apps", "admin-cli"), { recursive: true });
    const ref = { step: "question", topic: "slope-of-a-line", kp: 0, seed: 3 };
    const shown = { ref, problem: { prompt: "old" }, response: "2", correct: false };
    const f = fakeIo(
      {
        [`${RPC}/GetReport`]: () =>
          json({
            report: {
              id: "r1",
              subjectId: "math",
              courseId: "alg",
              topicId: "slope-of-a-line",
              target: "alg/slope-of-a-line/0/question/3",
            },
            shown: JSON.stringify(shown),
            now: JSON.stringify({ ref, problem: { prompt: "new" } }),
          }),
      },
      { env, cwd: join(repo, "apps", "admin-cli") },
    );
    expect(await run(["reports", "show", "r1"], f.io)).toBe(EXIT.ok);
    const out = JSON.parse(f.out[0]!);
    expect(out.shown).toEqual(shown);
    expect(out.now.problem.prompt).toBe("new");
    expect(out.changed).toBe(true);
    expect(out.source).toEqual(["content/math/src/topics/lines.ts", "content/math/src/a-later.ts"]);
    expect(f.calls[0]!.body).toEqual({ id: "r1" });
  });

  it("reports show outside the repo has no source, and an unchanged step is not changed", async () => {
    signIn();
    const ref = { step: "explanation", topic: "t", kp: 0 };
    const f = fakeIo(
      {
        [`${RPC}/GetReport`]: () =>
          json({
            report: { id: "r1", topicId: "t", target: "c/t/0/explanation" },
            shown: JSON.stringify({ ref, lesson: { a: 1, b: 2 } }),
            now: JSON.stringify({ lesson: { b: 2, a: 1 }, ref }),
          }),
      },
      { env, cwd: dir },
    );
    expect(await run(["reports", "show", "r1"], f.io)).toBe(EXIT.ok);
    const out = JSON.parse(f.out[0]!);
    expect(out.changed).toBe(false);
    expect(out).not.toHaveProperty("source");
  });

  it("reports resolve requires --status and sends ids, note and commit", async () => {
    signIn();
    const missing = fakeIo({}, { env });
    expect(await run(["reports", "resolve", "r1"], missing.io)).toBe(EXIT.usage);
    const f = fakeIo({ [`${RPC}/ResolveReports`]: () => json({ resolved: ["r1"] }) }, { env });
    expect(await run(["reports", "resolve", "r1", "r2", "--status", "fixed", "--note", "fixed it", "--commit", "abc"], f.io)).toBe(EXIT.ok);
    expect(f.calls[0]!.body).toEqual({ ids: ["r1", "r2"], status: "fixed", note: "fixed it", commit: "abc" });
    expect(JSON.parse(f.out[0]!)).toEqual({ resolved: ["r1"] });
  });

  it("content problem and topic send their references", async () => {
    signIn();
    const f = fakeIo(
      {
        [`${RPC}/TryProblem`]: () => json({ checkable: true }),
        [`${RPC}/PreviewTopic`]: () => json({ topicId: "t", xp: 5 }),
      },
      { env },
    );
    expect(await run(["content", "problem", "alg", "t", "1", "7"], f.io)).toBe(EXIT.ok);
    expect(f.calls[0]!.body).toEqual({ ref: { courseId: "alg", topicId: "t", kp: 1, seed: 7 } });
    expect(JSON.parse(f.out[0]!)).toMatchObject({ checkable: true });
    expect(await run(["content", "topic", "alg", "t", "--seed", "3"], f.io)).toBe(EXIT.ok);
    expect(f.calls[1]!.body).toEqual({ courseId: "alg", topicId: "t", exampleSeed: 3 });
    expect(JSON.parse(f.out[1]!)).toMatchObject({ topic_id: "t", xp: 5, practice_only: false });
    const bad = fakeIo({}, { env });
    expect(await run(["content", "problem", "alg", "t", "x", "7"], bad.io)).toBe(EXIT.usage);
  });

  it("sessions, log, costs and routes print JSON", async () => {
    signIn();
    const f = fakeIo(
      {
        [`${RPC}/ListCliSessions`]: () => json({ sessions: [{ id: "s1", lastUsedAt: "0", expiresAt: "1764633600000" }] }),
        [`${RPC}/RevokeCliSession`]: () => json({}),
        [`${RPC}/ListLog`]: () => json({ entries: [{ action: "cli.login", at: "1764633600000" }] }),
        [`${RPC}/GetCosts`]: () => json({}),
        [`${RPC}/ListRoutes`]: () => json({ routes: [{ target: "writing", use: "judgment" }] }),
      },
      { env },
    );
    expect(await run(["sessions", "list"], f.io)).toBe(EXIT.ok);
    expect(JSON.parse(f.out[0]!)).toMatchObject({ id: "s1", last_used_at: null, expires_at: "2025-12-02T00:00:00.000Z" });
    expect(await run(["sessions", "revoke", "s1"], f.io)).toBe(EXIT.ok);
    expect(JSON.parse(f.out[1]!)).toEqual({ ok: true, id: "s1" });
    expect(await run(["log", "--kind", "cli"], f.io)).toBe(EXIT.ok);
    expect(f.calls[2]!.body).toEqual({ kind: "cli" });
    expect(JSON.parse(f.out[2]!)).toMatchObject({ action: "cli.login", at: "2025-12-02T00:00:00.000Z" });
    expect(await run(["costs"], f.io)).toBe(EXIT.ok);
    expect(await run(["routes"], f.io)).toBe(EXIT.ok);
    expect(JSON.parse(f.out[4]!)).toMatchObject({ target: "writing", use: "judgment" });
  });

  it("logout signs out on the server and forgets the token", async () => {
    signIn();
    const f = fakeIo({ "/api/auth/sign-out": () => json({ success: true }) }, { env });
    expect(await run(["logout"], f.io)).toBe(EXIT.ok);
    expect(f.calls[0]!.headers.get("authorization")).toBe("Bearer tok.sig");
    expect(f.calls[0]!.headers.get("origin")).toBe(API);
    expect(f.calls[0]!.body).toEqual({});
    expect(JSON.parse(f.out[0]!)).toEqual({ ok: true, signed_out: true });
    expect(JSON.parse(readFileSync(configPath(env, "/"), "utf8"))).toEqual({});
    const again = fakeIo({}, { env });
    expect(await run(["logout"], again.io)).toBe(EXIT.ok);
    expect(JSON.parse(again.out[0]!)).toEqual({ ok: true, signed_out: false });
  });
});

describe("contentOf and stableJson", () => {
  it("drop what only the learner saw and ignore key order", () => {
    expect(contentOf({ ref: 1, problem: 2, response: "x", correct: true, lines: [], kept: true })).toEqual({ ref: 1, problem: 2 });
    expect(stableJson({ b: [1, { d: 1, c: 2 }], a: null })).toBe('{"a":null,"b":[1,{"c":2,"d":1}]}');
  });
});
