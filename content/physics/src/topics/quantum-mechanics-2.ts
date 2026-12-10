import type { Figure, KnowledgePointDef, Problem, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { Q } from "@ga/subject-math";
import { graph, qty, quantityProblem, show, toQ } from "@ga/subject-physics";
import type { Case, Category } from "./sound.ts";
import { classify, fromBank, withCheck } from "./sound.ts";

/** fig pairs an SVG with its alt text in both languages. */
const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });
/** num reads a floating-point result as an exact Q to eight significant figures, so that tiny and huge values survive. */
const num = (x: number): Q => toQ(String(Number(x.toPrecision(8))));
const sh = (x: number, digits = 3): string => show(num(x), digits);
const qv = (x: number, unit: string, digits = 3): string => qty(num(x), unit, digits);
const rad = (deg: number): number => (deg * Math.PI) / 180;

/** HB2M is ħ²/2mₑ for an electron, in eV·nm². */
const HB2M = 0.0380998;
/** BOX is the ground-state energy π²ħ²/2mₑL² of an electron in a box of width 1 nm, in eV. */
const BOX = Math.PI ** 2 * HB2M;
/** HBAR_EVFS is ħ in eV·fs. */
const HBAR_EVFS = 0.6582119569;
/** H_EVS is Planck's constant in eV·s. */
const H_EVS = 4.135667696e-15;
/** A0 is the Bohr radius in nm. */
const A0 = 0.0529177;
/** RY is the Rydberg energy in eV. */
const RY = 13.6057;
/** ALPHA is the fine-structure constant. */
const ALPHA = 1 / 137.036;
/** MUB is the Bohr magneton in meV/T. */
const MUB = 0.0578838;
/** KB is Boltzmann's constant in eV/K. */
const KB = 8.617333e-5;
/** C_NMFS is the speed of light in nm/fs. */
const C_NMFS = 299.792458;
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

/** Choice is one bank item whose answer and wrong options are sentences: [en, zh] for the answer, [en, zh, why en, why zh] for each wrong option. */
const choice = (
  q: Text,
  a: readonly [string, string],
  wrong: readonly (readonly [string, string, string, string])[],
  reasonEn: string,
  reasonZh: string,
) => ({
  q,
  a: t(a[0], a[1]),
  wrong: wrong.map(([en, zh, wEn, wZh]) => ({ text: t(en, zh), why: t(wEn, wZh) })),
  reason: t(reasonEn, reasonZh),
});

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
/** frac writes a ratio of whole numbers in lowest terms as LaTeX. */
const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const frac = (p: number, q: number): string => {
  const d = gcd(p, q);
  const [a, b] = [p / d, q / d];
  return b === 1 ? `${a}` : `${a < 0 ? "-" : ""}\\tfrac{${Math.abs(a)}}{${b}}`;
};
/** half writes a half-integer such as 3/2 as LaTeX, given twice its value. */
const half = (twice: number): string => frac(twice, 2);

// The hydrogen atom in full: radial wave functions

/** normalized scales a density so that it integrates to one between 0 and 60 a₀. */
const normalized = (f: (r: number) => number): ((r: number) => number) => {
  let s = 0;
  for (let i = 0; i < 6000; i++) s += f(i / 100) / 100;
  return (r) => f(r) / s;
};
const p3s = normalized((r) => r * r * (27 - 18 * r + 2 * r * r) ** 2 * Math.exp((-2 * r) / 3));
const p3p = normalized((r) => r ** 4 * (6 - r) ** 2 * Math.exp((-2 * r) / 3));
const p3d = normalized((r) => r ** 6 * Math.exp((-2 * r) / 3));

const radialFigure = fig(
  graph({ xMax: 25, xStep: 1, yMin: 0, yMax: 0.12, yStep: 0.02, xName: "r/a₀", yName: "P·a₀", xLabelEvery: 5, yLabelEvery: 2 }, [
    { kind: "line", points: sample(p3s, 25, 500), accent: true },
    { kind: "line", points: sample(p3p, 25, 500) },
    { kind: "line", points: sample(p3d, 25, 500), dashed: true },
    { kind: "label", at: [13.07, p3s(13.07)], text: "3s", dir: "ne" },
    { kind: "label", at: [3, p3p(3)], text: "3p", dir: "nw" },
    { kind: "label", at: [9, p3d(9)], text: "3d", dir: "n" },
  ]),
  "The radial probability densities of hydrogen for n = 3 against r in units of a₀. The 3s curve has three humps separated by two zeros, the 3p curve two humps separated by one zero, and the dashed 3d curve a single hump peaking at r = 9a₀. The outermost humps all lie near 10 to 13 a₀.",
  "氢原子 n = 3 各态的径向概率密度随 r（以 a₀ 为单位）的变化。3s 曲线有三个峰，被两个零点隔开；3p 曲线有两个峰，被一个零点隔开；虚线 3d 曲线只有一个峰，位于 r = 9a₀。最外面的峰都在 10a₀ 到 13a₀ 附近。",
);

const radialIntro = {
  en: `Writing $\\psi = R_{nl}(r)Y_l^m(\\theta, \\phi)$ and $u = rR$, the **radial equation** of hydrogen is a one-dimensional problem

$$-\\frac{\\hbar^2}{2m}\\frac{d^2u}{dr^2} + \\left[-\\frac{e^2}{4\\pi\\varepsilon_0 r} + \\frac{\\hbar^2}{2m}\\frac{l(l + 1)}{r^2}\\right]u = Eu,$$

with the centrifugal term pushing states of larger $l$ outwards. Its solutions are a polynomial times $e^{-r/na_0}$, and $P(r) = r^2|R_{nl}|^2$ is the probability density in $r$. For a nucleus of charge $Ze$, replace $a_0$ by $a_0/Z$.`,
  zh: `写 $\\psi = R_{nl}(r)Y_l^m(\\theta, \\phi)$ 并令 $u = rR$，氢原子的**径向方程**是一个一维问题

$$-\\frac{\\hbar^2}{2m}\\frac{d^2u}{dr^2} + \\left[-\\frac{e^2}{4\\pi\\varepsilon_0 r} + \\frac{\\hbar^2}{2m}\\frac{l(l + 1)}{r^2}\\right]u = Eu，$$

离心项把 $l$ 较大的态推向外侧。它的解是多项式乘以 $e^{-r/na_0}$，$P(r) = r^2|R_{nl}|^2$ 是 $r$ 的概率密度。核电荷为 $Ze$ 时，把 $a_0$ 换成 $a_0/Z$。`,
};

const meanRCases: readonly { n: number; l: number; Z: number }[] = [
  { n: 1, l: 0, Z: 1 },
  { n: 2, l: 0, Z: 1 },
  { n: 2, l: 1, Z: 1 },
  { n: 3, l: 0, Z: 1 },
  { n: 3, l: 2, Z: 1 },
  { n: 4, l: 3, Z: 1 },
  { n: 1, l: 0, Z: 2 },
  { n: 2, l: 1, Z: 2 },
  { n: 3, l: 1, Z: 1 },
  { n: 4, l: 0, Z: 1 },
  { n: 2, l: 0, Z: 3 },
  { n: 5, l: 4, Z: 1 },
];

const ionName = (Z: number, en: boolean): string =>
  Z === 1
    ? en
      ? "a hydrogen atom"
      : "氢原子"
    : Z === 2
      ? en
        ? "a $\\mathrm{He^+}$ ion"
        : "$\\mathrm{He^+}$ 离子"
      : en
        ? "a $\\mathrm{Li^{2+}}$ ion"
        : "$\\mathrm{Li^{2+}}$ 离子";

const meanRKP = quantityKP(
  "mean-radius-of-a-hydrogen-state",
  t("The mean radius of a hydrogen state", "氢原子态的平均半径"),
  t(
    `${radialIntro.en}

Averaging $r$ over $P(r)$ gives

$$\\langle r\\rangle = \\frac{a_0}{2Z}\\left[3n^2 - l(l + 1)\\right], \\qquad a_0 = 0.0529\\ \\mathrm{nm}.$$

It grows as $n^2$; for the same $n$, states of larger $l$ are a little more compact on average, though they have no inner humps.

{{figure 0}}

> **Watch out.** $\\langle r\\rangle$ is not the Bohr radius $n^2a_0$, nor the most probable radius: for the ground state $\\langle r\\rangle = 1.5a_0$ while $P(r)$ peaks at $a_0$.`,
    `${radialIntro.zh}

把 $r$ 对 $P(r)$ 求平均得

$$\\langle r\\rangle = \\frac{a_0}{2Z}\\left[3n^2 - l(l + 1)\\right], \\qquad a_0 = 0.0529\\ \\mathrm{nm}。$$

它按 $n^2$ 增大；$n$ 相同时，$l$ 较大的态平均来说略紧凑一些，不过它们没有内侧的峰。

{{figure 0}}

> **注意。** $\\langle r\\rangle$ 不是玻尔半径 $n^2a_0$，也不是最概然半径：基态 $\\langle r\\rangle = 1.5a_0$，而 $P(r)$ 的峰在 $a_0$。`,
  ),
  meanRCases,
  ({ n, l, Z }) => {
    const r = (A0 / (2 * Z)) * (3 * n * n - l * (l + 1));
    return {
      prompt: t(
        `Find $\\langle r\\rangle$ for the state $n = ${n}$, $l = ${l}$ of ${ionName(Z, true)}. Take $a_0 = 0.0529\\ \\mathrm{nm}$.`,
        `求${ionName(Z, false)}在 $n = ${n}$、$l = ${l}$ 态的 $\\langle r\\rangle$。取 $a_0 = 0.0529\\ \\mathrm{nm}$。`,
      ),
      answer: r,
      unit: "nm",
      mistakes: [
        miss((n * n * A0) / Z, "n²a₀ is the Bohr-model radius, not the quantum average.", "n²a₀ 是玻尔模型的半径，不是量子平均值。"),
        miss((1.5 * n * n * A0) / Z, "The term −l(l + 1) lowers the average for l > 0.", "l > 0 时 −l(l + 1) 一项使平均值变小。"),
        miss(
          ((A0 * Z) / 2) * (3 * n * n - l * (l + 1)),
          "A larger nuclear charge pulls the electron in: divide by Z.",
          "核电荷越大，电子被拉得越近：要除以 Z。",
        ),
      ],
      reason: t(
        `$\\langle r\\rangle = \\dfrac{a_0}{2Z}[3n^2 - l(l + 1)] = \\dfrac{0.0529}{${2 * Z}}(${3 * n * n} - ${l * (l + 1)}) = ${qv(r, "nm")}$.`,
        `$\\langle r\\rangle = \\dfrac{a_0}{2Z}[3n^2 - l(l + 1)] = \\dfrac{0.0529}{${2 * Z}}(${3 * n * n} - ${l * (l + 1)}) = ${qv(r, "nm")}$。`,
      ),
      check: t(
        `In units of $a_0/Z$ this is $${sh((3 * n * n - l * (l + 1)) / 2)}$, between $n^2 = ${n * n}$ and $1.5n^2 = ${sh(1.5 * n * n)}$, as it must be. ✓`,
        `以 $a_0/Z$ 为单位为 $${sh((3 * n * n - l * (l + 1)) / 2)}$，介于 $n^2 = ${n * n}$ 与 $1.5n^2 = ${sh(1.5 * n * n)}$ 之间，理应如此。✓`,
      ),
    };
  },
  [radialFigure],
);

const virialCases: readonly { n: number; Z: number; v: boolean }[] = [
  { n: 1, Z: 1, v: true },
  { n: 2, Z: 1, v: false },
  { n: 3, Z: 1, v: true },
  { n: 1, Z: 2, v: false },
  { n: 2, Z: 2, v: true },
  { n: 4, Z: 1, v: false },
  { n: 1, Z: 3, v: true },
  { n: 3, Z: 2, v: false },
  { n: 5, Z: 1, v: true },
  { n: 1, Z: 1, v: false },
  { n: 2, Z: 3, v: false },
  { n: 6, Z: 1, v: true },
];

const virialKP = quantityKP(
  "potential-and-kinetic-energy-in-hydrogen",
  t("The potential and kinetic energy of a hydrogen state", "氢原子态的势能与动能"),
  t(
    `${radialIntro.en}

The average of $1/r$ is simpler than that of $r$:

$$\\left\\langle \\frac1r\\right\\rangle = \\frac{Z}{n^2a_0},$$

so the mean potential energy is $\\langle V\\rangle = -\\dfrac{Ze^2}{4\\pi\\varepsilon_0}\\left\\langle\\dfrac1r\\right\\rangle = -\\dfrac{2Z^2(13.6\\ \\mathrm{eV})}{n^2} = 2E_n$. Since $E_n = \\langle T\\rangle + \\langle V\\rangle$, the kinetic energy is $\\langle T\\rangle = -E_n = +\\dfrac{13.6Z^2}{n^2}\\ \\mathrm{eV}$, as the **virial theorem** says for a $1/r$ potential.

> **Watch out.** $\\langle V\\rangle$ is twice the total energy, not equal to it; $\\langle T\\rangle$ is positive. Neither depends on $l$.`,
    `${radialIntro.zh}

$1/r$ 的平均值比 $r$ 的简单：

$$\\left\\langle \\frac1r\\right\\rangle = \\frac{Z}{n^2a_0}，$$

所以平均势能为 $\\langle V\\rangle = -\\dfrac{Ze^2}{4\\pi\\varepsilon_0}\\left\\langle\\dfrac1r\\right\\rangle = -\\dfrac{2Z^2(13.6\\ \\mathrm{eV})}{n^2} = 2E_n$。由于 $E_n = \\langle T\\rangle + \\langle V\\rangle$，动能为 $\\langle T\\rangle = -E_n = +\\dfrac{13.6Z^2}{n^2}\\ \\mathrm{eV}$，这正是 $1/r$ 势的**位力定理**。

> **注意。** $\\langle V\\rangle$ 是总能量的两倍，不等于总能量；$\\langle T\\rangle$ 是正的。两者都与 $l$ 无关。`,
  ),
  virialCases,
  ({ n, Z, v }) => {
    const E = (-RY * Z * Z) / (n * n);
    const x = v ? 2 * E : -E;
    const what = v
      ? ["the mean potential energy $\\langle V\\rangle$", "平均势能 $\\langle V\\rangle$"]
      : ["the mean kinetic energy $\\langle T\\rangle$", "平均动能 $\\langle T\\rangle$"];
    return {
      prompt: t(
        `Find ${what[0]} of the electron of ${ionName(Z, true)} in a state with $n = ${n}$. Take $13.6\\ \\mathrm{eV}$ for the Rydberg energy.`,
        `求${ionName(Z, false)}中处于 $n = ${n}$ 态的电子的${what[1]}。里德伯能量取 $13.6\\ \\mathrm{eV}$。`,
      ),
      answer: x,
      unit: "eV",
      mistakes: [
        miss(E, "That is the total energy Eₙ; ⟨V⟩ = 2Eₙ and ⟨T⟩ = −Eₙ.", "这是总能量 Eₙ；⟨V⟩ = 2Eₙ，⟨T⟩ = −Eₙ。"),
        miss(-x, "⟨V⟩ is negative and ⟨T⟩ positive.", "⟨V⟩ 为负，⟨T⟩ 为正。"),
        miss(v ? (2 * E) / Z : -E / Z, "The energies scale as Z², not Z.", "能量按 Z² 变化，不是 Z。"),
      ],
      reason: t(
        `$E_${n} = -13.6 \\times ${Z * Z}/${n * n} = ${qv(E, "eV")}$. By the virial theorem ${v ? `$\\langle V\\rangle = 2E_${n} = ${qv(x, "eV")}$` : `$\\langle T\\rangle = -E_${n} = ${qv(x, "eV")}$`}.`,
        `$E_${n} = -13.6 \\times ${Z * Z}/${n * n} = ${qv(E, "eV")}$。由位力定理，${v ? `$\\langle V\\rangle = 2E_${n} = ${qv(x, "eV")}$` : `$\\langle T\\rangle = -E_${n} = ${qv(x, "eV")}$`}。`,
      ),
      check: t(
        `$\\langle T\\rangle + \\langle V\\rangle = ${sh(-E)} + (${sh(2 * E)}) = ${sh(E)}\\ \\mathrm{eV} = E_${n}$. ✓`,
        `$\\langle T\\rangle + \\langle V\\rangle = ${sh(-E)} + (${sh(2 * E)}) = ${sh(E)}\\ \\mathrm{eV} = E_${n}$。✓`,
      ),
    };
  },
);

const nodeCases: readonly { n: number; l: number; total: boolean }[] = [
  { n: 3, l: 0, total: false },
  { n: 3, l: 1, total: false },
  { n: 4, l: 1, total: false },
  { n: 5, l: 2, total: false },
  { n: 4, l: 0, total: false },
  { n: 6, l: 3, total: false },
  { n: 3, l: 1, total: true },
  { n: 4, l: 2, total: true },
  { n: 5, l: 0, total: true },
  { n: 2, l: 0, total: false },
  { n: 6, l: 1, total: false },
  { n: 5, l: 4, total: true },
];

const letters = "spdfghi";

const nodeKP = quantityKP(
  "radial-nodes-of-hydrogen-states",
  t("Counting the nodes of hydrogen states", "数氢原子态的节点"),
  t(
    `${radialIntro.en}

The radial polynomial of $R_{nl}$ has degree $n - l - 1$, so $P(r)$ has

$$n - l - 1 \\ \\text{radial nodes}$$

(spheres where $P = 0$, not counting $r = 0$ and $r = \\infty$) and therefore $n - l$ humps. The angular part $Y_l^m$ adds $l$ nodal surfaces (planes or cones), so the total number of nodal surfaces is $n - 1$, as for the $n$th state of a one-dimensional well.

{{figure 0}}

> **Watch out.** The $l$ angular nodes are not in $P(r)$: a $3d$ state has no radial node at all, though it has two angular ones.`,
    `${radialIntro.zh}

$R_{nl}$ 的径向多项式次数为 $n - l - 1$，所以 $P(r)$ 有

$$n - l - 1 \\ \\text{个径向节点}$$

（$P = 0$ 的球面，不算 $r = 0$ 与 $r = \\infty$），因此有 $n - l$ 个峰。角向部分 $Y_l^m$ 再贡献 $l$ 个节面（平面或锥面），所以节面总数为 $n - 1$，与一维势阱的第 $n$ 个态一样。

{{figure 0}}

> **注意。** $l$ 个角向节点不出现在 $P(r)$ 中：$3d$ 态没有任何径向节点，但有两个角向节点。`,
  ),
  nodeCases,
  ({ n, l, total }) => {
    const radial = n - l - 1;
    const x = total ? n - 1 : radial;
    const name = `${n}${letters[l]}`;
    return {
      prompt: total
        ? t(
            `How many nodal surfaces, radial and angular together, does a hydrogen ${name} wave function have?`,
            `氢原子 ${name} 波函数共有多少个节面（径向与角向合计）？`,
          )
        : t(
            `How many radial nodes does the radial probability density of a hydrogen ${name} state have?`,
            `氢原子 ${name} 态的径向概率密度有多少个径向节点？`,
          ),
      answer: x,
      unit: "",
      mistakes: total
        ? [
            miss(radial, "That counts only the radial nodes; add the l angular ones.", "这只数了径向节点；还要加上 l 个角向节点。"),
            miss(n, "The nth state has n − 1 nodes, as in a one-dimensional well.", "第 n 个态有 n − 1 个节点，和一维势阱一样。"),
          ]
        : [
            miss(n - 1, "n − 1 is the total; the l angular nodes are not radial.", "n − 1 是总数；l 个角向节点不是径向的。"),
            miss(n - l, "n − l is the number of humps; the nodes lie between them.", "n − l 是峰的个数；节点在峰之间。"),
            miss(l, "l counts the angular nodes, not the radial ones.", "l 数的是角向节点，不是径向节点。"),
          ],
      reason: total
        ? t(
            `${name} has $n = ${n}$, $l = ${l}$: $${radial}$ radial and $${l}$ angular nodes, $n - 1 = ${x}$ in all.`,
            `${name} 有 $n = ${n}$，$l = ${l}$：$${radial}$ 个径向节点与 $${l}$ 个角向节点，共 $n - 1 = ${x}$ 个。`,
          )
        : t(
            `${name} has $n = ${n}$, $l = ${l}$, so $n - l - 1 = ${radial}$ radial nodes.`,
            `${name} 有 $n = ${n}$，$l = ${l}$，所以有 $n - l - 1 = ${radial}$ 个径向节点。`,
          ),
      check: t(
        `$P(r)$ has $n - l = ${n - l}$ humps, and $${n - l}$ humps are separated by $${n - l - 1}$ zeros. ✓`,
        `$P(r)$ 有 $n - l = ${n - l}$ 个峰，$${n - l}$ 个峰之间隔着 $${n - l - 1}$ 个零点。✓`,
      ),
    };
  },
  [radialFigure],
);

/** hydrogenRadialWaveFunctions is the topic of the radial equation of hydrogen and the averages of its states. */
export const hydrogenRadialWaveFunctions: TopicDef = {
  id: "hydrogen-radial-wave-functions",
  title: t("Radial Wave Functions of Hydrogen", "氢原子的径向波函数"),
  summary: t(
    "Use the radial equation of hydrogen to find the mean radius ⟨r⟩ = (a₀/2Z)[3n² − l(l + 1)], the mean potential and kinetic energies from ⟨1/r⟩ and the virial theorem, and the number of radial nodes n − l − 1.",
    "用氢原子的径向方程求平均半径 ⟨r⟩ = (a₀/2Z)[3n² − l(l + 1)]，由 ⟨1/r⟩ 与位力定理求平均势能和动能，并数出径向节点数 n − l − 1。",
  ),
  strand: "modern",
  prerequisites: ["schrodinger-hydrogen-atom", "orbital-angular-momentum"],
  encompasses: [],
  intro: t(
    `Separating the Schrödinger equation of hydrogen in spherical coordinates leaves one equation in $r$ alone: a particle in one dimension with the Coulomb attraction and a centrifugal barrier.

Its solutions fix the size of each state, how its energy splits into kinetic and potential parts, and how many shells of zero probability it has.

In this lesson we work with the radial wave functions of hydrogen.`,
    `在球坐标中分离氢原子的薛定谔方程，剩下一个只含 $r$ 的方程：一个一维粒子，受库仑吸引，外加离心势垒。

它的解决定了每个态的大小、能量怎样分成动能与势能，以及它有几层概率为零的球壳。

这节课研究氢原子的径向波函数。`,
  ),
  knowledgePoints: [meanRKP, virialKP, nodeKP],
};

// Identical particles

const identicalIntro = {
  en: `Two **identical** particles cannot be told apart, so swapping them may change the wave function only by a sign:

$$\\psi(\\mathbf r_2, \\mathbf r_1) = \\pm\\psi(\\mathbf r_1, \\mathbf r_2).$$

**Bosons** (integer spin) take $+$, **fermions** (half-integer spin) take $-$. From one-particle states $\\psi_a, \\psi_b$,

$$\\psi_\\pm = \\frac{1}{\\sqrt2}\\left[\\psi_a(\\mathbf r_1)\\psi_b(\\mathbf r_2) \\pm \\psi_b(\\mathbf r_1)\\psi_a(\\mathbf r_2)\\right].$$

For fermions $\\psi_- = 0$ when $a = b$: the **Pauli exclusion principle**. With spin, it is the whole state, space times spin, that must be antisymmetric: a symmetric spatial part goes with the antisymmetric **singlet**, an antisymmetric spatial part with a symmetric **triplet**.`,
  zh: `两个**全同**粒子无法区分，所以交换它们只能使波函数改变一个符号：

$$\\psi(\\mathbf r_2, \\mathbf r_1) = \\pm\\psi(\\mathbf r_1, \\mathbf r_2)。$$

**玻色子**（整数自旋）取 $+$，**费米子**（半整数自旋）取 $-$。由单粒子态 $\\psi_a, \\psi_b$ 得

$$\\psi_\\pm = \\frac{1}{\\sqrt2}\\left[\\psi_a(\\mathbf r_1)\\psi_b(\\mathbf r_2) \\pm \\psi_b(\\mathbf r_1)\\psi_a(\\mathbf r_2)\\right]。$$

对费米子，当 $a = b$ 时 $\\psi_- = 0$：这就是**泡利不相容原理**。计入自旋后，必须反对称的是整个态（空间乘自旋）：对称的空间部分配反对称的**单态**，反对称的空间部分配对称的**三重态**。`,
};

type Kind = "spinless-boson" | "spinless-fermion" | "electron";
const fillCases: readonly { L: number; N: number; k: Kind }[] = [
  { L: 1, N: 2, k: "spinless-fermion" },
  { L: 1, N: 3, k: "electron" },
  { L: 0.5, N: 2, k: "spinless-boson" },
  { L: 2, N: 3, k: "spinless-fermion" },
  { L: 1, N: 4, k: "electron" },
  { L: 0.8, N: 3, k: "spinless-boson" },
  { L: 1.5, N: 5, k: "electron" },
  { L: 0.6, N: 2, k: "spinless-fermion" },
  { L: 2, N: 2, k: "electron" },
  { L: 1.2, N: 4, k: "spinless-fermion" },
  { L: 0.4, N: 3, k: "electron" },
  { L: 3, N: 4, k: "spinless-boson" },
];

/** fillLevels is the sum of n² over the lowest levels N particles fill, each level holding `per` of them. */
const fillLevels = (N: number, per: number): number => {
  let s = 0;
  for (let i = 0; i < N; i++) {
    const n = per === 0 ? 1 : Math.floor(i / per) + 1;
    s += n * n;
  }
  return s;
};

const kindName: Record<Kind, readonly [string, string]> = {
  "spinless-boson": ["identical spinless bosons", "全同的无自旋玻色子"],
  "spinless-fermion": ["identical spinless fermions", "全同的无自旋费米子"],
  electron: ["electrons (spin ½)", "电子（自旋 ½）"],
};

const fillKP = quantityKP(
  "identical-particles-in-a-box",
  t("Identical particles filling a box", "全同粒子填充势阱"),
  t(
    `${identicalIntro.en}

Non-interacting particles in an infinite well of width $L$ fill its levels $E_n = n^2E_1$, $E_1 = \\dfrac{\\pi^2\\hbar^2}{2mL^2}$, and the ground state of the whole system is the cheapest filling the symmetry allows:

- bosons may all sit in $n = 1$;
- spinless fermions take one each of $n = 1, 2, 3, \\ldots$;
- electrons take two per level, spin up and spin down.

> **Watch out.** The two spin states let two electrons share a spatial level, but never three: the third goes to $n = 2$.`,
    `${identicalIntro.zh}

无相互作用的粒子在宽 $L$ 的无限深势阱中填充能级 $E_n = n^2E_1$，$E_1 = \\dfrac{\\pi^2\\hbar^2}{2mL^2}$；整个系统的基态是对称性允许的最省能量的填法：

- 玻色子可以全部处在 $n = 1$；
- 无自旋费米子在 $n = 1, 2, 3, \\ldots$ 上各占一个；
- 电子每个能级占两个，自旋一上一下。

> **注意。** 两种自旋态让两个电子可以共享一个空间能级，但第三个绝不行：它要去 $n = 2$。`,
  ),
  fillCases,
  ({ L, N, k }) => {
    const E1 = BOX / (L * L);
    const per = k === "spinless-boson" ? 0 : k === "spinless-fermion" ? 1 : 2;
    const s = fillLevels(N, per);
    const E = s * E1;
    return {
      prompt: t(
        `${N} non-interacting ${kindName[k][0]} of the electron's mass are in an infinite well of width $${L}\\ \\mathrm{nm}$. Find the ground-state energy of the system. Take $E_1 = 0.376\\ \\mathrm{eV}$ for one particle in a $1\\ \\mathrm{nm}$ well.`,
        `${N} 个无相互作用、质量与电子相同的${kindName[k][1]}处在宽 $${L}\\ \\mathrm{nm}$ 的无限深势阱中。求系统的基态能量。一个粒子在 $1\\ \\mathrm{nm}$ 势阱中取 $E_1 = 0.376\\ \\mathrm{eV}$。`,
      ),
      answer: E,
      unit: "eV",
      mistakes: [
        miss(N * E1, "Only bosons may all share the lowest level.", "只有玻色子才能全部挤在最低能级。"),
        miss(fillLevels(N, 1) * E1, "Electrons have two spin states, so two may share each level.", "电子有两个自旋态，每个能级可容两个。"),
        miss(fillLevels(N, 2) * E1, "Spinless fermions cannot pair up: one per level.", "无自旋费米子不能成对：每个能级一个。"),
      ],
      reason: t(
        `$E_1 = 0.376/${L}^2 = ${qv(E1, "eV")}$. The filling gives $\\sum n^2 = ${s}$, so $E = ${s}E_1 = ${qv(E, "eV")}$.`,
        `$E_1 = 0.376/${L}^2 = ${qv(E1, "eV")}$。按填法 $\\sum n^2 = ${s}$，所以 $E = ${s}E_1 = ${qv(E, "eV")}$。`,
      ),
      check: t(
        `The answer is at least $N E_1 = ${sh(N * E1)}\\ \\mathrm{eV}$, reached only by bosons, and at most $\\sum_{n=1}^{${N}} n^2\\,E_1 = ${sh(fillLevels(N, 1) * E1)}\\ \\mathrm{eV}$ for spinless fermions. ✓`,
        `答案至少是 $N E_1 = ${sh(N * E1)}\\ \\mathrm{eV}$（只有玻色子能达到），至多是无自旋费米子的 $\\sum_{n=1}^{${N}} n^2\\,E_1 = ${sh(fillLevels(N, 1) * E1)}\\ \\mathrm{eV}$。✓`,
      ),
    };
  },
);

type Swap = "dist" | "sym" | "anti";
const exchangeCases: readonly { L: number; n: number; m: number; s: Swap }[] = [
  { L: 1, n: 1, m: 2, s: "sym" },
  { L: 1, n: 1, m: 2, s: "anti" },
  { L: 2, n: 1, m: 2, s: "dist" },
  { L: 0.5, n: 2, m: 3, s: "sym" },
  { L: 1.5, n: 2, m: 3, s: "anti" },
  { L: 1, n: 1, m: 4, s: "anti" },
  { L: 3, n: 1, m: 2, s: "anti" },
  { L: 2, n: 3, m: 4, s: "sym" },
  { L: 1, n: 2, m: 3, s: "dist" },
  { L: 0.8, n: 1, m: 4, s: "sym" },
  { L: 2.5, n: 1, m: 2, s: "sym" },
  { L: 1.2, n: 3, m: 4, s: "anti" },
];

/** boxX2 is ⟨x²⟩ of the nth state of a box of width 1. */
const boxX2 = (n: number): number => 1 / 3 - 1 / (2 * n * n * Math.PI ** 2);
/** boxXnm is ⟨n|x|m⟩ of a box of width 1, for n + m odd. */
const boxXnm = (n: number, m: number): number => (-8 * n * m) / (Math.PI ** 2 * (n * n - m * m) ** 2);

const swapName: Record<Swap, readonly [string, string]> = {
  dist: ["distinguishable particles", "可区分粒子"],
  sym: ["identical particles in the symmetric state", "处于对称态的全同粒子"],
  anti: ["identical particles in the antisymmetric state", "处于反对称态的全同粒子"],
};

const exchangeKP = quantityKP(
  "exchange-force-in-a-box",
  t("The exchange force", "交换力"),
  t(
    `${identicalIntro.en}

The symmetry changes how far apart the particles are. With one in $\\psi_a$ and one in $\\psi_b$,

$$\\langle(x_1 - x_2)^2\\rangle = \\langle x^2\\rangle_a + \\langle x^2\\rangle_b - 2\\langle x\\rangle_a\\langle x\\rangle_b \\mp 2|\\langle x\\rangle_{ab}|^2,$$

where $\\langle x\\rangle_{ab} = \\int\\psi_a^*\\,x\\,\\psi_b\\,dx$ and the last term is absent for distinguishable particles. Symmetric states ($-$) huddle together, antisymmetric ones ($+$) keep apart, as if a force acted: the **exchange force**. In a box of width $L$, $\\langle x\\rangle_n = \\dfrac L2$, $\\langle x^2\\rangle_n = L^2\\left(\\dfrac13 - \\dfrac{1}{2n^2\\pi^2}\\right)$ and $\\langle x\\rangle_{nm} = -\\dfrac{8nmL}{\\pi^2(n^2 - m^2)^2}$ when $n + m$ is odd.

> **Watch out.** There is no real force: the effect comes from the symmetry of the wave function alone, and it vanishes if $\\psi_a$ and $\\psi_b$ do not overlap.`,
    `${identicalIntro.zh}

对称性改变了粒子之间的距离。一个在 $\\psi_a$、一个在 $\\psi_b$ 时，

$$\\langle(x_1 - x_2)^2\\rangle = \\langle x^2\\rangle_a + \\langle x^2\\rangle_b - 2\\langle x\\rangle_a\\langle x\\rangle_b \\mp 2|\\langle x\\rangle_{ab}|^2，$$

其中 $\\langle x\\rangle_{ab} = \\int\\psi_a^*\\,x\\,\\psi_b\\,dx$；可区分粒子没有最后一项。对称态（取 $-$）彼此靠拢，反对称态（取 $+$）彼此远离，好像有力在起作用：这就是**交换力**。宽 $L$ 的势阱中，$\\langle x\\rangle_n = \\dfrac L2$，$\\langle x^2\\rangle_n = L^2\\left(\\dfrac13 - \\dfrac{1}{2n^2\\pi^2}\\right)$，当 $n + m$ 为奇数时 $\\langle x\\rangle_{nm} = -\\dfrac{8nmL}{\\pi^2(n^2 - m^2)^2}$。

> **注意。** 并没有真正的力：这一效应只来自波函数的对称性；若 $\\psi_a$ 与 $\\psi_b$ 不重叠，它就消失。`,
  ),
  exchangeCases,
  ({ L, n, m, s }) => {
    const dist = boxX2(n) + boxX2(m) - 0.5;
    const ex = 2 * boxXnm(n, m) ** 2;
    const d2 = s === "dist" ? dist : s === "sym" ? dist - ex : dist + ex;
    const d = L * Math.sqrt(d2);
    return {
      prompt: t(
        `Two ${swapName[s][0]} are in an infinite well of width $${L}\\ \\mathrm{nm}$, one in the state $n = ${n}$ and one in $n = ${m}$. Find their root-mean-square separation $\\sqrt{\\langle(x_1 - x_2)^2\\rangle}$.`,
        `两个${swapName[s][1]}处在宽 $${L}\\ \\mathrm{nm}$ 的无限深势阱中，一个在 $n = ${n}$ 态，一个在 $n = ${m}$ 态。求它们间距的方均根 $\\sqrt{\\langle(x_1 - x_2)^2\\rangle}$。`,
      ),
      answer: d,
      unit: "nm",
      mistakes: [
        miss(
          L * Math.sqrt(dist),
          "That ignores the exchange term, which is there for identical particles.",
          "这忽略了交换项，而全同粒子有这一项。",
        ),
        miss(
          L * Math.sqrt(s === "anti" ? dist - ex : dist + ex),
          "Symmetric states draw together (minus), antisymmetric ones keep apart (plus).",
          "对称态靠拢（取负），反对称态远离（取正）。",
        ),
        miss(L * L * d2, "That is ⟨(x₁ − x₂)²⟩ in nm²; take its square root.", "这是以 nm² 为单位的 ⟨(x₁ − x₂)²⟩；要开平方。"),
      ],
      reason: t(
        `In units of $L$: $\\langle x^2\\rangle_${n} + \\langle x^2\\rangle_${m} - 2(\\tfrac12)^2 = ${sh(boxX2(n), 4)} + ${sh(boxX2(m), 4)} - 0.5 = ${sh(dist, 4)}$${s === "dist" ? "" : `, and $2|\\langle x\\rangle_{${n}${m}}|^2 = 2(${sh(boxXnm(n, m), 4)})^2 = ${sh(ex, 4)}$ is ${s === "sym" ? "subtracted" : "added"}`}, giving $${sh(d2, 4)}L^2$. So the separation is $${sh(Math.sqrt(d2), 4)} \\times ${L} = ${qv(d, "nm")}$.`,
        `以 $L$ 为单位：$\\langle x^2\\rangle_${n} + \\langle x^2\\rangle_${m} - 2(\\tfrac12)^2 = ${sh(boxX2(n), 4)} + ${sh(boxX2(m), 4)} - 0.5 = ${sh(dist, 4)}$${s === "dist" ? "" : `，再${s === "sym" ? "减去" : "加上"} $2|\\langle x\\rangle_{${n}${m}}|^2 = 2(${sh(boxXnm(n, m), 4)})^2 = ${sh(ex, 4)}$`}，得 $${sh(d2, 4)}L^2$。所以间距为 $${sh(Math.sqrt(d2), 4)} \\times ${L} = ${qv(d, "nm")}$。`,
      ),
      check: t(
        `The separations for the symmetric, distinguishable and antisymmetric cases are $${sh(Math.sqrt(dist - ex), 3)}L$, $${sh(Math.sqrt(dist), 3)}L$ and $${sh(Math.sqrt(dist + ex), 3)}L$, in increasing order, all less than $L$. ✓`,
        `对称、可区分、反对称三种情形的间距依次为 $${sh(Math.sqrt(dist - ex), 3)}L$、$${sh(Math.sqrt(dist), 3)}L$、$${sh(Math.sqrt(dist + ex), 3)}L$，逐个增大，且都小于 $L$。✓`,
      ),
    };
  },
);

type Sym = "sym" | "anti";
const symCategories: Record<Sym, Category> = {
  sym: {
    name: t("Symmetric under exchange", "交换对称"),
    not: t("Swapping the labels 1 and 2 here flips the sign.", "这里交换标号 1 与 2 会使符号反转。"),
  },
  anti: {
    name: t("Antisymmetric under exchange", "交换反对称"),
    not: t("Swapping the labels 1 and 2 here leaves it unchanged.", "这里交换标号 1 与 2 后它不变。"),
  },
};
const symCases: readonly Case<Sym>[] = [
  {
    q: t("$\\psi_a(x_1)\\psi_b(x_2) + \\psi_b(x_1)\\psi_a(x_2)$", "$\\psi_a(x_1)\\psi_b(x_2) + \\psi_b(x_1)\\psi_a(x_2)$"),
    k: "sym",
    reason: t(
      "Swapping 1 and 2 exchanges the two terms: the sum is unchanged, so it is **symmetric**.",
      "交换 1 与 2 使两项互换：和不变，所以**对称**。",
    ),
  },
  {
    q: t("$\\psi_a(x_1)\\psi_b(x_2) - \\psi_b(x_1)\\psi_a(x_2)$", "$\\psi_a(x_1)\\psi_b(x_2) - \\psi_b(x_1)\\psi_a(x_2)$"),
    k: "anti",
    reason: t(
      "Swapping 1 and 2 exchanges the terms and so flips the sign: **antisymmetric**.",
      "交换 1 与 2 使两项互换，从而符号反转：**反对称**。",
    ),
  },
  {
    q: t(
      "The spin singlet $\\frac{1}{\\sqrt2}(\\uparrow\\downarrow - \\downarrow\\uparrow)$",
      "自旋单态 $\\frac{1}{\\sqrt2}(\\uparrow\\downarrow - \\downarrow\\uparrow)$",
    ),
    k: "anti",
    reason: t(
      "Swapping gives $\\downarrow\\uparrow - \\uparrow\\downarrow$, minus the original: **antisymmetric**.",
      "交换后得 $\\downarrow\\uparrow - \\uparrow\\downarrow$，是原来的负值：**反对称**。",
    ),
  },
  {
    q: t("The spin state $\\uparrow\\uparrow$", "自旋态 $\\uparrow\\uparrow$"),
    k: "sym",
    reason: t(
      "Both spins are the same, so swapping changes nothing: **symmetric**, a triplet state.",
      "两个自旋相同，交换不改变任何东西：**对称**，是三重态之一。",
    ),
  },
  {
    q: t(
      "The triplet state $\\frac{1}{\\sqrt2}(\\uparrow\\downarrow + \\downarrow\\uparrow)$",
      "三重态 $\\frac{1}{\\sqrt2}(\\uparrow\\downarrow + \\downarrow\\uparrow)$",
    ),
    k: "sym",
    reason: t("Swapping exchanges the two terms of a sum: **symmetric**.", "交换使和的两项互换：**对称**。"),
  },
  {
    q: t("The spatial part of two electrons in a spin triplet", "处于自旋三重态的两个电子的空间部分"),
    k: "anti",
    reason: t(
      "The whole state of electrons is antisymmetric and the triplet is symmetric, so the spatial part is **antisymmetric**.",
      "电子的整个态是反对称的，三重态是对称的，所以空间部分是**反对称**的。",
    ),
  },
  {
    q: t("The spatial part of the ground state of helium, both electrons in $1s$", "氦原子基态的空间部分，两个电子都在 $1s$"),
    k: "sym",
    reason: t(
      "$\\psi_{1s}(\\mathbf r_1)\\psi_{1s}(\\mathbf r_2)$ is unchanged by a swap: **symmetric**, so the spins form a singlet.",
      "$\\psi_{1s}(\\mathbf r_1)\\psi_{1s}(\\mathbf r_2)$ 交换后不变：**对称**，所以自旋组成单态。",
    ),
  },
  {
    q: t("The whole state, space and spin, of two electrons", "两个电子的整个态（空间与自旋）"),
    k: "anti",
    reason: t("Electrons are fermions: the whole state is **antisymmetric**.", "电子是费米子：整个态是**反对称**的。"),
  },
  {
    q: t("The whole state of two helium-4 atoms", "两个氦 4 原子的整个态"),
    k: "sym",
    reason: t(
      "A helium-4 atom has integer spin, $0$: it is a boson, so the state is **symmetric**.",
      "氦 4 原子的自旋为整数 $0$：它是玻色子，所以态是**对称**的。",
    ),
  },
  {
    q: t("The whole state of two photons", "两个光子的整个态"),
    k: "sym",
    reason: t("Photons have spin $1$: bosons, so **symmetric**.", "光子的自旋为 $1$：是玻色子，所以**对称**。"),
  },
  {
    q: t("$x_1 - x_2$, as a function of the two positions", "$x_1 - x_2$（作为两个位置的函数）"),
    k: "anti",
    reason: t("Swapping gives $x_2 - x_1 = -(x_1 - x_2)$: **antisymmetric**.", "交换后得 $x_2 - x_1 = -(x_1 - x_2)$：**反对称**。"),
  },
  {
    q: t("The whole state of two neutrons", "两个中子的整个态"),
    k: "anti",
    reason: t("Neutrons have spin $\\tfrac12$: fermions, so **antisymmetric**.", "中子的自旋为 $\\tfrac12$：是费米子，所以**反对称**。"),
  },
];

const symKP: KnowledgePointDef = {
  id: "symmetry-under-exchange",
  title: t("Symmetric and antisymmetric states", "对称态与反对称态"),
  explanation: t(
    `${identicalIntro.en}

To test a state, swap the labels $1 \\leftrightarrow 2$ everywhere and compare with the original. Whether the whole state must be symmetric or antisymmetric depends only on the spin of the particles; for a product of a spatial and a spin part, the two signs multiply.

> **Watch out.** Electrons in a symmetric spatial state are not bosons: their spin part is then antisymmetric, so the whole state is still antisymmetric.`,
    `${identicalIntro.zh}

检验一个态时，把各处的标号 $1 \\leftrightarrow 2$ 交换，再与原来比较。整个态必须对称还是反对称只取决于粒子的自旋；对于空间部分乘自旋部分的乘积，两个符号相乘。

> **注意。** 空间态对称的电子并不是玻色子：此时它们的自旋部分是反对称的，整个态仍是反对称的。`,
  ),
  generate: (rng) =>
    classify(rng, symCategories, symCases, t("Swap 1 and 2 and see whether the sign changes. ✓", "交换 1 与 2，看符号是否改变。✓")),
};

/** identicalParticlesAndExchange is the topic of identical bosons and fermions, the Pauli principle and the exchange force. */
export const identicalParticlesAndExchange: TopicDef = {
  id: "identical-particles-and-exchange",
  title: t("Identical Particles", "全同粒子"),
  summary: t(
    "Tell symmetric from antisymmetric states, fill a box with identical bosons, spinless fermions or electrons, and find how the exchange term draws symmetric states together and pushes antisymmetric ones apart.",
    "区分对称态与反对称态，用全同的玻色子、无自旋费米子或电子填充势阱，并求交换项怎样使对称态靠拢、反对称态远离。",
  ),
  strand: "modern",
  prerequisites: ["addition-of-angular-momenta", "pauli-principle-and-x-ray-spectra"],
  encompasses: [],
  intro: t(
    `Two electrons are perfectly alike: no experiment can say which is which. Quantum mechanics takes this literally, and it has striking consequences.

The wave function of identical particles must be symmetric or antisymmetric under exchange. From that single rule come the Pauli principle, the periodic table, and an apparent force between particles that do not interact at all.

In this lesson we work with identical particles.`,
    `两个电子完全一样：没有任何实验能分辨哪个是哪个。量子力学认真对待这一点，由此得出惊人的结论。

全同粒子的波函数在交换下必须对称或反对称。由这一条规则得出泡利原理、元素周期表，以及根本不相互作用的粒子之间的一种表观力。

这节课研究全同粒子。`,
  ),
  knowledgePoints: [fillKP, exchangeKP, symKP],
};

// The free electron gas

const gasIntro = {
  en: `In the **free electron gas** the valence electrons of a metal move freely in a box of volume $V$. Their states are plane waves with wave vectors on a grid of spacing $2\\pi/L$, two electrons (spin up and down) per point. $N$ electrons fill a sphere in $k$-space up to the **Fermi wave number**

$$k_F = (3\\pi^2 n)^{1/3}, \\qquad n = N/V,$$

and the highest occupied energy is the **Fermi energy**

$$E_F = \\frac{\\hbar^2k_F^2}{2m} = \\frac{\\hbar^2}{2m}(3\\pi^2n)^{2/3}.$$`,
  zh: `在**自由电子气**模型中，金属的价电子在体积为 $V$ 的盒中自由运动。它们的态是平面波，波矢落在间距为 $2\\pi/L$ 的格点上，每个格点容纳两个电子（自旋上与下）。$N$ 个电子在 $k$ 空间中填满一个球，半径为**费米波数**

$$k_F = (3\\pi^2 n)^{1/3}, \\qquad n = N/V，$$

占据的最高能量是**费米能**

$$E_F = \\frac{\\hbar^2k_F^2}{2m} = \\frac{\\hbar^2}{2m}(3\\pi^2n)^{2/3}。$$`,
};

const metals: readonly { en: string; zh: string; n: number }[] = [
  { en: "copper", zh: "铜", n: 84.7 },
  { en: "silver", zh: "银", n: 58.6 },
  { en: "gold", zh: "金", n: 59.0 },
  { en: "sodium", zh: "钠", n: 25.4 },
  { en: "potassium", zh: "钾", n: 14.0 },
  { en: "aluminium", zh: "铝", n: 181 },
  { en: "lithium", zh: "锂", n: 47.0 },
  { en: "magnesium", zh: "镁", n: 86.1 },
  { en: "zinc", zh: "锌", n: 132 },
  { en: "iron", zh: "铁", n: 170 },
  { en: "caesium", zh: "铯", n: 9.1 },
  { en: "rubidium", zh: "铷", n: 11.5 },
];

const fermiKP = quantityKP(
  "fermi-energy-of-a-metal",
  t("The Fermi energy of a metal", "金属的费米能"),
  t(
    `${gasIntro.en}

With $n$ in $\\mathrm{nm^{-3}}$ and $\\hbar^2/2m = 0.0381\\ \\mathrm{eV{\\cdot}nm^2}$, $E_F$ comes out in electronvolts: a few eV for ordinary metals.

> **Watch out.** The factor is $3\\pi^2$, not $6\\pi^2$: the spin's factor 2 is already in it. And the power is $\\tfrac23$, since $E \\propto k^2$ and $k_F \\propto n^{1/3}$.`,
    `${gasIntro.zh}

$n$ 以 $\\mathrm{nm^{-3}}$ 为单位、取 $\\hbar^2/2m = 0.0381\\ \\mathrm{eV{\\cdot}nm^2}$ 时，$E_F$ 以电子伏为单位：普通金属为几个 eV。

> **注意。** 因子是 $3\\pi^2$，不是 $6\\pi^2$：自旋的因子 2 已经包含在内。幂次是 $\\tfrac23$，因为 $E \\propto k^2$ 而 $k_F \\propto n^{1/3}$。`,
  ),
  metals,
  ({ en, zh, n }) => {
    const kF = Math.cbrt(3 * Math.PI ** 2 * n);
    const E = HB2M * kF * kF;
    return {
      prompt: withT(
        t(
          `The conduction electrons of ${en} have density $n = ${n}\\ \\mathrm{nm^{-3}}$. Find the Fermi energy in the free electron model.`,
          `${zh}的传导电子数密度为 $n = ${n}\\ \\mathrm{nm^{-3}}$。用自由电子模型求费米能。`,
        ),
        constants,
      ),
      answer: E,
      unit: "eV",
      mistakes: [
        miss(
          HB2M * Math.cbrt(6 * Math.PI ** 2 * n) ** 2,
          "3π² already counts both spins; 6π² counts them twice.",
          "3π² 已计入两种自旋；6π² 把它们算了两次。",
        ),
        miss(HB2M * Math.cbrt(Math.PI ** 2 * n) ** 2, "k_F = (3π²n)^(1/3): keep the 3.", "k_F = (3π²n)^(1/3)：要保留 3。"),
        miss(HB2M * kF, "E_F = (ħ²/2m)k_F²: square the Fermi wave number.", "E_F = (ħ²/2m)k_F²：费米波数要平方。"),
      ],
      reason: t(
        `$k_F = (3\\pi^2 \\times ${n})^{1/3} = ${qv(kF, "nm^-1")}$, so $E_F = 0.0381 \\times ${sh(kF)}^2 = ${qv(E, "eV")}$.`,
        `$k_F = (3\\pi^2 \\times ${n})^{1/3} = ${qv(kF, "nm^-1")}$，所以 $E_F = 0.0381 \\times ${sh(kF)}^2 = ${qv(E, "eV")}$。`,
      ),
      check: t(
        `Copper, with $n = 84.7\\ \\mathrm{nm^{-3}}$, has $E_F = 7.0\\ \\mathrm{eV}$; scaling as $n^{2/3}$ gives $7.0 \\times (${n}/84.7)^{2/3} = ${sh(7.03 * (n / 84.7) ** (2 / 3))}\\ \\mathrm{eV}$. ✓`,
        `铜的 $n = 84.7\\ \\mathrm{nm^{-3}}$，$E_F = 7.0\\ \\mathrm{eV}$；按 $n^{2/3}$ 换算得 $7.0 \\times (${n}/84.7)^{2/3} = ${sh(7.03 * (n / 84.7) ** (2 / 3))}\\ \\mathrm{eV}$。✓`,
      ),
    };
  },
);

const scaleCases: readonly { E: number; v: boolean }[] = [
  { E: 7.0, v: true },
  { E: 5.5, v: false },
  { E: 3.2, v: true },
  { E: 11.7, v: false },
  { E: 2.1, v: true },
  { E: 4.7, v: false },
  { E: 9.5, v: true },
  { E: 1.6, v: false },
  { E: 5.5, v: true },
  { E: 7.0, v: false },
  { E: 11.7, v: true },
  { E: 3.2, v: false },
];

const scaleKP = quantityKP(
  "fermi-velocity-and-fermi-temperature",
  t("The Fermi velocity and the Fermi temperature", "费米速度与费米温度"),
  t(
    `${gasIntro.en}

Two other measures of the same energy are the **Fermi velocity** and the **Fermi temperature**:

$$v_F = \\sqrt{\\frac{2E_F}{m}} = c\\sqrt{\\frac{2E_F}{mc^2}}, \\qquad T_F = \\frac{E_F}{k_B},$$

with $mc^2 = 511\\ \\mathrm{keV}$ and $k_B = 8.617 \\times 10^{-5}\\ \\mathrm{eV/K}$. $T_F$ is tens of thousands of kelvin, so at room temperature the gas is almost completely **degenerate**: only electrons within about $k_BT$ of $E_F$ can be excited.

> **Watch out.** Even at absolute zero the fastest electrons move at about $1\\%$ of the speed of light; $T_F$ is not the temperature of the metal.`,
    `${gasIntro.zh}

同一能量的另外两种量度是**费米速度**与**费米温度**：

$$v_F = \\sqrt{\\frac{2E_F}{m}} = c\\sqrt{\\frac{2E_F}{mc^2}}, \\qquad T_F = \\frac{E_F}{k_B}，$$

其中 $mc^2 = 511\\ \\mathrm{keV}$，$k_B = 8.617 \\times 10^{-5}\\ \\mathrm{eV/K}$。$T_F$ 有几万开，所以室温下电子气几乎完全**简并**：只有 $E_F$ 附近约 $k_BT$ 以内的电子能被激发。

> **注意。** 即使在绝对零度，最快的电子也以约 $1\\%$ 光速运动；$T_F$ 并不是金属的温度。`,
  ),
  scaleCases,
  ({ E, v }) => {
    const vF = C_KMS * Math.sqrt((2 * E) / MEC2);
    const TF = E / KB;
    return v
      ? {
          prompt: t(
            `A metal has Fermi energy $${E}\\ \\mathrm{eV}$. Find the Fermi velocity. Take $m_ec^2 = 511\\ \\mathrm{keV}$ and $c = 3.00 \\times 10^5\\ \\mathrm{km/s}$.`,
            `某金属的费米能为 $${E}\\ \\mathrm{eV}$。求费米速度。取 $m_ec^2 = 511\\ \\mathrm{keV}$，$c = 3.00 \\times 10^5\\ \\mathrm{km/s}$。`,
          ),
          answer: vF,
          unit: "km/s",
          mistakes: [
            miss(C_KMS * Math.sqrt(E / MEC2), "E = ½mv², so v = √(2E/m): keep the 2.", "E = ½mv²，所以 v = √(2E/m)：要保留 2。"),
            miss(C_KMS * ((2 * E) / MEC2), "Take the square root of 2E/mc².", "2E/mc² 要开平方。"),
          ],
          reason: t(
            `$v_F = c\\sqrt{2E_F/mc^2} = 3.00 \\times 10^5\\sqrt{2 \\times ${E}/511\\,000} = ${qv(vF, "km/s")}$.`,
            `$v_F = c\\sqrt{2E_F/mc^2} = 3.00 \\times 10^5\\sqrt{2 \\times ${E}/511\\,000} = ${qv(vF, "km/s")}$。`,
          ),
          check: t(
            `$v_F/c = ${sh(vF / C_KMS)}$, below a few per cent, so the non-relativistic formula is fair. ✓`,
            `$v_F/c = ${sh(vF / C_KMS)}$，不到百分之几，所以非相对论公式适用。✓`,
          ),
        }
      : {
          prompt: t(
            `A metal has Fermi energy $${E}\\ \\mathrm{eV}$. Find its Fermi temperature. Take $k_B = 8.617 \\times 10^{-5}\\ \\mathrm{eV/K}$.`,
            `某金属的费米能为 $${E}\\ \\mathrm{eV}$。求它的费米温度。取 $k_B = 8.617 \\times 10^{-5}\\ \\mathrm{eV/K}$。`,
          ),
          answer: TF,
          unit: "K",
          mistakes: [
            miss(
              (2 * E) / (3 * KB),
              "T_F is defined by E_F = k_BT_F, without the 3/2 of a classical gas.",
              "T_F 由 E_F = k_BT_F 定义，没有经典气体的 3/2。",
            ),
            miss(E * KB, "Divide by k_B, don't multiply.", "要除以 k_B，不是乘。"),
          ],
          reason: t(
            `$T_F = E_F/k_B = ${E}/(8.617 \\times 10^{-5}) = ${qv(TF, "K")}$.`,
            `$T_F = E_F/k_B = ${E}/(8.617 \\times 10^{-5}) = ${qv(TF, "K")}$。`,
          ),
          check: t(
            `Room temperature, $300\\ \\mathrm{K}$, is only $${sh((300 / TF) * 100, 2)}\\%$ of $T_F$: the gas is deeply degenerate. ✓`,
            `室温 $300\\ \\mathrm{K}$ 只有 $T_F$ 的 $${sh((300 / TF) * 100, 2)}\\%$：电子气高度简并。✓`,
          ),
        };
  },
);

const pressureCases: readonly { m: number; p: boolean }[] = [
  { m: 0, p: true },
  { m: 1, p: false },
  { m: 3, p: true },
  { m: 5, p: false },
  { m: 6, p: true },
  { m: 8, p: false },
  { m: 9, p: true },
  { m: 4, p: false },
  { m: 2, p: true },
  { m: 10, p: false },
  { m: 7, p: true },
  { m: 11, p: false },
];

const pressureKP = quantityKP(
  "energy-and-pressure-of-an-electron-gas",
  t("The energy and pressure of a degenerate electron gas", "简并电子气的能量与压强"),
  t(
    `${gasIntro.en}

Averaging over the filled sphere, where the number of states grows as $k^2\\,dk$, gives the mean energy per electron and, since $E_{\\text{tot}} \\propto V^{-2/3}$, the **degeneracy pressure**:

$$\\langle E\\rangle = \\frac35E_F, \\qquad P = -\\frac{\\partial E_{\\text{tot}}}{\\partial V} = \\frac25nE_F.$$

With $n$ in $\\mathrm{nm^{-3}}$ and $E_F$ in $\\mathrm{eV}$, $1\\ \\mathrm{eV/nm^3} = 0.1602\\ \\mathrm{GPa}$. This pressure, not thermal motion, keeps metals and white dwarfs from collapsing.

> **Watch out.** The mean energy is $\\tfrac35E_F$, not $\\tfrac12E_F$: most states lie near the surface of the sphere.`,
    `${gasIntro.zh}

在填满的球上取平均（态数按 $k^2\\,dk$ 增长），得到每个电子的平均能量；又因 $E_{\\text{总}} \\propto V^{-2/3}$，得到**简并压**：

$$\\langle E\\rangle = \\frac35E_F, \\qquad P = -\\frac{\\partial E_{\\text{总}}}{\\partial V} = \\frac25nE_F。$$

$n$ 以 $\\mathrm{nm^{-3}}$、$E_F$ 以 $\\mathrm{eV}$ 为单位时，$1\\ \\mathrm{eV/nm^3} = 0.1602\\ \\mathrm{GPa}$。使金属与白矮星不致坍缩的正是这个压强，而不是热运动。

> **注意。** 平均能量是 $\\tfrac35E_F$，不是 $\\tfrac12E_F$：大多数态位于球面附近。`,
  ),
  pressureCases,
  ({ m, p }) => {
    const metal = metals[m] ?? metals[0];
    const n = metal?.n ?? 84.7;
    const E = HB2M * Math.cbrt(3 * Math.PI ** 2 * n) ** 2;
    const Er = Number(E.toPrecision(3));
    const P = 0.4 * n * Er * 0.1602;
    return p
      ? {
          prompt: t(
            `The conduction electrons of ${metal?.en} have $n = ${n}\\ \\mathrm{nm^{-3}}$ and $E_F = ${Er}\\ \\mathrm{eV}$. Find their degeneracy pressure. Take $1\\ \\mathrm{eV/nm^3} = 0.1602\\ \\mathrm{GPa}$.`,
            `${metal?.zh}的传导电子 $n = ${n}\\ \\mathrm{nm^{-3}}$，$E_F = ${Er}\\ \\mathrm{eV}$。求它们的简并压。取 $1\\ \\mathrm{eV/nm^3} = 0.1602\\ \\mathrm{GPa}$。`,
          ),
          answer: P,
          unit: "GPa",
          mistakes: [
            miss(
              0.6 * n * Er * 0.1602,
              "3/5 E_F is the mean energy; the pressure is (2/3) of the energy density, (2/5)nE_F.",
              "3/5 E_F 是平均能量；压强是能量密度的 2/3，即 (2/5)nE_F。",
            ),
            miss(n * Er * 0.1602, "P = (2/5)nE_F, not nE_F.", "P = (2/5)nE_F，不是 nE_F。"),
          ],
          reason: t(
            `$P = \\tfrac25nE_F = 0.4 \\times ${n} \\times ${Er} = ${sh(0.4 * n * Er)}\\ \\mathrm{eV/nm^3} = ${qv(P, "GPa")}$.`,
            `$P = \\tfrac25nE_F = 0.4 \\times ${n} \\times ${Er} = ${sh(0.4 * n * Er)}\\ \\mathrm{eV/nm^3} = ${qv(P, "GPa")}$。`,
          ),
          check: t(
            `The energy density is $\\tfrac35nE_F$, and for a gas with $E \\propto V^{-2/3}$ the pressure is $\\tfrac23$ of it: $\\tfrac23 \\times \\tfrac35 = \\tfrac25$. ✓`,
            `能量密度为 $\\tfrac35nE_F$，对 $E \\propto V^{-2/3}$ 的气体，压强是它的 $\\tfrac23$：$\\tfrac23 \\times \\tfrac35 = \\tfrac25$。✓`,
          ),
        }
      : {
          prompt: t(
            `The conduction electrons of ${metal?.en} have Fermi energy $${Er}\\ \\mathrm{eV}$. Find their mean kinetic energy at absolute zero.`,
            `${metal?.zh}的传导电子费米能为 $${Er}\\ \\mathrm{eV}$。求绝对零度时它们的平均动能。`,
          ),
          answer: 0.6 * Er,
          unit: "eV",
          mistakes: [
            miss(
              0.5 * Er,
              "Most states lie near the Fermi surface, so the mean is 3/5, not 1/2.",
              "大多数态位于费米面附近，所以平均是 3/5，不是 1/2。",
            ),
            miss(Er, "E_F is the highest energy, not the mean.", "E_F 是最高能量，不是平均能量。"),
            miss(0.4 * Er, "2/5 appears in the pressure; the mean energy is 3/5 E_F.", "2/5 出现在压强中；平均能量是 3/5 E_F。"),
          ],
          reason: t(
            `$\\langle E\\rangle = \\dfrac{\\int_0^{k_F}E\\,k^2dk}{\\int_0^{k_F}k^2dk} = \\tfrac35E_F = 0.6 \\times ${Er} = ${qv(0.6 * Er, "eV")}$.`,
            `$\\langle E\\rangle = \\dfrac{\\int_0^{k_F}E\\,k^2dk}{\\int_0^{k_F}k^2dk} = \\tfrac35E_F = 0.6 \\times ${Er} = ${qv(0.6 * Er, "eV")}$。`,
          ),
          check: t(
            `With $E \\propto k^2$, $\\int k^4dk/\\int k^2dk = \\tfrac35k_F^2$. ✓`,
            `由 $E \\propto k^2$，$\\int k^4dk/\\int k^2dk = \\tfrac35k_F^2$。✓`,
          ),
        };
  },
);

/** freeElectronGasAndFermiEnergy is the topic of the free electron gas: the Fermi energy, velocity and temperature and the degeneracy pressure. */
export const freeElectronGasAndFermiEnergy: TopicDef = {
  id: "free-electron-gas-and-fermi-energy",
  title: t("The Free Electron Gas", "自由电子气"),
  summary: t(
    "Find the Fermi energy E_F = (ħ²/2m)(3π²n)^(2/3) of a metal, its Fermi velocity and temperature, the mean energy 3/5 E_F and the degeneracy pressure 2/5 nE_F.",
    "求金属的费米能 E_F = (ħ²/2m)(3π²n)^(2/3)、费米速度与费米温度、平均能量 3/5 E_F 以及简并压 2/5 nE_F。",
  ),
  strand: "modern",
  prerequisites: ["identical-particles-and-exchange"],
  encompasses: [],
  intro: t(
    `Put many electrons in a box and the Pauli principle stacks them up, two to a state, to energies far above the thermal scale.

This simple model of a metal explains why its electrons barely contribute to the heat capacity, why it resists compression, and why a star can be held up by electrons alone.

In this lesson we work with the free electron gas.`,
    `把许多电子放进一个盒子，泡利原理就把它们一个态两个地往上堆，堆到远高于热运动尺度的能量。

这个简单的金属模型解释了为什么电子对热容几乎没有贡献、为什么金属难以压缩，以及为什么一颗星可以单靠电子撑住。

这节课研究自由电子气。`,
  ),
  knowledgePoints: [fermiKP, scaleKP, pressureKP],
};

// Time-independent perturbation theory

const perturbIntro = {
  en: `When $H = H^0 + H'$ with $H'$ small and the states $\\psi_n^0$ of $H^0$ known, expand in powers of $H'$. For a **nondegenerate** level,

$$E_n^1 = \\langle\\psi_n^0|H'|\\psi_n^0\\rangle, \\qquad E_n^2 = \\sum_{m \\ne n}\\frac{|\\langle\\psi_m^0|H'|\\psi_n^0\\rangle|^2}{E_n^0 - E_m^0}.$$

The first-order shift is the perturbation averaged over the unperturbed state; the second order couples it to the others, pushing levels apart.`,
  zh: `当 $H = H^0 + H'$，$H'$ 很小且 $H^0$ 的态 $\\psi_n^0$ 已知时，按 $H'$ 的幂次展开。对**非简并**能级，

$$E_n^1 = \\langle\\psi_n^0|H'|\\psi_n^0\\rangle, \\qquad E_n^2 = \\sum_{m \\ne n}\\frac{|\\langle\\psi_m^0|H'|\\psi_n^0\\rangle|^2}{E_n^0 - E_m^0}。$$

一级修正是微扰在未微扰态上的平均；二级修正把它与其他态耦合起来，把能级推开。`,
};

const spikeCases: readonly { L: number; a: number; n: number; p: number; q: number }[] = [
  { L: 1, a: 0.01, n: 1, p: 1, q: 2 },
  { L: 1, a: 0.01, n: 2, p: 1, q: 4 },
  { L: 2, a: 0.02, n: 1, p: 1, q: 4 },
  { L: 0.5, a: 0.005, n: 3, p: 1, q: 2 },
  { L: 1, a: 0.02, n: 1, p: 1, q: 3 },
  { L: 1.5, a: 0.01, n: 2, p: 1, q: 3 },
  { L: 1, a: 0.005, n: 3, p: 1, q: 4 },
  { L: 2, a: 0.03, n: 2, p: 1, q: 6 },
  { L: 0.8, a: 0.01, n: 1, p: 1, q: 6 },
  { L: 1, a: 0.015, n: 4, p: 1, q: 8 },
  { L: 3, a: 0.05, n: 1, p: 1, q: 2 },
  { L: 1.2, a: 0.02, n: 3, p: 1, q: 6 },
];

const spikeKP = quantityKP(
  "first-order-energy-shift",
  t("The first-order energy shift", "一级能量修正"),
  t(
    `${perturbIntro.en}

For a particle in an infinite well of width $L$, $\\psi_n^0 = \\sqrt{2/L}\\,\\sin(n\\pi x/L)$. A small spike $H' = \\alpha\\,\\delta(x - a)$ simply samples $|\\psi_n^0|^2$ at $a$:

$$E_n^1 = \\alpha|\\psi_n^0(a)|^2 = \\frac{2\\alpha}{L}\\sin^2\\frac{n\\pi a}{L}.$$

> **Watch out.** If the spike sits at a node of $\\psi_n^0$, the first-order shift is zero, however strong the spike.`,
    `${perturbIntro.zh}

宽 $L$ 的无限深势阱中，$\\psi_n^0 = \\sqrt{2/L}\\,\\sin(n\\pi x/L)$。一个小尖峰 $H' = \\alpha\\,\\delta(x - a)$ 只是在 $a$ 处取 $|\\psi_n^0|^2$ 的值：

$$E_n^1 = \\alpha|\\psi_n^0(a)|^2 = \\frac{2\\alpha}{L}\\sin^2\\frac{n\\pi a}{L}。$$

> **注意。** 若尖峰位于 $\\psi_n^0$ 的节点上，一级修正为零，无论尖峰多强。`,
  ),
  spikeCases,
  ({ L, a, n, p, q }) => {
    const s2 = Math.sin((n * Math.PI * p) / q) ** 2;
    const E = ((2000 * a) / L) * s2;
    return {
      prompt: t(
        `A particle is in the state $n = ${n}$ of an infinite well of width $L = ${L}\\ \\mathrm{nm}$. A perturbation $H' = \\alpha\\,\\delta(x - a)$ with $\\alpha = ${a}\\ \\mathrm{eV{\\cdot}nm}$ is placed at $a = ${frac(p, q)}L$. Find the first-order energy shift.`,
        `粒子处于宽 $L = ${L}\\ \\mathrm{nm}$ 的无限深势阱的 $n = ${n}$ 态。在 $a = ${frac(p, q)}L$ 处加微扰 $H' = \\alpha\\,\\delta(x - a)$，$\\alpha = ${a}\\ \\mathrm{eV{\\cdot}nm}$。求一级能量修正。`,
      ),
      answer: E,
      unit: "meV",
      mistakes: [
        miss(
          (1000 * a * s2) / L,
          "|ψ|² = (2/L)sin²: keep the factor 2 from the normalization.",
          "|ψ|² = (2/L)sin²：要保留归一化带来的因子 2。",
        ),
        miss(
          (2000 * a) / L,
          "The shift samples sin²(nπa/L), which is 1 only at an antinode.",
          "修正取 sin²(nπa/L) 的值，只有在波腹处才等于 1。",
        ),
        miss(
          ((2000 * a) / L) * Math.abs(Math.sin((n * Math.PI * p) / q)),
          "The probability density is |ψ|², so the sine is squared.",
          "概率密度是 |ψ|²，所以正弦要平方。",
        ),
      ],
      reason: t(
        `$\\sin^2(${n}\\pi \\times ${frac(p, q)}) = ${sh(s2)}$, so $E_${n}^1 = \\dfrac{2 \\times ${a}}{${L}} \\times ${sh(s2)} = ${qv(E / 1000, "eV")} = ${qv(E, "meV")}$.`,
        `$\\sin^2(${n}\\pi \\times ${frac(p, q)}) = ${sh(s2)}$，所以 $E_${n}^1 = \\dfrac{2 \\times ${a}}{${L}} \\times ${sh(s2)} = ${qv(E / 1000, "eV")} = ${qv(E, "meV")}$。`,
      ),
      check: t(
        `The unperturbed energy is $E_${n}^0 = ${sh((BOX * n * n) / (L * L))}\\ \\mathrm{eV}$, far above the shift, so first order is a fair approximation. ✓`,
        `未微扰能量为 $E_${n}^0 = ${sh((BOX * n * n) / (L * L))}\\ \\mathrm{eV}$，远大于这个修正，所以一级近似是合理的。✓`,
      ),
    };
  },
);

const pairCases: readonly { D: number; W: number; low: boolean }[] = [
  { D: 20, W: 2, low: true },
  { D: 50, W: 5, low: false },
  { D: 100, W: 8, low: true },
  { D: 30, W: 3, low: false },
  { D: 40, W: 2, low: true },
  { D: 80, W: 10, low: false },
  { D: 25, W: 4, low: true },
  { D: 60, W: 6, low: false },
  { D: 15, W: 1.5, low: true },
  { D: 120, W: 9, low: false },
  { D: 70, W: 7, low: true },
  { D: 45, W: 3, low: false },
];

const pairKP = quantityKP(
  "second-order-energy-shift",
  t("The second-order energy shift", "二级能量修正"),
  t(
    `${perturbIntro.en}

For two levels $E_a^0 < E_b^0$ coupled only off the diagonal, $\\langle b|H'|a\\rangle = W$, the first order vanishes and the second order gives

$$E_a^2 = -\\frac{|W|^2}{E_b^0 - E_a^0}, \\qquad E_b^2 = +\\frac{|W|^2}{E_b^0 - E_a^0}.$$

The levels **repel**: the lower goes down, the upper goes up. The exact answer for this $2 \\times 2$ problem, $\\tfrac12(E_a^0 + E_b^0) \\pm \\tfrac12\\sqrt{(E_b^0 - E_a^0)^2 + 4|W|^2}$, agrees when $|W| \\ll E_b^0 - E_a^0$.

> **Watch out.** The second-order shift of the ground state is always negative, whatever the sign of $W$, since $|W|^2 > 0$ and every denominator is negative.`,
    `${perturbIntro.zh}

两个能级 $E_a^0 < E_b^0$ 只在非对角元上耦合，$\\langle b|H'|a\\rangle = W$，一级修正为零，二级修正为

$$E_a^2 = -\\frac{|W|^2}{E_b^0 - E_a^0}, \\qquad E_b^2 = +\\frac{|W|^2}{E_b^0 - E_a^0}。$$

能级相互**排斥**：下能级下移，上能级上移。这个 $2 \\times 2$ 问题的精确解 $\\tfrac12(E_a^0 + E_b^0) \\pm \\tfrac12\\sqrt{(E_b^0 - E_a^0)^2 + 4|W|^2}$ 在 $|W| \\ll E_b^0 - E_a^0$ 时与之一致。

> **注意。** 基态的二级修正总是负的，与 $W$ 的符号无关，因为 $|W|^2 > 0$ 而每个分母都是负的。`,
  ),
  pairCases,
  ({ D, W, low }) => {
    const s = (low ? -1 : 1) * ((W * W) / D);
    const exact = ((low ? -1 : 1) * (Math.sqrt(D * D + 4 * W * W) - D)) / 2;
    return {
      prompt: t(
        `Two levels are $${D}\\ \\mathrm{meV}$ apart. A perturbation couples them with $\\langle b|H'|a\\rangle = ${W}\\ \\mathrm{meV}$ and has no diagonal elements. Find the second-order shift of the ${low ? "lower" : "upper"} level.`,
        `两个能级相距 $${D}\\ \\mathrm{meV}$。微扰以 $\\langle b|H'|a\\rangle = ${W}\\ \\mathrm{meV}$ 耦合它们，没有对角元。求${low ? "下" : "上"}能级的二级修正。`,
      ),
      answer: s,
      unit: "meV",
      mistakes: [
        miss(
          -s,
          low ? "The lower level is pushed down: the shift is negative." : "The upper level is pushed up: the shift is positive.",
          low ? "下能级被推低：修正为负。" : "上能级被推高：修正为正。",
        ),
        miss((low ? -1 : 1) * W, "Square the matrix element and divide by the gap.", "矩阵元要平方，再除以能隙。"),
        miss(2 * s, "Each level moves by |W|²/ΔE; the gap grows by twice that.", "每个能级移动 |W|²/ΔE；能隙增大其两倍。"),
      ],
      reason: t(
        `$E^2 = ${low ? "-" : "+"}\\dfrac{|W|^2}{\\Delta E} = ${low ? "-" : "+"}\\dfrac{${W}^2}{${D}} = ${qv(s, "meV")}$.`,
        `$E^2 = ${low ? "-" : "+"}\\dfrac{|W|^2}{\\Delta E} = ${low ? "-" : "+"}\\dfrac{${W}^2}{${D}} = ${qv(s, "meV")}$。`,
      ),
      check: t(
        `The exact $2 \\times 2$ result shifts the level by $${sh(exact)}\\ \\mathrm{meV}$, close to it since $W/\\Delta E = ${sh(W / D)}$ is small. ✓`,
        `精确的 $2 \\times 2$ 结果使能级移动 $${sh(exact)}\\ \\mathrm{meV}$，与之接近，因为 $W/\\Delta E = ${sh(W / D)}$ 很小。✓`,
      ),
    };
  },
);

type Vanish = "zero" | "nonzero";
const vanishCategories: Record<Vanish, Category> = {
  zero: {
    name: t("The first-order shift is zero", "一级修正为零"),
    not: t(
      "Here the integrand ⟨ψ|H'|ψ⟩ is not odd, nor does ψ vanish where H' acts.",
      "这里被积函数 ⟨ψ|H'|ψ⟩ 不是奇函数，ψ 在 H' 作用处也不为零。",
    ),
  },
  nonzero: {
    name: t("The first-order shift is not zero", "一级修正不为零"),
    not: t(
      "Here ⟨ψ|H'|ψ⟩ vanishes, by symmetry or because ψ is zero where H' acts.",
      "这里 ⟨ψ|H'|ψ⟩ 为零，由于对称性或由于 ψ 在 H' 作用处为零。",
    ),
  },
};
const vanishCases: readonly Case<Vanish>[] = [
  {
    q: t("The ground state of a harmonic oscillator, perturbed by $H' = \\epsilon x$", "谐振子基态，微扰 $H' = \\epsilon x$"),
    k: "zero",
    reason: t(
      "$|\\psi_0|^2$ is even and $x$ is odd, so $\\langle x\\rangle = 0$: **zero**.",
      "$|\\psi_0|^2$ 是偶函数，$x$ 是奇函数，所以 $\\langle x\\rangle = 0$：**为零**。",
    ),
  },
  {
    q: t("The ground state of a harmonic oscillator, perturbed by $H' = \\epsilon x^2$", "谐振子基态，微扰 $H' = \\epsilon x^2$"),
    k: "nonzero",
    reason: t("$\\langle x^2\\rangle > 0$ in every state: **not zero**.", "任何态中都有 $\\langle x^2\\rangle > 0$：**不为零**。"),
  },
  {
    q: t("The ground state of hydrogen in a uniform electric field, $H' = eEz$", "氢原子基态处于均匀电场中，$H' = eEz$"),
    k: "zero",
    reason: t(
      "The $1s$ density is spherically symmetric, so $\\langle z\\rangle = 0$: **zero**. The shift starts at second order.",
      "$1s$ 的密度球对称，所以 $\\langle z\\rangle = 0$：**为零**。修正从二级开始。",
    ),
  },
  {
    q: t(
      "Any state of an infinite well, perturbed by a constant $H' = V_0$ across it",
      "无限深势阱的任一态，微扰是整个阱内的常数 $H' = V_0$",
    ),
    k: "nonzero",
    reason: t(
      "$\\langle V_0\\rangle = V_0$: every level rises by $V_0$, **not zero**.",
      "$\\langle V_0\\rangle = V_0$：每个能级都升高 $V_0$，**不为零**。",
    ),
  },
  {
    q: t(
      "The state $n = 2$ of an infinite well, perturbed by a spike $\\alpha\\delta(x - L/2)$ at its centre",
      "无限深势阱的 $n = 2$ 态，微扰是阱中心的尖峰 $\\alpha\\delta(x - L/2)$",
    ),
    k: "zero",
    reason: t(
      "$\\psi_2$ has a node at the centre, so $|\\psi_2(L/2)|^2 = 0$: **zero**.",
      "$\\psi_2$ 在中心有节点，所以 $|\\psi_2(L/2)|^2 = 0$：**为零**。",
    ),
  },
  {
    q: t(
      "The state $n = 1$ of an infinite well, perturbed by a spike $\\alpha\\delta(x - L/2)$ at its centre",
      "无限深势阱的 $n = 1$ 态，微扰是阱中心的尖峰 $\\alpha\\delta(x - L/2)$",
    ),
    k: "nonzero",
    reason: t(
      "$\\psi_1$ is largest at the centre: the shift is $2\\alpha/L$, **not zero**.",
      "$\\psi_1$ 在中心最大：修正为 $2\\alpha/L$，**不为零**。",
    ),
  },
  {
    q: t(
      "The first excited state of a harmonic oscillator, perturbed by $H' = \\lambda x^3$",
      "谐振子第一激发态，微扰 $H' = \\lambda x^3$",
    ),
    k: "zero",
    reason: t("$|\\psi_1|^2$ is even and $x^3$ is odd: **zero**.", "$|\\psi_1|^2$ 是偶函数，$x^3$ 是奇函数：**为零**。"),
  },
  {
    q: t("The ground state of a harmonic oscillator, perturbed by $H' = \\lambda x^4$", "谐振子基态，微扰 $H' = \\lambda x^4$"),
    k: "nonzero",
    reason: t("$x^4 \\ge 0$, so its average is positive: **not zero**.", "$x^4 \\ge 0$，平均值为正：**不为零**。"),
  },
  {
    q: t(
      "A spin in the state $|{\\uparrow}\\rangle$ along $z$, perturbed by $H' = \\epsilon\\sigma_x$",
      "沿 $z$ 处于 $|{\\uparrow}\\rangle$ 的自旋，微扰 $H' = \\epsilon\\sigma_x$",
    ),
    k: "zero",
    reason: t(
      "$\\sigma_x$ only flips the spin: $\\langle\\uparrow|\\sigma_x|\\uparrow\\rangle = 0$, **zero**.",
      "$\\sigma_x$ 只翻转自旋：$\\langle\\uparrow|\\sigma_x|\\uparrow\\rangle = 0$，**为零**。",
    ),
  },
  {
    q: t(
      "A spin in the state $|{\\uparrow}\\rangle$ along $z$, perturbed by $H' = \\epsilon\\sigma_z$",
      "沿 $z$ 处于 $|{\\uparrow}\\rangle$ 的自旋，微扰 $H' = \\epsilon\\sigma_z$",
    ),
    k: "nonzero",
    reason: t(
      "$\\langle\\uparrow|\\sigma_z|\\uparrow\\rangle = 1$: the shift is $\\epsilon$, **not zero**.",
      "$\\langle\\uparrow|\\sigma_z|\\uparrow\\rangle = 1$：修正为 $\\epsilon$，**不为零**。",
    ),
  },
  {
    q: t(
      "The ground state of hydrogen, perturbed by a small change of the nuclear charge, $H' = -\\delta Z\\,e^2/4\\pi\\varepsilon_0r$",
      "氢原子基态，微扰是核电荷的微小变化 $H' = -\\delta Z\\,e^2/4\\pi\\varepsilon_0r$",
    ),
    k: "nonzero",
    reason: t(
      "$\\langle 1/r\\rangle = 1/a_0 > 0$: the shift is $-2\\delta Z \\times 13.6\\ \\mathrm{eV}$, **not zero**.",
      "$\\langle 1/r\\rangle = 1/a_0 > 0$：修正为 $-2\\delta Z \\times 13.6\\ \\mathrm{eV}$，**不为零**。",
    ),
  },
  {
    q: t(
      "The ground state of an infinite well from $-L/2$ to $L/2$, perturbed by a tilt $H' = \\epsilon x$",
      "从 $-L/2$ 到 $L/2$ 的无限深势阱基态，微扰是倾斜 $H' = \\epsilon x$",
    ),
    k: "zero",
    reason: t("The density is symmetric about the centre and $x$ is odd: **zero**.", "密度关于中心对称，$x$ 是奇函数：**为零**。"),
  },
];

const vanishKP: KnowledgePointDef = {
  id: "when-the-first-order-shift-vanishes",
  title: t("When the first-order shift vanishes", "一级修正何时为零"),
  explanation: t(
    `${perturbIntro.en}

Often $E_n^1 = \\langle\\psi_n^0|H'|\\psi_n^0\\rangle$ is zero before any integral is done:

- **parity**: if $|\\psi_n^0|^2$ is even and $H'$ is odd (such as $x$, $x^3$, or $z$ for an atom in an electric field), the integrand is odd;
- **nodes**: a perturbation concentrated where $\\psi_n^0 = 0$ has no effect at first order;
- **off-diagonal operators**: $\\sigma_x$ or a raising operator only connects a state to others.

> **Watch out.** A zero first-order shift does not mean no shift: the second order is then the leading term, and for the ground state it is negative.`,
    `${perturbIntro.zh}

$E_n^1 = \\langle\\psi_n^0|H'|\\psi_n^0\\rangle$ 常常不用积分就知道为零：

- **宇称**：若 $|\\psi_n^0|^2$ 是偶函数而 $H'$ 是奇函数（如 $x$、$x^3$，或原子在电场中的 $z$），被积函数是奇函数；
- **节点**：集中在 $\\psi_n^0 = 0$ 处的微扰在一级没有效果；
- **非对角算符**：$\\sigma_x$ 或升算符只把一个态与其他态相连。

> **注意。** 一级修正为零不等于没有修正：此时二级修正是主项，对基态它是负的。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      vanishCategories,
      vanishCases,
      t(
        "Check the parity of |ψ|² times H', and whether ψ vanishes where H' acts. ✓",
        "检查 |ψ|² 乘 H' 的宇称，以及 ψ 在 H' 作用处是否为零。✓",
      ),
    ),
};

/** nondegeneratePerturbationTheory is the topic of first- and second-order time-independent perturbation theory. */
export const nondegeneratePerturbationTheory: TopicDef = {
  id: "nondegenerate-perturbation-theory",
  title: t("Nondegenerate Perturbation Theory", "非简并微扰论"),
  summary: t(
    "Find first-order energy shifts as averages ⟨ψ|H'|ψ⟩, second-order shifts |W|²/(Eₙ − Eₘ) that push levels apart, and tell by symmetry when the first order vanishes.",
    "把一级能量修正求为平均值 ⟨ψ|H'|ψ⟩，求使能级推开的二级修正 |W|²/(Eₙ − Eₘ)，并由对称性判断一级修正何时为零。",
  ),
  strand: "modern",
  prerequisites: ["dirac-notation-and-hilbert-space", "ladder-operators"],
  encompasses: [],
  intro: t(
    `Only a handful of potentials can be solved exactly. Real atoms and solids differ from them by small extra terms, and perturbation theory turns that smallness into a method.

Starting from an exact solution, it gives the energy corrections order by order: first the average of the extra term, then its mixing with other states.

In this lesson we work with nondegenerate perturbation theory.`,
    `能精确求解的势屈指可数。真实的原子与固体与它们只差一些小的附加项，微扰论把这种“小”变成一种方法。

从一个精确解出发，它逐级给出能量修正：先是附加项的平均值，再是它与其他态的混合。

这节课研究非简并微扰论。`,
  ),
  knowledgePoints: [spikeKP, pairKP, vanishKP],
};

// Degenerate perturbation theory

const degenIntro = {
  en: `If $\\psi_a^0$ and $\\psi_b^0$ share the energy $E^0$, the second-order formula divides by zero, and the perturbation picks out particular combinations, the **good states**. Within the level, form the matrix

$$W = \\begin{pmatrix} W_{aa} & W_{ab} \\\\ W_{ba} & W_{bb}\\end{pmatrix}, \\qquad W_{ij} = \\langle\\psi_i^0|H'|\\psi_j^0\\rangle.$$

Its eigenvalues are the first-order corrections and its eigenvectors the good states:

$$E_\\pm^1 = \\frac{W_{aa} + W_{bb}}{2} \\pm \\sqrt{\\left(\\frac{W_{aa} - W_{bb}}{2}\\right)^2 + |W_{ab}|^2}.$$

If some Hermitian $A$ commutes with both $H^0$ and $H'$ and has distinct eigenvalues within the level, its eigenstates are good states, and $W$ is already diagonal in them.`,
  zh: `若 $\\psi_a^0$ 与 $\\psi_b^0$ 有相同能量 $E^0$，二级公式就要除以零，微扰会挑出特定的组合，即**好态**。在这个能级内构造矩阵

$$W = \\begin{pmatrix} W_{aa} & W_{ab} \\\\ W_{ba} & W_{bb}\\end{pmatrix}, \\qquad W_{ij} = \\langle\\psi_i^0|H'|\\psi_j^0\\rangle。$$

它的本征值就是一级修正，本征矢就是好态：

$$E_\\pm^1 = \\frac{W_{aa} + W_{bb}}{2} \\pm \\sqrt{\\left(\\frac{W_{aa} - W_{bb}}{2}\\right)^2 + |W_{ab}|^2}。$$

若某个厄米算符 $A$ 与 $H^0$、$H'$ 都对易，且在该能级内有不同的本征值，那么它的本征态就是好态，$W$ 在其中已是对角的。`,
};

const splitCases: readonly { a: number; b: number; w: number; up: boolean }[] = [
  { a: 0, b: 0, w: 3, up: true },
  { a: 2, b: 0, w: 1, up: false },
  { a: 4, b: 2, w: 3, up: true },
  { a: 1, b: 1, w: 2, up: false },
  { a: 5, b: -1, w: 4, up: true },
  { a: 0, b: 6, w: 4, up: false },
  { a: -2, b: 2, w: 1.5, up: true },
  { a: 3, b: 3, w: 5, up: false },
  { a: 6, b: 0, w: 4, up: true },
  { a: 1, b: -3, w: 2, up: false },
  { a: 2, b: 8, w: 4, up: true },
  { a: 0, b: 0, w: 2.5, up: false },
];

const splitKP = quantityKP(
  "splitting-of-a-degenerate-level",
  t("The splitting of a degenerate level", "简并能级的分裂"),
  t(
    `${degenIntro.en}

> **Watch out.** Taking only the diagonal elements $W_{aa}$ and $W_{bb}$, as the nondegenerate formula would, is wrong whenever $W_{ab} \\ne 0$: the good states are mixtures.`,
    `${degenIntro.zh}

> **注意。** 只要 $W_{ab} \\ne 0$，像非简并公式那样只取对角元 $W_{aa}$ 与 $W_{bb}$ 就是错的：好态是混合态。`,
  ),
  splitCases,
  ({ a, b, w, up }) => {
    const mid = (a + b) / 2;
    const root = Math.sqrt(((a - b) / 2) ** 2 + w * w);
    const E = up ? mid + root : mid - root;
    return {
      prompt: t(
        `Within a doubly degenerate level, a perturbation has $W_{aa} = ${a}\\ \\mathrm{meV}$, $W_{bb} = ${b}\\ \\mathrm{meV}$ and $W_{ab} = W_{ba} = ${w}\\ \\mathrm{meV}$. Find the first-order correction of the ${up ? "upper" : "lower"} of the two split levels.`,
        `在一个二重简并能级内，微扰的 $W_{aa} = ${a}\\ \\mathrm{meV}$，$W_{bb} = ${b}\\ \\mathrm{meV}$，$W_{ab} = W_{ba} = ${w}\\ \\mathrm{meV}$。求分裂后${up ? "较高" : "较低"}能级的一级修正。`,
      ),
      answer: E,
      unit: "meV",
      mistakes: [
        miss(
          up ? Math.max(a, b) : Math.min(a, b),
          "The diagonal elements alone ignore the mixing by W_ab.",
          "只取对角元忽略了 W_ab 造成的混合。",
        ),
        miss(
          up ? mid + w : mid - w,
          "The root also contains the half-difference of the diagonal elements.",
          "根号中还有对角元之差的一半。",
        ),
        miss(
          up ? mid + Math.sqrt((a - b) ** 2 + w * w) : mid - Math.sqrt((a - b) ** 2 + w * w),
          "Inside the root it is ((W_aa − W_bb)/2)²: halve the difference.",
          "根号内是 ((W_aa − W_bb)/2)²：差要取一半。",
        ),
      ],
      reason: t(
        `$E_\\pm^1 = \\dfrac{${a} + (${b})}{2} \\pm \\sqrt{\\left(\\dfrac{${a} - (${b})}{2}\\right)^2 + ${w}^2} = ${sh(mid)} \\pm ${sh(root)}$, so the ${up ? "upper" : "lower"} level shifts by $${qv(E, "meV")}$.`,
        `$E_\\pm^1 = \\dfrac{${a} + (${b})}{2} \\pm \\sqrt{\\left(\\dfrac{${a} - (${b})}{2}\\right)^2 + ${w}^2} = ${sh(mid)} \\pm ${sh(root)}$，所以${up ? "较高" : "较低"}能级移动 $${qv(E, "meV")}$。`,
      ),
      check: t(
        `The two corrections sum to $${sh(2 * mid)} = W_{aa} + W_{bb}$ (the trace) and multiply to $${sh(mid * mid - root * root)} = W_{aa}W_{bb} - W_{ab}^2$ (the determinant). ✓`,
        `两个修正之和为 $${sh(2 * mid)} = W_{aa} + W_{bb}$（迹），之积为 $${sh(mid * mid - root * root)} = W_{aa}W_{bb} - W_{ab}^2$（行列式）。✓`,
      ),
    };
  },
);

const starkCases: readonly { F: number; split: boolean }[] = [
  { F: 1, split: false },
  { F: 2, split: true },
  { F: 5, split: false },
  { F: 10, split: true },
  { F: 20, split: false },
  { F: 0.5, split: true },
  { F: 3, split: false },
  { F: 8, split: true },
  { F: 15, split: false },
  { F: 50, split: true },
  { F: 25, split: false },
  { F: 4, split: true },
];

const starkKP = quantityKP(
  "linear-stark-effect",
  t("The linear Stark effect of hydrogen", "氢原子的线性斯塔克效应"),
  t(
    `${degenIntro.en}

The $n = 2$ level of hydrogen has four states, $\\psi_{200}$, $\\psi_{210}$, $\\psi_{211}$, $\\psi_{21,-1}$. A field $\\mathcal E$ along $z$ gives $H' = e\\mathcal Ez$, which commutes with $L_z$ and changes parity, so the only nonzero element is

$$W_{200,210} = -3ea_0\\mathcal E.$$

The good states $(\\psi_{200} \\pm \\psi_{210})/\\sqrt2$ shift by $\\mp 3ea_0\\mathcal E$; $\\psi_{21,\\pm1}$ do not move. With $a_0 = 0.0529\\ \\mathrm{nm}$ and $\\mathcal E$ in $\\mathrm{V/nm}$, $ea_0\\mathcal E$ is in electronvolts.

> **Watch out.** The shift is **linear** in $\\mathcal E$ only because of the degeneracy; the ground state, which is not degenerate, shifts only at second order. The two outer levels are $6ea_0\\mathcal E$ apart.`,
    `${degenIntro.zh}

氢原子 $n = 2$ 能级有四个态 $\\psi_{200}$、$\\psi_{210}$、$\\psi_{211}$、$\\psi_{21,-1}$。沿 $z$ 的电场 $\\mathcal E$ 给出 $H' = e\\mathcal Ez$，它与 $L_z$ 对易并改变宇称，所以唯一不为零的矩阵元是

$$W_{200,210} = -3ea_0\\mathcal E。$$

好态 $(\\psi_{200} \\pm \\psi_{210})/\\sqrt2$ 移动 $\\mp 3ea_0\\mathcal E$；$\\psi_{21,\\pm1}$ 不动。取 $a_0 = 0.0529\\ \\mathrm{nm}$，$\\mathcal E$ 以 $\\mathrm{V/nm}$ 为单位时，$ea_0\\mathcal E$ 以电子伏为单位。

> **注意。** 修正与 $\\mathcal E$ 成**线性**关系只是因为简并；不简并的基态只在二级才移动。最外两个能级相距 $6ea_0\\mathcal E$。`,
  ),
  starkCases,
  ({ F, split }) => {
    const s = 3 * A0 * F * 1e-3 * 1000;
    const x = split ? 2 * s : s;
    return {
      prompt: split
        ? t(
            `Hydrogen in its $n = 2$ level is placed in a field of $${F}\\ \\mathrm{MV/m}$. How far apart are the highest and the lowest of the levels it splits into? Take $a_0 = 0.0529\\ \\mathrm{nm}$.`,
            `处于 $n = 2$ 能级的氢原子放在 $${F}\\ \\mathrm{MV/m}$ 的电场中。分裂出的最高与最低能级相距多少？取 $a_0 = 0.0529\\ \\mathrm{nm}$。`,
          )
        : t(
            `Hydrogen in its $n = 2$ level is placed in a field of $${F}\\ \\mathrm{MV/m}$. By how much does the highest of the levels it splits into rise? Take $a_0 = 0.0529\\ \\mathrm{nm}$.`,
            `处于 $n = 2$ 能级的氢原子放在 $${F}\\ \\mathrm{MV/m}$ 的电场中。分裂出的最高能级升高多少？取 $a_0 = 0.0529\\ \\mathrm{nm}$。`,
          ),
      answer: x,
      unit: "meV",
      mistakes: [
        miss(x / 3, "The matrix element is 3ea₀ℰ, not ea₀ℰ.", "矩阵元是 3ea₀ℰ，不是 ea₀ℰ。"),
        miss(
          split ? s : 2 * s,
          split ? "The levels move by ±3ea₀ℰ, so they are 6ea₀ℰ apart." : "Each good state moves by 3ea₀ℰ; 6ea₀ℰ is the gap between them.",
          split ? "能级移动 ±3ea₀ℰ，所以相距 6ea₀ℰ。" : "每个好态移动 3ea₀ℰ；6ea₀ℰ 是它们之间的间隔。",
        ),
        miss(x * 1000, "1 MV/m is 10⁻³ V/nm.", "1 MV/m 等于 10⁻³ V/nm。"),
      ],
      reason: t(
        `$\\mathcal E = ${F}\\ \\mathrm{MV/m} = ${sh(F * 1e-3)}\\ \\mathrm{V/nm}$, so $3ea_0\\mathcal E = 3 \\times 0.0529 \\times ${sh(F * 1e-3)} = ${qv(s / 1000, "eV")} = ${qv(s, "meV")}$.${split ? ` The outer levels are $6ea_0\\mathcal E = ${qv(x, "meV")}$ apart.` : ""}`,
        `$\\mathcal E = ${F}\\ \\mathrm{MV/m} = ${sh(F * 1e-3)}\\ \\mathrm{V/nm}$，所以 $3ea_0\\mathcal E = 3 \\times 0.0529 \\times ${sh(F * 1e-3)} = ${qv(s / 1000, "eV")} = ${qv(s, "meV")}$。${split ? `最外两个能级相距 $6ea_0\\mathcal E = ${qv(x, "meV")}$。` : ""}`,
      ),
      check: t(
        `The shift is tiny beside the $10.2\\ \\mathrm{eV}$ between $n = 1$ and $n = 2$, so perturbation theory holds; doubling the field doubles it. ✓`,
        `这个移动与 $n = 1$ 和 $n = 2$ 之间的 $10.2\\ \\mathrm{eV}$ 相比极小，所以微扰论成立；电场加倍，它也加倍。✓`,
      ),
    };
  },
);

const goodBank = [
  choice(
    t(
      "A perturbation $H'$ commutes with $L_z$, whose values $m$ differ among the degenerate states. Which states are good states?",
      "微扰 $H'$ 与 $L_z$ 对易，而各简并态的 $m$ 值不同。哪些态是好态？",
    ),
    ["The eigenstates of $L_z$", "$L_z$ 的本征态"],
    [
      [
        "Any combination of the degenerate states",
        "简并态的任意组合",
        "Only combinations that diagonalize W are good; eigenstates of L_z do.",
        "只有使 W 对角化的组合才是好态；L_z 的本征态正是如此。",
      ],
      ["Only real wave functions", "只有实波函数", "Being real has nothing to do with diagonalizing W.", "是否为实函数与 W 是否对角无关。"],
      [
        "The states that make ⟨H'⟩ largest",
        "使 ⟨H'⟩ 最大的态",
        "Good states diagonalize W; they include the one of smallest ⟨H'⟩ too.",
        "好态使 W 对角化；其中也包括 ⟨H'⟩ 最小的那个。",
      ],
    ],
    "Since $[L_z, H'] = 0$, $H'$ cannot connect states of different $m$, so $W$ is diagonal in the eigenstates of $L_z$.",
    "由于 $[L_z, H'] = 0$，$H'$ 不能连接 $m$ 不同的态，所以 $W$ 在 $L_z$ 的本征态中是对角的。",
  ),
  choice(
    t(
      "Ignoring spin, how many of the four $n = 2$ states of hydrogen are shifted at first order by a uniform electric field?",
      "不计自旋，氢原子 $n = 2$ 的四个态中，有几个在均匀电场中发生一级移动？",
    ),
    ["$2$", "$2$"],
    [
      ["$4$", "$4$", "ψ₂₁,±₁ are not coupled to anything by ez and stay put.", "ψ₂₁,±₁ 与 ez 不耦合，保持不动。"],
      ["$0$", "$0$", "The degeneracy of 2s and 2p allows a linear shift.", "2s 与 2p 简并，所以可以有线性移动。"],
      [
        "$1$",
        "$1$",
        "The coupling of ψ₂₀₀ and ψ₂₁₀ moves both of their combinations, one up and one down.",
        "ψ₂₀₀ 与 ψ₂₁₀ 的耦合使两个组合都移动，一个上一个下。",
      ],
    ],
    "Only $\\psi_{200}$ and $\\psi_{210}$ are coupled; their two combinations move by $\\pm 3ea_0\\mathcal E$.",
    "只有 $\\psi_{200}$ 与 $\\psi_{210}$ 相耦合；它们的两个组合移动 $\\pm 3ea_0\\mathcal E$。",
  ),
  choice(
    t("In degenerate perturbation theory, the first-order corrections are…", "简并微扰论中，一级修正是……"),
    ["the eigenvalues of $W$, the matrix of $H'$ within the level", "$W$（$H'$ 在该能级内的矩阵）的本征值"],
    [
      [
        "the diagonal elements of $W$ in any basis",
        "$W$ 在任意基中的对角元",
        "Only in the basis of good states are the diagonal elements the corrections.",
        "只有在好态基中，对角元才是修正。",
      ],
      [
        "the off-diagonal elements of $W$",
        "$W$ 的非对角元",
        "Those mix the states; the corrections are the eigenvalues.",
        "它们使态混合；修正是本征值。",
      ],
      ["the trace of $W$", "$W$ 的迹", "The trace is the sum of all the corrections, not each one.", "迹是全部修正之和，不是每一个。"],
    ],
    "Diagonalizing $W$ gives the good states as eigenvectors and the corrections as eigenvalues.",
    "把 $W$ 对角化，本征矢给出好态，本征值给出修正。",
  ),
  choice(
    t("Why can't the nondegenerate formulas be used within a degenerate level?", "为什么非简并公式不能用于简并能级之内？"),
    ["Their second-order sum divides by $E_n^0 - E_m^0$, which is zero there", "它们的二级求和要除以 $E_n^0 - E_m^0$，而这在那里为零"],
    [
      [
        "The first-order formula gives a complex number",
        "一级公式给出复数",
        "⟨ψ|H'|ψ⟩ is real for Hermitian H'.",
        "对厄米的 H'，⟨ψ|H'|ψ⟩ 是实数。",
      ],
      ["Degenerate states cannot be normalized", "简并态无法归一化", "They normalize as usual.", "它们照常可以归一化。"],
      [
        "The perturbation is always too large",
        "微扰总是太大",
        "The perturbation may be small; the trouble is the zero denominator.",
        "微扰可以很小；麻烦在于分母为零。",
      ],
    ],
    "A zero denominator signals that the unperturbed states are not the right starting point: one must first pick the good states.",
    "分母为零说明未微扰态不是正确的出发点：必须先选出好态。",
  ),
  choice(
    t("Which quantum numbers label the good states for the fine structure of hydrogen?", "对氢原子的精细结构，好态用哪些量子数标记？"),
    ["$n, l, j, m_j$", "$n, l, j, m_j$"],
    [
      [
        "$n, l, m_l, m_s$",
        "$n, l, m_l, m_s$",
        "Spin–orbit coupling, L·S, does not commute with L_z or S_z separately.",
        "自旋–轨道耦合 L·S 与 L_z、S_z 分别都不对易。",
      ],
      ["$n, m_l$ only", "只有 $n, m_l$", "m_l is not conserved by L·S, and l and j are missing.", "L·S 不保持 m_l，而且缺了 l 和 j。"],
      ["$n$ and $s$ only", "只有 $n$ 与 $s$", "These do not separate the degenerate states.", "这些不能区分简并态。"],
    ],
    "$\\mathbf L\\cdot\\mathbf S$ commutes with $L^2$, $S^2$, $J^2$ and $J_z$, so the good states are labelled by $l$, $j$, $m_j$.",
    "$\\mathbf L\\cdot\\mathbf S$ 与 $L^2$、$S^2$、$J^2$、$J_z$ 对易，所以好态用 $l$、$j$、$m_j$ 标记。",
  ),
  choice(
    t(
      "In a strong magnetic field (the Paschen–Back regime), which quantum numbers label the good states?",
      "在强磁场中（帕邢–巴克区域），好态用哪些量子数标记？",
    ),
    ["$n, l, m_l, m_s$", "$n, l, m_l, m_s$"],
    [
      [
        "$n, l, j, m_j$",
        "$n, l, j, m_j$",
        "Those suit a weak field, where spin–orbit coupling dominates.",
        "这适用于弱场，那时自旋–轨道耦合占主导。",
      ],
      ["$n, j$ only", "只有 $n, j$", "The Zeeman term B(L_z + 2S_z) needs m_l and m_s.", "塞曼项 B(L_z + 2S_z) 需要 m_l 与 m_s。"],
      ["$n, l, j, m_l$", "$n, l, j, m_l$", "j and m_l are not good together.", "j 与 m_l 不能同时是好量子数。"],
    ],
    "A strong field makes $L_z + 2S_z$ the main perturbation, which is diagonal in $m_l$ and $m_s$.",
    "强场使 $L_z + 2S_z$ 成为主要微扰，它在 $m_l$ 与 $m_s$ 中是对角的。",
  ),
  choice(
    t("If $W$ happens to be diagonal in the unperturbed basis, then…", "如果 $W$ 恰好在未微扰基中是对角的，那么……"),
    ["the diagonal elements are the first-order corrections, as in the nondegenerate formula", "对角元就是一级修正，与非简并公式相同"],
    [
      ["the level does not split", "能级不分裂", "It splits unless the diagonal elements are equal.", "除非对角元相等，否则会分裂。"],
      ["degenerate theory gives no answer", "简并微扰论给不出答案", "It gives the diagonal elements directly.", "它直接给出对角元。"],
      ["all corrections are zero", "所有修正都为零", "The diagonal elements need not be zero.", "对角元不一定为零。"],
    ],
    "Then the unperturbed states are already the good states, and $E^1 = W_{ii}$.",
    "此时未微扰态就是好态，$E^1 = W_{ii}$。",
  ),
  choice(
    t(
      "A doubly degenerate level has $W_{aa} = W_{bb} = 0$ and $W_{ab} = w$. Its first-order corrections are…",
      "某二重简并能级 $W_{aa} = W_{bb} = 0$，$W_{ab} = w$。它的一级修正是……",
    ),
    ["$+w$ and $-w$", "$+w$ 与 $-w$"],
    [
      ["$0$ and $0$", "$0$ 与 $0$", "That reads only the diagonal elements.", "这只看了对角元。"],
      ["$+2w$ and $-2w$", "$+2w$ 与 $-2w$", "The eigenvalues of [[0, w], [w, 0]] are ±w.", "[[0, w], [w, 0]] 的本征值是 ±w。"],
      ["$+w$ only", "只有 $+w$", "A 2 × 2 matrix has two eigenvalues, here ±w.", "2 × 2 矩阵有两个本征值，这里是 ±w。"],
    ],
    "The eigenvalues of $\\begin{pmatrix}0 & w\\\\ w & 0\\end{pmatrix}$ are $\\pm w$, with good states $(\\psi_a \\pm \\psi_b)/\\sqrt2$.",
    "$\\begin{pmatrix}0 & w\\\\ w & 0\\end{pmatrix}$ 的本征值为 $\\pm w$，好态为 $(\\psi_a \\pm \\psi_b)/\\sqrt2$。",
  ),
  choice(
    t("After first order, some degeneracy survives when…", "一级之后，仍有简并残留的情况是……"),
    ["$W$ has a repeated eigenvalue", "$W$ 有重复的本征值"],
    [
      [
        "$W$ has a zero off-diagonal element",
        "$W$ 有一个为零的非对角元",
        "Zero off-diagonal elements still allow distinct eigenvalues.",
        "非对角元为零时本征值仍可以不同。",
      ],
      ["$H'$ is small", "$H'$ 很小", "The size of H' does not decide the degeneracy at first order.", "H' 的大小并不决定一级的简并。"],
      [
        "the level holds more than two states",
        "能级包含两个以上的态",
        "A larger level can split completely if all eigenvalues differ.",
        "若本征值互不相同，更大的能级也可以完全分裂。",
      ],
    ],
    "States sharing an eigenvalue of $W$ still share an energy; higher orders or other perturbations may split them later.",
    "共享 $W$ 某个本征值的态仍有相同能量；更高级或其他微扰可能在之后使它们分裂。",
  ),
  choice(
    t("In the Stark effect of the $n = 2$ level of hydrogen, the good states include…", "氢原子 $n = 2$ 能级的斯塔克效应中，好态包括……"),
    ["$(\\psi_{200} \\pm \\psi_{210})/\\sqrt2$", "$(\\psi_{200} \\pm \\psi_{210})/\\sqrt2$"],
    [
      [
        "$\\psi_{200}$ and $\\psi_{210}$ separately",
        "分别是 $\\psi_{200}$ 与 $\\psi_{210}$",
        "ez couples them, so W is not diagonal in them.",
        "ez 使它们耦合，所以 W 在其中不是对角的。",
      ],
      [
        "$(\\psi_{211} \\pm \\psi_{21,-1})/\\sqrt2$",
        "$(\\psi_{211} \\pm \\psi_{21,-1})/\\sqrt2$",
        "These are not coupled by ez; mixing them is harmless but not needed.",
        "它们不被 ez 耦合；混合它们无害但没有必要。",
      ],
      [
        "$(\\psi_{200} \\pm \\psi_{211})/\\sqrt2$",
        "$(\\psi_{200} \\pm \\psi_{211})/\\sqrt2$",
        "ez conserves m, so it cannot couple m = 0 to m = 1.",
        "ez 保持 m 不变，所以不能耦合 m = 0 与 m = 1。",
      ],
    ],
    "The only nonzero element of $W$ is between $\\psi_{200}$ and $\\psi_{210}$, so their sum and difference diagonalize it.",
    "$W$ 唯一不为零的元在 $\\psi_{200}$ 与 $\\psi_{210}$ 之间，所以它们的和与差使 $W$ 对角化。",
  ),
];

const goodKP: KnowledgePointDef = {
  id: "good-states",
  title: t("Good states", "好态"),
  explanation: t(
    `${degenIntro.en}

In practice one looks for a conserved quantity first: the fine structure conserves $J^2$ and $J_z$, a strong magnetic field conserves $L_z$ and $S_z$, and a field along $z$ conserves $L_z$. Only states sharing all such quantum numbers can mix.

> **Watch out.** The good states depend on the perturbation, not on the unperturbed problem: the same level has different good states in a weak and a strong magnetic field.`,
    `${degenIntro.zh}

实际中先找守恒量：精细结构保持 $J^2$ 与 $J_z$，强磁场保持 $L_z$ 与 $S_z$，沿 $z$ 的电场保持 $L_z$。只有这些量子数都相同的态才能混合。

> **注意。** 好态取决于微扰，而不取决于未微扰问题：同一个能级在弱磁场与强磁场中的好态不同。`,
  ),
  generate: (rng) => fromBank(rng, goodBank, t("Check that W is diagonal in the states chosen. ✓", "检查 W 在所选的态中是否对角。✓")),
};

/** degeneratePerturbationTheory is the topic of perturbation theory within a degenerate level: good states and the linear Stark effect. */
export const degeneratePerturbationTheory: TopicDef = {
  id: "degenerate-perturbation-theory",
  title: t("Degenerate Perturbation Theory", "简并微扰论"),
  summary: t(
    "Diagonalize the matrix W of a perturbation within a degenerate level to find how it splits, pick out the good states, and find the linear Stark splitting ±3ea₀ℰ of hydrogen's n = 2 level.",
    "在简并能级内把微扰矩阵 W 对角化，求能级怎样分裂，选出好态，并求氢原子 n = 2 能级的线性斯塔克分裂 ±3ea₀ℰ。",
  ),
  strand: "modern",
  prerequisites: ["nondegenerate-perturbation-theory", "schrodinger-equation-in-three-dimensions"],
  encompasses: [],
  intro: t(
    `When several states share an energy, a perturbation does not simply nudge each of them: it chooses its own combinations and splits them apart.

Finding those combinations means diagonalizing a small matrix. It explains why hydrogen's excited levels respond linearly to an electric field while its ground state barely notices.

In this lesson we work with degenerate perturbation theory.`,
    `当几个态共享一个能量时，微扰并不是简单地推动每一个态：它选出自己的组合，并把它们分开。

找出这些组合就是把一个小矩阵对角化。这解释了为什么氢原子的激发能级对电场有线性响应，而基态几乎无动于衷。

这节课研究简并微扰论。`,
  ),
  knowledgePoints: [splitKP, starkKP, goodKP],
};

// The fine structure of hydrogen

/** RA2 is the Rydberg energy times α², in meV. */
const RA2 = RY * ALPHA * ALPHA * 1000;

const fineIntro = {
  en: `Two corrections of relative size $\\alpha^2 \\approx 5 \\times 10^{-5}$ shift the Bohr levels $E_n = -13.6Z^2/n^2\\ \\mathrm{eV}$: the **relativistic** correction to the kinetic energy and the **spin–orbit** coupling $\\propto \\mathbf L\\cdot\\mathbf S$. Each depends on $l$, but their sum depends only on $n$ and $j$:

$$E_{\\text{fs}} = -\\frac{(13.6\\ \\mathrm{eV})Z^4\\alpha^2}{n^4}\\left(\\frac{n}{j + \\frac12} - \\frac34\\right), \\qquad 13.6\\ \\mathrm{eV} \\times \\alpha^2 = 0.725\\ \\mathrm{meV}.$$

Every level moves down, those of smaller $j$ the most, so a level $n$ splits into $n$ sublevels $j = \\tfrac12, \\tfrac32, \\ldots, n - \\tfrac12$.`,
  zh: `两种相对大小为 $\\alpha^2 \\approx 5 \\times 10^{-5}$ 的修正使玻尔能级 $E_n = -13.6Z^2/n^2\\ \\mathrm{eV}$ 移动：动能的**相对论**修正与**自旋–轨道**耦合 $\\propto \\mathbf L\\cdot\\mathbf S$。两者各自都与 $l$ 有关，但它们之和只取决于 $n$ 与 $j$：

$$E_{\\text{fs}} = -\\frac{(13.6\\ \\mathrm{eV})Z^4\\alpha^2}{n^4}\\left(\\frac{n}{j + \\frac12} - \\frac34\\right), \\qquad 13.6\\ \\mathrm{eV} \\times \\alpha^2 = 0.725\\ \\mathrm{meV}。$$

每个能级都下移，$j$ 越小下移越多，所以能级 $n$ 分裂成 $n$ 个子能级 $j = \\tfrac12, \\tfrac32, \\ldots, n - \\tfrac12$。`,
};

/** fineSvg draws the n = 2 level of hydrogen before and after the fine structure. */
const fineSvg = (): string => {
  const yB = 46;
  const yHi = 76;
  const yLo = 166;
  const parts = [
    svgOpen(340, 200),
    `<line x1="30" y1="${yB}" x2="120" y2="${yB}"/>`,
    svgText(75, yB - 10, "n = 2"),
    `<line x1="120" y1="${yB}" x2="180" y2="${yHi}" stroke-dasharray="4 3" stroke-width="1"/>`,
    `<line x1="120" y1="${yB}" x2="180" y2="${yLo}" stroke-dasharray="4 3" stroke-width="1"/>`,
    `<line x1="180" y1="${yHi}" x2="250" y2="${yHi}" stroke-width="2.5"/>`,
    `<line x1="180" y1="${yLo}" x2="250" y2="${yLo}" stroke-width="2.5"/>`,
    svgText(258, yHi + 5, "2p₃/₂", "start"),
    svgText(258, yLo + 5, "2s₁/₂, 2p₁/₂", "start"),
    `<line x1="215" y1="${yHi + 8}" x2="215" y2="${yLo - 8}" stroke-width="1"/>`,
    `<polygon points="215,${yHi + 2} 211,${yHi + 10} 219,${yHi + 10}" fill="currentColor" stroke="none"/>`,
    `<polygon points="215,${yLo - 2} 211,${yLo - 10} 219,${yLo - 10}" fill="currentColor" stroke="none"/>`,
    svgText(222, (yHi + yLo) / 2 + 4, "10.9 GHz", "start"),
    "</svg>",
  ];
  return parts.join("");
};

const fineFigure = fig(
  fineSvg(),
  "The n = 2 level of hydrogen on the left splits under the fine structure into two lines on the right: 2p₃/₂ a little below the Bohr level, and 2s₁/₂ together with 2p₁/₂ further below. An arrow between the two lines marks their separation, 10.9 GHz.",
  "左边是氢原子的 n = 2 能级，在精细结构下分裂成右边两条线：2p₃/₂ 略低于玻尔能级，2s₁/₂ 与 2p₁/₂ 一起更低。两线之间的箭头标出间隔 10.9 GHz。",
);

const levelName = (n: number, l: number, twoJ: number): string => `${n}${letters[l]}_{${half(twoJ)}}`;

const fsCases: readonly { n: number; j2: number; Z: number }[] = [
  { n: 1, j2: 1, Z: 1 },
  { n: 2, j2: 1, Z: 1 },
  { n: 2, j2: 3, Z: 1 },
  { n: 3, j2: 1, Z: 1 },
  { n: 3, j2: 3, Z: 1 },
  { n: 3, j2: 5, Z: 1 },
  { n: 1, j2: 1, Z: 2 },
  { n: 2, j2: 1, Z: 2 },
  { n: 2, j2: 3, Z: 2 },
  { n: 4, j2: 7, Z: 1 },
  { n: 4, j2: 1, Z: 1 },
  { n: 3, j2: 3, Z: 2 },
];

const fsKP = quantityKP(
  "fine-structure-shift",
  t("The fine-structure shift of a level", "能级的精细结构移动"),
  t(
    `${fineIntro.en}

For a hydrogen-like ion of nuclear charge $Z$ the shift grows as $Z^4$.

> **Watch out.** The formula needs $j$, not $l$: $2s_{1/2}$ and $2p_{1/2}$ have different $l$ but the same $j$, and the same shift.`,
    `${fineIntro.zh}

对核电荷为 $Z$ 的类氢离子，移动按 $Z^4$ 增大。

> **注意。** 公式要用 $j$，不是 $l$：$2s_{1/2}$ 与 $2p_{1/2}$ 的 $l$ 不同而 $j$ 相同，移动也相同。`,
  ),
  fsCases,
  ({ n, j2, Z }) => {
    const j = j2 / 2;
    const bracket = n / (j + 0.5) - 0.75;
    const E = -((RA2 * Z ** 4) / n ** 4) * bracket;
    const who = Z === 1 ? ["hydrogen", "氢原子"] : ["the $\\mathrm{He^+}$ ion", "$\\mathrm{He^+}$ 离子"];
    return {
      prompt: t(
        `Find the fine-structure shift of the level $n = ${n}$, $j = ${half(j2)}$ of ${who[0]}. Take $13.6\\ \\mathrm{eV} \\times \\alpha^2 = 0.725\\ \\mathrm{meV}$.`,
        `求${who[1]} $n = ${n}$、$j = ${half(j2)}$ 能级的精细结构移动。取 $13.6\\ \\mathrm{eV} \\times \\alpha^2 = 0.725\\ \\mathrm{meV}$。`,
      ),
      answer: E,
      unit: "meV",
      mistakes: [
        miss(-((RA2 * Z ** 4) / n ** 4) * (n / (j + 0.5)), "Keep the −3/4 in the bracket.", "括号中要保留 −3/4。"),
        miss(
          -((RA2 * Z ** 4) / n ** 2) * bracket,
          "The prefactor goes as 1/n⁴, the square of Eₙ.",
          "前面的因子按 1/n⁴ 变化，即 Eₙ 的平方。",
        ),
        miss(-((RA2 * Z ** 2) / n ** 4) * bracket, "The fine structure grows as Z⁴, not Z².", "精细结构按 Z⁴ 增大，不是 Z²。"),
        miss(-E, "Every level moves down: the shift is negative.", "每个能级都下移：移动为负。"),
      ],
      reason: t(
        `$\\dfrac{n}{j + \\frac12} - \\dfrac34 = \\dfrac{${n}}{${sh(j + 0.5)}} - 0.75 = ${sh(bracket)}$, so $E_{\\text{fs}} = -\\dfrac{0.725 \\times ${Z ** 4}}{${n ** 4}} \\times ${sh(bracket)} = ${qv(E, "meV")}$.`,
        `$\\dfrac{n}{j + \\frac12} - \\dfrac34 = \\dfrac{${n}}{${sh(j + 0.5)}} - 0.75 = ${sh(bracket)}$，所以 $E_{\\text{fs}} = -\\dfrac{0.725 \\times ${Z ** 4}}{${n ** 4}} \\times ${sh(bracket)} = ${qv(E, "meV")}$。`,
      ),
      check: t(
        `Relative to $|E_n| = ${sh((RY * Z * Z) / (n * n))}\\ \\mathrm{eV}$ the shift is $${sh(Math.abs(E) / 1000 / ((RY * Z * Z) / (n * n)))}$, of order $(Z\\alpha)^2 = ${sh((Z * ALPHA) ** 2)}$, as a fine structure should be. ✓`,
        `相对于 $|E_n| = ${sh((RY * Z * Z) / (n * n))}\\ \\mathrm{eV}$，移动为 $${sh(Math.abs(E) / 1000 / ((RY * Z * Z) / (n * n)))}$，与 $(Z\\alpha)^2 = ${sh((Z * ALPHA) ** 2)}$ 同量级，正是精细结构应有的大小。✓`,
      ),
    };
  },
);

const gapCases: readonly { n: number; a: number; b: number; Z: number }[] = [
  { n: 2, a: 1, b: 3, Z: 1 },
  { n: 3, a: 1, b: 3, Z: 1 },
  { n: 3, a: 3, b: 5, Z: 1 },
  { n: 3, a: 1, b: 5, Z: 1 },
  { n: 4, a: 1, b: 3, Z: 1 },
  { n: 4, a: 5, b: 7, Z: 1 },
  { n: 4, a: 3, b: 5, Z: 1 },
  { n: 2, a: 1, b: 3, Z: 2 },
  { n: 3, a: 1, b: 3, Z: 2 },
  { n: 4, a: 1, b: 7, Z: 1 },
  { n: 5, a: 1, b: 3, Z: 1 },
  { n: 3, a: 3, b: 5, Z: 2 },
];

const gapKP = quantityKP(
  "fine-structure-splitting",
  t("The fine-structure splitting as a frequency", "以频率表示的精细结构分裂"),
  t(
    `${fineIntro.en}

The difference between two sublevels $j_1 < j_2$ of the same $n$ is

$$\\Delta E = \\frac{(13.6\\ \\mathrm{eV})Z^4\\alpha^2}{n^3}\\left(\\frac{1}{j_1 + \\frac12} - \\frac{1}{j_2 + \\frac12}\\right),$$

the $-\\tfrac34$ cancelling. Spectroscopists quote it as a frequency $\\nu = \\Delta E/h$, with $h = 4.136 \\times 10^{-15}\\ \\mathrm{eV{\\cdot}s}$; for $n = 2$ of hydrogen it is $10.9\\ \\mathrm{GHz}$.

{{figure 0}}

> **Watch out.** The difference goes as $1/n^3$, not $1/n^4$: one power of $n$ cancels against the $n$ in the bracket.`,
    `${fineIntro.zh}

同一 $n$ 的两个子能级 $j_1 < j_2$ 之差为

$$\\Delta E = \\frac{(13.6\\ \\mathrm{eV})Z^4\\alpha^2}{n^3}\\left(\\frac{1}{j_1 + \\frac12} - \\frac{1}{j_2 + \\frac12}\\right)，$$

$-\\tfrac34$ 相消。光谱学家用频率 $\\nu = \\Delta E/h$ 表示它，$h = 4.136 \\times 10^{-15}\\ \\mathrm{eV{\\cdot}s}$；氢原子 $n = 2$ 的分裂为 $10.9\\ \\mathrm{GHz}$。

{{figure 0}}

> **注意。** 差值按 $1/n^3$ 变化，不是 $1/n^4$：括号中的 $n$ 抵消了一个 $n$ 的幂次。`,
  ),
  gapCases,
  ({ n, a, b, Z }) => {
    const bracket = 1 / (a / 2 + 0.5) - 1 / (b / 2 + 0.5);
    const dE = ((RA2 * Z ** 4) / n ** 3) * bracket;
    const nu = (dE / 1000 / H_EVS) * 1e-9;
    const who = Z === 1 ? ["hydrogen", "氢原子"] : ["the $\\mathrm{He^+}$ ion", "$\\mathrm{He^+}$ 离子"];
    return {
      prompt: t(
        `Find, as a frequency, the fine-structure splitting between the sublevels $j = ${half(a)}$ and $j = ${half(b)}$ of the level $n = ${n}$ of ${who[0]}. Take $13.6\\ \\mathrm{eV} \\times \\alpha^2 = 0.725\\ \\mathrm{meV}$ and $h = 4.136 \\times 10^{-15}\\ \\mathrm{eV{\\cdot}s}$.`,
        `以频率表示，求${who[1]} $n = ${n}$ 能级中子能级 $j = ${half(a)}$ 与 $j = ${half(b)}$ 之间的精细结构分裂。取 $13.6\\ \\mathrm{eV} \\times \\alpha^2 = 0.725\\ \\mathrm{meV}$，$h = 4.136 \\times 10^{-15}\\ \\mathrm{eV{\\cdot}s}$。`,
      ),
      answer: nu,
      unit: "GHz",
      mistakes: [
        miss(nu / n, "The splitting goes as 1/n³: one n of the 1/n⁴ cancels.", "分裂按 1/n³ 变化：1/n⁴ 中的一个 n 被抵消。"),
        miss(nu * 2 * Math.PI, "ν = ΔE/h; dividing by ħ gives the angular frequency.", "ν = ΔE/h；除以 ħ 得到的是角频率。"),
        miss(
          Z > 1 ? nu / Z ** 2 : (nu / bracket) * (2 / a - 2 / b),
          Z > 1 ? "The fine structure scales as Z⁴, not Z²." : "Use 1/(j + ½), not 1/j.",
          Z > 1 ? "精细结构按 Z⁴ 变化，不是 Z²。" : "要用 1/(j + ½)，不是 1/j。",
        ),
      ],
      reason: t(
        `$\\dfrac{1}{${sh(a / 2 + 0.5)}} - \\dfrac{1}{${sh(b / 2 + 0.5)}} = ${sh(bracket)}$, so $\\Delta E = \\dfrac{0.725 \\times ${Z ** 4}}{${n ** 3}} \\times ${sh(bracket)} = ${qv(dE, "meV")}$ and $\\nu = \\Delta E/h = ${qv(nu, "GHz")}$.`,
        `$\\dfrac{1}{${sh(a / 2 + 0.5)}} - \\dfrac{1}{${sh(b / 2 + 0.5)}} = ${sh(bracket)}$，所以 $\\Delta E = \\dfrac{0.725 \\times ${Z ** 4}}{${n ** 3}} \\times ${sh(bracket)} = ${qv(dE, "meV")}$，$\\nu = \\Delta E/h = ${qv(nu, "GHz")}$。`,
      ),
      check: t(
        `Scaling from hydrogen's $10.9\\ \\mathrm{GHz}$ for $n = 2$: $10.9 \\times ${Z ** 4} \\times (2/${n})^3 \\times ${sh(bracket)}/0.5 = ${sh(10.94 * Z ** 4 * (2 / n) ** 3 * (bracket / 0.5))}\\ \\mathrm{GHz}$. ✓`,
        `由氢原子 $n = 2$ 的 $10.9\\ \\mathrm{GHz}$ 换算：$10.9 \\times ${Z ** 4} \\times (2/${n})^3 \\times ${sh(bracket)}/0.5 = ${sh(10.94 * Z ** 4 * (2 / n) ** 3 * (bracket / 0.5))}\\ \\mathrm{GHz}$。✓`,
      ),
    };
  },
  [fineFigure],
);

type Same = "same" | "different";
const sameCategories: Record<Same, Category> = {
  same: {
    name: t("The same energy", "能量相同"),
    not: t("Here n or j differs, and the fine-structure energy depends on both.", "这里 n 或 j 不同，而精细结构能量取决于两者。"),
  },
  different: {
    name: t("Different energies", "能量不同"),
    not: t("Here n and j are both equal, and the energy depends on nothing else.", "这里 n 与 j 都相同，而能量与其他量无关。"),
  },
};
const sameCases: readonly Case<Same>[] = [
  {
    q: t("$2s_{1/2}$ and $2p_{1/2}$", "$2s_{1/2}$ 与 $2p_{1/2}$"),
    k: "same",
    reason: t("Both have $n = 2$, $j = \\tfrac12$: the **same** energy.", "两者都是 $n = 2$、$j = \\tfrac12$：能量**相同**。"),
  },
  {
    q: t("$2p_{1/2}$ and $2p_{3/2}$", "$2p_{1/2}$ 与 $2p_{3/2}$"),
    k: "different",
    reason: t(
      "Different $j$: the $10.9\\ \\mathrm{GHz}$ splitting makes them **different**.",
      "$j$ 不同：$10.9\\ \\mathrm{GHz}$ 的分裂使它们**不同**。",
    ),
  },
  {
    q: t("$3p_{3/2}$ and $3d_{3/2}$", "$3p_{3/2}$ 与 $3d_{3/2}$"),
    k: "same",
    reason: t("Both have $n = 3$, $j = \\tfrac32$: the **same**.", "两者都是 $n = 3$、$j = \\tfrac32$：**相同**。"),
  },
  {
    q: t("$3d_{3/2}$ and $3d_{5/2}$", "$3d_{3/2}$ 与 $3d_{5/2}$"),
    k: "different",
    reason: t("Different $j$: **different**.", "$j$ 不同：**不同**。"),
  },
  {
    q: t("$3s_{1/2}$ and $3p_{1/2}$", "$3s_{1/2}$ 与 $3p_{1/2}$"),
    k: "same",
    reason: t("Same $n$ and $j$: the **same**.", "$n$ 与 $j$ 相同：**相同**。"),
  },
  {
    q: t("$2p_{3/2}$ and $3p_{3/2}$", "$2p_{3/2}$ 与 $3p_{3/2}$"),
    k: "different",
    reason: t("Different $n$: their Bohr energies already differ, so **different**.", "$n$ 不同：玻尔能量就已不同，所以**不同**。"),
  },
  {
    q: t("$4d_{5/2}$ and $4f_{5/2}$", "$4d_{5/2}$ 与 $4f_{5/2}$"),
    k: "same",
    reason: t("Both have $n = 4$, $j = \\tfrac52$: the **same**.", "两者都是 $n = 4$、$j = \\tfrac52$：**相同**。"),
  },
  {
    q: t("$4s_{1/2}$ and $4d_{3/2}$", "$4s_{1/2}$ 与 $4d_{3/2}$"),
    k: "different",
    reason: t("$j = \\tfrac12$ and $\\tfrac32$: **different**.", "$j = \\tfrac12$ 与 $\\tfrac32$：**不同**。"),
  },
  {
    q: t(
      "$2p_{3/2}$, $m_j = \\tfrac32$ and $2p_{3/2}$, $m_j = -\\tfrac12$, with no field",
      "无外场时的 $2p_{3/2}$, $m_j = \\tfrac32$ 与 $2p_{3/2}$, $m_j = -\\tfrac12$",
    ),
    k: "same",
    reason: t("Without a field the energy does not depend on $m_j$: the **same**.", "没有外场时能量与 $m_j$ 无关：**相同**。"),
  },
  {
    q: t("$1s_{1/2}$ and $2s_{1/2}$", "$1s_{1/2}$ 与 $2s_{1/2}$"),
    k: "different",
    reason: t("Different $n$: **different**.", "$n$ 不同：**不同**。"),
  },
  {
    q: t("$4p_{3/2}$ and $4d_{3/2}$", "$4p_{3/2}$ 与 $4d_{3/2}$"),
    k: "same",
    reason: t("Both have $n = 4$, $j = \\tfrac32$: the **same**.", "两者都是 $n = 4$、$j = \\tfrac32$：**相同**。"),
  },
  {
    q: t("$4f_{5/2}$ and $4f_{7/2}$", "$4f_{5/2}$ 与 $4f_{7/2}$"),
    k: "different",
    reason: t("Different $j$: **different**.", "$j$ 不同：**不同**。"),
  },
];

const sameKP: KnowledgePointDef = {
  id: "levels-that-stay-degenerate",
  title: t("Which levels stay degenerate", "哪些能级仍然简并"),
  explanation: t(
    `${fineIntro.en}

So the fine structure lifts the Bohr degeneracy in $l$ only partly: states with the same $n$ and $j$ but different $l$, such as $2s_{1/2}$ and $2p_{1/2}$, still have the same energy, and so do all the $2j + 1$ values of $m_j$.

{{figure 0}}

> **Watch out.** The tiny **Lamb shift**, from quantum electrodynamics, does separate $2s_{1/2}$ from $2p_{1/2}$, by about $1\\ \\mathrm{GHz}$; the fine-structure formula leaves them together.`,
    `${fineIntro.zh}

所以精细结构只部分消除了玻尔能级对 $l$ 的简并：$n$ 与 $j$ 相同而 $l$ 不同的态，如 $2s_{1/2}$ 与 $2p_{1/2}$，能量仍相同；$m_j$ 的 $2j + 1$ 个取值也是如此。

{{figure 0}}

> **注意。** 来自量子电动力学的微小**兰姆移位**确实使 $2s_{1/2}$ 与 $2p_{1/2}$ 分开约 $1\\ \\mathrm{GHz}$；精细结构公式则让它们仍在一起。`,
  ),
  figures: [fineFigure],
  generate: (rng) =>
    classify(rng, sameCategories, sameCases, t("Compare n and j; l and m_j do not matter. ✓", "比较 n 与 j；l 与 m_j 无关紧要。✓")),
};

/** fineStructureOfHydrogen is the topic of the relativistic and spin–orbit corrections to hydrogen. */
export const fineStructureOfHydrogen: TopicDef = {
  id: "fine-structure-of-hydrogen",
  title: t("The Fine Structure of Hydrogen", "氢原子的精细结构"),
  summary: t(
    "Find the fine-structure shift −(13.6 eV)Z⁴α²/n⁴ (n/(j + ½) − 3/4) of a level, the splitting between sublevels as a frequency, and which levels keep the same energy.",
    "求能级的精细结构移动 −(13.6 eV)Z⁴α²/n⁴ (n/(j + ½) − 3/4)、以频率表示的子能级分裂，以及哪些能级保持相同能量。",
  ),
  strand: "modern",
  prerequisites: ["degenerate-perturbation-theory", "addition-of-angular-momenta", "hydrogen-radial-wave-functions"],
  encompasses: [],
  intro: t(
    `Look closely at a line of hydrogen and it turns out to be two. The Bohr levels are not quite right: the electron moves fast enough for relativity to matter, and its spin feels the magnetic field of its orbit.

Both effects are a hundred thousand times smaller than the Bohr energies, and perturbation theory handles them neatly. Their sum depends only on $n$ and $j$.

In this lesson we work out the fine structure of hydrogen.`,
    `仔细看氢原子的一条谱线，会发现它其实是两条。玻尔能级并不完全正确：电子运动得足够快，相对论效应不可忽略；它的自旋还感受到轨道运动产生的磁场。

两种效应都比玻尔能量小十万倍，用微扰论可以干净利落地处理。它们之和只取决于 $n$ 与 $j$。

这节课求出氢原子的精细结构。`,
  ),
  knowledgePoints: [fsKP, gapKP, sameKP],
};

// The Zeeman effect

const zeemanIntro = {
  en: `In a magnetic field $B$ along $z$ the electron gains $H'_Z = \\mu_B B(L_z + 2S_z)/\\hbar$, with $\\mu_B = 0.0579\\ \\mathrm{meV/T}$; the $2$ is the spin's $g$-factor. What the good states are depends on how this compares with the fine structure:

- **weak field** ($\\mu_BB$ much less than the fine-structure splitting): $j$ and $m_j$ stay good, and $E^1_Z = g_J m_j\\mu_BB$ with the **Landé factor** $g_J = 1 + \\dfrac{j(j + 1) - l(l + 1) + \\frac34}{2j(j + 1)}$;
- **strong field** (the Paschen–Back effect): $m_l$ and $m_s$ are good, and $E^1_Z = (m_l + 2m_s)\\mu_BB$.`,
  zh: `在沿 $z$ 的磁场 $B$ 中，电子得到 $H'_Z = \\mu_B B(L_z + 2S_z)/\\hbar$，$\\mu_B = 0.0579\\ \\mathrm{meV/T}$；其中的 $2$ 是自旋的 $g$ 因子。好态是什么取决于它与精细结构的比较：

- **弱场**（$\\mu_BB$ 远小于精细结构分裂）：$j$ 与 $m_j$ 仍是好量子数，$E^1_Z = g_J m_j\\mu_BB$，**朗德因子** $g_J = 1 + \\dfrac{j(j + 1) - l(l + 1) + \\frac34}{2j(j + 1)}$；
- **强场**（帕邢–巴克效应）：$m_l$ 与 $m_s$ 是好量子数，$E^1_Z = (m_l + 2m_s)\\mu_BB$。`,
};

/** gJ is the Landé factor of an electron with orbital l and total j, given twice j. */
const gJ = (l: number, twoJ: number): number => {
  const j = twoJ / 2;
  return 1 + (j * (j + 1) - l * (l + 1) + 0.75) / (2 * j * (j + 1));
};

/** zeemanLines are the weak-field Zeeman levels of hydrogen's n = 2 against B, in µeV, from the 2s₁/₂ level. */
const zeemanLines = (): { kind: "line"; points: [number, number][]; accent?: boolean; dashed?: boolean }[] => {
  const mu = MUB * 1000;
  const lines: { kind: "line"; points: [number, number][]; accent?: boolean; dashed?: boolean }[] = [];
  for (const m of [3, 1, -1, -3])
    lines.push({ kind: "line", points: sample((B) => 45.3 + (gJ(1, 3) * m * mu * B) / 2, 0.3, 30), accent: true });
  for (const m of [1, -1]) lines.push({ kind: "line", points: sample((B) => (gJ(0, 1) * m * mu * B) / 2, 0.3, 30) });
  for (const m of [1, -1]) lines.push({ kind: "line", points: sample((B) => (gJ(1, 1) * m * mu * B) / 2, 0.3, 30), dashed: true });
  return lines;
};

const zeemanFigure = fig(
  graph({ xMax: 0.3, xStep: 0.05, yMin: -20, yMax: 100, yStep: 20, xName: "B/T", yName: "ΔE/µeV", xLabelEvery: 2, yLabelEvery: 1 }, [
    ...zeemanLines(),
    { kind: "label", at: [0.02, 58], text: "2p₃/₂", dir: "ne" },
    { kind: "label", at: [0.02, 12], text: "2s₁/₂, 2p₁/₂", dir: "ne" },
  ]),
  "The weak-field Zeeman levels of hydrogen's n = 2 against B from 0 to 0.3 T, in µeV. The 2p₃/₂ level, 45 µeV up, fans into four accented lines; from zero, 2s₁/₂ fans into two steeper solid lines and 2p₁/₂ into two shallow dashed lines.",
  "氢原子 n = 2 的弱场塞曼能级随 B（0 到 0.3 T）的变化，单位 µeV。高 45 µeV 的 2p₃/₂ 能级展开成四条强调线；从零出发，2s₁/₂ 展开成两条较陡的实线，2p₁/₂ 展开成两条较平的虚线。",
);

const weakCases: readonly { l: number; j2: number; m2: number; B: number }[] = [
  { l: 0, j2: 1, m2: 1, B: 1 },
  { l: 1, j2: 1, m2: -1, B: 2 },
  { l: 1, j2: 3, m2: 3, B: 0.5 },
  { l: 1, j2: 3, m2: 1, B: 1 },
  { l: 2, j2: 3, m2: -3, B: 0.2 },
  { l: 2, j2: 5, m2: 5, B: 0.4 },
  { l: 1, j2: 1, m2: 1, B: 3 },
  { l: 0, j2: 1, m2: -1, B: 0.8 },
  { l: 2, j2: 5, m2: 1, B: 1.5 },
  { l: 1, j2: 3, m2: -1, B: 0.6 },
  { l: 2, j2: 3, m2: 1, B: 2.5 },
  { l: 3, j2: 7, m2: 7, B: 0.1 },
];

const weakKP = quantityKP(
  "weak-field-zeeman-shift",
  t("The weak-field Zeeman shift", "弱场塞曼移动"),
  t(
    `${zeemanIntro.en}

In a weak field each $j$ level fans out into $2j + 1$ equally spaced lines, $g_J\\mu_BB$ apart. For $l = 0$, $g_J = 2$: the spin alone; for $j = l + \\tfrac12$ and $l - \\tfrac12$ it lies between $1$ and $2$ or below $1$.

{{figure 0}}

> **Watch out.** $g_J$ is neither $1$ (orbit alone) nor $2$ (spin alone): the spin's magnetic moment is not parallel to $\\mathbf J$, and only its component along $\\mathbf J$ counts.`,
    `${zeemanIntro.zh}

弱场中每个 $j$ 能级展开成 $2j + 1$ 条等间距的线，相距 $g_J\\mu_BB$。$l = 0$ 时 $g_J = 2$：只有自旋；$j = l + \\tfrac12$ 与 $l - \\tfrac12$ 时，它介于 $1$ 与 $2$ 之间或小于 $1$。

{{figure 0}}

> **注意。** $g_J$ 既不是 $1$（只有轨道），也不是 $2$（只有自旋）：自旋磁矩与 $\\mathbf J$ 不平行，只有它沿 $\\mathbf J$ 的分量起作用。`,
  ),
  weakCases,
  ({ l, j2, m2, B }) => {
    const g = gJ(l, j2);
    const E = (g * m2 * MUB * B) / 2;
    const n = Math.max(2, l + 1);
    return {
      prompt: t(
        `A hydrogen atom in the state $${levelName(n, l, j2)}$, $m_j = ${half(m2)}$ is in a weak magnetic field of $${B}\\ \\mathrm{T}$. Find the Zeeman shift of its energy. Take $\\mu_B = 0.0579\\ \\mathrm{meV/T}$.`,
        `处于 $${levelName(n, l, j2)}$、$m_j = ${half(m2)}$ 态的氢原子在 $${B}\\ \\mathrm{T}$ 的弱磁场中。求其能量的塞曼移动。取 $\\mu_B = 0.0579\\ \\mathrm{meV/T}$。`,
      ),
      answer: E,
      unit: "meV",
      mistakes: [
        miss((m2 * MUB * B) / 2, "That takes g = 1, the orbit alone; use the Landé factor.", "这取了 g = 1，只有轨道；要用朗德因子。"),
        miss(m2 * MUB * B, "That takes g = 2, the spin alone; use the Landé factor.", "这取了 g = 2，只有自旋；要用朗德因子。"),
        miss(g * MUB * B, "Multiply by m_j as well.", "还要乘以 m_j。"),
      ],
      reason: t(
        `$g_J = 1 + \\dfrac{${sh((j2 / 2) * (j2 / 2 + 1))} - ${l * (l + 1)} + 0.75}{2 \\times ${sh((j2 / 2) * (j2 / 2 + 1))}} = ${frac(Math.round(g * (2 * l + 1)), 2 * l + 1)}$, so $E^1_Z = g_Jm_j\\mu_BB = ${sh(g)} \\times ${half(m2)} \\times 0.0579 \\times ${B} = ${qv(E, "meV")}$.`,
        `$g_J = 1 + \\dfrac{${sh((j2 / 2) * (j2 / 2 + 1))} - ${l * (l + 1)} + 0.75}{2 \\times ${sh((j2 / 2) * (j2 / 2 + 1))}} = ${frac(Math.round(g * (2 * l + 1)), 2 * l + 1)}$，所以 $E^1_Z = g_Jm_j\\mu_BB = ${sh(g)} \\times ${half(m2)} \\times 0.0579 \\times ${B} = ${qv(E, "meV")}$。`,
      ),
      check: t(
        `For $j = l ${j2 > 2 * l ? "+" : "-"} \\tfrac12$ the Landé factor is $${j2 > 2 * l ? "1 + \\tfrac{1}{2l + 1}" : "1 - \\tfrac{1}{2l + 1}"} = ${sh(g)}$, as found. ✓`,
        `$j = l ${j2 > 2 * l ? "+" : "-"} \\tfrac12$ 时朗德因子为 $${j2 > 2 * l ? "1 + \\tfrac{1}{2l + 1}" : "1 - \\tfrac{1}{2l + 1}"} = ${sh(g)}$，与所得一致。✓`,
      ),
    };
  },
  [zeemanFigure],
);

const strongCases: readonly { ml: number; ms2: number; B: number }[] = [
  { ml: 1, ms2: 1, B: 5 },
  { ml: 0, ms2: 1, B: 10 },
  { ml: -3, ms2: 1, B: 8 },
  { ml: 0, ms2: 1, B: 6 },
  { ml: 2, ms2: 1, B: 4 },
  { ml: 0, ms2: -1, B: 12 },
  { ml: -2, ms2: -1, B: 3 },
  { ml: -1, ms2: -1, B: 20 },
  { ml: 2, ms2: -1, B: 7 },
  { ml: 1, ms2: 1, B: 15 },
  { ml: -2, ms2: 1, B: 2.5 },
  { ml: 3, ms2: 1, B: 9 },
];

const strongKP = quantityKP(
  "strong-field-zeeman-shift",
  t("The strong-field Zeeman effect", "强场塞曼效应"),
  t(
    `${zeemanIntro.en}

In a strong field the levels are labelled by $m_l$ and $m_s = \\pm\\tfrac12$, and

$$E^1_Z = (m_l + 2m_s)\\mu_BB,$$

with the much smaller fine structure added afterwards as a perturbation.

> **Watch out.** The spin counts twice: $m_s = +\\tfrac12$ adds a whole $\\mu_BB$, not half of it.`,
    `${zeemanIntro.zh}

强场中能级用 $m_l$ 与 $m_s = \\pm\\tfrac12$ 标记，

$$E^1_Z = (m_l + 2m_s)\\mu_BB，$$

小得多的精细结构之后再作为微扰加上。

> **注意。** 自旋要算两倍：$m_s = +\\tfrac12$ 贡献整整一个 $\\mu_BB$，不是一半。`,
  ),
  strongCases,
  ({ ml, ms2, B }) => {
    const k = ml + ms2;
    const E = k * MUB * B;
    return {
      prompt: t(
        `In a strong magnetic field of $${B}\\ \\mathrm{T}$, an electron of a hydrogen atom has $m_l = ${ml}$ and $m_s = ${half(ms2)}$. Find the Zeeman shift of its energy. Take $\\mu_B = 0.0579\\ \\mathrm{meV/T}$.`,
        `在 $${B}\\ \\mathrm{T}$ 的强磁场中，氢原子的电子 $m_l = ${ml}$，$m_s = ${half(ms2)}$。求其能量的塞曼移动。取 $\\mu_B = 0.0579\\ \\mathrm{meV/T}$。`,
      ),
      answer: E,
      unit: "meV",
      mistakes: [
        miss((ml + ms2 / 2) * MUB * B, "The spin's g-factor is 2: use m_l + 2m_s.", "自旋的 g 因子是 2：要用 m_l + 2m_s。"),
        miss(ml * MUB * B, "The spin contributes 2m_sμ_BB as well.", "自旋还贡献 2m_sμ_BB。"),
        miss((2 * ml + ms2 / 2) * MUB * B, "The 2 multiplies m_s, not m_l.", "2 乘的是 m_s，不是 m_l。"),
      ],
      reason: t(
        `$m_l + 2m_s = ${ml} + 2(${half(ms2)}) = ${k}$, so $E^1_Z = ${k} \\times 0.0579 \\times ${B} = ${qv(E, "meV")}$.`,
        `$m_l + 2m_s = ${ml} + 2(${half(ms2)}) = ${k}$，所以 $E^1_Z = ${k} \\times 0.0579 \\times ${B} = ${qv(E, "meV")}$。`,
      ),
      check: t(
        `The shifts are whole multiples of $\\mu_BB = ${sh(MUB * B)}\\ \\mathrm{meV}$, and $${k}$ of them is $${sh(E)}\\ \\mathrm{meV}$. ✓`,
        `移动都是 $\\mu_BB = ${sh(MUB * B)}\\ \\mathrm{meV}$ 的整数倍，$${k}$ 倍即 $${sh(E)}\\ \\mathrm{meV}$。✓`,
      ),
    };
  },
);

type Field = "weak" | "strong";
const fieldCategories: Record<Field, Category> = {
  weak: {
    name: t("Weak field: use $j$ and $m_j$", "弱场：用 $j$ 与 $m_j$"),
    not: t("Here μ_BB exceeds the fine-structure splitting.", "这里 μ_BB 超过了精细结构分裂。"),
  },
  strong: {
    name: t("Strong field: use $m_l$ and $m_s$", "强场：用 $m_l$ 与 $m_s$"),
    not: t("Here μ_BB is well below the fine-structure splitting.", "这里 μ_BB 远小于精细结构分裂。"),
  },
};
const fieldCase = (k: Field, en: string, zh: string, B: number, split: number): Case<Field> => ({
  q: t(en, zh),
  k,
  reason: t(
    `$\\mu_BB = 0.0579 \\times ${B} = ${sh(MUB * B)}\\ \\mathrm{meV}$, ${k === "weak" ? "below" : "above"} the splitting of $${split}\\ \\mathrm{meV}$: a **${k}** field.`,
    `$\\mu_BB = 0.0579 \\times ${B} = ${sh(MUB * B)}\\ \\mathrm{meV}$，${k === "weak" ? "小于" : "大于"} $${split}\\ \\mathrm{meV}$ 的分裂：**${k === "weak" ? "弱" : "强"}**场。`,
  ),
});
const fieldCases: readonly Case<Field>[] = [
  fieldCase(
    "weak",
    "Hydrogen $n = 2$ (splitting $0.045\\ \\mathrm{meV}$) in $0.01\\ \\mathrm{T}$",
    "氢原子 $n = 2$（分裂 $0.045\\ \\mathrm{meV}$）处于 $0.01\\ \\mathrm{T}$ 中",
    0.01,
    0.045,
  ),
  fieldCase(
    "strong",
    "Hydrogen $n = 2$ (splitting $0.045\\ \\mathrm{meV}$) in $10\\ \\mathrm{T}$",
    "氢原子 $n = 2$（分裂 $0.045\\ \\mathrm{meV}$）处于 $10\\ \\mathrm{T}$ 中",
    10,
    0.045,
  ),
  fieldCase(
    "weak",
    "Hydrogen $n = 2$ (splitting $0.045\\ \\mathrm{meV}$) in $0.1\\ \\mathrm{T}$",
    "氢原子 $n = 2$（分裂 $0.045\\ \\mathrm{meV}$）处于 $0.1\\ \\mathrm{T}$ 中",
    0.1,
    0.045,
  ),
  fieldCase(
    "strong",
    "Hydrogen $n = 2$ (splitting $0.045\\ \\mathrm{meV}$) in $5\\ \\mathrm{T}$",
    "氢原子 $n = 2$（分裂 $0.045\\ \\mathrm{meV}$）处于 $5\\ \\mathrm{T}$ 中",
    5,
    0.045,
  ),
  fieldCase(
    "weak",
    "The $3p$ level of sodium (splitting $2.1\\ \\mathrm{meV}$) in $1\\ \\mathrm{T}$",
    "钠的 $3p$ 能级（分裂 $2.1\\ \\mathrm{meV}$）处于 $1\\ \\mathrm{T}$ 中",
    1,
    2.1,
  ),
  fieldCase(
    "weak",
    "The $3p$ level of sodium (splitting $2.1\\ \\mathrm{meV}$) in $10\\ \\mathrm{T}$",
    "钠的 $3p$ 能级（分裂 $2.1\\ \\mathrm{meV}$）处于 $10\\ \\mathrm{T}$ 中",
    10,
    2.1,
  ),
  fieldCase(
    "strong",
    "Hydrogen $n = 3$, $p$ levels (splitting $0.013\\ \\mathrm{meV}$) in $3\\ \\mathrm{T}$",
    "氢原子 $n = 3$ 的 $p$ 能级（分裂 $0.013\\ \\mathrm{meV}$）处于 $3\\ \\mathrm{T}$ 中",
    3,
    0.013,
  ),
  fieldCase(
    "weak",
    "The $3p$ level of sodium (splitting $2.1\\ \\mathrm{meV}$) in $0.1\\ \\mathrm{T}$",
    "钠的 $3p$ 能级（分裂 $2.1\\ \\mathrm{meV}$）处于 $0.1\\ \\mathrm{T}$ 中",
    0.1,
    2.1,
  ),
  fieldCase(
    "strong",
    "The $2p$ level of lithium (splitting $0.042\\ \\mathrm{meV}$) in $4\\ \\mathrm{T}$",
    "锂的 $2p$ 能级（分裂 $0.042\\ \\mathrm{meV}$）处于 $4\\ \\mathrm{T}$ 中",
    4,
    0.042,
  ),
  fieldCase(
    "weak",
    "Hydrogen $n = 3$, $p$ levels (splitting $0.013\\ \\mathrm{meV}$) in $0.01\\ \\mathrm{T}$",
    "氢原子 $n = 3$ 的 $p$ 能级（分裂 $0.013\\ \\mathrm{meV}$）处于 $0.01\\ \\mathrm{T}$ 中",
    0.01,
    0.013,
  ),
  fieldCase(
    "strong",
    "Hydrogen $n = 2$ (splitting $0.045\\ \\mathrm{meV}$) in $30\\ \\mathrm{T}$",
    "氢原子 $n = 2$（分裂 $0.045\\ \\mathrm{meV}$）处于 $30\\ \\mathrm{T}$ 中",
    30,
    0.045,
  ),
  fieldCase(
    "strong",
    "The $3p$ level of sodium (splitting $2.1\\ \\mathrm{meV}$) near a white dwarf, in $1000\\ \\mathrm{T}$",
    "钠的 $3p$ 能级（分裂 $2.1\\ \\mathrm{meV}$）在白矮星附近，处于 $1000\\ \\mathrm{T}$ 中",
    1000,
    2.1,
  ),
];

const fieldKP: KnowledgePointDef = {
  id: "weak-or-strong-magnetic-field",
  title: t("Weak or strong field", "弱场还是强场"),
  explanation: t(
    `${zeemanIntro.en}

To decide, compare $\\mu_BB$ with the fine-structure splitting of the level. Hydrogen's are tiny, about $0.045\\ \\mathrm{meV}$ for $n = 2$, so a few tesla is already strong; heavier atoms such as sodium have splittings of millielectronvolts and stay in the weak regime in any laboratory magnet.

> **Watch out.** Strong and weak are relative to the atom: the same $10\\ \\mathrm{T}$ is strong for hydrogen and weak for sodium.`,
    `${zeemanIntro.zh}

判断时把 $\\mu_BB$ 与该能级的精细结构分裂比较。氢原子的分裂极小，$n = 2$ 约为 $0.045\\ \\mathrm{meV}$，所以几特斯拉就已是强场；钠等较重原子的分裂有几毫电子伏，在任何实验室磁体中都处于弱场区。

> **注意。** 强与弱是相对于原子而言的：同样的 $10\\ \\mathrm{T}$ 对氢原子是强场，对钠是弱场。`,
  ),
  generate: (rng) =>
    classify(rng, fieldCategories, fieldCases, t("Compare μ_BB with the fine-structure splitting. ✓", "把 μ_BB 与精细结构分裂比较。✓")),
};

/** zeemanEffectInHydrogen is the topic of the Zeeman effect of hydrogen in weak and strong fields. */
export const zeemanEffectInHydrogen: TopicDef = {
  id: "zeeman-effect-in-hydrogen",
  title: t("The Zeeman Effect in Hydrogen", "氢原子的塞曼效应"),
  summary: t(
    "Find the weak-field Zeeman shift g_J m_j μ_BB with the Landé factor, the strong-field shift (m_l + 2m_s)μ_BB, and decide which regime a field puts an atom in.",
    "用朗德因子求弱场塞曼移动 g_J m_j μ_BB，求强场移动 (m_l + 2m_s)μ_BB，并判断磁场使原子处于哪个区域。",
  ),
  strand: "modern",
  prerequisites: ["fine-structure-of-hydrogen"],
  encompasses: [],
  intro: t(
    `The simple picture of the Zeeman effect, each level splitting by $m\\mu_BB$, ignores two things: the spin's doubled magnetic moment and the fine structure.

Taking them into account gives two regimes. In a weak field the fine structure holds and the Landé factor sets the splitting; in a strong field orbit and spin respond separately.

In this lesson we work out the Zeeman effect of hydrogen.`,
    `塞曼效应的简单图像（每个能级按 $m\\mu_BB$ 分裂）忽略了两件事：自旋加倍的磁矩，以及精细结构。

把它们考虑进来就得到两个区域。弱场中精细结构保持不变，由朗德因子决定分裂；强场中轨道与自旋分别响应。

这节课求出氢原子的塞曼效应。`,
  ),
  knowledgePoints: [weakKP, strongKP, fieldKP],
};

// The variational principle

const variationalIntro = {
  en: `For any normalizable trial function $\\psi$, the **variational principle** says

$$E_{\\text{gs}} \\le \\langle H\\rangle = \\frac{\\langle\\psi|H|\\psi\\rangle}{\\langle\\psi|\\psi\\rangle}.$$

Expanding $\\psi$ in the eigenstates of $H$ shows why: $\\langle H\\rangle$ is an average of the energies $E_n$ with weights $|c_n|^2$, so it cannot lie below the smallest. Choose a family of trial functions with a parameter, minimize $\\langle H\\rangle$, and the minimum is the best upper bound the family can give.`,
  zh: `对任何可归一化的试探函数 $\\psi$，**变分原理**指出

$$E_{\\text{基}} \\le \\langle H\\rangle = \\frac{\\langle\\psi|H|\\psi\\rangle}{\\langle\\psi|\\psi\\rangle}。$$

把 $\\psi$ 按 $H$ 的本征态展开就能看出原因：$\\langle H\\rangle$ 是各能量 $E_n$ 以 $|c_n|^2$ 为权重的平均，不可能低于其中最小的。选一族带参数的试探函数，把 $\\langle H\\rangle$ 取极小，这个极小值就是这一族能给出的最好上界。`,
};

const boxLs: readonly number[] = [0.2, 0.3, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 2, 2.5, 3, 4];

const polyKP = quantityKP(
  "polynomial-trial-in-a-box",
  t("A polynomial trial function in a box", "势阱中的多项式试探函数"),
  t(
    `${variationalIntro.en}

In an infinite well from $0$ to $L$, try $\\psi = x(L - x)$, which vanishes at both walls. Then

$$\\langle H\\rangle = \\frac{\\hbar^2}{2m}\\frac{\\int_0^L\\psi'^2\\,dx}{\\int_0^L\\psi^2\\,dx} = \\frac{\\hbar^2}{2m}\\cdot\\frac{L^3/3}{L^5/30} = \\frac{10}{L^2}\\cdot\\frac{\\hbar^2}{2m},$$

just $1.3\\%$ above the exact $\\pi^2\\hbar^2/2mL^2$, since a parabola looks very like a half sine.

> **Watch out.** Compute the kinetic energy as $\\int\\psi'^2$ (after integrating by parts), or as $-\\int\\psi\\psi''$; they agree here. With $\\psi''$ alone you must keep $\\psi$ in the integrand.`,
    `${variationalIntro.zh}

在 $0$ 到 $L$ 的无限深势阱中，试取在两壁都为零的 $\\psi = x(L - x)$。则

$$\\langle H\\rangle = \\frac{\\hbar^2}{2m}\\frac{\\int_0^L\\psi'^2\\,dx}{\\int_0^L\\psi^2\\,dx} = \\frac{\\hbar^2}{2m}\\cdot\\frac{L^3/3}{L^5/30} = \\frac{10}{L^2}\\cdot\\frac{\\hbar^2}{2m}，$$

只比精确值 $\\pi^2\\hbar^2/2mL^2$ 高 $1.3\\%$，因为抛物线与半个正弦非常相像。

> **注意。** 动能用 $\\int\\psi'^2$（分部积分之后）或 $-\\int\\psi\\psi''$ 计算；这里两者相同。只用 $\\psi''$ 时被积函数中必须保留 $\\psi$。`,
  ),
  boxLs,
  (L) => {
    const E = (10 * HB2M) / (L * L);
    return {
      prompt: withT(
        t(
          `Use the trial function $\\psi = x(L - x)$ to estimate the ground-state energy of an electron in an infinite well of width $L = ${L}\\ \\mathrm{nm}$.`,
          `用试探函数 $\\psi = x(L - x)$ 估计宽 $L = ${L}\\ \\mathrm{nm}$ 的无限深势阱中电子的基态能量。`,
        ),
        constants,
      ),
      answer: E,
      unit: "eV",
      mistakes: [
        miss(BOX / (L * L), "That is the exact energy; the trial function gives a little more.", "这是精确能量；试探函数给出的值略高。"),
        miss(
          (5 * HB2M) / (L * L),
          "⟨H⟩ = 5ħ²/mL² = 10 × ħ²/2mL²: mind which constant you use.",
          "⟨H⟩ = 5ħ²/mL² = 10 × ħ²/2mL²：注意用的是哪个常数。",
        ),
        miss(
          (30 * HB2M) / (L * L),
          "∫ψ'² = L³/3 over ∫ψ² = L⁵/30 gives 10/L², not 30/L².",
          "∫ψ'² = L³/3 除以 ∫ψ² = L⁵/30 得 10/L²，不是 30/L²。",
        ),
      ],
      reason: t(
        `$\\langle H\\rangle = \\dfrac{10}{L^2}\\cdot\\dfrac{\\hbar^2}{2m} = \\dfrac{10 \\times 0.0381}{${L}^2} = ${qv(E, "eV")}$.`,
        `$\\langle H\\rangle = \\dfrac{10}{L^2}\\cdot\\dfrac{\\hbar^2}{2m} = \\dfrac{10 \\times 0.0381}{${L}^2} = ${qv(E, "eV")}$。`,
      ),
      check: t(
        `The exact value is $\\pi^2 \\times 0.0381/${L}^2 = ${sh(BOX / (L * L))}\\ \\mathrm{eV}$, just below the estimate, as an upper bound must be. ✓`,
        `精确值为 $\\pi^2 \\times 0.0381/${L}^2 = ${sh(BOX / (L * L))}\\ \\mathrm{eV}$，略低于估计值，上界理应如此。✓`,
      ),
    };
  },
);

const deltaAlphas: readonly number[] = [0.1, 0.2, 0.05, 0.3, 0.15, 0.08, 0.25, 0.12, 0.4, 0.06, 0.18, 0.5];

const gaussKP = quantityKP(
  "gaussian-trial-for-a-delta-well",
  t("A Gaussian trial function for a delta-function well", "δ 函数势阱的高斯试探函数"),
  t(
    `${variationalIntro.en}

For the well $V = -\\alpha\\delta(x)$, try $\\psi = Ae^{-bx^2}$. Then

$$\\langle H\\rangle = \\frac{\\hbar^2b}{2m} - \\alpha\\sqrt{\\frac{2b}{\\pi}},$$

which is least at $b = \\dfrac{2m^2\\alpha^2}{\\pi\\hbar^4}$, giving

$$\\langle H\\rangle_{\\min} = -\\frac{m\\alpha^2}{\\pi\\hbar^2} = -\\frac{\\alpha^2}{2\\pi(\\hbar^2/2m)}.$$

The exact energy is $-\\dfrac{m\\alpha^2}{2\\hbar^2}$; the Gaussian gets $\\dfrac2\\pi = 64\\%$ of it, since it cannot reproduce the cusp at $x = 0$.

> **Watch out.** The estimate lies **above** the exact energy, so for a negative energy its magnitude is smaller.`,
    `${variationalIntro.zh}

对势阱 $V = -\\alpha\\delta(x)$，试取 $\\psi = Ae^{-bx^2}$。则

$$\\langle H\\rangle = \\frac{\\hbar^2b}{2m} - \\alpha\\sqrt{\\frac{2b}{\\pi}}，$$

它在 $b = \\dfrac{2m^2\\alpha^2}{\\pi\\hbar^4}$ 处最小，给出

$$\\langle H\\rangle_{\\min} = -\\frac{m\\alpha^2}{\\pi\\hbar^2} = -\\frac{\\alpha^2}{2\\pi(\\hbar^2/2m)}。$$

精确能量为 $-\\dfrac{m\\alpha^2}{2\\hbar^2}$；高斯函数只得到它的 $\\dfrac2\\pi = 64\\%$，因为它无法再现 $x = 0$ 处的尖角。

> **注意。** 估计值位于精确能量**之上**，所以对负的能量，它的绝对值更小。`,
  ),
  deltaAlphas,
  (a) => {
    const E = -(a * a) / (2 * Math.PI * HB2M);
    return {
      prompt: withT(
        t(
          `Use the Gaussian trial function $\\psi = Ae^{-bx^2}$, with the best $b$, to estimate the ground-state energy of an electron in the well $V = -\\alpha\\delta(x)$, $\\alpha = ${a}\\ \\mathrm{eV{\\cdot}nm}$.`,
          `用取最佳 $b$ 的高斯试探函数 $\\psi = Ae^{-bx^2}$，估计电子在势阱 $V = -\\alpha\\delta(x)$（$\\alpha = ${a}\\ \\mathrm{eV{\\cdot}nm}$）中的基态能量。`,
        ),
        constants,
      ),
      answer: E,
      unit: "eV",
      mistakes: [
        miss(-(a * a) / (4 * HB2M), "That is the exact energy; a Gaussian gives only 2/π of it.", "这是精确能量；高斯函数只给出它的 2/π。"),
        miss(-E, "A bound state has negative energy.", "束缚态的能量为负。"),
        miss(-(a * a) / (Math.PI * HB2M), "mα²/πħ² = α²/(2π × ħ²/2m): mind the factor 2.", "mα²/πħ² = α²/(2π × ħ²/2m)：注意因子 2。"),
      ],
      reason: t(
        `$\\langle H\\rangle_{\\min} = -\\dfrac{\\alpha^2}{2\\pi(\\hbar^2/2m)} = -\\dfrac{${a}^2}{2\\pi \\times 0.0381} = ${qv(E, "eV")}$.`,
        `$\\langle H\\rangle_{\\min} = -\\dfrac{\\alpha^2}{2\\pi(\\hbar^2/2m)} = -\\dfrac{${a}^2}{2\\pi \\times 0.0381} = ${qv(E, "eV")}$。`,
      ),
      check: t(
        `The exact energy $-\\alpha^2/4(\\hbar^2/2m) = ${sh(-(a * a) / (4 * HB2M))}\\ \\mathrm{eV}$ lies below the estimate, and their ratio is $2/\\pi = 0.637$. ✓`,
        `精确能量 $-\\alpha^2/4(\\hbar^2/2m) = ${sh(-(a * a) / (4 * HB2M))}\\ \\mathrm{eV}$ 位于估计值之下，两者之比为 $2/\\pi = 0.637$。✓`,
      ),
    };
  },
);

type Bound = "possible" | "impossible";
const boundCategories: Record<Bound, Category> = {
  possible: {
    name: t("A possible variational result", "可能的变分结果"),
    not: t("This value lies below the energy it is supposed to bound.", "这个值低于它应当作为上界的能量。"),
  },
  impossible: {
    name: t("Impossible: it breaks the bound", "不可能：它违反了上界"),
    not: t(
      "This value lies at or above the energy it bounds, as the principle allows.",
      "这个值等于或高于它所约束的能量，变分原理允许这样。",
    ),
  },
};
const boundCases: readonly Case<Bound>[] = [
  {
    q: t(
      "For hydrogen ($E_{\\text{gs}} = -13.6\\ \\mathrm{eV}$) a Gaussian trial function gives $-11.5\\ \\mathrm{eV}$.",
      "对氢原子（$E_{\\text{基}} = -13.6\\ \\mathrm{eV}$），高斯试探函数给出 $-11.5\\ \\mathrm{eV}$。",
    ),
    k: "possible",
    reason: t("$-11.5 > -13.6$: an upper bound, **possible**.", "$-11.5 > -13.6$：是上界，**可能**。"),
  },
  {
    q: t(
      "For hydrogen ($E_{\\text{gs}} = -13.6\\ \\mathrm{eV}$) a trial function is claimed to give $-14.2\\ \\mathrm{eV}$.",
      "对氢原子（$E_{\\text{基}} = -13.6\\ \\mathrm{eV}$），有人声称某试探函数给出 $-14.2\\ \\mathrm{eV}$。",
    ),
    k: "impossible",
    reason: t(
      "$-14.2 < -13.6$: below the ground state, **impossible**; there is an error.",
      "$-14.2 < -13.6$：低于基态，**不可能**；计算有误。",
    ),
  },
  {
    q: t(
      "For a harmonic oscillator, a Gaussian of the best width gives exactly $\\tfrac12\\hbar\\omega$.",
      "对谐振子，宽度最佳的高斯函数恰好给出 $\\tfrac12\\hbar\\omega$。",
    ),
    k: "possible",
    reason: t(
      "The family contains the exact ground state, so the bound is reached: **possible**.",
      "这一族包含精确基态，所以上界被达到：**可能**。",
    ),
  },
  {
    q: t(
      "For a harmonic oscillator, a trial function is claimed to give $0.45\\hbar\\omega$.",
      "对谐振子，有人声称某试探函数给出 $0.45\\hbar\\omega$。",
    ),
    k: "impossible",
    reason: t("$0.45\\hbar\\omega < 0.5\\hbar\\omega$: **impossible**.", "$0.45\\hbar\\omega < 0.5\\hbar\\omega$：**不可能**。"),
  },
  {
    q: t(
      "In a box with $E_1 = 0.376\\ \\mathrm{eV}$, the trial $x(L - x)$ gives $0.381\\ \\mathrm{eV}$.",
      "在 $E_1 = 0.376\\ \\mathrm{eV}$ 的势阱中，试探函数 $x(L - x)$ 给出 $0.381\\ \\mathrm{eV}$。",
    ),
    k: "possible",
    reason: t("Slightly above $E_1$: **possible**, and a good estimate.", "略高于 $E_1$：**可能**，而且是个好估计。"),
  },
  {
    q: t(
      "In a box with $E_1 = 0.376\\ \\mathrm{eV}$, a trial function is claimed to give $0.370\\ \\mathrm{eV}$.",
      "在 $E_1 = 0.376\\ \\mathrm{eV}$ 的势阱中，有人声称某试探函数给出 $0.370\\ \\mathrm{eV}$。",
    ),
    k: "impossible",
    reason: t("Below $E_1$: **impossible**.", "低于 $E_1$：**不可能**。"),
  },
  {
    q: t(
      "For helium ($E_{\\text{gs}} = -79.0\\ \\mathrm{eV}$) a screened hydrogen-like trial function gives $-77.5\\ \\mathrm{eV}$.",
      "对氦原子（$E_{\\text{基}} = -79.0\\ \\mathrm{eV}$），带屏蔽的类氢试探函数给出 $-77.5\\ \\mathrm{eV}$。",
    ),
    k: "possible",
    reason: t("$-77.5 > -79.0$: **possible**.", "$-77.5 > -79.0$：**可能**。"),
  },
  {
    q: t(
      "For helium ($E_{\\text{gs}} = -79.0\\ \\mathrm{eV}$) a trial function is claimed to give $-80.2\\ \\mathrm{eV}$.",
      "对氦原子（$E_{\\text{基}} = -79.0\\ \\mathrm{eV}$），有人声称某试探函数给出 $-80.2\\ \\mathrm{eV}$。",
    ),
    k: "impossible",
    reason: t("Below the true ground state: **impossible**.", "低于真实基态：**不可能**。"),
  },
  {
    q: t(
      "For a delta-function well, a Gaussian gives $\\tfrac2\\pi$ of the exact (negative) energy.",
      "对 δ 函数势阱，高斯函数给出精确（负）能量的 $\\tfrac2\\pi$。",
    ),
    k: "possible",
    reason: t(
      "$\\tfrac2\\pi E_{\\text{gs}}$ is less negative than $E_{\\text{gs}}$, so it lies above: **possible**.",
      "$\\tfrac2\\pi E_{\\text{基}}$ 不如 $E_{\\text{基}}$ 负，所以位于其上：**可能**。",
    ),
  },
  {
    q: t(
      "In a symmetric well with first excited energy $4.0\\ \\mathrm{eV}$, an **odd** trial function gives $3.9\\ \\mathrm{eV}$.",
      "在第一激发能为 $4.0\\ \\mathrm{eV}$ 的对称势阱中，一个**奇**试探函数给出 $3.9\\ \\mathrm{eV}$。",
    ),
    k: "impossible",
    reason: t(
      "An odd function is orthogonal to the even ground state, so it bounds the first excited state: $3.9 < 4.0$ is **impossible**.",
      "奇函数与偶的基态正交，所以它给出第一激发态的上界：$3.9 < 4.0$ **不可能**。",
    ),
  },
  {
    q: t(
      "In a symmetric well with first excited energy $4.0\\ \\mathrm{eV}$, an **odd** trial function gives $4.2\\ \\mathrm{eV}$.",
      "在第一激发能为 $4.0\\ \\mathrm{eV}$ 的对称势阱中，一个**奇**试探函数给出 $4.2\\ \\mathrm{eV}$。",
    ),
    k: "possible",
    reason: t("$4.2 \\ge 4.0$: **possible**.", "$4.2 \\ge 4.0$：**可能**。"),
  },
  {
    q: t(
      "In an infinite well, where $V = 0$ inside, a normalized trial function gives $-0.1\\ \\mathrm{eV}$.",
      "在内部 $V = 0$ 的无限深势阱中，一个归一化的试探函数给出 $-0.1\\ \\mathrm{eV}$。",
    ),
    k: "impossible",
    reason: t(
      "The kinetic energy is positive and $V \\ge 0$, so $\\langle H\\rangle > 0$: **impossible**.",
      "动能为正且 $V \\ge 0$，所以 $\\langle H\\rangle > 0$：**不可能**。",
    ),
  },
];

const boundKP: KnowledgePointDef = {
  id: "variational-upper-bound",
  title: t("The variational upper bound", "变分上界"),
  explanation: t(
    `${variationalIntro.en}

So a variational estimate can equal the ground-state energy (when the family contains the true ground state) or lie above it, but never below. A trial function orthogonal to the ground state, such as an odd function in a symmetric potential, gives an upper bound on the **first excited** state instead.

> **Watch out.** A lower value means a better estimate only while it stays at or above the true energy; a value below it signals a mistake, not a triumph.`,
    `${variationalIntro.zh}

所以变分估计可以等于基态能量（当这一族包含真实基态时）或高于它，但绝不会低于它。与基态正交的试探函数，例如对称势中的奇函数，给出的是**第一激发态**的上界。

> **注意。** 值越低估计越好，但前提是它不低于真实能量；低于真实能量说明出了错，而不是成功。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      boundCategories,
      boundCases,
      t("Compare the value with the energy it is meant to bound. ✓", "把这个值与它应当约束的能量比较。✓"),
    ),
};

/** variationalPrinciple is the topic of the variational principle and its upper bounds on ground-state energies. */
export const variationalPrinciple: TopicDef = {
  id: "variational-principle",
  title: t("The Variational Principle", "变分原理"),
  summary: t(
    "Estimate ground-state energies as upper bounds ⟨H⟩ with a polynomial in a box and a Gaussian in a delta-function well, and tell which claimed results could be variational.",
    "用势阱中的多项式和 δ 函数势阱中的高斯函数把基态能量估计为上界 ⟨H⟩，并判断哪些声称的结果可能是变分结果。",
  ),
  strand: "modern",
  prerequisites: ["dirac-notation-and-hilbert-space", "delta-function-well"],
  encompasses: [],
  intro: t(
    `When the Schrödinger equation cannot be solved, a good guess can still pin down the ground-state energy from above.

Any trial wave function gives an energy at least as large as the true one. Adjust the guess to make that energy as low as possible and you have an estimate, often a remarkably good one.

In this lesson we use the variational principle.`,
    `当薛定谔方程无法求解时，一个好的猜测仍能从上方把基态能量卡住。

任何试探波函数给出的能量都不小于真实能量。调整猜测使这个能量尽可能低，就得到一个估计，往往还相当准确。

这节课运用变分原理。`,
  ),
  knowledgePoints: [polyKP, gaussKP, boundKP],
};

// Helium and two-electron atoms

const ions: readonly { Z: number; tex: string }[] = [
  { Z: 1, tex: "\\mathrm{H^-}" },
  { Z: 2, tex: "\\mathrm{He}" },
  { Z: 3, tex: "\\mathrm{Li^+}" },
  { Z: 4, tex: "\\mathrm{Be^{2+}}" },
  { Z: 5, tex: "\\mathrm{B^{3+}}" },
  { Z: 6, tex: "\\mathrm{C^{4+}}" },
  { Z: 7, tex: "\\mathrm{N^{5+}}" },
  { Z: 8, tex: "\\mathrm{O^{6+}}" },
  { Z: 9, tex: "\\mathrm{F^{7+}}" },
  { Z: 10, tex: "\\mathrm{Ne^{8+}}" },
  { Z: 11, tex: "\\mathrm{Na^{9+}}" },
  { Z: 12, tex: "\\mathrm{Mg^{10+}}" },
];
const ionTex = (Z: number): string => ions[Z - 1]?.tex ?? "\\mathrm{He}";

const heliumIntro = {
  en: `A nucleus of charge $Ze$ with two electrons has

$$H = \\sum_{i=1,2}\\left(-\\frac{\\hbar^2}{2m}\\nabla_i^2 - \\frac{Ze^2}{4\\pi\\varepsilon_0r_i}\\right) + \\frac{e^2}{4\\pi\\varepsilon_0|\\mathbf r_1 - \\mathbf r_2|}.$$

Without the last term, the repulsion of the electrons, each electron would sit in a hydrogen-like orbital of energy $-13.6Z^2/n^2\\ \\mathrm{eV}$. The ground state puts both in $1s$, with a symmetric spatial part and the spins in a singlet. The measured ground-state energy of helium is $-79.0\\ \\mathrm{eV}$.`,
  zh: `电荷为 $Ze$ 的原子核带两个电子时，

$$H = \\sum_{i=1,2}\\left(-\\frac{\\hbar^2}{2m}\\nabla_i^2 - \\frac{Ze^2}{4\\pi\\varepsilon_0r_i}\\right) + \\frac{e^2}{4\\pi\\varepsilon_0|\\mathbf r_1 - \\mathbf r_2|}。$$

没有最后一项（电子间的排斥）时，每个电子都处在能量为 $-13.6Z^2/n^2\\ \\mathrm{eV}$ 的类氢轨道上。基态让两个电子都在 $1s$，空间部分对称，自旋组成单态。实测的氦原子基态能量为 $-79.0\\ \\mathrm{eV}$。`,
};

const bareCases: readonly { Z: number; n: number }[] = [
  { Z: 2, n: 1 },
  { Z: 2, n: 2 },
  { Z: 3, n: 1 },
  { Z: 2, n: 3 },
  { Z: 4, n: 1 },
  { Z: 3, n: 2 },
  { Z: 1, n: 1 },
  { Z: 5, n: 1 },
  { Z: 2, n: 4 },
  { Z: 6, n: 1 },
  { Z: 4, n: 2 },
  { Z: 3, n: 3 },
];

const bareKP = quantityKP(
  "two-electron-energy-without-repulsion",
  t("Two electrons without their repulsion", "忽略排斥的两个电子"),
  t(
    `${heliumIntro.en}

Ignoring the repulsion, the energy is the sum of two hydrogen-like energies. With one electron in $1s$ and the other in level $n$,

$$E = -13.6Z^2\\left(1 + \\frac1{n^2}\\right)\\ \\mathrm{eV},$$

so the ground state of helium would be $-108.8\\ \\mathrm{eV}$, far below the measured $-79.0\\ \\mathrm{eV}$.

> **Watch out.** Both electrons feel the full charge $Ze$, so each energy has $Z^2$; the error of $30\\ \\mathrm{eV}$ shows how much the repulsion matters.`,
    `${heliumIntro.zh}

忽略排斥时，能量是两个类氢能量之和。一个电子在 $1s$、另一个在能级 $n$ 时，

$$E = -13.6Z^2\\left(1 + \\frac1{n^2}\\right)\\ \\mathrm{eV}，$$

所以氦原子基态将是 $-108.8\\ \\mathrm{eV}$，远低于实测的 $-79.0\\ \\mathrm{eV}$。

> **注意。** 两个电子都感受到完整的电荷 $Ze$，所以每个能量都含 $Z^2$；$30\\ \\mathrm{eV}$ 的误差表明排斥有多重要。`,
  ),
  bareCases,
  ({ Z, n }) => {
    const E = -13.6 * Z * Z * (1 + 1 / (n * n));
    return {
      prompt: t(
        `Ignoring the repulsion between the electrons, find the energy of $${ionTex(Z)}$ ($Z = ${Z}$) with one electron in $1s$ and the other in ${n === 1 ? "$1s$ too" : `the level $n = ${n}$`}. Take $13.6\\ \\mathrm{eV}$ for the Rydberg energy.`,
        `忽略电子间的排斥，求 $${ionTex(Z)}$（$Z = ${Z}$）一个电子在 $1s$、另一个${n === 1 ? "也在 $1s$" : `在能级 $n = ${n}$`}时的能量。里德伯能量取 $13.6\\ \\mathrm{eV}$。`,
      ),
      answer: E,
      unit: "eV",
      mistakes: [
        miss(-13.6 * Z * Z, "That is one electron; add the energy of the second.", "这只是一个电子；还要加上第二个电子的能量。"),
        miss(-13.6 * Z * (1 + 1 / (n * n)), "Hydrogen-like energies grow as Z², not Z.", "类氢能量按 Z² 增大，不是 Z。"),
        miss(-13.6 * Z * Z * (1 + 1 / n), "The level n has energy −13.6Z²/n², with n squared.", "能级 n 的能量为 −13.6Z²/n²，n 要平方。"),
      ],
      reason: t(
        `$E = -13.6 \\times ${Z * Z} \\times (1 + 1/${n * n}) = ${qv(E, "eV")}$.`,
        `$E = -13.6 \\times ${Z * Z} \\times (1 + 1/${n * n}) = ${qv(E, "eV")}$。`,
      ),
      check: t(
        `The first electron alone contributes $${sh(-13.6 * Z * Z)}\\ \\mathrm{eV}$ and the second $${sh((-13.6 * Z * Z) / (n * n))}\\ \\mathrm{eV}$; their sum is the answer. ✓`,
        `第一个电子贡献 $${sh(-13.6 * Z * Z)}\\ \\mathrm{eV}$，第二个贡献 $${sh((-13.6 * Z * Z) / (n * n))}\\ \\mathrm{eV}$；两者之和就是答案。✓`,
      ),
    };
  },
);

const zs: readonly number[] = [2, 3, 1, 4, 5, 6, 7, 8, 9, 10, 11, 12];

const repelKP = quantityKP(
  "first-order-electron-repulsion",
  t("The electron repulsion at first order", "一级近似下的电子排斥"),
  t(
    `${heliumIntro.en}

Treating the repulsion as a perturbation, average it over the unperturbed ground state $\\psi_{1s}(\\mathbf r_1)\\psi_{1s}(\\mathbf r_2)$:

$$\\left\\langle\\frac{e^2}{4\\pi\\varepsilon_0|\\mathbf r_1 - \\mathbf r_2|}\\right\\rangle = \\frac{5Z}{8}\\cdot\\frac{e^2}{4\\pi\\varepsilon_0a_0} = \\frac{5Z}{4}(13.6\\ \\mathrm{eV}),$$

so $E \\approx -27.2Z^2 + 17.0Z\\ \\mathrm{eV}$. For helium this gives $-74.8\\ \\mathrm{eV}$, now above the measured value.

> **Watch out.** The repulsion raises the energy: add it. It grows only as $Z$, so first order works better for highly charged ions.`,
    `${heliumIntro.zh}

把排斥当作微扰，在未微扰基态 $\\psi_{1s}(\\mathbf r_1)\\psi_{1s}(\\mathbf r_2)$ 上求平均：

$$\\left\\langle\\frac{e^2}{4\\pi\\varepsilon_0|\\mathbf r_1 - \\mathbf r_2|}\\right\\rangle = \\frac{5Z}{8}\\cdot\\frac{e^2}{4\\pi\\varepsilon_0a_0} = \\frac{5Z}{4}(13.6\\ \\mathrm{eV})，$$

所以 $E \\approx -27.2Z^2 + 17.0Z\\ \\mathrm{eV}$。对氦原子这给出 $-74.8\\ \\mathrm{eV}$，此时高于实测值。

> **注意。** 排斥使能量升高：要加上它。它只按 $Z$ 增大，所以对高电荷离子一级近似更好。`,
  ),
  zs,
  (Z) => {
    const rep = 1.25 * Z * 13.6;
    const E = -27.2 * Z * Z + rep;
    return {
      prompt: t(
        `Estimate the ground-state energy of $${ionTex(Z)}$ ($Z = ${Z}$) to first order in the electron repulsion. Take $13.6\\ \\mathrm{eV}$ for the Rydberg energy.`,
        `把电子排斥计到一级，估计 $${ionTex(Z)}$（$Z = ${Z}$）的基态能量。里德伯能量取 $13.6\\ \\mathrm{eV}$。`,
      ),
      answer: E,
      unit: "eV",
      mistakes: [
        miss(-27.2 * Z * Z, "That leaves out the repulsion altogether.", "这完全漏掉了排斥。"),
        miss(-27.2 * Z * Z - rep, "Repulsion raises the energy: add (5Z/4)(13.6 eV).", "排斥使能量升高：要加上 (5Z/4)(13.6 eV)。"),
        miss(-27.2 * Z * Z + rep / 2, "⟨V_ee⟩ = (5Z/8)(27.2 eV) = (5Z/4)(13.6 eV).", "⟨V_ee⟩ = (5Z/8)(27.2 eV) = (5Z/4)(13.6 eV)。"),
      ],
      reason: t(
        `Unperturbed: $-27.2 \\times ${Z * Z} = ${sh(-27.2 * Z * Z)}\\ \\mathrm{eV}$. Repulsion: $\\tfrac54 \\times ${Z} \\times 13.6 = ${sh(rep)}\\ \\mathrm{eV}$. So $E \\approx ${qv(E, "eV")}$.`,
        `未微扰：$-27.2 \\times ${Z * Z} = ${sh(-27.2 * Z * Z)}\\ \\mathrm{eV}$。排斥：$\\tfrac54 \\times ${Z} \\times 13.6 = ${sh(rep)}\\ \\mathrm{eV}$。所以 $E \\approx ${qv(E, "eV")}$。`,
      ),
      check: t(
        `The correction is $${sh((rep / (27.2 * Z * Z)) * 100, 2)}\\%$ of the unperturbed energy, $\\tfrac{5}{8Z}$; for helium the result, $-74.8\\ \\mathrm{eV}$, is within $6\\%$ of the measured $-79.0\\ \\mathrm{eV}$. ✓`,
        `修正是未微扰能量的 $${sh((rep / (27.2 * Z * Z)) * 100, 2)}\\%$，即 $\\tfrac{5}{8Z}$；对氦原子结果 $-74.8\\ \\mathrm{eV}$ 与实测 $-79.0\\ \\mathrm{eV}$ 相差不到 $6\\%$。✓`,
      ),
    };
  },
);

const screenCases: readonly { Z: number; ion: boolean }[] = [
  { Z: 2, ion: false },
  { Z: 2, ion: true },
  { Z: 3, ion: false },
  { Z: 3, ion: true },
  { Z: 1, ion: false },
  { Z: 4, ion: true },
  { Z: 5, ion: false },
  { Z: 6, ion: true },
  { Z: 8, ion: false },
  { Z: 10, ion: true },
  { Z: 4, ion: false },
  { Z: 7, ion: true },
];

const screenKP = quantityKP(
  "variational-estimate-for-helium",
  t("The variational estimate for helium", "氦原子的变分估计"),
  t(
    `${heliumIntro.en}

Each electron partly **screens** the nucleus from the other. Try hydrogen-like $1s$ orbitals with an effective charge $Z_{\\text{eff}}$ as the parameter; minimizing $\\langle H\\rangle$ gives

$$Z_{\\text{eff}} = Z - \\frac{5}{16}, \\qquad E = -27.2Z_{\\text{eff}}^2\\ \\mathrm{eV}.$$

For helium, $Z_{\\text{eff}} = 1.69$ and $E = -77.5\\ \\mathrm{eV}$, an upper bound $1.5\\ \\mathrm{eV}$ above the truth. The **ionization energy** follows by subtracting from the energy $-13.6Z^2\\ \\mathrm{eV}$ of the ion left behind.

> **Watch out.** The ion left after ionization has one electron and no screening: its energy uses the full $Z$, not $Z_{\\text{eff}}$.`,
    `${heliumIntro.zh}

每个电子都对另一个电子部分**屏蔽**原子核。试取有效电荷 $Z_{\\text{eff}}$ 为参数的类氢 $1s$ 轨道；使 $\\langle H\\rangle$ 最小得

$$Z_{\\text{eff}} = Z - \\frac{5}{16}, \\qquad E = -27.2Z_{\\text{eff}}^2\\ \\mathrm{eV}。$$

对氦原子，$Z_{\\text{eff}} = 1.69$，$E = -77.5\\ \\mathrm{eV}$，这个上界比真实值高 $1.5\\ \\mathrm{eV}$。**电离能**则由剩下离子的能量 $-13.6Z^2\\ \\mathrm{eV}$ 减去它得到。

> **注意。** 电离后剩下的离子只有一个电子，没有屏蔽：它的能量用完整的 $Z$，不是 $Z_{\\text{eff}}$。`,
  ),
  screenCases,
  ({ Z, ion }) => {
    const Zeff = Z - 5 / 16;
    const E = -27.2 * Zeff * Zeff;
    const I = -13.6 * Z * Z - E;
    return ion
      ? {
          prompt: t(
            `Use the variational estimate with screened $1s$ orbitals to find the energy needed to remove one electron from $${ionTex(Z)}$ ($Z = ${Z}$). Take $13.6\\ \\mathrm{eV}$ for the Rydberg energy.`,
            `用带屏蔽的 $1s$ 轨道的变分估计，求从 $${ionTex(Z)}$（$Z = ${Z}$）移走一个电子所需的能量。里德伯能量取 $13.6\\ \\mathrm{eV}$。`,
          ),
          answer: I,
          unit: "eV",
          mistakes: [
            miss(
              -E,
              "The ion left behind is still bound: subtract its energy, −13.6Z² eV.",
              "剩下的离子仍是束缚的：要减去它的能量 −13.6Z² eV。",
            ),
            miss(
              -13.6 * Zeff * Zeff - E,
              "The remaining ion has no screening: use Z, not Z_eff.",
              "剩下的离子没有屏蔽：要用 Z，不是 Z_eff。",
            ),
            miss(
              13.6 * Z * Z,
              "That is the energy to remove the last electron of the ion, not the first.",
              "这是移走离子最后一个电子的能量，不是第一个。",
            ),
          ],
          reason: t(
            `$Z_{\\text{eff}} = ${Z} - \\tfrac{5}{16} = ${sh(Zeff, 4)}$, $E = -27.2 \\times ${sh(Zeff, 4)}^2 = ${sh(E)}\\ \\mathrm{eV}$. The ion has $-13.6 \\times ${Z * Z} = ${sh(-13.6 * Z * Z)}\\ \\mathrm{eV}$, so $I = ${sh(-13.6 * Z * Z)} - (${sh(E)}) = ${qv(I, "eV")}$.`,
            `$Z_{\\text{eff}} = ${Z} - \\tfrac{5}{16} = ${sh(Zeff, 4)}$，$E = -27.2 \\times ${sh(Zeff, 4)}^2 = ${sh(E)}\\ \\mathrm{eV}$。离子的能量为 $-13.6 \\times ${Z * Z} = ${sh(-13.6 * Z * Z)}\\ \\mathrm{eV}$，所以 $I = ${sh(-13.6 * Z * Z)} - (${sh(E)}) = ${qv(I, "eV")}$。`,
          ),
          check: t(
            `For helium this gives $23.1\\ \\mathrm{eV}$ against the measured $24.6\\ \\mathrm{eV}$; the two-electron atom costs less to ionize than the ion's last electron, $${sh(13.6 * Z * Z)}\\ \\mathrm{eV}$. ✓`,
            `对氦原子这给出 $23.1\\ \\mathrm{eV}$，实测为 $24.6\\ \\mathrm{eV}$；电离双电子原子所需能量小于移走离子最后一个电子的 $${sh(13.6 * Z * Z)}\\ \\mathrm{eV}$。✓`,
          ),
        }
      : {
          prompt: t(
            `Use hydrogen-like $1s$ orbitals with the best effective charge to estimate the ground-state energy of $${ionTex(Z)}$ ($Z = ${Z}$). Take $13.6\\ \\mathrm{eV}$ for the Rydberg energy.`,
            `用有效电荷最佳的类氢 $1s$ 轨道，估计 $${ionTex(Z)}$（$Z = ${Z}$）的基态能量。里德伯能量取 $13.6\\ \\mathrm{eV}$。`,
          ),
          answer: E,
          unit: "eV",
          mistakes: [
            miss(-27.2 * Z * Z, "Without screening, Z_eff = Z: that ignores the repulsion.", "没有屏蔽时 Z_eff = Z：这忽略了排斥。"),
            miss(
              -27.2 * (Z - 5 / 8) ** 2,
              "The best effective charge is Z − 5/16, not Z − 5/8.",
              "最佳有效电荷是 Z − 5/16，不是 Z − 5/8。",
            ),
            miss(-13.6 * Zeff * Zeff, "There are two electrons, each with −13.6Z_eff² eV.", "有两个电子，各为 −13.6Z_eff² eV。"),
          ],
          reason: t(
            `$Z_{\\text{eff}} = ${Z} - \\tfrac{5}{16} = ${sh(Zeff, 4)}$, so $E = -27.2 \\times ${sh(Zeff, 4)}^2 = ${qv(E, "eV")}$.`,
            `$Z_{\\text{eff}} = ${Z} - \\tfrac{5}{16} = ${sh(Zeff, 4)}$，所以 $E = -27.2 \\times ${sh(Zeff, 4)}^2 = ${qv(E, "eV")}$。`,
          ),
          check: t(
            `Expanding, $-27.2(Z - \\tfrac5{16})^2 = -27.2Z^2 + 17.0Z - 2.66$: $2.66\\ \\mathrm{eV}$ below the first-order result $${sh(-27.2 * Z * Z + 17 * Z)}\\ \\mathrm{eV}$, so a better upper bound. ✓`,
            `展开得 $-27.2(Z - \\tfrac5{16})^2 = -27.2Z^2 + 17.0Z - 2.66$：比一级微扰结果 $${sh(-27.2 * Z * Z + 17 * Z)}\\ \\mathrm{eV}$ 低 $2.66\\ \\mathrm{eV}$，所以是更好的上界。✓`,
          ),
        };
  },
);

/** heliumAndTwoElectronAtoms is the topic of helium-like atoms: the ground state without repulsion, at first order, and by the variational method. */
export const heliumAndTwoElectronAtoms: TopicDef = {
  id: "helium-and-two-electron-atoms",
  title: t("Helium and Two-Electron Atoms", "氦原子与双电子原子"),
  summary: t(
    "Estimate the energies of helium and helium-like ions without the electron repulsion, with the repulsion at first order, (5Z/4)(13.6 eV), and by screened orbitals with Z_eff = Z − 5/16, and find ionization energies.",
    "分别在忽略电子排斥、一级排斥 (5Z/4)(13.6 eV)、以及有效电荷 Z_eff = Z − 5/16 的屏蔽轨道下估计氦与类氦离子的能量，并求电离能。",
  ),
  strand: "modern",
  prerequisites: [
    "identical-particles-and-exchange",
    "variational-principle",
    "nondegenerate-perturbation-theory",
    "hydrogen-radial-wave-functions",
  ],
  encompasses: [],
  intro: t(
    `With a second electron, the atom can no longer be solved exactly: the electrons repel each other, and that term spoils the separation of variables.

Helium is the proving ground for approximation methods. Ignoring the repulsion misses by thirty electronvolts; perturbation theory and a variational guess bring the error down to one or two.

In this lesson we estimate the energy of helium and its relatives.`,
    `多了一个电子，原子就再也无法精确求解：电子之间相互排斥，这一项破坏了变量分离。

氦原子是检验近似方法的试金石。忽略排斥会差三十电子伏；微扰论和一个变分猜测把误差缩小到一两个电子伏。

这节课估计氦原子及其同类的能量。`,
  ),
  knowledgePoints: [bareKP, repelKP, screenKP],
};

// The WKB approximation

const wkbIntro = {
  en: `Where the potential changes slowly compared with the wavelength, the **WKB approximation** writes

$$\\psi \\approx \\frac{C}{\\sqrt{p(x)}}e^{\\pm\\frac i\\hbar\\int p\\,dx}, \\qquad p(x) = \\sqrt{2m[E - V(x)]},$$

an oscillating wave whose wavelength follows the local momentum. Where $E < V$, $p$ is imaginary and $\\psi$ grows or decays as $e^{\\pm\\int\\kappa\\,dx}$, with $\\kappa = \\sqrt{2m(V - E)}/\\hbar$. The points where $E = V$ are the classical **turning points**.`,
  zh: `在势相对于波长变化缓慢的地方，**WKB 近似**写成

$$\\psi \\approx \\frac{C}{\\sqrt{p(x)}}e^{\\pm\\frac i\\hbar\\int p\\,dx}, \\qquad p(x) = \\sqrt{2m[E - V(x)]}，$$

这是一列振荡的波，波长随局部动量变化。在 $E < V$ 处，$p$ 为虚数，$\\psi$ 按 $e^{\\pm\\int\\kappa\\,dx}$ 增长或衰减，$\\kappa = \\sqrt{2m(V - E)}/\\hbar$。$E = V$ 的点是经典**转折点**。`,
};

const emitCases: readonly { phi: number; F: number }[] = [
  { phi: 4.5, F: 5 },
  { phi: 4.5, F: 10 },
  { phi: 4.5, F: 3 },
  { phi: 5, F: 8 },
  { phi: 4, F: 4 },
  { phi: 3, F: 2 },
  { phi: 5, F: 4 },
  { phi: 4.5, F: 6 },
  { phi: 2, F: 1 },
  { phi: 4, F: 10 },
  { phi: 3.5, F: 3 },
  { phi: 5, F: 12 },
];

const emitKP = quantityKP(
  "field-emission-through-a-triangular-barrier",
  t("Field emission through a triangular barrier", "穿过三角形势垒的场致发射"),
  t(
    `${wkbIntro.en}

Through a barrier the WKB transmission is

$$T \\approx e^{-2\\gamma}, \\qquad \\gamma = \\int_{x_1}^{x_2}\\kappa\\,dx.$$

A strong field $\\mathcal E$ pulls electrons out of a metal of work function $\\phi$: outside, $V - E = \\phi - e\\mathcal Ex$, a triangle of width $\\phi/e\\mathcal E$. Integrating,

$$2\\gamma = \\frac43\\cdot\\frac{\\phi^{3/2}}{e\\mathcal E\\sqrt{\\hbar^2/2m}},$$

with $\\phi$ in eV, $e\\mathcal E$ in eV/nm and $\\sqrt{\\hbar^2/2m} = 0.195\\ \\mathrm{eV^{1/2}{\\cdot}nm}$. This is the **Fowler–Nordheim** law behind field-emission microscopes.

> **Watch out.** $T = e^{-2\\gamma}$, with the factor 2: $\\gamma$ is the decay of $\\psi$, and $T$ goes as $|\\psi|^2$.`,
    `${wkbIntro.zh}

穿过势垒时，WKB 透射系数为

$$T \\approx e^{-2\\gamma}, \\qquad \\gamma = \\int_{x_1}^{x_2}\\kappa\\,dx。$$

强电场 $\\mathcal E$ 把电子从逸出功为 $\\phi$ 的金属中拉出：在金属外 $V - E = \\phi - e\\mathcal Ex$，是宽为 $\\phi/e\\mathcal E$ 的三角形。积分得

$$2\\gamma = \\frac43\\cdot\\frac{\\phi^{3/2}}{e\\mathcal E\\sqrt{\\hbar^2/2m}}，$$

其中 $\\phi$ 以 eV、$e\\mathcal E$ 以 eV/nm 为单位，$\\sqrt{\\hbar^2/2m} = 0.195\\ \\mathrm{eV^{1/2}{\\cdot}nm}$。这就是场致发射显微镜背后的**福勒–诺德海姆**定律。

> **注意。** $T = e^{-2\\gamma}$，带因子 2：$\\gamma$ 是 $\\psi$ 的衰减，而 $T$ 按 $|\\psi|^2$ 变化。`,
  ),
  emitCases,
  ({ phi, F }) => {
    const g2 = ((4 / 3) * phi ** 1.5) / (F * Math.sqrt(HB2M));
    const T = Math.exp(-g2);
    return {
      prompt: t(
        `A metal with work function $${phi}\\ \\mathrm{eV}$ is in a field of $${F}\\ \\mathrm{V/nm}$. Use the WKB approximation to find the probability that an electron at the Fermi level tunnels out when it strikes the surface. Take $\\hbar^2/2m = 0.0381\\ \\mathrm{eV{\\cdot}nm^2}$.`,
        `逸出功为 $${phi}\\ \\mathrm{eV}$ 的金属处在 $${F}\\ \\mathrm{V/nm}$ 的电场中。用 WKB 近似求费米能级上的电子撞击表面时隧穿出去的概率。取 $\\hbar^2/2m = 0.0381\\ \\mathrm{eV{\\cdot}nm^2}$。`,
      ),
      answer: T,
      unit: "",
      mistakes: [
        miss(Math.exp(-g2 / 2), "T = e^(−2γ): the factor 2 comes from |ψ|².", "T = e^(−2γ)：因子 2 来自 |ψ|²。"),
        miss(
          Math.exp(-2 * g2),
          "2γ is already (4/3)φ^(3/2)/(eℰ√(ħ²/2m)); don't double it again.",
          "2γ 已经是 (4/3)φ^(3/2)/(eℰ√(ħ²/2m))；不要再乘 2。",
        ),
        miss(
          Math.exp(-((4 / 3) * phi ** 1.5) / (F * HB2M)),
          "κ = √((V − E)/(ħ²/2m)): take the square root of ħ²/2m.",
          "κ = √((V − E)/(ħ²/2m))：ħ²/2m 要开平方。",
        ),
      ],
      reason: t(
        `$2\\gamma = \\dfrac43\\cdot\\dfrac{${phi}^{3/2}}{${F} \\times 0.195} = ${sh(g2)}$, so $T \\approx e^{-${sh(g2)}} = ${qv(T, "")}$.`,
        `$2\\gamma = \\dfrac43\\cdot\\dfrac{${phi}^{3/2}}{${F} \\times 0.195} = ${sh(g2)}$，所以 $T \\approx e^{-${sh(g2)}} = ${qv(T, "")}$。`,
      ),
      check: t(
        `The barrier is $\\phi/e\\mathcal E = ${sh(phi / F)}\\ \\mathrm{nm}$ wide; a rectangle of height $\\phi$ and two thirds of that width gives the same $2\\gamma = 2\\sqrt{\\phi/0.0381} \\times ${sh((2 / 3) * (phi / F))} = ${sh(2 * Math.sqrt(phi / HB2M) * ((2 / 3) * (phi / F)))}$. ✓`,
        `势垒宽 $\\phi/e\\mathcal E = ${sh(phi / F)}\\ \\mathrm{nm}$；高 $\\phi$、宽为其三分之二的矩形给出相同的 $2\\gamma = 2\\sqrt{\\phi/0.0381} \\times ${sh((2 / 3) * (phi / F))} = ${sh(2 * Math.sqrt(phi / HB2M) * ((2 / 3) * (phi / F)))}$。✓`,
      ),
    };
  },
);

/** vSvg draws the V-shaped well V = F|x| with an energy level, its turning points and the allowed region. */
const vSvg = (): string => {
  const ox = 170;
  const oy = 170;
  const s = 120;
  const yE = oy - 80;
  const a = (80 / s) * 140;
  const parts = [
    svgOpen(340, 200),
    `<line x1="20" y1="${oy}" x2="325" y2="${oy}" stroke-width="1"/>`,
    `<polygon points="325,${oy} 317,${oy - 4} 317,${oy + 4}" fill="currentColor" stroke="none"/>`,
    svgText(330, oy + 16, "x"),
    `<line x1="${ox}" y1="${oy + 6}" x2="${ox}" y2="14" stroke-width="1"/>`,
    `<polygon points="${ox},10 ${ox - 4},18 ${ox + 4},18" fill="currentColor" stroke="none"/>`,
    svgText(ox + 10, 18, "V", "start"),
    `<polygon points="${ox - a},${yE} ${ox},${oy} ${ox + a},${yE}" fill="currentColor" fill-opacity="0.12" stroke="none"/>`,
    polyline(
      [
        [ox - 140, oy - s],
        [ox, oy],
        [ox + 140, oy - s],
      ],
      ' stroke-width="2"',
    ),
    `<line x1="${ox - 150}" y1="${yE}" x2="${ox + 150}" y2="${yE}" stroke-width="2"/>`,
    svgText(ox + 155, yE + 4, "E", "start"),
    `<line x1="${ox - a}" y1="${yE}" x2="${ox - a}" y2="${oy}" stroke-dasharray="4 3" stroke-width="1"/>`,
    `<line x1="${ox + a}" y1="${yE}" x2="${ox + a}" y2="${oy}" stroke-dasharray="4 3" stroke-width="1"/>`,
    svgText(ox - a, oy + 16, "−a"),
    svgText(ox + a, oy + 16, "a"),
    "</svg>",
  ];
  return parts.join("");
};

const vFigure = fig(
  vSvg(),
  "A V-shaped potential V = F|x| with a horizontal energy line E cutting it at the turning points x = −a and x = a, marked by dashed lines. The classically allowed region between them, below E and above V, is shaded.",
  "V 形势 V = F|x|，水平能量线 E 在转折点 x = −a 与 x = a 处与它相交，以虚线标出。两点之间位于 E 之下、V 之上的经典允许区域涂上阴影。",
);

const vCases: readonly { F: number; n: number }[] = [
  { F: 1, n: 1 },
  { F: 1, n: 2 },
  { F: 2, n: 1 },
  { F: 5, n: 3 },
  { F: 0.5, n: 1 },
  { F: 2, n: 4 },
  { F: 10, n: 1 },
  { F: 3, n: 2 },
  { F: 1, n: 5 },
  { F: 4, n: 3 },
  { F: 0.2, n: 2 },
  { F: 8, n: 2 },
];

const vE = (F: number, k: number): number => (((3 * Math.PI) / 4) * k * F * Math.sqrt(HB2M)) ** (2 / 3);

const vKP = quantityKP(
  "wkb-energies-of-a-v-shaped-well",
  t("WKB energies of a V-shaped well", "V 形势阱的 WKB 能量"),
  t(
    `${wkbIntro.en}

Between two smooth turning points, matching the WKB waves to the decaying tails gives the **quantization rule**

$$\\int_{x_1}^{x_2}p(x)\\,dx = \\left(n - \\frac12\\right)\\pi\\hbar, \\qquad n = 1, 2, 3, \\ldots$$

For $V = F|x|$ the turning points are $\\pm a$, $a = E/F$, and the integral is $\\dfrac43\\sqrt{2m}\\,\\dfrac{E^{3/2}}{F}$, so

$$E_n = \\left[\\frac{3\\pi}{4}\\left(n - \\frac12\\right)F\\sqrt{\\frac{\\hbar^2}{2m}}\\right]^{2/3}.$$

{{figure 0}}

> **Watch out.** The rule has $n - \\tfrac12$, not $n$: each smooth turning point lets the wave leak a quarter wavelength into the wall.`,
    `${wkbIntro.zh}

在两个光滑转折点之间，把 WKB 波与衰减的尾巴相衔接，得到**量子化条件**

$$\\int_{x_1}^{x_2}p(x)\\,dx = \\left(n - \\frac12\\right)\\pi\\hbar, \\qquad n = 1, 2, 3, \\ldots$$

对 $V = F|x|$，转折点为 $\\pm a$，$a = E/F$，积分为 $\\dfrac43\\sqrt{2m}\\,\\dfrac{E^{3/2}}{F}$，所以

$$E_n = \\left[\\frac{3\\pi}{4}\\left(n - \\frac12\\right)F\\sqrt{\\frac{\\hbar^2}{2m}}\\right]^{2/3}。$$

{{figure 0}}

> **注意。** 条件中是 $n - \\tfrac12$，不是 $n$：每个光滑转折点让波向墙内渗入四分之一波长。`,
  ),
  vCases,
  ({ F, n }) => {
    const E = vE(F, n - 0.5);
    return {
      prompt: t(
        `An electron is in the potential $V = F|x|$ with $F = ${F}\\ \\mathrm{eV/nm}$. Use the WKB approximation to find the energy of the state $n = ${n}$. Take $\\sqrt{\\hbar^2/2m} = 0.195\\ \\mathrm{eV^{1/2}{\\cdot}nm}$.`,
        `电子处在势 $V = F|x|$ 中，$F = ${F}\\ \\mathrm{eV/nm}$。用 WKB 近似求 $n = ${n}$ 态的能量。取 $\\sqrt{\\hbar^2/2m} = 0.195\\ \\mathrm{eV^{1/2}{\\cdot}nm}$。`,
      ),
      answer: E,
      unit: "eV",
      mistakes: [
        miss(vE(F, n), "Two smooth turning points give n − ½, not n.", "两个光滑转折点给出 n − ½，不是 n。"),
        miss(vE(2 * F, n - 0.5), "The integral runs from −a to a: both halves of the well count.", "积分从 −a 到 a：势阱的两半都要计入。"),
        miss(vE(F, n - 0.25), "n − ¼ is for one hard wall and one smooth turning point.", "n − ¼ 适用于一侧硬墙、一侧光滑转折点。"),
      ],
      reason: t(
        `$E_${n} = \\left[\\dfrac{3\\pi}{4} \\times ${sh(n - 0.5)} \\times ${F} \\times 0.195\\right]^{2/3} = ${sh(((3 * Math.PI) / 4) * (n - 0.5) * F * Math.sqrt(HB2M))}^{2/3} = ${qv(E, "eV")}$.`,
        `$E_${n} = \\left[\\dfrac{3\\pi}{4} \\times ${sh(n - 0.5)} \\times ${F} \\times 0.195\\right]^{2/3} = ${sh(((3 * Math.PI) / 4) * (n - 0.5) * F * Math.sqrt(HB2M))}^{2/3} = ${qv(E, "eV")}$。`,
      ),
      check: t(
        `The turning points are at $a = E/F = ${qv(E / F, "nm")}$, and $\\tfrac43 E^{3/2}/(F \\times 0.195) = ${sh(((4 / 3) * E ** 1.5) / (F * Math.sqrt(HB2M)))} = (${n} - \\tfrac12)\\pi$. ✓`,
        `转折点在 $a = E/F = ${qv(E / F, "nm")}$，且 $\\tfrac43 E^{3/2}/(F \\times 0.195) = ${sh(((4 / 3) * E ** 1.5) / (F * Math.sqrt(HB2M)))} = (${n} - \\tfrac12)\\pi$。✓`,
      ),
    };
  },
  [vFigure],
);

type Walls = "oscillator" | "half" | "box";
const wallCases: readonly { w: Walls; x: number; n: number }[] = [
  { w: "oscillator", x: 20, n: 1 },
  { w: "half", x: 20, n: 1 },
  { w: "box", x: 1, n: 2 },
  { w: "oscillator", x: 50, n: 3 },
  { w: "half", x: 10, n: 2 },
  { w: "box", x: 0.5, n: 1 },
  { w: "oscillator", x: 8, n: 5 },
  { w: "half", x: 40, n: 3 },
  { w: "box", x: 2, n: 3 },
  { w: "oscillator", x: 100, n: 2 },
  { w: "half", x: 25, n: 4 },
  { w: "box", x: 1.5, n: 4 },
];

const wallKP = quantityKP(
  "wkb-quantization-with-hard-walls",
  t("WKB quantization with hard walls", "有硬墙时的 WKB 量子化"),
  t(
    `${wkbIntro.en}

The constant in the quantization rule depends on the kind of turning point: a smooth one costs a quarter wavelength, a vertical wall none. So

$$\\int p\\,dx = \\begin{cases}(n - \\frac12)\\pi\\hbar & \\text{two smooth turning points}\\\\ (n - \\frac14)\\pi\\hbar & \\text{one wall, one smooth}\\\\ n\\pi\\hbar & \\text{two walls}\\end{cases}$$

with $n = 1, 2, 3, \\ldots$ For the oscillator $\\int p\\,dx = \\pi E/\\omega$, giving $E = (n - \\tfrac12)\\hbar\\omega$; for the **half oscillator**, with a wall at $x = 0$, the integral is half as large, giving $E = (2n - \\tfrac12)\\hbar\\omega$. For the infinite well, $E = n^2\\pi^2\\hbar^2/2mL^2$. All three are exact.

> **Watch out.** Here $n$ starts at $1$, so the oscillator's ground state is $n = 1$, $E = \\tfrac12\\hbar\\omega$.`,
    `${wkbIntro.zh}

量子化条件中的常数取决于转折点的种类：光滑转折点占四分之一波长，竖直的墙不占。所以

$$\\int p\\,dx = \\begin{cases}(n - \\frac12)\\pi\\hbar & \\text{两个光滑转折点}\\\\ (n - \\frac14)\\pi\\hbar & \\text{一侧墙、一侧光滑}\\\\ n\\pi\\hbar & \\text{两侧都是墙}\\end{cases}$$

$n = 1, 2, 3, \\ldots$ 对谐振子 $\\int p\\,dx = \\pi E/\\omega$，得 $E = (n - \\tfrac12)\\hbar\\omega$；对在 $x = 0$ 处有墙的**半谐振子**，积分只有一半，得 $E = (2n - \\tfrac12)\\hbar\\omega$。对无限深势阱，$E = n^2\\pi^2\\hbar^2/2mL^2$。三者都是精确的。

> **注意。** 这里 $n$ 从 $1$ 开始，所以谐振子的基态是 $n = 1$，$E = \\tfrac12\\hbar\\omega$。`,
  ),
  wallCases,
  ({ w, x, n }) => {
    if (w === "box") {
      const E = (BOX * n * n) / (x * x);
      return {
        prompt: t(
          `Use the WKB quantization rule to find the energy of the state $n = ${n}$ of an electron in an infinite well of width $${x}\\ \\mathrm{nm}$. Take $\\pi^2\\hbar^2/2m = 0.376\\ \\mathrm{eV{\\cdot}nm^2}$.`,
          `用 WKB 量子化条件求宽 $${x}\\ \\mathrm{nm}$ 的无限深势阱中电子 $n = ${n}$ 态的能量。取 $\\pi^2\\hbar^2/2m = 0.376\\ \\mathrm{eV{\\cdot}nm^2}$。`,
        ),
        answer: E,
        unit: "eV",
        mistakes: [
          miss(
            (BOX * (n - 0.5) ** 2) / (x * x),
            "Two walls have no quarter-wavelength leak: use nπħ.",
            "两侧都是墙，没有四分之一波长的渗入：要用 nπħ。",
          ),
          miss((BOX * (n - 0.25) ** 2) / (x * x), "n − ¼ is for one wall; here there are two.", "n − ¼ 适用于一侧墙；这里两侧都是。"),
        ],
        reason: t(
          `$\\int_0^L p\\,dx = pL = n\\pi\\hbar$, so $E = \\dfrac{p^2}{2m} = n^2\\dfrac{\\pi^2\\hbar^2}{2mL^2} = ${n * n} \\times \\dfrac{0.376}{${x}^2} = ${qv(E, "eV")}$.`,
          `$\\int_0^L p\\,dx = pL = n\\pi\\hbar$，所以 $E = \\dfrac{p^2}{2m} = n^2\\dfrac{\\pi^2\\hbar^2}{2mL^2} = ${n * n} \\times \\dfrac{0.376}{${x}^2} = ${qv(E, "eV")}$。`,
        ),
        check: t("This is exactly the energy of the infinite well. ✓", "这正是无限深势阱的精确能量。✓"),
      };
    }
    const half = w === "half";
    const E = half ? (2 * n - 0.5) * x : (n - 0.5) * x;
    return {
      prompt: half
        ? t(
            `A particle moves in the half oscillator, $V = \\tfrac12m\\omega^2x^2$ for $x > 0$ and a hard wall at $x = 0$, with $\\hbar\\omega = ${x}\\ \\mathrm{meV}$. Use the WKB approximation to find the energy of the state $n = ${n}$, counting from $n = 1$.`,
            `粒子在半谐振子中运动：$x > 0$ 时 $V = \\tfrac12m\\omega^2x^2$，$x = 0$ 处是硬墙，$\\hbar\\omega = ${x}\\ \\mathrm{meV}$。用 WKB 近似求 $n = ${n}$ 态（从 $n = 1$ 数起）的能量。`,
          )
        : t(
            `A particle is in a harmonic oscillator with $\\hbar\\omega = ${x}\\ \\mathrm{meV}$. Use the WKB approximation to find the energy of the state $n = ${n}$, counting from $n = 1$.`,
            `粒子处在 $\\hbar\\omega = ${x}\\ \\mathrm{meV}$ 的谐振子中。用 WKB 近似求 $n = ${n}$ 态（从 $n = 1$ 数起）的能量。`,
          ),
      answer: E,
      unit: "meV",
      mistakes: half
        ? [
            miss((n - 0.5) * x, "That is the full oscillator; the wall halves the integral.", "这是完整谐振子；墙使积分减半。"),
            miss((2 * n - 1) * x, "With a hard wall the rule is (n − ¼)πħ, not (n − ½)πħ.", "有硬墙时条件是 (n − ¼)πħ，不是 (n − ½)πħ。"),
          ]
        : [
            miss(n * x, "Two smooth turning points give n − ½.", "两个光滑转折点给出 n − ½。"),
            miss(
              (n + 0.5) * x,
              "Counting from n = 1, the ground state is ½ħω: E = (n − ½)ħω.",
              "从 n = 1 数起，基态为 ½ħω：E = (n − ½)ħω。",
            ),
          ],
      reason: half
        ? t(
            `$\\int_0^a p\\,dx = \\dfrac{\\pi E}{2\\omega} = \\left(n - \\tfrac14\\right)\\pi\\hbar$ gives $E = (2n - \\tfrac12)\\hbar\\omega = ${sh(2 * n - 0.5)} \\times ${x} = ${qv(E, "meV")}$.`,
            `由 $\\int_0^a p\\,dx = \\dfrac{\\pi E}{2\\omega} = \\left(n - \\tfrac14\\right)\\pi\\hbar$ 得 $E = (2n - \\tfrac12)\\hbar\\omega = ${sh(2 * n - 0.5)} \\times ${x} = ${qv(E, "meV")}$。`,
          )
        : t(
            `$\\int_{-a}^a p\\,dx = \\dfrac{\\pi E}{\\omega} = \\left(n - \\tfrac12\\right)\\pi\\hbar$ gives $E = (n - \\tfrac12)\\hbar\\omega = ${sh(n - 0.5)} \\times ${x} = ${qv(E, "meV")}$.`,
            `由 $\\int_{-a}^a p\\,dx = \\dfrac{\\pi E}{\\omega} = \\left(n - \\tfrac12\\right)\\pi\\hbar$ 得 $E = (n - \\tfrac12)\\hbar\\omega = ${sh(n - 0.5)} \\times ${x} = ${qv(E, "meV")}$。`,
          ),
      check: half
        ? t(
            `The half oscillator keeps the odd states of the full one, which vanish at $x = 0$: odd state number ${n} has $(2n - \\tfrac12)\\hbar\\omega = ${sh(2 * n - 0.5)}\\hbar\\omega$, exactly. ✓`,
            `半谐振子保留完整谐振子中在 $x = 0$ 处为零的奇态：其中第 ${n} 个为 $(2n - \\tfrac12)\\hbar\\omega = ${sh(2 * n - 0.5)}\\hbar\\omega$，完全精确。✓`,
          )
        : t(
            `This is exactly the oscillator's energy $(N + \\tfrac12)\\hbar\\omega$ with $N = n - 1 = ${n - 1}$. ✓`,
            `这正是谐振子的精确能量 $(N + \\tfrac12)\\hbar\\omega$，其中 $N = n - 1 = ${n - 1}$。✓`,
          ),
    };
  },
);

/** wkbApproximation is the topic of the WKB approximation: tunnelling through a triangular barrier and quantization rules. */
export const wkbApproximation: TopicDef = {
  id: "wkb-approximation",
  title: t("The WKB Approximation", "WKB 近似"),
  summary: t(
    "Use the WKB approximation to find the field-emission probability e^(−2γ) through a triangular barrier, the energies of a V-shaped well from ∫p dx = (n − ½)πħ, and the rules for hard walls.",
    "用 WKB 近似求穿过三角形势垒的场致发射概率 e^(−2γ)，由 ∫p dx = (n − ½)πħ 求 V 形势阱的能量，以及有硬墙时的规则。",
  ),
  strand: "modern",
  prerequisites: ["scattering-at-a-step", "quantum-harmonic-oscillator"],
  encompasses: [],
  intro: t(
    `When a potential varies slowly, a particle behaves locally like a free wave whose wavelength follows its classical momentum.

This semiclassical picture, the WKB approximation, turns hard differential equations into integrals. It gives tunnelling rates through barriers of any shape and energy levels from a simple quantization rule.

In this lesson we use the WKB approximation.`,
    `当势变化缓慢时，粒子在局部表现得像一列自由的波，波长随其经典动量变化。

这种半经典图像，即 WKB 近似，把困难的微分方程化成积分。它给出穿过任意形状势垒的隧穿率，并由一个简单的量子化条件给出能级。

这节课运用 WKB 近似。`,
  ),
  knowledgePoints: [emitKP, vKP, wallKP],
};

// Two-level systems and Rabi oscillations

const rabiIntro = {
  en: `Many systems act as if they had just two states $|a\\rangle$ and $|b\\rangle$, with energies $E_a < E_b$ and $\\hbar\\omega_0 = E_b - E_a$. Driving them with a field oscillating at $\\omega$ near $\\omega_0$ couples the states with a strength measured by the **Rabi frequency** $\\Omega$. Starting in $|a\\rangle$, the probability of $|b\\rangle$ is

$$P_b(t) = \\frac{\\Omega^2}{\\Omega'^2}\\sin^2\\frac{\\Omega't}{2}, \\qquad \\Omega' = \\sqrt{\\Omega^2 + \\Delta^2},$$

where $\\Delta = \\omega - \\omega_0$ is the **detuning**. Writing $f_R = \\Omega/2\\pi$ and $\\delta = \\Delta/2\\pi$ as ordinary frequencies, $P_b = \\dfrac{f_R^2}{f_R^2 + \\delta^2}\\sin^2\\!\\left(\\pi\\sqrt{f_R^2 + \\delta^2}\\,t\\right)$.`,
  zh: `许多系统表现得好像只有两个态 $|a\\rangle$ 与 $|b\\rangle$，能量 $E_a < E_b$，$\\hbar\\omega_0 = E_b - E_a$。用频率 $\\omega$ 接近 $\\omega_0$ 的振荡场驱动它们，就使两态以**拉比频率** $\\Omega$ 所衡量的强度耦合。从 $|a\\rangle$ 出发，处于 $|b\\rangle$ 的概率为

$$P_b(t) = \\frac{\\Omega^2}{\\Omega'^2}\\sin^2\\frac{\\Omega't}{2}, \\qquad \\Omega' = \\sqrt{\\Omega^2 + \\Delta^2}，$$

其中 $\\Delta = \\omega - \\omega_0$ 是**失谐**。把 $f_R = \\Omega/2\\pi$ 与 $\\delta = \\Delta/2\\pi$ 写成普通频率，$P_b = \\dfrac{f_R^2}{f_R^2 + \\delta^2}\\sin^2\\!\\left(\\pi\\sqrt{f_R^2 + \\delta^2}\\,t\\right)$。`,
};

const rabiFigure = fig(
  graph({ xMax: 3, xStep: 0.5, yMin: 0, yMax: 1, yStep: 0.25, xName: "fᵣt", yName: "P", xLabelEvery: 2, yLabelEvery: 2 }, [
    { kind: "line", points: sample((x) => Math.sin(Math.PI * x) ** 2, 3, 300), accent: true },
    { kind: "line", points: sample((x) => 0.5 * Math.sin(Math.PI * Math.SQRT2 * x) ** 2, 3, 300), dashed: true },
  ]),
  "Rabi oscillations: the probability of the upper state against time in units of 1/f_R. On resonance (solid) it swings fully between 0 and 1, reaching 1 at f_R t = ½, 3/2, 5/2. With a detuning equal to f_R (dashed) it swings faster but only up to ½.",
  "拉比振荡：上态的概率随时间（以 1/f_R 为单位）的变化。共振时（实线）它在 0 与 1 之间完全摆动，在 f_R t = ½、3/2、5/2 处达到 1。失谐等于 f_R 时（虚线）摆动更快，但最高只到 ½。",
);

const onCases: readonly { f: number; tn: number }[] = [
  { f: 10, tn: 20 },
  { f: 5, tn: 30 },
  { f: 20, tn: 10 },
  { f: 1, tn: 200 },
  { f: 50, tn: 4 },
  { f: 2, tn: 100 },
  { f: 8, tn: 40 },
  { f: 25, tn: 15 },
  { f: 4, tn: 75 },
  { f: 100, tn: 3 },
  { f: 15, tn: 25 },
  { f: 40, tn: 8 },
];

const onKP = quantityKP(
  "rabi-oscillation-on-resonance",
  t("Rabi oscillation on resonance", "共振时的拉比振荡"),
  t(
    `${rabiIntro.en}

On resonance, $\\Delta = 0$, the population swings completely between the two states:

$$P_b(t) = \\sin^2\\frac{\\Omega t}{2} = \\sin^2(\\pi f_Rt).$$

{{figure 0}}

> **Watch out.** The angle is $\\Omega t/2$, not $\\Omega t$: the populations go round once in $1/f_R$, but the state's amplitudes take twice as long.`,
    `${rabiIntro.zh}

共振时 $\\Delta = 0$，布居在两态之间完全摆动：

$$P_b(t) = \\sin^2\\frac{\\Omega t}{2} = \\sin^2(\\pi f_Rt)。$$

{{figure 0}}

> **注意。** 角度是 $\\Omega t/2$，不是 $\\Omega t$：布居每 $1/f_R$ 循环一次，而态的振幅要两倍长的时间。`,
  ),
  onCases,
  ({ f, tn }) => {
    const x = f * tn * 1e-3;
    const P = Math.sin(Math.PI * x) ** 2;
    return {
      prompt: t(
        `A two-level atom starts in its lower state and is driven exactly on resonance with Rabi frequency $f_R = \\Omega/2\\pi = ${f}\\ \\mathrm{MHz}$. Find the probability that it is in the upper state after $${tn}\\ \\mathrm{ns}$.`,
        `一个二能级原子从下态出发，以拉比频率 $f_R = \\Omega/2\\pi = ${f}\\ \\mathrm{MHz}$ 精确共振驱动。求 $${tn}\\ \\mathrm{ns}$ 后它处于上态的概率。`,
      ),
      answer: P,
      unit: "",
      mistakes: [
        miss(Math.sin(2 * Math.PI * x) ** 2, "The angle is Ωt/2 = πf_Rt, not Ωt.", "角度是 Ωt/2 = πf_Rt，不是 Ωt。"),
        miss(1 - P, "That is the probability of staying in the lower state.", "这是留在下态的概率。"),
        miss(
          Math.abs(Math.sin(Math.PI * x)),
          "The probability is the square of the amplitude sin(πf_Rt).",
          "概率是振幅 sin(πf_Rt) 的平方。",
        ),
      ],
      reason: t(
        `$\\pi f_Rt = \\pi \\times ${f} \\times 10^6 \\times ${tn} \\times 10^{-9} = ${sh(x)}\\pi$, so $P_b = \\sin^2(${sh(x)}\\pi) = ${qv(P, "")}$.`,
        `$\\pi f_Rt = \\pi \\times ${f} \\times 10^6 \\times ${tn} \\times 10^{-9} = ${sh(x)}\\pi$，所以 $P_b = \\sin^2(${sh(x)}\\pi) = ${qv(P, "")}$。`,
      ),
      check: t(
        `$P_a = \\cos^2(${sh(x)}\\pi) = ${sh(1 - P)}$, and $P_a + P_b = 1$. ✓`,
        `$P_a = \\cos^2(${sh(x)}\\pi) = ${sh(1 - P)}$，且 $P_a + P_b = 1$。✓`,
      ),
    };
  },
  [rabiFigure],
);

const detuneCases: readonly { f: number; d: number; max: boolean }[] = [
  { f: 10, d: 10, max: true },
  { f: 10, d: 0, max: false },
  { f: 10, d: 5, max: true },
  { f: 25, d: 0, max: false },
  { f: 5, d: 15, max: true },
  { f: 4, d: 0, max: false },
  { f: 20, d: 10, max: true },
  { f: 50, d: 0, max: false },
  { f: 2, d: 1, max: true },
  { f: 2.5, d: 0, max: false },
  { f: 8, d: 6, max: true },
  { f: 125, d: 0, max: false },
];

const detuneKP = quantityKP(
  "pi-pulses-and-detuning",
  t("π pulses and detuning", "π 脉冲与失谐"),
  t(
    `${rabiIntro.en}

Two consequences:

- On resonance, a **π pulse** of length $t_\\pi = \\dfrac{\\pi}{\\Omega} = \\dfrac{1}{2f_R}$ moves the system from $|a\\rangle$ to $|b\\rangle$ with certainty. Quantum computers flip qubits this way.
- Off resonance, the populations swing faster but never complete: the largest $P_b$ is $\\dfrac{f_R^2}{f_R^2 + \\delta^2}$.

{{figure 0}}

> **Watch out.** A pulse of $1/f_R$ is a $2\\pi$ pulse: it brings the system back to $|a\\rangle$.`,
    `${rabiIntro.zh}

两个推论：

- 共振时，长为 $t_\\pi = \\dfrac{\\pi}{\\Omega} = \\dfrac{1}{2f_R}$ 的 **π 脉冲**把系统从 $|a\\rangle$ 确定地移到 $|b\\rangle$。量子计算机就这样翻转量子比特。
- 失谐时，布居摆动更快但永远不完全：$P_b$ 的最大值为 $\\dfrac{f_R^2}{f_R^2 + \\delta^2}$。

{{figure 0}}

> **注意。** 长 $1/f_R$ 的脉冲是 $2\\pi$ 脉冲：它使系统回到 $|a\\rangle$。`,
  ),
  detuneCases,
  ({ f, d, max }) => {
    if (max) {
      const P = (f * f) / (f * f + d * d);
      return {
        prompt: t(
          `A two-level atom starting in its lower state is driven with Rabi frequency $f_R = ${f}\\ \\mathrm{MHz}$ and detuning $\\delta = ${d}\\ \\mathrm{MHz}$. What is the largest probability of finding it in the upper state?`,
          `一个从下态出发的二能级原子以拉比频率 $f_R = ${f}\\ \\mathrm{MHz}$、失谐 $\\delta = ${d}\\ \\mathrm{MHz}$ 驱动。在上态找到它的最大概率是多少？`,
        ),
        answer: P,
        unit: "",
        mistakes: [
          miss(Math.sqrt(P), "f_R/√(f_R² + δ²) is the largest amplitude; square it.", "f_R/√(f_R² + δ²) 是最大振幅；要平方。"),
          miss(1, "Only on resonance does the transfer complete.", "只有共振时转移才完全。"),
          miss((d * d) / (f * f + d * d), "The detuning reduces the transfer: f_R² is on top.", "失谐减小转移：分子是 f_R²。"),
        ],
        reason: t(
          `$P_{\\max} = \\dfrac{f_R^2}{f_R^2 + \\delta^2} = \\dfrac{${f}^2}{${f}^2 + ${d}^2} = ${qv(P, "")}$.`,
          `$P_{\\max} = \\dfrac{f_R^2}{f_R^2 + \\delta^2} = \\dfrac{${f}^2}{${f}^2 + ${d}^2} = ${qv(P, "")}$。`,
        ),
        check: t(
          `It is reached at $t = 1/(2\\sqrt{f_R^2 + \\delta^2}) = ${qv(1000 / (2 * Math.sqrt(f * f + d * d)), "ns")}$, sooner than on resonance, and it is less than $1$. ✓`,
          `它在 $t = 1/(2\\sqrt{f_R^2 + \\delta^2}) = ${qv(1000 / (2 * Math.sqrt(f * f + d * d)), "ns")}$ 时达到，比共振时更早，且小于 $1$。✓`,
        ),
      };
    }
    const tp = 1000 / (2 * f);
    return {
      prompt: t(
        `A qubit is driven on resonance with Rabi frequency $f_R = ${f}\\ \\mathrm{MHz}$. How long a pulse flips it from $|0\\rangle$ to $|1\\rangle$?`,
        `一个量子比特以拉比频率 $f_R = ${f}\\ \\mathrm{MHz}$ 共振驱动。多长的脉冲能把它从 $|0\\rangle$ 翻转到 $|1\\rangle$？`,
      ),
      answer: tp,
      unit: "ns",
      mistakes: [
        miss(2 * tp, "1/f_R is a 2π pulse, which returns the qubit to |0⟩.", "1/f_R 是 2π 脉冲，会使量子比特回到 |0⟩。"),
        miss(tp / 2, "A π/2 pulse makes an equal superposition, not a flip.", "π/2 脉冲产生等权叠加，而不是翻转。"),
        miss(tp / Math.PI, "t_π = π/Ω = 1/2f_R: f_R is not Ω.", "t_π = π/Ω = 1/2f_R：f_R 不是 Ω。"),
      ],
      reason: t(
        `$t_\\pi = \\dfrac{1}{2f_R} = \\dfrac{1}{2 \\times ${f} \\times 10^6\\ \\mathrm{Hz}} = ${qv(tp, "ns")}$.`,
        `$t_\\pi = \\dfrac{1}{2f_R} = \\dfrac{1}{2 \\times ${f} \\times 10^6\\ \\mathrm{Hz}} = ${qv(tp, "ns")}$。`,
      ),
      check: t(
        `At this time $\\pi f_Rt = \\pi/2$ and $P_1 = \\sin^2(\\pi/2) = 1$. ✓`,
        `此时 $\\pi f_Rt = \\pi/2$，$P_1 = \\sin^2(\\pi/2) = 1$。✓`,
      ),
    };
  },
  [rabiFigure],
);

const tunnelCases: readonly { A: number; period: boolean }[] = [
  { A: 0.0492, period: false },
  { A: 1, period: true },
  { A: 0.0492, period: true },
  { A: 5, period: false },
  { A: 0.2, period: true },
  { A: 10, period: false },
  { A: 0.5, period: true },
  { A: 0.01, period: false },
  { A: 2, period: true },
  { A: 0.1, period: false },
  { A: 20, period: true },
  { A: 0.004, period: false },
];

const tunnelKP = quantityKP(
  "tunnelling-in-a-double-well",
  t("Tunnelling back and forth in a double well", "双势阱中的来回隧穿"),
  t(
    `${rabiIntro.en}

A static coupling does the same. In a symmetric double well, such as the nitrogen of an ammonia molecule above or below its plane of hydrogens, let $|L\\rangle$ and $|R\\rangle$ have the same energy $E_0$ and be coupled by $-A$. The stationary states are $(|L\\rangle \\pm |R\\rangle)/\\sqrt2$ with energies $E_0 \\mp A$, split by $2A$. Starting in $|L\\rangle$,

$$P_R(t) = \\sin^2\\frac{At}{\\hbar},$$

so the particle tunnels across and back with period $T = \\dfrac{\\pi\\hbar}{A} = \\dfrac{h}{2A}$, and the splitting shows up as the frequency $\\nu = 2A/h$. For ammonia $2A = 0.0984\\ \\mathrm{meV}$, $\\nu = 23.8\\ \\mathrm{GHz}$: the first maser.

> **Watch out.** The splitting is $2A$, not $A$, and the period of $P_R$ is $h/2A$, the inverse of $\\nu$.`,
    `${rabiIntro.zh}

静态耦合也有同样效果。在对称双势阱中，例如氨分子的氮原子位于氢原子平面之上或之下，设 $|L\\rangle$ 与 $|R\\rangle$ 能量同为 $E_0$，以 $-A$ 耦合。定态为 $(|L\\rangle \\pm |R\\rangle)/\\sqrt2$，能量 $E_0 \\mp A$，分裂为 $2A$。从 $|L\\rangle$ 出发，

$$P_R(t) = \\sin^2\\frac{At}{\\hbar}，$$

所以粒子以周期 $T = \\dfrac{\\pi\\hbar}{A} = \\dfrac{h}{2A}$ 来回隧穿，分裂表现为频率 $\\nu = 2A/h$。氨的 $2A = 0.0984\\ \\mathrm{meV}$，$\\nu = 23.8\\ \\mathrm{GHz}$：这就是第一台微波激射器。

> **注意。** 分裂是 $2A$，不是 $A$；$P_R$ 的周期是 $h/2A$，即 $\\nu$ 的倒数。`,
  ),
  tunnelCases,
  ({ A, period }) => {
    const nu = (2 * A) / 1000 / H_EVS / 1e9;
    const T = 4.135667696 / (2 * A);
    return period
      ? {
          prompt: t(
            `A particle in a symmetric double well starts on the left. The two sides are coupled with $A = ${A}\\ \\mathrm{meV}$. How long until it is back on the left with certainty? Take $h = 4.136\\ \\mathrm{meV{\\cdot}ps}$.`,
            `对称双势阱中的粒子从左侧出发。两侧以 $A = ${A}\\ \\mathrm{meV}$ 耦合。经过多长时间它确定地回到左侧？取 $h = 4.136\\ \\mathrm{meV{\\cdot}ps}$。`,
          ),
          answer: T,
          unit: "ps",
          mistakes: [
            miss(
              T / 2,
              "That is when it is certainly on the right; returning takes twice as long.",
              "这是它确定在右侧的时刻；回来需要两倍时间。",
            ),
            miss(2 * T, "The splitting is 2A, so the period is h/2A, not h/A.", "分裂是 2A，所以周期是 h/2A，不是 h/A。"),
            miss(T / (2 * Math.PI), "Use h, not ħ, for a full period.", "完整周期要用 h，不是 ħ。"),
          ],
          reason: t(
            `$P_R = \\sin^2(At/\\hbar)$ returns to $0$ when $At/\\hbar = \\pi$, so $T = \\dfrac{h}{2A} = \\dfrac{4.136}{2 \\times ${A}} = ${qv(T, "ps")}$.`,
            `当 $At/\\hbar = \\pi$ 时 $P_R = \\sin^2(At/\\hbar)$ 回到 $0$，所以 $T = \\dfrac{h}{2A} = \\dfrac{4.136}{2 \\times ${A}} = ${qv(T, "ps")}$。`,
          ),
          check: t(
            `The splitting $2A$ corresponds to $\\nu = 2A/h = ${sh(1 / T)}\\ \\mathrm{THz}$, and $1/\\nu = ${sh(T)}\\ \\mathrm{ps}$. ✓`,
            `分裂 $2A$ 对应 $\\nu = 2A/h = ${sh(1 / T)}\\ \\mathrm{THz}$，$1/\\nu = ${sh(T)}\\ \\mathrm{ps}$。✓`,
          ),
        }
      : {
          prompt: t(
            `The two sides of a symmetric double well are coupled with $A = ${A}\\ \\mathrm{meV}$. At what frequency does radiation drive transitions between its two lowest stationary states? Take $h = 4.136 \\times 10^{-15}\\ \\mathrm{eV{\\cdot}s}$.`,
            `对称双势阱两侧以 $A = ${A}\\ \\mathrm{meV}$ 耦合。什么频率的辐射能驱动它最低两个定态之间的跃迁？取 $h = 4.136 \\times 10^{-15}\\ \\mathrm{eV{\\cdot}s}$。`,
          ),
          answer: nu,
          unit: "GHz",
          mistakes: [
            miss(nu / 2, "The states E₀ ∓ A are 2A apart, not A.", "态 E₀ ∓ A 相距 2A，不是 A。"),
            miss(nu * 2 * Math.PI, "ν = ΔE/h; ΔE/ħ is the angular frequency.", "ν = ΔE/h；ΔE/ħ 是角频率。"),
          ],
          reason: t(
            `The splitting is $2A = ${sh(2 * A)}\\ \\mathrm{meV}$, so $\\nu = \\dfrac{2A}{h} = \\dfrac{${sh((2 * A) / 1000)}}{4.136 \\times 10^{-15}} = ${qv(nu, "GHz")}$.`,
            `分裂为 $2A = ${sh(2 * A)}\\ \\mathrm{meV}$，所以 $\\nu = \\dfrac{2A}{h} = \\dfrac{${sh((2 * A) / 1000)}}{4.136 \\times 10^{-15}} = ${qv(nu, "GHz")}$。`,
          ),
          check: t(
            `Ammonia, with $2A = 0.0984\\ \\mathrm{meV}$, gives $23.8\\ \\mathrm{GHz}$; scaling, $23.8 \\times ${sh(2 * A)}/0.0984 = ${sh((23.8 * 2 * A) / 0.0984)}\\ \\mathrm{GHz}$. ✓`,
            `氨的 $2A = 0.0984\\ \\mathrm{meV}$，给出 $23.8\\ \\mathrm{GHz}$；按比例换算得 $23.8 \\times ${sh(2 * A)}/0.0984 = ${sh((23.8 * 2 * A) / 0.0984)}\\ \\mathrm{GHz}$。✓`,
          ),
        };
  },
);

/** twoLevelSystemsAndRabiOscillations is the topic of driven and coupled two-level systems: Rabi oscillations, π pulses and tunnelling in a double well. */
export const twoLevelSystemsAndRabiOscillations: TopicDef = {
  id: "two-level-systems-and-rabi-oscillations",
  title: t("Two-Level Systems and Rabi Oscillations", "二能级系统与拉比振荡"),
  summary: t(
    "Find the Rabi probability sin²(πf_Rt) of a driven two-level system, the π-pulse time 1/2f_R and the largest transfer f_R²/(f_R² + δ²) off resonance, and the tunnelling period h/2A of a double well.",
    "求受驱二能级系统的拉比概率 sin²(πf_Rt)、π 脉冲时间 1/2f_R、失谐时的最大转移 f_R²/(f_R² + δ²)，以及双势阱的隧穿周期 h/2A。",
  ),
  strand: "modern",
  prerequisites: ["spin-precession-in-a-magnetic-field", "nondegenerate-perturbation-theory"],
  encompasses: [],
  intro: t(
    `Shine light on an atom at just the right frequency and it does not simply absorb: it swings back and forth between its ground and excited states.

These Rabi oscillations, solved exactly for two levels, are how lasers prepare atoms, how magnetic resonance flips spins and how quantum computers run their gates.

In this lesson we work with two-level systems.`,
    `用频率恰好合适的光照射原子，它并不只是简单地吸收：它在基态与激发态之间来回摆动。

对两个能级可以精确求解的这种拉比振荡，正是激光制备原子、磁共振翻转自旋、量子计算机执行逻辑门的方式。

这节课研究二能级系统。`,
  ),
  knowledgePoints: [onKP, detuneKP, tunnelKP],
};

// Time-dependent perturbation theory and Fermi's golden rule

const tdptIntro = {
  en: `Expand $\\Psi(t) = \\sum_n c_n(t)\\psi_ne^{-iE_nt/\\hbar}$ and switch on a weak perturbation $H'(t)$. To first order, starting in $|i\\rangle$,

$$c_f(t) \\approx -\\frac i\\hbar\\int_0^t\\langle f|H'(t')|i\\rangle e^{i\\omega_{fi}t'}dt', \\qquad \\omega_{fi} = \\frac{E_f - E_i}{\\hbar}.$$

For a constant $H' = V$ switched on at $t = 0$,

$$P_{i\\to f}(t) = \\frac{4|V_{fi}|^2}{(E_f - E_i)^2}\\sin^2\\frac{(E_f - E_i)t}{2\\hbar}.$$`,
  zh: `展开 $\\Psi(t) = \\sum_n c_n(t)\\psi_ne^{-iE_nt/\\hbar}$，并加上弱微扰 $H'(t)$。从 $|i\\rangle$ 出发，一级近似下

$$c_f(t) \\approx -\\frac i\\hbar\\int_0^t\\langle f|H'(t')|i\\rangle e^{i\\omega_{fi}t'}dt', \\qquad \\omega_{fi} = \\frac{E_f - E_i}{\\hbar}。$$

对在 $t = 0$ 时加上的常数微扰 $H' = V$，

$$P_{i\\to f}(t) = \\frac{4|V_{fi}|^2}{(E_f - E_i)^2}\\sin^2\\frac{(E_f - E_i)t}{2\\hbar}。$$`,
};

const firstCases: readonly { V: number; D: number; tp: number }[] = [
  { V: 0.1, D: 2, tp: 1 },
  { V: 0.2, D: 5, tp: 0.5 },
  { V: 0.05, D: 1, tp: 2 },
  { V: 0.3, D: 10, tp: 0.2 },
  { V: 0.1, D: 4, tp: 0.3 },
  { V: 0.2, D: 3, tp: 1.5 },
  { V: 0.05, D: 2, tp: 0.8 },
  { V: 0.4, D: 8, tp: 0.1 },
  { V: 0.1, D: 1, tp: 1 },
  { V: 0.15, D: 6, tp: 0.25 },
  { V: 0.25, D: 5, tp: 2 },
  { V: 0.02, D: 0.5, tp: 3 },
];

const firstKP = quantityKP(
  "first-order-transition-probability",
  t("The first-order transition probability", "一级跃迁概率"),
  t(
    `${tdptIntro.en}

The probability oscillates and never exceeds $4|V|^2/\\Delta E^2$: a constant perturbation cannot push a system far into a state of different energy. Here $\\hbar = 0.658\\ \\mathrm{meV{\\cdot}ps}$.

> **Watch out.** The argument of the sine is $\\Delta E\\,t/2\\hbar$, with the $2$; the result holds only while $P \\ll 1$.`,
    `${tdptIntro.zh}

概率振荡，且永不超过 $4|V|^2/\\Delta E^2$：常数微扰不能把系统大量推入能量不同的态。这里 $\\hbar = 0.658\\ \\mathrm{meV{\\cdot}ps}$。

> **注意。** 正弦的宗量是 $\\Delta E\\,t/2\\hbar$，带有 $2$；这个结果只在 $P \\ll 1$ 时成立。`,
  ),
  firstCases,
  ({ V, D, tp }) => {
    const x = (D * tp) / (2 * 0.6582119569);
    const P = ((4 * V * V) / (D * D)) * Math.sin(x) ** 2;
    return {
      prompt: t(
        `A constant perturbation with $|V_{fi}| = ${V}\\ \\mathrm{meV}$ is switched on at $t = 0$ between a state $|i\\rangle$ and a state $|f\\rangle$ lying $${D}\\ \\mathrm{meV}$ above it. To first order, what is the probability of $|f\\rangle$ at $t = ${tp}\\ \\mathrm{ps}$? Take $\\hbar = 0.658\\ \\mathrm{meV{\\cdot}ps}$.`,
        `在 $t = 0$ 时于态 $|i\\rangle$ 与比它高 $${D}\\ \\mathrm{meV}$ 的态 $|f\\rangle$ 之间加上常数微扰，$|V_{fi}| = ${V}\\ \\mathrm{meV}$。一级近似下，$t = ${tp}\\ \\mathrm{ps}$ 时处于 $|f\\rangle$ 的概率是多少？取 $\\hbar = 0.658\\ \\mathrm{meV{\\cdot}ps}$。`,
      ),
      answer: P,
      unit: "",
      mistakes: [
        miss(((V * V) / (D * D)) * Math.sin(x) ** 2, "The prefactor is 4|V|²/ΔE².", "前面的因子是 4|V|²/ΔE²。"),
        miss(((4 * V * V) / (D * D)) * Math.sin(2 * x) ** 2, "The angle is ΔE t/2ħ, not ΔE t/ħ.", "角度是 ΔE t/2ħ，不是 ΔE t/ħ。"),
        miss(((2 * V) / D) * Math.abs(Math.sin(x)), "That is |c_f|; the probability is its square.", "这是 |c_f|；概率是它的平方。"),
      ],
      reason: t(
        `$\\dfrac{\\Delta E\\,t}{2\\hbar} = \\dfrac{${D} \\times ${tp}}{2 \\times 0.658} = ${sh(x)}\\ \\mathrm{rad}$, so $P = \\dfrac{4 \\times ${V}^2}{${D}^2}\\sin^2(${sh(x)}) = ${qv(P, "")}$.`,
        `$\\dfrac{\\Delta E\\,t}{2\\hbar} = \\dfrac{${D} \\times ${tp}}{2 \\times 0.658} = ${sh(x)}\\ \\mathrm{rad}$，所以 $P = \\dfrac{4 \\times ${V}^2}{${D}^2}\\sin^2(${sh(x)}) = ${qv(P, "")}$。`,
      ),
      check: t(
        `The result is below its ceiling $4|V|^2/\\Delta E^2 = ${sh((4 * V * V) / (D * D))}$, and small, so first order is fair. ✓`,
        `结果低于上限 $4|V|^2/\\Delta E^2 = ${sh((4 * V * V) / (D * D))}$，而且很小，所以一级近似合理。✓`,
      ),
    };
  },
);

const goldenCases: readonly { V: number; rho: number }[] = [
  { V: 0.1, rho: 10 },
  { V: 0.05, rho: 100 },
  { V: 0.2, rho: 5 },
  { V: 0.01, rho: 1000 },
  { V: 0.5, rho: 2 },
  { V: 0.03, rho: 50 },
  { V: 0.1, rho: 30 },
  { V: 0.02, rho: 200 },
  { V: 1, rho: 0.5 },
  { V: 0.3, rho: 8 },
  { V: 0.04, rho: 25 },
  { V: 0.15, rho: 12 },
];

const goldenKP = quantityKP(
  "golden-rule-lifetime",
  t("A lifetime from Fermi's golden rule", "由费米黄金规则求寿命"),
  t(
    `${tdptIntro.en}

When $|f\\rangle$ lies in a **continuum** with $\\rho$ states per unit energy, the peak of $\\sin^2(\\Delta Et/2\\hbar)/\\Delta E^2$ grows as $t^2$ but narrows as $1/t$, so the total probability grows linearly: a constant **rate**

$$\\Gamma = \\frac{2\\pi}{\\hbar}|V_{fi}|^2\\rho(E_f), \\qquad \\tau = \\frac1\\Gamma.$$

This is **Fermi's golden rule**. Energy is conserved to within about $2\\pi\\hbar/t$.

> **Watch out.** The rule has $2\\pi/\\hbar$, not $1/\\hbar$, and $|V|$ squared.`,
    `${tdptIntro.zh}

当 $|f\\rangle$ 位于每单位能量有 $\\rho$ 个态的**连续谱**中时，$\\sin^2(\\Delta Et/2\\hbar)/\\Delta E^2$ 的峰按 $t^2$ 增高、按 $1/t$ 变窄，所以总概率线性增长：有一个恒定的**速率**

$$\\Gamma = \\frac{2\\pi}{\\hbar}|V_{fi}|^2\\rho(E_f), \\qquad \\tau = \\frac1\\Gamma。$$

这就是**费米黄金规则**。能量在约 $2\\pi\\hbar/t$ 以内守恒。

> **注意。** 规则中是 $2\\pi/\\hbar$，不是 $1/\\hbar$，而且 $|V|$ 要平方。`,
  ),
  goldenCases,
  ({ V, rho }) => {
    const G = ((2 * Math.PI) / 0.6582119569) * V * V * rho;
    const tau = 1 / G;
    return {
      prompt: t(
        `A discrete state is coupled with $|V| = ${V}\\ \\mathrm{meV}$ to a continuum with $\\rho = ${rho}$ states per meV at its energy. Use Fermi's golden rule to find its lifetime. Take $\\hbar = 0.658\\ \\mathrm{meV{\\cdot}ps}$.`,
        `一个分立态以 $|V| = ${V}\\ \\mathrm{meV}$ 与连续谱耦合，连续谱在该能量处每 meV 有 $\\rho = ${rho}$ 个态。用费米黄金规则求它的寿命。取 $\\hbar = 0.658\\ \\mathrm{meV{\\cdot}ps}$。`,
      ),
      answer: tau,
      unit: "ps",
      mistakes: [
        miss(0.6582119569 / (V * V * rho), "The rate has 2π/ħ: dividing by 2π is missing.", "速率中有 2π/ħ：漏除了 2π。"),
        miss(0.6582119569 / (2 * Math.PI * V * rho), "The matrix element enters squared.", "矩阵元要平方。"),
        miss(G, "That is the rate Γ, in ps⁻¹; the lifetime is 1/Γ.", "这是以 ps⁻¹ 为单位的速率 Γ；寿命是 1/Γ。"),
      ],
      reason: t(
        `$\\Gamma = \\dfrac{2\\pi}{0.658} \\times ${V}^2 \\times ${rho} = ${sh(G)}\\ \\mathrm{ps^{-1}}$, so $\\tau = 1/\\Gamma = ${qv(tau, "ps")}$.`,
        `$\\Gamma = \\dfrac{2\\pi}{0.658} \\times ${V}^2 \\times ${rho} = ${sh(G)}\\ \\mathrm{ps^{-1}}$，所以 $\\tau = 1/\\Gamma = ${qv(tau, "ps")}$。`,
      ),
      check: t(
        `The state's energy width is $\\hbar\\Gamma = ${sh(0.6582119569 * G)}\\ \\mathrm{meV} = 2\\pi|V|^2\\rho$, and $\\hbar/\\tau$ gives the same. ✓`,
        `该态的能量宽度为 $\\hbar\\Gamma = ${sh(0.6582119569 * G)}\\ \\mathrm{meV} = 2\\pi|V|^2\\rho$，$\\hbar/\\tau$ 给出同样的值。✓`,
      ),
    };
  },
);

type Drive = "absorb" | "emit";
const driveCategories: Record<Drive, Category> = {
  absorb: {
    name: t("Absorption: $E_f = E_i + \\hbar\\omega$", "吸收：$E_f = E_i + \\hbar\\omega$"),
    not: t("Here the final state lies below the initial one.", "这里末态低于初态。"),
  },
  emit: {
    name: t("Stimulated emission: $E_f = E_i - \\hbar\\omega$", "受激辐射：$E_f = E_i - \\hbar\\omega$"),
    not: t("Here the final state lies above the initial one.", "这里末态高于初态。"),
  },
};
const driveCase = (k: Drive, en: string, zh: string, why: [string, string]): Case<Drive> => ({
  q: t(en, zh),
  k,
  reason: t(
    `${why[0]} The system ${k === "absorb" ? "gains" : "gives up"} one photon's energy: **${k === "absorb" ? "absorption" : "stimulated emission"}**.`,
    `${why[1]}系统${k === "absorb" ? "得到" : "交出"}一个光子的能量：**${k === "absorb" ? "吸收" : "受激辐射"}**。`,
  ),
});
const driveCases: readonly Case<Drive>[] = [
  driveCase(
    "absorb",
    "Hydrogen in $1s$ ($-13.6\\ \\mathrm{eV}$) in light of $10.2\\ \\mathrm{eV}$ ends in $2p$ ($-3.4\\ \\mathrm{eV}$).",
    "处于 $1s$（$-13.6\\ \\mathrm{eV}$）的氢原子在 $10.2\\ \\mathrm{eV}$ 的光中跃迁到 $2p$（$-3.4\\ \\mathrm{eV}$）。",
    ["$-3.4 = -13.6 + 10.2$.", "$-3.4 = -13.6 + 10.2$。"],
  ),
  driveCase(
    "emit",
    "Hydrogen in $2p$ ($-3.4\\ \\mathrm{eV}$) in light of $10.2\\ \\mathrm{eV}$ ends in $1s$ ($-13.6\\ \\mathrm{eV}$).",
    "处于 $2p$（$-3.4\\ \\mathrm{eV}$）的氢原子在 $10.2\\ \\mathrm{eV}$ 的光中跃迁到 $1s$（$-13.6\\ \\mathrm{eV}$）。",
    ["$-13.6 = -3.4 - 10.2$.", "$-13.6 = -3.4 - 10.2$。"],
  ),
  driveCase(
    "absorb",
    "A spin-down electron in a field rises to spin up under a resonant microwave pulse.",
    "磁场中自旋向下的电子在共振微波脉冲作用下升到自旋向上。",
    ["Spin up lies higher here.", "这里自旋向上的能量更高。"],
  ),
  driveCase(
    "emit",
    "An excited ion in a laser crystal drops to a lower level, adding a photon to the beam.",
    "激光晶体中的受激离子落到较低能级，为光束增添一个光子。",
    ["The final level is lower.", "末能级更低。"],
  ),
  driveCase(
    "absorb",
    "A molecule goes from $v = 0$ to $v = 1$ of a vibration with $\\hbar\\omega = 0.36\\ \\mathrm{eV}$ in infrared light of $0.36\\ \\mathrm{eV}$.",
    "分子在 $0.36\\ \\mathrm{eV}$ 的红外光中从振动 $v = 0$ 跃迁到 $v = 1$，$\\hbar\\omega = 0.36\\ \\mathrm{eV}$。",
    ["$E_1 = E_0 + 0.36\\ \\mathrm{eV}$.", "$E_1 = E_0 + 0.36\\ \\mathrm{eV}$。"],
  ),
  driveCase(
    "emit",
    "Ammonia molecules in the upper inversion state are driven to the lower one by $23.8\\ \\mathrm{GHz}$ microwaves in a maser.",
    "微波激射器中，处于上反转态的氨分子被 $23.8\\ \\mathrm{GHz}$ 的微波驱动到下态。",
    ["The final state is the lower one.", "末态是较低的那个。"],
  ),
  driveCase(
    "absorb",
    "An electron in a semiconductor crosses the gap of $1.1\\ \\mathrm{eV}$ from the valence band to the conduction band under light of $1.1\\ \\mathrm{eV}$.",
    "半导体中的电子在 $1.1\\ \\mathrm{eV}$ 的光照下从价带越过 $1.1\\ \\mathrm{eV}$ 的带隙到导带。",
    ["The conduction band lies $1.1\\ \\mathrm{eV}$ higher.", "导带高 $1.1\\ \\mathrm{eV}$。"],
  ),
  driveCase(
    "emit",
    "A qubit in $|1\\rangle$, $5\\ \\mathrm{GHz}$ above $|0\\rangle$, is driven to $|0\\rangle$ by a $5\\ \\mathrm{GHz}$ pulse.",
    "比 $|0\\rangle$ 高 $5\\ \\mathrm{GHz}$ 的 $|1\\rangle$ 态量子比特被 $5\\ \\mathrm{GHz}$ 脉冲驱动到 $|0\\rangle$。",
    ["$|0\\rangle$ lies lower.", "$|0\\rangle$ 更低。"],
  ),
  driveCase(
    "absorb",
    "A sodium atom goes from $3s$ to $3p$, $2.1\\ \\mathrm{eV}$ higher, in yellow light.",
    "钠原子在黄光中从 $3s$ 跃迁到高 $2.1\\ \\mathrm{eV}$ 的 $3p$。",
    ["$3p$ lies higher.", "$3p$ 更高。"],
  ),
  driveCase(
    "emit",
    "A sodium atom in $3p$ is driven down to $3s$ by yellow light of $2.1\\ \\mathrm{eV}$, emitting a second identical photon.",
    "处于 $3p$ 的钠原子被 $2.1\\ \\mathrm{eV}$ 的黄光驱动回 $3s$，发出第二个相同的光子。",
    ["$3s$ lies lower.", "$3s$ 更低。"],
  ),
  driveCase(
    "absorb",
    "A nucleus with spin aligned along a field (lower energy) is flipped against it by a radio-frequency pulse in an MRI scanner.",
    "核磁共振成像仪中，自旋顺着磁场（能量较低）的原子核被射频脉冲翻转到逆着磁场。",
    ["Against the field is higher.", "逆着磁场的能量更高。"],
  ),
  driveCase(
    "emit",
    "Hydrogen in $3d$ ($-1.51\\ \\mathrm{eV}$) in light of $1.89\\ \\mathrm{eV}$ ends in $2p$ ($-3.4\\ \\mathrm{eV}$).",
    "处于 $3d$（$-1.51\\ \\mathrm{eV}$）的氢原子在 $1.89\\ \\mathrm{eV}$ 的光中跃迁到 $2p$（$-3.4\\ \\mathrm{eV}$）。",
    ["$-3.4 = -1.51 - 1.89$.", "$-3.4 = -1.51 - 1.89$。"],
  ),
];

const driveKP: KnowledgePointDef = {
  id: "absorption-or-stimulated-emission",
  title: t("Absorption or stimulated emission", "吸收还是受激辐射"),
  explanation: t(
    `${tdptIntro.en}

A **harmonic** perturbation $H' = V\\cos\\omega t$ contains $e^{\\pm i\\omega t}$, so the integral is large only when

$$E_f = E_i + \\hbar\\omega \\ \\ \\text{(absorption)} \\quad\\text{or}\\quad E_f = E_i - \\hbar\\omega \\ \\ \\text{(stimulated emission)}.$$

The same field and the same matrix element drive both, with equal rates: which one happens depends only on whether the system starts in the lower or the upper state.

> **Watch out.** Stimulated emission needs the light; **spontaneous** emission, which happens without it, comes from the quantized field and is treated separately.`,
    `${tdptIntro.zh}

**简谐**微扰 $H' = V\\cos\\omega t$ 含有 $e^{\\pm i\\omega t}$，所以积分只在下列情形下才大：

$$E_f = E_i + \\hbar\\omega \\ \\ \\text{（吸收）} \\quad\\text{或}\\quad E_f = E_i - \\hbar\\omega \\ \\ \\text{（受激辐射）}。$$

同一个场、同一个矩阵元驱动两者，速率相等：发生哪一个只取决于系统从下态还是上态出发。

> **注意。** 受激辐射需要光；没有光也会发生的**自发**辐射来自量子化的场，要另行处理。`,
  ),
  generate: (rng) =>
    classify(rng, driveCategories, driveCases, t("Compare the energies of the final and initial states. ✓", "比较末态与初态的能量。✓")),
};

/** timeDependentPerturbationTheory is the topic of first-order time-dependent perturbation theory and Fermi's golden rule. */
export const timeDependentPerturbationTheory: TopicDef = {
  id: "time-dependent-perturbation-theory",
  title: t("Time-Dependent Perturbation Theory", "含时微扰论"),
  summary: t(
    "Find first-order transition probabilities 4|V|²/ΔE² sin²(ΔEt/2ħ), lifetimes from Fermi's golden rule Γ = (2π/ħ)|V|²ρ, and tell absorption from stimulated emission.",
    "求一级跃迁概率 4|V|²/ΔE² sin²(ΔEt/2ħ)，由费米黄金规则 Γ = (2π/ħ)|V|²ρ 求寿命，并区分吸收与受激辐射。",
  ),
  strand: "modern",
  prerequisites: ["two-level-systems-and-rabi-oscillations"],
  encompasses: [],
  intro: t(
    `Most questions about atoms and light are about change: how fast does an excited state decay, how strongly does light drive a transition?

Time-dependent perturbation theory answers them. For a weak perturbation it gives transition probabilities, and when the final states form a continuum it gives a steady rate, Fermi's golden rule.

In this lesson we work with time-dependent perturbation theory.`,
    `关于原子与光的大多数问题都与变化有关：激发态衰变得多快？光驱动跃迁有多强？

含时微扰论回答这些问题。对弱微扰它给出跃迁概率；当末态组成连续谱时，它给出恒定的速率，即费米黄金规则。

这节课研究含时微扰论。`,
  ),
  knowledgePoints: [firstKP, goldenKP, driveKP],
};

// Emission, absorption and selection rules

const emissionIntro = {
  en: `Light of wavelength much longer than an atom acts on it through the **electric dipole** term $H' = -q\\mathcal E_0\\,z\\cos\\omega t$. The transition rate is proportional to $|\\langle f|\\mathbf r|i\\rangle|^2$, and a state can also decay with no light at all, by **spontaneous emission**, at the rate

$$A = \\frac{4\\alpha\\,\\omega^3|\\langle f|\\mathbf r|i\\rangle|^2}{3c^2}, \\qquad \\tau = \\frac1A,$$

where $\\hbar\\omega = E_i - E_f$ and $\\alpha = 1/137$.`,
  zh: `波长远大于原子的光通过**电偶极**项 $H' = -q\\mathcal E_0\\,z\\cos\\omega t$ 作用于原子。跃迁速率正比于 $|\\langle f|\\mathbf r|i\\rangle|^2$；即使没有光，态也会通过**自发辐射**衰变，速率为

$$A = \\frac{4\\alpha\\,\\omega^3|\\langle f|\\mathbf r|i\\rangle|^2}{3c^2}, \\qquad \\tau = \\frac1A，$$

其中 $\\hbar\\omega = E_i - E_f$，$\\alpha = 1/137$。`,
};

type Rule = "allowed" | "forbidden";
const ruleCategories: Record<Rule, Category> = {
  allowed: {
    name: t("Allowed electric dipole transition", "允许的电偶极跃迁"),
    not: t(
      "This transition breaks $\\Delta l = \\pm1$ or $\\Delta m = 0, \\pm1$.",
      "这个跃迁违反 $\\Delta l = \\pm1$ 或 $\\Delta m = 0, \\pm1$。",
    ),
  },
  forbidden: {
    name: t("Forbidden electric dipole transition", "禁戒的电偶极跃迁"),
    not: t(
      "This transition has $\\Delta l = \\pm1$ and $\\Delta m = 0$ or $\\pm1$.",
      "这个跃迁满足 $\\Delta l = \\pm1$ 且 $\\Delta m = 0$ 或 $\\pm1$。",
    ),
  },
};
const ruleCase = (n1: number, l1: number, m1: number, n2: number, l2: number, m2: number): Case<Rule> => {
  const dl = l2 - l1;
  const dm = m2 - m1;
  const ok = Math.abs(dl) === 1 && Math.abs(dm) <= 1;
  const L = "spdfg";
  const a = `${n1}${L[l1]}, m = ${m1}`;
  const b = `${n2}${L[l2]}, m = ${m2}`;
  const why = ok
    ? [`$\\Delta l = ${dl}$ and $\\Delta m = ${dm}$: **allowed**.`, `$\\Delta l = ${dl}$，$\\Delta m = ${dm}$：**允许**。`]
    : Math.abs(dl) !== 1
      ? [`$\\Delta l = ${dl}$, not $\\pm1$: **forbidden**.`, `$\\Delta l = ${dl}$，不是 $\\pm1$：**禁戒**。`]
      : [`$\\Delta l = ${dl}$ but $\\Delta m = ${dm}$: **forbidden**.`, `$\\Delta l = ${dl}$，但 $\\Delta m = ${dm}$：**禁戒**。`];
  return {
    q: t(`Hydrogen: $${a}$ to $${b}$.`, `氢原子：$${a}$ 到 $${b}$。`),
    k: ok ? "allowed" : "forbidden",
    reason: t(why[0] ?? "", why[1] ?? ""),
  };
};
const ruleCases: readonly Case<Rule>[] = [
  ruleCase(2, 1, 0, 1, 0, 0),
  ruleCase(2, 0, 0, 1, 0, 0),
  ruleCase(3, 2, 1, 2, 1, 0),
  ruleCase(3, 2, 2, 2, 1, 0),
  ruleCase(3, 0, 0, 2, 1, -1),
  ruleCase(3, 2, 0, 1, 0, 0),
  ruleCase(4, 3, 2, 3, 2, 2),
  ruleCase(3, 1, 1, 2, 1, 0),
  ruleCase(4, 1, -1, 2, 0, 0),
  ruleCase(4, 3, 3, 3, 2, 1),
  ruleCase(3, 1, 0, 3, 0, 0),
  ruleCase(4, 2, 0, 2, 0, 0),
];

const ruleKP: KnowledgePointDef = {
  id: "electric-dipole-selection-rules",
  title: t("Electric dipole selection rules", "电偶极选择定则"),
  explanation: t(
    `${emissionIntro.en}

The matrix element $\\langle n'l'm'|\\mathbf r|nlm\\rangle$ vanishes unless

$$\\Delta l = \\pm1, \\qquad \\Delta m = 0, \\pm1.$$

The $\\Delta m$ rule follows from how $x$, $y$ and $z$ act on $e^{im\\phi}$; the $\\Delta l$ rule from parity and the commutators of $L^2$ with $\\mathbf r$: the photon carries one unit of angular momentum. The principal quantum number may change by any amount, or not at all.

> **Watch out.** $\\Delta l = 0$ is forbidden too: $2s \\to 1s$ cannot happen by a single photon, which is why $2s$ lives about a tenth of a second instead of a nanosecond.`,
    `${emissionIntro.zh}

矩阵元 $\\langle n'l'm'|\\mathbf r|nlm\\rangle$ 除非满足

$$\\Delta l = \\pm1, \\qquad \\Delta m = 0, \\pm1$$

否则为零。$\\Delta m$ 定则来自 $x$、$y$、$z$ 对 $e^{im\\phi}$ 的作用；$\\Delta l$ 定则来自宇称以及 $L^2$ 与 $\\mathbf r$ 的对易关系：光子带走一个单位的角动量。主量子数可以改变任意多，也可以不变。

> **注意。** $\\Delta l = 0$ 也是禁戒的：$2s \\to 1s$ 不能通过单个光子发生，所以 $2s$ 的寿命约为十分之一秒，而不是一纳秒。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      ruleCategories,
      ruleCases,
      t("Check $\\Delta l = \\pm1$ first, then $\\Delta m = 0, \\pm1$. ✓", "先检查 $\\Delta l = \\pm1$，再检查 $\\Delta m = 0, \\pm1$。✓"),
    ),
};

const lifeCases: readonly { E: number; r: number }[] = [
  { E: 10.2, r: 0.0394 },
  { E: 2, r: 0.1 },
  { E: 1.89, r: 0.2 },
  { E: 3, r: 0.05 },
  { E: 5, r: 0.03 },
  { E: 1.5, r: 0.3 },
  { E: 2.1, r: 0.25 },
  { E: 4, r: 0.08 },
  { E: 1, r: 0.5 },
  { E: 6, r: 0.02 },
  { E: 2.5, r: 0.15 },
  { E: 8, r: 0.04 },
];

const lifeKP = quantityKP(
  "lifetime-of-an-excited-state",
  t("The lifetime of an excited state", "激发态的寿命"),
  t(
    `${emissionIntro.en}

To use the formula, express $\\omega$ in $\\mathrm{fs^{-1}}$ from $\\hbar = 0.6582\\ \\mathrm{eV{\\cdot}fs}$, $|\\mathbf r|$ in nm and $c = 299.8\\ \\mathrm{nm/fs}$; then $A$ comes out in $\\mathrm{fs^{-1}}$. For the $2p \\to 1s$ line of hydrogen, $|\\langle 100|\\mathbf r|210\\rangle| = 0.745a_0 = 0.0394\\ \\mathrm{nm}$ and $\\tau = 1.6\\ \\mathrm{ns}$.

> **Watch out.** $A$ grows as $\\omega^3$: halving the photon energy makes the lifetime eight times longer.`,
    `${emissionIntro.zh}

使用公式时，由 $\\hbar = 0.6582\\ \\mathrm{eV{\\cdot}fs}$ 把 $\\omega$ 表示为 $\\mathrm{fs^{-1}}$，$|\\mathbf r|$ 用 nm，$c = 299.8\\ \\mathrm{nm/fs}$；这样 $A$ 的单位就是 $\\mathrm{fs^{-1}}$。对氢原子的 $2p \\to 1s$ 谱线，$|\\langle 100|\\mathbf r|210\\rangle| = 0.745a_0 = 0.0394\\ \\mathrm{nm}$，$\\tau = 1.6\\ \\mathrm{ns}$。

> **注意。** $A$ 按 $\\omega^3$ 增长：光子能量减半，寿命变为八倍。`,
  ),
  lifeCases,
  ({ E, r }) => {
    const w = E / HBAR_EVFS;
    const A = (4 * ALPHA * w ** 3 * r * r) / (3 * C_NMFS ** 2);
    const tau = 1 / A / 1e6;
    return {
      prompt: t(
        `An excited state decays by emitting a photon of $${E}\\ \\mathrm{eV}$, with $|\\langle f|\\mathbf r|i\\rangle| = ${r}\\ \\mathrm{nm}$. Find its lifetime. Take $\\hbar = 0.6582\\ \\mathrm{eV{\\cdot}fs}$, $c = 299.8\\ \\mathrm{nm/fs}$ and $\\alpha = 1/137$.`,
        `一个激发态通过发射 $${E}\\ \\mathrm{eV}$ 的光子衰变，$|\\langle f|\\mathbf r|i\\rangle| = ${r}\\ \\mathrm{nm}$。求它的寿命。取 $\\hbar = 0.6582\\ \\mathrm{eV{\\cdot}fs}$，$c = 299.8\\ \\mathrm{nm/fs}$，$\\alpha = 1/137$。`,
      ),
      answer: tau,
      unit: "ns",
      mistakes: [
        miss(tau * r, "The matrix element enters squared.", "矩阵元要平方。"),
        miss(tau * w, "The rate grows as ω³, not ω².", "速率按 ω³ 增长，不是 ω²。"),
        miss(tau * 3, "A = 4αω³|r|²/3c²: keep the 3 in the denominator of the rate.", "A = 4αω³|r|²/3c²：速率的分母中保留 3。"),
      ],
      reason: t(
        `$\\omega = ${E}/0.6582 = ${sh(w)}\\ \\mathrm{fs^{-1}}$, so $A = \\dfrac{4 \\times ${ALPHA.toFixed(5)} \\times ${sh(w)}^3 \\times ${r}^2}{3 \\times 299.8^2} = ${sh(A * 1e6)} \\times 10^{-6}\\ \\mathrm{fs^{-1}}$ and $\\tau = 1/A = ${qv(tau, "ns")}$.`,
        `$\\omega = ${E}/0.6582 = ${sh(w)}\\ \\mathrm{fs^{-1}}$，所以 $A = \\dfrac{4 \\times ${ALPHA.toFixed(5)} \\times ${sh(w)}^3 \\times ${r}^2}{3 \\times 299.8^2} = ${sh(A * 1e6)} \\times 10^{-6}\\ \\mathrm{fs^{-1}}$，$\\tau = 1/A = ${qv(tau, "ns")}$。`,
      ),
      check: t(
        `Scaling from hydrogen's $2p$, $\\tau = 1.6\\ \\mathrm{ns} \\times (10.2/${E})^3 \\times (0.0394/${r})^2 = ${sh(1.596 * (10.2 / E) ** 3 * (0.0394 / r) ** 2)}\\ \\mathrm{ns}$. ✓`,
        `由氢原子 $2p$ 按比例换算，$\\tau = 1.6\\ \\mathrm{ns} \\times (10.2/${E})^3 \\times (0.0394/${r})^2 = ${sh(1.596 * (10.2 / E) ** 3 * (0.0394 / r) ** 2)}\\ \\mathrm{ns}$。✓`,
      ),
    };
  },
);

const ratioCases: readonly { E: number; T: number }[] = [
  { E: 0.1, T: 300 },
  { E: 2, T: 6000 },
  { E: 0.05, T: 300 },
  { E: 1, T: 3000 },
  { E: 0.01, T: 300 },
  { E: 0.5, T: 2000 },
  { E: 2.5, T: 10000 },
  { E: 0.2, T: 1000 },
  { E: 0.001, T: 3 },
  { E: 3, T: 20000 },
  { E: 0.03, T: 77 },
  { E: 1.5, T: 5000 },
];

const ratioKP = quantityKP(
  "spontaneous-and-stimulated-emission",
  t("Spontaneous against stimulated emission", "自发辐射与受激辐射之比"),
  t(
    `${emissionIntro.en}

Einstein found the link between the rates by putting atoms in equilibrium with blackbody radiation of energy density $\\rho(\\omega)$. Absorption and stimulated emission go at $B\\rho$ each, spontaneous emission at $A$, and detailed balance with Planck's law requires

$$\\frac{A}{B\\rho(\\omega)} = e^{\\hbar\\omega/k_BT} - 1.$$

So spontaneous emission dominates when $\\hbar\\omega \\gg k_BT$, as for visible light at room temperature, and stimulated emission when $\\hbar\\omega \\ll k_BT$, as for microwaves.

> **Watch out.** The $-1$ matters when $\\hbar\\omega \\lesssim k_BT$; take $k_B = 8.617 \\times 10^{-5}\\ \\mathrm{eV/K}$.`,
    `${emissionIntro.zh}

爱因斯坦让原子与能量密度为 $\\rho(\\omega)$ 的黑体辐射达到平衡，找到了各速率之间的联系。吸收与受激辐射的速率都是 $B\\rho$，自发辐射为 $A$，细致平衡与普朗克定律要求

$$\\frac{A}{B\\rho(\\omega)} = e^{\\hbar\\omega/k_BT} - 1。$$

所以 $\\hbar\\omega \\gg k_BT$ 时自发辐射占主导，例如室温下的可见光；$\\hbar\\omega \\ll k_BT$ 时受激辐射占主导，例如微波。

> **注意。** 当 $\\hbar\\omega \\lesssim k_BT$ 时 $-1$ 很重要；取 $k_B = 8.617 \\times 10^{-5}\\ \\mathrm{eV/K}$。`,
  ),
  ratioCases,
  ({ E, T }) => {
    const x = E / (KB * T);
    const R = Math.expm1(x);
    return {
      prompt: t(
        `Atoms with a transition of $${E}\\ \\mathrm{eV}$ sit in blackbody radiation at $${T}\\ \\mathrm{K}$. Find the ratio of the spontaneous to the stimulated emission rate.`,
        `具有 $${E}\\ \\mathrm{eV}$ 跃迁的原子处在 $${T}\\ \\mathrm{K}$ 的黑体辐射中。求自发辐射速率与受激辐射速率之比。`,
      ),
      answer: R,
      unit: "",
      mistakes: [
        miss(Math.exp(x), "A/Bρ = e^(ħω/kT) − 1: subtract 1.", "A/Bρ = e^(ħω/kT) − 1：要减去 1。"),
        miss(1 / R, "That is stimulated over spontaneous.", "这是受激与自发之比。"),
        miss(Math.exp(-x), "The exponent is +ħω/kT.", "指数是 +ħω/kT。"),
      ],
      reason: t(
        `$\\dfrac{\\hbar\\omega}{k_BT} = \\dfrac{${E}}{8.617 \\times 10^{-5} \\times ${T}} = ${sh(x)}$, so $\\dfrac{A}{B\\rho} = e^{${sh(x)}} - 1 = ${qv(R, "")}$.`,
        `$\\dfrac{\\hbar\\omega}{k_BT} = \\dfrac{${E}}{8.617 \\times 10^{-5} \\times ${T}} = ${sh(x)}$，所以 $\\dfrac{A}{B\\rho} = e^{${sh(x)}} - 1 = ${qv(R, "")}$。`,
      ),
      check: t(
        x > 1
          ? `$\\hbar\\omega > k_BT$, so spontaneous emission wins, as the ratio above 1 says. ✓`
          : `$\\hbar\\omega < k_BT$, so stimulated emission wins, as the ratio below 1 says; for small $x$, $e^x - 1 \\approx x = ${sh(x)}$. ✓`,
        x > 1
          ? `$\\hbar\\omega > k_BT$，所以自发辐射占优，正如比值大于 1 所示。✓`
          : `$\\hbar\\omega < k_BT$，所以受激辐射占优，正如比值小于 1 所示；$x$ 小时 $e^x - 1 \\approx x = ${sh(x)}$。✓`,
      ),
    };
  },
);

/** emissionAbsorptionAndSelectionRules is the topic of electric dipole selection rules, spontaneous emission lifetimes and the Einstein coefficients. */
export const emissionAbsorptionAndSelectionRules: TopicDef = {
  id: "emission-absorption-and-selection-rules",
  title: t("Emission, Absorption and Selection Rules", "发射、吸收与选择定则"),
  summary: t(
    "Tell allowed from forbidden transitions by Δl = ±1, Δm = 0, ±1, find lifetimes from A = 4αω³|r|²/3c², and compare spontaneous with stimulated emission by e^(ħω/kT) − 1.",
    "由 Δl = ±1、Δm = 0, ±1 区分允许与禁戒跃迁，由 A = 4αω³|r|²/3c² 求寿命，并用 e^(ħω/kT) − 1 比较自发辐射与受激辐射。",
  ),
  strand: "modern",
  prerequisites: ["time-dependent-perturbation-theory", "lasers-and-stimulated-emission", "hydrogen-radial-wave-functions"],
  encompasses: [],
  intro: t(
    `Why does hydrogen's $2p$ state last a nanosecond and its $2s$ state a tenth of a second?

The answer lies in the dipole matrix elements between states: they set which transitions light can drive, how fast excited atoms decay on their own, and how spontaneous and stimulated emission compete.

In this lesson we work with emission and absorption of light.`,
    `为什么氢原子的 $2p$ 态只存在一纳秒，而 $2s$ 态能存在十分之一秒？

答案在于态之间的偶极矩阵元：它们决定光能驱动哪些跃迁、受激原子自行衰变得多快，以及自发辐射与受激辐射如何竞争。

这节课研究光的发射与吸收。`,
  ),
  knowledgePoints: [ruleKP, lifeKP, ratioKP],
};

// The adiabatic approximation and Berry's phase

const adiabaticIntro = {
  en: `If the Hamiltonian changes **slowly**, a system that starts in the $n$th eigenstate of $H(0)$ stays in the $n$th eigenstate of $H(t)$: this is the **adiabatic theorem**. Slowly means over a time much longer than $\\hbar/\\Delta E$, where $\\Delta E$ is the gap to the nearest other level. If $H$ changes **suddenly**, the state has no time to change and must be re-expanded in the new eigenstates.`,
  zh: `若哈密顿量**缓慢**变化，从 $H(0)$ 的第 $n$ 个本征态出发的系统将保持在 $H(t)$ 的第 $n$ 个本征态：这就是**绝热定理**。缓慢指变化所用时间远大于 $\\hbar/\\Delta E$，$\\Delta E$ 是与最近其他能级的间隔。若 $H$ **突然**变化，态来不及改变，必须按新的本征态重新展开。`,
};

const expandCases: readonly { n: number; L: number; L2: number }[] = [
  { n: 1, L: 1, L2: 2 },
  { n: 2, L: 1, L2: 3 },
  { n: 1, L: 0.5, L2: 1 },
  { n: 3, L: 2, L2: 3 },
  { n: 1, L: 0.4, L2: 1.2 },
  { n: 2, L: 0.5, L2: 2 },
  { n: 1, L: 2, L2: 5 },
  { n: 4, L: 1, L2: 4 },
  { n: 2, L: 1.5, L2: 2 },
  { n: 3, L: 1, L2: 2.5 },
  { n: 1, L: 0.6, L2: 0.9 },
  { n: 2, L: 3, L2: 4 },
];

const expandKP = quantityKP(
  "slowly-expanding-well",
  t("A slowly expanding well", "缓慢膨胀的势阱"),
  t(
    `${adiabaticIntro.en}

An infinite well whose right wall moves slowly from $L$ to $L'$ carries a particle in state $n$ into state $n$ of the wider well, so its energy becomes

$$E_n' = \\frac{n^2\\pi^2\\hbar^2}{2mL'^2} = E_n\\left(\\frac{L}{L'}\\right)^2.$$

The energy lost is the work done on the moving wall. Had the wall jumped suddenly, the particle would keep its old wave function, spread over many states of the new well.

> **Watch out.** The quantum number stays fixed; the energy does not.`,
    `${adiabaticIntro.zh}

右壁从 $L$ 缓慢移到 $L'$ 的无限深势阱，把处于态 $n$ 的粒子带到更宽势阱的态 $n$，所以其能量变为

$$E_n' = \\frac{n^2\\pi^2\\hbar^2}{2mL'^2} = E_n\\left(\\frac{L}{L'}\\right)^2。$$

失去的能量就是对移动壁所做的功。若壁突然跳过去，粒子会保持原来的波函数，分布在新势阱的许多态上。

> **注意。** 量子数保持不变；能量却会改变。`,
  ),
  expandCases,
  ({ n, L, L2 }) => {
    const E0 = (BOX * n * n) / (L * L);
    const E = (BOX * n * n) / (L2 * L2);
    return {
      prompt: withT(
        t(
          `An electron is in state $n = ${n}$ of an infinite well of width $${L}\\ \\mathrm{nm}$. The wall moves slowly out until the width is $${L2}\\ \\mathrm{nm}$. Find its energy now.`,
          `电子处在宽 $${L}\\ \\mathrm{nm}$ 的无限深势阱的 $n = ${n}$ 态。势阱壁缓慢外移，直到宽度为 $${L2}\\ \\mathrm{nm}$。求它此时的能量。`,
        ),
        constants,
      ),
      answer: E,
      unit: "eV",
      mistakes: [
        miss(E0, "The energy changes; only the quantum number stays fixed.", "能量会改变；只有量子数不变。"),
        miss((E0 * L) / L2, "Energy goes as 1/L², so scale by (L/L')².", "能量按 1/L² 变化，所以乘以 (L/L')²。"),
        miss(BOX / (L2 * L2), "The particle stays in state n, not the ground state.", "粒子保持在态 n，而不是基态。"),
      ],
      reason: t(
        `$E_${n} = ${n * n} \\times 0.376/${L}^2 = ${sh(E0)}\\ \\mathrm{eV}$; adiabatically it stays in $n = ${n}$, so $E' = ${sh(E0)} \\times (${L}/${L2})^2 = ${qv(E, "eV")}$.`,
        `$E_${n} = ${n * n} \\times 0.376/${L}^2 = ${sh(E0)}\\ \\mathrm{eV}$；绝热地，它保持在 $n = ${n}$，所以 $E' = ${sh(E0)} \\times (${L}/${L2})^2 = ${qv(E, "eV")}$。`,
      ),
      check: t(
        `Directly, $E' = ${n * n} \\times 0.376/${L2}^2 = ${sh(E)}\\ \\mathrm{eV}$, and it is lower than before, as it must be when the particle pushes the wall out. ✓`,
        `直接计算 $E' = ${n * n} \\times 0.376/${L2}^2 = ${sh(E)}\\ \\mathrm{eV}$，比原来低，粒子推动壁外移时理应如此。✓`,
      ),
    };
  },
);

const coneCases: readonly { deg: number; m: number }[] = [
  { deg: 90, m: 0.5 },
  { deg: 60, m: 0.5 },
  { deg: 30, m: 1 },
  { deg: 45, m: 0.5 },
  { deg: 120, m: 0.5 },
  { deg: 60, m: 1 },
  { deg: 20, m: 0.5 },
  { deg: 90, m: 1 },
  { deg: 75, m: 0.5 },
  { deg: 45, m: 1 },
  { deg: 150, m: 0.5 },
  { deg: 10, m: 1 },
];

const coneKP = quantityKP(
  "berry-phase-of-a-spin",
  t("Berry's phase of a spin", "自旋的贝里相位"),
  t(
    `${adiabaticIntro.en}

When $H$ is carried slowly around a closed loop and returns to itself, the state comes back multiplied by a phase. Beyond the dynamical phase $-\\frac1\\hbar\\int E\\,dt$ there is a **geometric phase**, Berry's phase, that depends only on the path. For a spin with component $m\\hbar$ along a magnetic field whose direction sweeps once around a cone of half-angle $\\theta$,

$$\\gamma = -m\\,\\Omega, \\qquad \\Omega = 2\\pi(1 - \\cos\\theta),$$

where $\\Omega$ is the solid angle the field direction encloses. For an electron spin, $m = \\tfrac12$.

> **Watch out.** $\\gamma$ does not depend on the field strength or on how long the loop takes, as long as it is slow.`,
    `${adiabaticIntro.zh}

当 $H$ 沿闭合路径缓慢绕行一周回到原样时，态返回时乘上一个相位。除了动力学相位 $-\\frac1\\hbar\\int E\\,dt$，还有一个只取决于路径的**几何相位**，即贝里相位。对于沿磁场方向分量为 $m\\hbar$ 的自旋，若磁场方向沿半顶角为 $\\theta$ 的圆锥绕行一周，

$$\\gamma = -m\\,\\Omega, \\qquad \\Omega = 2\\pi(1 - \\cos\\theta)，$$

其中 $\\Omega$ 是磁场方向所围的立体角。对电子自旋，$m = \\tfrac12$。

> **注意。** 只要绕行足够缓慢，$\\gamma$ 与场强和绕行所用时间都无关。`,
  ),
  coneCases,
  ({ deg, m }) => {
    const O = 2 * Math.PI * (1 - Math.cos(rad(deg)));
    const g = -m * O;
    return {
      prompt: t(
        `A spin with component $m = ${m === 0.5 ? "\\tfrac12" : "1"}$ (in units of $\\hbar$) along a magnetic field follows the field adiabatically as its direction sweeps once around a cone of half-angle $${deg}^\\circ$. Find Berry's phase.`,
        `沿磁场分量为 $m = ${m === 0.5 ? "\\tfrac12" : "1"}$（以 $\\hbar$ 为单位）的自旋绝热地跟随磁场，磁场方向沿半顶角 $${deg}^\\circ$ 的圆锥绕行一周。求贝里相位。`,
      ),
      answer: g,
      unit: "rad",
      mistakes: [
        miss(-g, "Berry's phase is −mΩ, negative for m > 0.", "贝里相位为 −mΩ，m > 0 时为负。"),
        miss(-O, "Multiply the solid angle by m.", "立体角要乘以 m。"),
        miss(-m * 2 * Math.PI * Math.cos(rad(deg)), "The solid angle of a cone is 2π(1 − cos θ).", "圆锥的立体角为 2π(1 − cos θ)。"),
      ],
      reason: t(
        `$\\Omega = 2\\pi(1 - \\cos ${deg}^\\circ) = ${sh(O)}\\ \\mathrm{sr}$, so $\\gamma = -${m === 0.5 ? "\\tfrac12" : "1"} \\times ${sh(O)} = ${qv(g, "rad")}$.`,
        `$\\Omega = 2\\pi(1 - \\cos ${deg}^\\circ) = ${sh(O)}\\ \\mathrm{sr}$，所以 $\\gamma = -${m === 0.5 ? "\\tfrac12" : "1"} \\times ${sh(O)} = ${qv(g, "rad")}$。`,
      ),
      check: t(
        `For $\\theta = 90^\\circ$ the loop is a great circle enclosing a hemisphere, $\\Omega = 2\\pi$; here $\\theta = ${deg}^\\circ$ gives ${deg < 90 ? "less" : "more"} than that, $${sh(O / (2 * Math.PI))} \\times 2\\pi$. ✓`,
        `$\\theta = 90^\\circ$ 时路径是大圆，围出半个球面，$\\Omega = 2\\pi$；这里 $\\theta = ${deg}^\\circ$ 给出${deg < 90 ? "比它小" : "比它大"}的 $${sh(O / (2 * Math.PI))} \\times 2\\pi$。✓`,
      ),
    };
  },
);

type Pace = "adiabatic" | "sudden";
const paceCategories: Record<Pace, Category> = {
  adiabatic: {
    name: t("Adiabatic: the state follows", "绝热：态跟随变化"),
    not: t(
      "The change takes much less than $\\hbar/\\Delta E$, so the state cannot follow.",
      "变化所用时间远小于 $\\hbar/\\Delta E$，所以态跟不上。",
    ),
  },
  sudden: {
    name: t("Sudden: the state is left behind", "突然：态被留在原处"),
    not: t(
      "The change takes much longer than $\\hbar/\\Delta E$, so the state follows.",
      "变化所用时间远大于 $\\hbar/\\Delta E$，所以态能跟随。",
    ),
  },
};
const paceCase = (k: Pace, en: string, zh: string, whyEn: string, whyZh: string): Case<Pace> => ({
  q: t(en, zh),
  k,
  reason: t(`${whyEn} **${k === "adiabatic" ? "Adiabatic" : "Sudden"}**.`, `${whyZh}**${k === "adiabatic" ? "绝热" : "突然"}**。`),
});
const paceCases: readonly Case<Pace>[] = [
  paceCase(
    "adiabatic",
    "A well with levels $0.1\\ \\mathrm{eV}$ apart is widened over $1\\ \\mathrm{ns}$.",
    "能级间隔 $0.1\\ \\mathrm{eV}$ 的势阱在 $1\\ \\mathrm{ns}$ 内被加宽。",
    "$\\hbar/\\Delta E \\approx 7\\ \\mathrm{fs} \\ll 1\\ \\mathrm{ns}$.",
    "$\\hbar/\\Delta E \\approx 7\\ \\mathrm{fs} \\ll 1\\ \\mathrm{ns}$。",
  ),
  paceCase(
    "sudden",
    "A tritium nucleus beta-decays to helium-3; the nuclear charge changes in about $10^{-20}\\ \\mathrm{s}$ while the atomic levels are about $10\\ \\mathrm{eV}$ apart.",
    "氚核β衰变为氦-3；核电荷在约 $10^{-20}\\ \\mathrm{s}$ 内改变，而原子能级间隔约 $10\\ \\mathrm{eV}$。",
    "$\\hbar/\\Delta E \\approx 7 \\times 10^{-17}\\ \\mathrm{s}$, far longer than the change.",
    "$\\hbar/\\Delta E \\approx 7 \\times 10^{-17}\\ \\mathrm{s}$，远长于变化所用时间。",
  ),
  paceCase(
    "adiabatic",
    "The magnetic field on an electron spin ($\\Delta E = 0.1\\ \\mathrm{meV}$) is rotated over $1\\ \\mathrm{s}$.",
    "作用在电子自旋（$\\Delta E = 0.1\\ \\mathrm{meV}$）上的磁场在 $1\\ \\mathrm{s}$ 内转动。",
    "$\\hbar/\\Delta E \\approx 7\\ \\mathrm{ps} \\ll 1\\ \\mathrm{s}$.",
    "$\\hbar/\\Delta E \\approx 7\\ \\mathrm{ps} \\ll 1\\ \\mathrm{s}$。",
  ),
  paceCase(
    "sudden",
    "The field on a spin with $\\Delta E = 1\\ \\mu\\mathrm{eV}$ is reversed in $1\\ \\mathrm{ps}$.",
    "作用在 $\\Delta E = 1\\ \\mu\\mathrm{eV}$ 的自旋上的磁场在 $1\\ \\mathrm{ps}$ 内反向。",
    "$\\hbar/\\Delta E \\approx 0.7\\ \\mathrm{ns} \\gg 1\\ \\mathrm{ps}$.",
    "$\\hbar/\\Delta E \\approx 0.7\\ \\mathrm{ns} \\gg 1\\ \\mathrm{ps}$。",
  ),
  paceCase(
    "adiabatic",
    "The nuclei of a molecule vibrate with a period of $10\\ \\mathrm{fs}$ while its electronic levels are $5\\ \\mathrm{eV}$ apart.",
    "分子中原子核振动周期为 $10\\ \\mathrm{fs}$，而电子能级间隔 $5\\ \\mathrm{eV}$。",
    "$\\hbar/\\Delta E \\approx 0.13\\ \\mathrm{fs} \\ll 10\\ \\mathrm{fs}$: the Born–Oppenheimer picture.",
    "$\\hbar/\\Delta E \\approx 0.13\\ \\mathrm{fs} \\ll 10\\ \\mathrm{fs}$：玻恩–奥本海默图像。",
  ),
  paceCase(
    "sudden",
    "A box with levels $1\\ \\mathrm{meV}$ apart has its wall jump out in $1\\ \\mathrm{fs}$.",
    "能级间隔 $1\\ \\mathrm{meV}$ 的势阱，壁在 $1\\ \\mathrm{fs}$ 内跳出。",
    "$\\hbar/\\Delta E \\approx 0.7\\ \\mathrm{ps} \\gg 1\\ \\mathrm{fs}$.",
    "$\\hbar/\\Delta E \\approx 0.7\\ \\mathrm{ps} \\gg 1\\ \\mathrm{fs}$。",
  ),
  paceCase(
    "adiabatic",
    "An oscillator with $\\hbar\\omega = 10\\ \\mathrm{meV}$ has its spring stiffened over $1\\ \\mathrm{ns}$.",
    "$\\hbar\\omega = 10\\ \\mathrm{meV}$ 的谐振子在 $1\\ \\mathrm{ns}$ 内弹簧变硬。",
    "$\\hbar/\\Delta E \\approx 66\\ \\mathrm{fs} \\ll 1\\ \\mathrm{ns}$.",
    "$\\hbar/\\Delta E \\approx 66\\ \\mathrm{fs} \\ll 1\\ \\mathrm{ns}$。",
  ),
  paceCase(
    "sudden",
    "An atom with levels $2\\ \\mathrm{eV}$ apart is hit by a field switched on in $0.01\\ \\mathrm{fs}$.",
    "能级间隔 $2\\ \\mathrm{eV}$ 的原子受到在 $0.01\\ \\mathrm{fs}$ 内加上的场的作用。",
    "$\\hbar/\\Delta E \\approx 0.33\\ \\mathrm{fs} \\gg 0.01\\ \\mathrm{fs}$.",
    "$\\hbar/\\Delta E \\approx 0.33\\ \\mathrm{fs} \\gg 0.01\\ \\mathrm{fs}$。",
  ),
  paceCase(
    "adiabatic",
    "A qubit with levels $20\\ \\mu\\mathrm{eV}$ apart has its frequency swept over $1\\ \\mu\\mathrm{s}$.",
    "能级间隔 $20\\ \\mu\\mathrm{eV}$ 的量子比特在 $1\\ \\mu\\mathrm{s}$ 内扫过其频率。",
    "$\\hbar/\\Delta E \\approx 33\\ \\mathrm{ps} \\ll 1\\ \\mu\\mathrm{s}$.",
    "$\\hbar/\\Delta E \\approx 33\\ \\mathrm{ps} \\ll 1\\ \\mu\\mathrm{s}$。",
  ),
  paceCase(
    "sudden",
    "The same qubit, $20\\ \\mu\\mathrm{eV}$ apart, has its frequency jumped in $1\\ \\mathrm{ps}$.",
    "同一个量子比特（间隔 $20\\ \\mu\\mathrm{eV}$）的频率在 $1\\ \\mathrm{ps}$ 内跳变。",
    "$\\hbar/\\Delta E \\approx 33\\ \\mathrm{ps} \\gg 1\\ \\mathrm{ps}$.",
    "$\\hbar/\\Delta E \\approx 33\\ \\mathrm{ps} \\gg 1\\ \\mathrm{ps}$。",
  ),
  paceCase(
    "adiabatic",
    "A hydrogen atom ($\\Delta E = 10\\ \\mathrm{eV}$) drifts into an electric field over $1\\ \\mathrm{ns}$.",
    "氢原子（$\\Delta E = 10\\ \\mathrm{eV}$）在 $1\\ \\mathrm{ns}$ 内漂入电场。",
    "$\\hbar/\\Delta E \\approx 0.07\\ \\mathrm{fs} \\ll 1\\ \\mathrm{ns}$.",
    "$\\hbar/\\Delta E \\approx 0.07\\ \\mathrm{fs} \\ll 1\\ \\mathrm{ns}$。",
  ),
  paceCase(
    "sudden",
    "An electron in a quantum dot with levels $10\\ \\mathrm{meV}$ apart feels a gate voltage switched in $1\\ \\mathrm{fs}$.",
    "能级间隔 $10\\ \\mathrm{meV}$ 的量子点中，电子受到在 $1\\ \\mathrm{fs}$ 内切换的栅压作用。",
    "$\\hbar/\\Delta E \\approx 66\\ \\mathrm{fs} \\gg 1\\ \\mathrm{fs}$.",
    "$\\hbar/\\Delta E \\approx 66\\ \\mathrm{fs} \\gg 1\\ \\mathrm{fs}$。",
  ),
];

const paceKP: KnowledgePointDef = {
  id: "adiabatic-or-sudden",
  title: t("Adiabatic or sudden", "绝热还是突然"),
  explanation: t(
    `${adiabaticIntro.en}

To decide, compare the time $T$ over which $H$ changes with the internal time $\\hbar/\\Delta E$, using $\\hbar = 0.658\\ \\mathrm{eV{\\cdot}fs}$:

- $T \\gg \\hbar/\\Delta E$: **adiabatic**, the system stays in its eigenstate.
- $T \\ll \\hbar/\\Delta E$: **sudden**, the wave function is unchanged and the probabilities are $|\\langle\\psi_n'|\\psi\\rangle|^2$.

> **Watch out.** A small gap makes the internal time long: the smaller $\\Delta E$, the slower a change must be to count as adiabatic.`,
    `${adiabaticIntro.zh}

判断时，把 $H$ 变化所用时间 $T$ 与内部时间 $\\hbar/\\Delta E$ 比较，$\\hbar = 0.658\\ \\mathrm{eV{\\cdot}fs}$：

- $T \\gg \\hbar/\\Delta E$：**绝热**，系统保持在本征态。
- $T \\ll \\hbar/\\Delta E$：**突然**，波函数不变，概率为 $|\\langle\\psi_n'|\\psi\\rangle|^2$。

> **注意。** 能隙小意味着内部时间长：$\\Delta E$ 越小，变化必须越慢才算绝热。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      paceCategories,
      paceCases,
      t("Compare the time of the change with $\\hbar/\\Delta E$. ✓", "把变化所用时间与 $\\hbar/\\Delta E$ 比较。✓"),
    ),
};

/** adiabaticApproximationAndBerrysPhase is the topic of the adiabatic theorem, sudden changes and Berry's geometric phase. */
export const adiabaticApproximationAndBerrysPhase: TopicDef = {
  id: "adiabatic-approximation-and-berrys-phase",
  title: t("The Adiabatic Approximation and Berry's Phase", "绝热近似与贝里相位"),
  summary: t(
    "Follow a state through a slowly expanding well, E' = E(L/L')², find Berry's phase −mΩ of a spin carried around a cone, and tell adiabatic from sudden changes by ħ/ΔE.",
    "跟随态通过缓慢膨胀的势阱，E' = E(L/L')²，求沿圆锥绕行的自旋的贝里相位 −mΩ，并用 ħ/ΔE 区分绝热变化与突然变化。",
  ),
  strand: "modern",
  prerequisites: ["two-level-systems-and-rabi-oscillations"],
  encompasses: [],
  intro: t(
    `Move a pendulum's support slowly and it keeps swinging in the same way; jerk it and the motion changes completely.

Quantum systems behave alike. A slow change carries each eigenstate into the corresponding new one, and a slow trip around a loop leaves behind a phase that remembers only the geometry of the path.

In this lesson we work with the adiabatic approximation.`,
    `缓慢移动单摆的悬点，它会照原样继续摆动；猛地一拽，运动就完全改变。

量子系统也是如此。缓慢的变化把每个本征态带到相应的新本征态，而沿闭合路径缓慢绕行一周会留下一个只记得路径几何的相位。

这节课研究绝热近似。`,
  ),
  knowledgePoints: [expandKP, coneKP, paceKP],
};

// Scattering: partial waves and the Born approximation

const scatterIntro = {
  en: `A particle of wave number $k$ scattered by a potential leaves as

$$\\psi \\approx A\\left[e^{ikz} + f(\\theta)\\frac{e^{ikr}}{r}\\right],$$

and the **differential cross section** is $\\dfrac{d\\sigma}{d\\Omega} = |f(\\theta)|^2$; integrating over all directions gives the **total cross section** $\\sigma$. For an electron of energy $E$, $k = \\sqrt{E/(\\hbar^2/2m)}$ with $\\hbar^2/2m = 0.0381\\ \\mathrm{eV{\\cdot}nm^2}$.`,
  zh: `波数为 $k$ 的粒子被势散射后以

$$\\psi \\approx A\\left[e^{ikz} + f(\\theta)\\frac{e^{ikr}}{r}\\right]$$

的形式离开，**微分截面**为 $\\dfrac{d\\sigma}{d\\Omega} = |f(\\theta)|^2$；对所有方向积分得**总截面** $\\sigma$。对能量为 $E$ 的电子，$k = \\sqrt{E/(\\hbar^2/2m)}$，$\\hbar^2/2m = 0.0381\\ \\mathrm{eV{\\cdot}nm^2}$。`,
};

const sphereCases: readonly { a: number; E: number }[] = [
  { a: 0.1, E: 1 },
  { a: 0.2, E: 0.5 },
  { a: 0.05, E: 5 },
  { a: 0.3, E: 0.2 },
  { a: 0.1, E: 3 },
  { a: 0.15, E: 1 },
  { a: 0.25, E: 0.4 },
  { a: 0.08, E: 2 },
  { a: 0.4, E: 0.1 },
  { a: 0.12, E: 1.5 },
  { a: 0.2, E: 0.8 },
  { a: 0.05, E: 10 },
];

const sphereKP = quantityKP(
  "s-wave-scattering-from-a-hard-sphere",
  t("s-wave scattering from a hard sphere", "硬球的 s 波散射"),
  t(
    `${scatterIntro.en}

For a spherically symmetric potential, expand in **partial waves** of angular momentum $l$. Each is shifted by a **phase shift** $\\delta_l$, and

$$\\sigma = \\frac{4\\pi}{k^2}\\sum_l(2l + 1)\\sin^2\\delta_l.$$

At low energy only $l = 0$ matters. For a hard sphere of radius $a$ the $s$ wave $\\sin(kr + \\delta_0)$ must vanish at $r = a$, so $\\delta_0 = -ka$ and

$$\\sigma_0 = \\frac{4\\pi\\sin^2 ka}{k^2},$$

which tends to $4\\pi a^2$ as $ka \\to 0$: four times the geometric cross section.

> **Watch out.** Use $ka$ in radians, and keep the $4\\pi$: a quantum sphere scatters far more than its shadow $\\pi a^2$ at low energy.`,
    `${scatterIntro.zh}

对球对称势，按角动量为 $l$ 的**分波**展开。每个分波移动一个**相移** $\\delta_l$，且

$$\\sigma = \\frac{4\\pi}{k^2}\\sum_l(2l + 1)\\sin^2\\delta_l。$$

低能时只有 $l = 0$ 重要。对半径为 $a$ 的硬球，$s$ 波 $\\sin(kr + \\delta_0)$ 必须在 $r = a$ 处为零，所以 $\\delta_0 = -ka$，

$$\\sigma_0 = \\frac{4\\pi\\sin^2 ka}{k^2}，$$

当 $ka \\to 0$ 时趋于 $4\\pi a^2$：几何截面的四倍。

> **注意。** $ka$ 用弧度，并保留 $4\\pi$：低能时量子硬球的散射远多于它的影子 $\\pi a^2$。`,
  ),
  sphereCases,
  ({ a, E }) => {
    const k = Math.sqrt(E / HB2M);
    const s = (4 * Math.PI * Math.sin(k * a) ** 2) / (k * k);
    return {
      prompt: t(
        `An electron of $${E}\\ \\mathrm{eV}$ scatters from a hard sphere of radius $${a}\\ \\mathrm{nm}$. Keeping only the $s$ wave, find the total cross section. Take $\\hbar^2/2m = 0.0381\\ \\mathrm{eV{\\cdot}nm^2}$.`,
        `能量 $${E}\\ \\mathrm{eV}$ 的电子被半径 $${a}\\ \\mathrm{nm}$ 的硬球散射。只保留 $s$ 波，求总截面。取 $\\hbar^2/2m = 0.0381\\ \\mathrm{eV{\\cdot}nm^2}$。`,
      ),
      answer: s,
      unit: "nm^2",
      mistakes: [
        miss(Math.PI * a * a, "That is the geometric shadow; the s wave gives 4π sin²(ka)/k².", "这是几何影子；s 波给出 4π sin²(ka)/k²。"),
        miss((Math.PI * Math.sin(k * a) ** 2) / (k * k), "The partial-wave sum carries 4π/k².", "分波求和带有 4π/k²。"),
        miss((4 * Math.PI * Math.sin(k * a)) / (k * k), "Square the sine of the phase shift.", "相移的正弦要平方。"),
      ],
      reason: t(
        `$k = \\sqrt{${E}/0.0381} = ${sh(k)}\\ \\mathrm{nm^{-1}}$, $ka = ${sh(k * a)}$, so $\\sigma_0 = \\dfrac{4\\pi\\sin^2(${sh(k * a)})}{${sh(k)}^2} = ${qv(s, "nm^2")}$.`,
        `$k = \\sqrt{${E}/0.0381} = ${sh(k)}\\ \\mathrm{nm^{-1}}$，$ka = ${sh(k * a)}$，所以 $\\sigma_0 = \\dfrac{4\\pi\\sin^2(${sh(k * a)})}{${sh(k)}^2} = ${qv(s, "nm^2")}$。`,
      ),
      check: t(
        `The result lies below the low-energy limit $4\\pi a^2 = ${qv(4 * Math.PI * a * a, "nm^2")}$, since $\\sin ka < ka$. ✓`,
        `结果低于低能极限 $4\\pi a^2 = ${qv(4 * Math.PI * a * a, "nm^2")}$，因为 $\\sin ka < ka$。✓`,
      ),
    };
  },
);

const yukawaCases: readonly { b: number; mu: number; E: number; th: number }[] = [
  { b: 0.1, mu: 5, E: 10, th: 60 },
  { b: 0.2, mu: 2, E: 5, th: 90 },
  { b: 0.05, mu: 10, E: 20, th: 30 },
  { b: 0.1, mu: 1, E: 2, th: 120 },
  { b: 0.3, mu: 4, E: 10, th: 45 },
  { b: 0.1, mu: 3, E: 1, th: 180 },
  { b: 0.2, mu: 5, E: 50, th: 20 },
  { b: 0.05, mu: 2, E: 4, th: 60 },
  { b: 0.15, mu: 6, E: 8, th: 90 },
  { b: 0.1, mu: 2, E: 15, th: 150 },
  { b: 0.25, mu: 8, E: 30, th: 40 },
  { b: 0.08, mu: 1, E: 0.5, th: 100 },
];

const yukawaKP = quantityKP(
  "born-approximation-for-a-yukawa-potential",
  t("The Born approximation for a Yukawa potential", "汤川势的玻恩近似"),
  t(
    `${scatterIntro.en}

When the potential is weak, the **first Born approximation** gives the amplitude as a Fourier transform. For a spherically symmetric $V(r)$,

$$f(\\theta) \\approx -\\frac{2m}{\\hbar^2\\kappa}\\int_0^\\infty rV(r)\\sin(\\kappa r)\\,dr, \\qquad \\kappa = 2k\\sin\\frac\\theta2,$$

where $\\hbar\\kappa$ is the momentum transferred. For the screened Coulomb or **Yukawa** potential $V = \\beta e^{-\\mu r}/r$,

$$f(\\theta) = -\\frac{\\beta}{(\\hbar^2/2m)(\\mu^2 + \\kappa^2)}, \\qquad \\frac{d\\sigma}{d\\Omega} = \\left[\\frac{\\beta}{(\\hbar^2/2m)(\\mu^2 + \\kappa^2)}\\right]^2.$$

With $\\mu \\to 0$ this becomes Rutherford's formula.

> **Watch out.** $\\kappa = 2k\\sin(\\theta/2)$, with the half angle and the 2.`,
    `${scatterIntro.zh}

势弱时，**第一玻恩近似**把散射振幅表示为傅里叶变换。对球对称的 $V(r)$，

$$f(\\theta) \\approx -\\frac{2m}{\\hbar^2\\kappa}\\int_0^\\infty rV(r)\\sin(\\kappa r)\\,dr, \\qquad \\kappa = 2k\\sin\\frac\\theta2，$$

$\\hbar\\kappa$ 是转移的动量。对屏蔽库仑势，即**汤川势** $V = \\beta e^{-\\mu r}/r$，

$$f(\\theta) = -\\frac{\\beta}{(\\hbar^2/2m)(\\mu^2 + \\kappa^2)}, \\qquad \\frac{d\\sigma}{d\\Omega} = \\left[\\frac{\\beta}{(\\hbar^2/2m)(\\mu^2 + \\kappa^2)}\\right]^2。$$

令 $\\mu \\to 0$，这就成为卢瑟福公式。

> **注意。** $\\kappa = 2k\\sin(\\theta/2)$，带有半角和因子 2。`,
  ),
  yukawaCases,
  ({ b, mu, E, th }) => {
    const k = Math.sqrt(E / HB2M);
    const ds = (q: number) => (b / (HB2M * (mu * mu + q * q))) ** 2;
    const q = 2 * k * Math.sin(rad(th) / 2);
    const d = ds(q);
    return {
      prompt: t(
        `An electron of $${E}\\ \\mathrm{eV}$ scatters from the potential $V = \\beta e^{-\\mu r}/r$ with $\\beta = ${b}\\ \\mathrm{eV{\\cdot}nm}$ and $\\mu = ${mu}\\ \\mathrm{nm^{-1}}$. In the Born approximation, find $d\\sigma/d\\Omega$ at $\\theta = ${th}^\\circ$. Take $\\hbar^2/2m = 0.0381\\ \\mathrm{eV{\\cdot}nm^2}$.`,
        `能量 $${E}\\ \\mathrm{eV}$ 的电子被势 $V = \\beta e^{-\\mu r}/r$ 散射，$\\beta = ${b}\\ \\mathrm{eV{\\cdot}nm}$，$\\mu = ${mu}\\ \\mathrm{nm^{-1}}$。在玻恩近似下，求 $\\theta = ${th}^\\circ$ 处的 $d\\sigma/d\\Omega$。取 $\\hbar^2/2m = 0.0381\\ \\mathrm{eV{\\cdot}nm^2}$。`,
      ),
      answer: d,
      unit: "nm^2",
      mistakes: [
        miss(ds(k * Math.sin(rad(th) / 2)), "κ = 2k sin(θ/2): the factor 2 is missing.", "κ = 2k sin(θ/2)：漏了因子 2。"),
        miss(ds(2 * k * Math.sin(rad(th))), "Use the half angle θ/2.", "要用半角 θ/2。"),
        miss(Math.sqrt(d), "That is |f|; the cross section is |f|².", "这是 |f|；截面是 |f|²。"),
      ],
      reason: t(
        `$k = \\sqrt{${E}/0.0381} = ${sh(k)}\\ \\mathrm{nm^{-1}}$ and $\\kappa = 2k\\sin ${th / 2}^\\circ = ${sh(q)}\\ \\mathrm{nm^{-1}}$. Then $|f| = \\dfrac{${b}}{0.0381 \\times (${mu}^2 + ${sh(q)}^2)} = ${qv(Math.sqrt(d), "nm")}$, so $\\dfrac{d\\sigma}{d\\Omega} = ${qv(d, "nm^2")}$.`,
        `$k = \\sqrt{${E}/0.0381} = ${sh(k)}\\ \\mathrm{nm^{-1}}$，$\\kappa = 2k\\sin ${th / 2}^\\circ = ${sh(q)}\\ \\mathrm{nm^{-1}}$。则 $|f| = \\dfrac{${b}}{0.0381 \\times (${mu}^2 + ${sh(q)}^2)} = ${qv(Math.sqrt(d), "nm")}$，所以 $\\dfrac{d\\sigma}{d\\Omega} = ${qv(d, "nm^2")}$。`,
      ),
      check: t(
        `Forward, $\\kappa = 0$ gives the largest value $[${b}/(0.0381 \\times ${mu}^2)]^2 = ${qv(ds(0), "nm^2")}$, and the result is smaller, as it must be. ✓`,
        `向前方向 $\\kappa = 0$ 给出最大值 $[${b}/(0.0381 \\times ${mu}^2)]^2 = ${qv(ds(0), "nm^2")}$，结果比它小，理应如此。✓`,
      ),
    };
  },
);

const opticalCases: readonly { E: number; im: number }[] = [
  { E: 1, im: 0.1 },
  { E: 10, im: 0.05 },
  { E: 0.5, im: 0.2 },
  { E: 4, im: 0.3 },
  { E: 2, im: 0.02 },
  { E: 20, im: 0.15 },
  { E: 0.1, im: 0.08 },
  { E: 5, im: 0.5 },
  { E: 3, im: 0.12 },
  { E: 50, im: 0.04 },
  { E: 0.8, im: 0.25 },
  { E: 15, im: 0.4 },
];

const opticalKP = quantityKP(
  "the-optical-theorem",
  t("The optical theorem", "光学定理"),
  t(
    `${scatterIntro.en}

In partial waves, $f(0) = \\dfrac1k\\sum_l(2l + 1)e^{i\\delta_l}\\sin\\delta_l$, whose imaginary part is $\\dfrac1k\\sum_l(2l + 1)\\sin^2\\delta_l$. Comparing with $\\sigma$ gives the **optical theorem**

$$\\sigma = \\frac{4\\pi}{k}\\,\\mathrm{Im}\\,f(0).$$

The scattered wave must take probability from the incident beam, and it does so by interfering with it in the forward direction.

> **Watch out.** It is $4\\pi/k$, not $4\\pi/k^2$: $f$ already has the dimension of length.`,
    `${scatterIntro.zh}

用分波表示，$f(0) = \\dfrac1k\\sum_l(2l + 1)e^{i\\delta_l}\\sin\\delta_l$，其虚部为 $\\dfrac1k\\sum_l(2l + 1)\\sin^2\\delta_l$。与 $\\sigma$ 比较得**光学定理**

$$\\sigma = \\frac{4\\pi}{k}\\,\\mathrm{Im}\\,f(0)。$$

散射波必须从入射束中取走概率，它通过在向前方向与入射波干涉做到这一点。

> **注意。** 是 $4\\pi/k$，不是 $4\\pi/k^2$：$f$ 本身已具有长度的量纲。`,
  ),
  opticalCases,
  ({ E, im }) => {
    const k = Math.sqrt(E / HB2M);
    const s = ((4 * Math.PI) / k) * im;
    return {
      prompt: t(
        `For electrons of $${E}\\ \\mathrm{eV}$, the forward scattering amplitude of a target has imaginary part $\\mathrm{Im}\\,f(0) = ${im}\\ \\mathrm{nm}$. Find the total cross section. Take $\\hbar^2/2m = 0.0381\\ \\mathrm{eV{\\cdot}nm^2}$.`,
        `对 $${E}\\ \\mathrm{eV}$ 的电子，某靶的向前散射振幅的虚部为 $\\mathrm{Im}\\,f(0) = ${im}\\ \\mathrm{nm}$。求总截面。取 $\\hbar^2/2m = 0.0381\\ \\mathrm{eV{\\cdot}nm^2}$。`,
      ),
      answer: s,
      unit: "nm^2",
      mistakes: [
        miss(4 * Math.PI * im * im, "The theorem is linear in Im f(0), with 4π/k.", "定理对 Im f(0) 是线性的，带 4π/k。"),
        miss(((2 * Math.PI) / k) * im, "The factor is 4π/k.", "因子是 4π/k。"),
        miss(4 * Math.PI * k * im, "Divide by k, not multiply.", "要除以 k，不是乘。"),
      ],
      reason: t(
        `$k = \\sqrt{${E}/0.0381} = ${sh(k)}\\ \\mathrm{nm^{-1}}$, so $\\sigma = \\dfrac{4\\pi}{${sh(k)}} \\times ${im} = ${qv(s, "nm^2")}$.`,
        `$k = \\sqrt{${E}/0.0381} = ${sh(k)}\\ \\mathrm{nm^{-1}}$，所以 $\\sigma = \\dfrac{4\\pi}{${sh(k)}} \\times ${im} = ${qv(s, "nm^2")}$。`,
      ),
      check: t(
        `The units work: $\\mathrm{nm}/\\mathrm{nm^{-1}} = \\mathrm{nm^2}$; and since $|f(0)| \\ge \\mathrm{Im}\\,f(0)$, the forward cross section $|f(0)|^2 \\ge ${qv(im * im, "nm^2")}$. ✓`,
        `单位相符：$\\mathrm{nm}/\\mathrm{nm^{-1}} = \\mathrm{nm^2}$；且因 $|f(0)| \\ge \\mathrm{Im}\\,f(0)$，向前微分截面 $|f(0)|^2 \\ge ${qv(im * im, "nm^2")}$。✓`,
      ),
    };
  },
);

/** partialWavesAndTheBornApproximation is the topic of quantum scattering: partial waves, the Born approximation and the optical theorem. */
export const partialWavesAndTheBornApproximation: TopicDef = {
  id: "partial-waves-and-the-born-approximation",
  title: t("Partial Waves and the Born Approximation", "分波法与玻恩近似"),
  summary: t(
    "Find the s-wave cross section 4π sin²(ka)/k² of a hard sphere, the Born cross section of a Yukawa potential with κ = 2k sin(θ/2), and total cross sections from the optical theorem σ = (4π/k) Im f(0).",
    "求硬球的 s 波截面 4π sin²(ka)/k²，在 κ = 2k sin(θ/2) 下求汤川势的玻恩截面，并由光学定理 σ = (4π/k) Im f(0) 求总截面。",
  ),
  strand: "modern",
  prerequisites: ["orbital-angular-momentum", "scattering-at-a-step"],
  encompasses: [],
  intro: t(
    `Almost everything we know about atoms, nuclei and particles came from firing something at them and watching where it went.

Quantum scattering theory turns the angles into information about the target. At low energy a few phase shifts say it all; for weak potentials the Born approximation reads the potential off as a Fourier transform.

In this lesson we calculate scattering cross sections.`,
    `我们对原子、原子核和粒子的了解，几乎都来自向它们射出东西，观察它去了哪里。

量子散射理论把角度转化为关于靶的信息。低能时几个相移就能说明一切；对弱势，玻恩近似把势作为傅里叶变换读出来。

这节课计算散射截面。`,
  ),
  knowledgePoints: [sphereKP, yukawaKP, opticalKP],
};

// Entanglement and Bell's inequality

const bellIntro = {
  en: `Two spin-½ particles in the **singlet** $\\dfrac{1}{\\sqrt2}(|{\\uparrow\\downarrow}\\rangle - |{\\downarrow\\uparrow}\\rangle)$ are **entangled**: neither has a state of its own, yet their measurements are correlated. If one spin is measured along $\\hat a$ and the other along $\\hat b$, with results $\\pm1$, quantum mechanics predicts

$$E(\\hat a, \\hat b) = \\langle(\\boldsymbol\\sigma_1\\cdot\\hat a)(\\boldsymbol\\sigma_2\\cdot\\hat b)\\rangle = -\\cos\\theta,$$

where $\\theta$ is the angle between the two directions.`,
  zh: `处于**单态** $\\dfrac{1}{\\sqrt2}(|{\\uparrow\\downarrow}\\rangle - |{\\downarrow\\uparrow}\\rangle)$ 的两个自旋 ½ 粒子是**纠缠**的：两者都没有自己的态，测量结果却相互关联。若一个自旋沿 $\\hat a$、另一个沿 $\\hat b$ 测量，结果为 $\\pm1$，量子力学预言

$$E(\\hat a, \\hat b) = \\langle(\\boldsymbol\\sigma_1\\cdot\\hat a)(\\boldsymbol\\sigma_2\\cdot\\hat b)\\rangle = -\\cos\\theta，$$

其中 $\\theta$ 是两个方向的夹角。`,
};

const singletCases: readonly { deg: number; both: boolean }[] = [
  { deg: 60, both: true },
  { deg: 45, both: false },
  { deg: 120, both: true },
  { deg: 30, both: false },
  { deg: 90, both: true },
  { deg: 150, both: false },
  { deg: 180, both: true },
  { deg: 20, both: false },
  { deg: 45, both: true },
  { deg: 135, both: false },
  { deg: 30, both: true },
  { deg: 70, both: false },
];

const singletKP = quantityKP(
  "correlations-of-the-singlet",
  t("Correlations of the singlet", "单态的关联"),
  t(
    `${bellIntro.en}

The four outcomes have probabilities

$$P(+,+) = P(-,-) = \\tfrac12\\sin^2\\frac\\theta2, \\qquad P(+,-) = P(-,+) = \\tfrac12\\cos^2\\frac\\theta2,$$

so $E = P_{\\text{same}} - P_{\\text{opposite}} = \\sin^2\\frac\\theta2 - \\cos^2\\frac\\theta2 = -\\cos\\theta$. Along the same axis the results are always opposite.

> **Watch out.** Each single result is still a fair coin: $P(+) = \\tfrac12$ for either particle alone, whatever the angle.`,
    `${bellIntro.zh}

四种结果的概率为

$$P(+,+) = P(-,-) = \\tfrac12\\sin^2\\frac\\theta2, \\qquad P(+,-) = P(-,+) = \\tfrac12\\cos^2\\frac\\theta2，$$

所以 $E = P_{\\text{同}} - P_{\\text{异}} = \\sin^2\\frac\\theta2 - \\cos^2\\frac\\theta2 = -\\cos\\theta$。沿同一轴测量时结果总是相反。

> **注意。** 单独看每个结果仍像公平的硬币：无论夹角多大，任一粒子单独的 $P(+) = \\tfrac12$。`,
  ),
  singletCases,
  ({ deg, both }) => {
    const th = rad(deg);
    if (both) {
      const P = 0.5 * Math.sin(th / 2) ** 2;
      return {
        prompt: t(
          `Two particles in the singlet state have their spins measured along directions $${deg}^\\circ$ apart. Find the probability that both give $+1$.`,
          `处于单态的两个粒子沿夹角 $${deg}^\\circ$ 的方向测量自旋。求两者都得到 $+1$ 的概率。`,
        ),
        answer: P,
        unit: "",
        mistakes: [
          miss(0.5 * Math.cos(th / 2) ** 2, "cos²(θ/2) belongs to opposite results.", "cos²(θ/2) 对应相反的结果。"),
          miss(
            Math.sin(th / 2) ** 2,
            "Same results split equally between ++ and −−: take half.",
            "相同的结果在 ++ 与 −− 之间平分：取一半。",
          ),
          miss(0.5 * Math.sin(th) ** 2, "The angle in the formula is θ/2.", "公式中的角是 θ/2。"),
        ],
        reason: t(
          `$P(+,+) = \\tfrac12\\sin^2(${deg / 2}^\\circ) = ${qv(P, "")}$.`,
          `$P(+,+) = \\tfrac12\\sin^2(${deg / 2}^\\circ) = ${qv(P, "")}$。`,
        ),
        check: t(
          `The four probabilities $2 \\times ${sh(P)} + 2 \\times ${sh(0.5 - P)}$ add to $1$. ✓`,
          `四个概率 $2 \\times ${sh(P)} + 2 \\times ${sh(0.5 - P)}$ 之和为 $1$。✓`,
        ),
      };
    }
    const E = -Math.cos(th);
    return {
      prompt: t(
        `Two particles in the singlet state have their spins measured along directions $${deg}^\\circ$ apart. Find the expected value of the product of the two results.`,
        `处于单态的两个粒子沿夹角 $${deg}^\\circ$ 的方向测量自旋。求两个结果乘积的期望值。`,
      ),
      answer: E,
      unit: "",
      mistakes: [
        miss(-E, "In the singlet the results are anticorrelated: E = −cos θ.", "单态中结果反关联：E = −cos θ。"),
        miss(-Math.cos(th / 2), "E = −cos θ, with the full angle.", "E = −cos θ，用全角。"),
        miss(
          1 - (2 * deg) / 180,
          "That is the straight line a hidden-variable model can give, not the quantum value.",
          "这是隐变量模型可能给出的直线，不是量子力学的值。",
        ),
      ],
      reason: t(`$E = -\\cos ${deg}^\\circ = ${qv(E, "")}$.`, `$E = -\\cos ${deg}^\\circ = ${qv(E, "")}$。`),
      check: t(
        `From the probabilities, $\\sin^2 ${deg / 2}^\\circ - \\cos^2 ${deg / 2}^\\circ = ${sh(Math.sin(th / 2) ** 2)} - ${sh(Math.cos(th / 2) ** 2)} = ${sh(E)}$. ✓`,
        `由概率得 $\\sin^2 ${deg / 2}^\\circ - \\cos^2 ${deg / 2}^\\circ = ${sh(Math.sin(th / 2) ** 2)} - ${sh(Math.cos(th / 2) ** 2)} = ${sh(E)}$。✓`,
      ),
    };
  },
);

const chshPhis: readonly number[] = [45, 30, 22.5, 60, 15, 40, 50, 35, 25, 55, 20, 10];

const chshKP = quantityKP(
  "the-chsh-inequality",
  t("The Bell inequality of Clauser, Horne, Shimony and Holt", "克劳泽–霍恩–西摩尼–霍尔特形式的贝尔不等式"),
  t(
    `${bellIntro.en}

Bell showed that any theory of **local hidden variables**, in which each particle carries predetermined answers, must satisfy limits that quantum mechanics breaks. In the form of Clauser, Horne, Shimony and Holt, with two settings $\\hat a, \\hat a'$ on one side and $\\hat b, \\hat b'$ on the other,

$$S = \\left|E(\\hat a, \\hat b) - E(\\hat a, \\hat b') + E(\\hat a', \\hat b) + E(\\hat a', \\hat b')\\right| \\le 2.$$

For the singlet, with all four directions in one plane, the angles $\\hat a = 0$, $\\hat b = \\varphi$, $\\hat a' = 2\\varphi$, $\\hat b' = 3\\varphi$ give $S = |3\\cos\\varphi - \\cos3\\varphi|$, which reaches $2\\sqrt2 = 2.83$ at $\\varphi = 45^\\circ$. Experiments find the quantum value.

> **Watch out.** Mind the one minus sign in $S$, and take each angle as the difference of the two directions.`,
    `${bellIntro.zh}

贝尔证明，任何**局域隐变量**理论（每个粒子都携带预先确定的答案）必须满足量子力学会打破的限制。在克劳泽、霍恩、西摩尼与霍尔特的形式中，一侧有两个设置 $\\hat a, \\hat a'$，另一侧有 $\\hat b, \\hat b'$，

$$S = \\left|E(\\hat a, \\hat b) - E(\\hat a, \\hat b') + E(\\hat a', \\hat b) + E(\\hat a', \\hat b')\\right| \\le 2。$$

对单态，四个方向在同一平面内，取 $\\hat a = 0$、$\\hat b = \\varphi$、$\\hat a' = 2\\varphi$、$\\hat b' = 3\\varphi$，得 $S = |3\\cos\\varphi - \\cos3\\varphi|$，在 $\\varphi = 45^\\circ$ 时达到 $2\\sqrt2 = 2.83$。实验测得的正是量子力学的值。

> **注意。** 注意 $S$ 中唯一的负号，每个角都取两个方向之差。`,
  ),
  chshPhis,
  (phi) => {
    const p = rad(phi);
    const S = Math.abs(3 * Math.cos(p) - Math.cos(3 * p));
    return {
      prompt: t(
        `Two particles in the singlet state are measured in one plane at $\\hat a = 0^\\circ$ or $\\hat a' = ${2 * phi}^\\circ$ on one side and $\\hat b = ${phi}^\\circ$ or $\\hat b' = ${3 * phi}^\\circ$ on the other. Find $S = |E(\\hat a, \\hat b) - E(\\hat a, \\hat b') + E(\\hat a', \\hat b) + E(\\hat a', \\hat b')|$.`,
        `处于单态的两个粒子在同一平面内测量：一侧取 $\\hat a = 0^\\circ$ 或 $\\hat a' = ${2 * phi}^\\circ$，另一侧取 $\\hat b = ${phi}^\\circ$ 或 $\\hat b' = ${3 * phi}^\\circ$。求 $S = |E(\\hat a, \\hat b) - E(\\hat a, \\hat b') + E(\\hat a', \\hat b) + E(\\hat a', \\hat b')|$。`,
      ),
      answer: S,
      unit: "",
      mistakes: [
        miss(Math.abs(3 * Math.cos(p) + Math.cos(3 * p)), "E(a, b') enters with a minus sign.", "E(a, b') 前面是负号。"),
        miss(2, "2 is the hidden-variable bound, not the quantum value.", "2 是隐变量的上界，不是量子力学的值。"),
        miss(2 * Math.SQRT2, "2√2 is reached only at φ = 45°.", "2√2 只在 φ = 45° 时达到。"),
      ],
      reason: t(
        `$E(\\hat a, \\hat b) = E(\\hat a', \\hat b) = E(\\hat a', \\hat b') = -\\cos ${phi}^\\circ = ${sh(-Math.cos(p))}$ and $E(\\hat a, \\hat b') = -\\cos ${3 * phi}^\\circ = ${sh(-Math.cos(3 * p))}$, so $S = |3 \\times (${sh(-Math.cos(p))}) - (${sh(-Math.cos(3 * p))})| = ${qv(S, "")}$.`,
        `$E(\\hat a, \\hat b) = E(\\hat a', \\hat b) = E(\\hat a', \\hat b') = -\\cos ${phi}^\\circ = ${sh(-Math.cos(p))}$，$E(\\hat a, \\hat b') = -\\cos ${3 * phi}^\\circ = ${sh(-Math.cos(3 * p))}$，所以 $S = |3 \\times (${sh(-Math.cos(p))}) - (${sh(-Math.cos(3 * p))})| = ${qv(S, "")}$。`,
      ),
      check: t(
        `$S$ cannot exceed $2\\sqrt2 = 2.83$, and ${S > 2 ? "it exceeds 2 here, so no local hidden-variable theory could produce these correlations" : "here it stays at or below 2, so these settings do not test Bell's inequality"}. ✓`,
        `$S$ 不能超过 $2\\sqrt2 = 2.83$；${S > 2 ? "这里它超过 2，所以任何局域隐变量理论都无法产生这些关联" : "这里它不超过 2，所以这组设置检验不了贝尔不等式"}。✓`,
      ),
    };
  },
);

type Ent = "product" | "entangled";
const entCategories: Record<Ent, Category> = {
  product: {
    name: t("A product state", "直积态"),
    not: t("Here $ad - bc \\ne 0$, so the state cannot be factored.", "这里 $ad - bc \\ne 0$，所以态不能分解。"),
  },
  entangled: {
    name: t("An entangled state", "纠缠态"),
    not: t("Here $ad - bc = 0$, so the state factors into two single-particle states.", "这里 $ad - bc = 0$，所以态可分解为两个单粒子态。"),
  },
};
const entCase = (tex: string, a: string, b: string, c: string, d: string, det: string, product: boolean): Case<Ent> => ({
  q: t(`$${tex}$`, `$${tex}$`),
  k: product ? "product" : "entangled",
  reason: t(
    `$a = ${a}$, $b = ${b}$, $c = ${c}$, $d = ${d}$: $ad - bc = ${det}$, so it is ${product ? "a **product state**" : "**entangled**"}.`,
    `$a = ${a}$，$b = ${b}$，$c = ${c}$，$d = ${d}$：$ad - bc = ${det}$，所以它是${product ? "**直积态**" : "**纠缠态**"}。`,
  ),
});
const entCases: readonly Case<Ent>[] = [
  entCase(
    "\\tfrac12(|00\\rangle + |01\\rangle + |10\\rangle + |11\\rangle)",
    "\\tfrac12",
    "\\tfrac12",
    "\\tfrac12",
    "\\tfrac12",
    "0",
    true,
  ),
  entCase("\\tfrac1{\\sqrt2}(|00\\rangle + |11\\rangle)", "\\tfrac1{\\sqrt2}", "0", "0", "\\tfrac1{\\sqrt2}", "\\tfrac12", false),
  entCase("\\tfrac1{\\sqrt2}(|00\\rangle + |01\\rangle)", "\\tfrac1{\\sqrt2}", "\\tfrac1{\\sqrt2}", "0", "0", "0", true),
  entCase("\\tfrac1{\\sqrt2}(|01\\rangle - |10\\rangle)", "0", "\\tfrac1{\\sqrt2}", "-\\tfrac1{\\sqrt2}", "0", "\\tfrac12", false),
  entCase(
    "\\tfrac12(|00\\rangle - |01\\rangle + |10\\rangle - |11\\rangle)",
    "\\tfrac12",
    "-\\tfrac12",
    "\\tfrac12",
    "-\\tfrac12",
    "0",
    true,
  ),
  entCase(
    "\\tfrac12(|00\\rangle + |01\\rangle + |10\\rangle - |11\\rangle)",
    "\\tfrac12",
    "\\tfrac12",
    "\\tfrac12",
    "-\\tfrac12",
    "-\\tfrac12",
    false,
  ),
  entCase("|10\\rangle", "0", "0", "1", "0", "0", true),
  entCase("\\tfrac35|00\\rangle + \\tfrac45|11\\rangle", "\\tfrac35", "0", "0", "\\tfrac45", "\\tfrac{12}{25}", false),
  entCase("\\tfrac35|00\\rangle + \\tfrac45|01\\rangle", "\\tfrac35", "\\tfrac45", "0", "0", "0", true),
  entCase(
    "\\tfrac1{\\sqrt3}(|00\\rangle + |01\\rangle + |10\\rangle)",
    "\\tfrac1{\\sqrt3}",
    "\\tfrac1{\\sqrt3}",
    "\\tfrac1{\\sqrt3}",
    "0",
    "-\\tfrac13",
    false,
  ),
  entCase("\\tfrac1{\\sqrt2}(|01\\rangle + |11\\rangle)", "0", "\\tfrac1{\\sqrt2}", "0", "\\tfrac1{\\sqrt2}", "0", true),
  entCase("\\tfrac1{\\sqrt2}(|01\\rangle + |10\\rangle)", "0", "\\tfrac1{\\sqrt2}", "\\tfrac1{\\sqrt2}", "0", "-\\tfrac12", false),
];

const entKP: KnowledgePointDef = {
  id: "entangled-or-product",
  title: t("Entangled or product", "纠缠还是直积"),
  explanation: t(
    `${bellIntro.en}

A general state of two qubits is $a|00\\rangle + b|01\\rangle + c|10\\rangle + d|11\\rangle$. It is a **product state** $(\\alpha|0\\rangle + \\beta|1\\rangle)(\\gamma|0\\rangle + \\delta|1\\rangle)$ exactly when $a = \\alpha\\gamma$, $b = \\alpha\\delta$, $c = \\beta\\gamma$, $d = \\beta\\delta$, which forces

$$ad - bc = 0.$$

If $ad - bc \\ne 0$, the state is **entangled**: no description of each particle on its own reproduces it.

> **Watch out.** A sum of several terms can still be a product, as $\\tfrac12(|00\\rangle + |01\\rangle + |10\\rangle + |11\\rangle) = |{+}\\rangle|{+}\\rangle$; check the determinant rather than counting terms.`,
    `${bellIntro.zh}

两个量子比特的一般态为 $a|00\\rangle + b|01\\rangle + c|10\\rangle + d|11\\rangle$。它是**直积态** $(\\alpha|0\\rangle + \\beta|1\\rangle)(\\gamma|0\\rangle + \\delta|1\\rangle)$ 当且仅当 $a = \\alpha\\gamma$、$b = \\alpha\\delta$、$c = \\beta\\gamma$、$d = \\beta\\delta$，这迫使

$$ad - bc = 0。$$

若 $ad - bc \\ne 0$，态就是**纠缠**的：任何对单个粒子各自的描述都无法再现它。

> **注意。** 好几项之和仍可能是直积，例如 $\\tfrac12(|00\\rangle + |01\\rangle + |10\\rangle + |11\\rangle) = |{+}\\rangle|{+}\\rangle$；要检查行列式，而不是数项数。`,
  ),
  generate: (rng) =>
    classify(rng, entCategories, entCases, t("Compute $ad - bc$ from the four amplitudes. ✓", "由四个振幅计算 $ad - bc$。✓")),
};

/** entanglementAndBellsInequality is the topic of entangled states, the singlet's correlations and Bell's inequality. */
export const entanglementAndBellsInequality: TopicDef = {
  id: "entanglement-and-bells-inequality",
  title: t("Entanglement and Bell's Inequality", "纠缠与贝尔不等式"),
  summary: t(
    "Find the singlet's correlations E = −cos θ and P(+,+) = ½ sin²(θ/2), the Bell parameter S for given settings against the local bound 2, and tell entangled from product states by ad − bc.",
    "求单态的关联 E = −cos θ 与 P(+,+) = ½ sin²(θ/2)，对给定设置求贝尔参量 S 并与局域上界 2 比较，并用 ad − bc 区分纠缠态与直积态。",
  ),
  strand: "modern",
  prerequisites: ["addition-of-angular-momenta"],
  encompasses: [],
  intro: t(
    `Einstein called it spooky action at a distance: measure one particle of an entangled pair, and the other's result is fixed, however far away.

Bell turned the debate into an experiment. Any theory in which particles carry their answers with them obeys an inequality; quantum mechanics, and nature, break it.

In this lesson we work with entangled states.`,
    `爱因斯坦称之为鬼魅般的超距作用：测量纠缠对中的一个粒子，另一个的结果就被确定，无论相距多远。

贝尔把这场争论变成了实验。任何让粒子随身携带答案的理论都服从一个不等式；量子力学，以及自然界，都打破了它。

这节课研究纠缠态。`,
  ),
  knowledgePoints: [singletKP, chshKP, entKP],
};
