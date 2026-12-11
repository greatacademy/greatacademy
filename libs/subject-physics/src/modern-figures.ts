import type { Point } from "@ga/subject-math";

import { graph } from "./graph.ts";

const round = (x: number) => Math.round(x * 100) / 100;
const svg = (w: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" font-size="13" text-anchor="middle">${body}</svg>`;
const text = (at: Point, s: string, anchor = "middle", size?: number) =>
  `<text x="${round(at[0])}" y="${round(at[1])}" stroke="none" fill="currentColor" text-anchor="${anchor}"${size ? ` font-size="${size}"` : ""}>${s}</text>`;
const line = (a: Point, b: Point, extra = "") =>
  `<line x1="${round(a[0])}" y1="${round(a[1])}" x2="${round(b[0])}" y2="${round(b[1])}"${extra}/>`;
const polyline = (ps: readonly Point[], extra = "") =>
  `<polyline points="${ps.map((p) => `${round(p[0])},${round(p[1])}`).join(" ")}"${extra}/>`;

/** head draws a filled arrowhead with its tip at `tip`, pointing along (dx, dy). */
function head(tip: Point, dx: number, dy: number, size = 8): string {
  const n = Math.hypot(dx, dy) || 1;
  const [ux, uy] = [dx / n, dy / n];
  const back: Point = [tip[0] - ux * size, tip[1] - uy * size];
  const w = size * 0.45;
  return `<polygon points="${round(tip[0])},${round(tip[1])} ${round(back[0] - uy * w)},${round(back[1] + ux * w)} ${round(back[0] + uy * w)},${round(back[1] - ux * w)}" fill="currentColor" stroke="none"/>`;
}
const arrow = (a: Point, b: Point, size = 8) => `${line(a, b)}${head(b, b[0] - a[0], b[1] - a[1], size)}`;
/** cross draws a sign of a magnetic field into the page; dot one out of it. */
const cross = (at: Point) =>
  `<g stroke-width="1" stroke-opacity="0.6">${line([at[0] - 3.5, at[1] - 3.5], [at[0] + 3.5, at[1] + 3.5])}${line([at[0] - 3.5, at[1] + 3.5], [at[0] + 3.5, at[1] - 3.5])}</g>`;
const dot = (at: Point, r = 2) => `<circle cx="${round(at[0])}" cy="${round(at[1])}" r="${r}" fill="currentColor" stroke="none"/>`;
/** field fills a screen rectangle with × or · signs, leaving out those `skip` rejects. */
function field(x0: number, y0: number, x1: number, y1: number, into: boolean, skip: (p: Point) => boolean = () => false): string {
  let out = "";
  for (let x = x0 + 13; x < x1; x += 26)
    for (let y = y0 + 13; y < y1; y += 26) {
      const p: Point = [x, y];
      if (!skip(p)) out += into ? cross(p) : `<g fill-opacity="0.6">${dot(p, 1.8)}</g>`;
    }
  return out;
}

// ---------------------------------------------------------------- energy levels

/** Level is one energy level of an atom: its quantum number, its energy in eV and how the drawing writes the energy. */
export interface Level {
  readonly n: number | "∞";
  readonly energy: number;
  readonly text: string;
}

/** Transition is a jump between two levels, given by their quantum numbers; downward jumps give out light. */
export interface Transition {
  readonly from: number | "∞";
  readonly to: number | "∞";
  readonly accent?: boolean;
  readonly label?: string;
}

/** hydrogenLevels are the levels of hydrogen from n = 1 to `top`, and the level at infinity, with E₁ = −13.6 eV. */
export function hydrogenLevels(top = 5): Level[] {
  const levels: Level[] = [];
  for (let n = 1; n <= top; n++) {
    const e = -13.6 / (n * n);
    levels.push({ n, energy: e, text: `${String(Math.round(e * 100) / 100).replace("-", "−")}` });
  }
  levels.push({ n: "∞", energy: 0, text: "0" });
  return levels;
}

/**
 * energyLevels draws an energy level diagram: horizontal lines with the quantum number on the left and the energy in eV
 * on the right, and arrows for the transitions. Heights grow with the square root of the depth below zero, which keeps
 * the crowded upper levels apart while keeping their order; the drawing is not to scale.
 */
export function energyLevels(levels: readonly Level[], transitions: readonly Transition[] = []): string {
  const lowest = Math.min(...levels.map((l) => l.energy));
  const highest = Math.max(...levels.map((l) => l.energy));
  const [top, bottom] = [30, 250];
  const depth = (e: number) => Math.sqrt((highest - e) / (highest - lowest));
  const y = (e: number) => round(top + depth(e) * (bottom - top));
  const [x0, x1] = [46, 250];
  let out = `<g stroke-width="1.3">`;
  for (const l of levels) out += line([x0, y(l.energy)], [x1, y(l.energy)], l.n === "∞" ? ' stroke-dasharray="5 4"' : "");
  out += "</g>";
  out += text([x0 - 8, 14], "n", "end", 12) + text([x1 + 8, 14], "E/eV", "start", 12);
  // Close levels near the top keep their labels at least 14 apart, moved up from the bottom.
  let room = Infinity;
  for (const l of [...levels].sort((p, q) => p.energy - q.energy)) {
    const ly = Math.min(y(l.energy), room - 14);
    room = ly;
    out += text([x0 - 8, ly + 4], String(l.n), "end", 12);
    out += text([x1 + 8, ly + 4], l.text, "start", 12);
  }
  const at = (n: number | "∞") => levels.find((l) => l.n === n)?.energy ?? 0;
  const step = transitions.length > 1 ? Math.min(34, (x1 - x0 - 40) / (transitions.length - 1)) : 0;
  transitions.forEach((tr, i) => {
    const x = x0 + 26 + i * step;
    const [a, b] = [y(at(tr.from)), y(at(tr.to))];
    out += `<g${tr.accent === false ? "" : ' class="accent"'} stroke-width="1.6">${arrow([x, a], [x, b])}</g>`;
    if (tr.label) out += text([x + 4, (a + b) / 2 + 4], tr.label, "start", 11);
  });
  return svg(330, 266, out);
}

// ---------------------------------------------------------------- blackbody radiation

/** blackbodyCurves draws the radiated intensity of a black body against wavelength at several temperatures, labelled by `labels`, the peaks moving to shorter wavelengths as it gets hotter. */
export function blackbodyCurves(kelvins: readonly number[], labels: readonly string[]): string {
  // Planck's law, in units that give a peak near 1 for the hottest body; hc/k = 14 388 µm·K.
  const planck = (lam: number, T: number) => 1 / lam ** 5 / (Math.exp(14388 / (lam * T)) - 1);
  const hottest = Math.max(...kelvins);
  const peak = planck(2898 / hottest, hottest);
  const xMax = 6;
  const marks = kelvins.flatMap((T, i) => {
    const points: Point[] = [];
    for (let k = 1; k <= 120; k++) {
      const lam = (k / 120) * xMax * 0.96;
      points.push([lam, (planck(lam, T) / peak) * 0.95]);
    }
    const top = 2898 / T;
    return [
      { kind: "line" as const, points, ...(i === 0 && { accent: true }) },
      { kind: "label" as const, at: [top, (planck(top, T) / peak) * 0.95] as Point, text: labels[i] ?? "", dir: "ne" as const },
    ];
  });
  return graph({ xMax, xStep: 1, yMin: 0, yMax: 1.1, yStep: 0.2, xName: "λ/µm", yName: "M", yLabelEvery: 100 }, marks);
}

// ---------------------------------------------------------------- photocurrent

/** PhotoCurve is one photocurrent curve: the stopping voltage where the current starts, the saturation current and a label. */
export interface PhotoCurve {
  readonly stop: number;
  readonly saturation: number;
  readonly label?: string;
}

/**
 * photocurrent draws the current through a photocell against the voltage across it: each curve starts at minus its
 * stopping voltage, rises and levels off at its saturation current. The axes carry no numbers; `stops` names the
 * stopping voltages and `levels` the saturation currents on the axes.
 */
export function photocurrent(
  curves: readonly PhotoCurve[],
  names: { readonly stops?: readonly string[]; readonly levels?: readonly string[] } = {},
): string {
  const uMax = Math.max(...curves.map((c) => c.stop)) * 2.6;
  const iMax = Math.max(...curves.map((c) => c.saturation)) * 1.3;
  const [ox, oy] = [130, 190];
  const [w, h] = [170, 160];
  const sx = (u: number) => round(ox + (u / uMax) * w);
  const sy = (i: number) => round(oy - (i / iMax) * h);
  const left = ox - (w * Math.max(...curves.map((c) => c.stop)) * 1.3) / uMax;
  let out = arrow([left, oy], [ox + w + 16, oy]) + arrow([ox, oy + 10], [ox, oy - h - 16]);
  out += text([ox + w + 20, oy + 4], "U", "start") + text([ox + 8, oy - h - 10], "I", "start") + text([ox + 8, oy + 16], "O", "start", 12);
  // A name such as −U_a is written with its subscript lowered.
  const sub = (name: string) => name.replace(/_(\w+)/, '<tspan font-size="9" dy="3">$1</tspan>');
  // Curves that level off together have their labels one above and one below the line.
  const labelled: number[] = [];
  curves.forEach((c, k) => {
    const pts: Point[] = [];
    const knee = c.stop * 1.2;
    for (let j = 0; j <= 40; j++) {
      const u = -c.stop + ((knee + c.stop + uMax * 0.85 - knee) * j) / 40;
      const s = Math.min(1, (u + c.stop) / (knee + c.stop));
      pts.push([sx(u), sy(c.saturation * (1 - (1 - s) ** 2))]);
    }
    out += polyline(pts, `${k === 0 ? ' class="accent"' : ""} stroke-width="1.8"`);
    if (c.label) {
      const last = pts[pts.length - 1] as Point;
      const clash = labelled.some((y) => Math.abs(y - last[1]) < 12);
      labelled.push(last[1]);
      out += text([last[0] + 4, clash ? last[1] + 16 : last[1] - 6], c.label, "start", 12);
    }
    const stop = names.stops?.[k];
    if (stop) out += text([sx(-c.stop), oy + 17 + 14 * (k % 2)], sub(stop), "middle", 12);
    const level = names.levels?.[k];
    if (level)
      out +=
        line([ox, sy(c.saturation)], [sx(knee), sy(c.saturation)], ' stroke-dasharray="4 3" stroke-width="1"') +
        text([ox - 6, sy(c.saturation) + 4], sub(level), "end", 12);
  });
  return svg(340, 236, out);
}

// ---------------------------------------------------------------- α, β and γ in fields

/** RayField is the field the rays of a radioactive source cross: magnetic into or out of the page, or electric to the right or left. */
export type RayField = "in" | "out" | "right" | "left";

/**
 * decayTracks draws the three kinds of ray from a source in a lead block at the bottom, going up through a field: γ goes
 * straight, α and β bend opposite ways, β more sharply. `names` labels the tracks of α, β and γ, Greek letters by
 * default, or numbers for a problem that asks which is which.
 */
export function decayTracks(kind: RayField, names: readonly [string, string, string] = ["α", "β", "γ"]): string {
  const [W, H] = [300, 260];
  const source: Point = [150, 222];
  let out = "";
  if (kind === "in" || kind === "out") out += field(20, 20, 280, 205, kind === "in", (p) => Math.abs(p[0] - 150) < 8);
  else {
    const plus = kind === "right" ? "left" : "right";
    out += `<g stroke-width="3">${line([24, 24], [24, 200])}${line([276, 24], [276, 200])}</g>`;
    out += text([plus === "left" ? 12 : 288, 116], "+") + text([plus === "left" ? 288 : 12, 116], "−");
    const ux = kind === "right" ? 1 : -1;
    out += `<g stroke-width="0.9" stroke-opacity="0.55">`;
    for (const yy of [44, 112, 180]) out += line([30, yy], [270, yy]) + head([150 + ux * 110, yy], ux, 0, 6);
    out += "</g>";
  }
  // Positive α bends left in a field into the page, since F = qv × B; an electric field pushes it along the field.
  const alphaLeft = kind === "in" || kind === "left";
  const s = alphaLeft ? -1 : 1;
  const magnetic = kind === "in" || kind === "out";
  // A track bends `side` ways: a circle of radius `bend` in a magnetic field, a parabola in an electric one.
  const track = (bend: number, side: number): Point[] => {
    const pts: Point[] = [];
    for (let j = 0; j <= 60; j++) {
      const up = (j / 60) * 175;
      if (magnetic && up >= bend) break;
      const off = magnetic ? bend - Math.sqrt(bend * bend - up * up) : (up * up) / bend;
      const p: Point = [source[0] + side * off, source[1] - 12 - up];
      if (p[0] < 32 || p[0] > 268) break;
      pts.push(p);
    }
    return pts;
  };
  const alpha = track(magnetic ? 420 : 520, s);
  const beta = track(magnetic ? 130 : 110, -s);
  const gamma: Point[] = [
    [source[0], source[1] - 12],
    [source[0], 26],
  ];
  const end = (ps: readonly Point[]) => ps[ps.length - 1] as Point;
  const tip = (ps: readonly Point[]) => {
    const a = ps[ps.length - 2] as Point;
    const b = end(ps);
    return head(b, b[0] - a[0], b[1] - a[1], 7);
  };
  for (const [ps, name] of [
    [alpha, names[0]],
    [beta, names[1]],
    [gamma, names[2]],
  ] as const) {
    out += `<g class="accent" stroke-width="1.6">${polyline(ps)}${tip(ps)}</g>`;
    const e = end(ps);
    out += text([e[0] + (e[0] < 150 ? -10 : e[0] > 150 ? 10 : 12), e[1] + 4], name, e[0] < 150 ? "end" : "start");
  }
  out += `<rect x="${source[0] - 18}" y="${source[1] - 12}" width="36" height="26" fill="currentColor" fill-opacity="0.25"/>`;
  out += dot([source[0], source[1] - 2], 2.5);
  return svg(W, H, out);
}

/** CirclesView is a nucleus at rest in a magnetic field that decays, its two products circling in tracks tangent at the point of the decay. */
export interface CirclesView {
  /** kind is the decay: α gives two circles touching from outside, β two circles one inside the other. */
  readonly kind: "alpha" | "beta";
  readonly field: "in" | "out";
  /** ratio is the larger radius over the smaller, drawn exactly up to 8 and smaller circles kept visible beyond. */
  readonly ratio: number;
  /** names label the larger and the smaller circle. */
  readonly names?: readonly [string, string];
}

/** decayCircles draws the tracks of the two products of a nucleus that decays at rest in a magnetic field. */
export function decayCircles(view: CirclesView): string {
  const P: Point = [160, 130];
  const big = 90;
  const small = Math.max(big / view.ratio, 12);
  // The tracks touch at P, where both products start moving along the vertical, in opposite directions.
  const bigC: Point = [P[0] - big, P[1]];
  const smallC: Point = view.kind === "alpha" ? [P[0] + small, P[1]] : [P[0] - small, P[1]];
  // No field mark is drawn over the names written above the tracks.
  const names: Point[] = [
    [bigC[0], bigC[1] - big - 10],
    [smallC[0], smallC[1] - small - 10],
  ];
  let out = field(10, 10, 310, 250, view.field === "in", (p) =>
    names.some((q) => Math.abs(p[0] - q[0]) < 14 && Math.abs(p[1] - q[1]) < 13),
  );
  const circle = (c: Point, r: number) => `<circle cx="${round(c[0])}" cy="${round(c[1])}" r="${round(r)}"/>`;
  out += `<g class="accent" stroke-width="1.6">${circle(bigC, big)}${circle(smallC, small)}</g>`;
  out += dot(P, 3) + (view.kind === "alpha" ? text([P[0] - 6, P[1] + 16], "P", "end", 12) : text([P[0] + 6, P[1] + 16], "P", "start", 12));
  const [nb, ns] = view.names ?? ["1", "2"];
  out += text([bigC[0], bigC[1] - big - 6], nb);
  out += text([smallC[0], smallC[1] - small - 6], ns);
  return svg(320, 260, out);
}
