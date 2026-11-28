import { generateProblem, type Problem } from "@ga/content";
import { describe, expect, it } from "vitest";

import { compileChinese } from "./index.ts";

// Every topic's generators are sampled at enough seeds to meet each item of a bank.
const SEEDS = 100;

/** READING is a character's place in a word, shown as its pinyin: （tā）们. */
const READING = /\p{Script=Han}*（([a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]+)）\p{Script=Han}*/u;

/** optionsOf are the Chinese texts of a choice problem's options, or nothing when it is not one or is heard. */
function optionsOf(problem: Problem): readonly string[] | undefined {
  const input = problem.answer.input;
  if (problem.answer.checker !== "choice" || input?.kind !== "choice" || "listen" in problem) return undefined;
  return input.options.map((o) => o["zh-CN"]);
}

describe("gaps", () => {
  it("offers no option that a gap admits besides its answer, and names that answer in the solution", () => {
    const subject = compileChinese();
    const clashes = new Set<string>();
    const unnamed = new Set<string>();
    const homophones = new Set<string>();
    // Each word with a character's reading in it, as 他们|tā: a gap read so admits any character that makes one.
    const words = new Set<string>();
    const characterGaps: { id: string; gap: RegExpExecArray; right: string; options: readonly string[] }[] = [];
    for (const topic of subject.topics.values()) {
      topic.knowledgePoints.forEach((_, kp) => {
        const answers = new Map<string, Set<string>>();
        const asked: { prompt: string; right: string; options: readonly string[] }[] = [];
        for (let seed = 0; seed < SEEDS; seed++) {
          const problem = generateProblem(subject, { topic: topic.id, kp, seed });
          const options = optionsOf(problem);
          const expected = problem.answer.expected;
          if (!options || typeof expected !== "number") continue;
          const right = options[expected] ?? "";
          // The pinyin written over a child's characters is left out, so that a gap is read with the characters around it.
          const prompt = problem.prompt["zh-CN"].replace(/<rt>[^<]*<\/rt>/gu, "").replace(/<\/?ruby>/gu, "");
          answers.set(prompt, (answers.get(prompt) ?? new Set()).add(right));
          asked.push({ prompt, right, options });
          const gap = READING.exec(prompt);
          const isCharacterGap = gap !== null && options.every((o) => [...o].length === 1);
          if (isCharacterGap) {
            words.add(`${gap[0].replace(/（[^）]+）/u, right)}|${gap[1]}`);
            characterGaps.push({ id: topic.id, gap, right, options });
          }
          if ((prompt.includes("＿") || isCharacterGap) && !problem.solution["zh-CN"].includes(right)) {
            unnamed.add(`${topic.id}: ${right} ⟵ ${prompt.slice(-60)}`);
          }
        }
        // The same gap may stand for several items; none of their answers is then offered as wrong.
        for (const { prompt, right, options } of asked) {
          const admitted = answers.get(prompt)!;
          for (const o of options) if (o !== right && admitted.has(o)) clashes.add(`${topic.id}: ${prompt.slice(-60)} ✗${o}`);
        }
      });
    }
    for (const { id, gap, right, options } of characterGaps) {
      for (const o of options) {
        if (o !== right && words.has(`${gap[0].replace(/（[^）]+）/u, o)}|${gap[1]}`)) homophones.add(`${id}: ${gap[0]} ✗${o}`);
      }
    }
    expect([...clashes].slice(0, 20)).toEqual([]);
    expect([...homophones].slice(0, 20)).toEqual([]);
    expect([...unnamed].slice(0, 20)).toEqual([]);
  }, 900_000);
});
