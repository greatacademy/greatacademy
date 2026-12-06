// By Heart beside the path (docs/by-heart.md §4, §5): what a session holds given the topics due for review, and the
// reviews a session makes of them at its end. Pure functions over the planner, the learner's state and the item state.

import type { TaskEvent } from "./events.ts";
import {
  type Asking,
  type EngineItems,
  type PlanOptions,
  type RecallContext,
  type RecallResult,
  type RecallState,
  recallPlan,
  reviewNeed,
} from "./recall.ts";
import type { LearnerState } from "./state.ts";
import { dueTopics, type Planner } from "./tasks.ts";

/** ReviewEvent is a review, as By Heart makes one. */
export type ReviewEvent = Extract<TaskEvent, { type: "review" }>;

/**
 * byHeartPlan is what a By Heart session started now holds: recallPlan with the topics the path would review now,
 * those of the task in progress aside, so that answering their items reviews them.
 */
export function byHeartPlan(
  pl: Planner,
  items: EngineItems,
  state: LearnerState,
  recall: RecallState,
  now: number,
  o: Omit<PlanOptions, "reviewing"> = {},
): Asking[] {
  const reviewing = dueTopics(pl, state, now).filter((t) => !o.busy?.has(t) && items.of.has(t));
  return recallPlan({ params: pl.params, items }, state, recall, now, { ...o, reviewing });
}

/**
 * byHeartReviews are the reviews a By Heart session makes at its end, the likeliest forgotten topic first: one of each
 * topic due for review in the course's scope whose items' first answers, from the topic's own faces, number at least
 * reviewNeed and are right in at least recallReviewPass of them. Each passed, its answers being those first answers.
 * A session blown off makes none, and a topic short of the bar is left as it was.
 */
export function byHeartReviews(
  pl: Planner,
  items: EngineItems,
  state: LearnerState,
  e: { readonly at: number; readonly results: readonly RecallResult[]; readonly blownOff?: boolean },
): ReviewEvent[] {
  if (e.blownOff) return [];
  const ctx: RecallContext = { params: pl.params, items };
  const answers = new Map<string, { right: number; total: number }>();
  const seen = new Set<string>();
  for (const r of e.results) {
    if (seen.has(r.item)) continue;
    seen.add(r.item);
    const topic = r.topic ?? items.byId.get(r.item)?.faces.find((f) => f.face === r.face)?.topic;
    if (!topic) continue;
    const a = answers.get(topic) ?? { right: 0, total: 0 };
    answers.set(topic, { right: a.right + (r.grade > 1 ? 1 : 0), total: a.total + 1 });
  }
  return dueTopics(pl, state, e.at).flatMap((topic): ReviewEvent[] => {
    const a = answers.get(topic);
    if (!a || a.total < reviewNeed(ctx, topic) || a.right < pl.params.recallReviewPass * a.total) return [];
    return [{ type: "review", at: e.at, topic, correct: a.right, total: a.total, passed: true, byHeart: true }];
  });
}
