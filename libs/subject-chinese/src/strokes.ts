// Judging a character written by hand (docs/chinese-development-plan.md C3.3). The standard form of a character is the
// median of each of its strokes in the standard order: the line along its middle from where the brush lands to where
// it lifts, in the pad's box. A drawing is first laid onto the standard form, since a child may write small or off
// centre, and from memory narrow, tall or with its parts not quite where the model has them. Its strokes are then paired
// with the medians they lie on best, whatever their order: strokes that lie clearly better in another order were written
// out of order. Otherwise each stroke is compared with the stroke of the standard order at its place, and the first that
// goes wrong is named, with how: written the wrong way, or in the wrong shape or place.

import { type Checker, type Json, MAX_STROKES_LENGTH, parseStrokes, STROKE_BOX, type Stroke, t } from "@ga/content";

/**
 * StrokesExpected is the data of the strokes checker: the medians of the strokes of a character, in order, and how far a
 * stroke may stray from its median, TOLERANCE when not given.
 */
export interface StrokesExpected {
  readonly medians: readonly Stroke[];
  readonly tolerance?: number;
}

/** SAMPLES is how many points along a stroke are compared. */
const SAMPLES = 16;

/** TOLERANCE is how far, on average, a stroke may stray from its median, as a share of the pad's side, when traced. */
export const TOLERANCE = 0.11;

/**
 * MEMORY_TOLERANCE is how far a stroke written from memory may stray: with no model under the pen, a child's stroke on a
 * phone or with a mouse strays further, up to about a sixth of the pad, though written right. A looser tolerance than
 * TOLERANCE also lays the drawing onto the standard form loosely (align) and lets each stroke lie a little off its place
 * (SHIFT).
 */
export const MEMORY_TOLERANCE = 0.18;

/**
 * ORDER_GAIN is how much nearer the standard form a drawing's strokes lie when paired with the medians in their best
 * order than in the standard order, summed over the strokes, for them to be taken as written out of order: a little
 * nearer is the parts of a character written off their places, not strokes in another's place.
 */
export const ORDER_GAIN = 0.1;

/**
 * TURN is how far, in degrees, the way a stroke goes, from where it starts to where it ends, may turn from its median's:
 * a 点 written for a short 撇, or a 提 written downwards, lies on its place but goes another way.
 */
const TURN = 60;

/** TURN_LENGTH is the shortest median, from start to end as a share of the pad's side, whose way is compared (TURN). */
const TURN_LENGTH = 0.08;

/**
 * SHIFT is how far a stroke written from memory may lie off its place, as a share of the pad's side, before it is
 * compared with its median: a part of a character written narrow or high moves its strokes a little.
 */
const SHIFT = 0.05;

/**
 * SQUASH is how much more a drawing written from memory may be scaled along one axis than along the other to lie on the
 * standard form, and BOUND how far its least squares scales may stray from the scales of its box.
 */
const SQUASH = 1.5;
const BOUND = 1.25;

/**
 * END_TOLERANCE is how far the ends of a stroke may be from those of its median, as a share of the pad's side: at least
 * this, and half again the tolerance of the stroke as a whole.
 */
const END_TOLERANCE = 0.2;

type P = readonly [number, number];

const dist = (a: P, b: P) => Math.hypot(a[0] - b[0], a[1] - b[1]);

/** resample places SAMPLES points evenly along a path by its length; a path of one point stays at it. */
export function resample(stroke: Stroke, n = SAMPLES): readonly P[] {
  const lengths = [0];
  for (let i = 1; i < stroke.length; i++) lengths.push(lengths[i - 1]! + dist(stroke[i - 1]!, stroke[i]!));
  const total = lengths.at(-1)!;
  if (total === 0) return Array.from({ length: n }, () => stroke[0]!);
  let j = 0;
  return Array.from({ length: n }, (_, k) => {
    const at = (k * total) / (n - 1);
    while (j < stroke.length - 2 && lengths[j + 1]! < at) j++;
    const span = lengths[j + 1]! - lengths[j]!;
    const f = span === 0 ? 0 : Math.min(1, (at - lengths[j]!) / span);
    const a = stroke[j]!;
    const b = stroke[j + 1]!;
    return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f] as const;
  });
}

/** sampled keeps the samples of each stroke compared, so that a stroke compared with every median is resampled once. */
const sampled = new WeakMap<Stroke, readonly P[]>();

/** samples are the SAMPLES points of a stroke (resample). */
function samples(stroke: Stroke): readonly P[] {
  let r = sampled.get(stroke);
  if (!r) {
    r = resample(stroke);
    sampled.set(stroke, r);
  }
  return r;
}

/** centre is the mean of a set of points. */
function centre(points: readonly P[]): P {
  return [points.reduce((t, p) => t + p[0], 0) / points.length, points.reduce((t, p) => t + p[1], 0) / points.length];
}

/** Frame is where a set of strokes lies: its centre and the width and height of the box around it. */
interface Frame {
  readonly cx: number;
  readonly cy: number;
  readonly w: number;
  readonly h: number;
}

function frame(strokes: readonly Stroke[]): Frame {
  const pts = strokes.flat();
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  return { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, w: x1 - x0, h: y1 - y0 };
}

const between = (lo: number, hi: number, v: number) => Math.min(hi, Math.max(lo, v));

/** squash keeps two scales within SQUASH of each other about their geometric mean, and each between a half and twice. */
function squash(sx: number, sy: number): readonly [number, number] {
  const mean = Math.sqrt(sx * sy);
  const r = Math.sqrt(between(1 / SQUASH, SQUASH, sx / sy));
  return [between(0.5, 2, mean * r), between(0.5, 2, mean / r)];
}

/**
 * align moves and scales a drawing onto the standard form, so that the box around it falls on the box around the
 * standard form. The scale stays between a half and twice, so that a scribble is not blown up into a match. A drawing
 * written from memory (loose) is laid on more closely: each axis is scaled on its own, then by least squares on the
 * samples of each stroke and its median, so that a character written narrow or tall, or with a long stroke sticking
 * out, still lies on the standard; within SQUASH and BOUND, so that it is not stretched into a match.
 */
export function align(drawn: readonly Stroke[], medians: readonly Stroke[], loose = false): readonly Stroke[] {
  const from = frame(drawn);
  const to = frame(medians);
  const fromSize = Math.max(from.w, from.h);
  const toSize = Math.max(to.w, to.h);
  const whole = fromSize < STROKE_BOX / 50 || toSize === 0 ? 1 : between(0.5, 2, toSize / fromSize);
  let [sx, sy] = [whole, whole];
  let [tx, ty] = [to.cx - from.cx * whole, to.cy - from.cy * whole];
  if (loose && whole === toSize / fromSize && drawn.length === medians.length) {
    // An axis along which either form is flat, as in 一, takes the scale of the whole.
    const flat = STROKE_BOX / 8;
    [sx, sy] = squash(from.w < flat || to.w < flat ? whole : to.w / from.w, from.h < flat || to.h < flat ? whole : to.h / from.h);
    const a = drawn.flatMap(samples);
    const b = medians.flatMap(samples);
    const [ca, cb] = [centre(a), centre(b)];
    const fit = (k: 0 | 1, box: number) => {
      let cov = 0;
      let v = 0;
      for (let i = 0; i < a.length; i++) {
        cov += (a[i]![k] - ca[k]) * (b[i]![k] - cb[k]);
        v += (a[i]![k] - ca[k]) ** 2;
      }
      return v < (flat / 2) ** 2 * a.length ? box : between(box / BOUND, box * BOUND, cov / v);
    };
    [sx, sy] = squash(fit(0, sx), fit(1, sy));
    [tx, ty] = [cb[0] - sx * ca[0], cb[1] - sy * ca[1]];
  }
  return drawn.map((s) => s.map(([x, y]) => [tx + x * sx, ty + y * sy] as const));
}

/** strayed is how far a stroke strays from a median, as a share of the pad's side: the mean distance of their samples. */
export function strayed(stroke: Stroke, median: Stroke): number {
  const a = samples(stroke);
  const b = samples(median);
  return a.reduce((sum, p, i) => sum + dist(p, b[i]!), 0) / a.length / STROKE_BOX;
}

/** turn is the angle, in degrees, between the ways two strokes go from start to end; 0 for a median too short to tell. */
function turn(stroke: Stroke, median: Stroke): number {
  const way = (s: Stroke) => [s.at(-1)![0] - s[0]![0], s.at(-1)![1] - s[0]![1]] as const;
  const [a, b] = [way(stroke), way(median)];
  if (Math.hypot(...b) < TURN_LENGTH * STROKE_BOX) return 0;
  const d = Math.abs(Math.atan2(a[1], a[0]) - Math.atan2(b[1], b[0])) * (180 / Math.PI);
  return d > 180 ? 360 - d : d;
}

/** fits tells whether a stroke is the median drawn: going its way, near it all along, and its ends near the median's. */
function fits(stroke: Stroke, median: Stroke, tolerance: number): boolean {
  const ends = Math.max(END_TOLERANCE, 1.5 * tolerance);
  return (
    turn(stroke, median) <= TURN &&
    strayed(stroke, median) <= tolerance &&
    dist(stroke[0]!, median[0]!) / STROKE_BOX <= ends &&
    dist(stroke.at(-1)!, median.at(-1)!) / STROKE_BOX <= ends
  );
}

const reversed = (s: Stroke): Stroke => [...s].reverse();

/** shifted moves a stroke towards a median by the offset of their centres, at most SHIFT of the pad's side. */
function shifted(stroke: Stroke, median: Stroke): Stroke {
  const [a, b] = [centre(samples(stroke)), centre(samples(median))];
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
  const k = Math.min(1, (SHIFT * STROKE_BOX) / (Math.hypot(dx, dy) || 1));
  return stroke.map(([x, y]) => [x + dx * k, y + dy * k] as const);
}

/** assignment pairs each row of a square matrix of costs with a column, so that their costs sum least (the Hungarian method). */
function assignment(cost: readonly (readonly number[])[]): readonly number[] {
  const n = cost.length;
  const u = new Array<number>(n + 1).fill(0);
  const v = new Array<number>(n + 1).fill(0);
  const row = new Array<number>(n + 1).fill(0);
  const way = new Array<number>(n + 1).fill(0);
  for (let i = 1; i <= n; i++) {
    row[0] = i;
    let j0 = 0;
    const least = new Array<number>(n + 1).fill(Number.POSITIVE_INFINITY);
    const used = new Array<boolean>(n + 1).fill(false);
    do {
      used[j0] = true;
      const i0 = row[j0]!;
      let delta = Number.POSITIVE_INFINITY;
      let j1 = 0;
      for (let j = 1; j <= n; j++) {
        if (used[j]) continue;
        const c = cost[i0 - 1]![j - 1]! - u[i0]! - v[j]!;
        if (c < least[j]!) {
          least[j] = c;
          way[j] = j0;
        }
        if (least[j]! < delta) {
          delta = least[j]!;
          j1 = j;
        }
      }
      for (let j = 0; j <= n; j++) {
        if (used[j]) {
          u[row[j]!] = u[row[j]!]! + delta;
          v[j] = v[j]! - delta;
        } else least[j] = least[j]! - delta;
      }
      j0 = j1;
    } while (row[j0] !== 0);
    do {
      const j1 = way[j0]!;
      row[j0] = row[j1]!;
      j0 = j1;
    } while (j0);
  }
  const paired = new Array<number>(n).fill(0);
  for (let j = 1; j <= n; j++) paired[row[j]! - 1] = j - 1;
  return paired;
}

/** medians reads the expected data of the strokes checker. */
function medians(expected: Json): readonly Stroke[] {
  const m = (expected as unknown as StrokesExpected).medians;
  if (!Array.isArray(m) || m.length === 0) throw new Error("strokes: no medians");
  return m;
}

/** toleranceOf reads the tolerance of the expected data, TOLERANCE when none is given. */
function toleranceOf(expected: Json): number {
  const t = (expected as unknown as StrokesExpected).tolerance;
  return typeof t === "number" && t > 0 ? t : TOLERANCE;
}

/** StrokeFault is the first thing wrong with a drawing, if any: the stroke at fault, counted from 1, and how. */
export type StrokeFault =
  | { readonly kind: "count"; readonly drawn: number; readonly needed: number }
  | { readonly kind: "direction"; readonly stroke: number }
  | { readonly kind: "order"; readonly stroke: number; readonly standard: number }
  | { readonly kind: "shape"; readonly stroke: number };

/**
 * strokeFault finds the first thing wrong with strokes drawn against the medians of a character, or undefined. The
 * strokes are paired with the medians they lie on best, whatever their order (assignment): when that pairing lies nearer
 * than the standard order by ORDER_GAIN, the first stroke paired with another's median, which it fits, was written out of
 * order. Then each stroke must fit its median within tolerance; written from memory, a stroke may first be moved a little
 * towards its place (SHIFT).
 */
export function strokeFault(drawn: readonly Stroke[], standard: readonly Stroke[], tolerance = TOLERANCE): StrokeFault | undefined {
  if (drawn.length !== standard.length) return { kind: "count", drawn: drawn.length, needed: standard.length };
  const loose = tolerance > TOLERANCE;
  const placed = align(drawn, standard, loose);
  const near = (s: Stroke, m: Stroke) => (loose ? shifted(s, m) : s);
  const cost = placed.map((s) => standard.map((m) => strayed(s, m)));
  const best = assignment(cost);
  const gain = best.reduce((sum, j, i) => sum + cost[i]![i]! - cost[i]![j]!, 0);
  if (gain > ORDER_GAIN) {
    const i = best.findIndex((j, i) => j !== i);
    const other = standard[best[i]!]!;
    if (fits(near(placed[i]!, other), other, tolerance)) return { kind: "order", stroke: i + 1, standard: best[i]! + 1 };
  }
  for (let i = 0; i < placed.length; i++) {
    const s = placed[i]!;
    const m = standard[i]!;
    if (fits(near(s, m), m, tolerance)) continue;
    if (fits(near(reversed(s), m), m, tolerance)) return { kind: "direction", stroke: i + 1 };
    return { kind: "shape", stroke: i + 1 };
  }
  return undefined;
}

/** faultFeedback says what is wrong with a drawing, in words a child can follow. */
export function faultFeedback(f: StrokeFault) {
  switch (f.kind) {
    case "count":
      return t(`This character has ${f.needed} strokes; you wrote ${f.drawn}.`, `这个字有 ${f.needed} 笔，你写了 ${f.drawn} 笔。`);
    case "direction":
      return t(`Stroke ${f.stroke} goes the other way.`, `第 ${f.stroke} 笔的方向写反了。`);
    case "order":
      return t(
        `Stroke ${f.stroke} is stroke ${f.standard} of the standard order: check the order of the strokes.`,
        `你写的第 ${f.stroke} 笔应该是第 ${f.standard} 笔，注意笔顺。`,
      );
    case "shape":
      return t(`Check the shape and place of stroke ${f.stroke}.`, `注意第 ${f.stroke} 笔的形状和位置。`);
  }
}

/** strokesChecker accepts a character written stroke by stroke in the standard order; expected is StrokesExpected. */
export const strokesChecker: Checker = {
  id: "strokes",
  maxLength: MAX_STROKES_LENGTH,
  check(expected, response) {
    const drawn = parseStrokes(response);
    if (!drawn) return { correct: false };
    const fault = strokeFault(drawn, medians(expected), toleranceOf(expected));
    return fault ? { correct: false, feedback: faultFeedback(fault) } : { correct: true };
  },
  same(expected, response, mistake) {
    const standard = medians(expected);
    const a = parseStrokes(response);
    const b = parseStrokes(mistake);
    if (!a || !b) return false;
    const fa = strokeFault(a, standard, toleranceOf(expected));
    const fb = strokeFault(b, standard, toleranceOf(expected));
    return fa !== undefined && fb !== undefined && JSON.stringify(fa) === JSON.stringify(fb);
  },
};
