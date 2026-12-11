import type { Figure, KnowledgePointDef, Problem, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { Q } from "@ga/subject-math";
import { graph, qty, quantityProblem, show, toQ } from "@ga/subject-physics";
import type { Case, Category } from "./sound.ts";
import { classify, withCheck } from "./sound.ts";

/** fig pairs an SVG with its alt text in both languages. */
const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });
/** num reads a floating-point result as an exact Q to eight significant figures, so that tiny and huge values survive. */
const num = (x: number): Q => toQ(String(Number(x.toPrecision(8))));
const sh = (x: number, digits = 3): string => show(num(x), digits);
const qv = (x: number, unit: string, digits = 3): string => qty(num(x), unit, digits);
/** rad converts degrees to radians. */
const rad = (deg: number): number => (deg * Math.PI) / 180;

/** g is the acceleration of free fall in m/s². */
const g = 9.8;
const takeG = t("Take $g = 9.8\\ \\mathrm{m/s^2}$.", "取 $g = 9.8\\ \\mathrm{m/s^2}$。");
/** G is the gravitational constant in N·m²/kg². */
const G = 6.674e-11;
/** KE2 is e²/4πε₀ in MeV·fm. */
const KE2 = 1.44;

/** Miss is a likely wrong value with what went wrong. */
interface Miss {
  readonly x: number;
  readonly why: Text;
}
const miss = (x: number, en: string, zh: string): Miss => ({ x, why: t(en, zh) });

/** Worked is one worked quantity problem: its prompt, answer, likely mistakes, the reasoning and the check. */
interface Worked {
  readonly prompt: Text;
  readonly answer: number;
  readonly unit: string;
  readonly mistakes?: readonly Miss[];
  readonly reason: Text;
  readonly check: Text;
}

/** apart tells whether two values differ by more than a thousandth, so that a mistake never equals the answer. */
const apart = (a: number, b: number): boolean => Math.abs(a - b) > 1e-3 * Math.max(Math.abs(a), Math.abs(b));

/** quantityKP makes a knowledge point that works the case the seed selects into a quantity problem. */
const quantityKP = <C>(
  id: string,
  title: Text,
  explanation: Text,
  cases: readonly C[],
  build: (c: C) => Worked,
  figures?: readonly Figure[],
): KnowledgePointDef => ({
  id,
  title,
  explanation,
  ...(figures && { figures }),
  generate(rng): Problem {
    const w = build(rng.cycle(cases));
    const kept: Miss[] = [];
    for (const m of w.mistakes ?? []) {
      if (Number.isFinite(m.x) && apart(m.x, w.answer) && kept.every((k) => apart(k.x, m.x))) kept.push(m);
    }
    return quantityProblem({
      prompt: w.prompt,
      answer: num(w.answer),
      unit: w.unit,
      ...(kept.length > 0 && { mistakes: kept.map((m) => ({ value: num(m.x), why: m.why })) }),
      solution: withCheck(w.reason, w.check),
    });
  },
});

/** withT appends a sentence in both languages to a prompt. */
const withT = (a: Text, b: Text): Text => t(`${a.en} ${b.en}`, `${a["zh-CN"]}${b["zh-CN"]}`);

/** sample lists points of a function from x0 to xMax for a graph. */
const sample = (f: (x: number) => number, xMax: number, n = 400, x0 = 0): [number, number][] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const x = x0 + ((xMax - x0) * i) / n;
    return [x, f(x)];
  });

const r2 = (x: number) => Math.round(x * 100) / 100;
const svgText = (x: number, y: number, s: string, anchor = "middle") =>
  `<text x="${r2(x)}" y="${r2(y)}" stroke="none" fill="currentColor" text-anchor="${anchor}">${s}</text>`;
const svgOpen = (w: number, h: number) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" font-size="13" text-anchor="middle">`;
/** polyline joins points into an SVG polyline. */
const polyline = (pts: readonly (readonly [number, number])[], extra = ""): string =>
  `<polyline points="${pts.map(([x, y]) => `${r2(x)},${r2(y)}`).join(" ")}"${extra}/>`;
// The driven damped pendulum

const pendulumIntro = {
  en: `A pendulum of length $L$ and mass $m$, with a damping force $-bv$ and a horizontal driving force $F_0\\cos\\omega t$ on the bob, obeys

$$\\ddot\\phi + 2\\beta\\dot\\phi + \\omega_0^2\\sin\\phi = \\gamma\\,\\omega_0^2\\cos\\omega t, \\qquad \\omega_0 = \\sqrt{g/L}, \\quad 2\\beta = \\frac bm, \\quad \\gamma = \\frac{F_0}{mg}.$$

The **drive strength** $\\gamma$ compares the drive with the weight. Because of $\\sin\\phi$ the equation is **nonlinear**: for small $\\gamma$ the motion is the familiar sinusoidal response, but as $\\gamma$ approaches and passes $1$ the pendulum can respond with period two, three or more drive periods, or never repeat at all.`,
  zh: `长 $L$、质量 $m$ 的单摆，受阻尼力 $-bv$ 和作用在摆球上的水平驱动力 $F_0\\cos\\omega t$，满足

$$\\ddot\\phi + 2\\beta\\dot\\phi + \\omega_0^2\\sin\\phi = \\gamma\\,\\omega_0^2\\cos\\omega t, \\qquad \\omega_0 = \\sqrt{g/L}, \\quad 2\\beta = \\frac bm, \\quad \\gamma = \\frac{F_0}{mg}$$

**驱动强度** $\\gamma$ 把驱动力与重力相比。由于 $\\sin\\phi$，方程是**非线性**的：$\\gamma$ 小时运动是熟悉的正弦响应；当 $\\gamma$ 接近并超过 $1$ 时，单摆的响应周期可以是驱动周期的二倍、三倍或更多，甚至永不重复。`,
};

const driveCases: readonly { m: number; F: number; L: number }[] = [
  { m: 0.5, F: 0.98, L: 1 },
  { m: 0.2, F: 2.09, L: 0.5 },
  { m: 1, F: 8.82, L: 0.8 },
  { m: 0.3, F: 3.12, L: 1.2 },
  { m: 2, F: 21.1, L: 0.6 },
  { m: 0.1, F: 1.08, L: 0.4 },
  { m: 0.4, F: 4.33, L: 1.5 },
  { m: 0.25, F: 0.49, L: 0.9 },
  { m: 1.5, F: 22.1, L: 2 },
  { m: 0.8, F: 8.45, L: 0.7 },
  { m: 0.6, F: 1.76, L: 1.1 },
  { m: 0.05, F: 0.53, L: 0.3 },
];

const driveKP = quantityKP(
  "drive-strength-of-a-pendulum",
  t("The drive strength of a pendulum", "单摆的驱动强度"),
  t(
    `${pendulumIntro.en}

Dividing the equation $mL\\ddot\\phi = -bL\\dot\\phi - mg\\sin\\phi + F_0\\cos\\omega t$ by $mL$ gives the form above, so

$$\\gamma = \\frac{F_0}{mg}$$

does not depend on $L$. In Taylor's numerical experiments, $\\gamma = 0.2$ gives a gentle sinusoidal response, $\\gamma = 1.073$ a response of period two, and $\\gamma = 1.105$ chaos.

> **Watch out.** $\\gamma$ is a ratio of forces, a pure number; the length of the pendulum cancels.`,
    `${pendulumIntro.zh}

把方程 $mL\\ddot\\phi = -bL\\dot\\phi - mg\\sin\\phi + F_0\\cos\\omega t$ 除以 $mL$ 就得到上面的形式，所以

$$\\gamma = \\frac{F_0}{mg}$$

与 $L$ 无关。在泰勒的数值实验中，$\\gamma = 0.2$ 给出平缓的正弦响应，$\\gamma = 1.073$ 给出周期二的响应，$\\gamma = 1.105$ 给出混沌。

> **注意。** $\\gamma$ 是两个力之比，是纯数；摆长被消去了。`,
  ),
  driveCases,
  ({ m, F, L }) => {
    const gam = F / (m * g);
    return {
      prompt: withT(
        t(
          `A pendulum bob of mass $${m}\\ \\mathrm{kg}$ on a string of length $${L}\\ \\mathrm{m}$ is pushed by a horizontal force $F_0\\cos\\omega t$ with $F_0 = ${F}\\ \\mathrm{N}$. Find the drive strength $\\gamma$.`,
          `质量 $${m}\\ \\mathrm{kg}$ 的摆球挂在长 $${L}\\ \\mathrm{m}$ 的线上，受水平力 $F_0\\cos\\omega t$ 推动，$F_0 = ${F}\\ \\mathrm{N}$。求驱动强度 $\\gamma$。`,
        ),
        takeG,
      ),
      answer: gam,
      unit: "",
      mistakes: [
        miss(F / m, "Divide by the weight mg, not by the mass.", "要除以重力 mg，而不是质量。"),
        miss((m * g) / F, "γ is the drive over the weight, F₀/mg.", "γ 是驱动力除以重力，F₀/mg。"),
        miss((F * L) / (m * g), "The length cancels: γ = F₀/mg.", "摆长被消去：γ = F₀/mg。"),
      ],
      reason: t(
        `The weight is $mg = ${m} \\times 9.8 = ${sh(m * g)}\\ \\mathrm{N}$, so $\\gamma = \\dfrac{F_0}{mg} = \\dfrac{${F}}{${sh(m * g)}} = ${qv(gam, "")}$.`,
        `重力为 $mg = ${m} \\times 9.8 = ${sh(m * g)}\\ \\mathrm{N}$，所以 $\\gamma = \\dfrac{F_0}{mg} = \\dfrac{${F}}{${sh(m * g)}} = ${qv(gam, "")}$。`,
      ),
      check: t(
        gam < 1
          ? `The drive is weaker than the weight, so it could not hold the pendulum out horizontally; with $\\gamma = ${sh(gam)}$ we expect ${gam < 0.5 ? "a nearly linear response" : "a clearly nonlinear but possibly regular response"}. ✓`
          : `The drive exceeds the weight, the range where period doubling and chaos appear. ✓`,
        gam < 1
          ? `驱动力小于重力，无法把单摆托到水平；$\\gamma = ${sh(gam)}$ 时预期${gam < 0.5 ? "近似线性的响应" : "明显非线性但可能规则的响应"}。✓`
          : `驱动力超过重力，正是出现倍周期与混沌的范围。✓`,
      ),
    };
  },
);

const swingCases: readonly { L: number; A: number }[] = [
  { L: 1, A: 30 },
  { L: 0.5, A: 60 },
  { L: 2, A: 45 },
  { L: 0.8, A: 90 },
  { L: 1.5, A: 20 },
  { L: 0.25, A: 75 },
  { L: 3, A: 40 },
  { L: 1.2, A: 100 },
  { L: 0.6, A: 50 },
  { L: 2.5, A: 70 },
  { L: 0.4, A: 35 },
  { L: 1, A: 80 },
];

const swingKP = quantityKP(
  "period-of-a-large-swing",
  t("The period of a large swing", "大幅摆动的周期"),
  t(
    `${pendulumIntro.en}

Even without drive or damping, the nonlinearity shows: a pendulum swinging with amplitude $A$ has period

$$T \\approx T_0\\left(1 + \\frac{A^2}{16} + \\frac{11A^4}{3072}\\right), \\qquad T_0 = 2\\pi\\sqrt{\\frac Lg},$$

with $A$ in radians. A larger swing is slower, because the restoring torque grows as $\\sin\\phi$, less than $\\phi$. So the frequency depends on the amplitude, which is impossible for a linear oscillator.

> **Watch out.** Put $A$ in radians: $30^\\circ = 0.524\\ \\mathrm{rad}$.`,
    `${pendulumIntro.zh}

即使没有驱动和阻尼，非线性也会显现：振幅为 $A$ 的单摆周期为

$$T \\approx T_0\\left(1 + \\frac{A^2}{16} + \\frac{11A^4}{3072}\\right), \\qquad T_0 = 2\\pi\\sqrt{\\frac Lg}，$$

$A$ 用弧度。摆幅越大越慢，因为回复力矩按 $\\sin\\phi$ 增长，小于 $\\phi$。所以频率依赖于振幅，这对线性振子是不可能的。

> **注意。** $A$ 要用弧度：$30^\\circ = 0.524\\ \\mathrm{rad}$。`,
  ),
  swingCases,
  ({ L, A }) => {
    const a = rad(A);
    const T0 = 2 * Math.PI * Math.sqrt(L / g);
    const T = T0 * (1 + (a * a) / 16 + (11 * a ** 4) / 3072);
    return {
      prompt: withT(
        t(
          `A pendulum of length $${L}\\ \\mathrm{m}$ swings with amplitude $${A}^\\circ$. Find its period, keeping the terms in $A^2$ and $A^4$.`,
          `长 $${L}\\ \\mathrm{m}$ 的单摆以 $${A}^\\circ$ 的振幅摆动。保留 $A^2$ 与 $A^4$ 项，求它的周期。`,
        ),
        takeG,
      ),
      answer: T,
      unit: "s",
      mistakes: [
        miss(T0, "That is the small-angle period; a large swing is slower.", "这是小角度周期；大幅摆动更慢。"),
        miss(T0 * (1 + (a * a) / 4), "The correction is A²/16, not A²/4.", "修正是 A²/16，不是 A²/4。"),
        miss(
          T0 * (1 - (a * a) / 16 - (11 * a ** 4) / 3072),
          "A larger swing is slower: the corrections add.",
          "摆幅越大越慢：修正要加上。",
        ),
      ],
      reason: t(
        `$T_0 = 2\\pi\\sqrt{${L}/9.8} = ${sh(T0)}\\ \\mathrm{s}$ and $A = ${sh(a)}\\ \\mathrm{rad}$, so $T = ${sh(T0)} \\times (1 + ${sh((a * a) / 16)} + ${sh((11 * a ** 4) / 3072)}) = ${qv(T, "s")}$.`,
        `$T_0 = 2\\pi\\sqrt{${L}/9.8} = ${sh(T0)}\\ \\mathrm{s}$，$A = ${sh(a)}\\ \\mathrm{rad}$，所以 $T = ${sh(T0)} \\times (1 + ${sh((a * a) / 16)} + ${sh((11 * a ** 4) / 3072)}) = ${qv(T, "s")}$。`,
      ),
      check: t(
        `The swing is $${sh(((T - T0) / T0) * 100, 2)}\\%$ slower than a small one; at $90^\\circ$ the exact figure is $18.0\\%$, so a correction of this size is reasonable. ✓`,
        `这次摆动比小幅摆动慢 $${sh(((T - T0) / T0) * 100, 2)}\\%$；$90^\\circ$ 时精确值为 $18.0\\%$，所以这样大小的修正是合理的。✓`,
      ),
    };
  },
);

type Lin = "linear" | "nonlinear";
const linCategories: Record<Lin, Category> = {
  linear: {
    name: t("Linear: superposition holds", "线性：叠加原理成立"),
    not: t("The unknown or its derivatives appear here in a nonlinear way.", "这里未知函数或其导数以非线性方式出现。"),
  },
  nonlinear: {
    name: t("Nonlinear", "非线性"),
    not: t(
      "Every term here is the unknown or one of its derivatives times a function of time, or a pure function of time.",
      "这里每一项都是未知函数或其导数乘以时间的函数，或者只是时间的函数。",
    ),
  },
};
const linCase = (k: Lin, eq: string, whyEn: string, whyZh: string): Case<Lin> => ({
  q: t(`$${eq}$`, `$${eq}$`),
  k,
  reason: t(`${whyEn} **${k === "linear" ? "Linear" : "Nonlinear"}**.`, `${whyZh}**${k === "linear" ? "线性" : "非线性"}**。`),
});
const linCases: readonly Case<Lin>[] = [
  linCase(
    "linear",
    "\\ddot x + \\omega_0^2x = 0",
    "Each term is $x$ or a derivative, times a constant.",
    "每一项都是 $x$ 或其导数乘以常数。",
  ),
  linCase(
    "nonlinear",
    "\\ddot\\phi + \\omega_0^2\\sin\\phi = 0",
    "$\\sin\\phi$ is not proportional to $\\phi$.",
    "$\\sin\\phi$ 不正比于 $\\phi$。",
  ),
  linCase(
    "linear",
    "\\ddot x + 2\\beta\\dot x + \\omega_0^2x = f_0\\cos\\omega t",
    "The drive depends only on $t$; the rest is linear in $x$.",
    "驱动项只依赖 $t$；其余对 $x$ 是线性的。",
  ),
  linCase("nonlinear", "m\\dot v = mg - cv^2", "Quadratic drag $v^2$ is nonlinear.", "二次阻力 $v^2$ 是非线性的。"),
  linCase("linear", "\\ddot y = -g", "A constant term and a derivative: linear.", "一个常数项和一个导数：线性。"),
  linCase(
    "nonlinear",
    "\\ddot x + \\omega_0^2x + \\epsilon x^3 = 0",
    "The cubic term $x^3$ of this oscillator makes it nonlinear.",
    "这个振子的三次项 $x^3$ 使它成为非线性的。",
  ),
  linCase(
    "linear",
    "\\ddot x + t^2x = 0",
    "A coefficient that depends on $t$ keeps the equation linear in $x$.",
    "依赖 $t$ 的系数仍使方程对 $x$ 线性。",
  ),
  linCase("nonlinear", "\\ddot x + x\\dot x = 0", "The product $x\\dot x$ is nonlinear.", "乘积 $x\\dot x$ 是非线性的。"),
  linCase(
    "linear",
    "\\ddot\\phi + \\frac gL\\phi = 0",
    "The small-angle pendulum is linear in $\\phi$.",
    "小角度单摆对 $\\phi$ 是线性的。",
  ),
  linCase("nonlinear", "\\dot x = rx(1 - x)", "The term $-rx^2$ is nonlinear.", "$-rx^2$ 项是非线性的。"),
  linCase("linear", "\\ddot x + \\dot x + x = e^{-t}", "A forcing $e^{-t}$ depends only on time.", "驱动项 $e^{-t}$ 只依赖时间。"),
  linCase(
    "nonlinear",
    "\\ddot x + |x| = 0",
    "$|x|$ is not proportional to $x$: doubling a solution does not give a solution.",
    "$|x|$ 不正比于 $x$：把解加倍得不到解。",
  ),
];

const linKP: KnowledgePointDef = {
  id: "linear-or-nonlinear",
  title: t("Linear or nonlinear", "线性还是非线性"),
  explanation: t(
    `${pendulumIntro.en}

An equation of motion is **linear** if the unknown $x(t)$ and its derivatives appear only to the first power, multiplied by constants or functions of time. Then the sum of two solutions of the homogeneous equation is again a solution: **superposition** holds, and the response to a drive is proportional to the drive. Any term like $x^2$, $\\sin x$, $x\\dot x$ or $|x|$ makes it **nonlinear**, and superposition fails. Only nonlinear systems can be chaotic.

> **Watch out.** A coefficient or a forcing that depends on time does not make an equation nonlinear; only the way the unknown enters matters.`,
    `${pendulumIntro.zh}

若未知函数 $x(t)$ 及其导数只以一次方出现，乘以常数或时间的函数，运动方程就是**线性**的。这时齐次方程两个解之和仍是解：**叠加原理**成立，对驱动的响应正比于驱动。任何像 $x^2$、$\\sin x$、$x\\dot x$ 或 $|x|$ 的项都使它成为**非线性**的，叠加原理失效。只有非线性系统才可能出现混沌。

> **注意。** 依赖时间的系数或驱动项不会使方程变成非线性；只有未知函数的出现方式才要紧。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      linCategories,
      linCases,
      t("Look at how the unknown and its derivatives enter each term. ✓", "看未知函数及其导数在每一项中如何出现。✓"),
    ),
};

/** drivenDampedPendulum is the topic of the driven damped pendulum: its drive strength and the nonlinearity of large swings. */
export const drivenDampedPendulum: TopicDef = {
  id: "driven-damped-pendulum",
  title: t("The Driven Damped Pendulum", "受驱阻尼单摆"),
  summary: t(
    "Find the drive strength γ = F₀/mg of a driven damped pendulum and the period of a large swing, T₀(1 + A²/16 + …), and tell linear from nonlinear equations of motion.",
    "求受驱阻尼单摆的驱动强度 γ = F₀/mg 与大幅摆动的周期 T₀(1 + A²/16 + …)，并区分线性与非线性运动方程。",
  ),
  strand: "mechanics",
  prerequisites: ["driven-oscillations"],
  encompasses: [],
  intro: t(
    `A pendulum with a push and some friction seems the most ordinary of machines. Yet push it hard enough and its motion can become completely unpredictable.

The culprit is the sine in its equation of motion: the pendulum is nonlinear. This lesson sets up the driven damped pendulum, the model system for chaos, and shows how nonlinearity first appears.

In this lesson we study the driven damped pendulum.`,
    `一个受推动、带点摩擦的单摆，看起来是最普通的装置。可是推得足够用力，它的运动就可能变得完全无法预测。

根源在于运动方程中的正弦：单摆是非线性的。这节课建立受驱阻尼单摆这个研究混沌的模型系统，并说明非线性如何最先显现。

这节课研究受驱阻尼单摆。`,
  ),
  knowledgePoints: [driveKP, swingKP, linKP],
};

// The logistic map

const logisticIntro = {
  en: `The **logistic map**

$$x_{n+1} = f(x_n) = rx_n(1 - x_n), \\qquad 0 \\le x \\le 1, \\quad 0 < r \\le 4,$$

models a population from one generation to the next: it grows by the factor $r$ but is held back by crowding. It is the simplest system that shows the whole route to chaos: a steady state for $r < 3$, then cycles of period $2, 4, 8, \\ldots$, then chaos beyond $r_\\infty = 3.5699$.`,
  zh: `**逻辑斯谛映射**

$$x_{n+1} = f(x_n) = rx_n(1 - x_n), \\qquad 0 \\le x \\le 1, \\quad 0 < r \\le 4$$

描述一代到下一代的种群：按因子 $r$ 增长，但受拥挤限制。它是展示通往混沌全过程的最简单系统：$r < 3$ 时是定态，然后是周期 $2, 4, 8, \\ldots$ 的循环，超过 $r_\\infty = 3.5699$ 后是混沌。`,
};

const logistic = (r: number) => (x: number) => r * x * (1 - x);

/** cobwebFigure draws the logistic map at r = 2.8 with the line y = x and a cobweb from x₀ = 0.1 spiralling into the fixed point. */
const cobwebFigure = (() => {
  const f = logistic(2.8);
  const pts: [number, number][] = [[0.1, 0]];
  let x = 0.1;
  for (let i = 0; i < 12; i++) {
    const y = f(x);
    pts.push([x, y], [y, y]);
    x = y;
  }
  return fig(
    graph({ xMax: 1, xStep: 0.1, yMin: 0, yMax: 1, yStep: 0.1, xName: "xₙ", yName: "xₙ₊₁", xLabelEvery: 5, yLabelEvery: 5 }, [
      { kind: "line", points: sample(f, 1, 200), accent: true },
      {
        kind: "line",
        points: [
          [0, 0],
          [1, 1],
        ],
        dashed: true,
      },
      { kind: "line", points: pts },
      { kind: "point", at: [1 - 1 / 2.8, 1 - 1 / 2.8] },
    ]),
    "A cobweb diagram of the logistic map with r = 2.8: the parabola x_{n+1} = 2.8 x_n(1 − x_n), the dashed line x_{n+1} = x_n, and a staircase path starting at x₀ = 0.1 that bounces between them and spirals into the fixed point x* = 0.643 where they cross.",
    "r = 2.8 时逻辑斯谛映射的蛛网图：抛物线 x_{n+1} = 2.8 x_n(1 − x_n)，虚线 x_{n+1} = x_n，以及从 x₀ = 0.1 出发、在两者之间来回折返并螺旋收敛到交点处不动点 x* = 0.643 的阶梯路径。",
  );
})();

const iterCases: readonly { r: number; x0: number }[] = [
  { r: 2.5, x0: 0.1 },
  { r: 3.2, x0: 0.2 },
  { r: 3.9, x0: 0.3 },
  { r: 2.8, x0: 0.6 },
  { r: 3.5, x0: 0.4 },
  { r: 4, x0: 0.15 },
  { r: 1.5, x0: 0.8 },
  { r: 3.7, x0: 0.25 },
  { r: 3, x0: 0.9 },
  { r: 3.3, x0: 0.05 },
  { r: 2, x0: 0.7 },
  { r: 3.6, x0: 0.35 },
];

const iterKP = quantityKP(
  "iterating-the-logistic-map",
  t("Iterating the logistic map", "迭代逻辑斯谛映射"),
  t(
    `${logisticIntro.en}

To follow the map, apply $f$ again and again: $x_1 = f(x_0)$, $x_2 = f(x_1)$, and so on. Graphically, the **cobweb** construction goes up to the curve, across to the line $x_{n+1} = x_n$, and up or down to the curve again.

{{figure 0}}

> **Watch out.** Each step uses the value just found, not $x_0$; carry four or five figures, since errors grow.`,
    `${logisticIntro.zh}

跟踪映射时，反复作用 $f$：$x_1 = f(x_0)$，$x_2 = f(x_1)$，依此类推。在图上，**蛛网**作图法先竖直走到曲线，再水平走到直线 $x_{n+1} = x_n$，然后再竖直走到曲线。

{{figure 0}}

> **注意。** 每一步都用刚求出的值，而不是 $x_0$；要保留四五位有效数字，因为误差会增长。`,
  ),
  iterCases,
  ({ r, x0 }) => {
    const f = logistic(r);
    const x1 = f(x0);
    const x2 = f(x1);
    const x3 = f(x2);
    return {
      prompt: t(
        `Iterate the logistic map with $r = ${r}$ from $x_0 = ${x0}$. Find $x_3$.`,
        `从 $x_0 = ${x0}$ 出发迭代 $r = ${r}$ 的逻辑斯谛映射。求 $x_3$。`,
      ),
      answer: x3,
      unit: "",
      mistakes: [
        miss(x2, "That is x₂; one more step is needed.", "这是 x₂；还要再迭代一步。"),
        miss(x1, "Each step uses the value just found.", "每一步都用刚求出的值。"),
        miss(r * x2 * (1 + x2), "The map is r x (1 − x), with a minus sign.", "映射是 r x (1 − x)，带负号。"),
      ],
      reason: t(
        `$x_1 = ${r} \\times ${x0} \\times ${sh(1 - x0, 4)} = ${sh(x1, 4)}$, $x_2 = ${r} \\times ${sh(x1, 4)} \\times ${sh(1 - x1, 4)} = ${sh(x2, 4)}$, $x_3 = ${r} \\times ${sh(x2, 4)} \\times ${sh(1 - x2, 4)} = ${qv(x3, "", 4)}$.`,
        `$x_1 = ${r} \\times ${x0} \\times ${sh(1 - x0, 4)} = ${sh(x1, 4)}$，$x_2 = ${r} \\times ${sh(x1, 4)} \\times ${sh(1 - x1, 4)} = ${sh(x2, 4)}$，$x_3 = ${r} \\times ${sh(x2, 4)} \\times ${sh(1 - x2, 4)} = ${qv(x3, "", 4)}$。`,
      ),
      check: t(
        `Every iterate stays between $0$ and $r/4 = ${sh(r / 4)}$, the top of the parabola. ✓`,
        `每个迭代值都在 $0$ 与抛物线顶点 $r/4 = ${sh(r / 4)}$ 之间。✓`,
      ),
    };
  },
  [cobwebFigure],
);

const fixedCases: readonly { r: number; slope: boolean }[] = [
  { r: 2.5, slope: false },
  { r: 2.8, slope: true },
  { r: 3.2, slope: false },
  { r: 1.5, slope: true },
  { r: 3.4, slope: false },
  { r: 3.7, slope: true },
  { r: 1.8, slope: false },
  { r: 2.4, slope: true },
  { r: 3.9, slope: false },
  { r: 3.3, slope: true },
  { r: 2.2, slope: false },
  { r: 1.2, slope: true },
];

const fixedKP = quantityKP(
  "fixed-point-of-the-logistic-map",
  t("The fixed point of the logistic map and its stability", "逻辑斯谛映射的不动点及其稳定性"),
  t(
    `${logisticIntro.en}

A **fixed point** satisfies $x^* = f(x^*)$; besides $x = 0$,

$$x^* = 1 - \\frac1r.$$

It is stable if nearby points move closer: a small deviation $\\epsilon$ becomes $f'(x^*)\\epsilon$, so the fixed point is stable when $|f'(x^*)| < 1$. Here $f'(x) = r(1 - 2x)$, so

$$f'(x^*) = 2 - r,$$

and the fixed point is stable for $1 < r < 3$. At $r = 3$ the slope reaches $-1$ and the fixed point gives way to a cycle of period two.

{{figure 0}}

> **Watch out.** A negative slope with $|f'| < 1$ is still stable: the iterates spiral in, alternating sides, as in the cobweb.`,
    `${logisticIntro.zh}

**不动点**满足 $x^* = f(x^*)$；除 $x = 0$ 外，

$$x^* = 1 - \\frac1r$$

若附近的点越靠越近，它就是稳定的：小偏离 $\\epsilon$ 变为 $f'(x^*)\\epsilon$，所以 $|f'(x^*)| < 1$ 时不动点稳定。这里 $f'(x) = r(1 - 2x)$，所以

$$f'(x^*) = 2 - r，$$

不动点在 $1 < r < 3$ 时稳定。$r = 3$ 时斜率达到 $-1$，不动点让位给周期二的循环。

{{figure 0}}

> **注意。** 斜率为负但 $|f'| < 1$ 时仍是稳定的：迭代值左右交替地螺旋靠近，如蛛网图所示。`,
  ),
  fixedCases,
  ({ r, slope }) => {
    const xs = 1 - 1 / r;
    const s = 2 - r;
    const stable = Math.abs(s) < 1;
    return slope
      ? {
          prompt: t(
            `Find the slope $f'(x^*)$ of the logistic map with $r = ${r}$ at its nonzero fixed point.`,
            `求 $r = ${r}$ 的逻辑斯谛映射在其非零不动点处的斜率 $f'(x^*)$。`,
          ),
          answer: s,
          unit: "",
          mistakes: [
            miss(r, "f'(x) = r(1 − 2x), evaluated at x* = 1 − 1/r.", "f'(x) = r(1 − 2x)，在 x* = 1 − 1/r 处取值。"),
            miss(r - 2, "f'(x*) = r(1 − 2 + 2/r) = 2 − r.", "f'(x*) = r(1 − 2 + 2/r) = 2 − r。"),
            miss(r * (1 - 2 / r), "At x*, 1 − 2x* = 2/r − 1.", "在 x* 处，1 − 2x* = 2/r − 1。"),
          ],
          reason: t(
            `$x^* = 1 - 1/${r} = ${sh(xs, 4)}$, and $f'(x^*) = ${r} \\times (1 - 2 \\times ${sh(xs, 4)}) = ${qv(s, "")}$.`,
            `$x^* = 1 - 1/${r} = ${sh(xs, 4)}$，$f'(x^*) = ${r} \\times (1 - 2 \\times ${sh(xs, 4)}) = ${qv(s, "")}$。`,
          ),
          check: t(
            `$|f'(x^*)| = ${sh(Math.abs(s))}$ is ${stable ? "less than 1, so the fixed point is stable" : "more than 1, so the fixed point is unstable"}, as expected for $r = ${r}$ ${stable ? "inside" : "outside"} $1 < r < 3$. ✓`,
            `$|f'(x^*)| = ${sh(Math.abs(s))}$ ${stable ? "小于 1，所以不动点稳定" : "大于 1，所以不动点不稳定"}，与 $r = ${r}$ ${stable ? "位于" : "不在"} $1 < r < 3$ 内一致。✓`,
          ),
        }
      : {
          prompt: t(`Find the nonzero fixed point of the logistic map with $r = ${r}$.`, `求 $r = ${r}$ 的逻辑斯谛映射的非零不动点。`),
          answer: xs,
          unit: "",
          mistakes: [
            miss(1 / r, "x* = 1 − 1/r, not 1/r.", "x* = 1 − 1/r，不是 1/r。"),
            miss(r - 1, "Solve x = rx(1 − x): 1 = r(1 − x), so x = 1 − 1/r.", "解 x = rx(1 − x)：1 = r(1 − x)，所以 x = 1 − 1/r。"),
            miss(1 - r / 4, "r/4 is the top of the parabola, not where it meets y = x.", "r/4 是抛物线顶点，不是它与 y = x 的交点。"),
          ],
          reason: t(
            `Dividing $x = rx(1 - x)$ by $x$ gives $1 = r(1 - x)$, so $x^* = 1 - \\dfrac1{${r}} = ${qv(xs, "", 4)}$.`,
            `把 $x = rx(1 - x)$ 两边除以 $x$ 得 $1 = r(1 - x)$，所以 $x^* = 1 - \\dfrac1{${r}} = ${qv(xs, "", 4)}$。`,
          ),
          check: t(
            `$f(x^*) = ${r} \\times ${sh(xs, 4)} \\times ${sh(1 - xs, 4)} = ${sh(r * xs * (1 - xs), 4)}$, the same point; its slope $2 - r = ${sh(s)}$ makes it ${stable ? "stable" : "unstable"}. ✓`,
            `$f(x^*) = ${r} \\times ${sh(xs, 4)} \\times ${sh(1 - xs, 4)} = ${sh(r * xs * (1 - xs), 4)}$，正是同一点；其斜率 $2 - r = ${sh(s)}$ 使它${stable ? "稳定" : "不稳定"}。✓`,
          ),
        };
  },
  [cobwebFigure],
);

const cycleCases: readonly { r: number; upper: boolean }[] = [
  { r: 3.2, upper: true },
  { r: 3.1, upper: false },
  { r: 3.3, upper: true },
  { r: 3.4, upper: false },
  { r: 3.05, upper: true },
  { r: 3.25, upper: false },
  { r: 3.15, upper: true },
  { r: 3.35, upper: false },
  { r: 3.44, upper: true },
  { r: 3.2, upper: false },
  { r: 3.4, upper: true },
  { r: 3.1, upper: true },
];

const cycleKP = quantityKP(
  "two-cycle-of-the-logistic-map",
  t("The two-cycle of the logistic map", "逻辑斯谛映射的二周期循环"),
  t(
    `${logisticIntro.en}

Beyond $r = 3$ the iterates settle into a **2-cycle**, alternating between two values $x_\\pm$ with $f(x_+) = x_-$ and $f(x_-) = x_+$. They are fixed points of $f(f(x))$; dividing out the fixed points of $f$ leaves a quadratic whose roots are

$$x_\\pm = \\frac{(r + 1) \\pm \\sqrt{(r + 1)(r - 3)}}{2r}.$$

They exist only for $r > 3$, and the cycle is stable up to $r = 1 + \\sqrt6 = 3.449$, where it doubles again into a 4-cycle.

> **Watch out.** Both values straddle the old fixed point $1 - 1/r$, which still exists but is now unstable.`,
    `${logisticIntro.zh}

$r = 3$ 之后，迭代值进入**二周期循环**，在两个值 $x_\\pm$ 之间交替，$f(x_+) = x_-$，$f(x_-) = x_+$。它们是 $f(f(x))$ 的不动点；除去 $f$ 的不动点后剩下一个二次方程，其根为

$$x_\\pm = \\frac{(r + 1) \\pm \\sqrt{(r + 1)(r - 3)}}{2r}$$

它们只在 $r > 3$ 时存在，这个循环在 $r = 1 + \\sqrt6 = 3.449$ 之前稳定，在那里再次倍化为四周期循环。

> **注意。** 两个值位于原不动点 $1 - 1/r$ 的两侧；原不动点仍然存在，但已不稳定。`,
  ),
  cycleCases,
  ({ r, upper }) => {
    const root = Math.sqrt((r + 1) * (r - 3));
    const xp = (r + 1 + root) / (2 * r);
    const xm = (r + 1 - root) / (2 * r);
    const x = upper ? xp : xm;
    const other = upper ? xm : xp;
    return {
      prompt: t(
        `The logistic map with $r = ${r}$ settles into a 2-cycle. Find the ${upper ? "larger" : "smaller"} of its two values.`,
        `$r = ${r}$ 的逻辑斯谛映射进入二周期循环。求两个值中${upper ? "较大" : "较小"}的那个。`,
      ),
      answer: x,
      unit: "",
      mistakes: [
        miss(other, `That is the ${upper ? "smaller" : "larger"} value.`, `这是${upper ? "较小" : "较大"}的值。`),
        miss(1 - 1 / r, "That is the unstable fixed point between the two values.", "这是两个值之间不稳定的不动点。"),
        miss((r + 1 + (upper ? 1 : -1) * root) / r, "Divide by 2r.", "要除以 2r。"),
      ],
      reason: t(
        `$\\sqrt{(r + 1)(r - 3)} = \\sqrt{${sh(r + 1)} \\times ${sh(r - 3)}} = ${sh(root, 4)}$, so $x_${upper ? "+" : "-"} = \\dfrac{${sh(r + 1)} ${upper ? "+" : "-"} ${sh(root, 4)}}{${sh(2 * r)}} = ${qv(x, "", 4)}$.`,
        `$\\sqrt{(r + 1)(r - 3)} = \\sqrt{${sh(r + 1)} \\times ${sh(r - 3)}} = ${sh(root, 4)}$，所以 $x_${upper ? "+" : "-"} = \\dfrac{${sh(r + 1)} ${upper ? "+" : "-"} ${sh(root, 4)}}{${sh(2 * r)}} = ${qv(x, "", 4)}$。`,
      ),
      check: t(
        `One step of the map gives $${r} \\times ${sh(x, 4)} \\times ${sh(1 - x, 4)} = ${sh(r * x * (1 - x), 4)}$, the other value of the cycle. ✓`,
        `映射一步给出 $${r} \\times ${sh(x, 4)} \\times ${sh(1 - x, 4)} = ${sh(r * x * (1 - x), 4)}$，正是循环的另一个值。✓`,
      ),
    };
  },
);

/** logisticMap is the topic of the logistic map: iteration, its fixed point and stability, and its two-cycle. */
export const logisticMap: TopicDef = {
  id: "the-logistic-map",
  title: t("The Logistic Map", "逻辑斯谛映射"),
  summary: t(
    "Iterate the logistic map x → rx(1 − x), find its fixed point 1 − 1/r and the slope 2 − r that decides its stability, and find the two values of its 2-cycle.",
    "迭代逻辑斯谛映射 x → rx(1 − x)，求它的不动点 1 − 1/r 和决定稳定性的斜率 2 − r，并求二周期循环的两个值。",
  ),
  strand: "mechanics",
  prerequisites: ["driven-damped-pendulum"],
  encompasses: [],
  intro: t(
    `A single line of arithmetic, repeated, can produce chaos.

The logistic map, a toy model of a population, shows every step of the route: a steady state, oscillations that double their period again and again, and finally a sequence that never repeats. Because it is so simple, we can work out much of it by hand.

In this lesson we study the logistic map.`,
    `一行算术，反复运用，就能产生混沌。

逻辑斯谛映射是种群的简化模型，它展示了这条路上的每一步：定态、周期一再倍增的振荡，最后是永不重复的序列。因为它如此简单，我们能用手算出其中的许多内容。

这节课研究逻辑斯谛映射。`,
  ),
  knowledgePoints: [iterKP, fixedKP, cycleKP],
};

// Period doubling and bifurcation diagrams

const FEIG = 4.6692;

/** attractor iterates the logistic map from 0.5 past its transient and returns the next values. */
const attractor = (r: number, count: number): number[] => {
  const f = logistic(r);
  let x = 0.5;
  for (let i = 0; i < 5000; i++) x = f(x);
  const xs: number[] = [];
  for (let i = 0; i < count; i++) {
    x = f(x);
    xs.push(x);
  }
  return xs;
};

/** periodOf finds the period of a list of values, the least shift that repeats them. */
const periodOf = (xs: readonly number[]): number => {
  for (let p = 1; p < xs.length / 2; p++) {
    if (xs.slice(0, xs.length - p).every((v, i) => Math.abs(v - (xs[i + p] ?? 0)) < 1e-6)) return p;
  }
  return 0;
};

/** bifurcationSvg draws the bifurcation diagram of the logistic map for 2.8 ≤ r ≤ 4. */
const bifurcationSvg = (): string => {
  const [x0, x1, y0, y1] = [40, 320, 170, 20];
  const px = (r: number) => x0 + ((r - 2.8) / 1.2) * (x1 - x0);
  const py = (x: number) => y0 + x * (y1 - y0);
  const seen = new Set<string>();
  const dots: string[] = [];
  for (let i = 0; i <= 140; i++) {
    const r = 2.8 + (1.2 * i) / 140;
    for (const x of attractor(r, 48)) {
      const key = `${Math.round(px(r))},${Math.round(py(x))}`;
      if (!seen.has(key)) {
        seen.add(key);
        dots.push(`M${key}h0`);
      }
    }
  }
  return [
    svgOpen(340, 200),
    `<line x1="${x0}" y1="${y0}" x2="${x1 + 8}" y2="${y0}" stroke-width="1"/>`,
    `<line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y1 - 8}" stroke-width="1"/>`,
    `<path d="${dots.join("")}" stroke-width="1.6" stroke-linecap="round" class="accent"/>`,
    ...[3, 3.5, 4].map(
      (r) => `<line x1="${r2(px(r))}" y1="${y0}" x2="${r2(px(r))}" y2="${y0 + 4}" stroke-width="1"/>${svgText(px(r), y0 + 17, String(r))}`,
    ),
    svgText(x1 + 12, y0 + 4, "r", "start"),
    svgText(x0 - 6, py(1) + 4, "1", "end"),
    svgText(x0 - 6, py(0.5) + 4, "0.5", "end"),
    svgText(x0 - 6, y0 + 4, "0", "end"),
    svgText(x0 - 4, y1 - 12, "x", "end"),
    "</svg>",
  ].join("");
};

const bifurcationFigure = fig(
  bifurcationSvg(),
  "The bifurcation diagram of the logistic map: for each r from 2.8 to 4, the values x visited after the transient. A single branch splits in two at r = 3, into four at 3.449, and so on faster and faster until chaos fills bands of x beyond 3.57, with narrow windows of periodic motion such as the period-3 window near r = 3.83.",
  "逻辑斯谛映射的分岔图：对 2.8 到 4 之间的每个 r，画出暂态之后访问的 x 值。单一分支在 r = 3 分成两支，在 3.449 分成四支，如此越来越快，直到 3.57 之后混沌充满 x 的若干带，其中夹有周期运动的窄窗口，例如 r = 3.83 附近的周期三窗口。",
);

const attractorRs: readonly number[] = [3.2, 3.5, 2.9, 3.55, 3.83, 3.63, 3.1, 3.46, 3.74, 3.56, 2.6, 3.845];

const readKP = quantityKP(
  "period-of-an-attractor",
  t("The period of an attractor", "吸引子的周期"),
  t(
    `${logisticIntro.en}

After the transient dies away, the long-time values form the **attractor**. A **bifurcation diagram** plots them against the parameter: one branch means a steady state, two branches a 2-cycle, and so on. Each **period doubling** splits every branch in two. To read the period from data, find the smallest shift $p$ for which the sequence repeats: $x_{n+p} = x_n$.

{{figure 0}}

> **Watch out.** Inside the chaotic band there are windows of periodic motion, such as period 3 near $r = 3.83$, so a larger $r$ does not always mean a longer period.`,
    `${logisticIntro.zh}

暂态消失后，长时间的取值组成**吸引子**。**分岔图**把它们对参数作图：一支表示定态，两支表示二周期循环，依此类推。每次**倍周期分岔**都把每一支一分为二。从数据读周期时，找出使序列重复的最小位移 $p$：$x_{n+p} = x_n$。

{{figure 0}}

> **注意。** 混沌带中有周期运动的窗口，例如 $r = 3.83$ 附近的周期三，所以 $r$ 更大并不总意味着周期更长。`,
  ),
  attractorRs,
  (r) => {
    const xs = attractor(r, 16);
    const p = periodOf(attractor(r, 64));
    const list = xs.map((v) => v.toFixed(3)).join(",\\ ");
    const distinct = new Set(xs.map((v) => v.toFixed(3))).size;
    return {
      prompt: t(
        `After a long transient, the logistic map with $r = ${r}$ gives the values $${list}$. What is the period of its attractor?`,
        `经过很长的暂态后，$r = ${r}$ 的逻辑斯谛映射给出取值 $${list}$。它的吸引子周期是多少？`,
      ),
      answer: p,
      unit: "",
      mistakes: [
        miss(2 * p, "The sequence already repeats after this many steps.", "序列在这么多步之后就已重复。"),
        miss(p / 2, "Values only nearly equal are not the same: check every one.", "只是接近的值并不相等：要逐个核对。"),
        miss(16, "Sixteen values were shown, but the sequence repeats sooner.", "给出了十六个值，但序列更早就重复了。"),
      ],
      reason: t(
        `The first value, $${(xs[0] ?? 0).toFixed(3)}$, returns after $${p}$ steps, and so does every other: $x_{n+${p}} = x_n$ throughout, while no smaller shift works. The period is $${p}$.`,
        `第一个值 $${(xs[0] ?? 0).toFixed(3)}$ 在 $${p}$ 步后回来，其他每个值也如此：处处有 $x_{n+${p}} = x_n$，而更小的位移都不行。周期为 $${p}$。`,
      ),
      check: t(
        `The sequence takes $${distinct}$ distinct values, one per step of the cycle, which matches a period of $${p}$. ✓`,
        `序列取 $${distinct}$ 个不同的值，循环每一步一个，与周期 $${p}$ 相符。✓`,
      ),
    };
  },
  [bifurcationFigure],
);

const feigCases: readonly { a: number; b: number; next: boolean; sys: number }[] = [
  { a: 3, b: 3.4495, next: true, sys: 0 },
  { a: 3.4495, b: 3.5441, next: false, sys: 0 },
  { a: 1.0663, b: 1.0793, next: true, sys: 1 },
  { a: 1.0663, b: 1.0793, next: false, sys: 1 },
  { a: 2.1, b: 2.6, next: true, sys: 2 },
  { a: 2.1, b: 2.6, next: false, sys: 2 },
  { a: 0.8, b: 1.15, next: true, sys: 3 },
  { a: 0.8, b: 1.15, next: false, sys: 3 },
  { a: 12.4, b: 14.8, next: true, sys: 4 },
  { a: 12.4, b: 14.8, next: false, sys: 4 },
  { a: 3.4495, b: 3.5441, next: true, sys: 0 },
  { a: 5.2, b: 5.9, next: true, sys: 3 },
];
const systems: readonly (readonly [string, string, string])[] = [
  ["the logistic map", "逻辑斯谛映射", "r"],
  ["the driven damped pendulum", "受驱阻尼单摆", "\\gamma"],
  ["a dripping tap", "滴水的水龙头", "Q"],
  ["a driven diode circuit", "受驱二极管电路", "V"],
  ["a convection cell", "对流胞", "R"],
];

const feigKP = quantityKP(
  "feigenbaums-constant",
  t("Feigenbaum's constant", "费根鲍姆常数"),
  t(
    `${logisticIntro.en}

Let $r_n$ be where the period doubles for the $n$th time. The intervals between doublings shrink by the same factor every time:

$$\\delta = \\lim_{n\\to\\infty}\\frac{r_n - r_{n-1}}{r_{n+1} - r_n} = 4.6692\\ldots$$

Feigenbaum showed that $\\delta$ is **universal**: the same number appears for the pendulum, dripping taps, circuits and convecting fluids. It lets two thresholds predict the next, $r_{n+1} \\approx r_n + \\dfrac{r_n - r_{n-1}}{\\delta}$, and the whole geometric series gives the onset of chaos,

$$r_\\infty \\approx r_n + \\frac{r_n - r_{n-1}}{\\delta - 1}.$$

> **Watch out.** Each interval is $1/\\delta$ of the previous one, so the next threshold lies only a little beyond the last.`,
    `${logisticIntro.zh}

设 $r_n$ 是第 $n$ 次倍周期分岔的位置。相邻分岔的间隔每次都按同一因子缩小：

$$\\delta = \\lim_{n\\to\\infty}\\frac{r_n - r_{n-1}}{r_{n+1} - r_n} = 4.6692\\ldots$$

费根鲍姆证明 $\\delta$ 是**普适**的：单摆、滴水的水龙头、电路和对流的流体都给出同一个数。由它可以用两个阈值预测下一个，$r_{n+1} \\approx r_n + \\dfrac{r_n - r_{n-1}}{\\delta}$；把整个几何级数加起来，就得到混沌的起点

$$r_\\infty \\approx r_n + \\frac{r_n - r_{n-1}}{\\delta - 1}$$

> **注意。** 每个间隔都是上一个的 $1/\\delta$，所以下一个阈值只比上一个稍远一点。`,
  ),
  feigCases,
  ({ a, b, next, sys }) => {
    const [en, zh, p] = systems[sys] ?? ["the logistic map", "逻辑斯谛映射", "r"];
    const d = b - a;
    const ans = next ? b + d / FEIG : b + d / (FEIG - 1);
    return {
      prompt: next
        ? t(
            `In ${en}, the period doubles at $${p} = ${a}$ and again at $${p} = ${b}$. Use Feigenbaum's constant $\\delta = 4.669$ to predict where it doubles next.`,
            `在${zh}中，周期在 $${p} = ${a}$ 处倍增，又在 $${p} = ${b}$ 处倍增。用费根鲍姆常数 $\\delta = 4.669$ 预测下一次倍增的位置。`,
          )
        : t(
            `In ${en}, successive period doublings occur at $${p} = ${a}$ and $${p} = ${b}$. Use Feigenbaum's constant $\\delta = 4.669$ to estimate where chaos sets in.`,
            `在${zh}中，相继的倍周期分岔发生在 $${p} = ${a}$ 和 $${p} = ${b}$。用费根鲍姆常数 $\\delta = 4.669$ 估计混沌开始的位置。`,
          ),
      answer: ans,
      unit: "",
      mistakes: next
        ? [
            miss(b + d, "The intervals shrink: divide the last one by δ.", "间隔在缩小：要把上一个间隔除以 δ。"),
            miss(b + d / (FEIG - 1), "That sums all later intervals, the onset of chaos.", "这把以后所有间隔都加起来了，是混沌的起点。"),
            miss(b + d * FEIG, "Divide by δ; the next interval is smaller.", "要除以 δ；下一个间隔更小。"),
          ]
        : [
            miss(b + d / FEIG, "That is only the next doubling; add all the later ones.", "这只是下一次倍增；还要加上以后所有的。"),
            miss(b + d, "The intervals shrink geometrically: their sum is d/(δ − 1).", "间隔按几何级数缩小：其和为 d/(δ − 1)。"),
            miss(b + d / (FEIG + 1), "The sum of d/δ + d/δ² + … is d/(δ − 1).", "d/δ + d/δ² + … 之和为 d/(δ − 1)。"),
          ],
      reason: next
        ? t(
            `The last interval is $${b} - ${a} = ${sh(d, 4)}$; the next is $${sh(d, 4)}/4.669 = ${sh(d / FEIG, 4)}$, so $${p}_{\\text{next}} \\approx ${b} + ${sh(d / FEIG, 4)} = ${qv(ans, "", 5)}$.`,
            `上一个间隔为 $${b} - ${a} = ${sh(d, 4)}$；下一个为 $${sh(d, 4)}/4.669 = ${sh(d / FEIG, 4)}$，所以下一个阈值 $${p} \\approx ${b} + ${sh(d / FEIG, 4)} = ${qv(ans, "", 5)}$。`,
          )
        : t(
            `The later intervals form a geometric series with sum $\\dfrac{${sh(d, 4)}}{4.669 - 1} = ${sh(d / (FEIG - 1), 4)}$, so $${p}_\\infty \\approx ${b} + ${sh(d / (FEIG - 1), 4)} = ${qv(ans, "", 5)}$.`,
            `以后的间隔组成几何级数，其和为 $\\dfrac{${sh(d, 4)}}{4.669 - 1} = ${sh(d / (FEIG - 1), 4)}$，所以 $${p}_\\infty \\approx ${b} + ${sh(d / (FEIG - 1), 4)} = ${qv(ans, "", 5)}$。`,
          ),
      check: t(
        sys === 0
          ? `For the logistic map the true values are $r_3 = 3.5441$ and $r_\\infty = 3.5699$, close to the prediction. ✓`
          : `The estimate lies just beyond $${b}$, by less than a third of the last interval, as a converging series must. ✓`,
        sys === 0
          ? `对逻辑斯谛映射，真实值为 $r_3 = 3.5441$ 与 $r_\\infty = 3.5699$，与预测接近。✓`
          : `估计值只比 $${b}$ 稍大，超出不到上一个间隔的三分之一，收敛级数理应如此。✓`,
      ),
    };
  },
);

const cascadeCases: readonly { f: number; n: number }[] = [
  { f: 1, n: 2 },
  { f: 0.5, n: 4 },
  { f: 2, n: 8 },
  { f: 0.25, n: 2 },
  { f: 1.5, n: 4 },
  { f: 3, n: 3 },
  { f: 0.8, n: 8 },
  { f: 5, n: 2 },
  { f: 0.4, n: 3 },
  { f: 2.5, n: 4 },
  { f: 1.2, n: 6 },
  { f: 10, n: 8 },
];

const strobeKP = quantityKP(
  "repeat-time-of-a-periodic-attractor",
  t("How long a periodic attractor takes to repeat", "周期吸引子的重复时间"),
  t(
    `${pendulumIntro.en}

A driven system in a **period-$n$** state repeats only after $n$ drive cycles, so its period is $nT$ with $T = 1/f$ the drive period. Sampling the motion once per drive cycle, a **strobe** view, shows $n$ distinct positions that recur in turn. Taylor's pendulum, driven at $\\omega = 2\\pi$, goes from period 1 at $\\gamma = 1.06$ to period 2 at $1.078$, period 4 at $1.081$ and so on.

> **Watch out.** The period of the motion is a multiple of the drive period, never a fraction of it: the response is **subharmonic**.`,
    `${pendulumIntro.zh}

处于**周期 $n$** 状态的受驱系统要经过 $n$ 个驱动周期才重复，所以其周期为 $nT$，$T = 1/f$ 是驱动周期。每个驱动周期采样一次运动（**频闪**观察），会看到 $n$ 个不同的位置轮流出现。泰勒的单摆以 $\\omega = 2\\pi$ 驱动，在 $\\gamma = 1.06$ 时为周期一，在 $1.078$ 时为周期二，在 $1.081$ 时为周期四，依此类推。

> **注意。** 运动的周期是驱动周期的整数倍，而不是其几分之一：响应是**次谐波**的。`,
  ),
  cascadeCases,
  ({ f, n }) => {
    const P = n / f;
    return {
      prompt: t(
        `A pendulum driven at $${f}\\ \\mathrm{Hz}$ is in a period-${n} state. How long does its motion take to repeat exactly?`,
        `以 $${f}\\ \\mathrm{Hz}$ 驱动的单摆处于周期 ${n} 状态。它的运动要多长时间才精确重复？`,
      ),
      answer: P,
      unit: "s",
      mistakes: [
        miss(1 / f, "That is one drive period; a period-n state needs n of them.", "这是一个驱动周期；周期 n 状态需要 n 个。"),
        miss(1 / (n * f), "The motion is slower than the drive, not faster: multiply by n.", "运动比驱动慢，而不是快：要乘以 n。"),
        miss(n / (2 * Math.PI * f), "f is already in hertz: T = 1/f.", "f 已经以赫兹为单位：T = 1/f。"),
      ],
      reason: t(
        `The drive period is $T = 1/${f} = ${qv(1 / f, "s")}$, and period ${n} means $${n}T = ${qv(P, "s")}$.`,
        `驱动周期为 $T = 1/${f} = ${qv(1 / f, "s")}$，周期 ${n} 意味着 $${n}T = ${qv(P, "s")}$。`,
      ),
      check: t(
        `A strobe at $${f}\\ \\mathrm{Hz}$ would show $${n}$ positions recurring, one cycle of them every $${sh(P)}\\ \\mathrm{s}$. ✓`,
        `以 $${f}\\ \\mathrm{Hz}$ 频闪会看到 $${n}$ 个位置循环出现，每 $${sh(P)}\\ \\mathrm{s}$ 一轮。✓`,
      ),
    };
  },
);

/** periodDoublingAndBifurcations is the topic of the period-doubling cascade, bifurcation diagrams and Feigenbaum's constant. */
export const periodDoublingAndBifurcations: TopicDef = {
  id: "period-doubling-and-bifurcation-diagrams",
  title: t("Period Doubling and Bifurcation Diagrams", "倍周期分岔与分岔图"),
  summary: t(
    "Read the period of an attractor, find how long a period-n state takes to repeat, and predict later doublings and the onset of chaos with Feigenbaum's constant δ = 4.669.",
    "读出吸引子的周期，求周期 n 状态的重复时间，并用费根鲍姆常数 δ = 4.669 预测以后的倍周期分岔与混沌的起点。",
  ),
  strand: "mechanics",
  prerequisites: ["the-logistic-map"],
  encompasses: [],
  intro: t(
    `As the drive on a pendulum grows, its motion first repeats every drive cycle, then every two, then every four, every eight, faster and faster, until it never repeats at all.

This cascade of period doublings is the commonest road to chaos, and its spacing follows a universal number found in pendulums, taps and fluids alike.

In this lesson we study period doubling.`,
    `随着单摆的驱动增强，它的运动先是每个驱动周期重复一次，然后每两个、每四个、每八个，越来越快，最后再也不重复。

这一串倍周期分岔是通往混沌最常见的道路，其间距遵循一个普适的数，单摆、水龙头和流体都一样。

这节课研究倍周期分岔。`,
  ),
  knowledgePoints: [readKP, strobeKP, feigKP],
};

// Sensitivity to initial conditions and Lyapunov exponents

const lyapunovIntro = {
  en: `In a chaotic system two motions that start a tiny distance $\\Delta_0$ apart separate, on average, exponentially:

$$|\\Delta(t)| \\approx \\Delta_0\\,e^{\\lambda t}.$$

The rate $\\lambda$ is the **Lyapunov exponent**. If $\\lambda < 0$ nearby motions converge and the system forgets its starting point; if $\\lambda > 0$ the smallest uncertainty grows until it is as large as the motion itself. A positive Lyapunov exponent is the signature of **chaos**: the motion is fully deterministic, yet unpredictable in practice.`,
  zh: `在混沌系统中，起初相距微小距离 $\\Delta_0$ 的两个运动平均而言按指数分离：

$$|\\Delta(t)| \\approx \\Delta_0\\,e^{\\lambda t}$$

速率 $\\lambda$ 是**李雅普诺夫指数**。若 $\\lambda < 0$，相邻运动彼此靠拢，系统忘掉它的起点；若 $\\lambda > 0$，最小的不确定性也会增长，直到与运动本身一样大。正的李雅普诺夫指数是**混沌**的标志：运动完全确定，在实践中却无法预测。`,
};

/** divergenceFigure plots ln|Δ| against n for two runs of the logistic map at r = 4 that start 10⁻¹⁰ apart, with the line of slope ln 2. */
const divergenceFigure = (() => {
  const f = logistic(4);
  let [a, b] = [0.3, 0.3 + 1e-10];
  const pts: [number, number][] = [];
  for (let n = 0; n <= 40; n++) {
    pts.push([n, Math.max(-24, Math.log(Math.abs(a - b)))]);
    [a, b] = [f(a), f(b)];
  }
  const start = Math.log(1e-10);
  return fig(
    graph({ xMax: 40, xStep: 5, yMin: -24, yMax: 0, yStep: 4, xName: "n", yName: "ln|Δ|", xLabelEvery: 2, yLabelEvery: 2 }, [
      {
        kind: "line",
        points: [
          [0, start],
          [-start / Math.LN2, 0],
        ],
        dashed: true,
      },
      { kind: "line", points: pts, accent: true },
    ]),
    "The logarithm of the separation of two runs of the logistic map with r = 4 that start 10⁻¹⁰ apart, against the step n. The points climb along a dashed straight line of slope ln 2 ≈ 0.69 for about thirty steps, then level off near 0 when the separation is as large as the motion itself.",
    "r = 4 的逻辑斯谛映射中起初相距 10⁻¹⁰ 的两次运行之间距离的对数随步数 n 的变化。各点沿斜率为 ln 2 ≈ 0.69 的虚线上升约三十步，然后在距离与运动本身一样大时在 0 附近趋平。",
  );
})();

const growCases: readonly { d0: number; lam: number; n: number }[] = [
  { d0: 0.001, lam: 0.5, n: 10 },
  { d0: 1e-4, lam: 0.8, n: 8 },
  { d0: 1e-6, lam: 1.2, n: 9 },
  { d0: 0.01, lam: 0.3, n: 12 },
  { d0: 1e-5, lam: 0.69, n: 15 },
  { d0: 0.002, lam: -0.4, n: 6 },
  { d0: 1e-3, lam: 0.25, n: 20 },
  { d0: 5e-5, lam: 1, n: 7 },
  { d0: 0.005, lam: -0.2, n: 10 },
  { d0: 1e-7, lam: 1.5, n: 10 },
  { d0: 2e-4, lam: 0.4, n: 18 },
  { d0: 1e-8, lam: 0.9, n: 16 },
];

const growKP = quantityKP(
  "growth-of-a-small-separation",
  t("Growth of a small separation", "微小距离的增长"),
  t(
    `${lyapunovIntro.en}

For a driven pendulum it is natural to measure time in drive cycles, so that $\\lambda$ is a growth rate per cycle. The figure shows the same behaviour for the logistic map at $r = 4$, whose exponent is $\\ln 2$ per step: on a logarithmic scale the separation climbs along a straight line until it saturates.

{{figure 0}}

> **Watch out.** The growth is exponential, $e^{\\lambda t}$, not proportional to $t$; and a negative $\\lambda$ makes the separation shrink.`,
    `${lyapunovIntro.zh}

对受驱单摆，自然的做法是以驱动周期计时，这样 $\\lambda$ 就是每个周期的增长率。图中 $r = 4$ 的逻辑斯谛映射表现相同，其指数为每步 $\\ln 2$：在对数坐标下，距离沿直线上升，直到饱和。

{{figure 0}}

> **注意。** 增长是指数式的 $e^{\\lambda t}$，不是正比于 $t$；$\\lambda$ 为负时距离会缩小。`,
  ),
  growCases,
  ({ d0, lam, n }) => {
    const d = d0 * Math.exp(lam * n);
    return {
      prompt: t(
        `Two motions of a driven pendulum start $${sh(d0)}\\ \\mathrm{rad}$ apart. The Lyapunov exponent is $${lam}$ per drive cycle. Find their separation after $${n}$ drive cycles.`,
        `受驱单摆的两个运动起初相距 $${sh(d0)}\\ \\mathrm{rad}$。李雅普诺夫指数为每个驱动周期 $${lam}$。求 $${n}$ 个驱动周期后它们的距离。`,
      ),
      answer: d,
      unit: "rad",
      mistakes: [
        miss(d0 * (1 + lam * n), "The growth is exponential, not linear.", "增长是指数式的，不是线性的。"),
        miss(d0 * 2 ** (lam * n), "The base is e, not 2.", "底数是 e，不是 2。"),
        miss(d0 * Math.exp(-lam * n), "Δ = Δ₀e^(+λt): positive λ means growth.", "Δ = Δ₀e^(+λt)：正的 λ 意味着增长。"),
      ],
      reason: t(
        `$\\lambda t = ${lam} \\times ${n} = ${sh(lam * n)}$, so $\\Delta = ${sh(d0)} \\times e^{${sh(lam * n)}} = ${qv(d, "rad")}$.`,
        `$\\lambda t = ${lam} \\times ${n} = ${sh(lam * n)}$，所以 $\\Delta = ${sh(d0)} \\times e^{${sh(lam * n)}} = ${qv(d, "rad")}$。`,
      ),
      check: t(
        lam > 0
          ? `The separation has grown by a factor $e^{${sh(lam * n)}} = ${sh(Math.exp(lam * n))}$; with $\\lambda > 0$ it must grow. ✓`
          : `With $\\lambda < 0$ the separation shrinks, by the factor $${sh(Math.exp(lam * n))}$: this motion is not chaotic. ✓`,
        lam > 0
          ? `距离增大到 $e^{${sh(lam * n)}} = ${sh(Math.exp(lam * n))}$ 倍；$\\lambda > 0$ 时它必然增大。✓`
          : `$\\lambda < 0$ 时距离缩小，因子为 $${sh(Math.exp(lam * n))}$：这个运动不是混沌的。✓`,
      ),
    };
  },
  [divergenceFigure],
);

const horizonCases: readonly { d0: number; D: number; lam: number; T: number }[] = [
  { d0: 1e-6, D: 1, lam: 0.5, T: 1 },
  { d0: 1e-9, D: 1, lam: 0.5, T: 1 },
  { d0: 1e-4, D: 0.1, lam: 1, T: 2 },
  { d0: 1e-5, D: 1, lam: 0.3, T: 0.5 },
  { d0: 1e-8, D: 0.5, lam: 0.8, T: 1.5 },
  { d0: 1e-3, D: 1, lam: 0.2, T: 3 },
  { d0: 1e-12, D: 1, lam: 0.7, T: 1 },
  { d0: 1e-6, D: 0.2, lam: 1.2, T: 0.25 },
  { d0: 1e-7, D: 1, lam: 0.4, T: 2 },
  { d0: 1e-10, D: 0.1, lam: 0.6, T: 0.8 },
  { d0: 1e-5, D: 0.5, lam: 0.9, T: 1.2 },
  { d0: 1e-15, D: 1, lam: 0.5, T: 1 },
];

const horizonKP = quantityKP(
  "prediction-horizon",
  t("The prediction horizon", "可预测时限"),
  t(
    `${lyapunovIntro.en}

If we know the initial state to within $\\Delta_0$ and can tolerate an error $D$, prediction fails when $\\Delta_0e^{\\lambda t} = D$, after

$$t = \\frac1\\lambda\\ln\\frac{D}{\\Delta_0}.$$

Because of the logarithm, a thousand times better measurement buys only $\\ln 1000/\\lambda = 6.9/\\lambda$ more time. This is why weather forecasts fail after a week or two, however good the data.

> **Watch out.** Use the natural logarithm, and convert from drive cycles to seconds with the drive period.`,
    `${lyapunovIntro.zh}

若初始状态的精度为 $\\Delta_0$，可容许的误差为 $D$，那么当 $\\Delta_0e^{\\lambda t} = D$ 时预测失效，所经时间为

$$t = \\frac1\\lambda\\ln\\frac{D}{\\Delta_0}$$

由于对数，测量精确一千倍只能多换来 $\\ln 1000/\\lambda = 6.9/\\lambda$ 的时间。这就是为什么无论数据多好，天气预报一两周后就会失效。

> **注意。** 用自然对数，并用驱动周期把驱动周期数换算成秒。`,
  ),
  horizonCases,
  ({ d0, D, lam, T }) => {
    const n = Math.log(D / d0) / lam;
    const tt = n * T;
    return {
      prompt: t(
        `A chaotic driven pendulum with drive period $${T}\\ \\mathrm{s}$ has a Lyapunov exponent of $${lam}$ per drive cycle. Its initial angle is known to $${sh(d0)}\\ \\mathrm{rad}$. How long until the uncertainty reaches $${D}\\ \\mathrm{rad}$?`,
        `驱动周期为 $${T}\\ \\mathrm{s}$ 的混沌受驱单摆，李雅普诺夫指数为每个驱动周期 $${lam}$。其初始角度已知精确到 $${sh(d0)}\\ \\mathrm{rad}$。经过多长时间不确定度达到 $${D}\\ \\mathrm{rad}$？`,
      ),
      answer: tt,
      unit: "s",
      mistakes: [
        miss(n, "That is the number of drive cycles; multiply by the drive period.", "这是驱动周期数；要乘以驱动周期。"),
        miss((Math.log10(D / d0) / lam) * T, "Use the natural logarithm.", "要用自然对数。"),
        miss(Math.log(D / d0) * lam * T, "Divide by λ: a faster growth gives a shorter horizon.", "要除以 λ：增长越快，时限越短。"),
      ],
      reason: t(
        `$\\ln\\dfrac{D}{\\Delta_0} = \\ln\\dfrac{${D}}{${sh(d0)}} = ${sh(Math.log(D / d0))}$, so the horizon is $${sh(Math.log(D / d0))}/${lam} = ${sh(n)}$ drive cycles, or $${sh(n)} \\times ${T}\\ \\mathrm{s} = ${qv(tt, "s")}$.`,
        `$\\ln\\dfrac{D}{\\Delta_0} = \\ln\\dfrac{${D}}{${sh(d0)}} = ${sh(Math.log(D / d0))}$，所以时限为 $${sh(Math.log(D / d0))}/${lam} = ${sh(n)}$ 个驱动周期，即 $${sh(n)} \\times ${T}\\ \\mathrm{s} = ${qv(tt, "s")}$。`,
      ),
      check: t(
        `Measuring ten times more precisely would add only $\\ln 10/${lam} \\times ${T} = ${qv((Math.LN10 / lam) * T, "s")}$. ✓`,
        `测量精确十倍只能多出 $\\ln 10/${lam} \\times ${T} = ${qv((Math.LN10 / lam) * T, "s")}$。✓`,
      ),
    };
  },
);

const exponentCases: readonly { d1: number; d2: number; n1: number; n2: number }[] = [
  { d1: 1e-6, d2: 1e-3, n1: 5, n2: 15 },
  { d1: 2e-5, d2: 4e-3, n1: 0, n2: 12 },
  { d1: 1e-4, d2: 1e-5, n1: 2, n2: 10 },
  { d1: 3e-7, d2: 6e-4, n1: 4, n2: 20 },
  { d1: 1e-3, d2: 0.05, n1: 10, n2: 18 },
  { d1: 5e-6, d2: 5e-8, n1: 0, n2: 15 },
  { d1: 1e-8, d2: 1e-4, n1: 3, n2: 25 },
  { d1: 2e-4, d2: 0.01, n1: 6, n2: 14 },
  { d1: 1e-5, d2: 2e-2, n1: 1, n2: 21 },
  { d1: 4e-3, d2: 1e-3, n1: 0, n2: 8 },
  { d1: 1e-10, d2: 1e-6, n1: 0, n2: 13 },
  { d1: 7e-6, d2: 0.002, n1: 2, n2: 11 },
];

const exponentKP = quantityKP(
  "lyapunov-exponent-from-data",
  t("A Lyapunov exponent from data", "由数据求李雅普诺夫指数"),
  t(
    `${lyapunovIntro.en}

Given the separation at two times, the exponent is the slope of $\\ln|\\Delta|$ against $t$:

$$\\lambda = \\frac{\\ln(\\Delta_2/\\Delta_1)}{t_2 - t_1}.$$

In practice one averages this slope over many pairs of nearby orbits and long stretches of time, before the separation saturates.

> **Watch out.** A separation that shrinks gives a negative $\\lambda$: regular, not chaotic, motion.`,
    `${lyapunovIntro.zh}

已知两个时刻的距离，指数就是 $\\ln|\\Delta|$ 对 $t$ 的斜率：

$$\\lambda = \\frac{\\ln(\\Delta_2/\\Delta_1)}{t_2 - t_1}$$

实际中要在距离饱和之前，对许多对相邻轨道和很长的时间段平均这个斜率。

> **注意。** 距离缩小给出负的 $\\lambda$：规则运动，而不是混沌。`,
  ),
  exponentCases,
  ({ d1, d2, n1, n2 }) => {
    const lam = Math.log(d2 / d1) / (n2 - n1);
    return {
      prompt: t(
        `Two motions of a driven pendulum are $${sh(d1)}\\ \\mathrm{rad}$ apart after $${n1}$ drive cycles and $${sh(d2)}\\ \\mathrm{rad}$ apart after $${n2}$. Find the Lyapunov exponent per drive cycle.`,
        `受驱单摆的两个运动在 $${n1}$ 个驱动周期后相距 $${sh(d1)}\\ \\mathrm{rad}$，在 $${n2}$ 个后相距 $${sh(d2)}\\ \\mathrm{rad}$。求每个驱动周期的李雅普诺夫指数。`,
      ),
      answer: lam,
      unit: "",
      mistakes: [
        miss(Math.log10(d2 / d1) / (n2 - n1), "Use the natural logarithm.", "要用自然对数。"),
        miss(n2 === 0 ? Number.NaN : Math.log(d2 / d1) / n2, "Divide by the time between the measurements.", "要除以两次测量之间的时间。"),
        miss(Math.log(d1 / d2) / (n2 - n1), "Later over earlier: ln(Δ₂/Δ₁).", "后者比前者：ln(Δ₂/Δ₁)。"),
      ],
      reason: t(
        `$\\ln\\dfrac{${sh(d2)}}{${sh(d1)}} = ${sh(Math.log(d2 / d1))}$ over $${n2} - ${n1} = ${n2 - n1}$ cycles gives $\\lambda = ${qv(lam, "")}$ per cycle.`,
        `$\\ln\\dfrac{${sh(d2)}}{${sh(d1)}} = ${sh(Math.log(d2 / d1))}$，经过 $${n2} - ${n1} = ${n2 - n1}$ 个周期，得 $\\lambda = ${qv(lam, "")}$（每周期）。`,
      ),
      check: t(
        `$${sh(d1)} \\times e^{${sh(lam)} \\times ${n2 - n1}} = ${sh(d1 * Math.exp(lam * (n2 - n1)))}$ reproduces the second separation; ${lam > 0 ? "$\\lambda > 0$ signals chaos" : "$\\lambda < 0$ means the motion is regular"}. ✓`,
        `$${sh(d1)} \\times e^{${sh(lam)} \\times ${n2 - n1}} = ${sh(d1 * Math.exp(lam * (n2 - n1)))}$ 再现了第二个距离；${lam > 0 ? "$\\lambda > 0$ 表明混沌" : "$\\lambda < 0$ 表明运动是规则的"}。✓`,
      ),
    };
  },
);

/** sensitivityAndLyapunovExponents is the topic of sensitivity to initial conditions, Lyapunov exponents and the limits of prediction. */
export const sensitivityAndLyapunovExponents: TopicDef = {
  id: "sensitivity-and-lyapunov-exponents",
  title: t("Sensitivity to Initial Conditions and Lyapunov Exponents", "对初始条件的敏感性与李雅普诺夫指数"),
  summary: t(
    "Follow the exponential growth Δ₀e^(λt) of a small separation, find the prediction horizon (1/λ) ln(D/Δ₀), and find Lyapunov exponents from measured separations.",
    "跟踪微小距离的指数增长 Δ₀e^(λt)，求可预测时限 (1/λ) ln(D/Δ₀)，并由测得的距离求李雅普诺夫指数。",
  ),
  strand: "mechanics",
  prerequisites: ["period-doubling-and-bifurcation-diagrams"],
  encompasses: [],
  intro: t(
    `Start two identical pendulums a millionth of a radian apart, and soon they swing completely differently.

This sensitive dependence on initial conditions is what chaos means. Its rate, the Lyapunov exponent, tells how fast our knowledge runs out, and so how far ahead any prediction can reach.

In this lesson we measure sensitivity to initial conditions.`,
    `让两个完全相同的单摆从相差百万分之一弧度的位置开始，不久它们的摆动就完全不同。

这种对初始条件的敏感依赖正是混沌的含义。它的速率，即李雅普诺夫指数，告诉我们知识消耗得多快，从而任何预测能看多远。

这节课度量对初始条件的敏感性。`,
  ),
  knowledgePoints: [growKP, horizonKP, exponentKP],
};

// Fixed points and their stability in state space

const stateIntro = {
  en: `Write any second-order equation of motion as two first-order ones in **state space** $(x, v)$: $\\dot x = v$, $\\dot v = a(x, v)$. A **fixed point** is where both rates vanish. Near it, small deviations obey a linear system $\\dot{\\mathbf u} = J\\mathbf u$ with the **Jacobian** matrix $J = \\begin{pmatrix}a & b\\\\ c & d\\end{pmatrix}$, and grow or decay as $e^{\\mu t}$ with $\\mu$ an eigenvalue of $J$:

$$\\mu = \\frac\\tau2 \\pm \\sqrt{\\frac{\\tau^2}{4} - \\Delta}, \\qquad \\tau = a + d, \\quad \\Delta = ad - bc.$$`,
  zh: `把任何二阶运动方程写成**状态空间** $(x, v)$ 中的两个一阶方程：$\\dot x = v$，$\\dot v = a(x, v)$。两个变化率都为零的点是**不动点**。在它附近，小偏离服从线性方程组 $\\dot{\\mathbf u} = J\\mathbf u$，其中 $J = \\begin{pmatrix}a & b\\\\ c & d\\end{pmatrix}$ 是**雅可比**矩阵，偏离按 $e^{\\mu t}$ 增长或衰减，$\\mu$ 是 $J$ 的本征值：

$$\\mu = \\frac\\tau2 \\pm \\sqrt{\\frac{\\tau^2}{4} - \\Delta}, \\qquad \\tau = a + d, \\quad \\Delta = ad - bc$$`,
};

const tiltCases: readonly { L: number; a: number; b: number }[] = [
  { L: 1, a: 1, b: 30 },
  { L: 0.5, a: 0.5, b: 20 },
  { L: 2, a: 2, b: 45 },
  { L: 0.25, a: 0.1, b: 10 },
  { L: 1.5, a: 1, b: 60 },
  { L: 0.8, a: 0.2, b: 30 },
  { L: 3, a: 3, b: 40 },
  { L: 0.4, a: 0.5, b: 25 },
  { L: 1.2, a: 0.05, b: 15 },
  { L: 0.6, a: 2, b: 50 },
  { L: 2.5, a: 0.3, b: 20 },
  { L: 1, a: 0.01, b: 5 },
];

const tiltKP = quantityKP(
  "falling-from-an-unstable-equilibrium",
  t("Falling from an unstable equilibrium", "从不稳定平衡位置倒下"),
  t(
    `${stateIntro.en}

For a pendulum balanced upside down, write $\\phi = \\pi + \\theta$; then $\\ddot\\theta = +\\omega_0^2\\theta$ for small $\\theta$, with $\\omega_0 = \\sqrt{g/L}$. The Jacobian $\\begin{pmatrix}0 & 1\\\\ \\omega_0^2 & 0\\end{pmatrix}$ has $\\mu = \\pm\\omega_0$: a **saddle**. Released at rest from a small tilt $\\theta_0$,

$$\\theta(t) = \\theta_0\\cosh\\omega_0t, \\qquad t = \\frac{1}{\\omega_0}\\operatorname{arcosh}\\frac{\\theta}{\\theta_0},$$

while the tilt stays small enough for the linear form to hold.

> **Watch out.** Released from rest, the tilt grows as $\\cosh$, not as $e^{\\omega_0t}$; the two differ by a factor of about 2 once the motion is under way.`,
    `${stateIntro.zh}

对倒立平衡的单摆，令 $\\phi = \\pi + \\theta$；小 $\\theta$ 时 $\\ddot\\theta = +\\omega_0^2\\theta$，$\\omega_0 = \\sqrt{g/L}$。雅可比矩阵 $\\begin{pmatrix}0 & 1\\\\ \\omega_0^2 & 0\\end{pmatrix}$ 的 $\\mu = \\pm\\omega_0$：这是**鞍点**。从小倾角 $\\theta_0$ 静止释放，

$$\\theta(t) = \\theta_0\\cosh\\omega_0t, \\qquad t = \\frac{1}{\\omega_0}\\operatorname{arcosh}\\frac{\\theta}{\\theta_0}，$$

只要倾角仍小到线性形式成立。

> **注意。** 从静止释放时，倾角按 $\\cosh$ 增长，而不是 $e^{\\omega_0t}$；运动开始后两者相差约 2 倍。`,
  ),
  tiltCases,
  ({ L, a, b }) => {
    const w = Math.sqrt(g / L);
    const tt = Math.acosh(b / a) / w;
    return {
      prompt: withT(
        t(
          `A pendulum of length $${L}\\ \\mathrm{m}$ (a light rod) is released at rest $${a}^\\circ$ from straight up. Treating the motion as linear, how long until it is $${b}^\\circ$ from vertical?`,
          `长 $${L}\\ \\mathrm{m}$ 的单摆（轻杆）从偏离竖直向上 $${a}^\\circ$ 处静止释放。把运动当作线性的，经过多长时间它偏离竖直 $${b}^\\circ$？`,
        ),
        takeG,
      ),
      answer: tt,
      unit: "s",
      mistakes: [
        miss(Math.log(b / a) / w, "Released from rest, θ = θ₀ cosh ω₀t, not θ₀e^(ω₀t).", "从静止释放，θ = θ₀ cosh ω₀t，而不是 θ₀e^(ω₀t)。"),
        miss(Math.acosh(b / a) * w, "Divide by ω₀ = √(g/L).", "要除以 ω₀ = √(g/L)。"),
        miss(Math.acosh(b / a) / Math.sqrt(L / g) / g, "ω₀ = √(g/L).", "ω₀ = √(g/L)。"),
      ],
      reason: t(
        `$\\omega_0 = \\sqrt{9.8/${L}} = ${sh(w)}\\ \\mathrm{s^{-1}}$ and $\\theta/\\theta_0 = ${sh(b / a)}$, so $t = \\dfrac{\\operatorname{arcosh}${sh(b / a)}}{${sh(w)}} = \\dfrac{${sh(Math.acosh(b / a))}}{${sh(w)}} = ${qv(tt, "s")}$.`,
        `$\\omega_0 = \\sqrt{9.8/${L}} = ${sh(w)}\\ \\mathrm{s^{-1}}$，$\\theta/\\theta_0 = ${sh(b / a)}$，所以 $t = \\dfrac{\\operatorname{arcosh}${sh(b / a)}}{${sh(w)}} = \\dfrac{${sh(Math.acosh(b / a))}}{${sh(w)}} = ${qv(tt, "s")}$。`,
      ),
      check: t(
        `$${a}^\\circ \\times \\cosh(${sh(w)} \\times ${sh(tt)}) = ${sh(a * Math.cosh(w * tt))}^\\circ$. ✓`,
        `$${a}^\\circ \\times \\cosh(${sh(w)} \\times ${sh(tt)}) = ${sh(a * Math.cosh(w * tt))}^\\circ$。✓`,
      ),
    };
  },
);

type Stab = "stable" | "unstable";
const stabCategories: Record<Stab, Category> = {
  stable: {
    name: t("Stable fixed point", "稳定不动点"),
    not: t("Here an eigenvalue has a positive real part, so some deviation grows.", "这里有一个本征值的实部为正，所以某个偏离会增长。"),
  },
  unstable: {
    name: t("Unstable fixed point", "不稳定不动点"),
    not: t(
      "Here both eigenvalues have negative real parts, so every deviation dies away.",
      "这里两个本征值的实部都为负，所以每个偏离都会消失。",
    ),
  },
};
const stabCase = (a: number, b: number, c: number, d: number, kind: [string, string]): Case<Stab> => {
  const tau = a + d;
  const det = a * d - b * c;
  const stable = tau < 0 && det > 0;
  return {
    q: t(
      `$J = \\begin{pmatrix}${a} & ${b}\\\\ ${c} & ${d}\\end{pmatrix}$`,
      `$J = \\begin{pmatrix}${a} & ${b}\\\\ ${c} & ${d}\\end{pmatrix}$`,
    ),
    k: stable ? "stable" : "unstable",
    reason: t(
      `$\\tau = ${tau}$, $\\Delta = ${det}$: ${kind[0]}, so the fixed point is **${stable ? "stable" : "unstable"}**.`,
      `$\\tau = ${tau}$，$\\Delta = ${det}$：${kind[1]}，所以不动点**${stable ? "稳定" : "不稳定"}**。`,
    ),
  };
};
const stabCases: readonly Case<Stab>[] = [
  stabCase(0, 1, -4, -1, ["$\\Delta > 0$ and $\\tau < 0$, a stable spiral", "$\\Delta > 0$ 且 $\\tau < 0$，稳定螺旋点"]),
  stabCase(0, 1, 4, 0, ["$\\Delta < 0$, a saddle", "$\\Delta < 0$，鞍点"]),
  stabCase(-3, 0, 0, -1, [
    "$\\Delta > 0$, $\\tau < 0$ and $\\tau^2 > 4\\Delta$, a stable node",
    "$\\Delta > 0$，$\\tau < 0$ 且 $\\tau^2 > 4\\Delta$，稳定结点",
  ]),
  stabCase(1, 2, -2, 1, ["$\\Delta > 0$ and $\\tau > 0$, an unstable spiral", "$\\Delta > 0$ 且 $\\tau > 0$，不稳定螺旋点"]),
  stabCase(0, 1, -9, -6, [
    "$\\tau^2 = 4\\Delta$ with $\\tau < 0$, a critically damped stable node",
    "$\\tau^2 = 4\\Delta$ 且 $\\tau < 0$，临界阻尼的稳定结点",
  ]),
  stabCase(2, 0, 0, 3, ["$\\Delta > 0$ and $\\tau > 0$, an unstable node", "$\\Delta > 0$ 且 $\\tau > 0$，不稳定结点"]),
  stabCase(-1, 2, -2, -1, ["$\\Delta > 0$ and $\\tau < 0$, a stable spiral", "$\\Delta > 0$ 且 $\\tau < 0$，稳定螺旋点"]),
  stabCase(-1, 2, 3, -1, ["$\\Delta < 0$, a saddle, whatever the trace", "$\\Delta < 0$，鞍点，与迹无关"]),
  stabCase(-2, 1, 1, -2, ["$\\Delta > 0$, $\\tau < 0$, a stable node", "$\\Delta > 0$，$\\tau < 0$，稳定结点"]),
  stabCase(0, 1, -1, 0.5, [
    "$\\Delta > 0$ and $\\tau > 0$, negative damping, an unstable spiral",
    "$\\Delta > 0$ 且 $\\tau > 0$，负阻尼，不稳定螺旋点",
  ]),
  stabCase(0, 1, -2, -0.5, [
    "$\\Delta > 0$ and $\\tau < 0$, a lightly damped stable spiral",
    "$\\Delta > 0$ 且 $\\tau < 0$，弱阻尼的稳定螺旋点",
  ]),
  stabCase(3, 1, 1, -2, ["$\\Delta < 0$, a saddle", "$\\Delta < 0$，鞍点"]),
];

const stabKP: KnowledgePointDef = {
  id: "stability-from-the-jacobian",
  title: t("Stability from the Jacobian", "由雅可比矩阵判断稳定性"),
  explanation: t(
    `${stateIntro.en}

The trace $\\tau$ and determinant $\\Delta$ decide the type:

- $\\Delta < 0$: real eigenvalues of opposite signs, a **saddle**, always unstable.
- $\\Delta > 0$, $\\tau < 0$: both real parts negative, **stable**, a node if $\\tau^2 > 4\\Delta$ and a spiral if $\\tau^2 < 4\\Delta$.
- $\\Delta > 0$, $\\tau > 0$: **unstable** node or spiral.

For a damped oscillator, $J = \\begin{pmatrix}0 & 1\\\\ -\\omega_0^2 & -2\\beta\\end{pmatrix}$: $\\Delta = \\omega_0^2$ and $\\tau = -2\\beta$, so it spirals in when underdamped.

> **Watch out.** $\\tau = 0$ with $\\Delta > 0$ is a **centre**, neither growing nor decaying in the linear approximation; the nonlinear terms then decide.`,
    `${stateIntro.zh}

迹 $\\tau$ 与行列式 $\\Delta$ 决定类型：

- $\\Delta < 0$：两个异号实本征值，**鞍点**，总是不稳定。
- $\\Delta > 0$，$\\tau < 0$：两个实部都为负，**稳定**；$\\tau^2 > 4\\Delta$ 时为结点，$\\tau^2 < 4\\Delta$ 时为螺旋点。
- $\\Delta > 0$，$\\tau > 0$：**不稳定**结点或螺旋点。

对阻尼振子，$J = \\begin{pmatrix}0 & 1\\\\ -\\omega_0^2 & -2\\beta\\end{pmatrix}$：$\\Delta = \\omega_0^2$，$\\tau = -2\\beta$，所以欠阻尼时螺旋向内。

> **注意。** $\\tau = 0$ 且 $\\Delta > 0$ 是**中心**，在线性近似下既不增长也不衰减；这时由非线性项决定。`,
  ),
  generate: (rng) => classify(rng, stabCategories, stabCases, t("Compute the trace and determinant of $J$. ✓", "计算 $J$ 的迹与行列式。✓")),
};

const saddleCases: readonly { a: number; b: number; c: number; d: number }[] = [
  { a: 0, b: 1, c: 4, d: 0 },
  { a: 0, b: 1, c: 9, d: -1 },
  { a: 1, b: 2, c: 3, d: -1 },
  { a: 0, b: 1, c: 2, d: 0.5 },
  { a: -1, b: 2, c: 3, d: -1 },
  { a: 0, b: 1, c: 16, d: -2 },
  { a: 2, b: 1, c: 1, d: -2 },
  { a: 0, b: 1, c: 1, d: 0 },
  { a: 3, b: 1, c: 1, d: -2 },
  { a: 0, b: 1, c: 25, d: -4 },
  { a: -2, b: 3, c: 2, d: 1 },
  { a: 0, b: 1, c: 6, d: 1 },
];

const saddleKP = quantityKP(
  "escape-time-from-a-saddle",
  t("The escape time from a saddle", "离开鞍点的时间"),
  t(
    `${stateIntro.en}

At a **saddle** ($\\Delta < 0$) one eigenvalue $\\mu_+$ is positive. Deviations along its eigenvector grow as $e^{\\mu_+t}$, so the time for a deviation to grow by a factor $e$ is

$$t_e = \\frac{1}{\\mu_+}, \\qquad \\mu_+ = \\frac\\tau2 + \\sqrt{\\frac{\\tau^2}{4} - \\Delta}.$$

Saddles organize state space: the orbits that lead into and out of them, the **separatrices**, divide regions of different motion.

> **Watch out.** Use the positive root; the negative one describes the direction along which the motion approaches the saddle.`,
    `${stateIntro.zh}

在**鞍点**（$\\Delta < 0$）处，有一个本征值 $\\mu_+$ 为正。沿其本征矢的偏离按 $e^{\\mu_+t}$ 增长，所以偏离增大 $e$ 倍所需时间为

$$t_e = \\frac{1}{\\mu_+}, \\qquad \\mu_+ = \\frac\\tau2 + \\sqrt{\\frac{\\tau^2}{4} - \\Delta}$$

鞍点组织了状态空间：进出鞍点的轨道，即**分界线**，把不同运动的区域分开。

> **注意。** 要用正根；负根描述的是运动趋近鞍点的方向。`,
  ),
  saddleCases,
  ({ a, b, c, d }) => {
    const tau = a + d;
    const det = a * d - b * c;
    const root = Math.sqrt((tau * tau) / 4 - det);
    const mu = tau / 2 + root;
    const te = 1 / mu;
    return {
      prompt: t(
        `Near a fixed point the deviations obey $\\dot{\\mathbf u} = J\\mathbf u$ with $J = \\begin{pmatrix}${a} & ${b}\\\\ ${c} & ${d}\\end{pmatrix}\\ \\mathrm{s^{-1}}$. How long does the fastest-growing deviation take to grow by a factor of $e$?`,
        `在不动点附近，偏离服从 $\\dot{\\mathbf u} = J\\mathbf u$，$J = \\begin{pmatrix}${a} & ${b}\\\\ ${c} & ${d}\\end{pmatrix}\\ \\mathrm{s^{-1}}$。增长最快的偏离增大 $e$ 倍需要多长时间？`,
      ),
      answer: te,
      unit: "s",
      mistakes: [
        miss(1 / Math.sqrt(-det), "Include the trace: μ₊ = τ/2 + √(τ²/4 − Δ).", "要计入迹：μ₊ = τ/2 + √(τ²/4 − Δ)。"),
        miss(-1 / (tau / 2 - root), "That is the decaying direction; use the positive eigenvalue.", "这是衰减的方向；要用正的本征值。"),
        miss(mu, "That is the rate μ₊; the time is 1/μ₊.", "这是速率 μ₊；时间是 1/μ₊。"),
      ],
      reason: t(
        `$\\tau = ${tau}$, $\\Delta = ${det}$, so $\\mu_+ = ${sh(tau / 2)} + \\sqrt{${sh((tau * tau) / 4)} + ${sh(-det)}} = ${sh(mu)}\\ \\mathrm{s^{-1}}$ and $t_e = 1/\\mu_+ = ${qv(te, "s")}$.`,
        `$\\tau = ${tau}$，$\\Delta = ${det}$，所以 $\\mu_+ = ${sh(tau / 2)} + \\sqrt{${sh((tau * tau) / 4)} + ${sh(-det)}} = ${sh(mu)}\\ \\mathrm{s^{-1}}$，$t_e = 1/\\mu_+ = ${qv(te, "s")}$。`,
      ),
      check: t(
        `The two eigenvalues $${sh(mu)}$ and $${sh(tau / 2 - root)}$ add to $\\tau = ${tau}$ and multiply to $\\Delta = ${det}$. ✓`,
        `两个本征值 $${sh(mu)}$ 与 $${sh(tau / 2 - root)}$ 之和为 $\\tau = ${tau}$，之积为 $\\Delta = ${det}$。✓`,
      ),
    };
  },
);

/** fixedPointsAndLinearStability is the topic of fixed points in state space and their stability from the Jacobian. */
export const fixedPointsAndLinearStability: TopicDef = {
  id: "fixed-points-and-linear-stability",
  title: t("Fixed Points and Linear Stability", "不动点与线性稳定性"),
  summary: t(
    "Find how fast a pendulum falls from upside down, θ₀ cosh ω₀t, tell stable from unstable fixed points by the trace and determinant of the Jacobian, and find the escape time 1/μ₊ from a saddle.",
    "求单摆从倒立位置倒下的快慢 θ₀ cosh ω₀t，用雅可比矩阵的迹与行列式区分稳定与不稳定不动点，并求离开鞍点的时间 1/μ₊。",
  ),
  strand: "mechanics",
  prerequisites: ["driven-damped-pendulum", "phase-space-and-liouvilles-theorem"],
  encompasses: [],
  intro: t(
    `A pendulum hanging down returns when nudged; balanced upside down, the slightest nudge sends it crashing over.

Every equilibrium of a nonlinear system can be judged the same way: zoom in until the equations become linear, and the eigenvalues of a two-by-two matrix tell whether deviations die away, spiral, or run off.

In this lesson we find fixed points and their stability.`,
    `下垂的单摆被轻推后会回来；倒立平衡时，最轻的一推就会让它翻倒。

非线性系统的每个平衡位置都可以这样判断：放大到方程变成线性的程度，一个二阶矩阵的本征值就说明偏离是消失、螺旋，还是跑掉。

这节课求不动点及其稳定性。`,
  ),
  knowledgePoints: [tiltKP, stabKP, saddleKP],
};

// Phase-space portraits and Poincaré sections

const portraitIntro = {
  en: `A **phase-space portrait** draws the orbits $(\\phi, \\dot\\phi)$ of a system for many starting points at once. For the undamped pendulum, energy conservation gives each orbit:

$$\\tfrac12\\dot\\phi^2 - \\omega_0^2\\cos\\phi = \\text{const}.$$

Small energies give closed loops around $(0, 0)$, oscillations; large energies give wavy lines that never close, rotations over the top. Between them runs the **separatrix**, the orbit of exactly the energy to reach the top, $\\dot\\phi = \\pm2\\omega_0\\cos(\\phi/2)$, which ends at the saddles $(\\pm\\pi, 0)$.`,
  zh: `**相空间图**一次画出系统从许多起点出发的轨道 $(\\phi, \\dot\\phi)$。对无阻尼单摆，能量守恒给出每条轨道：

$$\\tfrac12\\dot\\phi^2 - \\omega_0^2\\cos\\phi = \\text{常量}$$

能量小时得到绕 $(0, 0)$ 的闭合回路，即振动；能量大时得到永不闭合的波浪线，即越过顶点的转动。两者之间是**分界线**，即能量恰好够到达顶点的轨道 $\\dot\\phi = \\pm2\\omega_0\\cos(\\phi/2)$，它终止于鞍点 $(\\pm\\pi, 0)$。`,
};

/** portraitSvg draws the phase portrait of the pendulum for −π ≤ φ ≤ π: closed orbits, the separatrix and rotations. */
const portraitSvg = (): string => {
  const [cx, cy, sx, sy] = [170, 100, 130 / Math.PI, 30];
  const P = (phi: number, v: number): [number, number] => [cx + phi * sx, cy - v * sy];
  const branch = (E: number, sign: number, a: number, b: number) =>
    sample((p) => sign * Math.sqrt(Math.max(0, 2 * (E + Math.cos(p)))), b, 160, a).map(([p, v]) => P(p, v));
  const parts: string[] = [svgOpen(340, 200)];
  parts.push(`<line x1="20" y1="${cy}" x2="325" y2="${cy}" stroke-width="1"/>`);
  parts.push(`<polygon points="325,${cy} 317,${cy - 4} 317,${cy + 4}" fill="currentColor" stroke="none"/>`);
  parts.push(`<line x1="${cx}" y1="190" x2="${cx}" y2="12" stroke-width="1"/>`);
  parts.push(`<polygon points="${cx},8 ${cx - 4},16 ${cx + 4},16" fill="currentColor" stroke="none"/>`);
  for (const E of [-0.85, -0.5, 0, 0.5]) {
    const a = Math.acos(-E);
    const top = branch(E, 1, -a, a);
    const bottom = branch(E, -1, -a, a).reverse();
    parts.push(polyline([...top, ...bottom, top[0] ?? [cx, cy]], ' stroke-width="1.3"'));
  }
  for (const E of [1.6, 2.4]) {
    for (const s of [1, -1]) parts.push(polyline(branch(E, s, -Math.PI, Math.PI), ' stroke-width="1.3"'));
  }
  for (const s of [1, -1]) parts.push(polyline(branch(1, s, -Math.PI, Math.PI), ' stroke-width="2.2" class="accent"'));
  for (const p of [-Math.PI, Math.PI]) {
    const [x, y] = P(p, 0);
    parts.push(`<circle cx="${r2(x)}" cy="${r2(y)}" r="3.5" fill="currentColor" stroke="none"/>`);
    parts.push(svgText(x, y + 18, p < 0 ? "−π" : "π"));
  }
  parts.push(`<circle cx="${cx}" cy="${cy}" r="3.5" fill="currentColor" stroke="none"/>`);
  parts.push(svgText(330, cy + 16, "φ"));
  parts.push(svgText(cx + 10, 18, "φ̇", "start"));
  parts.push("</svg>");
  return parts.join("");
};

const portraitFigure = fig(
  portraitSvg(),
  "The phase portrait of a pendulum, angular velocity against angle from −π to π. Closed loops around the origin are oscillations; wavy lines above and below are rotations over the top. The thick separatrix, shaped like an eye, joins the saddle points at φ = ±π, which are the same upside-down position.",
  "单摆的相空间图，角速度对角度作图，角度从 −π 到 π。绕原点的闭合回路是振动；上下的波浪线是越过顶点的转动。粗线所示形如眼睛的分界线连接 φ = ±π 处的鞍点，它们是同一个倒立位置。",
);

const ampCases: readonly { L: number; v: number }[] = [
  { L: 1, v: 2 },
  { L: 0.5, v: 1.5 },
  { L: 2, v: 5 },
  { L: 1, v: 5.5 },
  { L: 0.8, v: 3 },
  { L: 1.5, v: 1 },
  { L: 0.3, v: 2.2 },
  { L: 2.5, v: 8 },
  { L: 1.2, v: 4 },
  { L: 0.6, v: 4.2 },
  { L: 3, v: 6 },
  { L: 0.4, v: 0.8 },
];

const ampKP = quantityKP(
  "amplitude-from-the-speed-at-the-bottom",
  t("The amplitude from the speed at the bottom", "由最低点的速度求振幅"),
  t(
    `${portraitIntro.en}

{{figure 0}}

An orbit through the bottom with speed $v$ has energy $\\tfrac12mv^2$ above the bottom, so it turns back where $mgL(1 - \\cos A) = \\tfrac12mv^2$:

$$\\cos A = 1 - \\frac{v^2}{2gL},$$

provided $v < 2\\sqrt{gL}$. At $v = 2\\sqrt{gL}$ the orbit is the separatrix; faster, the pendulum goes over the top.

> **Watch out.** The small-angle estimate $A = v/\\sqrt{gL}$ underestimates large amplitudes; use the energy equation.`,
    `${portraitIntro.zh}

{{figure 0}}

以速度 $v$ 经过最低点的轨道，其能量比最低点高 $\\tfrac12mv^2$，所以它在 $mgL(1 - \\cos A) = \\tfrac12mv^2$ 处返回：

$$\\cos A = 1 - \\frac{v^2}{2gL}，$$

前提是 $v < 2\\sqrt{gL}$。$v = 2\\sqrt{gL}$ 时轨道就是分界线；更快时单摆越过顶点。

> **注意。** 小角度估计 $A = v/\\sqrt{gL}$ 会低估大振幅；要用能量方程。`,
  ),
  ampCases,
  ({ L, v }) => {
    const A = (Math.acos(1 - (v * v) / (2 * g * L)) * 180) / Math.PI;
    return {
      prompt: withT(
        t(
          `A pendulum of length $${L}\\ \\mathrm{m}$ passes its lowest point at $${v}\\ \\mathrm{m/s}$. Find its amplitude.`,
          `长 $${L}\\ \\mathrm{m}$ 的单摆以 $${v}\\ \\mathrm{m/s}$ 的速度经过最低点。求它的振幅。`,
        ),
        takeG,
      ),
      answer: A,
      unit: "°",
      mistakes: [
        miss(
          (v / Math.sqrt(g * L)) * (180 / Math.PI),
          "The small-angle estimate fails for large swings: use energy.",
          "小角度估计对大摆幅不成立：要用能量。",
        ),
        miss(
          (Math.acos(1 - (v * v) / (g * L)) * 180) / Math.PI,
          "Kinetic energy is ½mv²: cos A = 1 − v²/2gL.",
          "动能是 ½mv²：cos A = 1 − v²/2gL。",
        ),
        miss(
          (Math.asin(Math.min(1, (v * v) / (2 * g * L))) * 180) / Math.PI,
          "The height risen is L(1 − cos A).",
          "上升的高度为 L(1 − cos A)。",
        ),
      ],
      reason: t(
        `$\\cos A = 1 - \\dfrac{${v}^2}{2 \\times 9.8 \\times ${L}} = ${sh(1 - (v * v) / (2 * g * L), 4)}$, so $A = ${qv(A, "°")}$.`,
        `$\\cos A = 1 - \\dfrac{${v}^2}{2 \\times 9.8 \\times ${L}} = ${sh(1 - (v * v) / (2 * g * L), 4)}$，所以 $A = ${qv(A, "°")}$。`,
      ),
      check: t(
        `The speed is below $2\\sqrt{gL} = ${qv(2 * Math.sqrt(g * L), "m/s")}$, so the orbit is a closed loop inside the separatrix and the amplitude is below $180^\\circ$. ✓`,
        `速度低于 $2\\sqrt{gL} = ${qv(2 * Math.sqrt(g * L), "m/s")}$，所以轨道是分界线内的闭合回路，振幅小于 $180^\\circ$。✓`,
      ),
    };
  },
  [portraitFigure],
);

const sepCases: readonly { L: number; deg: number }[] = [
  { L: 1, deg: 0 },
  { L: 0.5, deg: 90 },
  { L: 2, deg: 60 },
  { L: 1, deg: 120 },
  { L: 0.25, deg: 30 },
  { L: 1.5, deg: 150 },
  { L: 0.8, deg: 45 },
  { L: 3, deg: 0 },
  { L: 0.4, deg: 135 },
  { L: 1.2, deg: 100 },
  { L: 2.5, deg: 170 },
  { L: 0.6, deg: 75 },
];

const sepKP = quantityKP(
  "motion-on-the-separatrix",
  t("Motion on the separatrix", "分界线上的运动"),
  t(
    `${portraitIntro.en}

On the separatrix the energy equals that of the pendulum at rest upside down, $\\tfrac12\\dot\\phi^2 - \\omega_0^2\\cos\\phi = \\omega_0^2$, so

$$\\dot\\phi = 2\\omega_0\\cos\\frac\\phi2, \\qquad \\omega_0 = \\sqrt{g/L}.$$

At the bottom $\\dot\\phi = 2\\omega_0$; approaching the top it slows to zero and takes infinitely long to arrive, which is why the separatrix ends at the saddle.

{{figure 0}}

> **Watch out.** The half angle: at $\\phi = 90^\\circ$ the factor is $\\cos 45^\\circ$, not $\\cos 90^\\circ$.`,
    `${portraitIntro.zh}

在分界线上，能量等于单摆倒立静止时的能量，$\\tfrac12\\dot\\phi^2 - \\omega_0^2\\cos\\phi = \\omega_0^2$，所以

$$\\dot\\phi = 2\\omega_0\\cos\\frac\\phi2, \\qquad \\omega_0 = \\sqrt{g/L}$$

在最低点 $\\dot\\phi = 2\\omega_0$；接近顶点时它慢到零，要无限长时间才能到达，所以分界线终止于鞍点。

{{figure 0}}

> **注意。** 用半角：$\\phi = 90^\\circ$ 时因子是 $\\cos 45^\\circ$，不是 $\\cos 90^\\circ$。`,
  ),
  sepCases,
  ({ L, deg }) => {
    const w = Math.sqrt(g / L);
    const om = 2 * w * Math.cos(rad(deg / 2));
    return {
      prompt: withT(
        t(
          `A pendulum of length $${L}\\ \\mathrm{m}$ (a light rod) moves on its separatrix, with just enough energy to reach the top. Find its angular speed at $\\phi = ${deg}^\\circ$ from the bottom.`,
          `长 $${L}\\ \\mathrm{m}$ 的单摆（轻杆）沿分界线运动，能量恰好够到达顶点。求它在离最低点 $\\phi = ${deg}^\\circ$ 处的角速度。`,
        ),
        takeG,
      ),
      answer: om,
      unit: "rad/s",
      mistakes: [
        miss(2 * w * Math.cos(rad(deg)), "Use the half angle: cos(φ/2).", "要用半角：cos(φ/2)。"),
        miss(w * Math.cos(rad(deg / 2)), "The speed at the bottom is 2ω₀.", "最低点的角速度是 2ω₀。"),
        miss(
          2 * Math.sqrt(g * L) * Math.cos(rad(deg / 2)),
          "That is a linear speed in m/s; divide by L.",
          "这是以 m/s 为单位的线速度；要除以 L。",
        ),
      ],
      reason: t(
        `$\\omega_0 = \\sqrt{9.8/${L}} = ${sh(w)}\\ \\mathrm{rad/s}$, so $\\dot\\phi = 2 \\times ${sh(w)} \\times \\cos ${deg / 2}^\\circ = ${qv(om, "rad/s")}$.`,
        `$\\omega_0 = \\sqrt{9.8/${L}} = ${sh(w)}\\ \\mathrm{rad/s}$，所以 $\\dot\\phi = 2 \\times ${sh(w)} \\times \\cos ${deg / 2}^\\circ = ${qv(om, "rad/s")}$。`,
      ),
      check: t(
        `Energy: $\\tfrac12 \\times ${sh(om)}^2 - ${sh(w * w)}\\cos ${deg}^\\circ = ${sh(0.5 * om * om - w * w * Math.cos(rad(deg)))}$, equal to $\\omega_0^2 = ${sh(w * w)}$. ✓`,
        `能量：$\\tfrac12 \\times ${sh(om)}^2 - ${sh(w * w)}\\cos ${deg}^\\circ = ${sh(0.5 * om * om - w * w * Math.cos(rad(deg)))}$，等于 $\\omega_0^2 = ${sh(w * w)}$。✓`,
      ),
    };
  },
  [portraitFigure],
);

type Sect = "regular" | "chaotic";
const sectCategories: Record<Sect, Category> = {
  regular: {
    name: t("Regular motion", "规则运动"),
    not: t(
      "This is the sign of chaos: no finite set of points or smooth curve describes it.",
      "这是混沌的迹象：没有有限个点或光滑曲线能描述它。",
    ),
  },
  chaotic: {
    name: t("Chaotic motion", "混沌运动"),
    not: t("This is regular: the section is a finite set of points or a smooth curve.", "这是规则的：截面是有限个点或一条光滑曲线。"),
  },
};
const sectCase = (k: Sect, en: string, zh: string, whyEn: string, whyZh: string): Case<Sect> => ({
  q: t(en, zh),
  k,
  reason: t(`${whyEn} **${k === "regular" ? "Regular" : "Chaotic"}**.`, `${whyZh}**${k === "regular" ? "规则" : "混沌"}**。`),
});
const sectCases: readonly Case<Sect>[] = [
  sectCase(
    "regular",
    "After the transient, the Poincaré section shows a single point.",
    "暂态之后，庞加莱截面只显示一个点。",
    "Period one: the state repeats every drive cycle.",
    "周期一：状态每个驱动周期重复一次。",
  ),
  sectCase(
    "chaotic",
    "The Poincaré section is a scatter of thousands of points with a fine, folded, layered structure.",
    "庞加莱截面是成千上万个点的散布，具有精细的、折叠的层状结构。",
    "A strange attractor.",
    "这是奇怪吸引子。",
  ),
  sectCase(
    "regular",
    "The Poincaré section shows two points visited alternately.",
    "庞加莱截面显示两个点轮流被访问。",
    "A period-2 orbit.",
    "周期二轨道。",
  ),
  sectCase(
    "chaotic",
    "Two runs started $10^{-6}\\ \\mathrm{rad}$ apart differ by a whole radian after 30 drive cycles.",
    "起初相差 $10^{-6}\\ \\mathrm{rad}$ 的两次运行在 30 个驱动周期后相差整整一弧度。",
    "Exponential divergence, a positive Lyapunov exponent.",
    "指数分离，李雅普诺夫指数为正。",
  ),
  sectCase(
    "regular",
    "The Poincaré section shows three points, visited in turn forever.",
    "庞加莱截面显示三个点，永远轮流被访问。",
    "A period-3 orbit.",
    "周期三轨道。",
  ),
  sectCase(
    "chaotic",
    "The motion's frequency spectrum is broad and continuous instead of a few sharp lines.",
    "运动的频谱是宽而连续的，而不是几条尖锐的谱线。",
    "Broadband noise from a deterministic system.",
    "确定性系统产生的宽带噪声。",
  ),
  sectCase(
    "regular",
    "For an undriven, undamped pendulum, the points of the section fill a smooth closed curve.",
    "对无驱动、无阻尼的单摆，截面上的点填满一条光滑闭合曲线。",
    "Quasiperiodic or periodic motion on a smooth curve, not chaos.",
    "光滑曲线上的准周期或周期运动，不是混沌。",
  ),
  sectCase(
    "chaotic",
    "The measured Lyapunov exponent is $+0.2$ per drive cycle.",
    "测得的李雅普诺夫指数为每个驱动周期 $+0.2$。",
    "$\\lambda > 0$.",
    "$\\lambda > 0$。",
  ),
  sectCase(
    "regular",
    "Two runs started $10^{-6}\\ \\mathrm{rad}$ apart approach each other until their difference is too small to measure.",
    "起初相差 $10^{-6}\\ \\mathrm{rad}$ 的两次运行彼此靠拢，直到差别小到无法测量。",
    "Converging orbits, $\\lambda < 0$.",
    "轨道收敛，$\\lambda < 0$。",
  ),
  sectCase(
    "chaotic",
    "The angle never repeats, though it stays bounded, and the section shows no finite set of points or smooth curve.",
    "角度虽然有界却从不重复，截面上既没有有限个点，也没有光滑曲线。",
    "Aperiodic bounded motion of a driven, damped system.",
    "受驱阻尼系统的非周期有界运动。",
  ),
  sectCase(
    "regular",
    "The Poincaré section shows four points, two close pairs.",
    "庞加莱截面显示四个点，两两靠近成对。",
    "A period-4 orbit after two doublings.",
    "两次倍化后的周期四轨道。",
  ),
  sectCase(
    "chaotic",
    "Zooming in on the attractor reveals the same layered structure again and again.",
    "放大吸引子，一再看到同样的层状结构。",
    "A fractal, strange attractor.",
    "分形的奇怪吸引子。",
  ),
];

const sectKP: KnowledgePointDef = {
  id: "reading-a-poincare-section",
  title: t("Reading a Poincaré section", "读庞加莱截面"),
  explanation: t(
    `${portraitIntro.en}

For a driven pendulum the state space has three dimensions, $(\\phi, \\dot\\phi, t)$, and orbits tangle. A **Poincaré section** records $(\\phi, \\dot\\phi)$ only once per drive cycle, at the same phase of the drive. Then

- a period-$n$ motion leaves $n$ points;
- quasiperiodic motion fills a smooth closed curve;
- chaotic motion leaves a cloud of points on a **strange attractor**, with structure on every scale, a fractal.

> **Watch out.** Many points alone do not mean chaos: a smooth curve is regular motion. Chaos shows as a fractal set, exponential divergence or a broad spectrum.`,
    `${portraitIntro.zh}

受驱单摆的状态空间是三维的 $(\\phi, \\dot\\phi, t)$，轨道相互缠绕。**庞加莱截面**只在每个驱动周期的同一相位记录一次 $(\\phi, \\dot\\phi)$。于是

- 周期 $n$ 的运动留下 $n$ 个点；
- 准周期运动填满一条光滑闭合曲线；
- 混沌运动在**奇怪吸引子**上留下一团点，每个尺度上都有结构，是分形。

> **注意。** 点多本身并不意味着混沌：光滑曲线是规则运动。混沌表现为分形点集、指数分离或宽频谱。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      sectCategories,
      sectCases,
      t(
        "Ask whether the motion repeats, lies on a smooth curve, or diverges exponentially. ✓",
        "看运动是否重复、是否位于光滑曲线上、是否指数分离。✓",
      ),
    ),
};

/** phasePortraitsAndPoincareSections is the topic of phase-space portraits of the pendulum and Poincaré sections of driven motion. */
export const phasePortraitsAndPoincareSections: TopicDef = {
  id: "phase-portraits-and-poincare-sections",
  title: t("Phase-Space Portraits and Poincaré Sections", "相空间图与庞加莱截面"),
  summary: t(
    "Read the phase portrait of a pendulum: find amplitudes from cos A = 1 − v²/2gL and speeds on the separatrix 2ω₀ cos(φ/2), and tell regular from chaotic motion by its Poincaré section.",
    "读单摆的相空间图：由 cos A = 1 − v²/2gL 求振幅，求分界线上的角速度 2ω₀ cos(φ/2)，并由庞加莱截面区分规则运动与混沌运动。",
  ),
  strand: "mechanics",
  prerequisites: ["fixed-points-and-linear-stability", "sensitivity-and-lyapunov-exponents"],
  encompasses: [],
  intro: t(
    `A single picture can show every motion a pendulum is capable of: swings, rotations, and the knife-edge orbit between them.

Phase-space portraits give that picture, and Poincaré sections, a stroboscope in state space, tame the tangled orbits of driven systems. A handful of dots means regular motion; a fractal cloud means chaos.

In this lesson we read phase portraits and Poincaré sections.`,
    `一张图就能显示单摆所能做的每一种运动：摆动、转动，以及两者之间刀锋般的轨道。

相空间图给出这张图；庞加莱截面是状态空间中的频闪仪，它理顺受驱系统缠绕的轨道。寥寥几个点意味着规则运动；分形的点云意味着混沌。

这节课读相空间图与庞加莱截面。`,
  ),
  knowledgePoints: [ampKP, sepKP, sectKP],
};

// The two-body problem and the reduced mass

const twoBodyIntro = {
  en: `Two bodies interacting only with each other, with a force along the line joining them, reduce to one. Their centre of mass $\\mathbf R = (m_1\\mathbf r_1 + m_2\\mathbf r_2)/M$ moves uniformly, and the relative position $\\mathbf r = \\mathbf r_1 - \\mathbf r_2$ obeys

$$\\mu\\ddot{\\mathbf r} = \\mathbf F(\\mathbf r), \\qquad \\mu = \\frac{m_1m_2}{m_1 + m_2},$$

the equation of a single body of the **reduced mass** $\\mu$ moving about a fixed centre. In the centre-of-mass frame each body moves on a copy of the relative orbit, scaled down:

$$\\mathbf r_1 = \\frac{m_2}{M}\\mathbf r, \\qquad \\mathbf r_2 = -\\frac{m_1}{M}\\mathbf r, \\qquad M = m_1 + m_2.$$`,
  zh: `只彼此相互作用、力沿两者连线的两个物体，可以化为一个。它们的质心 $\\mathbf R = (m_1\\mathbf r_1 + m_2\\mathbf r_2)/M$ 匀速运动，相对位置 $\\mathbf r = \\mathbf r_1 - \\mathbf r_2$ 满足

$$\\mu\\ddot{\\mathbf r} = \\mathbf F(\\mathbf r), \\qquad \\mu = \\frac{m_1m_2}{m_1 + m_2}，$$

这正是质量为**约化质量** $\\mu$ 的单个物体绕固定中心运动的方程。在质心系中，每个物体都在相对轨道按比例缩小的复本上运动：

$$\\mathbf r_1 = \\frac{m_2}{M}\\mathbf r, \\qquad \\mathbf r_2 = -\\frac{m_1}{M}\\mathbf r, \\qquad M = m_1 + m_2$$`,
};

const muCases: readonly { a: number; b: number }[] = [
  { a: 2, b: 3 },
  { a: 1, b: 1 },
  { a: 5, b: 0.5 },
  { a: 10, b: 40 },
  { a: 0.2, b: 0.3 },
  { a: 70, b: 30 },
  { a: 1.5, b: 6 },
  { a: 100, b: 1 },
  { a: 4, b: 12 },
  { a: 0.6, b: 0.9 },
  { a: 25, b: 75 },
  { a: 8, b: 2 },
];

const muKP = quantityKP(
  "reduced-mass",
  t("The reduced mass", "约化质量"),
  t(
    `${twoBodyIntro.en}

The reduced mass is always less than the smaller mass. When one body is much heavier, $\\mu$ is nearly the light mass: for the Earth and the Sun, $\\mu$ differs from the Earth's mass by three parts in a million. For equal masses, $\\mu = m/2$.

> **Watch out.** $\\mu$ is the product over the sum, not the sum or the average; and it replaces only the mass in the relative motion, while the total mass $M$ carries the centre of mass.`,
    `${twoBodyIntro.zh}

约化质量总小于较小的那个质量。当一个物体重得多时，$\\mu$ 几乎就是轻的那个质量：对地球与太阳，$\\mu$ 与地球质量只差百万分之三。两质量相等时 $\\mu = m/2$。

> **注意。** $\\mu$ 是积除以和，不是和，也不是平均值；它只替代相对运动中的质量，质心的运动则由总质量 $M$ 承载。`,
  ),
  muCases,
  ({ a, b }) => {
    const mu = (a * b) / (a + b);
    return {
      prompt: t(
        `Two pucks of masses $${a}\\ \\mathrm{kg}$ and $${b}\\ \\mathrm{kg}$ on an air table are joined by a spring. Find the reduced mass of the pair.`,
        `气垫桌上质量为 $${a}\\ \\mathrm{kg}$ 与 $${b}\\ \\mathrm{kg}$ 的两个冰球用弹簧相连。求这一对的约化质量。`,
      ),
      answer: mu,
      unit: "kg",
      mistakes: [
        miss(a + b, "That is the total mass; μ = m₁m₂/(m₁ + m₂).", "这是总质量；μ = m₁m₂/(m₁ + m₂)。"),
        miss((a + b) / 2, "μ is not the average mass.", "μ 不是平均质量。"),
        miss(a * b, "Divide the product by the sum.", "要把积除以和。"),
      ],
      reason: t(
        `$\\mu = \\dfrac{${a} \\times ${b}}{${a} + ${b}} = \\dfrac{${sh(a * b)}}{${sh(a + b)}} = ${qv(mu, "kg")}$.`,
        `$\\mu = \\dfrac{${a} \\times ${b}}{${a} + ${b}} = \\dfrac{${sh(a * b)}}{${sh(a + b)}} = ${qv(mu, "kg")}$。`,
      ),
      check: t(
        `$\\mu$ is less than the smaller mass, $${Math.min(a, b)}\\ \\mathrm{kg}$${a === b ? ", and for equal masses it is exactly half of either" : ""}. ✓`,
        `$\\mu$ 小于较小的质量 $${Math.min(a, b)}\\ \\mathrm{kg}$${a === b ? "，两质量相等时恰为任一质量的一半" : ""}。✓`,
      ),
    };
  },
);

const binaryCases: readonly { m1: number; m2: number; a: number }[] = [
  { m1: 1, m2: 1, a: 1 },
  { m1: 2, m2: 1, a: 3 },
  { m1: 0.8, m2: 0.4, a: 0.5 },
  { m1: 10, m2: 6, a: 20 },
  { m1: 1.5, m2: 0.5, a: 2 },
  { m1: 3, m2: 3, a: 10 },
  { m1: 1.1, m2: 0.9, a: 23 },
  { m1: 5, m2: 2, a: 0.2 },
  { m1: 0.6, m2: 0.3, a: 4 },
  { m1: 20, m2: 12, a: 50 },
  { m1: 1, m2: 0.1, a: 0.05 },
  { m1: 2.5, m2: 1.5, a: 8 },
];

const binaryKP = quantityKP(
  "period-of-a-binary-star",
  t("The period of a binary star", "双星的周期"),
  t(
    `${twoBodyIntro.en}

For gravity, $F = Gm_1m_2/r^2 = G M\\mu/r^2$, so the relative orbit is a Kepler orbit about a centre of mass $M = m_1 + m_2$. Kepler's third law becomes

$$T^2 = \\frac{4\\pi^2a^3}{G(m_1 + m_2)},$$

with $a$ the semimajor axis of the relative orbit, the whole separation for a circular orbit. In years, astronomical units and solar masses this is simply $T^2 = a^3/(m_1 + m_2)$, since the Earth gives $1 = 1/1$.

> **Watch out.** Use the total mass, not one star's mass, and the separation of the stars, not one star's distance from the centre of mass.`,
    `${twoBodyIntro.zh}

对引力，$F = Gm_1m_2/r^2 = G M\\mu/r^2$，所以相对轨道是绕质量为 $M = m_1 + m_2$ 的中心的开普勒轨道。开普勒第三定律变为

$$T^2 = \\frac{4\\pi^2a^3}{G(m_1 + m_2)}，$$

$a$ 是相对轨道的半长轴，对圆轨道就是两星的整个距离。以年、天文单位和太阳质量为单位，这就是 $T^2 = a^3/(m_1 + m_2)$，因为地球给出 $1 = 1/1$。

> **注意。** 要用总质量，而不是一颗星的质量；要用两星之间的距离，而不是一颗星到质心的距离。`,
  ),
  binaryCases,
  ({ m1, m2, a }) => {
    const M = m1 + m2;
    const T = Math.sqrt(a ** 3 / M);
    return {
      prompt: t(
        `Two stars of $${m1}$ and $${m2}$ solar masses orbit each other in circles, $${a}$ astronomical units apart. Find their orbital period in years.`,
        `质量分别为 $${m1}$ 个和 $${m2}$ 个太阳质量的两颗恒星沿圆轨道互绕，相距 $${a}$ 个天文单位。求它们的公转周期（以年计）。`,
      ),
      answer: T,
      unit: "",
      mistakes: [
        miss(Math.sqrt(a ** 3 / m1), "Use the total mass m₁ + m₂.", "要用总质量 m₁ + m₂。"),
        miss(
          Math.sqrt(((a * m2) / M) ** 3 / M),
          "a is the whole separation, not one star's distance from the centre of mass.",
          "a 是两星的整个距离，不是一颗星到质心的距离。",
        ),
        miss(a ** 1.5 / M, "T² = a³/M: take the square root of the mass too.", "T² = a³/M：质量也要开平方。"),
      ],
      reason: t(
        `$T^2 = \\dfrac{a^3}{m_1 + m_2} = \\dfrac{${a}^3}{${sh(M)}} = ${sh(a ** 3 / M)}$, so $T = ${qv(T, "")}$ years.`,
        `$T^2 = \\dfrac{a^3}{m_1 + m_2} = \\dfrac{${a}^3}{${sh(M)}} = ${sh(a ** 3 / M)}$，所以 $T = ${qv(T, "")}$ 年。`,
      ),
      check: t(
        `A planet of negligible mass at $${a}\\ \\mathrm{AU}$ from a single star of $${sh(M)}$ solar masses would have the same period: only the total mass enters. ✓`,
        `一颗质量可忽略的行星，在距一颗 $${sh(M)}$ 倍太阳质量的单星 $${a}$ 个天文单位处，周期相同：只有总质量出现。✓`,
      ),
    };
  },
);

const wobbleCases: readonly { m1: number; m2: number; a: number; heavy: boolean }[] = [
  { m1: 5.97e24, m2: 7.35e22, a: 384400, heavy: true },
  { m1: 5.97e24, m2: 7.35e22, a: 384400, heavy: false },
  { m1: 1.99e30, m2: 1.9e27, a: 7.78e8, heavy: true },
  { m1: 1.3e22, m2: 1.59e21, a: 19600, heavy: true },
  { m1: 1.3e22, m2: 1.59e21, a: 19600, heavy: false },
  { m1: 4, m2: 1, a: 1000, heavy: false },
  { m1: 3, m2: 2, a: 5000, heavy: true },
  { m1: 1.99e30, m2: 5.97e24, a: 1.496e8, heavy: true },
  { m1: 2, m2: 1, a: 9000, heavy: true },
  { m1: 6, m2: 1, a: 700, heavy: false },
  { m1: 1.99e30, m2: 5.68e26, a: 1.43e9, heavy: true },
  { m1: 10, m2: 3, a: 2600, heavy: false },
];

const wobbleKP = quantityKP(
  "orbits-about-the-centre-of-mass",
  t("Orbits about the centre of mass", "绕质心的轨道"),
  t(
    `${twoBodyIntro.en}

So the heavier body moves on the smaller circle: $r_1 = a\\,m_2/M$ and $r_2 = a\\,m_1/M$, with $r_1 + r_2 = a$ and $m_1r_1 = m_2r_2$. Both go round in the same period, so their speeds are in the same ratio as their radii. The Earth swings about $4700\\ \\mathrm{km}$ around the Earth–Moon centre of mass, and the Sun's wobble due to Jupiter, seen as a periodic Doppler shift, is how most early exoplanets were found.

> **Watch out.** Each body's distance from the centre of mass is proportional to the **other** body's mass.`,
    `${twoBodyIntro.zh}

所以较重的物体在较小的圆上运动：$r_1 = a\\,m_2/M$，$r_2 = a\\,m_1/M$，且 $r_1 + r_2 = a$，$m_1r_1 = m_2r_2$。两者周期相同，所以速率之比等于半径之比。地球绕地月质心摆动约 $4700\\ \\mathrm{km}$；太阳因木星而产生的摆动表现为周期性的多普勒频移，早期的系外行星大多是这样发现的。

> **注意。** 每个物体到质心的距离正比于**另一个**物体的质量。`,
  ),
  wobbleCases,
  ({ m1, m2, a, heavy }) => {
    const M = m1 + m2;
    const r = heavy ? (a * m2) / M : (a * m1) / M;
    const big = m1 > 1e10;
    const n1 = big ? `${sh(m1)}\\ \\mathrm{kg}` : `${m1}\\ \\mathrm{kg}`;
    const n2 = big ? `${sh(m2)}\\ \\mathrm{kg}` : `${m2}\\ \\mathrm{kg}`;
    return {
      prompt: t(
        `Two bodies of masses $${n1}$ and $${n2}$ orbit their common centre of mass, $${sh(a)}\\ \\mathrm{km}$ apart. How far is the ${heavy ? "heavier" : "lighter"} body from the centre of mass?`,
        `质量为 $${n1}$ 与 $${n2}$ 的两个物体绕它们共同的质心运行，相距 $${sh(a)}\\ \\mathrm{km}$。${heavy ? "较重" : "较轻"}的物体离质心多远？`,
      ),
      answer: r,
      unit: "km",
      mistakes: [
        miss(
          heavy ? (a * m1) / M : (a * m2) / M,
          "Each distance is proportional to the other body's mass.",
          "每个距离正比于另一个物体的质量。",
        ),
        miss(a / 2, "The centre of mass is not midway unless the masses are equal.", "除非两质量相等，质心不在正中。"),
        miss(heavy ? (a * m2) / m1 : (a * m1) / m2, "Divide by the total mass m₁ + m₂.", "要除以总质量 m₁ + m₂。"),
      ],
      reason: t(
        `$r_{${heavy ? "1" : "2"}} = a\\dfrac{m_{${heavy ? "2" : "1"}}}{m_1 + m_2} = ${sh(a)} \\times \\dfrac{${sh(heavy ? m2 : m1)}}{${sh(M)}} = ${qv(r, "km")}$.`,
        `$r_{${heavy ? "1" : "2"}} = a\\dfrac{m_{${heavy ? "2" : "1"}}}{m_1 + m_2} = ${sh(a)} \\times \\dfrac{${sh(heavy ? m2 : m1)}}{${sh(M)}} = ${qv(r, "km")}$。`,
      ),
      check: t(
        `The other body is $${sh(a - r)}\\ \\mathrm{km}$ away, and $${sh(heavy ? m1 : m2)} \\times ${sh(r)} = ${sh((heavy ? m1 : m2) * r)}$ equals $${sh(heavy ? m2 : m1)} \\times ${sh(a - r)} = ${sh((heavy ? m2 : m1) * (a - r))}$. ✓`,
        `另一个物体相距 $${sh(a - r)}\\ \\mathrm{km}$，而 $${sh(heavy ? m1 : m2)} \\times ${sh(r)} = ${sh((heavy ? m1 : m2) * r)}$ 等于 $${sh(heavy ? m2 : m1)} \\times ${sh(a - r)} = ${sh((heavy ? m2 : m1) * (a - r))}$。✓`,
      ),
    };
  },
);

/** twoBodyProblem is the topic of the two-body problem: the reduced mass, binary periods and orbits about the centre of mass. */
export const twoBodyProblem: TopicDef = {
  id: "two-body-problem-and-reduced-mass",
  title: t("The Two-Body Problem and the Reduced Mass", "二体问题与约化质量"),
  summary: t(
    "Reduce two bodies to one of reduced mass μ = m₁m₂/(m₁ + m₂), find the period of a binary star from T² = a³/(m₁ + m₂), and find each body's orbit about the centre of mass.",
    "把两个物体化为一个约化质量 μ = m₁m₂/(m₁ + m₂) 的物体，由 T² = a³/(m₁ + m₂) 求双星的周期，并求每个物体绕质心的轨道。",
  ),
  strand: "mechanics",
  prerequisites: ["kepler-orbits", "centre-of-mass"],
  encompasses: [],
  intro: t(
    `The Moon does not orbit the Earth's centre; the Earth and the Moon both orbit a point between them.

Every isolated pair, two stars or a planet and its sun, behaves like this, and the problem of two moving bodies turns into the problem of one body about a fixed centre, with a mass that is neither of theirs.

In this lesson we solve the two-body problem.`,
    `月球并不绕地心运行；地球和月球都绕它们之间的一点运行。

每一对孤立的物体，无论是两颗恒星，还是一颗行星和它的太阳，都是如此；两个运动物体的问题变成一个物体绕固定中心的问题，而这个物体的质量不是两者中任何一个的质量。

这节课求解二体问题。`,
  ),
  knowledgePoints: [muKP, binaryKP, wobbleKP],
};

// Collisions in the centre-of-mass frame

const cmFrameIntro = {
  en: `In the **centre-of-mass (CM) frame**, moving at $\\mathbf V = (m_1\\mathbf v_1 + m_2\\mathbf v_2)/M$, the total momentum is zero: the two particles approach with equal and opposite momenta and leave with equal and opposite momenta. In an elastic collision each keeps its speed and is merely turned through the same **CM scattering angle** $\\theta$. The motion of the centre of mass carries kinetic energy $\\tfrac12MV^2$ that no collision can change; only the rest,

$$K_{\\text{CM}} = \\tfrac12\\mu v_{\\text{rel}}^2,$$

is available to break, deform or excite the particles.`,
  zh: `在以 $\\mathbf V = (m_1\\mathbf v_1 + m_2\\mathbf v_2)/M$ 运动的**质心系**中，总动量为零：两个粒子以等大反向的动量靠近，又以等大反向的动量离开。弹性碰撞中，每个粒子保持速率，只是转过同一个**质心系散射角** $\\theta$。质心运动携带的动能 $\\tfrac12MV^2$ 是任何碰撞都改变不了的；只有其余部分

$$K_{\\text{质心}} = \\tfrac12\\mu v_{\\text{相对}}^2$$

可以用来打碎、变形或激发粒子。`,
};

const availCases: readonly { m1: number; m2: number; v: number }[] = [
  { m1: 2, m2: 3, v: 4 },
  { m1: 1, m2: 1, v: 10 },
  { m1: 0.5, m2: 2, v: 6 },
  { m1: 1500, m2: 1000, v: 20 },
  { m1: 0.1, m2: 0.4, v: 15 },
  { m1: 4, m2: 1, v: 3 },
  { m1: 60, m2: 90, v: 2 },
  { m1: 0.2, m2: 0.2, v: 8 },
  { m1: 3, m2: 9, v: 5 },
  { m1: 1200, m2: 3000, v: 12 },
  { m1: 0.05, m2: 0.15, v: 30 },
  { m1: 8, m2: 2, v: 2.5 },
];

const availKP = quantityKP(
  "energy-available-in-a-collision",
  t("The energy available in a collision", "碰撞中可用的能量"),
  t(
    `${cmFrameIntro.en}

The lab kinetic energy splits as $K = \\tfrac12MV^2 + \\tfrac12\\mu v_{\\text{rel}}^2$. A perfectly inelastic collision, in which the bodies stick, removes exactly $K_{\\text{CM}}$, which is therefore the most energy any collision can turn into heat, deformation or excitation. When a body of mass $m_1$ hits one of mass $m_2$ at rest, the fraction available is $\\mu/m_1 = m_2/(m_1 + m_2)$: hitting a heavy target wastes little, hitting a light one a lot.

> **Watch out.** Use the relative speed and the reduced mass; the lab kinetic energy $\\tfrac12m_1v^2$ overstates what is available.`,
    `${cmFrameIntro.zh}

实验室系的动能分成 $K = \\tfrac12MV^2 + \\tfrac12\\mu v_{\\text{相对}}^2$ 两部分。完全非弹性碰撞（两物体粘在一起）恰好消耗 $K_{\\text{质心}}$，所以它就是任何碰撞所能转化为热、形变或激发的最大能量。质量 $m_1$ 的物体撞上静止的质量 $m_2$ 的物体时，可用的比例为 $\\mu/m_1 = m_2/(m_1 + m_2)$：撞重靶浪费很少，撞轻靶浪费很多。

> **注意。** 要用相对速率和约化质量；实验室系动能 $\\tfrac12m_1v^2$ 高估了可用的能量。`,
  ),
  availCases,
  ({ m1, m2, v }) => {
    const mu = (m1 * m2) / (m1 + m2);
    const K = 0.5 * mu * v * v;
    return {
      prompt: t(
        `A body of mass $${m1}\\ \\mathrm{kg}$ moving at $${v}\\ \\mathrm{m/s}$ hits a body of mass $${m2}\\ \\mathrm{kg}$ at rest. What is the most kinetic energy the collision can turn into heat and deformation?`,
        `质量 $${m1}\\ \\mathrm{kg}$、速度 $${v}\\ \\mathrm{m/s}$ 的物体撞上静止的质量 $${m2}\\ \\mathrm{kg}$ 的物体。碰撞最多能把多少动能转化为热和形变？`,
      ),
      answer: K,
      unit: "J",
      mistakes: [
        miss(
          0.5 * m1 * v * v,
          "The motion of the centre of mass keeps ½MV²; only ½μv² is available.",
          "质心运动保留 ½MV²；只有 ½μv² 可用。",
        ),
        miss(0.5 * ((m1 * v) ** 2 / (m1 + m2)), "That is ½MV², the part that cannot be lost.", "这是 ½MV²，是不能损失的部分。"),
        miss(mu * v * v, "The kinetic energy has a factor ½.", "动能有因子 ½。"),
      ],
      reason: t(
        `$\\mu = \\dfrac{${m1} \\times ${m2}}{${sh(m1 + m2)}} = ${sh(mu)}\\ \\mathrm{kg}$, and $v_{\\text{rel}} = ${v}\\ \\mathrm{m/s}$, so $K_{\\text{CM}} = \\tfrac12 \\times ${sh(mu)} \\times ${v}^2 = ${qv(K, "J")}$.`,
        `$\\mu = \\dfrac{${m1} \\times ${m2}}{${sh(m1 + m2)}} = ${sh(mu)}\\ \\mathrm{kg}$，$v_{\\text{相对}} = ${v}\\ \\mathrm{m/s}$，所以 $K_{\\text{质心}} = \\tfrac12 \\times ${sh(mu)} \\times ${v}^2 = ${qv(K, "J")}$。`,
      ),
      check: t(
        `The lab energy is $${qv(0.5 * m1 * v * v, "J")}$; the fraction available is $m_2/M = ${sh(m2 / (m1 + m2))}$, which gives the same $${qv(K, "J")}$. ✓`,
        `实验室系能量为 $${qv(0.5 * m1 * v * v, "J")}$；可用比例为 $m_2/M = ${sh(m2 / (m1 + m2))}$，给出同样的 $${qv(K, "J")}$。✓`,
      ),
    };
  },
);

const labCases: readonly { m1: number; m2: number; th: number }[] = [
  { m1: 1, m2: 4, th: 90 },
  { m1: 1, m2: 2, th: 60 },
  { m1: 4, m2: 1, th: 90 },
  { m1: 1, m2: 12, th: 120 },
  { m1: 2, m2: 3, th: 45 },
  { m1: 1, m2: 16, th: 150 },
  { m1: 3, m2: 1, th: 120 },
  { m1: 1, m2: 4, th: 135 },
  { m1: 2, m2: 1, th: 60 },
  { m1: 1, m2: 3, th: 30 },
  { m1: 1, m2: 20, th: 100 },
  { m1: 5, m2: 2, th: 150 },
];

const labKP = quantityKP(
  "from-cm-to-lab-angles",
  t("From centre-of-mass to lab angles", "由质心系角度到实验室系角度"),
  t(
    `${cmFrameIntro.en}

For a projectile $m_1$ hitting a target $m_2$ at rest, the centre of mass moves at $V = m_1v/M$ and the projectile's CM speed is $m_2v/M$. Adding $V$ back to the scattered CM velocity gives the lab angle:

$$\\tan\\theta_L = \\frac{\\sin\\theta}{\\cos\\theta + m_1/m_2}.$$

For a heavy target, $\\theta_L \\approx \\theta$; for equal masses, $\\theta_L = \\theta/2$, so equal masses never scatter beyond $90^\\circ$.

> **Watch out.** If the denominator is negative the lab angle is beyond $90^\\circ$: take the angle in the second quadrant, not the one a calculator gives.`,
    `${cmFrameIntro.zh}

质量 $m_1$ 的入射粒子撞上静止的靶 $m_2$ 时，质心以 $V = m_1v/M$ 运动，入射粒子在质心系中的速率为 $m_2v/M$。把 $V$ 加回散射后的质心系速度，就得到实验室系角度：

$$\\tan\\theta_L = \\frac{\\sin\\theta}{\\cos\\theta + m_1/m_2}$$

靶很重时 $\\theta_L \\approx \\theta$；两质量相等时 $\\theta_L = \\theta/2$，所以等质量粒子的散射角从不超过 $90^\\circ$。

> **注意。** 若分母为负，实验室系角度大于 $90^\\circ$：要取第二象限的角，而不是计算器给出的那个。`,
  ),
  labCases,
  ({ m1, m2, th }) => {
    const a = rad(th);
    const deg = (x: number) => (x * 180) / Math.PI;
    const L = deg(Math.atan2(Math.sin(a), Math.cos(a) + m1 / m2));
    return {
      prompt: t(
        `A particle of mass ${m1} units scatters elastically off a particle of mass ${m2} units at rest, turning through $${th}^\\circ$ in the centre-of-mass frame. Find its scattering angle in the lab.`,
        `质量 ${m1} 个单位的粒子与静止的质量 ${m2} 个单位的粒子发生弹性散射，在质心系中转过 $${th}^\\circ$。求它在实验室系中的散射角。`,
      ),
      answer: L,
      unit: "°",
      mistakes: [
        miss(th, "That is the CM angle; add the velocity of the centre of mass.", "这是质心系角度；要加上质心的速度。"),
        miss(
          deg(Math.atan2(Math.sin(a), Math.cos(a) + m2 / m1)),
          "The ratio in the denominator is m₁/m₂, projectile over target.",
          "分母中的比值是 m₁/m₂，入射粒子比靶。",
        ),
        miss(
          deg(Math.atan(Math.sin(a) / (Math.cos(a) + m1 / m2))),
          "The denominator is negative: the lab angle is beyond 90°.",
          "分母为负：实验室系角度大于 90°。",
        ),
      ],
      reason: t(
        `$\\tan\\theta_L = \\dfrac{\\sin ${th}^\\circ}{\\cos ${th}^\\circ + ${sh(m1 / m2)}} = \\dfrac{${sh(Math.sin(a))}}{${sh(Math.cos(a) + m1 / m2)}}$, so $\\theta_L = ${qv(L, "°")}$${Math.cos(a) + m1 / m2 < 0 ? ", in the second quadrant since the denominator is negative" : ""}.`,
        `$\\tan\\theta_L = \\dfrac{\\sin ${th}^\\circ}{\\cos ${th}^\\circ + ${sh(m1 / m2)}} = \\dfrac{${sh(Math.sin(a))}}{${sh(Math.cos(a) + m1 / m2)}}$，所以 $\\theta_L = ${qv(L, "°")}$${Math.cos(a) + m1 / m2 < 0 ? "，因分母为负而取第二象限的角" : ""}。`,
      ),
      check: t(
        m1 < m2
          ? `The target is heavier, so the lab angle is a little less than the CM angle, $${th}^\\circ$, and it may exceed $90^\\circ$. ✓`
          : `The projectile is heavier, so it is deflected much less in the lab than in the CM frame, never beyond $\\arcsin(m_2/m_1) = ${sh(deg(Math.asin(m2 / m1)))}^\\circ$. ✓`,
        m1 < m2
          ? `靶更重，所以实验室系角度比质心系角度 $${th}^\\circ$ 略小，并可能超过 $90^\\circ$。✓`
          : `入射粒子更重，所以它在实验室系中的偏转比在质心系中小得多，从不超过 $\\arcsin(m_2/m_1) = ${sh(deg(Math.asin(m2 / m1)))}^\\circ$。✓`,
      ),
    };
  },
);

const maxCases: readonly { m1: number; m2: number; n1: [string, string]; n2: [string, string] }[] = [
  { m1: 4, m2: 1, n1: ["An alpha particle", "α 粒子"], n2: ["a proton", "质子"] },
  { m1: 2, m2: 1, n1: ["A deuteron", "氘核"], n2: ["a proton", "质子"] },
  { m1: 1, m2: 1 / 1836, n1: ["A proton", "质子"], n2: ["an electron", "电子"] },
  { m1: 12, m2: 4, n1: ["A carbon-12 nucleus", "碳 12 核"], n2: ["a helium-4 nucleus", "氦 4 核"] },
  { m1: 5, m2: 3, n1: ["A 5 kg ball", "5 kg 的球"], n2: ["a 3 kg ball", "3 kg 的球"] },
  { m1: 3, m2: 1, n1: ["A tritium nucleus", "氚核"], n2: ["a proton", "质子"] },
  { m1: 16, m2: 2, n1: ["An oxygen-16 nucleus", "氧 16 核"], n2: ["a deuteron", "氘核"] },
  { m1: 10, m2: 7, n1: ["A 10 kg puck", "10 kg 的冰球"], n2: ["a 7 kg puck", "7 kg 的冰球"] },
  { m1: 7, m2: 4, n1: ["A lithium-7 nucleus", "锂 7 核"], n2: ["a helium-4 nucleus", "氦 4 核"] },
  { m1: 0.17, m2: 0.16, n1: ["A 170 g cue ball", "170 g 的母球"], n2: ["a 160 g ball", "160 g 的球"] },
  { m1: 4, m2: 3, n1: ["An alpha particle", "α 粒子"], n2: ["a tritium nucleus", "氚核"] },
  { m1: 20, m2: 1, n1: ["A neon-20 nucleus", "氖 20 核"], n2: ["a proton", "质子"] },
];

const maxKP = quantityKP(
  "largest-deflection-of-a-heavy-projectile",
  t("The largest deflection of a heavy projectile", "重入射粒子的最大偏转角"),
  t(
    `${cmFrameIntro.en}

When the projectile is heavier than the target, $m_1 > m_2$, its CM speed $m_2v/M$ is less than the speed $V = m_1v/M$ of the centre of mass. Its lab velocity is $\\mathbf V$ plus a vector of fixed length $m_2v/M$ in any direction, which can tilt it at most by

$$\\sin\\theta_{\\max} = \\frac{m_2}{m_1}.$$

So a heavy particle plows almost straight through light ones: an alpha particle hitting electrons is turned by at most $0.008^\\circ$, which is why Rutherford's large deflections had to come from something heavy.

> **Watch out.** The limit is a sine, not a tangent: the extreme lab velocity is tangent to the circle of possible velocities.`,
    `${cmFrameIntro.zh}

当入射粒子比靶重，$m_1 > m_2$ 时，它在质心系中的速率 $m_2v/M$ 小于质心的速率 $V = m_1v/M$。它的实验室系速度是 $\\mathbf V$ 加上一个长度固定为 $m_2v/M$、方向任意的矢量，因此最多只能偏转

$$\\sin\\theta_{\\max} = \\frac{m_2}{m_1}$$

所以重粒子几乎笔直地穿过轻粒子：α 粒子撞电子最多偏转 $0.008^\\circ$，这就是为什么卢瑟福观察到的大角度偏转必定来自某个很重的东西。

> **注意。** 极限是正弦，不是正切：极端的实验室系速度与可能速度构成的圆相切。`,
  ),
  maxCases,
  ({ m1, m2, n1, n2 }) => {
    const deg = (x: number) => (x * 180) / Math.PI;
    const th = deg(Math.asin(m2 / m1));
    return {
      prompt: t(
        `${n1[0]} scatters elastically off ${n2[0]} at rest (mass ratio $${sh(m1 / m2)}$ to $1$). What is the largest angle through which it can be deflected in the lab?`,
        `${n1[1]}与静止的${n2[1]}发生弹性散射（质量比为 $${sh(m1 / m2)}$ 比 $1$）。它在实验室系中最多能偏转多大角度？`,
      ),
      answer: th,
      unit: "°",
      mistakes: [
        miss(
          deg(Math.atan(m2 / m1)),
          "The extreme direction is tangent to the circle: sin θ = m₂/m₁.",
          "极端方向与圆相切：sin θ = m₂/m₁。",
        ),
        miss(deg(Math.acos(m2 / m1)), "sin θmax = m₂/m₁, not cos.", "sin θmax = m₂/m₁，不是余弦。"),
        miss(90 * (m2 / m1), "The limit is an arcsine, not proportional to the mass ratio.", "极限是反正弦，不是正比于质量比。"),
      ],
      reason: t(
        `$\\sin\\theta_{\\max} = \\dfrac{m_2}{m_1} = ${sh(m2 / m1, 4)}$, so $\\theta_{\\max} = ${qv(th, "°")}$.`,
        `$\\sin\\theta_{\\max} = \\dfrac{m_2}{m_1} = ${sh(m2 / m1, 4)}$，所以 $\\theta_{\\max} = ${qv(th, "°")}$。`,
      ),
      check: t(
        `The angle is below $90^\\circ$ and shrinks toward zero as the target gets lighter, as it must for a projectile heavier than its target. ✓`,
        `角度小于 $90^\\circ$，靶越轻它越趋于零，入射粒子比靶重时理应如此。✓`,
      ),
    };
  },
);

/** collisionsInTheCmFrame is the topic of collisions seen in the centre-of-mass frame: available energy and lab angles. */
export const collisionsInTheCmFrame: TopicDef = {
  id: "collisions-in-the-centre-of-mass-frame",
  title: t("Collisions in the Centre-of-Mass Frame", "质心系中的碰撞"),
  summary: t(
    "Find the energy ½μv²rel available in a collision, convert centre-of-mass scattering angles to lab angles, and find the largest deflection arcsin(m₂/m₁) of a heavy projectile.",
    "求碰撞中可用的能量 ½μv²相对，把质心系散射角换算成实验室系角度，并求重入射粒子的最大偏转角 arcsin(m₂/m₁)。",
  ),
  strand: "mechanics",
  prerequisites: ["two-body-problem-and-reduced-mass", "elastic-and-inelastic-collisions"],
  encompasses: [],
  intro: t(
    `In the lab a collision looks lopsided: one body moves, the other waits. Ride along with the centre of mass and it becomes symmetric: two bodies meet head on with equal and opposite momenta.

That frame tells how much energy a collision can really use, and how angles measured in the lab come about.

In this lesson we study collisions in the centre-of-mass frame.`,
    `在实验室中，碰撞看起来是不对称的：一个物体运动，另一个等着。随质心一起运动，它就变得对称了：两个物体以等大反向的动量迎面相遇。

这个参考系说明碰撞真正能用多少能量，以及实验室中测得的角度是怎样来的。

这节课研究质心系中的碰撞。`,
  ),
  knowledgePoints: [availKP, labKP, maxKP],
};

// Scattering cross sections

const crossIntro = {
  en: `A beam of particles crossing a target is described by the **cross section** $\\sigma$: each target particle acts as if it presented an area $\\sigma$ to the beam, and any beam particle aimed into that area is scattered. For a thin target with $n$ target particles per unit volume and thickness $t$, the fraction of the beam scattered is

$$f = n\\sigma t,$$

and a particle travels on average a **mean free path** $\\ell = 1/(n\\sigma)$ between collisions. The **differential cross section** $d\\sigma/d\\Omega$ tells how that area divides among scattering directions, per unit solid angle.`,
  zh: `穿过靶的粒子束用**截面** $\\sigma$ 描述：每个靶粒子都好像向粒子束展现一块面积 $\\sigma$，射向这块面积的粒子都会被散射。对单位体积内有 $n$ 个靶粒子、厚度为 $t$ 的薄靶，被散射的粒子束比例为

$$f = n\\sigma t，$$

粒子在两次碰撞之间平均走过一段**平均自由程** $\\ell = 1/(n\\sigma)$。**微分截面** $d\\sigma/d\\Omega$ 说明这块面积如何按散射方向分配，以单位立体角计。`,
};

const sphereCases: readonly { R1: number; R2: number }[] = [
  { R1: 0.1, R2: 0.1 },
  { R1: 0.15, R2: 0.2 },
  { R1: 0.05, R2: 0.3 },
  { R1: 0.12, R2: 0.18 },
  { R1: 0.2, R2: 0.25 },
  { R1: 0.08, R2: 0.08 },
  { R1: 0.3, R2: 0.1 },
  { R1: 0.14, R2: 0.16 },
  { R1: 0.25, R2: 0.05 },
  { R1: 0.18, R2: 0.18 },
  { R1: 0.11, R2: 0.27 },
  { R1: 0.4, R2: 0.2 },
];

/**
 * sphereFigure draws the hard-sphere cross section: a sphere of radius R₁ coming in from the left hits one of radius R₂
 * whenever its centre's path passes within R₁ + R₂ of the target's centre, inside the disc σ seen edge on.
 */
const sphereFigure: Figure = fig(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 190" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" font-size="13" text-anchor="middle"><line x1="20" y1="47" x2="300" y2="47" stroke-dasharray="4 4"/><line x1="20" y1="143" x2="300" y2="143" stroke-dasharray="4 4"/><line x1="20" y1="95" x2="300" y2="95" stroke-dasharray="1 4"/><ellipse class="result" cx="210" cy="95" rx="11" ry="48" fill="currentColor" fill-opacity="0.15"/><circle class="accent" cx="210" cy="95" r="30" fill="currentColor" fill-opacity="0.12"/><circle cx="210" cy="95" r="2.5" fill="currentColor" stroke="none"/><circle cx="210" cy="95" r="48" stroke-dasharray="2 3" stroke-opacity="0.6"/><circle class="action" cx="70" cy="75" r="18" fill="currentColor" fill-opacity="0.12"/><circle cx="70" cy="75" r="2.5" fill="currentColor" stroke="none"/><g class="action" stroke-width="2"><line x1="92" y1="75" x2="121" y2="75"/><polygon points="130,75 121,71 121,79" fill="currentColor" stroke="none"/></g><line x1="70" y1="75" x2="70" y2="57"/><line x1="210" y1="95" x2="236" y2="80"/><line x1="278" y1="95" x2="278" y2="143"/><line x1="273" y1="95" x2="283" y2="95"/><line x1="273" y1="143" x2="283" y2="143"/><g stroke="none" fill="currentColor"><text x="56" y="70" font-style="italic">R₁</text><text x="230" y="98" font-style="italic">R₂</text><text x="297" y="124" font-style="italic">R₁+R₂</text><text x="210" y="36" font-style="italic">σ</text></g></svg>`,
  "Hard-sphere collisions: a sphere of radius R₁ moves in from the left towards a sphere of radius R₂. Dashed lines a distance R₁ + R₂ above and below the target's centre bound the paths of the incoming centre that end in a collision; the disc of radius R₁ + R₂ between them, seen edge on and marked σ, is the cross section.",
  "硬球碰撞：半径为 R₁ 的球从左边射向半径为 R₂ 的球。在靶球球心上下 R₁ + R₂ 处的两条虚线，界定了会发生碰撞的入射球心路径；两线之间半径为 R₁ + R₂ 的圆盘（侧面看，标为 σ）就是截面。",
);

const sphereKP: KnowledgePointDef = {
  ...quantityKP(
    "hard-sphere-cross-section",
    t("The cross section of hard spheres", "硬球的截面"),
    t(
      `${crossIntro.en}

A hard sphere of radius $R_1$ hits a hard sphere of radius $R_2$ whenever its centre passes within $R_1 + R_2$ of the other's centre, so

$$\\sigma = \\pi(R_1 + R_2)^2.$$

{{figure 0}}

For hard spheres the scattering is **isotropic** in the CM frame: $d\\sigma/d\\Omega = (R_1 + R_2)^2/4$ in every direction, which integrates over $4\\pi$ to $\\sigma$.

> **Watch out.** Use the sum of the radii, not one radius, and do not add the two areas $\\pi R_1^2 + \\pi R_2^2$.`,
      `${crossIntro.zh}

半径 $R_1$ 的硬球与半径 $R_2$ 的硬球，只要两球心的距离小于 $R_1 + R_2$ 就会相撞，所以

$$\\sigma = \\pi(R_1 + R_2)^2$$

{{figure 0}}

硬球的散射在质心系中是**各向同性**的：每个方向上 $d\\sigma/d\\Omega = (R_1 + R_2)^2/4$，对 $4\\pi$ 积分得 $\\sigma$。

> **注意。** 要用半径之和，而不是一个半径；也不要把两块面积 $\\pi R_1^2 + \\pi R_2^2$ 相加。`,
    ),
    sphereCases,
    ({ R1, R2 }) => {
      const s = Math.PI * (R1 + R2) ** 2;
      return {
        prompt: t(
          `Model two kinds of molecules as hard spheres of radii $${R1}\\ \\mathrm{nm}$ and $${R2}\\ \\mathrm{nm}$. Find the cross section for a collision between them.`,
          `把两种分子看作半径为 $${R1}\\ \\mathrm{nm}$ 与 $${R2}\\ \\mathrm{nm}$ 的硬球。求它们之间碰撞的截面。`,
        ),
        answer: s,
        unit: "nm^2",
        mistakes: [
          miss(
            Math.PI * (R1 * R1 + R2 * R2),
            "The centres must come within R₁ + R₂: square the sum.",
            "两球心要靠近到 R₁ + R₂ 以内：把和平方。",
          ),
          miss(Math.PI * Math.max(R1, R2) ** 2, "Use the sum of the radii, not the larger one.", "要用半径之和，而不是较大的那个。"),
          miss(
            4 * Math.PI * (R1 + R2) ** 2,
            "That is a surface area; the cross section is a disc, π(R₁ + R₂)².",
            "这是球面面积；截面是圆盘 π(R₁ + R₂)²。",
          ),
        ],
        reason: t(
          `$R_1 + R_2 = ${sh(R1 + R2)}\\ \\mathrm{nm}$, so $\\sigma = \\pi \\times ${sh(R1 + R2)}^2 = ${qv(s, "nm^2")}$.`,
          `$R_1 + R_2 = ${sh(R1 + R2)}\\ \\mathrm{nm}$，所以 $\\sigma = \\pi \\times ${sh(R1 + R2)}^2 = ${qv(s, "nm^2")}$。`,
        ),
        check: t(
          `The two discs alone would cover $\\pi(R_1^2 + R_2^2) = ${qv(Math.PI * (R1 * R1 + R2 * R2), "nm^2")}$; $\\sigma$ is larger, because the radii add before squaring. ✓`,
          `两个圆盘本身只覆盖 $\\pi(R_1^2 + R_2^2) = ${qv(Math.PI * (R1 * R1 + R2 * R2), "nm^2")}$；$\\sigma$ 更大，因为半径先相加再平方。✓`,
        ),
      };
    },
  ),
  figures: [sphereFigure],
};

const fracCases: readonly { n: number; s: number; t: number }[] = [
  { n: 2.5, s: 0.4, t: 0.002 },
  { n: 1, s: 1, t: 0.01 },
  { n: 6, s: 0.2, t: 0.005 },
  { n: 0.5, s: 3, t: 0.02 },
  { n: 8.5, s: 0.08, t: 0.001 },
  { n: 3, s: 0.5, t: 0.004 },
  { n: 1.2, s: 2, t: 0.015 },
  { n: 5, s: 0.25, t: 0.008 },
  { n: 0.8, s: 1.5, t: 0.03 },
  { n: 4, s: 0.6, t: 0.003 },
  { n: 2, s: 0.9, t: 0.006 },
  { n: 7, s: 0.15, t: 0.012 },
];

const fracKP = quantityKP(
  "fraction-of-a-beam-scattered",
  t("The fraction of a beam scattered", "粒子束被散射的比例"),
  t(
    `${crossIntro.en}

The target, seen from the beam, holds $nt$ particles per unit area, each blocking an area $\\sigma$, so the blocked fraction is $n\\sigma t$, as long as it is small and the areas do not overlap. For a thick target the beam decays as $e^{-n\\sigma x}$, and $n\\sigma t$ is the first term of $1 - e^{-n\\sigma t}$.

> **Watch out.** Put every quantity in metres: $1\\ \\mathrm{nm^2} = 10^{-18}\\ \\mathrm{m^2}$, and $n$ per cubic metre.`,
    `${crossIntro.zh}

从粒子束看去，靶在单位面积上有 $nt$ 个粒子，每个挡住面积 $\\sigma$，所以被挡住的比例为 $n\\sigma t$，前提是它很小、各面积互不重叠。对厚靶，粒子束按 $e^{-n\\sigma x}$ 衰减，$n\\sigma t$ 是 $1 - e^{-n\\sigma t}$ 的第一项。

> **注意。** 每个量都要用米：$1\\ \\mathrm{nm^2} = 10^{-18}\\ \\mathrm{m^2}$，$n$ 以每立方米计。`,
  ),
  fracCases,
  ({ n, s, t: th }) => {
    const ns = n * 1e20;
    const f = ns * s * 1e-18 * th * 1e-3 * 100;
    return {
      prompt: t(
        `A beam of atoms crosses a gas cell $${th}\\ \\mathrm{mm}$ thick containing $${sh(ns)}$ molecules per cubic metre. The collision cross section is $${s}\\ \\mathrm{nm^2}$. What percentage of the beam is scattered?`,
        `一束原子穿过厚 $${th}\\ \\mathrm{mm}$ 的气体室，室内每立方米有 $${sh(ns)}$ 个分子。碰撞截面为 $${s}\\ \\mathrm{nm^2}$。粒子束有百分之几被散射？`,
      ),
      answer: f,
      unit: "%",
      mistakes: [
        miss(f * 1000, "Convert millimetres to metres.", "要把毫米换成米。"),
        miss(f / 100, "Express the fraction as a percentage.", "要把比例写成百分数。"),
        miss(f * 1e9, "1 nm² = 10⁻¹⁸ m², not 10⁻⁹ m².", "1 nm² = 10⁻¹⁸ m²，不是 10⁻⁹ m²。"),
      ],
      reason: t(
        `$f = n\\sigma t = ${sh(ns)}\\ \\mathrm{m^{-3}} \\times ${sh(s * 1e-18)}\\ \\mathrm{m^2} \\times ${sh(th * 1e-3)}\\ \\mathrm{m} = ${sh(f / 100)}$, that is $${qv(f, "%")}$.`,
        `$f = n\\sigma t = ${sh(ns)}\\ \\mathrm{m^{-3}} \\times ${sh(s * 1e-18)}\\ \\mathrm{m^2} \\times ${sh(th * 1e-3)}\\ \\mathrm{m} = ${sh(f / 100)}$，即 $${qv(f, "%")}$。`,
      ),
      check: t(
        `The fraction is small, so the thin-target formula holds: $1 - e^{-n\\sigma t}$ differs from it by under ${f < 1 ? "one percent of itself" : "a few percent of itself"}. ✓`,
        `比例很小，薄靶公式成立：$1 - e^{-n\\sigma t}$ 与它的差别不到它本身的${f < 1 ? "百分之一" : "百分之几"}。✓`,
      ),
    };
  },
);

const mfpCases: readonly { n: number; s: number }[] = [
  { n: 2.5e25, s: 0.4 },
  { n: 1e25, s: 1 },
  { n: 2.5e22, s: 0.4 },
  { n: 5e24, s: 0.2 },
  { n: 1e20, s: 0.5 },
  { n: 3e25, s: 0.3 },
  { n: 8e23, s: 0.6 },
  { n: 2e21, s: 2 },
  { n: 6e24, s: 0.15 },
  { n: 1.5e25, s: 0.8 },
  { n: 4e18, s: 1.2 },
  { n: 9e22, s: 0.25 },
];

const mfpKP = quantityKP(
  "mean-free-path-from-a-cross-section",
  t("The mean free path from a cross section", "由截面求平均自由程"),
  t(
    `${crossIntro.en}

A particle sweeps out a cylinder of cross-section $\\sigma$ as it moves; over a length $\\ell$ the cylinder contains on average $n\\sigma\\ell$ target particles, which is one when

$$\\ell = \\frac1{n\\sigma}.$$

In air, $n \\approx 2.5 \\times 10^{25}\\ \\mathrm{m^{-3}}$ and $\\sigma \\approx 0.4\\ \\mathrm{nm^2}$, so $\\ell \\approx 100\\ \\mathrm{nm}$, far more than the spacing of the molecules.

> **Watch out.** The mean free path is not the spacing $n^{-1/3}$; a small target is easy to miss. (For a molecule moving among others that also move, a factor $1/\\sqrt2$ appears; here the targets are taken at rest.)`,
    `${crossIntro.zh}

粒子运动时扫过一个截面为 $\\sigma$ 的圆柱；在长度 $\\ell$ 上，圆柱平均包含 $n\\sigma\\ell$ 个靶粒子，它等于一时

$$\\ell = \\frac1{n\\sigma}$$

在空气中 $n \\approx 2.5 \\times 10^{25}\\ \\mathrm{m^{-3}}$，$\\sigma \\approx 0.4\\ \\mathrm{nm^2}$，所以 $\\ell \\approx 100\\ \\mathrm{nm}$，远大于分子的间距。

> **注意。** 平均自由程不是间距 $n^{-1/3}$；小靶是容易错过的。（对于在同样运动着的其他分子中运动的分子，还要出现因子 $1/\\sqrt2$；这里把靶看作静止。）`,
  ),
  mfpCases,
  ({ n, s }) => {
    const l = 1 / (n * s * 1e-18);
    return {
      prompt: t(
        `Fast particles move through a gas of $${sh(n)}$ stationary target molecules per cubic metre, with a collision cross section of $${s}\\ \\mathrm{nm^2}$. Find their mean free path.`,
        `快速粒子穿过每立方米有 $${sh(n)}$ 个静止靶分子的气体，碰撞截面为 $${s}\\ \\mathrm{nm^2}$。求它们的平均自由程。`,
      ),
      answer: l,
      unit: "m",
      mistakes: [
        miss(n ** (-1 / 3), "That is the spacing of the molecules, not the mean free path.", "这是分子的间距，不是平均自由程。"),
        miss(1 / (n * s * 1e-9), "1 nm² = 10⁻¹⁸ m².", "1 nm² = 10⁻¹⁸ m²。"),
        miss(1 / (n * Math.PI * s * 1e-18), "σ is already an area; do not multiply by π again.", "σ 已经是面积；不要再乘以 π。"),
      ],
      reason: t(
        `$\\ell = \\dfrac1{n\\sigma} = \\dfrac1{${sh(n)} \\times ${sh(s * 1e-18)}} = ${qv(l, "m")}$.`,
        `$\\ell = \\dfrac1{n\\sigma} = \\dfrac1{${sh(n)} \\times ${sh(s * 1e-18)}} = ${qv(l, "m")}$。`,
      ),
      check: t(
        `The spacing of the molecules is $n^{-1/3} = ${qv(n ** (-1 / 3), "m")}$; the mean free path is ${l > n ** (-1 / 3) ? "longer" : "shorter"}, since each target covers ${l > n ** (-1 / 3) ? "only a small part" : "much"} of the area per molecule. ✓`,
        `分子间距为 $n^{-1/3} = ${qv(n ** (-1 / 3), "m")}$；平均自由程${l > n ** (-1 / 3) ? "更长" : "更短"}，因为每个靶覆盖了每个分子所占面积的${l > n ** (-1 / 3) ? "一小部分" : "很大部分"}。✓`,
      ),
    };
  },
);

/** scatteringCrossSections is the topic of cross sections: hard spheres, the fraction of a beam scattered and the mean free path. */
export const scatteringCrossSections: TopicDef = {
  id: "scattering-cross-sections",
  title: t("Scattering Cross Sections", "散射截面"),
  summary: t(
    "Find the cross section π(R₁ + R₂)² of hard spheres, the fraction nσt of a beam scattered by a thin target, and the mean free path 1/(nσ).",
    "求硬球的截面 π(R₁ + R₂)²、薄靶散射的粒子束比例 nσt 和平均自由程 1/(nσ)。",
  ),
  strand: "mechanics",
  prerequisites: ["collisions-in-the-centre-of-mass-frame"],
  encompasses: [],
  intro: t(
    `We cannot watch a single atom being hit. We can only fire many particles at a target and count how many come out, and in which directions.

The cross section turns those counts into an area that measures how big a target looks to the beam, and it is the language of every scattering experiment, from gases to particle colliders.

In this lesson we study scattering cross sections.`,
    `我们看不到单个原子被撞的过程。我们只能向靶发射许多粒子，数一数有多少射出来、朝哪些方向。

截面把这些计数变成一块面积，度量靶在粒子束看来有多大；从气体到粒子对撞机，每个散射实验都用这种语言。

这节课研究散射截面。`,
  ),
  knowledgePoints: [sphereKP, fracKP, mfpKP],
};

// Rutherford scattering

const rutherfordIntro = {
  en: `A charge $q = z e$ of kinetic energy $E$ passing a fixed nucleus of charge $Q = Ze$ follows a hyperbola. Its deflection $\\theta$ depends on the **impact parameter** $b$, the distance by which it would miss if undeflected:

$$b = \\frac{kqQ}{2E}\\cot\\frac\\theta2, \\qquad kqQ = 1.44\\ zZ\\ \\mathrm{MeV\\cdot fm}.$$

Smaller $b$ means larger deflection. Since all particles with impact parameter less than $b$ are deflected by more than $\\theta$, this gives the **Rutherford cross section**

$$\\frac{d\\sigma}{d\\Omega} = \\left(\\frac{kqQ}{4E}\\right)^2\\frac{1}{\\sin^4(\\theta/2)}.$$`,
  zh: `动能为 $E$、电荷为 $q = z e$ 的粒子经过电荷为 $Q = Ze$ 的固定原子核时沿双曲线运动。它的偏转角 $\\theta$ 取决于**碰撞参数** $b$，即不偏转时它与原子核错开的距离：

$$b = \\frac{kqQ}{2E}\\cot\\frac\\theta2, \\qquad kqQ = 1.44\\ zZ\\ \\mathrm{MeV\\cdot fm}$$

$b$ 越小偏转越大。碰撞参数小于 $b$ 的所有粒子偏转都超过 $\\theta$，由此得到**卢瑟福截面**

$$\\frac{d\\sigma}{d\\Omega} = \\left(\\frac{kqQ}{4E}\\right)^2\\frac{1}{\\sin^4(\\theta/2)}$$`,
};

const nuclei: readonly (readonly [string, string, number])[] = [
  ["gold", "金", 79],
  ["silver", "银", 47],
  ["copper", "铜", 29],
  ["aluminium", "铝", 13],
  ["platinum", "铂", 78],
  ["lead", "铅", 82],
];

/** massNumber gives the mass number of the common isotope of each target nucleus, by charge number. */
const massNumber: Record<number, number> = { 79: 197, 47: 108, 29: 64, 13: 27, 78: 195, 82: 207 };

const impactCases: readonly { Z: number; E: number; th: number }[] = [
  { Z: 0, E: 5, th: 90 },
  { Z: 1, E: 7.7, th: 60 },
  { Z: 2, E: 4, th: 30 },
  { Z: 3, E: 6, th: 120 },
  { Z: 4, E: 5.5, th: 45 },
  { Z: 5, E: 8, th: 150 },
  { Z: 0, E: 7.7, th: 20 },
  { Z: 1, E: 3, th: 90 },
  { Z: 2, E: 10, th: 60 },
  { Z: 3, E: 2, th: 10 },
  { Z: 4, E: 4.8, th: 135 },
  { Z: 5, E: 6.5, th: 75 },
];

/**
 * rutherfordPath draws the hyperbola of a charge repelled by a nucleus at (150, 160), in drawing units with κ = kqQ/2E =
 * 12: it comes in from the left at height b = κ cot(θ/2) and leaves at θ, clipped to the drawing.
 */
function rutherfordPath(theta: number): { points: string; tip: [number, number]; out: [number, number] } {
  const kappa = 12;
  const b = kappa / Math.tan(rad(theta / 2));
  const e = 1 / Math.sin(rad(theta / 2));
  const p = (b * b) / kappa;
  const out: [number, number] = [Math.cos(rad(theta)), Math.sin(rad(theta))];
  const [nx, ny] = [out[0] - 1, out[1]];
  const nl = Math.hypot(nx, ny);
  const n0 = Math.atan2(ny / nl, nx / nl);
  const psiMax = Math.acos(1 / e);
  const points: [number, number][] = [];
  for (let i = 1; i < 400; i++) {
    const psi = -psiMax + (2 * psiMax * i) / 400;
    const r = p / (e * Math.cos(psi) - 1);
    const [x, y] = [150 + r * Math.cos(n0 + psi), 160 - r * Math.sin(n0 + psi)];
    if (x >= 10 && x <= 330 && y >= 10 && y <= 200) points.push([x, y]);
  }
  const ends = [points[0], points.at(-1)] as [number, number][];
  const score = ([x, y]: [number, number]) => (x - 150) * out[0] - (y - 160) * out[1];
  const tip = score(ends[0] ?? [0, 0]) > score(ends[1] ?? [0, 0]) ? (ends[0] ?? [0, 0]) : (ends[1] ?? [0, 0]);
  return { points: points.map(([x, y]) => `${r2(x)},${r2(y)}`).join(" "), tip, out };
}

/** arrowHead draws a filled head at a point, pointing along a direction given with y up. */
const arrowHead = ([x, y]: [number, number], [dx, dy]: [number, number]): string => {
  const [bx, by] = [x - 9 * dx, y + 9 * dy];
  return `<polygon points="${r2(x)},${r2(y)} ${r2(bx - 4 * dy)},${r2(by - 4 * dx)} ${r2(bx + 4 * dy)},${r2(by + 4 * dx)}" fill="currentColor" stroke="none"/>`;
};

/**
 * rutherfordFigure draws alpha particles passing a nucleus at four impact parameters, deflected by 150°, 90°, 50° and
 * 25°: the closer the aim, the larger the deflection. The 50° path shows its impact parameter b and its angle θ, which
 * the asymptotes make where they meet, a distance κ = kqQ/2E to the left of the nucleus.
 */
const rutherfordFigure: Figure = fig(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 210" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" font-size="13" text-anchor="middle"><line x1="10" y1="160" x2="330" y2="160" stroke-dasharray="1 4"/>${[
    150, 90, 50, 25,
  ]
    .map((th) => {
      const path = rutherfordPath(th);
      return `<g class="${th === 50 ? "accent" : "action"}"${th === 50 ? ' stroke-width="2"' : ""}><polyline points="${path.points}"/>${arrowHead(path.tip, path.out)}</g>`;
    })
    .join(
      "",
    )}<line x1="${r2(138)}" y1="${r2(160 - 12 / Math.tan(rad(25)))}" x2="320" y2="${r2(160 - 12 / Math.tan(rad(25)))}" stroke-dasharray="4 4"/><line x1="138" y1="${r2(160 - 12 / Math.tan(rad(25)))}" x2="${r2(138 + 150 * Math.cos(rad(50)))}" y2="${r2(160 - 12 / Math.tan(rad(25)) - 150 * Math.sin(rad(50)))}" stroke-dasharray="4 4"/><path d="M ${r2(138 + 40)} ${r2(160 - 12 / Math.tan(rad(25)))} A 40 40 0 0 0 ${r2(138 + 40 * Math.cos(rad(50)))} ${r2(160 - 12 / Math.tan(rad(25)) - 40 * Math.sin(rad(50)))}"/><line x1="30" y1="160" x2="30" y2="${r2(160 - 12 / Math.tan(rad(25)))}"/><line x1="25" y1="160" x2="35" y2="160"/><line x1="25" y1="${r2(160 - 12 / Math.tan(rad(25)))}" x2="35" y2="${r2(160 - 12 / Math.tan(rad(25)))}"/><circle class="result" cx="150" cy="160" r="5" fill="currentColor" stroke="none"/><g stroke="none" fill="currentColor" font-style="italic"><text x="20" y="${r2(160 - 6 / Math.tan(rad(25)) + 4)}">b</text><text x="${r2(138 + 52 * Math.cos(rad(25)))}" y="${r2(160 - 12 / Math.tan(rad(25)) - 52 * Math.sin(rad(25)) + 4)}">θ</text></g><text x="150" y="182" stroke="none" fill="currentColor">Ze</text></svg>`,
  "Alpha particles come in from the left, aimed at different distances from a nucleus Ze, and follow hyperbolas. The one aimed closest turns almost straight back; wider ones are deflected less and less. One path is marked: its impact parameter b is the height of its incoming line above the nucleus, and its deflection θ is the angle between its incoming and outgoing directions, shown where the two dashed asymptotes meet.",
  "α 粒子从左边射来，瞄准离原子核 Ze 不同的距离，沿双曲线运动。瞄得最近的几乎被弹回；瞄得越远，偏转越小。其中一条路径做了标记：碰撞参数 b 是它入射线在原子核上方的高度，偏转角 θ 是入射方向与出射方向的夹角，画在两条虚线渐近线的交点处。",
);

const impactKP: KnowledgePointDef = {
  ...quantityKP(
    "impact-parameter-for-a-deflection",
    t("The impact parameter for a deflection", "给定偏转角的碰撞参数"),
    t(
      `${rutherfordIntro.en}

{{figure 0}}

The length $kqQ/E$ is the scale of the encounter: the closest approach in a head-on collision. A particle aimed at a distance $b$ comparable to it is strongly deflected; one aimed much wider passes almost straight.

> **Watch out.** It is the cotangent of **half** the angle: for $\\theta = 90^\\circ$, $\\cot 45^\\circ = 1$ and $b = kqQ/2E$.`,
      `${rutherfordIntro.zh}

{{figure 0}}

长度 $kqQ/E$ 是这次相遇的尺度：正碰时的最近距离。瞄准距离 $b$ 与它相当的粒子偏转很大；瞄得远得多的粒子几乎笔直通过。

> **注意。** 是**半角**的余切：$\\theta = 90^\\circ$ 时 $\\cot 45^\\circ = 1$，$b = kqQ/2E$。`,
    ),
    impactCases,
    ({ Z, E, th }) => {
      const [en, zh, z] = nuclei[Z] ?? ["gold", "金", 79];
      const kqQ = KE2 * 2 * z;
      const b = kqQ / (2 * E) / Math.tan(rad(th / 2));
      return {
        prompt: t(
          `Alpha particles of $${E}\\ \\mathrm{MeV}$ ($z = 2$) strike ${en} nuclei ($Z = ${z}$). At what impact parameter is an alpha particle deflected by $${th}^\\circ$?`,
          `$${E}\\ \\mathrm{MeV}$ 的 α 粒子（$z = 2$）射向${zh}核（$Z = ${z}$）。碰撞参数为多少时 α 粒子偏转 $${th}^\\circ$？`,
        ),
        answer: b,
        unit: "fm",
        mistakes: [
          miss(
            (kqQ / (2 * E)) * Math.tan(rad(th / 2)),
            "Smaller b gives a larger deflection: it is cot(θ/2), not tan.",
            "b 越小偏转越大：是 cot(θ/2)，不是正切。",
          ),
          miss(kqQ / (2 * E) / Math.tan(rad(th)), "Use half the angle.", "要用半角。"),
          miss((KE2 * z) / (2 * E) / Math.tan(rad(th / 2)), "The alpha particle has charge 2e.", "α 粒子的电荷是 2e。"),
        ],
        reason: t(
          `$kqQ = 1.44 \\times 2 \\times ${z} = ${sh(kqQ)}\\ \\mathrm{MeV\\cdot fm}$, so $b = \\dfrac{${sh(kqQ)}}{2 \\times ${E}}\\cot ${th / 2}^\\circ = ${sh(kqQ / (2 * E))} \\times ${sh(1 / Math.tan(rad(th / 2)))} = ${qv(b, "fm")}$.`,
          `$kqQ = 1.44 \\times 2 \\times ${z} = ${sh(kqQ)}\\ \\mathrm{MeV\\cdot fm}$，所以 $b = \\dfrac{${sh(kqQ)}}{2 \\times ${E}}\\cot ${th / 2}^\\circ = ${sh(kqQ / (2 * E))} \\times ${sh(1 / Math.tan(rad(th / 2)))} = ${qv(b, "fm")}$。`,
        ),
        check: t(
          `The head-on closest approach is $kqQ/E = ${qv(kqQ / E, "fm")}$; ${th > 90 ? "a backward deflection needs an impact parameter smaller than half of it" : "a deflection under 90° needs an impact parameter larger than half of it"}. ✓`,
          `正碰最近距离为 $kqQ/E = ${qv(kqQ / E, "fm")}$；${th > 90 ? "向后偏转需要小于它一半的碰撞参数" : "小于 90° 的偏转需要大于它一半的碰撞参数"}。✓`,
        ),
      };
    },
  ),
  figures: [rutherfordFigure],
};

const approachCases: readonly { Z: number; E: number; z: number }[] = [
  { Z: 0, E: 5, z: 2 },
  { Z: 1, E: 7.7, z: 2 },
  { Z: 2, E: 4, z: 1 },
  { Z: 3, E: 6, z: 2 },
  { Z: 4, E: 10, z: 1 },
  { Z: 5, E: 8, z: 2 },
  { Z: 0, E: 7.7, z: 2 },
  { Z: 1, E: 3, z: 1 },
  { Z: 2, E: 9, z: 2 },
  { Z: 3, E: 2.5, z: 1 },
  { Z: 4, E: 5.3, z: 2 },
  { Z: 5, E: 12, z: 1 },
];

const approachKP = quantityKP(
  "closest-approach-to-a-nucleus",
  t("The closest approach to a nucleus", "到原子核的最近距离"),
  t(
    `${rutherfordIntro.en}

In a head-on collision, $b = 0$ and $\\theta = 180^\\circ$: the particle stops where all its kinetic energy has become electric potential energy,

$$d = \\frac{kqQ}{E}.$$

Rutherford's formula held for alpha particles on gold down to about this distance, which showed the nucleus to be smaller than about $30\\ \\mathrm{fm}$. For light nuclei and fast particles, $d$ falls below the nuclear radius $1.2A^{1/3}\\ \\mathrm{fm}$, and the formula fails because the strong force takes over.

> **Watch out.** Include both charges: an alpha particle has $z = 2$, a proton $z = 1$.`,
    `${rutherfordIntro.zh}

正碰时 $b = 0$，$\\theta = 180^\\circ$：粒子在全部动能都变成电势能的地方停下，

$$d = \\frac{kqQ}{E}$$

对 α 粒子打金，卢瑟福公式一直成立到大约这个距离，这表明原子核小于约 $30\\ \\mathrm{fm}$。对轻核和快粒子，$d$ 小于核半径 $1.2A^{1/3}\\ \\mathrm{fm}$，公式因强相互作用接管而失效。

> **注意。** 两个电荷都要计入：α 粒子 $z = 2$，质子 $z = 1$。`,
  ),
  approachCases,
  ({ Z, E, z }) => {
    const [en, zh, ZZ] = nuclei[Z] ?? ["gold", "金", 79];
    const d = (KE2 * z * ZZ) / E;
    const A = massNumber[ZZ] ?? 197;
    const R = 1.2 * A ** (1 / 3);
    const pEn = z === 2 ? "An alpha particle" : "A proton";
    const pZh = z === 2 ? "α 粒子" : "质子";
    return {
      prompt: t(
        `${pEn} ($z = ${z}$) of kinetic energy $${E}\\ \\mathrm{MeV}$ heads straight for a ${en} nucleus ($Z = ${ZZ}$). How close does it come?`,
        `动能为 $${E}\\ \\mathrm{MeV}$ 的${pZh}（$z = ${z}$）正对着${zh}核（$Z = ${ZZ}$）飞去。它能靠多近？`,
      ),
      answer: d,
      unit: "fm",
      mistakes: [
        miss(d / 2, "That is b for a 90° deflection; head on, d = kqQ/E.", "这是偏转 90° 的 b；正碰时 d = kqQ/E。"),
        miss((KE2 * z * A) / E, "Use the charge number Z, not the mass number A.", "要用电荷数 Z，而不是质量数 A。"),
        miss(z === 1 ? d * 2 : Number.NaN, "A proton has charge e, z = 1.", "质子的电荷是 e，z = 1。"),
        miss(Math.sqrt((KE2 * z * ZZ) / E), "The potential energy falls as 1/d, so d = kqQ/E.", "势能按 1/d 减小，所以 d = kqQ/E。"),
      ],
      reason: t(
        `All the kinetic energy becomes $kqQ/d$: $d = \\dfrac{1.44 \\times ${z} \\times ${ZZ}}{${E}} = ${qv(d, "fm")}$.`,
        `全部动能变成 $kqQ/d$：$d = \\dfrac{1.44 \\times ${z} \\times ${ZZ}}{${E}} = ${qv(d, "fm")}$。`,
      ),
      check: t(
        `The ${en} nucleus has a radius of about $${sh(R)}\\ \\mathrm{fm}$, ${d > R ? "smaller than $d$, so Rutherford's formula holds" : "larger than $d$, so the particle touches the nucleus and the formula fails"}. ✓`,
        `${zh}核的半径约为 $${sh(R)}\\ \\mathrm{fm}$，${d > R ? "小于 $d$，所以卢瑟福公式成立" : "大于 $d$，所以粒子触及原子核，公式失效"}。✓`,
      ),
    };
  },
);

const countCases: readonly { a: number; b: number; N: number }[] = [
  { a: 30, b: 60, N: 1000 },
  { a: 20, b: 90, N: 5000 },
  { a: 45, b: 135, N: 800 },
  { a: 10, b: 30, N: 20000 },
  { a: 60, b: 150, N: 300 },
  { a: 90, b: 30, N: 40 },
  { a: 15, b: 45, N: 12000 },
  { a: 40, b: 120, N: 600 },
  { a: 120, b: 60, N: 25 },
  { a: 25, b: 75, N: 3000 },
  { a: 50, b: 170, N: 900 },
  { a: 150, b: 90, N: 18 },
];

const countKP = quantityKP(
  "counts-at-two-angles",
  t("Counts at two angles", "两个角度上的计数"),
  t(
    `${rutherfordIntro.en}

A detector of fixed size at angle $\\theta$ counts at a rate proportional to $d\\sigma/d\\Omega$, so for the same beam and foil

$$\\frac{N_2}{N_1} = \\frac{\\sin^4(\\theta_1/2)}{\\sin^4(\\theta_2/2)}.$$

Geiger and Marsden checked this steep fall over a factor of $100\\,000$ in counts from $15^\\circ$ to $150^\\circ$, the evidence for a tiny, massive nucleus.

> **Watch out.** The fourth power of the sine of **half** the angle, and the larger angle gets fewer counts.`,
    `${rutherfordIntro.zh}

在角度 $\\theta$ 处、大小固定的探测器的计数率正比于 $d\\sigma/d\\Omega$，所以对同样的粒子束和金箔

$$\\frac{N_2}{N_1} = \\frac{\\sin^4(\\theta_1/2)}{\\sin^4(\\theta_2/2)}$$

盖革和马斯登从 $15^\\circ$ 到 $150^\\circ$ 检验了计数相差 $100\\,000$ 倍的这种陡降，这就是存在一个微小而沉重的原子核的证据。

> **注意。** 是**半角**正弦的四次方，角度越大计数越少。`,
  ),
  countCases,
  ({ a, b, N }) => {
    const s4 = (x: number) => Math.sin(rad(x / 2)) ** 4;
    const N2 = (N * s4(a)) / s4(b);
    return {
      prompt: t(
        `In a Rutherford experiment a detector at $${a}^\\circ$ records $${N}$ alpha particles per minute. How many per minute does the same detector record at $${b}^\\circ$?`,
        `在卢瑟福实验中，位于 $${a}^\\circ$ 处的探测器每分钟记录 $${N}$ 个 α 粒子。同一探测器在 $${b}^\\circ$ 处每分钟记录多少个？`,
      ),
      answer: N2,
      unit: "",
      mistakes: [
        miss(
          (N * Math.sin(rad(a / 2)) ** 2) / Math.sin(rad(b / 2)) ** 2,
          "The cross section goes as the fourth power, 1/sin⁴(θ/2).",
          "截面按四次方变化，1/sin⁴(θ/2)。",
        ),
        miss((N * Math.sin(rad(a)) ** 4) / Math.sin(rad(b)) ** 4, "Use half the angle.", "要用半角。"),
        miss((N * s4(b)) / s4(a), "Larger angles get fewer counts: the ratio is inverted.", "角度越大计数越少：比值弄反了。"),
      ],
      reason: t(
        `$\\sin^4 ${a / 2}^\\circ = ${sh(s4(a))}$ and $\\sin^4 ${b / 2}^\\circ = ${sh(s4(b))}$, so $N_2 = ${N} \\times \\dfrac{${sh(s4(a))}}{${sh(s4(b))}} = ${qv(N2, "")}$ per minute.`,
        `$\\sin^4 ${a / 2}^\\circ = ${sh(s4(a))}$，$\\sin^4 ${b / 2}^\\circ = ${sh(s4(b))}$，所以 $N_2 = ${N} \\times \\dfrac{${sh(s4(a))}}{${sh(s4(b))}} = ${qv(N2, "")}$（每分钟）。`,
      ),
      check: t(
        `The detector moved to a ${b > a ? "larger" : "smaller"} angle, so the count ${b > a ? "fell" : "rose"}, by a factor of $${sh(b > a ? N / N2 : N2 / N)}$. ✓`,
        `探测器移到${b > a ? "更大" : "更小"}的角度，所以计数${b > a ? "下降" : "上升"}，变化因子为 $${sh(b > a ? N / N2 : N2 / N)}$。✓`,
      ),
    };
  },
);

/** rutherfordScattering is the topic of Rutherford scattering: impact parameters, closest approach and the angular distribution. */
export const rutherfordScattering: TopicDef = {
  id: "rutherford-scattering",
  title: t("Rutherford Scattering", "卢瑟福散射"),
  summary: t(
    "Find the impact parameter b = (kqQ/2E) cot(θ/2) for a deflection, the closest approach kqQ/E to a nucleus, and the ratio of counts at two angles from the 1/sin⁴(θ/2) law.",
    "求给定偏转角的碰撞参数 b = (kqQ/2E) cot(θ/2)、到原子核的最近距离 kqQ/E，并由 1/sin⁴(θ/2) 定律求两个角度上的计数之比。",
  ),
  strand: "mechanics",
  prerequisites: ["scattering-cross-sections", "models-of-the-atom"],
  encompasses: [],
  intro: t(
    `When alpha particles bounced straight back from a thin gold foil, Rutherford said it was as if a shell had rebounded from tissue paper.

Working out the orbit of a charge past a point nucleus, he predicted exactly how many particles should be deflected through each angle. The match with experiment established the nuclear atom.

In this lesson we study Rutherford scattering.`,
    `当 α 粒子从薄金箔上直接弹回时，卢瑟福说这就好像炮弹被一张薄纸弹了回来。

他算出了带电粒子经过点状原子核的轨道，准确预言了每个角度上应有多少粒子偏转。与实验的吻合确立了有核原子模型。

这节课研究卢瑟福散射。`,
  ),
  knowledgePoints: [impactKP, approachKP, countKP],
};

// Tidal forces

const tideIntro = {
  en: `A body of radius $R$ at distance $r$ from a mass $M$ is pulled harder on its near side than at its centre, and less on its far side. Relative to the centre, the near and far sides are pulled apart with the **tidal acceleration**

$$\\Delta a \\approx \\frac{2GMR}{r^3},$$

the difference of $GM/r^2$ across a distance $R$. It falls as $1/r^3$, faster than gravity itself, and stretches the body along the line to $M$: hence two tidal bulges, one facing $M$ and one facing away.`,
  zh: `半径为 $R$、离质量 $M$ 距离为 $r$ 的物体，近侧受到的引力比中心大，远侧比中心小。相对于中心，近侧和远侧被**潮汐加速度**

$$\\Delta a \\approx \\frac{2GMR}{r^3}$$

拉开，这是 $GM/r^2$ 在距离 $R$ 上的差。它按 $1/r^3$ 减小，比引力本身减小得快，并沿指向 $M$ 的直线拉伸物体：于是有两个潮汐隆起，一个朝向 $M$，一个背向 $M$。`,
};

const tideCases: readonly { M: number; r: number; R: number; en: string; zh: string }[] = [
  { M: 7.35e22, r: 3.84e8, R: 6.37e6, en: "the Moon on the Earth", zh: "月球对地球" },
  { M: 1.99e30, r: 1.5e11, R: 6.37e6, en: "the Sun on the Earth", zh: "太阳对地球" },
  { M: 5.97e24, r: 3.84e8, R: 1.74e6, en: "the Earth on the Moon", zh: "地球对月球" },
  { M: 1.9e27, r: 4.22e8, R: 1.82e6, en: "Jupiter on its moon Io", zh: "木星对其卫星木卫一" },
  { M: 5.68e26, r: 1.86e8, R: 1.98e5, en: "Saturn on its moon Mimas", zh: "土星对其卫星土卫一" },
  { M: 1.9e27, r: 6.71e8, R: 1.56e6, en: "Jupiter on its moon Europa", zh: "木星对其卫星木卫二" },
  { M: 6.42e23, r: 9.38e6, R: 1.1e4, en: "Mars on its moon Phobos", zh: "火星对其卫星火卫一" },
  { M: 5.97e24, r: 6.8e6, R: 30, en: "the Earth on a 60 m space station in low orbit", zh: "地球对近地轨道上长 60 m 的空间站" },
  { M: 1.99e30, r: 5.8e10, R: 2.44e6, en: "the Sun on Mercury", zh: "太阳对水星" },
  { M: 1.02e26, r: 3.55e8, R: 1.35e6, en: "Neptune on its moon Triton", zh: "海王星对其卫星海卫一" },
  { M: 5.97e24, r: 4.2e7, R: 1, en: "the Earth on a 2 m satellite in geostationary orbit", zh: "地球对地球静止轨道上长 2 m 的卫星" },
  { M: 1.99e30, r: 7.78e11, R: 6.99e7, en: "the Sun on Jupiter", zh: "太阳对木星" },
];

const tideKP = quantityKP(
  "tidal-acceleration",
  t("The tidal acceleration", "潮汐加速度"),
  t(
    `${tideIntro.en}

Expanding $GM/(r - R)^2 = (GM/r^2)(1 + 2R/r + \\ldots)$ gives the near-side excess $2GMR/r^3$; the far side falls short by the same amount. In a freely falling frame, such as the Earth falling round the Sun or an astronaut in orbit, the uniform part of gravity disappears and only this tidal difference remains.

> **Watch out.** It is $2GMR/r^3$, not the full pull $GM/r^2$: the Moon pulls the whole Earth, and only the difference raises tides.`,
    `${tideIntro.zh}

展开 $GM/(r - R)^2 = (GM/r^2)(1 + 2R/r + \\ldots)$，得到近侧多出的 $2GMR/r^3$；远侧少了同样的量。在自由下落的参考系中，例如绕太阳下落的地球或轨道上的航天员，引力的均匀部分消失，只剩下这个潮汐差。

> **注意。** 是 $2GMR/r^3$，不是完整的引力 $GM/r^2$：月球拉动整个地球，只有差别才引起潮汐。`,
  ),
  tideCases,
  ({ M, r, R, en, zh }) => {
    const da = (2 * G * M * R) / r ** 3;
    return {
      prompt: withT(
        t(
          `Find the tidal acceleration of ${en}: mass $${sh(M)}\\ \\mathrm{kg}$ at distance $${sh(r)}\\ \\mathrm{m}$, acting across a radius (half-length) $R = ${sh(R)}\\ \\mathrm{m}$.`,
          `求${zh}的潮汐加速度：质量 $${sh(M)}\\ \\mathrm{kg}$，距离 $${sh(r)}\\ \\mathrm{m}$，作用在半径（半长）$R = ${sh(R)}\\ \\mathrm{m}$ 上。`,
        ),
        t(
          "Take $G = 6.674 \\times 10^{-11}\\ \\mathrm{N\\cdot m^2/kg^2}$.",
          "取 $G = 6.674 \\times 10^{-11}\\ \\mathrm{N\\cdot m^2/kg^2}$。",
        ),
      ),
      answer: da,
      unit: "m/s^2",
      mistakes: [
        miss(
          (G * M) / r ** 2,
          "That is the whole pull; tides come from its difference across the body.",
          "这是整个引力；潮汐来自它在物体上的差。",
        ),
        miss((G * M * R) / r ** 3, "Expanding 1/(r − R)² gives the factor 2.", "展开 1/(r − R)² 得到因子 2。"),
        miss((2 * G * M * R) / r ** 2, "The tidal acceleration falls as 1/r³.", "潮汐加速度按 1/r³ 减小。"),
      ],
      reason: t(
        `$\\Delta a = \\dfrac{2GMR}{r^3} = \\dfrac{2 \\times 6.674 \\times 10^{-11} \\times ${sh(M)} \\times ${sh(R)}}{(${sh(r)})^3} = ${qv(da, "m/s^2")}$.`,
        `$\\Delta a = \\dfrac{2GMR}{r^3} = \\dfrac{2 \\times 6.674 \\times 10^{-11} \\times ${sh(M)} \\times ${sh(R)}}{(${sh(r)})^3} = ${qv(da, "m/s^2")}$。`,
      ),
      check: t(
        `It is the fraction $2R/r = ${sh((2 * R) / r)}$ of the full pull $GM/r^2 = ${qv((G * M) / r ** 2, "m/s^2")}$, small because the body is small compared with its distance. ✓`,
        `它是完整引力 $GM/r^2 = ${qv((G * M) / r ** 2, "m/s^2")}$ 的 $2R/r = ${sh((2 * R) / r)}$，很小，因为物体比距离小得多。✓`,
      ),
    };
  },
);

const ratioCases: readonly { M1: number; r1: number; M2: number; r2: number; en: string; zh: string }[] = [
  { M1: 7.35e22, r1: 3.84e8, M2: 1.99e30, r2: 1.5e11, en: "the Moon and the Sun on the Earth", zh: "月球与太阳对地球" },
  {
    M1: 7.35e22,
    r1: 3.63e8,
    M2: 1.99e30,
    r2: 1.47e11,
    en: "the Moon at perigee and the Sun in January on the Earth",
    zh: "近地点的月球与一月的太阳对地球",
  },
  {
    M1: 7.35e22,
    r1: 4.05e8,
    M2: 1.99e30,
    r2: 1.52e11,
    en: "the Moon at apogee and the Sun in July on the Earth",
    zh: "远地点的月球与七月的太阳对地球",
  },
  { M1: 8.93e22, r1: 4.22e8, M2: 1.99e30, r2: 7.78e11, en: "Io and the Sun on Jupiter", zh: "木卫一与太阳对木星" },
  { M1: 1.9e27, r1: 6.71e8, M2: 1.99e30, r2: 7.78e11, en: "Jupiter and the Sun on Europa", zh: "木星与太阳对木卫二" },
  { M1: 5.97e24, r1: 3.84e8, M2: 1.99e30, r2: 1.5e11, en: "the Earth and the Sun on the Moon", zh: "地球与太阳对月球" },
  { M1: 1.48e23, r1: 1.07e9, M2: 8.93e22, r2: 4.22e8, en: "Ganymede and Io on Jupiter", zh: "木卫三与木卫一对木星" },
  { M1: 1.35e23, r1: 1.22e9, M2: 1.99e30, r2: 1.43e12, en: "Titan and the Sun on Saturn", zh: "土卫六与太阳对土星" },
  { M1: 1.07e16, r1: 9.38e6, M2: 1.99e30, r2: 2.28e11, en: "Phobos and the Sun on Mars", zh: "火卫一与太阳对火星" },
  { M1: 2.14e22, r1: 3.55e8, M2: 1.99e30, r2: 4.5e12, en: "Triton and the Sun on Neptune", zh: "海卫一与太阳对海王星" },
  { M1: 1.59e21, r1: 1.96e7, M2: 1.99e30, r2: 5.9e12, en: "Charon and the Sun on Pluto", zh: "冥卫一与太阳对冥王星" },
  {
    M1: 4.87e24,
    r1: 4.1e10,
    M2: 7.35e22,
    r2: 3.84e8,
    en: "Venus at its closest and the Moon on the Earth",
    zh: "最近时的金星与月球对地球",
  },
];

const ratioKP = quantityKP(
  "comparing-two-tides",
  t("Comparing two tides", "比较两个潮汐"),
  t(
    `${tideIntro.en}

For the same body the ratio of two tides is

$$\\frac{\\Delta a_1}{\\Delta a_2} = \\frac{M_1}{M_2}\\left(\\frac{r_2}{r_1}\\right)^3.$$

The Sun pulls the Earth about $180$ times harder than the Moon does, yet the Moon's tide is about $2.2$ times the Sun's, because the Moon is $390$ times closer. When they line up, at new and full moon, the tides add into **spring tides**; at quarter moon they partly cancel into **neap tides**.

> **Watch out.** Cube the distance ratio; squaring it compares the pulls, not the tides.`,
    `${tideIntro.zh}

对同一个物体，两个潮汐之比为

$$\\frac{\\Delta a_1}{\\Delta a_2} = \\frac{M_1}{M_2}\\left(\\frac{r_2}{r_1}\\right)^3$$

太阳对地球的引力约为月球的 $180$ 倍，可是月球的潮汐约为太阳的 $2.2$ 倍，因为月球近 $390$ 倍。在新月和满月两者成一直线时，潮汐相加形成**大潮**；在上下弦时部分抵消形成**小潮**。

> **注意。** 距离之比要立方；平方比较的是引力，不是潮汐。`,
  ),
  ratioCases,
  ({ M1, r1, M2, r2, en, zh }) => {
    const q = (M1 / M2) * (r2 / r1) ** 3;
    return {
      prompt: t(
        `Compare the tides raised by ${en}. Body 1 has mass $${sh(M1)}\\ \\mathrm{kg}$ at $${sh(r1)}\\ \\mathrm{m}$; body 2 has mass $${sh(M2)}\\ \\mathrm{kg}$ at $${sh(r2)}\\ \\mathrm{m}$. Find the ratio of the tide of body 1 to that of body 2.`,
        `比较${zh}引起的潮汐。物体 1 质量 $${sh(M1)}\\ \\mathrm{kg}$，距离 $${sh(r1)}\\ \\mathrm{m}$；物体 2 质量 $${sh(M2)}\\ \\mathrm{kg}$，距离 $${sh(r2)}\\ \\mathrm{m}$。求物体 1 的潮汐与物体 2 的潮汐之比。`,
      ),
      answer: q,
      unit: "",
      mistakes: [
        miss((M1 / M2) * (r2 / r1) ** 2, "That compares the pulls; tides go as 1/r³.", "这比较的是引力；潮汐按 1/r³ 变化。"),
        miss(1 / q, "Body 1 over body 2.", "是物体 1 比物体 2。"),
        miss((M1 / M2) * (r1 / r2) ** 3, "A closer body raises a larger tide: (r₂/r₁)³.", "越近的物体潮汐越大：(r₂/r₁)³。"),
      ],
      reason: t(
        `$\\dfrac{M_1}{M_2} = ${sh(M1 / M2)}$ and $\\left(\\dfrac{r_2}{r_1}\\right)^3 = ${sh(r2 / r1)}^3 = ${sh((r2 / r1) ** 3)}$, so the ratio is $${qv(q, "")}$.`,
        `$\\dfrac{M_1}{M_2} = ${sh(M1 / M2)}$，$\\left(\\dfrac{r_2}{r_1}\\right)^3 = ${sh(r2 / r1)}^3 = ${sh((r2 / r1) ** 3)}$，所以比值为 $${qv(q, "")}$。`,
      ),
      check: t(
        `The ratio of the pulls is $${sh((M1 / M2) * (r2 / r1) ** 2)}$; the tide ratio differs from it by the extra factor $r_2/r_1 = ${sh(r2 / r1)}$, which favours the ${r1 < r2 ? "nearer body 1" : "nearer body 2"}. ✓`,
        `引力之比为 $${sh((M1 / M2) * (r2 / r1) ** 2)}$；潮汐之比与它相差额外的因子 $r_2/r_1 = ${sh(r2 / r1)}$，有利于${r1 < r2 ? "较近的物体 1" : "较近的物体 2"}。✓`,
      ),
    };
  },
);

const rocheCases: readonly { R: number; rp: number; rs: number; en: string; zh: string }[] = [
  { R: 6371, rp: 5.51, rs: 3.34, en: "the Earth and a moon like ours", zh: "地球与一个像月球那样的卫星" },
  { R: 58232, rp: 0.69, rs: 0.93, en: "Saturn and an icy moon", zh: "土星与一个冰质卫星" },
  { R: 69911, rp: 1.33, rs: 3.53, en: "Jupiter and a rocky moon like Io", zh: "木星与一个像木卫一那样的岩质卫星" },
  { R: 696000, rp: 1.41, rs: 0.6, en: "the Sun and a comet", zh: "太阳与一颗彗星" },
  { R: 3390, rp: 3.93, rs: 1.88, en: "Mars and Phobos", zh: "火星与火卫一" },
  { R: 6371, rp: 5.51, rs: 2, en: "the Earth and a rubble asteroid", zh: "地球与一颗碎石堆小行星" },
  { R: 24622, rp: 1.64, rs: 2.06, en: "Neptune and Triton", zh: "海王星与海卫一" },
  { R: 25362, rp: 1.27, rs: 1.5, en: "Uranus and an icy rock moon", zh: "天王星与一颗冰岩卫星" },
  { R: 69911, rp: 1.33, rs: 0.5, en: "Jupiter and a fragile comet", zh: "木星与一颗松散的彗星" },
  { R: 6052, rp: 5.24, rs: 3, en: "Venus and a rocky asteroid", zh: "金星与一颗岩质小行星" },
  { R: 2440, rp: 5.43, rs: 1.2, en: "Mercury and an icy body", zh: "水星与一个冰质天体" },
  { R: 58232, rp: 0.69, rs: 0.5, en: "Saturn and a fluffy ring particle", zh: "土星与一颗蓬松的环粒子" },
];

const rocheKP = quantityKP(
  "roche-limit",
  t("The Roche limit", "洛希极限"),
  t(
    `${tideIntro.en}

A small moon of radius $s$ and density $\\rho_s$ is held together by its own gravity, $Gm/s^2$. It is torn apart when the tidal acceleration of a planet of radius $R$ and density $\\rho_p$ exceeds this, inside the **Roche limit**. For a rigid moon held only by gravity,

$$d = R\\left(\\frac{2\\rho_p}{\\rho_s}\\right)^{1/3};$$

a fluid moon, which deforms and helps the planet pull it apart, breaks up farther out, at about $2.44R(\\rho_p/\\rho_s)^{1/3}$. Saturn's rings lie inside its Roche limit.

> **Watch out.** The densities enter, not the masses, and only as the cube root; the limit is a multiple of the planet's radius.`,
    `${tideIntro.zh}

半径为 $s$、密度为 $\\rho_s$ 的小卫星靠自身引力 $Gm/s^2$ 维系。当半径为 $R$、密度为 $\\rho_p$ 的行星的潮汐加速度超过它时，即在**洛希极限**以内，卫星被撕碎。对只靠引力维系的刚性卫星，

$$d = R\\left(\\frac{2\\rho_p}{\\rho_s}\\right)^{1/3}；$$

流体卫星会变形，帮助行星把它拉开，在更远处约 $2.44R(\\rho_p/\\rho_s)^{1/3}$ 就会瓦解。土星环位于它的洛希极限以内。

> **注意。** 出现的是密度而不是质量，而且只取立方根；极限是行星半径的倍数。`,
  ),
  rocheCases,
  ({ R, rp, rs, en, zh }) => {
    const d = R * ((2 * rp) / rs) ** (1 / 3);
    return {
      prompt: t(
        `Find the Roche limit for ${en}, treating the moon as rigid: planet radius $${sh(R)}\\ \\mathrm{km}$, planet density $${rp}\\ \\mathrm{g/cm^3}$, moon density $${rs}\\ \\mathrm{g/cm^3}$.`,
        `把卫星看作刚性的，求${zh}的洛希极限：行星半径 $${sh(R)}\\ \\mathrm{km}$，行星密度 $${rp}\\ \\mathrm{g/cm^3}$，卫星密度 $${rs}\\ \\mathrm{g/cm^3}$。`,
      ),
      answer: d,
      unit: "km",
      mistakes: [
        miss(
          R * (rp / rs) ** (1 / 3),
          "The tide is 2GMs/r³: keep the factor 2 inside the cube root.",
          "潮汐是 2GMs/r³：立方根内要保留因子 2。",
        ),
        miss(
          R * ((2 * rs) / rp) ** (1 / 3),
          "A denser planet tears moons apart farther out: ρp over ρs.",
          "密度越大的行星在越远处撕碎卫星：ρp 比 ρs。",
        ),
        miss(2.44 * R * (rp / rs) ** (1 / 3), "That is the limit for a fluid moon.", "这是流体卫星的极限。"),
      ],
      reason: t(
        `$\\left(\\dfrac{2 \\times ${rp}}{${rs}}\\right)^{1/3} = ${sh(((2 * rp) / rs) ** (1 / 3))}$, so $d = ${sh(R)} \\times ${sh(((2 * rp) / rs) ** (1 / 3))} = ${qv(d, "km")}$.`,
        `$\\left(\\dfrac{2 \\times ${rp}}{${rs}}\\right)^{1/3} = ${sh(((2 * rp) / rs) ** (1 / 3))}$，所以 $d = ${sh(R)} \\times ${sh(((2 * rp) / rs) ** (1 / 3))} = ${qv(d, "km")}$。`,
      ),
      check: t(
        `The limit is $${sh(d / R)}$ planetary radii, ${d > R ? "outside the planet" : "inside the planet, so such a moon could survive even skimming the surface"}; a fluid moon would break up farther out, at $${qv(2.44 * R * (rp / rs) ** (1 / 3), "km")}$. ✓`,
        `极限为行星半径的 $${sh(d / R)}$ 倍，${d > R ? "在行星之外" : "在行星之内，所以这样的卫星即使掠过表面也能幸存"}；流体卫星会在更远处 $${qv(2.44 * R * (rp / rs) ** (1 / 3), "km")}$ 瓦解。✓`,
      ),
    };
  },
);

/** tidalForces is the topic of tidal forces: the tidal acceleration, comparing tides and the Roche limit. */
export const tidalForces: TopicDef = {
  id: "tidal-forces",
  title: t("Tidal Forces", "潮汐力"),
  summary: t(
    "Find the tidal acceleration 2GMR/r³, compare the tides of two bodies by (M₁/M₂)(r₂/r₁)³, and find the Roche limit R(2ρp/ρs)^(1/3) inside which a moon is torn apart.",
    "求潮汐加速度 2GMR/r³，用 (M₁/M₂)(r₂/r₁)³ 比较两个天体的潮汐，并求卫星在其内被撕碎的洛希极限 R(2ρp/ρs)^(1/3)。",
  ),
  strand: "mechanics",
  prerequisites: ["two-body-problem-and-reduced-mass"],
  encompasses: [],
  intro: t(
    `The sea rises and falls twice a day, not once, and the Moon, far lighter than the Sun, does most of the work.

Both puzzles come from the same fact: what raises tides is not gravity but its difference from one side of a body to the other. That difference also locks moons' faces toward their planets and breaks up comets that pass too close.

In this lesson we study tidal forces.`,
    `海水一天涨落两次而不是一次；比太阳轻得多的月球却承担了大部分作用。

两个谜题出于同一个事实：引起潮汐的不是引力本身，而是它从物体一侧到另一侧的差。这个差还使卫星总以同一面朝向行星，并使靠得太近的彗星瓦解。

这节课研究潮汐力。`,
  ),
  knowledgePoints: [tideKP, ratioKP, rocheKP],
};

// Lagrange multipliers and constraint forces

const multiplierIntro = {
  en: `When coordinates are tied by a constraint $f(q_1, q_2, \\ldots) = 0$, we can keep all of them and add a **Lagrange multiplier** $\\lambda$:

$$\\frac{d}{dt}\\frac{\\partial\\mathcal L}{\\partial\\dot q_i} - \\frac{\\partial\\mathcal L}{\\partial q_i} = \\lambda\\frac{\\partial f}{\\partial q_i}.$$

The extra terms are the **generalized constraint forces**: the force a string, a track or a surface must exert to keep the constraint. With $f = r - L$ for a pendulum, $\\lambda$ is minus the tension; for a bead on a surface it is the normal force.`,
  zh: `当坐标受约束 $f(q_1, q_2, \\ldots) = 0$ 联系时，可以保留所有坐标，加上一个**拉格朗日乘子** $\\lambda$：

$$\\frac{d}{dt}\\frac{\\partial\\mathcal L}{\\partial\\dot q_i} - \\frac{\\partial\\mathcal L}{\\partial q_i} = \\lambda\\frac{\\partial f}{\\partial q_i}$$

多出来的项是**广义约束力**：绳、轨道或曲面为保持约束必须施加的力。对单摆取 $f = r - L$，$\\lambda$ 是张力的负值；对曲面上的珠子，它是法向力。`,
};

const tensionCases: readonly { m: number; A: number; phi: number }[] = [
  { m: 0.5, A: 60, phi: 0 },
  { m: 1, A: 90, phi: 30 },
  { m: 0.2, A: 45, phi: 20 },
  { m: 2, A: 30, phi: 0 },
  { m: 0.3, A: 120, phi: 60 },
  { m: 1.5, A: 90, phi: 90 },
  { m: 0.8, A: 70, phi: 45 },
  { m: 0.1, A: 150, phi: 100 },
  { m: 0.4, A: 60, phi: 60 },
  { m: 2.5, A: 20, phi: 10 },
  { m: 0.6, A: 100, phi: 0 },
  { m: 1.2, A: 80, phi: 50 },
];

const tensionKP = quantityKP(
  "tension-from-a-multiplier",
  t("A pendulum's tension from a multiplier", "由乘子求单摆的张力"),
  t(
    `${multiplierIntro.en}

For a pendulum in polar coordinates, $\\mathcal L = \\tfrac12m(\\dot r^2 + r^2\\dot\\phi^2) + mgr\\cos\\phi$ with $f = r - L$. The $r$ equation at $r = L$ gives

$$-mL\\dot\\phi^2 - mg\\cos\\phi = \\lambda, \\qquad T = -\\lambda = mg\\cos\\phi + mL\\dot\\phi^2.$$

Energy conservation from rest at amplitude $A$ gives $L\\dot\\phi^2 = 2g(\\cos\\phi - \\cos A)$, so

$$T = mg(3\\cos\\phi - 2\\cos A).$$

> **Watch out.** The tension is not $mg\\cos\\phi$: the string must also supply the centripetal force $mL\\dot\\phi^2$.`,
    `${multiplierIntro.zh}

对极坐标中的单摆，$\\mathcal L = \\tfrac12m(\\dot r^2 + r^2\\dot\\phi^2) + mgr\\cos\\phi$，$f = r - L$。在 $r = L$ 处的 $r$ 方程给出

$$-mL\\dot\\phi^2 - mg\\cos\\phi = \\lambda, \\qquad T = -\\lambda = mg\\cos\\phi + mL\\dot\\phi^2$$

从振幅 $A$ 处静止出发，能量守恒给出 $L\\dot\\phi^2 = 2g(\\cos\\phi - \\cos A)$，所以

$$T = mg(3\\cos\\phi - 2\\cos A)$$

> **注意。** 张力不是 $mg\\cos\\phi$：绳还要提供向心力 $mL\\dot\\phi^2$。`,
  ),
  tensionCases,
  ({ m, A, phi }) => {
    const c = Math.cos(rad(phi));
    const T = m * g * (3 * c - 2 * Math.cos(rad(A)));
    return {
      prompt: withT(
        t(
          `A pendulum bob of mass $${m}\\ \\mathrm{kg}$ is released from rest at $${A}^\\circ$ from the vertical${A > 90 ? " (on a light rod, which can push as well as pull)" : ""}. Find the force along the ${A > 90 ? "rod" : "string"} when it is at $${phi}^\\circ$ from the vertical.`,
          `质量 $${m}\\ \\mathrm{kg}$ 的摆球从偏离竖直 $${A}^\\circ$ 处静止释放${A > 90 ? "（用轻杆连接，它既能拉也能推）" : ""}。求它偏离竖直 $${phi}^\\circ$ 时沿${A > 90 ? "杆" : "绳"}的力。`,
        ),
        takeG,
      ),
      answer: T,
      unit: "N",
      mistakes: [
        miss(m * g * c, "Add the centripetal term mLφ̇².", "要加上向心项 mLφ̇²。"),
        miss(
          m * g * (2 * c - Math.cos(rad(A))),
          "mLφ̇² = 2mg(cos φ − cos A), so T = mg(3 cos φ − 2 cos A).",
          "mLφ̇² = 2mg(cos φ − cos A)，所以 T = mg(3 cos φ − 2 cos A)。",
        ),
        miss(m * g, "The tension changes with the angle and the speed.", "张力随角度和速度变化。"),
      ],
      reason: t(
        `$T = mg(3\\cos\\phi - 2\\cos A) = ${m} \\times 9.8 \\times (3 \\times ${sh(c, 4)} - 2 \\times ${sh(Math.cos(rad(A)), 4)}) = ${qv(T, "N")}$.`,
        `$T = mg(3\\cos\\phi - 2\\cos A) = ${m} \\times 9.8 \\times (3 \\times ${sh(c, 4)} - 2 \\times ${sh(Math.cos(rad(A)), 4)}) = ${qv(T, "N")}$。`,
      ),
      check: t(
        phi === A
          ? `At the turning point the speed is zero and $T = mg\\cos A$. ✓`
          : T < 0
            ? `The force is negative: the rod pushes outward here, which a string could not do. ✓`
            : `The radial component of the weight is $mg\\cos\\phi = ${qv(m * g * c, "N")}$; the extra $${qv(T - m * g * c, "N")}$ supplies the centripetal force. ✓`,
        phi === A
          ? `在返回点速度为零，$T = mg\\cos A$。✓`
          : T < 0
            ? `力为负：这里杆向外推，绳是做不到的。✓`
            : `重力的径向分量为 $mg\\cos\\phi = ${qv(m * g * c, "N")}$；多出的 $${qv(T - m * g * c, "N")}$ 提供向心力。✓`,
      ),
    };
  },
);

const sphereSlideCases: readonly { R: number; v0: number }[] = [
  { R: 1, v0: 0 },
  { R: 2, v0: 1 },
  { R: 0.5, v0: 0.5 },
  { R: 3, v0: 2 },
  { R: 1.5, v0: 0 },
  { R: 0.8, v0: 1.2 },
  { R: 4, v0: 3 },
  { R: 1, v0: 2 },
  { R: 2.5, v0: 1.5 },
  { R: 0.6, v0: 0.3 },
  { R: 5, v0: 4 },
  { R: 1.2, v0: 2.5 },
];

const slideKP = quantityKP(
  "leaving-a-smooth-hemisphere",
  t("Leaving a smooth hemisphere", "离开光滑半球"),
  t(
    `${multiplierIntro.en}

A particle sliding on a smooth sphere of radius $R$ has the constraint $r = R$, and the multiplier is the normal force: $N = mg\\cos\\phi - mv^2/R$, with $\\phi$ measured from the top. The particle leaves the surface where $N$ reaches zero. Starting at the top with speed $v_0$, energy gives $v^2 = v_0^2 + 2gR(1 - \\cos\\phi)$, so it leaves where

$$\\cos\\phi = \\frac23 + \\frac{v_0^2}{3gR}.$$

Starting from rest, $\\cos\\phi = 2/3$ and $\\phi = 48.2^\\circ$, whatever the radius.

> **Watch out.** The particle leaves when the normal force vanishes, not when it reaches the equator; a push at the top makes it leave sooner.`,
    `${multiplierIntro.zh}

在半径为 $R$ 的光滑球面上滑动的质点有约束 $r = R$，乘子就是法向力：$N = mg\\cos\\phi - mv^2/R$，$\\phi$ 从顶点量起。$N$ 降到零时质点离开球面。从顶点以速率 $v_0$ 出发，由能量 $v^2 = v_0^2 + 2gR(1 - \\cos\\phi)$，所以它在

$$\\cos\\phi = \\frac23 + \\frac{v_0^2}{3gR}$$

处离开。从静止出发时 $\\cos\\phi = 2/3$，$\\phi = 48.2^\\circ$，与半径无关。

> **注意。** 质点在法向力为零时离开，而不是到达赤道时；在顶点推一下会让它更早离开。`,
  ),
  sphereSlideCases,
  ({ R, v0 }) => {
    const c = 2 / 3 + (v0 * v0) / (3 * g * R);
    const phi = (Math.acos(c) * 180) / Math.PI;
    return {
      prompt: withT(
        t(
          `A small block slides from the top of a smooth hemisphere of radius $${R}\\ \\mathrm{m}$${v0 > 0 ? ` with initial speed $${v0}\\ \\mathrm{m/s}$` : ", starting from rest (given a negligible nudge)"}. At what angle from the vertical does it leave the surface?`,
          `小物块从半径 $${R}\\ \\mathrm{m}$ 的光滑半球顶端滑下${v0 > 0 ? `，初速率为 $${v0}\\ \\mathrm{m/s}$` : "，从静止出发（只给一个可忽略的轻推）"}。它在偏离竖直多大角度时离开球面？`,
        ),
        takeG,
      ),
      answer: phi,
      unit: "°",
      mistakes: [
        miss(
          (Math.acos(2 / 3) * 180) / Math.PI,
          "The initial speed makes it leave sooner: add v₀²/3gR.",
          "初速度使它更早离开：要加上 v₀²/3gR。",
        ),
        miss(
          (Math.acos(Math.min(1, 1 / 2 + (v0 * v0) / (2 * g * R))) * 180) / Math.PI,
          "Set mg cos φ = mv²/R with v² = v₀² + 2gR(1 − cos φ).",
          "令 mg cos φ = mv²/R，其中 v² = v₀² + 2gR(1 − cos φ)。",
        ),
        miss(
          (Math.asin(c) * 180) / Math.PI,
          "φ is measured from the vertical: cos φ, not sin φ.",
          "φ 从竖直方向量起：是 cos φ，不是 sin φ。",
        ),
      ],
      reason: t(
        `$N = 0$ where $g\\cos\\phi = v^2/R$; with $v^2 = v_0^2 + 2gR(1 - \\cos\\phi)$ this gives $\\cos\\phi = \\dfrac23 + \\dfrac{${v0}^2}{3 \\times 9.8 \\times ${R}} = ${sh(c, 4)}$, so $\\phi = ${qv(phi, "°")}$.`,
        `$N = 0$ 处 $g\\cos\\phi = v^2/R$；由 $v^2 = v_0^2 + 2gR(1 - \\cos\\phi)$ 得 $\\cos\\phi = \\dfrac23 + \\dfrac{${v0}^2}{3 \\times 9.8 \\times ${R}} = ${sh(c, 4)}$，所以 $\\phi = ${qv(phi, "°")}$。`,
      ),
      check: t(
        `The speed there is $\\sqrt{gR\\cos\\phi} = ${qv(Math.sqrt(g * R * c), "m/s")}$, just enough for gravity's radial part to supply the centripetal force; the angle is ${v0 > 0 ? "less than" : "equal to"} the $48.2^\\circ$ of a start from rest. ✓`,
        `那里的速率为 $\\sqrt{gR\\cos\\phi} = ${qv(Math.sqrt(g * R * c), "m/s")}$，恰好使重力的径向分量提供向心力；角度${v0 > 0 ? "小于" : "等于"}从静止出发时的 $48.2^\\circ$。✓`,
      ),
    };
  },
);

const atwoodCases: readonly { m1: number; m2: number }[] = [
  { m1: 2, m2: 3 },
  { m1: 1, m2: 4 },
  { m1: 0.5, m2: 0.7 },
  { m1: 5, m2: 6 },
  { m1: 0.2, m2: 1 },
  { m1: 3, m2: 9 },
  { m1: 1.5, m2: 2.5 },
  { m1: 10, m2: 12 },
  { m1: 0.3, m2: 0.9 },
  { m1: 4, m2: 7 },
  { m1: 0.8, m2: 2 },
  { m1: 6, m2: 15 },
];

const atwoodKP = quantityKP(
  "tension-in-an-atwood-machine",
  t("The tension in an Atwood machine", "阿特伍德机中的张力"),
  t(
    `${multiplierIntro.en}

For an Atwood machine, keep both heights $y_1, y_2$ (measured downward) with $f = y_1 + y_2 - \\ell = 0$. Then $m_1\\ddot y_1 = m_1g + \\lambda$ and $m_2\\ddot y_2 = m_2g + \\lambda$, so $\\lambda = -T$ is the tension. Using $\\ddot y_2 = -\\ddot y_1$,

$$\\ddot y_1 = \\frac{m_1 - m_2}{m_1 + m_2}g, \\qquad T = \\frac{2m_1m_2}{m_1 + m_2}g.$$

The multiplier gives the tension directly, which the single-coordinate method would have hidden.

> **Watch out.** The tension lies between the two weights, not equal to either.`,
    `${multiplierIntro.zh}

对阿特伍德机，保留两个高度 $y_1, y_2$（向下为正），约束为 $f = y_1 + y_2 - \\ell = 0$。于是 $m_1\\ddot y_1 = m_1g + \\lambda$，$m_2\\ddot y_2 = m_2g + \\lambda$，所以 $\\lambda = -T$ 就是张力。利用 $\\ddot y_2 = -\\ddot y_1$，

$$\\ddot y_1 = \\frac{m_1 - m_2}{m_1 + m_2}g, \\qquad T = \\frac{2m_1m_2}{m_1 + m_2}g$$

乘子直接给出张力，而单坐标方法会把它隐藏起来。

> **注意。** 张力介于两个重力之间，不等于其中任何一个。`,
  ),
  atwoodCases,
  ({ m1, m2 }) => {
    const T = ((2 * m1 * m2) / (m1 + m2)) * g;
    return {
      prompt: withT(
        t(
          `Masses of $${m1}\\ \\mathrm{kg}$ and $${m2}\\ \\mathrm{kg}$ hang from a light string over a light frictionless pulley. Find the tension in the string.`,
          `质量为 $${m1}\\ \\mathrm{kg}$ 与 $${m2}\\ \\mathrm{kg}$ 的物体用轻绳挂在轻质无摩擦滑轮两侧。求绳中的张力。`,
        ),
        takeG,
      ),
      answer: T,
      unit: "N",
      mistakes: [
        miss(
          m1 * g,
          "The lighter mass accelerates upward, so the tension exceeds its weight.",
          "较轻的物体向上加速，所以张力大于它的重力。",
        ),
        miss(((m1 + m2) * g) / 2, "The tension is 2m₁m₂g/(m₁ + m₂), not the average weight.", "张力是 2m₁m₂g/(m₁ + m₂)，不是平均重力。"),
        miss(((m1 * m2) / (m1 + m2)) * g, "There is a factor 2.", "有因子 2。"),
      ],
      reason: t(
        `$T = \\dfrac{2 \\times ${m1} \\times ${m2}}{${sh(m1 + m2)}} \\times 9.8 = ${qv(T, "N")}$.`,
        `$T = \\dfrac{2 \\times ${m1} \\times ${m2}}{${sh(m1 + m2)}} \\times 9.8 = ${qv(T, "N")}$。`,
      ),
      check: t(
        `The tension lies between the weights $${qv(m1 * g, "N")}$ and $${qv(m2 * g, "N")}$, as it must when the light mass rises and the heavy one falls. ✓`,
        `张力介于两个重力 $${qv(m1 * g, "N")}$ 与 $${qv(m2 * g, "N")}$ 之间，轻者上升、重者下降时理应如此。✓`,
      ),
    };
  },
);

/** lagrangeMultipliers is the topic of Lagrange multipliers and the constraint forces they give. */
export const lagrangeMultipliers: TopicDef = {
  id: "lagrange-multipliers-and-constraint-forces",
  title: t("Lagrange Multipliers and Constraint Forces", "拉格朗日乘子与约束力"),
  summary: t(
    "Use Lagrange multipliers to find constraint forces: a pendulum's tension mg(3 cos φ − 2 cos A), where a block leaves a smooth hemisphere, and the tension 2m₁m₂g/(m₁ + m₂) of an Atwood machine.",
    "用拉格朗日乘子求约束力：单摆的张力 mg(3 cos φ − 2 cos A)、物块离开光滑半球的位置，以及阿特伍德机的张力 2m₁m₂g/(m₁ + m₂)。",
  ),
  strand: "mechanics",
  prerequisites: ["lagrangian-equations-of-motion"],
  encompasses: [],
  intro: t(
    `Lagrange's method is prized for ignoring the forces of constraint: no tensions, no normal forces. But sometimes those are exactly what we want, to know whether a string will snap or a skier leave the slope.

Lagrange multipliers bring them back, without giving up the method's ease.

In this lesson we find constraint forces with Lagrange multipliers.`,
    `拉格朗日方法之所以受青睐，是因为它可以不管约束力：没有张力，没有法向力。可是有时我们正需要它们，想知道绳会不会断、滑雪者会不会离开雪坡。

拉格朗日乘子把它们找回来，而不丢掉这种方法的简便。

这节课用拉格朗日乘子求约束力。`,
  ),
  knowledgePoints: [tensionKP, slideKP, atwoodKP],
};

// Four-vectors and invariant mass

const fourIntro = {
  en: `Energy and momentum form a **four-vector** $p = (E/c, \\mathbf p)$, which transforms between inertial frames like $(ct, \\mathbf x)$. Its square is the same in every frame:

$$E^2 - (pc)^2 = (Mc^2)^2.$$

For a system of particles, add the four-vectors and square the sum: the result is the **invariant mass** $M$, the mass the system would have if it were a single particle, and $Mc^2$ is its total energy in its own centre-of-mass frame. A photon has $E = pc$, zero invariant mass; two photons together generally do not.`,
  zh: `能量和动量组成**四维矢量** $p = (E/c, \\mathbf p)$，它在惯性系之间像 $(ct, \\mathbf x)$ 一样变换。它的平方在每个参考系中都相同：

$$E^2 - (pc)^2 = (Mc^2)^2$$

对粒子系统，把四维矢量相加再求和的平方：结果就是**不变质量** $M$，即这个系统若是单个粒子时应有的质量，$Mc^2$ 是它在自身质心系中的总能量。光子 $E = pc$，不变质量为零；两个光子合起来一般不为零。`,
};

const photonCases: readonly { E1: number; E2: number; th: number }[] = [
  { E1: 67.5, E2: 67.5, th: 180 },
  { E1: 100, E2: 50, th: 120 },
  { E1: 200, E2: 30, th: 90 },
  { E1: 500, E2: 500, th: 30 },
  { E1: 1000, E2: 20, th: 60 },
  { E1: 0.511, E2: 0.511, th: 180 },
  { E1: 300, E2: 80, th: 45 },
  { E1: 62.5, E2: 62.5, th: 180 },
  { E1: 150, E2: 150, th: 60 },
  { E1: 400, E2: 100, th: 75 },
  { E1: 2000, E2: 50, th: 40 },
  { E1: 120, E2: 90, th: 100 },
];

const photonKP = quantityKP(
  "invariant-mass-of-two-photons",
  t("The invariant mass of two photons", "两个光子的不变质量"),
  t(
    `${fourIntro.en}

For two photons of energies $E_1$, $E_2$ with angle $\\theta$ between them, $(Mc^2)^2 = (E_1 + E_2)^2 - |\\mathbf p_1 + \\mathbf p_2|^2c^2 = 2E_1E_2(1 - \\cos\\theta)$:

$$Mc^2 = \\sqrt{2E_1E_2(1 - \\cos\\theta)}.$$

This is how the neutral pion ($135\\ \\mathrm{MeV}$) and the Higgs boson ($125\\ \\mathrm{GeV}$) are found: pairs of photons whose invariant mass piles up at one value.

> **Watch out.** It is $1 - \\cos\\theta$: photons moving the same way have zero invariant mass, back to back the most.`,
    `${fourIntro.zh}

对能量为 $E_1$、$E_2$、夹角为 $\\theta$ 的两个光子，$(Mc^2)^2 = (E_1 + E_2)^2 - |\\mathbf p_1 + \\mathbf p_2|^2c^2 = 2E_1E_2(1 - \\cos\\theta)$：

$$Mc^2 = \\sqrt{2E_1E_2(1 - \\cos\\theta)}$$

中性 π 介子（$135\\ \\mathrm{MeV}$）和希格斯玻色子（$125\\ \\mathrm{GeV}$）就是这样找到的：一对对光子的不变质量堆积在同一个值上。

> **注意。** 是 $1 - \\cos\\theta$：同向运动的光子不变质量为零，背对背时最大。`,
  ),
  photonCases,
  ({ E1, E2, th }) => {
    const M = Math.sqrt(2 * E1 * E2 * (1 - Math.cos(rad(th))));
    return {
      prompt: t(
        `Two photons of energies $${E1}\\ \\mathrm{MeV}$ and $${E2}\\ \\mathrm{MeV}$ are detected with an angle of $${th}^\\circ$ between their directions. Find the invariant mass of the pair, as $Mc^2$.`,
        `探测到能量为 $${E1}\\ \\mathrm{MeV}$ 与 $${E2}\\ \\mathrm{MeV}$ 的两个光子，它们的方向夹角为 $${th}^\\circ$。求这一对光子的不变质量（写成 $Mc^2$）。`,
      ),
      answer: M,
      unit: "MeV",
      mistakes: [
        miss(
          E1 + E2,
          "The total energy includes the motion of the pair; subtract the momentum.",
          "总能量包含这一对的整体运动；要减去动量。",
        ),
        miss(
          Math.sqrt(2 * E1 * E2 * (1 + Math.cos(rad(th)))),
          "It is 1 − cos θ: back-to-back photons give the most.",
          "是 1 − cos θ：背对背的光子给出最大值。",
        ),
        miss(Math.sqrt(E1 * E2 * (1 - Math.cos(rad(th)))), "(Mc²)² = 2E₁E₂(1 − cos θ).", "(Mc²)² = 2E₁E₂(1 − cos θ)。"),
      ],
      reason: t(
        `$(Mc^2)^2 = 2 \\times ${E1} \\times ${E2} \\times (1 - \\cos ${th}^\\circ) = ${sh(2 * E1 * E2 * (1 - Math.cos(rad(th))))}\\ \\mathrm{MeV^2}$, so $Mc^2 = ${qv(M, "MeV")}$.`,
        `$(Mc^2)^2 = 2 \\times ${E1} \\times ${E2} \\times (1 - \\cos ${th}^\\circ) = ${sh(2 * E1 * E2 * (1 - Math.cos(rad(th))))}\\ \\mathrm{MeV^2}$，所以 $Mc^2 = ${qv(M, "MeV")}$。`,
      ),
      check: t(
        `The invariant mass is at most the total energy $${sh(E1 + E2)}\\ \\mathrm{MeV}$, reached only when the photons are back to back with equal energies. ✓`,
        `不变质量至多等于总能量 $${sh(E1 + E2)}\\ \\mathrm{MeV}$，只有两光子能量相等且背对背时才能达到。✓`,
      ),
    };
  },
);

const fixedTargetCases: readonly { E: number; m: number; en: string; zh: string }[] = [
  { E: 7000, m: 0.938, en: "protons", zh: "质子" },
  { E: 100, m: 0.938, en: "protons", zh: "质子" },
  { E: 6.6, m: 0.938, en: "protons", zh: "质子" },
  { E: 1000, m: 0.938, en: "protons", zh: "质子" },
  { E: 50, m: 0.000511, en: "electrons", zh: "电子" },
  { E: 400, m: 0.938, en: "protons", zh: "质子" },
  { E: 20, m: 0.938, en: "protons", zh: "质子" },
  { E: 0.1, m: 0.000511, en: "electrons", zh: "电子" },
  { E: 3, m: 0.938, en: "protons", zh: "质子" },
  { E: 250, m: 0.000511, en: "electrons", zh: "电子" },
  { E: 30, m: 0.938, en: "protons", zh: "质子" },
  { E: 1, m: 0.000511, en: "electrons", zh: "电子" },
];

const fixedTargetKP = quantityKP(
  "energy-in-the-centre-of-mass-frame",
  t("The energy in the centre-of-mass frame", "质心系中的能量"),
  t(
    `${fourIntro.en}

A beam particle of total energy $E$ hits an identical particle of mass $m$ at rest. The total four-momentum has energy $E + mc^2$ and momentum $p$, with $(pc)^2 = E^2 - (mc^2)^2$, so

$$E_{\\text{CM}} = Mc^2 = \\sqrt{2(mc^2)^2 + 2mc^2E}.$$

For $E \\gg mc^2$ this grows only as $\\sqrt{2mc^2E}$: most of the beam energy goes into moving the centre of mass. Two beams of energy $E$ colliding head on give $E_{\\text{CM}} = 2E$, which is why modern machines collide beams.

> **Watch out.** $E$ is the beam particle's total energy, including its rest energy; and $E_{\\text{CM}}$ is far less than $E + mc^2$.`,
    `${fourIntro.zh}

总能量为 $E$ 的束流粒子撞上一个静止的质量为 $m$ 的同种粒子。总四维动量的能量为 $E + mc^2$，动量为 $p$，且 $(pc)^2 = E^2 - (mc^2)^2$，所以

$$E_{\\text{质心}} = Mc^2 = \\sqrt{2(mc^2)^2 + 2mc^2E}$$

$E \\gg mc^2$ 时它只按 $\\sqrt{2mc^2E}$ 增长：束流能量大部分用来推动质心。两束能量为 $E$ 的粒子迎头相撞则给出 $E_{\\text{质心}} = 2E$，这就是现代加速器采用对撞的原因。

> **注意。** $E$ 是束流粒子的总能量，包括静能；$E_{\\text{质心}}$ 远小于 $E + mc^2$。`,
  ),
  fixedTargetCases,
  ({ E, m, en, zh }) => {
    const Ecm = Math.sqrt(2 * m * m + 2 * m * E);
    return {
      prompt: t(
        `A beam of ${en} ($mc^2 = ${m}\\ \\mathrm{GeV}$) of total energy $${E}\\ \\mathrm{GeV}$ strikes ${en} at rest. Find the total energy in the centre-of-mass frame.`,
        `总能量为 $${E}\\ \\mathrm{GeV}$ 的${zh}束（$mc^2 = ${m}\\ \\mathrm{GeV}$）射向静止的${zh}。求质心系中的总能量。`,
      ),
      answer: Ecm,
      unit: "GeV",
      mistakes: [
        miss(
          E + m,
          "That is the lab energy; the motion of the centre of mass keeps most of it.",
          "这是实验室系能量；质心的运动占去了其中大部分。",
        ),
        miss(2 * E, "That is for two beams colliding head on.", "这是两束迎头对撞的情形。"),
        miss(Math.sqrt(m * E), "E²cm = 2(mc²)² + 2mc²E.", "E²质心 = 2(mc²)² + 2mc²E。"),
      ],
      reason: t(
        `$E_{\\text{CM}}^2 = 2 \\times ${m}^2 + 2 \\times ${m} \\times ${E} = ${sh(2 * m * m + 2 * m * E)}\\ \\mathrm{GeV^2}$, so $E_{\\text{CM}} = ${qv(Ecm, "GeV")}$.`,
        `$E_{\\text{质心}}^2 = 2 \\times ${m}^2 + 2 \\times ${m} \\times ${E} = ${sh(2 * m * m + 2 * m * E)}\\ \\mathrm{GeV^2}$，所以 $E_{\\text{质心}} = ${qv(Ecm, "GeV")}$。`,
      ),
      check: t(
        `Only $${sh((Ecm / (E + m)) * 100)}\\%$ of the lab energy $${sh(E + m)}\\ \\mathrm{GeV}$ is available in the CM frame, and $E_{\\text{CM}}$ exceeds the rest energy $2mc^2 = ${sh(2 * m)}\\ \\mathrm{GeV}$ of the two particles. ✓`,
        `实验室系能量 $${sh(E + m)}\\ \\mathrm{GeV}$ 中只有 $${sh((Ecm / (E + m)) * 100)}\\%$ 在质心系中可用，而 $E_{\\text{质心}}$ 大于两粒子的静能 $2mc^2 = ${sh(2 * m)}\\ \\mathrm{GeV}$。✓`,
      ),
    };
  },
);

const systemCases: readonly { E: number; p: number }[] = [
  { E: 10, p: 8 },
  { E: 5, p: 3 },
  { E: 13, p: 12 },
  { E: 25, p: 24 },
  { E: 3.2, p: 1.5 },
  { E: 100, p: 60 },
  { E: 7.5, p: 7 },
  { E: 2.6, p: 1 },
  { E: 50, p: 49.5 },
  { E: 17, p: 8 },
  { E: 1.25, p: 0.75 },
  { E: 41, p: 9 },
];

const systemKP = quantityKP(
  "invariant-mass-of-a-system",
  t("The invariant mass of a system", "系统的不变质量"),
  t(
    `${fourIntro.en}

To find the invariant mass of any set of particles, add their energies and add their momentum vectors, then

$$Mc^2 = \\sqrt{E_{\\text{tot}}^2 - (p_{\\text{tot}}c)^2}.$$

If the particles came from the decay of one particle, $M$ is that particle's mass, whatever the frame and however the products move. It is not the sum of the particles' masses: their kinetic energies in the CM frame count too.

> **Watch out.** Subtract the square of the **total** momentum, a vector sum, not the sum of the magnitudes.`,
    `${fourIntro.zh}

求任何一组粒子的不变质量时，把它们的能量相加，把动量矢量相加，然后

$$Mc^2 = \\sqrt{E_{\\text{总}}^2 - (p_{\\text{总}}c)^2}$$

若这些粒子来自一个粒子的衰变，$M$ 就是那个粒子的质量，与参考系和产物如何运动无关。它不是各粒子质量之和：它们在质心系中的动能也计算在内。

> **注意。** 减去的是**总**动量（矢量和）的平方，不是各动量大小之和。`,
  ),
  systemCases,
  ({ E, p }) => {
    const M = Math.sqrt(E * E - p * p);
    return {
      prompt: t(
        `The decay products of an unstable particle have total energy $${E}\\ \\mathrm{GeV}$ and total momentum $${p}\\ \\mathrm{GeV}/c$ in the lab. What is the mass of the particle, as $Mc^2$?`,
        `一个不稳定粒子的衰变产物在实验室系中总能量为 $${E}\\ \\mathrm{GeV}$，总动量为 $${p}\\ \\mathrm{GeV}/c$。这个粒子的质量（写成 $Mc^2$）是多少？`,
      ),
      answer: M,
      unit: "GeV",
      mistakes: [
        miss(E - p, "Subtract squares: (Mc²)² = E² − (pc)².", "要减平方：(Mc²)² = E² − (pc)²。"),
        miss(Math.sqrt(E * E + p * p), "E² = (pc)² + (Mc²)², so subtract.", "E² = (pc)² + (Mc²)²，所以要相减。"),
        miss(E, "The products are moving: part of the energy is the motion of the system.", "产物在运动：部分能量是系统的整体运动。"),
      ],
      reason: t(
        `$(Mc^2)^2 = ${E}^2 - ${p}^2 = ${sh(E * E - p * p)}\\ \\mathrm{GeV^2}$, so $Mc^2 = ${qv(M, "GeV")}$.`,
        `$(Mc^2)^2 = ${E}^2 - ${p}^2 = ${sh(E * E - p * p)}\\ \\mathrm{GeV^2}$，所以 $Mc^2 = ${qv(M, "GeV")}$。`,
      ),
      check: t(
        `The parent moved with $v/c = pc/E = ${sh(p / E)}$ and $\\gamma = E/Mc^2 = ${sh(E / M)}$; then $\\gamma Mc^2 = ${sh(E)}\\ \\mathrm{GeV}$ gives back the total energy. ✓`,
        `母粒子以 $v/c = pc/E = ${sh(p / E)}$ 运动，$\\gamma = E/Mc^2 = ${sh(E / M)}$；于是 $\\gamma Mc^2 = ${sh(E)}\\ \\mathrm{GeV}$，正是总能量。✓`,
      ),
    };
  },
);

/** fourVectorsAndInvariantMass is the topic of energy-momentum four-vectors and invariant mass. */
export const fourVectorsAndInvariantMass: TopicDef = {
  id: "four-vectors-and-invariant-mass",
  title: t("Four-Vectors and Invariant Mass", "四维矢量与不变质量"),
  summary: t(
    "Use the invariant E² − (pc)² of the energy-momentum four-vector to find the invariant mass of two photons, the energy available when a beam hits a fixed target, and the mass of a particle from its decay products.",
    "用能量动量四维矢量的不变量 E² − (pc)² 求两个光子的不变质量、束流打静止靶时可用的能量，以及由衰变产物求粒子的质量。",
  ),
  strand: "mechanics",
  prerequisites: ["relativistic-momentum-and-energy", "spacetime-interval-and-proper-time"],
  encompasses: [],
  intro: t(
    `Energies and momenta change from frame to frame, but one combination of them never does.

Built into a four-vector, energy and momentum have a length that every observer agrees on, the invariant mass. With it, particle physicists weigh particles that live too briefly to be seen, and accelerator designers learn why colliding beams beat fixed targets.

In this lesson we use four-vectors and invariant mass.`,
    `能量和动量随参考系而变，但它们的某个组合永远不变。

把能量和动量组成四维矢量，它就有一个所有观察者都认同的长度：不变质量。粒子物理学家用它称量寿命短到看不见的粒子，加速器设计者用它明白为什么对撞束胜过静止靶。

这节课使用四维矢量与不变质量。`,
  ),
  knowledgePoints: [photonKP, fixedTargetKP, systemKP],
};

// Normal modes of a plucked string

const stringIntro = {
  en: `A string of tension $T$ and mass per length $\\mu$ has kinetic energy $\\int\\tfrac12\\mu\\dot y^2dx$ and potential energy $\\int\\tfrac12Ty'^2dx$, the work of stretching it. Its Lagrangian density $\\mathcal L = \\tfrac12\\mu\\dot y^2 - \\tfrac12Ty'^2$ gives the **wave equation**

$$\\mu\\ddot y = Ty'', \\qquad v = \\sqrt{T/\\mu}.$$

With both ends fixed at $x = 0$ and $x = L$, every motion is a sum of **normal modes**:

$$y(x, t) = \\sum_{n} b_n\\sin\\frac{n\\pi x}{L}\\cos\\omega_nt, \\qquad \\omega_n = \\frac{n\\pi v}{L},$$

each an independent oscillator, with coefficients $b_n$ fixed by the initial shape.`,
  zh: `张力为 $T$、线密度为 $\\mu$ 的弦，动能为 $\\int\\tfrac12\\mu\\dot y^2dx$，势能为 $\\int\\tfrac12Ty'^2dx$，即拉伸它所做的功。它的拉格朗日密度 $\\mathcal L = \\tfrac12\\mu\\dot y^2 - \\tfrac12Ty'^2$ 给出**波动方程**

$$\\mu\\ddot y = Ty'', \\qquad v = \\sqrt{T/\\mu}$$

两端固定在 $x = 0$ 与 $x = L$ 时，每个运动都是**简正模**之和：

$$y(x, t) = \\sum_{n} b_n\\sin\\frac{n\\pi x}{L}\\cos\\omega_nt, \\qquad \\omega_n = \\frac{n\\pi v}{L}，$$

每个模都是一个独立的振子，系数 $b_n$ 由初始形状决定。`,
};

/** pluckFigure draws a string plucked at a quarter of its length and the sum of its first three modes. */
const pluckFigure = (() => {
  const a = 0.25;
  const h = 1;
  const b = (n: number) => (2 * h * Math.sin(n * Math.PI * a)) / (n * n * Math.PI * Math.PI * a * (1 - a));
  const sum3 = (x: number) => [1, 2, 3].reduce((s, n) => s + b(n) * Math.sin(n * Math.PI * x), 0);
  return fig(
    graph({ xMax: 1, xStep: 0.25, yMin: -0.25, yMax: 1.25, yStep: 0.25, xName: "x/L", yName: "y/h", xLabelEvery: 2, yLabelEvery: 2 }, [
      {
        kind: "line",
        points: [
          [0, 0],
          [a, h],
          [1, 0],
        ],
        accent: true,
      },
      { kind: "line", points: sample((x) => b(1) * Math.sin(Math.PI * x), 1, 120), dashed: true },
      { kind: "line", points: sample(sum3, 1, 200) },
      { kind: "label", at: [0.55, b(1) * Math.sin(Math.PI * 0.55) + 0.06], text: "n = 1", dir: "ne" },
    ]),
    "A string plucked at a quarter of its length, drawn as a triangle peaking at x = L/4. A dashed sine arch shows its first mode alone, lower and centred; a solid curve, the sum of the first three modes, already follows the triangle closely except near its sharp corner.",
    "在四分之一长度处拨起的弦，画成在 x = L/4 处达到顶点的三角形。虚线的正弦拱只表示第一个模，较低且居中；实线是前三个模之和，除尖角附近外已经紧贴三角形。",
  );
})();

const pluckCases: readonly { p: number; q: number; n: number }[] = [
  { p: 1, q: 4, n: 2 },
  { p: 1, q: 3, n: 2 },
  { p: 1, q: 5, n: 3 },
  { p: 1, q: 2, n: 3 },
  { p: 1, q: 4, n: 3 },
  { p: 1, q: 6, n: 2 },
  { p: 2, q: 5, n: 2 },
  { p: 1, q: 3, n: 4 },
  { p: 1, q: 5, n: 2 },
  { p: 1, q: 8, n: 3 },
  { p: 1, q: 6, n: 4 },
  { p: 1, q: 2, n: 5 },
];

const pluckKP = quantityKP(
  "harmonics-of-a-plucked-string",
  t("The harmonics of a plucked string", "拨弦的谐波"),
  t(
    `${stringIntro.en}

A string pulled aside a distance $h$ at $x = a$ and released starts as a triangle. Its Fourier coefficients are

$$b_n = \\frac{2hL^2}{\\pi^2n^2a(L - a)}\\sin\\frac{n\\pi a}{L},$$

so relative to the fundamental,

$$\\frac{b_n}{b_1} = \\frac{\\sin(n\\pi a/L)}{n^2\\sin(\\pi a/L)}.$$

The $1/n^2$ makes the higher harmonics weak; plucking near the end, where $\\sin(n\\pi a/L)$ is nearly proportional to $n$, makes them fall only as $1/n$, a brighter tone.

{{figure 0}}

> **Watch out.** Keep the factor $\\sin(n\\pi a/L)$, which may be smaller than $\\sin(\\pi a/L)$ or even negative.`,
    `${stringIntro.zh}

在 $x = a$ 处拉开距离 $h$ 后释放的弦，初始形状是三角形。它的傅里叶系数为

$$b_n = \\frac{2hL^2}{\\pi^2n^2a(L - a)}\\sin\\frac{n\\pi a}{L}，$$

所以相对于基频，

$$\\frac{b_n}{b_1} = \\frac{\\sin(n\\pi a/L)}{n^2\\sin(\\pi a/L)}$$

$1/n^2$ 使高次谐波很弱；在靠近端点处拨弦时，$\\sin(n\\pi a/L)$ 几乎正比于 $n$，谐波只按 $1/n$ 减小，音色更明亮。

{{figure 0}}

> **注意。** 要保留因子 $\\sin(n\\pi a/L)$，它可能小于 $\\sin(\\pi a/L)$，甚至为负。`,
  ),
  pluckCases,
  ({ p, q, n }) => {
    const a = p / q;
    const r = Math.sin(n * Math.PI * a) / (n * n * Math.sin(Math.PI * a));
    return {
      prompt: t(
        `A string is plucked at $${p === 1 ? `1/${q}` : `${p}/${q}`}$ of its length from one end. Find the ratio $b_${n}/b_1$ of the amplitude of harmonic ${n} to that of the fundamental.`,
        `在距一端 $${p === 1 ? `1/${q}` : `${p}/${q}`}$ 弦长处拨弦。求第 ${n} 次谐波与基频的振幅之比 $b_${n}/b_1$。`,
      ),
      answer: r,
      unit: "",
      mistakes: [
        miss(1 / (n * n), "Keep the factor sin(nπa/L)/sin(πa/L).", "要保留因子 sin(nπa/L)/sin(πa/L)。"),
        miss(
          Math.sin(n * Math.PI * a) / (n * Math.sin(Math.PI * a)),
          "The coefficients fall as 1/n², not 1/n.",
          "系数按 1/n² 减小，不是 1/n。",
        ),
        miss(Math.sin(n * Math.PI * a) / Math.sin(Math.PI * a), "Divide by n².", "要除以 n²。"),
      ],
      reason: t(
        `$\\sin\\dfrac{${n}\\pi \\cdot ${p}}{${q}} = ${sh(Math.sin(n * Math.PI * a), 4)}$ and $\\sin\\dfrac{\\pi \\cdot ${p}}{${q}} = ${sh(Math.sin(Math.PI * a), 4)}$, so $\\dfrac{b_${n}}{b_1} = \\dfrac{${sh(Math.sin(n * Math.PI * a), 4)}}{${n * n} \\times ${sh(Math.sin(Math.PI * a), 4)}} = ${qv(r, "")}$.`,
        `$\\sin\\dfrac{${n}\\pi \\cdot ${p}}{${q}} = ${sh(Math.sin(n * Math.PI * a), 4)}$，$\\sin\\dfrac{\\pi \\cdot ${p}}{${q}} = ${sh(Math.sin(Math.PI * a), 4)}$，所以 $\\dfrac{b_${n}}{b_1} = \\dfrac{${sh(Math.sin(n * Math.PI * a), 4)}}{${n * n} \\times ${sh(Math.sin(Math.PI * a), 4)}} = ${qv(r, "")}$。`,
      ),
      check: t(
        `$|b_${n}/b_1| = ${sh(Math.abs(r))}$, well below $1$: the fundamental dominates.${r < 0 ? " The minus sign means this harmonic starts inverted." : ""} ✓`,
        `$|b_${n}/b_1|$ 为 $${sh(Math.abs(r))}$，远小于 $1$：基频占主导。${r < 0 ? "负号表示这个谐波起始时是倒置的。" : ""}✓`,
      ),
    };
  },
  [pluckFigure],
);

const modeECases: readonly { T: number; mu: number; L: number; n: number; A: number }[] = [
  { T: 60, mu: 0.005, L: 0.65, n: 1, A: 2 },
  { T: 100, mu: 0.01, L: 1, n: 2, A: 1 },
  { T: 80, mu: 0.002, L: 0.5, n: 1, A: 3 },
  { T: 200, mu: 0.02, L: 1.2, n: 3, A: 0.5 },
  { T: 50, mu: 0.004, L: 0.8, n: 2, A: 1.5 },
  { T: 120, mu: 0.008, L: 0.7, n: 1, A: 4 },
  { T: 40, mu: 0.001, L: 0.33, n: 1, A: 1 },
  { T: 150, mu: 0.015, L: 1.5, n: 4, A: 0.3 },
  { T: 90, mu: 0.006, L: 0.9, n: 2, A: 2 },
  { T: 70, mu: 0.003, L: 0.6, n: 3, A: 0.8 },
  { T: 300, mu: 0.05, L: 2, n: 1, A: 5 },
  { T: 25, mu: 0.0015, L: 0.4, n: 2, A: 2.5 },
];

const modeEKP = quantityKP(
  "energy-of-a-normal-mode",
  t("The energy of a normal mode", "简正模的能量"),
  t(
    `${stringIntro.en}

At the moment mode $n$ passes through $y = 0$ all its energy is kinetic: $\\dot y = -b_n\\omega_n\\sin(n\\pi x/L)\\sin\\omega_nt$, and the average of $\\sin^2$ along the string is $\\tfrac12$, so

$$E_n = \\tfrac12\\mu\\omega_n^2b_n^2\\int_0^L\\sin^2\\frac{n\\pi x}{L}dx = \\tfrac14\\mu L\\,\\omega_n^2b_n^2.$$

Because the modes are orthogonal, the total energy is just the sum of the mode energies: there are no cross terms.

> **Watch out.** The factor is $\\tfrac14$: one half from the kinetic energy and one half from averaging $\\sin^2$ along the string. And $\\omega_n$ grows with $n$.`,
    `${stringIntro.zh}

模 $n$ 经过 $y = 0$ 的时刻，它的能量全是动能：$\\dot y = -b_n\\omega_n\\sin(n\\pi x/L)\\sin\\omega_nt$，而 $\\sin^2$ 沿弦的平均值为 $\\tfrac12$，所以

$$E_n = \\tfrac12\\mu\\omega_n^2b_n^2\\int_0^L\\sin^2\\frac{n\\pi x}{L}dx = \\tfrac14\\mu L\\,\\omega_n^2b_n^2$$

由于各模正交，总能量就是各模能量之和：没有交叉项。

> **注意。** 因子是 $\\tfrac14$：一个二分之一来自动能，另一个来自 $\\sin^2$ 沿弦的平均。而且 $\\omega_n$ 随 $n$ 增大。`,
  ),
  modeECases,
  ({ T, mu, L, n, A }) => {
    const v = Math.sqrt(T / mu);
    const w = (n * Math.PI * v) / L;
    const b = A / 1000;
    const E = 0.25 * mu * L * w * w * b * b;
    return {
      prompt: t(
        `A string of length $${L}\\ \\mathrm{m}$, tension $${T}\\ \\mathrm{N}$ and mass per length $${mu}\\ \\mathrm{kg/m}$ vibrates in mode $n = ${n}$ alone, with amplitude $${A}\\ \\mathrm{mm}$ at the antinodes. Find the energy of the vibration.`,
        `长 $${L}\\ \\mathrm{m}$、张力 $${T}\\ \\mathrm{N}$、线密度 $${mu}\\ \\mathrm{kg/m}$ 的弦只以模 $n = ${n}$ 振动，波腹处振幅为 $${A}\\ \\mathrm{mm}$。求振动的能量。`,
      ),
      answer: E,
      unit: "J",
      mistakes: [
        miss(2 * E, "Average sin² along the string: E = ¼μLω²b².", "要对 sin² 沿弦取平均：E = ¼μLω²b²。"),
        miss(E / (n * n), "ω_n = nπv/L grows with n.", "ω_n = nπv/L 随 n 增大。"),
        miss(E * 1e6, "Convert millimetres to metres.", "要把毫米换成米。"),
      ],
      reason: t(
        `$v = \\sqrt{${T}/${mu}} = ${sh(v)}\\ \\mathrm{m/s}$ and $\\omega_${n} = \\dfrac{${n}\\pi \\times ${sh(v)}}{${L}} = ${sh(w)}\\ \\mathrm{rad/s}$, so $E = \\tfrac14 \\times ${mu} \\times ${L} \\times ${sh(w)}^2 \\times (${sh(b)})^2 = ${qv(E, "J")}$.`,
        `$v = \\sqrt{${T}/${mu}} = ${sh(v)}\\ \\mathrm{m/s}$，$\\omega_${n} = \\dfrac{${n}\\pi \\times ${sh(v)}}{${L}} = ${sh(w)}\\ \\mathrm{rad/s}$，所以 $E = \\tfrac14 \\times ${mu} \\times ${L} \\times ${sh(w)}^2 \\times (${sh(b)})^2 = ${qv(E, "J")}$。`,
      ),
      check: t(
        `Equivalently, from the stretching energy at full displacement, $E = \\tfrac14TL(n\\pi b/L)^2$: $\\tfrac14 \\times ${T} \\times ${L} \\times (${sh((n * Math.PI * b) / L)})^2 = ${qv(0.25 * T * L * ((n * Math.PI * b) / L) ** 2, "J")}$. ✓`,
        `也可以用最大位移时的拉伸能 $E = \\tfrac14TL(n\\pi b/L)^2$ 计算：$\\tfrac14 \\times ${T} \\times ${L} \\times (${sh((n * Math.PI * b) / L)})^2 = ${qv(0.25 * T * L * ((n * Math.PI * b) / L) ** 2, "J")}$。✓`,
      ),
    };
  },
);

const missingCases: readonly { T: number; mu: number; L: number; k: number }[] = [
  { T: 60, mu: 0.005, L: 0.65, k: 4 },
  { T: 100, mu: 0.01, L: 1, k: 3 },
  { T: 80, mu: 0.002, L: 0.5, k: 5 },
  { T: 200, mu: 0.02, L: 1.2, k: 2 },
  { T: 50, mu: 0.004, L: 0.8, k: 6 },
  { T: 120, mu: 0.008, L: 0.7, k: 3 },
  { T: 40, mu: 0.001, L: 0.33, k: 7 },
  { T: 150, mu: 0.015, L: 1.5, k: 4 },
  { T: 90, mu: 0.006, L: 0.9, k: 5 },
  { T: 70, mu: 0.003, L: 0.6, k: 8 },
  { T: 300, mu: 0.05, L: 2, k: 3 },
  { T: 25, mu: 0.0015, L: 0.4, k: 2 },
];

const missingKP = quantityKP(
  "missing-harmonics",
  t("Missing harmonics", "缺失的谐波"),
  t(
    `${stringIntro.en}

A mode with a **node** where the string is plucked cannot be excited, since its shape there is zero: $\\sin(n\\pi a/L) = 0$. Plucked at $a = L/k$, the harmonics $n = k, 2k, 3k, \\ldots$ are missing. Striking a piano string at about $1/7$ or $1/8$ of its length suppresses the seventh or eighth harmonic, which would clash with the scale. The frequencies are $f_n = nv/2L$.

> **Watch out.** The lowest missing harmonic is $n = k$, at $kf_1$; all lower harmonics are present.`,
    `${stringIntro.zh}

在拨弦处有**波节**的模不能被激发，因为它在那里的形状为零：$\\sin(n\\pi a/L) = 0$。在 $a = L/k$ 处拨弦时，$n = k, 2k, 3k, \\ldots$ 次谐波缺失。在钢琴弦约 $1/7$ 或 $1/8$ 长度处击弦，可以抑制与音阶不协和的第七或第八次谐波。频率为 $f_n = nv/2L$。

> **注意。** 最低的缺失谐波是 $n = k$，频率为 $kf_1$；更低的谐波都存在。`,
  ),
  missingCases,
  ({ T, mu, L, k }) => {
    const v = Math.sqrt(T / mu);
    const f1 = v / (2 * L);
    const f = k * f1;
    return {
      prompt: t(
        `A string of length $${L}\\ \\mathrm{m}$, tension $${T}\\ \\mathrm{N}$ and mass per length $${mu}\\ \\mathrm{kg/m}$ is plucked at $1/${k}$ of its length from one end. Find the frequency of the lowest harmonic that is missing from its sound.`,
        `长 $${L}\\ \\mathrm{m}$、张力 $${T}\\ \\mathrm{N}$、线密度 $${mu}\\ \\mathrm{kg/m}$ 的弦在距一端 $1/${k}$ 弦长处被拨动。求它的声音中缺失的最低谐波的频率。`,
      ),
      answer: f,
      unit: "Hz",
      mistakes: [
        miss(f1, "The fundamental is always present; the missing one is the kth harmonic.", "基频总是存在的；缺失的是第 k 次谐波。"),
        miss(k * (v / L), "f₁ = v/2L: the string is half a wavelength long.", "f₁ = v/2L：弦长是半个波长。"),
        miss((k + 1) * f1, "The harmonic with a node at L/k is n = k.", "在 L/k 处有波节的谐波是 n = k。"),
      ],
      reason: t(
        `$v = \\sqrt{${T}/${mu}} = ${sh(v)}\\ \\mathrm{m/s}$ and $f_1 = v/2L = ${qv(f1, "Hz")}$. The mode $n = ${k}$ has a node at $L/${k}$, so the lowest missing harmonic is $f_${k} = ${k} \\times ${sh(f1)} = ${qv(f, "Hz")}$.`,
        `$v = \\sqrt{${T}/${mu}} = ${sh(v)}\\ \\mathrm{m/s}$，$f_1 = v/2L = ${qv(f1, "Hz")}$。模 $n = ${k}$ 在 $L/${k}$ 处有波节，所以缺失的最低谐波为 $f_${k} = ${k} \\times ${sh(f1)} = ${qv(f, "Hz")}$。`,
      ),
      check: t(
        `$\\sin(${k}\\pi/${k}) = \\sin\\pi = 0$, while $\\sin(n\\pi/${k}) \\neq 0$ for every $n < ${k}$. ✓`,
        `$\\sin(${k}\\pi/${k}) = \\sin\\pi = 0$，而对每个 $n < ${k}$ 都有 $\\sin(n\\pi/${k}) \\neq 0$。✓`,
      ),
    };
  },
);

/** normalModesOfAPluckedString is the topic of a string's normal modes from its Lagrangian: harmonics, mode energies and missing harmonics. */
export const normalModesOfAPluckedString: TopicDef = {
  id: "normal-modes-of-a-plucked-string",
  title: t("Normal Modes of a Plucked String", "拨弦的简正模"),
  summary: t(
    "Derive the wave equation from a string's Lagrangian, find the harmonics b_n/b₁ of a plucked string, the energy ¼μLω²b² of a mode, and which harmonics a pluck point leaves out.",
    "由弦的拉格朗日量导出波动方程，求拨弦的谐波 b_n/b₁、一个模的能量 ¼μLω²b²，以及拨弦位置会去掉哪些谐波。",
  ),
  strand: "mechanics",
  prerequisites: ["standing-waves", "lagrangian-equations-of-motion"],
  encompasses: [],
  intro: t(
    `A guitar string plucked near the bridge sounds bright; plucked in the middle, mellow. Same string, same notes: different mixtures of harmonics.

A string is a chain of masses with infinitely many links. Its Lagrangian gives the wave equation, its normal modes are the harmonics, and the shape you pluck decides how much of each you hear.

In this lesson we study the normal modes of a plucked string.`,
    `在琴桥附近拨吉他弦，声音明亮；在中间拨，声音柔和。同一根弦，同样的音高：谐波的混合不同。

弦是有无穷多节的质点链。它的拉格朗日量给出波动方程，它的简正模就是各次谐波，拨弦时的形状决定了每个谐波能听到多少。

这节课研究拨弦的简正模。`,
  ),
  knowledgePoints: [pluckKP, modeEKP, missingKP],
};

// The stress tensor

const stressIntro = {
  en: `Inside a loaded solid, the force per area across a small surface depends on how the surface is oriented. In two dimensions it is described by the **stress tensor**

$$\\sigma = \\begin{pmatrix}\\sigma_{xx} & \\tau\\\\ \\tau & \\sigma_{yy}\\end{pmatrix}:$$

the force per area across a surface with unit normal $\\hat{\\mathbf n}$ is $\\sigma\\hat{\\mathbf n}$. The diagonal entries are **normal stresses** (positive for tension), the off-diagonal $\\tau$ the **shear stress**; the tensor is symmetric, or a small element would spin up. In its eigenvector directions, the **principal axes**, there is no shear, and the eigenvalues are the **principal stresses**

$$\\sigma_{1,2} = \\frac{\\sigma_{xx} + \\sigma_{yy}}2 \\pm \\sqrt{\\left(\\frac{\\sigma_{xx} - \\sigma_{yy}}2\\right)^2 + \\tau^2}.$$`,
  zh: `在受载的固体内部，跨过一个小面的单位面积力取决于这个面的取向。在二维中它用**应力张量**

$$\\sigma = \\begin{pmatrix}\\sigma_{xx} & \\tau\\\\ \\tau & \\sigma_{yy}\\end{pmatrix}$$

描述：跨过单位法向为 $\\hat{\\mathbf n}$ 的面的单位面积力为 $\\sigma\\hat{\\mathbf n}$。对角元是**正应力**（拉为正），非对角元 $\\tau$ 是**切应力**；张量是对称的，否则小体元会越转越快。在它的本征矢方向，即**主轴**上，没有切应力，本征值是**主应力**

$$\\sigma_{1,2} = \\frac{\\sigma_{xx} + \\sigma_{yy}}2 \\pm \\sqrt{\\left(\\frac{\\sigma_{xx} - \\sigma_{yy}}2\\right)^2 + \\tau^2}$$`,
};

const principalCases: readonly { xx: number; yy: number; xy: number; big: boolean }[] = [
  { xx: 80, yy: 20, xy: 40, big: true },
  { xx: 50, yy: -30, xy: 30, big: false },
  { xx: 100, yy: 0, xy: 50, big: true },
  { xx: -40, yy: -10, xy: 20, big: false },
  { xx: 60, yy: 60, xy: 25, big: true },
  { xx: 120, yy: 40, xy: -30, big: false },
  { xx: 0, yy: 0, xy: 45, big: true },
  { xx: 70, yy: -50, xy: 80, big: false },
  { xx: 30, yy: 90, xy: 40, big: true },
  { xx: -20, yy: 40, xy: -40, big: false },
  { xx: 150, yy: 50, xy: 120, big: true },
  { xx: 10, yy: -70, xy: 30, big: false },
];

const principalKP = quantityKP(
  "principal-stresses",
  t("Principal stresses", "主应力"),
  t(
    `${stressIntro.en}

The principal stresses are the largest and smallest normal stresses on any plane through the point. Engineers compare the largest with a material's strength: brittle materials crack across the direction of the largest tension.

> **Watch out.** Halve the difference inside the square root, and keep the shear $\\tau$ squared; a pure shear $\\tau$ is equivalent to a tension $\\tau$ and a compression $\\tau$ at $45^\\circ$.`,
    `${stressIntro.zh}

主应力是过这一点的任何平面上最大和最小的正应力。工程师把最大主应力与材料强度比较：脆性材料沿垂直于最大拉应力的方向开裂。

> **注意。** 根号内要把差除以 2，切应力 $\\tau$ 要平方；纯切应力 $\\tau$ 等价于在 $45^\\circ$ 方向上的拉应力 $\\tau$ 和压应力 $\\tau$。`,
  ),
  principalCases,
  ({ xx, yy, xy, big }) => {
    const c = (xx + yy) / 2;
    const R = Math.sqrt(((xx - yy) / 2) ** 2 + xy * xy);
    const s = big ? c + R : c - R;
    return {
      prompt: t(
        `At a point in a plate, $\\sigma_{xx} = ${xx}\\ \\mathrm{MPa}$, $\\sigma_{yy} = ${yy}\\ \\mathrm{MPa}$ and $\\tau_{xy} = ${xy}\\ \\mathrm{MPa}$. Find the ${big ? "larger" : "smaller"} principal stress.`,
        `板内某点处 $\\sigma_{xx} = ${xx}\\ \\mathrm{MPa}$，$\\sigma_{yy} = ${yy}\\ \\mathrm{MPa}$，$\\tau_{xy} = ${xy}\\ \\mathrm{MPa}$。求${big ? "较大" : "较小"}的主应力。`,
      ),
      answer: s,
      unit: "MPa",
      mistakes: [
        miss(big ? c - R : c + R, `That is the ${big ? "smaller" : "larger"} principal stress.`, `这是${big ? "较小" : "较大"}的主应力。`),
        miss(c + (big ? 1 : -1) * Math.sqrt((xx - yy) ** 2 + xy * xy), "Halve the difference inside the root.", "根号内要把差除以 2。"),
        miss(big ? Math.max(xx, yy) : Math.min(xx, yy), "The shear stress changes the principal stresses.", "切应力会改变主应力。"),
      ],
      reason: t(
        `The centre is $\\dfrac{${xx} + ${yy}}2 = ${sh(c)}\\ \\mathrm{MPa}$ and the radius $\\sqrt{${sh((xx - yy) / 2)}^2 + ${xy}^2} = ${sh(R)}\\ \\mathrm{MPa}$, so $\\sigma_${big ? "1" : "2"} = ${sh(c)} ${big ? "+" : "-"} ${sh(R)} = ${qv(s, "MPa")}$.`,
        `中心为 $\\dfrac{${xx} + ${yy}}2 = ${sh(c)}\\ \\mathrm{MPa}$，半径为 $\\sqrt{${sh((xx - yy) / 2)}^2 + ${xy}^2} = ${sh(R)}\\ \\mathrm{MPa}$，所以 $\\sigma_${big ? "1" : "2"} = ${sh(c)} ${big ? "+" : "-"} ${sh(R)} = ${qv(s, "MPa")}$。`,
      ),
      check: t(
        `The principal stresses $${sh(c + R)}$ and $${sh(c - R)}\\ \\mathrm{MPa}$ add to the trace $${xx + yy}$ and multiply to the determinant $${sh(xx * yy - xy * xy)}\\ \\mathrm{MPa^2}$. ✓`,
        `主应力 $${sh(c + R)}$ 与 $${sh(c - R)}\\ \\mathrm{MPa}$ 之和为迹 $${xx + yy}$，之积为行列式 $${sh(xx * yy - xy * xy)}\\ \\mathrm{MPa^2}$。✓`,
      ),
    };
  },
);

const tractionCases: readonly { xx: number; yy: number; xy: number; th: number }[] = [
  { xx: 80, yy: 20, xy: 40, th: 30 },
  { xx: 50, yy: -30, xy: 0, th: 45 },
  { xx: 100, yy: 0, xy: 0, th: 60 },
  { xx: -40, yy: -10, xy: 20, th: 20 },
  { xx: 0, yy: 0, xy: 45, th: 45 },
  { xx: 120, yy: 40, xy: -30, th: 70 },
  { xx: 60, yy: 60, xy: 25, th: 30 },
  { xx: 70, yy: -50, xy: 80, th: 15 },
  { xx: 30, yy: 90, xy: 40, th: 50 },
  { xx: 200, yy: 0, xy: 0, th: 30 },
  { xx: -20, yy: 40, xy: -40, th: 120 },
  { xx: 10, yy: -70, xy: 30, th: 75 },
];

const tractionKP = quantityKP(
  "normal-stress-on-a-tilted-plane",
  t("The normal stress on a tilted plane", "斜面上的正应力"),
  t(
    `${stressIntro.en}

On a plane whose normal makes angle $\\theta$ with the $x$ axis, $\\hat{\\mathbf n} = (\\cos\\theta, \\sin\\theta)$, and the normal stress is $\\hat{\\mathbf n}\\cdot\\sigma\\hat{\\mathbf n}$:

$$\\sigma_n = \\sigma_{xx}\\cos^2\\theta + \\sigma_{yy}\\sin^2\\theta + 2\\tau\\sin\\theta\\cos\\theta.$$

A bar under tension $\\sigma$ alone has $\\sigma\\cos^2\\theta$ across a plane tilted by $\\theta$, which is why a glued joint cut at a slant carries less normal stress.

> **Watch out.** The shear term carries a factor $2$; and $\\theta$ is the angle of the plane's **normal**, not of the plane itself.`,
    `${stressIntro.zh}

在法向与 $x$ 轴成角 $\\theta$ 的平面上，$\\hat{\\mathbf n} = (\\cos\\theta, \\sin\\theta)$，正应力为 $\\hat{\\mathbf n}\\cdot\\sigma\\hat{\\mathbf n}$：

$$\\sigma_n = \\sigma_{xx}\\cos^2\\theta + \\sigma_{yy}\\sin^2\\theta + 2\\tau\\sin\\theta\\cos\\theta$$

只受拉应力 $\\sigma$ 的杆，在倾斜 $\\theta$ 的面上正应力为 $\\sigma\\cos^2\\theta$，这就是为什么斜切的胶接面承受的正应力较小。

> **注意。** 切应力项有因子 $2$；$\\theta$ 是平面**法向**的角度，不是平面本身的角度。`,
  ),
  tractionCases,
  ({ xx, yy, xy, th }) => {
    const c = Math.cos(rad(th));
    const s = Math.sin(rad(th));
    const sn = xx * c * c + yy * s * s + 2 * xy * s * c;
    return {
      prompt: t(
        `At a point, $\\sigma_{xx} = ${xx}\\ \\mathrm{MPa}$, $\\sigma_{yy} = ${yy}\\ \\mathrm{MPa}$ and $\\tau_{xy} = ${xy}\\ \\mathrm{MPa}$. Find the normal stress on a plane whose normal makes $${th}^\\circ$ with the $x$ axis.`,
        `某点处 $\\sigma_{xx} = ${xx}\\ \\mathrm{MPa}$，$\\sigma_{yy} = ${yy}\\ \\mathrm{MPa}$，$\\tau_{xy} = ${xy}\\ \\mathrm{MPa}$。求法向与 $x$ 轴成 $${th}^\\circ$ 的平面上的正应力。`,
      ),
      answer: sn,
      unit: "MPa",
      mistakes: [
        miss(xx * c * c + yy * s * s + xy * s * c, "The shear term is 2τ sin θ cos θ.", "切应力项是 2τ sin θ cos θ。"),
        miss(
          xx * s * s + yy * c * c + 2 * xy * s * c,
          "θ is the angle of the normal: σxx goes with cos²θ.",
          "θ 是法向的角度：σxx 与 cos²θ 相乘。",
        ),
        miss(xx * c + yy * s, "The normal stress is n·σn, quadratic in the components of n.", "正应力是 n·σn，对 n 的分量是二次的。"),
      ],
      reason: t(
        `$\\cos^2${th}^\\circ = ${sh(c * c, 4)}$, $\\sin^2${th}^\\circ = ${sh(s * s, 4)}$ and $2\\sin${th}^\\circ\\cos${th}^\\circ = ${sh(2 * s * c, 4)}$, so $\\sigma_n = ${xx} \\times ${sh(c * c, 4)} + ${yy} \\times ${sh(s * s, 4)} + ${xy} \\times ${sh(2 * s * c, 4)} = ${qv(sn, "MPa")}$.`,
        `$\\cos^2${th}^\\circ = ${sh(c * c, 4)}$，$\\sin^2${th}^\\circ = ${sh(s * s, 4)}$，$2\\sin${th}^\\circ\\cos${th}^\\circ = ${sh(2 * s * c, 4)}$，所以 $\\sigma_n = ${xx} \\times ${sh(c * c, 4)} + ${yy} \\times ${sh(s * s, 4)} + ${xy} \\times ${sh(2 * s * c, 4)} = ${qv(sn, "MPa")}$。`,
      ),
      check: t(
        `It lies between the principal stresses $${sh((xx + yy) / 2 - Math.sqrt(((xx - yy) / 2) ** 2 + xy * xy))}$ and $${sh((xx + yy) / 2 + Math.sqrt(((xx - yy) / 2) ** 2 + xy * xy))}\\ \\mathrm{MPa}$, as every normal stress must. ✓`,
        `它介于主应力 $${sh((xx + yy) / 2 - Math.sqrt(((xx - yy) / 2) ** 2 + xy * xy))}$ 与 $${sh((xx + yy) / 2 + Math.sqrt(((xx - yy) / 2) ** 2 + xy * xy))}\\ \\mathrm{MPa}$ 之间，每个正应力都应如此。✓`,
      ),
    };
  },
);

const shearCases: readonly { xx: number; yy: number; xy: number }[] = [
  { xx: 80, yy: 20, xy: 40 },
  { xx: 50, yy: -30, xy: 30 },
  { xx: 100, yy: 0, xy: 0 },
  { xx: -40, yy: -10, xy: 20 },
  { xx: 60, yy: 60, xy: 25 },
  { xx: 120, yy: 40, xy: -30 },
  { xx: 200, yy: -100, xy: 0 },
  { xx: 70, yy: -50, xy: 80 },
  { xx: 30, yy: 90, xy: 40 },
  { xx: -20, yy: 40, xy: -40 },
  { xx: 150, yy: 50, xy: 120 },
  { xx: 10, yy: -70, xy: 30 },
];

const shearKP = quantityKP(
  "maximum-shear-stress",
  t("The maximum shear stress", "最大切应力"),
  t(
    `${stressIntro.en}

On planes at $45^\\circ$ to the principal axes the shear stress is greatest:

$$\\tau_{\\max} = \\frac{\\sigma_1 - \\sigma_2}2 = \\sqrt{\\left(\\frac{\\sigma_{xx} - \\sigma_{yy}}2\\right)^2 + \\tau^2},$$

the radius of **Mohr's circle**. Ductile metals yield by sliding along these planes, so the **Tresca criterion** compares $\\tau_{\\max}$ with half the yield stress in tension.

> **Watch out.** A bar in simple tension $\\sigma$ has $\\tau_{\\max} = \\sigma/2$, not zero: shear appears on tilted planes even with no shear on the axes.`,
    `${stressIntro.zh}

在与主轴成 $45^\\circ$ 的平面上切应力最大：

$$\\tau_{\\max} = \\frac{\\sigma_1 - \\sigma_2}2 = \\sqrt{\\left(\\frac{\\sigma_{xx} - \\sigma_{yy}}2\\right)^2 + \\tau^2}，$$

即**莫尔圆**的半径。韧性金属沿这些面滑移而屈服，所以**特雷斯卡准则**把 $\\tau_{\\max}$ 与单向拉伸屈服应力的一半比较。

> **注意。** 受单向拉应力 $\\sigma$ 的杆有 $\\tau_{\\max} = \\sigma/2$，不是零：即使坐标轴上没有切应力，斜面上也会出现切应力。`,
  ),
  shearCases,
  ({ xx, yy, xy }) => {
    const R = Math.sqrt(((xx - yy) / 2) ** 2 + xy * xy);
    return {
      prompt: t(
        `At a point, $\\sigma_{xx} = ${xx}\\ \\mathrm{MPa}$, $\\sigma_{yy} = ${yy}\\ \\mathrm{MPa}$ and $\\tau_{xy} = ${xy}\\ \\mathrm{MPa}$. Find the maximum shear stress on any plane through the point.`,
        `某点处 $\\sigma_{xx} = ${xx}\\ \\mathrm{MPa}$，$\\sigma_{yy} = ${yy}\\ \\mathrm{MPa}$，$\\tau_{xy} = ${xy}\\ \\mathrm{MPa}$。求过这一点的任何平面上的最大切应力。`,
      ),
      answer: R,
      unit: "MPa",
      mistakes: [
        miss(2 * R, "That is σ₁ − σ₂; the maximum shear is half of it.", "这是 σ₁ − σ₂；最大切应力是它的一半。"),
        miss(Math.abs(xy), "Shear on the axes is not the maximum; tilted planes carry more.", "坐标轴上的切应力不是最大值；斜面上更大。"),
        miss(Math.abs(xx - yy) / 2, "Include the shear τ in the root.", "根号内要计入切应力 τ。"),
      ],
      reason: t(
        `$\\tau_{\\max} = \\sqrt{\\left(\\dfrac{${xx} - (${yy})}{2}\\right)^2 + ${xy}^2} = \\sqrt{${sh(((xx - yy) / 2) ** 2)} + ${xy * xy}} = ${qv(R, "MPa")}$.`,
        `$\\tau_{\\max} = \\sqrt{\\left(\\dfrac{${xx} - (${yy})}{2}\\right)^2 + ${xy}^2} = \\sqrt{${sh(((xx - yy) / 2) ** 2)} + ${xy * xy}} = ${qv(R, "MPa")}$。`,
      ),
      check: t(
        `The principal stresses are $${sh((xx + yy) / 2 + R)}$ and $${sh((xx + yy) / 2 - R)}\\ \\mathrm{MPa}$; half their difference is $${sh(R)}\\ \\mathrm{MPa}$, at least $|\\tau_{xy}| = ${Math.abs(xy)}\\ \\mathrm{MPa}$. ✓`,
        `主应力为 $${sh((xx + yy) / 2 + R)}$ 与 $${sh((xx + yy) / 2 - R)}\\ \\mathrm{MPa}$；它们之差的一半为 $${sh(R)}\\ \\mathrm{MPa}$，不小于 $|\\tau_{xy}| = ${Math.abs(xy)}\\ \\mathrm{MPa}$。✓`,
      ),
    };
  },
);

/** stressTensor is the topic of the two-dimensional stress tensor: principal stresses, normal stress on a plane and maximum shear. */
export const stressTensor: TopicDef = {
  id: "the-stress-tensor",
  title: t("The Stress Tensor", "应力张量"),
  summary: t(
    "Describe the forces inside a solid by the stress tensor, find its principal stresses, the normal stress σxx cos²θ + σyy sin²θ + 2τ sin θ cos θ on a tilted plane, and the maximum shear stress (σ₁ − σ₂)/2.",
    "用应力张量描述固体内部的力，求它的主应力、斜面上的正应力 σxx cos²θ + σyy sin²θ + 2τ sin θ cos θ，以及最大切应力 (σ₁ − σ₂)/2。",
  ),
  strand: "mechanics",
  prerequisites: ["stress-strain-and-youngs-modulus"],
  encompasses: [],
  intro: t(
    `Pull on a chalk stick and it snaps straight across; twist it and it breaks along a spiral at 45°. The force inside the chalk is not a single number but depends on which way you look.

The stress tensor captures all of it in a symmetric matrix, and its eigenvalues tell where a material is pulled hardest.

In this lesson we study the stress tensor.`,
    `拉粉笔，它沿横截面直直断开；扭粉笔，它沿 45° 的螺旋线断开。粉笔内部的力不是一个数，而取决于从哪个方向看。

应力张量用一个对称矩阵概括了这一切，它的本征值说明材料在哪个方向上被拉得最厉害。

这节课研究应力张量。`,
  ),
  knowledgePoints: [principalKP, tractionKP, shearKP],
};

// Elastic moduli and seismic waves

const elasticIntro = {
  en: `An isotropic solid has two independent elastic constants. Young's modulus $E$ and **Poisson's ratio** $\\nu$, the sideways contraction per unit stretch, fix the others: the **shear modulus** $G$ (shear stress over shear angle) and the **bulk modulus** $K$ (pressure over fractional volume change),

$$G = \\frac{E}{2(1 + \\nu)}, \\qquad K = \\frac{E}{3(1 - 2\\nu)}.$$

A solid carries two kinds of waves: **P waves**, compressional, and **S waves**, shear, with speeds

$$v_P = \\sqrt{\\frac{K + \\tfrac43G}{\\rho}}, \\qquad v_S = \\sqrt{\\frac G\\rho}.$$

Fluids have $G = 0$ and carry no S waves.`,
  zh: `各向同性固体有两个独立的弹性常量。杨氏模量 $E$ 和**泊松比** $\\nu$（单位伸长对应的横向收缩）决定其他常量：**切变模量** $G$（切应力与切应变之比）和**体积模量** $K$（压强与体积相对变化之比），

$$G = \\frac{E}{2(1 + \\nu)}, \\qquad K = \\frac{E}{3(1 - 2\\nu)}$$

固体能传播两种波：**P 波**（纵波，压缩波）和 **S 波**（横波，切变波），速度为

$$v_P = \\sqrt{\\frac{K + \\tfrac43G}{\\rho}}, \\qquad v_S = \\sqrt{\\frac G\\rho}$$

流体的 $G = 0$，不能传播 S 波。`,
};

const moduliCases: readonly { E: number; nu: number; bulk: boolean; en: string; zh: string }[] = [
  { E: 200, nu: 0.3, bulk: false, en: "steel", zh: "钢" },
  { E: 200, nu: 0.3, bulk: true, en: "steel", zh: "钢" },
  { E: 70, nu: 0.33, bulk: false, en: "aluminium", zh: "铝" },
  { E: 70, nu: 0.33, bulk: true, en: "aluminium", zh: "铝" },
  { E: 120, nu: 0.34, bulk: false, en: "copper", zh: "铜" },
  { E: 120, nu: 0.34, bulk: true, en: "copper", zh: "铜" },
  { E: 70, nu: 0.22, bulk: false, en: "glass", zh: "玻璃" },
  { E: 70, nu: 0.22, bulk: true, en: "glass", zh: "玻璃" },
  { E: 3, nu: 0.35, bulk: false, en: "acrylic plastic", zh: "亚克力塑料" },
  { E: 50, nu: 0.25, bulk: true, en: "granite", zh: "花岗岩" },
  { E: 110, nu: 0.32, bulk: false, en: "titanium", zh: "钛" },
  { E: 16, nu: 0.44, bulk: true, en: "lead", zh: "铅" },
];

const moduliKP = quantityKP(
  "shear-and-bulk-moduli",
  t("Shear and bulk moduli", "切变模量与体积模量"),
  t(
    `${elasticIntro.en}

Stability requires $-1 < \\nu < \\tfrac12$. Most metals have $\\nu \\approx 0.3$, so $G \\approx 0.38E$ and $K \\approx 0.83E$. As $\\nu \\to \\tfrac12$ the material becomes incompressible, like rubber, and $K$ grows without bound.

> **Watch out.** The factors differ: $2(1 + \\nu)$ for $G$, $3(1 - 2\\nu)$ for $K$, with a minus sign.`,
    `${elasticIntro.zh}

稳定性要求 $-1 < \\nu < \\tfrac12$。大多数金属 $\\nu \\approx 0.3$，所以 $G \\approx 0.38E$，$K \\approx 0.83E$。当 $\\nu \\to \\tfrac12$ 时，材料变得不可压缩，像橡胶那样，$K$ 无限增大。

> **注意。** 两个因子不同：$G$ 是 $2(1 + \\nu)$，$K$ 是 $3(1 - 2\\nu)$，带负号。`,
  ),
  moduliCases,
  ({ E, nu, bulk, en, zh }) => {
    const x = bulk ? E / (3 * (1 - 2 * nu)) : E / (2 * (1 + nu));
    return {
      prompt: t(
        `For ${en}, Young's modulus is $${E}\\ \\mathrm{GPa}$ and Poisson's ratio is $${nu}$. Find its ${bulk ? "bulk" : "shear"} modulus.`,
        `${zh}的杨氏模量为 $${E}\\ \\mathrm{GPa}$，泊松比为 $${nu}$。求它的${bulk ? "体积" : "切变"}模量。`,
      ),
      answer: x,
      unit: "GPa",
      mistakes: bulk
        ? [
            miss(E / (2 * (1 + nu)), "That is the shear modulus.", "这是切变模量。"),
            miss(E / (3 * (1 + 2 * nu)), "K = E/3(1 − 2ν), with a minus sign.", "K = E/3(1 − 2ν)，带负号。"),
            miss(E / (1 - 2 * nu), "There is a factor 3.", "有因子 3。"),
          ]
        : [
            miss(E / (3 * (1 - 2 * nu)), "That is the bulk modulus.", "这是体积模量。"),
            miss(E / (2 * (1 - nu)), "G = E/2(1 + ν), with a plus sign.", "G = E/2(1 + ν)，带正号。"),
            miss(E / (1 + nu), "There is a factor 2.", "有因子 2。"),
          ],
      reason: bulk
        ? t(
            `$K = \\dfrac{E}{3(1 - 2\\nu)} = \\dfrac{${E}}{3 \\times ${sh(1 - 2 * nu)}} = ${qv(x, "GPa")}$.`,
            `$K = \\dfrac{E}{3(1 - 2\\nu)} = \\dfrac{${E}}{3 \\times ${sh(1 - 2 * nu)}} = ${qv(x, "GPa")}$。`,
          )
        : t(
            `$G = \\dfrac{E}{2(1 + \\nu)} = \\dfrac{${E}}{2 \\times ${sh(1 + nu)}} = ${qv(x, "GPa")}$.`,
            `$G = \\dfrac{E}{2(1 + \\nu)} = \\dfrac{${E}}{2 \\times ${sh(1 + nu)}} = ${qv(x, "GPa")}$。`,
          ),
      check: t(
        bulk
          ? `With $\\nu = ${nu}$${nu > 1 / 3 ? " above" : nu < 1 / 3 ? " below" : " equal to"} $1/3$, $K$ ${nu > 1 / 3 ? "exceeds" : nu < 1 / 3 ? "is less than" : "equals"} $E$; here $K/E = ${sh(x / E)}$. ✓`
          : `$G$ lies between $E/3$ and $E/2$, as it must for $0 < \\nu < \\tfrac12$: here $G/E = ${sh(x / E)}$. ✓`,
        bulk
          ? `$\\nu = ${nu}$ ${nu > 1 / 3 ? "大于" : nu < 1 / 3 ? "小于" : "等于"} $1/3$，所以 $K$ ${nu > 1 / 3 ? "大于" : nu < 1 / 3 ? "小于" : "等于"} $E$；这里 $K/E = ${sh(x / E)}$。✓`
          : `$G$ 介于 $E/3$ 与 $E/2$ 之间，$0 < \\nu < \\tfrac12$ 时理应如此：这里 $G/E = ${sh(x / E)}$。✓`,
      ),
    };
  },
);

const speedCases: readonly { K: number; G: number; rho: number; P: boolean; en: string; zh: string }[] = [
  { K: 160, G: 80, rho: 7850, P: true, en: "steel", zh: "钢" },
  { K: 160, G: 80, rho: 7850, P: false, en: "steel", zh: "钢" },
  { K: 50, G: 30, rho: 2650, P: true, en: "granite", zh: "花岗岩" },
  { K: 50, G: 30, rho: 2650, P: false, en: "granite", zh: "花岗岩" },
  { K: 76, G: 26, rho: 2700, P: true, en: "aluminium", zh: "铝" },
  { K: 76, G: 26, rho: 2700, P: false, en: "aluminium", zh: "铝" },
  { K: 130, G: 70, rho: 3300, P: true, en: "upper-mantle rock", zh: "上地幔岩石" },
  { K: 130, G: 70, rho: 3300, P: false, en: "upper-mantle rock", zh: "上地幔岩石" },
  { K: 2.2, G: 0, rho: 1000, P: true, en: "water", zh: "水" },
  { K: 37, G: 44, rho: 2650, P: true, en: "quartz", zh: "石英" },
  { K: 140, G: 48, rho: 8960, P: false, en: "copper", zh: "铜" },
  { K: 650, G: 290, rho: 12000, P: true, en: "rock of the lower mantle", zh: "下地幔岩石" },
];

const speedKP = quantityKP(
  "speeds-of-p-and-s-waves",
  t("Speeds of P and S waves", "P 波与 S 波的速度"),
  t(
    `${elasticIntro.en}

A P wave compresses and shears the material at once, so both moduli resist it; an S wave only shears. Hence P waves are always faster: for a typical rock with $\\nu = 0.25$, $v_P = \\sqrt3\\,v_S$. P waves arrive first, which is what P (primary) and S (secondary) stand for.

> **Watch out.** For P waves use $K + \\tfrac43G$, not $K$ alone; that would be the speed of sound in a fluid.`,
    `${elasticIntro.zh}

P 波同时压缩和切变材料，所以两个模量都阻碍它；S 波只切变。因此 P 波总是更快：对 $\\nu = 0.25$ 的典型岩石，$v_P = \\sqrt3\\,v_S$。P 波先到达，这就是 P（初至）和 S（次至）的含义。

> **注意。** P 波要用 $K + \\tfrac43G$，而不是只用 $K$；只用 $K$ 得到的是流体中的声速。`,
  ),
  speedCases,
  ({ K, G: Gm, rho, P, en, zh }) => {
    const v = P ? Math.sqrt(((K + (4 / 3) * Gm) * 1e9) / rho) : Math.sqrt((Gm * 1e9) / rho);
    return {
      prompt: t(
        `For ${en}, $K = ${K}\\ \\mathrm{GPa}$, $G = ${Gm}\\ \\mathrm{GPa}$ and $\\rho = ${rho}\\ \\mathrm{kg/m^3}$. Find the speed of ${P ? "P" : "S"} waves.`,
        `${zh}的 $K = ${K}\\ \\mathrm{GPa}$，$G = ${Gm}\\ \\mathrm{GPa}$，$\\rho = ${rho}\\ \\mathrm{kg/m^3}$。求 ${P ? "P" : "S"} 波的速度。`,
      ),
      answer: v / 1000,
      unit: "km/s",
      mistakes: P
        ? [
            miss(
              Math.sqrt((K * 1e9) / rho) / 1000,
              "Add 4G/3: a solid resists the shear in a P wave too.",
              "要加上 4G/3：固体也抵抗 P 波中的切变。",
            ),
            miss(Math.sqrt(((K + Gm) * 1e9) / rho) / 1000, "The shear term is 4G/3.", "切变项是 4G/3。"),
            miss(Math.sqrt((Gm * 1e9) / rho) / 1000, "That is the S-wave speed.", "这是 S 波的速度。"),
          ]
        : [
            miss(Math.sqrt(((K + (4 / 3) * Gm) * 1e9) / rho) / 1000, "That is the P-wave speed.", "这是 P 波的速度。"),
            miss(Math.sqrt((K * 1e9) / rho) / 1000, "S waves are resisted only by the shear modulus.", "S 波只受切变模量阻碍。"),
            miss(Math.sqrt((Gm * 1e6) / rho) / 1000, "1 GPa = 10⁹ Pa.", "1 GPa = 10⁹ Pa。"),
          ],
      reason: P
        ? t(
            `$K + \\tfrac43G = ${K} + ${sh((4 / 3) * Gm)} = ${sh(K + (4 / 3) * Gm)}\\ \\mathrm{GPa}$, so $v_P = \\sqrt{\\dfrac{${sh((K + (4 / 3) * Gm) * 1e9)}}{${rho}}} = ${qv(v, "m/s")} = ${qv(v / 1000, "km/s")}$.`,
            `$K + \\tfrac43G = ${K} + ${sh((4 / 3) * Gm)} = ${sh(K + (4 / 3) * Gm)}\\ \\mathrm{GPa}$，所以 $v_P = \\sqrt{\\dfrac{${sh((K + (4 / 3) * Gm) * 1e9)}}{${rho}}} = ${qv(v, "m/s")} = ${qv(v / 1000, "km/s")}$。`,
          )
        : t(
            `$v_S = \\sqrt{\\dfrac{${sh(Gm * 1e9)}}{${rho}}} = ${qv(v, "m/s")} = ${qv(v / 1000, "km/s")}$.`,
            `$v_S = \\sqrt{\\dfrac{${sh(Gm * 1e9)}}{${rho}}} = ${qv(v, "m/s")} = ${qv(v / 1000, "km/s")}$。`,
          ),
      check: t(
        Gm === 0
          ? `With $G = 0$ this is the speed of sound in a fluid, $\\sqrt{K/\\rho}$; water carries no S waves. ✓`
          : `${P ? "The S-wave speed" : "The P-wave speed"} would be $${qv(P ? Math.sqrt((Gm * 1e9) / rho) / 1000 : Math.sqrt(((K + (4 / 3) * Gm) * 1e9) / rho) / 1000, "km/s")}$; P waves are faster, as they must be. ✓`,
        Gm === 0
          ? `$G = 0$ 时这就是流体中的声速 $\\sqrt{K/\\rho}$；水不能传播 S 波。✓`
          : `${P ? "S 波速度" : "P 波速度"}为 $${qv(P ? Math.sqrt((Gm * 1e9) / rho) / 1000 : Math.sqrt(((K + (4 / 3) * Gm) * 1e9) / rho) / 1000, "km/s")}$；P 波更快，理应如此。✓`,
      ),
    };
  },
);

const quakeCases: readonly { vp: number; vs: number; dt: number }[] = [
  { vp: 6, vs: 3.5, dt: 20 },
  { vp: 8, vs: 4.5, dt: 60 },
  { vp: 6.5, vs: 3.7, dt: 12 },
  { vp: 7, vs: 4, dt: 45 },
  { vp: 5.8, vs: 3.4, dt: 8 },
  { vp: 8, vs: 4.6, dt: 120 },
  { vp: 6, vs: 3.5, dt: 35 },
  { vp: 6.2, vs: 3.6, dt: 90 },
  { vp: 7.5, vs: 4.3, dt: 30 },
  { vp: 5.5, vs: 3.2, dt: 5 },
  { vp: 8.1, vs: 4.7, dt: 75 },
  { vp: 6.8, vs: 3.9, dt: 15 },
];

const quakeKP = quantityKP(
  "distance-to-an-earthquake",
  t("The distance to an earthquake", "到地震的距离"),
  t(
    `${elasticIntro.en}

The P and S waves of an earthquake leave together, but the P wave arrives first. Over a distance $d$ their arrival times differ by $\\Delta t = d/v_S - d/v_P$, so

$$d = \\frac{\\Delta t}{1/v_S - 1/v_P} = \\frac{v_Pv_S\\,\\Delta t}{v_P - v_S}.$$

With crustal speeds of about $6$ and $3.5\\ \\mathrm{km/s}$, each second of delay means about $8\\ \\mathrm{km}$. Three stations locate the epicentre.

> **Watch out.** The delay is set by the **difference** of the travel times, not by either speed alone.`,
    `${elasticIntro.zh}

地震的 P 波和 S 波同时出发，但 P 波先到。传播距离 $d$ 后，两者到达时间相差 $\\Delta t = d/v_S - d/v_P$，所以

$$d = \\frac{\\Delta t}{1/v_S - 1/v_P} = \\frac{v_Pv_S\\,\\Delta t}{v_P - v_S}$$

地壳中的速度约为 $6$ 和 $3.5\\ \\mathrm{km/s}$，延迟每一秒约相当于 $8\\ \\mathrm{km}$。三个台站就能定出震中。

> **注意。** 延迟由走时之**差**决定，而不是由任何一个速度单独决定。`,
  ),
  quakeCases,
  ({ vp, vs, dt }) => {
    const d = dt / (1 / vs - 1 / vp);
    return {
      prompt: t(
        `At a seismic station the S waves of an earthquake arrive $${dt}\\ \\mathrm{s}$ after the P waves. The P and S speeds are $${vp}\\ \\mathrm{km/s}$ and $${vs}\\ \\mathrm{km/s}$. How far away is the earthquake?`,
        `在某地震台，一次地震的 S 波比 P 波晚 $${dt}\\ \\mathrm{s}$ 到达。P 波与 S 波的速度分别为 $${vp}\\ \\mathrm{km/s}$ 与 $${vs}\\ \\mathrm{km/s}$。地震有多远？`,
      ),
      answer: d,
      unit: "km",
      mistakes: [
        miss(
          (vp - vs) * dt,
          "The waves travel the same distance; divide Δt by 1/vS − 1/vP.",
          "两种波走过同样的距离；要把 Δt 除以 1/vS − 1/vP。",
        ),
        miss(
          vp * dt,
          "That is how far the P wave goes in Δt, not the distance to the source.",
          "这是 P 波在 Δt 内走过的距离，不是到震源的距离。",
        ),
        miss(vs * dt, "Δt is a difference of travel times, not the S wave's travel time.", "Δt 是走时之差，不是 S 波的走时。"),
      ],
      reason: t(
        `$\\dfrac1{v_S} - \\dfrac1{v_P} = \\dfrac1{${vs}} - \\dfrac1{${vp}} = ${sh(1 / vs - 1 / vp, 4)}\\ \\mathrm{s/km}$, so $d = \\dfrac{${dt}}{${sh(1 / vs - 1 / vp, 4)}} = ${qv(d, "km")}$.`,
        `$\\dfrac1{v_S} - \\dfrac1{v_P} = \\dfrac1{${vs}} - \\dfrac1{${vp}} = ${sh(1 / vs - 1 / vp, 4)}\\ \\mathrm{s/km}$，所以 $d = \\dfrac{${dt}}{${sh(1 / vs - 1 / vp, 4)}} = ${qv(d, "km")}$。`,
      ),
      check: t(
        `The P wave takes $${qv(d / vp, "s")}$ and the S wave $${qv(d / vs, "s")}$; the difference is $${sh(d / vs - d / vp)}\\ \\mathrm{s}$. ✓`,
        `P 波用时 $${qv(d / vp, "s")}$，S 波用时 $${qv(d / vs, "s")}$；两者之差为 $${sh(d / vs - d / vp)}\\ \\mathrm{s}$。✓`,
      ),
    };
  },
);

/** elasticModuliAndSeismicWaves is the topic of the elastic moduli of isotropic solids and the P and S waves they carry. */
export const elasticModuliAndSeismicWaves: TopicDef = {
  id: "elastic-moduli-and-seismic-waves",
  title: t("Elastic Moduli and Seismic Waves", "弹性模量与地震波"),
  summary: t(
    "Find the shear and bulk moduli from Young's modulus and Poisson's ratio, the speeds of P and S waves in a solid, and the distance to an earthquake from the delay between them.",
    "由杨氏模量和泊松比求切变模量与体积模量，求固体中 P 波与 S 波的速度，并由两者的时间差求到地震的距离。",
  ),
  strand: "mechanics",
  prerequisites: ["the-stress-tensor"],
  encompasses: [],
  intro: t(
    `A few seconds before an earthquake's shaking, a sharper jolt arrives: the P wave, racing ahead of the slower S wave.

Both are waves of the solid Earth, and their speeds come from just two elastic constants. Measuring them told seismologists that the Earth's outer core is liquid, since no S wave crosses it.

In this lesson we study elastic moduli and seismic waves.`,
    `在地震的强烈摇晃之前几秒，先传来一阵较尖锐的震动：P 波跑在较慢的 S 波前面。

两者都是固体地球中的波，它们的速度只由两个弹性常量决定。地震学家测量它们，得知地球外核是液态的，因为没有 S 波能穿过它。

这节课研究弹性模量与地震波。`,
  ),
  knowledgePoints: [moduliKP, speedKP, quakeKP],
};
