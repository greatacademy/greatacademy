import type { Figure, KnowledgePointDef, Problem, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { Q } from "@ga/subject-math";
import { qty, quantityProblem, show, toQ } from "@ga/subject-physics";
import { withCheck } from "./sound.ts";

/** num reads a floating-point result as an exact Q to eight significant figures, so that tiny and huge values survive. */
const num = (x: number): Q => toQ(String(Number(x.toPrecision(8))));
/** sh writes a number as LaTeX to `digits` significant figures. */
const sh = (x: number, digits = 3): string => show(num(x), digits);
/** qv writes a number with its unit as LaTeX to `digits` significant figures. */
const qv = (x: number, unit: string, digits = 3): string => qty(num(x), unit, digits);

/** K is Boltzmann's constant in J/K and KEV in eV/K. */
const K = 1.380649e-23;
const KEV = 8.617e-5;
/** H is Planck's constant in J·s. */
const H = 6.62607e-34;
/** ME is the electron's mass in kg. */
const ME = 9.109e-31;
/** RG is the gas constant in J/(mol·K). */
const RG = 8.314;
/** A_RAD is the radiation constant 4σ/c in J/(m³·K⁴). */
const A_RAD = 7.566e-16;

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
  readonly figure?: Figure;
}

/** apart tells whether two values differ by more than a thousandth, so that a mistake never equals the answer. */
const apart = (a: number, b: number): boolean => Math.abs(a - b) > 1e-3 * Math.max(Math.abs(a), Math.abs(b), 1e-12);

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
      ...(kept.length > 0 && { mistakes: kept.map((m) => ({ value: num(m.x), why: m.why })) }),
      solution: withCheck(w.reason, w.check),
    });
    return w.figure ? { ...p, figure: w.figure } : p;
  },
});

// Negative temperature

/** spinCases are the energy gap ε in meV and the fraction of spins in the upper state. */
const spinCases: readonly (readonly [number, number])[] = [
  [0.1, 0.4],
  [0.1, 0.6],
  [0.05, 0.75],
  [1, 0.9],
  [1, 0.1],
  [0.2, 0.55],
  [0.02, 0.52],
  [0.5, 0.3],
  [0.5, 0.7],
  [2, 0.99],
  [0.01, 0.45],
  [0.3, 0.8],
];

const negIntro = (enExtra: string, zhExtra: string): Text =>
  t(
    `Take $N$ spins, each either in a lower state or in an upper state a gap $\\varepsilon$ above it. In equilibrium the populations follow the Boltzmann factor,

$$\\frac{N_\\uparrow}{N_\\downarrow} = e^{-\\varepsilon/kT}\\quad\\Rightarrow\\quad T = \\frac{\\varepsilon}{k\\ln(N_\\downarrow/N_\\uparrow)},$$

with $k = 8.617 \\times 10^{-5}\\ \\mathrm{eV/K}$. The entropy is largest when half the spins are up. Past that point, adding energy **lowers** the entropy, so $\\frac{1}{T} = \\frac{\\partial S}{\\partial U}$ is negative. Such a **negative temperature** is hotter than any positive one: in contact with an ordinary body it gives energy away. It needs a system whose energy has a ceiling, as nuclear spins in a magnet do, or the inverted population of a laser.

${enExtra}`,
    `取 $N$ 个自旋，每个处于下态，或处于比下态高 $\\varepsilon$ 的上态。平衡时布居数服从玻尔兹曼因子：

$$\\frac{N_\\uparrow}{N_\\downarrow} = e^{-\\varepsilon/kT}\\quad\\Rightarrow\\quad T = \\frac{\\varepsilon}{k\\ln(N_\\downarrow/N_\\uparrow)},$$

其中 $k = 8.617 \\times 10^{-5}\\ \\mathrm{eV/K}$。一半自旋朝上时熵最大。越过这一点，再加能量反而**降低**熵，所以 $\\frac{1}{T} = \\frac{\\partial S}{\\partial U}$ 为负。这样的**负温度**比任何正温度都热：与普通物体接触时它会放出能量。它需要能量有上限的系统，例如磁场中的核自旋，或激光器中粒子数反转的介质。

${zhExtra}`,
  );

const tempKP = quantityKP(
  "temperature-from-spin-populations",
  t("The temperature from spin populations", "由自旋布居求温度"),
  negIntro(
    `> **Watch out.** Take the logarithm of lower over upper. When more spins are up the logarithm is negative, and so is $T$.`,
    `> **注意。** 取下态比上态的对数。上态的自旋较多时，对数为负，$T$ 也为负。`,
  ),
  spinCases,
  ([e, p]) => {
    const r = (1 - p) / p;
    const T = (e * 1e-3) / (KEV * Math.log(r));
    return {
      prompt: t(
        `Spins have two states $${e}\\ \\mathrm{meV}$ apart, and $${sh(p * 100)}\\%$ of them are in the upper state. What is the spin temperature? ($k = 8.617 \\times 10^{-5}\\ \\mathrm{eV/K}$)`,
        `自旋有两个相距 $${e}\\ \\mathrm{meV}$ 的状态，其中 $${sh(p * 100)}\\%$ 处于上态。自旋温度是多少？（$k = 8.617 \\times 10^{-5}\\ \\mathrm{eV/K}$）`,
      ),
      answer: T,
      unit: "K",
      mistakes: [
        miss(-T, "Take ln(N↓/N↑), lower over upper.", "取 ln(N↓/N↑)，下态比上态。"),
        miss(T * Math.LN10, "Use the natural logarithm.", "要用自然对数。"),
        miss(
          (e * 1e-3) / (KEV * Math.log(1 / p)),
          "Compare the upper population with the lower one, not with all the spins.",
          "要把上态布居与下态比较，不是与全部自旋比较。",
        ),
      ],
      reason: t(
        `$\\frac{N_\\downarrow}{N_\\uparrow} = \\frac{${sh(1 - p)}}{${sh(p)}} \\approx ${sh(r)}$, so

$$T = \\frac{${sh(e * 1e-3)}\\ \\mathrm{eV}}{8.617 \\times 10^{-5}\\ \\mathrm{eV/K} \\times \\ln ${sh(r)}} \\approx ${qv(T, "K")}.$$`,
        `$\\frac{N_\\downarrow}{N_\\uparrow} = \\frac{${sh(1 - p)}}{${sh(p)}} \\approx ${sh(r)}$，所以

$$T = \\frac{${sh(e * 1e-3)}\\ \\mathrm{eV}}{8.617 \\times 10^{-5}\\ \\mathrm{eV/K} \\times \\ln ${sh(r)}} \\approx ${qv(T, "K")}.$$`,
      ),
      check: t(
        p > 0.5
          ? `More than half the spins are up, so the temperature is negative. ✓`
          : `Fewer than half the spins are up, so the temperature is positive. ✓`,
        p > 0.5 ? `一半以上的自旋朝上，所以温度为负。✓` : `朝上的自旋不到一半，所以温度为正。✓`,
      ),
    };
  },
);

/** fractions are fractions of spins in the upper state. */
const fractions: readonly number[] = [0.5, 0.1, 0.25, 0.01, 0.9, 0.75, 0.3, 0.6, 0.05, 0.99, 0.4, 0.8];

const entropyKP = quantityKP(
  "entropy-of-a-two-state-system",
  t("The entropy of a two-state system", "二态系统的熵"),
  negIntro(
    `Counting the ways to choose which spins are up, with Stirling's approximation, gives the entropy per spin when a fraction $p$ is up:

$$\\frac{S}{Nk} = -\\left[p\\ln p + (1 - p)\\ln(1 - p)\\right].$$

It is zero when all spins point one way and largest, $\\ln 2$, at $p = \\frac{1}{2}$. The left half of the curve has positive temperatures, the right half negative ones.

> **Watch out.** Both terms enter, and the result is positive; natural logarithms give it in units of $k$.`,
    `用斯特林近似数出选择哪些自旋朝上的方式数，得到一部分 $p$ 朝上时每个自旋的熵：

$$\\frac{S}{Nk} = -\\left[p\\ln p + (1 - p)\\ln(1 - p)\\right].$$

所有自旋同向时它为零，$p = \\frac{1}{2}$ 时最大，为 $\\ln 2$。曲线左半对应正温度，右半对应负温度。

> **注意。** 两项都要算，结果为正；用自然对数时以 $k$ 为单位。`,
  ),
  fractions,
  (p) => {
    const s = -(p * Math.log(p) + (1 - p) * Math.log(1 - p));
    return {
      prompt: t(
        `In a large system of two-state spins, a fraction $${p}$ is in the upper state. What is the entropy per spin, in units of $k$?`,
        `一个由二态自旋组成的大系统中，有 $${p}$ 的比例处于上态。每个自旋的熵是多少（以 $k$ 为单位）？`,
      ),
      answer: s,
      unit: "",
      mistakes: [
        miss(-p * Math.log(p), "Include the spins in the lower state too.", "下态的自旋也要算上。"),
        miss(s / Math.LN2, "That is in bits; in units of k use natural logarithms.", "那是以比特计的；以 k 为单位要用自然对数。"),
        miss(Math.LN2, "ln 2 is only the maximum, at p = 1/2.", "ln 2 只是 p = 1/2 时的最大值。"),
      ],
      reason: t(
        `$$\\frac{S}{Nk} = -\\left[${p}\\ln ${p} + ${sh(1 - p)}\\ln ${sh(1 - p)}\\right] \\approx ${sh(s)}.$$`,
        `$$\\frac{S}{Nk} = -\\left[${p}\\ln ${p} + ${sh(1 - p)}\\ln ${sh(1 - p)}\\right] \\approx ${sh(s)}.$$`,
      ),
      check: t(
        `Between $0$ and $\\ln 2 \\approx 0.693$; ${p === 0.5 ? "at $p = \\frac{1}{2}$ it is the maximum" : p > 0.5 ? "the same as at $1 - p$, but on the side of negative temperature" : "the same as at $1 - p$, on the side of positive temperature"}. ✓`,
        `在 $0$ 与 $\\ln 2 \\approx 0.693$ 之间；${p === 0.5 ? "$p = \\frac{1}{2}$ 时正是最大值" : p > 0.5 ? "与 $1 - p$ 时相同，但在负温度一侧" : "与 $1 - p$ 时相同，在正温度一侧"}。✓`,
      ),
    };
  },
);

/** spinTemps are the energy gap in meV and a spin temperature in K, positive or negative. */
const spinTemps: readonly (readonly [number, number])[] = [
  [0.1, 1],
  [0.1, -1],
  [0.1, -0.5],
  [0.5, 3],
  [0.5, -3],
  [0.05, -10],
  [1, -5],
  [1, 20],
  [0.2, -2],
  [0.02, -0.1],
  [0.3, 2],
  [0.3, -20],
];

const upperKP = quantityKP(
  "upper-population-at-a-spin-temperature",
  t("The upper population at a spin temperature", "某自旋温度下的上态布居"),
  negIntro(
    `Dividing by the total gives the fraction of spins in the upper state:

$$p_\\uparrow = \\frac{e^{-\\varepsilon/kT}}{1 + e^{-\\varepsilon/kT}} = \\frac{1}{e^{\\varepsilon/kT} + 1}.$$

For $T > 0$ it is below one half; at $T = \\pm\\infty$ it is exactly one half; for $T < 0$ it is above one half, and as $T \\to 0^{-}$ every spin is up. Temperatures run from cold to hot as $+0, \\ldots, +\\infty, -\\infty, \\ldots, -0$.

> **Watch out.** $e^{-\\varepsilon/kT}$ is the **ratio** of upper to lower; divide by $1 + e^{-\\varepsilon/kT}$ to get the fraction.`,
    `除以总数，得到处于上态的自旋所占比例：

$$p_\\uparrow = \\frac{e^{-\\varepsilon/kT}}{1 + e^{-\\varepsilon/kT}} = \\frac{1}{e^{\\varepsilon/kT} + 1}.$$

$T > 0$ 时它小于一半；$T = \\pm\\infty$ 时恰为一半；$T < 0$ 时大于一半，当 $T \\to 0^{-}$ 时所有自旋都朝上。温度从冷到热依次为 $+0, \\ldots, +\\infty, -\\infty, \\ldots, -0$。

> **注意。** $e^{-\\varepsilon/kT}$ 是上态与下态的**比值**；要除以 $1 + e^{-\\varepsilon/kT}$ 才是比例。`,
  ),
  spinTemps,
  ([e, T]) => {
    const x = (e * 1e-3) / (KEV * T);
    const p = 100 / (Math.exp(x) + 1);
    return {
      prompt: t(
        `Spins have two states $${e}\\ \\mathrm{meV}$ apart, at a spin temperature of $${T}\\ \\mathrm{K}$. What percentage of them is in the upper state? ($k = 8.617 \\times 10^{-5}\\ \\mathrm{eV/K}$)`,
        `自旋有两个相距 $${e}\\ \\mathrm{meV}$ 的状态，自旋温度为 $${T}\\ \\mathrm{K}$。处于上态的自旋占百分之几？（$k = 8.617 \\times 10^{-5}\\ \\mathrm{eV/K}$）`,
      ),
      answer: p,
      unit: "%",
      mistakes: [
        miss(
          100 * Math.exp(-x),
          "e^(−ε/kT) is the ratio of upper to lower; divide by 1 + e^(−ε/kT).",
          "e^(−ε/kT) 是上态与下态之比；要除以 1 + e^(−ε/kT)。",
        ),
        miss(100 - p, "That is the lower state's share.", "那是下态所占的比例。"),
        miss(100 / (Math.exp(-x) + 1), "The exponent is +ε/kT in 1/(e^(ε/kT) + 1).", "1/(e^(ε/kT) + 1) 中的指数是 +ε/kT。"),
      ],
      reason: t(
        `$\\frac{\\varepsilon}{kT} = \\frac{${sh(e * 1e-3)}}{8.617 \\times 10^{-5} \\times (${T})} \\approx ${sh(x)}$, so

$$p_\\uparrow = \\frac{1}{e^{${sh(x)}} + 1} \\approx ${qv(p, "%")}.$$`,
        `$\\frac{\\varepsilon}{kT} = \\frac{${sh(e * 1e-3)}}{8.617 \\times 10^{-5} \\times (${T})} \\approx ${sh(x)}$，所以

$$p_\\uparrow = \\frac{1}{e^{${sh(x)}} + 1} \\approx ${qv(p, "%")}.$$`,
      ),
      check: t(
        T < 0 ? `Above $50\\%$, as at any negative temperature. ✓` : `Below $50\\%$, as at any positive temperature. ✓`,
        T < 0 ? `高于 $50\\%$，任何负温度下都是如此。✓` : `低于 $50\\%$，任何正温度下都是如此。✓`,
      ),
    };
  },
);

/** negativeTemperature teaches negative temperature in two-state systems: the temperature from populations, the entropy curve, and the populations at a given spin temperature. */
export const negativeTemperature: TopicDef = {
  id: "negative-temperature",
  title: t("Negative Temperature", "负温度"),
  summary: t(
    "Find the temperature ε/(k ln(N↓/N↑)) of a two-state system, negative when most spins are up; the entropy −[p ln p + (1 − p) ln(1 − p)] per spin; and the upper fraction 1/(e^(ε/kT) + 1) at any spin temperature.",
    "求二态系统的温度 ε/(k ln(N↓/N↑))，多数自旋朝上时为负；每个自旋的熵 −[p ln p + (1 − p) ln(1 − p)]；以及任一自旋温度下上态的比例 1/(e^(ε/kT) + 1)。",
  ),
  strand: "thermal",
  prerequisites: ["paramagnetism-from-statistics"],
  encompasses: [],
  intro: t(
    `In 1951 Purcell and Pound flipped the nuclear spins of a lithium fluoride crystal so that most pointed against the magnetic field. For a few minutes the spins had a temperature below zero, and yet they were hotter than anything at a positive temperature.

This is no paradox once temperature is read from entropy. A system whose energy has a ceiling becomes more ordered again as it fills its upper states, and its temperature passes through infinity to negative values.

In this lesson you find spin temperatures from populations, trace the entropy of a two-state system, and find the populations at a negative temperature.`,
    `1951 年，珀塞尔和庞德翻转了氟化锂晶体中的核自旋，使大多数指向与磁场相反。几分钟内，这些自旋的温度低于零，却比任何正温度的东西都热。

只要从熵来理解温度，这就不是悖论。能量有上限的系统在填满上态时会重新变得有序，它的温度经过无穷大，变为负值。

这节课由布居求自旋温度，描绘二态系统的熵，并求负温度下的布居。`,
  ),
  knowledgePoints: [tempKP, entropyKP, upperKP],
};

// The photon gas

/** radTemps are a place's names and its temperature in K. */
const radTemps: readonly (readonly [string, string, number])[] = [
  ["a room", "房间", 300],
  ["a furnace", "炉膛", 1500],
  ["the Sun's surface layers", "太阳表面层", 5778],
  ["a hot star's surface layers", "炽热恒星的表面层", 30000],
  ["the solar corona", "日冕", 1e6],
  ["the Sun's core", "太阳核心", 1.57e7],
  ["the centre of a massive star", "大质量恒星的中心", 4e7],
  ["the cosmic microwave background", "宇宙微波背景", 2.725],
  ["the universe at recombination", "复合时期的宇宙", 3000],
  ["a fusion plasma", "聚变等离子体", 1.5e8],
  ["the core of a supernova", "超新星的核心", 5e9],
  ["a nuclear fireball", "核火球", 1e7],
];

const photonIntro = (enExtra: string, zhExtra: string): Text =>
  t(
    `Blackbody radiation in a box is a gas of photons. Its energy density is $u = aT^{4}$ with the radiation constant

$$a = \\frac{4\\sigma}{c} = 7.566 \\times 10^{-16}\\ \\mathrm{J/(m^{3} \\cdot K^{4})}.$$

Because the number of photons is not fixed, its free energy follows from $u$ alone. The photon gas exerts a pressure, carries entropy, and when it expands without exchanging heat it cools.

${enExtra}`,
    `箱中的黑体辐射是一种光子气体。它的能量密度为 $u = aT^{4}$，辐射常量

$$a = \\frac{4\\sigma}{c} = 7.566 \\times 10^{-16}\\ \\mathrm{J/(m^{3} \\cdot K^{4})}.$$

由于光子数不固定，它的自由能只由 $u$ 决定。光子气体有压强、带有熵，不交换热量地膨胀时会冷却。

${zhExtra}`,
  );

const pressureKP = quantityKP(
  "pressure-of-a-photon-gas",
  t("The pressure of a photon gas", "光子气体的压强"),
  photonIntro(
    `Photons move at $c$ in all directions, so, as for any gas of ultrarelativistic particles,

$$P = \\frac{u}{3} = \\frac{aT^{4}}{3}.$$

At room temperature it is negligible; in the cores of massive stars it holds up a large share of the star's weight.

> **Watch out.** The pressure is a third of the energy density, not the energy density itself.`,
    `光子以 $c$ 向各个方向运动，所以与任何极端相对论性粒子的气体一样，

$$P = \\frac{u}{3} = \\frac{aT^{4}}{3}.$$

室温下它可以忽略；在大质量恒星的核心，它承担了恒星重量的很大一部分。

> **注意。** 压强是能量密度的三分之一，不是能量密度本身。`,
  ),
  radTemps,
  ([en, zh, T]) => {
    const P = (A_RAD * T ** 4) / 3;
    return {
      prompt: t(
        `What is the pressure of the blackbody radiation in ${en}, at $${sh(T)}\\ \\mathrm{K}$? ($a = 7.566 \\times 10^{-16}\\ \\mathrm{J/(m^{3} \\cdot K^{4})}$)`,
        `${zh}中的黑体辐射温度为 $${sh(T)}\\ \\mathrm{K}$，它的压强是多少？（$a = 7.566 \\times 10^{-16}\\ \\mathrm{J/(m^{3} \\cdot K^{4})}$）`,
      ),
      answer: P,
      unit: "Pa",
      mistakes: [
        miss(P * 3, "That is the energy density u; the pressure is u/3.", "那是能量密度 u；压强是 u/3。"),
        miss(5.67e-8 * T ** 4, "σT⁴ is the flux from a surface, not the pressure inside.", "σT⁴ 是表面发出的通量，不是内部的压强。"),
        miss(P * 2, "For an isotropic gas the pressure is u/3, not 2u/3.", "各向同性气体的压强是 u/3，不是 2u/3。"),
      ],
      reason: t(
        `$$P = \\frac{aT^{4}}{3} = \\frac{7.566 \\times 10^{-16} \\times (${sh(T)})^{4}}{3} \\approx ${qv(P, "Pa")}.$$`,
        `$$P = \\frac{aT^{4}}{3} = \\frac{7.566 \\times 10^{-16} \\times (${sh(T)})^{4}}{3} \\approx ${qv(P, "Pa")}.$$`,
      ),
      check: t(
        `It grows as $T^{4}$: ${P < 1e5 ? "far below an atmosphere here" : "beyond an atmosphere here, as only very hot places reach"}. ✓`,
        `它按 $T^{4}$ 增长：${P < 1e5 ? "这里远低于一个大气压" : "这里超过一个大气压，只有极热的地方才能达到"}。✓`,
      ),
    };
  },
);

/** boxes are a temperature in K and a volume in m³. */
const boxes: readonly (readonly [number, number])[] = [
  [300, 1],
  [1000, 0.1],
  [3000, 1e-3],
  [5778, 1],
  [1e4, 0.01],
  [2.725, 1e6],
  [500, 2],
  [1e6, 1e-6],
  [1500, 0.5],
  [77, 10],
  [4, 1000],
  [2000, 0.02],
];

const radEntropyKP = quantityKP(
  "entropy-of-a-photon-gas",
  t("The entropy of a photon gas", "光子气体的熵"),
  photonIntro(
    `From $dS = \\frac{dU + P\\,dV}{T}$ with $U = aT^{4}V$ and $P = \\frac{1}{3}aT^{4}$, the entropy of radiation in a volume $V$ is

$$S = \\frac{4}{3}aT^{3}V.$$

It is about $3.6k$ per photon, so counting the entropy is nearly the same as counting the photons.

> **Watch out.** $S$ is not $U/T$: the factor is $\\frac{4}{3}$, because $S = \\frac{U + PV}{T}$ when the chemical potential is zero.`,
    `由 $dS = \\frac{dU + P\\,dV}{T}$，以及 $U = aT^{4}V$、$P = \\frac{1}{3}aT^{4}$，体积 $V$ 中辐射的熵为

$$S = \\frac{4}{3}aT^{3}V.$$

每个光子约 $3.6k$，所以计算熵几乎就是计算光子数。

> **注意。** $S$ 不是 $U/T$：因子是 $\\frac{4}{3}$，因为化学势为零时 $S = \\frac{U + PV}{T}$。`,
  ),
  boxes,
  ([T, V]) => {
    const S = (4 / 3) * A_RAD * T ** 3 * V;
    return {
      prompt: t(
        `A cavity of volume $${sh(V)}\\ \\mathrm{m^{3}}$ is filled with blackbody radiation at $${sh(T)}\\ \\mathrm{K}$. What is the entropy of the radiation? ($a = 7.566 \\times 10^{-16}\\ \\mathrm{J/(m^{3} \\cdot K^{4})}$)`,
        `体积为 $${sh(V)}\\ \\mathrm{m^{3}}$ 的空腔中充满 $${sh(T)}\\ \\mathrm{K}$ 的黑体辐射。辐射的熵是多少？（$a = 7.566 \\times 10^{-16}\\ \\mathrm{J/(m^{3} \\cdot K^{4})}$）`,
      ),
      answer: S,
      unit: "J/K",
      mistakes: [
        miss(A_RAD * T ** 3 * V, "That is U/T; the entropy is (4/3)U/T.", "那是 U/T；熵是 (4/3)U/T。"),
        miss((4 / 3) * A_RAD * T ** 4 * V, "The entropy grows as T³, not T⁴.", "熵按 T³ 增长，不是 T⁴。"),
        miss((1 / 3) * A_RAD * T ** 3 * V, "Add U and PV: (1 + 1/3)aT³V.", "要把 U 与 PV 相加：(1 + 1/3)aT³V。"),
      ],
      reason: t(
        `$$S = \\frac{4}{3} \\times 7.566 \\times 10^{-16} \\times (${sh(T)})^{3} \\times ${sh(V)} \\approx ${qv(S, "J/K")}.$$`,
        `$$S = \\frac{4}{3} \\times 7.566 \\times 10^{-16} \\times (${sh(T)})^{3} \\times ${sh(V)} \\approx ${qv(S, "J/K")}.$$`,
      ),
      check: t(
        `Dividing by $3.6k$ gives about $${sh(S / (3.6 * K))}$ photons in the cavity. ✓`,
        `除以 $3.6k$，空腔中约有 $${sh(S / (3.6 * K))}$ 个光子。✓`,
      ),
    };
  },
);

/** expansions are the start temperature in K, the factor by which the size grows, and whether that factor is in volume rather than in length. */
const expansions: readonly (readonly [number, number, boolean])[] = [
  [3000, 1100, false],
  [3000, 2, false],
  [6000, 8, true],
  [1e4, 10, false],
  [1e10, 1e8, false],
  [300, 27, true],
  [5000, 1000, true],
  [1e9, 3, false],
  [2.725, 2, false],
  [1e6, 64, true],
  [4000, 1.5, false],
  [1500, 5, true],
];

const coolKP = quantityKP(
  "cooling-of-expanding-radiation",
  t("The cooling of expanding radiation", "膨胀辐射的冷却"),
  photonIntro(
    `When radiation expands without heat flowing in or out, its entropy $\\frac{4}{3}aT^{3}V$ stays the same, so

$$VT^{3} = \\text{constant},\\qquad T \\propto \\frac{1}{L},$$

where $L$ is any length that grows with the expansion. As the universe has grown about $1100$ times in size since it became transparent, the radiation has cooled from about $3000\\ \\mathrm{K}$ to the $2.725\\ \\mathrm{K}$ of the microwave background.

> **Watch out.** $T$ falls as the **cube root** of the volume, or simply as the length; it does not follow the $\\gamma = \\frac{5}{3}$ of a monatomic gas.`,
    `辐射在没有热量进出的情况下膨胀时，它的熵 $\\frac{4}{3}aT^{3}V$ 不变，所以

$$VT^{3} = \\text{常量},\\qquad T \\propto \\frac{1}{L},$$

其中 $L$ 是随膨胀增长的任一长度。宇宙自变得透明以来尺度增大了约 $1100$ 倍，辐射也从约 $3000\\ \\mathrm{K}$ 冷却到微波背景的 $2.725\\ \\mathrm{K}$。

> **注意。** $T$ 按体积的**立方根**减小，也就是按长度减小；它不服从单原子气体的 $\\gamma = \\frac{5}{3}$。`,
  ),
  expansions,
  ([T1, f, vol]) => {
    const lin = vol ? f ** (1 / 3) : f;
    const T2 = T1 / lin;
    return {
      prompt: t(
        vol
          ? `Blackbody radiation at $${sh(T1)}\\ \\mathrm{K}$ expands without exchanging heat until its volume is $${f}$ times larger. What is its temperature then?`
          : `Blackbody radiation at $${sh(T1)}\\ \\mathrm{K}$ fills a region that expands, without exchanging heat, until every length in it is $${f}$ times larger. What is its temperature then?`,
        vol
          ? `$${sh(T1)}\\ \\mathrm{K}$ 的黑体辐射不交换热量地膨胀，直到体积增大到 $${f}$ 倍。这时它的温度是多少？`
          : `$${sh(T1)}\\ \\mathrm{K}$ 的黑体辐射充满一个区域，该区域不交换热量地膨胀，直到其中每个长度都增大到 $${f}$ 倍。这时它的温度是多少？`,
      ),
      answer: T2,
      unit: "K",
      mistakes: [
        miss(
          vol ? T1 / f : T1 / f ** 3,
          vol ? "VT³ is constant: divide by the cube root of the volume factor." : "T falls as the length, not as the volume.",
          vol ? "VT³ 不变：要除以体积倍数的立方根。" : "T 按长度减小，不是按体积。",
        ),
        miss(T1 / lin ** 2, "Radiation is not a monatomic gas: T ∝ 1/L, not 1/L².", "辐射不是单原子气体：T ∝ 1/L，不是 1/L²。"),
        miss(T1 / lin ** 0.75, "The entropy goes as VT³, not the energy as VT⁴.", "熵按 VT³ 变化，不是能量按 VT⁴。"),
      ],
      reason: t(
        `${vol ? `Lengths grow by $\\sqrt[3]{${f}} \\approx ${sh(lin)}$, so` : "Since $T \\propto 1/L$,"}

$$T_2 = \\frac{${sh(T1)}\\ \\mathrm{K}}{${sh(lin)}} \\approx ${qv(T2, "K")}.$$`,
        `${vol ? `长度增大到 $\\sqrt[3]{${f}} \\approx ${sh(lin)}$ 倍，所以` : "由于 $T \\propto 1/L$，"}

$$T_2 = \\frac{${sh(T1)}\\ \\mathrm{K}}{${sh(lin)}} \\approx ${qv(T2, "K")}.$$`,
      ),
      check: t(
        `Then $VT^{3}$ is unchanged: $${sh(lin ** 3)} \\times (${sh(T2)})^{3} \\approx (${sh(T1)})^{3}$. ✓`,
        `此时 $VT^{3}$ 不变：$${sh(lin ** 3)} \\times (${sh(T2)})^{3} \\approx (${sh(T1)})^{3}$。✓`,
      ),
    };
  },
);

/** photonGasPressureAndEntropy teaches the thermodynamics of radiation: its pressure aT⁴/3, its entropy (4/3)aT³V, and its cooling as it expands. */
export const photonGasPressureAndEntropy: TopicDef = {
  id: "photon-gas-pressure-and-entropy",
  title: t("Pressure and Entropy of a Photon Gas", "光子气体的压强与熵"),
  summary: t(
    "Treat blackbody radiation as a gas: its pressure aT⁴/3, its entropy (4/3)aT³V, and its cooling T ∝ 1/L when it expands without exchanging heat, as the cosmic background has.",
    "把黑体辐射当作气体：它的压强 aT⁴/3、熵 (4/3)aT³V，以及不交换热量地膨胀时的冷却 T ∝ 1/L，正如宇宙背景辐射那样。",
  ),
  strand: "thermal",
  prerequisites: ["blackbody-radiation-from-statistics"],
  encompasses: [],
  intro: t(
    `Light pushes. Inside a star the pressure of its own radiation helps hold up its weight, and in the most massive stars it nearly blows them apart.

Treated as a gas of photons, radiation has a pressure, an entropy and an adiabatic law like any other gas, but with numbers of its own, because its photons move at the speed of light and can be made and destroyed freely.

In this lesson you compute the pressure and entropy of radiation and how it cools as it expands, as the cosmic background has since the early universe.`,
    `光会推动物体。在恒星内部，它自身辐射的压强帮助支撑其重量；在质量最大的恒星中，辐射压几乎要把恒星吹散。

把辐射当作光子气体，它像其他气体一样有压强、熵和绝热规律，但数值各有特点，因为光子以光速运动，并且可以自由地产生和消灭。

这节课计算辐射的压强和熵，以及它膨胀时如何冷却，正如宇宙背景辐射自早期宇宙以来那样。`,
  ),
  knowledgePoints: [pressureKP, radEntropyKP, coolKP],
};

// White dwarfs and the Chandrasekhar limit

/** HBARC is ħc in MeV·fm. */
const HBARC = 197.327;
/** MU is the atomic mass unit in kg. */
const MU = 1.6605e-27;

const dwarfIntro = (enExtra: string, zhExtra: string): Text =>
  t(
    `A white dwarf is the carbon and oxygen core left when a star like the Sun dies. It no longer burns, and gravity is held off by the **degeneracy pressure** of its electrons, which the exclusion principle forces into states of high momentum. With about one electron for every two nucleons ($\\mu_e = 2$), the electron density is $n = \\frac{\\rho}{\\mu_e m_u}$, and the electrons fill momenta up to the Fermi momentum

$$p_F = \\hbar\\left(3\\pi^{2}n\\right)^{1/3}.$$

${enExtra}`,
    `白矮星是像太阳这样的恒星死亡后留下的碳氧核心。它不再燃烧，靠电子的**简并压**抵抗引力：泡利不相容原理迫使电子处于高动量的状态。每两个核子约有一个电子（$\\mu_e = 2$），电子数密度为 $n = \\frac{\\rho}{\\mu_e m_u}$，电子填满直到费米动量的各个动量：

$$p_F = \\hbar\\left(3\\pi^{2}n\\right)^{1/3}.$$

${zhExtra}`,
  );

/** dwarfRadii are a known mass in solar masses with its radius in km, and the mass asked about. */
const dwarfRadii: readonly (readonly [number, number, number])[] = [
  [0.6, 8700, 1],
  [0.6, 8700, 0.4],
  [1, 5800, 0.5],
  [1, 5800, 0.8],
  [0.5, 9000, 0.8],
  [0.8, 7000, 0.6],
  [0.6, 8700, 0.3],
  [0.7, 8000, 1.1],
  [0.4, 11000, 0.6],
  [1, 5800, 0.2],
  [0.9, 6500, 0.45],
  [0.55, 9200, 0.75],
];

const radiusKP = quantityKP(
  "radius-of-a-white-dwarf",
  t("The radius of a white dwarf", "白矮星的半径"),
  dwarfIntro(
    `Balancing the degeneracy pressure of slow electrons, $P \\propto n^{5/3} \\propto (M/R^{3})^{5/3}$, against gravity, $P \\propto M^{2}/R^{4}$, gives

$$R \\propto M^{-1/3}.$$

A **heavier** white dwarf is **smaller**: a white dwarf of the Sun's mass is about the size of the Earth.

> **Watch out.** The exponent is $-\\frac{1}{3}$: adding mass shrinks the star.`,
    `让慢电子的简并压 $P \\propto n^{5/3} \\propto (M/R^{3})^{5/3}$ 与引力 $P \\propto M^{2}/R^{4}$ 平衡，得到

$$R \\propto M^{-1/3}.$$

**越重**的白矮星**越小**：一个太阳质量的白矮星大约和地球一样大。

> **注意。** 指数是 $-\\frac{1}{3}$：增加质量会使星体缩小。`,
  ),
  dwarfRadii,
  ([M1, R1, M2]) => {
    const R2 = R1 * (M2 / M1) ** (-1 / 3);
    return {
      prompt: t(
        `A white dwarf of $${M1}$ solar masses has a radius of $${R1}\\ \\mathrm{km}$. Treating the electrons as non-relativistic, what radius does a white dwarf of $${M2}$ solar masses have?`,
        `一颗 $${M1}$ 个太阳质量的白矮星半径为 $${R1}\\ \\mathrm{km}$。把电子当作非相对论性的，一颗 $${M2}$ 个太阳质量的白矮星半径是多少？`,
      ),
      answer: R2,
      unit: "km",
      mistakes: [
        miss(R1 * (M2 / M1) ** (1 / 3), "R ∝ M^(−1/3): a heavier white dwarf is smaller.", "R ∝ M^(−1/3)：越重的白矮星越小。"),
        miss((R1 * M1) / M2, "The exponent is −1/3, not −1.", "指数是 −1/3，不是 −1。"),
        miss(R1 * (M2 / M1) ** (-1 / 2), "The exponent is −1/3, not −1/2.", "指数是 −1/3，不是 −1/2。"),
      ],
      reason: t(
        `$$R_2 = R_1\\left(\\frac{M_2}{M_1}\\right)^{-1/3} = ${R1} \\times \\left(\\frac{${M2}}{${M1}}\\right)^{-1/3} \\approx ${qv(R2, "km")}.$$`,
        `$$R_2 = R_1\\left(\\frac{M_2}{M_1}\\right)^{-1/3} = ${R1} \\times \\left(\\frac{${M2}}{${M1}}\\right)^{-1/3} \\approx ${qv(R2, "km")}.$$`,
      ),
      check: t(
        `${M2 > M1 ? "More mass, smaller star" : "Less mass, larger star"}, and still about the size of the Earth, $6371\\ \\mathrm{km}$. ✓`,
        `${M2 > M1 ? "质量更大，星体更小" : "质量更小，星体更大"}，大小仍与地球（$6371\\ \\mathrm{km}$）相当。✓`,
      ),
    };
  },
);

/** densities are densities of white-dwarf matter in kg/m³. */
const densities: readonly number[] = [1e8, 3e8, 1e9, 3e9, 1e10, 3e10, 1e11, 1e12, 5e7, 2e9, 5e10, 1e7];

const fermiKP = quantityKP(
  "fermi-momentum-in-a-white-dwarf",
  t("The Fermi momentum in a white dwarf", "白矮星中的费米动量"),
  dwarfIntro(
    `The electrons are **relativistic** when $p_Fc$ approaches their rest energy $m_ec^{2} = 0.511\\ \\mathrm{MeV}$. Then the pressure grows only as $n^{4/3}$, too slowly to keep up with gravity as the mass grows. Use $\\hbar c = 197.3\\ \\mathrm{MeV \\cdot fm}$ and $m_u = 1.6605 \\times 10^{-27}\\ \\mathrm{kg}$, with $1\\ \\mathrm{fm} = 10^{-15}\\ \\mathrm{m}$.

> **Watch out.** Divide the density by $\\mu_e m_u = 2m_u$ to count electrons, and use $\\hbar$, not $h$.`,
    `当 $p_Fc$ 接近电子的静能 $m_ec^{2} = 0.511\\ \\mathrm{MeV}$ 时，电子是**相对论性**的。这时压强只按 $n^{4/3}$ 增长，随着质量增大，赶不上引力。取 $\\hbar c = 197.3\\ \\mathrm{MeV \\cdot fm}$，$m_u = 1.6605 \\times 10^{-27}\\ \\mathrm{kg}$，$1\\ \\mathrm{fm} = 10^{-15}\\ \\mathrm{m}$。

> **注意。** 密度要除以 $\\mu_e m_u = 2m_u$ 才是电子数；要用 $\\hbar$，不是 $h$。`,
  ),
  densities,
  (rho) => {
    const n = rho / (2 * MU);
    const nfm = n * 1e-45;
    const pc = HBARC * (3 * Math.PI ** 2 * nfm) ** (1 / 3);
    return {
      prompt: t(
        `White-dwarf matter of carbon and oxygen ($\\mu_e = 2$) has a density of $${sh(rho)}\\ \\mathrm{kg/m^{3}}$. What is $p_Fc$ for its electrons?`,
        `碳氧白矮星物质（$\\mu_e = 2$）的密度为 $${sh(rho)}\\ \\mathrm{kg/m^{3}}$。它的电子的 $p_Fc$ 是多少？`,
      ),
      answer: pc,
      unit: "MeV",
      mistakes: [
        miss(pc * 2 ** (1 / 3), "There is one electron for every two nucleons: n = ρ/(2m_u).", "每两个核子一个电子：n = ρ/(2m_u)。"),
        miss(pc * 2 * Math.PI, "Use ħc, not hc.", "要用 ħc，不是 hc。"),
        miss(pc / (3 * Math.PI ** 2) ** (1 / 3), "p_F = ħ(3π²n)^(1/3), with the 3π².", "p_F = ħ(3π²n)^(1/3)，要有 3π²。"),
      ],
      reason: t(
        `$n = \\frac{${sh(rho)}}{2 \\times 1.6605 \\times 10^{-27}} \\approx ${sh(n)}\\ \\mathrm{m^{-3}} = ${sh(nfm)}\\ \\mathrm{fm^{-3}}$, so

$$p_Fc = 197.3 \\times \\left(3\\pi^{2} \\times ${sh(nfm)}\\right)^{1/3} \\approx ${qv(pc, "MeV")}.$$`,
        `$n = \\frac{${sh(rho)}}{2 \\times 1.6605 \\times 10^{-27}} \\approx ${sh(n)}\\ \\mathrm{m^{-3}} = ${sh(nfm)}\\ \\mathrm{fm^{-3}}$，所以

$$p_Fc = 197.3 \\times \\left(3\\pi^{2} \\times ${sh(nfm)}\\right)^{1/3} \\approx ${qv(pc, "MeV")}.$$`,
      ),
      check: t(
        pc < 0.2
          ? `Well below $0.511\\ \\mathrm{MeV}$: the electrons are slow and $R \\propto M^{-1/3}$ holds. ✓`
          : pc < 1
            ? `Comparable with $0.511\\ \\mathrm{MeV}$: the electrons are becoming relativistic. ✓`
            : `Well above $0.511\\ \\mathrm{MeV}$: the electrons are relativistic, as near the Chandrasekhar limit. ✓`,
        pc < 0.2
          ? `远低于 $0.511\\ \\mathrm{MeV}$：电子很慢，$R \\propto M^{-1/3}$ 成立。✓`
          : pc < 1
            ? `与 $0.511\\ \\mathrm{MeV}$ 相当：电子正变成相对论性的。✓`
            : `远高于 $0.511\\ \\mathrm{MeV}$：电子是相对论性的，正如接近钱德拉塞卡极限时那样。✓`,
      ),
    };
  },
);

/** compositions are a composition's names and its mass number and charge. */
const compositions: readonly (readonly [string, string, number, number])[] = [
  ["pure hydrogen", "纯氢", 1, 1],
  ["helium-4", "氦-4", 4, 2],
  ["iron-56", "铁-56", 56, 26],
  ["nickel-62", "镍-62", 62, 28],
  ["chromium-52", "铬-52", 52, 24],
  ["zinc-64", "锌-64", 64, 30],
  ["titanium-48", "钛-48", 48, 22],
  ["krypton-84", "氪-84", 84, 36],
  ["lead-208", "铅-208", 208, 82],
  ["uranium-238", "铀-238", 238, 92],
  ["tin-120", "锡-120", 120, 50],
  ["carbon-12 and oxygen-16", "碳-12 和氧-16", 12, 6],
];

const chandraKP = quantityKP(
  "chandrasekhar-mass",
  t("The Chandrasekhar mass", "钱德拉塞卡质量"),
  dwarfIntro(
    `When the electrons are fully relativistic, the pressure and gravity both scale as $1/R^{4}$, so the radius no longer adjusts: above one particular mass no white dwarf can exist. That **Chandrasekhar mass** is

$$M_{\\mathrm{Ch}} \\approx \\frac{5.83}{\\mu_e^{2}}\\,M_\\odot,\\qquad \\mu_e = \\frac{A}{Z}.$$

For carbon and oxygen it is $1.46\\,M_\\odot$. An iron core that grows past its own limit collapses into a neutron star in a supernova.

> **Watch out.** Divide by $\\mu_e^{2}$, the **square** of the nucleons per electron.`,
    `当电子完全相对论性时，压强和引力都按 $1/R^{4}$ 变化，半径不再能调节：超过某一质量就不可能存在白矮星。这个**钱德拉塞卡质量**是

$$M_{\\mathrm{Ch}} \\approx \\frac{5.83}{\\mu_e^{2}}\\,M_\\odot,\\qquad \\mu_e = \\frac{A}{Z}.$$

对碳和氧，它是 $1.46\\,M_\\odot$。增长超过自身极限的铁核会在超新星中坍缩为中子星。

> **注意。** 要除以 $\\mu_e^{2}$，即每个电子对应的核子数的**平方**。`,
  ),
  compositions,
  ([en, zh, A, Z]) => {
    const mu = A / Z;
    const M = 5.83 / mu ** 2;
    return {
      prompt: t(
        `What is the Chandrasekhar mass, in solar masses, for a degenerate star made of ${en} ($A = ${A}$, $Z = ${Z}$)?`,
        `由${zh}（$A = ${A}$，$Z = ${Z}$）组成的简并星，钱德拉塞卡质量是多少个太阳质量？`,
      ),
      answer: M,
      unit: "",
      mistakes: [
        miss(5.83 / mu, "Divide by μ_e squared.", "要除以 μ_e 的平方。"),
        miss(
          5.83 * mu ** 2,
          "More nucleons per electron means more weight for the same pressure: divide by μ_e².",
          "每个电子对应的核子越多，同样压强要撑的重量越大：要除以 μ_e²。",
        ),
        miss(5.83 / (Z / A) ** 2, "μ_e = A/Z, nucleons per electron.", "μ_e = A/Z，即每个电子对应的核子数。"),
      ],
      reason: t(
        `$\\mu_e = \\frac{${A}}{${Z}} \\approx ${sh(mu, 4)}$, so

$$M_{\\mathrm{Ch}} = \\frac{5.83}{${sh(mu, 4)}^{2}}\\,M_\\odot \\approx ${sh(M)}\\,M_\\odot.$$`,
        `$\\mu_e = \\frac{${A}}{${Z}} \\approx ${sh(mu, 4)}$，所以

$$M_{\\mathrm{Ch}} = \\frac{5.83}{${sh(mu, 4)}^{2}}\\,M_\\odot \\approx ${sh(M)}\\,M_\\odot.$$`,
      ),
      check: t(
        mu > 2
          ? `Below carbon and oxygen's $1.46$, since there are more nucleons per electron. ✓`
          : mu < 2
            ? `Above $1.46$, since each electron supports fewer nucleons. ✓`
            : `The familiar $1.46\\,M_\\odot$ for $\\mu_e = 2$. ✓`,
        mu > 2
          ? `低于碳和氧的 $1.46$，因为每个电子对应的核子更多。✓`
          : mu < 2
            ? `高于 $1.46$，因为每个电子撑起的核子更少。✓`
            : `正是 $\\mu_e = 2$ 时熟悉的 $1.46\\,M_\\odot$。✓`,
      ),
    };
  },
);

/** whiteDwarfsAndTheChandrasekharLimit teaches degenerate stars: the radius R ∝ M^(−1/3), when the electrons become relativistic, and the Chandrasekhar mass. */
export const whiteDwarfsAndTheChandrasekharLimit: TopicDef = {
  id: "white-dwarfs-and-the-chandrasekhar-limit",
  title: t("White Dwarfs and the Chandrasekhar Limit", "白矮星与钱德拉塞卡极限"),
  summary: t(
    "Apply the degenerate electron gas to dead stars: the radius R ∝ M^(−1/3), the Fermi momentum ħ(3π²n)^(1/3) that tells when the electrons turn relativistic, and the Chandrasekhar mass 5.83/μ_e² solar masses.",
    "把简并电子气体用于死亡的恒星：半径 R ∝ M^(−1/3)、判断电子何时变为相对论性的费米动量 ħ(3π²n)^(1/3)，以及钱德拉塞卡质量 5.83/μ_e² 个太阳质量。",
  ),
  strand: "thermal",
  prerequisites: ["degenerate-fermi-gas"],
  encompasses: [],
  intro: t(
    `Sirius B has about the mass of the Sun packed into a ball the size of the Earth; a teaspoon of it would weigh tonnes. What holds it up is not heat but quantum mechanics.

In 1930, on the voyage to Cambridge, the nineteen-year-old Chandrasekhar added relativity to this picture and found that such stars have a maximum mass. Above it, nothing can stop the collapse.

In this lesson you find how a white dwarf's radius depends on its mass, when its electrons become relativistic, and the limiting mass for different compositions.`,
    `天狼星 B 的质量与太阳相当，却挤在一个地球大小的球里；一茶匙这样的物质重达数吨。撑起它的不是热，而是量子力学。

1930 年，十九岁的钱德拉塞卡在前往剑桥的船上，把相对论加进这一图像，发现这类恒星有一个最大质量。超过它，就没有什么能阻止坍缩。

这节课求白矮星的半径如何依赖于质量、它的电子何时变为相对论性的，以及不同成分时的极限质量。`,
  ),
  knowledgePoints: [radiusKP, fermiKP, chandraKP],
};

// Intrinsic semiconductors

/** ncOf is 2(2πm_ekT/h²)^(3/2) in m⁻³, rounded to three figures as the prompt shows it. */
const ncOf = (T: number): number => Number((2 * ((2 * Math.PI * ME * K * T) / H ** 2) ** 1.5).toPrecision(3));

const semiIntro = (enExtra: string, zhExtra: string): Text =>
  t(
    `In a pure semiconductor, electrons are lifted across the **band gap** $E_g$ from the full valence band into the empty conduction band, each leaving a hole behind. With the chemical potential near the middle of the gap, the Fermi–Dirac occupancy of the conduction band is close to $e^{-E_g/2kT}$, and treating the carriers' effective masses as the electron mass gives the **intrinsic carrier density**

$$n_i = 2\\left(\\frac{2\\pi m_ekT}{h^{2}}\\right)^{3/2}e^{-E_g/2kT},$$

with $k = 8.617 \\times 10^{-5}\\ \\mathrm{eV/K}$. The exponential makes $n_i$ climb steeply with temperature and fall steeply with the gap.

${enExtra}`,
    `在纯净的半导体中，电子被激发越过**带隙** $E_g$，从填满的价带进入空的导带，每个都留下一个空穴。化学势在带隙中央附近时，导带的费米–狄拉克占据接近 $e^{-E_g/2kT}$；把载流子的有效质量当作电子质量，得到**本征载流子浓度**

$$n_i = 2\\left(\\frac{2\\pi m_ekT}{h^{2}}\\right)^{3/2}e^{-E_g/2kT},$$

其中 $k = 8.617 \\times 10^{-5}\\ \\mathrm{eV/K}$。指数使 $n_i$ 随温度急剧上升，随带隙急剧下降。

${zhExtra}`,
  );

/** semis are a semiconductor's names, its band gap in eV and a temperature in K. */
const semis: readonly (readonly [string, string, number, number])[] = [
  ["silicon", "硅", 1.12, 300],
  ["germanium", "锗", 0.66, 300],
  ["gallium arsenide", "砷化镓", 1.42, 300],
  ["silicon", "硅", 1.12, 400],
  ["silicon", "硅", 1.12, 500],
  ["germanium", "锗", 0.66, 350],
  ["indium antimonide", "锑化铟", 0.17, 300],
  ["gallium nitride", "氮化镓", 3.4, 600],
  ["indium arsenide", "砷化铟", 0.354, 300],
  ["silicon", "硅", 1.12, 250],
  ["silicon carbide", "碳化硅", 3.26, 1000],
  ["germanium", "锗", 0.66, 200],
];

const niKP = quantityKP(
  "intrinsic-carrier-density",
  t("The intrinsic carrier density", "本征载流子浓度"),
  semiIntro(
    `Silicon at room temperature has about $10^{10}$ carriers per cubic centimetre, against $5 \\times 10^{22}$ atoms: one in a trillion contributes. Doping adds far more.

> **Watch out.** The exponent is $E_g/2kT$, with the $2$: the chemical potential sits at mid-gap. And $1\\ \\mathrm{m^{-3}} = 10^{-6}\\ \\mathrm{cm^{-3}}$.`,
    `室温下硅每立方厘米约有 $10^{10}$ 个载流子，而原子有 $5 \\times 10^{22}$ 个：一万亿个中只有一个贡献载流子。掺杂会增加多得多的载流子。

> **注意。** 指数是 $E_g/2kT$，要有 $2$：化学势位于带隙中央。$1\\ \\mathrm{m^{-3}} = 10^{-6}\\ \\mathrm{cm^{-3}}$。`,
  ),
  semis,
  ([en, zh, Eg, T]) => {
    const nc = ncOf(T);
    const x = Eg / (2 * KEV * T);
    const n = (nc * Math.exp(-x)) / 1e6;
    return {
      prompt: t(
        `Pure ${en} has a band gap of $${Eg}\\ \\mathrm{eV}$. At $${T}\\ \\mathrm{K}$, where $2\\left(\\frac{2\\pi m_ekT}{h^{2}}\\right)^{3/2} = ${sh(nc)}\\ \\mathrm{m^{-3}}$, how many conduction electrons are there per cubic centimetre?`,
        `纯${zh}的带隙为 $${Eg}\\ \\mathrm{eV}$。在 $${T}\\ \\mathrm{K}$ 时，$2\\left(\\frac{2\\pi m_ekT}{h^{2}}\\right)^{3/2} = ${sh(nc)}\\ \\mathrm{m^{-3}}$，每立方厘米有多少个导带电子？`,
      ),
      answer: n,
      unit: "",
      mistakes: [
        miss(
          (nc * Math.exp(-2 * x)) / 1e6,
          "The exponent is E_g/2kT: the chemical potential sits at mid-gap.",
          "指数是 E_g/2kT：化学势位于带隙中央。",
        ),
        miss(n * 1e6, "That is per cubic metre; a cubic centimetre is 10⁻⁶ m³.", "那是每立方米的；一立方厘米是 10⁻⁶ m³。"),
        miss(n * 1e-6, "Multiply by 10⁻⁶ to go from m⁻³ to cm⁻³, not by 10⁶ twice.", "从 m⁻³ 换到 cm⁻³ 要乘以 10⁻⁶。"),
      ],
      reason: t(
        `$\\frac{E_g}{2kT} = \\frac{${Eg}}{2 \\times 8.617 \\times 10^{-5} \\times ${T}} \\approx ${sh(x, 4)}$, so

$$n_i = ${sh(nc)} \\times e^{-${sh(x, 4)}} \\approx ${sh(n * 1e6)}\\ \\mathrm{m^{-3}} = ${sh(n)}\\ \\mathrm{cm^{-3}}.$$`,
        `$\\frac{E_g}{2kT} = \\frac{${Eg}}{2 \\times 8.617 \\times 10^{-5} \\times ${T}} \\approx ${sh(x, 4)}$，所以

$$n_i = ${sh(nc)} \\times e^{-${sh(x, 4)}} \\approx ${sh(n * 1e6)}\\ \\mathrm{m^{-3}} = ${sh(n)}\\ \\mathrm{cm^{-3}}.$$`,
      ),
      check: t(
        `A tiny share of the roughly $10^{22}$ atoms per cubic centimetre; ${Eg > 1 ? "a wide gap keeps it small" : "a narrow gap lets many more across"}. ✓`,
        `只占每立方厘米约 $10^{22}$ 个原子的极小部分；${Eg > 1 ? "宽带隙使它很小" : "窄带隙让多得多的电子越过"}。✓`,
      ),
    };
  },
);

/** warmings are a semiconductor's names, its band gap in eV and two temperatures in K. */
const warmings: readonly (readonly [string, string, number, number, number])[] = [
  ["silicon", "硅", 1.12, 300, 350],
  ["silicon", "硅", 1.12, 300, 400],
  ["germanium", "锗", 0.66, 300, 350],
  ["gallium arsenide", "砷化镓", 1.42, 300, 400],
  ["silicon", "硅", 1.12, 300, 273],
  ["germanium", "锗", 0.66, 300, 250],
  ["silicon", "硅", 1.12, 300, 310],
  ["gallium arsenide", "砷化镓", 1.42, 300, 500],
  ["indium antimonide", "锑化铟", 0.17, 300, 200],
  ["silicon", "硅", 1.12, 400, 500],
  ["germanium", "锗", 0.66, 300, 400],
  ["gallium nitride", "氮化镓", 3.4, 300, 600],
];

const ratioKP = quantityKP(
  "carriers-at-another-temperature",
  t("Carriers at another temperature", "另一温度下的载流子"),
  semiIntro(
    `Between two temperatures the carrier density changes by

$$\\frac{n_2}{n_1} = \\left(\\frac{T_2}{T_1}\\right)^{3/2}\\exp\\left[\\frac{E_g}{2k}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)\\right].$$

The exponential dominates: silicon's carriers roughly double for every $8\\ \\mathrm{K}$ near room temperature, which is why chips must be kept cool and why semiconductors make sensitive thermometers.

> **Watch out.** Keep the factor $\\left(\\frac{T_2}{T_1}\\right)^{3/2}$, and the $2$ in $\\frac{E_g}{2k}$.`,
    `两个温度之间，载流子浓度变为

$$\\frac{n_2}{n_1} = \\left(\\frac{T_2}{T_1}\\right)^{3/2}\\exp\\left[\\frac{E_g}{2k}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)\\right]$$

倍。指数起主导作用：在室温附近，硅的载流子大约每升高 $8\\ \\mathrm{K}$ 翻一番，所以芯片必须保持凉爽，半导体也能做成灵敏的温度计。

> **注意。** 要保留因子 $\\left(\\frac{T_2}{T_1}\\right)^{3/2}$，以及 $\\frac{E_g}{2k}$ 中的 $2$。`,
  ),
  warmings,
  ([en, zh, Eg, T1, T2]) => {
    const y = (Eg / (2 * KEV)) * (1 / T1 - 1 / T2);
    const pre = (T2 / T1) ** 1.5;
    const r = pre * Math.exp(y);
    return {
      prompt: t(
        `Pure ${en} has a band gap of $${Eg}\\ \\mathrm{eV}$. By what factor does its intrinsic carrier density change from $${T1}\\ \\mathrm{K}$ to $${T2}\\ \\mathrm{K}$? ($k = 8.617 \\times 10^{-5}\\ \\mathrm{eV/K}$)`,
        `纯${zh}的带隙为 $${Eg}\\ \\mathrm{eV}$。从 $${T1}\\ \\mathrm{K}$ 到 $${T2}\\ \\mathrm{K}$，它的本征载流子浓度变为原来的多少倍？（$k = 8.617 \\times 10^{-5}\\ \\mathrm{eV/K}$）`,
      ),
      answer: r,
      unit: "",
      mistakes: [
        miss(Math.exp(y), "Include the factor (T₂/T₁)^(3/2).", "要包括因子 (T₂/T₁)^(3/2)。"),
        miss(pre * Math.exp(2 * y), "The exponent has E_g/2k, not E_g/k.", "指数中是 E_g/2k，不是 E_g/k。"),
        miss(1 / r, "Warmer means more carriers: T₁ goes in the first term.", "温度越高，载流子越多：T₁ 放在第一项。"),
      ],
      reason: t(
        `$\\frac{E_g}{2k}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right) = \\frac{${Eg}}{2 \\times 8.617 \\times 10^{-5}}\\left(\\frac{1}{${T1}} - \\frac{1}{${T2}}\\right) \\approx ${sh(y, 4)}$, so

$$\\frac{n_2}{n_1} = \\left(\\frac{${T2}}{${T1}}\\right)^{3/2} e^{${sh(y, 4)}} \\approx ${sh(pre, 4)} \\times ${sh(Math.exp(y))} \\approx ${sh(r)}.$$`,
        `$\\frac{E_g}{2k}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right) = \\frac{${Eg}}{2 \\times 8.617 \\times 10^{-5}}\\left(\\frac{1}{${T1}} - \\frac{1}{${T2}}\\right) \\approx ${sh(y, 4)}$，所以

$$\\frac{n_2}{n_1} = \\left(\\frac{${T2}}{${T1}}\\right)^{3/2} e^{${sh(y, 4)}} \\approx ${sh(pre, 4)} \\times ${sh(Math.exp(y))} \\approx ${sh(r)}.$$`,
      ),
      check: t(
        T2 > T1 ? `More than $1$: warming frees more carriers. ✓` : `Less than $1$: cooling freezes carriers out. ✓`,
        T2 > T1 ? `大于 $1$：升温释放更多载流子。✓` : `小于 $1$：降温使载流子冻结。✓`,
      ),
    };
  },
);

/** gapCases are a sample's names, its true band gap in eV and two temperatures in K. */
const gapCases: readonly (readonly [string, string, number, number, number])[] = [
  ["a silicon wafer", "硅片", 1.12, 300, 350],
  ["a germanium crystal", "锗晶体", 0.66, 300, 350],
  ["a gallium arsenide sample", "砷化镓样品", 1.42, 350, 450],
  ["a thermistor", "热敏电阻", 0.6, 273, 323],
  ["an indium antimonide detector", "锑化铟探测器", 0.17, 200, 300],
  ["a cadmium telluride crystal", "碲化镉晶体", 1.5, 350, 450],
  ["a silicon carbide sample", "碳化硅样品", 3.26, 600, 800],
  ["a lead sulfide film", "硫化铅薄膜", 0.37, 250, 300],
  ["a zinc oxide crystal", "氧化锌晶体", 3.37, 700, 900],
  ["a germanium diode", "锗二极管", 0.66, 250, 300],
  ["a silicon rod", "硅棒", 1.12, 400, 500],
  ["an indium phosphide sample", "磷化铟样品", 1.34, 300, 400],
];

const gapKP = quantityKP(
  "band-gap-from-conductivity",
  t("The band gap from conductivity", "由电导率求带隙"),
  semiIntro(
    `The conductivity of a pure semiconductor is proportional to its carrier density. Ignoring the slow $T^{3/2}$ factor and changes in mobility, the ratio of conductivities at two temperatures gives the gap:

$$\\frac{\\sigma_2}{\\sigma_1} \\approx e^{\\frac{E_g}{2k}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)}\\quad\\Rightarrow\\quad E_g = \\frac{2k\\ln(\\sigma_2/\\sigma_1)}{\\frac{1}{T_1} - \\frac{1}{T_2}}.$$

Plotting $\\ln\\sigma$ against $1/T$ gives a straight line of slope $-E_g/2k$.

> **Watch out.** Multiply by $2k$, not $k$, and use the natural logarithm.`,
    `纯半导体的电导率与载流子浓度成正比。忽略缓慢变化的 $T^{3/2}$ 因子和迁移率的变化，两个温度下的电导率之比给出带隙：

$$\\frac{\\sigma_2}{\\sigma_1} \\approx e^{\\frac{E_g}{2k}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)}\\quad\\Rightarrow\\quad E_g = \\frac{2k\\ln(\\sigma_2/\\sigma_1)}{\\frac{1}{T_1} - \\frac{1}{T_2}}.$$

以 $\\ln\\sigma$ 对 $1/T$ 作图，得到斜率为 $-E_g/2k$ 的直线。

> **注意。** 要乘以 $2k$，不是 $k$；要用自然对数。`,
  ),
  gapCases,
  ([en, zh, Eg0, T1, T2]) => {
    const r = Number(Math.exp((Eg0 / (2 * KEV)) * (1 / T1 - 1 / T2)).toPrecision(3));
    const d = 1 / T1 - 1 / T2;
    const Eg = (2 * KEV * Math.log(r)) / d;
    return {
      prompt: t(
        `The conductivity of ${en} rises by a factor of $${sh(r)}$ between $${T1}\\ \\mathrm{K}$ and $${T2}\\ \\mathrm{K}$. Treating it as intrinsic and ignoring the $T^{3/2}$ factor, what is its band gap? ($k = 8.617 \\times 10^{-5}\\ \\mathrm{eV/K}$)`,
        `${zh}的电导率在 $${T1}\\ \\mathrm{K}$ 与 $${T2}\\ \\mathrm{K}$ 之间增大到 $${sh(r)}$ 倍。把它当作本征半导体，并忽略 $T^{3/2}$ 因子，它的带隙是多少？（$k = 8.617 \\times 10^{-5}\\ \\mathrm{eV/K}$）`,
      ),
      answer: Eg,
      unit: "eV",
      mistakes: [
        miss(Eg / 2, "The exponent is E_g/2k: multiply by 2k.", "指数是 E_g/2k：要乘以 2k。"),
        miss(Eg / Math.LN10, "Use the natural logarithm.", "要用自然对数。"),
        miss(
          2 * KEV * Math.log(r) * (T2 - T1),
          "Divide by the difference of 1/T, not multiply by the difference of T.",
          "要除以 1/T 之差，不是乘以 T 之差。",
        ),
      ],
      reason: t(
        `$\\frac{1}{T_1} - \\frac{1}{T_2} = ${sh(d)}\\ \\mathrm{K^{-1}}$ and $\\ln ${sh(r)} \\approx ${sh(Math.log(r), 4)}$, so

$$E_g = \\frac{2 \\times 8.617 \\times 10^{-5} \\times ${sh(Math.log(r), 4)}}{${sh(d)}} \\approx ${qv(Eg, "eV")}.$$`,
        `$\\frac{1}{T_1} - \\frac{1}{T_2} = ${sh(d)}\\ \\mathrm{K^{-1}}$，$\\ln ${sh(r)} \\approx ${sh(Math.log(r), 4)}$，所以

$$E_g = \\frac{2 \\times 8.617 \\times 10^{-5} \\times ${sh(Math.log(r), 4)}}{${sh(d)}} \\approx ${qv(Eg, "eV")}.$$`,
      ),
      check: t(
        `A gap of ${Eg < 0.5 ? "a few tenths of an electronvolt, as for narrow-gap infrared materials" : Eg < 2 ? "about an electronvolt, as for common semiconductors" : "several electronvolts, as for wide-gap semiconductors"}. ✓`,
        `带隙${Eg < 0.5 ? "为零点几电子伏，正如窄带隙红外材料" : Eg < 2 ? "约一电子伏，正如常见的半导体" : "为几电子伏，正如宽带隙半导体"}。✓`,
      ),
    };
  },
);

/** intrinsicSemiconductors teaches thermally excited carriers in pure semiconductors: their density, its change with temperature, and the band gap from conductivity. */
export const intrinsicSemiconductors: TopicDef = {
  id: "intrinsic-semiconductors",
  title: t("Intrinsic Semiconductors", "本征半导体"),
  summary: t(
    "Count the carriers in a pure semiconductor: n_i = 2(2πm_ekT/h²)^(3/2) e^(−E_g/2kT), how steeply it changes between two temperatures, and the band gap from a ratio of conductivities.",
    "计算纯半导体中的载流子：n_i = 2(2πm_ekT/h²)^(3/2) e^(−E_g/2kT)、它在两个温度之间变化得多陡，以及由电导率之比求带隙。",
  ),
  strand: "thermal",
  prerequisites: ["degenerate-fermi-gas"],
  encompasses: [],
  intro: t(
    `A metal conducts worse when it is heated; a semiconductor conducts better, often a hundred times better over a hundred degrees. The difference is statistical.

In a semiconductor the electrons that conduct must first be lifted across a gap in energy, and the Fermi–Dirac distribution makes their number depend exponentially on temperature.

In this lesson you count the thermally excited carriers in pure semiconductors, see how fast their number changes, and read the band gap from measurements of conductivity.`,
    `金属受热后导电变差；半导体则导电变好，升温一百度常常好上百倍。区别在于统计。

在半导体中，导电的电子必须先被激发越过一个能隙，费米–狄拉克分布使它们的数目随温度指数式变化。

这节课计算纯半导体中热激发的载流子，看它们的数目变化得多快，并由电导率的测量读出带隙。`,
  ),
  knowledgePoints: [niKP, ratioKP, gapKP],
};

// The Ising chain solved exactly

/** chainCases are the coupling ε in meV, the temperature in K and a separation in lattice spacings. */
const chainCases: readonly (readonly [number, number, number])[] = [
  [1, 10, 1],
  [1, 12, 5],
  [1, 5, 10],
  [1, 20, 2],
  [2, 10, 10],
  [0.5, 3, 4],
  [0.5, 10, 2],
  [5, 20, 20],
  [0.1, 1, 3],
  [3, 15, 8],
  [1, 2, 50],
  [0.2, 4, 6],
];

const isingIntro = (enExtra: string, zhExtra: string): Text =>
  t(
    `In the **Ising model** each spin $s_i = \\pm 1$ interacts with its neighbours, with energy $-\\varepsilon s_is_{i+1}$ for each pair. Mean-field theory predicts that a chain orders below some temperature. On a line, however, the model can be solved exactly. Write the partition function as a product of $2 \\times 2$ **transfer matrices**, whose eigenvalues are $2\\cosh(\\varepsilon/kT)$ and $2\\sinh(\\varepsilon/kT)$; for a long chain

$$Z \\approx \\left[2\\cosh\\frac{\\varepsilon}{kT}\\right]^{N},$$

with $k = 8.617 \\times 10^{-5}\\ \\mathrm{eV/K}$. Every quantity follows, and none shows a phase transition at any $T > 0$: a single flipped stretch costs only $2\\varepsilon$ and breaks the order. Mean-field theory is wrong in one dimension.

${enExtra}`,
    `在**伊辛模型**中，每个自旋 $s_i = \\pm 1$ 与近邻相互作用，每对的能量为 $-\\varepsilon s_is_{i+1}$。平均场理论预言链在某温度以下有序。然而在一条直线上，模型可以精确求解。把配分函数写成 $2 \\times 2$ **转移矩阵**的乘积，其本征值为 $2\\cosh(\\varepsilon/kT)$ 和 $2\\sinh(\\varepsilon/kT)$；对长链

$$Z \\approx \\left[2\\cosh\\frac{\\varepsilon}{kT}\\right]^{N},$$

其中 $k = 8.617 \\times 10^{-5}\\ \\mathrm{eV/K}$。所有量都由此得出，而且在任何 $T > 0$ 时都没有相变：翻转一段只需 $2\\varepsilon$，就能破坏有序。在一维中平均场理论是错的。

${zhExtra}`,
  );

/** xOf is ε/kT for a coupling in meV and a temperature in K. */
const xOf = (e: number, T: number): number => (e * 1e-3) / (KEV * T);

const isingEnergyKP = quantityKP(
  "energy-of-an-exact-ising-chain",
  t("The energy of an exact Ising chain", "精确伊辛链的能量"),
  isingIntro(
    `From $U = -\\frac{\\partial \\ln Z}{\\partial \\beta}$ the average energy per spin is

$$\\frac{U}{N} = -\\varepsilon\\tanh\\frac{\\varepsilon}{kT}.$$

It approaches $-\\varepsilon$ when the chain is cold and nearly aligned, and $0$ when it is hot and random.

> **Watch out.** The argument of $\\tanh$ is $\\varepsilon/kT$, and the energy is negative.`,
    `由 $U = -\\frac{\\partial \\ln Z}{\\partial \\beta}$，每个自旋的平均能量为

$$\\frac{U}{N} = -\\varepsilon\\tanh\\frac{\\varepsilon}{kT}.$$

链很冷、几乎排齐时，它接近 $-\\varepsilon$；很热、杂乱时，它接近 $0$。

> **注意。** $\\tanh$ 的宗量是 $\\varepsilon/kT$，能量为负。`,
  ),
  chainCases,
  ([e, T]) => {
    const x = xOf(e, T);
    const u = -e * Math.tanh(x);
    return {
      prompt: t(
        `A long Ising chain has coupling $\\varepsilon = ${e}\\ \\mathrm{meV}$ and no applied field. What is its average energy per spin at $${T}\\ \\mathrm{K}$?`,
        `一条长伊辛链的耦合能 $\\varepsilon = ${e}\\ \\mathrm{meV}$，无外场。在 $${T}\\ \\mathrm{K}$ 时，每个自旋的平均能量是多少？`,
      ),
      answer: u,
      unit: "meV",
      mistakes: [
        miss(-u, "Aligned neighbours lower the energy: U/N is negative.", "近邻同向使能量降低：U/N 为负。"),
        miss(-e, "That is the ground state; at T > 0 multiply by tanh(ε/kT).", "那是基态；T > 0 时要乘以 tanh(ε/kT)。"),
        miss(-e * Math.tanh(2 * x), "The argument is ε/kT, not 2ε/kT.", "宗量是 ε/kT，不是 2ε/kT。"),
      ],
      reason: t(
        `$\\frac{\\varepsilon}{kT} = \\frac{${sh(e * 1e-3)}}{8.617 \\times 10^{-5} \\times ${T}} \\approx ${sh(x, 4)}$, so

$$\\frac{U}{N} = -${e} \\times \\tanh ${sh(x, 4)} \\approx ${qv(u, "meV")}.$$`,
        `$\\frac{\\varepsilon}{kT} = \\frac{${sh(e * 1e-3)}}{8.617 \\times 10^{-5} \\times ${T}} \\approx ${sh(x, 4)}$，所以

$$\\frac{U}{N} = -${e} \\times \\tanh ${sh(x, 4)} \\approx ${qv(u, "meV")}.$$`,
      ),
      check: t(`Between $-${e}\\ \\mathrm{meV}$ and $0$. ✓`, `在 $-${e}\\ \\mathrm{meV}$ 与 $0$ 之间。✓`),
    };
  },
);

const correlationKP = quantityKP(
  "spin-correlation-along-a-chain",
  t("The spin correlation along a chain", "沿链的自旋关联"),
  isingIntro(
    `Each bond passes on alignment with weight $\\tanh(\\varepsilon/kT)$, so two spins $r$ sites apart are correlated as

$$\\langle s_0s_r\\rangle = \\left(\\tanh\\frac{\\varepsilon}{kT}\\right)^{r}.$$

The correlation dies away for large $r$ at every $T > 0$: no long-range order.

> **Watch out.** Raise $\\tanh$ to the power $r$, one factor for each bond between the spins.`,
    `每根键以权重 $\\tanh(\\varepsilon/kT)$ 传递同向关系，所以相距 $r$ 格的两个自旋的关联为

$$\\langle s_0s_r\\rangle = \\left(\\tanh\\frac{\\varepsilon}{kT}\\right)^{r}.$$

在任何 $T > 0$ 时，$r$ 很大时关联都会消失：没有长程序。

> **注意。** 要把 $\\tanh$ 取 $r$ 次方，两个自旋之间的每根键一个因子。`,
  ),
  chainCases,
  ([e, T, r]) => {
    const th = Math.tanh(xOf(e, T));
    const g = th ** r;
    return {
      prompt: t(
        `In a long Ising chain with $\\varepsilon = ${e}\\ \\mathrm{meV}$ at $${T}\\ \\mathrm{K}$, what is the correlation $\\langle s_0s_r\\rangle$ of two spins $r = ${r}$ sites apart?`,
        `在 $\\varepsilon = ${e}\\ \\mathrm{meV}$、温度 $${T}\\ \\mathrm{K}$ 的长伊辛链中，相距 $r = ${r}$ 格的两个自旋的关联 $\\langle s_0s_r\\rangle$ 是多少？`,
      ),
      answer: g,
      unit: "",
      mistakes: [
        miss(th * r, "Multiply the factors, one per bond: tanh^r.", "要把每根键的因子相乘：tanh^r。"),
        miss(th ** (r - 1), "There are r bonds between spins r sites apart.", "相距 r 格的自旋之间有 r 根键。"),
        miss(Math.exp(-xOf(e, T) * r), "The weight per bond is tanh(ε/kT).", "每根键的权重是 tanh(ε/kT)。"),
      ],
      reason: t(
        `$\\tanh\\frac{\\varepsilon}{kT} \\approx ${sh(th, 4)}$, so

$$\\langle s_0s_{${r}}\\rangle = ${sh(th, 4)}^{${r}} \\approx ${sh(g)}.$$`,
        `$\\tanh\\frac{\\varepsilon}{kT} \\approx ${sh(th, 4)}$，所以

$$\\langle s_0s_{${r}}\\rangle = ${sh(th, 4)}^{${r}} \\approx ${sh(g)}.$$`,
      ),
      check: t(`Between $0$ and $1$, smaller the farther apart the spins are. ✓`, `在 $0$ 与 $1$ 之间，自旋相距越远越小。✓`),
    };
  },
);

const lengthKP = quantityKP(
  "correlation-length-of-an-ising-chain",
  t("The correlation length of an Ising chain", "伊辛链的关联长度"),
  isingIntro(
    `Writing $\\langle s_0s_r\\rangle = e^{-r/\\xi}$ defines the **correlation length**

$$\\xi = -\\frac{1}{\\ln\\tanh(\\varepsilon/kT)},$$

in lattice spacings. At low temperature $\\xi \\approx \\frac{1}{2}e^{2\\varepsilon/kT}$: ordered stretches grow enormously but remain finite, so the chain orders only at $T = 0$.

> **Watch out.** $\\ln\\tanh$ is negative; the minus sign makes $\\xi$ positive.`,
    `写成 $\\langle s_0s_r\\rangle = e^{-r/\\xi}$，就定义了**关联长度**

$$\\xi = -\\frac{1}{\\ln\\tanh(\\varepsilon/kT)},$$

以格距为单位。低温时 $\\xi \\approx \\frac{1}{2}e^{2\\varepsilon/kT}$：有序段变得极长，但仍然有限，所以链只在 $T = 0$ 时有序。

> **注意。** $\\ln\\tanh$ 为负；负号使 $\\xi$ 为正。`,
  ),
  chainCases,
  ([e, T]) => {
    const x = xOf(e, T);
    const xi = -1 / Math.log(Math.tanh(x));
    return {
      prompt: t(
        `A long Ising chain has coupling $\\varepsilon = ${e}\\ \\mathrm{meV}$. What is its correlation length, in lattice spacings, at $${T}\\ \\mathrm{K}$?`,
        `一条长伊辛链的耦合能 $\\varepsilon = ${e}\\ \\mathrm{meV}$。在 $${T}\\ \\mathrm{K}$ 时，它的关联长度是多少格距？`,
      ),
      answer: xi,
      unit: "",
      mistakes: [
        miss(-1 / Math.log10(Math.tanh(x)), "Use the natural logarithm.", "要用自然对数。"),
        miss(
          Math.exp(x),
          "ξ = −1/ln tanh(ε/kT); at low T it nears ½e^(2ε/kT), not e^(ε/kT).",
          "ξ = −1/ln tanh(ε/kT)；低温时接近 ½e^(2ε/kT)，不是 e^(ε/kT)。",
        ),
        miss(1 / Math.tanh(x), "Take the logarithm of tanh.", "要取 tanh 的对数。"),
      ],
      reason: t(
        `$\\tanh ${sh(x, 4)} \\approx ${sh(Math.tanh(x), 5)}$, so

$$\\xi = -\\frac{1}{\\ln ${sh(Math.tanh(x), 5)}} \\approx ${sh(xi)}.$$`,
        `$\\tanh ${sh(x, 4)} \\approx ${sh(Math.tanh(x), 5)}$，所以

$$\\xi = -\\frac{1}{\\ln ${sh(Math.tanh(x), 5)}} \\approx ${sh(xi)}.$$`,
      ),
      check: t(
        x > 1.5
          ? `Close to the low-temperature form $\\frac{1}{2}e^{2\\varepsilon/kT} \\approx ${sh(0.5 * Math.exp(2 * x))}$. ✓`
          : `Only a few spacings: at this temperature the chain is far from ordered. ✓`,
        x > 1.5
          ? `接近低温形式 $\\frac{1}{2}e^{2\\varepsilon/kT} \\approx ${sh(0.5 * Math.exp(2 * x))}$。✓`
          : `只有几个格距：在这个温度下链远未有序。✓`,
      ),
    };
  },
);

/** isingChainExactSolution teaches the one-dimensional Ising model solved by transfer matrices: its energy, its correlations and its correlation length. */
export const isingChainExactSolution: TopicDef = {
  id: "ising-chain-exact-solution",
  title: t("The Ising Chain Solved Exactly", "伊辛链的精确解"),
  summary: t(
    "Solve the Ising chain with transfer matrices: the energy −ε tanh(ε/kT) per spin, the correlation tanh^r(ε/kT) between spins r apart, and the correlation length −1/ln tanh(ε/kT), finite at every T > 0.",
    "用转移矩阵求解伊辛链：每个自旋的能量 −ε tanh(ε/kT)、相距 r 的自旋的关联 tanh^r(ε/kT)，以及在任何 T > 0 时都有限的关联长度 −1/ln tanh(ε/kT)。",
  ),
  strand: "thermal",
  prerequisites: ["ising-model-mean-field"],
  encompasses: [],
  intro: t(
    `Ising solved his model on a line in 1925, found no transition, and concluded wrongly that the model could not explain magnets at all. In two dimensions it does order, as Onsager showed in 1944.

The one-dimensional chain is still the place to see an interacting system solved exactly, and to see where mean-field theory fails.

In this lesson you use the exact solution to find the energy of a chain, the correlation between distant spins, and the correlation length.`,
    `1925 年，伊辛在直线上求解了他的模型，发现没有相变，便错误地断定这个模型根本不能解释磁体。在二维中它确实会有序，昂萨格在 1944 年证明了这一点。

一维链仍是看清相互作用系统如何被精确求解、以及平均场理论在哪里失效的地方。

这节课用精确解求链的能量、远处自旋之间的关联以及关联长度。`,
  ),
  knowledgePoints: [isingEnergyKP, correlationKP, lengthKP],
};

// Critical exponents

/** reducedTemps are values of T/T_c just below the critical point. */
const reducedTemps: readonly number[] = [0.99, 0.98, 0.97, 0.95, 0.995, 0.999, 0.96, 0.9, 0.985, 0.92, 0.975, 0.94];

const criticalIntro = (enExtra: string, zhExtra: string): Text =>
  t(
    `Near a critical temperature $T_c$, quantities follow **power laws** in the distance from it. The magnetization below $T_c$ and the susceptibility above it go as

$$m \\propto (T_c - T)^{\\beta},\\qquad \\chi \\propto (T - T_c)^{-\\gamma}.$$

The **critical exponents** $\\beta$ and $\\gamma$ do not depend on the details of the material, only on its dimension and the symmetry of its order: a magnet and the liquid–gas critical point share them. Mean-field theory gives $\\beta = \\frac{1}{2}$ and $\\gamma = 1$; the exact two-dimensional Ising model has $\\beta = \\frac{1}{8}$ and $\\gamma = \\frac{7}{4}$, and in three dimensions $\\beta \\approx 0.326$ and $\\gamma \\approx 1.24$.

${enExtra}`,
    `在临界温度 $T_c$ 附近，各个量按与它距离的**幂律**变化。$T_c$ 以下的磁化强度和 $T_c$ 以上的磁化率为

$$m \\propto (T_c - T)^{\\beta},\\qquad \\chi \\propto (T - T_c)^{-\\gamma}.$$

**临界指数** $\\beta$ 和 $\\gamma$ 与材料的细节无关，只取决于维数和有序的对称性：磁体与液–气临界点有相同的指数。平均场理论给出 $\\beta = \\frac{1}{2}$、$\\gamma = 1$；二维伊辛模型的精确解为 $\\beta = \\frac{1}{8}$、$\\gamma = \\frac{7}{4}$；三维中 $\\beta \\approx 0.326$、$\\gamma \\approx 1.24$。

${zhExtra}`,
  );

const meanFieldMKP = quantityKP(
  "mean-field-magnetization-near-the-critical-point",
  t("The mean-field magnetization near the critical point", "临界点附近的平均场磁化强度"),
  criticalIntro(
    `Expanding the mean-field equation $m = \\tanh(mT_c/T)$ for small $m$ gives $m \\approx \\frac{T}{T_c}\\left(m - \\frac{1}{3}m^{3}\\right)$ in leading order, so

$$m \\approx \\sqrt{3\\left(1 - \\frac{T}{T_c}\\right)},$$

which shows the exponent $\\beta = \\frac{1}{2}$.

> **Watch out.** Keep the factor $3$ inside the square root.`,
    `把平均场方程 $m = \\tanh(mT_c/T)$ 对小 $m$ 展开，在主导阶得到 $m \\approx \\frac{T}{T_c}\\left(m - \\frac{1}{3}m^{3}\\right)$，所以

$$m \\approx \\sqrt{3\\left(1 - \\frac{T}{T_c}\\right)},$$

它显示出指数 $\\beta = \\frac{1}{2}$。

> **注意。** 根号内要保留因子 $3$。`,
  ),
  reducedTemps,
  (tr) => {
    const m = Math.sqrt(3 * (1 - tr));
    return {
      prompt: t(
        `In mean-field theory, what is the magnetization $m$ (as a fraction of full alignment) of an Ising magnet at $T = ${tr}\\,T_c$, using the expansion valid near $T_c$?`,
        `在平均场理论中，用 $T_c$ 附近成立的展开式，伊辛磁体在 $T = ${tr}\\,T_c$ 时的磁化强度 $m$（占完全排齐的比例）是多少？`,
      ),
      answer: m,
      unit: "",
      mistakes: [
        miss(Math.sqrt(1 - tr), "Keep the factor 3: m² ≈ 3(1 − T/T_c).", "要保留因子 3：m² ≈ 3(1 − T/T_c)。"),
        miss(3 * (1 - tr), "Take the square root: β = 1/2.", "要开平方：β = 1/2。"),
        miss(
          (1 - tr) ** 0.125,
          "That is the two-dimensional exponent 1/8; mean-field theory has 1/2.",
          "那是二维的指数 1/8；平均场理论是 1/2。",
        ),
      ],
      reason: t(
        `$$m \\approx \\sqrt{3 \\times (1 - ${tr})} = \\sqrt{${sh(3 * (1 - tr))}} \\approx ${sh(m)}.$$`,
        `$$m \\approx \\sqrt{3 \\times (1 - ${tr})} = \\sqrt{${sh(3 * (1 - tr))}} \\approx ${sh(m)}.$$`,
      ),
      check: t(
        `Small, and rising steeply as $T$ falls below $T_c$: the square root climbs fastest near zero. ✓`,
        `很小，并随 $T$ 降到 $T_c$ 以下而急剧增大：平方根在零附近上升最快。✓`,
      ),
    };
  },
);

/** orderCases are a system's names, its exponent β and as written, two distances (T_c − T)/T_c and the order parameter at the first. */
const orderCases: readonly (readonly [string, string, number, string, number, number, number])[] = [
  ["a mean-field magnet", "平均场磁体", 0.5, "\\frac{1}{2}", 0.04, 0.01, 0.35],
  ["a two-dimensional Ising magnet", "二维伊辛磁体", 0.125, "\\frac{1}{8}", 0.04, 0.01, 0.8],
  ["a three-dimensional Ising magnet", "三维伊辛磁体", 0.326, "0.326", 0.04, 0.01, 0.6],
  ["iron, a Heisenberg magnet", "铁（海森伯磁体）", 0.367, "0.367", 0.1, 0.01, 0.55],
  ["the liquid–gas density difference of xenon", "氙的液–气密度差", 0.326, "0.326", 0.02, 0.002, 0.3],
  ["a mean-field magnet", "平均场磁体", 0.5, "\\frac{1}{2}", 0.01, 0.0025, 0.17],
  ["a two-dimensional Ising magnet", "二维伊辛磁体", 0.125, "\\frac{1}{8}", 0.1, 0.001, 0.9],
  ["the superfluid order of helium-4", "氦-4 的超流序", 0.349, "0.349", 0.01, 0.001, 0.2],
  ["a three-dimensional Ising magnet", "三维伊辛磁体", 0.326, "0.326", 0.001, 0.01, 0.25],
  ["nickel, a Heisenberg magnet", "镍（海森伯磁体）", 0.367, "0.367", 0.05, 0.2, 0.5],
  ["a mean-field magnet", "平均场磁体", 0.5, "\\frac{1}{2}", 0.002, 0.02, 0.08],
  ["a two-dimensional Ising magnet", "二维伊辛磁体", 0.125, "\\frac{1}{8}", 0.001, 0.05, 0.6],
];

const powerKP = quantityKP(
  "order-parameter-from-its-exponent",
  t("The order parameter from its exponent", "由临界指数求序参量"),
  criticalIntro(
    `Knowing the order parameter at one temperature and the exponent, the power law gives it at another:

$$\\frac{m_2}{m_1} = \\left(\\frac{T_c - T_2}{T_c - T_1}\\right)^{\\beta}.$$

The smaller $\\beta$ is, the more abruptly the order appears below $T_c$.

> **Watch out.** Use the exponent of the system at hand; mean-field theory's $\\frac{1}{2}$ is wrong for real two- and three-dimensional systems.`,
    `已知某一温度下的序参量和指数，幂律就给出另一温度下的值：

$$\\frac{m_2}{m_1} = \\left(\\frac{T_c - T_2}{T_c - T_1}\\right)^{\\beta}.$$

$\\beta$ 越小，有序在 $T_c$ 以下出现得越突然。

> **注意。** 要用所讨论系统的指数；平均场理论的 $\\frac{1}{2}$ 对真实的二维和三维系统是错的。`,
  ),
  orderCases,
  ([en, zh, b, bs, d1, d2, m1]) => {
    const m2 = m1 * (d2 / d1) ** b;
    return {
      prompt: t(
        `For ${en}, $\\beta = ${bs}$. At $T_c - T = ${sh(d1 * 100)}\\%$ of $T_c$ the order parameter is $${m1}$. What is it at $T_c - T = ${sh(d2 * 100)}\\%$ of $T_c$?`,
        `对于${zh}，$\\beta = ${bs}$。在 $T_c - T$ 为 $T_c$ 的 $${sh(d1 * 100)}\\%$ 时，序参量为 $${m1}$。在 $T_c - T$ 为 $T_c$ 的 $${sh(d2 * 100)}\\%$ 时它是多少？`,
      ),
      answer: m2,
      unit: "",
      mistakes: [
        miss(m1 * (d2 / d1) ** 0.5, "Use this system's β, not the mean-field 1/2.", "要用这个系统的 β，不是平均场的 1/2。"),
        miss((m1 * d2) / d1, "Raise the ratio to the power β.", "比值要取 β 次方。"),
        miss(m1 * (d1 / d2) ** b, "Closer to T_c the order is weaker.", "越接近 T_c，有序越弱。"),
      ],
      reason: t(
        `$$m_2 = ${m1} \\times \\left(\\frac{${sh(d2)}}{${sh(d1)}}\\right)^{${bs}} \\approx ${sh(m2)}.$$`,
        `$$m_2 = ${m1} \\times \\left(\\frac{${sh(d2)}}{${sh(d1)}}\\right)^{${bs}} \\approx ${sh(m2)}.$$`,
      ),
      check: t(
        d2 < d1 ? `Smaller, since the system is nearer $T_c$. ✓` : `Larger, since the system is farther below $T_c$. ✓`,
        d2 < d1 ? `变小了，因为系统更接近 $T_c$。✓` : `变大了，因为系统在 $T_c$ 以下更远。✓`,
      ),
    };
  },
);

/** suscCases are a system's names, its exponent γ and as written, T_c in K, and two temperatures above it in K. */
const suscCases: readonly (readonly [string, string, number, string, number, number, number])[] = [
  ["a mean-field magnet", "平均场磁体", 1, "1", 100, 110, 101],
  ["iron", "铁", 1.39, "1.39", 1043, 1100, 1053],
  ["nickel", "镍", 1.34, "1.34", 627, 650, 630],
  ["a two-dimensional Ising magnet", "二维伊辛磁体", 1.75, "\\frac{7}{4}", 50, 55, 51],
  ["a three-dimensional Ising magnet", "三维伊辛磁体", 1.24, "1.24", 80, 90, 81],
  ["a mean-field magnet", "平均场磁体", 1, "1", 300, 400, 310],
  ["gadolinium", "钆", 1.2, "1.2", 293, 303, 295],
  ["a two-dimensional Ising magnet", "二维伊辛磁体", 1.75, "\\frac{7}{4}", 20, 21, 20.1],
  ["the compressibility of carbon dioxide", "二氧化碳的压缩率", 1.24, "1.24", 304.1, 314.1, 305.1],
  ["a three-dimensional Ising magnet", "三维伊辛磁体", 1.24, "1.24", 40, 41, 40.5],
  ["iron", "铁", 1.39, "1.39", 1043, 1063, 1048],
  ["a mean-field magnet", "平均场磁体", 1, "1", 50, 60, 52],
];

const suscKP = quantityKP(
  "susceptibility-near-the-critical-point",
  t("The susceptibility near the critical point", "临界点附近的磁化率"),
  criticalIntro(
    `Above $T_c$ the susceptibility, how strongly the magnet answers a small field, grows without limit as $T$ falls toward $T_c$. With mean-field exponent $\\gamma = 1$ this is the **Curie–Weiss law** $\\chi = \\frac{C}{T - T_c}$. Between two temperatures

$$\\frac{\\chi_2}{\\chi_1} = \\left(\\frac{T_1 - T_c}{T_2 - T_c}\\right)^{\\gamma}.$$

> **Watch out.** Measure each temperature from $T_c$, not from absolute zero as in Curie's law.`,
    `在 $T_c$ 以上，磁化率（磁体对小磁场响应的强弱）随 $T$ 降向 $T_c$ 而无限增大。平均场指数 $\\gamma = 1$ 时，这就是**居里–外斯定律** $\\chi = \\frac{C}{T - T_c}$。两个温度之间

$$\\frac{\\chi_2}{\\chi_1} = \\left(\\frac{T_1 - T_c}{T_2 - T_c}\\right)^{\\gamma}.$$

> **注意。** 每个温度都要从 $T_c$ 量起，不是像居里定律那样从绝对零度量起。`,
  ),
  suscCases,
  ([en, zh, g, gs, Tc, T1, T2]) => {
    const r = ((T1 - Tc) / (T2 - Tc)) ** g;
    return {
      prompt: t(
        `For ${en}, $T_c = ${Tc}\\ \\mathrm{K}$ and $\\gamma = ${gs}$. By what factor does the susceptibility grow when the temperature falls from $${T1}\\ \\mathrm{K}$ to $${T2}\\ \\mathrm{K}$?`,
        `对于${zh}，$T_c = ${Tc}\\ \\mathrm{K}$，$\\gamma = ${gs}$。温度从 $${T1}\\ \\mathrm{K}$ 降到 $${T2}\\ \\mathrm{K}$ 时，磁化率增大到多少倍？`,
      ),
      answer: r,
      unit: "",
      mistakes: [
        miss(T1 / T2, "Measure the temperatures from T_c, not from absolute zero.", "温度要从 T_c 量起，不是从绝对零度。"),
        miss((T1 - Tc) / (T2 - Tc), "Raise the ratio to the power γ.", "比值要取 γ 次方。"),
        miss(((T1 - Tc) / (T2 - Tc)) ** (1 / g), "χ ∝ (T − T_c)^(−γ): the power is γ, not 1/γ.", "χ ∝ (T − T_c)^(−γ)：幂是 γ，不是 1/γ。"),
      ],
      reason: t(
        `$$\\frac{\\chi_2}{\\chi_1} = \\left(\\frac{${T1} - ${Tc}}{${T2} - ${Tc}}\\right)^{${gs}} = \\left(${sh((T1 - Tc) / (T2 - Tc), 4)}\\right)^{${gs}} \\approx ${sh(r)}.$$`,
        `$$\\frac{\\chi_2}{\\chi_1} = \\left(\\frac{${T1} - ${Tc}}{${T2} - ${Tc}}\\right)^{${gs}} = \\left(${sh((T1 - Tc) / (T2 - Tc), 4)}\\right)^{${gs}} \\approx ${sh(r)}.$$`,
      ),
      check: t(
        `Much more than $\\frac{T_1}{T_2} \\approx ${sh(T1 / T2, 4)}$: near $T_c$ the response diverges. ✓`,
        `远大于 $\\frac{T_1}{T_2} \\approx ${sh(T1 / T2, 4)}$：在 $T_c$ 附近响应发散。✓`,
      ),
    };
  },
);

/** criticalExponents teaches power laws near a critical point: the mean-field magnetization, the order parameter from its exponent, and the diverging susceptibility. */
export const criticalExponents: TopicDef = {
  id: "critical-exponents",
  title: t("Critical Exponents", "临界指数"),
  summary: t(
    "Describe a critical point by power laws: the mean-field magnetization √(3(1 − T/T_c)), the order parameter m ∝ (T_c − T)^β with each system's β, and the susceptibility χ ∝ (T − T_c)^(−γ).",
    "用幂律描述临界点：平均场磁化强度 √(3(1 − T/T_c))、用各系统的 β 计算序参量 m ∝ (T_c − T)^β，以及磁化率 χ ∝ (T − T_c)^(−γ)。",
  ),
  strand: "thermal",
  prerequisites: ["ising-model-mean-field"],
  encompasses: [],
  intro: t(
    `Near its critical point, carbon dioxide turns milky as density fluctuations of every size scatter light. A magnet near its Curie point behaves in the same way, and with the same numbers.

This sameness, called universality, means a few exponents describe how order appears in magnets, fluids, alloys and superfluids. Mean-field theory gets them wrong; the exact two-dimensional solution and the renormalization group get them right.

In this lesson you use the mean-field magnetization near $T_c$, and the measured exponents to find order parameters and susceptibilities.`,
    `在临界点附近，二氧化碳变得像牛奶一样浑浊，因为各种尺度的密度涨落都在散射光。居里点附近的磁体表现相同，连数值都一样。

这种相同性称为普适性，意味着几个指数就能描述磁体、流体、合金和超流体中有序如何出现。平均场理论给出的指数不对；二维精确解和重整化群给出了正确的值。

这节课用 $T_c$ 附近的平均场磁化强度，以及实测的指数，求序参量和磁化率。`,
  ),
  knowledgePoints: [meanFieldMKP, powerKP, suscKP],
};

// Brownian motion and the Einstein relation

/** WATER_ETA is the viscosity of water near room temperature in Pa·s. */
const WATER_ETA = 1.0e-3;

/** beads are a particle's names, its radius in m, the liquid's viscosity in Pa·s and the temperature in K. */
const beads: readonly (readonly [string, string, number, number, number])[] = [
  ["a 1 µm bead in water", "水中直径 1 µm 的小球", 0.5e-6, WATER_ETA, 293],
  ["a pollen grain in water", "水中的花粉颗粒", 1e-6, WATER_ETA, 293],
  ["a 100 nm virus in water", "水中 100 nm 的病毒", 50e-9, WATER_ETA, 310],
  ["a protein in water", "水中的蛋白质", 3e-9, 0.89e-3, 298],
  ["a fat droplet in milk", "牛奶中的脂肪滴", 1e-6, 2e-3, 293],
  ["a bead in glycerol", "甘油中的小球", 0.5e-6, 1.41, 293],
  ["a gold nanoparticle in water", "水中的金纳米颗粒", 10e-9, 0.89e-3, 298],
  ["a bacterium-sized sphere in water", "水中细菌大小的球", 1e-6, 0.69e-3, 310],
  ["a 2 µm bead in water", "水中直径 2 µm 的小球", 1e-6, 1.0e-3, 293],
  ["a smoke particle in air", "空气中的烟粒", 0.5e-6, 1.8e-5, 293],
  ["a sugar molecule in water", "水中的糖分子", 0.5e-9, 1.0e-3, 293],
  ["a bead in cold water", "冷水中的小球", 0.5e-6, 1.79e-3, 273],
];

const brownIntro = (enExtra: string, zhExtra: string): Text =>
  t(
    `A small particle in a liquid is kicked at random by molecules and wanders. Einstein showed in 1905 that its diffusion coefficient is fixed by its **mobility** $\\mu$, the drift speed per unit force, through the **Einstein relation**

$$D = \\mu kT.$$

For a sphere of radius $a$ in a liquid of viscosity $\\eta$, Stokes drag gives $\\mu = \\frac{1}{6\\pi\\eta a}$, so

$$D = \\frac{kT}{6\\pi\\eta a},$$

with $k = 1.381 \\times 10^{-23}\\ \\mathrm{J/K}$. The same random kicks that make the particle wander also make the drag: fluctuation and dissipation are two sides of one process.

${enExtra}`,
    `液体中的小颗粒被分子随机撞击而游走。爱因斯坦在 1905 年证明，它的扩散系数由其**迁移率** $\\mu$（单位力下的漂移速度）决定，即**爱因斯坦关系**

$$D = \\mu kT.$$

对黏度为 $\\eta$ 的液体中半径为 $a$ 的球，斯托克斯阻力给出 $\\mu = \\frac{1}{6\\pi\\eta a}$，所以

$$D = \\frac{kT}{6\\pi\\eta a},$$

其中 $k = 1.381 \\times 10^{-23}\\ \\mathrm{J/K}$。使颗粒游走的随机撞击也产生了阻力：涨落与耗散是同一过程的两面。

${zhExtra}`,
  );

const stokesKP = quantityKP(
  "diffusion-coefficient-of-a-sphere",
  t("The diffusion coefficient of a sphere", "球的扩散系数"),
  brownIntro(
    `> **Watch out.** Use the radius, not the diameter, and the temperature in kelvin.`,
    `> **注意。** 要用半径，不是直径；温度要用开尔文。`,
  ),
  beads,
  ([en, zh, a, eta, T]) => {
    const D = (K * T) / (6 * Math.PI * eta * a);
    return {
      prompt: t(
        `What is the diffusion coefficient of ${en}, of radius $${sh(a)}\\ \\mathrm{m}$, in a medium of viscosity $${sh(eta)}\\ \\mathrm{Pa \\cdot s}$ at $${T}\\ \\mathrm{K}$?`,
        `${zh}半径为 $${sh(a)}\\ \\mathrm{m}$，所处介质的黏度为 $${sh(eta)}\\ \\mathrm{Pa \\cdot s}$，温度 $${T}\\ \\mathrm{K}$。它的扩散系数是多少？`,
      ),
      answer: D,
      unit: "m^2/s",
      mistakes: [
        miss(D / 2, "Use the radius in 6πηa, not the diameter.", "6πηa 中要用半径，不是直径。"),
        miss((K * T) / (4 * Math.PI * eta * a), "Stokes drag is 6πηav.", "斯托克斯阻力是 6πηav。"),
        miss((K * (T - 273)) / (6 * Math.PI * eta * a), "Use the temperature in kelvin.", "温度要用开尔文。"),
      ],
      reason: t(
        `$$D = \\frac{1.381 \\times 10^{-23} \\times ${T}}{6\\pi \\times ${sh(eta)} \\times ${sh(a)}} \\approx ${qv(D, "m^2/s")}.$$`,
        `$$D = \\frac{1.381 \\times 10^{-23} \\times ${T}}{6\\pi \\times ${sh(eta)} \\times ${sh(a)}} \\approx ${qv(D, "m^2/s")}.$$`,
      ),
      check: t(
        `Smaller particles and thinner liquids diffuse faster; a micrometre bead in water has about $4 \\times 10^{-13}\\ \\mathrm{m^{2}/s}$. ✓`,
        `颗粒越小、液体越稀，扩散越快；水中一微米的小球约为 $4 \\times 10^{-13}\\ \\mathrm{m^{2}/s}$。✓`,
      ),
    };
  },
);

/** wanderTimes are a bead from beads and a time in s. */
const wanderTimes: readonly (readonly [number, number])[] = [
  [0, 1],
  [0, 60],
  [1, 10],
  [2, 1],
  [3, 1e-3],
  [4, 30],
  [5, 60],
  [6, 0.01],
  [7, 5],
  [8, 3600],
  [9, 1],
  [11, 100],
];

const rmsKP = quantityKP(
  "spread-of-a-brownian-particle",
  t("The spread of a Brownian particle", "布朗颗粒的散开"),
  brownIntro(
    `Seen under a microscope, the particle's displacement along one axis after a time $t$ is random with

$$x_{\\mathrm{rms}} = \\sqrt{2Dt}.$$

It grows as $\\sqrt{t}$, not as $t$: to wander ten times as far takes a hundred times as long.

> **Watch out.** Along one axis it is $\\sqrt{2Dt}$; in three dimensions it would be $\\sqrt{6Dt}$.`,
    `在显微镜下看，颗粒经过时间 $t$ 后沿一条轴的位移是随机的，

$$x_{\\mathrm{rms}} = \\sqrt{2Dt}.$$

它按 $\\sqrt{t}$ 增长，不是按 $t$：要游走十倍远，需要一百倍的时间。

> **注意。** 沿一条轴是 $\\sqrt{2Dt}$；在三维中是 $\\sqrt{6Dt}$。`,
  ),
  wanderTimes,
  ([i, t0]) => {
    const [en, zh, a, eta, T] = beads[i] ?? beads[0] ?? ["", "", 1e-6, 1e-3, 293];
    const D = (K * T) / (6 * Math.PI * eta * a);
    const x = Math.sqrt(2 * D * t0) * 1e6;
    return {
      prompt: t(
        `${en.charAt(0).toUpperCase()}${en.slice(1)} (radius $${sh(a)}\\ \\mathrm{m}$, viscosity $${sh(eta)}\\ \\mathrm{Pa \\cdot s}$, $${T}\\ \\mathrm{K}$) is watched for $${sh(t0)}\\ \\mathrm{s}$. What is its root-mean-square displacement along one axis?`,
        `观察${zh}（半径 $${sh(a)}\\ \\mathrm{m}$，黏度 $${sh(eta)}\\ \\mathrm{Pa \\cdot s}$，$${T}\\ \\mathrm{K}$）$${sh(t0)}\\ \\mathrm{s}$。它沿一条轴的均方根位移是多少？`,
      ),
      answer: x,
      unit: "µm",
      mistakes: [
        miss(x / Math.SQRT2, "Along one axis ⟨x²⟩ = 2Dt.", "沿一条轴 ⟨x²⟩ = 2Dt。"),
        miss(x * Math.sqrt(3), "That is the three-dimensional √(6Dt); one axis is √(2Dt).", "那是三维的 √(6Dt)；一条轴是 √(2Dt)。"),
        miss(2 * D * t0 * 1e6, "Take the square root: the spread grows as √t.", "要开平方：散开按 √t 增长。"),
      ],
      reason: t(
        `$D = \\frac{kT}{6\\pi\\eta a} \\approx ${sh(D)}\\ \\mathrm{m^{2}/s}$, so

$$x_{\\mathrm{rms}} = \\sqrt{2 \\times ${sh(D)} \\times ${sh(t0)}} \\approx ${sh(x * 1e-6)}\\ \\mathrm{m} = ${qv(x, "µm")}.$$`,
        `$D = \\frac{kT}{6\\pi\\eta a} \\approx ${sh(D)}\\ \\mathrm{m^{2}/s}$，所以

$$x_{\\mathrm{rms}} = \\sqrt{2 \\times ${sh(D)} \\times ${sh(t0)}} \\approx ${sh(x * 1e-6)}\\ \\mathrm{m} = ${qv(x, "µm")}.$$`,
      ),
      check: t(
        `Watching four times as long would only double it, since $x_{\\mathrm{rms}} \\propto \\sqrt{t}$. ✓`,
        `观察四倍长的时间只会使它加倍，因为 $x_{\\mathrm{rms}} \\propto \\sqrt{t}$。✓`,
      ),
    };
  },
);

/** perrinCases are a bead's radius in m, the viscosity in Pa·s, the temperature in K, the time in s and the measured ⟨x²⟩ in m², made from Boltzmann's constant times a small error. */
const perrinCases: readonly (readonly [number, number, number, number, number])[] = [
  [0.5e-6, 1e-3, 293, 30, 1.02],
  [0.21e-6, 1.2e-3, 290, 30, 0.97],
  [1e-6, 1e-3, 295, 60, 1.05],
  [0.37e-6, 1.1e-3, 291, 30, 0.95],
  [0.5e-6, 2e-3, 293, 120, 1.08],
  [0.25e-6, 1e-3, 300, 10, 0.99],
  [0.8e-6, 0.9e-3, 298, 60, 1.03],
  [0.5e-6, 1e-3, 283, 30, 0.93],
  [0.3e-6, 1.3e-3, 285, 20, 1.01],
  [0.6e-6, 1e-3, 293, 90, 0.96],
  [1.5e-6, 1e-3, 293, 300, 1.06],
  [0.4e-6, 0.8e-3, 303, 15, 1.04],
];

const perrinKP = quantityKP(
  "avogadros-number-from-brownian-motion",
  t("Avogadro's number from Brownian motion", "由布朗运动求阿伏伽德罗常数"),
  brownIntro(
    `Turned around, $\\langle x^{2}\\rangle = 2Dt = \\frac{kTt}{3\\pi\\eta a}$ measures Boltzmann's constant, and so Avogadro's number $N_A = \\frac{R}{k}$ with $R = 8.314\\ \\mathrm{J/(mol \\cdot K)}$:

$$k = \\frac{3\\pi\\eta a\\langle x^{2}\\rangle}{Tt},\\qquad N_A = \\frac{RTt}{3\\pi\\eta a\\langle x^{2}\\rangle}.$$

Jean Perrin's measurements of this kind, around 1908, convinced the last sceptics that atoms are real.

> **Watch out.** $\\langle x^{2}\\rangle$ along one axis is $2Dt$, so the denominator has $3\\pi$, from $6\\pi$ divided by $2$.`,
    `反过来，$\\langle x^{2}\\rangle = 2Dt = \\frac{kTt}{3\\pi\\eta a}$ 可以测出玻尔兹曼常量，从而得到阿伏伽德罗常数 $N_A = \\frac{R}{k}$，$R = 8.314\\ \\mathrm{J/(mol \\cdot K)}$：

$$k = \\frac{3\\pi\\eta a\\langle x^{2}\\rangle}{Tt},\\qquad N_A = \\frac{RTt}{3\\pi\\eta a\\langle x^{2}\\rangle}.$$

让·佩兰在 1908 年前后的这类测量，说服了最后的怀疑者：原子是真实存在的。

> **注意。** 沿一条轴的 $\\langle x^{2}\\rangle$ 是 $2Dt$，所以分母中是 $3\\pi$，由 $6\\pi$ 除以 $2$ 而来。`,
  ),
  perrinCases,
  ([a, eta, T, t0, err]) => {
    const x2 = Number(((K * err * T * t0) / (3 * Math.PI * eta * a)).toPrecision(3));
    const NAm = (RG * T * t0) / (3 * Math.PI * eta * a * x2);
    return {
      prompt: t(
        `Beads of radius $${sh(a)}\\ \\mathrm{m}$ in a liquid of viscosity $${sh(eta)}\\ \\mathrm{Pa \\cdot s}$ at $${T}\\ \\mathrm{K}$ are tracked for $${t0}\\ \\mathrm{s}$; along one axis the mean square displacement is $${sh(x2)}\\ \\mathrm{m^{2}}$. What value of Avogadro's number does this give? ($R = 8.314\\ \\mathrm{J/(mol \\cdot K)}$)`,
        `在黏度为 $${sh(eta)}\\ \\mathrm{Pa \\cdot s}$、温度 $${T}\\ \\mathrm{K}$ 的液体中，跟踪半径为 $${sh(a)}\\ \\mathrm{m}$ 的小球 $${t0}\\ \\mathrm{s}$；沿一条轴的均方位移为 $${sh(x2)}\\ \\mathrm{m^{2}}$。由此得到的阿伏伽德罗常数是多少？（$R = 8.314\\ \\mathrm{J/(mol \\cdot K)}$）`,
      ),
      answer: NAm,
      unit: "",
      mistakes: [
        miss(NAm * 2, "Along one axis ⟨x²⟩ = 2Dt: the denominator has 3π, not 6π.", "沿一条轴 ⟨x²⟩ = 2Dt：分母是 3π，不是 6π。"),
        miss(NAm / 3, "This ⟨x²⟩ is along one axis, not in three dimensions.", "这个 ⟨x²⟩ 是沿一条轴的，不是三维的。"),
        miss((3 * Math.PI * eta * a * x2) / (T * t0), "That is Boltzmann's constant k; N_A = R/k.", "那是玻尔兹曼常量 k；N_A = R/k。"),
      ],
      reason: t(
        `$$N_A = \\frac{8.314 \\times ${T} \\times ${t0}}{3\\pi \\times ${sh(eta)} \\times ${sh(a)} \\times ${sh(x2)}} \\approx ${sh(NAm)}.$$`,
        `$$N_A = \\frac{8.314 \\times ${T} \\times ${t0}}{3\\pi \\times ${sh(eta)} \\times ${sh(a)} \\times ${sh(x2)}} \\approx ${sh(NAm)}.$$`,
      ),
      check: t(
        `Within a few per cent of $6.022 \\times 10^{23}$, about as close as Perrin came. ✓`,
        `与 $6.022 \\times 10^{23}$ 相差几个百分点以内，和佩兰的结果差不多接近。✓`,
      ),
    };
  },
);

/** brownianMotionAndTheEinsteinRelation teaches Brownian motion: the Stokes–Einstein diffusion coefficient, the spread √(2Dt), and Avogadro's number from it. */
export const brownianMotionAndTheEinsteinRelation: TopicDef = {
  id: "brownian-motion-and-the-einstein-relation",
  title: t("Brownian Motion and the Einstein Relation", "布朗运动与爱因斯坦关系"),
  summary: t(
    "Link fluctuation to drag: the Einstein relation D = μkT and the Stokes–Einstein D = kT/(6πηa), the spread √(2Dt) along one axis, and Avogadro's number from measured Brownian motion.",
    "把涨落与阻力联系起来：爱因斯坦关系 D = μkT 和斯托克斯–爱因斯坦公式 D = kT/(6πηa)、沿一条轴的散开 √(2Dt)，以及由测得的布朗运动求阿伏伽德罗常数。",
  ),
  strand: "thermal",
  prerequisites: ["diffusion-and-random-walks"],
  encompasses: [],
  intro: t(
    `In 1827 the botanist Robert Brown saw particles from pollen grains jiggling endlessly in water. For eighty years no one could say exactly why.

Einstein's answer in 1905 tied the jiggling to the molecules of the water: the same collisions that push a particle around also resist its motion, and the temperature sets the balance. Measuring the jiggle then counts the molecules.

In this lesson you find how fast particles diffuse, how far they wander, and how Perrin used this to measure Avogadro's number.`,
    `1827 年，植物学家罗伯特·布朗看到花粉颗粒释放出的微粒在水中不停地颤动。八十年间没有人能确切说出原因。

爱因斯坦在 1905 年给出的答案把这种颤动与水分子联系起来：推着颗粒到处走的碰撞也阻碍它的运动，温度决定两者的平衡。测量颤动就能数出分子。

这节课求颗粒扩散得多快、游走多远，以及佩兰如何用它测出阿伏伽德罗常数。`,
  ),
  knowledgePoints: [stokesKP, rmsKP, perrinKP],
};

// A Bose gas below its condensation temperature

/** UB, CB and SB are the coefficients of NkT(T/T_c)^(3/2), Nk(T/T_c)^(3/2) and Nk(T/T_c)^(3/2) in the energy, heat capacity and entropy of an ideal Bose gas below T_c. */
const UB = 0.7703;
const CB = 1.9257;
const SB = 1.2838;

/** boseCases are a gas's names, its condensation temperature, a temperature below it, and an amount of gas in mol. */
const boseCases: readonly (readonly [string, string, number, number, number])[] = [
  ["an ideal gas of helium-4 atoms", "氦-4 原子的理想气体", 3.13, 2, 1],
  ["an ideal gas of helium-4 atoms", "氦-4 原子的理想气体", 3.13, 1, 0.5],
  ["an ideal gas of helium-4 atoms", "氦-4 原子的理想气体", 3.13, 3, 2],
  ["a gas of bosons", "一种玻色子气体", 10, 5, 1],
  ["a gas of bosons", "一种玻色子气体", 10, 9, 0.1],
  ["a gas of bosons", "一种玻色子气体", 20, 2, 1],
  ["a gas of bosons", "一种玻色子气体", 4, 0.5, 3],
  ["a gas of bosons", "一种玻色子气体", 50, 40, 0.2],
  ["a gas of bosons", "一种玻色子气体", 2, 1.5, 1],
  ["a gas of bosons", "一种玻色子气体", 8, 4, 0.25],
  ["a gas of bosons", "一种玻色子气体", 100, 70, 0.01],
  ["a gas of bosons", "一种玻色子气体", 5, 4.5, 1],
];

const boseIntro = (enExtra: string, zhExtra: string): Text =>
  t(
    `Below the condensation temperature $T_c$ the chemical potential of an ideal Bose gas is stuck at zero, and the atoms in the ground state carry no energy and no entropy. Only the excited atoms, a fraction $(T/T_c)^{3/2}$, count, and summing the Bose–Einstein distribution over them gives, per mole ($R = 8.314\\ \\mathrm{J/(mol \\cdot K)}$),

$$U = 0.770\\,nRT\\left(\\frac{T}{T_c}\\right)^{3/2},\\qquad C_V = 1.926\\,nR\\left(\\frac{T}{T_c}\\right)^{3/2},\\qquad S = 1.284\\,nR\\left(\\frac{T}{T_c}\\right)^{3/2}.$$

At $T_c$ the heat capacity peaks at $1.93R$ per mole, above the classical $\\frac{3}{2}R$ that it falls to at high temperature: a cusp that marks the condensation.

${enExtra}`,
    `在凝聚温度 $T_c$ 以下，理想玻色气体的化学势固定为零，处于基态的原子既不带能量也不带熵。只有激发的原子（比例为 $(T/T_c)^{3/2}$）有贡献，对它们求玻色–爱因斯坦分布之和，得到（$R = 8.314\\ \\mathrm{J/(mol \\cdot K)}$）

$$U = 0.770\\,nRT\\left(\\frac{T}{T_c}\\right)^{3/2},\\qquad C_V = 1.926\\,nR\\left(\\frac{T}{T_c}\\right)^{3/2},\\qquad S = 1.284\\,nR\\left(\\frac{T}{T_c}\\right)^{3/2}.$$

在 $T_c$ 处热容达到峰值，每摩尔 $1.93R$，高于高温时降到的经典值 $\\frac{3}{2}R$：这个尖点标志着凝聚。

${zhExtra}`,
  );

const boseEnergyKP = quantityKP(
  "energy-of-a-bose-gas-below-the-condensation-temperature",
  t("The energy of a Bose gas below the condensation temperature", "凝聚温度以下玻色气体的能量"),
  boseIntro(
    `> **Watch out.** The energy goes as $T^{5/2}$: one factor $T$ and one $(T/T_c)^{3/2}$. It is far below the classical $\\frac{3}{2}nRT$.`,
    `> **注意。** 能量按 $T^{5/2}$ 变化：一个因子 $T$，再乘以 $(T/T_c)^{3/2}$。它远低于经典的 $\\frac{3}{2}nRT$。`,
  ),
  boseCases,
  ([en, zh, Tc, T, n]) => {
    const f = (T / Tc) ** 1.5;
    const U = UB * n * RG * T * f;
    return {
      prompt: t(
        `${en.charAt(0).toUpperCase()}${en.slice(1)}, $${n}\\ \\mathrm{mol}$, condenses at $T_c = ${Tc}\\ \\mathrm{K}$. What is its thermal energy at $${T}\\ \\mathrm{K}$?`,
        `$${n}\\ \\mathrm{mol}$ 的${zh}在 $T_c = ${Tc}\\ \\mathrm{K}$ 凝聚。它在 $${T}\\ \\mathrm{K}$ 时的热能是多少？`,
      ),
      answer: U,
      unit: "J",
      mistakes: [
        miss(
          1.5 * n * RG * T,
          "That is the classical 3/2 nRT; below T_c most atoms sit in the ground state.",
          "那是经典的 3/2 nRT；在 T_c 以下大多数原子处于基态。",
        ),
        miss(UB * n * RG * T, "Multiply by (T/T_c)^(3/2), the share of atoms excited.", "要乘以 (T/T_c)^(3/2)，即激发原子的比例。"),
        miss(
          1.5 * n * RG * T * f,
          "The excited atoms carry 0.770kT each on average, not 3/2 kT.",
          "激发的原子平均每个带 0.770kT，不是 3/2 kT。",
        ),
      ],
      reason: t(
        `$\\left(\\frac{T}{T_c}\\right)^{3/2} = \\left(\\frac{${T}}{${Tc}}\\right)^{3/2} \\approx ${sh(f, 4)}$, so

$$U = 0.770 \\times ${n} \\times 8.314 \\times ${T} \\times ${sh(f, 4)} \\approx ${qv(U, "J")}.$$`,
        `$\\left(\\frac{T}{T_c}\\right)^{3/2} = \\left(\\frac{${T}}{${Tc}}\\right)^{3/2} \\approx ${sh(f, 4)}$，所以

$$U = 0.770 \\times ${n} \\times 8.314 \\times ${T} \\times ${sh(f, 4)} \\approx ${qv(U, "J")}.$$`,
      ),
      check: t(
        `Less than the classical $\\frac{3}{2}nRT \\approx ${qv(1.5 * n * RG * T, "J")}$. ✓`,
        `小于经典的 $\\frac{3}{2}nRT \\approx ${qv(1.5 * n * RG * T, "J")}$。✓`,
      ),
    };
  },
);

const boseHeatKP = quantityKP(
  "heat-capacity-of-a-bose-gas",
  t("The heat capacity of a Bose gas", "玻色气体的热容"),
  boseIntro(
    `Since $U \\propto T^{5/2}$, $C_V = \\frac{dU}{dT} = \\frac{5}{2}\\frac{U}{T}$, which gives the coefficient $1.926 = \\frac{5}{2} \\times 0.770$.

> **Watch out.** The heat capacity goes as $T^{3/2}$, rising all the way to $T_c$, where it exceeds the classical $\\frac{3}{2}R$ per mole.`,
    `由于 $U \\propto T^{5/2}$，$C_V = \\frac{dU}{dT} = \\frac{5}{2}\\frac{U}{T}$，所以系数为 $1.926 = \\frac{5}{2} \\times 0.770$。

> **注意。** 热容按 $T^{3/2}$ 变化，一直上升到 $T_c$，在那里超过每摩尔 $\\frac{3}{2}R$ 的经典值。`,
  ),
  boseCases,
  ([en, zh, Tc, T, n]) => {
    const f = (T / Tc) ** 1.5;
    const C = CB * n * RG * f;
    return {
      prompt: t(
        `${en.charAt(0).toUpperCase()}${en.slice(1)}, $${n}\\ \\mathrm{mol}$, condenses at $T_c = ${Tc}\\ \\mathrm{K}$. What is its heat capacity at constant volume at $${T}\\ \\mathrm{K}$?`,
        `$${n}\\ \\mathrm{mol}$ 的${zh}在 $T_c = ${Tc}\\ \\mathrm{K}$ 凝聚。它在 $${T}\\ \\mathrm{K}$ 时的定容热容是多少？`,
      ),
      answer: C,
      unit: "J/K",
      mistakes: [
        miss(
          1.5 * n * RG,
          "That is the classical value; below T_c it falls as (T/T_c)^(3/2).",
          "那是经典值；在 T_c 以下它按 (T/T_c)^(3/2) 下降。",
        ),
        miss(
          UB * n * RG * f,
          "C = dU/dT = (5/2)U/T: the coefficient is 1.926, not 0.770.",
          "C = dU/dT = (5/2)U/T：系数是 1.926，不是 0.770。",
        ),
        miss(CB * n * RG * f ** 2, "The power is 3/2, not 3.", "幂是 3/2，不是 3。"),
      ],
      reason: t(
        `$\\left(\\frac{T}{T_c}\\right)^{3/2} \\approx ${sh(f, 4)}$, so

$$C_V = 1.926 \\times ${n} \\times 8.314 \\times ${sh(f, 4)} \\approx ${qv(C, "J/K")}.$$`,
        `$\\left(\\frac{T}{T_c}\\right)^{3/2} \\approx ${sh(f, 4)}$，所以

$$C_V = 1.926 \\times ${n} \\times 8.314 \\times ${sh(f, 4)} \\approx ${qv(C, "J/K")}.$$`,
      ),
      check: t(
        `${C > 1.5 * n * RG ? "Above" : "Below"} the classical $\\frac{3}{2}nR \\approx ${qv(1.5 * n * RG, "J/K")}$, ${C > 1.5 * n * RG ? "as it is just below $T_c$, near the cusp" : "as it is well below $T_c$"}. ✓`,
        `${C > 1.5 * n * RG ? "高于" : "低于"}经典的 $\\frac{3}{2}nR \\approx ${qv(1.5 * n * RG, "J/K")}$，${C > 1.5 * n * RG ? "因为刚好在 $T_c$ 以下，接近尖点" : "因为远低于 $T_c$"}。✓`,
      ),
    };
  },
);

const boseEntropyKP = quantityKP(
  "entropy-of-a-bose-gas",
  t("The entropy of a Bose gas", "玻色气体的熵"),
  boseIntro(
    `With $\\mu = 0$, $S = \\frac{U + PV}{T}$ and $PV = \\frac{2}{3}U$, so $S = \\frac{5}{3}\\frac{U}{T}$, the coefficient $1.284$. All the entropy sits in the excited atoms; the condensate has none. This is why superfluid helium, partly a condensate, flows without carrying entropy.

> **Watch out.** $S = \\frac{5}{3}\\frac{U}{T}$, not $\\frac{U}{T}$.`,
    `由于 $\\mu = 0$，$S = \\frac{U + PV}{T}$，而 $PV = \\frac{2}{3}U$，所以 $S = \\frac{5}{3}\\frac{U}{T}$，系数为 $1.284$。全部熵都在激发的原子中；凝聚体没有熵。这就是部分为凝聚体的超流氦流动时不带熵的原因。

> **注意。** $S = \\frac{5}{3}\\frac{U}{T}$，不是 $\\frac{U}{T}$。`,
  ),
  boseCases,
  ([en, zh, Tc, T, n]) => {
    const f = (T / Tc) ** 1.5;
    const S = SB * n * RG * f;
    return {
      prompt: t(
        `${en.charAt(0).toUpperCase()}${en.slice(1)}, $${n}\\ \\mathrm{mol}$, condenses at $T_c = ${Tc}\\ \\mathrm{K}$. What is its entropy at $${T}\\ \\mathrm{K}$?`,
        `$${n}\\ \\mathrm{mol}$ 的${zh}在 $T_c = ${Tc}\\ \\mathrm{K}$ 凝聚。它在 $${T}\\ \\mathrm{K}$ 时的熵是多少？`,
      ),
      answer: S,
      unit: "J/K",
      mistakes: [
        miss(
          UB * n * RG * f,
          "That is U/T; with μ = 0 and PV = (2/3)U, S = (5/3)U/T.",
          "那是 U/T；μ = 0 且 PV = (2/3)U 时，S = (5/3)U/T。",
        ),
        miss(CB * n * RG * f, "That is the heat capacity; S = (2/3)C here.", "那是热容；这里 S = (2/3)C。"),
        miss(SB * n * RG, "Only the excited share (T/T_c)^(3/2) carries entropy.", "只有激发的部分 (T/T_c)^(3/2) 带有熵。"),
      ],
      reason: t(
        `$\\left(\\frac{T}{T_c}\\right)^{3/2} \\approx ${sh(f, 4)}$, so

$$S = 1.284 \\times ${n} \\times 8.314 \\times ${sh(f, 4)} \\approx ${qv(S, "J/K")}.$$`,
        `$\\left(\\frac{T}{T_c}\\right)^{3/2} \\approx ${sh(f, 4)}$，所以

$$S = 1.284 \\times ${n} \\times 8.314 \\times ${sh(f, 4)} \\approx ${qv(S, "J/K")}.$$`,
      ),
      check: t(
        `It goes to zero as $T \\to 0$, when every atom has joined the condensate, as the third law requires. ✓`,
        `当 $T \\to 0$、所有原子都进入凝聚体时它趋于零，符合热力学第三定律。✓`,
      ),
    };
  },
);

/** boseGasBelowTheCondensationTemperature teaches the thermodynamics of an ideal Bose gas below T_c: its energy, heat capacity and entropy. */
export const boseGasBelowTheCondensationTemperature: TopicDef = {
  id: "bose-gas-below-the-condensation-temperature",
  title: t("A Bose Gas Below the Condensation Temperature", "凝聚温度以下的玻色气体"),
  summary: t(
    "Follow an ideal Bose gas below T_c, where only the excited share (T/T_c)^(3/2) counts: its energy 0.770nRT(T/T_c)^(3/2), its heat capacity 1.926nR(T/T_c)^(3/2) peaking at T_c, and its entropy 1.284nR(T/T_c)^(3/2).",
    "研究 T_c 以下的理想玻色气体，那里只有激发的部分 (T/T_c)^(3/2) 有贡献：能量 0.770nRT(T/T_c)^(3/2)、在 T_c 处达到峰值的热容 1.926nR(T/T_c)^(3/2)，以及熵 1.284nR(T/T_c)^(3/2)。",
  ),
  strand: "thermal",
  prerequisites: ["bose-einstein-condensation"],
  encompasses: [],
  intro: t(
    `When liquid helium-4 is cooled through $2.17\\ \\mathrm{K}$ its heat capacity spikes, in a curve shaped like the Greek letter lambda, and below it the liquid flows without friction. London suggested in 1938 that this was Bose–Einstein condensation.

Real helium is a liquid of strongly interacting atoms, but the ideal Bose gas already shows a peak in the heat capacity at $T_c$ and a condensate with no entropy.

In this lesson you compute the energy, heat capacity and entropy of an ideal Bose gas below its condensation temperature.`,
    `液氦-4 冷却通过 $2.17\\ \\mathrm{K}$ 时，热容急剧升高，曲线形如希腊字母 λ；在这个温度以下，液体无摩擦地流动。伦敦在 1938 年提出，这就是玻色–爱因斯坦凝聚。

真实的氦是原子间强相互作用的液体，但理想玻色气体已经显示出 $T_c$ 处热容的峰值，以及没有熵的凝聚体。

这节课计算理想玻色气体在凝聚温度以下的能量、热容和熵。`,
  ),
  knowledgePoints: [boseEnergyKP, boseHeatKP, boseEntropyKP],
};

// Entropy, information and the arrow of time

/** crowds are numbers of molecules in a box. */
const crowds: readonly number[] = [10, 20, 50, 100, 1000, 1e6, 6.022e23, 1e4, 3, 2.7e19, 300, 1e12];

const arrowIntro = (enExtra: string, zhExtra: string): Text =>
  t(
    `The laws of motion run just as well backwards, yet gas spreads to fill a box and never gathers back into a corner. Boltzmann's answer, behind his **H theorem**, is counting: the spread-out macrostates have overwhelmingly more microstates, so a system almost surely moves toward higher entropy. The arrow of time is the direction in which entropy grows.

The same counting measures **information**. For any probabilities $p_i$ over microstates the entropy is

$$S = -k\\sum_i p_i\\ln p_i,$$

which becomes $k\\ln\\Omega$ when all $\\Omega$ states are equally likely. One **bit**, a choice between two equal options, is $k\\ln 2$.

${enExtra}`,
    `运动定律倒过来同样成立，可是气体会扩散充满整个箱子，却从不重新聚到一个角落。玻尔兹曼的回答（他的 **H 定理**的核心）是计数：分散的宏观态拥有压倒性多的微观态，所以系统几乎必然朝熵增大的方向演化。时间之箭就是熵增长的方向。

同样的计数也度量**信息**。对微观态上的任何概率 $p_i$，熵为

$$S = -k\\sum_i p_i\\ln p_i,$$

当全部 $\\Omega$ 个状态等可能时，它变为 $k\\ln\\Omega$。一个**比特**，即两个等可能选项之间的选择，相当于 $k\\ln 2$。

${zhExtra}`,
  );

const unmixKP = quantityKP(
  "chance-of-a-gas-gathering-in-half-a-box",
  t("The chance of a gas gathering in half a box", "气体聚到半个箱子中的概率"),
  arrowIntro(
    `Each molecule is equally likely to be in either half of a box, independently, so the chance that all $N$ are in the left half at once is $2^{-N}$. Such numbers are best written by their logarithm:

$$\\log_{10}P = -N\\log_{10}2 \\approx -0.301N.$$

For a mole of gas the chance is $10^{-1.8 \\times 10^{23}}$: not forbidden, but never to be seen.

> **Watch out.** Multiply $N$ by $\\log_{10}2 \\approx 0.301$; the answer is the exponent of ten, and it is negative.`,
    `每个分子独立地等可能处于箱子的任一半，所以全部 $N$ 个同时处于左半的概率为 $2^{-N}$。这样的数最好用对数表示：

$$\\log_{10}P = -N\\log_{10}2 \\approx -0.301N.$$

对一摩尔气体，这个概率是 $10^{-1.8 \\times 10^{23}}$：并非被禁止，但永远不会被看到。

> **注意。** 要用 $N$ 乘以 $\\log_{10}2 \\approx 0.301$；答案是 10 的指数，而且为负。`,
  ),
  crowds,
  (N) => {
    const L = -N * Math.log10(2);
    return {
      prompt: t(
        `A box holds $${sh(N)}$ gas molecules moving at random. What is $\\log_{10}$ of the probability that, at a given instant, all of them are in the left half?`,
        `箱子里有 $${sh(N)}$ 个随机运动的气体分子。在某一时刻它们全部处于左半边的概率，其 $\\log_{10}$ 是多少？`,
      ),
      answer: L,
      unit: "",
      mistakes: [
        miss(-N * Math.LN2, "That is the natural logarithm; use log₁₀ 2 ≈ 0.301.", "那是自然对数；要用 log₁₀ 2 ≈ 0.301。"),
        miss(-N, "The chance per molecule is 1/2, not 1/10.", "每个分子的概率是 1/2，不是 1/10。"),
        miss(
          Math.log10(0.5 / N),
          "The chances multiply, one factor 1/2 per molecule: 2^(−N).",
          "概率要相乘，每个分子一个因子 1/2：2^(−N)。",
        ),
      ],
      reason: t(
        `$P = 2^{-${sh(N)}}$, so

$$\\log_{10}P = -${sh(N)} \\times 0.30103 \\approx ${sh(L)}.$$`,
        `$P = 2^{-${sh(N)}}$，所以

$$\\log_{10}P = -${sh(N)} \\times 0.30103 \\approx ${sh(L)}.$$`,
      ),
      check: t(
        N < 30
          ? `For so few molecules it happens now and then: about once in $10^{${sh(-L)}}$ looks. ✓`
          : `So negative that it would never be seen in the age of the universe. ✓`,
        N < 30 ? `分子这么少，它时有发生：大约每 $10^{${sh(-L)}}$ 次观察出现一次。✓` : `负得如此之多，在宇宙的年龄内也永远看不到。✓`,
      ),
    };
  },
);

/** erasures are a memory's names, its number of bits and its temperature in K. */
const erasures: readonly (readonly [string, string, number, number])[] = [
  ["a single bit", "一个比特", 1, 300],
  ["one byte", "一个字节", 8, 300],
  ["a gigabyte (8 × 10⁹ bits)", "一吉字节（8 × 10⁹ 比特）", 8e9, 300],
  ["a terabyte (8 × 10¹² bits)", "一太字节（8 × 10¹² 比特）", 8e12, 300],
  ["a gigabyte in a cryogenic memory", "低温存储器中的一吉字节", 8e9, 4],
  ["a single bit in liquid nitrogen", "液氮中的一个比特", 1, 77],
  ["a kilobit", "一千比特", 1000, 300],
  ["a petabyte (8 × 10¹⁵ bits)", "一拍字节（8 × 10¹⁵ 比特）", 8e15, 300],
  ["a megabit in a hot chip", "高温芯片中的一兆比特", 1e6, 370],
  ["a qubit register of 100 bits", "100 比特的量子比特寄存器", 100, 0.02],
  ["a gigabit", "一吉比特", 1e9, 300],
  ["a bit in a superconducting circuit", "超导电路中的一个比特", 1, 1],
];

const landauerKP = quantityKP(
  "landauer-limit-for-erasing-bits",
  t("The Landauer limit for erasing bits", "擦除比特的兰道尔极限"),
  arrowIntro(
    `Erasing a bit, resetting it to $0$ whatever it held, removes $k\\ln 2$ of entropy from the memory. The second law says that entropy must go somewhere, so at temperature $T$ at least

$$Q = NkT\\ln 2$$

of heat must be given off to erase $N$ bits. This **Landauer limit** settles Maxwell's demon: sorting molecules requires recording them, and wiping the record costs the entropy back. With $k = 1.381 \\times 10^{-23}\\ \\mathrm{J/K}$.

> **Watch out.** Each bit costs $kT\\ln 2$, not $kT$; a byte is $8$ bits.`,
    `擦除一个比特，即不管它原来是什么都重置为 $0$，会使存储器的熵减少 $k\\ln 2$。第二定律要求这部分熵必须转移到别处，所以在温度 $T$ 下擦除 $N$ 个比特至少要放出

$$Q = NkT\\ln 2$$

的热量。这个**兰道尔极限**解决了麦克斯韦妖：分拣分子需要记录它们，而抹去记录会把熵还回来。取 $k = 1.381 \\times 10^{-23}\\ \\mathrm{J/K}$。

> **注意。** 每个比特花费 $kT\\ln 2$，不是 $kT$；一个字节是 $8$ 个比特。`,
  ),
  erasures,
  ([en, zh, N, T]) => {
    const Q = N * K * T * Math.LN2;
    return {
      prompt: t(
        `What is the least heat that must be given off to erase ${en}, ${N === 1 ? "one bit," : `$${sh(N)}$ bits,`} at $${T}\\ \\mathrm{K}$?`,
        `在 $${T}\\ \\mathrm{K}$ 下擦除${zh}${N === 1 ? "" : `（$${sh(N)}$ 比特）`}，至少要放出多少热量？`,
      ),
      answer: Q,
      unit: "J",
      mistakes: [
        miss(N * K * T, "Each bit is k ln 2 of entropy, so it costs kT ln 2.", "每个比特的熵是 k ln 2，所以花费 kT ln 2。"),
        miss(N * K * T * Math.LN2 * 8, "The count is already in bits.", "这个数已经是比特数。"),
        miss(N * K * Math.LN2, "Multiply the entropy by the temperature to get heat.", "要用熵乘以温度才得到热量。"),
      ],
      reason: t(
        `$$Q = ${sh(N)} \\times 1.381 \\times 10^{-23} \\times ${T} \\times \\ln 2 \\approx ${qv(Q, "J")}.$$`,
        `$$Q = ${sh(N)} \\times 1.381 \\times 10^{-23} \\times ${T} \\times \\ln 2 \\approx ${qv(Q, "J")}.$$`,
      ),
      check: t(
        `Tiny: real chips dissipate many thousands of times this per bit, so the limit is still far away. ✓`,
        `非常小：真实的芯片每比特耗散的是它的成千上万倍，所以离这个极限还很远。✓`,
      ),
    };
  },
);

/** distributions are probability lists as written and as numbers. */
const distributions: readonly (readonly [string, readonly number[]])[] = [
  ["\\frac{1}{2}, \\frac{1}{2}", [0.5, 0.5]],
  ["\\frac{1}{4}, \\frac{1}{4}, \\frac{1}{4}, \\frac{1}{4}", [0.25, 0.25, 0.25, 0.25]],
  ["0.9, 0.1", [0.9, 0.1]],
  ["0.5, 0.25, 0.25", [0.5, 0.25, 0.25]],
  ["0.7, 0.2, 0.1", [0.7, 0.2, 0.1]],
  ["0.99, 0.01", [0.99, 0.01]],
  ["\\frac{1}{6}, \\frac{1}{6}, \\frac{1}{6}, \\frac{1}{6}, \\frac{1}{6}, \\frac{1}{6}", [1 / 6, 1 / 6, 1 / 6, 1 / 6, 1 / 6, 1 / 6]],
  ["0.4, 0.3, 0.2, 0.1", [0.4, 0.3, 0.2, 0.1]],
  ["0.6, 0.4", [0.6, 0.4]],
  ["0.5, 0.125, 0.125, 0.125, 0.125", [0.5, 0.125, 0.125, 0.125, 0.125]],
  ["0.8, 0.1, 0.05, 0.05", [0.8, 0.1, 0.05, 0.05]],
  ["0.3, 0.3, 0.4", [0.3, 0.3, 0.4]],
];

const gibbsKP = quantityKP(
  "entropy-of-a-probability-distribution",
  t("The entropy of a probability distribution", "概率分布的熵"),
  arrowIntro(
    `Dividing by $k\\ln 2$ gives the entropy in **bits**, Shannon's measure of how much one learns, on average, by finding out which state the system is in:

$$\\frac{S}{k\\ln 2} = -\\sum_i p_i\\log_2 p_i.$$

It is largest when all outcomes are equally likely, and zero when one is certain.

> **Watch out.** Each term $-p_i\\log_2 p_i$ is positive; sum over every outcome.`,
    `除以 $k\\ln 2$，就得到以**比特**为单位的熵，即香农对"查明系统处于哪个状态时平均获得多少信息"的度量：

$$\\frac{S}{k\\ln 2} = -\\sum_i p_i\\log_2 p_i.$$

所有结果等可能时它最大，某个结果确定时它为零。

> **注意。** 每一项 $-p_i\\log_2 p_i$ 都为正；要对所有结果求和。`,
  ),
  distributions,
  ([tex, ps]) => {
    const bits = -ps.reduce((s, p) => s + p * Math.log2(p), 0);
    return {
      prompt: t(
        `A system is found in its states with probabilities $${tex}$. What is its entropy in bits?`,
        `一个系统处于各状态的概率为 $${tex}$。它的熵是多少比特？`,
      ),
      answer: bits,
      unit: "",
      mistakes: [
        miss(bits * Math.LN2, "That is in units of k; divide by ln 2 for bits.", "那是以 k 为单位的；除以 ln 2 才是比特。"),
        miss(
          Math.log2(ps.length),
          "log₂ of the number of states holds only when they are equally likely.",
          "状态数的 log₂ 只在它们等可能时成立。",
        ),
        miss(-Math.log2(ps[0] ?? 1), "Average −log₂ p over all the outcomes, weighted by p.", "要对所有结果按 p 加权平均 −log₂ p。"),
      ],
      reason: t(
        `$$-\\sum p_i\\log_2 p_i = ${ps.map((p) => `-${sh(p, 4)}\\log_2 ${sh(p, 4)}`).join(" ")} \\approx ${sh(bits)}\\ \\text{bits}.$$`,
        `$$-\\sum p_i\\log_2 p_i = ${ps.map((p) => `-${sh(p, 4)}\\log_2 ${sh(p, 4)}`).join(" ")} \\approx ${sh(bits)}\\ \\text{比特}.$$`,
      ),
      check: t(
        `At most $\\log_2 ${ps.length} \\approx ${sh(Math.log2(ps.length))}$ bits, reached only when all ${ps.length} states are equally likely. ✓`,
        `最多为 $\\log_2 ${ps.length} \\approx ${sh(Math.log2(ps.length))}$ 比特，只在全部 ${ps.length} 个状态等可能时达到。✓`,
      ),
    };
  },
);

/** entropyInformationAndTheArrowOfTime teaches entropy as missing information: why gases never unmix, the Landauer cost of erasing bits, and the entropy of a probability distribution. */
export const entropyInformationAndTheArrowOfTime: TopicDef = {
  id: "entropy-information-and-the-arrow-of-time",
  title: t("Entropy, Information and the Arrow of Time", "熵、信息与时间之箭"),
  summary: t(
    "Read entropy as missing information: the chance 2^(−N) that a gas gathers in half its box, the least heat NkT ln 2 to erase N bits, and the entropy −Σ p log₂ p of a probability distribution in bits.",
    "把熵理解为缺失的信息：气体聚到半个箱子中的概率 2^(−N)、擦除 N 个比特至少放出的热量 NkT ln 2，以及概率分布以比特计的熵 −Σ p log₂ p。",
  ),
  strand: "thermal",
  prerequisites: ["entropy-as-k-ln-omega"],
  encompasses: [],
  intro: t(
    `A film of milk stirring into coffee looks absurd run backwards, though every collision in it obeys laws that do not care which way time runs. Where does the direction come from?

Boltzmann traced it to counting: there are vastly more ways to be mixed than unmixed. A century later Shannon, Landauer and others showed that the same entropy measures information, and that forgetting has a price in heat.

In this lesson you compute how improbable an unmixing is, the least heat needed to erase a memory, and the entropy of a probability distribution in bits.`,
    `牛奶搅进咖啡的影片倒着放显得荒唐，尽管其中每一次碰撞所遵循的定律都不在乎时间朝哪个方向走。方向从何而来？

玻尔兹曼把它归结为计数：混合的方式比不混合的多得多。一个世纪后，香农、兰道尔等人表明，同样的熵也度量信息，而遗忘要付出热量的代价。

这节课计算反混合有多么不可能、擦除存储至少需要多少热量，以及概率分布以比特计的熵。`,
  ),
  knowledgePoints: [unmixKP, landauerKP, gibbsKP],
};

// Johnson–Nyquist noise

/** resistors are a resistance in Ω, a temperature in K and a bandwidth in Hz. */
const resistors: readonly (readonly [number, number, number])[] = [
  [1e3, 300, 1e4],
  [1e6, 300, 1e4],
  [50, 300, 1e6],
  [10e3, 77, 1e5],
  [100e3, 300, 2e4],
  [1e3, 4, 1e6],
  [1e9, 300, 100],
  [470, 350, 1e5],
  [10e3, 300, 1e7],
  [50, 20, 1e9],
  [2e3, 290, 5e3],
  [1e6, 0.1, 1e3],
];

const noiseIntro = (enExtra: string, zhExtra: string): Text =>
  t(
    `The electrons in any resistor jostle thermally, so even with nothing connected a small random voltage appears across it. Johnson measured it in 1926 and Nyquist explained it from equipartition: each mode of the circuit holds $kT$ of energy. Over a bandwidth $\\Delta f$ the open-circuit noise voltage of a resistance $R$ is

$$V_{\\mathrm{rms}} = \\sqrt{4kTR\\,\\Delta f},$$

with $k = 1.381 \\times 10^{-23}\\ \\mathrm{J/K}$. It sets the floor below which no amplifier can hear a signal.

${enExtra}`,
    `任何电阻中的电子都在做热运动，所以即使什么都不接，它两端也会出现小的随机电压。约翰逊在 1926 年测出了它，奈奎斯特用能均分定理作出解释：电路的每个模式都具有 $kT$ 的能量。在带宽 $\\Delta f$ 内，电阻 $R$ 的开路噪声电压为

$$V_{\\mathrm{rms}} = \\sqrt{4kTR\\,\\Delta f},$$

其中 $k = 1.381 \\times 10^{-23}\\ \\mathrm{J/K}$。它决定了一个下限，任何放大器都听不到比它更弱的信号。

${zhExtra}`,
  );

const voltageKP = quantityKP(
  "noise-voltage-of-a-resistor",
  t("The noise voltage of a resistor", "电阻的噪声电压"),
  noiseIntro(
    `> **Watch out.** Take the square root of $4kTR\\Delta f$; the voltage grows only as the square root of the bandwidth and the resistance.`,
    `> **注意。** 要对 $4kTR\\Delta f$ 开平方；电压只随带宽和电阻的平方根增长。`,
  ),
  resistors,
  ([R, T, df]) => {
    const V = Math.sqrt(4 * K * T * R * df) * 1e6;
    return {
      prompt: t(
        `What is the rms thermal noise voltage across an open $${sh(R)}\\ \\Omega$ resistor at $${T}\\ \\mathrm{K}$, measured over a bandwidth of $${sh(df)}\\ \\mathrm{Hz}$?`,
        `$${sh(R)}\\ \\Omega$ 的开路电阻在 $${T}\\ \\mathrm{K}$ 时，在 $${sh(df)}\\ \\mathrm{Hz}$ 的带宽内测得的热噪声电压有效值是多少？`,
      ),
      answer: V,
      unit: "µV",
      mistakes: [
        miss(V / 2, "The open-circuit voltage has 4kTRΔf under the root.", "开路电压的根号下是 4kTRΔf。"),
        miss(4 * K * T * R * df * 1e6, "Take the square root: that is V², in V².", "要开平方：那是 V²。"),
        miss(Math.sqrt(4 * K * (T - 273) * R * df) * 1e6, "Use the temperature in kelvin.", "温度要用开尔文。"),
      ],
      reason: t(
        `$$V_{\\mathrm{rms}} = \\sqrt{4 \\times 1.381 \\times 10^{-23} \\times ${T} \\times ${sh(R)} \\times ${sh(df)}} \\approx ${sh(V * 1e-6)}\\ \\mathrm{V} = ${qv(V, "µV")}.$$`,
        `$$V_{\\mathrm{rms}} = \\sqrt{4 \\times 1.381 \\times 10^{-23} \\times ${T} \\times ${sh(R)} \\times ${sh(df)}} \\approx ${sh(V * 1e-6)}\\ \\mathrm{V} = ${qv(V, "µV")}.$$`,
      ),
      check: t(
        `A useful landmark: $1\\ \\mathrm{k\\Omega}$ at room temperature gives about $4\\ \\mathrm{nV}$ for each $\\sqrt{\\mathrm{Hz}}$ of bandwidth. ✓`,
        `一个有用的参照：室温下 $1\\ \\mathrm{k\\Omega}$ 每 $\\sqrt{\\mathrm{Hz}}$ 带宽约 $4\\ \\mathrm{nV}$。✓`,
      ),
    };
  },
);

/** receivers are a receiver's names, the temperature of what its antenna sees in K, and its bandwidth in Hz. */
const receivers: readonly (readonly [string, string, number, number])[] = [
  ["a radio telescope looking at cold sky", "对准冷天空的射电望远镜", 10, 1e8],
  ["a Wi-Fi receiver", "Wi-Fi 接收机", 290, 2e7],
  ["an FM radio", "调频收音机", 290, 2e5],
  ["a satellite dish", "卫星天线", 50, 3e7],
  ["a mobile phone", "手机", 290, 5e6],
  ["a deep-space antenna", "深空天线", 20, 1e6],
  ["a GPS receiver", "GPS 接收机", 290, 2e6],
  ["a radar receiver", "雷达接收机", 290, 1e7],
  ["a microwave background experiment", "微波背景实验", 2.725, 1e9],
  ["a television tuner", "电视调谐器", 290, 6e6],
  ["a cooled amplifier", "制冷放大器", 4, 1e9],
  ["a telescope pointed at the Sun", "对准太阳的望远镜", 10000, 1e8],
];

const noisePowerKP = quantityKP(
  "noise-power-into-a-matched-load",
  t("The noise power into a matched load", "输入匹配负载的噪声功率"),
  noiseIntro(
    `Connected to an equal resistance, a **matched load**, the noisy resistor delivers the power

$$P = \\frac{V_{\\mathrm{rms}}^{2}}{4R} = kT\\,\\Delta f,$$

independent of $R$. Engineers describe any noise by this **noise temperature**: a radio telescope measures the temperature of the sky from the power it receives.

> **Watch out.** Into a matched load the power is $kT\\Delta f$, a quarter of $V_{\\mathrm{rms}}^{2}/R$.`,
    `接到相等的电阻上，即**匹配负载**，有噪声的电阻输出的功率为

$$P = \\frac{V_{\\mathrm{rms}}^{2}}{4R} = kT\\,\\Delta f,$$

与 $R$ 无关。工程师用这个**噪声温度**描述任何噪声：射电望远镜由接收到的功率测出天空的温度。

> **注意。** 输入匹配负载的功率是 $kT\\Delta f$，即 $V_{\\mathrm{rms}}^{2}/R$ 的四分之一。`,
  ),
  receivers,
  ([en, zh, T, df]) => {
    const P = K * T * df;
    return {
      prompt: t(
        `The input of ${en} is a matched resistance at a noise temperature of $${T}\\ \\mathrm{K}$, with bandwidth $${sh(df)}\\ \\mathrm{Hz}$. What noise power does it receive?`,
        `${zh}的输入相当于噪声温度为 $${T}\\ \\mathrm{K}$ 的匹配电阻，带宽为 $${sh(df)}\\ \\mathrm{Hz}$。它接收的噪声功率是多少？`,
      ),
      answer: P,
      unit: "W",
      mistakes: [
        miss(4 * P, "That is V²/R; into a matched load the power is a quarter of it.", "那是 V²/R；输入匹配负载的功率是它的四分之一。"),
        miss(K * df, "Multiply by the temperature.", "要乘以温度。"),
        miss(K * T, "Multiply by the bandwidth.", "要乘以带宽。"),
      ],
      reason: t(
        `$$P = kT\\Delta f = 1.381 \\times 10^{-23} \\times ${T} \\times ${sh(df)} \\approx ${qv(P, "W")}.$$`,
        `$$P = kT\\Delta f = 1.381 \\times 10^{-23} \\times ${T} \\times ${sh(df)} \\approx ${qv(P, "W")}.$$`,
      ),
      check: t(
        `Femtowatts to picowatts: a signal must be at least this strong to be heard. ✓`,
        `飞瓦到皮瓦量级：信号至少要这么强才能被听到。✓`,
      ),
    };
  },
);

/** thermometers are a resistance in Ω, a bandwidth in Hz and a measured rms voltage in µV, made from a true temperature. */
const thermometers: readonly (readonly [number, number, number])[] = [
  [1e3, 1e5, 300],
  [10e3, 1e5, 77],
  [1e6, 1e4, 4.2],
  [100, 1e6, 1000],
  [1e3, 1e6, 20],
  [50e3, 2e4, 350],
  [10e3, 1e4, 1.5],
  [5e3, 1e5, 600],
  [1e5, 1e3, 0.3],
  [200, 1e7, 1500],
  [20e3, 5e4, 195],
  [1e3, 2e5, 273],
];

const thermoKP = quantityKP(
  "temperature-from-johnson-noise",
  t("The temperature from Johnson noise", "由约翰逊噪声求温度"),
  noiseIntro(
    `Since the noise depends only on $T$, $R$ and $\\Delta f$, measuring it gives the temperature with no calibration against anything else:

$$T = \\frac{V_{\\mathrm{rms}}^{2}}{4kR\\,\\Delta f}.$$

Such **noise thermometers** work from millikelvins to the inside of reactors.

> **Watch out.** Square the measured voltage, and convert microvolts to volts first.`,
    `由于噪声只依赖于 $T$、$R$ 和 $\\Delta f$，测出它就能得到温度，不需要用别的东西校准：

$$T = \\frac{V_{\\mathrm{rms}}^{2}}{4kR\\,\\Delta f}.$$

这种**噪声温度计**能在从毫开到反应堆内部的范围工作。

> **注意。** 要把测得的电压平方，先把微伏换算成伏。`,
  ),
  thermometers,
  ([R, df, T0]) => {
    const V = Number((Math.sqrt(4 * K * T0 * R * df) * 1e6).toPrecision(3));
    const T = (V * 1e-6) ** 2 / (4 * K * R * df);
    return {
      prompt: t(
        `A $${sh(R)}\\ \\Omega$ resistor shows an rms noise voltage of $${sh(V)}\\ \\mathrm{\\mu V}$ over a bandwidth of $${sh(df)}\\ \\mathrm{Hz}$. What is its temperature?`,
        `$${sh(R)}\\ \\Omega$ 的电阻在 $${sh(df)}\\ \\mathrm{Hz}$ 的带宽内显示的噪声电压有效值为 $${sh(V)}\\ \\mathrm{\\mu V}$。它的温度是多少？`,
      ),
      answer: T,
      unit: "K",
      mistakes: [
        miss(T * 4, "Divide by 4kRΔf, with the 4.", "要除以 4kRΔf，包括 4。"),
        miss((V * 1e-6) / (4 * K * R * df), "Square the voltage.", "电压要平方。"),
        miss(T - 273.15, "The formula gives kelvin.", "公式给出的是开尔文。"),
      ],
      reason: t(
        `$$T = \\frac{(${sh(V * 1e-6)})^{2}}{4 \\times 1.381 \\times 10^{-23} \\times ${sh(R)} \\times ${sh(df)}} \\approx ${qv(T, "K")}.$$`,
        `$$T = \\frac{(${sh(V * 1e-6)})^{2}}{4 \\times 1.381 \\times 10^{-23} \\times ${sh(R)} \\times ${sh(df)}} \\approx ${qv(T, "K")}.$$`,
      ),
      check: t(
        `Putting $${sh(T)}\\ \\mathrm{K}$ back into $\\sqrt{4kTR\\Delta f}$ gives the measured $${sh(V)}\\ \\mathrm{\\mu V}$. ✓`,
        `把 $${sh(T)}\\ \\mathrm{K}$ 代回 $\\sqrt{4kTR\\Delta f}$，得到测得的 $${sh(V)}\\ \\mathrm{\\mu V}$。✓`,
      ),
    };
  },
);

/** johnsonNyquistNoise teaches thermal noise in resistors: the noise voltage, the noise power kTΔf, and noise thermometry. */
export const johnsonNyquistNoise: TopicDef = {
  id: "johnson-nyquist-noise",
  title: t("Johnson–Nyquist Noise", "约翰逊–奈奎斯特噪声"),
  summary: t(
    "Hear the thermal motion of electrons: the noise voltage √(4kTRΔf) across a resistor, the power kTΔf it delivers into a matched load, and the temperature read back from measured noise.",
    "听到电子的热运动：电阻两端的噪声电压 √(4kTRΔf)、它输入匹配负载的功率 kTΔf，以及由测得的噪声反推温度。",
  ),
  strand: "thermal",
  prerequisites: ["thermal-fluctuations"],
  encompasses: [],
  intro: t(
    `Turn an amplifier's gain all the way up with nothing at its input and you hear a hiss. Part of it comes from the resistors themselves, from electrons that never stop moving because they are warm.

This noise is equipartition made audible. It limits radio receivers and telescopes, and because it depends on nothing but temperature, it also makes one of the most fundamental thermometers.

In this lesson you compute the noise voltage of a resistor, the noise power a receiver picks up, and a temperature from measured noise.`,
    `把放大器的增益开到最大、输入端什么都不接，你会听到嘶嘶声。其中一部分来自电阻本身，来自因为温暖而永不停息的电子。

这种噪声是能均分定理的可听形式。它限制着无线电接收机和望远镜；又因为它只依赖于温度，它也构成了最基本的温度计之一。

这节课计算电阻的噪声电压、接收机接收到的噪声功率，以及由测得的噪声求温度。`,
  ),
  knowledgePoints: [voltageKP, noisePowerKP, thermoKP],
};
