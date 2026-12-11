import type { Text } from "./text.ts";

/** ArrowOrigin is a point of a figure arrows are drawn from, such as the dot of a body, in the figure's viewBox (y pointing down). */
export interface ArrowOrigin {
  readonly x: number;
  readonly y: number;
}

/** ArrowLabel is a name an arrow may be given: its symbol, drawn beside the arrow, such as "N", and what it stands for. */
export interface ArrowLabel {
  readonly symbol: string;
  readonly name: Text;
}

/** DrawnArrow is an arrow of a response: the index of its label and of its origin, its direction and its length. */
export interface DrawnArrow {
  readonly label: number;
  readonly origin: number;
  /** angle is the direction in whole degrees, 0 to 359, counterclockwise from the right, as on paper with y pointing up. */
  readonly angle: number;
  /** length is the length in the figure's viewBox, a whole number. */
  readonly length: number;
}

/** MAX_ARROWS is how many arrows a response may have. */
export const MAX_ARROWS = 12;

/** MAX_ARROW_ORIGINS is how many points arrows may be drawn from. */
export const MAX_ARROW_ORIGINS = 4;

/**
 * parseArrows reads a response of arrows: each "label,origin,angle,length" in whole numbers, joined by ";", such as
 * "0,0,270,60;1,0,90,60". It is undefined unless every arrow is of that form, its angle is 0 to 359 and its length
 * positive, there is at least one and at most MAX_ARROWS, and no label is used twice.
 */
export function parseArrows(response: string): readonly DrawnArrow[] | undefined {
  if (response.trim() === "") return undefined;
  const parts = response.split(";");
  if (parts.length > MAX_ARROWS) return undefined;
  const arrows: DrawnArrow[] = [];
  const used = new Set<number>();
  for (const part of parts) {
    const m = /^\s*(\d{1,2})\s*,\s*(\d)\s*,\s*(\d{1,3})\s*,\s*(\d{1,4})\s*$/.exec(part);
    if (!m) return undefined;
    const [label, origin, angle, length] = [Number(m[1]), Number(m[2]), Number(m[3]), Number(m[4])];
    if (angle > 359 || length < 1 || used.has(label)) return undefined;
    used.add(label);
    arrows.push({ label, origin, angle, length });
  }
  return arrows;
}

/** writeArrows writes the response of arrows parseArrows reads, angles and lengths rounded and angles brought into 0 to 359. */
export function writeArrows(arrows: readonly DrawnArrow[]): string {
  return arrows
    .map((a) => `${a.label},${a.origin},${((Math.round(a.angle) % 360) + 360) % 360},${Math.max(1, Math.round(a.length))}`)
    .join(";");
}

/** angleBetween is the smaller angle between two directions, in degrees, 0 to 180. */
export function angleBetween(a: number, b: number): number {
  const d = (((a - b) % 360) + 360) % 360;
  return d > 180 ? 360 - d : d;
}
