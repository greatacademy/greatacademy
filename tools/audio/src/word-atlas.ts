// Takes the British recordings of English words from Word Atlas (https://github.com/designfuchen/word-atlas, CC BY 4.0,
// recorded by ElevenLabs in the voice Alice): for every word kept by heart that has an American recording, is not read
// two ways, and has an entry in Word Atlas, its recording is copied into content/english/audio/files under the name the
// content gives it, and the words taken are written to content/english/src/word-atlas.ts. The rest are made in an Azure
// British voice by `pnpm nx run audio:make -- --kind word`, which also lists them all in recordings.ts.
//
//   pnpm nx run audio:word-atlas -- --from ~/Code/apps/word-atlas

import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { parseArgs } from "node:util";
import { english } from "@ga/content-english";
import { importedSsml, recordingName } from "@ga/content-english/audio";

const root = new URL("../../../", import.meta.url);
const { values } = parseArgs({ options: { from: { type: "string", default: `${homedir()}/Code/apps/word-atlas` } } });
const from = values.from!.replace(/\/$/u, "");

/** Entry is the part of a Word Atlas entry this needs: its id and its word. */
interface Entry {
  readonly id: string;
  readonly w: string;
}

const entries = JSON.parse(readFileSync(`${from}/data/word-atlas.json`, "utf8")) as readonly Entry[];
const exact = new Map(entries.map((e) => [e.w, e]));
const byLower = new Map<string, Entry[]>();
for (const e of entries) byLower.set(e.w.toLowerCase(), [...(byLower.get(e.w.toLowerCase()) ?? []), e]);

/** entryOf is a word's entry: the one spelled the same, or else the only one spelled so apart from capitals. */
const entryOf = (word: string): Entry | undefined => {
  const same = exact.get(word);
  if (same) return same;
  const near = byLower.get(word.toLowerCase());
  return near?.length === 1 ? near[0] : undefined;
};

const folder = new URL("content/english/audio/files/", root);
mkdirSync(folder, { recursive: true });
const taken: [string, string][] = [];
for (const item of english.items?.() ?? []) {
  if (item.kind !== "word" || !item.card.audio?.length) continue;
  const entry = entryOf(item.card.text);
  const file = entry && `${from}/public/atlas/audio/uk/${entry.id}.mp3`;
  if (!entry || !file || !existsSync(file)) continue;
  copyFileSync(file, new URL(`${recordingName(importedSsml("Word Atlas", "ElevenLabs", "Alice", entry.id))}.mp3`, folder));
  taken.push([item.card.text, entry.id]);
}
taken.sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));

writeFileSync(
  new URL("content/english/src/word-atlas.ts", root),
  `// Written by tools/audio (pnpm nx run audio:word-atlas); do not edit.

/**
 * wordAtlasBritish maps each word whose British recording is taken from Word Atlas to its entry there: recorded by
 * ElevenLabs in the voice Alice, CC BY 4.0 (SOURCES.md).
 */
export const wordAtlasBritish: Readonly<Record<string, string>> = {
${taken.map(([word, id]) => `  ${JSON.stringify(word)}: ${JSON.stringify(id)},`).join("\n")}
};
`,
);
console.log(`${taken.length} British recordings taken from Word Atlas`);
