import type { Point } from "@ga/subject-math";

const round = (x: number) => Math.round(x * 100) / 100;
const svg = (w: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" font-size="13" text-anchor="middle">${body}</svg>`;
const text = (at: Point, s: string, anchor = "middle") =>
  `<text x="${round(at[0])}" y="${round(at[1])}" stroke="none" fill="currentColor" text-anchor="${anchor}">${s}</text>`;
const line = (a: Point, b: Point, extra = "") =>
  `<line x1="${round(a[0])}" y1="${round(a[1])}" x2="${round(b[0])}" y2="${round(b[1])}"${extra}/>`;
const dashed = ' stroke-dasharray="5 4"';
const circle = (c: Point, r: number, extra = "") => `<circle cx="${round(c[0])}" cy="${round(c[1])}" r="${round(r)}"${extra}/>`;
const ellipse = (c: Point, rx: number, ry: number, extra = "") =>
  `<ellipse cx="${round(c[0])}" cy="${round(c[1])}" rx="${round(rx)}" ry="${round(ry)}"${extra}/>`;
const dot = (at: Point, r = 2.5) => circle(at, r, ' fill="currentColor" stroke="none"');
const shade = ' fill="currentColor" fill-opacity="0.15"';

/** head draws a filled arrowhead with its tip at `tip`, pointing along (dx, dy). */
function head(tip: Point, dx: number, dy: number, size = 8): string {
  const n = Math.hypot(dx, dy) || 1;
  const [ux, uy] = [dx / n, dy / n];
  const back: Point = [tip[0] - ux * size, tip[1] - uy * size];
  const w = size * 0.45;
  return `<polygon points="${round(tip[0])},${round(tip[1])} ${round(back[0] - uy * w)},${round(back[1] + ux * w)} ${round(back[0] + uy * w)},${round(back[1] - ux * w)}" fill="currentColor" stroke="none"/>`;
}
const arrow = (a: Point, b: Point, size = 8) => `${line(a, b)}${head(b, b[0] - a[0], b[1] - a[1], size)}`;
/** span draws a dimension line between two points with ticks at both ends and a label beside its middle. */
function span(a: Point, b: Point, label: string, side: Point): string {
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
  const n = Math.hypot(dx, dy) || 1;
  const [nx, ny] = [(-dy / n) * 4, (dx / n) * 4];
  const mid: Point = [(a[0] + b[0]) / 2 + side[0], (a[1] + b[1]) / 2 + side[1]];
  return `<g stroke-width="1">${line(a, b)}${line([a[0] - nx, a[1] - ny], [a[0] + nx, a[1] + ny])}${line([b[0] - nx, b[1] - ny], [b[0] + nx, b[1] + ny])}</g>${text(mid, label)}`;
}
/** inOut draws a current out of the page (a dot in a circle) or into it (a cross in a circle). */
function inOut(at: Point, out: boolean): string {
  const s = 3.5;
  return `<g stroke-width="1.2">${circle(at, 6)}${out ? dot(at, 1.8) : `${line([at[0] - s, at[1] - s], [at[0] + s, at[1] + s])}${line([at[0] - s, at[1] + s], [at[0] + s, at[1] - s])}`}</g>`;
}

// ---------------------------------------------------------------- Gaussian surfaces and Amperian loops

/** GaussKind is a symmetric distribution of charge or current with the closed surface or loop drawn around it. */
export type GaussKind = "sphere" | "shell" | "line" | "plane" | "coax";

/** GaussView chooses the distribution, where the dashed surface lies (in, between or out), and the label of a charge at the centre. */
export interface GaussView {
  readonly kind: GaussKind;
  readonly at?: "in" | "between" | "out";
  readonly charge?: string;
}

/**
 * gauss draws a distribution with symmetry and, dashed and accented, the Gaussian surface or Amperian loop used on it:
 * a charged sphere of radius R with a sphere of radius r through P; a conducting shell of radii a and b around a charge at
 * its centre, the surface inside the metal; a line of charge λ in a cylinder; a sheet σ crossed by a pillbox; or the
 * cross-section of a coaxial cable, the current out of the page in the core of radius a and into it in the sheath from b
 * to c, with a circle of radius r.
 */
export function gauss(view: GaussView): string {
  const at = view.at ?? "out";
  const c: Point = [150, 110];
  const accent = (s: string) => `<g class="accent"${dashed}>${s}</g>`;
  let body = "";
  switch (view.kind) {
    case "sphere": {
      const R = 50;
      const r = at === "in" ? 30 : 82;
      body += circle(c, R, shade);
      // The charges sit between the inner surface and the sphere's edge, clear of the radii and their labels.
      for (const deg of [-95, -150, 100, 50, 18]) {
        const a = (deg * Math.PI) / 180;
        body += text([c[0] + 40 * Math.cos(a), c[1] + 40 * Math.sin(a) + 4], "+");
      }
      body += accent(circle(c, r));
      const P: Point = [c[0] + r * Math.cos(-Math.PI / 6), c[1] + r * Math.sin(-Math.PI / 6)];
      body += dot(c, 2) + dot(P) + (at === "in" ? text([P[0] + 7, P[1] + 2], "P", "start") : text([P[0] + 10, P[1] - 6], "P", "start"));
      body += `<g stroke-width="1">${line(c, P)}${line(c, [c[0] - R * 0.8, c[1] + R * 0.6])}</g>`;
      body += text([(c[0] + P[0]) / 2 - 2, (c[1] + P[1]) / 2 - 6], "r");
      body += text([c[0] - R * 0.64 - 5, c[1] + R * 0.48 - 3], "R");
      break;
    }
    case "shell": {
      const [a, b] = [45, 68];
      body += `<path d="M ${c[0] - b} ${c[1]} a ${b} ${b} 0 1 0 ${2 * b} 0 a ${b} ${b} 0 1 0 ${-2 * b} 0 Z M ${c[0] - a} ${c[1]} a ${a} ${a} 0 1 1 ${2 * a} 0 a ${a} ${a} 0 1 1 ${-2 * a} 0 Z" fill="currentColor" fill-opacity="0.18" fill-rule="evenodd"/>`;
      body += accent(circle(c, (a + b) / 2));
      body += dot(c, 3) + (view.charge ? text([c[0], c[1] - 9], view.charge) : "");
      body += `<g stroke-width="1">${line(c, [c[0] - a * 0.71, c[1] + a * 0.71])}${line(c, [c[0] + b * 0.87, c[1] + b * 0.5])}</g>`;
      body += text([c[0] - a * 0.36 - 9, c[1] + a * 0.36 + 10], "a");
      body += text([c[0] + b * 0.44 + 5, c[1] + b * 0.25 - 5], "b");
      break;
    }
    case "line": {
      body += line([150, 12], [150, 205], ' stroke-width="3"');
      body += text([162, 24], "λ", "start");
      const [rx, ry, y0, y1] = [48, 12, 62, 158];
      body += accent(
        `${ellipse([150, y0], rx, ry)}${ellipse([150, y1], rx, ry)}${line([150 - rx, y0], [150 - rx, y1])}${line([150 + rx, y0], [150 + rx, y1])}`,
      );
      const P: Point = [150 + rx, 110];
      body += `<g stroke-width="1">${line([150, 110], P)}</g>${dot(P)}${text([P[0] + 8, P[1] + 4], "P", "start")}`;
      body += text([150 + rx / 2, 104], "r");
      body += span([228, y0], [228, y1], "", [0, 0]) + text([238, 114], "l", "start");
      break;
    }
    case "plane": {
      body += `<polygon points="40,150 200,150 262,70 102,70"${shade}/>`;
      body += text([228, 142], "σ", "start");
      const [rx, ry, y0, y1] = [22, 7, 62, 158];
      body += accent(
        `${ellipse([150, y0], rx, ry)}${ellipse([150, y1], rx, ry)}${line([150 - rx, y0], [150 - rx, y1])}${line([150 + rx, y0], [150 + rx, y1])}`,
      );
      body += arrow([150, y0], [150, y0 - 40]) + text([160, y0 - 30], "E", "start");
      body += arrow([150, y1], [150, y1 + 40]) + text([160, y1 + 34], "E", "start");
      body += text([150 + rx + 6, y0 + 4], "A", "start");
      break;
    }
    case "coax": {
      const [a, b, cc] = [24, 58, 72];
      body += circle(c, a, shade) + inOut(c, true);
      body += `<path d="M ${c[0] - cc} ${c[1]} a ${cc} ${cc} 0 1 0 ${2 * cc} 0 a ${cc} ${cc} 0 1 0 ${-2 * cc} 0 Z M ${c[0] - b} ${c[1]} a ${b} ${b} 0 1 1 ${2 * b} 0 a ${b} ${b} 0 1 1 ${-2 * b} 0 Z" fill="currentColor" fill-opacity="0.15" fill-rule="evenodd"/>`;
      for (const k of [0, 1, 2, 3]) {
        const th = Math.PI / 4 + (k * Math.PI) / 2;
        body += inOut([c[0] + 65 * Math.cos(th), c[1] + 65 * Math.sin(th)], false);
      }
      const r = at === "in" ? 14 : at === "between" ? 40 : 88;
      body += accent(circle(c, r));
      body += `<g stroke-width="1">${line(c, [c[0] + r, c[1]])}${line(c, [c[0], c[1] - a])}${line(c, [c[0] + b * Math.cos(2.79), c[1] + b * Math.sin(2.79)])}${line(c, [c[0] - cc, c[1]])}</g>`;
      body += at === "in" ? text([c[0] + r + 3, c[1] + 4], "r", "start") : text([c[0] + r - 5, c[1] - 5], "r", "end");
      body += text([c[0] + 5, c[1] - a - 4], "a", "start");
      body += text([c[0] - 24, c[1] + 23], "b");
      body += text([c[0] - cc + 6, c[1] - 5], "c", "start");
      break;
    }
  }
  return svg(300, 220, body);
}

// ---------------------------------------------------------------- sources and a point P

/** SourceKind is a charged rod, ring or disk, a current loop or arc, or a finite straight wire. */
export type SourceKind = "rod" | "ring" | "disk" | "loop" | "arc" | "wire";

/** SourceView chooses the source and, for an arc, the angle it spans in degrees. */
export interface SourceView {
  readonly kind: SourceKind;
  readonly angle?: number;
}

/**
 * source draws a source of field and the point P where the field is found: a charged rod of length L with P on its
 * axis a distance d beyond its end; a ring, disk or current loop of radius R seen at a slant with P on its axis a
 * distance x from its centre; an arc of current of radius R spanning θ with P at its centre; or a straight wire carrying
 * I with P a distance d from it, the angles θ₁ and θ₂ marked at P between the perpendicular and the wire's ends.
 */
export function source(view: SourceView): string {
  let body = "";
  switch (view.kind) {
    case "rod": {
      body += line([20, 110], [285, 110], `${dashed} stroke-width="1"`);
      body += line([40, 110], [170, 110], ' stroke-width="5"');
      for (const x of [55, 80, 105, 130, 155]) body += text([x, 100], "+");
      const P: Point = [250, 110];
      body += dot(P) + text([P[0], P[1] - 10], "P");
      body += span([40, 135], [170, 135], "L", [0, 16]);
      body += span([170, 135], [250, 135], "d", [0, 16]);
      break;
    }
    case "ring":
    case "disk":
    case "loop": {
      const c: Point = [100, 110];
      body += line([40, 110], [285, 110], `${dashed} stroke-width="1"`);
      body += ellipse(c, 22, 64, view.kind === "disk" ? shade : view.kind === "ring" ? ' stroke-width="3"' : ' stroke-width="2"');
      if (view.kind === "loop") body += head([c[0] + 22, c[1] + 4], 0, -1, 10) + text([c[0] + 32, c[1] - 10], "I", "start");
      if (view.kind === "ring") body += text([c[0] - 34, c[1] - 52], "Q");
      if (view.kind === "disk") body += text([c[0] - 34, c[1] - 52], "σ");
      body += `<g stroke-width="1">${line(c, [c[0], c[1] - 64])}</g>${text([c[0] + 6, c[1] - 26], "R", "start")}`;
      const P: Point = [240, 110];
      body += dot(c, 2) + dot(P) + text([P[0], P[1] - 10], "P");
      body += span([c[0], 190], [P[0], 190], "x", [0, 16]);
      break;
    }
    case "arc": {
      const th = ((view.angle ?? 90) * Math.PI) / 180;
      // An arc of more than a half turn reaches below its centre, so it is drawn smaller about a higher centre.
      const P: Point = th > Math.PI ? [150, 112] : [150, 170];
      const R = th > Math.PI ? 88 : 110;
      const a0 = -Math.PI / 2 - th / 2;
      const a1 = -Math.PI / 2 + th / 2;
      const at = (a: number): Point => [P[0] + R * Math.cos(a), P[1] + R * Math.sin(a)];
      const [s, e] = [at(a0), at(a1)];
      body += `<path d="M ${round(s[0])} ${round(s[1])} A ${R} ${R} 0 ${th > Math.PI ? 1 : 0} 1 ${round(e[0])} ${round(e[1])}" stroke-width="2.5"/>`;
      const m = at(-Math.PI / 2);
      body += head([m[0] + 5, m[1]], 1, 0, 10) + text([m[0], m[1] - 10], "I");
      body += `<g stroke-width="1"${dashed}>${line(P, s)}${line(P, e)}</g>`;
      body += text([(P[0] + e[0]) / 2 - 12 * Math.sin(a1), (P[1] + e[1]) / 2 + 12 * Math.cos(a1) + 4], "R");
      const r = 22;
      const [q0, q1] = [
        [P[0] + r * Math.cos(a0), P[1] + r * Math.sin(a0)] as Point,
        [P[0] + r * Math.cos(a1), P[1] + r * Math.sin(a1)] as Point,
      ];
      body += `<path d="M ${round(q0[0])} ${round(q0[1])} A ${r} ${r} 0 ${th > Math.PI ? 1 : 0} 1 ${round(q1[0])} ${round(q1[1])}" stroke-width="1"/>`;
      body += text([P[0], P[1] - r - 6], "θ");
      body += dot(P) + text([P[0], P[1] + 18], "P");
      break;
    }
    case "wire": {
      const [x, top, bottom] = [90, 30, 175];
      body += line([x, top], [x, bottom], ' stroke-width="2.5"');
      body += head([x, 70], 0, -1, 10) + text([x - 10, 74], "I", "end");
      const P: Point = [220, 130];
      body += dot(P) + text([P[0] + 10, P[1] + 4], "P", "start");
      body += `<g stroke-width="1">${line([x, P[1]], P, dashed)}${line(P, [x, top])}${line(P, [x, bottom])}</g>`;
      body += text([(x + P[0]) / 2, P[1] - 6], "d");
      body += text([P[0] - 32, P[1] - 14], "θ₁");
      body += text([P[0] - 34, P[1] + 22], "θ₂");
      break;
    }
  }
  return svg(300, 220, body);
}

// ---------------------------------------------------------------- exponential curves

/**
 * exponential lists points of a curve that rises to `top` as top·(1 − e^(−t/τ)) or falls from it as top·e^(−t/τ), from
 * t = 0 to tMax, for a graph of charging or discharging.
 */
export function exponential(tau: number, tMax: number, rise: boolean, top: number, steps = 48): Point[] {
  const points: Point[] = [];
  for (let i = 0; i <= steps; i++) {
    const time = (tMax * i) / steps;
    const f = Math.exp(-time / tau);
    points.push([time, (rise ? 1 - f : f) * top]);
  }
  return points;
}
