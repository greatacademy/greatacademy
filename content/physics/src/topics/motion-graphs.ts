import type { Figure, KnowledgePointDef, Problem, Rng, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { type Point, Q } from "@ga/subject-math";
import { approx, choiceProblem, type GraphMark, type GraphView, graph, paren, qty, quantityProblem, show } from "@ga/subject-physics";

const xt = { x: "t/s", y: "x/m" };
const vt = { x: "t/s", y: "v/(m·s⁻¹)" };

/** frame is a window that shows the values ys over the times 0 to tMax, with a step on the vertical axis that suits them. */
function frame(tMax: number, ys: readonly number[], names: { x: string; y: string }): GraphView {
  const lo = Math.min(0, ...ys);
  const hi = Math.max(0, ...ys);
  const range = hi - lo;
  const yStep = range <= 8 ? 1 : range <= 16 ? 2 : range <= 40 ? 5 : range <= 80 ? 10 : 20;
  const yMin = Math.floor(lo / yStep) * yStep;
  const yMax = Math.ceil(hi / yStep) * yStep + (hi > 0 ? yStep : 0);
  return {
    xMax: tMax,
    xStep: 1,
    yMin,
    yMax,
    yStep,
    xName: names.x,
    yName: names.y,
    ...(tMax > 6 && { xLabelEvery: 2 }),
    ...((yMax - yMin) / yStep > 8 && { yLabelEvery: 2 }),
  };
}

/** figure draws a graph with its alt text in both languages. */
const figure = (view: GraphView, marks: readonly GraphMark[], en: string, zh: string): Figure => ({
  svg: graph(view, marks),
  alt: t(en, zh),
});

/** corners marks the corners of a graph as dots, and labels the value of each that falls between the grid lines, with a guide to the vertical axis, so that every value can be read. */
function corners(view: GraphView, points: readonly Point[]): GraphMark[] {
  const marks: GraphMark[] = [];
  const done = new Set<number>();
  // A value within about 11 units of a numbered grid line is written beside its point instead: above it, below it at a dip.
  const numbered = view.yStep * (view.yLabelEvery ?? 1);
  const crowded = (y: number) => (Math.abs(y - Math.round(y / numbered) * numbered) * 170) / (view.yMax - view.yMin) < 11;
  points.forEach((p, i) => {
    marks.push({ kind: "point", at: p });
    if (Math.abs(p[1] / view.yStep - Math.round(p[1] / view.yStep)) < 1e-9 || done.has(p[1])) return;
    done.add(p[1]);
    if (p[0] > 0) marks.push({ kind: "guide", at: p });
    const dip = [points[i - 1], points[i + 1]].every((q) => !q || q[1] > p[1]);
    // On the axis itself the value goes to the right of its point, on the side the graph leaves from.
    const side = p[0] > 0 ? (dip ? "s" : "n") : (points[i + 1]?.[1] ?? p[1]) > p[1] ? "se" : "ne";
    marks.push(
      crowded(p[1])
        ? { kind: "label", at: p, text: String(p[1]), dir: side }
        : { kind: "label", at: [0, p[1]], text: String(p[1]), dir: "w" },
    );
  });
  return marks;
}

/** at writes a point of a graph for alt text. */
const at = (p: Point, units: readonly [string, string]) => `(${p[0]} ${units[0]}, ${p[1]} ${units[1]})`;

/** chain writes the corners of a graph for alt text. */
const chain = (points: readonly Point[], units: readonly [string, string], joiner: string) => points.map((p) => at(p, units)).join(joiner);

const letters = ["A", "B", "C"] as const;

/** Stretch is one straight piece of a graph made of pieces: its kind, where it starts and where it ends. */
interface Stretch<K> {
  readonly kind: K;
  readonly from: Point;
  readonly to: Point;
}

/** stretches joins pieces of the given durations and changes into a graph that starts at the value start. */
function stretches<K>(start: number, pieces: readonly { kind: K; duration: number; change: number }[]): Stretch<K>[] {
  const out: Stretch<K>[] = [];
  let p: Point = [0, start];
  for (const piece of pieces) {
    const q: Point = [p[0] + piece.duration, p[1] + piece.change];
    out.push({ kind: piece.kind, from: p, to: q });
    p = q;
  }
  return out;
}

/** labelled draws a graph made of pieces, each named by its letter. */
function labelled<K>(parts: readonly Stretch<K>[]): GraphMark[] {
  return [
    { kind: "line", points: [parts[0]!.from, ...parts.map((s) => s.to)], accent: true },
    ...parts.map((s, i): GraphMark => {
      const rise = s.to[1] - s.from[1];
      return {
        kind: "label",
        at: [(s.from[0] + s.to[0]) / 2, (s.from[1] + s.to[1]) / 2],
        text: letters[i]!,
        dir: rise > 0 ? "nw" : rise < 0 ? "ne" : "n",
      };
    }),
  ];
}

/** segmentChoice asks which lettered piece of a graph is of the kind wanted, with each wrong piece explained by what it shows. */
function segmentChoice<K extends string>(
  rng: Rng,
  parts: readonly Stretch<K>[],
  wanted: K,
  p: { prompt: Text; figure: Figure; meaning: Record<K, Text>; slope: (s: Stretch<K>) => string; slopeZh: (s: Stretch<K>) => string },
): Problem {
  const options = letters.map((l) => t(`Segment ${l}`, `${l} 段`));
  const index = parts.findIndex((s) => s.kind === wanted);
  const right = parts[index]!;
  const problem = choiceProblem(rng, {
    prompt: p.prompt,
    correct: options[index]!,
    wrong: parts.flatMap((s, i) => (i === index ? [] : [{ text: options[i]!, why: p.meaning[s.kind] }])),
    order: options,
    solution: t(
      `${p.meaning[wanted].en}

So the answer is **segment ${letters[index]}**.

**Check.** The slope of segment ${letters[index]} is ${p.slope(right)}, and each other segment's slope has a different sign. ✓`,
      `${p.meaning[wanted]["zh-CN"]}

所以答案是 **${letters[index]} 段**。

**检验。** ${letters[index]} 段的斜率为 ${p.slopeZh(right)}，其他各段斜率的正负都与它不同。✓`,
    ),
  });
  return { ...problem, figure: p.figure };
}

/** slopeOf writes the slope of a piece as a fraction and its value. */
const slopeOf = (s: Stretch<string>, unit: string) => {
  const rise = Q.of(s.to[1] - s.from[1]);
  const run = Q.of(s.to[0] - s.from[0]);
  return `$\\frac{${show(rise)}}{${show(run)}} = ${qty(rise.div(run), unit)}$`;
};

const movers = [
  { en: "a toy car moving along a straight track", zh: "一辆在直轨道上运动的玩具车" },
  { en: "a remote-controlled car on a straight path", zh: "一辆在直路上行驶的遥控车" },
  { en: "a lift moving up and down a shaft", zh: "一部在竖直井道中上下运动的电梯" },
  { en: "a trolley on a straight bench", zh: "一辆在直桌面上运动的小车" },
] as const;

/** vehicles are the movers of graphs of velocity, fast enough for their speeds. */
const vehicles = [
  { en: "a car on a straight road", zh: "一辆在直路上行驶的汽车" },
  { en: "a train on a straight track", zh: "一列在直轨道上行驶的火车" },
  { en: "a motorbike on a straight road", zh: "一辆在直路上行驶的摩托车" },
] as const;

/** runTimes are durations whose quotients end, so that slopes read from a graph are exact decimals. */
const runTimes = [2, 4, 5, 8, 10];

const slopeOfPosition: KnowledgePointDef = {
  id: "velocity-from-a-position-time-graph",
  title: t("Velocity from a position–time graph", "由位置—时间图像求速度"),
  explanation: t(
    `A **position–time graph** ($x$–$t$ graph) shows where a body is at each moment. When the body moves with a constant velocity, the graph is a straight line, and its **slope** is the velocity:

$$v = \\frac{\\Delta x}{\\Delta t} = \\frac{x_2 - x_1}{t_2 - t_1}.$$

In the graph below the line rises from $2\\ \\mathrm{m}$ to $10\\ \\mathrm{m}$ in $4\\ \\mathrm{s}$, so $v = \\frac{8}{4} = 2\\ \\mathrm{m/s}$. A steeper line means a greater speed, and a falling line a negative velocity.

> **Watch out.** Divide the *change* in position by the time, not the final position: $\\frac{10}{4} = 2.5\\ \\mathrm{m/s}$ forgets that the body started at $2\\ \\mathrm{m}$.`,
    `**位置—时间图像**（$x$–$t$ 图像）表示物体在各个时刻的位置。物体做匀速直线运动时，图像是一条直线，它的**斜率**就是速度：

$$v = \\frac{\\Delta x}{\\Delta t} = \\frac{x_2 - x_1}{t_2 - t_1}.$$

下图中直线在 $4\\ \\mathrm{s}$ 内从 $2\\ \\mathrm{m}$ 升到 $10\\ \\mathrm{m}$，所以 $v = \\frac{8}{4} = 2\\ \\mathrm{m/s}$。直线越陡，速度越大；直线下降，速度为负。

> **注意。** 要用位置的*变化量*除以时间，而不是末位置：$\\frac{10}{4} = 2.5\\ \\mathrm{m/s}$ 忘了物体是从 $2\\ \\mathrm{m}$ 处出发的。`,
  ),
  figure: figure(
    frame(4, [2, 10], xt),
    [
      {
        kind: "line",
        points: [
          [0, 2],
          [4, 10],
        ],
        accent: true,
      },
      { kind: "guide", at: [4, 10] },
    ],
    "A position–time graph: a straight line from (0 s, 2 m) to (4 s, 10 m).",
    "位置—时间图像：一条从 (0 s, 2 m) 到 (4 s, 10 m) 的直线。",
  ),
  generate(rng) {
    const who = rng.pick(movers);
    const time = rng.pick(runTimes);
    const step = rng.pick([1, 2, 5]);
    const x0 = step * rng.pick([0, 1, 2, 3, 4]);
    let x1 = step * rng.pick([0, 2, 4, 5, 6, 8]);
    if (x1 === x0) x1 = x0 + 4 * step;
    const v = Q.of(x1 - x0, time);
    const view = frame(time, [x0, x1], xt);
    const line: Point[] = [
      [0, x0],
      [time, x1],
    ];
    const graphFigure = figure(
      view,
      [{ kind: "line", points: line, accent: true }, ...corners(view, line)],
      `A position–time graph: a straight line from ${chain(line, ["s", "m"], " to ")}.`,
      `位置—时间图像：一条从 ${chain(line, ["s", "m"], " 到 ")} 的直线。`,
    );
    const dx = Q.of(x1 - x0);
    return {
      ...quantityProblem({
        prompt: t(`The graph shows the position of ${who.en}. What is its velocity?`, `图像表示${who.zh}的位置。它的速度是多少？`),
        answer: v,
        unit: "m/s",
        mistakes: [
          ...(x0 === 0
            ? []
            : [
                {
                  value: Q.of(x1, time),
                  why: t(
                    "Use the change in position, $x_2 - x_1$, not the final position.",
                    "要用位置的变化量 $x_2 - x_1$，而不是末位置。",
                  ),
                },
              ]),
          {
            value: Q.of(time).div(dx),
            why: t(
              "Velocity is the change in position over the time, not the time over the change in position.",
              "速度等于位置变化量除以时间，而不是时间除以位置变化量。",
            ),
          },
          ...(v.sign() < 0
            ? [
                {
                  value: v.neg(),
                  why: t("The line falls: the position decreases, so the velocity is negative.", "直线下降：位置在减小，所以速度为负。"),
                },
              ]
            : []),
        ],
        solution: t(
          `Read two points of the line: $${qty(Q.of(x0), "m")}$ at $0\\ \\mathrm{s}$ and $${qty(Q.of(x1), "m")}$ at $${qty(Q.of(time), "s")}$. The velocity is the slope:

$$v = \\frac{\\Delta x}{\\Delta t} = \\frac{${x1} - ${paren(Q.of(x0))}}{${time} - 0} = \\frac{${show(dx)}}{${time}} ${approx(v)} ${qty(v, "m/s")}.$$

**Check.** ${v.sign() > 0 ? "The line rises, so the velocity is positive" : "The line falls, so the velocity is negative"}, as $${show(v)}$ is. ✓`,
          `读出直线上的两点：$0\\ \\mathrm{s}$ 时为 $${qty(Q.of(x0), "m")}$，$${qty(Q.of(time), "s")}$ 时为 $${qty(Q.of(x1), "m")}$。速度等于斜率：

$$v = \\frac{\\Delta x}{\\Delta t} = \\frac{${x1} - ${paren(Q.of(x0))}}{${time} - 0} = \\frac{${show(dx)}}{${time}} ${approx(v)} ${qty(v, "m/s")}.$$

**检验。** ${v.sign() > 0 ? "直线上升，速度为正" : "直线下降，速度为负"}，与 $${show(v)}$ 相符。✓`,
        ),
      }),
      figure: graphFigure,
    };
  },
};

type PositionKind = "forward" | "rest" | "back";

const positionMeaning: Record<PositionKind, Text> = {
  forward: t(
    "Where the graph rises, the position increases: the body moves in the positive direction.",
    "图像上升的一段，位置在增大：物体沿正方向运动。",
  ),
  rest: t("Where the graph is flat, the position does not change: the body is at rest.", "图像水平的一段，位置不变：物体静止。"),
  back: t(
    "Where the graph falls, the position decreases: the body moves in the negative direction, back towards the origin.",
    "图像下降的一段，位置在减小：物体沿负方向运动，向原点返回。",
  ),
};

const durations = [
  [2, 3, 3],
  [3, 2, 3],
  [2, 2, 4],
  [3, 3, 2],
  [4, 2, 2],
  [2, 4, 2],
] as const;

const readingPosition: KnowledgePointDef = {
  id: "reading-a-position-time-graph",
  title: t("Reading the motion from a position–time graph", "从位置—时间图像读出运动情况"),
  explanation: t(
    `The shape of an $x$–$t$ graph tells how the body moves:

- a line that **rises** means the body moves in the positive direction;
- a **flat** line means its position does not change: it is at rest;
- a line that **falls** means it moves in the negative direction.

In the graph below, the body moves forward for $2\\ \\mathrm{s}$ (A), stands still for $3\\ \\mathrm{s}$ (B), and comes back (C).

> **Watch out.** A flat $x$–$t$ graph does not mean the body is at the origin; it means it is not moving. And a falling line is a body moving backwards, not slowing down.`,
    `$x$–$t$ 图像的形状表示物体怎样运动：

- 图像**上升**，物体沿正方向运动；
- 图像**水平**，位置不变：物体静止；
- 图像**下降**，物体沿负方向运动。

下图中，物体先向前运动 $2\\ \\mathrm{s}$（A 段），再静止 $3\\ \\mathrm{s}$（B 段），然后返回（C 段）。

> **注意。** $x$–$t$ 图像水平，不表示物体在原点，而表示物体没有运动。图像下降表示物体向后运动，而不是在减速。`,
  ),
  figure: figure(
    frame(8, [6], xt),
    labelled(
      stretches<PositionKind>(0, [
        { kind: "forward", duration: 2, change: 6 },
        { kind: "rest", duration: 3, change: 0 },
        { kind: "back", duration: 3, change: -6 },
      ]),
    ),
    "A position–time graph: rising from (0 s, 0 m) to (2 s, 6 m) as segment A, flat to (5 s, 6 m) as segment B, falling to (8 s, 0 m) as segment C.",
    "位置—时间图像：A 段从 (0 s, 0 m) 上升到 (2 s, 6 m)，B 段水平到 (5 s, 6 m)，C 段下降到 (8 s, 0 m)。",
  ),
  generate(rng) {
    const who = rng.pick(movers);
    const kinds = rng.shuffle<PositionKind>(["forward", "rest", "back"]);
    const times = rng.pick(durations);
    const rate = { forward: rng.pick([1, 2, 3]), rest: 0, back: -rng.pick([1, 2, 3]) };
    const pieces = kinds.map((kind, i) => ({ kind, duration: times[i]!, change: rate[kind] * times[i]! }));
    let low = 0;
    let x = 0;
    for (const piece of pieces) {
      x += piece.change;
      low = Math.min(low, x);
    }
    const parts = stretches(-low, pieces);
    const total = times[0] + times[1] + times[2];
    const view = frame(
      total,
      parts.flatMap((s) => [s.from[1], s.to[1]]),
      xt,
    );
    const ends = [parts[0]!.from, ...parts.map((s) => s.to)];
    const wanted = rng.cycle<PositionKind>(["rest", "back", "forward"]);
    const asked = {
      forward: t("moving in the positive direction", "沿正方向运动"),
      rest: t("at rest", "静止"),
      back: t("moving in the negative direction", "沿负方向运动"),
    }[wanted];
    return segmentChoice(rng, parts, wanted, {
      prompt: t(
        `The graph shows the position of ${who.en}. During which segment is it ${asked.en}?`,
        `图像表示${who.zh}的位置。它在哪一段${asked["zh-CN"]}？`,
      ),
      figure: figure(
        view,
        labelled(parts),
        `A position–time graph made of segments A, B and C through ${chain(ends, ["s", "m"], ", ")}.`,
        `位置—时间图像，由 A、B、C 三段组成，依次经过 ${chain(ends, ["s", "m"], "、")}。`,
      ),
      meaning: positionMeaning,
      slope: (s) => slopeOf(s, "m/s"),
      slopeZh: (s) => slopeOf(s, "m/s"),
    });
  },
};

const outAndBack: KnowledgePointDef = {
  id: "distance-and-displacement-from-a-position-time-graph",
  title: t("Distance and displacement from a position–time graph", "由位置—时间图像求路程和位移"),
  explanation: t(
    `An $x$–$t$ graph gives both the displacement and the distance:

- the **displacement** is the final position minus the initial position, $\\Delta x = x_{\\text{end}} - x_{\\text{start}}$;
- the **distance** adds up how far the body moves in each stretch, forwards and backwards alike.

A body that goes from $2\\ \\mathrm{m}$ out to $10\\ \\mathrm{m}$ and back to $4\\ \\mathrm{m}$ has a displacement of $4 - 2 = 2\\ \\mathrm{m}$ but has travelled $8 + 6 = 14\\ \\mathrm{m}$.

> **Watch out.** Neither is the final position read off the graph, unless the body started at the origin. And the displacement can be negative; the distance never is.`,
    `由 $x$–$t$ 图像既能求位移，也能求路程：

- **位移**等于末位置减初位置，$\\Delta x = x_{\\text{末}} - x_{\\text{初}}$；
- **路程**把每一段运动的距离加起来，无论向前还是向后。

物体从 $2\\ \\mathrm{m}$ 处出发到 $10\\ \\mathrm{m}$ 处，再返回到 $4\\ \\mathrm{m}$ 处，位移为 $4 - 2 = 2\\ \\mathrm{m}$，路程却是 $8 + 6 = 14\\ \\mathrm{m}$。

> **注意。** 除非物体从原点出发，否则位移和路程都不等于从图上读出的末位置。位移可以为负，路程不会为负。`,
  ),
  generate(rng) {
    const who = rng.pick(movers);
    const step = rng.pick([1, 2, 5]);
    const x0 = step * rng.pick([0, 1, 2, 3]);
    const out = step * rng.pick([3, 4, 5, 6]);
    let back = step * rng.pick([2, 3, 4, 6, 7]);
    if (back === out) back += step;
    const pause = rng.bool();
    const pieces = [
      { kind: "out", duration: rng.pick([2, 3, 4]), change: out },
      ...(pause ? [{ kind: "pause", duration: rng.pick([1, 2]), change: 0 }] : []),
      { kind: "back", duration: rng.pick([2, 3, 4]), change: -back },
    ];
    const low = Math.min(0, x0 + out - back);
    const start = x0 - low;
    const parts = stretches(start, pieces);
    const end = start + out - back;
    const total = parts[parts.length - 1]!.to[0];
    const ends = [parts[0]!.from, ...parts.map((s) => s.to)];
    const askDistance = rng.cycle([true, false]);
    const displacement = Q.of(end - start);
    const distance = Q.of(out + back);
    const view = frame(
      total,
      ends.map((p) => p[1]),
      xt,
    );
    const graphFigure = figure(
      view,
      [{ kind: "line", points: ends, accent: true }, ...corners(view, ends)],
      `A position–time graph through ${chain(ends, ["s", "m"], ", ")}.`,
      `位置—时间图像，依次经过 ${chain(ends, ["s", "m"], "、")}。`,
    );
    const top = start + out;
    const legs = `It goes from $${start}\\ \\mathrm{m}$ out to $${top}\\ \\mathrm{m}$${pause ? ", stops," : ""} and comes back to $${end}\\ \\mathrm{m}$.`;
    const legsZh = `它从 $${start}\\ \\mathrm{m}$ 处出发到 $${top}\\ \\mathrm{m}$ 处，${pause ? "停留一会儿，" : ""}再返回到 $${end}\\ \\mathrm{m}$ 处。`;
    const problem = askDistance
      ? quantityProblem({
          prompt: t(
            `The graph shows the position of ${who.en}. What distance does it travel in the $${total}\\ \\mathrm{s}$ shown?`,
            `图像表示${who.zh}的位置。在图中的 $${total}\\ \\mathrm{s}$ 内，它通过的路程是多少？`,
          ),
          answer: distance,
          unit: "m",
          mistakes: [
            {
              value: displacement.abs(),
              why: t(
                "This is the size of the displacement. The distance adds the way out and the way back.",
                "这是位移的大小。路程要把去程和回程加起来。",
              ),
            },
            ...(end === 0
              ? []
              : [
                  {
                    value: Q.of(end),
                    why: t(
                      "This is the final position. Add up how far the body moves in each stretch.",
                      "这是末位置。要把每一段运动的距离加起来。",
                    ),
                  },
                ]),
          ],
          solution: t(
            `${legs} The distance adds both stretches:

$$s = (${top} - ${start}) + (${top} - ${paren(Q.of(end))}) = ${out} + ${back} = ${qty(distance, "m")}.$$

**Check.** The distance is at least the size of the displacement, $|${end} - ${start}| = ${show(displacement.abs())}\\ \\mathrm{m}$. ✓`,
            `${legsZh}路程等于两段距离之和：

$$s = (${top} - ${start}) + (${top} - ${paren(Q.of(end))}) = ${out} + ${back} = ${qty(distance, "m")}.$$

**检验。** 路程不小于位移的大小 $|${end} - ${start}| = ${show(displacement.abs())}\\ \\mathrm{m}$。✓`,
          ),
        })
      : quantityProblem({
          prompt: t(
            `The graph shows the position of ${who.en}. What is its displacement over the $${total}\\ \\mathrm{s}$ shown?`,
            `图像表示${who.zh}的位置。在图中的 $${total}\\ \\mathrm{s}$ 内，它的位移是多少？`,
          ),
          answer: displacement,
          unit: "m",
          mistakes: [
            {
              value: distance,
              why: t(
                "This is the distance. The displacement is the final position minus the initial position.",
                "这是路程。位移等于末位置减初位置。",
              ),
            },
            ...(start === 0
              ? []
              : [
                  {
                    value: Q.of(end),
                    why: t("This is the final position. Subtract the initial position from it.", "这是末位置。还要减去初位置。"),
                  },
                ]),
            ...(displacement.isZero()
              ? []
              : [
                  {
                    value: displacement.neg(),
                    why: t(
                      "Subtract the initial position from the final one, not the other way round.",
                      "要用末位置减初位置，不要反过来减。",
                    ),
                  },
                ]),
          ],
          solution: t(
            `${legs} Only the ends matter for the displacement:

$$\\Delta x = x_{\\text{end}} - x_{\\text{start}} = ${end} - ${start} = ${qty(displacement, "m")}.$$

**Check.** Out $${out}\\ \\mathrm{m}$ and back $${back}\\ \\mathrm{m}$ give $${out} - ${back} = ${show(displacement)}\\ \\mathrm{m}$ too. ✓`,
            `${legsZh}位移只与起点和终点有关：

$$\\Delta x = x_{\\text{末}} - x_{\\text{初}} = ${end} - ${start} = ${qty(displacement, "m")}.$$

**检验。** 去程 $${out}\\ \\mathrm{m}$、回程 $${back}\\ \\mathrm{m}$，$${out} - ${back} = ${show(displacement)}\\ \\mathrm{m}$，结果相同。✓`,
          ),
        });
    return { ...problem, figure: graphFigure };
  },
};

/** positionTimeGraphs teaches reading velocity, motion, distance and displacement from position–time graphs. */
export const positionTimeGraphs: TopicDef = {
  id: "position-time-graphs",
  title: t("Position–Time Graphs", "位置—时间图像"),
  summary: t(
    "Read the velocity, the kind of motion, the distance and the displacement from a graph of position against time.",
    "从位置随时间变化的图像中读出速度、运动情况、路程和位移。",
  ),
  strand: "mechanics",
  prerequisites: ["average-velocity"],
  encompasses: [{ topic: "average-velocity", weight: 0.3 }],
  intro: t(
    `A table of positions and times says where a body was; a graph shows at a glance how it moved. Put time along the horizontal axis and position along the vertical one, and plot where the body is at each moment: that is a **position–time graph**, or $x$–$t$ graph.

Its shape tells the story. A straight rising line is steady motion forwards, and the steeper it is, the faster the body goes, because its slope $\\frac{\\Delta x}{\\Delta t}$ is the velocity. A flat line is a body at rest; a falling line is a body coming back. Read the ends of the graph and you have the displacement; follow it piece by piece and you have the distance.

In this lesson we read the velocity, the motion, the distance and the displacement from position–time graphs.`,
    `位置和时间的表格只告诉我们物体在哪里；图像却能让人一眼看出它是怎样运动的。以时间为横轴、位置为纵轴，画出物体在各个时刻的位置，就得到**位置—时间图像**，即 $x$–$t$ 图像。

图像的形状讲述了运动的过程。上升的直线表示物体匀速向前运动，直线越陡，物体越快，因为斜率 $\\frac{\\Delta x}{\\Delta t}$ 就是速度。水平的直线表示物体静止，下降的直线表示物体在返回。读出图像两端，就得到位移；逐段追踪图像，就得到路程。

这节课从位置—时间图像中读出速度、运动情况、路程和位移。`,
  ),
  knowledgePoints: [slopeOfPosition, readingPosition, outAndBack],
};

const slopeOfVelocity: KnowledgePointDef = {
  id: "acceleration-from-a-velocity-time-graph",
  title: t("Acceleration from a velocity–time graph", "由速度—时间图像求加速度"),
  explanation: t(
    `A **velocity–time graph** ($v$–$t$ graph) shows the velocity at each moment. For a steady acceleration it is a straight line, and its **slope** is the acceleration:

$$a = \\frac{\\Delta v}{\\Delta t} = \\frac{v_2 - v_1}{t_2 - t_1}.$$

In the graph below the velocity rises from $4\\ \\mathrm{m/s}$ to $16\\ \\mathrm{m/s}$ in $6\\ \\mathrm{s}$, so $a = \\frac{12}{6} = 2\\ \\mathrm{m/s^{2}}$. A falling line is a negative acceleration.

> **Watch out.** On a $v$–$t$ graph the slope is the acceleration, not the velocity: read the velocity off the vertical axis. And use the change in velocity, not the final velocity.`,
    `**速度—时间图像**（$v$–$t$ 图像）表示物体在各个时刻的速度。加速度恒定时它是一条直线，它的**斜率**就是加速度：

$$a = \\frac{\\Delta v}{\\Delta t} = \\frac{v_2 - v_1}{t_2 - t_1}.$$

下图中速度在 $6\\ \\mathrm{s}$ 内从 $4\\ \\mathrm{m/s}$ 增大到 $16\\ \\mathrm{m/s}$，所以 $a = \\frac{12}{6} = 2\\ \\mathrm{m/s^{2}}$。直线下降表示加速度为负。

> **注意。** 在 $v$–$t$ 图像中，斜率是加速度，而不是速度：速度要从纵轴读出。还要用速度的变化量，而不是末速度。`,
  ),
  figure: figure(
    frame(6, [4, 16], vt),
    [
      {
        kind: "line",
        points: [
          [0, 4],
          [6, 16],
        ],
        accent: true,
      },
      { kind: "guide", at: [6, 16] },
    ],
    "A velocity–time graph: a straight line from (0 s, 4 m/s) to (6 s, 16 m/s).",
    "速度—时间图像：一条从 (0 s, 4 m/s) 到 (6 s, 16 m/s) 的直线。",
  ),
  generate(rng) {
    const who = rng.pick(vehicles);
    const time = rng.pick(runTimes);
    const step = rng.pick([1, 2, 5]);
    const v0 = step * rng.pick([0, 1, 2, 3, 4]);
    let v1 = step * rng.pick([0, 2, 4, 5, 6, 8]);
    if (v1 === v0) v1 = v0 + 4 * step;
    const a = Q.of(v1 - v0, time);
    const dv = Q.of(v1 - v0);
    const line: Point[] = [
      [0, v0],
      [time, v1],
    ];
    return {
      ...quantityProblem({
        prompt: t(`The graph shows the velocity of ${who.en}. What is its acceleration?`, `图像表示${who.zh}的速度。它的加速度是多少？`),
        answer: a,
        unit: "m/s^2",
        mistakes: [
          ...(v0 === 0
            ? []
            : [
                {
                  value: Q.of(v1, time),
                  why: t(
                    "Use the change in velocity, $v_2 - v_1$, not the final velocity.",
                    "要用速度的变化量 $v_2 - v_1$，而不是末速度。",
                  ),
                },
              ]),
          {
            value: Q.of(time).div(dv),
            why: t(
              "Acceleration is the change in velocity over the time, not the other way round.",
              "加速度等于速度变化量除以时间，不要反过来除。",
            ),
          },
          ...(a.sign() < 0
            ? [
                {
                  value: a.neg(),
                  why: t(
                    "The line falls: the velocity decreases, so the acceleration is negative.",
                    "直线下降：速度在减小，所以加速度为负。",
                  ),
                },
              ]
            : []),
        ],
        solution: t(
          `Read two points of the line: $${qty(Q.of(v0), "m/s")}$ at $0\\ \\mathrm{s}$ and $${qty(Q.of(v1), "m/s")}$ at $${qty(Q.of(time), "s")}$. The acceleration is the slope:

$$a = \\frac{\\Delta v}{\\Delta t} = \\frac{${v1} - ${v0}}{${time} - 0} = \\frac{${show(dv)}}{${time}} ${approx(a)} ${qty(a, "m/s^2")}.$$

**Check.** $v = v_0 + at = ${v0} + ${paren(a)} \\times ${time} = ${v1}\\ \\mathrm{m/s}$, the velocity at the end of the line. ✓`,
          `读出直线上的两点：$0\\ \\mathrm{s}$ 时为 $${qty(Q.of(v0), "m/s")}$，$${qty(Q.of(time), "s")}$ 时为 $${qty(Q.of(v1), "m/s")}$。加速度等于斜率：

$$a = \\frac{\\Delta v}{\\Delta t} = \\frac{${v1} - ${v0}}{${time} - 0} = \\frac{${show(dv)}}{${time}} ${approx(a)} ${qty(a, "m/s^2")}.$$

**检验。** $v = v_0 + at = ${v0} + ${paren(a)} \\times ${time} = ${v1}\\ \\mathrm{m/s}$，正是直线末端的速度。✓`,
        ),
      }),
      figure: figure(
        frame(time, [v0, v1], vt),
        [{ kind: "line", points: line, accent: true }, ...corners(frame(time, [v0, v1], vt), line)],
        `A velocity–time graph: a straight line from ${chain(line, ["s", "m/s"], " to ")}.`,
        `速度—时间图像：一条从 ${chain(line, ["s", "m/s"], " 到 ")} 的直线。`,
      ),
    };
  },
};

const underVelocity: KnowledgePointDef = {
  id: "displacement-from-a-velocity-time-graph",
  title: t("Displacement as the area under a velocity–time graph", "由速度—时间图像的面积求位移"),
  explanation: t(
    `At a constant velocity the displacement is $v t$: the area of the rectangle under the $v$–$t$ graph. The same holds for any graph: the **area between the graph and the time axis is the displacement**. Split it into rectangles and triangles:

- a triangle of base $t$ and height $v$ has area $\\frac{1}{2} v t$;
- a trapezoid from $v_1$ to $v_2$ has area $\\frac{v_1 + v_2}{2} t$, which is $x = \\frac{v_0 + v}{2}t$ again.

A car that speeds up from rest to $10\\ \\mathrm{m/s}$ in $4\\ \\mathrm{s}$ and then keeps that speed for $6\\ \\mathrm{s}$ goes $\\frac{1}{2} \\times 10 \\times 4 + 10 \\times 6 = 20 + 60 = 80\\ \\mathrm{m}$.

> **Watch out.** The area of a triangle is half its base times its height: counting the sloping parts as rectangles overestimates the displacement.`,
    `速度不变时，位移等于 $v t$，即 $v$–$t$ 图像下方矩形的面积。对任何图像都是这样：**图像与时间轴围成的面积就是位移**。把它分成矩形和三角形来算：

- 底为 $t$、高为 $v$ 的三角形，面积为 $\\frac{1}{2} v t$；
- 从 $v_1$ 到 $v_2$ 的梯形，面积为 $\\frac{v_1 + v_2}{2} t$，正是 $x = \\frac{v_0 + v}{2}t$。

汽车从静止开始在 $4\\ \\mathrm{s}$ 内加速到 $10\\ \\mathrm{m/s}$，再以这个速度行驶 $6\\ \\mathrm{s}$，通过 $\\frac{1}{2} \\times 10 \\times 4 + 10 \\times 6 = 20 + 60 = 80\\ \\mathrm{m}$。

> **注意。** 三角形的面积是底乘高的一半：把倾斜的部分当作矩形来算，会高估位移。`,
  ),
  figure: figure(
    frame(10, [10], vt),
    [
      {
        kind: "area",
        points: [
          [0, 0],
          [4, 10],
          [10, 10],
          [10, 0],
        ],
      },
      {
        kind: "line",
        points: [
          [0, 0],
          [4, 10],
          [10, 10],
        ],
        accent: true,
      },
    ],
    "A velocity–time graph from (0 s, 0 m/s) up to (4 s, 10 m/s) and level to (10 s, 10 m/s), with the area under it shaded.",
    "速度—时间图像：从 (0 s, 0 m/s) 上升到 (4 s, 10 m/s)，再水平到 (10 s, 10 m/s)，图像下方的面积涂上阴影。",
  ),
  generate(rng) {
    const who = rng.pick(vehicles);
    const shape = rng.cycle(["trapezoid", "journey"] as const);
    let ends: Point[];
    let x: Q;
    let work: { en: string; zh: string; sum: string };
    const mistakes: { value: Q; why: Text }[] = [];
    if (shape === "trapezoid") {
      const time = rng.pick([4, 5, 6, 8, 10]);
      const v0 = rng.pick([1, 2, 3, 4, 6]);
      const v1 = v0 + rng.pick([2, 4, 5, 6, 8]);
      const [a, b] = rng.bool() ? [v0, v1] : [v1, v0];
      ends = [
        [0, a],
        [time, b],
      ];
      x = Q.of(a + b, 2).mul(Q.of(time));
      work = {
        en: "The area under the line is a trapezoid",
        zh: "直线下方是一个梯形",
        sum: `\\frac{${a} + ${b}}{2} \\times ${time}`,
      };
      mistakes.push(
        {
          value: Q.of(Math.max(a, b) * time),
          why: t(
            "This is the rectangle up to the higher velocity. The area is a trapezoid: average the two velocities.",
            "这是到较大速度的矩形面积。这块面积是梯形：要取两个速度的平均值。",
          ),
        },
        {
          value: Q.of(Math.abs(b - a) * time, 2),
          why: t("This is only the triangle on top. Add the rectangle below it.", "这只是上面的三角形。还要加上它下面的矩形。"),
        },
      );
    } else {
      const top = rng.pick([4, 6, 8, 10, 12, 15, 20]);
      const t1 = rng.pick([2, 3, 4]);
      const t2 = t1 + rng.pick([2, 3, 4, 5]);
      const total = t2 + rng.pick([2, 3, 4]);
      ends = [
        [0, 0],
        [t1, top],
        [t2, top],
        [total, 0],
      ];
      const up = Q.of(top * t1, 2);
      const level = Q.of(top * (t2 - t1));
      const down = Q.of(top * (total - t2), 2);
      x = up.add(level).add(down);
      work = {
        en: "The area under the graph is a triangle, a rectangle and a triangle",
        zh: "图像下方由一个三角形、一个矩形和一个三角形组成",
        sum: `\\tfrac{1}{2} \\times ${top} \\times ${t1} + ${top} \\times ${t2 - t1} + \\tfrac{1}{2} \\times ${top} \\times ${total - t2} = ${show(up)} + ${show(level)} + ${show(down)}`,
      };
      mistakes.push(
        {
          value: Q.of(top * total),
          why: t(
            "This counts the sloping parts as rectangles. The areas while speeding up and slowing down are triangles.",
            "这是把倾斜的部分当作矩形来算。加速和减速阶段的面积是三角形。",
          ),
        },
        {
          value: level,
          why: t(
            "This is only the part at constant speed. Add the triangles while speeding up and slowing down.",
            "这只是匀速阶段的面积。还要加上加速和减速阶段的三角形。",
          ),
        },
      );
    }
    const end = ends[ends.length - 1]![0];
    const ys = ends.map((p) => p[1]);
    const view = frame(end, ys, vt);
    const area: Point[] = [[0, 0], ...ends, [end, 0]];
    const units = ["s", "m/s"] as const;
    const problem = quantityProblem({
      prompt: t(
        `The graph shows the velocity of ${who.en}. What is its displacement in the $${end}\\ \\mathrm{s}$ shown?`,
        `图像表示${who.zh}的速度。在图中的 $${end}\\ \\mathrm{s}$ 内，它的位移是多少？`,
      ),
      answer: x,
      unit: "m",
      mistakes,
      solution: t(
        `The displacement is the area between the graph and the time axis. ${work.en}:

$$x = ${work.sum} = ${qty(x, "m")}.$$

**Check.** The area is less than the rectangle up to the top speed, $${Math.max(...ys)} \\times ${end} = ${Math.max(...ys) * end}\\ \\mathrm{m}$. ✓`,
        `位移等于图像与时间轴围成的面积。${work.zh}：

$$x = ${work.sum} = ${qty(x, "m")}.$$

**检验。** 这块面积小于以最大速度为高的矩形，$${Math.max(...ys)} \\times ${end} = ${Math.max(...ys) * end}\\ \\mathrm{m}$。✓`,
      ),
    });
    return {
      ...problem,
      figure: figure(
        view,
        [{ kind: "line", points: ends, accent: true }, ...corners(view, ends)],
        `A velocity–time graph through ${chain(ends, units, ", ")}.`,
        `速度—时间图像，依次经过 ${chain(ends, units, "、")}。`,
      ),
      solutionFigure: figure(
        view,
        [
          { kind: "area", points: area, tone: "result" },
          { kind: "line", points: ends, accent: true },
        ],
        "The same graph with the area under it shaded: that area is the displacement.",
        "同一图像，图像下方的面积涂上阴影：这块面积就是位移。",
      ),
    };
  },
};

type VelocityKind = "faster" | "steady" | "slower";

const velocityMeaning: Record<VelocityKind, Text> = {
  faster: t("Where the graph rises, the velocity increases: the body speeds up.", "图像上升的一段，速度在增大：物体在加速。"),
  steady: t(
    "Where the graph is flat, the velocity stays the same: the body moves at a constant velocity, not at rest.",
    "图像水平的一段，速度不变：物体做匀速运动，而不是静止。",
  ),
  slower: t(
    "Where the graph falls towards zero, the velocity decreases: the body slows down.",
    "图像向零下降的一段，速度在减小：物体在减速。",
  ),
};

const readingVelocity: KnowledgePointDef = {
  id: "reading-a-velocity-time-graph",
  title: t("Reading the motion from a velocity–time graph", "从速度—时间图像读出运动情况"),
  explanation: t(
    `For a body moving forwards, the shape of a $v$–$t$ graph tells how its speed changes:

- a line that **rises** means the body speeds up;
- a **flat** line means its velocity is constant;
- a line that **falls** towards zero means it slows down.

In the graph below, a train speeds up for $3\\ \\mathrm{s}$ (A), runs steadily for $4\\ \\mathrm{s}$ (B), and slows to a stop (C).

> **Watch out.** A flat $v$–$t$ graph is motion at a constant velocity, not rest: only a graph flat *on the time axis*, at $v = 0$, is a body at rest. Do not read a $v$–$t$ graph as if it were an $x$–$t$ graph.`,
    `对于向前运动的物体，$v$–$t$ 图像的形状表示它的速度怎样变化：

- 图像**上升**，物体在加速；
- 图像**水平**，速度不变；
- 图像向零**下降**，物体在减速。

下图中，火车先加速 $3\\ \\mathrm{s}$（A 段），再匀速行驶 $4\\ \\mathrm{s}$（B 段），然后减速直到停下（C 段）。

> **注意。** $v$–$t$ 图像水平表示匀速运动，而不是静止：只有图像落在时间轴上、$v = 0$ 时，物体才静止。不要把 $v$–$t$ 图像当作 $x$–$t$ 图像来读。`,
  ),
  figure: figure(
    frame(10, [12], vt),
    labelled(
      stretches<VelocityKind>(0, [
        { kind: "faster", duration: 3, change: 12 },
        { kind: "steady", duration: 4, change: 0 },
        { kind: "slower", duration: 3, change: -12 },
      ]),
    ),
    "A velocity–time graph: rising from (0 s, 0 m/s) to (3 s, 12 m/s) as segment A, flat to (7 s, 12 m/s) as segment B, falling to (10 s, 0 m/s) as segment C.",
    "速度—时间图像：A 段从 (0 s, 0 m/s) 上升到 (3 s, 12 m/s)，B 段水平到 (7 s, 12 m/s)，C 段下降到 (10 s, 0 m/s)。",
  ),
  generate(rng) {
    const who = rng.pick(vehicles);
    const kinds = rng.shuffle<VelocityKind>(["faster", "steady", "slower"]);
    const times = rng.pick(durations);
    const rate = { faster: rng.pick([1, 2, 3]), steady: 0, slower: -rng.pick([1, 2, 3]) };
    const pieces = kinds.map((kind, i) => ({ kind, duration: times[i]!, change: rate[kind] * times[i]! }));
    let low = 0;
    let v = 0;
    for (const piece of pieces) {
      v += piece.change;
      low = Math.min(low, v);
    }
    const parts = stretches(2 - low, pieces);
    const total = times[0] + times[1] + times[2];
    const view = frame(
      total,
      parts.flatMap((s) => [s.from[1], s.to[1]]),
      vt,
    );
    const ends = [parts[0]!.from, ...parts.map((s) => s.to)];
    const wanted = rng.cycle<VelocityKind>(["steady", "slower", "faster"]);
    const asked = {
      faster: t("speeding up", "在加速"),
      steady: t("moving at a constant velocity", "做匀速运动"),
      slower: t("slowing down", "在减速"),
    }[wanted];
    return segmentChoice(rng, parts, wanted, {
      prompt: t(
        `The graph shows the velocity of ${who.en}, which keeps moving forwards. During which segment is it ${asked.en}?`,
        `图像表示${who.zh}的速度，它一直向前运动。它在哪一段${asked["zh-CN"]}？`,
      ),
      figure: figure(
        view,
        labelled(parts),
        `A velocity–time graph made of segments A, B and C through ${chain(ends, ["s", "m/s"], ", ")}.`,
        `速度—时间图像，由 A、B、C 三段组成，依次经过 ${chain(ends, ["s", "m/s"], "、")}。`,
      ),
      meaning: velocityMeaning,
      slope: (s) => slopeOf(s, "m/s^2"),
      slopeZh: (s) => slopeOf(s, "m/s^2"),
    });
  },
};

/** velocityTimeGraphs teaches reading acceleration, motion and displacement from velocity–time graphs. */
export const velocityTimeGraphs: TopicDef = {
  id: "velocity-time-graphs",
  title: t("Velocity–Time Graphs", "速度—时间图像"),
  summary: t(
    "Read the acceleration, the kind of motion and the displacement from a graph of velocity against time.",
    "从速度随时间变化的图像中读出加速度、运动情况和位移。",
  ),
  strand: "mechanics",
  prerequisites: ["position-time-graphs", "equations-of-uniform-acceleration"],
  encompasses: [
    { topic: "position-time-graphs", weight: 0.2 },
    { topic: "equations-of-uniform-acceleration", weight: 0.2 },
  ],
  intro: t(
    `Plot a body's velocity, rather than its position, against time and you get a **velocity–time graph**, or $v$–$t$ graph. It looks like an $x$–$t$ graph but says different things, and the two are easy to confuse.

On a $v$–$t$ graph the height is the velocity, the **slope is the acceleration**, and the **area under the graph is the displacement**. A straight line is uniformly accelerated motion; a flat line is a steady velocity; a line falling to the axis is a body braking to a stop. The equations of uniform acceleration can all be read from such a graph: $v = v_0 + at$ is its slope, and $x = \\frac{v_0 + v}{2}t$ the area of its trapezoid.

In this lesson we find accelerations, read the motion, and work out displacements from velocity–time graphs.`,
    `以速度而不是位置为纵轴，画出速度随时间变化的图像，就得到**速度—时间图像**，即 $v$–$t$ 图像。它看起来像 $x$–$t$ 图像，表示的意义却不同，两者很容易混淆。

在 $v$–$t$ 图像中，高度是速度，**斜率是加速度**，**图像下方的面积是位移**。倾斜的直线表示匀变速直线运动，水平的直线表示匀速运动，下降到时间轴的直线表示物体刹车直到停下。匀变速直线运动的公式都能从这样的图像中读出：$v = v_0 + at$ 就是它的斜率，$x = \\frac{v_0 + v}{2}t$ 就是梯形的面积。

这节课从速度—时间图像中求加速度、读出运动情况并求位移。`,
  ),
  knowledgePoints: [slopeOfVelocity, readingVelocity, underVelocity],
};
