// Prints the pictures still to make, for the agent of docs/english-illustrations.md (§8): the next of the first batch
// with any left, or across all batches with --all, each with its name, its kind and what its content says:
//
//   mise exec -- node content/english/scripts/pictures.ts --limit 20 [--kind word|cover|scene] [--all]

import { parseArgs } from "node:util";
import { illustrations } from "../src/illustrations.ts";
import { english } from "../src/index.ts";
import { englishItems } from "../src/items.ts";
import { wantedPictures } from "../src/pictures.ts";

const { values } = parseArgs({ options: { limit: { type: "string" }, kind: { type: "string" }, all: { type: "boolean" } } });
const drawn = new Set(illustrations);
const left = wantedPictures(english.topics, english.courses, english.reading ?? [], english.conversations ?? [], englishItems()).filter(
  (p) => !drawn.has(p.name),
);
const batch = left[0]?.batch;
const inBatch = left.filter((p) => p.batch === batch);
const selected = (values.all ? left : inBatch).filter((p) => !values.kind || p.kind === values.kind);
for (const p of selected.slice(0, Number(values.limit ?? 20))) console.log(`### ${p.name}.png (${p.kind})\n\n${p.about}\n`);
console.log(
  values.all
    ? `${selected.length} ${values.kind ? `${values.kind} ` : ""}pictures left in all batches.`
    : batch === undefined
      ? "Every picture is made."
      : `${inBatch.length} left in batch ${batch + 1}, ${left.length} in all.`,
);
