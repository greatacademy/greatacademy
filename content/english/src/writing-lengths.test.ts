import { createRng } from "@ga/content";
import { describe, expect, it } from "vitest";
import { english } from "./index.ts";
import { ESSAY_GRADES, SHORT_OF_LENGTH, WRITING_LENGTHS } from "./writing-lengths.ts";

const topics = new Map(english.topics.map((t) => [t.id, t]));

/** writingOf gives a course's judged pieces: the fewest words and most characters of each, and whether it is an essay. */
function writingOf(course: string): { minWords: number; maxChars: number; essay: boolean }[] {
  const c = english.courses.find((x) => x.id === course);
  if (!c) throw new Error(`no course ${course}`);
  return c.units.flatMap((u) =>
    u.modules.flatMap((m) =>
      m.topics.flatMap((id) => {
        const topic = topics.get(id);
        if (!topic?.criteria) return [];
        return topic.knowledgePoints.flatMap((kp) => {
          const input = kp.generate(createRng(1)).answer.input;
          return input.kind === "writing" ? [{ minWords: input.minWords, maxChars: input.maxChars, essay: topic.essay === true }] : [];
        });
      }),
    ),
  );
}

const meets = (course: string) => {
  const pieces = writingOf(course);
  const longest = Math.max(0, ...pieces.map((p) => p.minWords));
  return pieces.some((p) => p.essay) && longest >= (WRITING_LENGTHS[course] ?? 0);
};

describe("writing lengths (E9.2)", () => {
  it("asks of each grade's longest piece the pages of W.4.6 to W.6.6, and from grade 3 an essay, unless listed as short", () => {
    for (const course of ESSAY_GRADES) {
      if (SHORT_OF_LENGTH.has(course)) expect(meets(course), `${course} meets its length: take it off SHORT_OF_LENGTH`).toBe(false);
      else expect(meets(course), course).toBe(true);
    }
  });

  it("never asks a grade for less than the grade before", () => {
    const lengths = ESSAY_GRADES.map((c) => WRITING_LENGTHS[c] ?? 0);
    for (let i = 1; i < lengths.length; i++) expect(lengths[i], ESSAY_GRADES[i]).toBeGreaterThanOrEqual(lengths[i - 1]!);
  });

  it("lists only graded courses, each of which exists", () => {
    for (const course of [...SHORT_OF_LENGTH, ...Object.keys(WRITING_LENGTHS)]) {
      expect(ESSAY_GRADES, course).toContain(course);
      expect(
        english.courses.some((c) => c.id === course),
        course,
      ).toBe(true);
    }
  });

  it("leaves every piece room for its words: seven characters each, with their spaces and marks", () => {
    for (const course of ESSAY_GRADES) for (const p of writingOf(course)) expect(p.maxChars, course).toBeGreaterThanOrEqual(p.minWords * 7);
  });
});
