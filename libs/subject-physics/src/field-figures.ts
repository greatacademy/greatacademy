import type { Point } from "@ga/subject-math";

/** FieldCharge is a point charge in a field drawing: its position in drawing units and the sign and size of its charge. */
export interface FieldCharge {
  readonly at: Point;
  readonly q: number;
  /** label is written beside the charge, such as "A" or "Q". */
  readonly label?: string;
}

const round = (x: number) => Math.round(x * 10) / 10;
const svg = (w: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" font-size="13" text-anchor="middle">${body}</svg>`;
const text = (at: Point, s: string, anchor = "middle") =>
  `<text x="${round(at[0])}" y="${round(at[1])}" stroke="none" fill="currentColor" text-anchor="${anchor}">${s}</text>`;
const path = (ps: readonly Point[]) => `<polyline points="${ps.map((p) => `${round(p[0])},${round(p[1])}`).join(" ")}"/>`;

/** head draws a filled arrowhead with its tip at `tip`, pointing along (dx, dy). */
function head(tip: Point, dx: number, dy: number, size = 7): string {
  const n = Math.hypot(dx, dy) || 1;
  const [ux, uy] = [dx / n, dy / n];
  const back: Point = [tip[0] - ux * size, tip[1] - uy * size];
  const w = size * 0.45;
  return `<polygon points="${round(tip[0])},${round(tip[1])} ${round(back[0] - uy * w)},${round(back[1] + ux * w)} ${round(back[0] + uy * w)},${round(back[1] - ux * w)}" fill="currentColor" stroke="none"/>`;
}

/** chargeMark draws a charge as a small circle with its sign inside and its label above it, or at its upper right between field lines with `corner`; with no sign the label goes inside instead. */
function chargeMark(c: FieldCharge, r = 10, signs = true, corner = false): string {
  const [x, y] = c.at;
  const sign = !signs
    ? ""
    : c.q > 0
      ? `<line x1="${x - 5}" y1="${y}" x2="${x + 5}" y2="${y}"/><line x1="${x}" y1="${y - 5}" x2="${x}" y2="${y + 5}"/>`
      : `<line x1="${x - 5}" y1="${y}" x2="${x + 5}" y2="${y}"/>`;
  return `<circle cx="${x}" cy="${y}" r="${r}"/>${sign}${!c.label ? "" : !signs ? text([x, y + 4.5], c.label) : corner ? text([x + r - 1, y - r - 3], c.label, "start") : text([x, y - r - 5], c.label)}`;
}

const width = 340;
const height = 220;

/** field is the electric field, up to a constant, of the charges at a point. */
function field(charges: readonly FieldCharge[], p: Point): Point {
  let ex = 0;
  let ey = 0;
  for (const c of charges) {
    const dx = p[0] - c.at[0];
    const dy = p[1] - c.at[1];
    const r3 = Math.hypot(dx, dy) ** 3;
    ex += (c.q * dx) / r3;
    ey += (c.q * dy) / r3;
  }
  return [ex, ey];
}

/** trace follows a field line from a point, along the field when `sign` is 1 and against it when −1, until it nears a charge or leaves the drawing. */
function trace(charges: readonly FieldCharge[], from: Point, sign: number, source: FieldCharge): Point[] {
  const points: Point[] = [from];
  let p = from;
  for (let i = 0; i < 900; i++) {
    const [ex, ey] = field(charges, p);
    const n = Math.hypot(ex, ey);
    if (n === 0) break;
    p = [p[0] + (sign * 1.5 * ex) / n, p[1] + (sign * 1.5 * ey) / n];
    points.push(p);
    if (p[0] < 0 || p[0] > width || p[1] < 0 || p[1] > height) break;
    if (charges.some((c) => c !== source && Math.hypot(p[0] - c.at[0], p[1] - c.at[1]) < 11)) break;
  }
  return points.filter((_, i) => i % 3 === 0 || i === points.length - 1);
}

/**
 * fieldLines draws the field lines of one or two point charges, each line with an arrowhead showing the direction of
 * the field: out of positive charges, into negative ones. Lines start from the positive charges, or from the negative
 * ones when there are no positive charges, `perCharge` of them for each unit of charge. With `signs` false the charges
 * are drawn without their signs, for a learner to read them from the lines.
 */
export function fieldLines(
  charges: readonly FieldCharge[],
  options: { readonly perCharge?: number; readonly signs?: boolean } = {},
): string {
  const perCharge = options.perCharge ?? 12;
  const positive = charges.some((c) => c.q > 0);
  const sources = charges.filter((c) => (positive ? c.q > 0 : c.q < 0));
  const sign = positive ? 1 : -1;
  const like = charges.every((c) => Math.sign(c.q) === Math.sign(charges[0]?.q ?? 1));
  const parts: string[] = [];
  // With charges of both signs, lines into the negative charges that come from far away are traced back from them too.
  const sinks = like ? [] : charges.filter((c) => c.q < 0);
  for (const s of [...sources, ...sinks]) {
    const back = sinks.includes(s);
    const dir = back ? -1 : sign;
    const n = Math.round(perCharge * Math.abs(s.q));
    for (let k = 0; k < n; k++) {
      const a = (2 * Math.PI * (k + (like && charges.length > 1 ? 0.5 : 0))) / n;
      const start: Point = [s.at[0] + 11 * Math.cos(a), s.at[1] + 11 * Math.sin(a)];
      let line = trace(charges, start, dir, s);
      const end = line[line.length - 1] as Point;
      if (back && charges.some((c) => c !== s && Math.hypot(end[0] - c.at[0], end[1] - c.at[1]) < 12)) continue;
      if (dir < 0) line = line.reverse();
      if (line.length < 4) continue;
      parts.push(path(line));
      // The arrowhead sits about 50 units along the line from the charge it was traced from, pointing the way the field points.
      const far = (p: Point) => Math.hypot(p[0] - s.at[0], p[1] - s.at[1]) >= 50;
      const j = dir > 0 ? Math.max(1, line.findIndex(far)) : Math.max(1, line.findLastIndex(far) + 1);
      const i = Math.min(j, line.length - 1) - 1;
      const [a0, a1] = [line[i] as Point, line[i + 1] as Point];
      parts.push(head(a1, a1[0] - a0[0], a1[1] - a0[1]));
    }
  }
  return svg(
    width,
    height,
    `<g stroke-width="1.2">${parts.join("")}</g>${charges.map((c) => chargeMark(c, 10, options.signs ?? true, true)).join("")}`,
  );
}

/** PlatesView describes two parallel plates, the upper one positive, with what is marked between them. */
export interface PlatesView {
  /** points are points marked between the plates, in fractions of the gap's width and of its height from the upper plate. */
  readonly points?: readonly { readonly at: Point; readonly label: string }[];
  /** gap labels the distance between the plates, drawn at the right. */
  readonly gap?: string;
  /** voltage labels the potential difference across the plates, written at the left. */
  readonly voltage?: string;
}

const plateLeft = 60;
const plateRight = 280;
const plateTop = 40;
const plateBottom = 170;

/** plates draws two charged parallel plates, positive above and negative below, with the uniform field between them as evenly spaced lines pointing down. */
export function plates(view: PlatesView = {}): string {
  const parts: string[] = [];
  parts.push(`<rect x="${plateLeft}" y="${plateTop - 6}" width="${plateRight - plateLeft}" height="6" fill="currentColor"/>`);
  parts.push(`<rect x="${plateLeft}" y="${plateBottom}" width="${plateRight - plateLeft}" height="6" fill="currentColor"/>`);
  for (let i = 0; i < 9; i++) {
    const x = plateLeft + 16 + (i * (plateRight - plateLeft - 32)) / 8;
    parts.push(text([x, plateTop - 12], "+"));
    parts.push(text([x, plateBottom + 22], "−"));
    parts.push(`<g stroke-width="1"><line x1="${round(x)}" y1="${plateTop}" x2="${round(x)}" y2="${plateBottom}"/></g>`);
    parts.push(head([x, (plateTop + plateBottom) / 2 + 6], 0, 1, 6));
  }
  for (const p of view.points ?? []) {
    const x = plateLeft + p.at[0] * (plateRight - plateLeft);
    const y = plateTop + p.at[1] * (plateBottom - plateTop);
    parts.push(`<circle cx="${round(x)}" cy="${round(y)}" r="3" fill="currentColor" stroke="none"/>`);
    parts.push(text([x + 7, y - 6], p.label, "start"));
  }
  if (view.gap) {
    const x = plateRight + 22;
    parts.push(
      `<g stroke-width="1"><line x1="${x}" y1="${plateTop}" x2="${x}" y2="${plateBottom}"/><line x1="${x - 5}" y1="${plateTop}" x2="${x + 5}" y2="${plateTop}"/><line x1="${x - 5}" y1="${plateBottom}" x2="${x + 5}" y2="${plateBottom}"/></g>`,
    );
    parts.push(text([x + 8, (plateTop + plateBottom) / 2 + 4], view.gap, "start"));
  }
  if (view.voltage) parts.push(text([plateLeft - 10, (plateTop + plateBottom) / 2 + 4], view.voltage, "end"));
  return svg(width, 200, parts.join(""));
}

/** DeflectionView describes a charged particle entering the field between parallel plates along the middle and bending towards one plate. */
export interface DeflectionView {
  /** down bends the path towards the lower plate; otherwise it bends towards the upper one. */
  readonly down: boolean;
  /** upperPositive puts the positive plate above. */
  readonly upperPositive: boolean;
  readonly speed?: string;
  readonly length?: string;
  readonly gap?: string;
  readonly offset?: string;
}

/** deflection draws a charged particle entering between parallel plates along the midline with speed v₀, its parabolic path bending towards one plate, with the plates' length, gap and the sideways displacement at the exit marked. */
export function deflection(view: DeflectionView): string {
  const [l, r, top, bottom] = [100, 260, 50, 150];
  const mid = (top + bottom) / 2;
  const drop = 34 * (view.down ? 1 : -1);
  const parts: string[] = [];
  parts.push(`<rect x="${l}" y="${top - 6}" width="${r - l}" height="6" fill="currentColor"/>`);
  parts.push(`<rect x="${l}" y="${bottom}" width="${r - l}" height="6" fill="currentColor"/>`);
  for (let i = 0; i < 6; i++) {
    const x = l + 14 + (i * (r - l - 28)) / 5;
    parts.push(text([x, top - 11], view.upperPositive ? "+" : "−"));
    parts.push(text([x, bottom + 21], view.upperPositive ? "−" : "+"));
  }
  parts.push(`<g stroke-width="1" stroke-dasharray="4 3"><line x1="40" y1="${mid}" x2="${r + 50}" y2="${mid}"/></g>`);
  const curve: Point[] = Array.from({ length: 41 }, (_, i) => {
    const s = i / 40;
    return [l + s * (r - l), mid + drop * s * s];
  });
  const slope = (2 * drop) / (r - l);
  const out: Point = [r + 50, mid + drop + slope * 50];
  parts.push(`<g class="accent" stroke-width="2">${path([[40, mid], ...curve, out])}${head(out, 1, slope)}</g>`);
  parts.push(`<circle cx="40" cy="${mid}" r="4" fill="currentColor" stroke="none"/>`);
  parts.push(
    `<g stroke-width="1.5">${path([
      [36, mid + 14],
      [66, mid + 14],
    ])}${head([70, mid + 14], 1, 0, 6)}</g>`,
  );
  if (view.speed) parts.push(text([52, mid + 32], view.speed));
  if (view.length) {
    const y = view.down ? top - 26 : bottom + 40;
    parts.push(
      `<g stroke-width="1"><line x1="${l}" y1="${y}" x2="${r}" y2="${y}"/><line x1="${l}" y1="${y - 4}" x2="${l}" y2="${y + 4}"/><line x1="${r}" y1="${y - 4}" x2="${r}" y2="${y + 4}"/></g>`,
    );
    parts.push(text([(l + r) / 2, y - 4], view.length));
  }
  if (view.gap) {
    const x = l - 12;
    parts.push(
      `<g stroke-width="1"><line x1="${x}" y1="${top}" x2="${x}" y2="${bottom}"/><line x1="${x - 4}" y1="${top}" x2="${x + 4}" y2="${top}"/><line x1="${x - 4}" y1="${bottom}" x2="${x + 4}" y2="${bottom}"/></g>`,
    );
    parts.push(text([x - 6, top + 18], view.gap, "end"));
  }
  if (view.offset) {
    const x = r + 8;
    parts.push(
      `<g stroke-width="1"><line x1="${x}" y1="${mid}" x2="${x}" y2="${mid + drop}"/><line x1="${x - 4}" y1="${mid + drop}" x2="${x + 4}" y2="${mid + drop}"/></g>`,
    );
    parts.push(text([x + 6, mid + drop / 2 + 4], view.offset, "start"));
  }
  return svg(width, 200, parts.join(""));
}

/** LineCharge is a charge on a straight line, at a distance from the line's left end in the drawing's units. */
export interface LineCharge {
  readonly at: number;
  readonly q: number;
  readonly label: string;
}

/** chargesOnALine draws point charges on a straight line, their labels above them and the distances between neighbours marked below. */
export function chargesOnALine(
  charges: readonly LineCharge[],
  spans: readonly { readonly from: number; readonly to: number; readonly label: string }[],
  length: number,
): string {
  const [l, r, y] = [40, 300, 70];
  const x = (d: number) => l + (d / length) * (r - l);
  const parts: string[] = [`<g stroke-width="1"><line x1="20" y1="${y}" x2="320" y2="${y}"/></g>`];
  for (const c of charges) parts.push(chargeMark({ at: [round(x(c.at)), y], q: c.q, label: c.label }, 11));
  spans.forEach((s, i) => {
    const yy = y + 34 + i * 26;
    const [a, b] = [x(s.from), x(s.to)];
    parts.push(
      `<g stroke-width="1"><line x1="${round(a)}" y1="${yy}" x2="${round(b)}" y2="${yy}"/><line x1="${round(a)}" y1="${yy - 4}" x2="${round(a)}" y2="${yy + 4}"/><line x1="${round(b)}" y1="${yy - 4}" x2="${round(b)}" y2="${yy + 4}"/></g>`,
    );
    parts.push(text([(a + b) / 2, yy - 5], s.label));
  });
  return svg(width, y + 34 + spans.length * 26, parts.join(""));
}
