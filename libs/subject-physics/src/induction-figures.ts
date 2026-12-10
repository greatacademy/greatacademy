import type { Point } from "@ga/subject-math";

const round = (x: number) => Math.round(x * 10) / 10;
const svg = (w: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${round(w)} ${round(h)}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" font-size="13" text-anchor="middle">${body}</svg>`;
const text = (at: Point, s: string, anchor = "middle") =>
  `<text x="${round(at[0])}" y="${round(at[1])}" stroke="none" fill="currentColor" text-anchor="${anchor}">${s}</text>`;
const line = (a: Point, b: Point) => `<line x1="${round(a[0])}" y1="${round(a[1])}" x2="${round(b[0])}" y2="${round(b[1])}"/>`;
const rect = (x: number, y: number, w: number, h: number) =>
  `<rect x="${round(x)}" y="${round(y)}" width="${round(w)}" height="${round(h)}"/>`;

/** head draws a filled arrowhead with its tip at `tip`, pointing along (dx, dy). */
function head(tip: Point, dx: number, dy: number, size = 7): string {
  const n = Math.hypot(dx, dy) || 1;
  const [ux, uy] = [dx / n, dy / n];
  const back: Point = [tip[0] - ux * size, tip[1] - uy * size];
  const w = size * 0.45;
  return `<polygon points="${round(tip[0])},${round(tip[1])} ${round(back[0] - uy * w)},${round(back[1] + ux * w)} ${round(back[0] + uy * w)},${round(back[1] - ux * w)}" fill="currentColor" stroke="none"/>`;
}

/** arrow draws a straight arrow from `a` to `b`. */
const arrow = (a: Point, b: Point, size = 8) => `${line(a, b)}${head(b, b[0] - a[0], b[1] - a[1], size)}`;

/** MagnetRingView is a bar magnet on one side of a ring, one of them moving along their common axis. */
export interface MagnetRingView {
  /** pole is the magnet's pole that faces the ring. */
  readonly pole: "N" | "S";
  /** side is the side of the drawing the magnet is on; the ring is on the other. */
  readonly side: "left" | "right";
  /** mover is the body that moves, and motion whether it moves towards the other or away from it. */
  readonly mover: "magnet" | "ring";
  readonly motion: "towards" | "away";
}

/**
 * magnetAndRing draws a bar magnet whose pole faces a ring seen almost edge on, with an arrow v on the body that moves
 * towards or away from the other along their common axis.
 */
export function magnetAndRing(view: MagnetRingView): string {
  const w = 340;
  const fx = (x: number) => (view.side === "left" ? x : w - x);
  const mid = 100;
  const [m0, m1] = [30, 160];
  const parts: string[] = [];
  const half = (m0 + m1) / 2;
  const [x0, x1] = [Math.min(fx(m0), fx(m1)), Math.max(fx(m0), fx(m1))];
  const [h0, h1] = [Math.min(fx(half), fx(m1)), Math.max(fx(half), fx(m1))];
  parts.push(
    rect(x0, mid - 16, x1 - x0, 32),
    `<rect x="${round(h0)}" y="${mid - 16}" width="${round(h1 - h0)}" height="32" fill="currentColor" fill-opacity="0.18"/>`,
  );
  parts.push(line([fx(half), mid - 16], [fx(half), mid + 16]));
  const far = view.pole === "N" ? "S" : "N";
  parts.push(text([fx((m0 + half) / 2), mid + 5], far), text([fx((half + m1) / 2), mid + 5], view.pole));
  const ringX = fx(250);
  parts.push(`<ellipse cx="${ringX}" cy="${mid}" rx="13" ry="52" stroke-width="3"/>`);
  parts.push(`<g stroke-width="1" stroke-dasharray="4 4">${line([fx(m1 + 6), mid], [fx(300), mid])}</g>`);
  const towardsSign = view.mover === "magnet" ? 1 : -1;
  const sense = (view.motion === "towards" ? 1 : -1) * towardsSign * (view.side === "left" ? 1 : -1);
  const ax = view.mover === "magnet" ? fx(95) : ringX;
  const ay = view.mover === "magnet" ? mid - 34 : mid - 70;
  parts.push(`<g class="accent" stroke-width="2">${arrow([ax - sense * 28, ay], [ax + sense * 28, ay], 9)}</g>`, text([ax, ay - 8], "v"));
  return svg(w, 190, parts.join(""));
}

/** LoopWireView is a long straight wire with a current up or down the page and a rectangular loop beside it. */
export interface LoopWireView {
  readonly current: "up" | "down";
  /** side is the side of the wire the loop is on. */
  readonly side: "left" | "right";
  /** motion draws the loop's velocity away from the wire or towards it; none draws no arrow. */
  readonly motion?: "away" | "towards";
}

/** loopNearWire draws a long straight wire carrying a current I and a rectangular loop abcd in the plane of the page beside it. */
export function loopNearWire(view: LoopWireView): string {
  const w = 320;
  const fx = (x: number) => (view.side === "right" ? x : w - x);
  const wire = fx(70);
  const parts: string[] = [`<g stroke-width="2.5">${line([wire, 20], [wire, 180])}</g>`];
  const dir = view.current === "up" ? -1 : 1;
  parts.push(`<g class="accent">${head([wire, 100 + dir * 30], 0, dir, 11)}</g>`, text([fx(52), 100 + dir * 26], "I"));
  const [a, b] = [fx(150), fx(250)];
  parts.push(rect(Math.min(a, b), 60, Math.abs(b - a), 80));
  if (view.motion) {
    const s = (view.motion === "away" ? 1 : -1) * (view.side === "right" ? 1 : -1);
    const cx = fx(200);
    parts.push(`<g class="accent" stroke-width="2">${arrow([cx - s * 26, 166], [cx + s * 26, 166], 9)}</g>`, text([cx + s * 40, 170], "v"));
  }
  return svg(w, 200, parts.join(""));
}

/** TransformerView is an iron core with a primary coil on an alternating supply and a secondary coil feeding a load. */
export interface TransformerView {
  readonly load: "lamp" | "resistor";
  /** turns labels the coils, such as ["n₁", "n₂"]. */
  readonly turns?: readonly [string, string];
  /** voltages labels the supply and the load, such as ["U₁", "U₂"]. */
  readonly voltages?: readonly [string, string];
}

/** coil draws a winding round a vertical limb from y0 to y1, the limb's centre line at x. */
function coil(x: number, y0: number, y1: number, n: number): string {
  let out = "";
  const step = (y1 - y0) / n;
  for (let k = 0; k < n; k++) {
    const y = y0 + k * step;
    out += line([x - 16, y + step * 0.9], [x + 16, y]);
  }
  return `<g stroke-width="2">${out}</g>`;
}

/** transformer draws an iron core with a primary coil joined to an alternating supply on the left and a secondary coil joined to a lamp or resistor on the right. */
export function transformer(view: TransformerView): string {
  const [l, r, top, bottom, k] = [130, 230, 40, 160, 16];
  const parts: string[] = [
    `<rect x="${l - k / 2}" y="${top - k / 2}" width="${r - l + k}" height="${bottom - top + k}" fill="currentColor" fill-opacity="0.12"/>`,
    `<rect x="${l + k / 2}" y="${top + k / 2}" width="${r - l - k}" height="${bottom - top - k}"/>`,
    rect(l - k / 2, top - k / 2, r - l + k, bottom - top + k),
  ];
  const [c0, c1] = [70, 130];
  parts.push(coil(l, c0, c1, 6), coil(r, c0, c1, 4));
  // Primary leads to the supply, from the left ends of its first and last turns.
  const src = 50;
  const [pTop, pBottom] = [c0 + 0.9 * ((c1 - c0) / 6), c1 - 0.1 * ((c1 - c0) / 6)];
  parts.push(
    line([l - 16, pTop], [src, pTop]),
    line([src, pTop], [src, 88]),
    line([src, 112], [src, pBottom]),
    line([src, pBottom], [l - 16, pBottom]),
  );
  parts.push(`<circle cx="${src}" cy="100" r="12"/>`, `<path d="M ${src - 7} 100 q 3.5 -7 7 0 t 7 0"/>`);
  // Secondary leads to the load, from the right ends of its first and last turns.
  const ld = 310;
  const [sTop, sBottom] = [c0, c0 + 3 * ((c1 - c0) / 4)];
  parts.push(
    line([r + 16, sTop], [ld, sTop]),
    line([ld, sTop], [ld, 84]),
    line([ld, 116], [ld, sBottom]),
    line([ld, sBottom], [r + 16, sBottom]),
  );
  if (view.load === "lamp")
    parts.push(`<circle cx="${ld}" cy="100" r="16"/>`, line([ld - 11, 89], [ld + 11, 111]), line([ld - 11, 111], [ld + 11, 89]));
  else parts.push(rect(ld - 7, 84, 14, 32), text([ld + 12, 104], "R", "start"));
  if (view.turns) parts.push(text([l + 28, 104], view.turns[0], "start"), text([r - 28, 104], view.turns[1], "end"));
  if (view.voltages)
    parts.push(
      text([src - 18, 104], view.voltages[0], "end"),
      text([ld + (view.load === "lamp" ? 22 : 30), 80], view.voltages[1], "start"),
    );
  return svg(360, 200, parts.join(""));
}
