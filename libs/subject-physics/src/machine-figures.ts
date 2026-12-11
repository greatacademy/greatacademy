import type { Point } from "@ga/subject-math";

const round = (x: number) => Math.round(x * 100) / 100;
const rad = (a: number) => (a * Math.PI) / 180;
const svg = (w: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" font-size="13" text-anchor="middle">${body}</svg>`;
const text = (at: Point, s: string, anchor = "middle") =>
  `<text x="${round(at[0])}" y="${round(at[1])}" stroke="none" fill="currentColor" text-anchor="${anchor}">${s}</text>`;
const poly = (ps: readonly Point[]) => ps.map((p) => `${round(p[0])},${round(p[1])}`).join(" ");
const line = (a: Point, b: Point, extra = "") =>
  `<line x1="${round(a[0])}" y1="${round(a[1])}" x2="${round(b[0])}" y2="${round(b[1])}"${extra}/>`;

/** head draws a filled arrowhead with its tip at `tip`, pointing along the unit vector (dx, dy). */
const head = (tip: Point, dx: number, dy: number, size = 9) => {
  const back: Point = [tip[0] - dx * size, tip[1] - dy * size];
  const [nx, ny] = [-dy, dx];
  return `<polygon points="${poly([tip, [back[0] + nx * 4, back[1] + ny * 4], [back[0] - nx * 4, back[1] - ny * 4]])}" fill="currentColor" stroke="none"/>`;
};

/** arrow draws an arrow from one point to another in the given class, its head at the second point. */
const arrow = (from: Point, to: Point, cls = "accent") => {
  const len = Math.hypot(to[0] - from[0], to[1] - from[1]);
  const [dx, dy] = [(to[0] - from[0]) / len, (to[1] - from[1]) / len];
  return `<g class="${cls}" stroke-width="2">${line(from, [to[0] - dx * 9, to[1] - dy * 9])}${head(to, dx, dy)}</g>`;
};

/** LeverArmView describes a straight lever through its fulcrum O and one force on it, for finding the force's moment arm. */
export interface LeverArmView {
  /** tilt is the lever's angle in degrees, counterclockwise from the right. */
  readonly tilt: number;
  /** at is where the force acts, as a distance along the lever from O, negative to the left, in drawing units. */
  readonly at: number;
  /** angle is the force's direction in degrees, counterclockwise from the right. */
  readonly angle: number;
  /** label names the force. */
  readonly label: string;
  /** arm is the label of the true moment arm, drawn from O perpendicular to the force's line of action. */
  readonly arm?: string;
  /** along is the label of the segment from O to the point of application, drawn along the lever. */
  readonly along?: string;
}

/**
 * leverArm draws a straight lever on a fulcrum O with a force at a point on it, the force's line of action extended
 * as a dashed line, and, when labelled, the moment arm from O at right angles to that line and the segment from O to
 * the point along the lever.
 */
export function leverArm(view: LeverArmView): string {
  const o: Point = [190, 120];
  const [ux, uy] = [Math.cos(rad(view.tilt)), -Math.sin(rad(view.tilt))];
  const end = (d: number): Point => [o[0] + ux * d, o[1] + uy * d];
  const parts: string[] = [];
  parts.push(line(end(-150), end(150), ' stroke-width="5" stroke-linecap="round"'));
  parts.push(`<polygon points="${poly([o, [o[0] - 12, o[1] + 24], [o[0] + 12, o[1] + 24]])}"/>`);
  parts.push(line([o[0] - 22, o[1] + 24], [o[0] + 22, o[1] + 24]));
  parts.push(`<circle cx="${o[0]}" cy="${o[1]}" r="3" fill="currentColor" stroke="none"/>`);
  parts.push(text([o[0] - 4, o[1] + 40], "O"));
  const a = end(view.at);
  const [fx, fy] = [Math.cos(rad(view.angle)), -Math.sin(rad(view.angle))];
  const tip: Point = [a[0] + fx * 60, a[1] + fy * 60];
  parts.push(arrow(a, tip));
  // The foot of the perpendicular from O to the line of action.
  const k = (o[0] - a[0]) * fx + (o[1] - a[1]) * fy;
  const foot: Point = [a[0] + fx * k, a[1] + fy * k];
  // The force's label sits beside its tip, on the side of its line away from O, clear of the dashed line.
  const off = Math.hypot(o[0] - foot[0], o[1] - foot[1]);
  const [ax, ay] = off > 1 ? [(foot[0] - o[0]) / off, (foot[1] - o[1]) / off] : [-fy, fx];
  const anchor = ax > 0.4 ? "start" : ax < -0.4 ? "end" : "middle";
  parts.push(text([tip[0] - fx * 8 + ax * 12, tip[1] - fy * 8 + ay * 12 + (ay > 0.4 ? 10 : ay < -0.4 ? 0 : 4.5)], view.label, anchor));
  const lo = Math.min(0, k) - 25;
  const hi = Math.max(60, k) + 25;
  const dash = ' stroke-width="1" stroke-dasharray="5 4"';
  if (lo < -2) parts.push(line([a[0] + fx * lo, a[1] + fy * lo], a, dash));
  parts.push(line([a[0] + fx * 62, a[1] + fy * 62], [a[0] + fx * hi, a[1] + fy * hi], dash));
  if (view.arm !== undefined) {
    const len = Math.hypot(foot[0] - o[0], foot[1] - o[1]);
    const [px, py] = [(foot[0] - o[0]) / len, (foot[1] - o[1]) / len];
    const s = 8;
    const corner = poly([
      [foot[0] - px * s, foot[1] - py * s],
      [foot[0] - px * s + fx * s * Math.sign(k || 1), foot[1] - py * s + fy * s * Math.sign(k || 1)],
      [foot[0] + fx * s * Math.sign(k || 1), foot[1] + fy * s * Math.sign(k || 1)],
    ]);
    parts.push(`<g class="result">${line(o, foot, ' stroke-width="1.5"')}<polyline points="${corner}" stroke-width="1"/></g>`);
    const mid: Point = [(o[0] + foot[0]) / 2, (o[1] + foot[1]) / 2];
    const side = (a[0] - mid[0]) * fx + (a[1] - mid[1]) * fy > 0 ? -1 : 1;
    parts.push(text([mid[0] + fx * 13 * side, mid[1] + fy * 13 * side + 4.5], view.arm));
  }
  if (view.along !== undefined) {
    // A dimension line beside the lever from O to the point, on the side away from the moment arm.
    const [nx, ny] = [-uy, ux];
    const side = (foot[0] - o[0]) * nx + (foot[1] - o[1]) * ny > 0 ? -1 : 1;
    const off = (d: number): Point => [nx * d * side, ny * d * side];
    const [p, q] = [o, a].map((x): Point => [x[0] + off(16)[0], x[1] + off(16)[1]]) as [Point, Point];
    const tick = (x: Point) => line([x[0] - off(5)[0], x[1] - off(5)[1]], [x[0] + off(5)[0], x[1] + off(5)[1]]);
    parts.push(`<g stroke-width="1">${line(p, q)}${tick(p)}${tick(q)}</g>`);
    const mid = end(view.at / 2);
    parts.push(text([mid[0] + off(30)[0], mid[1] + off(30)[1] + 4.5], view.along));
  }
  return svg(380, 240, parts.join(""));
}

/** PulleyBlockView describes a block and tackle: how many strands of rope hold up the movable pulleys, and the labels. */
export interface PulleyBlockView {
  /** strands is the number of strands, 2 to 5, from which the lower block hangs. */
  readonly strands: number;
  /** load labels the weight hanging from the lower block. */
  readonly load: string;
  /** force labels the pull on the free end of the rope. */
  readonly force: string;
}

/**
 * pulleyBlock draws a set of fixed pulleys hung from a beam and movable pulleys below them, the rope tied to one block
 * and wound to and fro so that the given number of strands hold up the lower block, its free end pulled down over the
 * last fixed pulley.
 */
export function pulleyBlock(view: PulleyBlockView): string {
  const n = Math.max(2, Math.min(5, Math.round(view.strands)));
  const d = 26;
  const r = d / 2;
  const x0 = 170 - (n * d) / 2;
  const xs = Array.from({ length: n + 1 }, (_, i) => x0 + i * d);
  const top = 60;
  const bottom = 160;
  const topBar = 34;
  const bottomBar = 186;
  const parts: string[] = [];
  parts.push(`<line x1="${round(x0 - 30)}" y1="10" x2="${round(xs[n]! + 30)}" y2="10" stroke-width="3"/>`);
  parts.push(
    `<path d="M${round(x0 - 30)},10 l-8,-8 M${round(x0 - 10)},10 l-8,-8 M${round(x0 + 10)},10 l-8,-8 M${round(xs[n]! + 10)},10 l-8,-8 M${round(xs[n]! + 30)},10 l-8,-8" stroke-width="1"/>`,
  );
  const mid = (xs[0]! + xs[n]!) / 2;
  parts.push(line([mid, 10], [mid, topBar]));
  parts.push(line([xs[0]!, topBar], [xs[n]!, topBar], ' stroke-width="3"'));
  const odd = (n - 1) % 2;
  const rope: string[] = [];
  for (let i = 0; i < n; i++) {
    const x = xs[i]!;
    const from = i === 0 && odd === 1 ? topBar : top;
    const to = i === 0 && odd === 0 ? bottomBar : bottom;
    rope.push(line([x, from], [x, to]));
    if (i % 2 === odd) {
      const cx = x + r;
      parts.push(`<circle cx="${round(cx)}" cy="${top}" r="${r}" fill="currentColor" fill-opacity="0.08"/>`);
      parts.push(line([cx, top], [cx, topBar]));
      parts.push(`<circle cx="${round(cx)}" cy="${top}" r="2" fill="currentColor" stroke="none"/>`);
      rope.push(`<path d="M${round(x)},${top} A${r},${r} 0 0 1 ${round(x + d)},${top}"/>`);
    } else if (i < n - 1) {
      const cx = x + r;
      parts.push(`<circle cx="${round(cx)}" cy="${bottom}" r="${r}" fill="currentColor" fill-opacity="0.08"/>`);
      parts.push(line([cx, bottom], [cx, bottomBar]));
      parts.push(`<circle cx="${round(cx)}" cy="${bottom}" r="2" fill="currentColor" stroke="none"/>`);
      rope.push(`<path d="M${round(x)},${bottom} A${r},${r} 0 0 0 ${round(x + d)},${bottom}"/>`);
    }
  }
  const lowLeft = xs[0]!;
  const lowRight = xs[n - 1]!;
  parts.push(line([lowLeft, bottomBar], [lowRight, bottomBar], ' stroke-width="3"'));
  const lowMid = (lowLeft + lowRight) / 2;
  parts.push(line([lowMid, bottomBar], [lowMid, 200]));
  parts.push(`<rect x="${round(lowMid - 26)}" y="200" width="52" height="32" fill="currentColor" fill-opacity="0.12"/>`);
  parts.push(text([lowMid, 221], view.load));
  const free = xs[n]!;
  rope.push(line([free, top], [free, 190]));
  parts.push(`<g stroke-width="1.5">${rope.join("")}</g>`);
  parts.push(arrow([free, 190], [free, 236]));
  parts.push(text([free + 10, 228], view.force, "start"));
  return svg(340, 250, parts.join(""));
}

/** RampView labels a slope: its length along the slope, its height and the pull up it, and gives its height over its length to draw it to. */
export interface RampView {
  readonly length: string;
  readonly height: string;
  readonly force: string;
  readonly rise?: number;
}

/** ramp draws a block pulled up a slope by a force along it, with the slope's length written under it and its height marked at its top. */
export function ramp(view: RampView): string {
  // The slope is drawn with its height over its length as given, between about 7° and 55°, and 260 across at most.
  const rise = Math.min(0.82, Math.max(0.12, view.rise ?? 110 / Math.hypot(260, 110)));
  const steep = rise / Math.sqrt(1 - rise * rise);
  const across = Math.min(260, 130 / steep);
  const a: Point = [300 - across, 180];
  const b: Point = [300, 180];
  const c: Point = [300, 180 - across * steep];
  const parts: string[] = [];
  parts.push(`<polygon points="${poly([a, b, c])}" fill="currentColor" fill-opacity="0.06"/>`);
  parts.push(
    `<polyline points="${poly([
      [290, 180],
      [290, 170],
      [300, 170],
    ])}" stroke-width="1"/>`,
  );
  const len = Math.hypot(c[0] - a[0], c[1] - a[1]);
  const [ux, uy] = [(c[0] - a[0]) / len, (c[1] - a[1]) / len];
  const [nx, ny] = [uy, -ux];
  const at = 0.45 * len;
  const base: Point = [a[0] + ux * at, a[1] + uy * at];
  const w = 36;
  const h = 24;
  const corners: Point[] = [
    base,
    [base[0] + ux * w, base[1] + uy * w],
    [base[0] + ux * w + nx * h, base[1] + uy * w + ny * h],
    [base[0] + nx * h, base[1] + ny * h],
  ];
  parts.push(`<polygon points="${poly(corners)}" fill="currentColor" fill-opacity="0.15"/>`);
  const from: Point = [base[0] + ux * w + nx * (h / 2), base[1] + uy * w + ny * (h / 2)];
  const to: Point = [from[0] + ux * 60, from[1] + uy * 60];
  parts.push(arrow(from, to));
  parts.push(text([to[0] + nx * 4 - 4, to[1] + ny * 14], view.force, "end"));
  const m: Point = [a[0] + ux * len * 0.72, a[1] + uy * len * 0.72];
  parts.push(text([m[0] - nx * 16, m[1] - ny * 16 + 4.5], view.length));
  parts.push(`<g stroke-width="1">${line([316, c[1]], [316, 180])}${line([311, c[1]], [321, c[1]])}${line([311, 180], [321, 180])}</g>`);
  parts.push(text([326, (c[1] + 180) / 2 + 4.5], view.height, "start"));
  return svg(390, 200, parts.join(""));
}

/** Stroke names one of the four strokes of a petrol engine. */
export type Stroke = "intake" | "compression" | "power" | "exhaust";

/**
 * engineStroke draws a cylinder of a petrol engine in one stroke: the intake valve on the left and the exhaust valve
 * on the right, each open or shut, gas flowing in or out through an open valve, the spark plug firing in the power
 * stroke, and the piston halfway down its travel with an arrow for the way it moves.
 */
export function engineStroke(stroke: Stroke): string {
  const parts: string[] = [];
  const [l, r, t, b] = [110, 230, 60, 200];
  parts.push(`<path d="M${l},${b} V${t} H140 M200,${t} H${r} V${b}" stroke-width="3"/>`);
  parts.push(`<path d="M140,${t} V30 M160,${t} V30 M180,${t} V30 M200,${t} V30" stroke-width="1.5"/>`);
  const valve = (x: number, open: boolean) => {
    const y = open ? t + 10 : t;
    return `<g stroke-width="2.5">${line([x, 22], [x, y])}${line([x - 11, y], [x + 11, y])}</g>`;
  };
  const intakeOpen = stroke === "intake";
  const exhaustOpen = stroke === "exhaust";
  parts.push(valve(150, intakeOpen));
  parts.push(valve(190, exhaustOpen));
  parts.push(`<rect x="165" y="30" width="10" height="${t - 30 + 4}" fill="currentColor" fill-opacity="0.3"/>`);
  if (stroke === "power") {
    const s: Point = [170, t + 12];
    const rays = [0, 45, 90, 135, 180, 225, 270, 315]
      .map((deg) =>
        line(
          [s[0] + Math.cos(rad(deg)) * 4, s[1] + Math.sin(rad(deg)) * 4],
          [s[0] + Math.cos(rad(deg)) * 10, s[1] + Math.sin(rad(deg)) * 10],
        ),
      )
      .join("");
    parts.push(`<g class="accent" stroke-width="1.5">${rays}</g>`);
  }
  if (intakeOpen) parts.push(arrow([138, 76], [124, 104], "result"));
  if (exhaustOpen) parts.push(arrow([216, 104], [202, 76], "result"));
  const py = 112;
  parts.push(`<rect x="${l + 2}" y="${py}" width="${r - l - 4}" height="28" fill="currentColor" fill-opacity="0.2"/>`);
  const crank: Point = [170, 250];
  const pin: Point = [170 + 26, 250 - 6];
  parts.push(line([170, py + 18], pin, ' stroke-width="4" stroke-linecap="round"'));
  parts.push(
    `<circle cx="${crank[0]}" cy="${crank[1]}" r="28"/><circle cx="${crank[0]}" cy="${crank[1]}" r="3" fill="currentColor" stroke="none"/>`,
  );
  const down = stroke === "intake" || stroke === "power";
  parts.push(down ? arrow([260, 100], [260, 160]) : arrow([260, 160], [260, 100]));
  return svg(320, 290, parts.join(""));
}
