import { createRng } from "@ga/content";
import { describe, expect, it } from "vitest";

import { english } from "../index.ts";
import { sentencesOf, spokenOf } from "./aural.ts";

/** Timed is the answer of a timed reading. */
interface Timed {
  readonly expected: { readonly minWordsPerMinute: number; readonly reference: string };
  readonly input: { readonly maxSeconds: number };
}

/** timedOf reads the answer of a timed reading. */
const timedOf = (answer: unknown): Timed => answer as Timed;

describe("listening and reading aloud in the grades", () => {
  it("splits a passage into its sentences, running a poem's lines on", () => {
    expect(sentencesOf("The river rose. “Run!” she cried.\n\nIt was late.")).toEqual([
      "The river rose.",
      "“Run!” she cried.",
      "It was late.",
    ]);
    expect(sentencesOf("The wind blew\nacross the hill.")).toEqual(["The wind blew across the hill."]);
    expect(sentencesOf('A note said: "Sorry! Pepper got to your sandwich first." Tomas laughed.')).toEqual([
      'A note said: "Sorry! Pepper got to your sandwich first."',
      "Tomas laughed.",
    ]);
    expect(sentencesOf("“Wait. Stop!” she said. We ran.")).toEqual(["“Wait. Stop!” she said.", "We ran."]);
  });

  it("reads a play's lines with the names of who says them, without its characters, setting and stage directions", () => {
    const play = "CHARACTERS: MAYA; LEO.\n\nSETTING: A hall.\n\n[MAYA searches.]\n\nMAYA: It's gone!\n\nLEO: [Looking up] Did you look?";
    expect(spokenOf(play)).toBe("MAYA: It's gone!\n\nLEO: Did you look?");
  });

  it("gives each unit of grades 1 to 12 that reads a reading unit a listening module and then reading aloud", () => {
    const topics = new Map(english.topics.map((topic) => [topic.id, topic]));
    for (let grade = 1; grade <= 12; grade++) {
      const course = english.courses.find((c) => c.id === `english-grade-${grade}`);
      const units = (course?.units ?? []).filter((u) => (u.reading ?? []).length > 0);
      expect(units.length, `grade ${grade}`).toBeGreaterThan(0);
      for (const unit of units) {
        const modules = unit.modules.filter((m) => m.title.en !== "Reading Fluently");
        const titles = modules.map((m) => m.title.en);
        expect(titles.slice(-2), unit.title.en).toEqual(["Listening", "Speaking"]);
        const [listening, aloud] = modules.slice(-2).map((m) => topics.get(m.topics[0] ?? ""));
        expect(listening?.strand).toBe("listening");
        expect(aloud?.spoken).toBe("en-US");
        expect(aloud?.prerequisites).toEqual([listening?.id]);
      }
    }
  });

  it("closes each of grades 1 to 5 with a timed reading of its passages, at a pace that rises with the grade", () => {
    const topics = new Map(english.topics.map((topic) => [topic.id, topic]));
    let pace = 0;
    for (let grade = 1; grade <= 12; grade++) {
      const course = english.courses.find((c) => c.id === `english-grade-${grade}`);
      const timed = (course?.units ?? []).flatMap((u) => u.modules).filter((m) => m.title.en === "Reading Fluently");
      expect(timed.length, `grade ${grade}`).toBe(grade <= 5 ? 1 : 0);
      if (grade > 5) continue;
      const topic = topics.get(`reading-a-passage-fluently-grade-${grade}`);
      expect(timed[0]?.topics).toEqual([topic?.id]);
      expect(topic?.spoken).toBe("en-US");
      for (let seed = 0; seed < 8; seed++) {
        const problem = topic!.knowledgePoints[0]!.generate(createRng(seed));
        const answer = timedOf(problem.answer);
        expect(answer.expected.minWordsPerMinute).toBeGreaterThan(pace);
        expect(answer.input.maxSeconds).toBeLessThanOrEqual(30);
        const words = answer.expected.reference.split(/\s+/u).length;
        expect((words / answer.expected.minWordsPerMinute) * 60, answer.expected.reference).toBeLessThanOrEqual(26);
      }
      pace = timedOf(topic!.knowledgePoints[0]!.generate(createRng(0)).answer).expected.minWordsPerMinute;
    }
  });
});
