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
const rad = (deg: number): number => (deg * Math.PI) / 180;
const deg = (r: number): number => (r * 180) / Math.PI;
/** tex writes the same formula in both languages. */
const tex = (s: string): Text => t(`$${s}$`, `$${s}$`);

/** HB2M is ħ²/2mₑ for an electron, in eV·nm². */
const HB2M = 0.0380998;
/** BOX is the ground-state energy π²ħ²/2mₑL² of an electron in a box of width 1 nm, in eV. */
const BOX = Math.PI ** 2 * HB2M;
/** H_EVFS is Planck's constant in eV·fs. */
const H_EVFS = 4.135667696;
/** HBAR_EVFS is ħ in eV·fs. */
const HBAR_EVFS = 0.6582119569;
/** HBAR_M is ħ/mₑ in nm²/fs. */
const HBAR_M = 0.115768;
const C_KMS = 299792.458;
const MEC2 = 510998.95;
const constants = t(
  "Take $\\hbar^2/2m_e = 0.0381\\ \\mathrm{eV{\\cdot}nm^2}$ for an electron.",
  "电子取 $\\hbar^2/2m_e = 0.0381\\ \\mathrm{eV{\\cdot}nm^2}$。",
);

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

/** withT appends a sentence in both languages to a prompt. */
const withT = (a: Text, b: Text): Text => t(`${a.en} ${b.en}`, `${a["zh-CN"]}${b["zh-CN"]}`);

/** sit builds a bank item whose answer and wrong options are formulas. */
const sit = (q: Text, a: string, wrong: readonly [string, string, string][], reasonEn: string, reasonZh: string): Situation => ({
  q,
  a: tex(a),
  wrong: wrong.map(([f, en, zh]) => ({ text: tex(f), why: t(en, zh) })),
  reason: t(reasonEn, reasonZh),
});

/** sample lists points of a function from 0 to xMax for a graph. */
const sample = (f: (x: number) => number, xMax: number, n = 400): [number, number][] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const x = (xMax * i) / n;
    return [x, f(x)];
  });

const r2 = (x: number) => Math.round(x * 100) / 100;
const svgText = (x: number, y: number, s: string, anchor = "middle") =>
  `<text x="${r2(x)}" y="${r2(y)}" stroke="none" fill="currentColor" text-anchor="${anchor}">${s}</text>`;
const arrowHead = (x: number, y: number, dx: number, dy: number, size = 7) => {
  const l = Math.hypot(dx, dy);
  const ux = dx / l;
  const uy = dy / l;
  const bx = x - ux * size;
  const by = y - uy * size;
  return `<polygon points="${r2(x)},${r2(y)} ${r2(bx - uy * size * 0.45)},${r2(by + ux * size * 0.45)} ${r2(bx + uy * size * 0.45)},${r2(by - ux * size * 0.45)}" fill="currentColor" stroke="none"/>`;
};
const svgOpen = (w: number, h: number) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" font-size="13" text-anchor="middle">`;
/** path joins points into an SVG polyline. */
const polyline = (pts: readonly (readonly [number, number])[], extra = ""): string =>
  `<polyline points="${pts.map(([x, y]) => `${r2(x)},${r2(y)}`).join(" ")}"${extra}/>`;
/** frac writes a ratio of whole numbers in lowest terms as LaTeX. */
const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const frac = (p: number, q: number): string => {
  const d = gcd(p, q);
  const [a, b] = [p / d, q / d];
  return b === 1 ? `${a}` : `${a < 0 ? "-" : ""}\\tfrac{${Math.abs(a)}}{${b}}`;
};

// The Schrödinger equation and stationary states

const phaseCases: readonly number[] = [1, 2.5, 0.5, 13.6, 3.4, 0.2, 7, 1.51, 0.85, 4, 10, 0.05];

const phaseKP = quantityKP(
  "period-of-a-stationary-state",
  t("The period of a stationary state's phase", "定态相位的周期"),
  t(
    `The wave function obeys the **time-dependent Schrödinger equation**

$$i\\hbar\\frac{\\partial\\Psi}{\\partial t} = -\\frac{\\hbar^2}{2m}\\frac{\\partial^2\\Psi}{\\partial x^2} + V\\Psi.$$

When $V$ does not depend on time, separating variables gives the **stationary states**

$$\\Psi(x, t) = \\psi(x)\\,e^{-iEt/\\hbar},$$

where $\\psi$ solves the time-independent equation $H\\psi = E\\psi$. The whole time dependence is a phase that turns once in

$$T = \\frac{2\\pi\\hbar}{E} = \\frac{h}{E}, \\qquad h = 4.136\\ \\mathrm{eV{\\cdot}fs}.$$

> **Watch out.** Use $h = 2\\pi\\hbar$, not $\\hbar$, for a full turn of the phase. This overall phase cannot be observed by itself; only differences of energies show up in measurements.`,
    `波函数满足**含时薛定谔方程**

$$i\\hbar\\frac{\\partial\\Psi}{\\partial t} = -\\frac{\\hbar^2}{2m}\\frac{\\partial^2\\Psi}{\\partial x^2} + V\\Psi。$$

当 $V$ 与时间无关时，分离变量得到**定态**

$$\\Psi(x, t) = \\psi(x)\\,e^{-iEt/\\hbar}，$$

其中 $\\psi$ 满足定态方程 $H\\psi = E\\psi$。全部时间依赖只是一个相位，它转一圈用时

$$T = \\frac{2\\pi\\hbar}{E} = \\frac{h}{E}, \\qquad h = 4.136\\ \\mathrm{eV{\\cdot}fs}。$$

> **注意。** 相位转一整圈要用 $h = 2\\pi\\hbar$，不是 $\\hbar$。这个整体相位本身观测不到；测量中只出现能量之差。`,
  ),
  phaseCases,
  (E) => {
    const T = H_EVFS / E;
    return {
      prompt: t(
        `A stationary state has energy $${E}\\ \\mathrm{eV}$. How long does the phase factor $e^{-iEt/\\hbar}$ take to turn once round? Take $h = 4.136\\ \\mathrm{eV{\\cdot}fs}$.`,
        `某定态的能量为 $${E}\\ \\mathrm{eV}$。相位因子 $e^{-iEt/\\hbar}$ 转一圈需要多长时间？取 $h = 4.136\\ \\mathrm{eV{\\cdot}fs}$。`,
      ),
      answer: T,
      unit: "fs",
      mistakes: [
        miss(HBAR_EVFS / E, "ħ/E is the time for one radian; a full turn is 2πħ/E = h/E.", "ħ/E 是转一弧度的时间；转一圈是 2πħ/E = h/E。"),
        miss(E / H_EVFS, "That is the frequency E/h; the period is its inverse.", "这是频率 E/h；周期是它的倒数。"),
      ],
      reason: t(
        `The phase $Et/\\hbar$ grows by $2\\pi$ when $t = 2\\pi\\hbar/E = h/E = 4.136/${E} = ${qv(T, "fs")}$.`,
        `当 $t = 2\\pi\\hbar/E = h/E = 4.136/${E} = ${qv(T, "fs")}$ 时，相位 $Et/\\hbar$ 增加 $2\\pi$。`,
      ),
      check: t(
        `The angular frequency is $E/\\hbar = ${qv(E / HBAR_EVFS, "rad/fs")}$, and $2\\pi$ divided by it gives $${sh((2 * Math.PI * HBAR_EVFS) / E)}\\ \\mathrm{fs}$ again. ✓`,
        `角频率为 $E/\\hbar = ${qv(E / HBAR_EVFS, "rad/fs")}$，$2\\pi$ 除以它又得 $${sh((2 * Math.PI * HBAR_EVFS) / E)}\\ \\mathrm{fs}$。✓`,
      ),
    };
  },
);

const sloshCases: readonly { L: number; n1: number; n2: number }[] = [
  { L: 1, n1: 1, n2: 2 },
  { L: 0.5, n1: 1, n2: 2 },
  { L: 2, n1: 1, n2: 3 },
  { L: 1, n1: 2, n2: 3 },
  { L: 0.8, n1: 1, n2: 2 },
  { L: 1.5, n1: 2, n2: 4 },
  { L: 0.3, n1: 1, n2: 2 },
  { L: 1, n1: 1, n2: 4 },
  { L: 2.5, n1: 1, n2: 2 },
  { L: 0.6, n1: 2, n2: 3 },
  { L: 1.2, n1: 1, n2: 3 },
  { L: 0.4, n1: 3, n2: 4 },
];

const sloshKP = quantityKP(
  "oscillation-of-a-superposition",
  t("The oscillation of a superposition of two stationary states", "两个定态叠加的振荡"),
  t(
    `A sum of stationary states is still a solution, but no longer stationary:

$$\\Psi = c_1\\psi_1e^{-iE_1t/\\hbar} + c_2\\psi_2e^{-iE_2t/\\hbar}$$

has the probability density

$$|\\Psi|^2 = |c_1|^2\\psi_1^2 + |c_2|^2\\psi_2^2 + 2|c_1c_2|\\psi_1\\psi_2\\cos\\!\\left(\\frac{(E_2 - E_1)t}{\\hbar} + \\phi\\right),$$

which sloshes back and forth with the period

$$T = \\frac{h}{E_2 - E_1}.$$

For an electron in a box of width $L$, $E_n = n^2\\dfrac{\\pi^2\\hbar^2}{2mL^2} = n^2\\dfrac{0.376\\ \\mathrm{eV}}{(L/\\mathrm{nm})^2}$.

> **Watch out.** Only the **difference** of the energies appears: the common phase cancels in $|\\Psi|^2$.`,
    `定态之和仍是解，但不再是定态：

$$\\Psi = c_1\\psi_1e^{-iE_1t/\\hbar} + c_2\\psi_2e^{-iE_2t/\\hbar}$$

的概率密度为

$$|\\Psi|^2 = |c_1|^2\\psi_1^2 + |c_2|^2\\psi_2^2 + 2|c_1c_2|\\psi_1\\psi_2\\cos\\!\\left(\\frac{(E_2 - E_1)t}{\\hbar} + \\phi\\right)，$$

它以周期

$$T = \\frac{h}{E_2 - E_1}$$

来回晃动。宽为 $L$ 的盒中电子，$E_n = n^2\\dfrac{\\pi^2\\hbar^2}{2mL^2} = n^2\\dfrac{0.376\\ \\mathrm{eV}}{(L/\\mathrm{nm})^2}$。

> **注意。** 只出现能量之**差**：共同的相位在 $|\\Psi|^2$ 中消去。`,
  ),
  sloshCases,
  ({ L, n1, n2 }) => {
    const E1 = (BOX * n1 * n1) / (L * L);
    const E2 = (BOX * n2 * n2) / (L * L);
    const T = H_EVFS / (E2 - E1);
    return {
      prompt: t(
        `An electron in an infinite well of width $${L}\\ \\mathrm{nm}$ is in an equal mixture of the states $n = ${n1}$ and $n = ${n2}$. With what period does its probability density slosh back and forth? Take $E_1 = 0.376\\ \\mathrm{eV}$ for a $1\\ \\mathrm{nm}$ well and $h = 4.136\\ \\mathrm{eV{\\cdot}fs}$.`,
        `宽 $${L}\\ \\mathrm{nm}$ 的无限深势阱中，电子处于 $n = ${n1}$ 与 $n = ${n2}$ 两态的等量叠加。它的概率密度以多大周期来回晃动？宽 $1\\ \\mathrm{nm}$ 的势阱取 $E_1 = 0.376\\ \\mathrm{eV}$，$h = 4.136\\ \\mathrm{eV{\\cdot}fs}$。`,
      ),
      answer: T,
      unit: "fs",
      mistakes: [
        miss(H_EVFS / E2, "The density depends on E₂ − E₁, not on E₂ alone.", "密度取决于 E₂ − E₁，不只是 E₂。"),
        miss(H_EVFS / (E1 + E2), "The phases subtract in |Ψ|²: use the difference of the energies.", "在 |Ψ|² 中相位相减：要用能量之差。"),
        miss(HBAR_EVFS / (E2 - E1), "A full cycle needs h, not ħ.", "一个完整周期要用 h，不是 ħ。"),
      ],
      reason: t(
        `$E_n = n^2 \\times 0.376/${L}^2\\ \\mathrm{eV}$, so $E_${n1} = ${qv(E1, "eV")}$ and $E_${n2} = ${qv(E2, "eV")}$. Then $T = h/(E_${n2} - E_${n1}) = 4.136/${sh(E2 - E1)} = ${qv(T, "fs")}$.`,
        `$E_n = n^2 \\times 0.376/${L}^2\\ \\mathrm{eV}$，所以 $E_${n1} = ${qv(E1, "eV")}$，$E_${n2} = ${qv(E2, "eV")}$。于是 $T = h/(E_${n2} - E_${n1}) = 4.136/${sh(E2 - E1)} = ${qv(T, "fs")}$。`,
      ),
      check: t(
        `A narrower well has larger energies, a larger gap and so a faster slosh: $T$ grows as $L^2$. ✓`,
        `势阱越窄，能量越大，能级差越大，晃动越快：$T$ 与 $L^2$ 成正比。✓`,
      ),
    };
  },
);

type Steady = "constant" | "changes";
const steadyCategories: Record<Steady, Category> = {
  constant: {
    name: t("Constant in time", "不随时间变化"),
    not: t("Here the time dependence does not cancel: a phase is left over.", "这里时间依赖没有消去：剩下一个相位。"),
  },
  changes: {
    name: t("Changes in time", "随时间变化"),
    not: t("Here the phase e^(−iEt/ħ) cancels against its complex conjugate.", "这里相位 e^(−iEt/ħ) 与它的复共轭相消。"),
  },
};
const steadyCases: readonly Case<Steady>[] = [
  {
    q: t(
      "For a particle in a stationary state, does the probability density $|\\Psi(x,t)|^2$ change in time?",
      "粒子处于定态时，概率密度 $|\\Psi(x,t)|^2$ 随时间变化吗？",
    ),
    k: "constant",
    reason: t("$|\\psi e^{-iEt/\\hbar}|^2 = |\\psi|^2$: **constant**.", "$|\\psi e^{-iEt/\\hbar}|^2 = |\\psi|^2$：**不变**。"),
  },
  {
    q: t(
      "For a particle in a stationary state, does $\\langle x\\rangle$ change in time?",
      "粒子处于定态时，$\\langle x\\rangle$ 随时间变化吗？",
    ),
    k: "constant",
    reason: t("It is built from $|\\Psi|^2$, which is **constant**.", "它由 $|\\Psi|^2$ 算出，**不变**。"),
  },
  {
    q: t(
      "For a particle in a stationary state, does $\\langle p\\rangle$ change in time?",
      "粒子处于定态时，$\\langle p\\rangle$ 随时间变化吗？",
    ),
    k: "constant",
    reason: t(
      "$\\langle p\\rangle = m\\,d\\langle x\\rangle/dt = 0$: **constant**.",
      "$\\langle p\\rangle = m\\,d\\langle x\\rangle/dt = 0$：**不变**。",
    ),
  },
  {
    q: t(
      "For a particle in a stationary state, does $\\langle H\\rangle$ change in time?",
      "粒子处于定态时，$\\langle H\\rangle$ 随时间变化吗？",
    ),
    k: "constant",
    reason: t("It is always $E$: **constant**.", "它总是 $E$：**不变**。"),
  },
  {
    q: t(
      "For a particle in a stationary state, does the probability of finding it in the left half of a box change in time?",
      "粒子处于定态时，在盒子左半边找到它的概率随时间变化吗？",
    ),
    k: "constant",
    reason: t("It is an integral of $|\\Psi|^2$: **constant**.", "它是 $|\\Psi|^2$ 的积分：**不变**。"),
  },
  {
    q: t(
      "For a particle in a stationary state, does $\\langle x^2\\rangle$ change in time?",
      "粒子处于定态时，$\\langle x^2\\rangle$ 随时间变化吗？",
    ),
    k: "constant",
    reason: t(
      "Every expectation value of an operator without explicit time is **constant** in a stationary state.",
      "定态中，不显含时间的算符的期望值都**不变**。",
    ),
  },
  {
    q: t(
      "For a particle in a stationary state, does the wave function $\\Psi(x,t)$ itself change in time?",
      "粒子处于定态时，波函数 $\\Psi(x,t)$ 本身随时间变化吗？",
    ),
    k: "changes",
    reason: t(
      "Its phase $e^{-iEt/\\hbar}$ turns: $\\Psi$ **changes**, though nothing measurable does.",
      "它的相位 $e^{-iEt/\\hbar}$ 在转动：$\\Psi$ **变化**，尽管没有可测量的量变化。",
    ),
  },
  {
    q: t(
      "For a particle in a stationary state, does the real part of $\\Psi(x,t)$ change in time?",
      "粒子处于定态时，$\\Psi(x,t)$ 的实部随时间变化吗？",
    ),
    k: "changes",
    reason: t(
      "$\\mathrm{Re}\\,\\Psi = \\psi\\cos(Et/\\hbar)$ for real $\\psi$: it **changes**.",
      "对实的 $\\psi$，$\\mathrm{Re}\\,\\Psi = \\psi\\cos(Et/\\hbar)$：它**变化**。",
    ),
  },
  {
    q: t(
      "For a particle in an equal mixture of two states of different energy, does $|\\Psi(x,t)|^2$ change in time?",
      "粒子处于两个不同能量态的等量叠加时，$|\\Psi(x,t)|^2$ 随时间变化吗？",
    ),
    k: "changes",
    reason: t("The cross term oscillates at $(E_2 - E_1)/\\hbar$: it **changes**.", "交叉项以 $(E_2 - E_1)/\\hbar$ 振荡：它**变化**。"),
  },
  {
    q: t(
      "For a particle in an equal mixture of the two lowest states of a box, does $\\langle x\\rangle$ change in time?",
      "粒子处于盒中两个最低态的等量叠加时，$\\langle x\\rangle$ 随时间变化吗？",
    ),
    k: "changes",
    reason: t(
      "The density sloshes from side to side, so $\\langle x\\rangle$ **changes**.",
      "密度左右晃动，所以 $\\langle x\\rangle$ **变化**。",
    ),
  },
  {
    q: t(
      "For a particle in a stationary state, does the phase of $\\Psi$ at a fixed point change in time?",
      "粒子处于定态时，固定点处 $\\Psi$ 的相位随时间变化吗？",
    ),
    k: "changes",
    reason: t("It decreases steadily as $-Et/\\hbar$: it **changes**.", "它按 $-Et/\\hbar$ 均匀减小：它**变化**。"),
  },
  {
    q: t(
      "For a particle in an equal mixture of two states of different energy, does $\\langle x\\rangle$ in general change in time?",
      "粒子处于两个不同能量态的等量叠加时，$\\langle x\\rangle$ 一般随时间变化吗？",
    ),
    k: "changes",
    reason: t(
      "In general it oscillates at the frequency $(E_2 - E_1)/h$: it **changes**.",
      "一般它以频率 $(E_2 - E_1)/h$ 振荡：它**变化**。",
    ),
  },
];

const steadyKP: KnowledgePointDef = {
  id: "what-stays-constant-in-a-stationary-state",
  title: t("What stays constant in a stationary state", "定态中什么保持不变"),
  explanation: t(
    `In a stationary state $\\Psi = \\psi(x)e^{-iEt/\\hbar}$ the phase cancels whenever $\\Psi$ meets its complex conjugate $\\Psi^*$. So

- the probability density $|\\Psi|^2 = |\\psi|^2$ is constant;
- every expectation value $\\langle Q\\rangle = \\int\\Psi^*Q\\Psi\\,dx$ is constant, so $\\langle p\\rangle = 0$;
- the energy is definite: every measurement gives $E$.

The wave function itself, its real part and its phase still change. A **superposition** of states of different energies keeps a time-dependent cross term, so its density and expectation values do change.

> **Watch out.** Stationary does not mean that $\\Psi$ stands still; it means that nothing measurable changes.`,
    `在定态 $\\Psi = \\psi(x)e^{-iEt/\\hbar}$ 中，只要 $\\Psi$ 与它的复共轭 $\\Psi^*$ 相乘，相位就消去。所以

- 概率密度 $|\\Psi|^2 = |\\psi|^2$ 不变；
- 每个期望值 $\\langle Q\\rangle = \\int\\Psi^*Q\\Psi\\,dx$ 都不变，所以 $\\langle p\\rangle = 0$；
- 能量确定：每次测量都得 $E$。

波函数本身、它的实部和相位仍在变化。不同能量态的**叠加**保留含时的交叉项，所以它的密度和期望值会变化。

> **注意。** 定态不是说 $\\Psi$ 静止不动，而是说没有可测量的量变化。`,
  ),
  generate: (rng) =>
    classify(rng, steadyCategories, steadyCases, t("Ask whether the phase cancels in the quantity. ✓", "问一问这个量中相位是否消去。✓")),
};

/** timeDependentSchrodingerEquation is the topic of the time-dependent Schrödinger equation and its stationary states. */
export const timeDependentSchrodingerEquation: TopicDef = {
  id: "time-dependent-schrodinger-equation",
  title: t("The Schrödinger Equation and Stationary States", "薛定谔方程与定态"),
  summary: t(
    "Separate the time-dependent Schrödinger equation into stationary states ψ e^(−iEt/ħ), find the period h/E of their phase and the period h/(E₂ − E₁) of a superposition, and tell what stays constant.",
    "把含时薛定谔方程分离成定态 ψ e^(−iEt/ħ)，求其相位的周期 h/E 与叠加态的周期 h/(E₂ − E₁)，并判断什么保持不变。",
  ),
  strand: "modern",
  prerequisites: ["particle-in-an-infinite-well"],
  encompasses: [],
  intro: t(
    `The Schrödinger equation tells how a wave function changes in time, as Newton's law tells how a particle moves. Its simplest solutions, the stationary states, change only by a turning phase, so nothing measurable about them changes at all.

Everything else is built from them: add two stationary states and the probability begins to slosh about at a frequency set by the difference of their energies.

In this lesson we work with the time-dependent Schrödinger equation and its stationary states.`,
    `薛定谔方程说明波函数如何随时间变化，就像牛顿定律说明粒子如何运动。它最简单的解——定态——只随一个转动的相位变化，所以它们的可测量量完全不变。

其余一切都由定态构成：把两个定态相加，概率就开始以由能量差决定的频率来回晃动。

这节课研究含时薛定谔方程及其定态。`,
  ),
  knowledgePoints: [phaseKP, sloshKP, steadyKP],
};

// Normalization and expectation values

type ProbCase = { kind: "exp"; a: number; b: number } | { kind: "par"; u: number } | { kind: "box"; u: number };
const probCases: readonly ProbCase[] = [
  { kind: "exp", a: 1, b: 0.5 },
  { kind: "par", u: 0.25 },
  { kind: "box", u: 0.25 },
  { kind: "exp", a: 2, b: 1 },
  { kind: "par", u: 0.1 },
  { kind: "box", u: 0.1 },
  { kind: "exp", a: 0.5, b: 0.1 },
  { kind: "par", u: 0.4 },
  { kind: "box", u: 0.3 },
  { kind: "exp", a: 0.2, b: 0.3 },
  { kind: "par", u: 0.2 },
  { kind: "box", u: 0.4 },
];

const probKP = quantityKP(
  "probability-from-a-wave-function",
  t("A probability from a wave function", "由波函数求概率"),
  t(
    `The probability of finding a particle between $a$ and $b$ is $\\int_a^b|\\Psi|^2dx$, once $\\Psi$ is **normalized**, $\\int_{-\\infty}^{\\infty}|\\Psi|^2dx = 1$. Find the constant first:

- $\\psi = Ae^{-|x|/a}$: $\\int A^2e^{-2|x|/a}dx = A^2a = 1$, so $A^2 = 1/a$;
- $\\psi = Ax(L - x)$ on $0 \\le x \\le L$: $A^2L^5/30 = 1$, so $A^2 = 30/L^5$;
- $\\psi = \\sqrt{2/L}\\,\\sin(\\pi x/L)$, the ground state of a box, is normalized already.

The Schrödinger equation keeps a normalized wave function normalized for all time.

> **Watch out.** Integrate $|\\psi|^2$, not $\\psi$: for $e^{-|x|/a}$ the exponent doubles to $-2|x|/a$.`,
    `把 $\\Psi$ **归一化**，$\\int_{-\\infty}^{\\infty}|\\Psi|^2dx = 1$，之后在 $a$ 与 $b$ 之间找到粒子的概率为 $\\int_a^b|\\Psi|^2dx$。先求常数：

- $\\psi = Ae^{-|x|/a}$：$\\int A^2e^{-2|x|/a}dx = A^2a = 1$，所以 $A^2 = 1/a$；
- 在 $0 \\le x \\le L$ 上 $\\psi = Ax(L - x)$：$A^2L^5/30 = 1$，所以 $A^2 = 30/L^5$；
- 盒中基态 $\\psi = \\sqrt{2/L}\\,\\sin(\\pi x/L)$ 已经归一化。

薛定谔方程使归一化的波函数始终保持归一化。

> **注意。** 要对 $|\\psi|^2$ 积分，不是对 $\\psi$：对 $e^{-|x|/a}$，指数加倍为 $-2|x|/a$。`,
  ),
  probCases,
  (c) => {
    if (c.kind === "exp") {
      const P = 1 - Math.exp((-2 * c.b) / c.a);
      return {
        prompt: t(
          `A particle has the wave function $\\psi(x) = Ae^{-|x|/a}$ with $a = ${c.a}\\ \\mathrm{nm}$. Find the probability of finding it within $${c.b}\\ \\mathrm{nm}$ of the origin.`,
          `粒子的波函数为 $\\psi(x) = Ae^{-|x|/a}$，$a = ${c.a}\\ \\mathrm{nm}$。求在离原点 $${c.b}\\ \\mathrm{nm}$ 以内找到它的概率。`,
        ),
        answer: P,
        unit: "",
        mistakes: [
          miss(1 - Math.exp(-c.b / c.a), "Square ψ: |ψ|² ∝ e^(−2|x|/a).", "要把 ψ 平方：|ψ|² ∝ e^(−2|x|/a)。"),
          miss((1 - Math.exp((-2 * c.b) / c.a)) / 2, "|x| < b covers both sides of the origin.", "|x| < b 包括原点两侧。"),
        ],
        reason: t(
          `Normalizing, $A^2 = 1/a$. Then $P = 2\\int_0^b\\frac{1}{a}e^{-2x/a}dx = 1 - e^{-2b/a} = 1 - e^{-${sh((2 * c.b) / c.a)}} = ${sh(P)}$.`,
          `归一化得 $A^2 = 1/a$。于是 $P = 2\\int_0^b\\frac{1}{a}e^{-2x/a}dx = 1 - e^{-2b/a} = 1 - e^{-${sh((2 * c.b) / c.a)}} = ${sh(P)}$。`,
        ),
        check: t(
          `As $b \\to \\infty$ the formula gives $1$, as the whole line must. ✓`,
          `当 $b \\to \\infty$ 时公式给出 $1$，整条直线的概率理应如此。✓`,
        ),
      };
    }
    const u = c.u;
    if (c.kind === "par") {
      const P = 30 * (u ** 3 / 3 - u ** 4 / 2 + u ** 5 / 5);
      return {
        prompt: t(
          `A particle in a box $0 \\le x \\le L$ has the wave function $\\psi(x) = Ax(L - x)$. Find the probability of finding it between $x = 0$ and $x = ${u}L$.`,
          `盒 $0 \\le x \\le L$ 中的粒子波函数为 $\\psi(x) = Ax(L - x)$。求在 $x = 0$ 与 $x = ${u}L$ 之间找到它的概率。`,
        ),
        answer: P,
        unit: "",
        mistakes: [
          miss(u, "|ψ|² is not uniform: it is small near the walls.", "|ψ|² 不均匀：在壁附近很小。"),
          miss(
            6 * (u ** 2 / 2 - u ** 3 / 3),
            "Integrate |ψ|² = A²x²(L − x)², with A² = 30/L⁵, not ψ itself.",
            "要积分 |ψ|² = A²x²(L − x)²，A² = 30/L⁵，不是 ψ 本身。",
          ),
        ],
        reason: t(
          `With $s = x/L$, $P = 30\\int_0^{${u}}s^2(1 - s)^2ds = 30\\left(\\frac{s^3}{3} - \\frac{s^4}{2} + \\frac{s^5}{5}\\right)_0^{${u}} = ${sh(P)}$.`,
          `令 $s = x/L$，$P = 30\\int_0^{${u}}s^2(1 - s)^2ds = 30\\left(\\frac{s^3}{3} - \\frac{s^4}{2} + \\frac{s^5}{5}\\right)_0^{${u}} = ${sh(P)}$。`,
        ),
        check: t(
          `Up to $s = 1$ the bracket is $\\tfrac13 - \\tfrac12 + \\tfrac15 = \\tfrac1{30}$, giving $1$. ✓`,
          `积到 $s = 1$ 时括号为 $\\tfrac13 - \\tfrac12 + \\tfrac15 = \\tfrac1{30}$，得 $1$。✓`,
        ),
      };
    }
    const P = u - Math.sin(2 * Math.PI * u) / (2 * Math.PI);
    return {
      prompt: t(
        `A particle is in the ground state $\\psi = \\sqrt{2/L}\\,\\sin(\\pi x/L)$ of a box $0 \\le x \\le L$. Find the probability of finding it between $x = 0$ and $x = ${u}L$.`,
        `粒子处于盒 $0 \\le x \\le L$ 的基态 $\\psi = \\sqrt{2/L}\\,\\sin(\\pi x/L)$。求在 $x = 0$ 与 $x = ${u}L$ 之间找到它的概率。`,
      ),
      answer: P,
      unit: "",
      mistakes: [
        miss(u, "|ψ|² is not uniform: it is small near the walls.", "|ψ|² 不均匀：在壁附近很小。"),
        miss(
          u + Math.sin(2 * Math.PI * u) / (2 * Math.PI),
          "sin² = (1 − cos 2θ)/2: the cosine term is subtracted.",
          "sin² = (1 − cos 2θ)/2：余弦项要减去。",
        ),
      ],
      reason: t(
        `$P = \\frac2L\\int_0^{${u}L}\\sin^2\\frac{\\pi x}{L}dx = u - \\frac{\\sin 2\\pi u}{2\\pi}$ with $u = ${u}$, so $P = ${u} - ${sh(Math.sin(2 * Math.PI * u) / (2 * Math.PI))} = ${sh(P)}$.`,
        `$P = \\frac2L\\int_0^{${u}L}\\sin^2\\frac{\\pi x}{L}dx = u - \\frac{\\sin 2\\pi u}{2\\pi}$，$u = ${u}$，所以 $P = ${u} - ${sh(Math.sin(2 * Math.PI * u) / (2 * Math.PI))} = ${sh(P)}$。`,
      ),
      check: t(
        `At $u = \\tfrac12$ the formula gives $\\tfrac12$, as symmetry demands; this region is less likely than its width $${u}L$ suggests. ✓`,
        `$u = \\tfrac12$ 时公式给出 $\\tfrac12$，与对称性一致；这个区域的概率比它的宽度 $${u}L$ 所暗示的小。✓`,
      ),
    };
  },
);

type SpreadCase = { kind: "exp" | "par" | "box"; len: number };
const spreadCases: readonly SpreadCase[] = [
  { kind: "par", len: 1 },
  { kind: "exp", len: 0.5 },
  { kind: "box", len: 2 },
  { kind: "par", len: 0.4 },
  { kind: "exp", len: 2 },
  { kind: "box", len: 0.6 },
  { kind: "par", len: 3 },
  { kind: "exp", len: 0.08 },
  { kind: "box", len: 1.5 },
  { kind: "par", len: 0.25 },
  { kind: "exp", len: 1.2 },
  { kind: "box", len: 0.3 },
];

const spreadKP = quantityKP(
  "spread-in-position",
  t("The spread in position", "位置的弥散"),
  t(
    `The **expectation value** of $x$ is $\\langle x\\rangle = \\int x|\\psi|^2dx$, the average over many identical systems. Its spread, the **standard deviation**, is

$$\\sigma_x = \\sqrt{\\langle x^2\\rangle - \\langle x\\rangle^2}.$$

For three normalized wave functions:

| $\\psi$ | $\\langle x\\rangle$ | $\\langle x^2\\rangle$ | $\\sigma_x$ |
| --- | --- | --- | --- |
| $Ae^{-\\lvert x\\rvert/a}$ | $0$ | $a^2/2$ | $a/\\sqrt2$ |
| $Ax(L - x)$ | $L/2$ | $2L^2/7$ | $L/\\sqrt{28}$ |
| $\\sqrt{2/L}\\sin(\\pi x/L)$ | $L/2$ | $L^2\\left(\\tfrac13 - \\tfrac1{2\\pi^2}\\right)$ | $L\\sqrt{\\tfrac1{12} - \\tfrac1{2\\pi^2}}$ |

> **Watch out.** $\\sigma_x$ is not $\\sqrt{\\langle x^2\\rangle}$ unless $\\langle x\\rangle = 0$: subtract $\\langle x\\rangle^2$ first.`,
    `$x$ 的**期望值** $\\langle x\\rangle = \\int x|\\psi|^2dx$ 是对许多相同系统的平均。它的弥散，即**标准差**，为

$$\\sigma_x = \\sqrt{\\langle x^2\\rangle - \\langle x\\rangle^2}。$$

三个归一化的波函数：

| $\\psi$ | $\\langle x\\rangle$ | $\\langle x^2\\rangle$ | $\\sigma_x$ |
| --- | --- | --- | --- |
| $Ae^{-\\lvert x\\rvert/a}$ | $0$ | $a^2/2$ | $a/\\sqrt2$ |
| $Ax(L - x)$ | $L/2$ | $2L^2/7$ | $L/\\sqrt{28}$ |
| $\\sqrt{2/L}\\sin(\\pi x/L)$ | $L/2$ | $L^2\\left(\\tfrac13 - \\tfrac1{2\\pi^2}\\right)$ | $L\\sqrt{\\tfrac1{12} - \\tfrac1{2\\pi^2}}$ |

> **注意。** 除非 $\\langle x\\rangle = 0$，$\\sigma_x$ 不是 $\\sqrt{\\langle x^2\\rangle}$：先减去 $\\langle x\\rangle^2$。`,
  ),
  spreadCases,
  ({ kind, len }) => {
    const x2 = kind === "exp" ? len * len * 0.5 : kind === "par" ? (2 * len * len) / 7 : len * len * (1 / 3 - 1 / (2 * Math.PI ** 2));
    const mean = kind === "exp" ? 0 : len / 2;
    const s = Math.sqrt(x2 - mean * mean);
    const what =
      kind === "exp"
        ? t(`$\\psi(x) = Ae^{-|x|/a}$ with $a = ${len}\\ \\mathrm{nm}$`, `$\\psi(x) = Ae^{-|x|/a}$，$a = ${len}\\ \\mathrm{nm}$`)
        : kind === "par"
          ? t(
              `$\\psi(x) = Ax(L - x)$ in a box $0 \\le x \\le L$ with $L = ${len}\\ \\mathrm{nm}$`,
              `在盒 $0 \\le x \\le L$ 中 $\\psi(x) = Ax(L - x)$，$L = ${len}\\ \\mathrm{nm}$`,
            )
          : t(`the ground state of a box of width $L = ${len}\\ \\mathrm{nm}$`, `宽 $L = ${len}\\ \\mathrm{nm}$ 的盒中的基态`);
    return {
      prompt: t(
        `A particle has ${what.en}. Find the standard deviation $\\sigma_x$ of its position.`,
        `粒子的波函数为${what["zh-CN"]}。求它位置的标准差 $\\sigma_x$。`,
      ),
      answer: s,
      unit: "nm",
      mistakes: [
        miss(Math.sqrt(x2), "Subtract ⟨x⟩² before taking the root.", "开方前先减去 ⟨x⟩²。"),
        miss(x2 - mean * mean, "σ is the square root of the variance.", "σ 是方差的平方根。"),
      ],
      reason: t(
        `$\\langle x\\rangle = ${qv(mean, "nm")}$ and $\\langle x^2\\rangle = ${qv(x2, "nm^2")}$, so $\\sigma_x = \\sqrt{${sh(x2)} - ${sh(mean * mean)}} = ${qv(s, "nm")}$.`,
        `$\\langle x\\rangle = ${qv(mean, "nm")}$，$\\langle x^2\\rangle = ${qv(x2, "nm^2")}$，所以 $\\sigma_x = \\sqrt{${sh(x2)} - ${sh(mean * mean)}} = ${qv(s, "nm")}$。`,
      ),
      check: t(
        `The spread $${sh(s)}\\ \\mathrm{nm}$ is a fraction of the size $${len}\\ \\mathrm{nm}$ of the region, as a wave function concentrated there should give. ✓`,
        `弥散 $${sh(s)}\\ \\mathrm{nm}$ 只是区域尺度 $${len}\\ \\mathrm{nm}$ 的一部分，集中在那里的波函数理应如此。✓`,
      ),
    };
  },
);

const mixCases: readonly { a: number; b: number; n2: number; E1: number }[] = [
  { a: 1, b: 1, n2: 2, E1: 0.376 },
  { a: 3, b: 4, n2: 2, E1: 1.5 },
  { a: 1, b: 2, n2: 3, E1: 0.1 },
  { a: 2, b: 1, n2: 2, E1: 4 },
  { a: 1, b: 3, n2: 2, E1: 0.6 },
  { a: 4, b: 3, n2: 3, E1: 0.25 },
  { a: 2, b: 3, n2: 4, E1: 0.05 },
  { a: 5, b: 12, n2: 2, E1: 2 },
  { a: 1, b: 1, n2: 3, E1: 1.2 },
  { a: 3, b: 1, n2: 4, E1: 0.8 },
  { a: 2, b: 5, n2: 2, E1: 0.3 },
  { a: 1, b: 4, n2: 3, E1: 3 },
];

const mixKP = quantityKP(
  "energy-of-a-superposition",
  t("The expected energy of a superposition", "叠加态的期望能量"),
  t(
    `If $\\Psi = c_1\\psi_1 + c_2\\psi_2$ with orthonormal stationary states, then $\\int|\\Psi|^2dx = |c_1|^2 + |c_2|^2$, so normalizing a given combination $A(a\\psi_1 + b\\psi_2)$ means $A^2(a^2 + b^2) = 1$. The expected energy is then

$$\\langle H\\rangle = |c_1|^2E_1 + |c_2|^2E_2 = \\frac{a^2E_1 + b^2E_2}{a^2 + b^2}.$$

It lies between $E_1$ and $E_2$, and it does not change in time. For an infinite well $E_n = n^2E_1$.

> **Watch out.** Normalize first, and weight by the **squares** of the coefficients: $|c_n|^2$ are the probabilities.`,
    `若 $\\Psi = c_1\\psi_1 + c_2\\psi_2$，其中定态正交归一，则 $\\int|\\Psi|^2dx = |c_1|^2 + |c_2|^2$，所以把给定组合 $A(a\\psi_1 + b\\psi_2)$ 归一化，就是 $A^2(a^2 + b^2) = 1$。于是期望能量为

$$\\langle H\\rangle = |c_1|^2E_1 + |c_2|^2E_2 = \\frac{a^2E_1 + b^2E_2}{a^2 + b^2}。$$

它介于 $E_1$ 与 $E_2$ 之间，且不随时间变化。无限深势阱中 $E_n = n^2E_1$。

> **注意。** 先归一化，并用系数的**平方**加权：$|c_n|^2$ 才是概率。`,
  ),
  mixCases,
  ({ a, b, n2, E1 }) => {
    const E2 = n2 * n2 * E1;
    const H = (a * a * E1 + b * b * E2) / (a * a + b * b);
    return {
      prompt: t(
        `A particle in an infinite well, whose ground-state energy is $${E1}\\ \\mathrm{eV}$, has $\\Psi(x, 0) = A\\left(${a}\\psi_1 + ${b}\\psi_${n2}\\right)$. Find $\\langle H\\rangle$.`,
        `基态能量为 $${E1}\\ \\mathrm{eV}$ 的无限深势阱中，粒子的 $\\Psi(x, 0) = A\\left(${a}\\psi_1 + ${b}\\psi_${n2}\\right)$。求 $\\langle H\\rangle$。`,
      ),
      answer: H,
      unit: "eV",
      mistakes: [
        miss(a * a * E1 + b * b * E2, "Normalize first: divide by a² + b².", "先归一化：除以 a² + b²。"),
        miss((a * E1 + b * E2) / (a + b), "The probabilities are the squares of the coefficients.", "概率是系数的平方。"),
        miss((E1 + E2) / 2, "The states are not equally likely unless the coefficients are equal.", "除非系数相等，两态的概率并不相等。"),
      ],
      reason: t(
        `$E_${n2} = ${n2}^2 \\times ${E1} = ${qv(E2, "eV")}$. The probabilities are $${frac(a * a, a * a + b * b)}$ and $${frac(b * b, a * a + b * b)}$, so $\\langle H\\rangle = ${frac(a * a, a * a + b * b)} \\times ${E1} + ${frac(b * b, a * a + b * b)} \\times ${sh(E2)} = ${qv(H, "eV")}$.`,
        `$E_${n2} = ${n2}^2 \\times ${E1} = ${qv(E2, "eV")}$。概率为 $${frac(a * a, a * a + b * b)}$ 和 $${frac(b * b, a * a + b * b)}$，所以 $\\langle H\\rangle = ${frac(a * a, a * a + b * b)} \\times ${E1} + ${frac(b * b, a * a + b * b)} \\times ${sh(E2)} = ${qv(H, "eV")}$。`,
      ),
      check: t(
        `It lies between $E_1 = ${E1}$ and $E_${n2} = ${sh(E2)}\\ \\mathrm{eV}$, nearer the more likely one. ✓`,
        `它介于 $E_1 = ${E1}$ 与 $E_${n2} = ${sh(E2)}\\ \\mathrm{eV}$ 之间，更靠近概率较大的那个。✓`,
      ),
    };
  },
);

/** normalizationAndExpectationValues is the topic of normalizing wave functions and computing probabilities and expectation values. */
export const normalizationAndExpectationValues: TopicDef = {
  id: "normalization-and-expectation-values",
  title: t("Normalization and Expectation Values", "归一化与期望值"),
  summary: t(
    "Normalize a wave function to find a probability, find the spread σₓ = √(⟨x²⟩ − ⟨x⟩²), and the expected energy of a superposition of stationary states.",
    "把波函数归一化以求概率，求弥散 σₓ = √(⟨x²⟩ − ⟨x⟩²)，以及定态叠加的期望能量。",
  ),
  strand: "modern",
  prerequisites: ["time-dependent-schrodinger-equation"],
  encompasses: [{ topic: "time-dependent-schrodinger-equation", weight: 0.2 }],
  intro: t(
    `A wave function does not say where a particle is; it says how likely each place is. To read off probabilities, the total must first be made one.

From the probabilities come averages and spreads: what a long run of measurements on identical systems would give, and how much the results would scatter.

In this lesson we normalize wave functions and compute expectation values.`,
    `波函数并不说明粒子在哪里，而是说明它在各处的可能性有多大。要读出概率，先要使总概率为一。

由概率得到平均值和弥散：对许多相同系统的一长串测量会给出什么，以及结果会分散多少。

这节课把波函数归一化并计算期望值。`,
  ),
  knowledgePoints: [probKP, spreadKP, mixKP],
};

// Operators and commutators

const commBank: readonly Situation[] = [
  sit(
    t("What is the canonical commutator $[x, p]$?", "正则对易子 $[x, p]$ 是什么？"),
    "[x, p] = i\\hbar",
    [
      [
        "[x, p] = -i\\hbar",
        "Act on a test function: [x, p]f = x(−iħf′) + iħ(xf)′ = iħf.",
        "作用在试探函数上：[x, p]f = x(−iħf′) + iħ(xf)′ = iħf。",
      ],
      ["[x, p] = 0", "x and p do not commute: that is the root of the uncertainty principle.", "x 与 p 不对易：这正是不确定性原理的根源。"],
    ],
    "With $p = -i\\hbar\\,d/dx$: $[x, p]f = -i\\hbar xf' + i\\hbar(f + xf') = i\\hbar f$.",
    "用 $p = -i\\hbar\\,d/dx$：$[x, p]f = -i\\hbar xf' + i\\hbar(f + xf') = i\\hbar f$。",
  ),
  sit(
    t("What is $[x^2, p]$?", "$[x^2, p]$ 是什么？"),
    "[x^2, p] = 2i\\hbar x",
    [
      ["[x^2, p] = i\\hbar x", "[x², p] = x[x, p] + [x, p]x: two terms.", "[x², p] = x[x, p] + [x, p]x：两项。"],
      ["[x^2, p] = 2i\\hbar p", "The result is a function of x: [f(x), p] = iħf′(x).", "结果是 x 的函数：[f(x), p] = iħf′(x)。"],
    ],
    "$[x^2, p] = x[x, p] + [x, p]x = 2i\\hbar x$.",
    "$[x^2, p] = x[x, p] + [x, p]x = 2i\\hbar x$。",
  ),
  sit(
    t("What is $[x, p^2]$?", "$[x, p^2]$ 是什么？"),
    "[x, p^2] = 2i\\hbar p",
    [
      ["[x, p^2] = -2i\\hbar p", "[x, p²] = p[x, p] + [x, p]p = +2iħp.", "[x, p²] = p[x, p] + [x, p]p = +2iħp。"],
      ["[x, p^2] = 2i\\hbar x", "The result must contain p: x commutes with itself.", "结果必定含 p：x 与自身对易。"],
    ],
    "$[x, p^2] = p[x, p] + [x, p]p = 2i\\hbar p$.",
    "$[x, p^2] = p[x, p] + [x, p]p = 2i\\hbar p$。",
  ),
  sit(
    t("For any function $f(x)$, what is $[p, f(x)]$?", "对任意函数 $f(x)$，$[p, f(x)]$ 是什么？"),
    "[p, f] = -i\\hbar f'",
    [
      ["[p, f] = i\\hbar f'", "[p, f]g = −iħ(fg)′ + iħfg′ = −iħf′g.", "[p, f]g = −iħ(fg)′ + iħfg′ = −iħf′g。"],
      ["[p, f] = -i\\hbar f", "p differentiates f, leaving f′.", "p 对 f 求导，剩下 f′。"],
    ],
    "$[p, f]g = -i\\hbar(fg)' + i\\hbar fg' = -i\\hbar f'g$.",
    "$[p, f]g = -i\\hbar(fg)' + i\\hbar fg' = -i\\hbar f'g$。",
  ),
  sit(
    t("For $H = p^2/2m + V(x)$, what is $[x, H]$?", "对 $H = p^2/2m + V(x)$，$[x, H]$ 是什么？"),
    "[x, H] = \\dfrac{i\\hbar p}{m}",
    [
      ["[x, H] = i\\hbar V'", "x commutes with V(x); only the kinetic term contributes.", "x 与 V(x) 对易；只有动能项有贡献。"],
      ["[x, H] = \\dfrac{2i\\hbar p}{m}", "[x, p²]/2m = 2iħp/2m = iħp/m.", "[x, p²]/2m = 2iħp/2m = iħp/m。"],
    ],
    "$[x, H] = [x, p^2]/2m = 2i\\hbar p/2m = i\\hbar p/m$.",
    "$[x, H] = [x, p^2]/2m = 2i\\hbar p/2m = i\\hbar p/m$。",
  ),
  sit(
    t("For $H = p^2/2m + V(x)$, what is $[p, H]$?", "对 $H = p^2/2m + V(x)$，$[p, H]$ 是什么？"),
    "[p, H] = -i\\hbar V'",
    [
      ["[p, H] = 0", "p commutes with p² but not with V(x), unless V is constant.", "p 与 p² 对易，但与 V(x) 不对易，除非 V 为常数。"],
      ["[p, H] = i\\hbar V'", "[p, V] = −iħV′.", "[p, V] = −iħV′。"],
    ],
    "$[p, H] = [p, V] = -i\\hbar V'$, which vanishes only for a constant potential.",
    "$[p, H] = [p, V] = -i\\hbar V'$，只有势为常数时才为零。",
  ),
  sit(
    t("Which identity holds for any operators $A$, $B$, $C$?", "对任意算符 $A$、$B$、$C$，哪个恒等式成立？"),
    "[AB, C] = A[B, C] + [A, C]B",
    [
      ["[AB, C] = [A, C][B, C]", "Expand: ABC − CAB = A(BC − CB) + (AC − CA)B.", "展开：ABC − CAB = A(BC − CB) + (AC − CA)B。"],
      ["[AB, C] = [A, C]B + [B, C]A", "Keep the order of the factors: A stays on the left.", "要保持因子的顺序：A 留在左边。"],
    ],
    "$ABC - CAB = A(BC - CB) + (AC - CA)B$.",
    "$ABC - CAB = A(BC - CB) + (AC - CA)B$。",
  ),
  sit(
    t("Which is $[A, B]$ in terms of $[B, A]$?", "用 $[B, A]$ 表示，$[A, B]$ 是什么？"),
    "[A, B] = -[B, A]",
    [
      ["[A, B] = [B, A]", "AB − BA = −(BA − AB).", "AB − BA = −(BA − AB)。"],
      [
        "[A, B] = [B, A]^{\\dagger}",
        "For Hermitian A, B that is true, but in general the commutator is antisymmetric.",
        "对厄米的 A、B 这成立，但一般而言对易子是反对称的。",
      ],
    ],
    "$AB - BA = -(BA - AB)$: the commutator is antisymmetric.",
    "$AB - BA = -(BA - AB)$：对易子是反对称的。",
  ),
  sit(
    t("What is the momentum operator in position space?", "位置表象中的动量算符是什么？"),
    "p = -i\\hbar\\dfrac{d}{dx}",
    [
      ["p = i\\hbar\\dfrac{d}{dx}", "With that sign e^(ikx) would have momentum −ħk.", "用这个符号，e^(ikx) 的动量就成了 −ħk。"],
      ["p = -i\\hbar\\dfrac{d^2}{dx^2}", "One derivative for p; two give p²/(−ħ²).", "p 是一阶导数；二阶导数给出 p²/(−ħ²)。"],
    ],
    "$p = -i\\hbar\\,d/dx$, so that $pe^{ikx} = \\hbar k\\,e^{ikx}$, the de Broglie momentum.",
    "$p = -i\\hbar\\,d/dx$，使得 $pe^{ikx} = \\hbar k\\,e^{ikx}$，即德布罗意动量。",
  ),
  sit(
    t("What is $[x, p^n]$ for a positive whole number $n$?", "对正整数 $n$，$[x, p^n]$ 是什么？"),
    "[x, p^n] = i\\hbar n p^{n-1}",
    [
      [
        "[x, p^n] = i\\hbar^n p^{n-1}",
        "Each step adds one iħ, not one power of ħ: n terms of iħp^(n−1).",
        "每一步加一个 iħ，而不是一个 ħ 的幂：n 项 iħp^(n−1)。",
      ],
      [
        "[x, p^n] = i\\hbar p^n",
        "Commuting x past each of the n factors gives n terms of iħp^(n−1).",
        "把 x 依次移过 n 个因子，得 n 项 iħp^(n−1)。",
      ],
    ],
    "Moving $x$ past each of the $n$ factors of $p$ leaves $i\\hbar$ each time: $[x, p^n] = i\\hbar np^{n-1}$, like $i\\hbar\\,\\partial/\\partial p$.",
    "把 $x$ 依次移过 $n$ 个 $p$，每次留下 $i\\hbar$：$[x, p^n] = i\\hbar np^{n-1}$，相当于 $i\\hbar\\,\\partial/\\partial p$。",
  ),
];

const commKP: KnowledgePointDef = {
  id: "commutators-of-position-and-momentum",
  title: t("Commutators of position and momentum", "位置与动量的对易子"),
  explanation: t(
    `Observables are **operators**: position $x$, momentum $p = -i\\hbar\\,d/dx$, energy $H = p^2/2m + V(x)$. Operators need not commute; the **commutator** $[A, B] = AB - BA$ measures by how much. The basic one is

$$[x, p] = i\\hbar.$$

To work out any other, act on a test function $f$, or use the rules $[A, B] = -[B, A]$ and $[AB, C] = A[B, C] + [A, C]B$. For instance $[x, p^2] = 2i\\hbar p$ and $[p, f(x)] = -i\\hbar f'(x)$.

> **Watch out.** Keep operators in order: $xp \\ne px$. When you expand a commutator of products, the factors that are not commuted keep their places.`,
    `可观测量是**算符**：位置 $x$、动量 $p = -i\\hbar\\,d/dx$、能量 $H = p^2/2m + V(x)$。算符不一定对易；**对易子** $[A, B] = AB - BA$ 衡量它们相差多少。最基本的是

$$[x, p] = i\\hbar。$$

求其他对易子时，作用在试探函数 $f$ 上，或用规则 $[A, B] = -[B, A]$ 与 $[AB, C] = A[B, C] + [A, C]B$。例如 $[x, p^2] = 2i\\hbar p$，$[p, f(x)] = -i\\hbar f'(x)$。

> **注意。** 算符要保持顺序：$xp \\ne px$。展开乘积的对易子时，不参与交换的因子位置不变。`,
  ),
  generate: (rng) =>
    fromBank(rng, commBank, t("Act with both sides on a test function f(x) to confirm. ✓", "把两边作用在试探函数 f(x) 上加以验证。✓")),
};

const keCases: readonly { k0: number; s: number }[] = [
  { k0: 5, s: 0.5 },
  { k0: 10, s: 1 },
  { k0: 0, s: 0.2 },
  { k0: 2, s: 0.1 },
  { k0: 8, s: 0.25 },
  { k0: 3, s: 2 },
  { k0: 0, s: 0.05 },
  { k0: 15, s: 0.4 },
  { k0: 1, s: 0.3 },
  { k0: 6, s: 0.15 },
  { k0: 20, s: 1.5 },
  { k0: 4, s: 0.08 },
];

const keKP = quantityKP(
  "kinetic-energy-of-a-gaussian-packet",
  t("The kinetic energy of a Gaussian wave packet", "高斯波包的动能"),
  t(
    `Expectation values of momentum come from the operator: $\\langle p\\rangle = \\int\\psi^*\\left(-i\\hbar\\dfrac{d}{dx}\\right)\\psi\\,dx$ and $\\langle p^2\\rangle = -\\hbar^2\\int\\psi^*\\psi''dx$.

For the Gaussian packet $\\psi = Ae^{-x^2/4\\sigma^2}e^{ik_0x}$, whose $|\\psi|^2$ has standard deviation $\\sigma$,

$$\\langle p\\rangle = \\hbar k_0, \\qquad \\langle p^2\\rangle = \\hbar^2\\left(k_0^2 + \\frac{1}{4\\sigma^2}\\right),$$

so $\\sigma_p = \\hbar/2\\sigma$ and $\\sigma_x\\sigma_p = \\hbar/2$, the least the uncertainty principle allows. The kinetic energy is

$$\\langle T\\rangle = \\frac{\\langle p^2\\rangle}{2m} = \\frac{\\hbar^2}{2m}\\left(k_0^2 + \\frac{1}{4\\sigma^2}\\right).$$

> **Watch out.** $\\langle p^2\\rangle \\ne \\langle p\\rangle^2$: the spread in momentum adds kinetic energy even when $k_0 = 0$.`,
    `动量的期望值由算符求出：$\\langle p\\rangle = \\int\\psi^*\\left(-i\\hbar\\dfrac{d}{dx}\\right)\\psi\\,dx$，$\\langle p^2\\rangle = -\\hbar^2\\int\\psi^*\\psi''dx$。

对高斯波包 $\\psi = Ae^{-x^2/4\\sigma^2}e^{ik_0x}$，它的 $|\\psi|^2$ 的标准差为 $\\sigma$，

$$\\langle p\\rangle = \\hbar k_0, \\qquad \\langle p^2\\rangle = \\hbar^2\\left(k_0^2 + \\frac{1}{4\\sigma^2}\\right)，$$

所以 $\\sigma_p = \\hbar/2\\sigma$，$\\sigma_x\\sigma_p = \\hbar/2$，是不确定性原理允许的最小值。动能为

$$\\langle T\\rangle = \\frac{\\langle p^2\\rangle}{2m} = \\frac{\\hbar^2}{2m}\\left(k_0^2 + \\frac{1}{4\\sigma^2}\\right)。$$

> **注意。** $\\langle p^2\\rangle \\ne \\langle p\\rangle^2$：即使 $k_0 = 0$，动量的弥散也贡献动能。`,
  ),
  keCases,
  ({ k0, s }) => {
    const T = HB2M * (k0 * k0 + 1 / (4 * s * s));
    return {
      prompt: withT(
        t(
          `An electron has the wave function $\\psi = Ae^{-x^2/4\\sigma^2}e^{ik_0x}$ with $\\sigma = ${s}\\ \\mathrm{nm}$ and $k_0 = ${k0}\\ \\mathrm{nm^{-1}}$. Find its expected kinetic energy.`,
          `电子的波函数为 $\\psi = Ae^{-x^2/4\\sigma^2}e^{ik_0x}$，$\\sigma = ${s}\\ \\mathrm{nm}$，$k_0 = ${k0}\\ \\mathrm{nm^{-1}}$。求它的期望动能。`,
        ),
        constants,
      ),
      answer: T,
      unit: "eV",
      mistakes: [
        miss(HB2M * k0 * k0, "⟨p²⟩ includes the spread ħ²/4σ², not only ⟨p⟩².", "⟨p²⟩ 包含弥散 ħ²/4σ²，不只是 ⟨p⟩²。"),
        miss(
          HB2M * (k0 * k0 + 1 / (s * s)),
          "The Gaussian e^(−x²/4σ²) gives σ_p = ħ/2σ, so 1/4σ².",
          "高斯 e^(−x²/4σ²) 给出 σ_p = ħ/2σ，所以是 1/4σ²。",
        ),
        miss(HB2M * (k0 * k0 + 1 / (2 * s * s)), "σ_p² = ħ²/4σ²: the 4 is the square of 2.", "σ_p² = ħ²/4σ²：4 是 2 的平方。"),
      ],
      reason: t(
        `$k_0^2 + \\dfrac{1}{4\\sigma^2} = ${k0 * k0} + ${sh(1 / (4 * s * s))} = ${sh(k0 * k0 + 1 / (4 * s * s))}\\ \\mathrm{nm^{-2}}$, so $\\langle T\\rangle = 0.0381 \\times ${sh(k0 * k0 + 1 / (4 * s * s))} = ${qv(T, "eV")}$.`,
        `$k_0^2 + \\dfrac{1}{4\\sigma^2} = ${k0 * k0} + ${sh(1 / (4 * s * s))} = ${sh(k0 * k0 + 1 / (4 * s * s))}\\ \\mathrm{nm^{-2}}$，所以 $\\langle T\\rangle = 0.0381 \\times ${sh(k0 * k0 + 1 / (4 * s * s))} = ${qv(T, "eV")}$。`,
      ),
      check: t(
        `The part from the spread, $${qv(HB2M / (4 * s * s), "eV")}$, is ${k0 === 0 ? "all of it, since the packet does not move on average" : "what the packet keeps even at rest; it grows as the packet narrows"}. ✓`,
        `来自弥散的部分为 $${qv(HB2M / (4 * s * s), "eV")}$，${k0 === 0 ? "就是全部，因为波包平均而言不运动" : "即使波包静止也会保留；波包越窄它越大"}。✓`,
      ),
    };
  },
);

type Herm = "hermitian" | "not";
const hermCategories: Record<Herm, Category> = {
  hermitian: {
    name: t("Hermitian: it can be an observable", "厄米：可以是可观测量"),
    not: t("Check ⟨f|Qg⟩ = ⟨Qf|g⟩: here it fails, or the adjoint differs.", "检查 ⟨f|Qg⟩ = ⟨Qf|g⟩：这里不成立，或其伴随不同。"),
  },
  not: {
    name: t("Not Hermitian", "非厄米"),
    not: t(
      "Here Q† = Q: integrating by parts or taking the adjoint returns the same operator.",
      "这里 Q† = Q：分部积分或取伴随得到同一个算符。",
    ),
  },
};
const hermCases: readonly Case<Herm>[] = [
  { q: tex("x"), k: "hermitian", reason: t("Multiplying by a real function is **Hermitian**.", "乘以实函数是**厄米**的。") },
  {
    q: tex("-i\\hbar\\,\\dfrac{d}{dx}"),
    k: "hermitian",
    reason: t(
      "Integrating by parts flips the sign of $d/dx$, and $-i$ conjugates to $+i$: **Hermitian**.",
      "分部积分使 $d/dx$ 变号，$-i$ 共轭为 $+i$：**厄米**。",
    ),
  },
  {
    q: tex("\\dfrac{d^2}{dx^2}"),
    k: "hermitian",
    reason: t("Two integrations by parts restore the sign: **Hermitian**.", "两次分部积分恢复符号：**厄米**。"),
  },
  { q: tex("p^2 + x^2"), k: "hermitian", reason: t("A sum of Hermitian operators is **Hermitian**.", "厄米算符之和是**厄米**的。") },
  {
    q: tex("xp + px"),
    k: "hermitian",
    reason: t(
      "$(xp)^\\dagger = px$, so the sum is its own adjoint: **Hermitian**.",
      "$(xp)^\\dagger = px$，所以和等于自身的伴随：**厄米**。",
    ),
  },
  {
    q: tex("i[x, p]"),
    k: "hermitian",
    reason: t("$i \\times i\\hbar = -\\hbar$, a real number: **Hermitian**.", "$i \\times i\\hbar = -\\hbar$，是实数：**厄米**。"),
  },
  {
    q: tex("\\dfrac{d}{dx}"),
    k: "not",
    reason: t("Integrating by parts gives $-d/dx$: anti-Hermitian, **not** Hermitian.", "分部积分给出 $-d/dx$：反厄米，**不是**厄米的。"),
  },
  {
    q: tex("xp"),
    k: "not",
    reason: t("$(xp)^\\dagger = px \\ne xp$: **not** Hermitian.", "$(xp)^\\dagger = px \\ne xp$：**不是**厄米的。"),
  },
  {
    q: tex("[x, p]"),
    k: "not",
    reason: t("It equals $i\\hbar$, an imaginary number: **not** Hermitian.", "它等于虚数 $i\\hbar$：**不是**厄米的。"),
  },
  {
    q: tex("x + ip"),
    k: "not",
    reason: t(
      "Its adjoint is $x - ip$: **not** Hermitian, like a ladder operator.",
      "它的伴随是 $x - ip$：**不是**厄米的，像升降算符一样。",
    ),
  },
  {
    q: tex("ix"),
    k: "not",
    reason: t("Multiplying by an imaginary function is anti-Hermitian: **not** Hermitian.", "乘以虚函数是反厄米的：**不是**厄米的。"),
  },
  {
    q: tex("i\\,\\dfrac{d^2}{dx^2}"),
    k: "not",
    reason: t(
      "$d^2/dx^2$ is Hermitian, so $i$ times it is anti-Hermitian: **not** Hermitian.",
      "$d^2/dx^2$ 是厄米的，所以乘以 $i$ 后是反厄米的：**不是**厄米的。",
    ),
  },
];

const hermKP: KnowledgePointDef = {
  id: "hermitian-operators",
  title: t("Hermitian operators", "厄米算符"),
  explanation: t(
    `An observable must have real expectation values in every state, which requires its operator to be **Hermitian**:

$$\\langle f|Qg\\rangle = \\langle Qf|g\\rangle \\quad\\text{for all } f, g, \\qquad Q^\\dagger = Q.$$

Useful facts: multiplying by a real function is Hermitian; $d/dx$ is **anti**-Hermitian (integration by parts flips its sign), so $-i\\hbar\\,d/dx$ is Hermitian; $(AB)^\\dagger = B^\\dagger A^\\dagger$, so the product of two Hermitian operators is Hermitian only if they commute; $i$ times a Hermitian operator is anti-Hermitian.

> **Watch out.** Reverse the order when taking the adjoint of a product: $(xp)^\\dagger = px$, not $xp$.`,
    `可观测量在每个态中的期望值都必须是实数，这要求它的算符是**厄米**的：

$$\\langle f|Qg\\rangle = \\langle Qf|g\\rangle\\ (\\text{对所有}\\ f, g), \\qquad Q^\\dagger = Q。$$

有用的事实：乘以实函数是厄米的；$d/dx$ 是**反**厄米的（分部积分使它变号），所以 $-i\\hbar\\,d/dx$ 是厄米的；$(AB)^\\dagger = B^\\dagger A^\\dagger$，所以两个厄米算符之积只有在它们对易时才是厄米的；$i$ 乘以厄米算符是反厄米的。

> **注意。** 取乘积的伴随时要颠倒顺序：$(xp)^\\dagger = px$，不是 $xp$。`,
  ),
  generate: (rng) => {
    const c = rng.cycle(hermCases);
    return classify(
      rng,
      hermCategories,
      [{ ...c, q: t(`Is the operator ${c.q.en} Hermitian?`, `算符 ${c.q["zh-CN"]} 是厄米的吗？`) }],
      t("Take the adjoint, reversing products and conjugating numbers. ✓", "取伴随：颠倒乘积顺序，数取共轭。✓"),
    );
  },
};

/** operatorsAndCommutators is the topic of quantum operators: commutators, momentum expectation values and Hermitian operators. */
export const operatorsAndCommutators: TopicDef = {
  id: "operators-and-commutators",
  title: t("Operators and Commutators", "算符与对易子"),
  summary: t(
    "Work out commutators from [x, p] = iħ, find ⟨p²⟩ and the kinetic energy of a Gaussian packet from p = −iħ d/dx, and tell Hermitian operators from others.",
    "由 [x, p] = iħ 求对易子，由 p = −iħ d/dx 求高斯波包的 ⟨p²⟩ 与动能，并区分厄米算符与其他算符。",
  ),
  strand: "modern",
  prerequisites: ["normalization-and-expectation-values"],
  encompasses: [{ topic: "normalization-and-expectation-values", weight: 0.2 }],
  intro: t(
    `In quantum mechanics every measurable quantity becomes an operator that acts on the wave function. Momentum becomes a derivative, and energy a combination of derivatives and functions.

Unlike numbers, operators may give different results in different orders. That small fact, $xp - px = i\\hbar$, is where the uncertainty principle comes from.

In this lesson we compute with operators and their commutators.`,
    `在量子力学中，每个可测量的量都变成作用于波函数的算符。动量变成导数，能量变成导数与函数的组合。

与数不同，算符以不同顺序作用可能给出不同结果。这个小事实 $xp - px = i\\hbar$ 正是不确定性原理的来源。

这节课用算符及其对易子进行计算。`,
  ),
  knowledgePoints: [commKP, keKP, hermKP],
};

// The free particle and wave packets

const packetFigure = fig(
  graph({ xMax: 10, xStep: 1, yMin: -1, yMax: 1, yStep: 0.5, xName: "x", yName: "Re ψ", xLabelEvery: 20, yLabelEvery: 2 }, [
    { kind: "line", points: sample((x) => Math.exp(-((x - 5) ** 2) / (2 * 1.3 ** 2)) * Math.cos(6 * (x - 5)), 10, 800), accent: true },
    { kind: "line", points: sample((x) => Math.exp(-((x - 5) ** 2) / (2 * 1.3 ** 2)), 10, 200), dashed: true },
    { kind: "line", points: sample((x) => -Math.exp(-((x - 5) ** 2) / (2 * 1.3 ** 2)), 10, 200), dashed: true },
  ]),
  "A wave packet: the real part of the wave function oscillates rapidly inside a dashed bell-shaped envelope centred in the middle of the graph. The ripples move at the phase velocity ħk/2m, the envelope at the group velocity ħk/m.",
  "波包：波函数的实部在居中的钟形虚线包络内快速振荡。波纹以相速度 ħk/2m 运动，包络以群速度 ħk/m 运动。",
);

const speedCases: readonly { K: number; group: boolean }[] = [
  { K: 1, group: true },
  { K: 10, group: false },
  { K: 100, group: true },
  { K: 54, group: false },
  { K: 4, group: true },
  { K: 0.5, group: false },
  { K: 25, group: true },
  { K: 150, group: false },
  { K: 2, group: true },
  { K: 1000, group: false },
  { K: 7, group: true },
  { K: 40, group: false },
];

const speedKP = quantityKP(
  "phase-and-group-velocity",
  t("The phase and group velocities of a free particle", "自由粒子的相速度与群速度"),
  t(
    `A free particle's stationary states are plane waves $e^{i(kx - \\omega t)}$ with $E = \\hbar\\omega = \\hbar^2k^2/2m$. They cannot be normalized, so a real particle is a **wave packet**, a superposition of many $k$ near $k_0$. Its ripples move at the **phase velocity** and its envelope at the **group velocity**:

$$v_{\\text{phase}} = \\frac{\\omega}{k} = \\frac{\\hbar k}{2m}, \\qquad v_{\\text{group}} = \\frac{d\\omega}{dk} = \\frac{\\hbar k}{m} = 2v_{\\text{phase}}.$$

The group velocity is the classical speed $\\sqrt{2K/m}$; for an electron, $v = c\\sqrt{2K/m_ec^2}$ with $m_ec^2 = 511\\ \\mathrm{keV}$.

{{figure 0}}

> **Watch out.** The particle travels with the **group**, at the classical speed; the phase velocity is half of it.`,
    `自由粒子的定态是平面波 $e^{i(kx - \\omega t)}$，$E = \\hbar\\omega = \\hbar^2k^2/2m$。平面波不能归一化，所以真实的粒子是**波包**，即 $k_0$ 附近许多 $k$ 的叠加。它的波纹以**相速度**运动，包络以**群速度**运动：

$$v_{\\text{相}} = \\frac{\\omega}{k} = \\frac{\\hbar k}{2m}, \\qquad v_{\\text{群}} = \\frac{d\\omega}{dk} = \\frac{\\hbar k}{m} = 2v_{\\text{相}}。$$

群速度就是经典速率 $\\sqrt{2K/m}$；对电子，$v = c\\sqrt{2K/m_ec^2}$，$m_ec^2 = 511\\ \\mathrm{keV}$。

{{figure 0}}

> **注意。** 粒子随**群**运动，速率是经典速率；相速度只有它的一半。`,
  ),
  speedCases,
  ({ K, group }) => {
    const vg = C_KMS * Math.sqrt((2 * K) / MEC2);
    const v = group ? vg : vg / 2;
    return {
      prompt: t(
        `An electron wave packet has kinetic energy $${K}\\ \\mathrm{eV}$. Find the ${group ? "group" : "phase"} velocity of its waves. Take $m_ec^2 = 511\\ \\mathrm{keV}$ and $c = 3.00 \\times 10^5\\ \\mathrm{km/s}$.`,
        `电子波包的动能为 $${K}\\ \\mathrm{eV}$。求其波的${group ? "群" : "相"}速度。取 $m_ec^2 = 511\\ \\mathrm{keV}$，$c = 3.00 \\times 10^5\\ \\mathrm{km/s}$。`,
      ),
      answer: v,
      unit: "km/s",
      mistakes: [
        miss(group ? vg / 2 : vg, `That is the ${group ? "phase" : "group"} velocity.`, `这是${group ? "相" : "群"}速度。`),
        miss(
          group ? 2 * vg : vg / 4,
          "The group velocity ħk/m is the classical speed √(2K/m), and the phase velocity is half of it.",
          "群速度 ħk/m 就是经典速率 √(2K/m)，相速度是它的一半。",
        ),
      ],
      reason: t(
        `The classical speed is $v = c\\sqrt{2K/m_ec^2} = 3.00 \\times 10^5 \\times \\sqrt{2 \\times ${K}/511000} = ${qv(vg, "km/s")}$, which is the group velocity${group ? "" : `; the phase velocity is half of it, $${qv(v, "km/s")}$`}.`,
        `经典速率 $v = c\\sqrt{2K/m_ec^2} = 3.00 \\times 10^5 \\times \\sqrt{2 \\times ${K}/511000} = ${qv(vg, "km/s")}$，就是群速度${group ? "" : `；相速度是它的一半，$${qv(v, "km/s")}$`}。`,
      ),
      check: t(
        `$v/c = ${sh(vg / C_KMS)}$ is small, so the non-relativistic formulas hold. ✓`,
        `$v/c = ${sh(vg / C_KMS)}$ 很小，所以非相对论公式成立。✓`,
      ),
    };
  },
  [packetFigure],
);

const spreadPacketCases: readonly { s0: number; tt: number }[] = [
  { s0: 0.1, tt: 1 },
  { s0: 0.5, tt: 10 },
  { s0: 1, tt: 20 },
  { s0: 0.2, tt: 0.5 },
  { s0: 0.05, tt: 0.1 },
  { s0: 2, tt: 100 },
  { s0: 0.3, tt: 5 },
  { s0: 0.1, tt: 0.2 },
  { s0: 1, tt: 50 },
  { s0: 0.4, tt: 2 },
  { s0: 0.15, tt: 3 },
  { s0: 5, tt: 1000 },
];

const spreadPacketKP = quantityKP(
  "spreading-of-a-gaussian-packet",
  t("The spreading of a Gaussian wave packet", "高斯波包的扩散"),
  t(
    `A free wave packet contains a range of momenta, so its parts move at different speeds and it spreads. A Gaussian packet of initial width $\\sigma_0$ has, at time $t$,

$$\\sigma(t) = \\sigma_0\\sqrt{1 + \\left(\\frac{\\hbar t}{2m\\sigma_0^2}\\right)^2}.$$

The narrower the packet starts, the larger its spread of momenta $\\hbar/2\\sigma_0$ and the faster it spreads. For an electron $\\hbar/m_e = 0.116\\ \\mathrm{nm^2/fs}$.

> **Watch out.** The correction adds in quadrature, under the square root; it does not multiply $\\sigma_0$ by $1 + \\hbar t/2m\\sigma_0^2$.`,
    `自由波包含有一定范围的动量，所以它的各部分以不同速度运动，波包扩散。初始宽度为 $\\sigma_0$ 的高斯波包在时刻 $t$ 有

$$\\sigma(t) = \\sigma_0\\sqrt{1 + \\left(\\frac{\\hbar t}{2m\\sigma_0^2}\\right)^2}。$$

波包开始时越窄，动量弥散 $\\hbar/2\\sigma_0$ 越大，扩散越快。电子的 $\\hbar/m_e = 0.116\\ \\mathrm{nm^2/fs}$。

> **注意。** 修正项是平方相加，在根号下；不是把 $\\sigma_0$ 乘以 $1 + \\hbar t/2m\\sigma_0^2$。`,
  ),
  spreadPacketCases,
  ({ s0, tt }) => {
    const u = (HBAR_M * tt) / (2 * s0 * s0);
    const s = s0 * Math.sqrt(1 + u * u);
    return {
      prompt: t(
        `A free electron starts as a Gaussian wave packet of width $\\sigma_0 = ${s0}\\ \\mathrm{nm}$. What is its width $${tt}\\ \\mathrm{fs}$ later? Take $\\hbar/m_e = 0.116\\ \\mathrm{nm^2/fs}$.`,
        `自由电子开始时是宽 $\\sigma_0 = ${s0}\\ \\mathrm{nm}$ 的高斯波包。$${tt}\\ \\mathrm{fs}$ 后它的宽度是多少？取 $\\hbar/m_e = 0.116\\ \\mathrm{nm^2/fs}$。`,
      ),
      answer: s,
      unit: "nm",
      mistakes: [
        miss(s0 * (1 + u), "The terms add in quadrature: σ₀√(1 + u²).", "各项平方相加：σ₀√(1 + u²)。"),
        miss(s0 * Math.sqrt(1 + 4 * u * u), "The rate is ħt/2mσ₀², with the 2.", "速率是 ħt/2mσ₀²，带有 2。"),
      ],
      reason: t(
        `$\\dfrac{\\hbar t}{2m\\sigma_0^2} = \\dfrac{0.116 \\times ${tt}}{2 \\times ${s0}^2} = ${sh(u)}$, so $\\sigma = ${s0}\\sqrt{1 + ${sh(u)}^2} = ${qv(s, "nm")}$.`,
        `$\\dfrac{\\hbar t}{2m\\sigma_0^2} = \\dfrac{0.116 \\times ${tt}}{2 \\times ${s0}^2} = ${sh(u)}$，所以 $\\sigma = ${s0}\\sqrt{1 + ${sh(u)}^2} = ${qv(s, "nm")}$。`,
      ),
      check: t(
        u > 3
          ? `Long after the start $\\sigma \\approx \\sigma_pt/m = \\hbar t/2m\\sigma_0 = ${sh(u * s0)}\\ \\mathrm{nm}$, close to the answer. ✓`
          : `The packet has grown by the factor $${sh(s / s0)}$, never shrinking. ✓`,
        u > 3
          ? `开始很久之后 $\\sigma \\approx \\sigma_pt/m = \\hbar t/2m\\sigma_0 = ${sh(u * s0)}\\ \\mathrm{nm}$，与答案接近。✓`
          : `波包增大到 $${sh(s / s0)}$ 倍，从不缩小。✓`,
      ),
    };
  },
);

const doubleCases: readonly { s0: number; proton: boolean }[] = [
  { s0: 0.1, proton: false },
  { s0: 1, proton: false },
  { s0: 0.05, proton: true },
  { s0: 0.5, proton: false },
  { s0: 0.01, proton: true },
  { s0: 2, proton: false },
  { s0: 0.2, proton: true },
  { s0: 0.3, proton: false },
  { s0: 0.02, proton: true },
  { s0: 0.05, proton: false },
  { s0: 0.1, proton: true },
  { s0: 3, proton: false },
];

const doubleKP = quantityKP(
  "time-for-a-packet-to-double",
  t("The time for a wave packet to double its width", "波包宽度加倍的时间"),
  t(
    `From $\\sigma(t) = \\sigma_0\\sqrt{1 + (\\hbar t/2m\\sigma_0^2)^2}$, the width doubles when $\\hbar t/2m\\sigma_0^2 = \\sqrt3$:

$$t_2 = \\frac{2\\sqrt3\\,m\\sigma_0^2}{\\hbar}.$$

The time grows as the **square** of the initial width and in proportion to the mass, so heavy, broad packets keep their shape far longer. For an electron $\\hbar/m_e = 0.116\\ \\mathrm{nm^2/fs}$; a proton is $1836$ times heavier.

> **Watch out.** Doubling means $\\sqrt{1 + u^2} = 2$, so $u = \\sqrt3$, not $u = 1$ or $u = 2$.`,
    `由 $\\sigma(t) = \\sigma_0\\sqrt{1 + (\\hbar t/2m\\sigma_0^2)^2}$，当 $\\hbar t/2m\\sigma_0^2 = \\sqrt3$ 时宽度加倍：

$$t_2 = \\frac{2\\sqrt3\\,m\\sigma_0^2}{\\hbar}。$$

这个时间与初始宽度的**平方**及质量成正比，所以又重又宽的波包能更久地保持形状。电子的 $\\hbar/m_e = 0.116\\ \\mathrm{nm^2/fs}$；质子重 $1836$ 倍。

> **注意。** 加倍意味着 $\\sqrt{1 + u^2} = 2$，所以 $u = \\sqrt3$，不是 $u = 1$ 或 $u = 2$。`,
  ),
  doubleCases,
  ({ s0, proton }) => {
    const hm = proton ? HBAR_M / 1836.15 : HBAR_M;
    const t2 = (2 * Math.sqrt(3) * s0 * s0) / hm;
    return {
      prompt: t(
        `A free ${proton ? "proton" : "electron"} starts as a Gaussian wave packet of width $${s0}\\ \\mathrm{nm}$. How long until its width has doubled? Take $\\hbar/m_e = 0.116\\ \\mathrm{nm^2/fs}$${proton ? " and $m_p = 1836\\,m_e$" : ""}.`,
        `自由${proton ? "质子" : "电子"}开始时是宽 $${s0}\\ \\mathrm{nm}$ 的高斯波包。经过多长时间宽度加倍？取 $\\hbar/m_e = 0.116\\ \\mathrm{nm^2/fs}$${proton ? "，$m_p = 1836\\,m_e$" : ""}。`,
      ),
      answer: t2,
      unit: "fs",
      mistakes: [
        miss((2 * s0 * s0) / hm, "Doubling needs u = √3, not 1.", "加倍要求 u = √3，不是 1。"),
        miss((4 * s0 * s0) / hm, "√(1 + u²) = 2 gives u = √3, not u = 2.", "√(1 + u²) = 2 得 u = √3，不是 u = 2。"),
        ...(proton
          ? [
              miss(
                (2 * Math.sqrt(3) * s0 * s0) / HBAR_M,
                "A proton is 1836 times heavier than an electron, so it spreads 1836 times more slowly.",
                "质子比电子重 1836 倍，所以扩散慢 1836 倍。",
              ),
            ]
          : []),
      ],
      reason: t(
        `$t_2 = \\dfrac{2\\sqrt3\\,\\sigma_0^2}{\\hbar/m} = \\dfrac{2\\sqrt3 \\times ${s0}^2}{${sh(hm)}} = ${qv(t2, "fs")}$.`,
        `$t_2 = \\dfrac{2\\sqrt3\\,\\sigma_0^2}{\\hbar/m} = \\dfrac{2\\sqrt3 \\times ${s0}^2}{${sh(hm)}} = ${qv(t2, "fs")}$。`,
      ),
      check: t(
        `At this time $u = \\sqrt3$ and $\\sigma = \\sigma_0\\sqrt{1 + 3} = 2\\sigma_0$. ✓`,
        `此时 $u = \\sqrt3$，$\\sigma = \\sigma_0\\sqrt{1 + 3} = 2\\sigma_0$。✓`,
      ),
    };
  },
);

/** freeParticleAndWavePackets is the topic of the free particle: wave packets, phase and group velocity, and spreading. */
export const freeParticleAndWavePackets: TopicDef = {
  id: "free-particle-and-wave-packets",
  title: t("The Free Particle and Wave Packets", "自由粒子与波包"),
  summary: t(
    "Find the group velocity ħk/m and phase velocity ħk/2m of a free particle's wave packet, how a Gaussian packet spreads, and the time 2√3mσ₀²/ħ for it to double.",
    "求自由粒子波包的群速度 ħk/m 与相速度 ħk/2m，高斯波包如何扩散，以及宽度加倍的时间 2√3mσ₀²/ħ。",
  ),
  strand: "modern",
  prerequisites: ["operators-and-commutators"],
  encompasses: [],
  intro: t(
    `A particle with exactly one momentum would be spread over all space. A real particle, found in one region, is a packet of waves with a range of momenta.

The packet moves at the group velocity, which turns out to be the classical speed. But its momenta differ, so the packet slowly spreads, the faster the tighter it began.

In this lesson we follow free wave packets.`,
    `动量完全确定的粒子会遍布整个空间。在某一区域内找到的真实粒子，是含有一定动量范围的波包。

波包以群速度运动，它正好是经典速率。但其中的动量各不相同，所以波包慢慢扩散，开始时越紧凑，扩散越快。

这节课追踪自由波包。`,
  ),
  knowledgePoints: [speedKP, spreadPacketKP, doubleKP],
};

// The delta-function well

/** deltaSvg draws the bound state of a delta-function well: a downward spike in the potential and a cusped exponential. */
const deltaSvg = (): string => {
  const cx = 160;
  const y0 = 120;
  let body = `<line x1="20" y1="${y0}" x2="300" y2="${y0}" stroke-width="1"/>${arrowHead(306, y0, 1, 0)}`;
  body += svgText(304, y0 + 18, "x");
  body += `<line x1="${cx}" y1="${y0}" x2="${cx}" y2="${y0 + 66}" stroke-width="2"/>${arrowHead(cx, y0 + 72, 0, 1)}`;
  body += svgText(cx + 8, y0 + 66, "V = −αδ(x)", "start");
  const k = 0.035;
  const pts: [number, number][] = [];
  for (let x = 24; x <= 296; x += 2) pts.push([x, y0 - 80 * Math.exp(-k * Math.abs(x - cx))]);
  body += polyline(pts, ' class="accent"');
  body += svgText(cx + 46, y0 - 58, "ψ(x) ∝ e^(−κ|x|)", "start");
  body += `<line x1="24" y1="${y0 + 40}" x2="140" y2="${y0 + 40}" stroke-dasharray="5 4" stroke-width="1"/>`;
  body += svgText(30, y0 + 34, "E &lt; 0", "start");
  return `${svgOpen(320, 200)}${body}</svg>`;
};

const deltaFigure = fig(
  deltaSvg(),
  "The delta-function well: the potential is zero except for an infinitely deep, infinitely narrow spike pointing down at x = 0. Its single bound state is a curve peaked at x = 0 with a sharp corner there, falling off exponentially on both sides; its energy, a dashed line, lies below zero.",
  "δ 函数势阱：势处处为零，只在 x = 0 处有一个向下的无限深、无限窄的尖峰。它唯一的束缚态是在 x = 0 处有尖角的峰形曲线，两侧按指数衰减；它的能量（虚线）低于零。",
);

const alphas: readonly number[] = [0.1, 0.2, 0.05, 0.3, 0.15, 0.08, 0.25, 0.12, 0.4, 0.06, 0.18, 0.5];

const deltaExplanation = (en: string, zh: string): Text =>
  t(
    `The **delta-function well** $V(x) = -\\alpha\\delta(x)$ is infinitely deep and infinitely narrow, with strength $\\alpha$ (in $\\mathrm{eV{\\cdot}nm}$). Away from $x = 0$ the particle is free; at $x = 0$, integrating the Schrödinger equation across the spike makes $\\psi'$ jump by $-\\dfrac{2m\\alpha}{\\hbar^2}\\psi(0)$.

It has exactly one bound state:

$$\\psi = \\sqrt\\kappa\\,e^{-\\kappa|x|}, \\qquad \\kappa = \\frac{m\\alpha}{\\hbar^2}, \\qquad E = -\\frac{m\\alpha^2}{2\\hbar^2}.$$

${en}

{{figure 0}}`,
    `**δ 函数势阱** $V(x) = -\\alpha\\delta(x)$ 无限深又无限窄，强度为 $\\alpha$（单位 $\\mathrm{eV{\\cdot}nm}$）。在 $x = 0$ 以外粒子是自由的；在 $x = 0$ 处，把薛定谔方程跨过尖峰积分，使 $\\psi'$ 跃变 $-\\dfrac{2m\\alpha}{\\hbar^2}\\psi(0)$。

它恰有一个束缚态：

$$\\psi = \\sqrt\\kappa\\,e^{-\\kappa|x|}, \\qquad \\kappa = \\frac{m\\alpha}{\\hbar^2}, \\qquad E = -\\frac{m\\alpha^2}{2\\hbar^2}。$$

${zh}

{{figure 0}}`,
  );

const boundKP = quantityKP(
  "bound-state-of-a-delta-well",
  t("The bound state of a delta-function well", "δ 函数势阱的束缚态"),
  deltaExplanation(
    `In terms of $\\hbar^2/2m$, the energy is $E = -\\dfrac{\\alpha^2}{4(\\hbar^2/2m)}$.

> **Watch out.** The energy is negative, below the top of the well, and it grows as the **square** of the strength.`,
    `用 $\\hbar^2/2m$ 表示，能量为 $E = -\\dfrac{\\alpha^2}{4(\\hbar^2/2m)}$。

> **注意。** 能量是负的，低于势阱顶部；它与强度的**平方**成正比。`,
  ),
  alphas,
  (a) => {
    const E = -(a * a) / (4 * HB2M);
    return {
      prompt: withT(
        t(
          `An electron is bound by a delta-function well $V = -\\alpha\\delta(x)$ with $\\alpha = ${a}\\ \\mathrm{eV{\\cdot}nm}$. Find the energy of its bound state.`,
          `电子被 δ 函数势阱 $V = -\\alpha\\delta(x)$ 束缚，$\\alpha = ${a}\\ \\mathrm{eV{\\cdot}nm}$。求其束缚态的能量。`,
        ),
        constants,
      ),
      answer: E,
      unit: "eV",
      mistakes: [
        miss(-E, "A bound state lies below zero: E is negative.", "束缚态低于零：E 为负。"),
        miss(-(a * a) / (2 * HB2M), "E = −mα²/2ħ² = −α²/(4 × ħ²/2m).", "E = −mα²/2ħ² = −α²/(4 × ħ²/2m)。"),
        miss(-a / (4 * HB2M), "E grows as α², not α.", "E 与 α² 成正比，不是 α。"),
      ],
      reason: t(
        `$E = -\\dfrac{\\alpha^2}{4(\\hbar^2/2m)} = -\\dfrac{${a}^2}{4 \\times 0.0381} = ${qv(E, "eV")}$.`,
        `$E = -\\dfrac{\\alpha^2}{4(\\hbar^2/2m)} = -\\dfrac{${a}^2}{4 \\times 0.0381} = ${qv(E, "eV")}$。`,
      ),
      check: t(
        `With $\\kappa = \\alpha/2(\\hbar^2/2m) = ${qv(a / (2 * HB2M), "nm^-1")}$, $E = -(\\hbar^2/2m)\\kappa^2 = ${sh(-HB2M * (a / (2 * HB2M)) ** 2)}\\ \\mathrm{eV}$, the same. ✓`,
        `由 $\\kappa = \\alpha/2(\\hbar^2/2m) = ${qv(a / (2 * HB2M), "nm^-1")}$，$E = -(\\hbar^2/2m)\\kappa^2 = ${sh(-HB2M * (a / (2 * HB2M)) ** 2)}\\ \\mathrm{eV}$，相同。✓`,
      ),
    };
  },
  [deltaFigure],
);

const reachKP = quantityKP(
  "size-of-a-delta-bound-state",
  t("The size of a delta-well bound state", "δ 势阱束缚态的大小"),
  deltaExplanation(
    `The bound state falls off as $e^{-\\kappa|x|}$, so its size is the **decay length**

$$\\frac1\\kappa = \\frac{\\hbar^2}{m\\alpha} = \\frac{2(\\hbar^2/2m)}{\\alpha}.$$

A weak well binds loosely: the particle spreads far from the spike.

> **Watch out.** $\\kappa = m\\alpha/\\hbar^2$ has $\\hbar^2$, not $\\hbar^2/2m$, in the denominator, which is why the factor $2$ appears.`,
    `束缚态按 $e^{-\\kappa|x|}$ 衰减，所以它的大小是**衰减长度**

$$\\frac1\\kappa = \\frac{\\hbar^2}{m\\alpha} = \\frac{2(\\hbar^2/2m)}{\\alpha}。$$

弱势阱束缚得松：粒子分布到离尖峰很远处。

> **注意。** $\\kappa = m\\alpha/\\hbar^2$ 的分母是 $\\hbar^2$，不是 $\\hbar^2/2m$，所以出现因子 $2$。`,
  ),
  alphas,
  (a) => {
    const d = (2 * HB2M) / a;
    return {
      prompt: withT(
        t(
          `An electron is bound by a delta-function well with $\\alpha = ${a}\\ \\mathrm{eV{\\cdot}nm}$. Find the decay length $1/\\kappa$ of its bound state.`,
          `电子被 $\\alpha = ${a}\\ \\mathrm{eV{\\cdot}nm}$ 的 δ 函数势阱束缚。求其束缚态的衰减长度 $1/\\kappa$。`,
        ),
        constants,
      ),
      answer: d,
      unit: "nm",
      mistakes: [
        miss(HB2M / a, "1/κ = ħ²/mα = 2(ħ²/2m)/α: keep the 2.", "1/κ = ħ²/mα = 2(ħ²/2m)/α：要保留 2。"),
        miss(a / (2 * HB2M), "That is κ, in nm⁻¹; the length is its inverse.", "这是以 nm⁻¹ 为单位的 κ；长度是它的倒数。"),
        miss(d / 2, "|ψ|² falls as e^(−2κ|x|), but the decay length of ψ is 1/κ.", "|ψ|² 按 e^(−2κ|x|) 衰减，但 ψ 的衰减长度是 1/κ。"),
      ],
      reason: t(
        `$\\dfrac1\\kappa = \\dfrac{2(\\hbar^2/2m)}{\\alpha} = \\dfrac{2 \\times 0.0381}{${a}} = ${qv(d, "nm")}$.`,
        `$\\dfrac1\\kappa = \\dfrac{2(\\hbar^2/2m)}{\\alpha} = \\dfrac{2 \\times 0.0381}{${a}} = ${qv(d, "nm")}$。`,
      ),
      check: t(
        `The probability of finding it within $1/\\kappa$ of the spike is $1 - e^{-2} = 0.865$, whatever $\\alpha$: the length sets the scale. ✓`,
        `在离尖峰 $1/\\kappa$ 以内找到它的概率是 $1 - e^{-2} = 0.865$，与 $\\alpha$ 无关：这个长度给出尺度。✓`,
      ),
    };
  },
  [deltaFigure],
);

const passCases: readonly { a: number; E: number }[] = [
  { a: 0.1, E: 0.1 },
  { a: 0.2, E: 0.5 },
  { a: 0.05, E: 0.01 },
  { a: 0.3, E: 2 },
  { a: 0.15, E: 0.05 },
  { a: 0.08, E: 0.2 },
  { a: 0.25, E: 0.3 },
  { a: 0.12, E: 1 },
  { a: 0.4, E: 0.8 },
  { a: 0.06, E: 0.03 },
  { a: 0.18, E: 5 },
  { a: 0.5, E: 1.5 },
];

const passKP = quantityKP(
  "transmission-past-a-delta-well",
  t("Transmission past a delta-function well", "越过 δ 函数势阱的透射"),
  t(
    `A particle of energy $E > 0$ coming at the delta-function well $V = -\\alpha\\delta(x)$ is partly reflected, although classically it would pass straight over. Matching the waves at $x = 0$ gives

$$T = \\frac{1}{1 + \\dfrac{m\\alpha^2}{2\\hbar^2E}} = \\frac{1}{1 + |E_b|/E}, \\qquad R = 1 - T,$$

where $|E_b| = m\\alpha^2/2\\hbar^2$ is the binding energy of the bound state. Fast particles pass almost freely; slow ones mostly bounce back.

> **Watch out.** A well reflects as well as a barrier: $R$ is not zero just because the potential goes down. The formula is the same for a delta barrier, $+\\alpha\\delta(x)$.`,
    `能量 $E > 0$ 的粒子射向 δ 函数势阱 $V = -\\alpha\\delta(x)$ 时会部分反射，尽管经典粒子会直接越过。在 $x = 0$ 处衔接波函数得

$$T = \\frac{1}{1 + \\dfrac{m\\alpha^2}{2\\hbar^2E}} = \\frac{1}{1 + |E_b|/E}, \\qquad R = 1 - T，$$

其中 $|E_b| = m\\alpha^2/2\\hbar^2$ 是束缚态的结合能。快粒子几乎自由通过；慢粒子大多弹回。

> **注意。** 势阱和势垒一样会反射：势向下并不意味着 $R$ 为零。对 δ 势垒 $+\\alpha\\delta(x)$，公式相同。`,
  ),
  passCases,
  ({ a, E }) => {
    const Eb = (a * a) / (4 * HB2M);
    const T = 1 / (1 + Eb / E);
    return {
      prompt: withT(
        t(
          `An electron of energy $${E}\\ \\mathrm{eV}$ meets a delta-function well with $\\alpha = ${a}\\ \\mathrm{eV{\\cdot}nm}$. What fraction of it is transmitted?`,
          `能量 $${E}\\ \\mathrm{eV}$ 的电子遇到 $\\alpha = ${a}\\ \\mathrm{eV{\\cdot}nm}$ 的 δ 函数势阱。透射的比例是多少？`,
        ),
        constants,
      ),
      answer: T,
      unit: "",
      mistakes: [
        miss(1 - T, "That is the reflected fraction R.", "这是反射比例 R。"),
        miss(1 - Eb / E, "T = 1/(1 + |E_b|/E), not 1 − |E_b|/E.", "T = 1/(1 + |E_b|/E)，不是 1 − |E_b|/E。"),
        miss(1 / (1 + E / Eb), "The ratio is |E_b|/E: higher energy passes more easily.", "比值是 |E_b|/E：能量越高越容易通过。"),
      ],
      reason: t(
        `$|E_b| = \\dfrac{\\alpha^2}{4(\\hbar^2/2m)} = \\dfrac{${a}^2}{4 \\times 0.0381} = ${qv(Eb, "eV")}$, so $T = \\dfrac{1}{1 + ${sh(Eb)}/${E}} = ${sh(T)}$.`,
        `$|E_b| = \\dfrac{\\alpha^2}{4(\\hbar^2/2m)} = \\dfrac{${a}^2}{4 \\times 0.0381} = ${qv(Eb, "eV")}$，所以 $T = \\dfrac{1}{1 + ${sh(Eb)}/${E}} = ${sh(T)}$。`,
      ),
      check: t(
        `$R = ${sh(1 - T)}$ and $R + T = 1$: every particle is either reflected or transmitted. ✓`,
        `$R = ${sh(1 - T)}$，$R + T = 1$：每个粒子不是反射就是透射。✓`,
      ),
    };
  },
);

/** deltaFunctionWell is the topic of the delta-function potential: its bound state, the size of that state and scattering past it. */
export const deltaFunctionWell: TopicDef = {
  id: "delta-function-well",
  title: t("The Delta-Function Well", "δ 函数势阱"),
  summary: t(
    "Find the single bound state of a delta-function well, its energy −mα²/2ħ² and size ħ²/mα, and the transmission 1/(1 + |E_b|/E) of a particle passing it.",
    "求 δ 函数势阱唯一的束缚态，其能量 −mα²/2ħ² 与大小 ħ²/mα，以及粒子越过它的透射率 1/(1 + |E_b|/E)。",
  ),
  strand: "modern",
  prerequisites: ["finite-well-and-tunnelling", "normalization-and-expectation-values"],
  encompasses: [],
  intro: t(
    `Squeeze a finite well narrower and deeper, keeping the product of width and depth fixed, and you reach the delta-function well: a spike of zero width and infinite depth.

It is the simplest potential with both a bound state and scattering, and everything about it can be worked out exactly. It also shows a purely quantum effect: a dip in the potential reflects particles.

In this lesson we solve the delta-function well.`,
    `把有限深势阱变窄变深，同时保持宽度与深度之积不变，就得到 δ 函数势阱：宽度为零、深度无限的尖峰。

它是既有束缚态又有散射的最简单的势，一切都可以精确求出。它还显示出纯量子的效应：势的凹陷也会反射粒子。

这节课求解 δ 函数势阱。`,
  ),
  knowledgePoints: [boundKP, reachKP, passKP],
};

// Scattering at a step

/** stepSvg draws a potential step with the incident, reflected and transmitted waves of a particle above it. */
const stepSvg = (): string => {
  const y0 = 160;
  const yV = 100;
  let body = `<line x1="20" y1="${y0}" x2="300" y2="${y0}" stroke-width="1"/>${arrowHead(306, y0, 1, 0)}`;
  body += svgText(304, y0 + 18, "x") + svgText(160, y0 + 18, "0");
  body += `<polyline points="20,${y0} 160,${y0} 160,${yV} 300,${yV}" stroke-width="2"/>`;
  body += svgText(296, yV + 18, "V₀", "end");
  body += `<line x1="20" y1="60" x2="300" y2="60" stroke-dasharray="5 4" stroke-width="1"/>`;
  body += svgText(24, 54, "E", "start");
  const wave = (x1: number, x2: number, y: number, k: number) => {
    const pts: [number, number][] = [];
    for (let x = x1; x <= x2; x += 1.5) pts.push([x, y - 7 * Math.sin(k * (x - x1))]);
    return polyline(pts, ' class="accent" stroke-width="1.2"');
  };
  body += wave(34, 132, 88, 0.32) + `<line x1="60" y1="108" x2="110" y2="108" stroke-width="1"/>${arrowHead(118, 108, 1, 0, 6)}`;
  body += svgText(85, 124, "1");
  body += wave(34, 132, 30, 0.32) + `<line x1="110" y1="44" x2="60" y2="44" stroke-width="1"/>${arrowHead(52, 44, -1, 0, 6)}`;
  body += svgText(85, 20, "R");
  body += wave(176, 290, 80, 0.16) + `<line x1="210" y1="44" x2="260" y2="44" stroke-width="1"/>${arrowHead(268, 44, 1, 0, 6)}`;
  body += svgText(235, 34, "T");
  return `${svgOpen(320, 186)}${body}</svg>`;
};

const stepFigure = fig(
  stepSvg(),
  "A potential step: zero for x < 0 and V₀ for x > 0. A particle of energy E above V₀ comes from the left as an incident wave; part is reflected back to the left with probability R and part goes on to the right as a longer transmitted wave with probability T.",
  "势阶：x < 0 时为零，x > 0 时为 V₀。能量 E 高于 V₀ 的粒子作为入射波从左边射来；一部分以概率 R 反射回左边，一部分以概率 T 作为波长较长的透射波继续向右。",
);

const upCases: readonly { E: number; V: number }[] = [
  { E: 2, V: 1 },
  { E: 5, V: 4 },
  { E: 10, V: 2 },
  { E: 1.5, V: 1 },
  { E: 3, V: 2.5 },
  { E: 8, V: 6 },
  { E: 1.2, V: 1 },
  { E: 20, V: 5 },
  { E: 4, V: 3 },
  { E: 0.5, V: 0.3 },
  { E: 9, V: 8 },
  { E: 6, V: 1.5 },
];

const stepExplanation = (en: string, zh: string): Text =>
  t(
    `At a step from $V = 0$ to $V = V_0$, a particle of energy $E > V_0$ has wave number $k_1 = \\sqrt{2mE}/\\hbar$ on the left and $k_2 = \\sqrt{2m(E - V_0)}/\\hbar$ on the right. Matching $\\psi$ and $\\psi'$ at the step gives

$$R = \\left(\\frac{k_1 - k_2}{k_1 + k_2}\\right)^2, \\qquad T = \\frac{4k_1k_2}{(k_1 + k_2)^2}, \\qquad R + T = 1.$$

Since $k \\propto \\sqrt{\\text{kinetic energy}}$, only the ratio $k_2/k_1 = \\sqrt{(E - V_0)/E}$ matters, not the mass.

${en}

{{figure 0}}`,
    `在从 $V = 0$ 到 $V = V_0$ 的势阶处，能量 $E > V_0$ 的粒子在左边的波数为 $k_1 = \\sqrt{2mE}/\\hbar$，右边为 $k_2 = \\sqrt{2m(E - V_0)}/\\hbar$。在势阶处衔接 $\\psi$ 与 $\\psi'$ 得

$$R = \\left(\\frac{k_1 - k_2}{k_1 + k_2}\\right)^2, \\qquad T = \\frac{4k_1k_2}{(k_1 + k_2)^2}, \\qquad R + T = 1。$$

由于 $k$ 与动能的平方根成正比，只有比值 $k_2/k_1 = \\sqrt{(E - V_0)/E}$ 要紧，与质量无关。

${zh}

{{figure 0}}`,
  );

const upKP = quantityKP(
  "reflection-at-a-step-up",
  t("Reflection at a step up", "向上势阶处的反射"),
  stepExplanation(
    `> **Watch out.** A classical particle with $E > V_0$ always passes; a quantum one is sometimes reflected, and more so the closer $E$ is to $V_0$.`,
    `> **注意。** $E > V_0$ 的经典粒子总能通过；量子粒子有时被反射，$E$ 越接近 $V_0$ 反射越多。`,
  ),
  upCases,
  ({ E, V }) => {
    const k1 = Math.sqrt(E);
    const k2 = Math.sqrt(E - V);
    const R = ((k1 - k2) / (k1 + k2)) ** 2;
    return {
      prompt: t(
        `A particle of energy $${E}\\ \\mathrm{eV}$ meets a potential step of height $${V}\\ \\mathrm{eV}$. What is the probability that it is reflected?`,
        `能量 $${E}\\ \\mathrm{eV}$ 的粒子遇到高 $${V}\\ \\mathrm{eV}$ 的势阶。它被反射的概率是多少？`,
      ),
      answer: R,
      unit: "",
      mistakes: [
        miss(1 - R, "That is the transmission T.", "这是透射率 T。"),
        miss((k1 - k2) / (k1 + k2), "R is the square of the amplitude ratio.", "R 是振幅比的平方。"),
        miss(
          ((E - (E - V)) / (E + (E - V))) ** 2,
          "Use the wave numbers, which go as the square roots of the kinetic energies.",
          "要用波数，它与动能的平方根成正比。",
        ),
      ],
      reason: t(
        `$\\dfrac{k_2}{k_1} = \\sqrt{\\dfrac{${E} - ${V}}{${E}}} = ${sh(k2 / k1)}$, so $R = \\left(\\dfrac{1 - ${sh(k2 / k1)}}{1 + ${sh(k2 / k1)}}\\right)^2 = ${sh(R)}$.`,
        `$\\dfrac{k_2}{k_1} = \\sqrt{\\dfrac{${E} - ${V}}{${E}}} = ${sh(k2 / k1)}$，所以 $R = \\left(\\dfrac{1 - ${sh(k2 / k1)}}{1 + ${sh(k2 / k1)}}\\right)^2 = ${sh(R)}$。`,
      ),
      check: t(
        `$T = \\dfrac{4k_1k_2}{(k_1 + k_2)^2} = ${sh(1 - R)}$, and $R + T = 1$. ✓`,
        `$T = \\dfrac{4k_1k_2}{(k_1 + k_2)^2} = ${sh(1 - R)}$，$R + T = 1$。✓`,
      ),
    };
  },
  [stepFigure],
);

const downCases: readonly { E: number; V: number }[] = [
  { E: 1, V: 3 },
  { E: 0.5, V: 4 },
  { E: 2, V: 2 },
  { E: 0.1, V: 5 },
  { E: 3, V: 1 },
  { E: 0.2, V: 0.6 },
  { E: 1.5, V: 6 },
  { E: 4, V: 12 },
  { E: 0.05, V: 2 },
  { E: 5, V: 4 },
  { E: 0.3, V: 9 },
  { E: 2.5, V: 0.5 },
];

const downKP = quantityKP(
  "transmission-at-a-step-down",
  t("Transmission at a step down", "向下势阶处的透射"),
  stepExplanation(
    `The same formulas hold for a step **down**, where the potential drops by $V_0$: then $k_2 = \\sqrt{2m(E + V_0)}/\\hbar$ is larger than $k_1$. The particle can be reflected even though it is speeding up.

> **Watch out.** $T$ is not the square of the amplitude ratio $2k_1/(k_1 + k_2)$: the transmitted wave moves at a different speed, so the probability current carries the extra factor $k_2/k_1$.`,
    `对向**下**的势阶，势下降 $V_0$，公式相同：此时 $k_2 = \\sqrt{2m(E + V_0)}/\\hbar$ 大于 $k_1$。粒子即使在加速也可能被反射。

> **注意。** $T$ 不是振幅比 $2k_1/(k_1 + k_2)$ 的平方：透射波以不同速度运动，所以概率流多一个因子 $k_2/k_1$。`,
  ),
  downCases,
  ({ E, V }) => {
    const k1 = Math.sqrt(E);
    const k2 = Math.sqrt(E + V);
    const T = (4 * k1 * k2) / (k1 + k2) ** 2;
    return {
      prompt: t(
        `A particle of kinetic energy $${E}\\ \\mathrm{eV}$ comes to a place where the potential drops suddenly by $${V}\\ \\mathrm{eV}$. What is the probability that it goes on?`,
        `动能 $${E}\\ \\mathrm{eV}$ 的粒子来到势突然下降 $${V}\\ \\mathrm{eV}$ 的地方。它继续前进的概率是多少？`,
      ),
      answer: T,
      unit: "",
      mistakes: [
        miss(1 - T, "That is the reflection R.", "这是反射率 R。"),
        miss(
          ((2 * k1) / (k1 + k2)) ** 2,
          "Multiply the squared amplitude ratio by k₂/k₁ for the current.",
          "概率流要把振幅比的平方乘以 k₂/k₁。",
        ),
        miss(1, "A sudden drop reflects part of a quantum particle.", "突然下降会反射量子粒子的一部分。"),
      ],
      reason: t(
        `$\\dfrac{k_2}{k_1} = \\sqrt{\\dfrac{${E} + ${V}}{${E}}} = ${sh(k2 / k1)}$, so $T = \\dfrac{4 \\times ${sh(k2 / k1)}}{(1 + ${sh(k2 / k1)})^2} = ${sh(T)}$.`,
        `$\\dfrac{k_2}{k_1} = \\sqrt{\\dfrac{${E} + ${V}}{${E}}} = ${sh(k2 / k1)}$，所以 $T = \\dfrac{4 \\times ${sh(k2 / k1)}}{(1 + ${sh(k2 / k1)})^2} = ${sh(T)}$。`,
      ),
      check: t(
        `$R = \\left(\\dfrac{k_1 - k_2}{k_1 + k_2}\\right)^2 = ${sh(1 - T)}$ and $R + T = 1$. ✓`,
        `$R = \\left(\\dfrac{k_1 - k_2}{k_1 + k_2}\\right)^2 = ${sh(1 - T)}$，$R + T = 1$。✓`,
      ),
    };
  },
  [stepFigure],
);

type Bounce = "all" | "part";
const bounceCategories: Record<Bounce, Category> = {
  all: {
    name: t("Wholly reflected: R = 1", "全部反射：R = 1"),
    not: t(
      "Here the particle has a travelling wave on the far side, so some current gets through.",
      "这里粒子在另一侧有行波，所以有一部分概率流通过。",
    ),
  },
  part: {
    name: t("Partly reflected and partly transmitted", "部分反射、部分透射"),
    not: t(
      "Here there is no travelling wave beyond: only a decaying tail or nothing, so all comes back.",
      "这里另一侧没有行波：只有衰减的尾巴或什么都没有，所以全部返回。",
    ),
  },
};
const bounceCases: readonly Case<Bounce>[] = [
  {
    q: t(
      "A particle of energy $1\\ \\mathrm{eV}$ meets a step of height $2\\ \\mathrm{eV}$. Is it wholly reflected?",
      "能量 $1\\ \\mathrm{eV}$ 的粒子遇到高 $2\\ \\mathrm{eV}$ 的势阶。它会全部反射吗？",
    ),
    k: "all",
    reason: t(
      "$E < V_0$: beyond the step $\\psi$ only decays, carrying no current, so $R = 1$: **wholly** reflected.",
      "$E < V_0$：势阶后 $\\psi$ 只衰减，不携带概率流，所以 $R = 1$：**全部**反射。",
    ),
  },
  {
    q: t(
      "A particle of energy $3\\ \\mathrm{eV}$ meets a step of height $2\\ \\mathrm{eV}$. Is it wholly reflected?",
      "能量 $3\\ \\mathrm{eV}$ 的粒子遇到高 $2\\ \\mathrm{eV}$ 的势阶。它会全部反射吗？",
    ),
    k: "part",
    reason: t("$E > V_0$: there is a travelling wave beyond, so **partly** each.", "$E > V_0$：另一侧有行波，所以**部分**反射、部分透射。"),
  },
  {
    q: t("A particle meets an infinitely high wall. Is it wholly reflected?", "粒子遇到无限高的墙。它会全部反射吗？"),
    k: "all",
    reason: t("$\\psi = 0$ beyond the wall: **wholly** reflected.", "墙后 $\\psi = 0$：**全部**反射。"),
  },
  {
    q: t(
      "An electron reaches a place where the potential suddenly drops by $5\\ \\mathrm{eV}$. Is it wholly reflected?",
      "电子到达势突然下降 $5\\ \\mathrm{eV}$ 的地方。它会全部反射吗？",
    ),
    k: "part",
    reason: t(
      "A step down has a travelling wave beyond, yet the mismatch of $k$ still reflects some: **partly** each.",
      "向下的势阶另一侧有行波，但 $k$ 的不匹配仍反射一部分：**部分**反射、部分透射。",
    ),
  },
  {
    q: t(
      "A particle of energy $0.5\\ \\mathrm{eV}$ meets a step of height $0.5001\\ \\mathrm{eV}$. Is it wholly reflected?",
      "能量 $0.5\\ \\mathrm{eV}$ 的粒子遇到高 $0.5001\\ \\mathrm{eV}$ 的势阶。它会全部反射吗？",
    ),
    k: "all",
    reason: t("Still $E < V_0$, however slightly: $R = 1$, **wholly** reflected.", "仍然 $E < V_0$，无论差多少：$R = 1$，**全部**反射。"),
  },
  {
    q: t(
      "A particle of energy $2.01\\ \\mathrm{eV}$ meets a step of height $2\\ \\mathrm{eV}$. Is it wholly reflected?",
      "能量 $2.01\\ \\mathrm{eV}$ 的粒子遇到高 $2\\ \\mathrm{eV}$ 的势阶。它会全部反射吗？",
    ),
    k: "part",
    reason: t(
      "$E > V_0$: $R$ is close to $1$ but not equal; **partly** each.",
      "$E > V_0$：$R$ 接近 $1$ 但不等于 $1$；**部分**反射、部分透射。",
    ),
  },
  {
    q: t(
      "A particle of energy $4\\ \\mathrm{eV}$ meets a very long step of height $10\\ \\mathrm{eV}$. Is it wholly reflected?",
      "能量 $4\\ \\mathrm{eV}$ 的粒子遇到很长的高 $10\\ \\mathrm{eV}$ 的势阶。它会全部反射吗？",
    ),
    k: "all",
    reason: t(
      "The step never ends, so there is nothing to tunnel into: **wholly** reflected, though $\\psi$ leaks a little way in.",
      "势阶没有尽头，无处可隧穿：**全部**反射，尽管 $\\psi$ 渗入一小段。",
    ),
  },
  {
    q: t(
      "A particle of energy $4\\ \\mathrm{eV}$ meets a thin barrier of height $10\\ \\mathrm{eV}$ with free space beyond. Is it wholly reflected?",
      "能量 $4\\ \\mathrm{eV}$ 的粒子遇到高 $10\\ \\mathrm{eV}$ 的薄势垒，势垒后是自由空间。它会全部反射吗？",
    ),
    k: "part",
    reason: t(
      "It can tunnel through to a travelling wave beyond: **partly** each.",
      "它可以隧穿到另一侧成为行波：**部分**反射、部分透射。",
    ),
  },
  {
    q: t(
      "A particle meets a delta-function well $-\\alpha\\delta(x)$ with energy $E > 0$. Is it wholly reflected?",
      "能量 $E > 0$ 的粒子遇到 δ 函数势阱 $-\\alpha\\delta(x)$。它会全部反射吗？",
    ),
    k: "part",
    reason: t(
      "$T = 1/(1 + |E_b|/E)$ is between $0$ and $1$: **partly** each.",
      "$T = 1/(1 + |E_b|/E)$ 介于 $0$ 与 $1$ 之间：**部分**反射、部分透射。",
    ),
  },
  {
    q: t(
      "A particle of energy $E$ meets a step of height $V_0 = 2E$. Is it wholly reflected?",
      "能量为 $E$ 的粒子遇到高 $V_0 = 2E$ 的势阶。它会全部反射吗？",
    ),
    k: "all",
    reason: t("$E < V_0$: **wholly** reflected.", "$E < V_0$：**全部**反射。"),
  },
  {
    q: t(
      "A particle of energy $E$ meets a step of height $V_0 = E/2$. Is it wholly reflected?",
      "能量为 $E$ 的粒子遇到高 $V_0 = E/2$ 的势阶。它会全部反射吗？",
    ),
    k: "part",
    reason: t("$E > V_0$: **partly** each, with $R = 0.0294$.", "$E > V_0$：**部分**反射、部分透射，$R = 0.0294$。"),
  },
  {
    q: t(
      "A particle meets a step whose height $V_0$ is negative, a drop, with $|V_0| = 3E$. Is it wholly reflected?",
      "粒子遇到高度 $V_0$ 为负（即下降）的势阶，$|V_0| = 3E$。它会全部反射吗？",
    ),
    k: "part",
    reason: t(
      "A drop always has a travelling wave beyond: **partly** each, here $R = 1/9$.",
      "下降的势阶另一侧总有行波：**部分**反射、部分透射，这里 $R = 1/9$。",
    ),
  },
];

const bounceKP: KnowledgePointDef = {
  id: "when-a-step-reflects-everything",
  title: t("When a step reflects everything", "势阶何时全部反射"),
  explanation: t(
    `What comes back from a step depends on whether a **travelling** wave can exist beyond it.

- $E < V_0$, the step going on for ever: beyond it $\\psi \\propto e^{-\\kappa x}$ only decays and carries no probability current, so $R = 1$. The particle leaks a distance $1/\\kappa$ into the step but always returns.
- $E > V_0$, or a step **down**: there is a travelling wave beyond, and $0 < R < 1$, however large or small.
- A thin barrier with free space beyond lets the decaying tail reach the far side, so some particles **tunnel** through.

{{figure 0}}

> **Watch out.** Above the step $R$ is never exactly zero, and below it the leaking into the step does not mean transmission.`,
    `从势阶返回什么，取决于势阶另一侧能否存在**行**波。

- $E < V_0$ 且势阶无限延伸：势阶内 $\\psi \\propto e^{-\\kappa x}$ 只衰减，不携带概率流，所以 $R = 1$。粒子渗入势阶 $1/\\kappa$ 的距离，但总会返回。
- $E > V_0$，或势阶向**下**：另一侧有行波，$0 < R < 1$，无论大小。
- 另一侧是自由空间的薄势垒，衰减的尾巴能到达另一侧，所以有些粒子**隧穿**过去。

{{figure 0}}

> **注意。** 在势阶之上 $R$ 从不严格为零；在势阶之下，渗入势阶并不意味着透射。`,
  ),
  figures: [stepFigure],
  generate: (rng) =>
    classify(
      rng,
      bounceCategories,
      bounceCases,
      t("Ask whether a travelling wave can exist beyond the step. ✓", "问一问势阶另一侧能否存在行波。✓"),
    ),
};

/** scatteringAtAStep is the topic of a particle meeting a potential step: reflection, transmission and total reflection. */
export const scatteringAtAStep: TopicDef = {
  id: "scattering-at-a-step",
  title: t("Scattering at a Potential Step", "势阶处的散射"),
  summary: t(
    "Find the reflection ((k₁ − k₂)/(k₁ + k₂))² and transmission 4k₁k₂/(k₁ + k₂)² of a particle at a step up or down, and tell when a step reflects everything.",
    "求粒子在向上或向下的势阶处的反射率 ((k₁ − k₂)/(k₁ + k₂))² 与透射率 4k₁k₂/(k₁ + k₂)²，并判断势阶何时全部反射。",
  ),
  strand: "modern",
  prerequisites: ["delta-function-well", "free-particle-and-wave-packets"],
  encompasses: [],
  intro: t(
    `A ball rolling toward a small step either rolls over it or comes back, depending only on whether it has enough energy. A quantum particle is more uncertain: even with energy to spare, it is sometimes reflected.

Matching the waves on the two sides of the step gives the chances of each outcome, and they always add to one.

In this lesson we work out reflection and transmission at a step.`,
    `滚向小台阶的球要么滚过去，要么滚回来，只取决于它的能量是否足够。量子粒子更不确定：即使能量绰绰有余，它有时也会被反射。

衔接台阶两侧的波，就得到每种结果的概率，它们之和总是一。

这节课计算势阶处的反射与透射。`,
  ),
  knowledgePoints: [upKP, downKP, bounceKP],
};

// The harmonic oscillator by ladder operators

const ladderBank: readonly Situation[] = [
  sit(
    t("What does the raising operator do to the oscillator state $\\psi_n$?", "升算符对振子态 $\\psi_n$ 作用的结果是什么？"),
    "a_+\\psi_n = \\sqrt{n + 1}\\,\\psi_{n+1}",
    [
      [
        "a_+\\psi_n = \\sqrt{n}\\,\\psi_{n+1}",
        "√n belongs to lowering; raising gives √(n + 1), so that a₊ψ₀ = ψ₁.",
        "√n 属于降算符；升算符给出 √(n + 1)，使 a₊ψ₀ = ψ₁。",
      ],
      ["a_+\\psi_n = (n + 1)\\,\\psi_{n+1}", "The factor is a square root: a₋a₊ψₙ = (n + 1)ψₙ.", "因子是平方根：a₋a₊ψₙ = (n + 1)ψₙ。"],
    ],
    "$a_+\\psi_n = \\sqrt{n + 1}\\,\\psi_{n+1}$, so that $a_-a_+\\psi_n = (n + 1)\\psi_n$.",
    "$a_+\\psi_n = \\sqrt{n + 1}\\,\\psi_{n+1}$，使得 $a_-a_+\\psi_n = (n + 1)\\psi_n$。",
  ),
  sit(
    t("What does the lowering operator do to the oscillator state $\\psi_n$?", "降算符对振子态 $\\psi_n$ 作用的结果是什么？"),
    "a_-\\psi_n = \\sqrt{n}\\,\\psi_{n-1}",
    [
      ["a_-\\psi_n = \\sqrt{n + 1}\\,\\psi_{n-1}", "Lowering gives √n, so that a₋ψ₀ = 0.", "降算符给出 √n，使 a₋ψ₀ = 0。"],
      ["a_-\\psi_n = n\\,\\psi_{n-1}", "The factor is a square root: a₊a₋ψₙ = nψₙ.", "因子是平方根：a₊a₋ψₙ = nψₙ。"],
    ],
    "$a_-\\psi_n = \\sqrt{n}\\,\\psi_{n-1}$, so that $a_+a_-\\psi_n = n\\psi_n$ and $a_-\\psi_0 = 0$.",
    "$a_-\\psi_n = \\sqrt{n}\\,\\psi_{n-1}$，使得 $a_+a_-\\psi_n = n\\psi_n$，$a_-\\psi_0 = 0$。",
  ),
  sit(
    t("What is the commutator of the ladder operators?", "升降算符的对易子是什么？"),
    "[a_-, a_+] = 1",
    [
      ["[a_-, a_+] = -1", "a₋a₊ − a₊a₋ = (n + 1) − n = +1 on every state.", "在每个态上 a₋a₊ − a₊a₋ = (n + 1) − n = +1。"],
      [
        "[a_-, a_+] = i\\hbar",
        "The ladder operators are scaled so that their commutator is the number 1.",
        "升降算符经过标度，使它们的对易子是数 1。",
      ],
    ],
    "On any $\\psi_n$, $a_-a_+ - a_+a_-$ gives $(n + 1) - n = 1$.",
    "在任意 $\\psi_n$ 上，$a_-a_+ - a_+a_-$ 给出 $(n + 1) - n = 1$。",
  ),
  sit(
    t("How is the oscillator Hamiltonian written with ladder operators?", "振子的哈密顿量如何用升降算符表示？"),
    "H = \\hbar\\omega\\left(a_+a_- + \\tfrac12\\right)",
    [
      ["H = \\hbar\\omega\\,a_+a_-", "That misses the zero-point energy ħω/2.", "这漏掉了零点能 ħω/2。"],
      [
        "H = \\hbar\\omega\\left(a_-a_+ + \\tfrac12\\right)",
        "a₋a₊ = a₊a₋ + 1, so with a₋a₊ the constant is −½.",
        "a₋a₊ = a₊a₋ + 1，所以用 a₋a₊ 时常数是 −½。",
      ],
    ],
    "$a_+a_-$ counts $n$, so $H = \\hbar\\omega(a_+a_- + \\tfrac12)$ gives $E_n = (n + \\tfrac12)\\hbar\\omega$.",
    "$a_+a_-$ 给出 $n$，所以 $H = \\hbar\\omega(a_+a_- + \\tfrac12)$ 给出 $E_n = (n + \\tfrac12)\\hbar\\omega$。",
  ),
  sit(
    t("What fixes the ground state $\\psi_0$ of the oscillator?", "什么条件确定振子的基态 $\\psi_0$？"),
    "a_-\\psi_0 = 0",
    [
      ["a_+\\psi_0 = 0", "Raising never stops; it is lowering that must end at the bottom.", "升算符永不停止；必须在底部终止的是降算符。"],
      ["a_-\\psi_0 = \\psi_0", "Below the ground state there is nothing: a₋ψ₀ must vanish.", "基态以下什么都没有：a₋ψ₀ 必须为零。"],
    ],
    "Lowering must stop, so $a_-\\psi_0 = 0$, a first-order equation whose solution is the Gaussian $\\psi_0 \\propto e^{-m\\omega x^2/2\\hbar}$.",
    "降低必须停止，所以 $a_-\\psi_0 = 0$；这个一阶方程的解是高斯函数 $\\psi_0 \\propto e^{-m\\omega x^2/2\\hbar}$。",
  ),
  sit(
    t("How is position written with ladder operators?", "位置如何用升降算符表示？"),
    "x = \\sqrt{\\dfrac{\\hbar}{2m\\omega}}\\,(a_+ + a_-)",
    [
      ["x = \\sqrt{\\dfrac{\\hbar}{m\\omega}}\\,(a_+ + a_-)", "The scale has 2mω under the root.", "标度的根号下是 2mω。"],
      [
        "x = \\sqrt{\\dfrac{\\hbar}{2m\\omega}}\\,(a_+ - a_-)",
        "The difference gives the momentum, with a factor i.",
        "差给出动量，还带一个因子 i。",
      ],
    ],
    "With $a_\\pm = (\\mp ip + m\\omega x)/\\sqrt{2\\hbar m\\omega}$, adding the two gives $x = \\sqrt{\\hbar/2m\\omega}\\,(a_+ + a_-)$.",
    "由 $a_\\pm = (\\mp ip + m\\omega x)/\\sqrt{2\\hbar m\\omega}$，两者相加得 $x = \\sqrt{\\hbar/2m\\omega}\\,(a_+ + a_-)$。",
  ),
  sit(
    t("How is momentum written with ladder operators?", "动量如何用升降算符表示？"),
    "p = i\\sqrt{\\dfrac{\\hbar m\\omega}{2}}\\,(a_+ - a_-)",
    [
      ["p = i\\sqrt{\\dfrac{\\hbar m\\omega}{2}}\\,(a_+ + a_-)", "The sum gives x; p comes from the difference.", "和给出 x；p 来自差。"],
      ["p = \\sqrt{\\dfrac{\\hbar m\\omega}{2}}\\,(a_+ - a_-)", "Without the i, p would not be Hermitian.", "没有 i，p 就不是厄米的。"],
    ],
    "Subtracting $a_-$ from $a_+$ leaves $-2ip/\\sqrt{2\\hbar m\\omega}$, so $p = i\\sqrt{\\hbar m\\omega/2}\\,(a_+ - a_-)$.",
    "$a_+$ 减去 $a_-$ 得 $-2ip/\\sqrt{2\\hbar m\\omega}$，所以 $p = i\\sqrt{\\hbar m\\omega/2}\\,(a_+ - a_-)$。",
  ),
  sit(
    t("How is the normalized state $\\psi_n$ built from the ground state?", "如何由基态构造归一化的态 $\\psi_n$？"),
    "\\psi_n = \\dfrac{1}{\\sqrt{n!}}\\,(a_+)^n\\psi_0",
    [
      ["\\psi_n = \\dfrac{1}{n!}\\,(a_+)^n\\psi_0", "Each step brings √k, so the product is √(n!).", "每一步带来 √k，所以乘积是 √(n!)。"],
      [
        "\\psi_n = (a_+)^n\\psi_0",
        "Each raising multiplies by √(n + 1): divide by √(n!) to normalize.",
        "每次升高乘以 √(n + 1)：要除以 √(n!) 才能归一化。",
      ],
    ],
    "$(a_+)^n\\psi_0 = \\sqrt{1 \\cdot 2 \\cdots n}\\,\\psi_n = \\sqrt{n!}\\,\\psi_n$.",
    "$(a_+)^n\\psi_0 = \\sqrt{1 \\cdot 2 \\cdots n}\\,\\psi_n = \\sqrt{n!}\\,\\psi_n$。",
  ),
  sit(
    t("What is $\\langle x\\rangle$ in the oscillator state $\\psi_n$?", "振子态 $\\psi_n$ 中的 $\\langle x\\rangle$ 是多少？"),
    "\\langle x\\rangle = 0",
    [
      [
        "\\langle x\\rangle = \\sqrt{\\dfrac{\\hbar}{2m\\omega}}",
        "a₊ and a₋ change n, so their terms are orthogonal to ψₙ.",
        "a₊ 与 a₋ 改变 n，所以它们的项与 ψₙ 正交。",
      ],
      [
        "\\langle x\\rangle = \\sqrt{\\dfrac{(n + \\frac12)\\hbar}{m\\omega}}",
        "That is σₓ, the spread; the average is zero.",
        "那是弥散 σₓ；平均值为零。",
      ],
    ],
    "$x\\psi_n$ contains only $\\psi_{n+1}$ and $\\psi_{n-1}$, both orthogonal to $\\psi_n$, so $\\langle x\\rangle = 0$.",
    "$x\\psi_n$ 只含 $\\psi_{n+1}$ 与 $\\psi_{n-1}$，二者都与 $\\psi_n$ 正交，所以 $\\langle x\\rangle = 0$。",
  ),
  sit(
    t("What is $[H, a_+]$ for the oscillator?", "振子的 $[H, a_+]$ 是什么？"),
    "[H, a_+] = \\hbar\\omega\\,a_+",
    [
      ["[H, a_+] = -\\hbar\\omega\\,a_+", "That sign belongs to a₋: lowering removes ħω.", "这个符号属于 a₋：降低减去 ħω。"],
      ["[H, a_+] = 0", "a₊ changes the energy, so it cannot commute with H.", "a₊ 改变能量，所以不能与 H 对易。"],
    ],
    "$[H, a_+] = \\hbar\\omega[a_+a_-, a_+] = \\hbar\\omega\\,a_+[a_-, a_+] = \\hbar\\omega\\,a_+$, so $H(a_+\\psi) = (E + \\hbar\\omega)(a_+\\psi)$.",
    "$[H, a_+] = \\hbar\\omega[a_+a_-, a_+] = \\hbar\\omega\\,a_+[a_-, a_+] = \\hbar\\omega\\,a_+$，所以 $H(a_+\\psi) = (E + \\hbar\\omega)(a_+\\psi)$。",
  ),
];

const ladderKP: KnowledgePointDef = {
  id: "ladder-operator-algebra",
  title: t("The algebra of ladder operators", "升降算符的代数"),
  explanation: t(
    `For the oscillator $H = \\dfrac{p^2}{2m} + \\dfrac12m\\omega^2x^2$, define the **ladder operators**

$$a_\\pm = \\frac{1}{\\sqrt{2\\hbar m\\omega}}(\\mp ip + m\\omega x), \\qquad [a_-, a_+] = 1, \\qquad H = \\hbar\\omega\\left(a_+a_- + \\tfrac12\\right).$$

Since $[H, a_\\pm] = \\pm\\hbar\\omega\\,a_\\pm$, $a_+$ raises the energy by $\\hbar\\omega$ and $a_-$ lowers it. The ladder must stop at the bottom, $a_-\\psi_0 = 0$, which gives $E_n = (n + \\tfrac12)\\hbar\\omega$ and

$$a_+\\psi_n = \\sqrt{n + 1}\\,\\psi_{n+1}, \\qquad a_-\\psi_n = \\sqrt{n}\\,\\psi_{n-1}.$$

> **Watch out.** Raising carries $\\sqrt{n + 1}$ and lowering $\\sqrt n$, square roots, not $n$ itself.`,
    `对振子 $H = \\dfrac{p^2}{2m} + \\dfrac12m\\omega^2x^2$，定义**升降算符**

$$a_\\pm = \\frac{1}{\\sqrt{2\\hbar m\\omega}}(\\mp ip + m\\omega x), \\qquad [a_-, a_+] = 1, \\qquad H = \\hbar\\omega\\left(a_+a_- + \\tfrac12\\right)。$$

由于 $[H, a_\\pm] = \\pm\\hbar\\omega\\,a_\\pm$，$a_+$ 使能量升高 $\\hbar\\omega$，$a_-$ 使它降低。阶梯必须在底部终止，$a_-\\psi_0 = 0$，由此得 $E_n = (n + \\tfrac12)\\hbar\\omega$ 以及

$$a_+\\psi_n = \\sqrt{n + 1}\\,\\psi_{n+1}, \\qquad a_-\\psi_n = \\sqrt{n}\\,\\psi_{n-1}。$$

> **注意。** 升算符带 $\\sqrt{n + 1}$，降算符带 $\\sqrt n$，是平方根，不是 $n$ 本身。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      ladderBank,
      t("Check the claim on ψ₀ or ψ₁, where every factor is easy. ✓", "在 ψ₀ 或 ψ₁ 上检验，那里每个因子都容易算。✓"),
    ),
};

const oscSpreadCases: readonly { hw: number; n: number }[] = [
  { hw: 0.1, n: 0 },
  { hw: 0.5, n: 1 },
  { hw: 1, n: 2 },
  { hw: 0.2, n: 3 },
  { hw: 0.05, n: 0 },
  { hw: 2, n: 1 },
  { hw: 0.3, n: 4 },
  { hw: 0.01, n: 2 },
  { hw: 0.8, n: 0 },
  { hw: 0.15, n: 1 },
  { hw: 4, n: 3 },
  { hw: 0.025, n: 5 },
];

const oscSpreadKP = quantityKP(
  "spread-of-an-oscillator-state",
  t("The spread in position of an oscillator state", "振子态的位置弥散"),
  t(
    `Ladder operators turn integrals into algebra. Since $x = \\sqrt{\\hbar/2m\\omega}\\,(a_+ + a_-)$,

$$x^2 = \\frac{\\hbar}{2m\\omega}\\left(a_+^2 + a_+a_- + a_-a_+ + a_-^2\\right),$$

and only the middle terms keep $\\psi_n$ in place: $a_+a_- \\to n$, $a_-a_+ \\to n + 1$. So $\\langle x\\rangle = 0$ and

$$\\sigma_x^2 = \\langle x^2\\rangle = \\left(n + \\tfrac12\\right)\\frac{\\hbar}{m\\omega}.$$

For an electron, $\\dfrac{\\hbar}{m\\omega} = \\dfrac{\\hbar^2}{m\\,\\hbar\\omega} = \\dfrac{2(\\hbar^2/2m)}{\\hbar\\omega}$, with $\\hbar^2/2m = 0.0381\\ \\mathrm{eV{\\cdot}nm^2}$.

> **Watch out.** The ground state still has a spread: $n + \\tfrac12$, not $n$. And $\\sigma_x$ is the square root of $\\langle x^2\\rangle$.`,
    `升降算符把积分变成代数。由于 $x = \\sqrt{\\hbar/2m\\omega}\\,(a_+ + a_-)$，

$$x^2 = \\frac{\\hbar}{2m\\omega}\\left(a_+^2 + a_+a_- + a_-a_+ + a_-^2\\right)，$$

只有中间两项使 $\\psi_n$ 保持不变：$a_+a_- \\to n$，$a_-a_+ \\to n + 1$。所以 $\\langle x\\rangle = 0$，且

$$\\sigma_x^2 = \\langle x^2\\rangle = \\left(n + \\tfrac12\\right)\\frac{\\hbar}{m\\omega}。$$

对电子，$\\dfrac{\\hbar}{m\\omega} = \\dfrac{\\hbar^2}{m\\,\\hbar\\omega} = \\dfrac{2(\\hbar^2/2m)}{\\hbar\\omega}$，其中 $\\hbar^2/2m = 0.0381\\ \\mathrm{eV{\\cdot}nm^2}$。

> **注意。** 基态仍有弥散：是 $n + \\tfrac12$，不是 $n$。$\\sigma_x$ 是 $\\langle x^2\\rangle$ 的平方根。`,
  ),
  oscSpreadCases,
  ({ hw, n }) => {
    const scale = (2 * HB2M) / hw;
    const s = Math.sqrt((n + 0.5) * scale);
    return {
      prompt: withT(
        t(
          `An electron is in the state $n = ${n}$ of a harmonic oscillator with $\\hbar\\omega = ${hw}\\ \\mathrm{eV}$. Find the standard deviation $\\sigma_x$ of its position.`,
          `电子处于 $\\hbar\\omega = ${hw}\\ \\mathrm{eV}$ 的谐振子的 $n = ${n}$ 态。求它位置的标准差 $\\sigma_x$。`,
        ),
        constants,
      ),
      answer: s,
      unit: "nm",
      mistakes: [
        miss(Math.sqrt(n * scale), "The zero-point part ½ remains: use n + ½.", "零点部分 ½ 仍在：要用 n + ½。"),
        miss(Math.sqrt((n + 0.5) * (scale / 2)), "ħ/mω = 2(ħ²/2m)/ħω: keep the 2.", "ħ/mω = 2(ħ²/2m)/ħω：要保留 2。"),
        miss((n + 0.5) * scale, "That is σₓ², in nm²; take the root.", "这是以 nm² 为单位的 σₓ²；要开方。"),
      ],
      reason: t(
        `$\\dfrac{\\hbar}{m\\omega} = \\dfrac{2 \\times 0.0381}{${hw}} = ${qv(scale, "nm^2")}$, so $\\sigma_x = \\sqrt{(${n} + \\tfrac12) \\times ${sh(scale)}} = ${qv(s, "nm")}$.`,
        `$\\dfrac{\\hbar}{m\\omega} = \\dfrac{2 \\times 0.0381}{${hw}} = ${qv(scale, "nm^2")}$，所以 $\\sigma_x = \\sqrt{(${n} + \\tfrac12) \\times ${sh(scale)}} = ${qv(s, "nm")}$。`,
      ),
      check: t(
        `By symmetry $\\sigma_p = (n + \\tfrac12)\\hbar/\\sigma_x$, so $\\sigma_x\\sigma_p = (${n} + \\tfrac12)\\hbar \\ge \\hbar/2$, with equality only for $n = 0$. ✓`,
        `由对称性 $\\sigma_p = (n + \\tfrac12)\\hbar/\\sigma_x$，所以 $\\sigma_x\\sigma_p = (${n} + \\tfrac12)\\hbar \\ge \\hbar/2$，只有 $n = 0$ 时取等号。✓`,
      ),
    };
  },
);

const swingCases: readonly { a: number; b: number; hw: number }[] = [
  { a: 1, b: 1, hw: 0.1 },
  { a: 3, b: 4, hw: 0.5 },
  { a: 1, b: 2, hw: 0.2 },
  { a: 2, b: 1, hw: 1 },
  { a: 1, b: 3, hw: 0.05 },
  { a: 4, b: 3, hw: 0.3 },
  { a: 2, b: 3, hw: 2 },
  { a: 5, b: 12, hw: 0.4 },
  { a: 1, b: 1, hw: 0.02 },
  { a: 3, b: 1, hw: 0.8 },
  { a: 2, b: 5, hw: 0.15 },
  { a: 1, b: 4, hw: 3 },
];

const swingKP = quantityKP(
  "swing-of-an-oscillator-superposition",
  t("The swing of an oscillator superposition", "振子叠加态的摆动"),
  t(
    `A mixture $\\Psi = c_0\\psi_0e^{-i\\omega t/2} + c_1\\psi_1e^{-3i\\omega t/2}$ with real $c_0, c_1$ is not stationary. With $x = \\sqrt{\\hbar/2m\\omega}\\,(a_+ + a_-)$, the only surviving terms are $\\langle\\psi_0|x|\\psi_1\\rangle = \\langle\\psi_1|x|\\psi_0\\rangle = \\sqrt{\\hbar/2m\\omega}$, so

$$\\langle x\\rangle(t) = 2c_0c_1\\sqrt{\\frac{\\hbar}{2m\\omega}}\\cos\\omega t.$$

The centre of the packet swings at the classical frequency $\\omega$. For an electron $\\dfrac{\\hbar}{2m\\omega} = \\dfrac{\\hbar^2/2m}{\\hbar\\omega}$.

> **Watch out.** Normalize first: for $A(a\\psi_0 + b\\psi_1)$, $c_0c_1 = ab/(a^2 + b^2)$. The factor $2$ comes from the two cross terms.`,
    `实系数 $c_0, c_1$ 的叠加 $\\Psi = c_0\\psi_0e^{-i\\omega t/2} + c_1\\psi_1e^{-3i\\omega t/2}$ 不是定态。由 $x = \\sqrt{\\hbar/2m\\omega}\\,(a_+ + a_-)$，只有 $\\langle\\psi_0|x|\\psi_1\\rangle = \\langle\\psi_1|x|\\psi_0\\rangle = \\sqrt{\\hbar/2m\\omega}$ 两项留下，所以

$$\\langle x\\rangle(t) = 2c_0c_1\\sqrt{\\frac{\\hbar}{2m\\omega}}\\cos\\omega t。$$

波包中心以经典频率 $\\omega$ 摆动。对电子，$\\dfrac{\\hbar}{2m\\omega} = \\dfrac{\\hbar^2/2m}{\\hbar\\omega}$。

> **注意。** 先归一化：对 $A(a\\psi_0 + b\\psi_1)$，$c_0c_1 = ab/(a^2 + b^2)$。因子 $2$ 来自两个交叉项。`,
  ),
  swingCases,
  ({ a, b, hw }) => {
    const len = Math.sqrt(HB2M / hw);
    const c = (a * b) / (a * a + b * b);
    const amp = 2 * c * len;
    return {
      prompt: withT(
        t(
          `An electron in a harmonic oscillator with $\\hbar\\omega = ${hw}\\ \\mathrm{eV}$ starts in $\\Psi = A(${a}\\psi_0 + ${b}\\psi_1)$. Find the amplitude of the oscillation of $\\langle x\\rangle$.`,
          `$\\hbar\\omega = ${hw}\\ \\mathrm{eV}$ 的谐振子中，电子开始时处于 $\\Psi = A(${a}\\psi_0 + ${b}\\psi_1)$。求 $\\langle x\\rangle$ 振荡的振幅。`,
        ),
        constants,
      ),
      answer: amp,
      unit: "nm",
      mistakes: [
        miss(c * len, "There are two cross terms: the amplitude is 2c₀c₁√(ħ/2mω).", "有两个交叉项：振幅是 2c₀c₁√(ħ/2mω)。"),
        miss(2 * a * b * len, "Normalize first: c₀c₁ = ab/(a² + b²).", "先归一化：c₀c₁ = ab/(a² + b²)。"),
        miss(2 * c * Math.sqrt((2 * HB2M) / hw), "The scale is √(ħ/2mω) = √((ħ²/2m)/ħω).", "标度是 √(ħ/2mω) = √((ħ²/2m)/ħω)。"),
      ],
      reason: t(
        `$\\sqrt{\\dfrac{\\hbar}{2m\\omega}} = \\sqrt{\\dfrac{0.0381}{${hw}}} = ${qv(len, "nm")}$ and $c_0c_1 = \\dfrac{${a} \\times ${b}}{${a * a + b * b}} = ${sh(c)}$, so the amplitude is $2 \\times ${sh(c)} \\times ${sh(len)} = ${qv(amp, "nm")}$.`,
        `$\\sqrt{\\dfrac{\\hbar}{2m\\omega}} = \\sqrt{\\dfrac{0.0381}{${hw}}} = ${qv(len, "nm")}$，$c_0c_1 = \\dfrac{${a} \\times ${b}}{${a * a + b * b}} = ${sh(c)}$，所以振幅为 $2 \\times ${sh(c)} \\times ${sh(len)} = ${qv(amp, "nm")}$。`,
      ),
      check: t(
        `The largest swing, for equal weights, is $\\sqrt{\\hbar/2m\\omega} = ${sh(len)}\\ \\mathrm{nm}$; this one is ${a === b ? "exactly that" : "smaller"}. ✓`,
        `权重相等时摆动最大，为 $\\sqrt{\\hbar/2m\\omega} = ${sh(len)}\\ \\mathrm{nm}$；本题${a === b ? "正好如此" : "比它小"}。✓`,
      ),
    };
  },
);

/** ladderOperators is the topic of the harmonic oscillator solved algebraically with raising and lowering operators. */
export const ladderOperators: TopicDef = {
  id: "ladder-operators",
  title: t("The Harmonic Oscillator by Ladder Operators", "用升降算符解谐振子"),
  summary: t(
    "Solve the oscillator with the ladder operators a₊ and a₋, use them to find the spread σₓ of a state, and the swing of ⟨x⟩ in a superposition of ψ₀ and ψ₁.",
    "用升降算符 a₊ 与 a₋ 解谐振子，用它们求一个态的弥散 σₓ，以及 ψ₀ 与 ψ₁ 叠加态中 ⟨x⟩ 的摆动。",
  ),
  strand: "modern",
  prerequisites: ["quantum-harmonic-oscillator", "operators-and-commutators"],
  encompasses: [{ topic: "quantum-harmonic-oscillator", weight: 0.3 }],
  intro: t(
    `The harmonic oscillator can be solved without solving a differential equation at all. Two operators, one raising the energy by a quantum and one lowering it, build every state from the ground state.

The same operators reduce integrals to counting: the spread of any state, or the motion of a superposition, follows from a few lines of algebra.

In this lesson we solve the oscillator with ladder operators.`,
    `谐振子完全可以不解微分方程而求解。两个算符，一个使能量升高一个量子，一个使它降低，就能由基态构造出每一个态。

同样的算符把积分化为计数：任一态的弥散、叠加态的运动，几行代数就能得到。

这节课用升降算符求解谐振子。`,
  ),
  knowledgePoints: [ladderKP, oscSpreadKP, swingKP],
};

// Hilbert space and Dirac notation

const diracBank: readonly Situation[] = [
  sit(
    t("How is the inner product related to its reverse?", "内积与它的反序有什么关系？"),
    "\\langle\\beta|\\alpha\\rangle = \\langle\\alpha|\\beta\\rangle^*",
    [
      [
        "\\langle\\beta|\\alpha\\rangle = \\langle\\alpha|\\beta\\rangle",
        "Swapping the order conjugates: the bra carries the complex conjugate.",
        "交换顺序要取共轭：左矢带复共轭。",
      ],
      [
        "\\langle\\beta|\\alpha\\rangle = -\\langle\\alpha|\\beta\\rangle",
        "The inner product is not antisymmetric; it is conjugate-symmetric.",
        "内积不是反对称的，而是共轭对称的。",
      ],
    ],
    "$\\langle\\beta|\\alpha\\rangle = \\int\\beta^*\\alpha\\,dx = \\left(\\int\\alpha^*\\beta\\,dx\\right)^* = \\langle\\alpha|\\beta\\rangle^*$.",
    "$\\langle\\beta|\\alpha\\rangle = \\int\\beta^*\\alpha\\,dx = \\left(\\int\\alpha^*\\beta\\,dx\\right)^* = \\langle\\alpha|\\beta\\rangle^*$。",
  ),
  sit(
    t(
      "What is the coefficient $c_n$ when $|\\psi\\rangle = \\sum c_n|e_n\\rangle$ in an orthonormal basis?",
      "在正交归一基中 $|\\psi\\rangle = \\sum c_n|e_n\\rangle$ 时，系数 $c_n$ 是什么？",
    ),
    "c_n = \\langle e_n|\\psi\\rangle",
    [
      ["c_n = \\langle\\psi|e_n\\rangle", "That is cₙ*: the basis vector goes in the bra.", "那是 cₙ*：基矢应放在左矢中。"],
      ["c_n = \\langle e_n|e_n\\rangle", "That is 1; project ψ, not the basis vector, onto eₙ.", "那是 1；要把 ψ 而不是基矢投影到 eₙ 上。"],
    ],
    "Take $\\langle e_m|$ of both sides: orthonormality leaves $\\langle e_m|\\psi\\rangle = c_m$.",
    "两边取 $\\langle e_m|$：正交归一性留下 $\\langle e_m|\\psi\\rangle = c_m$。",
  ),
  sit(
    t("Which equation says that an orthonormal basis is complete?", "哪个方程表示正交归一基是完备的？"),
    "\\sum_n|e_n\\rangle\\langle e_n| = 1",
    [
      [
        "\\sum_n\\langle e_n|e_n\\rangle = 1",
        "Each ⟨eₙ|eₙ⟩ is already 1; completeness is an operator identity.",
        "每个 ⟨eₙ|eₙ⟩ 已经是 1；完备性是算符恒等式。",
      ],
      ["\\langle e_m|e_n\\rangle = \\delta_{mn}", "That is orthonormality, not completeness.", "那是正交归一性，不是完备性。"],
    ],
    "Acting on any $|\\psi\\rangle$, $\\sum|e_n\\rangle\\langle e_n|\\psi\\rangle = \\sum c_n|e_n\\rangle = |\\psi\\rangle$.",
    "作用于任意 $|\\psi\\rangle$，$\\sum|e_n\\rangle\\langle e_n|\\psi\\rangle = \\sum c_n|e_n\\rangle = |\\psi\\rangle$。",
  ),
  sit(
    t(
      "If $|\\alpha\\rangle$ is normalized, what is the square of the projector $P = |\\alpha\\rangle\\langle\\alpha|$?",
      "若 $|\\alpha\\rangle$ 已归一化，投影算符 $P = |\\alpha\\rangle\\langle\\alpha|$ 的平方是什么？",
    ),
    "P^2 = P",
    [
      ["P^2 = 1", "P projects; projecting twice is the same as once.", "P 是投影；投影两次与投影一次相同。"],
      ["P^2 = 0", "P² = |α⟩⟨α|α⟩⟨α| = |α⟩⟨α| since ⟨α|α⟩ = 1.", "P² = |α⟩⟨α|α⟩⟨α| = |α⟩⟨α|，因为 ⟨α|α⟩ = 1。"],
    ],
    "$P^2 = |\\alpha\\rangle\\langle\\alpha|\\alpha\\rangle\\langle\\alpha| = |\\alpha\\rangle\\langle\\alpha| = P$.",
    "$P^2 = |\\alpha\\rangle\\langle\\alpha|\\alpha\\rangle\\langle\\alpha| = |\\alpha\\rangle\\langle\\alpha| = P$。",
  ),
  sit(
    t("What can you say about an eigenvalue $q$ of a Hermitian operator?", "关于厄米算符的本征值 $q$，可以说什么？"),
    "q = q^*",
    [
      ["q = -q^*", "That holds for anti-Hermitian operators, whose eigenvalues are imaginary.", "那对反厄米算符成立，其本征值是虚数。"],
      ["|q| = 1", "That holds for unitary operators.", "那对幺正算符成立。"],
    ],
    "$q\\langle f|f\\rangle = \\langle f|Qf\\rangle = \\langle Qf|f\\rangle = q^*\\langle f|f\\rangle$, so $q$ is real.",
    "$q\\langle f|f\\rangle = \\langle f|Qf\\rangle = \\langle Qf|f\\rangle = q^*\\langle f|f\\rangle$，所以 $q$ 是实数。",
  ),
  sit(
    t(
      "Two eigenvectors $|f\\rangle$, $|g\\rangle$ of a Hermitian operator have different eigenvalues. What is $\\langle f|g\\rangle$?",
      "厄米算符的两个本征矢 $|f\\rangle$、$|g\\rangle$ 的本征值不同。$\\langle f|g\\rangle$ 是多少？",
    ),
    "\\langle f|g\\rangle = 0",
    [
      ["\\langle f|g\\rangle = 1", "They are orthogonal, not equal.", "它们正交，而不是相等。"],
      [
        "\\langle f|g\\rangle = q_fq_g",
        "q_g⟨f|g⟩ = q_f⟨f|g⟩ with q_f ≠ q_g forces ⟨f|g⟩ = 0.",
        "q_g⟨f|g⟩ = q_f⟨f|g⟩ 且 q_f ≠ q_g，迫使 ⟨f|g⟩ = 0。",
      ],
    ],
    "$q_g\\langle f|g\\rangle = \\langle f|Qg\\rangle = \\langle Qf|g\\rangle = q_f\\langle f|g\\rangle$; with $q_f \\ne q_g$ this forces $\\langle f|g\\rangle = 0$.",
    "$q_g\\langle f|g\\rangle = \\langle f|Qg\\rangle = \\langle Qf|g\\rangle = q_f\\langle f|g\\rangle$；由于 $q_f \\ne q_g$，必有 $\\langle f|g\\rangle = 0$。",
  ),
  sit(
    t("How is the wave function $\\psi(x)$ written in Dirac notation?", "波函数 $\\psi(x)$ 在狄拉克记号中如何表示？"),
    "\\psi(x) = \\langle x|\\psi\\rangle",
    [
      [
        "\\psi(x) = \\langle\\psi|x\\rangle",
        "That is ψ*(x): the position eigenstate goes in the bra.",
        "那是 ψ*(x)：位置本征态应放在左矢中。",
      ],
      [
        "\\psi(x) = |\\langle x|\\psi\\rangle|^2",
        "The square is the probability density, not the wave function.",
        "平方是概率密度，不是波函数。",
      ],
    ],
    "The wave function is the component of $|\\psi\\rangle$ along the position eigenstate $|x\\rangle$: $\\psi(x) = \\langle x|\\psi\\rangle$.",
    "波函数是 $|\\psi\\rangle$ 沿位置本征态 $|x\\rangle$ 的分量：$\\psi(x) = \\langle x|\\psi\\rangle$。",
  ),
  sit(
    t("What is the normalized momentum eigenfunction $f_p(x)$?", "归一化的动量本征函数 $f_p(x)$ 是什么？"),
    "f_p(x) = \\dfrac{1}{\\sqrt{2\\pi\\hbar}}\\,e^{ipx/\\hbar}",
    [
      [
        "f_p(x) = \\dfrac{1}{\\sqrt{2\\pi\\hbar}}\\,e^{-ipx/\\hbar}",
        "−iħ d/dx of e^(−ipx/ħ) gives −p.",
        "−iħ d/dx 作用于 e^(−ipx/ħ) 得 −p。",
      ],
      [
        "f_p(x) = \\dfrac{1}{\\sqrt{2\\pi}}\\,e^{ipx}",
        "The exponent needs p/ħ to be dimensionless, and the constant follows.",
        "指数需要 p/ħ 才无量纲，常数也随之改变。",
      ],
    ],
    "$-i\\hbar\\,d/dx$ of $e^{ipx/\\hbar}$ gives $p$, and $\\int f_{p'}^*f_p\\,dx = \\delta(p - p')$ fixes the constant $1/\\sqrt{2\\pi\\hbar}$.",
    "$-i\\hbar\\,d/dx$ 作用于 $e^{ipx/\\hbar}$ 得 $p$，$\\int f_{p'}^*f_p\\,dx = \\delta(p - p')$ 定出常数 $1/\\sqrt{2\\pi\\hbar}$。",
  ),
  sit(
    t(
      "In an orthonormal basis, with $|\\alpha\\rangle = \\sum a_n|e_n\\rangle$ and $|\\beta\\rangle = \\sum b_n|e_n\\rangle$, what is $\\langle\\alpha|\\beta\\rangle$?",
      "在正交归一基中，$|\\alpha\\rangle = \\sum a_n|e_n\\rangle$，$|\\beta\\rangle = \\sum b_n|e_n\\rangle$，$\\langle\\alpha|\\beta\\rangle$ 是什么？",
    ),
    "\\langle\\alpha|\\beta\\rangle = \\sum_n a_n^*b_n",
    [
      ["\\langle\\alpha|\\beta\\rangle = \\sum_n a_nb_n", "The bra conjugates its components.", "左矢的分量要取共轭。"],
      ["\\langle\\alpha|\\beta\\rangle = \\sum_n a_nb_n^*", "That is ⟨β|α⟩; the bra on the left is α.", "那是 ⟨β|α⟩；左边的左矢是 α。"],
    ],
    "The bra $\\langle\\alpha|$ is the conjugate transpose, so $\\langle\\alpha|\\beta\\rangle = \\sum a_n^*b_n$.",
    "左矢 $\\langle\\alpha|$ 是共轭转置，所以 $\\langle\\alpha|\\beta\\rangle = \\sum a_n^*b_n$。",
  ),
  sit(
    t("What is the bra that goes with the ket $Q|\\beta\\rangle$?", "与右矢 $Q|\\beta\\rangle$ 对应的左矢是什么？"),
    "\\langle\\beta|Q^\\dagger",
    [
      [
        "\\langle\\beta|Q",
        "The operator turns into its adjoint, which equals Q only if Q is Hermitian.",
        "算符要变成它的伴随，只有 Q 厄米时才等于 Q。",
      ],
      ["Q^\\dagger\\langle\\beta|", "Operators act on bras from the right.", "算符从右边作用于左矢。"],
    ],
    "Taking the conjugate transpose reverses the order and adjoints the operator: $(Q|\\beta\\rangle)^\\dagger = \\langle\\beta|Q^\\dagger$.",
    "取共轭转置时顺序颠倒、算符取伴随：$(Q|\\beta\\rangle)^\\dagger = \\langle\\beta|Q^\\dagger$。",
  ),
];

const diracKP: KnowledgePointDef = {
  id: "rules-of-dirac-notation",
  title: t("The rules of Dirac notation", "狄拉克记号的规则"),
  explanation: t(
    `A state is a vector $|\\psi\\rangle$, a **ket**, in a Hilbert space; its dual is the **bra** $\\langle\\psi|$, and $\\langle\\alpha|\\beta\\rangle = \\int\\alpha^*\\beta\\,dx$. In an orthonormal basis $\\{|e_n\\rangle\\}$:

- $|\\psi\\rangle = \\sum c_n|e_n\\rangle$ with $c_n = \\langle e_n|\\psi\\rangle$;
- $\\langle\\alpha|\\beta\\rangle = \\sum a_n^*b_n$ and $\\langle\\beta|\\alpha\\rangle = \\langle\\alpha|\\beta\\rangle^*$;
- completeness: $\\sum|e_n\\rangle\\langle e_n| = 1$.

Hermitian operators have real eigenvalues and orthogonal eigenvectors, which form such a basis. The wave function is the component along a position eigenstate, $\\psi(x) = \\langle x|\\psi\\rangle$.

> **Watch out.** A bra carries complex conjugates: $\\langle\\alpha|\\beta\\rangle$ is not $\\sum a_nb_n$, and order matters.`,
    `态是希尔伯特空间中的矢量 $|\\psi\\rangle$，称为**右矢**；它的对偶是**左矢** $\\langle\\psi|$，$\\langle\\alpha|\\beta\\rangle = \\int\\alpha^*\\beta\\,dx$。在正交归一基 $\\{|e_n\\rangle\\}$ 中：

- $|\\psi\\rangle = \\sum c_n|e_n\\rangle$，$c_n = \\langle e_n|\\psi\\rangle$；
- $\\langle\\alpha|\\beta\\rangle = \\sum a_n^*b_n$，$\\langle\\beta|\\alpha\\rangle = \\langle\\alpha|\\beta\\rangle^*$；
- 完备性：$\\sum|e_n\\rangle\\langle e_n| = 1$。

厄米算符的本征值是实数，本征矢相互正交，构成这样的基。波函数是沿位置本征态的分量，$\\psi(x) = \\langle x|\\psi\\rangle$。

> **注意。** 左矢带复共轭：$\\langle\\alpha|\\beta\\rangle$ 不是 $\\sum a_nb_n$，而且顺序要紧。`,
  ),
  generate: (rng) =>
    fromBank(rng, diracBank, t("Write both sides in components in a basis to confirm. ✓", "在一组基中把两边写成分量加以验证。✓")),
};

type Cx = readonly [number, number];
/** cx writes a whole complex number re + im·i as LaTeX. */
const cx = ([re, im]: Cx): string => {
  if (im === 0) return `${re}`;
  const mag = Math.abs(im) === 1 ? "i" : `${Math.abs(im)}i`;
  if (re === 0) return im < 0 ? `-${mag}` : mag;
  return `${re} ${im < 0 ? "-" : "+"} ${mag}`;
};
const abs2 = ([re, im]: Cx): number => re * re + im * im;
/** column writes a column vector of complex numbers. */
const column = (v: readonly Cx[]): string => `\\begin{pmatrix}${v.map(cx).join(" \\\\ ")}\\end{pmatrix}`;
/** inner is ⟨α|β⟩, conjugating α (conj false drops the conjugate, the usual slip). */
const inner = (a: readonly Cx[], b: readonly Cx[], conj = true): Cx => {
  let re = 0;
  let im = 0;
  a.forEach(([ar, ai0], i) => {
    const ai = conj ? -ai0 : ai0;
    const [br, bi] = b[i] ?? [0, 0];
    re += ar * br - ai * bi;
    im += ar * bi + ai * br;
  });
  return [re, im];
};

const overlapCases: readonly { a: readonly Cx[]; b: readonly Cx[] }[] = [
  {
    a: [
      [1, 0],
      [0, 1],
    ],
    b: [
      [1, 0],
      [0, 0],
    ],
  },
  {
    a: [
      [1, 0],
      [0, 2],
    ],
    b: [
      [2, 0],
      [0, 1],
    ],
  },
  {
    a: [
      [1, 1],
      [1, 0],
    ],
    b: [
      [1, 0],
      [0, 1],
    ],
  },
  {
    a: [
      [3, 0],
      [0, 4],
    ],
    b: [
      [1, 0],
      [1, 0],
    ],
  },
  {
    a: [
      [2, 0],
      [0, 1],
    ],
    b: [
      [1, 0],
      [1, 0],
    ],
  },
  {
    a: [
      [1, 0],
      [0, -1],
    ],
    b: [
      [0, 1],
      [2, 0],
    ],
  },
  {
    a: [
      [2, 0],
      [1, 1],
    ],
    b: [
      [1, 0],
      [1, 0],
    ],
  },
  {
    a: [
      [1, 0],
      [0, 3],
    ],
    b: [
      [3, 0],
      [0, 1],
    ],
  },
  {
    a: [
      [0, 1],
      [2, 0],
    ],
    b: [
      [1, 0],
      [0, 1],
    ],
  },
  {
    a: [
      [1, 2],
      [2, 0],
    ],
    b: [
      [0, 0],
      [1, 0],
    ],
  },
  {
    a: [
      [0, 2],
      [1, 0],
    ],
    b: [
      [1, 0],
      [0, -1],
    ],
  },
  {
    a: [
      [1, 0],
      [1, 1],
    ],
    b: [
      [0, 1],
      [1, 0],
    ],
  },
];

const overlapKP = quantityKP(
  "probability-from-an-inner-product",
  t("A probability from an inner product", "由内积求概率"),
  t(
    `If a system is in the state $|\\beta\\rangle$, the probability that a measurement finds it in the state $|\\alpha\\rangle$ is

$$P = \\frac{|\\langle\\alpha|\\beta\\rangle|^2}{\\langle\\alpha|\\alpha\\rangle\\langle\\beta|\\beta\\rangle},$$

where the denominator normalizes both vectors. With components, $\\langle\\alpha|\\beta\\rangle = \\sum a_n^*b_n$ and $\\langle\\alpha|\\alpha\\rangle = \\sum|a_n|^2$; for a complex number $|z|^2 = (\\mathrm{Re}\\,z)^2 + (\\mathrm{Im}\\,z)^2$.

> **Watch out.** Conjugate the components of the bra. Without the conjugate, two vectors can look orthogonal when they are not, or the reverse.`,
    `若系统处于态 $|\\beta\\rangle$，测量发现它处于态 $|\\alpha\\rangle$ 的概率为

$$P = \\frac{|\\langle\\alpha|\\beta\\rangle|^2}{\\langle\\alpha|\\alpha\\rangle\\langle\\beta|\\beta\\rangle}，$$

分母把两个矢量归一化。用分量表示，$\\langle\\alpha|\\beta\\rangle = \\sum a_n^*b_n$，$\\langle\\alpha|\\alpha\\rangle = \\sum|a_n|^2$；对复数 $|z|^2 = (\\mathrm{Re}\\,z)^2 + (\\mathrm{Im}\\,z)^2$。

> **注意。** 左矢的分量要取共轭。不取共轭，两个矢量可能看起来正交而其实不正交，或者相反。`,
  ),
  overlapCases,
  ({ a, b }) => {
    const na = a.reduce((s, z) => s + abs2(z), 0);
    const nb = b.reduce((s, z) => s + abs2(z), 0);
    const ip = inner(a, b);
    const P = abs2(ip) / (na * nb);
    return {
      prompt: t(
        `A two-state system is in the state $|\\beta\\rangle \\propto ${column(b)}$. Find the probability that a measurement finds it in the state $|\\alpha\\rangle \\propto ${column(a)}$.`,
        `一个二态系统处于态 $|\\beta\\rangle \\propto ${column(b)}$。求测量发现它处于态 $|\\alpha\\rangle \\propto ${column(a)}$ 的概率。`,
      ),
      answer: P,
      unit: "",
      mistakes: [
        miss(abs2(inner(a, b, false)) / (na * nb), "Conjugate the components of the bra ⟨α|.", "左矢 ⟨α| 的分量要取共轭。"),
        miss(abs2(ip), "Divide by ⟨α|α⟩⟨β|β⟩: the vectors are not normalized.", "要除以 ⟨α|α⟩⟨β|β⟩：矢量没有归一化。"),
        miss(Math.sqrt(abs2(ip) / (na * nb)), "The probability is the square of the normalized overlap.", "概率是归一化重叠的平方。"),
      ],
      reason: t(
        `$\\langle\\alpha|\\beta\\rangle = ${cx(ip)}$, so $|\\langle\\alpha|\\beta\\rangle|^2 = ${abs2(ip)}$; $\\langle\\alpha|\\alpha\\rangle = ${na}$ and $\\langle\\beta|\\beta\\rangle = ${nb}$. Then $P = \\dfrac{${abs2(ip)}}{${na} \\times ${nb}} = ${sh(P)}$.`,
        `$\\langle\\alpha|\\beta\\rangle = ${cx(ip)}$，所以 $|\\langle\\alpha|\\beta\\rangle|^2 = ${abs2(ip)}$；$\\langle\\alpha|\\alpha\\rangle = ${na}$，$\\langle\\beta|\\beta\\rangle = ${nb}$。于是 $P = \\dfrac{${abs2(ip)}}{${na} \\times ${nb}} = ${sh(P)}$。`,
      ),
      check: t(
        `By the Schwarz inequality $|\\langle\\alpha|\\beta\\rangle|^2 \\le \\langle\\alpha|\\alpha\\rangle\\langle\\beta|\\beta\\rangle$, so $P \\le 1$, as here. ✓`,
        `由施瓦茨不等式 $|\\langle\\alpha|\\beta\\rangle|^2 \\le \\langle\\alpha|\\alpha\\rangle\\langle\\beta|\\beta\\rangle$，所以 $P \\le 1$，本题正是如此。✓`,
      ),
    };
  },
);

const normCases: readonly (readonly Cx[])[] = [
  [
    [1, 0],
    [0, 1],
    [1, 1],
  ],
  [
    [2, 0],
    [0, 1],
    [0, 2],
  ],
  [
    [1, 0],
    [1, -1],
    [3, 0],
  ],
  [
    [0, 3],
    [2, 0],
    [2, 1],
  ],
  [
    [1, 1],
    [1, -1],
    [2, 0],
  ],
  [
    [0, 1],
    [2, 0],
    [1, 0],
  ],
  [
    [2, 1],
    [1, 0],
    [0, 1],
  ],
  [
    [1, 0],
    [1, 0],
    [1, 0],
  ],
  [
    [3, 0],
    [0, 4],
    [1, 0],
  ],
  [
    [1, 2],
    [2, 0],
    [0, 1],
  ],
  [
    [0, 2],
    [2, 0],
    [1, 0],
  ],
  [
    [1, -1],
    [1, 1],
    [1, -1],
  ],
];

const normKP = quantityKP(
  "normalizing-a-state-vector",
  t("Normalizing a state vector", "归一化态矢量"),
  t(
    `A state $|\\psi\\rangle = A\\sum c_n|e_n\\rangle$ in an orthonormal basis has $\\langle\\psi|\\psi\\rangle = |A|^2\\sum|c_n|^2$, so normalizing it needs

$$A = \\frac{1}{\\sqrt{\\sum|c_n|^2}},$$

up to a phase. After that, $|A c_n|^2$ is the probability of finding the system in $|e_n\\rangle$, and these probabilities add to one.

> **Watch out.** Use the squared **moduli**: $|1 + i|^2 = 2$, not $(1 + i)^2 = 2i$, and not $|1 + i| = \\sqrt2$.`,
    `正交归一基中的态 $|\\psi\\rangle = A\\sum c_n|e_n\\rangle$ 有 $\\langle\\psi|\\psi\\rangle = |A|^2\\sum|c_n|^2$，所以归一化要求

$$A = \\frac{1}{\\sqrt{\\sum|c_n|^2}}，$$

至多差一个相位。此后 $|A c_n|^2$ 是发现系统处于 $|e_n\\rangle$ 的概率，这些概率之和为一。

> **注意。** 用**模**的平方：$|1 + i|^2 = 2$，不是 $(1 + i)^2 = 2i$，也不是 $|1 + i| = \\sqrt2$。`,
  ),
  normCases,
  (v) => {
    const s = v.reduce((acc, z) => acc + abs2(z), 0);
    const A = 1 / Math.sqrt(s);
    const terms = v
      .map(
        (z, i) =>
          `${i > 0 && !cx(z).startsWith("-") ? "+ " : ""}${z[0] !== 0 && z[1] !== 0 ? `(${cx(z)})` : cx(z) === "1" ? "" : cx(z) === "-1" ? "-" : cx(z)}|${i + 1}\\rangle`,
      )
      .join(" ");
    return {
      prompt: t(
        `Normalize the state $|\\psi\\rangle = A\\left(${terms}\\right)$, where $|1\\rangle$, $|2\\rangle$, $|3\\rangle$ are orthonormal. Find the positive real $A$.`,
        `把态 $|\\psi\\rangle = A\\left(${terms}\\right)$ 归一化，其中 $|1\\rangle$、$|2\\rangle$、$|3\\rangle$ 正交归一。求正实数 $A$。`,
      ),
      answer: A,
      unit: "",
      mistakes: [
        miss(1 / s, "A² = 1/Σ|cₙ|²: take the square root.", "A² = 1/Σ|cₙ|²：要开方。"),
        miss(
          1 / v.reduce((acc, z) => acc + Math.sqrt(abs2(z)), 0),
          "Add the squares of the moduli, not the moduli.",
          "要把模的平方相加，不是把模相加。",
        ),
      ],
      reason: t(
        `$\\sum|c_n|^2 = ${v.map(abs2).join(" + ")} = ${s}$, so $A = 1/\\sqrt{${s}} = ${sh(A)}$.`,
        `$\\sum|c_n|^2 = ${v.map(abs2).join(" + ")} = ${s}$，所以 $A = 1/\\sqrt{${s}} = ${sh(A)}$。`,
      ),
      check: t(
        `The probabilities $${v.map((z) => frac(abs2(z), s)).join(", ")}$ add to $1$. ✓`,
        `概率 $${v.map((z) => frac(abs2(z), s)).join("、")}$ 之和为 $1$。✓`,
      ),
    };
  },
);

/** diracNotationAndHilbertSpace is the topic of state vectors in Hilbert space written in Dirac notation. */
export const diracNotationAndHilbertSpace: TopicDef = {
  id: "dirac-notation-and-hilbert-space",
  title: t("Hilbert Space and Dirac Notation", "希尔伯特空间与狄拉克记号"),
  summary: t(
    "Write states as kets and bras, expand them in an orthonormal basis with cₙ = ⟨eₙ|ψ⟩, normalize a state vector, and find a probability |⟨α|β⟩|² from complex components.",
    "把态写成右矢与左矢，用 cₙ = ⟨eₙ|ψ⟩ 在正交归一基中展开，把态矢量归一化，并由复分量求概率 |⟨α|β⟩|²。",
  ),
  strand: "modern",
  prerequisites: ["operators-and-commutators"],
  encompasses: [],
  intro: t(
    `Wave functions behave like vectors: they can be added, scaled and projected on one another. Dirac's notation writes them as kets and bras and makes the geometry plain.

In this language a measurement is a projection, a probability is the square of a component, and a Hermitian operator supplies the axes.

In this lesson we compute with state vectors in Dirac notation.`,
    `波函数的行为像矢量：可以相加、伸缩，并相互投影。狄拉克记号把它们写成右矢与左矢，使几何关系一目了然。

用这种语言，测量是投影，概率是分量的平方，厄米算符提供坐标轴。

这节课用狄拉克记号计算态矢量。`,
  ),
  knowledgePoints: [diracKP, overlapKP, normKP],
};

// Measurement, the generalized uncertainty principle and Ehrenfest's theorem

const energyProbCases: readonly { co: readonly [number, number, number]; E1: number; k: number }[] = [
  { co: [1, 2, 2], E1: 0.5, k: 2 },
  { co: [2, 1, 2], E1: 0.1, k: 1 },
  { co: [1, 1, 1], E1: 2, k: 3 },
  { co: [3, 0, 4], E1: 0.4, k: 3 },
  { co: [1, -2, 1], E1: 1, k: 2 },
  { co: [2, 3, 1], E1: 0.25, k: 1 },
  { co: [1, 1, 3], E1: 0.05, k: 3 },
  { co: [4, 1, 2], E1: 3, k: 2 },
  { co: [2, -1, 1], E1: 0.8, k: 1 },
  { co: [1, 3, 1], E1: 0.6, k: 2 },
  { co: [3, 2, -1], E1: 0.2, k: 3 },
  { co: [1, 4, 2], E1: 1.5, k: 1 },
];

const energyProbKP = quantityKP(
  "probability-of-an-energy-measurement",
  t("The probability of an energy measurement", "能量测量的概率"),
  t(
    `The **generalized statistical interpretation**: measuring an observable $Q$ always gives one of its eigenvalues $q_n$, with probability $|c_n|^2 = |\\langle e_n|\\Psi\\rangle|^2$, and the state then **collapses** to $|e_n\\rangle$.

For energy in an infinite well, the eigenvalues are $E_n = n^2E_1$. If $\\Psi = A(a\\psi_1 + b\\psi_2 + c\\psi_3)$, the possible results are $E_1$, $4E_1$, $9E_1$, with probabilities $a^2$, $b^2$, $c^2$ divided by $a^2 + b^2 + c^2$.

> **Watch out.** First find which $n$ the given energy belongs to; a value that is not an eigenvalue is never found. A minus sign on a coefficient does not change its probability.`,
    `**广义统计诠释**：测量可观测量 $Q$ 总是得到它的某个本征值 $q_n$，概率为 $|c_n|^2 = |\\langle e_n|\\Psi\\rangle|^2$，之后态**坍缩**到 $|e_n\\rangle$。

无限深势阱中能量的本征值为 $E_n = n^2E_1$。若 $\\Psi = A(a\\psi_1 + b\\psi_2 + c\\psi_3)$，可能的结果是 $E_1$、$4E_1$、$9E_1$，概率分别为 $a^2$、$b^2$、$c^2$ 除以 $a^2 + b^2 + c^2$。

> **注意。** 先找出给定能量属于哪个 $n$；不是本征值的值永远测不到。系数前的负号不改变它的概率。`,
  ),
  energyProbCases,
  ({ co, E1, k }) => {
    const s = co.reduce((acc, c) => acc + c * c, 0);
    const ck = co[k - 1] ?? 0;
    const P = (ck * ck) / s;
    const En = k * k * E1;
    const term = (c: number, n: number) =>
      c === 0 ? "" : `${c < 0 ? " - " : n > 1 ? " + " : ""}${Math.abs(c) === 1 ? "" : Math.abs(c)}\\psi_${n}`;
    const psi = co.map((c, i) => term(c, i + 1)).join("");
    return {
      prompt: t(
        `A particle in an infinite well with ground-state energy $${E1}\\ \\mathrm{eV}$ is in the state $\\Psi = A(${psi})$. What is the probability that a measurement of its energy gives $${sh(En)}\\ \\mathrm{eV}$?`,
        `基态能量为 $${E1}\\ \\mathrm{eV}$ 的无限深势阱中，粒子处于态 $\\Psi = A(${psi})$。测量它的能量得到 $${sh(En)}\\ \\mathrm{eV}$ 的概率是多少？`,
      ),
      answer: P,
      unit: "",
      mistakes: [
        miss(
          Math.abs(ck) / co.reduce((acc, c) => acc + Math.abs(c), 0),
          "Probabilities are squares of the coefficients.",
          "概率是系数的平方。",
        ),
        miss(1 / co.filter((c) => c !== 0).length, "The states are not equally likely.", "各态的概率并不相等。"),
        miss(
          Math.abs(ck) / Math.sqrt(s),
          "That is the normalized coefficient; its square is the probability.",
          "这是归一化的系数；它的平方才是概率。",
        ),
      ],
      reason: t(
        `$${sh(En)}\\ \\mathrm{eV} = ${k * k}E_1$ is $E_${k}$, whose coefficient is $${ck}$. With $a^2 + b^2 + c^2 = ${s}$, $P = ${ck * ck}/${s} = ${sh(P)}$.`,
        `$${sh(En)}\\ \\mathrm{eV} = ${k * k}E_1$ 即 $E_${k}$，它的系数为 $${ck}$。由 $a^2 + b^2 + c^2 = ${s}$，$P = ${ck * ck}/${s} = ${sh(P)}$。`,
      ),
      check: t(
        `The three probabilities $${co.map((c) => frac(c * c, s)).join(", ")}$ add to $1$. ✓`,
        `三个概率 $${co.map((c) => frac(c * c, s)).join("、")}$ 之和为 $1$。✓`,
      ),
    };
  },
);

type BoundCase = { kind: "L"; l: number; m: number } | { kind: "S"; p: number };
const boundCases: readonly BoundCase[] = [
  { kind: "L", l: 1, m: 1 },
  { kind: "S", p: 0.9 },
  { kind: "L", l: 2, m: -2 },
  { kind: "S", p: 0.25 },
  { kind: "L", l: 3, m: 2 },
  { kind: "S", p: 0.6 },
  { kind: "L", l: 2, m: 1 },
  { kind: "S", p: 0.1 },
  { kind: "L", l: 4, m: -3 },
  { kind: "S", p: 0.8 },
  { kind: "L", l: 5, m: 5 },
  { kind: "S", p: 0.36 },
];

const uncertaintyBoundKP = quantityKP(
  "generalized-uncertainty-bound",
  t("The generalized uncertainty bound", "广义不确定性下限"),
  t(
    `For any two observables the **generalized uncertainty principle** says

$$\\sigma_A\\sigma_B \\ge \\left|\\frac{1}{2i}\\langle[A, B]\\rangle\\right|.$$

With $[x, p] = i\\hbar$ it gives $\\sigma_x\\sigma_p \\ge \\hbar/2$. For angular momentum $[L_x, L_y] = i\\hbar L_z$, so in the state $|l, m\\rangle$

$$\\sigma_{L_x}\\sigma_{L_y} \\ge \\tfrac12\\hbar|\\langle L_z\\rangle| = \\tfrac12|m|\\hbar^2.$$

The same holds for spin: $\\sigma_{S_x}\\sigma_{S_y} \\ge \\tfrac12\\hbar|\\langle S_z\\rangle|$, and for $\\sqrt p\\,|{\\uparrow}\\rangle + \\sqrt{1 - p}\\,|{\\downarrow}\\rangle$, $\\langle S_z\\rangle = (2p - 1)\\hbar/2$.

> **Watch out.** The bound depends on the state through $\\langle[A, B]\\rangle$; it is not a fixed number unless the commutator is a constant.`,
    `对任意两个可观测量，**广义不确定性原理**指出

$$\\sigma_A\\sigma_B \\ge \\left|\\frac{1}{2i}\\langle[A, B]\\rangle\\right|。$$

由 $[x, p] = i\\hbar$ 得 $\\sigma_x\\sigma_p \\ge \\hbar/2$。对角动量 $[L_x, L_y] = i\\hbar L_z$，所以在态 $|l, m\\rangle$ 中

$$\\sigma_{L_x}\\sigma_{L_y} \\ge \\tfrac12\\hbar|\\langle L_z\\rangle| = \\tfrac12|m|\\hbar^2。$$

自旋也一样：$\\sigma_{S_x}\\sigma_{S_y} \\ge \\tfrac12\\hbar|\\langle S_z\\rangle|$；对 $\\sqrt p\\,|{\\uparrow}\\rangle + \\sqrt{1 - p}\\,|{\\downarrow}\\rangle$，$\\langle S_z\\rangle = (2p - 1)\\hbar/2$。

> **注意。** 下限通过 $\\langle[A, B]\\rangle$ 依赖于态；只有对易子是常数时它才是固定的数。`,
  ),
  boundCases,
  (c) => {
    if (c.kind === "L") {
      const B = Math.abs(c.m) / 2;
      return {
        prompt: t(
          `A particle is in the angular-momentum state $|l, m\\rangle = |${c.l}, ${c.m}\\rangle$. What is the least value the uncertainty principle allows for $\\sigma_{L_x}\\sigma_{L_y}$, in units of $\\hbar^2$?`,
          `粒子处于角动量态 $|l, m\\rangle = |${c.l}, ${c.m}\\rangle$。不确定性原理允许的 $\\sigma_{L_x}\\sigma_{L_y}$ 的最小值是多少（以 $\\hbar^2$ 为单位）？`,
        ),
        answer: B,
        unit: "",
        mistakes: [
          miss(Math.abs(c.m), "The bound has the factor ½ from 1/2i.", "下限含有来自 1/2i 的因子 ½。"),
          miss((c.l * (c.l + 1)) / 2, "[Lₓ, L_y] = iħL_z: use ⟨L_z⟩ = mħ, not L².", "[Lₓ, L_y] = iħL_z：要用 ⟨L_z⟩ = mħ，不是 L²。"),
          miss((c.m * c.m) / 2, "⟨L_z⟩ enters to the first power: |m|/2.", "⟨L_z⟩ 以一次方出现：|m|/2。"),
        ],
        reason: t(
          `$\\langle[L_x, L_y]\\rangle = i\\hbar\\langle L_z\\rangle = i\\hbar \\cdot ${c.m}\\hbar$, so $\\sigma_{L_x}\\sigma_{L_y} \\ge \\tfrac12 \\times ${Math.abs(c.m)}\\hbar^2 = ${sh(B)}\\hbar^2$.`,
          `$\\langle[L_x, L_y]\\rangle = i\\hbar\\langle L_z\\rangle = i\\hbar \\cdot ${c.m}\\hbar$，所以 $\\sigma_{L_x}\\sigma_{L_y} \\ge \\tfrac12 \\times ${Math.abs(c.m)}\\hbar^2 = ${sh(B)}\\hbar^2$。`,
        ),
        check: t(
          `In $|l, m\\rangle$, $\\sigma_{L_x} = \\sigma_{L_y} = \\hbar\\sqrt{(l(l + 1) - m^2)/2}$, whose product $${sh((c.l * (c.l + 1) - c.m * c.m) / 2)}\\hbar^2$ is indeed at least $${sh(B)}\\hbar^2$. ✓`,
          `在 $|l, m\\rangle$ 中 $\\sigma_{L_x} = \\sigma_{L_y} = \\hbar\\sqrt{(l(l + 1) - m^2)/2}$，其积 $${sh((c.l * (c.l + 1) - c.m * c.m) / 2)}\\hbar^2$ 确实不小于 $${sh(B)}\\hbar^2$。✓`,
        ),
      };
    }
    const Sz = (2 * c.p - 1) / 2;
    const B = Math.abs(Sz) / 2;
    return {
      prompt: t(
        `A spin-½ particle is in the state $\\sqrt{${c.p}}\\,|{\\uparrow}\\rangle + \\sqrt{${sh(1 - c.p)}}\\,|{\\downarrow}\\rangle$. What is the least value the uncertainty principle allows for $\\sigma_{S_x}\\sigma_{S_y}$, in units of $\\hbar^2$?`,
        `自旋 ½ 粒子处于态 $\\sqrt{${c.p}}\\,|{\\uparrow}\\rangle + \\sqrt{${sh(1 - c.p)}}\\,|{\\downarrow}\\rangle$。不确定性原理允许的 $\\sigma_{S_x}\\sigma_{S_y}$ 的最小值是多少（以 $\\hbar^2$ 为单位）？`,
      ),
      answer: B,
      unit: "",
      mistakes: [
        miss(Math.abs(Sz), "The bound is ½ħ|⟨S_z⟩|, half of |⟨S_z⟩|.", "下限是 ½ħ|⟨S_z⟩|，即 |⟨S_z⟩| 的一半。"),
        miss(0.25, "That holds only for a state of definite S_z; here ⟨S_z⟩ is smaller.", "那只对 S_z 确定的态成立；这里 ⟨S_z⟩ 更小。"),
        miss(Math.abs(c.p - 0.5) / 4, "⟨S_z⟩ = (p − (1 − p))ħ/2 = (2p − 1)ħ/2.", "⟨S_z⟩ = (p − (1 − p))ħ/2 = (2p − 1)ħ/2。"),
      ],
      reason: t(
        `$\\langle S_z\\rangle = (${c.p} - ${sh(1 - c.p)})\\hbar/2 = ${sh(Sz)}\\hbar$, so $\\sigma_{S_x}\\sigma_{S_y} \\ge \\tfrac12\\hbar \\times ${sh(Math.abs(Sz))}\\hbar = ${sh(B)}\\hbar^2$.`,
        `$\\langle S_z\\rangle = (${c.p} - ${sh(1 - c.p)})\\hbar/2 = ${sh(Sz)}\\hbar$，所以 $\\sigma_{S_x}\\sigma_{S_y} \\ge \\tfrac12\\hbar \\times ${sh(Math.abs(Sz))}\\hbar = ${sh(B)}\\hbar^2$。`,
      ),
      check: t(
        `The bound is largest, $\\hbar^2/4$, for $p = 0$ or $1$, and vanishes for $p = \\tfrac12$; $${sh(B)}$ lies between. ✓`,
        `$p = 0$ 或 $1$ 时下限最大，为 $\\hbar^2/4$；$p = \\tfrac12$ 时为零；$${sh(B)}$ 介于其间。✓`,
      ),
    };
  },
);

const ehrenfestBank: readonly Situation[] = [
  sit(
    t("How does the expectation value of an observable $Q$ change in time?", "可观测量 $Q$ 的期望值如何随时间变化？"),
    "\\dfrac{d\\langle Q\\rangle}{dt} = \\dfrac{i}{\\hbar}\\langle[H, Q]\\rangle + \\left\\langle\\dfrac{\\partial Q}{\\partial t}\\right\\rangle",
    [
      [
        "\\dfrac{d\\langle Q\\rangle}{dt} = \\dfrac{i}{\\hbar}\\langle[Q, H]\\rangle + \\left\\langle\\dfrac{\\partial Q}{\\partial t}\\right\\rangle",
        "The order is [H, Q]; reversing it flips the sign.",
        "顺序是 [H, Q]；颠倒会改变符号。",
      ],
      [
        "\\dfrac{d\\langle Q\\rangle}{dt} = \\left\\langle\\dfrac{\\partial Q}{\\partial t}\\right\\rangle",
        "The state changes too, which gives the commutator term.",
        "态也在变化，这给出对易子项。",
      ],
    ],
    "Differentiating $\\langle\\Psi|Q\\Psi\\rangle$ and using $i\\hbar\\,\\partial_t\\Psi = H\\Psi$ gives $(i/\\hbar)\\langle[H, Q]\\rangle + \\langle\\partial Q/\\partial t\\rangle$.",
    "对 $\\langle\\Psi|Q\\Psi\\rangle$ 求导，并用 $i\\hbar\\,\\partial_t\\Psi = H\\Psi$，得 $(i/\\hbar)\\langle[H, Q]\\rangle + \\langle\\partial Q/\\partial t\\rangle$。",
  ),
  sit(
    t(
      "What is $d\\langle x\\rangle/dt$ for a particle with $H = p^2/2m + V(x)$?",
      "对 $H = p^2/2m + V(x)$ 的粒子，$d\\langle x\\rangle/dt$ 是多少？",
    ),
    "\\dfrac{d\\langle x\\rangle}{dt} = \\dfrac{\\langle p\\rangle}{m}",
    [
      [
        "\\dfrac{d\\langle x\\rangle}{dt} = \\dfrac{\\langle p\\rangle}{2m}",
        "[H, x] = −iħp/m, so (i/ħ)(−iħ⟨p⟩/m) = ⟨p⟩/m.",
        "[H, x] = −iħp/m，所以 (i/ħ)(−iħ⟨p⟩/m) = ⟨p⟩/m。",
      ],
      [
        "\\dfrac{d\\langle x\\rangle}{dt} = 0",
        "x has no explicit time, but it does not commute with H.",
        "x 不显含时间，但它与 H 不对易。",
      ],
    ],
    "$[H, x] = -i\\hbar p/m$, so $d\\langle x\\rangle/dt = \\langle p\\rangle/m$, as for a classical particle.",
    "$[H, x] = -i\\hbar p/m$，所以 $d\\langle x\\rangle/dt = \\langle p\\rangle/m$，与经典粒子一样。",
  ),
  sit(
    t(
      "What is $d\\langle p\\rangle/dt$ for a particle with $H = p^2/2m + V(x)$?",
      "对 $H = p^2/2m + V(x)$ 的粒子，$d\\langle p\\rangle/dt$ 是多少？",
    ),
    "\\dfrac{d\\langle p\\rangle}{dt} = -\\left\\langle\\dfrac{\\partial V}{\\partial x}\\right\\rangle",
    [
      [
        "\\dfrac{d\\langle p\\rangle}{dt} = -\\dfrac{\\partial V}{\\partial x}\\bigg|_{\\langle x\\rangle}",
        "The average of the force is not the force at the average position, unless V is at most quadratic.",
        "力的平均不等于平均位置处的力，除非 V 至多是二次的。",
      ],
      [
        "\\dfrac{d\\langle p\\rangle}{dt} = \\left\\langle\\dfrac{\\partial V}{\\partial x}\\right\\rangle",
        "The force is minus the slope of the potential.",
        "力是势的斜率的负值。",
      ],
    ],
    "$[H, p] = [V, p] = i\\hbar V'$, so $d\\langle p\\rangle/dt = -\\langle V'\\rangle$: **Ehrenfest's theorem**.",
    "$[H, p] = [V, p] = i\\hbar V'$，所以 $d\\langle p\\rangle/dt = -\\langle V'\\rangle$：**埃伦费斯特定理**。",
  ),
  sit(
    t(
      "An observable $Q$ has no explicit time dependence and commutes with $H$. What is $d\\langle Q\\rangle/dt$?",
      "可观测量 $Q$ 不显含时间且与 $H$ 对易。$d\\langle Q\\rangle/dt$ 是多少？",
    ),
    "\\dfrac{d\\langle Q\\rangle}{dt} = 0",
    [
      [
        "\\dfrac{d\\langle Q\\rangle}{dt} = \\dfrac{\\langle Q\\rangle}{\\hbar}",
        "Both terms of the general formula vanish.",
        "通式的两项都为零。",
      ],
      ["\\dfrac{d\\langle Q\\rangle}{dt} = \\dfrac{i}{\\hbar}\\langle HQ\\rangle", "[H, Q] = 0, not HQ.", "是 [H, Q] = 0，不是 HQ。"],
    ],
    "Both terms vanish: $Q$ is **conserved** in every state.",
    "两项都为零：$Q$ 在每个态中都**守恒**。",
  ),
  sit(
    t("For a free particle, $V = 0$, what is $d\\langle p\\rangle/dt$?", "对自由粒子 $V = 0$，$d\\langle p\\rangle/dt$ 是多少？"),
    "\\dfrac{d\\langle p\\rangle}{dt} = 0",
    [
      [
        "\\dfrac{d\\langle p\\rangle}{dt} = \\dfrac{\\langle p\\rangle^2}{m}",
        "With no force, the average momentum stays fixed.",
        "没有力时，平均动量保持不变。",
      ],
      [
        "\\dfrac{d\\langle p\\rangle}{dt} = -\\dfrac{\\langle p\\rangle}{m}",
        "p commutes with p²/2m, so nothing changes it.",
        "p 与 p²/2m 对易，所以没有东西改变它。",
      ],
    ],
    "$p$ commutes with $p^2/2m$, so $\\langle p\\rangle$ is constant, even as the packet spreads.",
    "$p$ 与 $p^2/2m$ 对易，所以 $\\langle p\\rangle$ 不变，尽管波包在扩散。",
  ),
  sit(
    t(
      "For the harmonic oscillator $V = \\tfrac12m\\omega^2x^2$, what is $d\\langle p\\rangle/dt$?",
      "对谐振子 $V = \\tfrac12m\\omega^2x^2$，$d\\langle p\\rangle/dt$ 是多少？",
    ),
    "\\dfrac{d\\langle p\\rangle}{dt} = -m\\omega^2\\langle x\\rangle",
    [
      [
        "\\dfrac{d\\langle p\\rangle}{dt} = -\\tfrac12m\\omega^2\\langle x^2\\rangle",
        "Take the derivative of V first: V′ = mω²x.",
        "先对 V 求导：V′ = mω²x。",
      ],
      [
        "\\dfrac{d\\langle p\\rangle}{dt} = -m\\omega^2\\langle x\\rangle^2",
        "V′ is linear in x, so its average is mω²⟨x⟩.",
        "V′ 对 x 是线性的，所以它的平均是 mω²⟨x⟩。",
      ],
    ],
    "$V' = m\\omega^2x$ is linear, so $-\\langle V'\\rangle = -m\\omega^2\\langle x\\rangle$ and $\\langle x\\rangle$ moves exactly like a classical oscillator.",
    "$V' = m\\omega^2x$ 是线性的，所以 $-\\langle V'\\rangle = -m\\omega^2\\langle x\\rangle$，$\\langle x\\rangle$ 的运动与经典振子完全一样。",
  ),
  sit(
    t(
      "A particle is in a uniform field, $V = -Fx$ with constant $F$. What is $d\\langle p\\rangle/dt$?",
      "粒子处于均匀场中，$V = -Fx$，$F$ 为常量。$d\\langle p\\rangle/dt$ 是多少？",
    ),
    "\\dfrac{d\\langle p\\rangle}{dt} = F",
    [
      ["\\dfrac{d\\langle p\\rangle}{dt} = -F", "−V′ = −(−F) = +F.", "−V′ = −(−F) = +F。"],
      [
        "\\dfrac{d\\langle p\\rangle}{dt} = F\\langle x\\rangle",
        "V′ = −F is a constant, not proportional to x.",
        "V′ = −F 是常数，与 x 无关。",
      ],
    ],
    "$-\\langle V'\\rangle = -(-F) = F$: Newton's second law holds for the averages.",
    "$-\\langle V'\\rangle = -(-F) = F$：牛顿第二定律对平均值成立。",
  ),
  sit(
    t(
      "Which is the energy-time uncertainty principle, with $\\Delta t = \\sigma_Q/|d\\langle Q\\rangle/dt|$?",
      "以 $\\Delta t = \\sigma_Q/|d\\langle Q\\rangle/dt|$ 表示，能量-时间不确定性原理是哪一个？",
    ),
    "\\sigma_H\\,\\Delta t \\ge \\dfrac{\\hbar}{2}",
    [
      ["\\sigma_H\\,\\Delta t \\ge \\hbar", "From σ_Hσ_Q ≥ ½|⟨[H, Q]⟩| the bound is ħ/2.", "由 σ_Hσ_Q ≥ ½|⟨[H, Q]⟩|，下限是 ħ/2。"],
      [
        "\\sigma_H\\,\\Delta t \\ge \\dfrac{h}{2}",
        "ħ, not h: the bound comes from a commutator, which carries ħ.",
        "是 ħ 不是 h：下限来自对易子，带有 ħ。",
      ],
    ],
    "$\\sigma_H\\sigma_Q \\ge \\tfrac12|\\langle[H, Q]\\rangle| = \\tfrac\\hbar2|d\\langle Q\\rangle/dt|$; divide by $|d\\langle Q\\rangle/dt|$.",
    "$\\sigma_H\\sigma_Q \\ge \\tfrac12|\\langle[H, Q]\\rangle| = \\tfrac\\hbar2|d\\langle Q\\rangle/dt|$；除以 $|d\\langle Q\\rangle/dt|$。",
  ),
  sit(
    t(
      "What is $d\\langle H\\rangle/dt$ when the Hamiltonian does not depend on time?",
      "哈密顿量不含时间时，$d\\langle H\\rangle/dt$ 是多少？",
    ),
    "\\dfrac{d\\langle H\\rangle}{dt} = 0",
    [
      [
        "\\dfrac{d\\langle H\\rangle}{dt} = \\dfrac{\\langle H\\rangle}{\\hbar}",
        "H commutes with itself, and has no explicit time.",
        "H 与自身对易，且不显含时间。",
      ],
      ["\\dfrac{d\\langle H\\rangle}{dt} = -\\langle V'\\rangle", "That is d⟨p⟩/dt.", "那是 d⟨p⟩/dt。"],
    ],
    "$[H, H] = 0$ and $\\partial H/\\partial t = 0$: energy is conserved.",
    "$[H, H] = 0$ 且 $\\partial H/\\partial t = 0$：能量守恒。",
  ),
  sit(
    t(
      "In a stationary state, what does $d\\langle xp\\rangle/dt = 0$ give, the virial theorem?",
      "在定态中，$d\\langle xp\\rangle/dt = 0$ 给出什么，即位力定理？",
    ),
    "2\\langle T\\rangle = \\left\\langle x\\dfrac{dV}{dx}\\right\\rangle",
    [
      [
        "\\langle T\\rangle = \\left\\langle x\\dfrac{dV}{dx}\\right\\rangle",
        "d⟨xp⟩/dt = 2⟨T⟩ − ⟨xV′⟩: the kinetic term is doubled.",
        "d⟨xp⟩/dt = 2⟨T⟩ − ⟨xV′⟩：动能项加倍。",
      ],
      [
        "2\\langle T\\rangle = \\langle V\\rangle",
        "That is the special case V ∝ x²; in general it is ⟨xV′⟩.",
        "那是 V ∝ x² 的特例；一般是 ⟨xV′⟩。",
      ],
    ],
    "$\\dfrac{d\\langle xp\\rangle}{dt} = \\dfrac{i}{\\hbar}\\langle[H, xp]\\rangle = 2\\langle T\\rangle - \\langle xV'\\rangle$, zero in a stationary state.",
    "$\\dfrac{d\\langle xp\\rangle}{dt} = \\dfrac{i}{\\hbar}\\langle[H, xp]\\rangle = 2\\langle T\\rangle - \\langle xV'\\rangle$，在定态中为零。",
  ),
];

const ehrenfestKP: KnowledgePointDef = {
  id: "ehrenfests-theorem",
  title: t("The time evolution of expectation values", "期望值的时间演化"),
  explanation: t(
    `For any observable,

$$\\frac{d\\langle Q\\rangle}{dt} = \\frac{i}{\\hbar}\\langle[H, Q]\\rangle + \\left\\langle\\frac{\\partial Q}{\\partial t}\\right\\rangle.$$

So a quantity that commutes with $H$ and has no explicit time is conserved. For $H = p^2/2m + V(x)$ this gives **Ehrenfest's theorem**:

$$\\frac{d\\langle x\\rangle}{dt} = \\frac{\\langle p\\rangle}{m}, \\qquad \\frac{d\\langle p\\rangle}{dt} = -\\left\\langle\\frac{\\partial V}{\\partial x}\\right\\rangle.$$

Expectation values obey Newton's laws on average. Applied to $Q$ itself, the generalized uncertainty principle gives $\\sigma_H\\,\\Delta t \\ge \\hbar/2$.

> **Watch out.** $\\langle V'(x)\\rangle$ is generally not $V'(\\langle x\\rangle)$; they agree only when $V$ is at most quadratic.`,
    `对任意可观测量，

$$\\frac{d\\langle Q\\rangle}{dt} = \\frac{i}{\\hbar}\\langle[H, Q]\\rangle + \\left\\langle\\frac{\\partial Q}{\\partial t}\\right\\rangle。$$

所以与 $H$ 对易且不显含时间的量守恒。对 $H = p^2/2m + V(x)$，这给出**埃伦费斯特定理**：

$$\\frac{d\\langle x\\rangle}{dt} = \\frac{\\langle p\\rangle}{m}, \\qquad \\frac{d\\langle p\\rangle}{dt} = -\\left\\langle\\frac{\\partial V}{\\partial x}\\right\\rangle。$$

期望值平均而言遵守牛顿定律。把广义不确定性原理用于 $Q$ 本身，得 $\\sigma_H\\,\\Delta t \\ge \\hbar/2$。

> **注意。** $\\langle V'(x)\\rangle$ 一般不等于 $V'(\\langle x\\rangle)$；只有 $V$ 至多是二次时两者才相等。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      ehrenfestBank,
      t("Work out the commutator [H, Q] and put it in the general formula. ✓", "求出对易子 [H, Q]，代入通式。✓"),
    ),
};

/** quantumMeasurementAndGeneralizedUncertainty is the topic of measurement probabilities, the generalized uncertainty principle and Ehrenfest's theorem. */
export const quantumMeasurementAndGeneralizedUncertainty: TopicDef = {
  id: "quantum-measurement-and-generalized-uncertainty",
  title: t("Measurement, Uncertainty and Ehrenfest's Theorem", "测量、不确定性与埃伦费斯特定理"),
  summary: t(
    "Find the probability of each result of a measurement, the least product σ_Aσ_B ≥ |⟨[A, B]⟩|/2 for two observables, and how expectation values change in time.",
    "求测量每个结果的概率，两个可观测量的最小乘积 σ_Aσ_B ≥ |⟨[A, B]⟩|/2，以及期望值如何随时间变化。",
  ),
  strand: "modern",
  prerequisites: ["dirac-notation-and-hilbert-space"],
  encompasses: [{ topic: "dirac-notation-and-hilbert-space", weight: 0.2 }],
  intro: t(
    `Three rules link the formalism to the laboratory. A measurement gives an eigenvalue, with a probability read from the state. Two observables that do not commute cannot both be sharp. And averages move as Newton said particles do.

Each rule rests on the same objects: operators, their eigenvectors and their commutators.

In this lesson we apply these rules of measurement and change.`,
    `三条规则把形式体系与实验室联系起来。测量得到本征值，其概率由态读出。两个不对易的可观测量不能同时确定。而平均值的运动就像牛顿所说的粒子运动。

每条规则都建立在同样的对象上：算符、它们的本征矢与对易子。

这节课运用这些关于测量与变化的规则。`,
  ),
  knowledgePoints: [energyProbKP, uncertaintyBoundKP, ehrenfestKP],
};

// The Schrödinger equation in three dimensions

/** cubeDegeneracy counts the ordered triples of positive whole numbers whose squares add to s. */
const cubeDegeneracy = (s: number): { ordered: number; sets: number } => {
  let ordered = 0;
  const seen = new Set<string>();
  for (let a = 1; a * a < s; a++) {
    for (let b = 1; a * a + b * b < s; b++) {
      const c = Math.round(Math.sqrt(s - a * a - b * b));
      if (c >= 1 && a * a + b * b + c * c === s) {
        ordered++;
        seen.add([a, b, c].sort((x, y) => x - y).join(","));
      }
    }
  }
  return { ordered, sets: seen.size };
};

const cubeCases: readonly number[] = [3, 6, 9, 11, 12, 14, 17, 18, 19, 21, 22, 27];

const cubeKP = quantityKP(
  "degeneracy-in-a-cubical-box",
  t("The degeneracy of a level in a cubical box", "立方盒中能级的简并度"),
  t(
    `In three dimensions the Schrödinger equation is $-\\dfrac{\\hbar^2}{2m}\\nabla^2\\psi + V\\psi = E\\psi$. In a box with infinite walls, separating $\\psi = X(x)Y(y)Z(z)$ gives three one-dimensional wells, and in a cube of side $L$

$$E = \\frac{\\pi^2\\hbar^2}{2mL^2}\\left(n_x^2 + n_y^2 + n_z^2\\right), \\qquad n_x, n_y, n_z = 1, 2, 3, \\ldots$$

A level's **degeneracy** is the number of ordered triples $(n_x, n_y, n_z)$ with the same sum of squares. A triple with all three different gives $6$ states, two equal give $3$, all equal give $1$; different sets with the same sum add up.

> **Watch out.** Count the arrangements: $(1, 1, 2)$, $(1, 2, 1)$ and $(2, 1, 1)$ are three different states, and a sum such as $27 = 3^2 + 3^2 + 3^2 = 1^2 + 1^2 + 5^2$ may come from more than one set.`,
    `三维薛定谔方程为 $-\\dfrac{\\hbar^2}{2m}\\nabla^2\\psi + V\\psi = E\\psi$。在无限高壁的盒中，分离变量 $\\psi = X(x)Y(y)Z(z)$ 得三个一维势阱；在边长为 $L$ 的立方体中

$$E = \\frac{\\pi^2\\hbar^2}{2mL^2}\\left(n_x^2 + n_y^2 + n_z^2\\right), \\qquad n_x, n_y, n_z = 1, 2, 3, \\ldots$$

能级的**简并度**是平方和相同的有序三元组 $(n_x, n_y, n_z)$ 的个数。三个数各不相同的一组给出 $6$ 个态，两个相等给出 $3$ 个，全相等给出 $1$ 个；平方和相同的不同组要相加。

> **注意。** 要数排列：$(1, 1, 2)$、$(1, 2, 1)$、$(2, 1, 1)$ 是三个不同的态；像 $27 = 3^2 + 3^2 + 3^2 = 1^2 + 1^2 + 5^2$ 这样的和可能来自不止一组。`,
  ),
  cubeCases,
  (s) => {
    const { ordered, sets } = cubeDegeneracy(s);
    return {
      prompt: t(
        `A particle in a cubical box has energy $E = ${s}\\,\\dfrac{\\pi^2\\hbar^2}{2mL^2}$. How many states, ignoring spin, have this energy?`,
        `立方盒中的粒子能量为 $E = ${s}\\,\\dfrac{\\pi^2\\hbar^2}{2mL^2}$。不计自旋，有多少个态具有这个能量？`,
      ),
      answer: ordered,
      unit: "",
      mistakes: [
        miss(sets, "Each set of numbers can be arranged among x, y, z in several ways.", "每组数可以在 x、y、z 之间以几种方式排列。"),
        miss(3, "Not every level is threefold: count the arrangements of each set.", "并非每个能级都是三重的：要数每组的排列。"),
        miss(6 * sets, "Repeated numbers give fewer than 6 arrangements.", "有重复的数时排列少于 6 种。"),
      ],
      reason: t(
        `Write $${s}$ as $n_x^2 + n_y^2 + n_z^2$: ${sets === 1 ? "one set of numbers works" : `${sets} sets of numbers work`}, and counting their arrangements gives $${ordered}$ states.`,
        `把 $${s}$ 写成 $n_x^2 + n_y^2 + n_z^2$：有 ${sets} 组数满足，数它们的排列得 $${ordered}$ 个态。`,
      ),
      check: t(
        `Each set gives $6$, $3$ or $1$ arrangements, and these add to $${ordered}$. ✓`,
        `每组给出 $6$、$3$ 或 $1$ 种排列，加起来为 $${ordered}$。✓`,
      ),
    };
  },
);

const rectCases: readonly { L: readonly [number, number, number]; n: readonly [number, number, number] }[] = [
  { L: [1, 1, 2], n: [1, 1, 1] },
  { L: [1, 2, 2], n: [1, 2, 1] },
  { L: [0.5, 1, 1], n: [1, 1, 1] },
  { L: [2, 2, 1], n: [2, 1, 1] },
  { L: [1, 1, 3], n: [1, 1, 3] },
  { L: [0.4, 0.4, 0.8], n: [1, 1, 2] },
  { L: [1, 2, 3], n: [1, 1, 1] },
  { L: [0.5, 0.5, 1], n: [1, 2, 1] },
  { L: [3, 3, 1], n: [2, 2, 1] },
  { L: [1, 1.5, 2], n: [1, 1, 2] },
  { L: [0.8, 0.8, 0.8], n: [1, 2, 3] },
  { L: [2, 1, 1], n: [3, 1, 1] },
];

const rectKP = quantityKP(
  "energy-in-a-rectangular-box",
  t("An energy level in a rectangular box", "长方体盒中的能级"),
  t(
    `In a rectangular box with sides $L_x$, $L_y$, $L_z$ and infinite walls, the three separated equations give

$$E = \\frac{\\pi^2\\hbar^2}{2m}\\left(\\frac{n_x^2}{L_x^2} + \\frac{n_y^2}{L_y^2} + \\frac{n_z^2}{L_z^2}\\right).$$

For an electron, $\\dfrac{\\pi^2\\hbar^2}{2m} = 0.376\\ \\mathrm{eV{\\cdot}nm^2}$, the ground energy of a $1\\ \\mathrm{nm}$ well. Each direction contributes its own one-dimensional energy; the long sides contribute least.

> **Watch out.** Divide each $n^2$ by the **square** of its own side; the energy is a sum of three terms, not a product.`,
    `在边长为 $L_x$、$L_y$、$L_z$ 且壁无限高的长方体盒中，分离出的三个方程给出

$$E = \\frac{\\pi^2\\hbar^2}{2m}\\left(\\frac{n_x^2}{L_x^2} + \\frac{n_y^2}{L_y^2} + \\frac{n_z^2}{L_z^2}\\right)。$$

对电子，$\\dfrac{\\pi^2\\hbar^2}{2m} = 0.376\\ \\mathrm{eV{\\cdot}nm^2}$，即 $1\\ \\mathrm{nm}$ 势阱的基态能量。每个方向贡献自己的一维能量；长边贡献最小。

> **注意。** 每个 $n^2$ 要除以它所在方向边长的**平方**；能量是三项之和，不是乘积。`,
  ),
  rectCases,
  ({ L, n }) => {
    const [a, b, c] = L;
    const [nx, ny, nz] = n;
    const sum = (nx * nx) / (a * a) + (ny * ny) / (b * b) + (nz * nz) / (c * c);
    const E = BOX * sum;
    return {
      prompt: t(
        `An electron is in a box with infinite walls and sides $${a}\\ \\mathrm{nm}$, $${b}\\ \\mathrm{nm}$ and $${c}\\ \\mathrm{nm}$. Find the energy of its state $(n_x, n_y, n_z) = (${nx}, ${ny}, ${nz})$. Take $\\pi^2\\hbar^2/2m_e = 0.376\\ \\mathrm{eV{\\cdot}nm^2}$.`,
        `电子处于壁无限高、边长为 $${a}\\ \\mathrm{nm}$、$${b}\\ \\mathrm{nm}$、$${c}\\ \\mathrm{nm}$ 的盒中。求它的态 $(n_x, n_y, n_z) = (${nx}, ${ny}, ${nz})$ 的能量。取 $\\pi^2\\hbar^2/2m_e = 0.376\\ \\mathrm{eV{\\cdot}nm^2}$。`,
      ),
      answer: E,
      unit: "eV",
      mistakes: [
        miss(BOX * ((nx * nx) / a + (ny * ny) / b + (nz * nz) / c), "Divide by the square of each side.", "要除以各边长的平方。"),
        miss(BOX * (nx / a + ny / b + nz / c) ** 2, "Square each term separately and add.", "每项分别平方后相加。"),
        miss(
          (BOX * (nx * nx + ny * ny + nz * nz)) / (a * b * c) ** (2 / 3),
          "Each direction has its own side; it is not a cube.",
          "每个方向有自己的边长；这不是立方体。",
        ),
      ],
      reason: t(
        `$\\dfrac{${nx}^2}{${a}^2} + \\dfrac{${ny}^2}{${b}^2} + \\dfrac{${nz}^2}{${c}^2} = ${sh(sum)}\\ \\mathrm{nm^{-2}}$, so $E = 0.376 \\times ${sh(sum)} = ${qv(E, "eV")}$.`,
        `$\\dfrac{${nx}^2}{${a}^2} + \\dfrac{${ny}^2}{${b}^2} + \\dfrac{${nz}^2}{${c}^2} = ${sh(sum)}\\ \\mathrm{nm^{-2}}$，所以 $E = 0.376 \\times ${sh(sum)} = ${qv(E, "eV")}$。`,
      ),
      check: t(
        `Each term is the energy of a one-dimensional well: $${[
          [nx, a],
          [ny, b],
          [nz, c],
        ]
          .map(([k, l]) => sh((BOX * (k ?? 1) ** 2) / (l ?? 1) ** 2))
          .join(" + ")} = ${sh(E)}\\ \\mathrm{eV}$. ✓`,
        `每项都是一维势阱的能量：$${[
          [nx, a],
          [ny, b],
          [nz, c],
        ]
          .map(([k, l]) => sh((BOX * (k ?? 1) ** 2) / (l ?? 1) ** 2))
          .join(" + ")} = ${sh(E)}\\ \\mathrm{eV}$。✓`,
      ),
    };
  },
);

const sphereZeros: Record<string, number> = {
  "1,0": Math.PI,
  "1,1": 4.4934,
  "1,2": 5.7635,
  "2,0": 2 * Math.PI,
  "1,3": 6.9879,
  "2,1": 7.7253,
};
const sphereCases: readonly { n: number; l: number; a: number }[] = [
  { n: 1, l: 0, a: 1 },
  { n: 1, l: 1, a: 0.5 },
  { n: 1, l: 2, a: 2 },
  { n: 2, l: 0, a: 1 },
  { n: 1, l: 3, a: 1.5 },
  { n: 2, l: 1, a: 3 },
  { n: 1, l: 0, a: 0.3 },
  { n: 1, l: 1, a: 1 },
  { n: 1, l: 2, a: 0.8 },
  { n: 2, l: 0, a: 2.5 },
  { n: 1, l: 3, a: 0.6 },
  { n: 2, l: 1, a: 1.2 },
];

const sphereKP = quantityKP(
  "energy-in-a-spherical-well",
  t("An energy level in a spherical well", "球形势阱中的能级"),
  t(
    `For a central potential $V(r)$, separate in spherical coordinates: $\\psi = R(r)Y_l^m(\\theta, \\phi)$. With $u = rR$, the **radial equation** is a one-dimensional one with an extra centrifugal term:

$$-\\frac{\\hbar^2}{2m}u'' + \\left[V + \\frac{\\hbar^2}{2m}\\frac{l(l + 1)}{r^2}\\right]u = Eu.$$

In an infinite spherical well of radius $a$, $R$ is a spherical Bessel function $j_l(kr)$, and $j_l(ka) = 0$ gives $E = \\dfrac{\\hbar^2}{2m}\\dfrac{z_{nl}^2}{a^2}$, with the zeros

| | $l = 0$ | $l = 1$ | $l = 2$ | $l = 3$ |
| --- | --- | --- | --- | --- |
| $n = 1$ | $\\pi = 3.142$ | $4.493$ | $5.764$ | $6.988$ |
| $n = 2$ | $2\\pi = 6.283$ | $7.725$ | | |

> **Watch out.** Only for $l = 0$ are the zeros $n\\pi$; for higher $l$ the centrifugal barrier pushes them up.`,
    `对中心势 $V(r)$，在球坐标中分离变量：$\\psi = R(r)Y_l^m(\\theta, \\phi)$。令 $u = rR$，**径向方程**是多了离心项的一维方程：

$$-\\frac{\\hbar^2}{2m}u'' + \\left[V + \\frac{\\hbar^2}{2m}\\frac{l(l + 1)}{r^2}\\right]u = Eu。$$

在半径为 $a$ 的无限深球形势阱中，$R$ 是球贝塞尔函数 $j_l(kr)$，由 $j_l(ka) = 0$ 得 $E = \\dfrac{\\hbar^2}{2m}\\dfrac{z_{nl}^2}{a^2}$，零点为

| | $l = 0$ | $l = 1$ | $l = 2$ | $l = 3$ |
| --- | --- | --- | --- | --- |
| $n = 1$ | $\\pi = 3.142$ | $4.493$ | $5.764$ | $6.988$ |
| $n = 2$ | $2\\pi = 6.283$ | $7.725$ | | |

> **注意。** 只有 $l = 0$ 时零点才是 $n\\pi$；$l$ 更大时离心势垒把它们推高。`,
  ),
  sphereCases,
  ({ n, l, a }) => {
    const z = sphereZeros[`${n},${l}`] ?? Math.PI;
    const E = (z * z * HB2M) / (a * a);
    return {
      prompt: withT(
        t(
          `An electron is in an infinite spherical well of radius $${a}\\ \\mathrm{nm}$. Find the energy of its level $n = ${n}$, $l = ${l}$, using the table of zeros.`,
          `电子处于半径 $${a}\\ \\mathrm{nm}$ 的无限深球形势阱中。用零点表求它的 $n = ${n}$、$l = ${l}$ 能级的能量。`,
        ),
        constants,
      ),
      answer: E,
      unit: "eV",
      mistakes: [
        ...(l > 0
          ? [
              miss(
                ((n * Math.PI) ** 2 * HB2M) / (a * a),
                "nπ are the zeros for l = 0 only; use the zero for this l.",
                "nπ 只是 l = 0 的零点；要用这个 l 的零点。",
              ),
            ]
          : []),
        miss((z * HB2M) / (a * a), "Square the zero: E ∝ z².", "零点要平方：E ∝ z²。"),
        miss((z * z * HB2M) / (4 * a * a), "Use the radius a, not the diameter.", "要用半径 a，不是直径。"),
      ],
      reason: t(
        `$z_{${n}${l}} = ${sh(z, 4)}$, so $E = 0.0381 \\times \\dfrac{${sh(z, 4)}^2}{${a}^2} = ${qv(E, "eV")}$.`,
        `$z_{${n}${l}} = ${sh(z, 4)}$，所以 $E = 0.0381 \\times \\dfrac{${sh(z, 4)}^2}{${a}^2} = ${qv(E, "eV")}$。`,
      ),
      check: t(
        `The level is $${sh((z * z) / (Math.PI * Math.PI))}$ times the ground energy $${qv((Math.PI ** 2 * HB2M) / (a * a), "eV")}$ of the same well. ✓`,
        `这个能级是同一势阱基态能量 $${qv((Math.PI ** 2 * HB2M) / (a * a), "eV")}$ 的 $${sh((z * z) / (Math.PI * Math.PI))}$ 倍。✓`,
      ),
    };
  },
);

/** schrodingerEquationInThreeDimensions is the topic of the Schrödinger equation in three dimensions: boxes and separation in spherical coordinates. */
export const schrodingerEquationInThreeDimensions: TopicDef = {
  id: "schrodinger-equation-in-three-dimensions",
  title: t("The Schrödinger Equation in Three Dimensions", "三维薛定谔方程"),
  summary: t(
    "Separate the Schrödinger equation in a box to find energies and degeneracies, and in spherical coordinates to find the radial equation and the levels of a spherical well.",
    "在盒中分离薛定谔方程以求能量与简并度，在球坐标中分离以得到径向方程与球形势阱的能级。",
  ),
  strand: "modern",
  prerequisites: ["normalization-and-expectation-values"],
  encompasses: [],
  intro: t(
    `Real particles move in three dimensions. Happily, the Schrödinger equation often splits into three one-dimensional problems: along $x$, $y$ and $z$ in a box, or along $r$, $\\theta$ and $\\phi$ for a central force.

Symmetry then shows itself as degeneracy: different states with exactly the same energy.

In this lesson we solve the Schrödinger equation in three dimensions.`,
    `真实的粒子在三维空间中运动。幸运的是，薛定谔方程常常分解为三个一维问题：在盒中沿 $x$、$y$、$z$，对中心力沿 $r$、$\\theta$、$\\phi$。

于是对称性表现为简并：不同的态具有完全相同的能量。

这节课求解三维薛定谔方程。`,
  ),
  knowledgePoints: [cubeKP, rectKP, sphereKP],
};

// Orbital angular momentum

/** coneSvg draws the vector model of l = 2: the five allowed projections of a vector of length √6 ħ on the z axis. */
const coneSvg = (): string => {
  const ox = 150;
  const oy = 150;
  const u = 40;
  const L = Math.sqrt(6) * u;
  let body = `<line x1="${ox}" y1="${oy + 112}" x2="${ox}" y2="${oy - 118}" stroke-width="1"/>${arrowHead(ox, oy - 124, 0, -1)}`;
  body += svgText(ox - 10, oy - 116, "z", "end");
  const arc: [number, number][] = [];
  for (let a = -90; a <= 90; a += 3) arc.push([ox + L * Math.cos(rad(a)), oy - L * Math.sin(rad(a))]);
  body += polyline(arc, ' stroke-dasharray="4 4" stroke-width="1"');
  for (const m of [2, 1, 0, -1, -2]) {
    const y = oy - m * u;
    const x = ox + Math.sqrt(6 - m * m) * u;
    body += `<line x1="${r2(ox - Math.sqrt(2) * u - 6)}" y1="${r2(y)}" x2="${r2(ox + L + 14)}" y2="${r2(y)}" stroke-width="0.8" stroke-dasharray="2 3"/>`;
    body += svgText(ox + L + 20, y + 4, `m = ${m < 0 ? `−${-m}` : m}`, "start");
    body += svgText(
      ox - Math.sqrt(2) * u - 10,
      y + 4,
      m === 0 ? "0" : `${m < 0 ? "−" : ""}${Math.abs(m) === 1 ? "" : Math.abs(m)}ħ`,
      "end",
    );
    body +=
      `<line x1="${ox}" y1="${oy}" x2="${r2(x - (x - ox) * 0.06)}" y2="${r2(y - (y - oy) * 0.06)}" class="accent" stroke-width="1.8"/>${arrowHead(x, y, x - ox, y - oy)}`.replace(
        'fill="currentColor"',
        'fill="currentColor" class="accent"',
      );
  }
  const y2 = oy - 2 * u;
  const rx = Math.sqrt(2) * u;
  body += `<ellipse cx="${ox}" cy="${r2(y2)}" rx="${r2(rx)}" ry="9" stroke-width="1"/>`;
  body += svgText(ox + 10, oy + 124, "|L| = √6 ħ", "start");
  return `${svgOpen(320, 290)}${body}</svg>`;
};

const coneFigure = fig(
  coneSvg(),
  "The vector model of angular momentum for l = 2. A vector of length √6 ħ, drawn from the origin, can point only so that its z-component is −2ħ, −ħ, 0, ħ or 2ħ: five arrows ending on a dashed semicircle at five equally spaced heights. For m = 2 an ellipse shows the cone on which the vector lies, since its x and y components are not defined.",
  "l = 2 时角动量的矢量模型。从原点画出的长 √6 ħ 的矢量，只能指向使其 z 分量为 −2ħ、−ħ、0、ħ 或 2ħ 的方向：五个箭头终止于虚线半圆上五个等间距的高度。对 m = 2，一个椭圆表示矢量所在的圆锥，因为它的 x、y 分量不确定。",
);

const angleCases: readonly { l: number; m: number }[] = [
  { l: 1, m: 1 },
  { l: 2, m: 1 },
  { l: 2, m: 2 },
  { l: 3, m: 1 },
  { l: 3, m: 2 },
  { l: 3, m: 3 },
  { l: 1, m: -1 },
  { l: 4, m: 2 },
  { l: 5, m: 3 },
  { l: 2, m: -1 },
  { l: 4, m: 4 },
  { l: 3, m: -2 },
];

const angleKP = quantityKP(
  "angle-of-the-angular-momentum-vector",
  t("The angle of the angular momentum vector", "角动量矢量的夹角"),
  t(
    `Orbital angular momentum $\\mathbf L = \\mathbf r \\times \\mathbf p$ has components that do not commute, $[L_x, L_y] = i\\hbar L_z$ and cyclically, but each commutes with $L^2$. So $L^2$ and $L_z$ can be sharp together, with

$$L^2 = l(l + 1)\\hbar^2, \\qquad L_z = m\\hbar, \\qquad m = -l, \\ldots, l.$$

In the **vector model**, $\\mathbf L$ has length $\\sqrt{l(l + 1)}\\,\\hbar$ and lies on a cone about the $z$ axis at the angle

$$\\cos\\theta = \\frac{m}{\\sqrt{l(l + 1)}}.$$

{{figure 0}}

> **Watch out.** The length is $\\sqrt{l(l + 1)}\\,\\hbar$, larger than $l\\hbar$, so even for $m = l$ the vector never points straight up.`,
    `轨道角动量 $\\mathbf L = \\mathbf r \\times \\mathbf p$ 的分量互不对易，$[L_x, L_y] = i\\hbar L_z$ 及其轮换，但每个分量都与 $L^2$ 对易。所以 $L^2$ 与 $L_z$ 可以同时确定：

$$L^2 = l(l + 1)\\hbar^2, \\qquad L_z = m\\hbar, \\qquad m = -l, \\ldots, l。$$

在**矢量模型**中，$\\mathbf L$ 长 $\\sqrt{l(l + 1)}\\,\\hbar$，位于绕 $z$ 轴的圆锥上，夹角为

$$\\cos\\theta = \\frac{m}{\\sqrt{l(l + 1)}}。$$

{{figure 0}}

> **注意。** 长度是 $\\sqrt{l(l + 1)}\\,\\hbar$，比 $l\\hbar$ 大，所以即使 $m = l$，矢量也从不竖直向上。`,
  ),
  angleCases,
  ({ l, m }) => {
    const th = deg(Math.acos(m / Math.sqrt(l * (l + 1))));
    return {
      prompt: t(
        `In the state $l = ${l}$, $m = ${m}$, at what angle to the $z$ axis does the angular momentum vector lie in the vector model?`,
        `在 $l = ${l}$、$m = ${m}$ 的态中，按矢量模型，角动量矢量与 $z$ 轴的夹角是多少？`,
      ),
      answer: th,
      unit: "°",
      mistakes: [
        miss(deg(Math.acos(m / l)), "The length is √(l(l + 1))ħ, not lħ.", "长度是 √(l(l + 1))ħ，不是 lħ。"),
        miss(
          deg(Math.acos(m / (l * (l + 1)))),
          "Divide by the length √(l(l + 1)), not by l(l + 1).",
          "要除以长度 √(l(l + 1))，不是 l(l + 1)。",
        ),
        miss(90 - th, "θ is measured from the z axis: cos θ = m/√(l(l + 1)).", "θ 从 z 轴量起：cos θ = m/√(l(l + 1))。"),
      ],
      reason: t(
        `$\\cos\\theta = \\dfrac{${m}}{\\sqrt{${l * (l + 1)}}} = ${sh(m / Math.sqrt(l * (l + 1)))}$, so $\\theta = ${qv(th, "°")}$.`,
        `$\\cos\\theta = \\dfrac{${m}}{\\sqrt{${l * (l + 1)}}} = ${sh(m / Math.sqrt(l * (l + 1)))}$，所以 $\\theta = ${qv(th, "°")}$。`,
      ),
      check: t(
        `${m > 0 ? "A positive" : "A negative"} $m$ gives an angle ${m > 0 ? "below" : "above"} $90°$, and $|m| = l$ still leaves it off the axis. ✓`,
        `${m > 0 ? "正" : "负"}的 $m$ 给出${m > 0 ? "小于" : "大于"} $90°$ 的角，即使 $|m| = l$ 矢量也不在轴上。✓`,
      ),
    };
  },
  [coneFigure],
);

const lxCases: readonly { l: number; m: number }[] = [
  { l: 1, m: 0 },
  { l: 1, m: 1 },
  { l: 2, m: 0 },
  { l: 2, m: 2 },
  { l: 3, m: 1 },
  { l: 3, m: -3 },
  { l: 2, m: -1 },
  { l: 4, m: 0 },
  { l: 4, m: 3 },
  { l: 5, m: 2 },
  { l: 3, m: 0 },
  { l: 6, m: -4 },
];

const lxKP = quantityKP(
  "spread-of-a-transverse-component",
  t("The spread of a transverse component of angular momentum", "角动量横向分量的弥散"),
  t(
    `In a state $|l, m\\rangle$ the components $L_x$ and $L_y$ are not sharp. Writing $L_x = (L_+ + L_-)/2$, where the raising and lowering operators change $m$, gives $\\langle L_x\\rangle = \\langle L_y\\rangle = 0$. By symmetry $\\langle L_x^2\\rangle = \\langle L_y^2\\rangle$, and $L_x^2 + L_y^2 = L^2 - L_z^2$, so

$$\\sigma_{L_x} = \\sqrt{\\langle L_x^2\\rangle} = \\hbar\\sqrt{\\frac{l(l + 1) - m^2}{2}}.$$

The vector spins round its cone: whatever is not in $L_z$ is shared equally by $L_x$ and $L_y$.

> **Watch out.** Divide by $2$: $L^2 - L_z^2$ is shared between **two** components.`,
    `在态 $|l, m\\rangle$ 中，分量 $L_x$ 与 $L_y$ 不确定。写成 $L_x = (L_+ + L_-)/2$，升降算符改变 $m$，得 $\\langle L_x\\rangle = \\langle L_y\\rangle = 0$。由对称性 $\\langle L_x^2\\rangle = \\langle L_y^2\\rangle$，而 $L_x^2 + L_y^2 = L^2 - L_z^2$，所以

$$\\sigma_{L_x} = \\sqrt{\\langle L_x^2\\rangle} = \\hbar\\sqrt{\\frac{l(l + 1) - m^2}{2}}。$$

矢量绕着它的圆锥转：不在 $L_z$ 中的部分由 $L_x$ 与 $L_y$ 平分。

> **注意。** 要除以 $2$：$L^2 - L_z^2$ 由**两个**分量分享。`,
  ),
  lxCases,
  ({ l, m }) => {
    const v = (l * (l + 1) - m * m) / 2;
    const s = Math.sqrt(v);
    return {
      prompt: t(
        `A particle is in the state $|l, m\\rangle = |${l}, ${m}\\rangle$. Find the uncertainty $\\sigma_{L_x}$, in units of $\\hbar$.`,
        `粒子处于态 $|l, m\\rangle = |${l}, ${m}\\rangle$。求不确定度 $\\sigma_{L_x}$（以 $\\hbar$ 为单位）。`,
      ),
      answer: s,
      unit: "",
      mistakes: [
        miss(Math.sqrt(2 * v), "L² − L_z² is shared by Lₓ and L_y: divide by 2.", "L² − L_z² 由 Lₓ 与 L_y 分享：要除以 2。"),
        miss(v, "That is ⟨Lₓ²⟩ in ħ²; σ is its root.", "这是以 ħ² 为单位的 ⟨Lₓ²⟩；σ 是它的平方根。"),
        miss(Math.sqrt((l * l - m * m) / 2), "L² = l(l + 1)ħ², not l²ħ².", "L² = l(l + 1)ħ²，不是 l²ħ²。"),
      ],
      reason: t(
        `$\\langle L_x^2\\rangle = \\dfrac{l(l + 1) - m^2}{2}\\hbar^2 = \\dfrac{${l * (l + 1)} - ${m * m}}{2}\\hbar^2 = ${sh(v)}\\hbar^2$ and $\\langle L_x\\rangle = 0$, so $\\sigma_{L_x} = ${sh(s)}\\hbar$.`,
        `$\\langle L_x^2\\rangle = \\dfrac{l(l + 1) - m^2}{2}\\hbar^2 = \\dfrac{${l * (l + 1)} - ${m * m}}{2}\\hbar^2 = ${sh(v)}\\hbar^2$，$\\langle L_x\\rangle = 0$，所以 $\\sigma_{L_x} = ${sh(s)}\\hbar$。`,
      ),
      check: t(
        `$\\sigma_{L_x}\\sigma_{L_y} = ${sh(v)}\\hbar^2$ is at least $\\tfrac12|m|\\hbar^2 = ${sh(Math.abs(m) / 2)}\\hbar^2$, as the uncertainty principle demands. ✓`,
        `$\\sigma_{L_x}\\sigma_{L_y} = ${sh(v)}\\hbar^2$ 不小于 $\\tfrac12|m|\\hbar^2 = ${sh(Math.abs(m) / 2)}\\hbar^2$，符合不确定性原理。✓`,
      ),
    };
  },
);

const orbitalBank: readonly Situation[] = [
  sit(
    t("What are the eigenvalues of $L^2$?", "$L^2$ 的本征值是什么？"),
    "l(l + 1)\\hbar^2",
    [
      ["l^2\\hbar^2", "The ladder argument gives l(l + 1), so |L| > lħ.", "阶梯论证给出 l(l + 1)，所以 |L| > lħ。"],
      ["l(l + 1)\\hbar", "L² has units of ħ².", "L² 的单位是 ħ²。"],
    ],
    "From the top of the ladder, $L^2 = L_-L_+ + L_z^2 + \\hbar L_z$ gives $0 + l^2\\hbar^2 + l\\hbar^2 = l(l + 1)\\hbar^2$.",
    "在阶梯顶端，$L^2 = L_-L_+ + L_z^2 + \\hbar L_z$ 给出 $0 + l^2\\hbar^2 + l\\hbar^2 = l(l + 1)\\hbar^2$。",
  ),
  sit(
    t("What is $[L_x, L_y]$?", "$[L_x, L_y]$ 是什么？"),
    "[L_x, L_y] = i\\hbar L_z",
    [
      ["[L_x, L_y] = -i\\hbar L_z", "x, y, z in cyclic order give +iħ.", "x、y、z 按轮换顺序给出 +iħ。"],
      ["[L_x, L_y] = 0", "Different components do not commute; only L² commutes with each.", "不同分量不对易；只有 L² 与每个分量对易。"],
    ],
    "From $[x, p_x] = i\\hbar$, $[L_x, L_y] = i\\hbar L_z$, and cyclically.",
    "由 $[x, p_x] = i\\hbar$ 得 $[L_x, L_y] = i\\hbar L_z$，及其轮换。",
  ),
  sit(
    t("What is $[L^2, L_z]$?", "$[L^2, L_z]$ 是什么？"),
    "[L^2, L_z] = 0",
    [
      ["[L^2, L_z] = i\\hbar L_z", "L² commutes with every component.", "L² 与每个分量对易。"],
      ["[L^2, L_z] = i\\hbar L^2", "L² is a scalar under rotations: it commutes with Lz.", "L² 在转动下是标量：它与 L_z 对易。"],
    ],
    "$L^2$ commutes with each component, which is why $L^2$ and $L_z$ share eigenstates.",
    "$L^2$ 与每个分量对易，所以 $L^2$ 与 $L_z$ 有共同的本征态。",
  ),
  sit(
    t("How many values of $m$ are there for a given $l$?", "给定 $l$，$m$ 有多少个值？"),
    "2l + 1",
    [
      ["2l", "m runs from −l to l, including 0.", "m 从 −l 到 l，包括 0。"],
      ["l + 1", "Negative m count too.", "负的 m 也要算。"],
    ],
    "$m = -l, -l + 1, \\ldots, l$: that is $2l + 1$ values.",
    "$m = -l, -l + 1, \\ldots, l$：共 $2l + 1$ 个值。",
  ),
  sit(
    t("What does $L_+$ do to $Y_l^m$?", "$L_+$ 对 $Y_l^m$ 作用的结果是什么？"),
    "L_+Y_l^m = \\hbar\\sqrt{l(l + 1) - m(m + 1)}\\,Y_l^{m+1}",
    [
      ["L_+Y_l^m = \\hbar\\sqrt{l(l + 1) - m(m - 1)}\\,Y_l^{m+1}", "That factor belongs to L₋.", "那个因子属于 L₋。"],
      [
        "L_+Y_l^m = \\hbar\\sqrt{m + 1}\\,Y_l^{m+1}",
        "The oscillator factor does not apply: L₊ must give 0 at m = l.",
        "振子的因子不适用：L₊ 在 m = l 时必须给出 0。",
      ],
    ],
    "The factor vanishes at $m = l$, the top of the ladder, as it must.",
    "这个因子在阶梯顶端 $m = l$ 处为零，理应如此。",
  ),
  sit(
    t("What is $L_z$ in spherical coordinates?", "$L_z$ 在球坐标中是什么？"),
    "L_z = -i\\hbar\\dfrac{\\partial}{\\partial\\phi}",
    [
      [
        "L_z = -i\\hbar\\dfrac{\\partial}{\\partial\\theta}",
        "Lz generates rotations about z, which change φ.",
        "L_z 生成绕 z 轴的转动，改变的是 φ。",
      ],
      ["L_z = i\\hbar\\dfrac{\\partial}{\\partial\\phi}", "Like p = −iħ d/dx, the sign is minus.", "与 p = −iħ d/dx 一样，符号为负。"],
    ],
    "$L_z = -i\\hbar\\,\\partial/\\partial\\phi$, so $e^{im\\phi}$ has $L_z = m\\hbar$.",
    "$L_z = -i\\hbar\\,\\partial/\\partial\\phi$，所以 $e^{im\\phi}$ 的 $L_z = m\\hbar$。",
  ),
  sit(
    t("How does $Y_l^m(\\theta, \\phi)$ depend on $\\phi$?", "$Y_l^m(\\theta, \\phi)$ 如何依赖于 $\\phi$？"),
    "Y_l^m \\propto e^{im\\phi}",
    [
      [
        "Y_l^m \\propto \\cos m\\phi",
        "cos mφ mixes m and −m; the eigenfunction of Lz is e^(imφ).",
        "cos mφ 混合了 m 与 −m；L_z 的本征函数是 e^(imφ)。",
      ],
      ["Y_l^m \\propto e^{il\\phi}", "The φ dependence carries m, not l.", "φ 依赖中的是 m，不是 l。"],
    ],
    "$L_z = -i\\hbar\\,\\partial_\\phi$ with eigenvalue $m\\hbar$ gives $e^{im\\phi}$; going once round, $m$ must be a whole number.",
    "$L_z = -i\\hbar\\,\\partial_\\phi$ 的本征值为 $m\\hbar$，得 $e^{im\\phi}$；绕一圈回到原处，$m$ 必须是整数。",
  ),
  sit(
    t("What is the parity of $Y_l^m$ under $\\mathbf r \\to -\\mathbf r$?", "$Y_l^m$ 在 $\\mathbf r \\to -\\mathbf r$ 下的宇称是什么？"),
    "(-1)^l",
    [
      ["(-1)^m", "Parity depends on l only.", "宇称只取决于 l。"],
      ["(-1)^{l+m}", "The m-dependence cancels: parity is (−1)^l.", "m 的依赖相消：宇称是 (−1)^l。"],
    ],
    "Under $\\theta \\to \\pi - \\theta$, $\\phi \\to \\phi + \\pi$, $Y_l^m \\to (-1)^lY_l^m$.",
    "在 $\\theta \\to \\pi - \\theta$、$\\phi \\to \\phi + \\pi$ 下，$Y_l^m \\to (-1)^lY_l^m$。",
  ),
  sit(
    t("How many states, ignoring spin, share the hydrogen energy level $n$?", "不计自旋，氢原子能级 $n$ 有多少个态？"),
    "n^2",
    [
      ["2n + 1", "Add 2l + 1 over l = 0 to n − 1.", "要对 l = 0 到 n − 1 把 2l + 1 相加。"],
      ["2n^2", "That counts spin; without it the sum is n².", "那计入了自旋；不计自旋时和是 n²。"],
    ],
    "$\\sum_{l=0}^{n-1}(2l + 1) = n^2$.",
    "$\\sum_{l=0}^{n-1}(2l + 1) = n^2$。",
  ),
  sit(
    t("Which can be known exactly at the same time?", "哪些可以同时精确知道？"),
    "L^2\\ \\text{and}\\ L_z",
    [
      ["L_x\\ \\text{and}\\ L_z", "[Lₓ, L_z] = −iħL_y ≠ 0.", "[Lₓ, L_z] = −iħL_y ≠ 0。"],
      ["L_x, L_y\\ \\text{and}\\ L_z", "No two different components commute.", "任意两个不同分量都不对易。"],
    ],
    "Only $L^2$ commutes with $L_z$, so they can be sharp together.",
    "只有 $L^2$ 与 $L_z$ 对易，所以它们能同时确定。",
  ),
];

const orbitalBankZh = orbitalBank.map((s, i) =>
  i === 9
    ? {
        ...s,
        a: t("$L^2\\ \\text{and}\\ L_z$", "$L^2$ 与 $L_z$"),
        wrong: s.wrong.map((w, j) => ({
          ...w,
          text: j === 0 ? t("$L_x\\ \\text{and}\\ L_z$", "$L_x$ 与 $L_z$") : t("$L_x, L_y\\ \\text{and}\\ L_z$", "$L_x$、$L_y$ 与 $L_z$"),
        })),
      }
    : s,
);

const orbitalKP: KnowledgePointDef = {
  id: "algebra-of-angular-momentum",
  title: t("The algebra of angular momentum", "角动量的代数"),
  explanation: t(
    `From $[L_x, L_y] = i\\hbar L_z$ (and cyclically) and $[L^2, L_i] = 0$, ladder operators $L_\\pm = L_x \\pm iL_y$ raise and lower $m$:

$$L_\\pm Y_l^m = \\hbar\\sqrt{l(l + 1) - m(m \\pm 1)}\\,Y_l^{m\\pm1}.$$

The ladder ends at $m = \\pm l$, giving $L^2 = l(l + 1)\\hbar^2$ and $2l + 1$ values of $m$. In spherical coordinates $L_z = -i\\hbar\\,\\partial/\\partial\\phi$, and the eigenfunctions are the **spherical harmonics** $Y_l^m \\propto e^{im\\phi}P_l^m(\\cos\\theta)$, of parity $(-1)^l$.

> **Watch out.** Only $L^2$ and one component can be sharp together; the other two components stay uncertain.`,
    `由 $[L_x, L_y] = i\\hbar L_z$（及其轮换）和 $[L^2, L_i] = 0$，升降算符 $L_\\pm = L_x \\pm iL_y$ 使 $m$ 升高或降低：

$$L_\\pm Y_l^m = \\hbar\\sqrt{l(l + 1) - m(m \\pm 1)}\\,Y_l^{m\\pm1}。$$

阶梯止于 $m = \\pm l$，给出 $L^2 = l(l + 1)\\hbar^2$ 与 $2l + 1$ 个 $m$ 值。在球坐标中 $L_z = -i\\hbar\\,\\partial/\\partial\\phi$，本征函数是**球谐函数** $Y_l^m \\propto e^{im\\phi}P_l^m(\\cos\\theta)$，宇称为 $(-1)^l$。

> **注意。** 只有 $L^2$ 与一个分量能同时确定；另外两个分量仍不确定。`,
  ),
  generate: (rng) => fromBank(rng, orbitalBankZh, t("Check the claim at the top of the ladder, m = l. ✓", "在阶梯顶端 m = l 处检验。✓")),
};

/** orbitalAngularMomentum is the topic of orbital angular momentum: L² and L_z, their eigenvalues and the vector model. */
export const orbitalAngularMomentum: TopicDef = {
  id: "orbital-angular-momentum",
  title: t("Orbital Angular Momentum", "轨道角动量"),
  summary: t(
    "Derive the eigenvalues l(l + 1)ħ² of L² and mħ of L_z from the commutators, find the angle of the vector model, and the spread of Lₓ in a state |l, m⟩.",
    "由对易关系推出 L² 的本征值 l(l + 1)ħ² 与 L_z 的本征值 mħ，求矢量模型中的夹角，以及态 |l, m⟩ 中 Lₓ 的弥散。",
  ),
  strand: "modern",
  prerequisites: ["schrodinger-equation-in-three-dimensions", "dirac-notation-and-hilbert-space", "hydrogen-quantum-numbers"],
  encompasses: [{ topic: "hydrogen-quantum-numbers", weight: 0.2 }],
  intro: t(
    `For any central force, angular momentum is conserved, and its quantum numbers $l$ and $m$ label the states. Where they come from is a piece of pure algebra: three commutators are enough.

The answer is strange: the vector is longer than its largest projection, and it can never point straight along any axis.

In this lesson we work out the eigenvalues of orbital angular momentum.`,
    `对任何中心力，角动量守恒，它的量子数 $l$ 与 $m$ 标记各个态。它们从何而来是一段纯粹的代数：三个对易关系就够了。

结果很奇特：矢量比它最大的投影还长，永远不能正好沿任何轴的方向。

这节课求出轨道角动量的本征值。`,
  ),
  knowledgePoints: [orbitalKP, angleKP, lxKP],
};

// Spin one-half and the Pauli matrices

const tiltCases: readonly { th: number; up: boolean }[] = [
  { th: 60, up: true },
  { th: 90, up: false },
  { th: 30, up: false },
  { th: 120, up: true },
  { th: 45, up: true },
  { th: 150, up: false },
  { th: 20, up: true },
  { th: 135, up: false },
  { th: 75, up: true },
  { th: 100, up: false },
  { th: 170, up: true },
  { th: 10, up: false },
];

const tiltKP = quantityKP(
  "spin-measured-along-a-tilted-axis",
  t("Spin measured along a tilted axis", "沿倾斜轴测量自旋"),
  t(
    `A spin-½ particle has two states along any axis, $\\pm\\hbar/2$. The state with spin up along a unit vector at angle $\\theta$ from $z$ (in the $xz$ plane) is

$$|{\\uparrow_n}\\rangle = \\cos\\tfrac\\theta2\\,|{\\uparrow}\\rangle + \\sin\\tfrac\\theta2\\,|{\\downarrow}\\rangle.$$

So if the spin is up along $z$, measuring along the tilted axis gives

$$P(+\\tfrac\\hbar2) = \\cos^2\\tfrac\\theta2, \\qquad P(-\\tfrac\\hbar2) = \\sin^2\\tfrac\\theta2.$$

> **Watch out.** Use the **half** angle: perpendicular axes, $\\theta = 90°$, give $\\tfrac12$ each, and opposite axes, $\\theta = 180°$, give $0$ and $1$.`,
    `自旋 ½ 粒子沿任何轴都有两个态 $\\pm\\hbar/2$。沿与 $z$ 轴夹角为 $\\theta$（在 $xz$ 平面内）的单位矢量自旋向上的态为

$$|{\\uparrow_n}\\rangle = \\cos\\tfrac\\theta2\\,|{\\uparrow}\\rangle + \\sin\\tfrac\\theta2\\,|{\\downarrow}\\rangle。$$

所以若自旋沿 $z$ 向上，沿倾斜轴测量得

$$P(+\\tfrac\\hbar2) = \\cos^2\\tfrac\\theta2, \\qquad P(-\\tfrac\\hbar2) = \\sin^2\\tfrac\\theta2。$$

> **注意。** 要用**半**角：互相垂直的轴 $\\theta = 90°$ 各给 $\\tfrac12$，相反的轴 $\\theta = 180°$ 给 $0$ 与 $1$。`,
  ),
  tiltCases,
  ({ th, up }) => {
    const c2 = Math.cos(rad(th) / 2) ** 2;
    const P = up ? c2 : 1 - c2;
    return {
      prompt: t(
        `An electron's spin is up along $z$. Its spin is then measured along an axis at $${th}°$ to $z$. What is the probability of the result $${up ? "+" : "-"}\\hbar/2$?`,
        `电子的自旋沿 $z$ 向上。随后沿与 $z$ 成 $${th}°$ 的轴测量它的自旋。得到 $${up ? "+" : "-"}\\hbar/2$ 的概率是多少？`,
      ),
      answer: P,
      unit: "",
      mistakes: [
        miss(up ? Math.cos(rad(th)) ** 2 : Math.sin(rad(th)) ** 2, "Spinors use the half angle θ/2.", "旋量用半角 θ/2。"),
        miss(1 - P, `That is the probability of ${up ? "−" : "+"}ħ/2.`, `这是得到 ${up ? "−" : "+"}ħ/2 的概率。`),
        miss(
          up ? Math.abs(Math.cos(rad(th) / 2)) : Math.abs(Math.sin(rad(th) / 2)),
          "Square the amplitude to get the probability.",
          "要把振幅平方才得概率。",
        ),
      ],
      reason: t(
        `$P = ${up ? "\\cos" : "\\sin"}^2\\dfrac{${th}°}{2} = ${up ? "\\cos" : "\\sin"}^2 ${th / 2}° = ${sh(P)}$.`,
        `$P = ${up ? "\\cos" : "\\sin"}^2\\dfrac{${th}°}{2} = ${up ? "\\cos" : "\\sin"}^2 ${th / 2}° = ${sh(P)}$。`,
      ),
      check: t(
        `The two results have probabilities $${sh(P)}$ and $${sh(1 - P)}$, adding to $1$; and $\\langle S_n\\rangle = \\tfrac\\hbar2\\cos${th}°$, as for a classical vector. ✓`,
        `两个结果的概率 $${sh(P)}$ 与 $${sh(1 - P)}$ 之和为 $1$；$\\langle S_n\\rangle = \\tfrac\\hbar2\\cos${th}°$，与经典矢量一样。✓`,
      ),
    };
  },
);

const spinorCases: readonly { a: number; b: number; x: boolean }[] = [
  { a: 1, b: 2, x: false },
  { a: 3, b: 4, x: true },
  { a: 2, b: 1, x: true },
  { a: 1, b: 3, x: false },
  { a: 1, b: -1, x: true },
  { a: 4, b: 3, x: false },
  { a: 2, b: 3, x: true },
  { a: 5, b: 1, x: false },
  { a: 1, b: -2, x: true },
  { a: 3, b: 2, x: false },
  { a: 1, b: 4, x: true },
  { a: 2, b: -5, x: false },
];

const spinorKP = quantityKP(
  "expectation-value-of-spin",
  t("The expectation value of a spin component", "自旋分量的期望值"),
  t(
    `A spin-½ state is a two-component **spinor** $\\chi = \\begin{pmatrix}a\\\\b\\end{pmatrix}$ with $|a|^2 + |b|^2 = 1$, and the spin operators are $\\mathbf S = \\tfrac\\hbar2\\boldsymbol\\sigma$ with the Pauli matrices

$$\\sigma_x = \\begin{pmatrix}0 & 1\\\\ 1 & 0\\end{pmatrix}, \\quad \\sigma_y = \\begin{pmatrix}0 & -i\\\\ i & 0\\end{pmatrix}, \\quad \\sigma_z = \\begin{pmatrix}1 & 0\\\\ 0 & -1\\end{pmatrix}.$$

For real $a$, $b$ not yet normalized,

$$\\langle S_z\\rangle = \\frac\\hbar2\\,\\frac{a^2 - b^2}{a^2 + b^2}, \\qquad \\langle S_x\\rangle = \\frac\\hbar2\\,\\frac{2ab}{a^2 + b^2}.$$

> **Watch out.** Divide by $a^2 + b^2$ to normalize, and keep the $\\hbar/2$ of spin ½.`,
    `自旋 ½ 的态是二分量**旋量** $\\chi = \\begin{pmatrix}a\\\\b\\end{pmatrix}$，$|a|^2 + |b|^2 = 1$；自旋算符 $\\mathbf S = \\tfrac\\hbar2\\boldsymbol\\sigma$，泡利矩阵为

$$\\sigma_x = \\begin{pmatrix}0 & 1\\\\ 1 & 0\\end{pmatrix}, \\quad \\sigma_y = \\begin{pmatrix}0 & -i\\\\ i & 0\\end{pmatrix}, \\quad \\sigma_z = \\begin{pmatrix}1 & 0\\\\ 0 & -1\\end{pmatrix}。$$

对尚未归一化的实数 $a$、$b$，

$$\\langle S_z\\rangle = \\frac\\hbar2\\,\\frac{a^2 - b^2}{a^2 + b^2}, \\qquad \\langle S_x\\rangle = \\frac\\hbar2\\,\\frac{2ab}{a^2 + b^2}。$$

> **注意。** 要除以 $a^2 + b^2$ 来归一化，并保留自旋 ½ 的 $\\hbar/2$。`,
  ),
  spinorCases,
  ({ a, b, x }) => {
    const n = a * a + b * b;
    const v = x ? (a * b) / n : (a * a - b * b) / (2 * n);
    const comp = x ? "S_x" : "S_z";
    return {
      prompt: t(
        `An electron is in the spin state $\\chi = A\\begin{pmatrix}${a}\\\\ ${b}\\end{pmatrix}$. Find $\\langle ${comp}\\rangle$, in units of $\\hbar$.`,
        `电子处于自旋态 $\\chi = A\\begin{pmatrix}${a}\\\\ ${b}\\end{pmatrix}$。求 $\\langle ${comp}\\rangle$（以 $\\hbar$ 为单位）。`,
      ),
      answer: v,
      unit: "",
      mistakes: [
        miss(x ? a * b : (a * a - b * b) / 2, "Normalize first: divide by a² + b².", "先归一化：除以 a² + b²。"),
        miss(2 * v, "Spin ½ carries ħ/2: S = (ħ/2)σ.", "自旋 ½ 带 ħ/2：S = (ħ/2)σ。"),
        miss(
          x ? (a * a - b * b) / (2 * n) : (a * b) / n,
          `That is the other component; ${x ? "σₓ swaps the components" : "σ_z weights them by ±1"}.`,
          `这是另一个分量；${x ? "σₓ 交换两个分量" : "σ_z 以 ±1 给它们加权"}。`,
        ),
      ],
      reason: t(
        x
          ? `$\\chi^\\dagger\\sigma_x\\chi \\propto 2 \\times ${a} \\times ${b} = ${2 * a * b}$ and $a^2 + b^2 = ${n}$, so $\\langle S_x\\rangle = \\tfrac\\hbar2 \\times ${2 * a * b}/${n} = ${sh(v)}\\hbar$.`
          : `$\\chi^\\dagger\\sigma_z\\chi \\propto ${a * a} - ${b * b} = ${a * a - b * b}$ and $a^2 + b^2 = ${n}$, so $\\langle S_z\\rangle = \\tfrac\\hbar2 \\times ${a * a - b * b}/${n} = ${sh(v)}\\hbar$.`,
        x
          ? `$\\chi^\\dagger\\sigma_x\\chi \\propto 2 \\times ${a} \\times ${b} = ${2 * a * b}$，$a^2 + b^2 = ${n}$，所以 $\\langle S_x\\rangle = \\tfrac\\hbar2 \\times ${2 * a * b}/${n} = ${sh(v)}\\hbar$。`
          : `$\\chi^\\dagger\\sigma_z\\chi \\propto ${a * a} - ${b * b} = ${a * a - b * b}$，$a^2 + b^2 = ${n}$，所以 $\\langle S_z\\rangle = \\tfrac\\hbar2 \\times ${a * a - b * b}/${n} = ${sh(v)}\\hbar$。`,
      ),
      check: t(
        `For real $a$, $b$ the spin lies in the $xz$ plane with length $\\hbar/2$: $\\langle S_x\\rangle^2 + \\langle S_z\\rangle^2 = \\tfrac14\\hbar^2$, and $|${sh(v)}| \\le \\tfrac12$. ✓`,
        `对实数 $a$、$b$，自旋位于 $xz$ 平面内，长度为 $\\hbar/2$：$\\langle S_x\\rangle^2 + \\langle S_z\\rangle^2 = \\tfrac14\\hbar^2$，且 $|${sh(v)}| \\le \\tfrac12$。✓`,
      ),
    };
  },
);

const pauliBank: readonly Situation[] = [
  sit(
    t("Which matrix is $\\sigma_x$?", "哪个矩阵是 $\\sigma_x$？"),
    "\\begin{pmatrix}0 & 1\\\\ 1 & 0\\end{pmatrix}",
    [
      ["\\begin{pmatrix}0 & -i\\\\ i & 0\\end{pmatrix}", "That is σ_y.", "那是 σ_y。"],
      ["\\begin{pmatrix}1 & 0\\\\ 0 & -1\\end{pmatrix}", "That is σ_z.", "那是 σ_z。"],
    ],
    "$\\sigma_x$ swaps the two components: $\\begin{pmatrix}0 & 1\\\\ 1 & 0\\end{pmatrix}$.",
    "$\\sigma_x$ 交换两个分量：$\\begin{pmatrix}0 & 1\\\\ 1 & 0\\end{pmatrix}$。",
  ),
  sit(
    t("Which matrix is $\\sigma_y$?", "哪个矩阵是 $\\sigma_y$？"),
    "\\begin{pmatrix}0 & -i\\\\ i & 0\\end{pmatrix}",
    [
      ["\\begin{pmatrix}0 & i\\\\ -i & 0\\end{pmatrix}", "That is −σ_y; the −i is in the upper right.", "那是 −σ_y；−i 在右上角。"],
      ["\\begin{pmatrix}0 & 1\\\\ 1 & 0\\end{pmatrix}", "That is σₓ.", "那是 σₓ。"],
    ],
    "$\\sigma_y = \\begin{pmatrix}0 & -i\\\\ i & 0\\end{pmatrix}$, Hermitian with imaginary entries.",
    "$\\sigma_y = \\begin{pmatrix}0 & -i\\\\ i & 0\\end{pmatrix}$，元素为虚数的厄米矩阵。",
  ),
  sit(
    t("What is $\\sigma_x^2$?", "$\\sigma_x^2$ 是什么？"),
    "\\sigma_x^2 = 1",
    [
      ["\\sigma_x^2 = 0", "Swapping twice restores the spinor.", "交换两次恢复原旋量。"],
      ["\\sigma_x^2 = \\sigma_z", "Multiply the matrices: the result is the identity.", "把矩阵相乘：结果是单位矩阵。"],
    ],
    "Every Pauli matrix squares to the identity, so $S_x^2 = \\hbar^2/4$ in every state.",
    "每个泡利矩阵的平方都是单位矩阵，所以在每个态中 $S_x^2 = \\hbar^2/4$。",
  ),
  sit(
    t("What is $[S_x, S_y]$?", "$[S_x, S_y]$ 是什么？"),
    "[S_x, S_y] = i\\hbar S_z",
    [
      ["[S_x, S_y] = 2i\\hbar S_z", "[σₓ, σ_y] = 2iσ_z, and S = (ħ/2)σ turns 2i into iħ.", "[σₓ, σ_y] = 2iσ_z，S = (ħ/2)σ 把 2i 变为 iħ。"],
      ["[S_x, S_y] = 0", "Spin obeys the same algebra as orbital angular momentum.", "自旋遵守与轨道角动量相同的代数。"],
    ],
    "$[S_x, S_y] = \\tfrac{\\hbar^2}{4}[\\sigma_x, \\sigma_y] = \\tfrac{\\hbar^2}{4} \\cdot 2i\\sigma_z = i\\hbar S_z$.",
    "$[S_x, S_y] = \\tfrac{\\hbar^2}{4}[\\sigma_x, \\sigma_y] = \\tfrac{\\hbar^2}{4} \\cdot 2i\\sigma_z = i\\hbar S_z$。",
  ),
  sit(
    t("What are the eigenvalues of $S_x$?", "$S_x$ 的本征值是什么？"),
    "\\pm\\dfrac\\hbar2",
    [
      ["0,\\ \\hbar", "Every component of spin ½ has the same eigenvalues ±ħ/2.", "自旋 ½ 的每个分量都有相同的本征值 ±ħ/2。"],
      ["\\pm\\hbar", "σₓ has eigenvalues ±1, and S = (ħ/2)σ.", "σₓ 的本征值是 ±1，S = (ħ/2)σ。"],
    ],
    "$\\sigma_x$ has eigenvalues $\\pm1$, so $S_x$ has $\\pm\\hbar/2$, like every component.",
    "$\\sigma_x$ 的本征值为 $\\pm1$，所以 $S_x$ 为 $\\pm\\hbar/2$，与每个分量一样。",
  ),
  sit(
    t("Which spinor has spin up along $x$?", "哪个旋量沿 $x$ 自旋向上？"),
    "\\dfrac{1}{\\sqrt2}\\begin{pmatrix}1\\\\ 1\\end{pmatrix}",
    [
      [
        "\\dfrac{1}{\\sqrt2}\\begin{pmatrix}1\\\\ -1\\end{pmatrix}",
        "That is spin down along x: σₓ gives −1 on it.",
        "那是沿 x 自旋向下：σₓ 作用于它给出 −1。",
      ],
      ["\\dfrac{1}{\\sqrt2}\\begin{pmatrix}1\\\\ i\\end{pmatrix}", "That is spin up along y.", "那是沿 y 自旋向上。"],
    ],
    "$\\sigma_x$ swaps the components, so $(1, 1)$ is unchanged: eigenvalue $+1$.",
    "$\\sigma_x$ 交换两个分量，所以 $(1, 1)$ 不变：本征值为 $+1$。",
  ),
  sit(
    t("Which spinor has spin up along $y$?", "哪个旋量沿 $y$ 自旋向上？"),
    "\\dfrac{1}{\\sqrt2}\\begin{pmatrix}1\\\\ i\\end{pmatrix}",
    [
      [
        "\\dfrac{1}{\\sqrt2}\\begin{pmatrix}1\\\\ -i\\end{pmatrix}",
        "σ_y on (1, −i) gives −(1, −i): spin down along y.",
        "σ_y 作用于 (1, −i) 得 −(1, −i)：沿 y 自旋向下。",
      ],
      ["\\dfrac{1}{\\sqrt2}\\begin{pmatrix}1\\\\ 1\\end{pmatrix}", "That is spin up along x.", "那是沿 x 自旋向上。"],
    ],
    "$\\sigma_y(1, i) = (-i \\cdot i, i \\cdot 1) = (1, i)$: eigenvalue $+1$.",
    "$\\sigma_y(1, i) = (-i \\cdot i, i \\cdot 1) = (1, i)$：本征值为 $+1$。",
  ),
  sit(
    t("What is $S^2$ for any spin-½ state?", "对任意自旋 ½ 态，$S^2$ 是多少？"),
    "S^2 = \\tfrac34\\hbar^2",
    [
      ["S^2 = \\tfrac14\\hbar^2", "That is one component squared; there are three.", "那是一个分量的平方；共有三个。"],
      ["S^2 = \\tfrac12\\hbar^2", "s(s + 1) = ½ × 3/2 = 3/4.", "s(s + 1) = ½ × 3/2 = 3/4。"],
    ],
    "$S^2 = s(s + 1)\\hbar^2 = \\tfrac34\\hbar^2$, the sum of three components each squaring to $\\hbar^2/4$.",
    "$S^2 = s(s + 1)\\hbar^2 = \\tfrac34\\hbar^2$，即三个分量之和，每个分量平方为 $\\hbar^2/4$。",
  ),
  sit(
    t("What is $\\sigma_x\\sigma_y$?", "$\\sigma_x\\sigma_y$ 是什么？"),
    "\\sigma_x\\sigma_y = i\\sigma_z",
    [
      ["\\sigma_x\\sigma_y = -i\\sigma_z", "In cyclic order the sign is +i; σ_yσₓ = −iσ_z.", "按轮换顺序符号为 +i；σ_yσₓ = −iσ_z。"],
      ["\\sigma_x\\sigma_y = \\sigma_z", "The product has a factor i, as the matrices show.", "乘积带因子 i，矩阵相乘即可看出。"],
    ],
    "Multiplying the matrices gives $\\begin{pmatrix}i & 0\\\\ 0 & -i\\end{pmatrix} = i\\sigma_z$.",
    "矩阵相乘得 $\\begin{pmatrix}i & 0\\\\ 0 & -i\\end{pmatrix} = i\\sigma_z$。",
  ),
  sit(
    t("What is the trace of each Pauli matrix?", "每个泡利矩阵的迹是多少？"),
    "\\operatorname{tr}\\sigma_i = 0",
    [
      [
        "\\operatorname{tr}\\sigma_i = 2",
        "That is the trace of the identity; the eigenvalues ±1 cancel.",
        "那是单位矩阵的迹；本征值 ±1 相消。",
      ],
      ["\\operatorname{tr}\\sigma_i = 1", "The trace is the sum of the eigenvalues +1 and −1.", "迹是本征值 +1 与 −1 之和。"],
    ],
    "The eigenvalues are $+1$ and $-1$, so each trace is $0$.",
    "本征值是 $+1$ 与 $-1$，所以每个迹为 $0$。",
  ),
];

const pauliKP: KnowledgePointDef = {
  id: "pauli-matrices",
  title: t("The Pauli matrices", "泡利矩阵"),
  explanation: t(
    `Spin is angular momentum with no orbital motion behind it. For spin $s = \\tfrac12$ the states form a two-dimensional space, and $\\mathbf S = \\tfrac\\hbar2\\boldsymbol\\sigma$ with

$$\\sigma_x = \\begin{pmatrix}0 & 1\\\\ 1 & 0\\end{pmatrix}, \\quad \\sigma_y = \\begin{pmatrix}0 & -i\\\\ i & 0\\end{pmatrix}, \\quad \\sigma_z = \\begin{pmatrix}1 & 0\\\\ 0 & -1\\end{pmatrix}.$$

Each squares to $1$, has trace $0$ and eigenvalues $\\pm1$; $\\sigma_x\\sigma_y = i\\sigma_z$ and cyclically. So $[S_x, S_y] = i\\hbar S_z$, each component has eigenvalues $\\pm\\hbar/2$, and $S^2 = \\tfrac34\\hbar^2$.

> **Watch out.** $S = \\tfrac\\hbar2\\sigma$: the factor $\\tfrac12$ turns $[\\sigma_x, \\sigma_y] = 2i\\sigma_z$ into $[S_x, S_y] = i\\hbar S_z$.`,
    `自旋是没有轨道运动作为背景的角动量。对自旋 $s = \\tfrac12$，态构成二维空间，$\\mathbf S = \\tfrac\\hbar2\\boldsymbol\\sigma$，其中

$$\\sigma_x = \\begin{pmatrix}0 & 1\\\\ 1 & 0\\end{pmatrix}, \\quad \\sigma_y = \\begin{pmatrix}0 & -i\\\\ i & 0\\end{pmatrix}, \\quad \\sigma_z = \\begin{pmatrix}1 & 0\\\\ 0 & -1\\end{pmatrix}。$$

每个矩阵平方为 $1$，迹为 $0$，本征值为 $\\pm1$；$\\sigma_x\\sigma_y = i\\sigma_z$ 及其轮换。所以 $[S_x, S_y] = i\\hbar S_z$，每个分量的本征值为 $\\pm\\hbar/2$，$S^2 = \\tfrac34\\hbar^2$。

> **注意。** $S = \\tfrac\\hbar2\\sigma$：因子 $\\tfrac12$ 把 $[\\sigma_x, \\sigma_y] = 2i\\sigma_z$ 变为 $[S_x, S_y] = i\\hbar S_z$。`,
  ),
  generate: (rng) => fromBank(rng, pauliBank, t("Multiply the 2 × 2 matrices out to confirm. ✓", "把 2 × 2 矩阵乘出来加以验证。✓")),
};

/** spinOneHalfAndPauliMatrices is the topic of spin ½: spinors, the Pauli matrices and measurements along different axes. */
export const spinOneHalfAndPauliMatrices: TopicDef = {
  id: "spin-one-half-and-pauli-matrices",
  title: t("Spin One-Half and the Pauli Matrices", "自旋 ½ 与泡利矩阵"),
  summary: t(
    "Represent spin ½ by spinors and the Pauli matrices, find expectation values of spin components, and the probabilities cos²(θ/2) of measurements along a tilted axis.",
    "用旋量与泡利矩阵表示自旋 ½，求自旋分量的期望值，以及沿倾斜轴测量的概率 cos²(θ/2)。",
  ),
  strand: "modern",
  prerequisites: ["spin-and-the-zeeman-effect", "quantum-measurement-and-generalized-uncertainty"],
  encompasses: [{ topic: "spin-and-the-zeeman-effect", weight: 0.2 }],
  intro: t(
    `The electron's spin is the simplest quantum system there is: two states, written as a column of two numbers, with three $2 \\times 2$ matrices for its components.

Small as it is, it shows every feature of quantum mechanics at once: superposition, incompatible measurements, and probabilities that follow from angles.

In this lesson we compute with spinors and the Pauli matrices.`,
    `电子的自旋是最简单的量子系统：两个态，写成两个数的列，三个 $2 \\times 2$ 矩阵表示它的分量。

它虽小，却同时显示了量子力学的所有特点：叠加、不相容的测量，以及由角度决定的概率。

这节课用旋量与泡利矩阵进行计算。`,
  ),
  knowledgePoints: [pauliKP, spinorKP, tiltKP],
};

// The addition of angular momenta

/** half writes a whole or half-whole number as LaTeX. */
const half = (x: number): string => (Number.isInteger(x) ? `${x}` : `\\tfrac{${Math.round(2 * x)}}{2}`);

const countCases: readonly { j1: number; j2: number }[] = [
  { j1: 1, j2: 0.5 },
  { j1: 2, j2: 1 },
  { j1: 1.5, j2: 1 },
  { j1: 1, j2: 1 },
  { j1: 2, j2: 1.5 },
  { j1: 3, j2: 2 },
  { j1: 0.5, j2: 0.5 },
  { j1: 2.5, j2: 1 },
  { j1: 3, j2: 0.5 },
  { j1: 2, j2: 2 },
  { j1: 1.5, j2: 1.5 },
  { j1: 4, j2: 1 },
];

const countKP = quantityKP(
  "allowed-total-angular-momenta",
  t("The allowed total angular momenta", "允许的总角动量"),
  t(
    `When two angular momenta $j_1$ and $j_2$ combine, $\\mathbf J = \\mathbf J_1 + \\mathbf J_2$, the total quantum number takes every value from $|j_1 - j_2|$ to $j_1 + j_2$ in whole steps:

$$j = j_1 + j_2,\\ j_1 + j_2 - 1,\\ \\ldots,\\ |j_1 - j_2|.$$

That is $2\\min(j_1, j_2) + 1$ values. Counting states checks it: $\\sum_j(2j + 1) = (2j_1 + 1)(2j_2 + 1)$.

> **Watch out.** Steps are of one, even for half-whole numbers: $\\tfrac32$ and $1$ give $j = \\tfrac52, \\tfrac32, \\tfrac12$.`,
    `两个角动量 $j_1$ 与 $j_2$ 合成 $\\mathbf J = \\mathbf J_1 + \\mathbf J_2$ 时，总量子数以整数步长取从 $|j_1 - j_2|$ 到 $j_1 + j_2$ 的每个值：

$$j = j_1 + j_2,\\ j_1 + j_2 - 1,\\ \\ldots,\\ |j_1 - j_2|。$$

共 $2\\min(j_1, j_2) + 1$ 个值。数态可以验证：$\\sum_j(2j + 1) = (2j_1 + 1)(2j_2 + 1)$。

> **注意。** 即使是半整数，步长也是一：$\\tfrac32$ 与 $1$ 给出 $j = \\tfrac52, \\tfrac32, \\tfrac12$。`,
  ),
  countCases,
  ({ j1, j2 }) => {
    const n = 2 * Math.min(j1, j2) + 1;
    const top = j1 + j2;
    const bot = Math.abs(j1 - j2);
    return {
      prompt: t(
        `Two angular momenta $j_1 = ${half(j1)}$ and $j_2 = ${half(j2)}$ are combined. How many different values can the total $j$ take?`,
        `两个角动量 $j_1 = ${half(j1)}$ 与 $j_2 = ${half(j2)}$ 合成。总 $j$ 可以取多少个不同的值？`,
      ),
      answer: n,
      unit: "",
      mistakes: [
        miss(2 * Math.max(j1, j2) + 1, "The count is set by the smaller of the two: 2 min + 1.", "个数由较小的一个决定：2 min + 1。"),
        miss((2 * j1 + 1) * (2 * j2 + 1), "That is the number of states, not of values of j.", "那是态的个数，不是 j 值的个数。"),
        miss(top - bot, "Count both ends: from |j₁ − j₂| to j₁ + j₂ inclusive.", "两端都要算：从 |j₁ − j₂| 到 j₁ + j₂，包括两端。"),
      ],
      reason: t(
        `$j$ runs from $j_1 + j_2 = ${half(top)}$ down to $|j_1 - j_2| = ${half(bot)}$ in steps of one: $${n}$ values.`,
        `$j$ 从 $j_1 + j_2 = ${half(top)}$ 以步长一降到 $|j_1 - j_2| = ${half(bot)}$：共 $${n}$ 个值。`,
      ),
      check: t(
        `The states add up: $\\sum(2j + 1) = ${(2 * j1 + 1) * (2 * j2 + 1)} = (2j_1 + 1)(2j_2 + 1)$. ✓`,
        `态数相符：$\\sum(2j + 1) = ${(2 * j1 + 1) * (2 * j2 + 1)} = (2j_1 + 1)(2j_2 + 1)$。✓`,
      ),
    };
  },
);

const dotCases: readonly { j1: number; j2: number; j: number }[] = [
  { j1: 0.5, j2: 0.5, j: 1 },
  { j1: 0.5, j2: 0.5, j: 0 },
  { j1: 1, j2: 0.5, j: 1.5 },
  { j1: 1, j2: 0.5, j: 0.5 },
  { j1: 2, j2: 0.5, j: 2.5 },
  { j1: 2, j2: 0.5, j: 1.5 },
  { j1: 1, j2: 1, j: 2 },
  { j1: 1, j2: 1, j: 0 },
  { j1: 3, j2: 0.5, j: 2.5 },
  { j1: 2, j2: 1, j: 1 },
  { j1: 1.5, j2: 1, j: 2.5 },
  { j1: 3, j2: 0.5, j: 3.5 },
];

const dotKP = quantityKP(
  "dot-product-of-two-angular-momenta",
  t("The dot product of two angular momenta", "两个角动量的点积"),
  t(
    `Squaring $\\mathbf J = \\mathbf J_1 + \\mathbf J_2$ gives $J^2 = J_1^2 + J_2^2 + 2\\mathbf J_1\\cdot\\mathbf J_2$, so in a state of definite $j$

$$\\langle\\mathbf J_1\\cdot\\mathbf J_2\\rangle = \\frac{\\hbar^2}{2}\\left[j(j + 1) - j_1(j_1 + 1) - j_2(j_2 + 1)\\right].$$

This is how spin-orbit coupling $\\propto \\mathbf L\\cdot\\mathbf S$ splits a level by $j$, and how two spins ½ give $\\tfrac14\\hbar^2$ in the triplet and $-\\tfrac34\\hbar^2$ in the singlet.

> **Watch out.** Use $j(j + 1)$, not $j^2$, and halve the difference.`,
    `把 $\\mathbf J = \\mathbf J_1 + \\mathbf J_2$ 平方得 $J^2 = J_1^2 + J_2^2 + 2\\mathbf J_1\\cdot\\mathbf J_2$，所以在 $j$ 确定的态中

$$\\langle\\mathbf J_1\\cdot\\mathbf J_2\\rangle = \\frac{\\hbar^2}{2}\\left[j(j + 1) - j_1(j_1 + 1) - j_2(j_2 + 1)\\right]。$$

自旋-轨道耦合 $\\propto \\mathbf L\\cdot\\mathbf S$ 正是这样按 $j$ 劈裂能级；两个自旋 ½ 在三重态中给出 $\\tfrac14\\hbar^2$，在单态中给出 $-\\tfrac34\\hbar^2$。

> **注意。** 要用 $j(j + 1)$，不是 $j^2$，并把差取一半。`,
  ),
  dotCases,
  ({ j1, j2, j }) => {
    const q = (x: number) => x * (x + 1);
    const v = (q(j) - q(j1) - q(j2)) / 2;
    return {
      prompt: t(
        `Angular momenta $j_1 = ${half(j1)}$ and $j_2 = ${half(j2)}$ combine to $j = ${half(j)}$. Find $\\langle\\mathbf J_1\\cdot\\mathbf J_2\\rangle$, in units of $\\hbar^2$.`,
        `角动量 $j_1 = ${half(j1)}$ 与 $j_2 = ${half(j2)}$ 合成 $j = ${half(j)}$。求 $\\langle\\mathbf J_1\\cdot\\mathbf J_2\\rangle$（以 $\\hbar^2$ 为单位）。`,
      ),
      answer: v,
      unit: "",
      mistakes: [
        miss(2 * v, "J² − J₁² − J₂² = 2J₁·J₂: halve it.", "J² − J₁² − J₂² = 2J₁·J₂：要取一半。"),
        miss((j * j - j1 * j1 - j2 * j2) / 2, "The squares are j(j + 1)ħ², not j²ħ².", "平方是 j(j + 1)ħ²，不是 j²ħ²。"),
        miss(j1 * j2, "The vectors are not parallel; use J² = J₁² + J₂² + 2J₁·J₂.", "矢量并不平行；要用 J² = J₁² + J₂² + 2J₁·J₂。"),
      ],
      reason: t(
        `$j(j + 1) = ${sh(q(j))}$, $j_1(j_1 + 1) = ${sh(q(j1))}$, $j_2(j_2 + 1) = ${sh(q(j2))}$, so $\\langle\\mathbf J_1\\cdot\\mathbf J_2\\rangle = \\tfrac12(${sh(q(j))} - ${sh(q(j1))} - ${sh(q(j2))})\\hbar^2 = ${sh(v)}\\hbar^2$.`,
        `$j(j + 1) = ${sh(q(j))}$，$j_1(j_1 + 1) = ${sh(q(j1))}$，$j_2(j_2 + 1) = ${sh(q(j2))}$，所以 $\\langle\\mathbf J_1\\cdot\\mathbf J_2\\rangle = \\tfrac12(${sh(q(j))} - ${sh(q(j1))} - ${sh(q(j2))})\\hbar^2 = ${sh(v)}\\hbar^2$。`,
      ),
      check: t(
        `${j === j1 + j2 ? "The largest j, the vectors most nearly aligned, gives a positive value" : "A smaller j, the vectors more nearly opposed, gives a smaller value"}: $${sh(v)}$. ✓`,
        `${j === j1 + j2 ? "j 最大时矢量最接近同向，值为正" : "j 较小时矢量更接近反向，值较小"}：$${sh(v)}$。✓`,
      ),
    };
  },
);

const cgCases: readonly { l: number; plus: boolean; m: number }[] = [
  { l: 1, plus: true, m: 0.5 },
  { l: 1, plus: false, m: 0.5 },
  { l: 2, plus: true, m: 1.5 },
  { l: 2, plus: false, m: -0.5 },
  { l: 1, plus: true, m: -0.5 },
  { l: 3, plus: true, m: 0.5 },
  { l: 2, plus: true, m: -1.5 },
  { l: 3, plus: false, m: 1.5 },
  { l: 1, plus: false, m: -0.5 },
  { l: 2, plus: false, m: 1.5 },
  { l: 3, plus: true, m: -2.5 },
  { l: 4, plus: false, m: 0.5 },
];

const cgKP = quantityKP(
  "spin-probability-in-a-coupled-state",
  t("The spin probability in a coupled state", "耦合态中的自旋概率"),
  t(
    `Combining orbital $l$ with spin $\\tfrac12$ gives $j = l \\pm \\tfrac12$. A state $|j, m_j\\rangle$ is a mixture of $|m_l = m_j - \\tfrac12\\rangle|{\\uparrow}\\rangle$ and $|m_l = m_j + \\tfrac12\\rangle|{\\downarrow}\\rangle$, with **Clebsch–Gordan** coefficients whose squares give

$$P({\\uparrow}) = \\frac{l + m_j + \\tfrac12}{2l + 1}\\ \\text{for } j = l + \\tfrac12, \\qquad P({\\uparrow}) = \\frac{l - m_j + \\tfrac12}{2l + 1}\\ \\text{for } j = l - \\tfrac12.$$

In each case $P({\\downarrow}) = 1 - P({\\uparrow})$.

> **Watch out.** The two values of $j$ swap the roles of up and down. Check at the top: $j = l + \\tfrac12$, $m_j = j$ is purely spin up.`,
    `轨道 $l$ 与自旋 $\\tfrac12$ 合成 $j = l \\pm \\tfrac12$。态 $|j, m_j\\rangle$ 是 $|m_l = m_j - \\tfrac12\\rangle|{\\uparrow}\\rangle$ 与 $|m_l = m_j + \\tfrac12\\rangle|{\\downarrow}\\rangle$ 的混合，其**克莱布什-戈尔丹**系数的平方给出

$$P({\\uparrow}) = \\frac{l + m_j + \\tfrac12}{2l + 1}\\ (j = l + \\tfrac12), \\qquad P({\\uparrow}) = \\frac{l - m_j + \\tfrac12}{2l + 1}\\ (j = l - \\tfrac12)。$$

每种情形 $P({\\downarrow}) = 1 - P({\\uparrow})$。

> **注意。** $j$ 的两个值使向上与向下的角色互换。在顶端检验：$j = l + \\tfrac12$、$m_j = j$ 是纯粹的自旋向上。`,
  ),
  cgCases,
  ({ l, plus, m }) => {
    const j = plus ? l + 0.5 : l - 0.5;
    const P = plus ? (l + m + 0.5) / (2 * l + 1) : (l - m + 0.5) / (2 * l + 1);
    return {
      prompt: t(
        `An electron with $l = ${l}$ is in the coupled state $j = ${half(j)}$, $m_j = ${half(m)}$. What is the probability that its spin is up?`,
        `$l = ${l}$ 的电子处于耦合态 $j = ${half(j)}$、$m_j = ${half(m)}$。它的自旋向上的概率是多少？`,
      ),
      answer: P,
      unit: "",
      mistakes: [
        miss(
          1 - P,
          `That is the probability of spin down${plus ? "" : "; for j = l − ½ the formula has l − m_j"}.`,
          `这是自旋向下的概率${plus ? "" : "；j = l − ½ 时公式中是 l − m_j"}。`,
        ),
        miss(
          0.5,
          "The two parts are not equal unless m_j = 0, which cannot happen for half-whole m_j.",
          "除非 m_j = 0，两部分并不相等，而半整数的 m_j 不可能为 0。",
        ),
        miss(
          plus ? (l + m + 0.5) / (2 * l) : (l - m + 0.5) / (2 * l),
          "Divide by 2l + 1, the number of m_l values.",
          "要除以 2l + 1，即 m_l 值的个数。",
        ),
      ],
      reason: t(
        `For $j = l ${plus ? "+" : "-"} \\tfrac12$, $P({\\uparrow}) = \\dfrac{l ${plus ? "+" : "-"} m_j + \\tfrac12}{2l + 1} = \\dfrac{${l} ${plus ? "+" : "-"} ${m < 0 ? `(${half(m)})` : half(m)} + \\tfrac12}{${2 * l + 1}} = ${sh(P)}$.`,
        `对 $j = l ${plus ? "+" : "-"} \\tfrac12$，$P({\\uparrow}) = \\dfrac{l ${plus ? "+" : "-"} m_j + \\tfrac12}{2l + 1} = \\dfrac{${l} ${plus ? "+" : "-"} ${m < 0 ? `(${half(m)})` : half(m)} + \\tfrac12}{${2 * l + 1}} = ${sh(P)}$。`,
      ),
      check: t(
        `The spin-up part has $m_l = m_j - \\tfrac12 = ${half(m - 0.5)}$, which must lie within $\\pm${l}$; $P$ lies between $0$ and $1$. ✓`,
        `自旋向上部分的 $m_l = m_j - \\tfrac12 = ${half(m - 0.5)}$，必须在 $\\pm${l}$ 之内；$P$ 介于 $0$ 与 $1$ 之间。✓`,
      ),
    };
  },
);

/** additionOfAngularMomenta is the topic of combining two angular momenta: allowed j, J₁·J₂ and simple Clebsch–Gordan coefficients. */
export const additionOfAngularMomenta: TopicDef = {
  id: "addition-of-angular-momenta",
  title: t("The Addition of Angular Momenta", "角动量的合成"),
  summary: t(
    "Find the allowed totals j from |j₁ − j₂| to j₁ + j₂, the value of ⟨J₁·J₂⟩ in each, and the spin probabilities of a state of l and spin ½ from Clebsch–Gordan coefficients.",
    "求允许的总量 j（从 |j₁ − j₂| 到 j₁ + j₂），每个 j 中 ⟨J₁·J₂⟩ 的值，以及由克莱布什-戈尔丹系数得到的 l 与自旋 ½ 合成态的自旋概率。",
  ),
  strand: "modern",
  prerequisites: ["orbital-angular-momentum", "spin-one-half-and-pauli-matrices"],
  encompasses: [],
  intro: t(
    `An electron in an atom has both orbital and spin angular momentum, and two electrons have two spins. What matters is often not each part but their total.

Quantum vectors do not add like arrows: the total takes only certain values, and a state of definite total is a mixture of states of definite parts.

In this lesson we add angular momenta.`,
    `原子中的电子既有轨道角动量又有自旋角动量，两个电子有两个自旋。重要的往往不是各部分，而是它们的总和。

量子矢量不像箭头那样相加：总量只能取某些值，总量确定的态是各部分确定的态的混合。

这节课把角动量合成起来。`,
  ),
  knowledgePoints: [countKP, dotKP, cgKP],
};

// Spin precession in a magnetic field

const larmorCases: readonly { B: number; electron: boolean }[] = [
  { B: 1, electron: true },
  { B: 1.5, electron: false },
  { B: 0.35, electron: true },
  { B: 3, electron: false },
  { B: 0.1, electron: true },
  { B: 7, electron: false },
  { B: 0.05, electron: true },
  { B: 9.4, electron: false },
  { B: 2, electron: true },
  { B: 0.5, electron: false },
  { B: 0.01, electron: true },
  { B: 11.7, electron: false },
];

const larmorKP = quantityKP(
  "larmor-frequency",
  t("The Larmor frequency", "拉莫尔频率"),
  t(
    `A spin in a magnetic field $\\mathbf B = B\\hat z$ has $H = -\\gamma B S_z$, where $\\gamma$ is its **gyromagnetic ratio**. The two energies $\\mp\\tfrac12\\gamma B\\hbar$ differ by $\\hbar\\gamma B$, and $\\langle\\mathbf S\\rangle$ precesses about $\\mathbf B$ at the **Larmor frequency**

$$\\omega = \\gamma B, \\qquad f = \\frac{\\gamma B}{2\\pi}.$$

For the electron $f/B = 28.0\\ \\mathrm{GHz/T}$ (electron spin resonance); for the proton $f/B = 42.58\\ \\mathrm{MHz/T}$ (magnetic resonance imaging).

> **Watch out.** $\\omega$ in $\\mathrm{rad/s}$ is $2\\pi$ times $f$ in $\\mathrm{Hz}$; the figures $28.0$ and $42.58$ are already frequencies $f$.`,
    `磁场 $\\mathbf B = B\\hat z$ 中的自旋有 $H = -\\gamma B S_z$，$\\gamma$ 是它的**旋磁比**。两个能量 $\\mp\\tfrac12\\gamma B\\hbar$ 相差 $\\hbar\\gamma B$，$\\langle\\mathbf S\\rangle$ 以**拉莫尔频率**绕 $\\mathbf B$ 进动：

$$\\omega = \\gamma B, \\qquad f = \\frac{\\gamma B}{2\\pi}。$$

电子的 $f/B = 28.0\\ \\mathrm{GHz/T}$（电子自旋共振）；质子的 $f/B = 42.58\\ \\mathrm{MHz/T}$（磁共振成像）。

> **注意。** 以 $\\mathrm{rad/s}$ 为单位的 $\\omega$ 是以 $\\mathrm{Hz}$ 为单位的 $f$ 的 $2\\pi$ 倍；$28.0$ 与 $42.58$ 已经是频率 $f$。`,
  ),
  larmorCases,
  ({ B, electron }) => {
    const k = electron ? 28.0 : 42.58;
    const unit = electron ? "GHz" : "MHz";
    const f = k * B;
    return {
      prompt: t(
        `At what frequency $f$ does the spin of ${electron ? "an electron" : "a proton"} precess in a field of $${B}\\ \\mathrm{T}$? Take $f/B = ${electron ? "28.0\\ \\mathrm{GHz/T}" : "42.58\\ \\mathrm{MHz/T}"}$.`,
        `${electron ? "电子" : "质子"}的自旋在 $${B}\\ \\mathrm{T}$ 的磁场中以多大频率 $f$ 进动？取 $f/B = ${electron ? "28.0\\ \\mathrm{GHz/T}" : "42.58\\ \\mathrm{MHz/T}"}$。`,
      ),
      answer: f,
      unit,
      mistakes: [
        miss(2 * Math.PI * f, "That is ω in rad/s units; f is ω/2π.", "这是以 rad/s 计的 ω；f 是 ω/2π。"),
        miss(f / 2, "The splitting ħγB gives f directly; no extra ½.", "劈裂 ħγB 直接给出 f；没有额外的 ½。"),
        miss(f / (2 * Math.PI), "The constant is already a frequency per tesla.", "这个常数已经是每特斯拉的频率。"),
      ],
      reason: t(`$f = ${k} \\times ${B} = ${qv(f, unit)}$.`, `$f = ${k} \\times ${B} = ${qv(f, unit)}$。`),
      check: t(
        `A photon of this frequency has energy $hf = ${sh(H_EVFS * 1e-15 * f * (electron ? 1e9 : 1e6) * 1e6)}\\ \\mu\\mathrm{eV}$, the gap $\\hbar\\gamma B$ between the two spin states. ✓`,
        `这个频率的光子能量为 $hf = ${sh(H_EVFS * 1e-15 * f * (electron ? 1e9 : 1e6) * 1e6)}\\ \\mu\\mathrm{eV}$，即两个自旋态之间的能隙 $\\hbar\\gamma B$。✓`,
      ),
    };
  },
);

const flipCases: readonly { w: number; tt: number }[] = [
  { w: 1, tt: 1 },
  { w: 2, tt: 0.5 },
  { w: 0.5, tt: 3 },
  { w: 5, tt: 0.2 },
  { w: 3, tt: 0.4 },
  { w: 1.5, tt: 1.2 },
  { w: 10, tt: 0.05 },
  { w: 0.2, tt: 6 },
  { w: 4, tt: 0.6 },
  { w: 0.8, tt: 2.5 },
  { w: 6, tt: 0.3 },
  { w: 2.5, tt: 1 },
];

const flipKP = quantityKP(
  "probability-during-precession",
  t("A measurement during precession", "进动中的测量"),
  t(
    `Start a spin up along $x$, $\\chi(0) = \\tfrac{1}{\\sqrt2}(1, 1)$, in a field along $z$. The two components pick up opposite phases $e^{\\pm i\\omega t/2}$, so

$$\\chi(t) = \\frac{1}{\\sqrt2}\\begin{pmatrix}e^{i\\omega t/2}\\\\ e^{-i\\omega t/2}\\end{pmatrix}, \\qquad P(S_x = +\\tfrac\\hbar2) = \\cos^2\\frac{\\omega t}{2}.$$

The expectation value $\\langle S_x\\rangle = \\tfrac\\hbar2\\cos\\omega t$ turns round with the full angle $\\omega t$, while the probability uses the half angle.

> **Watch out.** Use $\\omega t/2$ in the probability, with $\\omega t$ in radians.`,
    `沿 $x$ 自旋向上的态 $\\chi(0) = \\tfrac{1}{\\sqrt2}(1, 1)$ 处于沿 $z$ 的磁场中。两个分量获得相反的相位 $e^{\\pm i\\omega t/2}$，所以

$$\\chi(t) = \\frac{1}{\\sqrt2}\\begin{pmatrix}e^{i\\omega t/2}\\\\ e^{-i\\omega t/2}\\end{pmatrix}, \\qquad P(S_x = +\\tfrac\\hbar2) = \\cos^2\\frac{\\omega t}{2}。$$

期望值 $\\langle S_x\\rangle = \\tfrac\\hbar2\\cos\\omega t$ 以整角 $\\omega t$ 转动，而概率用半角。

> **注意。** 概率中用 $\\omega t/2$，$\\omega t$ 以弧度计。`,
  ),
  flipCases,
  ({ w, tt }) => {
    const a = w * tt;
    const P = Math.cos(a / 2) ** 2;
    return {
      prompt: t(
        `A spin starts up along $x$ in a magnetic field along $z$, precessing at $\\omega = ${w}\\ \\mathrm{rad/ns}$. What is the probability of finding $S_x = +\\hbar/2$ at $t = ${tt}\\ \\mathrm{ns}$?`,
        `自旋开始时沿 $x$ 向上，处于沿 $z$ 的磁场中，以 $\\omega = ${w}\\ \\mathrm{rad/ns}$ 进动。在 $t = ${tt}\\ \\mathrm{ns}$ 时测得 $S_x = +\\hbar/2$ 的概率是多少？`,
      ),
      answer: P,
      unit: "",
      mistakes: [
        miss(Math.cos(a) ** 2, "The probability uses the half angle ωt/2.", "概率用半角 ωt/2。"),
        miss(Math.cos(a / 2), "Square the amplitude.", "要把振幅平方。"),
        miss(1 - P, "That is the probability of −ħ/2.", "这是得到 −ħ/2 的概率。"),
      ],
      reason: t(
        `$\\omega t = ${w} \\times ${tt} = ${sh(a)}\\ \\mathrm{rad}$, so $P = \\cos^2(${sh(a / 2)}) = ${sh(P)}$.`,
        `$\\omega t = ${w} \\times ${tt} = ${sh(a)}\\ \\mathrm{rad}$，所以 $P = \\cos^2(${sh(a / 2)}) = ${sh(P)}$。`,
      ),
      check: t(
        `$\\langle S_x\\rangle = \\tfrac\\hbar2(2P - 1) = \\tfrac\\hbar2\\cos(${sh(a)}) = ${sh(Math.cos(a) / 2)}\\hbar$, consistent. ✓`,
        `$\\langle S_x\\rangle = \\tfrac\\hbar2(2P - 1) = \\tfrac\\hbar2\\cos(${sh(a)}) = ${sh(Math.cos(a) / 2)}\\hbar$，一致。✓`,
      ),
    };
  },
);

const halfTurnCases: readonly { B: number; electron: boolean }[] = [
  { B: 0.1, electron: true },
  { B: 1, electron: false },
  { B: 1, electron: true },
  { B: 3, electron: false },
  { B: 0.01, electron: true },
  { B: 0.5, electron: false },
  { B: 0.35, electron: true },
  { B: 7, electron: false },
  { B: 0.05, electron: true },
  { B: 1.5, electron: false },
  { B: 2, electron: true },
  { B: 9.4, electron: false },
];

const halfTurnKP = quantityKP(
  "time-to-reverse-a-spin",
  t("The time to reverse a precessing spin", "进动自旋反向的时间"),
  t(
    `A spin that starts up along $x$ in a field along $z$ precesses at the Larmor frequency $f$. After half a turn,

$$t = \\frac{\\pi}{\\omega} = \\frac{1}{2f},$$

it points along $-x$, and a measurement of $S_x$ is certain to give $-\\hbar/2$. This is how a magnetic field flips the spin of an electron or a nucleus in resonance experiments.

> **Watch out.** Half a turn of $\\langle\\mathbf S\\rangle$ takes half a period, $1/2f$, not a full period $1/f$, and not the time $2\\pi/\\omega$ for the spinor's phase to return.`,
    `沿 $x$ 向上的自旋在沿 $z$ 的磁场中以拉莫尔频率 $f$ 进动。转过半圈后，

$$t = \\frac{\\pi}{\\omega} = \\frac{1}{2f}，$$

它指向 $-x$，测量 $S_x$ 必定得到 $-\\hbar/2$。共振实验中，磁场正是这样翻转电子或原子核的自旋。

> **注意。** $\\langle\\mathbf S\\rangle$ 转半圈只需半个周期 $1/2f$，不是整个周期 $1/f$，也不是旋量相位复原所需的 $2\\pi/\\omega$。`,
  ),
  halfTurnCases,
  ({ B, electron }) => {
    const fHz = (electron ? 28.0e9 : 42.58e6) * B;
    const tns = 1e9 / (2 * fHz);
    return {
      prompt: t(
        `The spin of ${electron ? "an electron" : "a proton"} points along $+x$ in a field of $${B}\\ \\mathrm{T}$ along $z$. How long until it first points along $-x$? Take $f/B = ${electron ? "28.0\\ \\mathrm{GHz/T}" : "42.58\\ \\mathrm{MHz/T}"}$.`,
        `${electron ? "电子" : "质子"}的自旋指向 $+x$，处于沿 $z$ 的 $${B}\\ \\mathrm{T}$ 磁场中。经过多长时间它第一次指向 $-x$？取 $f/B = ${electron ? "28.0\\ \\mathrm{GHz/T}" : "42.58\\ \\mathrm{MHz/T}"}$。`,
      ),
      answer: tns,
      unit: "ns",
      mistakes: [
        miss(2 * tns, "That is a full period; reversing needs half a turn.", "这是一个完整周期；反向只需半圈。"),
        miss(tns / 2, "A quarter period turns it only to ±y.", "四分之一周期只使它转到 ±y。"),
        miss(tns / Math.PI, "t = π/ω = 1/2f: the frequency given is f, not ω.", "t = π/ω = 1/2f：所给的是 f，不是 ω。"),
      ],
      reason: t(
        `$f = ${electron ? "28.0" : "42.58"} \\times ${B} = ${qv(fHz, "Hz")}$, so $t = \\dfrac{1}{2f} = ${qv(tns, "ns")}$.`,
        `$f = ${electron ? "28.0" : "42.58"} \\times ${B} = ${qv(fHz, "Hz")}$，所以 $t = \\dfrac{1}{2f} = ${qv(tns, "ns")}$。`,
      ),
      check: t(
        `At this time $P(S_x = +\\tfrac\\hbar2) = \\cos^2(\\pi/2) = 0$: the spin is certainly reversed. ✓`,
        `此时 $P(S_x = +\\tfrac\\hbar2) = \\cos^2(\\pi/2) = 0$：自旋必定反向。✓`,
      ),
    };
  },
);

/** spinPrecessionInAMagneticField is the topic of Larmor precession of a spin in a uniform magnetic field. */
export const spinPrecessionInAMagneticField: TopicDef = {
  id: "spin-precession-in-a-magnetic-field",
  title: t("Spin Precession in a Magnetic Field", "磁场中的自旋进动"),
  summary: t(
    "Find the Larmor frequency f = γB/2π of an electron or proton, the probability cos²(ωt/2) of a spin measurement during precession, and the time 1/2f to reverse a spin.",
    "求电子或质子的拉莫尔频率 f = γB/2π，进动中自旋测量的概率 cos²(ωt/2)，以及自旋反向的时间 1/2f。",
  ),
  strand: "modern",
  prerequisites: ["spin-one-half-and-pauli-matrices"],
  encompasses: [],
  intro: t(
    `Put a spin in a magnetic field and it turns about the field like a top, at a frequency set only by the field and the particle.

Solving the Schrödinger equation for this two-state system shows the spinor's phases sliding apart and the spin's direction turning round. Magnetic resonance imaging and electron spin resonance both rest on it.

In this lesson we follow a spin precessing in a magnetic field.`,
    `把自旋放在磁场中，它就像陀螺一样绕磁场转动，频率只由磁场与粒子决定。

对这个二态系统解薛定谔方程，可以看到旋量的相位逐渐错开，自旋的方向随之转动。磁共振成像与电子自旋共振都以此为基础。

这节课追踪在磁场中进动的自旋。`,
  ),
  knowledgePoints: [larmorKP, flipKP, halfTurnKP],
};
