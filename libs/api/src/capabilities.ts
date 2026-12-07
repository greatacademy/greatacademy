import { Code, ConnectError } from "@connectrpc/connect";
import {
  addressVerified,
  type ConsentRow,
  type ConsentScope,
  calibratedItems,
  calibrationPassed,
  currentConsents,
  type Db,
  type LearnerAge,
  learnerAge,
  marketLaunchOf,
  notices,
  prices,
  providers,
  type RoutePosition,
  type RouteUse,
  routeCalibrated,
  routes,
  studiedMs,
  type VendorCheckRow,
  vendorChecks,
} from "@ga/db";
import { HEARD_JUDGES, spokenCriterion } from "@ga/judge";
import { providerSpend, withinBudget } from "./costs.ts";
import { AI_SCOPES, ASSENT_SCOPES, marketOf, minorsCanUse, NOTICE_VERSION } from "./markets.ts";
import { checkTimeZone } from "./summary.ts";

/** CHECK_VALID_MS is how long a register check counts (starting value). */
export const CHECK_VALID_MS = 365 * 24 * 3600_000;

/** Access says what stands between a learner and study, and which scopes are in force. */
export interface Access {
  readonly status: "ok" | "needs-age" | "market-closed" | "needs-guardian" | "needs-verification";
  readonly scopes: readonly ConsentScope[];
  readonly age: LearnerAge;
}

/** marketOpenToMinors tells whether a market's rule allows minors and an administrator has opened it. */
export async function marketOpenToMinors(db: Db, country: string | null): Promise<boolean> {
  if (!country || !minorsCanUse(marketOf(country))) return false;
  return (await marketLaunchOf(db, country))?.minorsOpen ?? false;
}

/** scopesInForce turns current consents into scopes; a child's scope that asks for assent waits for it. */
function scopesInForce(band: string, consents: readonly ConsentRow[]): ConsentScope[] {
  const scopes = new Set<ConsentScope>();
  for (const c of consents) if (band !== "child" || !ASSENT_SCOPES.includes(c.scope) || c.assentAt) scopes.add(c.scope);
  return [...scopes];
}

/**
 * accessOf decides what a learner may do at a time: everything below denies by default. An account that could study
 * waits for its email address to be verified last, so that the rules of age speak first; a child's account, which a
 * guardian makes, has no address and counts as verified.
 */
export async function accessOf(db: Db, learnerId: string, at: number): Promise<Access> {
  const access = await accessByAge(db, learnerId, at);
  if (access.status !== "ok" || (await addressVerified(db, learnerId))) return access;
  return { status: "needs-verification", scopes: [], age: access.age };
}

/** accessByAge is accessOf before the address: what the age question and consents allow. */
async function accessByAge(db: Db, learnerId: string, at: number): Promise<Access> {
  const age = await learnerAge(db, learnerId);
  const consents = await currentConsents(db, learnerId, new Date(at));
  const given = scopesInForce(age.band ?? "", consents);
  if (!age.band) return { status: "needs-age", scopes: [], age };
  if (age.band === "adult") return { status: "ok", scopes: ["basic", ...given.filter((s) => s !== "basic")], age };
  if (!(await marketOpenToMinors(db, age.country))) return { status: "market-closed", scopes: [], age };
  if (age.band === "teen") return { status: "ok", scopes: ["basic", ...given.filter((s) => s !== "basic")], age };
  return given.includes("basic") ? { status: "ok", scopes: given, age } : { status: "needs-guardian", scopes: [], age };
}

/** requireStudy refuses a learner who may not study now. */
export async function requireStudy(db: Db, learnerId: string, at: number): Promise<Access> {
  const access = await accessOf(db, learnerId, at);
  if (access.status !== "ok") throw new ConnectError(`study is not available: ${access.status}`, Code.PermissionDenied);
  return access;
}

/** checkValid tells whether a register entry has every condition met and is recent enough. */
export function checkValid(c: VendorCheckRow, at: number): boolean {
  return (
    c.servesMarket &&
    c.minorsAllowed &&
    c.noTraining &&
    c.shortRetention &&
    c.processingAgreement &&
    c.transferMechanism &&
    at - c.checkedAt.getTime() < CHECK_VALID_MS
  );
}

/** currentNotice is the newest notice version with the vendors it names. */
export async function currentNotice(db: Db): Promise<{ version: string; vendors: readonly string[] }> {
  const [newest] = await notices(db);
  return newest ?? { version: NOTICE_VERSION, vendors: [] };
}

/** useForScope is the use of route a scope needs: writing is judged, speech is first turned into text, and a conversation is answered. */
const useForScope = (scope: ConsentScope): RouteUse =>
  scope === "speech" ? "stt" : scope === "conversation" ? "conversation" : "judgment";

/** scopeOffered tells whether a market can offer a scope now: its rule allows it, and the current notice names a vendor with a live route of the use the scope needs and a valid check there. */
export async function scopeOffered(db: Db, country: string, scope: ConsentScope, at: number): Promise<boolean> {
  if (scope === "basic") return true;
  if (!AI_SCOPES.includes(scope) || marketOf(country)?.status !== "open") return false;
  const [notice, list, checks, all] = await Promise.all([currentNotice(db), providers(db), vendorChecks(db), routes(db)]);
  return list.some(
    (p) =>
      p.enabled &&
      notice.vendors.includes(p.id) &&
      all.some((r) => r.providerId === p.id && r.live && r.use === useForScope(scope)) &&
      checks.some((c) => c.providerId === p.id && c.country === country && checkValid(c, at)),
  );
}

/** QualifiedRoute is a route allowed to receive a learner's data, with the price of its model. */
export interface QualifiedRoute {
  readonly position: RoutePosition;
  readonly providerId: string;
  readonly model: string;
  readonly promptVersion: string;
  /** voice is the voice a text-to-speech route speaks in; empty for other uses. */
  readonly voice: string;
  readonly price: { readonly inputPerMillion: number; readonly outputPerMillion: number };
}

/**
 * qualifyingRoute finds the route that may judge a learner's work, or answer
 * them in a conversation, by the use the scope needs, its target (the
 * criterion's judge, or the conversation's tutor) and the item it serves (the
 * criterion key, or the conversation's id), which must have passed a
 * calibration on that route, and for a judge of HEARD_JUDGES the spoken one too: the live primary, or else the calibrated backup. For a minor all five conditions of
 * docs/admin.md §6 must hold, and with none it returns undefined and judgment waits.
 * avoid passes over a position, so that a judgment the primary keeps failing moves to the backup.
 * Its model must have a price, and no budget its vendor has may be spent;
 * a text already taken is finished whatever the budget, with budget false.
 */
export function qualifyingRoute(
  db: Db,
  target: string,
  item: string,
  learnerId: string,
  scope: ConsentScope,
  at: number,
  avoid?: RoutePosition,
  budget = true,
): Promise<QualifiedRoute | undefined> {
  return routeOf(db, useForScope(scope), target, item, learnerId, scope, at, avoid, budget);
}

/**
 * conversationJudgmentRoute finds the route of use judgment that may judge the transcript of a learner's conversation on
 * a criterion, by its judge and key, under the conversation scope the learner talked under and the same conditions as qualifyingRoute.
 */
export function conversationJudgmentRoute(
  db: Db,
  judge: string,
  criterion: string,
  learnerId: string,
  at: number,
  avoid?: RoutePosition,
): Promise<QualifiedRoute | undefined> {
  return routeOf(db, "judgment", judge, criterion, learnerId, "conversation", at, avoid, false);
}

/** SpeechUse is a use of route for speech: transcription, the assessment of pronunciation as well, or speaking a text. */
export type SpeechUse = "stt" | "pronunciation" | "tts";

/**
 * speechRoute finds the route that may hear a learner speak a language, under
 * the speech scope and the same conditions as qualifyingRoute: a route for the
 * language itself ("en-GB"), or else one for its base language ("en"). With
 * verbatim, the route must also have passed the test of hearing errors as they
 * were said (criterion stt-verbatim:<language>), which answering aloud needs; a
 * primary that has not is passed over for a backup that has.
 */
export async function speechRoute(
  db: Db,
  use: SpeechUse,
  language: string,
  learnerId: string,
  at: number,
  verbatim = false,
): Promise<QualifiedRoute | undefined> {
  const base = language.split("-")[0]!;
  const keeps = (r: QualifiedRoute, target: string) =>
    calibrationPassed(db, { criterion: `stt-verbatim:${target}`, providerId: r.providerId, model: r.model, promptVersion: "" });
  const of = async (target: string) => {
    const first = await routeOf(db, use, target, undefined, learnerId, "speech", at);
    if (!first || !verbatim || (await keeps(first, target))) return first;
    const second = await routeOf(db, use, target, undefined, learnerId, "speech", at, first.position);
    return second && (await keeps(second, target)) ? second : undefined;
  };
  return (await of(language)) ?? (base !== language ? await of(base) : undefined);
}

/** routeOf finds a qualifying route of a use and target; with an item, the route must have passed that item's calibration. */
async function routeOf(
  db: Db,
  use: RouteUse,
  target: string,
  item: string | undefined,
  learnerId: string,
  scope: ConsentScope,
  at: number,
  avoid?: RoutePosition,
  budget = true,
): Promise<QualifiedRoute | undefined> {
  const age = await learnerAge(db, learnerId);
  const minor = age.band !== "adult";
  const consents = (await currentConsents(db, learnerId, new Date(at))).filter(
    (c) => c.scope === scope && (age.band !== "child" || !ASSENT_SCOPES.includes(scope) || c.assentAt),
  );
  if (minor && (consents.length === 0 || !(await marketOpenToMinors(db, age.country)))) return undefined;
  if (minor && marketOf(age.country ?? "")?.status !== "open") return undefined;
  const [list, checks, versions, all, priced, spend] = await Promise.all([
    providers(db),
    vendorChecks(db),
    notices(db),
    routes(db),
    prices(db),
    budget ? providerSpend(db, at) : undefined,
  ]);
  const candidates = all
    .filter((r) => r.use === use && r.target === target && r.position !== avoid)
    .sort((a, b) => a.position.localeCompare(b.position))
    .reverse();
  for (const r of candidates) {
    const vendor = list.find((p) => p.id === r.providerId && p.enabled);
    const price = priced.find((x) => x.providerId === r.providerId && x.model === r.model);
    if (!vendor || !price) continue;
    if (spend && !withinBudget(vendor, spend.get(vendor.id))) continue;
    const calibrated = item === undefined ? await routeCalibrated(db, r) : (await calibratedItems(db, r)).has(item);
    if (!calibrated || (r.position === "primary" && !r.live)) continue;
    // A judge whose texts are heard serves only once what was heard is judged as what was written.
    if (use === "judgment" && HEARD_JUDGES.has(target) && !(await calibrationPassed(db, { criterion: spokenCriterion(target), ...r })))
      continue;
    if (minor) {
      const registered = checks.some((c) => c.providerId === r.providerId && c.country === age.country && checkValid(c, at));
      const named = consents.some((c) => versions.find((v) => v.version === c.noticeVersion)?.vendors.includes(r.providerId));
      if (!registered || !named) continue;
    }
    return {
      position: r.position,
      providerId: r.providerId,
      model: r.model,
      promptVersion: r.promptVersion,
      voice: r.voice,
      price: { inputPerMillion: price.inputPerMillion, outputPerMillion: price.outputPerMillion },
    };
  }
  return undefined;
}

/** startOfDay is when the local day of a time began, in a time zone. */
export function startOfDay(now: number, timeZone: string): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: checkTimeZone(timeZone),
    hourCycle: "h23",
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
  }).formatToParts(new Date(now));
  const part = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  return now - (part("hour") * 3600 + part("minute") * 60 + part("second")) * 1000 - (now % 1000);
}

/** studiedToday is how long a learner has studied since the local day began, in milliseconds. */
export function studiedToday(db: Db, learnerId: string, now: number, timeZone: string): Promise<number> {
  return studiedMs(db, learnerId, new Date(startOfDay(now, timeZone)));
}
