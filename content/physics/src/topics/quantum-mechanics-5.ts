import type { Figure, KnowledgePointDef, Problem, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { Q } from "@ga/subject-math";
import { graph, qty, quantityProblem, show, toQ } from "@ga/subject-physics";
import { withCheck } from "./sound.ts";

/** num reads a floating-point result as an exact Q to eight significant figures, so that tiny and huge values survive. */
const num = (x: number): Q => toQ(String(Number(x.toPrecision(8))));
/** sh writes a number as LaTeX to `digits` significant figures. */
const sh = (x: number, digits = 3): string => show(num(x), digits);
/** qv writes a number with its unit as LaTeX to `digits` significant figures. */
const qv = (x: number, unit: string, digits = 3): string => qty(num(x), unit, digits);

/** HBAR is the reduced Planck constant in J·s and H the Planck constant in J·s. */
const HBAR = 1.0546e-34;
const H = 6.626e-34;
/** HBAR_EVFS is ħ in eV·fs, HC is ħc in eV·nm and HC_MEV ħc in MeV·fm. */
const HBAR_EVFS = 0.6582;
const HC = 197.3;
const HC_MEV = 197.3;
/** ME is the electron's mass in kg and E_CH the elementary charge in C. */
const ME = 9.11e-31;
const E_CH = 1.6e-19;
/** H2M is ħ²/2mₑ in eV·nm², and H2MN is ħ²/2mₙ for a nucleon in MeV·fm². */
const H2M = 0.0381;
const H2MN = 20.72;
/** U_EV is the atomic mass unit's rest energy in eV. */
const U_EV = 931.5e6;
/** DEG converts degrees to radians. */
const DEG = Math.PI / 180;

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

/** erf is the error function, to about seven decimal places (Abramowitz and Stegun 7.1.26). */
const erf = (x: number): number => {
  const s = Math.sign(x);
  const a = Math.abs(x);
  const k = 1 / (1 + 0.3275911 * a);
  const y = 1 - ((((1.061405429 * k - 1.453152027) * k + 1.421413741) * k - 0.284496736) * k + 0.254829592) * k * Math.exp(-a * a);
  return s * y;
};

/** simpson integrates f from a to b with n (even) steps. */
const simpson = (f: (x: number) => number, a: number, b: number, n = 2000): number => {
  const h = (b - a) / n;
  let s = f(a) + f(b);
  for (let i = 1; i < n; i++) s += (i % 2 === 1 ? 4 : 2) * f(a + i * h);
  return (s * h) / 3;
};

/** half writes a whole or half-integer as LaTeX. */
const half = (x: number): string => (Number.isInteger(x) ? `${x}` : `${x < 0 ? "-" : ""}\\tfrac{${Math.round(2 * Math.abs(x))}}{2}`);

// The bound states of a finite square well

const wellIntro = t(
  `A well of depth $V_0$ and width $2a$, $V = -V_0$ for $|x| < a$ and $0$ outside, holds bound states with $-V_0 < E < 0$. Inside, $\\psi$ oscillates with $k = \\frac{\\sqrt{2m(E + V_0)}}{\\hbar}$; outside it decays as $e^{-\\kappa|x|}$ with $\\kappa = \\frac{\\sqrt{-2mE}}{\\hbar}$. Matching $\\psi$ and $\\psi'$ at $x = a$, with $z = ka$, gives

$$\\text{even: } \\tan z = \\sqrt{\\left(\\frac{z_0}{z}\\right)^{2} - 1}, \\qquad \\text{odd: } -\\cot z = \\sqrt{\\left(\\frac{z_0}{z}\\right)^{2} - 1}, \\qquad z_0 = \\frac{a}{\\hbar}\\sqrt{2mV_0}.$$

Everything depends on the single number $z_0$, the **strength** of the well. Plotted against $z$, the right-hand side falls from infinity to zero at $z = z_0$; each branch of $\\tan z$ or $-\\cot z$ it crosses is one bound state. A new branch begins every $\\frac{\\pi}{2}$, even and odd in turn.`,
  `深度为 $V_0$、宽度为 $2a$ 的势阱，$|x| < a$ 时 $V = -V_0$，阱外为 $0$，它的束缚态满足 $-V_0 < E < 0$。阱内 $\\psi$ 振荡，$k = \\frac{\\sqrt{2m(E + V_0)}}{\\hbar}$；阱外按 $e^{-\\kappa|x|}$ 衰减，$\\kappa = \\frac{\\sqrt{-2mE}}{\\hbar}$。在 $x = a$ 处衔接 $\\psi$ 和 $\\psi'$，令 $z = ka$，得到

$$\\text{偶态：} \\tan z = \\sqrt{\\left(\\frac{z_0}{z}\\right)^{2} - 1}, \\qquad \\text{奇态：} -\\cot z = \\sqrt{\\left(\\frac{z_0}{z}\\right)^{2} - 1}, \\qquad z_0 = \\frac{a}{\\hbar}\\sqrt{2mV_0}.$$

一切只取决于一个数 $z_0$，即势阱的**强度**。对 $z$ 作图，右边从无穷大降到 $z = z_0$ 处的零；它与 $\\tan z$ 或 $-\\cot z$ 的每一支相交一次，就是一个束缚态。每隔 $\\frac{\\pi}{2}$ 开始新的一支，偶态和奇态交替。`,
);

/** strengthCases are the well's half-width in nm and its depth in eV, for an electron. */
const strengthCases: readonly (readonly [number, number])[] = [
  [0.2, 5],
  [0.3, 10],
  [0.5, 2],
  [0.1, 20],
  [0.25, 1],
  [0.4, 3],
  [1, 0.5],
  [0.15, 8],
  [0.6, 1.5],
  [0.35, 4],
  [0.5, 0.2],
  [0.8, 0.8],
];

/** z0Of is the strength of a well of half-width a nm and depth V eV for an electron. */
const z0Of = (a: number, V: number): number => a * Math.sqrt(V / H2M);

const strengthKP = quantityKP(
  "strength-of-a-finite-well",
  t("The strength of a finite well", "有限深势阱的强度"),
  both(
    wellIntro,
    `For an electron $\\frac{\\hbar^{2}}{2m_e} = 0.0381\\ \\mathrm{eV \\cdot nm^{2}}$, so $z_0 = a\\sqrt{\\frac{V_0}{0.0381\\ \\mathrm{eV \\cdot nm^{2}}}}$ with $a$ in nm and $V_0$ in eV. A deep, wide well has a large $z_0$ and many states; a shallow, narrow one has $z_0$ small and only one.

> **Watch out.** $a$ is the **half**-width: a well $0.4\\ \\mathrm{nm}$ wide has $a = 0.2\\ \\mathrm{nm}$.`,
    `对电子，$\\frac{\\hbar^{2}}{2m_e} = 0.0381\\ \\mathrm{eV \\cdot nm^{2}}$，所以 $z_0 = a\\sqrt{\\frac{V_0}{0.0381\\ \\mathrm{eV \\cdot nm^{2}}}}$，$a$ 以 nm、$V_0$ 以 eV 为单位。又深又宽的势阱 $z_0$ 大，态多；又浅又窄的势阱 $z_0$ 小，只有一个态。

> **注意。** $a$ 是**半**宽度：宽 $0.4\\ \\mathrm{nm}$ 的势阱 $a = 0.2\\ \\mathrm{nm}$。`,
  ),
  strengthCases,
  ([a, V]) => {
    const z0 = z0Of(a, V);
    return {
      prompt: t(
        `An electron is held in a square well $${sh(2 * a)}\\ \\mathrm{nm}$ wide and $${V}\\ \\mathrm{eV}$ deep. What is the well's strength $z_0 = \\frac{a}{\\hbar}\\sqrt{2m_eV_0}$? ($\\frac{\\hbar^{2}}{2m_e} = 0.0381\\ \\mathrm{eV \\cdot nm^{2}}$)`,
        `电子处于宽 $${sh(2 * a)}\\ \\mathrm{nm}$、深 $${V}\\ \\mathrm{eV}$ 的方势阱中。势阱的强度 $z_0 = \\frac{a}{\\hbar}\\sqrt{2m_eV_0}$ 是多少？（$\\frac{\\hbar^{2}}{2m_e} = 0.0381\\ \\mathrm{eV \\cdot nm^{2}}$）`,
      ),
      answer: z0,
      unit: "",
      mistakes: [
        miss(2 * z0, "a is the half-width, half the width given.", "a 是半宽度，即所给宽度的一半。"),
        miss(z0 * z0, "Take the square root: z₀ = a√(V₀/0.0381).", "要开平方：z₀ = a√(V₀/0.0381)。"),
        miss(z0 / Math.SQRT2, "ħ²/2m already contains the 2: z₀² = a²V₀/(ħ²/2m).", "ħ²/2m 已含因子 2：z₀² = a²V₀/(ħ²/2m)。"),
      ],
      reason: t(
        `The half-width is $a = ${sh(a)}\\ \\mathrm{nm}$, and $z_0^{2} = \\frac{a^{2}V_0}{\\hbar^{2}/2m_e}$:

$$z_0 = ${sh(a)} \\times \\sqrt{\\frac{${V}}{0.0381}} \\approx ${sh(z0)}.$$`,
        `半宽度 $a = ${sh(a)}\\ \\mathrm{nm}$，$z_0^{2} = \\frac{a^{2}V_0}{\\hbar^{2}/2m_e}$：

$$z_0 = ${sh(a)} \\times \\sqrt{\\frac{${V}}{0.0381}} \\approx ${sh(z0)}.$$`,
      ),
      check: t(
        `Dimensionless, as it must be: $\\mathrm{nm} \\times \\sqrt{\\mathrm{eV}/(\\mathrm{eV \\cdot nm^{2}})}$. It holds about $\\frac{2z_0}{\\pi} + 1 \\approx ${sh(Math.floor((2 * z0) / Math.PI) + 1)}$ bound states. ✓`,
        `无量纲，理应如此：$\\mathrm{nm} \\times \\sqrt{\\mathrm{eV}/(\\mathrm{eV \\cdot nm^{2}})}$。它约有 $\\frac{2z_0}{\\pi} + 1 \\approx ${sh(Math.floor((2 * z0) / Math.PI) + 1)}$ 个束缚态。✓`,
      ),
    };
  },
);

/** countCases are the half-width in nm and the depth in eV, chosen away from the thresholds. */
const countCases: readonly (readonly [number, number])[] = [
  [0.2, 5],
  [0.3, 10],
  [0.5, 2],
  [0.1, 20],
  [0.25, 1],
  [0.4, 3],
  [1, 0.5],
  [0.15, 8],
  [0.6, 1.5],
  [0.35, 4],
  [0.12, 0.5],
  [0.8, 0.8],
];

const countKP = quantityKP(
  "number-of-bound-states-in-a-well",
  t("The number of bound states in a well", "势阱中束缚态的数目"),
  both(
    wellIntro,
    `The curve $\\sqrt{(z_0/z)^{2} - 1}$ crosses one branch for each multiple of $\\frac{\\pi}{2}$ below $z_0$, counting $0$:

$$N = 1 + \\left\\lfloor \\frac{2z_0}{\\pi} \\right\\rfloor.$$

So a one-dimensional well, however shallow, always holds at least one even state; a second, odd state appears when $z_0$ passes $\\frac{\\pi}{2}$, a third at $\\pi$, and so on.

> **Watch out.** Count the even **and** the odd states: a new one begins every $\\frac{\\pi}{2}$, not every $\\pi$.`,
    `曲线 $\\sqrt{(z_0/z)^{2} - 1}$ 对 $z_0$ 以下 $\\frac{\\pi}{2}$ 的每个倍数（包括 $0$）各穿过一支：

$$N = 1 + \\left\\lfloor \\frac{2z_0}{\\pi} \\right\\rfloor.$$

所以一维势阱无论多浅，总至少有一个偶态；$z_0$ 超过 $\\frac{\\pi}{2}$ 时出现第二个即奇态，超过 $\\pi$ 时出现第三个，依此类推。

> **注意。** 偶态**和**奇态都要数：每隔 $\\frac{\\pi}{2}$ 就开始一个新态，不是每隔 $\\pi$。`,
  ),
  countCases,
  ([a, V]) => {
    const z0 = z0Of(a, V);
    const N = 1 + Math.floor((2 * z0) / Math.PI);
    return {
      prompt: t(
        `How many bound states does an electron have in a square well $${sh(2 * a)}\\ \\mathrm{nm}$ wide and $${V}\\ \\mathrm{eV}$ deep? ($\\frac{\\hbar^{2}}{2m_e} = 0.0381\\ \\mathrm{eV \\cdot nm^{2}}$)`,
        `宽 $${sh(2 * a)}\\ \\mathrm{nm}$、深 $${V}\\ \\mathrm{eV}$ 的方势阱中，电子有几个束缚态？（$\\frac{\\hbar^{2}}{2m_e} = 0.0381\\ \\mathrm{eV \\cdot nm^{2}}$）`,
      ),
      answer: N,
      unit: "",
      mistakes: [
        miss(
          1 + Math.floor(z0 / Math.PI),
          "That counts only the even states; odd ones begin halfway between.",
          "那只数了偶态；奇态在两者中间开始。",
        ),
        miss(
          Math.floor((2 * z0) / Math.PI),
          "A one-dimensional well always holds at least one state: add 1.",
          "一维势阱至少有一个态：要加 1。",
        ),
        miss(1 + Math.floor((4 * z0) / Math.PI), "a is the half-width, half the width given.", "a 是半宽度，即所给宽度的一半。"),
      ],
      reason: t(
        `With $a = ${sh(a)}\\ \\mathrm{nm}$, $z_0 = ${sh(a)}\\sqrt{${V}/0.0381} \\approx ${sh(z0)}$, and $\\frac{2z_0}{\\pi} \\approx ${sh((2 * z0) / Math.PI)}$.

So $N = 1 + ${Math.floor((2 * z0) / Math.PI)} = ${N}$.`,
        `$a = ${sh(a)}\\ \\mathrm{nm}$，$z_0 = ${sh(a)}\\sqrt{${V}/0.0381} \\approx ${sh(z0)}$，$\\frac{2z_0}{\\pi} \\approx ${sh((2 * z0) / Math.PI)}$。

所以 $N = 1 + ${Math.floor((2 * z0) / Math.PI)} = ${N}$。`,
      ),
      check: t(
        `The top state has $z$ between $${sh(((N - 1) * Math.PI) / 2)}$ and $z_0 = ${sh(z0)}$, so it lies just below the rim; the next would need $z_0 > ${sh((N * Math.PI) / 2)}$. ✓`,
        `最高的态 $z$ 在 $${sh(((N - 1) * Math.PI) / 2)}$ 与 $z_0 = ${sh(z0)}$ 之间，正好在阱口之下；下一个态需要 $z_0 > ${sh((N * Math.PI) / 2)}$。✓`,
      ),
    };
  },
);

/** depthCases are the well's width in nm and the number of bound states wanted. */
const depthCases: readonly (readonly [number, number])[] = [
  [0.4, 2],
  [0.4, 3],
  [1, 2],
  [1, 4],
  [0.2, 2],
  [0.6, 3],
  [2, 5],
  [0.5, 2],
  [0.8, 3],
  [0.3, 2],
  [1.5, 4],
  [0.25, 3],
];

const depthKP = quantityKP(
  "least-depth-for-bound-states",
  t("The least depth for a number of bound states", "容纳若干束缚态所需的最小深度"),
  both(
    wellIntro,
    `The $N$th state appears when $z_0$ reaches $(N - 1)\\frac{\\pi}{2}$. Setting $\\frac{a}{\\hbar}\\sqrt{2mV_0} = (N - 1)\\frac{\\pi}{2}$,

$$V_0 = \\frac{\\hbar^{2}}{2m}\\left(\\frac{(N - 1)\\pi}{2a}\\right)^{2}.$$

Any deeper and the well holds $N$ states; at that depth the $N$th sits exactly at the rim, $E = 0$.

> **Watch out.** The first state needs no depth at all, so the $N$th needs $(N - 1)\\frac{\\pi}{2}$, not $N\\frac{\\pi}{2}$.`,
    `第 $N$ 个态在 $z_0$ 达到 $(N - 1)\\frac{\\pi}{2}$ 时出现。令 $\\frac{a}{\\hbar}\\sqrt{2mV_0} = (N - 1)\\frac{\\pi}{2}$，

$$V_0 = \\frac{\\hbar^{2}}{2m}\\left(\\frac{(N - 1)\\pi}{2a}\\right)^{2}.$$

再深一点势阱就有 $N$ 个态；恰好在这个深度时，第 $N$ 个态正位于阱口，$E = 0$。

> **注意。** 第一个态不需要任何深度，所以第 $N$ 个态需要 $(N - 1)\\frac{\\pi}{2}$，不是 $N\\frac{\\pi}{2}$。`,
  ),
  depthCases,
  ([w, N]) => {
    const a = w / 2;
    const V = H2M * (((N - 1) * Math.PI) / (2 * a)) ** 2;
    return {
      prompt: t(
        `How deep must a square well $${w}\\ \\mathrm{nm}$ wide be for an electron to have at least $${N}$ bound states in it? ($\\frac{\\hbar^{2}}{2m_e} = 0.0381\\ \\mathrm{eV \\cdot nm^{2}}$)`,
        `宽 $${w}\\ \\mathrm{nm}$ 的方势阱至少要多深，电子才能在其中有 $${N}$ 个束缚态？（$\\frac{\\hbar^{2}}{2m_e} = 0.0381\\ \\mathrm{eV \\cdot nm^{2}}$）`,
      ),
      answer: V,
      unit: "eV",
      mistakes: [
        miss(
          H2M * ((N * Math.PI) / (2 * a)) ** 2,
          "The first state needs no depth: use (N − 1)π/2.",
          "第一个态不需要深度：用 (N − 1)π/2。",
        ),
        miss(H2M * (((N - 1) * Math.PI) / (2 * w)) ** 2, "a is the half-width, half the width given.", "a 是半宽度，即所给宽度的一半。"),
        miss(
          H2M * (((N - 1) * Math.PI) / a) ** 2,
          "A new state begins every π/2 of z₀, not every π.",
          "z₀ 每增加 π/2 就开始一个新态，不是每 π。",
        ),
      ],
      reason: t(
        `The $${N}$th state needs $z_0 = ${N - 1} \\times \\frac{\\pi}{2} \\approx ${sh(((N - 1) * Math.PI) / 2)}$. With $a = ${sh(a)}\\ \\mathrm{nm}$,

$$V_0 = 0.0381 \\times \\left(\\frac{${sh(((N - 1) * Math.PI) / 2)}}{${sh(a)}}\\right)^{2} \\approx ${qv(V, "eV")}.$$`,
        `第 $${N}$ 个态需要 $z_0 = ${N - 1} \\times \\frac{\\pi}{2} \\approx ${sh(((N - 1) * Math.PI) / 2)}$。$a = ${sh(a)}\\ \\mathrm{nm}$，

$$V_0 = 0.0381 \\times \\left(\\frac{${sh(((N - 1) * Math.PI) / 2)}}{${sh(a)}}\\right)^{2} \\approx ${qv(V, "eV")}.$$`,
      ),
      check: t(
        `Back: $z_0 = ${sh(a)}\\sqrt{${sh(V)}/0.0381} \\approx ${sh(z0Of(a, V))} = ${N - 1}\\cdot\\frac{\\pi}{2}$. ✓`,
        `回代：$z_0 = ${sh(a)}\\sqrt{${sh(V)}/0.0381} \\approx ${sh(z0Of(a, V))} = ${N - 1}\\cdot\\frac{\\pi}{2}$。✓`,
      ),
    };
  },
);

/** boundStatesOfAFiniteSquareWell teaches the strength of a finite well, the number of its bound states and the depth they need. */
export const boundStatesOfAFiniteSquareWell: TopicDef = {
  id: "bound-states-of-a-finite-square-well",
  title: t("Bound States of a Finite Square Well", "有限深方势阱的束缚态"),
  summary: t(
    "Find a finite well's strength z₀ = (a/ħ)√(2mV₀), count its bound states 1 + ⌊2z₀/π⌋, and find the depth a number of states needs.",
    "求有限深势阱的强度 z₀ = (a/ħ)√(2mV₀)，数出束缚态的个数 1 + ⌊2z₀/π⌋，并求容纳若干态所需的深度。",
  ),
  strand: "modern",
  prerequisites: ["finite-well-and-tunnelling"],
  encompasses: [],
  intro: t(
    `An infinite well holds infinitely many states; a delta well holds exactly one. A real well, of finite depth and width, lies between: it holds some number of states, and the wave function leaks a little into the walls.

The energies come from equations that cannot be solved by algebra, but a graph answers the questions that matter: how many states there are and roughly where. Both depend on a single number, the well's strength.

In this lesson you compute that strength, count the states it allows, and work back to the depth a well needs.`,
    `无限深势阱有无穷多个态，δ 势阱恰有一个。真实的势阱深度和宽度都有限，介于两者之间：它有若干个态，波函数稍稍渗入阱壁。

能量由无法用代数求解的方程给出，但图解足以回答要紧的问题：有几个态，大致在哪里。两者都只取决于一个数，即势阱的强度。

这节课计算这个强度，数出它允许的态，并反过来求势阱需要的深度。`,
  ),
  knowledgePoints: [strengthKP, countKP, depthKP],
};

// The wave functions of the oscillator

const oscIntro = t(
  `The oscillator's states, built from $\\psi_0$ by the raising operator, are Hermite polynomials times a Gaussian:

$$\\psi_n(x) = \\frac{1}{\\sqrt{2^{n}n!}}\\left(\\frac{1}{\\pi x_0^{2}}\\right)^{1/4}H_n\\!\\left(\\frac{x}{x_0}\\right)e^{-x^{2}/2x_0^{2}}, \\qquad x_0 = \\sqrt{\\frac{\\hbar}{m\\omega}}.$$

Here $H_0 = 1$, $H_1 = 2\\xi$, $H_2 = 4\\xi^{2} - 2$. The length $x_0$ sets the scale of everything: in level $n$ a classical oscillator of the same energy, $(n + \\frac{1}{2})\\hbar\\omega = \\frac{1}{2}m\\omega^{2}A^{2}$, would swing between the **turning points** $\\pm A_n = \\pm\\sqrt{2n + 1}\\,x_0$. In practice $x_0 = \\frac{\\hbar c}{\\sqrt{mc^{2}\\cdot\\hbar\\omega}}$, with $\\hbar c = 197.3\\ \\mathrm{eV \\cdot nm}$ and the reduced mass in atomic mass units, $1\\ \\mathrm{u} = 931.5\\ \\mathrm{MeV}/c^{2}$.`,
  `谐振子的各个态由 $\\psi_0$ 经升算符得到，是厄米多项式乘以高斯函数：

$$\\psi_n(x) = \\frac{1}{\\sqrt{2^{n}n!}}\\left(\\frac{1}{\\pi x_0^{2}}\\right)^{1/4}H_n\\!\\left(\\frac{x}{x_0}\\right)e^{-x^{2}/2x_0^{2}}, \\qquad x_0 = \\sqrt{\\frac{\\hbar}{m\\omega}}.$$

其中 $H_0 = 1$，$H_1 = 2\\xi$，$H_2 = 4\\xi^{2} - 2$。长度 $x_0$ 决定一切的尺度：在能级 $n$，同样能量 $(n + \\frac{1}{2})\\hbar\\omega = \\frac{1}{2}m\\omega^{2}A^{2}$ 的经典振子在**转折点** $\\pm A_n = \\pm\\sqrt{2n + 1}\\,x_0$ 之间摆动。实际计算时 $x_0 = \\frac{\\hbar c}{\\sqrt{mc^{2}\\cdot\\hbar\\omega}}$，$\\hbar c = 197.3\\ \\mathrm{eV \\cdot nm}$，约化质量以原子质量单位计，$1\\ \\mathrm{u} = 931.5\\ \\mathrm{MeV}/c^{2}$。`,
);

/** Molecule is a diatomic molecule: its names, its reduced mass in u and its vibrational quantum ħω in eV. */
type Molecule = readonly [string, string, number, number];
const H2: Molecule = ["H₂", "H₂", 0.504, 0.516];
const HCL: Molecule = ["HCl", "HCl", 0.98, 0.358];
const CO: Molecule = ["CO", "CO", 6.86, 0.266];
const N2: Molecule = ["N₂", "N₂", 7.0, 0.289];
const O2: Molecule = ["O₂", "O₂", 8.0, 0.196];
const HF: Molecule = ["HF", "HF", 0.957, 0.495];
const NO: Molecule = ["NO", "NO", 7.47, 0.236];
const CL2: Molecule = ["Cl₂", "Cl₂", 17.5, 0.0694];
const I2: Molecule = ["I₂", "I₂", 63.45, 0.0266];

/** x0Of is the oscillator length of a molecule in pm. */
const x0Of = ([, , mu, hw]: Molecule): number => (HC / Math.sqrt(mu * U_EV * hw)) * 1000;

const molLine = (m: Molecule): Text =>
  t(
    `the reduced mass is $${m[2]}\\ \\mathrm{u}$ and $\\hbar\\omega = ${m[3]}\\ \\mathrm{eV}$`,
    `约化质量为 $${m[2]}\\ \\mathrm{u}$，$\\hbar\\omega = ${m[3]}\\ \\mathrm{eV}$`,
  );

/** turnCases are a molecule and a vibrational level. */
const turnCases: readonly (readonly [Molecule, number])[] = [
  [CO, 0],
  [HCL, 1],
  [H2, 0],
  [N2, 2],
  [O2, 1],
  [HF, 3],
  [NO, 0],
  [CL2, 2],
  [I2, 1],
  [CO, 3],
  [H2, 2],
  [HCL, 0],
];

const turnKP = quantityKP(
  "classical-turning-points-of-a-level",
  t("The classical turning points of a level", "能级的经典转折点"),
  both(
    oscIntro,
    `A molecule's bond vibrates like a spring. Its zero-point swing, a few picometres, is a few percent of the bond length; higher levels swing farther, as $\\sqrt{2n + 1}$.

> **Watch out.** The energy is $(n + \\frac{1}{2})\\hbar\\omega$, so $A_n = \\sqrt{2n + 1}\\,x_0$; even the ground state swings to $x_0$.`,
    `分子的化学键像弹簧一样振动。它的零点摆幅只有几皮米，是键长的百分之几；能级越高摆得越远，按 $\\sqrt{2n + 1}$ 增大。

> **注意。** 能量是 $(n + \\frac{1}{2})\\hbar\\omega$，所以 $A_n = \\sqrt{2n + 1}\\,x_0$；即使基态也摆到 $x_0$。`,
  ),
  turnCases,
  ([m, n]) => {
    const x0 = x0Of(m);
    const A = Math.sqrt(2 * n + 1) * x0;
    return {
      prompt: t(
        `For the vibration of ${m[0]}, ${molLine(m).en}. In level $n = ${n}$, how far from equilibrium is the classical turning point? ($\\hbar c = 197.3\\ \\mathrm{eV \\cdot nm}$, $1\\ \\mathrm{u} = 931.5\\ \\mathrm{MeV}/c^{2}$)`,
        `${m[1]}的振动中，${molLine(m)["zh-CN"]}。在能级 $n = ${n}$，经典转折点离平衡位置多远？（$\\hbar c = 197.3\\ \\mathrm{eV \\cdot nm}$，$1\\ \\mathrm{u} = 931.5\\ \\mathrm{MeV}/c^{2}$）`,
      ),
      answer: A,
      unit: "pm",
      mistakes: [
        ...(n > 0 ? [miss(x0, "Level n swings √(2n + 1) times farther than x₀.", "能级 n 的摆幅是 x₀ 的 √(2n + 1) 倍。")] : []),
        miss(Math.sqrt(n + 0.5) * x0, "(n + ½)ħω = ½mω²A² gives A² = (2n + 1)x₀².", "(n + ½)ħω = ½mω²A² 给出 A² = (2n + 1)x₀²。"),
        miss(A * Math.sqrt(2), "x₀ = √(ħ/mω), with no factor 2.", "x₀ = √(ħ/mω)，没有因子 2。"),
      ],
      reason: t(
        `$mc^{2} = ${m[2]} \\times 931.5\\ \\mathrm{MeV} \\approx ${sh(m[2] * U_EV)}\\ \\mathrm{eV}$, so

$$x_0 = \\frac{197.3}{\\sqrt{${sh(m[2] * U_EV)} \\times ${m[3]}}}\\ \\mathrm{nm} \\approx ${qv(x0, "pm")}.$$

Then $A_{${n}} = \\sqrt{${2 * n + 1}} \\times ${sh(x0)} \\approx ${qv(A, "pm")}$.`,
        `$mc^{2} = ${m[2]} \\times 931.5\\ \\mathrm{MeV} \\approx ${sh(m[2] * U_EV)}\\ \\mathrm{eV}$，所以

$$x_0 = \\frac{197.3}{\\sqrt{${sh(m[2] * U_EV)} \\times ${m[3]}}}\\ \\mathrm{nm} \\approx ${qv(x0, "pm")}.$$

于是 $A_{${n}} = \\sqrt{${2 * n + 1}} \\times ${sh(x0)} \\approx ${qv(A, "pm")}$。`,
      ),
      check: t(
        `A few picometres: small beside bond lengths of about $100\\ \\mathrm{pm}$, as the harmonic picture needs. ✓`,
        `几皮米：与约 $100\\ \\mathrm{pm}$ 的键长相比很小，正合谐振子图像的要求。✓`,
      ),
    };
  },
);

/** centreCases are a molecule and a half-width in pm. */
const centreCases: readonly (readonly [Molecule, number])[] = [
  [CO, 3],
  [HCL, 5],
  [H2, 10],
  [N2, 2],
  [O2, 4],
  [HF, 6],
  [NO, 5],
  [CL2, 3],
  [I2, 2],
  [CO, 6],
  [H2, 15],
  [HCL, 12],
];

const centreKP = quantityKP(
  "probability-near-the-centre-of-the-ground-state",
  t("The probability near the centre of the ground state", "基态中心附近的概率"),
  both(
    oscIntro,
    `In the ground state $|\\psi_0|^{2} = \\frac{1}{\\sqrt{\\pi}x_0}e^{-x^{2}/x_0^{2}}$, a normal distribution of standard deviation $\\frac{x_0}{\\sqrt{2}}$. The probability of finding the particle within $b$ of the centre is

$$P(|x| < b) = \\operatorname{erf}\\!\\left(\\frac{b}{x_0}\\right).$$

At $b = x_0$, the turning point of the ground state, it is $\\operatorname{erf}(1) = 0.843$: almost $16\\%$ of the time the particle is where a classical one could never go.

> **Watch out.** The exponent of $|\\psi_0|^{2}$ is $-\\frac{x^{2}}{x_0^{2}}$, so the argument of erf is $\\frac{b}{x_0}$, not $\\frac{b}{\\sqrt{2}x_0}$.`,
    `在基态 $|\\psi_0|^{2} = \\frac{1}{\\sqrt{\\pi}x_0}e^{-x^{2}/x_0^{2}}$，这是标准差为 $\\frac{x_0}{\\sqrt{2}}$ 的正态分布。粒子在中心 $b$ 以内的概率为

$$P(|x| < b) = \\operatorname{erf}\\!\\left(\\frac{b}{x_0}\\right).$$

在 $b = x_0$，即基态的转折点，它是 $\\operatorname{erf}(1) = 0.843$：将近 $16\\%$ 的时间粒子处在经典粒子永远到不了的地方。

> **注意。** $|\\psi_0|^{2}$ 的指数是 $-\\frac{x^{2}}{x_0^{2}}$，所以 erf 的自变量是 $\\frac{b}{x_0}$，不是 $\\frac{b}{\\sqrt{2}x_0}$。`,
  ),
  centreCases,
  ([m, b]) => {
    const x0 = x0Of(m);
    const P = erf(b / x0);
    return {
      prompt: t(
        `The vibration of ${m[0]} is in its ground state; ${molLine(m).en}. What is the probability that the bond length is within $${b}\\ \\mathrm{pm}$ of equilibrium? ($\\hbar c = 197.3\\ \\mathrm{eV \\cdot nm}$, $1\\ \\mathrm{u} = 931.5\\ \\mathrm{MeV}/c^{2}$)`,
        `${m[1]}的振动处于基态；${molLine(m)["zh-CN"]}。键长与平衡值相差在 $${b}\\ \\mathrm{pm}$ 以内的概率是多少？（$\\hbar c = 197.3\\ \\mathrm{eV \\cdot nm}$，$1\\ \\mathrm{u} = 931.5\\ \\mathrm{MeV}/c^{2}$）`,
      ),
      answer: P,
      unit: "",
      mistakes: [
        miss(erf(b / (Math.SQRT2 * x0)), "|ψ₀|² falls as e^(−x²/x₀²): the argument is b/x₀.", "|ψ₀|² 按 e^(−x²/x₀²) 下降：自变量是 b/x₀。"),
        miss(1 - P, "That is the probability of lying farther out.", "那是在更远处的概率。"),
        miss(
          Math.min(1, b / x0),
          "Integrate the Gaussian; the probability is not proportional to b.",
          "要对高斯函数积分；概率与 b 不成正比。",
        ),
      ],
      reason: t(
        `$x_0 = \\frac{197.3}{\\sqrt{${sh(m[2] * U_EV)} \\times ${m[3]}}}\\ \\mathrm{nm} \\approx ${qv(x0, "pm")}$, so $\\frac{b}{x_0} \\approx ${sh(b / x0)}$.

$$P = \\operatorname{erf}(${sh(b / x0)}) \\approx ${sh(P)}.$$`,
        `$x_0 = \\frac{197.3}{\\sqrt{${sh(m[2] * U_EV)} \\times ${m[3]}}}\\ \\mathrm{nm} \\approx ${qv(x0, "pm")}$，所以 $\\frac{b}{x_0} \\approx ${sh(b / x0)}$。

$$P = \\operatorname{erf}(${sh(b / x0)}) \\approx ${sh(P)}.$$`,
      ),
      check: t(
        b < x0 ? `$b$ is inside the turning point $x_0$, so $P < 0.843$. ✓` : `$b$ is beyond the turning point $x_0$, so $P > 0.843$. ✓`,
        b < x0 ? `$b$ 在转折点 $x_0$ 以内，所以 $P < 0.843$。✓` : `$b$ 在转折点 $x_0$ 以外，所以 $P > 0.843$。✓`,
      ),
    };
  },
);

const ordinal = (k: number): Text =>
  t(["lowest", "second", "third", "fourth"][k - 1] ?? `${k}th`, ["最低", "第二", "第三", "第四"][k - 1] ?? `第 ${k}`);

/** halfCases are ħω in meV and which level of the half-oscillator, counting the lowest as 1. */
const halfCases: readonly (readonly [number, number])[] = [
  [100, 1],
  [100, 2],
  [50, 3],
  [20, 1],
  [36, 2],
  [250, 4],
  [10, 3],
  [80, 1],
  [15, 2],
  [120, 3],
  [5, 4],
  [60, 2],
];

const halfKP = quantityKP(
  "levels-of-a-half-oscillator",
  t("The levels of a half-oscillator", "半谐振子的能级"),
  both(
    oscIntro,
    `Put an impenetrable wall at $x = 0$ and keep the spring for $x > 0$. The wave function must vanish at the wall. The full oscillator's odd states, $n = 1, 3, 5, \\ldots$, already do, and on $x > 0$ they solve the same equation; the even ones do not. So the half-oscillator has

$$E = \\left(n + \\tfrac{1}{2}\\right)\\hbar\\omega,\\quad n = 1, 3, 5, \\ldots\\quad = \\tfrac{3}{2}\\hbar\\omega,\\ \\tfrac{7}{2}\\hbar\\omega,\\ \\tfrac{11}{2}\\hbar\\omega, \\ldots$$

spaced by $2\\hbar\\omega$.

> **Watch out.** Keep the **odd** states, which vanish at the wall; the lowest level is $\\frac{3}{2}\\hbar\\omega$, not $\\frac{1}{2}\\hbar\\omega$.`,
    `在 $x = 0$ 处放一道不可穿透的墙，$x > 0$ 处保留弹簧势。波函数必须在墙处为零。完整谐振子的奇态 $n = 1, 3, 5, \\ldots$ 本来就满足，而且在 $x > 0$ 上满足同一方程；偶态则不满足。所以半谐振子的能级为

$$E = \\left(n + \\tfrac{1}{2}\\right)\\hbar\\omega,\\quad n = 1, 3, 5, \\ldots\\quad = \\tfrac{3}{2}\\hbar\\omega,\\ \\tfrac{7}{2}\\hbar\\omega,\\ \\tfrac{11}{2}\\hbar\\omega, \\ldots$$

间隔为 $2\\hbar\\omega$。

> **注意。** 保留在墙处为零的**奇**态；最低能级是 $\\frac{3}{2}\\hbar\\omega$，不是 $\\frac{1}{2}\\hbar\\omega$。`,
  ),
  halfCases,
  ([hw, k]) => {
    const n = 2 * k - 1;
    const E = (n + 0.5) * hw;
    return {
      prompt: t(
        `A particle moves in the potential $\\frac{1}{2}m\\omega^{2}x^{2}$ for $x > 0$, with an impenetrable wall at $x = 0$, and $\\hbar\\omega = ${hw}\\ \\mathrm{meV}$. What is the energy of its ${ordinal(k).en} level?`,
        `粒子在 $x > 0$ 处的势 $\\frac{1}{2}m\\omega^{2}x^{2}$ 中运动，$x = 0$ 处有一道不可穿透的墙，$\\hbar\\omega = ${hw}\\ \\mathrm{meV}$。它的${ordinal(k)["zh-CN"]}能级的能量是多少？`,
      ),
      answer: E,
      unit: "meV",
      mistakes: [
        miss(
          (k - 0.5) * hw,
          "Those are the full oscillator's levels; the wall keeps only the odd ones.",
          "那是完整谐振子的能级；墙只保留奇态。",
        ),
        miss((2 * (k - 1) + 0.5) * hw, "The even states do not vanish at the wall; keep the odd ones.", "偶态在墙处不为零；要保留奇态。"),
        miss(n * hw, "Include the ½ħω: E = (n + ½)ħω with n odd.", "要包括 ½ħω：E = (n + ½)ħω，n 为奇数。"),
      ],
      reason: t(
        `The allowed states are the odd ones, $n = 1, 3, 5, \\ldots$; the ${ordinal(k).en} is $n = ${n}$.

$$E = \\left(${n} + \\tfrac{1}{2}\\right) \\times ${hw}\\ \\mathrm{meV} = ${qv(E, "meV")}.$$`,
        `允许的态是奇态 $n = 1, 3, 5, \\ldots$；${ordinal(k)["zh-CN"]}的是 $n = ${n}$。

$$E = \\left(${n} + \\tfrac{1}{2}\\right) \\times ${hw}\\ \\mathrm{meV} = ${qv(E, "meV")}.$$`,
      ),
      check: t(
        `The wall can only push energies up: the lowest level, $\\frac{3}{2}\\hbar\\omega$, lies above the full oscillator's $\\frac{1}{2}\\hbar\\omega$. ✓`,
        `墙只能使能量升高：最低能级 $\\frac{3}{2}\\hbar\\omega$ 高于完整谐振子的 $\\frac{1}{2}\\hbar\\omega$。✓`,
      ),
    };
  },
);

/** oscillatorWaveFunctions teaches the turning points of the oscillator's levels, the spread of its ground state and the half-oscillator. */
export const oscillatorWaveFunctions: TopicDef = {
  id: "oscillator-wave-functions",
  title: t("Wave Functions of the Oscillator", "谐振子的波函数"),
  summary: t(
    "Find the turning points √(2n + 1)·x₀ of an oscillator's levels, the probability erf(b/x₀) near the centre of its ground state, and the levels of a half-oscillator.",
    "求谐振子能级的转折点 √(2n + 1)·x₀、基态中心附近的概率 erf(b/x₀)，以及半谐振子的能级。",
  ),
  strand: "modern",
  prerequisites: ["ladder-operators"],
  encompasses: [],
  intro: t(
    `The ladder operators give the oscillator's energies without solving a differential equation. The wave functions they build are just as useful: they show where the particle is.

They spread over a length $x_0 = \\sqrt{\\hbar/m\\omega}$, reach a little past the classical turning points, and alternate between even and odd.

In this lesson you find the turning points of a vibrating molecule, the chance of finding its bond near equilibrium, and what a wall does to the levels.`,
    `梯算符不解微分方程就给出谐振子的能量。由它们构造的波函数同样有用：它们表明粒子在哪里。

波函数铺展在长度 $x_0 = \\sqrt{\\hbar/m\\omega}$ 上，略微越过经典转折点，并在偶函数和奇函数之间交替。

这节课求振动分子的转折点、键长接近平衡值的概率，以及一道墙对能级的影响。`,
  ),
  knowledgePoints: [turnKP, centreKP, halfKP],
};

// Probability current

const currentIntro = t(
  `Probability can move but never vanish. The Schrödinger equation gives a **continuity equation**

$$\\frac{\\partial |\\psi|^{2}}{\\partial t} + \\frac{\\partial j}{\\partial x} = 0, \\qquad j = \\frac{\\hbar}{m}\\operatorname{Im}\\!\\left(\\psi^{*}\\frac{\\partial \\psi}{\\partial x}\\right),$$

so the probability in a region changes only by the **probability current** $j$ flowing across its ends. For a plane wave $\\psi = Ae^{ikx}$, $j = \\frac{\\hbar k}{m}|A|^{2} = v|A|^{2}$: density times speed, as for any flow. For a beam, $|A|^{2}$ is the number of particles per unit length, $j$ the number passing per second, and the electric current $I = qj$.`,
  `概率可以移动，却不会凭空消失。由薛定谔方程得到**连续性方程**

$$\\frac{\\partial |\\psi|^{2}}{\\partial t} + \\frac{\\partial j}{\\partial x} = 0, \\qquad j = \\frac{\\hbar}{m}\\operatorname{Im}\\!\\left(\\psi^{*}\\frac{\\partial \\psi}{\\partial x}\\right),$$

所以一个区域里的概率只会因**概率流** $j$ 流过其两端而改变。对平面波 $\\psi = Ae^{ikx}$，$j = \\frac{\\hbar k}{m}|A|^{2} = v|A|^{2}$：密度乘速度，和任何流动一样。对一束粒子，$|A|^{2}$ 是单位长度上的粒子数，$j$ 是每秒通过的粒子数，电流 $I = qj$。`,
);

/** beamCases are the electrons' kinetic energy in eV and their number per millimetre of beam. */
const beamCases: readonly (readonly [number, number])[] = [
  [100, 10],
  [10, 50],
  [1000, 2],
  [50, 20],
  [5, 100],
  [200, 5],
  [1, 400],
  [500, 8],
  [20, 30],
  [2000, 1],
  [150, 12],
  [30, 60],
];

/** speedOf is the speed in m/s of an electron of kinetic energy E eV. */
const speedOf = (E: number): number => Math.sqrt((2 * E * E_CH) / ME);

const beamKP = quantityKP(
  "current-of-a-plane-wave",
  t("The current of a plane wave", "平面波的流"),
  both(
    currentIntro,
    `A steady beam of electrons of kinetic energy $E$ is a plane wave with $v = \\sqrt{2E/m_e}$. With $n$ electrons per unit length, $j = nv$ electrons pass each second, carrying

$$I = e\\,n\\,v.$$

> **Watch out.** Convert the density to electrons per metre and the energy to joules before multiplying: $n$ per millimetre is $1000n$ per metre.`,
    `动能为 $E$ 的稳定电子束是一列平面波，$v = \\sqrt{2E/m_e}$。单位长度上有 $n$ 个电子时，每秒通过 $j = nv$ 个电子，电流为

$$I = e\\,n\\,v.$$

> **注意。** 相乘之前把密度化成每米的电子数，把能量化成焦耳：每毫米 $n$ 个就是每米 $1000n$ 个。`,
  ),
  beamCases,
  ([E, n]) => {
    const v = speedOf(E);
    const I = E_CH * n * 1000 * v * 1e9;
    return {
      prompt: t(
        `A beam of electrons of kinetic energy $${E}\\ \\mathrm{eV}$ holds on average $${n}$ electrons per millimetre of its length. What current does it carry? ($m_e = 9.11\\times10^{-31}\\ \\mathrm{kg}$, $e = 1.6\\times10^{-19}\\ \\mathrm{C}$)`,
        `动能为 $${E}\\ \\mathrm{eV}$ 的电子束，沿长度平均每毫米有 $${n}$ 个电子。它的电流是多少？（$m_e = 9.11\\times10^{-31}\\ \\mathrm{kg}$，$e = 1.6\\times10^{-19}\\ \\mathrm{C}$）`,
      ),
      answer: I,
      unit: "nA",
      mistakes: [
        miss(I / 1000, "n per millimetre is 1000n per metre.", "每毫米 n 个就是每米 1000n 个。"),
        miss(I / Math.SQRT2, "v = √(2E/m), with the 2.", "v = √(2E/m)，要有因子 2。"),
        miss(
          I * 1000,
          "1 mm is 10⁻³ m, so n per mm is 1000n per m, not n/1000.",
          "1 mm 是 10⁻³ m，每毫米 n 个是每米 1000n 个，不是 n/1000。",
        ),
      ],
      reason: t(
        `$v = \\sqrt{\\frac{2 \\times ${E} \\times 1.6\\times10^{-19}}{9.11\\times10^{-31}}} \\approx ${qv(v, "m/s")}$, and $n = ${sh(n * 1000)}\\ \\mathrm{m^{-1}}$.

$$I = e\\,n\\,v = 1.6\\times10^{-19} \\times ${sh(n * 1000)} \\times ${sh(v)} \\approx ${qv(I, "nA")}.$$`,
        `$v = \\sqrt{\\frac{2 \\times ${E} \\times 1.6\\times10^{-19}}{9.11\\times10^{-31}}} \\approx ${qv(v, "m/s")}$，$n = ${sh(n * 1000)}\\ \\mathrm{m^{-1}}$。

$$I = e\\,n\\,v = 1.6\\times10^{-19} \\times ${sh(n * 1000)} \\times ${sh(v)} \\approx ${qv(I, "nA")}.$$`,
      ),
      check: t(
        `$j = nv \\approx ${sh(n * 1000 * v)}$ electrons a second; times $e$ gives the same current. ✓`,
        `$j = nv \\approx ${sh(n * 1000 * v)}$ 个电子每秒；乘以 $e$ 得到同样的电流。✓`,
      ),
    };
  },
);

/** reflectCases are the energy in eV, the incident density per mm and the reflected fraction of the amplitude |B/A|. */
const reflectCases: readonly (readonly [number, number, number])[] = [
  [100, 10, 0.5],
  [10, 50, 0.3],
  [50, 20, 0.6],
  [5, 100, 0.2],
  [200, 5, 0.4],
  [1, 400, 0.7],
  [20, 30, 0.25],
  [500, 8, 0.1],
  [150, 12, 0.8],
  [30, 60, 0.45],
  [2, 200, 0.35],
  [1000, 2, 0.55],
];

const reflectKP = quantityKP(
  "net-current-with-a-reflected-wave",
  t("The net current with a reflected wave", "有反射波时的净流"),
  both(
    currentIntro,
    `In front of a step or barrier $\\psi = Ae^{ikx} + Be^{-ikx}$. The cross terms carry no current, so

$$j = \\frac{\\hbar k}{m}\\left(|A|^{2} - |B|^{2}\\right):$$

the incident flow minus the reflected one. The net current is what crosses into the step, so it equals the transmitted current.

> **Watch out.** The amplitudes give densities through their **squares**: a reflected amplitude half the incident one carries a quarter of its current.`,
    `在台阶或势垒前 $\\psi = Ae^{ikx} + Be^{-ikx}$。交叉项不带流，所以

$$j = \\frac{\\hbar k}{m}\\left(|A|^{2} - |B|^{2}\\right):$$

入射流减反射流。净流就是越过台阶的流，所以等于透射流。

> **注意。** 振幅要**平方**才得到密度：反射振幅是入射的一半，带的流只有入射的四分之一。`,
  ),
  reflectCases,
  ([E, n, r]) => {
    const v = speedOf(E);
    const I0 = E_CH * n * 1000 * v * 1e9;
    const I = I0 * (1 - r * r);
    return {
      prompt: t(
        `An incident beam of electrons of kinetic energy $${E}\\ \\mathrm{eV}$ with $${n}$ electrons per millimetre meets a step; the reflected wave has $|B/A| = ${r}$. What net current flows toward the step? ($m_e = 9.11\\times10^{-31}\\ \\mathrm{kg}$, $e = 1.6\\times10^{-19}\\ \\mathrm{C}$)`,
        `动能为 $${E}\\ \\mathrm{eV}$、每毫米有 $${n}$ 个电子的入射电子束遇到一个台阶；反射波 $|B/A| = ${r}$。朝台阶流去的净电流是多少？（$m_e = 9.11\\times10^{-31}\\ \\mathrm{kg}$，$e = 1.6\\times10^{-19}\\ \\mathrm{C}$）`,
      ),
      answer: I,
      unit: "nA",
      mistakes: [
        miss(
          I0 * (1 - r),
          "Square the amplitude ratio: the reflected current is |B/A|² of the incident.",
          "振幅比要平方：反射流是入射流的 |B/A|²。",
        ),
        miss(I0 * (1 + r * r), "The reflected wave flows back: subtract its current.", "反射波往回流：要减去它的流。"),
        miss(I0, "Part of the beam comes back; subtract the reflected current.", "一部分电子束返回；要减去反射流。"),
      ],
      reason: t(
        `The incident current is $I_A = env \\approx ${qv(I0, "nA")}$ with $v \\approx ${qv(v, "m/s")}$. The reflected one is $|B/A|^{2} = ${sh(r * r)}$ of it.

$$I = I_A\\left(1 - |B/A|^{2}\\right) = ${sh(I0)} \\times ${sh(1 - r * r)} \\approx ${qv(I, "nA")}.$$`,
        `入射电流 $I_A = env \\approx ${qv(I0, "nA")}$，$v \\approx ${qv(v, "m/s")}$。反射电流是它的 $|B/A|^{2} = ${sh(r * r)}$。

$$I = I_A\\left(1 - |B/A|^{2}\\right) = ${sh(I0)} \\times ${sh(1 - r * r)} \\approx ${qv(I, "nA")}.$$`,
      ),
      check: t(
        `The net current lies between $0$ and the incident $${sh(I0)}\\ \\mathrm{nA}$, and equals what is transmitted. ✓`,
        `净电流在 $0$ 与入射的 $${sh(I0)}\\ \\mathrm{nA}$ 之间，等于透射的电流。✓`,
      ),
    };
  },
);

/** flowCases are the current in nA and the electrons per millimetre. */
const flowCases: readonly (readonly [number, number])[] = [
  [10, 10],
  [5, 50],
  [1, 20],
  [20, 5],
  [2, 100],
  [50, 30],
  [0.5, 10],
  [100, 40],
  [8, 25],
  [3, 60],
  [15, 15],
  [0.2, 4],
];

const flowKP = quantityKP(
  "energy-from-the-speed-of-probability-flow",
  t("The energy from the speed of probability flow", "由概率流动的速度求能量"),
  both(
    currentIntro,
    `The current divided by the density is the speed at which probability flows, $\\frac{j}{|\\psi|^{2}} = \\frac{\\hbar k}{m} = v$, the classical speed of the particle. So a measured current and density give the particles' speed, and so their energy:

$$v = \\frac{I}{e\\,n}, \\qquad E = \\tfrac{1}{2}m v^{2}.$$

> **Watch out.** $\\frac{\\hbar k}{m}$ is the particle's speed $\\frac{p}{m}$, not the phase speed $\\frac{\\omega}{k} = \\frac{\\hbar k}{2m}$ of the wave.`,
    `流除以密度就是概率流动的速度，$\\frac{j}{|\\psi|^{2}} = \\frac{\\hbar k}{m} = v$，即粒子的经典速度。所以测得的电流和密度给出粒子的速度，进而给出能量：

$$v = \\frac{I}{e\\,n}, \\qquad E = \\tfrac{1}{2}m v^{2}.$$

> **注意。** $\\frac{\\hbar k}{m}$ 是粒子的速度 $\\frac{p}{m}$，不是波的相速度 $\\frac{\\omega}{k} = \\frac{\\hbar k}{2m}$。`,
  ),
  flowCases,
  ([I, n]) => {
    const v = (I * 1e-9) / (E_CH * n * 1000);
    const E = (0.5 * ME * v * v) / E_CH;
    return {
      prompt: t(
        `A steady electron beam carries $${I}\\ \\mathrm{nA}$ and holds $${n}$ electrons per millimetre of its length. What is the electrons' kinetic energy? ($m_e = 9.11\\times10^{-31}\\ \\mathrm{kg}$, $e = 1.6\\times10^{-19}\\ \\mathrm{C}$)`,
        `稳定的电子束电流为 $${I}\\ \\mathrm{nA}$，沿长度每毫米有 $${n}$ 个电子。电子的动能是多少？（$m_e = 9.11\\times10^{-31}\\ \\mathrm{kg}$，$e = 1.6\\times10^{-19}\\ \\mathrm{C}$）`,
      ),
      answer: E,
      unit: "eV",
      mistakes: [
        miss(2 * E, "E = ½mv², with the ½.", "E = ½mv²，要有 ½。"),
        miss(E / 4, "The flow speed is the particle's speed ħk/m, not the phase speed ħk/2m.", "流速是粒子速度 ħk/m，不是相速度 ħk/2m。"),
        miss(E * 1e6, "n per millimetre is 1000n per metre.", "每毫米 n 个就是每米 1000n 个。"),
      ],
      reason: t(
        `$v = \\frac{I}{en} = \\frac{${I}\\times10^{-9}}{1.6\\times10^{-19} \\times ${sh(n * 1000)}} \\approx ${qv(v, "m/s")}$.

$$E = \\tfrac{1}{2} \\times 9.11\\times10^{-31} \\times (${sh(v)})^{2} \\approx ${qv(E, "eV")}.$$`,
        `$v = \\frac{I}{en} = \\frac{${I}\\times10^{-9}}{1.6\\times10^{-19} \\times ${sh(n * 1000)}} \\approx ${qv(v, "m/s")}$。

$$E = \\tfrac{1}{2} \\times 9.11\\times10^{-31} \\times (${sh(v)})^{2} \\approx ${qv(E, "eV")}.$$`,
      ),
      check: t(
        `Back: $e\\,n\\sqrt{2E/m} = ${sh(E_CH * n * 1000 * speedOf(E) * 1e9)}\\ \\mathrm{nA}$. ✓`,
        `回代：$e\\,n\\sqrt{2E/m} = ${sh(E_CH * n * 1000 * speedOf(E) * 1e9)}\\ \\mathrm{nA}$。✓`,
      ),
    };
  },
);

/** probabilityCurrentAndContinuity teaches the continuity equation, the current of plane waves and the speed of probability flow. */
export const probabilityCurrentAndContinuity: TopicDef = {
  id: "probability-current-and-continuity",
  title: t("Probability Current and Continuity", "概率流与连续性方程"),
  summary: t(
    "Use the probability current j = (ħ/m)Im(ψ*ψ′) to find the current of a beam, the net flow with a reflected wave, and the particles' speed from current and density.",
    "用概率流 j = (ħ/m)Im(ψ*ψ′) 求电子束的电流、有反射波时的净流，以及由电流和密度求粒子的速度。",
  ),
  strand: "modern",
  prerequisites: ["free-particle-and-wave-packets"],
  encompasses: [],
  intro: t(
    `Normalization says the total probability is one. It stays one as time passes, and the reason is local: probability flows from place to place like a fluid.

The flow is the probability current. Reflection and transmission coefficients are ratios of currents, and for a beam the current is simply how many particles go by each second.

In this lesson you compute the current of an electron beam, the net flow in front of a step, and the particles' energy from a measured current.`,
    `归一化说总概率为一。随着时间推移它始终为一，原因是局部的：概率像流体一样从一处流到另一处。

这种流动就是概率流。反射系数和透射系数都是流之比；对一束粒子，流就是每秒经过的粒子数。

这节课计算电子束的流、台阶前的净流，以及由测得的电流求粒子的能量。`,
  ),
  knowledgePoints: [beamKP, reflectKP, flowKP],
};

// Operators as matrices

const matrixIntro = t(
  `In a basis $|1\\rangle, |2\\rangle$ an operator becomes a matrix of numbers $A_{ij} = \\langle i|\\hat A|j\\rangle$ and a state a column of amplitudes. An observable is **Hermitian**, $A_{ji} = A_{ij}^{*}$, so a two-state observable is

$$A = \\begin{pmatrix} a & b \\\\ b^{*} & d \\end{pmatrix}, \\qquad \\lambda_{\\pm} = \\frac{a + d}{2} \\pm \\sqrt{\\left(\\frac{a - d}{2}\\right)^{2} + |b|^{2}}.$$

The eigenvalues are the only results a measurement can give; the eigenvectors are the states that give them for certain. Every question about measurement becomes arithmetic with this matrix.`,
  `在基 $|1\\rangle, |2\\rangle$ 中，算符变成数字矩阵 $A_{ij} = \\langle i|\\hat A|j\\rangle$，态变成一列振幅。可观测量是**厄米**的，$A_{ji} = A_{ij}^{*}$，所以二态可观测量为

$$A = \\begin{pmatrix} a & b \\\\ b^{*} & d \\end{pmatrix}, \\qquad \\lambda_{\\pm} = \\frac{a + d}{2} \\pm \\sqrt{\\left(\\frac{a - d}{2}\\right)^{2} + |b|^{2}}.$$

本征值是测量唯一可能得到的结果；本征矢是确定给出这些结果的态。关于测量的每个问题都化为这个矩阵的算术。`,
);

/** matrixCases are the entries a, b, d of a real symmetric two-state Hamiltonian in meV. */
const matrixCases: readonly (readonly [number, number, number])[] = [
  [10, 4, 4],
  [0, 3, 8],
  [5, 2, -1],
  [20, 6, 12],
  [-4, 5, 2],
  [12, 1, 9],
  [0, 10, 0],
  [7, 3, 15],
  [30, 8, 18],
  [-10, 6, -2],
  [3, 4, 9],
  [16, 12, 0],
];

const matTex = (a: number, b: number, d: number): string => `\\begin{pmatrix} ${a} & ${b} \\\\ ${b} & ${d} \\end{pmatrix}`;
const lamPlus = (a: number, b: number, d: number): number => (a + d) / 2 + Math.sqrt(((a - d) / 2) ** 2 + b * b);
const lamMinus = (a: number, b: number, d: number): number => (a + d) / 2 - Math.sqrt(((a - d) / 2) ** 2 + b * b);

const eigenKP = quantityKP(
  "eigenvalues-of-a-hermitian-matrix",
  t("The eigenvalues of a Hermitian matrix", "厄米矩阵的本征值"),
  both(
    matrixIntro,
    `For a Hamiltonian the eigenvalues are the energy levels. When $b = 0$ they are just $a$ and $d$; the coupling $b$ pushes them apart, so the gap $\\sqrt{(a - d)^{2} + 4|b|^{2}}$ is never smaller than $|a - d|$ — the levels **repel**.

> **Watch out.** The square root holds **half** the difference of the diagonal entries, squared, plus $|b|^{2}$.`,
    `对哈密顿量，本征值就是能级。$b = 0$ 时它们就是 $a$ 和 $d$；耦合 $b$ 把它们推开，所以间隔 $\\sqrt{(a - d)^{2} + 4|b|^{2}}$ 不会小于 $|a - d|$——能级相互**排斥**。

> **注意。** 根号里是对角元之差的**一半**的平方，再加 $|b|^{2}$。`,
  ),
  matrixCases.flatMap(([a, b, d], i) => [[a, b, d, i % 2 === 0] as const]),
  ([a, b, d, upper]) => {
    const lp = lamPlus(a, b, d);
    const lm = lamMinus(a, b, d);
    const x = upper ? lp : lm;
    const wrongHalf = (a + d) / 2 + (upper ? 1 : -1) * Math.sqrt((a - d) ** 2 + b * b);
    return {
      prompt: t(
        `In the basis $|1\\rangle, |2\\rangle$ a two-state system has the Hamiltonian $H = ${matTex(a, b, d)}\\ \\mathrm{meV}$. What is its ${upper ? "higher" : "lower"} energy level?`,
        `在基 $|1\\rangle, |2\\rangle$ 中，一个二态系统的哈密顿量为 $H = ${matTex(a, b, d)}\\ \\mathrm{meV}$。它较${upper ? "高" : "低"}的能级是多少？`,
      ),
      answer: x,
      unit: "meV",
      mistakes: [
        miss(
          upper ? Math.max(a, d) : Math.min(a, d),
          "The coupling b pushes the levels apart; diagonalize.",
          "耦合 b 把能级推开；要对角化。",
        ),
        miss(wrongHalf, "Inside the root use half the difference, ((a − d)/2)².", "根号里用差的一半，((a − d)/2)²。"),
        miss(upper ? lm : lp, `That is the ${upper ? "lower" : "higher"} level.`, `那是较${upper ? "低" : "高"}的能级。`),
      ],
      reason: t(
        `$\\frac{a + d}{2} = ${sh((a + d) / 2)}$ and $\\sqrt{\\left(\\frac{${a} - (${d})}{2}\\right)^{2} + ${b}^{2}} = ${sh(Math.sqrt(((a - d) / 2) ** 2 + b * b))}$, so

$$E_{\\pm} = ${sh((a + d) / 2)} \\pm ${sh(Math.sqrt(((a - d) / 2) ** 2 + b * b))}: \\quad E_{${upper ? "+" : "-"}} \\approx ${qv(x, "meV")}.$$`,
        `$\\frac{a + d}{2} = ${sh((a + d) / 2)}$，$\\sqrt{\\left(\\frac{${a} - (${d})}{2}\\right)^{2} + ${b}^{2}} = ${sh(Math.sqrt(((a - d) / 2) ** 2 + b * b))}$，所以

$$E_{\\pm} = ${sh((a + d) / 2)} \\pm ${sh(Math.sqrt(((a - d) / 2) ** 2 + b * b))}: \\quad E_{${upper ? "+" : "-"}} \\approx ${qv(x, "meV")}.$$`,
      ),
      check: t(
        `The two levels add to the trace, $${sh(lp)} + (${sh(lm)}) = ${a + d}$, and multiply to the determinant, $${sh(lp * lm)} = ${a * d - b * b}$. ✓`,
        `两能级之和等于迹，$${sh(lp)} + (${sh(lm)}) = ${a + d}$；之积等于行列式，$${sh(lp * lm)} = ${a * d - b * b}$。✓`,
      ),
    };
  },
);

const probMatKP = quantityKP(
  "probability-of-a-matrix-eigenvalue",
  t("The probability of an eigenvalue", "得到某个本征值的概率"),
  both(
    matrixIntro,
    `The eigenvector of $\\lambda$ solves $(a - \\lambda)x + by = 0$, so it is proportional to $\\begin{pmatrix} b \\\\ \\lambda - a \\end{pmatrix}$. If the system is in $|1\\rangle$, the probability of measuring $\\lambda$ is the squared overlap of $|1\\rangle$ with the normalized eigenvector:

$$P(\\lambda) = \\frac{|b|^{2}}{|b|^{2} + (\\lambda - a)^{2}}.$$

The probabilities of the two eigenvalues add to one.

> **Watch out.** Normalize the eigenvector before squaring its first component.`,
    `$\\lambda$ 的本征矢满足 $(a - \\lambda)x + by = 0$，所以正比于 $\\begin{pmatrix} b \\\\ \\lambda - a \\end{pmatrix}$。系统处于 $|1\\rangle$ 时，测得 $\\lambda$ 的概率是 $|1\\rangle$ 与归一化本征矢交叠的平方：

$$P(\\lambda) = \\frac{|b|^{2}}{|b|^{2} + (\\lambda - a)^{2}}.$$

两个本征值的概率之和为一。

> **注意。** 先把本征矢归一化，再把它的第一个分量平方。`,
  ),
  matrixCases.filter(([, b]) => b !== 0),
  ([a, b, d]) => {
    const lp = lamPlus(a, b, d);
    const P = (b * b) / (b * b + (lp - a) ** 2);
    return {
      prompt: t(
        `A two-state system with Hamiltonian $H = ${matTex(a, b, d)}\\ \\mathrm{meV}$ is prepared in $|1\\rangle$. What is the probability that a measurement of its energy gives the higher level?`,
        `哈密顿量为 $H = ${matTex(a, b, d)}\\ \\mathrm{meV}$ 的二态系统被制备在 $|1\\rangle$。测量其能量得到较高能级的概率是多少？`,
      ),
      answer: P,
      unit: "",
      mistakes: [
        miss(1 - P, "That is the probability of the lower level.", "那是较低能级的概率。"),
        miss(Math.abs(b) / Math.sqrt(b * b + (lp - a) ** 2), "Square the amplitude to get the probability.", "振幅要平方才得到概率。"),
        miss(
          Math.abs(b) / (Math.abs(b) + Math.abs(lp - a)),
          "Normalize: divide by √(b² + (λ − a)²) and square.",
          "要归一化：除以 √(b² + (λ − a)²) 再平方。",
        ),
      ],
      reason: t(
        `The higher level is $\\lambda_{+} \\approx ${qv(lp, "meV")}$, with eigenvector $\\propto \\begin{pmatrix} ${b} \\\\ ${sh(lp - a)} \\end{pmatrix}$.

$$P = \\frac{${b}^{2}}{${b}^{2} + ${sh(lp - a)}^{2}} \\approx ${sh(P)}.$$`,
        `较高能级 $\\lambda_{+} \\approx ${qv(lp, "meV")}$，本征矢 $\\propto \\begin{pmatrix} ${b} \\\\ ${sh(lp - a)} \\end{pmatrix}$。

$$P = \\frac{${b}^{2}}{${b}^{2} + ${sh(lp - a)}^{2}} \\approx ${sh(P)}.$$`,
      ),
      check: t(
        `The mean energy must equal $\\langle 1|H|1\\rangle = a$: $${sh(P)} \\times ${sh(lp)} + ${sh(1 - P)} \\times (${sh(lamMinus(a, b, d))}) \\approx ${sh(P * lp + (1 - P) * lamMinus(a, b, d))} = ${a}$. ✓`,
        `平均能量必须等于 $\\langle 1|H|1\\rangle = a$：$${sh(P)} \\times ${sh(lp)} + ${sh(1 - P)} \\times (${sh(lamMinus(a, b, d))}) \\approx ${sh(P * lp + (1 - P) * lamMinus(a, b, d))} = ${a}$。✓`,
      ),
    };
  },
);

/** stateCases are the two real amplitudes of a state, as numerators over a common denominator. */
const stateCases: readonly (readonly [number, number, number])[] = [
  [3, 4, 5],
  [4, -3, 5],
  [5, 12, 13],
  [12, -5, 13],
  [8, 15, 17],
  [-3, 4, 5],
  [15, 8, 17],
  [7, 24, 25],
  [24, 7, 25],
  [-5, 12, 13],
  [20, 21, 29],
  [21, -20, 29],
];

const expectMatKP = quantityKP(
  "expectation-value-from-a-matrix",
  t("The expectation value from a matrix", "由矩阵求期望值"),
  both(
    matrixIntro,
    `In the state $|\\psi\\rangle = c_1|1\\rangle + c_2|2\\rangle$ the mean of many measurements is $\\langle\\psi|A|\\psi\\rangle$, a row times the matrix times a column. With real amplitudes and real $b$,

$$\\langle A\\rangle = a c_1^{2} + 2b\\,c_1c_2 + d c_2^{2}.$$

> **Watch out.** The off-diagonal entry appears twice, once as $b$ and once as $b^{*}$, and it carries the **sign** of $c_1c_2$.`,
    `在态 $|\\psi\\rangle = c_1|1\\rangle + c_2|2\\rangle$ 中，多次测量的平均值为 $\\langle\\psi|A|\\psi\\rangle$，即行矢量乘矩阵再乘列矢量。振幅和 $b$ 都为实数时，

$$\\langle A\\rangle = a c_1^{2} + 2b\\,c_1c_2 + d c_2^{2}.$$

> **注意。** 非对角元出现两次，一次是 $b$，一次是 $b^{*}$，并带着 $c_1c_2$ 的**符号**。`,
  ),
  stateCases.map((s, i) => [s, matrixCases[(i + 4) % matrixCases.length] ?? [0, 1, 0]] as const),
  ([[p, q, r], [a, b, d]]) => {
    const c1 = p / r;
    const c2 = q / r;
    const A = a * c1 * c1 + 2 * b * c1 * c2 + d * c2 * c2;
    const st = `\\tfrac{${Math.abs(p)}}{${r}}`;
    const st2 = `\\tfrac{${Math.abs(q)}}{${r}}`;
    const ket = `${p < 0 ? "-" : ""}${st}|1\\rangle ${q < 0 ? "-" : "+"} ${st2}|2\\rangle`;
    return {
      prompt: t(
        `A two-state system has Hamiltonian $H = ${matTex(a, b, d)}\\ \\mathrm{meV}$ and is in the state $|\\psi\\rangle = ${ket}$. What is the expectation value of its energy?`,
        `二态系统的哈密顿量为 $H = ${matTex(a, b, d)}\\ \\mathrm{meV}$，处于态 $|\\psi\\rangle = ${ket}$。它能量的期望值是多少？`,
      ),
      answer: A,
      unit: "meV",
      mistakes: [
        miss(a * c1 * c1 + b * c1 * c2 + d * c2 * c2, "The off-diagonal entry appears twice: 2b·c₁c₂.", "非对角元出现两次：2b·c₁c₂。"),
        miss(a * c1 * c1 - 2 * b * c1 * c2 + d * c2 * c2, "Keep the sign of c₁c₂ in the cross term.", "交叉项要保留 c₁c₂ 的符号。"),
        miss(a * c1 * c1 + d * c2 * c2, "Include the cross term 2b·c₁c₂.", "要包括交叉项 2b·c₁c₂。"),
        miss(
          a * Math.abs(c1) + 2 * b * c1 * c2 + d * Math.abs(c2),
          "The diagonal terms carry the squares of the amplitudes.",
          "对角项乘的是振幅的平方。",
        ),
      ],
      reason: t(
        `$c_1 = ${sh(c1)}$, $c_2 = ${sh(c2)}$.

$$\\langle H\\rangle = ${a}(${sh(c1 * c1)}) + 2(${b})(${sh(c1 * c2)}) + ${d}(${sh(c2 * c2)}) \\approx ${qv(A, "meV")}.$$`,
        `$c_1 = ${sh(c1)}$，$c_2 = ${sh(c2)}$。

$$\\langle H\\rangle = ${a}(${sh(c1 * c1)}) + 2(${b})(${sh(c1 * c2)}) + ${d}(${sh(c2 * c2)}) \\approx ${qv(A, "meV")}.$$`,
      ),
      check: t(
        `It lies between the eigenvalues $${sh(lamMinus(a, b, d))}$ and $${sh(lamPlus(a, b, d))}\\ \\mathrm{meV}$, as every mean must. ✓`,
        `它在本征值 $${sh(lamMinus(a, b, d))}$ 与 $${sh(lamPlus(a, b, d))}\\ \\mathrm{meV}$ 之间，任何平均值都必须如此。✓`,
      ),
    };
  },
);

/** operatorsAsMatrices teaches two-state observables as Hermitian matrices: their eigenvalues, measurement probabilities and expectation values. */
export const operatorsAsMatrices: TopicDef = {
  id: "operators-as-matrices",
  title: t("Operators as Matrices", "算符的矩阵表示"),
  summary: t(
    "Write a two-state observable as a Hermitian matrix, find its eigenvalues, the probability of each result, and its expectation value in a given state.",
    "把二态可观测量写成厄米矩阵，求它的本征值、每个结果的概率，以及在给定态中的期望值。",
  ),
  strand: "modern",
  prerequisites: ["quantum-measurement-and-generalized-uncertainty"],
  encompasses: [],
  intro: t(
    `Wave functions and differential operators are one language of quantum mechanics; columns and matrices are another. In a finite basis every operator is a square array of numbers.

For two states the arithmetic is small enough to do by hand, yet it already holds everything: levels that repel, probabilities from eigenvectors, and means that lie between the extremes.

In this lesson you diagonalize two-state Hamiltonians, find the probability of each energy, and compute expectation values.`,
    `波函数和微分算符是量子力学的一种语言；列矢量和矩阵是另一种。在有限维的基中，每个算符都是一个方阵。

两个态的算术小到可以手算，却已包含一切：相互排斥的能级、由本征矢给出的概率，以及落在极值之间的平均值。

这节课对二态哈密顿量对角化，求每个能量的概率，并计算期望值。`,
  ),
  knowledgePoints: [eigenKP, probMatKP, expectMatKP],
};

// Momentum-space wave functions

const momentumIntro = t(
  `The same state can be written as a function of momentum. The **momentum-space wave function** is the Fourier transform

$$\\phi(p) = \\frac{1}{\\sqrt{2\\pi\\hbar}}\\int \\psi(x)\\,e^{-ipx/\\hbar}\\,dx,$$

and $|\\phi(p)|^{2}\\,dp$ is the probability that a measurement of momentum gives a value in $dp$. Narrow in $x$ means broad in $p$: a Gaussian of spread $\\sigma_x$ transforms into a Gaussian of spread $\\sigma_p = \\frac{\\hbar}{2\\sigma_x}$, and a factor $e^{ik_0x}$ shifts it to centre on $p = \\hbar k_0$.`,
  `同一个态也可以写成动量的函数。**动量空间波函数**是傅里叶变换

$$\\phi(p) = \\frac{1}{\\sqrt{2\\pi\\hbar}}\\int \\psi(x)\\,e^{-ipx/\\hbar}\\,dx,$$

$|\\phi(p)|^{2}\\,dp$ 是测量动量得到 $dp$ 内的值的概率。$x$ 上窄意味着 $p$ 上宽：分布宽度为 $\\sigma_x$ 的高斯函数变换成宽度为 $\\sigma_p = \\frac{\\hbar}{2\\sigma_x}$ 的高斯函数，因子 $e^{ik_0x}$ 把它的中心移到 $p = \\hbar k_0$。`,
);

/** erfc is the complementary error function. */
const erfc = (x: number): number => 1 - erf(x);

/** negCases are the mean wave number k₀ in nm⁻¹ and the spread σₓ in nm. */
const negCases: readonly (readonly [number, number])[] = [
  [1, 0.5],
  [2, 0.2],
  [0.5, 1],
  [5, 0.1],
  [1, 0.3],
  [0.2, 2],
  [3, 0.25],
  [0.8, 0.5],
  [10, 0.05],
  [0.4, 1.5],
  [2, 0.4],
  [0.6, 0.8],
];

const negKP = quantityKP(
  "chance-of-negative-momentum",
  t("The chance of negative momentum", "动量为负的概率"),
  both(
    momentumIntro,
    `A packet $\\psi \\propto e^{ik_0x}e^{-x^{2}/4\\sigma_x^{2}}$ moves to the right on average, yet its momentum distribution, centred on $\\hbar k_0$ with spread $\\frac{\\hbar}{2\\sigma_x}$, reaches below zero. The fraction there lies $2k_0\\sigma_x$ standard deviations below the mean:

$$P(p < 0) = \\tfrac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{2}\\,k_0\\sigma_x\\right).$$

> **Watch out.** The spread in $k$ is $\\frac{1}{2\\sigma_x}$, not $\\frac{1}{\\sigma_x}$: the mean is $2k_0\\sigma_x$ spreads from zero.`,
    `波包 $\\psi \\propto e^{ik_0x}e^{-x^{2}/4\\sigma_x^{2}}$ 平均向右运动，但它的动量分布以 $\\hbar k_0$ 为中心、宽度为 $\\frac{\\hbar}{2\\sigma_x}$，会延伸到零以下。那里的份额在平均值下方 $2k_0\\sigma_x$ 个标准差处：

$$P(p < 0) = \\tfrac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{2}\\,k_0\\sigma_x\\right).$$

> **注意。** $k$ 的分布宽度是 $\\frac{1}{2\\sigma_x}$，不是 $\\frac{1}{\\sigma_x}$：平均值离零有 $2k_0\\sigma_x$ 个宽度。`,
  ),
  negCases,
  ([k0, s]) => {
    const z = k0 * s;
    const P = 0.5 * erfc(Math.SQRT2 * z);
    return {
      prompt: t(
        `A particle's wave function is $\\psi(x) \\propto e^{ik_0x}e^{-x^{2}/4\\sigma_x^{2}}$ with $k_0 = ${k0}\\ \\mathrm{nm^{-1}}$ and $\\sigma_x = ${s}\\ \\mathrm{nm}$. What is the probability that a measurement of its momentum gives a negative value?`,
        `粒子的波函数为 $\\psi(x) \\propto e^{ik_0x}e^{-x^{2}/4\\sigma_x^{2}}$，$k_0 = ${k0}\\ \\mathrm{nm^{-1}}$，$\\sigma_x = ${s}\\ \\mathrm{nm}$。测量其动量得到负值的概率是多少？`,
      ),
      answer: P,
      unit: "",
      mistakes: [
        miss(0.5 * erfc(z / Math.SQRT2), "The spread in k is 1/(2σₓ), not 1/σₓ.", "k 的分布宽度是 1/(2σₓ)，不是 1/σₓ。"),
        miss(1 - P, "That is the probability of positive momentum.", "那是动量为正的概率。"),
        miss(
          0.5 * erfc(z),
          "The mean lies 2k₀σₓ spreads from zero; erfc takes that over √2.",
          "平均值离零 2k₀σₓ 个宽度；erfc 的自变量是它除以 √2。",
        ),
      ],
      reason: t(
        `$|\\phi|^{2}$ is a Gaussian in $k$ centred on $k_0 = ${k0}\\ \\mathrm{nm^{-1}}$ with spread $\\sigma_k = \\frac{1}{2\\sigma_x} = ${sh(1 / (2 * s))}\\ \\mathrm{nm^{-1}}$, so zero lies $\\frac{k_0}{\\sigma_k} = 2k_0\\sigma_x = ${sh(2 * z)}$ spreads below the mean.

$$P = \\tfrac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{${sh(2 * z)}}{\\sqrt{2}}\\right) \\approx ${sh(P)}.$$`,
        `$|\\phi|^{2}$ 是 $k$ 的高斯函数，中心 $k_0 = ${k0}\\ \\mathrm{nm^{-1}}$，宽度 $\\sigma_k = \\frac{1}{2\\sigma_x} = ${sh(1 / (2 * s))}\\ \\mathrm{nm^{-1}}$，所以零在平均值下方 $\\frac{k_0}{\\sigma_k} = 2k_0\\sigma_x = ${sh(2 * z)}$ 个宽度处。

$$P = \\tfrac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{${sh(2 * z)}}{\\sqrt{2}}\\right) \\approx ${sh(P)}.$$`,
      ),
      check: t(
        `Less than $\\frac{1}{2}$, since the packet moves forward on average, and smaller the more spreads zero lies away. ✓`,
        `小于 $\\frac{1}{2}$，因为波包平均向前运动；零离得越多个宽度，概率越小。✓`,
      ),
    };
  },
);

/** deltaCases are the binding energy of the delta-well state and a kinetic-energy threshold, both in eV. */
const deltaCases: readonly (readonly [number, number])[] = [
  [1, 1],
  [1, 0.25],
  [2, 6],
  [0.5, 3],
  [4, 1],
  [1, 5],
  [3, 1.2],
  [0.2, 0.1],
  [5, 10],
  [2, 0.3],
  [0.1, 0.9],
  [6, 0.6],
];

const deltaKP = quantityKP(
  "momentum-of-the-delta-well-state",
  t("The momentum of the delta-well state", "δ 势阱束缚态的动量"),
  both(
    momentumIntro,
    `The bound state of a delta well, $\\psi = \\sqrt{\\kappa}\\,e^{-\\kappa|x|}$ with binding energy $E_b = \\frac{\\hbar^{2}\\kappa^{2}}{2m}$, has

$$|\\phi(p)|^{2} = \\frac{2}{\\pi\\hbar\\kappa}\\,\\frac{1}{\\left(1 + p^{2}/\\hbar^{2}\\kappa^{2}\\right)^{2}}.$$

Its cusp at $x = 0$ makes the tail in $p$ fall only as $p^{-4}$. Integrating, with $s = \\frac{p_{\\max}}{\\hbar\\kappa}$,

$$P(|p| < p_{\\max}) = \\frac{2}{\\pi}\\left(\\arctan s + \\frac{s}{1 + s^{2}}\\right).$$

If $p_{\\max}$ is given as the kinetic energy $K = \\frac{p_{\\max}^{2}}{2m}$, then $s = \\sqrt{K/E_b}$.

> **Watch out.** Count both signs of $p$: the formula already includes $-p_{\\max} < p < 0$.`,
    `δ 势阱的束缚态 $\\psi = \\sqrt{\\kappa}\\,e^{-\\kappa|x|}$，结合能 $E_b = \\frac{\\hbar^{2}\\kappa^{2}}{2m}$，有

$$|\\phi(p)|^{2} = \\frac{2}{\\pi\\hbar\\kappa}\\,\\frac{1}{\\left(1 + p^{2}/\\hbar^{2}\\kappa^{2}\\right)^{2}}.$$

它在 $x = 0$ 处的尖点使 $p$ 方向的尾巴只按 $p^{-4}$ 下降。积分得，令 $s = \\frac{p_{\\max}}{\\hbar\\kappa}$，

$$P(|p| < p_{\\max}) = \\frac{2}{\\pi}\\left(\\arctan s + \\frac{s}{1 + s^{2}}\\right).$$

若 $p_{\\max}$ 以动能 $K = \\frac{p_{\\max}^{2}}{2m}$ 给出，则 $s = \\sqrt{K/E_b}$。

> **注意。** $p$ 的两个符号都要算：公式已包括 $-p_{\\max} < p < 0$。`,
  ),
  deltaCases,
  ([Eb, K]) => {
    const s = Math.sqrt(K / Eb);
    const P = (2 / Math.PI) * (Math.atan(s) + s / (1 + s * s));
    return {
      prompt: t(
        `An electron is in the bound state of a delta-function well, with binding energy $${Eb}\\ \\mathrm{eV}$. What is the probability that a measurement of its momentum gives $\\frac{p^{2}}{2m} < ${K}\\ \\mathrm{eV}$?`,
        `电子处于 δ 函数势阱的束缚态，结合能为 $${Eb}\\ \\mathrm{eV}$。测量其动量得到 $\\frac{p^{2}}{2m} < ${K}\\ \\mathrm{eV}$ 的概率是多少？`,
      ),
      answer: P,
      unit: "",
      mistakes: [
        miss(P / 2, "Both signs of p count; the formula already includes them.", "p 的两个符号都要算；公式已经包括它们。"),
        miss(
          (2 / Math.PI) * Math.atan(s),
          "|φ|² is the square of a Lorentzian: add s/(1 + s²).",
          "|φ|² 是洛伦兹函数的平方：要加 s/(1 + s²)。",
        ),
        miss(
          (2 / Math.PI) * (Math.atan(K / Eb) + K / Eb / (1 + (K / Eb) ** 2)),
          "s = p/ħκ is the square root of K/E_b.",
          "s = p/ħκ 是 K/E_b 的平方根。",
        ),
      ],
      reason: t(
        `$s = \\sqrt{\\frac{${K}}{${Eb}}} \\approx ${sh(s)}$.

$$P = \\frac{2}{\\pi}\\left(\\arctan ${sh(s)} + \\frac{${sh(s)}}{1 + ${sh(s * s)}}\\right) \\approx ${sh(P)}.$$`,
        `$s = \\sqrt{\\frac{${K}}{${Eb}}} \\approx ${sh(s)}$。

$$P = \\frac{2}{\\pi}\\left(\\arctan ${sh(s)} + \\frac{${sh(s)}}{1 + ${sh(s * s)}}\\right) \\approx ${sh(P)}.$$`,
      ),
      check: t(
        `At $s = 1$, $K = E_b$, the formula gives $\\frac{1}{2} + \\frac{1}{\\pi} \\approx 0.818$; larger $K$ gives more, approaching $1$. ✓`,
        `$s = 1$ 即 $K = E_b$ 时，公式给出 $\\frac{1}{2} + \\frac{1}{\\pi} \\approx 0.818$；$K$ 越大概率越大，趋于 $1$。✓`,
      ),
    };
  },
);

/** pulseCases are the particle (electron or neutron) and the length of the uniform wave function in nm. */
const pulseCases: readonly (readonly [boolean, number])[] = [
  [true, 1],
  [true, 0.5],
  [false, 0.1],
  [true, 2],
  [false, 1],
  [true, 0.2],
  [false, 0.5],
  [true, 10],
  [false, 0.05],
  [true, 5],
  [false, 2],
  [true, 0.3],
];

const pulseKP = quantityKP(
  "momentum-of-a-uniform-wave-function",
  t("The momentum of a uniform wave function", "均匀波函数的动量"),
  both(
    momentumIntro,
    `A particle spread evenly over a length $L$, $\\psi = \\frac{1}{\\sqrt{L}}$ for $|x| < \\frac{L}{2}$, has

$$|\\phi(p)|^{2} = \\frac{L}{2\\pi\\hbar}\\left(\\frac{\\sin(pL/2\\hbar)}{pL/2\\hbar}\\right)^{2},$$

a central peak whose first zeros are at $p = \\pm\\frac{2\\pi\\hbar}{L} = \\pm\\frac{h}{L}$ — the same pattern as single-slit diffraction. The width of the peak in speed is set by $v = \\frac{h}{mL}$.

> **Watch out.** The zeros are at $\\frac{h}{L}$, with $h$, not $\\hbar$: $\\frac{pL}{2\\hbar} = \\pi$.`,
    `均匀分布在长度 $L$ 上的粒子，$|x| < \\frac{L}{2}$ 时 $\\psi = \\frac{1}{\\sqrt{L}}$，有

$$|\\phi(p)|^{2} = \\frac{L}{2\\pi\\hbar}\\left(\\frac{\\sin(pL/2\\hbar)}{pL/2\\hbar}\\right)^{2},$$

中央峰的第一对零点在 $p = \\pm\\frac{2\\pi\\hbar}{L} = \\pm\\frac{h}{L}$——与单缝衍射的图样相同。以速度计的峰宽由 $v = \\frac{h}{mL}$ 决定。

> **注意。** 零点在 $\\frac{h}{L}$，用 $h$ 而不是 $\\hbar$：$\\frac{pL}{2\\hbar} = \\pi$。`,
  ),
  pulseCases,
  ([electron, L]) => {
    const m = electron ? ME : 1.675e-27;
    const v = H / (m * L * 1e-9) / 1000;
    return {
      prompt: t(
        `${electron ? "An electron" : "A neutron"} has the wave function $\\psi = 1/\\sqrt{L}$ for $|x| < L/2$ and zero elsewhere, with $L = ${L}\\ \\mathrm{nm}$. At what speed is the first zero of its momentum distribution? ($h = 6.626\\times10^{-34}\\ \\mathrm{J \\cdot s}$, $m = ${electron ? "9.11\\times10^{-31}" : "1.675\\times10^{-27}"}\\ \\mathrm{kg}$)`,
        `${electron ? "电子" : "中子"}的波函数在 $|x| < L/2$ 时为 $\\psi = 1/\\sqrt{L}$，其余处为零，$L = ${L}\\ \\mathrm{nm}$。它的动量分布的第一个零点对应多大的速度？（$h = 6.626\\times10^{-34}\\ \\mathrm{J \\cdot s}$，$m = ${electron ? "9.11\\times10^{-31}" : "1.675\\times10^{-27}"}\\ \\mathrm{kg}$）`,
      ),
      answer: v,
      unit: "km/s",
      mistakes: [
        miss(v / (2 * Math.PI), "The zero is at p = h/L, with h, not ħ.", "零点在 p = h/L，用 h 而不是 ħ。"),
        miss(v / 2, "sin(pL/2ħ) first vanishes at pL/2ħ = π, so p = h/L.", "sin(pL/2ħ) 在 pL/2ħ = π 处第一次为零，所以 p = h/L。"),
        miss(v * 1000, "Convert m/s to km/s.", "要把 m/s 换成 km/s。"),
      ],
      reason: t(
        `The first zero is at $p = \\frac{h}{L}$, so

$$v = \\frac{h}{mL} = \\frac{6.626\\times10^{-34}}{${electron ? "9.11\\times10^{-31}" : "1.675\\times10^{-27}"} \\times ${L}\\times10^{-9}} \\approx ${qv(v, "km/s")}.$$`,
        `第一个零点在 $p = \\frac{h}{L}$，所以

$$v = \\frac{h}{mL} = \\frac{6.626\\times10^{-34}}{${electron ? "9.11\\times10^{-31}" : "1.675\\times10^{-27}"} \\times ${L}\\times10^{-9}} \\approx ${qv(v, "km/s")}.$$`,
      ),
      check: t(
        `At that momentum the de Broglie wavelength $\\frac{h}{p}$ equals $L$: exactly one wavelength fits the region, and the plane wave integrates to zero over it. ✓`,
        `在这个动量上，德布罗意波长 $\\frac{h}{p}$ 等于 $L$：区域内恰好容纳一个波长，平面波在其上积分为零。✓`,
      ),
    };
  },
);

/** momentumSpaceWaveFunctions teaches the momentum-space wave function: negative momenta of a moving packet, the delta-well state and a uniform wave function. */
export const momentumSpaceWaveFunctions: TopicDef = {
  id: "momentum-space-wave-functions",
  title: t("Momentum-Space Wave Functions", "动量空间波函数"),
  summary: t(
    "Use the Fourier transform φ(p) to find the chance of negative momentum in a moving packet, the momentum distribution of the delta-well state, and the zeros for a uniform wave function.",
    "用傅里叶变换 φ(p) 求运动波包动量为负的概率、δ 势阱束缚态的动量分布，以及均匀波函数的零点。",
  ),
  strand: "modern",
  prerequisites: ["quantum-measurement-and-generalized-uncertainty", "free-particle-and-wave-packets"],
  encompasses: [],
  intro: t(
    `The wave function in position tells you where a particle may be found. Its Fourier transform tells you, just as completely, what momentum it may be found with.

Many questions are easier on that side: a packet moving to the right can still be caught moving left, and a sharp corner in $\\psi(x)$ becomes a long tail in $\\phi(p)$.

In this lesson you turn three wave functions into momentum distributions and read probabilities from them.`,
    `位置表象的波函数告诉你粒子可能在哪里被找到。它的傅里叶变换同样完整地告诉你，粒子可能以什么动量被找到。

许多问题在那一边更容易：向右运动的波包仍可能被测到向左运动，$\\psi(x)$ 中的尖角在 $\\phi(p)$ 中变成长长的尾巴。

这节课把三个波函数变成动量分布，并从中读出概率。`,
  ),
  knowledgePoints: [negKP, deltaKP, pulseKP],
};

// The Heisenberg picture

const heisenbergIntro = t(
  `In the **Heisenberg picture** the state stands still and the operators move. An operator evolves as $\\hat A(t) = e^{i\\hat Ht/\\hbar}\\hat A e^{-i\\hat Ht/\\hbar}$, obeying

$$\\frac{d\\hat A}{dt} = \\frac{i}{\\hbar}\\left[\\hat H, \\hat A\\right].$$

Every expectation value comes out the same as in the Schrödinger picture, but the equations look classical: for a free particle $\\hat x(t) = \\hat x + \\frac{\\hat p\\,t}{m}$, and for an oscillator $\\hat x(t) = \\hat x\\cos\\omega t + \\frac{\\hat p}{m\\omega}\\sin\\omega t$. Spreads, correlations and commutators at different times follow by algebra.`,
  `在**海森堡绘景**中，态静止不动，算符随时间变化。算符按 $\\hat A(t) = e^{i\\hat Ht/\\hbar}\\hat A e^{-i\\hat Ht/\\hbar}$ 演化，满足

$$\\frac{d\\hat A}{dt} = \\frac{i}{\\hbar}\\left[\\hat H, \\hat A\\right].$$

每个期望值都与薛定谔绘景相同，但方程看起来像经典的：自由粒子 $\\hat x(t) = \\hat x + \\frac{\\hat p\\,t}{m}$，谐振子 $\\hat x(t) = \\hat x\\cos\\omega t + \\frac{\\hat p}{m\\omega}\\sin\\omega t$。不同时刻的分布宽度、关联和对易子都可以用代数求出。`,
);

/** squeezeCases are σₓ(0) and σₚ(0)/mω in pm and the time as a fraction of the period. */
const squeezeCases: readonly (readonly [number, number, number, number])[] = [
  [2, 8, 1, 8],
  [10, 3, 1, 4],
  [5, 5, 1, 3],
  [1, 12, 1, 6],
  [6, 2, 1, 8],
  [4, 9, 1, 12],
  [8, 4, 3, 8],
  [3, 6, 1, 5],
  [12, 1, 1, 6],
  [2, 5, 1, 2],
  [7, 3, 1, 10],
  [3, 10, 3, 4],
];

/** sampled samples a function of x from a to b at n + 1 points, for a line of a graph. */
const sampled = (f: (x: number) => number, a: number, b: number, n = 48): [number, number][] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const x = a + ((b - a) * i) / n;
    return [x, f(x)];
  });

/**
 * squeezeFigure draws the width of a squeezed oscillator over one period, σₓ(0) = 1 and σₚ(0)/(mω) = 0.5: it breathes
 * between the two twice a period, while a coherent state of the same width stays flat.
 */
const squeezeFigure: Figure = {
  svg: graph({ xMax: 1, xStep: 0.25, yMin: 0, yMax: 1.25, yStep: 0.25, xName: "t/T", yName: "σₓ" }, [
    {
      kind: "line",
      points: [
        [0, 1],
        [1, 1],
      ],
      dashed: true,
    },
    {
      kind: "line",
      points: sampled((x) => Math.sqrt(Math.cos(2 * Math.PI * x) ** 2 + 0.25 * Math.sin(2 * Math.PI * x) ** 2), 0, 1),
      accent: true,
    },
    { kind: "point", at: [0.25, 0.5], label: "σₚ(0)/mω", dir: "se", accent: true },
    { kind: "point", at: [0, 1], label: "σₓ(0)", dir: "ne" },
  ]),
  alt: t(
    "The width σₓ of a squeezed oscillator over one period T, starting at σₓ(0) = 1 with σₚ(0)/mω = 0.5. It falls to 0.5 at T/4, rises back to 1 at T/2, and does so again in the second half: it breathes twice a period. The dashed line at 1 is a coherent state of the same width, which never changes.",
    "压缩态谐振子的分布宽度 σₓ 在一个周期 T 内的变化，起始 σₓ(0) = 1，σₚ(0)/mω = 0.5。它在 T/4 时降到 0.5，T/2 时回到 1，后半个周期又重复一次：每个周期“呼吸”两次。虚线是同样宽度的相干态，宽度始终不变。",
  ),
};

/**
 * resonanceFigure draws a Breit–Wigner peak at E_R = 5 MeV with Γ = 2 MeV: the cross section falls to half the peak at
 * 4 and 6 MeV, a full width Γ apart.
 */
const resonanceFigure: Figure = {
  svg: graph({ xMax: 10, xStep: 1, yMin: 0, yMax: 1.25, yStep: 0.25, xName: "E/MeV", yName: "σ/σₚₑₐₖ", xLabelEvery: 1 }, [
    {
      kind: "line",
      points: [
        [5, 0],
        [5, 1],
      ],
      dashed: true,
    },
    { kind: "line", points: sampled((x) => 1 / ((x - 5) ** 2 + 1), 0, 10, 80), accent: true },
    {
      kind: "line",
      points: [
        [4, 0.5],
        [6, 0.5],
      ],
      tone: "action",
    },
    { kind: "label", at: [6, 0.5], text: "Γ", dir: "e" },
  ]),
  alt: t(
    "A Breit–Wigner resonance: the cross section σ, as a fraction of its peak, against the energy E in MeV. It peaks at E_R = 5 MeV, marked by a dashed line, and falls to half the peak at 4 MeV and 6 MeV; the segment between them, 2 MeV long, is the full width Γ.",
    "布雷特–维格纳共振：截面 σ 与峰值之比随能量 E（MeV）的变化。它在 E_R = 5 MeV 处达到峰值（虚线），在 4 MeV 和 6 MeV 处降到峰值的一半；两点之间长 2 MeV 的线段就是全宽 Γ。",
  ),
};

const squeezeKP: KnowledgePointDef = {
  ...quantityKP(
    "spread-of-an-oscillator-in-the-heisenberg-picture",
    t("The spread of an oscillator in the Heisenberg picture", "海森堡绘景中谐振子的分布宽度"),
    both(
      heisenbergIntro,
      `Square $\\hat x(t) - \\langle x\\rangle(t)$ and average. If at $t = 0$ position and momentum are uncorrelated, the cross term drops out:

$$\\sigma_x(t)^{2} = \\sigma_x(0)^{2}\\cos^{2}\\omega t + \\left(\\frac{\\sigma_p(0)}{m\\omega}\\right)^{2}\\sin^{2}\\omega t.$$

A squeezed state breathes: its width swings between $\\sigma_x(0)$ and $\\frac{\\sigma_p(0)}{m\\omega}$ twice per period. Only the coherent state, with the two equal, keeps its width.

{{figure 0}}

> **Watch out.** Square the cosine and sine: the spreads add as **squares**, like independent errors.`,
      `把 $\\hat x(t) - \\langle x\\rangle(t)$ 平方再求平均。若 $t = 0$ 时位置和动量不相关，交叉项消失：

$$\\sigma_x(t)^{2} = \\sigma_x(0)^{2}\\cos^{2}\\omega t + \\left(\\frac{\\sigma_p(0)}{m\\omega}\\right)^{2}\\sin^{2}\\omega t.$$

压缩态会"呼吸"：它的宽度每个周期两次在 $\\sigma_x(0)$ 与 $\\frac{\\sigma_p(0)}{m\\omega}$ 之间摆动。只有两者相等的相干态宽度不变。

{{figure 0}}

> **注意。** 余弦和正弦都要平方：分布宽度按**平方**相加，就像独立误差一样。`,
    ),
    squeezeCases,
    ([sx, b, p, q]) => {
      const ph = (2 * Math.PI * p) / q;
      const c = Math.cos(ph);
      const s = Math.sin(ph);
      const S = Math.sqrt(sx * sx * c * c + b * b * s * s);
      return {
        prompt: t(
          `An oscillator is in a squeezed state with $\\sigma_x(0) = ${sx}\\ \\mathrm{pm}$ and $\\frac{\\sigma_p(0)}{m\\omega} = ${b}\\ \\mathrm{pm}$, position and momentum uncorrelated. What is $\\sigma_x$ after $\\frac{${p}}{${q}}$ of a period?`,
          `谐振子处于压缩态，$\\sigma_x(0) = ${sx}\\ \\mathrm{pm}$，$\\frac{\\sigma_p(0)}{m\\omega} = ${b}\\ \\mathrm{pm}$，位置与动量不相关。经过 $\\frac{${p}}{${q}}$ 个周期后，$\\sigma_x$ 是多少？`,
        ),
        answer: S,
        unit: "pm",
        mistakes: [
          miss(
            Math.abs(sx * c) + Math.abs(b * s),
            "The spreads add as squares: σ² = σ₀²cos² + b²sin².",
            "分布宽度按平方相加：σ² = σ₀²cos² + b²sin²。",
          ),
          miss(
            Math.sqrt(sx * sx * Math.cos(ph / 2) ** 2 + b * b * Math.sin(ph / 2) ** 2),
            "ωt = 2π × the fraction of a period.",
            "ωt = 2π × 周期的份数。",
          ),
          miss(sx, "Only a coherent state keeps its width; this one breathes.", "只有相干态宽度不变；这个态会呼吸。"),
        ],
        reason: t(
          `$\\omega t = 2\\pi \\times \\frac{${p}}{${q}}$, so $\\cos^{2}\\omega t = ${sh(c * c)}$ and $\\sin^{2}\\omega t = ${sh(s * s)}$.

$$\\sigma_x = \\sqrt{${sx}^{2} \\times ${sh(c * c)} + ${b}^{2} \\times ${sh(s * s)}} \\approx ${qv(S, "pm")}.$$`,
          `$\\omega t = 2\\pi \\times \\frac{${p}}{${q}}$，所以 $\\cos^{2}\\omega t = ${sh(c * c)}$，$\\sin^{2}\\omega t = ${sh(s * s)}$。

$$\\sigma_x = \\sqrt{${sx}^{2} \\times ${sh(c * c)} + ${b}^{2} \\times ${sh(s * s)}} \\approx ${qv(S, "pm")}.$$`,
        ),
        check: t(
          `It lies between $${Math.min(sx, b)}$ and $${Math.max(sx, b)}\\ \\mathrm{pm}$, the two extremes of the breathing. ✓`,
          `它在 $${Math.min(sx, b)}$ 与 $${Math.max(sx, b)}\\ \\mathrm{pm}$ 之间，即呼吸的两个极值之间。✓`,
        ),
      };
    },
  ),
  figures: [squeezeFigure],
};

/** laterCases are the particle (electron or proton), its spread now in nm and the time later in fs. */
const laterCases: readonly (readonly [boolean, number, number])[] = [
  [true, 1, 1],
  [true, 0.1, 1],
  [true, 0.5, 10],
  [false, 0.01, 100],
  [true, 2, 50],
  [false, 0.1, 1000],
  [true, 0.2, 0.5],
  [false, 0.05, 200],
  [true, 5, 100],
  [true, 0.05, 0.2],
  [false, 1, 10000],
  [true, 1, 20],
];

const laterKP = quantityKP(
  "least-spread-at-a-later-time",
  t("The least spread at a later time", "之后某时刻的最小分布宽度"),
  both(
    heisenbergIntro,
    `For a free particle $[\\hat x(t), \\hat x(0)] = \\left[\\frac{\\hat p\\,t}{m}, \\hat x\\right] = -\\frac{i\\hbar t}{m}$. Position now and position later are incompatible observables, so the generalized uncertainty principle gives

$$\\sigma_x(0)\\,\\sigma_x(t) \\ge \\frac{\\hbar t}{2m}.$$

However the particle is prepared, squeezing it tightly now forces it to be spread out later.

> **Watch out.** The bound is $\\frac{1}{2}|\\langle[\\hat A, \\hat B]\\rangle|$, so divide by $2m$, and it uses $\\hbar$, not $h$.`,
    `对自由粒子，$[\\hat x(t), \\hat x(0)] = \\left[\\frac{\\hat p\\,t}{m}, \\hat x\\right] = -\\frac{i\\hbar t}{m}$。现在的位置和以后的位置是不相容的可观测量，所以广义不确定关系给出

$$\\sigma_x(0)\\,\\sigma_x(t) \\ge \\frac{\\hbar t}{2m}.$$

无论粒子怎样制备，现在把它压得越紧，以后它就散得越开。

> **注意。** 下限是 $\\frac{1}{2}|\\langle[\\hat A, \\hat B]\\rangle|$，所以要除以 $2m$；用的是 $\\hbar$ 而不是 $h$。`,
  ),
  laterCases,
  ([electron, s0, tf]) => {
    const m = electron ? ME : 1.673e-27;
    const S = ((HBAR * tf * 1e-15) / (2 * m * s0 * 1e-9)) * 1e9;
    return {
      prompt: t(
        `${electron ? "An electron" : "A proton"} moves freely. Its position is now known to $\\sigma_x(0) = ${s0}\\ \\mathrm{nm}$. What is the least possible $\\sigma_x$ after $${tf}\\ \\mathrm{fs}$? ($\\hbar = 1.0546\\times10^{-34}\\ \\mathrm{J \\cdot s}$, $m = ${electron ? "9.11\\times10^{-31}" : "1.673\\times10^{-27}"}\\ \\mathrm{kg}$)`,
        `${electron ? "电子" : "质子"}自由运动。现在它的位置已知到 $\\sigma_x(0) = ${s0}\\ \\mathrm{nm}$。$${tf}\\ \\mathrm{fs}$ 后 $\\sigma_x$ 最小可能是多少？（$\\hbar = 1.0546\\times10^{-34}\\ \\mathrm{J \\cdot s}$，$m = ${electron ? "9.11\\times10^{-31}" : "1.673\\times10^{-27}"}\\ \\mathrm{kg}$）`,
      ),
      answer: S,
      unit: "nm",
      mistakes: [
        miss(2 * S, "The bound has a ½: σσ ≥ ħt/2m.", "下限有 ½：σσ ≥ ħt/2m。"),
        miss(2 * Math.PI * S, "Use ħ, not h.", "用 ħ，不是 h。"),
        miss(
          Math.sqrt(s0 * s0 + S * S),
          "That is the spread of a minimum packet; the question asks the bound from the commutator.",
          "那是最小波包的宽度；题目问的是由对易子给出的下限。",
        ),
      ],
      reason: t(
        `$\\sigma_x(t) \\ge \\frac{\\hbar t}{2m\\,\\sigma_x(0)} = \\frac{1.0546\\times10^{-34} \\times ${tf}\\times10^{-15}}{2 \\times ${electron ? "9.11\\times10^{-31}" : "1.673\\times10^{-27}"} \\times ${s0}\\times10^{-9}}\\ \\mathrm{m} \\approx ${qv(S, "nm")}.$`,
        `$\\sigma_x(t) \\ge \\frac{\\hbar t}{2m\\,\\sigma_x(0)} = \\frac{1.0546\\times10^{-34} \\times ${tf}\\times10^{-15}}{2 \\times ${electron ? "9.11\\times10^{-31}" : "1.673\\times10^{-27}"} \\times ${s0}\\times10^{-9}}\\ \\mathrm{m} \\approx ${qv(S, "nm")}.$`,
      ),
      check: t(
        `Halving $\\sigma_x(0)$ would double the bound: the product, not either spread, is fixed by $\\frac{\\hbar t}{2m}$. ✓`,
        `$\\sigma_x(0)$ 减半，下限就加倍：由 $\\frac{\\hbar t}{2m}$ 固定的是乘积，而不是任一宽度。✓`,
      ),
    };
  },
);

/** speedCases are a pair of levels' gap or an energy spread, in eV. */
const speedCases: readonly (readonly [boolean, number])[] = [
  [true, 2],
  [false, 1],
  [true, 0.5],
  [false, 0.1],
  [true, 10],
  [false, 3],
  [true, 0.01],
  [false, 0.02],
  [true, 1.5],
  [false, 0.5],
  [true, 0.2],
  [false, 5],
];

const speedKP = quantityKP(
  "the-quantum-speed-limit",
  t("The quantum speed limit", "量子速度极限"),
  both(
    heisenbergIntro,
    `How fast can a state change? Apply the generalized uncertainty principle to $\\hat H$ and the projector onto the initial state, whose rate of change the Heisenberg equation gives; the result is the **Mandelstam–Tamm bound**: a state with energy spread $\\Delta E$ takes at least

$$\\tau = \\frac{\\pi\\hbar}{2\\,\\Delta E}$$

to evolve into a state orthogonal to itself. An equal superposition of two levels, with $\\Delta E = \\frac{E_2 - E_1}{2}$, reaches it exactly: $\\tau = \\frac{\\pi\\hbar}{E_2 - E_1}$, half its period.

> **Watch out.** For two levels, the spread $\\Delta E$ is **half** the gap.`,
    `态最快能变多快？把广义不确定关系用于 $\\hat H$ 和投影到初态的算符，后者的变化率由海森堡方程给出，结果是**曼德尔施塔姆–塔姆界限**：能量分布宽度为 $\\Delta E$ 的态，至少需要

$$\\tau = \\frac{\\pi\\hbar}{2\\,\\Delta E}$$

才能演化成与自身正交的态。两个能级的等权叠加，$\\Delta E = \\frac{E_2 - E_1}{2}$，恰好达到这个界限：$\\tau = \\frac{\\pi\\hbar}{E_2 - E_1}$，即它周期的一半。

> **注意。** 对两个能级，分布宽度 $\\Delta E$ 是能隙的**一半**。`,
  ),
  speedCases,
  ([pair, x]) => {
    const dE = pair ? x / 2 : x;
    const tau = (Math.PI * HBAR_EVFS) / (2 * dE);
    return {
      prompt: pair
        ? t(
            `A system is in an equal superposition of two energy levels $${x}\\ \\mathrm{eV}$ apart. How long does it take to reach a state orthogonal to its initial one? ($\\hbar = 0.6582\\ \\mathrm{eV \\cdot fs}$)`,
            `系统处于相距 $${x}\\ \\mathrm{eV}$ 的两个能级的等权叠加。它经过多长时间到达与初态正交的态？（$\\hbar = 0.6582\\ \\mathrm{eV \\cdot fs}$）`,
          )
        : t(
            `A state has energy spread $\\Delta E = ${x}\\ \\mathrm{eV}$. What is the shortest time in which it could evolve into a state orthogonal to itself? ($\\hbar = 0.6582\\ \\mathrm{eV \\cdot fs}$)`,
            `一个态的能量分布宽度为 $\\Delta E = ${x}\\ \\mathrm{eV}$。它演化成与自身正交的态最短需要多长时间？（$\\hbar = 0.6582\\ \\mathrm{eV \\cdot fs}$）`,
          ),
      answer: tau,
      unit: "fs",
      mistakes: [
        miss(
          pair ? tau / 2 : tau * 2,
          pair ? "For two levels the spread is half the gap." : "τ = πħ/(2ΔE), with the 2.",
          pair ? "对两个能级，分布宽度是能隙的一半。" : "τ = πħ/(2ΔE)，要有 2。",
        ),
        miss(HBAR_EVFS / (2 * dE), "The bound is πħ/2ΔE, with the π.", "界限是 πħ/2ΔE，要有 π。"),
        miss(2 * tau, "Orthogonality comes after half a period, not a whole one.", "正交出现在半个周期，不是整个周期。"),
      ],
      reason: t(
        `${pair ? `$\\Delta E = \\frac{${x}}{2} = ${sh(dE)}\\ \\mathrm{eV}$. ` : ""}$$\\tau = \\frac{\\pi\\hbar}{2\\Delta E} = \\frac{\\pi \\times 0.6582}{2 \\times ${sh(dE)}}\\ \\mathrm{fs} \\approx ${qv(tau, "fs")}.$$`,
        `${pair ? `$\\Delta E = \\frac{${x}}{2} = ${sh(dE)}\\ \\mathrm{eV}$。` : ""}$$\\tau = \\frac{\\pi\\hbar}{2\\Delta E} = \\frac{\\pi \\times 0.6582}{2 \\times ${sh(dE)}}\\ \\mathrm{fs} \\approx ${qv(tau, "fs")}.$$`,
      ),
      check: t(
        `Two levels $2\\Delta E = ${sh(2 * dE)}\\ \\mathrm{eV}$ apart beat with period $\\frac{h}{2\\Delta E} = ${sh((2 * Math.PI * HBAR_EVFS) / (2 * dE))}\\ \\mathrm{fs}$, twice $\\tau$. ✓`,
        `相距 $2\\Delta E = ${sh(2 * dE)}\\ \\mathrm{eV}$ 的两个能级以周期 $\\frac{h}{2\\Delta E} = ${sh((2 * Math.PI * HBAR_EVFS) / (2 * dE))}\\ \\mathrm{fs}$ 拍频，是 $\\tau$ 的两倍。✓`,
      ),
    };
  },
);

/** theHeisenbergPicture teaches operators that evolve in time: the breathing of a squeezed oscillator, the bound from position at two times and the quantum speed limit. */
export const theHeisenbergPicture: TopicDef = {
  id: "the-heisenberg-picture",
  title: t("The Heisenberg Picture", "海森堡绘景"),
  summary: t(
    "Let operators evolve by dA/dt = (i/ħ)[H, A] to find the breathing of a squeezed oscillator, the least later spread of a free particle, and the quantum speed limit πħ/2ΔE.",
    "让算符按 dA/dt = (i/ħ)[H, A] 演化，求压缩态谐振子的呼吸、自由粒子之后的最小分布宽度，以及量子速度极限 πħ/2ΔE。",
  ),
  strand: "modern",
  prerequisites: ["ladder-operators", "quantum-measurement-and-generalized-uncertainty"],
  encompasses: [],
  intro: t(
    `The Schrödinger picture moves the state and keeps the operators fixed. Heisenberg's original picture does the opposite, and the operators then obey equations that look just like Newton's.

That makes some questions almost classical: how the width of a packet changes, and how what you know now limits what you can know later.

In this lesson you follow a squeezed oscillator, bound the later spread of a free particle, and find how quickly any state can change.`,
    `薛定谔绘景让态运动、算符不变。海森堡最初的绘景正好相反，此时算符满足的方程看起来就像牛顿方程。

这使一些问题几乎变成经典问题：波包宽度怎样变化，现在知道的东西怎样限制以后能知道的东西。

这节课跟踪一个压缩态谐振子，给出自由粒子之后分布宽度的下限，并求任何态能变化得多快。`,
  ),
  knowledgePoints: [squeezeKP, laterKP, speedKP],
};

// Path integrals

const pathIntro = t(
  `Feynman's **path integral** writes the amplitude to go from $(x_a, 0)$ to $(x_b, t)$ as a sum over every path between them, each weighted by a phase set by its classical action:

$$\\langle x_b, t\\,|\\,x_a, 0\\rangle = \\sum_{\\text{paths}} e^{iS[x(t)]/\\hbar}, \\qquad S = \\int_0^{t} L\\,dt' = \\int_0^{t}(T - V)\\,dt'.$$

Where $S \\gg \\hbar$ the phases of neighbouring paths spin rapidly and cancel, except near the path where $S$ is stationary — the classical one. That is how Newton's laws emerge from quantum mechanics: only paths whose action lies within about $\\pi\\hbar$ of the classical action add up.`,
  `费曼的**路径积分**把从 $(x_a, 0)$ 到 $(x_b, t)$ 的振幅写成两点之间所有路径之和，每条路径带一个由其经典作用量决定的相位：

$$\\langle x_b, t\\,|\\,x_a, 0\\rangle = \\sum_{\\text{路径}} e^{iS[x(t)]/\\hbar}, \\qquad S = \\int_0^{t} L\\,dt' = \\int_0^{t}(T - V)\\,dt'.$$

在 $S \\gg \\hbar$ 处，相邻路径的相位飞快旋转而相消，只有 $S$ 取驻值的路径附近例外——那就是经典路径。牛顿定律正是这样从量子力学中产生的：只有作用量与经典作用量相差约 $\\pi\\hbar$ 以内的路径才相加。`,
);

/** freePathCases are the particle (electron or neutron), the distance in µm and the time in ns. */
const freePathCases: readonly (readonly [boolean, number, number])[] = [
  [true, 1, 1],
  [true, 2, 5],
  [false, 0.01, 1],
  [true, 0.5, 2],
  [false, 0.02, 10],
  [true, 3, 20],
  [true, 1, 0.5],
  [false, 0.005, 0.5],
  [true, 4, 10],
  [false, 0.03, 5],
  [true, 0.2, 0.1],
  [false, 0.1, 50],
];

const NEUTRON = 1.675e-27;

const freePathKP = quantityKP(
  "phase-of-a-free-path",
  t("The phase of a free path", "自由路径的相位"),
  both(
    pathIntro,
    `A free particle that goes a distance $d$ in time $t$ along the classical straight path has constant speed $\\frac{d}{t}$, no potential energy, and action

$$S_{\\text{cl}} = \\tfrac{1}{2}m\\left(\\frac{d}{t}\\right)^{2}t = \\frac{md^{2}}{2t}.$$

Its phase $\\frac{S_{\\text{cl}}}{\\hbar}$ is exactly the phase in the free propagator $\\propto e^{imd^{2}/2\\hbar t}$.

> **Watch out.** The action is kinetic energy times time, $\\frac{md^{2}}{2t}$, not momentum times distance $\\frac{md^{2}}{t}$.`,
    `自由粒子沿经典直线路径在时间 $t$ 内走过距离 $d$，速度恒为 $\\frac{d}{t}$，没有势能，作用量为

$$S_{\\text{cl}} = \\tfrac{1}{2}m\\left(\\frac{d}{t}\\right)^{2}t = \\frac{md^{2}}{2t}.$$

它的相位 $\\frac{S_{\\text{cl}}}{\\hbar}$ 正是自由传播子 $\\propto e^{imd^{2}/2\\hbar t}$ 中的相位。

> **注意。** 作用量是动能乘时间 $\\frac{md^{2}}{2t}$，不是动量乘距离 $\\frac{md^{2}}{t}$。`,
  ),
  freePathCases,
  ([electron, d, tn]) => {
    const m = electron ? ME : NEUTRON;
    const ph = (m * (d * 1e-6) ** 2) / (2 * tn * 1e-9) / HBAR;
    return {
      prompt: t(
        `${electron ? "An electron" : "A neutron"} moves freely a distance $${d}\\ \\mathrm{\\mu m}$ in $${tn}\\ \\mathrm{ns}$. What is the phase $\\frac{S_{\\text{cl}}}{\\hbar}$ of the classical path? ($\\hbar = 1.0546\\times10^{-34}\\ \\mathrm{J \\cdot s}$, $m = ${electron ? "9.11\\times10^{-31}" : "1.675\\times10^{-27}"}\\ \\mathrm{kg}$)`,
        `${electron ? "电子" : "中子"}在 $${tn}\\ \\mathrm{ns}$ 内自由运动 $${d}\\ \\mathrm{\\mu m}$。经典路径的相位 $\\frac{S_{\\text{cl}}}{\\hbar}$ 是多少？（$\\hbar = 1.0546\\times10^{-34}\\ \\mathrm{J \\cdot s}$，$m = ${electron ? "9.11\\times10^{-31}" : "1.675\\times10^{-27}"}\\ \\mathrm{kg}$）`,
      ),
      answer: ph,
      unit: "rad",
      mistakes: [
        miss(2 * ph, "S = ½mv²·t = md²/2t, with the ½.", "S = ½mv²·t = md²/2t，要有 ½。"),
        miss(ph / (2 * Math.PI), "Divide by ħ, not h.", "除以 ħ，不是 h。"),
        miss(ph * 2 * Math.PI, "The phase is S/ħ; there is no extra 2π.", "相位是 S/ħ，没有额外的 2π。"),
      ],
      reason: t(
        `$$S_{\\text{cl}} = \\frac{md^{2}}{2t} = \\frac{${electron ? "9.11\\times10^{-31}" : "1.675\\times10^{-27}"} \\times (${d}\\times10^{-6})^{2}}{2 \\times ${tn}\\times10^{-9}} \\approx ${sh(ph * HBAR)}\\ \\mathrm{J \\cdot s},$$

so $\\frac{S_{\\text{cl}}}{\\hbar} \\approx ${qv(ph, "rad")}$.`,
        `$$S_{\\text{cl}} = \\frac{md^{2}}{2t} = \\frac{${electron ? "9.11\\times10^{-31}" : "1.675\\times10^{-27}"} \\times (${d}\\times10^{-6})^{2}}{2 \\times ${tn}\\times10^{-9}} \\approx ${sh(ph * HBAR)}\\ \\mathrm{J \\cdot s},$$

所以 $\\frac{S_{\\text{cl}}}{\\hbar} \\approx ${qv(ph, "rad")}$。`,
      ),
      check: t(
        `A plane wave of the same momentum, $k = \\frac{md}{\\hbar t}$, has phase $kd - \\omega t = kd - \\frac{\\hbar k^{2}t}{2m} = \\frac{1}{2}kd = \\frac{md^{2}}{2\\hbar t}$, the same. ✓`,
        `同样动量 $k = \\frac{md}{\\hbar t}$ 的平面波，相位为 $kd - \\omega t = kd - \\frac{\\hbar k^{2}t}{2m} = \\frac{1}{2}kd = \\frac{md^{2}}{2\\hbar t}$，相同。✓`,
      ),
    };
  },
);

const tubeKP = quantityKP(
  "width-of-the-tube-of-paths",
  t("The width of the tube of paths", "路径管道的宽度"),
  both(
    pathIntro,
    `Bend the straight free path so that its midpoint is displaced sideways by $\\delta$: two straight legs, each taking $\\frac{t}{2}$, with extra sideways speed $\\frac{2\\delta}{t}$. The extra action is

$$\\Delta S = \\tfrac{1}{2}m\\left(\\frac{2\\delta}{t}\\right)^{2}t = \\frac{2m\\delta^{2}}{t}.$$

Paths still add in phase while $\\Delta S < \\pi\\hbar$, so the classical path is surrounded by a tube of half-width

$$\\delta = \\sqrt{\\frac{\\pi\\hbar t}{2m}}.$$

For a dust grain it is far smaller than an atom; for an electron over a nanosecond it is a fraction of a micrometre — that is why electrons diffract.

> **Watch out.** Set the extra action equal to $\\pi\\hbar$ and solve for $\\delta$; the square root comes last.`,
    `把自由直线路径弯一下，使其中点侧移 $\\delta$：两段直线，各用 $\\frac{t}{2}$，侧向多出速度 $\\frac{2\\delta}{t}$。多出的作用量为

$$\\Delta S = \\tfrac{1}{2}m\\left(\\frac{2\\delta}{t}\\right)^{2}t = \\frac{2m\\delta^{2}}{t}.$$

只要 $\\Delta S < \\pi\\hbar$，路径仍同相相加，所以经典路径周围有一条半宽为

$$\\delta = \\sqrt{\\frac{\\pi\\hbar t}{2m}}$$

的管道。对尘埃颗粒它远小于原子；对电子在一纳秒内它是微米的几分之一——这就是电子会衍射的原因。

> **注意。** 令多出的作用量等于 $\\pi\\hbar$，再解出 $\\delta$；最后才开平方。`,
  ),
  freePathCases.map(([e, , tn]) => [e, tn] as const),
  ([electron, tn]) => {
    const m = electron ? ME : NEUTRON;
    const d = Math.sqrt((Math.PI * HBAR * tn * 1e-9) / (2 * m)) * 1e6;
    return {
      prompt: t(
        `${electron ? "An electron" : "A neutron"} travels freely for $${tn}\\ \\mathrm{ns}$. Paths whose action exceeds the classical one by less than $\\pi\\hbar$ add in phase. How far sideways can the midpoint of such a path stray? ($\\hbar = 1.0546\\times10^{-34}\\ \\mathrm{J \\cdot s}$, $m = ${electron ? "9.11\\times10^{-31}" : "1.675\\times10^{-27}"}\\ \\mathrm{kg}$)`,
        `${electron ? "电子" : "中子"}自由飞行 $${tn}\\ \\mathrm{ns}$。作用量比经典作用量多出不到 $\\pi\\hbar$ 的路径同相相加。这样的路径中点最多能侧移多远？（$\\hbar = 1.0546\\times10^{-34}\\ \\mathrm{J \\cdot s}$，$m = ${electron ? "9.11\\times10^{-31}" : "1.675\\times10^{-27}"}\\ \\mathrm{kg}$）`,
      ),
      answer: d,
      unit: "µm",
      mistakes: [
        miss(d * Math.SQRT2, "Each leg has sideways speed 2δ/t, so ΔS = 2mδ²/t.", "每段的侧向速度为 2δ/t，所以 ΔS = 2mδ²/t。"),
        miss(d / Math.sqrt(Math.PI), "The limit is πħ, not ħ.", "界限是 πħ，不是 ħ。"),
        miss(d * d, "Take the square root: δ² = πħt/2m.", "要开平方：δ² = πħt/2m。"),
      ],
      reason: t(
        `Setting $\\frac{2m\\delta^{2}}{t} = \\pi\\hbar$:

$$\\delta = \\sqrt{\\frac{\\pi \\times 1.0546\\times10^{-34} \\times ${tn}\\times10^{-9}}{2 \\times ${electron ? "9.11\\times10^{-31}" : "1.675\\times10^{-27}"}}} \\approx ${qv(d, "µm")}.$$`,
        `令 $\\frac{2m\\delta^{2}}{t} = \\pi\\hbar$：

$$\\delta = \\sqrt{\\frac{\\pi \\times 1.0546\\times10^{-34} \\times ${tn}\\times10^{-9}}{2 \\times ${electron ? "9.11\\times10^{-31}" : "1.675\\times10^{-27}"}}} \\approx ${qv(d, "µm")}.$$`,
      ),
      check: t(
        `Back: $\\frac{2m\\delta^{2}}{t\\hbar} = \\pi$. Heavier particles or shorter times give narrower tubes, nearer classical motion. ✓`,
        `回代：$\\frac{2m\\delta^{2}}{t\\hbar} = \\pi$。粒子越重或时间越短，管道越窄，越接近经典运动。✓`,
      ),
    };
  },
);

/** throwCases are the flight time in ms of a neutron thrown straight up that falls back to its start. */
const throwCases: readonly number[] = [10, 5, 20, 2, 8, 15, 3, 12, 6, 25, 4, 1];

const throwKP = quantityKP(
  "action-of-a-thrown-neutron",
  t("The action of a thrown neutron", "上抛中子的作用量"),
  both(
    pathIntro,
    `In uniform gravity $L = \\tfrac{1}{2}m\\dot z^{2} - mgz$. A particle thrown up that returns to its start after time $T$ has $z = \\tfrac{1}{2}gt(T - t)$. Its kinetic part gives $\\frac{mg^{2}T^{3}}{24}$ and its potential part $\\frac{mg^{2}T^{3}}{12}$, so

$$S_{\\text{cl}} = -\\frac{mg^{2}T^{3}}{24}.$$

For a neutron in a fountain experiment the phase $\\frac{|S|}{\\hbar}$ runs to tens of radians: gravity shifts the phase of matter waves measurably.

> **Watch out.** $L = T - V$: the potential part is **subtracted**, and here it is the larger, so $S$ is negative.`,
    `在均匀重力场中 $L = \\tfrac{1}{2}m\\dot z^{2} - mgz$。上抛后经时间 $T$ 回到出发点的粒子 $z = \\tfrac{1}{2}gt(T - t)$。动能部分给出 $\\frac{mg^{2}T^{3}}{24}$，势能部分给出 $\\frac{mg^{2}T^{3}}{12}$，所以

$$S_{\\text{cl}} = -\\frac{mg^{2}T^{3}}{24}.$$

对喷泉实验中的中子，相位 $\\frac{|S|}{\\hbar}$ 可达几十弧度：重力会可测地改变物质波的相位。

> **注意。** $L = T - V$：势能部分要**减去**，而这里它更大，所以 $S$ 为负。`,
  ),
  throwCases,
  (Tms) => {
    const T = Tms * 1e-3;
    const g = 9.81;
    const ph = (NEUTRON * g * g * T ** 3) / 24 / HBAR;
    return {
      prompt: t(
        `A neutron is thrown straight up and falls back to its starting point $${Tms}\\ \\mathrm{ms}$ later. What is the magnitude of the phase $\\frac{|S_{\\text{cl}}|}{\\hbar}$ of its classical path? ($m = 1.675\\times10^{-27}\\ \\mathrm{kg}$, $g = 9.81\\ \\mathrm{m/s^{2}}$, $\\hbar = 1.0546\\times10^{-34}\\ \\mathrm{J \\cdot s}$)`,
        `中子竖直上抛，$${Tms}\\ \\mathrm{ms}$ 后落回出发点。它经典路径的相位大小 $\\frac{|S_{\\text{cl}}|}{\\hbar}$ 是多少？（$m = 1.675\\times10^{-27}\\ \\mathrm{kg}$，$g = 9.81\\ \\mathrm{m/s^{2}}$，$\\hbar = 1.0546\\times10^{-34}\\ \\mathrm{J \\cdot s}$）`,
      ),
      answer: ph,
      unit: "rad",
      mistakes: [
        miss(
          3 * ph,
          "L = T − V: subtract the potential part, mg²T³/12, from the kinetic part.",
          "L = T − V：要从动能部分减去势能部分 mg²T³/12。",
        ),
        miss(
          ph * 2,
          "The potential part is mg²T³/12 and the kinetic mg²T³/24; their difference has magnitude mg²T³/24.",
          "势能部分为 mg²T³/12，动能部分为 mg²T³/24；两者之差的大小为 mg²T³/24。",
        ),
        miss(ph / (2 * Math.PI), "Divide by ħ, not h.", "除以 ħ，不是 h。"),
      ],
      reason: t(
        `$$\\frac{|S|}{\\hbar} = \\frac{mg^{2}T^{3}}{24\\hbar} = \\frac{1.675\\times10^{-27} \\times 9.81^{2} \\times (${Tms}\\times10^{-3})^{3}}{24 \\times 1.0546\\times10^{-34}} \\approx ${qv(ph, "rad")}.$$`,
        `$$\\frac{|S|}{\\hbar} = \\frac{mg^{2}T^{3}}{24\\hbar} = \\frac{1.675\\times10^{-27} \\times 9.81^{2} \\times (${Tms}\\times10^{-3})^{3}}{24 \\times 1.0546\\times10^{-34}} \\approx ${qv(ph, "rad")}.$$`,
      ),
      check: t(
        `The kinetic part is $${sh(ph)}$ and the potential part $${sh(2 * ph)}$ in these units; their difference is $-${sh(ph)}$. The phase grows as $T^{3}$. ✓`,
        `以这些单位，动能部分是 $${sh(ph)}$，势能部分是 $${sh(2 * ph)}$；两者之差为 $-${sh(ph)}$。相位按 $T^{3}$ 增长。✓`,
      ),
    };
  },
);

/** pathIntegrals teaches Feynman's sum over paths: the phase of a classical path, the tube of paths that add in phase and the action in gravity. */
export const pathIntegrals: TopicDef = {
  id: "path-integrals",
  title: t("Path Integrals", "路径积分"),
  summary: t(
    "Weight every path by e^{iS/ħ}: find the phase md²/2tħ of a free classical path, the width √(πħt/2m) of the tube of paths that add, and the action of a thrown neutron.",
    "给每条路径赋权 e^{iS/ħ}：求自由经典路径的相位 md²/2tħ、同相相加的路径管道宽度 √(πħt/2m)，以及上抛中子的作用量。",
  ),
  strand: "modern",
  prerequisites: ["free-particle-and-wave-packets", "writing-lagrangians"],
  encompasses: [],
  intro: t(
    `Classical mechanics picks out one path, the one of stationary action. Feynman's formulation of quantum mechanics keeps them all, each contributing a phase $\\frac{S}{\\hbar}$.

The idea explains why the classical path matters at all: near it the phases agree, and far from it they cancel. How far is far depends on $\\hbar$ and on the mass.

In this lesson you compute the phase of classical paths, the width of the tube of paths that count, and the gravitational phase of a neutron.`,
    `经典力学挑出一条路径，即作用量取驻值的那条。费曼的量子力学表述保留所有路径，每条贡献一个相位 $\\frac{S}{\\hbar}$。

这个思想解释了经典路径为什么重要：在它附近相位一致，远离它相位相消。多远算远，取决于 $\\hbar$ 和质量。

这节课计算经典路径的相位、起作用的路径管道的宽度，以及中子在重力中的相位。`,
  ),
  knowledgePoints: [freePathKP, tubeKP, throwKP],
};

// Clebsch–Gordan coefficients

const cgIntro = t(
  `Two angular momenta $j_1$ and $j_2$ can be described by the product states $|j_1 m_1\\rangle|j_2 m_2\\rangle$, in which each has a definite $z$-component, or by the coupled states $|J M\\rangle$, in which the total has definite size and $z$-component. The coefficients that turn one basis into the other are the **Clebsch–Gordan coefficients**:

$$|J M\\rangle = \\sum_{m_1 + m_2 = M} C^{J M}_{j_1 m_1\\, j_2 m_2}\\,|j_1 m_1\\rangle|j_2 m_2\\rangle.$$

They are real, they connect only states with $m_1 + m_2 = M$, and their squares are probabilities — read across a row to expand a coupled state, down a column to expand a product state.`,
  `两个角动量 $j_1$ 和 $j_2$ 可以用乘积态 $|j_1 m_1\\rangle|j_2 m_2\\rangle$ 描述，其中每个角动量都有确定的 $z$ 分量；也可以用耦合态 $|J M\\rangle$ 描述，其中总角动量的大小和 $z$ 分量确定。把一组基变成另一组基的系数就是**克莱布什–戈尔丹系数**：

$$|J M\\rangle = \\sum_{m_1 + m_2 = M} C^{J M}_{j_1 m_1\\, j_2 m_2}\\,|j_1 m_1\\rangle|j_2 m_2\\rangle.$$

它们是实数，只连接 $m_1 + m_2 = M$ 的态，平方就是概率——横着读展开耦合态，竖着读展开乘积态。`,
);

/** fact is the factorial of a whole number. */
const fact = (n: number): number => {
  let f = 1;
  for (let i = 2; i <= Math.round(n); i++) f *= i;
  return f;
};

/** clebsch is the Clebsch–Gordan coefficient ⟨j1 m1; j2 m2 | J M⟩ by Racah's formula. */
const clebsch = (j1: number, m1: number, j2: number, m2: number, J: number): number => {
  const M = m1 + m2;
  const pre =
    Math.sqrt(((2 * J + 1) * fact(J + j1 - j2) * fact(J - j1 + j2) * fact(j1 + j2 - J)) / fact(j1 + j2 + J + 1)) *
    Math.sqrt(fact(J + M) * fact(J - M) * fact(j1 - m1) * fact(j1 + m1) * fact(j2 - m2) * fact(j2 + m2));
  let sum = 0;
  for (let k = 0; k <= 2 * (j1 + j2 + J); k++) {
    const d = [k, j1 + j2 - J - k, j1 - m1 - k, j2 + m2 - k, J - j2 + m1 + k, J - j1 - m2 + k];
    if (d.some((x) => x < -1e-9)) continue;
    sum += (k % 2 === 0 ? 1 : -1) / d.reduce((p, x) => p * fact(x), 1);
  }
  return pre * sum;
};

/** ket writes |j m⟩ as LaTeX. */
const ket = (j: number, m: number): string => `|${half(j)}, ${half(m)}\\rangle`;

/** productCases are j₁, m₁, j₂, m₂ of a product state and the total J asked. */
const productCases: readonly (readonly [number, number, number, number, number])[] = [
  [0.5, 0.5, 0.5, -0.5, 1],
  [1, 1, 1, -1, 2],
  [1, 1, 1, -1, 1],
  [1, 1, 1, -1, 0],
  [1, 0, 1, 0, 2],
  [1, 0, 1, 0, 0],
  [1, 1, 1, 0, 2],
  [2, 0, 1, 0, 3],
  [2, 1, 1, -1, 2],
  [1.5, 0.5, 1, 0, 2.5],
  [2, 2, 1, -1, 3],
  [1.5, -0.5, 1, 1, 1.5],
];

const productKP = quantityKP(
  "probability-of-total-j-in-a-product-state",
  t("The probability of a total J in a product state", "乘积态中总 J 的概率"),
  both(
    cgIntro,
    `A product state is a superposition of the coupled states with $M = m_1 + m_2$ and $|j_1 - j_2| \\le J \\le j_1 + j_2$. The probability that a measurement of the total angular momentum finds $J$ is

$$P(J) = \\left(C^{J M}_{j_1 m_1\\, j_2 m_2}\\right)^{2},$$

read from the table of coefficients for $j_1 \\times j_2$. For two spin-1 particles with $m_1 = 1$, $m_2 = -1$, for example, $P(2) = \\frac{1}{6}$, $P(1) = \\frac{1}{2}$, $P(0) = \\frac{1}{3}$.

> **Watch out.** The table gives amplitudes, often written as $\\sqrt{\\ }$ of a fraction with a sign; the probability is the fraction.`,
    `乘积态是 $M = m_1 + m_2$、$|j_1 - j_2| \\le J \\le j_1 + j_2$ 的各耦合态的叠加。测量总角动量得到 $J$ 的概率为

$$P(J) = \\left(C^{J M}_{j_1 m_1\\, j_2 m_2}\\right)^{2},$$

从 $j_1 \\times j_2$ 的系数表中读出。例如两个自旋 1 粒子，$m_1 = 1$，$m_2 = -1$，$P(2) = \\frac{1}{6}$，$P(1) = \\frac{1}{2}$，$P(0) = \\frac{1}{3}$。

> **注意。** 系数表给的是振幅，常写成带符号的分数的 $\\sqrt{\\ }$；概率就是那个分数。`,
  ),
  productCases,
  ([j1, m1, j2, m2, J]) => {
    const c = clebsch(j1, m1, j2, m2, J);
    const P = c * c;
    const nJ = Math.round(j1 + j2 - Math.max(Math.abs(j1 - j2), Math.abs(m1 + m2))) + 1;
    return {
      prompt: t(
        `Two angular momenta $j_1 = ${half(j1)}$ and $j_2 = ${half(j2)}$ are in the product state $${ket(j1, m1)}${ket(j2, m2)}$. What is the probability that a measurement of the total angular momentum gives $J = ${half(J)}$?`,
        `两个角动量 $j_1 = ${half(j1)}$ 与 $j_2 = ${half(j2)}$ 处于乘积态 $${ket(j1, m1)}${ket(j2, m2)}$。测量总角动量得到 $J = ${half(J)}$ 的概率是多少？`,
      ),
      answer: P,
      unit: "",
      mistakes: [
        miss(Math.abs(c), "Square the coefficient to get a probability.", "系数要平方才得到概率。"),
        miss(1 / nJ, "The allowed J values are not equally likely; use the coefficients.", "允许的各个 J 不是等可能的；要用系数。"),
        miss(1 - P, "That is the probability of the other values of J.", "那是其他 J 值的概率。"),
      ],
      reason: t(
        `Here $M = ${half(m1 + m2)}$, and the coefficient $C^{${half(J)}\\,${half(m1 + m2)}}_{${half(j1)}\\,${half(m1)};${half(j2)}\\,${half(m2)}} \\approx ${sh(c)}$.

$$P(J = ${half(J)}) = (${sh(c)})^{2} \\approx ${sh(P)}.$$`,
        `这里 $M = ${half(m1 + m2)}$，系数 $C^{${half(J)}\\,${half(m1 + m2)}}_{${half(j1)}\\,${half(m1)};${half(j2)}\\,${half(m2)}} \\approx ${sh(c)}$。

$$P(J = ${half(J)}) = (${sh(c)})^{2} \\approx ${sh(P)}.$$`,
      ),
      check: t(
        `The probabilities over all allowed $J$ add to $1$; here the others share $${sh(1 - P)}$. ✓`,
        `所有允许的 $J$ 的概率之和为 $1$；这里其余的共占 $${sh(1 - P)}$。✓`,
      ),
    };
  },
);

/** projectionCases are j₁, j₂, J and M of a coupled state. */
const projectionCases: readonly (readonly [number, number, number, number])[] = [
  [1, 0.5, 1.5, 0.5],
  [1, 0.5, 0.5, 0.5],
  [2, 1, 3, 2],
  [2, 1, 2, 1],
  [2, 1, 1, 1],
  [1.5, 0.5, 1, 1],
  [1.5, 0.5, 2, 1],
  [1, 0.5, 1.5, 1.5],
  [2, 0.5, 1.5, -0.5],
  [3, 1, 3, 2],
  [1.5, 1, 2.5, 1.5],
  [2, 1.5, 2.5, -1.5],
];

const projectionKP = quantityKP(
  "expectation-of-one-angular-momentum-in-a-coupled-state",
  t("The expectation of one angular momentum in a coupled state", "耦合态中一个角动量的期望值"),
  both(
    cgIntro,
    `In a coupled state $|J M\\rangle$ neither part has a definite $z$-component, but its mean follows from the squared coefficients, $\\langle J_{1z}\\rangle = \\sum m_1 C^{2}\\hbar$. A shortcut, the **projection theorem**, says the mean of $\\vec J_1$ is its projection on $\\vec J$:

$$\\langle J_{1z}\\rangle = M\\hbar\\,\\frac{J(J + 1) + j_1(j_1 + 1) - j_2(j_2 + 1)}{2J(J + 1)}.$$

It is the same reasoning that gives the Landé $g$-factor.

> **Watch out.** Use $j(j + 1)$, the eigenvalue of $J^{2}$ over $\\hbar^{2}$, not $j^{2}$.`,
    `在耦合态 $|J M\\rangle$ 中，两部分都没有确定的 $z$ 分量，但其平均值可由系数的平方求出，$\\langle J_{1z}\\rangle = \\sum m_1 C^{2}\\hbar$。一个捷径是**投影定理**：$\\vec J_1$ 的平均值就是它在 $\\vec J$ 上的投影：

$$\\langle J_{1z}\\rangle = M\\hbar\\,\\frac{J(J + 1) + j_1(j_1 + 1) - j_2(j_2 + 1)}{2J(J + 1)}.$$

朗德 $g$ 因子也是由同样的推理得到的。

> **注意。** 用 $j(j + 1)$，即 $J^{2}$ 除以 $\\hbar^{2}$ 的本征值，不是 $j^{2}$。`,
  ),
  projectionCases,
  ([j1, j2, J, M]) => {
    const jj = (j: number) => j * (j + 1);
    const x = (M * (jj(J) + jj(j1) - jj(j2))) / (2 * jj(J));
    let direct = 0;
    for (let m1 = -j1; m1 <= j1 + 1e-9; m1++) {
      const m2 = M - m1;
      if (Math.abs(m2) <= j2 + 1e-9) direct += m1 * clebsch(j1, m1, j2, m2, J) ** 2;
    }
    return {
      prompt: t(
        `Angular momenta $j_1 = ${half(j1)}$ and $j_2 = ${half(j2)}$ are coupled to the state $|J, M\\rangle = ${ket(J, M)}$. What is $\\langle J_{1z}\\rangle$ in units of $\\hbar$?`,
        `角动量 $j_1 = ${half(j1)}$ 与 $j_2 = ${half(j2)}$ 耦合成态 $|J, M\\rangle = ${ket(J, M)}$。$\\langle J_{1z}\\rangle$ 以 $\\hbar$ 为单位是多少？`,
      ),
      answer: x,
      unit: "",
      mistakes: [
        miss((M * j1) / (j1 + j2), "The share is not j₁/(j₁ + j₂); project with j(j + 1).", "份额不是 j₁/(j₁ + j₂)；要用 j(j + 1) 投影。"),
        miss((M * (J * J + j1 * j1 - j2 * j2)) / (2 * J * J), "Use j(j + 1), not j².", "用 j(j + 1)，不是 j²。"),
        miss(M / 2, "The two parts do not share M equally unless j₁ = j₂.", "除非 j₁ = j₂，两部分并不平分 M。"),
        miss(M - x, "That is ⟨J₂z⟩, the other part.", "那是另一部分 ⟨J₂z⟩。"),
      ],
      reason: t(
        `$J(J + 1) = ${sh(jj(J))}$, $j_1(j_1 + 1) = ${sh(jj(j1))}$, $j_2(j_2 + 1) = ${sh(jj(j2))}$.

$$\\frac{\\langle J_{1z}\\rangle}{\\hbar} = ${half(M)} \\times \\frac{${sh(jj(J))} + ${sh(jj(j1))} - ${sh(jj(j2))}}{2 \\times ${sh(jj(J))}} \\approx ${sh(x)}.$$`,
        `$J(J + 1) = ${sh(jj(J))}$，$j_1(j_1 + 1) = ${sh(jj(j1))}$，$j_2(j_2 + 1) = ${sh(jj(j2))}$。

$$\\frac{\\langle J_{1z}\\rangle}{\\hbar} = ${half(M)} \\times \\frac{${sh(jj(J))} + ${sh(jj(j1))} - ${sh(jj(j2))}}{2 \\times ${sh(jj(J))}} \\approx ${sh(x)}.$$`,
      ),
      check: t(
        `Summing $m_1 C^{2}$ over the Clebsch–Gordan expansion gives $${sh(direct)}$ too, and $\\langle J_{2z}\\rangle = M - \\langle J_{1z}\\rangle = ${sh(M - x)}$. ✓`,
        `对克莱布什–戈尔丹展开求 $m_1 C^{2}$ 之和同样得到 $${sh(direct)}$，且 $\\langle J_{2z}\\rangle = M - \\langle J_{1z}\\rangle = ${sh(M - x)}$。✓`,
      ),
    };
  },
);

/** stretchCases are j₁, j₂ and whether the state asked is the one with J = j₁ + j₂ (else J = j₁ + j₂ − 1). */
const stretchCases: readonly (readonly [number, number, boolean])[] = [
  [1, 1.5, true],
  [2, 1, true],
  [1, 0.5, true],
  [1.5, 0.5, false],
  [2, 1, false],
  [3, 1, true],
  [1.5, 1, true],
  [2, 0.5, false],
  [3, 2, true],
  [1, 0.5, false],
  [2.5, 1, false],
  [3, 1.5, true],
];

const stretchKP = quantityKP(
  "one-step-below-the-stretched-state",
  t("One step below the stretched state", "伸展态下一级的态"),
  both(
    cgIntro,
    `The top state, $|j_1 + j_2, j_1 + j_2\\rangle = |j_1 j_1\\rangle|j_2 j_2\\rangle$, is a single product — the **stretched** state. Applying $J_- = J_{1-} + J_{2-}$, with $J_-|j m\\rangle = \\hbar\\sqrt{j(j + 1) - m(m - 1)}\\,|j, m - 1\\rangle$, gives the next state down:

$$|J, J - 1\\rangle = \\sqrt{\\frac{j_1}{J}}\\,|j_1, j_1 - 1\\rangle|j_2 j_2\\rangle + \\sqrt{\\frac{j_2}{J}}\\,|j_1 j_1\\rangle|j_2, j_2 - 1\\rangle, \\qquad J = j_1 + j_2.$$

The other state with the same $M$, $|J - 1, J - 1\\rangle$, must be orthogonal to it, so its probabilities are swapped: $\\frac{j_2}{J}$ and $\\frac{j_1}{J}$.

> **Watch out.** Lowering $|j\\, j\\rangle$ gives $\\sqrt{2j}\\,\\hbar$, so the weights go as $j_1$ and $j_2$, not as $j_1^{2}$ and $j_2^{2}$.`,
    `最高的态 $|j_1 + j_2, j_1 + j_2\\rangle = |j_1 j_1\\rangle|j_2 j_2\\rangle$ 是单一的乘积——**伸展**态。作用 $J_- = J_{1-} + J_{2-}$，其中 $J_-|j m\\rangle = \\hbar\\sqrt{j(j + 1) - m(m - 1)}\\,|j, m - 1\\rangle$，得到下一级的态：

$$|J, J - 1\\rangle = \\sqrt{\\frac{j_1}{J}}\\,|j_1, j_1 - 1\\rangle|j_2 j_2\\rangle + \\sqrt{\\frac{j_2}{J}}\\,|j_1 j_1\\rangle|j_2, j_2 - 1\\rangle, \\qquad J = j_1 + j_2.$$

同一 $M$ 的另一个态 $|J - 1, J - 1\\rangle$ 必须与它正交，所以概率互换：$\\frac{j_2}{J}$ 和 $\\frac{j_1}{J}$。

> **注意。** 降低 $|j\\, j\\rangle$ 得到 $\\sqrt{2j}\\,\\hbar$，所以权重按 $j_1$ 和 $j_2$ 分配，不是按 $j_1^{2}$ 和 $j_2^{2}$。`,
  ),
  stretchCases,
  ([j1, j2, top]) => {
    const J = j1 + j2;
    const P = top ? j1 / J : j2 / J;
    const c = clebsch(j1, j1 - 1, j2, j2, top ? J : J - 1);
    const Jq = top ? J : J - 1;
    return {
      prompt: t(
        `Angular momenta $j_1 = ${half(j1)}$ and $j_2 = ${half(j2)}$ are in the coupled state $${ket(Jq, J - 1)}$. What is the probability that a measurement finds $m_1 = ${half(j1 - 1)}$?`,
        `角动量 $j_1 = ${half(j1)}$ 与 $j_2 = ${half(j2)}$ 处于耦合态 $${ket(Jq, J - 1)}$。测量得到 $m_1 = ${half(j1 - 1)}$ 的概率是多少？`,
      ),
      answer: P,
      unit: "",
      mistakes: [
        miss(
          top ? j2 / J : j1 / J,
          top
            ? "In the top multiplet the weight of lowering j₁ is j₁/J."
            : "This state is orthogonal to |J, J − 1⟩, so the weights are swapped.",
          top ? "在最高多重态中，降低 j₁ 的权重是 j₁/J。" : "这个态与 |J, J − 1⟩ 正交，所以权重互换。",
        ),
        miss(
          top ? (j1 * j1) / (j1 * j1 + j2 * j2) : (j2 * j2) / (j1 * j1 + j2 * j2),
          "Lowering |j j⟩ gives √(2j)ħ: the weights go as j, not j².",
          "降低 |j j⟩ 得到 √(2j)ħ：权重按 j 分配，不是 j²。",
        ),
        miss(0.5, "The two terms are not equally weighted unless j₁ = j₂.", "除非 j₁ = j₂，两项的权重并不相等。"),
      ],
      reason: t(
        `${top ? `Lowering the stretched state gives weights $\\frac{j_1}{J}$ and $\\frac{j_2}{J}$ with $J = ${half(J)}$; the term with $m_1 = ${half(j1 - 1)}$ has` : `This state is orthogonal to $${ket(J, J - 1)}$, so the weights are swapped; the term with $m_1 = ${half(j1 - 1)}$ has`}

$$P = ${top ? `\\frac{${half(j1)}}{${half(J)}}` : `\\frac{${half(j2)}}{${half(J)}}`} \\approx ${sh(P)}.$$`,
        `${top ? `降低伸展态得到权重 $\\frac{j_1}{J}$ 和 $\\frac{j_2}{J}$，$J = ${half(J)}$；$m_1 = ${half(j1 - 1)}$ 那一项的概率为` : `这个态与 $${ket(J, J - 1)}$ 正交，所以权重互换；$m_1 = ${half(j1 - 1)}$ 那一项的概率为`}

$$P = ${top ? `\\frac{${half(j1)}}{${half(J)}}` : `\\frac{${half(j2)}}{${half(J)}}`} \\approx ${sh(P)}.$$`,
      ),
      check: t(
        `The Clebsch–Gordan coefficient is $${sh(c)}$, whose square is $${sh(c * c)}$. ✓`,
        `克莱布什–戈尔丹系数为 $${sh(c)}$，其平方为 $${sh(c * c)}$。✓`,
      ),
    };
  },
);

/** clebschGordanCoefficients teaches the Clebsch–Gordan coefficients: probabilities of J in product states, the projection theorem and the states below the stretched one. */
export const clebschGordanCoefficients: TopicDef = {
  id: "clebsch-gordan-coefficients",
  title: t("Clebsch–Gordan Coefficients", "克莱布什–戈尔丹系数"),
  summary: t(
    "Use Clebsch–Gordan coefficients to find the probability of each total J in a product state, the mean of one part in a coupled state, and the states one step below the stretched state.",
    "用克莱布什–戈尔丹系数求乘积态中各总 J 的概率、耦合态中一部分的平均值，以及伸展态下一级的态。",
  ),
  strand: "modern",
  prerequisites: ["addition-of-angular-momenta"],
  encompasses: [],
  intro: t(
    `Adding angular momenta tells you which totals are possible. The Clebsch–Gordan coefficients tell you how the coupled states are built from the separate ones, and so how likely each result is.

Tables of them fill pages, but they follow from a few rules: lower the top state step by step, and make states of the same $M$ orthogonal.

In this lesson you read probabilities from the coefficients, find the mean of one part with the projection theorem, and build the states below the stretched one.`,
    `角动量相加告诉你可能有哪些总角动量。克莱布什–戈尔丹系数告诉你耦合态怎样由各自的态组成，从而告诉你每个结果的可能性有多大。

这些系数的表格占满好几页，但都来自几条规则：一级一级地降低最高的态，并使 $M$ 相同的态相互正交。

这节课从系数中读出概率，用投影定理求一部分的平均值，并构造伸展态以下的态。`,
  ),
  knowledgePoints: [productKP, projectionKP, stretchKP],
};

// Spherical harmonics and angular distributions

const ylmIntro = t(
  `The angular part of every central-force state is a **spherical harmonic**

$$Y_l^m(\\theta, \\phi) \\propto P_l^m(\\cos\\theta)\\,e^{im\\phi}, \\qquad P_l^m(u) = (1 - u^{2})^{m/2}\\frac{d^{m}P_l(u)}{du^{m}},$$

with $P_0 = 1$, $P_1 = u$, $P_2 = \\tfrac{1}{2}(3u^{2} - 1)$, $P_3 = \\tfrac{1}{2}(5u^{3} - 3u)$, and $m$ taken as $|m|$. The probability of finding the particle in a direction is $|Y_l^m|^{2}\\,d\\Omega$. It does not depend on $\\phi$, so every angular distribution is symmetric about the $z$-axis and is a function of $\\theta$ alone, with $d\\Omega = 2\\pi\\,d(\\cos\\theta)$ after integrating over $\\phi$.`,
  `每个中心力场态的角向部分都是**球谐函数**

$$Y_l^m(\\theta, \\phi) \\propto P_l^m(\\cos\\theta)\\,e^{im\\phi}, \\qquad P_l^m(u) = (1 - u^{2})^{m/2}\\frac{d^{m}P_l(u)}{du^{m}},$$

其中 $P_0 = 1$，$P_1 = u$，$P_2 = \\tfrac{1}{2}(3u^{2} - 1)$，$P_3 = \\tfrac{1}{2}(5u^{3} - 3u)$，$m$ 取 $|m|$。在某方向上找到粒子的概率是 $|Y_l^m|^{2}\\,d\\Omega$。它与 $\\phi$ 无关，所以每个角分布都关于 $z$ 轴对称，只是 $\\theta$ 的函数；对 $\\phi$ 积分后 $d\\Omega = 2\\pi\\,d(\\cos\\theta)$。`,
);

/** legendre is the coefficient list of the Legendre polynomial Pₗ, lowest power first. */
const legendre = (l: number): number[] => {
  let a = [1];
  let b = [0, 1];
  if (l === 0) return a;
  for (let n = 1; n < l; n++) {
    const c = new Array(n + 2).fill(0) as number[];
    for (let i = 0; i < b.length; i++) c[i + 1] = (c[i + 1] ?? 0) + ((2 * n + 1) * (b[i] ?? 0)) / (n + 1);
    for (let i = 0; i < a.length; i++) c[i] = (c[i] ?? 0) - (n * (a[i] ?? 0)) / (n + 1);
    a = b;
    b = c;
  }
  return b;
};

/** derive differentiates a polynomial m times. */
const derive = (p: readonly number[], m: number): number[] => {
  let q = [...p];
  for (let k = 0; k < m; k++) q = q.slice(1).map((c, i) => c * (i + 1));
  return q;
};

/** poly evaluates a polynomial at u. */
const poly = (p: readonly number[], u: number): number => p.reduceRight((s, c) => s * u + c, 0);

/** weight is |Yₗᵐ|² as a function of u = cos θ, unnormalized. */
const weight = (l: number, m: number) => {
  const d = derive(legendre(l), m);
  return (u: number): number => (1 - u * u) ** m * poly(d, u) ** 2;
};

/** coneCases are l, m and the cone's half-angle in degrees. */
const coneCases: readonly (readonly [number, number, number])[] = [
  [0, 0, 30],
  [1, 0, 30],
  [1, 1, 45],
  [1, 0, 60],
  [2, 0, 30],
  [1, 1, 60],
  [2, 1, 45],
  [2, 2, 60],
  [2, 0, 45],
  [1, 0, 20],
  [2, 1, 30],
  [0, 0, 60],
];

/** ylmSq writes |Yₗᵐ|² for l ≤ 2 as a polynomial in u = cos θ, up to a constant. */
const ylmSq = (l: number, m: number): string =>
  m === 0 ? (["1", "u^{2}", "(3u^{2} - 1)^{2}"][l] ?? "") : m === 1 ? (l === 1 ? "1 - u^{2}" : "u^{2}(1 - u^{2})") : "(1 - u^{2})^{2}";

const coneKP = quantityKP(
  "probability-within-a-cone",
  t("The probability within a cone", "圆锥内的概率"),
  both(
    ylmIntro,
    `The probability of finding the particle within an angle $\\alpha$ of the $+z$ axis is

$$P = \\frac{\\int_{\\cos\\alpha}^{1}|P_l^m(u)|^{2}\\,du}{\\int_{-1}^{1}|P_l^m(u)|^{2}\\,du}.$$

For $Y_0^0$ it is $\\frac{1 - \\cos\\alpha}{2}$, the cone's share of the sphere; for $Y_1^0 \\propto \\cos\\theta$ it is $\\frac{1 - \\cos^{3}\\alpha}{2}$, larger because the state crowds toward the poles; for $Y_1^{\\pm1} \\propto \\sin\\theta$ it is smaller, $\\frac{1}{2} - \\frac{3}{4}\\cos\\alpha + \\frac{1}{4}\\cos^{3}\\alpha$.

> **Watch out.** Integrate over $u = \\cos\\theta$, not over $\\theta$: the solid angle carries a $\\sin\\theta$.`,
    `在 $+z$ 轴 $\\alpha$ 角以内找到粒子的概率为

$$P = \\frac{\\int_{\\cos\\alpha}^{1}|P_l^m(u)|^{2}\\,du}{\\int_{-1}^{1}|P_l^m(u)|^{2}\\,du}.$$

对 $Y_0^0$，它是 $\\frac{1 - \\cos\\alpha}{2}$，即圆锥占球面的份额；对 $Y_1^0 \\propto \\cos\\theta$，它是 $\\frac{1 - \\cos^{3}\\alpha}{2}$，更大，因为这个态挤向两极；对 $Y_1^{\\pm1} \\propto \\sin\\theta$，它更小，为 $\\frac{1}{2} - \\frac{3}{4}\\cos\\alpha + \\frac{1}{4}\\cos^{3}\\alpha$。

> **注意。** 对 $u = \\cos\\theta$ 积分，不是对 $\\theta$：立体角带有 $\\sin\\theta$。`,
  ),
  coneCases,
  ([l, m, a]) => {
    const w = weight(l, m);
    const ca = Math.cos(a * DEG);
    const P = simpson(w, ca, 1) / simpson(w, -1, 1);
    const wt = (th: number) => w(Math.cos(th));
    const Pth = simpson(wt, 0, a * DEG) / simpson(wt, 0, Math.PI);
    return {
      prompt: t(
        `A particle is in a state with angular part $Y_${l}^{${m}}$. What is the probability of finding it within $${a}^{\\circ}$ of the $+z$ axis?`,
        `粒子处于角向部分为 $Y_${l}^{${m}}$ 的态。在 $+z$ 轴 $${a}^{\\circ}$ 以内找到它的概率是多少？`,
      ),
      answer: P,
      unit: "",
      mistakes: [
        miss((1 - ca) / 2, "That is the cone's share of the sphere; weight it by |Y|².", "那是圆锥占球面的份额；要用 |Y|² 加权。"),
        miss(Pth, "Integrate over cos θ: the solid angle carries sin θ.", "对 cos θ 积分：立体角带有 sin θ。"),
        miss(2 * P, "Only the cone around +z, not the one around −z as well.", "只算 +z 周围的圆锥，不算 −z 周围的。"),
      ],
      reason: t(
        `$|Y_${l}^{${m}}|^{2} \\propto ${ylmSq(l, m)}$ with $u = \\cos\\theta$, and $\\cos ${a}^{\\circ} = ${sh(ca)}$.

$$P = \\frac{\\int_{${sh(ca)}}^{1}|Y|^{2}du}{\\int_{-1}^{1}|Y|^{2}du} \\approx ${sh(P)}.$$`,
        `$|Y_${l}^{${m}}|^{2} \\propto ${ylmSq(l, m)}$，$u = \\cos\\theta$，$\\cos ${a}^{\\circ} = ${sh(ca)}$。

$$P = \\frac{\\int_{${sh(ca)}}^{1}|Y|^{2}du}{\\int_{-1}^{1}|Y|^{2}du} \\approx ${sh(P)}.$$`,
      ),
      check: t(
        `An even spread would give $\\frac{1 - \\cos\\alpha}{2} = ${sh((1 - ca) / 2)}$; this state ${P > (1 - ca) / 2 ? "crowds toward the poles, so it gives more" : "crowds toward the equator, so it gives less"}. ✓`,
        `均匀分布给出 $\\frac{1 - \\cos\\alpha}{2} = ${sh((1 - ca) / 2)}$；这个态${P > (1 - ca) / 2 ? "挤向两极，所以更大" : "挤向赤道，所以更小"}。✓`,
      ),
    };
  },
);

/** cosCases are l and m. */
const cosCases: readonly (readonly [number, number])[] = [
  [1, 0],
  [1, 1],
  [2, 0],
  [2, 1],
  [2, 2],
  [3, 0],
  [3, 1],
  [3, 2],
  [3, 3],
  [4, 0],
  [4, 2],
  [4, 4],
];

const cosKP = quantityKP(
  "mean-cos-squared-in-a-state",
  t("The mean of cos²θ in a state", "态中 cos²θ 的平均值"),
  both(
    ylmIntro,
    `How strongly a state is aligned with the $z$-axis is measured by $\\langle\\cos^{2}\\theta\\rangle$: $1$ for a state along the axis, $0$ in the equatorial plane, $\\frac{1}{3}$ for an even spread. Since $\\langle L_z^{2}\\rangle = m^{2}\\hbar^{2}$ and $\\langle L^{2}\\rangle = l(l + 1)\\hbar^{2}$ are fixed, it has a closed form:

$$\\langle\\cos^{2}\\theta\\rangle = \\frac{1}{3} + \\frac{2}{3}\\,\\frac{l(l + 1) - 3m^{2}}{(2l - 1)(2l + 3)}.$$

States with $m = 0$ lean toward the poles; states with $|m| = l$ lie near the equator, more so the larger $l$ — the classical limit of an orbit in the $xy$-plane.

> **Watch out.** The term subtracted is $3m^{2}$, not $m^{2}$; check with $Y_1^0$, which gives $\\frac{3}{5}$.`,
    `一个态与 $z$ 轴对齐的程度用 $\\langle\\cos^{2}\\theta\\rangle$ 衡量：沿轴的态为 $1$，在赤道面内为 $0$，均匀分布为 $\\frac{1}{3}$。由于 $\\langle L_z^{2}\\rangle = m^{2}\\hbar^{2}$ 和 $\\langle L^{2}\\rangle = l(l + 1)\\hbar^{2}$ 是确定的，它有闭合形式：

$$\\langle\\cos^{2}\\theta\\rangle = \\frac{1}{3} + \\frac{2}{3}\\,\\frac{l(l + 1) - 3m^{2}}{(2l - 1)(2l + 3)}.$$

$m = 0$ 的态偏向两极；$|m| = l$ 的态靠近赤道，$l$ 越大越明显——这是 $xy$ 平面内轨道的经典极限。

> **注意。** 减去的是 $3m^{2}$，不是 $m^{2}$；用 $Y_1^0$ 检验，它给出 $\\frac{3}{5}$。`,
  ),
  cosCases,
  ([l, m]) => {
    const x = 1 / 3 + ((2 / 3) * (l * (l + 1) - 3 * m * m)) / ((2 * l - 1) * (2 * l + 3));
    const w = weight(l, m);
    const direct = simpson((u) => u * u * w(u), -1, 1) / simpson(w, -1, 1);
    return {
      prompt: t(
        `A particle is in a state with angular part $Y_${l}^{${m}}$. What is $\\langle\\cos^{2}\\theta\\rangle$?`,
        `粒子处于角向部分为 $Y_${l}^{${m}}$ 的态。$\\langle\\cos^{2}\\theta\\rangle$ 是多少？`,
      ),
      answer: x,
      unit: "",
      mistakes: [
        miss(1 / 3, "Only an even spread gives ⅓; this state is aligned.", "只有均匀分布给出 ⅓；这个态有取向。"),
        miss(1 / 3 + ((2 / 3) * (l * (l + 1) - m * m)) / ((2 * l - 1) * (2 * l + 3)), "Subtract 3m², not m².", "要减去 3m²，不是 m²。"),
        miss((m * m) / (l * (l + 1)), "m²/l(l + 1) is ⟨L_z²⟩/⟨L²⟩, not ⟨cos²θ⟩.", "m²/l(l + 1) 是 ⟨L_z²⟩/⟨L²⟩，不是 ⟨cos²θ⟩。"),
      ],
      reason: t(
        `$l(l + 1) = ${l * (l + 1)}$, $3m^{2} = ${3 * m * m}$, $(2l - 1)(2l + 3) = ${(2 * l - 1) * (2 * l + 3)}$.

$$\\langle\\cos^{2}\\theta\\rangle = \\frac{1}{3} + \\frac{2}{3} \\times \\frac{${l * (l + 1) - 3 * m * m}}{${(2 * l - 1) * (2 * l + 3)}} \\approx ${sh(x)}.$$`,
        `$l(l + 1) = ${l * (l + 1)}$，$3m^{2} = ${3 * m * m}$，$(2l - 1)(2l + 3) = ${(2 * l - 1) * (2 * l + 3)}$。

$$\\langle\\cos^{2}\\theta\\rangle = \\frac{1}{3} + \\frac{2}{3} \\times \\frac{${l * (l + 1) - 3 * m * m}}{${(2 * l - 1) * (2 * l + 3)}} \\approx ${sh(x)}.$$`,
      ),
      check: t(
        `Integrating $u^{2}|P_${l}^${m}(u)|^{2}$ directly gives $${sh(direct)}$ too. ✓`,
        `直接对 $u^{2}|P_${l}^${m}(u)|^{2}$ 积分同样得到 $${sh(direct)}$。✓`,
      ),
    };
  },
);

/** nodeCases are l and m with l − m ≥ 2, so that the state has a nodal cone. */
const nodeCases: readonly (readonly [number, number])[] = [
  [2, 0],
  [3, 0],
  [3, 1],
  [4, 0],
  [4, 1],
  [4, 2],
  [5, 0],
  [5, 1],
  [5, 2],
  [5, 3],
  [6, 0],
  [6, 2],
];

/** roots finds the roots of a polynomial in (0, 1], largest first, by scanning and bisection. */
const roots01 = (p: readonly number[]): number[] => {
  const out: number[] = [];
  const n = 4000;
  for (let i = n; i > 0; i--) {
    let a = (i - 1) / n;
    let b = i / n;
    if (poly(p, a) * poly(p, b) > 0) continue;
    for (let k = 0; k < 60; k++) {
      const c = (a + b) / 2;
      if (poly(p, a) * poly(p, c) <= 0) b = c;
      else a = c;
    }
    if (a > 1e-6) out.push((a + b) / 2);
  }
  return out;
};

const nodeKP = quantityKP(
  "angle-of-the-first-nodal-cone",
  t("The angle of the first nodal cone", "第一个节锥的角度"),
  both(
    ylmIntro,
    `$Y_l^m$ vanishes where $P_l^m(\\cos\\theta) = 0$. Apart from the poles, that is where $\\frac{d^{m}P_l}{du^{m}} = 0$, a polynomial of degree $l - m$ with $l - m$ real roots in $(-1, 1)$. Each root is a **nodal cone** about the $z$-axis, a direction in which the particle is never found; a root at $u = 0$ is the equatorial plane. Together with the $m$ nodal planes of the real combinations in $\\phi$, there are $l$ angular nodes in all.

For $Y_2^0$, $3u^{2} - 1 = 0$ gives $\\theta = 54.7^{\\circ}$, the "magic angle" of NMR.

> **Watch out.** For $m > 0$ find the roots of the $m$th derivative of $P_l$, not of $P_l$ itself.`,
    `$Y_l^m$ 在 $P_l^m(\\cos\\theta) = 0$ 处为零。除两极外，就是 $\\frac{d^{m}P_l}{du^{m}} = 0$ 处，这是一个 $l - m$ 次多项式，在 $(-1, 1)$ 内有 $l - m$ 个实根。每个根是绕 $z$ 轴的一个**节锥**，粒子永远不会在这个方向上被找到；$u = 0$ 的根是赤道面。加上 $\\phi$ 的实组合的 $m$ 个节面，共有 $l$ 个角向节点。

对 $Y_2^0$，$3u^{2} - 1 = 0$ 给出 $\\theta = 54.7^{\\circ}$，即核磁共振中的"魔角"。

> **注意。** $m > 0$ 时求的是 $P_l$ 的 $m$ 阶导数的根，不是 $P_l$ 本身的根。`,
  ),
  nodeCases,
  ([l, m]) => {
    const r = roots01(derive(legendre(l), m));
    const th = Math.acos(r[0] ?? 0) / DEG;
    const r0 = roots01(legendre(l));
    return {
      prompt: t(
        `At what angle from the $+z$ axis is the nodal cone of $Y_${l}^{${m}}$ nearest that axis?`,
        `$Y_${l}^{${m}}$ 离 $+z$ 轴最近的节锥与 $+z$ 轴成多大角度？`,
      ),
      answer: th,
      unit: "°",
      mistakes: [
        miss(90 - th, "Measure θ from the z-axis, not from the equator.", "θ 从 z 轴量起，不是从赤道。"),
        ...(m > 0
          ? [miss(Math.acos(r0[0] ?? 0) / DEG, "For m > 0 use the roots of the mth derivative of P_l.", "m > 0 时用 P_l 的 m 阶导数的根。")]
          : []),
        ...(r.length > 1
          ? [
              miss(
                Math.acos(r[1] ?? 0) / DEG,
                "That is a cone farther from the axis; the nearest has the largest cos θ.",
                "那是离轴更远的锥；最近的锥 cos θ 最大。",
              ),
            ]
          : []),
        miss(Math.acos(r[0] ?? 0), "Give the angle in degrees.", "角度用度表示。"),
      ],
      reason: t(
        `The nodes are the roots of $\\frac{d^{${m}}P_${l}}{du^{${m}}}$. Its largest root is $u = \\cos\\theta \\approx ${sh(r[0] ?? 0, 4)}$, so

$$\\theta = \\arccos ${sh(r[0] ?? 0, 4)} \\approx ${qv(th, "°")}.$$`,
        `节点是 $\\frac{d^{${m}}P_${l}}{du^{${m}}}$ 的根。它最大的根是 $u = \\cos\\theta \\approx ${sh(r[0] ?? 0, 4)}$，所以

$$\\theta = \\arccos ${sh(r[0] ?? 0, 4)} \\approx ${qv(th, "°")}.$$`,
      ),
      check: t(
        `$Y_${l}^{${m}}$ has $l - m = ${l - m}$ nodal cones (or plane), symmetric about the equator; this one is the nearest to $+z$. ✓`,
        `$Y_${l}^{${m}}$ 有 $l - m = ${l - m}$ 个节锥（或节面），关于赤道对称；这是离 $+z$ 最近的一个。✓`,
      ),
    };
  },
);

/** sphericalHarmonicsAndAngularDistributions teaches the angular distributions of the spherical harmonics: cones, alignment and nodal cones. */
export const sphericalHarmonicsAndAngularDistributions: TopicDef = {
  id: "spherical-harmonics-and-angular-distributions",
  title: t("Spherical Harmonics and Angular Distributions", "球谐函数与角分布"),
  summary: t(
    "Read the angular distribution |Yₗᵐ|²: the probability within a cone about the z-axis, the alignment ⟨cos²θ⟩, and the angles of the nodal cones.",
    "读出角分布 |Yₗᵐ|²：绕 z 轴圆锥内的概率、取向程度 ⟨cos²θ⟩，以及节锥的角度。",
  ),
  strand: "modern",
  prerequisites: ["orbital-angular-momentum"],
  encompasses: [],
  intro: t(
    `The shapes of orbitals in chemistry books are pictures of spherical harmonics. They say where around the nucleus an electron is likely to be, whatever its distance.

Those pictures carry numbers: how much of the probability lies near the axis, how aligned the state is, and at which angles it vanishes.

In this lesson you integrate $|Y_l^m|^{2}$ over cones, compute the alignment $\\langle\\cos^{2}\\theta\\rangle$, and locate nodal cones.`,
    `化学书中轨道的形状就是球谐函数的图。它们说明电子在原子核周围哪个方向上可能出现，而与距离无关。

这些图背后有数字：多少概率位于轴附近，态的取向程度如何，在哪些角度上它为零。

这节课在圆锥上对 $|Y_l^m|^{2}$ 积分，计算取向程度 $\\langle\\cos^{2}\\theta\\rangle$，并确定节锥的位置。`,
  ),
  knowledgePoints: [coneKP, cosKP, nodeKP],
};

// Variational estimates with simple trial functions

const trialIntro = t(
  `For any normalized trial function, $\\langle H\\rangle \\ge E_0$. Choose a family of trials with a parameter, compute $E(a) = \\langle T\\rangle + \\langle V\\rangle$, and minimize over $a$: the minimum is the best upper bound the family can give. With the Gaussian $\\psi = \\left(\\frac{2a}{\\pi}\\right)^{1/4}e^{-ax^{2}}$,

$$\\langle T\\rangle = \\frac{\\hbar^{2}a}{2m}, \\qquad \\langle |x|\\rangle = \\frac{1}{\\sqrt{2\\pi a}}, \\qquad \\langle x^{2}\\rangle = \\frac{1}{4a}, \\qquad \\langle x^{4}\\rangle = \\frac{3}{16a^{2}}.$$

The kinetic term grows with $a$ (a narrower packet) and the potential term shrinks; the balance sets the estimate. For an electron $\\frac{\\hbar^{2}}{2m_e} = 0.0381\\ \\mathrm{eV \\cdot nm^{2}}$.`,
  `对任何归一化的试探函数，$\\langle H\\rangle \\ge E_0$。选一族带参数的试探函数，计算 $E(a) = \\langle T\\rangle + \\langle V\\rangle$，再对 $a$ 求最小值：最小值就是这族函数能给出的最佳上界。用高斯函数 $\\psi = \\left(\\frac{2a}{\\pi}\\right)^{1/4}e^{-ax^{2}}$，

$$\\langle T\\rangle = \\frac{\\hbar^{2}a}{2m}, \\qquad \\langle |x|\\rangle = \\frac{1}{\\sqrt{2\\pi a}}, \\qquad \\langle x^{2}\\rangle = \\frac{1}{4a}, \\qquad \\langle x^{4}\\rangle = \\frac{3}{16a^{2}}.$$

动能项随 $a$ 增大（波包更窄），势能项随之减小；两者的平衡决定估计值。对电子 $\\frac{\\hbar^{2}}{2m_e} = 0.0381\\ \\mathrm{eV \\cdot nm^{2}}$。`,
);

/** vCases are the slope F of the V-shaped well V = F|x| in eV/nm. */
const vCases: readonly number[] = [1, 2, 5, 10, 0.5, 3, 20, 0.2, 8, 1.5, 50, 4];

const vShapeKP = quantityKP(
  "gaussian-trial-for-a-v-shaped-well",
  t("A Gaussian trial for a V-shaped well", "V 形势阱的高斯试探函数"),
  both(
    trialIntro,
    `For $V = F|x|$, with $A = \\frac{\\hbar^{2}}{2m}$,

$$E(a) = Aa + \\frac{F}{\\sqrt{2\\pi a}}.$$

Setting $\\frac{dE}{da} = 0$ gives $a^{3/2} = \\frac{F}{2A\\sqrt{2\\pi}}$, and at the minimum the potential term is twice the kinetic, so

$$E_{\\min} = 3Aa = 3A^{1/3}\\left(\\frac{F}{2\\sqrt{2\\pi}}\\right)^{2/3} \\approx 1.0242\\,(AF^{2})^{1/3},$$

within $0.6\\%$ of the exact $1.0188\\,(AF^{2})^{1/3}$, set by a zero of the Airy function.

> **Watch out.** At the minimum $\\langle V\\rangle = 2\\langle T\\rangle$ for $V \\propto |x|$; do not add $Aa$ and $\\frac{F}{\\sqrt{2\\pi a}}$ at some other $a$.`,
    `对 $V = F|x|$，令 $A = \\frac{\\hbar^{2}}{2m}$，

$$E(a) = Aa + \\frac{F}{\\sqrt{2\\pi a}}.$$

令 $\\frac{dE}{da} = 0$ 得 $a^{3/2} = \\frac{F}{2A\\sqrt{2\\pi}}$；在最小值处势能项是动能项的两倍，所以

$$E_{\\min} = 3Aa = 3A^{1/3}\\left(\\frac{F}{2\\sqrt{2\\pi}}\\right)^{2/3} \\approx 1.0242\\,(AF^{2})^{1/3},$$

与由艾里函数零点给出的精确值 $1.0188\\,(AF^{2})^{1/3}$ 相差不到 $0.6\\%$。

> **注意。** 对 $V \\propto |x|$，最小值处 $\\langle V\\rangle = 2\\langle T\\rangle$；不要在别的 $a$ 处把 $Aa$ 和 $\\frac{F}{\\sqrt{2\\pi a}}$ 相加。`,
  ),
  vCases,
  (F) => {
    const a = (F / (2 * H2M * Math.sqrt(2 * Math.PI))) ** (2 / 3);
    const E = 3 * H2M * a;
    return {
      prompt: t(
        `An electron is held in the V-shaped well $V = F|x|$ with $F = ${F}\\ \\mathrm{eV/nm}$. Using the Gaussian trial $e^{-ax^{2}}$, what is the best upper bound on its ground-state energy? ($\\frac{\\hbar^{2}}{2m_e} = 0.0381\\ \\mathrm{eV \\cdot nm^{2}}$)`,
        `电子处于 V 形势阱 $V = F|x|$ 中，$F = ${F}\\ \\mathrm{eV/nm}$。用高斯试探函数 $e^{-ax^{2}}$，它的基态能量的最佳上界是多少？（$\\frac{\\hbar^{2}}{2m_e} = 0.0381\\ \\mathrm{eV \\cdot nm^{2}}$）`,
      ),
      answer: E,
      unit: "eV",
      mistakes: [
        miss(H2M * a, "That is only ⟨T⟩; at the minimum ⟨V⟩ = 2⟨T⟩, so E = 3Aa.", "那只是 ⟨T⟩；最小值处 ⟨V⟩ = 2⟨T⟩，所以 E = 3Aa。"),
        miss(
          1.0188 * (H2M * F * F) ** (1 / 3),
          "That is the exact energy; the Gaussian gives a slightly higher bound.",
          "那是精确能量；高斯函数给出略高的上界。",
        ),
        miss(2 * H2M * a, "At the minimum E = ⟨T⟩ + ⟨V⟩ = Aa + 2Aa.", "最小值处 E = ⟨T⟩ + ⟨V⟩ = Aa + 2Aa。"),
      ],
      reason: t(
        `$a^{3/2} = \\frac{${F}}{2 \\times 0.0381 \\times \\sqrt{2\\pi}}$, so $a \\approx ${sh(a)}\\ \\mathrm{nm^{-2}}$ and

$$E_{\\min} = 3Aa = 3 \\times 0.0381 \\times ${sh(a)} \\approx ${qv(E, "eV")}.$$`,
        `$a^{3/2} = \\frac{${F}}{2 \\times 0.0381 \\times \\sqrt{2\\pi}}$，所以 $a \\approx ${sh(a)}\\ \\mathrm{nm^{-2}}$，

$$E_{\\min} = 3Aa = 3 \\times 0.0381 \\times ${sh(a)} \\approx ${qv(E, "eV")}.$$`,
      ),
      check: t(
        `The exact ground state is $1.0188\\,(AF^{2})^{1/3} \\approx ${sh(1.0188 * (H2M * F * F) ** (1 / 3))}\\ \\mathrm{eV}$, just below the bound, as it must be. ✓`,
        `精确的基态为 $1.0188\\,(AF^{2})^{1/3} \\approx ${sh(1.0188 * (H2M * F * F) ** (1 / 3))}\\ \\mathrm{eV}$，正好略低于上界，理应如此。✓`,
      ),
    };
  },
);

/** quarticCases are the strength λ of V = λx⁴ in eV/nm⁴. */
const quarticCases: readonly number[] = [1, 10, 0.1, 5, 100, 0.5, 2, 50, 20, 0.2, 1000, 3];

const quarticKP = quantityKP(
  "gaussian-trial-for-a-quartic-well",
  t("A Gaussian trial for a quartic well", "四次势阱的高斯试探函数"),
  both(
    trialIntro,
    `For $V = \\lambda x^{4}$,

$$E(a) = Aa + \\frac{3\\lambda}{16a^{2}}.$$

Setting $\\frac{dE}{da} = 0$ gives $a^{3} = \\frac{3\\lambda}{8A}$, and at the minimum the potential term is half the kinetic, so

$$E_{\\min} = \\tfrac{3}{2}Aa = \\tfrac{3}{2}A^{2/3}\\left(\\frac{3\\lambda}{8}\\right)^{1/3} \\approx 1.0817\\,(A^{2}\\lambda)^{1/3},$$

about $2\\%$ above the exact $1.0604\\,(A^{2}\\lambda)^{1/3}$. Perturbation theory cannot do this problem at all — there is no small parameter — but the variational method handles it in a few lines.

> **Watch out.** $\\langle x^{4}\\rangle = \\frac{3}{16a^{2}}$, not $\\langle x^{2}\\rangle^{2} = \\frac{1}{16a^{2}}$.`,
    `对 $V = \\lambda x^{4}$，

$$E(a) = Aa + \\frac{3\\lambda}{16a^{2}}.$$

令 $\\frac{dE}{da} = 0$ 得 $a^{3} = \\frac{3\\lambda}{8A}$；在最小值处势能项是动能项的一半，所以

$$E_{\\min} = \\tfrac{3}{2}Aa = \\tfrac{3}{2}A^{2/3}\\left(\\frac{3\\lambda}{8}\\right)^{1/3} \\approx 1.0817\\,(A^{2}\\lambda)^{1/3},$$

比精确值 $1.0604\\,(A^{2}\\lambda)^{1/3}$ 高约 $2\\%$。微扰论完全无法处理这个问题——没有小参数——而变分法几行就能解决。

> **注意。** $\\langle x^{4}\\rangle = \\frac{3}{16a^{2}}$，不是 $\\langle x^{2}\\rangle^{2} = \\frac{1}{16a^{2}}$。`,
  ),
  quarticCases,
  (lam) => {
    const a = Math.cbrt((3 * lam) / (8 * H2M));
    const E = 1.5 * H2M * a;
    const aw = Math.cbrt(lam / (8 * H2M));
    return {
      prompt: t(
        `An electron moves in the quartic well $V = \\lambda x^{4}$ with $\\lambda = ${lam}\\ \\mathrm{eV/nm^{4}}$. Using the Gaussian trial $e^{-ax^{2}}$, what is the best upper bound on its ground-state energy? ($\\frac{\\hbar^{2}}{2m_e} = 0.0381\\ \\mathrm{eV \\cdot nm^{2}}$)`,
        `电子在四次势阱 $V = \\lambda x^{4}$ 中运动，$\\lambda = ${lam}\\ \\mathrm{eV/nm^{4}}$。用高斯试探函数 $e^{-ax^{2}}$，它的基态能量的最佳上界是多少？（$\\frac{\\hbar^{2}}{2m_e} = 0.0381\\ \\mathrm{eV \\cdot nm^{2}}$）`,
      ),
      answer: E,
      unit: "eV",
      mistakes: [
        miss(1.5 * H2M * aw, "⟨x⁴⟩ = 3/16a², not (1/4a)².", "⟨x⁴⟩ = 3/16a²，不是 (1/4a)²。"),
        miss(H2M * a, "That is only ⟨T⟩; add ⟨V⟩ = ½⟨T⟩.", "那只是 ⟨T⟩；还要加 ⟨V⟩ = ½⟨T⟩。"),
        miss(
          1.0604 * Math.cbrt(H2M * H2M * lam),
          "That is the exact energy; the Gaussian gives a slightly higher bound.",
          "那是精确能量；高斯函数给出略高的上界。",
        ),
      ],
      reason: t(
        `$a^{3} = \\frac{3 \\times ${lam}}{8 \\times 0.0381}$, so $a \\approx ${sh(a)}\\ \\mathrm{nm^{-2}}$ and

$$E_{\\min} = \\tfrac{3}{2}Aa = 1.5 \\times 0.0381 \\times ${sh(a)} \\approx ${qv(E, "eV")}.$$`,
        `$a^{3} = \\frac{3 \\times ${lam}}{8 \\times 0.0381}$，所以 $a \\approx ${sh(a)}\\ \\mathrm{nm^{-2}}$，

$$E_{\\min} = \\tfrac{3}{2}Aa = 1.5 \\times 0.0381 \\times ${sh(a)} \\approx ${qv(E, "eV")}.$$`,
      ),
      check: t(
        `The exact ground state is $1.0604\\,(A^{2}\\lambda)^{1/3} \\approx ${sh(1.0604 * Math.cbrt(H2M * H2M * lam))}\\ \\mathrm{eV}$, just below. ✓`,
        `精确的基态为 $1.0604\\,(A^{2}\\lambda)^{1/3} \\approx ${sh(1.0604 * Math.cbrt(H2M * H2M * lam))}\\ \\mathrm{eV}$，正好略低。✓`,
      ),
    };
  },
);

/** expCases are ħω of an oscillator in meV. */
const expCases: readonly number[] = [100, 50, 20, 250, 10, 360, 5, 80, 40, 150, 2, 500];

const expKP = quantityKP(
  "exponential-trial-for-the-oscillator",
  t("An exponential trial for the oscillator", "谐振子的指数试探函数"),
  both(
    trialIntro,
    `A poor trial still gives an upper bound, only a weaker one. Try $\\psi = \\sqrt{b}\\,e^{-b|x|}$ on the oscillator: $\\langle T\\rangle = \\frac{\\hbar^{2}b^{2}}{2m}$ and $\\langle x^{2}\\rangle = \\frac{1}{2b^{2}}$, so

$$E(b) = \\frac{\\hbar^{2}b^{2}}{2m} + \\frac{m\\omega^{2}}{4b^{2}}, \\qquad E_{\\min} = \\frac{\\hbar\\omega}{\\sqrt{2}} \\approx 0.707\\,\\hbar\\omega.$$

That is $41\\%$ above the true $\\frac{1}{2}\\hbar\\omega$: the cusp at $x = 0$ costs kinetic energy the true Gaussian does not pay.

> **Watch out.** Minimize $\\alpha b^{2} + \\frac{\\beta}{b^{2}}$ to get $2\\sqrt{\\alpha\\beta}$, not $\\sqrt{\\alpha\\beta}$.`,
    `差的试探函数仍给出上界，只是较弱。对谐振子试用 $\\psi = \\sqrt{b}\\,e^{-b|x|}$：$\\langle T\\rangle = \\frac{\\hbar^{2}b^{2}}{2m}$，$\\langle x^{2}\\rangle = \\frac{1}{2b^{2}}$，所以

$$E(b) = \\frac{\\hbar^{2}b^{2}}{2m} + \\frac{m\\omega^{2}}{4b^{2}}, \\qquad E_{\\min} = \\frac{\\hbar\\omega}{\\sqrt{2}} \\approx 0.707\\,\\hbar\\omega.$$

比真实的 $\\frac{1}{2}\\hbar\\omega$ 高 $41\\%$：$x = 0$ 处的尖点要付出真正的高斯函数不必付出的动能。

> **注意。** $\\alpha b^{2} + \\frac{\\beta}{b^{2}}$ 的最小值是 $2\\sqrt{\\alpha\\beta}$，不是 $\\sqrt{\\alpha\\beta}$。`,
  ),
  expCases,
  (hw) => {
    const E = hw / Math.SQRT2;
    return {
      prompt: t(
        `An oscillator has $\\hbar\\omega = ${hw}\\ \\mathrm{meV}$. What upper bound on its ground-state energy does the best trial of the form $e^{-b|x|}$ give?`,
        `谐振子 $\\hbar\\omega = ${hw}\\ \\mathrm{meV}$。形如 $e^{-b|x|}$ 的最佳试探函数给出的基态能量上界是多少？`,
      ),
      answer: E,
      unit: "meV",
      mistakes: [
        miss(hw / 2, "That is the exact energy; this trial gives more.", "那是精确能量；这个试探函数给出更大的值。"),
        miss(hw / (2 * Math.SQRT2), "The minimum of αb² + β/b² is 2√(αβ).", "αb² + β/b² 的最小值是 2√(αβ)。"),
        miss(hw, "Minimize over b: E = ħω/√2.", "要对 b 求最小值：E = ħω/√2。"),
      ],
      reason: t(
        `With $\\alpha = \\frac{\\hbar^{2}}{2m}$ and $\\beta = \\frac{m\\omega^{2}}{4}$, the minimum is $2\\sqrt{\\alpha\\beta} = 2\\sqrt{\\frac{\\hbar^{2}\\omega^{2}}{8}} = \\frac{\\hbar\\omega}{\\sqrt{2}}$:

$$E_{\\min} = \\frac{${hw}}{\\sqrt{2}}\\ \\mathrm{meV} \\approx ${qv(E, "meV")}.$$`,
        `令 $\\alpha = \\frac{\\hbar^{2}}{2m}$，$\\beta = \\frac{m\\omega^{2}}{4}$，最小值为 $2\\sqrt{\\alpha\\beta} = 2\\sqrt{\\frac{\\hbar^{2}\\omega^{2}}{8}} = \\frac{\\hbar\\omega}{\\sqrt{2}}$：

$$E_{\\min} = \\frac{${hw}}{\\sqrt{2}}\\ \\mathrm{meV} \\approx ${qv(E, "meV")}.$$`,
      ),
      check: t(
        `Above the true ground state $\\frac{1}{2}\\hbar\\omega = ${sh(hw / 2)}\\ \\mathrm{meV}$, as every variational estimate must be. ✓`,
        `高于真实基态 $\\frac{1}{2}\\hbar\\omega = ${sh(hw / 2)}\\ \\mathrm{meV}$，每个变分估计都必须如此。✓`,
      ),
    };
  },
);

/** variationalEstimatesWithSimpleTrials teaches the variational method with Gaussian and exponential trials on V-shaped, quartic and harmonic wells. */
export const variationalEstimatesWithSimpleTrials: TopicDef = {
  id: "variational-estimates-with-simple-trials",
  title: t("Variational Estimates with Simple Trials", "简单试探函数的变分估计"),
  summary: t(
    "Minimize ⟨H⟩ over a Gaussian trial for the V-shaped and quartic wells, and over an exponential trial for the oscillator, and compare with the exact energies.",
    "对 V 形势阱和四次势阱用高斯试探函数、对谐振子用指数试探函数求 ⟨H⟩ 的最小值，并与精确能量比较。",
  ),
  strand: "modern",
  prerequisites: ["variational-principle"],
  encompasses: [],
  intro: t(
    `The variational principle turns a hard eigenvalue problem into an easy minimization. The skill is in choosing trials that are simple to integrate yet close to the truth.

A Gaussian with one adjustable width is the workhorse. It gets the ground state of potentials with no exact solution in elementary functions to within a few percent.

In this lesson you minimize Gaussian trials for V-shaped and quartic wells, and see how much a poor trial costs for the oscillator.`,
    `变分原理把困难的本征值问题变成容易的求极小问题。技巧在于选择既容易积分又接近真实的试探函数。

只有一个可调宽度的高斯函数是主力。对没有初等精确解的势，它给出的基态误差只有百分之几。

这节课对 V 形势阱和四次势阱求高斯试探函数的最小值，并看看差的试探函数在谐振子上要付出多少代价。`,
  ),
  knowledgePoints: [vShapeKP, quarticKP, expKP],
};

// The sudden approximation

const suddenIntro = t(
  `If the Hamiltonian changes in a time much shorter than $\\frac{\\hbar}{\\Delta E}$, the wave function has no time to respond: just after the change it is still the old state $|\\psi\\rangle$. Expanded in the eigenstates $|n'\\rangle$ of the new Hamiltonian, it is found in $|n'\\rangle$ with probability

$$P_{n'} = \\left|\\langle n'|\\psi\\rangle\\right|^{2}.$$

This is the **sudden approximation**, the opposite limit to the adiabatic theorem. Overlaps of ground states are the commonest case: the system stays in the new ground state with probability $|\\langle 0'|0\\rangle|^{2}$ and is otherwise excited.`,
  `如果哈密顿量在远短于 $\\frac{\\hbar}{\\Delta E}$ 的时间内改变，波函数来不及响应：刚改变之后它仍是原来的态 $|\\psi\\rangle$。按新哈密顿量的本征态 $|n'\\rangle$ 展开，它处于 $|n'\\rangle$ 的概率为

$$P_{n'} = \\left|\\langle n'|\\psi\\rangle\\right|^{2}.$$

这就是**突变近似**，是绝热定理的相反极限。基态之间的交叠最常见：系统以概率 $|\\langle 0'|0\\rangle|^{2}$ 留在新的基态，否则被激发。`,
);

/** decayCases are the nuclear charge before and after a sudden change of a one-electron ion. */
const decayCases: readonly (readonly [number, number])[] = [
  [1, 2],
  [2, 3],
  [3, 4],
  [2, 1],
  [5, 6],
  [6, 7],
  [3, 2],
  [10, 11],
  [7, 8],
  [8, 9],
  [4, 3],
  [20, 21],
];

const elementNames: Record<number, readonly [string, string]> = {
  1: ["hydrogen", "氢"],
  2: ["helium", "氦"],
  3: ["lithium", "锂"],
  4: ["beryllium", "铍"],
  5: ["boron", "硼"],
  6: ["carbon", "碳"],
  7: ["nitrogen", "氮"],
  8: ["oxygen", "氧"],
  9: ["fluorine", "氟"],
  10: ["neon", "氖"],
  11: ["sodium", "钠"],
  20: ["calcium", "钙"],
  21: ["scandium", "钪"],
};

const decayKP = quantityKP(
  "electron-after-a-sudden-change-of-nuclear-charge",
  t("The electron after a sudden change of nuclear charge", "核电荷突变后的电子"),
  both(
    suddenIntro,
    `In beta decay the nuclear charge jumps from $Z$ to $Z' = Z \\pm 1$ in far less time than an electron orbit takes. The 1s state $\\psi \\propto e^{-Zr/a_0}$ overlaps the new 1s state with

$$\\langle 1s'|1s\\rangle = \\left(\\frac{2\\sqrt{ZZ'}}{Z + Z'}\\right)^{3}, \\qquad P = \\left(\\frac{2\\sqrt{ZZ'}}{Z + Z'}\\right)^{6}.$$

Tritium decaying to $^3$He$^+$ ($Z = 1 \\to 2$) leaves the electron in the new ground state with $P = \\frac{512}{729} \\approx 0.702$. The heavier the ion, the smaller the relative change, and the closer $P$ comes to $1$.

> **Watch out.** The probability is the **square** of the overlap: the sixth power, not the third.`,
    `在 β 衰变中，核电荷从 $Z$ 跳到 $Z' = Z \\pm 1$，所用时间远短于电子绕行一周。1s 态 $\\psi \\propto e^{-Zr/a_0}$ 与新 1s 态的交叠为

$$\\langle 1s'|1s\\rangle = \\left(\\frac{2\\sqrt{ZZ'}}{Z + Z'}\\right)^{3}, \\qquad P = \\left(\\frac{2\\sqrt{ZZ'}}{Z + Z'}\\right)^{6}.$$

氚衰变成 $^3$He$^+$（$Z = 1 \\to 2$）时，电子留在新基态的概率 $P = \\frac{512}{729} \\approx 0.702$。离子越重，相对变化越小，$P$ 越接近 $1$。

> **注意。** 概率是交叠的**平方**：六次方，不是三次方。`,
  ),
  decayCases,
  ([Z, Z2]) => {
    const o = ((2 * Math.sqrt(Z * Z2)) / (Z + Z2)) ** 3;
    const P = o * o;
    const [en1, zh1] = elementNames[Z] ?? ["", ""];
    const [en2, zh2] = elementNames[Z2] ?? ["", ""];
    return {
      prompt: t(
        `A one-electron ion of ${en1} ($Z = ${Z}$) in its ground state suddenly becomes one of ${en2} ($Z' = ${Z2}$) as its nucleus decays. What is the probability that the electron is left in the new 1s state?`,
        `处于基态的单电子${zh1}离子（$Z = ${Z}$）因原子核衰变突然变成单电子${zh2}离子（$Z' = ${Z2}$）。电子留在新 1s 态的概率是多少？`,
      ),
      answer: P,
      unit: "",
      mistakes: [
        miss(o, "Square the overlap: P = (2√(ZZ′)/(Z + Z′))⁶.", "交叠要平方：P = (2√(ZZ′)/(Z + Z′))⁶。"),
        miss(1 - P, "That is the probability of being excited or ionized.", "那是被激发或电离的概率。"),
        miss(
          ((2 * Math.sqrt(Z * Z2)) / (Z + Z2)) ** 2,
          "Each of three dimensions contributes a factor: the overlap is cubed, then squared.",
          "三个维度各贡献一个因子：交叠是三次方，然后再平方。",
        ),
      ],
      reason: t(
        `$\\frac{2\\sqrt{ZZ'}}{Z + Z'} = \\frac{2\\sqrt{${Z * Z2}}}{${Z + Z2}} \\approx ${sh((2 * Math.sqrt(Z * Z2)) / (Z + Z2), 5)}$, so the overlap is $${sh(o, 4)}$ and

$$P = (${sh(o, 4)})^{2} \\approx ${sh(P)}.$$`,
        `$\\frac{2\\sqrt{ZZ'}}{Z + Z'} = \\frac{2\\sqrt{${Z * Z2}}}{${Z + Z2}} \\approx ${sh((2 * Math.sqrt(Z * Z2)) / (Z + Z2), 5)}$，所以交叠为 $${sh(o, 4)}$，

$$P = (${sh(o, 4)})^{2} \\approx ${sh(P)}.$$`,
      ),
      check: t(
        `The overlap is symmetric in $Z$ and $Z'$, and equals $1$ only if $Z' = Z$. ✓`,
        `交叠关于 $Z$ 与 $Z'$ 对称，只有 $Z' = Z$ 时才等于 $1$。✓`,
      ),
    };
  },
);

/** boxCases are the factor by which an infinite well's width suddenly grows. */
const boxCases: readonly number[] = [2, 3, 1.5, 4, 1.2, 2.5, 5, 1.1, 1.8, 3.5, 6, 1.3];

const boxKP = quantityKP(
  "box-that-suddenly-grows",
  t("A box that suddenly grows", "突然变大的势阱"),
  both(
    suddenIntro,
    `A particle in the ground state of an infinite well $0 < x < L$ has its right wall moved suddenly out to $kL$. The old state, still $\\sqrt{2/L}\\,\\sin(\\pi x/L)$ inside $0 < x < L$ and zero beyond, overlaps the new ground state $\\sqrt{2/kL}\\,\\sin(\\pi x/kL)$ with

$$\\langle 1'|1\\rangle = \\frac{2k^{3/2}\\sin(\\pi/k)}{\\pi(k^{2} - 1)}.$$

For $k = 2$ that is $\\frac{4\\sqrt{2}}{3\\pi}$, so $P = \\frac{32}{9\\pi^{2}} \\approx 0.360$. The energy expectation does not change at the instant of the move, though the new levels are all lower.

> **Watch out.** Both wave functions must be normalized on their own boxes: $\\sqrt{2/L}$ and $\\sqrt{2/kL}$.`,
    `处于无限深势阱 $0 < x < L$ 基态的粒子，其右壁突然移到 $kL$。原来的态在 $0 < x < L$ 内仍为 $\\sqrt{2/L}\\,\\sin(\\pi x/L)$，之外为零，与新基态 $\\sqrt{2/kL}\\,\\sin(\\pi x/kL)$ 的交叠为

$$\\langle 1'|1\\rangle = \\frac{2k^{3/2}\\sin(\\pi/k)}{\\pi(k^{2} - 1)}.$$

$k = 2$ 时它是 $\\frac{4\\sqrt{2}}{3\\pi}$，所以 $P = \\frac{32}{9\\pi^{2}} \\approx 0.360$。移动的瞬间能量期望值不变，尽管新的能级都更低。

> **注意。** 两个波函数都要在各自的势阱上归一化：$\\sqrt{2/L}$ 和 $\\sqrt{2/kL}$。`,
  ),
  boxCases,
  (k) => {
    const o = (2 * k ** 1.5 * Math.sin(Math.PI / k)) / (Math.PI * (k * k - 1));
    const P = o * o;
    const direct = simpson((x) => Math.sqrt(2) * Math.sin(Math.PI * x) * Math.sqrt(2 / k) * Math.sin((Math.PI * x) / k), 0, 1);
    return {
      prompt: t(
        `A particle is in the ground state of an infinite well of width $L$. The well is suddenly widened to $${k}L$, one wall fixed. What is the probability that the particle is found in the new ground state?`,
        `粒子处于宽度为 $L$ 的无限深势阱的基态。势阱一壁不动，突然展宽到 $${k}L$。粒子处于新基态的概率是多少？`,
      ),
      answer: P,
      unit: "",
      mistakes: [
        miss(o, "Square the overlap to get the probability.", "交叠要平方才得到概率。"),
        miss(P * k, "Normalize the new state on its own width kL.", "新态要在自己的宽度 kL 上归一化。"),
        miss(
          1 / k,
          "The overlap is not the ratio of widths; integrate the product of the sines.",
          "交叠不是宽度之比；要对两个正弦的乘积积分。",
        ),
      ],
      reason: t(
        `$$\\langle 1'|1\\rangle = \\frac{2 \\times ${k}^{3/2} \\times \\sin(\\pi/${k})}{\\pi(${k}^{2} - 1)} \\approx ${sh(o, 4)},$$

so $P \\approx ${sh(P)}$.`,
        `$$\\langle 1'|1\\rangle = \\frac{2 \\times ${k}^{3/2} \\times \\sin(\\pi/${k})}{\\pi(${k}^{2} - 1)} \\approx ${sh(o, 4)},$$

所以 $P \\approx ${sh(P)}$。`,
      ),
      check: t(
        `Integrating $\\sqrt{2/L}\\sin(\\pi x/L)\\sqrt{2/kL}\\sin(\\pi x/kL)$ over $0 < x < L$ numerically gives $${sh(direct, 4)}$ too. ✓`,
        `在 $0 < x < L$ 上对 $\\sqrt{2/L}\\sin(\\pi x/L)\\sqrt{2/kL}\\sin(\\pi x/kL)$ 数值积分同样得到 $${sh(direct, 4)}$。✓`,
      ),
    };
  },
);

/** springCases are the oscillator's frequency before and after, as a ratio ω′/ω. */
const springCases: readonly number[] = [2, 4, 0.5, 9, 1.5, 0.25, 3, 16, 0.1, 1.2, 6, 0.8];

const springKP = quantityKP(
  "oscillator-with-a-suddenly-changed-spring",
  t("An oscillator with a suddenly changed spring", "弹簧突然改变的谐振子"),
  both(
    suddenIntro,
    `An oscillator in its ground state, a Gaussian of width $x_0 = \\sqrt{\\hbar/m\\omega}$, has its frequency switched suddenly to $\\omega'$. Two normalized Gaussians overlap with $\\sqrt{\\frac{2x_0x_0'}{x_0^{2} + x_0'^{2}}}$, so

$$P_0 = \\frac{2\\sqrt{\\omega\\omega'}}{\\omega + \\omega'}.$$

The rest of the probability goes to the even excited states $n' = 2, 4, \\ldots$: the odd ones have zero overlap with an even state.

> **Watch out.** $x_0^{2} \\propto \\frac{1}{\\omega}$, so the overlap squared is $\\frac{2\\sqrt{\\omega\\omega'}}{\\omega + \\omega'}$, not $\\frac{2\\omega\\omega'}{\\omega^{2} + \\omega'^{2}}$.`,
    `处于基态的谐振子是宽度为 $x_0 = \\sqrt{\\hbar/m\\omega}$ 的高斯函数，它的频率突然变为 $\\omega'$。两个归一化高斯函数的交叠为 $\\sqrt{\\frac{2x_0x_0'}{x_0^{2} + x_0'^{2}}}$，所以

$$P_0 = \\frac{2\\sqrt{\\omega\\omega'}}{\\omega + \\omega'}.$$

其余的概率分给偶数激发态 $n' = 2, 4, \\ldots$：奇数态与偶函数的交叠为零。

> **注意。** $x_0^{2} \\propto \\frac{1}{\\omega}$，所以交叠的平方是 $\\frac{2\\sqrt{\\omega\\omega'}}{\\omega + \\omega'}$，不是 $\\frac{2\\omega\\omega'}{\\omega^{2} + \\omega'^{2}}$。`,
  ),
  springCases,
  (r) => {
    const P = (2 * Math.sqrt(r)) / (1 + r);
    return {
      prompt: t(
        `An oscillator is in its ground state when its spring is suddenly changed so that its angular frequency becomes $${r}$ times as great. What is the probability that it is found in the new ground state?`,
        `谐振子处于基态时，弹簧突然改变，使角频率变为原来的 $${r}$ 倍。它处于新基态的概率是多少？`,
      ),
      answer: P,
      unit: "",
      mistakes: [
        miss(Math.sqrt(P), "That is the overlap; square it.", "那是交叠；要平方。"),
        miss((2 * r) / (1 + r * r), "x₀² goes as 1/ω, so use √(ωω′), not ωω′.", "x₀² 正比于 1/ω，所以用 √(ωω′)，不是 ωω′。"),
        miss(1 - P, "That is the probability of being excited.", "那是被激发的概率。"),
      ],
      reason: t(
        `With $\\frac{\\omega'}{\\omega} = ${r}$,

$$P_0 = \\frac{2\\sqrt{${r}}}{1 + ${r}} \\approx ${sh(P)}.$$`,
        `$\\frac{\\omega'}{\\omega} = ${r}$，

$$P_0 = \\frac{2\\sqrt{${r}}}{1 + ${r}} \\approx ${sh(P)}.$$`,
      ),
      check: t(
        `Replacing the ratio by its reciprocal, $${sh(1 / r)}$, gives the same $P_0$: the overlap does not care which Gaussian is the wider. ✓`,
        `把比值换成倒数 $${sh(1 / r)}$，得到同样的 $P_0$：交叠不在乎哪个高斯函数更宽。✓`,
      ),
    };
  },
);

/** suddenApproximation teaches sudden changes of the Hamiltonian: beta decay of one-electron ions, a widened box and a changed spring. */
export const suddenApproximation: TopicDef = {
  id: "sudden-approximation",
  title: t("The Sudden Approximation", "突变近似"),
  summary: t(
    "When the Hamiltonian changes suddenly, project the old state on the new eigenstates: the electron after beta decay, a box that suddenly grows, and an oscillator whose spring is changed.",
    "哈密顿量突然改变时，把旧态投影到新本征态上：β 衰变后的电子、突然变大的势阱，以及弹簧改变的谐振子。",
  ),
  strand: "modern",
  prerequisites: ["adiabatic-approximation-and-berrys-phase", "hydrogen-radial-wave-functions"],
  encompasses: [],
  intro: t(
    `Change a system slowly and it follows its eigenstate; change it suddenly and it is left behind. The sudden case is the easier to compute: nothing happens to the wave function at all.

What changes is the question you ask of it. The old state, unchanged, is a superposition of the new eigenstates, and the overlaps give the chances.

In this lesson you find what an electron does when its nucleus decays, what a particle does when its box is widened, and what an oscillator does when its spring is changed.`,
    `缓慢改变一个系统，它会跟随本征态；突然改变，它就被甩在后面。突然的情形更容易计算：波函数根本没有变化。

变化的是你对它提的问题。不变的旧态是新本征态的叠加，交叠给出各种机会。

这节课求原子核衰变时电子怎样、势阱展宽时粒子怎样，以及弹簧改变时谐振子怎样。`,
  ),
  knowledgePoints: [decayKP, boxKP, springKP],
};

// The Hellmann–Feynman and virial theorems

const hfIntro = t(
  `Two exact theorems give expectation values without wave functions. The **Hellmann–Feynman theorem**: if $H$ depends on a parameter $\\lambda$, each eigenvalue changes as

$$\\frac{\\partial E_n}{\\partial \\lambda} = \\left\\langle n\\left|\\frac{\\partial H}{\\partial \\lambda}\\right|n\\right\\rangle.$$

The **virial theorem**: in any stationary state of a potential $V \\propto r^{s}$ (or $|x|^{s}$), $2\\langle T\\rangle = s\\langle V\\rangle$, so

$$\\langle T\\rangle = \\frac{s}{s + 2}E, \\qquad \\langle V\\rangle = \\frac{2}{s + 2}E.$$

For the oscillator ($s = 2$) the energy is shared equally; for hydrogen ($s = -1$) $\\langle T\\rangle = -E$ and $\\langle V\\rangle = 2E$.`,
  `两个严格定理不用波函数就能给出期望值。**赫尔曼–费曼定理**：若 $H$ 依赖参数 $\\lambda$，每个本征值的变化为

$$\\frac{\\partial E_n}{\\partial \\lambda} = \\left\\langle n\\left|\\frac{\\partial H}{\\partial \\lambda}\\right|n\\right\\rangle.$$

**位力定理**：在势 $V \\propto r^{s}$（或 $|x|^{s}$）的任何定态中，$2\\langle T\\rangle = s\\langle V\\rangle$，所以

$$\\langle T\\rangle = \\frac{s}{s + 2}E, \\qquad \\langle V\\rangle = \\frac{2}{s + 2}E.$$

谐振子（$s = 2$）的能量平分；氢原子（$s = -1$）$\\langle T\\rangle = -E$，$\\langle V\\rangle = 2E$。`,
);

/** Power is a power-law potential: its exponent and its names. */
type Power = readonly [number, string, string];
const OSC: Power = [2, "a harmonic oscillator, $V \\propto x^{2}$", "谐振子，$V \\propto x^{2}$"];
const HYD: Power = [-1, "a hydrogen-like ion, $V \\propto -1/r$", "类氢离子，$V \\propto -1/r$"];
const VEE: Power = [1, "a V-shaped well, $V = F|x|$", "V 形势阱，$V = F|x|$"];
const QUART: Power = [4, "a quartic well, $V = \\lambda x^{4}$", "四次势阱，$V = \\lambda x^{4}$"];
const EXC: Power = [-1, "a hydrogen-like exciton in a semiconductor, $V \\propto -1/r$", "半导体中的类氢激子，$V \\propto -1/r$"];
const LIN3: Power = [1, "a linear potential in three dimensions, $V = Fr$", "三维线性势，$V = Fr$"];

/** virialCases are a potential, a level's energy in eV and whether the kinetic energy (else the potential energy) is asked. */
const virialCases: readonly (readonly [Power, number, boolean])[] = [
  [OSC, 0.75, true],
  [HYD, -13.6, true],
  [VEE, 1.2, true],
  [QUART, 0.9, true],
  [HYD, -3.4, false],
  [VEE, 2.4, false],
  [QUART, 1.5, false],
  [LIN3, 0.6, true],
  [HYD, -54.4, false],
  [OSC, 0.25, false],
  [LIN3, 3, false],
  [HYD, -1.51, true],
];

const virialKP = quantityKP(
  "energies-from-the-virial-theorem",
  t("Energies from the virial theorem", "由位力定理求能量"),
  both(
    hfIntro,
    `Given the total energy of a level, the virial theorem splits it into kinetic and potential parts at once. A steeper potential (larger $s$) gives the particle more kinetic share; an attractive Coulomb potential gives a negative total with a positive kinetic part equal to its magnitude.

> **Watch out.** For $V \\propto -\\frac{1}{r}$ the exponent is $s = -1$, so $\\langle T\\rangle = -E$, positive when $E$ is negative.`,
    `已知一个能级的总能量，位力定理立即把它分成动能和势能两部分。势越陡（$s$ 越大），粒子分得的动能越多；吸引的库仑势给出负的总能量，而正的动能等于它的大小。

> **注意。** 对 $V \\propto -\\frac{1}{r}$，指数 $s = -1$，所以 $\\langle T\\rangle = -E$，在 $E$ 为负时为正。`,
  ),
  virialCases,
  ([[s, en, zh], E, kin]) => {
    const T = (s / (s + 2)) * E;
    const V = (2 / (s + 2)) * E;
    const x = kin ? T : V;
    return {
      prompt: t(
        `A particle in ${en} is in a stationary state of energy $${E}\\ \\mathrm{eV}$. What is its mean ${kin ? "kinetic" : "potential"} energy?`,
        `${zh}中的粒子处于能量为 $${E}\\ \\mathrm{eV}$ 的定态。它的平均${kin ? "动能" : "势能"}是多少？`,
      ),
      answer: x,
      unit: "eV",
      mistakes: [
        miss(E / 2, "Only the oscillator shares equally; use s/(s + 2).", "只有谐振子平分；要用 s/(s + 2)。"),
        miss(kin ? V : T, `That is the mean ${kin ? "potential" : "kinetic"} energy.`, `那是平均${kin ? "势能" : "动能"}。`),
        miss(
          kin ? (s / 2) * E : 2 * E,
          "From 2⟨T⟩ = s⟨V⟩ and ⟨T⟩ + ⟨V⟩ = E, ⟨T⟩ = sE/(s + 2).",
          "由 2⟨T⟩ = s⟨V⟩ 和 ⟨T⟩ + ⟨V⟩ = E，⟨T⟩ = sE/(s + 2)。",
        ),
      ],
      reason: t(
        `Here $s = ${s}$, so $\\langle T\\rangle = \\frac{${s}}{${s + 2}}E$ and $\\langle V\\rangle = \\frac{2}{${s + 2}}E$:

$$\\langle ${kin ? "T" : "V"}\\rangle = ${kin ? `\\frac{${s}}{${s + 2}}` : `\\frac{2}{${s + 2}}`} \\times (${E}) \\approx ${qv(x, "eV")}.$$`,
        `这里 $s = ${s}$，所以 $\\langle T\\rangle = \\frac{${s}}{${s + 2}}E$，$\\langle V\\rangle = \\frac{2}{${s + 2}}E$：

$$\\langle ${kin ? "T" : "V"}\\rangle = ${kin ? `\\frac{${s}}{${s + 2}}` : `\\frac{2}{${s + 2}}`} \\times (${E}) \\approx ${qv(x, "eV")}.$$`,
      ),
      check: t(
        `$\\langle T\\rangle + \\langle V\\rangle = ${sh(T)} + (${sh(V)}) = ${E}$, and $2\\langle T\\rangle = ${sh(2 * T)} = ${s}\\langle V\\rangle$. ✓`,
        `$\\langle T\\rangle + \\langle V\\rangle = ${sh(T)} + (${sh(V)}) = ${E}$，且 $2\\langle T\\rangle = ${sh(2 * T)} = ${s}\\langle V\\rangle$。✓`,
      ),
    };
  },
);

/** wallCases are the box's width in nm and the level n of an electron in it. */
const wallCases: readonly (readonly [number, number])[] = [
  [1, 1],
  [0.5, 1],
  [2, 3],
  [1, 2],
  [0.3, 1],
  [5, 4],
  [0.8, 2],
  [1.5, 1],
  [0.4, 3],
  [3, 2],
  [0.2, 1],
  [10, 5],
];

/** H8M is h²/8mₑ in eV·nm², the ground energy of an electron in a 1 nm box. */
const H8M = 0.376;
/** EV_PER_NM_IN_PN converts eV/nm to pN. */
const EV_PER_NM_IN_PN = 160.2;

const wallKP = quantityKP(
  "force-on-the-wall-of-a-box",
  t("The force on the wall of a box", "势阱壁受到的力"),
  both(
    hfIntro,
    `Take the width $L$ of an infinite well as the parameter. Moving a wall out by $dL$ lowers the energy by $-\\frac{\\partial E}{\\partial L}dL$, which is the work the particle does on the wall, so the wall feels the force

$$F = -\\frac{\\partial E_n}{\\partial L} = \\frac{2E_n}{L}, \\qquad E_n = \\frac{n^{2}h^{2}}{8mL^{2}}.$$

For an electron $\\frac{h^{2}}{8m_e} = 0.376\\ \\mathrm{eV \\cdot nm^{2}}$, and $1\\ \\mathrm{eV/nm} = 160.2\\ \\mathrm{pN}$. Quantum confinement pushes outward, the origin of the degeneracy pressure of electrons in metals and white dwarfs.

> **Watch out.** $E \\propto L^{-2}$, so $-\\frac{dE}{dL} = \\frac{2E}{L}$, with the 2.`,
    `把无限深势阱的宽度 $L$ 当作参数。把壁向外移 $dL$，能量降低 $-\\frac{\\partial E}{\\partial L}dL$，这就是粒子对壁做的功，所以壁受到的力为

$$F = -\\frac{\\partial E_n}{\\partial L} = \\frac{2E_n}{L}, \\qquad E_n = \\frac{n^{2}h^{2}}{8mL^{2}}.$$

对电子 $\\frac{h^{2}}{8m_e} = 0.376\\ \\mathrm{eV \\cdot nm^{2}}$，$1\\ \\mathrm{eV/nm} = 160.2\\ \\mathrm{pN}$。量子束缚向外推，这就是金属和白矮星中电子简并压的来源。

> **注意。** $E \\propto L^{-2}$，所以 $-\\frac{dE}{dL} = \\frac{2E}{L}$，要有 2。`,
  ),
  wallCases,
  ([L, n]) => {
    const E = (n * n * H8M) / (L * L);
    const F = ((2 * E) / L) * EV_PER_NM_IN_PN;
    return {
      prompt: t(
        `An electron is in level $n = ${n}$ of an infinite well $${L}\\ \\mathrm{nm}$ wide. What force does it exert on each wall? ($\\frac{h^{2}}{8m_e} = 0.376\\ \\mathrm{eV \\cdot nm^{2}}$, $1\\ \\mathrm{eV/nm} = 160.2\\ \\mathrm{pN}$)`,
        `电子处于宽 $${L}\\ \\mathrm{nm}$ 的无限深势阱的 $n = ${n}$ 能级。它对每个壁施加多大的力？（$\\frac{h^{2}}{8m_e} = 0.376\\ \\mathrm{eV \\cdot nm^{2}}$，$1\\ \\mathrm{eV/nm} = 160.2\\ \\mathrm{pN}$）`,
      ),
      answer: F,
      unit: "pN",
      mistakes: [
        miss(F / 2, "E ∝ L⁻², so −dE/dL = 2E/L.", "E ∝ L⁻²，所以 −dE/dL = 2E/L。"),
        miss((F * L) / 2, "Force is energy per length: divide by L.", "力是能量除以长度：要除以 L。"),
        miss(F / (n * n), `Level ${n} has n² = ${n * n} times the ground energy.`, `能级 ${n} 的能量是基态的 n² = ${n * n} 倍。`),
      ],
      reason: t(
        `$E_${n} = \\frac{${n * n} \\times 0.376}{${L}^{2}} \\approx ${qv(E, "eV")}$, so

$$F = \\frac{2E}{L} = \\frac{2 \\times ${sh(E)}}{${L}}\\ \\mathrm{eV/nm} \\approx ${sh((2 * E) / L)} \\times 160.2\\ \\mathrm{pN} \\approx ${qv(F, "pN")}.$$`,
        `$E_${n} = \\frac{${n * n} \\times 0.376}{${L}^{2}} \\approx ${qv(E, "eV")}$，所以

$$F = \\frac{2E}{L} = \\frac{2 \\times ${sh(E)}}{${L}}\\ \\mathrm{eV/nm} \\approx ${sh((2 * E) / L)} \\times 160.2\\ \\mathrm{pN} \\approx ${qv(F, "pN")}.$$`,
      ),
      check: t(
        `Classically a particle of speed $v$ bouncing in a box pushes with $\\frac{mv^{2}}{L} = \\frac{2E}{L}$ — the same. ✓`,
        `经典地，速度为 $v$ 的粒子在势阱中来回碰撞，推力为 $\\frac{mv^{2}}{L} = \\frac{2E}{L}$——相同。✓`,
      ),
    };
  },
);

/** shiftCases are a potential, a level's energy in meV and the fractional increase of the potential's strength in percent. */
const shiftCases: readonly (readonly [Power, number, number])[] = [
  [OSC, 150, 2],
  [EXC, -25, 1],
  [VEE, 300, 3],
  [QUART, 500, 1],
  [OSC, 60, 5],
  [EXC, -4.2, 2],
  [VEE, 120, 1.5],
  [QUART, 80, 4],
  [LIN3, 900, 2],
  [EXC, -10, 0.5],
  [OSC, 25, 1],
  [QUART, 200, 0.5],
];

const shiftKP = quantityKP(
  "energy-shift-when-a-potential-is-strengthened",
  t("The energy shift when a potential is strengthened", "势增强时的能量移动"),
  both(
    hfIntro,
    `Multiply the whole potential by $1 + \\varepsilon$. Then $\\frac{\\partial H}{\\partial \\varepsilon} = V$, and Hellmann–Feynman with the virial theorem gives, to first order,

$$\\Delta E = \\varepsilon\\langle V\\rangle = \\frac{2\\varepsilon}{s + 2}E.$$

This is the first-order perturbation shift, here obtained without any integral. The exact scaling $E \\propto c^{2/(s + 2)}$ of a power-law strength $c$ agrees.

> **Watch out.** The shift is $\\varepsilon\\langle V\\rangle$, not $\\varepsilon E$: only the potential part is scaled.`,
    `把整个势乘以 $1 + \\varepsilon$。则 $\\frac{\\partial H}{\\partial \\varepsilon} = V$，赫尔曼–费曼定理加上位力定理给出一阶结果

$$\\Delta E = \\varepsilon\\langle V\\rangle = \\frac{2\\varepsilon}{s + 2}E.$$

这就是一阶微扰移动，这里不用任何积分就得到了。幂律强度 $c$ 的严格标度关系 $E \\propto c^{2/(s + 2)}$ 与之一致。

> **注意。** 移动是 $\\varepsilon\\langle V\\rangle$，不是 $\\varepsilon E$：只有势能部分被放大。`,
  ),
  shiftCases,
  ([[s, en, zh], E, pct]) => {
    const eps = pct / 100;
    const dE = ((2 * eps) / (s + 2)) * E;
    const exact = E * ((1 + eps) ** (2 / (s + 2)) - 1);
    return {
      prompt: t(
        `A particle in ${en} is in a level of energy $${E}\\ \\mathrm{meV}$. The whole potential is made $${pct}\\%$ stronger. By how much does the level's energy change, to first order?`,
        `${zh}中的粒子处于能量为 $${E}\\ \\mathrm{meV}$ 的能级。整个势增强 $${pct}\\%$。该能级的能量改变多少（一阶）？`,
      ),
      answer: dE,
      unit: "meV",
      mistakes: [
        miss(eps * E, "Only V is scaled: ΔE = ε⟨V⟩, not εE.", "只有 V 被放大：ΔE = ε⟨V⟩，不是 εE。"),
        miss((eps * E) / 2, "⟨V⟩ = E/2 only for the oscillator; use 2E/(s + 2).", "只有谐振子 ⟨V⟩ = E/2；要用 2E/(s + 2)。"),
        miss(
          ((s * eps) / (s + 2)) * E,
          "That is ε⟨T⟩; the potential, not the kinetic energy, is scaled.",
          "那是 ε⟨T⟩；被放大的是势能，不是动能。",
        ),
      ],
      reason: t(
        `$s = ${s}$, so $\\langle V\\rangle = \\frac{2}{${s + 2}}E = ${sh((2 / (s + 2)) * E)}\\ \\mathrm{meV}$ and

$$\\Delta E = \\varepsilon\\langle V\\rangle = ${sh(eps)} \\times ${sh((2 / (s + 2)) * E)} \\approx ${qv(dE, "meV")}.$$`,
        `$s = ${s}$，所以 $\\langle V\\rangle = \\frac{2}{${s + 2}}E = ${sh((2 / (s + 2)) * E)}\\ \\mathrm{meV}$，

$$\\Delta E = \\varepsilon\\langle V\\rangle = ${sh(eps)} \\times ${sh((2 / (s + 2)) * E)} \\approx ${qv(dE, "meV")}.$$`,
      ),
      check: t(
        `The exact scaling $E\\left[(1 + \\varepsilon)^{2/(s + 2)} - 1\\right] = ${sh(exact)}\\ \\mathrm{meV}$ agrees to first order. ✓`,
        `严格标度 $E\\left[(1 + \\varepsilon)^{2/(s + 2)} - 1\\right] = ${sh(exact)}\\ \\mathrm{meV}$ 在一阶上一致。✓`,
      ),
    };
  },
);

/** hellmannFeynmanAndVirialTheorems teaches the Hellmann–Feynman and virial theorems: shares of energy, the force on a wall and shifts when a potential is scaled. */
export const hellmannFeynmanAndVirialTheorems: TopicDef = {
  id: "hellmann-feynman-and-virial-theorems",
  title: t("The Hellmann–Feynman and Virial Theorems", "赫尔曼–费曼定理与位力定理"),
  summary: t(
    "Use ∂E/∂λ = ⟨∂H/∂λ⟩ and 2⟨T⟩ = s⟨V⟩ to split a level's energy, find the force on the wall of a box, and the shift when a potential is strengthened.",
    "用 ∂E/∂λ = ⟨∂H/∂λ⟩ 和 2⟨T⟩ = s⟨V⟩ 分解能级的能量，求势阱壁受到的力，以及势增强时的能量移动。",
  ),
  strand: "modern",
  prerequisites: ["nondegenerate-perturbation-theory"],
  encompasses: [],
  intro: t(
    `Some expectation values need no integrals at all. If you know how the energy depends on a parameter, you know the mean of the operator that parameter multiplies.

Two theorems do the work. Hellmann–Feynman turns derivatives of energies into expectation values; the virial theorem splits the energy of a power-law potential between motion and position.

In this lesson you split levels into kinetic and potential energy, find the push of a confined electron on its walls, and predict shifts when a potential is scaled.`,
    `有些期望值根本不需要积分。如果知道能量怎样依赖于某个参数，就知道这个参数所乘算符的平均值。

两个定理完成这项工作。赫尔曼–费曼定理把能量的导数变成期望值；位力定理把幂律势中的能量分给运动和位置。

这节课把能级分成动能和势能，求被束缚的电子对壁的推力，并预测势被放大时的能量移动。`,
  ),
  knowledgePoints: [virialKP, wallKP, shiftKP],
};

// The Born approximation for central potentials

const bornIntro = t(
  `For a weak potential the scattering amplitude is, to first order, the Fourier transform of $V$ at the **momentum transfer** $\\hbar\\vec q = \\hbar(\\vec k' - \\vec k)$. For a central potential

$$f(\\theta) = -\\frac{2m}{\\hbar^{2}q}\\int_0^{\\infty} rV(r)\\sin(qr)\\,dr, \\qquad q = 2k\\sin\\frac{\\theta}{2},$$

and $\\frac{d\\sigma}{d\\Omega} = |f|^{2}$. Everything depends on $\\theta$ and the energy only through $q$: a target of size $R$ scatters strongly while $qR \\lesssim 1$ and weakly beyond. For a nucleon $\\frac{\\hbar^{2}}{2m} = 20.72\\ \\mathrm{MeV \\cdot fm^{2}}$, so $k^{2} = \\frac{E}{20.72\\ \\mathrm{MeV \\cdot fm^{2}}}$; for fast electrons $k = \\frac{E}{\\hbar c}$ with $\\hbar c = 197.3\\ \\mathrm{MeV \\cdot fm}$.`,
  `对弱势，散射振幅在一阶近似下是 $V$ 在**动量转移** $\\hbar\\vec q = \\hbar(\\vec k' - \\vec k)$ 处的傅里叶变换。对中心势

$$f(\\theta) = -\\frac{2m}{\\hbar^{2}q}\\int_0^{\\infty} rV(r)\\sin(qr)\\,dr, \\qquad q = 2k\\sin\\frac{\\theta}{2},$$

且 $\\frac{d\\sigma}{d\\Omega} = |f|^{2}$。一切只通过 $q$ 依赖于 $\\theta$ 和能量：大小为 $R$ 的靶在 $qR \\lesssim 1$ 时散射强，超过后散射弱。对核子 $\\frac{\\hbar^{2}}{2m} = 20.72\\ \\mathrm{MeV \\cdot fm^{2}}$，所以 $k^{2} = \\frac{E}{20.72\\ \\mathrm{MeV \\cdot fm^{2}}}$；对快电子 $k = \\frac{E}{\\hbar c}$，$\\hbar c = 197.3\\ \\mathrm{MeV \\cdot fm}$。`,
);

/** Nucleus is a nucleus: its names and mass number. */
type Nucleus = readonly [string, string, number];
const PB: Nucleus = ["lead-208", "铅-208", 208];
const CA: Nucleus = ["calcium-40", "钙-40", 40];
const AU: Nucleus = ["gold-197", "金-197", 197];
const C12: Nucleus = ["carbon-12", "碳-12", 12];
const SN: Nucleus = ["tin-120", "锡-120", 120];
const NI: Nucleus = ["nickel-58", "镍-58", 58];

/** minCases are the electron energy in MeV and the nucleus. */
const minCases: readonly (readonly [number, Nucleus])[] = [
  [200, PB],
  [250, CA],
  [300, AU],
  [400, C12],
  [150, PB],
  [500, CA],
  [180, SN],
  [350, NI],
  [600, C12],
  [250, SN],
  [450, NI],
  [120, AU],
];

const minKP = quantityKP(
  "first-diffraction-minimum-of-a-nucleus",
  t("The first diffraction minimum of a nucleus", "原子核的第一个衍射极小"),
  both(
    bornIntro,
    `A nucleus of uniform charge out to radius $R \\approx 1.2A^{1/3}\\ \\mathrm{fm}$ multiplies the Rutherford cross section by $|F(q)|^{2}$, where

$$F(q) = \\frac{3\\left(\\sin qR - qR\\cos qR\\right)}{(qR)^{3}}.$$

$F$ first vanishes at $qR = 4.493$, where $\\tan qR = qR$. Measuring that angle measures the nuclear radius — how Hofstadter's electron scattering sized the nucleus.

> **Watch out.** $q = 2k\\sin\\frac{\\theta}{2}$: solve for $\\sin\\frac{\\theta}{2}$, then double the angle.`,
    `电荷均匀分布到半径 $R \\approx 1.2A^{1/3}\\ \\mathrm{fm}$ 的原子核，把卢瑟福截面乘以 $|F(q)|^{2}$，其中

$$F(q) = \\frac{3\\left(\\sin qR - qR\\cos qR\\right)}{(qR)^{3}}.$$

$F$ 在 $qR = 4.493$ 处第一次为零，此时 $\\tan qR = qR$。测量这个角度就测出了核半径——霍夫施塔特的电子散射就是这样测定原子核大小的。

> **注意。** $q = 2k\\sin\\frac{\\theta}{2}$：先解出 $\\sin\\frac{\\theta}{2}$，再把角度加倍。`,
  ),
  minCases,
  ([E, [en, zh, A]]) => {
    const R = 1.2 * Math.cbrt(A);
    const k = E / HC_MEV;
    const s = 4.493 / (2 * k * R);
    const th = (2 * Math.asin(s)) / DEG;
    return {
      prompt: t(
        `Electrons of energy $${E}\\ \\mathrm{MeV}$ scatter from ${en}, taken as a uniform sphere of radius $1.2A^{1/3}\\ \\mathrm{fm}$. At what angle is the first minimum of the cross section? ($\\hbar c = 197.3\\ \\mathrm{MeV \\cdot fm}$; the first zero of the form factor is at $qR = 4.493$)`,
        `能量为 $${E}\\ \\mathrm{MeV}$ 的电子被${zh}散射，把它看作半径为 $1.2A^{1/3}\\ \\mathrm{fm}$ 的均匀球。截面的第一个极小在什么角度？（$\\hbar c = 197.3\\ \\mathrm{MeV \\cdot fm}$；形状因子的第一个零点在 $qR = 4.493$）`,
      ),
      answer: th,
      unit: "°",
      mistakes: [
        miss(th / 2, "That is θ/2; double it.", "那是 θ/2；要加倍。"),
        miss(Math.asin(Math.min(1, 4.493 / (k * R))) / DEG, "q = 2k sin(θ/2), not k sin θ.", "q = 2k sin(θ/2)，不是 k sin θ。"),
        miss(
          (2 * Math.asin(Math.min(1, Math.PI / (2 * k * R)))) / DEG,
          "The zero is at qR = 4.493, where tan qR = qR, not at π.",
          "零点在 qR = 4.493 处，即 tan qR = qR，不在 π。",
        ),
      ],
      reason: t(
        `$R = 1.2 \\times ${A}^{1/3} \\approx ${qv(R, "fm")}$ and $k = \\frac{${E}}{197.3} \\approx ${sh(k)}\\ \\mathrm{fm^{-1}}$.

$$\\sin\\frac{\\theta}{2} = \\frac{4.493}{2kR} \\approx ${sh(s)}, \\qquad \\theta \\approx ${qv(th, "°")}.$$`,
        `$R = 1.2 \\times ${A}^{1/3} \\approx ${qv(R, "fm")}$，$k = \\frac{${E}}{197.3} \\approx ${sh(k)}\\ \\mathrm{fm^{-1}}$。

$$\\sin\\frac{\\theta}{2} = \\frac{4.493}{2kR} \\approx ${sh(s)}, \\qquad \\theta \\approx ${qv(th, "°")}.$$`,
      ),
      check: t(
        `Higher energies or bigger nuclei bring the minimum forward, as for light diffracting around a disc. ✓`,
        `能量越高或原子核越大，极小越靠前，就像光绕圆盘衍射一样。✓`,
      ),
    };
  },
);

/** wellCases are the depth V₀ in MeV and the radius R in fm of a weak square well. */
const wellCases: readonly (readonly [number, number])[] = [
  [5, 1],
  [2, 1.5],
  [10, 0.8],
  [1, 2],
  [3, 1.2],
  [0.5, 3],
  [8, 1],
  [4, 1.5],
  [20, 0.5],
  [1.5, 2.5],
  [6, 0.9],
  [0.2, 4],
];

const wellKP = quantityKP(
  "born-cross-section-of-a-square-well",
  t("The Born cross section of a square well", "方势阱的玻恩截面"),
  both(
    bornIntro,
    `At low energy, $qR \\ll 1$, so $\\sin qr \\approx qr$ and the amplitude no longer depends on angle:

$$f = -\\frac{2m}{\\hbar^{2}}\\int_0^{\\infty} r^{2}V(r)\\,dr.$$

For a square well $V = -V_0$ inside $r < R$ that gives $f = \\frac{2m}{\\hbar^{2}}\\frac{V_0R^{3}}{3}$, isotropic scattering, and

$$\\sigma = 4\\pi|f|^{2}.$$

The Born approximation holds while $\\frac{V_0R^{2}}{\\hbar^{2}/2m} \\ll 1$, so these wells are weak.

> **Watch out.** $\\frac{2m}{\\hbar^{2}} = \\frac{1}{20.72\\ \\mathrm{MeV \\cdot fm^{2}}}$: divide by $20.72$, do not multiply.`,
    `低能时 $qR \\ll 1$，所以 $\\sin qr \\approx qr$，振幅不再依赖角度：

$$f = -\\frac{2m}{\\hbar^{2}}\\int_0^{\\infty} r^{2}V(r)\\,dr.$$

对 $r < R$ 内 $V = -V_0$ 的方势阱，得 $f = \\frac{2m}{\\hbar^{2}}\\frac{V_0R^{3}}{3}$，散射各向同性，

$$\\sigma = 4\\pi|f|^{2}.$$

玻恩近似在 $\\frac{V_0R^{2}}{\\hbar^{2}/2m} \\ll 1$ 时成立，所以这些势阱是弱的。

> **注意。** $\\frac{2m}{\\hbar^{2}} = \\frac{1}{20.72\\ \\mathrm{MeV \\cdot fm^{2}}}$：要除以 $20.72$，不要乘。`,
  ),
  wellCases,
  ([V0, R]) => {
    const f = (V0 * R ** 3) / (3 * H2MN);
    const sig = 4 * Math.PI * f * f;
    return {
      prompt: t(
        `A slow nucleon scatters from a weak attractive square well of depth $${V0}\\ \\mathrm{MeV}$ and radius $${R}\\ \\mathrm{fm}$. In the Born approximation, what is the total cross section? ($\\frac{\\hbar^{2}}{2m} = 20.72\\ \\mathrm{MeV \\cdot fm^{2}}$)`,
        `慢核子被深 $${V0}\\ \\mathrm{MeV}$、半径 $${R}\\ \\mathrm{fm}$ 的弱吸引方势阱散射。在玻恩近似下，总截面是多少？（$\\frac{\\hbar^{2}}{2m} = 20.72\\ \\mathrm{MeV \\cdot fm^{2}}$）`,
      ),
      answer: sig,
      unit: "fm^2",
      mistakes: [
        miss(Math.PI * f * f, "Integrate |f|² over all 4π of solid angle: σ = 4π|f|².", "要对整个 4π 立体角积分 |f|²：σ = 4π|f|²。"),
        miss(4 * Math.PI * f, "Square the amplitude: σ = 4π|f|².", "振幅要平方：σ = 4π|f|²。"),
        miss(4 * Math.PI * (f * 3) ** 2, "∫₀ᴿ r² dr = R³/3, with the ⅓.", "∫₀ᴿ r² dr = R³/3，要有 ⅓。"),
      ],
      reason: t(
        `$$f = \\frac{V_0R^{3}}{3 \\times 20.72} = \\frac{${V0} \\times ${R}^{3}}{62.16}\\ \\mathrm{fm} \\approx ${qv(f, "fm")},$$

so $\\sigma = 4\\pi f^{2} \\approx ${qv(sig, "fm^2")}$.`,
        `$$f = \\frac{V_0R^{3}}{3 \\times 20.72} = \\frac{${V0} \\times ${R}^{3}}{62.16}\\ \\mathrm{fm} \\approx ${qv(f, "fm")},$$

所以 $\\sigma = 4\\pi f^{2} \\approx ${qv(sig, "fm^2")}$。`,
      ),
      check: t(
        `$\\frac{V_0R^{2}}{20.72} = ${sh((V0 * R * R) / H2MN)}$ is small, so the Born approximation applies, and $f$ is small beside $R$. ✓`,
        `$\\frac{V_0R^{2}}{20.72} = ${sh((V0 * R * R) / H2MN)}$ 很小，所以玻恩近似适用，$f$ 与 $R$ 相比也很小。✓`,
      ),
    };
  },
);

/** gaussCases are the nucleon's energy in MeV, the range a in fm and the angle in degrees. */
const gaussCases: readonly (readonly [number, number, number])[] = [
  [10, 1, 30],
  [20, 1, 60],
  [5, 2, 45],
  [50, 0.8, 30],
  [2, 1.5, 90],
  [30, 1.2, 40],
  [100, 0.5, 20],
  [8, 1, 90],
  [15, 2, 25],
  [40, 1, 50],
  [1, 3, 60],
  [25, 0.7, 70],
];

const gaussKP = quantityKP(
  "falloff-of-gaussian-scattering",
  t("The falloff of scattering by a Gaussian potential", "高斯势散射随角度的衰减"),
  both(
    bornIntro,
    `For $V = V_0e^{-r^{2}/a^{2}}$ the Fourier transform is again a Gaussian:

$$f(\\theta) = -\\frac{2m}{\\hbar^{2}}\\frac{\\sqrt{\\pi}V_0a^{3}}{4}e^{-q^{2}a^{2}/4}, \\qquad \\frac{d\\sigma/d\\Omega(\\theta)}{d\\sigma/d\\Omega(0)} = e^{-q^{2}a^{2}/2}.$$

The ratio needs no depth at all — only the range and $q$. Measuring how fast scattering falls with angle measures the size of the target.

> **Watch out.** The amplitude falls as $e^{-q^{2}a^{2}/4}$; the cross section, its square, as $e^{-q^{2}a^{2}/2}$.`,
    `对 $V = V_0e^{-r^{2}/a^{2}}$，傅里叶变换仍是高斯函数：

$$f(\\theta) = -\\frac{2m}{\\hbar^{2}}\\frac{\\sqrt{\\pi}V_0a^{3}}{4}e^{-q^{2}a^{2}/4}, \\qquad \\frac{d\\sigma/d\\Omega(\\theta)}{d\\sigma/d\\Omega(0)} = e^{-q^{2}a^{2}/2}.$$

这个比值完全不需要深度——只要力程和 $q$。测量散射随角度衰减得多快，就测出了靶的大小。

> **注意。** 振幅按 $e^{-q^{2}a^{2}/4}$ 衰减；截面是它的平方，按 $e^{-q^{2}a^{2}/2}$ 衰减。`,
  ),
  gaussCases,
  ([E, a, th]) => {
    const k2 = E / H2MN;
    const q2 = 4 * k2 * Math.sin((th * DEG) / 2) ** 2;
    const r = Math.exp((-q2 * a * a) / 2);
    return {
      prompt: t(
        `A nucleon of energy $${E}\\ \\mathrm{MeV}$ scatters from the potential $V_0e^{-r^{2}/a^{2}}$ with $a = ${a}\\ \\mathrm{fm}$. In the Born approximation, what is the ratio of $\\frac{d\\sigma}{d\\Omega}$ at $${th}^{\\circ}$ to its value straight ahead? ($\\frac{\\hbar^{2}}{2m} = 20.72\\ \\mathrm{MeV \\cdot fm^{2}}$)`,
        `能量为 $${E}\\ \\mathrm{MeV}$ 的核子被势 $V_0e^{-r^{2}/a^{2}}$ 散射，$a = ${a}\\ \\mathrm{fm}$。在玻恩近似下，$${th}^{\\circ}$ 处的 $\\frac{d\\sigma}{d\\Omega}$ 与正前方之比是多少？（$\\frac{\\hbar^{2}}{2m} = 20.72\\ \\mathrm{MeV \\cdot fm^{2}}$）`,
      ),
      answer: r,
      unit: "",
      mistakes: [
        miss(Math.exp((-q2 * a * a) / 4), "That is the amplitude ratio; square it.", "那是振幅之比；要平方。"),
        miss(Math.exp((-k2 * Math.sin(th * DEG) ** 2 * a * a) / 2), "q = 2k sin(θ/2), not k sin θ.", "q = 2k sin(θ/2)，不是 k sin θ。"),
        miss(
          Math.exp((-4 * (E / 41.44) * Math.sin((th * DEG) / 2) ** 2 * a * a) / 2),
          "k² = E/(ħ²/2m) = E/20.72 fm⁻².",
          "k² = E/(ħ²/2m) = E/20.72 fm⁻²。",
        ),
      ],
      reason: t(
        `$k^{2} = \\frac{${E}}{20.72} \\approx ${sh(k2)}\\ \\mathrm{fm^{-2}}$, so $q^{2} = 4k^{2}\\sin^{2}${th / 2}^{\\circ} \\approx ${sh(q2)}\\ \\mathrm{fm^{-2}}$ and $\\frac{q^{2}a^{2}}{2} \\approx ${sh((q2 * a * a) / 2)}$.

$$\\frac{d\\sigma/d\\Omega(${th}^{\\circ})}{d\\sigma/d\\Omega(0)} = e^{-${sh((q2 * a * a) / 2)}} \\approx ${sh(r)}.$$`,
        `$k^{2} = \\frac{${E}}{20.72} \\approx ${sh(k2)}\\ \\mathrm{fm^{-2}}$，所以 $q^{2} = 4k^{2}\\sin^{2}${th / 2}^{\\circ} \\approx ${sh(q2)}\\ \\mathrm{fm^{-2}}$，$\\frac{q^{2}a^{2}}{2} \\approx ${sh((q2 * a * a) / 2)}$。

$$\\frac{d\\sigma/d\\Omega(${th}^{\\circ})}{d\\sigma/d\\Omega(0)} = e^{-${sh((q2 * a * a) / 2)}} \\approx ${sh(r)}.$$`,
      ),
      check: t(
        `Between $0$ and $1$: scattering is strongest forward and falls the faster, the larger $ka$. ✓`,
        `在 $0$ 与 $1$ 之间：正前方散射最强，$ka$ 越大衰减越快。✓`,
      ),
    };
  },
);

/** bornApproximationForCentralPotentials teaches the Born approximation for central potentials: nuclear form factors, weak wells and Gaussian potentials. */
export const bornApproximationForCentralPotentials: TopicDef = {
  id: "born-approximation-for-central-potentials",
  title: t("The Born Approximation for Central Potentials", "中心势的玻恩近似"),
  summary: t(
    "Use f(θ) = −(2m/ħ²q)∫rV sin(qr) dr to find the first diffraction minimum of a nucleus, the low-energy cross section of a weak well, and the angular falloff for a Gaussian potential.",
    "用 f(θ) = −(2m/ħ²q)∫rV sin(qr) dr 求原子核的第一个衍射极小、弱势阱的低能截面，以及高斯势散射随角度的衰减。",
  ),
  strand: "modern",
  prerequisites: ["partial-waves-and-the-born-approximation"],
  encompasses: [],
  intro: t(
    `When a potential is weak, a scattered wave is just the Fourier transform of the potential, taken at the momentum the particle gave up. That one idea turns scattering experiments into pictures of targets.

The momentum transfer $q = 2k\\sin\\frac{\\theta}{2}$ is the only variable that matters. Large $q$ probes small distances, which is why higher energies see finer detail.

In this lesson you locate the diffraction minimum that measures a nucleus, compute the cross section of a weak well, and find how scattering by a Gaussian falls with angle.`,
    `势很弱时，散射波就是势的傅里叶变换，在粒子交出的动量处取值。这个思想把散射实验变成了靶的图像。

动量转移 $q = 2k\\sin\\frac{\\theta}{2}$ 是唯一要紧的变量。$q$ 大就探测小距离，所以能量越高看到的细节越精细。

这节课确定测量原子核大小的衍射极小，计算弱势阱的截面，并求高斯势散射随角度怎样衰减。`,
  ),
  knowledgePoints: [minKP, wellKP, gaussKP],
};

// Low-energy scattering and resonances

const lowIntro = t(
  `In partial waves the cross section is $\\sigma = \\frac{4\\pi}{k^{2}}\\sum_l(2l + 1)\\sin^{2}\\delta_l$. At low energy only the s wave scatters, and its phase shift behaves as $\\delta_0 \\approx -ka$, where $a$ is the **scattering length**. Then

$$\\sigma \\to 4\\pi a^{2} \\qquad (k \\to 0),$$

a constant: four times the geometric cross section of a sphere of radius $|a|$. A large $|a|$ signals a bound or nearly bound state near zero energy. Whatever the potential, no partial wave can scatter more than $\\sin^{2}\\delta_l = 1$ allows; near a **resonance** $\\delta_l$ passes through $90^{\\circ}$ and the cross section reaches that limit.`,
  `用分波表示，截面为 $\\sigma = \\frac{4\\pi}{k^{2}}\\sum_l(2l + 1)\\sin^{2}\\delta_l$。低能时只有 s 波散射，它的相移表现为 $\\delta_0 \\approx -ka$，$a$ 称为**散射长度**。于是

$$\\sigma \\to 4\\pi a^{2} \\qquad (k \\to 0),$$

是一个常数：半径为 $|a|$ 的球的几何截面的四倍。$|a|$ 很大意味着零能附近有束缚态或准束缚态。无论势是什么，任何分波的散射都不能超过 $\\sin^{2}\\delta_l = 1$ 所允许的；在**共振**附近 $\\delta_l$ 经过 $90^{\\circ}$，截面达到这个极限。`,
);

/** lengthCases are the system's names and its s-wave scattering length in fm. */
const lengthCases: readonly (readonly [string, string, number])[] = [
  ["a neutron and a proton in the spin singlet", "自旋单态的中子和质子", -23.7],
  ["a neutron and a proton in the spin triplet", "自旋三重态的中子和质子", 5.42],
  ["a neutron and a deuteron in the quartet state", "四重态的中子和氘核", 6.35],
  ["a neutron and a deuteron in the doublet state", "二重态的中子和氘核", 0.65],
  ["a neutron and a carbon-12 nucleus", "中子和碳-12 核", 6.1],
  ["a neutron and a lead-208 nucleus", "中子和铅-208 核", 9.5],
  ["a neutron and an oxygen-16 nucleus", "中子和氧-16 核", 5.5],
  ["a neutron and an aluminium-27 nucleus", "中子和铝-27 核", 3.3],
  ["a neutron and an iron-56 nucleus", "中子和铁-56 核", 9.8],
  ["a neutron and a nickel-58 nucleus", "中子和镍-58 核", 14.2],
  ["a neutron and a silicon-28 nucleus", "中子和硅-28 核", 4],
  ["a neutron and a calcium-40 nucleus", "中子和钙-40 核", 4.7],
];

const lengthKP = quantityKP(
  "cross-section-from-the-scattering-length",
  t("The cross section from the scattering length", "由散射长度求截面"),
  both(
    lowIntro,
    `One number, $a$, fixes all low-energy scattering: $\\sigma = 4\\pi a^{2}$. The sign of $a$ matters for bound states and for the behaviour of ultracold gases, but not for the cross section. Nuclear scattering lengths are femtometres; those of ultracold atoms are nanometres, and near a Feshbach resonance they can be tuned with a magnetic field.

> **Watch out.** $4\\pi a^{2}$, not $\\pi a^{2}$: low-energy waves see the target four times as large as a classical particle would.`,
    `一个数 $a$ 决定了全部低能散射：$\\sigma = 4\\pi a^{2}$。$a$ 的符号对束缚态和超冷气体的行为很重要，对截面却没有影响。原子核的散射长度是飞米量级；超冷原子的散射长度是纳米量级，在费什巴赫共振附近可以用磁场调节。

> **注意。** 是 $4\\pi a^{2}$，不是 $\\pi a^{2}$：低能波看到的靶是经典粒子所见的四倍大。`,
  ),
  lengthCases,
  ([en, zh, a]) => {
    const sig = 4 * Math.PI * a * a;
    const u = "fm";
    const unit = "fm^2";
    return {
      prompt: t(
        `Take the s-wave scattering length of ${en} as $${a}\\ \\mathrm{${u}}$. What is their scattering cross section at very low energy?`,
        `取${zh}的 s 波散射长度为 $${a}\\ \\mathrm{${u}}$。极低能时它们的散射截面是多少？`,
      ),
      answer: sig,
      unit,
      mistakes: [
        miss(
          Math.PI * a * a,
          "Low-energy scattering gives 4πa², four times the geometric πa².",
          "低能散射给出 4πa²，是几何截面 πa² 的四倍。",
        ),
        miss(4 * Math.PI * Math.abs(a), "Square the scattering length.", "散射长度要平方。"),
        miss(2 * Math.PI * a * a, "σ = 4π sin²δ₀/k² with δ₀ = −ka gives 4πa².", "σ = 4π sin²δ₀/k²，δ₀ = −ka，得 4πa²。"),
      ],
      reason: t(
        `$$\\sigma = 4\\pi a^{2} = 4\\pi \\times (${a})^{2} \\approx ${qv(sig, unit)}.$$`,
        `$$\\sigma = 4\\pi a^{2} = 4\\pi \\times (${a})^{2} \\approx ${qv(sig, unit)}.$$`,
      ),
      check: t(
        `The sign of $a$ drops out, and $\\sigma$ is $4$ times the disc of radius $|a|$, $\\pi a^{2} = ${sh(Math.PI * a * a)}\\ \\mathrm{${u}^{2}}$. ✓`,
        `$a$ 的符号消失了，$\\sigma$ 是半径为 $|a|$ 的圆盘 $\\pi a^{2} = ${sh(Math.PI * a * a)}\\ \\mathrm{${u}^{2}}$ 的 $4$ 倍。✓`,
      ),
    };
  },
);

/** unitarityCases are the neutron's energy in MeV and the partial wave l. */
const unitarityCases: readonly (readonly [number, number])[] = [
  [1, 0],
  [0.1, 0],
  [2, 1],
  [5, 2],
  [0.5, 1],
  [10, 3],
  [0.01, 0],
  [3, 2],
  [20, 4],
  [1, 1],
  [0.2, 0],
  [8, 1],
];

const unitarityKP = quantityKP(
  "the-unitarity-limit",
  t("The unitarity limit", "幺正极限"),
  both(
    lowIntro,
    `Since $\\sin^{2}\\delta_l \\le 1$, a single partial wave can contribute at most

$$\\sigma_{l,\\max} = \\frac{4\\pi(2l + 1)}{k^{2}},$$

reached when $\\delta_l = 90^{\\circ}$. Conservation of probability forbids more. For slow neutrons the limit, set by the wavelength and not by the nucleus, can be thousands of times the nucleus's geometric size.

> **Watch out.** Include the $2l + 1$ and use $k^{2}$, not $k$: for a nucleon $k^{2} = \\frac{E}{20.72\\ \\mathrm{MeV \\cdot fm^{2}}}$.`,
    `由于 $\\sin^{2}\\delta_l \\le 1$，单个分波的贡献最多为

$$\\sigma_{l,\\max} = \\frac{4\\pi(2l + 1)}{k^{2}},$$

在 $\\delta_l = 90^{\\circ}$ 时达到。概率守恒禁止超过它。对慢中子，这个极限由波长而不是原子核决定，可以是原子核几何大小的成千上万倍。

> **注意。** 要包括 $2l + 1$，并用 $k^{2}$ 而不是 $k$：对核子 $k^{2} = \\frac{E}{20.72\\ \\mathrm{MeV \\cdot fm^{2}}}$。`,
  ),
  unitarityCases,
  ([E, l]) => {
    const k2 = E / H2MN;
    const sig = (4 * Math.PI * (2 * l + 1)) / k2;
    return {
      prompt: t(
        `A neutron of energy $${E}\\ \\mathrm{MeV}$ scatters from a heavy nucleus. What is the largest cross section the $l = ${l}$ partial wave can contribute? ($\\frac{\\hbar^{2}}{2m} = 20.72\\ \\mathrm{MeV \\cdot fm^{2}}$; neglect the nucleus's recoil)`,
        `能量为 $${E}\\ \\mathrm{MeV}$ 的中子被重核散射。$l = ${l}$ 分波最多能贡献多大的截面？（$\\frac{\\hbar^{2}}{2m} = 20.72\\ \\mathrm{MeV \\cdot fm^{2}}$；忽略原子核的反冲）`,
      ),
      answer: sig,
      unit: "fm^2",
      mistakes: [
        ...(l > 0
          ? [
              miss(
                (4 * Math.PI) / k2,
                "Each l carries 2l + 1 orientations: multiply by 2l + 1.",
                "每个 l 有 2l + 1 个取向：要乘以 2l + 1。",
              ),
            ]
          : []),
        miss((Math.PI * (2 * l + 1)) / k2, "The limit is 4π(2l + 1)/k², not π(2l + 1)/k².", "极限是 4π(2l + 1)/k²，不是 π(2l + 1)/k²。"),
        miss((4 * Math.PI * (2 * l + 1)) / Math.sqrt(k2), "Divide by k², not k.", "除以 k²，不是 k。"),
        miss(4 * Math.PI * (2 * l + 1) * E * H2MN, "k² = E/20.72 fm⁻²: divide E by 20.72.", "k² = E/20.72 fm⁻²：要用 E 除以 20.72。"),
      ],
      reason: t(
        `$k^{2} = \\frac{${E}}{20.72} \\approx ${sh(k2)}\\ \\mathrm{fm^{-2}}$.

$$\\sigma_{${l},\\max} = \\frac{4\\pi \\times ${2 * l + 1}}{${sh(k2)}} \\approx ${qv(sig, "fm^2")}.$$`,
        `$k^{2} = \\frac{${E}}{20.72} \\approx ${sh(k2)}\\ \\mathrm{fm^{-2}}$。

$$\\sigma_{${l},\\max} = \\frac{4\\pi \\times ${2 * l + 1}}{${sh(k2)}} \\approx ${qv(sig, "fm^2")}.$$`,
      ),
      check: t(
        `It is $(2l + 1)$ times $\\frac{4\\pi}{k^{2}}$, with $\\frac{1}{k} \\approx ${sh(1 / Math.sqrt(k2))}\\ \\mathrm{fm}$: slower neutrons, longer wavelengths, larger limits. ✓`,
        `它是 $\\frac{4\\pi}{k^{2}}$ 的 $(2l + 1)$ 倍，$\\frac{1}{k} \\approx ${sh(1 / Math.sqrt(k2))}\\ \\mathrm{fm}$：中子越慢，波长越长，极限越大。✓`,
      ),
    };
  },
);

/** resonanceCases are the resonance's name, its width Γ in meV and the fraction of the peak asked. */
const resonanceCases: readonly (readonly [string, string, number, number])[] = [
  ["the 6.67 eV neutron resonance of uranium-238", "铀-238 的 6.67 eV 中子共振", 25, 0.5],
  ["the 6.67 eV neutron resonance of uranium-238", "铀-238 的 6.67 eV 中子共振", 25, 0.1],
  ["the 0.178 eV neutron resonance of cadmium-113", "镉-113 的 0.178 eV 中子共振", 113, 0.5],
  ["the 0.178 eV neutron resonance of cadmium-113", "镉-113 的 0.178 eV 中子共振", 113, 0.2],
  ["the 0.178 eV neutron resonance of cadmium-113", "镉-113 的 0.178 eV 中子共振", 113, 0.9],
  ["the 4.9 eV neutron resonance of gold-197", "金-197 的 4.9 eV 中子共振", 140, 0.5],
  ["the 4.9 eV neutron resonance of gold-197", "金-197 的 4.9 eV 中子共振", 140, 0.05],
  ["the 1.46 eV neutron resonance of indium-115", "铟-115 的 1.46 eV 中子共振", 75, 0.3],
  ["the 20.9 eV neutron resonance of uranium-238", "铀-238 的 20.9 eV 中子共振", 34, 0.5],
  ["the 0.296 eV neutron resonance of plutonium-239", "钚-239 的 0.296 eV 中子共振", 100, 0.1],
  ["the 1.46 eV neutron resonance of indium-115", "铟-115 的 1.46 eV 中子共振", 75, 0.8],
  ["the 20.9 eV neutron resonance of uranium-238", "铀-238 的 20.9 eV 中子共振", 34, 0.02],
];

const resonanceKP: KnowledgePointDef = {
  ...quantityKP(
    "breit-wigner-resonance",
    t("The Breit–Wigner resonance", "布雷特–维格纳共振"),
    both(
      lowIntro,
      `Near a resonance at energy $E_R$ with width $\\Gamma$, the phase shift sweeps through $90^{\\circ}$ as $\\tan\\delta = \\frac{\\Gamma/2}{E_R - E}$, and the cross section follows the **Breit–Wigner** shape

$$\\sigma(E) = \\sigma_{\\text{peak}}\\,\\frac{(\\Gamma/2)^{2}}{(E - E_R)^{2} + (\\Gamma/2)^{2}}.$$

It falls to half the peak at $E = E_R \\pm \\frac{\\Gamma}{2}$, so $\\Gamma$ is the full width at half maximum, and the state lives for $\\tau = \\frac{\\hbar}{\\Gamma}$.

{{figure 0}}

Solving for the energy at which $\\sigma$ is a fraction $f$ of the peak,

$$E - E_R = \\pm\\frac{\\Gamma}{2}\\sqrt{\\frac{1}{f} - 1}.$$

> **Watch out.** $\\Gamma$ is the **full** width: half-maximum lies $\\frac{\\Gamma}{2}$ from the peak, not $\\Gamma$.`,
      `在能量为 $E_R$、宽度为 $\\Gamma$ 的共振附近，相移按 $\\tan\\delta = \\frac{\\Gamma/2}{E_R - E}$ 扫过 $90^{\\circ}$，截面呈**布雷特–维格纳**形状

$$\\sigma(E) = \\sigma_{\\text{peak}}\\,\\frac{(\\Gamma/2)^{2}}{(E - E_R)^{2} + (\\Gamma/2)^{2}}.$$

在 $E = E_R \\pm \\frac{\\Gamma}{2}$ 处它降到峰值的一半，所以 $\\Gamma$ 是半高全宽，这个态的寿命为 $\\tau = \\frac{\\hbar}{\\Gamma}$。

{{figure 0}}

解出截面为峰值的 $f$ 倍时的能量，

$$E - E_R = \\pm\\frac{\\Gamma}{2}\\sqrt{\\frac{1}{f} - 1}.$$

> **注意。** $\\Gamma$ 是**全**宽：半高处离峰 $\\frac{\\Gamma}{2}$，不是 $\\Gamma$。`,
    ),
    resonanceCases,
    ([en, zh, G, f]) => {
      const d = (G / 2) * Math.sqrt(1 / f - 1);
      return {
        prompt: t(
          `For ${en}, take the width $\\Gamma = ${G}\\ \\mathrm{meV}$ and a Breit–Wigner shape. How far above the peak energy has the cross section fallen to $${f}$ of its peak value?`,
          `对${zh}，取宽度 $\\Gamma = ${G}\\ \\mathrm{meV}$，形状为布雷特–维格纳形。在峰值能量之上多远处，截面降到峰值的 $${f}$？`,
        ),
        answer: d,
        unit: "meV",
        mistakes: [
          miss(G * Math.sqrt(1 / f - 1), "Γ is the full width; use Γ/2.", "Γ 是全宽；要用 Γ/2。"),
          miss((G / 2) * (1 / f - 1), "Take the square root: (E − E_R)² = (Γ/2)²(1/f − 1).", "要开平方：(E − E_R)² = (Γ/2)²(1/f − 1)。"),
          miss(
            (G / 2) * Math.sqrt(1 / f),
            "σ/σ_peak = f gives 1/f − 1 under the root, not 1/f.",
            "σ/σ_peak = f 给出根号下 1/f − 1，不是 1/f。",
          ),
        ],
        reason: t(
          `$$E - E_R = \\frac{\\Gamma}{2}\\sqrt{\\frac{1}{f} - 1} = ${sh(G / 2)} \\times \\sqrt{\\frac{1}{${f}} - 1}\\ \\mathrm{meV} \\approx ${qv(d, "meV")}.$$`,
          `$$E - E_R = \\frac{\\Gamma}{2}\\sqrt{\\frac{1}{f} - 1} = ${sh(G / 2)} \\times \\sqrt{\\frac{1}{${f}} - 1}\\ \\mathrm{meV} \\approx ${qv(d, "meV")}.$$`,
        ),
        check: t(
          `Back: $\\frac{(\\Gamma/2)^{2}}{(E - E_R)^{2} + (\\Gamma/2)^{2}} = \\frac{${sh((G / 2) ** 2)}}{${sh(d * d)} + ${sh((G / 2) ** 2)}} \\approx ${sh((G / 2) ** 2 / (d * d + (G / 2) ** 2))}$. ✓`,
          `回代：$\\frac{(\\Gamma/2)^{2}}{(E - E_R)^{2} + (\\Gamma/2)^{2}} = \\frac{${sh((G / 2) ** 2)}}{${sh(d * d)} + ${sh((G / 2) ** 2)}} \\approx ${sh((G / 2) ** 2 / (d * d + (G / 2) ** 2))}$。✓`,
        ),
      };
    },
  ),
  figures: [resonanceFigure],
};

/** lowEnergyScatteringAndResonances teaches low-energy scattering: the scattering length, the unitarity limit and Breit–Wigner resonances. */
export const lowEnergyScatteringAndResonances: TopicDef = {
  id: "low-energy-scattering-and-resonances",
  title: t("Low-Energy Scattering and Resonances", "低能散射与共振"),
  summary: t(
    "Find the low-energy cross section 4πa² from the scattering length, the unitarity limit 4π(2l + 1)/k² of a partial wave, and the energies around a Breit–Wigner resonance.",
    "由散射长度求低能截面 4πa²，求分波的幺正极限 4π(2l + 1)/k²，以及布雷特–维格纳共振附近的能量。",
  ),
  strand: "modern",
  prerequisites: ["partial-waves-and-the-born-approximation"],
  encompasses: [],
  intro: t(
    `At low energy the details of a potential wash out. A single length, the scattering length, says everything about how slow particles scatter, from neutrons on protons to atoms in a Bose–Einstein condensate.

At higher energies a partial wave can resonate, its phase shift sweeping through $90^{\\circ}$ and the cross section climbing to the most that quantum mechanics allows.

In this lesson you compute cross sections from scattering lengths, find the unitarity limit of a partial wave, and read the shape of a resonance.`,
    `低能时，势的细节被抹平了。一个长度——散射长度——就说明了慢粒子怎样散射的一切，从中子与质子到玻色–爱因斯坦凝聚体中的原子。

能量更高时，某个分波会发生共振，相移扫过 $90^{\\circ}$，截面升到量子力学允许的最大值。

这节课由散射长度计算截面，求分波的幺正极限，并读出共振的形状。`,
  ),
  knowledgePoints: [lengthKP, unitarityKP, resonanceKP],
};
