import { createRng, type Problem } from "@ga/content";
import { describe, expect, it } from "vitest";

import { english } from "./index.ts";
import { wordsOf } from "./levels/words.ts";

const seeds = [1, 2, 3];
const byId = new Map(english.topics.map((topic) => [topic.id, topic]));

/** plain drops Markdown marks and tags so lengths and words are read as the learner sees them. */
const plain = (s: string) =>
  s
    .replace(/<[^>]+>/gu, "")
    .replace(/[*_`]/gu, "")
    .trim();

/** answerText is the right response of a problem as text. */
const answerText = (p: Problem): string => {
  const input = p.answer.input;
  return input.kind === "choice" ? plain(input.options[Number(p.canonical)]?.en ?? "") : plain(p.canonical);
};

/** clueOf is the meaning a word question gives as its clue, if the problem is one. */
const clueOf = (p: Problem): string | undefined => {
  const prompt = p.prompt.en;
  if (prompt.startsWith("Which word has this meaning?") || prompt.startsWith("Type the word that has this meaning."))
    return plain(prompt.split("\n").find((l) => l.startsWith(">")) ?? "");
  const means = /It means: (.*)\.$/mu.exec(prompt);
  return means?.[1];
};

describe("options and clues that do not give the answer away (E10.3)", () => {
  it("has the right option the unique longest in at most 40 percent of each course's choice items", () => {
    for (const course of english.courses) {
      let differ = 0;
      let longest = 0;
      const ids = new Set(course.units.flatMap((u) => u.modules.flatMap((m) => m.topics)));
      for (const id of ids) {
        for (const kp of byId.get(id)?.knowledgePoints ?? []) {
          for (const seed of seeds) {
            const p = kp.generate(createRng(seed), "medium");
            if (p.answer.input.kind !== "choice") continue;
            const lengths = p.answer.input.options.map((o) => plain(o.en).length);
            if (lengths.length < 3 || new Set(lengths).size < 2) continue;
            differ++;
            const right = lengths[Number(p.canonical)];
            const max = Math.max(...lengths);
            if (right === max && lengths.filter((l) => l === max).length === 1) longest++;
          }
        }
      }
      expect(longest / Math.max(differ, 1), `${course.id}: ${longest} of ${differ}`).toBeLessThanOrEqual(0.4);
    }
  });

  it("never names the word asked for in the clue of a word question", () => {
    const named: string[] = [];
    for (const topic of english.topics) {
      for (const kp of topic.knowledgePoints) {
        for (const seed of seeds) {
          const p = kp.generate(createRng(seed), "medium");
          const clue = clueOf(p);
          if (clue === undefined) continue;
          const word = answerText(p).toLowerCase();
          const words = new Set(clue.toLowerCase().split(/[^a-z'-]+/u));
          if (words.has(word)) named.push(`${topic.id}/${kp.id}: “${clue}” names ${word}`);
        }
      }
    }
    expect(named).toEqual([]);
  });
});

/** taughtWords is how many words a topic teaches, none for a topic that is not a word topic. */
const taughtWords = (id: string): number => {
  try {
    return wordsOf(id).length;
  } catch {
    return 0;
  }
};

describe("answers typed as well as chosen (E10.4)", () => {
  /** kindsOf are the input kinds of a topic's knowledge points. */
  const kindsOf = (id: string) => (byId.get(id)?.knowledgePoints ?? []).map((kp) => kp.generate(createRng(1), "medium").answer.input.kind);

  it("has at most 70 percent of each course's knowledge points answered by choosing", () => {
    for (const course of english.courses) {
      const kinds = [...new Set(course.units.flatMap((u) => u.modules.flatMap((m) => m.topics)))].flatMap(kindsOf);
      const chosen = kinds.filter((k) => k === "choice").length;
      expect(chosen / kinds.length, `${course.id}: ${chosen} of ${kinds.length}`).toBeLessThanOrEqual(0.7);
    }
  });

  it("has a typed knowledge point in every topic that teaches a list of words", () => {
    const untyped = english.topics.filter((t) => taughtWords(t.id) > 0 && kindsOf(t.id).every((k) => k === "choice")).map((t) => t.id);
    expect(untyped).toEqual([]);
  });
});
