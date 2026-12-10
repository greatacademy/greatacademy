import { writeFileSync } from "node:fs";

import { renderPrices, type SubjectDef, standardPrices } from "@ga/content";
import { chinese } from "@ga/content-chinese";
import { english } from "@ga/content-english";
import { math } from "@ga/content-math";
import { physics } from "@ga/content-physics";

// `pnpm nx run audit:prices` writes each subject's prices, the standard XP of its topics and passages (Content §3), into
// content/<subject>/src/prices.ts. Run it after changing topics or passages; each content package's tests fail while
// its prices are stale.
const subjects: readonly SubjectDef[] = [math, english, chinese, physics];
for (const def of subjects) {
  const prices = standardPrices(def);
  const kept = def.prices ?? {};
  const stale = [...new Set([...Object.keys(prices), ...Object.keys(kept)])].filter((id) => prices[id] !== kept[id]);
  const path = `content/${def.id}/src/prices.ts`;
  if (stale.length > 0) writeFileSync(new URL(`../../../${path}`, import.meta.url), renderPrices(prices));
  process.stdout.write(`${path}: ${stale.length === 0 ? "unchanged" : `${stale.length} prices updated`}\n`);
}
