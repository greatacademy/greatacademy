import type { Point } from "@ga/subject-math";

const round = (x: number) => Math.round(x * 100) / 100;
const svg = (w: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" font-size="13" text-anchor="middle">${body}</svg>`;
const text = (at: Point, s: string, anchor = "middle") =>
  `<text x="${round(at[0])}" y="${round(at[1])}" stroke="none" fill="currentColor" text-anchor="${anchor}">${s}</text>`;
const poly = (ps: readonly Point[]) => ps.map((p) => `${round(p[0])},${round(p[1])}`).join(" ");
const liquid = (ps: readonly Point[]) =>
  `<polygon points="${poly(ps)}" class="accent" fill="currentColor" fill-opacity="0.14" stroke="none"/>`;

/** push draws an arrow from one point to another, its head at the second, in the colour of an action. */
function push(from: Point, to: Point): string {
  const len = Math.hypot(to[0] - from[0], to[1] - from[1]);
  const [dx, dy] = [(to[0] - from[0]) / len, (to[1] - from[1]) / len];
  const back: Point = [to[0] - dx * 9, to[1] - dy * 9];
  const [nx, ny] = [-dy, dx];
  const head = poly([to, [back[0] + nx * 4, back[1] + ny * 4], [back[0] - nx * 4, back[1] - ny * 4]]);
  return `<g class="action" stroke-width="2"><line x1="${round(from[0])}" y1="${round(from[1])}" x2="${round(back[0])}" y2="${round(back[1])}"/><polygon points="${head}" fill="currentColor" stroke="none"/></g>`;
}

/** HydraulicLabels are the labels of a hydraulic press: the forces on its small and large pistons and their areas. */
export interface HydraulicLabels {
  readonly f1: string;
  readonly f2: string;
  readonly a1: string;
  readonly a2: string;
}

/** hydraulicPress draws a narrow and a wide cylinder joined at the bottom and filled with liquid, with a piston in each, the force pushing the small piston down and the force the large piston exerts upwards. */
export function hydraulicPress(l: HydraulicLabels): string {
  const fill = liquid([
    [60, 90],
    [90, 90],
    [90, 150],
    [200, 150],
    [200, 110],
    [300, 110],
    [300, 175],
    [60, 175],
  ]);
  const walls = `<path d="M60,40 V175 H300 V60"/><path d="M90,40 V150 H200 V60"/>`;
  const pistons = `<rect x="60" y="82" width="30" height="8" fill="currentColor" fill-opacity="0.35"/><rect x="200" y="102" width="100" height="8" fill="currentColor" fill-opacity="0.35"/>`;
  const forces = `${push([75, 30], [75, 80])}${text([75, 22], l.f1)}${push([250, 100], [250, 50])}${text([250, 42], l.f2)}`;
  const areas = `${text([52, 130], l.a1, "end")}${text([250, 145], l.a2)}`;
  return svg(340, 200, `${fill}${walls}${pistons}${forces}${areas}`);
}

/** weighedInLiquid draws a block hanging from a spring balance, wholly under the surface of a liquid in a tank, with the balance's reading beside it and the block's label inside it. */
export function weighedInLiquid(reading: string, blockLabel: string): string {
  const support = `<line x1="130" y1="8" x2="210" y2="8" stroke-width="2"/>`;
  const balance = `<line x1="170" y1="8" x2="170" y2="16"/><rect x="156" y="16" width="28" height="40" rx="3"/><line x1="162" y1="28" x2="178" y2="28" stroke-width="1"/><line x1="162" y1="36" x2="178" y2="36" stroke-width="1"/><line x1="162" y1="44" x2="178" y2="44" stroke-width="1"/>${text([192, 40], reading, "start")}`;
  const string = `<line x1="170" y1="56" x2="170" y2="128" stroke-width="1.2"/>`;
  const fill = liquid([
    [100, 108],
    [240, 108],
    [240, 190],
    [100, 190],
  ]);
  const tank = `<path d="M100,80 V190 H240 V80"/>`;
  // The block is wide enough for its label, at about 7 units a character.
  const w = Math.max(48, 7 * [...blockLabel].length + 12);
  const block = `<rect x="${170 - w / 2}" y="128" width="${w}" height="36" fill="currentColor" fill-opacity="0.15"/>${text([170, 151], blockLabel)}`;
  return svg(340, 200, `${fill}${tank}${support}${balance}${string}${block}`);
}

/** PipeLabels are the labels of the two parts of a pipe: the speeds of the flow and the areas of the cross-sections. */
export interface PipeLabels {
  readonly v1: string;
  readonly v2: string;
  readonly a1: string;
  readonly a2: string;
}

/** pipe draws a liquid flowing from left to right through a wide pipe that narrows, with the speed marked by an arrow in each part and the area of each cross-section below it. */
export function pipe(l: PipeLabels): string {
  const fill = liquid([
    [20, 60],
    [150, 60],
    [190, 85],
    [320, 85],
    [320, 115],
    [190, 115],
    [150, 140],
    [20, 140],
  ]);
  const walls = `<path d="M20,60 H150 L190,85 H320"/><path d="M20,140 H150 L190,115 H320"/>`;
  const flow = `${push([45, 100], [120, 100])}${text([82, 50], l.v1)}${push([220, 100], [295, 100])}${text([257, 76], l.v2)}`;
  const areas = `${text([82, 160], l.a1)}${text([257, 136], l.a2)}`;
  return svg(340, 180, `${fill}${walls}${flow}${areas}`);
}

/** floating draws a block floating in a tank of liquid with the given fraction of its height under the surface, its label inside it. */
export function floating(fraction: number, blockLabel: string): string {
  const surface = 115;
  const h = 64;
  const top = surface - h * (1 - fraction);
  const fill = liquid([
    [60, surface],
    [280, surface],
    [280, 190],
    [60, 190],
  ]);
  const tank = `<path d="M60,60 V190 H280 V60"/><line x1="60" y1="${surface}" x2="280" y2="${surface}" class="accent" stroke-width="1"/>`;
  const block = `<rect x="130" y="${round(top)}" width="80" height="${h}" fill="currentColor" fill-opacity="0.15"/>${text([170, top + h / 2 + 4.5], blockLabel)}`;
  return svg(340, 200, `${fill}${tank}${block}`);
}
