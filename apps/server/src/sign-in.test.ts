import { schema } from "@ga/db";
import { createTestDb } from "@ga/db/testing";
import { eq } from "drizzle-orm";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { Config } from "./config.ts";
import type { Email } from "./email.ts";
import { type Api, createApi, openServices } from "./handler.ts";
import { APPLE_SECRET_LIFE, appleClientSecret, newUsername } from "./sign-in.ts";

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

const fromBase64url = (s: string) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));

describe("appleClientSecret", () => {
  it("is a token signed with the key, from the team for the Services ID, lasting six months", async () => {
    const pair = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
    const pkcs8 = new Uint8Array(await crypto.subtle.exportKey("pkcs8", pair.privateKey));
    const pem = `-----BEGIN PRIVATE KEY-----\n${btoa(String.fromCharCode(...pkcs8))}\n-----END PRIVATE KEY-----`;
    const now = Date.UTC(2026, 11, 7);
    const token = await appleClientSecret({ serviceId: "dev.greatacademy.web", teamId: "TEAM", keyId: "KEY", privateKey: pem }, now);
    const [head, body, signature] = token.split(".") as [string, string, string];
    expect(JSON.parse(new TextDecoder().decode(fromBase64url(head)))).toEqual({ alg: "ES256", kid: "KEY" });
    expect(JSON.parse(new TextDecoder().decode(fromBase64url(body)))).toEqual({
      iss: "TEAM",
      iat: now / 1000,
      exp: now / 1000 + APPLE_SECRET_LIFE,
      aud: "https://appleid.apple.com",
      sub: "dev.greatacademy.web",
    });
    const valid = await crypto.subtle.verify(
      { name: "ECDSA", hash: "SHA-256" },
      pair.publicKey,
      fromBase64url(signature),
      new TextEncoder().encode(`${head}.${body}`),
    );
    expect(valid).toBe(true);
  });
});

describe("signing in without a password", () => {
  let db: Awaited<ReturnType<typeof createTestDb>>;
  let sent: Email[];

  const open = async (overrides: Partial<Config> = {}): Promise<Api> =>
    createApi({
      ...(await openServices({ ...config, ...overrides }, db, [])),
      mail: async (email) => {
        sent.push(email);
      },
    });

  beforeEach(async () => {
    db = await createTestDb();
    sent = [];
  });
  afterEach(async () => {
    await db.close();
  });

  /** call sends a request to the account service as the site's page would, with the session's cookie when given. */
  const call = (api: Api, path: string, body?: unknown, cookie?: string) =>
    api(
      new Request(`${SITE}/api/auth${path}`, {
        method: body === undefined ? "GET" : "POST",
        headers: {
          origin: SITE,
          "content-type": "application/json",
          "cf-connecting-ip": "203.0.113.7",
          ...(cookie && { cookie }),
        },
        ...(body !== undefined && { body: JSON.stringify(body) }),
      }),
    );
  const cookieOf = (res: Response) =>
    res.headers
      .getSetCookie()
      .map((c) => c.split(";")[0])
      .join("; ");
  const account = { name: "Ann", email: "ann.lee@gmail.com", password: "password123", username: "ann" };
  const codeIn = (email: Email) => /\b(\d{6})\b/.exec(email.text)?.[1];

  it("lists only the configured providers", async () => {
    expect(await (await call(await open(), "/sign-in-methods")).json()).toEqual({ social: [] });
    const api = await open({ google: { clientId: "id.apps.googleusercontent.com", clientSecret: "secret" } });
    expect(await (await call(api, "/sign-in-methods")).json()).toEqual({ social: ["google"] });
    const res = await call(api, "/sign-in/social", { provider: "google", callbackURL: `${SITE}/signed-in` });
    expect(res.status).toBe(200);
    const { url } = (await res.json()) as { url: string };
    expect(new URL(url).host).toBe("accounts.google.com");
    expect(new URL(url).searchParams.get("client_id")).toBe("id.apps.googleusercontent.com");
  });

  it("signs in with a code emailed to the address, another spelling of a Gmail mailbox included, and verifies it", async () => {
    const api = await open();
    await call(api, "/sign-up/email", account);
    sent = [];
    expect((await call(api, "/email-otp/send-verification-otp", { email: "annlee@gmail.com", type: "sign-in" })).status).toBe(200);
    expect(sent.map((e) => e.to)).toEqual(["ann.lee@gmail.com"]);
    const code = codeIn(sent[0]!);
    expect(code).toBeTruthy();
    // The code is kept hashed.
    const kept = await db.select({ value: schema.verification.value }).from(schema.verification);
    expect(kept.some((v) => v.value.includes(code!))).toBe(false);
    const res = await call(api, "/sign-in/email-otp", { email: "AnnLee+x@gmail.com", otp: code });
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ user: { email: "ann.lee@gmail.com", emailVerified: true } });
  });

  it("sends no code to an address without an account, and makes none", async () => {
    const api = await open();
    expect((await call(api, "/email-otp/send-verification-otp", { email: "nobody@example.com", type: "sign-in" })).status).toBe(200);
    expect(sent).toEqual([]);
    expect(await db.select().from(schema.user)).toEqual([]);
  });

  it("uses codes only to sign in", async () => {
    const api = await open();
    await call(api, "/sign-up/email", account);
    sent = [];
    expect((await call(api, "/email-otp/send-verification-otp", { email: account.email, type: "forget-password" })).status).toBe(400);
    expect((await call(api, "/forget-password/email-otp", { email: account.email })).status).toBe(404);
    expect((await call(api, "/email-otp/verify-email", { email: account.email, otp: "123456" })).status).toBe(404);
    expect(sent).toEqual([]);
  });

  it("adds a passkey only once the address is verified", async () => {
    const api = await open();
    const cookie = cookieOf(await call(api, "/sign-up/email", account));
    expect((await call(api, "/passkey/generate-register-options", undefined, cookie)).status).toBe(403);
    await db.update(schema.user).set({ emailVerified: true }).where(eq(schema.user.email, account.email));
    const res = await call(api, "/passkey/generate-register-options", undefined, cookie);
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ rp: { id: "localhost", name: "Great Academy" } });
  });
});

describe("signing in with Google", () => {
  const GOOGLE = { clientId: "id.apps.googleusercontent.com", clientSecret: "secret" };
  let db: Awaited<ReturnType<typeof createTestDb>>;
  let api: Api;
  let keys: { publicKey: CryptoKey; privateKey: CryptoKey };

  beforeEach(async () => {
    db = await createTestDb();
    api = createApi({ ...(await openServices({ ...config, google: GOOGLE }, db, [])), mail: async () => {} });
    keys = await crypto.subtle.generateKey(
      { name: "RSASSA-PKCS1-v1_5", modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: "SHA-256" },
      true,
      ["sign", "verify"],
    );
    const jwk = { ...(await crypto.subtle.exportKey("jwk", keys.publicKey)), kid: "k1", alg: "RS256", use: "sig" };
    // Google's keys are this test's.
    const real = globalThis.fetch;
    vi.spyOn(globalThis, "fetch").mockImplementation(async (input, init) =>
      String(input instanceof Request ? input.url : input).startsWith("https://www.googleapis.com/oauth2/v3/certs")
        ? Response.json({ keys: [jwk] })
        : real(input, init),
    );
  });
  afterEach(async () => {
    vi.restoreAllMocks();
    await db.close();
  });

  const base64url = (bytes: Uint8Array) =>
    btoa(String.fromCharCode(...bytes))
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/, "");
  const part = (v: unknown) => base64url(new TextEncoder().encode(JSON.stringify(v)));
  /** idToken is an ID token Google would issue for the address. */
  const idToken = async (email: string) => {
    const now = Math.floor(Date.now() / 1000);
    const signed = `${part({ alg: "RS256", kid: "k1", typ: "JWT" })}.${part({
      iss: "https://accounts.google.com",
      aud: GOOGLE.clientId,
      sub: `google-${email}`,
      email,
      email_verified: true,
      name: "Ann Lee",
      iat: now,
      exp: now + 600,
    })}`;
    const signature = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", keys.privateKey, new TextEncoder().encode(signed));
    return `${signed}.${base64url(new Uint8Array(signature))}`;
  };
  const signIn = async (email: string, requestSignUp?: boolean) =>
    api(
      new Request(`${SITE}/api/auth/sign-in/social`, {
        method: "POST",
        headers: { origin: SITE, "content-type": "application/json", "cf-connecting-ip": "203.0.113.7" },
        body: JSON.stringify({ provider: "google", idToken: { token: await idToken(email) }, ...(requestSignUp && { requestSignUp }) }),
      }),
    );

  it("makes an account only when sign-up asks, with a username of its own and the address verified", async () => {
    expect((await signIn("ann@example.com")).ok).toBe(false);
    expect(await db.select().from(schema.user)).toEqual([]);
    expect((await signIn("ann@example.com", true)).status).toBe(200);
    const [made] = await db.select().from(schema.user);
    expect(made).toMatchObject({ email: "ann@example.com", name: "Ann Lee", emailVerified: true });
    expect(made?.username).toMatch(/^learner\d{6}$/);
    expect(made?.displayUsername).toBe(made?.username);
    // The next time it signs in to the same account.
    expect((await signIn("ann@example.com")).status).toBe(200);
    expect(await db.select().from(schema.user)).toHaveLength(1);
  });

  it("makes no second account for a Gmail mailbox an account has under another spelling", async () => {
    await api(
      new Request(`${SITE}/api/auth/sign-up/email`, {
        method: "POST",
        headers: { origin: SITE, "content-type": "application/json", "cf-connecting-ip": "203.0.113.7" },
        body: JSON.stringify({ name: "Ann", email: "annlee@gmail.com", password: "password123", username: "ann" }),
      }),
    );
    expect((await signIn("ann.lee@gmail.com", true)).ok).toBe(false);
    expect(await db.select({ email: schema.user.email }).from(schema.user)).toEqual([{ email: "annlee@gmail.com" }]);
  });
});

describe("newUsername", () => {
  it("is learner and six digits, free and valid", async () => {
    const db = await createTestDb();
    const name = await newUsername(db);
    expect(name).toMatch(/^learner\d{6}$/);
    await db.close();
  });
});
