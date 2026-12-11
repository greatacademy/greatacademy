import { grantAdmin, schema } from "@ga/db";
import { createTestDb } from "@ga/db/testing";
import { eq } from "drizzle-orm";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { CLI_CLIENT, CLI_SESSION_LIFE } from "./auth.ts";
import type { Config } from "./config.ts";
import { type Api, createApi, openServices } from "./handler.ts";

const SITE = "http://localhost:4700";

const config: Config = {
  port: 0,
  subjectUrls: new Map(),
  siteUrl: SITE,
  otherOrigins: [],
  databaseUrl: "",
  authSecret: "s".repeat(32),
  turnstileSecret: undefined,
  aiKeysSecret: undefined,
  email: { provider: undefined, resendApiKey: undefined, cloudflare: undefined, from: "test@example.com" },
  forms: undefined,
  stripe: undefined,
  apple: undefined,
  google: undefined,
  appleSignIn: undefined,
  voice: undefined,
  version: "abc123",
};

let db: Awaited<ReturnType<typeof createTestDb>>;
let api: Api;

beforeEach(async () => {
  db = await createTestDb();
  const services = await openServices(config, db, []);
  api = createApi({ ...services, mail: async () => {} });
});
afterEach(() => db.close());

/** call sends a request to the API as the site's page or the command line would. */
async function call(path: string, init: { body?: unknown; cookie?: string; bearer?: string; method?: string } = {}) {
  const headers = new Headers({ origin: SITE });
  if (init.body !== undefined) headers.set("content-type", "application/json");
  if (init.cookie) headers.set("cookie", init.cookie);
  if (init.bearer) headers.set("authorization", `Bearer ${init.bearer}`);
  if (path.startsWith("/api/rpc/")) headers.set("connect-protocol-version", "1");
  return api(
    new Request(`${SITE}${path}`, {
      method: init.method ?? (init.body === undefined ? "GET" : "POST"),
      headers,
      ...(init.body !== undefined && { body: JSON.stringify(init.body) }),
    }),
  );
}

/** signUp makes an account and returns its id and the cookie of its session on the site. */
async function signUp(name: string): Promise<{ id: string; cookie: string }> {
  const res = await call("/api/auth/sign-up/email", {
    body: { name, email: `${name}@example.com`, password: "password123", username: name },
  });
  expect(res.status).toBe(200);
  const { user } = (await res.json()) as { user: { id: string } };
  const cookie = res.headers
    .getSetCookie()
    .map((c) => c.split(";")[0])
    .join("; ");
  return { id: user.id, cookie };
}

/** deviceCode starts a sign-in of the command line. */
async function deviceCode(): Promise<{ device_code: string; user_code: string; verification_uri: string }> {
  const res = await call("/api/auth/device/code", { body: { client_id: CLI_CLIENT } });
  expect(res.status).toBe(200);
  return res.json() as never;
}

const token = (device_code: string) =>
  call("/api/auth/device/token", {
    body: { grant_type: "urn:ietf:params:oauth:grant-type:device_code", device_code, client_id: CLI_CLIENT },
  });

const whoAmI = (bearer: string) => call("/api/rpc/ga.admin.v1.AdminService/WhoAmI", { body: {}, bearer });

describe("the admin command line's sign-in", () => {
  it("is approved by an admin on the site and gets a signed token that reaches the admin service only", async () => {
    const admin = await signUp("boss");
    await grantAdmin(db, admin.id, null, new Date(0));
    const code = await deviceCode();
    expect(code.verification_uri).toBe(`${SITE}/device`);
    expect((await (await token(code.device_code)).json()) as { error: string }).toMatchObject({ error: "authorization_pending" });

    expect((await call(`/api/auth/device?user_code=${code.user_code}`, { cookie: admin.cookie })).status).toBe(200);
    expect((await call("/api/auth/device/approve", { body: { userCode: code.user_code }, cookie: admin.cookie })).status).toBe(200);

    // The command line polls every five seconds.
    await db.update(schema.deviceCode).set({ lastPolledAt: new Date(Date.now() - 10_000) });
    const granted = await token(code.device_code);
    expect(granted.status).toBe(200);
    const { access_token } = (await granted.json()) as { access_token: string };
    const signed = granted.headers.get("set-auth-token");
    expect(signed).toBeTruthy();
    expect(signed).not.toBe(access_token);

    const me = await whoAmI(signed!);
    expect(me.status).toBe(200);
    expect(await me.json()).toMatchObject({ email: "boss@example.com" });
    // The raw token is refused, since bearer tokens must be signed, and the session reaches no other service.
    expect((await whoAmI(access_token)).status).not.toBe(200);
    const learning = await call("/api/rpc/ga.learning.v1.LearningService/GetDashboard", { body: {}, bearer: signed! });
    expect(learning.status).toBe(401);

    const [session] = await db.select().from(schema.session).where(eq(schema.session.token, access_token));
    expect(session?.client).toBe(CLI_CLIENT);
    expect(session!.expiresAt.getTime() - session!.createdAt.getTime()).toBe(CLI_SESSION_LIFE);
    const log = await db.select().from(schema.adminLog);
    expect(log.map((e) => e.action).sort()).toEqual(["cli.approve", "cli.login"]);

    // Past its life from the sign-in, however it was refreshed, the session is refused.
    await db
      .update(schema.session)
      .set({ createdAt: new Date(Date.now() - CLI_SESSION_LIFE - 60_000), expiresAt: new Date(Date.now() + 86_400_000) })
      .where(eq(schema.session.token, access_token));
    const ended = await whoAmI(signed!);
    expect(ended.status).toBe(401);
    expect(await ended.json()).toMatchObject({ code: "unauthenticated" });
  });

  it("cannot be approved by anyone but an admin, nor started by another client", async () => {
    const learner = await signUp("pupil");
    const code = await deviceCode();
    expect((await call(`/api/auth/device?user_code=${code.user_code}`, { cookie: learner.cookie })).status).toBe(403);
    expect((await call("/api/auth/device/approve", { body: { userCode: code.user_code }, cookie: learner.cookie })).status).toBe(403);
    expect((await call("/api/auth/device/code", { body: { client_id: "other" } })).status).toBe(400);
  });
});
