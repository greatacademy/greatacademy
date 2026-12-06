// By Heart (docs/by-heart.md): the memory of items, each on its own, as the Free Spaced Repetition Scheduler keeps a
// card's (docs/fsrs.md); the grade read from an answer, the face asked, and what a session holds. Pure functions over
// the learner's state and the item state, which is a fold over the log's `recall` events.

import type { Face, ItemDef, ItemKind } from "@ga/content";

import { DAY, type Params } from "./params.ts";
import type { LearnerState } from "./state.ts";

/** Grade is how an item was recalled: 1 again, 2 hard, 3 good, 4 easy. */
export type Grade = 1 | 2 | 3 | 4;

/** ItemMemory is a learner's memory of one item. */
export interface ItemMemory {
  /** stability is the days after which the chance of recall falls to 90%. */
  readonly stability: number;
  /** difficulty is from 1 to 10. */
  readonly difficulty: number;
  /** last is when the item was last graded. */
  readonly last: number;
  /** reps counts the times it was graded, which also picks the next of its problems. */
  readonly reps: number;
  /** lapses counts the times it was forgotten after being held. */
  readonly lapses: number;
}

/** RecallState is a learner's memory of a subject's items, by item id; an item never asked has none. */
export interface RecallState {
  readonly items: Readonly<Record<string, ItemMemory>>;
}

/** initialRecall is the item state of a learner who has kept nothing yet. */
export const initialRecall: RecallState = { items: {} };

/** EngineItem is what the engine knows of an item: its kind and, for each face, the topic that opens it. */
export interface EngineItem {
  readonly id: string;
  readonly kind: ItemKind;
  readonly faces: readonly { readonly face: Face; readonly topic: string }[];
}

/** EngineItems are a subject's items: in the order declared, by id, and by each topic that teaches a face of them. */
export interface EngineItems {
  readonly order: readonly EngineItem[];
  readonly byId: ReadonlyMap<string, EngineItem>;
  readonly of: ReadonlyMap<string, readonly EngineItem[]>;
}

/** engineItems reads the items of a subject, compiled or read from its manifest, for the engine. */
export function engineItems(subject: { readonly items: ReadonlyMap<string, ItemDef> }): EngineItems {
  const order: EngineItem[] = [...subject.items.values()].map((i) => ({
    id: i.id,
    kind: i.kind,
    faces: i.faces.map((f) => ({ face: f.face, topic: f.topic })),
  }));
  const of = new Map<string, EngineItem[]>();
  for (const item of order) for (const topic of new Set(item.faces.map((f) => f.topic))) of.set(topic, [...(of.get(topic) ?? []), item]);
  return { order, byId: new Map(order.map((i) => [i.id, i])), of };
}

/** noItems are the items of a subject that has none. */
export const noItems: EngineItems = { order: [], byId: new Map(), of: new Map() };

const S_MIN = 0.001;
const S_MAX = 36500;
const clamp = (x: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, x));

/** decayOf is the exponent of the forgetting curve and the factor that puts the chance of recall at 90% after one stability. */
function curve(p: Params): { readonly decay: number; readonly factor: number } {
  const decay = -p.recallWeights[20]!;
  return { decay, factor: Math.exp(Math.log(0.9) / decay) - 1 };
}

/** recallChance is the chance that an item of the given stability is recalled after `days`: FSRS's power curve. */
export function recallChance(p: Params, stability: number, days: number): number {
  const { decay, factor } = curve(p);
  return (1 + (factor * Math.max(0, days)) / stability) ** decay;
}

/** chanceNow is the chance that an item is recalled now. */
export function chanceNow(p: Params, m: ItemMemory, now: number): number {
  return recallChance(p, m.stability, (now - m.last) / DAY);
}

/** daysUntil is how many days after its last grading an item's chance of recall falls to `retention`. */
export function daysUntil(p: Params, stability: number, retention: number): number {
  const { decay, factor } = curve(p);
  return (stability / factor) * (retention ** (1 / decay) - 1);
}

/** firstDifficulty is the difficulty an item starts with by its first grade, before it is bounded. */
const firstDifficulty = (w: readonly number[], g: Grade): number => w[4]! - Math.exp((g - 1) * w[5]!) + 1;

/**
 * graded is an item's memory after it is asked and graded at time `at`: FSRS-6's updates of stability and difficulty
 * with the weights of the parameters. A first grade sets both; later, a recalled item's stability grows the more the
 * less it was expected to be recalled, and a forgotten one's falls.
 */
export function graded(p: Params, m: ItemMemory | undefined, g: Grade, at: number): ItemMemory {
  const w = p.recallWeights;
  if (!m) {
    return {
      stability: clamp(w[g - 1]!, S_MIN, S_MAX),
      difficulty: clamp(firstDifficulty(w, g), 1, 10),
      last: at,
      reps: 1,
      lapses: 0,
    };
  }
  const { stability: s, difficulty: d } = m;
  const r = chanceNow(p, m, at);
  const moved = d + (-w[6]! * (g - 3) * (10 - d)) / 9;
  const difficulty = clamp(w[7]! * firstDifficulty(w, 4) + (1 - w[7]!) * moved, 1, 10);
  let stability: number;
  if (g === 1) {
    const failed = clamp(w[11]! * d ** -w[12]! * ((s + 1) ** w[13]! - 1) * Math.exp((1 - r) * w[14]!), S_MIN, S_MAX);
    stability = clamp(s / Math.exp(w[17]! * w[18]!), S_MIN, failed);
  } else {
    const hard = g === 2 ? w[15]! : 1;
    const easy = g === 4 ? w[16]! : 1;
    stability = clamp(s * (1 + Math.exp(w[8]!) * (11 - d) * s ** -w[9]! * (Math.exp((1 - r) * w[10]!) - 1) * hard * easy), S_MIN, S_MAX);
  }
  return { stability, difficulty, last: at, reps: m.reps + 1, lapses: m.lapses + (g === 1 ? 1 : 0) };
}

/** Answered is one asking of an item's face: how many of its questions were right, any hint taken, and the time it took. */
export interface Answered {
  readonly face: Face;
  readonly right: number;
  readonly total: number;
  /** hinted tells that a hint or the reference was opened before an answer. */
  readonly hinted?: boolean;
  /** ms is the time from the first question served to the last answer. */
  readonly ms: number;
}

/**
 * recallGrade reads the grade from an answer, never asked of the learner: again when wrong, or for a face of several
 * questions when under half are right; hard when not all are right, after a hint, or slow; easy when the item is given
 * whole and fast; good otherwise. The times are per question.
 */
export function recallGrade(p: Params, a: Answered): Grade {
  if (a.total <= 0 || a.right * 2 < a.total || a.right === 0) return 1;
  if (a.right < a.total || a.hinted) return 2;
  const seconds = a.ms / 1000 / a.total;
  if (seconds > (a.face === "produce" ? p.recallSlowProduceSeconds : p.recallSlowSeconds)) return 2;
  return a.face === "produce" && seconds <= p.recallFastSeconds ? 4 : 3;
}

/** FACE_ORDER lists the faces from easiest to hardest. */
const FACE_ORDER: readonly Face[] = ["recognize", "recall", "produce"];

/** openFaces are the faces of an item whose topics the learner has learned, easiest first; none when the item is not open. */
export function openFaces(state: LearnerState, item: EngineItem): Face[] {
  return FACE_ORDER.filter((face) => item.faces.some((f) => f.face === face && state.topics[f.topic]?.learned === true));
}

/**
 * faceFor is the face an item is asked from: the one its memory calls for, recognizing while it is new, recalling while
 * it is settling and giving it whole once held, or the hardest open face below that.
 */
export function faceFor(p: Params, m: ItemMemory | undefined, open: readonly Face[]): Face | undefined {
  const stability = m?.stability ?? 0;
  const wanted: Face = stability < p.recallRecognizeDays ? "recognize" : stability < p.recallProduceDays ? "recall" : "produce";
  const upTo = FACE_ORDER.indexOf(wanted);
  return [...open].reverse().find((f) => FACE_ORDER.indexOf(f) <= upTo) ?? open[0];
}

/** otherFace is the face a missed item comes back on within a session: another open one when there is one, the nearest in difficulty. */
export function otherFace(asked: Face, open: readonly Face[]): Face {
  const at = FACE_ORDER.indexOf(asked);
  const others = open
    .filter((f) => f !== asked)
    .sort((a, b) => Math.abs(FACE_ORDER.indexOf(a) - at) - Math.abs(FACE_ORDER.indexOf(b) - at));
  return others[0] ?? asked;
}

/** isRecallDue tells whether an item asked before is due: its chance of recall has fallen to the retention aimed at, and it was not graded within the gap. */
export function isRecallDue(p: Params, m: ItemMemory, now: number): boolean {
  return now - m.last >= p.recallMinGapHours * (DAY / 24) && chanceNow(p, m, now) <= p.recallRetention;
}

/** recallDueAt is when an item asked before falls due. */
export function recallDueAt(p: Params, m: ItemMemory): number {
  return m.last + Math.max(p.recallMinGapHours / 24, daysUntil(p, m.stability, p.recallRetention)) * DAY;
}

/** RecallContext is what By Heart needs besides the states. */
export interface RecallContext {
  readonly params: Params;
  readonly items: EngineItems;
}

/** Asking is an item to ask in a session: its face, the topic that gives it, and which of the face's problems. */
export interface Asking {
  readonly item: string;
  readonly face: Face;
  readonly topic: string;
  readonly n: number;
}

/** faceTopic is the topic whose face of an item a learner is asked from: the first that gives the face and that they have learned. */
export function faceTopic(state: LearnerState, item: EngineItem, face: Face): string | undefined {
  return item.faces.find((f) => f.face === face && state.topics[f.topic]?.learned === true)?.topic;
}

/** freshItems are the open items never asked: those taught in lessons before those a diagnostic placed, each in the order learned, then declared. */
export function freshItems(ctx: RecallContext, state: LearnerState, recall: RecallState): EngineItem[] {
  const opened = (item: EngineItem) => {
    const topics = item.faces.map((f) => state.topics[f.topic]).filter((t) => t?.learned === true);
    if (topics.length === 0) return undefined;
    return { placed: topics.every((t) => t!.placed === true), at: Math.min(...topics.map((t) => t!.learnedAt ?? 0)) };
  };
  return ctx.items.order
    .flatMap((item, i) => {
      if (recall.items[item.id]) return [];
      const o = opened(item);
      return o ? [{ item, i, ...o }] : [];
    })
    .sort((a, b) => Number(a.placed) - Number(b.placed) || a.at - b.at || a.i - b.i)
    .map((x) => x.item);
}

/** dueItems are the open items asked before that are due, the likeliest forgotten first. */
export function dueItems(ctx: RecallContext, state: LearnerState, recall: RecallState, now: number): EngineItem[] {
  const p = ctx.params;
  return ctx.items.order
    .flatMap((item) => {
      const m = recall.items[item.id];
      return m && isRecallDue(p, m, now) && openFaces(state, item).length > 0 ? [{ item, chance: chanceNow(p, m, now) }] : [];
    })
    .sort((a, b) => a.chance - b.chance)
    .map((x) => x.item);
}

/** PlanOptions shape a session: the topics it may review, those it leaves to a task, and a set the learner chose. */
export interface PlanOptions {
  /** reviewing are the topics due for review, the likeliest forgotten first, whose items come first so as to review them. */
  readonly reviewing?: readonly string[];
  /** busy are the topics of the task in progress: their items are left out, as its questions ask them already. */
  readonly busy?: ReadonlySet<string>;
  /** chosen, when given, is the set the learner chose to practice: only its items are asked, due or not. */
  readonly chosen?: (item: EngineItem) => boolean;
}

/** reviewNeed is how many first answers on a topic's items review it: reviewQuestions, and recallReviewCover of its items. */
export function reviewNeed(ctx: RecallContext, topic: string): number {
  const p = ctx.params;
  return Math.max(p.reviewQuestions, Math.ceil(p.recallReviewCover * (ctx.items.of.get(topic)?.length ?? 0)));
}

/**
 * recallPlan is what a session holds, recallSessionItems at most, none graded within recallMinGapHours and none of a
 * busy topic. By default: the items of each topic being reviewed, asked from its own faces, those asked before first,
 * while enough of them fit to review it in the room the due items leave; then the due items, the likeliest forgotten
 * first; then items never asked, up to recallNewPerSession with those a review took. A
 * chosen set holds its due items, then its items never asked, then the rest, the likeliest forgotten first. Each is
 * asked from the face its memory calls for.
 */
export function recallPlan(ctx: RecallContext, state: LearnerState, recall: RecallState, now: number, o: PlanOptions = {}): Asking[] {
  const p = ctx.params;
  const gap = p.recallMinGapHours * (DAY / 24);
  const askable = (item: EngineItem) => {
    const m = recall.items[item.id];
    if (m && now - m.last < gap) return false;
    if (o.busy && item.faces.some((f) => o.busy!.has(f.topic))) return false;
    return (!o.chosen || o.chosen(item)) && openFaces(state, item).length > 0;
  };
  const out: Asking[] = [];
  const taken = new Set<string>();
  const add = (item: EngineItem, faces: readonly Face[]) => {
    const m = recall.items[item.id];
    const face = faceFor(p, m, faces);
    if (!face || taken.has(item.id) || out.length >= p.recallSessionItems) return;
    const from = faceTopic(state, item, face);
    if (!from) return;
    taken.add(item.id);
    out.push({ item: item.id, face, topic: from, n: m?.reps ?? 0 });
  };
  const chance = (item: EngineItem) => chanceNow(p, recall.items[item.id]!, now);
  const due = dueItems(ctx, state, recall, now).filter(askable);
  const fresh = freshItems(ctx, state, recall).filter(askable);
  if (o.chosen) {
    const rest = ctx.items.order
      .filter((i) => recall.items[i.id] && !isRecallDue(p, recall.items[i.id]!, now) && askable(i))
      .sort((a, b) => chance(a) - chance(b));
    for (const item of [...due, ...fresh, ...rest]) add(item, openFaces(state, item));
    return out;
  }
  // A topic due for review takes only the room its due items and the other due items leave, the items asked before
  // first, and its new items count against the session's new ones: the due never wait for a review.
  let freshLeft = p.recallNewPerSession;
  for (const topic of o.reviewing ?? []) {
    const own = (ctx.items.of.get(topic) ?? []).filter((i) => !taken.has(i.id) && askable(i));
    const mine = new Set(own.map((i) => i.id));
    const others = due.filter((i) => !taken.has(i.id) && !mine.has(i.id)).length;
    const room = p.recallSessionItems - out.length - others;
    const asked = own.filter((i) => recall.items[i.id]);
    const novel = own.filter((i) => !recall.items[i.id]).slice(0, freshLeft);
    const items = [...asked, ...novel].slice(0, room);
    if (items.length < reviewNeed(ctx, topic)) continue;
    for (const item of items) {
      const faces = FACE_ORDER.filter((f) => item.faces.some((x) => x.face === f && x.topic === topic));
      const m = recall.items[item.id];
      const face = faceFor(p, m, faces);
      if (!face) continue;
      if (!m) freshLeft--;
      taken.add(item.id);
      out.push({ item: item.id, face, topic, n: m?.reps ?? 0 });
    }
  }
  for (const item of due) add(item, openFaces(state, item));
  for (const item of fresh.filter((i) => !taken.has(i.id)).slice(0, Math.max(0, freshLeft))) add(item, openFaces(state, item));
  return out;
}

/** RecallSummary counts a learner's items for the By Heart page. */
export interface RecallSummary {
  /** due are the items asked before that are due now; fresh, the open items never asked. */
  readonly due: number;
  readonly fresh: number;
  /** kept are the open items asked before; held, those of them given whole or stable for recallProduceDays. */
  readonly kept: number;
  readonly held: number;
  /** week counts the items falling due on each of the seven days from now, the first being those due within a day and not yet due. */
  readonly week: readonly number[];
}

/** recallSummary counts the due, fresh, kept and held items, and those falling due in the week ahead. */
export function recallSummary(ctx: RecallContext, state: LearnerState, recall: RecallState, now: number): RecallSummary {
  const p = ctx.params;
  const week = [0, 0, 0, 0, 0, 0, 0];
  let due = 0;
  let fresh = 0;
  let kept = 0;
  let held = 0;
  for (const item of ctx.items.order) {
    if (openFaces(state, item).length === 0) continue;
    const m = recall.items[item.id];
    if (!m) {
      fresh++;
      continue;
    }
    kept++;
    if (m.stability >= p.recallProduceDays) held++;
    if (isRecallDue(p, m, now)) due++;
    else {
      const day = Math.floor((recallDueAt(p, m) - now) / DAY);
      if (day >= 0 && day < 7) week[day]!++;
    }
  }
  return { due, fresh, kept, held, week };
}

/** RecallResult is one item's first answer in a session: the face asked and the grade read from it. */
export interface RecallResult {
  readonly item: string;
  readonly face: Face;
  readonly grade: Grade;
  /** topic is the topic whose face was asked, which the answer may review; the item's first with the face when absent. */
  readonly topic?: string;
}

/** applyRecall folds a session's results into the item state: each item graded once, at the session's time. */
export function applyRecall(p: Params, recall: RecallState, at: number, results: readonly RecallResult[]): RecallState {
  const items = { ...recall.items };
  const seen = new Set<string>();
  for (const r of results) {
    if (seen.has(r.item)) continue;
    seen.add(r.item);
    items[r.item] = graded(p, items[r.item], r.grade, at);
  }
  return { items };
}
