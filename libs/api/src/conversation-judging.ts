import type { ConversationDef, CriterionSpec } from "@ga/content";
import { type ConversationRow, type Db, judgeConversation, type NewCall, providers, recordCalls, type StoredVerdict } from "@ga/db";
import {
  type ConversationLine,
  callCost,
  configure,
  conversationTask,
  criterionKey,
  gatewayHeaders,
  JudgeRejected,
  judge,
  learnerSpoke,
  transcriptText,
} from "@ga/judge";

import { conversationJudgmentRoute, type QualifiedRoute } from "./capabilities.ts";
import type { JudgingDeps } from "./judging.ts";
import { decryptSecret } from "./secrets.ts";
import { type Served, watchJudgment } from "./watch.ts";

/**
 * judgeEndedConversation judges an ended conversation once, on the transcript the voice service sent, held in memory
 * only, so that a child's lines are judged without being kept (docs/english-curriculum.md §9.3). Every criterion of the
 * conversation goes to its route of use judgment, under the conversation scope, the primary and then the backup, and
 * the result is the share of criteria met. A conversation without criteria is not judged, and one in which the learner
 * said nothing has met none. Only where the transcript is kept are the judge's notes and quotations kept; every call
 * is recorded with its cost, failed ones too. It never throws: a failure is recorded as such.
 */
export async function judgeEndedConversation(
  db: Db,
  deps: JudgingDeps | undefined,
  row: ConversationRow,
  def: ConversationDef,
  lines: readonly ConversationLine[],
  kept: boolean,
  now: number,
): Promise<void> {
  const criteria = def.criteria ?? [];
  if (criteria.length === 0 || !def.goals) return;
  if (!learnerSpoke(lines)) {
    await judgeConversation(db, row.id, {
      score: 0,
      met: Object.fromEntries(criteria.map((c) => [criterionKey(c), false])),
      verdict: null,
    });
    return;
  }
  const calls: NewCall[] = [];
  const call = (route: QualifiedRoute, usage: { input: number; output: number } | undefined, ok: boolean) =>
    calls.push({
      providerId: route.providerId,
      model: route.model,
      use: "judgment",
      learnerId: row.learnerId,
      inputTokens: usage?.input ?? 0,
      outputTokens: usage?.output ?? 0,
      cost: usage ? callCost(usage, route.price) : 0,
      ok,
      at: new Date(now),
    });
  try {
    if (!deps) throw new Error("no-route");
    const list = await providers(db);
    const task = conversationTask(def.goals, def.language);
    const text = transcriptText(lines);
    const verdicts: StoredVerdict["criteria"][number][] = [];
    const feedback: StoredVerdict["feedback"][number][] = [];
    type Held = { route: QualifiedRoute; criteria: CriterionSpec[]; met: Map<string, boolean> };
    const served = new Map<string, Held>();
    for (const criterion of criteria) {
      const key = criterionKey(criterion);
      let found: StoredVerdict["criteria"][number] | undefined;
      for (const avoid of [undefined, "primary"] as const) {
        const route = await conversationJudgmentRoute(db, criterion.judge, key, row.learnerId, now, avoid);
        if (!route || (avoid && route.position === "primary")) continue;
        const p = list.find((x) => x.id === route.providerId);
        if (!p?.keyCipher) continue;
        const config = {
          id: p.id,
          name: p.name,
          api: p.api,
          baseUrl: p.baseUrl,
          apiKey: await decryptSecret(deps.aiKeysSecret, p.keyCipher),
          catalog: p.catalog,
        };
        const { models, model, gateway } = (deps.connect ?? configure)(config, route.model);
        try {
          const verdict = await judge(
            models,
            model,
            { task, criteria: [criterion], text, promptVersion: route.promptVersion },
            gateway ? { headers: gatewayHeaders({ use: "judgment", criteria: key, prompt: route.promptVersion }) } : {},
          );
          call(route, verdict.usage, true);
          found = verdict.criteria[0];
          const id = `${route.providerId}|${route.model}|${route.promptVersion}`;
          const s: Held = served.get(id) ?? { route, criteria: [], met: new Map() };
          s.criteria.push(criterion);
          if (found) s.met.set(key, found.met);
          served.set(id, s);
          feedback.push(...verdict.feedback);
          break;
        } catch (e) {
          // Only the failure is kept: a provider's message may repeat the learner's words.
          call(route, e instanceof JudgeRejected ? e.usage : undefined, false);
        }
      }
      if (!found) throw new Error("no-route");
      verdicts.push(found);
    }
    const met = Object.fromEntries(verdicts.map((v) => [`${v.id}@${v.version}`, v.met]));
    await judgeConversation(db, row.id, {
      score: verdicts.filter((v) => v.met).length / verdicts.length,
      met,
      verdict: kept ? { criteria: verdicts, feedback: feedback.slice(0, 2) } : null,
    });
    const watched: Served[] = [...served.values()];
    await watchJudgment(db, deps, { id: row.id, learnerId: row.learnerId, scope: "conversation", task, text, served: watched, list }, now);
  } catch {
    await judgeConversation(db, row.id, "failed");
  } finally {
    await recordCalls(db, calls);
  }
}
