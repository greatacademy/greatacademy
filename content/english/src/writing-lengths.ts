// The length of the writing of the graded English courses (docs/english-curriculum.md §8.3 and §16.4). CCSS asks a
// learner to type one page in a single sitting in grade 4, two in grade 5 and three in grade 6 (W.4.6 to W.6.6); a
// typed page holds about 250 words, so these are the fewest words of each grade's longest judged piece, and from grade
// 6 the three pages stay the floor. From grade 3 each grade writes pieces over several sessions, planned, drafted,
// revised and published (W.3.5 to W.3.7 and W.3.10, and the same standards of every later grade): an essay, set aside
// and taken up again until it is handed in.

/** WORDS_PER_PAGE is how many words a typed page holds, the measure of the lengths of W.4.6 to W.6.6. */
export const WORDS_PER_PAGE = 250;

/** WRITING_LENGTHS gives each graded course the fewest words its longest judged piece asks for. */
export const WRITING_LENGTHS: Readonly<Record<string, number>> = {
  "english-grade-4": WORDS_PER_PAGE,
  "english-grade-5": 2 * WORDS_PER_PAGE,
  "english-grade-6": 3 * WORDS_PER_PAGE,
  "english-grade-7": 3 * WORDS_PER_PAGE,
  "english-grade-8": 3 * WORDS_PER_PAGE,
  "english-grade-9": 3 * WORDS_PER_PAGE,
  "english-grade-10": 3 * WORDS_PER_PAGE,
  "english-grade-11": 3 * WORDS_PER_PAGE,
  "english-grade-12": 3 * WORDS_PER_PAGE,
};

/** ESSAY_GRADES are the graded courses that write a piece over several sessions: an essay topic. */
export const ESSAY_GRADES: readonly string[] = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((g) => `english-grade-${g}`);

/**
 * SHORT_OF_LENGTH lists the courses whose longest piece is still shorter than WRITING_LENGTHS asks, or that have no
 * essay yet, until their grades gain the essays written over several sessions. A test fails once one of them meets
 * both, so that it leaves this list.
 */
export const SHORT_OF_LENGTH: ReadonlySet<string> = new Set([
  "english-grade-3",
  "english-grade-4",
  "english-grade-5",
  "english-grade-6",
  "english-grade-7",
  "english-grade-8",
  "english-grade-9",
  "english-grade-10",
  "english-grade-11",
  "english-grade-12",
]);
