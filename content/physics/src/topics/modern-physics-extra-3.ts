import type { KnowledgePointDef, Problem, Text, TopicDef } from "@ga/content";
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

/** HC is Planck's constant times the speed of light in eV·nm. */
const HC = 1240;
/** BOX_E is h²/8m_e in eV·nm², the ground-state energy of an electron in a box one nanometre wide. */
const BOX_E = 0.376;
/** MU_B is the Bohr magneton in eV/T, and MU_B_J the same in J/T. */
const MU_B = 5.788e-5;
const MU_B_J = 9.274e-24;
/** K_EV is Boltzmann's constant in eV/K, and K_B the same in J/K. */
const K_EV = 8.617e-5;
const K_B = 1.381e-23;
/** H_J is Planck's constant in J·s. */
const H_J = 6.626e-34;
/** M_E is the electron mass in kg, E_C the elementary charge in C, and C_LIGHT the speed of light in m/s. */
const M_E = 9.109e-31;
const E_C = 1.602e-19;
const C_LIGHT = 2.998e8;
/** AMU is the atomic mass unit in kg, and N_A Avogadro's number per mole. */
const AMU = 1.6605e-27;
const N_A = 6.022e23;
/** KE2 is e²/4πε₀ in eV·nm. */
const KE2 = 1.44;
/** G_N is the gravitational constant in N·m²/kg². */
const G_N = 6.674e-11;

/** hcTex, boxTex, muBTex, kEvTex and ke2Tex state constants learners are given. */
const hcTex = "$hc = 1240\\ \\mathrm{eV \\cdot nm}$";
const boxTex = "$\\frac{h^2}{8m_e} = 0.376\\ \\mathrm{eV \\cdot nm^2}$";
const muBTex = "$\\mu_B = 5.788 \\times 10^{-5}\\ \\mathrm{eV/T}$";
const kEvTex = "$k = 8.617 \\times 10^{-5}\\ \\mathrm{eV/K}$";
const ke2Tex = "$\\frac{e^2}{4\\pi\\varepsilon_0} = 1.44\\ \\mathrm{eV \\cdot nm}$";

/** Miss is a likely wrong value with what went wrong. */
interface Miss {
  readonly x: number;
  readonly why: Text;
}
/** miss makes a likely wrong value with its reason in both locales. */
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
const apart = (a: number, b: number): boolean => Math.abs(a - b) > 1e-3 * Math.max(Math.abs(a), Math.abs(b), 1e-30);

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
    return quantityProblem({
      prompt: w.prompt,
      answer: num(w.answer),
      unit: w.unit,
      ...(kept.length > 0 && { mistakes: kept.map((m) => ({ value: num(m.x), why: m.why })) }),
      solution: withCheck(w.reason, w.check),
    });
  },
});

/** both joins an explanation's shared opening with the parts that differ, in both locales. */
const both = (intro: Text, en: string, zh: string): Text => t(`${intro.en}\n\n${en}`, `${intro["zh-CN"]}\n\n${zh}`);

// Uncertainties in an infinite well

const wellIntro = t(
  `In an infinite well of width $L$ the state $n$ has $\\psi_n = \\sqrt{\\frac{2}{L}}\\sin\\frac{n\\pi x}{L}$ and energy $E_n = n^2E_1$. Averages over $|\\psi_n|^2$ give

$$\\langle x \\rangle = \\frac{L}{2}, \\qquad \\langle x^2 \\rangle = L^2\\left(\\frac{1}{3} - \\frac{1}{2n^2\\pi^2}\\right), \\qquad \\langle p \\rangle = 0, \\qquad \\langle p^2 \\rangle = \\left(\\frac{n\\pi\\hbar}{L}\\right)^2$$

and the spreads are $\\Delta x = \\sqrt{\\langle x^2 \\rangle - \\langle x \\rangle^2}$ and $\\Delta p = \\sqrt{\\langle p^2 \\rangle - \\langle p \\rangle^2}$.`,
  `宽为 $L$ 的无限深势阱中，状态 $n$ 的波函数为 $\\psi_n = \\sqrt{\\frac{2}{L}}\\sin\\frac{n\\pi x}{L}$，能量 $E_n = n^2E_1$。对 $|\\psi_n|^2$ 求平均得

$$\\langle x \\rangle = \\frac{L}{2}, \\qquad \\langle x^2 \\rangle = L^2\\left(\\frac{1}{3} - \\frac{1}{2n^2\\pi^2}\\right), \\qquad \\langle p \\rangle = 0, \\qquad \\langle p^2 \\rangle = \\left(\\frac{n\\pi\\hbar}{L}\\right)^2$$

不确定度为 $\\Delta x = \\sqrt{\\langle x^2 \\rangle - \\langle x \\rangle^2}$ 和 $\\Delta p = \\sqrt{\\langle p^2 \\rangle - \\langle p \\rangle^2}$。`,
);

/** spreadX is Δx/L in state n of an infinite well. */
const spreadX = (n: number): number => Math.sqrt(1 / 12 - 1 / (2 * n * n * Math.PI * Math.PI));

/** boxSpreadCases are the width of the well in nm and the quantum number. */
const boxSpreadCases: readonly (readonly [number, number])[] = [
  [0.5, 1],
  [1, 2],
  [0.2, 1],
  [2, 3],
  [0.8, 1],
  [1.5, 2],
  [0.3, 4],
  [1.2, 1],
  [0.6, 3],
  [2.5, 2],
  [0.4, 5],
  [1, 1],
];

const boxSpreadKP = quantityKP(
  "spread-of-position-in-a-box",
  t("The spread of position in a box", "势阱中位置的不确定度"),
  both(
    wellIntro,
    `Subtracting the square of the mean,

$$\\Delta x = L\\sqrt{\\frac{1}{12} - \\frac{1}{2n^2\\pi^2}}$$

As $n$ grows, $\\Delta x$ rises towards $\\frac{L}{\\sqrt{12}} = 0.289L$, the spread of a classical particle equally likely to be anywhere in the box.

> **Watch out.** $\\sqrt{\\langle x^2 \\rangle}$ is not the spread: subtract $\\langle x \\rangle^2 = \\frac{L^2}{4}$ first.`,
    `减去平均值的平方：

$$\\Delta x = L\\sqrt{\\frac{1}{12} - \\frac{1}{2n^2\\pi^2}}$$

$n$ 增大时，$\\Delta x$ 趋向 $\\frac{L}{\\sqrt{12}} = 0.289L$，即在阱中各处出现机会均等的经典粒子的位置不确定度。

> **注意。** $\\sqrt{\\langle x^2 \\rangle}$ 不是不确定度：要先减去 $\\langle x \\rangle^2 = \\frac{L^2}{4}$。`,
  ),
  boxSpreadCases,
  ([l, n]) => {
    const dx = l * spreadX(n);
    const rms = l * Math.sqrt(1 / 3 - 1 / (2 * n * n * Math.PI * Math.PI));
    return {
      prompt: t(
        `An electron is in the state $n = ${n}$ of an infinite well $${l}\\ \\mathrm{nm}$ wide. What is the uncertainty $\\Delta x$ in its position?`,
        `一个电子处于宽 $${l}\\ \\mathrm{nm}$ 的无限深势阱的 $n = ${n}$ 态。它的位置不确定度 $\\Delta x$ 是多少？`,
      ),
      answer: dx,
      unit: "nm",
      mistakes: [
        miss(rms, "That is the root of ⟨x²⟩; subtract ⟨x⟩² = L²/4 first.", "这是 ⟨x²⟩ 的平方根；要先减去 ⟨x⟩² = L²/4。"),
        miss(l / 2, "L/2 is the mean position ⟨x⟩, not the spread about it.", "L/2 是平均位置 ⟨x⟩，不是围绕它的不确定度。"),
        miss(
          l * Math.sqrt(1 / 12 + 1 / (2 * n * n * Math.PI * Math.PI)),
          "The quantum term is subtracted from L²/12, not added.",
          "量子修正项要从 L²/12 中减去，不是加上。",
        ),
      ],
      reason: t(
        `$$\\Delta x = ${l} \\times \\sqrt{\\frac{1}{12} - \\frac{1}{2 \\times ${n}^2\\pi^2}} = ${qv(dx, "nm")}$$`,
        `$$\\Delta x = ${l} \\times \\sqrt{\\frac{1}{12} - \\frac{1}{2 \\times ${n}^2\\pi^2}} = ${qv(dx, "nm")}$$`,
      ),
      check: t(
        `The spread is a little under the classical $\\frac{L}{\\sqrt{12}} = ${qv(l / Math.sqrt(12), "nm")}$, as it should be. ✓`,
        `这个不确定度略小于经典值 $\\frac{L}{\\sqrt{12}} = ${qv(l / Math.sqrt(12), "nm")}$，正应如此。✓`,
      ),
    };
  },
);

/** productCases are quantum numbers of a state in a box. */
const productCases: readonly number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

const productKP = quantityKP(
  "uncertainty-product-in-a-box",
  t("The uncertainty product in a box", "势阱中的不确定度乘积"),
  both(
    wellIntro,
    `The momentum spread is $\\Delta p = \\frac{n\\pi\\hbar}{L}$, so the width cancels from the product:

$$\\frac{\\Delta x\\,\\Delta p}{\\hbar} = n\\pi\\sqrt{\\frac{1}{12} - \\frac{1}{2n^2\\pi^2}} = \\sqrt{\\frac{n^2\\pi^2}{12} - \\frac{1}{2}}$$

For $n = 1$ it is $0.568$, just above Heisenberg's floor of $\\frac{1}{2}$; it grows with $n$.

> **Watch out.** $\\langle p \\rangle = 0$ because the particle moves both ways, but $\\Delta p$ is not zero.`,
    `动量不确定度为 $\\Delta p = \\frac{n\\pi\\hbar}{L}$，所以乘积中宽度约去：

$$\\frac{\\Delta x\\,\\Delta p}{\\hbar} = n\\pi\\sqrt{\\frac{1}{12} - \\frac{1}{2n^2\\pi^2}} = \\sqrt{\\frac{n^2\\pi^2}{12} - \\frac{1}{2}}$$

$n = 1$ 时为 $0.568$，略高于海森伯下限 $\\frac{1}{2}$；它随 $n$ 增大。

> **注意。** 粒子向两个方向运动，所以 $\\langle p \\rangle = 0$，但 $\\Delta p$ 不为零。`,
  ),
  productCases,
  (n) => {
    const value = Math.sqrt((n * n * Math.PI * Math.PI) / 12 - 0.5);
    return {
      prompt: t(
        `A particle is in the state $n = ${n}$ of an infinite well. What is the product $\\Delta x\\,\\Delta p$ in units of $\\hbar$?`,
        `一个粒子处于无限深势阱的 $n = ${n}$ 态。乘积 $\\Delta x\\,\\Delta p$ 是 $\\hbar$ 的多少倍？`,
      ),
      answer: value,
      unit: "",
      mistakes: [
        miss(
          0.5,
          "One half is only the lower bound Heisenberg allows, not the value in this state.",
          "二分之一只是海森伯关系允许的下限，不是这个状态的值。",
        ),
        miss(
          n * Math.PI * Math.sqrt(1 / 3 - 1 / (2 * n * n * Math.PI * Math.PI)),
          "Subtract ⟨x⟩² = L²/4 before taking the root for Δx.",
          "求 Δx 开方前要减去 ⟨x⟩² = L²/4。",
        ),
        miss((n * Math.PI) / 2, "Δx is not L/2; that is the mean position.", "Δx 不是 L/2；那是平均位置。"),
      ],
      reason: t(
        `$$\\frac{\\Delta x\\,\\Delta p}{\\hbar} = \\sqrt{\\frac{${n}^2\\pi^2}{12} - \\frac{1}{2}} = ${sh(value)}$$`,
        `$$\\frac{\\Delta x\\,\\Delta p}{\\hbar} = \\sqrt{\\frac{${n}^2\\pi^2}{12} - \\frac{1}{2}} = ${sh(value)}$$`,
      ),
      check: t(
        `The product is at least $\\frac{1}{2}$, as the uncertainty principle requires. ✓`,
        `乘积不小于 $\\frac{1}{2}$，符合不确定关系。✓`,
      ),
    };
  },
);

/** spacingCases are quantum numbers of a level in a box. */
const spacingCases: readonly number[] = [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 30];

const spacingKP = quantityKP(
  "spacing-of-levels-at-large-n",
  t("The spacing of levels at large n", "大 n 时能级的间隔"),
  both(
    wellIntro,
    `The **correspondence principle** says quantum results must merge into classical ones for large quantum numbers. The gap to the next level, compared with the level itself, is

$$\\frac{E_{n+1} - E_n}{E_n} = \\frac{(n+1)^2 - n^2}{n^2} = \\frac{2n + 1}{n^2}$$

which shrinks towards zero: the levels crowd together until the energy looks continuous, as it is for a ball rolling in a box.

> **Watch out.** Divide by $E_n$, the level you start from, not by $E_{n+1}$.`,
    `**对应原理**说：量子数很大时，量子结果必须过渡到经典结果。到下一能级的间隔与该能级本身相比为

$$\\frac{E_{n+1} - E_n}{E_n} = \\frac{(n+1)^2 - n^2}{n^2} = \\frac{2n + 1}{n^2}$$

它趋于零：能级越挤越密，直到能量看起来是连续的，就像盒中滚动的小球那样。

> **注意。** 除以出发能级 $E_n$，不是 $E_{n+1}$。`,
  ),
  spacingCases,
  (n) => {
    const value = ((2 * n + 1) / (n * n)) * 100;
    return {
      prompt: t(
        `For a particle in an infinite well, by what percentage of $E_{${n}}$ does the level $E_{${n + 1}}$ lie above $E_{${n}}$?`,
        `对无限深势阱中的粒子，能级 $E_{${n + 1}}$ 比 $E_{${n}}$ 高出 $E_{${n}}$ 的百分之几？`,
      ),
      answer: value,
      unit: "%",
      mistakes: [
        miss(
          ((2 * n + 1) / ((n + 1) * (n + 1))) * 100,
          "Divide by E_n, the lower level, not E_{n+1}.",
          "要除以较低的能级 E_n，不是 E_{n+1}。",
        ),
        miss(
          ((2 * n - 1) / (n * n)) * 100,
          "That is the gap down to E_{n−1}; the next level up is n + 1.",
          "那是到 E_{n−1} 的间隔；上一能级是 n + 1。",
        ),
        miss(
          (1 / n) * 100,
          "The energies go as n², so the gap is (n + 1)² − n² = 2n + 1, not 1.",
          "能量与 n² 成正比，间隔是 (n + 1)² − n² = 2n + 1，不是 1。",
        ),
      ],
      reason: t(
        `$$\\frac{E_{${n + 1}} - E_{${n}}}{E_{${n}}} = \\frac{2 \\times ${n} + 1}{${n}^2} = ${sh(value / 100)} = ${qv(value, "%")}$$`,
        `$$\\frac{E_{${n + 1}} - E_{${n}}}{E_{${n}}} = \\frac{2 \\times ${n} + 1}{${n}^2} = ${sh(value / 100)} = ${qv(value, "%")}$$`,
      ),
      check: t(
        `Directly: $${n + 1}^2 = ${(n + 1) ** 2}$ and $${n}^2 = ${n * n}$ differ by $${2 * n + 1}$, which is $${qv(value, "%")}$ of $${n * n}$. ✓`,
        `直接算：$${n + 1}^2 = ${(n + 1) ** 2}$ 与 $${n}^2 = ${n * n}$ 相差 $${2 * n + 1}$，是 $${n * n}$ 的 $${qv(value, "%")}$。✓`,
      ),
    };
  },
);

/** uncertaintiesInAnInfiniteWell teaches the spreads of position and momentum in a box and the correspondence principle. */
export const uncertaintiesInAnInfiniteWell: TopicDef = {
  id: "uncertainties-in-an-infinite-well",
  title: t("Uncertainties in an Infinite Well", "无限深势阱中的不确定度"),
  summary: t(
    "Find the spread of position Δx and the product ΔxΔp in a state of an infinite well, and the shrinking relative spacing of its levels that the correspondence principle demands.",
    "求无限深势阱某一状态的位置不确定度 Δx 和乘积 ΔxΔp，以及对应原理所要求的、逐渐缩小的能级相对间隔。",
  ),
  strand: "modern",
  prerequisites: ["particle-in-an-infinite-well"],
  encompasses: [],
  intro: t(
    `A particle in a box is the simplest place to watch the uncertainty principle at work. Squeeze the box and the spread of position falls, but the spread of momentum rises to make up for it.

The box also shows how quantum physics hands over to classical physics: at large quantum numbers the levels crowd together and the particle is found evenly across the box, as a classical ball would be.

In this lesson you find the spread of position, the uncertainty product and the relative spacing of the levels.`,
    `盒中粒子是观察不确定原理最简单的地方。把盒子压窄，位置的不确定度减小，动量的不确定度却随之增大。

盒子还显示了量子物理怎样过渡到经典物理：量子数很大时，能级挤在一起，粒子在盒中各处出现的机会均等，就像经典小球一样。

这节课求位置不确定度、不确定度乘积和能级的相对间隔。`,
  ),
  knowledgePoints: [boxSpreadKP, productKP, spacingKP],
};

// Box models of dyes and quantum dots

const dyeIntro = t(
  `In a long **conjugated dye** the $\\pi$ electrons roam along a chain of length $L$, and a one-dimensional box is a good model. Its levels are $E_n = \\frac{h^2n^2}{8m_eL^2}$, with ${boxTex}, and each level holds two electrons of opposite spin. With $N$ electrons (an even number) the highest filled level is $n = \\frac{N}{2}$, and the lowest-energy absorption lifts one electron to $n = \\frac{N}{2} + 1$:

$$\\Delta E = \\frac{h^2}{8m_eL^2}\\left[\\left(\\tfrac{N}{2} + 1\\right)^2 - \\left(\\tfrac{N}{2}\\right)^2\\right] = \\frac{h^2(N + 1)}{8m_eL^2}, \\qquad \\lambda = \\frac{hc}{\\Delta E}$$`,
  `在长链的**共轭染料**分子中，$\\pi$ 电子沿长为 $L$ 的链运动，一维势阱是很好的模型。它的能级为 $E_n = \\frac{h^2n^2}{8m_eL^2}$，其中 ${boxTex}，每个能级容纳两个自旋相反的电子。有 $N$ 个电子（偶数）时，最高的被占能级是 $n = \\frac{N}{2}$，能量最低的吸收把一个电子提升到 $n = \\frac{N}{2} + 1$：

$$\\Delta E = \\frac{h^2}{8m_eL^2}\\left[\\left(\\tfrac{N}{2} + 1\\right)^2 - \\left(\\tfrac{N}{2}\\right)^2\\right] = \\frac{h^2(N + 1)}{8m_eL^2}, \\qquad \\lambda = \\frac{hc}{\\Delta E}$$`,
);

/** dyeCases are the number of π electrons and the length of the chain in nm. */
const dyeCases: readonly (readonly [number, number])[] = [
  [6, 1.0],
  [8, 1.25],
  [10, 1.4],
  [4, 0.7],
  [6, 1.12],
  [8, 1.1],
  [10, 1.53],
  [12, 1.6],
  [4, 0.85],
  [6, 0.9],
  [12, 1.75],
  [8, 1.39],
];

/** dyeWavelength is the wavelength in nm a box of length l nm with n electrons absorbs. */
const dyeWavelength = (n: number, l: number): number => (HC * l * l) / (BOX_E * (n + 1));

const dyeColourKP = quantityKP(
  "colour-of-a-dye-from-a-box-model",
  t("The colour of a dye from a box model", "用势阱模型求染料的颜色"),
  both(
    dyeIntro,
    `So

$$\\lambda = \\frac{hc}{\\Delta E} = \\frac{8m_ecL^2}{h(N + 1)}$$

Longer chains absorb longer wavelengths, which is why chemists lengthen a dye to shift its colour towards the red.

> **Watch out.** Two electrons share each level, so the top filled level is $\\frac{N}{2}$, not $N$.`,
    `所以

$$\\lambda = \\frac{hc}{\\Delta E} = \\frac{8m_ecL^2}{h(N + 1)}$$

链越长，吸收的波长越长，所以化学家加长染料分子使其颜色移向红色。

> **注意。** 每个能级容纳两个电子，所以最高的被占能级是 $\\frac{N}{2}$，不是 $N$。`,
  ),
  dyeCases,
  ([n, l]) => {
    const de = (BOX_E * (n + 1)) / (l * l);
    const lambda = HC / de;
    return {
      prompt: t(
        `A dye molecule has $${n}$ $\\pi$ electrons free to move along a chain $${l}\\ \\mathrm{nm}$ long. Modelling the chain as a one-dimensional box, at what wavelength does it absorb most strongly? (${boxTex}, ${hcTex}.)`,
        `一个染料分子有 $${n}$ 个 $\\pi$ 电子，可沿长 $${l}\\ \\mathrm{nm}$ 的链运动。把链看作一维势阱，它在什么波长吸收最强？（${boxTex}，${hcTex}。）`,
      ),
      answer: lambda,
      unit: "nm",
      mistakes: [
        miss(
          (HC * l * l) / (BOX_E * n),
          "The jump is from N/2 to N/2 + 1, and (N/2 + 1)² − (N/2)² = N + 1, not N.",
          "跃迁是从 N/2 到 N/2 + 1，(N/2 + 1)² − (N/2)² = N + 1，不是 N。",
        ),
        miss(
          (HC * l * l) / (BOX_E * (2 * n + 1)),
          "Each level holds two electrons, so the top filled level is N/2, not N.",
          "每个能级容纳两个电子，所以最高的被占能级是 N/2，不是 N。",
        ),
        miss(
          (HC * l * l) / BOX_E,
          "That uses the ground-state energy E₁; the photon carries the gap between the levels.",
          "这用的是基态能量 E₁；光子带走的是两能级之差。",
        ),
      ],
      reason: t(
        `$$\\Delta E = \\frac{0.376 \\times ${n + 1}}{${l}^2} = ${qv(de, "eV")}, \\qquad \\lambda = \\frac{1240}{${sh(de)}} = ${qv(lambda, "nm")}$$`,
        `$$\\Delta E = \\frac{0.376 \\times ${n + 1}}{${l}^2} = ${qv(de, "eV")}, \\qquad \\lambda = \\frac{1240}{${sh(de)}} = ${qv(lambda, "nm")}$$`,
      ),
      check: t(
        `The levels $n = ${n / 2}$ and $${n / 2 + 1}$ lie at $${qv((BOX_E * (n / 2) ** 2) / (l * l), "eV")}$ and $${qv((BOX_E * (n / 2 + 1) ** 2) / (l * l), "eV")}$; their difference is $${qv(de, "eV")}$. ✓`,
        `能级 $n = ${n / 2}$ 和 $${n / 2 + 1}$ 分别在 $${qv((BOX_E * (n / 2) ** 2) / (l * l), "eV")}$ 和 $${qv((BOX_E * (n / 2 + 1) ** 2) / (l * l), "eV")}$；二者之差为 $${qv(de, "eV")}$。✓`,
      ),
    };
  },
);

/** dyeLengthCases are the number of π electrons and the wavelength absorbed in nm. */
const dyeLengthCases: readonly (readonly [number, number])[] = [
  [6, 520],
  [8, 600],
  [4, 420],
  [10, 650],
  [6, 445],
  [12, 760],
  [8, 550],
  [4, 380],
  [10, 710],
  [6, 590],
  [12, 690],
  [8, 480],
];

const dyeLengthKP = quantityKP(
  "length-of-a-dye-from-its-colour",
  t("The length of a dye from its colour", "由颜色求染料分子的长度"),
  both(
    dyeIntro,
    `Turned round, the wavelength gives the length of the box:

$$L = \\sqrt{\\frac{h^2(N + 1)\\lambda}{8m_e\\,hc}}$$

> **Watch out.** $\\lambda$ goes as $L^2$, so the length is a **square root**.`,
    `反过来，由波长可以求势阱的长度：

$$L = \\sqrt{\\frac{h^2(N + 1)\\lambda}{8m_e\\,hc}}$$

> **注意。** $\\lambda$ 与 $L^2$ 成正比，所以长度要**开平方**。`,
  ),
  dyeLengthCases,
  ([n, lambda]) => {
    const l = Math.sqrt((BOX_E * (n + 1) * lambda) / HC);
    return {
      prompt: t(
        `A dye with $${n}$ $\\pi$ electrons absorbs most strongly at $${lambda}\\ \\mathrm{nm}$. In the one-dimensional box model, how long is the chain the electrons move along? (${boxTex}, ${hcTex}.)`,
        `一种有 $${n}$ 个 $\\pi$ 电子的染料在 $${lambda}\\ \\mathrm{nm}$ 处吸收最强。在一维势阱模型中，电子运动的链有多长？（${boxTex}，${hcTex}。）`,
      ),
      answer: l,
      unit: "nm",
      mistakes: [
        miss((BOX_E * (n + 1) * lambda) / HC, "That is L² in nm²; take the square root.", "这是以 nm² 为单位的 L²；还要开平方。"),
        miss(
          Math.sqrt((BOX_E * n * lambda) / HC),
          "The gap is (N/2 + 1)² − (N/2)² = N + 1 times E₁, not N.",
          "间隔是 E₁ 的 (N/2 + 1)² − (N/2)² = N + 1 倍，不是 N 倍。",
        ),
        miss(
          Math.sqrt((BOX_E * (2 * n + 1) * lambda) / HC),
          "Two electrons fill each level, so the top filled level is N/2.",
          "每个能级填两个电子，所以最高的被占能级是 N/2。",
        ),
      ],
      reason: t(
        `$$\\Delta E = \\frac{1240}{${lambda}} = ${qv(HC / lambda, "eV")}, \\qquad L = \\sqrt{\\frac{0.376 \\times ${n + 1}}{${sh(HC / lambda)}}} = ${qv(l, "nm")}$$`,
        `$$\\Delta E = \\frac{1240}{${lambda}} = ${qv(HC / lambda, "eV")}, \\qquad L = \\sqrt{\\frac{0.376 \\times ${n + 1}}{${sh(HC / lambda)}}} = ${qv(l, "nm")}$$`,
      ),
      check: t(
        `A box of $${qv(l, "nm")}$ with $${n}$ electrons absorbs at $\\frac{1240 \\times ${sh(l)}^2}{0.376 \\times ${n + 1}} = ${qv(dyeWavelength(n, l), "nm")}$. ✓`,
        `长 $${qv(l, "nm")}$、有 $${n}$ 个电子的势阱吸收波长为 $\\frac{1240 \\times ${sh(l)}^2}{0.376 \\times ${n + 1}} = ${qv(dyeWavelength(n, l), "nm")}$。✓`,
      ),
    };
  },
);

/** dotCases are the material in both locales, its band gap in eV, the effective masses of the electron and hole in units of m_e, and the radius of the dot in nm. */
const dotCases: readonly (readonly [string, string, number, number, number, number])[] = [
  ["cadmium selenide", "硒化镉", 1.74, 0.13, 0.45, 3],
  ["cadmium selenide", "硒化镉", 1.74, 0.13, 0.45, 5],
  ["cadmium sulfide", "硫化镉", 2.42, 0.21, 0.8, 3],
  ["indium phosphide", "磷化铟", 1.34, 0.08, 0.6, 4],
  ["lead sulfide", "硫化铅", 0.41, 0.085, 0.085, 4],
  ["cadmium selenide", "硒化镉", 1.74, 0.13, 0.45, 2.5],
  ["cadmium sulfide", "硫化镉", 2.42, 0.21, 0.8, 4.5],
  ["indium phosphide", "磷化铟", 1.34, 0.08, 0.6, 6],
  ["lead sulfide", "硫化铅", 0.41, 0.085, 0.085, 6],
  ["cadmium selenide", "硒化镉", 1.74, 0.13, 0.45, 4],
  ["indium phosphide", "磷化铟", 1.34, 0.08, 0.6, 3],
  ["lead sulfide", "硫化铅", 0.41, 0.085, 0.085, 3],
];

const dotColourKP = quantityKP(
  "colour-of-a-quantum-dot",
  t("The colour of a quantum dot", "量子点的颜色"),
  t(
    `A **quantum dot** is a semiconductor crystal a few nanometres across. Absorbing a photon makes an electron in the conduction band and a hole in the valence band, and both are confined. The ground state of a particle in a sphere of radius $R$ has energy $\\frac{h^2}{8mR^2}$, the same form as a box of width $R$, so in the simplest model

$$E = E_g + \\frac{h^2}{8R^2}\\left(\\frac{1}{m_e^*} + \\frac{1}{m_h^*}\\right), \\qquad \\lambda = \\frac{hc}{E}$$

where $m_e^*$ and $m_h^*$ are the **effective masses** of the electron and hole in the crystal. Smaller dots have larger gaps and glow bluer, so one material gives every colour.

> **Watch out.** Both the electron and the hole are confined: add both terms. Writing the masses in units of $m_e$, the confinement energy is $\\frac{0.376\\ \\mathrm{eV \\cdot nm^2}}{R^2}\\left(\\frac{m_e}{m_e^*} + \\frac{m_e}{m_h^*}\\right)$.`,
    `**量子点**是直径只有几纳米的半导体晶体。吸收一个光子会在导带产生一个电子、在价带产生一个空穴，二者都受到约束。半径为 $R$ 的球中粒子的基态能量为 $\\frac{h^2}{8mR^2}$，形式与宽为 $R$ 的势阱相同，所以在最简单的模型中

$$E = E_g + \\frac{h^2}{8R^2}\\left(\\frac{1}{m_e^*} + \\frac{1}{m_h^*}\\right), \\qquad \\lambda = \\frac{hc}{E}$$

其中 $m_e^*$ 和 $m_h^*$ 是电子和空穴在晶体中的**有效质量**。量子点越小，能隙越大，发光越偏蓝，所以同一种材料能给出各种颜色。

> **注意。** 电子和空穴都受约束：两项都要加上。把质量写成 $m_e$ 的倍数，约束能为 $\\frac{0.376\\ \\mathrm{eV \\cdot nm^2}}{R^2}\\left(\\frac{m_e}{m_e^*} + \\frac{m_e}{m_h^*}\\right)$。`,
  ),
  dotCases,
  ([en, zh, gap, me, mh, r]) => {
    const conf = (BOX_E / (r * r)) * (1 / me + 1 / mh);
    const e = gap + conf;
    const lambda = HC / e;
    return {
      prompt: t(
        `A quantum dot of ${en} has radius $${r}\\ \\mathrm{nm}$. The band gap of the bulk crystal is $${gap}\\ \\mathrm{eV}$, and the effective masses of the electron and hole are $${me}m_e$ and $${mh}m_e$. In the simple confinement model, at what wavelength does the dot absorb at the edge of its spectrum? (${boxTex}, ${hcTex}.)`,
        `一个${zh}量子点的半径为 $${r}\\ \\mathrm{nm}$。块体晶体的能隙为 $${gap}\\ \\mathrm{eV}$，电子和空穴的有效质量为 $${me}m_e$ 和 $${mh}m_e$。在简单的约束模型中，量子点吸收谱边缘的波长是多少？（${boxTex}，${hcTex}。）`,
      ),
      answer: lambda,
      unit: "nm",
      mistakes: [
        miss(
          HC / gap,
          "That is the bulk crystal; confinement adds energy to both the electron and the hole.",
          "这是块体晶体的值；约束会给电子和空穴都增加能量。",
        ),
        miss(HC / (gap + BOX_E / (r * r) / me), "The hole is confined too; add its term.", "空穴也受约束；要加上它的一项。"),
        miss(
          HC / (gap + (2 * BOX_E) / (r * r)),
          "Use the effective masses, not the free electron mass.",
          "要用有效质量，不是自由电子的质量。",
        ),
      ],
      reason: t(
        `$$E = ${gap} + \\frac{0.376}{${r}^2}\\left(\\frac{1}{${me}} + \\frac{1}{${mh}}\\right) = ${gap} + ${sh(conf)} = ${qv(e, "eV")}, \\qquad \\lambda = \\frac{1240}{${sh(e)}} = ${qv(lambda, "nm")}$$`,
        `$$E = ${gap} + \\frac{0.376}{${r}^2}\\left(\\frac{1}{${me}} + \\frac{1}{${mh}}\\right) = ${gap} + ${sh(conf)} = ${qv(e, "eV")}, \\qquad \\lambda = \\frac{1240}{${sh(e)}} = ${qv(lambda, "nm")}$$`,
      ),
      check: t(
        `The dot absorbs at a shorter wavelength than the bulk crystal's $${qv(HC / gap, "nm")}$, as confinement requires. ✓`,
        `量子点的吸收波长短于块体晶体的 $${qv(HC / gap, "nm")}$，符合约束的要求。✓`,
      ),
    };
  },
);

/** boxModelsOfDyesAndQuantumDots teaches the box model of conjugated dyes and of quantum dots. */
export const boxModelsOfDyesAndQuantumDots: TopicDef = {
  id: "box-models-of-dyes-and-quantum-dots",
  title: t("Box Models of Dyes and Quantum Dots", "染料和量子点的势阱模型"),
  summary: t(
    "Find the colour of a conjugated dye from the box model with two electrons per level, the length of its chain from its colour, and the colour of a quantum dot from its size and effective masses.",
    "用每个能级两个电子的势阱模型求共轭染料的颜色，由颜色求其链长，并由尺寸和有效质量求量子点的颜色。",
  ),
  strand: "modern",
  prerequisites: ["band-theory-of-solids"],
  encompasses: [],
  intro: t(
    `Carrots are orange and the dyes in a jacket are blue because of the particle in a box. Their electrons move freely along chains of atoms about a nanometre long, and the gaps between the levels of such a box fall right in the visible.

Quantum dots, crystals a few nanometres wide, use the same physics on purpose: change their size and their colour changes, which is how some televisions make pure reds and greens.

In this lesson you find the colours of dyes and quantum dots and the length of a dye from its colour.`,
    `胡萝卜是橙色的、夹克上的染料是蓝色的，都源于盒中粒子。它们的电子沿约一纳米长的原子链自由运动，这样的势阱的能级间隔恰好落在可见光范围。

量子点是宽几纳米的晶体，有意利用同样的物理：改变尺寸，颜色就跟着改变，有些电视就是这样得到纯正的红色和绿色的。

这节课求染料和量子点的颜色，并由染料的颜色求它的长度。`,
  ),
  knowledgePoints: [dyeColourKP, dyeLengthKP, dotColourKP],
};

// Spin–orbit coupling and doublets

const doubletIntro = t(
  `Seen from the electron, the nucleus circles it, and a circling charge makes a magnetic field $B$. The electron's spin moment, $\\mu_z = \\pm\\mu_B$, points along or against this field, so its energy is $\\mp\\mu_B B$. This **spin–orbit coupling** splits every level with orbital angular momentum, such as a $p$ level, into two, $\\Delta E = 2\\mu_B B$ apart.

Transitions from the two upper levels to an unsplit $s$ level give two close lines, a **doublet**; the yellow D lines of sodium are the famous one. With $\\lambda_1 < \\lambda_2$,

$$\\Delta E = hc\\left(\\frac{1}{\\lambda_1} - \\frac{1}{\\lambda_2}\\right)$$`,
  `从电子看来，原子核绕着它转，转动的电荷产生磁场 $B$。电子的自旋磁矩 $\\mu_z = \\pm\\mu_B$ 沿这个磁场或与之相反，所以能量为 $\\mp\\mu_B B$。这种**自旋–轨道耦合**使每个有轨道角动量的能级（如 $p$ 能级）分裂为两个，相距 $\\Delta E = 2\\mu_B B$。

从两个上能级跃迁到不分裂的 $s$ 能级，得到两条靠得很近的谱线，即**双线**；钠的黄色 D 线最为著名。设 $\\lambda_1 < \\lambda_2$，

$$\\Delta E = hc\\left(\\frac{1}{\\lambda_1} - \\frac{1}{\\lambda_2}\\right)$$`,
);

/** doubletCases are the element in both locales and the two wavelengths of a doublet in nm, the shorter first. */
const doubletCases: readonly (readonly [string, string, number, number])[] = [
  ["sodium", "钠", 588.995, 589.592],
  ["potassium", "钾", 766.49, 769.896],
  ["rubidium", "铷", 780.241, 794.979],
  ["caesium", "铯", 852.112, 894.347],
  ["lithium", "锂", 670.776, 670.791],
  ["sodium", "钠", 330.237, 330.298],
  ["potassium", "钾", 404.414, 404.721],
  ["rubidium", "铷", 420.18, 421.553],
  ["caesium", "铯", 455.528, 459.317],
  ["sodium", "钠", 285.281, 285.301],
  ["potassium", "钾", 344.637, 344.738],
  ["rubidium", "铷", 358.707, 359.16],
];

/** doubletSplit is the splitting in eV of the levels behind a doublet at l1 and l2 nm. */
const doubletSplit = (l1: number, l2: number): number => HC * (1 / l1 - 1 / l2);

const doubletSplitKP = quantityKP(
  "splitting-behind-a-doublet",
  t("The splitting behind a doublet", "双线背后的能级分裂"),
  both(
    doubletIntro,
    `The two wavelengths are very close, so subtract their reciprocals carefully, keeping all the figures you are given.

> **Watch out.** $\\Delta E$ is the whole gap between the two upper levels; each sits $\\frac{1}{2}\\Delta E$ from where the level would be without spin–orbit coupling.`,
    `两个波长非常接近，所以要用给出的全部有效数字，仔细求它们倒数之差。

> **注意。** $\\Delta E$ 是两个上能级之间的整个间隔；每个能级离没有自旋–轨道耦合时的位置是 $\\frac{1}{2}\\Delta E$。`,
  ),
  doubletCases,
  ([en, zh, l1, l2]) => {
    const de = doubletSplit(l1, l2) * 1000;
    return {
      prompt: t(
        `A doublet of ${en} has lines at $${l1}\\ \\mathrm{nm}$ and $${l2}\\ \\mathrm{nm}$. How far apart in energy are the two upper levels? (${hcTex}.)`,
        `${zh}的一组双线位于 $${l1}\\ \\mathrm{nm}$ 和 $${l2}\\ \\mathrm{nm}$。两个上能级的能量相差多少？（${hcTex}。）`,
      ),
      answer: de,
      unit: "meV",
      mistakes: [
        miss(de / 1000, "That is the value in eV; the answer is asked in meV.", "这是以 eV 为单位的值；题目要的是 meV。"),
        miss(
          de / 2,
          "That is how far each level moves; the gap between them is twice as large.",
          "这是每个能级移动的距离；两者之间的间隔是它的两倍。",
        ),
        miss(de * 2, "The photon energies differ by exactly the gap ΔE; do not double it.", "两个光子能量之差恰好就是间隔 ΔE；不要加倍。"),
      ],
      reason: t(
        `$$\\Delta E = 1240 \\times \\left(\\frac{1}{${l1}} - \\frac{1}{${l2}}\\right) = ${qv(de / 1000, "eV", 4)} = ${qv(de, "meV")}$$`,
        `$$\\Delta E = 1240 \\times \\left(\\frac{1}{${l1}} - \\frac{1}{${l2}}\\right) = ${qv(de / 1000, "eV", 4)} = ${qv(de, "meV")}$$`,
      ),
      check: t(
        `The photons carry $${qv(HC / l1, "eV", 6)}$ and $${qv(HC / l2, "eV", 6)}$; the difference is $${qv(de, "meV")}$. ✓`,
        `两个光子的能量为 $${qv(HC / l1, "eV", 6)}$ 和 $${qv(HC / l2, "eV", 6)}$；差为 $${qv(de, "meV")}$。✓`,
      ),
    };
  },
);

const internalFieldKP = quantityKP(
  "field-felt-by-the-electron",
  t("The field the electron feels", "电子感受到的磁场"),
  both(
    doubletIntro,
    `Since $\\Delta E = 2\\mu_B B$, the doublet measures the internal field:

$$B = \\frac{\\Delta E}{2\\mu_B}$$

For sodium's D lines it is about $18\\ \\mathrm{T}$, stronger than any magnet in a school laboratory.

> **Watch out.** The two levels are $+\\mu_B B$ and $-\\mu_B B$: their gap is $2\\mu_B B$.`,
    `由于 $\\Delta E = 2\\mu_B B$，双线可以测出内部磁场：

$$B = \\frac{\\Delta E}{2\\mu_B}$$

钠的 D 线对应约 $18\\ \\mathrm{T}$，比学校实验室里任何磁铁都强。

> **注意。** 两个能级是 $+\\mu_B B$ 和 $-\\mu_B B$：间隔为 $2\\mu_B B$。`,
  ),
  doubletCases,
  ([en, zh, l1, l2]) => {
    const de = doubletSplit(l1, l2);
    const b = de / (2 * MU_B);
    return {
      prompt: t(
        `The doublet of ${en} at $${l1}\\ \\mathrm{nm}$ and $${l2}\\ \\mathrm{nm}$ comes from spin–orbit coupling. What magnetic field does the electron feel in the upper state? (${hcTex}, ${muBTex}.)`,
        `${zh}位于 $${l1}\\ \\mathrm{nm}$ 和 $${l2}\\ \\mathrm{nm}$ 的双线来自自旋–轨道耦合。电子在上能态中感受到的磁场是多少？（${hcTex}，${muBTex}。）`,
      ),
      answer: b,
      unit: "T",
      mistakes: [
        miss(
          de / MU_B,
          "The gap between +μ_B B and −μ_B B is 2μ_B B; divide by 2μ_B.",
          "+μ_B B 与 −μ_B B 之间的间隔是 2μ_B B；要除以 2μ_B。",
        ),
        miss((de * 1000) / (2 * MU_B), "Keep ΔE in eV to go with μ_B in eV/T.", "ΔE 要用 eV，才能与以 eV/T 为单位的 μ_B 配合。"),
        miss(
          de / (4 * MU_B),
          "Each level moves by μ_B B, so the gap is 2μ_B B, not 4μ_B B.",
          "每个能级移动 μ_B B，间隔是 2μ_B B，不是 4μ_B B。",
        ),
      ],
      reason: t(
        `$$\\Delta E = 1240 \\times \\left(\\frac{1}{${l1}} - \\frac{1}{${l2}}\\right) = ${qv(de, "eV")}, \\qquad B = \\frac{${sh(de)}}{2 \\times 5.788 \\times 10^{-5}} = ${qv(b, "T")}$$`,
        `$$\\Delta E = 1240 \\times \\left(\\frac{1}{${l1}} - \\frac{1}{${l2}}\\right) = ${qv(de, "eV")}, \\qquad B = \\frac{${sh(de)}}{2 \\times 5.788 \\times 10^{-5}} = ${qv(b, "T")}$$`,
      ),
      check: t(
        `In this field the levels sit at $\\pm\\mu_B B = \\pm${qv(MU_B * b, "eV")}$, a gap of $${qv(de, "eV")}$. ✓`,
        `在这个磁场中两能级位于 $\\pm\\mu_B B = \\pm${qv(MU_B * b, "eV")}$，间隔为 $${qv(de, "eV")}$。✓`,
      ),
    };
  },
);

/** gapCases are the centre of a doublet in nm and the splitting of its upper levels in meV. */
const gapCases: readonly (readonly [number, number])[] = [
  [589.3, 2.13],
  [768.2, 7.16],
  [787.6, 29.5],
  [873.2, 68.9],
  [670.8, 0.0413],
  [330.3, 0.69],
  [404.6, 2.33],
  [420.9, 9.6],
  [457.4, 22.4],
  [285.3, 0.3],
  [344.7, 1.05],
  [358.9, 4.37],
];

const gapKP = quantityKP(
  "wavelength-gap-of-a-doublet",
  t("The wavelength gap of a doublet", "双线的波长间隔"),
  both(
    doubletIntro,
    `For lines this close, differentiate $\\lambda = \\frac{hc}{E}$: a small change of energy $\\Delta E$ moves the wavelength by

$$\\Delta\\lambda = \\frac{\\lambda^2\\,\\Delta E}{hc}$$

This is how a spectroscope that resolves a fraction of a nanometre reads off splittings of a few meV.

> **Watch out.** It is $\\lambda^2$: the relative gap $\\frac{\\Delta\\lambda}{\\lambda}$ equals $\\frac{\\Delta E}{E}$.`,
    `谱线靠得这么近时，对 $\\lambda = \\frac{hc}{E}$ 求微分：能量的小变化 $\\Delta E$ 使波长移动

$$\\Delta\\lambda = \\frac{\\lambda^2\\,\\Delta E}{hc}$$

能分辨零点几纳米的分光镜就是这样读出几 meV 的分裂的。

> **注意。** 是 $\\lambda^2$：相对间隔 $\\frac{\\Delta\\lambda}{\\lambda}$ 等于 $\\frac{\\Delta E}{E}$。`,
  ),
  gapCases,
  ([lambda, de]) => {
    const dl = (lambda * lambda * de) / 1000 / HC;
    return {
      prompt: t(
        `The upper levels of an atom's doublet centred at $${lambda}\\ \\mathrm{nm}$ are split by $${de}\\ \\mathrm{meV}$. How far apart are the two lines in wavelength? (${hcTex}.)`,
        `某原子的一组双线中心位于 $${lambda}\\ \\mathrm{nm}$，其上能级分裂了 $${de}\\ \\mathrm{meV}$。两条谱线的波长相差多少？（${hcTex}。）`,
      ),
      answer: dl,
      unit: "nm",
      mistakes: [
        miss((lambda * lambda * de) / HC, "Convert meV to eV before using hc in eV·nm.", "用以 eV·nm 为单位的 hc 之前，要把 meV 换成 eV。"),
        miss((lambda * de) / 1000 / HC, "Δλ = λ²ΔE/hc: the wavelength enters squared.", "Δλ = λ²ΔE/hc：波长要平方。"),
        miss(
          HC / (de / 1000),
          "That is the wavelength of a photon of energy ΔE, not the gap between the lines.",
          "这是能量为 ΔE 的光子的波长，不是两条谱线的间隔。",
        ),
      ],
      reason: t(
        `$$\\Delta\\lambda = \\frac{${lambda}^2 \\times ${sh(de / 1000)}}{1240} = ${qv(dl, "nm")}$$`,
        `$$\\Delta\\lambda = \\frac{${lambda}^2 \\times ${sh(de / 1000)}}{1240} = ${qv(dl, "nm")}$$`,
      ),
      check: t(
        `The relative gaps agree: $\\frac{\\Delta\\lambda}{\\lambda} = ${sh(dl / lambda)}$ and $\\frac{\\Delta E}{E} = \\frac{${sh(de / 1000)}}{${sh(HC / lambda)}} = ${sh(de / 1000 / (HC / lambda))}$. ✓`,
        `相对间隔一致：$\\frac{\\Delta\\lambda}{\\lambda} = ${sh(dl / lambda)}$，$\\frac{\\Delta E}{E} = \\frac{${sh(de / 1000)}}{${sh(HC / lambda)}} = ${sh(de / 1000 / (HC / lambda))}$。✓`,
      ),
    };
  },
);

/** spinOrbitCouplingAndDoublets teaches spin–orbit coupling: the splitting behind a doublet, the internal field and the gap between the lines. */
export const spinOrbitCouplingAndDoublets: TopicDef = {
  id: "spin-orbit-coupling-and-doublets",
  title: t("Spin–Orbit Coupling and Doublets", "自旋–轨道耦合与双线"),
  summary: t(
    "Find the splitting ΔE of the levels behind a doublet such as sodium's D lines, the internal field ΔE/2μ_B the electron feels, and the gap in wavelength λ²ΔE/hc between the lines.",
    "求钠 D 线等双线背后能级的分裂 ΔE、电子感受到的内部磁场 ΔE/2μ_B，以及两条谱线的波长间隔 λ²ΔE/hc。",
  ),
  strand: "modern",
  prerequisites: ["spin-and-the-zeeman-effect"],
  encompasses: [],
  intro: t(
    `Look at a sodium street lamp through a good spectroscope and its yellow line turns out to be two, $0.6\\ \\mathrm{nm}$ apart. No magnet is needed: the atom makes its own field.

The electron's orbit makes a magnetic field, and its spin points along or against it. The two choices differ in energy, and every level with orbital motion splits in two.

In this lesson you find the splitting from a doublet, the field inside the atom and the gap between the lines.`,
    `用好的分光镜看钠街灯，它的黄线原来是两条，相距 $0.6\\ \\mathrm{nm}$。这不需要外加磁铁：原子自己产生磁场。

电子的轨道运动产生磁场，自旋沿这个磁场或与之相反。两种取向的能量不同，于是每个有轨道运动的能级都一分为二。

这节课由双线求能级的分裂、原子内部的磁场和两条谱线的间隔。`,
  ),
  knowledgePoints: [doubletSplitKP, internalFieldKP, gapKP],
};

// Atomic magnets and the Stern–Gerlach experiment

const sternIntro = t(
  `An atom with magnetic moment $\\mu_z$ along a field has energy $U = -\\mu_z B$. In a **uniform** field that energy is the same everywhere and there is no force. In a field that grows with $z$ there is:

$$F_z = \\mu_z\\frac{dB}{dz}$$

In the **Stern–Gerlach experiment** a beam of silver atoms, each with one outer $s$ electron, passes between pole pieces shaped to make a strong gradient. A classical magnet could point any way and would smear the beam out; instead it splits into two, deflected up and down, because the spin moment can only be $\\mu_z = +\\mu_B$ or $-\\mu_B$, with $\\mu_B = 9.274 \\times 10^{-24}\\ \\mathrm{J/T}$.`,
  `磁矩沿磁场分量为 $\\mu_z$ 的原子能量为 $U = -\\mu_z B$。在**均匀**磁场中这个能量处处相同，没有力。在随 $z$ 增大的磁场中就有力：

$$F_z = \\mu_z\\frac{dB}{dz}$$

在**施特恩–格拉赫实验**中，一束银原子（各有一个外层 $s$ 电子）从磁极之间穿过，磁极的形状使磁场有很大的梯度。经典磁体可以指向任何方向，会使原子束展宽成一片；实际上原子束分成两束，一束向上、一束向下偏转，因为自旋磁矩只能是 $\\mu_z = +\\mu_B$ 或 $-\\mu_B$，其中 $\\mu_B = 9.274 \\times 10^{-24}\\ \\mathrm{J/T}$。`,
);

/** gradientCases are the atom in both locales and the field gradient in T/m. */
const gradientCases: readonly (readonly [string, string, number])[] = [
  ["silver", "银", 1000],
  ["hydrogen", "氢", 500],
  ["potassium", "钾", 250],
  ["sodium", "钠", 1500],
  ["silver", "银", 2000],
  ["caesium", "铯", 800],
  ["lithium", "锂", 120],
  ["silver", "银", 3000],
  ["hydrogen", "氢", 650],
  ["potassium", "钾", 400],
  ["sodium", "钠", 10000],
  ["caesium", "铯", 50],
];

const sgForceKP = quantityKP(
  "force-on-an-atom-in-a-field-gradient",
  t("The force on an atom in a field gradient", "磁场梯度中原子受的力"),
  both(
    sternIntro,
    `For an atom with one unpaired $s$ electron, the force on either beam has size

$$F = \\mu_B\\frac{dB}{dz}$$

> **Watch out.** $\\mu_z = \\pm\\mu_B$ already includes the spin's $g \\approx 2$ and its $\\frac{1}{2}\\hbar$; do not double or halve it again. Use $\\mu_B$ in $\\mathrm{J/T}$ to get newtons.`,
    `对有一个未配对 $s$ 电子的原子，每一束受力的大小为

$$F = \\mu_B\\frac{dB}{dz}$$

> **注意。** $\\mu_z = \\pm\\mu_B$ 已经包含了自旋的 $g \\approx 2$ 和 $\\frac{1}{2}\\hbar$；不要再加倍或减半。用以 $\\mathrm{J/T}$ 为单位的 $\\mu_B$ 才能得到牛顿。`,
  ),
  gradientCases,
  ([en, zh, g]) => {
    const f = MU_B_J * g;
    return {
      prompt: t(
        `${/^[aeiou]/.test(en) ? "An" : "A"} ${en} atom in its ground state, with one unpaired $s$ electron, passes through a Stern–Gerlach magnet with field gradient $${g}\\ \\mathrm{T/m}$. How large is the force on it?`,
        `一个处于基态、有一个未配对 $s$ 电子的${zh}原子穿过场梯度为 $${g}\\ \\mathrm{T/m}$ 的施特恩–格拉赫磁铁。它受的力有多大？`,
      ),
      answer: f,
      unit: "N",
      mistakes: [
        miss(2 * f, "μ_z = ±μ_B already includes g ≈ 2; do not double it.", "μ_z = ±μ_B 已经包含了 g ≈ 2；不要再加倍。"),
        miss(f / 2, "The spin's ½ħ is already in μ_z = ±μ_B; do not halve it.", "自旋的 ½ħ 已经包含在 μ_z = ±μ_B 中；不要再减半。"),
        miss(
          MU_B * g,
          "That uses μ_B in eV/T; use 9.274 × 10⁻²⁴ J/T to get newtons.",
          "这用的是以 eV/T 为单位的 μ_B；要用 9.274 × 10⁻²⁴ J/T 才得到牛顿。",
        ),
      ],
      reason: t(
        `$$F = \\mu_B\\frac{dB}{dz} = 9.274 \\times 10^{-24} \\times ${g} = ${qv(f, "N")}$$`,
        `$$F = \\mu_B\\frac{dB}{dz} = 9.274 \\times 10^{-24} \\times ${g} = ${qv(f, "N")}$$`,
      ),
      check: t(
        `The units check: $\\mathrm{J/T} \\times \\mathrm{T/m} = \\mathrm{J/m} = \\mathrm{N}$. The force is tiny, but so is the atom's mass. ✓`,
        `单位核对：$\\mathrm{J/T} \\times \\mathrm{T/m} = \\mathrm{J/m} = \\mathrm{N}$。力很小，但原子的质量也很小。✓`,
      ),
    };
  },
);

/** sgCases are the atom in both locales, its mass in u, the field gradient in T/m, the length of the magnet in cm and the speed of the atoms in m/s. */
const sgCases: readonly (readonly [string, string, number, number, number, number])[] = [
  ["silver", "银", 107.87, 1000, 3.5, 550],
  ["hydrogen", "氢", 1.008, 500, 10, 2000],
  ["potassium", "钾", 39.1, 800, 5, 600],
  ["sodium", "钠", 22.99, 1200, 4, 800],
  ["caesium", "铯", 132.9, 2000, 6, 300],
  ["lithium", "锂", 6.94, 300, 8, 1500],
  ["silver", "银", 107.87, 1500, 5, 700],
  ["hydrogen", "氢", 1.008, 200, 20, 3000],
  ["potassium", "钾", 39.1, 1500, 10, 450],
  ["sodium", "钠", 22.99, 600, 12, 900],
  ["caesium", "铯", 132.9, 1000, 15, 250],
  ["silver", "银", 107.87, 2500, 2, 400],
];

/** sgSeparation is the separation in m of the two beams at the end of a magnet, from the mass in u, gradient in T/m, length in m and speed in m/s. */
const sgSeparation = (mass: number, g: number, len: number, v: number): number => ((MU_B_J * g) / (mass * AMU)) * (len / v) ** 2;

const sgSplitKP = quantityKP(
  "separation-of-the-beams",
  t("The separation of the beams", "两束原子的间距"),
  both(
    sternIntro,
    `An atom of mass $m$ crosses a magnet of length $\\ell$ at speed $v$ in a time $\\frac{\\ell}{v}$, with acceleration $a = \\frac{\\mu_B}{m}\\frac{dB}{dz}$. Each beam is deflected by $\\frac{1}{2}a\\left(\\frac{\\ell}{v}\\right)^2$, one up and one down, so at the end of the magnet they are

$$d = a\\left(\\frac{\\ell}{v}\\right)^2 = \\frac{\\mu_B}{m}\\frac{dB}{dz}\\left(\\frac{\\ell}{v}\\right)^2$$

apart.

> **Watch out.** The whole atom is deflected, so $m$ is the atom's mass in kilograms, $1\\ \\mathrm{u} = 1.6605 \\times 10^{-27}\\ \\mathrm{kg}$.`,
    `质量为 $m$ 的原子以速率 $v$ 穿过长 $\\ell$ 的磁铁，用时 $\\frac{\\ell}{v}$，加速度为 $a = \\frac{\\mu_B}{m}\\frac{dB}{dz}$。每一束偏转 $\\frac{1}{2}a\\left(\\frac{\\ell}{v}\\right)^2$，一束向上、一束向下，所以在磁铁末端二者相距

$$d = a\\left(\\frac{\\ell}{v}\\right)^2 = \\frac{\\mu_B}{m}\\frac{dB}{dz}\\left(\\frac{\\ell}{v}\\right)^2$$

> **注意。** 偏转的是整个原子，所以 $m$ 是以千克为单位的原子质量，$1\\ \\mathrm{u} = 1.6605 \\times 10^{-27}\\ \\mathrm{kg}$。`,
  ),
  sgCases,
  ([en, zh, mass, g, lcm, v]) => {
    const d = sgSeparation(mass, g, lcm / 100, v) * 1000;
    const a = (MU_B_J * g) / (mass * AMU);
    return {
      prompt: t(
        `${en[0]?.toUpperCase()}${en.slice(1)} atoms (mass $${mass}\\ \\mathrm{u}$) at $${v}\\ \\mathrm{m/s}$ cross a Stern–Gerlach magnet $${lcm}\\ \\mathrm{cm}$ long with field gradient $${g}\\ \\mathrm{T/m}$. How far apart are the two beams as they leave the magnet? ($\\mu_B = 9.274 \\times 10^{-24}\\ \\mathrm{J/T}$, $1\\ \\mathrm{u} = 1.6605 \\times 10^{-27}\\ \\mathrm{kg}$.)`,
        `速率为 $${v}\\ \\mathrm{m/s}$ 的${zh}原子（质量 $${mass}\\ \\mathrm{u}$）穿过长 $${lcm}\\ \\mathrm{cm}$、场梯度为 $${g}\\ \\mathrm{T/m}$ 的施特恩–格拉赫磁铁。离开磁铁时两束原子相距多远？（$\\mu_B = 9.274 \\times 10^{-24}\\ \\mathrm{J/T}$，$1\\ \\mathrm{u} = 1.6605 \\times 10^{-27}\\ \\mathrm{kg}$。）`,
      ),
      answer: d,
      unit: "mm",
      mistakes: [
        miss(
          d / 2,
          "That is how far one beam moves; the other goes the same distance the opposite way.",
          "这是一束移动的距离；另一束向相反方向移动同样的距离。",
        ),
        miss(2 * d, "Each beam moves ½at², not at².", "每一束移动 ½at²，不是 at²。"),
        miss(d * 10000, "Convert the length of the magnet from centimetres to metres.", "要把磁铁长度从厘米换成米。"),
      ],
      reason: t(
        `$$a = \\frac{9.274 \\times 10^{-24} \\times ${g}}{${mass} \\times 1.6605 \\times 10^{-27}} = ${qv(a, "m/s^2")}, \\qquad d = ${sh(a)} \\times \\left(\\frac{${lcm / 100}}{${v}}\\right)^2 = ${qv(d, "mm")}$$`,
        `$$a = \\frac{9.274 \\times 10^{-24} \\times ${g}}{${mass} \\times 1.6605 \\times 10^{-27}} = ${qv(a, "m/s^2")}, \\qquad d = ${sh(a)} \\times \\left(\\frac{${lcm / 100}}{${v}}\\right)^2 = ${qv(d, "mm")}$$`,
      ),
      check: t(
        `The crossing takes $${qv((lcm / 100 / v) * 1e6, "µs")}$; each beam moves $\\frac{1}{2}at^2 = ${qv(d / 2, "mm")}$, and twice that is $${qv(d, "mm")}$. ✓`,
        `穿过磁铁用时 $${qv((lcm / 100 / v) * 1e6, "µs")}$；每一束移动 $\\frac{1}{2}at^2 = ${qv(d / 2, "mm")}$，其两倍为 $${qv(d, "mm")}$。✓`,
      ),
    };
  },
);

/** sgSpeedCases are the atom in both locales, its mass in u, the field gradient in T/m, the length of the magnet in cm and the separation of the beams in mm. */
const sgSpeedCases: readonly (readonly [string, string, number, number, number, number])[] = [
  ["silver", "银", 107.87, 1000, 3.5, 0.2],
  ["potassium", "钾", 39.1, 800, 5, 1.5],
  ["sodium", "钠", 22.99, 1200, 4, 0.8],
  ["caesium", "铯", 132.9, 2000, 6, 3],
  ["lithium", "锂", 6.94, 300, 8, 0.5],
  ["hydrogen", "氢", 1.008, 500, 10, 4],
  ["silver", "银", 107.87, 1500, 5, 0.6],
  ["potassium", "钾", 39.1, 1500, 10, 7],
  ["sodium", "钠", 22.99, 600, 12, 2.4],
  ["caesium", "铯", 132.9, 1000, 15, 5],
  ["lithium", "锂", 6.94, 1000, 5, 1.2],
  ["silver", "银", 107.87, 2500, 2, 0.35],
];

const sgSpeedKP = quantityKP(
  "speed-of-atoms-from-their-splitting",
  t("The speed of atoms from their splitting", "由分束求原子的速率"),
  both(
    sternIntro,
    `The separation $d = \\frac{\\mu_B}{m}\\frac{dB}{dz}\\left(\\frac{\\ell}{v}\\right)^2$ falls as $\\frac{1}{v^2}$: slow atoms spend longer in the gradient and are split further. Solving for the speed,

$$v = \\ell\\sqrt{\\frac{\\mu_B\\,\\frac{dB}{dz}}{m\\,d}}$$

> **Watch out.** $d$ is the distance between the two beams, $2 \\times \\frac{1}{2}at^2 = at^2$.`,
    `间距 $d = \\frac{\\mu_B}{m}\\frac{dB}{dz}\\left(\\frac{\\ell}{v}\\right)^2$ 按 $\\frac{1}{v^2}$ 减小：慢的原子在梯度中停留更久，分得更开。解出速率：

$$v = \\ell\\sqrt{\\frac{\\mu_B\\,\\frac{dB}{dz}}{m\\,d}}$$

> **注意。** $d$ 是两束之间的距离，即 $2 \\times \\frac{1}{2}at^2 = at^2$。`,
  ),
  sgSpeedCases,
  ([en, zh, mass, g, lcm, dmm]) => {
    const a = (MU_B_J * g) / (mass * AMU);
    const v = (lcm / 100) * Math.sqrt(a / (dmm / 1000));
    return {
      prompt: t(
        `A Stern–Gerlach magnet $${lcm}\\ \\mathrm{cm}$ long with field gradient $${g}\\ \\mathrm{T/m}$ splits a beam of ${en} atoms (mass $${mass}\\ \\mathrm{u}$) into two that are $${dmm}\\ \\mathrm{mm}$ apart as they leave it. How fast are the atoms moving? ($\\mu_B = 9.274 \\times 10^{-24}\\ \\mathrm{J/T}$, $1\\ \\mathrm{u} = 1.6605 \\times 10^{-27}\\ \\mathrm{kg}$.)`,
        `一台长 $${lcm}\\ \\mathrm{cm}$、场梯度为 $${g}\\ \\mathrm{T/m}$ 的施特恩–格拉赫磁铁把一束${zh}原子（质量 $${mass}\\ \\mathrm{u}$）分成两束，离开磁铁时相距 $${dmm}\\ \\mathrm{mm}$。原子的速率是多少？（$\\mu_B = 9.274 \\times 10^{-24}\\ \\mathrm{J/T}$，$1\\ \\mathrm{u} = 1.6605 \\times 10^{-27}\\ \\mathrm{kg}$。）`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        miss(
          v / Math.SQRT2,
          "d is the distance between the beams, at²; each beam alone moves ½at².",
          "d 是两束之间的距离，即 at²；每一束只移动 ½at²。",
        ),
        miss(v * Math.SQRT2, "The two beams together are at² apart, not 2at².", "两束合起来相距 at²，不是 2at²。"),
        miss(
          v * Math.sqrt((mass * AMU) / M_E),
          "The whole atom is deflected: use the atom's mass, not the electron's.",
          "偏转的是整个原子：要用原子的质量，不是电子的质量。",
        ),
      ],
      reason: t(
        `$$a = \\frac{9.274 \\times 10^{-24} \\times ${g}}{${mass} \\times 1.6605 \\times 10^{-27}} = ${qv(a, "m/s^2")}, \\qquad v = ${lcm / 100} \\times \\sqrt{\\frac{${sh(a)}}{${dmm / 1000}}} = ${qv(v, "m/s")}$$`,
        `$$a = \\frac{9.274 \\times 10^{-24} \\times ${g}}{${mass} \\times 1.6605 \\times 10^{-27}} = ${qv(a, "m/s^2")}, \\qquad v = ${lcm / 100} \\times \\sqrt{\\frac{${sh(a)}}{${dmm / 1000}}} = ${qv(v, "m/s")}$$`,
      ),
      check: t(
        `At $${qv(v, "m/s")}$ the crossing takes $${qv((lcm / 100 / v) * 1e6, "µs")}$, and $at^2 = ${qv(a * (lcm / 100 / v) ** 2 * 1000, "mm")}$. ✓`,
        `以 $${qv(v, "m/s")}$ 穿过需 $${qv((lcm / 100 / v) * 1e6, "µs")}$，$at^2 = ${qv(a * (lcm / 100 / v) ** 2 * 1000, "mm")}$。✓`,
      ),
    };
  },
);

/** atomicMagnetsAndTheSternGerlachExperiment teaches the force on an atomic magnet in a field gradient and the Stern–Gerlach experiment. */
export const atomicMagnetsAndTheSternGerlachExperiment: TopicDef = {
  id: "atomic-magnets-and-the-stern-gerlach-experiment",
  title: t("Atomic Magnets and the Stern–Gerlach Experiment", "原子磁体与施特恩–格拉赫实验"),
  summary: t(
    "Find the force μ_B dB/dz on an atom in a field gradient, the separation of the two beams leaving a Stern–Gerlach magnet, and the speed of the atoms from their splitting.",
    "求磁场梯度中原子受的力 μ_B dB/dz、离开施特恩–格拉赫磁铁的两束原子的间距，并由分束求原子的速率。",
  ),
  strand: "modern",
  prerequisites: ["spin-and-the-zeeman-effect"],
  encompasses: [],
  intro: t(
    `In 1922 Otto Stern and Walther Gerlach sent silver atoms through a magnet and found the trace on their glass plate split in two. Classical physics expected a smear, since a tiny magnet could point any way.

Two spots meant that an atom's magnetic moment along a field takes only certain values. The experiment was later recognised as the first direct sight of electron spin.

In this lesson you find the force on an atom in a field gradient, how far apart the beams end up, and the speed of the atoms from the split.`,
    `1922 年，奥托·施特恩和瓦尔特·格拉赫让银原子穿过磁铁，发现玻璃板上的痕迹分成了两条。经典物理预期是一片模糊的痕迹，因为微小的磁体可以指向任何方向。

两个斑点说明原子磁矩沿磁场的分量只能取某些值。后来人们认识到，这个实验第一次直接看到了电子自旋。

这节课求磁场梯度中原子受的力、两束原子最终相距多远，并由分束求原子的速率。`,
  ),
  knowledgePoints: [sgForceKP, sgSplitKP, sgSpeedKP],
};

// Effective nuclear charge and ionization energies

const zeffIntro = t(
  `An outer electron does not feel the full nuclear charge $Ze$: the inner electrons, between it and the nucleus, **screen** most of it. A rough model treats the outer electron as if it were in a hydrogen-like atom with an **effective charge** $Z_{\\mathrm{eff}}$:

$$E_{\\mathrm{ion}} \\approx 13.6\\ \\mathrm{eV} \\times \\frac{Z_{\\mathrm{eff}}^2}{n^2}, \\qquad r \\approx \\frac{n^2a_0}{Z_{\\mathrm{eff}}}$$

where $n$ is the shell of the outer electron and $a_0 = 52.9\\ \\mathrm{pm}$. Across a period $Z_{\\mathrm{eff}}$ grows, so ionization energies rise; down a group $n$ grows faster than $Z_{\\mathrm{eff}}$, so they fall.`,
  `外层电子感受不到原子核的全部电荷 $Ze$：位于它和原子核之间的内层电子把大部分电荷**屏蔽**了。一个粗略的模型把外层电子看作处在有效电荷为 $Z_{\\mathrm{eff}}$ 的类氢原子中：

$$E_{\\mathrm{ion}} \\approx 13.6\\ \\mathrm{eV} \\times \\frac{Z_{\\mathrm{eff}}^2}{n^2}, \\qquad r \\approx \\frac{n^2a_0}{Z_{\\mathrm{eff}}}$$

其中 $n$ 是外层电子所在的壳层，$a_0 = 52.9\\ \\mathrm{pm}$。同一周期中 $Z_{\\mathrm{eff}}$ 增大，所以电离能升高；同一族中 $n$ 比 $Z_{\\mathrm{eff}}$ 增大得快，所以电离能降低。`,
);

/** zeffCases are the element in both locales, its atomic number, the shell of its outer electron and its first ionization energy in eV. */
const zeffCases: readonly (readonly [string, string, number, number, number])[] = [
  ["lithium", "锂", 3, 2, 5.392],
  ["sodium", "钠", 11, 3, 5.139],
  ["potassium", "钾", 19, 4, 4.341],
  ["rubidium", "铷", 37, 5, 4.177],
  ["caesium", "铯", 55, 6, 3.894],
  ["beryllium", "铍", 4, 2, 9.323],
  ["magnesium", "镁", 12, 3, 7.646],
  ["calcium", "钙", 20, 4, 6.113],
  ["boron", "硼", 5, 2, 8.298],
  ["aluminium", "铝", 13, 3, 5.986],
  ["carbon", "碳", 6, 2, 11.26],
  ["neon", "氖", 10, 2, 21.56],
];

const zeffKP = quantityKP(
  "effective-charge-from-an-ionization-energy",
  t("The effective charge from an ionization energy", "由电离能求有效电荷"),
  both(
    zeffIntro,
    `Turned round, a measured ionization energy gives the effective charge:

$$Z_{\\mathrm{eff}} = n\\sqrt{\\frac{E_{\\mathrm{ion}}}{13.6\\ \\mathrm{eV}}}$$

> **Watch out.** Keep the factor $n$: the outer electron of sodium is in the shell $n = 3$.`,
    `反过来，由测得的电离能可以求有效电荷：

$$Z_{\\mathrm{eff}} = n\\sqrt{\\frac{E_{\\mathrm{ion}}}{13.6\\ \\mathrm{eV}}}$$

> **注意。** 不要丢掉因子 $n$：钠的外层电子在 $n = 3$ 壳层。`,
  ),
  zeffCases,
  ([en, zh, z, n, e]) => {
    const value = n * Math.sqrt(e / 13.6);
    return {
      prompt: t(
        `The first ionization energy of ${en}, whose outer electron is in the shell $n = ${n}$, is $${e}\\ \\mathrm{eV}$. What effective nuclear charge does that electron feel?`,
        `${zh}的外层电子在 $n = ${n}$ 壳层，第一电离能为 $${e}\\ \\mathrm{eV}$。这个电子感受到的有效核电荷是多少？`,
      ),
      answer: value,
      unit: "",
      mistakes: [
        miss(Math.sqrt(e / 13.6), "The energy goes as Z_eff²/n²; multiply by n.", "能量与 Z_eff²/n² 成正比；要乘以 n。"),
        miss((n * n * e) / 13.6, "Take the square root: the energy goes as Z_eff².", "要开平方：能量与 Z_eff² 成正比。"),
        miss(
          z,
          "The inner electrons screen most of the nuclear charge; the outer one does not feel all of Z.",
          "内层电子屏蔽了大部分核电荷；外层电子感受不到全部的 Z。",
        ),
      ],
      reason: t(
        `$$Z_{\\mathrm{eff}} = ${n} \\times \\sqrt{\\frac{${e}}{13.6}} = ${sh(value)}$$`,
        `$$Z_{\\mathrm{eff}} = ${n} \\times \\sqrt{\\frac{${e}}{13.6}} = ${sh(value)}$$`,
      ),
      check: t(
        `$13.6 \\times \\frac{${sh(value)}^2}{${n}^2} = ${qv((13.6 * value * value) / (n * n), "eV")}$, and the inner electrons screen all but $${sh(value)}$ of the $${z}$ protons. ✓`,
        `$13.6 \\times \\frac{${sh(value)}^2}{${n}^2} = ${qv((13.6 * value * value) / (n * n), "eV")}$，内层电子把 $${z}$ 个质子的电荷屏蔽到只剩 $${sh(value)}$。✓`,
      ),
    };
  },
);

/** ionCases are the element in both locales, the shell of its outer electron and an estimate of the effective charge. */
const ionCases: readonly (readonly [string, string, number, number])[] = [
  ["lithium", "锂", 2, 1.3],
  ["sodium", "钠", 3, 2.2],
  ["beryllium", "铍", 2, 1.95],
  ["boron", "硼", 2, 2.6],
  ["carbon", "碳", 2, 3.25],
  ["nitrogen", "氮", 2, 3.9],
  ["oxygen", "氧", 2, 4.55],
  ["fluorine", "氟", 2, 5.2],
  ["magnesium", "镁", 3, 2.85],
  ["aluminium", "铝", 3, 3.5],
  ["potassium", "钾", 4, 2.2],
  ["silicon", "硅", 3, 4.15],
];

const ionKP = quantityKP(
  "ionization-energy-from-an-effective-charge",
  t("An ionization energy from an effective charge", "由有效电荷求电离能"),
  both(
    zeffIntro,
    `Rules for screening, such as Slater's, give an estimate of $Z_{\\mathrm{eff}}$, and the hydrogen-like formula turns it into an energy. The estimates are rough, often within a few tens of percent.

> **Watch out.** Both the charge and the shell are **squared**.`,
    `斯莱特规则等屏蔽规则可以估计 $Z_{\\mathrm{eff}}$，类氢公式再把它变成能量。这种估计很粗略，误差常有百分之几十。

> **注意。** 电荷和壳层数都要**平方**。`,
  ),
  ionCases,
  ([en, zh, n, z]) => {
    const e = (13.6 * z * z) / (n * n);
    return {
      prompt: t(
        `A screening rule estimates that the outer electron of ${en}, in the shell $n = ${n}$, feels an effective charge $Z_{\\mathrm{eff}} = ${z}$. Estimate the first ionization energy.`,
        `按屏蔽规则估计，${zh}在 $n = ${n}$ 壳层的外层电子感受到的有效电荷为 $Z_{\\mathrm{eff}} = ${z}$。估计第一电离能。`,
      ),
      answer: e,
      unit: "eV",
      mistakes: [
        miss((13.6 * z) / (n * n), "Square the effective charge: the energy goes as Z_eff².", "有效电荷要平方：能量与 Z_eff² 成正比。"),
        miss((13.6 * z * z) / n, "Square the shell number: the energy goes as 1/n².", "壳层数要平方：能量与 1/n² 成正比。"),
        miss(13.6 * z * z, "Divide by n²: the outer electron is not in the shell n = 1.", "要除以 n²：外层电子不在 n = 1 壳层。"),
      ],
      reason: t(
        `$$E_{\\mathrm{ion}} \\approx 13.6 \\times \\frac{${z}^2}{${n}^2} = ${qv(e, "eV")}$$`,
        `$$E_{\\mathrm{ion}} \\approx 13.6 \\times \\frac{${z}^2}{${n}^2} = ${qv(e, "eV")}$$`,
      ),
      check: t(
        `Going back, $${n}\\sqrt{\\frac{${sh(e)}}{13.6}} = ${sh(n * Math.sqrt(e / 13.6))}$. ✓`,
        `反过来，$${n}\\sqrt{\\frac{${sh(e)}}{13.6}} = ${sh(n * Math.sqrt(e / 13.6))}$。✓`,
      ),
    };
  },
);

/** radiusCases are the element in both locales, the shell of its outer electron and the effective charge it feels. */
const radiusCases: readonly (readonly [string, string, number, number])[] = [
  ["lithium", "锂", 2, 1.26],
  ["sodium", "钠", 3, 1.84],
  ["potassium", "钾", 4, 2.26],
  ["rubidium", "铷", 5, 2.77],
  ["caesium", "铯", 6, 3.21],
  ["beryllium", "铍", 2, 1.66],
  ["magnesium", "镁", 3, 2.25],
  ["calcium", "钙", 4, 2.68],
  ["boron", "硼", 2, 1.56],
  ["aluminium", "铝", 3, 1.99],
  ["carbon", "碳", 2, 1.82],
  ["neon", "氖", 2, 2.52],
];

const radiusKP = quantityKP(
  "size-of-an-outer-orbit",
  t("The size of an outer orbit", "外层轨道的大小"),
  both(
    zeffIntro,
    `In the same hydrogen-like picture the outer electron's orbit has radius

$$r \\approx \\frac{n^2a_0}{Z_{\\mathrm{eff}}}$$

It explains why atoms grow down a group and shrink across a period.

> **Watch out.** The radius goes as $\\frac{1}{Z_{\\mathrm{eff}}}$, not $\\frac{1}{Z_{\\mathrm{eff}}^2}$.`,
    `在同样的类氢图像中，外层电子轨道的半径为

$$r \\approx \\frac{n^2a_0}{Z_{\\mathrm{eff}}}$$

它说明了原子为什么在同一族中向下变大、在同一周期中向右变小。

> **注意。** 半径与 $\\frac{1}{Z_{\\mathrm{eff}}}$ 成正比，不是 $\\frac{1}{Z_{\\mathrm{eff}}^2}$。`,
  ),
  radiusCases,
  ([en, zh, n, z]) => {
    const r = (n * n * 52.9) / z;
    return {
      prompt: t(
        `The outer electron of ${en}, in the shell $n = ${n}$, feels an effective charge $Z_{\\mathrm{eff}} = ${z}$. Estimate the radius of its orbit in the hydrogen-like picture. ($a_0 = 52.9\\ \\mathrm{pm}$.)`,
        `${zh}在 $n = ${n}$ 壳层的外层电子感受到的有效电荷为 $Z_{\\mathrm{eff}} = ${z}$。在类氢图像中估计它的轨道半径。（$a_0 = 52.9\\ \\mathrm{pm}$。）`,
      ),
      answer: r,
      unit: "pm",
      mistakes: [
        miss((n * 52.9) / z, "The radius goes as n², not n.", "半径与 n² 成正比，不是 n。"),
        miss(
          (n * n * 52.9) / (z * z),
          "The radius goes as 1/Z_eff; it is the energy that goes as Z_eff².",
          "半径与 1/Z_eff 成正比；与 Z_eff² 成正比的是能量。",
        ),
        miss(n * n * 52.9, "Divide by the effective charge: the nucleus pulls the orbit in.", "要除以有效电荷：原子核把轨道往里拉。"),
      ],
      reason: t(
        `$$r \\approx \\frac{${n}^2 \\times 52.9}{${z}} = ${qv(r, "pm")}$$`,
        `$$r \\approx \\frac{${n}^2 \\times 52.9}{${z}} = ${qv(r, "pm")}$$`,
      ),
      check: t(
        `Without screening the shell $n = ${n}$ of hydrogen has radius $${qv(n * n * 52.9, "pm")}$; the larger charge $${z}$ pulls it in by that factor. ✓`,
        `没有屏蔽时，氢的 $n = ${n}$ 壳层半径为 $${qv(n * n * 52.9, "pm")}$；较大的电荷 $${z}$ 把它按这个倍数拉近。✓`,
      ),
    };
  },
);

/** effectiveNuclearChargeAndIonizationEnergies teaches screening and the effective charge behind ionization energies and the sizes of atoms. */
export const effectiveNuclearChargeAndIonizationEnergies: TopicDef = {
  id: "effective-nuclear-charge-and-ionization-energies",
  title: t("Effective Nuclear Charge and Ionization Energies", "有效核电荷与电离能"),
  summary: t(
    "Find the effective nuclear charge an outer electron feels from the ionization energy 13.6 eV × Z_eff²/n², the ionization energy from an estimated Z_eff, and the radius n²a₀/Z_eff of the outer orbit.",
    "由电离能 13.6 eV × Z_eff²/n² 求外层电子感受到的有效核电荷，由估计的 Z_eff 求电离能，并求外层轨道的半径 n²a₀/Z_eff。",
  ),
  strand: "modern",
  prerequisites: ["pauli-principle-and-x-ray-spectra"],
  encompasses: [],
  intro: t(
    `Sodium has eleven protons, yet its outer electron leaves for only $5.1\\ \\mathrm{eV}$, less than half of what hydrogen's single proton demands. The ten inner electrons stand in the way and cancel most of the nucleus's pull.

Treating the outer electron as if it orbited a smaller, **effective** charge explains much of the periodic table: why alkali metals give up electrons so easily, why noble gases hold theirs, and why atoms grow down each column.

In this lesson you find effective charges from ionization energies, ionization energies from effective charges, and the sizes of outer orbits.`,
    `钠有十一个质子，可它的外层电子只需 $5.1\\ \\mathrm{eV}$ 就会离开，不到氢的单个质子所要求的一半。内层的十个电子挡在中间，抵消了原子核的大部分吸引。

把外层电子看作绕一个较小的**有效**电荷运动，可以解释周期表的许多规律：为什么碱金属这样容易失去电子、为什么稀有气体牢牢抓住电子、为什么原子沿每一列向下变大。

这节课由电离能求有效电荷，由有效电荷求电离能，并求外层轨道的大小。`,
  ),
  knowledgePoints: [zeffKP, ionKP, radiusKP],
};

// Widths of spectral lines

const widthIntro = t(
  `No spectral line is perfectly sharp. Two causes usually set its width:

- **Natural width.** An excited state that lives a mean time $\\tau$ has an energy spread, and its line a frequency width $\\Delta f_N = \\frac{1}{2\\pi\\tau}$.
- **Doppler width.** Atoms of a gas at temperature $T$ move towards and away from the observer, shifting the line by $\\frac{\\Delta\\lambda}{\\lambda} = \\frac{v_x}{c}$. Averaged over Maxwell's distribution the line has full width at half maximum

$$\\frac{\\Delta\\lambda_D}{\\lambda} = \\frac{\\Delta f_D}{f} = \\sqrt{\\frac{8kT\\ln 2}{mc^2}}$$

where $m$ is the mass of an atom, $1\\ \\mathrm{u} = 1.6605 \\times 10^{-27}\\ \\mathrm{kg}$ and $k = 1.381 \\times 10^{-23}\\ \\mathrm{J/K}$.`,
  `没有哪条谱线是完全锐利的。线宽通常有两个来源：

- **自然线宽。** 平均寿命为 $\\tau$ 的激发态有能量弥散，它的谱线有频率宽度 $\\Delta f_N = \\frac{1}{2\\pi\\tau}$。
- **多普勒线宽。** 温度为 $T$ 的气体中，原子朝向或背离观察者运动，使谱线移动 $\\frac{\\Delta\\lambda}{\\lambda} = \\frac{v_x}{c}$。对麦克斯韦分布求平均，谱线的半高全宽为

$$\\frac{\\Delta\\lambda_D}{\\lambda} = \\frac{\\Delta f_D}{f} = \\sqrt{\\frac{8kT\\ln 2}{mc^2}}$$

其中 $m$ 是一个原子的质量，$1\\ \\mathrm{u} = 1.6605 \\times 10^{-27}\\ \\mathrm{kg}$，$k = 1.381 \\times 10^{-23}\\ \\mathrm{J/K}$。`,
);

/** dopplerRatio is the relative Doppler width of a line from atoms of mass `mass` u at temperature `temp` K. */
const dopplerRatio = (mass: number, temp: number): number => Math.sqrt((8 * K_B * temp * Math.LN2) / (mass * AMU * C_LIGHT * C_LIGHT));

/** dopplerCases are the gas in both locales, its atomic mass in u, the wavelength of the line in nm and the temperature in K. */
const dopplerCases: readonly (readonly [string, string, number, number, number])[] = [
  ["hydrogen", "氢", 1.008, 656.3, 1000],
  ["sodium", "钠", 22.99, 589, 500],
  ["neon", "氖", 20.18, 632.8, 400],
  ["mercury", "汞", 200.6, 546.1, 350],
  ["helium", "氦", 4.003, 587.6, 300],
  ["argon", "氩", 39.95, 488, 1500],
  ["caesium", "铯", 132.9, 852.1, 320],
  ["rubidium", "铷", 85.47, 780.2, 300],
  ["iron", "铁", 55.85, 438.4, 5800],
  ["calcium", "钙", 40.08, 393.4, 5800],
  ["hydrogen", "氢", 1.008, 486.1, 10000],
  ["krypton", "氪", 83.8, 557, 2000],
];

const dopplerWidthKP = quantityKP(
  "doppler-width-of-a-line",
  t("The Doppler width of a line", "谱线的多普勒线宽"),
  both(
    widthIntro,
    `So

$$\\Delta\\lambda_D = \\lambda\\sqrt{\\frac{8kT\\ln 2}{mc^2}}$$

Light, hot atoms give the broadest lines: hydrogen in a hot star smears its lines far more than mercury in a lamp.

> **Watch out.** Only the component of velocity along the line of sight shifts the light, and the full width at half maximum carries the factor $8\\ln 2$, not the $3$ of the rms speed.`,
    `所以

$$\\Delta\\lambda_D = \\lambda\\sqrt{\\frac{8kT\\ln 2}{mc^2}}$$

又轻又热的原子谱线最宽：炽热恒星中的氢比灯中的汞把谱线展宽得多得多。

> **注意。** 只有沿视线的速度分量使光移动；半高全宽带有因子 $8\\ln 2$，不是方均根速率中的 $3$。`,
  ),
  dopplerCases,
  ([en, zh, mass, lambda, temp]) => {
    const ratio = dopplerRatio(mass, temp);
    const dl = lambda * ratio * 1000;
    return {
      prompt: t(
        `${en[0]?.toUpperCase()}${en.slice(1)} atoms (mass $${mass}\\ \\mathrm{u}$) in a gas at $${temp}\\ \\mathrm{K}$ emit a line at $${lambda}\\ \\mathrm{nm}$. What is the Doppler width (full width at half maximum) of the line?`,
        `温度为 $${temp}\\ \\mathrm{K}$ 的气体中的${zh}原子（质量 $${mass}\\ \\mathrm{u}$）发出 $${lambda}\\ \\mathrm{nm}$ 的谱线。谱线的多普勒线宽（半高全宽）是多少？`,
      ),
      answer: dl,
      unit: "pm",
      mistakes: [
        miss(dl / Math.sqrt(Math.LN2), "The full width at half maximum carries ln 2 under the root.", "半高全宽的根号下有 ln 2。"),
        miss(
          dl / 2,
          "That is the half width; the full width is from one half-maximum point to the other.",
          "这是半宽；全宽是从一个半高点到另一个半高点。",
        ),
        miss(
          dl * Math.sqrt(3 / (8 * Math.LN2)),
          "That uses the rms speed √(3kT/m); the width needs the spread of the line-of-sight velocity.",
          "这用的是方均根速率 √(3kT/m)；线宽要用视线方向速度的分布。",
        ),
      ],
      reason: t(
        `$$\\frac{\\Delta\\lambda_D}{\\lambda} = \\sqrt{\\frac{8 \\times 1.381 \\times 10^{-23} \\times ${temp} \\times \\ln 2}{${mass} \\times 1.6605 \\times 10^{-27} \\times (2.998 \\times 10^{8})^2}} = ${sh(ratio)}, \\qquad \\Delta\\lambda_D = ${qv(dl, "pm")}$$`,
        `$$\\frac{\\Delta\\lambda_D}{\\lambda} = \\sqrt{\\frac{8 \\times 1.381 \\times 10^{-23} \\times ${temp} \\times \\ln 2}{${mass} \\times 1.6605 \\times 10^{-27} \\times (2.998 \\times 10^{8})^2}} = ${sh(ratio)}, \\qquad \\Delta\\lambda_D = ${qv(dl, "pm")}$$`,
      ),
      check: t(
        `The width corresponds to speeds of about $c\\,\\frac{\\Delta\\lambda_D}{\\lambda} = ${qv(C_LIGHT * ratio, "m/s")}$, comparable with the thermal speeds of the atoms. ✓`,
        `这个线宽对应约 $c\\,\\frac{\\Delta\\lambda_D}{\\lambda} = ${qv(C_LIGHT * ratio, "m/s")}$ 的速度，与原子的热运动速率相当。✓`,
      ),
    };
  },
);

/** tempCases are the gas in both locales, its atomic mass in u, the wavelength of the line in nm and its Doppler width in pm. */
const tempCases: readonly (readonly [string, string, number, number, number])[] = [
  ["hydrogen", "氢", 1.008, 656.3, 20],
  ["sodium", "钠", 22.99, 589, 2.5],
  ["neon", "氖", 20.18, 632.8, 1.5],
  ["mercury", "汞", 200.6, 546.1, 0.9],
  ["helium", "氦", 4.003, 587.6, 5],
  ["argon", "氩", 39.95, 488, 3],
  ["iron", "铁", 55.85, 438.4, 4.5],
  ["calcium", "钙", 40.08, 393.4, 5],
  ["hydrogen", "氢", 1.008, 486.1, 40],
  ["krypton", "氪", 83.8, 557, 1.2],
  ["caesium", "铯", 132.9, 852.1, 1],
  ["rubidium", "铷", 85.47, 780.2, 1.3],
];

const tempKP = quantityKP(
  "temperature-from-a-doppler-width",
  t("A temperature from a Doppler width", "由多普勒线宽求温度"),
  both(
    widthIntro,
    `Squaring and solving for $T$:

$$T = \\frac{mc^2}{8k\\ln 2}\\left(\\frac{\\Delta\\lambda_D}{\\lambda}\\right)^2$$

Astronomers read the temperatures of stellar atmospheres and of gas clouds between the stars this way.

> **Watch out.** The temperature goes as the **square** of the width.`,
    `平方后解出 $T$：

$$T = \\frac{mc^2}{8k\\ln 2}\\left(\\frac{\\Delta\\lambda_D}{\\lambda}\\right)^2$$

天文学家就是这样读出恒星大气和星际气体云的温度的。

> **注意。** 温度与线宽的**平方**成正比。`,
  ),
  tempCases,
  ([en, zh, mass, lambda, dpm]) => {
    const ratio = dpm / 1000 / lambda;
    const temp = ((mass * AMU * C_LIGHT * C_LIGHT) / (8 * K_B * Math.LN2)) * ratio * ratio;
    return {
      prompt: t(
        `A line of ${en} (mass $${mass}\\ \\mathrm{u}$) at $${lambda}\\ \\mathrm{nm}$ has a Doppler width, full width at half maximum, of $${dpm}\\ \\mathrm{pm}$. What is the temperature of the gas?`,
        `${zh}（质量 $${mass}\\ \\mathrm{u}$）在 $${lambda}\\ \\mathrm{nm}$ 处的谱线的多普勒线宽（半高全宽）为 $${dpm}\\ \\mathrm{pm}$。气体的温度是多少？`,
      ),
      answer: temp,
      unit: "K",
      mistakes: [
        miss(temp * Math.LN2, "Keep ln 2 in the denominator: T = mc²(Δλ/λ)²/(8k ln 2).", "分母里要保留 ln 2：T = mc²(Δλ/λ)²/(8k ln 2)。"),
        miss(temp * 4, "The given width is the full width; do not treat it as the half width.", "给出的是全宽；不要把它当作半宽。"),
        miss(
          temp * ((8 * Math.LN2) / 3),
          "That uses the rms speed; the width needs the line-of-sight spread with 8 ln 2.",
          "这用的是方均根速率；线宽要用带 8 ln 2 的视线方向分布。",
        ),
      ],
      reason: t(
        `$$\\frac{\\Delta\\lambda_D}{\\lambda} = \\frac{${dpm} \\times 10^{-3}}{${lambda}} = ${sh(ratio)}, \\qquad T = \\frac{${mass} \\times 1.6605 \\times 10^{-27} \\times (2.998 \\times 10^{8})^2}{8 \\times 1.381 \\times 10^{-23} \\times \\ln 2} \\times (${sh(ratio)})^2 = ${qv(temp, "K")}$$`,
        `$$\\frac{\\Delta\\lambda_D}{\\lambda} = \\frac{${dpm} \\times 10^{-3}}{${lambda}} = ${sh(ratio)}, \\qquad T = \\frac{${mass} \\times 1.6605 \\times 10^{-27} \\times (2.998 \\times 10^{8})^2}{8 \\times 1.381 \\times 10^{-23} \\times \\ln 2} \\times (${sh(ratio)})^2 = ${qv(temp, "K")}$$`,
      ),
      check: t(
        `At $${qv(temp, "K")}$ the formula gives back $\\Delta\\lambda_D = ${qv(lambda * dopplerRatio(mass, temp) * 1000, "pm")}$. ✓`,
        `在 $${qv(temp, "K")}$ 下公式给回 $\\Delta\\lambda_D = ${qv(lambda * dopplerRatio(mass, temp) * 1000, "pm")}$。✓`,
      ),
    };
  },
);

/** naturalCases are the gas in both locales, its atomic mass in u, the wavelength in nm, the temperature in K and the lifetime of the upper state in ns. */
const naturalCases: readonly (readonly [string, string, number, number, number, number])[] = [
  ["sodium", "钠", 22.99, 589, 500, 16.2],
  ["rubidium", "铷", 85.47, 780.2, 300, 26.2],
  ["caesium", "铯", 132.9, 852.1, 320, 30.5],
  ["hydrogen", "氢", 1.008, 121.6, 1000, 1.6],
  ["mercury", "汞", 200.6, 253.7, 350, 125],
  ["calcium", "钙", 40.08, 422.7, 800, 4.6],
  ["potassium", "钾", 39.1, 766.5, 400, 26.4],
  ["lithium", "锂", 6.94, 670.8, 700, 27.1],
  ["strontium", "锶", 87.62, 460.7, 700, 5.2],
  ["sodium", "钠", 22.99, 589, 300, 16.2],
  ["rubidium", "铷", 85.47, 780.2, 350, 26.2],
  ["mercury", "汞", 200.6, 253.7, 300, 125],
];

const naturalKP = quantityKP(
  "doppler-against-natural-width",
  t("Doppler width against natural width", "多普勒线宽与自然线宽之比"),
  both(
    widthIntro,
    `Compare the two in frequency, with $f = \\frac{c}{\\lambda}$:

$$\\frac{\\Delta f_D}{\\Delta f_N} = \\frac{\\frac{c}{\\lambda}\\sqrt{\\frac{8kT\\ln 2}{mc^2}}}{\\frac{1}{2\\pi\\tau}}$$

In an ordinary gas the Doppler width is usually tens to hundreds of times the natural one; laser spectroscopy of cold atoms or atomic beams is needed to see the natural width.

> **Watch out.** The natural width in frequency is $\\frac{1}{2\\pi\\tau}$, not $\\frac{1}{\\tau}$.`,
    `用频率比较二者，$f = \\frac{c}{\\lambda}$：

$$\\frac{\\Delta f_D}{\\Delta f_N} = \\frac{\\frac{c}{\\lambda}\\sqrt{\\frac{8kT\\ln 2}{mc^2}}}{\\frac{1}{2\\pi\\tau}}$$

在普通气体中，多普勒线宽通常是自然线宽的几十到几百倍；要看到自然线宽，需要对冷原子或原子束做激光光谱。

> **注意。** 以频率表示的自然线宽是 $\\frac{1}{2\\pi\\tau}$，不是 $\\frac{1}{\\tau}$。`,
  ),
  naturalCases,
  ([en, zh, mass, lambda, temp, tau]) => {
    const fd = (C_LIGHT / (lambda * 1e-9)) * dopplerRatio(mass, temp);
    const fn = 1 / (2 * Math.PI * tau * 1e-9);
    const value = fd / fn;
    return {
      prompt: t(
        `The upper state of the $${lambda}\\ \\mathrm{nm}$ line of ${en} (mass $${mass}\\ \\mathrm{u}$) lives $${tau}\\ \\mathrm{ns}$. In a vapour at $${temp}\\ \\mathrm{K}$, how many times the natural width is the Doppler width of the line?`,
        `${zh}（质量 $${mass}\\ \\mathrm{u}$）$${lambda}\\ \\mathrm{nm}$ 谱线的上能态寿命为 $${tau}\\ \\mathrm{ns}$。在温度为 $${temp}\\ \\mathrm{K}$ 的蒸气中，这条谱线的多普勒线宽是自然线宽的多少倍？`,
      ),
      answer: value,
      unit: "",
      mistakes: [
        miss(value / (2 * Math.PI), "The natural width is 1/(2πτ), not 1/τ.", "自然线宽是 1/(2πτ)，不是 1/τ。"),
        miss(value / Math.sqrt(Math.LN2), "The Doppler full width carries ln 2 under the root.", "多普勒全宽的根号下有 ln 2。"),
        miss(
          value / 2,
          "Compare full width with full width; that is half the Doppler width.",
          "要用全宽与全宽相比；这是多普勒线宽的一半。",
        ),
      ],
      reason: t(
        `$$\\Delta f_D = \\frac{2.998 \\times 10^{8}}{${lambda} \\times 10^{-9}} \\times ${sh(dopplerRatio(mass, temp))} = ${qv(fd / 1e6, "MHz")}, \\qquad \\Delta f_N = \\frac{1}{2\\pi \\times ${tau} \\times 10^{-9}} = ${qv(fn / 1e6, "MHz")}$$

$$\\frac{\\Delta f_D}{\\Delta f_N} = ${sh(value)}$$`,
        `$$\\Delta f_D = \\frac{2.998 \\times 10^{8}}{${lambda} \\times 10^{-9}} \\times ${sh(dopplerRatio(mass, temp))} = ${qv(fd / 1e6, "MHz")}, \\qquad \\Delta f_N = \\frac{1}{2\\pi \\times ${tau} \\times 10^{-9}} = ${qv(fn / 1e6, "MHz")}$$

$$\\frac{\\Delta f_D}{\\Delta f_N} = ${sh(value)}$$`,
      ),
      check: t(
        `The Doppler width is far larger, as it is for any warm gas, so the natural width hides inside it. ✓`,
        `多普勒线宽大得多，对任何温热气体都是如此，所以自然线宽藏在它里面。✓`,
      ),
    };
  },
);

/** widthsOfSpectralLines teaches the Doppler and natural widths of spectral lines. */
export const widthsOfSpectralLines: TopicDef = {
  id: "widths-of-spectral-lines",
  title: t("Widths of Spectral Lines", "谱线的宽度"),
  summary: t(
    "Find the Doppler width λ√(8kT ln 2/mc²) of a line, the temperature of a gas from its Doppler width, and how many times the natural width 1/2πτ the Doppler width is.",
    "求谱线的多普勒线宽 λ√(8kT ln 2/mc²)，由多普勒线宽求气体的温度，并求多普勒线宽是自然线宽 1/2πτ 的多少倍。",
  ),
  strand: "modern",
  prerequisites: ["heisenberg-uncertainty-principle", "kinetic-theory-and-equipartition"],
  encompasses: [],
  intro: t(
    `Every spectral line has a width, and the width carries information. The lifetime of the excited state sets a lower limit, but in a gas the motion of the atoms usually broadens the line far more.

Measuring that broadening is a thermometer that works at a distance: it gives the temperatures of the Sun's surface, of glowing nebulae and of the plasma in fusion experiments.

In this lesson you find Doppler widths, temperatures from widths, and how the Doppler width compares with the natural width.`,
    `每条谱线都有宽度，而宽度携带着信息。激发态的寿命给出线宽的下限，但在气体中原子的运动通常使谱线展宽得多。

测量这种展宽就是一支能远距离测量的温度计：它给出太阳表面、发光星云和核聚变实验中等离子体的温度。

这节课求多普勒线宽、由线宽求温度，并比较多普勒线宽与自然线宽。`,
  ),
  knowledgePoints: [dopplerWidthKP, tempKP, naturalKP],
};

// Ionic bonding and lattice energy

const ionicIntro = t(
  `An **ionic bond** forms when a metal atom hands an electron to a non-metal atom and the two ions attract. Forming the ions costs the metal's **ionization energy** $E_I$ but gives back the non-metal's **electron affinity** $E_A$, a net cost of $E_I - E_A$. Bringing the ions to a separation $r$ releases the Coulomb energy

$$\\frac{e^2}{4\\pi\\varepsilon_0 r}, \\qquad \\frac{e^2}{4\\pi\\varepsilon_0} = 1.44\\ \\mathrm{eV \\cdot nm}$$

so the ions win over neutral atoms wherever $\\frac{e^2}{4\\pi\\varepsilon_0 r} > E_I - E_A$. At short range the filled shells of the ions repel and stop them at the bond length $r_0$.`,
  `金属原子把一个电子交给非金属原子、两个离子相互吸引，就形成**离子键**。形成离子要花费金属的**电离能** $E_I$，但非金属的**电子亲和能** $E_A$ 会还回来一部分，净花费为 $E_I - E_A$。把两个离子移到相距 $r$ 处，释放库仑能

$$\\frac{e^2}{4\\pi\\varepsilon_0 r}, \\qquad \\frac{e^2}{4\\pi\\varepsilon_0} = 1.44\\ \\mathrm{eV \\cdot nm}$$

所以只要 $\\frac{e^2}{4\\pi\\varepsilon_0 r} > E_I - E_A$，离子就比中性原子能量低。距离很近时，离子的满壳层相互排斥，使它们停在键长 $r_0$ 处。`,
);

/** ionicCases are a salt, the ionization energy of its metal and the electron affinity of its non-metal in eV, and the bond length of the molecule in nm. */
const ionicCases: readonly (readonly [string, number, number, number])[] = [
  ["NaCl", 5.139, 3.613, 0.236],
  ["KCl", 4.341, 3.613, 0.267],
  ["LiF", 5.392, 3.401, 0.156],
  ["NaF", 5.139, 3.401, 0.193],
  ["KBr", 4.341, 3.364, 0.282],
  ["CsCl", 3.894, 3.613, 0.291],
  ["LiCl", 5.392, 3.613, 0.202],
  ["NaBr", 5.139, 3.364, 0.25],
  ["KF", 4.341, 3.401, 0.217],
  ["RbCl", 4.177, 3.613, 0.279],
  ["NaI", 5.139, 3.059, 0.271],
  ["KI", 4.341, 3.059, 0.305],
];

const bondEnergyKP = quantityKP(
  "energy-to-split-an-ionic-molecule-into-atoms",
  t("The energy to split an ionic molecule into atoms", "把离子分子拆成原子所需的能量"),
  both(
    ionicIntro,
    `Ignoring the small repulsion at $r_0$, the energy needed to pull the molecule apart into **neutral atoms** is

$$D \\approx \\frac{e^2}{4\\pi\\varepsilon_0 r_0} - (E_I - E_A)$$

The Coulomb term alone would leave two ions; the second term turns them back into atoms.

> **Watch out.** The affinity is energy given **back**: it reduces the cost of making the ions.`,
    `忽略 $r_0$ 处很小的排斥，把分子拆成**中性原子**所需的能量为

$$D \\approx \\frac{e^2}{4\\pi\\varepsilon_0 r_0} - (E_I - E_A)$$

单是库仑项会留下两个离子；第二项把它们变回原子。

> **注意。** 亲和能是**还回来**的能量：它减少了形成离子的花费。`,
  ),
  ionicCases,
  ([salt, ei, ea, r0]) => {
    const coulomb = KE2 / r0;
    const d = coulomb - (ei - ea);
    return {
      prompt: t(
        `In a molecule of ${salt} the ions are $${r0}\\ \\mathrm{nm}$ apart. The metal's ionization energy is $${ei}\\ \\mathrm{eV}$ and the non-metal's electron affinity $${ea}\\ \\mathrm{eV}$. Ignoring the repulsion of the ions, how much energy separates the molecule into neutral atoms? (${ke2Tex}.)`,
        `${salt} 分子中两个离子相距 $${r0}\\ \\mathrm{nm}$。金属的电离能为 $${ei}\\ \\mathrm{eV}$，非金属的电子亲和能为 $${ea}\\ \\mathrm{eV}$。忽略离子间的排斥，把分子拆成中性原子需要多少能量？（${ke2Tex}。）`,
      ),
      answer: d,
      unit: "eV",
      mistakes: [
        miss(
          coulomb,
          "That leaves two ions; turning them back into atoms gives back E_I − E_A.",
          "那样得到的是两个离子；把它们变回原子还要扣除 E_I − E_A。",
        ),
        miss(
          coulomb - ei,
          "The electron affinity gives energy back; the net cost of the ions is E_I − E_A.",
          "电子亲和能会还回能量；形成离子的净花费是 E_I − E_A。",
        ),
        miss(
          coulomb - (ei + ea),
          "The affinity is released, not spent: subtract E_I − E_A, not E_I + E_A.",
          "亲和能是释放的，不是花费的：要减去 E_I − E_A，不是 E_I + E_A。",
        ),
      ],
      reason: t(
        `$$\\frac{1.44}{${r0}} = ${qv(coulomb, "eV")}, \\qquad D \\approx ${sh(coulomb)} - (${ei} - ${ea}) = ${qv(d, "eV")}$$`,
        `$$\\frac{1.44}{${r0}} = ${qv(coulomb, "eV")}, \\qquad D \\approx ${sh(coulomb)} - (${ei} - ${ea}) = ${qv(d, "eV")}$$`,
      ),
      check: t(
        `Making the ions costs $${qv(ei - ea, "eV")}$, much less than the $${qv(coulomb, "eV")}$ their attraction releases, so the molecule is bound. ✓`,
        `形成离子花费 $${qv(ei - ea, "eV")}$，远小于它们相互吸引释放的 $${qv(coulomb, "eV")}$，所以分子是束缚的。✓`,
      ),
    };
  },
);

/** latticeCases are a crystal, its Madelung constant, the nearest-neighbour distance in nm and the repulsion exponent. */
const latticeCases: readonly (readonly [string, number, number, number])[] = [
  ["NaCl", 1.748, 0.282, 9],
  ["KCl", 1.748, 0.315, 9],
  ["LiF", 1.748, 0.201, 6],
  ["NaF", 1.748, 0.231, 7],
  ["KBr", 1.748, 0.33, 10],
  ["CsCl", 1.763, 0.357, 10.5],
  ["LiCl", 1.748, 0.257, 7],
  ["NaBr", 1.748, 0.298, 8.5],
  ["KF", 1.748, 0.267, 8],
  ["RbCl", 1.748, 0.329, 9.5],
  ["NaI", 1.748, 0.324, 9.5],
  ["CsBr", 1.763, 0.372, 11],
];

const latticeKP = quantityKP(
  "lattice-energy-with-the-madelung-constant",
  t("The lattice energy with the Madelung constant", "用马德隆常量求晶格能"),
  both(
    ionicIntro,
    `In a crystal each ion feels all the others: six opposite neighbours, twelve like ones a little further, and so on. Summing their Coulomb energies multiplies that of a single pair by the **Madelung constant** $\\alpha$, $1.748$ for the sodium chloride structure and $1.763$ for caesium chloride. A repulsion growing as $\\frac{1}{r^n}$ takes back a fraction $\\frac{1}{n}$, so the energy to take the crystal apart into ions is, per ion pair,

$$U = \\frac{\\alpha e^2}{4\\pi\\varepsilon_0 r_0}\\left(1 - \\frac{1}{n}\\right)$$

> **Watch out.** $r_0$ here is the nearest-neighbour distance in the crystal, larger than in an isolated molecule.`,
    `在晶体中每个离子感受到所有其他离子：六个异号的近邻、稍远处十二个同号的离子，依此类推。把它们的库仑能加起来，相当于把单个离子对的库仑能乘以**马德隆常量** $\\alpha$：氯化钠结构为 $1.748$，氯化铯结构为 $1.763$。按 $\\frac{1}{r^n}$ 增长的排斥要抵消其中的 $\\frac{1}{n}$，所以把晶体拆成离子所需的能量（每个离子对）为

$$U = \\frac{\\alpha e^2}{4\\pi\\varepsilon_0 r_0}\\left(1 - \\frac{1}{n}\\right)$$

> **注意。** 这里的 $r_0$ 是晶体中的最近邻距离，比孤立分子中的键长大。`,
  ),
  latticeCases,
  ([salt, alpha, r0, n]) => {
    const u = ((alpha * KE2) / r0) * (1 - 1 / n);
    return {
      prompt: t(
        `Crystalline ${salt} has Madelung constant $${alpha}$, nearest-neighbour distance $${r0}\\ \\mathrm{nm}$ and repulsion exponent $n = ${n}$. What is its lattice energy per ion pair? (${ke2Tex}.)`,
        `${salt} 晶体的马德隆常量为 $${alpha}$，最近邻距离为 $${r0}\\ \\mathrm{nm}$，排斥指数 $n = ${n}$。它每个离子对的晶格能是多少？（${ke2Tex}。）`,
      ),
      answer: u,
      unit: "eV",
      mistakes: [
        miss(
          (KE2 / r0) * (1 - 1 / n),
          "In a crystal every ion feels all the others: multiply by the Madelung constant.",
          "晶体中每个离子都感受到所有其他离子：要乘以马德隆常量。",
        ),
        miss((alpha * KE2) / r0, "The repulsion takes back a fraction 1/n of the attraction.", "排斥要抵消吸引的 1/n。"),
        miss(
          (alpha * KE2) / r0 / n,
          "The repulsion takes away 1/n of the attraction; it does not leave 1/n.",
          "排斥抵消掉吸引的 1/n，剩下的不是 1/n。",
        ),
      ],
      reason: t(
        `$$U = \\frac{${alpha} \\times 1.44}{${r0}}\\left(1 - \\frac{1}{${n}}\\right) = ${sh((alpha * KE2) / r0)} \\times ${sh(1 - 1 / n)} = ${qv(u, "eV")}$$`,
        `$$U = \\frac{${alpha} \\times 1.44}{${r0}}\\left(1 - \\frac{1}{${n}}\\right) = ${sh((alpha * KE2) / r0)} \\times ${sh(1 - 1 / n)} = ${qv(u, "eV")}$$`,
      ),
      check: t(
        `Per mole that is $${qv((u * E_C * N_A) / 1000, "kJ/mol")}$, the size of measured lattice energies of salts. ✓`,
        `每摩尔为 $${qv((u * E_C * N_A) / 1000, "kJ/mol")}$，与实测的盐的晶格能相当。✓`,
      ),
    };
  },
);

/** crossCases are a pair of elements in both locales, the ionization energy of the metal and the electron affinity of the non-metal in eV. */
const crossCases: readonly (readonly [string, string, number, number])[] = [
  ["sodium and chlorine", "钠和氯", 5.139, 3.613],
  ["potassium and chlorine", "钾和氯", 4.341, 3.613],
  ["lithium and fluorine", "锂和氟", 5.392, 3.401],
  ["sodium and fluorine", "钠和氟", 5.139, 3.401],
  ["potassium and bromine", "钾和溴", 4.341, 3.364],
  ["caesium and chlorine", "铯和氯", 3.894, 3.613],
  ["lithium and chlorine", "锂和氯", 5.392, 3.613],
  ["sodium and iodine", "钠和碘", 5.139, 3.059],
  ["potassium and fluorine", "钾和氟", 4.341, 3.401],
  ["rubidium and chlorine", "铷和氯", 4.177, 3.613],
  ["caesium and fluorine", "铯和氟", 3.894, 3.401],
  ["lithium and iodine", "锂和碘", 5.392, 3.059],
];

const crossKP = quantityKP(
  "distance-where-ions-win",
  t("The distance where ions win", "离子开始占优的距离"),
  both(
    ionicIntro,
    `Far apart, two neutral atoms have the lower energy; close together, the ions do. The crossover is where the Coulomb energy just pays for making the ions:

$$r_c = \\frac{e^2}{4\\pi\\varepsilon_0(E_I - E_A)}$$

As two atoms approach, an electron jumps across at about this distance, which is several times the bond length.

> **Watch out.** Use the net cost $E_I - E_A$, not the ionization energy alone.`,
    `相距很远时两个中性原子能量较低；靠近时离子能量较低。交界处库仑能恰好抵偿形成离子的花费：

$$r_c = \\frac{e^2}{4\\pi\\varepsilon_0(E_I - E_A)}$$

两个原子靠近时，电子大约在这个距离跳过去，它是键长的好几倍。

> **注意。** 要用净花费 $E_I - E_A$，不是单独的电离能。`,
  ),
  crossCases,
  ([en, zh, ei, ea]) => {
    const rc = KE2 / (ei - ea);
    return {
      prompt: t(
        `Atoms of ${en} approach each other. The metal's ionization energy is $${ei}\\ \\mathrm{eV}$ and the non-metal's electron affinity $${ea}\\ \\mathrm{eV}$. Within what separation does a pair of ions have less energy than the two neutral atoms? (${ke2Tex}.)`,
        `${zh}的原子相互靠近。金属的电离能为 $${ei}\\ \\mathrm{eV}$，非金属的电子亲和能为 $${ea}\\ \\mathrm{eV}$。在多大的距离以内，一对离子的能量比两个中性原子低？（${ke2Tex}。）`,
      ),
      answer: rc,
      unit: "nm",
      mistakes: [
        miss(KE2 / ei, "The electron affinity is given back: the net cost is E_I − E_A.", "电子亲和能会还回来：净花费是 E_I − E_A。"),
        miss(KE2 / (ei + ea), "The affinity is released, so subtract it from E_I.", "亲和能是释放的，所以要从 E_I 中减去。"),
        miss(KE2 / ea, "Making the ions costs E_I − E_A, not the affinity alone.", "形成离子的花费是 E_I − E_A，不是单独的亲和能。"),
      ],
      reason: t(
        `$$r_c = \\frac{1.44}{${ei} - ${ea}} = \\frac{1.44}{${sh(ei - ea)}} = ${qv(rc, "nm")}$$`,
        `$$r_c = \\frac{1.44}{${ei} - ${ea}} = \\frac{1.44}{${sh(ei - ea)}} = ${qv(rc, "nm")}$$`,
      ),
      check: t(
        `At $${qv(rc, "nm")}$ the Coulomb energy $\\frac{1.44}{${sh(rc)}} = ${qv(KE2 / rc, "eV")}$ just equals the cost of the ions. ✓`,
        `在 $${qv(rc, "nm")}$ 处库仑能 $\\frac{1.44}{${sh(rc)}} = ${qv(KE2 / rc, "eV")}$ 恰好等于形成离子的花费。✓`,
      ),
    };
  },
);

/** ionicBondingAndLatticeEnergy teaches the energetics of ionic molecules and crystals. */
export const ionicBondingAndLatticeEnergy: TopicDef = {
  id: "ionic-bonding-and-lattice-energy",
  title: t("Ionic Bonding and Lattice Energy", "离子键与晶格能"),
  summary: t(
    "Find the energy to split an ionic molecule into atoms from the Coulomb energy, ionization energy and electron affinity, the lattice energy of a crystal with the Madelung constant, and the distance within which ions have the lower energy.",
    "由库仑能、电离能和电子亲和能求把离子分子拆成原子所需的能量，用马德隆常量求晶体的晶格能，并求离子在多大距离以内能量较低。",
  ),
  strand: "modern",
  prerequisites: ["molecular-bonds-and-rotational-spectra"],
  encompasses: [],
  intro: t(
    `Taking an electron from sodium costs $5.1\\ \\mathrm{eV}$, and chlorine gives back only $3.6\\ \\mathrm{eV}$ when it takes the electron. Yet salt is one of the most stable substances there is.

The difference is paid by electricity: two ions a quarter of a nanometre apart attract with several electronvolts. In a crystal every ion is surrounded by opposite charges, and the energy grows further.

In this lesson you find the energy of an ionic bond, the lattice energy of a salt crystal and the distance at which an electron jumps from one atom to the other.`,
    `从钠夺走一个电子要花 $5.1\\ \\mathrm{eV}$，氯得到电子时只还回 $3.6\\ \\mathrm{eV}$。可是食盐却是最稳定的物质之一。

差额由电力支付：相距四分之一纳米的两个离子相互吸引的能量有好几电子伏。在晶体中每个离子都被异号电荷包围，能量还会更大。

这节课求离子键的能量、盐晶体的晶格能，以及电子从一个原子跳到另一个原子的距离。`,
  ),
  knowledgePoints: [bondEnergyKP, latticeKP, crossKP],
};

// Electrical conduction in metals

const drudeIntro = t(
  `In the **free-electron model** of a metal, $n$ conduction electrons per cubic metre move freely between collisions with the vibrating ions and with defects. An electric field speeds each electron up for a mean time $\\tau$ before a collision resets it, giving a drift speed $v_d = \\frac{eE\\tau}{m}$ and a conductivity

$$\\sigma = \\frac{1}{\\rho} = \\frac{ne^2\\tau}{m}$$

The electrons themselves move much faster than they drift. They fill the levels up to the **Fermi energy** $E_F$, and those that carry current move at the **Fermi speed** $v_F = \\sqrt{\\frac{2E_F}{m}}$.`,
  `在金属的**自由电子模型**中，每立方米有 $n$ 个传导电子，它们在与振动的离子和缺陷碰撞之间自由运动。电场使每个电子加速一段平均时间 $\\tau$，然后碰撞使它重新开始，得到漂移速率 $v_d = \\frac{eE\\tau}{m}$ 和电导率

$$\\sigma = \\frac{1}{\\rho} = \\frac{ne^2\\tau}{m}$$

电子本身的运动比漂移快得多。它们把能级填到**费米能** $E_F$，而传导电流的电子以**费米速率** $v_F = \\sqrt{\\frac{2E_F}{m}}$ 运动。`,
);

/** metalCases are the metal in both locales, its electron density in 10²⁸ m⁻³, resistivity at room temperature in 10⁻⁸ Ω·m and Fermi energy in eV. */
const metalCases: readonly (readonly [string, string, number, number, number])[] = [
  ["copper", "铜", 8.47, 1.68, 7],
  ["silver", "银", 5.86, 1.59, 5.49],
  ["gold", "金", 5.9, 2.44, 5.53],
  ["aluminium", "铝", 18.1, 2.65, 11.7],
  ["sodium", "钠", 2.65, 4.77, 3.24],
  ["potassium", "钾", 1.4, 7.2, 2.12],
  ["lithium", "锂", 4.7, 9.28, 4.74],
  ["magnesium", "镁", 8.61, 4.39, 7.08],
  ["zinc", "锌", 13.2, 5.9, 9.47],
  ["iron", "铁", 17, 9.7, 11.1],
  ["lead", "铅", 13.2, 20.8, 9.47],
  ["caesium", "铯", 0.91, 20.5, 1.59],
];

/** collisionTime is the mean time between collisions in s from the electron density in 10²⁸ m⁻³ and the resistivity in 10⁻⁸ Ω·m. */
const collisionTime = (n: number, rho: number): number => M_E / (n * 1e28 * E_C * E_C * rho * 1e-8);

const tauKP = quantityKP(
  "mean-time-between-collisions",
  t("The mean time between collisions", "平均碰撞时间"),
  both(
    drudeIntro,
    `Turned round, the resistivity gives the mean time between collisions:

$$\\tau = \\frac{m}{ne^2\\rho}$$

For good conductors at room temperature it is a few times $10^{-14}\\ \\mathrm{s}$, tens of femtoseconds.

> **Watch out.** The charge enters **squared**: once in the force on the electron and once in the current it carries.`,
    `反过来，由电阻率可以求平均碰撞时间：

$$\\tau = \\frac{m}{ne^2\\rho}$$

室温下良导体的平均碰撞时间为几倍 $10^{-14}\\ \\mathrm{s}$，即几十飞秒。

> **注意。** 电荷要**平方**：一次在电子受的力中，一次在它携带的电流中。`,
  ),
  metalCases,
  ([en, zh, n, rho]) => {
    const tau = collisionTime(n, rho);
    return {
      prompt: t(
        `${en[0]?.toUpperCase()}${en.slice(1)} has $${n} \\times 10^{28}$ conduction electrons per cubic metre and resistivity $${rho} \\times 10^{-8}\\ \\mathrm{\\Omega \\cdot m}$ at room temperature. What is the mean time between collisions of its electrons? ($m_e = 9.109 \\times 10^{-31}\\ \\mathrm{kg}$, $e = 1.602 \\times 10^{-19}\\ \\mathrm{C}$.)`,
        `室温下${zh}每立方米有 $${n} \\times 10^{28}$ 个传导电子，电阻率为 $${rho} \\times 10^{-8}\\ \\mathrm{\\Omega \\cdot m}$。它的电子的平均碰撞时间是多少？（$m_e = 9.109 \\times 10^{-31}\\ \\mathrm{kg}$，$e = 1.602 \\times 10^{-19}\\ \\mathrm{C}$。）`,
      ),
      answer: tau * 1e15,
      unit: "fs",
      mistakes: [
        miss(tau * E_C * 1e15, "The charge enters squared: σ = ne²τ/m.", "电荷要平方：σ = ne²τ/m。"),
        miss(
          ((M_E * rho * 1e-8) / (n * 1e28 * E_C * E_C)) * 1e15,
          "Resistivity is 1/σ: τ = m/(ne²ρ), with ρ in the denominator.",
          "电阻率是 1/σ：τ = m/(ne²ρ)，ρ 在分母上。",
        ),
      ],
      reason: t(
        `$$\\tau = \\frac{9.109 \\times 10^{-31}}{${n} \\times 10^{28} \\times (1.602 \\times 10^{-19})^2 \\times ${rho} \\times 10^{-8}} = ${qv(tau, "s")} = ${qv(tau * 1e15, "fs")}$$`,
        `$$\\tau = \\frac{9.109 \\times 10^{-31}}{${n} \\times 10^{28} \\times (1.602 \\times 10^{-19})^2 \\times ${rho} \\times 10^{-8}} = ${qv(tau, "s")} = ${qv(tau * 1e15, "fs")}$$`,
      ),
      check: t(
        `Back again: $\\frac{ne^2\\tau}{m} = ${sh((n * 1e28 * E_C * E_C * tau) / M_E)}\\ \\mathrm{S/m}$, whose inverse is the resistivity given. ✓`,
        `反算：$\\frac{ne^2\\tau}{m} = ${sh((n * 1e28 * E_C * E_C * tau) / M_E)}\\ \\mathrm{S/m}$，其倒数就是给出的电阻率。✓`,
      ),
    };
  },
);

const pathKP = quantityKP(
  "mean-free-path-of-conduction-electrons",
  t("The mean free path of conduction electrons", "传导电子的平均自由程"),
  both(
    drudeIntro,
    `Between collisions an electron travels at the Fermi speed, so its **mean free path** is

$$\\lambda = v_F\\tau = \\sqrt{\\frac{2E_F}{m}}\\,\\frac{m}{ne^2\\rho}$$

In copper it is about forty nanometres, a hundred or so spacings of the lattice: a perfect lattice would not scatter electrons at all, and only vibrations and defects do.

> **Watch out.** Use the Fermi speed, not the classical thermal speed $\\sqrt{\\frac{3kT}{m}}$, which is ten times too small.`,
    `电子在两次碰撞之间以费米速率运动，所以它的**平均自由程**为

$$\\lambda = v_F\\tau = \\sqrt{\\frac{2E_F}{m}}\\,\\frac{m}{ne^2\\rho}$$

铜中约为四十纳米，相当于一百多个晶格间距：完美的晶格根本不散射电子，只有振动和缺陷才散射。

> **注意。** 要用费米速率，不是经典热运动速率 $\\sqrt{\\frac{3kT}{m}}$，后者小了约十倍。`,
  ),
  metalCases,
  ([en, zh, n, rho, ef]) => {
    const tau = collisionTime(n, rho);
    const vf = Math.sqrt((2 * ef * E_C) / M_E);
    const path = vf * tau * 1e9;
    return {
      prompt: t(
        `${en[0]?.toUpperCase()}${en.slice(1)} has $${n} \\times 10^{28}$ conduction electrons per cubic metre, resistivity $${rho} \\times 10^{-8}\\ \\mathrm{\\Omega \\cdot m}$ at room temperature and Fermi energy $${ef}\\ \\mathrm{eV}$. What is the mean free path of its conduction electrons? ($m_e = 9.109 \\times 10^{-31}\\ \\mathrm{kg}$, $e = 1.602 \\times 10^{-19}\\ \\mathrm{C}$.)`,
        `室温下${zh}每立方米有 $${n} \\times 10^{28}$ 个传导电子，电阻率为 $${rho} \\times 10^{-8}\\ \\mathrm{\\Omega \\cdot m}$，费米能为 $${ef}\\ \\mathrm{eV}$。它的传导电子的平均自由程是多少？（$m_e = 9.109 \\times 10^{-31}\\ \\mathrm{kg}$，$e = 1.602 \\times 10^{-19}\\ \\mathrm{C}$。）`,
      ),
      answer: path,
      unit: "nm",
      mistakes: [
        miss(
          Math.sqrt((3 * K_B * 300) / M_E) * tau * 1e9,
          "The electrons move at the Fermi speed, not the classical thermal speed √(3kT/m).",
          "电子以费米速率运动，不是经典热运动速率 √(3kT/m)。",
        ),
        miss(
          Math.sqrt((ef * E_C) / M_E) * tau * 1e9,
          "The Fermi speed is √(2E_F/m): kinetic energy is ½mv².",
          "费米速率是 √(2E_F/m)：动能是 ½mv²。",
        ),
        miss(path * E_C, "The charge enters τ squared: τ = m/(ne²ρ).", "τ 中的电荷要平方：τ = m/(ne²ρ)。"),
      ],
      reason: t(
        `$$\\tau = \\frac{m}{ne^2\\rho} = ${qv(tau, "s")}, \\qquad v_F = \\sqrt{\\frac{2 \\times ${ef} \\times 1.602 \\times 10^{-19}}{9.109 \\times 10^{-31}}} = ${qv(vf, "m/s")}$$

$$\\lambda = v_F\\tau = ${qv(path, "nm")}$$`,
        `$$\\tau = \\frac{m}{ne^2\\rho} = ${qv(tau, "s")}, \\qquad v_F = \\sqrt{\\frac{2 \\times ${ef} \\times 1.602 \\times 10^{-19}}{9.109 \\times 10^{-31}}} = ${qv(vf, "m/s")}$$

$$\\lambda = v_F\\tau = ${qv(path, "nm")}$$`,
      ),
      check: t(
        `The path is many times the spacing of the atoms, about $${qv(1e9 / Math.cbrt(n * 1e28), "nm")}$ between conduction electrons. ✓`,
        `自由程是原子间距的许多倍；传导电子之间的距离约为 $${qv(1e9 / Math.cbrt(n * 1e28), "nm")}$。✓`,
      ),
    };
  },
);

/** driftCases are the metal in both locales, its electron density in 10²⁸ m⁻³, its Fermi energy in eV and the current density in A/mm². */
const driftCases: readonly (readonly [string, string, number, number, number])[] = [
  ["copper", "铜", 8.47, 7, 1],
  ["silver", "银", 5.86, 5.49, 2],
  ["gold", "金", 5.9, 5.53, 0.5],
  ["aluminium", "铝", 18.1, 11.7, 3],
  ["sodium", "钠", 2.65, 3.24, 1.5],
  ["copper", "铜", 8.47, 7, 6],
  ["potassium", "钾", 1.4, 2.12, 0.8],
  ["lithium", "锂", 4.7, 4.74, 2.5],
  ["magnesium", "镁", 8.61, 7.08, 4],
  ["zinc", "锌", 13.2, 9.47, 1.2],
  ["aluminium", "铝", 18.1, 11.7, 0.3],
  ["silver", "银", 5.86, 5.49, 10],
];

const driftKP = quantityKP(
  "fermi-speed-against-drift-speed",
  t("The Fermi speed against the drift speed", "费米速率与漂移速率之比"),
  both(
    drudeIntro,
    `A current density $J$ needs only a drift speed

$$v_d = \\frac{J}{ne}$$

a fraction of a millimetre per second in household wires, while each electron rushes about at $v_F$, a million metres per second or more. The current is a tiny bias on a fast random motion.

> **Watch out.** Convert $\\mathrm{A/mm^2}$ to $\\mathrm{A/m^2}$: multiply by $10^6$.`,
    `电流密度 $J$ 只需要漂移速率

$$v_d = \\frac{J}{ne}$$

家用导线中不到每秒一毫米，而每个电子以 $v_F$ 横冲直撞，达到每秒一百万米以上。电流只是快速无规则运动上的一点点偏向。

> **注意。** 要把 $\\mathrm{A/mm^2}$ 换成 $\\mathrm{A/m^2}$：乘以 $10^6$。`,
  ),
  driftCases,
  ([en, zh, n, ef, j]) => {
    const vf = Math.sqrt((2 * ef * E_C) / M_E);
    const vd = (j * 1e6) / (n * 1e28 * E_C);
    const value = vf / vd;
    return {
      prompt: t(
        `${/^[aeiou]/.test(en) ? "An" : "A"} ${en} wire carries $${j}\\ \\mathrm{A/mm^2}$. The metal has $${n} \\times 10^{28}$ conduction electrons per cubic metre and Fermi energy $${ef}\\ \\mathrm{eV}$. How many times the drift speed is the Fermi speed? ($m_e = 9.109 \\times 10^{-31}\\ \\mathrm{kg}$, $e = 1.602 \\times 10^{-19}\\ \\mathrm{C}$.)`,
        `一根${zh}导线中的电流密度为 $${j}\\ \\mathrm{A/mm^2}$。这种金属每立方米有 $${n} \\times 10^{28}$ 个传导电子，费米能为 $${ef}\\ \\mathrm{eV}$。费米速率是漂移速率的多少倍？（$m_e = 9.109 \\times 10^{-31}\\ \\mathrm{kg}$，$e = 1.602 \\times 10^{-19}\\ \\mathrm{C}$。）`,
      ),
      answer: value,
      unit: "",
      mistakes: [
        miss(value * 1e6, "Convert A/mm² to A/m² before finding the drift speed.", "求漂移速率前要把 A/mm² 换成 A/m²。"),
        miss(value / Math.SQRT2, "The Fermi speed is √(2E_F/m), not √(E_F/m).", "费米速率是 √(2E_F/m)，不是 √(E_F/m)。"),
        miss(
          Math.sqrt((3 * K_B * 300) / M_E) / vd,
          "The electrons move at the Fermi speed, not the classical thermal speed.",
          "电子以费米速率运动，不是经典热运动速率。",
        ),
      ],
      reason: t(
        `$$v_d = \\frac{${j} \\times 10^{6}}{${n} \\times 10^{28} \\times 1.602 \\times 10^{-19}} = ${qv(vd, "m/s")}, \\qquad v_F = \\sqrt{\\frac{2 \\times ${ef} \\times 1.602 \\times 10^{-19}}{9.109 \\times 10^{-31}}} = ${qv(vf, "m/s")}$$

$$\\frac{v_F}{v_d} = ${sh(value)}$$`,
        `$$v_d = \\frac{${j} \\times 10^{6}}{${n} \\times 10^{28} \\times 1.602 \\times 10^{-19}} = ${qv(vd, "m/s")}, \\qquad v_F = \\sqrt{\\frac{2 \\times ${ef} \\times 1.602 \\times 10^{-19}}{9.109 \\times 10^{-31}}} = ${qv(vf, "m/s")}$$

$$\\frac{v_F}{v_d} = ${sh(value)}$$`,
      ),
      check: t(
        `At $${qv(vd * 1000, "mm/s")}$ an electron drifts along a metre of wire in $${qv(1 / vd / 60, "min")}$, though the signal travels near the speed of light. ✓`,
        `以 $${qv(vd * 1000, "mm/s")}$ 漂移，电子沿一米导线要走 $${qv(1 / vd / 60, "min")}$，而信号却以接近光速传播。✓`,
      ),
    };
  },
);

/** electricalConductionInMetals teaches the free-electron model of conduction: collision times, mean free paths and the drift speed against the Fermi speed. */
export const electricalConductionInMetals: TopicDef = {
  id: "electrical-conduction-in-metals",
  title: t("Electrical Conduction in Metals", "金属的导电"),
  summary: t(
    "Use the free-electron model σ = ne²τ/m to find the mean time between collisions from the resistivity, the mean free path v_Fτ, and how many times the drift speed the Fermi speed is.",
    "用自由电子模型 σ = ne²τ/m 由电阻率求平均碰撞时间，求平均自由程 v_Fτ，并求费米速率是漂移速率的多少倍。",
  ),
  strand: "modern",
  prerequisites: ["classical-and-quantum-distributions", "resistivity"],
  encompasses: [],
  intro: t(
    `A copper wire holds about $10^{29}$ free electrons in every cubic metre, a sea of charge that moves at the slightest push. Why does it resist at all?

The free-electron model answers: electrons race about at the Fermi speed, are knocked off course every few tens of femtoseconds, and drift along the wire only a fraction of a millimetre each second. Quantum mechanics explains why they travel so far between collisions.

In this lesson you find collision times, mean free paths and the ratio of the Fermi speed to the drift speed.`,
    `一根铜导线每立方米含约 $10^{29}$ 个自由电子，是一片稍加推动就会运动的电荷海洋。它为什么还会有电阻？

自由电子模型的回答是：电子以费米速率四处飞奔，每隔几十飞秒就被撞得改变方向，沿导线每秒只漂移不到一毫米。量子力学则说明了它们为什么能在两次碰撞之间走那么远。

这节课求碰撞时间、平均自由程，以及费米速率与漂移速率之比。`,
  ),
  knowledgePoints: [tauKP, pathKP, driftKP],
};

// Populations of rotational levels

const rotIntro = t(
  `A diatomic molecule rotates with energies $E_J = BJ(J + 1)$, $J = 0, 1, 2, \\dots$, where $B = \\frac{\\hbar^2}{2I}$ is its **rotational constant**. The level $J$ holds $2J + 1$ states, one for each $m_J$. In a gas at temperature $T$ the Boltzmann factor weights each state, so relative to the ground level

$$\\frac{N_J}{N_0} = (2J + 1)\\,e^{-BJ(J + 1)/kT}$$

The degeneracy grows with $J$ while the exponential falls, so the population first rises, peaks, then dies away. The strongest lines of a rotational spectrum come from the most populated levels. Take ${kEvTex}.`,
  `双原子分子转动的能量为 $E_J = BJ(J + 1)$，$J = 0, 1, 2, \\dots$，其中 $B = \\frac{\\hbar^2}{2I}$ 是它的**转动常量**。能级 $J$ 有 $2J + 1$ 个状态，每个 $m_J$ 一个。在温度为 $T$ 的气体中，玻尔兹曼因子给每个状态加权，所以相对于基态能级

$$\\frac{N_J}{N_0} = (2J + 1)\\,e^{-BJ(J + 1)/kT}$$

简并度随 $J$ 增大而指数因子减小，所以布居数先升后降，有一个峰值。转动光谱最强的谱线来自布居最多的能级。取 ${kEvTex}。`,
);

/** popCases are the molecule, its rotational constant in meV, the level J and the temperature in K. */
const popCases: readonly (readonly [string, number, number, number])[] = [
  ["CO", 0.2394, 7, 300],
  ["HCl", 1.313, 3, 300],
  ["HBr", 1.0495, 4, 300],
  ["HI", 0.7967, 5, 300],
  ["HF", 2.599, 2, 500],
  ["NO", 0.2114, 8, 400],
  ["CS", 0.1017, 10, 300],
  ["LiH", 0.9315, 3, 600],
  ["CO", 0.2394, 15, 1000],
  ["HCl", 1.313, 6, 1000],
  ["ICl", 0.01416, 30, 300],
  ["HF", 2.599, 4, 1500],
];

const popKP = quantityKP(
  "population-of-a-rotational-level",
  t("The population of a rotational level", "转动能级的布居数"),
  both(
    rotIntro,
    `Work out $kT$ in the same unit as $B$, here meV, then the exponent $\\frac{BJ(J + 1)}{kT}$, and multiply by the degeneracy.

> **Watch out.** The level $J$ contains $2J + 1$ states; the ratio can exceed 1 even though each state is less likely than the ground state.`,
    `先用与 $B$ 相同的单位（这里是 meV）算出 $kT$，再算指数 $\\frac{BJ(J + 1)}{kT}$，然后乘以简并度。

> **注意。** 能级 $J$ 包含 $2J + 1$ 个状态；虽然每个状态都不如基态可能，比值仍可以大于 1。`,
  ),
  popCases,
  ([mol, b, j, temp]) => {
    const kt = K_EV * temp * 1000;
    const x = (b * j * (j + 1)) / kt;
    const ratio = (2 * j + 1) * Math.exp(-x);
    return {
      prompt: t(
        `A gas of ${mol} molecules, rotational constant $B = ${b}\\ \\mathrm{meV}$, is at $${temp}\\ \\mathrm{K}$. How many molecules are in the level $J = ${j}$ for each one in $J = 0$?`,
        `${mol} 分子气体的转动常量 $B = ${b}\\ \\mathrm{meV}$，温度为 $${temp}\\ \\mathrm{K}$。$J = 0$ 能级上每有一个分子，$J = ${j}$ 能级上有多少个分子？`,
      ),
      answer: ratio,
      unit: "",
      mistakes: [
        miss(Math.exp(-x), "The level J holds 2J + 1 states; multiply by the degeneracy.", "能级 J 有 2J + 1 个状态；要乘以简并度。"),
        miss((2 * j + 1) * Math.exp((-b * j * j) / kt), "The rotational energy is BJ(J + 1), not BJ².", "转动能是 BJ(J + 1)，不是 BJ²。"),
      ],
      reason: t(
        `$$kT = 8.617 \\times 10^{-5} \\times ${temp} = ${qv(kt, "meV")}, \\qquad \\frac{BJ(J + 1)}{kT} = \\frac{${b} \\times ${j * (j + 1)}}{${sh(kt)}} = ${sh(x)}$$

$$\\frac{N_{${j}}}{N_0} = ${2 * j + 1} \\times e^{-${sh(x)}} = ${sh(ratio)}$$`,
        `$$kT = 8.617 \\times 10^{-5} \\times ${temp} = ${qv(kt, "meV")}, \\qquad \\frac{BJ(J + 1)}{kT} = \\frac{${b} \\times ${j * (j + 1)}}{${sh(kt)}} = ${sh(x)}$$

$$\\frac{N_{${j}}}{N_0} = ${2 * j + 1} \\times e^{-${sh(x)}} = ${sh(ratio)}$$`,
      ),
      check: t(
        `Each single state of $J = ${j}$ is $e^{-${sh(x)}} = ${sh(Math.exp(-x))}$ as likely as the ground state, and there are $${2 * j + 1}$ of them. ✓`,
        `$J = ${j}$ 的每个单一状态的可能性是基态的 $e^{-${sh(x)}} = ${sh(Math.exp(-x))}$ 倍，而这样的状态有 $${2 * j + 1}$ 个。✓`,
      ),
    };
  },
);

/** peakCases are the molecule, its rotational constant in meV and the temperature in K. */
const peakCases: readonly (readonly [string, number, number])[] = [
  ["CO", 0.2394, 300],
  ["CO", 0.2394, 1000],
  ["HCl", 1.313, 300],
  ["CS", 0.1017, 1000],
  ["HBr", 1.0495, 700],
  ["HI", 0.7967, 400],
  ["HF", 2.599, 300],
  ["CO", 0.2394, 1500],
  ["CS", 0.1017, 300],
  ["ICl", 0.01416, 300],
  ["NO", 0.2114, 500],
  ["NO", 0.2114, 1000],
];

/** peakJ is the level J of greatest population, treated as continuous, for rotational constant b and kT in the same unit. */
const peakJ = (b: number, kt: number): number => Math.sqrt(kt / (2 * b)) - 0.5;

const peakKP = quantityKP(
  "most-populated-rotational-level",
  t("The most populated rotational level", "布居最多的转动能级"),
  both(
    rotIntro,
    `Treat $J$ as continuous and set the derivative of $(2J + 1)e^{-BJ(J + 1)/kT}$ to zero. Since $\\frac{d}{dJ}[J(J + 1)] = 2J + 1$, the condition is $2 = \\frac{B(2J + 1)^2}{kT}$, so

$$J_{\\max} = \\sqrt{\\frac{kT}{2B}} - \\frac{1}{2}$$

rounded to the nearest whole number.

> **Watch out.** It is $\\frac{kT}{2B}$ under the root, and the root is taken before subtracting $\\frac{1}{2}$.`,
    `把 $J$ 看作连续变量，令 $(2J + 1)e^{-BJ(J + 1)/kT}$ 的导数为零。由于 $\\frac{d}{dJ}[J(J + 1)] = 2J + 1$，条件是 $2 = \\frac{B(2J + 1)^2}{kT}$，所以

$$J_{\\max} = \\sqrt{\\frac{kT}{2B}} - \\frac{1}{2}$$

再取最接近的整数。

> **注意。** 根号下是 $\\frac{kT}{2B}$，先开方再减 $\\frac{1}{2}$。`,
  ),
  peakCases,
  ([mol, b, temp]) => {
    const kt = K_EV * temp * 1000;
    const exact = peakJ(b, kt);
    const j = Math.round(exact);
    return {
      prompt: t(
        `Which rotational level $J$ holds the most molecules in a gas of ${mol}, with $B = ${b}\\ \\mathrm{meV}$, at $${temp}\\ \\mathrm{K}$?`,
        `温度为 $${temp}\\ \\mathrm{K}$ 的 ${mol} 气体（$B = ${b}\\ \\mathrm{meV}$）中，哪个转动能级 $J$ 上的分子最多？`,
      ),
      answer: j,
      unit: "",
      mistakes: [
        miss(
          Math.round(Math.sqrt(kt / b) - 0.5),
          "The condition gives (2J + 1)² = 2kT/B, so kT/2B is under the root.",
          "条件给出 (2J + 1)² = 2kT/B，所以根号下是 kT/2B。",
        ),
        miss(Math.round(kt / (2 * b) - 0.5), "Take the square root of kT/2B.", "要对 kT/2B 开平方。"),
        miss(
          Math.round(Math.sqrt(kt / b + 0.25) - 0.5),
          "That is the level whose energy BJ(J + 1) equals kT; the peak is where the derivative is zero.",
          "这是能量 BJ(J + 1) 等于 kT 的能级；峰值在导数为零处。",
        ),
      ],
      reason: t(
        `$$kT = ${qv(kt, "meV")}, \\qquad J_{\\max} = \\sqrt{\\frac{${sh(kt)}}{2 \\times ${b}}} - \\frac{1}{2} = ${sh(exact)} \\approx ${j}$$`,
        `$$kT = ${qv(kt, "meV")}, \\qquad J_{\\max} = \\sqrt{\\frac{${sh(kt)}}{2 \\times ${b}}} - \\frac{1}{2} = ${sh(exact)} \\approx ${j}$$`,
      ),
      check: t(
        `Compared with $J = ${j}$, the neighbours hold $${sh(((2 * j - 1) * Math.exp((-b * (j - 1) * j) / kt)) / ((2 * j + 1) * Math.exp((-b * j * (j + 1)) / kt)))}$ and $${sh(((2 * j + 3) * Math.exp((-b * (j + 1) * (j + 2)) / kt)) / ((2 * j + 1) * Math.exp((-b * j * (j + 1)) / kt)))}$ times as many, both less. ✓`,
        `与 $J = ${j}$ 相比，相邻能级的分子数分别是它的 $${sh(((2 * j - 1) * Math.exp((-b * (j - 1) * j) / kt)) / ((2 * j + 1) * Math.exp((-b * j * (j + 1)) / kt)))}$ 和 $${sh(((2 * j + 3) * Math.exp((-b * (j + 1) * (j + 2)) / kt)) / ((2 * j + 1) * Math.exp((-b * j * (j + 1)) / kt)))}$ 倍，都更少。✓`,
      ),
    };
  },
);

/** strongestCases are the molecule, its rotational constant in meV and the most populated level. */
const strongestCases: readonly (readonly [string, number, number])[] = [
  ["CO", 0.2394, 7],
  ["HCl", 1.313, 3],
  ["HBr", 1.0495, 4],
  ["HI", 0.7967, 5],
  ["HF", 2.599, 3],
  ["NO", 0.2114, 9],
  ["CS", 0.1017, 12],
  ["ICl", 0.01416, 25],
  ["LiH", 0.9315, 5],
  ["CO", 0.2394, 20],
  ["HCl", 1.313, 8],
  ["NO", 0.2114, 15],
];

const strongestKP = quantityKP(
  "temperature-from-the-strongest-level",
  t("A temperature from the most populated level", "由布居最多的能级求温度"),
  both(
    rotIntro,
    `Turning $J_{\\max} = \\sqrt{\\frac{kT}{2B}} - \\frac{1}{2}$ round gives a thermometer:

$$T = \\frac{2B}{k}\\left(J_{\\max} + \\frac{1}{2}\\right)^2$$

Astronomers use it to take the temperature of molecular clouds and of the atmospheres of cool stars and planets.

> **Watch out.** Add $\\frac{1}{2}$ to $J_{\\max}$ before squaring.`,
    `把 $J_{\\max} = \\sqrt{\\frac{kT}{2B}} - \\frac{1}{2}$ 反过来就得到一支温度计：

$$T = \\frac{2B}{k}\\left(J_{\\max} + \\frac{1}{2}\\right)^2$$

天文学家用它测量分子云以及低温恒星和行星大气的温度。

> **注意。** 先给 $J_{\\max}$ 加上 $\\frac{1}{2}$，再平方。`,
  ),
  strongestCases,
  ([mol, b, j]) => {
    const temp = ((2 * b) / 1000 / K_EV) * (j + 0.5) ** 2;
    return {
      prompt: t(
        `In the spectrum of a gas of ${mol} ($B = ${b}\\ \\mathrm{meV}$), the most populated rotational level is $J = ${j}$. Estimate the temperature of the gas.`,
        `${mol} 气体（$B = ${b}\\ \\mathrm{meV}$）的光谱显示，布居最多的转动能级是 $J = ${j}$。估计气体的温度。`,
      ),
      answer: temp,
      unit: "K",
      mistakes: [
        miss(temp / 2, "The peak satisfies kT = 2B(J + ½)²; keep the factor 2.", "峰值满足 kT = 2B(J + ½)²；不要丢掉因子 2。"),
        miss(((2 * b) / 1000 / K_EV) * j * j, "Add ½ to J before squaring.", "平方前要给 J 加上 ½。"),
        miss(
          (b / 1000 / K_EV) * j * (j + 1),
          "The peak is not where E_J = kT; it is where kT = 2B(J + ½)².",
          "峰值不在 E_J = kT 处，而在 kT = 2B(J + ½)² 处。",
        ),
      ],
      reason: t(
        `$$T = \\frac{2 \\times ${b} \\times 10^{-3}}{8.617 \\times 10^{-5}} \\times \\left(${j} + \\frac{1}{2}\\right)^2 = ${qv(temp, "K")}$$`,
        `$$T = \\frac{2 \\times ${b} \\times 10^{-3}}{8.617 \\times 10^{-5}} \\times \\left(${j} + \\frac{1}{2}\\right)^2 = ${qv(temp, "K")}$$`,
      ),
      check: t(
        `At $${qv(temp, "K")}$, $\\sqrt{\\frac{kT}{2B}} - \\frac{1}{2} = ${sh(peakJ(b, K_EV * temp * 1000))}$. ✓`,
        `在 $${qv(temp, "K")}$ 下，$\\sqrt{\\frac{kT}{2B}} - \\frac{1}{2} = ${sh(peakJ(b, K_EV * temp * 1000))}$。✓`,
      ),
    };
  },
);

/** populationsOfRotationalLevels teaches the thermal populations of rotational levels of molecules. */
export const populationsOfRotationalLevels: TopicDef = {
  id: "populations-of-rotational-levels",
  title: t("Populations of Rotational Levels", "转动能级的布居"),
  summary: t(
    "Find the population of a rotational level relative to the ground level, (2J + 1)e^(−BJ(J+1)/kT), the most populated level √(kT/2B) − ½, and the temperature of a gas from its most populated level.",
    "求转动能级相对于基态能级的布居数 (2J + 1)e^(−BJ(J+1)/kT)、布居最多的能级 √(kT/2B) − ½，并由布居最多的能级求气体的温度。",
  ),
  strand: "modern",
  prerequisites: ["molecular-bonds-and-rotational-spectra", "classical-and-quantum-distributions"],
  encompasses: [],
  intro: t(
    `The lines of a molecule's rotational spectrum are not equally strong. They swell to a maximum and fade away again, and where the maximum falls depends on the temperature.

Two things compete: higher levels contain more states, but the Boltzmann factor makes each of them less likely. Their balance makes the spectrum a thermometer, read from light-years away.

In this lesson you find the population of a level, the most populated level, and the temperature of a gas from its spectrum.`,
    `分子转动光谱中的谱线强度并不相同。它们先增强到最大，再逐渐减弱，最大值的位置取决于温度。

两件事相互竞争：越高的能级包含越多的状态，但玻尔兹曼因子使每个状态越不可能。二者的平衡使光谱成为一支能在几光年外读数的温度计。

这节课求一个能级的布居数、布居最多的能级，并由光谱求气体的温度。`,
  ),
  knowledgePoints: [popKP, peakKP, strongestKP],
};

// Crystal structures and densities

/** Lattice names a cubic crystal structure: simple, body-centred, face-centred, diamond or rock salt. */
type Lattice = "sc" | "bcc" | "fcc" | "diamond" | "rocksalt";

/** latticeInfo gives each structure its name in both locales, the atoms (or formula units) per cubic cell, the count if every atom touching the cell were counted whole, and the nearest-neighbour distance as a multiple of the cell edge. */
const latticeInfo: Readonly<Record<Lattice, { en: string; zh: string; n: number; whole: number; near: number }>> = {
  sc: { en: "simple cubic", zh: "简单立方", n: 1, whole: 8, near: 1 },
  bcc: { en: "body-centred cubic", zh: "体心立方", n: 2, whole: 9, near: Math.sqrt(3) / 2 },
  fcc: { en: "face-centred cubic", zh: "面心立方", n: 4, whole: 14, near: Math.SQRT1_2 },
  diamond: { en: "diamond", zh: "金刚石", n: 8, whole: 18, near: Math.sqrt(3) / 4 },
  rocksalt: { en: "rock-salt", zh: "岩盐（氯化钠）", n: 4, whole: 14, near: 0.5 },
};

const crystalIntro = t(
  `A crystal repeats a **unit cell**. In cubic crystals the cell is a cube of edge $a$, the **lattice constant**, and counting shares (a corner atom belongs to 8 cells, a face atom to 2, an edge atom to 4) gives the number of atoms per cell:

| Structure | Atoms per cell | Nearest-neighbour distance |
| :--- | :--- | :--- |
| simple cubic | 1 | $a$ |
| body-centred cubic | 2 | $\\frac{\\sqrt{3}}{2}a$ |
| face-centred cubic | 4 | $\\frac{a}{\\sqrt{2}}$ |
| diamond | 8 | $\\frac{\\sqrt{3}}{4}a$ |
| rock salt (NaCl) | 4 formula units | $\\frac{a}{2}$ |

With $n$ atoms (or formula units) of molar mass $M$ per cell, the density is

$$\\rho = \\frac{nM}{N_Aa^3}, \\qquad N_A = 6.022 \\times 10^{23}\\ \\mathrm{mol^{-1}}$$`,
  `晶体由**晶胞**重复而成。立方晶体的晶胞是边长为 $a$（**晶格常量**）的立方体。按分享计数（顶点原子属于 8 个晶胞，面上原子属于 2 个，棱上原子属于 4 个）得到每个晶胞的原子数：

| 结构 | 每个晶胞的原子数 | 最近邻距离 |
| :--- | :--- | :--- |
| 简单立方 | 1 | $a$ |
| 体心立方 | 2 | $\\frac{\\sqrt{3}}{2}a$ |
| 面心立方 | 4 | $\\frac{a}{\\sqrt{2}}$ |
| 金刚石 | 8 | $\\frac{\\sqrt{3}}{4}a$ |
| 岩盐（NaCl） | 4 个化学式单元 | $\\frac{a}{2}$ |

每个晶胞有 $n$ 个摩尔质量为 $M$ 的原子（或化学式单元）时，密度为

$$\\rho = \\frac{nM}{N_Aa^3}, \\qquad N_A = 6.022 \\times 10^{23}\\ \\mathrm{mol^{-1}}$$`,
);

/** densityCases are the substance in both locales, its structure, its molar mass in g/mol and its lattice constant in pm. */
const densityCases: readonly (readonly [string, string, Lattice, number, number])[] = [
  ["copper", "铜", "fcc", 63.55, 361.5],
  ["aluminium", "铝", "fcc", 26.98, 404.9],
  ["iron", "铁", "bcc", 55.85, 286.7],
  ["sodium", "钠", "bcc", 22.99, 429.1],
  ["tungsten", "钨", "bcc", 183.84, 316.5],
  ["gold", "金", "fcc", 196.97, 407.8],
  ["silicon", "硅", "diamond", 28.09, 543.1],
  ["polonium", "钋", "sc", 209, 335.9],
  ["potassium", "钾", "bcc", 39.1, 532.8],
  ["silver", "银", "fcc", 107.87, 408.6],
  ["sodium chloride", "氯化钠", "rocksalt", 58.44, 564],
  ["germanium", "锗", "diamond", 72.63, 565.8],
];

/** crystalDensity is the density in kg/m³ of n units of molar mass m g/mol in a cubic cell of edge a pm. */
const crystalDensity = (n: number, m: number, a: number): number => (n * m * 1e-3) / (N_A * (a * 1e-12) ** 3);

const densityKP = quantityKP(
  "density-from-a-lattice-constant",
  t("Density from a lattice constant", "由晶格常量求密度"),
  both(
    crystalIntro,
    `X-ray diffraction measures $a$; knowing the structure, the density follows.

> **Watch out.** Use $M$ in $\\mathrm{kg/mol}$ and $a$ in metres, and count shared atoms by their fractions.`,
    `X 射线衍射测出 $a$；知道了结构，就可以求出密度。

> **注意。** $M$ 要用 $\\mathrm{kg/mol}$，$a$ 要用米，被分享的原子按份额计数。`,
  ),
  densityCases,
  ([en, zh, lat, m, a]) => {
    const info = latticeInfo[lat];
    const rho = crystalDensity(info.n, m, a);
    return {
      prompt: t(
        `${en[0]?.toUpperCase()}${en.slice(1)} has a ${info.en} structure with lattice constant $${a}\\ \\mathrm{pm}$ and molar mass $${m}\\ \\mathrm{g/mol}$. What is its density? ($N_A = 6.022 \\times 10^{23}\\ \\mathrm{mol^{-1}}$.)`,
        `${zh}为${info.zh}结构，晶格常量为 $${a}\\ \\mathrm{pm}$，摩尔质量为 $${m}\\ \\mathrm{g/mol}$。它的密度是多少？（$N_A = 6.022 \\times 10^{23}\\ \\mathrm{mol^{-1}}$。）`,
      ),
      answer: rho,
      unit: "kg/m^3",
      mistakes: [
        miss(
          rho / info.n,
          `A ${info.en} cell holds ${info.n} ${lat === "rocksalt" ? "formula units" : "atoms"}, not 1.`,
          `${info.zh}晶胞含 ${info.n} 个${lat === "rocksalt" ? "化学式单元" : "原子"}，不是 1 个。`,
        ),
        miss(
          (rho / info.n) * info.whole,
          "Corner, edge and face atoms are shared with neighbouring cells; count only their fractions.",
          "顶点、棱上和面上的原子与相邻晶胞共有；只计它们的份额。",
        ),
        miss(rho * 1000, "Convert the molar mass from g/mol to kg/mol.", "要把摩尔质量从 g/mol 换成 kg/mol。"),
      ],
      reason: t(
        `$$\\rho = \\frac{${info.n} \\times ${m} \\times 10^{-3}}{6.022 \\times 10^{23} \\times (${a} \\times 10^{-12})^3} = ${qv(rho, "kg/m^3")}$$`,
        `$$\\rho = \\frac{${info.n} \\times ${m} \\times 10^{-3}}{6.022 \\times 10^{23} \\times (${a} \\times 10^{-12})^3} = ${qv(rho, "kg/m^3")}$$`,
      ),
      check: t(
        `That is $${qv(rho / 1000, "g/cm^3")}$, close to the measured density of ${en}. ✓`,
        `即 $${qv(rho / 1000, "g/cm^3")}$，与${zh}的实测密度相近。✓`,
      ),
    };
  },
);

/** edgeCases are the substance in both locales, its structure, its molar mass in g/mol and its density in kg/m³. */
const edgeCases: readonly (readonly [string, string, Lattice, number, number])[] = [
  ["copper", "铜", "fcc", 63.55, 8960],
  ["aluminium", "铝", "fcc", 26.98, 2700],
  ["iron", "铁", "bcc", 55.85, 7874],
  ["sodium", "钠", "bcc", 22.99, 968],
  ["tungsten", "钨", "bcc", 183.84, 19250],
  ["gold", "金", "fcc", 196.97, 19300],
  ["silicon", "硅", "diamond", 28.09, 2329],
  ["chromium", "铬", "bcc", 52, 7190],
  ["potassium", "钾", "bcc", 39.1, 862],
  ["silver", "银", "fcc", 107.87, 10490],
  ["sodium chloride", "氯化钠", "rocksalt", 58.44, 2165],
  ["germanium", "锗", "diamond", 72.63, 5323],
];

const edgeKP = quantityKP(
  "lattice-constant-from-a-density",
  t("The lattice constant from a density", "由密度求晶格常量"),
  both(
    crystalIntro,
    `Solving for the edge of the cell:

$$a = \\left(\\frac{nM}{N_A\\rho}\\right)^{1/3}$$

This is how the spacing of atoms was first found, and with X-ray measurements of $a$ it gave one of the best early values of $N_A$.

> **Watch out.** Take the **cube** root: the cell's volume is $a^3$.`,
    `解出晶胞的边长：

$$a = \\left(\\frac{nM}{N_A\\rho}\\right)^{1/3}$$

原子间距最初就是这样求出的；配合 X 射线测得的 $a$，它给出了早期最准确的 $N_A$ 值之一。

> **注意。** 要开**立方**根：晶胞体积是 $a^3$。`,
  ),
  edgeCases,
  ([en, zh, lat, m, rho]) => {
    const info = latticeInfo[lat];
    const a = Math.cbrt((info.n * m * 1e-3) / (N_A * rho)) * 1e12;
    return {
      prompt: t(
        `${en[0]?.toUpperCase()}${en.slice(1)} has a ${info.en} structure, molar mass $${m}\\ \\mathrm{g/mol}$ and density $${rho}\\ \\mathrm{kg/m^3}$. What is its lattice constant? ($N_A = 6.022 \\times 10^{23}\\ \\mathrm{mol^{-1}}$.)`,
        `${zh}为${info.zh}结构，摩尔质量为 $${m}\\ \\mathrm{g/mol}$，密度为 $${rho}\\ \\mathrm{kg/m^3}$。它的晶格常量是多少？（$N_A = 6.022 \\times 10^{23}\\ \\mathrm{mol^{-1}}$。）`,
      ),
      answer: a,
      unit: "pm",
      mistakes: [
        miss(
          a / Math.cbrt(info.n),
          `The cell holds ${info.n} ${lat === "rocksalt" ? "formula units" : "atoms"}, not 1.`,
          `晶胞含 ${info.n} 个${lat === "rocksalt" ? "化学式单元" : "原子"}，不是 1 个。`,
        ),
        miss(
          a * Math.cbrt(info.whole / info.n),
          "Count shared atoms by their fractions of the cell.",
          "被分享的原子要按它们属于该晶胞的份额计数。",
        ),
        miss(a * 10, "Convert the molar mass from g/mol to kg/mol.", "要把摩尔质量从 g/mol 换成 kg/mol。"),
      ],
      reason: t(
        `$$a = \\left(\\frac{${info.n} \\times ${m} \\times 10^{-3}}{6.022 \\times 10^{23} \\times ${rho}}\\right)^{1/3} = ${qv(a * 1e-12, "m")} = ${qv(a, "pm")}$$`,
        `$$a = \\left(\\frac{${info.n} \\times ${m} \\times 10^{-3}}{6.022 \\times 10^{23} \\times ${rho}}\\right)^{1/3} = ${qv(a * 1e-12, "m")} = ${qv(a, "pm")}$$`,
      ),
      check: t(
        `A cube of edge $${qv(a, "pm")}$ holding $${info.n}$ units gives back $\\rho = ${qv(crystalDensity(info.n, m, a), "kg/m^3")}$. ✓`,
        `边长 $${qv(a, "pm")}$、含 $${info.n}$ 个单元的立方体给回 $\\rho = ${qv(crystalDensity(info.n, m, a), "kg/m^3")}$。✓`,
      ),
    };
  },
);

/** nearCases are the substance in both locales, its structure and its lattice constant in pm. */
const nearCases: readonly (readonly [string, string, Lattice, number])[] = [
  ["copper", "铜", "fcc", 361.5],
  ["iron", "铁", "bcc", 286.7],
  ["sodium", "钠", "bcc", 429.1],
  ["silicon", "硅", "diamond", 543.1],
  ["polonium", "钋", "sc", 335.9],
  ["aluminium", "铝", "fcc", 404.9],
  ["tungsten", "钨", "bcc", 316.5],
  ["germanium", "锗", "diamond", 565.8],
  ["sodium chloride", "氯化钠", "rocksalt", 564],
  ["potassium", "钾", "bcc", 532.8],
  ["carbon (diamond)", "碳（金刚石）", "diamond", 356.7],
  ["potassium chloride", "氯化钾", "rocksalt", 629.2],
];

const nearKP = quantityKP(
  "nearest-neighbour-distance",
  t("The nearest-neighbour distance", "最近邻距离"),
  both(
    crystalIntro,
    `The nearest neighbours lie along the shortest line joining two atoms of the cell:

- simple cubic: along an edge, $a$;
- body-centred: corner to centre, half the body diagonal, $\\frac{\\sqrt{3}}{2}a$;
- face-centred: corner to the middle of a face, half the face diagonal, $\\frac{a}{\\sqrt{2}}$;
- diamond: a quarter of the body diagonal, $\\frac{\\sqrt{3}}{4}a$;
- rock salt: an ion to the opposite ion halfway along the edge, $\\frac{a}{2}$.

> **Watch out.** The lattice constant is the edge of the cubic cell, not the distance between neighbours.`,
    `最近邻位于晶胞中连接两个原子的最短线上：

- 简单立方：沿棱，$a$；
- 体心立方：顶点到中心，体对角线的一半，$\\frac{\\sqrt{3}}{2}a$；
- 面心立方：顶点到面心，面对角线的一半，$\\frac{a}{\\sqrt{2}}$；
- 金刚石：体对角线的四分之一，$\\frac{\\sqrt{3}}{4}a$；
- 岩盐：一个离子到棱中点处的异号离子，$\\frac{a}{2}$。

> **注意。** 晶格常量是立方晶胞的边长，不是近邻之间的距离。`,
  ),
  nearCases,
  ([en, zh, lat, a]) => {
    const info = latticeInfo[lat];
    const d = a * info.near;
    const other = lat === "fcc" || lat === "diamond" ? Math.sqrt(3) / 2 : Math.SQRT1_2;
    return {
      prompt: t(
        `${en[0]?.toUpperCase()}${en.slice(1)} has a ${info.en} structure with lattice constant $${a}\\ \\mathrm{pm}$. How far apart are nearest neighbours?`,
        `${zh}为${info.zh}结构，晶格常量为 $${a}\\ \\mathrm{pm}$。最近邻之间相距多远？`,
      ),
      answer: d,
      unit: "pm",
      mistakes: [
        miss(
          a,
          "The lattice constant is the edge of the cell; the nearest neighbours may be closer.",
          "晶格常量是晶胞的边长；最近邻可能更近。",
        ),
        miss(
          a * other,
          "That belongs to another structure; use this structure's nearest-neighbour distance from the table.",
          "这是另一种结构的距离；要用表中这种结构的最近邻距离。",
        ),
        miss(a / 2, "Half the edge joins no two atoms in this structure.", "在这种结构中，半个棱长并不连接两个原子。"),
      ],
      reason: t(`$$d = ${sh(info.near, 4)} \\times ${a} = ${qv(d, "pm")}$$`, `$$d = ${sh(info.near, 4)} \\times ${a} = ${qv(d, "pm")}$$`),
      check: t(`The distance is no longer than the edge $a = ${a}\\ \\mathrm{pm}$. ✓`, `这个距离不超过棱长 $a = ${a}\\ \\mathrm{pm}$。✓`),
    };
  },
);

/** crystalStructuresAndDensities teaches cubic crystal structures: densities, lattice constants and nearest-neighbour distances. */
export const crystalStructuresAndDensities: TopicDef = {
  id: "crystal-structures-and-densities",
  title: t("Crystal Structures and Densities", "晶体结构与密度"),
  summary: t(
    "Count the atoms in simple, body-centred, face-centred, diamond and rock-salt cubic cells, find a crystal's density nM/N_A a³ from its lattice constant and the lattice constant from its density, and the distance between nearest neighbours.",
    "数出简单立方、体心立方、面心立方、金刚石和岩盐晶胞中的原子数，由晶格常量求晶体密度 nM/N_A a³、由密度求晶格常量，并求最近邻之间的距离。",
  ),
  strand: "modern",
  prerequisites: ["x-ray-diffraction"],
  encompasses: [],
  intro: t(
    `Atoms in a solid are usually not jumbled: they sit in a pattern that repeats millions of times in every direction. A few cubic patterns cover most metals, silicon and table salt.

Knowing the pattern and the size of one cell is enough to predict the density of a lump of metal, and turning that round measures the size of atoms.

In this lesson you count atoms in cubic cells, connect lattice constants with densities, and find the distance between neighbouring atoms.`,
    `固体中的原子通常不是杂乱的：它们按一种图样排列，在各个方向上重复几百万次。几种立方图样就涵盖了大多数金属、硅和食盐。

知道了图样和一个晶胞的大小，就能预言一块金属的密度；反过来，就能测出原子的大小。

这节课数立方晶胞中的原子，联系晶格常量与密度，并求相邻原子之间的距离。`,
  ),
  knowledgePoints: [densityKP, edgeKP, nearKP],
};

// Relativistic aberration and the headlight effect

/** DEG converts radians to degrees, and RAD degrees to radians. */
const DEG = 180 / Math.PI;
const RAD = Math.PI / 180;

const aberrationIntro = t(
  `A source moves at speed $v = \\beta c$ along $x$. In its own frame it sends light at angle $\\theta'$ to the direction of motion. Transforming the velocity components of the light, $c\\cos\\theta'$ along $x$, with the relativistic addition of velocities gives the angle $\\theta$ in the frame where the source moves:

$$\\cos\\theta = \\frac{\\cos\\theta' + \\beta}{1 + \\beta\\cos\\theta'}$$

Every ray is turned forward, towards the direction of motion. This **aberration** also shifts the apparent positions of stars as the Earth moves round the Sun.`,
  `光源以速率 $v = \\beta c$ 沿 $x$ 运动。在它自己的参考系中，它沿与运动方向成 $\\theta'$ 角的方向发光。用相对论速度相加变换光的速度分量（沿 $x$ 的分量为 $c\\cos\\theta'$），得到在光源运动的参考系中的角度 $\\theta$：

$$\\cos\\theta = \\frac{\\cos\\theta' + \\beta}{1 + \\beta\\cos\\theta'}$$

每条光线都向前偏转，偏向运动方向。这种**光行差**也使地球绕太阳运动时恒星的视位置发生移动。`,
);

/** aberration is the angle in degrees in the lab of a ray sent at `deg` degrees in the frame of a source moving at beta. */
const aberration = (beta: number, deg: number): number => Math.acos((Math.cos(deg * RAD) + beta) / (1 + beta * Math.cos(deg * RAD))) * DEG;

/** aberrationCases are the speed of the source as a fraction of c and the angle of the ray in its frame in degrees. */
const aberrationCases: readonly (readonly [number, number])[] = [
  [0.5, 90],
  [0.8, 90],
  [0.9, 60],
  [0.6, 120],
  [0.3, 45],
  [0.99, 90],
  [0.7, 150],
  [0.95, 30],
  [0.4, 100],
  [0.85, 135],
  [0.2, 90],
  [0.75, 60],
];

const aberrationKP = quantityKP(
  "aberration-of-a-light-ray",
  t("The aberration of a light ray", "光线的光行差"),
  both(
    aberrationIntro,
    `Work out $\\cos\\theta$ and take its inverse cosine.

> **Watch out.** Adding $v$ to the light's velocity as Newton would, $\\tan\\theta = \\frac{\\sin\\theta'}{\\cos\\theta' + \\beta}$, gives light faster than $c$ and the wrong angle.`,
    `算出 $\\cos\\theta$，再求反余弦。

> **注意。** 像牛顿那样把 $v$ 直接加到光速上，$\\tan\\theta = \\frac{\\sin\\theta'}{\\cos\\theta' + \\beta}$，会使光比 $c$ 快，角度也不对。`,
  ),
  aberrationCases,
  ([beta, deg]) => {
    const c = (Math.cos(deg * RAD) + beta) / (1 + beta * Math.cos(deg * RAD));
    const theta = Math.acos(c) * DEG;
    return {
      prompt: t(
        `A source moving at $${beta}c$ sends out a ray at $${deg}°$ to its direction of motion, measured in its own frame. At what angle to that direction does the ray travel in the frame where the source moves?`,
        `以 $${beta}c$ 运动的光源在自身参考系中沿与运动方向成 $${deg}°$ 的方向发出一条光线。在光源运动的参考系中，这条光线与运动方向成多大角度？`,
      ),
      answer: theta,
      unit: "°",
      mistakes: [
        miss(deg, "Directions change between frames: the ray is turned towards the motion.", "方向在不同参考系中不同：光线偏向运动方向。"),
        miss(
          Math.atan2(Math.sin(deg * RAD), Math.cos(deg * RAD) + beta) * DEG,
          "That adds velocities as Newton would; light still moves at c in the new frame.",
          "这是按牛顿的方式相加速度；在新参考系中光速仍是 c。",
        ),
        miss(
          aberration(-beta, deg),
          "The source moves towards +x: use cos θ′ + β, which turns the ray forward.",
          "光源向 +x 运动：要用 cos θ′ + β，它使光线向前偏转。",
        ),
      ],
      reason: t(
        `$$\\cos\\theta = \\frac{\\cos ${deg}° + ${beta}}{1 + ${beta}\\cos ${deg}°} = ${sh(c)}, \\qquad \\theta = ${qv(theta, "°")}$$`,
        `$$\\cos\\theta = \\frac{\\cos ${deg}° + ${beta}}{1 + ${beta}\\cos ${deg}°} = ${sh(c)}, \\qquad \\theta = ${qv(theta, "°")}$$`,
      ),
      check: t(
        `The ray is turned forward from $${deg}°$ to $${sh(theta)}°$, as aberration requires. ✓`,
        `光线从 $${deg}°$ 向前偏转到 $${sh(theta)}°$，符合光行差的要求。✓`,
      ),
    };
  },
);

/** headlightCases are Lorentz factors of a source. */
const headlightCases: readonly number[] = [1.5, 2, 3, 5, 10, 1.2, 1.1, 4, 7, 1.05, 2.5, 1.3];

const headlightKP = quantityKP(
  "half-angle-of-the-headlight-cone",
  t("The half-angle of the headlight cone", "前灯光锥的半角"),
  both(
    aberrationIntro,
    `A source that shines equally in all directions in its own frame sends half its light forward of $\\theta' = 90°$. In the lab that half lies within $\\cos\\theta = \\beta$, a cone of half-angle

$$\\theta_{1/2} = \\arccos\\beta = \\arcsin\\frac{1}{\\gamma}$$

For large $\\gamma$ this is about $\\frac{1}{\\gamma}$ radians: fast electrons in a synchrotron beam their light into a narrow **headlight**.

> **Watch out.** This is the half-angle, measured from the direction of motion, and $\\sin\\theta_{1/2} = \\frac{1}{\\gamma}$, not $\\cos\\theta_{1/2}$.`,
    `在自身参考系中向各方向均匀发光的光源，有一半的光射向 $\\theta' = 90°$ 以前的方向。在实验室中这一半光位于 $\\cos\\theta = \\beta$ 以内，是一个半角为

$$\\theta_{1/2} = \\arccos\\beta = \\arcsin\\frac{1}{\\gamma}$$

的光锥。$\\gamma$ 很大时它约为 $\\frac{1}{\\gamma}$ 弧度：同步加速器中的快速电子把光聚成很窄的**前灯**光束。

> **注意。** 这是从运动方向量起的半角，而且 $\\sin\\theta_{1/2} = \\frac{1}{\\gamma}$，不是 $\\cos\\theta_{1/2}$。`,
  ),
  headlightCases,
  (g) => {
    const theta = Math.asin(1 / g) * DEG;
    const beta = Math.sqrt(1 - 1 / (g * g));
    return {
      prompt: t(
        `A source with Lorentz factor $\\gamma = ${g}$ shines equally in all directions in its own frame. Half its light ends up within what angle of its direction of motion in the lab?`,
        `洛伦兹因子 $\\gamma = ${g}$ 的光源在自身参考系中向各方向均匀发光。在实验室中，它的一半光落在与运动方向成多大角度以内？`,
      ),
      answer: theta,
      unit: "°",
      mistakes: [
        miss(
          Math.acos(1 / g) * DEG,
          "cos θ = β, so sin θ = 1/γ; the angle is arcsin(1/γ), not arccos(1/γ).",
          "cos θ = β，所以 sin θ = 1/γ；角度是 arcsin(1/γ)，不是 arccos(1/γ)。",
        ),
        miss(
          2 * theta,
          "That is the full opening of the cone; the question asks for the angle from the direction of motion.",
          "这是光锥的全角；题目问的是与运动方向的夹角。",
        ),
        miss(
          DEG / g,
          "1/γ radians is only the limit for very large γ; use arcsin(1/γ).",
          "1/γ 弧度只是 γ 很大时的极限；要用 arcsin(1/γ)。",
        ),
      ],
      reason: t(
        `$$\\beta = \\sqrt{1 - \\frac{1}{${g}^2}} = ${sh(beta)}, \\qquad \\theta_{1/2} = \\arccos ${sh(beta)} = \\arcsin\\frac{1}{${g}} = ${qv(theta, "°")}$$`,
        `$$\\beta = \\sqrt{1 - \\frac{1}{${g}^2}} = ${sh(beta)}, \\qquad \\theta_{1/2} = \\arccos ${sh(beta)} = \\arcsin\\frac{1}{${g}} = ${qv(theta, "°")}$$`,
      ),
      check: t(
        `A ray at $90°$ in the source's frame goes to $\\theta$ with $\\cos\\theta = \\frac{0 + \\beta}{1 + 0} = \\beta$; $\\arccos ${sh(beta)} = ${sh(theta)}°$. ✓`,
        `光源参考系中 $90°$ 的光线变到 $\\theta$，$\\cos\\theta = \\frac{0 + \\beta}{1 + 0} = \\beta$；$\\arccos ${sh(beta)} = ${sh(theta)}°$。✓`,
      ),
    };
  },
);

/** turnCases are the angle of a ray in the source's frame and in the lab, in degrees. */
const turnCases: readonly (readonly [number, number])[] = [
  [90, 60],
  [90, 30],
  [120, 80],
  [60, 30],
  [90, 45],
  [150, 100],
  [135, 45],
  [100, 80],
  [90, 10],
  [45, 20],
  [170, 120],
  [120, 60],
];

const turnKP = quantityKP(
  "speed-from-an-aberration",
  t("The speed from an aberration", "由光行差求速率"),
  both(
    aberrationIntro,
    `Solving the aberration formula for the speed:

$$\\beta = \\frac{\\cos\\theta - \\cos\\theta'}{1 - \\cos\\theta\\cos\\theta'}$$

It is the inverse transformation, with $\\beta$ in place of $-\\beta$.

> **Watch out.** The lab angle $\\theta$ is the smaller one: the ray is turned forward, so $\\beta$ comes out positive.`,
    `从光行差公式解出速率：

$$\\beta = \\frac{\\cos\\theta - \\cos\\theta'}{1 - \\cos\\theta\\cos\\theta'}$$

这就是逆变换，只是把 $-\\beta$ 换成了 $\\beta$。

> **注意。** 实验室中的角 $\\theta$ 较小：光线向前偏转，所以 $\\beta$ 为正。`,
  ),
  turnCases,
  ([d1, d2]) => {
    const c1 = Math.cos(d1 * RAD);
    const c2 = Math.cos(d2 * RAD);
    const beta = (c2 - c1) / (1 - c1 * c2);
    return {
      prompt: t(
        `A source sends a ray at $${d1}°$ to its direction of motion in its own frame, and the ray is seen at $${d2}°$ to that direction in the lab. How fast is the source moving, as a fraction of $c$?`,
        `光源在自身参考系中沿与运动方向成 $${d1}°$ 的方向发出一条光线，在实验室中看到这条光线与运动方向成 $${d2}°$。光源的速率是 $c$ 的几分之几？`,
      ),
      answer: beta,
      unit: "",
      mistakes: [
        miss(
          c2 - c1,
          "Velocities of light do not simply add: divide by 1 − cos θ cos θ′.",
          "光的速度不能简单相加：要除以 1 − cos θ cos θ′。",
        ),
        miss(
          Math.sin(d1 * RAD) / Math.tan(d2 * RAD) - c1,
          "That is Newton's aberration, which lets light go faster than c.",
          "这是牛顿的光行差，会让光比 c 快。",
        ),
        miss(
          -beta,
          "The ray is turned forward, so the source moves along +x and β is positive.",
          "光线向前偏转，所以光源沿 +x 运动，β 为正。",
        ),
      ],
      reason: t(
        `$$\\beta = \\frac{\\cos ${d2}° - \\cos ${d1}°}{1 - \\cos ${d2}°\\cos ${d1}°} = \\frac{${sh(c2)} - (${sh(c1)})}{1 - (${sh(c2)})(${sh(c1)})} = ${sh(beta)}$$`,
        `$$\\beta = \\frac{\\cos ${d2}° - \\cos ${d1}°}{1 - \\cos ${d2}°\\cos ${d1}°} = \\frac{${sh(c2)} - (${sh(c1)})}{1 - (${sh(c2)})(${sh(c1)})} = ${sh(beta)}$$`,
      ),
      check: t(
        `At $\\beta = ${sh(beta)}$ the ray at $${d1}°$ is turned to $${sh(aberration(beta, d1))}°$. ✓`,
        `$\\beta = ${sh(beta)}$ 时，$${d1}°$ 的光线偏转到 $${sh(aberration(beta, d1))}°$。✓`,
      ),
    };
  },
);

/** relativisticAberrationAndTheHeadlightEffect teaches the aberration of light from a moving source and the headlight effect. */
export const relativisticAberrationAndTheHeadlightEffect: TopicDef = {
  id: "relativistic-aberration-and-the-headlight-effect",
  title: t("Relativistic Aberration and the Headlight Effect", "相对论光行差与前灯效应"),
  summary: t(
    "Transform the direction of a light ray with cos θ = (cos θ′ + β)/(1 + β cos θ′), find the half-angle arcsin(1/γ) of the headlight cone of a fast source, and find a source's speed from the turning of a ray.",
    "用 cos θ = (cos θ′ + β)/(1 + β cos θ′) 变换光线的方向，求快速光源前灯光锥的半角 arcsin(1/γ)，并由光线的偏转求光源的速率。",
  ),
  strand: "modern",
  prerequisites: ["relativistic-velocity-addition"],
  encompasses: [],
  intro: t(
    `If you could fly towards the stars at nearly the speed of light, they would crowd together in front of you. Light does not arrive from the same directions in every frame.

The same effect makes a fast source throw its light forward. Electrons circling in a synchrotron shine in a narrow beam, like the headlight of a train, which is why such machines make such bright X-rays.

In this lesson you transform the direction of a ray, find the angle of the headlight cone, and find a source's speed from how far a ray is turned.`,
    `如果你能以接近光速飞向星空，星星会挤到你的正前方。光并不在每个参考系中都从同样的方向射来。

同样的效应使快速光源把光向前抛。在同步加速器中绕圈的电子发出很窄的光束，就像火车的前灯，所以这种机器能产生如此明亮的 X 射线。

这节课变换光线的方向，求前灯光锥的角度，并由光线偏转的大小求光源的速率。`,
  ),
  knowledgePoints: [aberrationKP, headlightKP, turnKP],
};

// The pole and barn paradox

const barnIntro = t(
  `A runner carries a pole of proper length $L_0$ at speed $v = \\beta c$ into a barn of proper length $L_b < L_0$ with a door at each end. In the barn's frame the pole is contracted to $\\frac{L_0}{\\gamma}$, and if that is shorter than $L_b$ both doors can be shut at the same moment with the pole inside. In the runner's frame the **barn** is contracted to $\\frac{L_b}{\\gamma}$, and the pole cannot fit.

Both are right, because the doors shut at the same time only in the barn's frame. By the Lorentz transformation $t' = \\gamma\\left(t - \\frac{vx}{c^2}\\right)$, two events at the same $t$ but $L_b$ apart are separated in the runner's frame by

$$\\Delta t' = \\frac{\\gamma vL_b}{c^2}$$

the far door shutting first.`,
  `一个跑步者手持固有长度为 $L_0$ 的长杆，以速率 $v = \\beta c$ 跑进固有长度为 $L_b < L_0$、两端各有一扇门的谷仓。在谷仓参考系中，杆缩短为 $\\frac{L_0}{\\gamma}$，如果它比 $L_b$ 短，两扇门就能在同一时刻关上，把杆关在里面。在跑步者的参考系中，缩短的是**谷仓**，为 $\\frac{L_b}{\\gamma}$，杆装不进去。

两种说法都对，因为只有在谷仓参考系中两扇门才同时关上。由洛伦兹变换 $t' = \\gamma\\left(t - \\frac{vx}{c^2}\\right)$，时刻相同但相距 $L_b$ 的两个事件在跑步者参考系中相隔

$$\\Delta t' = \\frac{\\gamma vL_b}{c^2}$$

远端的门先关上。`,
);

/** gammaOf is the Lorentz factor of a speed beta. */
const gammaOf = (beta: number): number => 1 / Math.sqrt(1 - beta * beta);

/** poleCases are the proper length of the pole in m and its speed as a fraction of c. */
const poleCases: readonly (readonly [number, number])[] = [
  [10, 0.8],
  [12, 0.6],
  [20, 0.9],
  [8, 0.5],
  [15, 0.95],
  [6, 0.7],
  [30, 0.99],
  [5, 0.3],
  [25, 0.85],
  [9, 0.75],
  [18, 0.866],
  [40, 0.98],
];

const poleKP = quantityKP(
  "length-of-the-moving-pole",
  t("The length of the moving pole", "运动的杆的长度"),
  both(
    barnIntro,
    `In the barn's frame the pole is contracted:

$$L = \\frac{L_0}{\\gamma} = L_0\\sqrt{1 - \\beta^2}$$

> **Watch out.** Moving objects are **shorter**: divide by $\\gamma$, and keep the square root.`,
    `在谷仓参考系中杆缩短：

$$L = \\frac{L_0}{\\gamma} = L_0\\sqrt{1 - \\beta^2}$$

> **注意。** 运动的物体变**短**：要除以 $\\gamma$，并且不要丢掉根号。`,
  ),
  poleCases,
  ([l0, beta]) => {
    const l = l0 * Math.sqrt(1 - beta * beta);
    return {
      prompt: t(
        `A pole with proper length $${l0}\\ \\mathrm{m}$ is carried at $${beta}c$ towards a barn. How long is the pole in the barn's frame?`,
        `一根固有长度为 $${l0}\\ \\mathrm{m}$ 的杆以 $${beta}c$ 被带向谷仓。在谷仓参考系中杆有多长？`,
      ),
      answer: l,
      unit: "m",
      mistakes: [
        miss(l0 * gammaOf(beta), "A moving pole is shorter: divide by γ, do not multiply.", "运动的杆变短：要除以 γ，不是乘以 γ。"),
        miss(l0 * (1 - beta * beta), "Take the square root: L = L₀√(1 − β²).", "要开平方：L = L₀√(1 − β²)。"),
        miss(l0 * (1 - beta), "The factor is √(1 − β²), not 1 − β.", "因子是 √(1 − β²)，不是 1 − β。"),
      ],
      reason: t(
        `$$L = ${l0} \\times \\sqrt{1 - ${beta}^2} = ${qv(l, "m")}$$`,
        `$$L = ${l0} \\times \\sqrt{1 - ${beta}^2} = ${qv(l, "m")}$$`,
      ),
      check: t(
        `$\\gamma = ${sh(gammaOf(beta))}$ and $\\frac{${l0}}{${sh(gammaOf(beta))}} = ${qv(l, "m")}$, shorter than at rest. ✓`,
        `$\\gamma = ${sh(gammaOf(beta))}$，$\\frac{${l0}}{${sh(gammaOf(beta))}} = ${qv(l, "m")}$，比静止时短。✓`,
      ),
    };
  },
);

/** fitCases are the proper lengths of the pole and of the barn in m. */
const fitCases: readonly (readonly [number, number])[] = [
  [10, 6],
  [12, 10],
  [20, 8],
  [8, 7],
  [15, 5],
  [6, 4],
  [30, 13],
  [5, 4.5],
  [25, 16],
  [9, 4],
  [18, 9],
  [40, 30],
];

const fitKP = quantityKP(
  "speed-for-the-pole-to-fit",
  t("The speed for the pole to fit", "使杆装进谷仓的速率"),
  both(
    barnIntro,
    `In the barn's frame the pole just fits when $\\frac{L_0}{\\gamma} = L_b$, so

$$\\beta = \\sqrt{1 - \\left(\\frac{L_b}{L_0}\\right)^2}$$

Any faster and both doors can be closed with the pole inside.

> **Watch out.** Square the ratio of lengths before subtracting from 1.`,
    `在谷仓参考系中，当 $\\frac{L_0}{\\gamma} = L_b$ 时杆恰好装下，所以

$$\\beta = \\sqrt{1 - \\left(\\frac{L_b}{L_0}\\right)^2}$$

再快一些，两扇门就都能在杆在里面时关上。

> **注意。** 先把长度之比平方，再从 1 中减去。`,
  ),
  fitCases,
  ([l0, lb]) => {
    const beta = Math.sqrt(1 - (lb / l0) ** 2);
    return {
      prompt: t(
        `A pole with proper length $${l0}\\ \\mathrm{m}$ is carried into a barn $${lb}\\ \\mathrm{m}$ long. At what speed, as a fraction of $c$, does the pole just fit inside the barn in the barn's frame?`,
        `一根固有长度为 $${l0}\\ \\mathrm{m}$ 的杆被带进长 $${lb}\\ \\mathrm{m}$ 的谷仓。在谷仓参考系中，杆以多大速率（$c$ 的几分之几）运动时恰好能装进谷仓？`,
      ),
      answer: beta,
      unit: "",
      mistakes: [
        miss(
          1 - lb / l0,
          "The contraction factor is √(1 − β²), so β = √(1 − (L_b/L₀)²).",
          "收缩因子是 √(1 − β²)，所以 β = √(1 − (L_b/L₀)²)。",
        ),
        miss(Math.sqrt(1 - lb / l0), "Square the ratio of lengths: (L_b/L₀)².", "长度之比要平方：(L_b/L₀)²。"),
        miss(lb / l0, "L_b/L₀ is 1/γ, not β.", "L_b/L₀ 是 1/γ，不是 β。"),
      ],
      reason: t(
        `$$\\beta = \\sqrt{1 - \\left(\\frac{${lb}}{${l0}}\\right)^2} = ${sh(beta)}$$`,
        `$$\\beta = \\sqrt{1 - \\left(\\frac{${lb}}{${l0}}\\right)^2} = ${sh(beta)}$$`,
      ),
      check: t(
        `At $${sh(beta)}c$, $\\gamma = ${sh(gammaOf(beta))}$ and the pole is $\\frac{${l0}}{${sh(gammaOf(beta))}} = ${qv(l0 / gammaOf(beta), "m")}$ long. ✓`,
        `以 $${sh(beta)}c$ 运动时，$\\gamma = ${sh(gammaOf(beta))}$，杆长 $\\frac{${l0}}{${sh(gammaOf(beta))}} = ${qv(l0 / gammaOf(beta), "m")}$。✓`,
      ),
    };
  },
);

/** doorCases are the proper length of the barn in m and the speed of the runner as a fraction of c. */
const doorCases: readonly (readonly [number, number])[] = [
  [10, 0.8],
  [6, 0.6],
  [8, 0.9],
  [5, 0.5],
  [12, 0.95],
  [4, 0.7],
  [20, 0.99],
  [3, 0.3],
  [15, 0.85],
  [7, 0.75],
  [9, 0.866],
  [25, 0.98],
];

const doorKP = quantityKP(
  "the-doors-in-the-runners-frame",
  t("The doors in the runner's frame", "跑步者参考系中的门"),
  both(
    barnIntro,
    `In the runner's frame the far door shuts, the pole's front passes out, and only later does the near door shut behind the pole's tail. The gap is

$$\\Delta t' = \\frac{\\gamma\\beta L_b}{c}$$

> **Watch out.** The factor $\\gamma$ stays: it comes from the Lorentz transformation, not from contracting the barn.`,
    `在跑步者参考系中，远端的门先关上，杆的前端穿出去，之后近端的门才在杆的尾部后面关上。相隔的时间为

$$\\Delta t' = \\frac{\\gamma\\beta L_b}{c}$$

> **注意。** 因子 $\\gamma$ 要保留：它来自洛伦兹变换，不是来自谷仓的收缩。`,
  ),
  doorCases,
  ([lb, beta]) => {
    const g = gammaOf(beta);
    const dt = ((g * beta * lb) / C_LIGHT) * 1e9;
    return {
      prompt: t(
        `A barn $${lb}\\ \\mathrm{m}$ long shuts both its doors at the same moment in its own frame while a runner passes through at $${beta}c$. How long apart do the doors shut in the runner's frame? ($c = 2.998 \\times 10^{8}\\ \\mathrm{m/s}$.)`,
        `一个长 $${lb}\\ \\mathrm{m}$ 的谷仓在自身参考系中同时关上两扇门，此时一个跑步者以 $${beta}c$ 穿过。在跑步者参考系中两扇门相隔多久关上？（$c = 2.998 \\times 10^{8}\\ \\mathrm{m/s}$。）`,
      ),
      answer: dt,
      unit: "ns",
      mistakes: [
        miss(dt / g, "Keep γ from the Lorentz transformation: Δt′ = γvL_b/c².", "要保留洛伦兹变换中的 γ：Δt′ = γvL_b/c²。"),
        miss(
          dt / g / g,
          "Use the barn's proper length L_b, the separation of the events in the barn's frame, with γ.",
          "要用谷仓的固有长度 L_b（事件在谷仓参考系中的间隔），并乘以 γ。",
        ),
        miss(
          (lb / (beta * C_LIGHT)) * 1e9,
          "That is how long the runner takes to cross the barn; the doors' gap is γvL_b/c².",
          "这是跑步者穿过谷仓所用的时间；两门的时间差是 γvL_b/c²。",
        ),
      ],
      reason: t(
        `$$\\gamma = ${sh(g)}, \\qquad \\Delta t' = \\frac{${sh(g)} \\times ${beta} \\times ${lb}}{2.998 \\times 10^{8}} = ${qv(dt * 1e-9, "s")} = ${qv(dt, "ns")}$$`,
        `$$\\gamma = ${sh(g)}, \\qquad \\Delta t' = \\frac{${sh(g)} \\times ${beta} \\times ${lb}}{2.998 \\times 10^{8}} = ${qv(dt * 1e-9, "s")} = ${qv(dt, "ns")}$$`,
      ),
      check: t(
        `In the runner's frame the barn moves at $${beta}c$ and is $${qv(lb / g, "m")}$ long; the gap lets a pole longer than that get through without either door striking it. ✓`,
        `在跑步者参考系中谷仓以 $${beta}c$ 运动，长 $${qv(lb / g, "m")}$；这段时间差让比它长的杆穿过而不被任何一扇门撞上。✓`,
      ),
    };
  },
);

/** thePoleAndBarnParadox teaches the pole and barn paradox: length contraction resolved by the relativity of simultaneity. */
export const thePoleAndBarnParadox: TopicDef = {
  id: "the-pole-and-barn-paradox",
  title: t("The Pole and Barn Paradox", "杆与谷仓佯谬"),
  summary: t(
    "Find the contracted length of a moving pole, the speed at which it fits a shorter barn, and the time γvL_b/c² between the doors shutting in the runner's frame, which resolves the paradox.",
    "求运动的杆收缩后的长度、它恰好装进较短谷仓的速率，以及在跑步者参考系中两扇门关上的时间差 γvL_b/c²，从而解开佯谬。",
  ),
  strand: "modern",
  prerequisites: ["lorentz-transformations"],
  encompasses: [],
  intro: t(
    `A runner carries a pole longer than a barn, fast enough that in the barn's frame the pole shrinks to fit. But in the runner's frame it is the barn that shrinks. Can both doors be shut on the pole or not?

The puzzle seems to break relativity, and it is solved by its most surprising idea: events at the same time in one frame need not be at the same time in another.

In this lesson you find the pole's contracted length, the speed at which it fits, and the time between the doors shutting as the runner sees it.`,
    `跑步者手持比谷仓长的杆，跑得足够快，在谷仓参考系中杆缩短到能装进去。可在跑步者的参考系中缩短的却是谷仓。两扇门到底能不能把杆关在里面？

这个难题似乎使相对论自相矛盾，而解开它的正是相对论最出人意料的思想：在一个参考系中同时的事件，在另一个参考系中不一定同时。

这节课求杆收缩后的长度、它恰好装下的速率，以及跑步者看到的两扇门关上的时间差。`,
  ),
  knowledgePoints: [poleKP, fitKP, doorKP],
};

// Critical density and the fate of the universe

/** MPC is a megaparsec in m, and M_H the mass of a hydrogen atom in kg. */
const MPC = 3.086e22;
const M_H = 1.674e-27;

/** criticalDensity is the critical density in kg/m³ for a Hubble constant h0 in km/s/Mpc. */
const criticalDensity = (h0: number): number => {
  const h = (h0 * 1000) / MPC;
  return (3 * h * h) / (8 * Math.PI * G_N);
};

const critIntro = t(
  `Whether the expansion of the universe could ever stop depends on how much it contains. A sphere of galaxies expanding with Hubble's law $v = H_0r$ has just enough kinetic energy to escape its own gravity when its density is the **critical density**

$$\\rho_c = \\frac{3H_0^2}{8\\pi G}$$

with $H_0$ in $\\mathrm{s^{-1}}$: $1\\ \\mathrm{Mpc} = 3.086 \\times 10^{22}\\ \\mathrm{m}$ and $G = 6.674 \\times 10^{-11}\\ \\mathrm{N \\cdot m^2/kg^2}$. The **density parameter** $\\Omega = \\frac{\\rho}{\\rho_c}$ compares the actual density with it: above 1, matter alone would halt the expansion; below 1, it would go on for ever. Measurements give a total $\\Omega$ very close to 1, only about $5\\%$ of it ordinary atoms, the rest dark matter and dark energy.`,
  `宇宙的膨胀能否停止，取决于其中有多少物质。按哈勃定律 $v = H_0r$ 膨胀的星系球，当密度为**临界密度**

$$\\rho_c = \\frac{3H_0^2}{8\\pi G}$$

时，动能恰好足以挣脱自身的引力。其中 $H_0$ 要用 $\\mathrm{s^{-1}}$：$1\\ \\mathrm{Mpc} = 3.086 \\times 10^{22}\\ \\mathrm{m}$，$G = 6.674 \\times 10^{-11}\\ \\mathrm{N \\cdot m^2/kg^2}$。**密度参数** $\\Omega = \\frac{\\rho}{\\rho_c}$ 把实际密度与它相比：大于 1 时，仅物质就会使膨胀停止；小于 1 时，膨胀会永远继续。测量给出的总 $\\Omega$ 非常接近 1，其中普通原子只占约 $5\\%$，其余是暗物质和暗能量。`,
);

/** hubbleCases are values of the Hubble constant in km/s/Mpc. */
const hubbleCases: readonly number[] = [70, 67.4, 73, 50, 100, 60, 80, 65, 75, 55, 90, 68];

const critKP = quantityKP(
  "critical-density-of-the-universe",
  t("The critical density of the universe", "宇宙的临界密度"),
  both(
    critIntro,
    `The formula comes from energy: a galaxy of mass $m$ at radius $r$ just escapes when $\\frac{1}{2}m(H_0r)^2 = \\frac{GMm}{r}$ with $M = \\frac{4}{3}\\pi r^3\\rho$, and $r$ cancels.

> **Watch out.** Convert $H_0$ to $\\mathrm{s^{-1}}$ first: multiply by $1000\\ \\mathrm{m/km}$ and divide by the metres in a megaparsec.`,
    `这个公式来自能量：半径 $r$ 处质量为 $m$ 的星系恰好逃逸时，$\\frac{1}{2}m(H_0r)^2 = \\frac{GMm}{r}$，其中 $M = \\frac{4}{3}\\pi r^3\\rho$，$r$ 被约去。

> **注意。** 先把 $H_0$ 换成 $\\mathrm{s^{-1}}$：乘以 $1000\\ \\mathrm{m/km}$，再除以一百万秒差距所含的米数。`,
  ),
  hubbleCases,
  (h0) => {
    const h = (h0 * 1000) / MPC;
    const rho = criticalDensity(h0);
    return {
      prompt: t(
        `Take the Hubble constant to be $${h0}\\ \\mathrm{km/s/Mpc}$. What is the critical density of the universe? ($1\\ \\mathrm{Mpc} = 3.086 \\times 10^{22}\\ \\mathrm{m}$, $G = 6.674 \\times 10^{-11}\\ \\mathrm{N \\cdot m^2/kg^2}$.)`,
        `取哈勃常量为 $${h0}\\ \\mathrm{km/s/Mpc}$。宇宙的临界密度是多少？（$1\\ \\mathrm{Mpc} = 3.086 \\times 10^{22}\\ \\mathrm{m}$，$G = 6.674 \\times 10^{-11}\\ \\mathrm{N \\cdot m^2/kg^2}$。）`,
      ),
      answer: rho,
      unit: "kg/m^3",
      mistakes: [
        miss(rho * 2, "The escape condition gives 3H²/(8πG), not 3H²/(4πG).", "逃逸条件给出 3H²/(8πG)，不是 3H²/(4πG)。"),
        miss(
          rho * 1e-6,
          `Convert km to m: H₀ = ${h0} × 1000 / (3.086 × 10²²) s⁻¹.`,
          `要把 km 换成 m：H₀ = ${h0} × 1000 / (3.086 × 10²²) s⁻¹。`,
        ),
        miss((h * h) / G_N, "Keep the factor 3/(8π) from the escape condition.", "要保留逃逸条件中的因子 3/(8π)。"),
      ],
      reason: t(
        `$$H_0 = \\frac{${h0} \\times 1000}{3.086 \\times 10^{22}} = ${qv(h, "s^-1")}, \\qquad \\rho_c = \\frac{3 \\times (${sh(h)})^2}{8\\pi \\times 6.674 \\times 10^{-11}} = ${qv(rho, "kg/m^3")}$$`,
        `$$H_0 = \\frac{${h0} \\times 1000}{3.086 \\times 10^{22}} = ${qv(h, "s^-1")}, \\qquad \\rho_c = \\frac{3 \\times (${sh(h)})^2}{8\\pi \\times 6.674 \\times 10^{-11}} = ${qv(rho, "kg/m^3")}$$`,
      ),
      check: t(
        `That is only about $${sh(rho / M_H)}$ hydrogen atoms in each cubic metre, emptier than any vacuum made on Earth. ✓`,
        `这相当于每立方米只有约 $${sh(rho / M_H)}$ 个氢原子，比地球上造出的任何真空都空。✓`,
      ),
    };
  },
);

/** atomCases are values of the Hubble constant in km/s/Mpc. */
const atomCases: readonly number[] = [68, 72, 55, 100, 67.4, 85, 60, 74, 50, 70, 95, 63];

const atomsKP = quantityKP(
  "critical-density-in-atoms",
  t("The critical density in atoms", "以原子数表示的临界密度"),
  both(
    critIntro,
    `Dividing by the mass of a hydrogen atom, $m_H = 1.674 \\times 10^{-27}\\ \\mathrm{kg}$, puts the critical density in atoms per cubic metre:

$$n_c = \\frac{\\rho_c}{m_H}$$

It is a handful of atoms in every cubic metre.

> **Watch out.** Divide by the mass of a whole hydrogen atom, not an electron's.`,
    `除以氢原子的质量 $m_H = 1.674 \\times 10^{-27}\\ \\mathrm{kg}$，就把临界密度表示为每立方米的原子数：

$$n_c = \\frac{\\rho_c}{m_H}$$

每立方米只有寥寥几个原子。

> **注意。** 要除以整个氢原子的质量，不是电子的质量。`,
  ),
  atomCases,
  (h0) => {
    const rho = criticalDensity(h0);
    const n = rho / M_H;
    return {
      prompt: t(
        `With a Hubble constant of $${h0}\\ \\mathrm{km/s/Mpc}$, how many hydrogen atoms per cubic metre would make up the critical density? ($1\\ \\mathrm{Mpc} = 3.086 \\times 10^{22}\\ \\mathrm{m}$, $G = 6.674 \\times 10^{-11}\\ \\mathrm{N \\cdot m^2/kg^2}$, $m_H = 1.674 \\times 10^{-27}\\ \\mathrm{kg}$.)`,
        `哈勃常量为 $${h0}\\ \\mathrm{km/s/Mpc}$ 时，每立方米多少个氢原子构成临界密度？（$1\\ \\mathrm{Mpc} = 3.086 \\times 10^{22}\\ \\mathrm{m}$，$G = 6.674 \\times 10^{-11}\\ \\mathrm{N \\cdot m^2/kg^2}$，$m_H = 1.674 \\times 10^{-27}\\ \\mathrm{kg}$。）`,
      ),
      answer: n,
      unit: "m^-3",
      mistakes: [
        miss(rho / M_E, "Divide by the mass of a hydrogen atom, not an electron.", "要除以氢原子的质量，不是电子的质量。"),
        miss(n * 2, "The critical density is 3H²/(8πG), not 3H²/(4πG).", "临界密度是 3H²/(8πG)，不是 3H²/(4πG)。"),
        miss(n * 1e-6, "Convert H₀ from km/s/Mpc to s⁻¹ with 1000 m in a km.", "把 H₀ 从 km/s/Mpc 换成 s⁻¹ 时，1 km 是 1000 m。"),
      ],
      reason: t(
        `$$\\rho_c = \\frac{3H_0^2}{8\\pi G} = ${qv(rho, "kg/m^3")}, \\qquad n_c = \\frac{${sh(rho)}}{1.674 \\times 10^{-27}} = ${qv(n, "m^-3")}$$`,
        `$$\\rho_c = \\frac{3H_0^2}{8\\pi G} = ${qv(rho, "kg/m^3")}, \\qquad n_c = \\frac{${sh(rho)}}{1.674 \\times 10^{-27}} = ${qv(n, "m^-3")}$$`,
      ),
      check: t(
        `The critical density goes as $H_0^2$, and a few atoms per cubic metre is the known size. ✓`,
        `临界密度与 $H_0^2$ 成正比；每立方米几个原子正是已知的量级。✓`,
      ),
    };
  },
);

/** omegaCases are the Hubble constant in km/s/Mpc and a density in hydrogen atoms per cubic metre. */
const omegaCases: readonly (readonly [number, number])[] = [
  [70, 0.25],
  [67.4, 0.25],
  [70, 1.6],
  [73, 0.3],
  [68, 1.5],
  [70, 5.3],
  [100, 1],
  [50, 1],
  [67.4, 1.7],
  [72, 0.5],
  [70, 2],
  [65, 0.2],
];

const omegaKP = quantityKP(
  "density-parameter",
  t("The density parameter", "密度参数"),
  both(
    critIntro,
    `With the density written as $n$ hydrogen atoms per cubic metre, $\\rho = nm_H$ and

$$\\Omega = \\frac{nm_H}{\\rho_c}$$

> **Watch out.** $\\Omega$ is the actual density over the critical one, not the other way round.`,
    `把密度写成每立方米 $n$ 个氢原子，$\\rho = nm_H$，于是

$$\\Omega = \\frac{nm_H}{\\rho_c}$$

> **注意。** $\\Omega$ 是实际密度除以临界密度，不要颠倒。`,
  ),
  omegaCases,
  ([h0, natoms]) => {
    const rho = criticalDensity(h0);
    const omega = (natoms * M_H) / rho;
    return {
      prompt: t(
        `Suppose a kind of matter in the universe amounts on average to $${natoms}$ hydrogen-atom masses per cubic metre, and the Hubble constant is $${h0}\\ \\mathrm{km/s/Mpc}$. What is its density parameter $\\Omega$? ($1\\ \\mathrm{Mpc} = 3.086 \\times 10^{22}\\ \\mathrm{m}$, $G = 6.674 \\times 10^{-11}\\ \\mathrm{N \\cdot m^2/kg^2}$, $m_H = 1.674 \\times 10^{-27}\\ \\mathrm{kg}$.)`,
        `设宇宙中某种物质平均每立方米相当于 $${natoms}$ 个氢原子的质量，哈勃常量为 $${h0}\\ \\mathrm{km/s/Mpc}$。它的密度参数 $\\Omega$ 是多少？（$1\\ \\mathrm{Mpc} = 3.086 \\times 10^{22}\\ \\mathrm{m}$，$G = 6.674 \\times 10^{-11}\\ \\mathrm{N \\cdot m^2/kg^2}$，$m_H = 1.674 \\times 10^{-27}\\ \\mathrm{kg}$。）`,
      ),
      answer: omega,
      unit: "",
      mistakes: [
        miss(1 / omega, "Ω is the actual density over the critical density, not the inverse.", "Ω 是实际密度除以临界密度，不是倒过来。"),
        miss(omega / 2, "The critical density is 3H²/(8πG), not 3H²/(4πG).", "临界密度是 3H²/(8πG)，不是 3H²/(4πG)。"),
      ],
      reason: t(
        `$$\\rho_c = ${qv(rho, "kg/m^3")}, \\qquad \\Omega = \\frac{${natoms} \\times 1.674 \\times 10^{-27}}{${sh(rho)}} = ${sh(omega)}$$`,
        `$$\\rho_c = ${qv(rho, "kg/m^3")}, \\qquad \\Omega = \\frac{${natoms} \\times 1.674 \\times 10^{-27}}{${sh(rho)}} = ${sh(omega)}$$`,
      ),
      check: t(
        `The critical density is $${sh(rho / M_H)}$ atoms per cubic metre, and $\\frac{${natoms}}{${sh(rho / M_H)}} = ${sh(omega)}$. ✓`,
        `临界密度为每立方米 $${sh(rho / M_H)}$ 个原子，$\\frac{${natoms}}{${sh(rho / M_H)}} = ${sh(omega)}$。✓`,
      ),
    };
  },
);

/** criticalDensityAndTheFateOfTheUniverse teaches the critical density and the density parameter of the universe. */
export const criticalDensityAndTheFateOfTheUniverse: TopicDef = {
  id: "critical-density-and-the-fate-of-the-universe",
  title: t("Critical Density and the Fate of the Universe", "临界密度与宇宙的命运"),
  summary: t(
    "Find the critical density 3H₀²/8πG of the universe in kilograms and in hydrogen atoms per cubic metre, and the density parameter Ω of a kind of matter.",
    "以千克和每立方米氢原子数求宇宙的临界密度 3H₀²/8πG，并求某种物质的密度参数 Ω。",
  ),
  strand: "modern",
  prerequisites: ["hubbles-law-and-the-expanding-universe"],
  encompasses: [],
  intro: t(
    `Throw a ball upwards and it falls back unless it is faster than the escape speed. The expanding universe faces the same question on the largest scale: is there enough matter for gravity to stop the galaxies flying apart?

The answer depends on one number, the critical density, a few hydrogen atoms per cubic metre. Comparing what the universe holds with it tells us its shape and its likely future.

In this lesson you find the critical density, in kilograms and in atoms, and the density parameter of a kind of matter.`,
    `把球向上抛，除非它比逃逸速度快，否则会落回来。膨胀的宇宙在最大尺度上面临同样的问题：物质够不够多，能让引力阻止星系四散飞开？

答案取决于一个数，即临界密度，每立方米几个氢原子。把宇宙所含的物质与它比较，就能知道宇宙的形状和可能的未来。

这节课以千克和原子数求临界密度，并求某种物质的密度参数。`,
  ),
  knowledgePoints: [critKP, atomsKP, omegaKP],
};

// Interference one particle at a time

const oneIntro = t(
  `Send particles through two slits, or a grating of period $d$, so few at a time that only one is ever in the apparatus. Each lands as a single dot, yet after thousands of dots the interference fringes of waves appear, spaced on a screen a distance $L$ away by

$$\\Delta y = \\frac{\\lambda L}{d}, \\qquad \\lambda = \\frac{h}{mv}$$

with $h = 6.626 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$. Each particle interferes with itself: it is the probability of landing that follows the wave. Electrons, neutrons, atoms and molecules as large as $\\mathrm{C_{60}}$ all show it.`,
  `让粒子穿过双缝或周期为 $d$ 的光栅，每次只放极少的粒子，使装置中始终只有一个。每个粒子落下时都是一个点，可是积累几千个点之后，波的干涉条纹就出现了，在距离 $L$ 的屏上条纹间距为

$$\\Delta y = \\frac{\\lambda L}{d}, \\qquad \\lambda = \\frac{h}{mv}$$

其中 $h = 6.626 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$。每个粒子都在与自己干涉：遵循波动规律的是落点的概率。电子、中子、原子以及大到 $\\mathrm{C_{60}}$ 的分子都显示出这一点。`,
);

/** fringeCases are the particles in both locales, their mass in kg written as LaTeX and as a number, their speed in m/s, the period of the grating in nm and the distance to the screen in m. */
const fringeCases: readonly (readonly [string, string, string, number, number, number, number])[] = [
  ["C₆₀ molecules", "C₆₀ 分子", "1.196 \\times 10^{-24}", 1.196e-24, 200, 100, 1.25],
  ["C₆₀ molecules", "C₆₀ 分子", "1.196 \\times 10^{-24}", 1.196e-24, 120, 100, 1.25],
  ["neutrons", "中子", "1.675 \\times 10^{-27}", 1.675e-27, 2000, 100000, 5],
  ["helium atoms", "氦原子", "6.647 \\times 10^{-27}", 6.647e-27, 1000, 2000, 0.6],
  ["C₇₀ molecules", "C₇₀ 分子", "1.396 \\times 10^{-24}", 1.396e-24, 190, 100, 1.25],
  ["electrons", "电子", "9.109 \\times 10^{-31}", 9.109e-31, 1e7, 1000, 1.5],
  ["neutrons", "中子", "1.675 \\times 10^{-27}", 1.675e-27, 1000, 50000, 4],
  ["sodium atoms", "钠原子", "3.818 \\times 10^{-26}", 3.818e-26, 1000, 100, 1],
  ["helium atoms", "氦原子", "6.647 \\times 10^{-27}", 6.647e-27, 2000, 1000, 0.5],
  ["electrons", "电子", "9.109 \\times 10^{-31}", 9.109e-31, 2e7, 500, 1],
  ["C₆₀ molecules", "C₆₀ 分子", "1.196 \\times 10^{-24}", 1.196e-24, 150, 257, 1.2],
  ["neutrons", "中子", "1.675 \\times 10^{-27}", 1.675e-27, 500, 200000, 6],
];

const fringeKP = quantityKP(
  "fringes-built-from-single-particles",
  t("Fringes built from single particles", "由单个粒子积累的条纹"),
  both(
    oneIntro,
    `Find the de Broglie wavelength from the momentum, then the spacing exactly as for light.

> **Watch out.** The spacing $\\frac{\\lambda L}{d}$ is between neighbouring bright fringes; the first dark fringe is only half as far from the centre.`,
    `由动量求德布罗意波长，然后像光一样求间距。

> **注意。** 间距 $\\frac{\\lambda L}{d}$ 是相邻亮纹之间的距离；第一条暗纹离中心只有它的一半。`,
  ),
  fringeCases,
  ([en, zh, mTex, m, v, dnm, l]) => {
    const lambda = H_J / (m * v);
    const dy = ((lambda * l) / (dnm * 1e-9)) * 1e6;
    return {
      prompt: t(
        `${en[0]?.toUpperCase()}${en.slice(1)} of mass $${mTex}\\ \\mathrm{kg}$ moving at $${sh(v)}\\ \\mathrm{m/s}$ pass one at a time through a grating of period $${dnm}\\ \\mathrm{nm}$ and land on a detector $${l}\\ \\mathrm{m}$ away. How far apart are the bright fringes they build up? ($h = 6.626 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$.)`,
        `质量为 $${mTex}\\ \\mathrm{kg}$、速率为 $${sh(v)}\\ \\mathrm{m/s}$ 的${zh}逐个穿过周期为 $${dnm}\\ \\mathrm{nm}$ 的光栅，落在 $${l}\\ \\mathrm{m}$ 外的探测器上。它们积累出的亮纹相距多远？（$h = 6.626 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$。）`,
      ),
      answer: dy,
      unit: "µm",
      mistakes: [
        miss(
          dy / 2,
          "That is the distance from the centre to the first dark fringe; bright fringes are λL/d apart.",
          "这是从中心到第一条暗纹的距离；亮纹相距 λL/d。",
        ),
        miss(dy / (2 * Math.PI), "The de Broglie wavelength is h/mv, with h, not ħ.", "德布罗意波长是 h/mv，用 h，不是 ħ。"),
        miss(dy * 2, "That spans two fringes; neighbouring bright fringes are λL/d apart.", "这跨过了两条条纹；相邻亮纹相距 λL/d。"),
      ],
      reason: t(
        `$$\\lambda = \\frac{6.626 \\times 10^{-34}}{${mTex} \\times ${sh(v)}} = ${qv(lambda, "m")}, \\qquad \\Delta y = \\frac{${sh(lambda)} \\times ${l}}{${dnm} \\times 10^{-9}} = ${qv(dy, "µm")}$$`,
        `$$\\lambda = \\frac{6.626 \\times 10^{-34}}{${mTex} \\times ${sh(v)}} = ${qv(lambda, "m")}, \\qquad \\Delta y = \\frac{${sh(lambda)} \\times ${l}}{${dnm} \\times 10^{-9}} = ${qv(dy, "µm")}$$`,
      ),
      check: t(
        `The angle between fringes, $\\frac{\\lambda}{d} = ${sh(lambda / (dnm * 1e-9))}$ rad, times $${l}\\ \\mathrm{m}$ gives the same spacing. ✓`,
        `条纹间的角度 $\\frac{\\lambda}{d} = ${sh(lambda / (dnm * 1e-9))}$ rad 乘以 $${l}\\ \\mathrm{m}$ 得到同样的间距。✓`,
      ),
    };
  },
);

/** flightCases are the power of a faint light in W, its wavelength in nm and the length of the apparatus in m. */
const flightCases: readonly (readonly [number, number, number])[] = [
  [1e-13, 550, 1],
  [5e-13, 500, 2],
  [1e-12, 633, 1.5],
  [2e-14, 450, 1],
  [1e-11, 589, 3],
  [3e-13, 700, 0.5],
  [1e-15, 550, 2],
  [5e-12, 405, 1],
  [2e-13, 633, 0.8],
  [8e-14, 520, 1.2],
  [1e-10, 532, 2],
  [4e-13, 600, 10],
];

const flightKP = quantityKP(
  "photons-in-the-apparatus-at-once",
  t("Photons in the apparatus at once", "装置中同时有几个光子"),
  both(
    oneIntro,
    `For light, the same test needs a source so faint that photons arrive one by one. A beam of power $P$ carries $N = \\frac{P\\lambda}{hc}$ photons per second, and each takes $\\frac{\\ell}{c}$ to cross an apparatus of length $\\ell$, so on average

$$\\bar{n} = \\frac{N\\ell}{c} = \\frac{P\\lambda\\ell}{hc^2}$$

are inside at once. When $\\bar{n} \\ll 1$ the photons pass singly, yet the fringes still build up.

> **Watch out.** $N$ counts photons per second; multiply by the crossing time $\\frac{\\ell}{c}$ to count those in flight.`,
    `对光做同样的检验，需要暗到光子一个一个到达的光源。功率为 $P$ 的光束每秒携带 $N = \\frac{P\\lambda}{hc}$ 个光子，每个光子穿过长 $\\ell$ 的装置需要 $\\frac{\\ell}{c}$，所以平均有

$$\\bar{n} = \\frac{N\\ell}{c} = \\frac{P\\lambda\\ell}{hc^2}$$

个同时在装置中。$\\bar{n} \\ll 1$ 时光子逐个通过，条纹却仍然会积累出来。

> **注意。** $N$ 是每秒的光子数；要乘以穿越时间 $\\frac{\\ell}{c}$ 才是正在飞行中的光子数。`,
  ),
  flightCases,
  ([p, lnm, l]) => {
    const n = (p * lnm * 1e-9) / (H_J * C_LIGHT);
    const inside = (n * l) / C_LIGHT;
    return {
      prompt: t(
        `A faint source of $${sh(lnm)}\\ \\mathrm{nm}$ light delivers $${sh(p)}\\ \\mathrm{W}$ into a two-slit apparatus $${l}\\ \\mathrm{m}$ long. On average how many photons are inside the apparatus at once? ($h = 6.626 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$, $c = 2.998 \\times 10^{8}\\ \\mathrm{m/s}$.)`,
        `一个微弱光源向长 $${l}\\ \\mathrm{m}$ 的双缝装置输入波长 $${sh(lnm)}\\ \\mathrm{nm}$、功率 $${sh(p)}\\ \\mathrm{W}$ 的光。平均同时有多少个光子在装置中？（$h = 6.626 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$，$c = 2.998 \\times 10^{8}\\ \\mathrm{m/s}$。）`,
      ),
      answer: inside,
      unit: "",
      mistakes: [
        miss(
          n,
          "That is photons per second; multiply by the time ℓ/c each spends inside.",
          "这是每秒的光子数；要乘以每个光子在装置中停留的时间 ℓ/c。",
        ),
        miss(n * l, "Multiply by the crossing time ℓ/c, not by the length alone.", "要乘以穿越时间 ℓ/c，不是只乘以长度。"),
        miss(C_LIGHT / (n * l), "That is the inverse: the number inside is Nℓ/c.", "这是倒数：装置中的光子数是 Nℓ/c。"),
      ],
      reason: t(
        `$$N = \\frac{${sh(p)} \\times ${sh(lnm)} \\times 10^{-9}}{6.626 \\times 10^{-34} \\times 2.998 \\times 10^{8}} = ${qv(n, "s^-1")}, \\qquad \\bar{n} = \\frac{${sh(n)} \\times ${l}}{2.998 \\times 10^{8}} = ${sh(inside)}$$`,
        `$$N = \\frac{${sh(p)} \\times ${sh(lnm)} \\times 10^{-9}}{6.626 \\times 10^{-34} \\times 2.998 \\times 10^{8}} = ${qv(n, "s^-1")}, \\qquad \\bar{n} = \\frac{${sh(n)} \\times ${l}}{2.998 \\times 10^{8}} = ${sh(inside)}$$`,
      ),
      check: t(
        `Successive photons are on average $\\frac{c}{N} = ${qv(C_LIGHT / n, "m")}$ apart, compared with the $${l}\\ \\mathrm{m}$ apparatus. ✓`,
        `相继的光子平均相距 $\\frac{c}{N} = ${qv(C_LIGHT / n, "m")}$，可与 $${l}\\ \\mathrm{m}$ 长的装置相比。✓`,
      ),
    };
  },
);

/** beamCases are the current of an electron beam in fA and the electrons' speed in m/s. */
const beamCases: readonly (readonly [number, number])[] = [
  [0.16, 1.2e8],
  [1, 1e8],
  [0.5, 8e7],
  [10, 1.2e8],
  [0.05, 5e7],
  [2, 1.5e8],
  [0.1, 2e7],
  [5, 3e7],
  [0.02, 1e8],
  [20, 6e7],
  [0.3, 9e7],
  [100, 2e7],
];

const beamKP = quantityKP(
  "spacing-of-electrons-in-a-faint-beam",
  t("The spacing of electrons in a faint beam", "微弱电子束中电子的间距"),
  both(
    oneIntro,
    `A beam of current $I$ carries $\\frac{I}{e}$ electrons per second. Moving at speed $v$, successive electrons are on average

$$s = \\frac{v}{I/e} = \\frac{ev}{I}$$

apart, with $e = 1.602 \\times 10^{-19}\\ \\mathrm{C}$. When $s$ is far longer than the apparatus, each electron is alone in it.

> **Watch out.** $\\mathrm{1\\ fA} = 10^{-15}\\ \\mathrm{A}$.`,
    `电流为 $I$ 的电子束每秒携带 $\\frac{I}{e}$ 个电子。以速率 $v$ 运动时，相继的电子平均相距

$$s = \\frac{v}{I/e} = \\frac{ev}{I}$$

其中 $e = 1.602 \\times 10^{-19}\\ \\mathrm{C}$。当 $s$ 远大于装置的长度时，装置中每次只有一个电子。

> **注意。** $\\mathrm{1\\ fA} = 10^{-15}\\ \\mathrm{A}$。`,
  ),
  beamCases,
  ([ifa, v]) => {
    const rate = (ifa * 1e-15) / E_C;
    const s = v / rate;
    return {
      prompt: t(
        `An electron beam of $${ifa}\\ \\mathrm{fA}$ is used in a two-slit experiment, the electrons moving at $${sh(v)}\\ \\mathrm{m/s}$. On average how far apart are successive electrons along the beam? ($e = 1.602 \\times 10^{-19}\\ \\mathrm{C}$.)`,
        `一个双缝实验使用 $${ifa}\\ \\mathrm{fA}$ 的电子束，电子速率为 $${sh(v)}\\ \\mathrm{m/s}$。沿电子束相继的电子平均相距多远？（$e = 1.602 \\times 10^{-19}\\ \\mathrm{C}$。）`,
      ),
      answer: s,
      unit: "m",
      mistakes: [
        miss(v / (ifa * 1e-15), "Divide the current by e to count electrons per second.", "要把电流除以 e，才得到每秒的电子数。"),
        miss(rate / v, "That is the number of electrons per metre; the spacing is its inverse.", "这是每米的电子数；间距是它的倒数。"),
        miss(s * 1e15, "1 fA is 10⁻¹⁵ A.", "1 fA 是 10⁻¹⁵ A。"),
      ],
      reason: t(
        `$$\\frac{I}{e} = \\frac{${ifa} \\times 10^{-15}}{1.602 \\times 10^{-19}} = ${qv(rate, "s^-1")}, \\qquad s = \\frac{${sh(v)}}{${sh(rate)}} = ${qv(s, "m")}$$`,
        `$$\\frac{I}{e} = \\frac{${ifa} \\times 10^{-15}}{1.602 \\times 10^{-19}} = ${qv(rate, "s^-1")}, \\qquad s = \\frac{${sh(v)}}{${sh(rate)}} = ${qv(s, "m")}$$`,
      ),
      check: t(
        `Each electron arrives on average $${qv((1 / rate) * 1e6, "µs")}$ after the one before, and in that time travels $${qv(s, "m")}$. ✓`,
        `每个电子平均比前一个晚 $${qv((1 / rate) * 1e6, "µs")}$ 到达，这段时间内它走了 $${qv(s, "m")}$。✓`,
      ),
    };
  },
);

/** interferenceOneParticleAtATime teaches interference built up from single particles and photons. */
export const interferenceOneParticleAtATime: TopicDef = {
  id: "interference-one-particle-at-a-time",
  title: t("Interference One Particle at a Time", "逐个粒子的干涉"),
  summary: t(
    "Find the spacing λL/d of fringes built up from single electrons, neutrons, atoms and molecules, how many photons are in an apparatus at once in a faint beam, and how far apart electrons are in a faint beam.",
    "求由单个电子、中子、原子和分子积累出的条纹间距 λL/d，微弱光束中装置里同时有几个光子，以及微弱电子束中电子的间距。",
  ),
  strand: "modern",
  prerequisites: ["matter-waves"],
  encompasses: [],
  intro: t(
    `In 1989 a team at Hitachi sent electrons through an electron biprism so slowly that each was alone in the microscope. The screen showed scattered dots, one per electron, and over twenty minutes the dots gathered into interference fringes.

It is the clearest picture of wave–particle duality: each particle arrives whole, at one place, yet where it is likely to arrive follows a wave that went both ways at once. Since then the same has been seen with neutrons, atoms and molecules of sixty atoms.

In this lesson you find the spacing of the fringes, and check that the particles really were one at a time.`,
    `1989 年，日立公司的一个团队让电子极慢地穿过电子双棱镜，使显微镜中每次只有一个电子。屏上出现零散的点，每个电子一个，二十分钟后这些点汇成了干涉条纹。

这是波粒二象性最清晰的图像：每个粒子都完整地到达一个地方，可它可能到达哪里，却遵循同时走过两条路的波。此后，中子、原子和由六十个原子组成的分子都显示了同样的现象。

这节课求条纹的间距，并核实粒子确实是逐个通过的。`,
  ),
  knowledgePoints: [fringeKP, flightKP, beamKP],
};
