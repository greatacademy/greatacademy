import { generateProblem, SAY } from "@ga/content";

/** SAY_ANY finds a play button anywhere, without the global flag that would make it remember where it last stopped. */
const SAY_ANY = new RegExp(SAY.source, "u");

import { describe, expect, it } from "vitest";

import { compileEnglish, english } from "./index.ts";
import { heteronyms, wordsOf } from "./levels/words.ts";
import { recordings } from "./recordings.ts";
import { heardListsOf } from "./sounds.ts";

const made = new Set(recordings);

/** taughtWords is how many words a topic teaches, none for a topic whose list is not built. */
const taughtWords = (id: string): number => {
  try {
    return wordsOf(id).length;
  } catch {
    return 0;
  }
};

/** LIST_WORD is the bold word of a line of a list, as a word topic writes it. */
const LIST_WORD = /^- \*\*([A-Za-z]+(?:[-' ][A-Za-z]+)*)\*\*/u;

describe("hearing every word", () => {
  it("lets every word of a word topic's list be heard beside it, from a recording that is made", () => {
    const lists = heardListsOf();
    const unheard: string[] = [];
    const unmade = new Set<string>();
    for (const topic of english.topics.filter((t) => t.strand === "vocabulary")) {
      if (taughtWords(topic.id) > 0 && !lists.has(topic.id)) unheard.push(`${topic.id}: no list`);
      for (const text of [topic.intro, ...topic.knowledgePoints.map((kp) => kp.explanation)])
        for (const line of (text?.en ?? "").split("\n")) {
          const word = LIST_WORD.exec(line)?.[1];
          if (!word || heteronyms.has(word.toLowerCase())) continue;
          const audio = [...line.matchAll(SAY)][0]?.[1];
          if (!audio) unheard.push(`${topic.id}: ${word}`);
          else if (!made.has(`${audio.split("/").pop()}.mp3`)) unmade.add(word);
        }
    }
    expect(unheard.slice(0, 20)).toEqual([]);
    expect([...unmade].slice(0, 20)).toEqual([]);
  });

  it("plays the listed words a solution names once the question is answered, and none in its prompt", { timeout: 300_000 }, () => {
    const subject = compileEnglish();
    const lists = heardListsOf();
    let played = 0;
    for (const id of lists.keys()) {
      const topic = subject.topics.get(id)!;
      topic.knowledgePoints.forEach((_, kp) => {
        const problem = generateProblem(subject, { topic: id, kp, seed: 1 });
        expect(problem.prompt.en).not.toMatch(SAY_ANY);
        if (problem.solutionSounds?.length) played++;
      });
    }
    expect(played).toBeGreaterThan(lists.size);
  });
});
