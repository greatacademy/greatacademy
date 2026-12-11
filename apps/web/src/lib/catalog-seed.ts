import { toJsonString } from "@bufbuild/protobuf";
import { Code, ConnectError, createClient } from "@connectrpc/connect";
import { createConnectTransport } from "@connectrpc/connect-web";
import { BillingService, ListPlansResponseSchema } from "@ga/proto/billing/v1/billing_pb";
import { CatalogService, GetCourseResponseSchema, ListCoursesResponseSchema } from "@ga/proto/catalog/v1/catalog_pb";
import { createServerFn } from "@tanstack/react-start";

import { API_DEV, API_UPSTREAM } from "./upstream.ts";

// The server's own transport, straight to the API server: the pages that introduce Great Academy are rendered with their
// courses and prices in them, for visitors and for search engines alike (docs/architecture.md §5).
const serverTransport = createConnectTransport({
  baseUrl: `${import.meta.env.PROD ? API_UPSTREAM : (globalThis.process?.env?.API_URL ?? API_DEV)}/api/rpc`,
  // Workers refuse the "error" redirect mode Connect asks for; the catalog and the plans never redirect.
  fetch: (input, init) => fetch(input, { ...init, redirect: "manual" }),
  // The pages are the web app's, which is shown the subjects listed to it alone.
  interceptors: [
    (next) => (request) => {
      request.header.set("x-ga-client", "web");
      return next(request);
    },
  ],
});
const serverCatalog = createClient(CatalogService, serverTransport);
const serverBilling = createClient(BillingService, serverTransport);

/** CATALOG_TTL is how long a server keeps the catalog it fetched: it changes only with a release of the API server. */
const CATALOG_TTL = 5 * 60_000;

const kept = new Map<string, { at: number; json: string }>();

/**
 * cached answers from the Worker's own memory, then from the data center's cache, which every Worker there shares, and only
 * then from the API server; a fresh answer goes into both. Without a Cache API, as in development, only memory is used.
 */
async function cached(key: string, load: () => Promise<string | undefined>) {
  const now = Date.now();
  const hit = kept.get(key);
  if (hit && now - hit.at < CATALOG_TTL) return hit.json;
  const cache = typeof caches === "undefined" ? undefined : (caches as { default?: Cache }).default;
  const url = `https://greatacademy.dev/__seed/${key}`;
  const stored = await cache?.match(url).catch(() => undefined);
  if (stored) {
    const json = await stored.text();
    kept.set(key, { at: now, json });
    return json;
  }
  const json = await load();
  if (json === undefined) return undefined;
  kept.set(key, { at: now, json });
  const response = new Response(json, {
    headers: { "content-type": "application/json", "cache-control": `max-age=${CATALOG_TTL / 1000}` },
  });
  await cache?.put(url, response).catch(() => undefined);
  return json;
}

/**
 * catalogSeed is the catalog as a JSON string, for the server's first render of a public page; without the API server it is
 * undefined, and the page fetches the catalog in the browser as before.
 */
export const catalogSeed = createServerFn({ method: "GET" }).handler(async (): Promise<string | undefined> => {
  return cached("catalog", async () => {
    try {
      return toJsonString(ListCoursesResponseSchema, await serverCatalog.listCourses({}));
    } catch {
      return undefined;
    }
  });
});

/** CourseSeed is a course as a JSON string for its page, "missing" when there is no such course, or undefined without the API server. */
export type CourseSeed = string | "missing" | undefined;

/** courseSeed is a course's outline as JSON, for the first render of its page. */
export const courseSeed = createServerFn({ method: "GET" })
  .validator((id: unknown) => {
    if (typeof id !== "string" || id.length > 120) throw new Error("a course id");
    return id;
  })
  .handler(async ({ data: courseId }): Promise<CourseSeed> => {
    let missing = false;
    const json = await cached(`course/${encodeURIComponent(courseId)}`, async () => {
      try {
        return toJsonString(GetCourseResponseSchema, await serverCatalog.getCourse({ courseId }));
      } catch (e) {
        missing = ConnectError.from(e).code === Code.NotFound;
        return undefined;
      }
    });
    return json ?? (missing ? "missing" : undefined);
  });

/** plansSeed is the plans and their prices as a JSON string, for the first render of the pricing page; undefined without the API server. */
export const plansSeed = createServerFn({ method: "GET" }).handler(async (): Promise<string | undefined> => {
  return cached("plans", async () => {
    try {
      return toJsonString(ListPlansResponseSchema, await serverBilling.listPlans({}));
    } catch {
      return undefined;
    }
  });
});
