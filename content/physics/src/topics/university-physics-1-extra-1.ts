import type { Figure, KnowledgePointDef, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import type { QuantityProblem } from "@ga/subject-physics";
import { qty, quantityProblem, show } from "@ga/subject-physics";
import { withCheck } from "./sound.ts";

const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });
const r2 = (x: number) => Math.round(x * 100) / 100;
const svg = (w: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" font-size="13" text-anchor="middle">${body}</svg>`;
const label = (x: number, y: number, s: string, anchor = "middle") =>
  `<text x="${r2(x)}" y="${r2(y)}" stroke="none" fill="currentColor" text-anchor="${anchor}">${s}</text>`;

/** arrow draws a straight arrow from one point to another with a filled head, in the class given. */
const arrow = (x1: number, y1: number, x2: number, y2: number, cls = "action") => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = (da: number) => `${r2(x2 - 9 * Math.cos(a + da))} ${r2(y2 - 9 * Math.sin(a + da))}`;
  return `<g${cls ? ` class="${cls}"` : ""}><path d="M${r2(x1)} ${r2(y1)} L${r2(x2)} ${r2(y2)}"/><path d="M${r2(x2)} ${r2(y2)} L${h(0.4)} L${h(-0.4)} Z" fill="currentColor"/></g>`;
};

/** ground draws a level surface with hatching below it from x1 to x2 at height y. */
const ground = (x1: number, x2: number, y: number) => {
  let hatch = "";
  for (let x = x1 + 6; x <= x2; x += 12) hatch += `M${r2(x)} ${r2(y)} l-6 7 `;
  return `<path d="M${r2(x1)} ${r2(y)} H${r2(x2)}"/><path d="${hatch}" stroke-width="1"/>`;
};

/** fq reads a floating-point result as an exact Q kept to six significant figures, for values of any size. */
const fq = (x: number): Q => {
  if (x === 0) return Q.zero;
  const e = Math.floor(Math.log10(Math.abs(x))) - 5;
  const m = Q.of(Math.round(x / 10 ** e));
  return e >= 0 ? m.mul(Q.of(10).pow(e)) : m.div(Q.of(10).pow(-e));
};

/** sh writes a floating-point value as LaTeX to four significant figures. */
const sh = (x: number) => show(fq(x));

const g = 9.8;
const R = 8.314;
const RHO_W = 1000;
const C_W = 4186;
const K0 = 273.15;
const deg = (a: number) => (a * Math.PI) / 180;

const takeG = t(" Take $g = 9.8\\ \\mathrm{m/s^2}$.", "取 $g = 9.8\\ \\mathrm{m/s^2}$。");
const takeR = t(" Take $R = 8.314\\ \\mathrm{J/(mol \\cdot K)}$.", "取 $R = 8.314\\ \\mathrm{J/(mol \\cdot K)}$。");

/** ask joins a prompt in both locales with an optional note of constants. */
const ask = (en: string, zh: string, note?: Text): Text => (note ? t(`${en}${note.en}`, `${zh}${note["zh-CN"]}`) : t(en, zh));

/** QuantityKP describes a knowledge point whose problems are numerical, one for each of its cases. */
interface QuantityKP<C> {
  readonly id: string;
  readonly title: Text;
  readonly explanation: Text;
  readonly cases: readonly C[];
  readonly make: (c: C) => QuantityProblem;
  readonly figure?: (c: C) => Figure;
}

/** quantityKP makes a knowledge point that asks the case the seed selects, with its figure when it has one. */
function quantityKP<C>(def: QuantityKP<C>): KnowledgePointDef {
  return {
    id: def.id,
    title: def.title,
    explanation: def.explanation,
    generate(rng) {
      const c = rng.cycle(def.cases);
      const problem = quantityProblem(def.make(c));
      return def.figure ? { ...problem, figure: def.figure(c) } : problem;
    },
  };
}

/** pvAxes draws the axes of a p–V diagram with its origin at (40, 170). */
const pvAxes = () => [arrow(40, 170, 290, 170, ""), arrow(40, 170, 40, 15, ""), label(286, 188, "V"), label(26, 22, "p")].join("");

/** pvCurve writes a path of p = c/Vᵏ between two volumes on axes scaled by sx and sy. */
const pvCurve = (V1: number, V2: number, pv: (V: number) => number, sx: number, sy: number) => {
  const pts: string[] = [];
  for (let i = 0; i <= 30; i++) {
    const V = V1 + ((V2 - V1) * i) / 30;
    pts.push(`${i === 0 ? "M" : "L"}${r2(40 + V * sx)} ${r2(170 - pv(V) * sy)}`);
  }
  return pts.join(" ");
};

// Work in quasi-static processes

/** areaFigure draws a curve p = p₁(V₁/V)ᵏ from V₁ to V₂ with the area under it shaded, to scale. */
const areaFigure = (V1: number, V2: number, k: number) => {
  const pv = (V: number) => (V1 / V) ** k;
  const sx = 220 / (V2 * 1.05);
  const sy = 130;
  const curve = pvCurve(V1, V2, pv, sx, sy);
  const body = [
    pvAxes(),
    `<path class="accent" d="${curve} L${r2(40 + V2 * sx)} 170 L${r2(40 + V1 * sx)} 170 Z" fill="currentColor" fill-opacity="0.18" stroke="none"/>`,
    `<path class="accent" d="${curve}"/>`,
    `<path d="M${r2(40 + V1 * sx)} ${r2(170 - sy)} V170 M${r2(40 + V2 * sx)} ${r2(170 - pv(V2) * sy)} V170" stroke-width="1" stroke-dasharray="3 3"/>`,
    label(40 + V1 * sx, 186, "V₁"),
    label(40 + V2 * sx, 186, "V₂"),
    label(40 + ((V1 + V2) / 2) * sx, 166 - 0.35 * pv((V1 + V2) / 2) * sy, "W"),
  ].join("");
  return fig(
    svg(300, 195, body),
    "A p–V diagram: the pressure falls along a curve as the volume grows from V₁ to V₂, and the area under the curve, W, is shaded.",
    "p–V 图：体积从 V₁ 增大到 V₂ 时压强沿曲线下降，曲线下方的面积 W 用阴影表示。",
  );
};

/** IsoCase is n mol of gas at T K expanding from V1 to V2 litres, or doing W joules of work. */
interface IsoCase {
  readonly n: number;
  readonly T: number;
  readonly V1: number;
  readonly V2: number;
  readonly W: number;
}

const isoCases: readonly IsoCase[] = [
  { n: 2, T: 300, V1: 10, V2: 30, W: 0 },
  { n: 1, T: 400, V1: 5, V2: 20, W: 0 },
  { n: 0.5, T: 350, V1: 4, V2: 10, W: 0 },
  { n: 3, T: 280, V1: 20, V2: 50, W: 0 },
  { n: 1.5, T: 500, V1: 8, V2: 12, W: 0 },
  { n: 0.8, T: 320, V1: 2, V2: 9, W: 0 },
  { n: 4, T: 260, V1: 30, V2: 45, W: 0 },
  { n: 2.5, T: 450, V1: 12, V2: 60, W: 0 },
  { n: 1.2, T: 600, V1: 3, V2: 7, W: 0 },
  { n: 0.25, T: 310, V1: 1, V2: 6, W: 0 },
  { n: 5, T: 350, V1: 40, V2: 70, W: 0 },
  { n: 0.6, T: 900, V1: 6, V2: 15, W: 0 },
];

const isoWork = quantityKP({
  id: "work-in-an-isothermal-expansion",
  title: t("Work done by a gas expanding at constant temperature", "气体等温膨胀所做的功"),
  explanation: t(
    `In a **quasi-static** process the gas passes through states of equilibrium, so its pressure is defined all the way, and the work it does is the area under its path on a p–V diagram:
$$W = \\int_{V_1}^{V_2} p\\,dV.$$
For an ideal gas kept at temperature $T$, $p = \\frac{nRT}{V}$, so
$$W = nRT\\int_{V_1}^{V_2}\\frac{dV}{V} = nRT\\ln\\frac{V_2}{V_1}.$$
Since its internal energy depends only on $T$, the gas takes in exactly this much heat while it expands.

> **Watch out.** The pressure falls as the gas expands, so $p_1(V_2 - V_1)$ overestimates the work: integrate. The logarithm is the natural one, and the volumes enter as a ratio, so litres need no conversion.`,
    `在**准静态**过程中，气体经历一系列平衡态，压强始终有定义，它所做的功就是 p–V 图上过程曲线下方的面积：
$$W = \\int_{V_1}^{V_2} p\\,dV$$
对保持温度 $T$ 不变的理想气体，$p = \\frac{nRT}{V}$，所以
$$W = nRT\\int_{V_1}^{V_2}\\frac{dV}{V} = nRT\\ln\\frac{V_2}{V_1}$$
由于内能只取决于 $T$，气体膨胀时吸收的热量正好等于这个功。

> **注意。** 气体膨胀时压强在下降，所以 $p_1(V_2 - V_1)$ 高估了功，要用积分。这里是自然对数；体积以比值出现，升不必换算。`,
  ),
  cases: isoCases,
  figure: (c) => areaFigure(c.V1, c.V2, 1),
  make(c) {
    const r = c.V2 / c.V1;
    const W = c.n * R * c.T * Math.log(r);
    return {
      prompt: ask(
        `$${c.n}\\ \\mathrm{mol}$ of an ideal gas expands slowly at a constant $${c.T}\\ \\mathrm{K}$ from $${c.V1}\\ \\mathrm{L}$ to $${c.V2}\\ \\mathrm{L}$. How much work does the gas do?`,
        `$${c.n}\\ \\mathrm{mol}$ 理想气体在 $${c.T}\\ \\mathrm{K}$ 的恒定温度下从 $${c.V1}\\ \\mathrm{L}$ 缓慢膨胀到 $${c.V2}\\ \\mathrm{L}$。气体做了多少功？`,
        takeR,
      ),
      answer: fq(W),
      unit: "J",
      mistakes: [
        {
          value: fq((c.n * R * c.T * (c.V2 - c.V1)) / c.V1),
          why: t(
            "The pressure falls as the gas expands; $p_1(V_2 - V_1)$ uses the starting pressure throughout.",
            "气体膨胀时压强在下降；$p_1(V_2 - V_1)$ 把初压强用到了整个过程。",
          ),
        },
        {
          value: fq(c.n * R * c.T * Math.log10(r)),
          why: t("The integral of $\\frac{dV}{V}$ is the natural logarithm.", "$\\frac{dV}{V}$ 的积分是自然对数。"),
        },
        {
          value: fq(-W),
          why: t("An expanding gas does positive work on its surroundings.", "膨胀的气体对外界做正功。"),
        },
      ],
      solution: withCheck(
        t(
          `At constant temperature $p = \\frac{nRT}{V}$, so $W = \\int p\\,dV = nRT\\ln\\frac{V_2}{V_1}$.\n\n$W = ${c.n} \\times 8.314 \\times ${c.T} \\times \\ln\\frac{${c.V2}}{${c.V1}} = ${sh(c.n * R * c.T)} \\times ${sh(Math.log(r))} \\approx ${qty(fq(W), "J")}$.`,
          `等温时 $p = \\frac{nRT}{V}$，所以 $W = \\int p\\,dV = nRT\\ln\\frac{V_2}{V_1}$。\n\n$W = ${c.n} \\times 8.314 \\times ${c.T} \\times \\ln\\frac{${c.V2}}{${c.V1}} = ${sh(c.n * R * c.T)} \\times ${sh(Math.log(r))} \\approx ${qty(fq(W), "J")}$。`,
        ),
        t(
          `The work lies between what the final and starting pressures would give over the same change of volume, $p_2\\Delta V \\approx ${sh((c.n * R * c.T * (c.V2 - c.V1)) / c.V2)}\\ \\mathrm{J}$ and $p_1\\Delta V \\approx ${sh((c.n * R * c.T * (c.V2 - c.V1)) / c.V1)}\\ \\mathrm{J}$. ✓`,
          `功介于用末压强和初压强乘以同样体积变化所得的值之间：$p_2\\Delta V \\approx ${sh((c.n * R * c.T * (c.V2 - c.V1)) / c.V2)}\\ \\mathrm{J}$ 与 $p_1\\Delta V \\approx ${sh((c.n * R * c.T * (c.V2 - c.V1)) / c.V1)}\\ \\mathrm{J}$。✓`,
        ),
      ),
    };
  },
});

const volumeCases: readonly IsoCase[] = [
  { n: 2, T: 300, V1: 10, V2: 0, W: 3000 },
  { n: 1, T: 400, V1: 5, V2: 0, W: 2500 },
  { n: 0.5, T: 350, V1: 4, V2: 0, W: 1200 },
  { n: 3, T: 280, V1: 20, V2: 0, W: 5000 },
  { n: 1.5, T: 500, V1: 8, V2: 0, W: 2000 },
  { n: 0.8, T: 320, V1: 2, V2: 0, W: 3500 },
  { n: 4, T: 260, V1: 30, V2: 0, W: 4000 },
  { n: 2.5, T: 450, V1: 12, V2: 0, W: 9000 },
  { n: 1.2, T: 600, V1: 3, V2: 0, W: 4500 },
  { n: 0.25, T: 310, V1: 1, V2: 0, W: 800 },
  { n: 5, T: 350, V1: 40, V2: 0, W: 6000 },
  { n: 0.6, T: 900, V1: 6, V2: 0, W: 2800 },
];

const isoVolume = quantityKP({
  id: "volume-after-isothermal-work",
  title: t("The volume reached after a given isothermal work", "等温做功后达到的体积"),
  explanation: t(
    `Run the isothermal work backwards. From $W = nRT\\ln\\frac{V_2}{V_1}$,
$$\\ln\\frac{V_2}{V_1} = \\frac{W}{nRT}, \\qquad V_2 = V_1\\,e^{W/nRT}.$$
Each further joule of work needs a larger increase in volume than the last, because the pressure keeps falling: the volume grows exponentially with the work done.

> **Watch out.** Undo the natural logarithm with $e^{x}$, not $10^{x}$; and the work does not grow in step with the volume, so $V_1\\left(1 + \\frac{W}{nRT}\\right)$ is too small.`,
    `把等温功反过来用。由 $W = nRT\\ln\\frac{V_2}{V_1}$ 得
$$\\ln\\frac{V_2}{V_1} = \\frac{W}{nRT}, \\qquad V_2 = V_1\\,e^{W/nRT}$$
由于压强不断下降，每多做一焦耳的功，所需体积的增加都比前一焦耳更大：体积随所做的功按指数增长。

> **注意。** 消去自然对数要用 $e^{x}$，不是 $10^{x}$；功与体积并不成正比，所以 $V_1\\left(1 + \\frac{W}{nRT}\\right)$ 偏小。`,
  ),
  cases: volumeCases,
  make(c) {
    const x = c.W / (c.n * R * c.T);
    const V2 = c.V1 * Math.exp(x);
    return {
      prompt: ask(
        `$${c.n}\\ \\mathrm{mol}$ of an ideal gas at $${c.V1}\\ \\mathrm{L}$ expands slowly at a constant $${c.T}\\ \\mathrm{K}$, doing $${c.W}\\ \\mathrm{J}$ of work. What is its final volume, in litres?`,
        `$${c.n}\\ \\mathrm{mol}$ 理想气体的体积为 $${c.V1}\\ \\mathrm{L}$，在 $${c.T}\\ \\mathrm{K}$ 的恒定温度下缓慢膨胀，做功 $${c.W}\\ \\mathrm{J}$。它的末体积是多少升？`,
        takeR,
      ),
      answer: fq(V2),
      unit: "L",
      mistakes: [
        {
          value: fq(c.V1 * (1 + x)),
          why: t(
            "The work is a logarithm of the volume ratio, so the volume grows exponentially: $V_1 e^{W/nRT}$.",
            "功是体积比的对数，所以体积按指数增长：$V_1 e^{W/nRT}$。",
          ),
        },
        {
          value: fq(c.V1 * 10 ** x),
          why: t("The logarithm is natural: undo it with $e^x$.", "这是自然对数，要用 $e^x$ 消去。"),
        },
        {
          value: fq(c.V1 * Math.exp(-x)),
          why: t("A gas doing work expands: its volume grows.", "对外做功的气体在膨胀，体积增大。"),
        },
      ],
      solution: withCheck(
        t(
          `$\\frac{W}{nRT} = \\frac{${c.W}}{${c.n} \\times 8.314 \\times ${c.T}} = \\frac{${c.W}}{${sh(c.n * R * c.T)}} \\approx ${sh(x)}$, and this is $\\ln\\frac{V_2}{V_1}$.\n\n$V_2 = ${c.V1}\\,e^{${sh(x)}} \\approx ${c.V1} \\times ${sh(Math.exp(x))} \\approx ${qty(fq(V2), "L")}$.`,
          `$\\frac{W}{nRT} = \\frac{${c.W}}{${c.n} \\times 8.314 \\times ${c.T}} = \\frac{${c.W}}{${sh(c.n * R * c.T)}} \\approx ${sh(x)}$，它等于 $\\ln\\frac{V_2}{V_1}$。\n\n$V_2 = ${c.V1}\\,e^{${sh(x)}} \\approx ${c.V1} \\times ${sh(Math.exp(x))} \\approx ${qty(fq(V2), "L")}$。`,
        ),
        t(
          `Forward again: $nRT\\ln\\frac{${sh(V2)}}{${c.V1}} = ${sh(c.n * R * c.T)} \\times ${sh(Math.log(V2 / c.V1))} \\approx ${sh(c.W)}\\ \\mathrm{J}$. ✓`,
          `正向验算：$nRT\\ln\\frac{${sh(V2)}}{${c.V1}} = ${sh(c.n * R * c.T)} \\times ${sh(Math.log(V2 / c.V1))} \\approx ${sh(c.W)}\\ \\mathrm{J}$。✓`,
        ),
      ),
    };
  },
});

/** PolyCase is a gas at p1 kPa and V1 litres expanding to V2 litres along pVᵏ = constant. */
interface PolyCase {
  readonly p1: number;
  readonly V1: number;
  readonly V2: number;
  readonly k: number;
}

const polyCases: readonly PolyCase[] = [
  { p1: 400, V1: 2, V2: 6, k: 1.3 },
  { p1: 300, V1: 5, V2: 10, k: 1.2 },
  { p1: 800, V1: 1, V2: 4, k: 1.5 },
  { p1: 250, V1: 4, V2: 9, k: 1.4 },
  { p1: 600, V1: 3, V2: 5, k: 1.25 },
  { p1: 1000, V1: 0.5, V2: 2, k: 1.35 },
  { p1: 200, V1: 10, V2: 25, k: 1.1 },
  { p1: 500, V1: 2.5, V2: 7.5, k: 1.6 },
  { p1: 150, V1: 8, V2: 12, k: 1.3 },
  { p1: 700, V1: 1.5, V2: 6, k: 1.2 },
  { p1: 350, V1: 6, V2: 15, k: 1.45 },
  { p1: 900, V1: 0.8, V2: 2.4, k: 1.15 },
];

const polyWork = quantityKP({
  id: "work-in-a-polytropic-process",
  title: t("Work along a path pVᵏ = constant", "沿 pVᵏ = 常量的过程所做的功"),
  explanation: t(
    `Many real expansions and compressions follow $pV^{k} = \\text{constant}$ for some exponent $k$, a **polytropic** process: $k = 1$ is isothermal, $k = \\gamma$ is adiabatic. With $p = p_1V_1^{k}V^{-k}$,
$$W = \\int_{V_1}^{V_2} p_1V_1^{k}V^{-k}\\,dV = \\frac{p_1V_1 - p_2V_2}{k - 1}, \\qquad p_2 = p_1\\left(\\frac{V_1}{V_2}\\right)^{k}.$$
The larger $k$, the faster the pressure falls, and the less work the same expansion gives.

> **Watch out.** For $k \\ne 1$ the integral is a power, not a logarithm: $p_1V_1\\ln\\frac{V_2}{V_1}$ is the isothermal answer. Work in pascals and cubic metres, so that $\\mathrm{kPa \\cdot L} = \\mathrm{J}$.`,
    `许多实际的膨胀和压缩满足 $pV^{k} = \\text{常量}$（$k$ 为某个指数），这叫**多方过程**：$k = 1$ 是等温过程，$k = \\gamma$ 是绝热过程。由 $p = p_1V_1^{k}V^{-k}$ 得
$$W = \\int_{V_1}^{V_2} p_1V_1^{k}V^{-k}\\,dV = \\frac{p_1V_1 - p_2V_2}{k - 1}, \\qquad p_2 = p_1\\left(\\frac{V_1}{V_2}\\right)^{k}$$
$k$ 越大，压强下降越快，同样的膨胀做的功越少。

> **注意。** $k \\ne 1$ 时积分得到幂函数而不是对数：$p_1V_1\\ln\\frac{V_2}{V_1}$ 是等温过程的结果。用帕和立方米计算，$\\mathrm{kPa \\cdot L} = \\mathrm{J}$。`,
  ),
  cases: polyCases,
  figure: (c) => areaFigure(c.V1, c.V2, c.k),
  make(c) {
    const p2 = c.p1 * (c.V1 / c.V2) ** c.k;
    const W = (c.p1 * c.V1 - p2 * c.V2) / (c.k - 1);
    return {
      prompt: ask(
        `A gas at $${c.p1}\\ \\mathrm{kPa}$ and $${c.V1}\\ \\mathrm{L}$ expands slowly to $${c.V2}\\ \\mathrm{L}$ in such a way that $pV^{${c.k}}$ stays constant. How much work does it do?`,
        `压强为 $${c.p1}\\ \\mathrm{kPa}$、体积为 $${c.V1}\\ \\mathrm{L}$ 的气体缓慢膨胀到 $${c.V2}\\ \\mathrm{L}$，过程中 $pV^{${c.k}}$ 保持不变。气体做了多少功？`,
      ),
      answer: fq(W),
      unit: "J",
      mistakes: [
        {
          value: fq(c.p1 * c.V1 * Math.log(c.V2 / c.V1)),
          why: t(
            "That is the isothermal work; here the pressure falls faster, as $V^{-k}$.",
            "这是等温过程的功；这里压强下降得更快，按 $V^{-k}$ 变化。",
          ),
        },
        {
          value: fq(c.p1 * (c.V2 - c.V1)),
          why: t("The pressure does not stay at $p_1$; integrate $p\\,dV$.", "压强并不保持为 $p_1$，要对 $p\\,dV$ 积分。"),
        },
        {
          value: fq(p2 * c.V2 - c.p1 * c.V1),
          why: t(
            "The integral gives $\\frac{p_1V_1 - p_2V_2}{k - 1}$: keep the order and divide by $k - 1$.",
            "积分得到 $\\frac{p_1V_1 - p_2V_2}{k - 1}$：注意顺序，并除以 $k - 1$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `The final pressure is $p_2 = ${c.p1}\\left(\\frac{${c.V1}}{${c.V2}}\\right)^{${c.k}} \\approx ${sh(p2)}\\ \\mathrm{kPa}$.\n\n$W = \\frac{p_1V_1 - p_2V_2}{k - 1} = \\frac{${c.p1} \\times ${c.V1} - ${sh(p2)} \\times ${c.V2}}{${sh(c.k - 1)}}\\ \\mathrm{kPa \\cdot L} \\approx ${qty(fq(W), "J")}$, since $1\\ \\mathrm{kPa \\cdot L} = 1\\ \\mathrm{J}$.`,
          `末压强为 $p_2 = ${c.p1}\\left(\\frac{${c.V1}}{${c.V2}}\\right)^{${c.k}} \\approx ${sh(p2)}\\ \\mathrm{kPa}$。\n\n$W = \\frac{p_1V_1 - p_2V_2}{k - 1} = \\frac{${c.p1} \\times ${c.V1} - ${sh(p2)} \\times ${c.V2}}{${sh(c.k - 1)}}\\ \\mathrm{kPa \\cdot L} \\approx ${qty(fq(W), "J")}$，因为 $1\\ \\mathrm{kPa \\cdot L} = 1\\ \\mathrm{J}$。`,
        ),
        t(
          `The answer must be less than the isothermal work over the same volumes, $p_1V_1\\ln\\frac{V_2}{V_1} \\approx ${sh(c.p1 * c.V1 * Math.log(c.V2 / c.V1))}\\ \\mathrm{J}$, and more than $p_2\\Delta V \\approx ${sh(p2 * (c.V2 - c.V1))}\\ \\mathrm{J}$; it is. ✓`,
          `结果应小于同样体积变化下的等温功 $p_1V_1\\ln\\frac{V_2}{V_1} \\approx ${sh(c.p1 * c.V1 * Math.log(c.V2 / c.V1))}\\ \\mathrm{J}$，而大于 $p_2\\Delta V \\approx ${sh(p2 * (c.V2 - c.V1))}\\ \\mathrm{J}$，确实如此。✓`,
        ),
      ),
    };
  },
});

/** workInQuasiStaticProcesses is the topic of the work done by a gas found by integrating p dV along its path. */
export const workInQuasiStaticProcesses: TopicDef = {
  id: "work-in-quasi-static-processes",
  title: t("Work in Quasi-Static Processes", "准静态过程中的功"),
  summary: t(
    "Integrate p dV along a gas's path: the work of an isothermal expansion, the volume reached for a given work, and the work along pVᵏ = constant.",
    "沿气体的变化过程对 p dV 积分：等温膨胀的功、做一定功后达到的体积，以及沿 pVᵏ = 常量过程的功。",
  ),
  strand: "thermal",
  prerequisites: ["thermodynamic-processes"],
  encompasses: [],
  intro: t(
    `When a gas pushes a piston, the force changes as the gas expands, so its work is an integral, the area under its path on a p–V diagram. For straight-line paths the area is a rectangle or a trapezium; for the curves real gases follow, calculus finds it. Here we integrate along an isotherm and along the polytropic curves $pV^{k} = \\text{constant}$ that describe engines and compressors.`,
    `气体推动活塞时，力随气体膨胀而变化，所以它的功是一个积分，即 p–V 图上过程曲线下方的面积。直线过程的面积是矩形或梯形；实际气体沿曲线变化，就要用微积分求面积。本课沿等温线以及描述发动机和压缩机的多方曲线 $pV^{k} = \\text{常量}$ 积分。`,
  ),
  knowledgePoints: [isoWork, isoVolume, polyWork],
};

// A cycle with an isothermal stage

/** cycleFigure draws the cycle A → B at constant pressure, B → C at constant volume, C → A along an isotherm, to scale. */
const cycleFigure = (r: number) => {
  const sx = 200 / r;
  const sy = 120;
  const [xa, xb] = [60 + sx, 260];
  const ya = 170 - sy;
  const yc = 170 - sy / r;
  const iso: string[] = [];
  for (let i = 1; i <= 30; i++) {
    const V = r - ((r - 1) * i) / 30;
    iso.push(`L${r2(60 + V * sx)} ${r2(170 - sy / V)}`);
  }
  const body = [
    pvAxes(),
    `<path class="accent" d="M${r2(xa)} ${r2(ya)} H${r2(xb)} V${r2(yc)} ${iso.join(" ")}" fill="currentColor" fill-opacity="0.12"/>`,
    arrow((xa + xb) / 2 - 10, ya, (xa + xb) / 2 + 6, ya, "accent"),
    arrow(xb, (ya + yc) / 2 - 8, xb, (ya + yc) / 2 + 8, "accent"),
    label(xa - 4, ya - 8, "A"),
    label(xb + 4, ya - 8, "B"),
    label(xb + 8, yc + 4, "C", "start"),
    `<path d="M${r2(xa)} ${r2(ya)} V170 M${r2(xb)} ${r2(yc)} V170" stroke-width="1" stroke-dasharray="3 3"/>`,
    label(xa, 186, "V₁"),
    label(xb, 186, "V₂"),
  ].join("");
  return fig(
    svg(300, 195, body),
    "A cycle on a p–V diagram: from A the gas expands at constant pressure to B, cools at constant volume to C, and is compressed along an isotherm back to A.",
    "p–V 图上的循环：气体从 A 等压膨胀到 B，再等容降温到 C，然后沿等温线压缩回到 A。",
  );
};

/** CycleCase is a monatomic ideal gas starting at p kPa and V1 litres, its volume reaching r times as much. */
interface CycleCase {
  readonly p: number;
  readonly V1: number;
  readonly r: number;
}

const cycleCases: readonly CycleCase[] = [
  { p: 200, V1: 10, r: 3 },
  { p: 100, V1: 20, r: 2 },
  { p: 400, V1: 5, r: 4 },
  { p: 150, V1: 8, r: 2.5 },
  { p: 300, V1: 12, r: 1.5 },
  { p: 250, V1: 6, r: 3.5 },
  { p: 500, V1: 2, r: 5 },
  { p: 120, V1: 25, r: 2.2 },
  { p: 800, V1: 1.5, r: 3 },
  { p: 350, V1: 4, r: 1.8 },
  { p: 600, V1: 3, r: 2.8 },
  { p: 220, V1: 15, r: 4.5 },
];

/** cycleText describes the cycle in both locales for a case. */
const cycleText = (c: CycleCase) =>
  t(
    `A monatomic ideal gas at $${c.p}\\ \\mathrm{kPa}$ and $${c.V1}\\ \\mathrm{L}$ (state A) is taken slowly round a cycle: it expands at constant pressure to $${r2(c.V1 * c.r)}\\ \\mathrm{L}$ (state B), cools at constant volume until it is back at its starting temperature (state C), and is compressed at that temperature back to A.`,
    `$${c.p}\\ \\mathrm{kPa}$、$${c.V1}\\ \\mathrm{L}$ 的单原子理想气体（状态 A）缓慢地经历一个循环：等压膨胀到 $${r2(c.V1 * c.r)}\\ \\mathrm{L}$（状态 B），等容降温直到回到初始温度（状态 C），再在该温度下压缩回到 A。`,
  );

/** chordArea is the area the cycle would enclose if C → A were a straight line. */
const chordArea = (c: CycleCase) => 0.5 * c.p * c.V1 * (c.r - 1) * (1 - 1 / c.r);

const cycleWork = quantityKP({
  id: "net-work-of-a-cycle-with-an-isothermal-leg",
  title: t("Net work of a cycle with an isothermal leg", "含等温过程的循环的净功"),
  explanation: t(
    `A cycle's net work is the area it encloses on the p–V diagram: the work done by the gas on the stages where it expands, less the work done on it where it is compressed. For the cycle A → B at constant pressure $p_1$ from $V_1$ to $V_2 = rV_1$, B → C at constant volume, and C → A along the isotherm through A:

- A → B: $W = p_1(V_2 - V_1) = p_1V_1(r - 1)$;
- B → C: no change of volume, no work;
- C → A: the gas is compressed isothermally, $W = -nRT_A\\ln r = -p_1V_1\\ln r$.

So $W_{\\text{net}} = p_1V_1\\left[(r - 1) - \\ln r\\right]$.

> **Watch out.** The isothermal leg is curved: its work is $p_1V_1\\ln r$, not the area under a straight line. And it is a compression, so its work is subtracted.`,
    `循环的净功等于它在 p–V 图上围成的面积：气体膨胀阶段对外做的功，减去压缩阶段外界对它做的功。对于循环：A → B 在压强 $p_1$ 下从 $V_1$ 等压膨胀到 $V_2 = rV_1$，B → C 等容，C → A 沿通过 A 的等温线：

- A → B：$W = p_1(V_2 - V_1) = p_1V_1(r - 1)$；
- B → C：体积不变，不做功；
- C → A：气体被等温压缩，$W = -nRT_A\\ln r = -p_1V_1\\ln r$。

所以 $W_{\\text{净}} = p_1V_1\\left[(r - 1) - \\ln r\\right]$。

> **注意。** 等温过程是曲线：它的功是 $p_1V_1\\ln r$，而不是直线下的面积。而且它是压缩过程，功要减去。`,
  ),
  cases: cycleCases,
  figure: (c) => cycleFigure(c.r),
  make(c) {
    const pv = c.p * c.V1;
    const W = pv * (c.r - 1 - Math.log(c.r));
    return {
      prompt: ask(
        `${cycleText(c).en} What is the net work done by the gas in one cycle?`,
        `${cycleText(c)["zh-CN"]}一个循环中气体对外做的净功是多少？`,
      ),
      answer: fq(W),
      unit: "J",
      mistakes: [
        {
          value: fq(pv * (c.r - 1)),
          why: t("The isothermal compression takes work back: subtract $p_1V_1\\ln r$.", "等温压缩要消耗功：减去 $p_1V_1\\ln r$。"),
        },
        {
          value: fq(chordArea(c)),
          why: t("That treats C → A as a straight line; the isotherm sags below it.", "这是把 C → A 当作直线；等温线在直线下方。"),
        },
        {
          value: fq(pv * (c.r - 1 + Math.log(c.r))),
          why: t("On C → A the gas is compressed: its work is negative.", "C → A 过程中气体被压缩，它做的功为负。"),
        },
      ],
      solution: withCheck(
        t(
          `With $p_1V_1 = ${c.p} \\times ${c.V1} = ${sh(pv)}\\ \\mathrm{J}$ and $r = ${c.r}$: A → B gives $p_1V_1(r - 1) = ${sh(pv * (c.r - 1))}\\ \\mathrm{J}$, B → C gives nothing, and C → A takes back $p_1V_1\\ln r = ${sh(pv * Math.log(c.r))}\\ \\mathrm{J}$.\n\n$W_{\\text{net}} = ${sh(pv * (c.r - 1))} - ${sh(pv * Math.log(c.r))} \\approx ${qty(fq(W), "J")}$.`,
          `$p_1V_1 = ${c.p} \\times ${c.V1} = ${sh(pv)}\\ \\mathrm{J}$，$r = ${c.r}$：A → B 做功 $p_1V_1(r - 1) = ${sh(pv * (c.r - 1))}\\ \\mathrm{J}$，B → C 不做功，C → A 外界做功 $p_1V_1\\ln r = ${sh(pv * Math.log(c.r))}\\ \\mathrm{J}$。\n\n$W_{\\text{净}} = ${sh(pv * (c.r - 1))} - ${sh(pv * Math.log(c.r))} \\approx ${qty(fq(W), "J")}$。`,
        ),
        t(
          `The isotherm sags below the straight chord from C to A, so the cycle encloses more than the triangle the chord would cut off, $\\frac12(V_2 - V_1)(p_1 - p_C) \\approx ${sh(chordArea(c))}\\ \\mathrm{J}$; and less than the rectangle $p_1(V_2 - V_1)$. It does. ✓`,
          `等温线在 C 到 A 的直线弦下方，所以循环围成的面积大于弦所围的三角形 $\\frac12(V_2 - V_1)(p_1 - p_C) \\approx ${sh(chordArea(c))}\\ \\mathrm{J}$，又小于矩形 $p_1(V_2 - V_1)$，结果正是如此。✓`,
        ),
      ),
    };
  },
});

const cycleHeat = quantityKP({
  id: "heat-taken-in-on-a-cycle-with-an-isothermal-leg",
  title: t("Heat taken in round a cycle with an isothermal leg", "含等温过程的循环中吸收的热量"),
  explanation: t(
    `To find the efficiency of a cycle we need the heat the gas **takes in**, stage by stage, from the first law $Q = \\Delta U + W$. For a monatomic ideal gas $U = \\tfrac32 nRT = \\tfrac32 pV$.

- A → B at constant pressure: the gas warms and expands, $Q = \\tfrac52 p_1(V_2 - V_1)$, taken in.
- B → C at constant volume: it cools, $Q = \\tfrac32 V_2(p_C - p_1) < 0$, given out.
- C → A isothermal compression: $\\Delta U = 0$ and the work is done on it, so $Q = -p_1V_1\\ln r$, given out.

Only A → B takes heat in: $Q_{\\text{in}} = \\tfrac52 p_1V_1(r - 1)$.

> **Watch out.** At constant pressure the heat is $\\tfrac52 p\\Delta V$, not $\\tfrac32 p\\Delta V$: the gas also does work as it expands. And add only the stages where $Q > 0$; the net heat of the cycle equals its net work, which is not the heat taken in.`,
    `要求循环的效率，需要逐段用热力学第一定律 $Q = \\Delta U + W$ 求出气体**吸收**的热量。对单原子理想气体 $U = \\tfrac32 nRT = \\tfrac32 pV$。

- A → B 等压：气体升温膨胀，$Q = \\tfrac52 p_1(V_2 - V_1)$，吸热。
- B → C 等容：气体降温，$Q = \\tfrac32 V_2(p_C - p_1) < 0$，放热。
- C → A 等温压缩：$\\Delta U = 0$，外界对气体做功，所以 $Q = -p_1V_1\\ln r$，放热。

只有 A → B 吸热：$Q_{\\text{吸}} = \\tfrac52 p_1V_1(r - 1)$。

> **注意。** 等压过程的热量是 $\\tfrac52 p\\Delta V$，不是 $\\tfrac32 p\\Delta V$：气体膨胀时还要对外做功。而且只把 $Q > 0$ 的阶段相加；整个循环的净热量等于净功，不是吸收的热量。`,
  ),
  cases: cycleCases,
  figure: (c) => cycleFigure(c.r),
  make(c) {
    const pv = c.p * c.V1;
    const Q = 2.5 * pv * (c.r - 1);
    return {
      prompt: ask(
        `${cycleText(c).en} How much heat does the gas take in during one cycle?`,
        `${cycleText(c)["zh-CN"]}一个循环中气体吸收了多少热量？`,
      ),
      answer: fq(Q),
      unit: "J",
      mistakes: [
        {
          value: fq(1.5 * pv * (c.r - 1)),
          why: t(
            "At constant pressure the gas also does work: $Q = \\tfrac52 p\\Delta V$.",
            "等压时气体还对外做功：$Q = \\tfrac52 p\\Delta V$。",
          ),
        },
        {
          value: fq(pv * (c.r - 1 - Math.log(c.r))),
          why: t("That is the net heat, equal to the net work; the heat taken in is larger.", "这是净热量，等于净功；吸收的热量更多。"),
        },
        {
          value: fq(Q + pv * Math.log(c.r)),
          why: t(
            "On C → A the gas is compressed at constant temperature, so it gives heat out.",
            "C → A 过程中气体被等温压缩，所以它放热。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `Only A → B takes heat in; B → C and C → A give heat out. At constant pressure $Q = \\Delta U + p\\Delta V = \\tfrac32 p\\Delta V + p\\Delta V = \\tfrac52 p\\Delta V$.\n\n$Q_{\\text{in}} = \\tfrac52 \\times ${c.p} \\times (${r2(c.V1 * c.r)} - ${c.V1})\\ \\mathrm{kPa \\cdot L} \\approx ${qty(fq(Q), "J")}$.`,
          `只有 A → B 吸热；B → C 与 C → A 放热。等压时 $Q = \\Delta U + p\\Delta V = \\tfrac32 p\\Delta V + p\\Delta V = \\tfrac52 p\\Delta V$。\n\n$Q_{\\text{吸}} = \\tfrac52 \\times ${c.p} \\times (${r2(c.V1 * c.r)} - ${c.V1})\\ \\mathrm{kPa \\cdot L} \\approx ${qty(fq(Q), "J")}$。`,
        ),
        t(
          `The heat given out is $\\tfrac32 p_1V_1(r - 1) + p_1V_1\\ln r \\approx ${sh(1.5 * pv * (c.r - 1) + pv * Math.log(c.r))}\\ \\mathrm{J}$, and in less out leaves $${sh(pv * (c.r - 1 - Math.log(c.r)))}\\ \\mathrm{J}$, the net work. ✓`,
          `放出的热量为 $\\tfrac32 p_1V_1(r - 1) + p_1V_1\\ln r \\approx ${sh(1.5 * pv * (c.r - 1) + pv * Math.log(c.r))}\\ \\mathrm{J}$，吸热减放热得 $${sh(pv * (c.r - 1 - Math.log(c.r)))}\\ \\mathrm{J}$，正是净功。✓`,
        ),
      ),
    };
  },
});

const cycleEfficiency = quantityKP({
  id: "efficiency-of-a-cycle-with-an-isothermal-leg",
  title: t("Efficiency of a cycle against the Carnot limit", "循环的效率与卡诺极限比较"),
  explanation: t(
    `The efficiency of an engine is the net work for each joule of heat taken in, $e = \\frac{W_{\\text{net}}}{Q_{\\text{in}}}$. For the cycle with an isothermal leg,
$$e = \\frac{(r - 1) - \\ln r}{\\tfrac52(r - 1)}.$$
The gas's temperature ranges from $T_A$ up to $T_B = rT_A$, so no engine working between those two temperatures could beat the Carnot efficiency $1 - \\frac{T_A}{T_B} = 1 - \\frac1r$. This cycle falls well short, because it takes in heat while its temperature is still well below $T_B$.

> **Watch out.** Divide by the heat taken in, not by the heat given out or by the net heat. As a percentage the efficiency is $100e$; enter it in percent.`,
    `热机的效率是每吸收一焦耳热所做的净功，$e = \\frac{W_{\\text{净}}}{Q_{\\text{吸}}}$。对于含等温过程的这个循环，
$$e = \\frac{(r - 1) - \\ln r}{\\tfrac52(r - 1)}$$
气体温度在 $T_A$ 到 $T_B = rT_A$ 之间，所以在这两个温度之间工作的任何热机都不能超过卡诺效率 $1 - \\frac{T_A}{T_B} = 1 - \\frac1r$。这个循环远达不到这个极限，因为它在温度还远低于 $T_B$ 时就在吸热。

> **注意。** 要除以吸收的热量，而不是放出的热量或净热量。效率用百分数表示为 $100e$，请以百分数作答。`,
  ),
  cases: cycleCases,
  figure: (c) => cycleFigure(c.r),
  make(c) {
    const W = c.r - 1 - Math.log(c.r);
    const e = (100 * W) / (2.5 * (c.r - 1));
    const out = 1.5 * (c.r - 1) + Math.log(c.r);
    return {
      prompt: ask(
        `${cycleText(c).en} What is the efficiency of this cycle as an engine, in percent?`,
        `${cycleText(c)["zh-CN"]}把这个循环当作热机，它的效率是百分之多少？`,
      ),
      answer: fq(e),
      unit: "%",
      mistakes: [
        {
          value: fq(100 * (1 - 1 / c.r)),
          why: t(
            "That is the Carnot limit between $T_A$ and $T_B$; a real cycle falls short of it.",
            "这是 $T_A$ 与 $T_B$ 之间的卡诺极限；实际循环达不到它。",
          ),
        },
        {
          value: fq((100 * W) / out),
          why: t("Divide by the heat taken in, not the heat given out.", "要除以吸收的热量，不是放出的热量。"),
        },
        {
          value: fq((100 * W) / (1.5 * (c.r - 1))),
          why: t("The heat taken in at constant pressure is $\\tfrac52 p\\Delta V$.", "等压过程吸收的热量是 $\\tfrac52 p\\Delta V$。"),
        },
      ],
      solution: withCheck(
        t(
          `In units of $p_1V_1$: the net work is $(r - 1) - \\ln r = ${sh(c.r - 1)} - ${sh(Math.log(c.r))} = ${sh(W)}$, and the heat taken in, all on A → B, is $\\tfrac52(r - 1) = ${sh(2.5 * (c.r - 1))}$.\n\n$e = \\frac{${sh(W)}}{${sh(2.5 * (c.r - 1))}} \\approx ${sh(e / 100)}$, that is $${qty(fq(e), "%")}$.`,
          `以 $p_1V_1$ 为单位：净功为 $(r - 1) - \\ln r = ${sh(c.r - 1)} - ${sh(Math.log(c.r))} = ${sh(W)}$，吸收的热量全在 A → B，为 $\\tfrac52(r - 1) = ${sh(2.5 * (c.r - 1))}$。\n\n$e = \\frac{${sh(W)}}{${sh(2.5 * (c.r - 1))}} \\approx ${sh(e / 100)}$，即 $${qty(fq(e), "%")}$。`,
        ),
        t(
          `The Carnot efficiency between $T_A$ and $T_B = ${c.r}T_A$ is $1 - \\frac{1}{${c.r}} \\approx ${sh(100 * (1 - 1 / c.r))}\\%$, and the cycle stays below it. ✓`,
          `$T_A$ 与 $T_B = ${c.r}T_A$ 之间的卡诺效率为 $1 - \\frac{1}{${c.r}} \\approx ${sh(100 * (1 - 1 / c.r))}\\%$，这个循环低于它。✓`,
        ),
      ),
    };
  },
});

/** cyclesWithAnIsothermalStage is the topic of the work, the heat and the efficiency of a cycle with a curved isothermal stage. */
export const cyclesWithAnIsothermalStage: TopicDef = {
  id: "cycles-with-an-isothermal-stage",
  title: t("Cycles with an Isothermal Stage", "含等温过程的循环"),
  summary: t(
    "Take a gas round a cycle with a curved isothermal stage: its net work, the heat it takes in, and its efficiency against the Carnot limit.",
    "让气体经历含一段等温曲线的循环：求净功、吸收的热量，以及与卡诺极限相比的效率。",
  ),
  strand: "thermal",
  prerequisites: ["work-in-quasi-static-processes", "carnot-cycles-and-refrigerators"],
  encompasses: [],
  intro: t(
    "A cycle made only of straight lines on a p–V diagram can be worked with rectangles and triangles. Once a stage follows an isotherm, its work and heat need the logarithm from integrating p dV. Here we take one such cycle apart, stage by stage, and see how far it falls below the Carnot limit for the same temperatures.",
    "只由 p–V 图上的直线组成的循环，可以用矩形和三角形来计算。一旦某段沿等温线变化，它的功和热量就要用对 p dV 积分得到的对数。本课逐段剖析这样一个循环，看它比同样温度之间的卡诺极限低多少。",
  ),
  knowledgePoints: [cycleWork, cycleHeat, cycleEfficiency],
};

// Entropy generated in irreversible processes

const L_F = 334000;

/** IceCase is m kg of ice at 0 °C melting in a room at Tr °C. */
interface IceCase {
  readonly m: number;
  readonly Tr: number;
}

const iceCases: readonly IceCase[] = [
  { m: 0.5, Tr: 20 },
  { m: 1, Tr: 25 },
  { m: 0.2, Tr: 30 },
  { m: 2, Tr: 15 },
  { m: 0.8, Tr: 22 },
  { m: 0.3, Tr: 35 },
  { m: 1.5, Tr: 18 },
  { m: 0.05, Tr: 27 },
  { m: 3, Tr: 10 },
  { m: 0.6, Tr: 40 },
  { m: 0.1, Tr: 24 },
  { m: 4, Tr: 21 },
];

const iceEntropy = quantityKP({
  id: "entropy-generated-when-ice-melts-in-a-warm-room",
  title: t("Entropy generated when ice melts in a warm room", "冰在温暖房间里熔化时产生的熵"),
  explanation: t(
    `Heat that flows across a finite temperature difference creates entropy. To count it, find the entropy change of **each** body along a reversible path between its own end states, and add.

When ice at $0\\ ^\\circ\\mathrm{C}$ melts it takes in $Q = mL_f$ at the steady temperature $T_0 = 273.15\\ \\mathrm{K}$, so $\\Delta S_{\\text{ice}} = +\\frac{Q}{T_0}$. The room gives out the same $Q$ at its own temperature $T_r$, a reservoir that hardly changes: $\\Delta S_{\\text{room}} = -\\frac{Q}{T_r}$. The total,
$$\\Delta S = mL_f\\left(\\frac{1}{T_0} - \\frac{1}{T_r}\\right),$$
is positive because $T_r > T_0$: the second law at work.

> **Watch out.** Use kelvins: $\\frac{Q}{0\\ ^\\circ\\mathrm{C}}$ is meaningless. And the question asks for the entropy **generated**, the total of ice and room, not the ice's gain alone.`,
    `热量越过有限温差流动时会产生熵。计算时要沿可逆路径分别求出**每个**物体在其初末状态之间的熵变，再相加。

$0\\ ^\\circ\\mathrm{C}$ 的冰熔化时，在恒定温度 $T_0 = 273.15\\ \\mathrm{K}$ 下吸收 $Q = mL_f$，所以 $\\Delta S_{\\text{冰}} = +\\frac{Q}{T_0}$。房间在自身温度 $T_r$ 下放出同样的 $Q$，它是几乎不变的热库：$\\Delta S_{\\text{房间}} = -\\frac{Q}{T_r}$。总熵变
$$\\Delta S = mL_f\\left(\\frac{1}{T_0} - \\frac{1}{T_r}\\right)$$
因为 $T_r > T_0$ 而为正，这正是热力学第二定律。

> **注意。** 要用开尔文：$\\frac{Q}{0\\ ^\\circ\\mathrm{C}}$ 没有意义。题目问的是**产生**的熵，即冰与房间之和，而不只是冰增加的熵。`,
  ),
  cases: iceCases,
  make(c) {
    const Q = c.m * L_F;
    const Tr = c.Tr + K0;
    const dS = Q * (1 / K0 - 1 / Tr);
    return {
      prompt: ask(
        `$${c.m}\\ \\mathrm{kg}$ of ice at $0\\ ^\\circ\\mathrm{C}$ melts completely in a large room kept at $${c.Tr}\\ ^\\circ\\mathrm{C}$, the water staying at $0\\ ^\\circ\\mathrm{C}$. How much entropy is generated, ice and room together?`,
        `$${c.m}\\ \\mathrm{kg}$、$0\\ ^\\circ\\mathrm{C}$ 的冰在保持 $${c.Tr}\\ ^\\circ\\mathrm{C}$ 的大房间里完全熔化，熔化后的水仍为 $0\\ ^\\circ\\mathrm{C}$。冰和房间一共产生了多少熵？`,
        t(" Take $L_f = 3.34 \\times 10^{5}\\ \\mathrm{J/kg}$.", "取 $L_f = 3.34 \\times 10^{5}\\ \\mathrm{J/kg}$。"),
      ),
      answer: fq(dS),
      unit: "J/K",
      mistakes: [
        {
          value: fq(Q / K0),
          why: t("That is the ice's gain alone; the room loses $\\frac{Q}{T_r}$.", "这只是冰增加的熵；房间减少了 $\\frac{Q}{T_r}$。"),
        },
        {
          value: fq(Q / K0 + Q / Tr),
          why: t("The room gives heat out, so its entropy falls.", "房间放热，它的熵减少。"),
        },
        {
          value: fq(Q / c.Tr),
          why: t(
            "Temperatures in $\\frac{Q}{T}$ are in kelvins, and the ice melts at $273.15\\ \\mathrm{K}$.",
            "$\\frac{Q}{T}$ 中的温度要用开尔文，冰在 $273.15\\ \\mathrm{K}$ 熔化。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `The heat is $Q = mL_f = ${c.m} \\times 3.34 \\times 10^{5} = ${sh(Q)}\\ \\mathrm{J}$. The ice gains $\\frac{Q}{273.15} \\approx ${sh(Q / K0)}\\ \\mathrm{J/K}$; the room at $${r2(Tr)}\\ \\mathrm{K}$ loses $\\frac{Q}{${r2(Tr)}} \\approx ${sh(Q / Tr)}\\ \\mathrm{J/K}$.\n\n$\\Delta S = ${sh(Q / K0)} - ${sh(Q / Tr)} \\approx ${qty(fq(dS), "J/K")}$.`,
          `热量 $Q = mL_f = ${c.m} \\times 3.34 \\times 10^{5} = ${sh(Q)}\\ \\mathrm{J}$。冰的熵增加 $\\frac{Q}{273.15} \\approx ${sh(Q / K0)}\\ \\mathrm{J/K}$；$${r2(Tr)}\\ \\mathrm{K}$ 的房间熵减少 $\\frac{Q}{${r2(Tr)}} \\approx ${sh(Q / Tr)}\\ \\mathrm{J/K}$。\n\n$\\Delta S = ${sh(Q / K0)} - ${sh(Q / Tr)} \\approx ${qty(fq(dS), "J/K")}$。`,
        ),
        t(
          "The total is positive, as the second law demands, and small next to either part because the two temperatures are close. ✓",
          "总熵变为正，符合热力学第二定律；由于两个温度相近，它比任何一部分都小得多。✓",
        ),
      ),
    };
  },
});

/** MixCase is m1 kg of water at T1 °C mixed with m2 kg at T2 °C in an insulated vessel. */
interface MixCase {
  readonly m1: number;
  readonly T1: number;
  readonly m2: number;
  readonly T2: number;
}

const mixCases: readonly MixCase[] = [
  { m1: 1, T1: 80, m2: 1, T2: 20 },
  { m1: 0.5, T1: 90, m2: 1.5, T2: 10 },
  { m1: 2, T1: 60, m2: 1, T2: 15 },
  { m1: 0.3, T1: 95, m2: 0.7, T2: 25 },
  { m1: 1.2, T1: 70, m2: 0.8, T2: 5 },
  { m1: 4, T1: 50, m2: 2, T2: 12 },
  { m1: 0.2, T1: 100, m2: 2, T2: 20 },
  { m1: 1.5, T1: 85, m2: 1.5, T2: 30 },
  { m1: 3, T1: 40, m2: 1, T2: 0 },
  { m1: 0.6, T1: 75, m2: 0.4, T2: 18 },
  { m1: 2.5, T1: 65, m2: 5, T2: 8 },
  { m1: 0.8, T1: 88, m2: 1.2, T2: 22 },
];

const mixEntropy = quantityKP({
  id: "entropy-generated-mixing-hot-and-cold-water",
  title: t("Entropy generated mixing hot and cold water", "冷热水混合产生的熵"),
  explanation: t(
    `Mixing hot and cold water in an insulated vessel is irreversible: the two never separate again by themselves. The final temperature comes from calorimetry, $T_f = \\frac{m_1T_1 + m_2T_2}{m_1 + m_2}$. Each body's entropy change, along a reversible heating or cooling, is
$$\\Delta S = \\int\\frac{dQ}{T} = \\int_{T_i}^{T_f}\\frac{mc\\,dT}{T} = mc\\ln\\frac{T_f}{T_i}.$$
The hot water loses entropy, the cold water gains more, and the total is positive.

> **Watch out.** The temperature changes as the heat flows, so $\\frac{Q}{T}$ with one temperature is wrong: integrate. Use kelvins inside the logarithm; the ratio of Celsius temperatures is meaningless.`,
    `在绝热容器中混合冷热水是不可逆的：两者再也不会自行分开。末温由量热学求得，$T_f = \\frac{m_1T_1 + m_2T_2}{m_1 + m_2}$。沿可逆的加热或冷却过程，每部分的熵变为
$$\\Delta S = \\int\\frac{dQ}{T} = \\int_{T_i}^{T_f}\\frac{mc\\,dT}{T} = mc\\ln\\frac{T_f}{T_i}$$
热水的熵减少，冷水的熵增加得更多，总熵变为正。

> **注意。** 热量流动时温度在变化，所以只用一个温度算 $\\frac{Q}{T}$ 是错的，要积分。对数中要用开尔文；摄氏温度之比没有意义。`,
  ),
  cases: mixCases,
  make(c) {
    const Tf = (c.m1 * c.T1 + c.m2 * c.T2) / (c.m1 + c.m2);
    const [a, b, f] = [c.T1 + K0, c.T2 + K0, Tf + K0];
    const s1 = c.m1 * C_W * Math.log(f / a);
    const s2 = c.m2 * C_W * Math.log(f / b);
    const Q = c.m1 * C_W * (c.T1 - Tf);
    return {
      prompt: ask(
        `In an insulated vessel, $${c.m1}\\ \\mathrm{kg}$ of water at $${c.T1}\\ ^\\circ\\mathrm{C}$ is mixed with $${c.m2}\\ \\mathrm{kg}$ of water at $${c.T2}\\ ^\\circ\\mathrm{C}$. How much entropy is generated?`,
        `在绝热容器中，把 $${c.m1}\\ \\mathrm{kg}$、$${c.T1}\\ ^\\circ\\mathrm{C}$ 的水与 $${c.m2}\\ \\mathrm{kg}$、$${c.T2}\\ ^\\circ\\mathrm{C}$ 的水混合。产生了多少熵？`,
        t(" Take $c = 4186\\ \\mathrm{J/(kg \\cdot K)}$.", "取 $c = 4186\\ \\mathrm{J/(kg \\cdot K)}$。"),
      ),
      answer: fq(s1 + s2),
      unit: "J/K",
      mistakes: [
        {
          value: fq(Q / b - Q / a),
          why: t(
            "The temperatures change while the heat flows; integrate $\\frac{mc\\,dT}{T}$ rather than divide by the starting temperatures.",
            "热量流动时温度在变化；要对 $\\frac{mc\\,dT}{T}$ 积分，而不是除以初温。",
          ),
        },
        {
          value: fq(s2),
          why: t("The hot water's entropy falls; add its negative change.", "热水的熵减少；要加上它的负熵变。"),
        },
        {
          value: fq(s2 - s1),
          why: t(
            "Add the two changes with their signs; the hot water's is already negative.",
            "两个熵变带符号相加；热水的熵变本身就是负的。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `The final temperature is $T_f = \\frac{${c.m1} \\times ${c.T1} + ${c.m2} \\times ${c.T2}}{${r2(c.m1 + c.m2)}} \\approx ${sh(Tf)}\\ ^\\circ\\mathrm{C} = ${sh(f)}\\ \\mathrm{K}$.\n\nHot water: $${c.m1} \\times 4186 \\ln\\frac{${sh(f)}}{${r2(a)}} \\approx ${sh(s1)}\\ \\mathrm{J/K}$. Cold water: $${c.m2} \\times 4186 \\ln\\frac{${sh(f)}}{${r2(b)}} \\approx ${sh(s2)}\\ \\mathrm{J/K}$.\n\n$\\Delta S \\approx ${qty(fq(s1 + s2), "J/K")}$.`,
          `末温 $T_f = \\frac{${c.m1} \\times ${c.T1} + ${c.m2} \\times ${c.T2}}{${r2(c.m1 + c.m2)}} \\approx ${sh(Tf)}\\ ^\\circ\\mathrm{C} = ${sh(f)}\\ \\mathrm{K}$。\n\n热水：$${c.m1} \\times 4186 \\ln\\frac{${sh(f)}}{${r2(a)}} \\approx ${sh(s1)}\\ \\mathrm{J/K}$。冷水：$${c.m2} \\times 4186 \\ln\\frac{${sh(f)}}{${r2(b)}} \\approx ${sh(s2)}\\ \\mathrm{J/K}$。\n\n$\\Delta S \\approx ${qty(fq(s1 + s2), "J/K")}$。`,
        ),
        t(
          `The heat that passed, $${sh(Q)}\\ \\mathrm{J}$, left at temperatures between $${r2(a)}$ and $${sh(f)}\\ \\mathrm{K}$ and arrived between $${r2(b)}$ and $${sh(f)}\\ \\mathrm{K}$, so the total lies between $0$ and $Q\\left(\\frac{1}{${r2(b)}} - \\frac{1}{${r2(a)}}\\right) \\approx ${sh(Q / b - Q / a)}\\ \\mathrm{J/K}$. ✓`,
          `传递的热量 $${sh(Q)}\\ \\mathrm{J}$ 在 $${r2(a)}$ 到 $${sh(f)}\\ \\mathrm{K}$ 之间放出，在 $${r2(b)}$ 到 $${sh(f)}\\ \\mathrm{K}$ 之间吸收，所以总熵变介于 $0$ 与 $Q\\left(\\frac{1}{${r2(b)}} - \\frac{1}{${r2(a)}}\\right) \\approx ${sh(Q / b - Q / a)}\\ \\mathrm{J/K}$ 之间。✓`,
        ),
      ),
    };
  },
});

/** LakeCase is a block of m kg and specific heat c at T1 °C dropped into a lake at T0 °C. */
interface LakeCase {
  readonly m: number;
  readonly c: number;
  readonly T1: number;
  readonly T0: number;
  readonly what: Text;
}

const metal = {
  iron: t("iron", "铁"),
  copper: t("copper", "铜"),
  aluminium: t("aluminium", "铝"),
  lead: t("lead", "铅"),
} as const;

const lakeCases: readonly LakeCase[] = [
  { m: 2, c: 450, T1: 200, T0: 10, what: metal.iron },
  { m: 1, c: 385, T1: 300, T0: 15, what: metal.copper },
  { m: 0.5, c: 900, T1: 150, T0: 12, what: metal.aluminium },
  { m: 5, c: 128, T1: 250, T0: 8, what: metal.lead },
  { m: 3, c: 450, T1: 100, T0: 20, what: metal.iron },
  { m: 0.8, c: 385, T1: 500, T0: 5, what: metal.copper },
  { m: 1.5, c: 900, T1: 80, T0: 18, what: metal.aluminium },
  { m: 10, c: 128, T1: 120, T0: 14, what: metal.lead },
  { m: 0.4, c: 450, T1: 600, T0: 10, what: metal.iron },
  { m: 2.5, c: 385, T1: 90, T0: 22, what: metal.copper },
  { m: 4, c: 900, T1: 220, T0: 6, what: metal.aluminium },
  { m: 0.25, c: 450, T1: 400, T0: 16, what: metal.iron },
];

const lakeEntropy = quantityKP({
  id: "entropy-generated-cooling-a-block-in-a-lake",
  title: t("Entropy generated when a hot block cools in a lake", "热物块在湖中冷却时产生的熵"),
  explanation: t(
    `A hot block dropped into a lake cools to the lake's temperature $T_0$, and the lake is so large that its temperature does not change: it is a **reservoir**. The two changes:

- the block, cooled reversibly from $T_1$ to $T_0$: $\\Delta S_{\\text{block}} = mc\\ln\\frac{T_0}{T_1} < 0$;
- the lake, taking in $Q = mc(T_1 - T_0)$ at the fixed $T_0$: $\\Delta S_{\\text{lake}} = \\frac{mc(T_1 - T_0)}{T_0}$.

Their sum is always positive, because $\\ln x \\le x - 1$ for every $x > 0$, with equality only when $x = 1$.

> **Watch out.** Treat the two differently: the block's temperature changes, so integrate; the reservoir's does not, so divide by $T_0$. All temperatures in kelvins.`,
    `把热物块投入湖中，它冷却到湖水温度 $T_0$，而湖很大，温度不变，是一个**热库**。两部分的熵变：

- 物块从 $T_1$ 可逆地冷却到 $T_0$：$\\Delta S_{\\text{物块}} = mc\\ln\\frac{T_0}{T_1} < 0$；
- 湖在不变的 $T_0$ 下吸收 $Q = mc(T_1 - T_0)$：$\\Delta S_{\\text{湖}} = \\frac{mc(T_1 - T_0)}{T_0}$。

两者之和总是正的，因为对任何 $x > 0$ 都有 $\\ln x \\le x - 1$，仅当 $x = 1$ 时取等号。

> **注意。** 两者要区别对待：物块温度在变，要积分；热库温度不变，直接除以 $T_0$。温度全部用开尔文。`,
  ),
  cases: lakeCases,
  make(c) {
    const [a, b] = [c.T1 + K0, c.T0 + K0];
    const Q = c.m * c.c * (c.T1 - c.T0);
    const sb = c.m * c.c * Math.log(b / a);
    const sl = Q / b;
    return {
      prompt: ask(
        `A $${c.m}\\ \\mathrm{kg}$ block of ${c.what.en} ($c = ${c.c}\\ \\mathrm{J/(kg \\cdot K)}$) at $${c.T1}\\ ^\\circ\\mathrm{C}$ is dropped into a large lake at $${c.T0}\\ ^\\circ\\mathrm{C}$. How much entropy is generated, block and lake together?`,
        `把 $${c.m}\\ \\mathrm{kg}$、$${c.T1}\\ ^\\circ\\mathrm{C}$ 的${c.what["zh-CN"]}块（$c = ${c.c}\\ \\mathrm{J/(kg \\cdot K)}$）投入 $${c.T0}\\ ^\\circ\\mathrm{C}$ 的大湖中。物块和湖一共产生了多少熵？`,
      ),
      answer: fq(sb + sl),
      unit: "J/K",
      mistakes: [
        {
          value: fq(sl),
          why: t("That is the lake's gain alone; the block loses entropy as it cools.", "这只是湖增加的熵；物块冷却时熵减少。"),
        },
        {
          value: fq(Q / b - Q / a),
          why: t(
            "The block's temperature changes as it cools: integrate $\\frac{mc\\,dT}{T}$.",
            "物块冷却时温度在变：要对 $\\frac{mc\\,dT}{T}$ 积分。",
          ),
        },
        {
          value: fq(-sb),
          why: t(
            "That is only the block's change, with its sign turned; add the lake's.",
            "这只是物块的熵变，还弄反了符号；要加上湖的熵变。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `In kelvins $T_1 = ${r2(a)}\\ \\mathrm{K}$ and $T_0 = ${r2(b)}\\ \\mathrm{K}$. The block: $${c.m} \\times ${c.c} \\ln\\frac{${r2(b)}}{${r2(a)}} \\approx ${sh(sb)}\\ \\mathrm{J/K}$.\n\nThe lake takes in $Q = ${c.m} \\times ${c.c} \\times ${c.T1 - c.T0} = ${sh(Q)}\\ \\mathrm{J}$, gaining $\\frac{${sh(Q)}}{${r2(b)}} \\approx ${sh(sl)}\\ \\mathrm{J/K}$.\n\n$\\Delta S \\approx ${sh(sl)} ${sb < 0 ? "-" : "+"} ${sh(Math.abs(sb))} \\approx ${qty(fq(sb + sl), "J/K")}$.`,
          `用开尔文表示，$T_1 = ${r2(a)}\\ \\mathrm{K}$，$T_0 = ${r2(b)}\\ \\mathrm{K}$。物块：$${c.m} \\times ${c.c} \\ln\\frac{${r2(b)}}{${r2(a)}} \\approx ${sh(sb)}\\ \\mathrm{J/K}$。\n\n湖吸收 $Q = ${c.m} \\times ${c.c} \\times ${c.T1 - c.T0} = ${sh(Q)}\\ \\mathrm{J}$，熵增加 $\\frac{${sh(Q)}}{${r2(b)}} \\approx ${sh(sl)}\\ \\mathrm{J/K}$。\n\n$\\Delta S \\approx ${sh(sl)} ${sb < 0 ? "-" : "+"} ${sh(Math.abs(sb))} \\approx ${qty(fq(sb + sl), "J/K")}$。`,
        ),
        t(
          "The total is positive and smaller than the lake's gain, as it must be for heat flowing from hot to cold. ✓",
          "总熵变为正且小于湖增加的熵，热量从高温流向低温时正应如此。✓",
        ),
      ),
    };
  },
});

/** entropyGeneratedInIrreversibleProcesses is the topic of the total entropy created when heat flows across a temperature difference. */
export const entropyGeneratedInIrreversibleProcesses: TopicDef = {
  id: "entropy-generated-in-irreversible-processes",
  title: t("Entropy Generated in Irreversible Processes", "不可逆过程中产生的熵"),
  summary: t(
    "Add the entropy changes of every body when ice melts in a warm room, hot and cold water mix, or a hot block cools in a lake.",
    "冰在温暖房间里熔化、冷热水混合、热物块在湖中冷却时，把每个物体的熵变相加。",
  ),
  strand: "thermal",
  prerequisites: ["entropy-changes", "latent-heat-and-calorimetry"],
  encompasses: [],
  intro: t(
    "The second law says that the entropy of an isolated system never falls, and rises in every real process. Here we measure how much it rises: find a reversible path for each body between its own end states, add the changes, and see the total come out positive every time heat crosses a temperature difference.",
    "热力学第二定律指出，孤立系统的熵从不减少，并在一切实际过程中增加。本课计算它增加多少：为每个物体在其初末状态之间找一条可逆路径，把熵变相加，就会看到只要热量越过温差，总熵变总是正的。",
  ),
  knowledgePoints: [iceEntropy, mixEntropy, lakeEntropy],
};

// Newton's law of cooling

/** CoolCase is a body at T0 °C in surroundings at Ta °C with cooling constant k per minute, read at time tm minutes or at temperature T. */
interface CoolCase {
  readonly T0: number;
  readonly Ta: number;
  readonly k: number;
  readonly tm: number;
  readonly T: number;
  readonly what: Text;
}

const things = {
  tea: t("A cup of tea", "一杯茶"),
  soup: t("A bowl of soup", "一碗汤"),
  casting: t("A metal casting", "一个金属铸件"),
  bread: t("A loaf fresh from the oven", "一条刚出炉的面包"),
  water: t("A beaker of hot water", "一烧杯热水"),
  pie: t("A pie", "一个馅饼"),
} as const;

const coolCases: readonly CoolCase[] = [
  { T0: 90, Ta: 20, k: 0.05, tm: 10, T: 50, what: things.tea },
  { T0: 85, Ta: 22, k: 0.04, tm: 15, T: 40, what: things.soup },
  { T0: 400, Ta: 25, k: 0.02, tm: 30, T: 100, what: things.casting },
  { T0: 180, Ta: 20, k: 0.03, tm: 20, T: 60, what: things.bread },
  { T0: 95, Ta: 18, k: 0.06, tm: 5, T: 30, what: things.water },
  { T0: 150, Ta: 24, k: 0.025, tm: 40, T: 45, what: things.pie },
  { T0: 75, Ta: 15, k: 0.08, tm: 8, T: 25, what: things.tea },
  { T0: 600, Ta: 30, k: 0.01, tm: 60, T: 200, what: things.casting },
  { T0: 98, Ta: 25, k: 0.035, tm: 12, T: 45, what: things.water },
  { T0: 70, Ta: 10, k: 0.045, tm: 25, T: 20, what: things.soup },
  { T0: 200, Ta: 22, k: 0.015, tm: 45, T: 80, what: things.bread },
  { T0: 120, Ta: 20, k: 0.07, tm: 6, T: 35, what: things.pie },
];

/** coolAt is the temperature in °C after tm minutes. */
const coolAt = (c: CoolCase, tm: number) => c.Ta + (c.T0 - c.Ta) * Math.exp(-c.k * tm);

const coolLaw = t(
  `Newton's law of cooling says that a body loses heat at a rate proportional to how much hotter it is than its surroundings: $\\frac{dT}{dt} = -k(T - T_a)$. Separating the variables, the **excess** temperature decays exponentially:
$$T(t) = T_a + (T_0 - T_a)\\,e^{-kt}.$$`,
  `牛顿冷却定律指出：物体散热的速率与它比环境高出的温度成正比，$\\frac{dT}{dt} = -k(T - T_a)$。分离变量后，**温差**按指数衰减：
$$T(t) = T_a + (T_0 - T_a)\\,e^{-kt}$$`,
);

const coolTemperature = quantityKP({
  id: "temperature-after-cooling-for-a-time",
  title: t("Temperature after cooling for a time", "冷却一段时间后的温度"),
  explanation: t(
    `${coolLaw.en}
It is the difference $T - T_a$ that shrinks by the factor $e^{-kt}$, not the temperature itself; the body approaches $T_a$ but never falls below it. The law holds when the heat leaves by convection in still air or water and the temperature difference is modest.

> **Watch out.** Apply the exponential to $T_0 - T_a$, then add $T_a$ back: $T_0e^{-kt}$ would cool the body towards $0\\ ^\\circ\\mathrm{C}$. Keep $k$ and $t$ in the same unit of time.`,
    `${coolLaw["zh-CN"]}
按因子 $e^{-kt}$ 缩小的是温差 $T - T_a$，而不是温度本身；物体趋近 $T_a$，但不会低于它。热量在静止空气或水中以对流散失、且温差不太大时，这一定律成立。

> **注意。** 指数要作用在 $T_0 - T_a$ 上，再加回 $T_a$：$T_0e^{-kt}$ 会让物体冷却到 $0\\ ^\\circ\\mathrm{C}$。$k$ 与 $t$ 要用同一时间单位。`,
  ),
  cases: coolCases,
  make(c) {
    const T = coolAt(c, c.tm);
    return {
      prompt: ask(
        `${c.what.en} at $${c.T0}\\ ^\\circ\\mathrm{C}$ is left in a room at $${c.Ta}\\ ^\\circ\\mathrm{C}$ and cools by Newton's law with $k = ${c.k}\\ \\mathrm{min^{-1}}$. What is its temperature after $${c.tm}\\ \\mathrm{min}$?`,
        `${c.what["zh-CN"]}温度为 $${c.T0}\\ ^\\circ\\mathrm{C}$，放在 $${c.Ta}\\ ^\\circ\\mathrm{C}$ 的房间里，按牛顿冷却定律冷却，$k = ${c.k}\\ \\mathrm{min^{-1}}$。$${c.tm}\\ \\mathrm{min}$ 后它的温度是多少？`,
      ),
      answer: fq(T),
      unit: "°C",
      mistakes: [
        {
          value: fq(c.T0 * Math.exp(-c.k * c.tm)),
          why: t(
            "The excess over the room decays, not the temperature: add $T_a$ back.",
            "衰减的是比室温高出的部分，不是温度本身：要加回 $T_a$。",
          ),
        },
        {
          value: fq(c.T0 - c.k * c.tm * (c.T0 - c.Ta)),
          why: t(
            "That keeps the starting rate of cooling throughout; the rate falls as the body cools.",
            "这是把初始冷却速率用到了整个过程；物体变凉后冷却速率会减小。",
          ),
        },
        {
          value: fq(c.Ta + (c.T0 - c.Ta) * Math.exp(-c.k * c.tm * 60)),
          why: t("$k$ is per minute, so $t$ stays in minutes.", "$k$ 的单位是每分钟，所以 $t$ 用分钟。"),
        },
      ],
      solution: withCheck(
        t(
          `The excess starts at $T_0 - T_a = ${c.T0 - c.Ta}\\ ^\\circ\\mathrm{C}$ and shrinks by $e^{-kt} = e^{-${c.k} \\times ${c.tm}} = e^{-${r2(c.k * c.tm)}} \\approx ${sh(Math.exp(-c.k * c.tm))}$.\n\n$T = ${c.Ta} + ${c.T0 - c.Ta} \\times ${sh(Math.exp(-c.k * c.tm))} \\approx ${qty(fq(T), "°C")}$.`,
          `温差起初为 $T_0 - T_a = ${c.T0 - c.Ta}\\ ^\\circ\\mathrm{C}$，乘以 $e^{-kt} = e^{-${c.k} \\times ${c.tm}} = e^{-${r2(c.k * c.tm)}} \\approx ${sh(Math.exp(-c.k * c.tm))}$。\n\n$T = ${c.Ta} + ${c.T0 - c.Ta} \\times ${sh(Math.exp(-c.k * c.tm))} \\approx ${qty(fq(T), "°C")}$。`,
        ),
        t(
          `The answer lies between the room's $${c.Ta}\\ ^\\circ\\mathrm{C}$ and the starting $${c.T0}\\ ^\\circ\\mathrm{C}$, and above the straight-line guess, since the cooling slows. ✓`,
          `结果介于室温 $${c.Ta}\\ ^\\circ\\mathrm{C}$ 与初温 $${c.T0}\\ ^\\circ\\mathrm{C}$ 之间，并高于按直线外推的估计，因为冷却在变慢。✓`,
        ),
      ),
    };
  },
});

const coolTime = quantityKP({
  id: "time-to-cool-to-a-temperature",
  title: t("Time to cool to a given temperature", "冷却到指定温度所需的时间"),
  explanation: t(
    `${coolLaw.en}
To find when the body reaches a temperature $T$, solve for $t$:
$$e^{-kt} = \\frac{T - T_a}{T_0 - T_a}, \\qquad t = \\frac1k\\ln\\frac{T_0 - T_a}{T - T_a}.$$
Every equal interval of time shrinks the excess by the same factor, so the last few degrees take far longer than the first.

> **Watch out.** Take the ratio of the **excesses** over the room, not of the temperatures themselves; $\\frac{T_0}{T}$ ignores the room. And the body can only approach the room's temperature: a target at or below it is never reached.`,
    `${coolLaw["zh-CN"]}
要求物体何时达到温度 $T$，解出 $t$：
$$e^{-kt} = \\frac{T - T_a}{T_0 - T_a}, \\qquad t = \\frac1k\\ln\\frac{T_0 - T_a}{T - T_a}$$
每经过相等的时间，温差缩小同样的倍数，所以最后几度比最初几度需要的时间长得多。

> **注意。** 要取比室温**高出的部分**之比，而不是温度本身之比；$\\frac{T_0}{T}$ 忽略了室温。物体只能趋近室温：等于或低于室温的目标永远达不到。`,
  ),
  cases: coolCases,
  make(c) {
    const tm = Math.log((c.T0 - c.Ta) / (c.T - c.Ta)) / c.k;
    return {
      prompt: ask(
        `${c.what.en} at $${c.T0}\\ ^\\circ\\mathrm{C}$ is left in a room at $${c.Ta}\\ ^\\circ\\mathrm{C}$ and cools by Newton's law with $k = ${c.k}\\ \\mathrm{min^{-1}}$. How long does it take to cool to $${c.T}\\ ^\\circ\\mathrm{C}$?`,
        `${c.what["zh-CN"]}温度为 $${c.T0}\\ ^\\circ\\mathrm{C}$，放在 $${c.Ta}\\ ^\\circ\\mathrm{C}$ 的房间里，按牛顿冷却定律冷却，$k = ${c.k}\\ \\mathrm{min^{-1}}$。它冷却到 $${c.T}\\ ^\\circ\\mathrm{C}$ 需要多长时间？`,
      ),
      answer: fq(tm),
      unit: "min",
      mistakes: [
        {
          value: fq(Math.log(c.T0 / c.T) / c.k),
          why: t("Use the excesses over the room, $T_0 - T_a$ and $T - T_a$.", "要用比室温高出的部分 $T_0 - T_a$ 与 $T - T_a$。"),
        },
        {
          value: fq((c.T0 - c.T) / (c.k * (c.T0 - c.Ta))),
          why: t(
            "The cooling slows as the body nears the room's temperature; solve the exponential.",
            "物体接近室温时冷却变慢；要解指数方程。",
          ),
        },
        {
          value: fq(Math.log10((c.T0 - c.Ta) / (c.T - c.Ta)) / c.k),
          why: t("Undo $e^{-kt}$ with the natural logarithm.", "要用自然对数消去 $e^{-kt}$。"),
        },
      ],
      solution: withCheck(
        t(
          `The excess must fall from $${c.T0 - c.Ta}$ to $${c.T - c.Ta}\\ ^\\circ\\mathrm{C}$, a factor of $\\frac{${c.T0 - c.Ta}}{${c.T - c.Ta}} \\approx ${sh((c.T0 - c.Ta) / (c.T - c.Ta))}$.\n\n$t = \\frac{1}{${c.k}}\\ln ${sh((c.T0 - c.Ta) / (c.T - c.Ta))} \\approx \\frac{${sh(Math.log((c.T0 - c.Ta) / (c.T - c.Ta)))}}{${c.k}} \\approx ${qty(fq(tm), "min")}$.`,
          `温差要从 $${c.T0 - c.Ta}$ 降到 $${c.T - c.Ta}\\ ^\\circ\\mathrm{C}$，缩小为 $\\frac{1}{${sh((c.T0 - c.Ta) / (c.T - c.Ta))}}$。\n\n$t = \\frac{1}{${c.k}}\\ln ${sh((c.T0 - c.Ta) / (c.T - c.Ta))} \\approx \\frac{${sh(Math.log((c.T0 - c.Ta) / (c.T - c.Ta)))}}{${c.k}} \\approx ${qty(fq(tm), "min")}$。`,
        ),
        t(
          `After $${sh(tm)}\\ \\mathrm{min}$: $${c.Ta} + ${c.T0 - c.Ta}e^{-${c.k} \\times ${sh(tm)}} \\approx ${sh(coolAt(c, tm))}\\ ^\\circ\\mathrm{C}$. ✓`,
          `$${sh(tm)}\\ \\mathrm{min}$ 后：$${c.Ta} + ${c.T0 - c.Ta}e^{-${c.k} \\times ${sh(tm)}} \\approx ${sh(coolAt(c, tm))}\\ ^\\circ\\mathrm{C}$。✓`,
        ),
      ),
    };
  },
});

const coolConstant = quantityKP({
  id: "time-constant-from-two-readings",
  title: t("The time constant of cooling from two readings", "由两次读数求冷却的时间常量"),
  explanation: t(
    `${coolLaw.en}
The **time constant** $\\tau = \\frac1k$ is the time in which the excess falls to $\\frac1e \\approx 37\\%$ of its value. From two readings, $T_0$ at the start and $T_1$ after a time $t_1$,
$$\\tau = \\frac{t_1}{\\ln\\frac{T_0 - T_a}{T_1 - T_a}}.$$
A large, well-insulated body has a long time constant; a small, thin one a short time constant.

> **Watch out.** $\\tau$ is not the time to halve the excess, which is $\\tau\\ln 2$; nor the time to reach the room, which is never. Use the excesses over the room in the ratio.`,
    `${coolLaw["zh-CN"]}
**时间常量** $\\tau = \\frac1k$ 是温差降到原值 $\\frac1e \\approx 37\\%$ 所需的时间。由两次读数，起初为 $T_0$，经过时间 $t_1$ 后为 $T_1$，得
$$\\tau = \\frac{t_1}{\\ln\\frac{T_0 - T_a}{T_1 - T_a}}$$
又大、保温又好的物体时间常量长；又小又薄的物体时间常量短。

> **注意。** $\\tau$ 不是温差减半的时间（那是 $\\tau\\ln 2$），也不是降到室温的时间（那永远达不到）。比值中要用比室温高出的部分。`,
  ),
  cases: coolCases,
  make(c) {
    const T1 = Math.round(coolAt(c, c.tm) * 10) / 10;
    const ratio = (c.T0 - c.Ta) / (T1 - c.Ta);
    const tau = c.tm / Math.log(ratio);
    return {
      prompt: ask(
        `${c.what.en} at $${c.T0}\\ ^\\circ\\mathrm{C}$ is left in a room at $${c.Ta}\\ ^\\circ\\mathrm{C}$; $${c.tm}\\ \\mathrm{min}$ later it is at $${T1}\\ ^\\circ\\mathrm{C}$. Assuming Newton's law of cooling, what is its time constant?`,
        `${c.what["zh-CN"]}温度为 $${c.T0}\\ ^\\circ\\mathrm{C}$，放在 $${c.Ta}\\ ^\\circ\\mathrm{C}$ 的房间里；$${c.tm}\\ \\mathrm{min}$ 后温度为 $${T1}\\ ^\\circ\\mathrm{C}$。按牛顿冷却定律，它的时间常量是多少？`,
      ),
      answer: fq(tau),
      unit: "min",
      mistakes: [
        {
          value: fq(c.tm / Math.log(c.T0 / T1)),
          why: t("Use the excesses over the room in the ratio.", "比值中要用比室温高出的部分。"),
        },
        {
          value: fq((c.tm * Math.LN2) / Math.log(ratio)),
          why: t("That is the time to halve the excess, $\\tau\\ln 2$.", "这是温差减半的时间 $\\tau\\ln 2$。"),
        },
        {
          value: fq(Math.log(ratio) / c.tm),
          why: t(
            "That is $k$ in $\\mathrm{min^{-1}}$; the time constant is its reciprocal.",
            "这是以 $\\mathrm{min^{-1}}$ 为单位的 $k$；时间常量是它的倒数。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `The excess fell from $${c.T0 - c.Ta}$ to $${r2(T1 - c.Ta)}\\ ^\\circ\\mathrm{C}$, so $e^{-t_1/\\tau} = \\frac{${r2(T1 - c.Ta)}}{${c.T0 - c.Ta}}$ and $\\frac{t_1}{\\tau} = \\ln ${sh(ratio)} \\approx ${sh(Math.log(ratio))}$.\n\n$\\tau = \\frac{${c.tm}}{${sh(Math.log(ratio))}} \\approx ${qty(fq(tau), "min")}$.`,
          `温差从 $${c.T0 - c.Ta}$ 降到 $${r2(T1 - c.Ta)}\\ ^\\circ\\mathrm{C}$，所以 $e^{-t_1/\\tau} = \\frac{${r2(T1 - c.Ta)}}{${c.T0 - c.Ta}}$，$\\frac{t_1}{\\tau} = \\ln ${sh(ratio)} \\approx ${sh(Math.log(ratio))}$。\n\n$\\tau = \\frac{${c.tm}}{${sh(Math.log(ratio))}} \\approx ${qty(fq(tau), "min")}$。`,
        ),
        t(
          `With this $\\tau$, after $${c.tm}\\ \\mathrm{min}$ the excess is $${c.T0 - c.Ta}e^{-${c.tm}/${sh(tau)}} \\approx ${sh((c.T0 - c.Ta) * Math.exp(-c.tm / tau))}\\ ^\\circ\\mathrm{C}$, as read. ✓`,
          `用这个 $\\tau$，$${c.tm}\\ \\mathrm{min}$ 后温差为 $${c.T0 - c.Ta}e^{-${c.tm}/${sh(tau)}} \\approx ${sh((c.T0 - c.Ta) * Math.exp(-c.tm / tau))}\\ ^\\circ\\mathrm{C}$，与读数一致。✓`,
        ),
      ),
    };
  },
});

/** newtonsLawOfCooling is the topic of a body's temperature decaying exponentially towards its surroundings'. */
export const newtonsLawOfCooling: TopicDef = {
  id: "newtons-law-of-cooling",
  title: t("Newton's Law of Cooling", "牛顿冷却定律"),
  summary: t(
    "Solve dT/dt = −k(T − Tₐ): the temperature after a time, the time to reach a temperature, and the time constant from two readings.",
    "解 dT/dt = −k(T − Tₐ)：一段时间后的温度、达到某温度所需的时间，以及由两次读数求时间常量。",
  ),
  strand: "thermal",
  prerequisites: ["convection-and-radiation"],
  encompasses: [],
  intro: t(
    "A hot drink cools quickly at first and then ever more slowly as it nears room temperature. Newton's law of cooling turns this into a differential equation whose solution is an exponential decay of the excess temperature. Here we use it forwards and backwards, as forensic scientists and engineers do.",
    "一杯热饮起初冷得很快，接近室温时越来越慢。牛顿冷却定律把这一现象写成微分方程，它的解是温差的指数衰减。本课正向和反向使用它，就像法医和工程师所做的那样。",
  ),
  knowledgePoints: [coolTemperature, coolTime, coolConstant],
};

// Thermal stress

/** Material is a solid with Young's modulus Y in GPa and linear expansion coefficient a in units of 10⁻⁶ per kelvin. */
interface Material {
  readonly name: Text;
  readonly Y: number;
  readonly a: number;
}

const steel: Material = { name: t("steel", "钢"), Y: 200, a: 12 };
const aluminium: Material = { name: t("aluminium", "铝"), Y: 70, a: 23 };
const copper: Material = { name: t("copper", "铜"), Y: 110, a: 17 };
const brass: Material = { name: t("brass", "黄铜"), Y: 100, a: 19 };
const concrete: Material = { name: t("concrete", "混凝土"), Y: 30, a: 12 };

/** StressCase is a rod of a material, L m long and A cm² in cross-section, clamped at both ends and heated by dT kelvins, or brought to stress s MPa. */
interface StressCase {
  readonly mat: Material;
  readonly L: number;
  readonly A: number;
  readonly dT: number;
  readonly s: number;
}

const stressCases: readonly StressCase[] = [
  { mat: steel, L: 2, A: 4, dT: 30, s: 120 },
  { mat: aluminium, L: 1.5, A: 2, dT: 40, s: 50 },
  { mat: copper, L: 3, A: 1.5, dT: 25, s: 80 },
  { mat: brass, L: 0.8, A: 3, dT: 50, s: 60 },
  { mat: concrete, L: 10, A: 400, dT: 20, s: 5 },
  { mat: steel, L: 12, A: 60, dT: 35, s: 150 },
  { mat: aluminium, L: 0.5, A: 1, dT: 60, s: 90 },
  { mat: copper, L: 2.5, A: 0.8, dT: 45, s: 40 },
  { mat: brass, L: 1.2, A: 5, dT: 15, s: 100 },
  { mat: concrete, L: 6, A: 900, dT: 28, s: 8 },
  { mat: steel, L: 25, A: 75, dT: 42, s: 200 },
  { mat: aluminium, L: 4, A: 6, dT: 22, s: 30 },
];

const stressNote = (c: StressCase) =>
  t(
    ` For ${c.mat.name.en}, take $Y = ${c.mat.Y}\\ \\mathrm{GPa}$ and $\\alpha = ${c.mat.a} \\times 10^{-6}\\ \\mathrm{K^{-1}}$.`,
    `${c.mat.name["zh-CN"]}的 $Y = ${c.mat.Y}\\ \\mathrm{GPa}$，$\\alpha = ${c.mat.a} \\times 10^{-6}\\ \\mathrm{K^{-1}}$。`,
  );

const stressIdea = t(
  `A rod that is free to expand grows by $\\Delta L = \\alpha L\\Delta T$. If its ends are clamped, the clamps must squeeze it back by exactly that much: the compressive strain is $\\frac{\\Delta L}{L} = \\alpha\\Delta T$, and Hooke's law gives the **thermal stress**
$$\\sigma = Y\\alpha\\Delta T.$$
The length cancels: a short rail and a long one heated equally carry the same stress.`,
  `能自由膨胀的杆伸长 $\\Delta L = \\alpha L\\Delta T$。若两端被夹紧，夹具就必须把它压回同样的长度：压应变为 $\\frac{\\Delta L}{L} = \\alpha\\Delta T$，由胡克定律得**热应力**
$$\\sigma = Y\\alpha\\Delta T$$
长度约去了：同样受热的长钢轨与短钢轨承受同样的应力。`,
);

const stressValue = quantityKP({
  id: "stress-in-a-clamped-heated-rod",
  title: t("Stress in a heated rod held between clamps", "两端夹紧的受热杆中的应力"),
  explanation: t(
    `${stressIdea.en}
This is why rails, bridges and pipelines have expansion joints: a modest rise in temperature can raise stresses comparable to the strength of the material.

> **Watch out.** The rod's length is not needed: the strain is $\\alpha\\Delta T$ whatever the length. Watch the powers of ten: $\\mathrm{GPa} \\times 10^{-6} = \\mathrm{kPa}$.`,
    `${stressIdea["zh-CN"]}
这就是钢轨、桥梁和管道要留伸缩缝的原因：温度稍有升高，就可能产生与材料强度相当的应力。

> **注意。** 不需要杆的长度：无论多长，应变都是 $\\alpha\\Delta T$。注意 10 的幂次：$\\mathrm{GPa} \\times 10^{-6} = \\mathrm{kPa}$。`,
  ),
  cases: stressCases,
  make(c) {
    const s = c.mat.Y * c.mat.a * c.dT * 1e-3;
    return {
      prompt: ask(
        `A ${c.mat.name.en} rod $${c.L}\\ \\mathrm{m}$ long is clamped between two rigid walls at no stress and then warmed by $${c.dT}\\ \\mathrm{K}$. What stress does it carry?`,
        `一根长 $${c.L}\\ \\mathrm{m}$ 的${c.mat.name["zh-CN"]}杆在无应力时被夹在两堵刚性墙之间，随后温度升高 $${c.dT}\\ \\mathrm{K}$。它承受多大的应力？`,
        stressNote(c),
      ),
      answer: fq(s),
      unit: "MPa",
      mistakes: [
        {
          value: fq(s * c.L),
          why: t("The strain is $\\alpha\\Delta T$; the length cancels.", "应变是 $\\alpha\\Delta T$，长度约去了。"),
        },
        {
          value: fq(s / 2),
          why: t("The clamps hold both ends: the whole expansion is prevented.", "夹具夹住两端：整个膨胀都被阻止了。"),
        },
        {
          value: fq(s * 1000),
          why: t(
            "$\\mathrm{GPa} \\times 10^{-6}$ is $\\mathrm{kPa}$; convert to megapascals.",
            "$\\mathrm{GPa} \\times 10^{-6}$ 是 $\\mathrm{kPa}$，要换算成兆帕。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `The free expansion would be a strain of $\\alpha\\Delta T = ${c.mat.a} \\times 10^{-6} \\times ${c.dT} = ${sh(c.mat.a * c.dT)} \\times 10^{-6}$, which the clamps prevent.\n\n$\\sigma = Y\\alpha\\Delta T = ${c.mat.Y} \\times 10^{9} \\times ${sh(c.mat.a * c.dT)} \\times 10^{-6}\\ \\mathrm{Pa} \\approx ${qty(fq(s), "MPa")}$, compressive.`,
          `自由膨胀的应变为 $\\alpha\\Delta T = ${c.mat.a} \\times 10^{-6} \\times ${c.dT} = ${sh(c.mat.a * c.dT)} \\times 10^{-6}$，被夹具阻止。\n\n$\\sigma = Y\\alpha\\Delta T = ${c.mat.Y} \\times 10^{9} \\times ${sh(c.mat.a * c.dT)} \\times 10^{-6}\\ \\mathrm{Pa} \\approx ${qty(fq(s), "MPa")}$，为压应力。`,
        ),
        t(
          `Free, the rod would have grown $\\alpha L\\Delta T \\approx ${sh(c.mat.a * c.dT * c.L * 1e-3)}\\ \\mathrm{mm}$; a stress $\\sigma$ shortens it by $\\frac{\\sigma L}{Y}$, the same $${sh(((s * 1e6 * c.L) / (c.mat.Y * 1e9)) * 1000)}\\ \\mathrm{mm}$. ✓`,
          `若自由膨胀，杆会伸长 $\\alpha L\\Delta T \\approx ${sh(c.mat.a * c.dT * c.L * 1e-3)}\\ \\mathrm{mm}$；应力 $\\sigma$ 使它缩短 $\\frac{\\sigma L}{Y}$，同样是 $${sh(((s * 1e6 * c.L) / (c.mat.Y * 1e9)) * 1000)}\\ \\mathrm{mm}$。✓`,
        ),
      ),
    };
  },
});

const stressForce = quantityKP({
  id: "force-on-the-clamps-of-a-heated-rod",
  title: t("Force on the clamps of a heated rod", "受热杆对夹具的作用力"),
  explanation: t(
    `${stressIdea.en}
The force the rod exerts on each clamp is the stress times the cross-section:
$$F = \\sigma A = YA\\alpha\\Delta T.$$
A thicker rod pushes harder, though its stress is the same.

> **Watch out.** Convert the area to square metres: $1\\ \\mathrm{cm^2} = 10^{-4}\\ \\mathrm{m^2}$. Each clamp feels the full force $F$; the two are not shares of it.`,
    `${stressIdea["zh-CN"]}
杆对每个夹具的作用力等于应力乘以横截面积：
$$F = \\sigma A = YA\\alpha\\Delta T$$
杆越粗推力越大，尽管应力相同。

> **注意。** 面积要换算成平方米：$1\\ \\mathrm{cm^2} = 10^{-4}\\ \\mathrm{m^2}$。每个夹具都受到完整的力 $F$，而不是各分一半。`,
  ),
  cases: stressCases,
  make(c) {
    const s = c.mat.Y * 1e9 * c.mat.a * 1e-6 * c.dT;
    const F = s * c.A * 1e-4;
    return {
      prompt: ask(
        `A ${c.mat.name.en} bar of cross-section $${c.A}\\ \\mathrm{cm^2}$ and length $${c.L}\\ \\mathrm{m}$ is fixed at no stress between two rigid supports, then warmed by $${c.dT}\\ \\mathrm{K}$. With what force does it push on each support?`,
        `一根横截面积为 $${c.A}\\ \\mathrm{cm^2}$、长 $${c.L}\\ \\mathrm{m}$ 的${c.mat.name["zh-CN"]}杆在无应力时固定在两个刚性支座之间，随后温度升高 $${c.dT}\\ \\mathrm{K}$。它对每个支座的推力是多少？`,
        stressNote(c),
      ),
      answer: fq(F),
      unit: "N",
      mistakes: [
        {
          value: fq(F / 2),
          why: t(
            "Each support takes the full force, like the two ends of a compressed spring.",
            "每个支座都受到完整的力，就像被压缩弹簧的两端。",
          ),
        },
        {
          value: fq(F * 1e4),
          why: t("$1\\ \\mathrm{cm^2} = 10^{-4}\\ \\mathrm{m^2}$.", "$1\\ \\mathrm{cm^2} = 10^{-4}\\ \\mathrm{m^2}$。"),
        },
        {
          value: fq(F * c.L),
          why: t("The force does not depend on the length: the strain is $\\alpha\\Delta T$.", "力与长度无关：应变是 $\\alpha\\Delta T$。"),
        },
      ],
      solution: withCheck(
        t(
          `The stress is $\\sigma = Y\\alpha\\Delta T = ${c.mat.Y} \\times 10^{9} \\times ${c.mat.a} \\times 10^{-6} \\times ${c.dT} \\approx ${sh(s / 1e6)} \\times 10^{6}\\ \\mathrm{Pa}$.\n\n$F = \\sigma A = ${sh(s / 1e6)} \\times 10^{6} \\times ${c.A} \\times 10^{-4} \\approx ${qty(fq(F), "N")}$.`,
          `应力 $\\sigma = Y\\alpha\\Delta T = ${c.mat.Y} \\times 10^{9} \\times ${c.mat.a} \\times 10^{-6} \\times ${c.dT} \\approx ${sh(s / 1e6)} \\times 10^{6}\\ \\mathrm{Pa}$。\n\n$F = \\sigma A = ${sh(s / 1e6)} \\times 10^{6} \\times ${c.A} \\times 10^{-4} \\approx ${qty(fq(F), "N")}$。`,
        ),
        t(
          `This force would compress a free bar by $\\frac{FL}{YA} \\approx ${sh(((F * c.L) / (c.mat.Y * 1e9 * c.A * 1e-4)) * 1000)}\\ \\mathrm{mm}$, just what heating adds, $\\alpha L\\Delta T \\approx ${sh(c.mat.a * c.dT * c.L * 1e-3)}\\ \\mathrm{mm}$. ✓`,
          `这个力能把自由的杆压短 $\\frac{FL}{YA} \\approx ${sh(((F * c.L) / (c.mat.Y * 1e9 * c.A * 1e-4)) * 1000)}\\ \\mathrm{mm}$，正好等于受热伸长的 $\\alpha L\\Delta T \\approx ${sh(c.mat.a * c.dT * c.L * 1e-3)}\\ \\mathrm{mm}$。✓`,
        ),
      ),
    };
  },
});

const stressRise = quantityKP({
  id: "temperature-rise-for-a-thermal-stress",
  title: t("The warming that raises a given thermal stress", "产生给定热应力所需的升温"),
  explanation: t(
    `${stressIdea.en}
Turned round, a clamped bar reaches a stress $\\sigma$ when it has warmed by
$$\\Delta T = \\frac{\\sigma}{Y\\alpha}.$$
Engineers use this to find how hot a day a structure fixed in place can stand before its stress reaches a safe limit.

> **Watch out.** Bring $\\sigma$ and $Y$ to the same unit before dividing: megapascals over gigapascals is a factor of $10^{-3}$. And $\\alpha$ carries its $10^{-6}$.`,
    `${stressIdea["zh-CN"]}
反过来，夹紧的杆升温
$$\\Delta T = \\frac{\\sigma}{Y\\alpha}$$
时达到应力 $\\sigma$。工程师用它来求固定的结构能承受多热的天气，而应力不超过安全限度。

> **注意。** 相除前要把 $\\sigma$ 与 $Y$ 化成同一单位：兆帕除以吉帕要乘 $10^{-3}$。$\\alpha$ 也带着 $10^{-6}$。`,
  ),
  cases: stressCases,
  make(c) {
    const dT = (c.s * 1e6) / (c.mat.Y * 1e9 * c.mat.a * 1e-6);
    return {
      prompt: ask(
        `A ${c.mat.name.en} member is fixed at no stress between rigid supports. By how much may its temperature rise before the compressive stress reaches $${c.s}\\ \\mathrm{MPa}$?`,
        `一根${c.mat.name["zh-CN"]}构件在无应力时固定在刚性支座之间。温度最多升高多少，压应力会达到 $${c.s}\\ \\mathrm{MPa}$？`,
        stressNote(c),
      ),
      answer: fq(dT),
      unit: "K",
      mistakes: [
        {
          value: fq(dT / 1000),
          why: t(
            "$\\mathrm{MPa}$ over $\\mathrm{GPa}$ is $10^{-3}$, and $\\alpha$ is $10^{-6}$: keep both.",
            "$\\mathrm{MPa}$ 除以 $\\mathrm{GPa}$ 是 $10^{-3}$，$\\alpha$ 带 $10^{-6}$，两者都要保留。",
          ),
        },
        {
          value: fq(((c.s * c.mat.a * 1e-6 * 1e6) / (c.mat.Y * 1e9)) * 1e6),
          why: t("Divide by $Y\\alpha$; $\\alpha$ belongs in the denominator.", "要除以 $Y\\alpha$；$\\alpha$ 在分母中。"),
        },
        {
          value: fq(2 * dT),
          why: t("Both ends are held, so the whole expansion becomes strain.", "两端都被固定，整个膨胀都化为应变。"),
        },
      ],
      solution: withCheck(
        t(
          `The strain allowed is $\\frac{\\sigma}{Y} = \\frac{${c.s} \\times 10^{6}}{${c.mat.Y} \\times 10^{9}} = ${sh(c.s / c.mat.Y)} \\times 10^{-3}$, and it must equal $\\alpha\\Delta T$.\n\n$\\Delta T = \\frac{${sh(c.s / c.mat.Y)} \\times 10^{-3}}{${c.mat.a} \\times 10^{-6}} \\approx ${qty(fq(dT), "K")}$.`,
          `允许的应变为 $\\frac{\\sigma}{Y} = \\frac{${c.s} \\times 10^{6}}{${c.mat.Y} \\times 10^{9}} = ${sh(c.s / c.mat.Y)} \\times 10^{-3}$，它必须等于 $\\alpha\\Delta T$。\n\n$\\Delta T = \\frac{${sh(c.s / c.mat.Y)} \\times 10^{-3}}{${c.mat.a} \\times 10^{-6}} \\approx ${qty(fq(dT), "K")}$。`,
        ),
        t(
          `Forward: $Y\\alpha\\Delta T = ${c.mat.Y} \\times 10^{9} \\times ${c.mat.a} \\times 10^{-6} \\times ${sh(dT)} \\approx ${sh(c.mat.Y * c.mat.a * dT * 1e-3)}\\ \\mathrm{MPa}$. ✓`,
          `正向验算：$Y\\alpha\\Delta T = ${c.mat.Y} \\times 10^{9} \\times ${c.mat.a} \\times 10^{-6} \\times ${sh(dT)} \\approx ${sh(c.mat.Y * c.mat.a * dT * 1e-3)}\\ \\mathrm{MPa}$。✓`,
        ),
      ),
    };
  },
});

/** thermalStress is the topic of the stress and force in a solid whose thermal expansion is prevented. */
export const thermalStress: TopicDef = {
  id: "thermal-stress",
  title: t("Thermal Stress", "热应力"),
  summary: t(
    "When a heated solid cannot expand, its strain is αΔT: find the stress, the force on its supports, and the warming that reaches a given stress.",
    "受热的固体不能膨胀时，其应变为 αΔT：求应力、对支座的作用力，以及达到给定应力所需的升温。",
  ),
  strand: "mechanics",
  prerequisites: ["thermal-expansion", "stress-strain-and-youngs-modulus"],
  encompasses: [],
  intro: t(
    "Heat a rod and it grows; clamp its ends and it cannot, so the clamps squeeze it as hard as it would take to push it back. That squeeze, the thermal stress, buckles railway lines on hot days and cracks glass poured with boiling water. Here we join thermal expansion to Young's modulus to calculate it.",
    "杆受热会伸长；夹住两端它就不能伸长，于是夹具以把它压回原长所需的力挤压它。这种挤压就是热应力，它会在炎热的日子里使铁轨弯曲，也会使倒入沸水的玻璃破裂。本课把热膨胀与杨氏模量结合起来计算它。",
  ),
  knowledgePoints: [stressValue, stressForce, stressRise],
};

// Conduction through pipes and shells

/** shellFigure draws the cross-section of a cylindrical or spherical shell, inner radius r1 and outer r2, to scale. */
const shellFigure = (r1: number, r2v: number, sphere: boolean) => {
  const s = 80 / r2v;
  const [cx, cy] = [110, 100];
  const a = deg(-35);
  const body = [
    `<circle class="accent" cx="${cx}" cy="${cy}" r="${r2(r2v * s)}" fill="currentColor" fill-opacity="0.15"/>`,
    `<circle cx="${cx}" cy="${cy}" r="${r2(r1 * s)}"/>`,
    `<path d="M${cx} ${cy} L${r2(cx + r1 * s)} ${cy}" stroke-width="1"/>`,
    label(cx + (r1 * s) / 2, cy - 5, "r₁"),
    `<path d="M${cx} ${cy} L${r2(cx + r2v * s * Math.cos(a))} ${r2(cy + r2v * s * Math.sin(a))}" stroke-width="1"/>`,
    label(cx + r2v * s * 0.62 * Math.cos(a) - 4, cy + r2v * s * 0.62 * Math.sin(a) - 6, "r₂", "end"),
    label(cx, cy + 22, "T₁"),
    label(cx + r2v * s + 26, cy + 4, "T₂"),
  ].join("");
  return sphere
    ? fig(
        svg(230, 200, body),
        "A section through a spherical shell: the inside, at temperature T₁, has radius r₁; the outer surface, at T₂, has radius r₂.",
        "球壳的剖面：内表面半径为 r₁、温度为 T₁；外表面半径为 r₂、温度为 T₂。",
      )
    : fig(
        svg(230, 200, body),
        "A cross-section of a pipe and its insulation: the inner surface, at temperature T₁, has radius r₁; the outer surface, at T₂, has radius r₂.",
        "管道及其保温层的横截面：内表面半径为 r₁、温度为 T₁；外表面半径为 r₂、温度为 T₂。",
      );
};

/** PipeCase is a lagged pipe: inner radius r1 cm, outer r2 cm, conductivity k W/(m·K), length L m, temperatures T1 and T2 °C, and a heat loss H W. */
interface PipeCase {
  readonly r1: number;
  readonly r2: number;
  readonly k: number;
  readonly L: number;
  readonly T1: number;
  readonly T2: number;
  readonly H: number;
}

const pipeCases: readonly PipeCase[] = [
  { r1: 2, r2: 5, k: 0.04, L: 10, T1: 120, T2: 20, H: 150 },
  { r1: 3, r2: 6, k: 0.05, L: 5, T1: 90, T2: 15, H: 80 },
  { r1: 1.5, r2: 4, k: 0.035, L: 20, T1: 150, T2: 25, H: 300 },
  { r1: 5, r2: 8, k: 0.06, L: 8, T1: 80, T2: 10, H: 400 },
  { r1: 2.5, r2: 7.5, k: 0.03, L: 12, T1: 200, T2: 30, H: 250 },
  { r1: 4, r2: 10, k: 0.045, L: 15, T1: 110, T2: 18, H: 350 },
  { r1: 1, r2: 3, k: 0.04, L: 25, T1: 95, T2: 22, H: 120 },
  { r1: 6, r2: 9, k: 0.07, L: 6, T1: 130, T2: 20, H: 900 },
  { r1: 3.5, r2: 5, k: 0.08, L: 4, T1: 60, T2: 12, H: 500 },
  { r1: 2, r2: 8, k: 0.05, L: 30, T1: 170, T2: 28, H: 500 },
  { r1: 7.5, r2: 12, k: 0.04, L: 10, T1: 140, T2: 16, H: 600 },
  { r1: 1.2, r2: 2.5, k: 0.06, L: 18, T1: 75, T2: 20, H: 220 },
];

const radial = t(
  `Heat flowing outwards through a pipe's lagging crosses ever larger areas, so the temperature gradient is not uniform as in a flat slab. For each thin layer at radius $r$, Fourier's law gives $H = -kA(r)\\frac{dT}{dr}$ with the same $H$ through every layer. Separating and integrating from $r_1$ to $r_2$:`,
  `热量向外穿过管道保温层时，经过的面积越来越大，所以温度梯度不像平板中那样均匀。对半径 $r$ 处的每一薄层，傅里叶定律给出 $H = -kA(r)\\frac{dT}{dr}$，而每层的 $H$ 都相同。分离变量并从 $r_1$ 积分到 $r_2$：`,
);

const pipeFlow = quantityKP({
  id: "heat-flow-through-pipe-insulation",
  title: t("Heat flow through the insulation of a pipe", "通过管道保温层的热流"),
  explanation: t(
    `${radial.en}
for a cylinder, $A = 2\\pi rL$, and
$$H = \\frac{2\\pi kL(T_1 - T_2)}{\\ln(r_2/r_1)}.$$

> **Watch out.** The slab formula $kA\\frac{\\Delta T}{\\Delta x}$ with the inner area overestimates the flow, and with the outer area underestimates it: the logarithm takes the growing area into account. The radii enter only as a ratio.`,
    `${radial["zh-CN"]}
对圆柱面，$A = 2\\pi rL$，
$$H = \\frac{2\\pi kL(T_1 - T_2)}{\\ln(r_2/r_1)}$$

> **注意。** 用内表面积套用平板公式 $kA\\frac{\\Delta T}{\\Delta x}$ 会高估热流，用外表面积则会低估；对数考虑了面积的增大。半径只以比值出现。`,
  ),
  cases: pipeCases,
  figure: (c) => shellFigure(c.r1, c.r2, false),
  make(c) {
    const dT = c.T1 - c.T2;
    const H = (2 * Math.PI * c.k * c.L * dT) / Math.log(c.r2 / c.r1);
    const slab = (c.k * 2 * Math.PI * c.r1 * 0.01 * c.L * dT) / ((c.r2 - c.r1) * 0.01);
    return {
      prompt: ask(
        `A pipe $${c.L}\\ \\mathrm{m}$ long is lagged with insulation ($k = ${c.k}\\ \\mathrm{W/(m \\cdot K)}$) from radius $${c.r1}\\ \\mathrm{cm}$ to $${c.r2}\\ \\mathrm{cm}$. The inner surface of the lagging is at $${c.T1}\\ ^\\circ\\mathrm{C}$ and the outer at $${c.T2}\\ ^\\circ\\mathrm{C}$. At what rate does heat escape?`,
        `一根长 $${c.L}\\ \\mathrm{m}$ 的管道包有保温层（$k = ${c.k}\\ \\mathrm{W/(m \\cdot K)}$），半径从 $${c.r1}\\ \\mathrm{cm}$ 到 $${c.r2}\\ \\mathrm{cm}$。保温层内表面为 $${c.T1}\\ ^\\circ\\mathrm{C}$，外表面为 $${c.T2}\\ ^\\circ\\mathrm{C}$。热量以多大的功率散失？`,
      ),
      answer: fq(H),
      unit: "W",
      mistakes: [
        {
          value: fq(slab),
          why: t(
            "The area grows with radius; the slab formula with the inner area overestimates the flow.",
            "面积随半径增大；用内表面积套用平板公式会高估热流。",
          ),
        },
        {
          value: fq((2 * Math.PI * c.k * c.L * dT) / Math.log10(c.r2 / c.r1)),
          why: t("The integral of $\\frac{dr}{r}$ is the natural logarithm.", "$\\frac{dr}{r}$ 的积分是自然对数。"),
        },
        {
          value: fq((c.k * c.L * dT) / Math.log(c.r2 / c.r1)),
          why: t("The area of a cylinder is $2\\pi rL$: keep the $2\\pi$.", "圆柱面的面积是 $2\\pi rL$：保留 $2\\pi$。"),
        },
      ],
      solution: withCheck(
        t(
          `For a cylinder $H = \\frac{2\\pi kL\\Delta T}{\\ln(r_2/r_1)}$, with $\\ln\\frac{${c.r2}}{${c.r1}} \\approx ${sh(Math.log(c.r2 / c.r1))}$ and $\\Delta T = ${dT}\\ \\mathrm{K}$.\n\n$H = \\frac{2\\pi \\times ${c.k} \\times ${c.L} \\times ${dT}}{${sh(Math.log(c.r2 / c.r1))}} \\approx ${qty(fq(H), "W")}$.`,
          `对圆柱面 $H = \\frac{2\\pi kL\\Delta T}{\\ln(r_2/r_1)}$，其中 $\\ln\\frac{${c.r2}}{${c.r1}} \\approx ${sh(Math.log(c.r2 / c.r1))}$，$\\Delta T = ${dT}\\ \\mathrm{K}$。\n\n$H = \\frac{2\\pi \\times ${c.k} \\times ${c.L} \\times ${dT}}{${sh(Math.log(c.r2 / c.r1))}} \\approx ${qty(fq(H), "W")}$。`,
        ),
        t(
          `The flow lies between the slab estimates with the outer and the inner area, $${sh((slab * c.r1) / c.r2)}\\ \\mathrm{W}$ and $${sh(slab)}\\ \\mathrm{W}$. ✓`,
          `热流介于分别用外表面积和内表面积按平板估算的 $${sh((slab * c.r1) / c.r2)}\\ \\mathrm{W}$ 与 $${sh(slab)}\\ \\mathrm{W}$ 之间。✓`,
        ),
      ),
    };
  },
});

const sphereFlow = quantityKP({
  id: "heat-flow-through-a-spherical-shell",
  title: t("Heat flow through a spherical shell", "通过球壳的热流"),
  explanation: t(
    `${radial.en}
for a sphere, $A = 4\\pi r^{2}$, and $\\int_{r_1}^{r_2}\\frac{dr}{r^{2}} = \\frac{1}{r_1} - \\frac{1}{r_2}$, so
$$H = \\frac{4\\pi k r_1 r_2 (T_1 - T_2)}{r_2 - r_1}.$$
It is the slab formula with the geometric mean of the two areas, $4\\pi r_1 r_2$.

> **Watch out.** Here the radii do not cancel as a ratio: put them in metres. A sphere integrates $\\frac{1}{r^{2}}$, not $\\frac1r$: no logarithm.`,
    `${radial["zh-CN"]}
对球面，$A = 4\\pi r^{2}$，且 $\\int_{r_1}^{r_2}\\frac{dr}{r^{2}} = \\frac{1}{r_1} - \\frac{1}{r_2}$，所以
$$H = \\frac{4\\pi k r_1 r_2 (T_1 - T_2)}{r_2 - r_1}$$
这相当于用两个面积的几何平均 $4\\pi r_1 r_2$ 代入平板公式。

> **注意。** 这里半径不以比值约去，要用米。球面积分的是 $\\frac{1}{r^{2}}$，不是 $\\frac1r$，没有对数。`,
  ),
  cases: pipeCases,
  figure: (c) => shellFigure(c.r1 * 4, c.r2 * 4, true),
  make(c) {
    const [a, b] = [c.r1 * 0.04, c.r2 * 0.04];
    const dT = c.T1 - c.T2;
    const H = (4 * Math.PI * c.k * a * b * dT) / (b - a);
    return {
      prompt: ask(
        `A spherical tank is insulated with a shell ($k = ${c.k}\\ \\mathrm{W/(m \\cdot K)}$) from radius $${r2(a * 100)}\\ \\mathrm{cm}$ to $${r2(b * 100)}\\ \\mathrm{cm}$. The inner surface of the shell is at $${c.T1}\\ ^\\circ\\mathrm{C}$ and the outer at $${c.T2}\\ ^\\circ\\mathrm{C}$. At what rate does heat flow out?`,
        `一个球形罐外包一层保温球壳（$k = ${c.k}\\ \\mathrm{W/(m \\cdot K)}$），半径从 $${r2(a * 100)}\\ \\mathrm{cm}$ 到 $${r2(b * 100)}\\ \\mathrm{cm}$。球壳内表面为 $${c.T1}\\ ^\\circ\\mathrm{C}$，外表面为 $${c.T2}\\ ^\\circ\\mathrm{C}$。热量以多大的功率流出？`,
      ),
      answer: fq(H),
      unit: "W",
      mistakes: [
        {
          value: fq((c.k * 4 * Math.PI * a * a * dT) / (b - a)),
          why: t(
            "The area grows as $r^{2}$; using the inner area alone underestimates the flow.",
            "面积按 $r^{2}$ 增大；只用内表面积会低估热流。",
          ),
        },
        {
          value: fq((4 * Math.PI * c.k * a * b * dT) / (b - a) / 100),
          why: t("Put the radii in metres.", "半径要用米。"),
        },
        {
          value: fq((4 * Math.PI * c.k * b * dT) / Math.log(b / a)),
          why: t(
            "For a sphere integrate $\\frac{dr}{r^{2}}$; the logarithm belongs to a cylinder.",
            "球面要积分 $\\frac{dr}{r^{2}}$；对数属于圆柱面。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `In metres $r_1 = ${r2(a)}$ and $r_2 = ${r2(b)}$, so $\\frac{r_1r_2}{r_2 - r_1} = \\frac{${r2(a)} \\times ${r2(b)}}{${r2(b - a)}} \\approx ${sh((a * b) / (b - a))}\\ \\mathrm{m}$.\n\n$H = 4\\pi \\times ${c.k} \\times ${sh((a * b) / (b - a))} \\times ${dT} \\approx ${qty(fq(H), "W")}$.`,
          `以米为单位，$r_1 = ${r2(a)}$，$r_2 = ${r2(b)}$，所以 $\\frac{r_1r_2}{r_2 - r_1} = \\frac{${r2(a)} \\times ${r2(b)}}{${r2(b - a)}} \\approx ${sh((a * b) / (b - a))}\\ \\mathrm{m}$。\n\n$H = 4\\pi \\times ${c.k} \\times ${sh((a * b) / (b - a))} \\times ${dT} \\approx ${qty(fq(H), "W")}$。`,
        ),
        t(
          `The flow lies between the slab estimates with the inner and the outer area, $${sh((c.k * 4 * Math.PI * a * a * dT) / (b - a))}\\ \\mathrm{W}$ and $${sh((c.k * 4 * Math.PI * b * b * dT) / (b - a))}\\ \\mathrm{W}$. ✓`,
          `热流介于分别用内表面积和外表面积按平板估算的 $${sh((c.k * 4 * Math.PI * a * a * dT) / (b - a))}\\ \\mathrm{W}$ 与 $${sh((c.k * 4 * Math.PI * b * b * dT) / (b - a))}\\ \\mathrm{W}$ 之间。✓`,
        ),
      ),
    };
  },
});

const pipeRadius = quantityKP({
  id: "insulation-radius-for-a-heat-loss",
  title: t("The thickness of lagging for a given heat loss", "达到给定散热功率所需的保温层厚度"),
  explanation: t(
    `${radial.en}
for a cylinder $H = \\frac{2\\pi kL(T_1 - T_2)}{\\ln(r_2/r_1)}$. To keep the loss down to $H$, solve for the outer radius:
$$\\ln\\frac{r_2}{r_1} = \\frac{2\\pi kL(T_1 - T_2)}{H}, \\qquad r_2 = r_1\\,e^{2\\pi kL(T_1 - T_2)/H}.$$
Because the loss falls only as the logarithm of the radius, each extra centimetre of lagging saves less than the one before.

> **Watch out.** The answer asked for is the **thickness**, $r_2 - r_1$, not the outer radius. Undo the natural logarithm with $e^{x}$.`,
    `${radial["zh-CN"]}
对圆柱面 $H = \\frac{2\\pi kL(T_1 - T_2)}{\\ln(r_2/r_1)}$。要把散热限制在 $H$，解出外半径：
$$\\ln\\frac{r_2}{r_1} = \\frac{2\\pi kL(T_1 - T_2)}{H}, \\qquad r_2 = r_1\\,e^{2\\pi kL(T_1 - T_2)/H}$$
由于散热只随半径的对数减小，保温层每多加一厘米，节省的热量都比前一厘米少。

> **注意。** 题目要求的是**厚度** $r_2 - r_1$，不是外半径。用 $e^{x}$ 消去自然对数。`,
  ),
  cases: pipeCases,
  make(c) {
    const dT = c.T1 - c.T2;
    const x = (2 * Math.PI * c.k * c.L * dT) / c.H;
    const r2o = c.r1 * Math.exp(x);
    return {
      prompt: ask(
        `A pipe $${c.L}\\ \\mathrm{m}$ long has outer radius $${c.r1}\\ \\mathrm{cm}$ and surface temperature $${c.T1}\\ ^\\circ\\mathrm{C}$. It is to be lagged with insulation ($k = ${c.k}\\ \\mathrm{W/(m \\cdot K)}$) whose outer surface will be at $${c.T2}\\ ^\\circ\\mathrm{C}$, so that it loses only $${c.H}\\ \\mathrm{W}$. How thick must the lagging be?`,
        `一根长 $${c.L}\\ \\mathrm{m}$ 的管道外半径为 $${c.r1}\\ \\mathrm{cm}$，表面温度为 $${c.T1}\\ ^\\circ\\mathrm{C}$。要给它包上保温层（$k = ${c.k}\\ \\mathrm{W/(m \\cdot K)}$），保温层外表面温度为 $${c.T2}\\ ^\\circ\\mathrm{C}$，使散热功率只有 $${c.H}\\ \\mathrm{W}$。保温层要多厚？`,
      ),
      answer: fq(r2o - c.r1),
      unit: "cm",
      mistakes: [
        {
          value: fq(r2o),
          why: t("That is the outer radius; the thickness is $r_2 - r_1$.", "这是外半径；厚度是 $r_2 - r_1$。"),
        },
        {
          value: fq((c.k * 2 * Math.PI * c.r1 * 0.01 * c.L * dT * 100) / c.H),
          why: t(
            "The slab formula ignores the growing area; use the logarithm of the radii.",
            "平板公式忽略了面积的增大；要用半径之比的对数。",
          ),
        },
        {
          value: fq(c.r1 * x),
          why: t("$x$ is $\\ln\\frac{r_2}{r_1}$; undo it with $e^{x}$.", "$x$ 是 $\\ln\\frac{r_2}{r_1}$，要用 $e^{x}$ 消去。"),
        },
      ],
      solution: withCheck(
        t(
          `$\\ln\\frac{r_2}{r_1} = \\frac{2\\pi kL\\Delta T}{H} = \\frac{2\\pi \\times ${c.k} \\times ${c.L} \\times ${dT}}{${c.H}} \\approx ${sh(x)}$, so $r_2 = ${c.r1}\\,e^{${sh(x)}} \\approx ${sh(r2o)}\\ \\mathrm{cm}$.\n\nThe thickness is $r_2 - r_1 \\approx ${sh(r2o)} - ${c.r1} \\approx ${qty(fq(r2o - c.r1), "cm")}$.`,
          `$\\ln\\frac{r_2}{r_1} = \\frac{2\\pi kL\\Delta T}{H} = \\frac{2\\pi \\times ${c.k} \\times ${c.L} \\times ${dT}}{${c.H}} \\approx ${sh(x)}$，所以 $r_2 = ${c.r1}\\,e^{${sh(x)}} \\approx ${sh(r2o)}\\ \\mathrm{cm}$。\n\n厚度为 $r_2 - r_1 \\approx ${sh(r2o)} - ${c.r1} \\approx ${qty(fq(r2o - c.r1), "cm")}$。`,
        ),
        t(
          `Forward: $\\frac{2\\pi \\times ${c.k} \\times ${c.L} \\times ${dT}}{\\ln(${sh(r2o)}/${c.r1})} \\approx ${sh((2 * Math.PI * c.k * c.L * dT) / Math.log(r2o / c.r1))}\\ \\mathrm{W}$. ✓`,
          `正向验算：$\\frac{2\\pi \\times ${c.k} \\times ${c.L} \\times ${dT}}{\\ln(${sh(r2o)}/${c.r1})} \\approx ${sh((2 * Math.PI * c.k * c.L * dT) / Math.log(r2o / c.r1))}\\ \\mathrm{W}$。✓`,
        ),
      ),
    };
  },
});

/** conductionThroughPipesAndShells is the topic of steady heat flow outwards through cylindrical and spherical layers. */
export const conductionThroughPipesAndShells: TopicDef = {
  id: "conduction-through-pipes-and-shells",
  title: t("Conduction Through Pipes and Shells", "通过管壁和球壳的热传导"),
  summary: t(
    "Integrate Fourier's law over growing areas: heat flow through a pipe's lagging and a spherical shell, and the lagging needed for a given loss.",
    "在不断增大的面积上对傅里叶定律积分：通过管道保温层和球壳的热流，以及达到给定散热所需的保温层。",
  ),
  strand: "thermal",
  prerequisites: ["heat-conduction"],
  encompasses: [],
  intro: t(
    "Hot-water pipes, steam lines and spherical tanks lose heat outwards through their insulation, across areas that grow with the radius. The flat-slab law no longer applies directly; instead the same heat current passes every layer, and integrating Fourier's law gives a logarithm for a cylinder and a difference of reciprocals for a sphere.",
    "热水管、蒸汽管道和球形罐通过保温层向外散热，经过的面积随半径增大。平板定律不能直接套用；同样的热流穿过每一层，对傅里叶定律积分，圆柱面得到对数，球面得到倒数之差。",
  ),
  knowledgePoints: [pipeFlow, sphereFlow, pipeRadius],
};

// Tipping or sliding

/** crateFigure draws a crate w wide and h tall on the floor, pushed horizontally at height y, to scale. */
const crateFigure = (w: number, h: number, y: number) => {
  const s = Math.min(150 / w, 130 / h);
  const [x0, yb] = [90, 165];
  const [W, H] = [w * s, h * s];
  const yp = yb - y * s;
  const body = [
    ground(20, 290, yb),
    `<rect class="accent" x="${x0}" y="${r2(yb - H)}" width="${r2(W)}" height="${r2(H)}"/>`,
    arrow(x0 - 55, yp, x0, yp),
    label(x0 - 34, yp - 7, "P"),
    `<circle cx="${r2(x0 + W)}" cy="${yb}" r="3" fill="currentColor"/>`,
    label(x0 + W + 8, yb - 6, "O", "start"),
    `<path d="M${r2(x0 + W + 22)} ${yb} V${r2(yb - H)}" stroke-width="1"/>`,
    label(x0 + W + 28, yb - H / 2 + 4, "h", "start"),
    `<path d="M${x0 - 10} ${yb} V${r2(yp)}" stroke-width="1" stroke-dasharray="3 3"/>`,
    label(x0 - 14, (yb + yp) / 2 + 14, "y", "end"),
    `<path d="M${x0} ${r2(yb - H - 12)} H${r2(x0 + W)}" stroke-width="1"/>`,
    label(x0 + W / 2, yb - H - 17, "w"),
    `<circle cx="${r2(x0 + W / 2)}" cy="${r2(yb - H / 2)}" r="2.5" fill="currentColor"/>`,
    arrow(x0 + W / 2, yb - H / 2, x0 + W / 2, yb - H / 2 + 32, "result"),
    label(x0 + W / 2 + 10, yb - H / 2 + 30, "mg", "start"),
  ].join("");
  return fig(
    svg(300, 185, body),
    "A uniform crate of width w and height h stands on the floor. A horizontal push P acts on its left face at height y; its weight mg acts at its centre; O is its lower right edge.",
    "宽 w、高 h 的均匀木箱立在地面上。水平推力 P 作用在左侧面高 y 处；重力 mg 作用在中心；O 是它右下方的棱。",
  );
};

/** CrateCase is a crate of mass m kg, w by h metres, pushed at height y m, on a floor with static friction coefficient mu. */
interface CrateCase {
  readonly m: number;
  readonly w: number;
  readonly h: number;
  readonly y: number;
  readonly mu: number;
}

const crateCases: readonly CrateCase[] = [
  { m: 40, w: 0.6, h: 1.2, y: 1.2, mu: 0.4 },
  { m: 25, w: 0.5, h: 0.8, y: 0.7, mu: 0.5 },
  { m: 60, w: 0.8, h: 1.5, y: 1.4, mu: 0.35 },
  { m: 15, w: 0.4, h: 0.6, y: 0.6, mu: 0.45 },
  { m: 80, w: 1, h: 2, y: 1.8, mu: 0.3 },
  { m: 30, w: 0.45, h: 1, y: 0.9, mu: 0.4 },
  { m: 50, w: 0.7, h: 1.1, y: 1.1, mu: 0.55 },
  { m: 120, w: 1.2, h: 2.2, y: 2, mu: 0.4 },
  { m: 20, w: 0.3, h: 0.9, y: 0.8, mu: 0.25 },
  { m: 45, w: 0.9, h: 1.3, y: 1.2, mu: 0.6 },
  { m: 70, w: 0.6, h: 1.6, y: 1.5, mu: 0.3 },
  { m: 10, w: 0.35, h: 0.5, y: 0.45, mu: 0.5 },
];

const tipIdea = t(
  `As a push grows, the floor's normal force shifts towards the far edge $O$ of the crate. At the moment of tipping the whole normal force and the friction act at $O$, so taking torques about $O$ leaves only the push and the weight:
$$Py = mg\\,\\frac{w}{2}.$$`,
  `推力增大时，地面的支持力向木箱远端的棱 $O$ 移动。在刚要翻倒时，全部支持力和摩擦力都作用在 $O$ 处，所以对 $O$ 取力矩，只剩下推力与重力：
$$Py = mg\\,\\frac{w}{2}$$`,
);

const tipPush = quantityKP({
  id: "push-to-tip-a-crate",
  title: t("The push that tips a crate", "使木箱翻倒的推力"),
  explanation: t(
    `${tipIdea.en}
So a crate held from sliding tips when $P = \\frac{mgw}{2y}$: push higher and it tips with less force; a wide, low crate needs more.

> **Watch out.** The weight acts at the centre, half the width from $O$, so its lever arm is $\\frac{w}{2}$, not $w$. The push's lever arm is its height above the floor, not the crate's height.`,
    `${tipIdea["zh-CN"]}
所以不会滑动的木箱在 $P = \\frac{mgw}{2y}$ 时翻倒：推得越高，翻倒所需的力越小；又宽又矮的木箱需要更大的力。

> **注意。** 重力作用在中心，距 $O$ 半个宽度，所以力臂是 $\\frac{w}{2}$，不是 $w$。推力的力臂是它离地面的高度，不是木箱的高度。`,
  ),
  cases: crateCases,
  figure: (c) => crateFigure(c.w, c.h, c.y),
  make(c) {
    const P = (c.m * g * c.w) / (2 * c.y);
    return {
      prompt: ask(
        `A uniform crate of mass $${c.m}\\ \\mathrm{kg}$, $${c.w}\\ \\mathrm{m}$ wide and $${c.h}\\ \\mathrm{m}$ tall, stands on a floor rough enough that it cannot slide. A horizontal push is applied to one face at a height of $${c.y}\\ \\mathrm{m}$. What push makes it just begin to tip?`,
        `质量为 $${c.m}\\ \\mathrm{kg}$、宽 $${c.w}\\ \\mathrm{m}$、高 $${c.h}\\ \\mathrm{m}$ 的均匀木箱立在足够粗糙、不会滑动的地面上。在一个侧面离地 $${c.y}\\ \\mathrm{m}$ 处施加水平推力。多大的推力使它刚好开始翻倒？`,
        takeG,
      ),
      answer: fq(P),
      unit: "N",
      mistakes: [
        {
          value: fq((c.m * g * c.w) / c.y),
          why: t(
            "The weight acts at the centre: its lever arm about the edge is $\\frac{w}{2}$.",
            "重力作用在中心：它对棱的力臂是 $\\frac{w}{2}$。",
          ),
        },
        {
          value: fq((c.m * g * c.w) / (2 * c.h)),
          why: t("The push acts at height $y$, not at the top of the crate.", "推力作用在高 $y$ 处，不是箱顶。"),
        },
        {
          value: fq((c.m * g * c.y) / (2 * c.w)),
          why: t("Torque is force times its own lever arm: $Py = mg\\frac{w}{2}$.", "力矩是力乘以它自己的力臂：$Py = mg\\frac{w}{2}$。"),
        },
      ],
      solution: withCheck(
        t(
          `About the far lower edge $O$, the weight $mg = ${sh(c.m * g)}\\ \\mathrm{N}$ has lever arm $\\frac{w}{2} = ${r2(c.w / 2)}\\ \\mathrm{m}$ and the push has lever arm $y = ${c.y}\\ \\mathrm{m}$; the floor's forces act at $O$ itself.\n\n$P = \\frac{mgw}{2y} = \\frac{${sh(c.m * g)} \\times ${r2(c.w / 2)}}{${c.y}} \\approx ${qty(fq(P), "N")}$.`,
          `对远端下棱 $O$，重力 $mg = ${sh(c.m * g)}\\ \\mathrm{N}$ 的力臂为 $\\frac{w}{2} = ${r2(c.w / 2)}\\ \\mathrm{m}$，推力的力臂为 $y = ${c.y}\\ \\mathrm{m}$；地面的力作用在 $O$ 处。\n\n$P = \\frac{mgw}{2y} = \\frac{${sh(c.m * g)} \\times ${r2(c.w / 2)}}{${c.y}} \\approx ${qty(fq(P), "N")}$。`,
        ),
        t(
          `Torques about $O$: $${sh(P)} \\times ${c.y} \\approx ${sh(P * c.y)}$ and $${sh(c.m * g)} \\times ${r2(c.w / 2)} \\approx ${sh((c.m * g * c.w) / 2)}\\ \\mathrm{N \\cdot m}$, equal. ✓`,
          `对 $O$ 的力矩：$${sh(P)} \\times ${c.y} \\approx ${sh(P * c.y)}$ 与 $${sh(c.m * g)} \\times ${r2(c.w / 2)} \\approx ${sh((c.m * g * c.w) / 2)}\\ \\mathrm{N \\cdot m}$，相等。✓`,
        ),
      ),
    };
  },
});

const tipHeight = quantityKP({
  id: "highest-push-that-slides-a-crate-without-tipping",
  title: t("How high to push a crate so that it slides without tipping", "推木箱使其滑动而不翻倒的最高位置"),
  explanation: t(
    `${tipIdea.en}
The crate starts to slide when the push reaches the greatest static friction, $P = \\mu mg$. It slides before it tips if at that push the torque about $O$ is still too small to tip it: $\\mu mg\\,y < mg\\frac{w}{2}$. So the highest point at which you can push and still slide it is
$$y_{\\max} = \\frac{w}{2\\mu}.$$
The mass cancels: on a slippery floor you may push high; on a grippy floor you must push low.

> **Watch out.** Pushing harder does not help once the crate is about to slide: the friction can rise no further, so the push at the moment of sliding is $\\mu mg$, whatever the height. If $\\frac{w}{2\\mu}$ is taller than the crate, it slides wherever you push.`,
    `${tipIdea["zh-CN"]}
推力达到最大静摩擦力 $P = \\mu mg$ 时木箱开始滑动。如果此时对 $O$ 的力矩仍不足以使它翻倒，即 $\\mu mg\\,y < mg\\frac{w}{2}$，它就会先滑动。所以能推动它滑动的最高位置是
$$y_{\\max} = \\frac{w}{2\\mu}$$
质量约去了：地面滑时可以推得高些；地面涩时必须推得低些。

> **注意。** 木箱将要滑动时，用更大的力推也无济于事：摩擦力不能再增大，所以开始滑动时的推力就是 $\\mu mg$，与高度无关。如果 $\\frac{w}{2\\mu}$ 比木箱还高，推哪里它都会滑动。`,
  ),
  cases: crateCases,
  make(c) {
    const y = c.w / (2 * c.mu);
    return {
      prompt: ask(
        `A uniform crate of mass $${c.m}\\ \\mathrm{kg}$, $${c.w}\\ \\mathrm{m}$ wide and $${c.h}\\ \\mathrm{m}$ tall, stands on a floor with coefficient of static friction $\\mu_s = ${c.mu}$. It is pushed horizontally on one face. What is the greatest height, in centimetres, at which the push will make it slide rather than tip?`,
        `质量为 $${c.m}\\ \\mathrm{kg}$、宽 $${c.w}\\ \\mathrm{m}$、高 $${c.h}\\ \\mathrm{m}$ 的均匀木箱立在静摩擦因数 $\\mu_s = ${c.mu}$ 的地面上。在一个侧面施加水平推力。推力作用点最高在离地多少厘米处，木箱会滑动而不是翻倒？`,
      ),
      answer: fq((y * 100) / 1),
      unit: "cm",
      mistakes: [
        {
          value: fq((c.w / c.mu) * 100),
          why: t("The weight's lever arm about the edge is $\\frac{w}{2}$.", "重力对棱的力臂是 $\\frac{w}{2}$。"),
        },
        {
          value: fq(((c.mu * c.w) / 2) * 100),
          why: t(
            "From $\\mu mg\\,y = mg\\frac{w}{2}$, $\\mu$ divides: $y = \\frac{w}{2\\mu}$.",
            "由 $\\mu mg\\,y = mg\\frac{w}{2}$，$\\mu$ 在分母：$y = \\frac{w}{2\\mu}$。",
          ),
        },
        {
          value: fq(c.h * 50),
          why: t("The answer depends on the friction and the width, not on half the height.", "结果取决于摩擦和宽度，而不是高度的一半。"),
        },
      ],
      solution: withCheck(
        t(
          `The crate slides when $P = \\mu mg$. At that push it must not yet tip: $\\mu mg\\,y \\le mg\\frac{w}{2}$, so $y \\le \\frac{w}{2\\mu}$.\n\n$y_{\\max} = \\frac{${c.w}}{2 \\times ${c.mu}} \\approx ${sh(y)}\\ \\mathrm{m} = ${qty(fq(y * 100), "cm")}$, less than the crate's height of $${c.h}\\ \\mathrm{m}$.`,
          `木箱在 $P = \\mu mg$ 时滑动。此时它还不能翻倒：$\\mu mg\\,y \\le mg\\frac{w}{2}$，所以 $y \\le \\frac{w}{2\\mu}$。\n\n$y_{\\max} = \\frac{${c.w}}{2 \\times ${c.mu}} \\approx ${sh(y)}\\ \\mathrm{m} = ${qty(fq(y * 100), "cm")}$，小于木箱的高度 $${c.h}\\ \\mathrm{m}$。`,
        ),
        t(
          `At that height the push $\\mu mg = ${sh(c.mu * c.m * g)}\\ \\mathrm{N}$ gives a torque $${sh(c.mu * c.m * g * y)}\\ \\mathrm{N \\cdot m}$ about $O$, just equal to the weight's $${sh((c.m * g * c.w) / 2)}\\ \\mathrm{N \\cdot m}$. ✓`,
          `在该高度，推力 $\\mu mg = ${sh(c.mu * c.m * g)}\\ \\mathrm{N}$ 对 $O$ 的力矩为 $${sh(c.mu * c.m * g * y)}\\ \\mathrm{N \\cdot m}$，恰好等于重力的 $${sh((c.m * g * c.w) / 2)}\\ \\mathrm{N \\cdot m}$。✓`,
        ),
      ),
    };
  },
});

/** slopeFigure draws a block w wide and h tall on a slope at angle th, to scale. */
const slopeFigure = (w: number, h: number, th: number) => {
  const s = Math.min(70 / w, 90 / h);
  const a = deg(th);
  const [x0, y0] = [30, 170];
  const L = 250;
  const [ex, ey] = [x0 + L * Math.cos(a), y0 - L * Math.sin(a)];
  const along = (d: number, up: number) => [x0 + d * Math.cos(a) - up * Math.sin(a), y0 - d * Math.sin(a) - up * Math.cos(a)];
  const d0 = L * 0.4;
  const pts = [along(d0, 0), along(d0 + w * s, 0), along(d0 + w * s, h * s), along(d0, h * s)];
  const body = [
    `<path d="M${x0} ${y0} H${r2(ex)} L${r2(ex)} ${r2(ey)} Z"/>`,
    `<path class="accent" d="M${pts.map((p) => `${r2(p[0] as number)} ${r2(p[1] as number)}`).join(" L")} Z"/>`,
    label(x0 + 48, y0 - 6, "θ", "start"),
    label(...(along(d0 + (w * s) / 2, -14) as [number, number]), "w"),
    label(...(along(d0 - 12, (h * s) / 2) as [number, number]), "h"),
  ].join("");
  return fig(
    svg(300, 185, body),
    "A uniform block of width w along the slope and height h stands on a plane inclined at angle θ.",
    "沿斜面方向宽为 w、高为 h 的均匀木块立在倾角为 θ 的斜面上。",
  );
};

const slopeTip = quantityKP({
  id: "angle-at-which-a-block-tips-or-slides",
  title: t("The angle at which a block on a tilting plane tips or slides", "倾斜平面上的木块翻倒或滑动的角度"),
  explanation: t(
    `A uniform block stands on a plank whose slope is raised slowly. Two things can happen first.

- It **slides** when the component of its weight along the slope beats the greatest friction: $\\tan\\theta = \\mu_s$.
- It **tips** about its lower edge when the vertical line through its centre passes outside that edge, which happens when $\\tan\\theta = \\frac{w}{h}$, the width along the slope over the height.

Whichever angle is smaller comes first. A tall, narrow block on a rough plank tips; a squat one on a smooth plank slides.

> **Watch out.** The tipping condition compares the **whole** width with the height: the centre sits at $\\frac{w}{2}$ and $\\frac{h}{2}$, and the halves cancel. Raising the slope to the larger angle is never needed: the block has gone at the smaller one.`,
    `均匀木块立在木板上，木板的倾角缓慢增大。可能先发生两种情况之一。

- 当重力沿斜面的分力超过最大静摩擦力时它**滑动**：$\\tan\\theta = \\mu_s$。
- 当通过重心的竖直线越过下方的棱时它绕该棱**翻倒**，这发生在 $\\tan\\theta = \\frac{w}{h}$ 时，即沿斜面的宽度与高度之比。

哪个角度小，哪种情况先发生。粗糙木板上又高又窄的木块会翻倒；光滑木板上又矮又宽的木块会滑动。

> **注意。** 翻倒条件比较的是**整个**宽度与高度：重心位于 $\\frac{w}{2}$ 与 $\\frac{h}{2}$ 处，两个一半约去了。不必把斜面抬到较大的角度：木块在较小的角度就已经滑动或翻倒了。`,
  ),
  cases: crateCases,
  figure: (c) => slopeFigure(c.w, c.h, Math.min(Math.atan(c.w / c.h), Math.atan(c.mu)) * (180 / Math.PI)),
  make(c) {
    const tip = (Math.atan(c.w / c.h) * 180) / Math.PI;
    const slide = (Math.atan(c.mu) * 180) / Math.PI;
    const first = Math.min(tip, slide);
    const which = tip < slide ? t("tips", "翻倒") : t("slides", "滑动");
    return {
      prompt: ask(
        `A uniform block, $${c.w}\\ \\mathrm{m}$ wide along the slope and $${c.h}\\ \\mathrm{m}$ tall, stands on a plank with coefficient of static friction $\\mu_s = ${c.mu}$. The plank is tilted slowly. At what angle does the block first move, by tipping or by sliding?`,
        `一块均匀木块沿斜面方向宽 $${c.w}\\ \\mathrm{m}$、高 $${c.h}\\ \\mathrm{m}$，立在静摩擦因数为 $\\mu_s = ${c.mu}$ 的木板上。木板缓慢倾斜。木块在多大角度时首先开始运动（翻倒或滑动）？`,
      ),
      answer: fq(first),
      unit: "°",
      mistakes: [
        {
          value: fq(Math.max(tip, slide)),
          why: t("The block goes at the smaller of the two angles.", "木块在两个角度中较小的那个就开始运动。"),
        },
        {
          value: fq((Math.atan(c.h / c.w) * 180) / Math.PI),
          why: t(
            "It tips when $\\tan\\theta = \\frac{w}{h}$, width over height.",
            "翻倒条件是 $\\tan\\theta = \\frac{w}{h}$，宽度比高度。",
          ),
        },
        {
          value: fq((Math.atan(c.w / (2 * c.h)) * 180) / Math.PI),
          why: t("The centre is at half the width and half the height; the halves cancel.", "重心在宽度一半、高度一半处，两个一半约去了。"),
        },
      ],
      solution: withCheck(
        t(
          `Sliding needs $\\tan\\theta = \\mu_s = ${c.mu}$, so $\\theta = ${sh(slide)}^\\circ$. Tipping needs $\\tan\\theta = \\frac{w}{h} = \\frac{${c.w}}{${c.h}}$, so $\\theta = ${sh(tip)}^\\circ$.\n\nThe smaller comes first: the block ${which.en} at $${qty(fq(first), "°")}$.`,
          `滑动需要 $\\tan\\theta = \\mu_s = ${c.mu}$，即 $\\theta = ${sh(slide)}^\\circ$。翻倒需要 $\\tan\\theta = \\frac{w}{h} = \\frac{${c.w}}{${c.h}}$，即 $\\theta = ${sh(tip)}^\\circ$。\n\n较小的先发生：木块在 $${qty(fq(first), "°")}$ 时${which["zh-CN"]}。`,
        ),
        t(
          `At $${sh(first)}^\\circ$, $\\tan\\theta \\approx ${sh(Math.tan(deg(first)))}$, which reaches one of $\\mu_s = ${c.mu}$ and $\\frac{w}{h} \\approx ${sh(c.w / c.h)}$ and does not exceed the other. ✓`,
          `在 $${sh(first)}^\\circ$ 时，$\\tan\\theta \\approx ${sh(Math.tan(deg(first)))}$，它达到 $\\mu_s = ${c.mu}$ 与 $\\frac{w}{h} \\approx ${sh(c.w / c.h)}$ 中的一个，而不超过另一个。✓`,
        ),
      ),
    };
  },
});

/** tippingOrSliding is the topic of whether a block pushed or tilted tips over its edge or slides first. */
export const tippingOrSliding: TopicDef = {
  id: "tipping-or-sliding",
  title: t("Tipping or Sliding", "翻倒还是滑动"),
  summary: t(
    "Take torques about the edge a body tips over: the push that tips a crate, the highest push that slides it, and the slope at which a block first tips or slides.",
    "对物体翻倒时所绕的棱取力矩：使木箱翻倒的推力、使它滑动的最高推力位置，以及木块首先翻倒或滑动的斜面倾角。",
  ),
  strand: "mechanics",
  prerequisites: ["static-equilibrium-of-extended-bodies"],
  encompasses: [],
  intro: t(
    "Push a tall bookcase near the top and it topples; push it near the floor and it slides. Whether a body tips or slides depends on where the forces act, not only how large they are. At the point of tipping, the floor's forces gather at one edge, and torques about that edge settle the question.",
    "在高书柜的顶部推它会翻倒；在靠近地面处推它会滑动。物体翻倒还是滑动，不仅取决于力的大小，还取决于力的作用点。在刚要翻倒时，地面的力集中到一条棱上，对这条棱取力矩就能解决问题。",
  ),
  knowledgePoints: [tipPush, tipHeight, slopeTip],
};

// Equilibrium in the body and at hinges

/** armFigure draws a horizontal forearm hinged at the elbow, the biceps pulling up at d, its weight at cf and a load at D, to scale. */
const armFigure = (d: number, cf: number, D: number) => {
  const s = 220 / D;
  const [x0, y0] = [40, 100];
  const body = [
    `<path class="accent" d="M${x0} ${y0 - 5} H${r2(x0 + D * s)} V${y0 + 5} H${x0} Z"/>`,
    `<circle cx="${x0}" cy="${y0}" r="5"/>`,
    `<path d="M${x0 - 6} 30 L${x0} ${y0 - 5}" stroke-width="5" stroke-linecap="round"/>`,
    arrow(x0 + d * s, y0 - 5, x0 + d * s, y0 - 55),
    label(x0 + d * s + 6, y0 - 45, "F", "start"),
    `<circle cx="${r2(x0 + cf * s)}" cy="${y0}" r="2.5" fill="currentColor"/>`,
    arrow(x0 + cf * s, y0 + 5, x0 + cf * s, y0 + 40, "result"),
    label(x0 + cf * s + 6, y0 + 38, "W", "start"),
    `<circle cx="${r2(x0 + D * s)}" cy="${y0 + 16}" r="10"/>`,
    arrow(x0 + D * s, y0 + 26, x0 + D * s, y0 + 58, "result"),
    label(x0 + D * s - 8, y0 + 54, "mg", "end"),
    `<path d="M${x0} ${y0 + 72} H${r2(x0 + d * s)} M${x0} ${y0 + 84} H${r2(x0 + cf * s)} M${x0} ${y0 + 96} H${r2(x0 + D * s)}" stroke-width="1"/>`,
    label(x0 + (d * s) / 2, y0 + 70, "d"),
    label(x0 + cf * s + 4, y0 + 88, "c", "start"),
    label(x0 + D * s + 4, y0 + 100, "D", "start"),
    label(x0 - 6, y0 + 22, "E", "end"),
  ].join("");
  return fig(
    svg(290, 205, body),
    "A horizontal forearm hinged at the elbow E. The biceps pulls straight up with force F at distance d from the elbow; the forearm's weight W acts at distance c; a ball of weight mg is held in the hand at distance D.",
    "前臂水平，在肘关节 E 处转动。肱二头肌在距肘 d 处竖直向上拉，拉力为 F；前臂的重力 W 作用在距肘 c 处；手中握着重 mg 的球，距肘 D。",
  );
};

/** ArmCase is a forearm with the biceps at d cm, its weight Wf N at cf cm, and a ball of m kg at D cm from the elbow. */
interface ArmCase {
  readonly d: number;
  readonly Wf: number;
  readonly cf: number;
  readonly m: number;
  readonly D: number;
}

const armCases: readonly ArmCase[] = [
  { d: 4, Wf: 15, cf: 15, m: 5, D: 35 },
  { d: 5, Wf: 12, cf: 14, m: 3, D: 32 },
  { d: 3.5, Wf: 18, cf: 16, m: 7, D: 36 },
  { d: 4.5, Wf: 14, cf: 15, m: 2, D: 34 },
  { d: 5, Wf: 20, cf: 17, m: 10, D: 38 },
  { d: 3, Wf: 10, cf: 12, m: 1.5, D: 28 },
  { d: 4, Wf: 16, cf: 16, m: 4, D: 33 },
  { d: 6, Wf: 22, cf: 18, m: 8, D: 40 },
  { d: 3.8, Wf: 13, cf: 14, m: 6, D: 30 },
  { d: 4.2, Wf: 17, cf: 15, m: 2.5, D: 35 },
  { d: 5.5, Wf: 19, cf: 17, m: 12, D: 37 },
  { d: 3.2, Wf: 11, cf: 13, m: 1, D: 29 },
];

const armText = (c: ArmCase) =>
  t(
    `A person holds a $${c.m}\\ \\mathrm{kg}$ ball in the hand, $${c.D}\\ \\mathrm{cm}$ from the elbow, with the forearm horizontal. The biceps pulls vertically upwards on the forearm $${c.d}\\ \\mathrm{cm}$ from the elbow, and the forearm's weight of $${c.Wf}\\ \\mathrm{N}$ acts $${c.cf}\\ \\mathrm{cm}$ from the elbow.`,
    `一个人手握 $${c.m}\\ \\mathrm{kg}$ 的球，球距肘 $${c.D}\\ \\mathrm{cm}$，前臂水平。肱二头肌在距肘 $${c.d}\\ \\mathrm{cm}$ 处竖直向上拉前臂，前臂重 $${c.Wf}\\ \\mathrm{N}$，作用在距肘 $${c.cf}\\ \\mathrm{cm}$ 处。`,
  );

const armIdea = t(
  `A limb is a lever. The forearm turns about the elbow; the biceps attaches only a few centimetres from the joint, while the hand is ten times farther out. Taking torques about the elbow removes the unknown joint force:
$$F d = W c + mg D.$$`,
  `肢体就是杠杆。前臂绕肘转动；肱二头肌附着在离关节只有几厘米处，而手在十倍远的地方。对肘取力矩，就消去了未知的关节力：
$$F d = W c + mg D$$`,
);

const biceps = quantityKP({
  id: "muscle-force-holding-a-load",
  title: t("The force of the biceps holding a load", "肱二头肌托住重物的力"),
  explanation: t(
    `${armIdea.en}
Because $d$ is so much smaller than $D$, the muscle pulls with many times the weight it holds: the price of a hand that moves fast and far.

> **Watch out.** Include the forearm's own weight with its own lever arm. Take torques about the elbow, where the unknown joint force has no lever arm; a force balance alone has two unknowns.`,
    `${armIdea["zh-CN"]}
由于 $d$ 比 $D$ 小得多，肌肉的拉力是所托重量的许多倍：这是手能又快又远地移动所付出的代价。

> **注意。** 要算上前臂自身的重力及其力臂。对肘取力矩，未知的关节力力臂为零；只用力的平衡会有两个未知量。`,
  ),
  cases: armCases,
  figure: (c) => armFigure(c.d, c.cf, c.D),
  make(c) {
    const F = (c.Wf * c.cf + c.m * g * c.D) / c.d;
    return {
      prompt: ask(`${armText(c).en} What force does the biceps exert?`, `${armText(c)["zh-CN"]}肱二头肌的拉力是多少？`, takeG),
      answer: fq(F),
      unit: "N",
      mistakes: [
        {
          value: fq((c.m * g * c.D) / c.d),
          why: t("Include the forearm's own weight and its torque.", "要算上前臂自身重力及其力矩。"),
        },
        {
          value: fq(c.m * g + c.Wf),
          why: t("The muscle is close to the elbow: balance torques, not just forces.", "肌肉离肘很近：要平衡力矩，而不只是力。"),
        },
        {
          value: fq((c.Wf * c.cf + c.m * c.D) / c.d),
          why: t("The ball's weight is $mg$, not its mass.", "球的重力是 $mg$，不是它的质量。"),
        },
      ],
      solution: withCheck(
        t(
          `Torques about the elbow: the forearm gives $${c.Wf} \\times ${c.cf} = ${sh(c.Wf * c.cf)}\\ \\mathrm{N \\cdot cm}$ and the ball $${sh(c.m * g)} \\times ${c.D} = ${sh(c.m * g * c.D)}\\ \\mathrm{N \\cdot cm}$, both clockwise.\n\n$F = \\frac{${sh(c.Wf * c.cf)} + ${sh(c.m * g * c.D)}}{${c.d}} \\approx ${qty(fq(F), "N")}$.`,
          `对肘的力矩：前臂为 $${c.Wf} \\times ${c.cf} = ${sh(c.Wf * c.cf)}\\ \\mathrm{N \\cdot cm}$，球为 $${sh(c.m * g)} \\times ${c.D} = ${sh(c.m * g * c.D)}\\ \\mathrm{N \\cdot cm}$，都是顺时针方向。\n\n$F = \\frac{${sh(c.Wf * c.cf)} + ${sh(c.m * g * c.D)}}{${c.d}} \\approx ${qty(fq(F), "N")}$。`,
        ),
        t(
          `The muscle pulls about $${sh(F / (c.m * g + c.Wf))}$ times the total weight it supports, roughly $\\frac{D}{d}$ as the lever predicts. ✓`,
          `肌肉的拉力约为所支撑总重的 $${sh(F / (c.m * g + c.Wf))}$ 倍，大致等于杠杆所预言的 $\\frac{D}{d}$。✓`,
        ),
      ),
    };
  },
});

const elbow = quantityKP({
  id: "force-at-the-elbow-joint",
  title: t("The force on the elbow joint", "肘关节受到的力"),
  explanation: t(
    `${armIdea.en}
Once the muscle force is known, the force balance gives the joint force. With all the forces vertical,
$$F_{\\text{joint}} = F - W - mg,$$
pushing **down** on the forearm: the upper arm bone presses on it, since the muscle pulls up harder than the weights pull down.

> **Watch out.** The joint force is not the weight held: it is nearly as large as the huge muscle force. Find $F$ from torques first, then balance forces.`,
    `${armIdea["zh-CN"]}
求出肌肉的拉力后，由力的平衡得出关节力。所有力都在竖直方向，
$$F_{\\text{关节}} = F - W - mg$$
方向**向下**作用在前臂上：肌肉向上的拉力比重力大，所以上臂骨压在前臂上。

> **注意。** 关节力不是所托的重量：它几乎和很大的肌肉拉力一样大。先由力矩求 $F$，再用力的平衡。`,
  ),
  cases: armCases,
  figure: (c) => armFigure(c.d, c.cf, c.D),
  make(c) {
    const F = (c.Wf * c.cf + c.m * g * c.D) / c.d;
    const J = F - c.Wf - c.m * g;
    return {
      prompt: ask(
        `${armText(c).en} What is the magnitude of the force the upper arm exerts on the forearm at the elbow?`,
        `${armText(c)["zh-CN"]}上臂在肘关节处对前臂的作用力有多大？`,
        takeG,
      ),
      answer: fq(J),
      unit: "N",
      mistakes: [
        {
          value: fq(F + c.Wf + c.m * g),
          why: t(
            "The muscle pulls up and the weights pull down: the joint makes up the difference.",
            "肌肉向上拉，重力向下：关节力补足它们的差。",
          ),
        },
        {
          value: fq(c.Wf + c.m * g),
          why: t("The muscle's large pull must be balanced too.", "肌肉的大拉力也要被平衡。"),
        },
        {
          value: fq((c.m * g * c.D) / c.d - c.m * g),
          why: t("Include the forearm's weight in both the torque and the force balance.", "在力矩和力的平衡中都要算上前臂的重力。"),
        },
      ],
      solution: withCheck(
        t(
          `Torques about the elbow give the muscle force: $F = \\frac{${c.Wf} \\times ${c.cf} + ${sh(c.m * g)} \\times ${c.D}}{${c.d}} \\approx ${sh(F)}\\ \\mathrm{N}$ upwards.\n\nVertical balance: $F_{\\text{joint}} = ${sh(F)} - ${c.Wf} - ${sh(c.m * g)} \\approx ${qty(fq(J), "N")}$, pushing down on the forearm.`,
          `对肘取力矩得肌肉拉力：$F = \\frac{${c.Wf} \\times ${c.cf} + ${sh(c.m * g)} \\times ${c.D}}{${c.d}} \\approx ${sh(F)}\\ \\mathrm{N}$，向上。\n\n竖直方向平衡：$F_{\\text{关节}} = ${sh(F)} - ${c.Wf} - ${sh(c.m * g)} \\approx ${qty(fq(J), "N")}$，向下压在前臂上。`,
        ),
        t(
          `Torques about the hand instead: the joint force times $${c.D}\\ \\mathrm{cm}$, $${sh(J * c.D)}$, plus the forearm's $${c.Wf} \\times ${c.D - c.cf}$, equals the muscle's $${sh(F)} \\times ${c.D - c.d}$, both about $${sh(F * (c.D - c.d))}\\ \\mathrm{N \\cdot cm}$. ✓`,
          `改对手取力矩：关节力乘以 $${c.D}\\ \\mathrm{cm}$ 得 $${sh(J * c.D)}$，加上前臂的 $${c.Wf} \\times ${c.D - c.cf}$，等于肌肉的 $${sh(F)} \\times ${c.D - c.d}$，都约为 $${sh(F * (c.D - c.d))}\\ \\mathrm{N \\cdot cm}$。✓`,
        ),
      ),
    };
  },
});

/** doorFigure draws a door w wide hung on two hinges s apart, its weight at its centre, to scale. */
const doorFigure = (w: number, s: number, H: number) => {
  const k = Math.min(150 / w, 160 / H);
  const [x0, y0] = [60, 20];
  const [W, Hh] = [w * k, H * k];
  const top = y0 + (Hh - s * k) / 2;
  const bot = top + s * k;
  const body = [
    `<path d="M${x0 - 8} 10 V${r2(y0 + Hh + 10)}" stroke-width="3"/>`,
    `<rect class="accent" x="${x0}" y="${y0}" width="${r2(W)}" height="${r2(Hh)}"/>`,
    `<rect x="${x0 - 8}" y="${r2(top - 5)}" width="10" height="10" fill="currentColor"/>`,
    `<rect x="${x0 - 8}" y="${r2(bot - 5)}" width="10" height="10" fill="currentColor"/>`,
    label(x0 - 14, top + 4, "A", "end"),
    label(x0 - 14, bot + 4, "B", "end"),
    `<circle cx="${r2(x0 + W / 2)}" cy="${r2(y0 + Hh / 2)}" r="2.5" fill="currentColor"/>`,
    arrow(x0 + W / 2, y0 + Hh / 2, x0 + W / 2, y0 + Hh / 2 + 36, "result"),
    label(x0 + W / 2 + 8, y0 + Hh / 2 + 32, "mg", "start"),
    `<path d="M${x0} ${r2(y0 + Hh + 14)} H${r2(x0 + W)}" stroke-width="1"/>`,
    label(x0 + W / 2, y0 + Hh + 28, "w"),
    `<path d="M${r2(x0 + W + 14)} ${r2(top)} V${r2(bot)}" stroke-width="1"/>`,
    label(x0 + W + 20, (top + bot) / 2 + 4, "s", "start"),
  ].join("");
  return fig(
    svg(260, r2(y0 + Hh + 40), body),
    "A uniform door of width w hangs on two hinges, A above B, a distance s apart; its weight mg acts at its centre.",
    "宽为 w 的均匀门挂在两个铰链上，A 在 B 的上方，相距 s；门的重力 mg 作用在中心。",
  );
};

/** DoorCase is a door of m kg, w by H metres, on hinges s metres apart. */
interface DoorCase {
  readonly m: number;
  readonly w: number;
  readonly H: number;
  readonly s: number;
}

const doorCases: readonly DoorCase[] = [
  { m: 30, w: 0.9, H: 2.1, s: 1.6 },
  { m: 25, w: 0.8, H: 2, s: 1.5 },
  { m: 45, w: 1, H: 2.2, s: 1.8 },
  { m: 18, w: 0.7, H: 1.9, s: 1.2 },
  { m: 60, w: 1.2, H: 2.4, s: 2 },
  { m: 35, w: 0.85, H: 2.1, s: 1 },
  { m: 22, w: 0.75, H: 2, s: 1.4 },
  { m: 80, w: 1.5, H: 2.5, s: 2.1 },
  { m: 40, w: 0.95, H: 2.1, s: 1.7 },
  { m: 15, w: 0.6, H: 1.8, s: 0.9 },
  { m: 50, w: 1.1, H: 2.3, s: 1.9 },
  { m: 28, w: 0.9, H: 2, s: 1.1 },
];

const door = quantityKP({
  id: "horizontal-force-on-door-hinges",
  title: t("The horizontal forces on a door's hinges", "门的铰链受到的水平力"),
  explanation: t(
    `A door hangs from hinges on one edge, but its weight acts at its centre, half its width away. The weight's torque about the lower hinge must be balanced by a **horizontal** couple: the upper hinge pulls the door towards the frame and the lower one pushes it away, with equal forces $H$. About the lower hinge,
$$H s = mg\\,\\frac{w}{2}, \\qquad H = \\frac{mgw}{2s},$$
where $s$ is the distance between the hinges. The vertical support of the weight is shared between the hinges in a way statics alone cannot decide.

> **Watch out.** The lever arm of the weight is half the door's width; the lever arm of the hinge force is the spacing of the hinges, not the door's height. Hinges set close together carry larger forces.`,
    `门挂在一边的铰链上，但它的重力作用在中心，离铰链半个门宽。重力对下铰链的力矩必须由一对**水平**力来平衡：上铰链把门拉向门框，下铰链把门推离门框，两力大小都是 $H$。对下铰链取力矩：
$$H s = mg\\,\\frac{w}{2}, \\qquad H = \\frac{mgw}{2s}$$
其中 $s$ 是两铰链的间距。支撑重力的竖直力如何在两铰链间分配，仅靠静力学无法确定。

> **注意。** 重力的力臂是门宽的一半；铰链力的力臂是铰链的间距，不是门的高度。铰链装得越近，受力越大。`,
  ),
  cases: doorCases,
  figure: (c) => doorFigure(c.w, c.s, c.H),
  make(c) {
    const H = (c.m * g * c.w) / (2 * c.s);
    return {
      prompt: ask(
        `A uniform door of mass $${c.m}\\ \\mathrm{kg}$, $${c.w}\\ \\mathrm{m}$ wide and $${c.H}\\ \\mathrm{m}$ tall, hangs on two hinges $${c.s}\\ \\mathrm{m}$ apart on one vertical edge. What is the horizontal force each hinge exerts on the door?`,
        `质量为 $${c.m}\\ \\mathrm{kg}$、宽 $${c.w}\\ \\mathrm{m}$、高 $${c.H}\\ \\mathrm{m}$ 的均匀门挂在一侧竖直边上相距 $${c.s}\\ \\mathrm{m}$ 的两个铰链上。每个铰链对门的水平作用力是多大？`,
        takeG,
      ),
      answer: fq(H),
      unit: "N",
      mistakes: [
        {
          value: fq((c.m * g * c.w) / (2 * c.H)),
          why: t("The lever arm is the spacing of the hinges, not the door's height.", "力臂是铰链的间距，不是门的高度。"),
        },
        {
          value: fq((c.m * g * c.w) / c.s),
          why: t("The weight acts at the centre, $\\frac{w}{2}$ from the hinged edge.", "重力作用在中心，距铰链边 $\\frac{w}{2}$。"),
        },
        {
          value: fq((c.m * g) / 2),
          why: t(
            "That is half the weight, the vertical share; the horizontal forces come from the torque.",
            "这是重力的一半，属于竖直方向的分担；水平力来自力矩。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `The weight $mg = ${sh(c.m * g)}\\ \\mathrm{N}$ acts $\\frac{w}{2} = ${r2(c.w / 2)}\\ \\mathrm{m}$ from the hinged edge. About the lower hinge, only the upper hinge's horizontal force, with lever arm $s = ${c.s}\\ \\mathrm{m}$, can balance it.\n\n$H = \\frac{${sh(c.m * g)} \\times ${r2(c.w / 2)}}{${c.s}} \\approx ${qty(fq(H), "N")}$; the lower hinge pushes outwards with the same force, so the horizontal forces cancel.`,
          `重力 $mg = ${sh(c.m * g)}\\ \\mathrm{N}$ 作用在距铰链边 $\\frac{w}{2} = ${r2(c.w / 2)}\\ \\mathrm{m}$ 处。对下铰链取力矩，只有上铰链的水平力（力臂 $s = ${c.s}\\ \\mathrm{m}$）能平衡它。\n\n$H = \\frac{${sh(c.m * g)} \\times ${r2(c.w / 2)}}{${c.s}} \\approx ${qty(fq(H), "N")}$；下铰链以同样大小的力向外推，水平力相互抵消。`,
        ),
        t(
          `About the upper hinge instead, the lower hinge's force gives $${sh(H)} \\times ${c.s} \\approx ${sh(H * c.s)}\\ \\mathrm{N \\cdot m}$, the weight's torque $${sh((c.m * g * c.w) / 2)}\\ \\mathrm{N \\cdot m}$. ✓`,
          `改对上铰链取力矩，下铰链的力给出 $${sh(H)} \\times ${c.s} \\approx ${sh(H * c.s)}\\ \\mathrm{N \\cdot m}$，等于重力的力矩 $${sh((c.m * g * c.w) / 2)}\\ \\mathrm{N \\cdot m}$。✓`,
        ),
      ),
    };
  },
});

/** equilibriumInTheBodyAndAtHinges is the topic of the forces in muscles, joints and hinges found by balancing torques. */
export const equilibriumInTheBodyAndAtHinges: TopicDef = {
  id: "equilibrium-in-the-body-and-at-hinges",
  title: t("Equilibrium in the Body and at Hinges", "人体与铰链处的平衡"),
  summary: t(
    "Balance torques about a joint or a hinge: the biceps holding a load, the force on the elbow, and the horizontal forces on a door's hinges.",
    "对关节或铰链取力矩平衡：托住重物的肱二头肌、肘关节受到的力，以及门的铰链受到的水平力。",
  ),
  strand: "mechanics",
  prerequisites: ["static-equilibrium-of-extended-bodies"],
  encompasses: [],
  intro: t(
    "Muscles attach close to the joints they move, so they must pull far harder than the loads they hold; hinges hold a door against the torque of its own weight with forces it does not show. In both, the trick is the same: take torques about the point whose unknown force you want to remove, then balance forces.",
    "肌肉附着在离它所驱动的关节很近的地方，所以它的拉力要比所托的重物大得多；铰链用看不见的力抵抗门自身重力的力矩。两者的方法相同：对想要消去其未知力的点取力矩，再平衡力。",
  ),
  knowledgePoints: [biceps, elbow, door],
};

// Elastic energy and self-weight

/** WireCase is a wire of a material, L m long and d mm across, stretched by a load of M kg. */
interface WireCase {
  readonly mat: Material;
  readonly L: number;
  readonly d: number;
  readonly M: number;
  readonly rho: number;
}

const wireCases: readonly WireCase[] = [
  { mat: steel, L: 2, d: 1, M: 20, rho: 7800 },
  { mat: copper, L: 1.5, d: 0.8, M: 8, rho: 8900 },
  { mat: aluminium, L: 3, d: 2, M: 30, rho: 2700 },
  { mat: brass, L: 1, d: 0.5, M: 5, rho: 8500 },
  { mat: steel, L: 4, d: 1.5, M: 50, rho: 7800 },
  { mat: copper, L: 2.5, d: 1.2, M: 15, rho: 8900 },
  { mat: aluminium, L: 1.2, d: 1, M: 10, rho: 2700 },
  { mat: brass, L: 2, d: 0.9, M: 12, rho: 8500 },
  { mat: steel, L: 0.8, d: 0.6, M: 12, rho: 7800 },
  { mat: copper, L: 3.5, d: 2.5, M: 60, rho: 8900 },
  { mat: aluminium, L: 2.2, d: 1.6, M: 25, rho: 2700 },
  { mat: steel, L: 6, d: 2, M: 100, rho: 7800 },
];

const wireNote = (c: WireCase) =>
  t(` Take $Y = ${c.mat.Y}\\ \\mathrm{GPa}$ for ${c.mat.name.en}.`, `${c.mat.name["zh-CN"]}的 $Y = ${c.mat.Y}\\ \\mathrm{GPa}$。`);

const wireArea = (c: WireCase) => Math.PI * ((c.d * 1e-3) / 2) ** 2;

const wireEnergy = quantityKP({
  id: "energy-stored-in-a-stretched-wire",
  title: t("Energy stored in a stretched wire", "拉伸的金属丝储存的能量"),
  explanation: t(
    `A wire obeying Hooke's law behaves as a spring of stiffness $k = \\frac{YA}{L}$. Stretching it slowly from nothing to an extension $e$, the force rises in proportion, so the work done and the energy stored are
$$U = \\int_0^{e} kx\\,dx = \\tfrac12 F e = \\frac{F^{2}L}{2YA}.$$

> **Watch out.** The energy is $\\tfrac12 Fe$, not $Fe$: the force grows from zero. Use the cross-section $\\pi\\left(\\frac{d}{2}\\right)^{2}$ with the diameter in metres.`,
    `遵守胡克定律的金属丝相当于劲度系数 $k = \\frac{YA}{L}$ 的弹簧。从零缓慢拉伸到伸长量 $e$，力按比例增大，所以所做的功即储存的能量为
$$U = \\int_0^{e} kx\\,dx = \\tfrac12 F e = \\frac{F^{2}L}{2YA}$$

> **注意。** 能量是 $\\tfrac12 Fe$，不是 $Fe$：力是从零开始增大的。横截面积用 $\\pi\\left(\\frac{d}{2}\\right)^{2}$，直径要用米。`,
  ),
  cases: wireCases,
  make(c) {
    const F = c.M * g;
    const A = wireArea(c);
    const e = (F * c.L) / (c.mat.Y * 1e9 * A);
    const U = 0.5 * F * e;
    return {
      prompt: ask(
        `A ${c.mat.name.en} wire $${c.L}\\ \\mathrm{m}$ long and $${c.d}\\ \\mathrm{mm}$ in diameter hangs vertically, and a $${c.M}\\ \\mathrm{kg}$ load is lowered slowly onto its end. How much elastic energy does the wire then store?`,
        `一根长 $${c.L}\\ \\mathrm{m}$、直径 $${c.d}\\ \\mathrm{mm}$ 的${c.mat.name["zh-CN"]}丝竖直悬挂，在其下端缓慢挂上 $${c.M}\\ \\mathrm{kg}$ 的重物。此时金属丝储存了多少弹性势能？`,
        t(`${takeG.en}${wireNote(c).en}`, `${takeG["zh-CN"]}${wireNote(c)["zh-CN"]}`),
      ),
      answer: fq(U * 1000),
      unit: "mJ",
      mistakes: [
        {
          value: fq(F * e * 1000),
          why: t("The force rises from zero as the wire stretches: $U = \\tfrac12 Fe$.", "拉伸时力从零开始增大：$U = \\tfrac12 Fe$。"),
        },
        {
          value: fq(U * 4000),
          why: t("The area uses the radius, half the diameter.", "面积要用半径，即直径的一半。"),
        },
        {
          value: fq(U),
          why: t("The energy is asked in millijoules.", "能量要以毫焦为单位。"),
        },
      ],
      solution: withCheck(
        t(
          `The cross-section is $A = \\pi(${r2(c.d / 2)} \\times 10^{-3})^{2} \\approx ${sh(A * 1e6)} \\times 10^{-6}\\ \\mathrm{m^2}$, and the load is $F = ${sh(F)}\\ \\mathrm{N}$, so the extension is $e = \\frac{FL}{YA} \\approx ${sh(e * 1000)}\\ \\mathrm{mm}$.\n\n$U = \\tfrac12 Fe = \\tfrac12 \\times ${sh(F)} \\times ${sh(e)} \\approx ${qty(fq(U * 1000), "mJ")}$.`,
          `横截面积 $A = \\pi(${r2(c.d / 2)} \\times 10^{-3})^{2} \\approx ${sh(A * 1e6)} \\times 10^{-6}\\ \\mathrm{m^2}$，拉力 $F = ${sh(F)}\\ \\mathrm{N}$，所以伸长量 $e = \\frac{FL}{YA} \\approx ${sh(e * 1000)}\\ \\mathrm{mm}$。\n\n$U = \\tfrac12 Fe = \\tfrac12 \\times ${sh(F)} \\times ${sh(e)} \\approx ${qty(fq(U * 1000), "mJ")}$。`,
        ),
        t(
          `By the other form, $\\frac{F^{2}L}{2YA} = \\frac{${sh(F)}^{2} \\times ${c.L}}{2 \\times ${c.mat.Y} \\times 10^{9} \\times ${sh(A * 1e6)} \\times 10^{-6}} \\approx ${sh(((F * F * c.L) / (2 * c.mat.Y * 1e9 * A)) * 1000)}\\ \\mathrm{mJ}$. ✓`,
          `用另一种形式：$\\frac{F^{2}L}{2YA} = \\frac{${sh(F)}^{2} \\times ${c.L}}{2 \\times ${c.mat.Y} \\times 10^{9} \\times ${sh(A * 1e6)} \\times 10^{-6}} \\approx ${sh(((F * F * c.L) / (2 * c.mat.Y * 1e9 * A)) * 1000)}\\ \\mathrm{mJ}$。✓`,
        ),
      ),
    };
  },
});

const selfWeight = quantityKP({
  id: "stretch-of-a-rod-under-its-own-weight",
  title: t("Stretch of a hanging rod under its own weight", "悬挂的杆在自重下的伸长"),
  explanation: t(
    `A rod hanging from its top end is stretched by its own weight, but not evenly: a slice at distance $x$ below the top carries the weight of everything below it, $\\rho g A(L - x)$, so its strain is $\\frac{\\rho g(L - x)}{Y}$. Adding the stretches of all the slices,
$$\\Delta L = \\int_0^{L}\\frac{\\rho g(L - x)}{Y}\\,dx = \\frac{\\rho g L^{2}}{2Y}.$$
This is half what the whole weight would give if hung from the bottom end, and it does not depend on the cross-section.

> **Watch out.** The top slice carries the whole weight but the bottom slice carries none: the average is half, so do not use $\\frac{WL}{YA}$. The stretch grows as the square of the length.`,
    `从上端悬挂的杆被自身重力拉长，但不均匀：距顶端 $x$ 处的薄片承受其下方全部的重力 $\\rho g A(L - x)$，所以应变为 $\\frac{\\rho g(L - x)}{Y}$。把所有薄片的伸长相加，
$$\\Delta L = \\int_0^{L}\\frac{\\rho g(L - x)}{Y}\\,dx = \\frac{\\rho g L^{2}}{2Y}$$
这是把全部重力挂在下端时伸长量的一半，且与横截面积无关。

> **注意。** 顶部薄片承受全部重力，底部薄片不受力：平均是一半，所以不能用 $\\frac{WL}{YA}$。伸长量与长度的平方成正比。`,
  ),
  cases: wireCases,
  make(c) {
    const L = c.L * 50;
    const dL = (c.rho * g * L * L) / (2 * c.mat.Y * 1e9);
    return {
      prompt: ask(
        `A uniform ${c.mat.name.en} rod $${L}\\ \\mathrm{m}$ long (density $${c.rho}\\ \\mathrm{kg/m^3}$) hangs vertically from its top end. By how many millimetres does its own weight stretch it?`,
        `一根长 $${L}\\ \\mathrm{m}$ 的均匀${c.mat.name["zh-CN"]}杆（密度 $${c.rho}\\ \\mathrm{kg/m^3}$）从上端竖直悬挂。它在自身重力作用下伸长多少毫米？`,
        t(`${takeG.en}${wireNote(c).en}`, `${takeG["zh-CN"]}${wireNote(c)["zh-CN"]}`),
      ),
      answer: fq(dL * 1000),
      unit: "mm",
      mistakes: [
        {
          value: fq(2 * dL * 1000),
          why: t(
            "Only the top slice carries the whole weight; on average a slice carries half.",
            "只有顶部薄片承受全部重力；平均每片只承受一半。",
          ),
        },
        {
          value: fq(((c.rho * g * L) / (2 * c.mat.Y * 1e9)) * 1000),
          why: t("The stretch grows as $L^{2}$: integrate the strain over the length.", "伸长量与 $L^{2}$ 成正比：要沿长度对应变积分。"),
        },
        {
          value: fq(dL * 1e6),
          why: t("Convert metres to millimetres once: multiply by $10^{3}$.", "米换算成毫米只需乘 $10^{3}$。"),
        },
      ],
      solution: withCheck(
        t(
          `A slice $x$ below the top carries the rod below it, so its strain is $\\frac{\\rho g(L - x)}{Y}$; integrating over the length gives $\\Delta L = \\frac{\\rho g L^{2}}{2Y}$.\n\n$\\Delta L = \\frac{${c.rho} \\times 9.8 \\times ${L}^{2}}{2 \\times ${c.mat.Y} \\times 10^{9}} \\approx ${sh(dL)}\\ \\mathrm{m} = ${qty(fq(dL * 1000), "mm")}$.`,
          `距顶端 $x$ 处的薄片承受其下方的杆，应变为 $\\frac{\\rho g(L - x)}{Y}$；沿长度积分得 $\\Delta L = \\frac{\\rho g L^{2}}{2Y}$。\n\n$\\Delta L = \\frac{${c.rho} \\times 9.8 \\times ${L}^{2}}{2 \\times ${c.mat.Y} \\times 10^{9}} \\approx ${sh(dL)}\\ \\mathrm{m} = ${qty(fq(dL * 1000), "mm")}$。`,
        ),
        t(
          `The stress at the top, $\\rho gL \\approx ${sh((c.rho * g * L) / 1e6)}\\ \\mathrm{MPa}$, gives a strain $${sh((c.rho * g * L) / (c.mat.Y * 1e9))}$ there, falling to zero at the bottom; half of it over $${L}\\ \\mathrm{m}$ is the same $${sh(dL * 1000)}\\ \\mathrm{mm}$. ✓`,
          `顶端的应力 $\\rho gL \\approx ${sh((c.rho * g * L) / 1e6)}\\ \\mathrm{MPa}$，应变为 $${sh((c.rho * g * L) / (c.mat.Y * 1e9))}$，到底端降为零；取其一半乘以 $${L}\\ \\mathrm{m}$，同样得 $${sh(dL * 1000)}\\ \\mathrm{mm}$。✓`,
        ),
      ),
    };
  },
});

const energyDensity = quantityKP({
  id: "elastic-energy-per-unit-volume",
  title: t("Elastic energy per unit volume", "单位体积的弹性势能"),
  explanation: t(
    `Divide the energy stored in a stretched wire, $\\tfrac12 Fe$, by its volume $AL$:
$$u = \\frac{\\tfrac12 Fe}{AL} = \\tfrac12\\,\\sigma\\varepsilon = \\frac{\\sigma^{2}}{2Y}.$$
The energy density depends only on the stress and the material, so a short and a long wire at the same stress store the same energy in each cubic metre.

> **Watch out.** Square the stress before dividing by $2Y$; and bring both to pascals first. The result is in joules per cubic metre.`,
    `把拉伸的金属丝储存的能量 $\\tfrac12 Fe$ 除以体积 $AL$：
$$u = \\frac{\\tfrac12 Fe}{AL} = \\tfrac12\\,\\sigma\\varepsilon = \\frac{\\sigma^{2}}{2Y}$$
能量密度只取决于应力和材料，所以应力相同时，长短金属丝每立方米储存的能量相同。

> **注意。** 先把应力平方再除以 $2Y$；两者都要先化成帕。结果的单位是焦每立方米。`,
  ),
  cases: wireCases,
  make(c) {
    const s = (c.M * g) / wireArea(c);
    const u = (s * s) / (2 * c.mat.Y * 1e9);
    return {
      prompt: ask(
        `A ${c.mat.name.en} wire $${c.d}\\ \\mathrm{mm}$ in diameter supports a $${c.M}\\ \\mathrm{kg}$ load. What elastic energy does it store per cubic metre?`,
        `一根直径 $${c.d}\\ \\mathrm{mm}$ 的${c.mat.name["zh-CN"]}丝吊着 $${c.M}\\ \\mathrm{kg}$ 的重物。它每立方米储存多少弹性势能？`,
        t(`${takeG.en}${wireNote(c).en}`, `${takeG["zh-CN"]}${wireNote(c)["zh-CN"]}`),
      ),
      answer: fq(u),
      unit: "J/m^3",
      mistakes: [
        {
          value: fq((s * s) / (c.mat.Y * 1e9)),
          why: t("The energy density is $\\frac{\\sigma^{2}}{2Y}$: keep the half.", "能量密度是 $\\frac{\\sigma^{2}}{2Y}$：别丢掉一半。"),
        },
        {
          value: fq(s / (2 * c.mat.Y * 1e9)),
          why: t(
            "That is half the strain; the energy density is $\\tfrac12\\sigma\\varepsilon$.",
            "这是应变的一半；能量密度是 $\\tfrac12\\sigma\\varepsilon$。",
          ),
        },
        {
          value: fq((s * s) / (2 * c.mat.Y * 1e9) / 16),
          why: t("Use the radius, $\\frac{d}{2}$, in the area $\\pi r^{2}$.", "面积 $\\pi r^{2}$ 中要用半径 $\\frac{d}{2}$。"),
        },
      ],
      solution: withCheck(
        t(
          `The stress is $\\sigma = \\frac{F}{A} = \\frac{${sh(c.M * g)}}{\\pi(${r2(c.d / 2)} \\times 10^{-3})^{2}} \\approx ${sh(s / 1e6)}\\ \\mathrm{MPa}$.\n\n$u = \\frac{\\sigma^{2}}{2Y} = \\frac{(${sh(s / 1e6)} \\times 10^{6})^{2}}{2 \\times ${c.mat.Y} \\times 10^{9}} \\approx ${qty(fq(u), "J/m^3")}$.`,
          `应力 $\\sigma = \\frac{F}{A} = \\frac{${sh(c.M * g)}}{\\pi(${r2(c.d / 2)} \\times 10^{-3})^{2}} \\approx ${sh(s / 1e6)}\\ \\mathrm{MPa}$。\n\n$u = \\frac{\\sigma^{2}}{2Y} = \\frac{(${sh(s / 1e6)} \\times 10^{6})^{2}}{2 \\times ${c.mat.Y} \\times 10^{9}} \\approx ${qty(fq(u), "J/m^3")}$。`,
        ),
        t(
          `The strain is $\\varepsilon = \\frac{\\sigma}{Y} \\approx ${sh(s / (c.mat.Y * 1e9))}$, and $\\tfrac12\\sigma\\varepsilon \\approx ${sh(0.5 * s * (s / (c.mat.Y * 1e9)))}\\ \\mathrm{J/m^3}$. ✓`,
          `应变 $\\varepsilon = \\frac{\\sigma}{Y} \\approx ${sh(s / (c.mat.Y * 1e9))}$，$\\tfrac12\\sigma\\varepsilon \\approx ${sh(0.5 * s * (s / (c.mat.Y * 1e9)))}\\ \\mathrm{J/m^3}$。✓`,
        ),
      ),
    };
  },
});

/** elasticEnergyAndSelfWeight is the topic of the energy stored in stretched solids and of a rod stretched by its own weight. */
export const elasticEnergyAndSelfWeight: TopicDef = {
  id: "elastic-energy-and-self-weight",
  title: t("Elastic Energy and Self-Weight", "弹性势能与自重"),
  summary: t(
    "Integrate Hooke's law for solids: the energy in a stretched wire, the stretch of a rod under its own weight, and the elastic energy per unit volume.",
    "对固体的胡克定律积分：拉伸的金属丝储存的能量、杆在自重下的伸长，以及单位体积的弹性势能。",
  ),
  strand: "mechanics",
  prerequisites: ["stress-strain-and-youngs-modulus"],
  encompasses: [],
  intro: t(
    "A stretched wire is a stiff spring, and stores energy as one does. When the load is not one force at the end but the rod's own weight, spread along it, each slice is stretched by a different amount and we must add them by integration. Both ideas matter for cables, lift ropes and tall columns.",
    "拉伸的金属丝是一根很硬的弹簧，也像弹簧一样储存能量。当负荷不是末端的一个力，而是分布在杆上的自身重力时，每一薄片的伸长都不同，必须用积分把它们加起来。这两种思想对缆索、电梯钢丝绳和高柱都很重要。",
  ),
  knowledgePoints: [wireEnergy, selfWeight, energyDensity],
};

// Pressure and displacement in sound waves

/** Medium is a fluid that carries sound, with density rho in kg/m³ and sound speed v in m/s. */
interface Medium {
  readonly name: Text;
  readonly rho: number;
  readonly v: number;
}

const air: Medium = { name: t("air", "空气"), rho: 1.2, v: 343 };
const water: Medium = { name: t("water", "水"), rho: 1000, v: 1480 };

/** SoundCase is a sound of frequency f Hz in a medium, with displacement amplitude s nm, pressure amplitude dp Pa, or level dB decibels. */
interface SoundCase {
  readonly med: Medium;
  readonly f: number;
  readonly s: number;
  readonly dp: number;
  readonly dB: number;
}

const soundCases: readonly SoundCase[] = [
  { med: air, f: 1000, s: 50, dp: 0.5, dB: 60 },
  { med: air, f: 500, s: 200, dp: 2, dB: 80 },
  { med: air, f: 2000, s: 10, dp: 0.05, dB: 40 },
  { med: water, f: 1000, s: 5, dp: 30, dB: 70 },
  { med: air, f: 250, s: 400, dp: 0.2, dB: 90 },
  { med: air, f: 4000, s: 2, dp: 10, dB: 50 },
  { med: water, f: 5000, s: 1, dp: 100, dB: 100 },
  { med: air, f: 100, s: 1000, dp: 1, dB: 75 },
  { med: air, f: 3000, s: 30, dp: 0.02, dB: 30 },
  { med: water, f: 200, s: 20, dp: 5, dB: 85 },
  { med: air, f: 800, s: 100, dp: 20, dB: 95 },
  { med: air, f: 1500, s: 5, dp: 0.1, dB: 65 },
];

const soundIdea = t(
  `In a sound wave the molecules oscillate along the direction of travel, $s(x, t) = s_{\\max}\\cos(kx - \\omega t)$. Where neighbouring layers are squeezed together the pressure rises; from $\\Delta p = -B\\frac{\\partial s}{\\partial x}$ and $B = \\rho v^{2}$,
$$\\Delta p_{\\max} = Bks_{\\max} = \\rho v\\omega s_{\\max}.$$
The pressure wave is a quarter of a cycle out of step with the displacement wave: the pressure varies most where the molecules do not move at all.`,
  `在声波中，分子沿传播方向振动，$s(x, t) = s_{\\max}\\cos(kx - \\omega t)$。相邻层被挤紧的地方压强升高；由 $\\Delta p = -B\\frac{\\partial s}{\\partial x}$ 和 $B = \\rho v^{2}$ 得
$$\\Delta p_{\\max} = Bks_{\\max} = \\rho v\\omega s_{\\max}$$
压强波与位移波相差四分之一周期：压强变化最大的地方，分子根本不动。`,
);

const pressureAmp = quantityKP({
  id: "pressure-amplitude-from-displacement-amplitude",
  title: t("Pressure amplitude from displacement amplitude", "由位移振幅求压强振幅"),
  explanation: t(
    `${soundIdea.en}
For the same displacement, a higher frequency means steeper squeezing and a larger pressure swing; a denser, stiffer medium such as water gives a far larger one.

> **Watch out.** Use the angular frequency $\\omega = 2\\pi f$, not $f$. The displacements are tiny, nanometres to micrometres: convert them to metres.`,
    `${soundIdea["zh-CN"]}
位移相同时，频率越高，挤压越剧烈，压强变化越大；像水这样又密又硬的介质，压强变化要大得多。

> **注意。** 要用角频率 $\\omega = 2\\pi f$，而不是 $f$。位移极小，在纳米到微米量级，要换算成米。`,
  ),
  cases: soundCases,
  make(c) {
    const w = 2 * Math.PI * c.f;
    const dp = c.med.rho * c.med.v * w * c.s * 1e-9;
    return {
      prompt: ask(
        `A sound of frequency $${c.f}\\ \\mathrm{Hz}$ travels through ${c.med.name.en} ($\\rho = ${c.med.rho}\\ \\mathrm{kg/m^3}$, $v = ${c.med.v}\\ \\mathrm{m/s}$) with a displacement amplitude of $${c.s}\\ \\mathrm{nm}$. What is its pressure amplitude?`,
        `频率为 $${c.f}\\ \\mathrm{Hz}$ 的声音在${c.med.name["zh-CN"]}中传播（$\\rho = ${c.med.rho}\\ \\mathrm{kg/m^3}$，$v = ${c.med.v}\\ \\mathrm{m/s}$），位移振幅为 $${c.s}\\ \\mathrm{nm}$。它的压强振幅是多少？`,
      ),
      answer: fq(dp),
      unit: "Pa",
      mistakes: [
        {
          value: fq(dp / (2 * Math.PI)),
          why: t("Use $\\omega = 2\\pi f$, not $f$.", "要用 $\\omega = 2\\pi f$，而不是 $f$。"),
        },
        {
          value: fq(dp * c.med.v),
          why: t(
            "$B = \\rho v^{2}$ and $k = \\frac{\\omega}{v}$, so $\\Delta p_{\\max} = \\rho v\\omega s_{\\max}$: one power of $v$.",
            "$B = \\rho v^{2}$，$k = \\frac{\\omega}{v}$，所以 $\\Delta p_{\\max} = \\rho v\\omega s_{\\max}$，只有一次 $v$。",
          ),
        },
        {
          value: fq(dp * 1000),
          why: t("$1\\ \\mathrm{nm} = 10^{-9}\\ \\mathrm{m}$.", "$1\\ \\mathrm{nm} = 10^{-9}\\ \\mathrm{m}$。"),
        },
      ],
      solution: withCheck(
        t(
          `$\\omega = 2\\pi \\times ${c.f} \\approx ${sh(w)}\\ \\mathrm{rad/s}$ and $s_{\\max} = ${c.s} \\times 10^{-9}\\ \\mathrm{m}$.\n\n$\\Delta p_{\\max} = \\rho v\\omega s_{\\max} = ${c.med.rho} \\times ${c.med.v} \\times ${sh(w)} \\times ${c.s} \\times 10^{-9} \\approx ${qty(fq(dp), "Pa")}$.`,
          `$\\omega = 2\\pi \\times ${c.f} \\approx ${sh(w)}\\ \\mathrm{rad/s}$，$s_{\\max} = ${c.s} \\times 10^{-9}\\ \\mathrm{m}$。\n\n$\\Delta p_{\\max} = \\rho v\\omega s_{\\max} = ${c.med.rho} \\times ${c.med.v} \\times ${sh(w)} \\times ${c.s} \\times 10^{-9} \\approx ${qty(fq(dp), "Pa")}$。`,
        ),
        t(
          `The ratio $\\frac{\\Delta p_{\\max}}{s_{\\max}} = \\rho v\\omega$ has units $\\mathrm{kg/m^3 \\cdot m/s \\cdot s^{-1}} = \\mathrm{Pa/m}$, and the answer is a tiny fraction of atmospheric pressure, as sound is. ✓`,
          `比值 $\\frac{\\Delta p_{\\max}}{s_{\\max}} = \\rho v\\omega$ 的单位是 $\\mathrm{kg/m^3 \\cdot m/s \\cdot s^{-1}} = \\mathrm{Pa/m}$；结果只是大气压的极小一部分，声音正是如此。✓`,
        ),
      ),
    };
  },
});

const intensityFromPressure = quantityKP({
  id: "intensity-from-pressure-amplitude",
  title: t("Intensity from pressure amplitude", "由压强振幅求声强"),
  explanation: t(
    `${soundIdea.en}
The intensity of a wave is $I = \\tfrac12\\rho v\\omega^{2}s_{\\max}^{2}$. Writing it with the pressure amplitude, which is what a microphone measures,
$$I = \\frac{\\Delta p_{\\max}^{2}}{2\\rho v}.$$
The frequency has dropped out: the same pressure swing carries the same power at any pitch.

> **Watch out.** Square the pressure amplitude. The product $\\rho v$ of air is about $400\\ \\mathrm{kg/(m^2 \\cdot s)}$, of water about $1.5 \\times 10^{6}$: the same pressure amplitude carries far less intensity in water.`,
    `${soundIdea["zh-CN"]}
波的强度为 $I = \\tfrac12\\rho v\\omega^{2}s_{\\max}^{2}$。用传声器测量的压强振幅来表示，
$$I = \\frac{\\Delta p_{\\max}^{2}}{2\\rho v}$$
频率消去了：同样的压强变化，无论音调高低，携带的功率都相同。

> **注意。** 压强振幅要平方。空气的 $\\rho v$ 约为 $400\\ \\mathrm{kg/(m^2 \\cdot s)}$，水的约为 $1.5 \\times 10^{6}$：同样的压强振幅在水中携带的声强要小得多。`,
  ),
  cases: soundCases,
  make(c) {
    const I = (c.dp * c.dp) / (2 * c.med.rho * c.med.v);
    return {
      prompt: ask(
        `A sound wave in ${c.med.name.en} ($\\rho = ${c.med.rho}\\ \\mathrm{kg/m^3}$, $v = ${c.med.v}\\ \\mathrm{m/s}$) has a pressure amplitude of $${c.dp}\\ \\mathrm{Pa}$. What is its intensity, in milliwatts per square metre?`,
        `${c.med.name["zh-CN"]}中的一列声波（$\\rho = ${c.med.rho}\\ \\mathrm{kg/m^3}$，$v = ${c.med.v}\\ \\mathrm{m/s}$）压强振幅为 $${c.dp}\\ \\mathrm{Pa}$。它的声强是多少毫瓦每平方米？`,
      ),
      answer: fq(I * 1000),
      unit: "mW/m^2",
      mistakes: [
        {
          value: fq(((c.dp * c.dp) / (c.med.rho * c.med.v)) * 1000),
          why: t(
            "The intensity is $\\frac{\\Delta p_{\\max}^{2}}{2\\rho v}$: keep the half.",
            "声强是 $\\frac{\\Delta p_{\\max}^{2}}{2\\rho v}$：别丢掉一半。",
          ),
        },
        {
          value: fq((c.dp / (2 * c.med.rho * c.med.v)) * 1000),
          why: t("Square the pressure amplitude.", "压强振幅要平方。"),
        },
        {
          value: fq(((c.dp * c.dp) / (2 * c.med.rho * c.med.v * c.med.v)) * 1000),
          why: t(
            "Divide by $\\rho v$, the medium's impedance, not by $\\rho v^{2}$.",
            "要除以介质的特性阻抗 $\\rho v$，而不是 $\\rho v^{2}$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$2\\rho v = 2 \\times ${c.med.rho} \\times ${c.med.v} = ${sh(2 * c.med.rho * c.med.v)}\\ \\mathrm{kg/(m^2 \\cdot s)}$.\n\n$I = \\frac{${c.dp}^{2}}{${sh(2 * c.med.rho * c.med.v)}} \\approx ${sh(I)}\\ \\mathrm{W/m^2} = ${qty(fq(I * 1000), "mW/m^2")}$.`,
          `$2\\rho v = 2 \\times ${c.med.rho} \\times ${c.med.v} = ${sh(2 * c.med.rho * c.med.v)}\\ \\mathrm{kg/(m^2 \\cdot s)}$。\n\n$I = \\frac{${c.dp}^{2}}{${sh(2 * c.med.rho * c.med.v)}} \\approx ${sh(I)}\\ \\mathrm{W/m^2} = ${qty(fq(I * 1000), "mW/m^2")}$。`,
        ),
        t(
          `Units: $\\frac{\\mathrm{Pa^2}}{\\mathrm{kg/(m^2 \\cdot s)}} = \\frac{\\mathrm{N^2/m^4}}{\\mathrm{kg/(m^2 \\cdot s)}} = \\mathrm{W/m^2}$; and the level is $10\\log\\frac{I}{10^{-12}} \\approx ${sh(10 * Math.log10(I / 1e-12))}\\ \\mathrm{dB}$, a plausible sound. ✓`,
          `单位：$\\frac{\\mathrm{Pa^2}}{\\mathrm{kg/(m^2 \\cdot s)}} = \\frac{\\mathrm{N^2/m^4}}{\\mathrm{kg/(m^2 \\cdot s)}} = \\mathrm{W/m^2}$；声级为 $10\\lg\\frac{I}{10^{-12}} \\approx ${sh(10 * Math.log10(I / 1e-12))}\\ \\mathrm{dB}$，是合理的声音。✓`,
        ),
      ),
    };
  },
});

const displacementFromLevel = quantityKP({
  id: "displacement-amplitude-from-sound-level",
  title: t("Displacement amplitude from a sound level", "由声级求位移振幅"),
  explanation: t(
    `${soundIdea.en}
To find how far the molecules actually move in a sound of level $\\beta$ decibels, go from the level to the intensity, $I = 10^{-12}\\times 10^{\\beta/10}\\ \\mathrm{W/m^2}$, then from $I = \\tfrac12\\rho v\\omega^{2}s_{\\max}^{2}$:
$$s_{\\max} = \\frac{1}{\\omega}\\sqrt{\\frac{2I}{\\rho v}}.$$
Even a loud sound moves the air by only micrometres; at the threshold of hearing, by less than the width of an atom.

> **Watch out.** Undo the decibels with $10^{\\beta/10}$, not $10^{\\beta}$ or $\\frac{\\beta}{10}$. Divide by $\\omega = 2\\pi f$, not $f$.`,
    `${soundIdea["zh-CN"]}
要知道声级为 $\\beta$ 分贝的声音中分子实际移动多远，先由声级求声强 $I = 10^{-12}\\times 10^{\\beta/10}\\ \\mathrm{W/m^2}$，再由 $I = \\tfrac12\\rho v\\omega^{2}s_{\\max}^{2}$ 得
$$s_{\\max} = \\frac{1}{\\omega}\\sqrt{\\frac{2I}{\\rho v}}$$
即使是响亮的声音，空气也只移动几微米；在听阈处，移动距离比原子还小。

> **注意。** 消去分贝要用 $10^{\\beta/10}$，不是 $10^{\\beta}$ 或 $\\frac{\\beta}{10}$。要除以 $\\omega = 2\\pi f$，不是 $f$。`,
  ),
  cases: soundCases,
  make(c) {
    const I = 1e-12 * 10 ** (c.dB / 10);
    const w = 2 * Math.PI * c.f;
    const s = Math.sqrt((2 * I) / (c.med.rho * c.med.v)) / w;
    return {
      prompt: ask(
        `A $${c.f}\\ \\mathrm{Hz}$ sound in ${c.med.name.en} ($\\rho = ${c.med.rho}\\ \\mathrm{kg/m^3}$, $v = ${c.med.v}\\ \\mathrm{m/s}$) has an intensity level of $${c.dB}\\ \\mathrm{dB}$ (reference $10^{-12}\\ \\mathrm{W/m^2}$). What is the displacement amplitude of the medium, in nanometres?`,
        `${c.med.name["zh-CN"]}中频率为 $${c.f}\\ \\mathrm{Hz}$ 的声音（$\\rho = ${c.med.rho}\\ \\mathrm{kg/m^3}$，$v = ${c.med.v}\\ \\mathrm{m/s}$）声强级为 $${c.dB}\\ \\mathrm{dB}$（参考声强 $10^{-12}\\ \\mathrm{W/m^2}$）。介质的位移振幅是多少纳米？`,
      ),
      answer: fq(s * 1e9),
      unit: "nm",
      mistakes: [
        {
          value: fq(s * 1e9 * 2 * Math.PI),
          why: t("Divide by $\\omega = 2\\pi f$, not by $f$.", "要除以 $\\omega = 2\\pi f$，而不是 $f$。"),
        },
        {
          value: fq((Math.sqrt(I / (c.med.rho * c.med.v)) / w) * 1e9),
          why: t(
            "From $I = \\tfrac12\\rho v\\omega^{2}s^{2}$, $s = \\frac1\\omega\\sqrt{\\frac{2I}{\\rho v}}$: keep the 2.",
            "由 $I = \\tfrac12\\rho v\\omega^{2}s^{2}$ 得 $s = \\frac1\\omega\\sqrt{\\frac{2I}{\\rho v}}$：保留 2。",
          ),
        },
        {
          value: fq(((2 * I) / (c.med.rho * c.med.v) / w) * 1e9),
          why: t("Take the square root: the intensity goes as the square of the amplitude.", "要开平方：声强与振幅的平方成正比。"),
        },
      ],
      solution: withCheck(
        t(
          `$I = 10^{-12} \\times 10^{${c.dB}/10} = ${sh(I)}\\ \\mathrm{W/m^2}$ and $\\omega = 2\\pi \\times ${c.f} \\approx ${sh(w)}\\ \\mathrm{rad/s}$.\n\n$s_{\\max} = \\frac{1}{${sh(w)}}\\sqrt{\\frac{2 \\times ${sh(I)}}{${c.med.rho} \\times ${c.med.v}}} \\approx ${sh(s)}\\ \\mathrm{m} = ${qty(fq(s * 1e9), "nm")}$.`,
          `$I = 10^{-12} \\times 10^{${c.dB}/10} = ${sh(I)}\\ \\mathrm{W/m^2}$，$\\omega = 2\\pi \\times ${c.f} \\approx ${sh(w)}\\ \\mathrm{rad/s}$。\n\n$s_{\\max} = \\frac{1}{${sh(w)}}\\sqrt{\\frac{2 \\times ${sh(I)}}{${c.med.rho} \\times ${c.med.v}}} \\approx ${sh(s)}\\ \\mathrm{m} = ${qty(fq(s * 1e9), "nm")}$。`,
        ),
        t(
          `Forward: $\\tfrac12\\rho v\\omega^{2}s_{\\max}^{2} = \\tfrac12 \\times ${c.med.rho} \\times ${c.med.v} \\times ${sh(w)}^{2} \\times (${sh(s)})^{2} \\approx ${sh(0.5 * c.med.rho * c.med.v * w * w * s * s)}\\ \\mathrm{W/m^2}$. ✓`,
          `正向验算：$\\tfrac12\\rho v\\omega^{2}s_{\\max}^{2} = \\tfrac12 \\times ${c.med.rho} \\times ${c.med.v} \\times ${sh(w)}^{2} \\times (${sh(s)})^{2} \\approx ${sh(0.5 * c.med.rho * c.med.v * w * w * s * s)}\\ \\mathrm{W/m^2}$。✓`,
        ),
      ),
    };
  },
});

/** pressureAndDisplacementInSoundWaves is the topic of the pressure, displacement and intensity of a sound wave. */
export const pressureAndDisplacementInSoundWaves: TopicDef = {
  id: "pressure-and-displacement-in-sound-waves",
  title: t("Pressure and Displacement in Sound Waves", "声波中的压强与位移"),
  summary: t(
    "Link a sound's displacement and pressure amplitudes, Δpₘₐₓ = ρvωsₘₐₓ, and its intensity, Δpₘₐₓ²/2ρv, to find how far the molecules move at a given level.",
    "把声波的位移振幅、压强振幅 Δpₘₐₓ = ρvωsₘₐₓ 与声强 Δpₘₐₓ²/2ρv 联系起来，求出某一声级下分子移动的距离。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["sound-intensity-level"],
  encompasses: [],
  intro: t(
    "A sound wave can be described by how far the molecules move or by how much the pressure changes. Microphones and ears respond to the pressure; the molecules' motion is astonishingly small. Here we join the two descriptions through the bulk modulus and the intensity.",
    "声波既可以用分子移动多远来描述，也可以用压强变化多少来描述。传声器和耳朵感受的是压强；分子的运动小得惊人。本课通过体积模量和声强把这两种描述联系起来。",
  ),
  knowledgePoints: [pressureAmp, intensityFromPressure, displacementFromLevel],
};

// Travelling wave functions

/** WaveCase is y = A sin(kx − ωt) with A in cm, k in rad/m and ω in rad/s, read at x m and t s, with two points dx cm apart. */
interface WaveCase {
  readonly A: number;
  readonly k: number;
  readonly w: number;
  readonly x: number;
  readonly t: number;
  readonly dx: number;
}

const waveCases: readonly WaveCase[] = [
  { A: 2, k: 4, w: 20, x: 0.3, t: 0.05, dx: 25 },
  { A: 5, k: 2, w: 10, x: 1.2, t: 0.4, dx: 60 },
  { A: 1.5, k: 6, w: 30, x: 0.5, t: 0.02, dx: 15 },
  { A: 3, k: 1.5, w: 6, x: 2, t: 0.7, dx: 120 },
  { A: 0.8, k: 10, w: 50, x: 0.15, t: 0.01, dx: 8 },
  { A: 4, k: 3, w: 12, x: 0.8, t: 0.25, dx: 40 },
  { A: 2.5, k: 5, w: 40, x: 0.6, t: 0.03, dx: 30 },
  { A: 6, k: 0.8, w: 4, x: 3, t: 1.1, dx: 200 },
  { A: 1, k: 8, w: 25, x: 0.2, t: 0.06, dx: 12 },
  { A: 3.5, k: 2.5, w: 15, x: 1.5, t: 0.15, dx: 90 },
  { A: 1.2, k: 12, w: 60, x: 0.1, t: 0.015, dx: 20 },
  { A: 7, k: 1.2, w: 5, x: 2.5, t: 0.9, dx: 150 },
];

const waveText = (c: WaveCase) =>
  t(
    `A wave on a string is described by $y(x, t) = (${c.A}\\ \\mathrm{cm})\\sin\\left[(${c.k}\\ \\mathrm{rad/m})x - (${c.w}\\ \\mathrm{rad/s})t\\right]$.`,
    `弦上的一列波可表示为 $y(x, t) = (${c.A}\\ \\mathrm{cm})\\sin\\left[(${c.k}\\ \\mathrm{rad/m})x - (${c.w}\\ \\mathrm{rad/s})t\\right]$。`,
  );

const waveIdea = t(
  `A sinusoidal wave travelling in the $+x$ direction is $y(x, t) = A\\sin(kx - \\omega t)$, with wave number $k = \\frac{2\\pi}{\\lambda}$, angular frequency $\\omega = 2\\pi f$ and wave speed $v = \\frac{\\omega}{k}$. Each point of the string moves up and down; its **transverse** velocity and acceleration are the partial derivatives with respect to time at fixed $x$:
$$v_y = \\frac{\\partial y}{\\partial t} = -A\\omega\\cos(kx - \\omega t), \\qquad a_y = \\frac{\\partial^{2} y}{\\partial t^{2}} = -\\omega^{2}y.$$`,
  `沿 $+x$ 方向传播的正弦波为 $y(x, t) = A\\sin(kx - \\omega t)$，其中波数 $k = \\frac{2\\pi}{\\lambda}$，角频率 $\\omega = 2\\pi f$，波速 $v = \\frac{\\omega}{k}$。弦上每一点上下运动；它的**横向**速度和加速度是在 $x$ 固定时对时间的偏导数：
$$v_y = \\frac{\\partial y}{\\partial t} = -A\\omega\\cos(kx - \\omega t), \\qquad a_y = \\frac{\\partial^{2} y}{\\partial t^{2}} = -\\omega^{2}y$$`,
);

const transverseVelocity = quantityKP({
  id: "transverse-velocity-at-a-point-and-time",
  title: t("Transverse velocity of a point on a wave", "波上一点的横向速度"),
  explanation: t(
    `${waveIdea.en}
To find how fast a given point is moving at a given moment, put its $x$ and $t$ into the phase $kx - \\omega t$, in radians, and evaluate $v_y$, with its sign: positive means moving up.

> **Watch out.** The transverse velocity is not the wave speed $\\frac{\\omega}{k}$: the string moves across, the wave along. Set the calculator to radians, and keep the minus sign that comes from differentiating $-\\omega t$.`,
    `${waveIdea["zh-CN"]}
要求某一点在某一时刻运动多快，把它的 $x$ 与 $t$ 代入相位 $kx - \\omega t$（弧度），算出带符号的 $v_y$：正号表示向上运动。

> **注意。** 横向速度不是波速 $\\frac{\\omega}{k}$：弦横向运动，波沿弦传播。计算器要用弧度制；保留对 $-\\omega t$ 求导得到的负号。`,
  ),
  cases: waveCases,
  make(c) {
    const ph = c.k * c.x - c.w * c.t;
    const vy = -(c.A / 100) * c.w * Math.cos(ph);
    return {
      prompt: ask(
        `${waveText(c).en} What is the transverse velocity of the point at $x = ${c.x}\\ \\mathrm{m}$ at time $t = ${c.t}\\ \\mathrm{s}$? Take upwards (positive $y$) as positive.`,
        `${waveText(c)["zh-CN"]}$x = ${c.x}\\ \\mathrm{m}$ 处的点在 $t = ${c.t}\\ \\mathrm{s}$ 时的横向速度是多少？以向上（$y$ 正方向）为正。`,
      ),
      answer: fq(vy),
      unit: "m/s",
      mistakes: [
        {
          value: fq(-vy),
          why: t(
            "Differentiating $\\sin(kx - \\omega t)$ in $t$ brings out $-\\omega$.",
            "对 $t$ 求 $\\sin(kx - \\omega t)$ 的导数会带出 $-\\omega$。",
          ),
        },
        {
          value: fq(c.w / c.k),
          why: t("That is the wave speed along the string, not the motion of a point across it.", "这是沿弦的波速，不是某点的横向运动。"),
        },
        {
          value: fq(-(c.A / 100) * c.w * Math.cos(deg(ph))),
          why: t("The phase is in radians.", "相位的单位是弧度。"),
        },
      ],
      solution: withCheck(
        t(
          `The phase is $kx - \\omega t = ${c.k} \\times ${c.x} - ${c.w} \\times ${c.t} = ${sh(ph)}\\ \\mathrm{rad}$, and $\\cos(${sh(ph)}) \\approx ${sh(Math.cos(ph))}$.\n\n$v_y = -A\\omega\\cos(kx - \\omega t) = -${r2(c.A / 100)} \\times ${c.w} \\times ${sh(Math.cos(ph))} \\approx ${qty(fq(vy), "m/s")}$.`,
          `相位为 $kx - \\omega t = ${c.k} \\times ${c.x} - ${c.w} \\times ${c.t} = ${sh(ph)}\\ \\mathrm{rad}$，$\\cos(${sh(ph)}) \\approx ${sh(Math.cos(ph))}$。\n\n$v_y = -A\\omega\\cos(kx - \\omega t) = -${r2(c.A / 100)} \\times ${c.w} \\times ${sh(Math.cos(ph))} \\approx ${qty(fq(vy), "m/s")}$。`,
        ),
        t(
          `Its size is within the greatest transverse speed $A\\omega = ${sh((c.A / 100) * c.w)}\\ \\mathrm{m/s}$, and $v_y^{2} + \\omega^{2}y^{2} \\approx ${sh(vy * vy + (c.w * (c.A / 100) * Math.sin(ph)) ** 2)}$ equals $(A\\omega)^{2}$. ✓`,
          `它的大小不超过最大横向速度 $A\\omega = ${sh((c.A / 100) * c.w)}\\ \\mathrm{m/s}$，且 $v_y^{2} + \\omega^{2}y^{2} \\approx ${sh(vy * vy + (c.w * (c.A / 100) * Math.sin(ph)) ** 2)}$ 等于 $(A\\omega)^{2}$。✓`,
        ),
      ),
    };
  },
});

const transverseAcceleration = quantityKP({
  id: "transverse-acceleration-at-a-point-and-time",
  title: t("Transverse acceleration of a point on a wave", "波上一点的横向加速度"),
  explanation: t(
    `${waveIdea.en}
Every point of the string moves in simple harmonic motion: its acceleration is $-\\omega^{2}$ times its displacement, pulling it back towards $y = 0$. So find the displacement first, then multiply by $-\\omega^{2}$.

> **Watch out.** Convert the amplitude to metres. The acceleration points opposite to the displacement: a point above the axis accelerates downwards.`,
    `${waveIdea["zh-CN"]}
弦上每一点都做简谐运动：加速度等于位移乘以 $-\\omega^{2}$，把它拉回 $y = 0$。所以先求位移，再乘以 $-\\omega^{2}$。

> **注意。** 振幅要换算成米。加速度方向与位移相反：在轴上方的点加速度向下。`,
  ),
  cases: waveCases,
  make(c) {
    const ph = c.k * c.x - c.w * c.t;
    const y = (c.A / 100) * Math.sin(ph);
    const ay = -c.w * c.w * y;
    return {
      prompt: ask(
        `${waveText(c).en} What is the transverse acceleration of the point at $x = ${c.x}\\ \\mathrm{m}$ at time $t = ${c.t}\\ \\mathrm{s}$? Take upwards as positive.`,
        `${waveText(c)["zh-CN"]}$x = ${c.x}\\ \\mathrm{m}$ 处的点在 $t = ${c.t}\\ \\mathrm{s}$ 时的横向加速度是多少？以向上为正。`,
      ),
      answer: fq(ay),
      unit: "m/s^2",
      mistakes: [
        {
          value: fq(-ay),
          why: t("The acceleration is $-\\omega^{2}y$, opposite to the displacement.", "加速度是 $-\\omega^{2}y$，与位移方向相反。"),
        },
        {
          value: fq(-c.w * y),
          why: t("Differentiate twice: the factor is $\\omega^{2}$.", "要求两次导数：因子是 $\\omega^{2}$。"),
        },
        {
          value: fq(-c.w * c.w * (c.A / 100) * Math.cos(ph)),
          why: t(
            "The acceleration follows the displacement, $\\sin$, not the velocity, $\\cos$.",
            "加速度与位移（$\\sin$）同相位变化，而不是与速度（$\\cos$）。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `The phase is $${sh(ph)}\\ \\mathrm{rad}$, so the displacement is $y = ${r2(c.A / 100)}\\sin(${sh(ph)}) \\approx ${sh(y)}\\ \\mathrm{m}$.\n\n$a_y = -\\omega^{2}y = -${c.w}^{2} \\times ${sh(y)} \\approx ${qty(fq(ay), "m/s^2")}$.`,
          `相位为 $${sh(ph)}\\ \\mathrm{rad}$，所以位移 $y = ${r2(c.A / 100)}\\sin(${sh(ph)}) \\approx ${sh(y)}\\ \\mathrm{m}$。\n\n$a_y = -\\omega^{2}y = -${c.w}^{2} \\times ${sh(y)} \\approx ${qty(fq(ay), "m/s^2")}$。`,
        ),
        t(
          `Its size is within the greatest acceleration $A\\omega^{2} = ${sh((c.A / 100) * c.w * c.w)}\\ \\mathrm{m/s^2}$, and its sign is opposite to that of $y$. ✓`,
          `它的大小不超过最大加速度 $A\\omega^{2} = ${sh((c.A / 100) * c.w * c.w)}\\ \\mathrm{m/s^2}$，符号与 $y$ 相反。✓`,
        ),
      ),
    };
  },
});

const phaseDifference = quantityKP({
  id: "phase-difference-between-two-points",
  title: t("Phase difference between two points on a wave", "波上两点之间的相位差"),
  explanation: t(
    `${waveIdea.en}
At any moment two points a distance $\\Delta x$ apart differ in phase by
$$\\Delta\\phi = k\\,\\Delta x = 2\\pi\\frac{\\Delta x}{\\lambda}.$$
Points a whole wavelength apart move in step; points half a wavelength apart move in opposite directions.

> **Watch out.** The phase difference uses $k$, not $\\omega$, and the distance in metres. Give it in radians.`,
    `${waveIdea["zh-CN"]}
在任一时刻，相距 $\\Delta x$ 的两点的相位差为
$$\\Delta\\phi = k\\,\\Delta x = 2\\pi\\frac{\\Delta x}{\\lambda}$$
相距整数个波长的点运动同步；相距半个波长的点运动方向相反。

> **注意。** 相位差用的是 $k$，不是 $\\omega$，距离要用米。用弧度作答。`,
  ),
  cases: waveCases,
  make(c) {
    const dphi = (c.k * c.dx) / 100;
    return {
      prompt: ask(
        `${waveText(c).en} What is the phase difference between two points on the string $${c.dx}\\ \\mathrm{cm}$ apart?`,
        `${waveText(c)["zh-CN"]}弦上相距 $${c.dx}\\ \\mathrm{cm}$ 的两点之间的相位差是多少？`,
      ),
      answer: fq(dphi),
      unit: "rad",
      mistakes: [
        {
          value: fq((c.w * c.dx) / 100),
          why: t("Distance goes with the wave number $k$; $\\omega$ goes with time.", "距离对应波数 $k$；$\\omega$ 对应时间。"),
        },
        {
          value: fq(c.k * c.dx),
          why: t("Put the distance in metres.", "距离要用米。"),
        },
        {
          value: fq((c.k * c.dx) / 100 / (2 * Math.PI)),
          why: t("That is the fraction of a wavelength; the phase is $2\\pi$ times it.", "这是波长的分数；相位差是它的 $2\\pi$ 倍。"),
        },
      ],
      solution: withCheck(
        t(
          `The wave number is $k = ${c.k}\\ \\mathrm{rad/m}$ and $\\Delta x = ${r2(c.dx / 100)}\\ \\mathrm{m}$.\n\n$\\Delta\\phi = k\\,\\Delta x = ${c.k} \\times ${r2(c.dx / 100)} = ${qty(fq(dphi), "rad")}$.`,
          `波数 $k = ${c.k}\\ \\mathrm{rad/m}$，$\\Delta x = ${r2(c.dx / 100)}\\ \\mathrm{m}$。\n\n$\\Delta\\phi = k\\,\\Delta x = ${c.k} \\times ${r2(c.dx / 100)} = ${qty(fq(dphi), "rad")}$。`,
        ),
        t(
          `The wavelength is $\\frac{2\\pi}{k} \\approx ${sh((2 * Math.PI) / c.k)}\\ \\mathrm{m}$, so the points are $${sh(c.dx / 100 / ((2 * Math.PI) / c.k))}$ of a wavelength apart, and $2\\pi$ times that is the same phase. ✓`,
          `波长为 $\\frac{2\\pi}{k} \\approx ${sh((2 * Math.PI) / c.k)}\\ \\mathrm{m}$，两点相距 $${sh(c.dx / 100 / ((2 * Math.PI) / c.k))}$ 个波长，乘以 $2\\pi$ 得到同样的相位差。✓`,
        ),
      ),
    };
  },
});

/** travellingWaveFunctions is the topic of reading the motion of a string from a sinusoidal wave function y(x, t). */
export const travellingWaveFunctions: TopicDef = {
  id: "travelling-wave-functions",
  title: t("Travelling Wave Functions", "行波的波函数"),
  summary: t(
    "Differentiate y = A sin(kx − ωt) to find the transverse velocity and acceleration of a point, and use k to find the phase difference between two points.",
    "对 y = A sin(kx − ωt) 求导，得到一点的横向速度和加速度，并用 k 求两点之间的相位差。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["wave-graphs"],
  encompasses: [],
  intro: t(
    "A single formula, y(x, t), holds the whole motion of a wave: fix t and it is a snapshot of the string; fix x and it is the motion of one point. Partial derivatives with respect to time give the velocity and acceleration of each point, quite separate from the speed at which the wave itself travels.",
    "一个公式 y(x, t) 就包含了波的全部运动：固定 t，它是弦的快照；固定 x，它是某一点的运动。对时间求偏导数，就得到每一点的速度和加速度，这与波本身的传播速度完全不同。",
  ),
  knowledgePoints: [transverseVelocity, transverseAcceleration, phaseDifference],
};

// Timing in simple harmonic motion

/** TimingCase is an oscillation of period T s and amplitude A cm, with positions x1, x2 and x0 cm from equilibrium. */
interface TimingCase {
  readonly T: number;
  readonly A: number;
  readonly x1: number;
  readonly x2: number;
  readonly x0: number;
}

const timingCases: readonly TimingCase[] = [
  { T: 2, A: 10, x1: 5, x2: 8, x0: 6 },
  { T: 0.5, A: 4, x1: 2, x2: 3, x0: 1 },
  { T: 1.2, A: 6, x1: 3, x2: 5, x0: 4.5 },
  { T: 3, A: 15, x1: 12, x2: 6, x0: 10 },
  { T: 0.8, A: 5, x1: 4, x2: 2.5, x0: 2 },
  { T: 4, A: 20, x1: 10, x2: 15, x0: 5 },
  { T: 1.5, A: 8, x1: 6, x2: 4, x0: 7 },
  { T: 0.25, A: 2, x1: 1.5, x2: 1, x0: 0.5 },
  { T: 2.4, A: 12, x1: 9, x2: 10, x0: 3 },
  { T: 6, A: 30, x1: 15, x2: 25, x0: 20 },
  { T: 1, A: 3, x1: 1, x2: 2, x0: 2.5 },
  { T: 0.6, A: 7, x1: 3.5, x2: 6, x0: 1.4 },
];

const shmPhase = t(
  `A body in simple harmonic motion that passes through equilibrium at $t = 0$ has $x = A\\sin\\omega t$, with $\\omega = \\frac{2\\pi}{T}$. Its position is not a linear function of time: it moves fastest through the middle and lingers near the ends. So times come from the **phase**, $\\omega t = \\arcsin\\frac{x}{A}$, in radians.`,
  `一个在 $t = 0$ 时经过平衡位置的简谐运动物体满足 $x = A\\sin\\omega t$，$\\omega = \\frac{2\\pi}{T}$。它的位置不是时间的线性函数：经过中间时最快，在两端附近徘徊。所以时间要由**相位** $\\omega t = \\arcsin\\frac{x}{A}$（弧度）求出。`,
);

const timeToPosition = quantityKP({
  id: "time-from-equilibrium-to-a-displacement",
  title: t("Time from equilibrium to a given displacement", "从平衡位置到给定位移所需的时间"),
  explanation: t(
    `${shmPhase.en}
The time to go from equilibrium out to $x$ is
$$t = \\frac{1}{\\omega}\\arcsin\\frac{x}{A} = \\frac{T}{2\\pi}\\arcsin\\frac{x}{A}.$$
Going out to half the amplitude takes $\\frac{T}{12}$, only a third of the $\\frac{T}{4}$ that the whole way to the end takes.

> **Watch out.** Do not share out the quarter period in proportion to distance: $\\frac{x}{A}\\cdot\\frac{T}{4}$ is too long. Take the arcsine in radians, and use $\\arcsin$, not $\\arccos$, when the timing starts at equilibrium.`,
    `${shmPhase["zh-CN"]}
从平衡位置运动到 $x$ 所需的时间为
$$t = \\frac{1}{\\omega}\\arcsin\\frac{x}{A} = \\frac{T}{2\\pi}\\arcsin\\frac{x}{A}$$
运动到振幅的一半只需 $\\frac{T}{12}$，仅是到端点所需 $\\frac{T}{4}$ 的三分之一。

> **注意。** 不要按距离比例分配四分之一周期：$\\frac{x}{A}\\cdot\\frac{T}{4}$ 偏长。反正弦要用弧度；从平衡位置开始计时要用 $\\arcsin$，不是 $\\arccos$。`,
  ),
  cases: timingCases,
  make(c) {
    const tt = (c.T / (2 * Math.PI)) * Math.asin(c.x1 / c.A);
    return {
      prompt: ask(
        `A body oscillates in simple harmonic motion with period $${c.T}\\ \\mathrm{s}$ and amplitude $${c.A}\\ \\mathrm{cm}$. How long does it take to move from equilibrium to a displacement of $${c.x1}\\ \\mathrm{cm}$?`,
        `一个物体做简谐运动，周期为 $${c.T}\\ \\mathrm{s}$，振幅为 $${c.A}\\ \\mathrm{cm}$。它从平衡位置运动到位移 $${c.x1}\\ \\mathrm{cm}$ 处需要多长时间？`,
      ),
      answer: fq(tt),
      unit: "s",
      mistakes: [
        {
          value: fq((c.x1 / c.A) * (c.T / 4)),
          why: t(
            "The motion is fastest at equilibrium; the time is not in proportion to the distance.",
            "物体在平衡位置最快；时间并不与距离成正比。",
          ),
        },
        {
          value: fq((c.T / (2 * Math.PI)) * Math.acos(c.x1 / c.A)),
          why: t(
            "That is the time from the end of the swing; from equilibrium use $\\arcsin$.",
            "这是从端点开始的时间；从平衡位置开始要用 $\\arcsin$。",
          ),
        },
        {
          value: fq((c.T / 360) * ((Math.asin(c.x1 / c.A) * 180) / Math.PI) * 2),
          why: t(
            "$\\omega t$ is in radians; one period is $2\\pi$, not $180^\\circ$.",
            "$\\omega t$ 用弧度；一个周期是 $2\\pi$，不是 $180^\\circ$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$\\frac{x}{A} = \\frac{${c.x1}}{${c.A}} \\approx ${sh(c.x1 / c.A)}$, so the phase is $\\omega t = \\arcsin ${sh(c.x1 / c.A)} \\approx ${sh(Math.asin(c.x1 / c.A))}\\ \\mathrm{rad}$.\n\n$t = \\frac{T}{2\\pi}\\omega t = \\frac{${c.T}}{2\\pi} \\times ${sh(Math.asin(c.x1 / c.A))} \\approx ${qty(fq(tt), "s")}$.`,
          `$\\frac{x}{A} = \\frac{${c.x1}}{${c.A}} \\approx ${sh(c.x1 / c.A)}$，所以相位 $\\omega t = \\arcsin ${sh(c.x1 / c.A)} \\approx ${sh(Math.asin(c.x1 / c.A))}\\ \\mathrm{rad}$。\n\n$t = \\frac{T}{2\\pi}\\omega t = \\frac{${c.T}}{2\\pi} \\times ${sh(Math.asin(c.x1 / c.A))} \\approx ${qty(fq(tt), "s")}$。`,
        ),
        t(
          `$${c.A}\\sin\\left(\\frac{2\\pi}{${c.T}} \\times ${sh(tt)}\\right) \\approx ${sh(c.A * Math.sin(((2 * Math.PI) / c.T) * tt))}\\ \\mathrm{cm}$, and the time is less than the proportional share $${sh((c.x1 / c.A) * (c.T / 4))}\\ \\mathrm{s}$. ✓`,
          `$${c.A}\\sin\\left(\\frac{2\\pi}{${c.T}} \\times ${sh(tt)}\\right) \\approx ${sh(c.A * Math.sin(((2 * Math.PI) / c.T) * tt))}\\ \\mathrm{cm}$，且时间小于按比例分配的 $${sh((c.x1 / c.A) * (c.T / 4))}\\ \\mathrm{s}$。✓`,
        ),
      ),
    };
  },
});

const timeBetween = quantityKP({
  id: "time-between-two-displacements-on-either-side",
  title: t("Time between two displacements on either side of equilibrium", "平衡位置两侧两个位移之间的时间"),
  explanation: t(
    `${shmPhase.en}
To go from $x_1$ on one side, moving inwards, through equilibrium to $x_2$ on the other side, add the two pieces of phase:
$$t = \\frac{1}{\\omega}\\left(\\arcsin\\frac{x_1}{A} + \\arcsin\\frac{x_2}{A}\\right).$$
The body passes equilibrium between them, so each piece is a time measured from the middle.

> **Watch out.** The time is not $\\frac{1}{\\omega}\\arcsin\\frac{x_1 + x_2}{A}$: the arcsine is not linear, and $x_1 + x_2$ may even exceed $A$. Add the times, not the distances.`,
    `${shmPhase["zh-CN"]}
从一侧的 $x_1$ 处向内运动，经过平衡位置到达另一侧的 $x_2$，要把两段相位相加：
$$t = \\frac{1}{\\omega}\\left(\\arcsin\\frac{x_1}{A} + \\arcsin\\frac{x_2}{A}\\right)$$
物体在两者之间经过平衡位置，所以每段都是从中间算起的时间。

> **注意。** 时间不是 $\\frac{1}{\\omega}\\arcsin\\frac{x_1 + x_2}{A}$：反正弦不是线性的，$x_1 + x_2$ 甚至可能超过 $A$。要把时间相加，而不是距离。`,
  ),
  cases: timingCases,
  make(c) {
    const w = (2 * Math.PI) / c.T;
    const tt = (Math.asin(c.x1 / c.A) + Math.asin(c.x2 / c.A)) / w;
    return {
      prompt: ask(
        `A body oscillates in simple harmonic motion with period $${c.T}\\ \\mathrm{s}$ and amplitude $${c.A}\\ \\mathrm{cm}$. It passes $${c.x1}\\ \\mathrm{cm}$ to the right of equilibrium moving left. How long is it until it first reaches $${c.x2}\\ \\mathrm{cm}$ to the left of equilibrium?`,
        `一个物体做简谐运动，周期为 $${c.T}\\ \\mathrm{s}$，振幅为 $${c.A}\\ \\mathrm{cm}$。它向左运动经过平衡位置右侧 $${c.x1}\\ \\mathrm{cm}$ 处。再经过多长时间它第一次到达平衡位置左侧 $${c.x2}\\ \\mathrm{cm}$ 处？`,
      ),
      answer: fq(tt),
      unit: "s",
      mistakes: [
        {
          value: fq(Math.abs(Math.asin(c.x2 / c.A) - Math.asin(c.x1 / c.A)) / w),
          why: t(
            "The two points are on opposite sides: add the times from equilibrium.",
            "两点在平衡位置两侧：要把各自到平衡位置的时间相加。",
          ),
        },
        {
          value: fq(((c.x1 + c.x2) / c.A) * (c.T / 4)),
          why: t("The speed changes along the way; use the phases.", "运动过程中速度在变；要用相位。"),
        },
        {
          value: fq((Math.acos(c.x1 / c.A) + Math.acos(c.x2 / c.A)) / w),
          why: t(
            "Measure the phase from equilibrium with $\\arcsin$; $\\arccos$ measures from the ends.",
            "从平衡位置量相位用 $\\arcsin$；$\\arccos$ 从端点量起。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$\\omega = \\frac{2\\pi}{${c.T}} \\approx ${sh(w)}\\ \\mathrm{rad/s}$. From $${c.x1}\\ \\mathrm{cm}$ to equilibrium takes a phase $\\arcsin\\frac{${c.x1}}{${c.A}} \\approx ${sh(Math.asin(c.x1 / c.A))}\\ \\mathrm{rad}$; from equilibrium to $${c.x2}\\ \\mathrm{cm}$ on the other side, $\\arcsin\\frac{${c.x2}}{${c.A}} \\approx ${sh(Math.asin(c.x2 / c.A))}\\ \\mathrm{rad}$.\n\n$t = \\frac{${sh(Math.asin(c.x1 / c.A) + Math.asin(c.x2 / c.A))}}{${sh(w)}} \\approx ${qty(fq(tt), "s")}$.`,
          `$\\omega = \\frac{2\\pi}{${c.T}} \\approx ${sh(w)}\\ \\mathrm{rad/s}$。从 $${c.x1}\\ \\mathrm{cm}$ 到平衡位置的相位为 $\\arcsin\\frac{${c.x1}}{${c.A}} \\approx ${sh(Math.asin(c.x1 / c.A))}\\ \\mathrm{rad}$；从平衡位置到另一侧 $${c.x2}\\ \\mathrm{cm}$ 为 $\\arcsin\\frac{${c.x2}}{${c.A}} \\approx ${sh(Math.asin(c.x2 / c.A))}\\ \\mathrm{rad}$。\n\n$t = \\frac{${sh(Math.asin(c.x1 / c.A) + Math.asin(c.x2 / c.A))}}{${sh(w)}} \\approx ${qty(fq(tt), "s")}$。`,
        ),
        t(
          `The body never reaches an end on the way, so the time must be less than half a period, $${sh(c.T / 2)}\\ \\mathrm{s}$; it is. ✓`,
          `途中物体没有到达端点，所以时间必须小于半个周期 $${sh(c.T / 2)}\\ \\mathrm{s}$，确实如此。✓`,
        ),
      ),
    };
  },
});

const fractionBeyond = quantityKP({
  id: "fraction-of-a-period-beyond-a-displacement",
  title: t("Fraction of each period spent beyond a displacement", "每个周期中位移超过某值的时间比例"),
  explanation: t(
    `${shmPhase.en}
In each quarter period the body is within $x_0$ of equilibrium for a time $\\frac{1}{\\omega}\\arcsin\\frac{x_0}{A}$, so over a whole period, four such pieces, the fraction of time spent **beyond** $x_0$ on either side is
$$1 - \\frac{2}{\\pi}\\arcsin\\frac{x_0}{A}.$$
Because the body lingers near the ends, it spends more than half its time in the outer half of its swing.

> **Watch out.** Count both sides of equilibrium and both directions of motion: four pieces per period. The fraction is not $1 - \\frac{x_0}{A}$.`,
    `${shmPhase["zh-CN"]}
在每个四分之一周期中，物体位于距平衡位置 $x_0$ 以内的时间为 $\\frac{1}{\\omega}\\arcsin\\frac{x_0}{A}$，所以整个周期（四段）中，位移在两侧**超过** $x_0$ 的时间比例为
$$1 - \\frac{2}{\\pi}\\arcsin\\frac{x_0}{A}$$
由于物体在两端附近徘徊，它有一半以上的时间处在摆动的外侧一半。

> **注意。** 要计算平衡位置两侧和两个运动方向：每个周期有四段。比例不是 $1 - \\frac{x_0}{A}$。`,
  ),
  cases: timingCases,
  make(c) {
    const f = 100 * (1 - (2 / Math.PI) * Math.asin(c.x0 / c.A));
    return {
      prompt: ask(
        `A body oscillates in simple harmonic motion with amplitude $${c.A}\\ \\mathrm{cm}$ and period $${c.T}\\ \\mathrm{s}$. For what percentage of each period is it more than $${c.x0}\\ \\mathrm{cm}$ from equilibrium?`,
        `一个物体做简谐运动，振幅为 $${c.A}\\ \\mathrm{cm}$，周期为 $${c.T}\\ \\mathrm{s}$。每个周期中，它离平衡位置超过 $${c.x0}\\ \\mathrm{cm}$ 的时间占百分之多少？`,
      ),
      answer: fq(f),
      unit: "%",
      mistakes: [
        {
          value: fq(100 * (1 - c.x0 / c.A)),
          why: t("The speed is not uniform: the body lingers near the ends.", "速度不均匀：物体在两端附近徘徊。"),
        },
        {
          value: fq(100 * (2 / Math.PI) * Math.asin(c.x0 / c.A)),
          why: t("That is the fraction spent within $x_0$ of equilibrium.", "这是位于距平衡位置 $x_0$ 以内的时间比例。"),
        },
        {
          value: fq(100 * (1 - (1 / Math.PI) * Math.asin(c.x0 / c.A))),
          why: t("There are four pieces near equilibrium in each period, not two.", "每个周期中靠近平衡位置的有四段，不是两段。"),
        },
      ],
      solution: withCheck(
        t(
          `Within $x_0$ of equilibrium, each quarter period spends a phase $\\arcsin\\frac{${c.x0}}{${c.A}} \\approx ${sh(Math.asin(c.x0 / c.A))}\\ \\mathrm{rad}$ of its $\\frac{\\pi}{2}$, so a fraction $\\frac{2}{\\pi} \\times ${sh(Math.asin(c.x0 / c.A))} \\approx ${sh((2 / Math.PI) * Math.asin(c.x0 / c.A))}$ of the time is spent near the middle.\n\nThe rest, $1 - ${sh((2 / Math.PI) * Math.asin(c.x0 / c.A))} \\approx ${sh(f / 100)}$, that is $${qty(fq(f), "%")}$, is spent beyond $${c.x0}\\ \\mathrm{cm}$; the period does not matter.`,
          `在距平衡位置 $x_0$ 以内，每个四分之一周期占去 $\\frac{\\pi}{2}$ 中的 $\\arcsin\\frac{${c.x0}}{${c.A}} \\approx ${sh(Math.asin(c.x0 / c.A))}\\ \\mathrm{rad}$，所以有 $\\frac{2}{\\pi} \\times ${sh(Math.asin(c.x0 / c.A))} \\approx ${sh((2 / Math.PI) * Math.asin(c.x0 / c.A))}$ 的时间在中间附近。\n\n其余 $1 - ${sh((2 / Math.PI) * Math.asin(c.x0 / c.A))} \\approx ${sh(f / 100)}$，即 $${qty(fq(f), "%")}$ 的时间位移超过 $${c.x0}\\ \\mathrm{cm}$；与周期无关。`,
        ),
        t(
          `It is more than the share of distance, $1 - \\frac{${c.x0}}{${c.A}} \\approx ${sh(100 * (1 - c.x0 / c.A))}\\%$, since the body moves slowly far from equilibrium. ✓`,
          `它大于按距离计算的比例 $1 - \\frac{${c.x0}}{${c.A}} \\approx ${sh(100 * (1 - c.x0 / c.A))}\\%$，因为物体远离平衡位置时运动较慢。✓`,
        ),
      ),
    };
  },
});

/** timingInSimpleHarmonicMotion is the topic of the times at which an oscillator reaches given positions. */
export const timingInSimpleHarmonicMotion: TopicDef = {
  id: "timing-in-simple-harmonic-motion",
  title: t("Timing in Simple Harmonic Motion", "简谐运动中的时间"),
  summary: t(
    "Use the phase, ωt = arcsin(x/A), to time an oscillator: from equilibrium to a position, between positions on either side, and the share of a period spent beyond a position.",
    "用相位 ωt = arcsin(x/A) 计算振子的时间：从平衡位置到某位置、两侧两个位置之间，以及每个周期中超过某位置的时间比例。",
  ),
  strand: "mechanics",
  prerequisites: ["shm-from-the-differential-equation"],
  encompasses: [],
  intro: t(
    "An oscillator does not share its time evenly along its path: it rushes through the middle and dawdles at the ends. To find when it reaches a given point, we invert x = A sin ωt for the phase and convert phase into time, which explains, for instance, why a pendulum is most often seen near the ends of its swing.",
    "振子在路径上的时间分配并不均匀：它飞快地经过中间，在两端慢慢停留。要求它何时到达某点，就把 x = A sin ωt 反解出相位，再把相位换算成时间。这也解释了为什么摆总是最常被看到在摆动的两端附近。",
  ),
  knowledgePoints: [timeToPosition, timeBetween, fractionBeyond],
};

// Oscillations of floating bodies and liquid columns

/** BobCase is a floating cylinder H cm tall of relative density r, a U-tube column L cm long, and a buoy of waterline area A m² bobbing with period T s. */
interface BobCase {
  readonly H: number;
  readonly r: number;
  readonly L: number;
  readonly A: number;
  readonly T: number;
}

const bobCases: readonly BobCase[] = [
  { H: 20, r: 0.6, L: 40, A: 0.5, T: 1.2 },
  { H: 30, r: 0.5, L: 60, A: 1, T: 1.5 },
  { H: 12, r: 0.8, L: 25, A: 0.2, T: 0.9 },
  { H: 50, r: 0.4, L: 80, A: 2, T: 2 },
  { H: 15, r: 0.7, L: 30, A: 0.3, T: 1 },
  { H: 40, r: 0.9, L: 100, A: 1.5, T: 2.5 },
  { H: 25, r: 0.3, L: 50, A: 0.8, T: 1.8 },
  { H: 10, r: 0.75, L: 20, A: 0.1, T: 0.7 },
  { H: 60, r: 0.55, L: 120, A: 3, T: 3 },
  { H: 18, r: 0.65, L: 36, A: 0.6, T: 1.4 },
  { H: 35, r: 0.45, L: 70, A: 1.2, T: 2.2 },
  { H: 8, r: 0.85, L: 15, A: 0.05, T: 0.6 },
];

/** floatFigure draws an upright cylinder H tall floating with depth h below the water surface, to scale. */
const floatFigure = (H: number, h: number) => {
  const s = 130 / H;
  const yw = 40 + (H - h) * s;
  const body = [
    `<path d="M20 ${r2(yw)} H260" class="action" stroke-dasharray="6 4"/>`,
    `<rect class="accent" x="110" y="40" width="60" height="${r2(H * s)}"/>`,
    `<path d="M190 40 V${r2(40 + H * s)}" stroke-width="1"/>`,
    label(196, 40 + H * s * 0.25 + 4, "H", "start"),
    `<path d="M95 ${r2(yw)} V${r2(40 + H * s)}" stroke-width="1"/>`,
    label(89, (yw + 40 + H * s) / 2 + 4, "h", "end"),
  ].join("");
  return fig(
    svg(280, 185, body),
    "An upright cylinder of height H floats in water; the dashed line is the water surface, and the depth h of the cylinder is under water.",
    "高为 H 的圆柱竖直漂浮在水中；虚线是水面，圆柱有深度 h 浸在水下。",
  );
};

const bobbing = quantityKP({
  id: "period-of-a-bobbing-cylinder",
  title: t("Period of a floating cylinder bobbing up and down", "漂浮圆柱上下浮动的周期"),
  explanation: t(
    `A cylinder of cross-section $A$ floats upright with depth $h$ under water, where its weight equals the buoyancy, $mg = \\rho_w g A h$. Push it down a further $y$ and the buoyancy grows by $\\rho_w g A y$: a restoring force proportional to the displacement, a spring of stiffness $k = \\rho_w g A$. So it oscillates with
$$T = 2\\pi\\sqrt{\\frac{m}{\\rho_w gA}} = 2\\pi\\sqrt{\\frac{h}{g}},$$
the same period as a simple pendulum of length $h$. For a cylinder of relative density $r$ and height $H$, $h = rH$.

> **Watch out.** The length in the period is the depth under water, $h$, not the height of the cylinder; and the mass and area cancel. We neglect the water dragged along with the cylinder, which lengthens the real period a little.`,
    `截面积为 $A$ 的圆柱竖直漂浮，浸入水中的深度为 $h$，此时重力等于浮力，$mg = \\rho_w g A h$。再把它压下 $y$，浮力增加 $\\rho_w g A y$：回复力与位移成正比，相当于劲度系数 $k = \\rho_w g A$ 的弹簧。所以它的振动周期为
$$T = 2\\pi\\sqrt{\\frac{m}{\\rho_w gA}} = 2\\pi\\sqrt{\\frac{h}{g}}$$
与摆长为 $h$ 的单摆相同。对相对密度为 $r$、高为 $H$ 的圆柱，$h = rH$。

> **注意。** 周期中的长度是浸入水下的深度 $h$，不是圆柱的高度；质量和面积约去了。这里忽略了随圆柱一起运动的水，实际周期会稍长一些。`,
  ),
  cases: bobCases,
  figure: (c) => floatFigure(c.H, c.r * c.H),
  make(c) {
    const h = (c.r * c.H) / 100;
    const T = 2 * Math.PI * Math.sqrt(h / g);
    return {
      prompt: ask(
        `A uniform wooden cylinder $${c.H}\\ \\mathrm{cm}$ tall, of relative density $${c.r}$, floats upright in water. It is pushed down a little and released. What is the period of its bobbing?`,
        `一根高 $${c.H}\\ \\mathrm{cm}$、相对密度为 $${c.r}$ 的均匀木圆柱竖直漂浮在水中。把它稍微压下再松开。它上下浮动的周期是多少？`,
        takeG,
      ),
      answer: fq(T),
      unit: "s",
      mistakes: [
        {
          value: fq(2 * Math.PI * Math.sqrt(c.H / 100 / g)),
          why: t("The length that matters is the depth under water, $h = rH$.", "起作用的长度是浸入水下的深度 $h = rH$。"),
        },
        {
          value: fq(2 * Math.PI * Math.sqrt(h / c.r / g) * c.r),
          why: t("The relative density sets the depth; it does not multiply the period.", "相对密度决定深度，而不是去乘周期。"),
        },
        {
          value: fq(2 * Math.PI * Math.sqrt((c.r * c.H) / g)),
          why: t("Put the depth in metres.", "深度要用米。"),
        },
      ],
      solution: withCheck(
        t(
          `Floating, the cylinder sinks to depth $h = rH = ${c.r} \\times ${c.H} = ${r2(c.r * c.H)}\\ \\mathrm{cm} = ${r2(h)}\\ \\mathrm{m}$, and the buoyancy acts as a spring of stiffness $\\rho_w gA$.\n\n$T = 2\\pi\\sqrt{\\frac{h}{g}} = 2\\pi\\sqrt{\\frac{${r2(h)}}{9.8}} \\approx ${qty(fq(T), "s")}$.`,
          `漂浮时圆柱浸入深度 $h = rH = ${c.r} \\times ${c.H} = ${r2(c.r * c.H)}\\ \\mathrm{cm} = ${r2(h)}\\ \\mathrm{m}$，浮力相当于劲度系数为 $\\rho_w gA$ 的弹簧。\n\n$T = 2\\pi\\sqrt{\\frac{h}{g}} = 2\\pi\\sqrt{\\frac{${r2(h)}}{9.8}} \\approx ${qty(fq(T), "s")}$。`,
        ),
        t(
          `A pendulum $${r2(h * 100)}\\ \\mathrm{cm}$ long swings with the same period; a cylinder floating lower, as $r$ grows, bobs more slowly. ✓`,
          `长 $${r2(h * 100)}\\ \\mathrm{cm}$ 的单摆周期相同；$r$ 越大，圆柱浸得越深，浮动越慢。✓`,
        ),
      ),
    };
  },
});

/** uTubeFigure draws a U-tube with its two liquid surfaces displaced by y above and below the level, to scale with the column length. */
const uTubeFigure = () => {
  const body = [
    `<path d="M80 20 V140 a50 50 0 0 0 100 0 V20 M100 20 V140 a30 30 0 0 0 60 0 V20"/>`,
    `<path class="accent" d="M80 85 V140 a50 50 0 0 0 100 0 V55 H160 V140 a30 30 0 0 1 -60 0 V85 Z" fill="currentColor" fill-opacity="0.2"/>`,
    `<path d="M60 70 H200" stroke-width="1" stroke-dasharray="4 3"/>`,
    `<path d="M205 70 V55 M70 70 V85" stroke-width="1"/>`,
    label(211, 67, "y", "start"),
    label(64, 82, "y", "end"),
  ].join("");
  return fig(
    svg(260, 200, body),
    "A U-tube holding liquid: one surface stands a height y above the level of rest, shown dashed, and the other the same height y below it.",
    "装有液体的 U 形管：一侧液面比静止时的水平面（虚线）高 y，另一侧低 y。",
  );
};

const uTube = quantityKP({
  id: "period-of-liquid-in-a-u-tube",
  title: t("Period of a liquid sloshing in a U-tube", "U 形管中液体振荡的周期"),
  explanation: t(
    `A liquid column of total length $L$ (measured along the tube) and cross-section $A$ sits in a U-tube. If one surface rises by $y$, the other falls by $y$, and the extra height $2y$ of liquid on one side pushes back on the whole column with force $\\rho g A\\,(2y)$. The whole mass $\\rho AL$ moves together, so
$$\\rho AL\\,\\ddot y = -2\\rho gA\\,y, \\qquad T = 2\\pi\\sqrt{\\frac{L}{2g}}.$$
The density and cross-section cancel: mercury and water in the same tube with the same column length slosh with the same period.

> **Watch out.** The unbalanced height is $2y$, not $y$: one side rises as the other falls. And $L$ is the length of the whole column along the tube, not the height of one arm.`,
    `U 形管中有一段沿管长为 $L$、截面积为 $A$ 的液柱。若一侧液面升高 $y$，另一侧就降低 $y$，一侧多出的 $2y$ 高的液体以力 $\\rho g A\\,(2y)$ 推回整个液柱。整段质量 $\\rho AL$ 一起运动，所以
$$\\rho AL\\,\\ddot y = -2\\rho gA\\,y, \\qquad T = 2\\pi\\sqrt{\\frac{L}{2g}}$$
密度和截面积约去了：同一根管中同样长的水银柱和水柱振荡周期相同。

> **注意。** 不平衡的高度是 $2y$，不是 $y$：一侧升高的同时另一侧降低。$L$ 是沿管的整段液柱长度，不是一侧管的高度。`,
  ),
  cases: bobCases,
  figure: () => uTubeFigure(),
  make(c) {
    const L = c.L / 100;
    const T = 2 * Math.PI * Math.sqrt(L / (2 * g));
    return {
      prompt: ask(
        `A column of water $${c.L}\\ \\mathrm{cm}$ long, measured along the tube, fills the bottom of a U-tube of uniform bore. The water is disturbed and left to slosh. What is the period of its oscillation, ignoring friction?`,
        `一根粗细均匀的 U 形管底部装有沿管长 $${c.L}\\ \\mathrm{cm}$ 的水柱。扰动后让水自由振荡。不计摩擦，它的振荡周期是多少？`,
        takeG,
      ),
      answer: fq(T),
      unit: "s",
      mistakes: [
        {
          value: fq(2 * Math.PI * Math.sqrt(L / g)),
          why: t("The unbalanced height is $2y$: the restoring force is $2\\rho gAy$.", "不平衡的高度是 $2y$：回复力为 $2\\rho gAy$。"),
        },
        {
          value: fq(2 * Math.PI * Math.sqrt(L / (4 * g))),
          why: t("The whole column moves, so the mass is that of the full length $L$.", "整段液柱都在运动，所以质量对应全长 $L$。"),
        },
        {
          value: fq(2 * Math.PI * Math.sqrt(c.L / (2 * g))),
          why: t("Put the length in metres.", "长度要用米。"),
        },
      ],
      solution: withCheck(
        t(
          `When one surface rises $y$, the restoring force is $2\\rho gAy$ on the mass $\\rho AL$, so $\\omega^{2} = \\frac{2g}{L}$.\n\n$T = 2\\pi\\sqrt{\\frac{L}{2g}} = 2\\pi\\sqrt{\\frac{${r2(L)}}{2 \\times 9.8}} \\approx ${qty(fq(T), "s")}$.`,
          `一侧液面升高 $y$ 时，作用在质量 $\\rho AL$ 上的回复力为 $2\\rho gAy$，所以 $\\omega^{2} = \\frac{2g}{L}$。\n\n$T = 2\\pi\\sqrt{\\frac{L}{2g}} = 2\\pi\\sqrt{\\frac{${r2(L)}}{2 \\times 9.8}} \\approx ${qty(fq(T), "s")}$。`,
        ),
        t(
          `It equals the period of a pendulum of length $\\frac{L}{2} = ${r2(L / 2)}\\ \\mathrm{m}$, $2\\pi\\sqrt{\\frac{${r2(L / 2)}}{9.8}} \\approx ${sh(2 * Math.PI * Math.sqrt(L / 2 / g))}\\ \\mathrm{s}$. ✓`,
          `它等于摆长 $\\frac{L}{2} = ${r2(L / 2)}\\ \\mathrm{m}$ 的单摆周期 $2\\pi\\sqrt{\\frac{${r2(L / 2)}}{9.8}} \\approx ${sh(2 * Math.PI * Math.sqrt(L / 2 / g))}\\ \\mathrm{s}$。✓`,
        ),
      ),
    };
  },
});

const buoyMass = quantityKP({
  id: "mass-of-a-buoy-from-its-bobbing-period",
  title: t("The mass of a buoy from its bobbing period", "由浮标的浮动周期求其质量"),
  explanation: t(
    `A floating body with straight sides at the waterline, of waterline area $A$, is held by buoyancy acting as a spring of stiffness $k = \\rho_w gA$, whatever its shape below. From $T = 2\\pi\\sqrt{\\frac{m}{k}}$,
$$m = \\frac{kT^{2}}{4\\pi^{2}} = \\frac{\\rho_w gA\\,T^{2}}{4\\pi^{2}}.$$
Timing the bobbing of a buoy or a boat thus weighs it without a scale.

> **Watch out.** The stiffness uses the area at the **waterline**, and the density of the water, not of the buoy. Square the period.`,
    `浮体在水线处侧壁竖直、水线面积为 $A$ 时，无论水下形状如何，浮力都相当于劲度系数 $k = \\rho_w gA$ 的弹簧。由 $T = 2\\pi\\sqrt{\\frac{m}{k}}$ 得
$$m = \\frac{kT^{2}}{4\\pi^{2}} = \\frac{\\rho_w gA\\,T^{2}}{4\\pi^{2}}$$
因此测出浮标或船浮动的周期，就能不用秤称出它的质量。

> **注意。** 劲度系数用的是**水线**处的面积和水的密度，不是浮标的密度。周期要平方。`,
  ),
  cases: bobCases,
  make(c) {
    const k = RHO_W * g * c.A;
    const m = (k * c.T * c.T) / (4 * Math.PI * Math.PI);
    return {
      prompt: ask(
        `A buoy with vertical sides at the waterline has a waterline area of $${c.A}\\ \\mathrm{m^2}$. Floating in fresh water ($\\rho_w = 1000\\ \\mathrm{kg/m^3}$), it bobs up and down with a period of $${c.T}\\ \\mathrm{s}$. What is its mass?`,
        `一个浮标在水线处侧壁竖直，水线面积为 $${c.A}\\ \\mathrm{m^2}$。它漂浮在淡水中（$\\rho_w = 1000\\ \\mathrm{kg/m^3}$），上下浮动的周期为 $${c.T}\\ \\mathrm{s}$。它的质量是多少？`,
        takeG,
      ),
      answer: fq(m),
      unit: "kg",
      mistakes: [
        {
          value: fq((k * c.T) / (4 * Math.PI * Math.PI)),
          why: t("$m = \\frac{kT^{2}}{4\\pi^{2}}$: square the period.", "$m = \\frac{kT^{2}}{4\\pi^{2}}$：周期要平方。"),
        },
        {
          value: fq((k * c.T * c.T) / (2 * Math.PI)),
          why: t("Squaring $\\frac{T}{2\\pi}$ gives $4\\pi^{2}$ in the denominator.", "$\\frac{T}{2\\pi}$ 平方后分母是 $4\\pi^{2}$。"),
        },
        {
          value: fq((RHO_W * c.A * c.T * c.T) / (4 * Math.PI * Math.PI)),
          why: t("The stiffness is $\\rho_w gA$: include $g$.", "劲度系数是 $\\rho_w gA$：别漏掉 $g$。"),
        },
      ],
      solution: withCheck(
        t(
          `The buoyancy acts as a spring of stiffness $k = \\rho_w gA = 1000 \\times 9.8 \\times ${c.A} = ${sh(k)}\\ \\mathrm{N/m}$.\n\n$m = \\frac{kT^{2}}{4\\pi^{2}} = \\frac{${sh(k)} \\times ${c.T}^{2}}{4\\pi^{2}} \\approx ${qty(fq(m), "kg")}$.`,
          `浮力相当于劲度系数 $k = \\rho_w gA = 1000 \\times 9.8 \\times ${c.A} = ${sh(k)}\\ \\mathrm{N/m}$ 的弹簧。\n\n$m = \\frac{kT^{2}}{4\\pi^{2}} = \\frac{${sh(k)} \\times ${c.T}^{2}}{4\\pi^{2}} \\approx ${qty(fq(m), "kg")}$。`,
        ),
        t(
          `Floating, it sinks to a depth $\\frac{m}{\\rho_wA} \\approx ${sh(m / (RHO_W * c.A))}\\ \\mathrm{m}$, and $2\\pi\\sqrt{\\frac{${sh(m / (RHO_W * c.A))}}{9.8}} \\approx ${sh(2 * Math.PI * Math.sqrt(m / (RHO_W * c.A) / g))}\\ \\mathrm{s}$, the period given. ✓`,
          `漂浮时它浸入深度 $\\frac{m}{\\rho_wA} \\approx ${sh(m / (RHO_W * c.A))}\\ \\mathrm{m}$，$2\\pi\\sqrt{\\frac{${sh(m / (RHO_W * c.A))}}{9.8}} \\approx ${sh(2 * Math.PI * Math.sqrt(m / (RHO_W * c.A) / g))}\\ \\mathrm{s}$，正是所给周期。✓`,
        ),
      ),
    };
  },
});

/** oscillationsOfFloatingBodiesAndLiquidColumns is the topic of the oscillations whose restoring force is the weight of displaced liquid. */
export const oscillationsOfFloatingBodiesAndLiquidColumns: TopicDef = {
  id: "oscillations-of-floating-bodies-and-liquid-columns",
  title: t("Oscillations of Floating Bodies and Liquid Columns", "浮体与液柱的振动"),
  summary: t(
    "Treat buoyancy and unbalanced liquid as springs: the period of a bobbing cylinder, of a liquid in a U-tube, and the mass of a buoy from its period.",
    "把浮力和不平衡的液体看作弹簧：漂浮圆柱的浮动周期、U 形管中液体的振荡周期，以及由周期求浮标的质量。",
  ),
  strand: "mechanics",
  prerequisites: ["shm-from-the-differential-equation", "buoyancy"],
  encompasses: [],
  intro: t(
    "A floating body pushed down feels extra buoyancy in proportion to how far it is pushed; a liquid raised on one side of a U-tube is pushed back in proportion to how far it is raised. Both restoring forces are linear, so both systems oscillate in simple harmonic motion, and the familiar formula T = 2π√(m/k) gives their periods.",
    "漂浮的物体被压下时，所受的额外浮力与压下的距离成正比；U 形管一侧升高的液体被推回的力与升高的距离成正比。两种回复力都是线性的，所以两个系统都做简谐运动，用熟悉的公式 T = 2π√(m/k) 就能求出周期。",
  ),
  knowledgePoints: [bobbing, uTube, buoyMass],
};

// Forces on dams by integration

/** damFigure draws a vertical dam face holding water H deep, with pressure arrows growing with depth, to scale. */
const damFigure = (H: number) => {
  const s = 130 / H;
  const [xw, y0] = [200, 30];
  const yb = y0 + H * s;
  const arrows: string[] = [];
  for (let i = 1; i <= 4; i++) {
    const y = y0 + (H * s * i) / 4.4;
    const len = (y - y0) * 0.6;
    arrows.push(arrow(xw - len, y, xw, y));
  }
  const body = [
    `<path d="M${xw} 15 V${r2(yb)} H250 V15 Z" fill="currentColor" fill-opacity="0.25"/>`,
    `<path class="accent" d="M20 ${y0} H${xw}" stroke-dasharray="6 4"/>`,
    ground(10, 280, yb),
    `<path class="accent" d="M${xw} ${y0} L${r2(xw - H * s * 0.6)} ${r2(yb)} H${xw}" stroke-width="1" stroke-dasharray="3 3"/>`,
    ...arrows,
    `<path d="M40 ${y0} V${r2(yb)}" stroke-width="1"/>`,
    label(34, (y0 + yb) / 2 + 4, "H", "end"),
  ].join("");
  return fig(
    svg(290, r2(yb + 15), body),
    "Water of depth H stands against the vertical face of a dam; arrows show the pressure on the face growing in proportion to depth, from zero at the surface.",
    "深为 H 的水靠在坝的竖直面上；箭头表示坝面所受压强随深度成正比增大，在水面处为零。",
  );
};

/** DamCase is a dam face w m wide holding water H m deep, with a gate a m tall and b m wide whose top is d m below the surface. */
interface DamCase {
  readonly H: number;
  readonly w: number;
  readonly d: number;
  readonly a: number;
  readonly b: number;
}

const damCases: readonly DamCase[] = [
  { H: 20, w: 50, d: 3, a: 2, b: 1.5 },
  { H: 10, w: 30, d: 1, a: 1.5, b: 1 },
  { H: 35, w: 120, d: 5, a: 3, b: 2 },
  { H: 8, w: 15, d: 0.5, a: 1, b: 0.8 },
  { H: 50, w: 200, d: 10, a: 4, b: 3 },
  { H: 15, w: 40, d: 2, a: 2.5, b: 1.2 },
  { H: 25, w: 80, d: 4, a: 1.8, b: 2.5 },
  { H: 6, w: 12, d: 1.5, a: 0.8, b: 0.6 },
  { H: 40, w: 150, d: 8, a: 5, b: 4 },
  { H: 12, w: 25, d: 2.5, a: 1.2, b: 1.5 },
  { H: 30, w: 90, d: 6, a: 2, b: 1 },
  { H: 18, w: 60, d: 0.8, a: 3, b: 2 },
];

const damIdea = t(
  `The pressure of still water grows with depth, $p = \\rho g y$ above atmospheric. On a vertical face the force on a thin strip of width $w$ and height $dy$ at depth $y$ is $dF = \\rho g y\\,w\\,dy$; adding the strips is an integral.`,
  `静水的压强随深度增大，比大气压高出 $p = \\rho g y$。在竖直面上，深度 $y$ 处宽 $w$、高 $dy$ 的细条受力 $dF = \\rho g y\\,w\\,dy$；把这些细条加起来就是积分。`,
);

const damForce = quantityKP({
  id: "force-of-water-on-a-dam",
  title: t("Total force of water on a dam", "水对坝的总作用力"),
  explanation: t(
    `${damIdea.en}
Over the whole face, from the surface to the depth $H$,
$$F = \\int_0^{H}\\rho g w y\\,dy = \\tfrac12\\rho g w H^{2}.$$
It is the average pressure, that at half the depth, times the area. Doubling the depth quadruples the force, while the length of the lake behind makes no difference.

> **Watch out.** The pressure is not $\\rho gH$ all the way down: that doubles the answer. Only the depth matters, not how much water is held back. Atmospheric pressure acts on both sides of the dam and cancels.`,
    `${damIdea["zh-CN"]}
在整个坝面上，从水面到深度 $H$，
$$F = \\int_0^{H}\\rho g w y\\,dy = \\tfrac12\\rho g w H^{2}$$
它等于平均压强（即一半深度处的压强）乘以面积。深度加倍，力变为四倍，而坝后湖的长度毫无影响。

> **注意。** 压强并不是处处为 $\\rho gH$：那样会使结果加倍。起作用的只是深度，而不是挡住多少水。大气压作用在坝的两侧，相互抵消。`,
  ),
  cases: damCases,
  figure: (c) => damFigure(c.H),
  make(c) {
    const F = 0.5 * RHO_W * g * c.w * c.H * c.H;
    return {
      prompt: ask(
        `A dam with a vertical face $${c.w}\\ \\mathrm{m}$ wide holds back fresh water $${c.H}\\ \\mathrm{m}$ deep. What is the total force of the water on the dam, not counting the atmosphere?`,
        `一座坝的竖直坝面宽 $${c.w}\\ \\mathrm{m}$，挡住深 $${c.H}\\ \\mathrm{m}$ 的淡水。不计大气压，水对坝的总作用力是多少？`,
        takeG,
      ),
      answer: fq(F),
      unit: "N",
      mistakes: [
        {
          value: fq(2 * F),
          why: t(
            "The pressure grows from zero at the surface: its average is $\\rho g\\frac{H}{2}$.",
            "压强从水面处的零开始增大：平均值为 $\\rho g\\frac{H}{2}$。",
          ),
        },
        {
          value: fq(0.5 * RHO_W * g * c.w * c.H),
          why: t(
            "Integrating $y\\,dy$ gives $\\frac{H^{2}}{2}$: the force grows as the square of the depth.",
            "积分 $y\\,dy$ 得 $\\frac{H^{2}}{2}$：力与深度的平方成正比。",
          ),
        },
        {
          value: fq(0.5 * RHO_W * c.w * c.H * c.H),
          why: t("Pressure is $\\rho gy$: include $g$.", "压强是 $\\rho gy$：别漏掉 $g$。"),
        },
      ],
      solution: withCheck(
        t(
          `Integrating the pressure $\\rho gy$ over the face: $F = \\tfrac12\\rho gwH^{2}$.\n\n$F = \\tfrac12 \\times 1000 \\times 9.8 \\times ${c.w} \\times ${c.H}^{2} \\approx ${qty(fq(F), "N")}$.`,
          `对坝面上的压强 $\\rho gy$ 积分：$F = \\tfrac12\\rho gwH^{2}$。\n\n$F = \\tfrac12 \\times 1000 \\times 9.8 \\times ${c.w} \\times ${c.H}^{2} \\approx ${qty(fq(F), "N")}$。`,
        ),
        t(
          `The pressure at half depth is $1000 \\times 9.8 \\times ${r2(c.H / 2)} = ${sh(RHO_W * g * (c.H / 2))}\\ \\mathrm{Pa}$, and times the area $${c.w * c.H}\\ \\mathrm{m^2}$ it gives the same $${sh(F)}\\ \\mathrm{N}$. ✓`,
          `一半深度处的压强为 $1000 \\times 9.8 \\times ${r2(c.H / 2)} = ${sh(RHO_W * g * (c.H / 2))}\\ \\mathrm{Pa}$，乘以面积 $${c.w * c.H}\\ \\mathrm{m^2}$ 得到同样的 $${sh(F)}\\ \\mathrm{N}$。✓`,
        ),
      ),
    };
  },
});

const damTorque = quantityKP({
  id: "torque-of-water-about-the-base-of-a-dam",
  title: t("Torque of water about the base of a dam", "水对坝底的力矩"),
  explanation: t(
    `${damIdea.en}
The water also tends to overturn the dam about its base. A strip at depth $y$ is $H - y$ above the base, so its torque is $dF\\,(H - y)$, and
$$\\tau = \\int_0^{H}\\rho g w y(H - y)\\,dy = \\tfrac16\\rho g w H^{3}.$$
Dividing by the force $\\tfrac12\\rho gwH^{2}$ shows that the resultant acts $\\frac{H}{3}$ above the base, not at half the depth.

> **Watch out.** The lever arm of each strip is its height above the base, $H - y$, not its depth $y$. The resultant does not act at the middle of the face: the deep water pushes hardest.`,
    `${damIdea["zh-CN"]}
水还有使坝绕坝底翻倒的趋势。深度 $y$ 处的细条在坝底以上 $H - y$ 处，它的力矩为 $dF\\,(H - y)$，所以
$$\\tau = \\int_0^{H}\\rho g w y(H - y)\\,dy = \\tfrac16\\rho g w H^{3}$$
除以力 $\\tfrac12\\rho gwH^{2}$ 可知，合力作用在坝底以上 $\\frac{H}{3}$ 处，而不是一半深度处。

> **注意。** 每一细条的力臂是它在坝底以上的高度 $H - y$，不是它的深度 $y$。合力不作用在坝面中间：深处的水推得最用力。`,
  ),
  cases: damCases,
  figure: (c) => damFigure(c.H),
  make(c) {
    const tau = (RHO_W * g * c.w * c.H ** 3) / 6;
    return {
      prompt: ask(
        `A dam with a vertical face $${c.w}\\ \\mathrm{m}$ wide holds back fresh water $${c.H}\\ \\mathrm{m}$ deep. What torque does the water exert about the bottom edge of the face, not counting the atmosphere?`,
        `一座坝的竖直坝面宽 $${c.w}\\ \\mathrm{m}$，挡住深 $${c.H}\\ \\mathrm{m}$ 的淡水。不计大气压，水对坝面底边的力矩是多少？`,
        takeG,
      ),
      answer: fq(tau),
      unit: "N·m",
      mistakes: [
        {
          value: fq((RHO_W * g * c.w * c.H ** 3) / 4),
          why: t(
            "The resultant acts $\\frac{H}{3}$ above the base, not $\\frac{H}{2}$.",
            "合力作用在坝底以上 $\\frac{H}{3}$ 处，不是 $\\frac{H}{2}$。",
          ),
        },
        {
          value: fq((RHO_W * g * c.w * c.H ** 3) / 3),
          why: t(
            "The lever arm of a strip is its height above the base, $H - y$, not its depth.",
            "细条的力臂是它在坝底以上的高度 $H - y$，不是深度。",
          ),
        },
        {
          value: fq((RHO_W * g * c.w * c.H ** 3) / 2),
          why: t(
            "That multiplies the force by the full depth $H$; the resultant acts at $\\frac{H}{3}$.",
            "这是把力乘以了整个深度 $H$；合力作用在 $\\frac{H}{3}$ 处。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `A strip at depth $y$ has lever arm $H - y$ about the base, so $\\tau = \\int_0^{H}\\rho gwy(H - y)\\,dy = \\rho gw\\left(\\frac{H^{3}}{2} - \\frac{H^{3}}{3}\\right) = \\tfrac16\\rho gwH^{3}$.\n\n$\\tau = \\tfrac16 \\times 1000 \\times 9.8 \\times ${c.w} \\times ${c.H}^{3} \\approx ${qty(fq(tau), "N·m")}$.`,
          `深度 $y$ 处的细条对坝底的力臂为 $H - y$，所以 $\\tau = \\int_0^{H}\\rho gwy(H - y)\\,dy = \\rho gw\\left(\\frac{H^{3}}{2} - \\frac{H^{3}}{3}\\right) = \\tfrac16\\rho gwH^{3}$。\n\n$\\tau = \\tfrac16 \\times 1000 \\times 9.8 \\times ${c.w} \\times ${c.H}^{3} \\approx ${qty(fq(tau), "N·m")}$。`,
        ),
        t(
          `The force is $\\tfrac12\\rho gwH^{2} \\approx ${sh(0.5 * RHO_W * g * c.w * c.H * c.H)}\\ \\mathrm{N}$; acting at $\\frac{H}{3} = ${sh(c.H / 3)}\\ \\mathrm{m}$ it gives the same torque. ✓`,
          `力为 $\\tfrac12\\rho gwH^{2} \\approx ${sh(0.5 * RHO_W * g * c.w * c.H * c.H)}\\ \\mathrm{N}$，作用在 $\\frac{H}{3} = ${sh(c.H / 3)}\\ \\mathrm{m}$ 处，给出同样的力矩。✓`,
        ),
      ),
    };
  },
});

/** gateFigure draws a vertical rectangular gate a tall with its top d below the water surface, to scale. */
const gateFigure = (d: number, a: number) => {
  const s = 130 / (d + a + 0.5);
  const [x0, y0] = [60, 25];
  const yt = y0 + d * s;
  const yb = yt + a * s;
  const body = [
    `<path d="M${x0} ${y0} H250" class="accent" stroke-dasharray="6 4"/>`,
    `<path d="M${x0} 15 V${r2(yb + 0.5 * s)} H250"/>`,
    `<rect class="action" x="${x0 - 4}" y="${r2(yt)}" width="8" height="${r2(a * s)}" fill="currentColor"/>`,
    `<path d="M40 ${y0} V${r2(yt)}" stroke-width="1"/>`,
    label(34, (y0 + yt) / 2 + 4, "d", "end"),
    `<path d="M80 ${r2(yt)} V${r2(yb)}" stroke-width="1"/>`,
    label(86, (yt + yb) / 2 + 4, "a", "start"),
  ].join("");
  return fig(
    svg(270, r2(yb + 0.5 * s + 12), body),
    "A side view of a tank wall holding water: a vertical gate of height a is set in the wall, its top a depth d below the water surface.",
    "盛水池壁的侧视图：壁上装有高为 a 的竖直闸门，闸门顶部在水面以下深度 d 处。",
  );
};

const gateForce = quantityKP({
  id: "force-on-a-submerged-vertical-gate",
  title: t("Force on a submerged vertical gate", "水下竖直闸门受到的力"),
  explanation: t(
    `${damIdea.en}
For a rectangular gate of width $b$ and height $a$ whose top is a depth $d$ below the surface, integrate from $d$ to $d + a$:
$$F = \\int_d^{d + a}\\rho g b y\\,dy = \\rho g b a\\left(d + \\frac{a}{2}\\right).$$
This is the pressure at the gate's centre, $\\rho g\\left(d + \\frac{a}{2}\\right)$, times its area $ab$.

> **Watch out.** Use the depth of the gate's centre, not of its top or its bottom. Depths are measured from the surface, not from the floor.`,
    `${damIdea["zh-CN"]}
对宽 $b$、高 $a$、顶部在水面以下深度 $d$ 处的矩形闸门，从 $d$ 积分到 $d + a$：
$$F = \\int_d^{d + a}\\rho g b y\\,dy = \\rho g b a\\left(d + \\frac{a}{2}\\right)$$
它等于闸门中心处的压强 $\\rho g\\left(d + \\frac{a}{2}\\right)$ 乘以闸门面积 $ab$。

> **注意。** 要用闸门中心的深度，而不是顶部或底部的深度。深度从水面量起，不是从池底量起。`,
  ),
  cases: damCases,
  figure: (c) => gateFigure(c.d, c.a),
  make(c) {
    const F = RHO_W * g * c.b * c.a * (c.d + c.a / 2);
    return {
      prompt: ask(
        `A vertical rectangular gate $${c.b}\\ \\mathrm{m}$ wide and $${c.a}\\ \\mathrm{m}$ tall is set in the wall of a water tank, its top edge $${c.d}\\ \\mathrm{m}$ below the surface. What is the force of the water on the gate, not counting the atmosphere?`,
        `水池壁上装有一扇宽 $${c.b}\\ \\mathrm{m}$、高 $${c.a}\\ \\mathrm{m}$ 的竖直矩形闸门，其上边缘在水面以下 $${c.d}\\ \\mathrm{m}$ 处。不计大气压，水对闸门的作用力是多少？`,
        takeG,
      ),
      answer: fq(F),
      unit: "N",
      mistakes: [
        {
          value: fq(RHO_W * g * c.b * c.a * c.d),
          why: t(
            "That uses the depth of the top edge; the average is at the centre, $d + \\frac{a}{2}$.",
            "这是用了上边缘的深度；平均压强在中心，深度为 $d + \\frac{a}{2}$。",
          ),
        },
        {
          value: fq(RHO_W * g * c.b * c.a * (c.d + c.a)),
          why: t("That uses the depth of the bottom edge; use the centre.", "这是用了下边缘的深度；要用中心。"),
        },
        {
          value: fq(0.5 * RHO_W * g * c.b * c.a * c.a),
          why: t(
            "The gate's top is already $d$ below the surface: integrate from $d$, not from $0$.",
            "闸门顶部已在水面以下 $d$：要从 $d$ 开始积分，而不是从 $0$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `The gate's centre is at depth $d + \\frac{a}{2} = ${c.d} + ${r2(c.a / 2)} = ${r2(c.d + c.a / 2)}\\ \\mathrm{m}$, where the pressure is $1000 \\times 9.8 \\times ${r2(c.d + c.a / 2)} = ${sh(RHO_W * g * (c.d + c.a / 2))}\\ \\mathrm{Pa}$.\n\n$F = ${sh(RHO_W * g * (c.d + c.a / 2))} \\times ${c.b} \\times ${c.a} \\approx ${qty(fq(F), "N")}$.`,
          `闸门中心的深度为 $d + \\frac{a}{2} = ${c.d} + ${r2(c.a / 2)} = ${r2(c.d + c.a / 2)}\\ \\mathrm{m}$，该处压强为 $1000 \\times 9.8 \\times ${r2(c.d + c.a / 2)} = ${sh(RHO_W * g * (c.d + c.a / 2))}\\ \\mathrm{Pa}$。\n\n$F = ${sh(RHO_W * g * (c.d + c.a / 2))} \\times ${c.b} \\times ${c.a} \\approx ${qty(fq(F), "N")}$。`,
        ),
        t(
          `By the integral, $\\tfrac12\\rho gb\\left[(d + a)^{2} - d^{2}\\right] = \\tfrac12 \\times 9800 \\times ${c.b} \\times (${r2(c.d + c.a)}^{2} - ${c.d}^{2}) \\approx ${sh(0.5 * RHO_W * g * c.b * ((c.d + c.a) ** 2 - c.d ** 2))}\\ \\mathrm{N}$. ✓`,
          `用积分：$\\tfrac12\\rho gb\\left[(d + a)^{2} - d^{2}\\right] = \\tfrac12 \\times 9800 \\times ${c.b} \\times (${r2(c.d + c.a)}^{2} - ${c.d}^{2}) \\approx ${sh(0.5 * RHO_W * g * c.b * ((c.d + c.a) ** 2 - c.d ** 2))}\\ \\mathrm{N}$。✓`,
        ),
      ),
    };
  },
});

/** forcesOnDamsByIntegration is the topic of the force and torque of water on vertical walls found by integrating pressure over depth. */
export const forcesOnDamsByIntegration: TopicDef = {
  id: "forces-on-dams-by-integration",
  title: t("Forces on Dams by Integration", "用积分求坝受到的力"),
  summary: t(
    "Integrate the pressure ρgy over a vertical face: the total force on a dam, its torque about the base, and the force on a submerged gate.",
    "在竖直面上对压强 ρgy 积分：坝受到的总力、对坝底的力矩，以及水下闸门受到的力。",
  ),
  strand: "mechanics",
  prerequisites: ["pressure-in-a-liquid"],
  encompasses: [],
  intro: t(
    "The pressure on a dam is not uniform: it is zero at the surface and greatest at the bottom. To find the total force and where it acts, we split the face into thin horizontal strips, each at its own pressure, and add them with an integral, the method engineers use to design dams, lock gates and sea walls.",
    "坝受到的压强并不均匀：水面处为零，底部最大。要求总力及其作用点，就把坝面分成许多水平细条，每条有自己的压强，再用积分把它们加起来。工程师设计坝、船闸闸门和海堤时用的正是这种方法。",
  ),
  knowledgePoints: [damForce, damTorque, gateForce],
};
