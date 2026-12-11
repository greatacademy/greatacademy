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

/** HBAR_MEVPS is ħ in meV·ps, and H_EVFS is h in eV·fs. */
const HBAR_MEVPS = 0.6582;
const H_EVFS = 4.1357;
/** HC_EVNM is hc in eV·nm. */
const HC_EVNM = 1239.8;
/** H2M is ħ²/2mₑ in eV·nm², and H8M is h²/8mₑ in eV·nm². */
const H2M = 0.0381;
const H8M = 0.376;
/** HM_NP is ħ²/2μ for a neutron and a proton, ħ²/m_N, in MeV·fm². */
const HM_NP = 41.44;
/** RY is the Rydberg energy in eV and A0 the Bohr radius in nm. */
const RY = 13.6;
const A0 = 0.0529;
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

/** half writes a whole or half-integer as LaTeX. */
const half = (x: number): string => (Number.isInteger(x) ? `${x}` : `${x < 0 ? "-" : ""}\\tfrac{${Math.round(2 * Math.abs(x))}}{2}`);

/** mat writes a symmetric 2 × 2 matrix as LaTeX. */
const mat = (a: number, b: number, d: number): string => `\\begin{pmatrix} ${a} & ${b} \\\\ ${b} & ${d} \\end{pmatrix}`;

// Change of basis and unitary transformations

const basisIntro = t(
  `A state or an operator is written in numbers only once a basis is chosen, and the same physics can be written in many bases. Turning an orthonormal basis $\\{|1\\rangle, |2\\rangle\\}$ through an angle $\\theta$ gives a new one,

$$|1'\\rangle = \\cos\\theta\\,|1\\rangle + \\sin\\theta\\,|2\\rangle, \\qquad |2'\\rangle = -\\sin\\theta\\,|1\\rangle + \\cos\\theta\\,|2\\rangle.$$

The columns of $U = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$ are the new basis vectors, and $U$ is **unitary**, $U^{\\dagger}U = 1$, because the new basis is orthonormal too. An operator's matrix in the new basis is

$$H' = U^{\\dagger}HU, \\qquad H'_{ij} = \\langle i'|H|j'\\rangle.$$

The physics does not change: the eigenvalues, the trace and the determinant of $H'$ are those of $H$.`,
  `只有选定了基，态和算符才能写成数。同样的物理可以写在许多不同的基中。把正交归一基 $\\{|1\\rangle, |2\\rangle\\}$ 转过角 $\\theta$，得到新基

$$|1'\\rangle = \\cos\\theta\\,|1\\rangle + \\sin\\theta\\,|2\\rangle, \\qquad |2'\\rangle = -\\sin\\theta\\,|1\\rangle + \\cos\\theta\\,|2\\rangle。$$

$U = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$ 的各列就是新的基矢；新基也正交归一，所以 $U$ 是**幺正**的，$U^{\\dagger}U = 1$。算符在新基中的矩阵为

$$H' = U^{\\dagger}HU, \\qquad H'_{ij} = \\langle i'|H|j'\\rangle。$$

物理不变：$H'$ 的本征值、迹和行列式都与 $H$ 的相同。`,
);

/** diagCases are H₁₁, H₂₂ and H₁₂ in meV and the angle θ in degrees. */
const diagCases: readonly (readonly [number, number, number, number])[] = [
  [10, 4, 3, 30],
  [6, 2, 1, 45],
  [8, 8, 2, 20],
  [5, -3, 2, 60],
  [12, 6, -2, 30],
  [0, 10, 4, 25],
  [7, 1, 3, 15],
  [3, 9, 2, 40],
  [20, 10, 5, 35],
  [-4, 4, 1, 50],
  [9, 5, -3, 70],
  [2, 6, 3, 10],
];

const diagKP = quantityKP(
  "diagonal-element-in-a-new-basis",
  t("A diagonal element in a new basis", "新基中的对角元"),
  both(
    basisIntro,
    `The diagonal element is the expectation value of $H$ in the new basis state. Expanding $\\langle 1'|H|1'\\rangle$ with $|1'\\rangle = \\cos\\theta|1\\rangle + \\sin\\theta|2\\rangle$:

$$H'_{11} = H_{11}\\cos^{2}\\theta + 2H_{12}\\sin\\theta\\cos\\theta + H_{22}\\sin^{2}\\theta.$$

The cross term appears twice, once as $H_{12}$ and once as $H_{21}$, which are equal for a real symmetric matrix.

> **Watch out.** Keep the factor $2$ on the off-diagonal term, and pair $\\cos^{2}\\theta$ with $H_{11}$: at $\\theta = 0$ the new basis is the old one.`,
    `对角元就是 $H$ 在新基态中的期望值。用 $|1'\\rangle = \\cos\\theta|1\\rangle + \\sin\\theta|2\\rangle$ 展开 $\\langle 1'|H|1'\\rangle$：

$$H'_{11} = H_{11}\\cos^{2}\\theta + 2H_{12}\\sin\\theta\\cos\\theta + H_{22}\\sin^{2}\\theta。$$

交叉项出现两次，一次是 $H_{12}$，一次是 $H_{21}$；对实对称矩阵两者相等。

> **注意。** 非对角项前的因子 $2$ 不能丢；$\\cos^{2}\\theta$ 配 $H_{11}$：$\\theta = 0$ 时新基就是旧基。`,
  ),
  diagCases,
  ([a, d, b, deg]) => {
    const c = Math.cos(deg * DEG);
    const s = Math.sin(deg * DEG);
    const value = a * c * c + 2 * b * s * c + d * s * s;
    const other = a * s * s - 2 * b * s * c + d * c * c;
    return {
      prompt: t(
        `In the basis $|1\\rangle, |2\\rangle$ a two-level Hamiltonian is $H = ${mat(a, b, d)}\\ \\mathrm{meV}$. A new basis is $|1'\\rangle = \\cos\\theta|1\\rangle + \\sin\\theta|2\\rangle$, $|2'\\rangle = -\\sin\\theta|1\\rangle + \\cos\\theta|2\\rangle$ with $\\theta = ${deg}^{\\circ}$. What is $H'_{11} = \\langle 1'|H|1'\\rangle$?`,
        `在基 $|1\\rangle, |2\\rangle$ 中，二能级哈密顿量为 $H = ${mat(a, b, d)}\\ \\mathrm{meV}$。新基为 $|1'\\rangle = \\cos\\theta|1\\rangle + \\sin\\theta|2\\rangle$，$|2'\\rangle = -\\sin\\theta|1\\rangle + \\cos\\theta|2\\rangle$，$\\theta = ${deg}^{\\circ}$。$H'_{11} = \\langle 1'|H|1'\\rangle$ 是多少？`,
      ),
      answer: value,
      unit: "meV",
      mistakes: [
        miss(
          a * c * c + b * s * c + d * s * s,
          "The cross term comes twice, from H₁₂ and H₂₁: 2H₁₂ sin θ cos θ.",
          "交叉项来自 H₁₂ 和 H₂₁ 两项：2H₁₂ sin θ cos θ。",
        ),
        miss(
          a * s * s + 2 * b * s * c + d * c * c,
          "cos²θ goes with H₁₁: at θ = 0 the answer must be H₁₁.",
          "cos²θ 配 H₁₁：θ = 0 时结果必须是 H₁₁。",
        ),
        miss(a * c * c + d * s * s, "The off-diagonal elements contribute too.", "非对角元也有贡献。"),
        miss(
          a * c * c - 2 * b * s * c + d * s * s,
          "|1′⟩ has +sin θ on |2⟩, so the cross term is +2H₁₂ sin θ cos θ.",
          "|1′⟩ 中 |2⟩ 的系数是 +sin θ，交叉项为 +2H₁₂ sin θ cos θ。",
        ),
      ],
      reason: t(
        `With $\\cos\\theta = ${sh(c)}$ and $\\sin\\theta = ${sh(s)}$:

$$H'_{11} = ${a}(${sh(c)})^{2} + 2(${b})(${sh(s)})(${sh(c)}) + ${d}(${sh(s)})^{2} \\approx ${qv(value, "meV")}.$$`,
        `$\\cos\\theta = ${sh(c)}$，$\\sin\\theta = ${sh(s)}$：

$$H'_{11} = ${a}(${sh(c)})^{2} + 2(${b})(${sh(s)})(${sh(c)}) + ${d}(${sh(s)})^{2} \\approx ${qv(value, "meV")}。$$`,
      ),
      check: t(
        `The trace is unchanged: $H'_{22} = ${a}\\sin^{2}\\theta - 2(${b})\\sin\\theta\\cos\\theta + ${d}\\cos^{2}\\theta \\approx ${sh(other)}\\ \\mathrm{meV}$, and $H'_{11} + H'_{22} \\approx ${sh(value + other)} = ${a} + ${d}$. ✓`,
        `迹不变：$H'_{22} = ${a}\\sin^{2}\\theta - 2(${b})\\sin\\theta\\cos\\theta + ${d}\\cos^{2}\\theta \\approx ${sh(other)}\\ \\mathrm{meV}$，$H'_{11} + H'_{22} \\approx ${sh(value + other)} = ${a} + ${d}$。✓`,
      ),
    };
  },
);

/** offCases are H₁₁, H₂₂ and H₁₂ in meV and the angle θ in degrees, away from the angle that diagonalizes H. */
const offCases: readonly (readonly [number, number, number, number])[] = [
  [10, 4, 3, 10],
  [6, 2, 1, 30],
  [8, 8, 2, 20],
  [5, -3, 2, 40],
  [12, 6, -2, 30],
  [0, 10, 4, 15],
  [7, 1, 3, 45],
  [3, 9, 2, 60],
  [20, 10, 5, 50],
  [-4, 4, 1, 25],
  [9, 5, -3, 35],
  [2, 6, 3, 70],
];

const offKP = quantityKP(
  "off-diagonal-element-in-a-new-basis",
  t("An off-diagonal element in a new basis", "新基中的非对角元"),
  both(
    basisIntro,
    `The off-diagonal element couples the two new states:

$$H'_{12} = \\langle 1'|H|2'\\rangle = (H_{22} - H_{11})\\sin\\theta\\cos\\theta + H_{12}(\\cos^{2}\\theta - \\sin^{2}\\theta) = \\tfrac12(H_{22} - H_{11})\\sin 2\\theta + H_{12}\\cos 2\\theta.$$

It measures how far the new basis is from the eigenbasis: in the eigenbasis it is zero, and a system prepared in $|1'\\rangle$ then stays there.

> **Watch out.** The order is $H_{22} - H_{11}$, because $|2'\\rangle$ carries $-\\sin\\theta$ on $|1\\rangle$. Check with $H = 1$: $H'_{12}$ must vanish for every $\\theta$.`,
    `非对角元耦合两个新态：

$$H'_{12} = \\langle 1'|H|2'\\rangle = (H_{22} - H_{11})\\sin\\theta\\cos\\theta + H_{12}(\\cos^{2}\\theta - \\sin^{2}\\theta) = \\tfrac12(H_{22} - H_{11})\\sin 2\\theta + H_{12}\\cos 2\\theta。$$

它衡量新基离本征基有多远：在本征基中它为零，制备在 $|1'\\rangle$ 的系统就停留在那里。

> **注意。** 次序是 $H_{22} - H_{11}$，因为 $|2'\\rangle$ 中 $|1\\rangle$ 的系数是 $-\\sin\\theta$。用 $H = 1$ 检验：对任何 $\\theta$，$H'_{12}$ 都必须为零。`,
  ),
  offCases,
  ([a, d, b, deg]) => {
    const s2 = Math.sin(2 * deg * DEG);
    const c2 = Math.cos(2 * deg * DEG);
    const value = 0.5 * (d - a) * s2 + b * c2;
    return {
      prompt: t(
        `In the basis $|1\\rangle, |2\\rangle$ a two-level Hamiltonian is $H = ${mat(a, b, d)}\\ \\mathrm{meV}$. A new basis is $|1'\\rangle = \\cos\\theta|1\\rangle + \\sin\\theta|2\\rangle$, $|2'\\rangle = -\\sin\\theta|1\\rangle + \\cos\\theta|2\\rangle$ with $\\theta = ${deg}^{\\circ}$. What is $H'_{12} = \\langle 1'|H|2'\\rangle$?`,
        `在基 $|1\\rangle, |2\\rangle$ 中，二能级哈密顿量为 $H = ${mat(a, b, d)}\\ \\mathrm{meV}$。新基为 $|1'\\rangle = \\cos\\theta|1\\rangle + \\sin\\theta|2\\rangle$，$|2'\\rangle = -\\sin\\theta|1\\rangle + \\cos\\theta|2\\rangle$，$\\theta = ${deg}^{\\circ}$。$H'_{12} = \\langle 1'|H|2'\\rangle$ 是多少？`,
      ),
      answer: value,
      unit: "meV",
      mistakes: [
        miss(
          0.5 * (a - d) * s2 + b * c2,
          "The order is H₂₂ − H₁₁, because |2′⟩ has −sin θ on |1⟩.",
          "次序是 H₂₂ − H₁₁，因为 |2′⟩ 中 |1⟩ 的系数是 −sin θ。",
        ),
        miss((d - a) * s2 + b * c2, "sin θ cos θ is ½ sin 2θ.", "sin θ cos θ 等于 ½ sin 2θ。"),
        miss(b * c2, "The diagonal elements contribute too, unless H₁₁ = H₂₂.", "除非 H₁₁ = H₂₂，对角元也有贡献。"),
        miss(b, "Turning the basis changes the off-diagonal element as well.", "转动基也会改变非对角元。"),
      ],
      reason: t(
        `With $2\\theta = ${2 * deg}^{\\circ}$:

$$H'_{12} = \\tfrac12(${d} - ${a})\\sin ${2 * deg}^{\\circ} + (${b})\\cos ${2 * deg}^{\\circ} = \\tfrac12(${d - a})(${sh(s2)}) + (${b})(${sh(c2)}) \\approx ${qv(value, "meV")}.$$`,
        `$2\\theta = ${2 * deg}^{\\circ}$：

$$H'_{12} = \\tfrac12(${d} - ${a})\\sin ${2 * deg}^{\\circ} + (${b})\\cos ${2 * deg}^{\\circ} = \\tfrac12(${d - a})(${sh(s2)}) + (${b})(${sh(c2)}) \\approx ${qv(value, "meV")}。$$`,
      ),
      check: t(
        `At $\\theta = 0$ the formula gives $H_{12} = ${b}$, the old element, as it must. Since $H'_{12} \\ne 0$, this basis does not diagonalize $H$. ✓`,
        `$\\theta = 0$ 时公式给出旧的矩阵元 $H_{12} = ${b}$，理应如此。$H'_{12} \\ne 0$，所以这组基没有把 $H$ 对角化。✓`,
      ),
    };
  },
);

/** angleCases are H₁₁ > H₂₂ and H₁₂ > 0, in meV. */
const angleCases: readonly (readonly [number, number, number])[] = [
  [10, 4, 3],
  [8, 2, 2],
  [5, 1, 1],
  [12, 2, 4],
  [7, 3, 3],
  [6, 0, 1],
  [9, 5, 4],
  [4, 1, 2],
  [20, 10, 2],
  [3, -3, 5],
  [15, 5, 6],
  [11, 1, 12],
];

const angleKP = quantityKP(
  "angle-that-diagonalizes-an-operator",
  t("The angle that diagonalizes an operator", "使算符对角化的角"),
  both(
    basisIntro,
    `Choosing $\\theta$ to make $H'_{12} = \\tfrac12(H_{22} - H_{11})\\sin 2\\theta + H_{12}\\cos 2\\theta$ vanish turns the new basis into the eigenbasis:

$$\\tan 2\\theta = \\frac{2H_{12}}{H_{11} - H_{22}}.$$

This **mixing angle** says how much each eigenstate is made of $|1\\rangle$ and $|2\\rangle$. A weak coupling, $H_{12} \\ll H_{11} - H_{22}$, gives a small angle; levels of equal energy mix fully, at $\\theta = 45^{\\circ}$. The same formula sets the mixing of neutrinos and of the $K^{0}$ mesons.

> **Watch out.** The formula gives $2\\theta$; halve it. The diagonal elements then become the eigenvalues $\\frac{H_{11} + H_{22}}{2} \\pm \\sqrt{\\left(\\frac{H_{11} - H_{22}}{2}\\right)^{2} + H_{12}^{2}}$.`,
    `选取 $\\theta$ 使 $H'_{12} = \\tfrac12(H_{22} - H_{11})\\sin 2\\theta + H_{12}\\cos 2\\theta$ 为零，新基就成为本征基：

$$\\tan 2\\theta = \\frac{2H_{12}}{H_{11} - H_{22}}。$$

这个**混合角**说明每个本征态中 $|1\\rangle$ 和 $|2\\rangle$ 各占多少。弱耦合 $H_{12} \\ll H_{11} - H_{22}$ 给出小角；能量相同的两个能级完全混合，$\\theta = 45^{\\circ}$。中微子和 $K^{0}$ 介子的混合也由同一公式决定。

> **注意。** 公式给出的是 $2\\theta$，要减半。此时对角元就是本征值 $\\frac{H_{11} + H_{22}}{2} \\pm \\sqrt{\\left(\\frac{H_{11} - H_{22}}{2}\\right)^{2} + H_{12}^{2}}$。`,
  ),
  angleCases,
  ([a, d, b]) => {
    const two = Math.atan((2 * b) / (a - d));
    const value = two / 2 / DEG;
    const top = (a + d) / 2 + Math.sqrt(((a - d) / 2) ** 2 + b * b);
    const c = Math.cos(two / 2);
    const s = Math.sin(two / 2);
    const h11 = a * c * c + 2 * b * s * c + d * s * s;
    return {
      prompt: t(
        `A two-level Hamiltonian is $H = ${mat(a, b, d)}\\ \\mathrm{meV}$ in the basis $|1\\rangle, |2\\rangle$. Through what angle $\\theta$, between $0^{\\circ}$ and $45^{\\circ}$, must the basis be turned, $|1'\\rangle = \\cos\\theta|1\\rangle + \\sin\\theta|2\\rangle$, $|2'\\rangle = -\\sin\\theta|1\\rangle + \\cos\\theta|2\\rangle$, for $H$ to become diagonal?`,
        `在基 $|1\\rangle, |2\\rangle$ 中，二能级哈密顿量为 $H = ${mat(a, b, d)}\\ \\mathrm{meV}$。基要转过多大的角 $\\theta$（在 $0^{\\circ}$ 与 $45^{\\circ}$ 之间），$|1'\\rangle = \\cos\\theta|1\\rangle + \\sin\\theta|2\\rangle$，$|2'\\rangle = -\\sin\\theta|1\\rangle + \\cos\\theta|2\\rangle$，才能使 $H$ 成为对角矩阵？`,
      ),
      answer: value,
      unit: "°",
      mistakes: [
        miss(2 * value, "The formula gives tan 2θ: halve the angle.", "公式给出的是 tan 2θ：角要减半。"),
        miss(Math.atan(b / (a - d)) / 2 / DEG, "tan 2θ = 2H₁₂/(H₁₁ − H₂₂), with the factor 2.", "tan 2θ = 2H₁₂/(H₁₁ − H₂₂)，有因子 2。"),
        miss(
          Math.atan((2 * b) / (a + d)) / 2 / DEG,
          "The denominator is the difference H₁₁ − H₂₂, not the sum.",
          "分母是差 H₁₁ − H₂₂，不是和。",
        ),
      ],
      reason: t(
        `$$\\tan 2\\theta = \\frac{2(${b})}{${a} - (${d})} = ${sh((2 * b) / (a - d))}, \\qquad 2\\theta \\approx ${sh(2 * value)}^{\\circ}, \\qquad \\theta \\approx ${sh(value)}^{\\circ}.$$`,
        `$$\\tan 2\\theta = \\frac{2(${b})}{${a} - (${d})} = ${sh((2 * b) / (a - d))}，\\qquad 2\\theta \\approx ${sh(2 * value)}^{\\circ}，\\qquad \\theta \\approx ${sh(value)}^{\\circ}。$$`,
      ),
      check: t(
        `At this angle $H'_{11} = ${a}\\cos^{2}\\theta + 2(${b})\\sin\\theta\\cos\\theta + ${d}\\sin^{2}\\theta \\approx ${sh(h11)}\\ \\mathrm{meV}$, which is the upper eigenvalue $\\frac{${a} + ${d}}{2} + \\sqrt{${sh(((a - d) / 2) ** 2)} + ${b * b}} \\approx ${sh(top)}\\ \\mathrm{meV}$. ✓`,
        `在这个角上 $H'_{11} = ${a}\\cos^{2}\\theta + 2(${b})\\sin\\theta\\cos\\theta + ${d}\\sin^{2}\\theta \\approx ${sh(h11)}\\ \\mathrm{meV}$，正是较高的本征值 $\\frac{${a} + ${d}}{2} + \\sqrt{${sh(((a - d) / 2) ** 2)} + ${b * b}} \\approx ${sh(top)}\\ \\mathrm{meV}$。✓`,
      ),
    };
  },
);

/** changeOfBasisAndUnitaryTransformations teaches how an operator's matrix changes when the basis turns, and the mixing angle that diagonalizes it. */
export const changeOfBasisAndUnitaryTransformations: TopicDef = {
  id: "change-of-basis-and-unitary-transformations",
  title: t("Change of Basis and Unitary Transformations", "基变换与幺正变换"),
  summary: t(
    "Transform a two-level Hamiltonian to a turned basis with H′ = U†HU, find its diagonal and off-diagonal elements there, and find the mixing angle tan 2θ = 2H₁₂/(H₁₁ − H₂₂) that diagonalizes it.",
    "用 H′ = U†HU 把二能级哈密顿量变换到转过的基中，求那里的对角元和非对角元，并求使它对角化的混合角 tan 2θ = 2H₁₂/(H₁₁ − H₂₂)。",
  ),
  strand: "modern",
  prerequisites: ["operators-as-matrices"],
  encompasses: [],
  intro: t(
    `A matrix is an operator seen from one basis. Turn the basis and the numbers change, though the operator, and every measurable result, stays the same.

Choosing the basis well is half of solving a problem: in the eigenbasis the Hamiltonian is diagonal and the time evolution is trivial. The transformation between bases is unitary, so lengths and probabilities are kept.

In this lesson you transform a two-level Hamiltonian into a turned basis and find the angle at which it becomes diagonal.`,
    `矩阵是从某一组基看到的算符。转动基，数就变了，但算符本身以及一切可测的结果都不变。

选好基就解决了问题的一半：在本征基中哈密顿量是对角的，时间演化也一目了然。基之间的变换是幺正的，所以长度和概率保持不变。

这节课把二能级哈密顿量变换到转过的基中，并求出它成为对角矩阵的角。`,
  ),
  knowledgePoints: [diagKP, offKP, angleKP],
};

// Commuting observables and degenerate measurements

const commuteIntro = t(
  `Observables that commute, $[A, B] = 0$, share a basis of eigenstates and can be measured together: measuring one does not spoil the other. If an eigenvalue of $A$ is **degenerate**, $A$ alone does not fix the state, and a second commuting observable $B$ is needed to tell the states apart. A set of commuting observables whose eigenvalues label every basis state once, such as $\\{H, L^{2}, L_z, S_z\\}$ for hydrogen, is a **complete set**.

Take a joint eigenbasis $|1\\rangle, |2\\rangle, |3\\rangle$ in which $A = \\mathrm{diag}(\\alpha, \\alpha, \\beta)$ and $B = \\mathrm{diag}(b_1, b_2, b_3)$, and a state $|\\psi\\rangle \\propto c_1|1\\rangle + c_2|2\\rangle + c_3|3\\rangle$, with $N = c_1^{2} + c_2^{2} + c_3^{2}$.`,
  `对易的可观测量，$[A, B] = 0$，有一组共同的本征态，可以同时测量：测量其中一个不会破坏另一个。如果 $A$ 的某个本征值是**简并**的，单靠 $A$ 不能确定态，需要另一个与之对易的可观测量 $B$ 来区分这些态。一组对易的可观测量，若其本征值恰好把每个基态各标记一次，就是**完备集**，例如氢原子的 $\\{H, L^{2}, L_z, S_z\\}$。

取一组共同本征基 $|1\\rangle, |2\\rangle, |3\\rangle$，其中 $A = \\mathrm{diag}(\\alpha, \\alpha, \\beta)$，$B = \\mathrm{diag}(b_1, b_2, b_3)$；态为 $|\\psi\\rangle \\propto c_1|1\\rangle + c_2|2\\rangle + c_3|3\\rangle$，$N = c_1^{2} + c_2^{2} + c_3^{2}$。`,
);

/** Joint is a case of two commuting observables: the state's amplitudes, A's eigenvalues α and β, and B's eigenvalues. */
interface Joint {
  readonly c: readonly [number, number, number];
  readonly a: readonly [number, number];
  readonly b: readonly [number, number, number];
}

/** jointCases are the states and the two observables, with c₁² ≠ c₂² and b₁ ≠ b₂. */
const jointCases: readonly Joint[] = [
  { c: [1, 2, 2], a: [2, 5], b: [1, 3, 2] },
  { c: [2, 1, 2], a: [1, -1], b: [4, -2, 1] },
  { c: [3, 1, 1], a: [0, 3], b: [2, 6, 5] },
  { c: [1, 3, 1], a: [4, 1], b: [-1, 1, 0] },
  { c: [3, -2, 2], a: [3, 7], b: [5, 1, 3] },
  { c: [1, 2, 3], a: [-2, 2], b: [2, 4, 7] },
  { c: [2, 3, 1], a: [6, 1], b: [0, 6, 2] },
  { c: [4, 1, 2], a: [1, 4], b: [1, -3, 4] },
  { c: [1, -4, 2], a: [5, 0], b: [3, 1, -2] },
  { c: [2, 1, 4], a: [2, -3], b: [6, 2, 1] },
  { c: [3, 4, 2], a: [7, 2], b: [2, -1, 5] },
  { c: [-4, 3, 5], a: [0, 1], b: [1, 4, 2] },
];

/** ket writes c₁|1⟩ + c₂|2⟩ + c₃|3⟩ as LaTeX. */
const ket3 = (c: readonly number[]): string =>
  c
    .map((x, i) => `${i === 0 ? (x < 0 ? "-" : "") : x < 0 ? " - " : " + "}${Math.abs(x) === 1 ? "" : Math.abs(x)}|${i + 1}\\rangle`)
    .join("");

/** jointSetup writes the operators and the state of a case, in both locales. */
const jointSetup = ({ c, a, b }: Joint): Text =>
  t(
    `Observables $A$ and $B$ commute. In their joint eigenbasis $A = \\mathrm{diag}(${a[0]}, ${a[0]}, ${a[1]})$ and $B = \\mathrm{diag}(${b.join(", ")})$, and a system is in the state $|\\psi\\rangle \\propto ${ket3(c)}$.`,
    `可观测量 $A$ 与 $B$ 对易。在它们的共同本征基中 $A = \\mathrm{diag}(${a[0]}, ${a[0]}, ${a[1]})$，$B = \\mathrm{diag}(${b.join(", ")})$，系统处于态 $|\\psi\\rangle \\propto ${ket3(c)}$。`,
  );

const degenerateKP = quantityKP(
  "probability-of-a-degenerate-eigenvalue",
  t("The probability of a degenerate eigenvalue", "简并本征值的概率"),
  both(
    commuteIntro,
    `The probability of an eigenvalue is the squared length of the state's projection onto its whole eigenspace. For the degenerate $\\alpha$ the projector is $P_{\\alpha} = |1\\rangle\\langle 1| + |2\\rangle\\langle 2|$, so

$$P(\\alpha) = \\langle\\psi|P_{\\alpha}|\\psi\\rangle = \\frac{c_1^{2} + c_2^{2}}{N}.$$

> **Watch out.** Add the probabilities of **all** the states with that eigenvalue, and square the amplitudes before adding: signs do not cancel.`,
    `本征值的概率是态在其整个本征子空间上的投影长度的平方。对简并的 $\\alpha$，投影算符为 $P_{\\alpha} = |1\\rangle\\langle 1| + |2\\rangle\\langle 2|$，所以

$$P(\\alpha) = \\langle\\psi|P_{\\alpha}|\\psi\\rangle = \\frac{c_1^{2} + c_2^{2}}{N}。$$

> **注意。** 要把具有该本征值的**所有**态的概率加起来；先把振幅平方再相加，符号不会相消。`,
  ),
  jointCases,
  (j) => {
    const [c1, c2, c3] = j.c;
    const N = c1 * c1 + c2 * c2 + c3 * c3;
    const value = (c1 * c1 + c2 * c2) / N;
    const abs = Math.abs(c1) + Math.abs(c2) + Math.abs(c3);
    const setup = jointSetup(j);
    return {
      prompt: t(
        `${setup.en} What is the probability that a measurement of $A$ gives $${j.a[0]}$?`,
        `${setup["zh-CN"]}测量 $A$ 得到 $${j.a[0]}$ 的概率是多少？`,
      ),
      answer: value,
      unit: "",
      mistakes: [
        miss(
          (c1 * c1) / N,
          "α is degenerate: both |1⟩ and |2⟩ give it, so add their probabilities.",
          "α 是简并的：|1⟩ 和 |2⟩ 都给出它，两者的概率要相加。",
        ),
        miss((c3 * c3) / N, "That is the probability of the other eigenvalue.", "那是另一个本征值的概率。"),
        miss((Math.abs(c1) + Math.abs(c2)) / abs, "Probabilities come from the squares of the amplitudes.", "概率来自振幅的平方。"),
      ],
      reason: t(
        `$N = ${c1 * c1} + ${c2 * c2} + ${c3 * c3} = ${N}$. The eigenvalue $${j.a[0]}$ belongs to $|1\\rangle$ and $|2\\rangle$:

$$P = \\frac{${c1 * c1} + ${c2 * c2}}{${N}} = \\frac{${c1 * c1 + c2 * c2}}{${N}} \\approx ${sh(value)}.$$`,
        `$N = ${c1 * c1} + ${c2 * c2} + ${c3 * c3} = ${N}$。本征值 $${j.a[0]}$ 属于 $|1\\rangle$ 和 $|2\\rangle$：

$$P = \\frac{${c1 * c1} + ${c2 * c2}}{${N}} = \\frac{${c1 * c1 + c2 * c2}}{${N}} \\approx ${sh(value)}。$$`,
      ),
      check: t(
        `The other result, $${j.a[1]}$, has probability $\\frac{${c3 * c3}}{${N}}$, and the two add to $1$. ✓`,
        `另一个结果 $${j.a[1]}$ 的概率为 $\\frac{${c3 * c3}}{${N}}$，两者之和为 $1$。✓`,
      ),
    };
  },
);

const afterKP = quantityKP(
  "probability-after-a-degenerate-measurement",
  t("A probability after a degenerate measurement", "简并测量之后的概率"),
  both(
    commuteIntro,
    `A measurement that gives a degenerate eigenvalue does not pick one basis state. It **projects** the state onto the eigenspace and renormalizes, keeping the relative amplitudes inside it:

$$|\\psi\\rangle \\to \\frac{c_1|1\\rangle + c_2|2\\rangle}{\\sqrt{c_1^{2} + c_2^{2}}}.$$

A following measurement of the commuting $B$ then gives $b_1$ with probability $\\frac{c_1^{2}}{c_1^{2} + c_2^{2}}$. Because $A$ and $B$ commute, measuring $B$ leaves $A$'s value $\\alpha$ untouched.

> **Watch out.** Renormalize over the surviving states only. The measurement of $A$ removed $|3\\rangle$; its share no longer counts.`,
    `测量得到简并本征值时，并不挑出某一个基态。它把态**投影**到本征子空间上并重新归一化，保留子空间内各振幅的比例：

$$|\\psi\\rangle \\to \\frac{c_1|1\\rangle + c_2|2\\rangle}{\\sqrt{c_1^{2} + c_2^{2}}}。$$

随后测量与之对易的 $B$，得到 $b_1$ 的概率为 $\\frac{c_1^{2}}{c_1^{2} + c_2^{2}}$。由于 $A$ 与 $B$ 对易，测量 $B$ 不会改变 $A$ 的值 $\\alpha$。

> **注意。** 只在留下来的态上重新归一化。测量 $A$ 已经去掉了 $|3\\rangle$，它的份额不再计入。`,
  ),
  jointCases,
  (j) => {
    const [c1, c2, c3] = j.c;
    const N = c1 * c1 + c2 * c2 + c3 * c3;
    const kept = c1 * c1 + c2 * c2;
    const value = (c1 * c1) / kept;
    const setup = jointSetup(j);
    return {
      prompt: t(
        `${setup.en} A measurement of $A$ gives $${j.a[0]}$. $B$ is measured next. What is the probability that it gives $${j.b[0]}$?`,
        `${setup["zh-CN"]}测量 $A$ 得到 $${j.a[0]}$，接着测量 $B$。得到 $${j.b[0]}$ 的概率是多少？`,
      ),
      answer: value,
      unit: "",
      mistakes: [
        miss(
          (c1 * c1) / N,
          "After the first measurement the state is renormalized over |1⟩ and |2⟩ only.",
          "第一次测量后，态只在 |1⟩ 和 |2⟩ 上重新归一化。",
        ),
        miss(
          0.5,
          "The projection keeps the relative amplitudes; the two states are not equally likely.",
          "投影保留振幅的比例；两个态的可能性并不相等。",
        ),
        miss((c2 * c2) / kept, "That is the probability of the other value of B.", "那是 B 另一个值的概率。"),
      ],
      reason: t(
        `Getting $${j.a[0]}$ projects the state onto $|1\\rangle, |2\\rangle$: $|\\psi\\rangle \\to \\frac{${ket3([c1, c2])}}{\\sqrt{${kept}}}$. Then

$$P(b_1) = \\frac{${c1 * c1}}{${kept}} \\approx ${sh(value)}.$$`,
        `得到 $${j.a[0]}$ 后态投影到 $|1\\rangle, |2\\rangle$ 上：$|\\psi\\rangle \\to \\frac{${ket3([c1, c2])}}{\\sqrt{${kept}}}$。于是

$$P(b_1) = \\frac{${c1 * c1}}{${kept}} \\approx ${sh(value)}。$$`,
      ),
      check: t(
        `The two possible results after the projection, $${j.b[0]}$ and $${j.b[1]}$, have probabilities $\\frac{${c1 * c1}}{${kept}}$ and $\\frac{${c2 * c2}}{${kept}}$, which add to $1$; $${j.b[2]}$ can no longer occur. ✓`,
        `投影后两个可能结果 $${j.b[0]}$ 和 $${j.b[1]}$ 的概率为 $\\frac{${c1 * c1}}{${kept}}$ 和 $\\frac{${c2 * c2}}{${kept}}$，和为 $1$；$${j.b[2]}$ 不会再出现。✓`,
      ),
    };
  },
);

const meanAfterKP = quantityKP(
  "expectation-value-after-a-degenerate-measurement",
  t("An expectation value after a degenerate measurement", "简并测量之后的期望值"),
  both(
    commuteIntro,
    `After $A$ gives the degenerate value $\\alpha$, the state is $\\frac{c_1|1\\rangle + c_2|2\\rangle}{\\sqrt{c_1^{2} + c_2^{2}}}$, and the mean of a commuting observable $B$ in it is

$$\\langle B\\rangle_{\\alpha} = \\frac{b_1c_1^{2} + b_2c_2^{2}}{c_1^{2} + c_2^{2}}.$$

This is a **conditional** mean: it differs from $\\langle B\\rangle$ in the original state, which also counts $|3\\rangle$. Knowing $A$'s result changes what we expect of $B$.

> **Watch out.** Weight $b_1$ and $b_2$ by the probabilities, not equally, and divide by $c_1^{2} + c_2^{2}$, not by $N$.`,
    `$A$ 给出简并值 $\\alpha$ 后，态为 $\\frac{c_1|1\\rangle + c_2|2\\rangle}{\\sqrt{c_1^{2} + c_2^{2}}}$，对易可观测量 $B$ 在其中的平均值为

$$\\langle B\\rangle_{\\alpha} = \\frac{b_1c_1^{2} + b_2c_2^{2}}{c_1^{2} + c_2^{2}}。$$

这是**条件**平均：它不同于原来的态中的 $\\langle B\\rangle$，后者还计入了 $|3\\rangle$。知道了 $A$ 的结果，对 $B$ 的预期就变了。

> **注意。** $b_1$ 和 $b_2$ 要按概率加权，而不是等权；要除以 $c_1^{2} + c_2^{2}$，不是除以 $N$。`,
  ),
  jointCases,
  (j) => {
    const [c1, c2, c3] = j.c;
    const [b1, b2, b3] = j.b;
    const N = c1 * c1 + c2 * c2 + c3 * c3;
    const kept = c1 * c1 + c2 * c2;
    const value = (b1 * c1 * c1 + b2 * c2 * c2) / kept;
    const before = (b1 * c1 * c1 + b2 * c2 * c2 + b3 * c3 * c3) / N;
    const setup = jointSetup(j);
    return {
      prompt: t(
        `${setup.en} A measurement of $A$ gives $${j.a[0]}$. What is the expectation value of $B$ now?`,
        `${setup["zh-CN"]}测量 $A$ 得到 $${j.a[0]}$。此时 $B$ 的期望值是多少？`,
      ),
      answer: value,
      unit: "",
      mistakes: [
        miss((b1 * c1 * c1 + b2 * c2 * c2) / N, "Renormalize: divide by c₁² + c₂², not by N.", "要重新归一化：除以 c₁² + c₂²，不是 N。"),
        miss((b1 + b2) / 2, "Weight b₁ and b₂ by their probabilities.", "b₁ 和 b₂ 要按各自的概率加权。"),
        miss(before, "That is ⟨B⟩ before the measurement of A; |3⟩ has been removed.", "那是测量 A 之前的 ⟨B⟩；|3⟩ 已被去掉。"),
      ],
      reason: t(
        `The state is now $\\frac{${ket3([c1, c2])}}{\\sqrt{${kept}}}$:

$$\\langle B\\rangle = \\frac{(${b1})(${c1 * c1}) + (${b2})(${c2 * c2})}{${kept}} \\approx ${sh(value)}.$$`,
        `此时态为 $\\frac{${ket3([c1, c2])}}{\\sqrt{${kept}}}$：

$$\\langle B\\rangle = \\frac{(${b1})(${c1 * c1}) + (${b2})(${c2 * c2})}{${kept}} \\approx ${sh(value)}。$$`,
      ),
      check: t(
        `The mean lies between $b_1 = ${b1}$ and $b_2 = ${b2}$, as a weighted average must. Before the measurement it was $${sh(before)}$. ✓`,
        `平均值在 $b_1 = ${b1}$ 与 $b_2 = ${b2}$ 之间，加权平均理应如此。测量之前它是 $${sh(before)}$。✓`,
      ),
    };
  },
);

/** commutingObservablesAndDegenerateMeasurements teaches complete sets of commuting observables and measurements of degenerate eigenvalues. */
export const commutingObservablesAndDegenerateMeasurements: TopicDef = {
  id: "commuting-observables-and-degenerate-measurements",
  title: t("Commuting Observables and Degenerate Measurements", "对易可观测量与简并测量"),
  summary: t(
    "Find the probability of a degenerate eigenvalue from the projector onto its eigenspace, and the probabilities and mean of a commuting observable after the state is projected and renormalized.",
    "由本征子空间的投影算符求简并本征值的概率，并求态被投影和重新归一化之后对易可观测量的概率和平均值。",
  ),
  strand: "modern",
  prerequisites: ["operators-as-matrices"],
  encompasses: [],
  intro: t(
    `Energy alone does not label the states of hydrogen: many share each level. Quantum mechanics labels them with several observables that commute, and so can all be known at once.

When a measurement gives a degenerate eigenvalue, it does not choose a single state. It projects onto all the states with that value and keeps their proportions, and a second, commuting measurement then splits them.

In this lesson you find the probabilities of degenerate results and what remains to be learned after them.`,
    `单靠能量不能标记氢原子的态：每个能级都有许多态。量子力学用几个彼此对易、因而能同时确定的可观测量来标记它们。

测量给出简并本征值时，并不选出单个态。它投影到具有该值的所有态上并保留它们的比例，再测一个与之对易的量才把它们分开。

这节课求简并结果的概率，以及得到这些结果之后还有什么可知。`,
  ),
  knowledgePoints: [degenerateKP, afterKP, meanAfterKP],
};

// The time-evolution operator

const evolveIntro = t(
  `The **time-evolution operator** carries a state forward: $|\\psi(t)\\rangle = U(t)|\\psi(0)\\rangle$ with $U(t) = e^{-iHt/\\hbar}$. It is unitary, so probabilities are kept. Written with the energy eigenstates, by the spectral theorem,

$$U(t) = \\sum_n e^{-iE_nt/\\hbar}|n\\rangle\\langle n|:$$

each energy component only turns its phase. A state $|\\psi\\rangle = \\sum_n c_n|n\\rangle$ returns to itself with the **survival amplitude**

$$\\langle\\psi|U(t)|\\psi\\rangle = \\sum_n p_n e^{-iE_nt/\\hbar}, \\qquad p_n = |c_n|^{2},$$

and the survival probability is its squared magnitude. Here $\\hbar = 0.6582\\ \\mathrm{meV \\cdot ps}$.`,
  `**时间演化算符**把态向前推进：$|\\psi(t)\\rangle = U(t)|\\psi(0)\\rangle$，$U(t) = e^{-iHt/\\hbar}$。它是幺正的，所以概率守恒。按谱定理用能量本征态写出，

$$U(t) = \\sum_n e^{-iE_nt/\\hbar}|n\\rangle\\langle n|：$$

每个能量分量只是转动自己的相位。态 $|\\psi\\rangle = \\sum_n c_n|n\\rangle$ 回到自身的**存活振幅**为

$$\\langle\\psi|U(t)|\\psi\\rangle = \\sum_n p_n e^{-iE_nt/\\hbar}, \\qquad p_n = |c_n|^{2}，$$

存活概率是它的模的平方。这里 $\\hbar = 0.6582\\ \\mathrm{meV \\cdot ps}$。`,
);

/** twoCases are the weight of the lower level, the level spacing in meV and the time in ps. */
const twoCases: readonly (readonly [number, number, number])[] = [
  [0.7, 2, 0.5],
  [0.5, 1, 1.5],
  [0.8, 3, 0.4],
  [0.6, 0.5, 2],
  [0.9, 4, 0.3],
  [0.75, 1.2, 1],
  [0.55, 2.5, 0.6],
  [0.65, 0.8, 3],
  [0.85, 5, 0.2],
  [0.6, 1.5, 0.9],
  [0.7, 0.4, 4],
  [0.5, 3, 0.25],
];

/** survival2 is the survival probability of two levels with weights p and 1 − p after a phase difference φ. */
const survival2 = (p: number, phi: number): number => p * p + (1 - p) * (1 - p) + 2 * p * (1 - p) * Math.cos(phi);

const twoKP = quantityKP(
  "survival-probability-of-a-two-level-state",
  t("The survival probability of a two-level state", "二能级态的存活概率"),
  both(
    evolveIntro,
    `For two levels with weights $p_1$ and $p_2 = 1 - p_1$ and spacing $\\Delta E$, the overall phase drops out:

$$P(t) = \\left|p_1 + p_2e^{-i\\Delta E\\,t/\\hbar}\\right|^{2} = p_1^{2} + p_2^{2} + 2p_1p_2\\cos\\frac{\\Delta E\\,t}{\\hbar}.$$

It swings between $1$ and $(p_1 - p_2)^{2}$ with period $\\frac{h}{\\Delta E}$; only an equal mixture can leave its starting state completely.

> **Watch out.** The phase is $\\frac{\\Delta E\\,t}{\\hbar}$, with $\\hbar$, not $h$. The interference term $2p_1p_2\\cos(\\cdot)$ is what makes the state change at all.`,
    `对权重为 $p_1$ 和 $p_2 = 1 - p_1$、间距为 $\\Delta E$ 的两个能级，整体相位消去：

$$P(t) = \\left|p_1 + p_2e^{-i\\Delta E\\,t/\\hbar}\\right|^{2} = p_1^{2} + p_2^{2} + 2p_1p_2\\cos\\frac{\\Delta E\\,t}{\\hbar}。$$

它在 $1$ 与 $(p_1 - p_2)^{2}$ 之间摆动，周期为 $\\frac{h}{\\Delta E}$；只有等权混合才能完全离开初态。

> **注意。** 相位是 $\\frac{\\Delta E\\,t}{\\hbar}$，用 $\\hbar$ 而不是 $h$。正是干涉项 $2p_1p_2\\cos(\\cdot)$ 使态发生变化。`,
  ),
  twoCases,
  ([p, dE, time]) => {
    const phi = (dE * time) / HBAR_MEVPS;
    const value = survival2(p, phi);
    const q = 1 - p;
    return {
      prompt: t(
        `A system is prepared in $|\\psi\\rangle = \\sqrt{${p}}\\,|1\\rangle + \\sqrt{${sh(q)}}\\,|2\\rangle$, where $|1\\rangle$ and $|2\\rangle$ are energy eigenstates $${dE}\\ \\mathrm{meV}$ apart. What is the probability of finding it still in $|\\psi\\rangle$ after $${time}\\ \\mathrm{ps}$? ($\\hbar = 0.6582\\ \\mathrm{meV \\cdot ps}$)`,
        `系统制备在 $|\\psi\\rangle = \\sqrt{${p}}\\,|1\\rangle + \\sqrt{${sh(q)}}\\,|2\\rangle$，$|1\\rangle$ 和 $|2\\rangle$ 是相距 $${dE}\\ \\mathrm{meV}$ 的能量本征态。$${time}\\ \\mathrm{ps}$ 后发现它仍处于 $|\\psi\\rangle$ 的概率是多少？（$\\hbar = 0.6582\\ \\mathrm{meV \\cdot ps}$）`,
      ),
      answer: value,
      unit: "",
      mistakes: [
        miss(survival2(p, (dE * time) / H_EVFS), "The phase is ΔE t/ħ, with ħ, not h.", "相位是 ΔE t/ħ，用 ħ 而不是 h。"),
        miss(
          p * p + q * q,
          "The cross term 2p₁p₂cos(ΔE t/ħ) is the interference; it cannot be dropped.",
          "交叉项 2p₁p₂cos(ΔE t/ħ) 是干涉项，不能丢掉。",
        ),
        miss(Math.sqrt(value), "Square the magnitude of the survival amplitude.", "存活振幅的模要平方。"),
      ],
      reason: t(
        `The phase difference is $\\frac{\\Delta E\\,t}{\\hbar} = \\frac{${dE} \\times ${time}}{0.6582} \\approx ${sh(phi)}\\ \\mathrm{rad}$. Then

$$P = ${p}^{2} + ${sh(q)}^{2} + 2(${p})(${sh(q)})\\cos ${sh(phi)} \\approx ${sh(value)}.$$`,
        `相位差为 $\\frac{\\Delta E\\,t}{\\hbar} = \\frac{${dE} \\times ${time}}{0.6582} \\approx ${sh(phi)}\\ \\mathrm{rad}$。于是

$$P = ${p}^{2} + ${sh(q)}^{2} + 2(${p})(${sh(q)})\\cos ${sh(phi)} \\approx ${sh(value)}。$$`,
      ),
      check: t(
        `$P$ must lie between $(p_1 - p_2)^{2} = ${sh((p - q) ** 2)}$ and $1$; it returns to $1$ every $\\frac{h}{\\Delta E} = ${qv((2 * Math.PI * HBAR_MEVPS) / dE, "ps")}$. ✓`,
        `$P$ 必须在 $(p_1 - p_2)^{2} = ${sh((p - q) ** 2)}$ 与 $1$ 之间；它每隔 $\\frac{h}{\\Delta E} = ${qv((2 * Math.PI * HBAR_MEVPS) / dE, "ps")}$ 回到 $1$。✓`,
      ),
    };
  },
);

/** threeCases are the weights of three equally spaced levels, their spacing in meV and the time in ps. */
const threeCases: readonly (readonly [number, number, number, number, number])[] = [
  [0.5, 0.3, 0.2, 1, 0.8],
  [0.4, 0.4, 0.2, 2, 0.5],
  [0.6, 0.3, 0.1, 0.5, 2],
  [0.2, 0.5, 0.3, 1.5, 0.7],
  [0.3, 0.3, 0.4, 1, 1.2],
  [0.5, 0.25, 0.25, 2, 0.3],
  [0.7, 0.2, 0.1, 3, 0.4],
  [0.25, 0.5, 0.25, 0.8, 1],
  [0.4, 0.3, 0.3, 1.2, 0.6],
  [0.1, 0.6, 0.3, 2.5, 0.5],
  [0.45, 0.35, 0.2, 0.6, 1.8],
  [0.3, 0.5, 0.2, 4, 0.15],
];

/** survival3 is the survival probability of three equally spaced levels with weights a, b and c after a phase φ per step. */
const survival3 = (a: number, b: number, c: number, phi: number, phi2: number): number =>
  a * a + b * b + c * c + 2 * (a * b + b * c) * Math.cos(phi) + 2 * a * c * Math.cos(phi2);

const threeKP = quantityKP(
  "survival-probability-of-three-levels",
  t("The survival probability of three levels", "三个能级的存活概率"),
  both(
    evolveIntro,
    `With three equally spaced levels $E_0$, $E_0 + \\Delta E$, $E_0 + 2\\Delta E$ and weights $p_0, p_1, p_2$, write $\\varphi = \\frac{\\Delta E\\,t}{\\hbar}$. Squaring the survival amplitude $p_0 + p_1e^{-i\\varphi} + p_2e^{-2i\\varphi}$ gives a cross term for each pair:

$$P(t) = p_0^{2} + p_1^{2} + p_2^{2} + 2(p_0p_1 + p_1p_2)\\cos\\varphi + 2p_0p_2\\cos 2\\varphi.$$

The outer pair is $2\\Delta E$ apart, so its term turns twice as fast. With more levels the dips grow deeper and the returns sharper: a wave packet.

> **Watch out.** The pair $E_0, E_0 + 2\\Delta E$ has phase $2\\varphi$, not $\\varphi$.`,
    `三个等间距能级 $E_0$、$E_0 + \\Delta E$、$E_0 + 2\\Delta E$，权重为 $p_0, p_1, p_2$，记 $\\varphi = \\frac{\\Delta E\\,t}{\\hbar}$。把存活振幅 $p_0 + p_1e^{-i\\varphi} + p_2e^{-2i\\varphi}$ 平方，每一对能级给出一个交叉项：

$$P(t) = p_0^{2} + p_1^{2} + p_2^{2} + 2(p_0p_1 + p_1p_2)\\cos\\varphi + 2p_0p_2\\cos 2\\varphi。$$

最外的一对相距 $2\\Delta E$，它的项转得快一倍。能级越多，下降越深，回复越尖锐：这就是波包。

> **注意。** $E_0$ 与 $E_0 + 2\\Delta E$ 这一对的相位是 $2\\varphi$，不是 $\\varphi$。`,
  ),
  threeCases,
  ([a, b, c, dE, time]) => {
    const phi = (dE * time) / HBAR_MEVPS;
    const value = survival3(a, b, c, phi, 2 * phi);
    return {
      prompt: t(
        `A state is a superposition of three energy eigenstates spaced $${dE}\\ \\mathrm{meV}$ apart, with probabilities $${a}$, $${b}$ and $${c}$ from the lowest up. What is the probability of finding the system still in this state after $${time}\\ \\mathrm{ps}$? ($\\hbar = 0.6582\\ \\mathrm{meV \\cdot ps}$)`,
        `一个态是三个间距为 $${dE}\\ \\mathrm{meV}$ 的能量本征态的叠加，从低到高的概率为 $${a}$、$${b}$ 和 $${c}$。$${time}\\ \\mathrm{ps}$ 后发现系统仍处于这个态的概率是多少？（$\\hbar = 0.6582\\ \\mathrm{meV \\cdot ps}$）`,
      ),
      answer: value,
      unit: "",
      mistakes: [
        miss(survival3(a, b, c, phi, phi), "The outer pair is 2ΔE apart: its phase is 2φ.", "最外的一对相距 2ΔE：相位是 2φ。"),
        miss(a * a + b * b + c * c, "The cross terms carry the interference; they cannot be dropped.", "交叉项承载干涉，不能丢掉。"),
        miss(
          survival3(a, b, c, (dE * time) / H_EVFS, (2 * dE * time) / H_EVFS),
          "The phase is ΔE t/ħ, with ħ, not h.",
          "相位是 ΔE t/ħ，用 ħ 而不是 h。",
        ),
      ],
      reason: t(
        `$\\varphi = \\frac{${dE} \\times ${time}}{0.6582} \\approx ${sh(phi)}\\ \\mathrm{rad}$, so

$$P = ${sh(a * a + b * b + c * c)} + 2(${sh(a * b + b * c)})\\cos ${sh(phi)} + 2(${sh(a * c)})\\cos ${sh(2 * phi)} \\approx ${sh(value)}.$$`,
        `$\\varphi = \\frac{${dE} \\times ${time}}{0.6582} \\approx ${sh(phi)}\\ \\mathrm{rad}$，所以

$$P = ${sh(a * a + b * b + c * c)} + 2(${sh(a * b + b * c)})\\cos ${sh(phi)} + 2(${sh(a * c)})\\cos ${sh(2 * phi)} \\approx ${sh(value)}。$$`,
      ),
      check: t(
        `At $t = 0$ the same formula gives $(${a} + ${b} + ${c})^{2} = 1$, and $P$ returns to $1$ after $\\frac{h}{\\Delta E} = ${qv((2 * Math.PI * HBAR_MEVPS) / dE, "ps")}$. ✓`,
        `$t = 0$ 时同一公式给出 $(${a} + ${b} + ${c})^{2} = 1$；经过 $\\frac{h}{\\Delta E} = ${qv((2 * Math.PI * HBAR_MEVPS) / dE, "ps")}$ 后 $P$ 回到 $1$。✓`,
      ),
    };
  },
);

/** revivalCases are the widths of an electron's infinite well in nm. */
const revivalCases: readonly number[] = [0.5, 0.8, 1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 0.7];

const revivalKP = quantityKP(
  "revival-time-in-a-well",
  t("The revival time in a well", "势阱中的复原时间"),
  both(
    evolveIntro,
    `In an infinite well $E_n = n^{2}E_1$, so after a time $T$ the component $n$ has turned by $n^{2}\\frac{E_1T}{\\hbar}$. When $\\frac{E_1T}{\\hbar} = 2\\pi$, every phase is a whole number of turns at once and **any** wave packet re-forms exactly:

$$T_{\\text{rev}} = \\frac{2\\pi\\hbar}{E_1} = \\frac{h}{E_1} = \\frac{4mL^{2}}{\\pi\\hbar}.$$

For an electron $E_1 = \\frac{h^{2}}{8m_eL^{2}} = \\frac{0.376\\ \\mathrm{eV \\cdot nm^{2}}}{L^{2}}$, and $h = 4.136\\ \\mathrm{eV \\cdot fs}$. In between, the packet spreads out and, at fractions of $T_{\\text{rev}}$, splits into copies of itself: the **quantum carpet**.

> **Watch out.** $T_{\\text{rev}}$ is $\\frac{h}{E_1}$, not the beat period $\\frac{h}{E_2 - E_1} = \\frac{h}{3E_1}$ of the two lowest levels; at that time the higher components are generally out of step.`,
    `无限深势阱中 $E_n = n^{2}E_1$，所以经过时间 $T$，第 $n$ 个分量转过 $n^{2}\\frac{E_1T}{\\hbar}$。当 $\\frac{E_1T}{\\hbar} = 2\\pi$ 时，所有相位同时转过整数圈，**任何**波包都完全复原：

$$T_{\\text{rev}} = \\frac{2\\pi\\hbar}{E_1} = \\frac{h}{E_1} = \\frac{4mL^{2}}{\\pi\\hbar}。$$

对电子 $E_1 = \\frac{h^{2}}{8m_eL^{2}} = \\frac{0.376\\ \\mathrm{eV \\cdot nm^{2}}}{L^{2}}$，$h = 4.136\\ \\mathrm{eV \\cdot fs}$。在此之间，波包散开，并在 $T_{\\text{rev}}$ 的若干分数处分裂成自身的若干副本：这就是**量子地毯**。

> **注意。** $T_{\\text{rev}}$ 是 $\\frac{h}{E_1}$，不是最低两个能级的拍周期 $\\frac{h}{E_2 - E_1} = \\frac{h}{3E_1}$；在那个时刻，较高的分量一般并不同步。`,
  ),
  revivalCases,
  (L) => {
    const E1 = H8M / (L * L);
    const value = H_EVFS / E1;
    return {
      prompt: t(
        `An electron in an infinite well $${L}\\ \\mathrm{nm}$ wide is prepared in a narrow wave packet. After what time does the packet first re-form exactly? ($\\frac{h^{2}}{8m_e} = 0.376\\ \\mathrm{eV \\cdot nm^{2}}$, $h = 4.136\\ \\mathrm{eV \\cdot fs}$)`,
        `宽 $${L}\\ \\mathrm{nm}$ 的无限深势阱中，电子制备成一个窄波包。经过多长时间波包第一次完全复原？（$\\frac{h^{2}}{8m_e} = 0.376\\ \\mathrm{eV \\cdot nm^{2}}$，$h = 4.136\\ \\mathrm{eV \\cdot fs}$）`,
      ),
      answer: value,
      unit: "fs",
      mistakes: [
        miss(
          value / (2 * Math.PI),
          "The phases return when E₁T/ħ = 2π, so T = h/E₁, not ħ/E₁.",
          "相位在 E₁T/ħ = 2π 时复原，所以 T = h/E₁，不是 ħ/E₁。",
        ),
        miss(value / 3, "That is the beat period h/(E₂ − E₁) of the two lowest levels only.", "那只是最低两个能级的拍周期 h/(E₂ − E₁)。"),
        miss(
          value / 2,
          "At half the revival time the packet reappears mirrored, not as it started.",
          "在复原时间的一半，波包以镜像出现，而不是原样。",
        ),
      ],
      reason: t(
        `$E_1 = \\frac{0.376}{${L}^{2}} \\approx ${qv(E1, "eV")}$, so

$$T_{\\text{rev}} = \\frac{h}{E_1} = \\frac{4.136}{${sh(E1)}} \\approx ${qv(value, "fs")}.$$`,
        `$E_1 = \\frac{0.376}{${L}^{2}} \\approx ${qv(E1, "eV")}$，所以

$$T_{\\text{rev}} = \\frac{h}{E_1} = \\frac{4.136}{${sh(E1)}} \\approx ${qv(value, "fs")}。$$`,
      ),
      check: t(
        `At $T_{\\text{rev}}$ the level $n$ has turned $n^{2}$ whole turns: $1, 4, 9, \\ldots$ The time grows as $L^{2}$: a well twice as wide revives four times later. ✓`,
        `在 $T_{\\text{rev}}$ 时，第 $n$ 个能级恰转过 $n^{2}$ 整圈：$1, 4, 9, \\ldots$ 时间按 $L^{2}$ 增长：宽一倍的势阱，复原晚四倍。✓`,
      ),
    };
  },
);

/** theTimeEvolutionOperator teaches the evolution operator e^{−iHt/ħ}, survival probabilities and revivals. */
export const theTimeEvolutionOperator: TopicDef = {
  id: "the-time-evolution-operator",
  title: t("The Time-Evolution Operator", "时间演化算符"),
  summary: t(
    "Write U(t) = e^{−iHt/ħ} = Σ e^{−iEₙt/ħ}|n⟩⟨n| and use it to find the survival probability of two- and three-level states and the revival time h/E₁ of a wave packet in a well.",
    "写出 U(t) = e^{−iHt/ħ} = Σ e^{−iEₙt/ħ}|n⟩⟨n|，并用它求二能级和三能级态的存活概率，以及势阱中波包的复原时间 h/E₁。",
  ),
  strand: "modern",
  prerequisites: ["quantum-measurement-and-generalized-uncertainty"],
  encompasses: [],
  intro: t(
    `The Schrödinger equation says how a state changes in an instant. The evolution operator says where it is after any time, in one step: it is the exponential of the Hamiltonian.

In the energy basis that exponential is simple, a phase on each component. Everything that happens to a state, from beats to the spreading and revival of wave packets, comes from those phases getting out of step and back in.

In this lesson you compute how likely a state is to be found as it started, and when a wave packet in a well comes back.`,
    `薛定谔方程说明态在一瞬间怎样变化。演化算符则一步给出任意时间之后态在哪里：它是哈密顿量的指数。

在能量基中，这个指数很简单，就是每个分量上的一个相位。态所经历的一切，从拍到波包的散开与复原，都来自这些相位的失步与重新同步。

这节课计算态被发现仍保持初始样子的概率，以及势阱中的波包何时回来。`,
  ),
  knowledgePoints: [twoKP, threeKP, revivalKP],
};

// Translations and rotations

const moveIntro = t(
  `Symmetry operations act on states through unitary operators generated by observables. Momentum generates translations and angular momentum generates rotations:

$$T(d) = e^{-i\\hat p d/\\hbar}, \\quad T(d)\\psi(x) = \\psi(x - d); \\qquad R_{\\hat n}(\\alpha) = e^{-i\\alpha\\,\\hat n\\cdot\\mathbf J/\\hbar}.$$

In the same way $e^{iq\\hat x/\\hbar}$ shifts momentum by $q$: it is the kick a particle gets on absorbing or emitting momentum. A Gaussian state $\\psi \\propto e^{-x^{2}/4\\sigma^{2}}$, such as an oscillator's ground state, with $\\sigma = \\Delta x$, has overlaps with its shifted copies that are Gaussian too.`,
  `对称操作通过由可观测量生成的幺正算符作用于态。动量生成平移，角动量生成转动：

$$T(d) = e^{-i\\hat p d/\\hbar}, \\quad T(d)\\psi(x) = \\psi(x - d)；\\qquad R_{\\hat n}(\\alpha) = e^{-i\\alpha\\,\\hat n\\cdot\\mathbf J/\\hbar}。$$

同样，$e^{iq\\hat x/\\hbar}$ 使动量移动 $q$：这就是粒子吸收或发射动量时受到的冲击。高斯态 $\\psi \\propto e^{-x^{2}/4\\sigma^{2}}$（例如谐振子的基态，$\\sigma = \\Delta x$）与它移动后的副本的重叠也是高斯形的。`,
);

/** shiftCases are the ground state's spread Δx in pm and the shift of the equilibrium in pm. */
const shiftCases: readonly (readonly [number, number])[] = [
  [5, 4],
  [5, 8],
  [4, 3],
  [6, 10],
  [3.5, 5],
  [7, 6],
  [4.5, 9],
  [8, 12],
  [5.5, 2],
  [3, 4],
  [6.5, 15],
  [4, 7],
];

const shiftKP = quantityKP(
  "overlap-with-a-displaced-state",
  t("The overlap with a displaced state", "与平移后的态的重叠"),
  both(
    moveIntro,
    `Shifting the Gaussian by $d$ gives the overlap

$$\\langle\\psi|T(d)|\\psi\\rangle = e^{-d^{2}/8\\sigma^{2}}, \\qquad P = |\\langle\\psi|T(d)|\\psi\\rangle|^{2} = e^{-d^{2}/4\\sigma^{2}}.$$

This is the **Franck–Condon factor** of a molecule. An electronic transition is so fast that the nuclei do not move, but the new electronic state has its equilibrium bond length shifted by $d$. The vibrational ground state is then a displaced copy of the new one, and $P$ is the chance of landing in the new vibrational ground state: the strength of the $0 \\to 0$ line.

> **Watch out.** Square the overlap for a probability, and use $4\\sigma^{2}$ with $\\sigma = \\Delta x$.`,
    `把高斯态平移 $d$，重叠为

$$\\langle\\psi|T(d)|\\psi\\rangle = e^{-d^{2}/8\\sigma^{2}}, \\qquad P = |\\langle\\psi|T(d)|\\psi\\rangle|^{2} = e^{-d^{2}/4\\sigma^{2}}。$$

这就是分子的**弗兰克–康登因子**。电子跃迁快得原子核来不及移动，但新的电子态的平衡键长移动了 $d$。原来的振动基态于是成了新振动基态的平移副本，$P$ 就是落入新振动基态的机会：$0 \\to 0$ 谱线的强度。

> **注意。** 概率要把重叠平方；用 $4\\sigma^{2}$，其中 $\\sigma = \\Delta x$。`,
  ),
  shiftCases,
  ([s, d]) => {
    const value = Math.exp(-(d * d) / (4 * s * s));
    return {
      prompt: t(
        `A molecule's vibrational ground state has $\\Delta x = ${s}\\ \\mathrm{pm}$. In an electronic transition the equilibrium bond length shifts by $${d}\\ \\mathrm{pm}$ while the vibration's frequency stays the same. What is the probability that the molecule ends in the new vibrational ground state?`,
        `分子振动基态的 $\\Delta x = ${s}\\ \\mathrm{pm}$。电子跃迁中平衡键长移动 $${d}\\ \\mathrm{pm}$，振动频率不变。分子落入新的振动基态的概率是多少？`,
      ),
      answer: value,
      unit: "",
      mistakes: [
        miss(Math.exp(-(d * d) / (8 * s * s)), "That is the overlap; the probability is its square.", "那是重叠振幅；概率是它的平方。"),
        miss(Math.exp(-(d * d) / (2 * s * s)), "The exponent is d²/4σ², with σ = Δx.", "指数是 d²/4σ²，σ = Δx。"),
        miss(
          Math.exp(-(d * d) / (s * s)),
          "The exponent is d²/4σ²: each Gaussian amplitude falls as e^{−x²/4σ²}.",
          "指数是 d²/4σ²：每个高斯振幅按 e^{−x²/4σ²} 下降。",
        ),
      ],
      reason: t(
        `$$P = e^{-d^{2}/4\\sigma^{2}} = \\exp\\left(-\\frac{${d}^{2}}{4 \\times ${s}^{2}}\\right) = e^{-${sh((d * d) / (4 * s * s))}} \\approx ${sh(value)}.$$`,
        `$$P = e^{-d^{2}/4\\sigma^{2}} = \\exp\\left(-\\frac{${d}^{2}}{4 \\times ${s}^{2}}\\right) = e^{-${sh((d * d) / (4 * s * s))}} \\approx ${sh(value)}。$$`,
      ),
      check: t(
        `With no shift $P = 1$; a shift of $2\\Delta x$ leaves only $e^{-1} \\approx 0.37$. Here $d = ${sh(d / s)}\\,\\Delta x$, so the remainder goes into excited vibrational levels. ✓`,
        `不移动时 $P = 1$；移动 $2\\Delta x$ 只剩 $e^{-1} \\approx 0.37$。这里 $d = ${sh(d / s)}\\,\\Delta x$，其余的概率进入振动激发能级。✓`,
      ),
    };
  },
);

/** kickCases are a Mössbauer isotope, its gamma-ray energy in keV and the nucleus's rms displacement in pm. */
const kickCases: readonly (readonly [string, number, number])[] = [
  ["^{57}\\mathrm{Fe}", 14.41, 4],
  ["^{57}\\mathrm{Fe}", 14.41, 6],
  ["^{119}\\mathrm{Sn}", 23.87, 3],
  ["^{119}\\mathrm{Sn}", 23.87, 5],
  ["^{151}\\mathrm{Eu}", 21.54, 4],
  ["^{161}\\mathrm{Dy}", 25.65, 3.5],
  ["^{125}\\mathrm{Te}", 35.49, 3],
  ["^{129}\\mathrm{I}", 27.77, 4.5],
  ["^{83}\\mathrm{Kr}", 9.4, 8],
  ["^{197}\\mathrm{Au}", 77.35, 3],
  ["^{191}\\mathrm{Ir}", 129.4, 2.5],
  ["^{57}\\mathrm{Fe}", 14.41, 9],
];

const kickKP = quantityKP(
  "probability-of-no-recoil",
  t("The probability of emission without recoil", "无反冲发射的概率"),
  both(
    moveIntro,
    `A nucleus bound in a crystal that emits a gamma ray of wave number $k = \\frac{E_\\gamma}{\\hbar c}$ gets the kick $e^{ik\\hat x}$, with $x$ along the ray. The chance that the lattice is left in its ground state, so that the whole crystal takes the recoil and the gamma ray keeps its full energy, is

$$f = |\\langle 0|e^{ik\\hat x}|0\\rangle|^{2} = e^{-k^{2}\\sigma^{2}},$$

with $\\sigma^{2} = \\langle x^{2}\\rangle$. This **recoil-free fraction** makes the Mössbauer effect possible; the same factor, the Debye–Waller factor, dims X-ray diffraction peaks, and for trapped ions it is the Lamb–Dicke factor. Use $\\hbar c = 0.1973\\ \\mathrm{keV \\cdot nm}$.

> **Watch out.** $k$ uses $\\hbar$: $k = \\frac{E}{\\hbar c}$, not $\\frac{E}{hc}$. The amplitude is $e^{-k^{2}\\sigma^{2}/2}$; the probability is its square.`,
    `束缚在晶体中的原子核发射波数为 $k = \\frac{E_\\gamma}{\\hbar c}$ 的 γ 射线时，受到冲击 $e^{ik\\hat x}$，$x$ 沿射线方向。晶格仍留在基态、因而由整个晶体承受反冲、γ 射线保留全部能量的机会为

$$f = |\\langle 0|e^{ik\\hat x}|0\\rangle|^{2} = e^{-k^{2}\\sigma^{2}}，$$

其中 $\\sigma^{2} = \\langle x^{2}\\rangle$。这个**无反冲分数**使穆斯堡尔效应成为可能；同一个因子——德拜–沃勒因子——使 X 射线衍射峰变暗，对囚禁离子它就是兰姆–迪克因子。取 $\\hbar c = 0.1973\\ \\mathrm{keV \\cdot nm}$。

> **注意。** $k$ 用 $\\hbar$：$k = \\frac{E}{\\hbar c}$，不是 $\\frac{E}{hc}$。振幅是 $e^{-k^{2}\\sigma^{2}/2}$，概率是它的平方。`,
  ),
  kickCases,
  ([iso, E, s]) => {
    const k = E / 0.1973;
    const x = k * k * (s / 1000) ** 2;
    const value = Math.exp(-x);
    return {
      prompt: t(
        `A $${iso}$ nucleus in a crystal emits a $${E}\\ \\mathrm{keV}$ gamma ray. Take its rms displacement along the ray as $${s}\\ \\mathrm{pm}$. What fraction of the emissions are free of recoil? ($\\hbar c = 0.1973\\ \\mathrm{keV \\cdot nm}$)`,
        `晶体中的 $${iso}$ 核发射 $${E}\\ \\mathrm{keV}$ 的 γ 射线。取它沿射线方向的均方根位移为 $${s}\\ \\mathrm{pm}$。无反冲发射所占的比例是多少？（$\\hbar c = 0.1973\\ \\mathrm{keV \\cdot nm}$）`,
      ),
      answer: value,
      unit: "",
      mistakes: [
        miss(Math.exp(-x / 2), "e^{−k²σ²/2} is the amplitude; the probability is its square.", "e^{−k²σ²/2} 是振幅；概率是它的平方。"),
        miss(Math.exp(-x / (4 * Math.PI * Math.PI)), "The wave number is E/ħc, with ħ, not h.", "波数是 E/ħc，用 ħ 而不是 h。"),
        miss(
          1 - x,
          "Keep the exponential; k²σ² is not small enough to drop the rest.",
          "要保留指数形式；k²σ² 并没有小到可以略去其余各项。",
        ),
      ],
      reason: t(
        `$k = \\frac{${E}}{0.1973} \\approx ${sh(k)}\\ \\mathrm{nm^{-1}}$ and $\\sigma = ${sh(s / 1000)}\\ \\mathrm{nm}$, so $k^{2}\\sigma^{2} \\approx ${sh(x)}$ and

$$f = e^{-${sh(x)}} \\approx ${sh(value)}.$$`,
        `$k = \\frac{${E}}{0.1973} \\approx ${sh(k)}\\ \\mathrm{nm^{-1}}$，$\\sigma = ${sh(s / 1000)}\\ \\mathrm{nm}$，所以 $k^{2}\\sigma^{2} \\approx ${sh(x)}$，

$$f = e^{-${sh(x)}} \\approx ${sh(value)}。$$`,
      ),
      check: t(
        `The rest, $${sh(1 - value)}$, of the emissions excite lattice vibrations and miss the resonance. Harder gamma rays and looser lattices give smaller $f$, which is why the Mössbauer effect favours low-energy lines and cold crystals. ✓`,
        `其余 $${sh(1 - value)}$ 的发射激发了晶格振动，偏离了共振。γ 射线越硬、晶格越松，$f$ 越小，所以穆斯堡尔效应偏爱低能谱线和低温晶体。✓`,
      ),
    };
  },
);

/** spinorCases are the neutrons' speed in m/s and the length of the field region in cm. */
const spinorCases: readonly (readonly [number, number])[] = [
  [2200, 2],
  [2000, 1.5],
  [1500, 3],
  [2500, 2.5],
  [1800, 1],
  [3000, 4],
  [1000, 2],
  [2200, 5],
  [2700, 1.2],
  [1200, 1.5],
  [1600, 2.2],
  [2400, 0.8],
];

/** GAMMA_N is the neutron's gyromagnetic ratio in rad/(s·T). */
const GAMMA_N = 1.832e8;

const spinorKP = quantityKP(
  "a-spinor-turned-through-a-full-circle",
  t("A spinor turned through a full circle", "旋量转过整整一圈"),
  both(
    moveIntro,
    `For spin $\\tfrac12$, $R_{z}(\\alpha) = e^{-i\\alpha S_z/\\hbar} = \\mathrm{diag}(e^{-i\\alpha/2}, e^{i\\alpha/2})$. At $\\alpha = 2\\pi$ this is $-1$: a full turn reverses the sign of a spinor, and only a turn of $4\\pi$ brings it back.

The sign shows up in interference. In a **neutron interferometer** one beam passes through a magnetic field $B$ over a length $L$, where its spin precesses at $\\gamma B$ for a time $\\frac{L}{v}$, by $\\alpha = \\frac{\\gamma BL}{v}$, with $\\gamma = 1.832 \\times 10^{8}\\ \\mathrm{rad\\,s^{-1}\\,T^{-1}}$. The beams recombine with intensity $\\propto 1 + \\cos\\frac{\\alpha}{2}$, so as $B$ rises the pattern repeats every $\\Delta\\alpha = 4\\pi$:

$$\\Delta B = \\frac{4\\pi v}{\\gamma L}.$$

This was measured in 1975, confirming the $4\\pi$ symmetry of spinors.

> **Watch out.** A spin vector returns after $2\\pi$, but the interference pattern repeats only after $4\\pi$.`,
    `对自旋 $\\tfrac12$，$R_{z}(\\alpha) = e^{-i\\alpha S_z/\\hbar} = \\mathrm{diag}(e^{-i\\alpha/2}, e^{i\\alpha/2})$。$\\alpha = 2\\pi$ 时它等于 $-1$：转一整圈使旋量变号，只有转 $4\\pi$ 才回到原样。

这个符号在干涉中显现出来。在**中子干涉仪**中，一束中子穿过长 $L$ 的磁场 $B$，在时间 $\\frac{L}{v}$ 内其自旋以 $\\gamma B$ 进动，转过 $\\alpha = \\frac{\\gamma BL}{v}$，$\\gamma = 1.832 \\times 10^{8}\\ \\mathrm{rad\\,s^{-1}\\,T^{-1}}$。两束重新会合，强度 $\\propto 1 + \\cos\\frac{\\alpha}{2}$，所以随 $B$ 增大，图样每隔 $\\Delta\\alpha = 4\\pi$ 重复一次：

$$\\Delta B = \\frac{4\\pi v}{\\gamma L}。$$

1975 年的测量证实了旋量的 $4\\pi$ 对称性。

> **注意。** 自旋矢量转 $2\\pi$ 就回来了，但干涉图样要转 $4\\pi$ 才重复。`,
  ),
  spinorCases,
  ([v, L]) => {
    const value = ((4 * Math.PI * v) / (GAMMA_N * (L / 100))) * 1000;
    return {
      prompt: t(
        `In a neutron interferometer, neutrons of speed $${v}\\ \\mathrm{m/s}$ in one arm cross a magnetic field over a length of $${L}\\ \\mathrm{cm}$. By how much must the field be raised for the intensity at the output to go through one full cycle? ($\\gamma_n = 1.832 \\times 10^{8}\\ \\mathrm{rad\\,s^{-1}\\,T^{-1}}$)`,
        `中子干涉仪中，速度为 $${v}\\ \\mathrm{m/s}$ 的中子在一臂中穿过长 $${L}\\ \\mathrm{cm}$ 的磁场。磁场要增加多少，输出端的强度才经历一个完整周期？（$\\gamma_n = 1.832 \\times 10^{8}\\ \\mathrm{rad\\,s^{-1}\\,T^{-1}}$）`,
      ),
      answer: value,
      unit: "mT",
      mistakes: [
        miss(value / 2, "A spinor needs 4π, not 2π, to return to itself.", "旋量要转 4π 而不是 2π 才回到自身。"),
        miss(value / (4 * Math.PI), "One cycle is 4π radians of precession, not one radian.", "一个周期是进动 4π 弧度，不是 1 弧度。"),
        miss(value * 2, "The precession rate is γB itself; no further factor of 2.", "进动角速度就是 γB，不再乘 2。"),
      ],
      reason: t(
        `The time in the field is $\\frac{L}{v}$, so $\\alpha = \\frac{\\gamma BL}{v}$; one cycle needs $\\Delta\\alpha = 4\\pi$:

$$\\Delta B = \\frac{4\\pi v}{\\gamma L} = \\frac{4\\pi \\times ${v}}{1.832 \\times 10^{8} \\times ${sh(L / 100)}} \\approx ${qv(value, "mT")}.$$`,
        `在磁场中的时间为 $\\frac{L}{v}$，所以 $\\alpha = \\frac{\\gamma BL}{v}$；一个周期需要 $\\Delta\\alpha = 4\\pi$：

$$\\Delta B = \\frac{4\\pi v}{\\gamma L} = \\frac{4\\pi \\times ${v}}{1.832 \\times 10^{8} \\times ${sh(L / 100)}} \\approx ${qv(value, "mT")}。$$`,
      ),
      check: t(
        `At half this field the spin has precessed by $2\\pi$, back to its old direction, yet the intensity is at the opposite extreme: the sign change of a spinor seen directly. ✓`,
        `在这个磁场的一半时，自旋进动了 $2\\pi$，回到原来的方向，强度却处在相反的极值：直接看到了旋量的变号。✓`,
      ),
    };
  },
);

/** translationAndRotationOperators teaches translations and rotations as unitary operators generated by momentum and angular momentum. */
export const translationAndRotationOperators: TopicDef = {
  id: "translation-and-rotation-operators",
  title: t("Translation and Rotation Operators", "平移算符与转动算符"),
  summary: t(
    "Use T(d) = e^{−ipd/ħ} for the Franck–Condon overlap e^{−d²/4σ²} of a displaced state, the momentum kick e^{ikx} for the recoil-free fraction e^{−k²σ²}, and R(2π) = −1 for the 4π period of a neutron interferometer.",
    "用 T(d) = e^{−ipd/ħ} 求平移后的态的弗兰克–康登重叠 e^{−d²/4σ²}，用动量冲击 e^{ikx} 求无反冲分数 e^{−k²σ²}，用 R(2π) = −1 求中子干涉仪的 4π 周期。",
  ),
  strand: "modern",
  prerequisites: ["momentum-space-wave-functions", "quantum-harmonic-oscillator", "spin-precession-in-a-magnetic-field"],
  encompasses: [],
  intro: t(
    `Moving a system or turning it is done in quantum mechanics by operators, and the observables we already know generate them: momentum makes translations, angular momentum makes rotations.

These operators have consequences one can measure. A shift in a molecule's equilibrium sets the strength of its spectral lines, a momentum kick decides whether a nucleus recoils, and a rotation by a full circle turns a neutron's wave upside down.

In this lesson you compute each of the three.`,
    `在量子力学中，移动或转动一个系统都由算符完成，而生成它们的正是已经熟悉的可观测量：动量生成平移，角动量生成转动。

这些算符有可测的后果。分子平衡位置的移动决定其谱线的强度，动量冲击决定原子核是否反冲，转动一整圈则使中子的波上下颠倒。

这节课逐一计算这三者。`,
  ),
  knowledgePoints: [shiftKP, kickKP, spinorKP],
};

// Tensor products and composite systems

const productIntro = t(
  `The states of a system made of two parts live in the **tensor product** of their spaces. If part 1 has basis $|0\\rangle, |1\\rangle$ and part 2 the same, the pair has the four basis states $|00\\rangle, |01\\rangle, |10\\rangle, |11\\rangle$, where $|ij\\rangle = |i\\rangle \\otimes |j\\rangle$; dimensions multiply. A general state is

$$|\\psi\\rangle = a|00\\rangle + b|01\\rangle + c|10\\rangle + d|11\\rangle,$$

and $|a|^{2}$ is the probability of finding part 1 in $|0\\rangle$ **and** part 2 in $|0\\rangle$. An operator on one part alone acts as $A \\otimes 1$, and inner products factor: $\\langle ij|kl\\rangle = \\langle i|k\\rangle\\langle j|l\\rangle$. A **product state** $|\\phi\\rangle \\otimes |\\chi\\rangle$ has $ad = bc$; any other state is **entangled**.`,
  `由两部分组成的系统，其态处在两个空间的**张量积**中。若第 1 部分的基为 $|0\\rangle, |1\\rangle$，第 2 部分也一样，整体就有四个基态 $|00\\rangle, |01\\rangle, |10\\rangle, |11\\rangle$，其中 $|ij\\rangle = |i\\rangle \\otimes |j\\rangle$；维数相乘。一般的态为

$$|\\psi\\rangle = a|00\\rangle + b|01\\rangle + c|10\\rangle + d|11\\rangle，$$

$|a|^{2}$ 是发现第 1 部分处于 $|0\\rangle$ **并且**第 2 部分处于 $|0\\rangle$ 的概率。只作用于一部分的算符写作 $A \\otimes 1$，内积可以分解：$\\langle ij|kl\\rangle = \\langle i|k\\rangle\\langle j|l\\rangle$。**积态** $|\\phi\\rangle \\otimes |\\chi\\rangle$ 满足 $ad = bc$；其他的态都是**纠缠**的。`,
);

/** Triple is a Pythagorean triple: the amplitudes x/z and y/z of a normalized state. */
type Triple = readonly [number, number, number];

/** sameCases are the states of the two parts, each written by a Pythagorean triple. */
const sameCases: readonly (readonly [Triple, Triple])[] = [
  [
    [3, 4, 5],
    [5, 12, 13],
  ],
  [
    [4, 3, 5],
    [3, 4, 5],
  ],
  [
    [8, 15, 17],
    [3, 4, 5],
  ],
  [
    [5, 12, 13],
    [12, 5, 13],
  ],
  [
    [7, 24, 25],
    [4, 3, 5],
  ],
  [
    [3, 4, 5],
    [3, 4, 5],
  ],
  [
    [12, 5, 13],
    [8, 15, 17],
  ],
  [
    [4, 3, 5],
    [24, 7, 25],
  ],
  [
    [15, 8, 17],
    [5, 12, 13],
  ],
  [
    [3, 4, 5],
    [20, 21, 29],
  ],
  [
    [20, 21, 29],
    [4, 3, 5],
  ],
  [
    [9, 40, 41],
    [3, 4, 5],
  ],
];

/** qubit writes (x/z)|0⟩ + (y/z)|1⟩ as LaTeX. */
const qubit = ([x, y, z]: Triple): string => `\\tfrac{${x}}{${z}}|0\\rangle + \\tfrac{${y}}{${z}}|1\\rangle`;

const sameKP = quantityKP(
  "joint-probability-in-a-product-state",
  t("A joint probability in a product state", "积态中的联合概率"),
  both(
    productIntro,
    `In a product state the parts are independent: the amplitude of $|ij\\rangle$ is the product of the parts' amplitudes, so joint probabilities multiply. If part 1 is found in $|0\\rangle$ with probability $p$ and part 2 with probability $q$, the chance that both are found in the **same** state is

$$P_{\\text{same}} = pq + (1 - p)(1 - q).$$

> **Watch out.** "Same" has two ways to happen, $00$ and $11$; add them. The overlap $|\\langle\\phi|\\chi\\rangle|^{2}$ of the two states is a different quantity: it compares the states, not the results of measuring them.`,
    `积态中两部分彼此独立：$|ij\\rangle$ 的振幅是两部分振幅的乘积，所以联合概率相乘。若第 1 部分处于 $|0\\rangle$ 的概率为 $p$，第 2 部分为 $q$，两者被发现处于**相同**状态的机会为

$$P_{\\text{same}} = pq + (1 - p)(1 - q)。$$

> **注意。** "相同"有 $00$ 和 $11$ 两种情形，要相加。两个态的重叠 $|\\langle\\phi|\\chi\\rangle|^{2}$ 是另一个量：它比较的是两个态，而不是测量它们的结果。`,
  ),
  sameCases,
  ([s1, s2]) => {
    const p = (s1[0] / s1[2]) ** 2;
    const q = (s2[0] / s2[2]) ** 2;
    const value = p * q + (1 - p) * (1 - q);
    const overlap = ((s1[0] * s2[0] + s1[1] * s2[1]) / (s1[2] * s2[2])) ** 2;
    return {
      prompt: t(
        `Two independent particles are in the product state $|\\phi\\rangle \\otimes |\\chi\\rangle$ with $|\\phi\\rangle = ${qubit(s1)}$ and $|\\chi\\rangle = ${qubit(s2)}$. Each is measured in the basis $|0\\rangle, |1\\rangle$. What is the probability that both give the same result?`,
        `两个独立粒子处于积态 $|\\phi\\rangle \\otimes |\\chi\\rangle$，$|\\phi\\rangle = ${qubit(s1)}$，$|\\chi\\rangle = ${qubit(s2)}$。各自在基 $|0\\rangle, |1\\rangle$ 中测量。两者给出相同结果的概率是多少？`,
      ),
      answer: value,
      unit: "",
      mistakes: [
        miss(p * q, "Both in |1⟩ is also the same result: add (1 − p)(1 − q).", "两者都在 |1⟩ 也是相同结果：要加上 (1 − p)(1 − q)。"),
        miss(
          overlap,
          "|⟨φ|χ⟩|² compares the two states; joint results of independent parts multiply.",
          "|⟨φ|χ⟩|² 比较的是两个态；独立部分的联合结果要相乘。",
        ),
        miss(
          (p + q) / 2,
          "For independent parts, probabilities multiply; they are not averaged.",
          "对独立的两部分，概率相乘，而不是取平均。",
        ),
      ],
      reason: t(
        `$p = \\left(\\tfrac{${s1[0]}}{${s1[2]}}\\right)^{2} = ${sh(p)}$ and $q = \\left(\\tfrac{${s2[0]}}{${s2[2]}}\\right)^{2} = ${sh(q)}$:

$$P_{\\text{same}} = (${sh(p)})(${sh(q)}) + (${sh(1 - p)})(${sh(1 - q)}) \\approx ${sh(value)}.$$`,
        `$p = \\left(\\tfrac{${s1[0]}}{${s1[2]}}\\right)^{2} = ${sh(p)}$，$q = \\left(\\tfrac{${s2[0]}}{${s2[2]}}\\right)^{2} = ${sh(q)}$：

$$P_{\\text{same}} = (${sh(p)})(${sh(q)}) + (${sh(1 - p)})(${sh(1 - q)}) \\approx ${sh(value)}。$$`,
      ),
      check: t(
        `The four joint probabilities $pq$, $p(1 - q)$, $(1 - p)q$, $(1 - p)(1 - q)$ add to $1$, and "different" has probability $${sh(1 - value)}$. ✓`,
        `四个联合概率 $pq$、$p(1 - q)$、$(1 - p)q$、$(1 - p)(1 - q)$ 之和为 $1$，"不同"的概率为 $${sh(1 - value)}$。✓`,
      ),
    };
  },
);

/** pairCases are the amplitudes a, b, c, d of |00⟩, |01⟩, |10⟩, |11⟩, all nonzero and entangled (ad ≠ bc). */
const pairCases: readonly (readonly [number, number, number, number])[] = [
  [1, -2, 1, 1],
  [2, 1, 1, 3],
  [1, 1, 2, 3],
  [3, 2, -1, 1],
  [1, 3, 2, 1],
  [2, 1, 3, 2],
  [1, 2, 2, 3],
  [2, 3, 1, 1],
  [1, 1, 1, 2],
  [3, 1, 1, 2],
  [2, 2, 1, 3],
  [1, 3, 3, 2],
];

/** ket2 writes a|00⟩ + b|01⟩ + c|10⟩ + d|11⟩ as LaTeX. */
const ket2 = (v: readonly number[]): string =>
  v
    .map((x, i) => {
      const label = ["00", "01", "10", "11"][i];
      const sign = i === 0 ? (x < 0 ? "-" : "") : x < 0 ? " - " : " + ";
      return `${sign}${Math.abs(x) === 1 ? "" : Math.abs(x)}|${label}\\rangle`;
    })
    .join("");

/** tail writes b|01⟩ + d|11⟩ as LaTeX. */
const tail = (b: number, d: number): string =>
  `${b < 0 ? "-" : ""}${Math.abs(b) === 1 ? "" : Math.abs(b)}|01\\rangle ${d < 0 ? "-" : "+"} ${Math.abs(d) === 1 ? "" : Math.abs(d)}|11\\rangle`;

const zzKP = quantityKP(
  "expectation-of-a-product-operator",
  t("The expectation value of a product operator", "积算符的期望值"),
  both(
    productIntro,
    `Let $Z = \\mathrm{diag}(1, -1)$ in the basis $|0\\rangle, |1\\rangle$. The operator $Z \\otimes Z$ multiplies the two parts' values, so it is $+1$ on $|00\\rangle$ and $|11\\rangle$ and $-1$ on $|01\\rangle$ and $|10\\rangle$:

$$\\langle Z \\otimes Z\\rangle = \\frac{a^{2} - b^{2} - c^{2} + d^{2}}{a^{2} + b^{2} + c^{2} + d^{2}}.$$

It measures **correlation**: $+1$ if the parts always agree, $-1$ if they always disagree.

> **Watch out.** For an entangled state $\\langle Z \\otimes Z\\rangle \\ne \\langle Z_1\\rangle\\langle Z_2\\rangle$: the mean of a product is the product of the means only for a product state.`,
    `设在基 $|0\\rangle, |1\\rangle$ 中 $Z = \\mathrm{diag}(1, -1)$。算符 $Z \\otimes Z$ 把两部分的值相乘，所以它在 $|00\\rangle$ 和 $|11\\rangle$ 上为 $+1$，在 $|01\\rangle$ 和 $|10\\rangle$ 上为 $-1$：

$$\\langle Z \\otimes Z\\rangle = \\frac{a^{2} - b^{2} - c^{2} + d^{2}}{a^{2} + b^{2} + c^{2} + d^{2}}。$$

它衡量**关联**：两部分总是一致时为 $+1$，总是相反时为 $-1$。

> **注意。** 对纠缠态 $\\langle Z \\otimes Z\\rangle \\ne \\langle Z_1\\rangle\\langle Z_2\\rangle$：只有对积态，乘积的平均才等于平均的乘积。`,
  ),
  pairCases,
  ([a, b, c, d]) => {
    const N = a * a + b * b + c * c + d * d;
    const value = (a * a - b * b - c * c + d * d) / N;
    const z1 = (a * a + b * b - c * c - d * d) / N;
    const z2 = (a * a - b * b + c * c - d * d) / N;
    return {
      prompt: t(
        `Two qubits are in the state $|\\psi\\rangle \\propto ${ket2([a, b, c, d])}$. With $Z = \\mathrm{diag}(1, -1)$ in the basis $|0\\rangle, |1\\rangle$, what is $\\langle Z \\otimes Z\\rangle$?`,
        `两个量子比特处于态 $|\\psi\\rangle \\propto ${ket2([a, b, c, d])}$。在基 $|0\\rangle, |1\\rangle$ 中 $Z = \\mathrm{diag}(1, -1)$，$\\langle Z \\otimes Z\\rangle$ 是多少？`,
      ),
      answer: value,
      unit: "",
      mistakes: [
        miss(
          z1 * z2,
          "⟨Z₁⟩⟨Z₂⟩ equals ⟨Z ⊗ Z⟩ only for a product state; this one is entangled.",
          "只有积态才有 ⟨Z₁⟩⟨Z₂⟩ = ⟨Z ⊗ Z⟩；这个态是纠缠的。",
        ),
        miss(a * a - b * b - c * c + d * d, "Normalize: divide by a² + b² + c² + d².", "要归一化：除以 a² + b² + c² + d²。"),
        miss(
          (a * a + d * d) / N,
          "That is the probability of agreeing; the disagreeing states count −1.",
          "那是一致的概率；不一致的态要计为 −1。",
        ),
      ],
      reason: t(
        `$N = ${a * a} + ${b * b} + ${c * c} + ${d * d} = ${N}$. The states $|00\\rangle, |11\\rangle$ count $+1$ and $|01\\rangle, |10\\rangle$ count $-1$:

$$\\langle Z \\otimes Z\\rangle = \\frac{${a * a} - ${b * b} - ${c * c} + ${d * d}}{${N}} \\approx ${sh(value)}.$$`,
        `$N = ${a * a} + ${b * b} + ${c * c} + ${d * d} = ${N}$。$|00\\rangle, |11\\rangle$ 计 $+1$，$|01\\rangle, |10\\rangle$ 计 $-1$：

$$\\langle Z \\otimes Z\\rangle = \\frac{${a * a} - ${b * b} - ${c * c} + ${d * d}}{${N}} \\approx ${sh(value)}。$$`,
      ),
      check: t(
        `Separately $\\langle Z_1\\rangle = ${sh(z1)}$ and $\\langle Z_2\\rangle = ${sh(z2)}$, whose product $${sh(z1 * z2)}$ differs, because $ad = ${a * d} \\ne bc = ${b * c}$: the qubits are entangled. ✓`,
        `分别有 $\\langle Z_1\\rangle = ${sh(z1)}$，$\\langle Z_2\\rangle = ${sh(z2)}$，乘积 $${sh(z1 * z2)}$ 与之不同，因为 $ad = ${a * d} \\ne bc = ${b * c}$：两个量子比特是纠缠的。✓`,
      ),
    };
  },
);

/** conditionCases are the amplitudes a, b, c, d of |00⟩, |01⟩, |10⟩, |11⟩, entangled (ad ≠ bc), with distinct answers. */
const conditionCases: readonly (readonly [number, number, number, number])[] = [
  [1, 2, 1, 1],
  [2, 1, 1, 3],
  [1, 3, 2, 1],
  [3, 1, 1, 2],
  [1, 2, 2, 3],
  [1, 3, 1, 2],
  [2, 1, 3, 1],
  [1, 3, 2, 4],
  [1, 4, 1, 3],
  [2, 1, 1, 4],
  [1, 4, 3, 1],
  [1, 2, 3, 5],
];

const conditionalKP = quantityKP(
  "probability-after-measuring-one-part",
  t("A probability after measuring one part", "测量一部分之后的概率"),
  both(
    productIntro,
    `Measuring only part 2 and finding $|1\\rangle$ keeps the terms $b|01\\rangle + d|11\\rangle$ and renormalizes them:

$$|\\psi\\rangle \\to \\frac{b|0\\rangle + d|1\\rangle}{\\sqrt{b^{2} + d^{2}}} \\otimes |1\\rangle, \\qquad P(\\text{part 1 in } |0\\rangle) = \\frac{b^{2}}{b^{2} + d^{2}}.$$

For an entangled state this differs from the probability $\\frac{a^{2} + b^{2}}{N}$ before the measurement: learning about one part changes what we can predict about the other, however far apart they are. For a product state the two would agree.

> **Watch out.** Keep only the terms in which part 2 is $|1\\rangle$, and renormalize over them.`,
    `只测量第 2 部分并发现 $|1\\rangle$，就保留 $b|01\\rangle + d|11\\rangle$ 两项并重新归一化：

$$|\\psi\\rangle \\to \\frac{b|0\\rangle + d|1\\rangle}{\\sqrt{b^{2} + d^{2}}} \\otimes |1\\rangle, \\qquad P(\\text{第 1 部分处于 } |0\\rangle) = \\frac{b^{2}}{b^{2} + d^{2}}。$$

对纠缠态，这与测量前的概率 $\\frac{a^{2} + b^{2}}{N}$ 不同：了解一部分，就改变了对另一部分的预测，无论两者相距多远。对积态两者相同。

> **注意。** 只保留第 2 部分为 $|1\\rangle$ 的项，并在这些项上重新归一化。`,
  ),
  conditionCases,
  ([a, b, c, d]) => {
    const N = a * a + b * b + c * c + d * d;
    const value = (b * b) / (b * b + d * d);
    const before = (a * a + b * b) / N;
    return {
      prompt: t(
        `Two qubits are in the state $|\\psi\\rangle \\propto ${ket2([a, b, c, d])}$. Qubit 2 is measured and found in $|1\\rangle$. What is now the probability of finding qubit 1 in $|0\\rangle$?`,
        `两个量子比特处于态 $|\\psi\\rangle \\propto ${ket2([a, b, c, d])}$。测量第 2 个量子比特，发现它处于 $|1\\rangle$。此时发现第 1 个量子比特处于 $|0\\rangle$ 的概率是多少？`,
      ),
      answer: value,
      unit: "",
      mistakes: [
        miss(
          (b * b) / N,
          "After the measurement, renormalize over the surviving terms b|01⟩ + d|11⟩.",
          "测量后要在留下的项 b|01⟩ + d|11⟩ 上重新归一化。",
        ),
        miss(
          before,
          "That is the probability before the measurement; the result on qubit 2 changes it.",
          "那是测量之前的概率；第 2 个量子比特的结果改变了它。",
        ),
        miss(
          (c * c) / (c * c + d * d),
          "Keep the terms in which qubit 2 is |1⟩: |01⟩ and |11⟩.",
          "保留第 2 个量子比特为 |1⟩ 的项：|01⟩ 和 |11⟩。",
        ),
      ],
      reason: t(
        `Finding qubit 2 in $|1\\rangle$ leaves $${tail(b, d)}$, with weights $${b * b}$ and $${d * d}$:

$$P = \\frac{${b * b}}{${b * b} + ${d * d}} \\approx ${sh(value)}.$$`,
        `发现第 2 个量子比特处于 $|1\\rangle$ 后剩下 $${tail(b, d)}$，权重为 $${b * b}$ 和 $${d * d}$：

$$P = \\frac{${b * b}}{${b * b} + ${d * d}} \\approx ${sh(value)}。$$`,
      ),
      check: t(
        `Before the measurement the probability was $\\frac{${a * a} + ${b * b}}{${N}} \\approx ${sh(before)}$. The two differ because the state is entangled. ✓`,
        `测量之前这个概率是 $\\frac{${a * a} + ${b * b}}{${N}} \\approx ${sh(before)}$。两者不同，是因为这个态是纠缠的。✓`,
      ),
    };
  },
);

/** tensorProductsAndCompositeSystems teaches the states of two-part systems: tensor products, product states and correlations. */
export const tensorProductsAndCompositeSystems: TopicDef = {
  id: "tensor-products-and-composite-systems",
  title: t("Tensor Products and Composite Systems", "张量积与复合系统"),
  summary: t(
    "Describe a two-part system in the tensor product |ij⟩ = |i⟩ ⊗ |j⟩: multiply probabilities in a product state, find the correlation ⟨Z ⊗ Z⟩, and the probabilities for one part after measuring the other.",
    "用张量积 |ij⟩ = |i⟩ ⊗ |j⟩ 描述两部分组成的系统：在积态中把概率相乘，求关联 ⟨Z ⊗ Z⟩，以及测量一部分之后另一部分的概率。",
  ),
  strand: "modern",
  prerequisites: ["operators-as-matrices"],
  encompasses: [],
  intro: t(
    `Two particles, an atom and a photon, a qubit and its neighbour: quantum mechanics describes a system of parts not by listing a state for each, but by one state of the whole, in a space whose dimension is the product of theirs.

Most states of that space cannot be split into a state for each part. Those entangled states carry correlations that no description part by part can reproduce.

In this lesson you build two-part states, compute joint probabilities and correlations, and see how measuring one part changes the other.`,
    `两个粒子、一个原子和一个光子、一个量子比特和它的邻居：量子力学描述由几部分组成的系统，不是为每部分各列一个态，而是给出整体的一个态，所在空间的维数是各部分维数之积。

这个空间中的大多数态无法拆成各部分各自的态。这些纠缠态带有关联，任何逐部分的描述都无法再现。

这节课构造两部分的态，计算联合概率和关联，并看测量一部分怎样改变另一部分。`,
  ),
  knowledgePoints: [sameKP, zzKP, conditionalKP],
};

// Squeezed states

const squeezeIntro = t(
  `An oscillator's ground state, and any coherent state, has equal spreads in its two quadratures, $\\Delta x = \\frac{x_0}{\\sqrt2}$ and $\\Delta p = \\frac{\\hbar}{\\sqrt2\\,x_0}$ with $x_0 = \\sqrt{\\hbar/m\\omega}$, at the bound $\\Delta x\\,\\Delta p = \\frac{\\hbar}{2}$. The uncertainty principle limits only the product, so one spread can be made smaller if the other grows. A **squeezed vacuum** with squeeze parameter $r$ has

$$\\Delta x = \\frac{x_0}{\\sqrt2}e^{-r}, \\qquad \\Delta p = \\frac{\\hbar}{\\sqrt2\\,x_0}e^{r}, \\qquad \\langle n\\rangle = \\sinh^{2} r.$$

Squeezing is quoted in decibels of noise **power**, that is of variance: $S = 10\\log_{10}\\frac{\\Delta x_{\\text{vac}}^{2}}{\\Delta x^{2}}$, so $r = \\frac{S\\ln 10}{20} = \\frac{S}{8.686\\ \\mathrm{dB}}$. Squeezed light lowers the quantum noise in gravitational-wave detectors.`,
  `谐振子的基态以及任何相干态，两个正交分量的弥散相等，$\\Delta x = \\frac{x_0}{\\sqrt2}$，$\\Delta p = \\frac{\\hbar}{\\sqrt2\\,x_0}$，$x_0 = \\sqrt{\\hbar/m\\omega}$，恰好达到下限 $\\Delta x\\,\\Delta p = \\frac{\\hbar}{2}$。不确定性原理只限制乘积，所以一个弥散可以变小，代价是另一个增大。压缩参数为 $r$ 的**压缩真空**有

$$\\Delta x = \\frac{x_0}{\\sqrt2}e^{-r}, \\qquad \\Delta p = \\frac{\\hbar}{\\sqrt2\\,x_0}e^{r}, \\qquad \\langle n\\rangle = \\sinh^{2} r。$$

压缩量用噪声**功率**即方差的分贝数表示：$S = 10\\log_{10}\\frac{\\Delta x_{\\text{vac}}^{2}}{\\Delta x^{2}}$，所以 $r = \\frac{S\\ln 10}{20} = \\frac{S}{8.686\\ \\mathrm{dB}}$。压缩光降低了引力波探测器中的量子噪声。`,
);

/** widthCases are the ground state's spread in nm and the squeezing in dB. */
const widthCases: readonly (readonly [number, number])[] = [
  [10, 3],
  [12, 6],
  [8, 10],
  [15, 4.5],
  [20, 8],
  [6, 5],
  [11, 7],
  [9, 2.5],
  [14, 9],
  [7, 12],
  [18, 3.5],
  [10, 6.5],
];

const widthKP = quantityKP(
  "spread-of-a-squeezed-state",
  t("The spread of a squeezed state", "压缩态的弥散"),
  both(
    squeezeIntro,
    `From the definition of $S$, the squeezed spread is

$$\\Delta x = \\Delta x_{\\text{vac}} \\times 10^{-S/20}.$$

Each $3\\ \\mathrm{dB}$ halves the variance and divides the spread by $\\sqrt2$; $10\\ \\mathrm{dB}$ divides the variance by $10$ and the spread by $\\sqrt{10}$.

> **Watch out.** Decibels count the variance, $\\Delta x^{2}$; the spread falls by $10^{-S/20}$, not $10^{-S/10}$.`,
    `由 $S$ 的定义，压缩后的弥散为

$$\\Delta x = \\Delta x_{\\text{vac}} \\times 10^{-S/20}。$$

每 $3\\ \\mathrm{dB}$ 使方差减半、弥散除以 $\\sqrt2$；$10\\ \\mathrm{dB}$ 使方差除以 $10$、弥散除以 $\\sqrt{10}$。

> **注意。** 分贝数计的是方差 $\\Delta x^{2}$；弥散按 $10^{-S/20}$ 下降，不是 $10^{-S/10}$。`,
  ),
  widthCases,
  ([dx, S]) => {
    const value = dx * 10 ** (-S / 20);
    return {
      prompt: t(
        `A trapped ion's ground state of motion has $\\Delta x = ${dx}\\ \\mathrm{nm}$. Its motion is squeezed by $${S}\\ \\mathrm{dB}$ in position. What is $\\Delta x$ now?`,
        `囚禁离子运动基态的 $\\Delta x = ${dx}\\ \\mathrm{nm}$。它的运动在位置上被压缩 $${S}\\ \\mathrm{dB}$。此时 $\\Delta x$ 是多少？`,
      ),
      answer: value,
      unit: "nm",
      mistakes: [
        miss(
          dx * 10 ** (-S / 10),
          "Decibels count the variance: the spread falls by 10^(−S/20).",
          "分贝计的是方差：弥散按 10^(−S/20) 下降。",
        ),
        miss(dx * 10 ** (S / 20), "That is the anti-squeezed quadrature; position was squeezed.", "那是被反压缩的分量；压缩的是位置。"),
        miss(
          dx * Math.exp(-S / 20),
          "The decibel uses base 10: 10^(−S/20), not e^(−S/20).",
          "分贝用以 10 为底：10^(−S/20)，不是 e^(−S/20)。",
        ),
      ],
      reason: t(
        `$$\\Delta x = ${dx} \\times 10^{-${S}/20} = ${dx} \\times ${sh(10 ** (-S / 20))} \\approx ${qv(value, "nm")}.$$`,
        `$$\\Delta x = ${dx} \\times 10^{-${S}/20} = ${dx} \\times ${sh(10 ** (-S / 20))} \\approx ${qv(value, "nm")}。$$`,
      ),
      check: t(
        `The momentum spread grows by the same factor, $10^{${S}/20} \\approx ${sh(10 ** (S / 20))}$, so $\\Delta x\\,\\Delta p$ stays at $\\frac{\\hbar}{2}$. ✓`,
        `动量弥散增大同样的倍数 $10^{${S}/20} \\approx ${sh(10 ** (S / 20))}$，所以 $\\Delta x\\,\\Delta p$ 仍为 $\\frac{\\hbar}{2}$。✓`,
      ),
    };
  },
);

/** dbCases are amounts of squeezing in dB. */
const dbCases: readonly number[] = [3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 2, 11];

const quantaKP = quantityKP(
  "quanta-in-a-squeezed-vacuum",
  t("The quanta in a squeezed vacuum", "压缩真空中的量子数"),
  both(
    squeezeIntro,
    `Squeezing is done by creating and destroying quanta in pairs, through $a^{2}$ and $a^{\\dagger 2}$, so the squeezed vacuum is not empty: it holds on average

$$\\langle n\\rangle = \\sinh^{2} r$$

quanta, all in even numbers, and carries the energy $\\hbar\\omega\\sinh^{2} r$ above the ground state. For light, these are photons in what is still called a vacuum.

> **Watch out.** First turn decibels into $r$: $r = \\frac{S}{8.686}$. Then square $\\sinh r$.`,
    `压缩是通过 $a^{2}$ 和 $a^{\\dagger 2}$ 成对地产生和湮灭量子实现的，所以压缩真空并不空：它平均含有

$$\\langle n\\rangle = \\sinh^{2} r$$

个量子，而且都是偶数个，比基态多出能量 $\\hbar\\omega\\sinh^{2} r$。对光来说，这些就是仍被称为真空的态中的光子。

> **注意。** 先把分贝数化为 $r$：$r = \\frac{S}{8.686}$。再把 $\\sinh r$ 平方。`,
  ),
  dbCases,
  (S) => {
    const r = S / 8.686;
    const value = Math.sinh(r) ** 2;
    return {
      prompt: t(
        `A beam of light is in a squeezed vacuum state with $${S}\\ \\mathrm{dB}$ of squeezing. What is the mean number of photons per mode?`,
        `一束光处于压缩量为 $${S}\\ \\mathrm{dB}$ 的压缩真空态。每个模式的平均光子数是多少？`,
      ),
      answer: value,
      unit: "",
      mistakes: [
        miss(Math.sinh(r), "Square it: ⟨n⟩ = sinh² r.", "要平方：⟨n⟩ = sinh² r。"),
        miss(Math.cosh(r) ** 2, "cosh² r = sinh² r + 1 counts one quantum too many.", "cosh² r = sinh² r + 1 多算了一个量子。"),
        miss(Math.sinh(S / 20) ** 2, "r = S ln10/20 = S/8.686, not S/20.", "r = S ln10/20 = S/8.686，不是 S/20。"),
      ],
      reason: t(
        `$r = \\frac{${S}}{8.686} \\approx ${sh(r)}$, $\\sinh r \\approx ${sh(Math.sinh(r))}$, so

$$\\langle n\\rangle = \\sinh^{2} r \\approx ${sh(value)}.$$`,
        `$r = \\frac{${S}}{8.686} \\approx ${sh(r)}$，$\\sinh r \\approx ${sh(Math.sinh(r))}$，所以

$$\\langle n\\rangle = \\sinh^{2} r \\approx ${sh(value)}。$$`,
      ),
      check: t(
        `The variance in the squeezed quadrature has fallen by $e^{2r} \\approx ${sh(Math.exp(2 * r))} = 10^{${S}/10}$, as $${S}\\ \\mathrm{dB}$ requires. ✓`,
        `被压缩分量的方差下降到 $1/e^{2r}$，$e^{2r} \\approx ${sh(Math.exp(2 * r))} = 10^{${S}/10}$，正合 $${S}\\ \\mathrm{dB}$。✓`,
      ),
    };
  },
);

const groundKP = quantityKP(
  "chance-of-finding-the-ground-state",
  t("The chance of finding a squeezed vacuum in the ground state", "压缩真空处于基态的机会"),
  both(
    squeezeIntro,
    `Expanded in number states, the squeezed vacuum has only even $n$, and its amplitude on $n = 0$ is $\\frac{1}{\\sqrt{\\cosh r}}$. So the probability of finding no quanta at all is

$$P_0 = |\\langle 0|\\xi\\rangle|^{2} = \\frac{1}{\\cosh r}.$$

It falls slowly with squeezing. A coherent state with the same $\\langle n\\rangle$ would have $P_0 = e^{-\\langle n\\rangle}$, a Poisson distribution, which is different: squeezed states are not coherent states.

> **Watch out.** The amplitude is $(\\cosh r)^{-1/2}$, so the probability is $\\frac{1}{\\cosh r}$, not $\\frac{1}{\\cosh^{2} r}$.`,
    `按粒子数态展开，压缩真空只含偶数 $n$，它在 $n = 0$ 上的振幅为 $\\frac{1}{\\sqrt{\\cosh r}}$。所以一个量子也没有的概率为

$$P_0 = |\\langle 0|\\xi\\rangle|^{2} = \\frac{1}{\\cosh r}。$$

它随压缩缓慢下降。具有相同 $\\langle n\\rangle$ 的相干态有 $P_0 = e^{-\\langle n\\rangle}$，即泊松分布，与此不同：压缩态不是相干态。

> **注意。** 振幅是 $(\\cosh r)^{-1/2}$，所以概率是 $\\frac{1}{\\cosh r}$，不是 $\\frac{1}{\\cosh^{2} r}$。`,
  ),
  dbCases,
  (S) => {
    const r = S / 8.686;
    const value = 1 / Math.cosh(r);
    const n = Math.sinh(r) ** 2;
    return {
      prompt: t(
        `An oscillator is in a squeezed vacuum state with $${S}\\ \\mathrm{dB}$ of squeezing. What is the probability that a measurement of its energy finds it in the ground state?`,
        `谐振子处于压缩量为 $${S}\\ \\mathrm{dB}$ 的压缩真空态。测量它的能量，发现它处于基态的概率是多少？`,
      ),
      answer: value,
      unit: "",
      mistakes: [
        miss(
          1 / Math.cosh(r) ** 2,
          "The amplitude is (cosh r)^(−1/2), so the probability is 1/cosh r.",
          "振幅是 (cosh r)^(−1/2)，所以概率是 1/cosh r。",
        ),
        miss(
          Math.exp(-n),
          "e^(−⟨n⟩) is the coherent-state answer; the squeezed vacuum's distribution is not Poisson.",
          "e^(−⟨n⟩) 是相干态的答案；压缩真空的分布不是泊松分布。",
        ),
        miss(Math.exp(-r), "P₀ = 1/cosh r exactly; e^(−r) is not the same.", "P₀ 恰为 1/cosh r；e^(−r) 与它不同。"),
      ],
      reason: t(
        `$r = \\frac{${S}}{8.686} \\approx ${sh(r)}$ and $\\cosh r \\approx ${sh(Math.cosh(r))}$:

$$P_0 = \\frac{1}{\\cosh r} \\approx ${sh(value)}.$$`,
        `$r = \\frac{${S}}{8.686} \\approx ${sh(r)}$，$\\cosh r \\approx ${sh(Math.cosh(r))}$：

$$P_0 = \\frac{1}{\\cosh r} \\approx ${sh(value)}。$$`,
      ),
      check: t(
        `The mean number is $\\sinh^{2} r \\approx ${sh(n)}$, yet the state is in the ground state $${sh(100 * value)}\\%$ of the time: the rest of the probability lies in $n = 2, 4, \\ldots$, as pairs. ✓`,
        `平均数为 $\\sinh^{2} r \\approx ${sh(n)}$，但它有 $${sh(100 * value)}\\%$ 的时间处于基态：其余概率落在 $n = 2, 4, \\ldots$ 上，成对出现。✓`,
      ),
    };
  },
);

/** squeezedStates teaches squeezed states: reduced spreads, their quanta and their ground-state probability. */
export const squeezedStates: TopicDef = {
  id: "squeezed-states",
  title: t("Squeezed States", "压缩态"),
  summary: t(
    "Squeeze one quadrature of an oscillator below its ground-state spread, Δx = Δx_vac·10^(−S/20), and find the quanta sinh² r and the ground-state probability 1/cosh r of a squeezed vacuum.",
    "把谐振子的一个正交分量压缩到基态弥散以下，Δx = Δx_vac·10^(−S/20)，并求压缩真空的量子数 sinh² r 和处于基态的概率 1/cosh r。",
  ),
  strand: "modern",
  prerequisites: ["coherent-states", "quantum-measurement-and-generalized-uncertainty"],
  encompasses: [],
  intro: t(
    `The uncertainty principle sets a floor under the product $\\Delta x\\,\\Delta p$, not under either spread alone. A state can be made sharper in position than the ground state, if it is made blurrier in momentum.

Such squeezed states are made every day in laboratories, for light and for trapped ions, and they make the most sensitive measurements in the world, such as gravitational-wave detection, quieter than the vacuum would allow.

In this lesson you compute the spread of a squeezed state, how many quanta it contains, and how often it is still found in the ground state.`,
    `不确定性原理给乘积 $\\Delta x\\,\\Delta p$ 设了下限，而不是给某一个弥散。只要动量更模糊，态在位置上就可以比基态更尖锐。

这样的压缩态如今在实验室里每天都在制备，用于光和囚禁离子，并使世界上最灵敏的测量（例如引力波探测）比真空所允许的更安静。

这节课计算压缩态的弥散、它含有多少量子，以及它多常仍被发现处于基态。`,
  ),
  knowledgePoints: [widthKP, quantaKP, groundKP],
};

// The radial equation and the effective potential

const radialIntro = t(
  `In a central potential $V(r)$ the wave function separates as $\\psi = R(r)Y_l^m(\\theta, \\phi)$, and $u(r) = rR(r)$ obeys a one-dimensional equation:

$$-\\frac{\\hbar^{2}}{2m}\\frac{d^{2}u}{dr^{2}} + V_{\\text{eff}}(r)\\,u = Eu, \\qquad V_{\\text{eff}}(r) = V(r) + \\frac{\\hbar^{2}}{2m}\\frac{l(l + 1)}{r^{2}},$$

with $u(0) = 0$. The added term is the **centrifugal barrier**, the quantum form of $\\frac{L^{2}}{2mr^{2}}$ with $L^{2} = l(l + 1)\\hbar^{2}$. The probability of finding the particle between $r$ and $r + dr$ is $|u|^{2}dr$. Useful values: $\\frac{\\hbar^{2}}{2m_e} = 0.0381\\ \\mathrm{eV \\cdot nm^{2}}$, $\\frac{\\hbar^{2}}{2m_n} = 20.72\\ \\mathrm{MeV \\cdot fm^{2}}$, $a_0 = 0.0529\\ \\mathrm{nm}$.`,
  `在中心势 $V(r)$ 中，波函数分离为 $\\psi = R(r)Y_l^m(\\theta, \\phi)$，而 $u(r) = rR(r)$ 满足一维方程：

$$-\\frac{\\hbar^{2}}{2m}\\frac{d^{2}u}{dr^{2}} + V_{\\text{eff}}(r)\\,u = Eu, \\qquad V_{\\text{eff}}(r) = V(r) + \\frac{\\hbar^{2}}{2m}\\frac{l(l + 1)}{r^{2}}，$$

且 $u(0) = 0$。多出的一项是**离心势垒**，即 $\\frac{L^{2}}{2mr^{2}}$ 的量子形式，$L^{2} = l(l + 1)\\hbar^{2}$。在 $r$ 与 $r + dr$ 之间找到粒子的概率为 $|u|^{2}dr$。常用数值：$\\frac{\\hbar^{2}}{2m_e} = 0.0381\\ \\mathrm{eV \\cdot nm^{2}}$，$\\frac{\\hbar^{2}}{2m_n} = 20.72\\ \\mathrm{MeV \\cdot fm^{2}}$，$a_0 = 0.0529\\ \\mathrm{nm}$。`,
);

/** barrierCases are the particle (an electron, or a neutron near a nucleus), l and the radius in nm or fm. */
const barrierCases: readonly (readonly ["e" | "n", number, number])[] = [
  ["e", 1, 0.1],
  ["e", 2, 0.2],
  ["e", 3, 0.5],
  ["e", 1, 0.05],
  ["n", 1, 5],
  ["n", 2, 7],
  ["n", 1, 3],
  ["n", 3, 8],
  ["e", 2, 0.1],
  ["e", 1, 0.3],
  ["n", 2, 4],
  ["n", 4, 6],
];

const barrierKP = quantityKP(
  "height-of-the-centrifugal-barrier",
  t("The height of the centrifugal barrier", "离心势垒的高度"),
  both(
    radialIntro,
    `The barrier at radius $r$ is

$$V_{\\text{cent}}(r) = \\frac{\\hbar^{2}}{2m}\\frac{l(l + 1)}{r^{2}}.$$

It keeps particles with $l > 0$ away from the centre, which is why only $s$ waves feel a nucleus at low energy and why $s$ electrons, alone, reach the nucleus. At nuclear sizes it is several MeV, comparable to the energies of nucleons.

> **Watch out.** Use $l(l + 1)$, not $l^{2}$, and do not double the $\\frac{\\hbar^{2}}{2m}$ already given.`,
    `半径 $r$ 处的势垒为

$$V_{\\text{cent}}(r) = \\frac{\\hbar^{2}}{2m}\\frac{l(l + 1)}{r^{2}}。$$

它使 $l > 0$ 的粒子远离中心，所以低能时只有 $s$ 波能感受到原子核，也只有 $s$ 电子能到达原子核。在原子核的尺度上它有几 MeV，与核子的能量相当。

> **注意。** 用 $l(l + 1)$，不是 $l^{2}$；所给的 $\\frac{\\hbar^{2}}{2m}$ 不要再乘 2。`,
  ),
  barrierCases,
  ([who, l, r]) => {
    const c = who === "e" ? H2M : 20.72;
    const unit = who === "e" ? "eV" : "MeV";
    const len = who === "e" ? "nm" : "fm";
    const value = (c * l * (l + 1)) / (r * r);
    const en = who === "e" ? `an electron with $l = ${l}$` : `a neutron with $l = ${l}$ near a nucleus`;
    const zh = who === "e" ? `$l = ${l}$ 的电子` : `原子核附近 $l = ${l}$ 的中子`;
    const given =
      who === "e"
        ? "\\frac{\\hbar^{2}}{2m_e} = 0.0381\\ \\mathrm{eV \\cdot nm^{2}}"
        : "\\frac{\\hbar^{2}}{2m_n} = 20.72\\ \\mathrm{MeV \\cdot fm^{2}}";
    return {
      prompt: t(
        `How high is the centrifugal barrier felt by ${en} at $r = ${r}\\ \\mathrm{${len}}$? ($${given}$)`,
        `${zh}在 $r = ${r}\\ \\mathrm{${len}}$ 处感受到的离心势垒有多高？（$${given}$）`,
      ),
      answer: value,
      unit,
      mistakes: [
        miss((c * l * l) / (r * r), "L² = l(l + 1)ħ², not l²ħ².", "L² = l(l + 1)ħ²，不是 l²ħ²。"),
        miss((2 * c * l * (l + 1)) / (r * r), "ħ²/2m is given; do not double it.", "已给出 ħ²/2m，不要再乘 2。"),
        miss((c * l * (l + 1)) / r, "The barrier falls as 1/r²: square the radius.", "势垒按 1/r² 下降：半径要平方。"),
      ],
      reason: t(
        `$$V_{\\text{cent}} = ${c}\\times\\frac{${l}(${l + 1})}{${r}^{2}} \\approx ${qv(value, unit)}.$$`,
        `$$V_{\\text{cent}} = ${c}\\times\\frac{${l}(${l + 1})}{${r}^{2}} \\approx ${qv(value, unit)}。$$`,
      ),
      check: t(
        `Doubling $r$ would lower the barrier fourfold, to $${qv(value / 4, unit)}$. ✓`,
        `$r$ 加倍，势垒降为四分之一，即 $${qv(value / 4, unit)}$。✓`,
      ),
    };
  },
);

/** minCases are the nuclear charge Z and l of a hydrogen-like ion. */
const minCases: readonly (readonly [number, number])[] = [
  [1, 1],
  [1, 2],
  [2, 1],
  [1, 3],
  [3, 2],
  [2, 3],
  [1, 4],
  [3, 1],
  [2, 2],
  [4, 3],
  [5, 4],
  [6, 2],
];

const minKP = quantityKP(
  "bottom-of-the-effective-potential",
  t("The bottom of hydrogen's effective potential", "氢原子有效势的底部"),
  both(
    radialIntro,
    `For a hydrogen-like ion, $V = -\\frac{Zke^{2}}{r}$. The effective potential then has a minimum: setting $\\frac{dV_{\\text{eff}}}{dr} = 0$ gives

$$r_{\\min} = \\frac{l(l + 1)a_0}{Z}, \\qquad V_{\\min} = -\\frac{13.6\\ \\mathrm{eV}\\ Z^{2}}{l(l + 1)}.$$

No state with angular momentum $l$ can lie below $V_{\\min}$: kinetic energy in $u''$ only adds. The lowest such state, $n = l + 1$, has $E = -\\frac{13.6\\ \\mathrm{eV}\\ Z^{2}}{(l + 1)^{2}}$, just above it.

> **Watch out.** The minimum has $l(l + 1)$ in the denominator; $(l + 1)^{2}$ gives the energy of the lowest state, which lies higher.`,
    `对类氢离子，$V = -\\frac{Zke^{2}}{r}$。此时有效势有一个极小值：令 $\\frac{dV_{\\text{eff}}}{dr} = 0$，得

$$r_{\\min} = \\frac{l(l + 1)a_0}{Z}, \\qquad V_{\\min} = -\\frac{13.6\\ \\mathrm{eV}\\ Z^{2}}{l(l + 1)}。$$

角动量为 $l$ 的态都不能低于 $V_{\\min}$：$u''$ 中的动能只会增加能量。最低的这种态 $n = l + 1$ 的能量为 $E = -\\frac{13.6\\ \\mathrm{eV}\\ Z^{2}}{(l + 1)^{2}}$，恰在它上方。

> **注意。** 极小值的分母是 $l(l + 1)$；$(l + 1)^{2}$ 给出的是最低态的能量，它更高。`,
  ),
  minCases,
  ([Z, l]) => {
    const value = (-RY * Z * Z) / (l * (l + 1));
    const lowest = (-RY * Z * Z) / (l + 1) ** 2;
    const who = Z === 1 ? t("a hydrogen atom", "氢原子") : t(`a hydrogen-like ion with $Z = ${Z}$`, `$Z = ${Z}$ 的类氢离子`);
    return {
      prompt: t(
        `For an electron with $l = ${l}$ in ${who.en}, what is the lowest value of the effective potential $V_{\\text{eff}}(r) = -\\frac{Zke^{2}}{r} + \\frac{\\hbar^{2}}{2m_e}\\frac{l(l + 1)}{r^{2}}$? ($\\frac{\\hbar^{2}}{2m_ea_0^{2}} = 13.6\\ \\mathrm{eV}$, $\\frac{ke^{2}}{a_0} = 27.2\\ \\mathrm{eV}$)`,
        `${who["zh-CN"]}中 $l = ${l}$ 的电子，其有效势 $V_{\\text{eff}}(r) = -\\frac{Zke^{2}}{r} + \\frac{\\hbar^{2}}{2m_e}\\frac{l(l + 1)}{r^{2}}$ 的最低值是多少？（$\\frac{\\hbar^{2}}{2m_ea_0^{2}} = 13.6\\ \\mathrm{eV}$，$\\frac{ke^{2}}{a_0} = 27.2\\ \\mathrm{eV}$）`,
      ),
      answer: value,
      unit: "eV",
      mistakes: [
        miss(
          lowest,
          "That is the energy of the lowest state n = l + 1, which lies above the minimum.",
          "那是最低态 n = l + 1 的能量，它在极小值之上。",
        ),
        miss((-RY * Z * Z) / (l * l), "The barrier uses l(l + 1), not l².", "势垒用 l(l + 1)，不是 l²。"),
        miss(
          (-2 * RY * Z * Z) / (l * (l + 1)),
          "At the minimum the barrier cancels half the Coulomb term: V_min = −13.6 Z²/l(l + 1).",
          "在极小处势垒抵消了库仑项的一半：V_min = −13.6 Z²/l(l + 1)。",
        ),
      ],
      reason: t(
        `In units of $a_0$, $V_{\\text{eff}} = 13.6\\ \\mathrm{eV}\\left[-\\frac{2Z}{\\rho} + \\frac{l(l + 1)}{\\rho^{2}}\\right]$ with $\\rho = r/a_0$; its minimum is at $\\rho = \\frac{l(l + 1)}{Z} = ${sh((l * (l + 1)) / Z)}$, where

$$V_{\\min} = -\\frac{13.6 \\times ${Z * Z}}{${l * (l + 1)}} \\approx ${qv(value, "eV")}.$$`,
        `以 $a_0$ 为单位，$V_{\\text{eff}} = 13.6\\ \\mathrm{eV}\\left[-\\frac{2Z}{\\rho} + \\frac{l(l + 1)}{\\rho^{2}}\\right]$，$\\rho = r/a_0$；极小值在 $\\rho = \\frac{l(l + 1)}{Z} = ${sh((l * (l + 1)) / Z)}$ 处，

$$V_{\\min} = -\\frac{13.6 \\times ${Z * Z}}{${l * (l + 1)}} \\approx ${qv(value, "eV")}。$$`,
      ),
      check: t(
        `The lowest state with this $l$, $n = ${l + 1}$, has $E = ${qv(lowest, "eV")}$, just above $V_{\\min}$, as it must be. ✓`,
        `这个 $l$ 的最低态 $n = ${l + 1}$ 的能量为 $E = ${qv(lowest, "eV")}$，恰在 $V_{\\min}$ 之上，理应如此。✓`,
      ),
    };
  },
);

/** turnCases are n, l and Z of a hydrogen-like state. */
const turnCases: readonly (readonly [number, number, number])[] = [
  [1, 0, 1],
  [2, 0, 1],
  [2, 1, 1],
  [3, 2, 1],
  [3, 0, 1],
  [3, 1, 1],
  [4, 3, 1],
  [4, 1, 1],
  [2, 1, 2],
  [1, 0, 2],
  [5, 2, 1],
  [3, 2, 3],
];

const turnKP = quantityKP(
  "outer-turning-point-of-a-hydrogen-state",
  t("The outer turning point of a hydrogen state", "氢原子态的外转折点"),
  both(
    radialIntro,
    `Where $V_{\\text{eff}}(r) = E$, the classical radial motion would turn back. With $E_n = -\\frac{13.6\\ \\mathrm{eV}\\ Z^{2}}{n^{2}}$ and $\\rho = \\frac{Zr}{a_0}$, the condition $-\\frac{1}{n^{2}} = -\\frac{2}{\\rho} + \\frac{l(l + 1)}{\\rho^{2}}$ has the two roots

$$r_{\\pm} = \\frac{n^{2}a_0}{Z}\\left(1 \\pm \\sqrt{1 - \\frac{l(l + 1)}{n^{2}}}\\right).$$

The wave function oscillates between them and decays beyond $r_+$. For an $s$ state the inner point is the nucleus and the outer one is $\\frac{2n^{2}a_0}{Z}$; the larger $l$, the closer the two come, towards a circular orbit.

> **Watch out.** The outer turning point is not the Bohr radius $n^{2}a_0$; it lies further out, by up to a factor 2.`,
    `在 $V_{\\text{eff}}(r) = E$ 处，经典的径向运动会折返。取 $E_n = -\\frac{13.6\\ \\mathrm{eV}\\ Z^{2}}{n^{2}}$，$\\rho = \\frac{Zr}{a_0}$，条件 $-\\frac{1}{n^{2}} = -\\frac{2}{\\rho} + \\frac{l(l + 1)}{\\rho^{2}}$ 有两个根

$$r_{\\pm} = \\frac{n^{2}a_0}{Z}\\left(1 \\pm \\sqrt{1 - \\frac{l(l + 1)}{n^{2}}}\\right)。$$

波函数在两者之间振荡，在 $r_+$ 之外衰减。对 $s$ 态，内转折点就是原子核，外转折点为 $\\frac{2n^{2}a_0}{Z}$；$l$ 越大，两点越靠近，趋于圆轨道。

> **注意。** 外转折点不是玻尔半径 $n^{2}a_0$；它更远，最多远一倍。`,
  ),
  turnCases,
  ([n, l, Z]) => {
    const root = Math.sqrt(1 - (l * (l + 1)) / (n * n));
    const value = ((n * n * A0) / Z) * (1 + root);
    const inner = ((n * n * A0) / Z) * (1 - root);
    const ion = Z === 1 ? t("hydrogen", "氢原子") : t(`a hydrogen-like ion with $Z = ${Z}$`, `$Z = ${Z}$ 的类氢离子`);
    return {
      prompt: t(
        `At what radius is the outer classical turning point of the state $n = ${n}$, $l = ${l}$ of ${ion.en}? ($a_0 = 0.0529\\ \\mathrm{nm}$)`,
        `${ion["zh-CN"]}的 $n = ${n}$、$l = ${l}$ 态，其经典外转折点在多大的半径处？（$a_0 = 0.0529\\ \\mathrm{nm}$）`,
      ),
      answer: value,
      unit: "nm",
      mistakes: [
        miss((n * n * A0) / Z, "That is the Bohr radius n²a₀/Z; the turning point lies further out.", "那是玻尔半径 n²a₀/Z；转折点更远。"),
        miss(
          (2 * n * n * A0) / Z,
          "2n²a₀/Z holds only for l = 0; the barrier pulls the point in.",
          "2n²a₀/Z 只对 l = 0 成立；势垒使转折点内移。",
        ),
        miss(l > 0 ? inner : Number.NaN, "That is the inner turning point; take the + sign.", "那是内转折点；取 + 号。"),
      ],
      reason: t(
        `$$r_+ = \\frac{${n * n} \\times 0.0529}{${Z}}\\left(1 + \\sqrt{1 - \\frac{${l * (l + 1)}}{${n * n}}}\\right) = ${sh((n * n * A0) / Z)} \\times ${sh(1 + root)} \\approx ${qv(value, "nm")}.$$`,
        `$$r_+ = \\frac{${n * n} \\times 0.0529}{${Z}}\\left(1 + \\sqrt{1 - \\frac{${l * (l + 1)}}{${n * n}}}\\right) = ${sh((n * n * A0) / Z)} \\times ${sh(1 + root)} \\approx ${qv(value, "nm")}。$$`,
      ),
      check: t(
        `The two turning points add to $\\frac{2n^{2}a_0}{Z} = ${qv((2 * n * n * A0) / Z, "nm")}$, the major axis of the matching Kepler ellipse; the inner one is at $${qv(inner, "nm")}$. ✓`,
        `两个转折点之和为 $\\frac{2n^{2}a_0}{Z} = ${qv((2 * n * n * A0) / Z, "nm")}$，即相应开普勒椭圆的长轴；内转折点在 $${qv(inner, "nm")}$。✓`,
      ),
    };
  },
);

/** radialEquationAndEffectivePotential teaches the radial equation: the centrifugal barrier, the effective potential of hydrogen and its turning points. */
export const radialEquationAndEffectivePotential: TopicDef = {
  id: "radial-equation-and-effective-potential",
  title: t("The Radial Equation and the Effective Potential", "径向方程与有效势"),
  summary: t(
    "Reduce a central-force problem to u = rR in the effective potential V + ħ²l(l + 1)/2mr²: find the centrifugal barrier, the bottom −13.6 eV Z²/l(l + 1) of hydrogen's effective potential and the turning points of its states.",
    "把中心力问题化为有效势 V + ħ²l(l + 1)/2mr² 中的 u = rR：求离心势垒、氢原子有效势的底部 −13.6 eV Z²/l(l + 1)，以及它的态的转折点。",
  ),
  strand: "modern",
  prerequisites: ["hydrogen-radial-wave-functions"],
  encompasses: [],
  intro: t(
    `A particle moving in three dimensions around a centre behaves, in its distance from the centre, like a particle in one dimension. The price is an extra potential, the centrifugal barrier, that grows with angular momentum.

That one-dimensional picture explains much: why states of high $l$ avoid the nucleus, why their energies have a floor, and where each wave function turns from oscillating to decaying.

In this lesson you compute the barrier, the bottom of hydrogen's effective potential and the turning points of its states.`,
    `绕中心在三维中运动的粒子，就其到中心的距离而言，表现得像一维中的粒子。代价是多出一个随角动量增大的势：离心势垒。

这个一维图像解释了许多事：为什么高 $l$ 的态避开原子核，为什么它们的能量有下限，以及每个波函数从振荡转为衰减的位置。

这节课计算离心势垒、氢原子有效势的底部，以及它的态的转折点。`,
  ),
  knowledgePoints: [barrierKP, minKP, turnKP],
};

// The finite spherical well and the deuteron

const deuteronIntro = t(
  `For $l = 0$ the radial equation for $u = rR$ is exactly the one-dimensional Schrödinger equation, with the extra condition $u(0) = 0$. In a spherical well, $V = -V_0$ for $r < R$ and $0$ outside, a bound state has

$$u = A\\sin kr \\ (r < R), \\qquad u = A\\sin kR\\; e^{-\\kappa(r - R)} \\ (r > R), \\qquad k\\cot kR = -\\kappa,$$

with $k = \\frac{\\sqrt{2\\mu(V_0 - B)}}{\\hbar}$ and $\\kappa = \\frac{\\sqrt{2\\mu B}}{\\hbar}$ for binding energy $B$. These are the **odd** states of a one-dimensional well of half-width $R$, so a three-dimensional well binds only if it is strong enough: $z_0 = \\frac{R}{\\hbar}\\sqrt{2\\mu V_0} > \\frac{\\pi}{2}$.

The **deuteron**, a neutron and a proton bound by $B = 2.224\\ \\mathrm{MeV}$, is the classic case; its reduced mass is $\\mu = \\frac{m_N}{2}$, so $\\frac{\\hbar^{2}}{2\\mu} = \\frac{\\hbar^{2}}{m_N} = 41.44\\ \\mathrm{MeV \\cdot fm^{2}}$.`,
  `对 $l = 0$，$u = rR$ 的径向方程恰好就是一维薛定谔方程，外加条件 $u(0) = 0$。在球形势阱中，$r < R$ 时 $V = -V_0$，阱外为 $0$，束缚态为

$$u = A\\sin kr \\ (r < R), \\qquad u = A\\sin kR\\; e^{-\\kappa(r - R)} \\ (r > R), \\qquad k\\cot kR = -\\kappa，$$

结合能为 $B$ 时 $k = \\frac{\\sqrt{2\\mu(V_0 - B)}}{\\hbar}$，$\\kappa = \\frac{\\sqrt{2\\mu B}}{\\hbar}$。这些正是半宽为 $R$ 的一维势阱的**奇**态，所以三维势阱只有足够强才能束缚粒子：$z_0 = \\frac{R}{\\hbar}\\sqrt{2\\mu V_0} > \\frac{\\pi}{2}$。

**氘核**——由 $B = 2.224\\ \\mathrm{MeV}$ 束缚的一个中子和一个质子——是经典的例子；它的约化质量为 $\\mu = \\frac{m_N}{2}$，所以 $\\frac{\\hbar^{2}}{2\\mu} = \\frac{\\hbar^{2}}{m_N} = 41.44\\ \\mathrm{MeV \\cdot fm^{2}}$。`,
);

/** depthCases are the pair (a neutron and a proton, an electron, or a neutron and a heavy nucleus) and the well's radius in fm or nm. */
const depthCases: readonly (readonly ["np" | "e" | "nA", number])[] = [
  ["np", 1.5],
  ["np", 2],
  ["np", 2.5],
  ["np", 1.8],
  ["np", 3],
  ["e", 0.5],
  ["e", 1],
  ["e", 0.3],
  ["e", 2],
  ["nA", 5],
  ["nA", 6],
  ["nA", 7],
];

const leastDepthKP = quantityKP(
  "least-depth-to-bind-in-three-dimensions",
  t("The least depth to bind in three dimensions", "三维中束缚所需的最小深度"),
  both(
    deuteronIntro,
    `The first odd state appears when $z_0 = \\frac{\\pi}{2}$, so the least depth is

$$V_{0,\\min} = \\frac{\\pi^{2}}{4}\\,\\frac{\\hbar^{2}}{2\\mu R^{2}}.$$

Unlike a one-dimensional well, which binds however shallow it is, a three-dimensional well can be too weak to hold anything. The nuclear force between a neutron and a proton is only just strong enough: the deuteron has a single, barely bound state, and two neutrons have none.

> **Watch out.** The threshold is $z_0 = \\frac{\\pi}{2}$, not $\\pi$; and use the reduced mass, $\\frac{\\hbar^{2}}{2\\mu} = \\frac{\\hbar^{2}}{m_N}$ for two nucleons.`,
    `第一个奇态在 $z_0 = \\frac{\\pi}{2}$ 时出现，所以最小深度为

$$V_{0,\\min} = \\frac{\\pi^{2}}{4}\\,\\frac{\\hbar^{2}}{2\\mu R^{2}}。$$

一维势阱无论多浅都能束缚粒子，三维势阱则可能弱得什么也束缚不住。中子和质子之间的核力恰好够强：氘核只有一个勉强束缚的态，两个中子则一个也没有。

> **注意。** 阈值是 $z_0 = \\frac{\\pi}{2}$，不是 $\\pi$；要用约化质量，两个核子的 $\\frac{\\hbar^{2}}{2\\mu} = \\frac{\\hbar^{2}}{m_N}$。`,
  ),
  depthCases,
  ([pair, R]) => {
    const c = pair === "np" ? HM_NP : pair === "e" ? H2M : 20.72;
    const unit = pair === "e" ? "eV" : "MeV";
    const len = pair === "e" ? "nm" : "fm";
    const value = ((Math.PI * Math.PI) / 4) * (c / (R * R));
    const who =
      pair === "np"
        ? t(
            `a neutron and a proton (take $\\frac{\\hbar^{2}}{2m_N} = 20.72\\ \\mathrm{MeV \\cdot fm^{2}}$)`,
            `一个中子和一个质子（取 $\\frac{\\hbar^{2}}{2m_N} = 20.72\\ \\mathrm{MeV \\cdot fm^{2}}$）`,
          )
        : pair === "e"
          ? t(
              `an electron in a spherical quantum dot ($\\frac{\\hbar^{2}}{2m_e} = 0.0381\\ \\mathrm{eV \\cdot nm^{2}}$)`,
              `球形量子点中的电子（$\\frac{\\hbar^{2}}{2m_e} = 0.0381\\ \\mathrm{eV \\cdot nm^{2}}$）`,
            )
          : t(
              `a neutron and a heavy nucleus, with $\\mu \\approx m_n$ ($\\frac{\\hbar^{2}}{2m_n} = 20.72\\ \\mathrm{MeV \\cdot fm^{2}}$)`,
              `一个中子和一个重核，$\\mu \\approx m_n$（$\\frac{\\hbar^{2}}{2m_n} = 20.72\\ \\mathrm{MeV \\cdot fm^{2}}$）`,
            );
    return {
      prompt: t(
        `A spherical square well of radius $${R}\\ \\mathrm{${len}}$ acts between ${who.en}. How deep must it be to hold a bound state at all?`,
        `${who["zh-CN"]}之间作用着半径为 $${R}\\ \\mathrm{${len}}$ 的球形方势阱。它至少要多深才能有束缚态？`,
      ),
      answer: value,
      unit,
      mistakes: [
        miss(Math.PI * Math.PI * (c / (R * R)), "The first state appears at z₀ = π/2, not π.", "第一个态在 z₀ = π/2 时出现，不是 π。"),
        ...(pair === "np"
          ? [
              miss(
                value / 2,
                "Use the reduced mass m_N/2: ħ²/2μ = ħ²/m_N = 41.44 MeV·fm².",
                "要用约化质量 m_N/2：ħ²/2μ = ħ²/m_N = 41.44 MeV·fm²。",
              ),
            ]
          : [miss(value * 2, "ħ²/2m is given; do not double it.", "已给出 ħ²/2m，不要再乘 2。")]),
        miss((Math.PI / 2) * (c / (R * R)), "Square z₀: V₀ = (π/2)² ħ²/2μR².", "z₀ 要平方：V₀ = (π/2)² ħ²/2μR²。"),
      ],
      reason: t(
        `Here $\\frac{\\hbar^{2}}{2\\mu} = ${c}\\ \\mathrm{${unit} \\cdot ${len}^{2}}$. Setting $z_0 = \\frac{\\pi}{2}$:

$$V_{0,\\min} = \\frac{\\pi^{2}}{4} \\times \\frac{${c}}{${R}^{2}} \\approx ${qv(value, unit)}.$$`,
        `这里 $\\frac{\\hbar^{2}}{2\\mu} = ${c}\\ \\mathrm{${unit} \\cdot ${len}^{2}}$。令 $z_0 = \\frac{\\pi}{2}$：

$$V_{0,\\min} = \\frac{\\pi^{2}}{4} \\times \\frac{${c}}{${R}^{2}} \\approx ${qv(value, unit)}。$$`,
      ),
      check: t(
        `At this depth the state sits at $E = 0$, with $kR = \\frac{\\pi}{2}$: the wave function reaches its crest at the wall and goes on flat outside. A deeper well binds it. ✓`,
        `在这个深度，态正处于 $E = 0$，$kR = \\frac{\\pi}{2}$：波函数在阱壁处达到波峰，阱外保持平直。更深的势阱才能束缚它。✓`,
      ),
    };
  },
);

/** Halo is a weakly bound pair: its names, the mass number of the core (1 for the deuteron's proton) and the binding energy in MeV. */
type Halo = readonly [string, string, number, number];

/** haloCases are the deuteron, real one-neutron halo nuclei and neutron–proton pairs with other binding energies. */
const haloCases: readonly Halo[] = [
  ["the deuteron", "氘核", 1, 2.224],
  ["$^{11}\\mathrm{Be}$, a neutron bound to $^{10}\\mathrm{Be}$", "$^{11}\\mathrm{Be}$，一个中子束缚于 $^{10}\\mathrm{Be}$", 10, 0.502],
  ["$^{15}\\mathrm{C}$, a neutron bound to $^{14}\\mathrm{C}$", "$^{15}\\mathrm{C}$，一个中子束缚于 $^{14}\\mathrm{C}$", 14, 1.218],
  ["$^{19}\\mathrm{C}$, a neutron bound to $^{18}\\mathrm{C}$", "$^{19}\\mathrm{C}$，一个中子束缚于 $^{18}\\mathrm{C}$", 18, 0.58],
  ["a neutron–proton pair", "一对中子–质子", 1, 0.5],
  ["a neutron–proton pair", "一对中子–质子", 1, 1],
  ["a neutron–proton pair", "一对中子–质子", 1, 1.5],
  ["a neutron–proton pair", "一对中子–质子", 1, 3],
  ["a neutron–proton pair", "一对中子–质子", 1, 4],
  ["a neutron–proton pair", "一对中子–质子", 1, 6],
  ["a neutron–proton pair", "一对中子–质子", 1, 8],
  ["a neutron–proton pair", "一对中子–质子", 1, 0.25],
];

const sizeKP = quantityKP(
  "size-of-a-weakly-bound-pair",
  t("The size of a weakly bound pair", "弱束缚粒子对的尺度"),
  both(
    deuteronIntro,
    `Outside the range of the force the wave function is $u \\propto e^{-\\kappa r}$, whatever the force's shape, so a weakly bound pair spreads out over

$$\\frac{1}{\\kappa} = \\frac{\\hbar}{\\sqrt{2\\mu B}} = \\sqrt{\\frac{\\hbar^{2}/2\\mu}{B}}.$$

For the deuteron this is $4.3\\ \\mathrm{fm}$, twice the range of the nuclear force: the neutron and the proton spend most of their time outside each other's reach. **Halo nuclei** such as $^{11}\\mathrm{Be}$ have a last neutron bound so weakly that it orbits far outside the core.

> **Watch out.** Use the reduced mass $\\mu = \\frac{m_n M}{m_n + M}$: for a core of mass number $A_c$, $\\frac{\\hbar^{2}}{2\\mu} = 20.72\\ \\mathrm{MeV \\cdot fm^{2}} \\times \\frac{A_c + 1}{A_c}$, which is $41.44\\ \\mathrm{MeV \\cdot fm^{2}}$ for the deuteron.`,
    `在力程之外，无论力的形状如何，波函数都是 $u \\propto e^{-\\kappa r}$，所以弱束缚的粒子对铺展在

$$\\frac{1}{\\kappa} = \\frac{\\hbar}{\\sqrt{2\\mu B}} = \\sqrt{\\frac{\\hbar^{2}/2\\mu}{B}}$$

的范围上。对氘核这是 $4.3\\ \\mathrm{fm}$，为核力力程的两倍：中子和质子大部分时间都在彼此的力程之外。$^{11}\\mathrm{Be}$ 这样的**晕核**，其最后一个中子束缚得极弱，绕着核心在很远处运动。

> **注意。** 要用约化质量 $\\mu = \\frac{m_n M}{m_n + M}$：对质量数为 $A_c$ 的核心，$\\frac{\\hbar^{2}}{2\\mu} = 20.72\\ \\mathrm{MeV \\cdot fm^{2}} \\times \\frac{A_c + 1}{A_c}$，对氘核为 $41.44\\ \\mathrm{MeV \\cdot fm^{2}}$。`,
  ),
  haloCases,
  ([en, zh, A, B]) => {
    const c = (20.72 * (A + 1)) / A;
    const value = Math.sqrt(c / B);
    return {
      prompt: t(
        `Take the binding energy of ${en} as $${B}\\ \\mathrm{MeV}$, in an $s$ state. Over what distance $\\frac{1}{\\kappa}$ does the wave function of the relative motion fall by a factor $e$ outside the force's range? ($\\frac{\\hbar^{2}}{2m_n} = 20.72\\ \\mathrm{MeV \\cdot fm^{2}}$, nucleon masses equal)`,
        `取${zh}的结合能为 $${B}\\ \\mathrm{MeV}$，处于 $s$ 态。在力程之外，相对运动的波函数在多长的距离 $\\frac{1}{\\kappa}$ 上衰减为原来的 $1/e$？（$\\frac{\\hbar^{2}}{2m_n} = 20.72\\ \\mathrm{MeV \\cdot fm^{2}}$，核子质量相同）`,
      ),
      answer: value,
      unit: "fm",
      mistakes: [
        miss(
          Math.sqrt(20.72 / B),
          "Use the reduced mass: ħ²/2μ = 20.72 × (A_c + 1)/A_c MeV·fm².",
          "要用约化质量：ħ²/2μ = 20.72 × (A_c + 1)/A_c MeV·fm²。",
        ),
        miss(
          value / 2,
          "1/2κ is the decay length of the probability |u|²; the wave function falls over 1/κ.",
          "1/2κ 是概率 |u|² 的衰减长度；波函数的衰减长度是 1/κ。",
        ),
        miss(c / B, "Take the square root: 1/κ = √((ħ²/2μ)/B).", "要开平方：1/κ = √((ħ²/2μ)/B)。"),
      ],
      reason: t(
        `$\\frac{\\hbar^{2}}{2\\mu} = 20.72 \\times \\frac{${A + 1}}{${A}} \\approx ${sh(c, 4)}\\ \\mathrm{MeV \\cdot fm^{2}}$, so

$$\\frac{1}{\\kappa} = \\sqrt{\\frac{${sh(c, 4)}}{${B}}} \\approx ${qv(value, "fm")}.$$`,
        `$\\frac{\\hbar^{2}}{2\\mu} = 20.72 \\times \\frac{${A + 1}}{${A}} \\approx ${sh(c, 4)}\\ \\mathrm{MeV \\cdot fm^{2}}$，所以

$$\\frac{1}{\\kappa} = \\sqrt{\\frac{${sh(c, 4)}}{${B}}} \\approx ${qv(value, "fm")}。$$`,
      ),
      check: t(
        `The weaker the binding, the larger the pair: $\\frac{1}{\\kappa} \\propto B^{-1/2}$. The range of the nuclear force is about $2\\ \\mathrm{fm}$, so this pair reaches ${value > 2 ? "well beyond" : "about as far as"} it. ✓`,
        `束缚越弱，粒子对越大：$\\frac{1}{\\kappa} \\propto B^{-1/2}$。核力的力程约为 $2\\ \\mathrm{fm}$，所以这对粒子伸展到${value > 2 ? "远在力程之外" : "大约力程那么远"}。✓`,
      ),
    };
  },
);

/** outsideCases are the well's radius in fm and the neutron–proton binding energy in MeV. */
const outsideCases: readonly (readonly [number, number])[] = [
  [2, 2.224],
  [1.5, 2.224],
  [2.5, 2.224],
  [1.8, 2.224],
  [2.2, 2.224],
  [3, 2.224],
  [2, 1],
  [2, 4],
  [1.5, 6],
  [2.5, 0.8],
  [2, 0.5],
  [3, 5],
];

/** wellDepth is the depth in MeV of a neutron–proton square well of radius R fm that binds by B MeV, from k cot kR = −κ. */
const wellDepth = (R: number, B: number): number => {
  const kr = R * Math.sqrt(B / HM_NP);
  let lo = Math.PI / 2;
  let hi = Math.PI;
  for (let i = 0; i < 80; i++) {
    const x = (lo + hi) / 2;
    if (x * Math.cos(x) + kr * Math.sin(x) > 0) lo = x;
    else hi = x;
  }
  const x = (lo + hi) / 2;
  return B + HM_NP * (x / R) ** 2;
};

const outsideKP = quantityKP(
  "probability-outside-the-range-of-the-force",
  t("The probability outside the range of the force", "力程之外的概率"),
  both(
    deuteronIntro,
    `With $u = A\\sin kr$ inside and $A\\sin kR\\,e^{-\\kappa(r - R)}$ outside, the two parts of the normalization integral are

$$\\int_0^{R}\\sin^{2}kr\\,dr = \\frac{R}{2} - \\frac{\\sin 2kR}{4k}, \\qquad \\int_R^{\\infty}\\sin^{2}kR\\,e^{-2\\kappa(r - R)}\\,dr = \\frac{\\sin^{2}kR}{2\\kappa},$$

and the probability of finding the pair farther apart than $R$ is the second over their sum. For the deuteron it is about two thirds: the pair is held together by a force it mostly does not feel.

> **Watch out.** The outside part is not $e^{-2\\kappa R}$: that would be the answer for a force of zero range, with the whole wave function an exponential from $r = 0$.`,
    `阱内 $u = A\\sin kr$，阱外 $u = A\\sin kR\\,e^{-\\kappa(r - R)}$，归一化积分的两部分为

$$\\int_0^{R}\\sin^{2}kr\\,dr = \\frac{R}{2} - \\frac{\\sin 2kR}{4k}, \\qquad \\int_R^{\\infty}\\sin^{2}kR\\,e^{-2\\kappa(r - R)}\\,dr = \\frac{\\sin^{2}kR}{2\\kappa}，$$

两粒子相距大于 $R$ 的概率是第二部分除以两者之和。对氘核它约为三分之二：这对粒子靠一种它大部分时间感受不到的力结合在一起。

> **注意。** 阱外部分不是 $e^{-2\\kappa R}$：那是力程为零、整个波函数从 $r = 0$ 起就是指数时的答案。`,
  ),
  outsideCases,
  ([R, B]) => {
    const V = Number(wellDepth(R, B).toPrecision(3));
    const k = Math.sqrt((V - B) / HM_NP);
    const kappa = Math.sqrt(B / HM_NP);
    const x = k * R;
    const inside = R / 2 - Math.sin(2 * x) / (4 * k);
    const outside = Math.sin(x) ** 2 / (2 * kappa);
    const value = outside / (inside + outside);
    const pair = B === 2.224 ? t("the deuteron", "氘核") : t("a neutron–proton pair", "一对中子–质子");
    return {
      prompt: t(
        `Model ${pair.en}, bound by $${B}\\ \\mathrm{MeV}$, as an $s$ state in a square well of radius $${R}\\ \\mathrm{fm}$ and depth $${V}\\ \\mathrm{MeV}$. What is the probability that the neutron and the proton are farther apart than $${R}\\ \\mathrm{fm}$? ($\\frac{\\hbar^{2}}{2\\mu} = 41.44\\ \\mathrm{MeV \\cdot fm^{2}}$)`,
        `把由 $${B}\\ \\mathrm{MeV}$ 束缚的${pair["zh-CN"]}看作半径 $${R}\\ \\mathrm{fm}$、深 $${V}\\ \\mathrm{MeV}$ 的方势阱中的 $s$ 态。中子和质子相距大于 $${R}\\ \\mathrm{fm}$ 的概率是多少？（$\\frac{\\hbar^{2}}{2\\mu} = 41.44\\ \\mathrm{MeV \\cdot fm^{2}}$）`,
      ),
      answer: value,
      unit: "",
      mistakes: [
        miss(
          Math.exp(-2 * kappa * R),
          "e^(−2κR) holds only for a force of zero range; the inside part has a sine.",
          "e^(−2κR) 只对零力程成立；阱内部分是正弦。",
        ),
        miss(1 - value, "That is the probability inside the well.", "那是在阱内的概率。"),
        miss(outside / inside, "Divide the outside part by the total, not by the inside part.", "阱外部分要除以总和，而不是除以阱内部分。"),
      ],
      reason: t(
        `$k = \\sqrt{\\frac{${V} - ${B}}{41.44}} \\approx ${sh(k)}\\ \\mathrm{fm^{-1}}$, so $kR \\approx ${sh(x)}$, and $\\kappa = \\sqrt{\\frac{${B}}{41.44}} \\approx ${sh(kappa)}\\ \\mathrm{fm^{-1}}$. Inside: $\\frac{${R}}{2} - \\frac{\\sin ${sh(2 * x)}}{4 \\times ${sh(k)}} \\approx ${sh(inside)}\\ \\mathrm{fm}$; outside: $\\frac{\\sin^{2}${sh(x)}}{2 \\times ${sh(kappa)}} \\approx ${sh(outside)}\\ \\mathrm{fm}$.

$$P_{\\text{out}} = \\frac{${sh(outside)}}{${sh(inside)} + ${sh(outside)}} \\approx ${sh(value)}.$$`,
        `$k = \\sqrt{\\frac{${V} - ${B}}{41.44}} \\approx ${sh(k)}\\ \\mathrm{fm^{-1}}$，所以 $kR \\approx ${sh(x)}$；$\\kappa = \\sqrt{\\frac{${B}}{41.44}} \\approx ${sh(kappa)}\\ \\mathrm{fm^{-1}}$。阱内：$\\frac{${R}}{2} - \\frac{\\sin ${sh(2 * x)}}{4 \\times ${sh(k)}} \\approx ${sh(inside)}\\ \\mathrm{fm}$；阱外：$\\frac{\\sin^{2}${sh(x)}}{2 \\times ${sh(kappa)}} \\approx ${sh(outside)}\\ \\mathrm{fm}$。

$$P_{\\text{out}} = \\frac{${sh(outside)}}{${sh(inside)} + ${sh(outside)}} \\approx ${sh(value)}。$$`,
      ),
      check: t(
        `$kR$ lies between $\\frac{\\pi}{2}$ and $\\pi$, as the single bound state needs, and $k\\cot kR \\approx ${sh(k / Math.tan(x))} \\approx -\\kappa$. ✓`,
        `$kR$ 在 $\\frac{\\pi}{2}$ 与 $\\pi$ 之间，正是唯一束缚态所需；$k\\cot kR \\approx ${sh(k / Math.tan(x))} \\approx -\\kappa$。✓`,
      ),
    };
  },
);

/** finiteSphericalWellAndTheDeuteron teaches s states in a spherical well: the least depth to bind, the size of a weakly bound pair and the deuteron. */
export const finiteSphericalWellAndTheDeuteron: TopicDef = {
  id: "finite-spherical-well-and-the-deuteron",
  title: t("The Finite Spherical Well and the Deuteron", "有限深球形势阱与氘核"),
  summary: t(
    "Treat s states in a spherical well as the odd states of a one-dimensional well: find the least depth (π²/4)ħ²/2μR² that binds, the size 1/κ = ħ/√(2μB) of a weakly bound pair, and how often the deuteron's nucleons lie outside the force's range.",
    "把球形势阱中的 s 态看作一维势阱的奇态：求能束缚粒子的最小深度 (π²/4)ħ²/2μR²、弱束缚粒子对的尺度 1/κ = ħ/√(2μB)，以及氘核的核子多常处在力程之外。",
  ),
  strand: "modern",
  prerequisites: ["bound-states-of-a-finite-square-well", "schrodinger-equation-in-three-dimensions"],
  encompasses: [],
  intro: t(
    `The simplest nucleus with more than one nucleon is the deuteron: one neutron, one proton, and a single bound state, barely bound. A square well in three dimensions models it well.

The model teaches something no one-dimensional well can: in three dimensions a well must be strong enough to bind at all. And a weakly bound state spreads far beyond the well, so that the particles spend most of their time where the force does not reach.

In this lesson you find the least depth that binds, the size of weakly bound pairs from the deuteron to halo nuclei, and the deuteron's probability outside the well.`,
    `多于一个核子的最简单的原子核是氘核：一个中子、一个质子，只有一个勉强束缚的态。三维方势阱是它的一个好模型。

这个模型说明了一维势阱说明不了的事：在三维中，势阱必须足够强才能束缚粒子。而弱束缚的态远远铺展到势阱之外，粒子大部分时间待在力达不到的地方。

这节课求能束缚粒子的最小深度、从氘核到晕核等弱束缚粒子对的尺度，以及氘核处在阱外的概率。`,
  ),
  knowledgePoints: [leastDepthKP, sizeKP, outsideKP],
};

// Moments of hydrogen's radius

const momentIntro = t(
  `The radial wave functions of a hydrogen-like ion give closed forms for the averages of powers of $r$, with $a = \\frac{a_0}{Z}$:

$$\\langle r\\rangle = \\frac{a}{2}\\left[3n^{2} - l(l + 1)\\right], \\qquad \\langle r^{2}\\rangle = \\frac{a^{2}n^{2}}{2}\\left[5n^{2} + 1 - 3l(l + 1)\\right],$$

$$\\left\\langle\\frac{1}{r^{2}}\\right\\rangle = \\frac{1}{n^{3}\\left(l + \\tfrac12\\right)a^{2}}, \\qquad \\left\\langle\\frac{1}{r^{3}}\\right\\rangle = \\frac{1}{n^{3}l\\left(l + \\tfrac12\\right)(l + 1)a^{3}} \\quad (l > 0).$$

Inverse powers are weighted towards small $r$ and depend on $l$ strongly; positive powers are weighted outwards. Here $a_0 = 0.0529\\ \\mathrm{nm}$.`,
  `类氢离子的径向波函数给出 $r$ 各次幂平均值的解析式，记 $a = \\frac{a_0}{Z}$：

$$\\langle r\\rangle = \\frac{a}{2}\\left[3n^{2} - l(l + 1)\\right], \\qquad \\langle r^{2}\\rangle = \\frac{a^{2}n^{2}}{2}\\left[5n^{2} + 1 - 3l(l + 1)\\right]，$$

$$\\left\\langle\\frac{1}{r^{2}}\\right\\rangle = \\frac{1}{n^{3}\\left(l + \\tfrac12\\right)a^{2}}, \\qquad \\left\\langle\\frac{1}{r^{3}}\\right\\rangle = \\frac{1}{n^{3}l\\left(l + \\tfrac12\\right)(l + 1)a^{3}} \\quad (l > 0)。$$

负幂偏重小 $r$，强烈依赖于 $l$；正幂偏重外侧。这里 $a_0 = 0.0529\\ \\mathrm{nm}$。`,
);

/** ionName names a hydrogen-like ion by its nuclear charge, in both locales. */
const ionName = (Z: number): Text =>
  Z === 1
    ? t("hydrogen", "氢原子")
    : Z === 2
      ? t("$\\mathrm{He^{+}}$", "$\\mathrm{He^{+}}$")
      : Z === 3
        ? t("$\\mathrm{Li^{2+}}$", "$\\mathrm{Li^{2+}}$")
        : t(`a hydrogen-like ion with $Z = ${Z}$`, `$Z = ${Z}$ 的类氢离子`);

/** letter is the spectroscopic letter of l. */
const letter = (l: number): string => "spdfghik"[l] ?? `l=${l}`;

/** spreadCases are n, l and Z. */
const spreadCases: readonly (readonly [number, number, number])[] = [
  [1, 0, 1],
  [2, 0, 1],
  [2, 1, 1],
  [3, 0, 1],
  [3, 1, 1],
  [3, 2, 1],
  [4, 3, 1],
  [1, 0, 2],
  [2, 1, 3],
  [4, 0, 1],
  [5, 4, 1],
  [2, 0, 2],
];

const spreadKP = quantityKP(
  "spread-in-the-radius-of-a-hydrogen-state",
  t("The spread in the radius of a hydrogen state", "氢原子态半径的弥散"),
  both(
    momentIntro,
    `The spread of the radius is

$$\\Delta r = \\sqrt{\\langle r^{2}\\rangle - \\langle r\\rangle^{2}}.$$

For the ground state $\\langle r\\rangle = 1.5a_0$ and $\\langle r^{2}\\rangle = 3a_0^{2}$, so $\\Delta r \\approx 0.87a_0$: the electron is spread over a range as large as the atom. States of the largest $l = n - 1$, the circular states, are relatively sharp: $\\frac{\\Delta r}{\\langle r\\rangle} \\approx \\frac{1}{\\sqrt{2n}}$, which shrinks as $n$ grows, approaching a Bohr orbit.

> **Watch out.** $\\sqrt{\\langle r^{2}\\rangle}$ is the rms radius, not the spread; subtract $\\langle r\\rangle^{2}$ first.`,
    `半径的弥散为

$$\\Delta r = \\sqrt{\\langle r^{2}\\rangle - \\langle r\\rangle^{2}}。$$

基态 $\\langle r\\rangle = 1.5a_0$，$\\langle r^{2}\\rangle = 3a_0^{2}$，所以 $\\Delta r \\approx 0.87a_0$：电子散布的范围与原子一样大。$l = n - 1$ 最大的态即圆态相对尖锐：$\\frac{\\Delta r}{\\langle r\\rangle} \\approx \\frac{1}{\\sqrt{2n}}$，随 $n$ 增大而变小，趋于玻尔轨道。

> **注意。** $\\sqrt{\\langle r^{2}\\rangle}$ 是方均根半径，不是弥散；要先减去 $\\langle r\\rangle^{2}$。`,
  ),
  spreadCases,
  ([n, l, Z]) => {
    const a = (A0 / Z) * 1000;
    const r1 = (a / 2) * (3 * n * n - l * (l + 1));
    const r2 = ((a * a * n * n) / 2) * (5 * n * n + 1 - 3 * l * (l + 1));
    const value = Math.sqrt(r2 - r1 * r1);
    const ion = ionName(Z);
    return {
      prompt: t(
        `What is the spread $\\Delta r$ of the electron's distance from the nucleus in the $${n}${letter(l)}$ state of ${ion.en}? ($a_0 = 52.9\\ \\mathrm{pm}$)`,
        `${ion["zh-CN"]}的 $${n}${letter(l)}$ 态中，电子到原子核距离的弥散 $\\Delta r$ 是多少？（$a_0 = 52.9\\ \\mathrm{pm}$）`,
      ),
      answer: value,
      unit: "pm",
      mistakes: [
        miss(Math.sqrt(r2), "√⟨r²⟩ is the rms radius; subtract ⟨r⟩² to get the spread.", "√⟨r²⟩ 是方均根半径；减去 ⟨r⟩² 才是弥散。"),
        miss(r1, "That is the mean radius, not the spread about it.", "那是平均半径，不是围绕它的弥散。"),
        miss(
          Math.sqrt(Math.max(r2 - (n * n * a) ** 2, 0)) || Number.NaN,
          "⟨r⟩ is (a/2)[3n² − l(l + 1)], not the Bohr radius n²a.",
          "⟨r⟩ 是 (a/2)[3n² − l(l + 1)]，不是玻尔半径 n²a。",
        ),
      ],
      reason: t(
        `With $a = \\frac{a_0}{${Z}} = ${sh(a)}\\ \\mathrm{pm}$: $\\langle r\\rangle = \\frac{a}{2}(${3 * n * n} - ${l * (l + 1)}) = ${sh(r1)}\\ \\mathrm{pm}$ and $\\langle r^{2}\\rangle = \\frac{a^{2}\\cdot ${n * n}}{2}(${5 * n * n + 1} - ${3 * l * (l + 1)}) \\approx ${sh(r2)}\\ \\mathrm{pm^{2}}$.

$$\\Delta r = \\sqrt{${sh(r2)} - ${sh(r1)}^{2}} \\approx ${qv(value, "pm")}.$$`,
        `$a = \\frac{a_0}{${Z}} = ${sh(a)}\\ \\mathrm{pm}$：$\\langle r\\rangle = \\frac{a}{2}(${3 * n * n} - ${l * (l + 1)}) = ${sh(r1)}\\ \\mathrm{pm}$，$\\langle r^{2}\\rangle = \\frac{a^{2}\\cdot ${n * n}}{2}(${5 * n * n + 1} - ${3 * l * (l + 1)}) \\approx ${sh(r2)}\\ \\mathrm{pm^{2}}$。

$$\\Delta r = \\sqrt{${sh(r2)} - ${sh(r1)}^{2}} \\approx ${qv(value, "pm")}。$$`,
      ),
      check: t(
        `$\\frac{\\Delta r}{\\langle r\\rangle} \\approx ${sh(value / r1)}$: ${l === n - 1 && n > 1 ? "a circular state is comparatively sharp" : "the electron is spread over a range comparable to the atom itself"}. ✓`,
        `$\\frac{\\Delta r}{\\langle r\\rangle} \\approx ${sh(value / r1)}$：${l === n - 1 && n > 1 ? "圆态相对尖锐" : "电子散布的范围与原子本身相当"}。✓`,
      ),
    };
  },
);

/** centrifugalCases are n, l ≥ 1 and Z. */
const centrifugalCases: readonly (readonly [number, number, number])[] = [
  [2, 1, 1],
  [3, 1, 1],
  [3, 2, 1],
  [4, 1, 1],
  [4, 2, 1],
  [4, 3, 1],
  [5, 4, 1],
  [2, 1, 2],
  [3, 2, 2],
  [3, 1, 3],
  [5, 2, 1],
  [6, 5, 1],
];

const centrifugalKP = quantityKP(
  "mean-centrifugal-energy-in-hydrogen",
  t("The mean centrifugal energy in hydrogen", "氢原子中的平均离心能"),
  both(
    momentIntro,
    `The kinetic energy splits into a radial part and the rotational part $\\frac{L^{2}}{2mr^{2}}$. Its mean needs $\\left\\langle\\frac{1}{r^{2}}\\right\\rangle$, and since $\\frac{\\hbar^{2}}{2m_ea_0^{2}} = 13.6\\ \\mathrm{eV}$,

$$\\left\\langle\\frac{L^{2}}{2m_er^{2}}\\right\\rangle = \\frac{l(l + 1)\\hbar^{2}}{2m_e}\\left\\langle\\frac{1}{r^{2}}\\right\\rangle = \\frac{13.6\\ \\mathrm{eV}\\ Z^{2}\\,l(l + 1)}{n^{3}\\left(l + \\frac12\\right)}.$$

It is part of the total kinetic energy $\\langle T\\rangle = \\frac{13.6\\ \\mathrm{eV}\\ Z^{2}}{n^{2}}$; for a circular state it is almost all of it.

> **Watch out.** $\\left\\langle\\frac{1}{r^{2}}\\right\\rangle \\ne \\frac{1}{\\langle r\\rangle^{2}}$: average the inverse square itself.`,
    `动能分为径向部分和转动部分 $\\frac{L^{2}}{2mr^{2}}$。后者的平均值需要 $\\left\\langle\\frac{1}{r^{2}}\\right\\rangle$；由于 $\\frac{\\hbar^{2}}{2m_ea_0^{2}} = 13.6\\ \\mathrm{eV}$，

$$\\left\\langle\\frac{L^{2}}{2m_er^{2}}\\right\\rangle = \\frac{l(l + 1)\\hbar^{2}}{2m_e}\\left\\langle\\frac{1}{r^{2}}\\right\\rangle = \\frac{13.6\\ \\mathrm{eV}\\ Z^{2}\\,l(l + 1)}{n^{3}\\left(l + \\frac12\\right)}。$$

它是总动能 $\\langle T\\rangle = \\frac{13.6\\ \\mathrm{eV}\\ Z^{2}}{n^{2}}$ 的一部分；对圆态，它几乎就是全部。

> **注意。** $\\left\\langle\\frac{1}{r^{2}}\\right\\rangle \\ne \\frac{1}{\\langle r\\rangle^{2}}$：要对平方反比本身求平均。`,
  ),
  centrifugalCases,
  ([n, l, Z]) => {
    const value = (RY * Z * Z * l * (l + 1)) / (n ** 3 * (l + 0.5));
    const rMean = (3 * n * n - l * (l + 1)) / (2 * Z);
    const T = (RY * Z * Z) / (n * n);
    const ion = ionName(Z);
    return {
      prompt: t(
        `What is the mean rotational kinetic energy $\\left\\langle\\frac{L^{2}}{2m_er^{2}}\\right\\rangle$ of the electron in the $${n}${letter(l)}$ state of ${ion.en}? ($\\frac{\\hbar^{2}}{2m_ea_0^{2}} = 13.6\\ \\mathrm{eV}$)`,
        `${ion["zh-CN"]}的 $${n}${letter(l)}$ 态中，电子的平均转动动能 $\\left\\langle\\frac{L^{2}}{2m_er^{2}}\\right\\rangle$ 是多少？（$\\frac{\\hbar^{2}}{2m_ea_0^{2}} = 13.6\\ \\mathrm{eV}$）`,
      ),
      answer: value,
      unit: "eV",
      mistakes: [
        miss(
          (RY * l * (l + 1)) / (rMean * rMean),
          "⟨1/r²⟩ is not 1/⟨r⟩²; use ⟨1/r²⟩ = Z²/(n³(l + ½)a₀²).",
          "⟨1/r²⟩ 不是 1/⟨r⟩²；用 ⟨1/r²⟩ = Z²/(n³(l + ½)a₀²)。",
        ),
        miss((RY * Z * Z * (l + 1)) / n ** 3, "The denominator has l + ½, not l.", "分母中是 l + ½，不是 l。"),
        miss(T, "That is the whole kinetic energy; the rotational part is only some of it.", "那是全部动能；转动部分只是其中一部分。"),
      ],
      reason: t(
        `$$\\left\\langle\\frac{L^{2}}{2m_er^{2}}\\right\\rangle = \\frac{13.6 \\times ${Z * Z} \\times ${l * (l + 1)}}{${n ** 3} \\times ${l + 0.5}} \\approx ${qv(value, "eV")}.$$`,
        `$$\\left\\langle\\frac{L^{2}}{2m_er^{2}}\\right\\rangle = \\frac{13.6 \\times ${Z * Z} \\times ${l * (l + 1)}}{${n ** 3} \\times ${l + 0.5}} \\approx ${qv(value, "eV")}。$$`,
      ),
      check: t(
        `The total kinetic energy is $\\langle T\\rangle = \\frac{13.6 \\times ${Z * Z}}{${n * n}} \\approx ${qv(T, "eV")}$, so rotation carries $${sh((100 * value) / T)}\\%$ of it and radial motion the rest. ✓`,
        `总动能 $\\langle T\\rangle = \\frac{13.6 \\times ${Z * Z}}{${n * n}} \\approx ${qv(T, "eV")}$，所以转动占 $${sh((100 * value) / T)}\\%$，其余是径向运动。✓`,
      ),
    };
  },
);

/** B_ORBIT is μ₀eħ/(4πmₑa₀³) in tesla. */
const B_ORBIT = 12.53;

/** fieldCases are n, l ≥ 1 and Z, for the state with m_l = l. */
const fieldCases: readonly (readonly [number, number, number])[] = [
  [2, 1, 1],
  [3, 1, 1],
  [3, 2, 1],
  [4, 3, 1],
  [4, 1, 1],
  [2, 1, 2],
  [3, 2, 2],
  [4, 2, 1],
  [5, 4, 1],
  [2, 1, 3],
  [3, 1, 2],
  [5, 1, 1],
];

const fieldKP = quantityKP(
  "orbital-magnetic-field-at-the-nucleus",
  t("The orbital magnetic field at the nucleus", "原子核处的轨道磁场"),
  both(
    momentIntro,
    `An orbiting electron is a current, and by the Biot–Savart law it makes at the nucleus the field $\\mathbf B = \\frac{\\mu_0}{4\\pi}\\frac{e}{m_e}\\frac{\\mathbf L}{r^{3}}$ (pointing against $\\mathbf L$, as the electron is negative). In a state with $L_z = m_l\\hbar$ its mean $z$-component has magnitude

$$\\langle B_z\\rangle = \\frac{\\mu_0 e\\hbar}{4\\pi m_e}\\,m_l\\left\\langle\\frac{1}{r^{3}}\\right\\rangle = 12.53\\ \\mathrm{T} \\times \\frac{m_l Z^{3}}{n^{3}l\\left(l + \\frac12\\right)(l + 1)}.$$

This field, felt by the nucleus, sets the orbital part of hyperfine structure; felt in the electron's own frame, a field of the same kind drives fine structure.

> **Watch out.** Use $\\left\\langle\\frac{1}{r^{3}}\\right\\rangle$, not $\\frac{1}{\\langle r\\rangle^{3}}$, and $L_z = m_l\\hbar$, not $\\sqrt{l(l + 1)}\\hbar$.`,
    `绕核运动的电子是一个电流，由毕奥–萨伐尔定律，它在原子核处产生磁场 $\\mathbf B = \\frac{\\mu_0}{4\\pi}\\frac{e}{m_e}\\frac{\\mathbf L}{r^{3}}$（电子带负电，方向与 $\\mathbf L$ 相反）。在 $L_z = m_l\\hbar$ 的态中，其 $z$ 分量平均值的大小为

$$\\langle B_z\\rangle = \\frac{\\mu_0 e\\hbar}{4\\pi m_e}\\,m_l\\left\\langle\\frac{1}{r^{3}}\\right\\rangle = 12.53\\ \\mathrm{T} \\times \\frac{m_l Z^{3}}{n^{3}l\\left(l + \\frac12\\right)(l + 1)}。$$

原子核感受到的这个磁场决定超精细结构的轨道部分；在电子自身的参考系中感受到的同类磁场则导致精细结构。

> **注意。** 用 $\\left\\langle\\frac{1}{r^{3}}\\right\\rangle$，不是 $\\frac{1}{\\langle r\\rangle^{3}}$；用 $L_z = m_l\\hbar$，不是 $\\sqrt{l(l + 1)}\\hbar$。`,
  ),
  fieldCases,
  ([n, l, Z]) => {
    const inv3 = Z ** 3 / (n ** 3 * l * (l + 0.5) * (l + 1));
    const value = B_ORBIT * l * inv3;
    const rMean = (3 * n * n - l * (l + 1)) / (2 * Z);
    const ion = ionName(Z);
    return {
      prompt: t(
        `In the $${n}${letter(l)}$ state of ${ion.en} with $m_l = ${l}$, how large is the mean $z$-component of the magnetic field that the electron's orbital motion makes at the nucleus? ($\\frac{\\mu_0e\\hbar}{4\\pi m_ea_0^{3}} = 12.53\\ \\mathrm{T}$)`,
        `${ion["zh-CN"]}的 $${n}${letter(l)}$ 态，$m_l = ${l}$，电子的轨道运动在原子核处产生的磁场，其 $z$ 分量的平均值有多大？（$\\frac{\\mu_0e\\hbar}{4\\pi m_ea_0^{3}} = 12.53\\ \\mathrm{T}$）`,
      ),
      answer: value,
      unit: "T",
      mistakes: [
        miss(
          (B_ORBIT * l) / rMean ** 3,
          "⟨1/r³⟩ is not 1/⟨r⟩³; the inverse cube weights small r heavily.",
          "⟨1/r³⟩ 不是 1/⟨r⟩³；三次方反比更偏重小 r。",
        ),
        miss(
          B_ORBIT * Math.sqrt(l * (l + 1)) * inv3,
          "The z-component uses L_z = m_lħ, not |L| = √(l(l + 1))ħ.",
          "z 分量用 L_z = m_lħ，不是 |L| = √(l(l + 1))ħ。",
        ),
        miss(
          (B_ORBIT * l * Z ** 3) / (n ** 3 * l * l * (l + 1)),
          "⟨1/r³⟩ has l(l + ½)(l + 1) in its denominator.",
          "⟨1/r³⟩ 的分母是 l(l + ½)(l + 1)。",
        ),
      ],
      reason: t(
        `$\\left\\langle\\frac{1}{r^{3}}\\right\\rangle a_0^{3} = \\frac{${Z ** 3}}{${n ** 3} \\times ${l} \\times ${l + 0.5} \\times ${l + 1}} \\approx ${sh(inv3)}$, so

$$\\langle B_z\\rangle = 12.53 \\times ${l} \\times ${sh(inv3)} \\approx ${qv(value, "T")}.$$`,
        `$\\left\\langle\\frac{1}{r^{3}}\\right\\rangle a_0^{3} = \\frac{${Z ** 3}}{${n ** 3} \\times ${l} \\times ${l + 0.5} \\times ${l + 1}} \\approx ${sh(inv3)}$，所以

$$\\langle B_z\\rangle = 12.53 \\times ${l} \\times ${sh(inv3)} \\approx ${qv(value, "T")}。$$`,
      ),
      check: t(
        `For hydrogen's $2p$ state this gives about $0.5\\ \\mathrm{T}$, a field of laboratory-magnet size made by one electron. The field grows as $Z^{3}$ and falls quickly with $n$ and $l$. ✓`,
        `对氢原子的 $2p$ 态，这约为 $0.5\\ \\mathrm{T}$，一个电子就产生了实验室磁铁大小的磁场。磁场按 $Z^{3}$ 增长，随 $n$ 和 $l$ 迅速减小。✓`,
      ),
    };
  },
);

/** momentsOfTheHydrogenRadius teaches the averages of powers of r in hydrogen: the spread of the radius, the centrifugal energy and the orbital field at the nucleus. */
export const momentsOfTheHydrogenRadius: TopicDef = {
  id: "moments-of-the-hydrogen-radius",
  title: t("Moments of the Hydrogen Radius", "氢原子半径的各阶矩"),
  summary: t(
    "Use ⟨r²⟩, ⟨1/r²⟩ and ⟨1/r³⟩ of hydrogen-like states to find the spread Δr of the radius, the mean centrifugal energy 13.6 eV Z²l(l + 1)/n³(l + ½), and the orbital magnetic field at the nucleus.",
    "用类氢态的 ⟨r²⟩、⟨1/r²⟩ 和 ⟨1/r³⟩ 求半径的弥散 Δr、平均离心能 13.6 eV Z²l(l + 1)/n³(l + ½)，以及原子核处的轨道磁场。",
  ),
  strand: "modern",
  prerequisites: ["hydrogen-radial-wave-functions"],
  encompasses: [],
  intro: t(
    `The mean radius and the mean of $1/r$ tell how large an atom is and how strongly it is bound. Other powers of $r$ answer other questions: how sharply the electron's distance is defined, how much of its energy is rotation, and how strong a field it makes at the nucleus.

Each comes from the same radial wave functions, and each has a closed form in $n$ and $l$. The inverse powers, weighted towards the nucleus, are the ones that fine and hyperfine structure need.

In this lesson you use $\\langle r^{2}\\rangle$, $\\langle 1/r^{2}\\rangle$ and $\\langle 1/r^{3}\\rangle$ to answer those three questions.`,
    `平均半径和 $1/r$ 的平均值说明原子有多大、束缚有多紧。$r$ 的其他幂回答别的问题：电子的距离确定到什么程度，它的能量有多少是转动，以及它在原子核处产生多强的磁场。

它们都来自同样的径向波函数，每个都有关于 $n$ 和 $l$ 的解析式。偏重原子核附近的负幂，正是精细结构和超精细结构所需要的。

这节课用 $\\langle r^{2}\\rangle$、$\\langle 1/r^{2}\\rangle$ 和 $\\langle 1/r^{3}\\rangle$ 回答这三个问题。`,
  ),
  knowledgePoints: [spreadKP, centrifugalKP, fieldKP],
};

// Rydberg atoms

const rydbergIntro = t(
  `A **Rydberg atom** has one electron excited to a very high principal quantum number $n$, typically $20$ to $100$. Seen from so far out, the nucleus and the other electrons look like a single charge $+e$, so the levels are hydrogen's,

$$E_n = -\\frac{\\mathrm{Ry}}{n^{2}}, \\qquad \\mathrm{Ry} = 13.6\\ \\mathrm{eV}, \\qquad \\langle r\\rangle \\approx \\frac{3}{2}n^{2}a_0,$$

and the properties scale as powers of $n$: the size as $n^{2}$, the binding as $n^{-2}$, the spacing of neighbouring levels as $n^{-3}$. At $n = 100$ the atom is about a micrometre across and is bound by only $1.4\\ \\mathrm{meV}$. Rydberg atoms respond hugely to fields and to each other, which makes them sensors of microwaves and building blocks of quantum computers.`,
  `**里德伯原子**有一个电子被激发到很高的主量子数 $n$，通常为 $20$ 到 $100$。从这么远处看，原子核和其余电子就像单个电荷 $+e$，所以能级就是氢原子的，

$$E_n = -\\frac{\\mathrm{Ry}}{n^{2}}, \\qquad \\mathrm{Ry} = 13.6\\ \\mathrm{eV}, \\qquad \\langle r\\rangle \\approx \\frac{3}{2}n^{2}a_0，$$

各种性质按 $n$ 的幂变化：尺度按 $n^{2}$，结合能按 $n^{-2}$，相邻能级间隔按 $n^{-3}$。在 $n = 100$ 时原子约一微米大，结合能只有 $1.4\\ \\mathrm{meV}$。里德伯原子对外场和彼此之间的作用反应极大，因而可以用作微波传感器和量子计算机的构件。`,
);

/** RYC is the Rydberg frequency Ry/h in GHz. */
const RYC = 3.288e6;

/** freqCases are upper principal quantum numbers. */
const freqCases: readonly number[] = [20, 30, 40, 50, 60, 70, 80, 90, 100, 25, 35, 45];

const freqKP = quantityKP(
  "frequency-between-neighbouring-rydberg-levels",
  t("The frequency between neighbouring Rydberg levels", "相邻里德伯能级之间的频率"),
  both(
    rydbergIntro,
    `A transition from $n$ down to $n - 1$ has the frequency

$$f = \\frac{\\mathrm{Ry}}{h}\\left[\\frac{1}{(n - 1)^{2}} - \\frac{1}{n^{2}}\\right], \\qquad \\frac{\\mathrm{Ry}}{h} = 3.288 \\times 10^{15}\\ \\mathrm{Hz},$$

which for large $n$ is close to $\\frac{2\\,\\mathrm{Ry}}{hn^{3}}$. Between $n = 20$ and $n = 100$ this runs from hundreds of gigahertz down to a few gigahertz: Rydberg atoms emit and absorb **microwaves**, and a single one can be detected through the radiation of one cavity.

> **Watch out.** Take the exact difference: the approximation $\\frac{2}{n^{3}}$ is off by about $\\frac{3}{2n}$, more than a percent below $n = 150$.`,
    `从 $n$ 跃迁到 $n - 1$ 的频率为

$$f = \\frac{\\mathrm{Ry}}{h}\\left[\\frac{1}{(n - 1)^{2}} - \\frac{1}{n^{2}}\\right], \\qquad \\frac{\\mathrm{Ry}}{h} = 3.288 \\times 10^{15}\\ \\mathrm{Hz}，$$

$n$ 很大时接近 $\\frac{2\\,\\mathrm{Ry}}{hn^{3}}$。在 $n = 20$ 到 $n = 100$ 之间，它从几百吉赫降到几吉赫：里德伯原子发射和吸收的是**微波**，单个原子就能通过一个谐振腔的辐射被探测到。

> **注意。** 要取精确的差：近似式 $\\frac{2}{n^{3}}$ 偏差约 $\\frac{3}{2n}$，在 $n < 150$ 时超过百分之一。`,
  ),
  freqCases,
  (n) => {
    const value = RYC * (1 / (n - 1) ** 2 - 1 / n ** 2);
    return {
      prompt: t(
        `A Rydberg atom makes a transition from $n = ${n}$ to $n = ${n - 1}$. Treating its levels as hydrogen's, what is the frequency of the radiation? ($\\frac{\\mathrm{Ry}}{h} = 3.288 \\times 10^{15}\\ \\mathrm{Hz}$)`,
        `一个里德伯原子从 $n = ${n}$ 跃迁到 $n = ${n - 1}$。把它的能级当作氢原子的，辐射的频率是多少？（$\\frac{\\mathrm{Ry}}{h} = 3.288 \\times 10^{15}\\ \\mathrm{Hz}$）`,
      ),
      answer: value,
      unit: "GHz",
      mistakes: [
        miss(
          (2 * RYC) / n ** 3,
          "2Ry/hn³ is only the large-n limit; take the exact difference.",
          "2Ry/hn³ 只是大 n 的极限；要取精确的差。",
        ),
        miss(
          RYC * (1 / n ** 2 - 1 / (n + 1) ** 2),
          "The transition is from n to n − 1, not from n + 1 to n.",
          "跃迁是从 n 到 n − 1，不是从 n + 1 到 n。",
        ),
        miss(
          RYC / n ** 2,
          "That is the frequency of the binding energy itself, not of a transition.",
          "那是结合能本身对应的频率，不是跃迁的。",
        ),
      ],
      reason: t(
        `$$f = 3.288 \\times 10^{6}\\ \\mathrm{GHz}\\times\\left[\\frac{1}{${n - 1}^{2}} - \\frac{1}{${n}^{2}}\\right] \\approx ${qv(value, "GHz")}.$$`,
        `$$f = 3.288 \\times 10^{6}\\ \\mathrm{GHz}\\times\\left[\\frac{1}{${n - 1}^{2}} - \\frac{1}{${n}^{2}}\\right] \\approx ${qv(value, "GHz")}。$$`,
      ),
      check: t(
        `The approximation $\\frac{2\\,\\mathrm{Ry}}{hn^{3}} \\approx ${qv((2 * RYC) / n ** 3, "GHz")}$ is a little lower, by about $\\frac{3}{2n}$, as it should be. ✓`,
        `近似值 $\\frac{2\\,\\mathrm{Ry}}{hn^{3}} \\approx ${qv((2 * RYC) / n ** 3, "GHz")}$ 稍低，约低 $\\frac{3}{2n}$，理应如此。✓`,
      ),
    };
  },
);

/** F_ATOMIC is the atomic unit of electric field, e/(4πε₀a₀²), in V/m. */
const F_ATOMIC = 5.142e11;

/** ionizeCases are principal quantum numbers. */
const ionizeCases: readonly number[] = [20, 25, 30, 35, 40, 50, 60, 70, 80, 100, 15, 45];

const ionizeKP = quantityKP(
  "field-that-ionizes-a-rydberg-atom",
  t("The field that ionizes a Rydberg atom", "使里德伯原子电离的电场"),
  both(
    rydbergIntro,
    `In a field $F$ along $-z$, the electron's potential along the field is $-\\frac{ke^{2}}{r} - eFz$. It has a saddle at $z = \\sqrt{\\frac{ke^{2}}{eF}}$, of height $-2\\sqrt{ke^{2}\\cdot eF}$. The electron escapes over the saddle once that falls to its energy $-\\frac{\\mathrm{Ry}}{n^{2}}$. With $\\mathrm{Ry} = \\frac{ke^{2}}{2a_0}$ this gives the classical ionizing field

$$F = \\frac{1}{16n^{4}}\\,\\frac{ke}{a_0^{2}} = \\frac{5.142 \\times 10^{11}\\ \\mathrm{V/m}}{16n^{4}}.$$

The steep $n^{-4}$ is what makes **field ionization** useful: ramping a field up and timing when each atom ionizes reads out its $n$.

> **Watch out.** Square the binding energy: $F \\propto E_n^{2} \\propto n^{-4}$, not $n^{-2}$.`,
    `在沿 $-z$ 方向的电场 $F$ 中，电子沿场方向的势为 $-\\frac{ke^{2}}{r} - eFz$。它在 $z = \\sqrt{\\frac{ke^{2}}{eF}}$ 处有一个鞍点，高度为 $-2\\sqrt{ke^{2}\\cdot eF}$。鞍点降到电子的能量 $-\\frac{\\mathrm{Ry}}{n^{2}}$ 时，电子就越过鞍点逃逸。用 $\\mathrm{Ry} = \\frac{ke^{2}}{2a_0}$，得经典的电离场

$$F = \\frac{1}{16n^{4}}\\,\\frac{ke}{a_0^{2}} = \\frac{5.142 \\times 10^{11}\\ \\mathrm{V/m}}{16n^{4}}。$$

陡峭的 $n^{-4}$ 使**场电离**很有用：逐渐加大电场并记录每个原子电离的时刻，就读出了它的 $n$。

> **注意。** 结合能要平方：$F \\propto E_n^{2} \\propto n^{-4}$，不是 $n^{-2}$。`,
  ),
  ionizeCases,
  (n) => {
    const value = F_ATOMIC / (16 * n ** 4);
    return {
      prompt: t(
        `Roughly what electric field ionizes a Rydberg atom with $n = ${n}$ classically, by lowering the saddle of the potential to its energy? ($\\frac{ke}{a_0^{2}} = 5.142 \\times 10^{11}\\ \\mathrm{V/m}$)`,
        `按经典图像，即把势的鞍点降到电子的能量，约多大的电场能使 $n = ${n}$ 的里德伯原子电离？（$\\frac{ke}{a_0^{2}} = 5.142 \\times 10^{11}\\ \\mathrm{V/m}$）`,
      ),
      answer: value,
      unit: "V/m",
      mistakes: [
        miss(
          F_ATOMIC / (4 * n ** 4),
          "Ry = ke²/2a₀ brings a further factor 4: F = (ke/a₀²)/16n⁴.",
          "Ry = ke²/2a₀ 还带来因子 4：F = (ke/a₀²)/16n⁴。",
        ),
        miss(F_ATOMIC / n ** 4, "The saddle condition gives 1/16n⁴, not 1/n⁴.", "鞍点条件给出 1/16n⁴，不是 1/n⁴。"),
        miss(F_ATOMIC / (16 * n ** 2), "The field goes as the square of the binding energy: n⁻⁴.", "电场与结合能的平方成正比：n⁻⁴。"),
      ],
      reason: t(
        `$$F = \\frac{5.142 \\times 10^{11}}{16 \\times ${n}^{4}}\\ \\mathrm{V/m} \\approx ${qv(value, "V/m")}.$$`,
        `$$F = \\frac{5.142 \\times 10^{11}}{16 \\times ${n}^{4}}\\ \\mathrm{V/m} \\approx ${qv(value, "V/m")}。$$`,
      ),
      check: t(
        `Ground-state hydrogen would need about $3 \\times 10^{10}\\ \\mathrm{V/m}$; at $n = ${n}$ the atom gives way to a field $${n}^{4}$ times weaker, one a lab can apply across two plates. ✓`,
        `基态氢原子约需 $3 \\times 10^{10}\\ \\mathrm{V/m}$；$n = ${n}$ 时，弱 $${n}^{4}$ 倍的电场就使原子电离，实验室用两块极板就能加上。✓`,
      ),
    };
  },
);

/** periodCases are principal quantum numbers. */
const periodCases: readonly number[] = [20, 30, 40, 50, 60, 80, 100, 25, 35, 45, 70, 150];

const periodKP = quantityKP(
  "orbit-period-of-a-rydberg-electron",
  t("The orbit period of a Rydberg electron", "里德伯电子的轨道周期"),
  both(
    rydbergIntro,
    `For large $n$ quantum mechanics passes over into classical mechanics: a wave packet made of neighbouring levels orbits the nucleus like a planet, with the frequency of the transitions between them. Since $\\frac{dE_n}{dn} = \\frac{2\\,\\mathrm{Ry}}{n^{3}}$, the period of the orbit is

$$T = \\frac{h}{dE_n/dn} = \\frac{hn^{3}}{2\\,\\mathrm{Ry}} = n^{3} \\times 0.152\\ \\mathrm{fs},$$

which is Kepler's third law: $T \\propto a^{3/2}$ with $a \\propto n^{2}$. Such packets are made with short laser pulses and seen to return to the nucleus once a period.

> **Watch out.** Use $h$, not $\\hbar$: the frequency of the transitions is $f = \\frac{\\Delta E}{h}$, and the period is $\\frac{1}{f}$.`,
    `$n$ 很大时，量子力学过渡到经典力学：由相邻能级组成的波包像行星一样绕原子核运动，其频率就是它们之间跃迁的频率。由于 $\\frac{dE_n}{dn} = \\frac{2\\,\\mathrm{Ry}}{n^{3}}$，轨道周期为

$$T = \\frac{h}{dE_n/dn} = \\frac{hn^{3}}{2\\,\\mathrm{Ry}} = n^{3} \\times 0.152\\ \\mathrm{fs}，$$

这就是开普勒第三定律：$T \\propto a^{3/2}$，而 $a \\propto n^{2}$。这样的波包用短激光脉冲制备，可以看到它每个周期回到原子核一次。

> **注意。** 用 $h$，不是 $\\hbar$：跃迁频率是 $f = \\frac{\\Delta E}{h}$，周期是 $\\frac{1}{f}$。`,
  ),
  periodCases,
  (n) => {
    const value = (H_EVFS * n ** 3) / (2 * RY) / 1000;
    return {
      prompt: t(
        `A wave packet is made of Rydberg states around $n = ${n}$. How long does it take to orbit the nucleus once? ($h = 4.136\\ \\mathrm{eV \\cdot fs}$, $\\mathrm{Ry} = 13.6\\ \\mathrm{eV}$)`,
        `一个波包由 $n = ${n}$ 附近的里德伯态组成。它绕原子核一周需要多长时间？（$h = 4.136\\ \\mathrm{eV \\cdot fs}$，$\\mathrm{Ry} = 13.6\\ \\mathrm{eV}$）`,
      ),
      answer: value,
      unit: "ps",
      mistakes: [
        miss(value / (2 * Math.PI), "The period is h/ΔE; ħ/ΔE is 2π times too short.", "周期是 h/ΔE；ħ/ΔE 短了 2π 倍。"),
        miss(value * 2, "dE/dn = 2Ry/n³: keep the factor 2.", "dE/dn = 2Ry/n³：保留因子 2。"),
        miss(value / n, "The period grows as n³, Kepler's T ∝ a^(3/2) with a ∝ n².", "周期按 n³ 增长，即开普勒的 T ∝ a^(3/2)，a ∝ n²。"),
      ],
      reason: t(
        `$$T = \\frac{hn^{3}}{2\\,\\mathrm{Ry}} = \\frac{4.136 \\times ${n}^{3}}{27.2}\\ \\mathrm{fs} \\approx ${qv(value, "ps")}.$$`,
        `$$T = \\frac{hn^{3}}{2\\,\\mathrm{Ry}} = \\frac{4.136 \\times ${n}^{3}}{27.2}\\ \\mathrm{fs} \\approx ${qv(value, "ps")}。$$`,
      ),
      check: t(
        `At $n = 1$ this is $0.152\\ \\mathrm{fs}$, the period of the Bohr orbit; the Rydberg orbit is $${n}^{3}$ times slower. ✓`,
        `$n = 1$ 时为 $0.152\\ \\mathrm{fs}$，即玻尔轨道的周期；里德伯轨道慢 $${n}^{3}$ 倍。✓`,
      ),
    };
  },
);

/** rydbergAtoms teaches Rydberg atoms: microwave transitions, field ionization and orbiting wave packets. */
export const rydbergAtoms: TopicDef = {
  id: "rydberg-atoms",
  title: t("Rydberg Atoms", "里德伯原子"),
  summary: t(
    "Scale hydrogen's levels to large n: find the microwave frequency between neighbouring Rydberg levels, the field (ke/a₀²)/16n⁴ that ionizes them and the period n³ × 0.152 fs of an orbiting wave packet.",
    "把氢原子的能级推广到大 n：求相邻里德伯能级之间的微波频率、使其电离的电场 (ke/a₀²)/16n⁴，以及绕核波包的周期 n³ × 0.152 fs。",
  ),
  strand: "modern",
  prerequisites: ["hydrogen-radial-wave-functions"],
  encompasses: [],
  intro: t(
    `Excite an atom's outer electron far enough and it becomes a giant: a micrometre across, bound by a millielectronvolt, with levels spaced by microwave photons.

Such Rydberg atoms obey hydrogen's formulas, and their properties follow from powers of $n$. They bridge quantum and classical physics, and today they sense electric fields and serve as qubits.

In this lesson you compute their transition frequencies, the fields that ionize them and the period of an electron orbiting like a planet.`,
    `把原子的外层电子激发得足够高，它就成了巨人：一微米大，结合能只有一毫电子伏，能级间隔是微波光子。

这样的里德伯原子遵从氢原子的公式，它们的性质由 $n$ 的幂决定。它们连接着量子物理与经典物理，如今用来探测电场，也用作量子比特。

这节课计算它们的跃迁频率、使它们电离的电场，以及像行星一样绕核运动的电子的周期。`,
  ),
  knowledgePoints: [freqKP, ionizeKP, periodKP],
};

// Quantum defects of alkali atoms

const defectIntro = t(
  `An alkali atom has one valence electron outside closed shells. Far out it sees a charge $+e$, as in hydrogen; but a low-$l$ electron also dips into the core, where it sees more of the nucleus and is bound more tightly. The levels are written

$$E_{nl} = -\\frac{13.6\\ \\mathrm{eV}}{(n - \\delta_l)^{2}} = -\\frac{13.6\\ \\mathrm{eV}}{n^{*2}},$$

with a **quantum defect** $\\delta_l$ that depends on $l$ but hardly on $n$, and the **effective quantum number** $n^{*} = n - \\delta_l$. Penetration falls quickly with $l$ (the centrifugal barrier keeps the electron out), so $\\delta_s > \\delta_p > \\delta_d \\approx 0$, and the defects grow down the column: lithium's $s$ defect is $0.40$, caesium's is $4.13$.`,
  `碱金属原子在闭壳层之外有一个价电子。在远处它看到的电荷是 $+e$，和氢原子一样；但低 $l$ 的电子还会钻入原子实，在那里看到更多的核电荷，束缚得更紧。能级写作

$$E_{nl} = -\\frac{13.6\\ \\mathrm{eV}}{(n - \\delta_l)^{2}} = -\\frac{13.6\\ \\mathrm{eV}}{n^{*2}}，$$

其中**量子亏损** $\\delta_l$ 依赖于 $l$，几乎不依赖于 $n$；$n^{*} = n - \\delta_l$ 称为**有效量子数**。钻穿随 $l$ 迅速减弱（离心势垒把电子挡在外面），所以 $\\delta_s > \\delta_p > \\delta_d \\approx 0$；量子亏损沿族向下增大：锂的 $s$ 亏损为 $0.40$，铯的为 $4.13$。`,
);

/** Level is an alkali level: the atom's names, n, the letter of l and the quantum defect. */
type Level = readonly [string, string, number, string, number];

/** levelCases are alkali levels with their quantum defects. */
const levelCases: readonly Level[] = [
  ["lithium", "锂", 2, "s", 0.412],
  ["lithium", "锂", 3, "s", 0.412],
  ["sodium", "钠", 3, "s", 1.373],
  ["sodium", "钠", 4, "s", 1.373],
  ["sodium", "钠", 3, "p", 0.883],
  ["potassium", "钾", 4, "s", 2.23],
  ["potassium", "钾", 5, "s", 2.23],
  ["potassium", "钾", 4, "p", 1.768],
  ["rubidium", "铷", 5, "s", 3.195],
  ["rubidium", "铷", 5, "p", 2.708],
  ["caesium", "铯", 6, "s", 4.131],
  ["caesium", "铯", 6, "p", 3.639],
];

const levelKP = quantityKP(
  "energy-from-a-quantum-defect",
  t("The energy of a level from its quantum defect", "由量子亏损求能级"),
  both(
    defectIntro,
    `To find a level, subtract the defect from $n$ and use hydrogen's formula with $n^{*}$:

$$E_{\\text{ion}} = \\frac{13.6\\ \\mathrm{eV}}{(n - \\delta_l)^{2}}$$

is the energy needed to ionize the atom from that level. For sodium's ground state, $3s$ with $\\delta_s = 1.373$, $n^{*} = 1.627$ and $E_{\\text{ion}} = 5.14\\ \\mathrm{eV}$, the measured ionization energy. Hydrogen's formula with $n = 3$ would give only $1.51\\ \\mathrm{eV}$.

> **Watch out.** The defect is subtracted, $n - \\delta$: penetrating the core binds the electron **more**.`,
    `求能级时，从 $n$ 中减去量子亏损，用 $n^{*}$ 代入氢原子的公式：

$$E_{\\text{ion}} = \\frac{13.6\\ \\mathrm{eV}}{(n - \\delta_l)^{2}}$$

是从该能级电离原子所需的能量。钠的基态为 $3s$，$\\delta_s = 1.373$，$n^{*} = 1.627$，$E_{\\text{ion}} = 5.14\\ \\mathrm{eV}$，正是测得的电离能。用氢原子公式取 $n = 3$ 只得 $1.51\\ \\mathrm{eV}$。

> **注意。** 量子亏损是减去的，$n - \\delta$：钻入原子实使电子束缚得**更**紧。`,
  ),
  levelCases,
  ([en, zh, n, l, d]) => {
    const value = RY / (n - d) ** 2;
    return {
      prompt: t(
        `Take the quantum defect of the $${n}${l}$ level of ${en} as $\\delta = ${d}$. How much energy does it take to ionize the atom from that level?`,
        `取${zh}的 $${n}${l}$ 能级的量子亏损为 $\\delta = ${d}$。从这个能级使原子电离需要多少能量？`,
      ),
      answer: value,
      unit: "eV",
      mistakes: [
        miss(RY / n ** 2, "Hydrogen's formula ignores the core; use n* = n − δ.", "氢原子公式忽略了原子实；要用 n* = n − δ。"),
        miss(RY / (n + d) ** 2, "Penetration binds more: subtract the defect, n − δ.", "钻穿使束缚更紧：要减去亏损，n − δ。"),
        miss(RY / (n - d), "Square the effective quantum number: 13.6 eV/(n − δ)².", "有效量子数要平方：13.6 eV/(n − δ)²。"),
      ],
      reason: t(
        `$n^{*} = ${n} - ${d} = ${sh(n - d, 4)}$, so

$$E_{\\text{ion}} = \\frac{13.6}{${sh(n - d, 4)}^{2}}\\ \\mathrm{eV} \\approx ${qv(value, "eV")}.$$`,
        `$n^{*} = ${n} - ${d} = ${sh(n - d, 4)}$，所以

$$E_{\\text{ion}} = \\frac{13.6}{${sh(n - d, 4)}^{2}}\\ \\mathrm{eV} \\approx ${qv(value, "eV")}。$$`,
      ),
      check: t(
        `The level lies $${sh(value / (RY / n ** 2))}$ times deeper than hydrogen's $n = ${n}$ level, because the electron penetrates the core. ✓`,
        `这个能级比氢原子的 $n = ${n}$ 能级深 $${sh(value / (RY / n ** 2))}$ 倍，因为电子钻入了原子实。✓`,
      ),
    };
  },
);

/** Line is an alkali line: the atom's names, the upper level (n, letter, δ) and the lower level (n, letter, δ). */
type Line = readonly [string, string, number, string, number, number, string, number];

/** lineCases are alkali lines between levels with given quantum defects. */
const lineCases: readonly Line[] = [
  ["sodium", "钠", 3, "p", 0.883, 3, "s", 1.373],
  ["sodium", "钠", 4, "s", 1.373, 3, "p", 0.883],
  ["sodium", "钠", 3, "d", 0.01, 3, "p", 0.883],
  ["potassium", "钾", 4, "p", 1.768, 4, "s", 2.23],
  ["rubidium", "铷", 5, "p", 2.708, 5, "s", 3.195],
  ["caesium", "铯", 6, "p", 3.639, 6, "s", 4.131],
  ["lithium", "锂", 2, "p", 0.041, 2, "s", 0.412],
  ["sodium", "钠", 5, "s", 1.373, 3, "p", 0.883],
  ["lithium", "锂", 3, "s", 0.412, 2, "p", 0.041],
  ["sodium", "钠", 4, "p", 0.883, 3, "s", 1.373],
  ["rubidium", "铷", 6, "p", 2.708, 5, "s", 3.195],
  ["caesium", "铯", 7, "p", 3.639, 6, "s", 4.131],
];

const lineKP = quantityKP(
  "wavelength-of-an-alkali-line",
  t("The wavelength of an alkali line", "碱金属谱线的波长"),
  both(
    defectIntro,
    `A line between two levels has the photon energy

$$\\Delta E = 13.6\\ \\mathrm{eV}\\left[\\frac{1}{(n_1 - \\delta_1)^{2}} - \\frac{1}{(n_2 - \\delta_2)^{2}}\\right], \\qquad \\lambda = \\frac{hc}{\\Delta E} = \\frac{1239.8\\ \\mathrm{eV \\cdot nm}}{\\Delta E},$$

with each level's own defect. In hydrogen $3p$ and $3s$ have the same energy; in sodium they differ by $2.1\\ \\mathrm{eV}$, and the transition between them is the yellow **D line** of street lamps. Only lines with $\\Delta l = \\pm 1$ are strong.

> **Watch out.** Use each level's own defect: a $p$ level and an $s$ level with the same $n$ have different $n^{*}$.`,
    `两个能级之间的谱线，其光子能量为

$$\\Delta E = 13.6\\ \\mathrm{eV}\\left[\\frac{1}{(n_1 - \\delta_1)^{2}} - \\frac{1}{(n_2 - \\delta_2)^{2}}\\right], \\qquad \\lambda = \\frac{hc}{\\Delta E} = \\frac{1239.8\\ \\mathrm{eV \\cdot nm}}{\\Delta E}，$$

每个能级用它自己的量子亏损。氢原子中 $3p$ 与 $3s$ 能量相同；钠原子中两者相差 $2.1\\ \\mathrm{eV}$，它们之间的跃迁就是路灯的黄色 **D 线**。只有 $\\Delta l = \\pm 1$ 的谱线是强的。

> **注意。** 每个能级用它自己的量子亏损：$n$ 相同的 $p$ 能级与 $s$ 能级，$n^{*}$ 不同。`,
  ),
  lineCases,
  ([en, zh, n1, l1, d1, n2, l2, d2]) => {
    const up = n1 - d1;
    const lo = n2 - d2;
    const dE = RY * (1 / lo ** 2 - 1 / up ** 2);
    const value = HC_EVNM / dE;
    return {
      prompt: t(
        `Take the quantum defects of ${en} as $\\delta = ${d1}$ for the $${n1}${l1}$ level and $\\delta = ${d2}$ for the $${n2}${l2}$ level. What is the wavelength of the line $${n1}${l1} \\to ${n2}${l2}$? ($hc = 1239.8\\ \\mathrm{eV \\cdot nm}$)`,
        `取${zh}的 $${n1}${l1}$ 能级的量子亏损为 $\\delta = ${d1}$，$${n2}${l2}$ 能级的为 $\\delta = ${d2}$。谱线 $${n1}${l1} \\to ${n2}${l2}$ 的波长是多少？（$hc = 1239.8\\ \\mathrm{eV \\cdot nm}$）`,
      ),
      answer: value,
      unit: "nm",
      mistakes: [
        miss(HC_EVNM / (RY * (1 / lo - 1 / up)), "Square the effective quantum numbers.", "有效量子数要平方。"),
        miss(
          HC_EVNM / (RY * (1 / (n2 + d2) ** 2 - 1 / (n1 + d1) ** 2)),
          "Subtract the defects: n* = n − δ.",
          "要减去量子亏损：n* = n − δ。",
        ),
        miss(
          HC_EVNM / (RY / lo ** 2),
          "That is the wavelength that ionizes the lower level; subtract the upper level's binding.",
          "那是使下能级电离的波长；要减去上能级的结合能。",
        ),
      ],
      reason: t(
        `$n_1^{*} = ${sh(up, 4)}$ and $n_2^{*} = ${sh(lo, 4)}$:

$$\\Delta E = 13.6\\left[\\frac{1}{${sh(lo, 4)}^{2}} - \\frac{1}{${sh(up, 4)}^{2}}\\right] \\approx ${qv(dE, "eV", 4)}, \\qquad \\lambda = \\frac{1239.8}{${sh(dE, 4)}} \\approx ${qv(value, "nm")}.$$`,
        `$n_1^{*} = ${sh(up, 4)}$，$n_2^{*} = ${sh(lo, 4)}$：

$$\\Delta E = 13.6\\left[\\frac{1}{${sh(lo, 4)}^{2}} - \\frac{1}{${sh(up, 4)}^{2}}\\right] \\approx ${qv(dE, "eV", 4)}, \\qquad \\lambda = \\frac{1239.8}{${sh(dE, 4)}} \\approx ${qv(value, "nm")}。$$`,
      ),
      check: t(
        `${value < 380 ? "The line lies in the ultraviolet" : value > 750 ? "The line lies in the near infrared" : "The line lies in the visible"}, where this ${en} line is observed. In hydrogen ${n1 === n2 ? "the two levels would coincide and there would be no line" : "the same n would give a different wavelength"}. ✓`,
        `${value < 380 ? "这条谱线在紫外区" : value > 750 ? "这条谱线在近红外区" : "这条谱线在可见光区"}，正是观测到这条${zh}谱线的地方。在氢原子中，${n1 === n2 ? "这两个能级重合，不会有谱线" : "同样的 n 会给出不同的波长"}。✓`,
      ),
    };
  },
);

/** Ionized is an alkali-like level: the atom's names, n, the letter of l and its ionization energy in eV. */
type Ionized = readonly [string, string, number, string, number];

/** ionCases are measured ionization energies of ground and first excited levels. */
const ionCases: readonly Ionized[] = [
  ["lithium", "锂", 2, "s", 5.392],
  ["sodium", "钠", 3, "s", 5.139],
  ["potassium", "钾", 4, "s", 4.341],
  ["rubidium", "铷", 5, "s", 4.177],
  ["caesium", "铯", 6, "s", 3.894],
  ["francium", "钫", 7, "s", 4.073],
  ["silver", "银", 5, "s", 7.576],
  ["copper", "铜", 4, "s", 7.726],
  ["gold", "金", 6, "s", 9.226],
  ["sodium", "钠", 3, "p", 3.037],
  ["potassium", "钾", 4, "p", 2.73],
  ["rubidium", "铷", 5, "p", 2.588],
];

const defectKP = quantityKP(
  "quantum-defect-from-an-ionization-energy",
  t("A quantum defect from an ionization energy", "由电离能求量子亏损"),
  both(
    defectIntro,
    `Turned round, the formula gives the defect from a measured ionization energy:

$$n^{*} = \\sqrt{\\frac{13.6\\ \\mathrm{eV}}{E_{\\text{ion}}}}, \\qquad \\delta = n - n^{*}.$$

Atoms with one $s$ electron outside a filled $d$ shell, such as copper, silver and gold, follow the same law, with larger defects because the $d$ shell screens the nucleus poorly. Francium's ground state is bound more tightly than caesium's, a sign of relativity in heavy atoms.

> **Watch out.** $n^{*}$ is the square root of $\\frac{13.6}{E}$, and the defect is what is left of $n$.`,
    `反过来，由测得的电离能可以求出量子亏损：

$$n^{*} = \\sqrt{\\frac{13.6\\ \\mathrm{eV}}{E_{\\text{ion}}}}, \\qquad \\delta = n - n^{*}。$$

在填满的 $d$ 壳层外有一个 $s$ 电子的原子，如铜、银和金，遵从同样的规律，量子亏损更大，因为 $d$ 壳层对原子核的屏蔽很差。钫的基态比铯的束缚得更紧，这是重原子中相对论效应的迹象。

> **注意。** $n^{*}$ 是 $\\frac{13.6}{E}$ 的平方根，量子亏损是 $n$ 减去它的剩余部分。`,
  ),
  ionCases,
  ([en, zh, n, l, E]) => {
    const star = Math.sqrt(RY / E);
    const value = n - star;
    return {
      prompt: t(
        `It takes $${E}\\ \\mathrm{eV}$ to ionize ${en} from its $${n}${l}$ level. What is the quantum defect of that level?`,
        `从${zh}的 $${n}${l}$ 能级使其电离需要 $${E}\\ \\mathrm{eV}$。这个能级的量子亏损是多少？`,
      ),
      answer: value,
      unit: "",
      mistakes: [
        miss(star, "That is the effective quantum number n*; the defect is n − n*.", "那是有效量子数 n*；量子亏损是 n − n*。"),
        miss(n - RY / E, "Take the square root: n* = √(13.6/E).", "要开平方：n* = √(13.6/E)。"),
        miss(n - Math.sqrt(E / RY), "n* = √(13.6 eV/E), not √(E/13.6 eV).", "n* = √(13.6 eV/E)，不是 √(E/13.6 eV)。"),
      ],
      reason: t(
        `$$n^{*} = \\sqrt{\\frac{13.6}{${E}}} \\approx ${sh(star, 4)}, \\qquad \\delta = ${n} - ${sh(star, 4)} \\approx ${sh(value)}.$$`,
        `$$n^{*} = \\sqrt{\\frac{13.6}{${E}}} \\approx ${sh(star, 4)}, \\qquad \\delta = ${n} - ${sh(star, 4)} \\approx ${sh(value)}。$$`,
      ),
      check: t(
        `Back in the formula, $\\frac{13.6}{(${n} - ${sh(value)})^{2}} \\approx ${qv(RY / (n - Number(value.toPrecision(3))) ** 2, "eV")}$, close to the measured $${E}\\ \\mathrm{eV}$. ✓`,
        `代回公式，$\\frac{13.6}{(${n} - ${sh(value)})^{2}} \\approx ${qv(RY / (n - Number(value.toPrecision(3))) ** 2, "eV")}$，接近测得的 $${E}\\ \\mathrm{eV}$。✓`,
      ),
    };
  },
);

/** quantumDefectsOfAlkaliAtoms teaches the levels of one-electron atoms with a core: quantum defects, alkali lines and defects from ionization energies. */
export const quantumDefectsOfAlkaliAtoms: TopicDef = {
  id: "quantum-defects-of-alkali-atoms",
  title: t("Quantum Defects of Alkali Atoms", "碱金属原子的量子亏损"),
  summary: t(
    "Write an alkali atom's levels as −13.6 eV/(n − δ_l)², with a quantum defect for each l: find ionization energies, the wavelengths of lines such as sodium's D line, and the defects from measured ionization energies.",
    "把碱金属原子的能级写成 −13.6 eV/(n − δ_l)²，每个 l 有一个量子亏损：求电离能、钠 D 线等谱线的波长，以及由测得的电离能求量子亏损。",
  ),
  strand: "modern",
  prerequisites: ["hydrogen-radial-wave-functions", "pauli-principle-and-x-ray-spectra"],
  encompasses: [],
  intro: t(
    `Sodium has eleven electrons, yet its spectrum looks much like hydrogen's, shifted. Ten of the electrons sit in closed shells; the eleventh moves around them almost as hydrogen's electron moves around a proton.

Almost: where the outer electron dips into the core it is bound more tightly. One number for each $l$, the quantum defect, captures the difference, and with it hydrogen's formula describes the whole column of alkali metals.

In this lesson you find alkali levels and lines from their quantum defects, and the defects from measured energies.`,
    `钠有十一个电子，但它的光谱与氢原子的很像，只是移动了。其中十个电子处在闭壳层中；第十一个电子绕着它们运动，几乎就像氢原子的电子绕质子运动。

只是几乎：外层电子钻入原子实时，束缚得更紧。每个 $l$ 用一个数——量子亏损——就刻画了这一差别，有了它，氢原子的公式就能描述整族碱金属。

这节课由量子亏损求碱金属的能级和谱线，并由测得的能量求量子亏损。`,
  ),
  knowledgePoints: [levelKP, lineKP, defectKP],
};

// A charged particle in a magnetic field

const magneticIntro = t(
  `In a uniform field $\\mathbf B = B\\hat z$ the Hamiltonian of a charge $-e$ uses the vector potential, $H = \\frac{(\\mathbf p + e\\mathbf A)^{2}}{2m}$. The field sets one length, the **magnetic length**

$$\\ell_B = \\sqrt{\\frac{\\hbar}{eB}} = \\frac{25.66\\ \\mathrm{nm}}{\\sqrt{B/\\mathrm{T}}},$$

and one frequency, $\\omega_c = \\frac{eB}{m}$. In the **Landau gauge** $\\mathbf A = Bx\\,\\hat y$, $p_y$ commutes with $H$, so the states are plane waves $e^{ik_yy}$ along $y$ times oscillator functions along $x$, centred at

$$x_0 = k_y\\ell_B^{2}.$$

The energy, $\\left(n + \\frac12\\right)\\hbar\\omega_c$, does not depend on $x_0$: that is the huge degeneracy of each Landau level.`,
  `在均匀磁场 $\\mathbf B = B\\hat z$ 中，电荷 $-e$ 的哈密顿量要用矢势写出，$H = \\frac{(\\mathbf p + e\\mathbf A)^{2}}{2m}$。磁场确定了一个长度，即**磁长度**

$$\\ell_B = \\sqrt{\\frac{\\hbar}{eB}} = \\frac{25.66\\ \\mathrm{nm}}{\\sqrt{B/\\mathrm{T}}}，$$

和一个频率 $\\omega_c = \\frac{eB}{m}$。在**朗道规范** $\\mathbf A = Bx\\,\\hat y$ 中，$p_y$ 与 $H$ 对易，所以本征态是沿 $y$ 的平面波 $e^{ik_yy}$ 乘以沿 $x$ 的谐振子函数，中心在

$$x_0 = k_y\\ell_B^{2}。$$

能量 $\\left(n + \\frac12\\right)\\hbar\\omega_c$ 与 $x_0$ 无关：这就是每个朗道能级的巨大简并。`,
);

/** L_B is the magnetic length at one tesla, in nm. */
const L_B = 25.66;

/** lengthCases are magnetic fields in tesla. */
const lengthCases: readonly number[] = [1, 2, 5, 10, 15, 20, 30, 45, 0.5, 8, 12, 3];

const lengthKP = quantityKP(
  "magnetic-length",
  t("The magnetic length", "磁长度"),
  both(
    magneticIntro,
    `The lowest Landau level's wave function along $x$ is the oscillator ground state $e^{-(x - x_0)^{2}/2\\ell_B^{2}}$, so $\\ell_B$ is the size of the smallest orbit quantum mechanics allows. A disk of radius $\\sqrt2\\,\\ell_B$ encloses one flux quantum $\\frac{h}{e}$. The length shrinks as $\\frac{1}{\\sqrt B}$; it does not depend on the particle's mass.

> **Watch out.** It is $\\sqrt{\\hbar/eB}$, with $\\hbar$, and it falls as the **square root** of the field.`,
    `最低朗道能级沿 $x$ 的波函数是谐振子基态 $e^{-(x - x_0)^{2}/2\\ell_B^{2}}$，所以 $\\ell_B$ 就是量子力学允许的最小轨道的尺度。半径为 $\\sqrt2\\,\\ell_B$ 的圆盘恰好包围一个磁通量子 $\\frac{h}{e}$。磁长度按 $\\frac{1}{\\sqrt B}$ 缩小；它与粒子质量无关。

> **注意。** 它是 $\\sqrt{\\hbar/eB}$，用的是 $\\hbar$；它按磁场的**平方根**下降。`,
  ),
  lengthCases,
  (B) => {
    const value = L_B / Math.sqrt(B);
    return {
      prompt: t(
        `An electron moves in a plane perpendicular to a field of $${B}\\ \\mathrm{T}$. What is the magnetic length $\\ell_B = \\sqrt{\\hbar/eB}$? ($\\hbar = 1.055 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$, $e = 1.602 \\times 10^{-19}\\ \\mathrm{C}$)`,
        `电子在垂直于 $${B}\\ \\mathrm{T}$ 磁场的平面内运动。磁长度 $\\ell_B = \\sqrt{\\hbar/eB}$ 是多少？（$\\hbar = 1.055 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$，$e = 1.602 \\times 10^{-19}\\ \\mathrm{C}$）`,
      ),
      answer: value,
      unit: "nm",
      mistakes: [
        miss(value * Math.sqrt(2 * Math.PI), "The magnetic length uses ħ, not h.", "磁长度用 ħ，不是 h。"),
        miss(L_B / B, "ℓ_B falls as 1/√B, not 1/B.", "ℓ_B 按 1/√B 下降，不是 1/B。"),
        miss(
          value * Math.SQRT2,
          "√(2ħ/eB) is the radius of the disk holding one flux quantum, not ℓ_B.",
          "√(2ħ/eB) 是包围一个磁通量子的圆盘半径，不是 ℓ_B。",
        ),
      ],
      reason: t(
        `$$\\ell_B = \\sqrt{\\frac{1.055 \\times 10^{-34}}{1.602 \\times 10^{-19} \\times ${B}}}\\ \\mathrm{m} = \\frac{25.66\\ \\mathrm{nm}}{\\sqrt{${B}}} \\approx ${qv(value, "nm")}.$$`,
        `$$\\ell_B = \\sqrt{\\frac{1.055 \\times 10^{-34}}{1.602 \\times 10^{-19} \\times ${B}}}\\ \\mathrm{m} = \\frac{25.66\\ \\mathrm{nm}}{\\sqrt{${B}}} \\approx ${qv(value, "nm")}。$$`,
      ),
      check: t(
        `The flux through a disk of radius $\\sqrt2\\,\\ell_B$ is $B \\cdot 2\\pi\\ell_B^{2} = \\frac{2\\pi\\hbar}{e} = \\frac{h}{e}$, one flux quantum. ✓`,
        `半径为 $\\sqrt2\\,\\ell_B$ 的圆盘中的磁通为 $B \\cdot 2\\pi\\ell_B^{2} = \\frac{2\\pi\\hbar}{e} = \\frac{h}{e}$，即一个磁通量子。✓`,
      ),
    };
  },
);

/** H_E is h/e in T·nm·µm: h/e = 4.1357 × 10⁻¹⁵ T·m² = 4.1357 T·nm·µm. */
const H_E = 4.1357;

/** centreCases are the state's index j, the sample's width L_y in µm and the field in tesla. */
const centreCases: readonly (readonly [number, number, number])[] = [
  [100, 10, 5],
  [50, 10, 2],
  [200, 20, 4],
  [1000, 100, 10],
  [30, 5, 1],
  [500, 50, 8],
  [80, 4, 6],
  [300, 25, 3],
  [150, 12, 9],
  [40, 2, 12],
  [600, 30, 7],
  [250, 15, 15],
];

const centreKP = quantityKP(
  "orbit-centre-in-the-landau-gauge",
  t("The orbit centre in the Landau gauge", "朗道规范中的轨道中心"),
  both(
    magneticIntro,
    `On a strip of width $L_y$ with periodic boundary conditions, $k_y = \\frac{2\\pi j}{L_y}$ for integer $j$, so the states sit at

$$x_0 = k_y\\ell_B^{2} = \\frac{2\\pi j}{L_y}\\cdot\\frac{\\hbar}{eB} = \\frac{jh}{eBL_y}.$$

Neighbouring states are $\\frac{h}{eBL_y}$ apart: each occupies a strip of area $\\frac{h}{eB}$, one flux quantum's worth, which is why a level holds $\\frac{eB}{h}$ states per unit area. The momentum along $y$ has become a position along $x$.

> **Watch out.** $\\frac{2\\pi\\hbar}{eBL_y}$ is $\\frac{h}{eBL_y}$: keep the $2\\pi$ from the allowed $k_y$.`,
    `在宽为 $L_y$、取周期性边界条件的长条上，$k_y = \\frac{2\\pi j}{L_y}$，$j$ 为整数，所以这些态位于

$$x_0 = k_y\\ell_B^{2} = \\frac{2\\pi j}{L_y}\\cdot\\frac{\\hbar}{eB} = \\frac{jh}{eBL_y}。$$

相邻的态相距 $\\frac{h}{eBL_y}$：每个态占据面积为 $\\frac{h}{eB}$ 的长条，即一个磁通量子的面积，所以一个能级每单位面积容纳 $\\frac{eB}{h}$ 个态。沿 $y$ 的动量变成了沿 $x$ 的位置。

> **注意。** $\\frac{2\\pi\\hbar}{eBL_y}$ 就是 $\\frac{h}{eBL_y}$：别丢掉允许的 $k_y$ 中的 $2\\pi$。`,
  ),
  centreCases,
  ([j, Ly, B]) => {
    const value = (j * H_E) / (B * Ly);
    return {
      prompt: t(
        `An electron on a strip of width $L_y = ${Ly}\\ \\mathrm{\\mu m}$, periodic along $y$, is in a field of $${B}\\ \\mathrm{T}$. In the Landau gauge, its state has $k_y = \\frac{2\\pi j}{L_y}$ with $j = ${j}$. How far from $x = 0$ is the centre of its orbit? ($\\frac{h}{e} = 4.136 \\times 10^{-15}\\ \\mathrm{T \\cdot m^{2}}$)`,
        `电子在宽 $L_y = ${Ly}\\ \\mathrm{\\mu m}$、沿 $y$ 周期性的长条上，处于 $${B}\\ \\mathrm{T}$ 的磁场中。在朗道规范中，它的态 $k_y = \\frac{2\\pi j}{L_y}$，$j = ${j}$。它的轨道中心离 $x = 0$ 多远？（$\\frac{h}{e} = 4.136 \\times 10^{-15}\\ \\mathrm{T \\cdot m^{2}}$）`,
      ),
      answer: value,
      unit: "nm",
      mistakes: [
        miss(value / (2 * Math.PI), "k_y = 2πj/L_y: with ħ the 2π stays, making h.", "k_y = 2πj/L_y：配上 ħ，2π 留下，合成 h。"),
        miss((j * L_B) / Math.sqrt(B), "The centre is k_yℓ_B², not j magnetic lengths.", "中心在 k_yℓ_B²，不是 j 个磁长度。"),
        miss(value * 2 * Math.PI, "h/e already holds the 2π; do not multiply by it again.", "h/e 已经包含 2π；不要再乘。"),
      ],
      reason: t(
        `$$x_0 = \\frac{jh}{eBL_y} = \\frac{${j} \\times 4.136 \\times 10^{-15}}{${B} \\times ${Ly} \\times 10^{-6}}\\ \\mathrm{m} \\approx ${qv(value, "nm")}.$$`,
        `$$x_0 = \\frac{jh}{eBL_y} = \\frac{${j} \\times 4.136 \\times 10^{-15}}{${B} \\times ${Ly} \\times 10^{-6}}\\ \\mathrm{m} \\approx ${qv(value, "nm")}。$$`,
      ),
      check: t(
        `The magnetic length is $${qv(L_B / Math.sqrt(B), "nm")}$, so neighbouring centres, $${qv(H_E / (B * Ly), "nm")}$ apart, overlap heavily: they form a continuous level across the strip. ✓`,
        `磁长度为 $${qv(L_B / Math.sqrt(B), "nm")}$，相邻中心相距 $${qv(H_E / (B * Ly), "nm")}$，彼此大量重叠：它们在长条上构成连续的能级。✓`,
      ),
    };
  },
);

/** DIA is e²a₀²/(12mₑ) in µeV per tesla squared. */
const DIA = 4.101e-5;

/** diaShiftCases are the principal quantum number of a hydrogen ns state and the field in tesla. */
const diaShiftCases: readonly (readonly [number, number])[] = [
  [20, 1],
  [25, 0.5],
  [30, 0.2],
  [30, 1],
  [40, 0.1],
  [40, 0.5],
  [50, 0.1],
  [50, 0.2],
  [35, 0.3],
  [45, 0.15],
  [60, 0.05],
  [15, 2],
];

const diaShiftKP = quantityKP(
  "diamagnetic-shift-of-an-s-state",
  t("The diamagnetic shift of an s state", "s 态的抗磁位移"),
  both(
    magneticIntro,
    `In the symmetric gauge, $\\mathbf A = \\frac12\\mathbf B \\times \\mathbf r$, the Hamiltonian of an atom in a field gains two terms: the paramagnetic $\\frac{eB}{2m}L_z$ and the **diamagnetic**

$$H_{\\text{dia}} = \\frac{e^{2}B^{2}}{8m}(x^{2} + y^{2}).$$

In an $s$ state $L_z = 0$, so only the second acts, and for a spherical state $\\langle x^{2} + y^{2}\\rangle = \\frac23\\langle r^{2}\\rangle$:

$$\\Delta E = \\frac{e^{2}B^{2}}{12m}\\langle r^{2}\\rangle, \\qquad \\langle r^{2}\\rangle_{ns} = \\frac{n^{2}}{2}(5n^{2} + 1)a_0^{2}.$$

It always raises the energy and grows as $n^{4}$: negligible in the ground state, it dominates the spectra of Rydberg atoms in a field.

> **Watch out.** Only the two components across the field count: $\\langle x^{2} + y^{2}\\rangle = \\frac23\\langle r^{2}\\rangle$.`,
    `在对称规范 $\\mathbf A = \\frac12\\mathbf B \\times \\mathbf r$ 中，磁场中原子的哈密顿量多出两项：顺磁项 $\\frac{eB}{2m}L_z$ 和**抗磁项**

$$H_{\\text{dia}} = \\frac{e^{2}B^{2}}{8m}(x^{2} + y^{2})。$$

在 $s$ 态中 $L_z = 0$，只有后者起作用；对球对称的态 $\\langle x^{2} + y^{2}\\rangle = \\frac23\\langle r^{2}\\rangle$：

$$\\Delta E = \\frac{e^{2}B^{2}}{12m}\\langle r^{2}\\rangle, \\qquad \\langle r^{2}\\rangle_{ns} = \\frac{n^{2}}{2}(5n^{2} + 1)a_0^{2}。$$

它总是使能量升高，按 $n^{4}$ 增长：在基态中可以忽略，在磁场中的里德伯原子光谱中却占主导。

> **注意。** 只有垂直于磁场的两个分量起作用：$\\langle x^{2} + y^{2}\\rangle = \\frac23\\langle r^{2}\\rangle$。`,
  ),
  diaShiftCases,
  ([n, B]) => {
    const r2 = ((n * n) / 2) * (5 * n * n + 1);
    const value = DIA * B * B * r2;
    return {
      prompt: t(
        `By how much does a field of $${B}\\ \\mathrm{T}$ raise the $${n}s$ level of hydrogen? ($\\frac{e^{2}a_0^{2}}{12m_e} = 4.101 \\times 10^{-5}\\ \\mathrm{\\mu eV/T^{2}}$)`,
        `$${B}\\ \\mathrm{T}$ 的磁场使氢原子的 $${n}s$ 能级升高多少？（$\\frac{e^{2}a_0^{2}}{12m_e} = 4.101 \\times 10^{-5}\\ \\mathrm{\\mu eV/T^{2}}$）`,
      ),
      answer: value,
      unit: "µeV",
      mistakes: [
        miss(value * 1.5, "Only x² + y² counts: take (2/3)⟨r²⟩, not ⟨r²⟩.", "只有 x² + y² 起作用：取 (2/3)⟨r²⟩，不是 ⟨r²⟩。"),
        miss(value * 0.4, "⟨r²⟩ of an ns state is (n²/2)(5n² + 1)a₀², not n⁴a₀².", "ns 态的 ⟨r²⟩ 是 (n²/2)(5n² + 1)a₀²，不是 n⁴a₀²。"),
        miss(value / B, "The shift goes as B².", "位移与 B² 成正比。"),
      ],
      reason: t(
        `$\\langle r^{2}\\rangle = \\frac{${n * n}}{2}(${5 * n * n + 1})a_0^{2} = ${sh(r2)}\\,a_0^{2}$, so

$$\\Delta E = 4.101 \\times 10^{-5} \\times ${B}^{2} \\times ${sh(r2)}\\ \\mathrm{\\mu eV} \\approx ${qv(value, "µeV")}.$$`,
        `$\\langle r^{2}\\rangle = \\frac{${n * n}}{2}(${5 * n * n + 1})a_0^{2} = ${sh(r2)}\\,a_0^{2}$，所以

$$\\Delta E = 4.101 \\times 10^{-5} \\times ${B}^{2} \\times ${sh(r2)}\\ \\mathrm{\\mu eV} \\approx ${qv(value, "µeV")}。$$`,
      ),
      check: t(
        `The ground state in the same field would shift by only $${qv(DIA * B * B * 3, "µeV")}$: the shift grows as $n^{4}$. ✓`,
        `同样的磁场中，基态只移动 $${qv(DIA * B * B * 3, "µeV")}$：位移按 $n^{4}$ 增长。✓`,
      ),
    };
  },
);

/** chargedParticleInAMagneticField teaches a charge in a uniform field: the magnetic length, orbit centres in the Landau gauge and the diamagnetic shift. */
export const chargedParticleInAMagneticField: TopicDef = {
  id: "charged-particle-in-a-magnetic-field",
  title: t("A Charged Particle in a Magnetic Field", "磁场中的带电粒子"),
  summary: t(
    "Write the Hamiltonian of a charge with the vector potential: find the magnetic length 25.66 nm/√B, the orbit centres x₀ = jh/eBL_y of Landau-gauge states, and the diamagnetic shift e²B²⟨r²⟩/12m of an s state.",
    "用矢势写出带电粒子的哈密顿量：求磁长度 25.66 nm/√B、朗道规范中各态的轨道中心 x₀ = jh/eBL_y，以及 s 态的抗磁位移 e²B²⟨r²⟩/12m。",
  ),
  strand: "modern",
  prerequisites: ["landau-levels"],
  encompasses: [],
  intro: t(
    `A magnetic field does no work, yet it changes the quantum states of a charge completely. In the Hamiltonian it enters not as a force but through the vector potential, and the choice of gauge decides what the states look like.

In the Landau gauge, momentum along one direction becomes position along the other; in the symmetric gauge, an atom's energy picks up a term that grows with the square of the field and of its size.

In this lesson you compute the magnetic length, the orbit centres of Landau-gauge states and the diamagnetic shift of an atom.`,
    `磁场不做功，却完全改变了带电粒子的量子态。它进入哈密顿量的方式不是力，而是矢势，规范的选择决定了态的样子。

在朗道规范中，沿一个方向的动量变成沿另一个方向的位置；在对称规范中，原子的能量多出一项，它随磁场和原子尺度的平方增长。

这节课计算磁长度、朗道规范中各态的轨道中心，以及原子的抗磁位移。`,
  ),
  knowledgePoints: [lengthKP, centreKP, diaShiftKP],
};

// Rigid rotors and particles on a ring

const rotorIntro = t(
  `A body that turns without changing shape is a **rigid rotor**. Its energy is all rotational, $\\frac{L_a^{2}}{2I_a} + \\frac{L_b^{2}}{2I_b} + \\frac{L_c^{2}}{2I_c}$ about its principal axes, and quantum mechanics quantizes the angular momentum. For a linear molecule, $E_J = BJ(J + 1)$ with the **rotational constant** $B = \\frac{\\hbar^{2}}{2I}$. A **symmetric top**, with two equal moments, has the levels

$$E_{JK} = BJ(J + 1) + (A - B)K^{2}, \\qquad K = -J, \\ldots, J,$$

where $K\\hbar$ is the angular momentum about the symmetry axis and $A = \\frac{\\hbar^{2}}{2I_\\parallel}$. For a flat, oblate top such as ammonia, $A$ is written $C$. The simplest rotor of all is a particle on a ring of radius $R$, with $E_m = \\frac{\\hbar^{2}m^{2}}{2mR^{2}}$, $m = 0, \\pm1, \\pm2, \\ldots$`,
  `转动时形状不变的物体是**刚性转子**。它的能量全是转动能，对各主轴为 $\\frac{L_a^{2}}{2I_a} + \\frac{L_b^{2}}{2I_b} + \\frac{L_c^{2}}{2I_c}$，量子力学使角动量量子化。对线形分子，$E_J = BJ(J + 1)$，**转动常数** $B = \\frac{\\hbar^{2}}{2I}$。**对称陀螺**有两个主转动惯量相等，能级为

$$E_{JK} = BJ(J + 1) + (A - B)K^{2}, \\qquad K = -J, \\ldots, J，$$

其中 $K\\hbar$ 是绕对称轴的角动量，$A = \\frac{\\hbar^{2}}{2I_\\parallel}$。对氨这样扁平的扁对称陀螺，$A$ 记作 $C$。最简单的转子是半径为 $R$ 的圆环上的粒子，$E_m = \\frac{\\hbar^{2}m^{2}}{2mR^{2}}$，$m = 0, \\pm1, \\pm2, \\ldots$`,
);

/** Top is a symmetric top: its formula, the constants B and A (or C) in meV, J and K. */
type Top = readonly [string, number, number, number, number];

/** topCases are levels of ammonia (oblate), methyl fluoride and methyl chloride (prolate). */
const topCases: readonly Top[] = [
  ["NH_3", 1.2329, 0.7723, 1, 1],
  ["NH_3", 1.2329, 0.7723, 2, 1],
  ["NH_3", 1.2329, 0.7723, 3, 3],
  ["NH_3", 1.2329, 0.7723, 2, 2],
  ["CH_3F", 0.1056, 0.6425, 1, 1],
  ["CH_3F", 0.1056, 0.6425, 3, 2],
  ["CH_3F", 0.1056, 0.6425, 4, 3],
  ["CH_3F", 0.1056, 0.6425, 5, 1],
  ["CH_3Cl", 0.05497, 0.6319, 2, 1],
  ["CH_3Cl", 0.05497, 0.6319, 5, 3],
  ["CH_3Cl", 0.05497, 0.6319, 3, 3],
  ["CH_3Cl", 0.05497, 0.6319, 4, 2],
];

const topKP = quantityKP(
  "energy-of-a-symmetric-top",
  t("The energy of a symmetric top", "对称陀螺的能量"),
  both(
    rotorIntro,
    `Since $L^{2} = L_\\perp^{2} + L_\\parallel^{2}$, the energy $\\frac{L_\\perp^{2}}{2I_\\perp} + \\frac{L_\\parallel^{2}}{2I_\\parallel}$ is $\\frac{L^{2}}{2I_\\perp} + \\left(\\frac{1}{2I_\\parallel} - \\frac{1}{2I_\\perp}\\right)L_\\parallel^{2}$, and with $L^{2} = J(J + 1)\\hbar^{2}$, $L_\\parallel = K\\hbar$:

$$E_{JK} = BJ(J + 1) + (A - B)K^{2}.$$

For a prolate top, like a cigar, $A > B$ and levels rise with $|K|$; for an oblate top, like a disk, $C < B$ and they fall. Each level with $K \\ne 0$ is doubly degenerate, $\\pm K$.

> **Watch out.** The $K^{2}$ term has $A - B$, not $A$: part of the rotation about the axis is already in $BJ(J + 1)$.`,
    `由于 $L^{2} = L_\\perp^{2} + L_\\parallel^{2}$，能量 $\\frac{L_\\perp^{2}}{2I_\\perp} + \\frac{L_\\parallel^{2}}{2I_\\parallel}$ 等于 $\\frac{L^{2}}{2I_\\perp} + \\left(\\frac{1}{2I_\\parallel} - \\frac{1}{2I_\\perp}\\right)L_\\parallel^{2}$；代入 $L^{2} = J(J + 1)\\hbar^{2}$，$L_\\parallel = K\\hbar$：

$$E_{JK} = BJ(J + 1) + (A - B)K^{2}。$$

长对称陀螺像雪茄，$A > B$，能级随 $|K|$ 升高；扁对称陀螺像圆盘，$C < B$，能级随之降低。$K \\ne 0$ 的能级都是二重简并的，即 $\\pm K$。

> **注意。** $K^{2}$ 项的系数是 $A - B$，不是 $A$：绕轴转动的一部分已经包含在 $BJ(J + 1)$ 中。`,
  ),
  topCases,
  ([mol, B, A, J, K]) => {
    const value = B * J * (J + 1) + (A - B) * K * K;
    const oblate = A < B;
    const second = oblate ? "C" : "A";
    return {
      prompt: t(
        `The symmetric top $\\mathrm{${mol}}$ has $B = ${B}\\ \\mathrm{meV}$ and $${second} = ${A}\\ \\mathrm{meV}$. What is the rotational energy of its level $J = ${J}$, $K = ${K}$?`,
        `对称陀螺 $\\mathrm{${mol}}$ 的 $B = ${B}\\ \\mathrm{meV}$，$${second} = ${A}\\ \\mathrm{meV}$。它的 $J = ${J}$、$K = ${K}$ 能级的转动能是多少？`,
      ),
      answer: value,
      unit: "meV",
      mistakes: [
        miss(B * J * (J + 1) + A * K * K, `The K² term has ${second} − B, not ${second}.`, `K² 项的系数是 ${second} − B，不是 ${second}。`),
        miss(B * J * (J + 1), "Rotation about the symmetry axis adds (A − B)K².", "绕对称轴的转动还要加上 (A − B)K²。"),
        miss(B * J * (J + 1) + (A - B) * K, "Square K: the term is (A − B)K².", "K 要平方：这一项是 (A − B)K²。"),
      ],
      reason: t(
        `$$E = ${B} \\times ${J * (J + 1)} + (${A} - ${B}) \\times ${K * K} \\approx ${qv(value, "meV")}.$$`,
        `$$E = ${B} \\times ${J * (J + 1)} + (${A} - ${B}) \\times ${K * K} \\approx ${qv(value, "meV")}。$$`,
      ),
      check: t(
        `${oblate ? "Ammonia is oblate, $C < B$, so" : "The molecule is prolate, $A > B$, so"} the level with $K = ${K}$ lies ${oblate ? "below" : "above"} the one with $K = 0$, at $${qv(B * J * (J + 1), "meV")}$. ✓`,
        `${oblate ? "氨是扁对称陀螺，$C < B$，所以" : "这个分子是长对称陀螺，$A > B$，所以"} $K = ${K}$ 的能级${oblate ? "低于" : "高于"} $K = 0$ 的能级 $${qv(B * J * (J + 1), "meV")}$。✓`,
      ),
    };
  },
);

/** rotorRevivalCases are linear molecules and their rotational constants in meV. */
const rotorRevivalCases: readonly (readonly [string, number])[] = [
  ["N_2", 0.2477],
  ["O_2", 0.17825],
  ["CO_2", 0.04838],
  ["CO", 0.23944],
  ["HCl", 1.313],
  ["H_2", 7.544],
  ["D_2", 3.774],
  ["I_2", 0.004633],
  ["N_2O", 0.05195],
  ["OCS", 0.02516],
  ["CS_2", 0.01353],
  ["HF", 2.5986],
];

const rotorRevivalKP = quantityKP(
  "rotational-revival-time",
  t("The rotational revival time", "转动回复时间"),
  both(
    rotorIntro,
    `A short laser pulse kicks a molecule into a superposition of many $J$ levels, and the molecules line up for an instant, then dephase. Each level's phase turns as $e^{-iBJ(J + 1)t/\\hbar}$, and since $J(J + 1)$ is always even, all phases agree again after

$$T_{\\text{rev}} = \\frac{\\pi\\hbar}{B} = \\frac{h}{2B}.$$

The alignment then **revives**, exactly, and again every $T_{\\text{rev}}$; partial revivals appear at its fractions. With $h = 4.1357\\ \\mathrm{meV \\cdot ps}$, this is picoseconds for most molecules, and it measures $B$, and so the bond length, very precisely.

> **Watch out.** The revival time is $\\frac{h}{2B}$, not $\\frac{\\hbar}{2B}$, and not $\\frac{h}{B}$: $J(J + 1)$ being even halves it.`,
    `短激光脉冲把分子踢到许多 $J$ 能级的叠加态，分子在一瞬间排列整齐，随后失相。每个能级的相位按 $e^{-iBJ(J + 1)t/\\hbar}$ 转动；由于 $J(J + 1)$ 总是偶数，所有相位在

$$T_{\\text{rev}} = \\frac{\\pi\\hbar}{B} = \\frac{h}{2B}$$

之后重新一致。排列于是精确地**回复**，并且每隔 $T_{\\text{rev}}$ 重复一次；在它的分数处出现部分回复。用 $h = 4.1357\\ \\mathrm{meV \\cdot ps}$，对大多数分子这是几皮秒，它能非常精确地测出 $B$，从而测出键长。

> **注意。** 回复时间是 $\\frac{h}{2B}$，不是 $\\frac{\\hbar}{2B}$，也不是 $\\frac{h}{B}$：$J(J + 1)$ 为偶数使它减半。`,
  ),
  rotorRevivalCases,
  ([mol, B]) => {
    const value = H_EVFS / (2 * B);
    return {
      prompt: t(
        `Gas molecules of $\\mathrm{${mol}}$, with rotational constant $B = ${B}\\ \\mathrm{meV}$, are aligned by a short laser pulse. After how long does the alignment first fully revive? ($h = 4.1357\\ \\mathrm{meV \\cdot ps}$)`,
        `转动常数 $B = ${B}\\ \\mathrm{meV}$ 的气体分子 $\\mathrm{${mol}}$ 被短激光脉冲排列。排列在多长时间后第一次完全回复？（$h = 4.1357\\ \\mathrm{meV \\cdot ps}$）`,
      ),
      answer: value,
      unit: "ps",
      mistakes: [
        miss(value / (2 * Math.PI), "Use h, not ħ: T = πħ/B = h/2B.", "用 h，不是 ħ：T = πħ/B = h/2B。"),
        miss(
          value * 2,
          "J(J + 1) is always even, so the phases agree after h/2B, not h/B.",
          "J(J + 1) 总是偶数，所以相位在 h/2B 后就一致，不是 h/B。",
        ),
        miss(value / 2, "h/4B is the half revival; the full one comes at h/2B.", "h/4B 是半回复；完全回复在 h/2B。"),
      ],
      reason: t(
        `$$T_{\\text{rev}} = \\frac{h}{2B} = \\frac{4.1357}{2 \\times ${B}}\\ \\mathrm{ps} \\approx ${qv(value, "ps")}.$$`,
        `$$T_{\\text{rev}} = \\frac{h}{2B} = \\frac{4.1357}{2 \\times ${B}}\\ \\mathrm{ps} \\approx ${qv(value, "ps")}。$$`,
      ),
      check: t(
        `At $t = T_{\\text{rev}}$ each phase is $\\pi J(J + 1)$, a multiple of $2\\pi$ since $J(J + 1)$ is even. ${B > 1 ? "A light molecule turns fast, so its revival comes early." : "A heavier molecule turns slowly, so its revival comes late."} ✓`,
        `在 $t = T_{\\text{rev}}$ 时每个相位为 $\\pi J(J + 1)$，由于 $J(J + 1)$ 为偶数，它是 $2\\pi$ 的整数倍。${B > 1 ? "轻分子转得快，回复来得早。" : "较重的分子转得慢，回复来得晚。"}✓`,
      ),
    };
  },
);

/** ringCases are ring molecules: their names, the number of π electrons and the ring's radius in nm. */
const ringCases: readonly (readonly [string, string, number, number])[] = [
  ["benzene", "苯", 6, 0.139],
  ["the tropylium ion", "草鎓离子", 6, 0.161],
  ["the cyclopentadienyl anion", "环戊二烯负离子", 6, 0.119],
  ["the cyclooctatetraene dianion", "环辛四烯双负离子", 10, 0.183],
  ["[10]annulene", "[10]轮烯", 10, 0.227],
  ["[14]annulene", "[14]轮烯", 14, 0.315],
  ["[18]annulene", "[18]轮烯", 18, 0.403],
  ["[22]annulene", "[22]轮烯", 22, 0.492],
  ["a porphyrin-like ring", "类卟啉环", 18, 0.35],
  ["[26]annulene", "[26]轮烯", 26, 0.581],
  ["a ring", "一个环", 14, 0.25],
  ["a ring", "一个环", 10, 0.3],
];

const ringKP = quantityKP(
  "absorption-of-a-ring-of-electrons",
  t("The absorption of a ring of electrons", "环上电子的吸收"),
  both(
    rotorIntro,
    `The $\\pi$ electrons of a ring molecule move round it almost freely: a particle on a ring. Each $|m| > 0$ level holds four electrons ($\\pm m$, two spins) and $m = 0$ holds two, so $N = 4k + 2$ electrons fill the levels up to $m_{\\text{H}} = \\frac{N - 2}{4}$, Hückel's rule. The lowest absorption lifts one from $m_{\\text{H}}$ to $m_{\\text{H}} + 1$:

$$\\Delta E = \\frac{\\hbar^{2}}{2m_eR^{2}}(2m_{\\text{H}} + 1), \\qquad \\lambda = \\frac{hc}{\\Delta E},$$

with $\\frac{\\hbar^{2}}{2m_e} = 0.0381\\ \\mathrm{eV \\cdot nm^{2}}$. Larger rings absorb at longer wavelengths, from the ultraviolet of benzene towards the visible colours of porphyrins.

> **Watch out.** Count the degeneracy: four electrons for each $|m| \\ge 1$, so six electrons fill $m = 0$ and $|m| = 1$, not $m = 0, 1, 2$.`,
    `环状分子的 $\\pi$ 电子几乎自由地绕环运动：这是圆环上的粒子。每个 $|m| > 0$ 的能级容纳四个电子（$\\pm m$，两种自旋），$m = 0$ 容纳两个，所以 $N = 4k + 2$ 个电子填到 $m_{\\text{H}} = \\frac{N - 2}{4}$，即休克尔规则。最低的吸收把一个电子从 $m_{\\text{H}}$ 提到 $m_{\\text{H}} + 1$：

$$\\Delta E = \\frac{\\hbar^{2}}{2m_eR^{2}}(2m_{\\text{H}} + 1), \\qquad \\lambda = \\frac{hc}{\\Delta E}，$$

其中 $\\frac{\\hbar^{2}}{2m_e} = 0.0381\\ \\mathrm{eV \\cdot nm^{2}}$。环越大，吸收的波长越长，从苯的紫外移向卟啉的可见颜色。

> **注意。** 要计入简并：每个 $|m| \\ge 1$ 容纳四个电子，所以六个电子填满 $m = 0$ 和 $|m| = 1$，而不是 $m = 0, 1, 2$。`,
  ),
  ringCases,
  ([en, zh, N, R]) => {
    const m = (N - 2) / 4;
    const dE = (H2M * (2 * m + 1)) / (R * R);
    const value = HC_EVNM / dE;
    const flat = N / 2 - 1;
    return {
      prompt: t(
        `Treat the $${N}$ $\\pi$ electrons of ${en} as particles on a ring of radius $${R}\\ \\mathrm{nm}$. At what wavelength is its lowest absorption? ($\\frac{\\hbar^{2}}{2m_e} = 0.0381\\ \\mathrm{eV \\cdot nm^{2}}$, $hc = 1239.8\\ \\mathrm{eV \\cdot nm}$)`,
        `把${zh}的 $${N}$ 个 $\\pi$ 电子看作半径 $${R}\\ \\mathrm{nm}$ 的圆环上的粒子。它的最低吸收在什么波长？（$\\frac{\\hbar^{2}}{2m_e} = 0.0381\\ \\mathrm{eV \\cdot nm^{2}}$，$hc = 1239.8\\ \\mathrm{eV \\cdot nm}$）`,
      ),
      answer: value,
      unit: "nm",
      mistakes: [
        miss(
          (HC_EVNM * R * R) / (H2M * (2 * flat + 1)),
          "Each |m| ≥ 1 holds four electrons, not two: the top level is m = (N − 2)/4.",
          "每个 |m| ≥ 1 容纳四个电子，不是两个：最高能级为 m = (N − 2)/4。",
        ),
        miss(
          (HC_EVNM * R * R) / (H2M * (m + 1) ** 2),
          "The photon gives the difference of the two levels, (m + 1)² − m².",
          "光子提供的是两个能级之差 (m + 1)² − m²。",
        ),
        miss((HC_EVNM * R * R) / (2 * H2M * (2 * m + 1)), "ħ²/2m is given; do not double it.", "已给出 ħ²/2m，不要再乘 2。"),
      ],
      reason: t(
        `$N = ${N}$ fills up to $m_{\\text{H}} = \\frac{${N} - 2}{4} = ${m}$. Then

$$\\Delta E = \\frac{0.0381 \\times ${2 * m + 1}}{${R}^{2}} \\approx ${qv(dE, "eV")}, \\qquad \\lambda = \\frac{1239.8}{${sh(dE)}} \\approx ${qv(value, "nm")}.$$`,
        `$N = ${N}$ 填到 $m_{\\text{H}} = \\frac{${N} - 2}{4} = ${m}$。于是

$$\\Delta E = \\frac{0.0381 \\times ${2 * m + 1}}{${R}^{2}} \\approx ${qv(dE, "eV")}, \\qquad \\lambda = \\frac{1239.8}{${sh(dE)}} \\approx ${qv(value, "nm")}。$$`,
      ),
      check: t(
        `${value < 400 ? "The absorption lies in the ultraviolet, so the molecule is colourless." : "The absorption reaches the visible, so the molecule is coloured."} Larger rings and more electrons push it to longer wavelengths. ✓`,
        `${value < 400 ? "吸收在紫外区，所以分子无色。" : "吸收进入可见区，所以分子有颜色。"}环越大、电子越多，吸收波长越长。✓`,
      ),
    };
  },
);

/** rigidRotorsAndParticlesOnARing teaches rigid rotors: symmetric tops, rotational revivals and the absorption of ring molecules. */
export const rigidRotorsAndParticlesOnARing: TopicDef = {
  id: "rigid-rotors-and-particles-on-a-ring",
  title: t("Rigid Rotors and Particles on a Ring", "刚性转子与圆环上的粒子"),
  summary: t(
    "Quantize rigid rotation: find the levels BJ(J + 1) + (A − B)K² of a symmetric top, the revival time h/2B of aligned molecules, and the absorption of ring molecules from a particle on a ring.",
    "把刚性转动量子化：求对称陀螺的能级 BJ(J + 1) + (A − B)K²、排列分子的回复时间 h/2B，并由圆环上的粒子求环状分子的吸收。",
  ),
  strand: "modern",
  prerequisites: ["orbital-angular-momentum", "molecular-bonds-and-rotational-spectra"],
  encompasses: [],
  intro: t(
    `Molecules turn, and their turning is quantized like an electron's orbit. A linear molecule has one rotational constant; a molecule like ammonia, symmetric about an axis, has two, and a second quantum number for rotation about that axis.

The quantized rotation has striking consequences: molecules aligned by a laser pulse come back into line, all at once, at a time set by one constant. And electrons running round a ring molecule behave as a rotor too, which sets the colour of the molecule.

In this lesson you compute the levels of symmetric tops, the revival time of aligned molecules and the absorption of ring molecules.`,
    `分子会转动，它们的转动像电子的轨道一样是量子化的。线形分子有一个转动常数；氨这样绕某轴对称的分子有两个，并且绕该轴的转动还有第二个量子数。

量子化的转动有惊人的后果：被激光脉冲排列的分子，会在由一个常数决定的时刻同时重新排列整齐。绕环状分子运动的电子也表现为转子，这决定了分子的颜色。

这节课计算对称陀螺的能级、排列分子的回复时间，以及环状分子的吸收。`,
  ),
  knowledgePoints: [topKP, rotorRevivalKP, ringKP],
};

// Rotations of angular momentum states

const rotateIntro = t(
  `Measuring an angular momentum along a new axis $\\hat n$, at angle $\\theta$ to $z$, is the same as rotating the state by $-\\theta$ and measuring along $z$; the rotation operator is $R(\\theta) = e^{-iJ_y\\theta/\\hbar}$. Its matrix elements in a multiplet $j$ are the **Wigner $d$-functions**, $d^{j}_{m'm}(\\theta) = \\langle j\\,m'|R(\\theta)|j\\,m\\rangle$, so the probability of finding $m'$ along $\\hat n$ in the state $|j\\,m\\rangle$ is $|d^{j}_{m'm}(\\theta)|^{2}$.

The state $|j\\,j\\rangle$, fully along $z$, behaves like $2j$ spin-$\\frac12$ particles all pointing up. Each has probability $p = \\cos^{2}\\frac{\\theta}{2}$ of being found up along $\\hat n$, independently, so the number found down along $\\hat n$ follows a **binomial** distribution with $2j$ trials.`,
  `沿与 $z$ 成角 $\\theta$ 的新轴 $\\hat n$ 测量角动量，等价于把态转过 $-\\theta$ 再沿 $z$ 测量；转动算符为 $R(\\theta) = e^{-iJ_y\\theta/\\hbar}$。它在多重态 $j$ 中的矩阵元是 **Wigner $d$ 函数**，$d^{j}_{m'm}(\\theta) = \\langle j\\,m'|R(\\theta)|j\\,m\\rangle$，所以在态 $|j\\,m\\rangle$ 中沿 $\\hat n$ 测得 $m'$ 的概率为 $|d^{j}_{m'm}(\\theta)|^{2}$。

完全沿 $z$ 的态 $|j\\,j\\rangle$ 就像 $2j$ 个都朝上的自旋 $\\frac12$ 粒子。每个粒子沿 $\\hat n$ 朝上的概率为 $p = \\cos^{2}\\frac{\\theta}{2}$，彼此独立，所以沿 $\\hat n$ 朝下的个数服从 $2j$ 次试验的**二项分布**。`,
);

/** tiltCases are j and the angle θ in degrees. */
const tiltCases: readonly (readonly [number, number])[] = [
  [0.5, 60],
  [1, 60],
  [1.5, 45],
  [2, 30],
  [1, 90],
  [2.5, 40],
  [3, 30],
  [0.5, 120],
  [1.5, 90],
  [2, 60],
  [1, 120],
  [3.5, 20],
];

const stayKP = quantityKP(
  "probability-of-the-top-state-along-a-tilted-axis",
  t("The probability of the top state along a tilted axis", "沿倾斜轴测得最高态的概率"),
  both(
    rotateIntro,
    `For the state $|j\\,j\\rangle$ to be found with $m' = j$ along $\\hat n$, all $2j$ spin-$\\frac12$ parts must be found up:

$$P(m' = j) = \\left|d^{j}_{jj}(\\theta)\\right|^{2} = \\left(\\cos^{2}\\frac{\\theta}{2}\\right)^{2j} = \\cos^{4j}\\frac{\\theta}{2}.$$

Larger spins are more sensitive to the tilt: at $\\theta = 90°$ a spin $\\frac12$ stays up half the time, a spin $3$ only once in $64$.

> **Watch out.** The power is $4j$: $2j$ parts, each with probability $\\cos^{2}\\frac{\\theta}{2}$, not $\\cos\\frac{\\theta}{2}$.`,
    `要在态 $|j\\,j\\rangle$ 中沿 $\\hat n$ 测得 $m' = j$，$2j$ 个自旋 $\\frac12$ 部分都必须朝上：

$$P(m' = j) = \\left|d^{j}_{jj}(\\theta)\\right|^{2} = \\left(\\cos^{2}\\frac{\\theta}{2}\\right)^{2j} = \\cos^{4j}\\frac{\\theta}{2}。$$

自旋越大，对倾斜越敏感：在 $\\theta = 90°$ 时，自旋 $\\frac12$ 有一半时间朝上，自旋 $3$ 只有 $64$ 次中的一次。

> **注意。** 幂次是 $4j$：$2j$ 个部分，每个的概率是 $\\cos^{2}\\frac{\\theta}{2}$，不是 $\\cos\\frac{\\theta}{2}$。`,
  ),
  tiltCases,
  ([j, deg]) => {
    const c2 = Math.cos((deg * DEG) / 2) ** 2;
    const value = c2 ** (2 * j);
    return {
      prompt: t(
        `A particle of spin $j = ${half(j)}$ is in the state $m = ${half(j)}$ along $z$. Its spin is then measured along an axis at $${deg}°$ to $z$. What is the probability of the result $m' = ${half(j)}$?`,
        `自旋 $j = ${half(j)}$ 的粒子处于沿 $z$ 的 $m = ${half(j)}$ 态。随后沿与 $z$ 成 $${deg}°$ 的轴测量它的自旋。得到 $m' = ${half(j)}$ 的概率是多少？`,
      ),
      answer: value,
      unit: "",
      mistakes: [
        miss(c2 ** j, "The power is 4j of cos(θ/2): 2j parts, each cos²(θ/2).", "cos(θ/2) 的幂次是 4j：2j 个部分，每个 cos²(θ/2)。"),
        miss(
          c2,
          "cos²(θ/2) is spin ½'s answer; a larger spin has 2j parts that must all stay up.",
          "cos²(θ/2) 是自旋 ½ 的答案；更大的自旋有 2j 个部分，必须都朝上。",
        ),
        miss(Math.cos(deg * DEG) ** (2 * j), "Use the half angle θ/2.", "要用半角 θ/2。"),
      ],
      reason: t(
        `$\\cos^{2}\\frac{${deg}°}{2} \\approx ${sh(c2)}$, and $2j = ${2 * j}$ parts must all stay up:

$$P = (${sh(c2)})^{${2 * j}} \\approx ${sh(value)}.$$`,
        `$\\cos^{2}\\frac{${deg}°}{2} \\approx ${sh(c2)}$，$2j = ${2 * j}$ 个部分必须都朝上：

$$P = (${sh(c2)})^{${2 * j}} \\approx ${sh(value)}。$$`,
      ),
      check: t(
        `At $\\theta = 0$ the probability is $1$, and it falls faster with the angle the larger the spin. ✓`,
        `$\\theta = 0$ 时概率为 $1$；自旋越大，它随角度下降得越快。✓`,
      ),
    };
  },
);

/** stepCases are j ≥ 1/2 and the angle θ in degrees. */
const stepCases: readonly (readonly [number, number])[] = [
  [1, 60],
  [1.5, 45],
  [2, 30],
  [1, 90],
  [2.5, 40],
  [3, 30],
  [0.5, 60],
  [1.5, 90],
  [2, 60],
  [1, 120],
  [3.5, 20],
  [2.5, 70],
];

const stepKP = quantityKP(
  "probability-of-one-step-down-along-a-tilted-axis",
  t("The probability of one step down along a tilted axis", "沿倾斜轴测得低一级的概率"),
  both(
    rotateIntro,
    `To be found with $m' = j - 1$, exactly one of the $2j$ parts must be found down. That can be any one of them, so

$$P(m' = j - 1) = 2j\\cos^{4j - 2}\\frac{\\theta}{2}\\,\\sin^{2}\\frac{\\theta}{2}.$$

For spin $1$ this is $\\frac12\\sin^{2}\\theta$, the familiar $|d^{1}_{01}|^{2}$. The probabilities of all $m'$ follow the binomial law and add to one.

> **Watch out.** Count the $2j$ ways to choose which part is flipped.`,
    `要测得 $m' = j - 1$，$2j$ 个部分中必须恰好有一个朝下。可以是其中任何一个，所以

$$P(m' = j - 1) = 2j\\cos^{4j - 2}\\frac{\\theta}{2}\\,\\sin^{2}\\frac{\\theta}{2}。$$

对自旋 $1$，这就是 $\\frac12\\sin^{2}\\theta$，即熟悉的 $|d^{1}_{01}|^{2}$。所有 $m'$ 的概率服从二项分布，总和为一。

> **注意。** 要计入从 $2j$ 个部分中选出翻转者的 $2j$ 种方式。`,
  ),
  stepCases,
  ([j, deg]) => {
    const c2 = Math.cos((deg * DEG) / 2) ** 2;
    const s2 = 1 - c2;
    const value = 2 * j * c2 ** (2 * j - 1) * s2;
    return {
      prompt: t(
        `A particle of spin $j = ${half(j)}$ is in the state $m = ${half(j)}$ along $z$. Its spin is then measured along an axis at $${deg}°$ to $z$. What is the probability of the result $m' = ${half(j - 1)}$?`,
        `自旋 $j = ${half(j)}$ 的粒子处于沿 $z$ 的 $m = ${half(j)}$ 态。随后沿与 $z$ 成 $${deg}°$ 的轴测量它的自旋。得到 $m' = ${half(j - 1)}$ 的概率是多少？`,
      ),
      answer: value,
      unit: "",
      mistakes: [
        miss(
          c2 ** (2 * j - 1) * s2,
          "Any one of the 2j parts can be the flipped one: multiply by 2j.",
          "2j 个部分中任何一个都可以是翻转的那个：要乘以 2j。",
        ),
        miss(1 - c2 ** (2 * j), "1 − P(m' = j) counts every lower m', not only j − 1.", "1 − P(m' = j) 包含所有更低的 m'，不只是 j − 1。"),
        miss(2 * j * Math.cos(deg * DEG) ** (4 * j - 2) * Math.sin(deg * DEG) ** 2, "Use the half angle θ/2.", "要用半角 θ/2。"),
      ],
      reason: t(
        `$\\cos^{2}\\frac{\\theta}{2} \\approx ${sh(c2)}$ and $\\sin^{2}\\frac{\\theta}{2} \\approx ${sh(s2)}$; one of $${2 * j}$ parts is flipped:

$$P = ${2 * j} \\times (${sh(c2)})^{${2 * j - 1}} \\times ${sh(s2)} \\approx ${sh(value)}.$$`,
        `$\\cos^{2}\\frac{\\theta}{2} \\approx ${sh(c2)}$，$\\sin^{2}\\frac{\\theta}{2} \\approx ${sh(s2)}$；$${2 * j}$ 个部分中翻转一个：

$$P = ${2 * j} \\times (${sh(c2)})^{${2 * j - 1}} \\times ${sh(s2)} \\approx ${sh(value)}。$$`,
      ),
      check: t(
        `Together with $P(m' = ${half(j)}) \\approx ${sh(c2 ** (2 * j))}$ this makes $${sh(value + c2 ** (2 * j))}$, no more than $1$; the rest goes to lower $m'$. ✓`,
        `加上 $P(m' = ${half(j)}) \\approx ${sh(c2 ** (2 * j))}$ 共 $${sh(value + c2 ** (2 * j))}$，不超过 $1$；其余归于更低的 $m'$。✓`,
      ),
    };
  },
);

/** squareCases are j, m and the angle θ in degrees. */
const squareCases: readonly (readonly [number, number, number])[] = [
  [1, 0, 60],
  [1, 1, 90],
  [1.5, 0.5, 45],
  [2, 1, 60],
  [2, 0, 30],
  [2.5, 1.5, 90],
  [3, 2, 45],
  [1, 1, 30],
  [1.5, 1.5, 60],
  [2, 2, 90],
  [3, 0, 60],
  [2.5, 0.5, 30],
];

const squareKP = quantityKP(
  "mean-square-component-along-a-tilted-axis",
  t("The mean square component along a tilted axis", "沿倾斜轴分量的平方平均"),
  both(
    rotateIntro,
    `In the state $|j\\,m\\rangle$ the component along $\\hat n = (\\sin\\theta, 0, \\cos\\theta)$ is $J_n = J_x\\sin\\theta + J_z\\cos\\theta$. Since $\\langle J_x\\rangle = 0$, $\\langle J_xJ_z + J_zJ_x\\rangle = 0$ and, by symmetry, $\\langle J_x^{2}\\rangle = \\frac12\\langle J_x^{2} + J_y^{2}\\rangle = \\frac{\\hbar^{2}}{2}\\left[j(j + 1) - m^{2}\\right]$,

$$\\frac{\\langle J_n^{2}\\rangle}{\\hbar^{2}} = m^{2}\\cos^{2}\\theta + \\frac12\\left[j(j + 1) - m^{2}\\right]\\sin^{2}\\theta.$$

Even when $\\langle J_n\\rangle = m\\hbar\\cos\\theta$ vanishes, the square does not: the components across $z$ are never zero.

> **Watch out.** Across $z$ only $j(j + 1) - m^{2}$ remains, shared equally between $x$ and $y$.`,
    `在态 $|j\\,m\\rangle$ 中，沿 $\\hat n = (\\sin\\theta, 0, \\cos\\theta)$ 的分量为 $J_n = J_x\\sin\\theta + J_z\\cos\\theta$。由于 $\\langle J_x\\rangle = 0$，$\\langle J_xJ_z + J_zJ_x\\rangle = 0$，并由对称性 $\\langle J_x^{2}\\rangle = \\frac12\\langle J_x^{2} + J_y^{2}\\rangle = \\frac{\\hbar^{2}}{2}\\left[j(j + 1) - m^{2}\\right]$，

$$\\frac{\\langle J_n^{2}\\rangle}{\\hbar^{2}} = m^{2}\\cos^{2}\\theta + \\frac12\\left[j(j + 1) - m^{2}\\right]\\sin^{2}\\theta。$$

即使 $\\langle J_n\\rangle = m\\hbar\\cos\\theta$ 为零，平方也不为零：垂直于 $z$ 的分量从不为零。

> **注意。** 垂直于 $z$ 的部分只剩 $j(j + 1) - m^{2}$，由 $x$ 和 $y$ 平分。`,
  ),
  squareCases,
  ([j, m, deg]) => {
    const c = Math.cos(deg * DEG);
    const s = Math.sin(deg * DEG);
    const across = j * (j + 1) - m * m;
    const value = m * m * c * c + 0.5 * across * s * s;
    return {
      prompt: t(
        `A particle is in the state $|j\\,m\\rangle = |${half(j)}, ${half(m)}\\rangle$ along $z$. What is $\\frac{\\langle J_n^{2}\\rangle}{\\hbar^{2}}$ for the component along an axis at $${deg}°$ to $z$?`,
        `粒子处于沿 $z$ 的态 $|j\\,m\\rangle = |${half(j)}, ${half(m)}\\rangle$。沿与 $z$ 成 $${deg}°$ 的轴的分量，其 $\\frac{\\langle J_n^{2}\\rangle}{\\hbar^{2}}$ 是多少？`,
      ),
      answer: value,
      unit: "",
      mistakes: [
        miss(
          m * m * c * c,
          "⟨J_n⟩² is not ⟨J_n²⟩: the components across z add ½[j(j + 1) − m²]sin²θ.",
          "⟨J_n⟩² 不是 ⟨J_n²⟩：垂直于 z 的分量还要加上 ½[j(j + 1) − m²]sin²θ。",
        ),
        miss(
          m * m * c * c + across * s * s,
          "J_x² gets only half of j(j + 1) − m²; J_y² has the other half.",
          "J_x² 只得到 j(j + 1) − m² 的一半；另一半属于 J_y²。",
        ),
        miss(
          m * m * c * c + 0.5 * j * (j + 1) * s * s,
          "Across z, subtract m²: ⟨J_x² + J_y²⟩ = [j(j + 1) − m²]ħ².",
          "垂直于 z 的部分要减去 m²：⟨J_x² + J_y²⟩ = [j(j + 1) − m²]ħ²。",
        ),
      ],
      reason: t(
        `$m^{2} = ${sh(m * m)}$ and $j(j + 1) - m^{2} = ${sh(across)}$:

$$\\frac{\\langle J_n^{2}\\rangle}{\\hbar^{2}} = ${sh(m * m)}\\cos^{2}${deg}° + \\tfrac12(${sh(across)})\\sin^{2}${deg}° \\approx ${sh(value)}.$$`,
        `$m^{2} = ${sh(m * m)}$，$j(j + 1) - m^{2} = ${sh(across)}$：

$$\\frac{\\langle J_n^{2}\\rangle}{\\hbar^{2}} = ${sh(m * m)}\\cos^{2}${deg}° + \\tfrac12(${sh(across)})\\sin^{2}${deg}° \\approx ${sh(value)}。$$`,
      ),
      check: t(
        `The value lies between $m^{2} = ${sh(m * m)}$ (along $z$) and $\\frac12[j(j + 1) - m^{2}] = ${sh(across / 2)}$ (across it), as a mixture of the two must. ✓`,
        `结果介于 $m^{2} = ${sh(m * m)}$（沿 $z$）与 $\\frac12[j(j + 1) - m^{2}] = ${sh(across / 2)}$（垂直于 $z$）之间，正如两者的混合所应有。✓`,
      ),
    };
  },
);

/** rotationsOfAngularMomentumStates teaches how angular momentum states look along a tilted axis: Wigner d-functions for the top state and mean square components. */
export const rotationsOfAngularMomentumStates: TopicDef = {
  id: "rotations-of-angular-momentum-states",
  title: t("Rotations of Angular Momentum States", "角动量态的转动"),
  summary: t(
    "Measure an angular momentum along a tilted axis: find the probabilities cos^(4j)(θ/2) and 2j cos^(4j−2)(θ/2) sin²(θ/2) for the top state and the one below it, and the mean square component m²cos²θ + ½[j(j + 1) − m²]sin²θ.",
    "沿倾斜轴测量角动量：求最高态与低一级的概率 cos^(4j)(θ/2) 和 2j cos^(4j−2)(θ/2) sin²(θ/2)，以及分量的平方平均 m²cos²θ + ½[j(j + 1) − m²]sin²θ。",
  ),
  strand: "modern",
  prerequisites: ["spin-one-and-higher-spins"],
  encompasses: [],
  intro: t(
    `A state with a definite angular momentum along $z$ has no definite component along any other axis. Measured along a tilted axis it gives a spread of results, with probabilities set by the angle and by the size of the spin.

For the state pointing fully along $z$ there is a simple picture: a spin $j$ acts like $2j$ spin-halves all pointing the same way, and the probabilities are those of flipping some of them.

In this lesson you find the probabilities of the top results along a tilted axis, and the mean square of the tilted component for any state.`,
    `沿 $z$ 有确定角动量的态，沿其他任何轴都没有确定的分量。沿倾斜轴测量会给出一系列结果，其概率由角度和自旋大小决定。

对于完全沿 $z$ 的态有一个简单的图像：自旋 $j$ 就像 $2j$ 个指向相同的自旋 ½，各种概率就是其中一些翻转的概率。

这节课求沿倾斜轴测得最高几个结果的概率，以及任意态的倾斜分量的平方平均。`,
  ),
  knowledgePoints: [stayKP, stepKP, squareKP],
};
