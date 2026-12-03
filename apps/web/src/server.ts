import handler from "@tanstack/react-start/server-entry";

import { localizedPath, pathLocale } from "./lib/locale-path.ts";
import { API_UPSTREAM } from "./lib/upstream.ts";

/** API_PREFIX is the part of the site the API serves. */
const API_PREFIX = "/api/";

/**
 * toApi forwards a request to the API server as it came, body streamed, and its answer back as it went, redirects
 * included. The host is in the same zone, so the server still sees the learner's address in CF-Connecting-IP.
 */
function toApi(request: Request, url: URL): Promise<Response> {
  return fetch(new Request(`${API_UPSTREAM}${url.pathname}${url.search}`, request), { redirect: "manual" });
}

/**
 * prefersChinese reports whether a visitor would read Chinese: the language they last chose or read, else their
 * browser's. Search engines send neither, and read the English pages, which name the Chinese ones as alternates.
 */
function prefersChinese(request: Request): boolean {
  const saved = /(?:^|;\s*)ga-locale=([^;]*)/.exec(request.headers.get("cookie") ?? "")?.[1];
  if (saved) return saved === "zh-CN";
  return /^zh\b/i.test(request.headers.get("accept-language") ?? "");
}

/**
 * toChinese sends a visitor who reads Chinese from a public page's English address to its Chinese one
 * (docs/experience.md §2). Only a visit asks: a page's links already lead to the visitor's language.
 */
function toChinese(request: Request, url: URL): Response | undefined {
  if (request.method !== "GET" || pathLocale(url.pathname).locale !== "en" || !prefersChinese(request)) return undefined;
  const headers = new Headers({ location: `${localizedPath(url.pathname, "zh-CN")}${url.search}`, vary: "Cookie, Accept-Language" });
  headers.set("cache-control", "private, no-store");
  return new Response(null, { status: 302, headers });
}

/** The Worker: the API under /api/, and TanStack Start for the pages, the static files and the recordings. */
export default {
  fetch(...args: Parameters<typeof handler.fetch>) {
    const [request] = args;
    const url = new URL(request.url);
    if (import.meta.env.PROD && url.pathname.startsWith(API_PREFIX)) return toApi(request, url);
    return toChinese(request, url) ?? handler.fetch(...args);
  },
};
