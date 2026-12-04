import { schema } from "@ga/db";
import { createTestDb } from "@ga/db/testing";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { AUTH_RATE_LIMIT } from "./auth.ts";

const SITE = "http://localhost:4700";

let db: Awaited<ReturnType<typeof createTestDb>>;
let auth: { handler: (request: Request) => Promise<Response> };

// better-auth limits only in production, so the limit is turned on here as production has it.
beforeEach(async () => {
  db = await createTestDb();
  auth = betterAuth({
    baseURL: SITE,
    basePath: "/api/auth",
    secret: "s".repeat(32),
    advanced: { ipAddress: { ipAddressHeaders: ["cf-connecting-ip"] } },
    database: drizzleAdapter(db, { provider: "pg", schema }),
    emailAndPassword: { enabled: true },
    rateLimit: { ...AUTH_RATE_LIMIT, enabled: true },
  });
});
afterEach(async () => {
  await db.close();
});

const signIn = (address: string) =>
  auth.handler(
    new Request(`${SITE}/api/auth/sign-in/email`, {
      method: "POST",
      headers: { "content-type": "application/json", origin: SITE, "cf-connecting-ip": address },
      body: JSON.stringify({ email: "a@example.com", password: "not the password" }),
    }),
  );

describe("the account service's rate limit", () => {
  it("refuses a fourth sign-in from one address in 10 seconds, counted in the database", async () => {
    const statuses = [];
    for (let i = 0; i < 4; i++) statuses.push((await signIn("203.0.113.9")).status);
    expect(statuses).toEqual([401, 401, 401, 429]);
    expect((await signIn("203.0.113.10")).status).toBe(401);
    expect(await db.select({ count: schema.rateLimit.count }).from(schema.rateLimit)).toHaveLength(2);
  });

  it("does not count reading the session", async () => {
    for (let i = 0; i < 150; i++) {
      const read = await auth.handler(new Request(`${SITE}/api/auth/get-session`, { headers: { "cf-connecting-ip": "203.0.113.9" } }));
      expect(read.status).toBe(200);
    }
    expect(await db.select().from(schema.rateLimit)).toEqual([]);
  });
});
