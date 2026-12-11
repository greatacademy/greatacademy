import type { Figure, KnowledgePointDef, Problem, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { Point, Q } from "@ga/subject-math";
import { graph, qty, quantityProblem, show, toQ } from "@ga/subject-physics";
import type { Case, Category } from "./sound.ts";
import { classify, withCheck } from "./sound.ts";

/** num reads a floating-point result as an exact Q to eight significant figures, so that tiny and huge values survive. */
const num = (x: number): Q => toQ(String(Number(x.toPrecision(8))));
/** sh writes a number as LaTeX to `digits` significant figures. */
const sh = (x: number, digits = 3): string => show(num(x), digits);
/** qv writes a number with its unit as LaTeX to `digits` significant figures. */
const qv = (x: number, unit: string, digits = 3): string => qty(num(x), unit, digits);

/** G is the gravitational constant in N·m²/kg². */
const G = 6.67e-11;
/** C_LIGHT is the speed of light in m/s. */
const C_LIGHT = 3e8;

/** Miss is a likely wrong value with what went wrong. */
interface Miss {
  readonly x: number;
  readonly why: Text;
}
const miss = (x: number, en: string, zh: string): Miss => ({ x, why: t(en, zh) });

/** Worked is one worked quantity problem: its prompt, answer, likely mistakes, the reasoning, the check and an optional tolerance. */
interface Worked {
  readonly prompt: Text;
  readonly answer: number;
  readonly unit: string;
  readonly mistakes?: readonly Miss[];
  readonly reason: Text;
  readonly check: Text;
  readonly figure?: Figure;
  readonly tolerance?: string;
}

/** apart tells whether two values differ by more than a thousandth, so that a mistake never equals the answer. */
const apart = (a: number, b: number): boolean => Math.abs(a - b) > 1e-3 * Math.max(Math.abs(a), Math.abs(b));

/** quantityKP makes a knowledge point that works the case the seed selects into a quantity problem. */
const quantityKP = <C>(id: string, title: Text, explanation: Text, cases: readonly C[], build: (c: C) => Worked): KnowledgePointDef => ({
  id,
  title,
  explanation,
  generate(rng): Problem {
    const w = build(rng.cycle(cases));
    const kept: Miss[] = [];
    for (const m of w.mistakes ?? []) {
      if (Number.isFinite(m.x) && apart(m.x, w.answer) && kept.every((k) => apart(k.x, m.x))) kept.push(m);
    }
    const p = quantityProblem({
      prompt: w.prompt,
      answer: num(w.answer),
      unit: w.unit,
      ...(w.tolerance && { tolerance: w.tolerance }),
      ...(kept.length > 0 && { mistakes: kept.map((m) => ({ value: num(m.x), why: m.why })) }),
      solution: withCheck(w.reason, w.check),
    });
    return w.figure ? { ...p, figure: w.figure } : p;
  },
});

/** step picks a grid step of 1, 2 or 5 times a power of ten that cuts `top` into four to eight parts. */
const step = (top: number): number => {
  const raw = top / 5;
  const p = 10 ** Math.floor(Math.log10(raw));
  const m = raw / p;
  return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p;
};
/** ceilTo rounds `x` up to a whole number of `s`. */
const ceilTo = (x: number, s: number): number => Math.ceil(x / s - 1e-9) * s;

/** rd rounds a screen coordinate to a tenth of a unit. */
const rd = (x: number): number => Math.round(x * 10) / 10;
/** svgOf wraps a drawing in a self-contained SVG of the given size, drawn in `currentColor`. */
const svgOf = (w: number, h: number, body: string): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${rd(w)} ${rd(h)}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" font-size="13" text-anchor="middle">${body}</svg>`;
/** label writes text at a point. */
const label = (at: Point, s: string, anchor = "middle", size = 13): string =>
  `<text x="${rd(at[0])}" y="${rd(at[1])}" stroke="none" fill="currentColor" text-anchor="${anchor}" font-size="${size}">${s}</text>`;
/** seg draws a straight line from `a` to `b`. */
const seg = (a: Point, b: Point): string => `<line x1="${rd(a[0])}" y1="${rd(a[1])}" x2="${rd(b[0])}" y2="${rd(b[1])}"/>`;
/** arrowTo draws a straight arrow from `a` to `b` with a filled head. */
const arrowTo = (a: Point, b: Point, size = 8): string => {
  const n = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const [ux, uy] = [(b[0] - a[0]) / n, (b[1] - a[1]) / n];
  const back: Point = [b[0] - ux * size, b[1] - uy * size];
  const w = size * 0.45;
  return `${seg(a, b)}<polygon points="${rd(b[0])},${rd(b[1])} ${rd(back[0] - uy * w)},${rd(back[1] + ux * w)} ${rd(back[0] + uy * w)},${rd(back[1] - ux * w)}" fill="currentColor" stroke="none"/>`;
};
/** cross draws one sign of a field into the page. */
const cross = (at: Point): string =>
  `<g stroke-width="1.2">${seg([at[0] - 4, at[1] - 4], [at[0] + 4, at[1] + 4])}${seg([at[0] - 4, at[1] + 4], [at[0] + 4, at[1] - 4])}</g>`;

// Conditions for curvilinear motion

/** curveKinds are the ways a body moves under a force at some angle to its velocity. */
type CurveKind = "straightFaster" | "straightSlower" | "curveFaster" | "curveSlower" | "curveSteady";

/** curveCats name the ways a body moves, each with what tells it apart. */
const curveCats: Record<CurveKind, Category> = {
  straightFaster: {
    name: t("A straight line, speeding up", "直线运动，速度增大"),
    not: t(
      "The path is straight only when the force lies along the velocity, and speeds it up only when it points forwards.",
      "只有合力与速度共线时才走直线；合力与速度同向时才加速。",
    ),
  },
  straightSlower: {
    name: t("A straight line, slowing down", "直线运动，速度减小"),
    not: t(
      "The path is straight only when the force lies along the velocity, and slows it only when it points backwards.",
      "只有合力与速度共线时才走直线；合力与速度反向时才减速。",
    ),
  },
  curveFaster: {
    name: t("A curve, speeding up", "曲线运动，速率增大"),
    not: t("A curve that speeds up needs a force at an acute angle to the velocity.", "速率增大的曲线运动需要合力与速度成锐角。"),
  },
  curveSlower: {
    name: t("A curve, slowing down", "曲线运动，速率减小"),
    not: t("A curve that slows down needs a force at an obtuse angle to the velocity.", "速率减小的曲线运动需要合力与速度成钝角。"),
  },
  curveSteady: {
    name: t("A curve at a steady speed", "曲线运动，速率不变"),
    not: t(
      "The speed stays the same only when the force stays at right angles to the velocity.",
      "只有合力始终与速度垂直，速率才保持不变。",
    ),
  },
};

/** curveCases are bodies moving under forces, to be sorted by the shape of the path and the change of speed. */
const curveCases: readonly Case<CurveKind>[] = [
  {
    q: t(
      "A ball is thrown straight up. How does it move on the way up (ignore air resistance)?",
      "竖直向上抛出一个球。上升过程中它怎样运动（不计空气阻力）？",
    ),
    k: "straightSlower",
    reason: t(
      "Gravity points straight down, opposite to the upward velocity: the force lies along the velocity and points backwards, so **a straight line, slowing down**.",
      "重力竖直向下，与向上的速度反向：合力与速度共线且反向，所以是**直线运动，速度减小**。",
    ),
  },
  {
    q: t("A stone is let fall from rest. How does it move?", "石块从静止开始下落。它怎样运动？"),
    k: "straightFaster",
    reason: t(
      "It starts from rest, so it moves along the force, which keeps pointing along the velocity: **a straight line, speeding up**.",
      "从静止开始，物体沿合力方向运动，合力始终与速度同向：**直线运动，速度增大**。",
    ),
  },
  {
    q: t("A ball thrown horizontally from a cliff is on its way down. How is it moving?", "从悬崖上水平抛出的球正在下落。它怎样运动？"),
    k: "curveFaster",
    reason: t(
      "Gravity points down and the velocity points forwards and down: the angle between them is acute, so **a curve, speeding up**.",
      "重力向下，速度斜向前下方：二者夹角为锐角，所以是**曲线运动，速率增大**。",
    ),
  },
  {
    q: t(
      "A ball kicked at an angle is still rising, before the top of its path. How is it moving?",
      "斜向上踢出的球还在上升，尚未到达最高点。它怎样运动？",
    ),
    k: "curveSlower",
    reason: t(
      "The velocity points forwards and up; gravity points down. The angle between them is obtuse, so **a curve, slowing down**.",
      "速度斜向前上方，重力向下，二者夹角为钝角，所以是**曲线运动，速率减小**。",
    ),
  },
  {
    q: t("A satellite moves on a circular orbit round the Earth. How is it moving?", "卫星绕地球做圆轨道运动。它怎样运动？"),
    k: "curveSteady",
    reason: t(
      "Gravity points to the Earth's centre, always at right angles to the velocity along the circle: **a curve at a steady speed**.",
      "引力指向地心，始终与沿圆周的速度垂直：**曲线运动，速率不变**。",
    ),
  },
  {
    q: t("A car brakes on a straight, level road. How is it moving?", "汽车在平直公路上刹车。它怎样运动？"),
    k: "straightSlower",
    reason: t(
      "Friction points backwards along the road, against the velocity: **a straight line, slowing down**.",
      "摩擦力沿路面向后，与速度反向：**直线运动，速度减小**。",
    ),
  },
  {
    q: t(
      "A rocket rises straight up with its engines giving a thrust greater than its weight. How is it moving?",
      "火箭竖直上升，发动机推力大于重力。它怎样运动？",
    ),
    k: "straightFaster",
    reason: t(
      "The net force points up, along the upward velocity: **a straight line, speeding up**.",
      "合力向上，与向上的速度同向：**直线运动，速度增大**。",
    ),
  },
  {
    q: t(
      "A proton moves across a uniform magnetic field, at right angles to it. How is it moving?",
      "质子垂直于匀强磁场方向在磁场中运动。它怎样运动？",
    ),
    k: "curveSteady",
    reason: t(
      "The magnetic force is always at right angles to the velocity, so it bends the path without doing work: **a curve at a steady speed**.",
      "洛伦兹力始终与速度垂直，只改变方向、不做功：**曲线运动，速率不变**。",
    ),
  },
  {
    q: t(
      "A body moving east feels a steady force pointing north-west. How does it move from then on, at first?",
      "向东运动的物体受到指向西北方的恒力。此后一开始它怎样运动？",
    ),
    k: "curveSlower",
    reason: t(
      "North-west makes $135°$ with east, an obtuse angle: the path bends north and the backward part of the force slows it, **a curve, slowing down**.",
      "西北方向与正东成 $135°$，是钝角：轨迹向北弯，力的向后分量使它减速，**曲线运动，速率减小**。",
    ),
  },
  {
    q: t(
      "A body moving east feels a steady force pointing north-east. How does it move from then on?",
      "向东运动的物体受到指向东北方的恒力。此后它怎样运动？",
    ),
    k: "curveFaster",
    reason: t(
      "North-east makes $45°$ with east, an acute angle, and the angle only shrinks as the velocity turns towards the force: **a curve, speeding up**.",
      "东北方向与正东成 $45°$，是锐角，而且速度逐渐转向力的方向、夹角只会变小：**曲线运动，速率增大**。",
    ),
  },
  {
    q: t(
      "A ball whirled on a string moves round a horizontal circle at a steady rate. How is it moving?",
      "用细绳拴着的小球在水平面内匀速转圈。它怎样运动？",
    ),
    k: "curveSteady",
    reason: t(
      "The net force points to the centre, always at right angles to the velocity: **a curve at a steady speed**.",
      "合力指向圆心，始终与速度垂直：**曲线运动，速率不变**。",
    ),
  },
  {
    q: t(
      "An electron that has crossed half the gap between two charged plates is being pulled sideways by the field. How is it moving?",
      "电子垂直电场方向射入两带电平行板之间，已飞过一半距离，正被电场侧向拉偏。它怎样运动？",
    ),
    k: "curveFaster",
    reason: t(
      "The velocity has turned towards the force, so the angle between them is acute: **a curve, speeding up**.",
      "速度已偏向电场力一侧，二者夹角为锐角：**曲线运动，速率增大**。",
    ),
  },
];

const pathAndSpeedKP: KnowledgePointDef = {
  id: "path-and-speed-from-force-and-velocity",
  title: t("The path and the speed from the force and the velocity", "由合力与速度判断轨迹和速率"),
  explanation: t(
    `A body moves in a **curve** whenever the net force on it is not along its velocity. The velocity always points along the **tangent** of the path, and the path bends towards the side the force points to: the force lies on the **inside** of the curve.

Split the force into two parts:

| part of the force | what it changes |
| :--- | :--- |
| along the velocity | the **speed** |
| across the velocity | the **direction** |

So the angle $\\theta$ between force and velocity tells everything:

| $\\theta$ | path | speed |
| :--- | :--- | :--- |
| $0°$ | straight | rises |
| $180°$ | straight | falls |
| acute | curve | rises |
| obtuse | curve | falls |
| $90°$ all the time | curve | steady |

> **Watch out.** A curve does not need a changing force: a constant force such as gravity makes a curve whenever it starts at an angle to the velocity.`,
    `只要合力不沿速度方向，物体就做**曲线运动**。速度方向总沿轨迹的**切线**，轨迹向合力所指的一侧弯曲：合力指向曲线的**凹侧**。

把合力分成两部分：

| 合力的分量 | 改变什么 |
| :--- | :--- |
| 沿速度方向 | **速率** |
| 垂直速度方向 | **方向** |

所以合力与速度的夹角 $\\theta$ 决定一切：

| $\\theta$ | 轨迹 | 速率 |
| :--- | :--- | :--- |
| $0°$ | 直线 | 增大 |
| $180°$ | 直线 | 减小 |
| 锐角 | 曲线 | 增大 |
| 钝角 | 曲线 | 减小 |
| 始终 $90°$ | 曲线 | 不变 |

> **注意。** 曲线运动不需要变力：像重力这样的恒力，只要开始时与速度成角度，就使物体做曲线运动。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      curveCats,
      curveCases,
      t(
        "Find the angle between the net force and the velocity: along the velocity gives a straight line, otherwise a curve; acute speeds it up, obtuse slows it, a right angle keeps the speed. ✓",
        "找出合力与速度的夹角：共线走直线，否则走曲线；锐角加速，钝角减速，直角速率不变。✓",
      ),
    ),
};

/** waxCases are a wax block's steady rising speed in cm/s, the tube's sideways acceleration in cm/s² and a time in s. */
const waxCases = [
  [3, 2, 1.5],
  [4, 2, 2],
  [5, 4, 1],
  [2, 1, 3],
  [6, 3, 1],
  [4, 3, 2],
  [3, 1, 2],
  [5, 2, 3],
  [8, 4, 1.5],
  [2, 2, 2],
  [6, 4, 2],
  [4, 1, 4],
] as const;

const velocityDirectionKP = quantityKP(
  "direction-of-velocity-in-a-combined-motion",
  t("The direction of the velocity in a combined motion", "合运动中速度的方向"),
  t(
    `When a body takes part in two motions at once, its velocity is the **vector sum** of the two velocities. Each part runs on its own: a steady motion one way does not change what an acceleration does the other way.

The classic case is a red wax block rising at a steady speed $u$ in a sealed tube of water while the tube is moved sideways from rest with a constant acceleration $a$. After a time $t$

$$v_y = u, \\qquad v_x = at, \\qquad \\tan\\theta = \\frac{v_x}{v_y} = \\frac{at}{u},$$

where $\\theta$ is the angle the velocity makes with the vertical. The angle grows with time: the path bends more and more towards the side of the acceleration, a curve.

> **Watch out.** Use the **velocities**, not the displacements: the displacement makes a smaller angle, with $\\tan\\alpha = \\frac{\\frac{1}{2}at^{2}}{ut} = \\frac{at}{2u}$.`,
    `物体同时参与两个运动时，它的速度是两个分速度的**矢量和**。两个分运动各自独立进行：一个方向上的匀速运动不影响另一个方向上加速度的作用。

经典的例子：红蜡块在注满水的密封玻璃管中匀速上升，速度为 $u$；同时玻璃管从静止开始以恒定加速度 $a$ 水平移动。经过时间 $t$，

$$v_y = u, \\qquad v_x = at, \\qquad \\tan\\theta = \\frac{v_x}{v_y} = \\frac{at}{u},$$

其中 $\\theta$ 是速度与竖直方向的夹角。夹角随时间增大：轨迹越来越偏向加速度一侧，是一条曲线。

> **注意。** 要用**速度**，而不是位移：位移与竖直方向的夹角较小，$\\tan\\alpha = \\frac{\\frac{1}{2}at^{2}}{ut} = \\frac{at}{2u}$。`,
  ),
  waxCases,
  ([u, a, time]) => {
    const vx = a * time;
    const theta = (Math.atan(vx / u) * 180) / Math.PI;
    return {
      prompt: t(
        `A red wax block rises at a steady $${qv(u, "cm/s")}$ in a sealed tube of water. As it starts to rise, the tube starts to move sideways from rest with a constant acceleration of $${qv(a, "cm/s^2")}$. What angle does the block's velocity make with the vertical after $${qv(time, "s")}$?`,
        `红蜡块在注满水的密封玻璃管中以 $${qv(u, "cm/s")}$ 匀速上升。蜡块开始上升时，玻璃管从静止开始以 $${qv(a, "cm/s^2")}$ 的恒定加速度水平移动。经过 $${qv(time, "s")}$，蜡块的速度与竖直方向的夹角是多少？`,
      ),
      answer: theta,
      unit: "°",
      mistakes: [
        miss(90 - theta, "This is the angle with the horizontal.", "这是与水平方向的夹角。"),
        miss(
          (Math.atan(vx / (2 * u)) * 180) / Math.PI,
          "This is the direction of the displacement, not of the velocity.",
          "这是位移的方向，不是速度的方向。",
        ),
      ],
      reason: t(
        `The sideways velocity is $v_x = at = ${sh(a)} \\times ${sh(time)} = ${qv(vx, "cm/s")}$ and the upward one stays $${qv(u, "cm/s")}$. So
$$\\tan\\theta = \\frac{v_x}{v_y} = \\frac{${sh(vx)}}{${sh(u)}}, \\qquad \\theta = ${qv(theta, "°")}.$$`,
        `水平分速度 $v_x = at = ${sh(a)} \\times ${sh(time)} = ${qv(vx, "cm/s")}$，竖直分速度仍为 $${qv(u, "cm/s")}$。所以
$$\\tan\\theta = \\frac{v_x}{v_y} = \\frac{${sh(vx)}}{${sh(u)}}, \\qquad \\theta = ${qv(theta, "°")}.$$`,
      ),
      check: t(
        `${vx > u ? "The sideways velocity is the larger, so the angle is over 45°" : vx < u ? "The sideways velocity is the smaller, so the angle is under 45°" : "The two parts are equal, so the angle is 45°"}. ✓`,
        `${vx > u ? "水平分速度较大，所以夹角大于 45°" : vx < u ? "水平分速度较小，所以夹角小于 45°" : "两个分速度相等，所以夹角为 45°"}。✓`,
      ),
    };
  },
);

/** waxPath draws the path of the wax block, sideways displacement across and height up, to the time `time`. */
const waxPath = (u: number, a: number, time: number): Figure => {
  const xEnd = 0.5 * a * time * time;
  const yEnd = u * time;
  const xs = step(xEnd * 1.15);
  const ys = step(yEnd * 1.15);
  const points: Point[] = Array.from({ length: 25 }, (_, i) => {
    const s = (time * i) / 24;
    return [0.5 * a * s * s, u * s];
  });
  return {
    svg: graph(
      { xMax: ceilTo(xEnd * 1.15, xs), xStep: xs, yMin: 0, yMax: ceilTo(yEnd * 1.15, ys), yStep: ys, xName: "x/cm", yName: "y/cm" },
      [
        { kind: "line", points, accent: true },
        { kind: "point", at: [xEnd, yEnd], label: "P", dir: "nw" },
      ],
    ),
    alt: t(
      `The block's path from the bottom of the tube: x is the sideways displacement and y the height, both in centimetres. The path curves towards the x axis and ends at P, reached after ${time} s.`,
      `蜡块从管底出发的轨迹：x 为水平位移，y 为上升高度，单位都是厘米。轨迹向 x 轴一侧弯曲，${time} s 时到达 P 点。`,
    ),
  };
};

const combinedDisplacementKP = quantityKP(
  "displacement-in-a-combined-motion",
  t("The displacement in a combined motion", "合运动的位移"),
  t(
    `Work out each part of the motion on its own, then add the displacements as vectors. For the wax block rising at a steady $u$ in a tube that accelerates sideways from rest at $a$:

$$y = ut, \\qquad x = \\tfrac{1}{2}at^{2}, \\qquad s = \\sqrt{x^{2} + y^{2}}.$$

Eliminating $t$ gives $x = \\frac{a}{2u^{2}}y^{2}$: the path is a **parabola**, bending towards the acceleration, just like the path of a thrown ball turned on its side. One steady motion and one uniformly accelerated motion at right angles always combine this way.

> **Watch out.** Displacements at right angles add by Pythagoras, never by simple addition; and the sideways part from rest has the factor $\\frac{1}{2}$.`,
    `先分别求各分运动，再把位移按矢量相加。对于在玻璃管中以 $u$ 匀速上升、玻璃管从静止开始以 $a$ 水平加速的蜡块：

$$y = ut, \\qquad x = \\tfrac{1}{2}at^{2}, \\qquad s = \\sqrt{x^{2} + y^{2}}.$$

消去 $t$ 得 $x = \\frac{a}{2u^{2}}y^{2}$：轨迹是一条**抛物线**，向加速度一侧弯曲，就像横过来的抛体轨迹。互相垂直的一个匀速直线运动和一个匀加速直线运动，合成的结果总是这样。

> **注意。** 互相垂直的位移按勾股定理合成，不能直接相加；从静止开始的水平分位移要带系数 $\\frac{1}{2}$。`,
  ),
  waxCases,
  ([u, a, time]) => {
    const x = 0.5 * a * time * time;
    const y = u * time;
    const s = Math.hypot(x, y);
    return {
      prompt: t(
        `A red wax block rises at a steady $${qv(u, "cm/s")}$ in a sealed tube of water while the tube moves sideways from rest with a constant acceleration of $${qv(a, "cm/s^2")}$. The figure shows its path. How far is the block from its starting point after $${qv(time, "s")}$?`,
        `红蜡块在注满水的密封玻璃管中以 $${qv(u, "cm/s")}$ 匀速上升，同时玻璃管从静止开始以 $${qv(a, "cm/s^2")}$ 的恒定加速度水平移动。图中画出了它的轨迹。经过 $${qv(time, "s")}$，蜡块离出发点多远？`,
      ),
      answer: s,
      unit: "cm",
      mistakes: [
        miss(
          x + y,
          "Displacements at right angles add by Pythagoras, not by simple addition.",
          "互相垂直的位移要按勾股定理合成，不能直接相加。",
        ),
        miss(Math.hypot(2 * x, y), "The sideways displacement from rest is ½at², not at².", "从静止开始的水平位移是 ½at²，不是 at²。"),
      ],
      reason: t(
        `Up: $y = ut = ${sh(u)} \\times ${sh(time)} = ${qv(y, "cm")}$. Sideways: $x = \\frac{1}{2}at^{2} = \\frac{1}{2} \\times ${sh(a)} \\times ${sh(time)}^{2} = ${qv(x, "cm")}$. So
$$s = \\sqrt{x^{2} + y^{2}} = \\sqrt{${sh(x)}^{2} + ${sh(y)}^{2}} = ${qv(s, "cm")}.$$`,
        `竖直方向：$y = ut = ${sh(u)} \\times ${sh(time)} = ${qv(y, "cm")}$。水平方向：$x = \\frac{1}{2}at^{2} = \\frac{1}{2} \\times ${sh(a)} \\times ${sh(time)}^{2} = ${qv(x, "cm")}$。所以
$$s = \\sqrt{x^{2} + y^{2}} = \\sqrt{${sh(x)}^{2} + ${sh(y)}^{2}} = ${qv(s, "cm")}.$$`,
      ),
      check: t(
        `The distance is more than either part, ${sh(Math.max(x, y))} cm, and less than their sum, ${sh(x + y)} cm. ✓`,
        `合位移大于较大的分位移 ${sh(Math.max(x, y))} cm，又小于两者之和 ${sh(x + y)} cm。✓`,
      ),
      figure: waxPath(u, a, time),
    };
  },
);

export const conditionsForCurvilinearMotion: TopicDef = {
  id: "conditions-for-curvilinear-motion",
  title: t("Curvilinear Motion and Combining Motions", "曲线运动的条件与运动的合成"),
  summary: t(
    "Tell from the force and the velocity whether a path curves and how the speed changes, and combine two straight motions into a curve.",
    "由合力与速度判断轨迹是否弯曲、速率怎样变化，并把两个直线运动合成为曲线运动。",
  ),
  strand: "mechanics",
  prerequisites: ["newtons-second-law"],
  encompasses: [],
  intro: t(
    "A thrown ball, a satellite and a car on a bend all move along curves. Whether a path bends, and whether the body speeds up or slows down on it, depends only on the angle between the net force and the velocity. A curve can also be built from two straight motions at once, added as vectors.",
    "抛出的球、卫星、转弯的汽车都在做曲线运动。轨迹是否弯曲、速率增大还是减小，只取决于合力与速度的夹角。曲线运动也可以由两个同时进行的直线运动按矢量合成得到。",
  ),
  knowledgePoints: [pathAndSpeedKP, velocityDirectionKP, combinedDisplacementKP],
};

// Vernier callipers and micrometers

/**
 * vernierScales draws the main scale of a calliper in millimetres, numbered in centimetres, and below it a vernier of
 * `n` divisions whose zero sits at `reading` millimetres. A 10-division vernier is drawn large enough that the lines
 * beside the lined-up one are visibly off; a finer vernier gets a magnified view of four or five of its lines beneath, which
 * neither centres nor marks the lined-up one.
 */
const vernierScales = (n: number, reading: number): string => {
  const span = n - 1;
  const unit = span / n;
  const whole = Math.floor(reading + 1e-9);
  const k = Math.round((reading - whole) * n);
  const every = n === 10 ? 5 : n / 10;
  const vernierLabel = (j: number): string => String(n === 10 ? j : j / every);
  /** scales draws a stretch of both scales, from `lo` to `hi` millimetres, with the vernier lines `j0` to `j1`. */
  const scales = (left: number, base: number, px: number, lo: number, hi: number, j0: number, j1: number, numbered: boolean): string => {
    const x = (mm: number) => left + (mm - lo) * px;
    const tall = numbered ? 1 : 2.2;
    let out = seg([x(lo), base], [x(hi), base]);
    let ticks = "";
    for (let mm = Math.ceil(lo); mm <= hi; mm++) {
      const len = (mm % 10 === 0 ? 20 : mm % 5 === 0 ? 14 : 9) * tall;
      ticks += seg([x(mm), base - len], [x(mm), base]);
      if (numbered && mm % 10 === 0) ticks += label([x(mm), base - 25], String(mm / 10));
    }
    for (let j = j0; j <= j1; j++) {
      const at = x(reading + j * unit);
      ticks += seg([at, base], [at, base + (j % every === 0 ? 16 : 9) * tall]);
      if (j % every === 0) ticks += label([at, base + 16 * tall + 14], vernierLabel(j), "middle", 11);
    }
    out += `<g stroke-width="1">${ticks}</g>`;
    return out;
  };
  if (n === 10) {
    const px = 40;
    const lo = whole - 2;
    const hi = Math.ceil(reading + span) + 2;
    const frame = `<rect x="${rd(20 + (reading - lo) * px - 16)}" y="70" width="${rd(span * px + 32)}" height="48" stroke-width="1"/>`;
    return svgOf(
      20 + (hi - lo) * px + 40,
      126,
      `${scales(20, 70, px, lo, hi, 0, n, true)}${frame}${label([20 + (hi - lo) * px + 8, 45], "cm", "start")}`,
    );
  }
  const pxA = n === 20 ? 16 : 10;
  const lo = whole - 4;
  const hi = Math.ceil(reading + span) + 4;
  const xA = (mm: number) => 20 + (mm - lo) * pxA;
  const frameA = `<rect x="${rd(xA(reading) - 14)}" y="70" width="${rd(span * pxA + 28)}" height="48" stroke-width="1"/>`;
  // The window holds five vernier lines for 20 divisions and four for 50, so that the lines beside the lined-up one
  // are a few pixels off on screen; it always holds a numbered line, and where the lined-up line falls in it varies.
  const lines = n === 20 ? 5 : 4;
  const starts: number[] = [];
  for (let j = k - lines + 1; j <= k; j++) {
    if (j >= 0 && j + lines - 1 <= n && Array.from({ length: lines }, (_, i) => j + i).some((i) => i % every === 0)) starts.push(j);
  }
  const j0 = starts[(k * 3 + 1) % starts.length] ?? 0;
  const j1 = j0 + lines - 1;
  const wLo = reading + j0 * unit - 0.25;
  const wHi = reading + j1 * unit + 0.25;
  const pxB = n === 20 ? 80 : 180;
  const widthB = (wHi - wLo) * pxB;
  const widthA = (hi - lo) * pxA + 56;
  const leftB = 20;
  const baseB = 250;
  const box = `<g stroke-dasharray="4 3" stroke-width="1"><rect x="${rd(xA(wLo))}" y="28" width="${rd((wHi - wLo) * pxA)}" height="80"/>${seg([xA(wLo), 108], [leftB, baseB - 64])}${seg([xA(wHi), 108], [leftB + widthB, baseB - 64])}<rect x="${leftB}" y="${baseB - 64}" width="${rd(widthB)}" height="128"/></g>`;
  return svgOf(
    Math.max(widthA, widthB + 40),
    baseB + 72,
    `${scales(20, 70, pxA, lo, hi, 0, n, true)}${frameA}${label([xA(hi) + 8, 45], "cm", "start")}${box}${scales(leftB, baseB, pxB, wLo, wHi, j0, j1, false)}`,
  );
};

/** vernierCases are a vernier's number of divisions and a reading in millimetres that it shows exactly. */
const vernierCases = [
  [10, 23.4],
  [20, 31.45],
  [50, 12.28],
  [10, 45.7],
  [20, 18.65],
  [50, 26.14],
  [10, 8.6],
  [20, 52.35],
  [50, 40.46],
  [20, 9.05],
  [10, 61.2],
  [50, 33.92],
] as const;

const vernierKP = quantityKP(
  "reading-a-vernier-calliper",
  t("Reading a vernier calliper", "游标卡尺的读数"),
  t(
    `A **vernier calliper** reads lengths to a fraction of a millimetre. Its sliding vernier has $n$ divisions that together span $n - 1$ millimetres, so each is $\\frac{1}{n}\\ \\mathrm{mm}$ shorter than a main-scale division:

| divisions $n$ | precision |
| :--- | :--- |
| 10 | $0.1\\ \\mathrm{mm}$ |
| 20 | $0.05\\ \\mathrm{mm}$ |
| 50 | $0.02\\ \\mathrm{mm}$ |

To read it:

1. Read the whole millimetres on the **main scale** just to the left of the vernier's **zero**.
2. Find the vernier line $k$ that lines up with some main-scale line, and add $k \\times \\frac{1}{n}\\ \\mathrm{mm}$.

$$\\text{reading} = \\text{main-scale millimetres} + k \\times \\text{precision}.$$

A calliper is read to its precision, with no extra estimated digit: $0.05\\ \\mathrm{mm}$ readings end in 0 or 5, and $0.02\\ \\mathrm{mm}$ readings in an even digit.

> **Watch out.** Read the main scale at the vernier's **zero line**, not at the edge of the vernier, and count the lined-up line in divisions, not in the numbers printed on the vernier.`,
    `**游标卡尺**可以读到毫米的几分之一。游标上有 $n$ 个分度，总长 $n - 1$ 毫米，所以每个分度比主尺上的 1 mm 短 $\\frac{1}{n}\\ \\mathrm{mm}$：

| 游标分度数 $n$ | 精度 |
| :--- | :--- |
| 10 | $0.1\\ \\mathrm{mm}$ |
| 20 | $0.05\\ \\mathrm{mm}$ |
| 50 | $0.02\\ \\mathrm{mm}$ |

读数方法：

1. 在**主尺**上读出游标**零刻度线**左侧的整毫米数。
2. 找出与主尺某条刻度线对齐的游标第 $k$ 条线，加上 $k \\times \\frac{1}{n}\\ \\mathrm{mm}$。

$$\\text{读数} = \\text{主尺毫米数} + k \\times \\text{精度}.$$

游标卡尺读到精度为止，不再估读：精度 $0.05\\ \\mathrm{mm}$ 的读数末位是 0 或 5，精度 $0.02\\ \\mathrm{mm}$ 的读数末位是偶数。

> **注意。** 主尺读数看游标的**零刻度线**，不看游标尺的边缘；对齐的线要数格数，不能直接读游标上印的数字。`,
  ),
  vernierCases,
  ([n, reading]) => {
    const whole = Math.floor(reading + 1e-9);
    const k = Math.round((reading - whole) * n);
    const precision = 1 / n;
    return {
      prompt: t(
        `A calliper whose vernier has ${n} divisions measures the diameter of a rod. The figure shows its scales${n === 10 ? "" : ", with a magnified view of part of them below"}. What is the reading, in millimetres?`,
        `游标上有 ${n} 个分度的游标卡尺测量一根圆棒的直径，图中画出了它的刻度${n === 10 ? "" : "，下方是其中一段的放大图"}。读数是多少毫米？`,
      ),
      answer: reading,
      unit: "mm",
      tolerance: "0.0002",
      mistakes: [
        miss(
          whole + k * 0.1,
          "Each vernier division is worth 1/n mm, not 0.1 mm, unless it has 10 divisions.",
          "每个游标分度代表 1/n mm，只有 10 分度的游标才是 0.1 mm。",
        ),
        miss(
          whole + 1 + k * precision,
          "Read the whole millimetres just before the vernier's zero line, not after it.",
          "主尺读数取游标零刻度线左侧的整毫米数，不是右侧的。",
        ),
      ],
      reason: t(
        `The vernier's zero is just past $${whole}\\ \\mathrm{mm}$ on the main scale. Line ${k} of the vernier is the one that lines up exactly with a main-scale line (its neighbours fall just short or just past), and each division is worth $\\frac{1}{${n}}\\ \\mathrm{mm} = ${sh(precision)}\\ \\mathrm{mm}$:
$$${whole} + ${k} \\times ${sh(precision)} = ${reading.toFixed(n === 10 ? 1 : 2)}\\ \\mathrm{mm}.$$`,
        `游标零刻度线在主尺 $${whole}\\ \\mathrm{mm}$ 刻度稍右。游标第 ${k} 条线与主尺刻度线严格对齐（它两侧的线都略有错开），每格代表 $\\frac{1}{${n}}\\ \\mathrm{mm} = ${sh(precision)}\\ \\mathrm{mm}$：
$$${whole} + ${k} \\times ${sh(precision)} = ${reading.toFixed(n === 10 ? 1 : 2)}\\ \\mathrm{mm}.$$`,
      ),
      check: t(
        `The reading has as many decimal places as the precision, ${sh(precision)} mm, and the fraction ${(reading - whole).toFixed(2)} mm is less than one millimetre. ✓`,
        `读数的小数位数与精度 ${sh(precision)} mm 一致，小数部分 ${(reading - whole).toFixed(2)} mm 不足 1 毫米。✓`,
      ),
      figure: {
        svg: vernierScales(n, reading),
        alt: t(
          `The main scale of a calliper in millimetres, numbered in centimetres, and a vernier of ${n} divisions below it. The vernier's zero is just past ${whole} mm, and its line ${k} lines up with a main-scale line.${n === 10 ? "" : " Below, a magnified view shows five neighbouring vernier lines against the main scale."}`,
          `游标卡尺的毫米主尺（按厘米标数）和下方 ${n} 分度的游标。游标零刻度线在 ${whole} mm 稍右，第 ${k} 条线与主尺刻度线对齐。${n === 10 ? "" : "下方的放大图画出相邻五条游标线与主尺的位置。"}`,
        ),
      },
    };
  },
);

/** micrometerScales draws the sleeve and thimble of a micrometer screw gauge set at `reading` millimetres. */
const micrometerScales = (reading: number): string => {
  const px = 30;
  const whole = Math.floor(reading + 1e-9);
  const half = reading - whole >= 0.5 - 1e-9;
  const d = Math.round((reading - whole - (half ? 0.5 : 0)) * 100);
  const mid = 90;
  const x0 = 44;
  const start = whole - (whole % 5);
  const edge = x0 + (reading - start) * px;
  let ticks = "";
  for (let mm = start; mm <= whole + 1; mm++) {
    const at = x0 + (mm - start) * px;
    if (at < edge - 1) {
      ticks += seg([at, mid], [at, mid - 12]);
      if (mm % 5 === 0) ticks += label([at, mid - 18], String(mm), "middle", 11);
    }
    const halfAt = at + px / 2;
    if (halfAt < edge - 1) ticks += seg([halfAt, mid], [halfAt, mid + 10]);
  }
  let thimble = "";
  for (let j = -4; j <= 4; j++) {
    const div = (((d + j) % 50) + 50) % 50;
    const y = mid - j * 12;
    const len = div % 5 === 0 ? 14 : 8;
    thimble += seg([edge, y], [edge + len, y]);
    if (div % 5 === 0) thimble += label([edge + 18, y + 4], String(div), "start", 11);
  }
  const sleeve = `<rect x="${x0 - 14}" y="${mid - 30}" width="${rd(edge - x0 + 14)}" height="60" stroke-width="1"/>`;
  const drum = `<rect x="${rd(edge)}" y="${mid - 56}" width="80" height="112" rx="6" stroke-width="1.2"/>`;
  return svgOf(
    edge + 100,
    2 * mid,
    `${sleeve}${drum}${seg([x0 - 14, mid], [edge, mid])}<g stroke-width="1">${ticks}${thimble}</g>${label([x0 - 18, mid - 18], "mm", "end", 11)}`,
  );
};

/** micrometerCases are readings of a micrometer in millimetres, each with a thimble line exactly on the index line. */
const micrometerCases = [2.63, 5.77, 0.91, 3.24, 7.5, 1.4, 4.08, 6.36, 8.52, 2.04, 3.75, 9.18] as const;

const micrometerKP = quantityKP(
  "reading-a-micrometer",
  t("Reading a micrometer screw gauge", "螺旋测微器的读数"),
  t(
    `A **micrometer screw gauge** reads to $0.01\\ \\mathrm{mm}$. Its screw advances $0.5\\ \\mathrm{mm}$ per turn, and the thimble is divided into 50 parts, so each part is $\\frac{0.5}{50} = 0.01\\ \\mathrm{mm}$.

1. On the **sleeve**, read the millimetre lines above the index line that the thimble has uncovered; if a **half-millimetre** line below it is also showing, add $0.5\\ \\mathrm{mm}$.
2. On the **thimble**, read the division on the index line, times $0.01\\ \\mathrm{mm}$, estimating one more digit.

$$\\text{reading} = \\text{sleeve} + \\text{thimble division} \\times 0.01\\ \\mathrm{mm}.$$

The reading always has **three** decimal places in millimetres; when a division sits exactly on the line, the estimated digit is 0.

> **Watch out.** Look for the half-millimetre line: missing it, or counting one that is not yet uncovered, puts the reading out by exactly $0.5\\ \\mathrm{mm}$.`,
    `**螺旋测微器**（千分尺）可以读到 $0.01\\ \\mathrm{mm}$。测微螺杆每转一周前进 $0.5\\ \\mathrm{mm}$，可动刻度一周分成 50 等份，所以每份是 $\\frac{0.5}{50} = 0.01\\ \\mathrm{mm}$。

1. 在**固定刻度**上读出可动刻度边缘左侧露出的毫米数（基准线上方）；若基准线下方的**半毫米**刻度线也已露出，再加 $0.5\\ \\mathrm{mm}$。
2. 在**可动刻度**上读出与基准线对齐的格数，乘以 $0.01\\ \\mathrm{mm}$，并估读一位。

$$\\text{读数} = \\text{固定刻度读数} + \\text{可动刻度格数} \\times 0.01\\ \\mathrm{mm}.$$

以毫米为单位，读数总有**三位**小数；刻度线正好对齐时，估读位为 0。

> **注意。** 留意半毫米刻度线：漏读，或把尚未露出的半毫米线读进去，读数都会恰好差 $0.5\\ \\mathrm{mm}$。`,
  ),
  micrometerCases,
  (reading) => {
    const whole = Math.floor(reading + 1e-9);
    const half = reading - whole >= 0.5 - 1e-9;
    const d = Math.round((reading - whole - (half ? 0.5 : 0)) * 100);
    const sleeve = whole + (half ? 0.5 : 0);
    return {
      prompt: t(
        "A micrometer screw gauge measures the diameter of a wire. The figure shows its sleeve and thimble. What is the reading, in millimetres?",
        "用螺旋测微器测量金属丝的直径，图中画出了它的固定刻度和可动刻度。读数是多少毫米？",
      ),
      answer: reading,
      unit: "mm",
      tolerance: "0.0002",
      mistakes: half
        ? [
            miss(
              reading - 0.5,
              "The half-millimetre line below the index line is showing: add 0.5 mm.",
              "基准线下方的半毫米刻度线已经露出，要加 0.5 mm。",
            ),
          ]
        : [
            miss(
              reading + 0.5,
              "No half-millimetre line is showing beyond the last whole millimetre: do not add 0.5 mm.",
              "最后一条整毫米线之后还没有露出半毫米刻度线，不能加 0.5 mm。",
            ),
          ],
      reason: t(
        `The sleeve shows $${whole}\\ \\mathrm{mm}$${half ? ` and the half-millimetre line after it, so $${sh(sleeve, 3)}\\ \\mathrm{mm}$` : ", with no half-millimetre line after it"}. Division ${d} of the thimble is on the index line, exactly, so the estimated digit is 0:
$$${sh(sleeve, 3)} + ${d} \\times 0.01 = ${reading.toFixed(3)}\\ \\mathrm{mm}.$$`,
        `固定刻度露出 $${whole}\\ \\mathrm{mm}$${half ? `，其后的半毫米刻度线也已露出，即 $${sh(sleeve, 3)}\\ \\mathrm{mm}$` : "，其后的半毫米刻度线尚未露出"}。可动刻度第 ${d} 格正好与基准线对齐，估读位为 0：
$$${sh(sleeve, 3)} + ${d} \\times 0.01 = ${reading.toFixed(3)}\\ \\mathrm{mm}.$$`,
      ),
      check: t(
        `The reading has three decimal places in millimetres, as a micrometer's must. ✓`,
        `以毫米为单位，读数有三位小数，符合螺旋测微器的读数要求。✓`,
      ),
      figure: {
        svg: micrometerScales(reading),
        alt: t(
          `The sleeve of a micrometer with millimetre lines above the index line and half-millimetre lines below it, the thimble's edge just past ${sh(sleeve, 3)} mm, and the thimble's divisions around ${d} on the index line.`,
          `螺旋测微器的固定刻度：基准线上方为毫米刻度，下方为半毫米刻度，可动刻度边缘在 ${sh(sleeve, 3)} mm 稍右，可动刻度在基准线附近约为第 ${d} 格。`,
        ),
      },
    };
  },
);

/** tools are the instruments that measure lengths, each with what tells it apart. */
type Tool = "rule" | "calliper" | "micrometer";

/** toolCats name the instruments for measuring a length, each with what tells it apart. */
const toolCats: Record<Tool, Category> = {
  rule: {
    name: t("A metre rule or tape measure (1 mm)", "米尺或卷尺（1 mm）"),
    not: t("A rule reads only to the millimetre, but it measures long lengths.", "刻度尺只能读到毫米，但能测较长的长度。"),
  },
  calliper: {
    name: t("A vernier calliper (0.02–0.1 mm)", "游标卡尺（0.02～0.1 mm）"),
    not: t(
      "A calliper measures outside and inside diameters and depths up to some tens of centimetres, to 0.1 mm or better.",
      "游标卡尺可测外径、内径和深度，量程几十厘米以内，精度 0.1 mm 或更高。",
    ),
  },
  micrometer: {
    name: t("A micrometer screw gauge (0.01 mm)", "螺旋测微器（0.01 mm）"),
    not: t(
      "A micrometer measures only small outside sizes, up to a few centimetres, to 0.01 mm.",
      "螺旋测微器只能测几厘米以内的外部尺寸，精度 0.01 mm。",
    ),
  },
};

/** toolCases are lengths to measure, each with the instrument that suits it. */
const toolCases: readonly Case<Tool>[] = [
  {
    q: t(
      "Which instrument suits measuring the diameter of a metal wire about 0.5 mm thick, for its resistivity?",
      "测量金属丝的电阻率时，要测直径约 0.5 mm 的金属丝的直径，应选用哪种仪器？",
    ),
    k: "micrometer",
    reason: t(
      "A diameter of half a millimetre needs hundredths of a millimetre to be measured well: **a micrometer**.",
      "半毫米的直径要读到百分之一毫米才测得准：**螺旋测微器**。",
    ),
  },
  {
    q: t("Which instrument suits measuring the inside diameter of a test tube?", "测量试管的内径，应选用哪种仪器？"),
    k: "calliper",
    reason: t(
      "An inside diameter needs the calliper's inside jaws: **a vernier calliper**.",
      "测内径要用游标卡尺的内测量爪：**游标卡尺**。",
    ),
  },
  {
    q: t("Which instrument suits measuring the length of a classroom?", "测量教室的长度，应选用哪种仪器？"),
    k: "rule",
    reason: t(
      "Several metres, where a millimetre is more than precise enough: **a tape measure**.",
      "长达数米，读到毫米已足够：**卷尺**。",
    ),
  },
  {
    q: t("Which instrument suits measuring the depth of a small hole drilled in a block?", "测量木块上一个小孔的深度，应选用哪种仪器？"),
    k: "calliper",
    reason: t("A depth needs the calliper's depth rod: **a vernier calliper**.", "测深度要用游标卡尺的深度尺：**游标卡尺**。"),
  },
  {
    q: t(
      "Which instrument suits measuring the thickness of a sheet of thin glass about 1 mm thick, to a hundredth of a millimetre?",
      "要把约 1 mm 厚的薄玻璃片的厚度测到百分之一毫米，应选用哪种仪器？",
    ),
    k: "micrometer",
    reason: t(
      "A small outside size to $0.01\\ \\mathrm{mm}$: **a micrometer**.",
      "要测到 $0.01\\ \\mathrm{mm}$ 的小外部尺寸：**螺旋测微器**。",
    ),
  },
  {
    q: t(
      "Which instrument suits measuring the length of a pendulum's string, about one metre long?",
      "测量约 1 m 长的单摆摆线长度，应选用哪种仪器？",
    ),
    k: "rule",
    reason: t("About a metre: **a metre rule**, read to the millimetre.", "长约一米：**米尺**，读到毫米。"),
  },
  {
    q: t(
      "Which instrument suits measuring the diameter of a pendulum bob about 2 cm across, to a tenth of a millimetre or better?",
      "要把直径约 2 cm 的摆球直径测到 0.1 mm 或更精确，应选用哪种仪器？",
    ),
    k: "calliper",
    reason: t(
      "A sphere of a couple of centimetres between the outside jaws: **a vernier calliper**.",
      "两厘米左右的球放在外测量爪之间：**游标卡尺**。",
    ),
  },
  {
    q: t(
      "Which instrument suits measuring the thickness of a single hair, about 0.07 mm?",
      "测量一根头发的粗细（约 0.07 mm），应选用哪种仪器？",
    ),
    k: "micrometer",
    reason: t(
      "Hundredths of a millimetre are the whole size here: **a micrometer**.",
      "这个尺寸本身只有几个百分之一毫米：**螺旋测微器**。",
    ),
  },
  {
    q: t(
      "Which instrument suits measuring the height a ball bounces to after a fall of about 1.5 m?",
      "球从约 1.5 m 高处落下后，测量它反弹的高度，应选用哪种仪器？",
    ),
    k: "rule",
    reason: t("A height of over a metre read by eye: **a metre rule**.", "一米多的高度用眼睛读数：**米尺**。"),
  },
  {
    q: t(
      "Which instrument suits measuring the inside diameter of a metal pipe about 3 cm across?",
      "测量内径约 3 cm 的金属管的内径，应选用哪种仪器？",
    ),
    k: "calliper",
    reason: t(
      "An inside diameter of a few centimetres: the inside jaws of **a vernier calliper**.",
      "几厘米的内径：用**游标卡尺**的内测量爪。",
    ),
  },
  {
    q: t(
      "Which instrument suits measuring the diameter of a thin enamelled wire for a coil, to the hundredth of a millimetre?",
      "绕线圈用的细漆包线，要把直径测到百分之一毫米，应选用哪种仪器？",
    ),
    k: "micrometer",
    reason: t("A thin wire to $0.01\\ \\mathrm{mm}$: **a micrometer**.", "细导线测到 $0.01\\ \\mathrm{mm}$：**螺旋测微器**。"),
  },
  {
    q: t(
      "Which instrument suits measuring the length of the track a trolley runs along, about 1.2 m?",
      "测量小车运动的轨道长度（约 1.2 m），应选用哪种仪器？",
    ),
    k: "rule",
    reason: t("Over a metre: **a metre rule or tape**, read to the millimetre.", "一米多长：**米尺或卷尺**，读到毫米。"),
  },
];

const chooseToolKP: KnowledgePointDef = {
  id: "choosing-an-instrument-for-a-length",
  title: t("Choosing an instrument for a length", "测量长度的仪器选用"),
  explanation: t(
    `Choose the instrument by the **size** of the length, the **precision** needed and **where** it must be measured:

| instrument | precision | reaches |
| :--- | :--- | :--- |
| metre rule, tape | $1\\ \\mathrm{mm}$ (estimate $0.1\\ \\mathrm{mm}$) | metres |
| vernier calliper | $0.1$, $0.05$ or $0.02\\ \\mathrm{mm}$ | outside and **inside** diameters, **depths**, up to tens of centimetres |
| micrometer | $0.01\\ \\mathrm{mm}$ (estimate $0.001\\ \\mathrm{mm}$) | small **outside** sizes, up to a few centimetres |

A thin wire's diameter for a resistivity experiment needs a micrometer; a pendulum's string a metre rule and its bob a calliper.

> **Watch out.** A micrometer cannot reach inside a tube or down a hole; only the calliper's inside jaws and depth rod can.`,
    `根据长度的**大小**、所需的**精度**和**测量部位**选择仪器：

| 仪器 | 精度 | 适用范围 |
| :--- | :--- | :--- |
| 米尺、卷尺 | $1\\ \\mathrm{mm}$（估读到 $0.1\\ \\mathrm{mm}$） | 几米 |
| 游标卡尺 | $0.1$、$0.05$ 或 $0.02\\ \\mathrm{mm}$ | 外径、**内径**、**深度**，几十厘米以内 |
| 螺旋测微器 | $0.01\\ \\mathrm{mm}$（估读到 $0.001\\ \\mathrm{mm}$） | 几厘米以内的**外部**尺寸 |

测电阻率时金属丝的直径要用螺旋测微器；单摆的摆线用米尺，摆球用游标卡尺。

> **注意。** 螺旋测微器伸不进管内或孔里；只有游标卡尺的内测量爪和深度尺可以。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      toolCats,
      toolCases,
      t(
        "Match the size and precision: metres to the millimetre with a rule, centimetres inside or out to 0.1 mm or better with a calliper, small outside sizes to 0.01 mm with a micrometer. ✓",
        "按大小和精度匹配：几米、读到毫米用刻度尺；几厘米的内外尺寸、精度 0.1 mm 或更高用游标卡尺；小的外部尺寸、精度 0.01 mm 用螺旋测微器。✓",
      ),
    ),
};

export const vernierCallipersAndMicrometers: TopicDef = {
  id: "vernier-callipers-and-micrometers",
  title: t("Vernier Callipers and Micrometers", "游标卡尺和螺旋测微器"),
  summary: t(
    "Read a vernier calliper and a micrometer screw gauge, and choose the instrument that suits a length.",
    "读游标卡尺和螺旋测微器，并按长度选择合适的测量仪器。",
  ),
  strand: "methods",
  prerequisites: ["measurement-and-uncertainty"],
  encompasses: [],
  intro: t(
    "A ruler reads to the millimetre. To do better, a vernier calliper compares two scales whose divisions differ slightly, and a micrometer turns a fine screw: they read lengths to hundredths of a millimetre, as experiments on resistivity and pendulums need.",
    "刻度尺只能读到毫米。要更精确，游标卡尺比较两把分度略有差别的尺，螺旋测微器则利用精密螺纹：它们能把长度读到百分之一毫米，测电阻率、做单摆实验都离不开它们。",
  ),
  knowledgePoints: [vernierKP, micrometerKP, chooseToolKP],
};

// Electromagnetic waves and the spectrum

/** made are the fields a changing field makes around it. */
type Made = "none" | "steady" | "oscillating";

/** madeCats name what a field makes around it, each with what tells it apart. */
const madeCats: Record<Made, Category> = {
  none: {
    name: t("No field at all", "不产生场"),
    not: t("Only a field that changes in time makes another field.", "只有随时间变化的场才产生另一种场。"),
  },
  steady: {
    name: t("A steady field", "稳定的场"),
    not: t(
      "A field changing at a steady rate makes a steady field; one that oscillates makes an oscillating field.",
      "均匀变化的场产生稳定的场；振荡的场才产生振荡的场。",
    ),
  },
  oscillating: {
    name: t("An oscillating field of the same frequency", "同频率振荡的场"),
    not: t(
      "Only a field that oscillates makes an oscillating field; a steady rate of change makes a steady one.",
      "只有振荡的场才产生振荡的场；均匀变化只产生稳定的场。",
    ),
  },
};

/** madeCases are changing fields, each with what it makes around it. */
const madeCases: readonly Case<Made>[] = [
  {
    q: t("What magnetic field does an electric field that grows at a steady rate make around it?", "均匀增大的电场在周围产生怎样的磁场？"),
    k: "steady",
    reason: t(
      "The rate of change is constant, so the magnetic field it makes is constant: **a steady field**.",
      "变化率恒定，产生的磁场也恒定：**稳定的场**。",
    ),
  },
  {
    q: t(
      "What magnetic field does the steady electric field between the plates of a charged capacitor, cut off from its battery, make?",
      "充电后与电源断开的电容器两板间的稳定电场，在周围产生怎样的磁场？",
    ),
    k: "none",
    reason: t("The field does not change, so it makes **no field at all**.", "电场不随时间变化，**不产生磁场**。"),
  },
  {
    q: t(
      "What magnetic field does an electric field oscillating at 100 MHz make around it?",
      "以 100 MHz 振荡的电场在周围产生怎样的磁场？",
    ),
    k: "oscillating",
    reason: t(
      "Its rate of change itself oscillates at 100 MHz: **an oscillating field of the same frequency**.",
      "它的变化率本身也以 100 MHz 振荡：**同频率振荡的磁场**。",
    ),
  },
  {
    q: t(
      "What electric field does a magnetic field that grows at a steady rate inside a solenoid make around it?",
      "螺线管内均匀增大的磁场在周围产生怎样的电场？",
    ),
    k: "steady",
    reason: t(
      "A steady rate of change makes **a steady electric field**, the one that drives induced currents.",
      "均匀变化产生**稳定的电场**，正是它推动感应电流。",
    ),
  },
  {
    q: t(
      "What electric field does the magnetic field of a bar magnet lying still on a table make?",
      "静止在桌上的条形磁铁的磁场，在周围产生怎样的电场？",
    ),
    k: "none",
    reason: t("The field is constant in time, so it makes **no field at all**.", "磁场不随时间变化，**不产生电场**。"),
  },
  {
    q: t(
      "A capacitor is charged by a constant current, so the field between its plates grows at a steady rate. What magnetic field appears between the plates?",
      "用恒定电流给电容器充电，两板间的电场均匀增大。两板之间出现怎样的磁场？",
    ),
    k: "steady",
    reason: t(
      "A steady rate of change of the electric field: **a steady magnetic field**, just as if the current flowed on through the gap.",
      "电场均匀变化：产生**稳定的磁场**，就像电流穿过了极板间的空隙一样。",
    ),
  },
  {
    q: t(
      "What electric field does the magnetic field round a wire carrying a steady direct current make?",
      "通有恒定直流的导线周围的磁场，在周围产生怎样的电场？",
    ),
    k: "none",
    reason: t(
      "A steady current makes a steady magnetic field, which makes **no field at all**.",
      "恒定电流产生稳定磁场，稳定磁场**不产生电场**。",
    ),
  },
  {
    q: t(
      "What electric field does the magnetic field in a transformer core, alternating at 50 Hz, make around it?",
      "变压器铁芯中以 50 Hz 交变的磁场，在周围产生怎样的电场？",
    ),
    k: "oscillating",
    reason: t(
      "An alternating field makes **an oscillating field of the same frequency**, which drives the current in the secondary coil.",
      "交变磁场产生**同频率振荡的电场**，它推动副线圈中的电流。",
    ),
  },
  {
    q: t("What magnetic field does the electric field of a single charge at rest make?", "单个静止电荷的电场，在周围产生怎样的磁场？"),
    k: "none",
    reason: t("A charge at rest has a field constant in time: **no field at all**.", "静止电荷的电场不随时间变化：**不产生磁场**。"),
  },
  {
    q: t(
      "What magnetic field does the electric field between the plates of a capacitor in an oscillating LC circuit make?",
      "LC 振荡电路中电容器两板间的电场，在周围产生怎样的磁场？",
    ),
    k: "oscillating",
    reason: t(
      "The charge, and so the field, oscillates: it makes **an oscillating field of the same frequency**.",
      "电荷和电场都在振荡：产生**同频率振荡的磁场**。",
    ),
  },
  {
    q: t(
      "What electric field does a magnetic field that falls at a steady rate after a switch is opened make, while it falls?",
      "断开开关后，磁场在下降过程中均匀减小。下降期间它在周围产生怎样的电场？",
    ),
    k: "steady",
    reason: t(
      "Falling at a steady rate is a constant rate of change: **a steady field**, pointing the other way round from that of a rising field.",
      "均匀减小也是恒定的变化率：产生**稳定的电场**，方向与磁场增大时相反。",
    ),
  },
  {
    q: t(
      "What magnetic field does the oscillating electric field of a radio wave make as the wave passes?",
      "无线电波经过时，其中振荡的电场产生怎样的磁场？",
    ),
    k: "oscillating",
    reason: t(
      "Each oscillating field makes the other: **an oscillating field of the same frequency**, which is how the wave carries itself on.",
      "振荡的电场和磁场互相产生：**同频率振荡的磁场**，电磁波就是这样传播下去的。",
    ),
  },
];

const maxwellKP: KnowledgePointDef = {
  id: "fields-made-by-changing-fields",
  title: t("Fields made by changing fields", "变化的场产生场"),
  explanation: t(
    `Maxwell joined electricity and magnetism with two ideas:

- a **changing magnetic field** makes an **electric field** around it, even with no wire there;
- a **changing electric field** makes a **magnetic field** around it, just as a current does.

What matters is how the field changes:

| the field | it makes |
| :--- | :--- |
| constant | nothing |
| changing at a steady rate | a steady field |
| oscillating | an oscillating field of the same frequency |

An oscillating electric field makes an oscillating magnetic field, which makes an oscillating electric field further out, and so on: the pair travels away as an **electromagnetic wave**, at $c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$ in a vacuum. Hertz made and detected such waves in 1888, confirming the theory.

> **Watch out.** A field that is merely **large** makes nothing; only a field that **changes** makes another.`,
    `麦克斯韦用两个观点把电和磁统一起来：

- **变化的磁场**在周围产生**电场**，即使那里没有导线；
- **变化的电场**在周围产生**磁场**，就像电流一样。

关键在于场怎样变化：

| 场 | 产生 |
| :--- | :--- |
| 恒定 | 不产生场 |
| 均匀变化 | 稳定的场 |
| 振荡 | 同频率振荡的场 |

振荡的电场产生振荡的磁场，振荡的磁场又在更远处产生振荡的电场……这样交替产生、由近及远地传播，就是**电磁波**，在真空中的速度 $c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$。1888 年赫兹用实验产生并检测到了电磁波，证实了这一理论。

> **注意。** 场再**强**也不产生场；只有**变化**的场才产生另一种场。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      madeCats,
      madeCases,
      t(
        "Ask only how the field changes in time: not at all, at a steady rate, or back and forth. ✓",
        "只看场怎样随时间变化：不变、均匀变化，还是来回振荡。✓",
      ),
    ),
};

/** Wave is one electromagnetic wave: what it is, its frequency in Hz, and whether the wavelength or the frequency is asked, in a given unit. */
interface Wave {
  readonly what: Text;
  readonly f: number;
  readonly ask: "λ" | "f";
  readonly unit: string;
  /** scale is the size of the asked unit in metres or hertz. */
  readonly scale: number;
}

/** waves are electromagnetic waves across the spectrum, each with what is asked about it. */
const waves: readonly Wave[] = [
  { what: t("X-rays of wavelength 0.10 nm", "波长 0.10 nm 的 X 射线"), f: 3e18, ask: "f", unit: "Hz", scale: 1 },
  { what: t("A mobile phone signal of 900 MHz", "900 MHz 的手机信号"), f: 9e8, ask: "λ", unit: "cm", scale: 0.01 },
  { what: t("A Wi-Fi signal of 5.0 GHz", "5.0 GHz 的 Wi-Fi 信号"), f: 5e9, ask: "λ", unit: "cm", scale: 0.01 },
  { what: t("Gamma rays of wavelength 3.0 pm", "波长 3.0 pm 的 γ 射线"), f: 1e20, ask: "f", unit: "Hz", scale: 1 },
  { what: t("Ultraviolet light of wavelength 300 nm", "波长 300 nm 的紫外线"), f: 1e15, ask: "f", unit: "Hz", scale: 1 },
  {
    what: t("Infrared from the human body, of wavelength 10 µm", "人体发出的波长 10 µm 的红外线"),
    f: 3e13,
    ask: "f",
    unit: "Hz",
    scale: 1,
  },
  { what: t("A radar wave of 10 GHz", "10 GHz 的雷达波"), f: 1e10, ask: "λ", unit: "cm", scale: 0.01 },
  { what: t("A medium-wave AM station on 1.0 MHz", "1.0 MHz 的中波调幅电台"), f: 1e6, ask: "λ", unit: "m", scale: 1 },
  { what: t("Orange light of wavelength 600 nm", "波长 600 nm 的橙光"), f: 5e14, ask: "f", unit: "Hz", scale: 1 },
  { what: t("A BeiDou navigation signal of 1.2 GHz", "1.2 GHz 的北斗导航信号"), f: 1.2e9, ask: "λ", unit: "cm", scale: 0.01 },
  { what: t("The microwaves of an oven, 2.45 GHz", "微波炉的 2.45 GHz 微波"), f: 2.45e9, ask: "λ", unit: "cm", scale: 0.01 },
  { what: t("A long-wave radio station on 200 kHz", "200 kHz 的长波电台"), f: 2e5, ask: "λ", unit: "m", scale: 1 },
];

const spectrumSpeedKP = quantityKP(
  "wavelength-and-frequency-across-the-spectrum",
  t("Wavelength and frequency across the spectrum", "电磁波谱中的波长与频率"),
  t(
    `Every electromagnetic wave travels at the same speed in a vacuum, so its wavelength and frequency are tied together:

$$c = \\lambda f, \\qquad c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}.$$

The spectrum spans more than twenty powers of ten, so keep the prefixes straight:

| prefix | factor | prefix | factor |
| :--- | :--- | :--- | :--- |
| kHz | $10^{3}$ | µm | $10^{-6}$ |
| MHz | $10^{6}$ | nm | $10^{-9}$ |
| GHz | $10^{9}$ | pm | $10^{-12}$ |

> **Watch out.** Divide $c$ by the one you know: $\\lambda = \\frac{c}{f}$ and $f = \\frac{c}{\\lambda}$, never $\\frac{f}{c}$.`,
    `所有电磁波在真空中的速度都相同，所以波长和频率互相决定：

$$c = \\lambda f, \\qquad c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}.$$

电磁波谱跨越二十多个数量级，要分清词头：

| 词头 | 倍数 | 词头 | 倍数 |
| :--- | :--- | :--- | :--- |
| kHz | $10^{3}$ | µm | $10^{-6}$ |
| MHz | $10^{6}$ | nm | $10^{-9}$ |
| GHz | $10^{9}$ | pm | $10^{-12}$ |

> **注意。** 用 $c$ 除以已知量：$\\lambda = \\frac{c}{f}$，$f = \\frac{c}{\\lambda}$，不能用 $\\frac{f}{c}$。`,
  ),
  waves,
  (w) => {
    const lambda = C_LIGHT / w.f;
    const value = (w.ask === "λ" ? lambda : w.f) / w.scale;
    const name = w.ask === "λ" ? t("wavelength", "波长") : t("frequency", "频率");
    return {
      prompt: t(`${w.what.en}: what is its ${name.en}?`, `${w.what["zh-CN"]}：它的${name["zh-CN"]}是多少？`),
      answer: value,
      unit: w.unit,
      mistakes: [
        miss(value * 1000, "Check the prefix: the answer is out by a factor of a thousand.", "检查词头：结果差了一千倍。"),
        miss(value / 1000, "Check the prefix: the answer is out by a factor of a thousand.", "检查词头：结果差了一千倍。"),
      ],
      reason:
        w.ask === "λ"
          ? t(
              `$$\\lambda = \\frac{c}{f} = \\frac{3.0 \\times 10^{8}}{${sh(w.f)}} = ${qv(lambda, "m")} = ${qv(value, w.unit)}.$$`,
              `$$\\lambda = \\frac{c}{f} = \\frac{3.0 \\times 10^{8}}{${sh(w.f)}} = ${qv(lambda, "m")} = ${qv(value, w.unit)}.$$`,
            )
          : t(
              `$$f = \\frac{c}{\\lambda} = \\frac{3.0 \\times 10^{8}}{${sh(lambda)}} = ${qv(w.f, "Hz")}.$$`,
              `$$f = \\frac{c}{\\lambda} = \\frac{3.0 \\times 10^{8}}{${sh(lambda)}} = ${qv(w.f, "Hz")}.$$`,
            ),
      check: t(
        `$${sh(lambda)}\\ \\mathrm{m} \\times ${sh(w.f)}\\ \\mathrm{Hz} = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$. ✓`,
        `$${sh(lambda)}\\ \\mathrm{m} \\times ${sh(w.f)}\\ \\mathrm{Hz} = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$。✓`,
      ),
    };
  },
);

/** bands are the regions of the electromagnetic spectrum, in order of rising frequency. */
type Band = "radio" | "micro" | "infrared" | "visible" | "ultraviolet" | "xray" | "gamma";

/** bandCats name the regions of the spectrum, each with what tells it apart. */
const bandCats: Record<Band, Category> = {
  radio: {
    name: t("Radio waves", "无线电波"),
    not: t("Radio waves are the longest, from metres to kilometres, used for broadcasting.", "无线电波最长，从几米到几千米，用于广播。"),
  },
  micro: {
    name: t("Microwaves", "微波"),
    not: t(
      "Microwaves run from about a millimetre to a metre: radar, phones, satellites and ovens.",
      "微波波长约 1 mm 到 1 m：雷达、手机、卫星通信和微波炉。",
    ),
  },
  infrared: {
    name: t("Infrared", "红外线"),
    not: t(
      "Infrared lies just beyond red light; every warm body gives it out, and it heats what absorbs it.",
      "红外线在红光之外，一切温暖物体都辐射它，被吸收时使物体变热。",
    ),
  },
  visible: {
    name: t("Visible light", "可见光"),
    not: t("Visible light is the narrow band from about 400 to 760 nm that the eye sees.", "可见光是眼睛能看到的约 400～760 nm 的窄波段。"),
  },
  ultraviolet: {
    name: t("Ultraviolet", "紫外线"),
    not: t(
      "Ultraviolet lies just beyond violet; it makes things fluoresce and kills germs.",
      "紫外线在紫光之外，能使荧光物质发光、能杀菌。",
    ),
  },
  xray: {
    name: t("X-rays", "X 射线"),
    not: t(
      "X-rays come from fast electrons striking a target; they pass through flesh but not bone.",
      "X 射线由高速电子撞击靶产生，能穿透肌肉而难以穿透骨骼。",
    ),
  },
  gamma: {
    name: t("Gamma rays", "γ 射线"),
    not: t("Gamma rays come from atomic nuclei and are the most penetrating of all.", "γ 射线来自原子核，穿透本领最强。"),
  },
};

/** bandCases are uses and properties of electromagnetic waves, each with its region of the spectrum. */
const bandCases: readonly Case<Band>[] = [
  {
    q: t("A hospital looks for a broken bone without cutting. Which waves does it use?", "医院不开刀检查骨折，利用哪种电磁波？"),
    k: "xray",
    reason: t(
      "They pass through flesh but are stopped by bone, leaving its shadow: **X-rays**.",
      "它们能穿透肌肉而被骨骼挡住，留下骨骼的影像：**X 射线**。",
    ),
  },
  {
    q: t(
      "A thermal camera finds people in the dark by the waves their bodies give out. Which waves?",
      "热像仪在黑暗中靠人体发出的电磁波找到人。是哪种电磁波？",
    ),
    k: "infrared",
    reason: t("Every warm body radiates **infrared**, more strongly the warmer it is.", "一切温暖物体都辐射**红外线**，温度越高辐射越强。"),
  },
  {
    q: t(
      "Banknotes are checked under a lamp that makes hidden marks glow. Which waves does the lamp give out?",
      "验钞机的灯能使钞票上隐藏的标记发光。灯发出的是哪种电磁波？",
    ),
    k: "ultraviolet",
    reason: t("Making substances fluoresce is the mark of **ultraviolet**.", "能使荧光物质发光是**紫外线**的特征。"),
  },
  {
    q: t("Which waves heat food in a kitchen oven that leaves the plate cool?", "厨房中加热食物而盘子却不怎么热的炉子，利用哪种电磁波？"),
    k: "micro",
    reason: t("The water in the food absorbs **microwaves** of about 12 cm.", "食物中的水吸收波长约 12 cm 的**微波**。"),
  },
  {
    q: t(
      "Doctors kill a deep tumour with rays from a cobalt-60 source. Which rays?",
      "医生用钴 60 放射源发出的射线杀死深部肿瘤。是哪种射线？",
    ),
    k: "gamma",
    reason: t("They come from the nucleus and penetrate deep into the body: **gamma rays**.", "它们来自原子核，能深入人体：**γ 射线**。"),
  },
  {
    q: t("Which waves carry a medium-wave broadcast on 600 kHz?", "600 kHz 的中波广播用哪种电磁波传送？"),
    k: "radio",
    reason: t("A wavelength of $500\\ \\mathrm{m}$: **radio waves**.", "波长 $500\\ \\mathrm{m}$：**无线电波**。"),
  },
  {
    q: t("An electromagnetic wave has a wavelength of 500 nm. Which region is it in?", "某电磁波的波长为 500 nm。它属于哪个波段？"),
    k: "visible",
    reason: t("Between 400 and 760 nm: **visible light**, green.", "在 400～760 nm 之间：**可见光**（绿光）。"),
  },
  {
    q: t(
      "A TV remote control sends its signal by waves just beyond the red end of the visible spectrum. Which waves?",
      "电视遥控器用紧挨可见光红端之外的电磁波发送信号。是哪种电磁波？",
    ),
    k: "infrared",
    reason: t("Just beyond red is **infrared**.", "红光之外是**红外线**。"),
  },
  {
    q: t(
      "Crystallographers find the spacing of atoms by diffracting waves of about 0.1 nm off a crystal. Which waves?",
      "晶体学家用波长约 0.1 nm 的电磁波在晶体上衍射来测量原子间距。是哪种电磁波？",
    ),
    k: "xray",
    reason: t("A wavelength the size of an atom: **X-rays**.", "波长与原子大小相当：**X 射线**。"),
  },
  {
    q: t(
      "Air-traffic radar tracks planes with pulses of 3 cm wavelength. Which waves?",
      "空管雷达用波长 3 cm 的脉冲跟踪飞机。是哪种电磁波？",
    ),
    k: "micro",
    reason: t("Centimetre waves travel in straight lines and reflect well: **microwaves**.", "厘米波沿直线传播，反射性能好：**微波**。"),
  },
  {
    q: t(
      "Sunlight on the skin makes vitamin D, but too much burns it. Which part of sunlight does both?",
      "阳光照射皮肤能促进合成维生素 D，过量又会晒伤。阳光中起这两种作用的是哪部分？",
    ),
    k: "ultraviolet",
    reason: t("Its photons carry more energy than visible light's: **ultraviolet**.", "它的光子能量比可见光大：**紫外线**。"),
  },
  {
    q: t(
      "Plants use this part of sunlight for photosynthesis, and our eyes see it. Which?",
      "植物利用阳光中的这一部分进行光合作用，我们的眼睛也能看到它。是哪部分？",
    ),
    k: "visible",
    reason: t("What the eye sees is **visible light**.", "眼睛能看到的是**可见光**。"),
  },
];

const bandsKP: KnowledgePointDef = {
  id: "regions-of-the-spectrum-and-their-uses",
  title: t("The regions of the spectrum and their uses", "电磁波谱各波段及其应用"),
  explanation: t(
    `In order of rising frequency (falling wavelength), the **electromagnetic spectrum** runs:

| region | typical wavelength | made by | used for |
| :--- | :--- | :--- | :--- |
| radio waves | m to km | oscillating circuits | broadcasting |
| microwaves | 1 mm to 1 m | oscillating circuits | radar, phones, satellites, ovens |
| infrared | 760 nm to 1 mm | every warm body | thermal imaging, remote controls, heating |
| visible light | 400 to 760 nm | hot bodies, atoms | sight, photosynthesis |
| ultraviolet | 10 to 400 nm | very hot bodies, atoms | fluorescence, killing germs |
| X-rays | 0.01 to 10 nm | fast electrons hitting a target | medical images, crystal structures |
| gamma rays | below 0.01 nm | atomic nuclei | radiotherapy, sterilizing |

From radio to gamma the photon energy $hf$ grows, and with it the power to ionize and to penetrate.

> **Watch out.** All of them are the same kind of wave, travelling at the same speed $c$ in a vacuum; only the wavelength differs.`,
    `按频率由低到高（波长由长到短）的顺序，**电磁波谱**依次为：

| 波段 | 典型波长 | 产生 | 应用 |
| :--- | :--- | :--- | :--- |
| 无线电波 | 米到千米 | 振荡电路 | 广播 |
| 微波 | 1 mm～1 m | 振荡电路 | 雷达、手机、卫星通信、微波炉 |
| 红外线 | 760 nm～1 mm | 一切温暖物体 | 热成像、遥控、加热 |
| 可见光 | 400～760 nm | 炽热物体、原子 | 视觉、光合作用 |
| 紫外线 | 10～400 nm | 高温物体、原子 | 荧光、杀菌 |
| X 射线 | 0.01～10 nm | 高速电子撞击靶 | 医学透视、晶体结构分析 |
| γ 射线 | 0.01 nm 以下 | 原子核 | 放射治疗、灭菌 |

从无线电波到 γ 射线，光子能量 $hf$ 越来越大，电离本领和穿透本领也随之增强。

> **注意。** 它们都是同一种波，在真空中的速度都是 $c$，区别只在波长。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      bandCats,
      bandCases,
      t(
        "Place the wave by its wavelength or by how it is made and used, then read its region off the spectrum. ✓",
        "根据波长或产生方式、应用确定位置，再在电磁波谱上读出所属波段。✓",
      ),
    ),
};

export const electromagneticWavesAndTheSpectrum: TopicDef = {
  id: "electromagnetic-waves-and-the-spectrum",
  title: t("Electromagnetic Waves and the Spectrum", "电磁波与电磁波谱"),
  summary: t(
    "Tell which fields changing fields make, use c = λf across the spectrum, and name the regions of the spectrum by their wavelengths and uses.",
    "判断变化的场产生怎样的场，在整个电磁波谱中运用 c = λf，并按波长和应用说出各波段。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["electromagnetic-waves-middle", "magnetic-fields-and-field-lines"],
  encompasses: [],
  intro: t(
    "Maxwell saw that a changing magnetic field makes an electric field and a changing electric field makes a magnetic one. Together they travel as electromagnetic waves, from radio waves kilometres long to gamma rays smaller than an atom, all at the speed of light.",
    "麦克斯韦认识到：变化的磁场产生电场，变化的电场产生磁场。二者相伴传播，就是电磁波——从长达几千米的无线电波，到比原子还小的 γ 射线，都以光速传播。",
  ),
  knowledgePoints: [maxwellKP, spectrumSpeedKP, bandsKP],
};

// Sending and receiving radio waves

/** radioSteps are the steps of sending and receiving a radio signal. */
type RadioStep = "am" | "fm" | "tuning" | "demodulation";

/** radioCats name the steps of radio, each with what tells it apart. */
const radioCats: Record<RadioStep, Category> = {
  am: {
    name: t("Amplitude modulation", "调幅"),
    not: t(
      "Amplitude modulation makes the carrier's amplitude follow the signal, its frequency fixed.",
      "调幅使载波的振幅随信号变化，频率不变。",
    ),
  },
  fm: {
    name: t("Frequency modulation", "调频"),
    not: t(
      "Frequency modulation makes the carrier's frequency follow the signal, its amplitude fixed.",
      "调频使载波的频率随信号变化，振幅不变。",
    ),
  },
  tuning: {
    name: t("Tuning", "调谐"),
    not: t(
      "Tuning sets the receiver's natural frequency equal to one station's, so that only it resonates.",
      "调谐是使接收电路的固有频率与某电台频率相同，只让它发生电谐振。",
    ),
  },
  demodulation: {
    name: t("Demodulation", "解调"),
    not: t(
      "Demodulation takes the sound signal back out of the received high-frequency current.",
      "解调是从接收到的高频电流中取出声音信号。",
    ),
  },
};

/** radioCases are steps of sending and receiving radio, each with its name. */
const radioCases: readonly Case<RadioStep>[] = [
  {
    q: t(
      "A transmitter makes the height of its 600 kHz carrier wave rise and fall with the sound of a voice. What is this called?",
      "发射机使 600 kHz 载波的振幅随语音的声音起伏。这叫什么？",
    ),
    k: "am",
    reason: t("The amplitude follows the signal: **amplitude modulation**.", "振幅随信号变化：**调幅**。"),
  },
  {
    q: t(
      "A station's carrier near 98 MHz keeps a fixed amplitude, but its frequency swings slightly with the music. What is this called?",
      "某电台约 98 MHz 的载波振幅不变，频率随音乐略有变化。这叫什么？",
    ),
    k: "fm",
    reason: t("The frequency follows the signal: **frequency modulation**.", "频率随信号变化：**调频**。"),
  },
  {
    q: t(
      "Turning a radio's dial changes the capacitor in its LC circuit until one station is loud. What is this called?",
      "转动收音机的旋钮，改变 LC 电路中的电容，直到某个电台声音最响。这叫什么？",
    ),
    k: "tuning",
    reason: t("Matching the circuit's natural frequency to the station's: **tuning**.", "使电路的固有频率与电台频率相同：**调谐**。"),
  },
  {
    q: t(
      "In a receiver, a diode and capacitor recover the audio signal from the high-frequency current. What is this step called?",
      "接收机中，用二极管和电容器从高频电流中取出音频信号。这一步叫什么？",
    ),
    k: "demodulation",
    reason: t("Taking the signal back off the carrier: **demodulation**.", "把信号从载波上取下来：**解调**。"),
  },
  {
    q: t(
      "Which step makes one station resonate in the receiving circuit while all the others barely register?",
      "哪一步使接收电路中只有一个电台发生强烈的电谐振，其他电台几乎没有反应？",
    ),
    k: "tuning",
    reason: t("Electrical resonance with the chosen frequency: **tuning**.", "与所选频率发生电谐振：**调谐**。"),
  },
  {
    q: t(
      "Which kind of modulation lets the signal survive crackles from lightning, which mostly change a wave's amplitude?",
      "雷电干扰主要改变电波的振幅。哪种调制方式能较好地抵抗这种干扰？",
    ),
    k: "fm",
    reason: t(
      "If the signal sits in the frequency, changes of amplitude do not spoil it: **frequency modulation**.",
      "信号存在于频率中，振幅的变化不影响它：**调频**。",
    ),
  },
  {
    q: t("Which step is the reverse of modulation?", "哪一步是调制的逆过程？"),
    k: "demodulation",
    reason: t("Recovering the signal undoes modulation: **demodulation**.", "取回信号与调制相反：**解调**。"),
  },
  {
    q: t(
      "On a graph, the carrier's waves keep the same spacing but their envelope traces out the sound wave. Which modulation is it?",
      "图像上载波的疏密不变，但包络线描出了声音的波形。这是哪种调制？",
    ),
    k: "am",
    reason: t(
      "A fixed frequency with an envelope that follows the signal: **amplitude modulation**.",
      "频率不变，包络线随信号变化：**调幅**。",
    ),
  },
  {
    q: t(
      "On a graph, the carrier keeps a fixed height but its waves crowd together and spread apart with the sound. Which modulation is it?",
      "图像上载波的高度不变，但波随声音时密时疏。这是哪种调制？",
    ),
    k: "fm",
    reason: t("A fixed amplitude with a changing frequency: **frequency modulation**.", "振幅不变、频率变化：**调频**。"),
  },
  {
    q: t(
      "An earpiece would not respond to the 600 kHz current in a receiver until which step is done?",
      "接收机中的 600 kHz 电流不能直接让耳机发声，要先经过哪一步？",
    ),
    k: "demodulation",
    reason: t("The earpiece needs the audio-frequency signal taken out: **demodulation**.", "耳机需要取出的音频信号：**解调**。"),
  },
  {
    q: t(
      "Which step sets the receiver's frequency $\\frac{1}{2\\pi\\sqrt{LC}}$ equal to the station's?",
      "哪一步使接收电路的频率 $\\frac{1}{2\\pi\\sqrt{LC}}$ 等于电台频率？",
    ),
    k: "tuning",
    reason: t("Setting $L$ or $C$ for resonance: **tuning**.", "调节 $L$ 或 $C$ 使之谐振：**调谐**。"),
  },
  {
    q: t(
      "Medium-wave broadcasts, whose loudness of signal is carried by the height of the wave, use which modulation?",
      "中波广播用波的振幅携带信号的强弱，采用哪种调制？",
    ),
    k: "am",
    reason: t("The signal rides on the height of the wave: **amplitude modulation**.", "信号加在振幅上：**调幅**。"),
  },
];

const radioStepsKP: KnowledgePointDef = {
  id: "modulation-tuning-and-demodulation",
  title: t("Modulation, tuning and demodulation", "调制、调谐与解调"),
  explanation: t(
    `A sound signal has too low a frequency to radiate well, so radio puts it onto a **carrier** of high frequency.

**Sending.** An oscillating circuit makes the carrier, and an **open** circuit (an aerial) radiates it; the higher the frequency, the better it radiates. **Modulation** loads the signal onto the carrier:

| modulation | what follows the signal | kept fixed |
| :--- | :--- | :--- |
| amplitude (AM) | the amplitude | the frequency |
| frequency (FM) | the frequency | the amplitude |

**Receiving.** Every station's waves make tiny currents in the aerial. **Tuning** sets the natural frequency of the receiver's LC circuit equal to one station's, so that only that station sets up a large current: **electrical resonance**. **Demodulation** (detection) then takes the sound signal back out of the high-frequency current.

> **Watch out.** Tuning picks the station; demodulation recovers the sound. A receiver needs both, in that order.`,
    `声音信号频率太低，不能有效地向外辐射，所以要把它加到高频的**载波**上。

**发射。** 振荡电路产生载波，**开放**电路（天线）把它辐射出去；频率越高，辐射本领越强。**调制**把信号加到载波上：

| 调制方式 | 随信号变化的量 | 不变的量 |
| :--- | :--- | :--- |
| 调幅（AM） | 振幅 | 频率 |
| 调频（FM） | 频率 | 振幅 |

**接收。** 各个电台的电波都在天线中激起微弱的电流。**调谐**使接收电路 LC 的固有频率与某一电台的频率相同，只有这个电台激起强电流，这就是**电谐振**。**解调**（检波）再从高频电流中取出声音信号。

> **注意。** 调谐选出电台，解调还原声音。接收机两者都需要，而且先调谐后解调。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      radioCats,
      radioCases,
      t(
        "On the way out the signal is loaded onto a carrier by AM or FM; on the way in the receiver tunes to one station, then demodulates. ✓",
        "发射时用调幅或调频把信号加到载波上；接收时先调谐选台，再解调。✓",
      ),
    ),
};

/** tuneCases are a receiver's inductance in µH and a station's frequency in kHz. */
const tuneCases = [
  [200, 600],
  [300, 1000],
  [250, 800],
  [100, 1500],
  [400, 540],
  [150, 1200],
  [500, 700],
  [120, 1600],
  [350, 900],
  [220, 1100],
  [180, 1400],
  [450, 650],
] as const;

const tuningCapacitorKP = quantityKP(
  "capacitance-to-tune-a-station",
  t("The capacitance to tune in a station", "调谐到某电台所需的电容"),
  t(
    `A receiver picks up the station whose frequency equals the natural frequency of its LC circuit:

$$f = \\frac{1}{2\\pi\\sqrt{LC}} \\quad\\Longrightarrow\\quad C = \\frac{1}{4\\pi^{2}f^{2}L}.$$

Turning the dial changes $C$ (the plates of a variable capacitor overlap more or less). A **higher** station needs a **smaller** capacitance: $C$ goes as $\\frac{1}{f^{2}}$, so doubling the frequency needs a quarter of the capacitance.

> **Watch out.** Square both $2\\pi$ and $f$ when solving for $C$, and put $L$ in henries and $f$ in hertz.`,
    `接收机接收到的是频率与其 LC 电路固有频率相等的电台：

$$f = \\frac{1}{2\\pi\\sqrt{LC}} \\quad\\Longrightarrow\\quad C = \\frac{1}{4\\pi^{2}f^{2}L}.$$

转动旋钮改变 $C$（可变电容器动片与定片的正对面积改变）。频率**越高**的电台需要的电容**越小**：$C$ 与 $\\frac{1}{f^{2}}$ 成正比，频率加倍，电容变为四分之一。

> **注意。** 解出 $C$ 时 $2\\pi$ 和 $f$ 都要平方；$L$ 用亨，$f$ 用赫。`,
  ),
  tuneCases,
  ([L, f]) => {
    const Lh = L * 1e-6;
    const fh = f * 1e3;
    const C = 1 / (4 * Math.PI ** 2 * fh * fh * Lh);
    const pF = C * 1e12;
    return {
      prompt: t(
        `The tuning circuit of a radio has a coil of $${qv(L, "µH")}$. What capacitance tunes it to a station broadcasting on $${qv(f, "kHz")}$?`,
        `收音机调谐电路中线圈的自感为 $${qv(L, "µH")}$。要接收频率为 $${qv(f, "kHz")}$ 的电台，电容应调到多大？`,
      ),
      answer: pF,
      unit: "pF",
      mistakes: [
        miss(1e12 / (2 * Math.PI * fh * fh * Lh), "Square 2π as well as f: C = 1/(4π²f²L).", "2π 也要平方：C = 1/(4π²f²L)。"),
        miss(1e12 / (fh * fh * Lh), "The 2π stays: f = 1/(2π√(LC)).", "不能丢掉 2π：f = 1/(2π√(LC))。"),
      ],
      reason: t(
        `$$C = \\frac{1}{4\\pi^{2}f^{2}L} = \\frac{1}{4\\pi^{2} \\times (${sh(fh)})^{2} \\times ${sh(Lh)}} = ${qv(C, "F")} = ${qv(pF, "pF")}.$$`,
        `$$C = \\frac{1}{4\\pi^{2}f^{2}L} = \\frac{1}{4\\pi^{2} \\times (${sh(fh)})^{2} \\times ${sh(Lh)}} = ${qv(C, "F")} = ${qv(pF, "pF")}.$$`,
      ),
      check: t(
        `Then $\\frac{1}{2\\pi\\sqrt{LC}} = \\frac{1}{2\\pi\\sqrt{${sh(Lh)} \\times ${sh(C)}}} = ${qv(fh, "Hz")}$, the station's frequency. ✓`,
        `代回：$\\frac{1}{2\\pi\\sqrt{LC}} = \\frac{1}{2\\pi\\sqrt{${sh(Lh)} \\times ${sh(C)}}} = ${qv(fh, "Hz")}$，正是电台频率。✓`,
      ),
    };
  },
);

/** rangeCases are a coil's inductance in µH, a variable capacitor's least and greatest capacitance in pF, and which end of the band is asked. */
const rangeCases = [
  [300, 30, 300, "long"],
  [300, 30, 300, "short"],
  [200, 20, 360, "long"],
  [250, 40, 400, "short"],
  [100, 15, 270, "long"],
  [400, 25, 250, "short"],
  [160, 36, 324, "long"],
  [500, 20, 200, "short"],
  [220, 30, 480, "long"],
  [350, 45, 405, "short"],
  [120, 50, 450, "long"],
  [280, 18, 288, "short"],
] as const;

const tuningRangeKP = quantityKP(
  "wavelengths-a-receiver-can-tune",
  t("The wavelengths a receiver can tune", "接收机能调谐的波长范围"),
  t(
    `A wave of frequency $f$ has wavelength $\\lambda = \\frac{c}{f}$, so the wavelength an LC circuit tunes to is

$$\\lambda = \\frac{c}{f} = 2\\pi c\\sqrt{LC}.$$

As a variable capacitor turns from its least capacitance to its greatest, the receiver sweeps a band of wavelengths:

- the **least** $C$ gives the **shortest** wavelength (highest frequency);
- the **greatest** $C$ gives the **longest** wavelength (lowest frequency).

The ends of the band are in the ratio $\\frac{\\lambda_{\\max}}{\\lambda_{\\min}} = \\sqrt{\\frac{C_{\\max}}{C_{\\min}}}$.

> **Watch out.** Wavelength grows with $C$, but only as its square root: nine times the capacitance gives three times the wavelength.`,
    `频率为 $f$ 的电磁波波长 $\\lambda = \\frac{c}{f}$，所以 LC 电路调谐到的波长为

$$\\lambda = \\frac{c}{f} = 2\\pi c\\sqrt{LC}.$$

可变电容器从最小电容转到最大电容，接收机扫过一段波长：

- 电容**最小**时，波长**最短**（频率最高）；
- 电容**最大**时，波长**最长**（频率最低）。

两端波长之比 $\\frac{\\lambda_{\\max}}{\\lambda_{\\min}} = \\sqrt{\\frac{C_{\\max}}{C_{\\min}}}$。

> **注意。** 波长随 $C$ 增大，但只与它的平方根成正比：电容变为 9 倍，波长变为 3 倍。`,
  ),
  rangeCases,
  ([L, cMin, cMax, end]) => {
    const Lh = L * 1e-6;
    const C = (end === "long" ? cMax : cMin) * 1e-12;
    const other = (end === "long" ? cMin : cMax) * 1e-12;
    const lambda = 2 * Math.PI * C_LIGHT * Math.sqrt(Lh * C);
    const word = end === "long" ? t("longest", "最长") : t("shortest", "最短");
    return {
      prompt: t(
        `A receiver's tuning circuit has a coil of $${qv(L, "µH")}$ and a variable capacitor that runs from $${qv(cMin, "pF")}$ to $${qv(cMax, "pF")}$. What is the ${word.en} wavelength it can receive?`,
        `接收机调谐电路的线圈自感为 $${qv(L, "µH")}$，可变电容器的电容在 $${qv(cMin, "pF")}$ 到 $${qv(cMax, "pF")}$ 之间。它能接收的${word["zh-CN"]}波长是多少？`,
      ),
      answer: lambda,
      unit: "m",
      mistakes: [
        miss(
          2 * Math.PI * C_LIGHT * Math.sqrt(Lh * other),
          `The ${word.en} wavelength comes with the ${end === "long" ? "greatest" : "least"} capacitance.`,
          `${word["zh-CN"]}波长对应${end === "long" ? "最大" : "最小"}电容。`,
        ),
        miss(C_LIGHT * Math.sqrt(Lh * C), "Keep the 2π: λ = 2πc√(LC).", "不能丢掉 2π：λ = 2πc√(LC)。"),
      ],
      reason: t(
        `The ${word.en} wavelength comes with the ${end === "long" ? "greatest" : "least"} capacitance, $${qv(C * 1e12, "pF")}$:
$$\\lambda = 2\\pi c\\sqrt{LC} = 2\\pi \\times 3.0 \\times 10^{8} \\times \\sqrt{${sh(Lh)} \\times ${sh(C)}} = ${qv(lambda, "m")}.$$`,
        `${word["zh-CN"]}波长对应${end === "long" ? "最大" : "最小"}电容 $${qv(C * 1e12, "pF")}$：
$$\\lambda = 2\\pi c\\sqrt{LC} = 2\\pi \\times 3.0 \\times 10^{8} \\times \\sqrt{${sh(Lh)} \\times ${sh(C)}} = ${qv(lambda, "m")}.$$`,
      ),
      check: t(
        `The other end of the band differs by $\\sqrt{\\frac{${cMax}}{${cMin}}} = ${sh(Math.sqrt(cMax / cMin))}$ times, as the square root of the capacitances' ratio says. ✓`,
        `波段另一端与它相差 $\\sqrt{\\frac{${cMax}}{${cMin}}} = ${sh(Math.sqrt(cMax / cMin))}$ 倍，正是电容之比的平方根。✓`,
      ),
    };
  },
);

export const sendingAndReceivingRadioWaves: TopicDef = {
  id: "sending-and-receiving-radio-waves",
  title: t("Sending and Receiving Radio Waves", "电磁波的发射与接收"),
  summary: t(
    "Tell modulation, tuning and demodulation apart, find the capacitance that tunes a station, and the band of wavelengths a receiver covers.",
    "区分调制、调谐与解调，求调谐到某电台所需的电容，以及接收机能覆盖的波长范围。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["lc-oscillation-and-electromagnetic-waves"],
  encompasses: [],
  intro: t(
    "A radio station loads its sound onto a high-frequency carrier, by changing either the carrier's amplitude or its frequency. A receiver tunes its LC circuit to resonate with one station among thousands, then takes the sound back off the carrier.",
    "广播电台把声音加到高频载波上，改变的是载波的振幅或频率。收音机调节自己的 LC 电路，使它与成千上万个电台中的一个发生电谐振，再从载波上取出声音。",
  ),
  knowledgePoints: [radioStepsKP, tuningCapacitorKP, tuningRangeKP],
};

// The energy of circular orbits

/** M_EARTH and R_EARTH are the Earth's mass in kg and radius in m. */
const M_EARTH = 5.97e24;
const R_EARTH = 6.37e6;

/** orbitCases are a satellite's mass in kg, its height above the Earth in km, and which energy is asked: kinetic, potential or total. */
const orbitCases = [
  [1000, 400, "E"],
  [500, 1000, "K"],
  [2000, 300, "U"],
  [800, 20000, "E"],
  [1500, 600, "K"],
  [3000, 35800, "U"],
  [1200, 800, "E"],
  [600, 2000, "U"],
  [2500, 500, "K"],
  [900, 36000, "E"],
  [4000, 350, "U"],
  [700, 1200, "K"],
] as const;

const orbitEnergyKP = quantityKP(
  "energy-of-a-circular-orbit",
  t("The energy of a circular orbit", "圆轨道的能量"),
  t(
    `Far from the Earth, gravity is not uniform, so $mgh$ no longer works. Taking the potential energy as zero at infinite distance, a mass $m$ at distance $r$ from the centre of a planet of mass $M$ has

$$U = -\\frac{GMm}{r}.$$

It is negative because work must be done to pull the mass away to infinity. On a circular orbit gravity supplies the centripetal force, $\\frac{GMm}{r^{2}} = \\frac{mv^{2}}{r}$, so

$$K = \\frac{1}{2}mv^{2} = \\frac{GMm}{2r}, \\qquad E = K + U = -\\frac{GMm}{2r}.$$

The kinetic energy is half the size of the potential energy, and the total is negative: the satellite is **bound**. A higher orbit has less kinetic energy but more (less negative) total energy.

> **Watch out.** $r$ is measured from the **centre** of the planet: add the planet's radius to the height above its surface.`,
    `远离地面时，重力不再均匀，$mgh$ 不再适用。取无穷远处为势能零点，质量为 $m$ 的物体在质量为 $M$ 的星球中心距离 $r$ 处的引力势能为

$$U = -\\frac{GMm}{r}.$$

它是负的，因为把物体移到无穷远处需要克服引力做功。圆轨道上万有引力提供向心力，$\\frac{GMm}{r^{2}} = \\frac{mv^{2}}{r}$，所以

$$K = \\frac{1}{2}mv^{2} = \\frac{GMm}{2r}, \\qquad E = K + U = -\\frac{GMm}{2r}.$$

动能是势能大小的一半，总能量为负：卫星被**束缚**着。轨道越高，动能越小，但总能量越大（越接近零）。

> **注意。** $r$ 从星球**中心**算起：离地面的高度要加上星球半径。`,
  ),
  orbitCases,
  ([m, hKm, ask]) => {
    const r = R_EARTH + hKm * 1e3;
    const K = (G * M_EARTH * m) / (2 * r);
    const value = ask === "K" ? K : ask === "U" ? -2 * K : -K;
    const gj = value / 1e9;
    const name =
      ask === "K"
        ? t("kinetic energy", "动能")
        : ask === "U"
          ? t("gravitational potential energy", "引力势能")
          : t("total mechanical energy", "机械能");
    const hOnly =
      ask === "K"
        ? (G * M_EARTH * m) / (2 * hKm * 1e3)
        : ask === "U"
          ? (-G * M_EARTH * m) / (hKm * 1e3)
          : (-G * M_EARTH * m) / (2 * hKm * 1e3);
    return {
      prompt: t(
        `A satellite of mass $${qv(m, "kg")}$ moves on a circular orbit $${qv(hKm, "km")}$ above the Earth's surface. Taking the potential energy as zero far away, what is its ${name.en}? ($G = 6.67 \\times 10^{-11}\\ \\mathrm{N \\cdot m^{2}/kg^{2}}$, $M_{\\text{E}} = 5.97 \\times 10^{24}\\ \\mathrm{kg}$, $R_{\\text{E}} = 6370\\ \\mathrm{km}$.)`,
        `质量为 $${qv(m, "kg")}$ 的卫星在离地面 $${qv(hKm, "km")}$ 的圆轨道上运行。取无穷远处为势能零点，它的${name["zh-CN"]}是多少？（$G = 6.67 \\times 10^{-11}\\ \\mathrm{N \\cdot m^{2}/kg^{2}}$，$M_{\\text{地}} = 5.97 \\times 10^{24}\\ \\mathrm{kg}$，$R_{\\text{地}} = 6370\\ \\mathrm{km}$。）`,
      ),
      answer: gj,
      unit: "GJ",
      mistakes: [
        miss(
          -gj,
          "Check the sign: the potential and total energies of a bound orbit are negative, the kinetic energy positive.",
          "注意正负：束缚轨道的势能和机械能为负，动能为正。",
        ),
        miss(
          ask === "E" ? -2 * gj : -gj / 2,
          ask === "E" ? "This is the potential energy; the total adds the kinetic energy, GMm/2r." : "This is the total energy, −GMm/2r.",
          ask === "E" ? "这是势能；机械能还要加上动能 GMm/2r。" : "这是机械能 −GMm/2r。",
        ),
        miss(hOnly / 1e9, "Measure r from the Earth's centre: add the Earth's radius to the height.", "r 从地心算起：高度要加上地球半径。"),
      ],
      reason: t(
        `The radius of the orbit is $r = R_{\\text{E}} + h = ${qv(r, "m")}$. Then $\\frac{GMm}{r} = \\frac{6.67 \\times 10^{-11} \\times 5.97 \\times 10^{24} \\times ${sh(m)}}{${sh(r)}} = ${qv(2 * K, "J")}$, and
$$${ask === "K" ? "K = \\frac{GMm}{2r}" : ask === "U" ? "U = -\\frac{GMm}{r}" : "E = -\\frac{GMm}{2r}"} = ${qv(value, "J")} = ${qv(gj, "GJ")}.$$`,
        `轨道半径 $r = R_{\\text{地}} + h = ${qv(r, "m")}$。于是 $\\frac{GMm}{r} = \\frac{6.67 \\times 10^{-11} \\times 5.97 \\times 10^{24} \\times ${sh(m)}}{${sh(r)}} = ${qv(2 * K, "J")}$，
$$${ask === "K" ? "K = \\frac{GMm}{2r}" : ask === "U" ? "U = -\\frac{GMm}{r}" : "E = -\\frac{GMm}{2r}"} = ${qv(value, "J")} = ${qv(gj, "GJ")}.$$`,
      ),
      check: t(
        `Kinetic, potential and total energies stand as $1 : -2 : -1$: $${sh(K / 1e9)}$, $${sh((-2 * K) / 1e9)}$ and $${sh(-K / 1e9)}\\ \\mathrm{GJ}$. ✓`,
        `动能、势能、机械能之比为 $1 : -2 : -1$：$${sh(K / 1e9)}$、$${sh((-2 * K) / 1e9)}$、$${sh(-K / 1e9)}\\ \\mathrm{GJ}$。✓`,
      ),
    };
  },
);

/** raiseCases are a satellite's mass in kg and the heights of its lower and higher circular orbits in km. */
const raiseCases = [
  [1000, 300, 800],
  [500, 400, 2000],
  [2000, 200, 600],
  [800, 1000, 20000],
  [1500, 500, 1500],
  [300, 600, 35800],
  [1200, 350, 400],
  [2500, 250, 1000],
  [600, 2000, 10000],
  [900, 400, 36000],
  [4000, 300, 500],
  [700, 800, 5000],
] as const;

const raiseOrbitKP = quantityKP(
  "energy-to-raise-an-orbit",
  t("The energy to raise an orbit", "升高轨道所需的能量"),
  t(
    `To move a satellite from a circular orbit of radius $r_1$ to a higher one of radius $r_2$, its engines must supply the rise in total energy:

$$\\Delta E = E_2 - E_1 = \\frac{GMm}{2}\\left(\\frac{1}{r_1} - \\frac{1}{r_2}\\right).$$

Along the way the potential energy rises by twice this, $GMm\\left(\\frac{1}{r_1} - \\frac{1}{r_2}\\right)$, while the kinetic energy **falls** by $\\Delta E$: a higher orbit is slower. So the engines need only half the rise in potential energy.

> **Watch out.** $mg\\,\\Delta h$ is wrong over hundreds of kilometres, because $g$ falls with height; it overestimates the energy.`,
    `把卫星从半径为 $r_1$ 的圆轨道移到半径为 $r_2$ 的更高圆轨道，发动机要提供的是机械能的增量：

$$\\Delta E = E_2 - E_1 = \\frac{GMm}{2}\\left(\\frac{1}{r_1} - \\frac{1}{r_2}\\right).$$

这一过程中势能增加了它的两倍 $GMm\\left(\\frac{1}{r_1} - \\frac{1}{r_2}\\right)$，而动能**减少**了 $\\Delta E$：轨道越高，速度越小。所以发动机只需提供势能增量的一半。

> **注意。** 高度差达几百千米时，$g$ 随高度减小，$mg\\,\\Delta h$ 不再成立，它会高估所需能量。`,
  ),
  raiseCases,
  ([m, h1, h2]) => {
    const r1 = R_EARTH + h1 * 1e3;
    const r2 = R_EARTH + h2 * 1e3;
    const dE = ((G * M_EARTH * m) / 2) * (1 / r1 - 1 / r2);
    const mj = dE / 1e6;
    return {
      prompt: t(
        `A satellite of mass $${qv(m, "kg")}$ is moved from a circular orbit $${qv(h1, "km")}$ above the Earth to one $${qv(h2, "km")}$ above it. How much does its total mechanical energy rise? ($G = 6.67 \\times 10^{-11}\\ \\mathrm{N \\cdot m^{2}/kg^{2}}$, $M_{\\text{E}} = 5.97 \\times 10^{24}\\ \\mathrm{kg}$, $R_{\\text{E}} = 6370\\ \\mathrm{km}$.)`,
        `把质量为 $${qv(m, "kg")}$ 的卫星从离地面 $${qv(h1, "km")}$ 的圆轨道移到离地面 $${qv(h2, "km")}$ 的圆轨道。它的机械能增加多少？（$G = 6.67 \\times 10^{-11}\\ \\mathrm{N \\cdot m^{2}/kg^{2}}$，$M_{\\text{地}} = 5.97 \\times 10^{24}\\ \\mathrm{kg}$，$R_{\\text{地}} = 6370\\ \\mathrm{km}$。）`,
      ),
      answer: mj,
      unit: "MJ",
      mistakes: [
        miss(
          2 * mj,
          "This is the rise in potential energy; the kinetic energy falls by half of it.",
          "这是势能的增量；动能减少了它的一半。",
        ),
        miss(
          (m * 9.8 * (h2 - h1) * 1e3) / 1e6,
          "g is not constant over such heights: use −GMm/2r for each orbit.",
          "这么大的高度范围内 g 不是常量：每个轨道都要用 −GMm/2r。",
        ),
      ],
      reason: t(
        `The radii are $r_1 = ${qv(r1, "m")}$ and $r_2 = ${qv(r2, "m")}$. So
$$\\Delta E = \\frac{GMm}{2}\\left(\\frac{1}{r_1} - \\frac{1}{r_2}\\right) = \\frac{6.67 \\times 10^{-11} \\times 5.97 \\times 10^{24} \\times ${sh(m)}}{2}\\left(\\frac{1}{${sh(r1)}} - \\frac{1}{${sh(r2)}}\\right) = ${qv(mj, "MJ")}.$$`,
        `轨道半径 $r_1 = ${qv(r1, "m")}$，$r_2 = ${qv(r2, "m")}$。所以
$$\\Delta E = \\frac{GMm}{2}\\left(\\frac{1}{r_1} - \\frac{1}{r_2}\\right) = \\frac{6.67 \\times 10^{-11} \\times 5.97 \\times 10^{24} \\times ${sh(m)}}{2}\\left(\\frac{1}{${sh(r1)}} - \\frac{1}{${sh(r2)}}\\right) = ${qv(mj, "MJ")}.$$`,
      ),
      check: t(
        `It is less than $mg\\,\\Delta h = ${qv((m * 9.8 * (h2 - h1) * 1e3) / 1e6, "MJ")}$, since gravity weakens with height and the kinetic energy falls. ✓`,
        `它小于 $mg\\,\\Delta h = ${qv((m * 9.8 * (h2 - h1) * 1e3) / 1e6, "MJ")}$，因为引力随高度减弱，动能又减少了。✓`,
      ),
    };
  },
);

/** Body is a planet or moon to escape from: its names, mass in kg, radius in m, and the height in km of the orbit the escape starts from, 0 for the surface. */
interface Body {
  readonly en: string;
  readonly zh: string;
  readonly M: number;
  readonly R: number;
  readonly h: number;
}

/** bodies are places to escape from. */
const bodies: readonly Body[] = [
  { en: "the Earth", zh: "地球", M: 5.97e24, R: 6.37e6, h: 0 },
  { en: "the Moon", zh: "月球", M: 7.35e22, R: 1.74e6, h: 0 },
  { en: "Mars", zh: "火星", M: 6.42e23, R: 3.39e6, h: 0 },
  { en: "Jupiter", zh: "木星", M: 1.9e27, R: 6.99e7, h: 0 },
  { en: "an orbit 400 km above the Earth", zh: "离地面 400 km 的轨道", M: 5.97e24, R: 6.37e6, h: 400 },
  { en: "Mercury", zh: "水星", M: 3.3e23, R: 2.44e6, h: 0 },
  { en: "Venus", zh: "金星", M: 4.87e24, R: 6.05e6, h: 0 },
  { en: "the dwarf planet Ceres", zh: "矮行星谷神星", M: 9.4e20, R: 4.7e5, h: 0 },
  { en: "a geostationary orbit, 35 800 km above the Earth", zh: "离地面 35 800 km 的地球同步轨道", M: 5.97e24, R: 6.37e6, h: 35800 },
  { en: "Saturn", zh: "土星", M: 5.68e26, R: 5.82e7, h: 0 },
  { en: "an orbit 1000 km above Mars", zh: "离火星表面 1000 km 的轨道", M: 6.42e23, R: 3.39e6, h: 1000 },
  { en: "Neptune", zh: "海王星", M: 1.02e26, R: 2.46e7, h: 0 },
];

const escapeKP = quantityKP(
  "escape-speed-from-a-planet-or-orbit",
  t("Escape speed", "逃逸速度"),
  t(
    `A body launched fast enough never comes back: it reaches infinity, where $U = 0$, with its speed just falling to zero. So its total energy at launch must be at least zero:

$$\\frac{1}{2}mv^{2} - \\frac{GMm}{r} = 0 \\quad\\Longrightarrow\\quad v_{\\text{esc}} = \\sqrt{\\frac{2GM}{r}}.$$

From the Earth's surface this is $11.2\\ \\mathrm{km/s}$, the **second cosmic velocity**. It does not depend on the mass launched, nor (ignoring air) on the direction. From an orbit of radius $r$ the escape speed is $\\sqrt{2}$ times the orbital speed $\\sqrt{\\frac{GM}{r}}$ there.

> **Watch out.** Keep the 2 under the root: $\\sqrt{\\frac{GM}{r}}$ is the speed of a circular orbit, not of escape.`,
    `发射速度足够大的物体不再返回：它到达无穷远处（$U = 0$）时速度恰好减为零。所以它发射时的机械能至少为零：

$$\\frac{1}{2}mv^{2} - \\frac{GMm}{r} = 0 \\quad\\Longrightarrow\\quad v_{\\text{逃}} = \\sqrt{\\frac{2GM}{r}}.$$

从地面发射，这个速度是 $11.2\\ \\mathrm{km/s}$，即**第二宇宙速度**。它与发射物体的质量无关，（不计空气时）也与发射方向无关。从半径为 $r$ 的轨道出发，逃逸速度是该处环绕速度 $\\sqrt{\\frac{GM}{r}}$ 的 $\\sqrt{2}$ 倍。

> **注意。** 根号下的 2 不能丢：$\\sqrt{\\frac{GM}{r}}$ 是圆轨道的环绕速度，不是逃逸速度。`,
  ),
  bodies,
  (b) => {
    const r = b.R + b.h * 1e3;
    const v = Math.sqrt((2 * G * b.M) / r) / 1e3;
    const fromOrbit = b.h > 0;
    const mistakes = [
      miss(v / Math.SQRT2, "This is the speed of a circular orbit; escape needs √2 times it.", "这是环绕速度；逃逸速度是它的 √2 倍。"),
    ];
    if (fromOrbit)
      mistakes.push(
        miss(Math.sqrt((2 * G * b.M) / b.R) / 1e3, "Start from the orbit's radius, not the surface.", "要从轨道半径算起，不是从表面。"),
      );
    return {
      prompt: fromOrbit
        ? t(
            `What is the escape speed from ${b.en}? (The planet's mass is $${qv(b.M, "kg")}$ and radius $${qv(b.R / 1e3, "km")}$; $G = 6.67 \\times 10^{-11}\\ \\mathrm{N \\cdot m^{2}/kg^{2}}$.)`,
            `从${b.zh}出发的逃逸速度是多少？（该行星质量为 $${qv(b.M, "kg")}$，半径为 $${qv(b.R / 1e3, "km")}$；$G = 6.67 \\times 10^{-11}\\ \\mathrm{N \\cdot m^{2}/kg^{2}}$。）`,
          )
        : t(
            `What is the escape speed from the surface of ${b.en}, of mass $${qv(b.M, "kg")}$ and radius $${qv(b.R / 1e3, "km")}$? ($G = 6.67 \\times 10^{-11}\\ \\mathrm{N \\cdot m^{2}/kg^{2}}$.)`,
            `${b.zh}的质量为 $${qv(b.M, "kg")}$，半径为 $${qv(b.R / 1e3, "km")}$。从它表面出发的逃逸速度是多少？（$G = 6.67 \\times 10^{-11}\\ \\mathrm{N \\cdot m^{2}/kg^{2}}$。）`,
          ),
      answer: v,
      unit: "km/s",
      mistakes,
      reason: t(
        `${fromOrbit ? `The distance from the centre is $r = R + h = ${qv(r, "m")}$. ` : ""}$$v_{\\text{esc}} = \\sqrt{\\frac{2GM}{r}} = \\sqrt{\\frac{2 \\times 6.67 \\times 10^{-11} \\times ${sh(b.M)}}{${sh(r)}}} = ${qv(v * 1e3, "m/s")} = ${qv(v, "km/s")}.$$`,
        `${fromOrbit ? `到中心的距离 $r = R + h = ${qv(r, "m")}$。` : ""}$$v_{\\text{逃}} = \\sqrt{\\frac{2GM}{r}} = \\sqrt{\\frac{2 \\times 6.67 \\times 10^{-11} \\times ${sh(b.M)}}{${sh(r)}}} = ${qv(v * 1e3, "m/s")} = ${qv(v, "km/s")}.$$`,
      ),
      check: t(
        `It is $\\sqrt{2}$ times the circular-orbit speed there, $${qv(v / Math.SQRT2, "km/s")}$. ✓`,
        `它是该处环绕速度 $${qv(v / Math.SQRT2, "km/s")}$ 的 $\\sqrt{2}$ 倍。✓`,
      ),
    };
  },
);

export const energyOfCircularOrbits: TopicDef = {
  id: "energy-of-circular-orbits",
  title: t("The Energy of Orbits and Escape", "轨道的能量与逃逸速度"),
  summary: t(
    "Use U = −GMm/r to find the kinetic, potential and total energies of a circular orbit, the energy to raise an orbit, and the escape speed.",
    "用 U = −GMm/r 求圆轨道的动能、势能和机械能，升高轨道所需的能量，以及逃逸速度。",
  ),
  strand: "mechanics",
  prerequisites: ["satellite-orbits", "conservation-of-mechanical-energy"],
  encompasses: [],
  intro: t(
    "Far from the Earth, gravitational potential energy is −GMm/r, zero at infinity. With it the energy of every orbit follows: a satellite's total energy is negative and half its potential energy, raising an orbit costs less than lifting by mgh, and a body launched with zero total energy escapes for good.",
    "远离地面时，引力势能为 −GMm/r，无穷远处为零。由此可得各轨道的能量：卫星的机械能为负，是势能的一半；升高轨道所需能量小于 mgh 的估计；机械能为零的物体将一去不返。",
  ),
  knowledgePoints: [orbitEnergyKP, raiseOrbitKP, escapeKP],
};

// Detecting and using radiation

/** rays are the three kinds of nuclear radiation. */
type Ray = "alpha" | "beta" | "gamma";

/** rayCats name the three rays, each with what tells it apart. */
const rayCats: Record<Ray, Category> = {
  alpha: {
    name: t("α particles", "α 射线"),
    not: t(
      "α particles ionize most strongly but are stopped by a sheet of paper or a few centimetres of air.",
      "α 射线电离本领最强，但一张纸或几厘米空气就能挡住。",
    ),
  },
  beta: {
    name: t("β particles", "β 射线"),
    not: t("β particles pass through paper and are stopped by a few millimetres of aluminium.", "β 射线能穿透纸，几毫米铝板就能挡住。"),
  },
  gamma: {
    name: t("γ rays", "γ 射线"),
    not: t(
      "γ rays ionize least but pass through centimetres of lead or metres of concrete.",
      "γ 射线电离本领最弱，但能穿透几厘米铅板或几米混凝土。",
    ),
  },
};

/** rayCases are uses and observations of nuclear radiation, each with the ray it needs. */
const rayCases: readonly Case<Ray>[] = [
  {
    q: t(
      "A smoke detector keeps the air in a small chamber ionized, so that smoke can be noticed. Which radiation does its source give out?",
      "烟雾报警器使小室内的空气保持电离，以便发现烟雾。它的放射源发出哪种射线？",
    ),
    k: "alpha",
    reason: t(
      "Strong ionization over a short range, safely inside the chamber: **α particles**.",
      "射程短、电离强，安全地留在小室内：**α 射线**。",
    ),
  },
  {
    q: t(
      "A paper mill keeps the thickness of its paper steady by how much radiation gets through it. Which radiation suits paper?",
      "造纸厂根据穿透纸张的射线强弱来控制纸的厚度。哪种射线适合测纸？",
    ),
    k: "beta",
    reason: t(
      "α would be stopped altogether and γ would hardly notice the paper: **β particles**, partly absorbed.",
      "α 射线会被完全挡住，γ 射线几乎不受纸的影响：**β 射线**被部分吸收，最合适。",
    ),
  },
  {
    q: t(
      "Syringes are sterilized after being sealed in plastic packs. Which radiation does it?",
      "注射器密封在塑料包装中后再灭菌。用哪种射线？",
    ),
    k: "gamma",
    reason: t("It must pass through the packs and kill germs inside: **γ rays**.", "它要穿透包装杀死里面的细菌：**γ 射线**。"),
  },
  {
    q: t(
      "A leak in a pipe buried a metre underground is found by adding a radioactive tracer to the water and searching from above. Which radiation must the tracer give out?",
      "埋在地下 1 m 的水管漏水，在水中加入放射性示踪剂，在地面上寻找漏点。示踪剂必须发出哪种射线？",
    ),
    k: "gamma",
    reason: t("Only **γ rays** get through a metre of soil.", "只有 **γ 射线**能穿透 1 m 厚的土层。"),
  },
  {
    q: t(
      "A cloud chamber shows short, thick, straight tracks, all about the same length. Which particles made them?",
      "云室中出现短而粗、笔直、长度相近的径迹。它们是哪种粒子留下的？",
    ),
    k: "alpha",
    reason: t("Heavy, strongly ionizing particles of one energy: **α particles**.", "质量大、电离强、能量相同：**α 粒子**。"),
  },
  {
    q: t(
      "A cloud chamber shows thin, twisting tracks of many lengths. Which particles made them?",
      "云室中出现细而弯曲、长短不一的径迹。它们是哪种粒子留下的？",
    ),
    k: "beta",
    reason: t("Light electrons are knocked about easily and ionize weakly: **β particles**.", "电子质量小、易被撞偏、电离弱：**β 粒子**。"),
  },
  {
    q: t(
      "A factory controls the thickness of aluminium foil a fraction of a millimetre thick. Which radiation suits it?",
      "工厂控制零点几毫米厚的铝箔厚度。哪种射线合适？",
    ),
    k: "beta",
    reason: t(
      "Foil that thin absorbs part of a **β** beam, so the count tells its thickness.",
      "这么薄的铝箔能部分吸收 **β 射线**，计数率就反映厚度。",
    ),
  },
  {
    q: t(
      "A steelworks checks steel plate several centimetres thick for hidden cracks. Which radiation suits it?",
      "钢厂检查几厘米厚钢板内部的裂缝。哪种射线合适？",
    ),
    k: "gamma",
    reason: t("Only **γ rays** pass through centimetres of steel.", "只有 **γ 射线**能穿透几厘米厚的钢板。"),
  },
  {
    q: t(
      "A textile mill removes static charge from its cloth by ionizing the air next to it with a weak source a few centimetres away. Which radiation?",
      "纺织厂用几厘米外的弱放射源电离附近空气，消除布上的静电。是哪种射线？",
    ),
    k: "alpha",
    reason: t("The strongest ionizer, with a range of a few centimetres: **α particles**.", "电离本领最强，射程只有几厘米：**α 射线**。"),
  },
  {
    q: t(
      "Radiation from a source passes through a sheet of paper but is stopped by 3 mm of aluminium. Which is it?",
      "某放射源的射线能穿透一张纸，却被 3 mm 铝板挡住。是哪种射线？",
    ),
    k: "beta",
    reason: t("Through paper but not millimetres of aluminium: **β particles**.", "能穿透纸而不能穿透几毫米铝：**β 射线**。"),
  },
  {
    q: t("Radiation from a source is stopped completely by a sheet of paper. Which is it?", "某放射源的射线被一张纸完全挡住。是哪种射线？"),
    k: "alpha",
    reason: t("Stopped by paper: **α particles**.", "一张纸就能挡住：**α 射线**。"),
  },
  {
    q: t(
      "Doctors destroy a tumour deep in the brain with beams from many directions that meet at it. Which radiation?",
      "医生用来自多个方向、会聚于脑部深处肿瘤的射线束摧毁肿瘤。是哪种射线？",
    ),
    k: "gamma",
    reason: t("It must reach deep inside the head: **γ rays**, as in the gamma knife.", "射线必须深入头部：**γ 射线**，即“伽马刀”。"),
  },
];

const chooseRayKP: KnowledgePointDef = {
  id: "choosing-a-radiation-for-a-use",
  title: t("Choosing a radiation for a use", "按用途选择射线"),
  explanation: t(
    `The three rays differ in how strongly they **ionize** and how far they **penetrate**, and the two go opposite ways:

| ray | ionizes | stopped by | uses |
| :--- | :--- | :--- | :--- |
| α | most | paper, a few cm of air | smoke detectors, removing static |
| β | less | a few mm of aluminium | thickness of paper and foil |
| γ | least | cm of lead, m of concrete | sterilizing, finding flaws in steel, tracers underground, radiotherapy |

A **thickness gauge** needs radiation that the material absorbs **partly**, so that a change in thickness changes the count. In a **cloud chamber** α particles leave short, thick, straight tracks; β particles thin, twisting ones; γ rays hardly any.

**Protection.** Keep sources shielded, handle them with tongs, keep the time near them short and the distance large. A tracer for the body should give out γ rays (to be detected outside) and have a short half-life.

> **Watch out.** The strongest ionizer is the least penetrating: α is the most dangerous inside the body but the easiest to stop outside it.`,
    `三种射线的**电离本领**和**穿透本领**不同，而且二者此消彼长：

| 射线 | 电离本领 | 能挡住它的物质 | 应用 |
| :--- | :--- | :--- | :--- |
| α | 最强 | 一张纸、几厘米空气 | 烟雾报警器、消除静电 |
| β | 较弱 | 几毫米铝板 | 测纸和金属箔的厚度 |
| γ | 最弱 | 几厘米铅板、几米混凝土 | 灭菌、钢材探伤、地下示踪、放射治疗 |

**测厚仪**要用能被材料**部分**吸收的射线，厚度一变，计数率就变。在**云室**中，α 粒子的径迹短而粗、笔直；β 粒子的径迹细而弯曲；γ 射线几乎看不到径迹。

**防护。** 放射源要屏蔽，用镊子或钳子操作，接触时间要短、距离要远。用于人体的示踪剂应发出 γ 射线（便于在体外探测），半衰期要短。

> **注意。** 电离本领最强的穿透本领最弱：α 射线进入人体最危险，在体外却最容易挡住。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      rayCats,
      rayCases,
      t(
        "Match what must be passed through, or how strongly the air must be ionized, to the ray's range and ionizing power. ✓",
        "根据射线要穿透什么，或要使空气电离到什么程度，与射线的穿透本领和电离本领相匹配。✓",
      ),
    ),
};

/** decayCountCases are a first count rate in counts per minute, the background in counts per minute, a half-life in hours, and a later time in hours. */
const decayCountCases = [
  [820, 20, 2, 6],
  [430, 30, 3, 6],
  [1625, 25, 5, 20],
  [660, 20, 1, 3],
  [3220, 20, 8, 24],
  [515, 35, 6, 12],
  [1306, 26, 4, 16],
  [970, 10, 2, 4],
  [2440, 40, 12, 36],
  [1140, 20, 6, 30],
  [345, 25, 0.5, 1],
  [2580, 20, 3, 9],
] as const;

const countRateKP = quantityKP(
  "count-rates-with-background",
  t("Count rates with background radiation", "考虑本底辐射的计数率"),
  t(
    `A Geiger counter counts every ionizing particle that enters its tube, so it also counts the **background radiation** from rocks, the air and space, even with no source near. To follow a source:

1. measure the background alone, and subtract it from every reading: **corrected count rate = reading − background**;
2. only the corrected rate halves every half-life: after a time $t$, $C_{\\text{source}} = C_0\\left(\\frac{1}{2}\\right)^{t/T}$;
3. the counter then reads the source's rate **plus** the background again.

$$\\text{reading} = \\text{background} + (C_{\\text{first}} - \\text{background})\\left(\\tfrac{1}{2}\\right)^{t/T}.$$

> **Watch out.** The background does not decay with the source: never halve it.`,
    `盖革计数器记录进入计数管的每一个电离粒子，所以即使附近没有放射源，它也会记录来自岩石、空气和宇宙的**本底辐射**。研究某个放射源时：

1. 先单独测出本底，从每次读数中减去：**修正计数率 = 读数 − 本底**；
2. 只有修正后的计数率每经过一个半衰期减半：经过时间 $t$，$C_{\\text{源}} = C_0\\left(\\frac{1}{2}\\right)^{t/T}$；
3. 计数器的读数是放射源的计数率**再加上**本底。

$$\\text{读数} = \\text{本底} + (C_{\\text{初}} - \\text{本底})\\left(\\tfrac{1}{2}\\right)^{t/T}.$$

> **注意。** 本底不随放射源衰变：不能把它也减半。`,
  ),
  decayCountCases,
  ([first, bg, half, time]) => {
    const n = time / half;
    const source = (first - bg) * 0.5 ** n;
    const reading = bg + source;
    return {
      prompt: t(
        `With a radioactive source near it, a Geiger counter reads $${first}$ counts per minute; with the source taken away it reads a background of $${bg}$ counts per minute. The source's half-life is $${qv(half, "h")}$. What will the counter read with the source in place $${qv(time, "h")}$ later, in counts per minute?`,
        `放射源靠近时，盖革计数器的读数为每分钟 $${first}$ 次；移走放射源后，本底读数为每分钟 $${bg}$ 次。放射源的半衰期为 $${qv(half, "h")}$。$${qv(time, "h")}$ 后放射源放回原处，计数器的读数是每分钟多少次？`,
      ),
      answer: reading,
      unit: "",
      mistakes: [
        miss(first * 0.5 ** n, "The background does not decay: halve only the source's part.", "本底不衰变：只能把放射源的部分减半。"),
        miss(source, "The counter still counts the background: add it back.", "计数器仍会记录本底，要把它加回去。"),
      ],
      reason: t(
        `The source alone gave $${first} - ${bg} = ${first - bg}$ counts per minute. $${sh(time)}\\ \\mathrm{h}$ is $${sh(n)}$ half-lives, so it falls to $${first - bg} \\times \\left(\\frac{1}{2}\\right)^{${sh(n)}} = ${sh(source)}$. With the background the counter reads
$$${sh(source)} + ${bg} = ${sh(reading)}\\ \\text{counts per minute}.$$`,
        `放射源单独产生的计数率为 $${first} - ${bg} = ${first - bg}$ 次/分。$${sh(time)}\\ \\mathrm{h}$ 是 $${sh(n)}$ 个半衰期，它降为 $${first - bg} \\times \\left(\\frac{1}{2}\\right)^{${sh(n)}} = ${sh(source)}$。加上本底，计数器读数为
$$${sh(source)} + ${bg} = ${sh(reading)}\\ \\text{次/分}.$$`,
      ),
      check: t(
        `The reading stays above the background, $${bg}$, and falls towards it as the source decays. ✓`,
        `读数始终高于本底 $${bg}$，并随放射源衰变逐渐趋近本底。✓`,
      ),
    };
  },
);

/** distanceCases are a count rate in counts per minute at a first distance in cm, the background in counts per minute, and a second distance in cm. */
const distanceCases = [
  [920, 20, 10, 30],
  [1630, 30, 20, 40],
  [425, 25, 15, 30],
  [2525, 25, 10, 50],
  [740, 20, 30, 20],
  [1215, 15, 20, 60],
  [380, 20, 25, 50],
  [3240, 40, 10, 40],
  [530, 30, 40, 20],
  [1820, 20, 15, 45],
  [660, 30, 12, 36],
  [2180, 20, 30, 60],
] as const;

const distanceKP = quantityKP(
  "gamma-count-rate-and-distance",
  t("The count rate of γ rays and distance", "γ 射线计数率与距离的关系"),
  t(
    `γ rays spread out from a small source in all directions and are hardly absorbed by air, so their intensity falls as the **inverse square** of the distance, like light from a bulb:

$$\\frac{C_2}{C_1} = \\left(\\frac{d_1}{d_2}\\right)^{2},$$

where $C$ is the **corrected** count rate, background subtracted. Doubling the distance cuts the corrected rate to a quarter. This is why distance is one of the best protections: tongs a little longer reduce the dose a great deal.

> **Watch out.** Correct for background first, apply the inverse square to the source's part only, then add the background back if the counter's reading is asked.`,
    `小放射源发出的 γ 射线向四面八方传播，空气几乎不吸收它，所以强度与距离的**平方成反比**，就像灯泡发出的光：

$$\\frac{C_2}{C_1} = \\left(\\frac{d_1}{d_2}\\right)^{2},$$

其中 $C$ 是减去本底后的**修正**计数率。距离加倍，修正计数率变为四分之一。所以拉开距离是最好的防护之一：钳子稍长一点，受到的照射就少很多。

> **注意。** 先扣除本底，只对放射源的部分用平方反比，若问计数器的读数，最后再加上本底。`,
  ),
  distanceCases,
  ([c1, bg, d1, d2]) => {
    const source = (c1 - bg) * (d1 / d2) ** 2;
    const reading = bg + source;
    return {
      prompt: t(
        `A Geiger counter $${qv(d1, "cm")}$ from a small γ source reads $${c1}$ counts per minute; the background is $${bg}$ counts per minute. What will it read, in counts per minute, at $${qv(d2, "cm")}$ from the source? (Ignore absorption by the air.)`,
        `盖革计数器离小 γ 放射源 $${qv(d1, "cm")}$ 时，读数为每分钟 $${c1}$ 次；本底为每分钟 $${bg}$ 次。离放射源 $${qv(d2, "cm")}$ 时，读数是每分钟多少次？（不计空气吸收。）`,
      ),
      answer: reading,
      unit: "",
      mistakes: [
        miss(
          bg + (c1 - bg) * (d1 / d2),
          "Intensity falls as the inverse square of the distance, not the inverse.",
          "强度与距离的平方成反比，不是与距离成反比。",
        ),
        miss(
          c1 * (d1 / d2) ** 2,
          "Subtract the background before scaling: it does not depend on the distance from the source.",
          "先扣除本底再按比例换算：本底与离放射源的距离无关。",
        ),
      ],
      reason: t(
        `The source alone gives $${c1} - ${bg} = ${c1 - bg}$ counts per minute at $${d1}\\ \\mathrm{cm}$. At $${d2}\\ \\mathrm{cm}$ this becomes $${c1 - bg} \\times \\left(\\frac{${d1}}{${d2}}\\right)^{2} = ${sh(source)}$, and the counter reads
$$${sh(source)} + ${bg} = ${sh(reading)}\\ \\text{counts per minute}.$$`,
        `在 $${d1}\\ \\mathrm{cm}$ 处放射源单独产生 $${c1} - ${bg} = ${c1 - bg}$ 次/分。在 $${d2}\\ \\mathrm{cm}$ 处变为 $${c1 - bg} \\times \\left(\\frac{${d1}}{${d2}}\\right)^{2} = ${sh(source)}$，计数器读数为
$$${sh(source)} + ${bg} = ${sh(reading)}\\ \\text{次/分}.$$`,
      ),
      check: t(
        `The source's part changed by $\\left(\\frac{${d1}}{${d2}}\\right)^{2} = ${sh((d1 / d2) ** 2)}$, ${d2 > d1 ? "less" : "more"} than before as the counter moved ${d2 > d1 ? "away" : "closer"}. ✓`,
        `放射源部分变为原来的 $\\left(\\frac{${d1}}{${d2}}\\right)^{2} = ${sh((d1 / d2) ** 2)}$ 倍，计数器${d2 > d1 ? "远离" : "靠近"}后计数${d2 > d1 ? "减少" : "增加"}。✓`,
      ),
    };
  },
);

export const detectingAndUsingRadiation: TopicDef = {
  id: "detecting-and-using-radiation",
  title: t("Detecting and Using Radiation", "射线的探测与应用"),
  summary: t(
    "Choose α, β or γ radiation for a use, correct Geiger counts for background as a source decays, and scale γ count rates with distance.",
    "按用途选择 α、β、γ 射线，在放射源衰变时用本底修正盖革计数，并按距离换算 γ 射线的计数率。",
  ),
  strand: "modern",
  prerequisites: ["half-life"],
  encompasses: [],
  intro: t(
    "Nuclear radiation is invisible, so it is detected by what it ionizes: tracks in a cloud chamber, pulses in a Geiger counter. The same properties that let it be detected decide its uses, from smoke detectors to sterilizing and tracers, and how to protect against it.",
    "核辐射看不见，只能通过它的电离作用来探测：云室中的径迹、盖革计数器中的脉冲。使它能被探测的性质，也决定了它的用途——从烟雾报警器到灭菌和示踪——以及怎样防护。",
  ),
  knowledgePoints: [chooseRayKP, countRateKP, distanceKP],
};

// Charged particles in alternating electric fields

/** squareWave draws the voltage between the plates, +u for the first half of each period and −u for the second, over `periods` periods of `T` microseconds. */
const squareWave = (u: number, T: number, periods: number): Figure => {
  const points: Point[] = [];
  for (let k = 0; k < periods; k++) {
    points.push([k * T, u], [(k + 0.5) * T, u], [(k + 0.5) * T, -u], [(k + 1) * T, -u]);
  }
  const ts = step(periods * T);
  return {
    svg: graph(
      {
        xMax: ceilTo(periods * T * 1.05, ts),
        xStep: ts,
        yMin: -u * 1.5,
        yMax: u * 1.5,
        yStep: u / 2,
        yLabelEvery: 2,
        xName: "t/µs",
        yName: 'U<tspan font-size="9" dy="3">AB</tspan><tspan dy="-3">/V</tspan>',
      },
      [{ kind: "line", points, accent: true }],
    ),
    alt: t(
      `The voltage of plate A above plate B: +${u} V for the first half of each ${T} µs period and −${u} V for the second half, a square wave.`,
      `A 板相对 B 板的电压：每个周期 ${T} µs 的前半个周期为 +${u} V，后半个周期为 −${u} V，是方波。`,
    ),
  };
};

/** AlternatingCase is a charged particle between plates with a square-wave voltage: its charge-to-mass ratio in C/kg, the voltage in V, the gap in cm, the period in µs, and the number asked about. */
interface AlternatingCase {
  readonly qm: number;
  readonly u: number;
  readonly d: number;
  readonly T: number;
  /** n is a number of whole periods, or a time in periods. */
  readonly n: number;
}

/** acceleration is the size of the particle's acceleration between the plates, in m/s². */
const acceleration = (c: AlternatingCase): number => (c.qm * c.u) / (c.d / 100);

/** alternatingSetting describes the plates and the voltage of a case in both languages. */
const alternatingSetting = (c: AlternatingCase): Text =>
  t(
    `Two parallel plates A and B are $${qv(c.d, "cm")}$ apart. The voltage of A above B is $+${qv(c.u, "V")}$ for the first half of each period and $-${qv(c.u, "V")}$ for the second, with a period of $${qv(c.T, "µs")}$, as the figure shows. A positive particle with $\\frac{q}{m} = ${qv(c.qm, "C/kg")}$ starts from rest beside plate A`,
    `平行金属板 A、B 相距 $${qv(c.d, "cm")}$，A 板相对 B 板的电压在每个周期的前半个周期为 $+${qv(c.u, "V")}$，后半个周期为 $-${qv(c.u, "V")}$，周期为 $${qv(c.T, "µs")}$，如图所示。比荷 $\\frac{q}{m} = ${qv(c.qm, "C/kg")}$ 的带正电粒子从紧靠 A 板处由静止开始运动`,
  );

/** periodCases are cases asked about the distance covered in n whole periods, released at the start of a period. */
const periodCases: readonly AlternatingCase[] = [
  { qm: 1e8, u: 100, d: 5, T: 0.4, n: 3 },
  { qm: 2e8, u: 50, d: 8, T: 0.5, n: 2 },
  { qm: 5e7, u: 200, d: 6, T: 0.6, n: 4 },
  { qm: 1e8, u: 80, d: 10, T: 0.5, n: 5 },
  { qm: 4e7, u: 150, d: 4, T: 0.8, n: 2 },
  { qm: 1e8, u: 120, d: 12, T: 0.4, n: 6 },
  { qm: 3e8, u: 40, d: 9, T: 0.3, n: 3 },
  { qm: 2e7, u: 250, d: 5, T: 1, n: 3 },
  { qm: 1e8, u: 60, d: 6, T: 0.6, n: 2 },
  { qm: 5e7, u: 100, d: 8, T: 0.8, n: 4 },
  { qm: 2e8, u: 90, d: 15, T: 0.4, n: 5 },
  { qm: 1e8, u: 100, d: 7, T: 0.5, n: 3 },
];

const periodsKP = quantityKP(
  "distance-in-whole-periods-of-a-square-wave",
  t("The distance moved in whole periods of a square wave", "方波电压下整数个周期内的位移"),
  t(
    `Between plates whose voltage flips between $+U$ and $-U$ every half period, a charged particle has an acceleration of fixed size $a = \\frac{qU}{md}$ whose direction flips with the voltage. Released from rest at the **start** of a period:

- for the first half period it speeds up from $0$ to $v_{\\max} = a\\frac{T}{2}$;
- for the second half it slows down, by the same amount, back to rest.

It never turns back: it moves forward in steps, resting at the end of each period. Each period it covers two equal halves of $\\frac{1}{2}a\\left(\\frac{T}{2}\\right)^{2}$, so

$$s_{\\text{period}} = \\frac{aT^{2}}{4}, \\qquad s_n = n\\frac{aT^{2}}{4}.$$

Drawing the $v$–$t$ graph, a row of triangles, makes this plain: the distance is the area under it.

> **Watch out.** The particle does not accelerate for the whole period; nor does it come back. Each period adds two half-period pieces.`,
    `两板间电压每半个周期在 $+U$ 与 $-U$ 之间翻转，带电粒子加速度的大小 $a = \\frac{qU}{md}$ 不变，方向随电压翻转。在周期**开始**时由静止释放：

- 前半个周期，速度由 $0$ 增大到 $v_{\\max} = a\\frac{T}{2}$；
- 后半个周期减速，减少同样多，回到静止。

它从不回头：一步一步向前运动，每个周期末都静止一下。每个周期走两段相等的 $\\frac{1}{2}a\\left(\\frac{T}{2}\\right)^{2}$，所以

$$s_{\\text{周期}} = \\frac{aT^{2}}{4}, \\qquad s_n = n\\frac{aT^{2}}{4}.$$

画出 $v$–$t$ 图像（一串三角形）就一目了然：位移就是图线下的面积。

> **注意。** 粒子并不是整个周期都在加速，也不会返回。每个周期由两个半周期的位移组成。`,
  ),
  periodCases,
  (c) => {
    const a = acceleration(c);
    const T = c.T * 1e-6;
    const s = (c.n * a * T * T) / 4;
    return {
      prompt: t(
        `${alternatingSetting(c).en} at the start of a period. How far from plate A is it after ${c.n} whole periods? (Ignore gravity.)`,
        `${alternatingSetting(c)["zh-CN"]}，释放时刻为某周期开始时。经过 ${c.n} 个完整周期，它离 A 板多远？（不计重力。）`,
      ),
      answer: s * 100,
      unit: "cm",
      mistakes: [
        miss(
          c.n * 0.5 * a * T * T * 100,
          "The acceleration reverses every half period: the particle does not speed up for a whole period.",
          "加速度每半个周期反向一次：粒子并非整个周期都在加速。",
        ),
        miss(
          (c.n * a * T * T * 100) / 8,
          "Each period has two halves, the slowing half covering as much as the speeding one.",
          "每个周期有两个半周期，减速的半周期与加速的半周期位移相同。",
        ),
      ],
      reason: t(
        `The acceleration is $a = \\frac{qU}{md} = ${sh(c.qm)} \\times \\frac{${sh(c.u)}}{${sh(c.d / 100)}} = ${qv(a, "m/s^2")}$. Each period covers $\\frac{aT^{2}}{4} = \\frac{${sh(a)} \\times (${sh(T)})^{2}}{4} = ${qv((a * T * T) / 4, "m")}$, so after ${c.n} periods
$$s = ${c.n} \\times ${sh((a * T * T) / 4)}\\ \\mathrm{m} = ${qv(s * 100, "cm")}.$$`,
        `加速度 $a = \\frac{qU}{md} = ${sh(c.qm)} \\times \\frac{${sh(c.u)}}{${sh(c.d / 100)}} = ${qv(a, "m/s^2")}$。每个周期的位移 $\\frac{aT^{2}}{4} = \\frac{${sh(a)} \\times (${sh(T)})^{2}}{4} = ${qv((a * T * T) / 4, "m")}$，经过 ${c.n} 个周期
$$s = ${c.n} \\times ${sh((a * T * T) / 4)}\\ \\mathrm{m} = ${qv(s * 100, "cm")}.$$`,
      ),
      check: t(
        `$${qv(s * 100, "cm")}$ is less than the gap of $${qv(c.d, "cm")}$, so the particle has not yet reached plate B. ✓`,
        `$${qv(s * 100, "cm")}$ 小于板间距 $${qv(c.d, "cm")}$，粒子还没有到达 B 板。✓`,
      ),
      figure: squareWave(c.u, c.T, 2),
    };
  },
);

/** speedCases are cases asked about the speed at a time given in periods, released at the start of a period. */
const speedCases: readonly AlternatingCase[] = [
  { qm: 1e8, u: 100, d: 5, T: 0.4, n: 0.75 },
  { qm: 2e8, u: 50, d: 8, T: 0.5, n: 1.25 },
  { qm: 5e7, u: 200, d: 6, T: 0.6, n: 0.5 },
  { qm: 1e8, u: 80, d: 10, T: 0.5, n: 2.4 },
  { qm: 4e7, u: 150, d: 4, T: 0.8, n: 1.8 },
  { qm: 1e8, u: 120, d: 12, T: 0.4, n: 0.3 },
  { qm: 3e8, u: 40, d: 9, T: 0.3, n: 2.75 },
  { qm: 2e7, u: 250, d: 5, T: 1, n: 1.6 },
  { qm: 1e8, u: 60, d: 6, T: 0.6, n: 0.9 },
  { qm: 5e7, u: 100, d: 8, T: 0.8, n: 2.2 },
  { qm: 2e8, u: 90, d: 15, T: 0.4, n: 1.1 },
  { qm: 1e8, u: 100, d: 7, T: 0.5, n: 3.5 },
];

const speedKP = quantityKP(
  "speed-at-a-moment-in-a-square-wave",
  t("The speed at a moment in a square wave", "方波电压下某时刻的速度"),
  t(
    `With the particle released from rest at the start of a period, its speed rises and falls in a row of triangles. Measure the time **within the current period**, $\\tau = t - nT$:

$$v = \\begin{cases} a\\tau, & 0 \\le \\tau \\le \\frac{T}{2}, \\\\ a(T - \\tau), & \\frac{T}{2} \\le \\tau \\le T. \\end{cases}$$

The greatest speed is $a\\frac{T}{2}$, reached at the middle of every period, and the particle is at rest at the end of every period.

> **Watch out.** Do not write $v = at$ for the whole time: the speed gained in each first half is lost again in the second.`,
    `粒子在周期开始时由静止释放，速度时增时减，$v$–$t$ 图像是一串三角形。用**当前周期内**的时间 $\\tau = t - nT$：

$$v = \\begin{cases} a\\tau, & 0 \\le \\tau \\le \\frac{T}{2}, \\\\ a(T - \\tau), & \\frac{T}{2} \\le \\tau \\le T. \\end{cases}$$

最大速度为 $a\\frac{T}{2}$，出现在每个周期的中点；每个周期末粒子都静止。

> **注意。** 不能对整段时间用 $v = at$：每个前半周期增加的速度，在后半周期又减掉了。`,
  ),
  speedCases,
  (c) => {
    const a = acceleration(c);
    const T = c.T * 1e-6;
    const tau = c.n - Math.floor(c.n);
    const v = tau <= 0.5 ? a * tau * T : a * (1 - tau) * T;
    const time = c.n * c.T;
    return {
      prompt: t(
        `${alternatingSetting(c).en} at the start of a period. How fast is it moving $${qv(time, "µs")}$ later, before it reaches plate B? (Ignore gravity.)`,
        `${alternatingSetting(c)["zh-CN"]}，释放时刻为某周期开始时。$${qv(time, "µs")}$ 后（尚未到达 B 板）它的速度是多大？（不计重力。）`,
      ),
      answer: v / 1e3,
      unit: "km/s",
      mistakes: [
        miss(
          (a * c.n * T) / 1e3,
          "The acceleration reverses every half period, so v = at holds only in the first half period.",
          "加速度每半个周期反向，v = at 只在第一个半周期内成立。",
        ),
      ],
      reason: t(
        `The acceleration is $a = \\frac{qU}{md} = ${qv(a, "m/s^2")}$. The time $${sh(time)}\\ \\mathrm{\\mu s}$ is $${sh(c.n)}T$, that is $${sh(tau)}T$ into the current period, in its ${tau <= 0.5 ? "first" : "second"} half. So
$$v = ${tau <= 0.5 ? "a\\tau" : "a(T - \\tau)"} = ${sh(a)} \\times ${sh((tau <= 0.5 ? tau : 1 - tau) * T)} = ${qv(v, "m/s")} = ${qv(v / 1e3, "km/s")}.$$`,
        `加速度 $a = \\frac{qU}{md} = ${qv(a, "m/s^2")}$。时间 $${sh(time)}\\ \\mathrm{\\mu s}$ 即 $${sh(c.n)}T$，处在当前周期的 $${sh(tau)}T$ 处，属于${tau <= 0.5 ? "前" : "后"}半个周期。所以
$$v = ${tau <= 0.5 ? "a\\tau" : "a(T - \\tau)"} = ${sh(a)} \\times ${sh((tau <= 0.5 ? tau : 1 - tau) * T)} = ${qv(v, "m/s")} = ${qv(v / 1e3, "km/s")}.$$`,
      ),
      check: t(
        `It is no more than the greatest speed $a\\frac{T}{2} = ${qv((a * T) / 2 / 1e3, "km/s")}$, reached at each period's middle. ✓`,
        `它不超过每个周期中点达到的最大速度 $a\\frac{T}{2} = ${qv((a * T) / 2 / 1e3, "km/s")}$。✓`,
      ),
      figure: squareWave(c.u, c.T, Math.max(2, Math.ceil(c.n))),
    };
  },
);

/** quarterCases are cases of a particle released a quarter of a period after the voltage turns positive; n is unused. */
const quarterCases: readonly AlternatingCase[] = [
  { qm: 1e8, u: 100, d: 5, T: 0.8, n: 0 },
  { qm: 2e8, u: 50, d: 8, T: 1, n: 0 },
  { qm: 5e7, u: 200, d: 6, T: 1.2, n: 0 },
  { qm: 1e8, u: 80, d: 10, T: 1, n: 0 },
  { qm: 4e7, u: 150, d: 4, T: 1.6, n: 0 },
  { qm: 1e8, u: 120, d: 12, T: 0.8, n: 0 },
  { qm: 3e8, u: 40, d: 9, T: 0.6, n: 0 },
  { qm: 2e7, u: 250, d: 5, T: 2, n: 0 },
  { qm: 1e8, u: 60, d: 6, T: 1.2, n: 0 },
  { qm: 5e7, u: 100, d: 8, T: 1.6, n: 0 },
  { qm: 2e8, u: 90, d: 15, T: 0.8, n: 0 },
  { qm: 1e8, u: 100, d: 7, T: 1, n: 0 },
];

const quarterKP = quantityKP(
  "release-a-quarter-period-late",
  t("Released a quarter of a period late", "晚四分之一周期释放"),
  t(
    `When the particle is released matters. Released from rest at $t = \\frac{T}{4}$, while the voltage is still positive:

- from $\\frac{T}{4}$ to $\\frac{T}{2}$ it speeds up towards B;
- from $\\frac{T}{2}$ to $\\frac{3T}{4}$ it slows to rest, having gone $2 \\times \\frac{1}{2}a\\left(\\frac{T}{4}\\right)^{2} = \\frac{aT^{2}}{16}$;
- from $\\frac{3T}{4}$ to $\\frac{5T}{4}$ it does the same back towards A, returning to its start.

So it **oscillates** about a point, never getting further than $\\frac{aT^{2}}{16}$ from where it started. Released any time between $\\frac{T}{4}$ and $\\frac{T}{2}$, it would drift back towards A; between $0$ and $\\frac{T}{4}$, forward towards B.

> **Watch out.** Only the quarter period before the voltage flips counts: the greatest distance is $\\frac{aT^{2}}{16}$, a quarter of the distance per period when released at $t = 0$.`,
    `释放时刻很关键。若在 $t = \\frac{T}{4}$（电压仍为正）时由静止释放：

- 从 $\\frac{T}{4}$ 到 $\\frac{T}{2}$ 向 B 板加速；
- 从 $\\frac{T}{2}$ 到 $\\frac{3T}{4}$ 减速到零，共走了 $2 \\times \\frac{1}{2}a\\left(\\frac{T}{4}\\right)^{2} = \\frac{aT^{2}}{16}$；
- 从 $\\frac{3T}{4}$ 到 $\\frac{5T}{4}$ 同样地向 A 板运动，回到出发点。

所以它在某点附近**往复运动**，离出发点最远为 $\\frac{aT^{2}}{16}$。若在 $\\frac{T}{4}$ 到 $\\frac{T}{2}$ 之间释放，它会逐渐向 A 板漂移；在 $0$ 到 $\\frac{T}{4}$ 之间释放，则向 B 板漂移。

> **注意。** 只有电压翻转前的那四分之一周期起加速作用：最远距离是 $\\frac{aT^{2}}{16}$，是 $t = 0$ 时释放、每个周期位移的四分之一。`,
  ),
  quarterCases,
  (c) => {
    const a = acceleration(c);
    const T = c.T * 1e-6;
    const s = (a * T * T) / 16;
    return {
      prompt: t(
        `${alternatingSetting(c).en} at $t = \\frac{T}{4}$, a quarter of a period after the voltage turns positive. How far from its starting point does it get, at most? (Ignore gravity; it does not reach plate B.)`,
        `${alternatingSetting(c)["zh-CN"]}，释放时刻为 $t = \\frac{T}{4}$，即电压变为正后四分之一周期。它离出发点最远多少？（不计重力；粒子不会到达 B 板。）`,
      ),
      answer: s * 100,
      unit: "cm",
      mistakes: [
        miss(
          4 * s * 100,
          "This is the distance per period for a release at t = 0; here only a quarter period speeds it up.",
          "这是 t = 0 时释放、每个周期的位移；这里只有四分之一周期在加速。",
        ),
        miss(
          2 * s * 100,
          "It keeps moving forward while it slows down after the voltage flips: count both quarter periods, each ½a(T/4)².",
          "电压翻转后粒子减速时仍在前进：要算上两个四分之一周期，每段 ½a(T/4)²。",
        ),
      ],
      reason: t(
        `The acceleration is $a = \\frac{qU}{md} = ${qv(a, "m/s^2")}$. It speeds up for $\\frac{T}{4}$ and slows to rest in another $\\frac{T}{4}$, then comes back, so
$$s_{\\max} = 2 \\times \\frac{1}{2}a\\left(\\frac{T}{4}\\right)^{2} = \\frac{aT^{2}}{16} = \\frac{${sh(a)} \\times (${sh(T)})^{2}}{16} = ${qv(s, "m")} = ${qv(s * 100, "cm")}.$$`,
        `加速度 $a = \\frac{qU}{md} = ${qv(a, "m/s^2")}$。它加速 $\\frac{T}{4}$，再用 $\\frac{T}{4}$ 减速到零，然后返回，所以
$$s_{\\max} = 2 \\times \\frac{1}{2}a\\left(\\frac{T}{4}\\right)^{2} = \\frac{aT^{2}}{16} = \\frac{${sh(a)} \\times (${sh(T)})^{2}}{16} = ${qv(s, "m")} = ${qv(s * 100, "cm")}.$$`,
      ),
      check: t(
        `It is less than the gap of $${qv(c.d, "cm")}$, so the particle does turn back before reaching B. ✓`,
        `它小于板间距 $${qv(c.d, "cm")}$，粒子确实在到达 B 板前折返。✓`,
      ),
      figure: squareWave(c.u, c.T, 2),
    };
  },
);

export const particlesInAlternatingElectricFields: TopicDef = {
  id: "particles-in-alternating-electric-fields",
  title: t("Charged Particles in Alternating Electric Fields", "带电粒子在交变电场中的运动"),
  summary: t(
    "Follow a charged particle between plates with a square-wave voltage: the distance in whole periods, the speed at any moment, and the motion when released late.",
    "分析方波电压下平行板间带电粒子的运动：整数个周期内的位移、任一时刻的速度，以及延迟释放时的运动。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["motion-of-charged-particles"],
  encompasses: [],
  intro: t(
    "When the voltage between two plates flips back and forth, so does the force on a particle between them. Its velocity–time graph turns into triangles, and whether it marches forward, oscillates or drifts back depends on the moment it is released.",
    "两板间的电压来回翻转时，板间粒子受到的力也随之翻转。它的速度–时间图像变成一串三角形；粒子是一步步向前、往复振动还是向后漂移，取决于释放的时刻。",
  ),
  knowledgePoints: [periodsKP, speedKP, quarterKP],
};

// Two rods on rails

/** twoRodsFigure draws two rods a and b across smooth parallel rails in a field into the page, rod a moving to the right at v₀. */
const twoRodsFigure: Figure = {
  svg: svgOf(
    380,
    180,
    [
      ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].flatMap((i) => [cross([40 + i * 28, 62]), cross([40 + i * 28, 118])]),
      `<g stroke-width="2.5">${seg([20, 40], [360, 40])}${seg([20, 140], [360, 140])}</g>`,
      `<g class="accent"><rect x="106" y="30" width="8" height="120" fill="currentColor"/><rect x="246" y="30" width="8" height="120" fill="currentColor"/></g>`,
      label([110, 24], "a"),
      label([250, 24], "b"),
      `<g class="accent" stroke-width="2">${arrowTo([118, 90], [168, 90], 9)}</g>`,
      label([143, 82], "v₀"),
      label([372, 95], "B", "end"),
      `<g stroke-width="1">${seg([30, 40], [30, 140])}</g>`,
      label([24, 95], "L", "end"),
    ].join(""),
  ),
  alt: t(
    "Two smooth parallel horizontal rails a distance L apart in a uniform magnetic field B into the page. Rod a is moving to the right with speed v₀ towards rod b, which is at rest.",
    "间距为 L 的两条光滑平行水平导轨处在垂直纸面向里的匀强磁场 B 中。导体棒 a 以速度 v₀ 向右运动，导体棒 b 静止在它前方。",
  ),
};

/** RodsCase is a pair of rods on rails: masses in kg, a's first speed in m/s, resistances in Ω, the field in T and the rails' separation in m. */
interface RodsCase {
  readonly ma: number;
  readonly mb: number;
  readonly v0: number;
  readonly ra: number;
  readonly rb: number;
  readonly B: number;
  readonly L: number;
}

/** rodsCases are pairs of rods on rails. */
const rodsCases: readonly RodsCase[] = [
  { ma: 0.2, mb: 0.2, v0: 6, ra: 1, rb: 1, B: 0.5, L: 0.4 },
  { ma: 0.3, mb: 0.1, v0: 8, ra: 2, rb: 1, B: 1, L: 0.5 },
  { ma: 0.1, mb: 0.4, v0: 10, ra: 0.5, rb: 1.5, B: 0.8, L: 0.25 },
  { ma: 0.5, mb: 0.5, v0: 4, ra: 1, rb: 3, B: 0.4, L: 1 },
  { ma: 0.2, mb: 0.3, v0: 5, ra: 2, rb: 2, B: 1, L: 0.2 },
  { ma: 1, mb: 0.5, v0: 3, ra: 1, rb: 2, B: 0.5, L: 0.8 },
  { ma: 0.4, mb: 0.2, v0: 9, ra: 3, rb: 1, B: 0.6, L: 0.5 },
  { ma: 0.1, mb: 0.1, v0: 12, ra: 0.4, rb: 0.6, B: 2, L: 0.1 },
  { ma: 0.6, mb: 0.2, v0: 4, ra: 1.5, rb: 0.5, B: 0.5, L: 0.6 },
  { ma: 0.25, mb: 0.75, v0: 8, ra: 1, rb: 1, B: 1, L: 0.4 },
  { ma: 0.8, mb: 0.4, v0: 6, ra: 2, rb: 4, B: 0.25, L: 1 },
  { ma: 0.3, mb: 0.6, v0: 9, ra: 0.5, rb: 0.5, B: 1.5, L: 0.2 },
];

/** rodsSetting describes a pair of rods in both languages. */
const rodsSetting = (c: RodsCase): Text =>
  t(
    `Two rods lie across smooth horizontal rails $${qv(c.L, "m")}$ apart in a vertical uniform field of $${qv(c.B, "T")}$, as in the figure: rod a, of mass $${qv(c.ma, "kg")}$ and resistance $${qv(c.ra, "Ω")}$, and rod b, of mass $${qv(c.mb, "kg")}$ and resistance $${qv(c.rb, "Ω")}$. The rails' resistance is negligible and the rails are long. Rod b is at rest when rod a is set moving towards it at $${qv(c.v0, "m/s")}$.`,
    `间距为 $${qv(c.L, "m")}$ 的光滑水平导轨处在磁感应强度为 $${qv(c.B, "T")}$ 的竖直匀强磁场中，导轨上放着两根导体棒，如图所示：a 棒质量 $${qv(c.ma, "kg")}$、电阻 $${qv(c.ra, "Ω")}$，b 棒质量 $${qv(c.mb, "kg")}$、电阻 $${qv(c.rb, "Ω")}$。导轨电阻不计且足够长。b 棒静止时，a 棒以 $${qv(c.v0, "m/s")}$ 的速度向 b 棒运动。`,
  );

const commonSpeedKP = quantityKP(
  "common-speed-of-two-rods",
  t("The common speed of two rods", "双棒的共同速度"),
  t(
    `When rod a moves, it cuts the field and drives a current round the loop through both rods. The same current $I$ flows in each, so the forces $BIL$ on them are **equal and opposite**: a is slowed, b is speeded up. With smooth rails no other horizontal force acts, so the two rods' **momentum is conserved**.

The current lasts while the rods' speeds differ, since only then does the flux through the loop change. In the end they move together:

$$m_a v_0 = (m_a + m_b)v \\quad\\Longrightarrow\\quad v = \\frac{m_a v_0}{m_a + m_b}.$$

This is a perfectly inelastic collision carried out by the field, without the rods ever touching.

> **Watch out.** The rods' speeds do not each fall or rise to $\\frac{v_0}{2}$ unless their masses are equal; momentum, not speed, is shared.`,
    `a 棒运动时切割磁感线，在两棒组成的回路中产生电流。两棒中电流 $I$ 相同，受到的安培力 $BIL$ **等大反向**：a 减速，b 加速。导轨光滑，水平方向不受其他力，所以两棒组成的系统**动量守恒**。

只要两棒速度不同，回路的磁通量就在变化，电流就存在。最终两棒以共同速度运动：

$$m_a v_0 = (m_a + m_b)v \\quad\\Longrightarrow\\quad v = \\frac{m_a v_0}{m_a + m_b}.$$

这相当于由磁场完成的一次完全非弹性碰撞，两棒始终没有接触。

> **注意。** 只有两棒质量相等时共同速度才是 $\\frac{v_0}{2}$；分配的是动量，不是速度。`,
  ),
  rodsCases,
  (c) => {
    const v = (c.ma * c.v0) / (c.ma + c.mb);
    return {
      prompt: t(`${rodsSetting(c).en} What speed do the rods finally share?`, `${rodsSetting(c)["zh-CN"]}两棒最终的共同速度是多大？`),
      answer: v,
      unit: "m/s",
      mistakes: [
        miss(
          c.v0 / 2,
          "Momentum is shared, not speed: the speed is m_a v₀/(m_a + m_b).",
          "分配的是动量，不是速度：共同速度为 m_a v₀/(m_a + m_b)。",
        ),
        miss(
          (c.mb * c.v0) / (c.ma + c.mb),
          "The moving rod's mass goes on top: m_a v₀ is the momentum at the start.",
          "分子应是运动棒的质量：开始时的动量是 m_a v₀。",
        ),
        miss(
          c.v0 * Math.sqrt(c.ma / (c.ma + c.mb)),
          "Kinetic energy is not conserved: heat is produced in the rods. Use momentum.",
          "动能不守恒，棒中有焦耳热产生。要用动量守恒。",
        ),
      ],
      reason: t(
        `The forces on the rods are equal and opposite, so momentum is conserved until they move together:
$$v = \\frac{m_a v_0}{m_a + m_b} = \\frac{${sh(c.ma)} \\times ${sh(c.v0)}}{${sh(c.ma)} + ${sh(c.mb)}} = ${qv(v, "m/s")}.$$`,
        `两棒所受安培力等大反向，动量守恒，直到两棒共速：
$$v = \\frac{m_a v_0}{m_a + m_b} = \\frac{${sh(c.ma)} \\times ${sh(c.v0)}}{${sh(c.ma)} + ${sh(c.mb)}} = ${qv(v, "m/s")}.$$`,
      ),
      check: t(
        `The momentum before, $${sh(c.ma * c.v0)}$, equals that after, $(${sh(c.ma)} + ${sh(c.mb)}) \\times ${sh(v)} = ${sh((c.ma + c.mb) * v)}\\ \\mathrm{kg \\cdot m/s}$. ✓`,
        `前后动量相等：$${sh(c.ma * c.v0)} = (${sh(c.ma)} + ${sh(c.mb)}) \\times ${sh(v)} = ${sh((c.ma + c.mb) * v)}\\ \\mathrm{kg \\cdot m/s}$。✓`,
      ),
      figure: twoRodsFigure,
    };
  },
);

const rodHeatKP = quantityKP(
  "heat-in-one-of-two-rods",
  t("The heat produced in one of two rods", "双棒中某一棒产生的热量"),
  t(
    `Momentum is conserved but kinetic energy is not: the current heats the rods. The total heat is the kinetic energy lost,

$$Q = \\frac{1}{2}m_a v_0^{2} - \\frac{1}{2}(m_a + m_b)v^{2}.$$

The same current flows through both rods in series, so at every moment they share the heat in proportion to their resistances, $I^{2}R$:

$$Q_a = \\frac{R_a}{R_a + R_b}Q, \\qquad Q_b = \\frac{R_b}{R_a + R_b}Q.$$

> **Watch out.** Find the common speed from momentum first; then share the **total** heat by resistance, not by mass.`,
    `动量守恒，但动能不守恒：电流使导体棒发热。产生的总热量等于动能的减少量：

$$Q = \\frac{1}{2}m_a v_0^{2} - \\frac{1}{2}(m_a + m_b)v^{2}.$$

两棒串联，电流始终相同，所以任一时刻两棒按电阻之比分配焦耳热 $I^{2}R$：

$$Q_a = \\frac{R_a}{R_a + R_b}Q, \\qquad Q_b = \\frac{R_b}{R_a + R_b}Q.$$

> **注意。** 先由动量守恒求共同速度，再把**总**热量按电阻分配，不是按质量分配。`,
  ),
  rodsCases,
  (c) => {
    const v = (c.ma * c.v0) / (c.ma + c.mb);
    const Q = 0.5 * c.ma * c.v0 * c.v0 - 0.5 * (c.ma + c.mb) * v * v;
    const qb = (Q * c.rb) / (c.ra + c.rb);
    return {
      prompt: t(
        `${rodsSetting(c).en} How much heat is produced in rod b in all?`,
        `${rodsSetting(c)["zh-CN"]}整个过程中 b 棒产生的热量是多少？`,
      ),
      answer: qb,
      unit: "J",
      mistakes: [
        miss(
          Q,
          "This is the heat in both rods; rod b's share is R_b/(R_a + R_b) of it.",
          "这是两棒的总热量；b 棒占其中的 R_b/(R_a + R_b)。",
        ),
        miss(
          (Q * c.ra) / (c.ra + c.rb),
          "This is rod a's share: the heat goes as I²R, so rod b's share has R_b on top.",
          "这是 a 棒的份额：热量与 I²R 成正比，b 棒的份额分子是 R_b。",
        ),
      ],
      reason: t(
        `The common speed is $v = \\frac{m_a v_0}{m_a + m_b} = ${qv(v, "m/s")}$. The total heat is the kinetic energy lost:
$$Q = \\frac{1}{2} \\times ${sh(c.ma)} \\times ${sh(c.v0)}^{2} - \\frac{1}{2} \\times ${sh(c.ma + c.mb)} \\times ${sh(v)}^{2} = ${qv(Q, "J")}.$$
Rod b takes $\\frac{R_b}{R_a + R_b} = \\frac{${sh(c.rb)}}{${sh(c.ra + c.rb)}}$ of it: $Q_b = ${qv(qb, "J")}$.`,
        `共同速度 $v = \\frac{m_a v_0}{m_a + m_b} = ${qv(v, "m/s")}$。总热量等于损失的动能：
$$Q = \\frac{1}{2} \\times ${sh(c.ma)} \\times ${sh(c.v0)}^{2} - \\frac{1}{2} \\times ${sh(c.ma + c.mb)} \\times ${sh(v)}^{2} = ${qv(Q, "J")}.$$
b 棒占 $\\frac{R_b}{R_a + R_b} = \\frac{${sh(c.rb)}}{${sh(c.ra + c.rb)}}$：$Q_b = ${qv(qb, "J")}$。`,
      ),
      check: t(
        `The heat in the two rods, $${sh(qb)} + ${sh(Q - qb)} = ${sh(Q)}\\ \\mathrm{J}$, is the kinetic energy lost. ✓`,
        `两棒热量之和 $${sh(qb)} + ${sh(Q - qb)} = ${sh(Q)}\\ \\mathrm{J}$，等于损失的动能。✓`,
      ),
      figure: twoRodsFigure,
    };
  },
);

const rodChargeKP = quantityKP(
  "charge-through-two-rods",
  t("The charge that flows between two rods", "双棒间通过的电荷量"),
  t(
    `The charge that passes is found from the **impulse** on one rod. The force on rod b is $BIL$, so over the whole motion

$$BL\\sum I\\,\\Delta t = BLq = m_b v - 0 \\quad\\Longrightarrow\\quad q = \\frac{m_b v}{BL},$$

where $v$ is the common speed. The current changes all the time, but its sum over time is just the charge, so the momentum theorem gives $q$ without knowing $I(t)$. The same charge passes through rod a, whose momentum falls by the same $m_b v$.

> **Watch out.** Use the change of momentum of **one** rod; the two rods' total momentum does not change at all.`,
    `通过的电荷量由一根棒受到的**冲量**求得。b 棒受安培力 $BIL$，对整个过程

$$BL\\sum I\\,\\Delta t = BLq = m_b v - 0 \\quad\\Longrightarrow\\quad q = \\frac{m_b v}{BL},$$

其中 $v$ 是共同速度。电流时刻在变，但它对时间的累积就是电荷量，所以用动量定理不必知道 $I(t)$ 就能求出 $q$。同样多的电荷通过 a 棒，a 棒的动量也减少了 $m_b v$。

> **注意。** 要用**一根**棒的动量变化；两棒的总动量根本不变。`,
  ),
  rodsCases,
  (c) => {
    const v = (c.ma * c.v0) / (c.ma + c.mb);
    const q = (c.mb * v) / (c.B * c.L);
    return {
      prompt: t(
        `${rodsSetting(c).en} How much charge passes through rod b in all?`,
        `${rodsSetting(c)["zh-CN"]}整个过程中通过 b 棒的电荷量是多少？`,
      ),
      answer: q,
      unit: "C",
      mistakes: [
        miss(
          (c.ma * c.v0) / (c.B * c.L),
          "Rod a does not stop: use the momentum rod b gains, m_b v, with v the common speed.",
          "a 棒并不停下：要用 b 棒获得的动量 m_b v，v 为共同速度。",
        ),
        miss((c.mb * c.v0) / (c.B * c.L), "Rod b only reaches the common speed, not v₀.", "b 棒只能达到共同速度，达不到 v₀。"),
      ],
      reason: t(
        `The common speed is $v = \\frac{m_a v_0}{m_a + m_b} = ${qv(v, "m/s")}$. The momentum theorem for rod b gives $BLq = m_b v$, so
$$q = \\frac{m_b v}{BL} = \\frac{${sh(c.mb)} \\times ${sh(v)}}{${sh(c.B)} \\times ${sh(c.L)}} = ${qv(q, "C")}.$$`,
        `共同速度 $v = \\frac{m_a v_0}{m_a + m_b} = ${qv(v, "m/s")}$。对 b 棒用动量定理：$BLq = m_b v$，所以
$$q = \\frac{m_b v}{BL} = \\frac{${sh(c.mb)} \\times ${sh(v)}}{${sh(c.B)} \\times ${sh(c.L)}} = ${qv(q, "C")}.$$`,
      ),
      check: t(
        `Rod a's loss of momentum, $${sh(c.ma)} \\times (${sh(c.v0)} - ${sh(v)}) = ${sh(c.ma * (c.v0 - v))}$, equals $BLq = ${sh(c.B * c.L * q)}\\ \\mathrm{kg \\cdot m/s}$. ✓`,
        `a 棒动量的减少量 $${sh(c.ma)} \\times (${sh(c.v0)} - ${sh(v)}) = ${sh(c.ma * (c.v0 - v))}$，等于 $BLq = ${sh(c.B * c.L * q)}\\ \\mathrm{kg \\cdot m/s}$。✓`,
      ),
      figure: twoRodsFigure,
    };
  },
);

export const twoRodsOnRails: TopicDef = {
  id: "two-rods-on-rails",
  title: t("Two Rods on Rails", "双棒模型"),
  summary: t(
    "For two rods on smooth rails in a field, use momentum for their common speed, energy and resistance for the heat in each, and the momentum theorem for the charge.",
    "光滑导轨上的双棒：用动量守恒求共同速度，用能量守恒和电阻比求各棒热量，用动量定理求电荷量。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["rods-on-rails", "elastic-and-inelastic-collisions"],
  encompasses: [],
  intro: t(
    "Set one rod moving on smooth rails in a magnetic field and the current it drives pushes a second rod along. The forces on the two are equal and opposite, so their momentum is conserved: the field makes them collide without touching, ending at a common speed with the lost kinetic energy turned to heat.",
    "在磁场中光滑导轨上使一根棒运动，它产生的电流会推动另一根棒。两棒所受的力等大反向，动量守恒：磁场让它们不接触地“碰撞”，最终以共同速度运动，损失的动能转化为焦耳热。",
  ),
  knowledgePoints: [commonSpeedKP, rodHeatKP, rodChargeKP],
};

// Charged particles in combined fields

/** g is the acceleration of free fall used in these exam problems, in m/s². */
const gTen = 10;

/** dropCases are a field strength in V/m, a magnetic flux density in T and a speed in m/s. */
const dropCases = [
  [200, 0.5, 2],
  [500, 1, 4],
  [100, 0.2, 1],
  [400, 0.8, 3],
  [250, 0.5, 5],
  [1000, 2, 6],
  [300, 0.6, 1.5],
  [800, 1, 2.5],
  [150, 0.3, 3],
  [600, 1.2, 4],
  [50, 0.1, 0.5],
  [450, 0.9, 2],
] as const;

const dropRadiusKP = quantityKP(
  "circling-when-electric-force-balances-gravity",
  t("Circling when the electric force balances gravity", "电场力与重力平衡时的匀速圆周运动"),
  t(
    `A charged droplet in a vertical electric field and a magnetic field feels three forces: gravity, $qE$ and the Lorentz force $qvB$. If $qE = mg$, the first two cancel and only the Lorentz force is left, always at right angles to the velocity: the droplet moves in a **uniform circle**.

$$qE = mg \\;\\Rightarrow\\; \\frac{q}{m} = \\frac{g}{E}, \\qquad r = \\frac{mv}{qB} = \\frac{Ev}{gB}.$$

So the droplet's charge-to-mass ratio is found from the balance, and the radius follows without knowing $m$ or $q$ separately.

> **Watch out.** A uniform circle in combined fields always means gravity and the electric force cancel; the Lorentz force alone does the turning.`,
    `带电液滴处在竖直电场和磁场中，受到三个力：重力、电场力 $qE$ 和洛伦兹力 $qvB$。若 $qE = mg$，前两个力抵消，只剩下始终与速度垂直的洛伦兹力：液滴做**匀速圆周运动**。

$$qE = mg \\;\\Rightarrow\\; \\frac{q}{m} = \\frac{g}{E}, \\qquad r = \\frac{mv}{qB} = \\frac{Ev}{gB}.$$

由平衡条件求出液滴的比荷，不必分别知道 $m$ 和 $q$ 就能求出半径。

> **注意。** 复合场中的匀速圆周运动，必定是重力与电场力平衡，只由洛伦兹力提供向心力。`,
  ),
  dropCases,
  ([E, B, v]) => {
    const r = (E * v) / (gTen * B);
    return {
      prompt: t(
        `A charged droplet moves in a uniform circle at $${qv(v, "m/s")}$ in a region with a vertical electric field of $${qv(E, "V/m")}$ and a horizontal magnetic field of $${qv(B, "T")}$ at right angles to its velocity. What is the radius of its circle? ($g = 10\\ \\mathrm{m/s^{2}}$.)`,
        `带电液滴在竖直匀强电场（$${qv(E, "V/m")}$）和水平匀强磁场（$${qv(B, "T")}$，与速度垂直）共存的区域中以 $${qv(v, "m/s")}$ 的速率做匀速圆周运动。它的轨道半径是多大？（$g = 10\\ \\mathrm{m/s^{2}}$。）`,
      ),
      answer: r,
      unit: "m",
      mistakes: [
        miss((2 * E * v) / (gTen * B), "This is the diameter; the radius is half of it.", "这是直径，半径是它的一半。"),
        miss(
          (gTen * v) / (E * B),
          "From qE = mg, q/m = g/E, so m/q = E/g: r = Ev/(gB).",
          "由 qE = mg 得 q/m = g/E，即 m/q = E/g：r = Ev/(gB)。",
        ),
      ],
      reason: t(
        `Moving in a uniform circle, the droplet must have $qE = mg$, so $\\frac{m}{q} = \\frac{E}{g} = \\frac{${sh(E)}}{10}$. The Lorentz force provides the centripetal force:
$$r = \\frac{mv}{qB} = \\frac{Ev}{gB} = \\frac{${sh(E)} \\times ${sh(v)}}{10 \\times ${sh(B)}} = ${qv(r, "m")}.$$`,
        `做匀速圆周运动，必有 $qE = mg$，所以 $\\frac{m}{q} = \\frac{E}{g} = \\frac{${sh(E)}}{10}$。洛伦兹力提供向心力：
$$r = \\frac{mv}{qB} = \\frac{Ev}{gB} = \\frac{${sh(E)} \\times ${sh(v)}}{10 \\times ${sh(B)}} = ${qv(r, "m")}.$$`,
      ),
      check: t(
        `Units: $\\frac{(\\mathrm{V/m})(\\mathrm{m/s})}{(\\mathrm{m/s^{2}})\\,\\mathrm{T}} = \\mathrm{m}$, a length. ✓`,
        `单位：$\\frac{(\\mathrm{V/m})(\\mathrm{m/s})}{(\\mathrm{m/s^{2}})\\,\\mathrm{T}} = \\mathrm{m}$，是长度。✓`,
      ),
    };
  },
);

/** lineCases are a ball's mass in g, its charge in µC, the magnetic flux density in T, and whether its speed or the electric field is asked. */
const lineCases = [
  [2, 10, 0.5, "v"],
  [5, 20, 1, "E"],
  [1, 4, 0.4, "v"],
  [4, 8, 2, "E"],
  [3, 15, 0.8, "v"],
  [6, 12, 1.5, "E"],
  [2, 5, 1, "v"],
  [8, 40, 0.5, "E"],
  [1.5, 6, 0.25, "v"],
  [10, 25, 2, "E"],
  [2.5, 10, 0.6, "v"],
  [5, 10, 1.2, "E"],
] as const;

const straightLineKP = quantityKP(
  "straight-line-through-combined-fields",
  t("A straight line through combined fields", "复合场中的直线运动"),
  t(
    `The Lorentz force changes whenever the speed changes, and then it would bend the path. So a charged body that moves in a **straight line** through a magnetic field together with other fields must move at **constant velocity**: the forces balance.

A common case: a small ball with charge $+q$ moves in a straight line at $45°$ above the horizontal, in a horizontal electric field and a magnetic field across the page. Gravity $mg$ points down, $qE$ is horizontal, and $qvB$ is at right angles to the path. Balancing along and across the path:

$$qE = mg, \\qquad qvB = \\sqrt{2}\\,mg.$$

> **Watch out.** "Straight line" with a magnetic field means "steady speed": the body cannot be speeding up, or the Lorentz force would grow and pull it off the line.`,
    `洛伦兹力随速度变化，速度一变就会使轨迹弯曲。所以在有磁场的复合场中做**直线运动**的带电体，必定做**匀速直线运动**：各力平衡。

常见情形：带电荷量 $+q$ 的小球在水平匀强电场和垂直纸面的匀强磁场中，沿与水平方向成 $45°$ 斜向上的直线运动。重力 $mg$ 竖直向下，电场力 $qE$ 水平，洛伦兹力 $qvB$ 垂直于运动方向。沿运动方向和垂直运动方向分别平衡：

$$qE = mg, \\qquad qvB = \\sqrt{2}\\,mg.$$

> **注意。** 有磁场时的“直线运动”就意味着“匀速”：若在加速，洛伦兹力就会变大，把物体拉离直线。`,
  ),
  lineCases,
  ([mg_, qu, B, ask]) => {
    const m = mg_ / 1000;
    const q = qu * 1e-6;
    const v = (Math.SQRT2 * m * gTen) / (q * B);
    const E = (m * gTen) / q;
    const isV = ask === "v";
    return {
      prompt: t(
        `A small ball of mass $${qv(mg_, "g")}$ and charge $+${qv(qu, "µC")}$ moves in a straight line at $45°$ above the horizontal through a region with a uniform horizontal electric field and a uniform magnetic field of $${qv(B, "T")}$ at right angles to the plane of the motion. ${isV ? "How fast is it moving?" : "How strong is the electric field?"} ($g = 10\\ \\mathrm{m/s^{2}}$.)`,
        `质量为 $${qv(mg_, "g")}$、电荷量为 $+${qv(qu, "µC")}$ 的小球，在水平匀强电场和垂直于运动平面、磁感应强度为 $${qv(B, "T")}$ 的匀强磁场共存的区域中，沿与水平方向成 $45°$ 斜向上的直线运动。${isV ? "它的速度是多大？" : "电场强度是多大？"}（$g = 10\\ \\mathrm{m/s^{2}}$。）`,
      ),
      answer: isV ? v : E,
      unit: isV ? "m/s" : "V/m",
      mistakes: isV
        ? [
            miss(
              v / Math.SQRT2,
              "The Lorentz force balances the resultant of gravity and the electric force, √2 mg, not mg alone.",
              "洛伦兹力平衡的是重力与电场力的合力 √2 mg，而不只是 mg。",
            ),
            miss(v * Math.SQRT2, "The resultant of mg and qE = mg is √2 mg, not 2mg.", "mg 与 qE = mg 的合力是 √2 mg，不是 2mg。"),
          ]
        : [
            miss(
              E * Math.SQRT2,
              "Along the path the components of mg and qE cancel, so qE = mg.",
              "沿运动方向 mg 与 qE 的分量抵消，所以 qE = mg。",
            ),
          ],
      reason: isV
        ? t(
            `In a straight line the ball moves at constant velocity. Along the path, $qE = mg$; across it, the Lorentz force balances the resultant of the two, $\\sqrt{2}mg$:
$$v = \\frac{\\sqrt{2}mg}{qB} = \\frac{\\sqrt{2} \\times ${sh(m)} \\times 10}{${sh(q)} \\times ${sh(B)}} = ${qv(v, "m/s")}.$$`,
            `小球做直线运动，必为匀速。沿运动方向 $qE = mg$；垂直运动方向，洛伦兹力平衡二者的合力 $\\sqrt{2}mg$：
$$v = \\frac{\\sqrt{2}mg}{qB} = \\frac{\\sqrt{2} \\times ${sh(m)} \\times 10}{${sh(q)} \\times ${sh(B)}} = ${qv(v, "m/s")}.$$`,
          )
        : t(
            `In a straight line the ball moves at constant velocity, and along the path the components of gravity and the electric force cancel, which at $45°$ means
$$qE = mg, \\qquad E = \\frac{mg}{q} = \\frac{${sh(m)} \\times 10}{${sh(q)}} = ${qv(E, "V/m")}.$$`,
            `小球做直线运动，必为匀速。沿运动方向重力与电场力的分量抵消，在 $45°$ 时即
$$qE = mg, \\qquad E = \\frac{mg}{q} = \\frac{${sh(m)} \\times 10}{${sh(q)}} = ${qv(E, "V/m")}.$$`,
          ),
      check: t(
        `With $qE = mg = ${qv(m * gTen, "N")}$, the resultant of the two is $\\sqrt{2}mg = ${qv(Math.SQRT2 * m * gTen, "N")}$, which is $qvB = ${qv(q * v * B, "N")}$. ✓`,
        `$qE = mg = ${qv(m * gTen, "N")}$，二者合力 $\\sqrt{2}mg = ${qv(Math.SQRT2 * m * gTen, "N")}$，正好等于 $qvB = ${qv(q * v * B, "N")}$。✓`,
      ),
    };
  },
);

/** arcCases are a field strength in V/m, a magnetic flux density in T, and the angle in degrees the droplet turns through. */
const arcCases = [
  [200, 0.5, 180],
  [500, 1, 90],
  [100, 0.2, 360],
  [400, 0.8, 60],
  [250, 0.5, 120],
  [1000, 2, 270],
  [300, 0.6, 45],
  [800, 1, 180],
  [150, 0.3, 90],
  [600, 1.2, 30],
  [50, 0.1, 150],
  [450, 0.9, 240],
] as const;

const arcTimeKP = quantityKP(
  "time-on-an-arc-in-combined-fields",
  t("The time on an arc in combined fields", "复合场中圆弧运动的时间"),
  t(
    `When $qE = mg$ and the droplet circles under the Lorentz force alone, its period does not depend on its speed:

$$T = \\frac{2\\pi m}{qB} = \\frac{2\\pi E}{gB}.$$

The time to turn through an angle $\\theta$ is the same fraction of a period:

$$t = \\frac{\\theta}{360°}T.$$

A faster droplet moves on a bigger circle but takes the same time for each turn.

> **Watch out.** Use the angle the velocity **turns through**, which is the angle the arc subtends at the centre, not the angle between the chord and anything else.`,
    `当 $qE = mg$、液滴只在洛伦兹力作用下做圆周运动时，周期与速度无关：

$$T = \\frac{2\\pi m}{qB} = \\frac{2\\pi E}{gB}.$$

速度转过角度 $\\theta$ 所用时间是周期的相应部分：

$$t = \\frac{\\theta}{360°}T.$$

速度大的液滴圆周半径大，但转一圈的时间相同。

> **注意。** 用的是速度**转过的角度**，即圆弧所对的圆心角，不是弦与其他线的夹角。`,
  ),
  arcCases,
  ([E, B, angle]) => {
    const T = (2 * Math.PI * E) / (gTen * B);
    const time = (angle / 360) * T;
    return {
      prompt: t(
        `A charged droplet moves in a uniform circle in a region with a vertical electric field of $${qv(E, "V/m")}$ and a horizontal magnetic field of $${qv(B, "T")}$. How long does its velocity take to turn through $${angle}°$? ($g = 10\\ \\mathrm{m/s^{2}}$.)`,
        `带电液滴在竖直匀强电场（$${qv(E, "V/m")}$）和水平匀强磁场（$${qv(B, "T")}$）共存的区域中做匀速圆周运动。它的速度方向转过 $${angle}°$ 需要多长时间？（$g = 10\\ \\mathrm{m/s^{2}}$。）`,
      ),
      answer: time,
      unit: "s",
      mistakes: [
        miss(
          T,
          `This is a whole period; turning through ${angle}° takes ${angle}/360 of it.`,
          `这是一个完整周期；转过 ${angle}° 只需其中的 ${angle}/360。`,
        ),
        miss(
          (angle / 360) * ((2 * Math.PI * gTen) / (E * B)),
          "From qE = mg, m/q = E/g, so T = 2πE/(gB).",
          "由 qE = mg 得 m/q = E/g，所以 T = 2πE/(gB)。",
        ),
      ],
      reason: t(
        `With $qE = mg$, $\\frac{m}{q} = \\frac{E}{g}$, so the period is
$$T = \\frac{2\\pi m}{qB} = \\frac{2\\pi E}{gB} = \\frac{2\\pi \\times ${sh(E)}}{10 \\times ${sh(B)}} = ${qv(T, "s")},$$
and turning through $${angle}°$ takes $t = \\frac{${angle}}{360} \\times ${sh(T)} = ${qv(time, "s")}$.`,
        `由 $qE = mg$ 得 $\\frac{m}{q} = \\frac{E}{g}$，所以周期
$$T = \\frac{2\\pi m}{qB} = \\frac{2\\pi E}{gB} = \\frac{2\\pi \\times ${sh(E)}}{10 \\times ${sh(B)}} = ${qv(T, "s")},$$
转过 $${angle}°$ 用时 $t = \\frac{${angle}}{360} \\times ${sh(T)} = ${qv(time, "s")}$。`,
      ),
      check: t(
        `The time does not depend on the droplet's speed, only on the fields, as for any charge circling in a magnetic field. ✓`,
        `时间与液滴速度无关，只由场决定，与磁场中做圆周运动的任何电荷一样。✓`,
      ),
    };
  },
);

export const chargedParticlesInCombinedFields: TopicDef = {
  id: "charged-particles-in-combined-fields",
  title: t("Charged Bodies in Combined Fields", "带电体在复合场中的运动"),
  summary: t(
    "With gravity, an electric field and a magnetic field together, find the circle a droplet moves on when qE = mg, the speed for a straight line, and the time on an arc.",
    "重力场、电场、磁场共存时，求 qE = mg 时液滴的圆周半径、直线运动所需的速度，以及圆弧运动的时间。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["velocity-selector", "circular-motion-in-a-magnetic-field"],
  encompasses: [],
  intro: t(
    "A charged droplet or ball in gravity, an electric field and a magnetic field at once can move in only a few simple ways. If the electric force balances gravity it circles under the Lorentz force alone; if it moves in a straight line, all three forces balance and its speed is fixed.",
    "处在重力场、电场和磁场中的带电液滴或小球，只有几种简单的运动方式：电场力与重力平衡时，它在洛伦兹力作用下做匀速圆周运动；做直线运动时，三个力平衡，速度一定不变。",
  ),
  knowledgePoints: [dropRadiusKP, straightLineKP, arcTimeKP],
};

// Satellites lining up again

/** alignCases are two satellites' periods in hours, inner first, both orbiting the same way. */
const alignCases = [
  [2, 6],
  [1.5, 4.5],
  [3, 12],
  [4, 24],
  [2, 3],
  [6, 24],
  [1.6, 8],
  [5, 20],
  [3, 5],
  [8, 24],
  [2.4, 6],
  [1.5, 24],
] as const;

const alignAgainKP = quantityKP(
  "time-until-two-satellites-are-closest-again",
  t("The time until two satellites are closest again", "两颗卫星再次相距最近的时间"),
  t(
    `Two satellites on circular orbits round the same planet, moving the same way, are closest when they line up on the same side. The inner one is faster, so it gains on the outer one like a runner lapping another on a track. They are next closest when the inner one has gone **one whole turn more**:

$$\\frac{2\\pi}{T_1}t - \\frac{2\\pi}{T_2}t = 2\\pi \\quad\\Longrightarrow\\quad t = \\frac{T_1T_2}{T_2 - T_1}.$$

If they orbit in **opposite** directions their angles add instead, and $t = \\frac{T_1T_2}{T_1 + T_2}$.

> **Watch out.** It is the angles turned, $\\omega t$, that differ by $2\\pi$; subtracting the periods, $T_2 - T_1$, means nothing.`,
    `绕同一行星沿相同方向做圆周运动的两颗卫星，在中心同侧共线时相距最近。内侧卫星较快，会像跑道上的运动员“套圈”一样追上外侧卫星。当内侧卫星**多转一圈**时，它们再次相距最近：

$$\\frac{2\\pi}{T_1}t - \\frac{2\\pi}{T_2}t = 2\\pi \\quad\\Longrightarrow\\quad t = \\frac{T_1T_2}{T_2 - T_1}.$$

若二者绕行方向**相反**，转过的角度相加，$t = \\frac{T_1T_2}{T_1 + T_2}$。

> **注意。** 相差 $2\\pi$ 的是转过的角度 $\\omega t$；把周期相减 $T_2 - T_1$ 没有意义。`,
  ),
  alignCases,
  ([t1, t2]) => {
    const time = (t1 * t2) / (t2 - t1);
    return {
      prompt: t(
        `Two satellites orbit the same planet in the same direction on circular orbits, with periods of $${qv(t1, "h")}$ and $${qv(t2, "h")}$. They are now lined up on the same side of the planet, as close as they can be. How long until they are next this close?`,
        `两颗卫星绕同一行星沿相同方向做圆周运动，周期分别为 $${qv(t1, "h")}$ 和 $${qv(t2, "h")}$。此刻它们在行星同侧共线，相距最近。至少再经过多长时间它们又相距最近？`,
      ),
      answer: time,
      unit: "h",
      mistakes: [
        miss(
          t2 - t1,
          "Subtracting the periods means nothing: the angles turned must differ by one whole turn.",
          "周期相减没有意义：应是转过的角度相差一整圈。",
        ),
        miss(
          (t1 * t2) / (t1 + t2),
          "That is for opposite directions; moving the same way, the angles differ by 2π.",
          "这是反向绕行的结果；同向绕行时转过的角度之差为 2π。",
        ),
      ],
      reason: t(
        `The inner satellite must gain one whole turn: $\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)t = 1$, so
$$t = \\frac{T_1T_2}{T_2 - T_1} = \\frac{${sh(t1)} \\times ${sh(t2)}}{${sh(t2)} - ${sh(t1)}} = ${qv(time, "h")}.$$`,
        `内侧卫星要多转一圈：$\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)t = 1$，所以
$$t = \\frac{T_1T_2}{T_2 - T_1} = \\frac{${sh(t1)} \\times ${sh(t2)}}{${sh(t2)} - ${sh(t1)}} = ${qv(time, "h")}.$$`,
      ),
      check: t(
        `In that time the inner one makes $${sh(time / t1)}$ turns and the outer one $${sh(time / t2)}$, exactly one fewer. ✓`,
        `这段时间内内侧卫星转 $${sh(time / t1)}$ 圈，外侧卫星转 $${sh(time / t2)}$ 圈，恰好少一圈。✓`,
      ),
    };
  },
);

/** apartCases are two satellites' periods in hours, inner first, and whether they orbit the same way. */
const apartCases = [
  [2, 6, true],
  [1.5, 4.5, false],
  [3, 12, true],
  [4, 24, false],
  [2, 3, true],
  [6, 24, true],
  [1.6, 8, false],
  [5, 20, true],
  [3, 5, false],
  [8, 24, true],
  [2.4, 6, false],
  [1.5, 24, true],
] as const;

const farthestKP = quantityKP(
  "time-until-two-satellites-are-farthest-apart",
  t("The time until two satellites are farthest apart", "两颗卫星第一次相距最远的时间"),
  t(
    `Starting lined up on the same side, two satellites are **farthest apart** when they are on opposite sides of the planet, in line with its centre. That needs their angles to differ by **half** a turn, $\\pi$:

| directions | condition | first time |
| :--- | :--- | :--- |
| the same | $(\\omega_1 - \\omega_2)t = \\pi$ | $\\frac{T_1T_2}{2(T_2 - T_1)}$ |
| opposite | $(\\omega_1 + \\omega_2)t = \\pi$ | $\\frac{T_1T_2}{2(T_1 + T_2)}$ |

After that they are farthest apart again every whole turn of the difference: at $\\frac{3}{2}$, $\\frac{5}{2}$, … times the time between closest approaches.

> **Watch out.** Farthest apart is half a turn of difference, not a whole turn.`,
    `两颗卫星从同侧共线开始，当它们分处行星两侧、与中心共线时**相距最远**。这要求转过的角度相差**半圈** $\\pi$：

| 绕行方向 | 条件 | 第一次相距最远的时间 |
| :--- | :--- | :--- |
| 相同 | $(\\omega_1 - \\omega_2)t = \\pi$ | $\\frac{T_1T_2}{2(T_2 - T_1)}$ |
| 相反 | $(\\omega_1 + \\omega_2)t = \\pi$ | $\\frac{T_1T_2}{2(T_1 + T_2)}$ |

此后角度之差每增加一整圈就再次相距最远：在相邻两次相距最近时间间隔的 $\\frac{3}{2}$、$\\frac{5}{2}$……倍时。

> **注意。** 相距最远对应角度相差半圈，不是一整圈。`,
  ),
  apartCases,
  ([t1, t2, same]) => {
    const full = same ? (t1 * t2) / (t2 - t1) : (t1 * t2) / (t1 + t2);
    const time = full / 2;
    const otherHalf = same ? (t1 * t2) / (2 * (t1 + t2)) : (t1 * t2) / (2 * (t2 - t1));
    return {
      prompt: t(
        `Two satellites orbit the same planet in ${same ? "the same direction" : "opposite directions"} on circular orbits, with periods of $${qv(t1, "h")}$ and $${qv(t2, "h")}$. They are now lined up on the same side of the planet. How long until they are first as far apart as they can be?`,
        `两颗卫星绕同一行星沿${same ? "相同" : "相反"}方向做圆周运动，周期分别为 $${qv(t1, "h")}$ 和 $${qv(t2, "h")}$。此刻它们在行星同侧共线。至少再经过多长时间它们第一次相距最远？`,
      ),
      answer: time,
      unit: "h",
      mistakes: [
        miss(
          full,
          "That is when they are next closest; farthest apart needs only half a turn of difference.",
          "这是再次相距最近的时间；相距最远只需相差半圈。",
        ),
        miss(
          otherHalf,
          same ? "Moving the same way, the angles turned subtract." : "Moving in opposite directions, the angles turned add.",
          same ? "同向绕行时，转过的角度相减。" : "反向绕行时，转过的角度相加。",
        ),
      ],
      reason: t(
        `Moving ${same ? "the same way, the inner one must gain" : "in opposite directions, together they must turn through"} half a turn: $\\left(\\frac{1}{T_1} ${same ? "-" : "+"} \\frac{1}{T_2}\\right)t = \\frac{1}{2}$, so
$$t = \\frac{T_1T_2}{2(${same ? "T_2 - T_1" : "T_1 + T_2"})} = \\frac{${sh(t1)} \\times ${sh(t2)}}{2 \\times ${sh(same ? t2 - t1 : t1 + t2)}} = ${qv(time, "h")}.$$`,
        `${same ? "同向绕行，内侧卫星要多转" : "反向绕行，二者转过的角度之和要达到"}半圈：$\\left(\\frac{1}{T_1} ${same ? "-" : "+"} \\frac{1}{T_2}\\right)t = \\frac{1}{2}$，所以
$$t = \\frac{T_1T_2}{2(${same ? "T_2 - T_1" : "T_1 + T_2"})} = \\frac{${sh(t1)} \\times ${sh(t2)}}{2 \\times ${sh(same ? t2 - t1 : t1 + t2)}} = ${qv(time, "h")}.$$`,
      ),
      check: t(
        `The turns made, $${sh(time / t1)}$ and $${sh(time / t2)}$, ${same ? "differ by" : "add up to"} half a turn. ✓`,
        `两者转过的圈数 $${sh(time / t1)}$ 与 $${sh(time / t2)}$ ${same ? "相差" : "之和为"}半圈。✓`,
      ),
    };
  },
);

/** passCases are a satellite's height above the equator in km and whether it orbits eastwards, with the Earth's spin. */
const passCases = [
  [500, true],
  [1000, true],
  [2000, false],
  [800, true],
  [5000, true],
  [1500, false],
  [10000, true],
  [700, false],
  [3000, true],
  [20000, true],
  [600, true],
  [4000, false],
] as const;

/** R_GEO is the radius of a geostationary orbit in km, and DAY the Earth's period of spin in hours. */
const R_GEO = 42200;
const DAY = 24;

const passOverKP = quantityKP(
  "time-between-passes-over-a-place",
  t("The time between passes over a place on the equator", "卫星两次经过赤道上某地正上方的时间间隔"),
  t(
    `A ground station on the equator turns with the Earth once a day, like a satellite with period $T_0 = 24\\ \\mathrm{h}$ at the Earth's radius. A satellite in the equatorial plane passes over it again after it has gained (or, going the other way, together they have turned) one whole turn:

$$t = \\frac{TT_0}{T_0 - T}\\ \\text{(eastwards, }T < T_0\\text{)}, \\qquad t = \\frac{TT_0}{T_0 + T}\\ \\text{(westwards)}.$$

Find the satellite's period $T$ from Kepler's third law against the geostationary orbit, whose radius is $42\\,200\\ \\mathrm{km}$ and period $24\\ \\mathrm{h}$:

$$T = 24\\ \\mathrm{h} \\times \\left(\\frac{r}{42\\,200\\ \\mathrm{km}}\\right)^{3/2}, \\qquad r = 6370\\ \\mathrm{km} + h.$$

> **Watch out.** The ground turns too: the time between passes is not the satellite's period.`,
    `赤道上的地面站随地球每天转一圈，就像一颗在地球半径处、周期 $T_0 = 24\\ \\mathrm{h}$ 的“卫星”。在赤道平面内运行的卫星，要比地面多转一圈（反向运行时二者合起来转一圈）才再次经过它正上方：

$$t = \\frac{TT_0}{T_0 - T}\\ \\text{（向东，}T < T_0\\text{）}, \\qquad t = \\frac{TT_0}{T_0 + T}\\ \\text{（向西）}.$$

卫星的周期 $T$ 由开普勒第三定律与同步轨道比较求得，同步轨道半径为 $42\\,200\\ \\mathrm{km}$，周期 $24\\ \\mathrm{h}$：

$$T = 24\\ \\mathrm{h} \\times \\left(\\frac{r}{42\\,200\\ \\mathrm{km}}\\right)^{3/2}, \\qquad r = 6370\\ \\mathrm{km} + h.$$

> **注意。** 地面也在转：两次经过正上方的时间间隔不等于卫星的周期。`,
  ),
  passCases,
  ([h, east]) => {
    const r = 6370 + h;
    const T = DAY * (r / R_GEO) ** 1.5;
    const time = east ? (T * DAY) / (DAY - T) : (T * DAY) / (DAY + T);
    return {
      prompt: t(
        `A satellite orbits ${east ? "eastwards, the way the Earth turns," : "westwards, against the Earth's spin,"} in the plane of the equator, $${qv(h, "km")}$ above the ground. How long passes between two of its passes over the same place on the equator? (Take the Earth's radius as $6370\\ \\mathrm{km}$, and a geostationary orbit as $42\\,200\\ \\mathrm{km}$ from the centre with a period of $24\\ \\mathrm{h}$.)`,
        `一颗卫星在赤道平面内${east ? "自西向东（与地球自转方向相同）" : "自东向西（与地球自转方向相反）"}运行，离地面 $${qv(h, "km")}$。它相邻两次经过赤道上同一地点正上方的时间间隔是多少？（地球半径取 $6370\\ \\mathrm{km}$，同步轨道半径取 $42\\,200\\ \\mathrm{km}$，周期 $24\\ \\mathrm{h}$。）`,
      ),
      answer: time,
      unit: "h",
      mistakes: [
        miss(
          T,
          "This is the satellite's period; the place on the ground has turned meanwhile.",
          "这是卫星的周期；在此期间地面上的那个地点也转动了。",
        ),
        miss(
          east ? (T * DAY) / (DAY + T) : (T * DAY) / (DAY - T),
          east
            ? "Orbiting with the Earth's spin, the satellite must gain a turn: subtract the rates."
            : "Orbiting against the spin, the turns add: add the rates.",
          east ? "与自转同向，卫星要多转一圈：角速度相减。" : "与自转反向，转过的圈数相加：角速度相加。",
        ),
      ],
      reason: t(
        `The orbit's radius is $r = 6370 + ${h} = ${sh(r, 4)}\\ \\mathrm{km}$, so its period is $T = 24 \\times \\left(\\frac{${sh(r, 4)}}{42\\,200}\\right)^{3/2} = ${qv(T, "h")}$. ${east ? "Moving with the ground, it must gain one turn" : "Moving against the ground, together they turn once"}:
$$t = \\frac{TT_0}{T_0 ${east ? "-" : "+"} T} = \\frac{${sh(T)} \\times 24}{24 ${east ? "-" : "+"} ${sh(T)}} = ${qv(time, "h")}.$$`,
        `轨道半径 $r = 6370 + ${h} = ${sh(r, 4)}\\ \\mathrm{km}$，周期 $T = 24 \\times \\left(\\frac{${sh(r, 4)}}{42\\,200}\\right)^{3/2} = ${qv(T, "h")}$。${east ? "与地面同向，卫星要多转一圈" : "与地面反向，二者合起来转一圈"}：
$$t = \\frac{TT_0}{T_0 ${east ? "-" : "+"} T} = \\frac{${sh(T)} \\times 24}{24 ${east ? "-" : "+"} ${sh(T)}} = ${qv(time, "h")}.$$`,
      ),
      check: t(
        `${east ? "It is a little longer" : "It is a little shorter"} than the period, $${qv(T, "h")}$, because the ground ${east ? "runs ahead of" : "comes to meet"} the satellite. ✓`,
        `它比卫星周期 $${qv(T, "h")}$ ${east ? "稍长" : "稍短"}，因为地面${east ? "在前面“跑开”" : "迎着卫星转来"}。✓`,
      ),
    };
  },
);

export const satellitesLiningUpAgain: TopicDef = {
  id: "satellites-lining-up-again",
  title: t("Satellites Lining Up Again", "卫星的“追及”与相遇"),
  summary: t(
    "Find when two satellites are next closest or first farthest apart, and how often a satellite passes over a place on the equator.",
    "求两颗卫星何时再次相距最近、何时第一次相距最远，以及卫星多久经过赤道上某地正上方一次。",
  ),
  strand: "mechanics",
  prerequisites: ["comparing-orbits"],
  encompasses: [],
  intro: t(
    "A faster inner satellite laps a slower outer one like a runner on a track. The times between their meetings follow from the difference of their angular velocities, and the same reasoning tells how often a satellite passes over a turning Earth.",
    "内侧较快的卫星像跑道上的运动员一样“套圈”外侧较慢的卫星。它们相遇的时间间隔由角速度之差决定；同样的道理也能求出卫星多久经过自转的地球上某地正上方一次。",
  ),
  knowledgePoints: [alignAgainKP, farthestKP, passOverKP],
};
