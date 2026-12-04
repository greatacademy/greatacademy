// Proposes the words of a course above B2 (docs/english-curriculum.md §6.7): the words an open list places at the
// course's level that no course of English teaches yet and no list of the Ministry holds, the most frequent first. The
// lists are in data/word-lists, recorded in SOURCES.md:
//
//   mise exec -- node content/english/scripts/word-candidates.ts --level c1|c2 [--limit 100] [--all]
//
// For C1 the lists are Octanove's C1, CEFR-J's B2 and the New Academic Word List; for C2, Octanove's C2. Words of the
// New General Service List come first, in its order of frequency, then those of the academic list in its order, then
// the rest as their lists give them. With --all, words already taught are listed too, marked.

import { readFileSync } from "node:fs";
import { parseArgs } from "node:util";
import { englishItems } from "../src/items.ts";
import {
  entryForms,
  LEVEL_2_WORDS,
  LEVEL_3_WORDS,
  SENIOR_BASE_WORDS,
  SENIOR_REQUIRED_WORDS,
  SENIOR_SELECTIVE_WORDS,
} from "../src/levels/ministry-words.ts";

/** Row is one line of a list: its fields by the names of the header. */
type Row = Readonly<Record<string, string>>;

/** csv reads a list of data/word-lists, splitting on commas outside quotes. */
function csv(name: string): readonly Row[] {
  const text = readFileSync(new URL(`../data/word-lists/${name}`, import.meta.url), "utf8").replace(/^﻿/u, "");
  const split = (line: string): string[] => {
    const fields: string[] = [];
    let field = "";
    let quoted = false;
    for (const c of line) {
      if (c === '"') quoted = !quoted;
      else if (c === "," && !quoted) {
        fields.push(field);
        field = "";
      } else field += c;
    }
    fields.push(field);
    return fields;
  };
  const [header, ...lines] = text.split(/\r?\n/u).filter((l) => l.trim() !== "");
  const names = split(header ?? "");
  return lines.map((l) => Object.fromEntries(split(l).map((v, i) => [names[i] ?? `${i}`, v.trim()])));
}

/** Candidate is a word proposed for a course, with the lists that place it and its rank of frequency where one has it. */
interface Candidate {
  readonly word: string;
  readonly pos: Set<string>;
  readonly sources: Set<string>;
  rank: number;
}

const { values } = parseArgs({ options: { level: { type: "string" }, limit: { type: "string" }, all: { type: "boolean" } } });
const level = values.level?.toLowerCase();
if (level !== "c1" && level !== "c2") {
  console.error("Give --level c1 or --level c2.");
  process.exit(2);
}

const taught = new Set(englishItems().map((i) => i.card.text.toLowerCase()));
const ministry = new Set(
  [LEVEL_2_WORDS, LEVEL_3_WORDS, SENIOR_BASE_WORDS, SENIOR_REQUIRED_WORDS, SENIOR_SELECTIVE_WORDS].flat().flatMap(entryForms),
);
const ngslRank = new Map(csv("NGSL_12_stats.csv").map((r) => [(r.Lemma ?? "").toLowerCase(), Number(r["SFI Rank"])]));
const nawlRank = new Map(csv("NAWL_12_stats.csv").map((r) => [(r.Word ?? "").toLowerCase(), Number(r.Rank)]));

const candidates = new Map<string, Candidate>();
let order = 0;
const add = (headword: string, pos: string, source: string): void => {
  // A headword may give its spellings as "favorably/favourably": the first, the American one, is the word.
  const word = (headword.split("/")[0] ?? "").trim().toLowerCase();
  if (word === "") return;
  const found = candidates.get(word);
  if (found) {
    if (pos) found.pos.add(pos);
    found.sources.add(source);
    return;
  }
  const ngsl = ngslRank.get(word);
  const nawl = nawlRank.get(word);
  // NGSL words first by their rank, then NAWL words by theirs, then the rest in the order read.
  const rank = ngsl !== undefined ? ngsl : nawl !== undefined ? 10_000 + nawl : 100_000 + order++;
  candidates.set(word, { word, pos: new Set(pos ? [pos] : []), sources: new Set([source]), rank });
};

for (const r of csv("octanove-vocabulary-profile-c1c2-1.0.csv"))
  if (r.CEFR?.toLowerCase() === level) add(r.headword ?? "", r.pos ?? "", `Octanove ${r.CEFR}`);
if (level === "c1") {
  for (const r of csv("cefrj-vocabulary-profile-1.5.csv")) if (r.CEFR === "B2") add(r.headword ?? "", r.pos ?? "", "CEFR-J B2");
  for (const [word] of nawlRank) add(word, "", "NAWL");
}

const all = [...candidates.values()].sort((a, b) => a.rank - b.rank);
const left = all.filter((c) => !taught.has(c.word) && !ministry.has(c.word));
const shown = values.all ? all : left;
for (const c of shown.slice(0, Number(values.limit ?? 100))) {
  const mark = taught.has(c.word) ? " (taught)" : ministry.has(c.word) ? " (Ministry)" : "";
  console.log(`${c.word}\t${[...c.pos].join(", ")}\t${[...c.sources].join(", ")}${mark}`);
}
console.log(
  `${left.length} of ${all.length} words the lists place at ${level.toUpperCase()} are taught by no course and held by no list of the Ministry.`,
);
