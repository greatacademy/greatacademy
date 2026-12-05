// The exam courses: practice over topics already in the graph, in the formats of each exam. Their passages use the
// words of the levels they build on. Only the fundamentals of IELTS and TOEFL teach words of their own: the core and
// academic words their tests use that no level up to B2 teaches, which English C1 shows too.

import type { Pack } from "../pack.ts";
import * as cambridgeAdvanced from "./cambridge-advanced.ts";
import * as cambridgeFirst from "./cambridge-first.ts";
import * as cambridgeKey from "./cambridge-key.ts";
import * as cambridgePreliminary from "./cambridge-preliminary.ts";
import * as cet4 from "./cet-4.ts";
import * as cet6 from "./cet-6.ts";
import * as fundamentals from "./fundamentals.ts";
import * as gaokao from "./gaokao.ts";
import * as ielts from "./ielts.ts";
import * as ieltsAdvanced from "./ielts-advanced.ts";
import * as toefl from "./toefl.ts";
import * as zhongkao from "./zhongkao.ts";

const exams = [
  ielts,
  ieltsAdvanced,
  toefl,
  cambridgeKey,
  cambridgePreliminary,
  cambridgeFirst,
  cambridgeAdvanced,
  gaokao,
  zhongkao,
  cet4,
  cet6,
];

/** pack is the content of the exam courses. */
export const pack: Pack = {
  topics: [...fundamentals.topics, ...exams.flatMap((exam) => exam.topics)],
  courses: [...fundamentals.courses, ...exams.map((exam) => exam.course)],
  reading: exams.flatMap((exam) => exam.reading),
  conversations: [],
  lexicon: [],
  vocabulary: fundamentals.vocabulary,
  // The advanced courses read passages at the length of the test's own.
  passageWords: [100, 900],
};
