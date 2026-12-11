import { createTestDb } from "@ga/db/testing";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { Config } from "./config.ts";
import { type Api, createApi, openServices } from "./handler.ts";

const SITE = "http://localhost:4700";
const SITEVERIFY = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

const config: Config = {
  port: 0,
  subjectUrls: new Map(),
  siteUrl: SITE,
  otherOrigins: [],
  databaseUrl: "",
  authSecret: "s".repeat(32),
  turnstileSecret: "turnstile-secret",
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
let verdict: { success: boolean };
let checked: unknown[];

beforeEach(async () => {
  db = await createTestDb();
  api = createApi({ ...(await openServices(config, db, [])), mail: async () => {} });
  verdict = { success: true };
  checked = [];
  const passThrough = globalThis.fetch;
  vi.stubGlobal("fetch", async (input: string | URL | Request, init?: RequestInit) => {
    if (String(input instanceof Request ? input.url : input) !== SITEVERIFY) return passThrough(input, init);
    checked.push(JSON.parse(String(init?.body)));
    return Response.json(verdict);
  });
});
afterEach(async () => {
  vi.unstubAllGlobals();
  await db.close();
});

/** post sends a request to the account service as the site's page would, with a Turnstile token if given. */
const post = (path: string, body: unknown, token?: string) => {
  const headers = new Headers({ origin: SITE, "content-type": "application/json", "cf-connecting-ip": "203.0.113.7" });
  if (token) headers.set("x-captcha-response", token);
  return api(new Request(`${SITE}/api/auth${path}`, { method: "POST", headers, body: JSON.stringify(body) }));
};

const account = { name: "Ann", email: "ann@example.com", password: "password123", username: "ann" };

describe("Turnstile", () => {
  it("asks for a token on sign-up, sign-in and password reset", async () => {
    expect((await post("/sign-up/email", account)).status).toBe(400);
    expect((await post("/sign-in/email", { email: account.email, password: account.password })).status).toBe(400);
    expect((await post("/sign-in/username", { username: "ann", password: account.password })).status).toBe(400);
    expect((await post("/request-password-reset", { email: account.email })).status).toBe(400);
    expect(checked).toEqual([]);
  });

  it("lets a token Cloudflare accepts through, sending the learner's address, and refuses one it rejects", async () => {
    expect((await post("/sign-up/email", account, "good")).status).toBe(200);
    expect(checked).toEqual([{ secret: "turnstile-secret", response: "good", remoteip: "203.0.113.7" }]);
    verdict = { success: false };
    expect((await post("/sign-in/email", { email: account.email, password: account.password }, "bad")).status).toBe(403);
    verdict = { success: true };
    expect((await post("/sign-in/username", { username: "ann", password: account.password }, "good")).status).toBe(200);
  });

  it("asks nothing of the other paths", async () => {
    expect((await post("/sign-out", {})).status).not.toBe(400);
  });
});
