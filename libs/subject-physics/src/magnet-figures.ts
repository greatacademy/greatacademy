import type { Point } from "@ga/subject-math";

/** BField is the direction of a magnetic field in a drawing: into or out of the page, or along it. */
export type BField = "in" | "out" | "up" | "down" | "left" | "right";
/** PlaneDir is a direction in the plane of the page. */
export type PlaneDir = "up" | "down" | "left" | "right";

const round = (x: number) => Math.round(x * 10) / 10;
const svg = (w: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${round(w)} ${round(h)}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" font-size="13" text-anchor="middle">${body}</svg>`;
const text = (at: Point, s: string, anchor = "middle") =>
  `<text x="${round(at[0])}" y="${round(at[1])}" stroke="none" fill="currentColor" text-anchor="${anchor}">${s}</text>`;
const path = (ps: readonly Point[]) => `<polyline points="${ps.map((p) => `${round(p[0])},${round(p[1])}`).join(" ")}"/>`;
const line = (a: Point, b: Point) => `<line x1="${round(a[0])}" y1="${round(a[1])}" x2="${round(b[0])}" y2="${round(b[1])}"/>`;
const dot = (at: Point, r = 3) => `<circle cx="${round(at[0])}" cy="${round(at[1])}" r="${r}" fill="currentColor" stroke="none"/>`;
/** unitOf is the screen direction of a direction in the page; the screen's y axis points down. */
const unitOf = (d: PlaneDir): Point => (d === "up" ? [0, -1] : d === "down" ? [0, 1] : d === "left" ? [-1, 0] : [1, 0]);

/** head draws a filled arrowhead with its tip at `tip`, pointing along (dx, dy). */
function head(tip: Point, dx: number, dy: number, size = 7): string {
  const n = Math.hypot(dx, dy) || 1;
  const [ux, uy] = [dx / n, dy / n];
  const back: Point = [tip[0] - ux * size, tip[1] - uy * size];
  const w = size * 0.45;
  return `<polygon points="${round(tip[0])},${round(tip[1])} ${round(back[0] - uy * w)},${round(back[1] + ux * w)} ${round(back[0] + uy * w)},${round(back[1] - ux * w)}" fill="currentColor" stroke="none"/>`;
}

/** arrow draws a straight arrow from `a` to `b`. */
const arrow = (a: Point, b: Point, size = 7) => `${line(a, b)}${head(b, b[0] - a[0], b[1] - a[1], size)}`;

/** mark draws one sign of a field into the page, ×, or out of it, ·. */
const mark = (at: Point, into: boolean) =>
  into
    ? `<g stroke-width="1.2">${line([at[0] - 4, at[1] - 4], [at[0] + 4, at[1] + 4])}${line([at[0] - 4, at[1] + 4], [at[0] + 4, at[1] - 4])}</g>`
    : dot(at, 2.2);

/** marks fills the screen rectangle [x0, x1] × [y0, y1] with field signs every `step`, keeping those that `keep` allows. */
function marks(x0: number, y0: number, x1: number, y1: number, into: boolean, step = 26, keep: (p: Point) => boolean = () => true): string {
  const nx = Math.max(1, Math.floor((x1 - x0) / step));
  const ny = Math.max(1, Math.floor((y1 - y0) / step));
  const dx = (x1 - x0) / nx;
  const dy = (y1 - y0) / ny;
  let out = "";
  for (let i = 0; i < nx; i++)
    for (let j = 0; j < ny; j++) {
      const p: Point = [x0 + (i + 0.5) * dx, y0 + (j + 0.5) * dy];
      if (keep(p)) out += mark(p, into);
    }
  return out;
}

/** fieldIn draws a field over the screen rectangle: × or · signs for a field across the page, arrowed lines for one along it. */
function fieldIn(x0: number, y0: number, x1: number, y1: number, b: BField): string {
  if (b === "in" || b === "out") return marks(x0, y0, x1, y1, b === "in");
  const [ux, uy] = unitOf(b);
  let out = '<g stroke-width="1">';
  if (ux !== 0)
    for (let k = 0; k < 4; k++) {
      const y = y0 + ((k + 0.5) * (y1 - y0)) / 4;
      const [a, c]: [Point, Point] =
        ux > 0
          ? [
              [x0, y],
              [x1, y],
            ]
          : [
              [x1, y],
              [x0, y],
            ];
      out += line(a, c) + head([(x0 + x1) / 2 + ux * 30, y], ux, 0, 6);
    }
  else
    for (let k = 0; k < 5; k++) {
      const x = x0 + ((k + 0.5) * (x1 - x0)) / 5;
      const [a, c]: [Point, Point] =
        uy > 0
          ? [
              [x, y0],
              [x, y1],
            ]
          : [
              [x, y1],
              [x, y0],
            ];
      out += line(a, c) + head([x, (y0 + y1) / 2 + uy * 30], 0, uy, 6);
    }
  return `${out}</g>`;
}

/** WireFieldView is a long straight wire, across the page or along it, and a point P near it. */
export interface WireFieldView {
  /** current runs into or out of the page, or up or down along it. */
  readonly current: "in" | "out" | "up" | "down";
  /** point is where P lies from the wire; for a wire along the page, left or right. */
  readonly point: PlaneDir;
}

/** wireField draws a long straight wire carrying a current and a point P beside it, for finding the field's direction at P. */
export function wireField(view: WireFieldView): string {
  const c: Point = [140, 110];
  const parts: string[] = [];
  if (view.current === "in" || view.current === "out") {
    parts.push(
      `<circle cx="${c[0]}" cy="${c[1]}" r="12"/>`,
      view.current === "in"
        ? line([c[0] - 8, c[1] - 8], [c[0] + 8, c[1] + 8]) + line([c[0] - 8, c[1] + 8], [c[0] + 8, c[1] - 8])
        : dot(c, 3.5),
    );
    parts.push(text([c[0] + 18, c[1] + 26], "I", "start"));
  } else {
    const down = view.current === "down";
    parts.push(`<g stroke-width="3">${line([c[0], 20], [c[0], 200])}</g>`);
    parts.push(head([c[0], down ? 130 : 90], 0, down ? 1 : -1, 12));
    parts.push(text([c[0] - 12, 60], "I", "end"));
  }
  const [ux, uy] = unitOf(view.point);
  const p: Point = [c[0] + ux * 70, c[1] + uy * 70];
  parts.push(dot(p, 3.5), text([p[0] + 10, p[1] - 8], "P", "start"));
  return svg(280, 220, parts.join(""));
}

/** WireInFieldView is a straight wire carrying a current in a uniform magnetic field. */
export interface WireInFieldView {
  readonly field: BField;
  readonly current: PlaneDir;
}

/** wireInField draws a uniform field with a straight current-carrying wire across it, for the left-hand rule. */
export function wireInField(view: WireInFieldView): string {
  const [ux, uy] = unitOf(view.current);
  const c: Point = [160, 100];
  const label: Point = ux !== 0 ? [c[0] - 30 * ux, c[1] - 12] : [c[0] + 16, c[1] - 26 * uy];
  // Signs of a field across the page keep clear of the wire and its label.
  const clear = (p: Point) =>
    (ux !== 0 ? Math.abs(p[1] - c[1]) > 12 : Math.abs(p[0] - c[0]) > 12) && Math.hypot(p[0] - label[0] - 4, p[1] - label[1] + 4) > 14;
  const parts: string[] = [
    view.field === "in" || view.field === "out"
      ? marks(30, 20, 290, 180, view.field === "in", 26, clear)
      : fieldIn(30, 20, 290, 180, view.field),
  ];
  const a: Point = [c[0] - ux * 120, c[1] - uy * 80];
  const b: Point = [c[0] + ux * 120, c[1] + uy * 80];
  parts.push(`<g class="accent" stroke-width="3.5">${line(a, b)}</g>`);
  parts.push(`<g class="accent">${head([c[0] + ux * 22, c[1] + uy * 22], ux, uy, 13)}</g>`);
  parts.push(text(label, "I", "start"));
  if (view.field !== "in" && view.field !== "out") parts.push(text([302, 28], "B", "start"));
  return svg(320, 200, parts.join(""));
}

/** RailsView is a rod lying across two parallel rails in a field into or out of the page, seen from above. */
export interface RailsView {
  readonly field: "in" | "out";
  /** source joins the rails' left ends: a cell, with its positive terminal on the upper rail when `upperPositive`, or a resistor. */
  readonly source: "cell" | "resistor";
  readonly upperPositive?: boolean;
  /** width labels the distance between the rails, such as "L". */
  readonly width?: string;
  /** velocity draws the rod's velocity, v, to the left or right. */
  readonly velocity?: "left" | "right";
}

/** rails draws two parallel rails joined at the left by a cell or a resistor, a rod ab across them, and the field. */
export function rails(view: RailsView): string {
  const [top, bottom, left, right, rod] = [50, 150, 50, 320, 210];
  const mid = (top + bottom) / 2;
  const vx = view.velocity === "left" ? -1 : 1;
  const clearOfArrow = (p: Point) => !view.velocity || Math.abs(p[1] - mid) > 14 || (p[0] - rod) * vx < 0 || Math.abs(p[0] - rod) > 72;
  const parts: string[] = [
    marks(left + 20, top + 6, right, bottom - 6, view.field === "in", 25, (p) => Math.abs(p[0] - rod) > 12 && clearOfArrow(p)),
  ];
  parts.push(`<g stroke-width="2.5">${line([left, top], [right, top])}${line([left, bottom], [right, bottom])}</g>`);
  if (view.source === "cell") {
    const plus = view.upperPositive ?? true;
    const [long, short] = plus ? [mid - 5, mid + 5] : [mid + 5, mid - 5];
    parts.push(line([left, top], [left, Math.min(long, short)]), line([left, Math.max(long, short)], [left, bottom]));
    parts.push(line([left - 14, long], [left + 14, long]), `<g stroke-width="4">${line([left - 7, short], [left + 7, short])}</g>`);
  } else {
    parts.push(line([left, top], [left, mid - 18]), line([left, mid + 18], [left, bottom]));
    parts.push(`<rect x="${left - 7}" y="${mid - 18}" width="14" height="36"/>`, text([left - 12, mid + 4], "R", "end"));
  }
  parts.push(`<g class="accent"><rect x="${rod - 4}" y="${top - 10}" width="8" height="${bottom - top + 20}" fill="currentColor"/></g>`);
  parts.push(text([rod + 10, top - 12], "a", "start"), text([rod + 10, bottom + 22], "b", "start"));
  if (view.velocity)
    parts.push(
      `<g class="accent" stroke-width="2">${arrow([rod + vx * 10, mid], [rod + vx * 62, mid], 9)}</g>`,
      text([rod + vx * 40, mid - 8], "v"),
    );
  if (view.width) {
    const x = right + 14;
    parts.push(
      `<g stroke-width="1">${line([x, top], [x, bottom])}${line([x - 4, top], [x + 4, top])}${line([x - 4, bottom], [x + 4, bottom])}</g>`,
    );
    parts.push(text([x + 6, mid + 4], view.width, "start"));
  }
  return svg(360, 190, parts.join(""));
}

/** FieldRegion is the region a magnetic field fills: to the right of a straight boundary, a strip, or a circle about the origin. */
export type FieldRegion =
  | { readonly kind: "half" }
  | { readonly kind: "strip"; readonly width: number }
  | { readonly kind: "circle"; readonly radius: number };

/** BoundedPathView is a charged particle entering a field region, in units of length with the y axis upwards. */
export interface BoundedPathView {
  readonly region: FieldRegion;
  readonly field: "in" | "out";
  readonly positive: boolean;
  /** radius is the radius of the particle's circle. */
  readonly radius: number;
  /** angle is the direction of the entering velocity, in degrees anticlockwise from the +x direction. */
  readonly angle: number;
  /** entry is where the particle enters: the origin for a boundary or strip, (−R, 0) for a circle unless given. */
  readonly entry?: Point;
  /** centre draws the circle's centre and its radii to the entry and exit points. */
  readonly centre?: boolean;
  /** labels: `v` beside the entering velocity, `angle` between it and the boundary, `width` across a strip. */
  readonly labels?: { readonly v?: string; readonly angle?: string; readonly width?: string };
}

/** turnSense is 1 when a particle turns anticlockwise, seen with the page's y axis upwards, and −1 when clockwise. */
export const turnSense = (positive: boolean, field: "in" | "out"): 1 | -1 => (positive === (field === "in") ? 1 : -1);

/** boundedOrbit traces a particle's arc through a field region: the points of the arc, its centre, and the angle it turns through in degrees. */
export function boundedOrbit(view: BoundedPathView): { arc: Point[]; centre: Point; turned: number } {
  const r = view.radius;
  const s = turnSense(view.positive, view.field);
  const a = (view.angle * Math.PI) / 180;
  const reg = view.region;
  const p0: Point = view.entry ?? (reg.kind === "circle" ? [-reg.radius, 0] : [0, 0]);
  const centre: Point = [p0[0] - s * r * Math.sin(a), p0[1] + s * r * Math.cos(a)];
  const eps = 1e-9 * Math.max(1, r);
  const inside = (p: Point) =>
    reg.kind === "half"
      ? p[0] >= -eps
      : reg.kind === "strip"
        ? p[0] >= -eps && p[0] <= reg.width + eps
        : Math.hypot(p[0], p[1]) <= reg.radius + eps;
  const w0 = Math.atan2(p0[1] - centre[1], p0[0] - centre[0]);
  const at = (phi: number): Point => [centre[0] + r * Math.cos(w0 + s * phi), centre[1] + r * Math.sin(w0 + s * phi)];
  const steps = 1440;
  const arc: Point[] = [p0];
  let turned = 2 * Math.PI;
  for (let k = 1; k <= steps; k++) {
    const phi = (2 * Math.PI * k) / steps;
    if (!inside(at(phi))) {
      let [lo, hi] = [(2 * Math.PI * (k - 1)) / steps, phi];
      for (let i = 0; i < 40; i++) {
        const m = (lo + hi) / 2;
        if (inside(at(m))) lo = m;
        else hi = m;
      }
      turned = lo;
      break;
    }
    arc.push(at(phi));
  }
  arc.push(at(turned));
  return { arc, centre, turned: (turned * 180) / Math.PI };
}

/** boundedPath draws a charged particle's path into, round and out of a field region, with the field's signs. */
export function boundedPath(view: BoundedPathView): string {
  const { arc, centre, turned } = boundedOrbit(view);
  const r = view.radius;
  const s = turnSense(view.positive, view.field);
  const a = (view.angle * Math.PI) / 180;
  const u: Point = [Math.cos(a), Math.sin(a)];
  const p0 = arc[0] as Point;
  const p1 = arc[arc.length - 1] as Point;
  const b = a + s * ((turned * Math.PI) / 180);
  const u1: Point = [Math.cos(b), Math.sin(b)];
  const lead = 0.55 * r;
  const before: Point = [p0[0] - u[0] * lead, p0[1] - u[1] * lead];
  const after: Point = [p1[0] + u1[0] * lead, p1[1] + u1[1] * lead];
  const reg = view.region;
  // The bounds of everything drawn, in units, before scaling to the screen.
  const xs = [...arc.map((p) => p[0]), before[0], after[0]];
  const ys = [...arc.map((p) => p[1]), before[1], after[1]];
  if (view.centre) {
    xs.push(centre[0]);
    ys.push(centre[1]);
  }
  if (reg.kind === "circle") {
    xs.push(-reg.radius, reg.radius);
    ys.push(-reg.radius, reg.radius);
  }
  if (reg.kind === "strip") xs.push(0, reg.width);
  if (reg.kind === "half") xs.push(0.6 * r);
  let [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const pad = 0.12 * Math.max(x1 - x0, y1 - y0);
  [x0, x1, y0, y1] = [x0 - pad, x1 + pad, y0 - pad, y1 + pad];
  const scale = Math.min(320 / (x1 - x0), 250 / (y1 - y0));
  const W = (x1 - x0) * scale + 20;
  const H = (y1 - y0) * scale + 20;
  const S = (p: Point): Point => [10 + (p[0] - x0) * scale, 10 + (y1 - p[1]) * scale];
  const parts: string[] = [];
  const into = view.field === "in";
  // No field mark is drawn over the centre O or its label.
  const oc = view.centre ? S(centre) : undefined;
  const clear = (p: Point) => !oc || Math.hypot(p[0] - oc[0] - 8, p[1] - oc[1] - 7) > 17;
  if (reg.kind === "circle") {
    const c = S([0, 0]);
    const R = reg.radius * scale;
    parts.push(`<circle cx="${round(c[0])}" cy="${round(c[1])}" r="${round(R)}"/>`);
    parts.push(marks(c[0] - R, c[1] - R, c[0] + R, c[1] + R, into, 24, (p) => Math.hypot(p[0] - c[0], p[1] - c[1]) < R - 6 && clear(p)));
  } else {
    const left = S([0, 0])[0];
    const right = reg.kind === "strip" ? S([reg.width, 0])[0] : W - 4;
    const below = reg.kind === "strip" && view.labels?.width ? H - 28 : H;
    parts.push(marks(left + 2, 6, right - 2, H - 6, into, 24, (p) => p[1] < below && clear(p)));
    parts.push(line([left, 4], [left, H - 4]));
    if (reg.kind === "strip") parts.push(line([right, 4], [right, H - 4]));
    if (reg.kind === "strip" && view.labels?.width) {
      const y = H - 14;
      parts.push(`<g stroke-width="1">${arrow([(left + right) / 2, y], [right, y], 5)}${arrow([(left + right) / 2, y], [left, y], 5)}</g>`);
      parts.push(text([(left + right) / 2, y - 5], view.labels.width));
    }
  }
  if (view.centre) {
    const c = S(centre);
    parts.push(
      `<g stroke-width="1" stroke-dasharray="4 3">${line(c, S(p0))}${line(c, S(p1))}</g>`,
      dot(c, 2.5),
      text([c[0] + 8, c[1] + 16], "O", "start"),
    );
  }
  const sp = [S(before), ...arc.map(S), S(after)];
  const tail = sp[sp.length - 2] as Point;
  const end = sp[sp.length - 1] as Point;
  parts.push(`<g class="accent" stroke-width="2">${path(sp)}${head(end, end[0] - tail[0], end[1] - tail[1], 9)}</g>`);
  const e0 = S(p0);
  parts.push(dot(e0, 3));
  if (view.labels?.v) {
    const m = S([(before[0] + p0[0]) / 2, (before[1] + p0[1]) / 2]);
    // Beside a boundary the label goes on the side away from it, elsewhere on the side away from the turn.
    const side = reg.kind !== "circle" && Math.abs(u[1]) > 1e-9 ? (u[1] > 0 ? -1 : 1) : s;
    const n: Point = [side * u[1], side * u[0]];
    parts.push(text([m[0] + n[0] * 14, m[1] + n[1] * 14 + 4], view.labels.v));
  }
  if (view.labels?.angle && reg.kind !== "circle") {
    // The angle between the entering velocity and the boundary, drawn outside the field between the incoming path and the boundary.
    const from = u[1] >= 0 ? -Math.PI / 2 : Math.PI / 2;
    let to = a + Math.PI;
    while (to - from > Math.PI) to -= 2 * Math.PI;
    while (from - to > Math.PI) to += 2 * Math.PI;
    const steps = 12;
    const rr = 22;
    const pts: Point[] = Array.from({ length: steps + 1 }, (_, k) => {
      const t = from + ((to - from) * k) / steps;
      return [e0[0] + rr * Math.cos(t), e0[1] - rr * Math.sin(t)];
    });
    const mid = (from + to) / 2;
    parts.push(
      `<g stroke-width="1">${path(pts)}</g>`,
      text([e0[0] + 36 * Math.cos(mid), e0[1] - 36 * Math.sin(mid) + 4], view.labels.angle),
    );
  }
  return svg(W, H, parts.join(""));
}

/** ChargeView is a charged particle moving in a uniform magnetic field. */
export interface ChargeView {
  readonly field: BField;
  readonly velocity: PlaneDir;
  readonly positive: boolean;
}

/** chargeInField draws a uniform field and a charged particle in it, marked + or −, with its velocity v. */
export function chargeInField(view: ChargeView): string {
  const c: Point = [150, 100];
  const [ux, uy] = unitOf(view.velocity);
  const tip: Point = [c[0] + ux * 70, c[1] + uy * 60];
  const label: Point = ux !== 0 ? [c[0] + ux * 45, c[1] - 12] : [c[0] + 14, c[1] + uy * 40];
  const clear = (p: Point) =>
    Math.hypot(p[0] - c[0], p[1] - c[1]) > 20 &&
    Math.hypot(p[0] - label[0], p[1] - label[1] + 4) > 14 &&
    (ux !== 0 ? Math.abs(p[1] - c[1]) > 8 || (p[0] - c[0]) * ux < 0 : Math.abs(p[0] - c[0]) > 8 || (p[1] - c[1]) * uy < 0);
  const parts: string[] = [
    view.field === "in" || view.field === "out"
      ? marks(20, 20, 280, 180, view.field === "in", 26, clear)
      : view.field === "up" || view.field === "down"
        ? fieldIn(45, 20, 305, 180, view.field)
        : fieldIn(20, 20, 280, 180, view.field),
  ];
  if (view.field !== "in" && view.field !== "out") parts.push(text([292, 28], "B", "start"));
  parts.push(
    `<g class="accent" stroke-width="2">${arrow([c[0] + ux * 13, c[1] + uy * 13], tip, 10)}</g>`,
    text(label, "v", ux < 0 ? "end" : "start"),
  );
  parts.push(`<circle cx="${c[0]}" cy="${c[1]}" r="11"/>`, text([c[0], c[1] + 5], view.positive ? "+" : "−"));
  return svg(300, 200, parts.join(""));
}

/** SelectorView is a velocity selector: charged plates with a magnetic field between them and a particle's path through. */
export interface SelectorView {
  readonly upperPositive: boolean;
  readonly field: "in" | "out";
  /** path is the particle's path: straight through, bending up or down, or "none" for only its velocity as it arrives. */
  readonly path: "straight" | "up" | "down" | "none";
  readonly v?: string;
}

/** velocitySelector draws crossed electric and magnetic fields between two plates and a particle's path through them. */
export function velocitySelector(view: SelectorView): string {
  const [l, r, top, bottom] = [90, 270, 50, 150];
  const mid = (top + bottom) / 2;
  const parts: string[] = [];
  parts.push(
    `<rect x="${l}" y="${top - 6}" width="${r - l}" height="6" fill="currentColor"/>`,
    `<rect x="${l}" y="${bottom}" width="${r - l}" height="6" fill="currentColor"/>`,
  );
  for (let i = 0; i < 6; i++) {
    const x = l + 14 + (i * (r - l - 28)) / 5;
    parts.push(text([x, top - 11], view.upperPositive ? "+" : "−"), text([x, bottom + 21], view.upperPositive ? "−" : "+"));
  }
  parts.push(marks(l + 4, top + 4, r - 4, bottom - 4, view.field === "in", 26, (p) => Math.abs(p[1] - mid) > 8));
  const bend = view.path === "straight" ? 0 : view.path === "up" ? -38 : 38;
  const pts: Point[] = [[30, mid], ...Array.from({ length: 31 }, (_, i): Point => [l + ((r - l) * i) / 30, mid + bend * (i / 30) ** 2])];
  const slope = (2 * bend) / (r - l);
  const end: Point = view.path === "straight" ? [r + 50, mid] : [r + 30, mid + bend + slope * 30];
  if (view.path === "none") parts.push(`<g class="accent" stroke-width="2">${arrow([30, mid], [l - 12, mid], 9)}</g>`, dot([30, mid], 3.5));
  else parts.push(`<g class="accent" stroke-width="2">${path([...pts, end])}${head(end, 1, slope, 9)}</g>`, dot([30, mid], 3.5));
  if (view.v) parts.push(text([50, mid - 10], view.v));
  return svg(340, 190, parts.join(""));
}

/** SpectrometerView is a mass spectrometer: ions accelerated from rest through a voltage, then turned by a field onto a plate. */
export interface SpectrometerView {
  readonly field: "in" | "out";
  readonly positive: boolean;
  /** radii are the radii of the semicircles drawn, as fractions of the largest that fits. */
  readonly radii: readonly number[];
  /** voltage labels the accelerating voltage, such as "U". */
  readonly voltage?: string;
}

/** spectrometer draws ions accelerated through two slits, entering a field through a slit in a plate and landing on it. */
export function spectrometer(view: SpectrometerView): string {
  const s = turnSense(view.positive, view.field);
  // Ions move down the page; anticlockwise, seen with y upwards, turns them to the right.
  const x0 = s > 0 ? 80 : 280;
  const [plate, bottom] = [110, 230];
  const maxR = 95;
  const parts: string[] = [];
  parts.push(marks(30, plate + 6, 330, bottom, view.field === "in", 26));
  parts.push(`<g stroke-width="3">${line([20, plate], [x0 - 6, plate])}${line([x0 + 6, plate], [340, plate])}</g>`);
  for (const y of [30, 70]) parts.push(`<g stroke-width="3">${line([x0 - 40, y], [x0 - 5, y])}${line([x0 + 5, y], [x0 + 40, y])}</g>`);
  parts.push(text([x0 - 46, 34], "S₁", "end"), text([x0 - 46, 74], "S₂", "end"), text([x0 - 12, plate - 8], "S₃", "end"));
  if (view.voltage) parts.push(text([x0 + 48, 55], view.voltage, "start"));
  const style = (k: number) => (k === 0 ? 'class="accent" stroke-width="2"' : 'class="accent" stroke-width="1.5" stroke-dasharray="6 4"');
  view.radii.forEach((f, k) => {
    const r = f * maxR;
    const pts: Point[] = [
      [x0, 15],
      [x0, plate],
      ...Array.from({ length: 41 }, (_, i): Point => {
        const t = (Math.PI * i) / 40;
        return [x0 + s * (r - r * Math.cos(t)), plate + r * Math.sin(t)];
      }),
    ];
    const end = pts[pts.length - 1] as Point;
    parts.push(`<g ${style(k)}>${path(pts)}</g>`, dot(end, 3));
    if (k === 0)
      parts.push(`<g class="accent">${head([x0, 95], 0, 1, 8)}</g>`, text([end[0] + 4 * s, plate - 8], "P", s > 0 ? "start" : "end"));
  });
  return svg(360, 245, parts.join(""));
}

/** HallView is a flat conductor carrying a current across a field, seen from above, with its faces M and N. */
export interface HallView {
  readonly field: "in" | "out";
  readonly current: "left" | "right";
}

/** hallStrip draws a conductor with a current along it in a field across it, its upper face M and lower face N. */
export function hallStrip(view: HallView): string {
  const [l, r, top, bottom] = [70, 270, 60, 140];
  const parts: string[] = [
    marks(
      20,
      20,
      320,
      180,
      view.field === "in",
      28,
      (p) => (p[0] < l - 6 || p[0] > r + 6 || p[1] < top - 6 || p[1] > bottom + 6) && Math.abs(p[1] - (top + bottom) / 2) > 12,
    ),
  ];
  parts.push(`<rect x="${l}" y="${top}" width="${r - l}" height="${bottom - top}"/>`);
  parts.push(marks(l + 4, top + 4, r - 4, bottom - 4, view.field === "in", 28));
  const mid = (top + bottom) / 2;
  const dir = view.current === "right" ? 1 : -1;
  parts.push(
    `<g class="accent" stroke-width="2">${line([20, mid], [l, mid])}${line([r, mid], [320, mid])}${head(dir > 0 ? [56, mid] : [290, mid], dir, 0, 10)}</g>`,
  );
  parts.push(text(dir > 0 ? [36, mid - 8] : [306, mid - 8], "I"));
  parts.push(text([(l + r) / 2, top - 8], "M"), text([(l + r) / 2, bottom + 20], "N"));
  return svg(340, 200, parts.join(""));
}
