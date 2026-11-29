import type { ConversationLine } from "./converse.ts";
import { MAX_TEXT_CHARS } from "./judge.ts";
import type { JudgeTask } from "./prompt.ts";

/** TRANSCRIPT_PROMPT is the prompt version that judges the transcript of a spoken conversation. */
export const TRANSCRIPT_PROMPT = "transcript-1";

/** SHORT_TUTOR_CHARS is how much of each tutor line a transcript keeps when the whole would be too long to judge. */
const SHORT_TUTOR_CHARS = 200;

const label = (l: ConversationLine, text: string) =>
  `${l.speaker === "learner" ? "Learner" : "Tutor"}: ${text.replace(/\s+/gu, " ").trim()}`;

/**
 * transcriptText writes a conversation as the judge reads it, one line per turn after `Tutor:` or `Learner:`. When it
 * would be longer than max, the tutor's lines, which only show what the learner answered, are cut short first, and
 * then the earliest turns are left out, so that the learner's last lines are always judged.
 */
export function transcriptText(lines: readonly ConversationLine[], max = MAX_TEXT_CHARS): string {
  const said = lines.filter((l) => l.text.trim() !== "");
  const full = said.map((l) => label(l, l.text));
  if (full.join("\n").length <= max) return full.join("\n");
  const short = said.map((l) =>
    label(l, l.speaker === "tutor" && l.text.length > SHORT_TUTOR_CHARS ? `${l.text.slice(0, SHORT_TUTOR_CHARS)}…` : l.text),
  );
  const kept: string[] = [];
  let length = -1;
  for (let i = short.length - 1; i >= 0; i--) {
    const line = short[i]!;
    if (length + line.length + 1 > max) break;
    kept.unshift(line);
    length += line.length + 1;
  }
  return kept.join("\n");
}

/** conversationTask is what the judge of a conversation is told the learner had to do: its goals, and the unit's words and patterns. */
export function conversationTask(goals: readonly string[], language?: readonly string[]): JudgeTask {
  return {
    prompt: goals.map((g) => `- ${g}`).join("\n"),
    modelAnswer: "",
    ...(language?.length && { source: `The unit's words and patterns: ${language.join("; ")}` }),
  };
}

/** learnerSpoke tells whether the learner said anything at all, without which a conversation is not sent to a judge. */
export function learnerSpoke(lines: readonly ConversationLine[]): boolean {
  return lines.some((l) => l.speaker === "learner" && /[\p{L}\p{N}]/u.test(l.text));
}
