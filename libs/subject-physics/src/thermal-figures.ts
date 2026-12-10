import type { Point } from "@ga/subject-math";

const round = (x: number) => Math.round(x * 100) / 100;
const svg = (w: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" font-size="13" text-anchor="middle">${body}</svg>`;
const text = (at: Point, s: string, anchor = "middle") =>
  `<text x="${round(at[0])}" y="${round(at[1])}" stroke="none" fill="currentColor" text-anchor="${anchor}">${s}</text>`;
const rect = (x: number, y: number, w: number, h: number, extra = "") =>
  `<rect x="${round(x)}" y="${round(y)}" width="${round(w)}" height="${round(h)}"${extra}/>`;
const gas = (x: number, y: number, w: number, h: number) => rect(x, y, w, h, ` fill="currentColor" fill-opacity="0.07" stroke="none"`);
const mercury = (x: number, y: number, w: number, h: number) =>
  rect(x, y, w, h, ` class="accent" fill="currentColor" fill-opacity="0.45" stroke="none"`);

/** span draws a dimension line between two points with ticks at its ends and a label beside its middle. */
function span(a: Point, b: Point, label: string, side: "e" | "s" | "n"): string {
  const vertical = a[0] === b[0];
  const tick = (p: Point) =>
    vertical
      ? `<line x1="${round(p[0] - 4)}" y1="${round(p[1])}" x2="${round(p[0] + 4)}" y2="${round(p[1])}"/>`
      : `<line x1="${round(p[0])}" y1="${round(p[1] - 4)}" x2="${round(p[0])}" y2="${round(p[1] + 4)}"/>`;
  const mid: Point = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const at: Point = side === "e" ? [mid[0] + 8, mid[1] + 4.5] : side === "s" ? [mid[0], mid[1] + 18] : [mid[0], mid[1] - 9];
  return `<g stroke-width="1">${`<line x1="${round(a[0])}" y1="${round(a[1])}" x2="${round(b[0])}" y2="${round(b[1])}"/>`}${tick(a)}${tick(b)}</g>${text(at, label, side === "e" ? "start" : "middle")}`;
}

/** PistonView describes a cylinder of gas closed by a piston that slides without friction. */
export interface PistonView {
  /**
   * open is the end of the cylinder that is open to the air: "up" stands the cylinder on the ground with the piston resting
   * on the gas, "down" hangs it from a ceiling with the piston held up beneath the gas.
   */
  readonly open: "up" | "down";
  /** height is the length of the gas column as a fraction of the cylinder's, 0.6 by default. */
  readonly height?: number;
  /** gas labels the gas, such as "A" or "p, V". */
  readonly gas?: string;
  /** piston labels the piston, such as its mass "m". */
  readonly piston?: string;
  /** area labels the piston's cross-section, such as "S". */
  readonly area?: string;
  /** load labels a block resting on the piston of an upright cylinder. */
  readonly load?: string;
  /** air labels the pressure of the air outside, such as "p₀". */
  readonly air?: string;
  /** column labels the length of the gas column with a dimension line, such as "h". */
  readonly column?: string;
}

/** pistonCylinder draws a vertical cylinder of gas closed by a piston, upright on the ground or hanging from a ceiling. */
export function pistonCylinder(view: PistonView): string {
  const [x0, x1] = [130, 230];
  const [topY, bottomY] = [40, 200];
  const inner = bottomY - topY - 14;
  const gasH = inner * Math.min(0.85, Math.max(0.2, view.height ?? 0.6));
  let body = "";
  let pistonY: number;
  if (view.open === "up") {
    pistonY = bottomY - gasH - 12;
    body += gas(x0, pistonY + 12, x1 - x0, gasH);
    body += `<path d="M${x0},${topY} V${bottomY} H${x1} V${topY}" stroke-width="2.5"/>`;
    body += `<line x1="70" y1="${bottomY}" x2="290" y2="${bottomY}" stroke-width="1"/>`;
    for (let x = 76; x <= 290; x += 12) body += `<line x1="${x}" y1="${bottomY}" x2="${x - 8}" y2="${bottomY + 8}" stroke-width="1"/>`;
    if (view.load) {
      body += rect(160, pistonY - 26, 40, 26, ` fill="currentColor" fill-opacity="0.2"`);
      body += text([180, pistonY - 8.5], view.load);
    }
    if (view.column) body += span([x1 + 40, pistonY + 12], [x1 + 40, bottomY], view.column, "e");
  } else {
    pistonY = topY + gasH;
    body += gas(x0, topY, x1 - x0, gasH);
    body += `<path d="M${x0},${bottomY} V${topY} H${x1} V${bottomY}" stroke-width="2.5"/>`;
    body += `<line x1="180" y1="${topY}" x2="180" y2="14" stroke-width="1.5"/><line x1="120" y1="14" x2="240" y2="14" stroke-width="1"/>`;
    for (let x = 126; x <= 240; x += 12) body += `<line x1="${x}" y1="14" x2="${x - 8}" y2="6" stroke-width="1"/>`;
    if (view.column) body += span([x1 + 40, topY], [x1 + 40, pistonY], view.column, "e");
  }
  body += rect(x0 + 1.5, pistonY, x1 - x0 - 3, 12, ` fill="currentColor" fill-opacity="0.45" stroke-width="1"`);
  const gasMid = view.open === "up" ? pistonY + 12 + gasH / 2 : topY + gasH / 2;
  if (view.gas) body += text([(x0 + x1) / 2, gasMid + 4.5], view.gas);
  if (view.piston) body += text([x0 - 10, pistonY + 10], view.piston, "end");
  if (view.area) body += text([x1 + 10, pistonY + 10], view.area, "start");
  if (view.air) body += text(view.open === "up" ? [270, topY + 10] : [270, bottomY - 4], view.air, "start");
  return svg(340, 220, body);
}

/** TubeView describes a thin tube closed at one end, holding a column of air trapped by a column of mercury. */
export interface TubeView {
  /** open is the way the open end points: up, down, or to the side with the tube lying flat. */
  readonly open: "up" | "down" | "side";
  /** air and mercury are the lengths of the two columns, in any one unit, drawn in proportion. */
  readonly air: number;
  readonly mercury: number;
  /** airLabel and mercuryLabel label the lengths, such as "20 cm". */
  readonly airLabel: string;
  readonly mercuryLabel: string;
}

/** mercuryTube draws a thin tube closed at one end with a column of air shut in by a column of mercury, the lengths marked. */
export function mercuryTube(view: TubeView): string {
  const total = view.air + view.mercury;
  const length = 200;
  const scale = (length * 0.78) / total;
  const a = view.air * scale;
  const m = view.mercury * scale;
  const w = 18;
  let body = "";
  if (view.open === "side") {
    const [y, x0] = [80, 60];
    body += gas(x0, y, a, w) + mercury(x0 + a, y, m, w);
    body += `<path d="M${x0 + length},${y} H${x0} V${y + w} H${x0 + length}" stroke-width="2"/>`;
    body += span([x0, y + w + 14], [x0 + a, y + w + 14], view.airLabel, "s");
    body += span([x0 + a, y - 14], [x0 + a + m, y - 14], view.mercuryLabel, "n");
    return svg(340, 160, body);
  }
  const x = 160;
  if (view.open === "up") {
    const bottom = 225;
    body += gas(x, bottom - a, w, a) + mercury(x, bottom - a - m, w, m);
    body += `<path d="M${x},${bottom - length} V${bottom} H${x + w} V${bottom - length}" stroke-width="2"/>`;
    body += span([x + w + 14, bottom - a], [x + w + 14, bottom], view.airLabel, "e");
    body += span([x + w + 14, bottom - a - m], [x + w + 14, bottom - a], view.mercuryLabel, "e");
  } else {
    const top = 15;
    body += gas(x, top, w, a) + mercury(x, top + a, w, m);
    body += `<path d="M${x},${top + length} V${top} H${x + w} V${top + length}" stroke-width="2"/>`;
    body += span([x + w + 14, top], [x + w + 14, top + a], view.airLabel, "e");
    body += span([x + w + 14, top + a], [x + w + 14, top + a + m], view.mercuryLabel, "e");
  }
  return svg(340, 240, body);
}
