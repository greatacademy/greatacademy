/** RoadmapCourse is a course as the roadmap needs it: its id and the courses it builds on. */
export interface RoadmapCourse {
  readonly id: string;
  readonly buildsOn: readonly string[];
}

/** RoadmapBox is a course placed on the roadmap: its box's left and top edges. */
export interface RoadmapBox {
  readonly id: string;
  readonly x: number;
  readonly y: number;
}

/** RoadmapEdge is the line from a course up to a course that builds on it, as an SVG path. */
export interface RoadmapEdge {
  readonly from: string;
  readonly to: string;
  readonly path: string;
}

/** Roadmap is a subject's courses laid out with the first courses at the bottom, each above what it builds on. */
export interface Roadmap {
  readonly width: number;
  readonly height: number;
  readonly boxes: readonly RoadmapBox[];
  readonly edges: readonly RoadmapEdge[];
}

/** RoadmapSize is the size of a course's box and the space between boxes and rows. */
export interface RoadmapSize {
  readonly boxWidth: number;
  readonly boxHeight: number;
  readonly gap: number;
  readonly rowGap: number;
}

/**
 * Placement is how a graph is laid out: "map", the course roadmap's, gathers the lines of courses that lead on to the
 * same courses at a junction, settles courses just above what they build on and stands each chain of courses in one
 * column, as a hand-drawn map does; "balance" only sets each row as near the middle of its neighbors as the space
 * between boxes allows, which keeps a large graph such as a course's topics narrow.
 */
export type Placement = "map" | "balance";

/** ROADMAP_SIZE is the size the web draws the course roadmap at. */
export const ROADMAP_SIZE: RoadmapSize = { boxWidth: 120, boxHeight: 40, gap: 16, rowGap: 40 };

/**
 * A slot in a row: a course's box, a junction where the lines from several courses meet before they part for the
 * courses that build on them all, or a point a line passes through on its way to a row further up.
 */
interface Slot {
  readonly id?: string;
  /** joint is whether the slot is a junction. */
  readonly joint: boolean;
  readonly row: number;
  /** below and above are the slots of the rows below and above joined to this one. */
  readonly below: Slot[];
  readonly above: Slot[];
  order: number;
  x: number;
}

/** Junction is where the lines from courses `from` meet, then part for the courses `to`, each of which builds on them all. */
interface Junction {
  readonly id: string;
  readonly from: readonly string[];
  readonly to: readonly string[];
}

const SWEEPS = 24;
const BALANCE_ROUNDS = 24;
// JOINT_GAP is how many times the space between rows the gap with a junction in it is, so that the lines part clearly.
const JOINT_GAP = 1.75;

/** boxed tells a course's box from a junction or a point a line passes through, which take no room in their row. */
const boxed = (s: Slot) => !!s.id && !s.joint;

/**
 * layoutRoadmap places courses in rows, each above the highest course it builds on, and orders each row to cross few
 * lines, then sets each box over the middle of its neighbors. A course reached from another through a third is joined to
 * it only through the third. With "map" placement, the course roadmap's, a chain of courses that leads into a course
 * further up is pulled up beside it, while a course led into by as many lines as leave it stays just above what it
 * builds on; where two or more courses each build on the same two or more courses, their lines meet at a junction in
 * the gap below them instead of crossing one another; and a run of courses, one after another, stands in one column, as
 * on a hand-drawn map. It is deterministic: the same courses
 * in the same order give the same roadmap. Courses it builds on outside `courses` are left out.
 */
export function layoutRoadmap(courses: readonly RoadmapCourse[], size: RoadmapSize = ROADMAP_SIZE, placement: Placement = "map"): Roadmap {
  const ids = courses.map((c) => c.id);
  const known = new Set(ids);
  const direct = new Map(courses.map((c) => [c.id, [...new Set(c.buildsOn)].filter((id) => id !== c.id && known.has(id))]));
  const reduced = reduce(ids, direct);
  const joined = placement === "map";
  const joints = joined ? junctions(ids, reduced) : [];
  const joint = new Set(joints.map((j) => j.id));
  const via = new Map<string, string>();
  const before = new Map(ids.map((id) => [id, [...(reduced.get(id) ?? [])]]));
  for (const j of joints) {
    before.set(j.id, [...j.from]);
    for (const to of j.to) {
      before.set(to, [...(before.get(to) ?? []).filter((b) => !j.from.includes(b)), j.id]);
      for (const from of j.from) via.set(`${from}>${to}`, j.id);
    }
  }
  const nodes = [...ids, ...joints.map((j) => j.id)];
  const after = new Map(nodes.map((id) => [id, [] as string[]]));
  for (const id of nodes) for (const b of before.get(id) ?? []) after.get(b)?.push(id);

  // With junctions, courses take the even rows and junctions the odd rows between them.
  const step = (from: string, to: string) => (!joined ? 1 : joint.has(from) || joint.has(to) ? 1 : 2);
  const rank = rows(nodes, before, after, step, joined ? new Set(ids) : undefined);
  const top = Math.max(0, ...rank.values());

  // Slots, met depth first from the first courses so that a course and what follows it start side by side.
  const grid: Slot[][] = Array.from({ length: top + 1 }, () => []);
  const box = new Map<string, Slot>();
  const lines = new Map<string, Slot[]>();
  const place = (id: string | undefined, row: number): Slot => {
    const slot: Slot = { id, joint: !!id && joint.has(id), row, below: [], above: [], order: 0, x: 0 };
    grid[row]?.push(slot);
    return slot;
  };
  const visit = (id: string) => {
    if (box.has(id)) return;
    box.set(id, place(id, rank.get(id) ?? 0));
    for (const b of before.get(id) ?? []) visit(b);
    for (const next of after.get(id) ?? []) visit(next);
  };
  for (const id of nodes) if ((before.get(id) ?? []).length === 0) visit(id);
  for (const id of nodes) visit(id);
  for (const to of nodes) {
    for (const from of before.get(to) ?? []) {
      const slots = [box.get(from) as Slot];
      for (let r = (rank.get(from) ?? 0) + 1; r < (rank.get(to) ?? 0); r++) slots.push(place(undefined, r));
      slots.push(box.get(to) as Slot);
      for (let k = 1; k < slots.length; k++) {
        slots[k - 1]?.above.push(slots[k] as Slot);
        slots[k]?.below.push(slots[k - 1] as Slot);
      }
      lines.set(`${from}>${to}`, slots);
    }
  }
  for (const row of grid) number(row);
  order(grid);
  balance(grid, size);
  if (joined) straighten(grid, size);

  // Rows from the top down: a row of boxes, then the gap to the next, wider where a junction sits in the middle of it.
  const tall = (row: number) => !joined || row % 2 === 0;
  const meets = (row: number) => !!grid[row]?.some((s) => s.joint);
  const rowTop: number[] = [];
  let height = 0;
  for (let r = top, y = 0; r >= 0; r--) {
    if (!tall(r)) continue;
    rowTop[r] = y;
    height = y + size.boxHeight;
    const gap = joined && meets(r - 1) ? size.rowGap * JOINT_GAP : size.rowGap;
    if (joined && r > 0) rowTop[r - 1] = height + gap / 2;
    y = height + gap;
  }
  const all = grid.flat();
  const half = (s: Slot) => (boxed(s) ? size.boxWidth / 2 : 0);
  const leftmost = Math.min(...all.map((s) => s.x - half(s)));
  const rightmost = Math.max(...all.map((s) => s.x + half(s)));
  const yOf = (s: Slot) => rowTop[s.row] ?? 0;
  const xOf = (s: Slot) => round(s.x - leftmost);
  // A slot spans its row when it is a box or a point a line passes through in a row of boxes; elsewhere it is a point.
  const tallOf = (s: Slot) => (tall(s.row) && !s.joint ? size.boxHeight : 0);
  const boxes = ids.flatMap((id) => {
    const s = box.get(id);
    return s ? [{ id, x: round(s.x - leftmost - size.boxWidth / 2), y: yOf(s) }] : [];
  });
  const draw = (slots: readonly Slot[]) => {
    // A line passes straight through a gap without a junction.
    const on = slots.filter((s, k) => k === 0 || k === slots.length - 1 || s.id || tall(s.row) || meets(s.row));
    let path = `M${xOf(on[0] as Slot)} ${yOf(on[0] as Slot)}`;
    for (let k = 1; k < on.length; k++) {
      const prev = on[k - 1] as Slot;
      const s = on[k] as Slot;
      const bottom = yOf(s) + tallOf(s);
      const mid = round((yOf(prev) + bottom) / 2);
      path += ` C${xOf(prev)} ${mid} ${xOf(s)} ${mid} ${xOf(s)} ${round(bottom)}`;
      if (!s.id && tallOf(s) > 0) path += ` L${xOf(s)} ${yOf(s)}`;
    }
    return path;
  };
  const edges = ids.flatMap((to) =>
    (reduced.get(to) ?? []).map((from) => {
      const j = via.get(`${from}>${to}`);
      const slots = j
        ? [...(lines.get(`${from}>${j}`) ?? []), ...(lines.get(`${j}>${to}`) ?? []).slice(1)]
        : (lines.get(`${from}>${to}`) ?? []);
      return { from, to, path: draw(slots) };
    }),
  );
  return {
    width: all.length ? round(rightmost - leftmost) : 0,
    height: round(height),
    boxes,
    edges,
  };
}

/**
 * junctions finds courses that two or more courses each build on all of, two or more of them, and gives each such group
 * a junction, the group that most lines pass through first; a course is led into through at most one junction.
 */
function junctions(ids: readonly string[], before: ReadonlyMap<string, readonly string[]>): Junction[] {
  const groups = new Map<string, readonly string[]>();
  for (const id of ids) {
    const list = before.get(id) ?? [];
    if (list.length >= 2) groups.set([...list].sort().join(" "), list);
  }
  const found: Junction[] = [];
  const taken = new Set<string>();
  const candidates = [...groups.values()].map((from) => ({
    from,
    to: ids.filter((id) => from.every((f) => (before.get(id) ?? []).includes(f))),
  }));
  candidates.sort((a, b) => b.from.length * b.to.length - a.from.length * a.to.length);
  for (const c of candidates) {
    const to = c.to.filter((id) => !taken.has(id));
    if (to.length < 2) continue;
    for (const id of to) taken.add(id);
    found.push({ id: `\u0000junction-${found.length}`, from: c.from, to });
  }
  return found;
}

/** reduce drops a course's link to one it also reaches through another course it builds on. */
function reduce(ids: readonly string[], direct: ReadonlyMap<string, readonly string[]>): Map<string, string[]> {
  const below = new Map<string, Set<string>>();
  const reach = (id: string, seen: Set<string>): Set<string> => {
    const found = below.get(id);
    if (found) return found;
    const all = new Set<string>();
    if (seen.has(id)) return all;
    seen.add(id);
    for (const b of direct.get(id) ?? []) {
      all.add(b);
      for (const r of reach(b, seen)) all.add(r);
    }
    below.set(id, all);
    return all;
  };
  return new Map(
    ids.map((id) => {
      const list = direct.get(id) ?? [];
      return [id, list.filter((b) => !list.some((other) => other !== b && reach(other, new Set()).has(b)))];
    }),
  );
}

/**
 * rows ranks courses: `step` rows above the highest course each builds on, then as high as the courses after it allow.
 * Of those in `settle`, any led into by at least as many lines as leave it then goes back down above what it builds on,
 * so that only a chain pulled up whole stands beside the course it leads into.
 */
function rows(
  ids: readonly string[],
  before: ReadonlyMap<string, readonly string[]>,
  after: ReadonlyMap<string, readonly string[]>,
  step: (from: string, to: string) => number,
  settle?: ReadonlySet<string>,
): Map<string, number> {
  const rank = new Map<string, number>();
  const rankOf = (id: string, seen: Set<string>): number => {
    const found = rank.get(id);
    if (found !== undefined) return found;
    if (seen.has(id)) return 0;
    seen.add(id);
    const r = Math.max(0, ...(before.get(id) ?? []).map((b) => rankOf(b, seen) + step(b, id)));
    rank.set(id, r);
    return r;
  };
  for (const id of ids) rankOf(id, new Set());
  for (const id of [...ids].sort((a, b) => (rank.get(b) ?? 0) - (rank.get(a) ?? 0))) {
    const next = after.get(id) ?? [];
    if (next.length > 0) {
      rank.set(id, Math.max(rank.get(id) ?? 0, Math.min(...next.map((n) => (rank.get(n) ?? 0) - step(id, n)))));
    }
  }
  if (settle) {
    for (const id of [...ids].sort((a, b) => (rank.get(a) ?? 0) - (rank.get(b) ?? 0))) {
      const prev = before.get(id) ?? [];
      if (!settle.has(id) || prev.length === 0 || prev.length < (after.get(id) ?? []).length) continue;
      rank.set(id, Math.max(...prev.map((b) => (rank.get(b) ?? 0) + step(b, id))));
    }
  }
  return rank;
}

/** order sorts each row by the middle place of its neighbors, sweeping up and down, then swaps neighbors that cross less. */
function order(grid: Slot[][]) {
  const median = (slots: readonly Slot[], own: number) => {
    if (slots.length === 0) return own;
    const sorted = slots.map((s) => s.order).sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    return sorted.length % 2 ? (sorted[mid] as number) : ((sorted[mid - 1] as number) + (sorted[mid] as number)) / 2;
  };
  const sortBy = (row: Slot[], key: (s: Slot) => number) => {
    const keys = new Map(row.map((s) => [s, key(s)]));
    row.sort((a, b) => (keys.get(a) ?? 0) - (keys.get(b) ?? 0) || a.order - b.order);
    number(row);
  };
  let best = grid.map((row) => [...row]);
  let fewest = crossings(grid);
  for (let sweep = 0; sweep < SWEEPS && fewest > 0; sweep++) {
    if (sweep % 2 === 0) for (const row of grid.slice(1)) sortBy(row, (s) => median(s.below, s.order));
    else for (const row of grid.slice(0, -1).reverse()) sortBy(row, (s) => median(s.above, s.order));
    for (const row of grid) transpose(row);
    const now = crossings(grid);
    if (now < fewest) {
      fewest = now;
      best = grid.map((row) => [...row]);
    }
  }
  best.forEach((row, r) => {
    grid[r] = row;
    number(row);
  });
}

/** transpose swaps neighbors in a row while that crosses fewer lines to the rows above and below. */
function transpose(row: Slot[]) {
  const cross = (a: Slot, b: Slot) => {
    let n = 0;
    for (const side of ["below", "above"] as const) {
      for (const p of a[side]) for (const q of b[side]) if (p.order > q.order) n++;
    }
    return n;
  };
  for (let pass = 0, swapped = true; swapped && pass < row.length; pass++) {
    swapped = false;
    for (let i = 0; i + 1 < row.length; i++) {
      const a = row[i] as Slot;
      const b = row[i + 1] as Slot;
      if (cross(b, a) < cross(a, b)) {
        row[i] = b;
        row[i + 1] = a;
        number(row);
        swapped = true;
      }
    }
  }
}

/**
 * balance sets each row, in turn up and down, as near the middle of each slot's neighbors as the space between boxes
 * allows: the nearest placement in order, found by pooling adjacent slots that would overlap.
 */
function balance(grid: Slot[][], size: RoadmapSize) {
  const space = spacing(size);
  for (const row of grid) {
    let at = 0;
    row.forEach((s, i) => {
      if (i > 0) at += space(row[i - 1] as Slot, s);
      s.x = at;
    });
  }
  const settle = (row: Slot[]) => {
    // Each slot's offset from the first when packed tight; wanted places less these must not decrease along the row.
    const offset: number[] = [];
    row.forEach((s, i) => {
      offset.push(i === 0 ? 0 : (offset[i - 1] as number) + space(row[i - 1] as Slot, s));
    });
    const want = row.map((s, i) => {
      const near = [...s.below, ...s.above];
      return (near.length > 0 ? near.reduce((sum, n) => sum + n.x, 0) / near.length : s.x) - (offset[i] as number);
    });
    const pools: { sum: number; n: number }[] = [];
    for (const w of want) {
      pools.push({ sum: w, n: 1 });
      while (pools.length > 1) {
        const last = pools[pools.length - 1] as { sum: number; n: number };
        const prev = pools[pools.length - 2] as { sum: number; n: number };
        if (prev.sum / prev.n <= last.sum / last.n) break;
        pools.pop();
        prev.sum += last.sum;
        prev.n += last.n;
      }
    }
    let i = 0;
    for (const pool of pools) {
      for (let k = 0; k < pool.n; k++, i++) (row[i] as Slot).x = pool.sum / pool.n + (offset[i] as number);
    }
  };
  for (let round = 0; round < BALANCE_ROUNDS; round++) {
    for (const row of round % 2 === 0 ? grid : [...grid].reverse()) settle(row);
  }
}

/**
 * straighten stands courses in columns. From the bottom up it joins slots to slots above them that one or two lines come
 * into, never across another join: the slot that comes up from furthest below chooses first, then the one with fewer
 * lines leaving it, and each takes the slot that leads furthest up, then the one with fewer lines coming in, then the
 * nearest. Each column so formed then moves as one, as near the middle of its neighbors as its rows leave room for.
 * Junctions, and courses that three or more lines come into, stay in the middle of their lines.
 */
function straighten(grid: Slot[][], size: RoadmapSize) {
  const space = spacing(size);
  // A point a line passes through counts the lines of the course the line comes from or goes to.
  const coming = (s: Slot): number => (s.id ? s.below.length : coming(s.above[0] as Slot));
  const leaving = (s: Slot): number => (s.id ? s.above.length : leaving(s.below[0] as Slot));
  // highest and lowest are the rows a slot leads up to and comes up from, so that the longest way continues a column.
  const far = (side: "above" | "below", pick: (...n: number[]) => number) => {
    const found = new Map<Slot, number>();
    const go = (s: Slot): number => {
      const known = found.get(s);
      if (known !== undefined) return known;
      const r = pick(s.row, ...s[side].map(go));
      found.set(s, r);
      return r;
    };
    return go;
  };
  const highest = far("above", Math.max);
  const lowest = far("below", Math.min);
  const up = new Map<Slot, Slot>();
  const down = new Map<Slot, Slot>();
  for (const row of grid) {
    const joins: [Slot, Slot][] = [];
    const turn = row.filter((s) => !s.joint).sort((a, b) => lowest(a) - lowest(b) || leaving(a) - leaving(b) || a.order - b.order);
    for (const s of turn) {
      const pick = s.above
        .filter((c) => !c.joint && !down.has(c) && coming(c) <= 2 && joins.every(([p, q]) => (p.order - s.order) * (q.order - c.order) > 0))
        .sort(
          (a, b) => highest(b) - highest(a) || coming(a) - coming(b) || Math.abs(a.x - s.x) - Math.abs(b.x - s.x) || a.order - b.order,
        )[0];
      if (!pick) continue;
      up.set(s, pick);
      down.set(pick, s);
      joins.push([s, pick]);
    }
  }
  const columns: Slot[][] = [];
  const column = new Map<Slot, number>();
  for (const s of grid.flat()) {
    if (down.has(s)) continue;
    const list: Slot[] = [];
    for (let at: Slot | undefined = s; at; at = up.get(at)) {
      column.set(at, columns.length);
      list.push(at);
    }
    columns.push(list);
  }
  const x = columns.map((list) => list.reduce((sum, s) => sum + s.x, 0) / list.length);
  const xOf = (s: Slot) => x[column.get(s) ?? 0] ?? 0;
  const bounds = (c: number) => {
    let lo = Number.NEGATIVE_INFINITY;
    let hi = Number.POSITIVE_INFINITY;
    for (const s of columns[c] ?? []) {
      const row = grid[s.row] as Slot[];
      const left = row[s.order - 1];
      const right = row[s.order + 1];
      if (left) lo = Math.max(lo, xOf(left) + space(left, s));
      if (right) hi = Math.min(hi, xOf(right) - space(s, right));
    }
    return { lo, hi };
  };
  // First pack the columns from the left so that none overlap, the column left of another placed before it.
  const packed = new Set<number>();
  const pack = (c: number, seen: Set<number>) => {
    if (packed.has(c) || seen.has(c)) return;
    seen.add(c);
    for (const s of columns[c] ?? []) {
      const left = (grid[s.row] as Slot[])[s.order - 1];
      if (left) pack(column.get(left) ?? 0, seen);
    }
    const { lo } = bounds(c);
    x[c] = Math.max(x[c] ?? 0, lo);
    packed.add(c);
  };
  for (let c = 0; c < columns.length; c++) pack(c, new Set());
  const middle = (c: number) => {
    const near = (columns[c] ?? []).flatMap((s) => [...s.below, ...s.above]).filter((n) => column.get(n) !== c);
    return near.length > 0 ? near.reduce((sum, n) => sum + xOf(n), 0) / near.length : (x[c] ?? 0);
  };
  const byPlace = columns.map((_, c) => c).sort((a, b) => (x[a] ?? 0) - (x[b] ?? 0));
  for (let round = 0; round < BALANCE_ROUNDS * 2; round++) {
    for (const c of round % 2 === 0 ? byPlace : [...byPlace].reverse()) {
      const { lo, hi } = bounds(c);
      x[c] = Math.min(Math.max(middle(c), lo), Math.max(lo, hi));
    }
  }
  for (const s of grid.flat()) s.x = xOf(s);
}

/** spacing gives the least distance between the middles of two neighbors in a row; only boxes take room. */
function spacing(size: RoadmapSize): (a: Slot, b: Slot) => number {
  const width = (s: Slot) => (boxed(s) ? size.boxWidth : 0);
  return (a, b) => (width(a) + width(b)) / 2 + (boxed(a) && boxed(b) ? size.gap : size.gap / 2);
}

/** number sets each slot's order to its place in its row. */
function number(row: Slot[]) {
  row.forEach((s, i) => {
    s.order = i;
  });
}

/** crossings counts the pairs of lines between neighboring rows that cross. */
function crossings(grid: readonly (readonly Slot[])[]): number {
  let count = 0;
  for (const row of grid) {
    const joins = row.flatMap((s) => s.above.map((a) => [s.order, a.order] as const));
    for (let i = 0; i < joins.length; i++) {
      for (let j = i + 1; j < joins.length; j++) {
        const [a1, b1] = joins[i] as readonly [number, number];
        const [a2, b2] = joins[j] as readonly [number, number];
        if ((a1 - a2) * (b1 - b2) < 0) count++;
      }
    }
  }
  return count;
}

function round(n: number): number {
  return Math.round(n * 10) / 10;
}

/** prerequisitesOf lists a course and every course it builds on, directly or through others. */
export function prerequisitesOf(courses: readonly RoadmapCourse[], id: string): Set<string> {
  const byId = new Map(courses.map((c) => [c.id, c]));
  const found = new Set<string>();
  const visit = (at: string) => {
    if (found.has(at) || !byId.has(at)) return;
    found.add(at);
    for (const b of byId.get(at)?.buildsOn ?? []) visit(b);
  };
  visit(id);
  return found;
}
