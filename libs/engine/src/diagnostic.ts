// The placement diagnostic, as Math Academy's (docs/learning-engine.md §9): a pool of topics that covers every topic to
// place within a few prerequisite edges, questions chosen from it by binary search, and a balance of evidence
// on each topic rather than the first answer that reached it.

import type { EngineGraph } from "./graph.ts";
import type { Params } from "./params.ts";
import type { Planner } from "./tasks.ts";

/**
 * DiagnosticProgress is the state of a placement diagnostic. Each answer is evidence on more than the topic asked: a
 * correct answer on the topic and all of its ancestors, a wrong answer (or "I don't know") against the topic and all of
 * its descendants. A topic answered directly is what its answer says; another is known when the evidence for it
 * outweighs the evidence against it, and not known when there is evidence against it at least as strong.
 */
export interface DiagnosticProgress {
  /** candidates are the topics to place, in teaching order. */
  readonly candidates: readonly string[];
  readonly known: readonly string[];
  readonly unknown: readonly string[];
  readonly asked: readonly { readonly topic: string; readonly correct: boolean }[];
  readonly maxQuestions: number;
  /** pool are the candidates the questions are chosen from while any is unresolved (diagnosticPool); absent in diagnostics begun before it. */
  readonly pool?: readonly string[];
  /** conditional are the known topics some evidence was against: placed, they fall back to a lesson at the first failed review. */
  readonly conditional?: readonly string[];
  /** foundations are the candidates outside the course. */
  readonly foundations?: readonly string[];
  /** foundationQuestions is how many questions go to foundations at least, asked last; maxQuestions counts them. */
  readonly foundationQuestions?: number;
  /** evidence is what the learner's state showed of the course's foundations when the diagnostic began. */
  readonly evidence?: FoundationEvidence;
  /** infer is how the foundations left unresolved are inferred, and how many more questions on them may follow the others; absent in diagnostics begun before it. */
  readonly infer?: FoundationInference;
}

/**
 * FoundationInference is the rule that places the foundations a diagnostic left unresolved: at least minAnswers pieces of
 * evidence, of which at least rate are right. When the questions run out and the evidence falls short of the rule but
 * could still reach it, up to more questions on foundations follow.
 */
export interface FoundationInference {
  readonly minAnswers: number;
  readonly rate: number;
  readonly more: number;
}

/**
 * FoundationEvidence is what a learner's state shows of a course's foundations: how many are known, learned in a
 * lesson or placed, and how many had a lesson failed and are not learned.
 */
export interface FoundationEvidence {
  readonly known: number;
  readonly missed: number;
  /** missedTopics are the foundations counted in missed, so that each counts only against what comes after it; absent in diagnostics begun before it. */
  readonly missedTopics?: readonly string[];
}

/** diagnosticLength is the most questions a diagnostic asks of a pool of the given size over n topics: the pool, within the bounds, and never more than n. */
export function diagnosticLength(params: Params, n: number, pool: number): number {
  return Math.min(n, Math.max(params.diagnosticMinQuestions, Math.min(params.diagnosticMaxQuestions, pool)));
}

/** near lists the topics within reach edges of t, through prerequisites (up) or dependents (down), t excluded. */
function near(g: EngineGraph, t: string, up: boolean, reach: number): Set<string> {
  const seen = new Set<string>([t]);
  let edge = [t];
  for (let d = 0; d < reach && edge.length > 0; d++) {
    const next: string[] = [];
    for (const x of edge)
      for (const y of up ? (g.graph.topics.get(x)?.prerequisites ?? []) : (g.graph.dependents.get(x) ?? []))
        if (!seen.has(y)) {
          seen.add(y);
          next.push(y);
        }
    edge = next;
  }
  seen.delete(t);
  return seen;
}

/**
 * moduleLeaves maps each topic that is a leaf of its module, a topic no other topic of the module builds on, to the
 * other leaves of that module.
 */
export function moduleLeaves(g: EngineGraph, modules: readonly (readonly string[])[]): Map<string, readonly string[]> {
  const out = new Map<string, readonly string[]>();
  for (const m of modules) {
    const below = new Set(m.flatMap((t) => [...(g.graph.ancestors.get(t) ?? [])]));
    const leaves = m.filter((t) => !below.has(t));
    if (leaves.length < 2) continue;
    for (const l of leaves)
      out.set(
        l,
        leaves.filter((o) => o !== l),
      );
  }
  return out;
}

/**
 * diagnosticPool compresses the candidates into the topics a diagnostic asks about, as Math Academy compresses its
 * graph. A topic is covered when an answer near it can resolve it either way: a topic of the pool at most reach
 * prerequisite edges below it (or itself), whose wrong answer shows it is not known, and one at most reach edges above
 * it (or itself), whose correct answer shows it is known. A side with no candidate within reach needs nothing, except
 * above a leaf of a module, which another leaf of its module in the pool covers (finishDiagnostic credits it from
 * that one). The pool is chosen greedily, each step taking the candidate that covers the most still uncovered, the
 * earlier in teaching order on a tie.
 */
export function diagnosticPool(
  g: EngineGraph,
  candidates: readonly string[],
  reach: number,
  modules: readonly (readonly string[])[] = [],
): string[] {
  const cand = new Set(candidates);
  const leaves = moduleLeaves(g, modules);
  // covers maps a candidate to the needs it meets: `${t}<` is t's need of a question below, `${t}>` of one above.
  const needs = new Set<string>();
  const covers = new Map<string, string[]>(candidates.map((t) => [t, []]));
  for (const t of candidates) {
    const below = [...near(g, t, true, reach)].filter((x) => cand.has(x));
    const above = [...near(g, t, false, reach)].filter((x) => cand.has(x));
    if (below.length > 0) {
      needs.add(`${t}<`);
      for (const x of [t, ...below]) covers.get(x)!.push(`${t}<`);
    }
    const siblings = (leaves.get(t) ?? []).filter((x) => cand.has(x));
    const tops = above.length > 0 ? above : siblings;
    if (tops.length > 0) {
      needs.add(`${t}>`);
      for (const x of [t, ...tops]) covers.get(x)!.push(`${t}>`);
    }
  }
  const pool: string[] = [];
  const chosen = new Set<string>();
  while (needs.size > 0) {
    let best: string | undefined;
    let bestGain = 0;
    for (const t of candidates) {
      if (chosen.has(t)) continue;
      let gain = 0;
      for (const n of covers.get(t)!) if (needs.has(n)) gain++;
      if (gain > bestGain) {
        best = t;
        bestGain = gain;
      }
    }
    if (!best) break;
    chosen.add(best);
    pool.push(best);
    for (const n of covers.get(best)!) needs.delete(n);
  }
  // A candidate alone, with no candidate near it on either side, can only be placed by asking it.
  for (const t of candidates) if (!chosen.has(t) && covers.get(t)!.length === 0) pool.push(t);
  const inPool = new Set(pool);
  return candidates.filter((t) => inPool.has(t));
}

/**
 * startDiagnostic begins a diagnostic over candidate topics, from the pool that covers them (diagnosticPool). Given the
 * foundations among them and what the state shows of the course's foundations, it adds the questions on foundations
 * needed to reach minAnswers pieces of evidence, so that the foundations it leaves unresolved can be inferred.
 */
export function startDiagnostic(
  pl: Planner,
  candidates: readonly string[],
  foundations?: { readonly topics: readonly string[]; readonly evidence: FoundationEvidence; readonly minAnswers: number },
): DiagnosticProgress {
  const pool = diagnosticPool(pl.graph, candidates, pl.params.diagnosticReach, pl.scope.modules);
  const length = diagnosticLength(pl.params, candidates.length, pool.length);
  const d = { candidates, known: [], unknown: [], asked: [], maxQuestions: length, pool };
  if (!foundations || foundations.topics.length === 0) return d;
  const { known, missed } = foundations.evidence;
  const questions = Math.min(foundations.topics.length, Math.max(0, foundations.minAnswers - known - missed));
  return {
    ...d,
    maxQuestions: Math.min(candidates.length, length + questions),
    foundations: foundations.topics,
    foundationQuestions: questions,
    evidence: foundations.evidence,
    infer: { minAnswers: foundations.minAnswers, rate: pl.params.inferFoundationsRate, more: pl.params.inferFoundationsMoreQuestions },
  };
}

/** diagnosticBound is the most questions a diagnostic may ask: its length and the questions on foundations that may follow. */
export function diagnosticBound(d: DiagnosticProgress): number {
  return Math.min(d.candidates.length, d.maxQuestions + (d.infer?.more ?? 0));
}

/** foundationTally counts the evidence on foundations: the answers on them and what the state showed when it began. */
function foundationTally(d: DiagnosticProgress): { pieces: number; right: number } {
  const foundations = new Set(d.foundations ?? []);
  const answers = d.asked.filter((a) => foundations.has(a.topic));
  const evidence = d.evidence ?? { known: 0, missed: 0 };
  return {
    pieces: answers.length + evidence.known + evidence.missed,
    right: answers.filter((a) => a.correct).length + evidence.known,
  };
}

/**
 * moreOnFoundations tells whether a diagnostic whose questions ran out asks one more on foundations: while the evidence
 * does not yet let it infer them, but would if every question left were answered right. Evidence just short of the rate
 * then decides by more answers rather than by one slip either way.
 */
function moreOnFoundations(d: DiagnosticProgress): boolean {
  if (!d.infer) return false;
  const left = diagnosticBound(d) - d.asked.length;
  if (left <= 0) return false;
  const { pieces, right } = foundationTally(d);
  if (pieces >= d.infer.minAnswers && right >= d.infer.rate * pieces) return false;
  return right + left >= d.infer.rate * (pieces + left);
}

function unresolved(d: DiagnosticProgress): string[] {
  const resolved = new Set([...d.known, ...d.unknown]);
  return d.candidates.filter((t) => !resolved.has(t));
}

/**
 * nextDiagnosticTopic picks the question that tells the most: among the unresolved topics of the pool, or once the
 * pool is resolved among the candidates, the one maximizing min(topics resolved if correct, topics resolved if wrong),
 * a binary search over what is still open. Whichever the answer, it resolves much, and a question halfway up what is
 * open is answered right about half the time, whatever the learner's level. Ties go to the question that resolves
 * more in all, then to the earlier in teaching order. The questions owed to foundations are asked last, among the
 * foundations still open, and so are those that may follow the others (moreOnFoundations). It returns undefined when
 * the diagnostic is over.
 */
export function nextDiagnosticTopic(g: EngineGraph, d: DiagnosticProgress): string | undefined {
  const open = unresolved(d);
  if (open.length === 0) return undefined;
  const openSet = new Set(open);
  const foundations = new Set(d.foundations ?? []);
  const openFoundations = open.filter((t) => foundations.has(t));
  const over = d.asked.length >= d.maxQuestions;
  if (over && (openFoundations.length === 0 || !moreOnFoundations(d))) return undefined;
  const owed = (d.foundationQuestions ?? 0) - d.asked.filter((a) => foundations.has(a.topic)).length;
  const openPool = (d.pool ?? []).filter((t) => openSet.has(t));
  const choices =
    over || (owed > 0 && owed >= d.maxQuestions - d.asked.length && openFoundations.length > 0)
      ? openFoundations
      : openPool.length > 0
        ? openPool
        : open;
  let best: string | undefined;
  let bestScore = -1;
  let bestTotal = -1;
  for (const t of choices) {
    let up = 1;
    for (const a of g.graph.ancestors.get(t) ?? []) if (openSet.has(a)) up++;
    let down = 1;
    for (const x of g.descendants.get(t) ?? []) if (openSet.has(x)) down++;
    const score = Math.min(up, down);
    if (score > bestScore || (score === bestScore && up + down > bestTotal)) {
      best = t;
      bestScore = score;
      bestTotal = up + down;
    }
  }
  return best;
}

/** answerDiagnostic records the answer on topic and weighs again what all the answers imply. */
export function answerDiagnostic(g: EngineGraph, d: DiagnosticProgress, topic: string, correct: boolean): DiagnosticProgress {
  const asked = [...d.asked, { topic, correct }];
  const cand = new Set(d.candidates);
  const pos = new Map<string, number>();
  const neg = new Map<string, number>();
  const direct = new Map<string, boolean>();
  const add = (m: Map<string, number>, t: string) => {
    if (cand.has(t)) m.set(t, (m.get(t) ?? 0) + 1);
  };
  for (const a of asked) {
    direct.set(a.topic, a.correct);
    if (a.correct) for (const t of [a.topic, ...(g.graph.ancestors.get(a.topic) ?? [])]) add(pos, t);
    else for (const t of [a.topic, ...(g.descendants.get(a.topic) ?? [])]) add(neg, t);
  }
  const known: string[] = [];
  const unknown: string[] = [];
  const conditional: string[] = [];
  for (const t of d.candidates) {
    const yes = pos.get(t) ?? 0;
    const no = neg.get(t) ?? 0;
    const said = direct.get(t);
    if (said === true || (said === undefined && yes > no)) {
      known.push(t);
      if (no > 0) conditional.push(t);
    } else if (said === false || no > 0) unknown.push(t);
  }
  const { conditional: _, ...rest } = d;
  return { ...rest, asked, known, unknown, ...(conditional.length > 0 && { conditional }) };
}

/**
 * Placement is the result of a diagnostic: the topics placed as known, which of them were tested directly, the topics
 * answered wrongly, and the known topics placed only conditionally.
 */
export interface Placement {
  readonly known: readonly string[];
  readonly tested: readonly string[];
  readonly missed: readonly string[];
  /** conditional are placed topics that fall back to a lesson at their first failed review; absent when none are. */
  readonly conditional?: readonly string[];
}

/**
 * finishDiagnostic ends a diagnostic. A leaf of a module answered correctly credits the other leaves of its module
 * left unresolved, and their unresolved ancestors, conditionally. Course topics still unresolved are treated as not
 * known: placement errs on the side of teaching. A foundation left unresolved is placed as known only when the
 * evidence on foundations shows the learner has it: the answers on foundations, with the foundations the state showed
 * known as right and those it showed failed as wrong, at least inferFoundationsMinAnswers of them, of which at least
 * inferFoundationsRate are right. Every right answer counts for every foundation; a wrong one counts only against the
 * foundations at or after its own in teaching order, since a gap in a later year says nothing against an earlier one.
 * A foundation answered wrongly is never placed; one doubted only through a topic below it is placed conditionally.
 */
export function finishDiagnostic(pl: Planner, d: DiagnosticProgress): Placement {
  const { inCourse } = pl.scope;
  const g = pl.graph;
  const correct = new Set(d.asked.filter((a) => a.correct).map((a) => a.topic));
  const foundationAnswers = d.asked.filter((a) => !inCourse.has(a.topic));
  const evidence = d.evidence ?? { known: 0, missed: 0 };
  const right = foundationAnswers.filter((a) => a.correct).length + evidence.known;
  // Where each piece of evidence against the foundations lies in teaching order. A miss the state showed without
  // naming its topic counts against every foundation, as it did before the topics were kept.
  const order = new Map(pl.scope.topics.map((t, i) => [t, i]));
  const unnamed = evidence.missed - (evidence.missedTopics?.length ?? 0);
  const wrongAt = [...foundationAnswers.filter((a) => !a.correct).map((a) => a.topic), ...(evidence.missedTopics ?? [])].map(
    (t) => order.get(t) ?? -1,
  );
  const inferred = (t: string): boolean => {
    const at = order.get(t) ?? Number.POSITIVE_INFINITY;
    const wrong = unnamed + wrongAt.filter((w) => w <= at).length;
    const pieces = right + wrong;
    return pieces >= pl.params.inferFoundationsMinAnswers && right >= pl.params.inferFoundationsRate * pieces;
  };
  const known = new Set(d.known);
  const unknown = new Set(d.unknown);
  const conditional = new Set(d.conditional ?? []);
  const cand = new Set(d.candidates);
  const leaves = moduleLeaves(g, pl.scope.modules ?? []);
  for (const t of correct) {
    for (const sibling of leaves.get(t) ?? []) {
      if (!cand.has(sibling) || known.has(sibling) || unknown.has(sibling)) continue;
      for (const x of [sibling, ...(g.graph.ancestors.get(sibling) ?? [])]) {
        if (!cand.has(x) || known.has(x) || unknown.has(x)) continue;
        known.add(x);
        conditional.add(x);
      }
    }
  }
  const missed = d.asked.filter((a) => !a.correct).map((a) => a.topic);
  const direct = new Set(missed);
  const placed = d.candidates.filter((t) => {
    if (known.has(t)) return true;
    if (inCourse.has(t) || direct.has(t) || !inferred(t)) return false;
    if (unknown.has(t)) conditional.add(t);
    return true;
  });
  const cond = placed.filter((t) => conditional.has(t));
  return {
    known: placed,
    tested: d.known.filter((t) => correct.has(t)),
    missed: [...new Set(missed)],
    ...(cond.length > 0 && { conditional: cond }),
  };
}
