import type { Point } from "@ga/subject-math";

const round = (x: number) => Math.round(x * 100) / 100;
const rad = (a: number) => (a * Math.PI) / 180;
const svg = (w: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" font-size="13" text-anchor="middle">${body}</svg>`;
const text = (at: Point, s: string, anchor = "middle", size?: number) =>
  `<text x="${round(at[0])}" y="${round(at[1])}" stroke="none" fill="currentColor" text-anchor="${anchor}"${size ? ` font-size="${size}"` : ""}>${s}</text>`;
const line = (a: Point, b: Point, extra = "") =>
  `<line x1="${round(a[0])}" y1="${round(a[1])}" x2="${round(b[0])}" y2="${round(b[1])}"${extra}/>`;
const poly = (ps: readonly Point[]) => ps.map((p) => `${round(p[0])},${round(p[1])}`).join(" ");

/** MeterKind is an ammeter, "A", or a voltmeter, "V", of the school laboratory, each with two ranges. */
export type MeterKind = "A" | "V";

/** meterRanges gives the two ranges of each kind of meter, the small one first. */
export const meterRanges: Record<MeterKind, readonly [number, number]> = { A: [0.6, 3], V: [3, 15] };

/** MeterDialView describes the dial of a laboratory meter: its kind, where the needle points and which range is wired. */
export interface MeterDialView {
  readonly kind: MeterKind;
  /** divisions is how many of the 30 small divisions of the scale the needle has turned through. */
  readonly divisions: number;
  /** range is the range wired up, "small" or "large"; the wires go to "−" and that terminal. */
  readonly range: "small" | "large";
}

/**
 * meterDial draws the dial of a laboratory ammeter or voltmeter as in school textbooks: an arc of 30 small divisions with
 * the large range numbered above it and the small range below, the needle, and the three terminals with wires on the two
 * in use.
 */
export function meterDial(view: MeterDialView): string {
  return svg(240, 232, dialBody(view));
}

/** meterDials draws several meter dials side by side, such as a voltmeter and an ammeter read together. */
export function meterDials(views: readonly MeterDialView[]): string {
  const body = views.map((v, i) => `<g transform="translate(${i * 250} 0)">${dialBody(v)}</g>`).join("");
  return svg(views.length * 250 - 10, 232, body);
}

/** dialBody draws the parts of one meter dial in a box 240 wide and 232 high. */
function dialBody(view: MeterDialView): string {
  const [small, large] = meterRanges[view.kind];
  const o: Point = [120, 150];
  const r = 96;
  const angleOf = (d: number) => 140 - (d / 30) * 100;
  const at = (d: number, rr: number): Point => [o[0] + rr * Math.cos(rad(angleOf(d))), o[1] - rr * Math.sin(rad(angleOf(d)))];
  const parts: string[] = [];
  parts.push(`<rect x="10" y="10" width="220" height="200" rx="8"/>`);
  parts.push(`<path d="M ${poly([at(0, r)])} A ${r} ${r} 0 0 1 ${poly([at(30, r)])}"/>`);
  for (let d = 0; d <= 30; d++) {
    const len = d % 10 === 0 ? 10 : d % 5 === 0 ? 7 : 4;
    parts.push(line(at(d, r), at(d, r + len), ' stroke-width="1"'));
  }
  const fmt = (v: number) => String(round(v));
  for (let k = 0; k <= 3; k++) {
    const [up, down] = [at(k * 10, r + 22), at(k * 10, r - 16)];
    parts.push(text([up[0], up[1] + 4], fmt((large * k) / 3), "middle", 12));
    parts.push(text([down[0], down[1] + 4], fmt((small * k) / 3), "middle", 11));
  }
  parts.push(text([52, 150], view.kind, "middle", 20));
  const tip = at(view.divisions, r + 4);
  parts.push(`<g class="accent" stroke-width="2">${line(o, tip)}</g>`);
  parts.push(`<circle cx="${o[0]}" cy="${o[1]}" r="4" fill="currentColor" stroke="none"/>`);
  const names = ["−", fmt(small), fmt(large)];
  const xs = [60, 120, 180];
  const used = [0, view.range === "small" ? 1 : 2];
  xs.forEach((x, i) => {
    parts.push(`<circle cx="${x}" cy="186" r="6"/>`);
    parts.push(text([x, 176], names[i] ?? "", "middle", 12));
    if (used.includes(i)) parts.push(line([x, 192], [x, 228], ' stroke-width="2"'));
  });
  return parts.join("");
}

/** meterReading is the value a meter shows: its divisions times the value of one division of the range wired. */
export const meterReading = (kind: MeterKind, range: "small" | "large", divisions: number): number =>
  round((divisions * meterRanges[kind][range === "small" ? 0 : 1]) / 30);

/** EnergyMeterReading is the reading of an electricity meter: its digits, the last of them tenths, and a caption. */
export interface EnergyMeterReading {
  /** digits are five digits such as "02316", read as 0231.6 kW·h. */
  readonly digits: string;
  readonly caption?: string;
}

/**
 * energyMeter draws one or more household electricity meters side by side: each a box with its counter of five digits,
 * the last one, tenths, in a shaded window, the unit kW·h above it, the lines of its nameplate below and its caption.
 */
export function energyMeter(readings: readonly EnergyMeterReading[], plate: readonly string[] = []): string {
  const w = 170;
  const parts: string[] = [];
  readings.forEach((reading, i) => {
    const x0 = 10 + i * (w + 20);
    parts.push(`<rect x="${x0}" y="10" width="${w}" height="${110 + plate.length * 16}" rx="6"/>`);
    parts.push(text([x0 + w / 2, 30], "kW·h"));
    [...reading.digits].forEach((d, k) => {
      const x = x0 + 22 + k * 26;
      const last = k === reading.digits.length - 1;
      parts.push(`<rect x="${x}" y="40" width="22" height="30"${last ? ' class="accent" fill="currentColor" fill-opacity="0.15"' : ""}/>`);
      parts.push(text([x + 11, 61], d, "middle", 18));
    });
    plate.forEach((s, k) => {
      parts.push(text([x0 + w / 2, 92 + k * 16], s, "middle", 11));
    });
    if (reading.caption) parts.push(text([x0 + w / 2, 140 + plate.length * 16], reading.caption, "middle", 14));
  });
  const height = (readings.some((r) => r.caption) ? 150 : 128) + plate.length * 16;
  return svg(20 + readings.length * w + (readings.length - 1) * 20, height, parts.join(""));
}

/** SolenoidView describes a coil wound on a tube, its two ends labelled, with the current in its front turns if given. */
export interface SolenoidView {
  /** ends label the left and right ends of the coil, such as ["A", "B"]. */
  readonly ends: readonly [string, string];
  /** current is the way the current runs in the turns on the front of the coil, upward or downward; omitted, no arrows. */
  readonly current?: "up" | "down";
  /** turns is the number of turns drawn, 6 by default. */
  readonly turns?: number;
}

/**
 * solenoid draws a coil seen from the front: a tube with its turns slanting across the front, the turns behind dashed,
 * leads at both ends and, when given, arrows on the front turns for the current.
 */
export function solenoid(view: SolenoidView): string {
  const n = view.turns ?? 6;
  const [x0, x1, top, bottom] = [80, 280, 50, 130];
  const step = (x1 - x0) / n;
  const parts: string[] = [];
  parts.push(
    `<rect x="${x0 - 10}" y="${top + 8}" width="${x1 - x0 + 20}" height="${bottom - top - 16}" stroke-width="1" stroke-dasharray="2 3"/>`,
  );
  for (let i = 0; i < n; i++) {
    const xa = x0 + i * step;
    // Front: from the bottom up to the top, slanting right by half a step; back: from the top down to the next bottom.
    parts.push(line([xa, bottom], [xa + step / 2, top], ' stroke-width="2"'));
    if (i < n - 1) parts.push(line([xa + step / 2, top], [xa + step, bottom], ' stroke-width="1" stroke-dasharray="3 3"'));
    if (view.current) {
      const [mx, my] = [xa + step / 4, (top + bottom) / 2];
      const [dx, dy] = view.current === "up" ? [step / 2, top - bottom] : [-step / 2, bottom - top];
      const len = Math.hypot(dx, dy);
      const [ux, uy] = [dx / len, dy / len];
      const tip: Point = [mx + ux * 12, my + uy * 12];
      const back: Point = [tip[0] - ux * 9, tip[1] - uy * 9];
      parts.push(
        `<polygon class="accent" points="${poly([tip, [back[0] - uy * 4.5, back[1] + ux * 4.5], [back[0] + uy * 4.5, back[1] - ux * 4.5]])}" fill="currentColor" stroke="none"/>`,
      );
    }
  }
  // The leads: from the first turn's foot to the left, and from the last turn's top to the right.
  parts.push(line([x0, bottom], [x0 - 40, bottom], ' stroke-width="2"'));
  parts.push(line([x1 - step / 2, top], [x1 - step / 2, top - 22], ' stroke-width="2"'));
  parts.push(line([x1 - step / 2, top - 22], [x1 + 40, top - 22], ' stroke-width="2"'));
  parts.push(text([x0 - 30, (top + bottom) / 2 + 5], view.ends[0], "middle", 16));
  parts.push(text([x1 + 30, (top + bottom) / 2 + 5], view.ends[1], "middle", 16));
  return svg(360, 160, parts.join(""));
}

/** RheostatTerminal names a terminal of a sliding rheostat: A and B at the ends of the coil, C and D at the ends of the bar. */
export type RheostatTerminal = "A" | "B" | "C" | "D";

/**
 * rheostat draws a sliding rheostat as in school textbooks: the coil with terminals A and B at its ends, the metal bar
 * above it with terminals C and D, the slider P touching the coil, and leads on the two terminals wired up.
 */
export function rheostat(wired: readonly RheostatTerminal[], slider = 0.5): string {
  const [x0, x1] = [60, 300];
  const parts: string[] = [];
  parts.push(`<rect x="${x0}" y="100" width="${x1 - x0}" height="34" rx="6"/>`);
  for (let x = x0 + 8; x < x1 - 4; x += 6) parts.push(line([x, 100], [x + 3, 134], ' stroke-width="1"'));
  parts.push(line([x0 - 10, 60], [x1 + 10, 60], ' stroke-width="4"'));
  const px = x0 + slider * (x1 - x0);
  parts.push(`<rect x="${round(px - 12)}" y="52" width="24" height="16" fill="currentColor" fill-opacity="0.15"/>`);
  parts.push(line([px, 68], [px, 100], ' stroke-width="2"'));
  parts.push(
    `<polygon points="${poly([
      [px, 100],
      [px - 4, 92],
      [px + 4, 92],
    ])}" fill="currentColor" stroke="none"/>`,
  );
  parts.push(text([px, 46], "P", "middle", 14));
  const at: Record<RheostatTerminal, Point> = { A: [x0, 150], B: [x1, 150], C: [x0 - 10, 60], D: [x1 + 10, 60] };
  parts.push(line([x0, 134], at.A), line([x1, 134], at.B));
  for (const k of ["A", "B", "C", "D"] as const) {
    const [x, y] = at[k];
    parts.push(`<circle cx="${x}" cy="${y}" r="5" fill="currentColor" stroke="none"/>`);
    const label: Point = k === "C" ? [x - 14, y + 5] : k === "D" ? [x + 14, y + 5] : [x + (k === "A" ? -14 : 14), y + 5];
    parts.push(text(label, k, "middle", 15));
    if (wired.includes(k)) {
      const end: Point = k === "C" || k === "D" ? [x, y - 34] : [x, y + 30];
      parts.push(`<g class="accent">${line([x, y], end, ' stroke-width="2.5"')}</g>`);
    }
  }
  return svg(360, 190, parts.join(""));
}
