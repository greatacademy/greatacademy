/**
 * taughtCourses lists the courses written to the teaching standard (docs/content.md §4, "Teaching, not stating"):
 * every topic has an introduction, every explanation ends with a callout on its typical mistake, and solutions are
 * worked step by step and check their answer. Its test holds every topic of these courses to it.
 */
export const taughtCourses: readonly string[] = [
  "algebra-i",
  "geometry",
  "algebra-ii",
  "precalculus",
  "calculus-i",
  "calculus-ii",
  "ap-calculus-ab",
  "ap-calculus-bc",
  "1st-grade-math",
  "2nd-grade-math",
  "3rd-grade-math",
  "4th-grade-math",
  "5th-grade-math",
  "6th-grade-math",
  "7th-grade-math",
  "8th-grade-math",
  "prealgebra",
  "methods-of-proof",
  "linear-algebra",
  "multivariable-calculus",
  "differential-equations",
  "discrete-mathematics",
  "probability-and-statistics",
  "abstract-algebra",
  "number-theory",
  "real-analysis",
  "complex-analysis",
  "linear-programming",
  "mathematics-for-machine-learning",
  "partial-differential-equations",
  "algebra-foundations",
  "integrated-math-i",
  "integrated-math-ii",
  "integrated-math-iii",
  "integrated-math-i-honors",
  "integrated-math-ii-honors",
  "integrated-math-iii-honors",
  "mathematical-foundations-i",
  "mathematical-foundations-ii",
  "mathematical-foundations-iii",
  "mathematical-methods-for-the-physical-sciences-i",
  "mathematical-methods-for-the-physical-sciences-ii",
  "sat-math-fundamentals",
  "sat-math-prep",
  "act-math-fundamentals",
  "act-math-prep",
];

/**
 * taughtTopics lists further topics written to the standard while their course is still being rewritten; once the
 * course is listed in taughtCourses, its topics leave this list.
 */
export const taughtTopics: readonly string[] = [];
