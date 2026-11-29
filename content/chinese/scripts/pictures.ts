// Prints the pictures still to draw, for the agent of docs/chinese-illustrations.md (§8): the next of the first batch
// with any left, each with its name, its kind and what its text says, from the root of the repository:
//
//   mise exec -- node content/chinese/scripts/pictures.ts --limit 20 [--kind text|word|cover|scene]

import { parseArgs } from "node:util";
import { illustrations } from "../src/illustrations.ts";
import { chinese } from "../src/index.ts";
import { wantedPictures } from "../src/pictures.ts";

const { values } = parseArgs({ options: { limit: { type: "string" }, kind: { type: "string" } } });
const drawn = new Set(illustrations);
const left = wantedPictures(chinese.topics, chinese.courses, chinese.reading ?? []).filter((p) => !drawn.has(p.name));
const batch = left[0]?.batch;
const inBatch = left.filter((p) => p.batch === batch);
for (const p of inBatch.filter((p) => !values.kind || p.kind === values.kind).slice(0, Number(values.limit ?? 20)))
  console.log(`### ${p.name}.png (${p.kind})\n\n${p.about}\n`);
console.log(batch === undefined ? "Every picture is drawn." : `${inBatch.length} left in batch ${batch + 1}, ${left.length} in all.`);
