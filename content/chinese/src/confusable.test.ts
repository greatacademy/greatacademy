import { generateProblem } from "@ga/content";
import { describe, expect, it } from "vitest";

import { levelData } from "./hsk/data.ts";
import { compileChinese } from "./index.ts";

// Every word topic's knowledge points are generated at these seeds, enough to reach each word of a batch of ten.
const SEEDS = Array.from({ length: 30 }, (_, i) => i + 1);

describe("confusable words", () => {
  it("offer a word's confusable word among the options wherever the word is the answer among words of its set", () => {
    const words = levelData.flatMap((l) => l.words.flat());
    const confusable = new Map<string, Set<string>>();
    for (const w of words)
      for (const c of w.confusable) {
        confusable.set(w.word, new Set([...(confusable.get(w.word) ?? []), c]));
        confusable.set(c, new Set([...(confusable.get(c) ?? []), w.word]));
      }
    expect(confusable.size).toBeGreaterThan(0);
    const subject = compileChinese();
    const missing = new Set<string>();
    let checked = 0;
    for (const topic of subject.topics.values()) {
      if (!/^level-\d-words-\d+$/u.test(topic.id)) continue;
      topic.knowledgePoints.forEach((_, kp) => {
        for (const seed of SEEDS) {
          const problem = generateProblem(subject, { topic: topic.id, kp, seed });
          const input = problem.answer.input;
          const expected = problem.answer.expected;
          if (input?.kind !== "choice" || typeof expected !== "number") continue;
          const options = input.options.map((o) => o["zh-CN"]);
          const right = options[expected] ?? "";
          const own = confusable.get(right);
          // Only an item whose options are words of the set, as a meaning or a gap asks, offers the confusable word.
          if (!own || !options.every((o) => /^\p{Script=Han}+$/u.test(o))) continue;
          checked++;
          if (!options.some((o) => own.has(o))) missing.add(`${topic.id}: ${right} offered ${options.join(" ")}`);
        }
      });
    }
    expect(checked).toBeGreaterThan(0);
    expect([...missing]).toEqual([]);
  }, 300_000);
});
