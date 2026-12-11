import { type Code, ConnectError } from "@connectrpc/connect";
import type { ProblemRef, SubjectGateway, SubjectManifest } from "@ga/content";

/** GATEWAY_PATH is where a subject's process serves its gateway, one path a method, each a POST of JSON. */
export const GATEWAY_PATH = "/gateway/";

/** GatewayFetch is how a remote gateway calls its subject's process: fetch, or a handler in tests. */
export type GatewayFetch = (request: Request) => Promise<Response>;

type Body = {
  readonly refs?: readonly ProblemRef[];
  readonly topic?: string;
  readonly kp?: number;
  readonly ref?: ProblemRef;
  readonly response?: string;
  readonly id?: string;
};

/**
 * gatewayHandler serves a gateway over HTTP, so that a subject can run in a process of its own: the method is the last
 * part of the path and its arguments a JSON object. A failure answers 500 with its message and, for a ConnectError, its
 * code, which the remote gateway throws again.
 */
export function gatewayHandler(gateway: SubjectGateway): (request: Request) => Promise<Response> {
  const methods: Record<string, (b: Body) => Promise<unknown>> = {
    manifest: () => gateway.manifest(),
    problems: (b) => gateway.problems(b.refs ?? []),
    lesson: (b) => gateway.lesson(b.topic ?? "", b.kp ?? 0),
    judge: (b) => gateway.judge(b.ref!, b.response ?? ""),
    passage: (b) => gateway.passage(b.id ?? ""),
  };
  return async (request) => {
    const path = new URL(request.url).pathname;
    const method = path.startsWith(GATEWAY_PATH) ? methods[path.slice(GATEWAY_PATH.length)] : undefined;
    if (!method || request.method !== "POST") return new Response("Not Found", { status: 404 });
    try {
      const body = (await request.json()) as Body;
      return Response.json(await method(body));
    } catch (e) {
      const error =
        e instanceof ConnectError ? { message: e.rawMessage, code: e.code } : { message: e instanceof Error ? e.message : String(e) };
      return Response.json({ error }, { status: 500 });
    }
  };
}

/**
 * remoteGateway is the gateway of a subject served by gatewayHandler at base, such as http://subject-math:8080. The
 * manifest is asked for once, when the registry opens.
 */
export function remoteGateway(base: string, call: GatewayFetch = fetch): SubjectGateway {
  const post = async <T>(method: string, body: object): Promise<T> => {
    const response = await call(
      new Request(`${base.replace(/\/$/, "")}${GATEWAY_PATH}${method}`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body),
      }),
    );
    if (response.ok) return (await response.json()) as T;
    const failure = (await response.json().catch(() => undefined)) as { error?: { message: string; code?: Code } } | undefined;
    const message = failure?.error?.message ?? `${method} answered ${response.status}`;
    throw failure?.error?.code !== undefined ? new ConnectError(message, failure.error.code) : new Error(message);
  };
  return {
    manifest: () => post<SubjectManifest>("manifest", {}),
    problems: (refs) => post("problems", { refs }),
    lesson: (topic, kp) => post("lesson", { topic, kp }),
    judge: (ref, response) => post("judge", { ref, response }),
    passage: (id) => post("passage", { id }),
  };
}
