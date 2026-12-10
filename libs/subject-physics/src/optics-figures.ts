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
  /** distances labels the object distance (from the object to the lens) and, with `rays`, the image distance, beneath the axis; a virtual image's distance goes above. */
  readonly distances?: { readonly u?: string; readonly v?: string };
}

/** dimension draws a double-headed measuring arrow from x1 to x2 at height y with its label under it, or over it when `above`. */
function dimension(x1: number, x2: number, y: number, label: string, above = false): string {
  const [a, b] = x1 < x2 ? [x1, x2] : [x2, x1];
  return `<g class="result" stroke-width="1.2">${line([a + 8, y], [b - 8, y])}${head([b, y], [a, y])}${head([a, y], [b, y])}</g>${text([(a + b) / 2, above ? y - 6 : y + 16], label)}`;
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
  const dims = [
    options.distances?.u !== undefined ? dimension(x(-u), cx, 208, options.distances.u) : "",
    options.rays && options.distances?.v !== undefined
      ? virtual
        ? dimension(x(v), cx, 24, options.distances.v, true)
        : dimension(cx, x(v), 208, options.distances.v)
      : "",
  ].join("");
  return svg(350, dims ? 240 : 230, `${axisLine}${lens}${foci}${object}${rays}${dims}`);
}

/**
 * concaveLens draws a diverging lens on its principal axis with its foci F, an object as an upright arrow at distance
 * `u` from the lens, focal length `f` (a positive number) in the same units; with `rays`, the ray parallel to the axis
 * that leaves the lens as if it came from the near focus (traced back dashed), the ray through the optical centre that
 * goes straight on, and the virtual, upright, smaller image where the dashed line meets it.
 */
export function concaveLens(u: number, f: number, options: LensOptions = {}): string {
  const cx = 210;
  const axis = 115;
  const v = -(u * f) / (u + f);
  const k = 170 / Math.max(u, f);
  const x = (d: number) => cx + d * k;
  const h = 54;
  const tip: Point = [x(-u), axis - h];
  const lens = `<path d="M${cx - 9},${axis - 78} L${cx + 9},${axis - 78} Q${cx + 2},${axis} ${cx + 9},${axis + 78} L${cx - 9},${axis + 78} Q${cx - 2},${axis} ${cx - 9},${axis - 78} Z" fill="currentColor" fill-opacity="0.08"/>`;
  const axisLine = line([8, axis], [342, axis], ' stroke-width="1"');
  const point = (d: number, label: string) =>
    `<circle cx="${round(x(d))}" cy="${axis}" r="2.5" fill="currentColor" stroke="none"/>${text([x(d), axis + 18], label)}`;
  const foci = `${point(-f, "F")}${x(f) < 340 ? point(f, "F") : ""}${text([cx + 12, axis + 18], "O", "start")}`;
  const object = `<g class="accent" stroke-width="2">${line([tip[0], axis], [tip[0], tip[1] + 9])}${head([tip[0], axis], tip)}</g>`;
  let rays = "";
  if (options.rays) {
    const m = -v / u;
    const imageTip: Point = [x(v), axis - h * m];
    const atLens: Point = [cx, tip[1]];
    const near: Point = [x(-f), axis];
    const far = 340;
    const along = (a: Point, b: Point, toX: number): Point => [toX, a[1] + ((b[1] - a[1]) * (toX - a[0])) / (b[0] - a[0])];
    rays = [
      ray(tip, atLens, "action"),
      ray(atLens, along(near, atLens, far), "action"),
      line(near, atLens, dashed),
      ray(tip, along(tip, [cx, axis], far), "action"),
      `<g stroke-width="1.6" stroke-dasharray="5 4">${line([imageTip[0], axis], [imageTip[0], imageTip[1] + 9])}</g>${head([imageTip[0], axis], imageTip)}`,
    ].join("");
  }
  const dims = [
    options.distances?.u !== undefined ? dimension(x(-u), cx, 208, options.distances.u) : "",
    options.rays && options.distances?.v !== undefined ? dimension(x(v), cx, 24, options.distances.v, true) : "",
  ].join("");
  return svg(350, dims ? 240 : 230, `${axisLine}${lens}${foci}${object}${rays}${dims}`);
}

/** RefractionOptions describes light crossing a flat boundary from the upper medium into the lower. */
export interface RefractionOptions {
  /** incidence is the angle of incidence in degrees, in the upper medium. */
  readonly incidence: number;
  /** refraction is the angle of refraction in degrees; leave it out for total internal reflection, when no ray goes on. */
  readonly refraction?: number;
  /** upper and lower name the two media, written at the left on their sides of the boundary. */
  readonly upper: string;
  readonly lower: string;
  /** denser is the optically denser medium, shaded. */
  readonly denser: "upper" | "lower";
  /** reflected draws the reflected ray; it is always drawn when there is no refracted ray. */
  readonly reflected?: boolean;
  /** incidentOnly draws only the incident ray, for a problem that asks what becomes of it. */
  readonly incidentOnly?: boolean;
  /** labels name the angles; an angle left out is not marked. */
  readonly labels?: { readonly incident?: string; readonly refracted?: string; readonly reflected?: string };
}

/**
 * refraction draws light crossing a level boundary at O: the denser medium shaded, the normal dashed, the incident ray
 * coming down from the upper left at its angle to the normal, the refracted ray going on into the lower right at its
 * angle, both to scale, and the reflected ray when asked for or when the light is totally reflected.
 */
export function refraction(options: RefractionOptions): string {
  const o: Point = [170, 120];
  const len = 105;
  const i = options.incidence;
  const r = options.refraction;
  const labels = options.labels ?? {};
  const shade =
    options.denser === "upper"
      ? `<rect x="10" y="10" width="320" height="110" fill="currentColor" fill-opacity="0.08" stroke="none"/>`
      : `<rect x="10" y="120" width="320" height="110" fill="currentColor" fill-opacity="0.08" stroke="none"/>`;
  const boundary = line([10, 120], [330, 120], ' stroke-width="1.6"');
  const normal = line([170, 14], [170, 226], dashed);
  const from: Point = [o[0] - len * Math.sin(rad(i)), o[1] - len * Math.cos(rad(i))];
  const showReflected = !options.incidentOnly && (options.reflected || r === undefined);
  const parts = [shade, boundary, normal, ray(from, o)];
  if (r !== undefined && !options.incidentOnly) parts.push(ray(o, [o[0] + len * Math.sin(rad(r)), o[1] + len * Math.cos(rad(r))]));
  if (showReflected)
    parts.push(ray(o, [o[0] + len * Math.sin(rad(i)), o[1] - len * Math.cos(rad(i))], r === undefined ? "accent" : "result"));
  if (labels.incident !== undefined) parts.push(arc(o, 32, 90, 90 + i, labels.incident));
  if (labels.refracted !== undefined && r !== undefined && !options.incidentOnly) parts.push(arc(o, 32, -90, r - 90, labels.refracted));
  if (labels.reflected !== undefined && showReflected) parts.push(arc(o, 32, 90 - i, 90, labels.reflected));
  parts.push(text([20, 108], options.upper, "start"), text([20, 142], options.lower, "start"), text([178, 26], "N", "start"));
  return svg(340, 240, parts.join(""));
}

/** BlockOptions describes light at the flat face of a glass block: the angle it is refracted out at, or none for total internal reflection, and the labels of the angles. */
export interface BlockOptions {
  /** refraction is the angle in degrees the light leaves at, in the air; leave it out for total internal reflection. */
  readonly refraction?: number;
  /** incidentOnly draws the ray only as far as the face where it is refracted or reflected, for a problem that asks which. */
  readonly incidentOnly?: boolean;
  readonly labels?: { readonly incident?: string; readonly refracted?: string; readonly reflected?: string; readonly apex?: string };
}

/**
 * semicircularBlock draws a semicircular glass block with its flat face level on top and its centre O; a ray aimed at O
 * enters the curved face along a radius without bending and meets the flat face at `incidence` degrees to the normal.
 * It leaves into the air at the angle given, to scale, or with none given is totally reflected back to the curved face
 * and out along a radius.
 */
export function semicircularBlock(incidence: number, options: BlockOptions = {}): string {
  const o: Point = [170, 70];
  const R = 120;
  const a = incidence;
  const labels = options.labels ?? {};
  const block = `<path d="M${o[0] - R},${o[1]} A${R},${R} 0 0 0 ${o[0] + R},${o[1]} Z" fill="currentColor" fill-opacity="0.08" stroke-width="1.6"/>`;
  const normal = line([o[0], 12], [o[0], o[1] + R + 10], dashed);
  const dir = (deg: number, k: number): Point => [o[0] + k * Math.cos(rad(deg)), o[1] - k * Math.sin(rad(deg))];
  const parts = [block, normal, ray(dir(270 - a, R + 35), o)];
  if (options.incidentOnly) {
    // Only the incoming ray.
  } else if (options.refraction !== undefined) {
    const r = options.refraction;
    parts.push(ray(o, dir(90 - r, 70)));
    if (labels.refracted !== undefined) parts.push(arc(o, 30, 90 - r, 90, labels.refracted));
  } else {
    parts.push(ray(o, dir(270 + a, R + 35), "accent"));
    if (labels.reflected !== undefined) parts.push(arc(o, 40, 270, 270 + a, labels.reflected));
  }
  if (labels.incident !== undefined) parts.push(arc(o, 40, 270 - a, 270, labels.incident));
  parts.push(text([o[0] - 8, o[1] - 6], "O", "end"));
  return svg(340, 230, parts.join(""));
}

/**
 * prism draws a right-angled glass prism with the right angle at the lower left and the angle `apex` (degrees, at most
 * 55) at the top. A ray comes in level from the left, enters the upright face along its normal without bending and
 * meets the slanting face at an angle of incidence equal to the apex angle. It leaves into the air at the angle given,
 * to scale, bent towards the base, or with none given is totally reflected towards the base.
 */
export function prism(apex: number, options: BlockOptions = {}): string {
  const a = rad(apex);
  const labels = options.labels ?? {};
  const ab = Math.min(170, 190 / Math.tan(a));
  const A: Point = [90, 25];
  const B: Point = [90, 25 + ab];
  const C: Point = [90 + ab * Math.tan(a), 25 + ab];
  const shape = `<polygon points="${[A, B, C].map((q) => `${round(q[0])},${round(q[1])}`).join(" ")}" fill="currentColor" fill-opacity="0.08" stroke-width="1.6"/>`;
  const y = A[1] + 0.55 * ab;
  const P: Point = [A[0] + 0.55 * ab * Math.tan(a), y];
  const n: Point = [Math.cos(a), -Math.sin(a)];
  const normal = line([P[0] - 45 * n[0], P[1] - 45 * n[1]], [P[0] + 50 * n[0], P[1] + 50 * n[1]], dashed);
  const parts = [shape, normal, ray([20, y], [A[0], y]), ray([A[0], y], P)];
  if (options.incidentOnly) {
    // Only the incoming ray.
  } else if (options.refraction !== undefined) {
    const r = rad(options.refraction);
    parts.push(ray(P, [P[0] + 85 * Math.cos(r - a), P[1] + 85 * Math.sin(r - a)]));
    if (labels.refracted !== undefined) parts.push(arc(P, 30, apex - options.refraction, apex, labels.refracted));
  } else {
    const d: Point = [-Math.cos(2 * a), Math.sin(2 * a)];
    const toBase = (B[1] - P[1]) / d[1];
    const toLeft = d[0] < 0 ? (A[0] - P[0]) / d[0] : Number.POSITIVE_INFINITY;
    const k = Math.min(toBase, toLeft);
    const Q: Point = [P[0] + k * d[0], P[1] + k * d[1]];
    parts.push(ray(P, Q, "accent"));
    // Leaving through the base square on, at an apex of 45°, the ray goes straight on.
    if (Math.abs(apex - 45) < 1e-9 && k === toBase) parts.push(ray(Q, [Q[0], Q[1] + 30], "accent"));
    if (labels.reflected !== undefined) parts.push(arc(P, 30, 180 + apex, 180 + 2 * apex, labels.reflected));
  }
  if (labels.incident !== undefined) parts.push(arc(P, 30, 180, 180 + apex, labels.incident));
  if (labels.apex !== undefined) parts.push(arc(A, 22, 270, 270 + apex, labels.apex));
  parts.push(text([A[0] - 8, A[1] + 4], "A", "end"), text([B[0] - 8, B[1] + 4], "B", "end"), text([C[0] + 8, C[1] + 4], "C", "start"));
  return svg(360, Math.max(230, B[1] + 50), parts.join(""));
}

/** SlitLabels label a double-slit set-up: the slits' separation, the distance to the screen and the spacing of the bright fringes. */
export interface SlitLabels {
  readonly d?: string;
  readonly L?: string;
  readonly spacing?: string;
}

/**
 * doubleSlit draws a double-slit experiment from the side, not to scale: light coming from the left onto two narrow slits
 * S₁ and S₂, the screen at the right with its bright fringes marked evenly, the centre one level with the middle of the
 * slits, and the slits' separation d, the distance L to the screen and the spacing Δx between bright fringes measured.
 */
export function doubleSlit(labels: SlitLabels = {}): string {
  const mid = 110;
  const bx = 110;
  const sx = 300;
  const gap = 16;
  const barrier = [
    line([bx, 20], [bx, mid - gap - 3], ' stroke-width="3"'),
    line([bx, mid - gap + 3], [bx, mid + gap - 3], ' stroke-width="3"'),
    line([bx, mid + gap + 3], [bx, 200], ' stroke-width="3"'),
  ].join("");
  const light = [mid - 50, mid, mid + 50].map((yy) => ray([20, yy], [bx - 12, yy])).join("");
  const screen = line([sx, 20], [sx, 200], ' stroke-width="2.5"');
  const spacing = 26;
  const fringes = [-3, -2, -1, 0, 1, 2, 3]
    .map((k) => `<g class="accent" stroke-width="4">${line([sx + 4, mid + k * spacing], [sx + 16, mid + k * spacing])}</g>`)
    .join("");
  const paths = [mid - gap, mid + gap].map((yy) => line([bx, yy], [sx, mid - spacing], ' stroke-width="1" stroke-opacity="0.6"')).join("");
  const parts = [
    barrier,
    light,
    screen,
    fringes,
    paths,
    line([bx, mid], [sx, mid], dashed),
    text([bx - 6, mid - gap - 6], "S₁", "end"),
    text([bx - 6, mid + gap + 14], "S₂", "end"),
  ];
  if (labels.d !== undefined) parts.push(text([bx + 8, mid + 5], labels.d, "start"));
  if (labels.L !== undefined) parts.push(dimension(bx, sx, 218, labels.L));
  if (labels.spacing !== undefined)
    parts.push(
      `<g class="result" stroke-width="1.2">${line([sx + 26, mid + 8], [sx + 26, mid + spacing - 8])}${head([sx + 26, mid + spacing], [sx + 26, mid])}${head([sx + 26, mid], [sx + 26, mid + spacing])}</g>`,
      text([sx + 32, mid + spacing / 2 + 5], labels.spacing, "start"),
    );
  return svg(370, labels.L !== undefined ? 245 : 215, parts.join(""));
}

/**
 * fringes draws the pattern of light on a screen as a strip of light and dark: `double` for the evenly spaced, equally
 * wide fringes of two slits, `single` for the diffraction of one slit, a bright centre twice as wide as the fainter
 * side fringes; the bright parts are drawn in the accent colour. `width` is the width of one fringe (for `single`, of a side fringe) as a fraction of the strip.
 */
export function fringes(kind: "double" | "single", width = 0.1): string {
  const [x0, x1] = [20, 320];
  const slices = 240;
  const intensity = (s: number) => {
    const u = (s - 0.5) / width;
    if (kind === "double") return Math.cos(Math.PI * u) ** 2;
    const b = Math.PI * u;
    return Math.abs(b) < 1e-9 ? 1 : (Math.sin(b) / b) ** 2;
  };
  const w = (x1 - x0) / slices;
  const body = Array.from({ length: slices }, (_, j) => {
    const i = intensity((j + 0.5) / slices);
    const value = kind === "single" ? Math.sqrt(i) : i;
    return `<rect x="${round(x0 + j * w)}" y="20" width="${round(w + 0.3)}" height="50" fill="currentColor" fill-opacity="${round(value * 0.85)}" stroke="none"/>`;
  }).join("");
  return svg(340, 90, `<g class="accent">${body}</g><rect x="${x0}" y="20" width="${x1 - x0}" height="50" stroke-width="1"/>`);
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
