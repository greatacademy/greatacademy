import type { Figure, KnowledgePointDef, Problem, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { Q } from "@ga/subject-math";
import { graph, qty, quantityProblem, show, toQ } from "@ga/subject-physics";
import type { Case, Category, Situation } from "./sound.ts";
import { classify, fromBank, withCheck } from "./sound.ts";

/** fig pairs an SVG with its alt text in both languages. */
const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });
/** num reads a floating-point result as an exact Q to eight significant figures, so that tiny and huge values survive. */
const num = (x: number): Q => toQ(String(Number(x.toPrecision(8))));
const sh = (x: number, digits = 3): string => show(num(x), digits);
const qv = (x: number, unit: string, digits = 3): string => qty(num(x), unit, digits);
const miss = (x: number, en: string, zh: string) => ({ value: num(x), why: t(en, zh) });
const rad = (deg: number): number => (deg * Math.PI) / 180;
const deg = (r: number): number => (r * 180) / Math.PI;
const g = 9.8;
const takeG = t("Take $g = 9.8\\ \\mathrm{m/s^2}$.", "取 $g = 9.8\\ \\mathrm{m/s^2}$。");
/** tex writes the same formula in both languages. */
const tex = (s: string): Text => t(`$${s}$`, `$${s}$`);

/** Worked is one worked quantity problem: its prompt, answer, likely mistakes, the reasoning and the check. */
interface Worked {
  readonly prompt: Text;
  readonly answer: number;
  readonly unit: string;
  readonly mistakes?: readonly { readonly value: Q; readonly why: Text }[];
  readonly reason: Text;
  readonly check: Text;
  readonly figure?: Figure;
}

/** quantityKP makes a knowledge point that works the case the seed selects into a quantity problem. */
const quantityKP = <C>(id: string, title: Text, explanation: Text, cases: readonly C[], build: (c: C) => Worked): KnowledgePointDef => ({
  id,
  title,
  explanation,
  generate(rng): Problem {
    const w = build(rng.cycle(cases));
    const p = quantityProblem({
      prompt: w.prompt,
      answer: num(w.answer),
      unit: w.unit,
      ...(w.mistakes && { mistakes: w.mistakes }),
      solution: withCheck(w.reason, w.check),
    });
    return w.figure ? { ...p, figure: w.figure } : p;
  },
});

/** withT appends a sentence in both languages to a prompt. */
const withT = (a: Text, b: Text): Text => t(`${a.en} ${b.en}`, `${a["zh-CN"]}${b["zh-CN"]}`);

/** wrongs builds the wrong options of a bank item from formulas and their reasons. */
const wrongs = (...items: readonly [string, string, string][]) => items.map(([f, en, zh]) => ({ text: tex(f), why: t(en, zh) }));

// Linear and quadratic drag

const linearCases: readonly { m: number; b: number; time: number }[] = [
  { m: 0.5, b: 0.1, time: 3 },
  { m: 2, b: 0.5, time: 4 },
  { m: 0.2, b: 0.05, time: 2 },
  { m: 1, b: 0.4, time: 5 },
  { m: 0.05, b: 0.01, time: 1 },
  { m: 3, b: 1.2, time: 2 },
  { m: 0.8, b: 0.2, time: 6 },
  { m: 0.1, b: 0.04, time: 1.5 },
  { m: 4, b: 2, time: 1 },
  { m: 1.5, b: 0.3, time: 10 },
  { m: 0.3, b: 0.15, time: 0.5 },
  { m: 2.5, b: 0.25, time: 8 },
];

const linearKP = quantityKP(
  "speed-at-a-time-with-linear-drag",
  t("Speed at a time with linear drag", "线性阻力下某时刻的速度"),
  t(
    `A body dropped from rest against a drag force $bv$ obeys $m\\dfrac{dv}{dt} = mg - bv$. Separate the variables and integrate from $v = 0$ at $t = 0$:

$$v(t) = v_t\\left(1 - e^{-t/\\tau}\\right), \\qquad v_t = \\frac{mg}{b}, \\qquad \\tau = \\frac{m}{b}.$$

After one time constant $\\tau$ the body has reached $1 - e^{-1} \\approx 63\\%$ of its terminal speed, after $3\\tau$ about $95\\%$.

> **Watch out.** The speed approaches $v_t$ but never exceeds it, and it is always less than the speed $gt$ the body would have without drag.`,
    `从静止释放、受阻力 $bv$ 作用的物体满足 $m\\dfrac{dv}{dt} = mg - bv$。分离变量，从 $t = 0$ 时 $v = 0$ 开始积分：

$$v(t) = v_t\\left(1 - e^{-t/\\tau}\\right), \\qquad v_t = \\frac{mg}{b}, \\qquad \\tau = \\frac{m}{b}。$$

经过一个时间常量 $\\tau$，物体达到终极速度的 $1 - e^{-1} \\approx 63\\%$；经过 $3\\tau$，约达 $95\\%$。

> **注意。** 速度趋近 $v_t$ 但不会超过它，并且总小于没有阻力时的速度 $gt$。`,
  ),
  linearCases,
  ({ m, b, time }) => {
    const vt = (m * g) / b;
    const tau = m / b;
    const v = vt * (1 - Math.exp(-time / tau));
    return {
      prompt: withT(
        t(
          `A body of mass $${m}\\ \\mathrm{kg}$ is released from rest and falls against a drag force $bv$ with $b = ${b}\\ \\mathrm{kg/s}$. Find its speed $${time}\\ \\mathrm{s}$ after release.`,
          `质量为 $${m}\\ \\mathrm{kg}$ 的物体从静止释放，下落时受阻力 $bv$，$b = ${b}\\ \\mathrm{kg/s}$。求释放后 $${time}\\ \\mathrm{s}$ 时它的速度。`,
        ),
        takeG,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        miss(vt, "That is the terminal speed, reached only after a long time.", "这是终极速度，要经过很长时间才达到。"),
        miss(g * time, "That ignores the drag.", "这忽略了阻力。"),
        miss(vt * Math.exp(-time / tau), "The speed is vₜ(1 − e^(−t/τ)), not vₜe^(−t/τ).", "速度是 vₜ(1 − e^(−t/τ))，不是 vₜe^(−t/τ)。"),
      ],
      reason: t(
        `$v_t = \\dfrac{mg}{b} = ${qv(vt, "m/s")}$ and $\\tau = \\dfrac{m}{b} = ${qv(tau, "s")}$, so $v = ${sh(vt)}\\left(1 - e^{-${time}/${sh(tau)}}\\right) = ${qv(v, "m/s")}$.`,
        `$v_t = \\dfrac{mg}{b} = ${qv(vt, "m/s")}$，$\\tau = \\dfrac{m}{b} = ${qv(tau, "s")}$，所以 $v = ${sh(vt)}\\left(1 - e^{-${time}/${sh(tau)}}\\right) = ${qv(v, "m/s")}$。`,
      ),
      check: t(
        `$${sh(v)} < v_t = ${sh(vt)}$ and $${sh(v)} < gt = ${sh(g * time)}$. ✓`,
        `$${sh(v)} < v_t = ${sh(vt)}$，且 $${sh(v)} < gt = ${sh(g * time)}$。✓`,
      ),
    };
  },
);

const quadraticCases: readonly { name: Text; m: number; c: number }[] = [
  { name: t("A skydiver spread out", "张开身体的跳伞者"), m: 80, c: 0.25 },
  { name: t("A skydiver diving head first", "头朝下俯冲的跳伞者"), m: 75, c: 0.06 },
  { name: t("A hailstone", "一颗冰雹"), m: 0.005, c: 2.5e-5 },
  { name: t("A tennis ball", "一个网球"), m: 0.057, c: 0.0013 },
  { name: t("A table-tennis ball", "一个乒乓球"), m: 0.0027, c: 0.0005 },
  { name: t("A raindrop", "一滴雨"), m: 3.4e-5, c: 4.6e-6 },
  { name: t("A parachutist under an open canopy", "降落伞已打开的伞兵"), m: 90, c: 30 },
  { name: t("A baseball", "一个棒球"), m: 0.145, c: 0.0013 },
  { name: t("A falling cat", "一只下落的猫"), m: 4, c: 0.015 },
  { name: t("A dry leaf", "一片干树叶"), m: 0.002, c: 0.004 },
  { name: t("A golf ball", "一个高尔夫球"), m: 0.046, c: 0.0005 },
  { name: t("A coin falling flat", "平着下落的硬币"), m: 0.008, c: 0.0002 },
];

const quadraticKP = quantityKP(
  "terminal-speed-with-quadratic-drag",
  t("Terminal speed with quadratic drag", "二次阻力下的终极速度"),
  t(
    `For bodies larger than a few millimetres moving through air, drag grows with the square of the speed: $F = cv^2$, where $c = \\tfrac12 C_d\\rho A$ depends on the shape, the air and the cross-section. The body stops speeding up when drag equals weight:

$$cv_t^2 = mg \\quad\\Rightarrow\\quad v_t = \\sqrt{\\frac{mg}{c}}.$$

Linear drag $bv$ suits tiny or slow bodies such as dust and droplets in oil; quadratic drag suits balls, people and hailstones.

> **Watch out.** With quadratic drag the terminal speed grows as the square root of the weight: four times the mass, twice the terminal speed.`,
    `对在空气中运动、大于几毫米的物体，阻力与速度的平方成正比：$F = cv^2$，其中 $c = \\tfrac12 C_d\\rho A$ 取决于形状、空气和横截面积。当阻力等于重力时物体不再加速：

$$cv_t^2 = mg \\quad\\Rightarrow\\quad v_t = \\sqrt{\\frac{mg}{c}}。$$

线性阻力 $bv$ 适用于很小或很慢的物体，如尘埃和油中的液滴；二次阻力适用于球、人和冰雹。

> **注意。** 二次阻力下终极速度与重力的平方根成正比：质量变为四倍，终极速度变为两倍。`,
  ),
  quadraticCases,
  ({ name, m, c }) => {
    const vt = Math.sqrt((m * g) / c);
    return {
      prompt: withT(
        t(
          `${name.en} of mass $${sh(m)}\\ \\mathrm{kg}$ falls through air with a drag force $cv^2$, $c = ${sh(c)}\\ \\mathrm{kg/m}$. Find its terminal speed.`,
          `${name["zh-CN"]}质量为 $${sh(m)}\\ \\mathrm{kg}$，在空气中下落时受阻力 $cv^2$，$c = ${sh(c)}\\ \\mathrm{kg/m}$。求它的终极速度。`,
        ),
        takeG,
      ),
      answer: vt,
      unit: "m/s",
      mistakes: [
        miss((m * g) / c, "That is v², not v: take the square root.", "这是 v²，不是 v：要开平方。"),
        miss(Math.sqrt(m / c), "The weight is mg, not m.", "重力是 mg，不是 m。"),
      ],
      reason: t(
        `At terminal speed $cv_t^2 = mg$, so $v_t = \\sqrt{\\dfrac{mg}{c}} = \\sqrt{\\dfrac{${sh(m)} \\times 9.8}{${sh(c)}}} = ${qv(vt, "m/s")}$.`,
        `终极速度时 $cv_t^2 = mg$，所以 $v_t = \\sqrt{\\dfrac{mg}{c}} = \\sqrt{\\dfrac{${sh(m)} \\times 9.8}{${sh(c)}}} = ${qv(vt, "m/s")}$。`,
      ),
      check: t(
        `$cv_t^2 = ${sh(c)} \\times ${sh(vt)}^2 = ${sh(c * vt * vt)}\\ \\mathrm{N}$, the weight $mg = ${sh(m * g)}\\ \\mathrm{N}$. ✓`,
        `$cv_t^2 = ${sh(c)} \\times ${sh(vt)}^2 = ${sh(c * vt * vt)}\\ \\mathrm{N}$，等于重力 $mg = ${sh(m * g)}\\ \\mathrm{N}$。✓`,
      ),
    };
  },
);

const dragCategories: Record<"more" | "less" | "same", Category> = {
  more: {
    name: t("Greater than without drag", "比没有阻力时大"),
    not: t("Drag always opposes the velocity: which way does that push this quantity?", "阻力总与速度方向相反：它使这个量朝哪个方向变？"),
  },
  less: {
    name: t("Less than without drag", "比没有阻力时小"),
    not: t("Drag always opposes the velocity: which way does that push this quantity?", "阻力总与速度方向相反：它使这个量朝哪个方向变？"),
  },
  same: {
    name: t("The same as without drag", "与没有阻力时相同"),
    not: t("Drag acts all through the flight, so it does change this.", "阻力在整个飞行中都起作用，所以它确实会改变这个量。"),
  },
};

const dragCases: readonly Case<"more" | "less" | "same">[] = [
  {
    q: t(
      "A ball is thrown at 45° with and without air resistance at the same speed. How does its range with linear drag compare?",
      "以相同速度、45° 抛出一个球，分别有和没有空气阻力。线性阻力下它的射程怎样？",
    ),
    k: "less",
    reason: t(
      "Drag steadily takes away horizontal velocity, and the ball also spends less time in the air: the range is **less**.",
      "阻力不断减小水平速度，球在空中的时间也更短：射程**更小**。",
    ),
  },
  {
    q: t(
      "How does the greatest height of a projectile with linear drag compare with the same throw in a vacuum?",
      "有线性阻力时抛体的最大高度与真空中同样的抛射相比怎样？",
    ),
    k: "less",
    reason: t(
      "On the way up drag points down, adding to gravity, so the ball stops rising sooner: the height is **less**.",
      "上升时阻力向下，与重力相加，球更早停止上升：高度**更小**。",
    ),
  },
  {
    q: t(
      "A ball is released from rest in air with linear drag. How does the size of its acceleration at the instant of release compare with g?",
      "在有线性阻力的空气中从静止释放一个球。释放瞬间它的加速度大小与 g 相比怎样？",
    ),
    k: "same",
    reason: t(
      "Linear drag is bv, and at the instant of release v = 0, so there is no drag yet: the acceleration is **the same**, g.",
      "线性阻力是 bv，释放瞬间 v = 0，还没有阻力：加速度**相同**，为 g。",
    ),
  },
  {
    q: t(
      "At the highest point of a slanting throw with linear drag, how does the vertical part of the acceleration compare with g?",
      "有线性阻力的斜抛运动中，在最高点加速度的竖直分量与 g 相比怎样？",
    ),
    k: "same",
    reason: t(
      "At the top the velocity is horizontal, so the drag is horizontal too and has no vertical part: the vertical acceleration is **the same**, g.",
      "最高点速度水平，阻力也水平，没有竖直分量：竖直加速度**相同**，为 g。",
    ),
  },
  {
    q: t(
      "How does the horizontal velocity at the top of the path compare with the no-drag case?",
      "在路径最高点的水平速度与没有阻力时相比怎样？",
    ),
    k: "less",
    reason: t(
      "Without drag the horizontal velocity never changes; with drag it has been decreasing since launch: it is **less**.",
      "没有阻力时水平速度不变；有阻力时它从抛出起一直在减小：**更小**。",
    ),
  },
  {
    q: t(
      "How steeply does a projectile with drag come down, compared with the angle at which the same throw lands in a vacuum?",
      "有阻力的抛体落地时的倾斜程度与真空中同样抛射的落地角相比怎样？",
    ),
    k: "more",
    reason: t(
      "Drag has eaten most of the horizontal velocity by the end, so the path bends down: the descent is **steeper**, its angle greater.",
      "到最后阻力已消耗掉大部分水平速度，路径向下弯：下落**更陡**，角度更大。",
    ),
  },
  {
    q: t(
      "How does the size of a projectile's acceleration just after launch compare with the no-drag case?",
      "刚抛出时抛体加速度的大小与没有阻力时相比怎样？",
    ),
    k: "more",
    reason: t(
      "Just after launch drag points back and down, at an angle to gravity but partly along it: the total acceleration is **greater** than g.",
      "刚抛出时阻力指向后下方，与重力成一角度但有一部分与重力同向：总加速度**大于** g。",
    ),
  },
  {
    q: t(
      "At the top of its path, how does the size of the acceleration of a projectile with drag compare with g?",
      "在路径最高点，有阻力的抛体的加速度大小与 g 相比怎样？",
    ),
    k: "more",
    reason: t(
      "At the top the velocity is horizontal, so drag is horizontal and at right angles to gravity: the acceleration is √(g² + (bv/m)²), **greater** than g.",
      "在最高点速度水平，阻力也水平，与重力垂直：加速度为 √(g² + (bv/m)²)，**大于** g。",
    ),
  },
  {
    q: t(
      "How does the launch angle that gives the longest range with drag compare with the 45° of a vacuum?",
      "有阻力时射程最远的抛射角与真空中的 45° 相比怎样？",
    ),
    k: "less",
    reason: t(
      "A high throw spends long in the air losing speed to drag, so flatter throws pay off: the best angle is **less** than 45°.",
      "抛得高在空中时间长，被阻力消耗的速度多，所以平一些更有利：最佳角度**小于** 45°。",
    ),
  },
  {
    q: t(
      "On the way down, how does the size of the vertical acceleration of a projectile with drag compare with g?",
      "下落过程中，有阻力的抛体竖直加速度的大小与 g 相比怎样？",
    ),
    k: "less",
    reason: t(
      "Falling, the drag has an upward part opposing gravity, so the downward acceleration is **less** than g.",
      "下落时阻力有向上的分量与重力相反，所以向下的加速度**小于** g。",
    ),
  },
  {
    q: t(
      "On the way up, how does the size of the vertical acceleration of a projectile with drag compare with g?",
      "上升过程中，有阻力的抛体竖直加速度的大小与 g 相比怎样？",
    ),
    k: "more",
    reason: t(
      "Rising, the drag has a downward part that adds to gravity: the vertical acceleration is **greater** than g.",
      "上升时阻力有向下的分量，与重力相加：竖直加速度**大于** g。",
    ),
  },
  {
    q: t(
      "A ball is thrown straight up in air with linear drag. How does the size of its acceleration at the very top, where it stops for an instant, compare with g?",
      "在有线性阻力的空气中竖直上抛一个球。在最高点它瞬时停下，此时加速度大小与 g 相比怎样？",
    ),
    k: "same",
    reason: t(
      "At the top v = 0, so the drag bv is zero and only gravity acts: the acceleration is **the same**, g.",
      "最高点 v = 0，阻力 bv 为零，只有重力：加速度**相同**，为 g。",
    ),
  },
];

const projectileDragKP: KnowledgePointDef = {
  id: "drag-on-a-projectile",
  title: t("How drag changes a projectile", "阻力如何改变抛体运动"),
  explanation: t(
    `With linear drag the horizontal and vertical motions separate: $m\\dot v_x = -bv_x$ and $m\\dot v_y = -mg - bv_y$. The horizontal velocity decays as $v_{x0}e^{-t/\\tau}$, so the ball can never travel more than $v_{x0}\\tau$ sideways, and the path is no longer a parabola: it rises less high and falls more steeply than it climbed.

Reason from the direction of the drag force: it is always opposite to the velocity. Going up, it adds to gravity; coming down, it opposes it; at the top, it is horizontal. Where the velocity is zero, linear drag $bv$ is zero too, and only gravity acts.

> **Watch out.** Drag always takes kinetic energy away, so the ball lands slower than it was thrown; and the best angle for range is below 45°.`,
    `有线性阻力时，水平运动和竖直运动可以分开：$m\\dot v_x = -bv_x$，$m\\dot v_y = -mg - bv_y$。水平速度按 $v_{x0}e^{-t/\\tau}$ 衰减，所以球在水平方向最远不超过 $v_{x0}\\tau$；路径也不再是抛物线：它升得更低，下落比上升更陡。

从阻力的方向推理：它总与速度方向相反。上升时它与重力相加，下落时与重力相反，在最高点它沿水平方向。速度为零处，线性阻力 $bv$ 也为零，只有重力作用。

> **注意。** 阻力总在消耗动能，所以球落地时比抛出时慢；射程最远的角度小于 45°。`,
  ),
  generate: (rng) =>
    classify(rng, dragCategories, dragCases, t("Ask which way the drag points at that moment. ✓", "问一问那一刻阻力指向哪里。✓")),
};

/** linearAndQuadraticDrag is the topic of motion against drag that grows with the speed or its square. */
export const linearAndQuadraticDrag: TopicDef = {
  id: "linear-and-quadratic-drag",
  title: t("Linear and Quadratic Drag", "线性阻力与二次阻力"),
  summary: t(
    "Find the speed v = vₜ(1 − e^(−t/τ)) of a body falling with linear drag, the terminal speed √(mg/c) with quadratic drag, and tell how drag changes the path of a projectile.",
    "求线性阻力下下落物体的速度 v = vₜ(1 − e^(−t/τ))、二次阻力下的终极速度 √(mg/c)，并判断阻力如何改变抛体的路径。",
  ),
  strand: "mechanics",
  prerequisites: ["motion-with-drag"],
  encompasses: [{ topic: "motion-with-drag", weight: 0.2 }],
  intro: t(
    `Newtonian mechanics in the textbook usually leaves out the air. Put it back and the equations change: the force now depends on the velocity, and the motion is found by solving a differential equation.

Small, slow bodies feel drag proportional to the speed; balls, people and raindrops feel drag proportional to its square.

In this lesson we solve both cases and see how drag reshapes the flight of a projectile.`,
    `教科书中的牛顿力学通常不考虑空气。把空气加回来，方程就变了：力现在与速度有关，运动要通过解微分方程得到。

小而慢的物体受到的阻力与速度成正比；球、人和雨滴受到的阻力与速度的平方成正比。

这节课求解这两种情况，并看阻力怎样改变抛体的飞行。`,
  ),
  knowledgePoints: [linearKP, quadraticKP, projectileDragKP],
};

// Rockets and variable mass

const rocketCases: readonly { u: number; m0: number; mf: number }[] = [
  { u: 2500, m0: 500, mf: 200 },
  { u: 3000, m0: 120, mf: 40 },
  { u: 4400, m0: 1000, mf: 250 },
  { u: 2000, m0: 80, mf: 50 },
  { u: 3500, m0: 2000, mf: 400 },
  { u: 4500, m0: 300, mf: 100 },
  { u: 2800, m0: 650, mf: 130 },
  { u: 3200, m0: 50, mf: 30 },
  { u: 1800, m0: 10, mf: 4 },
  { u: 4000, m0: 900, mf: 120 },
  { u: 2600, m0: 150, mf: 90 },
  { u: 3800, m0: 720, mf: 180 },
];

const rocketKP = quantityKP(
  "the-rocket-equation",
  t("The rocket equation", "火箭方程"),
  t(
    `A rocket of mass $m$ throws out exhaust at speed $u$ relative to itself. In a time $dt$ it loses mass $-dm$ and, with no outside force, momentum conservation gives $m\\,dv = -u\\,dm$. Integrate from the starting mass $m_0$ to the final mass $m$:

$$\\Delta v = u\\ln\\frac{m_0}{m}.$$

This is Tsiolkovsky's rocket equation. Only the exhaust speed and the mass ratio matter, not how fast the fuel is burned.

> **Watch out.** The logarithm is natural, and the ratio is starting mass over final mass; doubling the fuel does not double the speed.`,
    `质量为 $m$ 的火箭以相对自身的速度 $u$ 喷出燃气。在时间 $dt$ 内它失去质量 $-dm$；没有外力时，由动量守恒得 $m\\,dv = -u\\,dm$。从初始质量 $m_0$ 积分到末质量 $m$：

$$\\Delta v = u\\ln\\frac{m_0}{m}。$$

这就是齐奥尔科夫斯基火箭方程。只有喷气速度和质量比起作用，与燃料燃烧的快慢无关。

> **注意。** 对数是自然对数，比值是初始质量比末质量；燃料加倍，速度并不加倍。`,
  ),
  rocketCases,
  ({ u, m0, mf }) => {
    const dv = u * Math.log(m0 / mf);
    return {
      prompt: t(
        `A rocket in deep space, far from any planet, has mass $${m0}\\ \\mathrm{t}$ with its fuel and $${mf}\\ \\mathrm{t}$ when the fuel is gone. Its exhaust leaves at $${u}\\ \\mathrm{m/s}$ relative to the rocket. Starting from rest, what speed does it reach when it has burned all its fuel?`,
        `一枚远离任何行星的太空火箭，带燃料时质量为 $${m0}\\ \\mathrm{t}$，燃料耗尽时为 $${mf}\\ \\mathrm{t}$。燃气相对火箭以 $${u}\\ \\mathrm{m/s}$ 喷出。从静止开始，烧完全部燃料时它的速度是多少？`,
      ),
      answer: dv,
      unit: "m/s",
      mistakes: [
        miss(
          (u * (m0 - mf)) / mf,
          "Momentum is conserved bit by bit as the mass falls: integrate to get a logarithm.",
          "质量减小过程中动量逐步守恒：积分得到的是对数。",
        ),
        miss(u * Math.log10(m0 / mf), "Use the natural logarithm.", "要用自然对数。"),
        miss(
          (u * (m0 - mf)) / m0,
          "Momentum is conserved bit by bit as the mass falls: integrate to get a logarithm.",
          "质量减小过程中动量逐步守恒：积分得到的是对数。",
        ),
      ],
      reason: t(
        `$\\Delta v = u\\ln\\dfrac{m_0}{m} = ${u}\\ln\\dfrac{${m0}}{${mf}} = ${qv(dv, "m/s")}$.`,
        `$\\Delta v = u\\ln\\dfrac{m_0}{m} = ${u}\\ln\\dfrac{${m0}}{${mf}} = ${qv(dv, "m/s")}$。`,
      ),
      check: t(
        `$e^{\\Delta v/u} = e^{${sh(dv / u)}} = ${sh(Math.exp(dv / u))}$, the mass ratio $${m0}/${mf}$. ✓`,
        `$e^{\\Delta v/u} = e^{${sh(dv / u)}} = ${sh(Math.exp(dv / u))}$，即质量比 $${m0}/${mf}$。✓`,
      ),
    };
  },
);

const fuelCases: readonly { m0: number; u: number; dv: number }[] = [
  { m0: 1000, u: 3000, dv: 1500 },
  { m0: 500, u: 2500, dv: 2000 },
  { m0: 2400, u: 4400, dv: 3000 },
  { m0: 80, u: 2000, dv: 500 },
  { m0: 12000, u: 3500, dv: 1200 },
  { m0: 300, u: 4500, dv: 4500 },
  { m0: 650, u: 2800, dv: 800 },
  { m0: 40, u: 3200, dv: 2500 },
  { m0: 7500, u: 3000, dv: 6000 },
  { m0: 150, u: 2200, dv: 300 },
  { m0: 920, u: 4000, dv: 2400 },
  { m0: 5000, u: 3300, dv: 1000 },
];

const fuelKP = quantityKP(
  "fuel-for-a-speed-change",
  t("The fuel for a speed change", "改变速度所需的燃料"),
  t(
    `Turn the rocket equation round to find how much of the starting mass must be fuel:

$$\\frac{m}{m_0} = e^{-\\Delta v/u}, \\qquad m_{\\text{fuel}} = m_0 - m = m_0\\left(1 - e^{-\\Delta v/u}\\right).$$

A speed change equal to the exhaust speed burns $1 - e^{-1} \\approx 63\\%$ of the starting mass; twice the exhaust speed, $86\\%$. That is why rockets are mostly fuel, and why they drop empty stages.

> **Watch out.** The fuel is the mass that is burned, $m_0 - m$, not the mass $m$ that is left.`,
    `把火箭方程倒过来，可求出初始质量中有多少必须是燃料：

$$\\frac{m}{m_0} = e^{-\\Delta v/u}, \\qquad m_{\\text{燃料}} = m_0 - m = m_0\\left(1 - e^{-\\Delta v/u}\\right)。$$

速度改变量等于喷气速度时，要烧掉初始质量的 $1 - e^{-1} \\approx 63\\%$；等于喷气速度的两倍时，要烧掉 $86\\%$。所以火箭大部分是燃料，并且要抛掉空的级。

> **注意。** 燃料是烧掉的质量 $m_0 - m$，不是剩下的质量 $m$。`,
  ),
  fuelCases,
  ({ m0, u, dv }) => {
    const mf = m0 * Math.exp(-dv / u);
    const fuel = m0 - mf;
    return {
      prompt: t(
        `A spacecraft of total mass $${m0}\\ \\mathrm{kg}$ must change its speed by $${dv}\\ \\mathrm{m/s}$ with an engine whose exhaust speed is $${u}\\ \\mathrm{m/s}$. How much fuel does it burn?`,
        `总质量为 $${m0}\\ \\mathrm{kg}$ 的航天器要用喷气速度为 $${u}\\ \\mathrm{m/s}$ 的发动机把速度改变 $${dv}\\ \\mathrm{m/s}$。它要烧掉多少燃料？`,
      ),
      answer: fuel,
      unit: "kg",
      mistakes: [
        miss(mf, "That is the mass left, not the fuel burned.", "这是剩下的质量，不是烧掉的燃料。"),
        miss((m0 * dv) / u, "The mass falls exponentially with Δv/u, not in proportion to it.", "质量随 Δv/u 按指数减小，不是成正比。"),
      ],
      reason: t(
        `$m = m_0e^{-\\Delta v/u} = ${m0}e^{-${dv}/${u}} = ${qv(mf, "kg")}$, so the fuel is $${m0} - ${sh(mf)} = ${qv(fuel, "kg")}$.`,
        `$m = m_0e^{-\\Delta v/u} = ${m0}e^{-${dv}/${u}} = ${qv(mf, "kg")}$，所以燃料为 $${m0} - ${sh(mf)} = ${qv(fuel, "kg")}$。`,
      ),
      check: t(
        `$u\\ln\\dfrac{m_0}{m} = ${u}\\ln\\dfrac{${m0}}{${sh(mf)}} = ${sh(u * Math.log(m0 / mf))}\\ \\mathrm{m/s}$. ✓`,
        `$u\\ln\\dfrac{m_0}{m} = ${u}\\ln\\dfrac{${m0}}{${sh(mf)}} = ${sh(u * Math.log(m0 / mf))}\\ \\mathrm{m/s}$。✓`,
      ),
    };
  },
);

const thrustCases: readonly { u: number; rate: number; m0: number }[] = [
  { u: 2500, rate: 12, m0: 2000 },
  { u: 3000, rate: 50, m0: 10000 },
  { u: 2200, rate: 5, m0: 800 },
  { u: 4000, rate: 300, m0: 80000 },
  { u: 2600, rate: 2, m0: 300 },
  { u: 3300, rate: 1000, m0: 250000 },
  { u: 2800, rate: 25, m0: 4500 },
  { u: 3500, rate: 8, m0: 1800 },
  { u: 2000, rate: 0.5, m0: 60 },
  { u: 4400, rate: 450, m0: 120000 },
  { u: 3100, rate: 120, m0: 22000 },
  { u: 2400, rate: 40, m0: 6000 },
];

const thrustKP = quantityKP(
  "thrust-and-launch-acceleration",
  t("Thrust and the acceleration at launch", "推力与起飞加速度"),
  t(
    `Each second a rocket throws out a mass $\\mu = |dm/dt|$ of exhaust at speed $u$, giving it momentum $\\mu u$ per second. The reaction on the rocket is the **thrust**:

$$F = u\\mu.$$

Launched straight up from the ground, the rocket also has its weight. Its acceleration at the start is

$$a = \\frac{u\\mu - m_0g}{m_0}.$$

As the fuel burns $m$ falls, so with steady thrust the acceleration grows during the flight.

> **Watch out.** Subtract the weight on a vertical launch: if $u\\mu < m_0g$ the rocket does not leave the pad.`,
    `火箭每秒以速度 $u$ 喷出质量 $\\mu = |dm/dt|$ 的燃气，每秒给燃气动量 $\\mu u$。燃气对火箭的反作用力就是**推力**：

$$F = u\\mu。$$

从地面竖直发射时，火箭还受重力。起飞时它的加速度为

$$a = \\frac{u\\mu - m_0g}{m_0}。$$

燃料燃烧使 $m$ 减小，所以推力不变时加速度在飞行中不断增大。

> **注意。** 竖直发射时要减去重力：若 $u\\mu < m_0g$，火箭离不开发射台。`,
  ),
  thrustCases,
  ({ u, rate, m0 }) => {
    const F = u * rate;
    const a = (F - m0 * g) / m0;
    return {
      prompt: withT(
        t(
          `A rocket of mass $${m0}\\ \\mathrm{kg}$ stands on its pad. Its engine burns $${rate}\\ \\mathrm{kg/s}$ of fuel with an exhaust speed of $${u}\\ \\mathrm{m/s}$. Find its acceleration as it lifts off vertically.`,
          `质量为 $${m0}\\ \\mathrm{kg}$ 的火箭立在发射台上。发动机每秒烧掉 $${rate}\\ \\mathrm{kg}$ 燃料，喷气速度为 $${u}\\ \\mathrm{m/s}$。求它竖直起飞时的加速度。`,
        ),
        takeG,
      ),
      answer: a,
      unit: "m/s^2",
      mistakes: [
        miss(F / m0, "On a vertical launch the weight also acts: subtract g.", "竖直发射时还有重力：要减去 g。"),
        miss((F + m0 * g) / m0, "The weight pulls down, against the thrust.", "重力向下，与推力方向相反。"),
      ],
      reason: t(
        `The thrust is $F = u\\mu = ${u} \\times ${rate} = ${qv(F, "N")}$ and the weight $m_0g = ${qv(m0 * g, "N")}$, so $a = \\dfrac{${sh(F)} - ${sh(m0 * g)}}{${m0}} = ${qv(a, "m/s^2")}$.`,
        `推力 $F = u\\mu = ${u} \\times ${rate} = ${qv(F, "N")}$，重力 $m_0g = ${qv(m0 * g, "N")}$，所以 $a = \\dfrac{${sh(F)} - ${sh(m0 * g)}}{${m0}} = ${qv(a, "m/s^2")}$。`,
      ),
      check: t(
        `$m_0(a + g) = ${m0} \\times ${sh(a + g)} = ${sh(m0 * (a + g))}\\ \\mathrm{N}$, the thrust. ✓`,
        `$m_0(a + g) = ${m0} \\times ${sh(a + g)} = ${sh(m0 * (a + g))}\\ \\mathrm{N}$，等于推力。✓`,
      ),
    };
  },
);

/** rocketsAndVariableMass is the topic of bodies whose mass changes as they move: the rocket equation, fuel and thrust. */
export const rocketsAndVariableMass: TopicDef = {
  id: "rockets-and-variable-mass",
  title: t("Rockets and Variable Mass", "火箭与变质量问题"),
  summary: t(
    "Find a rocket's speed change Δv = u ln(m₀/m), the fuel needed for a speed change, and the thrust uμ and acceleration at launch.",
    "求火箭的速度改变量 Δv = u ln(m₀/m)、改变速度所需的燃料，以及推力 uμ 和起飞加速度。",
  ),
  strand: "mechanics",
  prerequisites: ["impulse-by-integration"],
  encompasses: [{ topic: "impulse-by-integration", weight: 0.2 }],
  intro: t(
    `A rocket has nothing to push against in space. It moves forward by throwing part of itself backwards, so its mass keeps changing as it speeds up.

F = ma does not apply directly to such a body, but momentum conservation does, one small burst of exhaust at a time. Adding up the bursts gives one of the most important equations of spaceflight.

In this lesson we derive the rocket equation and use it to find speeds, fuel and thrust.`,
    `火箭在太空中没有可以推的东西。它把自身的一部分向后抛出而前进，所以加速时质量一直在变。

F = ma 不能直接用于这样的物体，但动量守恒可以，每次一小股燃气。把这些小股加起来，就得到航天中最重要的方程之一。

这节课推导火箭方程，并用它求速度、燃料和推力。`,
  ),
  knowledgePoints: [rocketKP, fuelKP, thrustKP],
};

// Regimes of damping

const w0Fig = 2 * Math.PI;
const underCurve = (time: number): number => {
  const gm = 0.12 * w0Fig;
  const wd = Math.sqrt(w0Fig * w0Fig - gm * gm);
  return Math.exp(-gm * time) * (Math.cos(wd * time) + (gm / wd) * Math.sin(wd * time));
};
const criticalCurve = (time: number): number => (1 + w0Fig * time) * Math.exp(-w0Fig * time);
const overCurve = (time: number): number => {
  const gm = 3 * w0Fig;
  const s = Math.sqrt(gm * gm - w0Fig * w0Fig);
  const r1 = -gm + s;
  const r2 = -gm - s;
  return (-r2 * Math.exp(r1 * time) + r1 * Math.exp(r2 * time)) / (r1 - r2);
};
const sample = (f: (x: number) => number, xMax: number): [number, number][] =>
  Array.from({ length: 401 }, (_, i) => {
    const x = (xMax * i) / 400;
    return [x, f(x)];
  });

const regimesFigure = fig(
  graph({ xMax: 2.5, xStep: 0.25, yMin: -1, yMax: 1, yStep: 0.25, xName: "t/s", yName: "x/x₀", xLabelEvery: 2, yLabelEvery: 4 }, [
    { kind: "line", points: sample(underCurve, 2.5), accent: true },
    { kind: "line", points: sample(criticalCurve, 2.5) },
    { kind: "line", points: sample(overCurve, 2.5), dashed: true },
    { kind: "label", at: [1.0, 0.5], text: "γ &lt; ω₀", dir: "ne" },
    { kind: "label", at: [1.32, 0.02], text: "γ = ω₀", dir: "ne" },
    { kind: "label", at: [0.55, 0.66], text: "γ > ω₀", dir: "ne" },
  ]),
  "Displacement against time for an oscillator released from rest in three cases: an underdamped curve that oscillates with a shrinking amplitude, a critically damped curve that returns fastest without crossing zero, and an overdamped curve that creeps back slowly.",
  "从静止释放的振子在三种情况下的位移—时间图像：欠阻尼曲线振幅逐渐减小地振动，临界阻尼曲线最快地回到零而不越过零，过阻尼曲线缓慢地爬回零。",
);

type Regime = "under" | "critical" | "over";
const regimeCategories: Record<Regime, Category> = {
  under: {
    name: t("Underdamped", "欠阻尼"),
    not: t("Compare b² with 4km: underdamped needs b² < 4km.", "比较 b² 与 4km：欠阻尼要求 b² < 4km。"),
  },
  critical: {
    name: t("Critically damped", "临界阻尼"),
    not: t("Critical damping needs b² exactly equal to 4km.", "临界阻尼要求 b² 恰好等于 4km。"),
  },
  over: {
    name: t("Overdamped", "过阻尼"),
    not: t("Compare b² with 4km: overdamped needs b² > 4km.", "比较 b² 与 4km：过阻尼要求 b² > 4km。"),
  },
};

const regimeNumbers: readonly { m: number; k: number; b: number }[] = [
  { m: 1, k: 100, b: 2 },
  { m: 1, k: 4, b: 4 },
  { m: 0.2, k: 5, b: 10 },
  { m: 0.5, k: 8, b: 4 },
  { m: 2, k: 50, b: 30 },
  { m: 2, k: 18, b: 12 },
  { m: 0.1, k: 40, b: 0.5 },
  { m: 4, k: 9, b: 15 },
  { m: 0.25, k: 16, b: 4 },
  { m: 3, k: 300, b: 20 },
  { m: 0.5, k: 2, b: 3 },
  { m: 1.5, k: 6, b: 6 },
];

const regimeCases: readonly Case<Regime>[] = regimeNumbers.map(({ m, k, b }) => {
  const b2 = b * b;
  const fourKm = 4 * k * m;
  const kind: Regime = b2 < fourKm - 1e-9 ? "under" : b2 > fourKm + 1e-9 ? "over" : "critical";
  const rel = kind === "under" ? "<" : kind === "over" ? ">" : "=";
  const word = { under: ["underdamped", "欠阻尼"], critical: ["critically damped", "临界阻尼"], over: ["overdamped", "过阻尼"] }[kind];
  return {
    q: t(
      `A mass $m = ${m}\\ \\mathrm{kg}$ on a spring of stiffness $k = ${k}\\ \\mathrm{N/m}$ moves against a damping force $-bv$ with $b = ${b}\\ \\mathrm{kg/s}$. How is it damped?`,
      `质量 $m = ${m}\\ \\mathrm{kg}$ 的物体连在劲度系数 $k = ${k}\\ \\mathrm{N/m}$ 的弹簧上，受阻尼力 $-bv$，$b = ${b}\\ \\mathrm{kg/s}$。它是哪种阻尼？`,
    ),
    k: kind,
    reason: t(
      `$b^2 = ${sh(b2)}$ and $4km = ${sh(fourKm)}$, so $b^2 ${rel} 4km$: the oscillator is **${word[0]}**.`,
      `$b^2 = ${sh(b2)}$，$4km = ${sh(fourKm)}$，所以 $b^2 ${rel} 4km$：振子是**${word[1]}**。`,
    ),
  };
});

const regimesKP: KnowledgePointDef = {
  id: "classifying-damping",
  title: t("Underdamped, critically damped and overdamped", "欠阻尼、临界阻尼与过阻尼"),
  explanation: t(
    `The damped oscillator obeys $m\\ddot x + b\\dot x + kx = 0$, or $\\ddot x + 2\\gamma\\dot x + \\omega_0^2x = 0$ with $\\gamma = \\dfrac{b}{2m}$ and $\\omega_0 = \\sqrt{k/m}$. Trying $x = e^{rt}$ gives $r = -\\gamma \\pm \\sqrt{\\gamma^2 - \\omega_0^2}$, and the sign under the root decides the motion:

- $\\gamma < \\omega_0$, that is $b^2 < 4km$: **underdamped**, an oscillation whose amplitude decays as $e^{-\\gamma t}$;
- $\\gamma = \\omega_0$, $b^2 = 4km$: **critically damped**, $x = (A + Bt)e^{-\\gamma t}$, the fastest return without overshooting;
- $\\gamma > \\omega_0$, $b^2 > 4km$: **overdamped**, a sum of two decaying exponentials, a slow creep back.

> **Watch out.** More damping is not always a faster return: an overdamped system is slower than a critically damped one.`,
    `阻尼振子满足 $m\\ddot x + b\\dot x + kx = 0$，即 $\\ddot x + 2\\gamma\\dot x + \\omega_0^2x = 0$，其中 $\\gamma = \\dfrac{b}{2m}$，$\\omega_0 = \\sqrt{k/m}$。设 $x = e^{rt}$，得 $r = -\\gamma \\pm \\sqrt{\\gamma^2 - \\omega_0^2}$，根号下的符号决定运动：

- $\\gamma < \\omega_0$，即 $b^2 < 4km$：**欠阻尼**，振幅按 $e^{-\\gamma t}$ 衰减的振动；
- $\\gamma = \\omega_0$，$b^2 = 4km$：**临界阻尼**，$x = (A + Bt)e^{-\\gamma t}$，不越过平衡位置而最快地回来；
- $\\gamma > \\omega_0$，$b^2 > 4km$：**过阻尼**，两个衰减指数之和，缓慢地爬回来。

> **注意。** 阻尼越大不一定回得越快：过阻尼系统比临界阻尼系统慢。`,
  ),
  generate: (rng): Problem => ({
    ...classify(
      rng,
      regimeCategories,
      regimeCases,
      t("The three curves in the graph show the three cases. ✓", "图中三条曲线表示这三种情况。✓"),
    ),
    figure: regimesFigure,
  }),
};

const criticalCases: readonly { name: Text; m: number; k: number }[] = [
  { name: t("A car's suspension carries", "汽车悬架承载"), m: 350, k: 25000 },
  { name: t("A door closer moves a door of effective mass", "闭门器带动有效质量为"), m: 12, k: 30 },
  { name: t("A galvanometer needle has an effective mass of", "电流计指针的有效质量为"), m: 0.002, k: 0.08 },
  { name: t("A balance pan has a mass of", "天平秤盘的质量为"), m: 0.15, k: 60 },
  { name: t("A shock absorber on a motorcycle carries", "摩托车减震器承载"), m: 120, k: 18000 },
  { name: t("A recoil spring holds a gun barrel of mass", "复进簧连着质量为"), m: 40, k: 9000 },
  { name: t("A laboratory trolley of mass", "实验小车质量为"), m: 0.8, k: 20 },
  { name: t("A seismometer mass of", "地震仪的质量块为"), m: 1.5, k: 6 },
  { name: t("A loudspeaker cone of mass", "扬声器纸盆质量为"), m: 0.01, k: 1500 },
  { name: t("A truck cab sits with mass", "卡车驾驶室质量为"), m: 900, k: 40000 },
  { name: t("A bathroom scale platform of mass", "体重秤的台面质量为"), m: 0.5, k: 2000 },
  { name: t("A mountain-bike fork carries", "山地车前叉承载"), m: 45, k: 12000 },
];

const criticalKP = quantityKP(
  "critical-damping-constant",
  t("The critical damping constant", "临界阻尼系数"),
  t(
    `The border between oscillating and not oscillating is $\\gamma = \\omega_0$, that is $\\dfrac{b}{2m} = \\sqrt{\\dfrac{k}{m}}$:

$$b_c = 2\\sqrt{km}.$$

Engineers aim close to $b_c$ when a system must settle quickly without bouncing: car suspensions, door closers, the needles of meters.

> **Watch out.** The factor 2 comes from $\\gamma = b/2m$; and $b_c$ grows as the square root of both $k$ and $m$.`,
    `振动与不振动的分界是 $\\gamma = \\omega_0$，即 $\\dfrac{b}{2m} = \\sqrt{\\dfrac{k}{m}}$：

$$b_c = 2\\sqrt{km}。$$

当系统必须很快稳定而不来回弹跳时，工程师把阻尼设计得接近 $b_c$：汽车悬架、闭门器、仪表指针。

> **注意。** 因子 2 来自 $\\gamma = b/2m$；$b_c$ 与 $k$ 和 $m$ 的平方根都成正比。`,
  ),
  criticalCases,
  ({ name, m, k }) => {
    const bc = 2 * Math.sqrt(k * m);
    return {
      prompt: t(
        `${name.en} $${m}\\ \\mathrm{kg}$ on a spring of stiffness $${k}\\ \\mathrm{N/m}$. What damping constant $b$ makes it critically damped?`,
        `${name["zh-CN"]} $${m}\\ \\mathrm{kg}$，弹簧劲度系数为 $${k}\\ \\mathrm{N/m}$。阻尼系数 $b$ 为多大时它恰为临界阻尼？`,
      ),
      answer: bc,
      unit: "kg/s",
      mistakes: [
        miss(
          Math.sqrt(k * m),
          "Critical damping is γ = ω₀ with γ = b/2m, so b = 2√(km).",
          "临界阻尼是 γ = ω₀，而 γ = b/2m，所以 b = 2√(km)。",
        ),
        miss(2 * Math.sqrt(k / m), "That is 2ω₀; b = 2mω₀ = 2√(km).", "这是 2ω₀；b = 2mω₀ = 2√(km)。"),
      ],
      reason: t(
        `$b_c = 2\\sqrt{km} = 2\\sqrt{${k} \\times ${m}} = ${qv(bc, "kg/s")}$.`,
        `$b_c = 2\\sqrt{km} = 2\\sqrt{${k} \\times ${m}} = ${qv(bc, "kg/s")}$。`,
      ),
      check: t(
        `$\\gamma = \\dfrac{b_c}{2m} = ${sh(bc / (2 * m))}\\ \\mathrm{s^{-1}}$ and $\\omega_0 = \\sqrt{k/m} = ${sh(Math.sqrt(k / m))}\\ \\mathrm{s^{-1}}$: equal. ✓`,
        `$\\gamma = \\dfrac{b_c}{2m} = ${sh(bc / (2 * m))}\\ \\mathrm{s^{-1}}$，$\\omega_0 = \\sqrt{k/m} = ${sh(Math.sqrt(k / m))}\\ \\mathrm{s^{-1}}$：相等。✓`,
      ),
    };
  },
);

const dampedFreqCases: readonly { m: number; k: number; b: number }[] = [
  { m: 1, k: 100, b: 12 },
  { m: 0.5, k: 50, b: 6 },
  { m: 2, k: 200, b: 30 },
  { m: 0.2, k: 20, b: 2 },
  { m: 4, k: 100, b: 16 },
  { m: 0.1, k: 10, b: 1.2 },
  { m: 1.5, k: 60, b: 9 },
  { m: 3, k: 75, b: 24 },
  { m: 0.25, k: 4, b: 1.5 },
  { m: 0.8, k: 320, b: 16 },
  { m: 2.5, k: 40, b: 15 },
  { m: 0.05, k: 5, b: 0.6 },
];

const dampedFreqKP = quantityKP(
  "frequency-of-a-damped-oscillator",
  t("The frequency of a damped oscillator", "阻尼振子的频率"),
  t(
    `An underdamped oscillator moves as $x = Ae^{-\\gamma t}\\cos(\\omega_d t + \\varphi)$, with

$$\\omega_d = \\sqrt{\\omega_0^2 - \\gamma^2}, \\qquad \\omega_0 = \\sqrt{\\frac{k}{m}}, \\qquad \\gamma = \\frac{b}{2m}.$$

Damping slows the oscillation down a little; for light damping $\\omega_d$ is very close to $\\omega_0$, and at critical damping it falls to zero.

> **Watch out.** Subtract the squares, $\\omega_0^2 - \\gamma^2$, and use $\\gamma = b/2m$, not $b/m$.`,
    `欠阻尼振子的运动为 $x = Ae^{-\\gamma t}\\cos(\\omega_d t + \\varphi)$，其中

$$\\omega_d = \\sqrt{\\omega_0^2 - \\gamma^2}, \\qquad \\omega_0 = \\sqrt{\\frac{k}{m}}, \\qquad \\gamma = \\frac{b}{2m}。$$

阻尼使振动稍微变慢；阻尼很小时 $\\omega_d$ 非常接近 $\\omega_0$，临界阻尼时它降为零。

> **注意。** 要用平方相减 $\\omega_0^2 - \\gamma^2$，并且 $\\gamma = b/2m$，不是 $b/m$。`,
  ),
  dampedFreqCases,
  ({ m, k, b }) => {
    const w0 = Math.sqrt(k / m);
    const gm = b / (2 * m);
    const wd = Math.sqrt(w0 * w0 - gm * gm);
    const bm = b / m;
    return {
      prompt: t(
        `A mass of $${m}\\ \\mathrm{kg}$ on a spring of stiffness $${k}\\ \\mathrm{N/m}$ oscillates against a damping force $-bv$ with $b = ${b}\\ \\mathrm{kg/s}$. Find its angular frequency $\\omega_d$.`,
        `质量为 $${m}\\ \\mathrm{kg}$ 的物体在劲度系数为 $${k}\\ \\mathrm{N/m}$ 的弹簧上振动，受阻尼力 $-bv$，$b = ${b}\\ \\mathrm{kg/s}$。求它的角频率 $\\omega_d$。`,
      ),
      answer: wd,
      unit: "rad/s",
      mistakes: [
        miss(w0, "That is the undamped ω₀; damping lowers it.", "这是无阻尼时的 ω₀；阻尼使它变小。"),
        miss(w0 - gm, "Subtract the squares: ω_d = √(ω₀² − γ²).", "要平方相减：ω_d = √(ω₀² − γ²)。"),
        ...(w0 > bm ? [miss(Math.sqrt(w0 * w0 - bm * bm), "γ is b/2m, not b/m.", "γ 是 b/2m，不是 b/m。")] : []),
      ],
      reason: t(
        `$\\omega_0 = \\sqrt{${k}/${m}} = ${sh(w0)}\\ \\mathrm{rad/s}$ and $\\gamma = \\dfrac{${b}}{2 \\times ${m}} = ${sh(gm)}\\ \\mathrm{s^{-1}}$, so $\\omega_d = \\sqrt{${sh(w0 * w0)} - ${sh(gm * gm)}} = ${qv(wd, "rad/s")}$.`,
        `$\\omega_0 = \\sqrt{${k}/${m}} = ${sh(w0)}\\ \\mathrm{rad/s}$，$\\gamma = \\dfrac{${b}}{2 \\times ${m}} = ${sh(gm)}\\ \\mathrm{s^{-1}}$，所以 $\\omega_d = \\sqrt{${sh(w0 * w0)} - ${sh(gm * gm)}} = ${qv(wd, "rad/s")}$。`,
      ),
      check: t(
        `$\\omega_d^2 + \\gamma^2 = ${sh(wd * wd + gm * gm)} = k/m$, and $\\omega_d$ is a little below $\\omega_0$. ✓`,
        `$\\omega_d^2 + \\gamma^2 = ${sh(wd * wd + gm * gm)} = k/m$，且 $\\omega_d$ 略小于 $\\omega_0$。✓`,
      ),
    };
  },
);

/** regimesOfDamping is the topic of the three kinds of damped motion and the frequency of an underdamped oscillator. */
export const regimesOfDamping: TopicDef = {
  id: "regimes-of-damping",
  title: t("Regimes of Damping", "阻尼的三种情形"),
  summary: t(
    "Solve m ẍ + b ẋ + kx = 0, tell underdamped, critically damped and overdamped motion apart by comparing b² with 4km, find the critical damping 2√(km) and the damped frequency √(ω₀² − γ²).",
    "求解 m ẍ + b ẋ + kx = 0，比较 b² 与 4km 区分欠阻尼、临界阻尼和过阻尼，求临界阻尼系数 2√(km) 和阻尼振动频率 √(ω₀² − γ²)。",
  ),
  strand: "mechanics",
  prerequisites: ["damped-and-driven-oscillations"],
  encompasses: [{ topic: "damped-and-driven-oscillations", weight: 0.2 }],
  intro: t(
    `Light damping makes an oscillation die away slowly. But what happens as the damping grows? At some point the mass no longer swings past the middle at all.

The equation of motion is a linear differential equation with constant coefficients, and its characteristic roots tell the whole story: complex, repeated or real.

In this lesson we sort damped motion into its three regimes and find the frequency of the oscillating one.`,
    `小阻尼使振动慢慢消失。但阻尼增大时会怎样？到某一点，物体就根本不再越过中间位置了。

运动方程是常系数线性微分方程，它的特征根说明了一切：复根、重根或实根。

这节课把阻尼运动分为三种情形，并求振动情形的频率。`,
  ),
  knowledgePoints: [regimesKP, criticalKP, dampedFreqKP],
};

// Energy decay and the Q factor

const energyCases: readonly { m: number; b: number; E0: number; time: number }[] = [
  { m: 0.5, b: 0.1, E0: 2, time: 5 },
  { m: 2, b: 0.4, E0: 10, time: 3 },
  { m: 0.2, b: 0.02, E0: 0.5, time: 10 },
  { m: 1, b: 0.25, E0: 4, time: 2 },
  { m: 5, b: 0.5, E0: 50, time: 20 },
  { m: 0.1, b: 0.05, E0: 0.8, time: 1 },
  { m: 3, b: 0.9, E0: 12, time: 4 },
  { m: 0.4, b: 0.08, E0: 1.5, time: 6 },
  { m: 1.2, b: 0.06, E0: 6, time: 30 },
  { m: 0.05, b: 0.004, E0: 0.2, time: 8 },
  { m: 8, b: 1.6, E0: 100, time: 2.5 },
  { m: 0.75, b: 0.3, E0: 3, time: 1.5 },
];

const energyKP = quantityKP(
  "energy-decay-of-a-damped-oscillator",
  t("The energy decay of a damped oscillator", "阻尼振子能量的衰减"),
  t(
    `For light damping the amplitude decays as $A_0e^{-\\gamma t}$, and the energy is proportional to the square of the amplitude:

$$E = E_0e^{-2\\gamma t} = E_0e^{-bt/m}.$$

The energy's time constant $m/b$ is half the amplitude's $2m/b$: energy dies away twice as fast as amplitude.

> **Watch out.** The exponent for energy is $bt/m$; $bt/2m$ is the exponent for amplitude.`,
    `阻尼较小时振幅按 $A_0e^{-\\gamma t}$ 衰减，而能量与振幅的平方成正比：

$$E = E_0e^{-2\\gamma t} = E_0e^{-bt/m}。$$

能量的时间常量 $m/b$ 是振幅的 $2m/b$ 的一半：能量衰减得比振幅快一倍。

> **注意。** 能量的指数是 $bt/m$；$bt/2m$ 是振幅的指数。`,
  ),
  energyCases,
  ({ m, b, E0, time }) => {
    const E = E0 * Math.exp((-b * time) / m);
    return {
      prompt: t(
        `A lightly damped oscillator of mass $${m}\\ \\mathrm{kg}$ with damping constant $b = ${b}\\ \\mathrm{kg/s}$ starts with energy $${E0}\\ \\mathrm{J}$. How much energy is left after $${time}\\ \\mathrm{s}$?`,
        `质量为 $${m}\\ \\mathrm{kg}$、阻尼系数 $b = ${b}\\ \\mathrm{kg/s}$ 的小阻尼振子开始时能量为 $${E0}\\ \\mathrm{J}$。经过 $${time}\\ \\mathrm{s}$ 后还剩多少能量？`,
      ),
      answer: E,
      unit: "J",
      mistakes: [
        miss(
          E0 * Math.exp((-b * time) / (2 * m)),
          "That is how the amplitude decays; the energy goes as its square.",
          "这是振幅的衰减；能量与振幅的平方成正比。",
        ),
        miss(
          E0 * Math.exp((-2 * b * time) / m),
          "E = E₀e^(−2γt) with γ = b/2m, so the exponent is bt/m.",
          "E = E₀e^(−2γt)，γ = b/2m，所以指数是 bt/m。",
        ),
      ],
      reason: t(
        `$\\dfrac{bt}{m} = \\dfrac{${b} \\times ${time}}{${m}} = ${sh((b * time) / m)}$, so $E = ${E0}e^{-${sh((b * time) / m)}} = ${qv(E, "J")}$.`,
        `$\\dfrac{bt}{m} = \\dfrac{${b} \\times ${time}}{${m}} = ${sh((b * time) / m)}$，所以 $E = ${E0}e^{-${sh((b * time) / m)}} = ${qv(E, "J")}$。`,
      ),
      check: t(
        `The amplitude has fallen to $e^{-bt/2m} = ${sh(Math.exp((-b * time) / (2 * m)))}$ of its start, and its square is $${sh(Math.exp((-b * time) / m))} = E/E_0$. ✓`,
        `振幅降为开始时的 $e^{-bt/2m} = ${sh(Math.exp((-b * time) / (2 * m)))}$，它的平方 $${sh(Math.exp((-b * time) / m))} = E/E_0$。✓`,
      ),
    };
  },
);

const qCases: readonly { name: Text; m: number; k: number; b: number }[] = [
  { name: t("A mass on a spring", "弹簧上的物体"), m: 0.5, k: 200, b: 0.2 },
  { name: t("A car on its suspension", "悬架上的汽车"), m: 300, k: 30000, b: 4000 },
  { name: t("A pendulum bob, modelled as a spring system,", "看作弹簧系统的摆球"), m: 1, k: 9.8, b: 0.01 },
  { name: t("A loudspeaker cone", "扬声器纸盆"), m: 0.01, k: 1000, b: 1 },
  { name: t("A building floor", "一层楼板"), m: 20000, k: 8e6, b: 40000 },
  { name: t("A trolley between two springs", "两个弹簧之间的小车"), m: 0.8, k: 50, b: 0.25 },
  { name: t("A seismometer mass", "地震仪的质量块"), m: 2, k: 8, b: 0.5 },
  { name: t("A diving board with a diver", "跳板和跳水运动员"), m: 60, k: 15000, b: 150 },
  { name: t("A vibrating beam", "振动的梁"), m: 5, k: 5000, b: 2 },
  { name: t("A mass hung from a rubber band", "挂在橡皮筋上的物体"), m: 0.2, k: 20, b: 0.4 },
  { name: t("A guitar body, modelled as a spring system,", "看作弹簧系统的吉他琴身"), m: 0.3, k: 2e6, b: 30 },
  { name: t("A wind turbine tower", "风力发电机的塔"), m: 1e5, k: 4e6, b: 2e4 },
];

const qKP = quantityKP(
  "q-factor-of-an-oscillator",
  t("The Q factor of an oscillator", "振子的品质因数"),
  t(
    `The **quality factor** measures how lightly an oscillator is damped:

$$Q = \\frac{\\omega_0}{2\\gamma} = \\frac{m\\omega_0}{b} = \\frac{\\sqrt{km}}{b}.$$

An oscillator rings for about $Q/\\pi$ cycles before its energy falls to $e^{-2}$. A car's suspension has $Q$ near 1, a pendulum clock a few hundred, a quartz crystal about a million. Critical damping is $Q = \\tfrac12$.

> **Watch out.** $Q$ is a pure number: check that $\\sqrt{km}/b$ has no units left.`,
    `**品质因数**衡量振子的阻尼有多小：

$$Q = \\frac{\\omega_0}{2\\gamma} = \\frac{m\\omega_0}{b} = \\frac{\\sqrt{km}}{b}。$$

粗略地说，振子在能量降到 $e^{-2}$ 之前大约振动 $Q/\\pi$ 个周期。汽车悬架的 $Q$ 约为 1，摆钟几百，石英晶体约一百万。临界阻尼对应 $Q = \\tfrac12$。

> **注意。** $Q$ 是纯数：检查 $\\sqrt{km}/b$ 是否没有剩下单位。`,
  ),
  qCases,
  ({ name, m, k, b }) => {
    const Q = Math.sqrt(k * m) / b;
    return {
      prompt: t(
        `${name.en} has $m = ${sh(m)}\\ \\mathrm{kg}$, $k = ${sh(k)}\\ \\mathrm{N/m}$ and damping constant $b = ${sh(b)}\\ \\mathrm{kg/s}$. Find its Q factor.`,
        `${name["zh-CN"]}的 $m = ${sh(m)}\\ \\mathrm{kg}$，$k = ${sh(k)}\\ \\mathrm{N/m}$，阻尼系数 $b = ${sh(b)}\\ \\mathrm{kg/s}$。求它的品质因数。`,
      ),
      answer: Q,
      unit: "",
      mistakes: [
        miss(Math.sqrt(k / m) / b, "Q = mω₀/b: multiply ω₀ by the mass.", "Q = mω₀/b：ω₀ 要乘以质量。"),
        miss(b / Math.sqrt(k * m), "That is 1/Q: light damping gives a large Q.", "这是 1/Q：阻尼小时 Q 大。"),
        miss(
          Math.sqrt(k * m) / (2 * b),
          "Q = ω₀/2γ = mω₀/b; the 2 cancels with γ = b/2m.",
          "Q = ω₀/2γ = mω₀/b；2 与 γ = b/2m 中的 2 约掉。",
        ),
      ],
      reason: t(
        `$Q = \\dfrac{\\sqrt{km}}{b} = \\dfrac{\\sqrt{${sh(k)} \\times ${sh(m)}}}{${sh(b)}} = ${sh(Q)}$.`,
        `$Q = \\dfrac{\\sqrt{km}}{b} = \\dfrac{\\sqrt{${sh(k)} \\times ${sh(m)}}}{${sh(b)}} = ${sh(Q)}$。`,
      ),
      check: t(
        `$\\omega_0 = ${sh(Math.sqrt(k / m))}\\ \\mathrm{s^{-1}}$ and $2\\gamma = b/m = ${sh(b / m)}\\ \\mathrm{s^{-1}}$; their ratio is $${sh(Q)}$. ✓`,
        `$\\omega_0 = ${sh(Math.sqrt(k / m))}\\ \\mathrm{s^{-1}}$，$2\\gamma = b/m = ${sh(b / m)}\\ \\mathrm{s^{-1}}$；二者之比为 $${sh(Q)}$。✓`,
      ),
    };
  },
);

const lossCases: readonly { name: Text; Q: number }[] = [
  { name: t("a pendulum clock", "摆钟"), Q: 200 },
  { name: t("a tuning fork", "音叉"), Q: 1000 },
  { name: t("a child's swing", "儿童秋千"), Q: 25 },
  { name: t("a guitar string", "吉他弦"), Q: 500 },
  { name: t("a mass on a spring in air", "空气中弹簧上的物体"), Q: 50 },
  { name: t("a wine glass", "葡萄酒杯"), Q: 1500 },
  { name: t("a car's suspension with worn shock absorbers", "减震器磨损的汽车悬架"), Q: 8 },
  { name: t("a steel ruler clamped to a desk", "夹在桌边的钢尺"), Q: 100 },
  { name: t("a bridge deck", "桥面"), Q: 40 },
  { name: t("a church bell", "教堂的钟"), Q: 2000 },
  { name: t("a rubber ball on a spring", "弹簧上的橡皮球"), Q: 12 },
  { name: t("a playground roundabout's rocking seat", "游乐场的摇摇椅"), Q: 15 },
];

const lossKP = quantityKP(
  "energy-lost-per-cycle",
  t("The energy lost in each cycle", "每个周期损失的能量"),
  t(
    `For light damping, the energy falls by the factor $e^{-2\\gamma T}$ in one period $T = 2\\pi/\\omega_0$. Since $2\\gamma T = 2\\pi\\cdot\\dfrac{2\\gamma}{\\omega_0} = \\dfrac{2\\pi}{Q}$, the fraction lost each cycle is

$$\\frac{\\Delta E}{E} \\approx \\frac{2\\pi}{Q}.$$

This is an equivalent definition of $Q$: $2\\pi$ times the energy stored over the energy lost per cycle.

> **Watch out.** The fraction is $2\\pi/Q$, not $1/Q$; the approximation holds when $Q$ is large, say above 5.`,
    `阻尼较小时，一个周期 $T = 2\\pi/\\omega_0$ 内能量变为原来的 $e^{-2\\gamma T}$ 倍。因为 $2\\gamma T = 2\\pi\\cdot\\dfrac{2\\gamma}{\\omega_0} = \\dfrac{2\\pi}{Q}$，每个周期损失的能量比例为

$$\\frac{\\Delta E}{E} \\approx \\frac{2\\pi}{Q}。$$

这也是 $Q$ 的一种等价定义：储存的能量与每周期损失的能量之比再乘 $2\\pi$。

> **注意。** 比例是 $2\\pi/Q$，不是 $1/Q$；这个近似在 $Q$ 较大（例如大于 5）时成立。`,
  ),
  lossCases,
  ({ name, Q }) => {
    const pct = (2 * Math.PI * 100) / Q;
    return {
      prompt: t(
        `The Q factor of ${name.en} is $${Q}$. What percentage of its energy does it lose in each cycle?`,
        `${name["zh-CN"]}的品质因数为 $${Q}$。它每个周期损失百分之几的能量？`,
      ),
      answer: pct,
      unit: "%",
      mistakes: [
        miss(100 / Q, "The fraction lost per cycle is 2π/Q, not 1/Q.", "每周期损失的比例是 2π/Q，不是 1/Q。"),
        miss(
          (Math.PI * 100) / Q,
          "The energy goes as the amplitude squared: 2π/Q, not π/Q.",
          "能量与振幅的平方成正比：是 2π/Q，不是 π/Q。",
        ),
      ],
      reason: t(
        `$\\dfrac{\\Delta E}{E} \\approx \\dfrac{2\\pi}{Q} = \\dfrac{2\\pi}{${Q}} = ${sh(pct / 100)}$, that is $${qv(pct, "%")}$.`,
        `$\\dfrac{\\Delta E}{E} \\approx \\dfrac{2\\pi}{Q} = \\dfrac{2\\pi}{${Q}} = ${sh(pct / 100)}$，即 $${qv(pct, "%")}$。`,
      ),
      check: t(
        `$2\\pi \\times \\dfrac{E}{\\Delta E} = 2\\pi \\times \\dfrac{1}{${sh(pct / 100)}} = ${sh((2 * Math.PI * 100) / pct)} = Q$. ✓`,
        `$2\\pi \\times \\dfrac{E}{\\Delta E} = 2\\pi \\times \\dfrac{1}{${sh(pct / 100)}} = ${sh((2 * Math.PI * 100) / pct)} = Q$。✓`,
      ),
    };
  },
);

/** energyDecayAndTheQFactor is the topic of how the energy of a damped oscillator decays and the Q factor that measures it. */
export const energyDecayAndTheQFactor: TopicDef = {
  id: "energy-decay-and-the-q-factor",
  title: t("Energy Decay and the Q Factor", "能量衰减与品质因数"),
  summary: t(
    "Find the energy E₀e^(−bt/m) left in a damped oscillator, its Q factor √(km)/b, and the fraction 2π/Q of its energy lost in each cycle.",
    "求阻尼振子剩余的能量 E₀e^(−bt/m)、品质因数 √(km)/b，以及每周期损失的能量比例 2π/Q。",
  ),
  strand: "mechanics",
  prerequisites: ["regimes-of-damping"],
  encompasses: [{ topic: "regimes-of-damping", weight: 0.2 }],
  intro: t(
    `A tuning fork rings for many seconds; a car bouncing on its springs stops after one or two bounces. Both are damped oscillators, but with very different damping.

One number, the quality factor $Q$, captures the difference. It tells how many cycles an oscillator rings for, what fraction of its energy it loses each cycle and, as we shall see, how sharp its resonance is.

In this lesson we follow the energy of a damped oscillator and define $Q$.`,
    `音叉能响好几秒；在弹簧上颠簸的汽车弹一两下就停了。两者都是阻尼振子，只是阻尼相差很大。

一个数，品质因数 $Q$，就能刻画这种差别。它说明振子能振动多少个周期、每周期损失多少能量，以及（后面会看到）共振有多尖锐。

这节课追踪阻尼振子的能量并定义 $Q$。`,
  ),
  knowledgePoints: [energyKP, qKP, lossKP],
};

// Driven oscillations

const drivenCases: readonly { m: number; k: number; b: number; F0: number; w: number }[] = [
  { m: 1, k: 100, b: 2, F0: 5, w: 8 },
  { m: 1, k: 100, b: 2, F0: 5, w: 10 },
  { m: 0.5, k: 50, b: 1, F0: 2, w: 12 },
  { m: 2, k: 200, b: 4, F0: 10, w: 9 },
  { m: 0.2, k: 80, b: 0.4, F0: 1, w: 20 },
  { m: 0.5, k: 200, b: 2, F0: 4, w: 15 },
  { m: 4, k: 400, b: 16, F0: 20, w: 10 },
  { m: 1.5, k: 600, b: 3, F0: 6, w: 25 },
  { m: 0.1, k: 10, b: 0.1, F0: 0.2, w: 5 },
  { m: 3, k: 75, b: 6, F0: 9, w: 4 },
  { m: 0.25, k: 25, b: 0.5, F0: 0.5, w: 11 },
  { m: 2, k: 32, b: 1, F0: 3, w: 2 },
];

/** driven works out the steady response of a driven oscillator: ω₀, γ, the amplitude in metres and the phase lag in degrees. */
const driven = ({ m, k, b, F0, w }: { m: number; k: number; b: number; F0: number; w: number }) => {
  const w0 = Math.sqrt(k / m);
  const gm = b / (2 * m);
  const D = Math.sqrt((w0 * w0 - w * w) ** 2 + (2 * gm * w) ** 2);
  return { w0, gm, D, A: F0 / m / D, lag: deg(Math.atan2(2 * gm * w, w0 * w0 - w * w)) };
};

const drivenPrompt = ({ m, k, b, F0, w }: { m: number; k: number; b: number; F0: number; w: number }, en: string, zh: string): Text =>
  t(
    `A mass of $${m}\\ \\mathrm{kg}$ on a spring of stiffness $${k}\\ \\mathrm{N/m}$, with damping constant $b = ${b}\\ \\mathrm{kg/s}$, is driven by a force $${F0}\\cos\\omega t$ newtons at $\\omega = ${w}\\ \\mathrm{rad/s}$. ${en}`,
    `质量为 $${m}\\ \\mathrm{kg}$ 的物体连在劲度系数为 $${k}\\ \\mathrm{N/m}$ 的弹簧上，阻尼系数 $b = ${b}\\ \\mathrm{kg/s}$，受驱动力 $${F0}\\cos\\omega t$（单位 N）作用，$\\omega = ${w}\\ \\mathrm{rad/s}$。${zh}`,
  );

const amplitudeKP = quantityKP(
  "amplitude-of-a-driven-oscillator",
  t("The amplitude of a driven oscillator", "受迫振子的振幅"),
  t(
    `Drive a damped oscillator with a force $F_0\\cos\\omega t$: $\\ddot x + 2\\gamma\\dot x + \\omega_0^2x = \\dfrac{F_0}{m}\\cos\\omega t$. Once the free motion has died away, the mass moves at the driving frequency, $x = A\\cos(\\omega t - \\delta)$, with

$$A(\\omega) = \\frac{F_0/m}{\\sqrt{(\\omega_0^2 - \\omega^2)^2 + (2\\gamma\\omega)^2}}.$$

Far below resonance $A \\to F_0/k$, the static stretch; near $\\omega_0$ the first term vanishes and only damping limits $A$; far above, $A$ falls as $1/\\omega^2$.

> **Watch out.** Square $\\omega_0^2 - \\omega^2$ and $2\\gamma\\omega$ separately before adding, and remember $\\gamma = b/2m$.`,
    `用力 $F_0\\cos\\omega t$ 驱动阻尼振子：$\\ddot x + 2\\gamma\\dot x + \\omega_0^2x = \\dfrac{F_0}{m}\\cos\\omega t$。自由运动消失后，物体以驱动频率运动，$x = A\\cos(\\omega t - \\delta)$，其中

$$A(\\omega) = \\frac{F_0/m}{\\sqrt{(\\omega_0^2 - \\omega^2)^2 + (2\\gamma\\omega)^2}}。$$

远低于共振频率时 $A \\to F_0/k$，即静态伸长；接近 $\\omega_0$ 时第一项消失，只有阻尼限制 $A$；远高于时 $A$ 按 $1/\\omega^2$ 减小。

> **注意。** 要先把 $\\omega_0^2 - \\omega^2$ 和 $2\\gamma\\omega$ 分别平方再相加，并记住 $\\gamma = b/2m$。`,
  ),
  drivenCases,
  (c) => {
    const { w0, gm, D, A } = driven(c);
    const noDamp = Math.abs(w0 * w0 - c.w * c.w);
    return {
      prompt: drivenPrompt(c, "Find the amplitude of its steady oscillation.", "求它稳定振动的振幅。"),
      answer: A * 100,
      unit: "cm",
      mistakes: [
        miss(
          (c.F0 / c.k) * 100,
          "F₀/k is the response to a steady force, far below resonance.",
          "F₀/k 是对恒力的响应，只在远低于共振时成立。",
        ),
        ...(noDamp > 0 ? [miss((c.F0 / c.m / noDamp) * 100, "Damping adds (2γω)² under the root.", "阻尼在根号下加上 (2γω)²。")] : []),
        miss(
          (c.F0 / c.m / Math.sqrt(noDamp ** 2 + (2 * (c.b / c.m) * c.w) ** 2)) * 100,
          "γ is b/2m, so 2γω = bω/m.",
          "γ 是 b/2m，所以 2γω = bω/m。",
        ),
      ],
      reason: t(
        `$\\omega_0^2 = k/m = ${sh(w0 * w0)}$, $\\gamma = b/2m = ${sh(gm)}\\ \\mathrm{s^{-1}}$, so the root is $\\sqrt{(${sh(w0 * w0)} - ${sh(c.w * c.w)})^2 + (2 \\times ${sh(gm)} \\times ${c.w})^2} = ${sh(D)}$ and $A = \\dfrac{${c.F0}/${c.m}}{${sh(D)}} = ${qv(A, "m")} = ${qv(A * 100, "cm")}$.`,
        `$\\omega_0^2 = k/m = ${sh(w0 * w0)}$，$\\gamma = b/2m = ${sh(gm)}\\ \\mathrm{s^{-1}}$，所以根式为 $\\sqrt{(${sh(w0 * w0)} - ${sh(c.w * c.w)})^2 + (2 \\times ${sh(gm)} \\times ${c.w})^2} = ${sh(D)}$，$A = \\dfrac{${c.F0}/${c.m}}{${sh(D)}} = ${qv(A, "m")} = ${qv(A * 100, "cm")}$。`,
      ),
      check: t(
        `The static stretch $F_0/k$ is $${qv((c.F0 / c.k) * 100, "cm")}$; the driving at $\\omega = ${c.w}$ against $\\omega_0 = ${sh(w0)}$ makes the response ${A > c.F0 / c.k ? "larger" : "smaller"}, as found. ✓`,
        `静态伸长 $F_0/k$ 为 $${qv((c.F0 / c.k) * 100, "cm")}$；在 $\\omega = ${c.w}$ 驱动、而 $\\omega_0 = ${sh(w0)}$，响应${A > c.F0 / c.k ? "更大" : "更小"}，与结果一致。✓`,
      ),
    };
  },
);

const lagKP = quantityKP(
  "phase-lag-of-a-driven-oscillator",
  t("The phase lag of a driven oscillator", "受迫振子的相位滞后"),
  t(
    `The steady motion $x = A\\cos(\\omega t - \\delta)$ lags behind the driving force by the angle $\\delta$, where

$$\\tan\\delta = \\frac{2\\gamma\\omega}{\\omega_0^2 - \\omega^2}, \\qquad 0 \\le \\delta \\le 180^\\circ.$$

Below resonance the mass nearly keeps step with the force, $\\delta$ near $0$; at resonance $\\delta = 90^\\circ$ exactly, and the force is in step with the velocity, feeding in energy as fast as possible; far above, the mass moves opposite to the force, $\\delta$ near $180^\\circ$.

> **Watch out.** Above resonance the denominator is negative, so $\\delta$ lies between $90^\\circ$ and $180^\\circ$: add $180^\\circ$ to what the calculator's arctangent gives.`,
    `稳定运动 $x = A\\cos(\\omega t - \\delta)$ 比驱动力滞后相角 $\\delta$，其中

$$\\tan\\delta = \\frac{2\\gamma\\omega}{\\omega_0^2 - \\omega^2}, \\qquad 0 \\le \\delta \\le 180^\\circ。$$

低于共振时物体几乎与力同步，$\\delta$ 接近 $0$；共振时 $\\delta$ 恰为 $90^\\circ$，力与速度同步，输入能量最快；远高于共振时物体与力反向运动，$\\delta$ 接近 $180^\\circ$。

> **注意。** 高于共振时分母为负，所以 $\\delta$ 在 $90^\\circ$ 与 $180^\\circ$ 之间：要在计算器给出的反正切上加 $180^\\circ$。`,
  ),
  drivenCases,
  (c) => {
    const { w0, gm, lag } = driven(c);
    const naive = deg(Math.atan((2 * gm * c.w) / (w0 * w0 - c.w * c.w)));
    const above = c.w > w0;
    return {
      prompt: drivenPrompt(c, "By what angle does its steady motion lag behind the driving force?", "它的稳定运动比驱动力滞后多大的相角？"),
      answer: lag,
      unit: "°",
      mistakes: [
        ...(above
          ? [miss(naive, "Above resonance δ lies between 90° and 180°: add 180°.", "高于共振时 δ 在 90° 与 180° 之间：要加 180°。")]
          : []),
        miss(90 - lag, "tan δ is 2γω over ω₀² − ω², not the other way up.", "tan δ 是 2γω 比 ω₀² − ω²，不要颠倒。"),
      ],
      reason: t(
        `$\\omega_0^2 - \\omega^2 = ${sh(w0 * w0)} - ${sh(c.w * c.w)} = ${sh(w0 * w0 - c.w * c.w)}$ and $2\\gamma\\omega = ${sh(2 * gm * c.w)}$, so $\\delta = ${qv(lag, "°")}$${above ? ", in the second quadrant since the driving is above resonance" : ""}.`,
        `$\\omega_0^2 - \\omega^2 = ${sh(w0 * w0)} - ${sh(c.w * c.w)} = ${sh(w0 * w0 - c.w * c.w)}$，$2\\gamma\\omega = ${sh(2 * gm * c.w)}$，所以 $\\delta = ${qv(lag, "°")}$${above ? "，驱动高于共振，角在第二象限" : ""}。`,
      ),
      check: t(
        `$\\omega ${above ? ">" : c.w === w0 ? "=" : "<"} \\omega_0 = ${sh(w0)}$, and $\\delta$ is ${above ? "above" : c.w === w0 ? "exactly" : "below"} $90^\\circ$. ✓`,
        `$\\omega ${above ? ">" : c.w === w0 ? "=" : "<"} \\omega_0 = ${sh(w0)}$，$\\delta$ ${above ? "大于" : c.w === w0 ? "恰为" : "小于"} $90^\\circ$。✓`,
      ),
    };
  },
);

const widthCases: readonly { m: number; k: number; b: number }[] = [
  { m: 1, k: 100, b: 2 },
  { m: 0.5, k: 200, b: 0.5 },
  { m: 2, k: 800, b: 1 },
  { m: 0.1, k: 40, b: 0.05 },
  { m: 4, k: 400, b: 6 },
  { m: 0.25, k: 100, b: 0.1 },
  { m: 3, k: 1200, b: 1.5 },
  { m: 0.8, k: 20, b: 0.4 },
  { m: 1.5, k: 600, b: 0.3 },
  { m: 0.05, k: 50, b: 0.02 },
  { m: 10, k: 1000, b: 8 },
  { m: 0.4, k: 160, b: 0.2 },
];

const widthKP = quantityKP(
  "width-of-a-resonance",
  t("The width of a resonance", "共振峰的宽度"),
  t(
    `The power a driven oscillator absorbs peaks at $\\omega_0$. For light damping it falls to half its peak where $(\\omega_0^2 - \\omega^2)^2 = (2\\gamma\\omega)^2$, that is at $\\omega \\approx \\omega_0 \\pm \\gamma$. The **full width at half power** is therefore

$$\\Delta\\omega = 2\\gamma = \\frac{b}{m}, \\qquad Q = \\frac{\\omega_0}{\\Delta\\omega}.$$

A high $Q$ means a narrow, sharp resonance: a radio tuned to one station, a wine glass that sings at one pitch.

> **Watch out.** The full width is $2\\gamma = b/m$, both sides of the peak together; $\\gamma = b/2m$ is the half width.`,
    `受迫振子吸收的功率在 $\\omega_0$ 处最大。阻尼较小时，功率在 $(\\omega_0^2 - \\omega^2)^2 = (2\\gamma\\omega)^2$ 处降为峰值的一半，即 $\\omega \\approx \\omega_0 \\pm \\gamma$。所以**半功率全宽**为

$$\\Delta\\omega = 2\\gamma = \\frac{b}{m}, \\qquad Q = \\frac{\\omega_0}{\\Delta\\omega}。$$

$Q$ 高意味着共振峰窄而尖：收音机只调到一个电台，酒杯只在一个音高上发声。

> **注意。** 全宽是 $2\\gamma = b/m$，包括峰的两侧；$\\gamma = b/2m$ 是半宽。`,
  ),
  widthCases,
  ({ m, k, b }) => {
    const dw = b / m;
    const w0 = Math.sqrt(k / m);
    return {
      prompt: t(
        `A mass of $${m}\\ \\mathrm{kg}$ on a spring of stiffness $${k}\\ \\mathrm{N/m}$ has damping constant $b = ${b}\\ \\mathrm{kg/s}$. Find the full width $\\Delta\\omega$ at half power of its resonance.`,
        `质量为 $${m}\\ \\mathrm{kg}$ 的物体连在劲度系数为 $${k}\\ \\mathrm{N/m}$ 的弹簧上，阻尼系数 $b = ${b}\\ \\mathrm{kg/s}$。求它共振峰的半功率全宽 $\\Delta\\omega$。`,
      ),
      answer: dw,
      unit: "rad/s",
      mistakes: [
        miss(b / (2 * m), "That is γ, the half width; the full width is 2γ = b/m.", "这是半宽 γ；全宽是 2γ = b/m。"),
        miss(w0 / dw, "That is Q, a pure number; Δω = ω₀/Q.", "这是 Q，一个纯数；Δω = ω₀/Q。"),
      ],
      reason: t(
        `$\\Delta\\omega = \\dfrac{b}{m} = \\dfrac{${b}}{${m}} = ${qv(dw, "rad/s")}$.`,
        `$\\Delta\\omega = \\dfrac{b}{m} = \\dfrac{${b}}{${m}} = ${qv(dw, "rad/s")}$。`,
      ),
      check: t(
        `$\\omega_0 = \\sqrt{k/m} = ${sh(w0)}\\ \\mathrm{rad/s}$, so $Q = \\omega_0/\\Delta\\omega = ${sh(w0 / dw)}$, the same as $\\sqrt{km}/b = ${sh(Math.sqrt(k * m) / b)}$. ✓`,
        `$\\omega_0 = \\sqrt{k/m} = ${sh(w0)}\\ \\mathrm{rad/s}$，所以 $Q = \\omega_0/\\Delta\\omega = ${sh(w0 / dw)}$，与 $\\sqrt{km}/b = ${sh(Math.sqrt(k * m) / b)}$ 相同。✓`,
      ),
    };
  },
);

/** drivenOscillations is the topic of the steady response of a damped oscillator to a sinusoidal force: amplitude, phase and width. */
export const drivenOscillations: TopicDef = {
  id: "driven-oscillations",
  title: t("Driven Oscillations", "受迫振动"),
  summary: t(
    "Find the steady amplitude (F₀/m)/√((ω₀² − ω²)² + (2γω)²) of a driven oscillator, the angle by which it lags the force, and the width b/m of its resonance.",
    "求受迫振子的稳定振幅 (F₀/m)/√((ω₀² − ω²)² + (2γω)²)、它比驱动力滞后的相角，以及共振峰的宽度 b/m。",
  ),
  strand: "mechanics",
  prerequisites: ["energy-decay-and-the-q-factor"],
  encompasses: [{ topic: "energy-decay-and-the-q-factor", weight: 0.2 }],
  intro: t(
    `Push a swing at the right moments and it goes higher and higher; push at the wrong rhythm and little happens. The difference lies in the frequency of the push compared with the swing's own.

Adding a sinusoidal force to the equation of a damped oscillator gives an equation we can solve exactly. Its steady solution tells us the amplitude, the phase, and how narrow the resonance is.

In this lesson we solve the driven oscillator and read off its response.`,
    `在合适的时刻推秋千，它越荡越高；节奏不对，几乎没有效果。差别在于推的频率与秋千自身频率的关系。

在阻尼振子的方程中加上正弦力，得到一个可以精确求解的方程。它的稳定解告诉我们振幅、相位，以及共振有多窄。

这节课求解受迫振子并读出它的响应。`,
  ),
  knowledgePoints: [amplitudeKP, lagKP, widthKP],
};

// The calculus of variations

/** elQ asks which equation makes the integral of an integrand stationary. */
const elQ = (f: string): Text => t(`Which equation makes $\\displaystyle ${f}$ stationary?`, `哪个方程使 $\\displaystyle ${f}$ 取驻值？`);

const elBank: readonly Situation[] = [
  {
    q: elQ("\\int (y')^2\\,dx"),
    a: tex("y'' = 0"),
    wrong: wrongs(
      ["y'' = y", "f has no y in it, so ∂f/∂y = 0.", "f 中不含 y，所以 ∂f/∂y = 0。"],
      ["y' = 0", "∂f/∂y′ = 2y′ is constant, so y′ is constant, not zero.", "∂f/∂y′ = 2y′ 为常数，所以 y′ 为常数，不是零。"],
      ["y'' = -y", "f has no y in it, so ∂f/∂y = 0.", "f 中不含 y，所以 ∂f/∂y = 0。"],
    ),
    reason: t(
      "$\\partial f/\\partial y = 0$ and $\\dfrac{d}{dx}(2y') = 2y''$, so $y'' = 0$: straight lines.",
      "$\\partial f/\\partial y = 0$，$\\dfrac{d}{dx}(2y') = 2y''$，所以 $y'' = 0$：直线。",
    ),
  },
  {
    q: elQ("\\int \\left[(y')^2 + y^2\\right]dx"),
    a: tex("y'' = y"),
    wrong: wrongs(
      ["y'' = -y", "∂f/∂y = 2y and d/dx ∂f/∂y′ = 2y″; 2y − 2y″ = 0.", "∂f/∂y = 2y，d/dx ∂f/∂y′ = 2y″；2y − 2y″ = 0。"],
      ["y'' = 0", "f contains y, so ∂f/∂y is not zero.", "f 含 y，所以 ∂f/∂y 不为零。"],
      ["y'' = 2y", "Both terms carry a factor 2, which cancels.", "两项都有因子 2，可以约掉。"],
    ),
    reason: t(
      "$\\partial f/\\partial y = 2y$ and $\\dfrac{d}{dx}(2y') = 2y''$, so $2y - 2y'' = 0$: $y'' = y$.",
      "$\\partial f/\\partial y = 2y$，$\\dfrac{d}{dx}(2y') = 2y''$，所以 $2y - 2y'' = 0$：$y'' = y$。",
    ),
  },
  {
    q: elQ("\\int \\left[(y')^2 - y^2\\right]dx"),
    a: tex("y'' = -y"),
    wrong: wrongs(
      ["y'' = y", "∂f/∂y = −2y, so −2y − 2y″ = 0.", "∂f/∂y = −2y，所以 −2y − 2y″ = 0。"],
      ["y'' = 0", "f contains y, so ∂f/∂y is not zero.", "f 含 y，所以 ∂f/∂y 不为零。"],
      [
        "y' = y",
        "The Euler–Lagrange equation is second order here: differentiate ∂f/∂y′.",
        "这里欧拉—拉格朗日方程是二阶的：要对 ∂f/∂y′ 求导。",
      ],
    ),
    reason: t(
      "$\\partial f/\\partial y = -2y$ and $\\dfrac{d}{dx}(2y') = 2y''$, so $-2y - 2y'' = 0$: $y'' = -y$, the equation of simple harmonic motion.",
      "$\\partial f/\\partial y = -2y$，$\\dfrac{d}{dx}(2y') = 2y''$，所以 $-2y - 2y'' = 0$：$y'' = -y$，即简谐运动的方程。",
    ),
  },
  {
    q: elQ("\\int \\left[(y')^2 + 2xy\\right]dx"),
    a: tex("y'' = x"),
    wrong: wrongs(
      ["y'' = -x", "∂f/∂y = 2x and d/dx ∂f/∂y′ = 2y″; 2x − 2y″ = 0.", "∂f/∂y = 2x，d/dx ∂f/∂y′ = 2y″；2x − 2y″ = 0。"],
      ["y'' = 2y", "Differentiate 2xy with respect to y, not x.", "对 2xy 要关于 y 求偏导，不是关于 x。"],
      ["y'' = 0", "f contains y through 2xy.", "f 通过 2xy 含有 y。"],
    ),
    reason: t(
      "$\\partial f/\\partial y = 2x$ and $\\dfrac{d}{dx}(2y') = 2y''$, so $2x - 2y'' = 0$: $y'' = x$.",
      "$\\partial f/\\partial y = 2x$，$\\dfrac{d}{dx}(2y') = 2y''$，所以 $2x - 2y'' = 0$：$y'' = x$。",
    ),
  },
  {
    q: t(
      "Which curves make the length $\\int \\sqrt{1 + (y')^2}\\,dx$ of a path in a plane stationary?",
      "哪些曲线使平面上路径的长度 $\\int \\sqrt{1 + (y')^2}\\,dx$ 取驻值？",
    ),
    a: tex("y'' = 0"),
    wrong: wrongs(
      ["y'' = y", "f has no y in it.", "f 中不含 y。"],
      ["y' = 0", "∂f/∂y′ constant makes y′ constant, not zero.", "∂f/∂y′ 为常数使 y′ 为常数，不是零。"],
      ["(y')^2 = 1 + y^2", "f has no y in it.", "f 中不含 y。"],
    ),
    reason: t(
      "$\\partial f/\\partial y = 0$, so $\\dfrac{y'}{\\sqrt{1 + (y')^2}}$ is constant; then $y'$ is constant and $y'' = 0$: the shortest path in a plane is a straight line.",
      "$\\partial f/\\partial y = 0$，所以 $\\dfrac{y'}{\\sqrt{1 + (y')^2}}$ 为常数；于是 $y'$ 为常数，$y'' = 0$：平面上最短的路径是直线。",
    ),
  },
  {
    q: elQ("\\int x(y')^2\\,dx"),
    a: tex("xy' = C"),
    wrong: wrongs(
      ["y'' = 0", "∂f/∂y′ = 2xy′ includes x, so it is xy′ that is constant.", "∂f/∂y′ = 2xy′ 含 x，所以是 xy′ 为常数。"],
      ["y' = C", "∂f/∂y′ = 2xy′ includes x, so it is xy′ that is constant.", "∂f/∂y′ = 2xy′ 含 x，所以是 xy′ 为常数。"],
      ["y'' = x", "f has no y in it, so ∂f/∂y = 0.", "f 中不含 y，所以 ∂f/∂y = 0。"],
    ),
    reason: t(
      "$\\partial f/\\partial y = 0$, so $\\dfrac{\\partial f}{\\partial y'} = 2xy'$ is constant: $xy' = C$, giving $y = C\\ln x + D$.",
      "$\\partial f/\\partial y = 0$，所以 $\\dfrac{\\partial f}{\\partial y'} = 2xy'$ 为常数：$xy' = C$，得 $y = C\\ln x + D$。",
    ),
  },
  {
    q: elQ("\\int \\left[(y')^2 + yy'\\right]dx"),
    a: tex("y'' = 0"),
    wrong: wrongs(
      [
        "2y'' + y' = 0",
        "d/dx ∂f/∂y′ = 2y″ + y′, but ∂f/∂y = y′ too: the y′ terms cancel.",
        "d/dx ∂f/∂y′ = 2y″ + y′，但 ∂f/∂y 也等于 y′：y′ 项抵消。",
      ],
      ["y'' = y", "∂f/∂y = y′, not y.", "∂f/∂y = y′，不是 y。"],
      ["y'' = y'", "The y′ terms cancel.", "y′ 项相互抵消。"],
    ),
    reason: t(
      "$\\partial f/\\partial y = y'$ and $\\dfrac{d}{dx}(2y' + y) = 2y'' + y'$, so $y' - 2y'' - y' = 0$: $y'' = 0$. The term $yy' = \\tfrac12\\dfrac{d}{dx}(y^2)$ is a total derivative and changes nothing.",
      "$\\partial f/\\partial y = y'$，$\\dfrac{d}{dx}(2y' + y) = 2y'' + y'$，所以 $y' - 2y'' - y' = 0$：$y'' = 0$。项 $yy' = \\tfrac12\\dfrac{d}{dx}(y^2)$ 是全导数，不起作用。",
    ),
  },
  {
    q: elQ("\\int \\left[(y')^2 + 4y\\right]dx"),
    a: tex("y'' = 2"),
    wrong: wrongs(
      ["y'' = 4", "4 − 2y″ = 0 gives y″ = 2.", "4 − 2y″ = 0 得 y″ = 2。"],
      ["y'' = -2", "∂f/∂y = +4, so 4 − 2y″ = 0.", "∂f/∂y = +4，所以 4 − 2y″ = 0。"],
      ["y'' = 4y", "∂(4y)/∂y = 4, a constant.", "∂(4y)/∂y = 4，是常数。"],
    ),
    reason: t(
      "$\\partial f/\\partial y = 4$ and $\\dfrac{d}{dx}(2y') = 2y''$, so $4 - 2y'' = 0$: $y'' = 2$, a parabola.",
      "$\\partial f/\\partial y = 4$，$\\dfrac{d}{dx}(2y') = 2y''$，所以 $4 - 2y'' = 0$：$y'' = 2$，抛物线。",
    ),
  },
  {
    q: elQ("\\int e^x(y')^2\\,dx"),
    a: tex("e^xy' = C"),
    wrong: wrongs(
      ["y'' = 0", "∂f/∂y′ = 2eˣy′ includes eˣ.", "∂f/∂y′ = 2eˣy′ 含 eˣ。"],
      ["y'' = e^x", "f has no y in it, so ∂f/∂y = 0.", "f 中不含 y，所以 ∂f/∂y = 0。"],
      ["y' = Ce^x", "eˣy′ = C gives y′ = Ce^(−x).", "eˣy′ = C 得 y′ = Ce^(−x)。"],
    ),
    reason: t(
      "$\\partial f/\\partial y = 0$, so $\\dfrac{\\partial f}{\\partial y'} = 2e^xy'$ is constant: $e^xy' = C$.",
      "$\\partial f/\\partial y = 0$，所以 $\\dfrac{\\partial f}{\\partial y'} = 2e^xy'$ 为常数：$e^xy' = C$。",
    ),
  },
  {
    q: elQ("\\int \\left[(y')^2 - 2y\\sin x\\right]dx"),
    a: tex("y'' = -\\sin x"),
    wrong: wrongs(
      ["y'' = \\sin x", "∂f/∂y = −2 sin x, so −2 sin x − 2y″ = 0.", "∂f/∂y = −2 sin x，所以 −2 sin x − 2y″ = 0。"],
      ["y'' = -2y\\cos x", "Differentiate with respect to y, not x.", "要关于 y 求偏导，不是关于 x。"],
      ["y'' = 0", "f contains y.", "f 含 y。"],
    ),
    reason: t(
      "$\\partial f/\\partial y = -2\\sin x$ and $\\dfrac{d}{dx}(2y') = 2y''$, so $-2\\sin x - 2y'' = 0$: $y'' = -\\sin x$.",
      "$\\partial f/\\partial y = -2\\sin x$，$\\dfrac{d}{dx}(2y') = 2y''$，所以 $-2\\sin x - 2y'' = 0$：$y'' = -\\sin x$。",
    ),
  },
  {
    q: t(
      "Which first integral holds for the curve that makes the time of descent $\\int \\dfrac{\\sqrt{1 + (y')^2}}{\\sqrt{y}}\\,dx$ stationary?",
      "使下滑时间 $\\int \\dfrac{\\sqrt{1 + (y')^2}}{\\sqrt{y}}\\,dx$ 取驻值的曲线满足哪个首次积分？",
    ),
    a: tex("y\\left[1 + (y')^2\\right] = C"),
    wrong: wrongs(
      ["y' = C", "That holds only when f has no y; here f depends on y.", "只有 f 不含 y 时才成立；这里 f 依赖 y。"],
      ["\\dfrac{y'}{\\sqrt{y}} = C", "f has no x, so the conserved quantity is f − y′ ∂f/∂y′.", "f 不含 x，守恒量是 f − y′ ∂f/∂y′。"],
      ["y'' = 0", "A straight ramp is not the fastest.", "直的斜面不是最快的。"],
    ),
    reason: t(
      "$f$ does not contain $x$, so $f - y'\\dfrac{\\partial f}{\\partial y'} = \\dfrac{1}{\\sqrt{y}\\sqrt{1 + (y')^2}}$ is constant: $y\\left[1 + (y')^2\\right] = C$, the equation of a cycloid.",
      "$f$ 不含 $x$，所以 $f - y'\\dfrac{\\partial f}{\\partial y'} = \\dfrac{1}{\\sqrt{y}\\sqrt{1 + (y')^2}}$ 为常数：$y\\left[1 + (y')^2\\right] = C$，这是摆线的方程。",
    ),
  },
];

const elKP: KnowledgePointDef = {
  id: "the-euler-lagrange-equation",
  title: t("The Euler–Lagrange equation", "欧拉—拉格朗日方程"),
  explanation: t(
    `A **functional** $S = \\displaystyle\\int_{x_1}^{x_2} f(y, y', x)\\,dx$ gives a number for each curve $y(x)$ between two fixed ends. The curve that makes $S$ stationary satisfies the **Euler–Lagrange equation**

$$\\frac{\\partial f}{\\partial y} - \\frac{d}{dx}\\frac{\\partial f}{\\partial y'} = 0.$$

Two shortcuts: if $f$ has no $y$, then $\\partial f/\\partial y'$ is constant; if $f$ has no $x$, then $f - y'\\,\\partial f/\\partial y'$ is constant.

> **Watch out.** Treat $y$ and $y'$ as independent when taking partial derivatives, then take the total derivative $d/dx$, which acts on $x$, $y$ and $y'$ alike.`,
    `**泛函** $S = \\displaystyle\\int_{x_1}^{x_2} f(y, y', x)\\,dx$ 对两端固定的每条曲线 $y(x)$ 给出一个数。使 $S$ 取驻值的曲线满足**欧拉—拉格朗日方程**

$$\\frac{\\partial f}{\\partial y} - \\frac{d}{dx}\\frac{\\partial f}{\\partial y'} = 0。$$

两个捷径：若 $f$ 不含 $y$，则 $\\partial f/\\partial y'$ 为常数；若 $f$ 不含 $x$，则 $f - y'\\,\\partial f/\\partial y'$ 为常数。

> **注意。** 求偏导时把 $y$ 和 $y'$ 当作独立变量，然后再求全导数 $d/dx$，它对 $x$、$y$、$y'$ 都起作用。`,
  ),
  generate: (rng) =>
    fromBank(rng, elBank, t("Substitute the answer back into the Euler–Lagrange equation. ✓", "把答案代回欧拉—拉格朗日方程。✓")),
};

const geodesicCases: readonly { R: number; dphi: number; dz: number }[] = [
  { R: 0.5, dphi: 180, dz: 1 },
  { R: 1, dphi: 90, dz: 2 },
  { R: 0.2, dphi: 360, dz: 0.5 },
  { R: 2, dphi: 60, dz: 3 },
  { R: 0.3, dphi: 270, dz: 0.8 },
  { R: 1.5, dphi: 120, dz: 1.2 },
  { R: 0.1, dphi: 720, dz: 0.6 },
  { R: 3, dphi: 45, dz: 4 },
  { R: 0.8, dphi: 150, dz: 2.5 },
  { R: 0.05, dphi: 1080, dz: 0.4 },
  { R: 2.5, dphi: 30, dz: 0.9 },
  { R: 0.6, dphi: 240, dz: 1.8 },
];

const geodesicKP = quantityKP(
  "shortest-path-on-a-cylinder",
  t("The shortest path on a cylinder", "圆柱面上的最短路径"),
  t(
    `On a cylinder of radius $R$, describe a path by $z(\\varphi)$. A small step has length $ds = \\sqrt{R^2\\,d\\varphi^2 + dz^2}$, so the length is $\\displaystyle\\int \\sqrt{R^2 + (z')^2}\\,d\\varphi$. Since $f$ has no $z$, the Euler–Lagrange equation makes $z'$ constant: the shortest path is a **helix**.

Unroll the cylinder into a flat sheet and the helix becomes a straight line with sides $R\\Delta\\varphi$ and $\\Delta z$:

$$s = \\sqrt{(R\\Delta\\varphi)^2 + (\\Delta z)^2}.$$

> **Watch out.** Measure $\\Delta\\varphi$ in radians, and stay on the surface: the straight chord through the inside is shorter but not allowed.`,
    `在半径为 $R$ 的圆柱面上，用 $z(\\varphi)$ 描述一条路径。一小步的长度为 $ds = \\sqrt{R^2\\,d\\varphi^2 + dz^2}$，所以路径长为 $\\displaystyle\\int \\sqrt{R^2 + (z')^2}\\,d\\varphi$。因为 $f$ 不含 $z$，欧拉—拉格朗日方程使 $z'$ 为常数：最短路径是**螺旋线**。

把圆柱面展开成平面，螺旋线变成直线，两条直角边为 $R\\Delta\\varphi$ 和 $\\Delta z$：

$$s = \\sqrt{(R\\Delta\\varphi)^2 + (\\Delta z)^2}。$$

> **注意。** $\\Delta\\varphi$ 要用弧度，并且要留在面上：穿过内部的直弦更短，但不允许。`,
  ),
  geodesicCases,
  ({ R, dphi, dz }) => {
    const arc = R * rad(dphi);
    const s = Math.sqrt(arc * arc + dz * dz);
    const chord = 2 * R * Math.abs(Math.sin(rad(dphi) / 2));
    return {
      prompt: t(
        `An ant walks on the surface of a cylinder of radius $${R}\\ \\mathrm{m}$ from one point to another that is $${dz}\\ \\mathrm{m}$ higher and $${dphi}^\\circ$ further round the axis, winding round in that direction. How long is the shortest such path?`,
        `一只蚂蚁在半径为 $${R}\\ \\mathrm{m}$ 的圆柱面上从一点爬到另一点，后者高 $${dz}\\ \\mathrm{m}$，并绕轴沿同一方向多转 $${dphi}^\\circ$。这样的最短路径有多长？`,
      ),
      answer: s,
      unit: "m",
      mistakes: [
        miss(
          arc + dz,
          "Going round and then up is not shortest: the sides of a right triangle add as squares.",
          "先绕再上不是最短的：直角三角形的两条边按平方相加。",
        ),
        miss(
          Math.sqrt(chord * chord + dz * dz),
          "That straight line passes through the inside of the cylinder.",
          "这条直线穿过了圆柱内部。",
        ),
        miss(Math.sqrt((R * dphi) ** 2 + dz * dz), "Measure the angle in radians.", "角度要用弧度。"),
      ],
      reason: t(
        `Unrolled, the path is the hypotenuse of a triangle with sides $R\\Delta\\varphi = ${R} \\times ${sh(rad(dphi))} = ${qv(arc, "m")}$ and $\\Delta z = ${dz}\\ \\mathrm{m}$: $s = \\sqrt{${sh(arc)}^2 + ${dz}^2} = ${qv(s, "m")}$.`,
        `展开后，路径是两条直角边为 $R\\Delta\\varphi = ${R} \\times ${sh(rad(dphi))} = ${qv(arc, "m")}$ 和 $\\Delta z = ${dz}\\ \\mathrm{m}$ 的三角形的斜边：$s = \\sqrt{${sh(arc)}^2 + ${dz}^2} = ${qv(s, "m")}$。`,
      ),
      check: t(
        `$s$ is longer than each side, $${sh(arc)}$ and $${dz}$, and shorter than their sum $${sh(arc + dz)}$. ✓`,
        `$s$ 比每条直角边 $${sh(arc)}$ 和 $${dz}$ 都长，又比它们的和 $${sh(arc + dz)}$ 短。✓`,
      ),
    };
  },
);

const brachCases: readonly number[] = [0.5, 1, 2, 0.2, 5, 0.8, 1.5, 3, 0.1, 10, 0.3, 4];

const brachKP = quantityKP(
  "time-down-a-brachistochrone",
  t("The time down a brachistochrone", "沿最速降线下滑的时间"),
  t(
    `A bead starting from rest slides without friction from one point to a lower one. Which wire shape gets it there soonest? With $y$ measured downward the speed is $\\sqrt{2gy}$, so the time is $\\displaystyle\\int \\frac{\\sqrt{1 + (y')^2}}{\\sqrt{2gy}}\\,dx$, and the Euler–Lagrange equation gives a **cycloid**, the curve traced by a point on the rim of a rolling circle of radius $a$:

$$x = a(\\theta - \\sin\\theta), \\qquad y = a(1 - \\cos\\theta).$$

From the cusp to the lowest point, $\\theta$ from $0$ to $\\pi$, the time is

$$t = \\pi\\sqrt{\\frac{a}{g}}.$$

The lowest point is $\\pi a$ across and $2a$ down.

> **Watch out.** The cycloid beats the straight ramp even though it is longer: it drops steeply first and gains speed early.`,
    `小珠从静止开始无摩擦地从一点滑到较低的另一点。什么形状的导轨让它最快到达？取 $y$ 向下，速度为 $\\sqrt{2gy}$，时间为 $\\displaystyle\\int \\frac{\\sqrt{1 + (y')^2}}{\\sqrt{2gy}}\\,dx$，欧拉—拉格朗日方程给出**摆线**，即半径为 $a$ 的圆滚动时圆周上一点画出的曲线：

$$x = a(\\theta - \\sin\\theta), \\qquad y = a(1 - \\cos\\theta)。$$

从尖点到最低点，$\\theta$ 从 $0$ 到 $\\pi$，所用时间为

$$t = \\pi\\sqrt{\\frac{a}{g}}。$$

最低点在水平方向 $\\pi a$、竖直向下 $2a$ 处。

> **注意。** 摆线比直的斜面长，却比它快：它先陡降，早早获得速度。`,
  ),
  brachCases,
  (a) => {
    const time = Math.PI * Math.sqrt(a / g);
    const L = a * Math.sqrt(Math.PI ** 2 + 4);
    const straight = L / Math.sqrt(a * g);
    return {
      prompt: withT(
        t(
          `A bead slides from rest without friction down a wire bent into a cycloid, the curve traced by a point on a circle of radius $${a}\\ \\mathrm{m}$ rolling along the underside of a horizontal line. How long does it take from the top cusp to the lowest point, $${sh(Math.PI * a)}\\ \\mathrm{m}$ across and $${sh(2 * a)}\\ \\mathrm{m}$ down?`,
          `小珠从静止开始无摩擦地沿弯成摆线的导线滑下，这条摆线是半径为 $${a}\\ \\mathrm{m}$ 的圆沿水平线下侧滚动时圆周上一点画出的。从顶部尖点滑到最低点（水平距离 $${sh(Math.PI * a)}\\ \\mathrm{m}$，下降 $${sh(2 * a)}\\ \\mathrm{m}$）要多长时间？`,
        ),
        takeG,
      ),
      answer: time,
      unit: "s",
      mistakes: [
        miss(straight, "That is the time down a straight ramp to the same point, which is slower.", "这是沿直斜面滑到同一点的时间，更慢。"),
        miss(Math.sqrt(a / g), "The time from the cusp to the bottom is π√(a/g).", "从尖点到底部的时间是 π√(a/g)。"),
        miss(
          Math.sqrt((2 * 2 * a) / g),
          "That is the time to fall straight down 2a, but the bead must also move across.",
          "这是竖直下落 2a 的时间，但小珠还要水平移动。",
        ),
      ],
      reason: t(
        `$t = \\pi\\sqrt{\\dfrac{a}{g}} = \\pi\\sqrt{\\dfrac{${a}}{9.8}} = ${qv(time, "s")}$.`,
        `$t = \\pi\\sqrt{\\dfrac{a}{g}} = \\pi\\sqrt{\\dfrac{${a}}{9.8}} = ${qv(time, "s")}$。`,
      ),
      check: t(
        `A straight ramp to the same point, length $${sh(L)}\\ \\mathrm{m}$, takes $${qv(straight, "s")}$, longer than the cycloid. ✓`,
        `沿长 $${sh(L)}\\ \\mathrm{m}$ 的直斜面到同一点要 $${qv(straight, "s")}$，比摆线慢。✓`,
      ),
    };
  },
);

/** calculusOfVariations is the topic of functionals and the Euler–Lagrange equation that makes them stationary. */
export const calculusOfVariations: TopicDef = {
  id: "calculus-of-variations",
  title: t("The Calculus of Variations", "变分法"),
  summary: t(
    "Write the Euler–Lagrange equation ∂f/∂y − d/dx ∂f/∂y′ = 0 for a functional, find the shortest path on a cylinder, and find the time down a brachistochrone.",
    "对泛函写出欧拉—拉格朗日方程 ∂f/∂y − d/dx ∂f/∂y′ = 0，求圆柱面上的最短路径，并求沿最速降线下滑的时间。",
  ),
  strand: "methods",
  prerequisites: ["shm-from-the-differential-equation"],
  encompasses: [],
  intro: t(
    `Ordinary calculus finds the number that makes a function smallest. The calculus of variations finds the whole curve that makes an integral smallest: the shortest road, the fastest slide, the least time for light.

The answer is always a differential equation, the Euler–Lagrange equation. The same equation will soon give us the laws of motion themselves.

In this lesson we derive and use the Euler–Lagrange equation.`,
    `普通微积分求使函数最小的那个数。变分法求使一个积分最小的整条曲线：最短的路、最快的滑道、光走的最短时间。

答案总是一个微分方程，即欧拉—拉格朗日方程。很快我们会看到，同一个方程给出运动定律本身。

这节课推导并运用欧拉—拉格朗日方程。`,
  ),
  knowledgePoints: [elKP, geodesicKP, brachKP],
};

// Generalized coordinates

const dofCases: readonly { system: Text; n: number; reason: Text; wrong: number; why: Text }[] = [
  {
    system: t("a double pendulum swinging in a vertical plane", "在竖直平面内摆动的双摆"),
    n: 2,
    reason: t(
      "Two particles in a plane have $2 \\times 2 = 4$ coordinates; the two rods fix two distances: $4 - 2 = 2$, the angles $\\theta_1$ and $\\theta_2$.",
      "平面上两个质点有 $2 \\times 2 = 4$ 个坐标；两根杆固定两个距离：$4 - 2 = 2$，即角 $\\theta_1$ 和 $\\theta_2$。",
    ),
    wrong: 4,
    why: t("Subtract one constraint for each rod.", "每根杆减去一个约束。"),
  },
  {
    system: t("a bead sliding on a fixed curved wire", "在固定弯曲导线上滑动的小珠"),
    n: 1,
    reason: t(
      "One particle in space has 3 coordinates; the wire, a curve, imposes 2 conditions: $3 - 2 = 1$, the distance along the wire.",
      "空间中一个质点有 3 个坐标；导线是一条曲线，给出 2 个条件：$3 - 2 = 1$，即沿导线的距离。",
    ),
    wrong: 2,
    why: t("A curve in space is fixed by two equations, not one.", "空间曲线由两个方程确定，不是一个。"),
  },
  {
    system: t("a rigid body moving freely in space", "在空间中自由运动的刚体"),
    n: 6,
    reason: t("Three coordinates fix the centre of mass and three angles its orientation: 6.", "三个坐标确定质心，三个角确定取向：6。"),
    wrong: 3,
    why: t("A rigid body can also turn about three axes.", "刚体还能绕三个轴转动。"),
  },
  {
    system: t(
      "a dumbbell, two particles joined by a light rigid rod, moving freely in space",
      "哑铃，即用轻刚性杆连接的两个质点，在空间中自由运动",
    ),
    n: 5,
    reason: t(
      "Two particles have $2 \\times 3 = 6$ coordinates; the rod fixes their distance: $6 - 1 = 5$, the centre of mass and two angles of the axis.",
      "两个质点有 $2 \\times 3 = 6$ 个坐标；杆固定它们的距离：$6 - 1 = 5$，即质心和轴的两个角。",
    ),
    wrong: 6,
    why: t("The rod fixes the distance between the particles.", "杆固定了两个质点间的距离。"),
  },
  {
    system: t("a particle sliding on the surface of a fixed sphere", "在固定球面上滑动的质点"),
    n: 2,
    reason: t(
      "Three coordinates minus one condition $r = R$: 2, the angles $\\theta$ and $\\varphi$.",
      "三个坐标减去一个条件 $r = R$：2，即角 $\\theta$ 和 $\\varphi$。",
    ),
    wrong: 3,
    why: t("Staying on the surface is one constraint.", "保持在面上是一个约束。"),
  },
  {
    system: t("a spherical pendulum, a bob on a string free to swing in any direction", "球面摆，即可向任何方向摆动的摆球"),
    n: 2,
    reason: t(
      "The bob stays at distance $\\ell$ from the pivot: $3 - 1 = 2$, the angles $\\theta$ and $\\varphi$.",
      "摆球与支点的距离保持为 $\\ell$：$3 - 1 = 2$，即角 $\\theta$ 和 $\\varphi$。",
    ),
    wrong: 1,
    why: t("A spherical pendulum is not confined to one plane.", "球面摆不限于一个平面。"),
  },
  {
    system: t("an Atwood machine, two masses hanging from a string over a fixed pulley", "阿特伍德机，即跨过定滑轮的绳两端挂的两个物体"),
    n: 1,
    reason: t(
      "Each mass moves only up and down, and the string ties their heights together: $2 - 1 = 1$.",
      "每个物体只能上下运动，绳子把它们的高度联系起来：$2 - 1 = 1$。",
    ),
    wrong: 2,
    why: t("The fixed length of the string ties the two heights.", "绳长固定把两个高度联系起来。"),
  },
  {
    system: t("a wheel rolling without slipping along a straight track", "沿直线轨道无滑动滚动的轮子"),
    n: 1,
    reason: t(
      "Position $x$ and angle $\\varphi$, tied by $x = R\\varphi$: $2 - 1 = 1$.",
      "位置 $x$ 和转角 $\\varphi$ 由 $x = R\\varphi$ 联系：$2 - 1 = 1$。",
    ),
    wrong: 2,
    why: t("Rolling without slipping ties the turning to the moving.", "无滑动滚动把转动与平动联系起来。"),
  },
  {
    system: t("a triple pendulum swinging in a vertical plane", "在竖直平面内摆动的三摆"),
    n: 3,
    reason: t("Three particles in a plane, $6$ coordinates, minus three rod lengths: 3.", "平面上三个质点，$6$ 个坐标，减去三根杆长：3。"),
    wrong: 6,
    why: t("Subtract one constraint for each rod.", "每根杆减去一个约束。"),
  },
  {
    system: t(
      "a bead on a circular hoop that is turned about a vertical diameter at a fixed rate",
      "套在以固定角速度绕竖直直径转动的圆环上的小珠",
    ),
    n: 1,
    reason: t(
      "The hoop's motion is prescribed, so only the bead's angle $\\theta$ on the hoop is free: 1.",
      "圆环的运动是给定的，只有小珠在环上的角度 $\\theta$ 是自由的：1。",
    ),
    wrong: 2,
    why: t("The hoop's rotation is given, not a free coordinate.", "圆环的转动是给定的，不是自由坐标。"),
  },
  {
    system: t("a block sliding on a smooth wedge that itself slides on a smooth floor", "在光滑楔块上滑动的木块，楔块本身在光滑地面上滑动"),
    n: 2,
    reason: t(
      "The wedge's position along the floor and the block's distance along the slope: 2.",
      "楔块沿地面的位置和木块沿斜面的距离：2。",
    ),
    wrong: 1,
    why: t("The wedge is free to move too.", "楔块也能自由运动。"),
  },
  {
    system: t(
      "three particles joined by light rigid rods into a triangle, moving freely in space",
      "用轻刚性杆连成三角形、在空间中自由运动的三个质点",
    ),
    n: 6,
    reason: t("Nine coordinates minus three rod lengths: 6, as for any rigid body.", "九个坐标减去三根杆长：6，和任何刚体一样。"),
    wrong: 9,
    why: t("The three rods fix three distances.", "三根杆固定了三个距离。"),
  },
];

const dofKP = quantityKP(
  "counting-degrees-of-freedom",
  t("Counting degrees of freedom", "数自由度"),
  t(
    `The **degrees of freedom** of a system are the number of independent quantities needed to fix its configuration. For $N$ particles in space, start from $3N$ coordinates (or $2N$ in a plane) and subtract one for each independent equation of constraint:

$$n = 3N - (\\text{number of constraints}).$$

A rod of fixed length, a surface, or rolling without slipping each give constraint equations. The $n$ quantities chosen to describe the system, such as angles or distances along a wire, are its **generalized coordinates**.

> **Watch out.** A curve in space takes two equations, a surface one; and a motion that is prescribed, such as a hoop turned at a fixed rate, is not a degree of freedom.`,
    `系统的**自由度**是确定它的位形所需的独立量的个数。对空间中 $N$ 个质点，从 $3N$ 个坐标（平面上 $2N$ 个）开始，每个独立的约束方程减去一个：

$$n = 3N - (\\text{约束数})。$$

长度固定的杆、曲面、无滑动滚动都给出约束方程。用来描述系统的这 $n$ 个量，如角度或沿导线的距离，就是它的**广义坐标**。

> **注意。** 空间曲线要两个方程，曲面一个；给定的运动，如以固定角速度转动的圆环，不是自由度。`,
  ),
  dofCases,
  ({ system, n, reason, wrong, why }) => ({
    prompt: t(`How many degrees of freedom does ${system.en} have?`, `${system["zh-CN"]}有几个自由度？`),
    answer: n,
    unit: "",
    mistakes: [{ value: num(wrong), why }],
    reason,
    check: t(
      `Exactly ${n} numbers fix the configuration, and each can be changed without the others. ✓`,
      `恰好 ${n} 个数确定位形，且每个都能独立改变。✓`,
    ),
  }),
);

type Holonomy = "holonomic" | "non";
const holonomyCategories: Record<Holonomy, Category> = {
  holonomic: {
    name: t("Holonomic", "完整约束"),
    not: t("A holonomic constraint is an equation among the coordinates and time alone.", "完整约束是只含坐标和时间的等式。"),
  },
  non: {
    name: t("Nonholonomic", "非完整约束"),
    not: t(
      "Can the constraint be written as an equation among the coordinates alone? Then it is holonomic.",
      "约束能否写成只含坐标的等式？能，就是完整约束。",
    ),
  },
};

const holonomyCases: readonly Case<Holonomy>[] = [
  {
    q: t("A bead must stay on a fixed wire.", "小珠必须留在固定的导线上。"),
    k: "holonomic",
    reason: t(
      "The wire is two equations $f(x, y, z) = 0$, $g(x, y, z) = 0$: **holonomic**.",
      "导线是两个方程 $f(x, y, z) = 0$、$g(x, y, z) = 0$：**完整约束**。",
    ),
  },
  {
    q: t("A particle must stay inside a spherical bowl, $r \\le R$.", "质点必须留在球形碗内，$r \\le R$。"),
    k: "non",
    reason: t("An inequality is not an equation: **nonholonomic**.", "不等式不是等式：**非完整约束**。"),
  },
  {
    q: t(
      "A coin rolls without slipping on a table and is free to turn its direction of rolling.",
      "硬币在桌面上无滑动地滚动，并可以改变滚动方向。",
    ),
    k: "non",
    reason: t(
      "The rolling condition links velocities, and it cannot be integrated into an equation among coordinates once the coin can steer: **nonholonomic**.",
      "滚动条件联系的是速度；硬币能转向时它不能积分成坐标之间的等式：**非完整约束**。",
    ),
  },
  {
    q: t("A wheel rolls without slipping along a straight track.", "轮子沿直线轨道无滑动地滚动。"),
    k: "holonomic",
    reason: t(
      "$\\dot x = R\\dot\\varphi$ integrates to $x = R\\varphi + C$: **holonomic**.",
      "$\\dot x = R\\dot\\varphi$ 积分得 $x = R\\varphi + C$：**完整约束**。",
    ),
  },
  {
    q: t("The two ends of a rigid rod stay a fixed distance apart.", "刚性杆两端保持固定距离。"),
    k: "holonomic",
    reason: t(
      "$|\\mathbf r_1 - \\mathbf r_2| = \\ell$ is an equation: **holonomic**.",
      "$|\\mathbf r_1 - \\mathbf r_2| = \\ell$ 是一个等式：**完整约束**。",
    ),
  },
  {
    q: t(
      "A pendulum's string is pulled in so that its length is $\\ell(t) = \\ell_0 - ct$.",
      "收短摆绳，使摆长 $\\ell(t) = \\ell_0 - ct$。",
    ),
    k: "holonomic",
    reason: t(
      "$r = \\ell_0 - ct$ is an equation among coordinates and time: **holonomic**, though it depends on time.",
      "$r = \\ell_0 - ct$ 是坐标与时间的等式：**完整约束**，只是含时间。",
    ),
  },
  {
    q: t("Gas molecules must stay inside a closed box.", "气体分子必须留在封闭的盒子内。"),
    k: "non",
    reason: t(
      "The walls give inequalities such as $0 \\le x \\le L$: **nonholonomic**.",
      "器壁给出 $0 \\le x \\le L$ 之类的不等式：**非完整约束**。",
    ),
  },
  {
    q: t("A particle slides on the surface of a cone $z = r\\cot\\alpha$.", "质点在锥面 $z = r\\cot\\alpha$ 上滑动。"),
    k: "holonomic",
    reason: t("The surface is one equation: **holonomic**.", "曲面是一个方程：**完整约束**。"),
  },
  {
    q: t("A ball rolls without slipping on a rough horizontal plane in any direction.", "球在粗糙水平面上沿任意方向无滑动地滚动。"),
    k: "non",
    reason: t(
      "The no-slip condition relates velocities and cannot be integrated: the ball can return to the same spot turned differently. **Nonholonomic**.",
      "无滑动条件联系的是速度，不能积分：球回到同一点时可以转了不同的角度。**非完整约束**。",
    ),
  },
  {
    q: t("Two masses are joined by a string over a fixed pulley.", "两个物体用跨过定滑轮的绳相连。"),
    k: "holonomic",
    reason: t("$y_1 + y_2 = \\text{const}$ is an equation: **holonomic**.", "$y_1 + y_2 = \\text{常数}$ 是一个等式：**完整约束**。"),
  },
  {
    q: t("A skate's blade can move only along its own length but the skater can steer it.", "冰刀只能沿刀刃方向移动，但滑冰者可以转向。"),
    k: "non",
    reason: t(
      "The condition is on the direction of the velocity, $\\dot y\\cos\\theta = \\dot x\\sin\\theta$, which cannot be integrated: **nonholonomic**.",
      "条件限制速度方向，$\\dot y\\cos\\theta = \\dot x\\sin\\theta$，不能积分：**非完整约束**。",
    ),
  },
  {
    q: t("A particle must stay on or outside the surface of a planet, $r \\ge R$.", "质点必须在行星表面上或表面外，$r \\ge R$。"),
    k: "non",
    reason: t("An inequality: **nonholonomic**.", "不等式：**非完整约束**。"),
  },
];

const holonomyKP: KnowledgePointDef = {
  id: "holonomic-and-nonholonomic-constraints",
  title: t("Holonomic and nonholonomic constraints", "完整约束与非完整约束"),
  explanation: t(
    `A constraint is **holonomic** if it can be written as an equation among the coordinates and perhaps time, $f(q_1, \\dots, q_n, t) = 0$. Each such equation removes one coordinate, and Lagrange's method works directly.

A constraint is **nonholonomic** if it is an inequality, such as a wall $r \\le R$, or a condition on velocities that cannot be integrated, such as a coin rolling on a table and free to steer.

> **Watch out.** Rolling on a straight line is holonomic, since $\\dot x = R\\dot\\varphi$ integrates to $x = R\\varphi$; rolling on a plane with steering is not.`,
    `如果约束能写成坐标（也许还有时间）之间的等式 $f(q_1, \\dots, q_n, t) = 0$，它就是**完整约束**。每个这样的方程消去一个坐标，拉格朗日方法可以直接使用。

如果约束是不等式，如器壁 $r \\le R$，或是不能积分的速度条件，如在桌面上滚动并能转向的硬币，它就是**非完整约束**。

> **注意。** 沿直线滚动是完整约束，因为 $\\dot x = R\\dot\\varphi$ 积分得 $x = R\\varphi$；在平面上能转向的滚动则不是。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      holonomyCategories,
      holonomyCases,
      t("Try to write the constraint as one equation among coordinates and time. ✓", "试着把约束写成坐标与时间之间的一个等式。✓"),
    ),
};

const coordBank: readonly Situation[] = [
  {
    q: t(
      "Which generalized coordinates suit a spherical pendulum, a bob on a string of fixed length free to swing in any direction?",
      "球面摆（摆长固定、可向任何方向摆动）适合用哪组广义坐标？",
    ),
    a: t("The polar angle $\\theta$ from the vertical and the azimuth $\\varphi$", "与竖直方向的极角 $\\theta$ 和方位角 $\\varphi$"),
    wrong: [
      {
        text: t("$x$, $y$ and $z$ of the bob", "摆球的 $x$、$y$、$z$"),
        why: t(
          "Those are three coordinates for two degrees of freedom; one equation ties them.",
          "这是三个坐标，自由度只有两个；它们之间有一个方程。",
        ),
      },
      {
        text: t("The angle $\\theta$ alone", "只用角 $\\theta$"),
        why: t("The bob can also swing round the vertical.", "摆球还能绕竖直方向转。"),
      },
      {
        text: t("The length of the string and $\\theta$", "摆长和 $\\theta$"),
        why: t("The length is fixed, not a coordinate.", "摆长是固定的，不是坐标。"),
      },
    ],
    reason: t(
      "The bob lies on a sphere of radius $\\ell$, two degrees of freedom: spherical angles $\\theta$ and $\\varphi$.",
      "摆球在半径为 $\\ell$ 的球面上，有两个自由度：球坐标角 $\\theta$ 和 $\\varphi$。",
    ),
  },
  {
    q: t("Which generalized coordinates suit a double pendulum in a vertical plane?", "竖直平面内的双摆适合用哪组广义坐标？"),
    a: t("The angles $\\theta_1$ and $\\theta_2$ of the two rods from the vertical", "两根杆与竖直方向的夹角 $\\theta_1$ 和 $\\theta_2$"),
    wrong: [
      { text: t("$\\theta_1$ alone", "只用 $\\theta_1$"), why: t("The lower rod swings independently.", "下面那根杆独立摆动。") },
      {
        text: t("The four coordinates $x_1, y_1, x_2, y_2$", "四个坐标 $x_1, y_1, x_2, y_2$"),
        why: t("The rods impose two constraints; only two are independent.", "两根杆给出两个约束，只有两个独立。"),
      },
      {
        text: t("$\\theta_1$ and the angle between the rods measured from the top pivot", "$\\theta_1$ 和从顶端支点量起的两杆连线角"),
        why: t(
          "That works in principle but makes the energy needlessly tangled; each rod's own angle is natural.",
          "原则上可以，但能量写起来很乱；每根杆自身的角最自然。",
        ),
      },
    ],
    reason: t(
      "Two degrees of freedom, and each rod's angle fixes one bob relative to the previous point.",
      "两个自由度，每根杆的角确定一个摆球相对前一点的位置。",
    ),
  },
  {
    q: t("Which generalized coordinate suits a bead sliding on a fixed helical wire?", "在固定螺旋形导线上滑动的小珠适合用哪个广义坐标？"),
    a: t("The angle $\\varphi$ round the helix's axis", "绕螺旋线轴的角 $\\varphi$"),
    wrong: [
      {
        text: t("$\\varphi$ and the height $z$", "$\\varphi$ 和高度 $z$"),
        why: t("On the helix $z = c\\varphi$, so the two are not independent.", "螺旋线上 $z = c\\varphi$，二者不独立。"),
      },
      { text: t("$x$ and $y$", "$x$ 和 $y$"), why: t("One degree of freedom needs one coordinate.", "一个自由度只要一个坐标。") },
      { text: t("The radius of the helix", "螺旋线的半径"), why: t("The radius is fixed.", "半径是固定的。") },
    ],
    reason: t(
      "A wire leaves one degree of freedom; $\\varphi$ fixes $x = R\\cos\\varphi$, $y = R\\sin\\varphi$ and $z = c\\varphi$.",
      "导线只留一个自由度；$\\varphi$ 确定 $x = R\\cos\\varphi$、$y = R\\sin\\varphi$、$z = c\\varphi$。",
    ),
  },
  {
    q: t(
      "Which generalized coordinates suit a planet moving round the Sun, taken as fixed?",
      "绕（视为不动的）太阳运动的行星适合用哪组广义坐标？",
    ),
    a: t("Polar coordinates $r$ and $\\varphi$ in the plane of the orbit", "轨道平面内的极坐标 $r$ 和 $\\varphi$"),
    wrong: [
      {
        text: t("$x$ and $y$", "$x$ 和 $y$"),
        why: t("They work but hide the symmetry: the potential depends only on $r$.", "可以用，但掩盖了对称性：势能只依赖 $r$。"),
      },
      { text: t("$r$ alone", "只用 $r$"), why: t("The planet also moves round.", "行星还绕着转。") },
      {
        text: t("$r$, $\\theta$ and $\\varphi$, all three", "$r$、$\\theta$、$\\varphi$ 三个"),
        why: t("The orbit stays in a plane, so two suffice.", "轨道在一个平面内，两个就够。"),
      },
    ],
    reason: t(
      "The force is central, so the motion stays in a plane and depends on $r$: polar coordinates make $\\varphi$ cyclic.",
      "力是有心力，运动在一个平面内且只与 $r$ 有关：用极坐标，$\\varphi$ 是循环坐标。",
    ),
  },
  {
    q: t("Which generalized coordinate suits a block sliding down a fixed smooth incline?", "沿固定光滑斜面下滑的木块适合用哪个广义坐标？"),
    a: t("The distance $s$ along the slope", "沿斜面的距离 $s$"),
    wrong: [
      { text: t("$x$ and $y$", "$x$ 和 $y$"), why: t("They are tied by the slope's equation.", "它们由斜面方程联系。") },
      { text: t("The angle of the slope", "斜面的倾角"), why: t("The angle is fixed.", "倾角是固定的。") },
      {
        text: t("The height $h$ and the distance $s$", "高度 $h$ 和距离 $s$"),
        why: t("$h = s\\sin\\alpha$: not independent.", "$h = s\\sin\\alpha$：不独立。"),
      },
    ],
    reason: t(
      "One degree of freedom; $s$ makes the kinetic energy simply $\\tfrac12m\\dot s^2$.",
      "一个自由度；用 $s$，动能就是 $\\tfrac12m\\dot s^2$。",
    ),
  },
  {
    q: t(
      "Which generalized coordinates suit a block sliding on a smooth wedge that slides on a smooth floor?",
      "在光滑楔块上滑动、楔块又在光滑地面上滑动的木块，适合用哪组广义坐标？",
    ),
    a: t("The wedge's position $X$ and the block's distance $s$ along the slope", "楔块的位置 $X$ 和木块沿斜面的距离 $s$"),
    wrong: [
      { text: t("$s$ alone", "只用 $s$"), why: t("The wedge moves too.", "楔块也在动。") },
      { text: t("$X$ alone", "只用 $X$"), why: t("The block moves on the wedge.", "木块在楔块上运动。") },
      {
        text: t("The block's $x$ and $y$ and the wedge's $X$", "木块的 $x$、$y$ 和楔块的 $X$"),
        why: t("Staying on the slope ties $x$, $y$ and $X$: only two are free.", "留在斜面上把 $x$、$y$、$X$ 联系起来：只有两个自由。"),
      },
    ],
    reason: t("Two degrees of freedom; $X$ and $s$ each describe one motion simply.", "两个自由度；$X$ 和 $s$ 各自简单地描述一个运动。"),
  },
  {
    q: t(
      "Which generalized coordinate suits an Atwood machine, two masses on a string over a fixed pulley?",
      "阿特伍德机（跨过定滑轮的绳两端挂两个物体）适合用哪个广义坐标？",
    ),
    a: t("The distance $x$ that one mass has descended", "一个物体下降的距离 $x$"),
    wrong: [
      {
        text: t("The heights $y_1$ and $y_2$ of both masses", "两个物体的高度 $y_1$ 和 $y_2$"),
        why: t("The string ties them: $y_1 + y_2$ is fixed.", "绳把它们联系起来：$y_1 + y_2$ 固定。"),
      },
      {
        text: t("The tension in the string", "绳中的张力"),
        why: t("A force is not a coordinate; Lagrange's method does not need it.", "力不是坐标；拉格朗日方法不需要它。"),
      },
      { text: t("The length of the string", "绳长"), why: t("That is fixed.", "绳长是固定的。") },
    ],
    reason: t(
      "One degree of freedom: when one mass descends $x$, the other rises $x$.",
      "一个自由度：一个物体下降 $x$，另一个就上升 $x$。",
    ),
  },
  {
    q: t(
      "Which generalized coordinate suits a bead on a hoop that is turned about its vertical diameter at a fixed rate $\\omega$?",
      "套在以固定角速度 $\\omega$ 绕竖直直径转动的圆环上的小珠，适合用哪个广义坐标？",
    ),
    a: t("The bead's angle $\\theta$ from the bottom of the hoop", "小珠与圆环最低点所成的角 $\\theta$"),
    wrong: [
      {
        text: t("$\\theta$ and the hoop's angle $\\varphi$", "$\\theta$ 和圆环转角 $\\varphi$"),
        why: t("$\\varphi = \\omega t$ is prescribed, not free.", "$\\varphi = \\omega t$ 是给定的，不是自由的。"),
      },
      {
        text: t("The hoop's angle $\\varphi$", "圆环转角 $\\varphi$"),
        why: t("$\\varphi = \\omega t$ is prescribed, not free.", "$\\varphi = \\omega t$ 是给定的，不是自由的。"),
      },
      {
        text: t("The bead's height alone", "只用小珠的高度"),
        why: t("A height does not tell which side of the hoop the bead is on.", "高度不能说明小珠在圆环哪一侧。"),
      },
    ],
    reason: t(
      "The hoop's rotation is given, so the bead has one degree of freedom, its angle on the hoop.",
      "圆环的转动是给定的，所以小珠只有一个自由度，即它在环上的角度。",
    ),
  },
  {
    q: t(
      "Which generalized coordinates suit a particle sliding on the inside of an upright cone?",
      "在竖直圆锥内表面上滑动的质点适合用哪组广义坐标？",
    ),
    a: t("The distance $r$ from the axis and the angle $\\varphi$ round it", "到轴的距离 $r$ 和绕轴的角 $\\varphi$"),
    wrong: [
      {
        text: t("$r$, $\\varphi$ and $z$", "$r$、$\\varphi$ 和 $z$"),
        why: t("On the cone $z = r\\cot\\alpha$.", "锥面上 $z = r\\cot\\alpha$。"),
      },
      { text: t("$z$ alone", "只用 $z$"), why: t("The particle can also move round.", "质点还能绕着转。") },
      { text: t("$\\varphi$ alone", "只用 $\\varphi$"), why: t("The particle can also slide up and down.", "质点还能上下滑。") },
    ],
    reason: t(
      "A surface leaves two degrees of freedom; cylindrical $r$ and $\\varphi$ use the cone's symmetry.",
      "曲面留下两个自由度；柱坐标 $r$ 和 $\\varphi$ 利用了圆锥的对称性。",
    ),
  },
  {
    q: t(
      "Which generalized coordinates suit two carts joined by a spring on a straight track?",
      "直轨道上用弹簧相连的两辆小车适合用哪组广义坐标？",
    ),
    a: t("The positions $x_1$ and $x_2$ of the carts", "两辆小车的位置 $x_1$ 和 $x_2$"),
    wrong: [
      {
        text: t("$x_1$ alone", "只用 $x_1$"),
        why: t("The spring stretches, so the carts move independently.", "弹簧会伸缩，两车独立运动。"),
      },
      { text: t("The spring's extension alone", "只用弹簧的伸长量"), why: t("The pair can also move as a whole.", "两车整体还能运动。") },
      {
        text: t("$x_1$, $x_2$ and the spring's length", "$x_1$、$x_2$ 和弹簧长度"),
        why: t("The length is $x_2 - x_1$: not independent.", "弹簧长度是 $x_2 - x_1$：不独立。"),
      },
    ],
    reason: t(
      "A spring is not a constraint: two degrees of freedom. The centre of mass and the separation would serve equally well.",
      "弹簧不是约束：两个自由度。用质心和间距也同样可以。",
    ),
  },
];

const coordKP: KnowledgePointDef = {
  id: "choosing-generalized-coordinates",
  title: t("Choosing generalized coordinates", "选择广义坐标"),
  explanation: t(
    `**Generalized coordinates** $q_1, \\dots, q_n$ are any $n$ independent quantities that fix the configuration of a system with $n$ degrees of freedom. They need not be lengths: angles, arc lengths and distances along a slope all serve.

Choose them so that the constraints hold automatically and the symmetry shows: angles for pendulums, polar coordinates for central forces, the distance along a slope or wire for a bead.

> **Watch out.** Use exactly as many coordinates as degrees of freedom. A quantity that is fixed, or prescribed in time, is not a coordinate.`,
    `**广义坐标** $q_1, \\dots, q_n$ 是确定 $n$ 个自由度系统位形的任意 $n$ 个独立量。它们不一定是长度：角度、弧长、沿斜面的距离都可以。

选择它们时，要让约束自动满足、对称性显现出来：摆用角度，有心力用极坐标，小珠用沿斜面或导线的距离。

> **注意。** 坐标个数要恰好等于自由度数。固定的量或随时间给定的量不是坐标。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      coordBank,
      t(
        "Count the degrees of freedom: the answer has exactly that many independent coordinates. ✓",
        "数一数自由度：答案中独立坐标的个数恰好等于它。✓",
      ),
    ),
};

/** generalizedCoordinates is the topic of degrees of freedom, constraints and the choice of generalized coordinates. */
export const generalizedCoordinates: TopicDef = {
  id: "generalized-coordinates",
  title: t("Generalized Coordinates and Constraints", "广义坐标与约束"),
  summary: t(
    "Count the degrees of freedom of a system, tell holonomic constraints from nonholonomic ones, and choose generalized coordinates that suit a system.",
    "数系统的自由度，区分完整约束与非完整约束，并选择适合系统的广义坐标。",
  ),
  strand: "mechanics",
  prerequisites: ["rolling-without-slipping"],
  encompasses: [],
  intro: t(
    `A pendulum bob moves in three dimensions, yet one angle tells you everything about where it is. The string removes the other two possibilities.

Lagrangian mechanics starts by counting what is really free in a system, and choosing the most convenient quantities to describe it. Forces of constraint, such as the tension in the string, then never need to be found.

In this lesson we count degrees of freedom and choose generalized coordinates.`,
    `摆球在三维空间中运动，但一个角就能说明它在哪里。绳子去掉了另外两种可能。

拉格朗日力学从数系统中真正自由的量开始，并选择最方便的量来描述它。这样，约束力（如绳中的张力）就根本不必求出。

这节课数自由度并选择广义坐标。`,
  ),
  knowledgePoints: [dofKP, holonomyKP, coordKP],
};

// Writing Lagrangians

type KeKind = "polar" | "spherical" | "hoop";
const keCases: readonly { kind: KeKind; m: number; a: number; b: number; c: number; d?: number }[] = [
  { kind: "polar", m: 2, a: 1.5, b: 3, c: 2 },
  { kind: "spherical", m: 0.5, a: 1.2, b: 30, c: 2, d: 3 },
  { kind: "hoop", m: 0.1, a: 0.4, b: 60, c: 3, d: 5 },
  { kind: "polar", m: 0.5, a: 2, b: -1, c: 1.5 },
  { kind: "spherical", m: 1, a: 0.8, b: 45, c: 1, d: 4 },
  { kind: "hoop", m: 0.2, a: 0.25, b: 90, c: 2, d: 6 },
  { kind: "polar", m: 3, a: 0.5, b: 2, c: 6 },
  { kind: "spherical", m: 2, a: 2, b: 60, c: 0.5, d: 1.5 },
  { kind: "hoop", m: 0.05, a: 0.3, b: 30, c: 4, d: 8 },
  { kind: "polar", m: 1.2, a: 3, b: 0.5, c: 0.8 },
  { kind: "spherical", m: 0.3, a: 1.5, b: 20, c: 3, d: 2 },
  { kind: "hoop", m: 0.5, a: 0.6, b: 45, c: 1.5, d: 3 },
];

const keKP = quantityKP(
  "kinetic-energy-in-generalized-coordinates",
  t("Kinetic energy in generalized coordinates", "用广义坐标表示动能"),
  t(
    `Write the velocity in the chosen coordinates and square it. The three cases met most often:

- polar coordinates: $T = \\tfrac12m\\left(\\dot r^2 + r^2\\dot\\varphi^2\\right)$;
- a spherical pendulum of length $\\ell$: $T = \\tfrac12m\\ell^2\\left(\\dot\\theta^2 + \\sin^2\\theta\\,\\dot\\varphi^2\\right)$;
- a bead at angle $\\theta$ on a hoop of radius $R$ turned at $\\omega$ about its vertical diameter: $T = \\tfrac12mR^2\\left(\\dot\\theta^2 + \\omega^2\\sin^2\\theta\\right)$.

Each term is a speed along one direction, and the directions are at right angles, so the squares add.

> **Watch out.** Going round, the speed is the radius of the circle times the angular speed: $r\\dot\\varphi$ in a plane, $\\ell\\sin\\theta\\,\\dot\\varphi$ on a sphere.`,
    `把速度用所选坐标写出再平方。最常见的三种情况：

- 极坐标：$T = \\tfrac12m\\left(\\dot r^2 + r^2\\dot\\varphi^2\\right)$；
- 摆长为 $\\ell$ 的球面摆：$T = \\tfrac12m\\ell^2\\left(\\dot\\theta^2 + \\sin^2\\theta\\,\\dot\\varphi^2\\right)$；
- 在半径为 $R$、以 $\\omega$ 绕竖直直径转动的圆环上、角度为 $\\theta$ 的小珠：$T = \\tfrac12mR^2\\left(\\dot\\theta^2 + \\omega^2\\sin^2\\theta\\right)$。

每一项是沿一个方向的速度，这些方向互相垂直，所以平方相加。

> **注意。** 绕圈的速度等于所绕圆的半径乘角速度：平面上是 $r\\dot\\varphi$，球面上是 $\\ell\\sin\\theta\\,\\dot\\varphi$。`,
  ),
  keCases,
  ({ kind, m, a, b, c, d = 0 }) => {
    if (kind === "polar") {
      const T = 0.5 * m * (b * b + a * a * c * c);
      return {
        prompt: t(
          `A particle of mass $${m}\\ \\mathrm{kg}$ moves in a plane. At one instant $r = ${a}\\ \\mathrm{m}$, $\\dot r = ${b}\\ \\mathrm{m/s}$ and $\\dot\\varphi = ${c}\\ \\mathrm{rad/s}$. Find its kinetic energy.`,
          `质量为 $${m}\\ \\mathrm{kg}$ 的质点在平面内运动。某时刻 $r = ${a}\\ \\mathrm{m}$，$\\dot r = ${b}\\ \\mathrm{m/s}$，$\\dot\\varphi = ${c}\\ \\mathrm{rad/s}$。求它的动能。`,
        ),
        answer: T,
        unit: "J",
        mistakes: [
          miss(0.5 * m * (b * b + c * c), "The speed round is rφ̇, not φ̇.", "绕圈的速度是 rφ̇，不是 φ̇。"),
          miss(0.5 * m * (b * b + a * c * c), "The speed round is rφ̇; square all of it.", "绕圈的速度是 rφ̇，要整体平方。"),
        ],
        reason: t(
          `$T = \\tfrac12m\\left(\\dot r^2 + r^2\\dot\\varphi^2\\right) = \\tfrac12 \\times ${m} \\times \\left(${b}^2 + ${a}^2 \\times ${c}^2\\right) = ${qv(T, "J")}$.`,
          `$T = \\tfrac12m\\left(\\dot r^2 + r^2\\dot\\varphi^2\\right) = \\tfrac12 \\times ${m} \\times \\left(${b}^2 + ${a}^2 \\times ${c}^2\\right) = ${qv(T, "J")}$。`,
        ),
        check: t(
          `The speed is $\\sqrt{${b}^2 + (${a} \\times ${c})^2} = ${sh(Math.sqrt(b * b + a * a * c * c))}\\ \\mathrm{m/s}$, and $\\tfrac12mv^2 = ${sh(T)}\\ \\mathrm{J}$. ✓`,
          `速率为 $\\sqrt{${b}^2 + (${a} \\times ${c})^2} = ${sh(Math.sqrt(b * b + a * a * c * c))}\\ \\mathrm{m/s}$，$\\tfrac12mv^2 = ${sh(T)}\\ \\mathrm{J}$。✓`,
        ),
      };
    }
    const s = Math.sin(rad(b));
    if (kind === "spherical") {
      const T = 0.5 * m * a * a * (c * c + s * s * d * d);
      return {
        prompt: t(
          `A spherical pendulum has a bob of mass $${m}\\ \\mathrm{kg}$ on a string of length $${a}\\ \\mathrm{m}$. At one instant $\\theta = ${b}^\\circ$ from the vertical, $\\dot\\theta = ${c}\\ \\mathrm{rad/s}$ and $\\dot\\varphi = ${d}\\ \\mathrm{rad/s}$. Find its kinetic energy.`,
          `球面摆的摆球质量为 $${m}\\ \\mathrm{kg}$，摆长 $${a}\\ \\mathrm{m}$。某时刻摆线与竖直方向成 $\\theta = ${b}^\\circ$，$\\dot\\theta = ${c}\\ \\mathrm{rad/s}$，$\\dot\\varphi = ${d}\\ \\mathrm{rad/s}$。求它的动能。`,
        ),
        answer: T,
        unit: "J",
        mistakes: [
          miss(
            0.5 * m * a * a * (c * c + d * d),
            "Going round, the bob moves on a circle of radius ℓ sinθ.",
            "绕竖直轴时，摆球在半径为 ℓ sinθ 的圆上运动。",
          ),
          miss(
            0.5 * m * a * a * (c * c + s * d * d),
            "Square the whole speed ℓ sinθ φ̇, so sin²θ.",
            "要把整个速度 ℓ sinθ φ̇ 平方，所以是 sin²θ。",
          ),
        ],
        reason: t(
          `$T = \\tfrac12m\\ell^2\\left(\\dot\\theta^2 + \\sin^2\\theta\\,\\dot\\varphi^2\\right) = \\tfrac12 \\times ${m} \\times ${a}^2 \\times \\left(${c}^2 + ${sh(s * s)} \\times ${d}^2\\right) = ${qv(T, "J")}$.`,
          `$T = \\tfrac12m\\ell^2\\left(\\dot\\theta^2 + \\sin^2\\theta\\,\\dot\\varphi^2\\right) = \\tfrac12 \\times ${m} \\times ${a}^2 \\times \\left(${c}^2 + ${sh(s * s)} \\times ${d}^2\\right) = ${qv(T, "J")}$。`,
        ),
        check: t(
          `The bob moves at $${sh(a * c)}\\ \\mathrm{m/s}$ along the meridian and $${sh(a * s * d)}\\ \\mathrm{m/s}$ round the vertical; $\\tfrac12m$ times the sum of their squares is $${sh(T)}\\ \\mathrm{J}$. ✓`,
          `摆球沿经线的速度为 $${sh(a * c)}\\ \\mathrm{m/s}$，绕竖直轴的速度为 $${sh(a * s * d)}\\ \\mathrm{m/s}$；$\\tfrac12m$ 乘二者平方和为 $${sh(T)}\\ \\mathrm{J}$。✓`,
        ),
      };
    }
    const T = 0.5 * m * a * a * (c * c + d * d * s * s);
    return {
      prompt: t(
        `A bead of mass $${m}\\ \\mathrm{kg}$ slides on a hoop of radius $${a}\\ \\mathrm{m}$ that is turned at $\\omega = ${d}\\ \\mathrm{rad/s}$ about its vertical diameter. At one instant the bead is at $\\theta = ${b}^\\circ$ from the bottom and $\\dot\\theta = ${c}\\ \\mathrm{rad/s}$. Find its kinetic energy.`,
        `质量为 $${m}\\ \\mathrm{kg}$ 的小珠套在半径为 $${a}\\ \\mathrm{m}$ 的圆环上，圆环以 $\\omega = ${d}\\ \\mathrm{rad/s}$ 绕竖直直径转动。某时刻小珠与最低点成 $\\theta = ${b}^\\circ$，$\\dot\\theta = ${c}\\ \\mathrm{rad/s}$。求它的动能。`,
      ),
      answer: T,
      unit: "J",
      mistakes: [
        miss(
          0.5 * m * a * a * c * c,
          "The hoop's turning carries the bead round too: add R²ω² sin²θ.",
          "圆环的转动也带着小珠转：要加上 R²ω² sin²θ。",
        ),
        miss(
          0.5 * m * a * a * (c * c + d * d),
          "The bead goes round a circle of radius R sinθ, not R.",
          "小珠所绕圆的半径是 R sinθ，不是 R。",
        ),
      ],
      reason: t(
        `$T = \\tfrac12mR^2\\left(\\dot\\theta^2 + \\omega^2\\sin^2\\theta\\right) = \\tfrac12 \\times ${m} \\times ${a}^2 \\times \\left(${c}^2 + ${d}^2 \\times ${sh(s * s)}\\right) = ${qv(T, "J")}$.`,
        `$T = \\tfrac12mR^2\\left(\\dot\\theta^2 + \\omega^2\\sin^2\\theta\\right) = \\tfrac12 \\times ${m} \\times ${a}^2 \\times \\left(${c}^2 + ${d}^2 \\times ${sh(s * s)}\\right) = ${qv(T, "J")}$。`,
      ),
      check: t(
        `Along the hoop the bead moves at $${sh(a * c)}\\ \\mathrm{m/s}$, round the axis at $${sh(a * s * d)}\\ \\mathrm{m/s}$; $\\tfrac12m$ times the sum of their squares is $${sh(T)}\\ \\mathrm{J}$. ✓`,
        `小珠沿圆环的速度为 $${sh(a * c)}\\ \\mathrm{m/s}$，绕轴的速度为 $${sh(a * s * d)}\\ \\mathrm{m/s}$；$\\tfrac12m$ 乘二者平方和为 $${sh(T)}\\ \\mathrm{J}$。✓`,
      ),
    };
  },
);

const lagBank: readonly Situation[] = [
  {
    q: t(
      "A simple pendulum of length $\\ell$ swings in a plane at angle $\\theta$ from the downward vertical. What is its Lagrangian?",
      "长为 $\\ell$ 的单摆在平面内摆动，与竖直向下方向成角 $\\theta$。它的拉格朗日量是什么？",
    ),
    a: tex("L = \\tfrac12m\\ell^2\\dot\\theta^2 + mg\\ell\\cos\\theta"),
    wrong: wrongs(
      [
        "L = \\tfrac12m\\ell^2\\dot\\theta^2 - mg\\ell\\cos\\theta",
        "The height of the bob is −ℓ cosθ below the pivot, so V = −mgℓ cosθ and L = T − V has +mgℓ cosθ.",
        "摆球在支点下方 ℓ cosθ，所以 V = −mgℓ cosθ，L = T − V 中是 +mgℓ cosθ。",
      ],
      [
        "L = \\tfrac12m\\ell^2\\dot\\theta^2 + mg\\ell(1 - \\cos\\theta)",
        "That is T + V, the energy, not T − V.",
        "这是 T + V，即能量，不是 T − V。",
      ],
      [
        "L = \\tfrac12m\\ell\\dot\\theta^2 + mg\\ell\\cos\\theta",
        "The bob's speed is ℓθ̇, so T = ½mℓ²θ̇².",
        "摆球速度是 ℓθ̇，所以 T = ½mℓ²θ̇²。",
      ],
    ),
    reason: t(
      "$T = \\tfrac12m(\\ell\\dot\\theta)^2$ and the bob is $\\ell\\cos\\theta$ below the pivot, $V = -mg\\ell\\cos\\theta$; $L = T - V$.",
      "$T = \\tfrac12m(\\ell\\dot\\theta)^2$，摆球在支点下方 $\\ell\\cos\\theta$，$V = -mg\\ell\\cos\\theta$；$L = T - V$。",
    ),
  },
  {
    q: t(
      "A mass $m$ on a horizontal spring of stiffness $k$ has extension $x$. What is its Lagrangian?",
      "水平弹簧（劲度系数 $k$）上的物体 $m$ 伸长量为 $x$。它的拉格朗日量是什么？",
    ),
    a: tex("L = \\tfrac12m\\dot x^2 - \\tfrac12kx^2"),
    wrong: wrongs(
      ["L = \\tfrac12m\\dot x^2 + \\tfrac12kx^2", "That is T + V, the energy.", "这是 T + V，即能量。"],
      ["L = \\tfrac12m\\dot x^2 - kx", "V = ½kx², not kx.", "V = ½kx²，不是 kx。"],
      ["L = \\tfrac12kx^2 - \\tfrac12m\\dot x^2", "L = T − V, not V − T.", "L = T − V，不是 V − T。"],
    ),
    reason: t(
      "$T = \\tfrac12m\\dot x^2$ and $V = \\tfrac12kx^2$, so $L = T - V$.",
      "$T = \\tfrac12m\\dot x^2$，$V = \\tfrac12kx^2$，所以 $L = T - V$。",
    ),
  },
  {
    q: t(
      "A particle moves in a plane under an attractive force with potential energy $V = -k/r$. What is its Lagrangian in polar coordinates?",
      "质点在平面内受吸引力，势能为 $V = -k/r$。用极坐标写出它的拉格朗日量。",
    ),
    a: tex("L = \\tfrac12m\\left(\\dot r^2 + r^2\\dot\\varphi^2\\right) + \\dfrac{k}{r}"),
    wrong: wrongs(
      [
        "L = \\tfrac12m\\left(\\dot r^2 + r^2\\dot\\varphi^2\\right) - \\dfrac{k}{r}",
        "V = −k/r, so −V = +k/r.",
        "V = −k/r，所以 −V = +k/r。",
      ],
      ["L = \\tfrac12m\\left(\\dot r^2 + \\dot\\varphi^2\\right) + \\dfrac{k}{r}", "The speed round is rφ̇.", "绕圈的速度是 rφ̇。"],
      ["L = \\tfrac12m\\dot r^2 + \\dfrac{k}{r}", "The particle also moves round: add ½mr²φ̇².", "质点还绕着转：要加上 ½mr²φ̇²。"],
    ),
    reason: t(
      "$T = \\tfrac12m\\left(\\dot r^2 + r^2\\dot\\varphi^2\\right)$ and $-V = +k/r$.",
      "$T = \\tfrac12m\\left(\\dot r^2 + r^2\\dot\\varphi^2\\right)$，$-V = +k/r$。",
    ),
  },
  {
    q: t(
      "A projectile moves in a vertical plane, $y$ measured upward. What is its Lagrangian?",
      "抛体在竖直平面内运动，$y$ 向上为正。它的拉格朗日量是什么？",
    ),
    a: tex("L = \\tfrac12m\\left(\\dot x^2 + \\dot y^2\\right) - mgy"),
    wrong: wrongs(
      [
        "L = \\tfrac12m\\left(\\dot x^2 + \\dot y^2\\right) + mgy",
        "With y upward V = +mgy, so L has −mgy.",
        "y 向上时 V = +mgy，所以 L 中是 −mgy。",
      ],
      ["L = \\tfrac12m\\dot y^2 - mgy", "The projectile also moves sideways.", "抛体还在水平方向运动。"],
      [
        "L = \\tfrac12m\\left(\\dot x + \\dot y\\right)^2 - mgy",
        "Square each velocity component and add.",
        "要把每个速度分量分别平方再相加。",
      ],
    ),
    reason: t(
      "$T = \\tfrac12m\\left(\\dot x^2 + \\dot y^2\\right)$ and $V = mgy$.",
      "$T = \\tfrac12m\\left(\\dot x^2 + \\dot y^2\\right)$，$V = mgy$。",
    ),
  },
  {
    q: t(
      "A bead slides on a hoop of radius $R$ turned at a fixed rate $\\omega$ about its vertical diameter; $\\theta$ is measured from the bottom. What is its Lagrangian?",
      "小珠套在半径为 $R$、以固定角速度 $\\omega$ 绕竖直直径转动的圆环上；$\\theta$ 从最低点量起。它的拉格朗日量是什么？",
    ),
    a: tex("L = \\tfrac12mR^2\\left(\\dot\\theta^2 + \\omega^2\\sin^2\\theta\\right) + mgR\\cos\\theta"),
    wrong: wrongs(
      [
        "L = \\tfrac12mR^2\\dot\\theta^2 + mgR\\cos\\theta",
        "The turning hoop also carries the bead round at Rω sinθ.",
        "转动的圆环还带着小珠以 Rω sinθ 绕轴运动。",
      ],
      [
        "L = \\tfrac12mR^2\\left(\\dot\\theta^2 + \\omega^2\\right) + mgR\\cos\\theta",
        "The bead circles the axis at radius R sinθ.",
        "小珠绕轴的半径是 R sinθ。",
      ],
      [
        "L = \\tfrac12mR^2\\left(\\dot\\theta^2 + \\omega^2\\sin^2\\theta\\right) - mgR\\cos\\theta",
        "The bead is R cosθ below the centre: V = −mgR cosθ.",
        "小珠在圆心下方 R cosθ：V = −mgR cosθ。",
      ],
    ),
    reason: t(
      "The bead moves $R\\dot\\theta$ along the hoop and $R\\omega\\sin\\theta$ round the axis, at right angles; it is $R\\cos\\theta$ below the centre.",
      "小珠沿圆环以 $R\\dot\\theta$ 运动，绕轴以 $R\\omega\\sin\\theta$ 运动，二者垂直；它在圆心下方 $R\\cos\\theta$。",
    ),
  },
  {
    q: t(
      "An Atwood machine has masses $m_1 > m_2$ on a string over a uniform disc pulley of mass $M$ and radius $r$; $x$ is how far $m_1$ has descended. What is its Lagrangian?",
      "阿特伍德机两端物体 $m_1 > m_2$，绳跨过质量为 $M$、半径为 $r$ 的均匀圆盘滑轮；$x$ 是 $m_1$ 下降的距离。它的拉格朗日量是什么？",
    ),
    a: tex("L = \\tfrac12\\left(m_1 + m_2 + \\tfrac12M\\right)\\dot x^2 + (m_1 - m_2)gx"),
    wrong: wrongs(
      ["L = \\tfrac12(m_1 + m_2)\\dot x^2 + (m_1 - m_2)gx", "The pulley turns too: add ½Iω² = ¼Mẋ².", "滑轮也在转：要加上 ½Iω² = ¼Mẋ²。"],
      [
        "L = \\tfrac12\\left(m_1 + m_2 + M\\right)\\dot x^2 + (m_1 - m_2)gx",
        "A disc has I = ½Mr², so its share is ½M, not M.",
        "圆盘 I = ½Mr²，它的份额是 ½M，不是 M。",
      ],
      [
        "L = \\tfrac12\\left(m_1 + m_2 + \\tfrac12M\\right)\\dot x^2 - (m_1 - m_2)gx",
        "m₁ descending lowers V, so −V = +(m₁ − m₂)gx.",
        "m₁ 下降使 V 减小，所以 −V = +(m₁ − m₂)gx。",
      ],
    ),
    reason: t(
      "Both masses move at $\\dot x$, the pulley turns at $\\dot x/r$ with $I = \\tfrac12Mr^2$; as $m_1$ falls $x$ and $m_2$ rises $x$, $V = -(m_1 - m_2)gx$.",
      "两物体速率都是 $\\dot x$，滑轮角速度 $\\dot x/r$，$I = \\tfrac12Mr^2$；$m_1$ 下降 $x$、$m_2$ 上升 $x$，$V = -(m_1 - m_2)gx$。",
    ),
  },
  {
    q: t(
      "A block slides down a fixed smooth incline at angle $\\alpha$; $s$ is the distance it has moved down the slope. What is its Lagrangian?",
      "木块沿倾角为 $\\alpha$ 的固定光滑斜面下滑；$s$ 是它沿斜面下滑的距离。它的拉格朗日量是什么？",
    ),
    a: tex("L = \\tfrac12m\\dot s^2 + mgs\\sin\\alpha"),
    wrong: wrongs(
      [
        "L = \\tfrac12m\\dot s^2 - mgs\\sin\\alpha",
        "Moving down the slope lowers V: −V = +mgs sinα.",
        "沿斜面下滑使 V 减小：−V = +mgs sinα。",
      ],
      ["L = \\tfrac12m\\dot s^2 + mgs\\cos\\alpha", "The drop in height is s sinα.", "下降的高度是 s sinα。"],
      [
        "L = \\tfrac12m\\dot s^2 + mgs",
        "Only the vertical part s sinα of the motion changes the height.",
        "只有竖直部分 s sinα 改变高度。",
      ],
    ),
    reason: t(
      "$T = \\tfrac12m\\dot s^2$ and the block has dropped $s\\sin\\alpha$, so $V = -mgs\\sin\\alpha$.",
      "$T = \\tfrac12m\\dot s^2$，木块下降了 $s\\sin\\alpha$，所以 $V = -mgs\\sin\\alpha$。",
    ),
  },
  {
    q: t(
      "A spherical pendulum of length $\\ell$ is at polar angle $\\theta$ from the downward vertical and azimuth $\\varphi$. What is its Lagrangian?",
      "摆长为 $\\ell$ 的球面摆与竖直向下方向成极角 $\\theta$，方位角为 $\\varphi$。它的拉格朗日量是什么？",
    ),
    a: tex("L = \\tfrac12m\\ell^2\\left(\\dot\\theta^2 + \\sin^2\\theta\\,\\dot\\varphi^2\\right) + mg\\ell\\cos\\theta"),
    wrong: wrongs(
      [
        "L = \\tfrac12m\\ell^2\\left(\\dot\\theta^2 + \\dot\\varphi^2\\right) + mg\\ell\\cos\\theta",
        "Going round, the bob is on a circle of radius ℓ sinθ.",
        "绕竖直轴时摆球在半径为 ℓ sinθ 的圆上。",
      ],
      [
        "L = \\tfrac12m\\ell^2\\left(\\dot\\theta^2 + \\sin^2\\theta\\,\\dot\\varphi^2\\right) - mg\\ell\\cos\\theta",
        "The bob is ℓ cosθ below the pivot: −V = +mgℓ cosθ.",
        "摆球在支点下方 ℓ cosθ：−V = +mgℓ cosθ。",
      ],
      ["L = \\tfrac12m\\ell^2\\dot\\theta^2 + mg\\ell\\cos\\theta", "The bob also swings round the vertical.", "摆球还绕竖直方向转。"],
    ),
    reason: t(
      "$T = \\tfrac12m\\ell^2\\left(\\dot\\theta^2 + \\sin^2\\theta\\,\\dot\\varphi^2\\right)$ and $V = -mg\\ell\\cos\\theta$.",
      "$T = \\tfrac12m\\ell^2\\left(\\dot\\theta^2 + \\sin^2\\theta\\,\\dot\\varphi^2\\right)$，$V = -mg\\ell\\cos\\theta$。",
    ),
  },
  {
    q: t(
      "A mass hangs on a vertical spring of stiffness $k$; $x$ is its extension, measured downward from the natural length. What is its Lagrangian?",
      "物体挂在劲度系数为 $k$ 的竖直弹簧上；$x$ 是从原长向下量的伸长量。它的拉格朗日量是什么？",
    ),
    a: tex("L = \\tfrac12m\\dot x^2 - \\tfrac12kx^2 + mgx"),
    wrong: wrongs(
      [
        "L = \\tfrac12m\\dot x^2 - \\tfrac12kx^2 - mgx",
        "Moving down lowers the gravitational energy: −V has +mgx.",
        "向下运动使重力势能减小：−V 中是 +mgx。",
      ],
      ["L = \\tfrac12m\\dot x^2 + \\tfrac12kx^2 + mgx", "The spring's energy enters with a minus sign.", "弹簧的能量要带负号。"],
      ["L = \\tfrac12m\\dot x^2 - \\tfrac12kx^2", "Gravity acts too.", "重力也在作用。"],
    ),
    reason: t(
      "$V = \\tfrac12kx^2 - mgx$ with $x$ downward, so $L = \\tfrac12m\\dot x^2 - \\tfrac12kx^2 + mgx$.",
      "$x$ 向下时 $V = \\tfrac12kx^2 - mgx$，所以 $L = \\tfrac12m\\dot x^2 - \\tfrac12kx^2 + mgx$。",
    ),
  },
  {
    q: t(
      "A uniform disc rolls without slipping down an incline at angle $\\alpha$; $x$ is the distance it has rolled down. What is its Lagrangian?",
      "均匀圆盘沿倾角为 $\\alpha$ 的斜面无滑动地滚下；$x$ 是它滚下的距离。它的拉格朗日量是什么？",
    ),
    a: tex("L = \\tfrac34m\\dot x^2 + mgx\\sin\\alpha"),
    wrong: wrongs(
      ["L = \\tfrac12m\\dot x^2 + mgx\\sin\\alpha", "The disc also spins: add ½Iω² = ¼mẋ².", "圆盘还在转：要加上 ½Iω² = ¼mẋ²。"],
      ["L = m\\dot x^2 + mgx\\sin\\alpha", "A disc has I = ½mr², not mr².", "圆盘 I = ½mr²，不是 mr²。"],
      ["L = \\tfrac34m\\dot x^2 - mgx\\sin\\alpha", "Rolling down lowers V: −V = +mgx sinα.", "滚下使 V 减小：−V = +mgx sinα。"],
    ),
    reason: t(
      "$T = \\tfrac12m\\dot x^2 + \\tfrac12\\cdot\\tfrac12mr^2(\\dot x/r)^2 = \\tfrac34m\\dot x^2$ and $V = -mgx\\sin\\alpha$.",
      "$T = \\tfrac12m\\dot x^2 + \\tfrac12\\cdot\\tfrac12mr^2(\\dot x/r)^2 = \\tfrac34m\\dot x^2$，$V = -mgx\\sin\\alpha$。",
    ),
  },
  {
    q: t(
      "Two carts of masses $m_1$ and $m_2$ on a smooth track are joined by a spring of stiffness $k$ and natural length $\\ell_0$. What is their Lagrangian?",
      "光滑轨道上质量为 $m_1$、$m_2$ 的两辆小车用劲度系数为 $k$、原长为 $\\ell_0$ 的弹簧相连。它们的拉格朗日量是什么？",
    ),
    a: tex("L = \\tfrac12m_1\\dot x_1^2 + \\tfrac12m_2\\dot x_2^2 - \\tfrac12k\\left(x_2 - x_1 - \\ell_0\\right)^2"),
    wrong: wrongs(
      [
        "L = \\tfrac12m_1\\dot x_1^2 + \\tfrac12m_2\\dot x_2^2 - \\tfrac12k\\left(x_1^2 + x_2^2\\right)",
        "The spring stretches by x₂ − x₁ − ℓ₀; it is not tied to the ground.",
        "弹簧伸长 x₂ − x₁ − ℓ₀；它并不固定在地上。",
      ],
      [
        "L = \\tfrac12m_1\\dot x_1^2 + \\tfrac12m_2\\dot x_2^2 + \\tfrac12k\\left(x_2 - x_1 - \\ell_0\\right)^2",
        "The spring's energy enters with a minus sign.",
        "弹簧的能量要带负号。",
      ],
      [
        "L = \\tfrac12(m_1 + m_2)\\dot x_1^2 - \\tfrac12k\\left(x_2 - x_1 - \\ell_0\\right)^2",
        "Each cart has its own speed.",
        "每辆车有自己的速度。",
      ],
    ),
    reason: t(
      "Each cart has kinetic energy $\\tfrac12m\\dot x^2$; the spring's extension is $x_2 - x_1 - \\ell_0$.",
      "每辆车动能为 $\\tfrac12m\\dot x^2$；弹簧伸长量为 $x_2 - x_1 - \\ell_0$。",
    ),
  },
];

const lagKPdef: KnowledgePointDef = {
  id: "the-lagrangian-of-a-system",
  title: t("The Lagrangian of a system", "系统的拉格朗日量"),
  explanation: t(
    `The **Lagrangian** of a system is its kinetic energy minus its potential energy, written in generalized coordinates and their rates of change:

$$L(q, \\dot q, t) = T - V.$$

Write $T$ by finding the speed of each part, including the spinning of any wheels or pulleys, and $V$ from the heights and stretches. Constraint forces that do no work, such as the tension in a pendulum string or the push of a smooth surface, never appear.

> **Watch out.** It is $T - V$, not the energy $T + V$; and get the sign of $V$ right by asking whether moving in the direction of $q$ raises or lowers the energy.`,
    `系统的**拉格朗日量**是动能减去势能，用广义坐标及其变化率写出：

$$L(q, \\dot q, t) = T - V。$$

写 $T$ 时求出每一部分的速度，包括轮子或滑轮的转动；由高度和伸长写 $V$。不做功的约束力，如摆线中的张力或光滑面的支持力，根本不出现。

> **注意。** 是 $T - V$，不是能量 $T + V$；判断 $V$ 的符号时，要问沿 $q$ 增大的方向运动时势能是增大还是减小。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      lagBank,
      t(
        "Check T against the speeds of the parts, and the sign of V against which way is downhill. ✓",
        "用各部分的速度检验 T，用哪边是下坡检验 V 的符号。✓",
      ),
    ),
};

const lvCases: readonly { kind: "pendulum" | "spring" | "central"; m: number; a: number; b: number; c: number; d?: number }[] = [
  { kind: "pendulum", m: 0.5, a: 1.2, b: 30, c: 2 },
  { kind: "spring", m: 2, a: 50, b: 0.1, c: 1.5 },
  { kind: "central", m: 1, a: 2, b: 1, c: 0.5, d: 8 },
  { kind: "pendulum", m: 2, a: 0.8, b: 60, c: 1 },
  { kind: "spring", m: 0.5, a: 200, b: -0.05, c: 0.8 },
  { kind: "central", m: 0.5, a: 1.5, b: -2, c: 1, d: 6 },
  { kind: "pendulum", m: 1, a: 2, b: 0, c: 1.5 },
  { kind: "spring", m: 1.5, a: 30, b: 0.2, c: 0 },
  { kind: "central", m: 2, a: 4, b: 0.5, c: 0.25, d: 20 },
  { kind: "pendulum", m: 0.2, a: 0.5, b: 90, c: 4 },
  { kind: "spring", m: 0.25, a: 400, b: 0.03, c: 2 },
  { kind: "central", m: 3, a: 1, b: 0, c: 2, d: 12 },
];

const lvKP = quantityKP(
  "value-of-a-lagrangian",
  t("The value of a Lagrangian", "拉格朗日量的值"),
  t(
    `At any instant the Lagrangian has a value in joules: work out $T$ and $V$ from the coordinates and velocities at that instant and subtract.

$$L = T - V.$$

Unlike the energy $T + V$, the value of $L$ is not conserved and has no meaning on its own; what matters is how it depends on $q$ and $\\dot q$. But evaluating it is a good check that each term has been written correctly.

> **Watch out.** Fix the zero of $V$ as the problem states, such as the pivot for a pendulum or infinity for gravity, and keep its sign.`,
    `在任一时刻拉格朗日量都有一个以焦耳为单位的值：由那一时刻的坐标和速度求出 $T$ 和 $V$ 再相减。

$$L = T - V。$$

与能量 $T + V$ 不同，$L$ 的值不守恒，单独来看也没有意义；重要的是它如何依赖 $q$ 和 $\\dot q$。但求它的值可以检验每一项是否写对。

> **注意。** 按题目的规定选 $V$ 的零点，如摆的支点或引力的无穷远处，并保持它的符号。`,
  ),
  lvCases,
  ({ kind, m, a, b, c, d = 0 }) => {
    if (kind === "pendulum") {
      const T = 0.5 * m * a * a * c * c;
      const V = -m * g * a * Math.cos(rad(b));
      const L = T - V;
      return {
        prompt: withT(
          t(
            `A pendulum bob of mass $${m}\\ \\mathrm{kg}$ on a light rod of length $${a}\\ \\mathrm{m}$ is at $\\theta = ${b}^\\circ$ from the downward vertical, moving at $\\dot\\theta = ${c}\\ \\mathrm{rad/s}$. With $V = 0$ at the level of the pivot, find the value of its Lagrangian.`,
            `质量为 $${m}\\ \\mathrm{kg}$ 的摆球装在长 $${a}\\ \\mathrm{m}$ 的轻杆上，与竖直向下方向成 $\\theta = ${b}^\\circ$，$\\dot\\theta = ${c}\\ \\mathrm{rad/s}$。取支点所在高度 $V = 0$，求它的拉格朗日量的值。`,
          ),
          takeG,
        ),
        answer: L,
        unit: "J",
        mistakes: [
          ...(Math.abs(V) > 1e-9 ? [miss(T + V, "That is T + V, the energy.", "这是 T + V，即能量。")] : []),
          ...(Math.abs(V) > 1e-9 ? [miss(T, "Subtract V, which is negative below the pivot.", "要减去 V，它在支点下方为负。")] : []),
        ],
        reason: t(
          `$T = \\tfrac12m\\ell^2\\dot\\theta^2 = ${qv(T, "J")}$ and $V = -mg\\ell\\cos\\theta = ${qv(V, "J")}$, so $L = T - V = ${qv(L, "J")}$.`,
          `$T = \\tfrac12m\\ell^2\\dot\\theta^2 = ${qv(T, "J")}$，$V = -mg\\ell\\cos\\theta = ${qv(V, "J")}$，所以 $L = T - V = ${qv(L, "J")}$。`,
        ),
        check: t(
          `The bob is $${sh(a * Math.cos(rad(b)))}\\ \\mathrm{m}$ below the pivot, so $V \\le 0$ and $L \\ge T$. ✓`,
          `摆球在支点下方 $${sh(a * Math.cos(rad(b)))}\\ \\mathrm{m}$，所以 $V \\le 0$，$L \\ge T$。✓`,
        ),
      };
    }
    if (kind === "spring") {
      const T = 0.5 * m * c * c;
      const V = 0.5 * a * b * b;
      const L = T - V;
      return {
        prompt: t(
          `A mass of $${m}\\ \\mathrm{kg}$ on a horizontal spring of stiffness $${a}\\ \\mathrm{N/m}$ has extension $x = ${b}\\ \\mathrm{m}$ and velocity $\\dot x = ${c}\\ \\mathrm{m/s}$. Find the value of its Lagrangian.`,
          `质量为 $${m}\\ \\mathrm{kg}$ 的物体连在劲度系数为 $${a}\\ \\mathrm{N/m}$ 的水平弹簧上，伸长量 $x = ${b}\\ \\mathrm{m}$，速度 $\\dot x = ${c}\\ \\mathrm{m/s}$。求它的拉格朗日量的值。`,
        ),
        answer: L,
        unit: "J",
        mistakes: [
          miss(T + V, "That is T + V, the energy.", "这是 T + V，即能量。"),
          ...(T > 0 ? [miss(V - T, "L = T − V, not V − T.", "L = T − V，不是 V − T。")] : []),
        ],
        reason: t(
          `$T = \\tfrac12m\\dot x^2 = ${qv(T, "J")}$ and $V = \\tfrac12kx^2 = ${qv(V, "J")}$, so $L = ${qv(L, "J")}$.`,
          `$T = \\tfrac12m\\dot x^2 = ${qv(T, "J")}$，$V = \\tfrac12kx^2 = ${qv(V, "J")}$，所以 $L = ${qv(L, "J")}$。`,
        ),
        check: t(
          `$T + V = ${sh(T + V)}\\ \\mathrm{J}$ is the energy; $L$ is smaller by $2V = ${sh(2 * V)}\\ \\mathrm{J}$. ✓`,
          `$T + V = ${sh(T + V)}\\ \\mathrm{J}$ 是能量；$L$ 比它小 $2V = ${sh(2 * V)}\\ \\mathrm{J}$。✓`,
        ),
      };
    }
    const T = 0.5 * m * (b * b + a * a * c * c);
    const V = -d / a;
    const L = T - V;
    return {
      prompt: t(
        `A particle of mass $${m}\\ \\mathrm{kg}$ moves in a plane with potential energy $V = -k/r$, $k = ${d}\\ \\mathrm{J{\\cdot}m}$. At one instant $r = ${a}\\ \\mathrm{m}$, $\\dot r = ${b}\\ \\mathrm{m/s}$ and $\\dot\\varphi = ${c}\\ \\mathrm{rad/s}$. Find the value of its Lagrangian.`,
        `质量为 $${m}\\ \\mathrm{kg}$ 的质点在平面内运动，势能 $V = -k/r$，$k = ${d}\\ \\mathrm{J{\\cdot}m}$。某时刻 $r = ${a}\\ \\mathrm{m}$，$\\dot r = ${b}\\ \\mathrm{m/s}$，$\\dot\\varphi = ${c}\\ \\mathrm{rad/s}$。求它的拉格朗日量的值。`,
      ),
      answer: L,
      unit: "J",
      mistakes: [
        miss(T + V, "That is T + V, the energy.", "这是 T + V，即能量。"),
        miss(0.5 * m * (b * b + c * c) - V, "The speed round is rφ̇.", "绕圈的速度是 rφ̇。"),
      ],
      reason: t(
        `$T = \\tfrac12m\\left(\\dot r^2 + r^2\\dot\\varphi^2\\right) = ${qv(T, "J")}$ and $V = -k/r = ${qv(V, "J")}$, so $L = T - V = ${qv(L, "J")}$.`,
        `$T = \\tfrac12m\\left(\\dot r^2 + r^2\\dot\\varphi^2\\right) = ${qv(T, "J")}$，$V = -k/r = ${qv(V, "J")}$，所以 $L = T - V = ${qv(L, "J")}$。`,
      ),
      check: t(`$V < 0$, so $L = T + ${sh(-V)}$ exceeds $T$. ✓`, `$V < 0$，所以 $L = T + ${sh(-V)}$ 大于 $T$。✓`),
    };
  },
);

/** writingLagrangians is the topic of the Lagrangian L = T − V of a system in generalized coordinates. */
export const writingLagrangians: TopicDef = {
  id: "writing-lagrangians",
  title: t("Writing Lagrangians", "写出拉格朗日量"),
  summary: t(
    "Write the kinetic energy in polar, spherical and rotating coordinates, choose the Lagrangian L = T − V of standard systems, and evaluate it at an instant.",
    "用极坐标、球坐标和转动坐标写出动能，选出标准系统的拉格朗日量 L = T − V，并求它在某一时刻的值。",
  ),
  strand: "mechanics",
  prerequisites: ["generalized-coordinates", "calculus-of-variations"],
  encompasses: [{ topic: "generalized-coordinates", weight: 0.2 }],
  intro: t(
    `Newton's method starts from forces, which are vectors and include awkward forces of constraint. Lagrange's method starts from energies, which are numbers.

Write the kinetic energy and the potential energy in whatever coordinates suit the system, subtract, and you have one function, the Lagrangian, from which all the motion follows.

In this lesson we learn to write Lagrangians correctly.`,
    `牛顿的方法从力出发，力是矢量，还包括麻烦的约束力。拉格朗日的方法从能量出发，能量是数。

用最适合系统的坐标写出动能和势能，相减，就得到一个函数，即拉格朗日量，全部运动都由它推出。

这节课学习正确地写出拉格朗日量。`,
  ),
  knowledgePoints: [keKP, lagKPdef, lvKP],
};

// Lagrange's equations of motion

const eomBank: readonly Situation[] = [
  {
    q: t(
      "Which equation of motion follows from $L = \\tfrac12m\\ell^2\\dot\\theta^2 + mg\\ell\\cos\\theta$?",
      "由 $L = \\tfrac12m\\ell^2\\dot\\theta^2 + mg\\ell\\cos\\theta$ 得到哪个运动方程？",
    ),
    a: tex("\\ddot\\theta = -\\dfrac{g}{\\ell}\\sin\\theta"),
    wrong: wrongs(
      [
        "\\ddot\\theta = \\dfrac{g}{\\ell}\\sin\\theta",
        "∂L/∂θ = −mgℓ sinθ, which is negative for positive θ: a restoring torque.",
        "∂L/∂θ = −mgℓ sinθ，θ 为正时它为负：是回复力矩。",
      ],
      ["\\ddot\\theta = -\\dfrac{g}{\\ell}\\cos\\theta", "The derivative of cosθ is −sinθ.", "cosθ 的导数是 −sinθ。"],
      ["\\ddot\\theta = -g\\sin\\theta", "Divide by mℓ², not mℓ.", "要除以 mℓ²，不是 mℓ。"],
    ),
    reason: t(
      "$\\dfrac{d}{dt}(m\\ell^2\\dot\\theta) = -mg\\ell\\sin\\theta$, so $\\ddot\\theta = -\\dfrac{g}{\\ell}\\sin\\theta$.",
      "$\\dfrac{d}{dt}(m\\ell^2\\dot\\theta) = -mg\\ell\\sin\\theta$，所以 $\\ddot\\theta = -\\dfrac{g}{\\ell}\\sin\\theta$。",
    ),
  },
  {
    q: t(
      "Which equation of motion follows from $L = \\tfrac12m\\dot x^2 - \\tfrac12kx^2 + mgx$?",
      "由 $L = \\tfrac12m\\dot x^2 - \\tfrac12kx^2 + mgx$ 得到哪个运动方程？",
    ),
    a: tex("m\\ddot x = mg - kx"),
    wrong: wrongs(
      ["m\\ddot x = -kx", "∂L/∂x also has +mg.", "∂L/∂x 中还有 +mg。"],
      ["m\\ddot x = kx - mg", "∂L/∂x = −kx + mg.", "∂L/∂x = −kx + mg。"],
      ["m\\ddot x = mg - \\tfrac12kx", "∂(½kx²)/∂x = kx.", "∂(½kx²)/∂x = kx。"],
    ),
    reason: t("$\\dfrac{d}{dt}(m\\dot x) = -kx + mg$.", "$\\dfrac{d}{dt}(m\\dot x) = -kx + mg$。"),
  },
  {
    q: t(
      "Which radial equation follows from $L = \\tfrac12m\\left(\\dot r^2 + r^2\\dot\\varphi^2\\right) + \\dfrac{k}{r}$?",
      "由 $L = \\tfrac12m\\left(\\dot r^2 + r^2\\dot\\varphi^2\\right) + \\dfrac{k}{r}$ 得到哪个径向方程？",
    ),
    a: tex("m\\ddot r = mr\\dot\\varphi^2 - \\dfrac{k}{r^2}"),
    wrong: wrongs(
      ["m\\ddot r = -\\dfrac{k}{r^2}", "∂L/∂r also has mrφ̇² from the kinetic energy.", "∂L/∂r 中还有来自动能的 mrφ̇²。"],
      [
        "m\\ddot r = mr\\dot\\varphi^2 + \\dfrac{k}{r^2}",
        "∂(k/r)/∂r = −k/r²: attraction pulls inward.",
        "∂(k/r)/∂r = −k/r²：吸引力指向内。",
      ],
      ["m\\ddot r = -mr\\dot\\varphi^2 - \\dfrac{k}{r^2}", "∂(½mr²φ̇²)/∂r = +mrφ̇².", "∂(½mr²φ̇²)/∂r = +mrφ̇²。"],
    ),
    reason: t(
      "$\\partial L/\\partial r = mr\\dot\\varphi^2 - k/r^2$ and $\\dfrac{d}{dt}(m\\dot r) = m\\ddot r$. The term $mr\\dot\\varphi^2$ is the centrifugal term.",
      "$\\partial L/\\partial r = mr\\dot\\varphi^2 - k/r^2$，$\\dfrac{d}{dt}(m\\dot r) = m\\ddot r$。$mr\\dot\\varphi^2$ 是离心项。",
    ),
  },
  {
    q: t(
      "Which equation of motion follows from $L = \\tfrac12mR^2\\left(\\dot\\theta^2 + \\omega^2\\sin^2\\theta\\right) + mgR\\cos\\theta$?",
      "由 $L = \\tfrac12mR^2\\left(\\dot\\theta^2 + \\omega^2\\sin^2\\theta\\right) + mgR\\cos\\theta$ 得到哪个运动方程？",
    ),
    a: tex("\\ddot\\theta = \\sin\\theta\\left(\\omega^2\\cos\\theta - \\dfrac{g}{R}\\right)"),
    wrong: wrongs(
      ["\\ddot\\theta = -\\dfrac{g}{R}\\sin\\theta", "The ω² sin²θ term also depends on θ.", "ω² sin²θ 项也依赖 θ。"],
      [
        "\\ddot\\theta = \\sin\\theta\\left(\\omega^2\\cos\\theta + \\dfrac{g}{R}\\right)",
        "Gravity pulls the bead back toward the bottom: −g/R.",
        "重力把小珠拉回最低点：−g/R。",
      ],
      ["\\ddot\\theta = \\omega^2\\sin\\theta - \\dfrac{g}{R}\\sin\\theta", "∂(sin²θ)/∂θ = 2 sinθ cosθ.", "∂(sin²θ)/∂θ = 2 sinθ cosθ。"],
    ),
    reason: t(
      "$\\partial L/\\partial\\theta = mR^2\\omega^2\\sin\\theta\\cos\\theta - mgR\\sin\\theta$ and $\\dfrac{d}{dt}(mR^2\\dot\\theta) = mR^2\\ddot\\theta$.",
      "$\\partial L/\\partial\\theta = mR^2\\omega^2\\sin\\theta\\cos\\theta - mgR\\sin\\theta$，$\\dfrac{d}{dt}(mR^2\\dot\\theta) = mR^2\\ddot\\theta$。",
    ),
  },
  {
    q: t(
      "Which equation of motion follows from $L = \\tfrac12\\left(m_1 + m_2 + \\tfrac12M\\right)\\dot x^2 + (m_1 - m_2)gx$?",
      "由 $L = \\tfrac12\\left(m_1 + m_2 + \\tfrac12M\\right)\\dot x^2 + (m_1 - m_2)gx$ 得到哪个运动方程？",
    ),
    a: tex("\\ddot x = \\dfrac{(m_1 - m_2)g}{m_1 + m_2 + \\tfrac12M}"),
    wrong: wrongs(
      ["\\ddot x = \\dfrac{(m_1 - m_2)g}{m_1 + m_2}", "The pulley's ½M is part of the inertia.", "滑轮的 ½M 也是惯性的一部分。"],
      ["\\ddot x = \\dfrac{(m_1 - m_2)g}{m_1 + m_2 + M}", "The coefficient of ½ẋ² is m₁ + m₂ + ½M.", "½ẋ² 的系数是 m₁ + m₂ + ½M。"],
      ["\\ddot x = \\dfrac{(m_1 + m_2)g}{m_1 + m_2 + \\tfrac12M}", "Gravity on m₂ opposes the motion.", "m₂ 的重力阻碍运动。"],
    ),
    reason: t(
      "$\\left(m_1 + m_2 + \\tfrac12M\\right)\\ddot x = (m_1 - m_2)g$.",
      "$\\left(m_1 + m_2 + \\tfrac12M\\right)\\ddot x = (m_1 - m_2)g$。",
    ),
  },
  {
    q: t(
      "A bead slides on a smooth horizontal rod turned at a fixed rate $\\omega$ about a vertical axis through one end, so $L = \\tfrac12m\\left(\\dot r^2 + \\omega^2r^2\\right)$. Which equation of motion follows?",
      "小珠在光滑水平杆上滑动，杆以固定角速度 $\\omega$ 绕过一端的竖直轴转动，$L = \\tfrac12m\\left(\\dot r^2 + \\omega^2r^2\\right)$。得到哪个运动方程？",
    ),
    a: tex("\\ddot r = \\omega^2r"),
    wrong: wrongs(
      [
        "\\ddot r = -\\omega^2r",
        "The ω²r² term enters L with a plus sign: the bead is flung outward.",
        "ω²r² 项在 L 中带正号：小珠被甩向外。",
      ],
      ["\\ddot r = 0", "L depends on r through ω²r².", "L 通过 ω²r² 依赖 r。"],
      ["\\ddot r = \\omega^2", "∂(½mω²r²)/∂r = mω²r.", "∂(½mω²r²)/∂r = mω²r。"],
    ),
    reason: t(
      "$\\partial L/\\partial r = m\\omega^2r$ and $\\dfrac{d}{dt}(m\\dot r) = m\\ddot r$, so $r$ grows exponentially.",
      "$\\partial L/\\partial r = m\\omega^2r$，$\\dfrac{d}{dt}(m\\dot r) = m\\ddot r$，所以 $r$ 按指数增大。",
    ),
  },
  {
    q: t(
      "Which equation of motion follows from $L = \\tfrac34m\\dot x^2 + mgx\\sin\\alpha$, a disc rolling down a slope?",
      "由圆盘沿斜面滚下的 $L = \\tfrac34m\\dot x^2 + mgx\\sin\\alpha$ 得到哪个运动方程？",
    ),
    a: tex("\\ddot x = \\tfrac23g\\sin\\alpha"),
    wrong: wrongs(
      ["\\ddot x = g\\sin\\alpha", "That is sliding without friction; rolling adds inertia.", "这是无摩擦滑动；滚动增加了惯性。"],
      ["\\ddot x = \\tfrac34g\\sin\\alpha", "∂L/∂ẋ = (3/2)mẋ, so ẍ = (2/3)g sinα.", "∂L/∂ẋ = (3/2)mẋ，所以 ẍ = (2/3)g sinα。"],
      ["\\ddot x = \\tfrac43g\\sin\\alpha", "Rolling can only slow it compared with sliding.", "与滑动相比，滚动只会使它变慢。"],
    ),
    reason: t(
      "$\\dfrac{d}{dt}\\left(\\tfrac32m\\dot x\\right) = mg\\sin\\alpha$.",
      "$\\dfrac{d}{dt}\\left(\\tfrac32m\\dot x\\right) = mg\\sin\\alpha$。",
    ),
  },
  {
    q: t(
      "Which equation of motion follows from $L = \\tfrac12m\\dot x^2 - \\beta x^4$?",
      "由 $L = \\tfrac12m\\dot x^2 - \\beta x^4$ 得到哪个运动方程？",
    ),
    a: tex("m\\ddot x = -4\\beta x^3"),
    wrong: wrongs(
      ["m\\ddot x = -\\beta x^4", "Differentiate βx⁴ with respect to x.", "要对 βx⁴ 关于 x 求导。"],
      ["m\\ddot x = 4\\beta x^3", "−V gives the force −dV/dx = −4βx³.", "力是 −dV/dx = −4βx³。"],
      ["m\\ddot x = -4\\beta x", "d(x⁴)/dx = 4x³.", "d(x⁴)/dx = 4x³。"],
    ),
    reason: t(
      "$\\partial L/\\partial x = -4\\beta x^3$, so $m\\ddot x = -4\\beta x^3$: an oscillation that is not simple harmonic.",
      "$\\partial L/\\partial x = -4\\beta x^3$，所以 $m\\ddot x = -4\\beta x^3$：一种不是简谐的振动。",
    ),
  },
  {
    q: t(
      "Which pair of equations follows from $L = \\tfrac12m\\left(\\dot x^2 + \\dot y^2\\right) - mgy$?",
      "由 $L = \\tfrac12m\\left(\\dot x^2 + \\dot y^2\\right) - mgy$ 得到哪组方程？",
    ),
    a: tex("\\ddot x = 0,\\ \\ddot y = -g"),
    wrong: wrongs(
      ["\\ddot x = 0,\\ \\ddot y = g", "With y upward, gravity gives ÿ = −g.", "y 向上时重力给出 ÿ = −g。"],
      ["\\ddot x = -g,\\ \\ddot y = -g", "L has no x, so ẍ = 0.", "L 不含 x，所以 ẍ = 0。"],
      ["\\dot x = 0,\\ \\ddot y = -g", "It is mẋ that is constant, not zero.", "是 mẋ 为常数，不是为零。"],
    ),
    reason: t(
      "$x$ does not appear, so $m\\dot x$ is constant; $\\dfrac{d}{dt}(m\\dot y) = -mg$.",
      "$x$ 不出现，所以 $m\\dot x$ 为常数；$\\dfrac{d}{dt}(m\\dot y) = -mg$。",
    ),
  },
  {
    q: t(
      "Which $\\theta$ equation follows from $L = \\tfrac12m\\ell^2\\left(\\dot\\theta^2 + \\sin^2\\theta\\,\\dot\\varphi^2\\right) + mg\\ell\\cos\\theta$?",
      "由 $L = \\tfrac12m\\ell^2\\left(\\dot\\theta^2 + \\sin^2\\theta\\,\\dot\\varphi^2\\right) + mg\\ell\\cos\\theta$ 得到哪个 $\\theta$ 方程？",
    ),
    a: tex("\\ddot\\theta = \\sin\\theta\\cos\\theta\\,\\dot\\varphi^2 - \\dfrac{g}{\\ell}\\sin\\theta"),
    wrong: wrongs(
      ["\\ddot\\theta = -\\dfrac{g}{\\ell}\\sin\\theta", "The sin²θ φ̇² term also depends on θ.", "sin²θ φ̇² 项也依赖 θ。"],
      [
        "\\ddot\\theta = \\sin\\theta\\cos\\theta\\,\\dot\\varphi^2 + \\dfrac{g}{\\ell}\\sin\\theta",
        "Gravity pulls the bob down: −(g/ℓ) sinθ.",
        "重力把摆球往下拉：−(g/ℓ) sinθ。",
      ],
      [
        "\\ddot\\theta = \\sin^2\\theta\\,\\dot\\varphi^2 - \\dfrac{g}{\\ell}\\sin\\theta",
        "∂(sin²θ)/∂θ = 2 sinθ cosθ.",
        "∂(sin²θ)/∂θ = 2 sinθ cosθ。",
      ],
    ),
    reason: t(
      "$\\partial L/\\partial\\theta = m\\ell^2\\sin\\theta\\cos\\theta\\,\\dot\\varphi^2 - mg\\ell\\sin\\theta$ and $\\dfrac{d}{dt}(m\\ell^2\\dot\\theta) = m\\ell^2\\ddot\\theta$.",
      "$\\partial L/\\partial\\theta = m\\ell^2\\sin\\theta\\cos\\theta\\,\\dot\\varphi^2 - mg\\ell\\sin\\theta$，$\\dfrac{d}{dt}(m\\ell^2\\dot\\theta) = m\\ell^2\\ddot\\theta$。",
    ),
  },
  {
    q: t(
      "Which equation follows from $L = e^{\\gamma t}\\left(\\tfrac12m\\dot x^2 - \\tfrac12kx^2\\right)$?",
      "由 $L = e^{\\gamma t}\\left(\\tfrac12m\\dot x^2 - \\tfrac12kx^2\\right)$ 得到哪个方程？",
    ),
    a: tex("m\\ddot x + m\\gamma\\dot x + kx = 0"),
    wrong: wrongs(
      ["m\\ddot x + kx = 0", "d/dt of e^(γt) mẋ also differentiates e^(γt).", "对 e^(γt) mẋ 求 d/dt 时也要对 e^(γt) 求导。"],
      ["m\\ddot x - m\\gamma\\dot x + kx = 0", "d/dt(e^(γt) mẋ) = e^(γt)(mẍ + γmẋ).", "d/dt(e^(γt) mẋ) = e^(γt)(mẍ + γmẋ)。"],
      ["m\\ddot x + \\gamma\\dot x + kx = 0", "The damping term is mγẋ.", "阻尼项是 mγẋ。"],
    ),
    reason: t(
      "$\\dfrac{d}{dt}\\left(e^{\\gamma t}m\\dot x\\right) = e^{\\gamma t}\\left(m\\ddot x + m\\gamma\\dot x\\right) = -e^{\\gamma t}kx$: a damped oscillator.",
      "$\\dfrac{d}{dt}\\left(e^{\\gamma t}m\\dot x\\right) = e^{\\gamma t}\\left(m\\ddot x + m\\gamma\\dot x\\right) = -e^{\\gamma t}kx$：阻尼振子。",
    ),
  },
];

const eomKP: KnowledgePointDef = {
  id: "equation-of-motion-from-a-lagrangian",
  title: t("The equation of motion from a Lagrangian", "由拉格朗日量求运动方程"),
  explanation: t(
    `Hamilton's principle says the motion makes the action $\\displaystyle\\int L\\,dt$ stationary, so each generalized coordinate obeys **Lagrange's equation**

$$\\frac{d}{dt}\\frac{\\partial L}{\\partial \\dot q} = \\frac{\\partial L}{\\partial q}.$$

The left side is the rate of change of a generalized momentum, the right side a generalized force. In Cartesian coordinates it is just $m\\ddot x = F$; in angles and radii it produces torques, centrifugal terms and the rest automatically.

> **Watch out.** Take $\\partial L/\\partial \\dot q$ first, then differentiate it with respect to time, including any $q$ or $t$ it contains.`,
    `哈密顿原理说，运动使作用量 $\\displaystyle\\int L\\,dt$ 取驻值，所以每个广义坐标满足**拉格朗日方程**

$$\\frac{d}{dt}\\frac{\\partial L}{\\partial \\dot q} = \\frac{\\partial L}{\\partial q}。$$

左边是广义动量的变化率，右边是广义力。在直角坐标中它就是 $m\\ddot x = F$；用角度和半径时，它自动给出力矩、离心项等。

> **注意。** 先求 $\\partial L/\\partial \\dot q$，再对时间求导，包括它所含的 $q$ 或 $t$。`,
  ),
  generate: (rng) => fromBank(rng, eomBank, t("Apply d/dt ∂L/∂q̇ = ∂L/∂q term by term. ✓", "逐项运用 d/dt ∂L/∂q̇ = ∂L/∂q。✓")),
};

const hoopCases: readonly { R: number; w: number }[] = [
  { R: 0.2, w: 10 },
  { R: 0.5, w: 6 },
  { R: 0.1, w: 15 },
  { R: 0.3, w: 8 },
  { R: 0.25, w: 5 },
  { R: 1, w: 4 },
  { R: 0.15, w: 12 },
  { R: 0.4, w: 9 },
  { R: 0.2, w: 6 },
  { R: 0.05, w: 20 },
  { R: 0.6, w: 5 },
  { R: 0.8, w: 7 },
];

const hoopKP = quantityKP(
  "bead-on-a-rotating-hoop",
  t("A bead on a rotating hoop", "转动圆环上的小珠"),
  t(
    `A bead on a smooth hoop of radius $R$ turned at $\\omega$ about its vertical diameter obeys

$$\\ddot\\theta = \\sin\\theta\\left(\\omega^2\\cos\\theta - \\frac{g}{R}\\right).$$

It is in equilibrium where $\\ddot\\theta = 0$: at the bottom, $\\theta = 0$, and, if $\\omega^2 > g/R$, also at

$$\\cos\\theta_0 = \\frac{g}{\\omega^2R}.$$

Below that speed the bottom is the only stable place; above it the bottom becomes unstable and the bead settles at $\\theta_0$, rising toward the equator as $\\omega$ grows.

> **Watch out.** If $\\omega^2R < g$ there is no off-centre equilibrium: the bead stays at the bottom, $\\theta = 0$.`,
    `套在半径为 $R$、以 $\\omega$ 绕竖直直径转动的光滑圆环上的小珠满足

$$\\ddot\\theta = \\sin\\theta\\left(\\omega^2\\cos\\theta - \\frac{g}{R}\\right)。$$

在 $\\ddot\\theta = 0$ 处它平衡：在最低点 $\\theta = 0$；若 $\\omega^2 > g/R$，还在

$$\\cos\\theta_0 = \\frac{g}{\\omega^2R}。$$

低于这个转速时只有最低点是稳定位置；高于它时最低点变得不稳定，小珠停在 $\\theta_0$，随 $\\omega$ 增大向赤道升高。

> **注意。** 若 $\\omega^2R < g$，就没有偏离中心的平衡位置：小珠留在最低点，$\\theta = 0$。`,
  ),
  hoopCases,
  ({ R, w }) => {
    const ratio = g / (w * w * R);
    const theta = ratio < 1 ? deg(Math.acos(ratio)) : 0;
    return {
      prompt: withT(
        t(
          `A smooth hoop of radius $${R}\\ \\mathrm{m}$ is turned at $${w}\\ \\mathrm{rad/s}$ about its vertical diameter. A bead on it is given a nudge and settles at a stable position. How far from the bottom of the hoop, as an angle from the centre, does it settle?`,
          `半径为 $${R}\\ \\mathrm{m}$ 的光滑圆环以 $${w}\\ \\mathrm{rad/s}$ 绕竖直直径转动。环上的小珠受到轻微扰动后停在稳定位置。从圆心看，它离最低点多大角度？`,
        ),
        takeG,
      ),
      answer: theta,
      unit: "°",
      mistakes:
        ratio < 1
          ? [
              miss(90 - theta, "cosθ₀ = g/(ω²R), not sinθ₀.", "是 cosθ₀ = g/(ω²R)，不是 sinθ₀。"),
              miss(
                0,
                `ω²R = ${sh(w * w * R)} m/s² exceeds g, so the bottom is unstable.`,
                `ω²R = ${sh(w * w * R)} m/s² 大于 g，最低点不稳定。`,
              ),
            ]
          : [miss(deg(Math.acos(1 / ratio)), "With ω²R < g there is no off-centre equilibrium.", "ω²R < g 时没有偏离中心的平衡位置。")],
      reason:
        ratio < 1
          ? t(
              `$\\omega^2R = ${sh(w * w * R)}\\ \\mathrm{m/s^2} > g$, so the bead settles where $\\cos\\theta_0 = \\dfrac{g}{\\omega^2R} = ${sh(ratio)}$: $\\theta_0 = ${qv(theta, "°")}$.`,
              `$\\omega^2R = ${sh(w * w * R)}\\ \\mathrm{m/s^2} > g$，所以小珠停在 $\\cos\\theta_0 = \\dfrac{g}{\\omega^2R} = ${sh(ratio)}$ 处：$\\theta_0 = ${qv(theta, "°")}$。`,
            )
          : t(
              `$\\omega^2R = ${sh(w * w * R)}\\ \\mathrm{m/s^2} < g$, so $\\cos\\theta_0 = g/\\omega^2R$ has no solution: the bead stays at the bottom, $\\theta = 0^\\circ$.`,
              `$\\omega^2R = ${sh(w * w * R)}\\ \\mathrm{m/s^2} < g$，所以 $\\cos\\theta_0 = g/\\omega^2R$ 无解：小珠留在最低点，$\\theta = 0^\\circ$。`,
            ),
      check:
        ratio < 1
          ? t(
              `At $\\theta_0$ the centripetal need $\\omega^2R\\sin\\theta_0 = ${sh(w * w * R * Math.sin(rad(theta)))}$ equals $g\\tan\\theta_0 = ${sh(g * Math.tan(rad(theta)))}$, the push of the hoop sideways. ✓`,
              `在 $\\theta_0$ 处所需向心加速度 $\\omega^2R\\sin\\theta_0 = ${sh(w * w * R * Math.sin(rad(theta)))}$ 等于 $g\\tan\\theta_0 = ${sh(g * Math.tan(rad(theta)))}$，即圆环支持力的水平部分提供的。✓`,
            )
          : t(
              `$\\ddot\\theta$ has the sign of $\\omega^2\\cos\\theta - g/R < 0$ for small $\\theta > 0$, so the bead is pushed back to the bottom. ✓`,
              `对小的 $\\theta > 0$，$\\ddot\\theta$ 与 $\\omega^2\\cos\\theta - g/R < 0$ 同号，所以小珠被推回最低点。✓`,
            ),
    };
  },
);

const atwoodCases: readonly { m1: number; m2: number; M: number }[] = [
  { m1: 3, m2: 2, M: 2 },
  { m1: 5, m2: 3, M: 4 },
  { m1: 1.5, m2: 1, M: 1 },
  { m1: 4, m2: 1, M: 6 },
  { m1: 0.6, m2: 0.4, M: 0.5 },
  { m1: 2, m2: 1.8, M: 0.8 },
  { m1: 10, m2: 6, M: 8 },
  { m1: 0.25, m2: 0.15, M: 0.2 },
  { m1: 7, m2: 5, M: 2 },
  { m1: 1.2, m2: 0.8, M: 3 },
  { m1: 3.5, m2: 2.5, M: 1.5 },
  { m1: 8, m2: 2, M: 10 },
];

const atwoodKP = quantityKP(
  "atwood-machine-with-a-heavy-pulley",
  t("An Atwood machine with a heavy pulley", "滑轮有质量的阿特伍德机"),
  t(
    `Let $x$ be the distance the heavier mass $m_1$ has descended. Both masses move at $\\dot x$, and a uniform disc pulley of mass $M$ and radius $r$ turns at $\\dot x/r$, with $I = \\tfrac12Mr^2$:

$$L = \\tfrac12\\left(m_1 + m_2 + \\tfrac12M\\right)\\dot x^2 + (m_1 - m_2)gx.$$

Lagrange's equation gives at once

$$\\ddot x = \\frac{(m_1 - m_2)g}{m_1 + m_2 + \\tfrac12M}.$$

The tensions on the two sides, which differ when the pulley has mass, never need to be found.

> **Watch out.** A disc adds $\\tfrac12M$ to the inertia, a ring $M$: the pulley's share is $I/r^2$.`,
    `设 $x$ 是较重的物体 $m_1$ 下降的距离。两物体速率都是 $\\dot x$，质量为 $M$、半径为 $r$ 的均匀圆盘滑轮以 $\\dot x/r$ 转动，$I = \\tfrac12Mr^2$：

$$L = \\tfrac12\\left(m_1 + m_2 + \\tfrac12M\\right)\\dot x^2 + (m_1 - m_2)gx。$$

拉格朗日方程立即给出

$$\\ddot x = \\frac{(m_1 - m_2)g}{m_1 + m_2 + \\tfrac12M}。$$

滑轮有质量时两边的张力不同，但根本不必求出它们。

> **注意。** 圆盘给惯性加上 $\\tfrac12M$，圆环加上 $M$：滑轮的份额是 $I/r^2$。`,
  ),
  atwoodCases,
  ({ m1, m2, M }) => {
    const a = ((m1 - m2) * g) / (m1 + m2 + M / 2);
    return {
      prompt: withT(
        t(
          `Masses of $${m1}\\ \\mathrm{kg}$ and $${m2}\\ \\mathrm{kg}$ hang from a light string over a pulley that is a uniform disc of mass $${M}\\ \\mathrm{kg}$. The string does not slip and the axle is smooth. Find the acceleration of the masses.`,
          `质量为 $${m1}\\ \\mathrm{kg}$ 和 $${m2}\\ \\mathrm{kg}$ 的物体挂在跨过滑轮的轻绳两端，滑轮是质量为 $${M}\\ \\mathrm{kg}$ 的均匀圆盘。绳不打滑，轴光滑。求物体的加速度。`,
        ),
        takeG,
      ),
      answer: a,
      unit: "m/s^2",
      mistakes: [
        miss(((m1 - m2) * g) / (m1 + m2), "The pulley turns and has inertia too.", "滑轮也在转，也有惯性。"),
        miss(((m1 - m2) * g) / (m1 + m2 + M), "A disc has I = ½Mr², so it adds ½M.", "圆盘 I = ½Mr²，所以加上 ½M。"),
      ],
      reason: t(
        `$\\ddot x = \\dfrac{(${m1} - ${m2}) \\times 9.8}{${m1} + ${m2} + \\tfrac12 \\times ${M}} = ${qv(a, "m/s^2")}$.`,
        `$\\ddot x = \\dfrac{(${m1} - ${m2}) \\times 9.8}{${m1} + ${m2} + \\tfrac12 \\times ${M}} = ${qv(a, "m/s^2")}$。`,
      ),
      check: t(
        `The tensions $T_1 = m_1(g - a) = ${sh(m1 * (g - a))}\\ \\mathrm{N}$ and $T_2 = m_2(g + a) = ${sh(m2 * (g + a))}\\ \\mathrm{N}$ differ by $${sh(m1 * (g - a) - m2 * (g + a))}\\ \\mathrm{N} = \\tfrac12Ma$, the force that turns the pulley. ✓`,
        `张力 $T_1 = m_1(g - a) = ${sh(m1 * (g - a))}\\ \\mathrm{N}$，$T_2 = m_2(g + a) = ${sh(m2 * (g + a))}\\ \\mathrm{N}$，相差 $${sh(m1 * (g - a) - m2 * (g + a))}\\ \\mathrm{N} = \\tfrac12Ma$，正是使滑轮转动的力。✓`,
      ),
    };
  },
);

/** lagrangianEquationsOfMotion is the topic of Lagrange's equations and the motions they give for standard systems. */
export const lagrangianEquationsOfMotion: TopicDef = {
  id: "lagrangian-equations-of-motion",
  title: t("Lagrange's Equations of Motion", "拉格朗日运动方程"),
  summary: t(
    "Derive equations of motion from a Lagrangian with d/dt ∂L/∂q̇ = ∂L/∂q, find where a bead settles on a rotating hoop, and find the acceleration of an Atwood machine with a heavy pulley.",
    "用 d/dt ∂L/∂q̇ = ∂L/∂q 由拉格朗日量推出运动方程，求转动圆环上小珠的平衡位置，并求滑轮有质量的阿特伍德机的加速度。",
  ),
  strand: "mechanics",
  prerequisites: ["writing-lagrangians"],
  encompasses: [{ topic: "writing-lagrangians", weight: 0.2 }],
  intro: t(
    `With the Lagrangian written down, the rest is mechanical: one equation for each generalized coordinate, the same rule every time.

The rule reproduces Newton's laws in simple cases and goes much further in awkward ones: a bead on a spinning hoop, a pulley with mass, a pendulum swinging in two directions at once.

In this lesson we turn Lagrangians into equations of motion and solve some of them.`,
    `写出拉格朗日量之后，剩下的就是机械的步骤：每个广义坐标一个方程，每次都用同一条规则。

在简单情形中这条规则重现牛顿定律，在复杂情形中走得更远：转动圆环上的小珠、有质量的滑轮、同时朝两个方向摆的摆。

这节课把拉格朗日量变成运动方程，并求解其中一些。`,
  ),
  knowledgePoints: [eomKP, hoopKP, atwoodKP],
};

// Cyclic coordinates and conserved momenta

const cyclicBank: readonly Situation[] = [
  {
    q: t(
      "Which coordinate is cyclic in $L = \\tfrac12m\\left(\\dot r^2 + r^2\\dot\\varphi^2\\right) + \\dfrac{k}{r}$?",
      "在 $L = \\tfrac12m\\left(\\dot r^2 + r^2\\dot\\varphi^2\\right) + \\dfrac{k}{r}$ 中哪个坐标是循环坐标？",
    ),
    a: tex("\\varphi,\\ \\text{so } mr^2\\dot\\varphi \\text{ is conserved}"),
    wrong: wrongs(
      ["r,\\ \\text{so } m\\dot r \\text{ is conserved}", "L depends on r through r²φ̇² and k/r.", "L 通过 r²φ̇² 和 k/r 依赖 r。"],
      ["\\varphi,\\ \\text{so } m\\dot\\varphi \\text{ is conserved}", "p_φ = ∂L/∂φ̇ = mr²φ̇.", "p_φ = ∂L/∂φ̇ = mr²φ̇。"],
      ["\\text{neither}", "φ does not appear in L.", "φ 不出现在 L 中。"],
    ),
    reason: t(
      "$\\varphi$ does not appear, so $p_\\varphi = \\partial L/\\partial\\dot\\varphi = mr^2\\dot\\varphi$, the angular momentum, is conserved.",
      "$\\varphi$ 不出现，所以 $p_\\varphi = \\partial L/\\partial\\dot\\varphi = mr^2\\dot\\varphi$，即角动量，守恒。",
    ),
  },
  {
    q: t(
      "Which coordinate is cyclic in $L = \\tfrac12m\\left(\\dot x^2 + \\dot y^2\\right) - mgy$?",
      "在 $L = \\tfrac12m\\left(\\dot x^2 + \\dot y^2\\right) - mgy$ 中哪个坐标是循环坐标？",
    ),
    a: tex("x,\\ \\text{so } m\\dot x \\text{ is conserved}"),
    wrong: wrongs(
      ["y,\\ \\text{so } m\\dot y \\text{ is conserved}", "L depends on y through −mgy.", "L 通过 −mgy 依赖 y。"],
      ["x \\text{ and } y", "y appears in the potential energy.", "y 出现在势能中。"],
      ["\\text{neither}", "x does not appear in L.", "x 不出现在 L 中。"],
    ),
    reason: t("$x$ does not appear, so the horizontal momentum $m\\dot x$ is conserved.", "$x$ 不出现，所以水平动量 $m\\dot x$ 守恒。"),
  },
  {
    q: t(
      "Which coordinate is cyclic in $L = \\tfrac12m\\ell^2\\left(\\dot\\theta^2 + \\sin^2\\theta\\,\\dot\\varphi^2\\right) + mg\\ell\\cos\\theta$?",
      "在 $L = \\tfrac12m\\ell^2\\left(\\dot\\theta^2 + \\sin^2\\theta\\,\\dot\\varphi^2\\right) + mg\\ell\\cos\\theta$ 中哪个坐标是循环坐标？",
    ),
    a: tex("\\varphi,\\ \\text{so } m\\ell^2\\sin^2\\theta\\,\\dot\\varphi \\text{ is conserved}"),
    wrong: wrongs(
      ["\\theta", "θ appears in sin²θ and cosθ.", "θ 出现在 sin²θ 和 cosθ 中。"],
      ["\\varphi,\\ \\text{so } m\\ell^2\\dot\\varphi \\text{ is conserved}", "∂L/∂φ̇ includes sin²θ.", "∂L/∂φ̇ 含 sin²θ。"],
      ["\\text{neither}", "φ does not appear in L.", "φ 不出现在 L 中。"],
    ),
    reason: t(
      "$\\varphi$ does not appear; $p_\\varphi = m\\ell^2\\sin^2\\theta\\,\\dot\\varphi$, the angular momentum about the vertical, is conserved.",
      "$\\varphi$ 不出现；$p_\\varphi = m\\ell^2\\sin^2\\theta\\,\\dot\\varphi$，即绕竖直轴的角动量，守恒。",
    ),
  },
  {
    q: t(
      "Which coordinate is cyclic in $L = \\tfrac12m\\ell^2\\dot\\theta^2 + mg\\ell\\cos\\theta$?",
      "在 $L = \\tfrac12m\\ell^2\\dot\\theta^2 + mg\\ell\\cos\\theta$ 中哪个坐标是循环坐标？",
    ),
    a: t("None", "没有"),
    wrong: [
      { text: tex("\\theta"), why: t("θ appears in cosθ.", "θ 出现在 cosθ 中。") },
      { text: tex("\\dot\\theta"), why: t("Only coordinates can be cyclic, not velocities.", "只有坐标才能是循环坐标，速度不是。") },
      {
        text: tex("t"),
        why: t("Time is not a coordinate; L not depending on t conserves the energy instead.", "时间不是坐标；L 不显含 t 使能量守恒。"),
      },
    ],
    reason: t(
      "The only coordinate, $\\theta$, appears in $L$: no momentum is conserved, though the energy is.",
      "唯一的坐标 $\\theta$ 出现在 $L$ 中：没有守恒的动量，但能量守恒。",
    ),
  },
  {
    q: t(
      "Which coordinate is cyclic in $L = \\tfrac12m\\left(\\dot\\rho^2 + \\rho^2\\dot\\varphi^2 + \\dot z^2\\right) - mgz$?",
      "在 $L = \\tfrac12m\\left(\\dot\\rho^2 + \\rho^2\\dot\\varphi^2 + \\dot z^2\\right) - mgz$ 中哪个坐标是循环坐标？",
    ),
    a: tex("\\varphi \\text{ only}"),
    wrong: wrongs(
      ["\\varphi \\text{ and } z", "z appears in −mgz.", "z 出现在 −mgz 中。"],
      ["\\rho \\text{ and } \\varphi", "ρ appears in ρ²φ̇².", "ρ 出现在 ρ²φ̇² 中。"],
      ["z \\text{ only}", "z appears in −mgz; φ does not appear.", "z 出现在 −mgz 中；φ 不出现。"],
    ),
    reason: t(
      "Only $\\varphi$ is missing from $L$; $p_\\varphi = m\\rho^2\\dot\\varphi$ is conserved.",
      "只有 $\\varphi$ 不在 $L$ 中；$p_\\varphi = m\\rho^2\\dot\\varphi$ 守恒。",
    ),
  },
  {
    q: t(
      "Which coordinate is cyclic in $L = \\tfrac12m\\left(\\dot x^2 + \\dot y^2 + \\dot z^2\\right) - \\tfrac12k\\left(x^2 + y^2\\right)$?",
      "在 $L = \\tfrac12m\\left(\\dot x^2 + \\dot y^2 + \\dot z^2\\right) - \\tfrac12k\\left(x^2 + y^2\\right)$ 中哪个坐标是循环坐标？",
    ),
    a: tex("z"),
    wrong: wrongs(
      ["x \\text{ and } y", "x and y appear in the spring energy.", "x 和 y 出现在弹簧能量中。"],
      ["\\text{none}", "z does not appear in L.", "z 不出现在 L 中。"],
      ["x,\\ y \\text{ and } z", "x and y appear in the spring energy.", "x 和 y 出现在弹簧能量中。"],
    ),
    reason: t(
      "$z$ does not appear, so $m\\dot z$ is conserved: nothing pushes along $z$.",
      "$z$ 不出现，所以 $m\\dot z$ 守恒：沿 $z$ 没有推力。",
    ),
  },
  {
    q: t(
      "Which coordinate is cyclic in $L = \\tfrac12m\\dot s^2 + mgs\\sin\\alpha$, a block on a fixed incline?",
      "在固定斜面上木块的 $L = \\tfrac12m\\dot s^2 + mgs\\sin\\alpha$ 中哪个坐标是循环坐标？",
    ),
    a: t("None", "没有"),
    wrong: [
      { text: tex("s"), why: t("s appears in mgs sinα.", "s 出现在 mgs sinα 中。") },
      { text: tex("\\alpha"), why: t("α is a fixed angle, not a coordinate.", "α 是固定角，不是坐标。") },
      { text: tex("\\dot s"), why: t("Only coordinates can be cyclic.", "只有坐标才能是循环坐标。") },
    ],
    reason: t(
      "$s$ appears in the potential energy, so $m\\dot s$ changes: gravity accelerates the block.",
      "$s$ 出现在势能中，所以 $m\\dot s$ 变化：重力使木块加速。",
    ),
  },
  {
    q: t(
      "Which coordinates are cyclic for a symmetric top, $L = \\tfrac12I_1\\left(\\dot\\theta^2 + \\dot\\varphi^2\\sin^2\\theta\\right) + \\tfrac12I_3\\left(\\dot\\psi + \\dot\\varphi\\cos\\theta\\right)^2 - Mg\\ell\\cos\\theta$?",
      "对称陀螺 $L = \\tfrac12I_1\\left(\\dot\\theta^2 + \\dot\\varphi^2\\sin^2\\theta\\right) + \\tfrac12I_3\\left(\\dot\\psi + \\dot\\varphi\\cos\\theta\\right)^2 - Mg\\ell\\cos\\theta$ 中哪些坐标是循环坐标？",
    ),
    a: tex("\\varphi \\text{ and } \\psi"),
    wrong: wrongs(
      ["\\psi \\text{ only}", "φ does not appear either, only φ̇.", "φ 也不出现，只出现 φ̇。"],
      ["\\theta \\text{ and } \\psi", "θ appears in sin²θ, cosθ and the potential.", "θ 出现在 sin²θ、cosθ 和势能中。"],
      ["\\varphi,\\ \\theta \\text{ and } \\psi", "θ appears in L.", "θ 出现在 L 中。"],
    ),
    reason: t(
      "Only $\\theta$ appears; $p_\\varphi$ and $p_\\psi$, angular momenta about the vertical and about the top's axis, are conserved.",
      "只有 $\\theta$ 出现；$p_\\varphi$ 和 $p_\\psi$，即绕竖直轴和绕陀螺自身轴的角动量，守恒。",
    ),
  },
  {
    q: t(
      "Which coordinate is cyclic for a bead on a cylinder joined by a spring along the axis, $L = \\tfrac12m\\left(R^2\\dot\\varphi^2 + \\dot z^2\\right) - \\tfrac12kz^2$?",
      "圆柱面上用沿轴弹簧连着的小珠，$L = \\tfrac12m\\left(R^2\\dot\\varphi^2 + \\dot z^2\\right) - \\tfrac12kz^2$，哪个坐标是循环坐标？",
    ),
    a: tex("\\varphi,\\ \\text{so } mR^2\\dot\\varphi \\text{ is conserved}"),
    wrong: wrongs(
      ["z", "z appears in the spring energy.", "z 出现在弹簧能量中。"],
      ["R", "R is fixed, not a coordinate.", "R 是固定的，不是坐标。"],
      ["\\text{none}", "φ does not appear in L.", "φ 不出现在 L 中。"],
    ),
    reason: t(
      "$\\varphi$ does not appear: the bead keeps circling at a steady rate while it bobs along $z$.",
      "$\\varphi$ 不出现：小珠沿 $z$ 上下振动时以不变的角速度绕圈。",
    ),
  },
  {
    q: t(
      "Which coordinate is cyclic for a particle in three dimensions under a central force, $L = \\tfrac12m\\left(\\dot r^2 + r^2\\dot\\theta^2 + r^2\\sin^2\\theta\\,\\dot\\varphi^2\\right) + \\dfrac{k}{r}$?",
      "三维空间中受有心力的质点，$L = \\tfrac12m\\left(\\dot r^2 + r^2\\dot\\theta^2 + r^2\\sin^2\\theta\\,\\dot\\varphi^2\\right) + \\dfrac{k}{r}$，哪个坐标是循环坐标？",
    ),
    a: tex("\\varphi,\\ \\text{so } mr^2\\sin^2\\theta\\,\\dot\\varphi \\text{ is conserved}"),
    wrong: wrongs(
      ["\\theta \\text{ and } \\varphi", "θ appears in sin²θ.", "θ 出现在 sin²θ 中。"],
      ["r", "r appears in the kinetic and potential energies.", "r 出现在动能和势能中。"],
      ["\\varphi,\\ \\text{so } mr^2\\dot\\varphi \\text{ is conserved}", "p_φ = ∂L/∂φ̇ includes sin²θ.", "p_φ = ∂L/∂φ̇ 含 sin²θ。"],
    ),
    reason: t(
      "$\\varphi$ does not appear; $p_\\varphi = mr^2\\sin^2\\theta\\,\\dot\\varphi = L_z$, the angular momentum about the $z$ axis.",
      "$\\varphi$ 不出现；$p_\\varphi = mr^2\\sin^2\\theta\\,\\dot\\varphi = L_z$，即绕 $z$ 轴的角动量。",
    ),
  },
];

const cyclicKP: KnowledgePointDef = {
  id: "finding-cyclic-coordinates",
  title: t("Finding cyclic coordinates", "找出循环坐标"),
  explanation: t(
    `The **generalized momentum** of a coordinate is $p = \\dfrac{\\partial L}{\\partial \\dot q}$. If $q$ itself does not appear in $L$, Lagrange's equation reads $\\dot p = \\partial L/\\partial q = 0$: the coordinate is **cyclic** and its momentum is conserved.

A missing $x$ conserves linear momentum; a missing angle $\\varphi$ conserves angular momentum about the axis it measures. Conservation laws come from symmetries: if moving the system along $q$ changes nothing, $p$ is constant.

> **Watch out.** A cyclic coordinate is missing from $L$, though its rate $\\dot q$ may appear; and the conserved momentum is $\\partial L/\\partial \\dot q$ in full, such as $mr^2\\dot\\varphi$, not just $m\\dot\\varphi$.`,
    `一个坐标的**广义动量**是 $p = \\dfrac{\\partial L}{\\partial \\dot q}$。如果 $q$ 本身不出现在 $L$ 中，拉格朗日方程成为 $\\dot p = \\partial L/\\partial q = 0$：这个坐标是**循环坐标**，它的动量守恒。

缺少 $x$ 使线动量守恒；缺少角 $\\varphi$ 使绕它所量的轴的角动量守恒。守恒律来自对称性：如果沿 $q$ 移动系统什么也不改变，$p$ 就是常数。

> **注意。** 循环坐标不出现在 $L$ 中，但它的变化率 $\\dot q$ 可以出现；守恒的动量是完整的 $\\partial L/\\partial \\dot q$，如 $mr^2\\dot\\varphi$，不只是 $m\\dot\\varphi$。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      cyclicBank,
      t("Look for each coordinate in L: the ones that never appear are cyclic. ✓", "在 L 中逐个找坐标：从不出现的就是循环坐标。✓"),
    ),
};

const puckCases: readonly { r1: number; w1: number; r2: number }[] = [
  { r1: 0.5, w1: 2, r2: 0.25 },
  { r1: 0.8, w1: 1.5, r2: 0.4 },
  { r1: 0.6, w1: 3, r2: 0.2 },
  { r1: 1, w1: 1, r2: 0.5 },
  { r1: 0.4, w1: 5, r2: 0.3 },
  { r1: 0.9, w1: 2, r2: 0.6 },
  { r1: 0.3, w1: 4, r2: 0.1 },
  { r1: 1.2, w1: 0.8, r2: 0.3 },
  { r1: 0.5, w1: 6, r2: 0.4 },
  { r1: 0.75, w1: 2.5, r2: 0.25 },
  { r1: 0.2, w1: 10, r2: 0.15 },
  { r1: 1.5, w1: 0.5, r2: 0.5 },
];

const puckKP = quantityKP(
  "angular-speed-from-a-conserved-momentum",
  t("Angular speed from a conserved momentum", "由守恒的动量求角速度"),
  t(
    `A puck on a smooth table is tied to a string through a hole and pulled in. The string pulls only along the radius, so in $L = \\tfrac12m\\left(\\dot r^2 + r^2\\dot\\varphi^2\\right)$ the angle $\\varphi$ is cyclic and

$$p_\\varphi = mr^2\\dot\\varphi \\quad\\text{is conserved: } \\quad \\dot\\varphi_2 = \\dot\\varphi_1\\left(\\frac{r_1}{r_2}\\right)^2.$$

Halving the radius quadruples the angular speed. The pull on the string does work, so the kinetic energy rises.

> **Watch out.** It is $r^2\\dot\\varphi$ that is conserved, not the speed $r\\dot\\varphi$ and not $\\dot\\varphi$.`,
    `光滑桌面上的冰球系在穿过小孔的绳上，绳被往下拉。绳只沿半径方向拉，所以在 $L = \\tfrac12m\\left(\\dot r^2 + r^2\\dot\\varphi^2\\right)$ 中角 $\\varphi$ 是循环坐标，

$$p_\\varphi = mr^2\\dot\\varphi \\quad\\text{守恒：} \\quad \\dot\\varphi_2 = \\dot\\varphi_1\\left(\\frac{r_1}{r_2}\\right)^2。$$

半径减半，角速度变为四倍。拉绳的力做功，所以动能增大。

> **注意。** 守恒的是 $r^2\\dot\\varphi$，不是速率 $r\\dot\\varphi$，也不是 $\\dot\\varphi$。`,
  ),
  puckCases,
  ({ r1, w1, r2 }) => {
    const w2 = w1 * (r1 / r2) ** 2;
    return {
      prompt: t(
        `A puck slides on a smooth horizontal table, tied to a string that passes down through a small hole. It circles at $${w1}\\ \\mathrm{rad/s}$ at $${r1}\\ \\mathrm{m}$ from the hole. The string is slowly pulled until the radius is $${r2}\\ \\mathrm{m}$. Find the new angular speed.`,
        `冰球在光滑水平桌面上滑动，系在穿过小孔向下的绳上。它在离孔 $${r1}\\ \\mathrm{m}$ 处以 $${w1}\\ \\mathrm{rad/s}$ 绕圈。慢慢拉绳，直到半径为 $${r2}\\ \\mathrm{m}$。求新的角速度。`,
      ),
      answer: w2,
      unit: "rad/s",
      mistakes: [
        miss(w1 * (r1 / r2), "The conserved quantity is mr²φ̇, not the speed rφ̇.", "守恒的是 mr²φ̇，不是速率 rφ̇。"),
        miss(w1, "Pulling the string in changes the angular speed.", "拉绳会改变角速度。"),
        miss(w1 * (r2 / r1) ** 2, "A smaller radius means a faster spin.", "半径越小转得越快。"),
      ],
      reason: t(
        `$r_1^2\\dot\\varphi_1 = r_2^2\\dot\\varphi_2$, so $\\dot\\varphi_2 = ${w1} \\times \\left(\\dfrac{${r1}}{${r2}}\\right)^2 = ${qv(w2, "rad/s")}$.`,
        `$r_1^2\\dot\\varphi_1 = r_2^2\\dot\\varphi_2$，所以 $\\dot\\varphi_2 = ${w1} \\times \\left(\\dfrac{${r1}}{${r2}}\\right)^2 = ${qv(w2, "rad/s")}$。`,
      ),
      check: t(
        `$r^2\\dot\\varphi$ is $${sh(r1 * r1 * w1)}$ before and $${sh(r2 * r2 * w2)}\\ \\mathrm{m^2/s}$ after. ✓`,
        `$r^2\\dot\\varphi$ 前后分别为 $${sh(r1 * r1 * w1)}$ 和 $${sh(r2 * r2 * w2)}\\ \\mathrm{m^2/s}$。✓`,
      ),
    };
  },
);

const rodCases: readonly { I: number; m: number; r1: number; r2: number; w1: number }[] = [
  { I: 0.5, m: 0.2, r1: 0.2, r2: 1, w1: 4 },
  { I: 1, m: 0.5, r1: 0.1, r2: 1.2, w1: 3 },
  { I: 0.2, m: 0.1, r1: 0.3, r2: 0.9, w1: 6 },
  { I: 2, m: 1, r1: 0.5, r2: 1.5, w1: 2 },
  { I: 0.8, m: 0.4, r1: 0.2, r2: 1.4, w1: 5 },
  { I: 0.05, m: 0.05, r1: 0.1, r2: 0.6, w1: 10 },
  { I: 1.5, m: 0.3, r1: 0.4, r2: 2, w1: 1.5 },
  { I: 0.3, m: 0.25, r1: 0.15, r2: 0.8, w1: 8 },
  { I: 4, m: 2, r1: 0.3, r2: 1.8, w1: 1 },
  { I: 0.12, m: 0.06, r1: 0.2, r2: 1, w1: 7 },
  { I: 0.6, m: 0.15, r1: 0.5, r2: 1.6, w1: 3.5 },
  { I: 2.5, m: 0.8, r1: 0.25, r2: 2.2, w1: 2.5 },
];

const rodKP = quantityKP(
  "bead-on-a-freely-turning-rod",
  t("A bead on a freely turning rod", "自由转动的杆上的小珠"),
  t(
    `A rod with moment of inertia $I$ about a vertical axle through one end turns freely on a horizontal table, carrying a bead that slides along it without friction. With the angle $\\varphi$ of the rod and the bead's distance $r$ as coordinates,

$$L = \\tfrac12I\\dot\\varphi^2 + \\tfrac12m\\left(\\dot r^2 + r^2\\dot\\varphi^2\\right).$$

$\\varphi$ is cyclic, so $p_\\varphi = \\left(I + mr^2\\right)\\dot\\varphi$ is conserved: as the bead slides out, the rod slows down.

> **Watch out.** Include both the rod's $I$ and the bead's $mr^2$ in the conserved momentum.`,
    `转动惯量为 $I$ 的杆绕过一端的竖直轴在水平桌面上自由转动，杆上套着可无摩擦滑动的小珠。用杆的转角 $\\varphi$ 和小珠到轴的距离 $r$ 作坐标，

$$L = \\tfrac12I\\dot\\varphi^2 + \\tfrac12m\\left(\\dot r^2 + r^2\\dot\\varphi^2\\right)。$$

$\\varphi$ 是循环坐标，所以 $p_\\varphi = \\left(I + mr^2\\right)\\dot\\varphi$ 守恒：小珠向外滑时杆转慢了。

> **注意。** 守恒的动量要同时包括杆的 $I$ 和小珠的 $mr^2$。`,
  ),
  rodCases,
  ({ I, m, r1, r2, w1 }) => {
    const w2 = ((I + m * r1 * r1) * w1) / (I + m * r2 * r2);
    return {
      prompt: t(
        `A rod with moment of inertia $${I}\\ \\mathrm{kg{\\cdot}m^2}$ about a vertical axle through one end turns freely at $${w1}\\ \\mathrm{rad/s}$ on a smooth horizontal table. A bead of mass $${m}\\ \\mathrm{kg}$ on the rod starts $${r1}\\ \\mathrm{m}$ from the axle and slides outward without friction. Find the rod's angular speed when the bead is $${r2}\\ \\mathrm{m}$ from the axle.`,
        `绕过一端的竖直轴转动惯量为 $${I}\\ \\mathrm{kg{\\cdot}m^2}$ 的杆在光滑水平桌面上以 $${w1}\\ \\mathrm{rad/s}$ 自由转动。杆上质量为 $${m}\\ \\mathrm{kg}$ 的小珠开始时离轴 $${r1}\\ \\mathrm{m}$，无摩擦地向外滑。求小珠离轴 $${r2}\\ \\mathrm{m}$ 时杆的角速度。`,
      ),
      answer: w2,
      unit: "rad/s",
      mistakes: [
        miss(w1 * (r1 / r2) ** 2, "The rod's own I is part of the conserved momentum.", "杆自身的 I 也是守恒动量的一部分。"),
        miss(w1, "The bead moving outward slows the rod.", "小珠向外滑使杆变慢。"),
        miss((I * w1) / (I + m * r2 * r2), "The bead already had angular momentum mr₁²φ̇ at the start.", "小珠开始时已有角动量 mr₁²φ̇。"),
      ],
      reason: t(
        `$\\left(I + mr_1^2\\right)\\dot\\varphi_1 = \\left(I + mr_2^2\\right)\\dot\\varphi_2$, so $\\dot\\varphi_2 = \\dfrac{${sh(I + m * r1 * r1)} \\times ${w1}}{${sh(I + m * r2 * r2)}} = ${qv(w2, "rad/s")}$.`,
        `$\\left(I + mr_1^2\\right)\\dot\\varphi_1 = \\left(I + mr_2^2\\right)\\dot\\varphi_2$，所以 $\\dot\\varphi_2 = \\dfrac{${sh(I + m * r1 * r1)} \\times ${w1}}{${sh(I + m * r2 * r2)}} = ${qv(w2, "rad/s")}$。`,
      ),
      check: t(
        `$p_\\varphi$ is $${sh((I + m * r1 * r1) * w1)}$ before and $${sh((I + m * r2 * r2) * w2)}\\ \\mathrm{kg{\\cdot}m^2/s}$ after. ✓`,
        `$p_\\varphi$ 前后分别为 $${sh((I + m * r1 * r1) * w1)}$ 和 $${sh((I + m * r2 * r2) * w2)}\\ \\mathrm{kg{\\cdot}m^2/s}$。✓`,
      ),
    };
  },
);

/** cyclicCoordinatesAndConservedMomenta is the topic of coordinates missing from a Lagrangian and the momenta they conserve. */
export const cyclicCoordinatesAndConservedMomenta: TopicDef = {
  id: "cyclic-coordinates-and-conserved-momenta",
  title: t("Cyclic Coordinates and Conserved Momenta", "循环坐标与守恒动量"),
  summary: t(
    "Find the cyclic coordinates of a Lagrangian and the momenta ∂L/∂q̇ they conserve, and use a conserved angular momentum to find a new angular speed.",
    "找出拉格朗日量的循环坐标及其守恒的动量 ∂L/∂q̇，并用守恒的角动量求新的角速度。",
  ),
  strand: "mechanics",
  prerequisites: ["lagrangian-equations-of-motion", "angular-momentum-as-a-vector"],
  encompasses: [{ topic: "lagrangian-equations-of-motion", weight: 0.2 }],
  intro: t(
    `Some coordinates never appear in a Lagrangian, only their rates of change. Lagrange's equation then says something is conserved, at once and without solving anything.

This is how conservation of momentum and angular momentum appear in Lagrangian mechanics: as consequences of symmetry. If nothing changes when you slide or turn the system, a momentum stays fixed.

In this lesson we find cyclic coordinates and put their conserved momenta to work.`,
    `有些坐标从不出现在拉格朗日量中，出现的只是它们的变化率。这时拉格朗日方程立即说明某个量守恒，不必解任何方程。

动量和角动量守恒在拉格朗日力学中就是这样出现的：作为对称性的结果。如果平移或转动系统不改变任何东西，某个动量就保持不变。

这节课找出循环坐标，并运用它们守恒的动量。`,
  ),
  knowledgePoints: [cyclicKP, puckKP, rodKP],
};

// The effective potential

/** kUnit is the unit of the constant k of an attractive force F = −k rⁿ, in LaTeX. */
const kUnit = (n: number): string =>
  n === -2
    ? "\\mathrm{N{\\cdot}m^2}"
    : n === -1
      ? "\\mathrm{N{\\cdot}m}"
      : n === 0
        ? "\\mathrm{N}"
        : n === 1
          ? "\\mathrm{N/m}"
          : `\\mathrm{N{\\cdot}m^{${-n}}}`;

const ueffCases: readonly { m: number; k: number; L: number; r: number }[] = [
  { m: 1, k: 8, L: 4, r: 1.5 },
  { m: 2, k: 10, L: 5, r: 2 },
  { m: 0.5, k: 6, L: 2, r: 0.5 },
  { m: 1, k: 12, L: 3, r: 3 },
  { m: 3, k: 9, L: 6, r: 1 },
  { m: 0.2, k: 2, L: 0.4, r: 0.25 },
  { m: 4, k: 20, L: 8, r: 4 },
  { m: 1, k: 5, L: 2, r: 0.4 },
  { m: 2, k: 16, L: 4, r: 0.8 },
  { m: 0.5, k: 4, L: 1, r: 2.5 },
  { m: 1.5, k: 6, L: 3, r: 0.6 },
  { m: 1, k: 3, L: 1.5, r: 5 },
];

const ueffKP = quantityKP(
  "value-of-the-effective-potential",
  t("The value of the effective potential", "有效势的值"),
  t(
    `For a particle moving under a central force with potential $U(r)$, the angular momentum $L = mr^2\\dot\\varphi$ is conserved. Put $\\dot\\varphi = L/mr^2$ into the energy:

$$E = \\tfrac12m\\dot r^2 + \\frac{L^2}{2mr^2} + U(r) = \\tfrac12m\\dot r^2 + U_{\\text{eff}}(r).$$

The radial motion is then one-dimensional, in the **effective potential**

$$U_{\\text{eff}}(r) = \\frac{L^2}{2mr^2} + U(r), \\qquad U = -\\frac{k}{r} \\text{ for gravity.}$$

The first term, the **centrifugal barrier**, is positive and grows without limit as $r \\to 0$.

> **Watch out.** The barrier term is $L^2/2mr^2$: square $L$ and $r$, and keep the factor 2 in the denominator.`,
    `受有心力（势能 $U(r)$）作用的质点，其角动量 $L = mr^2\\dot\\varphi$ 守恒。把 $\\dot\\varphi = L/mr^2$ 代入能量：

$$E = \\tfrac12m\\dot r^2 + \\frac{L^2}{2mr^2} + U(r) = \\tfrac12m\\dot r^2 + U_{\\text{eff}}(r)。$$

于是径向运动是一维的，在**有效势**

$$U_{\\text{eff}}(r) = \\frac{L^2}{2mr^2} + U(r), \\qquad \\text{引力时 } U = -\\frac{k}{r}$$

中进行。第一项是**离心势垒**，为正，$r \\to 0$ 时无限增大。

> **注意。** 势垒项是 $L^2/2mr^2$：$L$ 和 $r$ 都要平方，分母中的因子 2 要保留。`,
  ),
  ueffCases,
  ({ m, k, L, r }) => {
    const barrier = (L * L) / (2 * m * r * r);
    const U = barrier - k / r;
    return {
      prompt: t(
        `A particle of mass $${m}\\ \\mathrm{kg}$ moves under an attractive force with potential energy $U = -k/r$, $k = ${k}\\ \\mathrm{N{\\cdot}m^2}$, and has angular momentum $${L}\\ \\mathrm{kg{\\cdot}m^2/s}$. Find its effective potential at $r = ${r}\\ \\mathrm{m}$.`,
        `质量为 $${m}\\ \\mathrm{kg}$ 的质点受吸引力，势能 $U = -k/r$，$k = ${k}\\ \\mathrm{N{\\cdot}m^2}$，角动量为 $${L}\\ \\mathrm{kg{\\cdot}m^2/s}$。求它在 $r = ${r}\\ \\mathrm{m}$ 处的有效势。`,
      ),
      answer: U,
      unit: "J",
      mistakes: [
        miss(-k / r, "Add the centrifugal barrier L²/2mr².", "要加上离心势垒 L²/2mr²。"),
        miss((L * L) / (m * r * r) - k / r, "The barrier is L²/2mr²: keep the 2.", "势垒是 L²/2mr²：要保留 2。"),
        miss((L * L) / (2 * m * r) - k / r, "The barrier goes as 1/r², not 1/r.", "势垒与 1/r² 成正比，不是 1/r。"),
      ],
      reason: t(
        `$\\dfrac{L^2}{2mr^2} = \\dfrac{${L}^2}{2 \\times ${m} \\times ${r}^2} = ${qv(barrier, "J")}$ and $-\\dfrac{k}{r} = ${qv(-k / r, "J")}$, so $U_{\\text{eff}} = ${qv(U, "J")}$.`,
        `$\\dfrac{L^2}{2mr^2} = \\dfrac{${L}^2}{2 \\times ${m} \\times ${r}^2} = ${qv(barrier, "J")}$，$-\\dfrac{k}{r} = ${qv(-k / r, "J")}$，所以 $U_{\\text{eff}} = ${qv(U, "J")}$。`,
      ),
      check: t(
        `The minimum of $U_{\\text{eff}}$ is $-\\dfrac{mk^2}{2L^2} = ${sh((-m * k * k) / (2 * L * L))}\\ \\mathrm{J}$, and $${sh(U)}$ is not below it. ✓`,
        `$U_{\\text{eff}}$ 的最小值是 $-\\dfrac{mk^2}{2L^2} = ${sh((-m * k * k) / (2 * L * L))}\\ \\mathrm{J}$，$${sh(U)}$ 不低于它。✓`,
      ),
    };
  },
);

/** ueffCurve is the effective potential 1/r² − 2/r of gravity, scaled so that its minimum is −1 at r = 1. */
const ueffCurve = (r: number): number => 1 / (r * r) - 2 / r;
const ueffFigure = fig(
  graph({ xMax: 5, xStep: 0.5, yMin: -1.5, yMax: 1.5, yStep: 0.5, xName: "r", yName: "U", xLabelEvery: 100, yLabelEvery: 100 }, [
    {
      kind: "line",
      points: Array.from({ length: 301 }, (_, i) => 0.42 + (4.58 * i) / 300).map((r) => [r, ueffCurve(r)] as [number, number]),
      accent: true,
    },
    {
      kind: "line",
      points: [
        [0.5, 0.5],
        [5, 0.5],
      ],
      dashed: true,
    },
    {
      kind: "line",
      points: [
        [0.5, -0.5],
        [5, -0.5],
      ],
      dashed: true,
    },
    { kind: "point", at: [1, -1] },
    { kind: "point", at: [2 - Math.SQRT2, -0.5] },
    { kind: "point", at: [2 + Math.SQRT2, -0.5] },
    { kind: "label", at: [5, 0.5], text: "E₃", dir: "n" },
    { kind: "label", at: [4.6, -0.5], text: "E₂", dir: "s" },
    { kind: "label", at: [1, -1], text: "E₁", dir: "s" },
  ]),
  "The effective potential of gravity plotted against r: it falls steeply from very large values near r = 0 to a minimum, labelled E₁, then rises toward zero. A dashed level E₂ below zero meets the curve at two points; a dashed level E₃ above zero meets it only once, on the inner side.",
  "引力的有效势随 r 变化的图像：在 r = 0 附近从很大的值陡降到最小值（标为 E₁），再升向零。零以下的虚线能级 E₂ 与曲线交于两点；零以上的虚线能级 E₃ 只在内侧与曲线交于一点。",
);

type Orbit = "circle" | "bound" | "free";
const orbitCategories: Record<Orbit, Category> = {
  circle: {
    name: t("A circle: r stays fixed", "圆：r 保持不变"),
    not: t("r is fixed only when E equals the minimum of the effective potential.", "只有 E 等于有效势的最小值时 r 才固定。"),
  },
  bound: {
    name: t("Bounded: r swings between two turning points", "束缚：r 在两个转折点之间往返"),
    not: t(
      "Bounded motion needs E between the minimum and zero, so that the level meets the curve twice.",
      "束缚运动要求 E 在最小值与零之间，使能级与曲线有两个交点。",
    ),
  },
  free: {
    name: t("Unbounded: the body comes in once and escapes", "非束缚：物体来一次就逃走"),
    not: t("Escape needs E ≥ 0, so that there is no outer turning point.", "逃逸要求 E ≥ 0，使外侧没有转折点。"),
  },
};

const orbitCases: readonly Case<Orbit>[] = [
  {
    q: t("In the graph, what kind of radial motion does a body with energy $E_1$ have?", "图中能量为 $E_1$ 的物体做什么样的径向运动？"),
    k: "circle",
    reason: t(
      "$E_1$ is the minimum of $U_{\\text{eff}}$: $\\tfrac12m\\dot r^2 = 0$ there, so $r$ cannot change. A **circular** orbit.",
      "$E_1$ 是 $U_{\\text{eff}}$ 的最小值：这里 $\\tfrac12m\\dot r^2 = 0$，$r$ 不能变。**圆**轨道。",
    ),
  },
  {
    q: t("In the graph, what kind of radial motion does a body with energy $E_2$ have?", "图中能量为 $E_2$ 的物体做什么样的径向运动？"),
    k: "bound",
    reason: t(
      "The level $E_2$ meets the curve at two marked points; the body moves only where $E_2 \\ge U_{\\text{eff}}$, between them. **Bounded**: an ellipse.",
      "能级 $E_2$ 与曲线交于两个标出的点；物体只能在 $E_2 \\ge U_{\\text{eff}}$ 处，即两点之间运动。**束缚**：椭圆。",
    ),
  },
  {
    q: t("In the graph, what kind of radial motion does a body with energy $E_3$ have?", "图中能量为 $E_3$ 的物体做什么样的径向运动？"),
    k: "free",
    reason: t(
      "$E_3 > 0$ meets the curve only on the inside; outward the body can go to infinity. **Unbounded**: a hyperbola.",
      "$E_3 > 0$ 只在内侧与曲线相交；向外物体可以到无穷远。**非束缚**：双曲线。",
    ),
  },
  {
    q: t(
      "A body moving under gravity has energy exactly zero. What kind of radial motion is it?",
      "在引力作用下运动的物体能量恰为零。它做什么样的径向运动？",
    ),
    k: "free",
    reason: t(
      "$U_{\\text{eff}} \\to 0$ from below as $r \\to \\infty$, so $E = 0$ is never reached on the outside: **unbounded**, a parabola, just escaping.",
      "$r \\to \\infty$ 时 $U_{\\text{eff}}$ 从下方趋于 0，所以外侧永远达不到 $E = 0$：**非束缚**，抛物线，恰好逃逸。",
    ),
  },
  {
    q: t(
      "A satellite in a circular orbit is given a small forward push, raising its energy slightly but leaving it negative. What kind of radial motion follows?",
      "圆轨道上的卫星受到向前的小推力，能量略为升高但仍为负。之后它做什么样的径向运动？",
    ),
    k: "bound",
    reason: t(
      "Its energy is now a little above the minimum and still negative: $r$ swings between two turning points. **Bounded**: an ellipse.",
      "它的能量略高于最小值且仍为负：$r$ 在两个转折点之间往返。**束缚**：椭圆。",
    ),
  },
  {
    q: t("A comet's total energy is positive. What kind of radial motion does it have?", "彗星的总能量为正。它做什么样的径向运动？"),
    k: "free",
    reason: t(
      "A positive energy line meets $U_{\\text{eff}}$ only once: **unbounded**.",
      "正能量线只与 $U_{\\text{eff}}$ 相交一次：**非束缚**。",
    ),
  },
  {
    q: t(
      "A planet's energy equals the lowest value of its effective potential. What kind of radial motion is it?",
      "行星的能量等于它的有效势的最低值。它做什么样的径向运动？",
    ),
    k: "circle",
    reason: t("At the minimum the radial kinetic energy must be zero: **circular**.", "在最小值处径向动能必为零：**圆**。"),
  },
  {
    q: t(
      "A body's energy is negative but above the minimum of its effective potential. What kind of radial motion is it?",
      "物体的能量为负，但高于它的有效势的最小值。它做什么样的径向运动？",
    ),
    k: "bound",
    reason: t(
      "The level crosses the curve twice: **bounded** between periapsis and apoapsis.",
      "能级与曲线相交两次：在近点和远点之间**束缚**。",
    ),
  },
  {
    q: t(
      "A body moving under gravity reaches a greatest distance from the centre and turns back. What kind of radial motion is it?",
      "在引力作用下运动的物体到达离中心最远处后返回。它做什么样的径向运动？",
    ),
    k: "bound",
    reason: t(
      "An outer turning point means $E < 0$ and, since it turns, $r$ changes: **bounded**.",
      "有外侧转折点说明 $E < 0$；它会折返，说明 $r$ 在变：**束缚**。",
    ),
  },
  {
    q: t(
      "A body under gravity keeps exactly the same distance from the centre. What kind of radial motion is it?",
      "在引力作用下运动的物体与中心的距离始终不变。它做什么样的径向运动？",
    ),
    k: "circle",
    reason: t("$\\dot r = 0$ always, so $E$ sits at the minimum: **circular**.", "总有 $\\dot r = 0$，所以 $E$ 在最小值处：**圆**。"),
  },
  {
    q: t(
      "A spacecraft comes in from far away, passes its closest point to a planet and heads off, never to return. What kind of radial motion is it?",
      "飞船从远处飞来，经过离行星最近的点后离去，不再返回。它做什么样的径向运动？",
    ),
    k: "free",
    reason: t("Only an inner turning point: $E \\ge 0$, **unbounded**.", "只有内侧转折点：$E \\ge 0$，**非束缚**。"),
  },
];

const orbitKP: KnowledgePointDef = {
  id: "reading-an-effective-potential",
  title: t("Reading an effective potential", "读有效势图"),
  explanation: t(
    `Since $\\tfrac12m\\dot r^2 = E - U_{\\text{eff}}(r) \\ge 0$, a body can be only where its energy line lies above the curve. Where the line meets the curve, $\\dot r = 0$: a **turning point**.

For gravity $U_{\\text{eff}}$ falls from $+\\infty$ to a minimum and rises toward $0$. So:

- $E$ at the minimum: $r$ fixed, a **circle**;
- the minimum $< E < 0$: two turning points, $r$ swings between periapsis and apoapsis, an **ellipse**;
- $E \\ge 0$: one inner turning point only, the body escapes, a **parabola** or **hyperbola**.

{{figure 0}}

> **Watch out.** A turning point is where $\\dot r = 0$, not where the body stops: it is still moving sideways at $L/mr$.`,
    `因为 $\\tfrac12m\\dot r^2 = E - U_{\\text{eff}}(r) \\ge 0$，物体只能在能量线高于曲线的地方。能量线与曲线相交处 $\\dot r = 0$：**转折点**。

引力的 $U_{\\text{eff}}$ 从 $+\\infty$ 降到最小值，再升向 $0$。所以：

- $E$ 在最小值处：$r$ 固定，**圆**；
- 最小值 $< E < 0$：两个转折点，$r$ 在近点与远点之间往返，**椭圆**；
- $E \\ge 0$：只有内侧一个转折点，物体逃逸，**抛物线**或**双曲线**。

{{figure 0}}

> **注意。** 转折点是 $\\dot r = 0$ 的地方，不是物体停下的地方：它仍以 $L/mr$ 横向运动。`,
  ),
  figures: [ueffFigure],
  generate: (rng): Problem => ({
    ...classify(rng, orbitCategories, orbitCases, t("Compare the energy line with the curve in the graph. ✓", "把能量线与图中曲线对照。✓")),
    figure: ueffFigure,
  }),
};

const turnCases: readonly { m: number; k: number; L: number; E: number; outer: boolean }[] = [
  { m: 1, k: 8, L: 4, E: -1, outer: false },
  { m: 2, k: 10, L: 5, E: -3, outer: true },
  { m: 0.5, k: 6, L: 2, E: -1.5, outer: false },
  { m: 1, k: 12, L: 3, E: -5, outer: true },
  { m: 3, k: 9, L: 6, E: -2, outer: false },
  { m: 0.2, k: 2, L: 0.4, E: -1, outer: true },
  { m: 4, k: 20, L: 8, E: -10, outer: false },
  { m: 1, k: 5, L: 2, E: -2.5, outer: true },
  { m: 2, k: 16, L: 4, E: -8, outer: false },
  { m: 0.5, k: 4, L: 1, E: -3, outer: true },
  { m: 1.5, k: 6, L: 3, E: -1.2, outer: false },
  { m: 1, k: 3, L: 1.5, E: -0.5, outer: true },
];

const turnKP = quantityKP(
  "turning-points-of-an-orbit",
  t("The turning points of an orbit", "轨道的转折点"),
  t(
    `The turning points are where $E = U_{\\text{eff}}(r)$. For gravity, $E = \\dfrac{L^2}{2mr^2} - \\dfrac{k}{r}$; multiply by $r^2$:

$$Er^2 + kr - \\frac{L^2}{2m} = 0, \\qquad r = \\frac{-k \\pm \\sqrt{k^2 + 2EL^2/m}}{2E}.$$

With $E < 0$ both roots are positive: the smaller is the periapsis $r_{\\min}$, the larger the apoapsis $r_{\\max}$. Their sum is $-k/E$, twice the semimajor axis.

> **Watch out.** $E$ is negative, so dividing by $2E$ flips signs: check that both roots come out positive and pick the one asked for.`,
    `转折点在 $E = U_{\\text{eff}}(r)$ 处。对引力，$E = \\dfrac{L^2}{2mr^2} - \\dfrac{k}{r}$；乘以 $r^2$：

$$Er^2 + kr - \\frac{L^2}{2m} = 0, \\qquad r = \\frac{-k \\pm \\sqrt{k^2 + 2EL^2/m}}{2E}。$$

$E < 0$ 时两根都为正：较小的是近点距离 $r_{\\min}$，较大的是远点距离 $r_{\\max}$。二者之和为 $-k/E$，即半长轴的两倍。

> **注意。** $E$ 为负，除以 $2E$ 会改变符号：检查两根都为正，再选题目要的那个。`,
  ),
  turnCases,
  ({ m, k, L, E, outer }) => {
    const D = Math.sqrt(k * k + (2 * E * L * L) / m);
    const rmin = (-k + D) / (2 * E);
    const rmax = (-k - D) / (2 * E);
    const r = outer ? rmax : rmin;
    const other = outer ? rmin : rmax;
    const which = outer ? t("greatest", "最大") : t("least", "最小");
    return {
      prompt: t(
        `A particle of mass $${m}\\ \\mathrm{kg}$ moves under an attractive force with $U = -k/r$, $k = ${k}\\ \\mathrm{N{\\cdot}m^2}$. Its angular momentum is $${L}\\ \\mathrm{kg{\\cdot}m^2/s}$ and its energy $${E}\\ \\mathrm{J}$. Find its ${which.en} distance from the centre.`,
        `质量为 $${m}\\ \\mathrm{kg}$ 的质点受吸引力，$U = -k/r$，$k = ${k}\\ \\mathrm{N{\\cdot}m^2}$。它的角动量为 $${L}\\ \\mathrm{kg{\\cdot}m^2/s}$，能量为 $${E}\\ \\mathrm{J}$。求它离中心的${which["zh-CN"]}距离。`,
      ),
      answer: r,
      unit: "m",
      mistakes: [
        miss(
          other,
          `That is the ${outer ? "least" : "greatest"} distance; the ${which.en} is the other root.`,
          `这是${outer ? "最小" : "最大"}距离；${which["zh-CN"]}距离是另一个根。`,
        ),
        miss(
          (L * L) / (m * k),
          "That is the radius of the circular orbit with this L, not a turning point.",
          "这是具有该 L 的圆轨道半径，不是转折点。",
        ),
      ],
      reason: t(
        `Solve $${E}r^2 + ${k}r - ${sh((L * L) / (2 * m))} = 0$: $\\sqrt{k^2 + 2EL^2/m} = ${sh(D)}$, so $r = \\dfrac{-${k} \\pm ${sh(D)}}{${sh(2 * E)}}$, giving $r_{\\min} = ${qv(rmin, "m")}$ and $r_{\\max} = ${qv(rmax, "m")}$. The ${which.en} is $${qv(r, "m")}$.`,
        `解 $${E}r^2 + ${k}r - ${sh((L * L) / (2 * m))} = 0$：$\\sqrt{k^2 + 2EL^2/m} = ${sh(D)}$，所以 $r = \\dfrac{-${k} \\pm ${sh(D)}}{${sh(2 * E)}}$，得 $r_{\\min} = ${qv(rmin, "m")}$，$r_{\\max} = ${qv(rmax, "m")}$。${which["zh-CN"]}距离为 $${qv(r, "m")}$。`,
      ),
      check: t(
        `$U_{\\text{eff}}(${sh(r)}) = ${sh((L * L) / (2 * m * r * r) - k / r)}\\ \\mathrm{J} = E$, and $r_{\\min} + r_{\\max} = ${sh(rmin + rmax)} = -k/E$. ✓`,
        `$U_{\\text{eff}}(${sh(r)}) = ${sh((L * L) / (2 * m * r * r) - k / r)}\\ \\mathrm{J} = E$，且 $r_{\\min} + r_{\\max} = ${sh(rmin + rmax)} = -k/E$。✓`,
      ),
    };
  },
);

/** effectivePotential is the topic of the radial motion under a central force in the effective potential L²/2mr² + U(r). */
export const effectivePotential: TopicDef = {
  id: "effective-potential",
  title: t("The Effective Potential", "有效势"),
  summary: t(
    "Write the effective potential L²/2mr² + U(r) of a central force, read circular, bounded and unbounded motion from its graph, and find the turning points of an orbit.",
    "写出有心力的有效势 L²/2mr² + U(r)，由它的图像读出圆、束缚和非束缚运动，并求轨道的转折点。",
  ),
  strand: "mechanics",
  prerequisites: ["cyclic-coordinates-and-conserved-momenta", "gravitation-with-calculus"],
  encompasses: [],
  intro: t(
    `A planet moves in two dimensions, but its angular momentum is conserved. That one fact lets us remove the angle and treat the distance from the Sun as a particle moving in one dimension.

The price is an extra term in the potential energy, the centrifugal barrier. The sum, the effective potential, shows at a glance which orbits are circles, which are ellipses and which escape.

In this lesson we build the effective potential and read orbits from it.`,
    `行星在二维平面内运动，但它的角动量守恒。仅凭这一点，就能消去角度，把到太阳的距离看作一维运动的质点。

代价是势能中多了一项，即离心势垒。二者之和，有效势，让我们一眼看出哪些轨道是圆、哪些是椭圆、哪些会逃逸。

这节课构造有效势并由它读出轨道。`,
  ),
  knowledgePoints: [ueffKP, orbitKP, turnKP],
};

// Circular orbits and their stability

const radiusCases: readonly { n: number; m: number; k: number; L: number }[] = [
  { n: -2, m: 1, k: 8, L: 4 },
  { n: -2, m: 2, k: 10, L: 5 },
  { n: 1, m: 0.5, k: 8, L: 2 },
  { n: -2, m: 0.5, k: 6, L: 2 },
  { n: -1, m: 1, k: 4, L: 6 },
  { n: -2, m: 3, k: 9, L: 6 },
  { n: 1, m: 2, k: 50, L: 10 },
  { n: 0, m: 1, k: 2, L: 4 },
  { n: -2, m: 4, k: 20, L: 8 },
  { n: -1, m: 0.5, k: 2, L: 3 },
  { n: 1, m: 1, k: 16, L: 1 },
  { n: -2, m: 0.2, k: 2, L: 0.4 },
];

const forceName = (n: number): Text =>
  n === -2
    ? t("an inverse-square force $F = -k/r^2$", "平方反比力 $F = -k/r^2$")
    : n === 1
      ? t("a spring force $F = -kr$ toward the centre", "指向中心的弹簧力 $F = -kr$")
      : n === 0
        ? t("a constant force $F = -k$ toward the centre", "指向中心的恒力 $F = -k$")
        : n === -1
          ? t("a force $F = -k/r$ toward the centre", "指向中心的力 $F = -k/r$")
          : t(`a force $F = -kr^{${n}}$ toward the centre`, `指向中心的力 $F = -kr^{${n}}$`);

const radiusKP = quantityKP(
  "radius-of-a-circular-orbit",
  t("The radius of a circular orbit", "圆轨道的半径"),
  t(
    `A circular orbit sits where $U_{\\text{eff}}$ has a stationary point, $dU_{\\text{eff}}/dr = 0$. That says the force supplies exactly the centripetal pull:

$$\\frac{L^2}{mr^3} = |F(r)|.$$

For an attractive force $|F| = kr^n$ this gives $r_0^{\\,n+3} = \\dfrac{L^2}{mk}$; for gravity, $n = -2$,

$$r_0 = \\frac{L^2}{mk}.$$

> **Watch out.** The power of $r_0$ is $n + 3$: $r_0 = L^2/mk$ only for the inverse square; for a spring, $r_0^4 = L^2/mk$.`,
    `圆轨道在 $U_{\\text{eff}}$ 的驻点处，$dU_{\\text{eff}}/dr = 0$。这说明力恰好提供向心力：

$$\\frac{L^2}{mr^3} = |F(r)|。$$

对吸引力 $|F| = kr^n$，得 $r_0^{\\,n+3} = \\dfrac{L^2}{mk}$；对引力，$n = -2$，

$$r_0 = \\frac{L^2}{mk}。$$

> **注意。** $r_0$ 的幂次是 $n + 3$：只有平方反比时 $r_0 = L^2/mk$；弹簧力时 $r_0^4 = L^2/mk$。`,
  ),
  radiusCases,
  ({ n, m, k, L }) => {
    const ratio = (L * L) / (m * k);
    const r0 = ratio ** (1 / (n + 3));
    return {
      prompt: t(
        `A particle of mass $${m}\\ \\mathrm{kg}$ moves under ${forceName(n).en} with $k = ${k}\\ ${kUnit(n)}$, and has angular momentum $${L}\\ \\mathrm{kg{\\cdot}m^2/s}$. Find the radius of its circular orbit.`,
        `质量为 $${m}\\ \\mathrm{kg}$ 的质点受${forceName(n)["zh-CN"]}作用，$k = ${k}\\ ${kUnit(n)}$，角动量为 $${L}\\ \\mathrm{kg{\\cdot}m^2/s}$。求它的圆轨道半径。`,
      ),
      answer: r0,
      unit: "m",
      mistakes: [
        ...(n !== -2
          ? [
              miss(
                ratio,
                "r₀ = L²/mk holds only for the inverse square; here the power is n + 3.",
                "r₀ = L²/mk 只适用于平方反比；这里幂次是 n + 3。",
              ),
            ]
          : []),
        miss(
          Math.sqrt(ratio) === r0 ? ratio ** (1 / 3) : Math.sqrt(ratio),
          "Balance L²/mr³ against the force and solve for r.",
          "让 L²/mr³ 与力平衡再解出 r。",
        ),
      ],
      reason: t(
        `$\\dfrac{L^2}{mr_0^3} = kr_0^{${n}}$ gives $r_0^{${n + 3}} = \\dfrac{L^2}{mk} = \\dfrac{${L}^2}{${m} \\times ${k}} = ${sh(ratio)}$, so $r_0 = ${qv(r0, "m")}$.`,
        `$\\dfrac{L^2}{mr_0^3} = kr_0^{${n}}$ 得 $r_0^{${n + 3}} = \\dfrac{L^2}{mk} = \\dfrac{${L}^2}{${m} \\times ${k}} = ${sh(ratio)}$，所以 $r_0 = ${qv(r0, "m")}$。`,
      ),
      check: t(
        `At $r_0$ the centripetal need $L^2/mr_0^3 = ${sh((L * L) / (m * r0 ** 3))}\\ \\mathrm{N}$ equals the force $kr_0^{${n}} = ${sh(k * r0 ** n)}\\ \\mathrm{N}$. ✓`,
        `在 $r_0$ 处所需向心力 $L^2/mr_0^3 = ${sh((L * L) / (m * r0 ** 3))}\\ \\mathrm{N}$ 等于力 $kr_0^{${n}} = ${sh(k * r0 ** n)}\\ \\mathrm{N}$。✓`,
      ),
    };
  },
);

type Stability = "stable" | "unstable";
const stabilityCategories: Record<Stability, Category> = {
  stable: {
    name: t("Stable", "稳定"),
    not: t(
      "Stable needs a minimum of the effective potential, which an attractive rⁿ force gives only for n > −3.",
      "稳定要求有效势有极小值；吸引力 rⁿ 只在 n > −3 时才有。",
    ),
  },
  unstable: {
    name: t("Unstable", "不稳定"),
    not: t(
      "Unstable means a maximum of the effective potential, or none at all: n ≤ −3 for an rⁿ force.",
      "不稳定意味着有效势取极大值或根本没有极值：对 rⁿ 力就是 n ≤ −3。",
    ),
  },
};

const stabilityCases: readonly Case<Stability>[] = [
  {
    q: t("Is a circular orbit under an inverse-square force, such as gravity, stable?", "平方反比力（如引力）作用下的圆轨道稳定吗？"),
    k: "stable",
    reason: t("$n = -2 > -3$: $U_{\\text{eff}}$ has a minimum. **Stable**.", "$n = -2 > -3$：$U_{\\text{eff}}$ 有极小值。**稳定**。"),
  },
  {
    q: t("Is a circular orbit under a spring force $F = -kr$ stable?", "弹簧力 $F = -kr$ 作用下的圆轨道稳定吗？"),
    k: "stable",
    reason: t(
      "$n = 1 > -3$. **Stable**: a nudged orbit becomes an ellipse centred on the origin.",
      "$n = 1 > -3$。**稳定**：受扰的轨道变成以原点为中心的椭圆。",
    ),
  },
  {
    q: t("Is a circular orbit under an inverse-cube force $F = -k/r^3$ stable?", "立方反比力 $F = -k/r^3$ 作用下的圆轨道稳定吗？"),
    k: "unstable",
    reason: t(
      "$U_{\\text{eff}} = (L^2/2m - k/2)/r^2$ has no minimum at all: the slightest change sends the particle spiralling in or out. **Unstable**.",
      "$U_{\\text{eff}} = (L^2/2m - k/2)/r^2$ 根本没有极小值：最轻微的变化都使质点螺旋向内或向外。**不稳定**。",
    ),
  },
  {
    q: t("Is a circular orbit under a force $F = -k/r^4$ stable?", "力 $F = -k/r^4$ 作用下的圆轨道稳定吗？"),
    k: "unstable",
    reason: t(
      "$n = -4 < -3$: the potential $-k/3r^3$ beats the barrier near the centre, so $U_{\\text{eff}}$ has a maximum. **Unstable**.",
      "$n = -4 < -3$：势能 $-k/3r^3$ 在中心附近压过势垒，$U_{\\text{eff}}$ 取极大值。**不稳定**。",
    ),
  },
  {
    q: t("Is a circular orbit under a constant attractive force $F = -k$ stable?", "恒定吸引力 $F = -k$ 作用下的圆轨道稳定吗？"),
    k: "stable",
    reason: t("$n = 0 > -3$. **Stable**.", "$n = 0 > -3$。**稳定**。"),
  },
  {
    q: t("Is a circular orbit under a force $F = -k/r$ stable?", "力 $F = -k/r$ 作用下的圆轨道稳定吗？"),
    k: "stable",
    reason: t("$n = -1 > -3$. **Stable**.", "$n = -1 > -3$。**稳定**。"),
  },
  {
    q: t("Is a circular orbit under a force $F = -k/r^{2.5}$ stable?", "力 $F = -k/r^{2.5}$ 作用下的圆轨道稳定吗？"),
    k: "stable",
    reason: t("$n = -2.5 > -3$, just. **Stable**.", "$n = -2.5 > -3$，刚好满足。**稳定**。"),
  },
  {
    q: t("Is a circular orbit under a force $F = -k/r^{3.5}$ stable?", "力 $F = -k/r^{3.5}$ 作用下的圆轨道稳定吗？"),
    k: "unstable",
    reason: t("$n = -3.5 < -3$. **Unstable**.", "$n = -3.5 < -3$。**不稳定**。"),
  },
  {
    q: t("Is a circular orbit under a force $F = -kr^3$ stable?", "力 $F = -kr^3$ 作用下的圆轨道稳定吗？"),
    k: "stable",
    reason: t("$n = 3 > -3$. **Stable**.", "$n = 3 > -3$。**稳定**。"),
  },
  {
    q: t("A circular orbit sits at a maximum of the effective potential. Is it stable?", "圆轨道位于有效势的极大值处。它稳定吗？"),
    k: "unstable",
    reason: t(
      "A nudge sends the particle down the slope away from the maximum. **Unstable**.",
      "一推，质点就顺着坡离开极大值。**不稳定**。",
    ),
  },
  {
    q: t("A circular orbit sits at a minimum of the effective potential. Is it stable?", "圆轨道位于有效势的极小值处。它稳定吗？"),
    k: "stable",
    reason: t("A nudge only makes $r$ oscillate about the minimum. **Stable**.", "一推只使 $r$ 在极小值附近振动。**稳定**。"),
  },
  {
    q: t(
      "Near a black hole, general relativity adds an attractive term that falls as $1/r^4$, and it dominates inside $r = 6GM/c^2$. Is a circular orbit inside that radius stable?",
      "在黑洞附近，广义相对论增加一个按 $1/r^4$ 减小的吸引项，它在 $r = 6GM/c^2$ 以内占主导。这个半径以内的圆轨道稳定吗？",
    ),
    k: "unstable",
    reason: t(
      "Where the $1/r^4$ term wins, the force falls off faster than $1/r^3$: **unstable**. That is why matter plunges in from the innermost stable orbit.",
      "在 $1/r^4$ 项占优处，力比 $1/r^3$ 减小得还快：**不稳定**。这就是物质从最内稳定轨道向内坠落的原因。",
    ),
  },
];

const stabilityKP: KnowledgePointDef = {
  id: "stability-of-a-circular-orbit",
  title: t("Whether a circular orbit is stable", "圆轨道是否稳定"),
  explanation: t(
    `A circular orbit is **stable** if it sits at a minimum of $U_{\\text{eff}}$, so that a small nudge makes $r$ oscillate about $r_0$; it is **unstable** at a maximum, where a nudge grows.

For an attractive force $F = -kr^n$, $U_{\\text{eff}}''(r_0) > 0$ works out to

$$n > -3.$$

So gravity ($n = -2$), springs ($n = 1$) and constant forces give stable circles, while forces falling as fast as $1/r^3$ or faster cannot hold a particle in a circle against small disturbances.

> **Watch out.** The border is $n = -3$, and it belongs to the unstable side: an inverse-cube force has no minimum at all.`,
    `圆轨道若位于 $U_{\\text{eff}}$ 的极小值处，小扰动只使 $r$ 在 $r_0$ 附近振动，它就是**稳定**的；位于极大值处则扰动会增大，它是**不稳定**的。

对吸引力 $F = -kr^n$，$U_{\\text{eff}}''(r_0) > 0$ 化为

$$n > -3。$$

所以引力（$n = -2$）、弹簧力（$n = 1$）和恒力给出稳定的圆，而像 $1/r^3$ 一样快或更快减小的力无法在小扰动下把质点保持在圆上。

> **注意。** 分界是 $n = -3$，它属于不稳定的一边：立方反比力根本没有极小值。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      stabilityCategories,
      stabilityCases,
      t("Compare n with −3, or ask whether U_eff has a minimum there. ✓", "比较 n 与 −3，或问 U_eff 在那里是否有极小值。✓"),
    ),
};

const apsisCases: readonly { n: number }[] = [
  { n: 1 },
  { n: -2 },
  { n: 0 },
  { n: -1 },
  { n: -2.5 },
  { n: 2 },
  { n: 3 },
  { n: -1.5 },
  { n: 0.5 },
  { n: -0.5 },
  { n: 4 },
  { n: -2.75 },
];

const apsisKP = quantityKP(
  "apsidal-angle-of-a-nearly-circular-orbit",
  t("The apsidal angle of a nearly circular orbit", "近圆轨道的拱点角"),
  t(
    `Nudge a stable circular orbit and $r$ oscillates about $r_0$ with angular frequency $\\omega_r$, while the particle goes round at $\\omega_\\varphi = L/mr_0^2$. For an attractive force $F = -kr^n$,

$$\\omega_r = \\sqrt{n + 3}\\;\\omega_\\varphi.$$

From one closest approach to the next farthest, half a radial oscillation, the particle turns through the **apsidal angle**

$$\\psi = \\frac{\\pi}{\\sqrt{n + 3}} = \\frac{180^\\circ}{\\sqrt{n + 3}}.$$

For gravity $\\psi = 180^\\circ$, so the orbit closes on itself; for a spring $\\psi = 90^\\circ$, an ellipse centred on the origin. Any other value makes the orbit's axis precess.

> **Watch out.** The apsidal angle is from periapsis to apoapsis, half a radial period, so it is $180^\\circ/\\sqrt{n+3}$, not $360^\\circ/\\sqrt{n+3}$.`,
    `稍微扰动一个稳定的圆轨道，$r$ 以角频率 $\\omega_r$ 在 $r_0$ 附近振动，而质点以 $\\omega_\\varphi = L/mr_0^2$ 绕行。对吸引力 $F = -kr^n$，

$$\\omega_r = \\sqrt{n + 3}\\;\\omega_\\varphi。$$

从一次最近到下一次最远，即半个径向振动，质点转过的角是**拱点角**

$$\\psi = \\frac{\\pi}{\\sqrt{n + 3}} = \\frac{180^\\circ}{\\sqrt{n + 3}}。$$

引力时 $\\psi = 180^\\circ$，轨道自行闭合；弹簧力时 $\\psi = 90^\\circ$，是以原点为中心的椭圆。其他值都使轨道的轴进动。

> **注意。** 拱点角是从近点到远点，即半个径向周期，所以是 $180^\\circ/\\sqrt{n+3}$，不是 $360^\\circ/\\sqrt{n+3}$。`,
  ),
  apsisCases,
  ({ n }) => {
    const psi = 180 / Math.sqrt(n + 3);
    return {
      prompt: t(
        `A particle moves in a nearly circular orbit under ${forceName(n).en}. Through what angle does it turn going from its closest approach to the centre to its farthest point?`,
        `质点在${forceName(n)["zh-CN"]}作用下沿近圆轨道运动。从离中心最近处到最远处，它转过多大角度？`,
      ),
      answer: psi,
      unit: "°",
      mistakes: [
        miss(
          2 * psi,
          "From closest to farthest is half a radial oscillation: 180°/√(n + 3).",
          "从最近到最远是半个径向振动：180°/√(n + 3)。",
        ),
        miss(
          180 * Math.sqrt(n + 3),
          "The radial frequency is √(n + 3) times the orbital, so the angle is divided by it.",
          "径向频率是绕行频率的 √(n + 3) 倍，所以角要除以它。",
        ),
      ],
      reason: t(
        `$n = ${n}$, so $\\psi = \\dfrac{180^\\circ}{\\sqrt{${n} + 3}} = \\dfrac{180^\\circ}{${sh(Math.sqrt(n + 3))}} = ${qv(psi, "°")}$.`,
        `$n = ${n}$，所以 $\\psi = \\dfrac{180^\\circ}{\\sqrt{${n} + 3}} = \\dfrac{180^\\circ}{${sh(Math.sqrt(n + 3))}} = ${qv(psi, "°")}$。`,
      ),
      check: t(
        `The two known cases fit: $n = -2$ gives $180^\\circ$ and $n = 1$ gives $90^\\circ$; $n = ${n}$ lies ${n > -2 ? (n > 1 ? "beyond the spring, below 90°" : n === 1 ? "at the spring" : "between them") : n === -2 ? "at gravity" : "beyond gravity, above 180°"}. ✓`,
        `两个已知情形相符：$n = -2$ 得 $180^\\circ$，$n = 1$ 得 $90^\\circ$；$n = ${n}$ ${n > -2 ? (n > 1 ? "在弹簧力之外，小于 90°" : n === 1 ? "就是弹簧力" : "在二者之间") : n === -2 ? "就是引力" : "在引力之外，大于 180°"}。✓`,
      ),
    };
  },
);

/** stabilityOfCircularOrbits is the topic of circular orbits under central forces: their radius, stability and the apsidal angle. */
export const stabilityOfCircularOrbits: TopicDef = {
  id: "stability-of-circular-orbits",
  title: t("Circular Orbits and Their Stability", "圆轨道及其稳定性"),
  summary: t(
    "Find the radius of a circular orbit from the effective potential, tell whether it is stable for a force rⁿ (n > −3), and find the apsidal angle 180°/√(n + 3) of a nearly circular orbit.",
    "由有效势求圆轨道的半径，判断 rⁿ 力下它是否稳定（n > −3），并求近圆轨道的拱点角 180°/√(n + 3)。",
  ),
  strand: "mechanics",
  prerequisites: ["effective-potential"],
  encompasses: [{ topic: "effective-potential", weight: 0.2 }],
  intro: t(
    `The Moon and the planets move in nearly circular orbits that stay nearly circular for billions of years. That is not automatic: under some force laws, the slightest disturbance would send a planet spiralling into its star.

The effective potential decides. A minimum means a stable circle; the shape of the well near the minimum decides how a disturbed orbit swings in and out, and whether it closes.

In this lesson we find circular orbits, test their stability and find how much a nearly circular orbit precesses.`,
    `月球和行星沿近似圆的轨道运动，几十亿年来一直近似为圆。这不是理所当然的：在某些力的规律下，最轻微的扰动就会使行星螺旋坠入恒星。

有效势决定了这一切。极小值意味着稳定的圆；极小值附近势阱的形状决定受扰轨道如何内外摆动、是否闭合。

这节课求圆轨道，检验它们的稳定性，并求近圆轨道进动多少。`,
  ),
  knowledgePoints: [radiusKP, stabilityKP, apsisKP],
};

// Kepler orbits

/** orbitSvg draws an elliptical orbit of eccentricity e with the occupied focus F, the empty focus, periapsis P, apoapsis A and the distances rₚ and rₐ. */
const orbitSvg = (e: number): string => {
  const r2 = (x: number) => Math.round(x * 100) / 100;
  const a = 130;
  const b = a * Math.sqrt(1 - e * e);
  const c = a * e;
  const cx = 170;
  const cy = b + 24;
  const h = 2 * b + 82;
  const F = cx + c;
  const P = cx + a;
  const A = cx - a;
  const y = cy + b + 18;
  const text = (x: number, yy: number, s: string, anchor = "middle") =>
    `<text x="${r2(x)}" y="${r2(yy)}" stroke="none" fill="currentColor" text-anchor="${anchor}">${s}</text>`;
  const tick = (x: number) => `<line x1="${r2(x)}" y1="${r2(y - 4)}" x2="${r2(x)}" y2="${r2(y + 4)}"/>`;
  let body = `<ellipse cx="${cx}" cy="${r2(cy)}" rx="${a}" ry="${r2(b)}" class="accent"/>`;
  body += `<line x1="${A}" y1="${r2(cy)}" x2="${P}" y2="${r2(cy)}" stroke-width="1" stroke-dasharray="4 3"/>`;
  body += `<circle cx="${r2(F)}" cy="${r2(cy)}" r="6" fill="currentColor" stroke="none"/>`;
  if (c > 10) body += `<circle cx="${r2(cx - c)}" cy="${r2(cy)}" r="3" fill="none"/>`;
  body += `<circle cx="${P}" cy="${r2(cy)}" r="3.5" fill="currentColor" stroke="none"/><circle cx="${A}" cy="${r2(cy)}" r="3.5" fill="currentColor" stroke="none"/>`;
  body += text(P + 8, cy + 4.5, "P", "start") + text(A - 8, cy + 4.5, "A", "end") + text(F, cy - 11, "F");
  body += `<g stroke-width="1"><line x1="${A}" y1="${r2(y)}" x2="${P}" y2="${r2(y)}"/>${tick(A)}${tick(F)}${tick(P)}</g>`;
  body += text((F + P) / 2, y + 17, "rₚ") + text((A + F) / 2, y + 17, "rₐ");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 ${r2(h)}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" font-size="13" text-anchor="middle">${body}</svg>`;
};

const orbitFig = (e: number): Figure =>
  fig(
    orbitSvg(e),
    `An elliptical orbit of eccentricity ${sh(e, 2)} with the central body at the focus F, the empty focus on the other side of the centre, the periapsis P at the near end of the major axis and the apoapsis A at the far end; dimension lines mark rₚ from F to P and rₐ from A to F.`,
    `偏心率为 ${sh(e, 2)} 的椭圆轨道，中心天体在焦点 F，另一个空焦点在中心另一侧，近点 P 在长轴近端，远点 A 在长轴远端；尺寸线标出 F 到 P 的 rₚ 和 A 到 F 的 rₐ。`,
  );

const eccCases: readonly { name: Text; rp: number; ra: number; u: string }[] = [
  { name: t("Earth's orbit round the Sun", "地球绕太阳的轨道"), rp: 147.1, ra: 152.1, u: "Gm" },
  { name: t("Mars's orbit round the Sun", "火星绕太阳的轨道"), rp: 206.6, ra: 249.2, u: "Gm" },
  { name: t("Halley's comet's orbit round the Sun", "哈雷彗星绕太阳的轨道"), rp: 87.7, ra: 5250, u: "Gm" },
  { name: t("Mercury's orbit round the Sun", "水星绕太阳的轨道"), rp: 46.0, ra: 69.8, u: "Gm" },
  { name: t("The Moon's orbit round the Earth", "月球绕地球的轨道"), rp: 363.3, ra: 405.5, u: "Mm" },
  { name: t("A Molniya satellite's orbit round the Earth", "闪电轨道卫星绕地球的轨道"), rp: 6900, ra: 46000, u: "km" },
  { name: t("A geostationary transfer orbit", "地球同步转移轨道"), rp: 6578, ra: 42164, u: "km" },
  { name: t("Pluto's orbit round the Sun", "冥王星绕太阳的轨道"), rp: 4437, ra: 7376, u: "Gm" },
  { name: t("Comet Encke's orbit round the Sun", "恩克彗星绕太阳的轨道"), rp: 49.4, ra: 613, u: "Gm" },
  { name: t("Jupiter's orbit round the Sun", "木星绕太阳的轨道"), rp: 740.6, ra: 816.4, u: "Gm" },
  { name: t("A spy satellite's orbit round the Earth", "侦察卫星绕地球的轨道"), rp: 6630, ra: 7400, u: "km" },
  { name: t("The asteroid Icarus's orbit round the Sun", "伊卡洛斯小行星绕太阳的轨道"), rp: 27.9, ra: 294, u: "Gm" },
];

const eccBase = quantityKP(
  "eccentricity-of-an-orbit",
  t("The eccentricity of an orbit", "轨道的偏心率"),
  t(
    `Solving the radial equation for gravity gives a conic with the attracting body at one focus:

$$r = \\frac{r_0}{1 + e\\cos\\varphi}, \\qquad r_0 = \\frac{L^2}{mk}.$$

For $0 \\le e < 1$ it is an ellipse. Its closest point, the **periapsis**, is at $r_p = a(1 - e)$ and its farthest, the **apoapsis**, at $r_a = a(1 + e)$, where $a = \\tfrac12(r_p + r_a)$ is the semimajor axis. So

$$e = \\frac{r_a - r_p}{r_a + r_p}.$$

{{figure 0}}

> **Watch out.** Measure both distances from the focus, the centre of the attracting body, not from the centre of the ellipse or the surface of a planet.`,
    `求解引力的径向方程，得到一条以吸引天体为一个焦点的圆锥曲线：

$$r = \\frac{r_0}{1 + e\\cos\\varphi}, \\qquad r_0 = \\frac{L^2}{mk}。$$

$0 \\le e < 1$ 时是椭圆。最近点即**近点**在 $r_p = a(1 - e)$，最远点即**远点**在 $r_a = a(1 + e)$，其中 $a = \\tfrac12(r_p + r_a)$ 是半长轴。所以

$$e = \\frac{r_a - r_p}{r_a + r_p}。$$

{{figure 0}}

> **注意。** 两个距离都要从焦点，即吸引天体的中心量起，不是从椭圆中心或行星表面量起。`,
  ),
  eccCases,
  ({ name, rp, ra, u }) => {
    const e = (ra - rp) / (ra + rp);
    const a = (ra + rp) / 2;
    return {
      prompt: t(
        `${name.en} comes as close as $${rp}\\ \\mathrm{${u}}$ to the centre of the body it orbits and goes as far as $${ra}\\ \\mathrm{${u}}$. Find its eccentricity.`,
        `${name["zh-CN"]}离所绕天体中心最近为 $${rp}\\ \\mathrm{${u}}$，最远为 $${ra}\\ \\mathrm{${u}}$。求它的偏心率。`,
      ),
      answer: e,
      unit: "",
      mistakes: [
        miss((ra - rp) / ra, "Divide by rₐ + rₚ = 2a.", "要除以 rₐ + rₚ = 2a。"),
        miss(
          rp / ra,
          "The eccentricity is (rₐ − rₚ)/(rₐ + rₚ), not a ratio of the distances.",
          "偏心率是 (rₐ − rₚ)/(rₐ + rₚ)，不是两距离之比。",
        ),
        miss((ra - rp) / (2 * (ra + rp)), "e = (rₐ − rₚ)/(rₐ + rₚ); there is no extra 2.", "e = (rₐ − rₚ)/(rₐ + rₚ)，没有多余的 2。"),
      ],
      reason: t(
        `$e = \\dfrac{r_a - r_p}{r_a + r_p} = \\dfrac{${ra} - ${rp}}{${ra} + ${rp}} = ${sh(e)}$.`,
        `$e = \\dfrac{r_a - r_p}{r_a + r_p} = \\dfrac{${ra} - ${rp}}{${ra} + ${rp}} = ${sh(e)}$。`,
      ),
      check: t(
        `$a = ${sh(a)}\\ \\mathrm{${u}}$, and $a(1 - e) = ${sh(a * (1 - e))}$, $a(1 + e) = ${sh(a * (1 + e))}$, the two distances given. ✓`,
        `$a = ${sh(a)}\\ \\mathrm{${u}}$，$a(1 - e) = ${sh(a * (1 - e))}$，$a(1 + e) = ${sh(a * (1 + e))}$，正是所给的两个距离。✓`,
      ),
      figure: orbitFig(e),
    };
  },
);

/** eccKP shows an orbit of eccentricity 0.5 in its explanation. */
const eccKP: KnowledgePointDef = { ...eccBase, figures: [orbitFig(0.5)] };

const GM_E = 3.986e14;
const gmE = t(
  "Take $GM = 3.986 \\times 10^{14}\\ \\mathrm{m^3/s^2}$ for the Earth.",
  "取地球的 $GM = 3.986 \\times 10^{14}\\ \\mathrm{m^3/s^2}$。",
);

const smaCases: readonly { r: number; v: number }[] = [
  { r: 7000, v: 8 },
  { r: 6800, v: 7.2 },
  { r: 6700, v: 9.5 },
  { r: 8000, v: 6.5 },
  { r: 7500, v: 8.5 },
  { r: 10000, v: 5.5 },
  { r: 6600, v: 10.2 },
  { r: 12000, v: 6.8 },
  { r: 20000, v: 4.0 },
  { r: 9000, v: 7.8 },
  { r: 42164, v: 3.5 },
  { r: 15000, v: 6.2 },
];

const smaKP = quantityKP(
  "semimajor-axis-from-a-speed",
  t("The semimajor axis from a speed", "由速度求半长轴"),
  t(
    `The energy of a Kepler orbit depends only on its semimajor axis:

$$E = \\tfrac12mv^2 - \\frac{GMm}{r} = -\\frac{GMm}{2a}.$$

Dividing by $m$ gives the **vis-viva equation**

$$v^2 = GM\\left(\\frac{2}{r} - \\frac{1}{a}\\right), \\qquad \\frac{1}{a} = \\frac{2}{r} - \\frac{v^2}{GM}.$$

So the speed at any one point fixes the size of the orbit, whatever the direction of motion. A speed above the circular speed $\\sqrt{GM/r}$ gives $a > r$; below it, $a < r$.

> **Watch out.** Use $r$ from the centre of the planet in metres, and $v$ in m/s, so that the units match $GM$.`,
    `开普勒轨道的能量只取决于半长轴：

$$E = \\tfrac12mv^2 - \\frac{GMm}{r} = -\\frac{GMm}{2a}。$$

除以 $m$ 得**活力公式**

$$v^2 = GM\\left(\\frac{2}{r} - \\frac{1}{a}\\right), \\qquad \\frac{1}{a} = \\frac{2}{r} - \\frac{v^2}{GM}。$$

所以任一点的速率就确定了轨道的大小，与运动方向无关。速率大于圆轨道速率 $\\sqrt{GM/r}$ 时 $a > r$；小于时 $a < r$。

> **注意。** $r$ 要从行星中心量起并用米，$v$ 用 m/s，单位才与 $GM$ 一致。`,
  ),
  smaCases,
  ({ r, v }) => {
    const rm = r * 1000;
    const vm = v * 1000;
    const inv = 2 / rm - (vm * vm) / GM_E;
    const a = 1 / inv / 1000;
    return {
      prompt: withT(
        t(
          `A satellite is $${r}\\ \\mathrm{km}$ from the centre of the Earth, moving at $${v}\\ \\mathrm{km/s}$ in some direction. Find the semimajor axis of its orbit.`,
          `卫星离地心 $${r}\\ \\mathrm{km}$，以 $${v}\\ \\mathrm{km/s}$ 沿某个方向运动。求它的轨道半长轴。`,
        ),
        gmE,
      ),
      answer: a,
      unit: "km",
      mistakes: [
        miss(
          r,
          "The orbit is a circle of radius r only at the circular speed √(GM/r).",
          "只有速率等于圆轨道速率 √(GM/r) 时轨道才是半径为 r 的圆。",
        ),
        miss(
          GM_E / (vm * vm) / 1000,
          "That treats the speed as circular; use 1/a = 2/r − v²/GM.",
          "这是把速率当作圆轨道速率；要用 1/a = 2/r − v²/GM。",
        ),
      ],
      reason: t(
        `$\\dfrac{1}{a} = \\dfrac{2}{r} - \\dfrac{v^2}{GM} = \\dfrac{2}{${sh(rm)}} - \\dfrac{(${sh(vm)})^2}{3.986 \\times 10^{14}} = ${sh(inv)}\\ \\mathrm{m^{-1}}$, so $a = ${qv(a, "km")}$.`,
        `$\\dfrac{1}{a} = \\dfrac{2}{r} - \\dfrac{v^2}{GM} = \\dfrac{2}{${sh(rm)}} - \\dfrac{(${sh(vm)})^2}{3.986 \\times 10^{14}} = ${sh(inv)}\\ \\mathrm{m^{-1}}$，所以 $a = ${qv(a, "km")}$。`,
      ),
      check: t(
        `The circular speed at $r$ is $${qv(Math.sqrt(GM_E / rm) / 1000, "km/s")}$; the satellite is ${vm * vm > GM_E / rm ? "faster, so $a > r$" : "slower, so $a < r$"}, as found. ✓`,
        `$r$ 处的圆轨道速率为 $${qv(Math.sqrt(GM_E / rm) / 1000, "km/s")}$；卫星${vm * vm > GM_E / rm ? "更快，所以 $a > r$" : "更慢，所以 $a < r$"}，与结果一致。✓`,
      ),
    };
  },
);

const apsisSpeedCases: readonly { name: Text; GM: number; gmTex: string; rp: number; ra: number; at: "p" | "a" }[] = [
  { name: t("A Molniya satellite", "闪电轨道卫星"), GM: GM_E, gmTex: "3.986 \\times 10^{14}", rp: 6900, ra: 46000, at: "p" },
  {
    name: t("A satellite in a geostationary transfer orbit", "地球同步转移轨道上的卫星"),
    GM: GM_E,
    gmTex: "3.986 \\times 10^{14}",
    rp: 6578,
    ra: 42164,
    at: "a",
  },
  { name: t("The Earth", "地球"), GM: 1.327e20, gmTex: "1.327 \\times 10^{20}", rp: 147.1e6, ra: 152.1e6, at: "p" },
  { name: t("Mars", "火星"), GM: 1.327e20, gmTex: "1.327 \\times 10^{20}", rp: 206.6e6, ra: 249.2e6, at: "a" },
  { name: t("Halley's comet", "哈雷彗星"), GM: 1.327e20, gmTex: "1.327 \\times 10^{20}", rp: 87.7e6, ra: 5250e6, at: "p" },
  { name: t("Mercury", "水星"), GM: 1.327e20, gmTex: "1.327 \\times 10^{20}", rp: 46.0e6, ra: 69.8e6, at: "a" },
  { name: t("The Moon", "月球"), GM: GM_E, gmTex: "3.986 \\times 10^{14}", rp: 363300, ra: 405500, at: "p" },
  { name: t("A spy satellite", "侦察卫星"), GM: GM_E, gmTex: "3.986 \\times 10^{14}", rp: 6630, ra: 7400, at: "a" },
  { name: t("Comet Encke", "恩克彗星"), GM: 1.327e20, gmTex: "1.327 \\times 10^{20}", rp: 49.4e6, ra: 613e6, at: "p" },
  {
    name: t("A satellite in a highly elliptical orbit", "大椭圆轨道上的卫星"),
    GM: GM_E,
    gmTex: "3.986 \\times 10^{14}",
    rp: 7000,
    ra: 70000,
    at: "a",
  },
  { name: t("Pluto", "冥王星"), GM: 1.327e20, gmTex: "1.327 \\times 10^{20}", rp: 4437e6, ra: 7376e6, at: "p" },
  {
    name: t("A satellite in a low elliptical orbit", "低椭圆轨道上的卫星"),
    GM: GM_E,
    gmTex: "3.986 \\times 10^{14}",
    rp: 6700,
    ra: 9000,
    at: "p",
  },
];

const apsisSpeedKP = quantityKP(
  "speeds-at-periapsis-and-apoapsis",
  t("The speeds at periapsis and apoapsis", "近点和远点的速率"),
  t(
    `At periapsis and apoapsis the velocity is at right angles to the radius. With $a = \\tfrac12(r_p + r_a)$, the vis-viva equation gives

$$v_p = \\sqrt{GM\\left(\\frac{2}{r_p} - \\frac{1}{a}\\right)}, \\qquad v_a = \\sqrt{GM\\left(\\frac{2}{r_a} - \\frac{1}{a}\\right)}.$$

Conservation of angular momentum ties the two: $r_pv_p = r_av_a$, so the body is fastest at periapsis.

> **Watch out.** The speed at periapsis is above the circular speed $\\sqrt{GM/r_p}$, and at apoapsis below $\\sqrt{GM/r_a}$: an elliptical orbit is not a circle at either end.`,
    `在近点和远点，速度与半径垂直。设 $a = \\tfrac12(r_p + r_a)$，由活力公式得

$$v_p = \\sqrt{GM\\left(\\frac{2}{r_p} - \\frac{1}{a}\\right)}, \\qquad v_a = \\sqrt{GM\\left(\\frac{2}{r_a} - \\frac{1}{a}\\right)}。$$

角动量守恒把二者联系起来：$r_pv_p = r_av_a$，所以物体在近点最快。

> **注意。** 近点速率大于圆轨道速率 $\\sqrt{GM/r_p}$，远点速率小于 $\\sqrt{GM/r_a}$：椭圆轨道的两端都不是圆轨道。`,
  ),
  apsisSpeedCases,
  ({ name, GM, gmTex, rp, ra, at }) => {
    const a = ((rp + ra) / 2) * 1000;
    const r = (at === "p" ? rp : ra) * 1000;
    const other = (at === "p" ? ra : rp) * 1000;
    const v = Math.sqrt(GM * (2 / r - 1 / a)) / 1000;
    const vo = Math.sqrt(GM * (2 / other - 1 / a)) / 1000;
    const where = at === "p" ? t("closest", "最近") : t("farthest", "最远");
    return {
      prompt: t(
        `${name.en} moves on an orbit that comes within $${sh(rp)}\\ \\mathrm{km}$ of the centre of the body it orbits and reaches out to $${sh(ra)}\\ \\mathrm{km}$, where $GM = ${gmTex}\\ \\mathrm{m^3/s^2}$. How fast is it moving at its ${where.en} point?`,
        `${name["zh-CN"]}的轨道离所绕天体中心最近 $${sh(rp)}\\ \\mathrm{km}$，最远 $${sh(ra)}\\ \\mathrm{km}$，$GM = ${gmTex}\\ \\mathrm{m^3/s^2}$。它在${where["zh-CN"]}点的速率是多少？`,
      ),
      answer: v,
      unit: "km/s",
      mistakes: [
        miss(
          Math.sqrt(GM / r) / 1000,
          "That is the circular speed at this distance; the orbit is an ellipse.",
          "这是该距离处的圆轨道速率；轨道是椭圆。",
        ),
        miss(vo, `That is the speed at the ${at === "p" ? "farthest" : "closest"} point.`, `这是${at === "p" ? "最远" : "最近"}点的速率。`),
      ],
      reason: t(
        `$a = \\tfrac12(r_p + r_a) = ${sh(a / 1000)}\\ \\mathrm{km}$ and $r = ${sh(r / 1000)}\\ \\mathrm{km}$, so $v = \\sqrt{GM\\left(\\dfrac{2}{r} - \\dfrac{1}{a}\\right)} = ${qv(v, "km/s")}$.`,
        `$a = \\tfrac12(r_p + r_a) = ${sh(a / 1000)}\\ \\mathrm{km}$，$r = ${sh(r / 1000)}\\ \\mathrm{km}$，所以 $v = \\sqrt{GM\\left(\\dfrac{2}{r} - \\dfrac{1}{a}\\right)} = ${qv(v, "km/s")}$。`,
      ),
      check: t(
        `At the other end the speed is $${qv(vo, "km/s")}$, and $r_pv_p = ${sh(at === "p" ? rp * v : rp * vo)}$, $r_av_a = ${sh(at === "p" ? ra * vo : ra * v)}$: angular momentum is conserved. ✓`,
        `另一端的速率为 $${qv(vo, "km/s")}$，$r_pv_p = ${sh(at === "p" ? rp * v : rp * vo)}$，$r_av_a = ${sh(at === "p" ? ra * vo : ra * v)}$：角动量守恒。✓`,
      ),
    };
  },
);

/** keplerOrbits is the topic of elliptical orbits under gravity: eccentricity, the vis-viva equation and the speeds at the apsides. */
export const keplerOrbits: TopicDef = {
  id: "kepler-orbits",
  title: t("Kepler Orbits", "开普勒轨道"),
  summary: t(
    "Find the eccentricity (rₐ − rₚ)/(rₐ + rₚ) of an orbit, the semimajor axis from the vis-viva equation v² = GM(2/r − 1/a), and the speeds at periapsis and apoapsis.",
    "求轨道的偏心率 (rₐ − rₚ)/(rₐ + rₚ)，由活力公式 v² = GM(2/r − 1/a) 求半长轴，并求近点和远点的速率。",
  ),
  strand: "mechanics",
  prerequisites: ["effective-potential", "keplers-laws"],
  encompasses: [{ topic: "keplers-laws", weight: 0.2 }],
  intro: t(
    `Kepler found from observations that planets move on ellipses with the Sun at a focus. Newton showed why; with the effective potential we can now derive it ourselves.

The orbit's equation is a conic. Its size is fixed by the energy, its shape by the angular momentum, and one equation, vis-viva, gives the speed anywhere on it.

In this lesson we work with the ellipses of planets, comets and satellites.`,
    `开普勒从观测中发现，行星沿以太阳为焦点的椭圆运动。牛顿说明了原因；有了有效势，我们现在可以自己推出它。

轨道方程是一条圆锥曲线。它的大小由能量决定，形状由角动量决定，一个方程即活力公式给出它上面任一点的速率。

这节课研究行星、彗星和卫星的椭圆轨道。`,
  ),
  knowledgePoints: [eccKP, smaKP, apsisSpeedKP],
};

// Hohmann transfers

const hohmannCases: readonly { name: Text; GM: number; gmTex: string; r1: number; r2: number }[] = [
  {
    name: t(
      "the Earth, from a low orbit of radius 6678 km to geostationary orbit at 42 164 km",
      "地球，从半径 6678 km 的低轨道到 42 164 km 的地球同步轨道",
    ),
    GM: GM_E,
    gmTex: "3.986 \\times 10^{14}",
    r1: 6678,
    r2: 42164,
  },
  {
    name: t("the Earth, from 6578 km to 7378 km", "地球，从 6578 km 到 7378 km"),
    GM: GM_E,
    gmTex: "3.986 \\times 10^{14}",
    r1: 6578,
    r2: 7378,
  },
  {
    name: t("the Earth, from 6771 km to the GPS orbit at 26 560 km", "地球，从 6771 km 到 26 560 km 的 GPS 轨道"),
    GM: GM_E,
    gmTex: "3.986 \\times 10^{14}",
    r1: 6771,
    r2: 26560,
  },
  {
    name: t("the Earth, from 6700 km out to the Moon's distance, 384 400 km", "地球，从 6700 km 到月球距离 384 400 km"),
    GM: GM_E,
    gmTex: "3.986 \\times 10^{14}",
    r1: 6700,
    r2: 384400,
  },
  {
    name: t("Mars, from 3800 km to the orbit of Deimos at 23 460 km", "火星，从 3800 km 到火卫二的轨道 23 460 km"),
    GM: 4.283e13,
    gmTex: "4.283 \\times 10^{13}",
    r1: 3800,
    r2: 23460,
  },
  {
    name: t("Mars, from 3600 km to the orbit of Phobos at 9376 km", "火星，从 3600 km 到火卫一的轨道 9376 km"),
    GM: 4.283e13,
    gmTex: "4.283 \\times 10^{13}",
    r1: 3600,
    r2: 9376,
  },
  {
    name: t("the Moon, from 1837 km to 5000 km", "月球，从 1837 km 到 5000 km"),
    GM: 4.905e12,
    gmTex: "4.905 \\times 10^{12}",
    r1: 1837,
    r2: 5000,
  },
  {
    name: t("the Earth, from 7000 km to 10 000 km", "地球，从 7000 km 到 10 000 km"),
    GM: GM_E,
    gmTex: "3.986 \\times 10^{14}",
    r1: 7000,
    r2: 10000,
  },
  {
    name: t(
      "the Earth, from geostationary orbit at 42 164 km out to the Moon's distance, 384 400 km",
      "地球，从 42 164 km 的地球同步轨道到月球距离 384 400 km",
    ),
    GM: GM_E,
    gmTex: "3.986 \\times 10^{14}",
    r1: 42164,
    r2: 384400,
  },
  {
    name: t("Jupiter, from 100 000 km to the orbit of Europa at 671 100 km", "木星，从 100 000 km 到木卫二的轨道 671 100 km"),
    GM: 1.267e17,
    gmTex: "1.267 \\times 10^{17}",
    r1: 100000,
    r2: 671100,
  },
  {
    name: t("the Earth, from 6800 km to 7800 km", "地球，从 6800 km 到 7800 km"),
    GM: GM_E,
    gmTex: "3.986 \\times 10^{14}",
    r1: 6800,
    r2: 7800,
  },
  {
    name: t("the Moon, from 1800 km to 2500 km", "月球，从 1800 km 到 2500 km"),
    GM: 4.905e12,
    gmTex: "4.905 \\times 10^{12}",
    r1: 1800,
    r2: 2500,
  },
];

/** hohmann works out a Hohmann transfer between circular orbits of radii r₁ < r₂ in km: the two burns in km/s and the time in hours. */
const hohmann = ({ GM, r1, r2 }: { GM: number; r1: number; r2: number }) => {
  const a = ((r1 + r2) / 2) * 1000;
  const R1 = r1 * 1000;
  const R2 = r2 * 1000;
  const v1 = Math.sqrt(GM / R1);
  const v2 = Math.sqrt(GM / R2);
  const vp = Math.sqrt(GM * (2 / R1 - 1 / a));
  const va = Math.sqrt(GM * (2 / R2 - 1 / a));
  return { a, v1: v1 / 1000, v2: v2 / 1000, vp: vp / 1000, va: va / 1000, hours: (Math.PI * Math.sqrt(a ** 3 / GM)) / 3600 };
};

const hohmannPrompt = (c: { name: Text; gmTex: string }, en: string, zh: string): Text =>
  t(
    `A spacecraft moves by a Hohmann transfer between two circular orbits round ${c.name.en} (radii from the centre; $GM = ${c.gmTex}\\ \\mathrm{m^3/s^2}$). ${en}`,
    `航天器用霍曼转移在绕${c.name["zh-CN"]}的两个圆轨道之间转移（半径从中心量起；$GM = ${c.gmTex}\\ \\mathrm{m^3/s^2}$）。${zh}`,
  );

const burn1KP = quantityKP(
  "first-burn-of-a-hohmann-transfer",
  t("The first burn of a Hohmann transfer", "霍曼转移的第一次点火"),
  t(
    `The cheapest two-burn way from a circular orbit of radius $r_1$ to one of radius $r_2$ is the **Hohmann transfer**: half an ellipse that touches the inner orbit at its periapsis and the outer orbit at its apoapsis, with $a = \\tfrac12(r_1 + r_2)$.

The first burn raises the speed from the circular $v_1 = \\sqrt{GM/r_1}$ to the periapsis speed of the transfer ellipse:

$$\\Delta v_1 = \\sqrt{\\frac{GM}{r_1}}\\left(\\sqrt{\\frac{2r_2}{r_1 + r_2}} - 1\\right).$$

> **Watch out.** $\\Delta v_1$ is a difference of speeds, the vis-viva speed at $r_1$ minus the circular speed there, not either speed alone.`,
    `从半径为 $r_1$ 的圆轨道到半径为 $r_2$ 的圆轨道，两次点火中最省的方法是**霍曼转移**：半个椭圆，其近点与内轨道相切、远点与外轨道相切，$a = \\tfrac12(r_1 + r_2)$。

第一次点火把速率从圆轨道速率 $v_1 = \\sqrt{GM/r_1}$ 提高到转移椭圆的近点速率：

$$\\Delta v_1 = \\sqrt{\\frac{GM}{r_1}}\\left(\\sqrt{\\frac{2r_2}{r_1 + r_2}} - 1\\right)。$$

> **注意。** $\\Delta v_1$ 是速率之差，即 $r_1$ 处的活力公式速率减去那里的圆轨道速率，不是其中任何一个速率本身。`,
  ),
  hohmannCases,
  (c) => {
    const h = hohmann(c);
    const dv = h.vp - h.v1;
    return {
      prompt: hohmannPrompt(c, "Find the speed change of the first burn, made in the inner orbit.", "求在内轨道上第一次点火的速度改变量。"),
      answer: dv,
      unit: "km/s",
      mistakes: [
        miss(
          h.vp,
          "That is the speed after the burn; subtract the circular speed before it.",
          "这是点火后的速率；要减去点火前的圆轨道速率。",
        ),
        miss(
          h.v1 - h.v2,
          "The burn changes the speed at r₁ to the transfer ellipse's, not to the outer orbit's.",
          "点火把 r₁ 处的速率改为转移椭圆的速率，而不是外轨道的速率。",
        ),
        miss(
          h.vp - h.v1 + (h.v2 - h.va),
          "That is both burns together; the first alone is v_p − v₁.",
          "这是两次点火之和；第一次只是 v_p − v₁。",
        ),
      ],
      reason: t(
        `$a = ${sh(h.a / 1000)}\\ \\mathrm{km}$. The circular speed is $v_1 = ${qv(h.v1, "km/s")}$ and the periapsis speed of the transfer orbit $v_p = \\sqrt{GM(2/r_1 - 1/a)} = ${qv(h.vp, "km/s")}$, so $\\Delta v_1 = ${qv(dv, "km/s")}$.`,
        `$a = ${sh(h.a / 1000)}\\ \\mathrm{km}$。圆轨道速率 $v_1 = ${qv(h.v1, "km/s")}$，转移轨道的近点速率 $v_p = \\sqrt{GM(2/r_1 - 1/a)} = ${qv(h.vp, "km/s")}$，所以 $\\Delta v_1 = ${qv(dv, "km/s")}$。`,
      ),
      check: t(
        `$v_1\\left(\\sqrt{2r_2/(r_1 + r_2)} - 1\\right) = ${sh(h.v1 * (Math.sqrt((2 * c.r2) / (c.r1 + c.r2)) - 1))}\\ \\mathrm{km/s}$, the same. ✓`,
        `$v_1\\left(\\sqrt{2r_2/(r_1 + r_2)} - 1\\right) = ${sh(h.v1 * (Math.sqrt((2 * c.r2) / (c.r1 + c.r2)) - 1))}\\ \\mathrm{km/s}$，相同。✓`,
      ),
    };
  },
);

const burn2KP = quantityKP(
  "second-burn-of-a-hohmann-transfer",
  t("The second burn of a Hohmann transfer", "霍曼转移的第二次点火"),
  t(
    `Half an orbit later the spacecraft reaches the apoapsis of the transfer ellipse, at $r_2$, moving slower than the circular speed there. The second burn makes up the difference:

$$\\Delta v_2 = \\sqrt{\\frac{GM}{r_2}}\\left(1 - \\sqrt{\\frac{2r_1}{r_1 + r_2}}\\right).$$

Without it the craft would fall back along the ellipse to $r_1$. The total cost of the transfer is $\\Delta v_1 + \\Delta v_2$.

> **Watch out.** The craft arrives at $r_2$ too slow, so the second burn speeds it up, even though the outer circular speed is less than the inner one.`,
    `半圈之后，航天器到达转移椭圆的远点 $r_2$，速率小于那里的圆轨道速率。第二次点火补上差额：

$$\\Delta v_2 = \\sqrt{\\frac{GM}{r_2}}\\left(1 - \\sqrt{\\frac{2r_1}{r_1 + r_2}}\\right)。$$

没有它，航天器会沿椭圆落回 $r_1$。转移的总代价是 $\\Delta v_1 + \\Delta v_2$。

> **注意。** 航天器到达 $r_2$ 时太慢，所以第二次点火是加速，尽管外圆轨道的速率比内圆轨道的小。`,
  ),
  hohmannCases,
  (c) => {
    const h = hohmann(c);
    const dv = h.v2 - h.va;
    return {
      prompt: hohmannPrompt(
        c,
        "Find the speed change of the second burn, made on arrival at the outer orbit.",
        "求到达外轨道时第二次点火的速度改变量。",
      ),
      answer: dv,
      unit: "km/s",
      mistakes: [
        miss(
          h.v2,
          "That is the speed after the burn; subtract the apoapsis speed of the transfer.",
          "这是点火后的速率；要减去转移轨道的远点速率。",
        ),
        miss(h.vp - h.v1, "That is the first burn.", "这是第一次点火。"),
        miss(
          h.v1 - h.v2,
          "The craft arrives at the apoapsis speed of the transfer ellipse, not at v₁.",
          "航天器到达时的速率是转移椭圆的远点速率，不是 v₁。",
        ),
      ],
      reason: t(
        `$a = ${sh(h.a / 1000)}\\ \\mathrm{km}$. The apoapsis speed of the transfer orbit is $v_a = \\sqrt{GM(2/r_2 - 1/a)} = ${qv(h.va, "km/s")}$ and the circular speed $v_2 = ${qv(h.v2, "km/s")}$, so $\\Delta v_2 = ${qv(dv, "km/s")}$.`,
        `$a = ${sh(h.a / 1000)}\\ \\mathrm{km}$。转移轨道的远点速率 $v_a = \\sqrt{GM(2/r_2 - 1/a)} = ${qv(h.va, "km/s")}$，圆轨道速率 $v_2 = ${qv(h.v2, "km/s")}$，所以 $\\Delta v_2 = ${qv(dv, "km/s")}$。`,
      ),
      check: t(
        `$r_1v_p = ${sh(c.r1 * h.vp)}$ and $r_2v_a = ${sh(c.r2 * h.va)}$: the transfer orbit conserves angular momentum. ✓`,
        `$r_1v_p = ${sh(c.r1 * h.vp)}$，$r_2v_a = ${sh(c.r2 * h.va)}$：转移轨道角动量守恒。✓`,
      ),
    };
  },
);

const timeKP = quantityKP(
  "duration-of-a-hohmann-transfer",
  t("The duration of a Hohmann transfer", "霍曼转移的时间"),
  t(
    `The transfer is half of an ellipse with semimajor axis $a = \\tfrac12(r_1 + r_2)$. By Kepler's third law, $T = 2\\pi\\sqrt{a^3/GM}$, so the trip takes

$$t = \\pi\\sqrt{\\frac{a^3}{GM}}.$$

A trip from low Earth orbit to geostationary orbit takes about five hours; one to the Moon's distance about five days.

> **Watch out.** Use the transfer ellipse's $a$, the mean of the two radii, not either radius; and the trip is half a period.`,
    `转移是半长轴为 $a = \\tfrac12(r_1 + r_2)$ 的椭圆的一半。由开普勒第三定律 $T = 2\\pi\\sqrt{a^3/GM}$，所以飞行时间为

$$t = \\pi\\sqrt{\\frac{a^3}{GM}}。$$

从近地轨道到地球同步轨道约需五小时；到月球距离约需五天。

> **注意。** 要用转移椭圆的 $a$，即两个半径的平均值，不是其中任一半径；飞行时间是半个周期。`,
  ),
  hohmannCases,
  (c) => {
    const h = hohmann(c);
    return {
      prompt: hohmannPrompt(c, "How long, in hours, does the transfer take?", "转移要用多少小时？"),
      answer: h.hours,
      unit: "h",
      mistakes: [
        miss(2 * h.hours, "The transfer is half an orbit, not a whole one.", "转移是半圈，不是整圈。"),
        miss(
          (Math.PI * Math.sqrt((c.r2 * 1000) ** 3 / c.GM)) / 3600,
          "Use the transfer orbit's a = (r₁ + r₂)/2, not r₂.",
          "要用转移轨道的 a = (r₁ + r₂)/2，不是 r₂。",
        ),
      ],
      reason: t(
        `$a = \\tfrac12(${c.r1} + ${c.r2}) = ${sh(h.a / 1000)}\\ \\mathrm{km}$, so $t = \\pi\\sqrt{\\dfrac{a^3}{GM}} = ${qv(h.hours * 3600, "s")} = ${qv(h.hours, "h")}$.`,
        `$a = \\tfrac12(${c.r1} + ${c.r2}) = ${sh(h.a / 1000)}\\ \\mathrm{km}$，所以 $t = \\pi\\sqrt{\\dfrac{a^3}{GM}} = ${qv(h.hours * 3600, "s")} = ${qv(h.hours, "h")}$。`,
      ),
      check: t(
        `The trip lies between half the periods of the two circular orbits, $${sh((Math.PI * Math.sqrt((c.r1 * 1000) ** 3 / c.GM)) / 3600)}$ and $${sh((Math.PI * Math.sqrt((c.r2 * 1000) ** 3 / c.GM)) / 3600)}\\ \\mathrm{h}$. ✓`,
        `飞行时间在两个圆轨道的半周期 $${sh((Math.PI * Math.sqrt((c.r1 * 1000) ** 3 / c.GM)) / 3600)}$ 和 $${sh((Math.PI * Math.sqrt((c.r2 * 1000) ** 3 / c.GM)) / 3600)}\\ \\mathrm{h}$ 之间。✓`,
      ),
    };
  },
);

/** hohmannTransfers is the topic of moving between circular orbits by half an ellipse: its two burns and its duration. */
export const hohmannTransfers: TopicDef = {
  id: "hohmann-transfers",
  title: t("Hohmann Transfers", "霍曼转移"),
  summary: t(
    "Find the two speed changes of a Hohmann transfer between circular orbits, from the vis-viva equation, and the time π√(a³/GM) the transfer takes.",
    "由活力公式求圆轨道之间霍曼转移的两次速度改变量，以及转移所需时间 π√(a³/GM)。",
  ),
  strand: "mechanics",
  prerequisites: ["kepler-orbits"],
  encompasses: [{ topic: "kepler-orbits", weight: 0.2 }],
  intro: t(
    `To move a satellite from a low orbit up to a geostationary one, you cannot simply point it outward and fire. Orbits are ellipses, and the craft must be put on one that joins the two circles.

The most economical way uses half an ellipse and two short burns, one at each end. The vis-viva equation gives every speed involved.

In this lesson we plan Hohmann transfers round the Earth, the Moon, Mars and Jupiter.`,
    `要把卫星从低轨道送到地球同步轨道，不能简单地朝外点火。轨道是椭圆，航天器必须进入连接两个圆的椭圆。

最经济的方法用半个椭圆和两次短暂点火，两端各一次。活力公式给出其中涉及的每个速率。

这节课为绕地球、月球、火星和木星的霍曼转移做规划。`,
  ),
  knowledgePoints: [burn1KP, burn2KP, timeKP],
};
