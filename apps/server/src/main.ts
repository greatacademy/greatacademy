// The API server. `node server.mjs` serves HTTP on PORT. With SUBJECT_URLS it reaches each subject in a process of its
// own; without it, it compiles every subject before it listens, so that a pod is ready only once the content is in
// memory. `subject <id>` compiles one subject and serves its gateway on PORT, for the API servers. `job daily|quarter`
// runs a scheduled job, `migrate` applies the migrations in MIGRATIONS (libs/db/drizzle), and `grant-admin <email>` makes
// an adult's account an administrator; each exits.

import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import type { CompiledSubject, SubjectGateway } from "@ga/content";
import { connect, grantAdminByEmail, migrate } from "@ga/db";

import { readConfig } from "./config.ts";
import type { Api } from "./handler.ts";

/** HEALTH answers the probes of deploy/k8s. */
const HEALTH = "/healthz";

/** VERSION is where a subject's process tells the commit it was built from, GA_VERSION, or "dev". */
const VERSION = "/version";

/** toRequest turns a Node request into a fetch Request on the site's origin, whatever host it came in by. */
function toRequest(req: IncomingMessage, origin: string, signal: AbortSignal): Request {
  const headers = new Headers();
  for (const [name, value] of Object.entries(req.headers)) {
    if (value === undefined) continue;
    for (const v of Array.isArray(value) ? value : [value]) headers.append(name, v);
  }
  const body = req.method === "GET" || req.method === "HEAD" ? undefined : (Readable.toWeb(req) as ReadableStream<Uint8Array>);
  return new Request(new URL(req.url ?? "/", origin), {
    method: req.method ?? "GET",
    headers,
    signal,
    ...(body && { body, duplex: "half" }),
  });
}

/** send writes a fetch Response to a Node response, streaming its body. */
async function send(response: Response, res: ServerResponse): Promise<void> {
  const cookies = response.headers.getSetCookie();
  const headers: Record<string, string | string[]> = {};
  for (const [name, value] of response.headers) if (name !== "set-cookie") headers[name] = value;
  if (cookies.length > 0) headers["set-cookie"] = cookies;
  res.writeHead(response.status, headers);
  if (!response.body) {
    res.end();
    return;
  }
  await pipeline(Readable.fromWeb(response.body as import("node:stream/web").ReadableStream), res);
}

/** serve answers each request with api, logging what fails. */
function serve(api: Api, origin: string) {
  return async (req: IncomingMessage, res: ServerResponse) => {
    if (req.url === HEALTH) {
      res.writeHead(200, { "content-type": "text/plain" }).end("ok");
      return;
    }
    const aborted = new AbortController();
    res.on("close", () => {
      if (!res.writableFinished) aborted.abort();
    });
    try {
      await send(await api(toRequest(req, origin, aborted.signal)), res);
    } catch (e) {
      if (aborted.signal.aborted) return;
      console.error(`${req.method} ${req.url?.split("?")[0]} failed`, e instanceof Error ? (e.stack ?? e.message) : e);
      if (!res.headersSent) res.writeHead(500, { "content-type": "text/plain" }).end("Internal Server Error");
      else res.destroy();
    }
  };
}

/** SUBJECTS compile each subject by its id, importing its content package only when it is asked for. */
const SUBJECTS: Readonly<Record<string, () => Promise<CompiledSubject>>> = {
  math: () => import("@ga/content-math").then((m) => m.compileMath()),
  english: () => import("@ga/content-english").then((m) => m.compileEnglish()),
  chinese: () => import("@ga/content-chinese").then((m) => m.compileChinese()),
  physics: () => import("@ga/content-physics").then((m) => m.compilePhysics()),
};

/**
 * compileSubjects compiles every subject. Their packages, like the API's, are imported only by the commands that use them,
 * so that `migrate` starts in little memory: building the subjects' topics takes most of a pod's.
 */
async function compileSubjects() {
  const subjects = await Promise.all(Object.values(SUBJECTS).map((compile) => compile()));
  const { CompileError, requirementIssues } = await import("@ga/content");
  const issues = requirementIssues(subjects);
  if (issues.length > 0) throw new CompileError(issues);
  return subjects;
}

/**
 * subjectGateways reaches the subjects: through the processes of SUBJECT_URLS, or, without them, by compiling every
 * subject here. The API reads each subject's manifest once, so it waits, up to five minutes, until each process runs the
 * commit it runs itself: the subjects' pods roll out with the API's, from the same image.
 */
async function subjectGateways(urls: ReadonlyMap<string, string>, version = "dev"): Promise<SubjectGateway[]> {
  const { localGateway, remoteGateway } = await import("@ga/api");
  if (urls.size === 0) return (await compileSubjects()).map(localGateway);
  const deadline = Date.now() + 300_000;
  for (const [id, url] of urls) {
    for (;;) {
      const running = await fetch(new URL(VERSION, url)).then(
        (r) => (r.ok ? r.text() : undefined),
        () => undefined,
      );
      if (running === version) break;
      if (Date.now() > deadline) throw new Error(`subject ${id} at ${url} runs ${running ?? "nothing"}, not ${version}`);
      await new Promise((resolve) => setTimeout(resolve, 2000));
    }
  }
  return [...urls.values()].map((url) => remoteGateway(url));
}

const [command, name] = process.argv.slice(2);

if (command === "subject") {
  // A subject's process needs neither the database nor the API's settings: only its content and a port.
  const compile = name === undefined ? undefined : SUBJECTS[name];
  if (!compile) throw new Error(`usage: subject <${Object.keys(SUBJECTS).join("|")}>`);
  const started = performance.now();
  const { gatewayHandler, localGateway } = await import("@ga/api");
  const gateway = gatewayHandler(localGateway(await compile()));
  const version = process.env.GA_VERSION ?? "dev";
  const handler = async (request: Request) => (new URL(request.url).pathname === VERSION ? new Response(version) : gateway(request));
  console.log(`${name} ready in ${Math.round(performance.now() - started)} ms`);
  const server = createServer(serve(handler, "http://subject"));
  server.keepAliveTimeout = 65_000;
  const port = Number(process.env.PORT ?? "8080");
  server.listen(port, () => console.log(`listening on ${port}`));
  const stop = () => {
    server.close(() => process.exit(0));
    server.closeIdleConnections();
    setTimeout(() => process.exit(0), 25_000).unref();
  };
  process.once("SIGTERM", stop);
  process.once("SIGINT", stop);
} else {
  await runApi();
}

/** runApi runs the API server, a scheduled job or a command of the database. */
async function runApi() {
  const config = readConfig(process.env);

  if (command === "migrate") {
    await migrate(config.databaseUrl, process.env.MIGRATIONS ?? "drizzle");
    console.log("migrated");
    process.exit(0);
  }
  if (command === "grant-admin") {
    if (!name) throw new Error("usage: grant-admin <email>");
    const conn = connect(config.databaseUrl, 1);
    try {
      await grantAdminByEmail(conn.db, name, new Date());
      console.log("granted");
    } finally {
      await conn.close();
    }
    process.exit(0);
  }
  if (command !== undefined && command !== "job")
    throw new Error(`unknown command ${command}; the commands are job, subject, migrate and grant-admin`);

  const started = performance.now();
  // The daily job, and the quarter-hourly one without AI keys to judge essays, use no subject.
  const usesSubjects = command !== "job" || (name === "quarter" && config.aiKeysSecret !== undefined);
  const subjects = usesSubjects ? await subjectGateways(config.subjectUrls, config.version) : [];
  const { createApi, isJob, openServices, runJob } = await import("./handler.ts");
  const conn = connect(config.databaseUrl, command === "job" ? 2 : 10);
  const services = await openServices(config, conn.db, subjects);
  console.log(`subjects ready in ${Math.round(performance.now() - started)} ms`);

  if (command === "job") {
    if (!isJob(name)) throw new Error(`unknown job ${name}; the jobs are daily and quarter`);
    try {
      await runJob(services, name, Date.now());
    } finally {
      await conn.close();
    }
  } else {
    const server = createServer(serve(createApi(services), config.siteUrl));
    // Longer than the load balancer's idle timeout, so that the server never closes a connection it is about to reuse.
    server.keepAliveTimeout = 65_000;
    server.listen(config.port, () => console.log(`listening on ${config.port}`));
    const stop = () => {
      console.log("stopping");
      server.close(() => void conn.close().then(() => process.exit(0)));
      server.closeIdleConnections();
      setTimeout(() => process.exit(0), 25_000).unref();
    };
    process.once("SIGTERM", stop);
    process.once("SIGINT", stop);
  }
}
