// Every reading knowledge point and every knowledge point judged by AI draws on a pool of at least twenty
// different prompts, and no two knowledge points share one, so a learner who repeats a point meets new text.

import { createRng } from "@ga/content";
import { expect, it } from "vitest";
import { english } from "./index.ts";

const MIN_POOL = 20;
const SEEDS = 200;

const stringsIn = (value: unknown, out: string[]): string[] => {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) for (const v of value) stringsIn(v, out);
  else if (value && typeof value === "object") for (const v of Object.values(value)) stringsIn(v, out);
  return out;
};

it("gives every reading and judged knowledge point twenty prompts of its own", () => {
  const small: string[] = [];
  const owner = new Map<string, string>();
  const shared: string[] = [];
  for (const topic of english.topics) {
    for (const kp of topic.knowledgePoints) {
      const judged = Boolean(kp.generate(createRng(1)).answer.judged);
      if (topic.strand !== "reading" && !judged) continue;
      const prompts = new Set<string>();
      for (let seed = 1; seed <= SEEDS; seed++) {
        const p = kp.generate(createRng(seed));
        prompts.add(
          [p.prompt.en, JSON.stringify(p.figure ?? ""), stringsIn(p.answer.input, []).sort().join("|"), p.picture ?? ""].join("\u0000"),
        );
      }
      if (prompts.size < MIN_POOL) small.push(`${kp.id}: ${prompts.size}`);
      for (const key of prompts) {
        const first = owner.get(key);
        if (first === undefined) owner.set(key, kp.id);
        else if (first !== kp.id) shared.push(`${first} = ${kp.id}`);
      }
    }
  }
  expect(small).toEqual([]);
  expect([...new Set(shared)]).toEqual([]);
}, 60_000);
