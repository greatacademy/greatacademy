import type { Point } from "@ga/subject-math";

const round = (x: number) => Math.round(x * 100) / 100;
const rad = (a: number) => (a * Math.PI) / 180;
const svg = (w: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" font-size="13" text-anchor="middle">${body}</svg>`;
const text = (at: Point, s: string, anchor = "middle") =>
  `<text x="${round(at[0])}" y="${round(at[1])}" stroke="none" fill="currentColor" text-anchor="${anchor}">${s}</text>`;
const line = (a: Point, b: Point, extra = "") =>
  `<line x1="${round(a[0])}" y1="${round(a[1])}" x2="${round(b[0])}" y2="${round(b[1])}"${extra}/>`;
const dashed = ' stroke-dasharray="5 4" stroke-width="1"';

/** head draws a filled arrowhead at the point `at` pointing from `from` towards `at`. */
function head(from: Point, at: Point): string {
  const len = Math.hypot(at[0] - from[0], at[1] - from[1]);
  const [dx, dy] = [(at[0] - from[0]) / len, (at[1] - from[1]) / len];
  const back: Point = [at[0] - dx * 9, at[1] - dy * 9];
  const ps: Point[] = [at, [back[0] - dy * 4, back[1] + dx * 4], [back[0] + dy * 4, back[1] - dx * 4]];
  return `<polygon points="${ps.map((p) => `${round(p[0])},${round(p[1])}`).join(" ")}" fill="currentColor" stroke="none"/>`;
}

/** ray draws a light ray from a to b with an arrowhead at its middle showing the way the light goes. */
function ray(a: Point, b: Point, cls = "accent"): string {
  const mid: Point = [(a[0] + b[0]) / 2 + (b[0] - a[0]) * 0.06, (a[1] + b[1]) / 2 + (b[1] - a[1]) * 0.06];
  return `<g class="${cls}" stroke-width="1.8">${line(a, b)}${head(a, mid)}</g>`;
}

/** arc draws an arc of radius r about c from screen direction a1 to a2 (degrees, counterclockwise from the right, y up), with a label beyond its middle. */
function arc(c: Point, r: number, a1: number, a2: number, label: string): string {
  const p = (a: number, k = r): Point => [c[0] + k * Math.cos(rad(a)), c[1] - k * Math.sin(rad(a))];
  const [s, e] = [p(a1), p(a2)];
  const sweep = a2 > a1 ? 0 : 1;
  const at = p((a1 + a2) / 2, r + 13);
  return `<path d="M${round(s[0])},${round(s[1])} A${r},${r} 0 0 ${sweep} ${round(e[0])},${round(e[1])}" stroke-width="1.1"/>${label ? text([at[0], at[1] + 4.5], label) : ""}`;
}

/** hatch draws the back of a mirror: short slanted strokes along a segment, on the side the normal (nx, ny) points to. */
function hatch(a: Point, b: Point, n: Point): string {
  const count = Math.max(2, Math.floor(Math.hypot(b[0] - a[0], b[1] - a[1]) / 12));
  return Array.from({ length: count + 1 }, (_, i) => {
    const p: Point = [a[0] + ((b[0] - a[0]) * i) / count, a[1] + ((b[1] - a[1]) * i) / count];
    const q: Point = [p[0] + n[0] * 8 - n[1] * 5, p[1] + n[1] * 8 + n[0] * 5];
    return line(p, q, ' stroke-width="1"');
  }).join("");
}

/** ReflectionLabels names the angles of a reflection figure; an angle left out is not marked. */
export interface ReflectionLabels {
  /** incident labels the angle of incidence, between the incident ray and the normal. */
  readonly incident?: string;
  /** reflected labels the angle of reflection, between the reflected ray and the normal. */
  readonly reflected?: string;
  /** glancing labels the angle between the incident ray and the mirror. */
  readonly glancing?: string;
  /** hideReflected leaves out the reflected ray, for a problem that asks where it goes. */
  readonly hideReflected?: boolean;
}

/**
 * reflection draws a ray reflected by a plane mirror: the mirror level with its back hatched, the normal dashed at the
 * point of incidence, the incident ray coming in from the upper left at `incidence` degrees to the normal, the
 * reflected ray leaving at the same angle on the other side, and the angles marked with the labels given.
 */
export function reflection(incidence: number, labels: ReflectionLabels = {}): string {
  const o: Point = [170, 160];
  const len = 125;
  const s = Math.sin(rad(incidence));
  const c = Math.cos(rad(incidence));
  const from: Point = [o[0] - len * s, o[1] - len * c];
  const to: Point = [o[0] + len * s, o[1] - len * c];
  const mirror = `${line([40, 160], [300, 160], ' stroke-width="2.5"')}${hatch([40, 160], [300, 160], [0, 1])}`;
  const normal = line(o, [170, 22], dashed);
  const marks = [
    labels.incident !== undefined ? arc(o, 34, 90, 90 + incidence, labels.incident) : "",
    labels.reflected !== undefined && !labels.hideReflected ? arc(o, 34, 90 - incidence, 90, labels.reflected) : "",
    labels.glancing !== undefined ? arc(o, 52, 90 + incidence, 180, labels.glancing) : "",
  ].join("");
  return svg(
    340,
    200,
    `${mirror}${normal}${ray(from, o)}${labels.hideReflected ? "" : ray(o, to)}${marks}${text([178, 34], "N", "start")}${text([170, 192], "O")}`,
  );
}

/** MirrorLabels labels a plane mirror figure: the distances of the object and of its image from the mirror, and the object's height. */
export interface MirrorLabels {
  readonly object: string;
  readonly image: string;
  readonly height?: string;
}

/**
 * planeMirror draws an object as an upright arrow in front of a plane mirror standing upright, and its virtual image
 * dashed behind the mirror at the same distance and of the same size, with the two distances labelled beneath.
 */
export function planeMirror(labels: MirrorLabels): string {
  const m = 170;
  const base = 150;
  const d = 105;
  const h = 70;
  const mirror = `${line([m, 30], [m, 170], ' stroke-width="2.5"')}${hatch([m, 30], [m, 170], [1, 0])}`;
  const object = `<g class="accent" stroke-width="2">${line([m - d, base], [m - d, base - h + 9])}${head([m - d, base], [m - d, base - h])}</g>`;
  const image = `<g stroke-width="1.6" stroke-dasharray="5 4">${line([m + d, base], [m + d, base - h + 9])}</g>${head([m + d, base], [m + d, base - h])}`;
  const ground = line([30, base], [310, base], ' stroke-width="1" stroke-opacity="0.5"');
  const dim = (x1: number, x2: number, label: string) =>
    `<g class="result" stroke-width="1.2">${line([x1 + 8, 172], [x2 - 8, 172])}${head([x2, 172], [x1, 172])}${head([x1, 172], [x2, 172])}</g>${text([(x1 + x2) / 2, 192], label)}`;
  const height = labels.height ? text([m - d - 10, base - h / 2 + 4.5], labels.height, "end") : "";
  return svg(340, 200, `${ground}${mirror}${object}${image}${dim(m - d, m, labels.object)}${dim(m, m + d, labels.image)}${height}`);
}

/** LensOptions chooses what a lens figure shows besides the lens, its axis, foci and the object. */
export interface LensOptions {
  /** rays draws the two principal rays from the tip of the object and the image they form. */
  readonly rays?: boolean;
}

/**
 * convexLens draws a converging lens on its principal axis with its foci F and the points 2F on both sides, an object
 * as an upright arrow at distance `u` from the lens, focal length `f` in the same units; with `rays`, the ray parallel
 * to the axis that is bent through the far focus and the ray through the optical centre that goes straight on, and the
 * image where they meet: real and inverted beyond the lens, or, for an object inside the focal length, virtual and upright
 * on the object's side, where the rays extended backwards (dashed) meet.
 */
export function convexLens(u: number, f: number, options: LensOptions = {}): string {
  const cx = 175;
  const axis = 115;
  const v = (u * f) / (u - f);
  const virtual = v < 0;
  const reach = Math.max(u, 2 * f, options.rays ? Math.min(Math.abs(v), 4 * f) : 0);
  const k = 145 / reach;
  const x = (d: number) => cx + d * k;
  const h = 36;
  const tip: Point = [x(-u), axis - h];
  const lens = `<ellipse cx="${cx}" cy="${axis}" rx="7" ry="78" fill="currentColor" fill-opacity="0.08"/>`;
  const axisLine = line([8, axis], [342, axis], ' stroke-width="1"');
  const point = (d: number, label: string) =>
    `<circle cx="${round(x(d))}" cy="${axis}" r="2.5" fill="currentColor" stroke="none"/>${text([x(d), axis + 18], label)}`;
  const foci = `${point(-f, "F")}${point(f, "F")}${point(-2 * f, "2F")}${point(2 * f, "2F")}${text([cx + 10, axis + 18], "O", "start")}`;
  const object = `<g class="accent" stroke-width="2">${line([tip[0], axis], [tip[0], tip[1] + 9])}${head([tip[0], axis], tip)}</g>`;
  let rays = "";
  if (options.rays) {
    const m = -v / u;
    const imageTip: Point = [x(v), axis - h * m];
    const atLens: Point = [cx, tip[1]];
    const focus: Point = [x(f), axis];
    const far = 340;
    const along = (a: Point, b: Point, toX: number): Point => [toX, a[1] + ((b[1] - a[1]) * (toX - a[0])) / (b[0] - a[0])];
    const imageArrow = virtual
      ? `<g stroke-width="1.6" stroke-dasharray="5 4">${line([imageTip[0], axis], [imageTip[0], imageTip[1] + 9])}</g>${head([imageTip[0], axis], imageTip)}`
      : `<g class="result" stroke-width="2">${line([imageTip[0], axis], [imageTip[0], imageTip[1] - 9])}${head([imageTip[0], axis], imageTip)}</g>`;
    if (virtual) {
      rays = [
        ray(tip, atLens, "action"),
        ray(atLens, along(atLens, focus, far), "action"),
        line(atLens, imageTip, dashed),
        ray(tip, along(tip, [cx, axis], far), "action"),
        line(tip, imageTip, dashed),
        imageArrow,
      ].join("");
    } else {
      const end = Math.min(far, imageTip[0] + 30);
      rays = [
        ray(tip, atLens, "action"),
        ray(atLens, along(atLens, focus, end), "action"),
        ray(tip, along(tip, [cx, axis], end), "action"),
        imageArrow,
      ].join("");
    }
  }
  return svg(350, 230, `${axisLine}${lens}${foci}${object}${rays}`);
}

/** Trace is one sound as an oscilloscope shows it: its label, its amplitude from 0 to 1, the waves across the screen, and the strengths of its overtones, which set its shape. */
export interface Trace {
  readonly label: string;
  readonly amplitude: number;
  readonly cycles: number;
  /** overtones are the relative strengths of the second, third and later harmonics; none gives a pure sine wave. */
  readonly overtones?: readonly number[];
}

/**
 * waveforms draws sounds as an oscilloscope shows them, one panel under another on the same time scale, each with its
 * label at the left and a dashed centre line: the height of a trace is its amplitude, and the number of waves across the
 * panel its frequency.
 */
export function waveforms(traces: readonly Trace[]): string {
  const panel = 80;
  const [x0, x1] = [50, 330];
  const body = traces
    .map((tr, i) => {
      const mid = 45 + i * panel;
      const extra = tr.overtones ?? [];
      const shape = (p: number) => Math.sin(p) + extra.reduce((s, a, k) => s + a * Math.sin((k + 2) * p), 0);
      let peak = 0;
      for (let j = 0; j <= 400; j++) peak = Math.max(peak, Math.abs(shape((j / 400) * 2 * Math.PI)));
      const points = Array.from({ length: 401 }, (_, j) => {
        const x = x0 + ((x1 - x0) * j) / 400;
        const y = mid - (tr.amplitude * 30 * shape((j / 400) * tr.cycles * 2 * Math.PI)) / peak;
        return `${round(x)},${round(y)}`;
      }).join(" ");
      return `${line([x0, mid], [x1, mid], dashed)}<polyline class="accent" points="${points}" stroke-width="1.6"/>${text([28, mid + 5], tr.label)}`;
    })
    .join("");
  return svg(350, 10 + traces.length * panel, body);
}
