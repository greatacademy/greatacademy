// The readability of English passages (docs/english-curriculum.md §16.4): each passage carries its Flesch–Kincaid
// grade level, and each grade and level a band its passages are held to. The grade bands are those the CCSS appendix
// on text complexity gives for the Flesch–Kincaid measure, by band of grades; it gives none below grade 2. The level
// bands are set at first by the grades whose texts a learner of each level reads alongside, and are calibrated later.

import type { ReadingUnitDef } from "@ga/content";
import { readability } from "@ga/subject-english";

/** Band is the lowest and highest Flesch–Kincaid grade level of a course's middle passage. */
export type Band = readonly [low: number, high: number];

const grades23: Band = [1.98, 5.34];
const grades45: Band = [4.51, 7.73];
const grades68: Band = [6.51, 10.34];
const grades910: Band = [8.32, 12.12];
const grades11ccr: Band = [10.34, 14.2];

/** READABILITY_BANDS gives each graded course and each level the band of its middle passage's grade level. */
export const READABILITY_BANDS: Readonly<Record<string, Band>> = {
  "english-grade-2": grades23,
  "english-grade-3": grades23,
  "english-grade-4": grades45,
  "english-grade-5": grades45,
  "english-grade-6": grades68,
  "english-grade-7": grades68,
  "english-grade-8": grades68,
  "english-grade-9": grades910,
  "english-grade-10": grades910,
  "english-grade-11": grades11ccr,
  "english-grade-12": grades11ccr,
  // A learner of English reads texts written for younger native readers: Pre-A1 below the grade 2 band, A1 the lower
  // half of grades 2 and 3, A2 grades 2 and 3, B1 grades 4 and 5, B2 grades 6 to 8, C1 grades 9 and 10.
  "english-pre-a1": [-3, 1.98],
  "english-a1": [0, 3.66],
  "english-a2": grades23,
  "english-b1": grades45,
  "english-b2": grades68,
  "english-c1": grades910,
};

/**
 * BELOW_BAND lists the courses whose middle passage still reads below their band: grades 6 and 9 to 12, until they
 * gain the public-domain works their standards name. A test fails once one of them reaches its band, so that it
 * leaves this list.
 */
export const BELOW_BAND: ReadonlySet<string> = new Set([
  "english-grade-6",
  "english-grade-9",
  "english-grade-10",
  "english-grade-11",
  "english-grade-12",
]);

/** withReadability sets each passage's readability to the Flesch–Kincaid grade level of its body. */
export function withReadability(units: readonly ReadingUnitDef[]): ReadingUnitDef[] {
  return units.map((u) => ({ ...u, passages: u.passages.map((p) => ({ ...p, readability: readability(p.body).grade })) }));
}

/** middleOf gives the median of some numbers, the lower of the two middle ones when their count is even. */
export function middleOf(values: readonly number[]): number {
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.floor((sorted.length - 1) / 2)] ?? 0;
}
