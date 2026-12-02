import { parseArgs } from "node:util";

import { usageError } from "./errors.ts";
import type { Format } from "./output.ts";
import { type CommandSpec, GLOBAL_FLAGS, GROUPS, SPECS } from "./specs.ts";

/** Parsed is a command line split into its command, positional arguments and flags. */
export interface Parsed {
  /** command is the command's name, such as "reports list"; "help" when none is given. */
  readonly command: string;
  readonly spec: CommandSpec;
  readonly positionals: readonly string[];
  readonly flags: Readonly<Record<string, string | boolean | undefined>>;
  readonly api: string | undefined;
  readonly format: Format;
  readonly help: boolean;
}

const STRING_FLAGS: ReadonlySet<string> = new Set(
  Object.values(SPECS).flatMap((s) =>
    Object.entries({ ...s.flags, ...GLOBAL_FLAGS })
      .filter(([, f]) => f.type === "string")
      .map(([n]) => n),
  ),
);

/** wordIndexes are the indexes of the arguments that are not flags nor the values of flags. */
function wordIndexes(argv: readonly string[]): number[] {
  const out: number[] = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]!;
    if (a.startsWith("--")) {
      if (!a.includes("=") && STRING_FLAGS.has(a.slice(2))) i++;
    } else if (!a.startsWith("-") || a === "-") out.push(i);
  }
  return out;
}

/** commandOf finds the command an argument list names and the arguments after it; undefined for an unknown one. */
export function commandOf(argv: readonly string[]): { name: string; rest: string[] } | undefined {
  const words = wordIndexes(argv);
  if (words[0] === undefined) return { name: "help", rest: [...argv] };
  const first = argv[words[0]]!;
  const take = [words[0]];
  let name = first;
  if (GROUPS.has(first) && words[1] !== undefined) {
    name = `${first} ${argv[words[1]]}`;
    take.push(words[1]);
  }
  if (!SPECS[name] && !GROUPS.has(name)) return undefined;
  return { name, rest: argv.filter((_, i) => !take.includes(i)) };
}

/** parseCommandLine parses the arguments after the program's name, checking flags, their choices and the arguments. */
export function parseCommandLine(argv: readonly string[]): Parsed {
  const found = commandOf(argv);
  if (!found) {
    const words = wordIndexes(argv)
      .slice(0, 2)
      .map((i) => argv[i]);
    throw usageError(`unknown command: ${words.join(" ")}`);
  }
  // A group with no subcommand shows the group's commands.
  if (GROUPS.has(found.name)) {
    const help = SPECS.help!;
    return { command: "help", spec: help, positionals: [found.name], flags: {}, api: undefined, format: "json", help: false };
  }
  const spec = SPECS[found.name]!;
  const all = { ...spec.flags, ...GLOBAL_FLAGS };
  let values: Record<string, string | boolean | (string | boolean)[] | undefined>;
  let positionals: string[];
  try {
    ({ values, positionals } = parseArgs({
      args: found.rest,
      options: Object.fromEntries(Object.entries(all).map(([n, f]) => [n, { type: f.type, ...(f.multiple && { multiple: true }) }])),
      allowPositionals: true,
      strict: true,
    }));
  } catch (error) {
    throw usageError((error as Error).message.split("\n")[0]!.replace(/\. To specify.*$/, ""), spec.name);
  }
  const help = values.help === true;
  const flags: Record<string, string | boolean | undefined> = {};
  for (const [n, v] of Object.entries(values)) flags[n] = Array.isArray(v) ? String(v.at(-1)) : v;
  for (const [n, f] of Object.entries(all)) {
    const v = flags[n];
    if (typeof v === "string" && f.choices && !f.choices.includes(v))
      throw usageError(`--${n} must be one of ${f.choices.join("|")}, got ${JSON.stringify(v)}`, spec.name);
  }
  if (!help) {
    const fixed = spec.args.filter((a) => !a.endsWith("..."));
    const rest = spec.args.some((a) => a.endsWith("..."));
    if (positionals.length < fixed.length)
      throw usageError(`missing argument: <${fixed[positionals.length]}>; usage: ${spec.usage}`, spec.name);
    if (!rest && positionals.length > fixed.length)
      throw usageError(`unexpected argument: ${positionals[fixed.length]}; usage: ${spec.usage}`, spec.name);
  }
  return {
    command: spec.name,
    spec,
    positionals,
    flags,
    api: flags.api as string | undefined,
    format: (flags.format as Format | undefined) ?? "json",
    help,
  };
}

const SPAN = /^(\d+)(m|h|d|w)$/;
const UNIT: Record<string, number> = { m: 60_000, h: 3_600_000, d: 86_400_000, w: 604_800_000 };

/** parseSince turns --since into milliseconds since the epoch: an ISO time, or a span back from now such as 7d or 24h. */
export function parseSince(value: string, now: number): number {
  const span = SPAN.exec(value.trim());
  if (span) return now - Number(span[1]) * UNIT[span[2]!]!;
  if (/^\d{4}-\d{2}-\d{2}/.test(value)) {
    const ms = Date.parse(value);
    if (!Number.isNaN(ms)) return ms;
  }
  throw usageError(`--since must be an ISO time or a span like 30m, 24h, 7d, 2w; got ${JSON.stringify(value)}`);
}

/** parseInteger reads a whole-number flag or argument within bounds. */
export function parseInteger(name: string, value: string, min: number, max: number, command?: string): number {
  if (!/^-?\d+$/.test(value.trim())) throw usageError(`${name} must be a whole number, got ${JSON.stringify(value)}`, command);
  const n = Number(value);
  if (n < min || n > max) throw usageError(`${name} must be between ${min} and ${max}, got ${n}`, command);
  return n;
}
