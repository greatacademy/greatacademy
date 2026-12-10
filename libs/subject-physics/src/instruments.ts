/** RulerView is a stretch of a centimetre ruler marked in millimetres, and an object laid along it, in centimetres. */
export interface RulerView {
  /** from and to are the whole centimetres the ruler shows. */
  readonly from: number;
  readonly to: number;
  /** start and end are where the object's ends lie on the ruler. */
  readonly start: number;
  readonly end: number;
}

const round = (x: number) => Math.round(x * 100) / 100;

/**
 * ruler draws a stretch of a centimetre ruler marked in millimetres, numbered every centimetre, with a block laid along
 * it from `start` to `end`, as a self-contained SVG in `currentColor`. The block's ends are drawn exactly where they
 * lie, so a learner reads them as from a real ruler, estimating the tenth of a millimetre.
 */
export function ruler(view: RulerView): string {
  const scale = 80;
  const pad = 18;
  const x = (cm: number) => round(pad + (cm - view.from) * scale);
  const top = 46;
  const length = (view.to - view.from) * scale;
  let ticks = "";
  let numbers = "";
  for (let mm = view.from * 10; mm <= view.to * 10; mm++) {
    const tick = mm % 10 === 0 ? 18 : mm % 5 === 0 ? 13 : 8;
    ticks += `<line x1="${x(mm / 10)}" y1="${top}" x2="${x(mm / 10)}" y2="${top + tick}"/>`;
    if (mm % 10 === 0) numbers += `<text x="${x(mm / 10)}" y="${top + 34}">${mm / 10}</text>`;
  }
  const block = `<rect class="accent" x="${x(view.start)}" y="12" width="${round((view.end - view.start) * scale)}" height="${top - 12}" fill="currentColor" fill-opacity="0.18"/>`;
  const body = `<rect x="${pad - 10}" y="${top}" width="${length + 20}" height="44" rx="2"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${length + 2 * pad + 22} ${top + 50}" fill="none" stroke="currentColor" stroke-width="1" font-size="13" text-anchor="middle">${body}<g stroke-width="0.9">${ticks}</g><g stroke="none" fill="currentColor">${numbers}<text x="${x(view.to) + 14}" y="${top + 34}" text-anchor="start">cm</text></g>${block}</svg>`;
}
