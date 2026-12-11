import { type Compass, type Point, type Tone, toneClass } from "@ga/subject-math";

/**
 * GraphView is the window of a graph of one quantity against another, such as position against time: the horizontal
 * axis runs from 0 to xMax and the vertical from yMin to yMax, each with its own scale, grid step and axis name.
 */
export interface GraphView {
  readonly xMax: number;
  readonly xStep: number;
  readonly yMin: number;
  readonly yMax: number;
  readonly yStep: number;
  /** xName names the horizontal axis with its unit, such as "t/s". */
  readonly xName: string;
  /** yName names the vertical axis with its unit, such as "v/(m·s⁻¹)". */
  readonly yName: string;
  /** xLabelEvery and yLabelEvery number every so many grid lines, every one by default. */
  readonly xLabelEvery?: number;
  readonly yLabelEvery?: number;
}

/** GraphMark is one element of a graph. */
export type GraphMark =
  /** line draws a chain of points, the graph itself. */
  | { readonly kind: "line"; readonly points: readonly Point[]; readonly accent?: boolean; readonly tone?: Tone; readonly dashed?: boolean }
  /** area shades the polygon, such as the region under a velocity graph. */
  | { readonly kind: "area"; readonly points: readonly Point[]; readonly tone?: Tone }
  /** point draws a dot with an optional label. */
  | {
      readonly kind: "point";
      readonly at: Point;
      readonly label?: string;
      readonly dir?: Compass;
      readonly accent?: boolean;
      readonly tone?: Tone;
    }
  /** guide draws dashed lines from a point of the graph to both axes. */
  | { readonly kind: "guide"; readonly at: Point; readonly tone?: Tone }
  | { readonly kind: "label"; readonly at: Point; readonly text: string; readonly dir: Compass };

const width = 250;
const height = 170;
const left = 34;
const top = 24;
const bottom = 22;

const round = (x: number) => Math.round(x * 100) / 100;
const number = (v: number) => String(round(v)).replace("-", "−");

const offsets: Record<Compass, Point> = {
  n: [0, -1],
  ne: [0.71, -0.71],
  e: [1, 0],
  se: [0.71, 0.71],
  s: [0, 1],
  sw: [-0.71, 0.71],
  w: [-1, 0],
  nw: [-0.71, -0.71],
};

const anchors: Record<Compass, string> = { n: "middle", s: "middle", e: "start", ne: "start", se: "start", w: "end", nw: "end", sw: "end" };

/** graph draws a graph of one quantity against another as a self-contained SVG in `currentColor`, its axes ending in arrowheads. */
export function graph(view: GraphView, marks: readonly GraphMark[]): string {
  const { xMax, xStep, yMin, yMax, yStep } = view;
  const sx = (x: number) => round(left + (x / xMax) * width);
  const sy = (y: number) => round(top + ((yMax - y) / (yMax - yMin)) * height);
  const pts = (points: readonly Point[]) => points.map((p) => `${sx(p[0])},${sy(p[1])}`).join(" ");
  const style = (m: { accent?: boolean; tone?: Tone; dashed?: boolean }) => `${toneClass(m)}${m.dashed ? ' stroke-dasharray="6 4"' : ""}`;

  let grid = `<g stroke-width="0.6" stroke-opacity="0.2">`;
  let numbers = `<g stroke="none" fill="currentColor" font-size="10">`;
  const y0 = Math.min(Math.max(0, yMin), yMax);
  const xs = Math.floor(xMax / xStep + 1e-9);
  // An axis in the middle is crossed by the curves right at its ticks, so its numbers go along the bottom of the grid.
  const xNumbersAt = (yMin < 0 ? sy(yMin) : sy(y0)) + 13;
  for (let i = 1; i <= xs; i++) {
    const x = i * xStep;
    grid += `<line x1="${sx(x)}" y1="${sy(yMin)}" x2="${sx(x)}" y2="${sy(yMax)}"/>`;
    if (i % (view.xLabelEvery ?? 1) === 0) numbers += `<text x="${sx(x)}" y="${xNumbersAt}">${number(x)}</text>`;
  }
  const first = Math.ceil(yMin / yStep - 1e-9);
  const last = Math.floor(yMax / yStep + 1e-9);
  for (let i = first; i <= last; i++) {
    const y = i * yStep;
    grid += `<line x1="${sx(0)}" y1="${sy(y)}" x2="${sx(xMax)}" y2="${sy(y)}"/>`;
    if (i !== 0 && i % (view.yLabelEvery ?? 1) === 0)
      numbers += `<text x="${sx(0) - 5}" y="${sy(y) + 3.5}" text-anchor="end">${number(y)}</text>`;
  }
  grid += "</g>";
  // Below an axis in the middle sit the negative numbers, so there the origin's 0 lines up with them instead.
  numbers += `<text x="${sx(0) - 5}" y="${sy(y0) + (yMin < 0 ? 3.5 : 13)}" text-anchor="end">0</text>`;
  const [ex, ey] = [sx(xMax) + 14, sy(yMax) - 14];
  numbers += `<text x="${ex + 4}" y="${sy(y0) + 4}" font-size="12" text-anchor="start">${view.xName}</text>`;
  numbers += `<text x="${sx(0) + 8}" y="${ey + 6}" font-size="12" text-anchor="start">${view.yName}</text>`;
  numbers += "</g>";
  // Both axes end in an arrowhead that points the way their quantity grows.
  const axes =
    `<line x1="${sx(0)}" y1="${sy(y0)}" x2="${ex - 2}" y2="${sy(y0)}"/><line x1="${sx(0)}" y1="${sy(yMin)}" x2="${sx(0)}" y2="${ey + 2}"/>` +
    `<polygon points="${ex},${sy(y0)} ${ex - 8},${sy(y0) - 3.5} ${ex - 8},${sy(y0) + 3.5}" fill="currentColor" stroke="none"/>` +
    `<polygon points="${sx(0)},${ey} ${sx(0) - 3.5},${ey + 8} ${sx(0) + 3.5},${ey + 8}" fill="currentColor" stroke="none"/>`;

  let areas = "";
  let body = "";
  let dots = "";
  for (const m of marks) {
    switch (m.kind) {
      case "line":
        body += `<polyline points="${pts(m.points)}"${style(m)} stroke-width="2"/>`;
        break;
      case "area":
        areas += `<polygon${toneClass({ accent: true, ...(m.tone && { tone: m.tone }) })} points="${pts(m.points)}" fill="currentColor" fill-opacity="0.18" stroke="none"/>`;
        break;
      case "guide":
        body += `<polyline points="${pts([[m.at[0], y0], m.at, [0, m.at[1]]])}"${style({ dashed: true, tone: m.tone ?? "action" })}/>`;
        break;
      case "point": {
        dots += `<circle cx="${sx(m.at[0])}" cy="${sy(m.at[1])}" r="3.5" fill="currentColor"${toneClass(m)}/>`;
        if (m.label) dots += label(m.at, m.label, m.dir ?? "ne");
        break;
      }
      case "label":
        dots += label(m.at, m.text, m.dir);
        break;
    }
  }

  function label(at: Point, text: string, dir: Compass): string {
    const [ox, oy] = offsets[dir];
    return `<text x="${round(sx(at[0]) + ox * 10)}" y="${round(sy(at[1]) + oy * 10 + 4)}" stroke="none" fill="currentColor" text-anchor="${anchors[dir]}">${text}</text>`;
  }

  // The name of the x axis follows its arrow, so the margin on the right grows with the name.
  const right = Math.max(50, Math.ceil(22 + 6.5 * [...view.xName].length));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${left + width + right} ${top + height + bottom}" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" font-size="12" text-anchor="middle">${grid}${areas}${axes}${numbers}${body}${dots}</svg>`;
}
