import type { Point } from "@ga/subject-math";

/** CircuitKind is a kind of element in a circuit diagram, drawn with the symbols of school textbooks. */
export type CircuitKind =
  | "wire"
  | "resistor"
  | "rheostat"
  | "lamp"
  | "ammeter"
  | "voltmeter"
  | "galvanometer"
  | "motor"
  | "cell"
  | "switch";

/**
 * CircuitPart is one element of a circuit diagram, drawn in the middle of the straight wire from `from` to `to`, both
 * given on a grid whose squares are 60 units wide. A cell's positive terminal, the long line, faces `to`.
 */
export interface CircuitPart {
  readonly kind: CircuitKind;
  readonly from: Point;
  readonly to: Point;
  /** label is written beside the element, such as "R₁" or "E, r". */
  readonly label?: string;
  /** below puts the label below a horizontal element, or to the right of a vertical one, instead of above or to the left. */
  readonly below?: boolean;
  /** closed draws a switch closed; switches are open otherwise. */
  readonly closed?: boolean;
}

/** CircuitView is a whole circuit diagram: its elements, the dots of its junctions and labels of points such as "a". */
export interface CircuitView {
  readonly parts: readonly CircuitPart[];
  readonly dots?: readonly Point[];
  readonly marks?: readonly { readonly at: Point; readonly label: string; readonly below?: boolean }[];
}

const unit = 60;
const margin = 36;
const round = (x: number) => Math.round(x * 10) / 10;
const px = (p: Point): Point => [margin + p[0] * unit, margin + p[1] * unit];
const pt = (p: Point) => `${round(p[0])},${round(p[1])}`;
const line = (a: Point, b: Point, extra = "") =>
  `<line x1="${round(a[0])}" y1="${round(a[1])}" x2="${round(b[0])}" y2="${round(b[1])}"${extra}/>`;
const dot = (p: Point, r: number) => `<circle cx="${round(p[0])}" cy="${round(p[1])}" r="${r}" fill="currentColor" stroke="none"/>`;
const text = (at: Point, s: string, anchor = "middle") =>
  `<text x="${round(at[0])}" y="${round(at[1])}" stroke="none" fill="currentColor" text-anchor="${anchor}">${s}</text>`;

/** halfLength is half the length of wire each kind of element takes up. */
const halfLength: Record<CircuitKind, number> = {
  wire: 0,
  resistor: 18,
  rheostat: 18,
  lamp: 11,
  ammeter: 11,
  voltmeter: 11,
  galvanometer: 11,
  motor: 11,
  cell: 5,
  switch: 16,
};

const letters: Partial<Record<CircuitKind, string>> = { ammeter: "A", voltmeter: "V", galvanometer: "G", motor: "M" };

/** symbol draws one element centred at c, its wire running along (ux, uy). */
function symbol(part: CircuitPart, c: Point, ux: number, uy: number): string {
  // A point at (along, across) from the centre, across being the left of the direction of the wire.
  const at = (along: number, across: number): Point => [c[0] + ux * along + uy * across, c[1] + uy * along - ux * across];
  switch (part.kind) {
    case "resistor":
      return `<polygon points="${[at(-18, 7), at(18, 7), at(18, -7), at(-18, -7)].map(pt).join(" ")}"/>`;
    case "rheostat": {
      const tip = at(15, 14);
      const tail = at(-15, -13);
      const [dx, dy] = [tip[0] - tail[0], tip[1] - tail[1]];
      const n = Math.hypot(dx, dy);
      const [vx, vy] = [dx / n, dy / n];
      const back: Point = [tip[0] - vx * 7, tip[1] - vy * 7];
      return `<polygon points="${[at(-18, 7), at(18, 7), at(18, -7), at(-18, -7)].map(pt).join(" ")}"/>${line(tail, back)}<polygon points="${pt(tip)} ${pt([back[0] - vy * 3.2, back[1] + vx * 3.2])} ${pt([back[0] + vy * 3.2, back[1] - vx * 3.2])}" fill="currentColor" stroke="none"/>`;
    }
    case "lamp":
      return `<circle cx="${round(c[0])}" cy="${round(c[1])}" r="11"/>${line(at(-7.8, 7.8), at(7.8, -7.8))}${line(at(-7.8, -7.8), at(7.8, 7.8))}`;
    case "ammeter":
    case "voltmeter":
    case "galvanometer":
    case "motor":
      return `<circle cx="${round(c[0])}" cy="${round(c[1])}" r="11"/>${text([c[0], c[1] + 4.5], letters[part.kind] ?? "")}`;
    case "cell":
      return `${line(at(5, 14), at(5, -14))}${line(at(-5, 7), at(-5, -7), ' stroke-width="4"')}`;
    case "switch": {
      const blade = part.closed ? at(16, 0) : at(13, 12);
      return `${dot(at(-16, 0), 2.5)}${dot(at(16, 0), 2.5)}${line(at(-16, 0), blade)}`;
    }
    default:
      return "";
  }
}

/** labelOffset is how far from the wire an element's label sits. */
const labelOffset: Record<CircuitKind, number> = {
  wire: 8,
  resistor: 13,
  rheostat: 20,
  lamp: 17,
  ammeter: 17,
  voltmeter: 17,
  galvanometer: 17,
  motor: 17,
  cell: 20,
  switch: 18,
};

/**
 * circuit draws a circuit diagram as a self-contained SVG in `currentColor`: each part on its straight wire, junction dots
 * and point labels, on a grid of 60-unit squares with a margin around it.
 */
export function circuit(view: CircuitView): string {
  const all = view.parts.flatMap((p) => [p.from, p.to]);
  const w = margin * 2 + Math.max(...all.map((p) => p[0])) * unit;
  const h = margin * 2 + Math.max(...all.map((p) => p[1])) * unit;
  const body: string[] = [];
  for (const part of view.parts) {
    const a = px(part.from);
    const b = px(part.to);
    const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
    const n = Math.hypot(dx, dy) || 1;
    const [ux, uy] = [dx / n, dy / n];
    const c: Point = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const half = halfLength[part.kind];
    if (half === 0) body.push(line(a, b));
    else {
      body.push(line(a, [c[0] - ux * half, c[1] - uy * half]), line([c[0] + ux * half, c[1] + uy * half], b));
      body.push(symbol(part, c, ux, uy));
    }
    if (part.label) {
      const off = labelOffset[part.kind];
      const vertical = Math.abs(uy) > Math.abs(ux);
      if (vertical) {
        const x = c[0] + (part.below ? off : -off);
        body.push(text([x, c[1] + 4.5], part.label, part.below ? "start" : "end"));
      } else body.push(text([c[0], part.below ? c[1] + off + 9 : c[1] - off + 2], part.label));
    }
  }
  for (const d of view.dots ?? []) {
    const p = px(d);
    body.push(dot(p, 2.8));
  }
  for (const m of view.marks ?? []) {
    const p = px(m.at);
    body.push(text([p[0], m.below ? p[1] + 17 : p[1] - 7], m.label));
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${round(w)} ${round(h)}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" font-size="13" text-anchor="middle">${body.join("")}</svg>`;
}
