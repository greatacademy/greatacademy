import { type Dirent, existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";

/** MAX_SOURCES is the most source paths reports show lists. */
export const MAX_SOURCES = 5;

/** findRepoRoot walks up from a directory to the first one holding a content/ directory. */
export function findRepoRoot(start: string): string | undefined {
  let dir = start;
  for (;;) {
    const content = join(dir, "content");
    if (existsSync(content) && statSync(content).isDirectory()) return dir;
    const up = dirname(dir);
    if (up === dir) return undefined;
    dir = up;
  }
}

function* tsFiles(dir: string): Generator<string> {
  let entries: Dirent[];
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const e of entries.sort((a, b) => a.name.localeCompare(b.name))) {
    if (e.name === "node_modules" || e.name.startsWith(".")) continue;
    const path = join(dir, e.name);
    if (e.isDirectory()) yield* tsFiles(path);
    else if (e.name.endsWith(".ts") && !e.name.endsWith(".test.ts")) yield path;
  }
}

/** quoted quotes a string for a regular expression. */
const quoted = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * findSources lists, relative to the root, up to MAX_SOURCES files of content/<subject>/src that name the id in double
 * quotes. A file that defines the id comes first: it has the id alone on a line, as a topic's first argument, or as
 * `id: "…"`. Files that merely refer to it, as a prerequisite or in a course, follow.
 */
export function findSources(root: string, id: string, subject?: string): string[] {
  if (!id) return [];
  const needle = `"${id}"`;
  const defines = new RegExp(`^\\s*${quoted(needle)},?\\s*$|\\bid:\\s*${quoted(needle)}`, "m");
  const contentDir = join(root, "content");
  let subjects = readdirSync(contentDir).sort();
  // The report's subject is searched first.
  if (subject && subjects.includes(subject)) subjects = [subject, ...subjects.filter((s) => s !== subject)];
  const defining: string[] = [];
  const naming: string[] = [];
  for (const s of subjects) {
    for (const file of tsFiles(join(contentDir, s, "src"))) {
      const text = readFileSync(file, "utf8");
      if (!text.includes(needle)) continue;
      (defines.test(text) ? defining : naming).push(relative(root, file));
    }
    // Another subject is searched only when this one names the id nowhere.
    if (defining.length + naming.length > 0) break;
  }
  return [...defining, ...naming].slice(0, MAX_SOURCES);
}

/** idOfTarget is the content id a report's target names: a passage's or conversation's id, else the topic's. */
export function idOfTarget(target: string, topicId: string): string {
  const parts = target.split("/");
  if (parts[1] === "passage" || parts[1] === "conversation") return parts[2] ?? topicId;
  return topicId || (parts[1] ?? "");
}
