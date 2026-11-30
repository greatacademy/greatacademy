import { type CriterionSpec, judgedBy } from "@ga/content";

/**
 * CONVERSATION_CRITERIA are the criteria every spoken conversation of S6 is judged on, once it ends, from its transcript
 * (docs/english-curriculum.md §9.3). They are written once, so that a new conversation needs no calibration of its own:
 * a conversation names only its goals and the words of its unit. Grammar counts only where it stops a line from being
 * understood. The transcript judge answers them.
 */
export const CONVERSATION_CRITERIA: readonly CriterionSpec[] = judgedBy("transcript", [
  { id: "s6-goals", version: "1", question: "Did the learner reach every goal of the task?", quoteWhenMet: false },
  {
    id: "s6-responds",
    version: "1",
    question: "Did the learner answer what the tutor asked, rather than something else?",
    quoteWhenMet: false,
  },
  {
    id: "s6-sentences",
    version: "1",
    question: "Were most of the learner's turns sentences that can be understood, rather than single words?",
    quoteWhenMet: false,
  },
  {
    id: "s6-unit-language",
    version: "1",
    question: "Did the learner use the unit's words or patterns where they fit?",
    quoteWhenMet: true,
  },
]);

/** UNIT_LANGUAGE_CRITERION is the id of the criterion a conversation is judged on only when it names the words of its unit. */
export const UNIT_LANGUAGE_CRITERION = "s6-unit-language";

/** conversationCriteria are the criteria of one conversation: all of CONVERSATION_CRITERIA, less the unit's language when it names none. */
export function conversationCriteria(language: readonly string[] | undefined): readonly CriterionSpec[] {
  return language?.length ? CONVERSATION_CRITERIA : CONVERSATION_CRITERIA.filter((c) => c.id !== UNIT_LANGUAGE_CRITERION);
}
