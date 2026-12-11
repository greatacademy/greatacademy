import type { Point } from "@ga/subject-math";

/** BeamLoad is a load on a beam: a block resting on it, or a force pushing down or up on it, at a distance from the beam's left end. */
export interface BeamLoad {
  readonly at: number;
  readonly label: string;
  readonly kind: "block" | "down" | "up";
  /** accent draws the load in the accent color, for the one the problem asks about. */
  readonly accent?: boolean;
}

/** BeamSpan is a distance marked under the beam between two points measured from its left end, with its label. */
export interface BeamSpan {
  readonly from: number;
  readonly to: number;
  readonly label: string;
}

/** BeamView describes a beam of a given length on a pivot, its loads and the distances marked under it. */
export interface BeamView {
  readonly length: number;
  readonly pivot: number;
  readonly loads: readonly BeamLoad[];
  readonly spans?: readonly BeamSpan[];
  /** centre marks the beam's centre of mass, for a uniform beam whose weight counts. */
  readonly centre?: string;
}

const round = (x: number) => Math.round(x * 100) / 100;
const text = (at: Point, s: string, anchor = "middle") =>
  `<text x="${round(at[0])}" y="${round(at[1])}" stroke="none" fill="currentColor" text-anchor="${anchor}">${s}</text>`;
const left = 40;
const width = 300;
const beamY = 90;

/** vertical draws a vertical arrow whose tip is at `tip`, pointing down when `down` is true and up otherwise. */
function vertical(x: number, tipY: number, down: boolean, accent: boolean): string {
  const tail = down ? tipY - 40 : tipY + 40;
  const back = down ? tipY - 9 : tipY + 9;
  const group = accent ? ' class="accent"' : "";
  return `<g${group} stroke-width="2"><line x1="${round(x)}" y1="${round(tail)}" x2="${round(x)}" y2="${round(back)}"/><polygon points="${round(x)},${round(tipY)} ${round(x - 4)},${round(back)} ${round(x + 4)},${round(back)}" fill="currentColor" stroke="none"/></g>`;
}

/**
 * beam draws a horizontal beam resting on a triangular pivot, with blocks standing on it and forces pushing on it
 * at their distances from its left end, and the distances named by `spans` marked with dimension lines below it.
 */
export function beam(view: BeamView): string {
  const x = (d: number) => left + (d / view.length) * width;
  const parts: string[] = [];
  parts.push(`<rect x="${left}" y="${beamY}" width="${width}" height="8"/>`);
  const px = x(view.pivot);
  parts.push(`<polygon points="${round(px)},${beamY + 8} ${round(px - 12)},${beamY + 30} ${round(px + 12)},${beamY + 30}"/>`);
  parts.push(`<line x1="${round(px - 22)}" y1="${beamY + 30}" x2="${round(px + 22)}" y2="${beamY + 30}"/>`);
  for (const load of view.loads) {
    const lx = x(load.at);
    if (load.kind === "block") {
      const group = load.accent ? ' class="accent"' : "";
      parts.push(`<g${group}><rect x="${round(lx - 14)}" y="${beamY - 24}" width="28" height="24"/></g>`);
      parts.push(text([lx, beamY - 30], load.label));
    } else if (load.kind === "down") {
      parts.push(vertical(lx, beamY, true, load.accent ?? false));
      parts.push(text([lx, beamY - 46], load.label));
    } else {
      parts.push(vertical(lx, beamY + 8, false, load.accent ?? false));
      parts.push(text([lx + 8, beamY + 54], load.label, "start"));
    }
  }
  if (view.centre !== undefined) {
    const cx = x(view.length / 2);
    parts.push(`<circle cx="${round(cx)}" cy="${beamY + 4}" r="2.5" fill="currentColor" stroke="none"/>`);
    parts.push(vertical(cx, beamY + 48, true, false));
    parts.push(text([cx + 8, beamY + 42], view.centre, "start"));
  }
  (view.spans ?? []).forEach((s, i) => {
    const y = beamY + (view.centre === undefined ? 48 : 68) + i * 24;
    const [a, b] = [x(s.from), x(s.to)];
    parts.push(
      `<g stroke-width="1"><line x1="${round(a)}" y1="${y}" x2="${round(b)}" y2="${y}"/><line x1="${round(a)}" y1="${y - 5}" x2="${round(a)}" y2="${y + 5}"/><line x1="${round(b)}" y1="${y - 5}" x2="${round(b)}" y2="${y + 5}"/></g>`,
    );
    // A label wider than its span goes beside it, clear of the end marks: right of it, or left where the right runs out.
    const w = s.label.length * 7;
    const [lo, hi] = [Math.min(a, b), Math.max(a, b)];
    const beside = hi + 5 + w <= 376 ? text([hi + 5, y + 4], s.label, "start") : text([lo - 5, y + 4], s.label, "end");
    parts.push(w + 8 > hi - lo ? beside : text([(a + b) / 2, y - 4], s.label));
  });
  const h = beamY + (view.centre === undefined ? 60 : 80) + (view.spans?.length ?? 0) * 24;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 ${h}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" font-size="13" text-anchor="middle">${parts.join("")}</svg>`;
}
