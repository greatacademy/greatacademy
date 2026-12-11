import { type Point, type Tone, toneClass } from "@ga/subject-math";

/** ForceArrow is a force drawn as an arrow from a body: its direction in degrees counterclockwise from the right, its length in drawing units, and its label. */
export interface ForceArrow {
  readonly angle: number;
  readonly length: number;
  readonly label: string;
  readonly tone?: Tone;
  readonly accent?: boolean;
}

const round = (x: number) => Math.round(x * 100) / 100;
const rad = (a: number) => (a * Math.PI) / 180;
const svg = (w: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" font-size="13" text-anchor="middle">${body}</svg>`;
const text = (at: Point, s: string, anchor = "middle") =>
  `<text x="${round(at[0])}" y="${round(at[1])}" stroke="none" fill="currentColor" text-anchor="${anchor}">${s}</text>`;
const poly = (ps: readonly Point[]) => ps.map((p) => `${round(p[0])},${round(p[1])}`).join(" ");

/** arrow draws an arrow from a point in a direction (degrees counterclockwise from the right, y pointing up), labelled beyond its head. */
function arrow(from: Point, f: ForceArrow): string {
  const [dx, dy] = [Math.cos(rad(f.angle)), -Math.sin(rad(f.angle))];
  const tip: Point = [from[0] + dx * f.length, from[1] + dy * f.length];
  const back: Point = [tip[0] - dx * 9, tip[1] - dy * 9];
  const [nx, ny] = [-dy, dx];
  const head = poly([tip, [back[0] + nx * 4, back[1] + ny * 4], [back[0] - nx * 4, back[1] - ny * 4]]);
  const at: Point = [tip[0] + dx * 12, tip[1] + dy * 12 + 4.5];
  const anchor = dx > 0.4 ? "start" : dx < -0.4 ? "end" : "middle";
  const group = toneClass({ accent: f.accent ?? !f.tone, ...(f.tone && { tone: f.tone }) });
  return `<g${group} stroke-width="2"><line x1="${round(from[0])}" y1="${round(from[1])}" x2="${round(back[0])}" y2="${round(back[1])}"/><polygon points="${head}" fill="currentColor" stroke="none"/></g>${text([at[0] - (anchor === "start" ? 6 : anchor === "end" ? -6 : 0), at[1]], f.label, anchor)}`;
}

/**
 * forceDiagram draws a box with the forces on it as arrows: from its centre when it has no label, and from its edge,
 * clear of the label written inside it, when it has one.
 */
export function forceDiagram(forces: readonly ForceArrow[], label = ""): string {
  const c: Point = [170, 100];
  const box = `<rect x="145" y="82" width="50" height="36"/>${label ? text([170, 105], label) : ""}`;
  const dot = `<circle cx="${c[0]}" cy="${c[1]}" r="2.5" fill="currentColor" stroke="none"/>`;
  const start = (f: ForceArrow): Point => {
    if (!label) return c;
    const [dx, dy] = [Math.cos(rad(f.angle)), -Math.sin(rad(f.angle))];
    const k = Math.min(Math.abs(dx) > 1e-9 ? 25 / Math.abs(dx) : Infinity, Math.abs(dy) > 1e-9 ? 18 / Math.abs(dy) : Infinity);
    return [c[0] + dx * k, c[1] + dy * k];
  };
  return svg(340, 200, `${box}${forces.map((f) => arrow(start(f), f)).join("")}${label ? "" : dot}`);
}

/** SlopeForce is a force on a block on a slope, named by its direction relative to the slope. */
export interface SlopeForce {
  readonly along: "weight" | "normal" | "up" | "down";
  readonly label: string;
  readonly length?: number;
  readonly tone?: Tone;
}

/** slopeBlock places the block of `slope` on a slope of the given angle: its corners, its centre, and the directions along and out of the slope. */
function slopeBlock(angle: number) {
  const tan = Math.tan(rad(angle));
  const base = Math.min(230, 120 / tan);
  const foot: Point = [40, 175];
  const top: Point = [foot[0] + base, 175 - base * tan];
  const u: Point = [Math.cos(rad(angle)), -Math.sin(rad(angle))];
  const n: Point = [-Math.sin(rad(angle)), -Math.cos(rad(angle))];
  const along = 0.55 * Math.hypot(top[0] - foot[0], top[1] - foot[1]);
  const [w, h] = [46, 30];
  const p0: Point = [foot[0] + u[0] * (along - w / 2), foot[1] + u[1] * (along - w / 2)];
  const corners: Point[] = [
    p0,
    [p0[0] + u[0] * w, p0[1] + u[1] * w],
    [p0[0] + u[0] * w + n[0] * h, p0[1] + u[1] * w + n[1] * h],
    [p0[0] + n[0] * h, p0[1] + n[1] * h],
  ];
  const c: Point = [p0[0] + u[0] * (w / 2) + n[0] * (h / 2), p0[1] + u[1] * (w / 2) + n[1] * (h / 2)];
  return { u, n, p0, corners, c, h };
}

/** slope draws a block on a slope of the given angle, the angle marked at its foot with `angleLabel`, the forces on the block from its centre, and its label beside it. */
export function slope(angle: number, angleLabel: string, forces: readonly SlopeForce[] = [], blockLabel = ""): string {
  const tan = Math.tan(rad(angle));
  const base = Math.min(230, 120 / tan);
  const foot: Point = [40, 175];
  const corner: Point = [foot[0] + base, 175];
  const top: Point = [corner[0], 175 - base * tan];
  const ground = `<line x1="15" y1="175" x2="${round(corner[0] + 25)}" y2="175"/>`;
  const wedge = `<polygon points="${poly([foot, corner, top])}" fill="currentColor" fill-opacity="0.08"/>`;
  const r = 34;
  const arc = `<path d="M${foot[0] + r},175 A${r},${r} 0 0 0 ${round(foot[0] + r * Math.cos(rad(angle)))},${round(175 - r * Math.sin(rad(angle)))}" stroke-width="1.2"/>`;
  const mid = rad(angle / 2);
  // A small angle leaves no room beside its arc, so its label moves out along the ground to where the wedge is tall enough.
  const angleText =
    angle >= 28
      ? text([foot[0] + (r + 16) * Math.cos(mid) + 4, 175 - (r + 16) * Math.sin(mid) + 5], angleLabel)
      : text([foot[0] + Math.max(r + 16, 14 / Math.tan(rad(angle)) + 12), 172], angleLabel);
  const { u, n, p0, corners, c, h } = slopeBlock(angle);
  const block = `<polygon points="${poly(corners)}" fill="currentColor" fill-opacity="0.12"/>${blockLabel ? text([p0[0] + n[0] * (h + 12) - u[0] * 8, p0[1] + n[1] * (h + 12) - u[1] * 8 + 4.5], blockLabel, "end") : ""}`;
  const directions = { weight: 270, normal: 90 + angle, up: angle, down: 180 + angle };
  const arrows = forces
    .map((f) => {
      const length = f.length ?? 55;
      // The label under the weight's arrow would sit on the ground line, so it goes beside the arrowhead instead.
      const beside = f.along === "weight" && c[1] + length + 16.5 > 170 && c[1] + length + 16.5 < 187;
      const drawn = arrow(c, { angle: directions[f.along], length, label: beside ? "" : f.label, ...(f.tone && { tone: f.tone }) });
      return beside ? drawn + text([c[0] + 8, c[1] + length + 2], f.label, "start") : drawn;
    })
    .join("");
  return svg(320, 200, `${ground}${wedge}${arc}${angleText}${block}${arrows}`);
}

/** pulley draws a block on a level table tied by a string over a pulley at the table's edge to a hanging block, each with its label. */
export function pulley(tableLabel: string, hangingLabel: string): string {
  const table = `<rect x="20" y="100" width="200" height="8" fill="currentColor" fill-opacity="0.12"/><line x1="35" y1="108" x2="35" y2="190"/><line x1="205" y1="108" x2="205" y2="190"/>`;
  const block = `<rect x="70" y="64" width="64" height="36" fill="currentColor" fill-opacity="0.08"/>${text([102, 87], tableLabel)}`;
  const wheel = `<line x1="220" y1="104" x2="236" y2="86"/><circle cx="236" cy="86" r="12"/><circle cx="236" cy="86" r="2" fill="currentColor" stroke="none"/>`;
  const string = `<polyline points="134,74 236,74" stroke-width="1.2"/><polyline points="248,86 248,140" stroke-width="1.2"/>`;
  const hanging = `<rect x="230" y="140" width="36" height="32" fill="currentColor" fill-opacity="0.08"/>${text([275, 161], hangingLabel, "start")}`;
  return svg(330, 200, `${table}${block}${wheel}${string}${hanging}`);
}

/**
 * spring draws a spring hanging from a support with a block on its end; with `extension`, its natural end is marked by a
 * dashed line and the stretch, `drawn` units long, by a labelled double arrow.
 */
export function spring(blockLabel: string, extension?: string, drawn = 35): string {
  const support = `<line x1="100" y1="20" x2="200" y2="20" stroke-width="2"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => `<line x1="${105 + i * 10}" y1="20" x2="${97 + i * 10}" y2="12" stroke-width="1"/>`).join("")}`;
  const natural = 105;
  const end = extension ? natural + drawn : natural;
  const turns = 8;
  const top = 34;
  const zig: Point[] = [
    [150, 20],
    [150, top],
  ];
  for (let i = 0; i < turns; i++) zig.push([i % 2 === 0 ? 162 : 138, top + ((i + 0.5) * (end - 14 - top)) / turns]);
  zig.push([150, end - 14], [150, end]);
  const coil = `<polyline points="${poly(zig)}" stroke-width="1.4"/>`;
  const block = `<rect x="128" y="${end}" width="44" height="32" fill="currentColor" fill-opacity="0.12"/>${text([150, end + 21], blockLabel)}`;
  const mark = extension
    ? `<line x1="96" y1="${natural}" x2="128" y2="${natural}" stroke-dasharray="4 3" stroke-width="1"/><g class="result" stroke-width="1.6"><line x1="105" y1="${natural + 7}" x2="105" y2="${end - 7}"/><polygon points="105,${natural} 101,${natural + 8} 109,${natural + 8}" fill="currentColor" stroke="none"/><polygon points="105,${end} 101,${end - 8} 109,${end - 8}" fill="currentColor" stroke="none"/></g><line x1="96" y1="${end}" x2="128" y2="${end}" stroke-dasharray="4 3" stroke-width="1"/>${text([92, (natural + end) / 2 + 4.5], extension, "end")}`
    : "";
  return svg(300, Math.max(200, end + 44), `${support}${coil}${block}${mark}`);
}

/** Scene is a drawing of a body for a free-body diagram, with the point of the drawing its forces are drawn from. */
export interface Scene {
  readonly svg: string;
  readonly origin: Point;
}

const dotAt = (p: Point) => `<circle cx="${round(p[0])}" cy="${round(p[1])}" r="3" fill="currentColor" stroke="none"/>`;

/**
 * tableScene draws a block on a level table, its centre marked by a dot, with a rope pulling it at `rope` degrees above
 * the horizontal to the right when given, and an arrow of its motion, to the right or left, when it moves.
 */
export function tableScene(label: string, options: { readonly rope?: number; readonly moving?: "right" | "left" } = {}): Scene {
  const c: Point = [170, 122];
  const table = `<line x1="40" y1="140" x2="300" y2="140"/><path d="${[50, 80, 110, 140, 170, 200, 230, 260, 290].map((x) => `M${x},140 l-8,8`).join(" ")}" stroke-width="1"/>`;
  const block = `<rect x="140" y="104" width="60" height="36" fill="currentColor" fill-opacity="0.1"/>${text([195, 135], label, "end")}`;
  let rope = "";
  if (options.rope !== undefined) {
    const [dx, dy] = [Math.cos(rad(options.rope)), -Math.sin(rad(options.rope))];
    const k = Math.min(30 / Math.max(Math.abs(dx), 1e-9), 18 / Math.max(Math.abs(dy), 1e-9));
    const from: Point = [c[0] + dx * k, c[1] + dy * k];
    rope = `<line x1="${round(from[0])}" y1="${round(from[1])}" x2="${round(from[0] + dx * 95)}" y2="${round(from[1] + dy * 95)}" stroke-width="1.2" stroke-dasharray="1 0"/>`;
  }
  const motion = options.moving
    ? (() => {
        const x = options.moving === "right" ? 60 : 280;
        const s = options.moving === "right" ? 1 : -1;
        return `<g stroke-width="1.2"><line x1="${x}" y1="${86}" x2="${x + s * 34}" y2="86"/><polyline points="${x + s * 28},81 ${x + s * 34},86 ${x + s * 28},91"/></g>${text([x + s * 17, 78], "v")}`;
      })()
    : "";
  return { svg: svg(340, 220, `${table}${block}${rope}${motion}${dotAt(c)}`), origin: c };
}

/** slopeScene draws a block on a slope of the given angle, the angle marked with `angleLabel`, its centre marked by a dot. */
export function slopeScene(angle: number, angleLabel: string, blockLabel: string): Scene {
  const { c } = slopeBlock(angle);
  return { svg: slope(angle, angleLabel, [], blockLabel).replace(/<\/svg>$/, `${dotAt(c)}</svg>`), origin: c };
}

/**
 * stringsScene draws a block hanging from a ceiling by two strings tied to the middle of its top, the left one `left`
 * degrees from the vertical and the right one `right` degrees, each angle marked; its centre is marked by a dot.
 */
export function stringsScene(left: number, right: number, blockLabel: string): Scene {
  const knot: Point = [170, 126];
  const c: Point = [170, 143];
  // The strings reach the ceiling within the drawing however steep they are.
  const rise = Math.min(100, 140 / Math.tan(rad(Math.max(left, right))));
  const top = knot[1] - rise;
  const a: Point = [knot[0] - rise * Math.tan(rad(left)), top];
  const b: Point = [knot[0] + rise * Math.tan(rad(right)), top];
  const [x0, x1] = [Math.min(a[0], 150) - 30, Math.max(b[0], 190) + 30];
  const ceiling = `<line x1="${round(x0)}" y1="${round(top)}" x2="${round(x1)}" y2="${round(top)}" stroke-width="2"/><path d="${Array.from({ length: Math.floor((x1 - x0) / 12) }, (_, i) => `M${round(x0 + 6 + i * 12)},${round(top)} l-7,-7`).join(" ")}" stroke-width="1"/>`;
  const strings = `<line x1="${round(a[0])}" y1="${round(top)}" x2="${knot[0]}" y2="${knot[1]}" stroke-width="1.2"/><line x1="${round(b[0])}" y1="${round(top)}" x2="${knot[0]}" y2="${knot[1]}" stroke-width="1.2"/>`;
  // Each angle is marked where its string meets the ceiling, from a short plumb line, clear of the forces at the block.
  const r = 30;
  const mark = (at: Point, side: number, angle: number) => {
    const end: Point = [at[0] + side * r * Math.sin(rad(angle)), at[1] + r * Math.cos(rad(angle))];
    return `<line x1="${round(at[0])}" y1="${round(at[1])}" x2="${round(at[0])}" y2="${round(at[1] + r + 12)}" stroke-width="0.8" stroke-dasharray="3 3"/><path d="M${round(at[0])},${round(at[1] + r)} A${r},${r} 0 0 ${side < 0 ? 1 : 0} ${round(end[0])},${round(end[1])}" stroke-width="1"/>${text([at[0] - side * 4, at[1] + r + 4], `${angle}°`, side < 0 ? "start" : "end")}`;
  };
  const marks = `${mark(a, 1, left)}${mark(b, -1, right)}`;
  const block = `<rect x="150" y="126" width="40" height="34" fill="currentColor" fill-opacity="0.1"/>${text([198, 156], blockLabel, "start")}`;
  return { svg: svg(340, 230, `${ceiling}${strings}${marks}${block}${dotAt(c)}`), origin: c };
}

/** withForces draws forces as labelled arrows from a point of a drawing, as on the drawing of a scene for its solution. */
export function withForces(drawing: string, from: Point, forces: readonly ForceArrow[]): string {
  return drawing.replace(/<\/svg>$/, `${forces.map((f) => arrow(from, f)).join("")}</svg>`);
}
