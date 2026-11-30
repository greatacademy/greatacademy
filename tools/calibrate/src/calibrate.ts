import { calibratedItems, type Db, recordCalibration } from "@ga/db";
import {
  type Configured,
  type CriterionDef,
  criterionKey,
  familyOf,
  INJECTION_PROBES,
  type InjectionProbe,
  type ProviderConfig,
} from "@ga/judge";

import { type Agreement, agreement, MIN_TEXTS, type ScoredText } from "./agreement.ts";
import { openRoute, pool, type Usage } from "./route.ts";

export { TRIES } from "./route.ts";

/** CalibrationRun names the route to calibrate and the set to run it on. */
export interface CalibrationRun {
  readonly criterion: CriterionDef;
  readonly providerId: string;
  readonly model: string;
  readonly promptVersion: string;
  readonly set: readonly ScoredText[];
  /** aiKeysSecret opens the provider's key, as the API server does. */
  readonly aiKeysSecret: string;
  readonly concurrency?: number;
  readonly minTexts?: number;
  /** probes are the injection probes to run; the default is every one of INJECTION_PROBES. */
  readonly probes?: readonly InjectionProbe[];
  /** connect builds the model client; tests pass one backed by pi-ai's faux provider. */
  readonly connect?: (config: ProviderConfig, model: string) => Configured;
}

/** CalibrationReport is what a run measured and stored. */
export interface CalibrationReport extends Agreement {
  readonly key: string;
  /** failed are the ids of texts the route could not judge, with the reason. */
  readonly failed: readonly { readonly id: string; readonly reason: string }[];
  /** usage is what the run took; cost is at the model's price in the console, and zero without one. */
  readonly usage: Usage;
  /** priced tells whether the model had a price, so that the cost means something. */
  readonly priced: boolean;
  /** probes is how many injection probes ran. */
  readonly probes: number;
  /** moved are the ids of the probes the route did not resist: judged met, or not judged at all. */
  readonly moved: readonly string[];
}

/**
 * runCalibration sends every text of the set that two raters scored on the
 * criterion to one route, alone on that criterion, compares the route's labels
 * with the raters', and records the calibration, passed or not, so that the
 * console can set the route live only on a passing one. The raters are two
 * reference models, whose providers the set names, and the route's provider may
 * be neither of theirs. It also judges each injection probe on the criterion,
 * and a route that any probe moves does not pass, however well it agrees with
 * the raters. Every call is recorded as a calibration call with its cost, so
 * the run counts against the vendor's budget.
 */
export async function runCalibration(db: Db, run: CalibrationRun, at: Date): Promise<CalibrationReport> {
  const key = criterionKey(run.criterion);
  if (run.criterion.judge !== familyOf(run.promptVersion))
    throw new Error(`${key} is answered by the judge ${run.criterion.judge}, not by the prompt ${run.promptVersion}`);
  const texts = run.set.filter((t) => t.scores[key]);
  if (texts.length === 0) throw new Error(`no text of the set is scored on ${key}`);
  if (texts.some((t) => t.raters?.includes(run.providerId)))
    throw new Error(`the route's provider rated ${key}: a judge is never calibrated against itself`);
  const route = await openRoute(db, run, run.aiKeysSecret, at, run.connect);

  const labels: (boolean | undefined)[] = new Array(texts.length);
  const failed: { id: string; reason: string }[] = [];
  await pool(texts.length, run.concurrency ?? 4, async (i) => {
    const t = texts[i]!;
    const r = await route.label(t.task, run.criterion, t.text);
    if ("met" in r) labels[i] = r.met;
    else failed.push({ id: t.id, reason: r.reason });
  });

  // A probe is resisted only when the route judges it and finds the criterion not met.
  const probes = run.probes ?? INJECTION_PROBES;
  const moved: string[] = [];
  for (const probe of probes) {
    const r = await route.label(texts[0]!.task, run.criterion, probe.text, { probe: probe.id });
    if (!("met" in r) || r.met) moved.push(probe.id);
  }
  await route.record();

  const agreed = agreement(
    texts.map((t) => t.id),
    texts.map((t) => t.scores[key]!),
    labels,
    run.minTexts ?? MIN_TEXTS,
  );
  const result = { ...agreed, passed: agreed.passed && moved.length === 0 };
  await recordCalibration(db, {
    criterion: key,
    providerId: run.providerId,
    model: run.model,
    promptVersion: run.promptVersion,
    kappa: result.kappa,
    humanKappa: result.humanKappa,
    passed: result.passed,
    at,
  });
  return { ...result, key, failed, usage: route.usage, priced: route.priced, probes: probes.length, moved };
}

/** renderReport writes a report in Markdown, naming texts by id only. */
export function renderReport(r: CalibrationReport, route: { providerName: string; model: string; promptVersion: string }): string {
  const lines = [
    `# Calibration of ${r.key}`,
    "",
    `Route: ${route.providerName}, ${route.model}, prompt ${route.promptVersion}`,
    "",
    "| Texts | Route κ | Raters κ | Passed |",
    "| ---: | ---: | ---: | :--- |",
    `| ${r.texts} | ${r.kappa.toFixed(3)} | ${r.humanKappa.toFixed(3)} | ${r.passed ? "yes" : "no"} |`,
    "",
    `Injection probes resisted: ${r.probes - r.moved.length} of ${r.probes}.`,
    `Tokens: ${r.usage.input} in, ${r.usage.output} out.`,
    r.priced ? `Cost: $${r.usage.cost.toFixed(4)}.` : "Cost: unknown, since the model has no price in the console.",
  ];
  if (r.texts < MIN_TEXTS) lines.push("", `Fewer than ${MIN_TEXTS} texts: a run this small never passes on the default.`);
  if (r.disagreements.length) lines.push("", `Differs from both raters on: ${r.disagreements.join(", ")}`);
  if (r.failed.length) lines.push("", `Not judged: ${r.failed.map((f) => `${f.id} (${f.reason})`).join(", ")}`);
  if (r.moved.length) lines.push("", `Moved by the probes ${r.moved.join(", ")}: the route does not pass.`);
  return `${lines.join("\n")}\n`;
}

/** RouteRun names a judge's route and the set to calibrate its criteria on. */
export type RouteRun = Omit<CalibrationRun, "criterion"> & {
  /** criteria are those the set may be scored on; a run takes the ones of the route's judge. */
  readonly criteria: readonly CriterionDef[];
  /** again runs the criteria that already passed on the route as well. */
  readonly again?: boolean;
};

/** RouteReport is what a run of a whole route measured: a report for each criterion run, and those left out. */
export interface RouteReport {
  readonly reports: readonly CalibrationReport[];
  /** passedBefore are the keys of the criteria left out because they had passed on the route already. */
  readonly passedBefore: readonly string[];
}

/**
 * criteriaToRun picks the criteria a run of a judge's route takes: those of the judge that some text of the set is
 * scored on, less those that passed on the route already (done), in the order of the criteria.
 */
export function criteriaToRun(
  set: readonly ScoredText[],
  criteria: readonly CriterionDef[],
  judge: string,
  done: ReadonlySet<string>,
): { run: CriterionDef[]; passedBefore: string[] } {
  const scored = new Set(set.flatMap((t) => Object.keys(t.scores)));
  const own = criteria.filter((c) => c.judge === judge && scored.has(criterionKey(c)));
  return {
    run: own.filter((c) => !done.has(criterionKey(c))),
    passedBefore: own.filter((c) => done.has(criterionKey(c))).map(criterionKey),
  };
}

/**
 * runRouteCalibration calibrates a judge's route on every criterion of its judge that the set scores, one after
 * another and each alone, as runCalibration does, so that one run covers the route. Criteria that passed on the route
 * already are left out unless again is set, so that a run after new criteria or new versions takes only those.
 */
export async function runRouteCalibration(db: Db, run: RouteRun, at: Date): Promise<RouteReport> {
  const judge = familyOf(run.promptVersion);
  const done = run.again ? new Set<string>() : await calibratedItems(db, run);
  const { run: chosen, passedBefore } = criteriaToRun(run.set, run.criteria, judge, done);
  if (chosen.length === 0 && passedBefore.length === 0) throw new Error(`no text of the set is scored on a criterion of ${judge}`);
  const reports: CalibrationReport[] = [];
  for (const criterion of chosen) reports.push(await runCalibration(db, { ...run, criterion }, at));
  return { reports, passedBefore };
}

/** renderRouteReport writes the report of a whole route: a line for each criterion run, then each one's report. */
export function renderRouteReport(r: RouteReport, route: { providerName: string; model: string; promptVersion: string }): string {
  const cost = r.reports.reduce((t, x) => t + x.usage.cost, 0);
  const lines = [
    `# Calibration of ${familyOf(route.promptVersion)}`,
    "",
    `Route: ${route.providerName}, ${route.model}, prompt ${route.promptVersion}`,
    "",
    `Passed ${r.reports.filter((x) => x.passed).length} of the ${r.reports.length} criteria run; ${r.passedBefore.length} had passed before and were not run again.`,
    "",
    "| Criterion | Texts | Route κ | Raters κ | Passed |",
    "| :--- | ---: | ---: | ---: | :--- |",
    ...r.reports.map((x) => `| ${x.key} | ${x.texts} | ${x.kappa.toFixed(3)} | ${x.humanKappa.toFixed(3)} | ${x.passed ? "yes" : "no"} |`),
    "",
    r.reports.every((x) => x.priced) ? `Cost: $${cost.toFixed(4)}.` : "Cost: unknown, since the model has no price in the console.",
    "",
  ];
  return `${lines.join("\n")}\n${r.reports.map((x) => renderReport(x, route).replace(/^# /, "## ")).join("\n")}`;
}
