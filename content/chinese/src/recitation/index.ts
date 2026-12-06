// The recitation topics of the Chinese subject: a topic a poem from grade 1 to senior secondary school, and in grades 1
// to 6 a topic a group of sayings after the grade's poems (docs/chinese-curriculum.md §7, §18.8), each following the
// grade's one before. The lines of a grade's other texts are offered against a text's own. Grade 10 is the required
// course of senior secondary school and 11 the selective one.

import type { TopicDef } from "@ga/content";

import { gradeFivePoems, gradeFourPoems, gradeSixPoems, gradeThreePoems } from "./data.ts";
import { gradeOnePoems, gradeTwoPoems } from "./early.ts";
import { gradeEightPoems, gradeNinePoems, gradeSevenPoems } from "./later.ts";
import { type Poem, poemTopic } from "./poems.ts";
import { gradeFiveSayings, gradeFourSayings, gradeOneSayings, gradeSixSayings, gradeThreeSayings, gradeTwoSayings } from "./sayings.ts";
import { seniorRequiredPoems, seniorSelectivePoems } from "./senior.ts";

/** GradePoem is a recitation topic and the grade it is taught in. */
export interface GradePoem {
  readonly grade: number;
  readonly poem: Poem;
  readonly topic: TopicDef;
}

/** GRADE_ONE to GRADE_SIX are the texts recited in grades 1 to 6: the poems, then the sayings. */
const GRADE_ONE = [...gradeOnePoems, ...gradeOneSayings];
const GRADE_TWO = [...gradeTwoPoems, ...gradeTwoSayings];
const GRADE_THREE = [...gradeThreePoems, ...gradeThreeSayings];
const GRADE_FOUR = [...gradeFourPoems, ...gradeFourSayings];
const GRADE_FIVE = [...gradeFivePoems, ...gradeFiveSayings];
const GRADE_SIX = [...gradeSixPoems, ...gradeSixSayings];

/** sharedLines are the lines more than one recited text has, which no text takes as its example. */
const sharedLines: ReadonlySet<string> = (() => {
  const all = [
    GRADE_ONE,
    GRADE_TWO,
    GRADE_THREE,
    GRADE_FOUR,
    GRADE_FIVE,
    GRADE_SIX,
    gradeSevenPoems,
    gradeEightPoems,
    gradeNinePoems,
    seniorRequiredPoems,
    seniorSelectivePoems,
  ].flatMap((g) => g.flatMap((p) => [...new Set(p.lines.map((l) => l.text))]));
  return new Set(all.filter((x, i) => all.indexOf(x) !== i));
})();

function grade(n: number, poems: readonly Poem[]): readonly GradePoem[] {
  return poems.map((poem, i) => ({
    grade: n,
    poem,
    topic: poemTopic(
      poem,
      i === 0 ? [] : [poems[i - 1]!.id],
      poems.filter((p) => p !== poem),
      sharedLines,
      n <= 2,
    ),
  }));
}

/** recitedPoems are the recited poems and sayings of every grade, in order. */
export const recitedPoems: readonly GradePoem[] = [
  ...grade(1, GRADE_ONE),
  ...grade(2, GRADE_TWO),
  ...grade(3, GRADE_THREE),
  ...grade(4, GRADE_FOUR),
  ...grade(5, GRADE_FIVE),
  ...grade(6, GRADE_SIX),
  ...grade(7, gradeSevenPoems),
  ...grade(8, gradeEightPoems),
  ...grade(9, gradeNinePoems),
  ...grade(10, seniorRequiredPoems),
  ...grade(11, seniorSelectivePoems),
];

/** recitationTopics are the recitation topics. */
export const recitationTopics: readonly TopicDef[] = recitedPoems.map((p) => p.topic);
