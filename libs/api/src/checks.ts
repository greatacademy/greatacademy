import {
  type CalibrationAgreement,
  type CheckRow,
  checkedSince,
  type Db,
  type ProviderRow,
  passingAgreements,
  type TallyRow,
  talliesSince,
} from "@ga/db";

import type { Alarm } from "./costs.ts";

/** CHECK_SHARE is the share of finished judgments sampled for a person to check (*starting*). */
export const CHECK_SHARE = 0.05;

/** DRIFT_WINDOW_MS is how far back the checks of a route are counted (*starting*). */
export const DRIFT_WINDOW_MS = 90 * 24 * 3600_000;

/** MIN_DRIFT_CHECKS is how many checks a route needs before its drift is judged (*starting*). */
export const MIN_DRIFT_CHECKS = 30;

/** DRIFT_MARGIN is how far a route's agreement with people may fall below its calibration's before it drifts (*starting*). */
export const DRIFT_MARGIN = 0.1;

/** CHECK_READ_ACTION and CHECK_SAVE_ACTION are what the change log records when a person reads or checks a sample. */
export const CHECK_READ_ACTION = "check.read";
/** CHECK_SAVE_ACTION is what the change log records when a person gives a verdict on a sample. */
export const CHECK_SAVE_ACTION = "check.save";

/**
 * sampled tells, from a judgment's id alone, whether it is one of the share
 * sampled for checking, so the choice is fixed, needs no randomness and
 * cannot be steered by what the learner wrote.
 */
export function sampled(id: string, share: number): boolean {
  let h = 0x811c9dc5;
  for (let i = 0; i < id.length; i++) {
    h ^= id.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h / 2 ** 32 < share;
}

/** cohenKappa is the agreement of two raters' yes-or-no labels beyond chance; two raters who agree on one label throughout get 1. */
export function cohenKappa(a: readonly boolean[], b: readonly boolean[]): number {
  const n = a.length;
  if (n === 0) return 0;
  let agree = 0;
  let yesA = 0;
  let yesB = 0;
  for (let i = 0; i < n; i++) {
    if (a[i] === b[i]) agree++;
    if (a[i]) yesA++;
    if (b[i]) yesB++;
  }
  const po = agree / n;
  const pe = (yesA / n) * (yesB / n) + (1 - yesA / n) * (1 - yesB / n);
  return pe === 1 ? (po === 1 ? 1 : 0) : (po - pe) / (1 - pe);
}

/** RouteDrift is how a route's live verdicts compare with people's. */
export interface RouteDrift {
  readonly criterion: string;
  readonly providerId: string;
  readonly model: string;
  readonly promptVersion: string;
  readonly checks: number;
  /** agreement is the share of checks where the route and the person agreed. */
  readonly agreement: number;
  /** kappa is the agreement of the route and the people beyond chance, shown beside it. */
  readonly kappa: number;
  /** calibrationAgreement is the route's agreement in its newest passing calibration, if it has one. */
  readonly calibrationAgreement: number | undefined;
  /** drifting is true when there are enough checks and the agreement fell more than DRIFT_MARGIN below the calibration's. */
  readonly drifting: boolean;
}

const pct = (x: number) => `${Math.round(x * 100)}%`;

const routeOf = (r: { criterion: string; providerId: string; model: string; promptVersion: string }) =>
  `${r.criterion}|${r.providerId}|${r.model}|${r.promptVersion}`;

/** routeDrift groups checked samples by route and compares each route's agreement with people against its calibration. */
export function routeDrift(checked: readonly CheckRow[], calibrations: readonly CalibrationAgreement[]): RouteDrift[] {
  const groups = new Map<string, CheckRow[]>();
  for (const c of checked) {
    if (c.personMet === null) continue;
    const key = routeOf(c);
    groups.set(key, [...(groups.get(key) ?? []), c]);
  }
  const calibrated = new Map(calibrations.map((k) => [routeOf(k), k.measured]));
  return [...groups.values()]
    .map((rows) => {
      const first = rows[0]!;
      const route = rows.map((r) => r.met);
      const people = rows.map((r) => r.personMet!);
      const agreement = rows.filter((r) => r.met === r.personMet).length / rows.length;
      const calibrationAgreement = calibrated.get(routeOf(first));
      return {
        criterion: first.criterion,
        providerId: first.providerId,
        model: first.model,
        promptVersion: first.promptVersion,
        checks: rows.length,
        agreement,
        kappa: cohenKappa(route, people),
        calibrationAgreement,
        drifting: rows.length >= MIN_DRIFT_CHECKS && calibrationAgreement !== undefined && agreement < calibrationAgreement - DRIFT_MARGIN,
      };
    })
    .sort((x, y) => Number(y.drifting) - Number(x.drifting) || x.criterion.localeCompare(y.criterion) || x.model.localeCompare(y.model));
}

/** driftOf reads the drift of every route checked within DRIFT_WINDOW_MS of a time. */
export async function driftOf(db: Db, at: number): Promise<RouteDrift[]> {
  return routeDrift(await checkedSince(db, new Date(at - DRIFT_WINDOW_MS)), await passingAgreements(db));
}

/** driftAlarms warn, once a month per route, of the routes whose live verdicts drifted from people's. */
export async function driftAlarms(db: Db, list: readonly ProviderRow[], at: number): Promise<Alarm[]> {
  const month = new Date(at).toISOString().slice(0, 7);
  const name = new Map(list.map((p) => [p.id, p.name]));
  return (await driftOf(db, at))
    .filter((d) => d.drifting)
    .map((d) => ({
      target: `${name.get(d.providerId) ?? d.providerId}/${d.model}/${d.criterion}`,
      detail: `drift ${month}`,
      text:
        `On ${d.criterion}, ${d.model} with prompt ${d.promptVersion} agrees with people on ${pct(d.agreement)} of ${d.checks} checks, ` +
        `below the ${pct(d.calibrationAgreement!)} of its calibration. Calibrate it again, or move its judge to another model.`,
      textZh:
        `在 ${d.criterion} 上，${d.model}（提示词版本 ${d.promptVersion}）在 ${d.checks} 次核对中与人工评分一致 ${pct(d.agreement)}，` +
        `低于校准时的 ${pct(d.calibrationAgreement!)}。请重新校准，或把它的评分者换到别的模型。`,
    }));
}

/** CROSS_SHARE is the share of live judgments judged again by the judge's other route, to compare the two (*starting*). */
export const CROSS_SHARE = 0.2;

/** SPLIT_WINDOW_DAYS is how far back a route's second opinions are counted (*starting*). */
export const SPLIT_WINDOW_DAYS = 30;

/** MIN_CROSSED is how many texts judged again a route needs before its split is judged (*starting*). */
export const MIN_CROSSED = 30;

/** MAX_SPLIT is the share of texts judged again on which a route may differ from the other route (*starting*). */
export const MAX_SPLIT = 0.15;

/** SHIFT_RECENT_DAYS and SHIFT_BEFORE_DAYS are the recent days whose share met is compared with the days before them (*starting*). */
export const SHIFT_RECENT_DAYS = 7;
/** SHIFT_BEFORE_DAYS is how many days before the recent ones the share met is compared with (*starting*). */
export const SHIFT_BEFORE_DAYS = 28;

/** MIN_SHIFT_TEXTS is how many texts each period needs before a shift is judged (*starting*). */
export const MIN_SHIFT_TEXTS = 30;

/** MAX_MET_SHIFT is how far a route's share met may move between the two periods (*starting*). */
export const MAX_MET_SHIFT = 0.2;

/** RouteWatch is what a route's tally shows of one criterion: its splits with the other route and the move of its share met. */
export interface RouteWatch {
  readonly criterion: string;
  readonly providerId: string;
  readonly model: string;
  readonly promptVersion: string;
  readonly crossed: number;
  readonly split: number;
  /** splitting is true when enough texts were judged again and the routes differed on more than MAX_SPLIT of them. */
  readonly splitting: boolean;
  /** recent and before are the texts judged and the share met in each period, before undefined without texts. */
  readonly recent: { readonly judged: number; readonly met: number };
  readonly before: { readonly judged: number; readonly met: number };
  /** shifting is true when both periods have enough texts and the share met moved more than MAX_MET_SHIFT. */
  readonly shifting: boolean;
}

const dayOf = (at: number, back: number) => new Date(at - back * 24 * 3600_000).toISOString().slice(0, 10);

/** utcDay is the UTC day of a time, as a tally names it. */
export function utcDay(at: number): string {
  return dayOf(at, 0);
}

/**
 * routeWatch reads the tallies of each route and criterion: the second opinions of the last SPLIT_WINDOW_DAYS, and the
 * share met over the last SHIFT_RECENT_DAYS against the SHIFT_BEFORE_DAYS before them, today counting as recent.
 */
export function routeWatch(tallies: readonly TallyRow[], at: number): RouteWatch[] {
  const splitFrom = dayOf(at, SPLIT_WINDOW_DAYS - 1);
  const recentFrom = dayOf(at, SHIFT_RECENT_DAYS - 1);
  const beforeFrom = dayOf(at, SHIFT_RECENT_DAYS + SHIFT_BEFORE_DAYS - 1);
  const groups = new Map<string, TallyRow[]>();
  for (const t of tallies) groups.set(routeOf(t), [...(groups.get(routeOf(t)) ?? []), t]);
  return [...groups.values()].map((rows) => {
    const sum = (from: string, to: string | undefined) => {
      const kept = rows.filter((r) => r.day >= from && (to === undefined || r.day < to));
      return {
        judged: kept.reduce((n, r) => n + r.judged, 0),
        met: kept.reduce((n, r) => n + r.met, 0),
        crossed: kept.reduce((n, r) => n + r.crossed, 0),
        split: kept.reduce((n, r) => n + r.split, 0),
      };
    };
    const window = sum(splitFrom, undefined);
    const recent = sum(recentFrom, undefined);
    const before = sum(beforeFrom, recentFrom);
    const first = rows[0]!;
    return {
      criterion: first.criterion,
      providerId: first.providerId,
      model: first.model,
      promptVersion: first.promptVersion,
      crossed: window.crossed,
      split: window.split,
      splitting: window.crossed >= MIN_CROSSED && window.split / window.crossed > MAX_SPLIT,
      recent: { judged: recent.judged, met: recent.met },
      before: { judged: before.judged, met: before.met },
      shifting:
        recent.judged >= MIN_SHIFT_TEXTS &&
        before.judged >= MIN_SHIFT_TEXTS &&
        Math.abs(recent.met / recent.judged - before.met / before.judged) > MAX_MET_SHIFT,
    };
  });
}

/** watchAlarms warn, once a month per route and criterion, of routes that split from the judge's other route or whose share met shifted. */
export async function watchAlarms(db: Db, list: readonly ProviderRow[], at: number): Promise<Alarm[]> {
  const month = new Date(at).toISOString().slice(0, 7);
  const name = new Map(list.map((p) => [p.id, p.name]));
  const from = dayOf(at, Math.max(SPLIT_WINDOW_DAYS, SHIFT_RECENT_DAYS + SHIFT_BEFORE_DAYS) - 1);
  const out: Alarm[] = [];
  for (const w of routeWatch(await talliesSince(db, from), at)) {
    const target = `${name.get(w.providerId) ?? w.providerId}/${w.model}/${w.criterion}`;
    if (w.splitting)
      out.push({
        target,
        detail: `split ${month}`,
        text:
          `On ${w.criterion}, ${w.model} with prompt ${w.promptVersion} differed from the judge's other route on ${w.split} of ${w.crossed} texts ` +
          `judged again in ${SPLIT_WINDOW_DAYS} days. Calibrate both routes again.`,
        textZh:
          `在 ${w.criterion} 上，${w.model}（提示词版本 ${w.promptVersion}）在 ${SPLIT_WINDOW_DAYS} 天内被再判一次的 ${w.crossed} 篇文本中，` +
          `有 ${w.split} 篇与同一评分者的另一条路由判定不同。请重新校准这两条路由。`,
      });
    if (w.shifting)
      out.push({
        target,
        detail: `shift ${month}`,
        text:
          `On ${w.criterion}, ${w.model} with prompt ${w.promptVersion} found it met in ${pct(w.recent.met / w.recent.judged)} of ${w.recent.judged} texts ` +
          `in the last ${SHIFT_RECENT_DAYS} days, against ${pct(w.before.met / w.before.judged)} of ${w.before.judged} in the ${SHIFT_BEFORE_DAYS} days before. ` +
          "Check whether the learners or the route changed.",
        textZh:
          `在 ${w.criterion} 上，${w.model}（提示词版本 ${w.promptVersion}）最近 ${SHIFT_RECENT_DAYS} 天的 ${w.recent.judged} 篇文本中判定满足的占 ${pct(w.recent.met / w.recent.judged)}，` +
          `之前 ${SHIFT_BEFORE_DAYS} 天的 ${w.before.judged} 篇中占 ${pct(w.before.met / w.before.judged)}。请查明是学习者还是路由发生了变化。`,
      });
  }
  return out;
}
