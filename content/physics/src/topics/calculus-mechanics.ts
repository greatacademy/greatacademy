import type { Figure, KnowledgePointDef, Problem, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { Q } from "@ga/subject-math";
import { decimal, graph, qty, quantityProblem, show, toQ } from "@ga/subject-physics";
import type { Situation } from "./sound.ts";
import { fromBank, withCheck } from "./sound.ts";

/** fig pairs an SVG with its alt text in both languages. */
const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });
const n = (x: number | string): Q => toQ(String(x));
const G = n("9.8");

/** bankWithFigure makes a knowledge point that asks the situations of a bank about one figure. */
const bankWithFigure = (
  id: string,
  title: Text,
  explanation: Text,
  items: readonly Situation[],
  check: Text,
  figure: Figure,
): KnowledgePointDef => ({
  id,
  title,
  explanation,
  generate: (rng): Problem => ({ ...fromBank(rng, items, check), figure }),
});

/** poly writes a polynomial in v from [coefficient, power] terms, highest power first, skipping zero terms. */
const poly = (terms: readonly (readonly [number, number])[], v = "t"): string => {
  let s = "";
  for (const [c, p] of terms) {
    if (c === 0) continue;
    const mag = Math.abs(c);
    const body = p === 0 ? String(mag) : `${mag === 1 ? "" : String(mag)}${v}${p === 1 ? "" : `^{${p}}`}`;
    s += s === "" ? (c < 0 ? `-${body}` : body) : c < 0 ? ` - ${body}` : ` + ${body}`;
  }
  return s === "" ? "0" : s;
};

/** antiderivative writes the antiderivative of a polynomial of [coefficient, power] terms, keeping fractions such as ⅓t³ exact. */
const antiderivative = (terms: readonly (readonly [number, number])[], v = "t"): string => {
  let s = "";
  for (const [c, p] of terms) {
    if (c === 0) continue;
    const q = p + 1;
    const mag = Math.abs(c);
    const exact = Math.abs((mag / q) * 1000 - Math.round((mag / q) * 1000)) < 1e-9;
    const coef = exact ? (mag / q === 1 ? "" : String(Math.round((mag / q) * 1000) / 1000)) : `\\tfrac{${mag}}{${q}}`;
    const body = `${coef}${v}${q === 1 ? "" : `^{${q}}`}`;
    s += s === "" ? (c < 0 ? `-${body}` : body) : c < 0 ? ` - ${body}` : ` + ${body}`;
  }
  return s === "" ? "0" : s;
};

/** evaluate computes a polynomial of [coefficient, power] terms at x, exactly. */
const evaluate = (terms: readonly (readonly [number, number])[], x: Q): Q =>
  terms.reduce((sum, [c, p]) => sum.add(n(c).mul(x.pow(p))), n(0));

// Kinematics with calculus

const positionCases: readonly { a: number; b: number; c: number; d: number; t0: number }[] = [
  { a: 1, b: -3, c: 2, d: 5, t0: 2 },
  { a: 2, b: 0, c: -4, d: 1, t0: 3 },
  { a: 0, b: 4, c: -2, d: 0, t0: 1.5 },
  { a: 1, b: 2, c: 0, d: -6, t0: 2 },
  { a: -1, b: 6, c: 3, d: 0, t0: 4 },
  { a: 0.5, b: -2, c: 1, d: 2, t0: 3 },
  { a: 2, b: -6, c: 5, d: 0, t0: 1 },
  { a: 0, b: -5, c: 20, d: 10, t0: 1.2 },
  { a: 1, b: 0, c: -12, d: 0, t0: 3 },
  { a: 3, b: -1, c: 0, d: 4, t0: 0.5 },
  { a: -2, b: 9, c: 0, d: 0, t0: 2.5 },
  { a: 0.2, b: 1, c: -3, d: 8, t0: 5 },
];

const xTerms = (c: (typeof positionCases)[number]) =>
  [
    [c.a, 3],
    [c.b, 2],
    [c.c, 1],
    [c.d, 0],
  ] as const;

const velocityFromPosition: KnowledgePointDef = {
  id: "velocity-as-a-derivative",
  title: t("Velocity as a derivative", "速度是位置的导数"),
  explanation: t(
    `The **instantaneous velocity** is the derivative of position with respect to time,

$$v = \\frac{dx}{dt},$$

the slope of the $x$–$t$ graph. Differentiate term by term with $\\dfrac{d}{dt}t^{n} = nt^{n-1}$: for $x = 2t^{3} - 4t + 1$, $v = 6t^{2} - 4$.

> **Watch out.** Differentiate first and then put in the time: $x(t)/t$ is an average velocity, not $v$ at that instant.`,
    `**瞬时速度**是位置对时间的导数：

$$v = \\frac{dx}{dt}，$$

即 $x$–$t$ 图像的斜率。用 $\\dfrac{d}{dt}t^{n} = nt^{n-1}$ 逐项求导：若 $x = 2t^{3} - 4t + 1$，则 $v = 6t^{2} - 4$。

> **注意。** 先求导，再代入时刻：$x(t)/t$ 是平均速度，不是该时刻的速度。`,
  ),
  generate(rng) {
    const c = rng.cycle(positionCases);
    const t0 = n(c.t0);
    const vTerms = [
      [3 * c.a, 2],
      [2 * c.b, 1],
      [c.c, 0],
    ] as const;
    const v = evaluate(vTerms, t0);
    const x = evaluate(xTerms(c), t0);
    return quantityProblem({
      prompt: t(
        `A particle moves along the $x$-axis with $x = ${poly(xTerms(c))}$, where $x$ is in metres and $t$ in seconds. Find its velocity at $t = ${show(t0)}\\ \\mathrm{s}$.`,
        `质点沿 $x$ 轴运动，$x = ${poly(xTerms(c))}$，其中 $x$ 的单位是米，$t$ 的单位是秒。求 $t = ${show(t0)}\\ \\mathrm{s}$ 时的速度。`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        {
          value: x.sub(n(c.d)).div(t0),
          why: t("That is the average velocity since t = 0; differentiate instead.", "这是从 t = 0 起的平均速度，应当求导。"),
        },
        { value: x, why: t("That is the position, not the velocity.", "这是位置，不是速度。") },
      ],
      solution: withCheck(
        t(
          `$v = \\dfrac{dx}{dt} = ${poly(vTerms)}$, so at $t = ${show(t0)}$: $v = ${qty(v, "m/s")}$.`,
          `$v = \\dfrac{dx}{dt} = ${poly(vTerms)}$，所以 $t = ${show(t0)}$ 时 $v = ${qty(v, "m/s")}$。`,
        ),
        t("The sign of v tells the direction of motion. ✓", "v 的正负表示运动方向。✓"),
      ),
    });
  },
};

const accelerationFromPosition: KnowledgePointDef = {
  id: "acceleration-as-a-second-derivative",
  title: t("Acceleration as a second derivative", "加速度是位置的二阶导数"),
  explanation: t(
    `Acceleration is the derivative of velocity, so the **second derivative** of position:

$$a = \\frac{dv}{dt} = \\frac{d^{2}x}{dt^{2}}.$$

For $x = 2t^{3} - 4t + 1$: $v = 6t^{2} - 4$ and $a = 12t$. The acceleration changes with time, so the equations of uniform acceleration do not apply.

> **Watch out.** Differentiate twice; once gives the velocity.`,
    `加速度是速度的导数，即位置的**二阶导数**：

$$a = \\frac{dv}{dt} = \\frac{d^{2}x}{dt^{2}}。$$

若 $x = 2t^{3} - 4t + 1$，则 $v = 6t^{2} - 4$，$a = 12t$。加速度随时间变化，匀变速运动的公式不再适用。

> **注意。** 要求导两次；求导一次得到的是速度。`,
  ),
  generate(rng) {
    const c = rng.cycle(positionCases);
    const t0 = n(c.t0);
    const vTerms = [
      [3 * c.a, 2],
      [2 * c.b, 1],
      [c.c, 0],
    ] as const;
    const aTerms = [
      [6 * c.a, 1],
      [2 * c.b, 0],
    ] as const;
    const a = evaluate(aTerms, t0);
    return quantityProblem({
      prompt: t(
        `A particle moves along the $x$-axis with $x = ${poly(xTerms(c))}$, where $x$ is in metres and $t$ in seconds. Find its acceleration at $t = ${show(t0)}\\ \\mathrm{s}$.`,
        `质点沿 $x$ 轴运动，$x = ${poly(xTerms(c))}$，其中 $x$ 的单位是米，$t$ 的单位是秒。求 $t = ${show(t0)}\\ \\mathrm{s}$ 时的加速度。`,
      ),
      answer: a,
      unit: "m/s^2",
      mistakes: [
        { value: evaluate(vTerms, t0), why: t("That is the velocity; differentiate once more.", "这是速度，还要再求导一次。") },
        { value: n(2 * c.b), why: t("Keep the term from t³: it depends on t.", "别漏了 t³ 项求导得到的含 t 的项。") },
      ],
      solution: withCheck(
        t(
          `$v = ${poly(vTerms)}$, $a = \\dfrac{dv}{dt} = ${poly(aTerms)}$, so at $t = ${show(t0)}$: $a = ${qty(a, "m/s^2")}$.`,
          `$v = ${poly(vTerms)}$，$a = \\dfrac{dv}{dt} = ${poly(aTerms)}$，所以 $t = ${show(t0)}$ 时 $a = ${qty(a, "m/s^2")}$。`,
        ),
        t("The units are m/s², as for an acceleration. ✓", "单位是 m/s²，是加速度的单位。✓"),
      ),
    });
  },
};

const velocityCases: readonly { p: number; q: number; r: number; T: number }[] = [
  { p: 3, q: 0, r: 2, T: 2 },
  { p: 1, q: 2, r: 0, T: 3 },
  { p: -1, q: 4, r: 0, T: 3 },
  { p: 6, q: -2, r: 1, T: 1 },
  { p: 0.6, q: 0, r: 4, T: 4 },
  { p: 2, q: 3, r: -1, T: 2 },
  { p: -3, q: 12, r: 0, T: 2 },
  { p: 1.5, q: -1, r: 3, T: 2 },
  { p: 4, q: 0, r: -5, T: 1.5 },
  { p: -2, q: 10, r: 1, T: 4 },
  { p: 1, q: 0, r: 0, T: 6 },
  { p: 0.3, q: 2, r: 5, T: 5 },
];

const displacementFromVelocity: KnowledgePointDef = {
  id: "displacement-as-an-integral",
  title: t("Displacement as an integral", "位移是速度的积分"),
  explanation: t(
    `Going back from velocity to position means **integrating**: the displacement from $t_1$ to $t_2$ is

$$\\Delta x = \\int_{t_1}^{t_2} v\\,dt,$$

the area under the $v$–$t$ graph. Integrate term by term with $\\int t^{n}\\,dt = \\dfrac{t^{n+1}}{n+1}$: for $v = 3t^{2} + 2$ from 0 to 2 s, $\\Delta x = [t^{3} + 2t]_0^2 = 12\\ \\mathrm{m}$.

> **Watch out.** Multiplying the final velocity by the time works only for a constant velocity; averaging the first and last velocities works only for a constant acceleration.`,
    `由速度求位置要**积分**：从 $t_1$ 到 $t_2$ 的位移为

$$\\Delta x = \\int_{t_1}^{t_2} v\\,dt，$$

即 $v$–$t$ 图像下的面积。用 $\\int t^{n}\\,dt = \\dfrac{t^{n+1}}{n+1}$ 逐项积分：若 $v = 3t^{2} + 2$，从 0 到 2 s，$\\Delta x = [t^{3} + 2t]_0^2 = 12\\ \\mathrm{m}$。

> **注意。** 末速度乘时间只适用于匀速运动；首末速度取平均只适用于匀变速运动。`,
  ),
  generate(rng) {
    const c = rng.cycle(velocityCases);
    const T = n(c.T);
    const vTerms = [
      [c.p, 2],
      [c.q, 1],
      [c.r, 0],
    ] as const;
    const dx = n(c.p)
      .mul(T.pow(3))
      .div(n(3))
      .add(n(c.q).mul(T.pow(2)).div(n(2)))
      .add(n(c.r).mul(T));
    const vT = evaluate(vTerms, T);
    return quantityProblem({
      prompt: t(
        `A particle's velocity is $v = ${poly(vTerms)}$, with $v$ in metres per second and $t$ in seconds. Find its displacement from $t = 0$ to $t = ${show(T)}\\ \\mathrm{s}$.`,
        `质点的速度 $v = ${poly(vTerms)}$，其中 $v$ 的单位是米每秒，$t$ 的单位是秒。求从 $t = 0$ 到 $t = ${show(T)}\\ \\mathrm{s}$ 的位移。`,
      ),
      answer: dx,
      unit: "m",
      sigFigs: 3,
      mistakes: [
        { value: vT.mul(T), why: t("The velocity changes, so integrate instead of multiplying.", "速度在变化，要积分而不是相乘。") },
        {
          value: n(c.r).add(vT).div(n(2)).mul(T),
          why: t("Averaging works only for a constant acceleration.", "取平均只适用于匀变速运动。"),
        },
      ],
      solution: withCheck(
        t(
          `$\\Delta x = \\int_0^{${show(T)}} (${poly(vTerms)})\\,dt = \\left[${antiderivative(vTerms)}\\right]_0^{${show(T)}} = ${qty(dx, "m", 3)}$.`,
          `$\\Delta x = \\int_0^{${show(T)}} (${poly(vTerms)})\\,dt = \\left[${antiderivative(vTerms)}\\right]_0^{${show(T)}} = ${qty(dx, "m", 3)}$。`,
        ),
        t("Differentiating the bracket gives back v. ✓", "对括号内的式子求导，又得到 v。✓"),
      ),
    });
  },
};

/** calculusKinematics teaches velocity and acceleration as derivatives of position, and displacement as an integral of velocity. */
export const calculusKinematics: TopicDef = {
  id: "calculus-kinematics",
  title: t("Kinematics with Calculus", "用微积分描述运动"),
  summary: t(
    "Differentiate a polynomial position to find velocity and acceleration at an instant, and integrate a velocity to find a displacement.",
    "对多项式形式的位置求导得到某时刻的速度和加速度，对速度积分得到位移。",
  ),
  strand: "mechanics",
  prerequisites: ["velocity-time-graphs"],
  encompasses: [{ topic: "velocity-time-graphs", weight: 0.2 }],
  intro: t(
    `The equations of uniform acceleration need the acceleration to stay constant. A car pulling away, a rocket burning fuel or a piston in an engine do not oblige.

Calculus handles every case. Velocity is the rate of change of position, $dx/dt$, the slope of the position graph; acceleration is the rate of change of velocity. Going the other way, adding up $v\\,dt$ over time gives the displacement, the area under the velocity graph.

In this lesson we differentiate and integrate polynomial motions.`,
    `匀变速运动的公式要求加速度不变。起步的汽车、燃烧燃料的火箭、发动机中的活塞都不满足这个条件。

微积分能处理所有情况。速度是位置的变化率 $dx/dt$，即位置图像的斜率；加速度是速度的变化率。反过来，把 $v\\,dt$ 随时间累加起来就得到位移，即速度图像下的面积。

这节课对多项式形式的运动求导和积分。`,
  ),
  knowledgePoints: [velocityFromPosition, accelerationFromPosition, displacementFromVelocity],
};

// Motion with drag

const dragCases: readonly { what: Text; m: string; b: string; v: string }[] = [
  { what: t("A skydiver", "一名跳伞运动员"), m: "80", b: "16", v: "20" },
  { what: t("A small steel ball falling in oil", "在油中下落的小钢球"), m: "0.002", b: "0.05", v: "0.2" },
  { what: t("A dropped parcel", "一个落下的包裹"), m: "5", b: "2", v: "10" },
  { what: t("A raindrop", "一个雨滴"), m: "3e-5", b: "4e-6", v: "5" },
  { what: t("A glass bead falling in syrup", "在糖浆中下落的玻璃珠"), m: "0.01", b: "0.4", v: "0.1" },
  { what: t("A skydiver", "一名跳伞运动员"), m: "70", b: "20", v: "15" },
  { what: t("A probe falling through a thick atmosphere", "穿过浓厚大气下落的探测器"), m: "300", b: "150", v: "8" },
  { what: t("A seed drifting down", "一粒飘落的种子"), m: "2e-4", b: "2e-3", v: "0.5" },
  { what: t("A ball bearing in glycerine", "甘油中的滚珠"), m: "0.005", b: "0.08", v: "0.3" },
  { what: t("A package with a small parachute", "带小降落伞的包裹"), m: "12", b: "40", v: "2" },
  { what: t("A plastic ball falling in water", "在水中下落的塑料球"), m: "0.05", b: "0.7", v: "0.4" },
  { what: t("A sinking anchor", "一个下沉的锚"), m: "40", b: "60", v: "4" },
];

const terminalSpeedKP: KnowledgePointDef = {
  id: "terminal-speed-with-linear-drag",
  title: t("Terminal speed with linear drag", "线性阻力下的终极速度"),
  explanation: t(
    `For slow motion through a fluid the drag is roughly proportional to speed, $F = -bv$. For a body falling from rest, Newton's second law gives a **differential equation**:

$$m\\frac{dv}{dt} = mg - bv.$$

As $v$ grows the drag grows, and the acceleration falls. It reaches zero at the **terminal speed**, where $mg = bv_t$:

$$v_t = \\frac{mg}{b}.$$

> **Watch out.** At terminal speed the net force is zero, not the drag: the drag equals the weight.`,
    `在流体中缓慢运动时，阻力大致与速度成正比，$F = -bv$。物体从静止开始下落，由牛顿第二定律得到一个**微分方程**：

$$m\\frac{dv}{dt} = mg - bv。$$

速度增大，阻力随之增大，加速度减小。当 $mg = bv_t$ 时加速度为零，速度达到**终极速度**：

$$v_t = \\frac{mg}{b}。$$

> **注意。** 达到终极速度时为零的是合力，不是阻力：阻力等于重力。`,
  ),
  generate(rng) {
    const c = rng.cycle(dragCases);
    const m = n(c.m);
    const b = n(c.b);
    const vt = m.mul(G).div(b);
    return quantityProblem({
      prompt: t(
        `${c.what.en} of mass $${qty(m, "kg")}$ falls from rest against a drag $F = bv$ with $b = ${qty(b, "kg/s")}$. Find its terminal speed. Take $g = 9.8\\ \\mathrm{m/s^2}$.`,
        `${c.what["zh-CN"]}的质量为 $${qty(m, "kg")}$，从静止开始下落，受阻力 $F = bv$，$b = ${qty(b, "kg/s")}$。求它的终极速度。取 $g = 9.8\\ \\mathrm{m/s^2}$。`,
      ),
      answer: vt,
      unit: "m/s",
      sigFigs: 3,
      mistakes: [
        { value: m.div(b), why: t("Include g: the drag balances the weight mg.", "要乘 g：阻力与重力 mg 平衡。") },
        { value: b.div(m.mul(G)), why: t("v_t = mg/b, not its reciprocal.", "v_t = mg/b，不是它的倒数。") },
      ],
      solution: withCheck(
        t(
          `At terminal speed $bv_t = mg$, so $v_t = \\dfrac{mg}{b} = \\dfrac{${show(m)} \\times 9.8}{${show(b)}} = ${qty(vt, "m/s", 3)}$.`,
          `达到终极速度时 $bv_t = mg$，所以 $v_t = \\dfrac{mg}{b} = \\dfrac{${show(m)} \\times 9.8}{${show(b)}} = ${qty(vt, "m/s", 3)}$。`,
        ),
        t("The units: kg × m/s² ÷ kg/s = m/s. ✓", "单位：kg × m/s² ÷ kg/s = m/s。✓"),
      ),
    });
  },
};

const dragAccelerationKP: KnowledgePointDef = {
  id: "acceleration-with-linear-drag",
  title: t("Acceleration with linear drag", "线性阻力下的加速度"),
  explanation: t(
    `While a body falls with drag $bv$, the net force is $mg - bv$, so its acceleration at speed $v$ is

$$a = g - \\frac{bv}{m}.$$

It starts at $g$ when $v = 0$ and falls to zero at the terminal speed.

> **Watch out.** Subtract the drag from the weight before dividing by the mass: the drag acts upward, against the motion.`,
    `物体在阻力 $bv$ 作用下下落时，合力为 $mg - bv$，所以速度为 $v$ 时的加速度为

$$a = g - \\frac{bv}{m}。$$

$v = 0$ 时加速度为 $g$，达到终极速度时减小到零。

> **注意。** 阻力向上、与运动方向相反：先从重力中减去阻力，再除以质量。`,
  ),
  generate(rng) {
    const c = rng.cycle(dragCases);
    const m = n(c.m);
    const b = n(c.b);
    const v = n(c.v);
    const a = G.sub(b.mul(v).div(m));
    return quantityProblem({
      prompt: t(
        `${c.what.en} of mass $${qty(m, "kg")}$ falls against a drag $F = bv$ with $b = ${qty(b, "kg/s")}$. Find its acceleration when its speed is $${qty(v, "m/s")}$. Take $g = 9.8\\ \\mathrm{m/s^2}$.`,
        `${c.what["zh-CN"]}的质量为 $${qty(m, "kg")}$，下落时受阻力 $F = bv$，$b = ${qty(b, "kg/s")}$。求它的速度为 $${qty(v, "m/s")}$ 时的加速度。取 $g = 9.8\\ \\mathrm{m/s^2}$。`,
      ),
      answer: a,
      unit: "m/s^2",
      sigFigs: 3,
      mistakes: [
        { value: G.add(b.mul(v).div(m)), why: t("The drag acts against the motion: subtract it.", "阻力与运动方向相反，要减去。") },
        { value: b.mul(v).div(m), why: t("That is the drag's share alone; subtract it from g.", "这只是阻力产生的部分，要从 g 中减去。") },
      ],
      solution: withCheck(
        t(
          `$a = g - \\dfrac{bv}{m} = 9.8 - \\dfrac{${show(b)} \\times ${show(v)}}{${show(m)}} = ${qty(a, "m/s^2", 3)}$.`,
          `$a = g - \\dfrac{bv}{m} = 9.8 - \\dfrac{${show(b)} \\times ${show(v)}}{${show(m)}} = ${qty(a, "m/s^2", 3)}$。`,
        ),
        t("Between 0 and g while the speed is below terminal. ✓", "速度小于终极速度时，加速度在 0 与 g 之间。✓"),
      ),
    });
  },
};

const dragCurve = (): (readonly [number, number])[] => {
  const points: (readonly [number, number])[] = [];
  for (let s = 0; s <= 5.0001; s += 0.1) points.push([Math.round(s * 100) / 100, Math.round(4 * (1 - Math.exp(-s)) * 1000) / 1000]);
  return points;
};
const dragFigure = fig(
  graph({ xMax: 5.5, xStep: 0.5, yMin: 0, yMax: 5, yStep: 0.5, xName: "t", yName: "v", xLabelEvery: 100, yLabelEvery: 100 }, [
    {
      kind: "line",
      points: [
        [0, 4],
        [5.2, 4],
      ],
      dashed: true,
    },
    { kind: "line", points: dragCurve(), accent: true },
    {
      kind: "line",
      points: [
        [0, 0],
        [1, 4],
      ],
      dashed: true,
    },
    { kind: "label", at: [5.2, 4], text: "vₜ", dir: "n" },
    { kind: "point", at: [1, 4 * (1 - Math.exp(-1))], label: "τ", dir: "se" },
  ]),
  "The speed v of a body falling from rest with linear drag against time t: a curve rising steeply at first, along a dashed tangent line through the origin, then levelling off towards a dashed horizontal line at the terminal speed vₜ. A point marked τ on the curve is where the tangent at the start would reach vₜ.",
  "受线性阻力作用、从静止开始下落的物体的速度 v 随时间 t 变化的图像：曲线起初沿过原点的虚线切线陡峭上升，然后逐渐变平，趋近于终极速度 vₜ 处的水平虚线。曲线上标有 τ 的点对应起点处切线到达 vₜ 的时刻。",
);

const dragBank: readonly Situation[] = [
  {
    q: t("In the graph, what is the slope of the v–t curve at t = 0?", "如图，t = 0 时 v–t 曲线的斜率是多少？"),
    a: t("g, as there is no drag yet", "g，此时还没有阻力"),
    wrong: [
      { text: t("Zero", "零"), why: t("The body starts at rest but accelerates.", "物体从静止开始，但有加速度。") },
      { text: t("vₜ", "vₜ"), why: t("vₜ is a speed, not an acceleration.", "vₜ 是速度，不是加速度。") },
    ],
    reason: t("At $v = 0$, $a = g - 0$: **g, as there is no drag yet**.", "$v = 0$ 时 $a = g - 0$：**g，此时还没有阻力**。"),
  },
  {
    q: t("Why does the curve level off?", "曲线为什么逐渐变平？"),
    a: t("The drag grows with speed until it balances the weight", "阻力随速度增大，直到与重力平衡"),
    wrong: [
      { text: t("Gravity weakens as the body falls", "下落时重力减弱"), why: t("g is constant here.", "这里 g 不变。") },
      { text: t("The body runs out of energy", "物体的能量耗尽"), why: t("Its potential energy keeps falling.", "它的重力势能还在减少。") },
    ],
    reason: t("**The drag grows with speed until it balances the weight.**", "**阻力随速度增大，直到与重力平衡。**"),
  },
  {
    q: t("Does the body ever exactly reach vₜ?", "物体能恰好达到 vₜ 吗？"),
    a: t("No, it approaches vₜ ever more closely", "不能，只是越来越接近 vₜ"),
    wrong: [
      { text: t("Yes, at t = τ", "能，在 t = τ 时"), why: t("At τ it has about 63% of vₜ.", "τ 时速度约为 vₜ 的 63%。") },
      {
        text: t("Yes, then it overshoots", "能，然后超过它"),
        why: t("Above vₜ the net force would point up.", "超过 vₜ 时合力向上，会减速。"),
      },
    ],
    reason: t(
      "$v = v_t(1 - e^{-t/\\tau})$: **no, it approaches vₜ ever more closely**.",
      "$v = v_t(1 - e^{-t/\\tau})$：**不能，只是越来越接近 vₜ**。",
    ),
  },
  {
    q: t("The solution of m dv/dt = mg − bv from rest is...", "微分方程 m dv/dt = mg − bv 从静止开始的解是……"),
    a: t("v = vₜ(1 − e^(−t/τ)) with τ = m/b", "v = vₜ(1 − e^(−t/τ))，τ = m/b"),
    wrong: [
      { text: t("v = gt", "v = gt"), why: t("That ignores the drag.", "那忽略了阻力。") },
      { text: t("v = vₜe^(−t/τ)", "v = vₜe^(−t/τ)"), why: t("That starts at vₜ and falls.", "那从 vₜ 开始减小。") },
    ],
    reason: t(
      "**v = vₜ(1 − e^(−t/τ)) with τ = m/b**, which is 0 at t = 0 and tends to vₜ.",
      "**v = vₜ(1 − e^(−t/τ))，τ = m/b**，t = 0 时为 0，并趋于 vₜ。",
    ),
  },
  {
    q: t("What fraction of vₜ has the body reached at t = τ?", "t = τ 时，物体的速度是 vₜ 的多少？"),
    a: t("About 63%", "约 63%"),
    wrong: [
      { text: t("50%", "50%"), why: t("1 − 1/e ≈ 0.63.", "1 − 1/e ≈ 0.63。") },
      { text: t("100%", "100%"), why: t("It never quite reaches vₜ.", "它永远达不到 vₜ。") },
    ],
    reason: t("$1 - e^{-1} \\approx 0.63$: **about 63%**.", "$1 - e^{-1} \\approx 0.63$：**约 63%**。"),
  },
  {
    q: t("If the same body had twice the drag constant b, its terminal speed would be...", "同一物体的阻力系数 b 加倍，终极速度……"),
    a: t("Halved", "减半"),
    wrong: [
      { text: t("Doubled", "加倍"), why: t("vₜ = mg/b falls as b rises.", "vₜ = mg/b 随 b 增大而减小。") },
      { text: t("Unchanged", "不变"), why: t("vₜ depends on b.", "vₜ 与 b 有关。") },
    ],
    reason: t("$v_t = mg/b$: **halved**.", "$v_t = mg/b$：**减半**。"),
  },
  {
    q: t(
      "A heavier body of the same shape and size, so the same b, has a terminal speed that is...",
      "形状大小相同（b 相同）而更重的物体，终极速度……",
    ),
    a: t("Larger, in proportion to its mass", "更大，与质量成正比"),
    wrong: [
      {
        text: t("The same, as all bodies fall alike", "相同，所有物体下落都一样"),
        why: t("That holds only without drag.", "那只在没有阻力时成立。"),
      },
      { text: t("Smaller", "更小"), why: t("vₜ = mg/b grows with m.", "vₜ = mg/b 随 m 增大。") },
    ],
    reason: t("$v_t = mg/b$: **larger, in proportion to its mass**.", "$v_t = mg/b$：**更大，与质量成正比**。"),
  },
  {
    q: t("In the graph, the dashed line from the origin is...", "图中从原点出发的虚线是……"),
    a: t("The tangent at the start, with slope g", "起点处的切线，斜率为 g"),
    wrong: [
      {
        text: t("The motion with no drag at all, forever", "始终无阻力时的运动"),
        why: t("It is that only near the start; it shows the initial slope.", "它表示起点处的斜率。"),
      },
      { text: t("The terminal speed", "终极速度"), why: t("The terminal speed is the horizontal dashed line.", "终极速度是水平虚线。") },
    ],
    reason: t("**The tangent at the start, with slope g**; it meets vₜ at t = τ.", "**起点处的切线，斜率为 g**；它在 t = τ 时到达 vₜ。"),
  },
  {
    q: t("A body is thrown down faster than its terminal speed. Then it...", "物体以大于终极速度的速度向下抛出，之后它……"),
    a: t("Slows down towards vₜ", "减速并趋于 vₜ"),
    wrong: [
      { text: t("Keeps speeding up", "继续加速"), why: t("The drag now exceeds the weight.", "此时阻力大于重力。") },
      { text: t("Moves at constant speed", "匀速运动"), why: t("Only at vₜ is the net force zero.", "只有在 vₜ 时合力为零。") },
    ],
    reason: t("Then $bv > mg$, the net force points up: **slows down towards vₜ**.", "此时 $bv > mg$，合力向上：**减速并趋于 vₜ**。"),
  },
  {
    q: t("What are the units of the drag constant b in F = bv?", "F = bv 中阻力系数 b 的单位是什么？"),
    a: t("kg/s", "kg/s"),
    wrong: [
      { text: t("N", "N"), why: t("b times a speed gives newtons.", "b 乘速度才得到牛顿。") },
      { text: t("kg·m/s", "kg·m/s"), why: t("N ÷ (m/s) = kg/s.", "N ÷ (m/s) = kg/s。") },
    ],
    reason: t("$b = F/v$, $\\mathrm{N/(m/s)} = $ **kg/s**.", "$b = F/v$，$\\mathrm{N/(m/s)} = $ **kg/s**。"),
  },
];

/** motionWithDrag teaches falling against a drag proportional to speed: the differential equation, its terminal speed and its curve. */
export const motionWithDrag: TopicDef = {
  id: "motion-with-drag",
  title: t("Motion with Drag", "有阻力的运动"),
  summary: t(
    "Write m dv/dt = mg − bv for a body falling with linear drag, find its terminal speed mg/b and its acceleration at a speed, and read the curve v = vₜ(1 − e^(−t/τ)).",
    "对受线性阻力下落的物体写出 m dv/dt = mg − bv，求终极速度 mg/b 和某速度下的加速度，并理解曲线 v = vₜ(1 − e^(−t/τ))。",
  ),
  strand: "mechanics",
  prerequisites: ["calculus-kinematics", "newtons-second-law"],
  encompasses: [],
  intro: t(
    `A skydiver does not speed up forever. The faster they fall, the harder the air pushes back, until the drag equals their weight and they fall at a steady terminal speed.

When the force depends on the velocity, Newton's second law becomes a **differential equation**: an equation for $dv/dt$ in terms of $v$. For a drag proportional to speed it can be solved exactly, and even without solving it we can find the terminal speed by setting $dv/dt = 0$.

In this lesson we study falling with linear drag.`,
    `跳伞运动员不会一直加速。下落得越快，空气的阻力越大，直到阻力等于重力，便以稳定的终极速度下落。

当力与速度有关时，牛顿第二定律成为一个**微分方程**：用 $v$ 表示 $dv/dt$ 的方程。阻力与速度成正比时，它可以精确求解；即使不求解，令 $dv/dt = 0$ 也能求出终极速度。

这节课研究受线性阻力作用的下落运动。`,
  ),
  knowledgePoints: [
    terminalSpeedKP,
    dragAccelerationKP,
    bankWithFigure(
      "the-shape-of-motion-with-drag",
      t("The shape of motion with drag", "有阻力运动的图像"),
      t(
        `Solving $m\\dfrac{dv}{dt} = mg - bv$ from rest gives

$$v = v_t\\left(1 - e^{-t/\\tau}\\right), \\qquad \\tau = \\frac{m}{b}.$$

- At $t = 0$ the slope is $g$: no drag yet.
- After one **time constant** $\\tau$ the speed is $1 - 1/e \\approx 63\\%$ of $v_t$.
- The speed approaches $v_t$ but never quite reaches it.
- A body moving faster than $v_t$ slows down towards it.

> **Watch out.** Doubling $b$ halves both $v_t$ and $\\tau$; doubling $m$ doubles both.`,
        `从静止开始解 $m\\dfrac{dv}{dt} = mg - bv$，得到

$$v = v_t\\left(1 - e^{-t/\\tau}\\right)，\\qquad \\tau = \\frac{m}{b}。$$

- $t = 0$ 时斜率为 $g$：还没有阻力。
- 经过一个**时间常数** $\\tau$，速度达到 $v_t$ 的 $1 - 1/e \\approx 63\\%$。
- 速度趋近 $v_t$，但永远达不到。
- 速度大于 $v_t$ 的物体会减速并趋于 $v_t$。

> **注意。** $b$ 加倍，$v_t$ 和 $\\tau$ 都减半；$m$ 加倍，二者都加倍。`,
      ),
      dragBank,
      t("The speed rises from slope g towards vₜ = mg/b.", "速度从斜率为 g 开始上升，趋于 vₜ = mg/b。"),
      dragFigure,
    ),
  ],
};

// Work done by a variable force

const springCases: readonly { k: number; x1: string; x2: string }[] = [
  { k: 200, x1: "0.1", x2: "0.3" },
  { k: 500, x1: "0", x2: "0.2" },
  { k: 80, x1: "0.05", x2: "0.25" },
  { k: 1200, x1: "0.02", x2: "0.06" },
  { k: 300, x1: "0.2", x2: "0.4" },
  { k: 50, x1: "0.1", x2: "0.5" },
  { k: 2000, x1: "0.01", x2: "0.04" },
  { k: 150, x1: "0.3", x2: "0.1" },
  { k: 400, x1: "0.15", x2: "0.35" },
  { k: 600, x1: "0.05", x2: "0.15" },
  { k: 250, x1: "0.4", x2: "0.2" },
  { k: 1000, x1: "0", x2: "0.08" },
];

const springWorkKP: KnowledgePointDef = {
  id: "work-stretching-a-spring",
  title: t("Work stretching a spring", "拉伸弹簧做的功"),
  explanation: t(
    `When the force changes along the path, the work is an **integral**:

$$W = \\int_{x_1}^{x_2} F\\,dx,$$

the area under the $F$–$x$ graph. To stretch a spring you pull with $F = kx$, so from extension $x_1$ to $x_2$

$$W = \\int_{x_1}^{x_2} kx\\,dx = \\tfrac12 k\\left(x_2^{2} - x_1^{2}\\right).$$

If the spring is let back from $x_1$ to a smaller $x_2$, the answer is negative: the spring does work on you.

> **Watch out.** $\\tfrac12 k(x_2 - x_1)^2$ is wrong: square each extension first, then subtract.`,
    `力沿路径变化时，功是一个**积分**：

$$W = \\int_{x_1}^{x_2} F\\,dx，$$

即 $F$–$x$ 图像下的面积。拉伸弹簧所用的力为 $F = kx$，所以伸长量从 $x_1$ 到 $x_2$ 做的功为

$$W = \\int_{x_1}^{x_2} kx\\,dx = \\tfrac12 k\\left(x_2^{2} - x_1^{2}\\right)。$$

若让弹簧从 $x_1$ 回缩到较小的 $x_2$，结果为负：是弹簧对你做功。

> **注意。** $\\tfrac12 k(x_2 - x_1)^2$ 是错的：要先分别平方，再相减。`,
  ),
  generate(rng) {
    const c = rng.cycle(springCases);
    const k = n(c.k);
    const x1 = n(c.x1);
    const x2 = n(c.x2);
    const w = k.mul(x2.mul(x2).sub(x1.mul(x1))).div(n(2));
    const d = x2.sub(x1);
    return quantityProblem({
      prompt: t(
        `A spring of stiffness $k = ${qty(k, "N/m")}$ is ${x1.isZero() ? "stretched from its natural length" : `at an extension of $${qty(x1, "m")}$`}. How much work does the pulling force do as the extension changes slowly to $${qty(x2, "m")}$?`,
        `劲度系数 $k = ${qty(k, "N/m")}$ 的弹簧${x1.isZero() ? "从原长开始被拉伸" : `原来的伸长量为 $${qty(x1, "m")}$`}。伸长量缓慢变为 $${qty(x2, "m")}$ 的过程中，拉力做了多少功？`,
      ),
      answer: w,
      unit: "J",
      sigFigs: 3,
      mistakes: [
        { value: k.mul(d.mul(d)).div(n(2)), why: t("Square each extension, then subtract.", "要先分别平方再相减。") },
        {
          value: k.mul(x2).mul(d),
          why: t("The force changes; F at the end times the distance overcounts.", "力在变化，末态的力乘距离会算多。"),
        },
      ],
      solution: withCheck(
        t(
          `$W = \\tfrac12 k(x_2^2 - x_1^2) = \\tfrac12 \\times ${show(k)} \\times (${show(x2)}^2 - ${show(x1)}^2) = ${qty(w, "J", 3)}$.`,
          `$W = \\tfrac12 k(x_2^2 - x_1^2) = \\tfrac12 \\times ${show(k)} \\times (${show(x2)}^2 - ${show(x1)}^2) = ${qty(w, "J", 3)}$。`,
        ),
        t(
          w.sign() < 0 ? "Negative, as the spring is let back. ✓" : "Equal to the gain in elastic potential energy. ✓",
          w.sign() < 0 ? "为负，因为弹簧在回缩。✓" : "等于弹性势能的增加量。✓",
        ),
      ),
    });
  },
};

const powerForceCases: readonly { k: number; p: 2 | 3; a: string; b: string; what: Text }[] = [
  { k: 30, p: 2, a: "0", b: "2", what: t("A stiffening rubber cord", "一根越拉越硬的橡皮绳") },
  { k: 5, p: 3, a: "0", b: "2", what: t("A nonlinear spring", "一个非线性弹簧") },
  { k: 12, p: 2, a: "1", b: "3", what: t("A shock absorber", "一个减震器") },
  { k: 2, p: 3, a: "1", b: "3", what: t("A nonlinear spring", "一个非线性弹簧") },
  { k: 60, p: 2, a: "0", b: "1.5", what: t("A bungee cord", "一根蹦极绳") },
  { k: 40, p: 3, a: "0", b: "1", what: t("A stiff rubber pad", "一块硬橡胶垫") },
  { k: 9, p: 2, a: "2", b: "4", what: t("A stiffening rubber cord", "一根越拉越硬的橡皮绳") },
  { k: 100, p: 3, a: "0.5", b: "1", what: t("A car's coil spring near its limit", "接近极限的汽车螺旋弹簧") },
  { k: 25, p: 2, a: "0", b: "3", what: t("A climbing rope", "一根登山绳") },
  { k: 8, p: 3, a: "0", b: "1.5", what: t("A nonlinear spring", "一个非线性弹簧") },
  { k: 50, p: 2, a: "0.5", b: "2", what: t("A bow string being drawn", "正被拉开的弓弦") },
  { k: 15, p: 3, a: "1", b: "2", what: t("A shock absorber", "一个减震器") },
];

const powerForceKP: KnowledgePointDef = {
  id: "work-by-a-power-law-force",
  title: t("Work by a force such as kx²", "形如 kx² 的力做的功"),
  explanation: t(
    `Many real springs and cords stiffen as they stretch: the force may be $F = kx^{2}$ or $kx^{3}$. Integrate with $\\int x^{n}\\,dx = \\dfrac{x^{n+1}}{n+1}$:

$$W = \\int_a^b kx^{n}\\,dx = \\frac{k\\left(b^{n+1} - a^{n+1}\\right)}{n+1}.$$

For $F = 3x^{2}$ from 0 to 2 m: $W = [x^{3}]_0^2 = 8\\ \\mathrm{J}$.

> **Watch out.** Do not forget to divide by $n + 1$, and do not take the force at the end times the distance.`,
    `许多实际的弹簧和绳子越拉越硬：拉力可能是 $F = kx^{2}$ 或 $kx^{3}$。用 $\\int x^{n}\\,dx = \\dfrac{x^{n+1}}{n+1}$ 积分：

$$W = \\int_a^b kx^{n}\\,dx = \\frac{k\\left(b^{n+1} - a^{n+1}\\right)}{n+1}。$$

若 $F = 3x^{2}$，从 0 到 2 m：$W = [x^{3}]_0^2 = 8\\ \\mathrm{J}$。

> **注意。** 别忘了除以 $n + 1$，也不要用末端的力乘距离。`,
  ),
  generate(rng) {
    const c = rng.cycle(powerForceCases);
    const k = n(c.k);
    const a = n(c.a);
    const b = n(c.b);
    const w = k.mul(b.pow(c.p + 1).sub(a.pow(c.p + 1))).div(n(c.p + 1));
    const unit = c.p === 2 ? "N/m^2" : "N/m^3";
    return quantityProblem({
      prompt: t(
        `${c.what.en} pulls back with a force $F = kx^{${c.p}}$, where $k = ${qty(k, unit)}$ and $x$ is the stretch. How much work is needed to stretch it slowly from $x = ${qty(a, "m")}$ to $x = ${qty(b, "m")}$?`,
        `${c.what["zh-CN"]}的回复力为 $F = kx^{${c.p}}$，其中 $k = ${qty(k, unit)}$，$x$ 为伸长量。把它从 $x = ${qty(a, "m")}$ 缓慢拉伸到 $x = ${qty(b, "m")}$ 需要做多少功？`,
      ),
      answer: w,
      unit: "J",
      sigFigs: 3,
      mistakes: [
        { value: k.mul(b.pow(c.p + 1).sub(a.pow(c.p + 1))), why: t("Divide by n + 1 when integrating.", "积分时要除以 n + 1。") },
        {
          value: k.mul(b.pow(c.p)).mul(b.sub(a)),
          why: t("The force changes; integrate instead of using the final force.", "力在变化，要积分，不能用末端的力。"),
        },
      ],
      solution: withCheck(
        t(
          `$W = \\int_{${show(a)}}^{${show(b)}} ${show(k)}x^{${c.p}}\\,dx = \\dfrac{${show(k)}}{${c.p + 1}}\\left(${show(b)}^{${c.p + 1}} - ${show(a)}^{${c.p + 1}}\\right) = ${qty(w, "J", 3)}$.`,
          `$W = \\int_{${show(a)}}^{${show(b)}} ${show(k)}x^{${c.p}}\\,dx = \\dfrac{${show(k)}}{${c.p + 1}}\\left(${show(b)}^{${c.p + 1}} - ${show(a)}^{${c.p + 1}}\\right) = ${qty(w, "J", 3)}$。`,
        ),
        t("Less than the final force times the distance, as the force grows along the way. ✓", "小于末端的力乘距离，因为力是逐渐增大的。✓"),
      ),
    });
  },
};

type Pt = readonly [number, number];
const forceGraphCases: readonly (readonly Pt[])[] = [
  [
    [0, 0],
    [2, 8],
    [5, 8],
    [6, 0],
  ],
  [
    [0, 4],
    [3, 4],
    [5, 0],
  ],
  [
    [0, 0],
    [5, 8],
  ],
  [
    [0, 2],
    [4, 10],
  ],
  [
    [0, 6],
    [3, 6],
    [6, 0],
  ],
  [
    [0, 0],
    [1, 6],
    [3, 6],
    [4, 0],
  ],
  [
    [0, 10],
    [5, 0],
  ],
  [
    [0, 0],
    [3, 9],
    [5, 9],
  ],
  [
    [0, 2],
    [2, 2],
    [4, 10],
    [5, 10],
  ],
  [
    [0, 8],
    [2, 4],
    [6, 4],
  ],
  [
    [0, 0],
    [2, 4],
    [5, 4],
    [6, 8],
  ],
  [
    [0, 4],
    [2, 10],
    [4, 10],
  ],
];

const areaUnder = (pts: readonly Pt[]): Q => {
  let s = n(0);
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1] as Pt;
    const [x1, y1] = pts[i] as Pt;
    s = s.add(
      n(y0 + y1)
        .mul(n(x1 - x0))
        .div(n(2)),
    );
  }
  return s;
};

const forceGraphKP: KnowledgePointDef = {
  id: "work-from-a-force-graph",
  title: t("Work from a force–displacement graph", "由力—位移图像求功"),
  explanation: t(
    `The integral $W = \\int F\\,dx$ is the **area under the $F$–$x$ graph**. When the graph is made of straight pieces, split the area into rectangles and triangles, or trapezoids, and add them:

- a rectangle under a constant force: $F\\,\\Delta x$;
- a trapezoid between forces $F_1$ and $F_2$: $\\tfrac12(F_1 + F_2)\\Delta x$.

> **Watch out.** The largest force times the whole distance counts area that is not under the graph.`,
    `积分 $W = \\int F\\,dx$ 就是 **$F$–$x$ 图像下的面积**。图像由直线段组成时，把面积分成矩形和三角形（或梯形）再相加：

- 恒力下的矩形：$F\\,\\Delta x$；
- 力从 $F_1$ 变到 $F_2$ 的梯形：$\\tfrac12(F_1 + F_2)\\Delta x$。

> **注意。** 用最大的力乘整段距离，会把图像上方不属于功的面积也算进去。`,
  ),
  generate(rng) {
    const pts = rng.cycle(forceGraphCases);
    const w = areaUnder(pts);
    const end = (pts[pts.length - 1] as Pt)[0];
    const fmax = Math.max(...pts.map((p) => p[1]));
    const figure = fig(
      graph({ xMax: 7, xStep: 1, yMin: 0, yMax: 11, yStep: 2, xName: "x/m", yName: "F/N" }, [
        { kind: "area", points: [[0, 0], ...pts, [end, 0]] },
        { kind: "line", points: pts, accent: true },
      ]),
      `A graph of force F in newtons against displacement x in metres, made of straight pieces through the points ${pts.map((p) => `(${p[0]}, ${p[1]})`).join(", ")}, with the area under it shaded.`,
      `力 F（牛顿）随位移 x（米）变化的图像，由直线段依次连接 ${pts.map((p) => `(${p[0]}, ${p[1]})`).join("、")} 各点，图像下方的面积涂有阴影。`,
    );
    return {
      ...quantityProblem({
        prompt: t(
          `The graph shows the force on a box along its motion from $x = 0$ to $x = ${end}\\ \\mathrm{m}$. How much work does the force do?`,
          `图像表示箱子从 $x = 0$ 运动到 $x = ${end}\\ \\mathrm{m}$ 过程中所受的力。这个力做了多少功？`,
        ),
        answer: w,
        unit: "J",
        mistakes: [{ value: n(fmax * end), why: t("Only the area under the graph counts.", "只有图像下方的面积才是功。") }],
        solution: withCheck(
          t(
            `Add the areas of the pieces: $${pts
              .slice(1)
              .map((p, i) => {
                const q = pts[i] as Pt;
                return `\\tfrac12(${q[1]} + ${p[1]}) \\times ${p[0] - q[0]}`;
              })
              .join(" + ")} = ${qty(w, "J")}$.`,
            `把各段面积相加：$${pts
              .slice(1)
              .map((p, i) => {
                const q = pts[i] as Pt;
                return `\\tfrac12(${q[1]} + ${p[1]}) \\times ${p[0] - q[0]}`;
              })
              .join(" + ")} = ${qty(w, "J")}$。`,
          ),
          t("Newtons times metres give joules. ✓", "牛顿乘米得焦耳。✓"),
        ),
      }),
      figure,
    };
  },
};

/** workByAVariableForce teaches the work of a changing force as ∫F dx: springs, forces such as kx², and areas under F–x graphs. */
export const workByAVariableForce: TopicDef = {
  id: "work-by-a-variable-force",
  title: t("Work Done by a Variable Force", "变力做功"),
  summary: t(
    "Find the work of a changing force as W = ∫F dx: stretching a spring, forces such as kx² and kx³, and the area under a force–displacement graph.",
    "用 W = ∫F dx 求变力做的功：拉伸弹簧、形如 kx² 和 kx³ 的力，以及力—位移图像下的面积。",
  ),
  strand: "mechanics",
  prerequisites: ["elastic-potential-energy", "calculus-kinematics"],
  encompasses: [{ topic: "work-done-by-a-force", weight: 0.2 }],
  intro: t(
    `Work is force times distance only when the force stays the same. Stretch a spring and the pull you need grows with every centimetre; draw a bow and it grows faster still.

The way out is to cut the path into tiny steps $dx$, over each of which the force hardly changes, and add up $F\\,dx$: an integral, or the area under the force–displacement graph.

In this lesson we find the work of changing forces.`,
    `只有力保持不变时，功才等于力乘距离。拉伸弹簧时，每多拉一厘米所需的拉力都更大；拉弓时力增大得更快。

办法是把路径分成许多小段 $dx$，每一小段上力几乎不变，再把 $F\\,dx$ 加起来：这就是积分，也就是力—位移图像下的面积。

这节课求变力做的功。`,
  ),
  knowledgePoints: [springWorkKP, powerForceKP, forceGraphKP],
};

// Potential energy and force

const potentialCases: readonly { p: number; q: number; r: number; x0: number }[] = [
  { p: 1, q: -3, r: 0, x0: 1 },
  { p: 0, q: 4, r: -2, x0: 1.5 },
  { p: 2, q: 0, r: -6, x0: 2 },
  { p: -1, q: 3, r: 0, x0: 3 },
  { p: 0, q: 5, r: 0, x0: -2 },
  { p: 0.5, q: -1, r: 2, x0: 2 },
  { p: 1, q: 0, r: -12, x0: 1 },
  { p: 0, q: -2, r: 8, x0: 0.5 },
  { p: 3, q: -2, r: 0, x0: -1 },
  { p: -2, q: 0, r: 5, x0: 1.5 },
  { p: 1, q: 2, r: -4, x0: -2 },
  { p: 0, q: 10, r: -5, x0: 0.4 },
];

const forceFromPotentialKP: KnowledgePointDef = {
  id: "force-from-potential-energy",
  title: t("Force from potential energy", "由势能求力"),
  explanation: t(
    `For a conservative force, the work done equals the fall in potential energy: $F\\,dx = -dU$. So the force is **minus the slope** of the potential energy:

$$F = -\\frac{dU}{dx}.$$

For a spring, $U = \\tfrac12 kx^{2}$ gives $F = -kx$, Hooke's law; for gravity near the ground, $U = mgy$ gives $F = -mg$, downward.

> **Watch out.** Keep the minus sign: the force points **downhill** on the $U$–$x$ graph.`,
    `对保守力，力做的功等于势能的减少量：$F\\,dx = -dU$。所以力等于势能**斜率的相反数**：

$$F = -\\frac{dU}{dx}。$$

对弹簧，$U = \\tfrac12 kx^{2}$ 给出 $F = -kx$，即胡克定律；对地面附近的重力，$U = mgy$ 给出 $F = -mg$，方向向下。

> **注意。** 不要丢掉负号：力指向 $U$–$x$ 图像的**下坡**方向。`,
  ),
  generate(rng) {
    const c = rng.cycle(potentialCases);
    const x0 = n(c.x0);
    const uTerms = [
      [c.p, 3],
      [c.q, 2],
      [c.r, 1],
    ] as const;
    const dTerms = [
      [3 * c.p, 2],
      [2 * c.q, 1],
      [c.r, 0],
    ] as const;
    const slope = evaluate(dTerms, x0);
    const f = slope.neg();
    return quantityProblem({
      prompt: t(
        `A particle moving along the $x$-axis has potential energy $U = ${poly(uTerms, "x")}$, with $U$ in joules and $x$ in metres. Find the force on it, with its sign, at $x = ${show(x0)}\\ \\mathrm{m}$.`,
        `沿 $x$ 轴运动的质点的势能 $U = ${poly(uTerms, "x")}$，其中 $U$ 的单位是焦耳，$x$ 的单位是米。求它在 $x = ${show(x0)}\\ \\mathrm{m}$ 处所受的力（带正负号）。`,
      ),
      answer: f,
      unit: "N",
      mistakes: [
        { value: slope, why: t("F = −dU/dx: keep the minus sign.", "F = −dU/dx，不要丢掉负号。") },
        { value: evaluate(uTerms, x0).neg(), why: t("Differentiate U first; −U is not a force.", "先对 U 求导；−U 不是力。") },
      ],
      solution: withCheck(
        t(
          `$\\dfrac{dU}{dx} = ${poly(dTerms, "x")} = ${show(slope)}$ at $x = ${show(x0)}$, so $F = -\\dfrac{dU}{dx} = ${qty(f, "N")}$.`,
          `$\\dfrac{dU}{dx} = ${poly(dTerms, "x")}$，在 $x = ${show(x0)}$ 处等于 $${show(slope)}$，所以 $F = -\\dfrac{dU}{dx} = ${qty(f, "N")}$。`,
        ),
        t(
          f.sign() > 0
            ? "Positive: U falls towards +x, and the force points that way. ✓"
            : f.sign() < 0
              ? "Negative: U falls towards −x, and the force points that way. ✓"
              : "Zero: U is flat here, an equilibrium. ✓",
          f.sign() > 0
            ? "为正：U 沿 +x 方向减小，力就指向那边。✓"
            : f.sign() < 0
              ? "为负：U 沿 −x 方向减小，力就指向那边。✓"
              : "为零：此处 U 平坦，是平衡位置。✓",
        ),
      ),
    });
  },
};

const equilibriumCases: readonly { a: number; b: number }[] = [
  { a: 1, b: 3 },
  { a: 2, b: 6 },
  { a: 1, b: 1.5 },
  { a: 4, b: 3 },
  { a: 0.5, b: 3 },
  { a: 3, b: 9 },
  { a: 2, b: 1.5 },
  { a: 1, b: 6 },
  { a: 5, b: 3 },
  { a: 0.2, b: 0.6 },
  { a: 6, b: 4.5 },
  { a: 1.5, b: 9 },
];

const equilibriumKP: KnowledgePointDef = {
  id: "finding-equilibrium-positions",
  title: t("Finding equilibrium positions", "求平衡位置"),
  explanation: t(
    `A particle is in **equilibrium** where the force is zero, that is where $\\dfrac{dU}{dx} = 0$: at the minima, maxima and flat parts of $U(x)$.

For $U = ax^{3} - bx^{2}$: $\\dfrac{dU}{dx} = 3ax^{2} - 2bx = x(3ax - 2b) = 0$, so $x = 0$ or $x = \\dfrac{2b}{3a}$.

The second derivative tells which kind: $\\dfrac{d^2U}{dx^2} > 0$ is a minimum, **stable**; $< 0$ a maximum, **unstable**.

> **Watch out.** Equilibrium is where $U$ is flat, not where $U$ is zero.`,
    `力为零的位置，即 $\\dfrac{dU}{dx} = 0$ 处，质点处于**平衡**：$U(x)$ 的极小值、极大值和平坦部分。

若 $U = ax^{3} - bx^{2}$，则 $\\dfrac{dU}{dx} = 3ax^{2} - 2bx = x(3ax - 2b) = 0$，所以 $x = 0$ 或 $x = \\dfrac{2b}{3a}$。

二阶导数判断类型：$\\dfrac{d^2U}{dx^2} > 0$ 为极小值，**稳定**；$< 0$ 为极大值，**不稳定**。

> **注意。** 平衡位置是 $U$ 平坦的地方，而不是 $U$ 为零的地方。`,
  ),
  generate(rng) {
    const c = rng.cycle(equilibriumCases);
    const a = n(c.a);
    const b = n(c.b);
    const x = n(2).mul(b).div(n(3).mul(a));
    return quantityProblem({
      prompt: t(
        `A particle has potential energy $U = ${poly(
          [
            [c.a, 3],
            [-c.b, 2],
          ],
          "x",
        )}$, with $U$ in joules and $x$ in metres. Besides $x = 0$, at what position is it in equilibrium?`,
        `质点的势能 $U = ${poly(
          [
            [c.a, 3],
            [-c.b, 2],
          ],
          "x",
        )}$，其中 $U$ 的单位是焦耳，$x$ 的单位是米。除 $x = 0$ 外，它在何处处于平衡？`,
      ),
      answer: x,
      unit: "m",
      sigFigs: 3,
      mistakes: [
        { value: b.div(a), why: t("There U = 0; equilibrium needs dU/dx = 0.", "那里 U = 0；平衡要求 dU/dx = 0。") },
        { value: n(2).mul(b).div(a), why: t("dU/dx of ax³ is 3ax².", "ax³ 的导数是 3ax²。") },
      ],
      solution: withCheck(
        t(
          `$\\dfrac{dU}{dx} = ${poly(
            [
              [3 * c.a, 2],
              [-2 * c.b, 1],
            ],
            "x",
          )} = 0$ gives $x = \\dfrac{2b}{3a} = \\dfrac{2 \\times ${show(b)}}{3 \\times ${show(a)}} = ${qty(x, "m", 3)}$.`,
          `$\\dfrac{dU}{dx} = ${poly(
            [
              [3 * c.a, 2],
              [-2 * c.b, 1],
            ],
            "x",
          )} = 0$，得 $x = \\dfrac{2b}{3a} = \\dfrac{2 \\times ${show(b)}}{3 \\times ${show(a)}} = ${qty(x, "m", 3)}$。`,
        ),
        t("There d²U/dx² = 2b > 0: a minimum, a stable equilibrium. ✓", "该处 d²U/dx² = 2b > 0：极小值，稳定平衡。✓"),
      ),
    });
  },
};

const uCurve = (x: number): number => (x <= 9 ? 2.5 + 1.5 * Math.cos((Math.PI * x) / 3) : 1);
const uPoints = (): Pt[] => {
  const pts: Pt[] = [];
  for (let x = 0; x <= 11.0001; x += 0.1) pts.push([Math.round(x * 100) / 100, Math.round(uCurve(x) * 1000) / 1000]);
  return pts;
};
const uFigure = fig(
  graph({ xMax: 12, xStep: 1, yMin: 0, yMax: 5, yStep: 1, xName: "x/m", yName: "U/J" }, [
    { kind: "line", points: uPoints(), accent: true },
    { kind: "point", at: [1.5, uCurve(1.5)], label: "A", dir: "ne" },
    { kind: "point", at: [3, uCurve(3)], label: "B", dir: "s" },
    { kind: "point", at: [4.5, uCurve(4.5)], label: "C", dir: "nw" },
    { kind: "point", at: [6, uCurve(6)], label: "D", dir: "n" },
    { kind: "point", at: [10, uCurve(10)], label: "E", dir: "n" },
  ]),
  "A graph of potential energy U in joules against position x in metres. U starts at 4 J at x = 0, falls through A (1.5 m, 2.5 J) to a minimum B (3 m, 1 J), rises through C (4.5 m, 2.5 J) to a maximum D (6 m, 4 J), falls to another minimum of 1 J at 9 m, and then stays flat at 1 J, where E is marked at 10 m.",
  "势能 U（焦耳）随位置 x（米）变化的图像。U 在 x = 0 处为 4 J，经 A（1.5 m，2.5 J）下降到极小值 B（3 m，1 J），经 C（4.5 m，2.5 J）上升到极大值 D（6 m，4 J），再下降到 9 m 处 1 J 的另一个极小值，之后保持 1 J 不变，在 10 m 处标有 E。",
);

const stabilityBank: readonly Situation[] = [
  {
    q: t("Which marked point is a stable equilibrium?", "图中标出的哪一点是稳定平衡位置？"),
    a: t("B", "B"),
    wrong: [
      { text: t("D", "D"), why: t("D is a maximum: unstable.", "D 是极大值：不稳定。") },
      { text: t("A", "A"), why: t("The slope at A is not zero.", "A 处斜率不为零。") },
    ],
    reason: t("A minimum of U: **B**.", "U 的极小值：**B**。"),
  },
  {
    q: t("Which marked point is an unstable equilibrium?", "图中标出的哪一点是不稳定平衡位置？"),
    a: t("D", "D"),
    wrong: [
      { text: t("B", "B"), why: t("B is a minimum: stable.", "B 是极小值：稳定。") },
      { text: t("C", "C"), why: t("The slope at C is not zero.", "C 处斜率不为零。") },
    ],
    reason: t("A maximum of U: **D**.", "U 的极大值：**D**。"),
  },
  {
    q: t("What kind of equilibrium is E?", "E 处是哪种平衡？"),
    a: t("Neutral: U is flat around it", "随遇平衡：附近 U 处处平坦"),
    wrong: [
      { text: t("Stable", "稳定平衡"), why: t("Displaced, it feels no force back.", "偏离后没有回复力。") },
      { text: t("Not an equilibrium", "不是平衡位置"), why: t("dU/dx = 0 there.", "那里 dU/dx = 0。") },
    ],
    reason: t(
      "$U$ is constant there, so moved a little it stays: **neutral: U is flat around it**.",
      "那里 $U$ 不变，稍微移动后仍能停住：**随遇平衡：附近 U 处处平坦**。",
    ),
  },
  {
    q: t("Which way does the force on the particle point at A?", "质点在 A 处所受的力指向哪个方向？"),
    a: t("Towards +x, downhill towards B", "沿 +x 方向，朝下坡的 B"),
    wrong: [
      { text: t("Towards −x", "沿 −x 方向"), why: t("U falls towards +x at A.", "A 处 U 沿 +x 方向减小。") },
      { text: t("There is no force", "不受力"), why: t("The slope at A is not zero.", "A 处斜率不为零。") },
    ],
    reason: t(
      "$dU/dx < 0$ at A, so $F = -dU/dx > 0$: **towards +x, downhill towards B**.",
      "A 处 $dU/dx < 0$，所以 $F = -dU/dx > 0$：**沿 +x 方向，朝下坡的 B**。",
    ),
  },
  {
    q: t("Which way does the force on the particle point at C?", "质点在 C 处所受的力指向哪个方向？"),
    a: t("Towards −x, downhill towards B", "沿 −x 方向，朝下坡的 B"),
    wrong: [
      { text: t("Towards +x", "沿 +x 方向"), why: t("U rises towards +x at C.", "C 处 U 沿 +x 方向增大。") },
      { text: t("There is no force", "不受力"), why: t("The slope at C is not zero.", "C 处斜率不为零。") },
    ],
    reason: t(
      "$dU/dx > 0$ at C, so $F < 0$: **towards −x, downhill towards B**.",
      "C 处 $dU/dx > 0$，所以 $F < 0$：**沿 −x 方向，朝下坡的 B**。",
    ),
  },
  {
    q: t("A particle is released from rest at A. What does it do?", "质点在 A 处由静止释放，之后如何运动？"),
    a: t("Moves back and forth between A and C, fastest at B", "在 A 与 C 之间往复运动，经过 B 时最快"),
    wrong: [
      { text: t("Stays at A", "停在 A"), why: t("There is a force at A.", "A 处受力。") },
      {
        text: t("Goes over D and away", "越过 D 运动到远处"),
        why: t("With 2.5 J it cannot climb to 4 J.", "能量只有 2.5 J，爬不上 4 J。"),
      },
    ],
    reason: t(
      "Its energy is 2.5 J, so it turns where $U = 2.5$ J: **moves back and forth between A and C, fastest at B**.",
      "它的能量为 2.5 J，在 $U = 2.5$ J 处折返：**在 A 与 C 之间往复运动，经过 B 时最快**。",
    ),
  },
  {
    q: t("A particle at B is nudged slightly to the right. It then...", "B 处的质点被轻轻向右推一下，之后……"),
    a: t("Is pushed back and oscillates about B", "被推回，在 B 附近振动"),
    wrong: [
      { text: t("Moves away from B", "远离 B"), why: t("B is a minimum: the force pushes back.", "B 是极小值：力把它推回。") },
      { text: t("Stays where it was nudged to", "停在被推到的位置"), why: t("U is not flat around B.", "B 附近 U 并不平坦。") },
    ],
    reason: t("Stable equilibrium: **is pushed back and oscillates about B**.", "稳定平衡：**被推回，在 B 附近振动**。"),
  },
  {
    q: t("A particle at D is nudged slightly to the right. It then...", "D 处的质点被轻轻向右推一下，之后……"),
    a: t("Speeds away from D", "加速远离 D"),
    wrong: [
      { text: t("Returns to D", "回到 D"), why: t("D is a maximum: the force pushes it away.", "D 是极大值：力把它推开。") },
      { text: t("Stays where it was nudged to", "停在被推到的位置"), why: t("U falls to the right of D.", "D 右侧 U 在减小。") },
    ],
    reason: t("Unstable equilibrium: **speeds away from D**.", "不稳定平衡：**加速远离 D**。"),
  },
  {
    q: t("A particle with a total energy of 3.5 J moves right through B. It...", "总能量为 3.5 J 的质点向右经过 B，它……"),
    a: t("Turns back before reaching D", "在到达 D 之前折返"),
    wrong: [
      { text: t("Passes over D", "越过 D"), why: t("U at D is 4 J, more than 3.5 J.", "D 处 U 为 4 J，大于 3.5 J。") },
      { text: t("Stops at D for ever", "永远停在 D"), why: t("It cannot reach D.", "它到不了 D。") },
    ],
    reason: t(
      "It turns where $U = 3.5$ J, below the top at D: **turns back before reaching D**.",
      "它在 $U = 3.5$ J 处折返，低于 D 处的峰：**在到达 D 之前折返**。",
    ),
  },
  {
    q: t(
      "For a particle with a total energy of 3 J near B, where is its kinetic energy greatest?",
      "在 B 附近运动、总能量为 3 J 的质点，在哪里动能最大？",
    ),
    a: t("At B, where U is least", "在 B，U 最小处"),
    wrong: [
      { text: t("At its turning points", "在折返点"), why: t("There its kinetic energy is zero.", "那里动能为零。") },
      { text: t("At C", "在 C"), why: t("U at C is larger than at B.", "C 处 U 比 B 处大。") },
    ],
    reason: t(
      "$E_k = E - U$ is greatest where $U$ is least: **at B, where U is least**.",
      "$E_k = E - U$ 在 $U$ 最小处最大：**在 B，U 最小处**。",
    ),
  },
  {
    q: t("At which marked points is the force on the particle zero?", "在图中哪些标出的点质点受力为零？"),
    a: t("B, D and E", "B、D 和 E"),
    wrong: [
      { text: t("A and C", "A 和 C"), why: t("The slope there is steep.", "那里斜率很大。") },
      { text: t("B only", "只有 B"), why: t("D and E are flat too.", "D 和 E 处也平坦。") },
    ],
    reason: t("Where the slope is zero: **B, D and E**.", "斜率为零处：**B、D 和 E**。"),
  },
];

/** potentialEnergyAndForce teaches F = −dU/dx, equilibrium positions, and stability read from U(x) graphs. */
export const potentialEnergyAndForce: TopicDef = {
  id: "potential-energy-and-force",
  title: t("Potential Energy and Force", "势能与力"),
  summary: t(
    "Find a conservative force as F = −dU/dx, locate equilibrium positions where dU/dx = 0, and read stable, unstable and neutral equilibrium and turning points from a U(x) graph.",
    "用 F = −dU/dx 求保守力，由 dU/dx = 0 求平衡位置，并从 U(x) 图像判断稳定、不稳定和随遇平衡以及折返点。",
  ),
  strand: "mechanics",
  prerequisites: ["work-by-a-variable-force", "gravitational-potential-energy"],
  encompasses: [],
  intro: t(
    `A ball in a bowl rolls back to the bottom; a ball balanced on a dome rolls off at the slightest touch. Both are about the shape of the potential energy.

If potential energy is the work a force would do, the force is its slope with the sign changed: $F = -dU/dx$. The force points downhill on the graph of $U$, vanishes where the graph is flat, and pulls back towards a valley but away from a peak.

In this lesson we find forces and equilibria from potential energy.`,
    `碗里的小球会滚回碗底；放在圆顶上的小球一碰就滚落。两者都取决于势能的形状。

既然势能对应于力所能做的功，那么力就是势能斜率的相反数：$F = -dU/dx$。力指向 $U$ 图像的下坡方向，在图像平坦处为零，在谷底附近把物体拉回，在峰顶附近把物体推开。

这节课由势能求力和平衡位置。`,
  ),
  knowledgePoints: [
    forceFromPotentialKP,
    equilibriumKP,
    bankWithFigure(
      "stability-from-a-potential-energy-graph",
      t("Stability from a potential energy graph", "由势能图像判断稳定性"),
      t(
        `On a graph of $U(x)$:

- the force $F = -dU/dx$ points **downhill**, and is largest where the graph is steepest;
- a **minimum** is a **stable** equilibrium: nudged away, the particle is pulled back and oscillates;
- a **maximum** is an **unstable** equilibrium: nudged away, it runs off;
- a flat stretch is a **neutral** equilibrium: nudged, it stays.

A particle of total energy $E$ moves only where $U \\le E$; its kinetic energy is $E - U$, and it **turns back** where $U = E$.

> **Watch out.** A particle can sit at rest at a maximum, but the least nudge sends it away.`,
        `在 $U(x)$ 图像上：

- 力 $F = -dU/dx$ 指向**下坡**方向，图像越陡力越大；
- **极小值**处是**稳定**平衡：偏离后被拉回并来回振动；
- **极大值**处是**不稳定**平衡：偏离后越跑越远；
- 平坦段是**随遇**平衡：偏离后就停在那里。

总能量为 $E$ 的质点只能在 $U \\le E$ 的区域运动；它的动能为 $E - U$，在 $U = E$ 处**折返**。

> **注意。** 质点可以静止在极大值处，但稍一扰动就会离开。`,
      ),
      stabilityBank,
      t("The force points downhill on U; valleys are stable, peaks unstable.", "力指向 U 的下坡方向；谷底稳定，峰顶不稳定。"),
      uFigure,
    ),
  ],
};

// Centre of mass by integration

const rodMassCases: readonly { k: string; p: 1 | 2; L: string }[] = [
  { k: "6", p: 1, L: "2" },
  { k: "3", p: 2, L: "2" },
  { k: "10", p: 1, L: "1.5" },
  { k: "1.2", p: 2, L: "3" },
  { k: "4", p: 1, L: "3" },
  { k: "15", p: 2, L: "1" },
  { k: "0.8", p: 1, L: "5" },
  { k: "6", p: 2, L: "1.5" },
  { k: "2.5", p: 1, L: "4" },
  { k: "0.5", p: 2, L: "4" },
  { k: "20", p: 1, L: "0.6" },
  { k: "9", p: 2, L: "2" },
];

const rodMassKP: KnowledgePointDef = {
  id: "mass-of-a-rod-of-varying-density",
  title: t("The mass of a rod of varying density", "密度不均匀的杆的质量"),
  explanation: t(
    `A thin rod's **linear density** $\\lambda$ is its mass per unit length, in kg/m. When $\\lambda$ changes along the rod, cut it into pieces $dx$ of mass $dm = \\lambda\\,dx$ and add them:

$$M = \\int_0^L \\lambda\\,dx.$$

For $\\lambda = kx^{n}$: $M = \\dfrac{kL^{n+1}}{n+1}$.

> **Watch out.** The density at the end times the length is too much: the rod is lighter nearer $x = 0$.`,
    `细杆的**线密度** $\\lambda$ 是单位长度的质量，单位 kg/m。$\\lambda$ 沿杆变化时，把杆分成许多小段 $dx$，每段质量 $dm = \\lambda\\,dx$，再相加：

$$M = \\int_0^L \\lambda\\,dx。$$

若 $\\lambda = kx^{n}$，则 $M = \\dfrac{kL^{n+1}}{n+1}$。

> **注意。** 用末端的密度乘长度会算多：杆在靠近 $x = 0$ 处较轻。`,
  ),
  generate(rng) {
    const c = rng.cycle(rodMassCases);
    const k = n(c.k);
    const L = n(c.L);
    const m = k.mul(L.pow(c.p + 1)).div(n(c.p + 1));
    const unit = c.p === 1 ? "kg/m^2" : "kg/m^3";
    return quantityProblem({
      prompt: t(
        `A rod of length $${qty(L, "m")}$ lies from $x = 0$ to $x = L$. Its linear density is $\\lambda = kx${c.p === 1 ? "" : `^{${c.p}}`}$ with $k = ${qty(k, unit)}$. Find its mass.`,
        `长 $${qty(L, "m")}$ 的杆从 $x = 0$ 放到 $x = L$，线密度 $\\lambda = kx${c.p === 1 ? "" : `^{${c.p}}`}$，$k = ${qty(k, unit)}$。求它的质量。`,
      ),
      answer: m,
      unit: "kg",
      sigFigs: 3,
      mistakes: [
        { value: k.mul(L.pow(c.p + 1)), why: t("Divide by n + 1 when integrating.", "积分时要除以 n + 1。") },
        {
          value: k.mul(L.pow(c.p)),
          why: t("That is the density at the end; integrate over the length.", "这是末端的线密度，要沿长度积分。"),
        },
      ],
      solution: withCheck(
        t(
          `$M = \\int_0^{${show(L)}} ${show(k)}x${c.p === 1 ? "" : `^{${c.p}}`}\\,dx = \\dfrac{${show(k)} \\times ${show(L)}^{${c.p + 1}}}{${c.p + 1}} = ${qty(m, "kg", 3)}$.`,
          `$M = \\int_0^{${show(L)}} ${show(k)}x${c.p === 1 ? "" : `^{${c.p}}`}\\,dx = \\dfrac{${show(k)} \\times ${show(L)}^{${c.p + 1}}}{${c.p + 1}} = ${qty(m, "kg", 3)}$。`,
        ),
        t("Less than the end density times the length. ✓", "小于末端线密度乘长度。✓"),
      ),
    });
  },
};

const cmPowerCases: readonly { p: 1 | 2 | 3; L: string }[] = [
  { p: 1, L: "3" },
  { p: 2, L: "2" },
  { p: 3, L: "1.5" },
  { p: 1, L: "1.2" },
  { p: 2, L: "4" },
  { p: 3, L: "5" },
  { p: 1, L: "0.9" },
  { p: 2, L: "1" },
  { p: 3, L: "2.5" },
  { p: 1, L: "6" },
  { p: 2, L: "3" },
  { p: 3, L: "0.6" },
];

const cmPowerKP: KnowledgePointDef = {
  id: "centre-of-mass-of-a-rod-by-integration",
  title: t("The centre of mass of a rod by integration", "用积分求杆的质心"),
  explanation: t(
    `The centre of mass weights each position by its mass. For a rod with density $\\lambda(x)$,

$$x_{\\mathrm{cm}} = \\frac{\\int x\\,dm}{\\int dm} = \\frac{\\int_0^L x\\lambda\\,dx}{\\int_0^L \\lambda\\,dx}.$$

For $\\lambda = kx^{n}$: $x_{\\mathrm{cm}} = \\dfrac{kL^{n+2}/(n+2)}{kL^{n+1}/(n+1)} = \\dfrac{n+1}{n+2}L$. The constant $k$ cancels. For $n = 1$ it is $\\tfrac23 L$, nearer the heavy end.

> **Watch out.** $L/2$ is right only for a uniform rod; measure $x$ from the light end, where $x = 0$.`,
    `质心按质量对位置加权。线密度为 $\\lambda(x)$ 的杆，

$$x_{\\mathrm{cm}} = \\frac{\\int x\\,dm}{\\int dm} = \\frac{\\int_0^L x\\lambda\\,dx}{\\int_0^L \\lambda\\,dx}。$$

若 $\\lambda = kx^{n}$，则 $x_{\\mathrm{cm}} = \\dfrac{kL^{n+2}/(n+2)}{kL^{n+1}/(n+1)} = \\dfrac{n+1}{n+2}L$，常数 $k$ 约去了。$n = 1$ 时为 $\\tfrac23 L$，偏向较重的一端。

> **注意。** $L/2$ 只对均匀杆成立；$x$ 从较轻的一端（$x = 0$）量起。`,
  ),
  generate(rng) {
    const c = rng.cycle(cmPowerCases);
    const L = n(c.L);
    const x = n(c.p + 1)
      .mul(L)
      .div(n(c.p + 2));
    return quantityProblem({
      prompt: t(
        `A rod of length $${qty(L, "m")}$ lies from $x = 0$ to $x = L$, with linear density $\\lambda = kx${c.p === 1 ? "" : `^{${c.p}}`}$. How far from the end at $x = 0$ is its centre of mass?`,
        `长 $${qty(L, "m")}$ 的杆从 $x = 0$ 放到 $x = L$，线密度 $\\lambda = kx${c.p === 1 ? "" : `^{${c.p}}`}$。它的质心离 $x = 0$ 一端多远？`,
      ),
      answer: x,
      unit: "m",
      sigFigs: 3,
      mistakes: [
        { value: L.div(n(2)), why: t("The rod is not uniform: it is heavier at x = L.", "杆不均匀：x = L 一端更重。") },
        { value: L.sub(x), why: t("That is measured from the heavy end.", "这是从重端量起的距离。") },
      ],
      solution: withCheck(
        t(
          `$x_{\\mathrm{cm}} = \\dfrac{\\int_0^L x \\cdot kx${c.p === 1 ? "" : `^{${c.p}}`}\\,dx}{\\int_0^L kx${c.p === 1 ? "" : `^{${c.p}}`}\\,dx} = \\dfrac{${c.p + 1}}{${c.p + 2}}L = \\dfrac{${c.p + 1}}{${c.p + 2}} \\times ${show(L)} = ${qty(x, "m", 3)}$.`,
          `$x_{\\mathrm{cm}} = \\dfrac{\\int_0^L x \\cdot kx${c.p === 1 ? "" : `^{${c.p}}`}\\,dx}{\\int_0^L kx${c.p === 1 ? "" : `^{${c.p}}`}\\,dx} = \\dfrac{${c.p + 1}}{${c.p + 2}}L = \\dfrac{${c.p + 1}}{${c.p + 2}} \\times ${show(L)} = ${qty(x, "m", 3)}$。`,
        ),
        t("Past the middle, towards the heavy end. ✓", "超过中点，偏向重端。✓"),
      ),
    });
  },
};

const cmLinearCases: readonly { a: string; b: string; L: string }[] = [
  { a: "2", b: "1", L: "2" },
  { a: "1", b: "3", L: "1" },
  { a: "4", b: "2", L: "3" },
  { a: "3", b: "6", L: "1.5" },
  { a: "5", b: "1", L: "4" },
  { a: "0.5", b: "2", L: "2" },
  { a: "6", b: "4", L: "1" },
  { a: "2", b: "5", L: "2.5" },
  { a: "1", b: "1", L: "3" },
  { a: "8", b: "3", L: "2" },
  { a: "1.5", b: "0.5", L: "5" },
  { a: "4", b: "10", L: "0.8" },
];

const cmLinearKP: KnowledgePointDef = {
  id: "centre-of-mass-of-a-tapered-rod",
  title: t("The centre of mass of a rod with λ = a + bx", "线密度 λ = a + bx 的杆的质心"),
  explanation: t(
    `For a rod whose density grows steadily, $\\lambda = a + bx$:

$$M = \\int_0^L (a + bx)\\,dx = aL + \\tfrac12 bL^{2}, \\qquad \\int_0^L x(a + bx)\\,dx = \\tfrac12 aL^{2} + \\tfrac13 bL^{3},$$

and $x_{\\mathrm{cm}}$ is the second divided by the first. With $b = 0$ it gives $L/2$, as for a uniform rod.

> **Watch out.** Integrate $x\\lambda$, not $\\lambda$, in the numerator.`,
    `线密度均匀增大的杆，$\\lambda = a + bx$：

$$M = \\int_0^L (a + bx)\\,dx = aL + \\tfrac12 bL^{2}，\\qquad \\int_0^L x(a + bx)\\,dx = \\tfrac12 aL^{2} + \\tfrac13 bL^{3}，$$

$x_{\\mathrm{cm}}$ 等于后者除以前者。$b = 0$ 时得到 $L/2$，与均匀杆一致。

> **注意。** 分子要积分的是 $x\\lambda$，不是 $\\lambda$。`,
  ),
  generate(rng) {
    const c = rng.cycle(cmLinearCases);
    const a = n(c.a);
    const b = n(c.b);
    const L = n(c.L);
    const m = a.mul(L).add(b.mul(L.pow(2)).div(n(2)));
    const mom = a
      .mul(L.pow(2))
      .div(n(2))
      .add(b.mul(L.pow(3)).div(n(3)));
    const x = mom.div(m);
    return quantityProblem({
      prompt: t(
        `A rod of length $${qty(L, "m")}$ lies from $x = 0$ to $x = L$, with linear density $\\lambda = ${show(a)} + ${c.b === "1" ? "" : show(b)}x$ in kg/m. How far from the end at $x = 0$ is its centre of mass?`,
        `长 $${qty(L, "m")}$ 的杆从 $x = 0$ 放到 $x = L$，线密度 $\\lambda = ${show(a)} + ${c.b === "1" ? "" : show(b)}x$（单位 kg/m）。它的质心离 $x = 0$ 一端多远？`,
      ),
      answer: x,
      unit: "m",
      sigFigs: 3,
      mistakes: [
        { value: L.div(n(2)), why: t("The rod is heavier towards x = L.", "杆向 x = L 一端越来越重。") },
        { value: mom, why: t("Divide by the mass M.", "还要除以质量 M。") },
      ],
      solution: withCheck(
        t(
          `$M = ${show(a)} \\times ${show(L)} + \\tfrac12 \\times ${show(b)} \\times ${show(L)}^2 = ${show(m)}\\ \\mathrm{kg}$; $\\int x\\lambda\\,dx = \\tfrac12 \\times ${show(a)} \\times ${show(L)}^2 + \\tfrac13 \\times ${show(b)} \\times ${show(L)}^3 = ${show(mom)}$; $x_{\\mathrm{cm}} = ${qty(x, "m", 3)}$.`,
          `$M = ${show(a)} \\times ${show(L)} + \\tfrac12 \\times ${show(b)} \\times ${show(L)}^2 = ${show(m)}\\ \\mathrm{kg}$；$\\int x\\lambda\\,dx = \\tfrac12 \\times ${show(a)} \\times ${show(L)}^2 + \\tfrac13 \\times ${show(b)} \\times ${show(L)}^3 = ${show(mom)}$；$x_{\\mathrm{cm}} = ${qty(x, "m", 3)}$。`,
        ),
        t("Between L/2 and 2L/3, as the rod is denser towards x = L. ✓", "在 L/2 与 2L/3 之间，因为杆向 x = L 一端更密。✓"),
      ),
    });
  },
};

/** centreOfMassByIntegration teaches the mass and centre of mass of rods of varying density by integration. */
export const centreOfMassByIntegration: TopicDef = {
  id: "centre-of-mass-by-integration",
  title: t("Centre of Mass by Integration", "用积分求质心"),
  summary: t(
    "Integrate a varying linear density to find a rod's mass, and find its centre of mass as ∫x dm / ∫dm for densities such as kxⁿ and a + bx.",
    "对变化的线密度积分求杆的质量，并用 ∫x dm / ∫dm 求线密度为 kxⁿ、a + bx 等的杆的质心。",
  ),
  strand: "mechanics",
  prerequisites: ["centre-of-mass", "calculus-kinematics"],
  encompasses: [],
  intro: t(
    `For a few point masses the centre of mass is a weighted average, $\\sum m_i x_i / \\sum m_i$. A baseball bat, a tapered beam or a fishing rod is not a few point masses: its mass is spread out, and heavier at one end.

Cut it into tiny pieces of mass $dm = \\lambda\\,dx$ and the sums become integrals. The same idea gives the mass of the body, its centre of mass and, in the next lesson, its moment of inertia.

In this lesson we integrate along rods of varying density.`,
    `几个质点的质心是加权平均 $\\sum m_i x_i / \\sum m_i$。而棒球棒、锥形梁或钓鱼竿并非几个质点：它们的质量连续分布，而且一端更重。

把物体分成许多质量为 $dm = \\lambda\\,dx$ 的小段，求和就变成了积分。同样的方法可以求物体的质量、质心，以及下一课的转动惯量。

这节课沿密度不均匀的杆积分。`,
  ),
  knowledgePoints: [rodMassKP, cmPowerKP, cmLinearKP],
};

// Moment of inertia by integration

type Shape = "rod-centre" | "rod-end" | "ring" | "disc";
const shapeFactor: Record<Shape, Q> = { "rod-centre": n(1).div(n(12)), "rod-end": n(1).div(n(3)), ring: n(1), disc: n(1).div(n(2)) };
const shapeText: Record<Shape, Text> = {
  "rod-centre": t("a thin uniform rod about an axis through its centre, at right angles to it", "细均匀杆绕过中点且与杆垂直的轴"),
  "rod-end": t("a thin uniform rod about an axis through one end, at right angles to it", "细均匀杆绕过一端且与杆垂直的轴"),
  ring: t("a thin ring about its central axis", "细圆环绕中心轴"),
  disc: t("a uniform disc about its central axis", "均匀圆盘绕中心轴"),
};
const shapeCases: readonly { s: Shape; M: string; R: string }[] = [
  { s: "rod-centre", M: "1.2", R: "2" },
  { s: "disc", M: "4", R: "0.3" },
  { s: "rod-end", M: "0.6", R: "1.5" },
  { s: "ring", M: "2", R: "0.4" },
  { s: "disc", M: "10", R: "0.5" },
  { s: "rod-centre", M: "3", R: "1" },
  { s: "ring", M: "0.5", R: "0.2" },
  { s: "rod-end", M: "2", R: "0.9" },
  { s: "disc", M: "0.8", R: "0.15" },
  { s: "rod-end", M: "5", R: "3" },
  { s: "ring", M: "1.5", R: "0.6" },
  { s: "rod-centre", M: "0.4", R: "0.6" },
];

const standardInertiaKP: KnowledgePointDef = {
  id: "moments-of-inertia-by-integration",
  title: t("Moments of inertia by integration", "用积分求转动惯量"),
  explanation: t(
    `For a body made of pieces $dm$ at distances $r$ from the axis,

$$I = \\int r^{2}\\,dm.$$

- **Rod about its centre**: $dm = \\dfrac{M}{L}dx$, $I = \\int_{-L/2}^{L/2} \\dfrac{M}{L}x^{2}\\,dx = \\tfrac{1}{12}ML^{2}$.
- **Rod about one end**: $\\int_0^L \\dfrac{M}{L}x^{2}\\,dx = \\tfrac13 ML^{2}$.
- **Thin ring**: every piece is at $R$, so $I = MR^{2}$.
- **Disc**: rings of radius $r$ and mass $dm = \\dfrac{2M}{R^{2}}r\\,dr$ give $I = \\int_0^R \\dfrac{2M}{R^{2}}r^{3}\\,dr = \\tfrac12 MR^{2}$.

> **Watch out.** The same rod has a moment of inertia four times larger about an end than about its centre.`,
    `物体由距转轴 $r$ 的许多小块 $dm$ 组成：

$$I = \\int r^{2}\\,dm。$$

- **杆绕中点**：$dm = \\dfrac{M}{L}dx$，$I = \\int_{-L/2}^{L/2} \\dfrac{M}{L}x^{2}\\,dx = \\tfrac{1}{12}ML^{2}$。
- **杆绕一端**：$\\int_0^L \\dfrac{M}{L}x^{2}\\,dx = \\tfrac13 ML^{2}$。
- **细圆环**：每一小块到轴的距离都是 $R$，所以 $I = MR^{2}$。
- **圆盘**：分成半径为 $r$、质量 $dm = \\dfrac{2M}{R^{2}}r\\,dr$ 的细环，$I = \\int_0^R \\dfrac{2M}{R^{2}}r^{3}\\,dr = \\tfrac12 MR^{2}$。

> **注意。** 同一根杆绕一端的转动惯量是绕中点的 4 倍。`,
  ),
  generate(rng) {
    const c = rng.cycle(shapeCases);
    const M = n(c.M);
    const R = n(c.R);
    const rod = c.s === "rod-centre" || c.s === "rod-end";
    const I = shapeFactor[c.s].mul(M).mul(R.pow(2));
    const others = (Object.keys(shapeFactor) as Shape[]).filter(
      (s) => s !== c.s && (rod ? s.startsWith("rod") || s === "ring" : !s.startsWith("rod") || s === "rod-end"),
    );
    return quantityProblem({
      prompt: t(
        `Find the moment of inertia of ${shapeText[c.s].en}, of mass $${qty(M, "kg")}$ and ${rod ? "length" : "radius"} $${qty(R, "m")}$.`,
        `求${shapeText[c.s]["zh-CN"]}的转动惯量，质量为 $${qty(M, "kg")}$，${rod ? "长" : "半径"}为 $${qty(R, "m")}$。`,
      ),
      answer: I,
      unit: "kg·m^2",
      sigFigs: 3,
      mistakes: others.map((s) => ({
        value: shapeFactor[s].mul(M).mul(R.pow(2)),
        why: t("That factor belongs to another shape or axis.", "这个系数属于别的形状或转轴。"),
      })),
      solution: withCheck(
        t(
          `$I = \\int r^2\\,dm = ${c.s === "rod-centre" ? "\\tfrac{1}{12}ML^2" : c.s === "rod-end" ? "\\tfrac13 ML^2" : c.s === "ring" ? "MR^2" : "\\tfrac12 MR^2"} = ${qty(I, "kg·m^2", 3)}$.`,
          `$I = \\int r^2\\,dm = ${c.s === "rod-centre" ? "\\tfrac{1}{12}ML^2" : c.s === "rod-end" ? "\\tfrac13 ML^2" : c.s === "ring" ? "MR^2" : "\\tfrac12 MR^2"} = ${qty(I, "kg·m^2", 3)}$。`,
        ),
        t("No more than M times the greatest distance squared. ✓", "不超过 M 乘最远距离的平方。✓"),
      ),
    });
  },
};

const parallelCases: readonly { what: Text; icm: string; icmText: string; M: string; size: string; d: string; dName?: string }[] = [
  {
    what: t(
      "A uniform rod of mass 2 kg and length 1.2 m, about an axis 0.3 m from its centre, at right angles to it",
      "质量 2 kg、长 1.2 m 的均匀杆，绕距中点 0.3 m 且与杆垂直的轴",
    ),
    icm: "1/12",
    icmText: "\\tfrac{1}{12}ML^2",
    M: "2",
    size: "1.2",
    d: "0.3",
  },
  {
    what: t(
      "A uniform disc of mass 3 kg and radius 0.4 m, about an axis through its rim, parallel to its central axis",
      "质量 3 kg、半径 0.4 m 的均匀圆盘，绕过边缘且平行于中心轴的轴",
    ),
    icm: "1/2",
    icmText: "\\tfrac12 MR^2",
    M: "3",
    size: "0.4",
    d: "0.4",
    dName: "R",
  },
  {
    what: t(
      "A thin ring of mass 0.5 kg and radius 0.2 m, about an axis through its rim, parallel to its central axis",
      "质量 0.5 kg、半径 0.2 m 的细圆环，绕过边缘且平行于中心轴的轴",
    ),
    icm: "1",
    icmText: "MR^2",
    M: "0.5",
    size: "0.2",
    d: "0.2",
    dName: "R",
  },
  {
    what: t(
      "A uniform rod of mass 0.9 kg and length 2 m, about an axis through one end, at right angles to it",
      "质量 0.9 kg、长 2 m 的均匀杆，绕过一端且与杆垂直的轴",
    ),
    icm: "1/12",
    icmText: "\\tfrac{1}{12}ML^2",
    M: "0.9",
    size: "2",
    d: "1",
    dName: "L/2",
  },
  {
    what: t(
      "A uniform disc of mass 6 kg and radius 0.25 m, about a parallel axis 0.1 m from its centre",
      "质量 6 kg、半径 0.25 m 的均匀圆盘，绕距中心 0.1 m 的平行轴",
    ),
    icm: "1/2",
    icmText: "\\tfrac12 MR^2",
    M: "6",
    size: "0.25",
    d: "0.1",
  },
  {
    what: t(
      "A solid sphere of mass 4 kg and radius 0.1 m, about an axis touching its surface",
      "质量 4 kg、半径 0.1 m 的实心球，绕与球面相切的轴",
    ),
    icm: "2/5",
    icmText: "\\tfrac25 MR^2",
    M: "4",
    size: "0.1",
    d: "0.1",
    dName: "R",
  },
  {
    what: t(
      "A uniform rod of mass 1.5 kg and length 0.8 m, about an axis 0.1 m from its centre, at right angles to it",
      "质量 1.5 kg、长 0.8 m 的均匀杆，绕距中点 0.1 m 且与杆垂直的轴",
    ),
    icm: "1/12",
    icmText: "\\tfrac{1}{12}ML^2",
    M: "1.5",
    size: "0.8",
    d: "0.1",
  },
  {
    what: t(
      "A thin ring of mass 2 kg and radius 0.5 m, about a parallel axis 0.3 m from its centre",
      "质量 2 kg、半径 0.5 m 的细圆环，绕距中心 0.3 m 的平行轴",
    ),
    icm: "1",
    icmText: "MR^2",
    M: "2",
    size: "0.5",
    d: "0.3",
  },
  {
    what: t(
      "A uniform disc of mass 0.4 kg and radius 0.05 m, about an axis through its rim, parallel to its central axis",
      "质量 0.4 kg、半径 0.05 m 的均匀圆盘，绕过边缘且平行于中心轴的轴",
    ),
    icm: "1/2",
    icmText: "\\tfrac12 MR^2",
    M: "0.4",
    size: "0.05",
    d: "0.05",
    dName: "R",
  },
  {
    what: t(
      "A solid sphere of mass 10 kg and radius 0.2 m, about a parallel axis 0.5 m from its centre",
      "质量 10 kg、半径 0.2 m 的实心球，绕距球心 0.5 m 的平行轴",
    ),
    icm: "2/5",
    icmText: "\\tfrac25 MR^2",
    M: "10",
    size: "0.2",
    d: "0.5",
  },
  {
    what: t(
      "A uniform rod of mass 3 kg and length 1 m, about an axis 0.25 m from its centre, at right angles to it",
      "质量 3 kg、长 1 m 的均匀杆，绕距中点 0.25 m 且与杆垂直的轴",
    ),
    icm: "1/12",
    icmText: "\\tfrac{1}{12}ML^2",
    M: "3",
    size: "1",
    d: "0.25",
  },
  {
    what: t(
      "A uniform disc of mass 2.5 kg and radius 0.6 m, about a parallel axis 0.2 m from its centre",
      "质量 2.5 kg、半径 0.6 m 的均匀圆盘，绕距中心 0.2 m 的平行轴",
    ),
    icm: "1/2",
    icmText: "\\tfrac12 MR^2",
    M: "2.5",
    size: "0.6",
    d: "0.2",
  },
];

const parallelAxisKP: KnowledgePointDef = {
  id: "parallel-axis-theorem",
  title: t("The parallel axis theorem", "平行轴定理"),
  explanation: t(
    `If you know $I_{\\mathrm{cm}}$ about an axis through the centre of mass, the moment of inertia about any **parallel** axis a distance $d$ away is

$$I = I_{\\mathrm{cm}} + Md^{2}.$$

For a rod about its end, $\\tfrac{1}{12}ML^{2} + M\\left(\\tfrac{L}{2}\\right)^{2} = \\tfrac13 ML^{2}$, as the integral gave. For a disc about a point on its rim, $\\tfrac12 MR^{2} + MR^{2} = \\tfrac32 MR^{2}$.

> **Watch out.** The axes must be parallel, and one of them must pass through the centre of mass; $I$ is least about the centre of mass.`,
    `已知绕过质心的轴的转动惯量 $I_{\\mathrm{cm}}$，则绕与它**平行**、相距 $d$ 的轴的转动惯量为

$$I = I_{\\mathrm{cm}} + Md^{2}。$$

杆绕一端：$\\tfrac{1}{12}ML^{2} + M\\left(\\tfrac{L}{2}\\right)^{2} = \\tfrac13 ML^{2}$，与积分的结果一致。圆盘绕边缘上一点：$\\tfrac12 MR^{2} + MR^{2} = \\tfrac32 MR^{2}$。

> **注意。** 两轴必须平行，且其中一条必须过质心；绕过质心的轴的转动惯量最小。`,
  ),
  generate(rng) {
    const c = rng.cycle(parallelCases);
    const [num, den] = c.icm.split("/");
    const f = n(num ?? "1").div(n(den ?? "1"));
    const M = n(c.M);
    const icm = f.mul(M).mul(n(c.size).pow(2));
    const d = n(c.d);
    const I = icm.add(M.mul(d.pow(2)));
    return quantityProblem({
      prompt: t(
        `Find the moment of inertia of ${c.what.en.charAt(0).toLowerCase()}${c.what.en.slice(1)}.`,
        `求${c.what["zh-CN"]}的转动惯量。`,
      ),
      answer: I,
      unit: "kg·m^2",
      sigFigs: 3,
      mistakes: [
        { value: icm, why: t("That is about the centre of mass; add Md².", "这是绕质心的值，还要加 Md²。") },
        { value: M.mul(d.pow(2)), why: t("Add the moment of inertia about the centre of mass too.", "还要加上绕质心的转动惯量。") },
      ],
      solution: withCheck(
        t(
          `$I_{\\mathrm{cm}} = ${c.icmText} = ${show(icm)}\\ \\mathrm{kg \\cdot m^2}$ and $d = ${c.dName ? `${c.dName} = ` : ""}${show(d)}\\ \\mathrm{m}$, so $I = I_{\\mathrm{cm}} + Md^2 = ${show(icm)} + ${show(M)} \\times ${show(d)}^2 = ${qty(I, "kg·m^2", 3)}$.`,
          `$I_{\\mathrm{cm}} = ${c.icmText} = ${show(icm)}\\ \\mathrm{kg \\cdot m^2}$，$d = ${c.dName ? `${c.dName} = ` : ""}${show(d)}\\ \\mathrm{m}$，所以 $I = I_{\\mathrm{cm}} + Md^2 = ${show(icm)} + ${show(M)} \\times ${show(d)}^2 = ${qty(I, "kg·m^2", 3)}$。`,
        ),
        t("Larger than about the centre of mass. ✓", "比绕质心的转动惯量大。✓"),
      ),
    });
  },
};

const varRodCases: readonly { k: string; p: 1 | 2; L: string }[] = [
  { k: "3", p: 1, L: "2" },
  { k: "2", p: 2, L: "1.5" },
  { k: "6", p: 1, L: "1" },
  { k: "0.5", p: 2, L: "3" },
  { k: "1.2", p: 1, L: "2.5" },
  { k: "8", p: 2, L: "1" },
  { k: "0.4", p: 1, L: "4" },
  { k: "4", p: 2, L: "2" },
  { k: "10", p: 1, L: "0.8" },
  { k: "1", p: 2, L: "2.5" },
  { k: "2", p: 1, L: "3" },
  { k: "15", p: 2, L: "0.6" },
];

const varRodKP: KnowledgePointDef = {
  id: "moment-of-inertia-of-a-rod-of-varying-density",
  title: t("The moment of inertia of a rod of varying density", "密度不均匀的杆的转动惯量"),
  explanation: t(
    `For a rod with $\\lambda = kx^{n}$ turning about the end at $x = 0$, each piece $dm = kx^{n}\\,dx$ is at distance $x$:

$$I = \\int_0^L x^{2} \\cdot kx^{n}\\,dx = \\frac{kL^{n+3}}{n+3}.$$

With $M = \\dfrac{kL^{n+1}}{n+1}$, this is $I = \\dfrac{n+1}{n+3}ML^{2}$: $\\tfrac12 ML^{2}$ for $n = 1$, more than a uniform rod's $\\tfrac13 ML^{2}$, as more mass lies far out.

> **Watch out.** Multiply the density by $x^{2}$ before integrating; $\\tfrac13 ML^2$ holds only for a uniform rod.`,
    `线密度 $\\lambda = kx^{n}$ 的杆绕 $x = 0$ 一端转动，每一小段 $dm = kx^{n}\\,dx$ 到轴的距离为 $x$：

$$I = \\int_0^L x^{2} \\cdot kx^{n}\\,dx = \\frac{kL^{n+3}}{n+3}。$$

由 $M = \\dfrac{kL^{n+1}}{n+1}$，可写成 $I = \\dfrac{n+1}{n+3}ML^{2}$：$n = 1$ 时为 $\\tfrac12 ML^{2}$，大于均匀杆的 $\\tfrac13 ML^{2}$，因为更多质量分布在远处。

> **注意。** 积分前要先乘 $x^{2}$；$\\tfrac13 ML^2$ 只适用于均匀杆。`,
  ),
  generate(rng) {
    const c = rng.cycle(varRodCases);
    const k = n(c.k);
    const L = n(c.L);
    const I = k.mul(L.pow(c.p + 3)).div(n(c.p + 3));
    const M = k.mul(L.pow(c.p + 1)).div(n(c.p + 1));
    const unit = c.p === 1 ? "kg/m^2" : "kg/m^3";
    return quantityProblem({
      prompt: t(
        `A rod of length $${qty(L, "m")}$ has linear density $\\lambda = kx${c.p === 1 ? "" : `^{${c.p}}`}$, with $k = ${qty(k, unit)}$ and $x$ measured from one end. Find its moment of inertia about an axis through that end, at right angles to the rod.`,
        `长 $${qty(L, "m")}$ 的杆，线密度 $\\lambda = kx${c.p === 1 ? "" : `^{${c.p}}`}$，$k = ${qty(k, unit)}$，$x$ 从一端量起。求它绕过该端且与杆垂直的轴的转动惯量。`,
      ),
      answer: I,
      unit: "kg·m^2",
      sigFigs: 3,
      mistakes: [
        { value: M.mul(L.pow(2)).div(n(3)), why: t("ML²/3 holds only for a uniform rod.", "ML²/3 只适用于均匀杆。") },
        {
          value: k.mul(L.pow(c.p + 1)).div(n(c.p + 1)),
          why: t("That is the mass; multiply by x² inside the integral.", "这是质量，积分中还要乘 x²。"),
        },
      ],
      solution: withCheck(
        t(
          `$I = \\int_0^{${show(L)}} x^2 \\cdot ${show(k)}x${c.p === 1 ? "" : `^{${c.p}}`}\\,dx = \\dfrac{${show(k)} \\times ${show(L)}^{${c.p + 3}}}{${c.p + 3}} = ${qty(I, "kg·m^2", 3)}$.`,
          `$I = \\int_0^{${show(L)}} x^2 \\cdot ${show(k)}x${c.p === 1 ? "" : `^{${c.p}}`}\\,dx = \\dfrac{${show(k)} \\times ${show(L)}^{${c.p + 3}}}{${c.p + 3}} = ${qty(I, "kg·m^2", 3)}$。`,
        ),
        t(
          `Compare $\\tfrac13 ML^2 = ${show(M.mul(L.pow(2)).div(n(3)), 3)}$: larger, as the mass is further out. ✓`,
          `与 $\\tfrac13 ML^2 = ${show(M.mul(L.pow(2)).div(n(3)), 3)}$ 相比更大，因为质量分布在更远处。✓`,
        ),
      ),
    });
  },
};

/** momentOfInertiaByIntegration teaches I = ∫r² dm for rods, rings and discs, the parallel axis theorem, and rods of varying density. */
export const momentOfInertiaByIntegration: TopicDef = {
  id: "moment-of-inertia-by-integration",
  title: t("Moment of Inertia by Integration", "用积分求转动惯量"),
  summary: t(
    "Derive the moments of inertia of rods, rings and discs from I = ∫r² dm, use the parallel axis theorem I = I_cm + Md², and integrate rods of varying density.",
    "由 I = ∫r² dm 推出杆、圆环和圆盘的转动惯量，运用平行轴定理 I = I_cm + Md²，并对密度不均匀的杆积分。",
  ),
  strand: "mechanics",
  prerequisites: ["moment-of-inertia", "centre-of-mass-by-integration"],
  encompasses: [{ topic: "moment-of-inertia", weight: 0.2 }],
  intro: t(
    `The moment of inertia of point masses is $\\sum mr^{2}$. A disc or a rod spreads its mass over a range of distances from the axis, so the sum becomes an integral, $\\int r^{2}\\,dm$, and the numbers in front of $MR^{2}$ in the tables come out of it.

One more tool saves much work: once you know $I$ about the centre of mass, the **parallel axis theorem** gives it about any parallel axis.

In this lesson we derive moments of inertia and move them between axes.`,
    `质点组的转动惯量是 $\\sum mr^{2}$。圆盘或杆的质量分布在距轴不同的距离上，求和就变成积分 $\\int r^{2}\\,dm$，表中 $MR^{2}$ 前面的系数就是由它算出来的。

还有一个省力的工具：知道绕质心的转动惯量后，**平行轴定理**就能给出绕任何平行轴的转动惯量。

这节课推导转动惯量，并在不同轴之间换算。`,
  ),
  knowledgePoints: [standardInertiaKP, parallelAxisKP, varRodKP],
};

// Stress, strain and Young's modulus

const wireCases: readonly { what: Text; F: string; d: string; L: string; E: string; ask: "stress" | "strain" }[] = [
  { what: t("A steel wire", "一根钢丝"), F: "200", d: "1", L: "2", E: "2.0e11", ask: "stress" },
  { what: t("A copper wire", "一根铜丝"), F: "50", d: "0.5", L: "1.5", E: "1.1e11", ask: "stress" },
  { what: t("A steel wire", "一根钢丝"), F: "120", d: "0.8", L: "3", E: "2.0e11", ask: "strain" },
  { what: t("An aluminium wire", "一根铝丝"), F: "80", d: "1.2", L: "2.5", E: "7.0e10", ask: "stress" },
  { what: t("A brass wire", "一根黄铜丝"), F: "150", d: "1", L: "1.2", E: "1.0e11", ask: "strain" },
  { what: t("A steel cable", "一根钢缆"), F: "5000", d: "6", L: "10", E: "2.0e11", ask: "stress" },
  { what: t("A copper wire", "一根铜丝"), F: "30", d: "0.4", L: "2", E: "1.1e11", ask: "strain" },
  { what: t("A steel guitar string", "一根钢制吉他弦"), F: "70", d: "0.3", L: "0.65", E: "2.0e11", ask: "stress" },
  { what: t("An aluminium wire", "一根铝丝"), F: "60", d: "0.8", L: "1", E: "7.0e10", ask: "strain" },
  { what: t("A steel wire", "一根钢丝"), F: "400", d: "1.5", L: "4", E: "2.0e11", ask: "strain" },
  { what: t("A brass wire", "一根黄铜丝"), F: "90", d: "0.6", L: "2", E: "1.0e11", ask: "stress" },
  { what: t("A steel cable", "一根钢缆"), F: "8000", d: "8", L: "20", E: "2.0e11", ask: "strain" },
];

const area = (dmm: Q): Q =>
  decimal(Math.PI)
    .mul(dmm.div(n(1000)).pow(2))
    .div(n(4));

const stressStrainKP: KnowledgePointDef = {
  id: "stress-and-strain",
  title: t("Stress and strain", "应力与应变"),
  explanation: t(
    `Hooke's law $F = kx$ depends on the size of the sample. To describe the **material**, divide out the size:

- **tensile stress** $\\sigma = \\dfrac{F}{A}$, force per cross-sectional area, in pascals;
- **tensile strain** $\\varepsilon = \\dfrac{\\Delta L}{L}$, extension per original length, a pure number;
- **Young's modulus** $E = \\dfrac{\\sigma}{\\varepsilon}$, the same for every sample of the material while Hooke's law holds.

For a wire of diameter $d$, $A = \\dfrac{\\pi d^{2}}{4}$, and $\\varepsilon = \\dfrac{\\sigma}{E}$.

> **Watch out.** Use the radius, half the diameter, in $\\pi r^2$, and convert millimetres to metres.`,
    `胡克定律 $F = kx$ 与样品的尺寸有关。要描述**材料**本身，就要除去尺寸的影响：

- **拉应力** $\\sigma = \\dfrac{F}{A}$，单位横截面积上的力，单位帕斯卡；
- **拉应变** $\\varepsilon = \\dfrac{\\Delta L}{L}$，伸长量与原长之比，没有单位；
- **杨氏模量** $E = \\dfrac{\\sigma}{\\varepsilon}$，在胡克定律成立的范围内，同种材料的各样品都相同。

直径为 $d$ 的金属丝，$A = \\dfrac{\\pi d^{2}}{4}$，且 $\\varepsilon = \\dfrac{\\sigma}{E}$。

> **注意。** $\\pi r^2$ 中用半径（直径的一半），并把毫米换算成米。`,
  ),
  generate(rng) {
    const c = rng.cycle(wireCases);
    const F = n(c.F);
    const d = n(c.d);
    const A = area(d);
    const stress = F.div(A);
    const E = n(c.E);
    if (c.ask === "stress") {
      return quantityProblem({
        prompt: t(
          `${c.what.en} of diameter $${qty(d, "mm")}$ hangs a load of $${qty(F, "N")}$. Find the tensile stress in it.`,
          `直径 $${qty(d, "mm")}$ 的${c.what["zh-CN"].replace(/^一根/, "")}挂着 $${qty(F, "N")}$ 的重物。求其中的拉应力。`,
        ),
        answer: stress,
        unit: "Pa",
        sigFigs: 3,
        mistakes: [
          { value: stress.div(n(4)), why: t("Use the radius, half the diameter.", "要用半径，即直径的一半。") },
          { value: F.div(d.pow(2)), why: t("Divide by the area in square metres, πd²/4.", "要除以面积 πd²/4，单位换成平方米。") },
        ],
        solution: withCheck(
          t(
            `$A = \\dfrac{\\pi d^2}{4} = \\dfrac{\\pi \\times (${show(d.div(n(1000)))})^2}{4} = ${show(A, 3)}\\ \\mathrm{m^2}$, so $\\sigma = \\dfrac{F}{A} = ${qty(stress, "Pa", 3)}$.`,
            `$A = \\dfrac{\\pi d^2}{4} = \\dfrac{\\pi \\times (${show(d.div(n(1000)))})^2}{4} = ${show(A, 3)}\\ \\mathrm{m^2}$，所以 $\\sigma = \\dfrac{F}{A} = ${qty(stress, "Pa", 3)}$。`,
          ),
          t("Wires carry stresses of about 10⁷ to 10⁹ Pa. ✓", "金属丝中的应力约为 10⁷ 到 10⁹ Pa。✓"),
        ),
      });
    }
    const strain = stress.div(E);
    return quantityProblem({
      prompt: t(
        `${c.what.en} of diameter $${qty(d, "mm")}$ hangs a load of $${qty(F, "N")}$. Its Young's modulus is $${qty(E, "Pa")}$. Find the tensile strain in it.`,
        `直径 $${qty(d, "mm")}$ 的${c.what["zh-CN"].replace(/^一根/, "")}挂着 $${qty(F, "N")}$ 的重物，杨氏模量为 $${qty(E, "Pa")}$。求其中的拉应变。`,
      ),
      answer: strain,
      unit: "",
      sigFigs: 3,
      mistakes: [
        { value: strain.div(n(4)), why: t("Use the radius, half the diameter.", "要用半径，即直径的一半。") },
        { value: stress.mul(E), why: t("Strain is stress divided by E.", "应变等于应力除以 E。") },
      ],
      solution: withCheck(
        t(
          `$\\sigma = \\dfrac{F}{\\pi d^2/4} = ${show(stress, 3)}\\ \\mathrm{Pa}$, so $\\varepsilon = \\dfrac{\\sigma}{E} = \\dfrac{${show(stress, 3)}}{${show(E)}} = ${show(strain, 3)}$.`,
          `$\\sigma = \\dfrac{F}{\\pi d^2/4} = ${show(stress, 3)}\\ \\mathrm{Pa}$，所以 $\\varepsilon = \\dfrac{\\sigma}{E} = \\dfrac{${show(stress, 3)}}{${show(E)}} = ${show(strain, 3)}$。`,
        ),
        t(
          "A small number, well under 0.01, as for metals obeying Hooke's law. ✓",
          "数值很小，远小于 0.01，符合金属在胡克定律范围内的情况。✓",
        ),
      ),
    });
  },
};

const extensionKP: KnowledgePointDef = {
  id: "extension-from-youngs-modulus",
  title: t("Extension from Young's modulus", "由杨氏模量求伸长量"),
  explanation: t(
    `Putting $\\sigma = F/A$ and $\\varepsilon = \\Delta L/L$ into $E = \\sigma/\\varepsilon$:

$$\\Delta L = \\frac{FL}{AE}.$$

A long, thin wire of a soft material stretches most. Compared with Hooke's law, the wire's stiffness is $k = \\dfrac{EA}{L}$.

> **Watch out.** Convert the diameter to metres before squaring, and give the extension in the unit asked.`,
    `把 $\\sigma = F/A$ 和 $\\varepsilon = \\Delta L/L$ 代入 $E = \\sigma/\\varepsilon$：

$$\\Delta L = \\frac{FL}{AE}。$$

又长又细、模量又小的金属丝伸长最多。与胡克定律比较，金属丝的劲度系数 $k = \\dfrac{EA}{L}$。

> **注意。** 先把直径换算成米再平方，并按要求的单位给出伸长量。`,
  ),
  generate(rng) {
    const c = rng.cycle(wireCases);
    const F = n(c.F);
    const d = n(c.d);
    const L = n(c.L);
    const E = n(c.E);
    const A = area(d);
    const dl = F.mul(L).div(A.mul(E)).mul(n(1000));
    return quantityProblem({
      prompt: t(
        `${c.what.en} is $${qty(L, "m")}$ long and $${qty(d, "mm")}$ in diameter, with Young's modulus $${qty(E, "Pa")}$. By how many millimetres does it stretch under a tension of $${qty(F, "N")}$?`,
        `${c.what["zh-CN"]}长 $${qty(L, "m")}$，直径 $${qty(d, "mm")}$，杨氏模量为 $${qty(E, "Pa")}$。在 $${qty(F, "N")}$ 的拉力下，它伸长多少毫米？`,
      ),
      answer: dl,
      unit: "mm",
      sigFigs: 3,
      mistakes: [
        { value: dl.div(n(4)), why: t("Use the radius, half the diameter, in πr².", "πr² 中要用半径，即直径的一半。") },
        { value: dl.div(L), why: t("Multiply by the length L too.", "还要乘长度 L。") },
      ],
      solution: withCheck(
        t(
          `$A = \\dfrac{\\pi d^2}{4} = ${show(A, 3)}\\ \\mathrm{m^2}$, so $\\Delta L = \\dfrac{FL}{AE} = \\dfrac{${show(F)} \\times ${show(L)}}{${show(A, 3)} \\times ${show(E)}} = ${qty(dl, "mm", 3)}$.`,
          `$A = \\dfrac{\\pi d^2}{4} = ${show(A, 3)}\\ \\mathrm{m^2}$，所以 $\\Delta L = \\dfrac{FL}{AE} = \\dfrac{${show(F)} \\times ${show(L)}}{${show(A, 3)} \\times ${show(E)}} = ${qty(dl, "mm", 3)}$。`,
        ),
        t("A small stretch for a metal wire. ✓", "金属丝的伸长量很小。✓"),
      ),
    });
  },
};

const modulusCases: readonly { e: number; s: number }[] = [
  { e: 1, s: 2 },
  { e: 2, s: 3 },
  { e: 2, s: 1.4 },
  { e: 4, s: 4 },
  { e: 3, s: 3.6 },
  { e: 2, s: 1.6 },
  { e: 1, s: 0.9 },
  { e: 4, s: 2.4 },
  { e: 3, s: 5.4 },
  { e: 2, s: 2.2 },
  { e: 4, s: 5.2 },
  { e: 3, s: 1.5 },
];

const modulusKP: KnowledgePointDef = {
  id: "youngs-modulus-from-a-graph",
  title: t("Young's modulus from a stress–strain graph", "由应力—应变图像求杨氏模量"),
  explanation: t(
    `On a graph of stress against strain, the first part is a straight line through the origin: Hooke's law holds. Its **slope** is Young's modulus,

$$E = \\frac{\\sigma}{\\varepsilon}.$$

Beyond the **limit of proportionality** the graph curves; past the elastic limit the material no longer returns to its length when unloaded.

> **Watch out.** Read the powers of ten on the axes: with $\\sigma$ in $10^{8}\\ \\mathrm{Pa}$ and $\\varepsilon$ in $10^{-3}$, divide and multiply by $10^{11}$.`,
    `在应力—应变图像上，开始一段是过原点的直线：胡克定律成立。它的**斜率**就是杨氏模量：

$$E = \\frac{\\sigma}{\\varepsilon}。$$

超过**比例极限**后图像弯曲；超过弹性限度后，卸载时材料不再恢复原长。

> **注意。** 注意坐标轴上的 10 的幂：$\\sigma$ 以 $10^{8}\\ \\mathrm{Pa}$ 为单位、$\\varepsilon$ 以 $10^{-3}$ 为单位时，相除后要乘 $10^{11}$。`,
  ),
  generate(rng) {
    const c = rng.cycle(modulusCases);
    const E = n(c.s).div(n(c.e)).mul(n("1e11"));
    const bend: Pt[] = [
      [0, 0],
      [c.e, c.s],
      [c.e + 0.5, c.s * 1.06],
      [c.e + 1, c.s * 1.09],
      [c.e + 1.5, c.s * 1.1],
    ];
    const figure = fig(
      graph({ xMax: 6, xStep: 1, yMin: 0, yMax: 6.5, yStep: 1, xName: "ε/10⁻³", yName: "σ/(10⁸ Pa)" }, [
        { kind: "line", points: bend, accent: true },
        { kind: "guide", at: [c.e, c.s] },
        { kind: "point", at: [c.e, c.s], label: "P", dir: "nw" },
      ]),
      `A stress–strain graph, stress σ in units of 10⁸ Pa against strain ε in units of 10⁻³: a straight line from the origin to P at ε = ${c.e} × 10⁻³, σ = ${c.s} × 10⁸ Pa, then curving and flattening.`,
      `应力—应变图像，应力 σ 以 10⁸ Pa 为单位，应变 ε 以 10⁻³ 为单位：从原点到 P（ε = ${c.e} × 10⁻³，σ = ${c.s} × 10⁸ Pa）为直线，之后弯曲变平。`,
    );
    return {
      ...quantityProblem({
        prompt: t(
          `The graph shows stress against strain for a wire. The straight part ends at P, where $\\varepsilon = ${c.e} \\times 10^{-3}$ and $\\sigma = ${c.s} \\times 10^{8}\\ \\mathrm{Pa}$. Find the Young's modulus of the wire.`,
          `图像表示某金属丝的应力与应变的关系，直线部分终止于 P 点，此时 $\\varepsilon = ${c.e} \\times 10^{-3}$，$\\sigma = ${c.s} \\times 10^{8}\\ \\mathrm{Pa}$。求金属丝的杨氏模量。`,
        ),
        answer: E,
        unit: "Pa",
        sigFigs: 2,
        mistakes: [
          {
            value: n(c.s).div(n(c.e)).mul(n("1e8")),
            why: t("Strain is in units of 10⁻³: divide by that too.", "应变以 10⁻³ 为单位，也要计入。"),
          },
          {
            value: n(c.e).div(n(c.s)).mul(n("1e-11")),
            why: t("E is stress over strain, not strain over stress.", "E 是应力除以应变，不是应变除以应力。"),
          },
        ],
        solution: withCheck(
          t(
            `$E = \\dfrac{\\sigma}{\\varepsilon} = \\dfrac{${c.s} \\times 10^{8}}{${c.e} \\times 10^{-3}} = ${qty(E, "Pa", 2)}$.`,
            `$E = \\dfrac{\\sigma}{\\varepsilon} = \\dfrac{${c.s} \\times 10^{8}}{${c.e} \\times 10^{-3}} = ${qty(E, "Pa", 2)}$。`,
          ),
          t("Metals have E of about 10¹⁰ to 10¹¹ Pa. ✓", "金属的杨氏模量约为 10¹⁰ 到 10¹¹ Pa。✓"),
        ),
      }),
      figure,
    };
  },
};

/** stressStrainAndYoungsModulus teaches tensile stress and strain, Young's modulus, extension, and stress–strain graphs. */
export const stressStrainAndYoungsModulus: TopicDef = {
  id: "stress-strain-and-youngs-modulus",
  title: t("Stress, Strain and Young's Modulus", "应力、应变与杨氏模量"),
  summary: t(
    "Find tensile stress F/A and strain ΔL/L, use Young's modulus to find a wire's extension FL/(AE), and read the modulus from a stress–strain graph.",
    "求拉应力 F/A 和拉应变 ΔL/L，用杨氏模量求金属丝的伸长量 FL/(AE)，并从应力—应变图像读出杨氏模量。",
  ),
  strand: "mechanics",
  prerequisites: ["hookes-law"],
  encompasses: [],
  intro: t(
    `A thick steel cable and a thin steel wire obey Hooke's law with very different stiffnesses, yet they are made of the same steel. What belongs to the steel itself?

Dividing the force by the area gives the **stress**; dividing the stretch by the length gives the **strain**. Their ratio, **Young's modulus**, is a property of the material alone: about $2 \\times 10^{11}\\ \\mathrm{Pa}$ for steel, whatever the shape of the sample.

In this lesson we use stress, strain and Young's modulus.`,
    `粗钢缆和细钢丝都遵守胡克定律，劲度系数却相差悬殊，而它们用的是同一种钢。那么，什么才是钢本身的性质？

力除以面积得到**应力**，伸长量除以原长得到**应变**。二者之比**杨氏模量**只由材料决定：钢约为 $2 \\times 10^{11}\\ \\mathrm{Pa}$，与样品的形状无关。

这节课运用应力、应变和杨氏模量。`,
  ),
  knowledgePoints: [stressStrainKP, extensionKP, modulusKP],
};

// Impulse by integration

const impulseCases: readonly { a: number; b: number; T: string }[] = [
  { a: 60, b: 0, T: "0.5" },
  { a: 0, b: 300, T: "0.2" },
  { a: 40, b: -20, T: "2" },
  { a: 100, b: 50, T: "1" },
  { a: 200, b: -400, T: "0.5" },
  { a: 8, b: 3, T: "3" },
  { a: 0, b: 12, T: "2.5" },
  { a: 1000, b: -5000, T: "0.2" },
  { a: 30, b: 6, T: "1.5" },
  { a: 500, b: 0, T: "0.1" },
  { a: 15, b: -2, T: "4" },
  { a: 2000, b: -20000, T: "0.1" },
];

const impulsePolyKP: KnowledgePointDef = {
  id: "impulse-of-a-varying-force",
  title: t("The impulse of a varying force", "变力的冲量"),
  explanation: t(
    `When a force changes during an impact, its **impulse** is the integral

$$J = \\int_{t_1}^{t_2} F\\,dt,$$

the area under the $F$–$t$ graph. For $F = at + bt^{2}$ from 0 to $T$: $J = \\tfrac12 aT^{2} + \\tfrac13 bT^{3}$.

> **Watch out.** Multiplying the final force by the time is right only for a constant force.`,
    `碰撞过程中力在变化时，它的**冲量**是积分

$$J = \\int_{t_1}^{t_2} F\\,dt，$$

即 $F$–$t$ 图像下的面积。若 $F = at + bt^{2}$，从 0 到 $T$：$J = \\tfrac12 aT^{2} + \\tfrac13 bT^{3}$。

> **注意。** 用末时刻的力乘时间只适用于恒力。`,
  ),
  generate(rng) {
    const c = rng.cycle(impulseCases);
    const T = n(c.T);
    const terms = [
      [c.b, 2],
      [c.a, 1],
    ] as const;
    const J = n(c.a)
      .mul(T.pow(2))
      .div(n(2))
      .add(n(c.b).mul(T.pow(3)).div(n(3)));
    return quantityProblem({
      prompt: t(
        `A force $F = ${poly(terms)}$, with $F$ in newtons and $t$ in seconds, acts on a body from $t = 0$ to $t = ${show(T)}\\ \\mathrm{s}$. Find its impulse.`,
        `力 $F = ${poly(terms)}$（$F$ 的单位是牛顿，$t$ 的单位是秒）从 $t = 0$ 到 $t = ${show(T)}\\ \\mathrm{s}$ 作用在物体上。求它的冲量。`,
      ),
      answer: J,
      unit: "N·s",
      sigFigs: 3,
      mistakes: [
        { value: evaluate(terms, T).mul(T), why: t("The force changes: integrate, not multiply.", "力在变化，要积分而不是相乘。") },
        {
          value: n(c.a)
            .mul(T.pow(2))
            .add(n(c.b).mul(T.pow(3))),
          why: t("Divide by n + 1 when integrating tⁿ.", "对 tⁿ 积分要除以 n + 1。"),
        },
      ],
      solution: withCheck(
        t(
          `$J = \\int_0^{${show(T)}} (${poly(terms)})\\,dt = \\left[${antiderivative(terms)}\\right]_0^{${show(T)}} = ${qty(J, "N·s", 3)}$.`,
          `$J = \\int_0^{${show(T)}} (${poly(terms)})\\,dt = \\left[${antiderivative(terms)}\\right]_0^{${show(T)}} = ${qty(J, "N·s", 3)}$。`,
        ),
        t("Newtons times seconds give N·s, the unit of momentum. ✓", "牛顿乘秒得 N·s，即动量的单位。✓"),
      ),
    });
  },
};

const pushCases: readonly { what: Text; m: string; k: string; T: string }[] = [
  { what: t("A cart", "一辆小车"), m: "2", k: "6", T: "2" },
  { what: t("A puck on ice", "冰面上的冰球"), m: "0.17", k: "30", T: "0.3" },
  { what: t("A trolley", "一辆手推车"), m: "5", k: "1.5", T: "4" },
  { what: t("A small boat", "一条小船"), m: "120", k: "9", T: "5" },
  { what: t("A ball on a smooth floor", "光滑地面上的球"), m: "0.5", k: "12", T: "1" },
  { what: t("A cart", "一辆小车"), m: "3", k: "0.6", T: "6" },
  { what: t("A sled on ice", "冰面上的雪橇"), m: "20", k: "4", T: "3" },
  { what: t("A glider on an air track", "气垫导轨上的滑块"), m: "0.2", k: "0.15", T: "2" },
  { what: t("A trolley", "一辆手推车"), m: "8", k: "2", T: "3.5" },
  { what: t("A probe in space", "太空中的探测器"), m: "500", k: "0.8", T: "20" },
  { what: t("A cart", "一辆小车"), m: "1.5", k: "18", T: "0.5" },
  { what: t("A puck on ice", "冰面上的冰球"), m: "0.16", k: "200", T: "0.1" },
];

const pushKP: KnowledgePointDef = {
  id: "speed-from-a-varying-force",
  title: t("Speed from a varying force", "由变力求速度"),
  explanation: t(
    `The impulse–momentum theorem holds for any force: $\\int F\\,dt = \\Delta p = m\\Delta v$. So a body at rest pushed by $F(t)$ reaches

$$v = \\frac{1}{m}\\int_0^T F\\,dt.$$

For $F = kt^{2}$: $\\int_0^T kt^{2}\\,dt = \\tfrac13 kT^{3}$, and $v = \\dfrac{kT^{3}}{3m}$.

> **Watch out.** Integrate the force first; $F(T)/m$ is the acceleration at the end, not the speed.`,
    `冲量—动量定理对任何力都成立：$\\int F\\,dt = \\Delta p = m\\Delta v$。所以静止物体在力 $F(t)$ 作用下达到的速度为

$$v = \\frac{1}{m}\\int_0^T F\\,dt。$$

若 $F = kt^{2}$，$\\int_0^T kt^{2}\\,dt = \\tfrac13 kT^{3}$，所以 $v = \\dfrac{kT^{3}}{3m}$。

> **注意。** 要先对力积分；$F(T)/m$ 是末时刻的加速度，不是速度。`,
  ),
  generate(rng) {
    const c = rng.cycle(pushCases);
    const m = n(c.m);
    const k = n(c.k);
    const T = n(c.T);
    const J = k.mul(T.pow(3)).div(n(3));
    const v = J.div(m);
    return quantityProblem({
      prompt: t(
        `${c.what.en} of mass $${qty(m, "kg")}$ starts at rest and is pushed by a force $F = kt^{2}$, with $k = ${qty(k, "N/s^2")}$, for $${qty(T, "s")}$, with no friction. How fast is it moving at the end?`,
        `质量为 $${qty(m, "kg")}$ 的${c.what["zh-CN"].replace(/^一(辆|条|个)/, "")}从静止开始，在力 $F = kt^{2}$（$k = ${qty(k, "N/s^2")}$）作用下运动 $${qty(T, "s")}$，不计摩擦。最后它的速度是多少？`,
      ),
      answer: v,
      unit: "m/s",
      sigFigs: 3,
      mistakes: [
        { value: k.mul(T.pow(3)).div(m), why: t("Integrating t² gives t³/3.", "对 t² 积分得 t³/3。") },
        { value: k.mul(T.pow(2)).mul(T).div(m), why: t("The force changes: integrate it over time.", "力在变化，要对时间积分。") },
        { value: J, why: t("That is the impulse; divide by the mass.", "这是冲量，还要除以质量。") },
      ],
      solution: withCheck(
        t(
          `$J = \\int_0^{${show(T)}} ${show(k)}t^2\\,dt = \\dfrac{${show(k)} \\times ${show(T)}^3}{3} = ${show(J, 4)}\\ \\mathrm{N \\cdot s}$, so $v = \\dfrac{J}{m} = ${qty(v, "m/s", 3)}$.`,
          `$J = \\int_0^{${show(T)}} ${show(k)}t^2\\,dt = \\dfrac{${show(k)} \\times ${show(T)}^3}{3} = ${show(J, 4)}\\ \\mathrm{N \\cdot s}$，所以 $v = \\dfrac{J}{m} = ${qty(v, "m/s", 3)}$。`,
        ),
        t("Momentum gained equals the impulse. ✓", "动量的增量等于冲量。✓"),
      ),
    });
  },
};

const pulseCases: readonly { f: number; T: number; what: Text }[] = [
  { f: 3, T: 6, what: t("a bat hitting a ball", "球棒击球") },
  { f: 4, T: 6, what: t("a racket hitting a ball", "球拍击球") },
  { f: 6, T: 5, what: t("a hammer striking a nail", "锤子敲钉子") },
  { f: 2, T: 6, what: t("a foot kicking a ball", "脚踢球") },
  { f: 5, T: 3, what: t("a golf club hitting a ball", "高尔夫球杆击球") },
  { f: 4, T: 9, what: t("a ball bouncing off a wall", "球撞墙反弹") },
  { f: 6, T: 8, what: t("a car bumper in a slow collision", "汽车保险杠在低速碰撞中") },
  { f: 3, T: 7, what: t("a fist hitting a punchbag", "拳头击打沙袋") },
  { f: 5, T: 9, what: t("a football hitting a goalpost", "足球撞到门柱") },
  { f: 6, T: 7, what: t("a hockey stick hitting a puck", "曲棍球杆击球") },
  { f: 6, T: 10, what: t("a crash-test dummy meeting an airbag", "碰撞测试假人撞上安全气囊") },
  { f: 2, T: 3, what: t("a tennis ball hitting the ground", "网球落地") },
];

const pulseKP: KnowledgePointDef = {
  id: "impulse-from-a-force-time-graph",
  title: t("Impulse from a force–time graph", "由力—时间图像求冲量"),
  explanation: t(
    `In a real impact the force rises from zero to a peak and falls back. A simple model is a parabola, $F = ct(T - t)$, with peak $F_{\\max} = \\tfrac14 cT^{2}$ at the middle. Its impulse is

$$J = \\int_0^T ct(T - t)\\,dt = \\frac{cT^{3}}{6} = \\tfrac23 F_{\\max}T.$$

> **Watch out.** The peak force times the time is too much, and a triangle's $\\tfrac12 F_{\\max}T$ too little: the parabola is fuller than a triangle.`,
    `真实的碰撞中，力从零上升到峰值再降回零。一个简单的模型是抛物线 $F = ct(T - t)$，峰值 $F_{\\max} = \\tfrac14 cT^{2}$ 出现在中间时刻。它的冲量为

$$J = \\int_0^T ct(T - t)\\,dt = \\frac{cT^{3}}{6} = \\tfrac23 F_{\\max}T。$$

> **注意。** 峰值力乘时间会算多，按三角形算的 $\\tfrac12 F_{\\max}T$ 又算少了：抛物线比三角形更“饱满”。`,
  ),
  generate(rng) {
    const c = rng.cycle(pulseCases);
    const J = n(2).mul(n(c.f)).mul(n(c.T)).div(n(3));
    const pts: Pt[] = [];
    for (let i = 0; i <= 40; i++) {
      const s = (c.T * i) / 40;
      pts.push([Math.round(s * 1000) / 1000, Math.round(((4 * c.f * s * (c.T - s)) / (c.T * c.T)) * 1000) / 1000]);
    }
    const figure = fig(
      graph({ xMax: 11, xStep: 1, yMin: 0, yMax: 7, yStep: 1, xName: "t/ms", yName: "F/kN" }, [
        { kind: "area", points: pts },
        { kind: "line", points: pts, accent: true },
        { kind: "guide", at: [c.T / 2, c.f] },
      ]),
      `A force–time graph, force F in kilonewtons against time t in milliseconds: a parabola rising from zero at t = 0 to a peak of ${c.f} kN at t = ${c.T / 2} ms and falling back to zero at t = ${c.T} ms, with the area under it shaded.`,
      `力—时间图像，力 F 以千牛为单位，时间 t 以毫秒为单位：抛物线从 t = 0 时的零上升到 t = ${c.T / 2} ms 时的峰值 ${c.f} kN，在 t = ${c.T} ms 时回到零，图像下方的面积涂有阴影。`,
    );
    return {
      ...quantityProblem({
        prompt: t(
          `The graph shows the force during ${c.what.en}, a parabola from $t = 0$ to $t = ${c.T}\\ \\mathrm{ms}$ with a peak of $${c.f}\\ \\mathrm{kN}$. Find the impulse of the force.`,
          `图像表示${c.what["zh-CN"]}过程中的力，是从 $t = 0$ 到 $t = ${c.T}\\ \\mathrm{ms}$ 的抛物线，峰值为 $${c.f}\\ \\mathrm{kN}$。求这个力的冲量。`,
        ),
        answer: J,
        unit: "N·s",
        sigFigs: 3,
        mistakes: [
          { value: n(c.f * c.T), why: t("The peak force acts only for an instant.", "峰值力只持续一瞬间。") },
          {
            value: n(c.f * c.T).div(n(2)),
            why: t("A parabola holds more area than a triangle: 2/3, not 1/2.", "抛物线下的面积比三角形大：是 2/3，不是 1/2。"),
          },
        ],
        solution: withCheck(
          t(
            `$J = \\tfrac23 F_{\\max}T = \\tfrac23 \\times ${c.f} \\times 10^{3}\\ \\mathrm{N} \\times ${c.T} \\times 10^{-3}\\ \\mathrm{s} = ${qty(J, "N·s", 3)}$.`,
            `$J = \\tfrac23 F_{\\max}T = \\tfrac23 \\times ${c.f} \\times 10^{3}\\ \\mathrm{N} \\times ${c.T} \\times 10^{-3}\\ \\mathrm{s} = ${qty(J, "N·s", 3)}$。`,
          ),
          t("Between the triangle's ½F_max·T and the rectangle's F_max·T. ✓", "介于三角形的 ½F_max·T 与矩形的 F_max·T 之间。✓"),
        ),
      }),
      figure,
    };
  },
};

/** impulseByIntegration teaches impulse as ∫F dt for forces that change in time, from formulas and from force–time graphs. */
export const impulseByIntegration: TopicDef = {
  id: "impulse-by-integration",
  title: t("Impulse by Integration", "用积分求冲量"),
  summary: t(
    "Find the impulse of a force that varies in time as J = ∫F dt, use it to find a change of speed, and find the impulse of a parabolic force–time pulse as ⅔F_max·T.",
    "用 J = ∫F dt 求随时间变化的力的冲量，由此求速度的变化，并用 ⅔F_max·T 求抛物线形力脉冲的冲量。",
  ),
  strand: "mechanics",
  prerequisites: ["impulse", "work-by-a-variable-force"],
  encompasses: [{ topic: "impulse", weight: 0.2 }],
  intro: t(
    `When a bat meets a ball, the force rises from nothing to several kilonewtons and back again in a few milliseconds. No single force times the time gives the impulse.

As with work along a path, cut the time into tiny steps $dt$ and add up $F\\,dt$: the impulse is $\\int F\\,dt$, the area under the force–time graph, and it equals the change of momentum whatever the shape of the force.

In this lesson we integrate forces over time.`,
    `球棒击球时，力在几毫秒内从零增大到几千牛，又降回零。没有哪个单一的力乘时间能得到冲量。

和沿路径求功一样，把时间分成许多小段 $dt$，把 $F\\,dt$ 加起来：冲量就是 $\\int F\\,dt$，即力—时间图像下的面积；无论力怎样变化，它都等于动量的变化量。

这节课对力关于时间积分。`,
  ),
  knowledgePoints: [impulsePolyKP, pushKP, pulseKP],
};
