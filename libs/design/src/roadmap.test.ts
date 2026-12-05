import { describe, expect, it } from "vitest";

import { layoutRoadmap, prerequisitesOf, ROADMAP_SIZE, type RoadmapCourse } from "./roadmap.ts";

const course = (id: string, ...buildsOn: string[]): RoadmapCourse => ({ id, buildsOn });
const row = (y: number) => Math.round(y / (ROADMAP_SIZE.boxHeight + ROADMAP_SIZE.rowGap));

describe("layoutRoadmap", () => {
  it("puts a course above what it builds on, the first courses at the bottom", () => {
    const map = layoutRoadmap([course("a"), course("b", "a"), course("c", "b")]);
    const y = new Map(map.boxes.map((b) => [b.id, b.y]));
    expect(row(y.get("c") ?? -1)).toBe(0);
    expect(row(y.get("b") ?? -1)).toBe(1);
    expect(row(y.get("a") ?? -1)).toBe(2);
    expect(map.height).toBe(2 * (ROADMAP_SIZE.boxHeight + ROADMAP_SIZE.rowGap) + ROADMAP_SIZE.boxHeight);
    expect(map.edges.map((e) => `${e.from}>${e.to}`)).toEqual(["a>b", "b>c"]);
  });

  it("pulls a course up next to the course that follows it", () => {
    // f1 > f2 > late sits beside the long chain a > b > c > late rather than at the bottom.
    const map = layoutRoadmap([
      course("a"),
      course("b", "a"),
      course("c", "b"),
      course("f1"),
      course("f2", "f1"),
      course("late", "c", "f2"),
    ]);
    const y = new Map(map.boxes.map((b) => [b.id, b.y]));
    expect(y.get("f2")).toBe(y.get("c"));
    expect(y.get("f1")).toBe(y.get("b"));
  });

  it("keeps boxes of a row apart and inside the width", () => {
    const map = layoutRoadmap([course("a"), course("b"), course("c"), course("d", "a", "b", "c")]);
    const bottom = map.boxes.filter((b) => b.id !== "d").sort((p, q) => p.x - q.x);
    for (let i = 1; i < bottom.length; i++) {
      expect((bottom[i]?.x ?? 0) - (bottom[i - 1]?.x ?? 0)).toBeGreaterThanOrEqual(ROADMAP_SIZE.boxWidth + ROADMAP_SIZE.gap);
    }
    for (const b of map.boxes) {
      expect(b.x).toBeGreaterThanOrEqual(0);
      expect(b.x + ROADMAP_SIZE.boxWidth).toBeLessThanOrEqual(map.width + 0.1);
    }
    // d sits centered over the three it builds on.
    const d = map.boxes.find((b) => b.id === "d");
    expect(d?.x).toBeCloseTo(bottom[1]?.x ?? 0, 0);
  });

  it("keeps a wide graph narrow when it balances the rows", () => {
    // Ten topics each built on one of ten others, and one long chain beside them that leaning would push aside.
    const pairs = Array.from({ length: 10 }, (_, i) => [course(`p${i}`), course(`q${i}`, `p${i}`)]).flat();
    const chain = Array.from({ length: 6 }, (_, i) => course(`c${i}`, ...(i > 0 ? [`c${i - 1}`] : [])));
    const all = [...pairs, ...chain, course("top", "c5", "q0", "q9")];
    const balanced = layoutRoadmap(all, ROADMAP_SIZE, "balance");
    const widest = 11 * ROADMAP_SIZE.boxWidth + 10 * ROADMAP_SIZE.gap;
    expect(balanced.width).toBeLessThanOrEqual(layoutRoadmap(all).width);
    expect(balanced.width).toBeLessThan(widest * 1.5);
    const y = new Map(balanced.boxes.map((b) => [b.id, b.y]));
    for (const b of balanced.boxes) {
      const others = balanced.boxes.filter((o) => o !== b && o.y === y.get(b.id));
      for (const o of others) expect(Math.abs(o.x - b.x)).toBeGreaterThanOrEqual(ROADMAP_SIZE.boxWidth + ROADMAP_SIZE.gap - 0.1);
    }
  });

  it("routes a line that skips rows through a point in each row between", () => {
    const map = layoutRoadmap([course("a"), course("b", "a"), course("c", "b"), course("x"), course("y", "x"), course("d", "c", "x")]);
    const long = map.edges.find((e) => e.from === "x" && e.to === "d");
    expect(long?.path.match(/C/g)).toHaveLength(3);
  });

  it("orders rows to avoid crossings and leaves out courses it does not know", () => {
    const map = layoutRoadmap([course("a"), course("b"), course("a2", "a", "gone"), course("b2", "b")]);
    const x = new Map(map.boxes.map((b) => [b.id, b.x]));
    expect(Math.sign((x.get("a") ?? 0) - (x.get("b") ?? 0))).toBe(Math.sign((x.get("a2") ?? 0) - (x.get("b2") ?? 0)));
    expect(map.edges).toHaveLength(2);
  });

  it("joins a course to one it reaches through another only through that one", () => {
    const map = layoutRoadmap([course("a"), course("b", "a"), course("c", "b", "a")]);
    expect(map.edges.map((e) => `${e.from}>${e.to}`)).toEqual(["a>b", "b>c"]);
  });

  it("gathers the lines of courses that lead on to the same courses at one junction", () => {
    const map = layoutRoadmap([course("a"), course("b"), course("x", "a", "b"), course("y", "a", "b")]);
    // Each line ends its first curve at the junction, then curves on from it.
    const meet = map.edges.map((e) => e.path.split(" C")[1]?.split(" ").slice(-2).join(" "));
    expect(map.edges).toHaveLength(4);
    expect(new Set(meet).size).toBe(1);
    // The gap with a junction in it is wider than a plain gap.
    expect(map.height).toBeGreaterThan(2 * ROADMAP_SIZE.boxHeight + ROADMAP_SIZE.rowGap);
  });

  it("keeps a course led into by one line just above what it builds on", () => {
    // q follows p and leads into top, at the head of a long chain; it stays above p, not beside top.
    const chain = Array.from({ length: 5 }, (_, i) => course(`l${i}`, i > 0 ? `l${i - 1}` : "base"));
    const map = layoutRoadmap([
      course("base"),
      course("p", "base"),
      course("r", "p"),
      course("q", "p"),
      ...chain,
      course("top", "l4", "q"),
    ]);
    const y = new Map(map.boxes.map((b) => [b.id, b.y]));
    expect(row(y.get("p") ?? 0) - row(y.get("q") ?? 0)).toBe(1);
  });

  it("stands a ladder of two kinds of course in two straight columns", () => {
    // Each exam builds on the exam before it and on the level before it, as HSK does on the levels of Chinese.
    const list = [course("start")];
    for (let k = 1; k <= 4; k++) {
      list.push(course(`level${k}`, k > 1 ? `level${k - 1}` : "start"), course(`exam${k}`, k > 1 ? `exam${k - 1}` : "start"));
      if (k > 1) list[list.length - 1] = course(`exam${k}`, `exam${k - 1}`, `level${k - 1}`);
    }
    const x = new Map(layoutRoadmap(list).boxes.map((b) => [b.id, b.x]));
    for (let k = 2; k <= 4; k++) {
      expect(x.get(`level${k}`)).toBe(x.get("level1"));
      expect(x.get(`exam${k}`)).toBe(x.get("exam1"));
    }
  });

  it("gives the same roadmap for the same courses", () => {
    const list = [course("a"), course("b", "a"), course("c", "a"), course("d", "b", "c"), course("e")];
    expect(layoutRoadmap(list)).toEqual(layoutRoadmap(list));
  });
});

describe("prerequisitesOf", () => {
  it("lists a course and all it builds on", () => {
    const list = [course("a"), course("b", "a"), course("c", "b"), course("x")];
    expect([...prerequisitesOf(list, "c")].sort()).toEqual(["a", "b", "c"]);
  });
});
