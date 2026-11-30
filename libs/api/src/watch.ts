import type { CriterionSpec } from "@ga/content";
import { addTallies, type Db, type NewCall, type NewTally, type ProviderRow, recordCalls } from "@ga/db";
import { callCost, configure, criterionKey, gatewayHeaders, JudgeRejected, type JudgeRequest, judge } from "@ga/judge";

import { conversationJudgmentRoute, type QualifiedRoute, qualifyingRoute } from "./capabilities.ts";
import { CROSS_SHARE, sampled, utcDay } from "./checks.ts";
import type { JudgingDeps } from "./judging.ts";
import { decryptSecret } from "./secrets.ts";

/** Served is what one route found on the criteria it judged of a text. */
export interface Served {
  readonly route: QualifiedRoute;
  readonly criteria: readonly CriterionSpec[];
  /** met holds the route's verdict on each of them, by criterion key. */
  readonly met: ReadonlyMap<string, boolean>;
}

/** WatchRequest is a judged text, its verdicts by route, and how to reach the other routes of its judges. */
export interface WatchRequest {
  readonly id: string;
  readonly learnerId: string;
  /** scope is where the text came from: writing judged as such, or the transcript of a conversation. */
  readonly scope: "writing" | "conversation";
  readonly task: JudgeRequest["task"];
  readonly text: string;
  readonly served: readonly Served[];
  readonly list: readonly ProviderRow[];
}

const routeKey = (r: QualifiedRoute) => `${r.providerId}|${r.model}|${r.promptVersion}`;

/**
 * watchJudgment counts a finished judgment in its routes' tallies (docs/admin.md §5): each criterion once, and whether
 * it was met. For the share of judgments CROSS_SHARE chosen from the id, it also has each criterion judged again by
 * the other route of its judge, the backup for the primary and the primary for the backup, where that route may serve
 * it, and counts on the serving route whether the two split. The second verdict never changes the first; a second
 * opinion that fails is recorded as a failed call and left out. It never throws.
 */
export async function watchJudgment(db: Db, deps: JudgingDeps, w: WatchRequest, now: number): Promise<void> {
  try {
    await watch(db, deps, w, now);
  } catch {
    // Watching never fails a judgment that is already stored.
  }
}

async function watch(db: Db, deps: JudgingDeps, w: WatchRequest, now: number): Promise<void> {
  const day = utcDay(now);
  const rows = new Map<string, NewTally & { judged: number; met: number; crossed: number; split: number }>();
  const tally = (route: QualifiedRoute, key: string) => {
    const id = `${routeKey(route)}|${key}`;
    const row = rows.get(id) ?? {
      day,
      criterion: key,
      providerId: route.providerId,
      model: route.model,
      promptVersion: route.promptVersion,
      judged: 0,
      met: 0,
      crossed: 0,
      split: 0,
    };
    rows.set(id, row);
    return row;
  };
  for (const s of w.served)
    for (const c of s.criteria) {
      const row = tally(s.route, criterionKey(c));
      row.judged++;
      if (s.met.get(criterionKey(c))) row.met++;
    }
  const calls: NewCall[] = [];
  const call = (route: QualifiedRoute, usage: { input: number; output: number } | undefined, ok: boolean) =>
    calls.push({
      providerId: route.providerId,
      model: route.model,
      use: "judgment",
      learnerId: w.learnerId,
      inputTokens: usage?.input ?? 0,
      outputTokens: usage?.output ?? 0,
      cost: usage ? callCost(usage, route.price) : 0,
      ok,
      at: new Date(now),
    });
  try {
    if (sampled(`cross:${w.id}`, deps.crossShare ?? CROSS_SHARE)) await crossCheck(db, deps, w, now, tally, call);
  } catch {
    // A second opinion only watches; whatever goes wrong with it leaves the judgment as it is.
  }
  await recordCalls(db, calls);
  await addTallies(db, [...rows.values()]);
}

async function crossCheck(
  db: Db,
  deps: JudgingDeps,
  w: WatchRequest,
  now: number,
  tally: (route: QualifiedRoute, key: string) => { crossed: number; split: number },
  call: (route: QualifiedRoute, usage: { input: number; output: number } | undefined, ok: boolean) => void,
): Promise<void> {
  const groups = new Map<string, { other: QualifiedRoute; items: { served: QualifiedRoute; criterion: CriterionSpec; met: boolean }[] }>();
  for (const s of w.served)
    for (const criterion of s.criteria) {
      const key = criterionKey(criterion);
      const other =
        w.scope === "writing"
          ? await qualifyingRoute(db, criterion.judge, key, w.learnerId, "writing", now, s.route.position, false)
          : await conversationJudgmentRoute(db, criterion.judge, key, w.learnerId, now, s.route.position);
      if (!other || other.position === s.route.position) continue;
      const g = groups.get(routeKey(other)) ?? { other, items: [] };
      g.items.push({ served: s.route, criterion, met: s.met.get(key)! });
      groups.set(routeKey(other), g);
    }
  for (const { other, items } of groups.values()) {
    const p = w.list.find((x) => x.id === other.providerId);
    if (!p?.keyCipher) continue;
    const config = {
      id: p.id,
      name: p.name,
      api: p.api,
      baseUrl: p.baseUrl,
      apiKey: await decryptSecret(deps.aiKeysSecret, p.keyCipher),
      catalog: p.catalog,
    };
    const { models, model, gateway } = (deps.connect ?? configure)(config, other.model);
    const criteria = items.map((x) => x.criterion);
    const meta = { use: "judgment", criteria: criteria.map(criterionKey).join(","), prompt: other.promptVersion, cross: "1" };
    try {
      const verdict = await judge(
        models,
        model,
        { task: w.task, criteria, text: w.text, promptVersion: other.promptVersion },
        gateway ? { headers: gatewayHeaders(meta) } : {},
      );
      call(other, verdict.usage, true);
      const second = new Map(verdict.criteria.map((v) => [`${v.id}@${v.version}`, v.met]));
      for (const item of items) {
        const key = criterionKey(item.criterion);
        const met = second.get(key);
        if (met === undefined) continue;
        const row = tally(item.served, key);
        row.crossed++;
        if (met !== item.met) row.split++;
      }
    } catch (e) {
      call(other, e instanceof JudgeRejected ? e.usage : undefined, false);
    }
  }
}
