import { schema } from "@ga/db";
import { createTestDb } from "@ga/db/testing";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { gmailKey, isDisposable } from "./addresses.ts";
import type { Config } from "./config.ts";
import type { Email } from "./email.ts";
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

describe("isDisposable", () => {
  it("knows throwaway mailbox services and their subdomains, and no ordinary provider", () => {
    expect(isDisposable("a@mailinator.com")).toBe(true);
    expect(isDisposable("a@MAILINATOR.com")).toBe(true);
    expect(isDisposable("a@x.mailinator.com")).toBe(true);
    for (const domain of ["gmail.com", "outlook.com", "qq.com", "163.com", "icloud.com", "greatacademy.dev"])
      expect(isDisposable(`a@${domain}`)).toBe(false);
  });
});

describe("gmailKey", () => {
  it("drops dots and what follows a + in Gmail's names, and treats googlemail.com as gmail.com", () => {
    expect(gmailKey("Ann.Lee+kid1@gmail.com")).toBe("annlee@gmail.com");
    expect(gmailKey("annlee@GoogleMail.com")).toBe("annlee@gmail.com");
  });
  it("leaves every other domain alone", () => {
    expect(gmailKey("ann.lee+kid1@outlook.com")).toBeNull();
  });
});

describe("sign-up and sign-in by address", () => {
  let db: Awaited<ReturnType<typeof createTestDb>>;
  let api: Api;
  let sent: Email[];

  beforeEach(async () => {
    db = await createTestDb();
    sent = [];
    api = createApi({
      ...(await openServices(config, db, [])),
      mail: async (email) => {
        sent.push(email);
      },
    });
  });
  afterEach(async () => {
    await db.close();
  });

  /** post sends a request to the account service as the site's page would. */
  const post = (path: string, body: unknown) =>
    api(
      new Request(`${SITE}/api/auth${path}`, {
        method: "POST",
        headers: { origin: SITE, "content-type": "application/json", "cf-connecting-ip": "203.0.113.7" },
        body: JSON.stringify(body),
      }),
    );
  const account = { name: "Ann", email: "ann.lee@gmail.com", password: "password123", username: "ann" };

  it("refuses a throwaway mailbox", async () => {
    const res = await post("/sign-up/email", { ...account, email: "ann@mailinator.com" });
    expect(res.status).toBe(400);
    expect(await res.json()).toMatchObject({ code: "DISPOSABLE_EMAIL" });
  });

  it("refuses another spelling of a Gmail mailbox that has an account, and signs in to it", async () => {
    expect((await post("/sign-up/email", account)).status).toBe(200);
    for (const email of ["annlee@gmail.com", "Ann.Lee+maths@googlemail.com"]) {
      const res = await post("/sign-up/email", { ...account, email, username: "ann2" });
      expect(res.status).toBe(422);
      expect(await res.json()).toMatchObject({ code: "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL" });
    }
    const signIn = await post("/sign-in/email", { email: "annlee+x@gmail.com", password: account.password });
    expect(signIn.status).toBe(200);
    expect(await signIn.json()).toMatchObject({ user: { email: "ann.lee@gmail.com" } });
  });

  it("sends the password reset of another spelling to the account's own address", async () => {
    await post("/sign-up/email", account);
    sent = [];
    const res = await post("/request-password-reset", { email: "annlee@gmail.com", redirectTo: `${SITE}/reset-password` });
    expect(res.status).toBe(200);
    expect(sent.map((e) => e.to)).toEqual(["ann.lee@gmail.com"]);
    // The token is kept hashed, and the link still resets the password.
    const token = /reset-password\/([^?\s]+)/.exec(sent[0]!.text)?.[1];
    expect(token).toBeTruthy();
    const kept = await db.select({ identifier: schema.verification.identifier }).from(schema.verification);
    expect(kept.some((v) => v.identifier.includes(token!))).toBe(false);
    expect((await post("/reset-password", { token, newPassword: "another-password" })).status).toBe(200);
    expect((await post("/sign-in/email", { email: account.email, password: "another-password" })).status).toBe(200);
  });

  it("sends the verification email on sign-up", async () => {
    await post("/sign-up/email", account);
    expect(sent.map((e) => e.to)).toEqual(["ann.lee@gmail.com"]);
  });
});
