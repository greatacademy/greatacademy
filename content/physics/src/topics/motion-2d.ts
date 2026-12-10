import type { Figure, KnowledgePointDef, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { type Point, Q } from "@ga/subject-math";
import { approx, decimal, type GraphMark, graph, qty, quantityProblem, show } from "@ga/subject-physics";

const g = Q.parse("9.8");
const deg = (a: number) => (a * Math.PI) / 180;

/** niceStep is a grid step of 1, 2 or 5 times a power of ten that cuts a range into about six. */
function niceStep(range: number): number {
  const raw = range / 6;
  const power = 10 ** Math.floor(Math.log10(raw));
  return [1, 2, 5, 10].map((m) => m * power).find((s) => s >= raw) ?? 10 * power;
}

/** num writes a number for a label of a drawing, to three significant figures. */
const num = (x: number) => String(Number(x.toPrecision(3)));

/**
 * trajectory draws the path of a projectile in the vertical plane, from launch to landing, with the height y above the
 * ground against the horizontal distance x, and marks its labelled points.
 */
function trajectory(
  path: (x: number) => number,
  range: number,
  marks: readonly { at: Point; label: string; tone?: "result" }[],
  en: string,
  zh: string,
): Figure {
  const points: Point[] = Array.from({ length: 41 }, (_, i): Point => {
    const x = (range * i) / 40;
    return [x, Math.max(0, path(x))];
  });
  const top = Math.max(...points.map((p) => p[1]));
  const xStep = niceStep(range);
  const yStep = niceStep(top);
  const view = {
    xMax: Math.ceil(range / xStep + 1e-9) * xStep,
    xStep,
    yMin: 0,
    yMax: Math.ceil(top / yStep + 1e-9) * yStep + yStep,
    yStep,
    xName: "x/m",
    yName: "y/m",
  };
  const dots = marks.map((m): GraphMark => ({ kind: "point", at: m.at, label: m.label, dir: "ne", ...(m.tone && { tone: m.tone }) }));
  return { svg: graph(view, [{ kind: "line", points, accent: true }, ...dots]), alt: t(en, zh) };
}

const relativeAlongLine: KnowledgePointDef = {
  id: "relative-velocity-along-a-line",
  title: t("Relative velocity along a line", "同一直线上的相对速度"),
  explanation: t(
    `How fast one body moves **relative to** another is its velocity as seen from the other: $v_{\\text{A rel B}} = v_{\\text{A}} - v_{\\text{B}}$. Along one line:

- moving the **same way**, the speeds subtract: a car at $30\\ \\mathrm{m/s}$ gains on a lorry at $25\\ \\mathrm{m/s}$ at $5\\ \\mathrm{m/s}$;
- moving **towards each other**, they add: two cyclists at $6\\ \\mathrm{m/s}$ and $4\\ \\mathrm{m/s}$ close the gap between them at $10\\ \\mathrm{m/s}$.

A gap $d$ closed at a relative speed $v_{\\text{rel}}$ takes $t = \\frac{d}{v_{\\text{rel}}}$.

> **Watch out.** Decide first whether the two move the same way or towards each other: adding the speeds of a car and the lorry it overtakes gives the speed of neither.`,
    `一个物体**相对于**另一个物体的速度，就是从另一个物体上看它的速度：$v_{\\text{A对B}} = v_{\\text{A}} - v_{\\text{B}}$。在同一直线上：

- **同向**运动时，速度相减：以 $30\\ \\mathrm{m/s}$ 行驶的汽车追赶以 $25\\ \\mathrm{m/s}$ 行驶的货车，以 $5\\ \\mathrm{m/s}$ 的速度接近它；
- **相向**运动时，速度相加：速度分别为 $6\\ \\mathrm{m/s}$ 和 $4\\ \\mathrm{m/s}$ 的两名骑车人相向而行，以 $10\\ \\mathrm{m/s}$ 的速度互相接近。

以相对速度 $v_{\\text{相对}}$ 缩短距离 $d$，用时 $t = \\frac{d}{v_{\\text{相对}}}$。

> **注意。** 先判断两者是同向还是相向运动：把汽车和它超越的货车的速度相加，得到的不是任何一个有意义的速度。`,
  ),
  generate(rng) {
    const same = rng.cycle([true, false, true, false]);
    const askTime = rng.cycle([false, false, true]);
    const fast = rng.cycle([20, 25, 30, 32, 35]);
    const slow = rng.pick([10, 12, 15, 18, 22]);
    const rel = Q.of(same ? fast - slow : fast + slow);
    const other = Q.of(same ? fast + slow : fast - slow);
    const gap = Q.of(rng.pick([100, 150, 200, 300, 400, 600]));
    const scene = same
      ? t(
          `A car at $${qty(fast, "m/s")}$ is behind a lorry at $${qty(slow, "m/s")}$, both going the same way along a straight road`,
          `在一条直路上，一辆速度为 $${qty(fast, "m/s")}$ 的汽车跟在一辆速度为 $${qty(slow, "m/s")}$ 的货车后面同向行驶`,
        )
      : t(
          `Two trains approach each other on parallel straight tracks, one at $${qty(fast, "m/s")}$ and the other at $${qty(slow, "m/s")}$`,
          `两列火车在平行的直轨道上相向行驶，速度分别为 $${qty(fast, "m/s")}$ 和 $${qty(slow, "m/s")}$`,
        );
    const why = same
      ? t("They move the same way, so subtract the speeds.", "两者同向运动，速度要相减。")
      : t("They move towards each other, so add the speeds.", "两者相向运动，速度要相加。");
    const relWork = same ? `${fast} - ${slow}` : `${fast} + ${slow}`;
    if (!askTime)
      return quantityProblem({
        prompt: t(`${scene.en}. At what speed does the gap between them close?`, `${scene["zh-CN"]}。它们之间的距离以多大的速度缩短？`),
        answer: rel,
        unit: "m/s",
        mistakes: [{ value: other, why }],
        solution: t(
          `${same ? "Moving the same way, the car gains on the lorry by the difference of their speeds" : "Moving towards each other, each closes part of the gap, so the speeds add"}:

$$v_{\\text{rel}} = ${relWork} = ${qty(rel, "m/s")}.$$

**Check.** ${same ? `Seen from the lorry, the car creeps forward at $${show(rel)}\\ \\mathrm{m/s}$, slower than either moves along the road` : `The gap closes faster than either train moves alone, as $${show(rel)}\\ \\mathrm{m/s}$ does`}. ✓`,
          `${same ? "同向运动时，汽车以两者速度之差接近货车" : "相向运动时，两者各自缩短一部分距离，所以速度相加"}：

$$v_{\\text{相对}} = ${relWork} = ${qty(rel, "m/s")}.$$

**检验。** ${same ? `从货车上看，汽车以 $${show(rel)}\\ \\mathrm{m/s}$ 缓缓向前，比两者在路上的速度都小` : `距离缩短的速度比任一列火车单独的速度都大，$${show(rel)}\\ \\mathrm{m/s}$ 正是如此`}。✓`,
        ),
      });
    const time = gap.div(rel);
    return quantityProblem({
      prompt: t(
        `${scene.en}, $${qty(gap, "m")}$ apart. How long does it take for ${same ? "the car to catch up with the lorry" : "the trains to meet"}?`,
        `${scene["zh-CN"]}，相距 $${qty(gap, "m")}$。经过多长时间${same ? "汽车追上货车" : "两列火车相遇"}？`,
      ),
      answer: time,
      unit: "s",
      mistakes: [
        { value: gap.div(other), why },
        { value: gap.div(Q.of(fast)), why: t("Both bodies move: use their relative speed.", "两个物体都在运动：要用它们的相对速度。") },
      ],
      solution: t(
        `${same ? "Moving the same way" : "Moving towards each other"}, the gap closes at $v_{\\text{rel}} = ${relWork} = ${qty(rel, "m/s")}$, so

$$t = \\frac{d}{v_{\\text{rel}}} = \\frac{${show(gap)}}{${show(rel)}} ${approx(time)} ${qty(time, "s")}.$$

**Check.** In $${show(time)}\\ \\mathrm{s}$ the gap shrinks by $${show(rel)} \\times ${show(time)} ${approx(rel.mul(time))} ${show(rel.mul(time))}\\ \\mathrm{m}$, the whole gap. ✓`,
        `${same ? "同向运动时" : "相向运动时"}，距离缩短的速度为 $v_{\\text{相对}} = ${relWork} = ${qty(rel, "m/s")}$，所以

$$t = \\frac{d}{v_{\\text{相对}}} = \\frac{${show(gap)}}{${show(rel)}} ${approx(time)} ${qty(time, "s")}.$$

**检验。** $${show(time)}\\ \\mathrm{s}$ 内距离缩短 $${show(rel)} \\times ${show(time)} ${approx(rel.mul(time))} ${show(rel.mul(time))}\\ \\mathrm{m}$，正是全部距离。✓`,
      ),
    });
  },
};

const crossings: readonly (readonly [number, number])[] = [
  [3, 4],
  [4, 3],
  [5, 12],
  [12, 5],
  [6, 8],
  [8, 6],
  [2, 1.5],
  [1.5, 2],
  [3, 2],
  [4, 1],
  [2.4, 1],
];

const acrossRiver: KnowledgePointDef = {
  id: "speed-across-a-current",
  title: t("Speed across a current", "横渡水流时的速度"),
  explanation: t(
    `A boat steered straight across a river is carried downstream by the current at the same time. Its velocity relative to the bank is the **vector sum** of its velocity relative to the water and the water's velocity. The two are at right angles, so

$$v = \\sqrt{v_{\\text{boat}}^{2} + v_{\\text{current}}^{2}}.$$

A boat at $4\\ \\mathrm{m/s}$ across a current of $3\\ \\mathrm{m/s}$ moves over the ground at $\\sqrt{16 + 9} = 5\\ \\mathrm{m/s}$, at an angle downstream. The same holds for an aircraft in a crosswind.

> **Watch out.** Perpendicular velocities do not simply add or subtract: $4 + 3 = 7$ and $4 - 3 = 1$ are both wrong. Add them as vectors, by Pythagoras.`,
    `船头垂直河岸行驶的船，同时被水流带向下游。它相对河岸的速度，是它相对水的速度与水流速度的**矢量和**。两者互相垂直，所以

$$v = \\sqrt{v_{\\text{船}}^{2} + v_{\\text{水}}^{2}}.$$

船以 $4\\ \\mathrm{m/s}$ 的速度横渡流速为 $3\\ \\mathrm{m/s}$ 的河，相对河岸的速度为 $\\sqrt{16 + 9} = 5\\ \\mathrm{m/s}$，方向偏向下游。飞机在侧风中飞行也是如此。

> **注意。** 互相垂直的速度不能直接相加或相减：$4 + 3 = 7$ 和 $4 - 3 = 1$ 都是错的。要按矢量相加，用勾股定理。`,
  ),
  generate(rng) {
    const [boat, current] = rng.pick(crossings);
    const plane = rng.cycle([false, false, true]);
    const scale = plane ? 50 : 1;
    const a = Q.parse(String(boat * scale));
    const b = Q.parse(String(current * scale));
    const v = decimal(Math.hypot(boat * scale, current * scale));
    const sum = a.mul(a).add(b.mul(b));
    return quantityProblem({
      prompt: plane
        ? t(
            `An aircraft flies due north at $${qty(a, "m/s")}$ relative to the air, in a wind blowing due east at $${qty(b, "m/s")}$. What is its speed relative to the ground?`,
            `飞机相对空气以 $${qty(a, "m/s")}$ 的速度向正北飞行，风以 $${qty(b, "m/s")}$ 的速度向正东吹。飞机相对地面的速度大小是多少？`,
          )
        : t(
            `A boat is steered straight across a river at $${qty(a, "m/s")}$ relative to the water, and the current flows at $${qty(b, "m/s")}$. What is the boat's speed relative to the bank?`,
            `船头垂直河岸，船相对水以 $${qty(a, "m/s")}$ 的速度行驶，水流速度为 $${qty(b, "m/s")}$。船相对河岸的速度大小是多少？`,
          ),
      answer: v,
      unit: "m/s",
      mistakes: [
        {
          value: a.add(b),
          why: t(
            "The two velocities are at right angles: add them as vectors, $\\sqrt{v_1^{2} + v_2^{2}}$.",
            "两个速度互相垂直：要按矢量相加，$\\sqrt{v_1^{2} + v_2^{2}}$。",
          ),
        },
        {
          value: a.sub(b).abs(),
          why: t(
            "The two velocities are at right angles, not opposite: $v = \\sqrt{v_1^{2} + v_2^{2}}$.",
            "两个速度互相垂直，而不是方向相反：$v = \\sqrt{v_1^{2} + v_2^{2}}$。",
          ),
        },
        { value: sum, why: t("This is $v^{2}$. Take its square root.", "这是 $v^{2}$。还要开平方。") },
      ],
      solution: t(
        `The ${plane ? "aircraft's velocity relative to the air and the wind" : "boat's velocity relative to the water and the current"} are at right angles, so the velocity relative to the ${plane ? "ground" : "bank"} is the hypotenuse:

$$v = \\sqrt{${show(a)}^{2} + ${show(b)}^{2}} = \\sqrt{${show(sum)}} ${approx(v)} ${qty(v, "m/s")}.$$

**Check.** The result is larger than either velocity, $${show(a)}$ and $${show(b)}$, and smaller than their sum, $${show(a.add(b))}$. ✓`,
        `${plane ? "飞机相对空气的速度与风速" : "船相对水的速度与水流速度"}互相垂直，相对${plane ? "地面" : "河岸"}的速度是斜边：

$$v = \\sqrt{${show(a)}^{2} + ${show(b)}^{2}} = \\sqrt{${show(sum)}} ${approx(v)} ${qty(v, "m/s")}.$$

**检验。** 结果比两个速度 $${show(a)}$ 和 $${show(b)}$ 都大，又比它们的和 $${show(a.add(b))}$ 小。✓`,
      ),
    });
  },
};

const crossingTime: KnowledgePointDef = {
  id: "crossing-a-river",
  title: t("Time to cross a river and drift downstream", "渡河时间和顺流漂移距离"),
  explanation: t(
    `The motion across the river and the motion along it are **independent**. A boat steered straight across a river of width $w$ at $v_{\\text{boat}}$ crosses in

$$t = \\frac{w}{v_{\\text{boat}}},$$

whatever the current. Meanwhile the current carries it downstream a distance $v_{\\text{current}}\\,t$. Across a river $60\\ \\mathrm{m}$ wide at $3\\ \\mathrm{m/s}$, the crossing takes $20\\ \\mathrm{s}$; a current of $1.5\\ \\mathrm{m/s}$ carries the boat $30\\ \\mathrm{m}$ downstream.

> **Watch out.** Only the velocity across the river gets the boat across: dividing the width by the resultant speed gives a wrong, shorter time, because the resultant points partly downstream.`,
    `垂直河岸的运动和沿河岸的运动**互不影响**。船头垂直河岸、以 $v_{\\text{船}}$ 渡过宽为 $w$ 的河，用时

$$t = \\frac{w}{v_{\\text{船}}},$$

与水流速度无关。同时，水流把船带向下游，距离为 $v_{\\text{水}}\\,t$。以 $3\\ \\mathrm{m/s}$ 渡过 $60\\ \\mathrm{m}$ 宽的河，用时 $20\\ \\mathrm{s}$；流速为 $1.5\\ \\mathrm{m/s}$ 的水流把船带向下游 $30\\ \\mathrm{m}$。

> **注意。** 只有垂直河岸的速度使船渡河：用河宽除以合速度，得到的时间偏短，是错的，因为合速度有一部分指向下游。`,
  ),
  generate(rng) {
    const [boat, current] = rng.pick(crossings);
    const a = Q.parse(String(boat));
    const b = Q.parse(String(current));
    const width = Q.of(rng.pick([24, 30, 36, 48, 60, 72, 90, 120]));
    const time = width.div(a);
    const drift = b.mul(time);
    const askDrift = rng.cycle([false, true]);
    const prompt = t(
      `A river is $${qty(width, "m")}$ wide and flows at $${qty(b, "m/s")}$. A swimmer heads straight across at $${qty(a, "m/s")}$ relative to the water. ${askDrift ? "How far downstream is the swimmer carried by the time the other bank is reached?" : "How long does the crossing take?"}`,
      `河宽 $${qty(width, "m")}$，水流速度为 $${qty(b, "m/s")}$。一名游泳者朝垂直河岸的方向游，相对水的速度为 $${qty(a, "m/s")}$。${askDrift ? "到达对岸时，游泳者被水流带向下游多远？" : "渡河需要多长时间？"}`,
    );
    const across = t(
      `The crossing depends only on the velocity across: $t = \\frac{w}{v_{\\text{boat}}} = \\frac{${show(width)}}{${show(a)}} ${approx(time)} ${qty(time, "s")}$.`,
      `渡河只取决于垂直河岸的速度：$t = \\frac{w}{v_{\\text{船}}} = \\frac{${show(width)}}{${show(a)}} ${approx(time)} ${qty(time, "s")}$。`,
    );
    const resultant = decimal(Math.hypot(boat, current));
    return askDrift
      ? quantityProblem({
          prompt,
          answer: drift,
          unit: "m",
          mistakes: [
            {
              value: width.mul(a).div(b),
              why: t(
                "Find the time from the velocity across the river, then multiply by the current.",
                "先用垂直河岸的速度求时间，再乘以水流速度。",
              ),
            },
            {
              value: time,
              why: t(
                "This is the time of the crossing, in seconds. Multiply it by the current's speed.",
                "这是渡河时间（单位为秒）。还要乘以水流速度。",
              ),
            },
          ],
          solution: t(
            `${across.en}

During that time the current carries the swimmer downstream:

$$d = v_{\\text{current}}\\,t = ${show(b)} \\times ${show(time)} ${approx(drift)} ${qty(drift, "m")}.$$

**Check.** The ratio of drift to width, $${show(drift)} : ${show(width)}$, equals the ratio of the current to the swimming speed, $${show(b)} : ${show(a)}$. ✓`,
            `${across["zh-CN"]}

在这段时间里，水流把游泳者带向下游：

$$d = v_{\\text{水}}\\,t = ${show(b)} \\times ${show(time)} ${approx(drift)} ${qty(drift, "m")}.$$

**检验。** 漂移距离与河宽之比 $${show(drift)} : ${show(width)}$，等于水流速度与游泳速度之比 $${show(b)} : ${show(a)}$。✓`,
          ),
        })
      : quantityProblem({
          prompt,
          answer: time,
          unit: "s",
          mistakes: [
            {
              value: width.div(resultant),
              why: t(
                "Only the velocity across the river gets the swimmer across: divide the width by it, not by the resultant speed.",
                "只有垂直河岸的速度使人渡河：河宽要除以这个速度，而不是合速度。",
              ),
            },
            {
              value: width.div(b),
              why: t(
                "The current carries the swimmer along the river, not across it: use the swimming speed.",
                "水流使人沿河岸移动，不帮助渡河：要用游泳的速度。",
              ),
            },
          ],
          solution: t(
            `${across.en}

The current does not change it: it only carries the swimmer along the river.

**Check.** $${show(a)}\\ \\mathrm{m/s} \\times ${show(time)}\\ \\mathrm{s} ${approx(a.mul(time))} ${show(a.mul(time))}\\ \\mathrm{m}$, the width of the river. ✓`,
            `${across["zh-CN"]}

水流不影响渡河时间：它只使人沿河岸移动。

**检验。** $${show(a)}\\ \\mathrm{m/s} \\times ${show(time)}\\ \\mathrm{s} ${approx(a.mul(time))} ${show(a.mul(time))}\\ \\mathrm{m}$，正是河宽。✓`,
          ),
        });
  },
};

/** relativeVelocity teaches velocities seen from a moving body and the crossing of a current. */
export const relativeVelocity: TopicDef = {
  id: "relative-velocity",
  title: t("Relative Velocity", "相对速度"),
  summary: t(
    "Find relative velocities along a line, and the speed, time and drift of a crossing against a current.",
    "求同一直线上的相对速度，以及横渡水流时的速度、时间和漂移距离。",
  ),
  strand: "mechanics",
  prerequisites: ["scalars-and-vectors", "average-velocity"],
  encompasses: [{ topic: "scalars-and-vectors", weight: 0.3 }],
  intro: t(
    `Every velocity is measured relative to something. A passenger walking down the aisle of a train at $1\\ \\mathrm{m/s}$ is moving at $1\\ \\mathrm{m/s}$ relative to the train but at $31\\ \\mathrm{m/s}$ relative to the ground, if the train goes at $30\\ \\mathrm{m/s}$. Usually the ground is the frame of reference, but often another one is more useful: the water a boat moves through, the air an aircraft flies in, or the other car in an overtaking.

Velocities relative to different frames combine as vectors:

$$\\vec v_{\\text{A rel ground}} = \\vec v_{\\text{A rel B}} + \\vec v_{\\text{B rel ground}}.$$

Along one line this is adding or subtracting speeds; at right angles it is Pythagoras.

In this lesson we find relative velocities along a line, and the motion of boats and swimmers crossing a current.`,
    `任何速度都是相对于某个物体而言的。火车以 $30\\ \\mathrm{m/s}$ 行驶时，在车厢过道里以 $1\\ \\mathrm{m/s}$ 向前走的乘客，相对火车的速度是 $1\\ \\mathrm{m/s}$，相对地面却是 $31\\ \\mathrm{m/s}$。通常以地面为参考系，但换一个参考系往往更方便：船所在的水、飞机所在的空气、超车时的另一辆车。

相对于不同参考系的速度按矢量合成：

$$\\vec v_{\\text{A对地}} = \\vec v_{\\text{A对B}} + \\vec v_{\\text{B对地}}.$$

在同一直线上，就是速度相加或相减；互相垂直时，就用勾股定理。

这节课求同一直线上的相对速度，以及船和游泳者横渡水流时的运动。`,
  ),
  knowledgePoints: [relativeAlongLine, acrossRiver, crossingTime],
};

/** Ledge is a height a projectile is launched horizontally from, chosen so that its time of fall is a round number. */
const ledges = [
  { h: "0.441", t: 0.3 },
  { h: "0.784", t: 0.4 },
  { h: "1.225", t: 0.5 },
  { h: "4.9", t: 1 },
  { h: "19.6", t: 2 },
  { h: "44.1", t: 3 },
  { h: "78.4", t: 4 },
  { h: "122.5", t: 5 },
  { h: "176.4", t: 6 },
] as const;

const horizontalLaunches = [
  { en: "A ball rolls off the edge of a table", zh: "一个球从桌子边缘滚落", times: [0.3, 0.4, 0.5], speeds: [1, 1.5, 2, 2.5, 3] },
  {
    en: "A stone is thrown horizontally from the top of a cliff",
    zh: "一块石头从悬崖顶上被水平抛出",
    times: [1, 2, 3, 4],
    speeds: [5, 8, 10, 12, 15, 20],
  },
  {
    en: "A package is dropped from an aircraft flying horizontally",
    zh: "一个包裹从水平飞行的飞机上投下",
    times: [4, 5, 6],
    speeds: [40, 50, 60, 80],
  },
] as const;

/** launch picks a horizontal launch: where from, the height and time of fall, and the speed. */
function launch(rng: { pick<T>(xs: readonly T[]): T }) {
  const what = rng.pick(horizontalLaunches);
  const ledge = rng.pick(ledges.filter((l) => (what.times as readonly number[]).includes(l.t)));
  return { what, h: Q.parse(ledge.h), time: Q.parse(String(ledge.t)), v0: Q.parse(String(rng.pick(what.speeds))) };
}

const horizontalExample = trajectory(
  (x) => 19.6 - (9.8 * x * x) / (2 * 25),
  10,
  [
    { at: [0, 19.6], label: "19.6" },
    { at: [10, 0], label: "10", tone: "result" },
  ],
  "The path of a stone thrown horizontally at 5 m/s from a height of 19.6 m: a curve bending down from (0 m, 19.6 m) to land at (10 m, 0 m).",
  "以 5 m/s 从 19.6 m 高处水平抛出的石头的轨迹：一条从 (0 m, 19.6 m) 向下弯曲、落在 (10 m, 0 m) 的曲线。",
);

const fallTime: KnowledgePointDef = {
  id: "time-of-flight-of-a-horizontal-launch",
  title: t("Time of flight of a horizontal launch", "平抛运动的飞行时间"),
  explanation: t(
    `A body launched horizontally falls exactly as if it had been dropped: its vertical motion starts from rest with acceleration $g$, whatever its horizontal speed. So the time to fall a height $h$ is the time of free fall:

$$h = \\tfrac{1}{2}gt^{2}, \\qquad t = \\sqrt{\\frac{2h}{g}}.$$

A stone thrown horizontally from $19.6\\ \\mathrm{m}$ lands after $\\sqrt{\\frac{2 \\times 19.6}{9.8}} = 2\\ \\mathrm{s}$, at $5\\ \\mathrm{m/s}$ or at $50\\ \\mathrm{m/s}$.

{{figure 0}}

> **Watch out.** The horizontal speed does not appear: a faster launch lands farther away, not later. A bullet fired horizontally and one dropped from the same height reach the ground together.`,
    `水平抛出的物体，竖直方向的运动与由静止释放时完全相同：无论水平速度多大，竖直方向都从静止开始、以 $g$ 为加速度运动。所以下落高度 $h$ 所需的时间就是自由落体的时间：

$$h = \\tfrac{1}{2}gt^{2}, \\qquad t = \\sqrt{\\frac{2h}{g}}.$$

从 $19.6\\ \\mathrm{m}$ 高处水平抛出的石头，无论初速度是 $5\\ \\mathrm{m/s}$ 还是 $50\\ \\mathrm{m/s}$，都在 $\\sqrt{\\frac{2 \\times 19.6}{9.8}} = 2\\ \\mathrm{s}$ 后落地。

{{figure 0}}

> **注意。** 时间与水平速度无关：抛得越快，落得越远，而不是越晚。从同一高度水平射出的子弹和由静止释放的子弹同时落地。`,
  ),
  figures: [horizontalExample],
  generate(rng) {
    const { what, h, time, v0 } = launch(rng);
    return quantityProblem({
      prompt: t(
        `${what.en} at $${qty(v0, "m/s")}$, from a height of $${qty(h, "m")}$ above level ground. Ignoring air resistance and taking $g = ${qty(g, "m/s^2")}$, how long is it in the air?`,
        `${what.zh}，初速度为 $${qty(v0, "m/s")}$，离水平地面的高度为 $${qty(h, "m")}$。不计空气阻力，取 $g = ${qty(g, "m/s^2")}$，它在空中运动多长时间？`,
      ),
      answer: time,
      unit: "s",
      mistakes: [
        {
          value: h.div(v0),
          why: t(
            "The horizontal speed does not bring the body down. The fall is free fall: $t = \\sqrt{2h/g}$.",
            "水平速度不会使物体下落。竖直方向是自由落体：$t = \\sqrt{2h/g}$。",
          ),
        },
        {
          value: decimal(Math.sqrt(h.toNumber() / 9.8)),
          why: t("Double the height first: $t = \\sqrt{2h/g}$.", "先把高度乘以 $2$：$t = \\sqrt{2h/g}$。"),
        },
        { value: Q.of(2).mul(h).div(g), why: t("This is $t^{2}$. Take its square root.", "这是 $t^{2}$。还要开平方。") },
      ],
      solution: t(
        `Vertically the body falls from rest, as if dropped; its horizontal speed plays no part:

$$t = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{2 \\times ${show(h)}}{${show(g)}}} = \\sqrt{${show(time.pow(2))}} = ${qty(time, "s")}.$$

**Check.** $\\frac{1}{2} \\times ${show(g)} \\times ${show(time)}^{2} = ${show(h)}\\ \\mathrm{m}$, the height given. ✓`,
        `竖直方向物体从静止开始下落，与由静止释放时相同，水平速度不起作用：

$$t = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{2 \\times ${show(h)}}{${show(g)}}} = \\sqrt{${show(time.pow(2))}} = ${qty(time, "s")}.$$

**检验。** $\\frac{1}{2} \\times ${show(g)} \\times ${show(time)}^{2} = ${show(h)}\\ \\mathrm{m}$，正是已知的高度。✓`,
      ),
    });
  },
};

const horizontalRange: KnowledgePointDef = {
  id: "range-of-a-horizontal-launch",
  title: t("How far a horizontal launch lands", "平抛运动的水平位移"),
  explanation: t(
    `Horizontally nothing pushes or pulls the body, if air resistance is ignored, so it keeps its launch speed $v_0$ all the way down. It lands a horizontal distance

$$x = v_0 t, \\qquad t = \\sqrt{\\frac{2h}{g}}$$

from the foot of the launch point. The stone thrown at $5\\ \\mathrm{m/s}$ from $19.6\\ \\mathrm{m}$ is in the air $2\\ \\mathrm{s}$ and lands $5 \\times 2 = 10\\ \\mathrm{m}$ out.

> **Watch out.** Find the time from the **height**, then use it **horizontally**. Multiplying the launch speed by the height, or by $\\frac{h}{g}$, mixes the two motions.`,
    `不计空气阻力时，水平方向物体不受推力或拉力，所以它在整个下落过程中保持抛出时的速度 $v_0$。它的落地点到抛出点正下方的水平距离为

$$x = v_0 t, \\qquad t = \\sqrt{\\frac{2h}{g}}.$$

以 $5\\ \\mathrm{m/s}$ 从 $19.6\\ \\mathrm{m}$ 高处抛出的石头在空中运动 $2\\ \\mathrm{s}$，落在 $5 \\times 2 = 10\\ \\mathrm{m}$ 远处。

> **注意。** 先由**高度**求时间，再把时间用于**水平**方向。用初速度乘以高度或乘以 $\\frac{h}{g}$，就把两个方向的运动混在了一起。`,
  ),
  generate(rng) {
    const { what, h, time, v0 } = launch(rng);
    const x = v0.mul(time);
    const hv = h.toNumber();
    const vv = v0.toNumber();
    return {
      ...quantityProblem({
        prompt: t(
          `${what.en} at $${qty(v0, "m/s")}$, from a height of $${qty(h, "m")}$ above level ground. Ignoring air resistance and taking $g = ${qty(g, "m/s^2")}$, how far from the point directly below the launch does it land?`,
          `${what.zh}，初速度为 $${qty(v0, "m/s")}$，离水平地面的高度为 $${qty(h, "m")}$。不计空气阻力，取 $g = ${qty(g, "m/s^2")}$，它的落地点离抛出点正下方多远？`,
        ),
        answer: x,
        unit: "m",
        mistakes: [
          {
            value: v0.mul(Q.of(2)).mul(h).div(g),
            why: t(
              "$\\frac{2h}{g}$ is $t^{2}$: take its square root before multiplying by the speed.",
              "$\\frac{2h}{g}$ 是 $t^{2}$：先开平方，再乘以速度。",
            ),
          },
          {
            value: decimal(vv * Math.sqrt(hv / 9.8)),
            why: t("The time of fall is $\\sqrt{2h/g}$: double the height first.", "下落时间是 $\\sqrt{2h/g}$：先把高度乘以 $2$。"),
          },
          {
            value: v0.mul(h).div(g),
            why: t(
              "Find the time from $h = \\frac{1}{2}gt^{2}$, then multiply by the speed.",
              "先由 $h = \\frac{1}{2}gt^{2}$ 求时间，再乘以速度。",
            ),
          },
        ],
        solution: t(
          `First the time of fall, from the height: $t = \\sqrt{\\frac{2 \\times ${show(h)}}{${show(g)}}} = ${qty(time, "s")}$. Horizontally the speed stays $${qty(v0, "m/s")}$ all that time:

$$x = v_0 t = ${show(v0)} \\times ${show(time)} = ${qty(x, "m")}.$$

**Check.** A launch twice as fast would land twice as far, $${show(x.mul(Q.of(2)))}\\ \\mathrm{m}$, in the same $${show(time)}\\ \\mathrm{s}$. ✓`,
          `先由高度求下落时间：$t = \\sqrt{\\frac{2 \\times ${show(h)}}{${show(g)}}} = ${qty(time, "s")}$。在这段时间里，水平速度始终为 $${qty(v0, "m/s")}$：

$$x = v_0 t = ${show(v0)} \\times ${show(time)} = ${qty(x, "m")}.$$

**检验。** 初速度加倍，同样 $${show(time)}\\ \\mathrm{s}$ 内落点距离也加倍，为 $${show(x.mul(Q.of(2)))}\\ \\mathrm{m}$。✓`,
        ),
      }),
      solutionFigure: trajectory(
        (s) => hv - (9.8 * s * s) / (2 * vv * vv),
        x.toNumber(),
        [
          { at: [0, hv], label: num(hv) },
          { at: [x.toNumber(), 0], label: num(x.toNumber()), tone: "result" },
        ],
        `The path from a height of ${num(hv)} m, landing ${num(x.toNumber())} m out.`,
        `从 ${num(hv)} m 高处出发的轨迹，落在 ${num(x.toNumber())} m 远处。`,
      ),
    };
  },
};

const landingVelocity: KnowledgePointDef = {
  id: "speed-on-landing",
  title: t("Speed on landing", "落地时的速度"),
  explanation: t(
    `On landing, a horizontally launched body has two velocity components: horizontally its launch speed $v_x = v_0$, unchanged; vertically the speed gained in falling, $v_y = gt$. Its speed is their vector sum:

$$v = \\sqrt{v_0^{2} + (gt)^{2}}.$$

The stone thrown at $5\\ \\mathrm{m/s}$ that falls for $2\\ \\mathrm{s}$ lands with $v_y = 19.6\\ \\mathrm{m/s}$ and $v = \\sqrt{25 + 384.16} \\approx 20.2\\ \\mathrm{m/s}$.

> **Watch out.** The components are at right angles: $v_0 + gt$ overstates the speed. And the horizontal component does not grow; only the vertical one does.`,
    `平抛物体落地时，速度有两个分量：水平分量 $v_x = v_0$，保持不变；竖直分量是下落中获得的速度 $v_y = gt$。速度大小是它们的矢量和：

$$v = \\sqrt{v_0^{2} + (gt)^{2}}.$$

以 $5\\ \\mathrm{m/s}$ 抛出、下落 $2\\ \\mathrm{s}$ 的石头，落地时 $v_y = 19.6\\ \\mathrm{m/s}$，$v = \\sqrt{25 + 384.16} \\approx 20.2\\ \\mathrm{m/s}$。

> **注意。** 两个分量互相垂直：$v_0 + gt$ 会高估速度。水平分量不变，只有竖直分量在增大。`,
  ),
  generate(rng) {
    const { what, h, time, v0 } = launch(rng);
    const vy = g.mul(time);
    const squared = v0.pow(2).add(vy.pow(2));
    const v = decimal(Math.sqrt(squared.toNumber()));
    return quantityProblem({
      prompt: t(
        `${what.en} at $${qty(v0, "m/s")}$, from a height of $${qty(h, "m")}$, and is in the air for $${qty(time, "s")}$. Ignoring air resistance and taking $g = ${qty(g, "m/s^2")}$, how fast is it moving when it lands?`,
        `${what.zh}，初速度为 $${qty(v0, "m/s")}$，离地面的高度为 $${qty(h, "m")}$，在空中运动了 $${qty(time, "s")}$。不计空气阻力，取 $g = ${qty(g, "m/s^2")}$，它落地时的速度大小是多少？`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        {
          value: v0.add(vy),
          why: t(
            "The components are at right angles: $v = \\sqrt{v_x^{2} + v_y^{2}}$.",
            "两个分量互相垂直：$v = \\sqrt{v_x^{2} + v_y^{2}}$。",
          ),
        },
        {
          value: vy,
          why: t(
            "This is only the vertical component. The horizontal component $v_0$ is still there.",
            "这只是竖直分量。水平分量 $v_0$ 依然存在。",
          ),
        },
        {
          value: v0,
          why: t(
            "The horizontal component stays the same, but the body also gains a vertical velocity $gt$.",
            "水平分量不变，但物体还获得了竖直速度 $gt$。",
          ),
        },
      ],
      solution: t(
        `Horizontally the velocity stays $v_x = ${qty(v0, "m/s")}$. Vertically it grows from zero: $v_y = gt = ${show(g)} \\times ${show(time)} = ${qty(vy, "m/s")}$. They are at right angles, so

$$v = \\sqrt{${show(v0)}^{2} + ${show(vy)}^{2}} = \\sqrt{${show(squared)}} ${approx(v)} ${qty(v, "m/s")}.$$

**Check.** The speed exceeds both components, $${show(v0)}$ and $${show(vy)}$, and is less than their sum, $${show(v0.add(vy))}$. ✓`,
        `水平方向速度始终为 $v_x = ${qty(v0, "m/s")}$。竖直方向速度从零开始增大：$v_y = gt = ${show(g)} \\times ${show(time)} = ${qty(vy, "m/s")}$。两者互相垂直，所以

$$v = \\sqrt{${show(v0)}^{2} + ${show(vy)}^{2}} = \\sqrt{${show(squared)}} ${approx(v)} ${qty(v, "m/s")}.$$

**检验。** 速度大小比两个分量 $${show(v0)}$ 和 $${show(vy)}$ 都大，又比它们的和 $${show(v0.add(vy))}$ 小。✓`,
      ),
    });
  },
};

/** horizontalLaunch teaches the motion of a body launched horizontally under gravity alone. */
export const horizontalLaunch: TopicDef = {
  id: "horizontal-launch",
  title: t("Horizontal Launch", "平抛运动"),
  summary: t(
    "Find the time of flight, the horizontal distance and the landing speed of a body launched horizontally, ignoring air resistance.",
    "不计空气阻力，求平抛物体的飞行时间、水平位移和落地速度。",
  ),
  strand: "mechanics",
  prerequisites: ["free-fall", "vector-components"],
  encompasses: [
    { topic: "free-fall", weight: 0.3 },
    { topic: "vector-components", weight: 0.2 },
  ],
  intro: t(
    `Roll a ball off a table and drop another from the same height at the same moment: they hit the floor together. The rolling ball also moves sideways, but that does not slow or hasten its fall. This is the key to every projectile: **the horizontal and vertical motions are independent**, and can be worked out separately and then combined.

A body launched horizontally, ignoring air resistance, has

- horizontally, no force and so a constant velocity: $x = v_0 t$;
- vertically, free fall from rest: $y = \\frac{1}{2}gt^{2}$ downwards, $v_y = gt$.

The time is the link between them. The path that results bends ever more steeply downwards: it is a parabola.

In this lesson we find how long a horizontal launch stays in the air, how far it travels, and how fast it lands.`,
    `让一个球从桌边滚落，同时让另一个球从同一高度由静止释放：两个球同时落地。滚落的球还在水平方向运动，但这既不减慢也不加快它的下落。这是解决一切抛体问题的关键：**水平方向和竖直方向的运动互相独立**，可以分别计算，再合起来。

不计空气阻力时，平抛物体

- 水平方向不受力，速度不变：$x = v_0 t$；
- 竖直方向是从静止开始的自由落体：向下 $y = \\frac{1}{2}gt^{2}$，$v_y = gt$。

时间把两个方向联系起来。合成的轨迹越来越陡地向下弯曲：它是一条抛物线。

这节课求平抛物体在空中运动的时间、水平位移和落地时的速度。`,
  ),
  knowledgePoints: [fallTime, horizontalRange, landingVelocity],
};

const launchAngles = [30, 40, 45, 50, 60, 20, 70];
const launchSpeeds = [10, 12, 15, 18, 20, 25, 30];

/** angled picks the speed and angle of a launch from level ground, with the components of its velocity. */
function angled(rng: { pick<T>(xs: readonly T[]): T }) {
  const angle = rng.pick(launchAngles);
  const speed = rng.pick(launchSpeeds);
  return {
    angle,
    v0: Q.of(speed),
    vx: decimal(speed * Math.cos(deg(angle))),
    vy: decimal(speed * Math.sin(deg(angle))),
    what: rng.pick([
      { en: "A football is kicked from level ground", zh: "足球从水平地面上被踢出" },
      { en: "A golf ball is struck from level ground", zh: "高尔夫球从水平地面上被击出" },
      { en: "A stone is thrown from ground level", zh: "一块石头从地面被抛出" },
    ]),
  };
}

/** angledPath draws the flight of a launch from level ground, marking its top and where it lands. */
function angledPath(speed: number, angle: number, mark: "top" | "land"): Figure {
  const vx = speed * Math.cos(deg(angle));
  const vy = speed * Math.sin(deg(angle));
  const range = (2 * vx * vy) / 9.8;
  const height = (vy * vy) / (2 * 9.8);
  const path = (x: number) => (vy * x) / vx - (9.8 * x * x) / (2 * vx * vx);
  return trajectory(
    path,
    range,
    [
      mark === "top"
        ? { at: [range / 2, height], label: num(height), tone: "result" }
        : { at: [range, 0], label: num(range), tone: "result" },
    ],
    `The path of a launch at ${speed} m/s and ${angle}° from level ground: a parabola rising to ${num(height)} m at ${num(range / 2)} m and landing ${num(range)} m away.`,
    `以 ${speed} m/s、与水平方向成 ${angle}° 从水平地面抛出的轨迹：一条抛物线，在 ${num(range / 2)} m 处升到最高 ${num(height)} m，落在 ${num(range)} m 远处。`,
  );
}

const angledTime: KnowledgePointDef = {
  id: "time-of-flight-at-an-angle",
  title: t("Time of flight of an angled launch", "斜抛运动的飞行时间"),
  explanation: t(
    `Launched at $v_0$ at an angle $\\theta$ above level ground, a body starts with the components

$$v_x = v_0\\cos\\theta, \\qquad v_y = v_0\\sin\\theta.$$

Vertically it moves just like a body thrown straight up at $v_y$: it rises for $\\frac{v_y}{g}$ and falls for as long, so the whole flight lasts

$$T = \\frac{2v_0\\sin\\theta}{g}.$$

A ball kicked at $20\\ \\mathrm{m/s}$ at $30^{\\circ}$ has $v_y = 10\\ \\mathrm{m/s}$ and is in the air $\\frac{2 \\times 10}{9.8} \\approx 2.04\\ \\mathrm{s}$.

{{figure 0}}

> **Watch out.** Only the vertical component sets the time: use $\\sin\\theta$ for an angle measured from the horizontal. And $\\frac{v_0\\sin\\theta}{g}$ is the time to the top, half the flight.`,
    `以速度 $v_0$、与水平方向成 $\\theta$ 角从水平地面斜向上抛出的物体，初速度的分量为

$$v_x = v_0\\cos\\theta, \\qquad v_y = v_0\\sin\\theta.$$

竖直方向它的运动与以 $v_y$ 竖直上抛的物体完全相同：上升 $\\frac{v_y}{g}$，再下落同样长的时间，所以全程用时

$$T = \\frac{2v_0\\sin\\theta}{g}.$$

以 $20\\ \\mathrm{m/s}$、与水平方向成 $30^{\\circ}$ 踢出的球，$v_y = 10\\ \\mathrm{m/s}$，在空中运动 $\\frac{2 \\times 10}{9.8} \\approx 2.04\\ \\mathrm{s}$。

{{figure 0}}

> **注意。** 只有竖直分量决定时间：角从水平方向量起时用 $\\sin\\theta$。$\\frac{v_0\\sin\\theta}{g}$ 是上升到最高点的时间，只是全程的一半。`,
  ),
  figures: [angledPath(20, 30, "land")],
  generate(rng) {
    const { angle, v0, vx, vy, what } = angled(rng);
    const up = vy.div(g);
    const total = up.mul(Q.of(2));
    return quantityProblem({
      prompt: t(
        `${what.en} at $${qty(v0, "m/s")}$ at $${angle}^{\\circ}$ above the horizontal. Ignoring air resistance and taking $g = ${qty(g, "m/s^2")}$, how long is it in the air?`,
        `${what.zh}，初速度为 $${qty(v0, "m/s")}$，方向与水平方向成 $${angle}^{\\circ}$ 斜向上。不计空气阻力，取 $g = ${qty(g, "m/s^2")}$，它在空中运动多长时间？`,
      ),
      answer: total,
      unit: "s",
      mistakes: [
        {
          value: up,
          why: t("This is the time to the top. The way down takes as long again.", "这是上升到最高点的时间。下落还要同样长的时间。"),
        },
        {
          value: vx.div(g).mul(Q.of(2)),
          why: t(
            "The vertical component sets the time: $v_y = v_0\\sin\\theta$, not $v_0\\cos\\theta$.",
            "决定时间的是竖直分量：$v_y = v_0\\sin\\theta$，而不是 $v_0\\cos\\theta$。",
          ),
        },
        {
          value: v0.div(g).mul(Q.of(2)),
          why: t(
            "Use only the vertical component of the launch velocity, $v_0\\sin\\theta$.",
            "只能用初速度的竖直分量 $v_0\\sin\\theta$。",
          ),
        },
      ],
      solution: t(
        `The vertical component of the launch velocity is $v_y = ${show(v0)}\\sin ${angle}^{\\circ} \\approx ${qty(vy, "m/s")}$. Vertically the flight is a throw straight up and back:

$$T = \\frac{2v_y}{g} = \\frac{2 \\times ${show(vy)}}{${show(g)}} \\approx ${qty(total, "s")}.$$

**Check.** At the top, after half the flight, $v_y - g \\cdot \\frac{T}{2} = ${show(vy)} - ${show(g)} \\times ${show(up)} \\approx 0$. ✓`,
        `初速度的竖直分量为 $v_y = ${show(v0)}\\sin ${angle}^{\\circ} \\approx ${qty(vy, "m/s")}$。竖直方向的运动就是竖直上抛再落回：

$$T = \\frac{2v_y}{g} = \\frac{2 \\times ${show(vy)}}{${show(g)}} \\approx ${qty(total, "s")}.$$

**检验。** 在最高点，即全程的一半时，$v_y - g \\cdot \\frac{T}{2} = ${show(vy)} - ${show(g)} \\times ${show(up)} \\approx 0$。✓`,
      ),
    });
  },
};

const angledHeight: KnowledgePointDef = {
  id: "greatest-height-at-an-angle",
  title: t("Greatest height of an angled launch", "斜抛运动的最大高度"),
  explanation: t(
    `At the top of its path a projectile still moves horizontally, but its vertical velocity is zero. The vertical motion alone sets the height, as for a throw straight up at $v_y$:

$$H = \\frac{v_y^{2}}{2g} = \\frac{(v_0\\sin\\theta)^{2}}{2g}.$$

The ball kicked at $20\\ \\mathrm{m/s}$ at $30^{\\circ}$ rises $\\frac{10^{2}}{2 \\times 9.8} \\approx 5.10\\ \\mathrm{m}$.

> **Watch out.** At the top the speed is not zero: the horizontal component $v_0\\cos\\theta$ remains. So use only $v_y$, not the whole speed $v_0$, which would give the height of a throw straight up.`,
    `在轨迹的最高点，抛体仍在水平运动，但竖直速度为零。高度只由竖直方向的运动决定，与以 $v_y$ 竖直上抛相同：

$$H = \\frac{v_y^{2}}{2g} = \\frac{(v_0\\sin\\theta)^{2}}{2g}.$$

以 $20\\ \\mathrm{m/s}$、与水平方向成 $30^{\\circ}$ 踢出的球，上升 $\\frac{10^{2}}{2 \\times 9.8} \\approx 5.10\\ \\mathrm{m}$。

> **注意。** 在最高点速度并不为零：水平分量 $v_0\\cos\\theta$ 依然存在。所以只能用 $v_y$，而不是整个速度 $v_0$；用 $v_0$ 算出的是竖直上抛的高度。`,
  ),
  generate(rng) {
    const { angle, v0, vx, vy, what } = angled(rng);
    const height = vy.pow(2).div(Q.of(2).mul(g));
    return {
      ...quantityProblem({
        prompt: t(
          `${what.en} at $${qty(v0, "m/s")}$ at $${angle}^{\\circ}$ above the horizontal. Ignoring air resistance and taking $g = ${qty(g, "m/s^2")}$, how high does it rise?`,
          `${what.zh}，初速度为 $${qty(v0, "m/s")}$，方向与水平方向成 $${angle}^{\\circ}$ 斜向上。不计空气阻力，取 $g = ${qty(g, "m/s^2")}$，它能上升多高？`,
        ),
        answer: height,
        unit: "m",
        mistakes: [
          {
            value: v0.pow(2).div(Q.of(2).mul(g)),
            why: t(
              "At the top the horizontal velocity remains: use only the vertical component, $v_0\\sin\\theta$.",
              "在最高点水平速度依然存在：只能用竖直分量 $v_0\\sin\\theta$。",
            ),
          },
          {
            value: vx.pow(2).div(Q.of(2).mul(g)),
            why: t(
              "The height depends on the vertical component, $v_0\\sin\\theta$, not $v_0\\cos\\theta$.",
              "高度取决于竖直分量 $v_0\\sin\\theta$，而不是 $v_0\\cos\\theta$。",
            ),
          },
          { value: vy.pow(2).div(g), why: t("Divide by $2g$: $H = \\frac{v_y^{2}}{2g}$.", "要除以 $2g$：$H = \\frac{v_y^{2}}{2g}$。") },
        ],
        solution: t(
          `The vertical component is $v_y = ${show(v0)}\\sin ${angle}^{\\circ} \\approx ${qty(vy, "m/s")}$, and at the top it has fallen to zero:

$$H = \\frac{v_y^{2}}{2g} = \\frac{${show(vy)}^{2}}{2 \\times ${show(g)}} \\approx ${qty(height, "m")}.$$

**Check.** A throw straight up at the full $${show(v0)}\\ \\mathrm{m/s}$ would rise $${show(v0.pow(2).div(Q.of(2).mul(g)))}\\ \\mathrm{m}$, higher than this, as it should. ✓`,
          `竖直分量为 $v_y = ${show(v0)}\\sin ${angle}^{\\circ} \\approx ${qty(vy, "m/s")}$，在最高点它减为零：

$$H = \\frac{v_y^{2}}{2g} = \\frac{${show(vy)}^{2}}{2 \\times ${show(g)}} \\approx ${qty(height, "m")}.$$

**检验。** 以 $${show(v0)}\\ \\mathrm{m/s}$ 竖直上抛会上升 $${show(v0.pow(2).div(Q.of(2).mul(g)))}\\ \\mathrm{m}$，比这里高，理应如此。✓`,
        ),
      }),
      solutionFigure: angledPath(v0.toNumber(), angle, "top"),
    };
  },
};

const angledRange: KnowledgePointDef = {
  id: "range-on-level-ground",
  title: t("Range on level ground", "斜抛运动的射程"),
  explanation: t(
    `Horizontally the projectile keeps $v_x = v_0\\cos\\theta$ for the whole flight time $T = \\frac{2v_0\\sin\\theta}{g}$, so it lands a distance

$$R = v_x T = \\frac{2v_0^{2}\\sin\\theta\\cos\\theta}{g}$$

away. The ball kicked at $20\\ \\mathrm{m/s}$ at $30^{\\circ}$ has $v_x \\approx 17.3\\ \\mathrm{m/s}$ and lands $17.3 \\times 2.04 \\approx 35.3\\ \\mathrm{m}$ away. On level ground, $45^{\\circ}$ gives the greatest range, and angles that add up to $90^{\\circ}$, such as $30^{\\circ}$ and $60^{\\circ}$, give the same range.

> **Watch out.** Multiply the horizontal component by the **whole** flight time, not the time to the top, which gives only half the range. And the range uses $v_x$, not $v_0$.`,
    `水平方向抛体在整个飞行时间 $T = \\frac{2v_0\\sin\\theta}{g}$ 内保持 $v_x = v_0\\cos\\theta$，所以落地点的距离为

$$R = v_x T = \\frac{2v_0^{2}\\sin\\theta\\cos\\theta}{g}.$$

以 $20\\ \\mathrm{m/s}$、与水平方向成 $30^{\\circ}$ 踢出的球，$v_x \\approx 17.3\\ \\mathrm{m/s}$，落在 $17.3 \\times 2.04 \\approx 35.3\\ \\mathrm{m}$ 远处。在水平地面上，$45^{\\circ}$ 时射程最大；两角之和为 $90^{\\circ}$ 时（如 $30^{\\circ}$ 和 $60^{\\circ}$），射程相同。

> **注意。** 水平分量要乘以**全程**的飞行时间，而不是上升时间，否则只得到射程的一半。射程用的是 $v_x$，而不是 $v_0$。`,
  ),
  generate(rng) {
    const { angle, v0, vx, vy, what } = angled(rng);
    const total = vy.mul(Q.of(2)).div(g);
    const range = vx.mul(total);
    return {
      ...quantityProblem({
        prompt: t(
          `${what.en} at $${qty(v0, "m/s")}$ at $${angle}^{\\circ}$ above the horizontal. Ignoring air resistance and taking $g = ${qty(g, "m/s^2")}$, how far away does it land?`,
          `${what.zh}，初速度为 $${qty(v0, "m/s")}$，方向与水平方向成 $${angle}^{\\circ}$ 斜向上。不计空气阻力，取 $g = ${qty(g, "m/s^2")}$，它落在多远处？`,
        ),
        answer: range,
        unit: "m",
        mistakes: [
          {
            value: range.div(Q.of(2)),
            why: t(
              "This uses the time to the top. Multiply by the whole flight time, twice as long.",
              "这用的是上升时间。要乘以全程的飞行时间，它是上升时间的两倍。",
            ),
          },
          {
            value: v0.mul(total),
            why: t("Horizontally the speed is $v_0\\cos\\theta$, not $v_0$.", "水平方向的速度是 $v_0\\cos\\theta$，而不是 $v_0$。"),
          },
        ],
        solution: t(
          `The components are $v_x = ${show(v0)}\\cos ${angle}^{\\circ} \\approx ${qty(vx, "m/s")}$ and $v_y = ${show(v0)}\\sin ${angle}^{\\circ} \\approx ${qty(vy, "m/s")}$. The flight lasts $T = \\frac{2v_y}{g} \\approx ${qty(total, "s")}$, and all that time the horizontal velocity stays the same:

$$R = v_x T \\approx ${show(vx)} \\times ${show(total)} \\approx ${qty(range, "m")}.$$

**Check.** The formula gives the same: $\\frac{${show(v0)}^{2} \\sin ${2 * angle}^{\\circ}}{${show(g)}} \\approx ${show(range)}\\ \\mathrm{m}$, and it can be no more than the greatest range, at $45^{\\circ}$, $\\frac{${show(v0)}^{2}}{${show(g)}} \\approx ${show(v0.pow(2).div(g))}\\ \\mathrm{m}$. ✓`,
          `分量为 $v_x = ${show(v0)}\\cos ${angle}^{\\circ} \\approx ${qty(vx, "m/s")}$，$v_y = ${show(v0)}\\sin ${angle}^{\\circ} \\approx ${qty(vy, "m/s")}$。飞行时间 $T = \\frac{2v_y}{g} \\approx ${qty(total, "s")}$，这段时间里水平速度保持不变：

$$R = v_x T \\approx ${show(vx)} \\times ${show(total)} \\approx ${qty(range, "m")}.$$

**检验。** 用公式计算结果相同：$\\frac{${show(v0)}^{2} \\sin ${2 * angle}^{\\circ}}{${show(g)}} \\approx ${show(range)}\\ \\mathrm{m}$；它不超过 $45^{\\circ}$ 时的最大射程 $\\frac{${show(v0)}^{2}}{${show(g)}} \\approx ${show(v0.pow(2).div(g))}\\ \\mathrm{m}$。✓`,
        ),
      }),
      solutionFigure: angledPath(v0.toNumber(), angle, "land"),
    };
  },
};

/** angledLaunch teaches the flight of a body launched at an angle from level ground. */
export const angledLaunch: TopicDef = {
  id: "angled-launch",
  title: t("Launch at an Angle", "斜抛运动"),
  summary: t(
    "Find the time of flight, the greatest height and the range of a body launched at an angle from level ground, ignoring air resistance.",
    "不计空气阻力，求从水平地面斜抛的物体的飞行时间、最大高度和射程。",
  ),
  strand: "mechanics",
  prerequisites: ["horizontal-launch", "thrown-upwards"],
  encompasses: [
    { topic: "horizontal-launch", weight: 0.3 },
    { topic: "thrown-upwards", weight: 0.3 },
  ],
  intro: t(
    `A football kicked up the pitch, a basketball shot at the hoop, a jet of water from a hose: each is launched at an angle and follows a curved path. Ignoring air resistance, the path is a parabola, and it is worked out as a horizontal launch is, by splitting the motion in two:

- resolve the launch velocity: $v_x = v_0\\cos\\theta$, $v_y = v_0\\sin\\theta$;
- horizontally, $v_x$ stays constant;
- vertically, the body moves as if thrown straight up at $v_y$: it slows, stops at the top, and falls back.

The vertical motion sets the time of flight and the greatest height; the horizontal velocity over that time gives the range.

In this lesson we find how long an angled launch flies, how high it rises, and how far it lands.`,
    `向前场踢出的足球、投向篮筐的篮球、水管喷出的水柱，都是斜向抛出的，沿弯曲的路径运动。不计空气阻力时，轨迹是一条抛物线，求解方法与平抛相同，把运动分解为两部分：

- 分解初速度：$v_x = v_0\\cos\\theta$，$v_y = v_0\\sin\\theta$；
- 水平方向，$v_x$ 保持不变；
- 竖直方向，物体的运动与以 $v_y$ 竖直上抛相同：减速，在最高点停住，再落回。

竖直方向的运动决定飞行时间和最大高度；水平速度乘以这段时间，得到射程。

这节课求斜抛物体的飞行时间、最大高度和射程。`,
  ),
  knowledgePoints: [angledTime, angledHeight, angledRange],
};
