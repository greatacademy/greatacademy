import { readability } from "@ga/subject-english";
import { describe, expect, it } from "vitest";
import { english } from "./index.ts";
import { BELOW_BAND, middleOf, READABILITY_BANDS } from "./readability.ts";

const units = new Map((english.reading ?? []).map((u) => [u.id, u]));
const passagesOf = (course: string) =>
  (english.courses.find((c) => c.id === course)?.reading ?? []).flatMap((id) => units.get(id)?.passages ?? []);

describe("readability (E9.2)", () => {
  it("sets every passage's readability to the grade level of its body", () => {
    for (const unit of english.reading ?? []) for (const p of unit.passages) expect(p.readability, p.id).toBe(readability(p.body).grade);
  });

  it("holds the middle passage of each banded course to its band, or below it while the course is listed as below", () => {
    for (const [course, [low, high]] of Object.entries(READABILITY_BANDS)) {
      const grades = passagesOf(course).map((p) => p.readability ?? 0);
      expect(grades.length, course).toBeGreaterThan(0);
      const middle = middleOf(grades);
      expect(middle, course).toBeLessThanOrEqual(high);
      if (BELOW_BAND.has(course)) expect(middle, `${course} has reached its band: take it off BELOW_BAND`).toBeLessThan(low);
      else expect(middle, course).toBeGreaterThanOrEqual(low);
    }
  });

  it("lists only banded courses as below their band", () => {
    for (const course of BELOW_BAND) expect(READABILITY_BANDS[course], course).toBeDefined();
  });

  it("takes the median of an odd or even count", () => {
    expect(middleOf([3, 1, 2])).toBe(2);
    expect(middleOf([4, 1, 3, 2])).toBe(2);
  });
});
