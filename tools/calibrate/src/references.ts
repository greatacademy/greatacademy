import type { Db } from "@ga/db";
import { type Configured, type CriterionDef, criterionKey, type ProviderConfig } from "@ga/judge";

import { cohensKappa, type ScoredText } from "./agreement.ts";
import { openRoute, pool, type RouteRef, type Usage } from "./route.ts";

/** MIN_PLAN_AGREEMENT is the share of a criterion's texts on which both raters must agree with the plan, or its question is unclear (*starting*). */
export const MIN_PLAN_AGREEMENT = 0.8;

/** ReferenceRun names the two reference models and the texts, written to a plan, that they score. */
export interface ReferenceRun {
  readonly set: readonly ScoredText[];
  /** criteria are the criteria the texts were planned for, found by their keys in `intended`. */
  readonly criteria: readonly CriterionDef[];
  readonly references: readonly [RouteRef, RouteRef];
  readonly aiKeysSecret: string;
  readonly concurrency?: number;
  /** connect builds the model client; tests pass one backed by pi-ai's faux provider. */
  readonly connect?: (config: ProviderConfig, model: string) => Configured;
}

/** CriterionScoring is what the two raters made of one criterion's texts. */
export interface CriterionScoring {
  readonly key: string;
  /** texts is how many texts both raters scored on the criterion. */
  readonly texts: number;
  /** kappa is the raters' agreement with each other, the bar a route must come within MAX_KAPPA_GAP of. */
  readonly kappa: number;
  /** planned is the share of those texts on which both raters agree with the plan. */
  readonly planned: number;
  /** unclear tells that planned is below MIN_PLAN_AGREEMENT: the question is rewritten, as a new version, before any route is calibrated on it. */
  readonly unclear: boolean;
  /** offPlan are the ids of texts on which a rater differs from the plan. */
  readonly offPlan: readonly string[];
}

/** ReferenceReport is the scored set and what the scoring measured. */
export interface ReferenceReport {
  /** set is the texts with both raters' scores and their providers, ready for runCalibration. */
  readonly set: readonly ScoredText[];
  readonly criteria: readonly CriterionScoring[];
  /** failed are the texts a rater could not judge on a criterion, which keep no score on it. */
  readonly failed: readonly { readonly id: string; readonly key: string; readonly reason: string }[];
  readonly usage: readonly [Usage, Usage];
  readonly priced: boolean;
}

/**
 * scoreByReferences has two reference models, from different providers, judge
 * every text of a set on each criterion it was planned for, alone on that
 * criterion and each without the other's answer, and writes their answers as
 * the set's scores, so that the raters of a calibration are models rather than
 * people. It measures, for each criterion, the raters' agreement with each other
 * and how often both agree with the plan, which tells whether the question is
 * clear. Every call is recorded as a calibration call with its cost.
 */
export async function scoreByReferences(db: Db, run: ReferenceRun, at: Date): Promise<ReferenceReport> {
  const [first, second] = run.references;
  if (first.providerId === second.providerId) throw new Error("the two raters must come from different providers");
  const routes = await Promise.all(run.references.map((r) => openRoute(db, r, run.aiKeysSecret, at, run.connect)));
  const byKey = new Map(run.criteria.map((c) => [criterionKey(c), c]));
  const jobs = run.set.flatMap((t, i) =>
    Object.keys(t.intended ?? {}).map((key) => {
      const criterion = byKey.get(key);
      if (!criterion) throw new Error(`text ${t.id} is planned for ${key}, which is not among the criteria`);
      return { i, key, criterion };
    }),
  );
  if (jobs.length === 0) throw new Error("no text of the set is planned for a criterion");

  const scores = run.set.map((t) => ({ ...t.scores }) as Record<string, readonly [boolean, boolean]>);
  const failed: { id: string; key: string; reason: string }[] = [];
  await pool(jobs.length, run.concurrency ?? 4, async (j) => {
    const { i, key, criterion } = jobs[j]!;
    const t = run.set[i]!;
    const [a, b] = await Promise.all(routes.map((r) => r.label(t.task, criterion, t.text)));
    if (a && b && "met" in a && "met" in b) scores[i]![key] = [a.met, b.met];
    else failed.push({ id: t.id, key, reason: [a, b].map((r) => (r && "reason" in r ? r.reason : "ok")).join(", ") });
  });
  await Promise.all(routes.map((r) => r.record()));

  const set = run.set.map((t, i) => ({ ...t, scores: scores[i]!, raters: [first.providerId, second.providerId] as const }));
  const criteria = [...new Set(jobs.map((j) => j.key))].map((key): CriterionScoring => {
    const scored = set.filter((t) => t.scores[key] && t.intended?.[key] !== undefined);
    const pairs = scored.map((t) => t.scores[key]!);
    const offPlan = scored.filter((t) => t.scores[key]!.some((x) => x !== t.intended![key])).map((t) => t.id);
    const planned = scored.length ? 1 - offPlan.length / scored.length : 0;
    return {
      key,
      texts: scored.length,
      kappa: scored.length
        ? cohensKappa(
            pairs.map((p) => p[0]),
            pairs.map((p) => p[1]),
          )
        : 0,
      planned,
      unclear: planned < MIN_PLAN_AGREEMENT,
      offPlan,
    };
  });
  return {
    set,
    criteria,
    failed,
    usage: [routes[0]!.usage, routes[1]!.usage],
    priced: routes.every((r) => r.priced),
  };
}

/** renderReferenceReport writes the scoring in Markdown, naming texts by id only. */
export function renderReferenceReport(r: ReferenceReport, raters: readonly [string, string]): string {
  const lines = [
    "# Scores by reference models",
    "",
    `Raters: ${raters[0]} and ${raters[1]}.`,
    "",
    "| Criterion | Texts | Raters κ | Both as planned | Clear |",
    "| :--- | ---: | ---: | ---: | :--- |",
    ...r.criteria.map(
      (c) =>
        `| \`${c.key}\` | ${c.texts} | ${c.kappa.toFixed(3)} | ${(c.planned * 100).toFixed(1)}% | ${c.unclear ? "no, rewrite it" : "yes"} |`,
    ),
    "",
    `Tokens: ${r.usage.map((u) => `${u.input} in, ${u.output} out`).join("; ")}.`,
    r.priced ? `Cost: $${(r.usage[0].cost + r.usage[1].cost).toFixed(4)}.` : "Cost: unknown, since a model has no price in the console.",
  ];
  for (const c of r.criteria) if (c.offPlan.length) lines.push("", `Off plan on \`${c.key}\`: ${c.offPlan.join(", ")}`);
  if (r.failed.length) lines.push("", `Not scored: ${r.failed.map((f) => `${f.id} on ${f.key} (${f.reason})`).join(", ")}`);
  return `${lines.join("\n")}\n`;
}
