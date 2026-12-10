const round = (x: number) => Math.round(x * 100) / 100;
const svg = (w: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" font-size="12" text-anchor="middle">${body}</svg>`;
const text = (x: number, y: number, s: string, anchor = "middle") =>
  `<text x="${round(x)}" y="${round(y)}" stroke="none" fill="currentColor" text-anchor="${anchor}">${s}</text>`;
/** label writes a number of a scale, with a true minus sign. */
const label = (v: number) => String(round(v)).replace("-", "−");

/** ScaleView is a scale marked every `minor` units from `min` to `max`, numbered every `every` units. */
export interface ScaleView {
  readonly min: number;
  readonly max: number;
  readonly minor: number;
  readonly every: number;
}

/** marks lists the values of a scale's marks, each with whether it is numbered and whether it is a half mark. */
function marks(view: ScaleView): { v: number; numbered: boolean; half: boolean }[] {
  const n = Math.round((view.max - view.min) / view.minor);
  const per = Math.round(view.every / view.minor);
  return Array.from({ length: n + 1 }, (_, i) => ({
    v: view.min + i * view.minor,
    numbered: i % per === 0,
    half: per % 2 === 0 && i % per === per / 2,
  }));
}

/** ThermometerView is a liquid thermometer's scale in degrees Celsius and the temperature it shows. */
export interface ThermometerView extends ScaleView {
  readonly reading: number;
}

/**
 * thermometer draws an upright liquid thermometer whose column of liquid rises from the bulb to `reading` on a scale in
 * degrees Celsius, as a self-contained SVG in `currentColor`, so that a learner reads it as a real one, the zero
 * included and readings below it counted downwards.
 */
export function thermometer(view: ThermometerView): string {
  const top = 30;
  const length = 250;
  const y = (v: number) => round(top + 10 + ((view.max - v) / (view.max - view.min)) * (length - 20));
  const bottom = top + length;
  let ticks = "";
  let numbers = "";
  for (const m of marks(view)) {
    const w = m.numbered ? 16 : m.half ? 11 : 7;
    ticks += `<line x1="62" y1="${y(m.v)}" x2="${62 + w}" y2="${y(m.v)}"/>`;
    if (m.numbered) numbers += text(84, y(m.v) + 4, label(m.v), "start");
  }
  const tube = `<path d="M44,${bottom} V${top + 4} a7,7 0 0 1 14,0 V${bottom}"/><circle cx="51" cy="${bottom + 13}" r="14"/>`;
  const column = `<g class="accent" fill="currentColor" stroke="none"><rect x="47.5" y="${y(view.reading)}" width="7" height="${round(bottom - y(view.reading) + 4)}"/><circle cx="51" cy="${bottom + 13}" r="11"/></g>`;
  return svg(130, bottom + 34, `<g stroke-width="1">${ticks}</g>${numbers}${text(84, top - 12, "°C", "start")}${column}${tube}`);
}

/** CylinderView is a measuring cylinder's scale in millilitres, the level its liquid stands at, and whether a solid lies under it. */
export interface CylinderView extends ScaleView {
  readonly level: number;
  /** solid hangs a stone on a thread under the surface, for measuring its volume by the rise of the liquid. */
  readonly solid?: boolean;
}

/**
 * measuringCylinder draws a measuring cylinder graduated in millilitres with liquid standing at `level`, read at the
 * bottom of its curved surface, as a self-contained SVG in `currentColor`; with `solid`, a stone on a thread lies under
 * the surface.
 */
export function measuringCylinder(view: CylinderView): string {
  const top = 30;
  const length = 240;
  const y = (v: number) => round(top + 20 + ((view.max - v) / view.max) * (length - 30));
  const bottom = top + length;
  const [l, r] = [60, 130];
  let ticks = "";
  let numbers = "";
  for (const m of marks({ ...view, min: 0 })) {
    if (m.v === 0) continue;
    const w = m.numbered ? 22 : m.half ? 15 : 9;
    ticks += `<line x1="${l}" y1="${y(m.v)}" x2="${l + w}" y2="${y(m.v)}"/>`;
    if (m.numbered) numbers += text(l - 6, y(m.v) + 4, label(m.v), "end");
  }
  const ly = y(view.level);
  const surface = `M${l},${ly - 4} Q${(l + r) / 2},${ly + 4} ${r},${ly - 4}`;
  const liquid = `<path class="accent" d="${surface} V${bottom} H${l} Z" fill="currentColor" fill-opacity="0.16" stroke="none"/><path class="accent" d="${surface}" stroke-width="1.2"/>`;
  const glass = `<path d="M${l - 6},${top} H${l} V${bottom} H${r} V${top} H${r + 6}"/><path d="M${l - 16},${bottom + 8} H${r + 16}" stroke-width="3"/>`;
  const stone = view.solid
    ? `<line x1="${(l + r) / 2}" y1="${top - 14}" x2="${(l + r) / 2}" y2="${bottom - 40}" stroke-width="1"/><path d="M${(l + r) / 2 - 18},${bottom - 38} q4,-10 18,-6 q16,-2 18,8 q2,14 -16,16 q-18,0 -20,-18 Z" fill="currentColor" fill-opacity="0.35"/>`
    : "";
  return svg(170, bottom + 18, `${liquid}<g stroke-width="1">${ticks}</g>${numbers}${text(l - 6, top - 6, "mL", "end")}${glass}${stone}`);
}

/** BalanceView is what lies in the right pan of a beam balance, in grams, and where its rider stands on its scale. */
export interface BalanceView {
  /** weights are the masses of the pieces in the pan, in grams. */
  readonly weights: readonly number[];
  /** rider is the reading of the rider, in grams, on a scale from 0 to `scale` marked every `minor`. */
  readonly rider: number;
  readonly scale: number;
  readonly minor: number;
}

/**
 * balance draws the pieces of a beam balance's set of weights that lie in its pan, each marked with its mass, and the
 * scale of its rider with the rider standing at its reading, read at the rider's left edge, as a self-contained SVG in
 * `currentColor`.
 */
export function balance(view: BalanceView): string {
  let pieces = "";
  let x = 20;
  for (const w of view.weights) {
    const width = w >= 50 ? 46 : w >= 10 ? 38 : 32;
    const height = w >= 100 ? 40 : w >= 50 ? 34 : w >= 10 ? 28 : 22;
    pieces += `<rect x="${x}" y="${66 - height}" width="${width}" height="${height}" rx="4" fill="currentColor" fill-opacity="0.12"/><rect x="${x + width / 2 - 6}" y="${60 - height}" width="12" height="6" rx="2"/>${text(x + width / 2, 66 - height / 2 + 4, `${label(w)} g`)}`;
    x += width + 12;
  }
  const s0 = 20;
  const len = 300;
  const sx = (g: number) => round(s0 + (g / view.scale) * len);
  let ticks = "";
  let numbers = "";
  const n = Math.round(view.scale / view.minor);
  const per = Math.round(1 / view.minor);
  for (let i = 0; i <= n; i++) {
    const g = i * view.minor;
    const major = i % per === 0;
    ticks += `<line x1="${sx(g)}" y1="104" x2="${sx(g)}" y2="${104 + (major ? 12 : per % 2 === 0 && i % per === per / 2 ? 9 : 6)}"/>`;
    if (major) numbers += text(sx(g), 132, label(g));
  }
  const bar = `<rect x="${s0 - 10}" y="98" width="${len + 20}" height="40" rx="2"/>`;
  const rider = `<path class="accent" d="M${sx(view.rider)},96 V122 H${sx(view.rider) + 9} V96 Z" fill="currentColor" fill-opacity="0.5"/>`;
  return svg(
    Math.max(x + 8, len + 60),
    150,
    `${pieces}${bar}<g stroke-width="1">${ticks}</g>${numbers}${text(s0 + len + 14, 132, "g", "start")}${rider}`,
  );
}

/** SpringBalanceView is a spring balance's scale in newtons and the force it shows; `load` hangs a block from its hook. */
export interface SpringBalanceView extends ScaleView {
  readonly reading: number;
  readonly load?: boolean;
}

/**
 * springBalance draws an upright spring balance with its scale in newtons on the left of its slot and its pointer at
 * `reading`, as a self-contained SVG in `currentColor`; with `load`, a block hangs from its hook.
 */
export function springBalance(view: SpringBalanceView): string {
  const top = 40;
  const length = 220;
  const y = (v: number) => round(top + 14 + ((v - view.min) / (view.max - view.min)) * (length - 28));
  const bottom = top + length;
  let ticks = "";
  let numbers = "";
  for (const m of marks(view)) {
    const w = m.numbered ? 16 : m.half ? 11 : 7;
    ticks += `<line x1="${76 - w}" y1="${y(m.v)}" x2="76" y2="${y(m.v)}"/>`;
    if (m.numbered) numbers += text(52, y(m.v) + 4, label(m.v), "end");
  }
  const ring = `<circle cx="80" cy="18" r="8"/><line x1="80" y1="26" x2="80" y2="${top}"/>`;
  const casing = `<rect x="40" y="${top}" width="80" height="${length}" rx="6"/><rect x="78" y="${top + 8}" width="8" height="${length - 16}" rx="3"/>`;
  const py = y(view.reading);
  const pointer = `<path class="accent" d="M88,${py - 5} L76,${py} L88,${py + 5} Z" fill="currentColor" stroke-linejoin="miter"/><line class="accent" x1="88" y1="${py}" x2="96" y2="${py}" stroke-width="2"/>`;
  const hook = `<line x1="82" y1="${bottom}" x2="82" y2="${bottom + 16}"/><path d="M82,${bottom + 16} q0,10 -8,10 q-6,0 -6,-6"/>`;
  const block = view.load
    ? `<line x1="74" y1="${bottom + 22}" x2="74" y2="${bottom + 34}" stroke-width="1"/><rect x="56" y="${bottom + 34}" width="36" height="30" fill="currentColor" fill-opacity="0.15"/>`
    : "";
  return svg(
    150,
    bottom + (view.load ? 72 : 34),
    `${ring}${casing}<g stroke-width="1">${ticks}</g>${numbers}${text(52, top - 4, "N", "end")}${pointer}${hook}${block}`,
  );
}

/** StopwatchView is the time a mechanical stopwatch shows, in seconds. */
export interface StopwatchView {
  readonly seconds: number;
}

/**
 * stopwatch draws a mechanical stopwatch whose small dial counts minutes from 0 to 15 marked every half minute and
 * whose large dial turns once every 30 seconds, numbered 0 to 25 outside and 30 to 55 inside, marked every half
 * second, as a self-contained SVG in `currentColor`. The minute hand stands between its marks as a real one does, so
 * a learner reads from it whether the seconds lie in the first or the second half of the minute.
 */
export function stopwatch(view: StopwatchView): string {
  const [cx, cy, r] = [130, 150, 104];
  const at = (a: number, d: number, ox = cx, oy = cy): [number, number] => [ox + d * Math.sin(a), oy - d * Math.cos(a)];
  let big = "";
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * 2 * Math.PI;
    const len = i % 10 === 0 ? 14 : i % 2 === 0 ? 9 : 5;
    const [x1, y1] = at(a, r);
    const [x2, y2] = at(a, r - len);
    big += `<line x1="${round(x1)}" y1="${round(y1)}" x2="${round(x2)}" y2="${round(y2)}"/>`;
    if (i % 10 === 0) {
      const [ox, oy] = at(a, r + 13);
      const [ix, iy] = at(a, r - 26);
      big +=
        text(ox, oy + 4, String(i / 2)) +
        `<text x="${round(ix)}" y="${round(iy + 4)}" stroke="none" fill="currentColor" font-size="10">${i / 2 + 30}</text>`;
    }
  }
  const [mx, my, mr] = [cx, cy - 38, 28];
  let small = `<circle cx="${mx}" cy="${my}" r="${mr}"/>`;
  for (let i = 0; i < 30; i++) {
    const a = (i / 30) * 2 * Math.PI;
    const [x1, y1] = at(a, mr, mx, my);
    const [x2, y2] = at(a, mr - (i % 2 === 0 ? 6 : 3), mx, my);
    small += `<line x1="${round(x1)}" y1="${round(y1)}" x2="${round(x2)}" y2="${round(y2)}"/>`;
    if (i % 2 === 0 && (i / 2) % 5 === 0) {
      const [nx, ny] = at(a, mr - 13, mx, my);
      small += `<text x="${round(nx)}" y="${round(ny + 3)}" stroke="none" fill="currentColor" font-size="8">${i / 2}</text>`;
    }
  }
  const hand = (ox: number, oy: number, a: number, d: number, w: number) => {
    const [x, y] = at(a, d, ox, oy);
    return `<line class="accent" x1="${ox}" y1="${oy}" x2="${round(x)}" y2="${round(y)}" stroke-width="${w}" stroke-linecap="round"/><circle class="accent" cx="${ox}" cy="${oy}" r="${w + 1}" fill="currentColor" stroke="none"/>`;
  };
  const minutes = view.seconds / 60;
  const secHand = hand(cx, cy, ((view.seconds % 30) / 30) * 2 * Math.PI, r - 8, 2);
  const minHand = hand(mx, my, (minutes / 15) * 2 * Math.PI, mr - 5, 1.5);
  const crown = `<rect x="${cx - 9}" y="${cy - r - 34}" width="18" height="12" rx="2"/>`;
  return svg(
    260,
    cy + r + 26,
    `${crown}<circle cx="${cx}" cy="${cy}" r="${r + 20}"/><g stroke-width="1">${big}${small}</g><text x="${mx}" y="${my + 20}" stroke="none" fill="currentColor" font-size="8">min</text>${text(cx, cy + 50, "s")}${minHand}${secHand}`,
  );
}
