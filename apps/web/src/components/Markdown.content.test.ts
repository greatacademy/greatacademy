import { type CompiledSubject, generateProblem } from "@ga/content";
import { compileChinese } from "@ga/content-chinese";
import { compileEnglish } from "@ga/content-english";
import { compileMath } from "@ga/content-math";
import { describe, expect, it } from "vitest";

import { renderMarkdown } from "./Markdown.tsx";

// Each topic's generators are sampled at these seeds: enough to meet every template of solution and feedback.
const seeds = [1, 2, 3];

/** textsOf lists every string in a value: prompts, solutions, feedback, options, explanations. */
function textsOf(value: unknown, into: string[] = []): string[] {
  if (typeof value === "string") into.push(value);
  else if (Array.isArray(value)) for (const v of value) textsOf(v, into);
  else if (value && typeof value === "object") for (const v of Object.values(value)) textsOf(v, into);
  return into;
}

/** unclosedBold lists the texts of a subject, its lessons and sampled problems, whose bold still shows its asterisks. */
function unclosedBold(subject: CompiledSubject): string[] {
  const found: string[] = [];
  for (const topic of subject.topics.values()) {
    const texts = textsOf(topic);
    topic.knowledgePoints.forEach((_, kp) => {
      for (const seed of seeds) {
        try {
          textsOf(generateProblem(subject, { topic: topic.id, kp, seed }), texts);
        } catch {
          // A generator that throws is reported by the subject's own tests.
        }
      }
    });
    for (const text of texts)
      if (text.includes("**") && renderMarkdown(text).includes("**")) found.push(`${topic.id}: ${text.slice(0, 120)}`);
  }
  return [...new Set(found)];
}

describe("bold in every subject", () => {
  for (const [name, compile] of [
    ["chinese", compileChinese],
    ["english", compileEnglish],
    ["math", compileMath],
  ] as const)
    it(`closes in every rendered text of ${name}`, () => {
      expect(unclosedBold(compile()).slice(0, 20)).toEqual([]);
    }, 600_000);
});
