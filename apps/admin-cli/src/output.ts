import { type DescMessage, type MessageShape, toJson } from "@bufbuild/protobuf";

import type { CliError } from "./errors.ts";

/** Format is how results are printed: JSON (JSONL for lists) or a table for people. */
export type Format = "json" | "table";

/** TIME_KEYS are the output keys that hold int64 milliseconds since the epoch, printed as ISO strings. */
export const TIME_KEYS: ReadonlySet<string> = new Set(["created_at", "resolved_at", "last_used_at", "expires_at", "at", "since"]);

/** isoTimes replaces the values of TIME_KEYS, at any depth, with ISO strings; zero becomes null. */
export function isoTimes(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(isoTimes);
  if (!value || typeof value !== "object") return value;
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(value)) {
    if (TIME_KEYS.has(k) && (typeof v === "string" || typeof v === "number") && /^\d+$/.test(String(v))) {
      const ms = Number(v);
      out[k] = ms === 0 ? null : new Date(ms).toISOString();
    } else out[k] = isoTimes(v);
  }
  return out;
}

/** plain turns a protobuf message into the output's form: snake_case keys, every field present, times as ISO strings. */
export function plain<D extends DescMessage>(schema: D, message: MessageShape<D>): Record<string, unknown> {
  return isoTimes(toJson(schema, message, { useProtoFieldName: true, alwaysEmitImplicit: true })) as Record<string, unknown>;
}

/** Printed is what a command prints: one object, or a list with the cursor of its next page. */
export type Printed =
  | { readonly kind: "object"; readonly value: unknown }
  | { readonly kind: "list"; readonly items: readonly unknown[]; readonly next?: string; readonly columns?: readonly string[] };

/** MAX_CELL is the widest a table's cell is printed before it is cut. */
export const MAX_CELL = 60;

const cell = (v: unknown): string => {
  const s = v === null || v === undefined ? "" : typeof v === "string" ? v : JSON.stringify(v);
  const flat = s.replace(/\s+/g, " ");
  return flat.length > MAX_CELL ? `${flat.slice(0, MAX_CELL - 1)}…` : flat;
};

/** table lays rows out in aligned columns under a header; columns default to every key of the rows, in order. */
export function table(rows: readonly Record<string, unknown>[], columns?: readonly string[]): string {
  const cols = columns ?? [...new Set(rows.flatMap((r) => Object.keys(r)))];
  const cells = [cols.map((c) => c.toUpperCase()), ...rows.map((r) => cols.map((c) => cell(r[c])))];
  const widths = cols.map((_, i) => Math.max(...cells.map((r) => r[i]!.length)));
  return cells.map((r) => r.map((c, i) => (i === r.length - 1 ? c : c.padEnd(widths[i]!))).join("  ")).join("\n");
}

/** render prints a result: JSON or JSONL with a final {"next_cursor"} line when a next page exists, or a table. */
export function render(printed: Printed, format: Format): string {
  if (printed.kind === "object") {
    if (format === "json") return JSON.stringify(printed.value);
    const value = printed.value;
    if (!value || typeof value !== "object" || Array.isArray(value)) return JSON.stringify(value, null, 2);
    return table(
      Object.entries(value).map(([key, v]) => ({ key, value: v })),
      ["key", "value"],
    );
  }
  if (format === "json") {
    const lines = printed.items.map((i) => JSON.stringify(i));
    if (printed.next) lines.push(JSON.stringify({ next_cursor: printed.next }));
    return lines.join("\n");
  }
  const body = printed.items.length ? table(printed.items as Record<string, unknown>[], printed.columns) : "(none)";
  return printed.next ? `${body}\nnext cursor: ${printed.next}` : body;
}

/** renderError is the one JSON line an error prints on stderr. */
export function renderError(error: CliError): string {
  return JSON.stringify({ error: error.message, code: error.code, ...(error.hint && { hint: error.hint }) });
}
