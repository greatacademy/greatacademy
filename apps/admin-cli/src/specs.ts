// The commands' help and output schemas, written for agents first: terse, exact, one screen.

/** STATUSES are a report's statuses. */
export const STATUSES = ["open", "fixed", "wontfix", "duplicate"] as const;
/** KINDS are the kinds of report. */
export const KINDS = ["wrong-verdict", "wrong-content", "unclear", "typo", "media", "other"] as const;
/** STEPS are the steps a report names. */
export const STEPS = ["explanation", "example", "question", "passage", "conversation"] as const;
/** GROUP_BY are what reports stats counts by. */
export const GROUP_BY = ["topic", "course", "subject", "kind", "step", "target", "status"] as const;

/** Flag describes one flag of a command. */
export interface Flag {
  readonly type: "string" | "boolean";
  readonly desc: string;
  readonly choices?: readonly string[];
  readonly default?: string;
  /** multiple is true for a flag that may be given more than once. */
  readonly multiple?: boolean;
}

/** CommandSpec describes a command: its arguments, flags, an example and its output. */
export interface CommandSpec {
  readonly name: string;
  readonly summary: string;
  readonly usage: string;
  /** args are the names of the positional arguments; a trailing "..." takes the rest. */
  readonly args: readonly string[];
  readonly flags: Readonly<Record<string, Flag>>;
  readonly example: string;
  /** list is true for a command printing JSONL with a final {"next_cursor"} line when there is more. */
  readonly list: boolean;
  /** output is the JSON Schema of one printed object (of each line, for a list). */
  readonly output: Record<string, unknown>;
}

/** GLOBAL_FLAGS are the flags every command takes. */
export const GLOBAL_FLAGS: Readonly<Record<string, Flag>> = {
  api: { type: "string", desc: "API server URL (env GA_API_URL)", default: "https://greatacademy.dev" },
  format: { type: "string", desc: "output format", choices: ["json", "table"], default: "json" },
  help: { type: "boolean", desc: "show this command's help" },
};

const filters: Record<string, Flag> = {
  status: { type: "string", desc: "report status", choices: STATUSES },
  kind: { type: "string", desc: "report kind", choices: KINDS },
  step: { type: "string", desc: "step reported", choices: STEPS },
  subject: { type: "string", desc: "subject id, e.g. math" },
  course: { type: "string", desc: "course id" },
  topic: { type: "string", desc: "topic id (a passage id for passage reports)" },
  target: { type: "string", desc: "exact target, e.g. <course>/<topic>/<kp>/question/<seed>" },
  since: { type: "string", desc: "created since: ISO time or a span back from now (30m, 24h, 7d, 2w)" },
};

const str = { type: "string" } as const;
const int = { type: "integer" } as const;
const time = { type: ["string", "null"], format: "date-time" } as const;
const obj = (properties: Record<string, unknown>, required = Object.keys(properties)) => ({
  type: "object",
  properties,
  required,
});
const text = obj({ en: str, zh: str }, []);

const report = obj({
  id: str,
  subject_id: str,
  course_id: str,
  topic_id: str,
  step: { type: "string", enum: STEPS },
  target: str,
  kind: { type: "string", enum: KINDS },
  comment: str,
  status: { type: "string", enum: STATUSES },
  note: str,
  commit: str,
  version: str,
  created_at: time,
  resolved_at: time,
  reports: { ...int, description: "reports of the same target, this one included" },
  learner: { type: "boolean", description: "the learner's account remains" },
});

const anyObject = { type: "object", additionalProperties: true } as const;

const COMMANDS: readonly CommandSpec[] = [
  {
    name: "login",
    summary: "sign in by device code (approve in the browser as an admin)",
    usage: "ga-admin login [--no-browser]",
    args: [],
    flags: { "no-browser": { type: "boolean", desc: "print the URL only; do not open a browser" } },
    example: "ga-admin login --no-browser",
    list: false,
    output: {
      description: 'first line {"verification_uri_complete","user_code","expires_in"}; then this object once approved',
      ...obj({ ok: { const: true }, email: str, expires_at: time }),
    },
  },
  {
    name: "logout",
    summary: "sign out and forget the stored token",
    usage: "ga-admin logout",
    args: [],
    flags: {},
    example: "ga-admin logout",
    list: false,
    output: obj({ ok: { const: true }, signed_out: { type: "boolean", description: "false when no token was stored" } }),
  },
  {
    name: "whoami",
    summary: "show the signed-in administrator",
    usage: "ga-admin whoami",
    args: [],
    flags: {},
    example: "ga-admin whoami",
    list: false,
    output: obj({ user_id: str, email: str, api: str, expires_at: time }),
  },
  {
    name: "reports list",
    summary: "list content reports, newest first (default --status open)",
    usage: "ga-admin reports list [filters] [--limit n] [--cursor c]",
    args: [],
    flags: {
      ...filters,
      status: { ...filters.status!, default: "open", choices: [...STATUSES, "all"] },
      limit: { type: "string", desc: "page size, 1..200", default: "50" },
      cursor: { type: "string", desc: "next_cursor of the page before" },
    },
    example: "ga-admin reports list --status open --kind wrong-verdict --since 7d --limit 20",
    list: true,
    output: report,
  },
  {
    name: "reports stats",
    summary: "count reports grouped by a field (default --by topic, all statuses)",
    usage: "ga-admin reports stats [--by field] [filters] [--limit n]",
    args: [],
    flags: {
      by: { type: "string", desc: "field to group by", choices: GROUP_BY, default: "topic" },
      ...filters,
      limit: { type: "string", desc: "most groups, 1..500", default: "50" },
    },
    example: "ga-admin reports stats --by topic --status open",
    list: true,
    output: obj({ key: str, count: int }),
  },
  {
    name: "reports show",
    summary: "show a report with what was shown, the step now, and its source files",
    usage: "ga-admin reports show <id>",
    args: ["id"],
    flags: {},
    example: "ga-admin reports show 3f2a9c",
    list: false,
    output: obj(
      {
        report,
        shown: { ...anyObject, description: "what the learner saw: ref, texts, and response/correct for a question" },
        now: { type: ["object", "null"], description: "the same step from the current content; null when gone" },
        changed: { type: "boolean", description: "the content parts of shown and now differ" },
        source: { type: "array", items: str, maxItems: 5, description: "files under content/ naming the id; only inside the repo" },
      },
      ["report", "shown", "now", "changed"],
    ),
  },
  {
    name: "reports resolve",
    summary: "set the status of reports, with a note and the fixing commit",
    usage: "ga-admin reports resolve <id...> --status fixed|wontfix|duplicate|open [--note text] [--commit sha]",
    args: ["id..."],
    flags: {
      status: { type: "string", desc: "new status (required)", choices: STATUSES },
      note: { type: "string", desc: "what was done and why" },
      commit: { type: "string", desc: "commit that fixed the step" },
    },
    example: 'ga-admin reports resolve 3f2a9c 77b1e0 --status fixed --note "fixed sign in solution" --commit a1b2c3d',
    list: false,
    output: obj({ resolved: { type: "array", items: str, description: "ids changed; unknown ids are left out" } }),
  },
  {
    name: "content problem",
    summary: "render a problem of a knowledge point with its answer",
    usage: "ga-admin content problem <course> <topic> <kp> <seed>",
    args: ["course", "topic", "kp", "seed"],
    flags: {},
    example: "ga-admin content problem algebra-1 solving-linear-equations 0 4",
    list: false,
    output: obj({ problem: anyObject, answer: anyObject, checkable: { type: "boolean" } }),
  },
  {
    name: "content topic",
    summary: "preview a topic: knowledge points, examples, links",
    usage: "ga-admin content topic <course> <topic> [--seed n]",
    args: ["course", "topic"],
    flags: { seed: { type: "string", desc: "seed of the worked examples", default: "1" } },
    example: "ga-admin content topic algebra-1 solving-linear-equations --seed 2",
    list: false,
    output: obj({
      topic_id: str,
      title: text,
      summary: text,
      xp: int,
      practice_only: { type: "boolean" },
      knowledge_points: { type: "array", items: anyObject },
      prerequisites: { type: "array", items: obj({ topic_id: str, title: text }) },
      dependents: { type: "array", items: obj({ topic_id: str, title: text }) },
    }),
  },
  {
    name: "sessions list",
    summary: "list command-line sessions",
    usage: "ga-admin sessions list",
    args: [],
    flags: {},
    example: "ga-admin sessions list --format table",
    list: true,
    output: obj({ id: str, client: str, email: str, created_at: time, last_used_at: time, expires_at: time }),
  },
  {
    name: "sessions revoke",
    summary: "end a command-line session",
    usage: "ga-admin sessions revoke <id>",
    args: ["id"],
    flags: {},
    example: "ga-admin sessions revoke 9d0c",
    list: false,
    output: obj({ ok: { const: true }, id: str }),
  },
  {
    name: "log",
    summary: "list the admin log, newest first",
    usage: "ga-admin log [--kind prefix]",
    args: [],
    flags: { kind: { type: "string", desc: 'start of the action, e.g. "market", "ai", "cli"' } },
    example: "ga-admin log --kind cli",
    list: true,
    output: obj({ actor: str, action: str, target: str, detail: str, at: time }),
  },
  {
    name: "costs",
    summary: "show AI spending, costly learners and alarms",
    usage: "ga-admin costs",
    args: [],
    flags: {},
    example: "ga-admin costs",
    list: false,
    output: anyObject,
  },
  {
    name: "routes",
    summary: "list the AI routes with whether each qualifies",
    usage: "ga-admin routes",
    args: [],
    flags: {},
    example: "ga-admin routes --format table",
    list: true,
    output: anyObject,
  },
  {
    name: "schema",
    summary: "print the JSON Schema of a command's output",
    usage: "ga-admin schema <command...>",
    args: ["command..."],
    flags: {},
    example: "ga-admin schema reports show",
    list: false,
    output: anyObject,
  },
  {
    name: "help",
    summary: "show this help",
    usage: "ga-admin help [command...]",
    args: ["command..."],
    flags: {},
    example: "ga-admin help reports list",
    list: false,
    output: { type: "string" },
  },
];

/** SPECS are the commands by name. */
export const SPECS: Readonly<Record<string, CommandSpec>> = Object.fromEntries(COMMANDS.map((s) => [s.name, s]));

/** GROUPS are the commands that take a subcommand. */
export const GROUPS: ReadonlySet<string> = new Set(["reports", "content", "sessions"]);

/** mainHelp is the help of ga-admin with no command: one line per command and the typical workflow. */
export function mainHelp(): string {
  const names = Object.keys(SPECS);
  const width = Math.max(...names.map((n) => n.length));
  return [
    "ga-admin: Great Academy admin command line. JSON on stdout (lists as JSONL), errors as JSON on stderr.",
    "",
    "Commands:",
    ...names.map((n) => `  ${n.padEnd(width)}  ${SPECS[n]!.summary}`),
    "",
    "Global flags: --api <url> (env GA_API_URL, default https://greatacademy.dev)  --format json|table  --help",
    "Exit codes: 0 ok, 2 usage, 3 auth (run ga-admin login), 4 not found, 5 server or network",
    "",
    "Typical workflow:",
    "  ga-admin reports stats --by topic",
    "  ga-admin reports list --status open --limit 20",
    "  ga-admin reports show <id>",
    "  # fix the content in the repo, commit, deploy",
    '  ga-admin reports resolve <id...> --status fixed --note "..." --commit <sha>',
    "",
    "More: ga-admin <command> --help, ga-admin schema <command>",
  ].join("\n");
}

const flagLine = (name: string, f: Flag) =>
  `  --${name}${f.type === "string" ? " <v>" : ""}`.padEnd(22) +
  [f.desc, f.choices && `one of ${f.choices.join("|")}`, f.default && `default ${f.default}`].filter(Boolean).join("; ");

/** commandHelp is a command's help: usage, flags, one example and the output fields. */
export function commandHelp(spec: CommandSpec): string {
  const props = (spec.output.properties ?? {}) as Record<string, { type?: unknown }>;
  const fields = Object.keys(props);
  return [
    `${spec.summary}`,
    "",
    `Usage: ${spec.usage}`,
    "",
    "Flags:",
    ...Object.entries(spec.flags).map(([n, f]) => flagLine(n, f)),
    ...Object.entries(GLOBAL_FLAGS).map(([n, f]) => flagLine(n, f)),
    "",
    `Example: ${spec.example}`,
    "",
    `Output: ${spec.list ? 'JSONL, one object per line, then {"next_cursor"} when there is more' : "one JSON object"}`,
    ...(fields.length ? [`Fields: ${fields.join(", ")}`] : []),
    `Schema: ga-admin schema ${spec.name}`,
  ].join("\n");
}
