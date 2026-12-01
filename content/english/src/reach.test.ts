import { createRng, type Problem } from "@ga/content";
import { describe, expect, it } from "vitest";

import { english } from "./index.ts";
import { basicWords } from "./levels/basic.ts";
import { levelPacks } from "./packs.ts";

const seeds = [1, 2, 3];
const byId = new Map(english.topics.map((topic) => [topic.id, topic]));

/** plain drops Markdown marks and tags, so that only the words are left. */
const plain = (s: string) => s.replace(/<[^>]+>/gu, " ").replace(/[*_`>#]/gu, " ");

/** ENDINGS are the endings a form adds to a word it is made from, with what replaces them to find that word. */
const ENDINGS: readonly (readonly [RegExp, string])[] = [
  [/'s$/u, ""],
  [/s$/u, ""],
  [/es$/u, ""],
  [/ies$/u, "y"],
  [/ed$/u, ""],
  [/d$/u, ""],
  [/ied$/u, "y"],
  [/ing$/u, ""],
  [/ing$/u, "e"],
  [/er$/u, ""],
  [/est$/u, ""],
  [/ly$/u, ""],
  [/ily$/u, "y"],
  [/ful$/u, ""],
];

/** englishText is the English a problem asks the learner to read: its quoted lines and its right option. */
function englishText(p: Problem): readonly string[] {
  // A meaning is the clue of a word question, written to be understood whatever words it uses.
  const quoted = p.prompt.en.startsWith("Which word has this meaning") ? [] : p.prompt.en.split("\n").filter((l) => l.startsWith(">"));
  const input = p.answer.input;
  return input.kind === "choice" ? [...quoted, input.options[Number(p.canonical)]?.en ?? ""] : quoted;
}

/** NAMES are the words the items write with a capital where no sentence begins, as *Tom* in *Hi, Tom!* or *Lee* in *Mr. Lee*. */
const NAMES = new Set<string>();
for (const topic of english.topics)
  for (const kp of topic.knowledgePoints)
    for (const seed of seeds) {
      const p = kp.generate(createRng(seed), "medium");
      const input = p.answer.input;
      const texts = [p.prompt.en, ...(input.kind === "choice" ? input.options.map((o) => o.en) : [])];
      for (const text of texts)
        for (const m of plain(text).matchAll(/(?<=[a-z,;]\s+|[a-z,;]\s*["“]|\b(?:Mr|Mrs|Ms|Dr)\.\s)([A-Z][a-z]+)/gu)) NAMES.add(m[1] ?? "");
    }
NAMES.delete("I");
/** names are the names in lowercase, so that a name a learner is asked to capitalize is still a name. */
const names = new Set([...NAMES].map((n) => n.toLowerCase()));

describe("texts within reach of the learner (E10.5)", () => {
  it("uses in the items of Pre-A1 to A2 only basic words, words taught at that level or below, terms taught in bold, and names", () => {
    const known = new Set(basicWords);
    const isBase = (w: string) => known.has(w) || ENDINGS.some(([end, put]) => end.test(w) && known.has(w.replace(end, put)));
    const isKnown = (w: string) => isBase(w) || (w.startsWith("un") && isBase(w.slice(2)));
    const unknown: string[] = [];
    for (const [level, pack] of levelPacks.slice(0, 3)) {
      for (const batch of pack.vocabulary) for (const w of batch.words) for (const part of w.split(/[\s-]+/u)) known.add(part);
      const course = english.courses.find((c) => c.id === `english-${level}`);
      const ids = [...new Set(course?.units.flatMap((u) => u.modules.flatMap((m) => m.topics)))];
      for (const topic of ids.flatMap((id) => byId.get(id) ?? []))
        for (const text of [topic.intro?.en ?? "", ...topic.knowledgePoints.map((kp) => kp.explanation.en)])
          for (const m of text.matchAll(/\*\*([A-Za-z' -]+)\*\*/gu))
            for (const part of (m[1] ?? "").toLowerCase().split(/[\s-]+/u)) known.add(part);
      // A listening item is heard, not read: its words are those of its recording, and a pair of sounds may need any word.
      for (const id of ids.filter((id) => byId.get(id)?.strand !== "listening")) {
        for (const kp of byId.get(id)?.knowledgePoints ?? [])
          for (const seed of seeds)
            for (const text of englishText(kp.generate(createRng(seed), "medium")))
              for (const w of plain(text).match(/(?<!['’])\b[A-Za-z]+(?:'[a-z]+)?/gu) ?? [])
                if (w.length > 1 && !names.has(w.toLowerCase().replace(/'s$/u, "")) && !isKnown(w.toLowerCase()))
                  unknown.push(`${id}/${kp.id}: ${w} in “${plain(text).trim()}”`);
      }
    }
    expect([...new Set(unknown)]).toEqual([]);
  });
});
