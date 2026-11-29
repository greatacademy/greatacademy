import { createRng, DIFFICULTIES, type Text } from "@ga/content";
import { describe, expect, test } from "vitest";

import { chinese } from "./index.ts";

/** nestedAt finds a quotation mark opened inside an open one, and gives the words around it. */
function nestedAt(text: Text | undefined): string | undefined {
  for (const line of (text?.["zh-CN"] ?? "").replace(/<[^>]+>/gu, "").split("\n")) {
    let depth = 0;
    for (const [i, c] of [...line].entries()) {
      if (c === "“" && depth++ >= 1) return [...line].slice(Math.max(0, i - 20), i + 20).join("");
      if (c === "”") depth = Math.max(0, depth - 1);
    }
  }
  return undefined;
}

describe("quotation marks", () => {
  test("sets quotation marks inside quotation marks single in every introduction, explanation and question", () => {
    const found: string[] = [];
    const check = (id: string, text: Text | undefined) => {
      const at = nestedAt(text);
      if (at) found.push(`${id}: ${at}`);
    };
    for (const topic of chinese.topics) {
      check(topic.id, topic.intro);
      for (const kp of topic.knowledgePoints) {
        check(kp.id, kp.explanation);
        for (const seed of [1, 2, 3]) {
          const problem = kp.generate(createRng(seed), DIFFICULTIES[seed % DIFFICULTIES.length] ?? "easy");
          for (const p of [problem, ...(problem.parts ?? [])]) {
            check(kp.id, p.prompt);
            check(kp.id, p.solution);
            for (const m of p.mistakes ?? []) check(kp.id, m.feedback);
          }
        }
      }
    }
    expect(found).toEqual([]);
  }, 600_000);
});
