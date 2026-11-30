// What every conversation is judged on once it ends (S6, docs/english-curriculum.md §9.3): the criteria shared by all,
// its goals and, where a task names them, the words of its unit.

import type { ConversationDraft } from "@ga/content";
import { conversationCriteria } from "@ga/subject-english";

/** TASK_LINE begins the line of a scenario that says what the learner must do. */
const TASK_LINE = "The learner's task: ";

/** GOALS are the goals of conversations whose task is clearer as separate goals than as the scenario's line. */
const GOALS: Readonly<Record<string, readonly string[]>> = {
  "library-help-desk": ["Say what the school project is about.", "Borrow a book on that topic.", "Find out when the book is due back."],
};

/** LANGUAGE are the words of the unit that a conversation's task asks the learner to use. */
const LANGUAGE: Readonly<Record<string, readonly string[]>> = {
  "library-help-desk": ["borrow", "due", "project"],
  "lost-visitor-directions": ["left", "right", "north", "south", "landmark"],
  "toy-car-ramp-test": ["push", "pull", "speed", "friction"],
};

/** goalsOf are a conversation's goals: its own, or the scenario's line on the learner's task. */
export function goalsOf(c: ConversationDraft): readonly string[] {
  const own = GOALS[c.id];
  if (own) return own;
  const line = c.scenario.split("\n").find((l) => l.startsWith(TASK_LINE));
  if (!line) throw new Error(`conversation ${c.id} has no line on the learner's task`);
  const goal = line.slice(TASK_LINE.length).trim();
  return [goal.charAt(0).toUpperCase() + goal.slice(1)];
}

/** withJudging gives each conversation its goals, the words of its unit and the criteria it is judged on. */
export const withJudging = (conversations: readonly ConversationDraft[]): ConversationDraft[] =>
  conversations.map((c) => {
    const language = LANGUAGE[c.id];
    return { ...c, goals: goalsOf(c), ...(language && { language }), criteria: conversationCriteria(language) };
  });
