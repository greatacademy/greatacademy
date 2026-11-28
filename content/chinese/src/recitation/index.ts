// The recitation topics of the Chinese subject: a topic a poem from grade 1 to senior secondary school
// (docs/chinese-curriculum.md §7), each poem following the grade's one before. The lines of a grade's other poems are
// offered against a poem's own. Grade 10 is the required course of senior secondary school and 11 the selective one.

import type { TopicDef } from "@ga/content";

import { gradeFivePoems, gradeFourPoems, gradeSixPoems, gradeThreePoems } from "./data.ts";
import { gradeOnePoems, gradeTwoPoems } from "./early.ts";
import { gradeEightPoems, gradeNinePoems, gradeSevenPoems } from "./later.ts";
import { type Poem, poemTopic } from "./poems.ts";
import { seniorRequiredPoems, seniorSelectivePoems } from "./senior.ts";

/** GradePoem is a recitation topic and the grade it is taught in. */
export interface GradePoem {
  readonly grade: number;
  readonly poem: Poem;
  readonly topic: TopicDef;
}

/** sharedLines are the lines more than one recited poem has, which no poem takes as its example. */
const sharedLines: ReadonlySet<string> = (() => {
  const all = [
    gradeOnePoems,
    gradeTwoPoems,
    gradeThreePoems,
    gradeFourPoems,
    gradeFivePoems,
    gradeSixPoems,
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

/** recitedPoems are the recited poems of every grade, in order. */
export const recitedPoems: readonly GradePoem[] = [
  ...grade(1, gradeOnePoems),
  ...grade(2, gradeTwoPoems),
  ...grade(3, gradeThreePoems),
  ...grade(4, gradeFourPoems),
  ...grade(5, gradeFivePoems),
  ...grade(6, gradeSixPoems),
  ...grade(7, gradeSevenPoems),
  ...grade(8, gradeEightPoems),
  ...grade(9, gradeNinePoems),
  ...grade(10, seniorRequiredPoems),
  ...grade(11, seniorSelectivePoems),
];

/** recitationTopics are the recitation topics. */
export const recitationTopics: readonly TopicDef[] = recitedPoems.map((p) => p.topic);
