// Fakes of the outside world for the tests: a fetch answering from a table of routes, a clock and captured output.
import type { Io } from "./cli.ts";

/** Route answers a request to a path. */
export type Route = (body: unknown, init: RequestInit) => Response | Promise<Response>;

/** FakeCall is one request the fake fetch saw. */
export interface FakeCall {
  readonly url: string;
  readonly path: string;
  readonly headers: Headers;
  readonly body: unknown;
}

/** json makes a JSON response. */
export const json = (body: unknown, status = 200, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", ...headers } });

/** rpcError makes a Connect error response. */
export const rpcError = (code: string, message: string, status: number) => json({ code, message }, status);

/** fakeIo builds an Io whose fetch answers from routes keyed by path; each route may be a list answered in turn. */
export function fakeIo(routes: Record<string, Route | Route[]>, extra: Partial<Io> = {}) {
  let clock = Date.parse("2026-12-02T00:00:00Z");
  const calls: FakeCall[] = [];
  const out: string[] = [];
  const err: string[] = [];
  const opened: string[] = [];
  const sleeps: number[] = [];
  const fetch = (async (input: Request | string | URL, init: RequestInit = {}) => {
    const url = input instanceof Request ? input.url : String(input);
    const path = new URL(url).pathname;
    const text = typeof init.body === "string" ? init.body : init.body ? new TextDecoder().decode(init.body as Uint8Array) : "";
    const body = text ? JSON.parse(text) : undefined;
    calls.push({ url, path, headers: new Headers(init.headers), body });
    const route = routes[path];
    const handler = Array.isArray(route) ? route.shift() : route;
    if (!handler) throw new TypeError(`fetch failed: no route ${path}`);
    return handler(body, init);
  }) as typeof globalThis.fetch;
  const io: Io = {
    fetch,
    now: () => clock,
    sleep: async (ms) => {
      sleeps.push(ms);
      clock += ms;
    },
    env: {},
    home: "/nonexistent-home",
    cwd: "/",
    stdout: (t) => out.push(t),
    stderr: (t) => err.push(t),
    openBrowser: (url) => opened.push(url),
    ...extra,
  };
  return { io, calls, out, err, opened, sleeps };
}
