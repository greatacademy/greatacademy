import { createRng, locales } from "@ga/content";
import { describe, expect, it } from "vitest";

import { childTopicIds, decodingTopicIds } from "./child.ts";
import { english } from "./index.ts";
import { englishPacks } from "./packs.ts";

const ids = childTopicIds(englishPacks.flatMap((pack) => pack.courses));
const topics = english.topics.filter((topic) => ids.has(topic.id));
const decoding = decodingTopicIds(english.topics, english.courses);
const seeds = 6;

/** TERMS are the grammar terms a child meets only once a topic has taught them. */
const TERMS =
  /\b(noun|verb|adjective|adverb|pronoun|preposition|conjunction|article|tense|plural|singular|subject|predicate|clause|phrase|suffix|prefix|syllable|vowel|consonant|digraph|blend|possessive|contraction|compound)s?\b/giu;

const marked = (text: { readonly speak?: Readonly<Partial<Record<string, string>>> } | undefined): boolean =>
  locales.every((locale) => text?.speak?.[locale] !== undefined);

describe("the courses of a child learning to read (E10.2)", () => {
  it("cover the topics of phonics and grades 1 and 2", () => {
    expect(topics.length).toBeGreaterThan(50);
  });

  it("count as decoding the reading topics of phonics: letters, words and sentences to read", () => {
    expect([...decoding]).toEqual(
      expect.arrayContaining([
        "capital-and-small-letters",
        "reading-words-with-vowel-teams",
        "reading-sight-words",
        "saying-decodable-sentences",
      ]),
    );
    expect(decoding.has("spelling-words-with-vowel-teams")).toBe(false);
  });

  it("have the device read the introduction, explanations, questions, options in words and feedback in both languages, and not the solutions", () => {
    for (const topic of topics) {
      if (topic.intro) expect(marked(topic.intro), `${topic.id} intro`).toBe(true);
      for (const kp of topic.knowledgePoints) {
        expect(marked(kp.explanation), `${topic.id}/${kp.id} explanation`).toBe(true);
        for (let seed = 0; seed < seeds; seed++) {
          const problem = kp.generate(createRng(seed), "medium");
          const at = `${topic.id}/${kp.id} seed ${seed}`;
          // A question of decoding holds what the child is to read, so the device does not read it or its options.
          expect(marked(problem.prompt), `${at} prompt`).toBe(!decoding.has(topic.id));
          expect(problem.solution.speak, `${at} solution`).toBeUndefined();
          for (const mistake of problem.mistakes ?? []) expect(marked(mistake.feedback), `${at} feedback`).toBe(true);
          if (problem.part?.ask) expect(marked(problem.part.ask), `${at} question`).toBe(true);
          const input = problem.answer.input;
          if (input.kind === "choice" && !input.figures)
            for (const option of input.options) expect(marked(option), `${at} option`).toBe(!decoding.has(topic.id));
        }
      }
    }
  });

  it("ask in no grammar term the topic has not taught, and have no typing beyond spelling a word or writing a sentence", () => {
    for (const topic of topics) {
      const taught = [topic.intro?.en ?? "", ...topic.knowledgePoints.map((kp) => kp.explanation.en)].join(" ").toLowerCase();
      for (const kp of topic.knowledgePoints) {
        for (let seed = 0; seed < seeds; seed++) {
          const problem = kp.generate(createRng(seed), "medium");
          const at = `${topic.id}/${kp.id} seed ${seed}`;
          for (const [term] of problem.prompt.en.matchAll(TERMS)) {
            expect(taught, `${at} asks about "${term}"`).toContain(term.toLowerCase().replace(/s$/u, ""));
          }
          if (problem.answer.input.kind === "text") expect(["word-form", "sentence"], at).toContain(problem.answer.checker);
        }
      }
    }
  });
});
