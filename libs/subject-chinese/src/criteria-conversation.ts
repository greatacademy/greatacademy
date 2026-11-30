import { type CriterionSpec, judgedBy } from "@ga/content";

/**
 * CONVERSATION_CRITERIA are the criteria every spoken conversation of Chinese levels 4 to 9 is judged on, once it ends,
 * from its transcript: those of English's S6 (docs/english-curriculum.md §9.3), asked of a learner of Chinese as a
 * foreign language. They are written once, so that a new conversation needs no calibration of its own: a conversation
 * names only its goals. An error counts only where it stops a line from being understood. The judge `transcript-zh`
 * answers them.
 */
export const CONVERSATION_CRITERIA: readonly CriterionSpec[] = judgedBy("transcript-zh", [
  { id: "zh-talk-goals", version: "1", question: "Did the learner reach every goal of the task?", quoteWhenMet: false },
  {
    id: "zh-talk-responds",
    version: "1",
    question: "Did the learner answer what the tutor asked, rather than something else?",
    quoteWhenMet: false,
  },
  {
    id: "zh-talk-sentences",
    version: "1",
    question: "Were most of the learner's turns sentences in Chinese that can be understood, rather than single words?",
    quoteWhenMet: false,
  },
]);
