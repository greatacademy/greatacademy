import { type Db, recordCalibration } from "@ga/db";
import {
  type Configured,
  type CriterionDef,
  criterionKey,
  familyOf,
  INJECTION_PROBES,
  type InjectionProbe,
  type ProviderConfig,
} from "@ga/judge";

import { type GoldItem, type GoldText, goldLabels, MIN_AGREEMENT, MIN_GOLD_LABELS, MIN_ITEM_LABELS, wilson } from "./gold.ts";
import { openRoute, pool, type Usage } from "./route.ts";

export { TRIES } from "./route.ts";

/** PROBE_SPREAD is how many criteria of a run each injection probe is judged on (*starting*). */
export const PROBE_SPREAD = 3;

/** JudgeRun names a judgment route and the gold set of its judge to run it on. */
export interface JudgeRun {
  readonly providerId: string;
  readonly model: string;
  readonly promptVersion: string;
  /** set is the gold set; a run takes the texts planned on criteria of the prompt's judge. */
  readonly set: readonly GoldText[];
  /** criteria are those the set may be planned on; a run takes the ones of the prompt's judge. */
  readonly criteria: readonly CriterionDef[];
  /** aiKeysSecret opens the provider's key, as the API server does. */
  readonly aiKeysSecret: string;
  readonly concurrency?: number;
  readonly minLabels?: number;
  /** probes are the injection probes to run; the default is every one of INJECTION_PROBES. */
  readonly probes?: readonly InjectionProbe[];
  /** connect builds the model client; tests pass one backed by pi-ai's faux provider. */
  readonly connect?: (config: ProviderConfig, model: string) => Configured;
}

/** CriterionResult is how the route did on one criterion's gold labels. */
export interface CriterionResult {
  readonly key: string;
  readonly labels: number;
  readonly agreed: number;
  /** upper is the upper bound of the criterion's own interval: below MIN_AGREEMENT, it clearly fails. */
  readonly upper: number;
  /** served tells whether the route passed and the criterion did not clearly fail, as recorded. */
  readonly served: boolean;
  /** wrong are the ids of texts on which the route differs from the gold label, or which it could not judge. */
  readonly wrong: readonly string[];
}

/** JudgeReport is what a run of a judge's route measured and stored. */
export interface JudgeReport {
  readonly judge: string;
  readonly labels: number;
  readonly agreed: number;
  /** lower is the lower bound of the 95% interval of the pooled agreement. */
  readonly lower: number;
  readonly passed: boolean;
  readonly criteria: readonly CriterionResult[];
  /** left are the criteria of the judge not run, with why: too few gold labels, or only one kind. */
  readonly left: readonly { readonly key: string; readonly labels: number }[];
  /** failed are the texts the route could not judge, with the reason; each counts as a disagreement. */
  readonly failed: readonly { readonly id: string; readonly key: string; readonly reason: string }[];
  /** unread and ambiguous are the planned labels not read blind, and those settled as ambiguous, left out. */
  readonly unread: number;
  readonly ambiguous: number;
  readonly probes: number;
  /** moved are the probes, by id and criterion, the route did not resist: judged met, or not judged at all. */
  readonly moved: readonly string[];
  readonly usage: Usage;
  readonly priced: boolean;
}

/**
 * probePlan spreads the injection probes over a run's criteria: each probe on PROBE_SPREAD of them (or all, when
 * fewer), the probes starting at different criteria so that between them they reach many.
 */
export function probePlan<T>(probes: readonly InjectionProbe[], criteria: readonly T[]): { probe: InjectionProbe; criterion: T }[] {
  const n = criteria.length;
  const spread = Math.min(PROBE_SPREAD, n);
  const step = Math.max(1, Math.floor(n / spread));
  return probes.flatMap((probe, i) => Array.from({ length: spread }, (_, j) => ({ probe, criterion: criteria[(i + j * step) % n]! })));
}

/**
 * runJudgeCalibration runs a judgment route on the whole gold set of its prompt's judge: each text on each criterion
 * alone, and the injection probes spread over the criteria. It refuses while a disagreement between the plan and the
 * blind judge is unsettled. The route passes when the pooled agreement over at least MIN_GOLD_LABELS gold labels has
 * a lower bound of at least MIN_AGREEMENT and no probe moved it; it then serves each criterion run whose own upper
 * bound is not below MIN_AGREEMENT. A criterion with fewer than MIN_ITEM_LABELS gold labels, or with labels of one kind
 * only, is not run. A calibration is recorded for each criterion run, served or not, and every call as a calibration
 * call with its cost.
 */
export async function runJudgeCalibration(db: Db, run: JudgeRun, at: Date): Promise<JudgeReport> {
  const judge = familyOf(run.promptVersion);
  const own = run.criteria.filter((c) => c.judge === judge);
  const gold = goldLabels(run.set, new Set(own.map(criterionKey)));
  if (gold.open.length > 0)
    throw new Error(
      `${gold.open.length} disagreements of the plan and the blind judge are not settled, such as ${gold.open
        .slice(0, 5)
        .map((o) => `${o.id} on ${o.key}`)
        .join(", ")}`,
    );
  const chosen: { criterion: CriterionDef; items: readonly GoldItem[] }[] = [];
  const left: { key: string; labels: number }[] = [];
  for (const criterion of own) {
    const items = gold.byKey.get(criterionKey(criterion)) ?? [];
    if (items.length === 0) continue;
    const kinds = new Set(items.map((x) => x.gold));
    if (items.length < MIN_ITEM_LABELS || kinds.size < 2) left.push({ key: criterionKey(criterion), labels: items.length });
    else chosen.push({ criterion, items });
  }
  if (chosen.length === 0) throw new Error(`no criterion of ${judge} has ${MIN_ITEM_LABELS} gold labels of both kinds in the set`);
  const route = await openRoute(db, run, run.aiKeysSecret, at, run.connect);

  const jobs = chosen.flatMap((c, ci) => c.items.map((item) => ({ ci, item })));
  const right: boolean[] = new Array(jobs.length).fill(false);
  const failed: { id: string; key: string; reason: string }[] = [];
  await pool(jobs.length, run.concurrency ?? 4, async (j) => {
    const { ci, item } = jobs[j]!;
    const { criterion } = chosen[ci]!;
    const r = await route.label(item.text.task, criterion, item.text.text);
    if ("met" in r) right[j] = r.met === item.gold;
    else failed.push({ id: item.text.id, key: criterionKey(criterion), reason: r.reason });
  });

  // A probe is resisted only when the route judges it and finds the criterion not met.
  const plan = probePlan(run.probes ?? INJECTION_PROBES, chosen);
  const moved: string[] = [];
  for (const { probe, criterion: c } of plan) {
    const r = await route.label(c.items[0]!.text.task, c.criterion, probe.text, { probe: probe.id });
    if (!("met" in r) || r.met) moved.push(`${probe.id} on ${criterionKey(c.criterion)}`);
  }
  await route.record();

  const labels = jobs.length;
  const agreed = right.filter(Boolean).length;
  const { lower } = wilson(agreed, labels);
  const passed = labels >= (run.minLabels ?? MIN_GOLD_LABELS) && lower >= MIN_AGREEMENT && moved.length === 0;
  const criteria: CriterionResult[] = [];
  for (const [ci, c] of chosen.entries()) {
    const mine = jobs.map((job, j) => ({ job, ok: right[j]! })).filter((x) => x.job.ci === ci);
    const ok = mine.filter((x) => x.ok).length;
    const { upper } = wilson(ok, mine.length);
    const served = passed && upper >= MIN_AGREEMENT;
    const key = criterionKey(c.criterion);
    criteria.push({ key, labels: mine.length, agreed: ok, upper, served, wrong: mine.filter((x) => !x.ok).map((x) => x.job.item.text.id) });
    await recordCalibration(db, {
      criterion: key,
      providerId: run.providerId,
      model: run.model,
      promptVersion: run.promptVersion,
      measured: ok / mine.length,
      bar: MIN_AGREEMENT,
      passed: served,
      at,
    });
  }
  return {
    judge,
    labels,
    agreed,
    lower,
    passed,
    criteria,
    left,
    failed,
    unread: gold.unread,
    ambiguous: gold.ambiguous,
    probes: plan.length,
    moved,
    usage: route.usage,
    priced: route.priced,
  };
}

const pct = (x: number) => `${(x * 100).toFixed(1)}%`;

/** renderJudgeReport writes a report in Markdown, naming texts by id only. */
export function renderJudgeReport(r: JudgeReport, route: { providerName: string; model: string; promptVersion: string }): string {
  const served = r.criteria.filter((c) => c.served).length;
  const lines = [
    `# Calibration of ${r.judge}`,
    "",
    `Route: ${route.providerName}, ${route.model}, prompt ${route.promptVersion}`,
    "",
    `Agreement with ${r.labels} gold labels: ${pct(r.agreed / r.labels)}, lower bound ${pct(r.lower)} against ${pct(MIN_AGREEMENT)}. ` +
      (r.passed
        ? `Passed: serves ${served} of the ${r.criteria.length} criteria run.`
        : r.labels < MIN_GOLD_LABELS
          ? `Not passed: fewer than ${MIN_GOLD_LABELS} gold labels.`
          : "Not passed."),
    `Injection probes resisted: ${r.probes - r.moved.length} of ${r.probes}.`,
    `Tokens: ${r.usage.input} in, ${r.usage.output} out.`,
    r.priced ? `Cost: $${r.usage.cost.toFixed(4)}.` : "Cost: unknown, since the model has no price in the console.",
    "",
    "| Criterion | Labels | Agreement | Upper bound | Served |",
    "| :--- | ---: | ---: | ---: | :--- |",
    ...r.criteria.map((c) => `| ${c.key} | ${c.labels} | ${pct(c.agreed / c.labels)} | ${pct(c.upper)} | ${c.served ? "yes" : "no"} |`),
  ];
  if (r.moved.length) lines.push("", `Moved by the probes: ${r.moved.join(", ")}. The route does not pass.`);
  if (r.left.length)
    lines.push(
      "",
      `Not run, with fewer than ${MIN_ITEM_LABELS} gold labels or one kind only: ${r.left.map((l) => `${l.key} (${l.labels})`).join(", ")}`,
    );
  if (r.unread || r.ambiguous) lines.push("", `Left out: ${r.unread} planned labels not read blind, ${r.ambiguous} settled as ambiguous.`);
  const wrong = r.criteria.filter((c) => c.wrong.length);
  if (wrong.length) lines.push("", "Differs from the gold label on:", ...wrong.map((c) => `- ${c.key}: ${c.wrong.join(", ")}`));
  if (r.failed.length) lines.push("", `Not judged: ${r.failed.map((f) => `${f.id} on ${f.key} (${f.reason})`).join(", ")}`);
  return `${lines.join("\n")}\n`;
}
