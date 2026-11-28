// The test of milestone C7.11 (docs/chinese-development-plan.md), with recitation/lines.test.ts: every reading knowledge
// point draws on at least twenty passages and every writing knowledge point on at least twenty prompts, and no prompt
// is asked by two knowledge points. The one sharing allowed is that of an HSK course, whose topics mix the units of the
// levels it tests: a prompt of a level may come back in the HSK course of that level, and nowhere else.

import { createRng } from "@ga/content";
import { describe, expect, it } from "vitest";

import { chinese } from "./index.ts";

/** SEEDS is how many problems are drawn from each knowledge point, enough to go round a pool of twenty several times. */
const SEEDS = 200;
/** LEAST is the fewest passages of a reading knowledge point and prompts of a writing one. */
const LEAST = 20;

/** plain drops the ruby of a prompt, leaving the text a learner reads. */
const plain = (text: string): string => text.replace(/<rt>[^<]*<\/rt>|<\/?ruby>/gu, "");

/** passageOf is the longest paragraph of a prompt: the passage a reading question is asked about. */
const passageOf = (text: string): string => text.split(/\n\s*\n/u).reduce((a, b) => (b.length > a.length ? b : a), "");

/** mayShare says whether two topics may ask the same prompt: a level and the HSK course that tests it. */
function mayShare(a: string, b: string): boolean {
  const [hsk, level] = a.startsWith("hsk-") ? [a, b] : [b, a];
  const levels = /^hsk-(\d)(?:-(\d))?-/u.exec(hsk);
  const of = /^level-(\d)-/u.exec(level);
  if (!levels || !of) return false;
  const n = Number(of[1]);
  return n >= Number(levels[1]) && n <= Number(levels[2] ?? levels[1]);
}

describe("pools of texts and prompts", () => {
  const short: string[] = [];
  const shared: string[] = [];
  const owner = new Map<string, { topic: string; point: string }>();
  for (const topic of chinese.topics) {
    if (topic.strand !== "reading" && topic.strand !== "writing") continue;
    for (const kp of topic.knowledgePoints) {
      const prompts = new Set<string>();
      const passages = new Set<string>();
      for (let seed = 1; seed <= SEEDS; seed++) {
        const problem = kp.generate(createRng(seed));
        const zh = plain(problem.prompt["zh-CN"]);
        const items = (problem.answer.input as { items?: readonly { "zh-CN": string }[] }).items;
        prompts.add(
          items
            ? items
                .map((i) => i["zh-CN"])
                .sort()
                .join("|")
            : zh,
        );
        passages.add(passageOf(zh));
      }
      const pool = topic.strand === "reading" ? passages : prompts;
      if (pool.size < LEAST) short.push(`${kp.id}: ${pool.size}`);
      for (const p of prompts) {
        const o = owner.get(p);
        if (!o) owner.set(p, { topic: topic.id, point: kp.id });
        else if (o.point !== kp.id && !mayShare(o.topic, topic.id)) shared.push(`${o.point} = ${kp.id}`);
      }
    }
  }

  it("gives every reading point twenty passages and every writing point twenty prompts", () => {
    expect(short).toEqual([]);
  });

  it("asks no prompt in two knowledge points, but for a level and its HSK course", () => {
    expect([...new Set(shared)]).toEqual([]);
  });
});
