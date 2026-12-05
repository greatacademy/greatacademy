import type { Messages } from "../lib/i18n.tsx";
import { conversation } from "../lib/rpc.ts";

/** conversationsQuery is the conversations of a course, whether each can be had now, which the player reads. */
export const conversationsQuery = (courseId: string) => ({
  queryKey: ["conversations", courseId],
  queryFn: () => conversation.listConversations({ courseId }),
  staleTime: 0,
});

/** conversationsNote says why no conversation can be had now, from ListConversations' unavailable; empty when one can. */
export function conversationsNote(m: Messages, unavailable: string): string {
  if (unavailable === "voice-off") return m.conversationsOff;
  if (unavailable === "daily-limit") return m.conversationsDailyLimit;
  if (unavailable === "speech-daily") return m.speechDailyUsed;
  if (unavailable === "speech-monthly") return m.speechMonthlyUsed;
  return "";
}
