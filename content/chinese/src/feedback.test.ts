import { generateProblem } from "@ga/content";
import { describe, expect, it } from "vitest";

import { compileChinese } from "./index.ts";

// Every topic's generators are sampled at enough seeds to meet each item of a drill bank: three pairs of wrong options an item.
const SEEDS = 100;

/** textsOf lists every string in a value: prompts, solutions, feedback, options, explanations. */
function textsOf(value: unknown, into: string[] = []): string[] {
  if (typeof value === "string") into.push(value);
  else if (Array.isArray(value)) for (const v of value) textsOf(v, into);
  else if (value && typeof value === "object") for (const v of Object.values(value)) textsOf(v, into);
  return into;
}

/** GUESSED are phrasings of a role guessed from a word's gloss or its place, which no reason may use (C7.2). */
const GUESSED: readonly RegExp[] = [
  /is what \S+ acts on/,
  /is the verb: it comes before its object/,
  /is the subject: it comes first/,
  /goes after the verb it goes with/,
  /is one word: its characters stay together/,
  /what this part is about/,
  /的宾语，放在动词后面/,
  /是动词，放在它的宾语/,
  /是主语，放在前面/,
  /”跟在动词后面：/,
  /是一个词，字不能拆开/,
  /A phrase with \S+ goes before the verb: here/,
  /is a helping verb: it goes before the main verb/,
  /is a time word: it goes before the verb/,
  /goes right after the preposition/,
  /goes between the number and the noun/,
  /joins two words and stands between them/,
  /的短语放在动词前面：这里/,
  /是能愿动词，要放在主要动词前面/,
  /是时间词，放在动词前面/,
];

/** GLOSSED is a Check line that puts a gloss, in brackets, where the word goes (C7.2). */
const GLOSSED: readonly RegExp[] = [/\*\*Check\.\*\* Read the gap as that meaning/, /\[[^\]]*\]/, /把横线换成(词义|成语的意思)/];

describe("feedback", () => {
  it("states no guessed role and puts the word, not its gloss, into a Check line", () => {
    const subject = compileChinese();
    const guessed = new Set<string>();
    const glossed = new Set<string>();
    for (const topic of subject.topics.values()) {
      const texts = textsOf(topic);
      topic.knowledgePoints.forEach((_, kp) => {
        for (let seed = 0; seed < SEEDS; seed++) textsOf(generateProblem(subject, { topic: topic.id, kp, seed }), texts);
      });
      for (const text of texts) {
        if (GUESSED.some((g) => g.test(text))) guessed.add(`${topic.id}: ${text.slice(0, 160)}`);
        const check = /\*\*(Check\.|检验。)\*\*[^\n]*/.exec(text)?.[0];
        if (check && GLOSSED.some((g) => g.test(check))) glossed.add(`${topic.id}: ${check.slice(0, 160)}`);
      }
    }
    expect([...guessed].slice(0, 20)).toEqual([]);
    expect([...glossed].slice(0, 20)).toEqual([]);
  }, 600_000);
});
