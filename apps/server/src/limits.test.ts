import { schema } from "@ga/db";
import { createTestDb } from "@ga/db/testing";
import { eq } from "drizzle-orm";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import type { Config } from "./config.ts";
import { type Api, createApi, openServices } from "./handler.ts";
import { RPC_REQUESTS } from "./limits.ts";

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
  api = createApi({ ...(await openServices(config, db, [])), mail: async () => {} });
});
afterEach(async () => {
  await db.close();
});

/** listCourses calls the catalog as a page would, from address when given. */
const listCourses = (address?: string) =>
  api(
    new Request(`${SITE}/api/rpc/ga.catalog.v1.CatalogService/ListCourses`, {
      method: "POST",
      headers: { "content-type": "application/json", ...(address && { "cf-connecting-ip": address }) },
      body: "{}",
    }),
  );

describe("the Connect services' rate limit", () => {
  it("refuses an address beyond its requests of the minute, and no other", async () => {
    expect((await listCourses("203.0.113.7")).status).toBe(200);
    await db
      .update(schema.requestLimit)
      .set({ points: RPC_REQUESTS - 1 })
      .where(eq(schema.requestLimit.key, "rpc:ip:203.0.113.7"));
    expect((await listCourses("203.0.113.7")).status).toBe(200);
    const refused = await listCourses("203.0.113.7");
    expect(refused.status).toBe(429);
    expect(await refused.json()).toEqual({ code: "resource_exhausted", message: "too many requests; wait a moment" });
    expect(Number(refused.headers.get("retry-after"))).toBeGreaterThan(0);
    expect((await listCourses("203.0.113.8")).status).toBe(200);
  });

  it("does not count a request without an address, as in development", async () => {
    expect((await listCourses()).status).toBe(200);
    expect(await db.select().from(schema.requestLimit)).toEqual([]);
  });
});
