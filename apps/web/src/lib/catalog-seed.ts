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
});
const serverCatalog = createClient(CatalogService, serverTransport);
const serverBilling = createClient(BillingService, serverTransport);

/** CATALOG_TTL is how long a server keeps the catalog it fetched: it changes only with a release of the API server. */
const CATALOG_TTL = 5 * 60_000;

let kept: { at: number; json: string } | undefined;

/**
 * catalogSeed is the catalog as a JSON string, for the server's first render of a public page; without the API server it is
 * undefined, and the page fetches the catalog in the browser as before.
 */
export const catalogSeed = createServerFn({ method: "GET" }).handler(async (): Promise<string | undefined> => {
  if (kept && Date.now() - kept.at < CATALOG_TTL) return kept.json;
  try {
    const json = toJsonString(ListCoursesResponseSchema, await serverCatalog.listCourses({}));
    kept = { at: Date.now(), json };
    return json;
  } catch {
    return undefined;
  }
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
    try {
      return toJsonString(GetCourseResponseSchema, await serverCatalog.getCourse({ courseId }));
    } catch (e) {
      return ConnectError.from(e).code === Code.NotFound ? "missing" : undefined;
    }
  });

let keptPlans: { at: number; json: string } | undefined;

/** plansSeed is the plans and their prices as a JSON string, for the first render of the pricing page; undefined without the API server. */
export const plansSeed = createServerFn({ method: "GET" }).handler(async (): Promise<string | undefined> => {
  if (keptPlans && Date.now() - keptPlans.at < CATALOG_TTL) return keptPlans.json;
  try {
    const json = toJsonString(ListPlansResponseSchema, await serverBilling.listPlans({}));
    keptPlans = { at: Date.now(), json };
    return json;
  } catch {
    return undefined;
  }
});
