import { type CriterionSpec, judgedBy } from "@ga/content";
import { CONVERSATION_CRITERIA } from "./criteria-conversation.ts";
import { EXAM_CRITERIA } from "./criteria-exams.ts";
import { GRADE_3_CRITERIA } from "./criteria-grade-3.ts";
import { GRADE_4_CRITERIA } from "./criteria-grade-4.ts";
import { GRADE_5_CRITERIA } from "./criteria-grade-5.ts";
import { GRADE_6_CRITERIA } from "./criteria-grade-6.ts";
import { GRADE_7_CRITERIA } from "./criteria-grade-7.ts";
import { GRADE_8_CRITERIA } from "./criteria-grade-8.ts";
import { GRADE_9_CRITERIA } from "./criteria-grade-9.ts";
import { GRADE_10_CRITERIA } from "./criteria-grade-10.ts";
import { GRADE_11_CRITERIA } from "./criteria-grade-11.ts";
import { GRADE_12_CRITERIA } from "./criteria-grade-12.ts";
import { LEVEL_CRITERIA } from "./criteria-levels.ts";
import { NATIVE_CRITERIA } from "./criteria-native.ts";
import { TALK_CRITERIA } from "./criteria-talks.ts";

/** WRITING_CRITERIA are the criteria of the first writing levels of docs/english-curriculum.md §8.1: W2 meaning checks, W4 paragraphs and the moves of W5 essays, with starting questions to be calibrated. */
export const WRITING_CRITERIA: readonly CriterionSpec[] = judgedBy("writing", [
  {
    id: "w2-keeps-meaning",
    version: "1",
    question: "Does the rewritten sentence keep the meaning of the original sentences, with nothing important lost or added?",
    quoteWhenMet: false,
  },
  {
    id: "w2-one-sentence",
    version: "1",
    question: "Is the response a single complete sentence, rather than the original sentences copied one after another?",
    quoteWhenMet: false,
  },
  {
    id: "w2-because-reason",
    version: "1",
    question: "After the word because, does the sentence give a reason that actually explains the first part?",
    quoteWhenMet: true,
  },
  {
    id: "w2-but-contrast",
    version: "1",
    question: "After the word but, does the sentence give something that contrasts with or limits the first part?",
    quoteWhenMet: true,
  },
  {
    id: "w2-so-result",
    version: "1",
    question: "After the word so, does the sentence give a result or consequence of the first part?",
    quoteWhenMet: true,
  },
  {
    id: "w4-topic-sentence",
    version: "1",
    question: "Does the paragraph open with a sentence that states its main point?",
    quoteWhenMet: true,
  },
  {
    id: "w4-supports-point",
    version: "1",
    question: "Does every sentence after the first support or explain the main point?",
    quoteWhenMet: false,
  },
  {
    id: "w4-gives-detail",
    version: "1",
    question: "Does the paragraph give at least one specific detail, example or fact, rather than only general statements?",
    quoteWhenMet: true,
  },
  {
    id: "w4-concludes",
    version: "1",
    question: "Does the paragraph end with a sentence that closes or sums up its point?",
    quoteWhenMet: true,
  },
  {
    id: "w4-states-opinion",
    version: "1",
    question: "Does the paragraph open with a sentence that clearly states the writer's opinion?",
    quoteWhenMet: true,
  },
  {
    id: "w4-gives-reasons",
    version: "1",
    question: "Does the paragraph give at least two different reasons that support its opinion?",
    quoteWhenMet: false,
  },
  {
    id: "w4-in-order",
    version: "1",
    question: "Are the steps or events of the paragraph told in an order that makes sense?",
    quoteWhenMet: false,
  },
  {
    id: "w4-uses-transitions",
    version: "1",
    question: "Does the paragraph use transition words or phrases, such as first, next, then or finally, to connect its steps or ideas?",
    quoteWhenMet: true,
  },
  {
    id: "w4-answers-prompt",
    version: "1",
    question: "Does the paragraph answer the task it was written for?",
    quoteWhenMet: false,
  },
  {
    id: "w5-thesis-position",
    version: "1",
    question: "Does the sentence take a clear side on the question, one that a reasonable person could disagree with?",
    quoteWhenMet: true,
  },
  {
    id: "w5-thesis-reasons",
    version: "1",
    question: "Does the sentence name at least one main reason for its position?",
    quoteWhenMet: true,
  },
  {
    id: "w5-outline-thesis",
    version: "1",
    question: "Does the outline begin with a thesis that takes a clear side on the question?",
    quoteWhenMet: true,
  },
  {
    id: "w5-outline-reasons",
    version: "1",
    question: "Does the outline list at least two different reasons, each of which supports the thesis?",
    quoteWhenMet: false,
  },
  {
    id: "w5-outline-evidence",
    version: "1",
    question: "Does every reason in the outline have evidence or an example under it?",
    quoteWhenMet: false,
  },
  {
    id: "w5-uses-source",
    version: "1",
    question: "Does the paragraph quote or closely paraphrase evidence from the source passage?",
    quoteWhenMet: true,
  },
  {
    id: "w5-explains-evidence",
    version: "1",
    question: "Does the paragraph explain how its evidence supports its point, rather than only repeating the evidence?",
    quoteWhenMet: true,
  },
  {
    id: "w5-states-counterclaim",
    version: "1",
    question: "Does the paragraph fairly state a view that opposes the essay's claim?",
    quoteWhenMet: true,
  },
  {
    id: "w5-rebuts",
    version: "1",
    question: "Does the paragraph answer the opposing view with a reason or evidence for why the essay's claim still holds?",
    quoteWhenMet: true,
  },
  {
    id: "w5-intro-hook",
    version: "1",
    question:
      "Does the introduction open with something meant to interest the reader, such as a striking fact, a short scene or a question, rather than announcing the essay?",
    quoteWhenMet: true,
  },
  {
    id: "w5-intro-thesis",
    version: "1",
    question: "Does the introduction end with a thesis that states the position the essay will argue?",
    quoteWhenMet: true,
  },
  {
    id: "w5-conclusion-restates",
    version: "1",
    question: "Does the conclusion restate the thesis in different words rather than copying it?",
    quoteWhenMet: true,
  },
  {
    id: "w5-conclusion-final-thought",
    version: "1",
    question: "Does the conclusion end with a final thought, such as why the issue matters or what should happen next?",
    quoteWhenMet: true,
  },
  {
    id: "w5-literary-claim",
    version: "1",
    question:
      "Does the paragraph open with a claim about the passage's meaning or the writer's craft, rather than only retelling what happens?",
    quoteWhenMet: true,
  },
  {
    id: "w5-names-rhetorical-choice",
    version: "1",
    question:
      "Does the paragraph name a specific choice the writer or speaker made to persuade, such as an appeal, a device or a comparison?",
    quoteWhenMet: true,
  },
  {
    id: "w5-explains-effect",
    version: "1",
    question: "Does the paragraph explain the effect of that choice on the audience, rather than only naming it?",
    quoteWhenMet: true,
  },
  {
    id: "w5-uses-both-sources",
    version: "1",
    question: "Does the paragraph use evidence from both sources, making clear which source each piece comes from?",
    quoteWhenMet: false,
  },
  {
    id: "w5-connects-sources",
    version: "1",
    question:
      "Does the paragraph explain how the two sources relate to each other in support of its claim, rather than only summarizing each one?",
    quoteWhenMet: true,
  },
  {
    id: "w5-revision-fixes",
    version: "1",
    question: "Does the revision fix the problem that the task names in the draft?",
    quoteWhenMet: false,
  },
  {
    id: "w5-revision-keeps-point",
    version: "1",
    question: "Does the revision keep the main point of the original draft?",
    quoteWhenMet: false,
  },
  {
    id: "w5-essay-thesis",
    version: "1",
    question: "Does the essay's introduction end with a thesis that takes a clear side on the question?",
    quoteWhenMet: true,
  },
  {
    id: "w5-essay-reasons",
    version: "1",
    question:
      "Do at least two body paragraphs each give a different reason for the thesis, supported by an example or evidence that the paragraph explains?",
    quoteWhenMet: false,
  },
  {
    id: "w5-essay-counterclaim",
    version: "1",
    question: "Does the essay state a view against its thesis fairly and then answer it with a reason or evidence?",
    quoteWhenMet: true,
  },
  {
    id: "w5-essay-conclusion",
    version: "1",
    question: "Does the conclusion restate the thesis in new words and end with a final thought, without adding new evidence?",
    quoteWhenMet: true,
  },
  {
    id: "w5-essay-organized",
    version: "1",
    question:
      "Is the essay written in paragraphs, in an order that makes sense, with words or phrases that link one paragraph to the next?",
    quoteWhenMet: false,
  },
  ...LEVEL_CRITERIA,
  ...NATIVE_CRITERIA,
  ...GRADE_3_CRITERIA,
  ...GRADE_4_CRITERIA,
  ...GRADE_5_CRITERIA,
  ...GRADE_6_CRITERIA,
  ...GRADE_7_CRITERIA,
  ...GRADE_8_CRITERIA,
  ...GRADE_9_CRITERIA,
  ...GRADE_10_CRITERIA,
  ...GRADE_11_CRITERIA,
  ...GRADE_12_CRITERIA,
  ...EXAM_CRITERIA,
]);

/** criterionById finds a criterion of WRITING_CRITERIA, CONVERSATION_CRITERIA or TALK_CRITERIA, or undefined. */
export function criterionById(id: string): CriterionSpec | undefined {
  return (
    WRITING_CRITERIA.find((c) => c.id === id) ?? CONVERSATION_CRITERIA.find((c) => c.id === id) ?? TALK_CRITERIA.find((c) => c.id === id)
  );
}
