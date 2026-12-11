import type { Figure, KnowledgePointDef, Problem, Rng, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import { choiceProblem, type GraphMark, graph, qty, quantityProblem, show } from "@ga/subject-physics";

/** ten is a power of ten as an exact Q. */
const ten = (n: number) => Q.of(10).pow(n);
/** sci reads a floating-point result as an exact Q to ten significant figures. */
function sci(x: number): Q {
  const [m = "0", ex = "0"] = x.toExponential(9).split("e");
  return Q.parse(m).mul(ten(Number(ex)));
}
/** s writes a floating-point value as LaTeX to `d` significant figures, three by default. */
const s = (x: number, d = 3) => show(sci(x), d);
/** sq writes a floating-point value with its unit as LaTeX to three significant figures. */
const sq = (x: number, unit: string, d = 3) => qty(sci(x), unit, d);

/** c is the speed of light, h Planck's constant, hbar h/2π and e the elementary charge, in SI units. */
const c = 3e8;
const h = 6.63e-34;
const hbar = 1.055e-34;
const e = 1.6e-19;
/** kEv is Boltzmann's constant in eV/K, muB the Bohr magneton in J/T, a0 the Bohr radius in pm and u the atomic mass unit in MeV. */
const kEv = 8.62e-5;
const muB = 9.27e-24;
const a0 = 52.9;
const uMeV = 931.5;

/** Mistake is a wrong value a typical slip gives, with why, and its unit when it differs from the answer's. */
interface Mistake {
  readonly value: Q;
  readonly why: Text;
  readonly unit?: string;
}
/** slip builds a Mistake from a floating-point value. */
const slip = (x: number, why: Text, unit?: string): Mistake => ({ value: sci(x), why, ...(unit !== undefined && { unit }) });

/** ask builds a quantity problem from a floating-point answer. */
const ask = (prompt: Text, answer: number, unit: string, mistakes: readonly Mistake[], solution: Text): Problem =>
  quantityProblem({ prompt, answer: sci(answer), unit, mistakes: mistakes.filter((m) => !m.value.isZero() || answer !== 0), solution });

/** fig builds a Figure. */
const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });

/** Fact is a question with one right answer, its wrong options, why the answer holds, and perhaps a figure. */
interface Fact {
  readonly q: Text;
  readonly a: Text;
  readonly wrong: readonly Text[];
  readonly why: Text;
  readonly figure?: Figure;
}

/** fact builds a Fact from English and Chinese pairs. */
const fact = (
  q: [string, string],
  a: [string, string],
  wrong: readonly [string, string][],
  why: [string, string],
  figure?: Figure,
): Fact => ({
  q: t(...q),
  a: t(...a),
  wrong: wrong.map((w) => t(...w)),
  why: t(...why),
  ...(figure && { figure }),
});

/** factProblem asks one fact as a choice, every wrong option explained by the fact's reason. */
function factProblem(rng: Rng, f: Fact, check: Text): Problem {
  const problem = choiceProblem(rng, {
    prompt: f.q,
    correct: f.a,
    wrong: f.wrong.map((text) => ({ text, why: f.why })),
    solution: t(
      `${f.why.en} So the answer is **${f.a.en}**.

**Check.** ${check.en} ✓`,
      `${f.why["zh-CN"]}所以答案是**${f.a["zh-CN"]}**。

**检验。** ${check["zh-CN"]}✓`,
    ),
  });
  return f.figure ? { ...problem, figure: f.figure } : problem;
}

const hbarTex = "\\hbar = 1.055 \\times 10^{-34}\\ \\mathrm{J \\cdot s}";

// ---------------------------------------------------------------- the Schrödinger hydrogen atom

/** radialCurve samples a radial probability density, in units of 1/a₀, from r = 0 to 12a₀. */
const radialCurve = (p: (x: number) => number): [number, number][] =>
  Array.from({ length: 121 }, (_, i) => [i / 10, p(i / 10)] as [number, number]);

const radialFigure = fig(
  graph({ xMax: 12, xStep: 1, yMin: 0, yMax: 0.6, yStep: 0.1, xName: "r/a₀", yName: "P·a₀", xLabelEvery: 2, yLabelEvery: 1 }, [
    { kind: "line", points: radialCurve((x) => 4 * x * x * Math.exp(-2 * x)), accent: true },
    { kind: "line", points: radialCurve((x) => (x ** 4 * Math.exp(-x)) / 24) },
    { kind: "guide", at: [1, 4 * Math.exp(-2)] },
    { kind: "guide", at: [4, (256 * Math.exp(-4)) / 24] },
    { kind: "label", at: [1, 4 * Math.exp(-2)], text: "1s", dir: "ne" },
    { kind: "label", at: [4, (256 * Math.exp(-4)) / 24], text: "2p", dir: "n" },
  ]),
  "The radial probability density P(r) of hydrogen against r in units of a₀. The 1s curve rises from zero to a peak of about 0.54 at r = a₀ and falls away; the 2p curve is lower and broader, peaking at r = 4a₀. Dashed guides mark both peaks.",
  "氢原子的径向概率密度 P(r) 随 r（以 a₀ 为单位）的变化。1s 曲线从零升起，在 r = a₀ 处达到约 0.54 的峰值后下降；2p 曲线更低更宽，峰值在 r = 4a₀。虚线标出两个峰。",
);

/** shellCases are a radius in units of a₀ and a shell thickness in pm. */
const shellCases: readonly (readonly [number, number])[] = [
  [1, 1],
  [0.5, 1],
  [2, 1],
  [1.5, 0.5],
  [3, 2],
  [0.25, 0.5],
  [1, 0.2],
  [2.5, 1],
  [4, 2],
  [0.75, 1],
  [1.25, 0.3],
  [5, 5],
];

const radialDensity: KnowledgePointDef = {
  id: "radial-probability-density",
  title: t("The radial probability density", "径向概率密度"),
  explanation: t(
    `Schrödinger's equation for hydrogen gives the ground state

$$\\psi_{1s} = \\frac{1}{\\sqrt{\\pi a_0^{3}}}\\,e^{-r/a_0},\\qquad a_0 = 52.9\\ \\mathrm{pm}.$$

The electron is not on an orbit but spread out as a cloud. The probability of finding it between $r$ and $r + \\mathrm{d}r$ is $|\\psi|^{2}$ times the volume of a thin shell, $4\\pi r^{2}\\,\\mathrm{d}r$, which defines the **radial probability density**

$$P(r) = 4\\pi r^{2}|\\psi|^{2} = \\frac{4r^{2}}{a_0^{3}}\\,e^{-2r/a_0}.$$

{{figure 0}}

For a thin shell of thickness $\\Delta r$, the probability is $P(r)\\,\\Delta r$. Writing $x = \\frac{r}{a_0}$, that is $4x^{2}e^{-2x}\\,\\frac{\\Delta r}{a_0}$.

> **Watch out.** $|\\psi|^{2}$ is largest at the nucleus, but $P(r)$ is zero there: the shells near the centre have almost no volume.`,
    `薛定谔方程给出氢原子的基态

$$\\psi_{1s} = \\frac{1}{\\sqrt{\\pi a_0^{3}}}\\,e^{-r/a_0},\\qquad a_0 = 52.9\\ \\mathrm{pm}.$$

电子不在轨道上，而是像云一样散开。在 $r$ 到 $r + \\mathrm{d}r$ 之间找到它的概率等于 $|\\psi|^{2}$ 乘以薄球壳的体积 $4\\pi r^{2}\\,\\mathrm{d}r$，由此定义**径向概率密度**

$$P(r) = 4\\pi r^{2}|\\psi|^{2} = \\frac{4r^{2}}{a_0^{3}}\\,e^{-2r/a_0}.$$

{{figure 0}}

对厚度为 $\\Delta r$ 的薄球壳，概率为 $P(r)\\,\\Delta r$。记 $x = \\frac{r}{a_0}$，即 $4x^{2}e^{-2x}\\,\\frac{\\Delta r}{a_0}$。

> **注意。** $|\\psi|^{2}$ 在原子核处最大，但 $P(r)$ 在那里为零：靠近中心的球壳体积几乎为零。`,
  ),
  figures: [radialFigure],
  generate(rng) {
    const [x, dr] = rng.cycle(shellCases);
    const P = 4 * x * x * Math.exp(-2 * x) * (dr / a0);
    return ask(
      t(
        `An electron is in the ground state of hydrogen. What is the probability of finding it in a thin shell of thickness $${dr}\\ \\mathrm{pm}$ at radius $r = ${x}a_0$? (Take $a_0 = 52.9\\ \\mathrm{pm}$.)`,
        `电子处于氢原子基态。在半径 $r = ${x}a_0$ 处厚 $${dr}\\ \\mathrm{pm}$ 的薄球壳中找到它的概率是多少？（取 $a_0 = 52.9\\ \\mathrm{pm}$。）`,
      ),
      P,
      "",
      [
        slip(
          4 * x * x * Math.exp(-x) * (dr / a0),
          t("$|\\psi|^{2}$ carries $e^{-2r/a_0}$, the square of $e^{-r/a_0}$.", "$|\\psi|^{2}$ 含 $e^{-2r/a_0}$，是 $e^{-r/a_0}$ 的平方。"),
        ),
        slip(
          x * x * Math.exp(-2 * x) * (dr / a0),
          t(
            "$4\\pi r^{2} \\times \\frac{1}{\\pi a_0^{3}}$ leaves a factor 4.",
            "$4\\pi r^{2} \\times \\frac{1}{\\pi a_0^{3}}$ 留下因子 4。",
          ),
        ),
      ],
      t(
        `With $x = \\frac{r}{a_0} = ${x}$ and $\\frac{\\Delta r}{a_0} = \\frac{${dr}}{52.9} \\approx ${s(dr / a0, 4)}$:

$$P\\,\\Delta r = 4x^{2}e^{-2x}\\,\\frac{\\Delta r}{a_0} = 4 \\times ${x}^{2} \\times e^{-${2 * x}} \\times ${s(dr / a0, 4)} \\approx ${s(P)}.$$

**Check.** The shell is thin compared with $a_0$, so the probability is small; the largest values come near $r = a_0$. ✓`,
        `$x = \\frac{r}{a_0} = ${x}$，$\\frac{\\Delta r}{a_0} = \\frac{${dr}}{52.9} \\approx ${s(dr / a0, 4)}$：

$$P\\,\\Delta r = 4x^{2}e^{-2x}\\,\\frac{\\Delta r}{a_0} = 4 \\times ${x}^{2} \\times e^{-${2 * x}} \\times ${s(dr / a0, 4)} \\approx ${s(P)}.$$

**检验。** 球壳比 $a_0$ 薄得多，所以概率很小；最大值出现在 $r = a_0$ 附近。✓`,
      ),
    );
  },
};

/** RadiusCase is a state (n, with l = n − 1), a nuclear charge Z, and whether the most probable or the mean radius is asked. */
const radiusCases: readonly (readonly [number, number, "most" | "mean"])[] = [
  [1, 1, "most"],
  [2, 1, "most"],
  [1, 2, "most"],
  [3, 1, "most"],
  [1, 1, "mean"],
  [2, 2, "most"],
  [1, 3, "most"],
  [4, 1, "most"],
  [1, 2, "mean"],
  [3, 3, "most"],
  [1, 3, "mean"],
  [4, 2, "most"],
];
const stateName = ["", "1s", "2p", "3d", "4f"];
const ionName: Record<number, [string, string]> = {
  1: ["hydrogen", "氢原子"],
  2: ["the ion He⁺", "He⁺ 离子"],
  3: ["the ion Li²⁺", "Li²⁺ 离子"],
};

const probableRadius: KnowledgePointDef = {
  id: "most-probable-radius",
  title: t("The most probable and mean radius", "最可几半径与平均半径"),
  explanation: t(
    `The peak of $P(r)$ is where the electron is most likely to be found. For the ground state, setting $\\frac{\\mathrm{d}P}{\\mathrm{d}r} = 0$ in $r^{2}e^{-2r/a_0}$ gives $r = a_0$: Bohr's radius returns, now as the **most probable radius**.

For the states with the largest $l = n - 1$ (1s, 2p, 3d, 4f), $P(r) \\propto r^{2n}e^{-2r/(na_0)}$, whose peak is at

$$r = \\frac{n^{2}a_0}{Z},$$

where $Z$ is the nuclear charge of a one-electron ion such as He⁺ or Li²⁺. The **mean radius** is different from the peak because $P(r)$ has a long tail: for 1s it is $\\langle r \\rangle = \\frac{3a_0}{2Z}$.

> **Watch out.** The radius grows as $n^{2}$ and shrinks as $\\frac{1}{Z}$; and the mean is not the peak.`,
    `$P(r)$ 的峰值处是最可能找到电子的地方。对基态，令 $r^{2}e^{-2r/a_0}$ 的导数 $\\frac{\\mathrm{d}P}{\\mathrm{d}r} = 0$，得 $r = a_0$：玻尔半径重新出现，此时是**最可几半径**。

对 $l = n - 1$ 最大的那些状态（1s、2p、3d、4f），$P(r) \\propto r^{2n}e^{-2r/(na_0)}$，它的峰值在

$$r = \\frac{n^{2}a_0}{Z},$$

其中 $Z$ 是 He⁺、Li²⁺ 这类单电子离子的核电荷数。**平均半径**与峰值不同，因为 $P(r)$ 拖着长尾：1s 的平均半径为 $\\langle r \\rangle = \\frac{3a_0}{2Z}$。

> **注意。** 半径随 $n^{2}$ 增大、随 $\\frac{1}{Z}$ 减小；平均值不等于峰值。`,
  ),
  generate(rng) {
    const [n, Z, what] = rng.cycle(radiusCases);
    const [enIon, zhIon] = ionName[Z] ?? ["", ""];
    const most = what === "most";
    const r = most ? (n * n * a0) / Z : (1.5 * a0) / Z;
    return ask(
      t(
        `What is the ${most ? "most probable" : "mean"} distance of the electron from the nucleus in the ${stateName[n]} state of ${enIon}? (Take $a_0 = 52.9\\ \\mathrm{pm}$.)`,
        `${zhIon}的 ${stateName[n]} 态中，电子到原子核的${most ? "最可几" : "平均"}距离是多少？（取 $a_0 = 52.9\\ \\mathrm{pm}$。）`,
      ),
      r,
      "pm",
      most
        ? [
            ...(Z > 1
              ? [slip(n * n * a0, t("The nuclear charge $Z$ pulls the cloud in: divide by $Z$.", "核电荷 $Z$ 把电子云拉近：要除以 $Z$。"))]
              : []),
            ...(n > 1
              ? [slip((n * a0) / Z, t("The radius grows as $n^{2}$, not $n$.", "半径随 $n^{2}$ 增大，不是 $n$。"))]
              : [
                  slip(
                    (1.5 * a0) / Z,
                    t(
                      "That is the mean radius; the peak of $P(r)$ is at $\\frac{a_0}{Z}$.",
                      "那是平均半径；$P(r)$ 的峰值在 $\\frac{a_0}{Z}$。",
                    ),
                  ),
                ]),
          ]
        : [
            slip(
              a0 / Z,
              t(
                "That is the peak of $P(r)$; the long tail moves the mean out to $\\frac{3a_0}{2Z}$.",
                "那是 $P(r)$ 的峰值；长尾把平均值推到 $\\frac{3a_0}{2Z}$。",
              ),
            ),
            ...(Z > 1 ? [slip(1.5 * a0, t("Divide by $Z$.", "要除以 $Z$。"))] : []),
          ],
      t(
        most
          ? `For ${stateName[n]}, $n = ${n}$ and $P(r) \\propto r^{${2 * n}}e^{-2Zr/(${n}a_0)}$, whose derivative vanishes at

$$r = \\frac{n^{2}a_0}{Z} = \\frac{${n * n} \\times 52.9}{${Z}} \\approx ${sq(r, "pm")}.$$

**Check.** ${n === 1 && Z === 1 ? "This is Bohr's radius." : `Bohr's model gives the same radius, $\\frac{n^{2}a_0}{Z}$, for its orbit.`} ✓`
          : `For the 1s state of a nucleus of charge $Z$, $P(r) \\propto r^{2}e^{-2Zr/a_0}$ and $\\langle r \\rangle = \\int_0^{\\infty} rP(r)\\,\\mathrm{d}r = \\frac{3a_0}{2Z}$:

$$\\langle r \\rangle = \\frac{3 \\times 52.9}{2 \\times ${Z}} \\approx ${sq(r, "pm")}.$$

**Check.** The mean lies beyond the peak $\\frac{a_0}{Z}$ because the tail reaches far out. ✓`,
        most
          ? `对 ${stateName[n]}，$n = ${n}$，$P(r) \\propto r^{${2 * n}}e^{-2Zr/(${n}a_0)}$，其导数在下式处为零

$$r = \\frac{n^{2}a_0}{Z} = \\frac{${n * n} \\times 52.9}{${Z}} \\approx ${sq(r, "pm")}.$$

**检验。** ${n === 1 && Z === 1 ? "这正是玻尔半径。" : "玻尔模型给出的轨道半径也是 $\\frac{n^{2}a_0}{Z}$。"}✓`
          : `对核电荷为 $Z$ 的 1s 态，$P(r) \\propto r^{2}e^{-2Zr/a_0}$，$\\langle r \\rangle = \\int_0^{\\infty} rP(r)\\,\\mathrm{d}r = \\frac{3a_0}{2Z}$：

$$\\langle r \\rangle = \\frac{3 \\times 52.9}{2 \\times ${Z}} \\approx ${sq(r, "pm")}.$$

**检验。** 平均值在峰值 $\\frac{a_0}{Z}$ 之外，因为尾部伸得很远。✓`,
      ),
    );
  },
};

/** beyondCases are a radius in units of a₀ and whether the probability inside it (else outside) is asked. */
const beyondCases: readonly (readonly [number, boolean])[] = [
  [1, false],
  [2, false],
  [0.5, true],
  [1, true],
  [3, false],
  [1.5, false],
  [0.5, false],
  [2, true],
  [4, false],
  [0.25, true],
  [5, false],
  [1.5, true],
];

const beyond: KnowledgePointDef = {
  id: "probability-beyond-a-radius",
  title: t("The probability inside or beyond a radius", "某半径以内或以外的概率"),
  explanation: t(
    `Integrating $P(r)$ for the ground state from $R$ to infinity (by parts, twice) gives the probability of finding the electron **beyond** $R$:

$$P(r > R) = \\int_R^{\\infty} \\frac{4r^{2}}{a_0^{3}}e^{-2r/a_0}\\,\\mathrm{d}r = e^{-2x}\\left(1 + 2x + 2x^{2}\\right),\\qquad x = \\frac{R}{a_0}.$$

The probability **inside** is $1$ minus this. At $R = 0$ the formula gives $1$, as it must. Even at $R = a_0$, about 68% of the probability lies outside: the cloud has no edge.

> **Watch out.** Keep all three terms in the bracket; $e^{-2x}$ alone is the leading factor only.`,
    `把基态的 $P(r)$ 从 $R$ 积分到无穷远（分部积分两次），得到在 $R$ **以外**找到电子的概率：

$$P(r > R) = \\int_R^{\\infty} \\frac{4r^{2}}{a_0^{3}}e^{-2r/a_0}\\,\\mathrm{d}r = e^{-2x}\\left(1 + 2x + 2x^{2}\\right),\\qquad x = \\frac{R}{a_0}.$$

**以内**的概率等于 $1$ 减去它。$R = 0$ 时公式给出 $1$，理应如此。即使在 $R = a_0$ 处，仍有约 68% 的概率在外面：电子云没有边界。

> **注意。** 括号里的三项都要保留；单独的 $e^{-2x}$ 只是前面的因子。`,
  ),
  generate(rng) {
    const [x, inside] = rng.cycle(beyondCases);
    const out = Math.exp(-2 * x) * (1 + 2 * x + 2 * x * x);
    const P = inside ? 1 - out : out;
    return ask(
      t(
        `In the ground state of hydrogen, what is the probability of finding the electron ${inside ? "within" : "farther than"} $${x}a_0$ ${inside ? "of" : "from"} the nucleus?`,
        `氢原子基态中，在距原子核 $${x}a_0$ ${inside ? "以内" : "以外"}找到电子的概率是多少？`,
      ),
      P,
      "",
      [
        slip(
          inside ? 1 - Math.exp(-2 * x) : Math.exp(-2 * x),
          t("Keep the bracket $(1 + 2x + 2x^{2})$.", "要保留括号 $(1 + 2x + 2x^{2})$。"),
        ),
        slip(
          1 - P,
          inside
            ? t("The formula gives the probability beyond $R$; subtract it from 1.", "公式给的是 $R$ 以外的概率；要用 1 减去它。")
            : t("The formula itself is the probability beyond $R$.", "公式本身就是 $R$ 以外的概率。"),
        ),
      ],
      t(
        `With $x = ${x}$:

$$P(r > R) = e^{-${2 * x}}\\left(1 + ${2 * x} + ${2 * x * x}\\right) \\approx ${s(Math.exp(-2 * x), 4)} \\times ${1 + 2 * x + 2 * x * x} \\approx ${s(out, 4)}.$$

${
  inside
    ? `Inside, $P(r < R) = 1 - ${s(out, 4)} \\approx ${s(P)}$.

`
    : ""
}**Check.** The probabilities inside and outside add to 1, and the farther out $R$ is, the less lies beyond it. ✓`,
        `$x = ${x}$：

$$P(r > R) = e^{-${2 * x}}\\left(1 + ${2 * x} + ${2 * x * x}\\right) \\approx ${s(Math.exp(-2 * x), 4)} \\times ${1 + 2 * x + 2 * x * x} \\approx ${s(out, 4)}.$$

${
  inside
    ? `以内的概率为 $P(r < R) = 1 - ${s(out, 4)} \\approx ${s(P)}$。

`
    : ""
}**检验。** 以内与以外的概率之和为 1；$R$ 越远，以外的概率越小。✓`,
      ),
    );
  },
};

/** schrodingerHydrogen teaches the hydrogen atom of wave mechanics: radial probability, the most probable radius and probabilities by region. */
export const schrodingerHydrogen: TopicDef = {
  id: "schrodinger-hydrogen-atom",
  title: t("The Schrödinger Hydrogen Atom", "薛定谔的氢原子"),
  summary: t(
    "Use the radial probability density P(r) = (4r²/a₀³)e^(−2r/a₀), find the most probable and mean radii of hydrogen and one-electron ions, and the probability inside or beyond a radius.",
    "使用径向概率密度 P(r) = (4r²/a₀³)e^(−2r/a₀)，求氢原子及单电子离子的最可几半径和平均半径，以及某半径以内或以外的概率。",
  ),
  strand: "modern",
  prerequisites: ["hydrogen-quantum-numbers"],
  encompasses: [],
  intro: t(
    `Bohr put the electron of hydrogen on a circle of radius 52.9 pm. Schrödinger's equation replaces the circle with a cloud: the electron could be anywhere, but some distances are far more likely than others.

Remarkably, the most likely distance in the ground state is exactly Bohr's radius.

In this lesson we read probabilities from the hydrogen atom's wave function.`,
    `玻尔把氢原子的电子放在半径为 52.9 pm 的圆上。薛定谔方程用电子云代替了圆：电子可能在任何地方，但有些距离的可能性比其他的大得多。

值得注意的是，基态中最可能的距离恰好就是玻尔半径。

这节课从氢原子的波函数中读出概率。`,
  ),
  knowledgePoints: [radialDensity, probableRadius, beyond],
};

// ---------------------------------------------------------------- spin and the Zeeman effect

/** flipCases ask the energy gap of a spin flip in µeV, the resonance frequency in GHz, or the field in T for a frequency in GHz. */
const flipCases: readonly (readonly ["E" | "f" | "B", number])[] = [
  ["E", 0.35],
  ["f", 0.35],
  ["B", 9.5],
  ["E", 1.5],
  ["f", 1],
  ["B", 24],
  ["E", 0.1],
  ["f", 3],
  ["B", 35],
  ["E", 5],
  ["f", 0.5],
  ["B", 70],
];
const muBNote = t(
  " (Take $\\mu_B = 9.27 \\times 10^{-24}\\ \\mathrm{J/T}$, $h = 6.63 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$, $1\\ \\mathrm{eV} = 1.6 \\times 10^{-19}\\ \\mathrm{J}$.)",
  "（取 $\\mu_B = 9.27 \\times 10^{-24}\\ \\mathrm{J/T}$，$h = 6.63 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$，$1\\ \\mathrm{eV} = 1.6 \\times 10^{-19}\\ \\mathrm{J}$。）",
);

const spinFlip: KnowledgePointDef = {
  id: "spin-flip-energy",
  title: t("Electron spin in a magnetic field", "磁场中的电子自旋"),
  explanation: t(
    `The electron has an intrinsic angular momentum, **spin**, with $s = \\frac{1}{2}$: its size is $S = \\sqrt{s(s + 1)}\\,\\hbar = \\frac{\\sqrt{3}}{2}\\hbar$ and its component $S_z = m_s\\hbar = \\pm\\frac{1}{2}\\hbar$.

With spin comes a magnetic moment whose $z$ component is almost exactly one **Bohr magneton**, $\\mu_B = \\frac{e\\hbar}{2m_e} = 9.27 \\times 10^{-24}\\ \\mathrm{J/T}$. In a field $B$ the two spin states have energies $\\pm\\mu_B B$, so

$$\\Delta E = 2\\mu_B B,\\qquad f = \\frac{2\\mu_B B}{h}.$$

A photon of this frequency, in the microwaves, flips the spin: this is **electron spin resonance**, about $28\\ \\mathrm{GHz}$ per tesla.

> **Watch out.** The two levels are $+\\mu_B B$ and $-\\mu_B B$: the gap is $2\\mu_B B$.`,
    `电子有一种内禀角动量，即**自旋**，$s = \\frac{1}{2}$：其大小为 $S = \\sqrt{s(s + 1)}\\,\\hbar = \\frac{\\sqrt{3}}{2}\\hbar$，分量为 $S_z = m_s\\hbar = \\pm\\frac{1}{2}\\hbar$。

伴随自旋有一个磁矩，它的 $z$ 分量几乎恰好等于一个**玻尔磁子** $\\mu_B = \\frac{e\\hbar}{2m_e} = 9.27 \\times 10^{-24}\\ \\mathrm{J/T}$。在磁场 $B$ 中，两个自旋态的能量为 $\\pm\\mu_B B$，所以

$$\\Delta E = 2\\mu_B B,\\qquad f = \\frac{2\\mu_B B}{h}.$$

这个频率（在微波区）的光子能使自旋翻转：这就是**电子自旋共振**，每特斯拉约 $28\\ \\mathrm{GHz}$。

> **注意。** 两个能级分别为 $+\\mu_B B$ 和 $-\\mu_B B$：能隙是 $2\\mu_B B$。`,
  ),
  generate(rng) {
    const [what, v] = rng.cycle(flipCases);
    if (what === "E") {
      const dE = ((2 * muB * v) / e) * 1e6;
      return ask(
        t(
          `A free electron sits in a magnetic field of $${v}\\ \\mathrm{T}$. What is the energy difference between its two spin states, in µeV?${muBNote.en}`,
          `自由电子处在 $${v}\\ \\mathrm{T}$ 的磁场中。它的两个自旋态的能量差是多少（µeV）？${muBNote["zh-CN"]}`,
        ),
        dE,
        "µeV",
        [slip(dE / 2, t("The states are at $\\pm\\mu_B B$: the gap is $2\\mu_B B$.", "两个态分别在 $\\pm\\mu_B B$：能隙是 $2\\mu_B B$。"))],
        t(
          `The two states have energies $\\pm\\mu_B B$, so

$$\\Delta E = 2\\mu_B B = 2 \\times 9.27 \\times 10^{-24} \\times ${v} = ${s(2 * muB * v)}\\ \\mathrm{J} = ${sq(dE, "µeV")}.$$

**Check.** About $116\\ \\mu\\mathrm{eV}$ per tesla: tiny beside atomic energies of electronvolts. ✓`,
          `两个态的能量为 $\\pm\\mu_B B$，所以

$$\\Delta E = 2\\mu_B B = 2 \\times 9.27 \\times 10^{-24} \\times ${v} = ${s(2 * muB * v)}\\ \\mathrm{J} = ${sq(dE, "µeV")}.$$

**检验。** 每特斯拉约 $116\\ \\mu\\mathrm{eV}$：与原子中电子伏量级的能量相比极小。✓`,
        ),
      );
    }
    if (what === "f") {
      const f = (2 * muB * v) / h / 1e9;
      return ask(
        t(
          `At what frequency do microwaves flip the spins of free electrons in a field of $${v}\\ \\mathrm{T}$?${muBNote.en}`,
          `在 $${v}\\ \\mathrm{T}$ 的磁场中，频率为多少的微波能使自由电子的自旋翻转？${muBNote["zh-CN"]}`,
        ),
        f,
        "GHz",
        [
          slip(f / 2, t("The gap is $2\\mu_B B$.", "能隙是 $2\\mu_B B$。")),
          slip(
            f * 2 * Math.PI,
            t("$f = \\frac{\\Delta E}{h}$, with $h$, not $\\hbar$.", "$f = \\frac{\\Delta E}{h}$，用 $h$，不是 $\\hbar$。"),
          ),
        ],
        t(
          `The photon must carry the gap $\\Delta E = 2\\mu_B B = ${s(2 * muB * v)}\\ \\mathrm{J}$:

$$f = \\frac{\\Delta E}{h} = \\frac{${s(2 * muB * v)}}{6.63 \\times 10^{-34}} \\approx ${s(f * 1e9)}\\ \\mathrm{Hz} = ${sq(f, "GHz")}.$$

**Check.** About $28\\ \\mathrm{GHz}$ per tesla, in the microwaves. ✓`,
          `光子必须携带能隙 $\\Delta E = 2\\mu_B B = ${s(2 * muB * v)}\\ \\mathrm{J}$：

$$f = \\frac{\\Delta E}{h} = \\frac{${s(2 * muB * v)}}{6.63 \\times 10^{-34}} \\approx ${s(f * 1e9)}\\ \\mathrm{Hz} = ${sq(f, "GHz")}.$$

**检验。** 每特斯拉约 $28\\ \\mathrm{GHz}$，在微波区。✓`,
        ),
      );
    }
    const B = (h * v * 1e9) / (2 * muB);
    return ask(
      t(
        `An electron spin resonance spectrometer uses microwaves of $${v}\\ \\mathrm{GHz}$. What magnetic field makes free electrons absorb them?${muBNote.en}`,
        `电子自旋共振谱仪使用 $${v}\\ \\mathrm{GHz}$ 的微波。多大的磁场能使自由电子吸收它们？${muBNote["zh-CN"]}`,
      ),
      B,
      "T",
      [
        slip(2 * B, t("The gap is $2\\mu_B B$, so $B = \\frac{hf}{2\\mu_B}$.", "能隙是 $2\\mu_B B$，所以 $B = \\frac{hf}{2\\mu_B}$。")),
        slip(B / (2 * Math.PI), t("Use $h$, not $\\hbar$: $\\Delta E = hf$.", "要用 $h$，不是 $\\hbar$：$\\Delta E = hf$。")),
      ],
      t(
        `Resonance needs $hf = 2\\mu_B B$, so

$$B = \\frac{hf}{2\\mu_B} = \\frac{6.63 \\times 10^{-34} \\times ${s(v * 1e9)}}{2 \\times 9.27 \\times 10^{-24}} \\approx ${sq(B, "T")}.$$

**Check.** At $28\\ \\mathrm{GHz}$ per tesla, $${v}\\ \\mathrm{GHz}$ needs about $${s(v / 27.96)}\\ \\mathrm{T}$. ✓`,
        `共振要求 $hf = 2\\mu_B B$，所以

$$B = \\frac{hf}{2\\mu_B} = \\frac{6.63 \\times 10^{-34} \\times ${s(v * 1e9)}}{2 \\times 9.27 \\times 10^{-24}} \\approx ${sq(B, "T")}.$$

**检验。** 每特斯拉 $28\\ \\mathrm{GHz}$，$${v}\\ \\mathrm{GHz}$ 约需 $${s(v / 27.96)}\\ \\mathrm{T}$。✓`,
      ),
    );
  },
};

/** zeemanCases ask the energy spacing of the split levels in µeV for a field in T, the wavelength shift in pm of a line (nm) in a field, or the field from a shift. */
const zeemanCases: readonly (readonly ["dE", number] | readonly ["dl", number, number] | readonly ["B", number, number])[] = [
  ["dE", 1],
  ["dl", 656, 1],
  ["B", 500, 10],
  ["dE", 2.5],
  ["dl", 434, 2],
  ["B", 656, 30],
  ["dE", 0.4],
  ["dl", 588, 0.5],
  ["B", 434, 5],
  ["dE", 4],
  ["dl", 486, 1.5],
  ["B", 588, 25],
];

const zeeman: KnowledgePointDef = {
  id: "normal-zeeman-effect",
  title: t("The normal Zeeman effect", "正常塞曼效应"),
  explanation: t(
    `An orbital angular momentum gives a magnetic moment too: $\\mu_z = -m_l\\mu_B$. In a field $B$ each level with orbital number $l$ splits into $2l + 1$ sublevels,

$$\\Delta E = m_l\\,\\mu_B B,\\qquad m_l = -l, \\dots, l,$$

equally spaced by $\\mu_B B$. Since a photon changes $m_l$ by $0$ or $\\pm 1$, each spectral line splits into **three** lines separated by $\\mu_B B$ in energy: the **normal Zeeman effect**. Spin complicates real spectra (the anomalous Zeeman effect), but the scale is the same.

A small energy change $\\Delta E$ shifts a line of wavelength $\\lambda$ by

$$\\Delta\\lambda = \\frac{\\lambda^{2}}{hc}\\,\\Delta E,$$

from $\\lambda = \\frac{hc}{E}$. Astronomers measure the magnetic fields of sunspots this way.

> **Watch out.** The spacing is $\\mu_B B$, not $2\\mu_B B$ as for a spin flip; and $\\lambda$ must be in metres before squaring.`,
    `轨道角动量也带来磁矩：$\\mu_z = -m_l\\mu_B$。在磁场 $B$ 中，轨道量子数为 $l$ 的每个能级分裂为 $2l + 1$ 个子能级，

$$\\Delta E = m_l\\,\\mu_B B,\\qquad m_l = -l, \\dots, l,$$

间距均为 $\\mu_B B$。由于光子使 $m_l$ 改变 $0$ 或 $\\pm 1$，每条谱线分裂为能量间隔为 $\\mu_B B$ 的**三条**谱线：这就是**正常塞曼效应**。自旋会使真实光谱更复杂（反常塞曼效应），但量级相同。

由 $\\lambda = \\frac{hc}{E}$，能量的微小变化 $\\Delta E$ 使波长为 $\\lambda$ 的谱线移动

$$\\Delta\\lambda = \\frac{\\lambda^{2}}{hc}\\,\\Delta E.$$

天文学家就是这样测量太阳黑子的磁场的。

> **注意。** 间距是 $\\mu_B B$，不是自旋翻转的 $2\\mu_B B$；$\\lambda$ 要先化为米再平方。`,
  ),
  generate(rng) {
    const f = rng.cycle(zeemanCases);
    const hc = h * c;
    if (f[0] === "dE") {
      const B = f[1];
      const dE = ((muB * B) / e) * 1e6;
      return ask(
        t(
          `In the normal Zeeman effect, how far apart in energy are neighbouring sublevels in a field of $${B}\\ \\mathrm{T}$, in µeV?${muBNote.en}`,
          `正常塞曼效应中，在 $${B}\\ \\mathrm{T}$ 的磁场里相邻子能级的能量间隔是多少（µeV）？${muBNote["zh-CN"]}`,
        ),
        dE,
        "µeV",
        [
          slip(
            2 * dE,
            t("That is the spin-flip gap; orbital sublevels are $\\mu_B B$ apart.", "那是自旋翻转的能隙；轨道子能级间隔为 $\\mu_B B$。"),
          ),
        ],
        t(
          `Neighbouring sublevels differ by one in $m_l$:

$$\\Delta E = \\mu_B B = 9.27 \\times 10^{-24} \\times ${B} = ${s(muB * B)}\\ \\mathrm{J} \\approx ${sq(dE, "µeV")}.$$

**Check.** About $58\\ \\mu\\mathrm{eV}$ per tesla, half the spin-flip gap. ✓`,
          `相邻子能级的 $m_l$ 相差一：

$$\\Delta E = \\mu_B B = 9.27 \\times 10^{-24} \\times ${B} = ${s(muB * B)}\\ \\mathrm{J} \\approx ${sq(dE, "µeV")}.$$

**检验。** 每特斯拉约 $58\\ \\mu\\mathrm{eV}$，是自旋翻转能隙的一半。✓`,
        ),
      );
    }
    const lambda = f[1] * 1e-9;
    if (f[0] === "dl") {
      const B = f[2];
      const dl = ((lambda * lambda * muB * B) / hc) * 1e12;
      return ask(
        t(
          `A spectral line of wavelength $${f[1]}\\ \\mathrm{nm}$ shows the normal Zeeman effect in a field of $${B}\\ \\mathrm{T}$. How far apart in wavelength are neighbouring components? (Take $\\mu_B = 9.27 \\times 10^{-24}\\ \\mathrm{J/T}$, $h = 6.63 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$, $c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$.)`,
          `波长为 $${f[1]}\\ \\mathrm{nm}$ 的谱线在 $${B}\\ \\mathrm{T}$ 的磁场中出现正常塞曼效应。相邻分量的波长间隔是多少？（取 $\\mu_B = 9.27 \\times 10^{-24}\\ \\mathrm{J/T}$，$h = 6.63 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$，$c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$。）`,
        ),
        dl,
        "pm",
        [
          slip(2 * dl, t("Orbital sublevels are $\\mu_B B$ apart, not $2\\mu_B B$.", "轨道子能级间隔为 $\\mu_B B$，不是 $2\\mu_B B$。")),
          slip(
            ((lambda * muB * B) / hc) * 1e12 * 1e9,
            t(
              "$\\Delta\\lambda = \\frac{\\lambda^{2}}{hc}\\Delta E$: square the wavelength, in metres.",
              "$\\Delta\\lambda = \\frac{\\lambda^{2}}{hc}\\Delta E$：波长（以米为单位）要平方。",
            ),
          ),
        ],
        t(
          `The components are $\\Delta E = \\mu_B B = ${s(muB * B)}\\ \\mathrm{J}$ apart. Since $\\lambda = \\frac{hc}{E}$, $|\\Delta\\lambda| = \\frac{\\lambda^{2}}{hc}\\Delta E$:

$$\\Delta\\lambda = \\frac{(${s(lambda)})^{2} \\times ${s(muB * B)}}{6.63 \\times 10^{-34} \\times 3.0 \\times 10^{8}} \\approx ${s(dl * 1e-12)}\\ \\mathrm{m} = ${sq(dl, "pm")}.$$

**Check.** Shifts of picometres on lines hundreds of nanometres long: a part in ten to a hundred thousand, which needs a fine spectrometer. ✓`,
          `各分量的能量间隔为 $\\Delta E = \\mu_B B = ${s(muB * B)}\\ \\mathrm{J}$。由 $\\lambda = \\frac{hc}{E}$，$|\\Delta\\lambda| = \\frac{\\lambda^{2}}{hc}\\Delta E$：

$$\\Delta\\lambda = \\frac{(${s(lambda)})^{2} \\times ${s(muB * B)}}{6.63 \\times 10^{-34} \\times 3.0 \\times 10^{8}} \\approx ${s(dl * 1e-12)}\\ \\mathrm{m} = ${sq(dl, "pm")}.$$

**检验。** 几百纳米的谱线移动几皮米：相对变化为十万分之一到万分之一，需要精密的光谱仪。✓`,
        ),
      );
    }
    const dl = f[2] * 1e-12;
    const B = (dl * hc) / (lambda * lambda * muB);
    return ask(
      t(
        `In a sunspot, a line of wavelength $${f[1]}\\ \\mathrm{nm}$ splits into three components $${f[2]}\\ \\mathrm{pm}$ apart (normal Zeeman effect). What is the magnetic field? (Take $\\mu_B = 9.27 \\times 10^{-24}\\ \\mathrm{J/T}$, $h = 6.63 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$, $c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$.)`,
        `在太阳黑子中，波长为 $${f[1]}\\ \\mathrm{nm}$ 的谱线分裂为间隔 $${f[2]}\\ \\mathrm{pm}$ 的三个分量（正常塞曼效应）。磁场是多少？（取 $\\mu_B = 9.27 \\times 10^{-24}\\ \\mathrm{J/T}$，$h = 6.63 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$，$c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$。）`,
      ),
      B,
      "T",
      [
        slip(
          B / 2,
          t(
            "The components are $\\mu_B B$ apart, so $B = \\frac{\\Delta E}{\\mu_B}$.",
            "各分量间隔为 $\\mu_B B$，所以 $B = \\frac{\\Delta E}{\\mu_B}$。",
          ),
        ),
        slip(
          B / 3,
          t(
            "The spacing between neighbouring components gives $\\mu_B B$; do not spread it over three lines.",
            "相邻分量的间隔就是 $\\mu_B B$；不要再除以三条谱线。",
          ),
        ),
      ],
      t(
        `The energy spacing is $\\Delta E = \\frac{hc}{\\lambda^{2}}\\Delta\\lambda = \\frac{6.63 \\times 10^{-34} \\times 3.0 \\times 10^{8} \\times ${s(dl)}}{(${s(lambda)})^{2}} \\approx ${s(B * muB)}\\ \\mathrm{J}$, and it equals $\\mu_B B$:

$$B = \\frac{\\Delta E}{\\mu_B} = \\frac{${s(B * muB)}}{9.27 \\times 10^{-24}} \\approx ${sq(B, "T")}.$$

**Check.** Sunspot fields are a few tenths of a tesla, thousands of times the Earth's field. ✓`,
        `能量间隔为 $\\Delta E = \\frac{hc}{\\lambda^{2}}\\Delta\\lambda = \\frac{6.63 \\times 10^{-34} \\times 3.0 \\times 10^{8} \\times ${s(dl)}}{(${s(lambda)})^{2}} \\approx ${s(B * muB)}\\ \\mathrm{J}$，它等于 $\\mu_B B$：

$$B = \\frac{\\Delta E}{\\mu_B} = \\frac{${s(B * muB)}}{9.27 \\times 10^{-24}} \\approx ${sq(B, "T")}.$$

**检验。** 太阳黑子的磁场约零点几特斯拉，是地磁场的几千倍。✓`,
      ),
    );
  },
};

const spinFacts: readonly Fact[] = [
  fact(
    [
      "In the Stern–Gerlach experiment, silver atoms pass through a non-uniform magnetic field. What is seen on the screen?",
      "施特恩-格拉赫实验中，银原子穿过非均匀磁场。屏上看到什么？",
    ],
    ["Two separate spots", "两个分开的斑点"],
    [
      ["One continuous smear", "一条连续的拖影"],
      ["Three spots", "三个斑点"],
      ["One spot, undeflected", "一个未偏转的斑点"],
    ],
    [
      "The outer electron's spin has only two components, $\\pm\\frac{1}{2}\\hbar$, so the beam splits in two: direction in space is quantized.",
      "外层电子的自旋只有两个分量 $\\pm\\frac{1}{2}\\hbar$，所以原子束分成两束：空间取向是量子化的。",
    ],
  ),
  fact(
    ["What is the size of an electron's spin angular momentum?", "电子自旋角动量的大小是多少？"],
    ["$\\frac{\\sqrt{3}}{2}\\hbar$", "$\\frac{\\sqrt{3}}{2}\\hbar$"],
    [
      ["$\\frac{1}{2}\\hbar$", "$\\frac{1}{2}\\hbar$"],
      ["$\\hbar$", "$\\hbar$"],
      ["$\\sqrt{2}\\,\\hbar$", "$\\sqrt{2}\\,\\hbar$"],
    ],
    [
      "$S = \\sqrt{s(s + 1)}\\,\\hbar$ with $s = \\frac{1}{2}$ gives $\\sqrt{\\frac{3}{4}}\\,\\hbar$; $\\frac{1}{2}\\hbar$ is only its $z$ component.",
      "$S = \\sqrt{s(s + 1)}\\,\\hbar$，$s = \\frac{1}{2}$，得 $\\sqrt{\\frac{3}{4}}\\,\\hbar$；$\\frac{1}{2}\\hbar$ 只是它的 $z$ 分量。",
    ],
  ),
  fact(
    ["Is the electron's spin a real rotation of a small ball?", "电子自旋是一个小球真实的转动吗？"],
    ["No: it is an intrinsic angular momentum with no classical picture", "不是：它是一种内禀角动量，没有经典图像"],
    [
      ["Yes, at the speed needed to give $\\frac{1}{2}\\hbar$", "是，以给出 $\\frac{1}{2}\\hbar$ 所需的速度转动"],
      ["Yes, but only in a magnetic field", "是，但只在磁场中"],
      ["No, spin is a kind of electric charge", "不是，自旋是一种电荷"],
    ],
    [
      "A spinning ball of the electron's size would need a surface faster than light; spin is a built-in property, like charge and mass.",
      "电子大小的旋转小球表面速度会超过光速；自旋是固有属性，就像电荷和质量。",
    ],
  ),
  fact(
    [
      "How many sublevels does a level with $l = 2$ split into in the normal Zeeman effect?",
      "正常塞曼效应中，$l = 2$ 的能级分裂为几个子能级？",
    ],
    ["5", "5"],
    [
      ["2", "2"],
      ["3", "3"],
      ["4", "4"],
    ],
    [
      "$m_l$ takes $2l + 1 = 5$ values, $-2$ to $2$, each with its own energy $m_l\\mu_B B$.",
      "$m_l$ 取 $2l + 1 = 5$ 个值，从 $-2$ 到 $2$，各有能量 $m_l\\mu_B B$。",
    ],
  ),
  fact(
    ["Into how many lines does a spectral line split in the normal Zeeman effect?", "正常塞曼效应中，一条谱线分裂为几条？"],
    ["Three", "三条"],
    [
      ["Two", "两条"],
      ["$2l + 1$", "$2l + 1$ 条"],
      ["It does not split", "不分裂"],
    ],
    [
      "Every sublevel spacing is $\\mu_B B$ and $\\Delta m_l = 0, \\pm 1$, so only three different photon energies occur.",
      "子能级间距都是 $\\mu_B B$，且 $\\Delta m_l = 0, \\pm 1$，所以只有三种不同的光子能量。",
    ],
  ),
  fact(
    [
      "What did the Stern–Gerlach experiment show that the Bohr model could not explain?",
      "施特恩-格拉赫实验显示了玻尔模型无法解释的什么？",
    ],
    ["An angular momentum with an even number of orientations: spin", "一种取向数为偶数的角动量：自旋"],
    [
      ["That electrons have mass", "电子有质量"],
      ["That atoms have nuclei", "原子有原子核"],
      ["That light is made of photons", "光由光子组成"],
    ],
    [
      "Orbital angular momentum gives $2l + 1$ orientations, always odd; two spots need $s = \\frac{1}{2}$.",
      "轨道角动量给出 $2l + 1$ 个取向，总是奇数；两个斑点要求 $s = \\frac{1}{2}$。",
    ],
  ),
  fact(
    [
      "Why does the sodium yellow line consist of two close lines (589.0 and 589.6 nm) even with no outside field?",
      "为什么即使没有外磁场，钠黄线也由两条相近的谱线（589.0 和 589.6 nm）组成？",
    ],
    [
      "The electron's spin interacts with the field of its own orbit (spin–orbit coupling)",
      "电子自旋与它自身轨道运动产生的磁场相互作用（自旋-轨道耦合）",
    ],
    [
      ["The Earth's magnetic field splits it", "地磁场使它分裂"],
      ["Sodium has two isotopes", "钠有两种同位素"],
      ["The nucleus is spinning", "原子核在自旋"],
    ],
    [
      "In the electron's frame the nucleus circles it and makes a magnetic field; the two spin orientations in that field give the 3p level two energies.",
      "在电子的参考系中，原子核绕它运动并产生磁场；两种自旋取向使 3p 能级有两个能量。",
    ],
  ),
  fact(
    ["What is the Bohr magneton $\\mu_B$?", "玻尔磁子 $\\mu_B$ 是什么？"],
    ["$\\frac{e\\hbar}{2m_e}$, the natural unit of atomic magnetic moment", "$\\frac{e\\hbar}{2m_e}$，原子磁矩的自然单位"],
    [
      ["The magnetic field at the nucleus", "原子核处的磁场"],
      ["The magnetic moment of the proton", "质子的磁矩"],
      ["$\\frac{h}{2\\pi}$", "$\\frac{h}{2\\pi}$"],
    ],
    [
      "An orbit with angular momentum $\\hbar$ has magnetic moment $\\frac{e\\hbar}{2m_e} = 9.27 \\times 10^{-24}\\ \\mathrm{J/T}$.",
      "角动量为 $\\hbar$ 的轨道运动的磁矩为 $\\frac{e\\hbar}{2m_e} = 9.27 \\times 10^{-24}\\ \\mathrm{J/T}$。",
    ],
  ),
  fact(
    [
      "What angle does an electron's spin make with the $z$ axis when $m_s = +\\frac{1}{2}$?",
      "$m_s = +\\frac{1}{2}$ 时，电子自旋与 $z$ 轴的夹角是多少？",
    ],
    ["About $54.7^{\\circ}$", "约 $54.7^{\\circ}$"],
    [
      ["$0^{\\circ}$", "$0^{\\circ}$"],
      ["$45^{\\circ}$", "$45^{\\circ}$"],
      ["$90^{\\circ}$", "$90^{\\circ}$"],
    ],
    [
      "$\\cos\\theta = \\frac{S_z}{S} = \\frac{1/2}{\\sqrt{3}/2} = \\frac{1}{\\sqrt{3}}$, so $\\theta \\approx 54.7^{\\circ}$: the spin never points along the axis.",
      "$\\cos\\theta = \\frac{S_z}{S} = \\frac{1/2}{\\sqrt{3}/2} = \\frac{1}{\\sqrt{3}}$，所以 $\\theta \\approx 54.7^{\\circ}$：自旋永远不沿轴向。",
    ],
  ),
  fact(
    ["Magnetic resonance imaging (MRI) in hospitals flips the spins of what?", "医院里的磁共振成像（MRI）翻转的是什么的自旋？"],
    ["Hydrogen nuclei (protons)", "氢原子核（质子）"],
    [
      ["Free electrons", "自由电子"],
      ["Iron atoms in the blood", "血液中的铁原子"],
      ["Photons", "光子"],
    ],
    [
      "Protons have spin $\\frac{1}{2}$ too but a much smaller magnetic moment, so their resonance is at radio frequencies of tens of MHz per tesla.",
      "质子的自旋也是 $\\frac{1}{2}$，但磁矩小得多，所以它们的共振在每特斯拉几十兆赫的射频。",
    ],
  ),
];

const spinFactsKp: KnowledgePointDef = {
  id: "spin-and-stern-gerlach",
  title: t("Spin, Stern–Gerlach and fine structure", "自旋、施特恩-格拉赫实验与精细结构"),
  explanation: t(
    `How spin was found and what it does:

- In 1922 **Stern and Gerlach** sent silver atoms through a non-uniform magnetic field. The beam split into **two** spots. Orbital angular momentum always gives an odd number, $2l + 1$, of orientations; two means an angular momentum with $s = \\frac{1}{2}$.
- **Spin** is intrinsic: $S = \\frac{\\sqrt{3}}{2}\\hbar$, $S_z = \\pm\\frac{1}{2}\\hbar$, at about $54.7^{\\circ}$ to the axis. It is not a spinning ball.
- In a field, orbital levels split into $2l + 1$ sublevels $\\mu_B B$ apart, and lines into three (**normal Zeeman effect**); spin flips need $2\\mu_B B$.
- Even without a field, spin couples to the orbit's own magnetic field (**spin–orbit coupling**), splitting lines such as sodium's yellow doublet: **fine structure**.
- Nuclei have spin too: MRI flips the spins of protons.

> **Watch out.** $\\frac{1}{2}\\hbar$ is the component of spin, not its size.`,
    `自旋是怎样发现的，它起什么作用：

- 1922 年，**施特恩和格拉赫**让银原子穿过非均匀磁场。原子束分成**两个**斑点。轨道角动量总给出奇数个取向，即 $2l + 1$ 个；两个意味着 $s = \\frac{1}{2}$ 的角动量。
- **自旋**是内禀的：$S = \\frac{\\sqrt{3}}{2}\\hbar$，$S_z = \\pm\\frac{1}{2}\\hbar$，与轴约成 $54.7^{\\circ}$。它不是旋转的小球。
- 在磁场中，轨道能级分裂为间隔 $\\mu_B B$ 的 $2l + 1$ 个子能级，谱线分裂为三条（**正常塞曼效应**）；自旋翻转需要 $2\\mu_B B$。
- 即使没有外场，自旋也与轨道自身的磁场耦合（**自旋-轨道耦合**），使钠黄双线这样的谱线分裂：这就是**精细结构**。
- 原子核也有自旋：MRI 翻转的是质子的自旋。

> **注意。** $\\frac{1}{2}\\hbar$ 是自旋的分量，不是它的大小。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(spinFacts),
      t("Spin ½ has two orientations; fields split levels by multiples of μ_B B.", "自旋 ½ 有两种取向；磁场使能级按 μ_B B 的整数倍分裂。"),
    );
  },
};

/** spinZeeman teaches electron spin, spin resonance, the Zeeman effect and fine structure. */
export const spinZeeman: TopicDef = {
  id: "spin-and-the-zeeman-effect",
  title: t("Spin and the Zeeman Effect", "自旋与塞曼效应"),
  summary: t(
    "Find the spin-flip energy 2μ_B B and resonance frequency of electrons, the Zeeman splitting μ_B B of levels and lines, and explain the Stern–Gerlach experiment and fine structure.",
    "求电子的自旋翻转能 2μ_B B 和共振频率、能级和谱线的塞曼分裂 μ_B B，并解释施特恩-格拉赫实验和精细结构。",
  ),
  strand: "modern",
  prerequisites: ["hydrogen-quantum-numbers"],
  encompasses: [],
  intro: t(
    `Put a glowing gas between the poles of a magnet and its spectral lines split. The atom's angular momentum makes it a tiny magnet, and a magnet in a field has energy that depends on how it points.

Atoms turned out to carry one more angular momentum than Schrödinger's equation gave: the electron's own spin.

In this lesson we find the energies of spins and orbits in magnetic fields.`,
    `把发光的气体放在磁铁两极之间，它的谱线会分裂。原子的角动量使它成为微小的磁体，而磁场中的磁体的能量取决于它的指向。

后来发现原子还带有薛定谔方程没有给出的另一种角动量：电子自身的自旋。

这节课求磁场中自旋和轨道运动的能量。`,
  ),
  knowledgePoints: [spinFlip, zeeman, spinFactsKp],
};

// ---------------------------------------------------------------- molecules

const bondFacts: readonly Fact[] = [
  fact(
    ["What kind of bond holds sodium chloride together?", "氯化钠靠什么键结合？"],
    ["Ionic: Na⁺ and Cl⁻ attract electrically", "离子键：Na⁺ 和 Cl⁻ 相互电吸引"],
    [
      ["Covalent: shared electron pairs", "共价键：共用电子对"],
      ["Van der Waals forces", "范德瓦耳斯力"],
      ["Metallic bonding", "金属键"],
    ],
    [
      "Sodium gives up its single 3s electron and chlorine fills its 3p subshell; the ions then attract.",
      "钠失去唯一的 3s 电子，氯填满 3p 支壳层；两种离子相互吸引。",
    ],
  ),
  fact(
    ["What holds the two atoms of the hydrogen molecule H₂ together?", "什么使氢分子 H₂ 的两个原子结合在一起？"],
    ["A covalent bond: a shared pair of electrons with opposite spins", "共价键：一对自旋相反的共用电子"],
    [
      ["An ionic bond", "离子键"],
      ["Gravity between the protons", "质子之间的引力"],
      ["A hydrogen bond", "氢键"],
    ],
    [
      "The two electrons, spins opposite by the Pauli principle, crowd between the protons and pull both towards them.",
      "按泡利原理自旋相反的两个电子聚集在两个质子之间，把两者都拉向自己。",
    ],
  ),
  fact(
    ["Why can't three hydrogen atoms form a stable H₃ molecule by covalent bonding?", "为什么三个氢原子不能靠共价键形成稳定的 H₃ 分子？"],
    ["The Pauli principle allows only two electrons, of opposite spin, in the bonding state", "泡利原理只允许两个自旋相反的电子处于成键态"],
    [
      ["Hydrogen atoms repel each other", "氢原子相互排斥"],
      ["Three protons are too heavy", "三个质子太重"],
      ["H₃ would be a noble gas", "H₃ 会成为稀有气体"],
    ],
    [
      "A third electron would have to go into a higher, antibonding state, so covalent bonds saturate.",
      "第三个电子只能进入更高的反键态，所以共价键具有饱和性。",
    ],
  ),
  fact(
    ["Which bond is weakest?", "哪种键最弱？"],
    ["Van der Waals", "范德瓦耳斯键"],
    [
      ["Covalent", "共价键"],
      ["Ionic", "离子键"],
      ["Metallic", "金属键"],
    ],
    [
      "Van der Waals forces between fluctuating dipoles are about a hundredth of an eV per bond; covalent and ionic bonds are several eV.",
      "涨落偶极子之间的范德瓦耳斯力每键约百分之一 eV；共价键和离子键为几 eV。",
    ],
  ),
  fact(
    ["What holds the two strands of DNA together?", "什么把 DNA 的两条链结合在一起？"],
    ["Hydrogen bonds", "氢键"],
    [
      ["Covalent bonds", "共价键"],
      ["Ionic bonds", "离子键"],
      ["Metallic bonds", "金属键"],
    ],
    [
      "A hydrogen bond, a proton shared between two electronegative atoms, is weak enough (about 0.1 eV) for the strands to unzip when the cell copies them.",
      "氢键（两个电负性原子共享一个质子）足够弱（约 0.1 eV），细胞复制时两条链可以拉开。",
    ],
  ),
  fact(
    ["Why do noble gases liquefy only at very low temperatures?", "为什么稀有气体只在很低的温度下才液化？"],
    ["Only weak van der Waals forces act between their atoms", "它们的原子之间只有微弱的范德瓦耳斯力"],
    [
      ["Their atoms form strong covalent bonds", "它们的原子形成很强的共价键"],
      ["They are ionic", "它们是离子性的"],
      ["Their atoms are very heavy", "它们的原子很重"],
    ],
    [
      "Full shells leave no electrons to share or transfer; only fluctuating dipoles attract, so helium boils at 4.2 K.",
      "满壳层没有可共享或转移的电子；只有涨落偶极子相互吸引，所以氦在 4.2 K 才沸腾。",
    ],
  ),
  fact(
    ["In order of energy, what are the three kinds of molecular excitation?", "按能量从小到大，分子的三种激发是什么？"],
    ["Rotation < vibration < electronic", "转动 < 振动 < 电子跃迁"],
    [
      ["Vibration < rotation < electronic", "振动 < 转动 < 电子跃迁"],
      ["Electronic < vibration < rotation", "电子跃迁 < 振动 < 转动"],
      ["All three are about equal", "三者大致相等"],
    ],
    [
      "Rotations need about $10^{-3}\\ \\mathrm{eV}$ (microwaves), vibrations $10^{-1}\\ \\mathrm{eV}$ (infrared), electrons a few eV (visible and ultraviolet).",
      "转动约需 $10^{-3}\\ \\mathrm{eV}$（微波），振动约 $10^{-1}\\ \\mathrm{eV}$（红外），电子跃迁几 eV（可见光和紫外）。",
    ],
  ),
  fact(
    ["Microwave ovens heat food mainly by exciting what in water molecules?", "微波炉加热食物，主要激发水分子的什么？"],
    ["Rotation of the polar molecules", "极性分子的转动"],
    [
      ["Electronic transitions", "电子跃迁"],
      ["Nuclear spin flips", "核自旋翻转"],
      ["Ionization", "电离"],
    ],
    [
      "Water's electric dipole is twisted by the oscillating field; microwaves carry far too little energy for electronic transitions.",
      "振荡电场扭转水分子的电偶极子；微波能量太小，不足以引起电子跃迁。",
    ],
  ),
  fact(
    ["What is the bond energy (dissociation energy) of a molecule?", "分子的键能（离解能）是什么？"],
    ["The energy needed to separate it into its atoms", "把它分离成原子所需的能量"],
    [
      ["The energy of its lowest rotation", "最低转动能"],
      ["The kinetic energy of its electrons", "其电子的动能"],
      ["The rest energy of its atoms", "其原子的静能"],
    ],
    [
      "At the bond length the potential energy has a minimum; the depth of that well, less the zero-point energy, is the dissociation energy: 4.5 eV for H₂.",
      "在键长处势能有最小值；这个势阱的深度减去零点能就是离解能：H₂ 为 4.5 eV。",
    ],
  ),
  fact(
    ["Why is the potential energy between two atoms repulsive at very short distances?", "为什么两个原子距离很近时势能是排斥性的？"],
    [
      "Their inner shells overlap and the Pauli principle pushes electrons into higher states",
      "内壳层重叠，泡利原理迫使电子进入更高的状态",
    ],
    [
      ["Gravity reverses", "引力反向"],
      ["The bond breaks", "键断了"],
      ["The atoms become ions", "原子变成离子"],
    ],
    [
      "Filled shells cannot accept more electrons in the same states; squeezing them together costs energy, and the nuclei repel as well.",
      "满壳层不能在同样的状态中容纳更多电子；把它们挤在一起要消耗能量，而且原子核也相互排斥。",
    ],
  ),
];

const bondKinds: KnowledgePointDef = {
  id: "kinds-of-molecular-bond",
  title: t("Molecular bonds", "分子键"),
  explanation: t(
    `Atoms join into molecules because together their electrons have less energy than apart. The main kinds of bond:

| Bond | How | Energy per bond | Example |
| :--- | :--- | :--- | :--- |
| Ionic | one atom gives an electron, the ions attract | a few eV | NaCl |
| Covalent | atoms share a pair of electrons with opposite spins | a few eV | H₂, diamond |
| Hydrogen | a proton shared between electronegative atoms | about 0.1 eV | water, DNA |
| Van der Waals | fluctuating dipoles attract | about 0.01 eV | noble gases |

The potential energy of two atoms has a minimum at the **bond length**: attraction farther out, and **repulsion** closer in, where filled shells overlap and the Pauli principle forbids more electrons in the same states. A molecule can also **rotate** and **vibrate**, with energies far smaller than electronic ones.

> **Watch out.** Covalent bonds **saturate**: only two electrons of opposite spin share each bond.`,
    `原子结合成分子，是因为它们的电子在一起时能量比分开时低。主要的键有：

| 键 | 方式 | 每键能量 | 例子 |
| :--- | :--- | :--- | :--- |
| 离子键 | 一个原子给出电子，离子相互吸引 | 几 eV | NaCl |
| 共价键 | 原子共用一对自旋相反的电子 | 几 eV | H₂、金刚石 |
| 氢键 | 两个电负性原子共享一个质子 | 约 0.1 eV | 水、DNA |
| 范德瓦耳斯键 | 涨落偶极子相互吸引 | 约 0.01 eV | 稀有气体 |

两个原子的势能在**键长**处有最小值：更远处是吸引，更近处是**排斥**，那里满壳层重叠，泡利原理禁止更多电子进入同样的状态。分子还能**转动**和**振动**，能量远小于电子跃迁的能量。

> **注意。** 共价键具有**饱和性**：每个键只有两个自旋相反的电子共用。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(bondFacts),
      t(
        "Ionic and covalent bonds are eV-strong, hydrogen and van der Waals bonds far weaker.",
        "离子键和共价键强度为 eV 量级，氢键和范德瓦耳斯键弱得多。",
      ),
    );
  },
};

/** molecules lists diatomic molecules: names, reduced mass in kg and bond length in pm. */
const molecules: Record<string, readonly [string, number, number]> = {
  CO: ["CO", 1.14e-26, 113],
  HCl: ["HCl", 1.63e-27, 127],
  H2: ["H₂", 8.37e-28, 74],
  NaCl: ["NaCl", 2.32e-26, 236],
  O2: ["O₂", 1.33e-26, 121],
  N2: ["N₂", 1.16e-26, 110],
  HF: ["HF", 1.59e-27, 92],
};
/** rotorCases are a molecule, a rotational level l and whether the level's energy (else the photon of l → l − 1) is asked. */
const rotorCases: readonly (readonly [string, number, boolean])[] = [
  ["CO", 1, true],
  ["HCl", 1, false],
  ["H2", 2, true],
  ["CO", 3, false],
  ["NaCl", 4, true],
  ["O2", 2, false],
  ["HCl", 3, true],
  ["N2", 1, false],
  ["HF", 2, true],
  ["CO", 2, false],
  ["H2", 1, false],
  ["N2", 3, true],
];

const rotorLevels: KnowledgePointDef = {
  id: "rotational-energy-levels",
  title: t("Rotational energy levels", "转动能级"),
  explanation: t(
    `A diatomic molecule turning about its centre of mass is a rigid rotor of moment of inertia $I = \\mu r_0^{2}$, where $r_0$ is the bond length and $\\mu = \\frac{m_1 m_2}{m_1 + m_2}$ the **reduced mass**. Its angular momentum is quantized like an orbit's, $L^{2} = l(l + 1)\\hbar^{2}$, so

$$E_l = \\frac{L^{2}}{2I} = \\frac{l(l + 1)\\hbar^{2}}{2I},\\qquad l = 0, 1, 2, \\dots$$

Photons change $l$ by one, and the jump $l \\to l - 1$ gives out

$$\\Delta E = E_l - E_{l-1} = \\frac{l\\hbar^{2}}{I}.$$

These are around a millielectronvolt, so rotational spectra lie in the **microwaves and far infrared**, wavelengths of millimetres.

> **Watch out.** Levels go as $l(l + 1)$, not $l^{2}$; and the photon carries the difference of two levels, not a level's own energy.`,
    `绕质心转动的双原子分子是转动惯量为 $I = \\mu r_0^{2}$ 的刚性转子，其中 $r_0$ 为键长，$\\mu = \\frac{m_1 m_2}{m_1 + m_2}$ 为**约化质量**。它的角动量像轨道角动量一样量子化，$L^{2} = l(l + 1)\\hbar^{2}$，所以

$$E_l = \\frac{L^{2}}{2I} = \\frac{l(l + 1)\\hbar^{2}}{2I},\\qquad l = 0, 1, 2, \\dots$$

光子使 $l$ 改变一，跃迁 $l \\to l - 1$ 发出

$$\\Delta E = E_l - E_{l-1} = \\frac{l\\hbar^{2}}{I}.$$

它们约为毫电子伏，所以转动光谱在**微波和远红外**区，波长为毫米量级。

> **注意。** 能级正比于 $l(l + 1)$，不是 $l^{2}$；光子携带的是两个能级之差，不是某一能级本身的能量。`,
  ),
  generate(rng) {
    const [key, l, wantE] = rng.cycle(rotorCases);
    const [name, mu, r] = molecules[key] ?? ["", 1, 1];
    const I = mu * (r * 1e-12) ** 2;
    const given = t(
      `The molecule ${name} has reduced mass $${s(mu)}\\ \\mathrm{kg}$ and bond length $${r}\\ \\mathrm{pm}$.`,
      `${name} 分子的约化质量为 $${s(mu)}\\ \\mathrm{kg}$，键长为 $${r}\\ \\mathrm{pm}$。`,
    );
    const consts = t(
      `(Take $${hbarTex}$, $1\\ \\mathrm{eV} = 1.6 \\times 10^{-19}\\ \\mathrm{J}$${wantE ? "" : ", $h = 6.63 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$, $c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$"}.)`,
      `（取 $${hbarTex}$，$1\\ \\mathrm{eV} = 1.6 \\times 10^{-19}\\ \\mathrm{J}$${wantE ? "" : "，$h = 6.63 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$，$c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$"}。）`,
    );
    if (wantE) {
      const E = ((l * (l + 1) * hbar * hbar) / (2 * I) / e) * 1000;
      return ask(
        t(
          `${given.en} What is the energy of its rotational level $l = ${l}$, in meV? ${consts.en}`,
          `${given["zh-CN"]}它的转动能级 $l = ${l}$ 的能量是多少（meV）？${consts["zh-CN"]}`,
        ),
        E,
        "meV",
        [
          slip(
            (E * l * l) / (l * (l + 1)),
            t("$L^{2} = l(l + 1)\\hbar^{2}$, not $l^{2}\\hbar^{2}$.", "$L^{2} = l(l + 1)\\hbar^{2}$，不是 $l^{2}\\hbar^{2}$。"),
          ),
          slip(2 * E, t("Rotational energy is $\\frac{L^{2}}{2I}$: keep the 2.", "转动能是 $\\frac{L^{2}}{2I}$：要保留 2。")),
        ],
        t(
          `$I = \\mu r_0^{2} = ${s(mu)} \\times (${s(r * 1e-12)})^{2} \\approx ${s(I)}\\ \\mathrm{kg \\cdot m^{2}}$.

$$E_{${l}} = \\frac{${l} \\times ${l + 1} \\times (1.055 \\times 10^{-34})^{2}}{2 \\times ${s(I)}} \\approx ${s((E / 1000) * e)}\\ \\mathrm{J} = ${sq(E, "meV")}.$$

**Check.** Rotational energies are around a millielectronvolt, ${key === "H2" ? "largest for the lightest molecule, hydrogen" : "smaller for heavier molecules"}. ✓`,
          `$I = \\mu r_0^{2} = ${s(mu)} \\times (${s(r * 1e-12)})^{2} \\approx ${s(I)}\\ \\mathrm{kg \\cdot m^{2}}$。

$$E_{${l}} = \\frac{${l} \\times ${l + 1} \\times (1.055 \\times 10^{-34})^{2}}{2 \\times ${s(I)}} \\approx ${s((E / 1000) * e)}\\ \\mathrm{J} = ${sq(E, "meV")}.$$

**检验。** 转动能约为毫电子伏，${key === "H2" ? "最轻的氢分子最大" : "分子越重越小"}。✓`,
        ),
      );
    }
    const dE = (l * hbar * hbar) / I;
    const lambda = ((h * c) / dE) * 1000;
    return ask(
      t(
        `${given.en} What is the wavelength of the photon it gives out in the rotational jump $l = ${l} \\to ${l - 1}$? ${consts.en}`,
        `${given["zh-CN"]}它在转动跃迁 $l = ${l} \\to ${l - 1}$ 中发出的光子波长是多少？${consts["zh-CN"]}`,
      ),
      lambda,
      "mm",
      [
        slip(
          (lambda * l) / ((l * (l + 1)) / 2),
          t(
            "The photon carries $E_l - E_{l-1} = \\frac{l\\hbar^{2}}{I}$, not $E_l$ itself.",
            "光子携带的是 $E_l - E_{l-1} = \\frac{l\\hbar^{2}}{I}$，不是 $E_l$ 本身。",
          ),
        ),
        slip(
          lambda / (2 * Math.PI),
          t("$\\lambda = \\frac{hc}{\\Delta E}$, with $h$, not $\\hbar$.", "$\\lambda = \\frac{hc}{\\Delta E}$，用 $h$，不是 $\\hbar$。"),
        ),
      ],
      t(
        `$I = \\mu r_0^{2} \\approx ${s(I)}\\ \\mathrm{kg \\cdot m^{2}}$, and the jump gives $\\Delta E = \\frac{l\\hbar^{2}}{I} = \\frac{${l} \\times (1.055 \\times 10^{-34})^{2}}{${s(I)}} \\approx ${s(dE)}\\ \\mathrm{J}$.

$$\\lambda = \\frac{hc}{\\Delta E} = \\frac{6.63 \\times 10^{-34} \\times 3.0 \\times 10^{8}}{${s(dE)}} \\approx ${s(lambda / 1000)}\\ \\mathrm{m} = ${sq(lambda, "mm")}.$$

**Check.** Rotational lines lie in the microwaves and far infrared: tenths of a millimetre to millimetres. ✓`,
        `$I = \\mu r_0^{2} \\approx ${s(I)}\\ \\mathrm{kg \\cdot m^{2}}$，跃迁给出 $\\Delta E = \\frac{l\\hbar^{2}}{I} = \\frac{${l} \\times (1.055 \\times 10^{-34})^{2}}{${s(I)}} \\approx ${s(dE)}\\ \\mathrm{J}$。

$$\\lambda = \\frac{hc}{\\Delta E} = \\frac{6.63 \\times 10^{-34} \\times 3.0 \\times 10^{8}}{${s(dE)}} \\approx ${s(lambda / 1000)}\\ \\mathrm{m} = ${sq(lambda, "mm")}.$$

**检验。** 转动谱线在微波和远红外区：零点几毫米到几毫米。✓`,
      ),
    );
  },
};

/** spacingCases are a molecule and whether its line spacing is given as a frequency in GHz (else an energy in meV). */
const spacingCases: readonly (readonly [string, boolean])[] = [
  ["CO", true],
  ["HCl", false],
  ["H2", true],
  ["NaCl", true],
  ["O2", false],
  ["HF", true],
  ["N2", false],
  ["CO", false],
  ["HCl", true],
  ["H2", false],
  ["O2", true],
  ["HF", false],
];

const bondLength: KnowledgePointDef = {
  id: "bond-length-from-rotational-lines",
  title: t("A bond length from a rotational spectrum", "由转动光谱求键长"),
  explanation: t(
    `Since $\\Delta E_l = \\frac{l\\hbar^{2}}{I}$, the rotational lines are **equally spaced**: neighbouring lines differ in energy by

$$\\delta E = \\frac{\\hbar^{2}}{I},\\qquad \\text{in frequency } \\delta f = \\frac{\\delta E}{h} = \\frac{\\hbar}{2\\pi I}.$$

Measure the spacing, find $I = \\frac{\\hbar^{2}}{\\delta E}$, then the bond length

$$r_0 = \\sqrt{\\frac{I}{\\mu}}.$$

This is how bond lengths of molecules, and the cold gas clouds of space through their CO lines, are measured with picometre precision.

> **Watch out.** With a frequency spacing use $I = \\frac{\\hbar}{2\\pi\\,\\delta f}$; and take the square root at the end.`,
    `由于 $\\Delta E_l = \\frac{l\\hbar^{2}}{I}$，转动谱线是**等间距的**：相邻谱线的能量差为

$$\\delta E = \\frac{\\hbar^{2}}{I},\\qquad \\text{频率间隔为 } \\delta f = \\frac{\\delta E}{h} = \\frac{\\hbar}{2\\pi I}.$$

测出间隔，求出 $I = \\frac{\\hbar^{2}}{\\delta E}$，再求键长

$$r_0 = \\sqrt{\\frac{I}{\\mu}}.$$

分子的键长就是这样以皮米精度测出的，太空中的冷气体云也是通过其 CO 谱线来研究的。

> **注意。** 已知频率间隔时用 $I = \\frac{\\hbar}{2\\pi\\,\\delta f}$；最后要开平方。`,
  ),
  generate(rng) {
    const [key, byF] = rng.cycle(spacingCases);
    const [name, mu, r] = molecules[key] ?? ["", 1, 1];
    const I0 = mu * (r * 1e-12) ** 2;
    const dE0 = (hbar * hbar) / I0;
    const given = byF ? Number(((dE0 / h) * 1e-9).toPrecision(3)) : Number(((dE0 / e) * 1000).toPrecision(3));
    const dE = byF ? h * given * 1e9 : (given / 1000) * e;
    const I = (hbar * hbar) / dE;
    const r0 = Math.sqrt(I / mu) * 1e12;
    return ask(
      t(
        `The rotational lines of ${name} (reduced mass $${s(mu)}\\ \\mathrm{kg}$) are spaced by $${given}\\ \\mathrm{${byF ? "GHz" : "meV"}}$. What is its bond length? (Take $${hbarTex}$${byF ? ", $h = 6.63 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$" : ", $1\\ \\mathrm{eV} = 1.6 \\times 10^{-19}\\ \\mathrm{J}$"}.)`,
        `${name}（约化质量 $${s(mu)}\\ \\mathrm{kg}$）的转动谱线间隔为 $${given}\\ \\mathrm{${byF ? "GHz" : "meV"}}$。它的键长是多少？（取 $${hbarTex}$${byF ? "，$h = 6.63 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$" : "，$1\\ \\mathrm{eV} = 1.6 \\times 10^{-19}\\ \\mathrm{J}$"}。）`,
      ),
      r0,
      "pm",
      [
        slip(
          r0 * Math.sqrt(2),
          t(
            "Neighbouring lines differ by $\\frac{\\hbar^{2}}{I}$, not $\\frac{\\hbar^{2}}{2I}$.",
            "相邻谱线相差 $\\frac{\\hbar^{2}}{I}$，不是 $\\frac{\\hbar^{2}}{2I}$。",
          ),
        ),
        slip(
          byF ? r0 / Math.sqrt(2 * Math.PI) : r0 * Math.sqrt(2 * Math.PI),
          byF
            ? t("$\\delta E = h\\,\\delta f$, with $h$, not $\\hbar$.", "$\\delta E = h\\,\\delta f$，用 $h$，不是 $\\hbar$。")
            : t(
                "$I = \\frac{\\hbar^{2}}{\\delta E}$, with $\\hbar$, not $h$.",
                "$I = \\frac{\\hbar^{2}}{\\delta E}$，用 $\\hbar$，不是 $h$。",
              ),
        ),
      ],
      t(
        `The spacing in energy is $\\delta E = ${byF ? `h\\,\\delta f = 6.63 \\times 10^{-34} \\times ${s(given * 1e9)}` : `${given} \\times 10^{-3} \\times 1.6 \\times 10^{-19}`} \\approx ${s(dE)}\\ \\mathrm{J}$, so $I = \\frac{\\hbar^{2}}{\\delta E} \\approx ${s(I)}\\ \\mathrm{kg \\cdot m^{2}}$.

$$r_0 = \\sqrt{\\frac{I}{\\mu}} = \\sqrt{\\frac{${s(I)}}{${s(mu)}}} \\approx ${s(r0 * 1e-12)}\\ \\mathrm{m} = ${sq(r0, "pm")}.$$

**Check.** Bond lengths are about a tenth of a nanometre, the size of atoms. ✓`,
        `能量间隔为 $\\delta E = ${byF ? `h\\,\\delta f = 6.63 \\times 10^{-34} \\times ${s(given * 1e9)}` : `${given} \\times 10^{-3} \\times 1.6 \\times 10^{-19}`} \\approx ${s(dE)}\\ \\mathrm{J}$，所以 $I = \\frac{\\hbar^{2}}{\\delta E} \\approx ${s(I)}\\ \\mathrm{kg \\cdot m^{2}}$。

$$r_0 = \\sqrt{\\frac{I}{\\mu}} = \\sqrt{\\frac{${s(I)}}{${s(mu)}}} \\approx ${s(r0 * 1e-12)}\\ \\mathrm{m} = ${sq(r0, "pm")}.$$

**检验。** 键长约为十分之一纳米，与原子大小相当。✓`,
      ),
    );
  },
};

/** molecularBonds teaches molecular bonds and rotational spectra. */
export const molecularBonds: TopicDef = {
  id: "molecular-bonds-and-rotational-spectra",
  title: t("Molecular Bonds and Rotational Spectra", "分子键与转动光谱"),
  summary: t(
    "Tell ionic, covalent, hydrogen and van der Waals bonds apart, use the rotational levels E = l(l + 1)ħ²/2I of diatomic molecules, and find bond lengths from the spacing of rotational lines.",
    "区分离子键、共价键、氢键和范德瓦耳斯键，使用双原子分子的转动能级 E = l(l + 1)ħ²/2I，并由转动谱线的间隔求键长。",
  ),
  strand: "modern",
  prerequisites: ["hydrogen-quantum-numbers", "quantum-harmonic-oscillator"],
  encompasses: [],
  intro: t(
    `Two hydrogen atoms that meet do not simply bounce apart: they share their electrons and become a molecule, 4.5 eV more tightly bound than apart.

Molecules can also turn end over end, and quantum mechanics allows only certain rates of turning. The light they absorb when they change their rotation tells us how long their bonds are.

In this lesson we meet the kinds of molecular bond and read bond lengths from rotational spectra.`,
    `两个相遇的氢原子不会简单地弹开：它们共享电子，结合成分子，比分开时束缚得更紧 4.5 eV。

分子还能翻滚转动，而量子力学只允许特定的转动快慢。它们改变转动时吸收的光告诉我们键有多长。

这节课认识分子键的种类，并从转动光谱读出键长。`,
  ),
  knowledgePoints: [bondKinds, rotorLevels, bondLength],
};

// ---------------------------------------------------------------- band theory

/** box is a rectangle as the corners of a closed line. */
const box = (x0: number, x1: number, y0: number, y1: number): [number, number][] => [
  [x0, y0],
  [x1, y0],
  [x1, y1],
  [x0, y1],
  [x0, y0],
];

/** bands draws three solids side by side: A a metal with a half-filled band, B an insulator with a wide gap, C a semiconductor with a narrow gap. */
function bands(): string {
  const marks: GraphMark[] = [
    { kind: "area", points: box(0.5, 2.5, 1, 3.5) },
    { kind: "line", points: box(0.5, 2.5, 1, 6) },
    { kind: "area", points: box(3.5, 5.5, 1, 3) },
    { kind: "line", points: box(3.5, 5.5, 1, 3) },
    { kind: "line", points: box(3.5, 5.5, 7, 8.5) },
    { kind: "area", points: box(6.5, 8.5, 1, 3) },
    { kind: "line", points: box(6.5, 8.5, 1, 3) },
    { kind: "line", points: box(6.5, 8.5, 4, 5.5) },
    { kind: "label", at: [1.5, 0.2], text: "A", dir: "n" },
    { kind: "label", at: [4.5, 0.2], text: "B", dir: "n" },
    { kind: "label", at: [7.5, 0.2], text: "C", dir: "n" },
    {
      kind: "line",
      points: [
        [4.5, 3],
        [4.5, 7],
      ],
      dashed: true,
    },
    { kind: "label", at: [4.5, 5], text: 'E<tspan font-size="9" dy="3">g</tspan>', dir: "e" },
    {
      kind: "line",
      points: [
        [7.5, 3],
        [7.5, 4],
      ],
      dashed: true,
    },
    { kind: "label", at: [7.5, 3.65], text: 'E<tspan font-size="9" dy="3">g</tspan>', dir: "e" },
  ];
  return graph({ xMax: 10, xStep: 1, yMin: 0, yMax: 9, yStep: 1, xName: "", yName: "E", xLabelEvery: 100, yLabelEvery: 100 }, marks);
}

const bandsFigure = fig(
  bands(),
  "Energy bands of three solids side by side, filled states shaded. A: one band only partly filled. B: a full lower band and an empty upper band with a wide gap E_g between them. C: the same but with a narrow gap E_g.",
  "并排画出三种固体的能带，已填充的状态涂阴影。A：只有一个部分填充的能带。B：满的下能带和空的上能带，两者之间是宽能隙 E_g。C：同样如此，但能隙 E_g 很窄。",
);

const bandFacts: readonly Fact[] = [
  fact(
    ["In the figure, which solid is a metal?", "图中哪种固体是金属？"],
    ["A", "A"],
    [
      ["B", "B"],
      ["C", "C"],
      ["None of them", "都不是"],
    ],
    [
      "In A the top band is only partly filled, so electrons have empty states just above them and move freely in a field.",
      "A 的最上面的能带只部分填充，电子正上方就有空状态，在电场中可以自由运动。",
    ],
    bandsFigure,
  ),
  fact(
    ["In the figure, which solid is a semiconductor?", "图中哪种固体是半导体？"],
    ["C", "C"],
    [
      ["A", "A"],
      ["B", "B"],
      ["Both B and C", "B 和 C 都是"],
    ],
    [
      "C has a full valence band and a gap of about an electronvolt, narrow enough for heat or light to lift some electrons across.",
      "C 的价带已满，能隙约一个电子伏，窄到热或光能把一些电子激发过去。",
    ],
    bandsFigure,
  ),
  fact(
    ["In the figure, why does B not conduct electricity?", "图中 B 为什么不导电？"],
    ["Its lower band is full and the gap to the empty band is too wide to cross", "它的下能带已满，到空能带的能隙太宽，越不过去"],
    [
      ["It has no electrons", "它没有电子"],
      ["Its electrons are too heavy", "它的电子太重"],
      ["Its bands overlap", "它的能带重叠"],
    ],
    [
      "A full band carries no current: every electron's motion is balanced by another's, and none can gain energy without crossing the gap of several eV.",
      "满带不能携带电流：每个电子的运动都被另一个抵消，不越过几 eV 的能隙就没有电子能获得能量。",
    ],
    bandsFigure,
  ),
  fact(
    ["Why do the energy levels of atoms spread into bands in a solid?", "为什么原子的能级在固体中展宽成能带？"],
    [
      "The wave functions of neighbouring atoms overlap, and the Pauli principle splits each level into as many states as there are atoms",
      "相邻原子的波函数重叠，泡利原理使每个能级分裂成与原子数一样多的状态",
    ],
    [
      ["The atoms vibrate with heat", "原子受热振动"],
      ["The electrons lose their spin", "电子失去自旋"],
      ["The nuclei merge", "原子核融合"],
    ],
    [
      "$N$ atoms close together give $N$ slightly different states for each atomic level, so close in energy that they form a band.",
      "$N$ 个靠近的原子使每个原子能级变成 $N$ 个能量略有不同的状态，它们靠得极近，形成能带。",
    ],
  ),
  fact(
    ["How does the resistance of a pure semiconductor change when it is heated?", "纯半导体受热时电阻如何变化？"],
    ["It falls", "减小"],
    [
      ["It rises", "增大"],
      ["It stays the same", "不变"],
      ["It becomes zero", "变为零"],
    ],
    [
      "Heat lifts more electrons across the gap, roughly as $e^{-E_g/2kT}$, so the number of carriers grows fast: unlike a metal.",
      "热把更多电子激发过能隙，大致按 $e^{-E_g/2kT}$ 增加，所以载流子数迅速增多：与金属相反。",
    ],
  ),
  fact(
    ["How does the resistance of a metal change when it is heated?", "金属受热时电阻如何变化？"],
    ["It rises slowly", "缓慢增大"],
    [
      ["It falls sharply", "急剧减小"],
      ["It stays exactly the same", "完全不变"],
      ["It drops to zero", "降为零"],
    ],
    [
      "The number of carriers is fixed, but the hotter lattice vibrates more and scatters the electrons more often.",
      "载流子数是固定的，但温度越高晶格振动越剧烈，对电子的散射越频繁。",
    ],
  ),
  fact(
    ["What is a hole in a semiconductor?", "半导体中的空穴是什么？"],
    ["An empty state in the valence band, which moves like a positive charge", "价带中的空状态，像正电荷一样运动"],
    [
      ["A positron", "正电子"],
      ["A missing atom in the crystal", "晶体中缺失的原子"],
      ["A proton that has escaped the nucleus", "逃出原子核的质子"],
    ],
    [
      "When an electron leaves the valence band, neighbours can step into its place one after another, so the vacancy drifts with the field like a $+e$ carrier.",
      "电子离开价带后，相邻电子可以依次填补它的位置，所以空位像 $+e$ 载流子一样在电场中漂移。",
    ],
  ),
  fact(
    ["Why is diamond transparent but silicon opaque to visible light?", "为什么金刚石对可见光透明，而硅不透明？"],
    [
      "Diamond's gap (5.5 eV) is larger than any visible photon's energy; silicon's (1.1 eV) is smaller",
      "金刚石的能隙（5.5 eV）大于任何可见光光子的能量；硅的（1.1 eV）小于它",
    ],
    [
      ["Diamond has no electrons", "金刚石没有电子"],
      ["Silicon is a metal", "硅是金属"],
      ["Diamond is harder", "金刚石更硬"],
    ],
    [
      "A photon is absorbed only if it can lift an electron across the gap; visible photons have 1.8 to 3.1 eV.",
      "只有能把电子激发过能隙的光子才会被吸收；可见光光子的能量为 1.8 到 3.1 eV。",
    ],
  ),
  fact(
    ["Roughly what band gap separates insulators from semiconductors?", "绝缘体与半导体的能隙大致以多少为界？"],
    ["A few eV: semiconductors about 1 eV, insulators 5 eV or more", "几 eV：半导体约 1 eV，绝缘体 5 eV 或更大"],
    [
      ["A few meV", "几 meV"],
      ["A few MeV", "几 MeV"],
      ["There is no gap in either", "两者都没有能隙"],
    ],
    [
      "At room temperature $kT \\approx 0.025\\ \\mathrm{eV}$: a 1 eV gap lets a few electrons across, a 5 eV gap practically none.",
      "室温下 $kT \\approx 0.025\\ \\mathrm{eV}$：1 eV 的能隙能让少量电子越过，5 eV 的能隙几乎一个也不能。",
    ],
  ),
  fact(
    ["Which band holds the electrons that conduct in a semiconductor?", "半导体中导电的电子在哪个能带？"],
    ["The conduction band, just above the gap", "导带，在能隙正上方"],
    [
      ["The valence band only", "只在价带"],
      ["The core levels", "内层能级"],
      ["The gap itself", "能隙本身"],
    ],
    [
      "Electrons lifted into the nearly empty conduction band move freely; the holes they leave in the valence band conduct too.",
      "被激发到几乎空着的导带中的电子可以自由运动；它们在价带中留下的空穴也能导电。",
    ],
  ),
];

const bandKinds: KnowledgePointDef = {
  id: "conductors-insulators-and-semiconductors",
  title: t("Conductors, insulators and semiconductors", "导体、绝缘体与半导体"),
  explanation: t(
    `When $N$ atoms come together in a crystal, their wave functions overlap and each atomic level splits into $N$ states, so close that they form an **energy band**. Between the bands are **gaps** where no states exist. By the Pauli principle electrons fill the lowest states, and what matters is how the highest bands are filled:

{{figure 0}}

- **Metal (A):** the top band is partly filled. Empty states lie just above the electrons, so a field can speed them up: a conductor.
- **Insulator (B):** the **valence band** is full and the empty **conduction band** is several eV higher. A full band carries no current.
- **Semiconductor (C):** the same, but the gap $E_g$ is about 1 eV (silicon 1.12 eV). At room temperature a few electrons are lifted across, leaving **holes** behind; both carry current, and heating makes many more.

> **Watch out.** Heating lowers a semiconductor's resistance but raises a metal's.`,
    `$N$ 个原子结合成晶体时，它们的波函数重叠，每个原子能级分裂成 $N$ 个状态，靠得极近，形成**能带**。能带之间是没有状态的**能隙**。按泡利原理，电子填充最低的状态，关键是最高的几个能带怎样被填充：

{{figure 0}}

- **金属（A）：** 最上面的能带部分填充。电子正上方就有空状态，电场能使它们加速：是导体。
- **绝缘体（B）：** **价带**已满，空的**导带**高出几 eV。满带不能携带电流。
- **半导体（C）：** 情况相同，但能隙 $E_g$ 约 1 eV（硅为 1.12 eV）。室温下有少量电子被激发过去，留下**空穴**；两者都能载流，加热会使它们大大增多。

> **注意。** 加热使半导体的电阻减小，却使金属的电阻增大。`,
  ),
  figures: [bandsFigure],
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(bandFacts),
      t(
        "Partly filled band: metal; full band with a wide gap: insulator; with a narrow gap: semiconductor.",
        "部分填充的能带：金属；满带加宽能隙：绝缘体；加窄能隙：半导体。",
      ),
    );
  },
};

/** gapCases are a material in both languages with its gap in eV (asking the longest wavelength it absorbs), or an LED's colour with its wavelength in nm (asking the gap). */
const gapCases: readonly (readonly ["gap", string, string, number] | readonly ["led", string, string, number])[] = [
  ["gap", "silicon", "硅", 1.12],
  ["gap", "germanium", "锗", 0.67],
  ["led", "red", "红色", 630],
  ["gap", "gallium arsenide", "砷化镓", 1.42],
  ["gap", "diamond", "金刚石", 5.5],
  ["led", "green", "绿色", 525],
  ["gap", "gallium nitride", "氮化镓", 3.4],
  ["gap", "cadmium sulfide", "硫化镉", 2.42],
  ["led", "blue", "蓝色", 450],
  ["gap", "indium phosphide", "磷化铟", 1.34],
  ["gap", "zinc oxide", "氧化锌", 3.37],
  ["led", "infrared", "红外", 940],
];

const gapLight: KnowledgePointDef = {
  id: "band-gap-and-light",
  title: t("Band gaps and light", "能隙与光"),
  explanation: t(
    `A photon can lift an electron from the valence band to the conduction band only if $hf \\ge E_g$. So a semiconductor absorbs light shorter than the **absorption edge**

$$\\lambda_{\\max} = \\frac{hc}{E_g},\\qquad \\lambda_{\\max}\\ (\\mathrm{nm}) = \\frac{1240}{E_g\\ (\\mathrm{eV})},$$

and is transparent to longer wavelengths. Run backwards, an electron falling across the gap gives out a photon of energy about $E_g$: the colour of a **light-emitting diode** is set by its gap, red for about 2 eV, blue for about 2.8 eV.

> **Watch out.** A larger gap means a **shorter** wavelength.`,
    `只有当 $hf \\ge E_g$ 时，光子才能把电子从价带激发到导带。所以半导体吸收比**吸收边**更短的光

$$\\lambda_{\\max} = \\frac{hc}{E_g},\\qquad \\lambda_{\\max}\\ (\\mathrm{nm}) = \\frac{1240}{E_g\\ (\\mathrm{eV})},$$

而对更长的波长透明。反过来，电子落过能隙时发出能量约为 $E_g$ 的光子：**发光二极管**的颜色由它的能隙决定，红光约 2 eV，蓝光约 2.8 eV。

> **注意。** 能隙越大，波长越**短**。`,
  ),
  generate(rng) {
    const f = rng.cycle(gapCases);
    const hcNm = t(" (Take $hc = 1240\\ \\mathrm{eV \\cdot nm}$.)", "（取 $hc = 1240\\ \\mathrm{eV \\cdot nm}$。）");
    if (f[0] === "gap") {
      const l = 1240 / f[3];
      return ask(
        t(
          `The band gap of ${f[1]} is $${f[3]}\\ \\mathrm{eV}$. What is the longest wavelength of light it can absorb by lifting an electron across the gap?${hcNm.en}`,
          `${f[2]}的能隙为 $${f[3]}\\ \\mathrm{eV}$。它通过把电子激发过能隙所能吸收的最长光波长是多少？${hcNm["zh-CN"]}`,
        ),
        l,
        "nm",
        [
          slip(
            l / 2,
            t("The photon needs the whole gap: $\\lambda = \\frac{hc}{E_g}$.", "光子需要整个能隙：$\\lambda = \\frac{hc}{E_g}$。"),
          ),
          slip(f[3] / 1240, t("$\\lambda = \\frac{hc}{E_g}$: divide $hc$ by the gap.", "$\\lambda = \\frac{hc}{E_g}$：用 $hc$ 除以能隙。")),
        ],
        t(
          `A photon is absorbed only if $\\frac{hc}{\\lambda} \\ge E_g$, so the longest wavelength is

$$\\lambda_{\\max} = \\frac{hc}{E_g} = \\frac{1240}{${f[3]}} \\approx ${sq(l, "nm")}.$$

**Check.** ${l > 750 ? "This is in the infrared, so visible light, with shorter wavelengths, is all absorbed." : l < 400 ? "This is in the ultraviolet, so the material is transparent to visible light." : "This is in the visible: shorter wavelengths are absorbed and longer ones pass."} ✓`,
          `只有 $\\frac{hc}{\\lambda} \\ge E_g$ 时光子才被吸收，所以最长波长为

$$\\lambda_{\\max} = \\frac{hc}{E_g} = \\frac{1240}{${f[3]}} \\approx ${sq(l, "nm")}.$$

**检验。** ${l > 750 ? "它在红外区，所以波长更短的可见光全部被吸收。" : l < 400 ? "它在紫外区，所以这种材料对可见光透明。" : "它在可见光区：更短的波长被吸收，更长的透过。"}✓`,
        ),
      );
    }
    const Eg = 1240 / f[3];
    return ask(
      t(
        `A ${f[1]} LED gives out light of wavelength $${f[3]}\\ \\mathrm{nm}$. Roughly what is the band gap of its semiconductor?${hcNm.en}`,
        `${f[2]}发光二极管发出波长为 $${f[3]}\\ \\mathrm{nm}$ 的光。它的半导体能隙大约是多少？${hcNm["zh-CN"]}`,
      ),
      Eg,
      "eV",
      [
        slip(
          f[3] / 1240,
          t("$E_g = \\frac{hc}{\\lambda}$: divide $hc$ by the wavelength.", "$E_g = \\frac{hc}{\\lambda}$：用 $hc$ 除以波长。"),
        ),
        slip(Eg / 2, t("Each photon carries the whole gap $E_g$.", "每个光子携带整个能隙 $E_g$。")),
      ],
      t(
        `An electron falling from the conduction band to the valence band gives out a photon of energy about $E_g$:

$$E_g \\approx \\frac{hc}{\\lambda} = \\frac{1240}{${f[3]}} \\approx ${sq(Eg, "eV")}.$$

**Check.** Visible LEDs need gaps of about 1.8 to 3 eV; ${f[3] > 750 ? "an infrared one less" : "bluer light needs a wider gap"}. ✓`,
        `电子从导带落到价带，发出能量约为 $E_g$ 的光子：

$$E_g \\approx \\frac{hc}{\\lambda} = \\frac{1240}{${f[3]}} \\approx ${sq(Eg, "eV")}.$$

**检验。** 可见光 LED 需要约 1.8 到 3 eV 的能隙；${f[3] > 750 ? "红外 LED 更小" : "光越蓝，能隙越宽"}。✓`,
      ),
    );
  },
};

/** carrierCases compare one gap (eV) at two temperatures (K), or two gaps at one temperature. */
const carrierCases: readonly (readonly ["T", number, number, number] | readonly ["gap", number, number, number])[] = [
  ["T", 1.12, 300, 350],
  ["gap", 0.67, 1.12, 300],
  ["T", 0.67, 300, 400],
  ["T", 1.42, 300, 330],
  ["gap", 1.12, 1.42, 300],
  ["T", 1.12, 250, 300],
  ["gap", 0.67, 1.42, 350],
  ["T", 5.5, 300, 600],
  ["T", 1.12, 300, 500],
  ["gap", 1.12, 3.4, 400],
  ["T", 0.67, 200, 300],
  ["gap", 0.36, 0.67, 300],
];

const carriers: KnowledgePointDef = {
  id: "thermal-excitation-across-a-gap",
  title: t("Electrons lifted across a gap by heat", "受热越过能隙的电子"),
  explanation: t(
    `In a pure (intrinsic) semiconductor at temperature $T$, the number of electrons in the conduction band, and of holes left behind, goes roughly as

$$n \\propto e^{-E_g/2kT},\\qquad k = 8.62 \\times 10^{-5}\\ \\mathrm{eV/K}.$$

The 2 appears because each excitation makes two carriers and the Fermi level lies in the middle of the gap. Comparisons are easiest as ratios:

- the same material at two temperatures: $\\frac{n_2}{n_1} = \\exp\\left[\\frac{E_g}{2k}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)\\right]$;
- two materials at one temperature: $\\frac{n_a}{n_b} = \\exp\\left(\\frac{E_{g,b} - E_{g,a}}{2kT}\\right)$.

So silicon's conductivity roughly doubles every 10 K, and germanium, with a smaller gap, has far more carriers than silicon.

> **Watch out.** Keep the 2 in $2kT$; and with exponentials, carry several figures until the end.`,
    `在温度为 $T$ 的纯（本征）半导体中，导带中的电子数以及留下的空穴数大致为

$$n \\propto e^{-E_g/2kT},\\qquad k = 8.62 \\times 10^{-5}\\ \\mathrm{eV/K}.$$

出现 2 是因为每次激发产生两个载流子，费米能级在能隙中间。用比值比较最方便：

- 同一材料在两个温度下：$\\frac{n_2}{n_1} = \\exp\\left[\\frac{E_g}{2k}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)\\right]$；
- 两种材料在同一温度下：$\\frac{n_a}{n_b} = \\exp\\left(\\frac{E_{g,b} - E_{g,a}}{2kT}\\right)$。

所以硅的电导率大约每升高 10 K 翻一番，能隙更小的锗的载流子比硅多得多。

> **注意。** $2kT$ 中的 2 要保留；对指数，计算中途要多保留几位有效数字。`,
  ),
  generate(rng) {
    const f = rng.cycle(carrierCases);
    const kNote = t(
      " (Take $n \\propto e^{-E_g/2kT}$ and $k = 8.62 \\times 10^{-5}\\ \\mathrm{eV/K}$.)",
      "（取 $n \\propto e^{-E_g/2kT}$，$k = 8.62 \\times 10^{-5}\\ \\mathrm{eV/K}$。）",
    );
    if (f[0] === "T") {
      const [, Eg, T1, T2] = f;
      const x = (Eg / (2 * kEv)) * (1 / T1 - 1 / T2);
      const ratio = Math.exp(x);
      return quantityProblem({
        prompt: t(
          `A pure semiconductor with band gap $${Eg}\\ \\mathrm{eV}$ is warmed from $${T1}\\ \\mathrm{K}$ to $${T2}\\ \\mathrm{K}$. By what factor does the number of conduction electrons grow?${kNote.en}`,
          `能隙为 $${Eg}\\ \\mathrm{eV}$ 的纯半导体从 $${T1}\\ \\mathrm{K}$ 加热到 $${T2}\\ \\mathrm{K}$。导带电子数增大为原来的多少倍？${kNote["zh-CN"]}`,
        ),
        answer: sci(ratio),
        unit: "",
        tolerance: "0.03",
        mistakes: [
          slip(ratio * ratio, t("The exponent is $\\frac{E_g}{2kT}$: keep the 2.", "指数是 $\\frac{E_g}{2kT}$：要保留 2。")),
          slip(1 / ratio, t("Warming increases the number; the ratio is greater than 1.", "加热使数目增多；比值大于 1。")),
        ],
        solution: t(
          `$$\\frac{n_2}{n_1} = \\exp\\left[\\frac{E_g}{2k}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)\\right] = \\exp\\left[\\frac{${Eg}}{2 \\times 8.62 \\times 10^{-5}}\\left(\\frac{1}{${T1}} - \\frac{1}{${T2}}\\right)\\right].$$

The exponent is $${s(Eg / (2 * kEv), 4)} \\times ${s(1 / T1 - 1 / T2, 4)} \\approx ${s(x, 4)}$, so the ratio is $e^{${s(x, 4)}} \\approx ${s(ratio)}$.

**Check.** A modest warming multiplies the carriers many times: why semiconductors are sensitive thermometers. ✓`,
          `$$\\frac{n_2}{n_1} = \\exp\\left[\\frac{E_g}{2k}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)\\right] = \\exp\\left[\\frac{${Eg}}{2 \\times 8.62 \\times 10^{-5}}\\left(\\frac{1}{${T1}} - \\frac{1}{${T2}}\\right)\\right].$$

指数为 $${s(Eg / (2 * kEv), 4)} \\times ${s(1 / T1 - 1 / T2, 4)} \\approx ${s(x, 4)}$，所以比值为 $e^{${s(x, 4)}} \\approx ${s(ratio)}$。

**检验。** 温度稍有升高，载流子就增加许多倍：这正是半导体成为灵敏温度计的原因。✓`,
        ),
      });
    }
    const [, Ea, Eb, T] = f;
    const x = (Eb - Ea) / (2 * kEv * T);
    const ratio = Math.exp(x);
    return quantityProblem({
      prompt: t(
        `Two pure semiconductors at $${T}\\ \\mathrm{K}$ have band gaps $${Ea}\\ \\mathrm{eV}$ and $${Eb}\\ \\mathrm{eV}$. How many times more conduction electrons does the one with the smaller gap have (taking the same constant of proportionality)?${kNote.en}`,
        `两种纯半导体在 $${T}\\ \\mathrm{K}$ 时的能隙分别为 $${Ea}\\ \\mathrm{eV}$ 和 $${Eb}\\ \\mathrm{eV}$。能隙较小的那种的导带电子数是另一种的多少倍（比例常数取相同）？${kNote["zh-CN"]}`,
      ),
      answer: sci(ratio),
      unit: "",
      tolerance: "0.03",
      mistakes: [
        slip(ratio * ratio, t("The exponent is $\\frac{\\Delta E_g}{2kT}$: keep the 2.", "指数是 $\\frac{\\Delta E_g}{2kT}$：要保留 2。")),
        slip(1 / ratio, t("The smaller gap gives more carriers; the ratio is greater than 1.", "能隙小的载流子多；比值大于 1。")),
      ],
      solution: t(
        `$$\\frac{n_a}{n_b} = \\exp\\left(\\frac{E_{g,b} - E_{g,a}}{2kT}\\right) = \\exp\\left(\\frac{${Eb} - ${Ea}}{2 \\times 8.62 \\times 10^{-5} \\times ${T}}\\right).$$

The exponent is $\\frac{${s(Eb - Ea, 4)}}{${s(2 * kEv * T, 4)}} \\approx ${s(x, 4)}$, so the ratio is $e^{${s(x, 4)}} \\approx ${s(ratio)}$.

**Check.** A few tenths of an eV less gap gives orders of magnitude more carriers. ✓`,
        `$$\\frac{n_a}{n_b} = \\exp\\left(\\frac{E_{g,b} - E_{g,a}}{2kT}\\right) = \\exp\\left(\\frac{${Eb} - ${Ea}}{2 \\times 8.62 \\times 10^{-5} \\times ${T}}\\right).$$

指数为 $\\frac{${s(Eb - Ea, 4)}}{${s(2 * kEv * T, 4)}} \\approx ${s(x, 4)}$，所以比值为 $e^{${s(x, 4)}} \\approx ${s(ratio)}$。

**检验。** 能隙小零点几 eV，载流子就多出几个数量级。✓`,
      ),
    });
  },
};

/** bandTheory teaches energy bands, band gaps and light, and thermal excitation of carriers. */
export const bandTheory: TopicDef = {
  id: "band-theory-of-solids",
  title: t("Band Theory of Solids", "固体能带理论"),
  summary: t(
    "Explain conductors, insulators and semiconductors by their energy bands, relate band gaps to the light a solid absorbs or gives out, and compare thermally excited carriers with n ∝ e^(−Eg/2kT).",
    "用能带解释导体、绝缘体和半导体，把能隙与固体吸收或发出的光联系起来，并用 n ∝ e^(−Eg/2kT) 比较热激发的载流子。",
  ),
  strand: "modern",
  prerequisites: ["pauli-principle-and-x-ray-spectra"],
  encompasses: [],
  intro: t(
    `Copper conducts electricity 10²⁰ times better than glass. Both are made of atoms with electrons; the difference lies in how the electrons' allowed energies are arranged once the atoms are packed into a solid.

The levels of single atoms widen into bands separated by gaps, and the filling of those bands decides whether a solid is a metal, an insulator or a semiconductor.

In this lesson we use energy bands to explain conduction, colour and the temperature dependence of semiconductors.`,
    `铜的导电性比玻璃好 10²⁰ 倍。两者都由带电子的原子组成；差别在于原子挤进固体后，电子允许的能量是怎样排列的。

单个原子的能级展宽成被能隙隔开的能带，而能带的填充情况决定固体是金属、绝缘体还是半导体。

这节课用能带解释导电、颜色以及半导体与温度的关系。`,
  ),
  knowledgePoints: [bandKinds, gapLight, carriers],
};

// ---------------------------------------------------------------- doped semiconductors and the p–n junction

const dopingFacts: readonly Fact[] = [
  fact(
    [
      "Silicon is doped with a little phosphorus (group 15). What kind of semiconductor results?",
      "在硅中掺入少量磷（第 15 族）。得到什么类型的半导体？",
    ],
    ["n-type, with extra electrons as majority carriers", "n 型，多余的电子是多数载流子"],
    [
      ["p-type, with holes as majority carriers", "p 型，空穴是多数载流子"],
      ["An insulator", "绝缘体"],
      ["A metal", "金属"],
    ],
    [
      "Phosphorus has five outer electrons; four bond with silicon and the fifth is so loosely held that it is free at room temperature: a donor.",
      "磷有五个外层电子；四个与硅成键，第五个束缚很弱，室温下就成为自由电子：是施主。",
    ],
  ),
  fact(
    [
      "Silicon is doped with a little boron (group 13). What kind of semiconductor results?",
      "在硅中掺入少量硼（第 13 族）。得到什么类型的半导体？",
    ],
    ["p-type, with holes as majority carriers", "p 型，空穴是多数载流子"],
    [
      ["n-type, with electrons as majority carriers", "n 型，电子是多数载流子"],
      ["An insulator", "绝缘体"],
      ["A superconductor", "超导体"],
    ],
    [
      "Boron has only three outer electrons, leaving one bond short; it takes an electron from the valence band, leaving a hole: an acceptor.",
      "硼只有三个外层电子，缺一个键；它从价带夺取一个电子，留下空穴：是受主。",
    ],
  ),
  fact(
    ["Is an n-type semiconductor negatively charged overall?", "n 型半导体整体带负电吗？"],
    [
      "No: it is neutral; each free electron is balanced by a positive donor ion",
      "不：它是电中性的；每个自由电子都被一个带正电的施主离子平衡",
    ],
    [
      ["Yes, it has extra electrons", "是，它有多余的电子"],
      ["Yes, but only when warm", "是，但只在温暖时"],
      ["No, it is positively charged", "不，它带正电"],
    ],
    [
      "The donor atoms are neutral; when they give up their fifth electron they become fixed positive ions.",
      "施主原子本是中性的；交出第五个电子后，它们变成固定的正离子。",
    ],
  ),
  fact(
    ["Where do the donor levels of an n-type semiconductor lie?", "n 型半导体的施主能级在哪里？"],
    ["Just below the conduction band, about 0.01 to 0.05 eV", "在导带正下方，约 0.01 到 0.05 eV"],
    [
      ["Just above the valence band", "在价带正上方"],
      ["In the middle of the gap", "在能隙中央"],
      ["Inside the valence band", "在价带内部"],
    ],
    [
      "The fifth electron is bound so weakly that $kT \\approx 0.025\\ \\mathrm{eV}$ is enough to lift it into the conduction band.",
      "第五个电子束缚极弱，$kT \\approx 0.025\\ \\mathrm{eV}$ 就足以把它激发到导带。",
    ],
  ),
  fact(
    ["Why does doping change the conductivity of silicon so much?", "为什么掺杂能使硅的电导率改变如此之大？"],
    [
      "Each dopant atom supplies a carrier, far more than the few thermally excited ones",
      "每个杂质原子提供一个载流子，远多于热激发产生的少量载流子",
    ],
    [
      ["Dopants make the crystal larger", "杂质使晶体变大"],
      ["Dopants remove the band gap", "杂质消除了能隙"],
      ["Dopants are metals", "杂质是金属"],
    ],
    [
      "Pure silicon has about $10^{16}$ carriers per cubic metre at room temperature; one dopant per million atoms adds about $10^{22}$.",
      "室温下纯硅每立方米约有 $10^{16}$ 个载流子；每百万个原子掺一个杂质就增加约 $10^{22}$ 个。",
    ],
  ),
  fact(
    ["In an n-type semiconductor, what are the minority carriers?", "在 n 型半导体中，少数载流子是什么？"],
    ["Holes", "空穴"],
    [
      ["Electrons", "电子"],
      ["Donor ions", "施主离子"],
      ["Protons", "质子"],
    ],
    [
      "Thermal excitation still makes a few electron–hole pairs; the holes are far outnumbered by the donated electrons.",
      "热激发仍产生少量电子-空穴对；空穴的数量远少于施主提供的电子。",
    ],
  ),
  fact(
    ["Which element could make germanium p-type?", "哪种元素能使锗成为 p 型？"],
    ["Gallium", "镓"],
    [
      ["Arsenic", "砷"],
      ["Antimony", "锑"],
      ["Phosphorus", "磷"],
    ],
    [
      "Gallium is in group 13, with three outer electrons, so it accepts one; arsenic, antimony and phosphorus are donors.",
      "镓在第 13 族，有三个外层电子，所以接受一个电子；砷、锑、磷是施主。",
    ],
  ),
  fact(
    ["Which element could make silicon n-type?", "哪种元素能使硅成为 n 型？"],
    ["Arsenic", "砷"],
    [
      ["Boron", "硼"],
      ["Aluminium", "铝"],
      ["Indium", "铟"],
    ],
    [
      "Arsenic is in group 15, with five outer electrons, one more than silicon needs for its four bonds.",
      "砷在第 15 族，有五个外层电子，比硅的四个键多一个。",
    ],
  ),
  fact(
    ["How does a hole move through a p-type crystal?", "空穴怎样在 p 型晶体中移动？"],
    [
      "Neighbouring valence electrons step into it one after another, so it drifts towards the negative side",
      "相邻的价电子依次填入，所以空穴向负极一侧漂移",
    ],
    [
      ["A positive particle travels through the crystal", "一个带正电的粒子穿过晶体"],
      ["The acceptor atoms move", "受主原子移动"],
      ["It does not move", "它不移动"],
    ],
    [
      "Electrons hop opposite to the field one bond at a time; the gap they leave moves the other way, like a $+e$ charge.",
      "电子逆着电场一个键一个键地跳动；它们留下的空位朝相反方向移动，就像 $+e$ 电荷。",
    ],
  ),
  fact(
    ["What fraction of atoms is typically replaced in doping a semiconductor?", "半导体掺杂时通常替换多大比例的原子？"],
    ["About one in a million or fewer", "约百万分之一或更少"],
    [
      ["About half", "约一半"],
      ["About one in ten", "约十分之一"],
      ["All of them", "全部"],
    ],
    [
      "A trace of dopant already supplies far more carriers than heat does, without spoiling the crystal.",
      "微量杂质提供的载流子就已远多于热激发，又不破坏晶体。",
    ],
  ),
];

const doping: KnowledgePointDef = {
  id: "n-type-and-p-type",
  title: t("n-type and p-type semiconductors", "n 型和 p 型半导体"),
  explanation: t(
    `Silicon and germanium have four outer electrons, each bonding to four neighbours. Replace about one atom in a million with an impurity, a **dopant**:

- a group 15 atom (phosphorus, arsenic) has a **fifth** electron, bound by only about 0.01 to 0.05 eV just below the conduction band. Heat frees it: a **donor**, making **n-type** material with electrons as majority carriers.
- a group 13 atom (boron, gallium) is one electron **short**. It takes one from the valence band, leaving a **hole**: an **acceptor**, making **p-type** material with holes as majority carriers.

Each dopant gives one carrier, millions of times more than heat alone, so doping sets the conductivity. The material stays **neutral**: the donors and acceptors become fixed ions.

> **Watch out.** n and p name the sign of the **majority carriers**, not the charge of the material.`,
    `硅和锗有四个外层电子，各与四个相邻原子成键。把约百万分之一的原子换成杂质，即**掺杂**：

- 第 15 族原子（磷、砷）有**第五个**电子，束缚能只有约 0.01 到 0.05 eV，位于导带正下方。热就能释放它：这是**施主**，形成以电子为多数载流子的 **n 型**材料。
- 第 13 族原子（硼、镓）**少**一个电子。它从价带取得一个电子，留下**空穴**：这是**受主**，形成以空穴为多数载流子的 **p 型**材料。

每个杂质原子提供一个载流子，比单靠热激发多出数百万倍，所以掺杂决定了电导率。材料仍是**电中性**的：施主和受主变成了固定的离子。

> **注意。** n 和 p 指的是**多数载流子**的符号，不是材料所带电荷的符号。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(dopingFacts),
      t(
        "Group 15 donors give n-type, group 13 acceptors give p-type; the material stays neutral.",
        "第 15 族施主得到 n 型，第 13 族受主得到 p 型；材料保持电中性。",
      ),
    );
  },
};

/** DiodeCase asks a current from a saturation current (A) and a voltage (V), a voltage for a current (A), or the factor a current grows by when the voltage rises by some mV. */
type DiodeCase =
  | { readonly ask: "I"; readonly I0: number; readonly V: number }
  | { readonly ask: "V"; readonly I0: number; readonly I: number }
  | { readonly ask: "ratio"; readonly dV: number };

const diodeCases: readonly DiodeCase[] = [
  { ask: "I", I0: 1e-12, V: 0.6 },
  { ask: "V", I0: 1e-12, I: 0.01 },
  { ask: "ratio", dV: 60 },
  { ask: "I", I0: 2e-12, V: 0.55 },
  { ask: "V", I0: 5e-12, I: 0.001 },
  { ask: "ratio", dV: 100 },
  { ask: "I", I0: 5e-13, V: 0.65 },
  { ask: "V", I0: 1e-8, I: 0.005 },
  { ask: "ratio", dV: 18 },
  { ask: "I", I0: 1e-8, V: 0.2 },
  { ask: "V", I0: 2e-12, I: 0.02 },
  { ask: "ratio", dV: 30 },
];
const kTe = 0.0259;

const diodeCurrent: KnowledgePointDef = {
  id: "diode-current",
  title: t("The current through a p–n junction", "通过 p–n 结的电流"),
  explanation: t(
    `Where p-type and n-type meet, electrons and holes diffuse across and annihilate, leaving a **depletion region** of fixed ions with an electric field that stops further flow. A voltage $V$ applied with p positive (**forward bias**) lowers this barrier, and the current grows exponentially; reversed, it raises the barrier and only a tiny current $I_0$ flows. The **diode equation** is

$$I = I_0\\left(e^{eV/kT} - 1\\right),\\qquad \\frac{kT}{e} \\approx 0.0259\\ \\mathrm{V}\\ \\text{at}\\ 300\\ \\mathrm{K}.$$

Forward, $I \\approx I_0e^{eV/kT}$: each extra $60\\ \\mathrm{mV}$ multiplies the current by about ten. Reverse, $I \\approx -I_0$, picoamperes for silicon. So a diode is a one-way valve for current.

> **Watch out.** $\\frac{eV}{kT}$ is a pure number: with $V$ in volts, divide by $0.0259\\ \\mathrm{V}$.`,
    `p 型与 n 型相接处，电子和空穴互相扩散并复合，留下由固定离子组成的**耗尽区**，其中的电场阻止进一步流动。外加电压 $V$ 使 p 端为正（**正向偏置**）时，这个势垒降低，电流按指数增大；反接时势垒升高，只有微小的电流 $I_0$。**二极管方程**为

$$I = I_0\\left(e^{eV/kT} - 1\\right),\\qquad \\text{在 } 300\\ \\mathrm{K}\\ \\text{时}\\ \\frac{kT}{e} \\approx 0.0259\\ \\mathrm{V}.$$

正向时 $I \\approx I_0e^{eV/kT}$：电压每增加 $60\\ \\mathrm{mV}$，电流约变为十倍。反向时 $I \\approx -I_0$，硅管为皮安量级。所以二极管是电流的单向阀。

> **注意。** $\\frac{eV}{kT}$ 是纯数：$V$ 以伏特为单位时，除以 $0.0259\\ \\mathrm{V}$。`,
  ),
  generate(rng) {
    const f = rng.cycle(diodeCases);
    const kNote = t(
      " (Take $\\frac{kT}{e} = 0.0259\\ \\mathrm{V}$ at room temperature.)",
      "（室温下取 $\\frac{kT}{e} = 0.0259\\ \\mathrm{V}$。）",
    );
    if (f.ask === "I") {
      const I = f.I0 * (Math.exp(f.V / kTe) - 1) * 1000;
      return quantityProblem({
        prompt: t(
          `A diode has saturation current $I_0 = ${s(f.I0)}\\ \\mathrm{A}$. What current flows when it is forward biased at $${f.V}\\ \\mathrm{V}$?${kNote.en}`,
          `二极管的饱和电流 $I_0 = ${s(f.I0)}\\ \\mathrm{A}$。正向偏置 $${f.V}\\ \\mathrm{V}$ 时电流是多少？${kNote["zh-CN"]}`,
        ),
        answer: sci(I),
        unit: "mA",
        tolerance: "0.03",
        mistakes: [
          slip(
            f.I0 * Math.exp(f.V / (2 * kTe)) * 1000,
            t("The exponent is $\\frac{eV}{kT}$, not half of it.", "指数是 $\\frac{eV}{kT}$，不是它的一半。"),
          ),
          slip(
            ((f.I0 * f.V) / kTe) * 1000,
            t("The current grows exponentially with $V$, not in proportion.", "电流随 $V$ 按指数增大，不是成正比。"),
          ),
        ],
        solution: t(
          `$\\frac{eV}{kT} = \\frac{${f.V}}{0.0259} \\approx ${s(f.V / kTe, 4)}$, so $e^{eV/kT} \\approx ${s(Math.exp(f.V / kTe), 4)}$ and the $-1$ is negligible:

$$I = I_0\\left(e^{eV/kT} - 1\\right) \\approx ${s(f.I0)} \\times ${s(Math.exp(f.V / kTe), 4)} \\approx ${s(I / 1000)}\\ \\mathrm{A} = ${sq(I, "mA")}.$$

**Check.** A fraction of a volt forward turns a ${f.I0 > 1e-10 ? "nanoampere" : "picoampere"} leakage into a useful current: the diode conducts. ✓`,
          `$\\frac{eV}{kT} = \\frac{${f.V}}{0.0259} \\approx ${s(f.V / kTe, 4)}$，所以 $e^{eV/kT} \\approx ${s(Math.exp(f.V / kTe), 4)}$，$-1$ 可以忽略：

$$I = I_0\\left(e^{eV/kT} - 1\\right) \\approx ${s(f.I0)} \\times ${s(Math.exp(f.V / kTe), 4)} \\approx ${s(I / 1000)}\\ \\mathrm{A} = ${sq(I, "mA")}.$$

**检验。** 零点几伏的正向电压就把${f.I0 > 1e-10 ? "纳安" : "皮安"}级的漏电流变成可用的电流：二极管导通。✓`,
        ),
      });
    }
    if (f.ask === "V") {
      const V = kTe * Math.log(f.I / f.I0 + 1);
      return ask(
        t(
          `A diode has saturation current $I_0 = ${s(f.I0)}\\ \\mathrm{A}$. What forward voltage drives a current of $${s(f.I * 1000)}\\ \\mathrm{mA}$ through it?${kNote.en}`,
          `二极管的饱和电流 $I_0 = ${s(f.I0)}\\ \\mathrm{A}$。多大的正向电压能使 $${s(f.I * 1000)}\\ \\mathrm{mA}$ 的电流通过它？${kNote["zh-CN"]}`,
        ),
        V,
        "V",
        [
          slip(
            kTe * Math.log10(f.I / f.I0),
            t("Invert the exponential with the natural logarithm, $\\ln$.", "用自然对数 $\\ln$ 来求指数的反函数。"),
          ),
          slip(2 * V, t("$V = \\frac{kT}{e}\\ln\\frac{I}{I_0}$, with no factor 2.", "$V = \\frac{kT}{e}\\ln\\frac{I}{I_0}$，没有因子 2。")),
        ],
        t(
          `Solving $I = I_0(e^{eV/kT} - 1)$ for $V$:

$$V = \\frac{kT}{e}\\ln\\left(\\frac{I}{I_0} + 1\\right) = 0.0259 \\times \\ln\\left(${s(f.I / f.I0)}\\right) \\approx 0.0259 \\times ${s(Math.log(f.I / f.I0 + 1), 4)} \\approx ${sq(V, "V")}.$$

**Check.** ${f.I0 < 1e-10 ? "Silicon diodes conduct from about 0.6 V" : "Diodes with larger leakage, such as germanium, conduct at lower voltages"}. ✓`,
          `由 $I = I_0(e^{eV/kT} - 1)$ 解出 $V$：

$$V = \\frac{kT}{e}\\ln\\left(\\frac{I}{I_0} + 1\\right) = 0.0259 \\times \\ln\\left(${s(f.I / f.I0)}\\right) \\approx 0.0259 \\times ${s(Math.log(f.I / f.I0 + 1), 4)} \\approx ${sq(V, "V")}.$$

**检验。** ${f.I0 < 1e-10 ? "硅二极管约从 0.6 V 开始导通" : "锗管这类漏电流较大的二极管在更低的电压下导通"}。✓`,
        ),
      );
    }
    const ratio = Math.exp(f.dV / 1000 / kTe);
    return quantityProblem({
      prompt: t(
        `A forward-biased diode is carrying a current well above $I_0$. If its voltage is raised by $${f.dV}\\ \\mathrm{mV}$, by what factor does the current grow?${kNote.en}`,
        `一个正向偏置的二极管，电流远大于 $I_0$。若电压升高 $${f.dV}\\ \\mathrm{mV}$，电流增大为原来的多少倍？${kNote["zh-CN"]}`,
      ),
      answer: sci(ratio),
      unit: "",
      tolerance: "0.03",
      mistakes: [
        slip(Math.exp(f.dV / kTe / 1000 / 2), t("The exponent is $\\frac{e\\Delta V}{kT}$.", "指数是 $\\frac{e\\Delta V}{kT}$。")),
        slip(f.dV / 1000 / kTe, t("That is the exponent; the factor is $e$ raised to it.", "那是指数；倍数是 $e$ 的这个次方。")),
      ],
      solution: t(
        `Well above $I_0$, $I \\approx I_0e^{eV/kT}$, so the ratio does not depend on $I_0$ or the starting voltage:

$$\\frac{I_2}{I_1} = e^{e\\Delta V/kT} = e^{${f.dV / 1000}/0.0259} = e^{${s(f.dV / 1000 / kTe, 4)}} \\approx ${s(ratio)}.$$

**Check.** About $60\\ \\mathrm{mV}$ makes a factor of ten, so $${f.dV}\\ \\mathrm{mV}$ gives ${f.dV > 60 ? "more" : "less"} than ten. ✓`,
        `远大于 $I_0$ 时，$I \\approx I_0e^{eV/kT}$，所以比值与 $I_0$ 和起始电压无关：

$$\\frac{I_2}{I_1} = e^{e\\Delta V/kT} = e^{${f.dV / 1000}/0.0259} = e^{${s(f.dV / 1000 / kTe, 4)}} \\approx ${s(ratio)}.$$

**检验。** 约 $60\\ \\mathrm{mV}$ 对应十倍，所以 ${f.dV} mV 给出${f.dV > 60 ? "大于" : "小于"}十倍。✓`,
      ),
    });
  },
};

const junctionFacts: readonly Fact[] = [
  fact(
    ["What is the depletion region of a p–n junction?", "p–n 结的耗尽区是什么？"],
    [
      "A layer at the junction emptied of free carriers, holding fixed ions and an electric field",
      "结处失去自由载流子的一层，含有固定离子和电场",
    ],
    [
      ["A region where the crystal has been removed", "晶体被去掉的区域"],
      ["The metal contacts", "金属接触"],
      ["A region full of extra electrons", "充满多余电子的区域"],
    ],
    [
      "Electrons from n and holes from p diffuse across and recombine, leaving donor ions $+$ on the n side and acceptor ions $-$ on the p side.",
      "n 区的电子和 p 区的空穴互相扩散并复合，在 n 侧留下正的施主离子，在 p 侧留下负的受主离子。",
    ],
  ),
  fact(
    ["In which direction does the field in the depletion region point?", "耗尽区中的电场指向哪里？"],
    ["From the n side to the p side", "从 n 侧指向 p 侧"],
    [
      ["From the p side to the n side", "从 p 侧指向 n 侧"],
      ["Along the junction", "沿着结面"],
      ["There is no field", "没有电场"],
    ],
    [
      "The n side keeps positive donor ions and the p side negative acceptor ions, so the field points from n to p and pushes electrons back to n.",
      "n 侧留有正施主离子，p 侧留有负受主离子，所以电场从 n 指向 p，把电子推回 n 区。",
    ],
  ),
  fact(
    ["How does forward bias affect the depletion region?", "正向偏置对耗尽区有什么影响？"],
    ["It narrows it and lowers the barrier", "使它变窄，势垒降低"],
    [
      ["It widens it", "使它变宽"],
      ["It leaves it unchanged", "不影响"],
      ["It reverses its field", "使其电场反向"],
    ],
    [
      "With p made positive, the applied voltage opposes the built-in field, so carriers flood across and the current rises exponentially.",
      "p 端为正时，外加电压抵消内建电场，载流子大量越过，电流按指数增大。",
    ],
  ),
  fact(
    ["Why does only a tiny current flow in reverse bias?", "为什么反向偏置时只有微小的电流？"],
    ["Only minority carriers can cross the raised barrier, and there are very few", "只有少数载流子能越过升高的势垒，而它们极少"],
    [
      ["The diode melts", "二极管熔化"],
      ["The electrons stop moving", "电子停止运动"],
      ["Reverse bias removes all electrons", "反向偏置移走了所有电子"],
    ],
    [
      "The few thermally made electrons in p and holes in n are swept across by the field: the saturation current $I_0$.",
      "p 区中少量热激发的电子和 n 区中的空穴被电场扫过去：这就是饱和电流 $I_0$。",
    ],
  ),
  fact(
    ["How does a light-emitting diode (LED) make light?", "发光二极管（LED）怎样发光？"],
    [
      "Electrons and holes recombine at the forward-biased junction, giving out photons of about the gap energy",
      "电子和空穴在正向偏置的结处复合，发出能量约等于能隙的光子",
    ],
    [
      ["A filament glows", "灯丝发光"],
      ["Atoms are ionized", "原子被电离"],
      ["Reverse current heats it", "反向电流加热它"],
    ],
    [
      "Each electron falling from the conduction band into a hole gives out about $E_g$; direct-gap materials like GaAs and GaN do this efficiently.",
      "每个从导带落入空穴的电子放出约 $E_g$ 的能量；GaAs、GaN 这类直接能隙材料效率很高。",
    ],
  ),
  fact(
    ["How does a solar cell make electrical energy?", "太阳能电池怎样产生电能？"],
    [
      "Photons make electron–hole pairs that the junction's field separates, driving a current",
      "光子产生电子-空穴对，结的电场把它们分开，驱动电流",
    ],
    [
      ["Light heats the junction", "光加热结"],
      ["Photons push the electrons by pressure", "光子靠压力推动电子"],
      ["It stores energy from the mains", "它储存来自电网的能量"],
    ],
    [
      "The built-in field sends electrons to n and holes to p, so the cell becomes a source of emf: the photovoltaic effect.",
      "内建电场把电子送到 n 区、空穴送到 p 区，电池于是成为电动势源：这就是光伏效应。",
    ],
  ),
  fact(
    ["What does a rectifier diode do in a power supply?", "整流二极管在电源中起什么作用？"],
    ["It lets current through in one direction only, turning AC into DC", "只允许电流单向通过，把交流变为直流"],
    [
      ["It raises the voltage", "升高电压"],
      ["It stores charge", "储存电荷"],
      ["It turns DC into AC", "把直流变为交流"],
    ],
    [
      "Forward the current is large, reverse it is only $I_0$, so only one half of each AC cycle passes.",
      "正向电流大，反向只有 $I_0$，所以交流每个周期只有半个周期通过。",
    ],
  ),
  fact(
    ["Which is a transistor?", "下列哪个是晶体管？"],
    [
      "Two junctions back to back (npn or pnp), in which a small current controls a large one",
      "两个背靠背的结（npn 或 pnp），小电流控制大电流",
    ],
    [
      ["A single p–n junction", "单个 p–n 结"],
      ["A piece of pure silicon", "一块纯硅"],
      ["A metal resistor", "金属电阻器"],
    ],
    [
      "A thin middle layer lets carriers injected from one junction cross the other; the base current switches or amplifies the collector current.",
      "很薄的中间层让一个结注入的载流子穿过另一个结；基极电流控制或放大集电极电流。",
    ],
  ),
  fact(
    ["What happens to a photodiode's reverse current when light falls on it?", "光照射光电二极管时，它的反向电流会怎样？"],
    ["It rises in proportion to the light", "与光强成正比地增大"],
    [
      ["It falls to zero", "降为零"],
      ["It reverses direction", "方向反转"],
      ["Nothing changes", "没有变化"],
    ],
    [
      "Photons make new minority carriers in the depletion region, and each is swept across, so the current measures the light.",
      "光子在耗尽区产生新的少数载流子，每个都被扫过去，所以电流可以测量光强。",
    ],
  ),
  fact(
    ["Why must an LED be connected the right way round?", "为什么 LED 必须正确连接方向？"],
    ["It lights only when forward biased", "只有正向偏置时才发光"],
    [
      ["It lights only when reverse biased", "只有反向偏置时才发光"],
      ["Either way gives the same light", "两种接法发光相同"],
      ["Reversing it changes its colour", "反接会改变颜色"],
    ],
    [
      "Reverse bias widens the depletion region and no electrons and holes meet to recombine.",
      "反向偏置使耗尽区变宽，电子和空穴不能相遇复合。",
    ],
  ),
];

const junctionDevices: KnowledgePointDef = {
  id: "p-n-junction-devices",
  title: t("Junctions at work: diodes, LEDs and solar cells", "结的应用：二极管、LED 和太阳能电池"),
  explanation: t(
    `One p–n junction does many jobs:

- **Depletion region:** carriers diffuse across and recombine, leaving fixed ions, $+$ on the n side and $-$ on the p side, and a field from n to p that holds the rest back.
- **Rectifier:** forward bias (p positive) lowers the barrier and the current grows exponentially; reverse bias widens it and only $I_0$ flows. AC becomes DC.
- **LED:** forward-biased electrons and holes recombine at the junction and give out photons of about $E_g$.
- **Solar cell and photodiode:** photons make electron–hole pairs in the depletion region and the field separates them, giving a current.
- **Transistor:** two junctions back to back; a small base current controls a large one, the basis of all modern electronics.

> **Watch out.** The field in the depletion region points from **n to p**, opposite to what forward bias applies.`,
    `一个 p–n 结能做很多事：

- **耗尽区：** 载流子互相扩散并复合，留下固定离子，n 侧为 $+$、p 侧为 $-$，以及从 n 指向 p 的电场，阻止其余载流子越过。
- **整流器：** 正向偏置（p 端为正）降低势垒，电流按指数增大；反向偏置使耗尽区变宽，只有 $I_0$ 流过。交流变为直流。
- **LED：** 正向偏置下电子与空穴在结处复合，发出能量约为 $E_g$ 的光子。
- **太阳能电池和光电二极管：** 光子在耗尽区产生电子-空穴对，电场把它们分开，形成电流。
- **晶体管：** 两个背靠背的结；小的基极电流控制大电流，是一切现代电子学的基础。

> **注意。** 耗尽区中的电场从 **n 指向 p**，与正向偏置所加的方向相反。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(junctionFacts),
      t(
        "Forward bias lowers the barrier and conducts; reverse bias passes only I₀; light and junction fields trade energy in LEDs and cells.",
        "正向偏置降低势垒并导通；反向偏置只通过 I₀；在 LED 和电池中光与结的电场交换能量。",
      ),
    );
  },
};

/** semiconductors teaches doping, the p–n junction's diode equation and junction devices. */
export const semiconductors: TopicDef = {
  id: "doped-semiconductors-and-the-p-n-junction",
  title: t("Doped Semiconductors and the p–n Junction", "掺杂半导体与 p–n 结"),
  summary: t(
    "Explain n-type and p-type doping, use the diode equation I = I₀(e^(eV/kT) − 1), and explain rectifiers, LEDs, solar cells and transistors.",
    "解释 n 型和 p 型掺杂，使用二极管方程 I = I₀(e^(eV/kT) − 1)，并解释整流器、LED、太阳能电池和晶体管。",
  ),
  strand: "modern",
  prerequisites: ["band-theory-of-solids"],
  encompasses: [],
  intro: t(
    `Pure silicon is a poor conductor. Add one phosphorus atom in a million and it conducts a million times better; put such a layer against one doped with boron and you have a diode, the one-way valve inside every phone charger.

Doping and junctions turned semiconductors from curiosities into the material of the digital age.

In this lesson we see how doping works and how a p–n junction conducts, lights up and turns light into current.`,
    `纯硅是不良导体。每百万个原子掺入一个磷原子，它的导电性就提高一百万倍；把这样的一层与掺硼的一层贴在一起，就得到二极管，也就是每个手机充电器里的单向阀。

掺杂和结使半导体从稀奇之物变成了数字时代的材料。

这节课看掺杂怎样起作用，以及 p–n 结怎样导电、发光并把光变成电流。`,
  ),
  knowledgePoints: [doping, diodeCurrent, junctionDevices],
};

// ---------------------------------------------------------------- lasers

const laserFacts: readonly Fact[] = [
  fact(
    [
      "In stimulated emission, how does the emitted photon compare with the one that triggers it?",
      "受激辐射中，发出的光子与触发它的光子相比如何？",
    ],
    ["Same frequency, direction, phase and polarization", "频率、方向、相位和偏振都相同"],
    [
      ["Twice the frequency", "频率加倍"],
      ["Same frequency but a random direction", "频率相同但方向随机"],
      ["Opposite phase", "相位相反"],
    ],
    [
      "The incoming photon drives the excited atom down, and the new photon is an exact copy: light amplification.",
      "入射光子迫使受激原子跃迁下来，新光子是它的精确复制品：这就是光放大。",
    ],
  ),
  fact(
    ["What is a population inversion?", "什么是粒子数反转？"],
    ["More atoms in the upper level of a transition than in the lower", "跃迁的上能级中的原子比下能级多"],
    [
      ["All atoms in the ground state", "所有原子都处于基态"],
      ["Atoms turned upside down", "原子上下颠倒"],
      ["Equal numbers in every level", "各能级原子数相等"],
    ],
    [
      "In equilibrium the lower level is always fuller; only with more atoms above does stimulated emission outrun absorption.",
      "平衡时下能级总是更满；只有上面的原子更多时，受激辐射才能超过吸收。",
    ],
  ),
  fact(
    ["Why can't a laser work with only two energy levels pumped by light?", "为什么只靠光泵浦两个能级，激光器无法工作？"],
    ["Pumping also stimulates emission, so at best the two levels become equally full", "泵浦也会引起受激辐射，所以两个能级至多变得一样满"],
    [
      ["Two levels give no light at all", "两个能级根本不发光"],
      ["The atoms would be ionized", "原子会被电离"],
      ["The photons would have no energy", "光子没有能量"],
    ],
    [
      "Lasers use three or four levels: pump to a high level that drops quickly to a long-lived upper laser level.",
      "激光器使用三个或四个能级：泵浦到高能级，它很快落到寿命长的激光上能级。",
    ],
  ),
  fact(
    ["What is a metastable state?", "什么是亚稳态？"],
    ["An excited state with an unusually long lifetime, often milliseconds", "寿命异常长（常为毫秒级）的激发态"],
    [
      ["The ground state", "基态"],
      ["An ionized state", "电离态"],
      ["A state that decays in $10^{-8}$ s", "在 $10^{-8}$ s 内衰变的态"],
    ],
    [
      "Because decay from it is forbidden by the selection rules, atoms pile up there, which makes a population inversion possible.",
      "由于选择定则禁止从它衰变，原子就在那里堆积，使粒子数反转成为可能。",
    ],
  ),
  fact(
    ["What do the two mirrors at the ends of a laser do?", "激光器两端的两面镜子起什么作用？"],
    ["Send the light back and forth through the medium to be amplified many times", "使光在介质中来回反射，被放大许多次"],
    [
      ["Change the colour of the light", "改变光的颜色"],
      ["Pump the atoms", "泵浦原子"],
      ["Cool the laser", "冷却激光器"],
    ],
    [
      "Each pass multiplies the light by stimulated emission; one mirror lets a little through as the beam.",
      "每次通过都靠受激辐射使光倍增；其中一面镜子透过一小部分作为光束。",
    ],
  ),
  fact(
    ["What does the word laser stand for?", "laser（激光）这个词代表什么？"],
    ["Light amplification by stimulated emission of radiation", "受激辐射光放大"],
    [
      ["Light at selected energy ranges", "选定能量范围的光"],
      ["Long-range amplified spectral emission radiation", "远程放大光谱发射辐射"],
      ["Linear amplification of spontaneous emission", "自发辐射的线性放大"],
    ],
    [
      "The name describes the process: photons copied by stimulated emission, over and over.",
      "这个名称描述了过程：光子被受激辐射一次又一次地复制。",
    ],
  ),
  fact(
    ["Which three processes did Einstein identify between light and a two-level atom?", "爱因斯坦指出了光与二能级原子之间的哪三种过程？"],
    ["Absorption, spontaneous emission and stimulated emission", "吸收、自发辐射和受激辐射"],
    [
      ["Reflection, refraction and diffraction", "反射、折射和衍射"],
      ["Ionization, excitation and fission", "电离、激发和裂变"],
      ["Absorption, scattering and tunnelling", "吸收、散射和隧穿"],
    ],
    [
      "In 1917 he showed that blackbody radiation needs stimulated emission as well, with the same probability per photon as absorption.",
      "1917 年他指出黑体辐射还需要受激辐射，每个光子引起它的概率与吸收相同。",
    ],
  ),
  fact(
    ["Why is laser light so nearly a single wavelength?", "为什么激光几乎是单一波长？"],
    ["All its photons come from one transition and are copies of each other", "它的所有光子来自同一跃迁，互为复制品"],
    [
      ["It is filtered by coloured glass", "被有色玻璃过滤"],
      ["Its atoms are very hot", "它的原子很热"],
      ["It is very bright", "它很亮"],
    ],
    [
      "Stimulated emission repeats one frequency, and the mirror cavity selects only the wavelengths that fit it.",
      "受激辐射重复同一频率，镜子构成的谐振腔只选出能放进腔里的波长。",
    ],
  ),
  fact(
    ["In a helium–neon laser, what does the helium do?", "在氦氖激光器中，氦起什么作用？"],
    ["Excited by the discharge, it passes its energy to neon atoms in collisions", "被放电激发后，在碰撞中把能量传给氖原子"],
    [
      ["It emits the red light", "发出红光"],
      ["It acts as a mirror", "充当镜子"],
      ["It absorbs the laser light", "吸收激光"],
    ],
    [
      "Helium's metastable level matches one of neon's upper levels, so collisions pump neon into a population inversion; neon emits 633 nm.",
      "氦的亚稳能级与氖的一个上能级相当，碰撞把氖泵浦成粒子数反转；氖发出 633 nm 的光。",
    ],
  ),
  fact(
    ["Why does an ordinary lamp not lase?", "为什么普通灯不会产生激光？"],
    [
      "Its atoms are mostly in lower levels, so spontaneous emission in random directions dominates",
      "它的原子大多处于低能级，随机方向的自发辐射占主导",
    ],
    [
      ["Its light is too dim", "它的光太暗"],
      ["It has no electrons", "它没有电子"],
      ["Its glass blocks stimulated emission", "它的玻璃阻挡受激辐射"],
    ],
    [
      "Without a population inversion each photon is more likely absorbed than copied, and without mirrors there is no build-up.",
      "没有粒子数反转，光子被吸收的可能性大于被复制；没有镜子也就不能累积放大。",
    ],
  ),
];

const laserBasics: KnowledgePointDef = {
  id: "stimulated-emission-and-population-inversion",
  title: t("Stimulated emission and population inversion", "受激辐射与粒子数反转"),
  explanation: t(
    `Einstein (1917) saw three ways light and atoms exchange energy between two levels:

- **absorption:** a photon of the right energy lifts an atom up;
- **spontaneous emission:** an excited atom drops by itself after about $10^{-8}\\ \\mathrm{s}$, sending a photon in a random direction;
- **stimulated emission:** a passing photon of the right energy makes the excited atom drop, and the new photon is an **exact copy**, same frequency, direction, phase and polarization.

Normally the lower level is fuller and absorption wins. A **laser** pumps atoms (by light, a discharge or a current) into a **population inversion**, more in the upper level, usually a long-lived **metastable** level of a three- or four-level scheme. Mirrors at both ends send the light back and forth, multiplying it at each pass; one mirror lets the beam out.

> **Watch out.** Two levels pumped by light can never be inverted: the pump stimulates emission as often as absorption.`,
    `爱因斯坦（1917 年）指出光与原子在两个能级之间有三种交换能量的方式：

- **吸收：** 能量合适的光子使原子跃迁上去；
- **自发辐射：** 受激原子约 $10^{-8}\\ \\mathrm{s}$ 后自行跃迁下来，向随机方向发出光子；
- **受激辐射：** 经过的能量合适的光子使受激原子跃迁下来，新光子是它的**精确复制品**，频率、方向、相位和偏振都相同。

通常下能级更满，吸收占上风。**激光器**用光、放电或电流把原子泵浦成**粒子数反转**，使上能级原子更多，上能级通常是三能级或四能级系统中寿命长的**亚稳态**。两端的镜子使光来回反射，每次通过都被放大；其中一面镜子让光束射出。

> **注意。** 用光泵浦的二能级系统永远不能实现反转：泵浦引起受激辐射与吸收一样频繁。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(laserFacts),
      t(
        "Stimulated emission copies photons; a population inversion and mirrors turn that into a beam.",
        "受激辐射复制光子；粒子数反转和镜子把它变成光束。",
      ),
    );
  },
};

/** populationCases are a level spacing in eV and a temperature in K (asking the ratio), or a ratio with a spacing (asking the temperature). */
const populationCases: readonly (readonly ["r", number, number] | readonly ["T", number, number])[] = [
  ["r", 1.96, 300],
  ["r", 0.1, 300],
  ["T", 0.01, 0.5],
  ["r", 1.96, 6000],
  ["r", 0.01, 300],
  ["T", 1.96, 1e-6],
  ["r", 2.1, 3000],
  ["r", 0.05, 1000],
  ["T", 0.1, 0.1],
  ["r", 1.17, 2000],
  ["r", 1e-5, 4],
  ["T", 1.17, 1e-3],
];

const populations: KnowledgePointDef = {
  id: "populations-in-thermal-equilibrium",
  title: t("Populations in thermal equilibrium", "热平衡中的粒子数分布"),
  explanation: t(
    `In thermal equilibrium at temperature $T$, the numbers of atoms in two levels a gap $\\Delta E$ apart follow the **Boltzmann factor**

$$\\frac{N_2}{N_1} = e^{-\\Delta E/kT},\\qquad k = 8.62 \\times 10^{-5}\\ \\mathrm{eV/K}.$$

For visible transitions, $\\Delta E \\approx 2\\ \\mathrm{eV}$ against $kT \\approx 0.025\\ \\mathrm{eV}$ at room temperature, so the upper level is all but empty: about one atom in $10^{34}$. Even at the Sun's surface it is only one in a few thousand. The ratio is always **less than 1** at any positive temperature: a population inversion is not a thermal state, which is why a laser needs a pump.

> **Watch out.** Put $\\Delta E$ and $kT$ in the same units; and here there is no 2, unlike the band gap.`,
    `在温度为 $T$ 的热平衡中，相差 $\\Delta E$ 的两个能级上的原子数遵循**玻尔兹曼因子**

$$\\frac{N_2}{N_1} = e^{-\\Delta E/kT},\\qquad k = 8.62 \\times 10^{-5}\\ \\mathrm{eV/K}.$$

对可见光跃迁，$\\Delta E \\approx 2\\ \\mathrm{eV}$，而室温下 $kT \\approx 0.025\\ \\mathrm{eV}$，所以上能级几乎是空的：约 $10^{34}$ 个原子中才有一个。即使在太阳表面也只有几千分之一。在任何正温度下比值总**小于 1**：粒子数反转不是热平衡状态，所以激光器需要泵浦。

> **注意。** $\\Delta E$ 和 $kT$ 要用同样的单位；这里没有 2，与能隙不同。`,
  ),
  generate(rng) {
    const f = rng.cycle(populationCases);
    const kNote = t(" (Take $k = 8.62 \\times 10^{-5}\\ \\mathrm{eV/K}$.)", "（取 $k = 8.62 \\times 10^{-5}\\ \\mathrm{eV/K}$。）");
    if (f[0] === "r") {
      const [, dE, T] = f;
      const x = dE / (kEv * T);
      const r = Math.exp(-x);
      return quantityProblem({
        prompt: t(
          `Two levels of an atom are $${dE}\\ \\mathrm{eV}$ apart. In thermal equilibrium at $${T}\\ \\mathrm{K}$, what is the ratio of the number of atoms in the upper level to that in the lower?${kNote.en}`,
          `原子的两个能级相差 $${dE}\\ \\mathrm{eV}$。在 $${T}\\ \\mathrm{K}$ 的热平衡中，上能级与下能级的原子数之比是多少？${kNote["zh-CN"]}`,
        ),
        answer: sci(r),
        unit: "",
        tolerance: "0.03",
        mistakes: [
          slip(
            Math.exp(-x / 2),
            t("The Boltzmann factor is $e^{-\\Delta E/kT}$, with no 2.", "玻尔兹曼因子是 $e^{-\\Delta E/kT}$，没有 2。"),
          ),
          slip(Math.exp(x), t("The upper level has fewer atoms: the exponent is negative.", "上能级原子更少：指数为负。")),
        ],
        solution: t(
          `$kT = 8.62 \\times 10^{-5} \\times ${T} \\approx ${s(kEv * T, 4)}\\ \\mathrm{eV}$, so $\\frac{\\Delta E}{kT} \\approx ${s(x, 4)}$ and

$$\\frac{N_2}{N_1} = e^{-${s(x, 4)}} \\approx ${s(r)}.$$

**Check.** ${x > 10 ? "The gap is many times $kT$, so the upper level is almost empty" : "The gap is not much larger than $kT$, so the upper level holds a good share"}, and the ratio is below 1. ✓`,
          `$kT = 8.62 \\times 10^{-5} \\times ${T} \\approx ${s(kEv * T, 4)}\\ \\mathrm{eV}$，所以 $\\frac{\\Delta E}{kT} \\approx ${s(x, 4)}$，

$$\\frac{N_2}{N_1} = e^{-${s(x, 4)}} \\approx ${s(r)}.$$

**检验。** ${x > 10 ? "能隙是 $kT$ 的许多倍，所以上能级几乎是空的" : "能隙比 $kT$ 大不了多少，所以上能级占有相当份额"}，且比值小于 1。✓`,
        ),
      });
    }
    const [, dE, r] = f;
    const T = dE / (kEv * Math.log(1 / r));
    return ask(
      t(
        `Two levels of an atom are $${dE}\\ \\mathrm{eV}$ apart. At what temperature would thermal equilibrium put $${s(r)}$ times as many atoms in the upper level as in the lower?${kNote.en}`,
        `原子的两个能级相差 $${dE}\\ \\mathrm{eV}$。在什么温度下，热平衡使上能级的原子数是下能级的 $${s(r)}$ 倍？${kNote["zh-CN"]}`,
      ),
      T,
      "K",
      [
        slip(
          dE / (kEv * Math.log10(1 / r)),
          t(
            "Use the natural logarithm: $\\frac{\\Delta E}{kT} = \\ln\\frac{N_1}{N_2}$.",
            "用自然对数：$\\frac{\\Delta E}{kT} = \\ln\\frac{N_1}{N_2}$。",
          ),
        ),
        slip(T / 2, t("$\\frac{N_2}{N_1} = e^{-\\Delta E/kT}$, with no 2.", "$\\frac{N_2}{N_1} = e^{-\\Delta E/kT}$，没有 2。")),
      ],
      t(
        `Taking logarithms of $\\frac{N_2}{N_1} = e^{-\\Delta E/kT}$: $\\frac{\\Delta E}{kT} = \\ln\\frac{N_1}{N_2} = \\ln${s(1 / r)} \\approx ${s(Math.log(1 / r), 4)}$, so

$$T = \\frac{\\Delta E}{k\\ln(N_1/N_2)} = \\frac{${dE}}{8.62 \\times 10^{-5} \\times ${s(Math.log(1 / r), 4)}} \\approx ${sq(T, "K")}.$$

**Check.** ${T > 5000 ? "Even this much excitation needs a temperature like a star's: heating is no way to invert a population" : "A small gap needs only a modest temperature"}. ✓`,
        `对 $\\frac{N_2}{N_1} = e^{-\\Delta E/kT}$ 取对数：$\\frac{\\Delta E}{kT} = \\ln\\frac{N_1}{N_2} = \\ln${s(1 / r)} \\approx ${s(Math.log(1 / r), 4)}$，所以

$$T = \\frac{\\Delta E}{k\\ln(N_1/N_2)} = \\frac{${dE}}{8.62 \\times 10^{-5} \\times ${s(Math.log(1 / r), 4)}} \\approx ${sq(T, "K")}.$$

**检验。** ${T > 5000 ? "即使这么少的激发也需要恒星般的温度：加热无法实现粒子数反转" : "小能隙只需不高的温度"}。✓`,
      ),
    );
  },
};

/** LaserCase asks photons per second from a power (mW) and wavelength (nm), photons in a pulse from its energy (mJ), or the power from a photon rate. */
type LaserCase =
  | { readonly ask: "rate"; readonly P: number; readonly l: number }
  | { readonly ask: "pulse"; readonly E: number; readonly l: number }
  | { readonly ask: "power"; readonly N: number; readonly l: number };

const laserCases: readonly LaserCase[] = [
  { ask: "rate", P: 1, l: 633 },
  { ask: "pulse", E: 100, l: 1064 },
  { ask: "power", N: 1e16, l: 532 },
  { ask: "rate", P: 5, l: 405 },
  { ask: "pulse", E: 10, l: 694 },
  { ask: "power", N: 5e18, l: 1064 },
  { ask: "rate", P: 0.5, l: 532 },
  { ask: "pulse", E: 2, l: 193 },
  { ask: "power", N: 3e15, l: 633 },
  { ask: "rate", P: 2000, l: 10600 },
  { ask: "pulse", E: 500, l: 248 },
  { ask: "power", N: 2e17, l: 850 },
];

const laserPhotons: KnowledgePointDef = {
  id: "laser-photons-and-power",
  title: t("Photons in a laser beam", "激光束中的光子"),
  explanation: t(
    `Each photon of wavelength $\\lambda$ carries $E_\\gamma = \\frac{hc}{\\lambda}$. A beam of power $P$ therefore delivers

$$\\frac{N}{t} = \\frac{P}{E_\\gamma} = \\frac{P\\lambda}{hc}$$

photons per second, and a pulse of energy $E$ holds $N = \\frac{E\\lambda}{hc}$ photons. A 1 mW red laser pointer sends out about $3 \\times 10^{15}$ photons every second; the wavelength is set by the laser transition, $\\lambda = \\frac{hc}{\\Delta E}$.

> **Watch out.** Convert mW and mJ to W and J, and nm to m, before dividing.`,
    `波长为 $\\lambda$ 的每个光子携带 $E_\\gamma = \\frac{hc}{\\lambda}$。所以功率为 $P$ 的光束每秒发出

$$\\frac{N}{t} = \\frac{P}{E_\\gamma} = \\frac{P\\lambda}{hc}$$

个光子，能量为 $E$ 的脉冲含 $N = \\frac{E\\lambda}{hc}$ 个光子。1 mW 的红色激光笔每秒发出约 $3 \\times 10^{15}$ 个光子；波长由激光跃迁决定，$\\lambda = \\frac{hc}{\\Delta E}$。

> **注意。** 相除之前要把 mW、mJ 化为 W、J，把 nm 化为 m。`,
  ),
  generate(rng) {
    const f = rng.cycle(laserCases);
    const hc = h * c;
    const lm = f.l * 1e-9;
    const consts = t(
      " (Take $h = 6.63 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$, $c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$.)",
      "（取 $h = 6.63 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$，$c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$。）",
    );
    const Eg = hc / lm;
    if (f.ask === "power") {
      const P = f.N * Eg * 1000;
      return ask(
        t(
          `A laser of wavelength $${f.l}\\ \\mathrm{nm}$ emits $${s(f.N)}$ photons per second. What is its power?${consts.en}`,
          `波长为 $${f.l}\\ \\mathrm{nm}$ 的激光器每秒发出 $${s(f.N)}$ 个光子。它的功率是多少？${consts["zh-CN"]}`,
        ),
        P,
        "mW",
        [
          slip(
            ((f.N * lm) / hc) * 1000,
            t("Multiply the rate by each photon's energy $\\frac{hc}{\\lambda}$.", "用光子数率乘以每个光子的能量 $\\frac{hc}{\\lambda}$。"),
          ),
          slip(f.N * h * (c / f.l) * 1000, t("Put the wavelength in metres.", "波长要化为米。")),
        ],
        t(
          `Each photon carries $E_\\gamma = \\frac{hc}{\\lambda} = \\frac{6.63 \\times 10^{-34} \\times 3.0 \\times 10^{8}}{${s(lm)}} \\approx ${s(Eg)}\\ \\mathrm{J}$.

$$P = \\frac{N}{t}E_\\gamma = ${s(f.N)} \\times ${s(Eg)} \\approx ${s(P / 1000)}\\ \\mathrm{W} = ${sq(P, "mW")}.$$

**Check.** Visible and near-infrared photons carry a few $10^{-19}\\ \\mathrm{J}$, so $10^{16}$ per second make a few milliwatts. ✓`,
          `每个光子携带 $E_\\gamma = \\frac{hc}{\\lambda} = \\frac{6.63 \\times 10^{-34} \\times 3.0 \\times 10^{8}}{${s(lm)}} \\approx ${s(Eg)}\\ \\mathrm{J}$。

$$P = \\frac{N}{t}E_\\gamma = ${s(f.N)} \\times ${s(Eg)} \\approx ${s(P / 1000)}\\ \\mathrm{W} = ${sq(P, "mW")}.$$

**检验。** 可见光和近红外光子携带几乘 $10^{-19}\\ \\mathrm{J}$，所以每秒 $10^{16}$ 个约为几毫瓦。✓`,
        ),
      );
    }
    const isRate = f.ask === "rate";
    const energy = isRate ? f.P / 1000 : f.E / 1000;
    const N = energy / Eg;
    return ask(
      isRate
        ? t(
            `A laser of power $${f.P}\\ \\mathrm{mW}$ and wavelength $${f.l}\\ \\mathrm{nm}$ shines steadily. How many photons does it emit each second?${consts.en}`,
            `功率为 $${f.P}\\ \\mathrm{mW}$、波长为 $${f.l}\\ \\mathrm{nm}$ 的激光器持续发光。它每秒发出多少个光子？${consts["zh-CN"]}`,
          )
        : t(
            `A laser pulse of wavelength $${f.l}\\ \\mathrm{nm}$ carries $${f.E}\\ \\mathrm{mJ}$. How many photons are in it?${consts.en}`,
            `波长为 $${f.l}\\ \\mathrm{nm}$ 的激光脉冲携带 $${f.E}\\ \\mathrm{mJ}$ 能量。其中有多少个光子？${consts["zh-CN"]}`,
          ),
      N,
      "",
      [
        slip(
          N * 1000,
          t(
            "Convert milli- units: $1\\ \\mathrm{mJ} = 10^{-3}\\ \\mathrm{J}$.",
            "换算毫单位：$1\\ \\mathrm{mJ} = 10^{-3}\\ \\mathrm{J}$。",
          ),
        ),
        slip(
          N * 2 * Math.PI,
          t("$E_\\gamma = \\frac{hc}{\\lambda}$ with $h$, not $\\hbar$.", "$E_\\gamma = \\frac{hc}{\\lambda}$，用 $h$，不是 $\\hbar$。"),
        ),
      ],
      t(
        `Each photon carries $E_\\gamma = \\frac{hc}{\\lambda} = \\frac{6.63 \\times 10^{-34} \\times 3.0 \\times 10^{8}}{${s(lm)}} \\approx ${s(Eg)}\\ \\mathrm{J}$.

$$N = \\frac{${isRate ? "P \\times 1\\ \\mathrm{s}" : "E"}}{E_\\gamma} = \\frac{${s(energy)}}{${s(Eg)}} \\approx ${s(N)}.$$

**Check.** Even a weak beam carries an enormous number of photons, which is why light seems continuous. ✓`,
        `每个光子携带 $E_\\gamma = \\frac{hc}{\\lambda} = \\frac{6.63 \\times 10^{-34} \\times 3.0 \\times 10^{8}}{${s(lm)}} \\approx ${s(Eg)}\\ \\mathrm{J}$。

$$N = \\frac{${isRate ? "P \\times 1\\ \\mathrm{s}" : "E"}}{E_\\gamma} = \\frac{${s(energy)}}{${s(Eg)}} \\approx ${s(N)}.$$

**检验。** 即使很弱的光束也携带极多光子，所以光看起来是连续的。✓`,
      ),
    );
  },
};

/** lasers teaches stimulated emission, thermal populations and the photons of laser beams. */
export const lasers: TopicDef = {
  id: "lasers-and-stimulated-emission",
  title: t("Lasers and Stimulated Emission", "激光与受激辐射"),
  summary: t(
    "Explain stimulated emission, population inversion and how a laser works, compare thermal populations with the Boltzmann factor, and count the photons in a laser beam.",
    "解释受激辐射、粒子数反转和激光器的工作原理，用玻尔兹曼因子比较热平衡粒子数，并计算激光束中的光子数。",
  ),
  strand: "modern",
  prerequisites: ["hydrogen-quantum-numbers", "polarization-and-lasers"],
  encompasses: [],
  intro: t(
    `A lamp sends light in every direction at every colour, each atom on its own. A laser sends a pencil-thin beam of one colour in which every photon marches in step.

The secret is a process Einstein predicted in 1917, forty years before the first laser: a photon can make an excited atom give out a copy of itself.

In this lesson we see how stimulated emission and a population inversion make a laser, and count the photons in its beam.`,
    `灯向各个方向发出各种颜色的光，每个原子各自为政。激光器发出细如铅笔的单色光束，其中每个光子都步调一致。

秘密在于爱因斯坦在 1917 年（比第一台激光器早四十年）预言的一个过程：光子能使受激原子发出它自己的复制品。

这节课看受激辐射和粒子数反转怎样造出激光，并计算光束中的光子数。`,
  ),
  knowledgePoints: [laserBasics, populations, laserPhotons],
};

// ---------------------------------------------------------------- nuclear size

/** mu is the atomic mass unit in kg and r0 the nuclear radius constant in fm. */
const mu = 1.66e-27;
const r0 = 1.2;
/** nuclei names nuclides by symbol, English and Chinese name, and mass number. */
const nuclei: readonly (readonly [string, string, string, number])[] = [
  ["⁴He", "helium-4", "氦-4", 4],
  ["¹²C", "carbon-12", "碳-12", 12],
  ["¹⁶O", "oxygen-16", "氧-16", 16],
  ["²⁷Al", "aluminium-27", "铝-27", 27],
  ["⁵⁶Fe", "iron-56", "铁-56", 56],
  ["⁶⁴Cu", "copper-64", "铜-64", 64],
  ["¹⁰⁸Ag", "silver-108", "银-108", 108],
  ["¹²⁵Te", "tellurium-125", "碲-125", 125],
  ["¹⁹⁷Au", "gold-197", "金-197", 197],
  ["²⁰⁸Pb", "lead-208", "铅-208", 208],
  ["²³⁵U", "uranium-235", "铀-235", 235],
  ["²³⁸U", "uranium-238", "铀-238", 238],
];

/** RadiusAsk asks a nucleus's radius, the mass number of a nucleus of a given radius, or the ratio of two radii. */
type RadiusAsk =
  | { readonly ask: "R"; readonly i: number }
  | { readonly ask: "A"; readonly R: number }
  | { readonly ask: "ratio"; readonly i: number; readonly j: number };

const radiusAsks: readonly RadiusAsk[] = [
  { ask: "R", i: 4 },
  { ask: "A", R: 3.6 },
  { ask: "ratio", i: 11, j: 0 },
  { ask: "R", i: 8 },
  { ask: "R", i: 1 },
  { ask: "A", R: 6 },
  { ask: "ratio", i: 7, j: 3 },
  { ask: "R", i: 10 },
  { ask: "A", R: 4.8 },
  { ask: "R", i: 3 },
  { ask: "ratio", i: 9, j: 5 },
  { ask: "A", R: 7.2 },
];

const nuclearRadius: KnowledgePointDef = {
  id: "nuclear-radius",
  title: t("The radius of a nucleus", "原子核的半径"),
  explanation: t(
    `Scattering fast electrons off nuclei shows that a nucleus is roughly a sphere whose radius grows with its mass number $A$ as

$$R = r_0A^{1/3},\\qquad r_0 \\approx 1.2\\ \\mathrm{fm} = 1.2 \\times 10^{-15}\\ \\mathrm{m}.$$

So the volume $\\frac{4}{3}\\pi R^{3}$ is proportional to $A$: nucleons pack together like marbles in a bag, each taking the same room. Nuclei run from about $2\\ \\mathrm{fm}$ (helium) to $7.4\\ \\mathrm{fm}$ (uranium), some ten thousand times smaller than atoms.

> **Watch out.** $R$ grows as the **cube root** of $A$: a nucleus with eight times as many nucleons is only twice as wide.`,
    `用快速电子轰击原子核的散射实验表明，原子核大致是球形，其半径随质量数 $A$ 增大：

$$R = r_0A^{1/3},\\qquad r_0 \\approx 1.2\\ \\mathrm{fm} = 1.2 \\times 10^{-15}\\ \\mathrm{m}.$$

所以体积 $\\frac{4}{3}\\pi R^{3}$ 与 $A$ 成正比：核子像袋中的弹珠一样紧挨着，各占同样的空间。原子核的半径从约 $2\\ \\mathrm{fm}$（氦）到 $7.4\\ \\mathrm{fm}$（铀），比原子小约一万倍。

> **注意。** $R$ 随 $A$ 的**立方根**增大：核子数多八倍的原子核只宽两倍。`,
  ),
  generate(rng) {
    const f = rng.cycle(radiusAsks);
    const r0Note = t(" (Take $R = r_0A^{1/3}$ with $r_0 = 1.2\\ \\mathrm{fm}$.)", "（取 $R = r_0A^{1/3}$，$r_0 = 1.2\\ \\mathrm{fm}$。）");
    if (f.ask === "R") {
      const [sym, en, zh, A] = nuclei[f.i] ?? ["", "", "", 1];
      const R = r0 * Math.cbrt(A);
      return ask(
        t(`What is the radius of a ${en} nucleus (${sym})?${r0Note.en}`, `${zh}原子核（${sym}）的半径是多少？${r0Note["zh-CN"]}`),
        R,
        "fm",
        [
          slip(r0 * Math.sqrt(A), t("The radius grows as $A^{1/3}$, the cube root.", "半径随 $A^{1/3}$ 即立方根增大。")),
          slip(r0 * A, t("Volume, not radius, is proportional to $A$: take the cube root.", "与 $A$ 成正比的是体积，不是半径：要开立方。")),
        ],
        t(
          `$A = ${A}$, so $A^{1/3} \\approx ${s(Math.cbrt(A), 4)}$ and

$$R = r_0A^{1/3} = 1.2 \\times ${s(Math.cbrt(A), 4)} \\approx ${sq(R, "fm")}.$$

**Check.** Nuclear radii lie between about 2 and 7.5 fm. ✓`,
          `$A = ${A}$，所以 $A^{1/3} \\approx ${s(Math.cbrt(A), 4)}$，

$$R = r_0A^{1/3} = 1.2 \\times ${s(Math.cbrt(A), 4)} \\approx ${sq(R, "fm")}.$$

**检验。** 原子核的半径约在 2 到 7.5 fm 之间。✓`,
        ),
      );
    }
    if (f.ask === "A") {
      const A = (f.R / r0) ** 3;
      return ask(
        t(
          `A nucleus has radius $${f.R}\\ \\mathrm{fm}$. About what is its mass number $A$?${r0Note.en}`,
          `某原子核的半径为 $${f.R}\\ \\mathrm{fm}$。它的质量数 $A$ 约为多少？${r0Note["zh-CN"]}`,
        ),
        A,
        "",
        [
          slip(
            f.R / r0,
            t("$A = \\left(\\frac{R}{r_0}\\right)^{3}$: cube the ratio.", "$A = \\left(\\frac{R}{r_0}\\right)^{3}$：要把比值立方。"),
          ),
          slip((f.R / r0) ** 2, t("Cube, not square: volume goes as $R^{3}$.", "是立方不是平方：体积正比于 $R^{3}$。")),
        ],
        t(
          `From $R = r_0A^{1/3}$, $A = \\left(\\frac{R}{r_0}\\right)^{3}$:

$$A = \\left(\\frac{${f.R}}{1.2}\\right)^{3} = ${s(f.R / r0, 4)}^{3} \\approx ${s(A)}.$$

**Check.** $1.2 \\times ${s(A)}^{1/3} \\approx ${f.R}\\ \\mathrm{fm}$. ✓`,
          `由 $R = r_0A^{1/3}$ 得 $A = \\left(\\frac{R}{r_0}\\right)^{3}$：

$$A = \\left(\\frac{${f.R}}{1.2}\\right)^{3} = ${s(f.R / r0, 4)}^{3} \\approx ${s(A)}.$$

**检验。** $1.2 \\times ${s(A)}^{1/3} \\approx ${f.R}\\ \\mathrm{fm}$。✓`,
        ),
      );
    }
    const [s1, en1, zh1, A1] = nuclei[f.i] ?? ["", "", "", 1];
    const [s2, en2, zh2, A2] = nuclei[f.j] ?? ["", "", "", 1];
    const ratio = Math.cbrt(A1 / A2);
    return ask(
      t(
        `How many times larger is the radius of a ${en1} nucleus (${s1}) than that of a ${en2} nucleus (${s2})?`,
        `${zh1}原子核（${s1}）的半径是${zh2}原子核（${s2}）的多少倍？`,
      ),
      ratio,
      "",
      [
        slip(A1 / A2, t("Radii go as $A^{1/3}$, not $A$.", "半径正比于 $A^{1/3}$，不是 $A$。")),
        slip(Math.sqrt(A1 / A2), t("Take the cube root, not the square root.", "要开立方，不是开平方。")),
      ],
      t(
        `With $R = r_0A^{1/3}$ the constant cancels:

$$\\frac{R_1}{R_2} = \\left(\\frac{A_1}{A_2}\\right)^{1/3} = \\left(\\frac{${A1}}{${A2}}\\right)^{1/3} \\approx ${s(ratio)}.$$

**Check.** The mass numbers differ by a factor ${s(A1 / A2)}, the radii by much less. ✓`,
        `由 $R = r_0A^{1/3}$，常数约去：

$$\\frac{R_1}{R_2} = \\left(\\frac{A_1}{A_2}\\right)^{1/3} = \\left(\\frac{${A1}}{${A2}}\\right)^{1/3} \\approx ${s(ratio)}.$$

**检验。** 质量数相差 ${s(A1 / A2)} 倍，半径相差小得多。✓`,
      ),
    );
  },
};

/** densityCases ask the density of a nucleus (index), or the radius of a body of given mass (kg) squeezed to nuclear density. */
const densityCases: readonly (readonly ["rho", number] | readonly ["ball", string, string, number])[] = [
  ["rho", 4],
  ["ball", "the Earth", "地球", 5.97e24],
  ["rho", 11],
  ["ball", "the Sun", "太阳", 1.99e30],
  ["rho", 1],
  ["ball", "a neutron star of 1.4 solar masses", "1.4 倍太阳质量的中子星", 2.79e30],
  ["rho", 8],
  ["ball", "the Moon", "月球", 7.35e22],
  ["rho", 0],
  ["ball", "a neutron star of 2 solar masses", "2 倍太阳质量的中子星", 3.98e30],
  ["rho", 6],
  ["ball", "Jupiter", "木星", 1.9e27],
];
const rhoN = (3 * mu) / (4 * Math.PI * (r0 * 1e-15) ** 3);

const nuclearDensity: KnowledgePointDef = {
  id: "nuclear-density",
  title: t("The density of nuclear matter", "核物质的密度"),
  explanation: t(
    `A nucleus of mass number $A$ has mass about $Am_u$ ($m_u = 1.66 \\times 10^{-27}\\ \\mathrm{kg}$) and volume $\\frac{4}{3}\\pi r_0^{3}A$, so its density

$$\\rho = \\frac{Am_u}{\\frac{4}{3}\\pi r_0^{3}A} = \\frac{3m_u}{4\\pi r_0^{3}} \\approx 2.3 \\times 10^{17}\\ \\mathrm{kg/m^{3}}$$

is the **same for every nucleus**: $A$ cancels. A teaspoon of nuclear matter would weigh hundreds of millions of tonnes. A **neutron star** is a ball of such matter about twenty kilometres across; squeezed to nuclear density, the whole Earth would be the size of a few football pitches.

> **Watch out.** Use $r_0$ in metres, $1.2 \\times 10^{-15}\\ \\mathrm{m}$, and cube it.`,
    `质量数为 $A$ 的原子核质量约为 $Am_u$（$m_u = 1.66 \\times 10^{-27}\\ \\mathrm{kg}$），体积为 $\\frac{4}{3}\\pi r_0^{3}A$，所以它的密度

$$\\rho = \\frac{Am_u}{\\frac{4}{3}\\pi r_0^{3}A} = \\frac{3m_u}{4\\pi r_0^{3}} \\approx 2.3 \\times 10^{17}\\ \\mathrm{kg/m^{3}}$$

对**所有原子核都相同**：$A$ 约去了。一茶匙核物质重达几亿吨。**中子星**就是直径约二十千米的一团这种物质；整个地球若压缩到核密度，只有几个足球场大小。

> **注意。** $r_0$ 要用米为单位，即 $1.2 \\times 10^{-15}\\ \\mathrm{m}$，并且要立方。`,
  ),
  generate(rng) {
    const f = rng.cycle(densityCases);
    const note = t(
      " (Take $m_u = 1.66 \\times 10^{-27}\\ \\mathrm{kg}$ and $r_0 = 1.2\\ \\mathrm{fm}$.)",
      "（取 $m_u = 1.66 \\times 10^{-27}\\ \\mathrm{kg}$，$r_0 = 1.2\\ \\mathrm{fm}$。）",
    );
    if (f[0] === "rho") {
      const [sym, en, zh, A] = nuclei[f[1]] ?? ["", "", "", 1];
      const R = r0 * 1e-15 * Math.cbrt(A);
      return ask(
        t(
          `Estimate the density of a ${en} nucleus (${sym}), taking its mass as $Am_u$.${note.en}`,
          `估算${zh}原子核（${sym}）的密度，其质量取 $Am_u$。${note["zh-CN"]}`,
        ),
        rhoN,
        "kg/m^3",
        [
          slip((A * mu) / R ** 3, t("The volume of a sphere is $\\frac{4}{3}\\pi R^{3}$.", "球的体积是 $\\frac{4}{3}\\pi R^{3}$。")),
          slip((A * mu) / ((4 / 3) * Math.PI * R ** 2), t("Cube the radius for the volume.", "求体积要把半径立方。")),
        ],
        t(
          `$R = 1.2 \\times 10^{-15} \\times ${A}^{1/3} \\approx ${s(R)}\\ \\mathrm{m}$, so $V = \\frac{4}{3}\\pi R^{3} \\approx ${s((4 / 3) * Math.PI * R ** 3)}\\ \\mathrm{m^{3}}$ and $m = ${A} \\times 1.66 \\times 10^{-27} = ${s(A * mu)}\\ \\mathrm{kg}$:

$$\\rho = \\frac{m}{V} \\approx ${sq(rhoN, "kg/m^3")}.$$

**Check.** $A$ cancels: every nucleus has this density, $\\frac{3m_u}{4\\pi r_0^{3}}$, about $10^{14}$ times that of water. ✓`,
          `$R = 1.2 \\times 10^{-15} \\times ${A}^{1/3} \\approx ${s(R)}\\ \\mathrm{m}$，所以 $V = \\frac{4}{3}\\pi R^{3} \\approx ${s((4 / 3) * Math.PI * R ** 3)}\\ \\mathrm{m^{3}}$，$m = ${A} \\times 1.66 \\times 10^{-27} = ${s(A * mu)}\\ \\mathrm{kg}$：

$$\\rho = \\frac{m}{V} \\approx ${sq(rhoN, "kg/m^3")}.$$

**检验。** $A$ 约去了：每个原子核的密度都是 $\\frac{3m_u}{4\\pi r_0^{3}}$，约为水的 $10^{14}$ 倍。✓`,
        ),
      );
    }
    const [, en, zh, M] = f;
    const Rb = Math.cbrt((3 * M) / (4 * Math.PI * rhoN));
    return ask(
      t(
        `If ${en} (mass $${s(M)}\\ \\mathrm{kg}$) were made of matter at nuclear density, what would its radius be?${note.en}`,
        `如果${zh}（质量 $${s(M)}\\ \\mathrm{kg}$）由核密度的物质组成，它的半径是多少？${note["zh-CN"]}`,
      ),
      Rb,
      "m",
      [
        slip(
          Math.sqrt((3 * M) / (4 * Math.PI * rhoN)),
          t("$R^{3} = \\frac{3M}{4\\pi\\rho}$: take the cube root.", "$R^{3} = \\frac{3M}{4\\pi\\rho}$：要开立方。"),
        ),
        slip(Math.cbrt(M / rhoN), t("Volume of a sphere is $\\frac{4}{3}\\pi R^{3}$.", "球的体积是 $\\frac{4}{3}\\pi R^{3}$。")),
      ],
      t(
        `Nuclear density is $\\rho = \\frac{3m_u}{4\\pi r_0^{3}} \\approx ${s(rhoN)}\\ \\mathrm{kg/m^{3}}$. A sphere of mass $M$ at this density has

$$R = \\left(\\frac{3M}{4\\pi\\rho}\\right)^{1/3} = \\left(\\frac{3 \\times ${s(M)}}{4\\pi \\times ${s(rhoN)}}\\right)^{1/3} \\approx ${sq(Rb, "m")}.$$

**Check.** ${M > 1e30 ? "Some ten kilometres: the size of real neutron stars." : "Astonishingly small: ordinary matter is almost all empty space."} ✓`,
        `核密度为 $\\rho = \\frac{3m_u}{4\\pi r_0^{3}} \\approx ${s(rhoN)}\\ \\mathrm{kg/m^{3}}$。质量为 $M$、密度为此值的球

$$R = \\left(\\frac{3M}{4\\pi\\rho}\\right)^{1/3} = \\left(\\frac{3 \\times ${s(M)}}{4\\pi \\times ${s(rhoN)}}\\right)^{1/3} \\approx ${sq(Rb, "m")}.$$

**检验。** ${M > 1e30 ? "约十千米：正是真实中子星的大小。" : "小得惊人：普通物质几乎全是空的。"}✓`,
      ),
    );
  },
};

const forceFacts: readonly Fact[] = [
  fact(
    ["What holds protons together in a nucleus despite their electric repulsion?", "是什么使原子核中的质子在电斥力下仍结合在一起？"],
    ["The strong nuclear force", "强核力"],
    [
      ["Gravity", "引力"],
      ["The magnetic force", "磁力"],
      ["The weak force", "弱力"],
    ],
    [
      "The strong force between nucleons is about a hundred times the electric force at nuclear distances.",
      "在原子核尺度上，核子间的强力约为电力的一百倍。",
    ],
  ),
  fact(
    ["What is the range of the strong nuclear force between nucleons?", "核子间强核力的力程是多少？"],
    ["About 2 to 3 fm", "约 2 到 3 fm"],
    [
      ["About the size of an atom", "约一个原子的大小"],
      ["Unlimited, like gravity", "无限远，像引力一样"],
      ["About 1 nm", "约 1 nm"],
    ],
    [
      "It falls almost to nothing beyond a few femtometres, so each nucleon feels only its nearest neighbours.",
      "超过几飞米它几乎降为零，所以每个核子只感受到最近的邻居。",
    ],
  ),
  fact(
    ["Does the strong force act differently between protons and neutrons?", "强力在质子和中子之间的作用不同吗？"],
    ["No: it is nearly the same for p–p, p–n and n–n", "不：p–p、p–n 和 n–n 之间几乎相同"],
    [
      ["It acts only between protons", "只作用于质子之间"],
      ["It acts only between neutrons", "只作用于中子之间"],
      ["It repels protons and attracts neutrons", "排斥质子、吸引中子"],
    ],
    [
      "The strong force does not depend on charge; only the electric repulsion tells protons apart.",
      "强力与电荷无关；只有电斥力区分质子。",
    ],
  ),
  fact(
    ["Why do heavy stable nuclei have more neutrons than protons?", "为什么重的稳定原子核中子比质子多？"],
    ["Extra neutrons add strong attraction without adding electric repulsion", "额外的中子增加强吸引力而不增加电斥力"],
    [
      ["Neutrons are lighter than protons", "中子比质子轻"],
      ["Protons decay inside nuclei", "质子在原子核内衰变"],
      ["Neutrons have negative charge", "中子带负电"],
    ],
    [
      "Coulomb repulsion acts between every pair of protons and grows as $Z^{2}$, while the strong force acts only between neighbours.",
      "库仑斥力作用于每对质子之间，随 $Z^{2}$ 增长，而强力只作用于相邻核子之间。",
    ],
  ),
  fact(
    ["Why is there no stable nucleus with more than 83 protons?", "为什么没有质子数超过 83 的稳定原子核？"],
    ["The long-range electric repulsion of so many protons outweighs the short-range strong force", "这么多质子的长程电斥力超过了短程强力"],
    [
      ["There are not enough neutrons in the universe", "宇宙中的中子不够"],
      ["The nucleus would be larger than the atom", "原子核会比原子还大"],
      ["The strong force changes sign", "强力改变符号"],
    ],
    [
      "Every proton repels all the others, but each nucleon is held only by its neighbours; beyond bismuth all nuclei decay.",
      "每个质子都排斥所有其他质子，但每个核子只被邻居吸引；铋以后的原子核都会衰变。",
    ],
  ),
  fact(
    [
      "What happens to the strong force when two nucleons are pushed closer than about 0.5 fm?",
      "两个核子被推到小于约 0.5 fm 时，强力会怎样？",
    ],
    ["It becomes strongly repulsive", "变成强烈的排斥"],
    [
      ["It becomes infinitely attractive", "变成无限大的吸引"],
      ["It vanishes", "消失"],
      ["It turns into gravity", "变成引力"],
    ],
    [
      "This repulsive core keeps nucleons from collapsing together and is why nuclear density is constant.",
      "这个排斥芯使核子不会塌缩在一起，也是核密度恒定的原因。",
    ],
  ),
  fact(
    [
      "For light stable nuclei such as ¹²C and ¹⁶O, how do the numbers of protons and neutrons compare?",
      "对 ¹²C、¹⁶O 这样的轻稳定核，质子数和中子数相比如何？",
    ],
    ["They are about equal", "大致相等"],
    [
      ["Neutrons are about twice the protons", "中子约为质子的两倍"],
      ["There are no neutrons", "没有中子"],
      ["Protons are about twice the neutrons", "质子约为中子的两倍"],
    ],
    [
      "With few protons the Coulomb repulsion is small, and the Pauli principle favours filling proton and neutron levels equally.",
      "质子少时库仑斥力小，泡利原理倾向于质子和中子能级同等填充。",
    ],
  ),
  fact(
    ["A nucleus has too many neutrons to be stable. How does it usually decay?", "某原子核中子过多而不稳定。它通常怎样衰变？"],
    ["β⁻ decay: a neutron becomes a proton", "β⁻ 衰变：一个中子变成质子"],
    [
      ["β⁺ decay: a proton becomes a neutron", "β⁺ 衰变：一个质子变成中子"],
      ["By emitting a proton", "放出一个质子"],
      ["By capturing a neutron", "俘获一个中子"],
    ],
    ["Turning a neutron into a proton moves the nucleus back towards the line of stability.", "把中子变成质子使原子核回到稳定线附近。"],
  ),
  fact(
    ["Why is the binding energy per nucleon nearly constant for medium and heavy nuclei?", "为什么中等和重原子核每核子的结合能几乎恒定？"],
    [
      "The strong force is short-ranged, so each nucleon bonds only with its nearest neighbours",
      "强力是短程的，所以每个核子只与最近的邻居结合",
    ],
    [
      ["Each nucleon attracts all others equally", "每个核子同等地吸引所有其他核子"],
      ["Gravity balances the electric force", "引力平衡了电力"],
      ["Every nucleus has the same number of protons", "每个原子核质子数相同"],
    ],
    [
      "If every nucleon attracted every other, binding would grow as $A^{2}$; instead it grows about as $A$: saturation.",
      "如果每个核子吸引所有其他核子，结合能会随 $A^{2}$ 增长；实际上大约随 $A$ 增长：这就是饱和性。",
    ],
  ),
  fact(
    [
      "Which force, apart from the strong force, acts inside the nucleus and causes β decay?",
      "除强力外，哪种力在原子核内起作用并引起 β 衰变？",
    ],
    ["The weak force", "弱力"],
    [
      ["Gravity", "引力"],
      ["The magnetic force alone", "单纯的磁力"],
      ["Friction", "摩擦力"],
    ],
    [
      "The weak force can turn a neutron into a proton (or the reverse), emitting an electron or positron and a neutrino.",
      "弱力能把中子变成质子（或反过来），放出电子或正电子以及中微子。",
    ],
  ),
];

const nuclearForce: KnowledgePointDef = {
  id: "nuclear-force-and-stability",
  title: t("The nuclear force and stability", "核力与稳定性"),
  explanation: t(
    `Protons repel each other, yet nuclei hold together. The **strong nuclear force** does it:

- it is **strong**: about a hundred times the electric force at nuclear distances;
- it is **short-ranged**: about 2 to 3 fm, so each nucleon feels only its neighbours, and it turns **repulsive** below about 0.5 fm, which keeps nuclear density constant;
- it is **charge-independent**: the same for p–p, p–n and n–n.

Electric repulsion, by contrast, reaches every proton. So light nuclei have $N \\approx Z$, but heavy ones need extra neutrons ($N \\approx 1.5Z$ for lead); beyond bismuth ($Z = 83$) none is stable. Nuclei with too many neutrons undergo β⁻ decay, too few β⁺ decay or electron capture, through the **weak force**.

> **Watch out.** Neutrons help stability by adding attraction without repulsion, not by being neutral magnets or glue of their own kind.`,
    `质子相互排斥，原子核却能结合在一起。这靠的是**强核力**：

- 它很**强**：在原子核尺度上约为电力的一百倍；
- 它是**短程**的：约 2 到 3 fm，所以每个核子只感受到邻居；在约 0.5 fm 以内它变成**排斥**的，使核密度保持恒定；
- 它与**电荷无关**：p–p、p–n、n–n 之间都相同。

相比之下，电斥力作用于每个质子。所以轻核 $N \\approx Z$，重核则需要额外的中子（铅为 $N \\approx 1.5Z$）；铋（$Z = 83$）以后没有稳定核。中子过多的原子核通过**弱力**发生 β⁻ 衰变，中子过少的发生 β⁺ 衰变或电子俘获。

> **注意。** 中子增强稳定性，是因为它增加吸引而不增加排斥。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(forceFacts),
      t(
        "The strong force is strong, short-ranged and charge-blind; the Coulomb force reaches every proton.",
        "强力强、短程且与电荷无关；库仑力作用于每个质子。",
      ),
    );
  },
};

/** nuclearSize teaches the radius and density of nuclei and the nuclear force. */
export const nuclearSize: TopicDef = {
  id: "nuclear-radius-and-density",
  title: t("Nuclear Radius and Density", "原子核的半径与密度"),
  summary: t(
    "Use R = r₀A^(1/3) for nuclear radii, find the constant density of nuclear matter and its consequences, and explain the nuclear force and the stability of nuclei.",
    "用 R = r₀A^(1/3) 求原子核半径，求核物质的恒定密度及其推论，并解释核力和原子核的稳定性。",
  ),
  strand: "modern",
  prerequisites: ["nuclear-binding-energy"],
  encompasses: [],
  intro: t(
    `If an atom were the size of a football stadium, its nucleus would be a pea on the centre spot, yet it would carry almost all the mass.

Nuclei turn out to be remarkably simple in one way: all of them have the same density, as if built from identical marbles packed tight.

In this lesson we find the sizes and densities of nuclei and the force that holds them together.`,
    `如果原子有足球场那么大，原子核就是中圈上的一颗豌豆，却几乎集中了全部质量。

原子核在一个方面出奇地简单：所有原子核的密度都相同，就像用一模一样的弹珠紧紧堆成的。

这节课求原子核的大小和密度，以及把它们结合在一起的力。`,
  ),
  knowledgePoints: [nuclearRadius, nuclearDensity, nuclearForce],
};

// ---------------------------------------------------------------- the binding-energy curve

/** mH is the mass of a hydrogen atom and mN of a neutron, in u. */
const mH = 1.007825;
const mN = 1.008665;
/** stability gives the most stable Z for a mass number, and semf the liquid-drop binding energy per nucleon in MeV. */
const stableZ = (A: number) => A / (2 + 0.0153 * A ** (2 / 3));
const semf = (A: number) => {
  const Z = stableZ(A);
  return (15.8 * A - 18.3 * A ** (2 / 3) - (0.714 * Z * Z) / Math.cbrt(A) - (23.2 * (A - 2 * Z) ** 2) / A) / A;
};

const curveFigure = fig(
  graph({ xMax: 250, xStep: 25, yMin: 0, yMax: 10, yStep: 1, xName: "A", yName: "B/A (MeV)", xLabelEvery: 2, yLabelEvery: 2 }, [
    { kind: "line", points: Array.from({ length: 48 }, (_, i) => [15 + i * 5, semf(15 + i * 5)] as [number, number]), accent: true },
    { kind: "point", at: [2, 1.11], label: "²H", dir: "e" },
    { kind: "point", at: [4, 7.07], label: "⁴He", dir: "e" },
    { kind: "point", at: [56, 8.79], label: "⁵⁶Fe", dir: "n" },
    { kind: "point", at: [238, 7.57], label: "²³⁸U", dir: "n" },
  ]),
  "Binding energy per nucleon B/A in MeV against mass number A from 0 to 250. A smooth curve rises steeply from light nuclei to a broad maximum of about 8.8 MeV near A = 56, marked ⁵⁶Fe, then falls slowly to about 7.6 MeV at ²³⁸U. Deuterium ²H sits far below at 1.1 MeV, and ⁴He stands above the curve at 7.1 MeV.",
  "每核子结合能 B/A（MeV）随质量数 A（0 到 250）的变化。平滑曲线从轻核陡升，在 A = 56 附近（标为 ⁵⁶Fe）达到约 8.8 MeV 的宽峰，然后缓慢降到 ²³⁸U 的约 7.6 MeV。氘 ²H 远在下方，为 1.1 MeV；⁴He 高出曲线，为 7.1 MeV。",
);

/** massCases are nuclides by symbol, names, Z, A and atomic mass in u, and whether the binding energy per nucleon (else the total) is asked. */
const massCases: readonly (readonly [string, string, string, number, number, number, boolean])[] = [
  ["⁴He", "helium-4", "氦-4", 2, 4, 4.002602, false],
  ["⁵⁶Fe", "iron-56", "铁-56", 26, 56, 55.934936, true],
  ["¹²C", "carbon-12", "碳-12", 6, 12, 12, false],
  ["²³⁸U", "uranium-238", "铀-238", 92, 238, 238.050788, true],
  ["⁷Li", "lithium-7", "锂-7", 3, 7, 7.016003, false],
  ["¹⁶O", "oxygen-16", "氧-16", 8, 16, 15.994915, true],
  ["²⁰⁸Pb", "lead-208", "铅-208", 82, 208, 207.976652, false],
  ["⁶²Ni", "nickel-62", "镍-62", 28, 62, 61.928345, true],
  ["¹⁴N", "nitrogen-14", "氮-14", 7, 14, 14.003074, false],
  ["⁴⁰Ca", "calcium-40", "钙-40", 20, 40, 39.962591, true],
  ["²⁰Ne", "neon-20", "氖-20", 10, 20, 19.99244, false],
  ["¹⁹⁷Au", "gold-197", "金-197", 79, 197, 196.966569, true],
];

const bindingFromMasses: KnowledgePointDef = {
  id: "binding-energy-from-masses",
  title: t("Binding energy from atomic masses", "由原子质量求结合能"),
  explanation: t(
    `The **binding energy** $B$ is the energy needed to pull a nucleus apart into free nucleons. It shows up as missing mass: with **atomic** masses (which include the electrons),

$$B = \\left[Zm_{\\mathrm{H}} + (A - Z)m_n - M_{\\text{atom}}\\right]c^{2},$$

with $m_{\\mathrm{H}} = 1.007825\\ \\mathrm{u}$ (a hydrogen atom, so the $Z$ electrons cancel), $m_n = 1.008665\\ \\mathrm{u}$ and $1\\ \\mathrm{u}\\,c^{2} = 931.5\\ \\mathrm{MeV}$.

Dividing by $A$ gives the **binding energy per nucleon** $\\frac{B}{A}$, the measure of how tightly a nucleus is held: about 8 MeV for most nuclei.

> **Watch out.** Use the hydrogen **atom**'s mass with atomic masses, not the bare proton's, or the electrons' masses do not cancel.`,
    `**结合能** $B$ 是把原子核拆成自由核子所需的能量。它表现为质量亏损：用**原子**质量（包含电子）表示，

$$B = \\left[Zm_{\\mathrm{H}} + (A - Z)m_n - M_{\\text{原子}}\\right]c^{2},$$

其中 $m_{\\mathrm{H}} = 1.007825\\ \\mathrm{u}$（氢原子质量，于是 $Z$ 个电子相互抵消），$m_n = 1.008665\\ \\mathrm{u}$，$1\\ \\mathrm{u}\\,c^{2} = 931.5\\ \\mathrm{MeV}$。

除以 $A$ 得**每核子结合能** $\\frac{B}{A}$，它衡量原子核结合得有多紧：大多数原子核约为 8 MeV。

> **注意。** 用原子质量时要配氢**原子**的质量，不能用裸质子的质量，否则电子质量不能抵消。`,
  ),
  generate(rng) {
    const [sym, en, zh, Z, A, M, perNucleon] = rng.cycle(massCases);
    const dm = Z * mH + (A - Z) * mN - M;
    const B = dm * uMeV;
    const ans = perNucleon ? B / A : B;
    const mp = 1.007276;
    const wrongDm = Z * mp + (A - Z) * mN - M;
    return ask(
      t(
        `The atomic mass of ${en} (${sym}, $Z = ${Z}$) is $${M}\\ \\mathrm{u}$. What is its ${perNucleon ? "binding energy per nucleon" : "total binding energy"}? (Take $m_{\\mathrm{H}} = 1.007825\\ \\mathrm{u}$, $m_n = 1.008665\\ \\mathrm{u}$, $1\\ \\mathrm{u}\\,c^{2} = 931.5\\ \\mathrm{MeV}$.)`,
        `${zh}（${sym}，$Z = ${Z}$）的原子质量为 $${M}\\ \\mathrm{u}$。它的${perNucleon ? "每核子结合能" : "总结合能"}是多少？（取 $m_{\\mathrm{H}} = 1.007825\\ \\mathrm{u}$，$m_n = 1.008665\\ \\mathrm{u}$，$1\\ \\mathrm{u}\\,c^{2} = 931.5\\ \\mathrm{MeV}$。）`,
      ),
      ans,
      "MeV",
      [
        slip(
          perNucleon ? (wrongDm * uMeV) / A : wrongDm * uMeV,
          t("With atomic masses use the hydrogen atom's mass, so the electrons cancel.", "用原子质量时要配氢原子质量，使电子质量抵消。"),
        ),
        slip(
          perNucleon ? B : B / A,
          perNucleon
            ? t("Divide the total by $A$ for the energy per nucleon.", "每核子结合能要把总结合能除以 $A$。")
            : t("That is per nucleon; the question asks for the total.", "那是每核子的；题目问的是总结合能。"),
        ),
      ],
      t(
        `The mass defect is

$$\\Delta m = ${Z} \\times 1.007825 + ${A - Z} \\times 1.008665 - ${M} = ${s(dm, 5)}\\ \\mathrm{u},$$

so $B = ${s(dm, 5)} \\times 931.5 \\approx ${s(B, 4)}\\ \\mathrm{MeV}$${perNucleon ? ` and $\\frac{B}{A} = \\frac{${s(B, 4)}}{${A}} \\approx ${sq(ans, "MeV")}$` : ""}.

**Check.** ${perNucleon ? "About 8 MeV per nucleon, on the binding-energy curve." : `Per nucleon that is $${s(B / A)}\\ \\mathrm{MeV}$, near the curve's 7 to 9 MeV.`} ✓`,
        `质量亏损为

$$\\Delta m = ${Z} \\times 1.007825 + ${A - Z} \\times 1.008665 - ${M} = ${s(dm, 5)}\\ \\mathrm{u},$$

所以 $B = ${s(dm, 5)} \\times 931.5 \\approx ${s(B, 4)}\\ \\mathrm{MeV}$${perNucleon ? `，$\\frac{B}{A} = \\frac{${s(B, 4)}}{${A}} \\approx ${sq(ans, "MeV")}$` : ""}。

**检验。** ${perNucleon ? "每核子约 8 MeV，落在结合能曲线上。" : `每核子为 $${s(B / A)}\\ \\mathrm{MeV}$，接近曲线上的 7 到 9 MeV。`}✓`,
      ),
    );
  },
};

const curveFacts: readonly Fact[] = [
  fact(
    [
      "In the figure, near which mass number are nuclei most tightly bound per nucleon?",
      "图中，每核子结合得最紧的原子核在哪个质量数附近？",
    ],
    ["About 56 to 62 (iron and nickel)", "约 56 到 62（铁和镍）"],
    [
      ["About 4 (helium)", "约 4（氦）"],
      ["About 238 (uranium)", "约 238（铀）"],
      ["About 120", "约 120"],
    ],
    ["The curve peaks at about 8.8 MeV per nucleon near iron-56 and nickel-62.", "曲线在铁-56 和镍-62 附近达到每核子约 8.8 MeV 的峰值。"],
    curveFigure,
  ),
  fact(
    ["Using the figure, why does splitting uranium release energy?", "根据图，为什么分裂铀会释放能量？"],
    ["The fragments, near A ≈ 120, are bound about 0.9 MeV per nucleon more tightly", "碎片（A ≈ 120 附近）每核子结合得更紧，约多 0.9 MeV"],
    [
      ["Uranium is the most tightly bound nucleus", "铀是结合最紧的原子核"],
      ["The fragments have more mass than the uranium", "碎片的质量比铀大"],
      ["Splitting creates new nucleons", "分裂产生了新的核子"],
    ],
    [
      "Moving up the curve from 7.6 to about 8.5 MeV per nucleon for some 236 nucleons gives about 200 MeV.",
      "约 236 个核子从每核子 7.6 MeV 升到约 8.5 MeV，共放出约 200 MeV。",
    ],
    curveFigure,
  ),
  fact(
    ["Using the figure, why does fusing light nuclei release energy?", "根据图，为什么轻核聚变会释放能量？"],
    [
      "The curve rises steeply for light nuclei, so the product is more tightly bound per nucleon",
      "轻核部分曲线陡升，所以产物每核子结合得更紧",
    ],
    [
      ["Light nuclei have no binding energy", "轻核没有结合能"],
      ["The product has more nucleons than were put in", "产物的核子数多于反应物"],
      ["Fusion destroys mass completely", "聚变使质量完全消失"],
    ],
    [
      "From deuterium at 1.1 to helium-4 at 7.1 MeV per nucleon is a large step up: fusion gives more energy per nucleon than fission.",
      "从氘的每核子 1.1 MeV 到氦-4 的 7.1 MeV 是一大步：聚变每核子放出的能量比裂变多。",
    ],
    curveFigure,
  ),
  fact(
    ["In the figure, why does ⁴He stand out above the smooth curve?", "图中，为什么 ⁴He 高出平滑曲线？"],
    [
      "Two protons and two neutrons fill the lowest levels completely: an unusually stable nucleus",
      "两个质子和两个中子恰好填满最低能级：异常稳定的原子核",
    ],
    [
      ["It is the heaviest light nucleus", "它是最重的轻核"],
      ["It has no protons", "它没有质子"],
      ["It is radioactive", "它有放射性"],
    ],
    [
      "This is why alpha particles, not single nucleons, are what heavy nuclei throw out.",
      "这就是重核放出的是 α 粒子而不是单个核子的原因。",
    ],
    curveFigure,
  ),
  fact(
    ["Why can't iron be used as nuclear fuel, either by fission or by fusion?", "为什么铁既不能通过裂变、也不能通过聚变作为核燃料？"],
    [
      "It sits at the top of the curve, so either change lowers the binding per nucleon",
      "它位于曲线顶端，任何一种变化都会降低每核子结合能",
    ],
    [
      ["It is too common", "它太常见了"],
      ["It is magnetic", "它有磁性"],
      ["It has too few neutrons", "它的中子太少"],
    ],
    [
      "Energy is released only by moving towards the peak; stars that build up iron cores run out of fuel and collapse.",
      "只有向峰值移动才放出能量；建成铁核的恒星耗尽燃料而坍缩。",
    ],
    curveFigure,
  ),
  fact(
    ["Roughly what is the binding energy per nucleon of most nuclei?", "大多数原子核的每核子结合能大约是多少？"],
    ["About 8 MeV", "约 8 MeV"],
    [
      ["About 8 eV", "约 8 eV"],
      ["About 938 MeV", "约 938 MeV"],
      ["About 0.8 MeV", "约 0.8 MeV"],
    ],
    [
      "Except for the lightest, nuclei lie between about 7.5 and 8.8 MeV per nucleon: a million times the binding of electrons in atoms.",
      "除最轻的以外，原子核每核子在约 7.5 到 8.8 MeV 之间：是原子中电子结合能的一百万倍。",
    ],
  ),
  fact(
    ["Why does the curve fall slowly for heavy nuclei?", "为什么曲线在重核部分缓慢下降？"],
    ["The Coulomb repulsion of many protons grows faster than the strong-force binding", "许多质子的库仑斥力增长得比强力结合快"],
    [
      ["Heavy nuclei have fewer neutrons", "重核中子较少"],
      ["The strong force gets longer-ranged", "强力力程变长"],
      ["Heavy nuclei are smaller", "重核更小"],
    ],
    [
      "Repulsion acts between all $\\frac{Z(Z-1)}{2}$ proton pairs, while each nucleon is bound only by its neighbours.",
      "斥力作用于所有 $\\frac{Z(Z-1)}{2}$ 对质子，而每个核子只被邻居束缚。",
    ],
  ),
  fact(
    ["Why does the curve rise for the lightest nuclei?", "为什么曲线在最轻的原子核部分上升？"],
    ["A larger share of their nucleons sit at the surface with fewer neighbours", "它们有更大比例的核子在表面，邻居较少"],
    [
      ["Light nuclei have more protons than neutrons", "轻核质子比中子多"],
      ["Their Coulomb energy is largest", "它们的库仑能最大"],
      ["They have no strong force", "它们没有强力"],
    ],
    [
      "Surface nucleons are under-bound; the surface share falls as $A^{-1/3}$, so binding per nucleon rises with $A$.",
      "表面核子结合不足；表面所占比例按 $A^{-1/3}$ 下降，所以每核子结合能随 $A$ 上升。",
    ],
  ),
  fact(
    ["Which nucleus has the larger total binding energy: ⁵⁶Fe or ²³⁸U?", "哪个原子核的总结合能更大：⁵⁶Fe 还是 ²³⁸U？"],
    ["²³⁸U", "²³⁸U"],
    [
      ["⁵⁶Fe", "⁵⁶Fe"],
      ["They are equal", "相等"],
      ["Neither has binding energy", "两者都没有结合能"],
    ],
    [
      "Iron is bound more per nucleon, but uranium has over four times as many nucleons: about 1800 MeV against 490 MeV.",
      "铁每核子结合得更紧，但铀的核子数多四倍多：约 1800 MeV 对 490 MeV。",
    ],
  ),
  fact(
    ["Where do the elements heavier than iron in the universe come from?", "宇宙中比铁重的元素来自哪里？"],
    ["Neutron capture in stars, supernovae and neutron-star mergers", "恒星中的中子俘获、超新星和中子星并合"],
    [
      ["Ordinary fusion in the cores of stars like the Sun", "像太阳这样的恒星核心中的普通聚变"],
      ["The Big Bang directly", "直接来自大爆炸"],
      ["Fission of lighter nuclei", "较轻原子核的裂变"],
    ],
    [
      "Beyond the peak fusion costs energy, so heavy nuclei are built by adding neutrons, which feel no Coulomb barrier, then β decay.",
      "过了峰值后聚变要消耗能量，所以重核靠加入中子（不受库仑势垒阻挡）再经 β 衰变而建成。",
    ],
  ),
];

const readingCurve: KnowledgePointDef = {
  id: "reading-the-binding-energy-curve",
  title: t("Reading the binding-energy curve", "解读结合能曲线"),
  explanation: t(
    `Plot $\\frac{B}{A}$ against $A$:

{{figure 0}}

- It rises steeply through the light nuclei (with ⁴He unusually high), reaches about **8.8 MeV near iron-56 and nickel-62**, and falls slowly to about 7.6 MeV for uranium.
- Any change that moves nuclei **towards the peak** releases energy: **fusion** of light nuclei, and **fission** of heavy ones.
- Iron, at the top, can release energy neither way: stars that make iron cores collapse.

> **Watch out.** The curve shows binding **per nucleon**; heavy nuclei have the largest **total** binding energy.`,
    `把 $\\frac{B}{A}$ 对 $A$ 作图：

{{figure 0}}

- 它在轻核部分陡升（⁴He 异常地高），在**铁-56 和镍-62 附近达到约 8.8 MeV**，然后缓慢降到铀的约 7.6 MeV。
- 任何使原子核**向峰值移动**的变化都放出能量：轻核的**聚变**和重核的**裂变**。
- 位于顶端的铁两种方式都不能放出能量：形成铁核的恒星会坍缩。

> **注意。** 曲线显示的是**每核子**结合能；**总**结合能最大的是重核。`,
  ),
  figures: [curveFigure],
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(curveFacts),
      t(
        "Binding per nucleon peaks near iron; moving towards the peak releases energy.",
        "每核子结合能在铁附近达到峰值；向峰值移动就释放能量。",
      ),
    );
  },
};

const dropFacts: readonly Fact[] = [
  fact(
    [
      "In the liquid-drop model, why is the main (volume) term of the binding energy proportional to $A$?",
      "液滴模型中，为什么结合能的主项（体积项）与 $A$ 成正比？",
    ],
    ["Each nucleon bonds only with its neighbours, like molecules in a drop", "每个核子只与邻居结合，就像液滴中的分子"],
    [
      ["Each nucleon attracts every other nucleon", "每个核子吸引所有其他核子"],
      ["Protons repel each other", "质子相互排斥"],
      ["The nucleus is hollow", "原子核是空心的"],
    ],
    [
      "A short-ranged, saturating force gives the same binding to each interior nucleon, so the total grows as their number, $A$.",
      "短程且饱和的力使每个内部核子获得同样的结合能，所以总量随核子数 $A$ 增长。",
    ],
  ),
  fact(
    [
      "Which term of the liquid-drop model reduces binding because nucleons at the edge have fewer neighbours?",
      "液滴模型中，哪一项因边缘核子邻居较少而减小结合能？",
    ],
    ["The surface term, proportional to $A^{2/3}$", "表面项，正比于 $A^{2/3}$"],
    [
      ["The Coulomb term", "库仑项"],
      ["The asymmetry term", "不对称项"],
      ["The volume term", "体积项"],
    ],
    [
      "Like surface tension in a liquid: the surface area $4\\pi R^{2}$ grows as $A^{2/3}$.",
      "就像液体的表面张力：表面积 $4\\pi R^{2}$ 随 $A^{2/3}$ 增长。",
    ],
  ),
  fact(
    ["Which term of the liquid-drop model grows as $\\frac{Z^{2}}{A^{1/3}}$?", "液滴模型中哪一项随 $\\frac{Z^{2}}{A^{1/3}}$ 增长？"],
    ["The Coulomb term, from the protons' repulsion", "库仑项，来自质子之间的排斥"],
    [
      ["The surface term", "表面项"],
      ["The pairing term", "对能项"],
      ["The volume term", "体积项"],
    ],
    [
      "A uniformly charged sphere of charge $Ze$ and radius $R \\propto A^{1/3}$ has electric energy proportional to $\\frac{Z^{2}}{R}$.",
      "电荷为 $Ze$、半径 $R \\propto A^{1/3}$ 的均匀带电球，其电能正比于 $\\frac{Z^{2}}{R}$。",
    ],
  ),
  fact(
    ["What does the asymmetry term of the liquid-drop model account for?", "液滴模型中的不对称项考虑的是什么？"],
    ["The Pauli principle's cost of having unequal numbers of protons and neutrons", "质子数和中子数不等时泡利原理带来的能量代价"],
    [
      ["The shape of the nucleus", "原子核的形状"],
      ["The electrons of the atom", "原子中的电子"],
      ["Gravity inside the nucleus", "原子核内的引力"],
    ],
    [
      "Protons and neutrons fill separate ladders of levels; piling extra neutrons onto their own ladder puts them in higher levels.",
      "质子和中子分别填充各自的能级阶梯；多出来的中子只能堆在自己的阶梯上，进入更高的能级。",
    ],
  ),
  fact(
    [
      "Why are nuclei with even numbers of both protons and neutrons the most common stable nuclei?",
      "为什么质子数和中子数都是偶数的原子核在稳定核中最常见？",
    ],
    ["Like nucleons pair up with opposite spins and bind more tightly: the pairing term", "同类核子以相反自旋配对，结合得更紧：对能项"],
    [
      ["Even numbers are easier to make in stars", "恒星中更容易产生偶数"],
      ["Odd nucleons repel", "奇数核子相互排斥"],
      ["The Coulomb term vanishes for even $Z$", "偶数 $Z$ 时库仑项消失"],
    ],
    [
      "Of about 250 stable nuclides, some 150 are even–even and only four (like ¹⁴N) odd–odd.",
      "约 250 种稳定核素中，约 150 种是偶-偶核，奇-奇核只有四种（如 ¹⁴N）。",
    ],
  ),
  fact(
    ["What does the liquid-drop model explain well?", "液滴模型能很好地解释什么？"],
    ["The overall shape of the binding-energy curve and fission", "结合能曲线的总体形状和裂变"],
    [
      ["The exact energy levels of nuclei", "原子核精确的能级"],
      ["The spectra of atoms", "原子光谱"],
      ["Why electrons have spin", "电子为什么有自旋"],
    ],
    [
      "A charged drop that is stretched can split in two when Coulomb repulsion beats surface tension: Bohr and Wheeler's picture of fission (1939).",
      "带电液滴被拉长时，若库仑斥力胜过表面张力就会一分为二：这是玻尔和惠勒的裂变图像（1939 年）。",
    ],
  ),
  fact(
    ["What are the magic numbers of nuclei?", "原子核的幻数是什么？"],
    [
      "Numbers of protons or neutrons (2, 8, 20, 28, 50, 82, 126) that give extra stability, like filled shells",
      "带来额外稳定性的质子数或中子数（2、8、20、28、50、82、126），就像满壳层",
    ],
    [
      ["Mass numbers of radioactive nuclei", "放射性原子核的质量数"],
      ["Numbers of electrons in noble gases", "稀有气体的电子数"],
      ["Numbers predicted by the liquid-drop model", "液滴模型预言的数"],
    ],
    [
      "The liquid drop cannot explain them; the shell model, with nucleons in levels like electrons, does.",
      "液滴模型不能解释它们；壳层模型把核子放在类似电子的能级中，可以解释。",
    ],
  ),
  fact(
    [
      "As $A$ grows, which two terms of the liquid-drop model together make heavy nuclei less tightly bound per nucleon?",
      "随 $A$ 增大，液滴模型中哪两项共同使重核每核子结合得较松？",
    ],
    ["The Coulomb and asymmetry terms", "库仑项和不对称项"],
    [
      ["The volume and surface terms", "体积项和表面项"],
      ["The pairing and volume terms", "对能项和体积项"],
      ["Only the surface term", "只有表面项"],
    ],
    [
      "Heavy nuclei have many protons repelling and, to limit that, extra neutrons that cost asymmetry energy.",
      "重核有许多相互排斥的质子，为减少排斥又有多余的中子，这要付出不对称能。",
    ],
  ),
  fact(
    ["Why is the liquid-drop model called that?", "液滴模型为什么叫这个名字？"],
    ["Nuclei, like drops, have constant density and a surface energy", "原子核像液滴一样，密度恒定且有表面能"],
    [
      ["Nuclei are made of water", "原子核由水组成"],
      ["Nuclei flow like liquids in a field", "原子核在场中像液体一样流动"],
      ["Nuclei evaporate", "原子核会蒸发"],
    ],
    [
      "Constant density and saturation make a nucleus like a tiny incompressible drop with surface tension, carrying charge.",
      "密度恒定和饱和性使原子核就像一个带电的、不可压缩的、有表面张力的小液滴。",
    ],
  ),
  fact(
    ["Which of these makes a nucleus less tightly bound?", "下列哪一项使原子核结合得较松？"],
    ["A large excess of neutrons over protons", "中子比质子多出很多"],
    [
      ["Even numbers of protons and neutrons", "质子数和中子数都是偶数"],
      ["A mass number near 56", "质量数接近 56"],
      ["A magic number of neutrons", "中子数为幻数"],
    ],
    [
      "The asymmetry term grows as $\\frac{(N - Z)^{2}}{A}$, so a large imbalance lowers the binding.",
      "不对称项随 $\\frac{(N - Z)^{2}}{A}$ 增大，所以严重失衡会降低结合能。",
    ],
  ),
];

const liquidDrop: KnowledgePointDef = {
  id: "liquid-drop-model",
  title: t("The liquid-drop model", "液滴模型"),
  explanation: t(
    `Because nuclear matter has constant density and its force saturates, a nucleus is like a charged liquid drop. The **semi-empirical mass formula** writes its binding energy as a sum of terms, each with a clear meaning:

- **volume**, $\\propto A$: every nucleon bonds with its neighbours;
- **surface**, $\\propto -A^{2/3}$: those at the surface have fewer neighbours;
- **Coulomb**, $\\propto -\\frac{Z^{2}}{A^{1/3}}$: every pair of protons repels;
- **asymmetry**, $\\propto -\\frac{(N - Z)^{2}}{A}$: by the Pauli principle unequal numbers cost energy;
- **pairing**: even numbers of protons and of neutrons bind a little more.

Together these reproduce the binding-energy curve to within about 1%, and explain fission. What they miss, the **magic numbers** 2, 8, 20, 28, 50, 82, 126, needs the shell model.

> **Watch out.** The surface, Coulomb and asymmetry terms all **reduce** binding; only the volume term adds.`,
    `由于核物质密度恒定且核力饱和，原子核就像一个带电的液滴。**半经验质量公式**把结合能写成几项之和，每项意义明确：

- **体积项**，$\\propto A$：每个核子与邻居结合；
- **表面项**，$\\propto -A^{2/3}$：表面的核子邻居较少；
- **库仑项**，$\\propto -\\frac{Z^{2}}{A^{1/3}}$：每对质子相互排斥；
- **不对称项**，$\\propto -\\frac{(N - Z)^{2}}{A}$：按泡利原理，数目不等要付出能量；
- **对能项**：质子数和中子数为偶数时结合得稍紧。

它们合起来以约 1% 的精度再现结合能曲线，并能解释裂变。它们遗漏的**幻数** 2、8、20、28、50、82、126 需要用壳层模型解释。

> **注意。** 表面项、库仑项和不对称项都**减小**结合能；只有体积项是增加的。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(dropFacts),
      t(
        "Volume adds binding; surface, Coulomb and asymmetry take it away; pairing adds a little.",
        "体积项增加结合能；表面项、库仑项和不对称项减小它；对能项略有增加。",
      ),
    );
  },
};

/** bindingCurve teaches binding energies from masses, the binding-energy curve and the liquid-drop model. */
export const bindingCurve: TopicDef = {
  id: "binding-energy-and-the-liquid-drop-model",
  title: t("Binding Energy and the Liquid-Drop Model", "结合能与液滴模型"),
  summary: t(
    "Find binding energies from atomic masses, read the binding-energy-per-nucleon curve to explain fission and fusion, and explain its shape with the terms of the liquid-drop model.",
    "由原子质量求结合能，解读每核子结合能曲线以解释裂变和聚变，并用液滴模型的各项解释曲线的形状。",
  ),
  strand: "modern",
  prerequisites: ["nuclear-radius-and-density"],
  encompasses: [],
  intro: t(
    `Weigh a helium nucleus and you find it lighter than two protons and two neutrons weighed separately. The missing mass is the energy that binds them, by E = mc².

Plotted for every nucleus, this binding energy traces a single curve that tells which nuclear changes can release energy: why the Sun shines and reactors run.

In this lesson we compute binding energies, read the curve and explain its shape with the picture of a liquid drop.`,
    `称一个氦核，会发现它比分别称出的两个质子和两个中子轻。按 E = mc²，少掉的质量就是把它们结合在一起的能量。

把每个原子核的结合能画出来，得到一条曲线，它说明哪些核变化能放出能量：太阳为什么发光，反应堆为什么能运行。

这节课计算结合能，解读这条曲线，并用液滴的图像解释它的形状。`,
  ),
  knowledgePoints: [bindingFromMasses, readingCurve, liquidDrop],
};

// ---------------------------------------------------------------- the decay law

/** decayFigure draws N/N₀ = e^(−t/τ) against t in half-lives, with the halves marked. */
const decayFigure = fig(
  graph({ xMax: 5, xStep: 0.5, yMin: 0, yMax: 1.1, yStep: 0.125, xName: "t/T½", yName: "N/N₀", xLabelEvery: 2, yLabelEvery: 2 }, [
    { kind: "line", points: Array.from({ length: 51 }, (_, i) => [i / 10, 0.5 ** (i / 10)] as [number, number]), accent: true },
    { kind: "guide", at: [1, 0.5] },
    { kind: "guide", at: [2, 0.25] },
    { kind: "guide", at: [3, 0.125] },
  ]),
  "The fraction N/N₀ of nuclei left against time in half-lives, from 0 to 5: an exponential curve starting at 1. Dashed guides mark 0.5 after one half-life, 0.25 after two and 0.125 after three.",
  "剩余原子核比例 N/N₀ 随时间（以半衰期为单位，0 到 5）的变化：从 1 开始的指数曲线。虚线标出一个半衰期后为 0.5，两个后为 0.25，三个后为 0.125。",
);

/** halfLives are nuclides with half-life and unit, and what is asked: the decay constant in s⁻¹ or the mean life. */
const halfLives: readonly (readonly [string, string, string, number, "s" | "min" | "h", "lambda" | "tau"])[] = [
  ["¹³¹I", "iodine-131", "碘-131", 192.5, "h", "lambda"],
  ["⁹⁹ᵐTc", "technetium-99m", "锝-99m", 6.01, "h", "tau"],
  ["¹⁸F", "fluorine-18", "氟-18", 110, "min", "lambda"],
  ["²²²Rn", "radon-222", "氡-222", 91.8, "h", "tau"],
  ["¹⁵O", "oxygen-15", "氧-15", 122, "s", "lambda"],
  ["¹¹C", "carbon-11", "碳-11", 20.4, "min", "tau"],
  ["²¹⁴Po", "polonium-214", "钋-214", 1.64e-4, "s", "tau"],
  ["²⁴Na", "sodium-24", "钠-24", 15, "h", "lambda"],
  ["¹³N", "nitrogen-13", "氮-13", 9.97, "min", "lambda"],
  ["⁶⁴Cu", "copper-64", "铜-64", 12.7, "h", "tau"],
  ["²²⁰Rn", "radon-220", "氡-220", 55.6, "s", "tau"],
  ["⁸Li", "lithium-8", "锂-8", 0.84, "s", "lambda"],
];
const secondsIn = { s: 1, min: 60, h: 3600 } as const;

const decayConstant: KnowledgePointDef = {
  id: "decay-constant-and-mean-life",
  title: t("The decay constant and mean life", "衰变常量与平均寿命"),
  explanation: t(
    `Each unstable nucleus has the same chance $\\lambda\\,\\mathrm{d}t$ of decaying in the next instant $\\mathrm{d}t$, whatever its age. So $N$ nuclei lose $\\lambda N\\,\\mathrm{d}t$:

$$\\frac{\\mathrm{d}N}{\\mathrm{d}t} = -\\lambda N\\quad\\Longrightarrow\\quad N = N_0e^{-\\lambda t}.$$

$\\lambda$ is the **decay constant**. Setting $N = \\frac{N_0}{2}$ gives the half-life, and the average lifetime of a nucleus, $\\int_0^{\\infty} t\\,\\lambda e^{-\\lambda t}\\,\\mathrm{d}t$, is the **mean life** $\\tau$:

$$T_{1/2} = \\frac{\\ln 2}{\\lambda} \\approx \\frac{0.693}{\\lambda},\\qquad \\tau = \\frac{1}{\\lambda} = \\frac{T_{1/2}}{\\ln 2} \\approx 1.44\\,T_{1/2}.$$

{{figure 0}}

> **Watch out.** The mean life is **longer** than the half-life: a few nuclei live very long and pull the average up.`,
    `每个不稳定原子核在接下来的瞬间 $\\mathrm{d}t$ 内衰变的概率都是 $\\lambda\\,\\mathrm{d}t$，与它已存在多久无关。所以 $N$ 个原子核减少 $\\lambda N\\,\\mathrm{d}t$：

$$\\frac{\\mathrm{d}N}{\\mathrm{d}t} = -\\lambda N\\quad\\Longrightarrow\\quad N = N_0e^{-\\lambda t}.$$

$\\lambda$ 是**衰变常量**。令 $N = \\frac{N_0}{2}$ 得半衰期；原子核的平均寿命 $\\int_0^{\\infty} t\\,\\lambda e^{-\\lambda t}\\,\\mathrm{d}t$ 就是**平均寿命** $\\tau$：

$$T_{1/2} = \\frac{\\ln 2}{\\lambda} \\approx \\frac{0.693}{\\lambda},\\qquad \\tau = \\frac{1}{\\lambda} = \\frac{T_{1/2}}{\\ln 2} \\approx 1.44\\,T_{1/2}.$$

{{figure 0}}

> **注意。** 平均寿命**长于**半衰期：少数原子核活得很久，把平均值拉高了。`,
  ),
  figures: [decayFigure],
  generate(rng) {
    const [sym, en, zh, T, unit, what] = rng.cycle(halfLives);
    const Ts = T * secondsIn[unit];
    const unitTex = `\\mathrm{${unit}}`;
    if (what === "lambda") {
      const lam = Math.LN2 / Ts;
      return ask(
        t(
          `The half-life of ${en} (${sym}) is $${s(T)}\\ ${unitTex}$. What is its decay constant, in s⁻¹?`,
          `${zh}（${sym}）的半衰期为 $${s(T)}\\ ${unitTex}$。它的衰变常量是多少（s⁻¹）？`,
        ),
        lam,
        "",
        [
          ...(unit !== "s"
            ? [
                slip(
                  Math.LN2 / T,
                  t(
                    `Convert the half-life to seconds first: $1\\ ${unitTex} = ${secondsIn[unit]}\\ \\mathrm{s}$.`,
                    `先把半衰期化为秒：$1\\ ${unitTex} = ${secondsIn[unit]}\\ \\mathrm{s}$。`,
                  ),
                ),
              ]
            : []),
          slip(
            1 / Ts,
            t("$\\lambda = \\frac{\\ln 2}{T_{1/2}}$: include the $\\ln 2$.", "$\\lambda = \\frac{\\ln 2}{T_{1/2}}$：要包含 $\\ln 2$。"),
          ),
        ],
        t(
          `In seconds, $T_{1/2} = ${s(Ts)}\\ \\mathrm{s}$, so

$$\\lambda = \\frac{\\ln 2}{T_{1/2}} = \\frac{0.693}{${s(Ts)}} \\approx ${s(lam)}\\ \\mathrm{s^{-1}}.$$

**Check.** $\\lambda T_{1/2} = 0.693$: a shorter half-life means a larger decay constant. ✓`,
          `以秒为单位，$T_{1/2} = ${s(Ts)}\\ \\mathrm{s}$，所以

$$\\lambda = \\frac{\\ln 2}{T_{1/2}} = \\frac{0.693}{${s(Ts)}} \\approx ${s(lam)}\\ \\mathrm{s^{-1}}.$$

**检验。** $\\lambda T_{1/2} = 0.693$：半衰期越短，衰变常量越大。✓`,
        ),
      );
    }
    const tau = T / Math.LN2;
    return ask(
      t(
        `The half-life of ${en} (${sym}) is $${s(T)}\\ ${unitTex}$. What is the mean life of its nuclei?`,
        `${zh}（${sym}）的半衰期为 $${s(T)}\\ ${unitTex}$。它的原子核的平均寿命是多少？`,
      ),
      tau,
      unit,
      [
        slip(
          T * Math.LN2,
          t(
            "$\\tau = \\frac{T_{1/2}}{\\ln 2}$: divide by $\\ln 2$, so the mean life is longer.",
            "$\\tau = \\frac{T_{1/2}}{\\ln 2}$：要除以 $\\ln 2$，所以平均寿命更长。",
          ),
        ),
        slip(
          T / 2,
          t(
            "The mean life is not half the half-life: $\\tau = \\frac{1}{\\lambda} = \\frac{T_{1/2}}{\\ln 2}$.",
            "平均寿命不是半衰期的一半：$\\tau = \\frac{1}{\\lambda} = \\frac{T_{1/2}}{\\ln 2}$。",
          ),
        ),
      ],
      t(
        `The mean life is $\\tau = \\frac{1}{\\lambda}$ and $\\lambda = \\frac{\\ln 2}{T_{1/2}}$, so

$$\\tau = \\frac{T_{1/2}}{\\ln 2} = \\frac{${s(T)}}{0.693} \\approx ${sq(tau, unit)}.$$

**Check.** $\\tau \\approx 1.44\\,T_{1/2}$, a little longer than the half-life. ✓`,
        `平均寿命 $\\tau = \\frac{1}{\\lambda}$，$\\lambda = \\frac{\\ln 2}{T_{1/2}}$，所以

$$\\tau = \\frac{T_{1/2}}{\\ln 2} = \\frac{${s(T)}}{0.693} \\approx ${sq(tau, unit)}.$$

**检验。** $\\tau \\approx 1.44\\,T_{1/2}$，比半衰期稍长。✓`,
      ),
    );
  },
};

/** activityCases are a sample (nuclide, molar mass g/mol, half-life in s) of a given mass in g asking its activity, or a starting activity and time asking the later activity. */
type ActivityCase =
  | { readonly ask: "A"; readonly i: number; readonly m: number }
  | { readonly ask: "later"; readonly i: number; readonly A0: number; readonly t: number };
/** sources are nuclides with names, molar mass in g/mol, half-life and its unit. */
const sources: readonly (readonly [string, string, string, number, number, "s" | "min" | "h"])[] = [
  ["¹³¹I", "iodine-131", "碘-131", 131, 192.5, "h"],
  ["⁹⁹ᵐTc", "technetium-99m", "锝-99m", 99, 6.01, "h"],
  ["²⁴Na", "sodium-24", "钠-24", 24, 15, "h"],
  ["¹⁸F", "fluorine-18", "氟-18", 18, 110, "min"],
  ["²²²Rn", "radon-222", "氡-222", 222, 91.8, "h"],
  ["³²P", "phosphorus-32", "磷-32", 32, 343, "h"],
];
const activityCases: readonly ActivityCase[] = [
  { ask: "A", i: 0, m: 1e-6 },
  { ask: "later", i: 1, A0: 4e8, t: 3 },
  { ask: "A", i: 2, m: 1e-9 },
  { ask: "later", i: 3, A0: 5e8, t: 2 },
  { ask: "A", i: 4, m: 1e-12 },
  { ask: "later", i: 5, A0: 1e6, t: 100 },
  { ask: "A", i: 1, m: 1e-9 },
  { ask: "later", i: 0, A0: 2e9, t: 48 },
  { ask: "A", i: 3, m: 1e-10 },
  { ask: "later", i: 2, A0: 3e7, t: 10 },
  { ask: "A", i: 5, m: 1e-6 },
  { ask: "later", i: 4, A0: 8e4, t: 24 },
];
const NA = 6.02e23;

const activity: KnowledgePointDef = {
  id: "activity",
  title: t("Activity", "放射性活度"),
  explanation: t(
    `The **activity** of a sample is its number of decays per second:

$$A = -\\frac{\\mathrm{d}N}{\\mathrm{d}t} = \\lambda N,$$

measured in **becquerels**, $1\\ \\mathrm{Bq} = 1$ decay per second. The number of nuclei in a mass $m$ of a nuclide of molar mass $M$ is $N = \\frac{m}{M}N_A$. Since $N$ falls exponentially, so does the activity:

$$A = A_0e^{-\\lambda t} = A_0\\left(\\frac{1}{2}\\right)^{t/T_{1/2}}.$$

A microgram of iodine-131, used to treat thyroid disease, has an activity of about $4.6 \\times 10^{9}\\ \\mathrm{Bq}$.

> **Watch out.** $A = \\lambda N$ needs $\\lambda$ in s⁻¹ to give becquerels; and $\\lambda t$ must use the same time unit for both.`,
    `样品的**活度**是它每秒的衰变数：

$$A = -\\frac{\\mathrm{d}N}{\\mathrm{d}t} = \\lambda N,$$

单位是**贝可勒尔**，$1\\ \\mathrm{Bq}$ 等于每秒衰变一次。摩尔质量为 $M$ 的核素，质量 $m$ 中的原子核数为 $N = \\frac{m}{M}N_A$。由于 $N$ 按指数减小，活度也一样：

$$A = A_0e^{-\\lambda t} = A_0\\left(\\frac{1}{2}\\right)^{t/T_{1/2}}.$$

用于治疗甲状腺疾病的碘-131，一微克的活度约为 $4.6 \\times 10^{9}\\ \\mathrm{Bq}$。

> **注意。** $A = \\lambda N$ 中 $\\lambda$ 要以 s⁻¹ 为单位才得到贝可勒尔；$\\lambda t$ 中两者的时间单位要一致。`,
  ),
  generate(rng) {
    const f = rng.cycle(activityCases);
    const [sym, en, zh, M, T, unit] = sources[f.i] ?? ["", "", "", 1, 1, "s"];
    const Ts = T * secondsIn[unit];
    const lam = Math.LN2 / Ts;
    const unitTex = `\\mathrm{${unit}}`;
    if (f.ask === "A") {
      const N = (f.m / M) * NA;
      const A = lam * N;
      return ask(
        t(
          `What is the activity of $${s(f.m)}\\ \\mathrm{g}$ of ${en} (${sym}, molar mass $${M}\\ \\mathrm{g/mol}$, half-life $${T}\\ ${unitTex}$), in becquerels? (Take $N_A = 6.02 \\times 10^{23}\\ \\mathrm{mol^{-1}}$.)`,
          `$${s(f.m)}\\ \\mathrm{g}$ ${zh}（${sym}，摩尔质量 $${M}\\ \\mathrm{g/mol}$，半衰期 $${T}\\ ${unitTex}$）的活度是多少贝可勒尔？（取 $N_A = 6.02 \\times 10^{23}\\ \\mathrm{mol^{-1}}$。）`,
        ),
        A,
        "",
        [
          slip(
            (Math.LN2 / T) * N,
            t(`$\\lambda$ must be per second: convert the half-life to seconds.`, "$\\lambda$ 要以每秒计：把半衰期化为秒。"),
          ),
          slip(
            N / Ts,
            t("$\\lambda = \\frac{\\ln 2}{T_{1/2}}$: include the $\\ln 2$.", "$\\lambda = \\frac{\\ln 2}{T_{1/2}}$：要包含 $\\ln 2$。"),
          ),
        ],
        t(
          `$N = \\frac{m}{M}N_A = \\frac{${s(f.m)}}{${M}} \\times 6.02 \\times 10^{23} \\approx ${s(N)}$ nuclei, and $\\lambda = \\frac{0.693}{${s(Ts)}\\ \\mathrm{s}} \\approx ${s(lam)}\\ \\mathrm{s^{-1}}$.

$$A = \\lambda N \\approx ${s(lam)} \\times ${s(N)} \\approx ${s(A)}\\ \\mathrm{Bq}.$$

**Check.** Even a tiny mass of a short-lived nuclide is fiercely active, since it holds so many nuclei. ✓`,
          `$N = \\frac{m}{M}N_A = \\frac{${s(f.m)}}{${M}} \\times 6.02 \\times 10^{23} \\approx ${s(N)}$ 个原子核，$\\lambda = \\frac{0.693}{${s(Ts)}\\ \\mathrm{s}} \\approx ${s(lam)}\\ \\mathrm{s^{-1}}$。

$$A = \\lambda N \\approx ${s(lam)} \\times ${s(N)} \\approx ${s(A)}\\ \\mathrm{Bq}.$$

**检验。** 即使极少量的短寿命核素活度也很强，因为其中原子核极多。✓`,
        ),
      );
    }
    const A = f.A0 * 0.5 ** (f.t / T);
    return ask(
      t(
        `A sample of ${en} (${sym}, half-life $${T}\\ ${unitTex}$) has activity $${s(f.A0)}\\ \\mathrm{Bq}$. What is its activity $${f.t}\\ ${unitTex}$ later, in becquerels?`,
        `一份${zh}（${sym}，半衰期 $${T}\\ ${unitTex}$）样品的活度为 $${s(f.A0)}\\ \\mathrm{Bq}$。$${f.t}\\ ${unitTex}$ 后它的活度是多少贝可勒尔？`,
      ),
      A,
      "",
      [
        slip(
          f.A0 * Math.exp(-f.t / T),
          t(
            "The exponent is $\\lambda t = \\frac{t\\ln 2}{T_{1/2}}$, not $\\frac{t}{T_{1/2}}$.",
            "指数是 $\\lambda t = \\frac{t\\ln 2}{T_{1/2}}$，不是 $\\frac{t}{T_{1/2}}$。",
          ),
        ),
        slip(f.A0 * (1 - f.t / (2 * T)), t("Decay is exponential, not linear.", "衰变是指数的，不是线性的。")),
      ],
      t(
        `$\\frac{t}{T_{1/2}} = \\frac{${f.t}}{${T}} \\approx ${s(f.t / T, 4)}$ half-lives, so

$$A = A_0\\left(\\frac{1}{2}\\right)^{t/T_{1/2}} = ${s(f.A0)} \\times 0.5^{${s(f.t / T, 4)}} \\approx ${s(A)}\\ \\mathrm{Bq}.$$

**Check.** ${f.t > T ? "More than one half-life has passed, so less than half the activity remains." : "Less than one half-life has passed, so more than half the activity remains."} ✓`,
        `$\\frac{t}{T_{1/2}} = \\frac{${f.t}}{${T}} \\approx ${s(f.t / T, 4)}$ 个半衰期，所以

$$A = A_0\\left(\\frac{1}{2}\\right)^{t/T_{1/2}} = ${s(f.A0)} \\times 0.5^{${s(f.t / T, 4)}} \\approx ${s(A)}\\ \\mathrm{Bq}.$$

**检验。** ${f.t > T ? "已过了不止一个半衰期，所以剩下的活度不到一半。" : "还不到一个半衰期，所以剩下的活度超过一半。"}✓`,
      ),
    );
  },
};

/** datingCases are a fraction of a nuclide left and the nuclide (half-life in years), asking the age in years; or a time asked in hours for a medical isotope. */
const datingCases: readonly (readonly ["C", number] | readonly ["U", number] | readonly ["I", number])[] = [
  ["C", 0.5],
  ["U", 0.9],
  ["I", 0.2],
  ["C", 0.25],
  ["C", 0.8],
  ["U", 0.7],
  ["I", 0.01],
  ["C", 0.1],
  ["U", 0.55],
  ["I", 0.5],
  ["C", 0.62],
  ["I", 0.05],
];

const dating: KnowledgePointDef = {
  id: "radioactive-dating",
  title: t("Ages and times from the decay law", "由衰变定律求年龄和时间"),
  explanation: t(
    `Solving $N = N_0e^{-\\lambda t}$ for the time gives

$$t = \\frac{1}{\\lambda}\\ln\\frac{N_0}{N} = \\frac{T_{1/2}}{\\ln 2}\\ln\\frac{N_0}{N}.$$

This dates things. Living matter keeps a fixed share of **carbon-14** ($T_{1/2} = 5730$ years); after death it decays away, so the fraction left gives the age of wood or bone up to about 50 000 years. Uranium-238 ($T_{1/2} = 4.47 \\times 10^{9}$ years) dates rocks and the Earth itself. The same formula tells a hospital how long to wait for a tracer such as iodine-131 ($T_{1/2} = 8.02$ days $= 192.5$ h) to fade.

> **Watch out.** Use the **natural** logarithm, and $\\frac{N_0}{N}$, the start over the end, so that $t$ comes out positive.`,
    `由 $N = N_0e^{-\\lambda t}$ 解出时间：

$$t = \\frac{1}{\\lambda}\\ln\\frac{N_0}{N} = \\frac{T_{1/2}}{\\ln 2}\\ln\\frac{N_0}{N}.$$

这可以测定年代。活的生物体中**碳-14**（$T_{1/2} = 5730$ 年）所占比例固定；死后它逐渐衰变，所以剩余的比例给出木头或骨头的年龄，最多约 50 000 年。铀-238（$T_{1/2} = 4.47 \\times 10^{9}$ 年）可以测定岩石乃至地球本身的年龄。同一个公式也告诉医院需要等多久，碘-131（$T_{1/2} = 8.02$ 天 $= 192.5$ h）这类示踪剂才会衰减掉。

> **注意。** 用**自然**对数，并用开始量比结束量 $\\frac{N_0}{N}$，使 $t$ 为正。`,
  ),
  generate(rng) {
    const [kind, frac] = rng.cycle(datingCases);
    const T = kind === "C" ? 5730 : kind === "U" ? 4.47e9 : 192.5;
    const tt = (T / Math.LN2) * Math.log(1 / frac);
    const pct = s(frac * 100);
    const prompt =
      kind === "C"
        ? t(
            `A piece of ancient wood has $${pct}\\%$ of the carbon-14 of living wood. How many years old is it? (Half-life of carbon-14: 5730 years.)`,
            `一块古木中的碳-14 含量是活木的 $${pct}\\%$。它有多少年了？（碳-14 的半衰期：5730 年。）`,
          )
        : kind === "U"
          ? t(
              `A rock crystal keeps $${pct}\\%$ of the uranium-238 it formed with. How many years old is it? (Half-life of uranium-238: $4.47 \\times 10^{9}$ years.)`,
              `某岩石晶体中保留着它形成时铀-238 的 $${pct}\\%$。它有多少年了？（铀-238 的半衰期：$4.47 \\times 10^{9}$ 年。）`,
            )
          : t(
              `How long after a dose of iodine-131 (half-life $192.5\\ \\mathrm{h}$) does $${pct}\\%$ of it remain?`,
              `服用碘-131（半衰期 $192.5\\ \\mathrm{h}$）后多久，剩下 $${pct}\\%$？`,
            );
    return ask(
      prompt,
      tt,
      kind === "I" ? "h" : "",
      [
        slip(
          (T / Math.LN2) * Math.log10(1 / frac),
          t("Use the natural logarithm $\\ln$, not $\\log_{10}$.", "要用自然对数 $\\ln$，不是 $\\log_{10}$。"),
        ),
        slip(
          T * Math.log(1 / frac),
          t(
            "$t = \\frac{T_{1/2}}{\\ln 2}\\ln\\frac{N_0}{N}$: divide by $\\ln 2$.",
            "$t = \\frac{T_{1/2}}{\\ln 2}\\ln\\frac{N_0}{N}$：要除以 $\\ln 2$。",
          ),
        ),
      ],
      t(
        `With $\\frac{N_0}{N} = \\frac{1}{${s(frac)}}$:

$$t = \\frac{T_{1/2}}{\\ln 2}\\ln\\frac{N_0}{N} = \\frac{${s(T)}}{0.693} \\times \\ln${s(1 / frac, 4)} \\approx ${s(T / Math.LN2, 4)} \\times ${s(Math.log(1 / frac), 4)} \\approx ${s(tt)}${kind === "I" ? "\\ \\mathrm{h}" : "\\ \\text{years}"}.$$

**Check.** That is $${s(tt / T)}$ half-lives, and $0.5^{${s(tt / T, 4)}} \\approx ${s(frac)}$. ✓`,
        `$\\frac{N_0}{N} = \\frac{1}{${s(frac)}}$：

$$t = \\frac{T_{1/2}}{\\ln 2}\\ln\\frac{N_0}{N} = \\frac{${s(T)}}{0.693} \\times \\ln${s(1 / frac, 4)} \\approx ${s(T / Math.LN2, 4)} \\times ${s(Math.log(1 / frac), 4)} \\approx ${s(tt)}${kind === "I" ? "\\ \\mathrm{h}" : "\\ \\text{年}"}.$$

**检验。** 这是 $${s(tt / T)}$ 个半衰期，$0.5^{${s(tt / T, 4)}} \\approx ${s(frac)}$。✓`,
      ),
    );
  },
};

/** decayLaw teaches the decay law by calculus: decay constant, mean life, activity and dating. */
export const decayLaw: TopicDef = {
  id: "radioactive-decay-law",
  title: t("The Radioactive Decay Law", "放射性衰变定律"),
  summary: t(
    "Derive N = N₀e^(−λt) from dN/dt = −λN, relate the decay constant, half-life and mean life, find activities A = λN, and date samples with t = (T½/ln 2) ln(N₀/N).",
    "由 dN/dt = −λN 推出 N = N₀e^(−λt)，联系衰变常量、半衰期和平均寿命，求活度 A = λN，并用 t = (T½/ln 2) ln(N₀/N) 测定年代。",
  ),
  strand: "modern",
  prerequisites: ["half-life", "nuclear-radius-and-density"],
  encompasses: [],
  intro: t(
    `No one can say when a particular nucleus will decay. Yet a sample of billions of them fades with clockwork regularity, because every nucleus has the same chance to decay in every second.

That single fact, written as a differential equation, gives the exponential law of decay and with it the tools to date ancient bones, rocks and the Earth.

In this lesson we derive the decay law and use it for activities and ages.`,
    `没有人能说出某个原子核何时衰变。然而数十亿个原子核组成的样品却像钟表一样规律地衰减，因为每个原子核在每一秒内衰变的概率都相同。

把这一事实写成微分方程，就得到衰变的指数规律，以及测定古骨、岩石乃至地球年龄的工具。

这节课推导衰变定律，并用它求活度和年龄。`,
  ),
  knowledgePoints: [decayConstant, activity, dating],
};

// ---------------------------------------------------------------- fission and fusion

/** MeVJ is one MeV in joules. */
const MeVJ = 1.6e-13;

/** FissionCase asks the energy of one fission from masses, an estimate from binding energies per nucleon, the energy from a mass of uranium-235, or the uranium a reactor burns in a day. */
type FissionCase =
  | {
      readonly ask: "Q";
      readonly en: string;
      readonly zh: string;
      readonly tex: string;
      readonly products: readonly number[];
      readonly n: number;
    }
  | { readonly ask: "BA"; readonly before: number; readonly after: number }
  | { readonly ask: "mass"; readonly g: number }
  | { readonly ask: "fuel"; readonly GW: number };
const mU235 = 235.04393;
const fissionCases: readonly FissionCase[] = [
  {
    ask: "Q",
    en: "barium-141 and krypton-92",
    zh: "钡-141 和氪-92",
    tex: "^{141}\\mathrm{Ba} + {}^{92}\\mathrm{Kr} + 3\\mathrm{n}",
    products: [140.914411, 91.926156],
    n: 3,
  },
  { ask: "BA", before: 7.59, after: 8.4 },
  { ask: "mass", g: 1 },
  { ask: "fuel", GW: 3 },
  {
    ask: "Q",
    en: "xenon-140 and strontium-94",
    zh: "氙-140 和锶-94",
    tex: "^{140}\\mathrm{Xe} + {}^{94}\\mathrm{Sr} + 2\\mathrm{n}",
    products: [139.921641, 93.915361],
    n: 2,
  },
  { ask: "BA", before: 7.6, after: 8.5 },
  { ask: "mass", g: 10 },
  { ask: "fuel", GW: 1 },
  {
    ask: "Q",
    en: "tellurium-134 and zirconium-99",
    zh: "碲-134 和锆-99",
    tex: "^{134}\\mathrm{Te} + {}^{99}\\mathrm{Zr} + 3\\mathrm{n}",
    products: [133.911369, 98.916512],
    n: 3,
  },
  { ask: "BA", before: 7.57, after: 8.45 },
  { ask: "mass", g: 0.5 },
  { ask: "fuel", GW: 2 },
];

const fissionEnergy: KnowledgePointDef = {
  id: "energy-from-fission",
  title: t("The energy of fission", "裂变的能量"),
  explanation: t(
    `When uranium-235 absorbs a slow neutron it splits into two middle-sized fragments and two or three neutrons, for example

$$\\mathrm{n} + {}^{235}\\mathrm{U} \\to {}^{141}\\mathrm{Ba} + {}^{92}\\mathrm{Kr} + 3\\mathrm{n}.$$

The energy released is the mass lost, $Q = (m_{\\text{before}} - m_{\\text{after}})c^{2}$, with $1\\ \\mathrm{u}\\,c^{2} = 931.5\\ \\mathrm{MeV}$. The binding-energy curve gives a quick estimate: about 236 nucleons each move from 7.6 to about 8.5 MeV of binding, so $Q \\approx 236 \\times 0.9 \\approx 200\\ \\mathrm{MeV}$, mostly as kinetic energy of the fragments.

That is some fifty million times the energy of burning one carbon atom: a gram of uranium-235 gives about $8 \\times 10^{10}\\ \\mathrm{J}$.

> **Watch out.** Count the neutrons on both sides: one goes in, two or three come out.`,
    `铀-235 吸收一个慢中子后分裂成两个中等大小的碎片和两三个中子，例如

$$\\mathrm{n} + {}^{235}\\mathrm{U} \\to {}^{141}\\mathrm{Ba} + {}^{92}\\mathrm{Kr} + 3\\mathrm{n}.$$

释放的能量就是损失的质量，$Q = (m_{\\text{前}} - m_{\\text{后}})c^{2}$，$1\\ \\mathrm{u}\\,c^{2} = 931.5\\ \\mathrm{MeV}$。用结合能曲线可以快速估算：约 236 个核子的结合能各从 7.6 MeV 升到约 8.5 MeV，所以 $Q \\approx 236 \\times 0.9 \\approx 200\\ \\mathrm{MeV}$，大部分成为碎片的动能。

这约是燃烧一个碳原子所放能量的五千万倍：一克铀-235 约放出 $8 \\times 10^{10}\\ \\mathrm{J}$。

> **注意。** 两边的中子都要算：进去一个，出来两三个。`,
  ),
  generate(rng) {
    const f = rng.cycle(fissionCases);
    if (f.ask === "Q") {
      const after = (f.products[0] ?? 0) + (f.products[1] ?? 0) + f.n * mN;
      const dm = mU235 + mN - after;
      const Q = dm * uMeV;
      const [m1, m2] = [f.products[0] ?? 0, f.products[1] ?? 0];
      return ask(
        t(
          `A uranium-235 nucleus absorbs a neutron and splits into ${f.en}: $\\mathrm{n} + {}^{235}\\mathrm{U} \\to {}${f.tex}$. The atomic masses are $${mU235}\\ \\mathrm{u}$, $${m1}\\ \\mathrm{u}$ and $${m2}\\ \\mathrm{u}$, and a neutron's is $1.008665\\ \\mathrm{u}$. How much energy is released? (Take $1\\ \\mathrm{u}\\,c^{2} = 931.5\\ \\mathrm{MeV}$.)`,
          `铀-235 原子核吸收一个中子后分裂为${f.zh}：$\\mathrm{n} + {}^{235}\\mathrm{U} \\to {}${f.tex}$。原子质量分别为 $${mU235}\\ \\mathrm{u}$、$${m1}\\ \\mathrm{u}$ 和 $${m2}\\ \\mathrm{u}$，中子质量为 $1.008665\\ \\mathrm{u}$。释放多少能量？（取 $1\\ \\mathrm{u}\\,c^{2} = 931.5\\ \\mathrm{MeV}$。）`,
        ),
        Q,
        "MeV",
        [
          slip((mU235 - m1 - m2) * uMeV, t("Count the neutrons: one goes in and several come out.", "要计入中子：进去一个，出来好几个。")),
          slip((dm - mN) * uMeV, t("Include the incoming neutron on the left.", "左边要包括入射的中子。")),
        ],
        t(
          `Before: $${mU235} + 1.008665 = ${s(mU235 + mN, 9)}\\ \\mathrm{u}$. After: $${m1} + ${m2} + ${f.n} \\times 1.008665 = ${s(after, 9)}\\ \\mathrm{u}$.

$$Q = \\Delta m\\,c^{2} = ${s(dm, 4)} \\times 931.5 \\approx ${sq(Q, "MeV")}.$$

**Check.** About 200 MeV per fission, as the binding-energy curve predicts. ✓`,
          `反应前：$${mU235} + 1.008665 = ${s(mU235 + mN, 9)}\\ \\mathrm{u}$。反应后：$${m1} + ${m2} + ${f.n} \\times 1.008665 = ${s(after, 9)}\\ \\mathrm{u}$。

$$Q = \\Delta m\\,c^{2} = ${s(dm, 4)} \\times 931.5 \\approx ${sq(Q, "MeV")}.$$

**检验。** 每次裂变约 200 MeV，与结合能曲线的预言一致。✓`,
        ),
      );
    }
    if (f.ask === "BA") {
      const Q = 236 * (f.after - f.before);
      return ask(
        t(
          `In the compound nucleus uranium-236 the binding energy is $${f.before}\\ \\mathrm{MeV}$ per nucleon; in the fission fragments it averages $${f.after}\\ \\mathrm{MeV}$ per nucleon. Estimate the energy released by one fission, treating all 236 nucleons as ending in the fragments.`,
          `复合核铀-236 的每核子结合能为 $${f.before}\\ \\mathrm{MeV}$；裂变碎片中平均为每核子 $${f.after}\\ \\mathrm{MeV}$。把 236 个核子都当作进入碎片，估算一次裂变释放的能量。`,
        ),
        Q,
        "MeV",
        [
          slip(236 * f.after, t("Only the gain in binding is released: use the difference.", "放出的只是结合能的增加量：要用差值。")),
          slip(f.after - f.before, t("That is per nucleon; multiply by the number of nucleons.", "那是每核子的；要乘以核子数。")),
        ],
        t(
          `Each nucleon becomes more tightly bound by $${f.after} - ${f.before} = ${s(f.after - f.before, 3)}\\ \\mathrm{MeV}$, and the energy freed is

$$Q \\approx 236 \\times ${s(f.after - f.before, 3)} \\approx ${sq(Q, "MeV")}.$$

**Check.** Close to the 200 MeV found from exact masses. ✓`,
          `每个核子的结合能增加 $${f.after} - ${f.before} = ${s(f.after - f.before, 3)}\\ \\mathrm{MeV}$，放出的能量为

$$Q \\approx 236 \\times ${s(f.after - f.before, 3)} \\approx ${sq(Q, "MeV")}.$$

**检验。** 接近用精确质量求出的 200 MeV。✓`,
        ),
      );
    }
    const note = t(
      " (Take 200 MeV per fission, $N_A = 6.02 \\times 10^{23}\\ \\mathrm{mol^{-1}}$, $1\\ \\mathrm{MeV} = 1.6 \\times 10^{-13}\\ \\mathrm{J}$ and a molar mass of 235 g/mol.)",
      "（每次裂变取 200 MeV，$N_A = 6.02 \\times 10^{23}\\ \\mathrm{mol^{-1}}$，$1\\ \\mathrm{MeV} = 1.6 \\times 10^{-13}\\ \\mathrm{J}$，摩尔质量 235 g/mol。）",
    );
    const perFission = 200 * MeVJ;
    if (f.ask === "mass") {
      const N = (f.g / 235) * NA;
      const E = N * perFission;
      return ask(
        t(
          `How much energy is released when $${f.g}\\ \\mathrm{g}$ of uranium-235 fissions completely?${note.en}`,
          `$${f.g}\\ \\mathrm{g}$ 铀-235 完全裂变时释放多少能量？${note["zh-CN"]}`,
        ),
        E,
        "J",
        [
          slip(N * 200, t("Convert MeV to joules.", "要把 MeV 换算成焦耳。")),
          slip(f.g * NA * perFission, t("Divide by the molar mass to count the nuclei.", "要除以摩尔质量才能数出原子核数。")),
        ],
        t(
          `$N = \\frac{${f.g}}{235} \\times 6.02 \\times 10^{23} \\approx ${s(N)}$ nuclei, each giving $200 \\times 1.6 \\times 10^{-13} = 3.2 \\times 10^{-11}\\ \\mathrm{J}$:

$$E = ${s(N)} \\times 3.2 \\times 10^{-11} \\approx ${sq(E, "J")}.$$

**Check.** About $8 \\times 10^{10}\\ \\mathrm{J}$ per gram, as much as burning some three tonnes of coal. ✓`,
          `$N = \\frac{${f.g}}{235} \\times 6.02 \\times 10^{23} \\approx ${s(N)}$ 个原子核，每个放出 $200 \\times 1.6 \\times 10^{-13} = 3.2 \\times 10^{-11}\\ \\mathrm{J}$：

$$E = ${s(N)} \\times 3.2 \\times 10^{-11} \\approx ${sq(E, "J")}.$$

**检验。** 每克约 $8 \\times 10^{10}\\ \\mathrm{J}$，相当于燃烧约三吨煤。✓`,
        ),
      );
    }
    const E = f.GW * 1e9 * 86400;
    const N = E / perFission;
    const m = (N / NA) * 0.235;
    return ask(
      t(
        `A reactor produces $${f.GW}\\ \\mathrm{GW}$ of heat. What mass of uranium-235 does it fission in one day?${note.en}`,
        `某反应堆产生 $${f.GW}\\ \\mathrm{GW}$ 的热功率。它一天裂变多少质量的铀-235？${note["zh-CN"]}`,
      ),
      m,
      "kg",
      [
        slip(m * 1000, t("235 g/mol is 0.235 kg/mol.", "235 g/mol 是 0.235 kg/mol。")),
        slip(m / 24, t("A day is 86 400 s, not 3600 s.", "一天是 86 400 s，不是 3600 s。")),
      ],
      t(
        `In a day the reactor makes $E = ${f.GW} \\times 10^{9} \\times 86\\,400 = ${s(E)}\\ \\mathrm{J}$, which takes $N = \\frac{E}{3.2 \\times 10^{-11}\\ \\mathrm{J}} \\approx ${s(N)}$ fissions.

$$m = \\frac{N}{N_A} \\times 0.235\\ \\mathrm{kg/mol} \\approx ${sq(m, "kg")}.$$

**Check.** About a kilogram a day per gigawatt: a coal plant would burn some ten thousand tonnes. ✓`,
        `一天反应堆产生 $E = ${f.GW} \\times 10^{9} \\times 86\\,400 = ${s(E)}\\ \\mathrm{J}$，需要 $N = \\frac{E}{3.2 \\times 10^{-11}\\ \\mathrm{J}} \\approx ${s(N)}$ 次裂变。

$$m = \\frac{N}{N_A} \\times 0.235\\ \\mathrm{kg/mol} \\approx ${sq(m, "kg")}.$$

**检验。** 每吉瓦每天约一千克：煤电厂要烧约一万吨煤。✓`,
      ),
    );
  },
};

/** fusions are reactions by LaTeX, with the masses before and after in u and the fuel's mass in u. */
const fusions: readonly (readonly [string, readonly number[], readonly number[]])[] = [
  ["{}^{2}\\mathrm{H} + {}^{3}\\mathrm{H} \\to {}^{4}\\mathrm{He} + \\mathrm{n}", [2.014102, 3.016049], [4.002603, 1.008665]],
  ["{}^{2}\\mathrm{H} + {}^{2}\\mathrm{H} \\to {}^{3}\\mathrm{He} + \\mathrm{n}", [2.014102, 2.014102], [3.016029, 1.008665]],
  ["{}^{2}\\mathrm{H} + {}^{2}\\mathrm{H} \\to {}^{3}\\mathrm{H} + {}^{1}\\mathrm{H}", [2.014102, 2.014102], [3.016049, 1.007825]],
  ["{}^{2}\\mathrm{H} + {}^{3}\\mathrm{He} \\to {}^{4}\\mathrm{He} + {}^{1}\\mathrm{H}", [2.014102, 3.016029], [4.002603, 1.007825]],
  [
    "4\\,{}^{1}\\mathrm{H} \\to {}^{4}\\mathrm{He}\\ (\\text{net, with the positrons annihilated})",
    [1.007825, 1.007825, 1.007825, 1.007825],
    [4.002603],
  ],
];
const sum = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0);
const fusionQ = (i: number) => {
  const [, a, b] = fusions[i] ?? ["", [], []];
  return (sum(a) - sum(b)) * uMeV;
};
/** FusionCase asks a reaction's Q from masses, the energy of a mass of fuel, or the Sun's rate of fusing hydrogen or of losing mass. */
type FusionCase =
  | { readonly ask: "Q"; readonly i: number }
  | { readonly ask: "fuel"; readonly i: number; readonly g: number }
  | { readonly ask: "sunH" }
  | { readonly ask: "sunM" };
const fusionCases: readonly FusionCase[] = [
  { ask: "Q", i: 0 },
  { ask: "fuel", i: 0, g: 1 },
  { ask: "Q", i: 1 },
  { ask: "sunH" },
  { ask: "Q", i: 2 },
  { ask: "fuel", i: 3, g: 1 },
  { ask: "Q", i: 3 },
  { ask: "fuel", i: 0, g: 0.1 },
  { ask: "Q", i: 4 },
  { ask: "sunM" },
  { ask: "fuel", i: 4, g: 1 },
  { ask: "fuel", i: 0, g: 10 },
];
const Lsun = 3.85e26;

const fusionEnergy: KnowledgePointDef = {
  id: "energy-from-fusion",
  title: t("The energy of fusion", "聚变的能量"),
  explanation: t(
    `Joining light nuclei climbs the steep left side of the binding-energy curve. The most promising reaction for power stations is deuterium–tritium:

$$^{2}\\mathrm{H} + {}^{3}\\mathrm{H} \\to {}^{4}\\mathrm{He} + \\mathrm{n} + 17.6\\ \\mathrm{MeV}.$$

As always, $Q = (m_{\\text{before}} - m_{\\text{after}})c^{2}$. Per reaction fusion gives less than fission's 200 MeV, but per kilogram of fuel it gives several times more, since its fuel nuclei are so light. The Sun turns four hydrogen nuclei into one helium-4, through the proton–proton chain, releasing 26.7 MeV each time; its power $3.85 \\times 10^{26}\\ \\mathrm{W}$ means it loses $\\frac{P}{c^{2}}$, over four million tonnes of mass, every second.

> **Watch out.** Energy per **reaction** and energy per **kilogram** rank fission and fusion in opposite orders.`,
    `轻核结合在一起，是沿结合能曲线陡峭的左侧向上爬。最有希望用于发电站的是氘–氚反应：

$$^{2}\\mathrm{H} + {}^{3}\\mathrm{H} \\to {}^{4}\\mathrm{He} + \\mathrm{n} + 17.6\\ \\mathrm{MeV}.$$

照例 $Q = (m_{\\text{前}} - m_{\\text{后}})c^{2}$。每次反应聚变放出的能量少于裂变的 200 MeV，但由于燃料核极轻，每千克燃料放出的能量要多好几倍。太阳通过质子–质子链把四个氢核变成一个氦-4，每次放出 26.7 MeV；它的功率 $3.85 \\times 10^{26}\\ \\mathrm{W}$ 意味着它每秒损失 $\\frac{P}{c^{2}}$，即四百多万吨质量。

> **注意。** 按每次**反应**和按每**千克**排列，裂变和聚变的顺序正好相反。`,
  ),
  generate(rng) {
    const f = rng.cycle(fusionCases);
    const uNote = t(
      " (Take $1\\ \\mathrm{u}\\,c^{2} = 931.5\\ \\mathrm{MeV}$.)",
      "（取 $1\\ \\mathrm{u}\\,c^{2} = 931.5\\ \\mathrm{MeV}$。）",
    );
    if (f.ask === "Q") {
      const [tex, a, b] = fusions[f.i] ?? ["", [], []];
      const Q = fusionQ(f.i);
      const list = (xs: readonly number[]) => xs.map((x) => `${x}`).join(" + ");
      return ask(
        t(
          `For the fusion reaction $${tex}$ the atomic masses before total $${list(a)}\\ \\mathrm{u}$ and after $${list(b)}\\ \\mathrm{u}$. How much energy does each reaction release?${uNote.en}`,
          `对聚变反应 $${tex}$，反应前的原子质量为 $${list(a)}\\ \\mathrm{u}$，反应后为 $${list(b)}\\ \\mathrm{u}$。每次反应释放多少能量？${uNote["zh-CN"]}`,
        ),
        Q,
        "MeV",
        [
          slip(
            (sum(a) - sum(b)) * 931.5 * 1000,
            t("$931.5\\ \\mathrm{MeV}$ per u, not keV.", "每 u 是 $931.5\\ \\mathrm{MeV}$，不是 keV。"),
          ),
          slip(((sum(a) - sum(b)) * 931.5) / 2, t("The whole mass difference is converted.", "全部质量差都转化为能量。")),
        ],
        t(
          `$$\\Delta m = ${s(sum(a), 9)} - ${s(sum(b), 9)} = ${s(sum(a) - sum(b), 4)}\\ \\mathrm{u},$$

so $Q = ${s(sum(a) - sum(b), 4)} \\times 931.5 \\approx ${sq(Q, "MeV")}$.

**Check.** A few to a few tens of MeV per fusion, and positive, as the rising binding-energy curve requires. ✓`,
          `$$\\Delta m = ${s(sum(a), 9)} - ${s(sum(b), 9)} = ${s(sum(a) - sum(b), 4)}\\ \\mathrm{u},$$

所以 $Q = ${s(sum(a) - sum(b), 4)} \\times 931.5 \\approx ${sq(Q, "MeV")}$。

**检验。** 每次聚变几到几十 MeV，且为正，符合结合能曲线上升的要求。✓`,
        ),
      );
    }
    if (f.ask === "fuel") {
      const [tex, a] = fusions[f.i] ?? ["", []];
      const Q = fusionQ(f.i);
      const fuelU = sum(a);
      const N = (f.g * 1e-3) / (fuelU * mu);
      const E = N * Q * MeVJ;
      return ask(
        t(
          `Each reaction $${tex}$ releases $${s(Q, 3)}\\ \\mathrm{MeV}$, and its fuel nuclei together have mass $${s(fuelU, 4)}\\ \\mathrm{u}$. How much energy does $${f.g}\\ \\mathrm{g}$ of this fuel give? (Take $1\\ \\mathrm{u} = 1.66 \\times 10^{-27}\\ \\mathrm{kg}$ and $1\\ \\mathrm{MeV} = 1.6 \\times 10^{-13}\\ \\mathrm{J}$.)`,
          `每次反应 $${tex}$ 释放 $${s(Q, 3)}\\ \\mathrm{MeV}$，其燃料核的总质量为 $${s(fuelU, 4)}\\ \\mathrm{u}$。$${f.g}\\ \\mathrm{g}$ 这种燃料能放出多少能量？（取 $1\\ \\mathrm{u} = 1.66 \\times 10^{-27}\\ \\mathrm{kg}$，$1\\ \\mathrm{MeV} = 1.6 \\times 10^{-13}\\ \\mathrm{J}$。）`,
        ),
        E,
        "J",
        [
          slip(E * 1000, t("Convert grams to kilograms.", "要把克换算成千克。")),
          slip(N * Q, t("Convert MeV to joules.", "要把 MeV 换算成焦耳。")),
        ],
        t(
          `One reaction uses $${s(fuelU, 4)} \\times 1.66 \\times 10^{-27} = ${s(fuelU * mu)}\\ \\mathrm{kg}$ of fuel, so $${f.g}\\ \\mathrm{g}$ makes $N = \\frac{${s(f.g * 1e-3)}}{${s(fuelU * mu)}} \\approx ${s(N)}$ reactions.

$$E = N \\times ${s(Q, 3)} \\times 1.6 \\times 10^{-13} \\approx ${sq(E, "J")}.$$

**Check.** Some $10^{11}$ to $10^{12}\\ \\mathrm{J}$ per gram, several times what a gram of uranium gives by fission. ✓`,
          `一次反应用去 $${s(fuelU, 4)} \\times 1.66 \\times 10^{-27} = ${s(fuelU * mu)}\\ \\mathrm{kg}$ 燃料，所以 $${f.g}\\ \\mathrm{g}$ 可发生 $N = \\frac{${s(f.g * 1e-3)}}{${s(fuelU * mu)}} \\approx ${s(N)}$ 次反应。

$$E = N \\times ${s(Q, 3)} \\times 1.6 \\times 10^{-13} \\approx ${sq(E, "J")}.$$

**检验。** 每克约 $10^{11}$ 到 $10^{12}\\ \\mathrm{J}$，是一克铀裂变放能的好几倍。✓`,
        ),
      );
    }
    if (f.ask === "sunM") {
      const m = Lsun / (c * c);
      return ask(
        t(
          "The Sun radiates $3.85 \\times 10^{26}\\ \\mathrm{W}$. How much mass does it lose each second as a result? (Take $c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$.)",
          "太阳辐射功率为 $3.85 \\times 10^{26}\\ \\mathrm{W}$。它因此每秒损失多少质量？（取 $c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$。）",
        ),
        m,
        "kg",
        [
          slip(Lsun / c, t("$E = mc^{2}$: divide by $c^{2}$.", "$E = mc^{2}$：要除以 $c^{2}$。")),
          slip(
            ((Lsun / (c * c)) * (4 * mH)) / (4 * mH - 4.002603),
            t(
              "That is the hydrogen fused; the mass lost is only the 0.7% that becomes energy.",
              "那是参与聚变的氢；损失的质量只是变成能量的 0.7%。",
            ),
          ),
        ],
        t(
          `Each second the Sun gives out $E = 3.85 \\times 10^{26}\\ \\mathrm{J}$, and by $E = mc^{2}$

$$m = \\frac{E}{c^{2}} = \\frac{3.85 \\times 10^{26}}{(3.0 \\times 10^{8})^{2}} \\approx ${sq(m, "kg")}.$$

**Check.** Over four million tonnes a second, yet in five billion years the Sun has lost less than a thousandth of its mass. ✓`,
          `太阳每秒放出 $E = 3.85 \\times 10^{26}\\ \\mathrm{J}$，由 $E = mc^{2}$

$$m = \\frac{E}{c^{2}} = \\frac{3.85 \\times 10^{26}}{(3.0 \\times 10^{8})^{2}} \\approx ${sq(m, "kg")}.$$

**检验。** 每秒四百多万吨，但五十亿年来太阳损失的质量还不到千分之一。✓`,
        ),
      );
    }
    const Q = fusionQ(4);
    const rate = (Lsun / (Q * MeVJ)) * 4 * mH * mu;
    return ask(
      t(
        "The Sun radiates $3.85 \\times 10^{26}\\ \\mathrm{W}$, all from turning four hydrogen atoms ($1.007825\\ \\mathrm{u}$ each) into helium-4 with $26.7\\ \\mathrm{MeV}$ released each time. What mass of hydrogen does it fuse each second? (Take $1\\ \\mathrm{u} = 1.66 \\times 10^{-27}\\ \\mathrm{kg}$ and $1\\ \\mathrm{MeV} = 1.6 \\times 10^{-13}\\ \\mathrm{J}$.)",
        "太阳辐射功率为 $3.85 \\times 10^{26}\\ \\mathrm{W}$，全部来自把四个氢原子（每个 $1.007825\\ \\mathrm{u}$）变成氦-4，每次放出 $26.7\\ \\mathrm{MeV}$。它每秒聚变多少质量的氢？（取 $1\\ \\mathrm{u} = 1.66 \\times 10^{-27}\\ \\mathrm{kg}$，$1\\ \\mathrm{MeV} = 1.6 \\times 10^{-13}\\ \\mathrm{J}$。）",
      ),
      rate,
      "kg",
      [
        slip(rate / 4, t("Each reaction uses four hydrogen atoms.", "每次反应用去四个氢原子。")),
        slip(
          Lsun / (c * c),
          t("That is the mass turned into energy; far more hydrogen is fused.", "那是转化为能量的质量；聚变的氢多得多。"),
        ),
      ],
      t(
        `Each conversion releases $26.7 \\times 1.6 \\times 10^{-13} = ${s(Q * MeVJ)}\\ \\mathrm{J}$, so there are $\\frac{3.85 \\times 10^{26}}{${s(Q * MeVJ)}} \\approx ${s(Lsun / (Q * MeVJ))}$ conversions a second, each using $4 \\times 1.007825\\ \\mathrm{u} = ${s(4 * mH * mu)}\\ \\mathrm{kg}$:

$$\\frac{m}{t} \\approx ${s(Lsun / (Q * MeVJ))} \\times ${s(4 * mH * mu)} \\approx ${s(rate)}\\ \\mathrm{kg}.$$

**Check.** About 0.7% of this, $4.3 \\times 10^{9}\\ \\mathrm{kg}$, becomes energy: $\\frac{P}{c^{2}}$. ✓`,
        `每次转化放出 $26.7 \\times 1.6 \\times 10^{-13} = ${s(Q * MeVJ)}\\ \\mathrm{J}$，所以每秒有 $\\frac{3.85 \\times 10^{26}}{${s(Q * MeVJ)}} \\approx ${s(Lsun / (Q * MeVJ))}$ 次转化，每次用去 $4 \\times 1.007825\\ \\mathrm{u} = ${s(4 * mH * mu)}\\ \\mathrm{kg}$：

$$\\frac{m}{t} \\approx ${s(Lsun / (Q * MeVJ))} \\times ${s(4 * mH * mu)} \\approx ${s(rate)}\\ \\mathrm{kg}.$$

**检验。** 其中约 0.7%，即 $4.3 \\times 10^{9}\\ \\mathrm{kg}$，变成能量：$\\frac{P}{c^{2}}$。✓`,
      ),
    );
  },
};

/** barrierCases are two nuclei by symbol and their Z and A, asking the barrier in MeV, or the temperature at which the mean thermal energy reaches it. */
const barrierCases: readonly (readonly ["U" | "T", string, number, number, string, number, number])[] = [
  ["U", "p", 1, 1, "p", 1, 1],
  ["U", "{}^{2}\\mathrm{H}", 1, 2, "{}^{3}\\mathrm{H}", 1, 3],
  ["T", "p", 1, 1, "p", 1, 1],
  ["U", "{}^{4}\\mathrm{He}", 2, 4, "{}^{4}\\mathrm{He}", 2, 4],
  ["U", "{}^{12}\\mathrm{C}", 6, 12, "{}^{12}\\mathrm{C}", 6, 12],
  ["T", "{}^{2}\\mathrm{H}", 1, 2, "{}^{3}\\mathrm{H}", 1, 3],
  ["U", "{}^{4}\\mathrm{He}", 2, 4, "{}^{12}\\mathrm{C}", 6, 12],
  ["U", "{}^{16}\\mathrm{O}", 8, 16, "{}^{16}\\mathrm{O}", 8, 16],
  ["T", "{}^{4}\\mathrm{He}", 2, 4, "{}^{4}\\mathrm{He}", 2, 4],
  ["U", "p", 1, 1, "{}^{12}\\mathrm{C}", 6, 12],
  ["T", "{}^{12}\\mathrm{C}", 6, 12, "{}^{12}\\mathrm{C}", 6, 12],
  ["U", "{}^{2}\\mathrm{H}", 1, 2, "{}^{2}\\mathrm{H}", 1, 2],
];

const coulombBarrier: KnowledgePointDef = {
  id: "coulomb-barrier-for-fusion",
  title: t("The Coulomb barrier to fusion", "聚变的库仑势垒"),
  explanation: t(
    `To fuse, two nuclei must come within range of the strong force, about when their surfaces touch, at $r = R_1 + R_2$ with $R = 1.2\\ \\mathrm{fm}\\,A^{1/3}$. Their electric repulsion there is the **Coulomb barrier**

$$U = \\frac{kZ_1Z_2e^{2}}{R_1 + R_2},\\qquad ke^{2} = 1.44\\ \\mathrm{MeV \\cdot fm}.$$

For two protons it is about 0.6 MeV. A gas has mean kinetic energy $\\frac{3}{2}k_BT$ per particle, so reaching the barrier this way would need $T = \\frac{2U}{3k_B}$, billions of kelvin. The Sun's core is only $1.5 \\times 10^{7}\\ \\mathrm{K}$: fusion goes on there because a few fast nuclei in the tail of the distribution **tunnel** through the barrier.

> **Watch out.** The barrier grows with $Z_1Z_2$, which is why only the lightest nuclei fuse easily.`,
    `要发生聚变，两个原子核必须进入强力的作用范围，大约是表面相接触时，$r = R_1 + R_2$，$R = 1.2\\ \\mathrm{fm}\\,A^{1/3}$。此时它们的电斥能就是**库仑势垒**

$$U = \\frac{kZ_1Z_2e^{2}}{R_1 + R_2},\\qquad ke^{2} = 1.44\\ \\mathrm{MeV \\cdot fm}.$$

两个质子之间约为 0.6 MeV。气体中每个粒子的平均动能为 $\\frac{3}{2}k_BT$，所以靠平均动能达到势垒需要 $T = \\frac{2U}{3k_B}$，即数十亿开尔文。太阳核心只有 $1.5 \\times 10^{7}\\ \\mathrm{K}$：那里能发生聚变，是因为分布尾部少数快速原子核**隧穿**了势垒。

> **注意。** 势垒随 $Z_1Z_2$ 增大，所以只有最轻的原子核容易聚变。`,
  ),
  generate(rng) {
    const [kind, s1, Z1, A1, s2, Z2, A2] = rng.cycle(barrierCases);
    const R = r0 * (Math.cbrt(A1) + Math.cbrt(A2));
    const U = (1.44 * Z1 * Z2) / R;
    const note = t(
      " (Take $R = 1.2\\ \\mathrm{fm}\\,A^{1/3}$ and $ke^{2} = 1.44\\ \\mathrm{MeV \\cdot fm}$.)",
      "（取 $R = 1.2\\ \\mathrm{fm}\\,A^{1/3}$，$ke^{2} = 1.44\\ \\mathrm{MeV \\cdot fm}$。）",
    );
    const barrierTex = `$R_1 + R_2 = 1.2(${A1}^{1/3} + ${A2}^{1/3}) \\approx ${s(R, 4)}\\ \\mathrm{fm}$, so $U = \\frac{1.44 \\times ${Z1} \\times ${Z2}}{${s(R, 4)}} \\approx ${s(U, 4)}\\ \\mathrm{MeV}$`;
    if (kind === "U") {
      return ask(
        t(
          `What is the Coulomb barrier between $${s1}$ and $${s2}$, taken where their surfaces touch?${note.en}`,
          `$${s1}$ 与 $${s2}$ 之间的库仑势垒（取两者表面相接触处）是多少？${note["zh-CN"]}`,
        ),
        U,
        "MeV",
        [
          slip(
            (1.44 * Z1 * Z2) / (r0 * Math.cbrt(A1 + A2)),
            t("Add the two radii: the centres are $R_1 + R_2$ apart.", "两个半径要相加：两球心相距 $R_1 + R_2$。"),
          ),
          slip(
            (1.44 * Z1 * Z2) / R ** 2,
            t("Potential energy goes as $\\frac{1}{r}$, not $\\frac{1}{r^{2}}$.", "势能正比于 $\\frac{1}{r}$，不是 $\\frac{1}{r^{2}}$。"),
          ),
        ],
        t(
          `${barrierTex}.

**Check.** ${Z1 * Z2 === 1 ? "Below 1 MeV for the hydrogen isotopes" : "Several MeV once heavier charges meet"}: still millions of times thermal energies in a star. ✓`,
          `$R_1 + R_2 = 1.2(${A1}^{1/3} + ${A2}^{1/3}) \\approx ${s(R, 4)}\\ \\mathrm{fm}$，所以 $U = \\frac{1.44 \\times ${Z1} \\times ${Z2}}{${s(R, 4)}} \\approx ${s(U, 4)}\\ \\mathrm{MeV}$。

**检验。** ${Z1 * Z2 === 1 ? "氢同位素之间不到 1 MeV" : "电荷更大时达几 MeV"}：仍是恒星中热运动能量的许多倍。✓`,
        ),
      );
    }
    const T = (2 * U * 1e6) / (3 * kEv);
    return ask(
      t(
        `At what temperature would the mean thermal energy $\\frac{3}{2}k_BT$ of nuclei equal the Coulomb barrier between $${s1}$ and $${s2}$?${note.en.slice(0, -2)}, $k_B = 8.62 \\times 10^{-5}\\ \\mathrm{eV/K}$.)`,
        `在什么温度下，原子核的平均热运动能量 $\\frac{3}{2}k_BT$ 等于 $${s1}$ 与 $${s2}$ 之间的库仑势垒？${note["zh-CN"].slice(0, -2)}，$k_B = 8.62 \\times 10^{-5}\\ \\mathrm{eV/K}$。）`,
      ),
      T,
      "K",
      [
        slip(
          (U * 1e6) / kEv,
          t("Set $\\frac{3}{2}k_BT = U$, so $T = \\frac{2U}{3k_B}$.", "令 $\\frac{3}{2}k_BT = U$，所以 $T = \\frac{2U}{3k_B}$。"),
        ),
        slip(
          (2 * U) / (3 * kEv),
          t("Convert MeV to eV before dividing by $k_B$ in eV/K.", "除以以 eV/K 为单位的 $k_B$ 之前，要把 MeV 化为 eV。"),
        ),
      ],
      t(
        `${barrierTex}. Setting $\\frac{3}{2}k_BT = U$:

$$T = \\frac{2U}{3k_B} = \\frac{2 \\times ${s(U * 1e6, 4)}}{3 \\times 8.62 \\times 10^{-5}} \\approx ${sq(T, "K")}.$$

**Check.** Far hotter than the Sun's core at $1.5 \\times 10^{7}\\ \\mathrm{K}$: stars fuse only because of tunnelling and the fastest nuclei. ✓`,
        `$R_1 + R_2 = 1.2(${A1}^{1/3} + ${A2}^{1/3}) \\approx ${s(R, 4)}\\ \\mathrm{fm}$，所以 $U = \\frac{1.44 \\times ${Z1} \\times ${Z2}}{${s(R, 4)}} \\approx ${s(U, 4)}\\ \\mathrm{MeV}$。令 $\\frac{3}{2}k_BT = U$：

$$T = \\frac{2U}{3k_B} = \\frac{2 \\times ${s(U * 1e6, 4)}}{3 \\times 8.62 \\times 10^{-5}} \\approx ${sq(T, "K")}.$$

**检验。** 远高于太阳核心的 $1.5 \\times 10^{7}\\ \\mathrm{K}$：恒星能发生聚变，靠的是隧穿和最快的原子核。✓`,
      ),
    );
  },
};

/** fissionFusion teaches the energetics of fission and fusion and the Coulomb barrier. */
export const fissionFusion: TopicDef = {
  id: "energetics-of-fission-and-fusion",
  title: t("Energetics of Fission and Fusion", "裂变与聚变的能量学"),
  summary: t(
    "Compute the energy of fission and fusion reactions from masses and binding energies, scale it to grams of fuel and to the Sun, and find the Coulomb barrier that makes fusion hard.",
    "由质量和结合能计算裂变和聚变反应的能量，推广到若干克燃料和太阳，并求出使聚变困难的库仑势垒。",
  ),
  strand: "modern",
  prerequisites: ["binding-energy-and-the-liquid-drop-model", "fission-and-fusion"],
  encompasses: [],
  intro: t(
    `A kilogram of coal keeps a house warm for an afternoon; a kilogram of uranium-235 could power a town for a year; a kilogram of deuterium–tritium fuel, more still.

All three numbers come from one rule, Q = Δm c², applied to the masses before and after.

In this lesson we compute the energy of fission and fusion, scale it up to reactors and stars, and see why fusion needs such enormous temperatures.`,
    `一千克煤能让一所房子暖一个下午；一千克铀-235 能为一个小镇供电一年；一千克氘–氚燃料还要多。

这三个数都来自同一条规则：对反应前后的质量应用 Q = Δm c²。

这节课计算裂变和聚变的能量，推广到反应堆和恒星，并看清聚变为什么需要如此高的温度。`,
  ),
  knowledgePoints: [fissionEnergy, fusionEnergy, coulombBarrier],
};

// ---------------------------------------------------------------- nuclear reactions and Q values

/** reactions are nuclear reactions by LaTeX, with atomic masses before and after in u. */
const reactions: readonly (readonly [string, readonly number[], readonly number[]])[] = [
  ["{}^{14}\\mathrm{N} + {}^{4}\\mathrm{He} \\to {}^{17}\\mathrm{O} + {}^{1}\\mathrm{H}", [14.003074, 4.002603], [16.999132, 1.007825]],
  ["{}^{7}\\mathrm{Li} + {}^{1}\\mathrm{H} \\to {}^{4}\\mathrm{He} + {}^{4}\\mathrm{He}", [7.016003, 1.007825], [4.002603, 4.002603]],
  ["{}^{9}\\mathrm{Be} + {}^{4}\\mathrm{He} \\to {}^{12}\\mathrm{C} + \\mathrm{n}", [9.012182, 4.002603], [12, 1.008665]],
  ["{}^{6}\\mathrm{Li} + \\mathrm{n} \\to {}^{3}\\mathrm{H} + {}^{4}\\mathrm{He}", [6.015122, 1.008665], [3.016049, 4.002603]],
  ["{}^{10}\\mathrm{B} + \\mathrm{n} \\to {}^{7}\\mathrm{Li} + {}^{4}\\mathrm{He}", [10.012937, 1.008665], [7.016003, 4.002603]],
  ["{}^{12}\\mathrm{C} + {}^{2}\\mathrm{H} \\to {}^{13}\\mathrm{N} + \\mathrm{n}", [12, 2.014102], [13.005739, 1.008665]],
  ["{}^{14}\\mathrm{N} + \\mathrm{n} \\to {}^{14}\\mathrm{C} + {}^{1}\\mathrm{H}", [14.003074, 1.008665], [14.003242, 1.007825]],
  ["{}^{27}\\mathrm{Al} + {}^{4}\\mathrm{He} \\to {}^{30}\\mathrm{P} + \\mathrm{n}", [26.981539, 4.002603], [29.978314, 1.008665]],
  ["{}^{16}\\mathrm{O} + {}^{2}\\mathrm{H} \\to {}^{14}\\mathrm{N} + {}^{4}\\mathrm{He}", [15.994915, 2.014102], [14.003074, 4.002603]],
  ["{}^{7}\\mathrm{Li} + {}^{1}\\mathrm{H} \\to {}^{7}\\mathrm{Be} + \\mathrm{n}", [7.016003, 1.007825], [7.016929, 1.008665]],
  ["{}^{3}\\mathrm{H} + {}^{1}\\mathrm{H} \\to {}^{3}\\mathrm{He} + \\mathrm{n}", [3.016049, 1.007825], [3.016029, 1.008665]],
  ["{}^{13}\\mathrm{C} + {}^{4}\\mathrm{He} \\to {}^{16}\\mathrm{O} + \\mathrm{n}", [13.003355, 4.002603], [15.994915, 1.008665]],
];

const qValues: KnowledgePointDef = {
  id: "q-value-from-masses",
  title: t("The Q value of a nuclear reaction", "核反应的 Q 值"),
  explanation: t(
    `For a reaction $a + X \\to Y + b$, the **Q value** is the kinetic energy it releases:

$$Q = \\left[(m_a + m_X) - (m_Y + m_b)\\right]c^{2},\\qquad 1\\ \\mathrm{u}\\,c^{2} = 931.5\\ \\mathrm{MeV}.$$

- $Q > 0$: **exothermic**; the products leave with more kinetic energy than came in.
- $Q < 0$: **endothermic**; the incoming particle must bring at least that much kinetic energy, in fact more.

Atomic masses can be used directly as long as charge balances, because the electrons then cancel. Rutherford's first artificial transmutation, $^{14}\\mathrm{N}(\\alpha, \\mathrm{p})^{17}\\mathrm{O}$, has $Q = -1.19\\ \\mathrm{MeV}$.

> **Watch out.** $Q$ is **before minus after**; a negative answer is meaningful, not a mistake.`,
    `对于反应 $a + X \\to Y + b$，**Q 值**是它释放的动能：

$$Q = \\left[(m_a + m_X) - (m_Y + m_b)\\right]c^{2},\\qquad 1\\ \\mathrm{u}\\,c^{2} = 931.5\\ \\mathrm{MeV}.$$

- $Q > 0$：**放能反应**；产物离开时的动能比进来时多。
- $Q < 0$：**吸能反应**；入射粒子必须至少带来这么多动能，实际上还要更多。

只要电荷守恒，就可以直接用原子质量，因为电子会相互抵消。卢瑟福第一次人工核嬗变 $^{14}\\mathrm{N}(\\alpha, \\mathrm{p})^{17}\\mathrm{O}$ 的 $Q = -1.19\\ \\mathrm{MeV}$。

> **注意。** $Q$ 是**反应前减反应后**；负值是有意义的，不是错误。`,
  ),
  generate(rng) {
    const [tex, a, b] = rng.cycle(reactions);
    const dm = sum(a) - sum(b);
    const Q = dm * uMeV;
    const list = (xs: readonly number[]) => xs.map((x) => `${x}`).join(" + ");
    return ask(
      t(
        `What is the Q value of the reaction $${tex}$? The atomic masses are $${list(a)}\\ \\mathrm{u}$ before and $${list(b)}\\ \\mathrm{u}$ after. (Take $1\\ \\mathrm{u}\\,c^{2} = 931.5\\ \\mathrm{MeV}$; give a negative answer if energy is absorbed.)`,
        `反应 $${tex}$ 的 Q 值是多少？反应前的原子质量为 $${list(a)}\\ \\mathrm{u}$，反应后为 $${list(b)}\\ \\mathrm{u}$。（取 $1\\ \\mathrm{u}\\,c^{2} = 931.5\\ \\mathrm{MeV}$；若吸收能量，答案为负。）`,
      ),
      Q,
      "MeV",
      [
        slip(-Q, t("$Q$ is the mass before minus the mass after.", "$Q$ 是反应前质量减反应后质量。")),
        slip(
          dm * 931.5 * 1000,
          t("$1\\ \\mathrm{u}\\,c^{2}$ is $931.5\\ \\mathrm{MeV}$.", "$1\\ \\mathrm{u}\\,c^{2}$ 是 $931.5\\ \\mathrm{MeV}$。"),
        ),
      ],
      t(
        `Before: $${s(sum(a), 9)}\\ \\mathrm{u}$; after: $${s(sum(b), 9)}\\ \\mathrm{u}$; the difference is $${s(dm, 4)}\\ \\mathrm{u}$.

$$Q = ${s(dm, 4)} \\times 931.5 \\approx ${sq(Q, "MeV")}.$$

**Check.** ${Q > 0 ? "The products are lighter, so energy is released: exothermic." : "The products are heavier, so kinetic energy must be supplied: endothermic."} ✓`,
        `反应前：$${s(sum(a), 9)}\\ \\mathrm{u}$；反应后：$${s(sum(b), 9)}\\ \\mathrm{u}$；差为 $${s(dm, 4)}\\ \\mathrm{u}$。

$$Q = ${s(dm, 4)} \\times 931.5 \\approx ${sq(Q, "MeV")}.$$

**检验。** ${Q > 0 ? "产物更轻，所以放出能量：放能反应。" : "产物更重，所以必须提供动能：吸能反应。"}✓`,
      ),
    );
  },
};

/** thresholds are endothermic reactions by LaTeX with Q in MeV and the mass numbers of projectile and target. */
const thresholds: readonly (readonly [string, number, number, number])[] = [
  ["{}^{14}\\mathrm{N}(\\alpha, \\mathrm{p}){}^{17}\\mathrm{O}", -1.19, 4, 14],
  ["{}^{27}\\mathrm{Al}(\\alpha, \\mathrm{n}){}^{30}\\mathrm{P}", -2.64, 4, 27],
  ["{}^{12}\\mathrm{C}(\\mathrm{d}, \\mathrm{n}){}^{13}\\mathrm{N}", -0.281, 2, 12],
  ["{}^{7}\\mathrm{Li}(\\mathrm{p}, \\mathrm{n}){}^{7}\\mathrm{Be}", -1.644, 1, 7],
  ["{}^{16}\\mathrm{O}(\\mathrm{n}, \\alpha){}^{13}\\mathrm{C}", -2.215, 1, 16],
  ["{}^{11}\\mathrm{B}(\\mathrm{p}, \\mathrm{n}){}^{11}\\mathrm{C}", -2.765, 1, 11],
  ["{}^{3}\\mathrm{H}(\\mathrm{p}, \\mathrm{n}){}^{3}\\mathrm{He}", -0.764, 1, 3],
  ["{}^{13}\\mathrm{C}(\\mathrm{p}, \\mathrm{n}){}^{13}\\mathrm{N}", -3.003, 1, 13],
  ["{}^{32}\\mathrm{S}(\\mathrm{n}, \\mathrm{p}){}^{32}\\mathrm{P}", -0.926, 1, 32],
  ["{}^{56}\\mathrm{Fe}(\\mathrm{p}, \\mathrm{n}){}^{56}\\mathrm{Co}", -5.35, 1, 56],
  ["{}^{63}\\mathrm{Cu}(\\mathrm{p}, \\mathrm{n}){}^{63}\\mathrm{Zn}", -4.15, 1, 63],
  ["{}^{12}\\mathrm{C}(\\alpha, \\mathrm{n}){}^{15}\\mathrm{O}", -8.5, 4, 12],
];

const threshold: KnowledgePointDef = {
  id: "threshold-of-an-endothermic-reaction",
  title: t("Threshold energy of an endothermic reaction", "吸能反应的阈能"),
  explanation: t(
    `In an endothermic reaction a projectile of mass $m_a$ hits a target $X$ at rest. Momentum is conserved, so the products cannot be left at rest: some kinetic energy must stay as motion of the centre of mass and cannot pay for $|Q|$. The least kinetic energy that makes the reaction possible, the **threshold**, is

$$K_{\\text{th}} = -Q\\left(1 + \\frac{m_a}{m_X}\\right),$$

using mass numbers for the masses (good to a fraction of a percent for $|Q|$ of a few MeV). An α particle on nitrogen-14 needs $1.19 \\times \\left(1 + \\frac{4}{14}\\right) \\approx 1.53\\ \\mathrm{MeV}$, not just 1.19 MeV.

> **Watch out.** The threshold is always **more** than $|Q|$; the heavier the projectile compared with the target, the more.`,
    `在吸能反应中，质量为 $m_a$ 的入射粒子打在静止的靶核 $X$ 上。动量守恒，所以产物不能静止：一部分动能必须留作质心的运动，不能用来支付 $|Q|$。使反应能够发生的最小动能，即**阈能**，为

$$K_{\\text{阈}} = -Q\\left(1 + \\frac{m_a}{m_X}\\right),$$

质量用质量数代替（$|Q|$ 为几 MeV 时误差不到百分之一）。α 粒子打氮-14 需要 $1.19 \\times \\left(1 + \\frac{4}{14}\\right) \\approx 1.53\\ \\mathrm{MeV}$，而不只是 1.19 MeV。

> **注意。** 阈能总是**大于** $|Q|$；入射粒子相对靶核越重，大得越多。`,
  ),
  generate(rng) {
    const [tex, Q, ma, mX] = rng.cycle(thresholds);
    const K = -Q * (1 + ma / mX);
    return ask(
      t(
        `The reaction $${tex}$ has $Q = ${Q}\\ \\mathrm{MeV}$. What is the least kinetic energy the projectile needs, with the target at rest? (Use mass numbers for the masses.)`,
        `反应 $${tex}$ 的 $Q = ${Q}\\ \\mathrm{MeV}$。靶核静止时，入射粒子至少需要多少动能？（质量用质量数代替。）`,
      ),
      K,
      "MeV",
      [
        slip(
          -Q,
          t(
            "Some kinetic energy must remain as motion of the centre of mass: the threshold exceeds $|Q|$.",
            "一部分动能必须留作质心运动：阈能大于 $|Q|$。",
          ),
        ),
        slip(
          -Q * (1 + mX / ma),
          t("The factor is $1 + \\frac{m_a}{m_X}$, projectile over target.", "因子是 $1 + \\frac{m_a}{m_X}$，入射粒子比靶核。"),
        ),
      ],
      t(
        `The projectile has mass number $${ma}$ and the target $${mX}$, so

$$K_{\\text{th}} = -Q\\left(1 + \\frac{m_a}{m_X}\\right) = ${-Q} \\times \\left(1 + \\frac{${ma}}{${mX}}\\right) \\approx ${sq(K, "MeV")}.$$

**Check.** A little more than $|Q| = ${-Q}\\ \\mathrm{MeV}$, since ${ma === 1 ? "a light projectile wastes little on the centre of mass" : "the heavier projectile carries much momentum that must be kept"}. ✓`,
        `入射粒子的质量数为 $${ma}$，靶核为 $${mX}$，所以

$$K_{\\text{阈}} = -Q\\left(1 + \\frac{m_a}{m_X}\\right) = ${-Q} \\times \\left(1 + \\frac{${ma}}{${mX}}\\right) \\approx ${sq(K, "MeV")}.$$

**检验。** 比 $|Q| = ${-Q}\\ \\mathrm{MeV}$ 稍大，因为${ma === 1 ? "轻的入射粒子浪费在质心运动上的能量很少" : "较重的入射粒子带有大量动量，必须保留"}。✓`,
      ),
    );
  },
};

const reactionFacts: readonly Fact[] = [
  fact(
    [
      "In $^{14}\\mathrm{N} + {}^{4}\\mathrm{He} \\to {}^{17}\\mathrm{O} + X$, what is $X$?",
      "在 $^{14}\\mathrm{N} + {}^{4}\\mathrm{He} \\to {}^{17}\\mathrm{O} + X$ 中，$X$ 是什么？",
    ],
    ["A proton", "质子"],
    [
      ["A neutron", "中子"],
      ["A deuteron", "氘核"],
      ["An α particle", "α 粒子"],
    ],
    [
      "Charge: $7 + 2 = 8 + 1$; nucleons: $14 + 4 = 17 + 1$. Rutherford's discovery of the proton in nuclei (1919).",
      "电荷：$7 + 2 = 8 + 1$；核子数：$14 + 4 = 17 + 1$。这是卢瑟福发现原子核中有质子（1919 年）。",
    ],
  ),
  fact(
    [
      "In $^{9}\\mathrm{Be} + {}^{4}\\mathrm{He} \\to {}^{12}\\mathrm{C} + X$, what is $X$?",
      "在 $^{9}\\mathrm{Be} + {}^{4}\\mathrm{He} \\to {}^{12}\\mathrm{C} + X$ 中，$X$ 是什么？",
    ],
    ["A neutron", "中子"],
    [
      ["A proton", "质子"],
      ["A γ photon only", "只有 γ 光子"],
      ["An electron", "电子"],
    ],
    [
      "Charge: $4 + 2 = 6 + 0$; nucleons: $9 + 4 = 12 + 1$. Chadwick found the neutron this way (1932).",
      "电荷：$4 + 2 = 6 + 0$；核子数：$9 + 4 = 12 + 1$。查德威克就是这样发现中子的（1932 年）。",
    ],
  ),
  fact(
    [
      "In $^{6}\\mathrm{Li} + \\mathrm{n} \\to {}^{3}\\mathrm{H} + X$, what is $X$?",
      "在 $^{6}\\mathrm{Li} + \\mathrm{n} \\to {}^{3}\\mathrm{H} + X$ 中，$X$ 是什么？",
    ],
    ["$^{4}\\mathrm{He}$", "$^{4}\\mathrm{He}$"],
    [
      ["$^{3}\\mathrm{He}$", "$^{3}\\mathrm{He}$"],
      ["$^{4}\\mathrm{H}$", "$^{4}\\mathrm{H}$"],
      ["A deuteron", "氘核"],
    ],
    [
      "Charge: $3 + 0 = 1 + 2$; nucleons: $6 + 1 = 3 + 4$. Fusion reactors plan to breed tritium this way.",
      "电荷：$3 + 0 = 1 + 2$；核子数：$6 + 1 = 3 + 4$。聚变堆计划用这种方法增殖氚。",
    ],
  ),
  fact(
    [
      "In $\\mathrm{n} + {}^{235}\\mathrm{U} \\to {}^{141}\\mathrm{Ba} + {}^{92}\\mathrm{Kr} + X$, what is $X$?",
      "在 $\\mathrm{n} + {}^{235}\\mathrm{U} \\to {}^{141}\\mathrm{Ba} + {}^{92}\\mathrm{Kr} + X$ 中，$X$ 是什么？",
    ],
    ["Three neutrons", "三个中子"],
    [
      ["Two neutrons", "两个中子"],
      ["One neutron", "一个中子"],
      ["Two protons", "两个质子"],
    ],
    [
      "Nucleons: $236 = 141 + 92 + 3$; charge: $92 = 56 + 36$, so the three are neutral.",
      "核子数：$236 = 141 + 92 + 3$；电荷：$92 = 56 + 36$，所以这三个是中性的。",
    ],
  ),
  fact(
    [
      "In $^{27}\\mathrm{Al} + {}^{4}\\mathrm{He} \\to {}^{30}\\mathrm{P} + X$, what is $X$?",
      "在 $^{27}\\mathrm{Al} + {}^{4}\\mathrm{He} \\to {}^{30}\\mathrm{P} + X$ 中，$X$ 是什么？",
    ],
    ["A neutron", "中子"],
    [
      ["A proton", "质子"],
      ["A positron", "正电子"],
      ["A deuteron", "氘核"],
    ],
    [
      "Charge: $13 + 2 = 15 + 0$; nucleons: $27 + 4 = 30 + 1$. The phosphorus-30 made was the first artificial radioactive nucleus (1934).",
      "电荷：$13 + 2 = 15 + 0$；核子数：$27 + 4 = 30 + 1$。所生成的磷-30 是第一个人工放射性原子核（1934 年）。",
    ],
  ),
  fact(
    [
      "In $^{10}\\mathrm{B} + \\mathrm{n} \\to {}^{7}\\mathrm{Li} + X$, what is $X$?",
      "在 $^{10}\\mathrm{B} + \\mathrm{n} \\to {}^{7}\\mathrm{Li} + X$ 中，$X$ 是什么？",
    ],
    ["An α particle", "α 粒子"],
    [
      ["A triton", "氚核"],
      ["Two protons", "两个质子"],
      ["A neutron", "中子"],
    ],
    [
      "Charge: $5 + 0 = 3 + 2$; nucleons: $10 + 1 = 7 + 4$. Boron absorbs neutrons this way in reactor control rods.",
      "电荷：$5 + 0 = 3 + 2$；核子数：$10 + 1 = 7 + 4$。反应堆控制棒中的硼就是这样吸收中子的。",
    ],
  ),
  fact(
    [
      "In $^{7}\\mathrm{Li} + \\mathrm{p} \\to {}^{4}\\mathrm{He} + X$, what is $X$?",
      "在 $^{7}\\mathrm{Li} + \\mathrm{p} \\to {}^{4}\\mathrm{He} + X$ 中，$X$ 是什么？",
    ],
    ["Another $^{4}\\mathrm{He}$", "另一个 $^{4}\\mathrm{He}$"],
    [
      ["$^{3}\\mathrm{He}$", "$^{3}\\mathrm{He}$"],
      ["$^{4}\\mathrm{Li}$", "$^{4}\\mathrm{Li}$"],
      ["A deuteron and a neutron", "一个氘核和一个中子"],
    ],
    [
      "Charge: $3 + 1 = 2 + 2$; nucleons: $7 + 1 = 4 + 4$. Cockcroft and Walton's accelerator split the nucleus this way (1932).",
      "电荷：$3 + 1 = 2 + 2$；核子数：$7 + 1 = 4 + 4$。考克饶夫和沃尔顿的加速器就是这样分裂原子核的（1932 年）。",
    ],
  ),
  fact(
    ["Which of these is conserved in every nuclear reaction?", "下列哪个量在所有核反应中都守恒？"],
    ["The total number of nucleons", "核子总数"],
    [
      ["The number of protons", "质子数"],
      ["The total rest mass", "总静止质量"],
      ["The total kinetic energy", "总动能"],
    ],
    [
      "Charge, nucleon number, momentum and total energy are always conserved; protons can turn into neutrons, and rest mass and kinetic energy trade through $Q$.",
      "电荷、核子数、动量和总能量总是守恒的；质子能变成中子，静止质量和动能通过 $Q$ 互相转换。",
    ],
  ),
  fact(
    [
      "In an exothermic nuclear reaction, why is the total rest mass afterwards less than before?",
      "放能核反应中，为什么反应后的总静止质量比反应前少？",
    ],
    [
      "The missing mass has become the products' extra kinetic energy, $Q = \\Delta m\\,c^{2}$",
      "少掉的质量变成了产物增加的动能，$Q = \\Delta m\\,c^{2}$",
    ],
    [
      ["Some nucleons are destroyed", "一些核子被消灭了"],
      ["Mass is not conserved and simply vanishes", "质量不守恒，直接消失"],
      ["Electrons are lost", "电子丢失了"],
    ],
    [
      "The nucleons all survive, only more tightly bound; total energy, rest energy included, is conserved.",
      "核子全部保留，只是结合得更紧；包括静能在内的总能量守恒。",
    ],
  ),
  fact(
    [
      "What does the notation $^{14}\\mathrm{N}(\\mathrm{n}, \\mathrm{p})^{14}\\mathrm{C}$ mean?",
      "记号 $^{14}\\mathrm{N}(\\mathrm{n}, \\mathrm{p})^{14}\\mathrm{C}$ 表示什么？",
    ],
    ["A neutron hits nitrogen-14, a proton comes out, and carbon-14 is left", "中子打氮-14，放出一个质子，留下碳-14"],
    [
      ["A proton hits nitrogen-14 and a neutron comes out", "质子打氮-14，放出一个中子"],
      ["Nitrogen-14 decays into carbon-14", "氮-14 衰变成碳-14"],
      ["Carbon-14 decays into nitrogen-14", "碳-14 衰变成氮-14"],
    ],
    [
      "Target(projectile, ejectile)product. This reaction in the upper atmosphere makes the carbon-14 used for dating.",
      "靶核（入射粒子，出射粒子）产物。高层大气中的这个反应产生了用于测年的碳-14。",
    ],
  ),
];

const reactionConservation: KnowledgePointDef = {
  id: "conservation-in-nuclear-reactions",
  title: t("Conservation laws in nuclear reactions", "核反应中的守恒定律"),
  explanation: t(
    `Every nuclear reaction conserves

- **charge**: the atomic numbers add up the same on both sides;
- **nucleon number**: so do the mass numbers;
- **momentum** and **total energy**, rest energy included.

These fix any one unknown particle. Protons and neutrons can change into each other (by the weak force), so the numbers of each separately need not stay the same, and rest mass alone is not conserved: the difference is $Q$. The shorthand $X(a, b)Y$ means $a + X \\to Y + b$.

> **Watch out.** Balance the **mass numbers**, not the atomic masses: those differ by $\\frac{Q}{c^{2}}$.`,
    `每个核反应都守恒

- **电荷**：两边的原子序数之和相同；
- **核子数**：质量数之和也相同；
- **动量**和包括静能在内的**总能量**。

这些足以确定任何一个未知粒子。质子和中子可以（通过弱力）互相转变，所以各自的数目不一定不变；单独的静止质量也不守恒：差值就是 $Q$。简写 $X(a, b)Y$ 表示 $a + X \\to Y + b$。

> **注意。** 要配平**质量数**，而不是原子质量：后者相差 $\\frac{Q}{c^{2}}$。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(reactionFacts),
      t("Balance charge and nucleon number on both sides.", "两边的电荷和核子数都要配平。"),
    );
  },
};

/** nuclearReactions teaches Q values, thresholds and conservation in nuclear reactions. */
export const nuclearReactions: TopicDef = {
  id: "nuclear-reactions-and-q-values",
  title: t("Nuclear Reactions and Q Values", "核反应与 Q 值"),
  summary: t(
    "Find the Q value of a nuclear reaction from atomic masses, the threshold energy K = −Q(1 + mₐ/m_X) of an endothermic one, and unknown particles from conservation of charge and nucleon number.",
    "由原子质量求核反应的 Q 值，求吸能反应的阈能 K = −Q(1 + mₐ/m_X)，并由电荷与核子数守恒确定未知粒子。",
  ),
  strand: "modern",
  prerequisites: ["binding-energy-and-the-liquid-drop-model"],
  encompasses: [],
  intro: t(
    `In 1919 Rutherford fired α particles into nitrogen and found protons coming out: the first time anyone had changed one element into another on purpose.

Every such reaction is governed by a balance sheet of charge, nucleons and energy, and one number, Q, tells whether it gives energy out or needs energy in.

In this lesson we compute Q values, find the least energy that makes an endothermic reaction go, and balance reactions to identify their particles.`,
    `1919 年，卢瑟福用 α 粒子轰击氮，发现有质子射出：这是人类第一次有意把一种元素变成另一种元素。

每个这样的反应都遵守电荷、核子和能量的收支平衡，而一个数 Q 说明它是放出能量还是需要输入能量。

这节课计算 Q 值，求出使吸能反应发生的最小能量，并配平反应以确定其中的粒子。`,
  ),
  knowledgePoints: [qValues, threshold, reactionConservation],
};

// ---------------------------------------------------------------- particles

const familyFacts: readonly Fact[] = [
  fact(
    ["Which of these is a lepton?", "下列哪个是轻子？"],
    ["The muon", "μ 子"],
    [
      ["The proton", "质子"],
      ["The pion", "π 介子"],
      ["The neutron", "中子"],
    ],
    [
      "Leptons (electron, muon, tau and their neutrinos) do not feel the strong force and show no inner structure.",
      "轻子（电子、μ 子、τ 子及其中微子）不受强力作用，也没有内部结构。",
    ],
  ),
  fact(
    ["Which of these is a baryon?", "下列哪个是重子？"],
    ["The neutron", "中子"],
    [
      ["The electron", "电子"],
      ["The pion", "π 介子"],
      ["The photon", "光子"],
    ],
    [
      "Baryons are hadrons made of three quarks, with baryon number $B = 1$: the proton, the neutron, the Λ, the Σ and others.",
      "重子是由三个夸克组成的强子，重子数 $B = 1$：质子、中子、Λ、Σ 等。",
    ],
  ),
  fact(
    ["Which of these is a meson?", "下列哪个是介子？"],
    ["The pion", "π 介子"],
    [
      ["The proton", "质子"],
      ["The muon", "μ 子"],
      ["The neutrino", "中微子"],
    ],
    [
      "Mesons are hadrons made of a quark and an antiquark, with $B = 0$; pions and kaons are the lightest.",
      "介子是由一个夸克和一个反夸克组成的强子，$B = 0$；π 介子和 K 介子最轻。",
    ],
  ),
  fact(
    ["What separates hadrons from leptons?", "强子与轻子的区别是什么？"],
    ["Hadrons feel the strong force; leptons do not", "强子受强力作用；轻子不受"],
    [
      ["Hadrons are always charged", "强子总是带电"],
      ["Leptons are always heavier", "轻子总是更重"],
      ["Leptons are made of quarks", "轻子由夸克组成"],
    ],
    [
      "Hadrons are built of quarks, which carry colour charge; leptons are themselves fundamental and colourless.",
      "强子由带色荷的夸克组成；轻子本身是基本粒子，没有色荷。",
    ],
  ),
  fact(
    ["What is the antiparticle of the electron?", "电子的反粒子是什么？"],
    ["The positron", "正电子"],
    [
      ["The proton", "质子"],
      ["The neutrino", "中微子"],
      ["The photon", "光子"],
    ],
    [
      "It has the electron's mass and spin but opposite charge and lepton number; Dirac predicted it and Anderson found it in 1932.",
      "它与电子质量、自旋相同，电荷和轻子数相反；狄拉克预言了它，安德森在 1932 年发现了它。",
    ],
  ),
  fact(
    ["An electron and a positron, both at rest, annihilate. What comes out?", "静止的电子和正电子湮灭。产生什么？"],
    ["Two photons of 0.511 MeV each, in opposite directions", "两个方向相反、各为 0.511 MeV 的光子"],
    [
      ["One photon of 1.022 MeV", "一个 1.022 MeV 的光子"],
      ["A neutron", "一个中子"],
      ["Nothing: the energy vanishes", "什么也没有：能量消失了"],
    ],
    [
      "Zero momentum before means the photons must go opposite ways; a single photon could not have zero momentum.",
      "反应前动量为零，所以光子必须反向飞出；单个光子不可能动量为零。",
    ],
  ),
  fact(
    ["Which particles obey the Pauli exclusion principle?", "哪些粒子遵守泡利不相容原理？"],
    ["Fermions, with half-integer spin: quarks, leptons and baryons", "自旋为半整数的费米子：夸克、轻子和重子"],
    [
      ["Bosons, with integer spin", "自旋为整数的玻色子"],
      ["Only photons", "只有光子"],
      ["Only mesons", "只有介子"],
    ],
    [
      "Fermions cannot share a quantum state; bosons such as photons, gluons and mesons can crowd into one, which makes lasers possible.",
      "费米子不能处于同一量子态；光子、胶子、介子这样的玻色子可以挤进同一态，激光正因此才可能实现。",
    ],
  ),
  fact(
    ["Which of these is stable when free?", "下列哪个在自由状态下是稳定的？"],
    ["The proton", "质子"],
    [
      ["The neutron", "中子"],
      ["The muon", "μ 子"],
      ["The pion", "π 介子"],
    ],
    [
      "A free neutron decays in about 15 minutes, a muon in 2.2 µs, a charged pion in 26 ns; no proton decay has ever been seen.",
      "自由中子约 15 分钟衰变，μ 子 2.2 µs，带电 π 介子 26 ns；从未观察到质子衰变。",
    ],
  ),
  fact(
    ["How many generations of leptons are there?", "轻子有几代？"],
    ["Three: the electron, muon and tau, each with its neutrino", "三代：电子、μ 子和 τ 子，各有其中微子"],
    [
      ["One", "一代"],
      ["Two", "两代"],
      ["Six", "六代"],
    ],
    [
      "The three generations repeat the same pattern at higher masses: 0.511 MeV, 106 MeV and 1777 MeV.",
      "三代以更大的质量重复同一模式：0.511 MeV、106 MeV 和 1777 MeV。",
    ],
  ),
  fact(
    ["What is a neutrino?", "中微子是什么？"],
    ["A neutral lepton of tiny mass that feels only the weak force and gravity", "一种质量极小的中性轻子，只受弱力和引力作用"],
    [
      ["A small neutron", "小中子"],
      ["A kind of photon", "一种光子"],
      ["A meson", "一种介子"],
    ],
    [
      "Pauli proposed it in 1930 to save energy conservation in β decay; trillions pass through you every second almost untouched.",
      "泡利在 1930 年提出它以挽救 β 衰变中的能量守恒；每秒有数万亿个穿过你的身体，几乎毫无影响。",
    ],
  ),
];

const families: KnowledgePointDef = {
  id: "families-of-particles",
  title: t("Families of particles", "粒子的分类"),
  explanation: t(
    `By the 1960s accelerators had found hundreds of particles. They sort into families:

- **leptons** (electron, muon, tau and three neutrinos): fundamental, spin $\\frac{1}{2}$, no strong force;
- **hadrons**, which feel the strong force and are made of quarks:
  - **baryons** (proton, neutron, Λ, Σ, Ξ, Ω), three quarks, baryon number $B = 1$;
  - **mesons** (π, K, η), a quark and an antiquark, $B = 0$;
- **force carriers** (photon, gluons, W and Z): bosons that carry the interactions.

Every particle has an **antiparticle** with the same mass and opposite charge; a particle and its antiparticle can annihilate into photons. Of all hadrons only the proton is stable when free.

> **Watch out.** "Lepton" once meant light, but the tau lepton (1777 MeV) is heavier than the proton.`,
    `到 20 世纪 60 年代，加速器已发现了几百种粒子。它们可分为几族：

- **轻子**（电子、μ 子、τ 子和三种中微子）：基本粒子，自旋 $\\frac{1}{2}$，不受强力作用；
- **强子**，受强力作用，由夸克组成：
  - **重子**（质子、中子、Λ、Σ、Ξ、Ω），三个夸克，重子数 $B = 1$；
  - **介子**（π、K、η），一个夸克和一个反夸克，$B = 0$；
- **力的传递者**（光子、胶子、W 和 Z）：传递相互作用的玻色子。

每种粒子都有质量相同、电荷相反的**反粒子**；粒子与其反粒子能湮灭成光子。所有强子中只有质子在自由状态下是稳定的。

> **注意。** "轻子"原意是轻的，但 τ 轻子（1777 MeV）比质子还重。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(familyFacts),
      t("Leptons are fundamental; hadrons are baryons (qqq) or mesons (qq̄).", "轻子是基本粒子；强子分为重子（qqq）和介子（qq̄）。"),
    );
  },
};

const numberFacts: readonly Fact[] = [
  fact(
    [
      "Which conservation law forbids $\\mathrm{p} \\to \\mathrm{e}^{+} + \\gamma$, though charge and energy allow it?",
      "电荷和能量都允许 $\\mathrm{p} \\to \\mathrm{e}^{+} + \\gamma$，但哪条守恒定律禁止它？",
    ],
    ["Baryon number: $B = 1$ before, $0$ after", "重子数：反应前 $B = 1$，反应后为 $0$"],
    [
      ["Charge", "电荷"],
      ["Momentum", "动量"],
      ["Nothing: it happens often", "没有：它经常发生"],
    ],
    [
      "Baryon number conservation is why the proton, the lightest baryon, has never been seen to decay.",
      "重子数守恒正是最轻的重子质子从未被观察到衰变的原因。",
    ],
  ),
  fact(
    [
      "Why must β⁻ decay be $\\mathrm{n} \\to \\mathrm{p} + \\mathrm{e}^{-} + \\bar{\\nu}_e$ and not just $\\mathrm{n} \\to \\mathrm{p} + \\mathrm{e}^{-}$?",
      "为什么 β⁻ 衰变必须是 $\\mathrm{n} \\to \\mathrm{p} + \\mathrm{e}^{-} + \\bar{\\nu}_e$，而不能只是 $\\mathrm{n} \\to \\mathrm{p} + \\mathrm{e}^{-}$？",
    ],
    [
      "Lepton number: the electron's $L = 1$ must be balanced by an antineutrino's $L = -1$",
      "轻子数：电子的 $L = 1$ 必须由反中微子的 $L = -1$ 平衡",
    ],
    [
      ["Charge", "电荷"],
      ["Baryon number", "重子数"],
      ["Mass number", "质量数"],
    ],
    [
      "Without the antineutrino lepton number would go from 0 to 1; the electrons' spread of energies also needs a third particle.",
      "没有反中微子，轻子数会从 0 变为 1；电子能量的连续分布也需要第三个粒子。",
    ],
  ),
  fact(
    ["Is $\\pi^{0} \\to \\gamma + \\gamma$ allowed?", "$\\pi^{0} \\to \\gamma + \\gamma$ 是否允许？"],
    ["Yes: charge, baryon number and lepton number are all 0 on both sides", "允许：两边的电荷、重子数和轻子数都是 0"],
    [
      ["No: baryon number changes", "不允许：重子数改变"],
      ["No: charge changes", "不允许：电荷改变"],
      ["No: lepton number changes", "不允许：轻子数改变"],
    ],
    [
      "A meson has $B = 0$, so it can vanish entirely into photons; the neutral pion does so in $10^{-16}\\ \\mathrm{s}$.",
      "介子的 $B = 0$，所以能完全变成光子；中性 π 介子在 $10^{-16}\\ \\mathrm{s}$ 内这样衰变。",
    ],
  ),
  fact(
    [
      "Why does $\\mathrm{p} + \\mathrm{p} \\to \\mathrm{p} + \\mathrm{p} + \\mathrm{p} + \\bar{\\mathrm{p}}$ make an extra proton along with the antiproton?",
      "为什么 $\\mathrm{p} + \\mathrm{p} \\to \\mathrm{p} + \\mathrm{p} + \\mathrm{p} + \\bar{\\mathrm{p}}$ 在产生反质子时还要多产生一个质子？",
    ],
    ["To conserve baryon number, $2 = 1 + 1 + 1 - 1$", "为了重子数守恒，$2 = 1 + 1 + 1 - 1$"],
    [
      ["To conserve lepton number", "为了轻子数守恒"],
      ["To conserve strangeness", "为了奇异数守恒"],
      ["It does not need to", "不需要"],
    ],
    [
      "Particles and antiparticles are made in pairs; this is how the antiproton was first produced (1955).",
      "粒子和反粒子成对产生；反质子最初就是这样产生的（1955 年）。",
    ],
  ),
  fact(
    ["Which law forbids $\\mu^{-} \\to \\mathrm{e}^{-} + \\gamma$?", "哪条定律禁止 $\\mu^{-} \\to \\mathrm{e}^{-} + \\gamma$？"],
    ["Muon and electron lepton numbers are each conserved", "μ 子轻子数和电子轻子数分别守恒"],
    [
      ["Charge", "电荷"],
      ["Energy", "能量"],
      ["Baryon number", "重子数"],
    ],
    [
      "Total lepton number is 1 on both sides, but $L_\\mu$ goes from 1 to 0 and $L_e$ from 0 to 1; searches find this decay less than once in $10^{12}$.",
      "两边的总轻子数都是 1，但 $L_\\mu$ 从 1 变为 0，$L_e$ 从 0 变为 1；实验发现这种衰变的比例小于 $10^{-12}$。",
    ],
  ),
  fact(
    [
      "In $\\mu^{-} \\to \\mathrm{e}^{-} + \\bar{\\nu}_e + \\nu_\\mu$, why are two different neutrinos emitted?",
      "在 $\\mu^{-} \\to \\mathrm{e}^{-} + \\bar{\\nu}_e + \\nu_\\mu$ 中，为什么放出两种不同的中微子？",
    ],
    ["To keep the muon number and the electron number each unchanged", "为了使 μ 子数和电子数各自不变"],
    [
      ["To conserve charge", "为了电荷守恒"],
      ["To conserve baryon number", "为了重子数守恒"],
      ["Because neutrinos come in pairs", "因为中微子总是成对出现"],
    ],
    [
      "$\\nu_\\mu$ carries away $L_\\mu = 1$; $\\mathrm{e}^{-}$ and $\\bar{\\nu}_e$ have $L_e = 1 - 1 = 0$.",
      "$\\nu_\\mu$ 带走 $L_\\mu = 1$；$\\mathrm{e}^{-}$ 和 $\\bar{\\nu}_e$ 的 $L_e = 1 - 1 = 0$。",
    ],
  ),
  fact(
    [
      "In electron capture, $\\mathrm{e}^{-} + \\mathrm{p} \\to \\mathrm{n} + X$, what is $X$?",
      "在电子俘获 $\\mathrm{e}^{-} + \\mathrm{p} \\to \\mathrm{n} + X$ 中，$X$ 是什么？",
    ],
    ["An electron neutrino $\\nu_e$", "电子中微子 $\\nu_e$"],
    [
      ["An electron antineutrino $\\bar{\\nu}_e$", "电子反中微子 $\\bar{\\nu}_e$"],
      ["A positron", "正电子"],
      ["A photon only", "只有光子"],
    ],
    [
      "$L_e = 1$ before, so the neutral lepton after must have $L_e = 1$: a neutrino, not an antineutrino.",
      "反应前 $L_e = 1$，所以反应后的中性轻子必须有 $L_e = 1$：是中微子，不是反中微子。",
    ],
  ),
  fact(
    ["Which law forbids $\\mathrm{n} \\to \\mathrm{p} + \\gamma$?", "哪条定律禁止 $\\mathrm{n} \\to \\mathrm{p} + \\gamma$？"],
    ["Charge: 0 before, $+1$ after", "电荷：反应前 0，反应后 $+1$"],
    [
      ["Baryon number", "重子数"],
      ["Energy", "能量"],
      ["Lepton number", "轻子数"],
    ],
    ["Baryon number is 1 on both sides, but charge is not balanced.", "两边的重子数都是 1，但电荷不平衡。"],
  ),
  fact(
    [
      "Which neutrino accompanies the muon in $\\pi^{-} \\to \\mu^{-} + \\,?$",
      "在 $\\pi^{-} \\to \\mu^{-} + \\,?$ 中，与 μ 子一起产生的是哪种中微子？",
    ],
    ["A muon antineutrino $\\bar{\\nu}_\\mu$", "μ 子反中微子 $\\bar{\\nu}_\\mu$"],
    [
      ["A muon neutrino $\\nu_\\mu$", "μ 子中微子 $\\nu_\\mu$"],
      ["An electron neutrino $\\nu_e$", "电子中微子 $\\nu_e$"],
      ["None", "没有"],
    ],
    [
      "The pion has $L_\\mu = 0$; the $\\mu^{-}$ has $L_\\mu = 1$, so the partner must have $L_\\mu = -1$.",
      "π 介子的 $L_\\mu = 0$；$\\mu^{-}$ 的 $L_\\mu = 1$，所以伴随粒子必须有 $L_\\mu = -1$。",
    ],
  ),
  fact(
    ["Which of these numbers do all known interactions conserve?", "下列哪个数被所有已知的相互作用守恒？"],
    ["Baryon number", "重子数"],
    [
      ["Strangeness", "奇异数"],
      ["The number of protons", "质子数"],
      ["The number of mesons", "介子数"],
    ],
    [
      "Charge, baryon number and lepton number are conserved by the strong, electromagnetic and weak interactions alike; strangeness is not conserved by the weak one.",
      "电荷、重子数和轻子数被强、电磁和弱相互作用一律守恒；奇异数在弱相互作用中不守恒。",
    ],
  ),
];

const numberConservation: KnowledgePointDef = {
  id: "conservation-of-baryon-and-lepton-number",
  title: t("Conservation of baryon and lepton number", "重子数与轻子数守恒"),
  explanation: t(
    `Besides energy, momentum and charge, two counts are conserved in every reaction ever seen:

- **baryon number** $B$: $+1$ for each baryon, $-1$ for each antibaryon, 0 for leptons, mesons and photons;
- **lepton number**, kept separately for each generation: $L_e = +1$ for $\\mathrm{e}^{-}$ and $\\nu_e$, $-1$ for $\\mathrm{e}^{+}$ and $\\bar{\\nu}_e$; likewise $L_\\mu$ and $L_\\tau$.

To test a reaction, add each number on both sides. So $\\mathrm{n} \\to \\mathrm{p} + \\mathrm{e}^{-} + \\bar{\\nu}_e$ is allowed ($B$: $1 = 1$; $L_e$: $0 = 1 - 1$), while $\\mathrm{p} \\to \\mathrm{e}^{+} + \\gamma$, though it conserves charge and energy, breaks $B$, and the proton is stable.

> **Watch out.** Antiparticles count **negative**: an antineutrino has $L = -1$, an antiproton $B = -1$.`,
    `除能量、动量和电荷外，还有两个计数在所有观察到的反应中都守恒：

- **重子数** $B$：每个重子 $+1$，每个反重子 $-1$，轻子、介子和光子为 0；
- **轻子数**，每一代分别守恒：$\\mathrm{e}^{-}$ 和 $\\nu_e$ 的 $L_e = +1$，$\\mathrm{e}^{+}$ 和 $\\bar{\\nu}_e$ 为 $-1$；$L_\\mu$、$L_\\tau$ 同理。

检验一个反应时，把两边各个数分别相加。所以 $\\mathrm{n} \\to \\mathrm{p} + \\mathrm{e}^{-} + \\bar{\\nu}_e$ 是允许的（$B$：$1 = 1$；$L_e$：$0 = 1 - 1$），而 $\\mathrm{p} \\to \\mathrm{e}^{+} + \\gamma$ 虽然守恒电荷和能量，却破坏了 $B$，所以质子是稳定的。

> **注意。** 反粒子计为**负**：反中微子的 $L = -1$，反质子的 $B = -1$。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(numberFacts),
      t("Add B, Lₑ and L_μ on each side; antiparticles count negative.", "两边分别加总 B、Lₑ 和 L_μ；反粒子计为负。"),
    );
  },
};

const strangeFacts: readonly Fact[] = [
  fact(
    ["What is strangeness?", "什么是奇异数？"],
    [
      "A quantum number counting strange quarks: $S = -1$ for each s quark, $+1$ for each anti-s",
      "计算奇异夸克数的量子数：每个 s 夸克 $S = -1$，每个反 s 夸克 $+1$",
    ],
    [
      ["The probability of a decay", "衰变的概率"],
      ["The spin of a meson", "介子的自旋"],
      ["The mass of a kaon", "K 介子的质量"],
    ],
    [
      "It was invented in 1953 to explain particles that were made easily but decayed slowly, before quarks were known.",
      "它在 1953 年（夸克被认识之前）被提出，用来解释那些容易产生却衰变缓慢的粒子。",
    ],
  ),
  fact(
    ["Which interactions conserve strangeness?", "哪些相互作用守恒奇异数？"],
    ["The strong and electromagnetic interactions, but not the weak", "强相互作用和电磁相互作用，但弱相互作用不守恒"],
    [
      ["All interactions", "所有相互作用"],
      ["Only the weak interaction", "只有弱相互作用"],
      ["None", "都不守恒"],
    ],
    [
      "Only the weak force can change one quark flavour into another, such as s into u.",
      "只有弱力能把一种夸克味变成另一种，例如把 s 变成 u。",
    ],
  ),
  fact(
    ["Why are kaons and Λ particles produced in pairs in pion–proton collisions?", "为什么在 π 介子–质子碰撞中 K 介子和 Λ 粒子成对产生？"],
    [
      "The strong interaction conserves strangeness, so an $S = +1$ particle must come with an $S = -1$ one",
      "强相互作用守恒奇异数，所以 $S = +1$ 的粒子必须与 $S = -1$ 的粒子同时产生",
    ],
    [
      ["They are attracted to each other", "它们互相吸引"],
      ["Baryon number requires two kaons", "重子数要求两个 K 介子"],
      ["By chance", "出于偶然"],
    ],
    [
      "This associated production, as in $\\pi^{-} + \\mathrm{p} \\to \\mathrm{K}^{0} + \\Lambda^{0}$, was the clue to strangeness.",
      "这种协同产生，如 $\\pi^{-} + \\mathrm{p} \\to \\mathrm{K}^{0} + \\Lambda^{0}$，正是发现奇异数的线索。",
    ],
  ),
  fact(
    [
      "The Λ⁰ is made in about $10^{-23}\\ \\mathrm{s}$ but lives about $10^{-10}\\ \\mathrm{s}$. Why so long?",
      "Λ⁰ 约在 $10^{-23}\\ \\mathrm{s}$ 内产生，却能存活约 $10^{-10}\\ \\mathrm{s}$。为什么这么久？",
    ],
    ["Its decay changes strangeness, so only the weak interaction can cause it", "它的衰变改变奇异数，所以只能由弱相互作用引起"],
    [
      ["It has no lighter state to decay into", "它没有更轻的态可以衰变"],
      ["It is a lepton", "它是轻子"],
      ["Time dilation", "时间延缓"],
    ],
    [
      "$\\Lambda^{0} \\to \\mathrm{p} + \\pi^{-}$ goes from $S = -1$ to $S = 0$; the weak force is some $10^{13}$ times slower than the strong.",
      "$\\Lambda^{0} \\to \\mathrm{p} + \\pi^{-}$ 从 $S = -1$ 变为 $S = 0$；弱力比强力慢约 $10^{13}$ 倍。",
    ],
  ),
  fact(
    [
      "Can the strong interaction cause $\\pi^{-} + \\mathrm{p} \\to \\mathrm{K}^{0} + \\Lambda^{0}$?",
      "强相互作用能否引起 $\\pi^{-} + \\mathrm{p} \\to \\mathrm{K}^{0} + \\Lambda^{0}$？",
    ],
    ["Yes: strangeness is $0$ before and $+1 - 1 = 0$ after", "能：反应前奇异数为 $0$，反应后为 $+1 - 1 = 0$"],
    [
      ["No: strangeness changes", "不能：奇异数改变"],
      ["No: baryon number changes", "不能：重子数改变"],
      ["No: charge changes", "不能：电荷改变"],
    ],
    [
      "Charge $-1 + 1 = 0 + 0$, baryon number $0 + 1 = 0 + 1$ and strangeness all balance.",
      "电荷 $-1 + 1 = 0 + 0$、重子数 $0 + 1 = 0 + 1$ 和奇异数都平衡。",
    ],
  ),
  fact(
    [
      "Can the strong interaction cause $\\pi^{-} + \\mathrm{p} \\to \\mathrm{K}^{-} + \\mathrm{p}$?",
      "强相互作用能否引起 $\\pi^{-} + \\mathrm{p} \\to \\mathrm{K}^{-} + \\mathrm{p}$？",
    ],
    ["No: strangeness would go from 0 to $-1$", "不能：奇异数会从 0 变为 $-1$"],
    [
      ["Yes, everything balances", "能，一切都平衡"],
      ["No: charge changes", "不能：电荷改变"],
      ["No: baryon number changes", "不能：重子数改变"],
    ],
    [
      "Charge and baryon number balance, but a single strange particle cannot be made by the strong force.",
      "电荷和重子数平衡，但强力不能单独产生一个奇异粒子。",
    ],
  ),
  fact(
    [
      "What is the strangeness of the K⁺ meson ($\\mathrm{u}\\bar{\\mathrm{s}}$)?",
      "K⁺ 介子（$\\mathrm{u}\\bar{\\mathrm{s}}$）的奇异数是多少？",
    ],
    ["$+1$", "$+1$"],
    [
      ["$-1$", "$-1$"],
      ["$0$", "$0$"],
      ["$+2$", "$+2$"],
    ],
    ["An anti-strange quark carries $S = +1$; the u quark carries none.", "反奇异夸克的 $S = +1$；u 夸克没有奇异数。"],
  ),
  fact(
    ["What is the strangeness of the Ω⁻ baryon ($\\mathrm{sss}$)?", "Ω⁻ 重子（$\\mathrm{sss}$）的奇异数是多少？"],
    ["$-3$", "$-3$"],
    [
      ["$+3$", "$+3$"],
      ["$-1$", "$-1$"],
      ["$0$", "$0$"],
    ],
    [
      "Three strange quarks at $-1$ each. Gell-Mann predicted the Ω⁻ and its mass before it was found in 1964.",
      "三个奇异夸克各为 $-1$。盖尔曼在 1964 年发现它之前就预言了 Ω⁻ 及其质量。",
    ],
  ),
  fact(
    ["Which particles carry the weak force?", "哪些粒子传递弱力？"],
    ["The W⁺, W⁻ and Z⁰ bosons", "W⁺、W⁻ 和 Z⁰ 玻色子"],
    [
      ["Gluons", "胶子"],
      ["Photons", "光子"],
      ["Pions", "π 介子"],
    ],
    [
      "They are very heavy, 80 and 91 GeV, which makes the weak force short-ranged and feeble at low energies; found at CERN in 1983.",
      "它们很重，分别为 80 和 91 GeV，使弱力力程很短、在低能下很弱；1983 年在 CERN 被发现。",
    ],
  ),
  fact(
    ["Which interaction can change one flavour of quark into another?", "哪种相互作用能把一种味的夸克变成另一种？"],
    ["Only the weak interaction", "只有弱相互作用"],
    [
      ["Only the strong interaction", "只有强相互作用"],
      ["The electromagnetic interaction", "电磁相互作用"],
      ["Gravity", "引力"],
    ],
    [
      "In β decay a d quark becomes a u quark by emitting a W⁻; strong and electromagnetic forces leave flavours alone.",
      "β 衰变中，d 夸克放出 W⁻ 变成 u 夸克；强力和电磁力不改变味。",
    ],
  ),
];

const strangeness: KnowledgePointDef = {
  id: "strangeness-and-the-weak-force",
  title: t("Strangeness and the weak force", "奇异数与弱力"),
  explanation: t(
    `Some particles found in the 1950s, such as kaons and the Λ, were produced copiously by the strong force but lived $10^{-10}\\ \\mathrm{s}$, far longer than strong decays ($10^{-23}\\ \\mathrm{s}$). The explanation is a new quantum number, **strangeness** $S$ ($-1$ for each strange quark):

- the **strong** and **electromagnetic** interactions conserve $S$, so strange particles are made in pairs (**associated production**);
- only the **weak** interaction, carried by the W and Z, can change $S$, by $\\pm 1$, so a lone strange particle decays slowly.

To test a reaction, add $S$ on both sides: if it changes, the process can only be weak.

> **Watch out.** Strangeness is conserved only **approximately**: in strong and electromagnetic processes, not weak ones.`,
    `20 世纪 50 年代发现的一些粒子，如 K 介子和 Λ，由强力大量产生，却能存活 $10^{-10}\\ \\mathrm{s}$，远长于强衰变（$10^{-23}\\ \\mathrm{s}$）。解释是一个新的量子数，**奇异数** $S$（每个奇异夸克为 $-1$）：

- **强**相互作用和**电磁**相互作用守恒 $S$，所以奇异粒子成对产生（**协同产生**）；
- 只有由 W 和 Z 传递的**弱**相互作用能改变 $S$（改变 $\\pm 1$），所以单个奇异粒子衰变缓慢。

检验一个反应时，把两边的 $S$ 相加：若它改变，这个过程只能是弱过程。

> **注意。** 奇异数只是**近似**守恒：在强过程和电磁过程中守恒，在弱过程中不守恒。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(strangeFacts),
      t("Strong and electromagnetic processes conserve S; only weak ones change it.", "强过程和电磁过程守恒 S；只有弱过程改变它。"),
    );
  },
};

/** particles teaches the families of particles and the conservation of baryon number, lepton number and strangeness. */
export const particles: TopicDef = {
  id: "particles-and-conservation-laws",
  title: t("Particles and Conservation Laws", "粒子与守恒定律"),
  summary: t(
    "Sort particles into leptons, baryons, mesons and force carriers, and decide whether reactions are allowed by conservation of baryon number, lepton number and strangeness.",
    "把粒子分为轻子、重子、介子和力的传递者，并用重子数、轻子数和奇异数守恒判断反应是否允许。",
  ),
  strand: "modern",
  prerequisites: ["mass-energy-in-reactions-and-decays", "nuclear-reactions-and-q-values"],
  encompasses: [],
  intro: t(
    `By 1960 physicists had found so many new particles that one joked the next Nobel Prize should go to whoever did not discover one.

Order came from bookkeeping: a few numbers, like baryon number and lepton number, that every reaction keeps in balance, and one, strangeness, that only the weak force may change.

In this lesson we sort the particle zoo into families and use its conservation laws to say which reactions can happen.`,
    `到 1960 年，物理学家已发现了如此多的新粒子，以至于有人开玩笑说，下一个诺贝尔奖应该发给没有发现新粒子的人。

秩序来自记账：几个数，如重子数和轻子数，在每个反应中都保持平衡；还有一个数，奇异数，只有弱力才能改变。

这节课把粒子动物园分门别类，并用它的守恒定律判断哪些反应能够发生。`,
  ),
  knowledgePoints: [families, numberConservation, strangeness],
};

// ---------------------------------------------------------------- quarks and the Standard Model

/** quarkCharge and quarkS give each flavour's charge in e and strangeness. */
const quarkCharge: Readonly<Record<string, number>> = { u: 2 / 3, d: -1 / 3, s: -1 / 3, c: 2 / 3 };
const quarkS: Readonly<Record<string, number>> = { u: 0, d: 0, s: -1, c: 0 };
/** hadrons are quark contents (a capital letter is an antiquark), names in both languages, and whether strangeness is asked. */
const hadrons: readonly (readonly [string, string, string, boolean])[] = [
  ["uud", "a proton", "质子", false],
  ["uds", "a Λ⁰", "Λ⁰", true],
  ["uD", "a π⁺", "π⁺", false],
  ["dds", "a Σ⁻", "Σ⁻", false],
  ["uss", "a Ξ⁰", "Ξ⁰", true],
  ["sU", "a K⁻", "K⁻", false],
  ["sss", "an Ω⁻", "Ω⁻", true],
  ["uuu", "a Δ⁺⁺", "Δ⁺⁺", false],
  ["uS", "a K⁺", "K⁺", true],
  ["UUD", "an antiproton", "反质子", false],
  ["cD", "a D⁺", "D⁺", false],
  ["dS", "a K⁰", "K⁰", true],
];

const quarkCharges: KnowledgePointDef = {
  id: "charges-of-quark-combinations",
  title: t("Charges of quark combinations", "夸克组合的电荷"),
  explanation: t(
    `Hadrons are built from **quarks**, which carry fractional charges:

| quark | u | d | s | c |
| :-- | :-: | :-: | :-: | :-: |
| charge ($e$) | $+\\frac{2}{3}$ | $-\\frac{1}{3}$ | $-\\frac{1}{3}$ | $+\\frac{2}{3}$ |
| strangeness | 0 | 0 | $-1$ | 0 |

(with t and b completing six flavours). Each quark has baryon number $\\frac{1}{3}$. An **antiquark** ($\\bar{\\mathrm{u}}$, $\\bar{\\mathrm{d}}$, …) has every number reversed. A baryon is three quarks and a meson a quark–antiquark pair; add the quarks' numbers to get the hadron's: the proton $\\mathrm{uud}$ has $\\frac{2}{3} + \\frac{2}{3} - \\frac{1}{3} = +1$, the π⁺ ($\\mathrm{u}\\bar{\\mathrm{d}}$) has $\\frac{2}{3} + \\frac{1}{3} = +1$.

Every observed hadron has a whole-number charge.

> **Watch out.** Flip the signs for an antiquark: $\\bar{\\mathrm{d}}$ has charge $+\\frac{1}{3}$ and $\\bar{\\mathrm{s}}$ has strangeness $+1$.`,
    `强子由带分数电荷的**夸克**组成：

| 夸克 | u | d | s | c |
| :-- | :-: | :-: | :-: | :-: |
| 电荷（$e$） | $+\\frac{2}{3}$ | $-\\frac{1}{3}$ | $-\\frac{1}{3}$ | $+\\frac{2}{3}$ |
| 奇异数 | 0 | 0 | $-1$ | 0 |

（加上 t 和 b 共六种味）。每个夸克的重子数为 $\\frac{1}{3}$。**反夸克**（$\\bar{\\mathrm{u}}$、$\\bar{\\mathrm{d}}$ 等）的各个数都相反。重子由三个夸克组成，介子由一对夸克–反夸克组成；把夸克的数相加就得到强子的数：质子 $\\mathrm{uud}$ 为 $\\frac{2}{3} + \\frac{2}{3} - \\frac{1}{3} = +1$，π⁺（$\\mathrm{u}\\bar{\\mathrm{d}}$）为 $\\frac{2}{3} + \\frac{1}{3} = +1$。

所有观察到的强子电荷都是整数。

> **注意。** 反夸克要变号：$\\bar{\\mathrm{d}}$ 的电荷为 $+\\frac{1}{3}$，$\\bar{\\mathrm{s}}$ 的奇异数为 $+1$。`,
  ),
  generate(rng) {
    const [content, en, zh, askS] = rng.cycle(hadrons);
    const qs = [...content].map((ch) => ({ f: ch.toLowerCase(), anti: ch !== ch.toLowerCase() }));
    const tex = qs.map((q) => (q.anti ? `\\bar{\\mathrm{${q.f}}}` : `\\mathrm{${q.f}}`)).join("");
    const sign = (q: { anti: boolean }) => (q.anti ? -1 : 1);
    const frac = (x: number) => {
      const n = Math.round(x * 3);
      return n % 3 === 0 ? `${n >= 0 ? "+" : "-"}${Math.abs(n / 3)}` : `${n >= 0 ? "+" : "-"}\\frac{${Math.abs(n)}}{3}`;
    };
    if (askS) {
      const S = qs.reduce((a, q) => a + sign(q) * (quarkS[q.f] ?? 0), 0);
      const terms = qs
        .map((q) => frac(sign(q) * (quarkS[q.f] ?? 0)))
        .join(" ")
        .replace(/^\+/, "");
      return ask(
        t(`What is the strangeness of ${en}, with quark content $${tex}$?`, `夸克组成为 $${tex}$ 的${zh}的奇异数是多少？`),
        S,
        "",
        [slip(-S, t("A strange quark has $S = -1$ and an anti-strange quark $+1$.", "奇异夸克的 $S = -1$，反奇异夸克为 $+1$。"))],
        t(
          `Add each quark's strangeness, reversed for antiquarks:

$$S = ${terms} = ${S}.$$

**Check.** ${S === 0 ? "No net strange quarks" : `There ${Math.abs(S) === 1 ? "is one" : `are ${Math.abs(S)}`} ${S < 0 ? "strange quark" : "anti-strange quark"}${Math.abs(S) > 1 ? "s" : ""}`}. ✓`,
          `把各夸克的奇异数相加，反夸克变号：

$$S = ${terms} = ${S}.$$

**检验。** ${S === 0 ? "净奇异夸克数为零" : `有 ${Math.abs(S)} 个${S < 0 ? "奇异夸克" : "反奇异夸克"}`}。✓`,
        ),
      );
    }
    const Qc = Math.round(qs.reduce((a, q) => a + sign(q) * (quarkCharge[q.f] ?? 0), 0) * 3) / 3 + 0;
    const noFlip = Math.round(qs.reduce((a, q) => a + (quarkCharge[q.f] ?? 0), 0) * 3) / 3;
    const dPlus = Math.round(qs.reduce((a, q) => a + sign(q) * Math.abs(quarkCharge[q.f] ?? 0), 0) * 3) / 3;
    const terms = qs
      .map((q) => frac(sign(q) * (quarkCharge[q.f] ?? 0)))
      .join(" ")
      .replace(/^\+/, "");
    return ask(
      t(
        `What is the charge, in units of $e$, of ${en}, with quark content $${tex}$?`,
        `夸克组成为 $${tex}$ 的${zh}的电荷是多少（以 $e$ 为单位）？`,
      ),
      Qc,
      "",
      [
        ...(noFlip !== Qc ? [slip(noFlip, t("An antiquark has the opposite charge to its quark.", "反夸克的电荷与对应夸克相反。"))] : []),
        ...(dPlus !== Qc && dPlus !== noFlip
          ? [slip(dPlus, t("d and s quarks have charge $-\\frac{1}{3}$.", "d 夸克和 s 夸克的电荷为 $-\\frac{1}{3}$。"))]
          : []),
      ],
      t(
        `Add the charges, reversing them for antiquarks:

$$Q = ${terms} = ${Qc}\\,e.$$

**Check.** A whole number, as for every observed hadron. ✓`,
        `把电荷相加，反夸克变号：

$$Q = ${terms} = ${Qc}\\,e.$$

**检验。** 是整数，与所有观察到的强子一样。✓`,
      ),
    );
  },
};

const modelFacts: readonly Fact[] = [
  fact(
    ["What is the quark content of the neutron?", "中子的夸克组成是什么？"],
    ["udd", "udd"],
    [
      ["uud", "uud"],
      ["uds", "uds"],
      ["ddd", "ddd"],
    ],
    [
      "$\\frac{2}{3} - \\frac{1}{3} - \\frac{1}{3} = 0$: neutral, with baryon number 1.",
      "$\\frac{2}{3} - \\frac{1}{3} - \\frac{1}{3} = 0$：中性，重子数为 1。",
    ],
  ),
  fact(
    ["At the level of quarks, what happens in β⁻ decay?", "在夸克层次上，β⁻ 衰变中发生了什么？"],
    [
      "A d quark turns into a u quark, emitting a W⁻ that becomes an electron and an antineutrino",
      "一个 d 夸克变成 u 夸克，放出的 W⁻ 再变成电子和反中微子",
    ],
    [
      ["A u quark turns into a d quark", "一个 u 夸克变成 d 夸克"],
      ["A quark escapes from the neutron", "一个夸克逃出中子"],
      ["A gluon turns into an electron", "一个胶子变成电子"],
    ],
    ["udd becomes uud: the neutron becomes a proton.", "udd 变成 uud：中子变成质子。"],
  ),
  fact(
    ["Which particle carries the strong force between quarks?", "哪种粒子传递夸克之间的强力？"],
    ["The gluon", "胶子"],
    [
      ["The photon", "光子"],
      ["The W boson", "W 玻色子"],
      ["The pion", "π 介子"],
    ],
    [
      "There are eight gluons; they carry colour charge themselves, unlike the neutral photon.",
      "胶子有八种；与中性的光子不同，它们自身带有色荷。",
    ],
  ),
  fact(
    ["Why has no one ever seen a free quark?", "为什么从未有人看到过自由夸克？"],
    [
      "Confinement: the force between quarks does not weaken with distance, and pulling them apart makes new quark–antiquark pairs",
      "禁闭：夸克之间的力不随距离减弱，把它们拉开会产生新的夸克–反夸克对",
    ],
    [
      ["Quarks are too small to detect", "夸克太小，无法探测"],
      ["Quarks decay instantly", "夸克立即衰变"],
      ["Quarks have no charge", "夸克不带电"],
    ],
    [
      "Only colour-neutral combinations, three quarks or a quark–antiquark pair, can exist on their own.",
      "只有色中性的组合，即三个夸克或一对夸克–反夸克，才能单独存在。",
    ],
  ),
  fact(
    ["What is colour charge?", "什么是色荷？"],
    [
      "The charge of the strong force, in three kinds (red, green, blue) that combine to neutral",
      "强力的荷，有三种（红、绿、蓝），合在一起为中性",
    ],
    [
      ["The colour of light a quark emits", "夸克发出的光的颜色"],
      ["Another name for electric charge", "电荷的另一个名称"],
      ["The mass of a quark", "夸克的质量"],
    ],
    [
      "Colour also explains how the Δ⁺⁺ (uuu) and Ω⁻ (sss) can exist despite the Pauli principle: the three quarks differ in colour.",
      "色荷也解释了 Δ⁺⁺（uuu）和 Ω⁻（sss）为何不违反泡利原理：三个夸克的颜色不同。",
    ],
  ),
  fact(
    ["What does the Higgs field do in the Standard Model?", "希格斯场在标准模型中起什么作用？"],
    ["Gives mass to the W and Z bosons and to the quarks and leptons", "使 W 和 Z 玻色子以及夸克和轻子获得质量"],
    [
      ["Carries the strong force", "传递强力"],
      ["Holds electrons in atoms", "把电子束缚在原子中"],
      ["Causes gravity", "产生引力"],
    ],
    [
      "Its particle, the Higgs boson of 125 GeV, was found at CERN in 2012.",
      "它的粒子，即 125 GeV 的希格斯玻色子，2012 年在 CERN 被发现。",
    ],
  ),
  fact(
    ["How many flavours of quark are there?", "夸克有几种味？"],
    ["Six: up, down, strange, charm, bottom, top", "六种：上、下、奇、粲、底、顶"],
    [
      ["Three", "三种"],
      ["Two", "两种"],
      ["Eight", "八种"],
    ],
    ["They come in three generations of two, matching the three generations of leptons.", "它们分为三代，每代两种，与轻子的三代相对应。"],
  ),
  fact(
    ["Which force is not described by the Standard Model?", "哪种力不在标准模型的描述之中？"],
    ["Gravity", "引力"],
    [
      ["The weak force", "弱力"],
      ["The electromagnetic force", "电磁力"],
      ["The strong force", "强力"],
    ],
    [
      "No quantum theory of gravity has been confirmed; its hypothetical carrier, the graviton, has never been observed.",
      "还没有得到证实的引力量子理论；假想的引力子从未被观测到。",
    ],
  ),
  fact(
    ["What is the quark content of the π⁻ meson?", "π⁻ 介子的夸克组成是什么？"],
    ["$\\mathrm{d}\\bar{\\mathrm{u}}$", "$\\mathrm{d}\\bar{\\mathrm{u}}$"],
    [
      ["$\\mathrm{u}\\bar{\\mathrm{d}}$", "$\\mathrm{u}\\bar{\\mathrm{d}}$"],
      ["$\\mathrm{udd}$", "$\\mathrm{udd}$"],
      ["$\\mathrm{d}\\bar{\\mathrm{d}}$", "$\\mathrm{d}\\bar{\\mathrm{d}}$"],
    ],
    [
      "$-\\frac{1}{3} - \\frac{2}{3} = -1$; it is the antiparticle of the π⁺ ($\\mathrm{u}\\bar{\\mathrm{d}}$).",
      "$-\\frac{1}{3} - \\frac{2}{3} = -1$；它是 π⁺（$\\mathrm{u}\\bar{\\mathrm{d}}$）的反粒子。",
    ],
  ),
  fact(
    ["Which force carrier has no mass?", "哪种力的传递者没有质量？"],
    ["The photon", "光子"],
    [
      ["The W boson", "W 玻色子"],
      ["The Z boson", "Z 玻色子"],
      ["The Higgs boson", "希格斯玻色子"],
    ],
    [
      "A massless carrier gives a force of unlimited range, like electromagnetism; the massive W and Z make the weak force short-ranged.",
      "无质量的传递者产生无限力程的力，如电磁力；有质量的 W 和 Z 使弱力的力程很短。",
    ],
  ),
];

const standardModel: KnowledgePointDef = {
  id: "quarks-leptons-and-force-carriers",
  title: t("Quarks, leptons and force carriers", "夸克、轻子与力的传递者"),
  explanation: t(
    `The **Standard Model** describes all known matter with twelve fermions in three generations:

| | first | second | third |
| :-- | :-: | :-: | :-: |
| quarks | u, d | c, s | t, b |
| leptons | e, $\\nu_e$ | μ, $\\nu_\\mu$ | τ, $\\nu_\\tau$ |

and the forces with bosons: the **photon** (electromagnetic), eight **gluons** (strong, acting on **colour** charge), the **W⁺, W⁻, Z⁰** (weak, the only force that changes flavour), and the **Higgs boson**, whose field gives mass to the others. Quarks are **confined**: only colourless combinations, qqq and q$\\bar{\\mathrm{q}}$, are seen. In β⁻ decay a d quark becomes a u by emitting a W⁻.

Ordinary matter needs only the first generation. Gravity lies outside the model.

> **Watch out.** Hadrons are not fundamental; quarks and leptons, as far as anyone can tell, are.`,
    `**标准模型**用分为三代的十二种费米子描述所有已知物质：

| | 第一代 | 第二代 | 第三代 |
| :-- | :-: | :-: | :-: |
| 夸克 | u, d | c, s | t, b |
| 轻子 | e, $\\nu_e$ | μ, $\\nu_\\mu$ | τ, $\\nu_\\tau$ |

并用玻色子描述相互作用：**光子**（电磁）、八种**胶子**（强，作用于**色**荷）、**W⁺、W⁻、Z⁰**（弱，唯一能改变味的力），以及**希格斯玻色子**，它的场使其他粒子获得质量。夸克是**禁闭**的：只能看到无色的组合 qqq 和 q$\\bar{\\mathrm{q}}$。β⁻ 衰变中 d 夸克放出 W⁻ 变成 u 夸克。

普通物质只需要第一代。引力不在这个模型之内。

> **注意。** 强子不是基本粒子；就目前所知，夸克和轻子是。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(modelFacts),
      t(
        "Six quarks and six leptons; photon, gluons, W and Z carry the forces; the Higgs gives mass.",
        "六种夸克和六种轻子；光子、胶子、W 和 Z 传递相互作用；希格斯赋予质量。",
      ),
    );
  },
};

/** carriers are exchanged particles by name with rest energy in MeV (asking the range), or ranges in fm (asking the mass). */
const carriers2: readonly (readonly ["R", string, string, number] | readonly ["m", string, string, number])[] = [
  ["R", "a pion", "π 介子", 139.6],
  ["m", "the nuclear force", "核力", 1.4],
  ["R", "a W boson", "W 玻色子", 80400],
  ["R", "a kaon", "K 介子", 493.7],
  ["m", "a force of range", "力程为", 2],
  ["R", "a ρ meson", "ρ 介子", 775],
  ["R", "a Z boson", "Z 玻色子", 91190],
  ["m", "a force of range", "力程为", 0.5],
  ["R", "an η meson", "η 介子", 547.9],
  ["m", "the weak force", "弱力", 0.0025],
  ["R", "an ω meson", "ω 介子", 782.7],
  ["m", "a force of range", "力程为", 0.25],
];
const hbarC = 197.3;

const forceRange: KnowledgePointDef = {
  id: "range-of-a-force-from-its-carrier",
  title: t("The range of a force from its carrier's mass", "由传递粒子的质量求力程"),
  explanation: t(
    `A force is carried by exchanging a particle. Making a carrier of rest energy $mc^{2}$ out of nothing borrows that energy, and the uncertainty principle allows it only for a time $\\Delta t \\approx \\frac{\\hbar}{mc^{2}}$, in which it can travel at most $c\\Delta t$. So the **range** of the force is about

$$R \\approx \\frac{\\hbar}{mc} = \\frac{\\hbar c}{mc^{2}},\\qquad \\hbar c = 197.3\\ \\mathrm{MeV \\cdot fm}.$$

Yukawa (1935) used the nuclear force's range of about 1.4 fm to predict a carrier of about 140 MeV: the pion, found in 1947. The W and Z, near 80 to 90 GeV, make the weak force's range about $10^{-3}\\ \\mathrm{fm}$, and the massless photon gives electromagnetism unlimited range.

> **Watch out.** Heavier carrier, **shorter** range.`,
    `力是通过交换粒子传递的。凭空产生静能为 $mc^{2}$ 的传递粒子要借用这份能量，不确定性原理只允许它存在约 $\\Delta t \\approx \\frac{\\hbar}{mc^{2}}$ 的时间，其间它最多走 $c\\Delta t$。所以力的**力程**约为

$$R \\approx \\frac{\\hbar}{mc} = \\frac{\\hbar c}{mc^{2}},\\qquad \\hbar c = 197.3\\ \\mathrm{MeV \\cdot fm}.$$

汤川秀树（1935 年）用核力约 1.4 fm 的力程预言了约 140 MeV 的传递粒子：π 介子，1947 年被发现。W 和 Z 约 80 到 90 GeV，使弱力的力程约为 $10^{-3}\\ \\mathrm{fm}$；无质量的光子使电磁力的力程无限。

> **注意。** 传递粒子越重，力程越**短**。`,
  ),
  generate(rng) {
    const f = rng.cycle(carriers2);
    const note = t(" (Take $\\hbar c = 197.3\\ \\mathrm{MeV \\cdot fm}$.)", "（取 $\\hbar c = 197.3\\ \\mathrm{MeV \\cdot fm}$。）");
    if (f[0] === "R") {
      const [, en, zh, mc2] = f;
      const R = hbarC / mc2;
      return ask(
        t(
          `Estimate the range of a force carried by ${en}, of rest energy $${s(mc2, 4)}\\ \\mathrm{MeV}$.${note.en}`,
          `估算由静能为 $${s(mc2, 4)}\\ \\mathrm{MeV}$ 的${zh}传递的力的力程。${note["zh-CN"]}`,
        ),
        R,
        "fm",
        [
          slip(R * 2 * Math.PI, t("Use $\\hbar c$, not $hc$.", "要用 $\\hbar c$，不是 $hc$。")),
          slip(
            mc2 / hbarC,
            t("$R = \\frac{\\hbar c}{mc^{2}}$: the mass goes underneath.", "$R = \\frac{\\hbar c}{mc^{2}}$：质量在分母上。"),
          ),
        ],
        t(
          `$$R \\approx \\frac{\\hbar c}{mc^{2}} = \\frac{197.3\\ \\mathrm{MeV \\cdot fm}}{${s(mc2, 4)}\\ \\mathrm{MeV}} \\approx ${sq(R, "fm")}.$$

The carrier can exist only for $\\frac{\\hbar}{mc^{2}}$ and cannot go farther than light would in that time.

**Check.** ${mc2 > 10000 ? "A very heavy carrier: a range far smaller than a proton, as for the weak force." : "A few hundred MeV gives about a femtometre: the size of nuclei."} ✓`,
          `$$R \\approx \\frac{\\hbar c}{mc^{2}} = \\frac{197.3\\ \\mathrm{MeV \\cdot fm}}{${s(mc2, 4)}\\ \\mathrm{MeV}} \\approx ${sq(R, "fm")}.$$

传递粒子只能存在 $\\frac{\\hbar}{mc^{2}}$ 的时间，走不出光在这段时间里走的距离。

**检验。** ${mc2 > 10000 ? "极重的传递粒子：力程远小于质子，正如弱力。" : "几百 MeV 对应约一飞米：正是原子核的大小。"}✓`,
        ),
      );
    }
    const [, en, zh, R] = f;
    const mc2 = hbarC / R;
    const subject =
      en === "a force of range"
        ? t(`a force of range $${R}\\ \\mathrm{fm}$`, `力程为 $${R}\\ \\mathrm{fm}$ 的力`)
        : t(`${en}, whose range is about $${R}\\ \\mathrm{fm}$`, `力程约为 $${R}\\ \\mathrm{fm}$ 的${zh}`);
    return ask(
      t(
        `Estimate the rest energy of the particle that carries ${subject.en}.${note.en}`,
        `估算传递${subject["zh-CN"]}的粒子的静能。${note["zh-CN"]}`,
      ),
      mc2,
      "MeV",
      [
        slip(mc2 * 2 * Math.PI, t("Use $\\hbar c$, not $hc$.", "要用 $\\hbar c$，不是 $hc$。")),
        slip(R / hbarC, t("$mc^{2} = \\frac{\\hbar c}{R}$: the range goes underneath.", "$mc^{2} = \\frac{\\hbar c}{R}$：力程在分母上。")),
      ],
      t(
        `From $R \\approx \\frac{\\hbar c}{mc^{2}}$,

$$mc^{2} \\approx \\frac{\\hbar c}{R} = \\frac{197.3\\ \\mathrm{MeV \\cdot fm}}{${R}\\ \\mathrm{fm}} \\approx ${sq(mc2, "MeV")}.$$

**Check.** ${R > 1 ? "About the mass of a pion: Yukawa's prediction." : R < 0.01 ? "Tens of GeV: the W and Z." : "Heavier than a pion, like the ρ and ω mesons that carry the short-range part of the nuclear force."} ✓`,
        `由 $R \\approx \\frac{\\hbar c}{mc^{2}}$，

$$mc^{2} \\approx \\frac{\\hbar c}{R} = \\frac{197.3\\ \\mathrm{MeV \\cdot fm}}{${R}\\ \\mathrm{fm}} \\approx ${sq(mc2, "MeV")}.$$

**检验。** ${R > 1 ? "约为 π 介子的质量：正是汤川的预言。" : R < 0.01 ? "几十 GeV：即 W 和 Z。" : "比 π 介子重，如传递核力短程部分的 ρ 和 ω 介子。"}✓`,
      ),
    );
  },
};

/** quarks teaches quark content and charges, the Standard Model and the ranges of forces. */
export const quarks: TopicDef = {
  id: "quarks-and-the-standard-model",
  title: t("Quarks and the Standard Model", "夸克与标准模型"),
  summary: t(
    "Find the charge and strangeness of hadrons from their quarks, describe the Standard Model's quarks, leptons and force carriers, and estimate a force's range from its carrier's mass, R ≈ ħc/mc².",
    "由夸克组成求强子的电荷和奇异数，描述标准模型中的夸克、轻子和力的传递者，并由传递粒子的质量估算力程 R ≈ ħc/mc²。",
  ),
  strand: "modern",
  prerequisites: ["particles-and-conservation-laws"],
  encompasses: [],
  intro: t(
    `In 1964 Gell-Mann and Zweig proposed that the hundreds of hadrons were all built from three smaller pieces with charges of a third and two-thirds of an electron's. No one had ever seen such a charge.

Electrons fired into protons soon showed small hard points inside, and the quark model grew into the Standard Model, the most precisely tested theory in science.

In this lesson we build hadrons from quarks, meet the particles that carry the forces, and see how a carrier's mass sets a force's range.`,
    `1964 年，盖尔曼和茨威格提出，几百种强子都是由三种更小的组分构成的，它们的电荷是电子电荷的三分之一和三分之二。从没有人见过这样的电荷。

不久，射入质子的电子显示出其中有小而硬的点，夸克模型发展成标准模型，成为科学中检验得最精确的理论。

这节课用夸克构建强子，认识传递力的粒子，并看清传递粒子的质量如何决定力程。`,
  ),
  knowledgePoints: [quarkCharges, standardModel, forceRange],
};

// ---------------------------------------------------------------- Hubble's law

/** cKm is the speed of light in km/s and H0 the Hubble constant in km/s/Mpc. */
const cKm = 3e5;
const H0 = 70;

/** shiftCases are a spectral line (names and rest wavelength in nm) with an observed wavelength (asking the speed), or with a speed in km/s (asking the observed wavelength). */
const shiftCases: readonly (readonly ["v" | "l", string, string, number, number])[] = [
  ["v", "hydrogen-alpha", "氢 α", 656.3, 662.8],
  ["l", "hydrogen-alpha", "氢 α", 656.3, 15000],
  ["v", "calcium K", "钙 K", 393.4, 401.2],
  ["l", "calcium K", "钙 K", 393.4, 6000],
  ["v", "hydrogen-beta", "氢 β", 486.1, 489.5],
  ["l", "hydrogen-beta", "氢 β", 486.1, 22000],
  ["v", "calcium H", "钙 H", 396.8, 410.1],
  ["l", "calcium H", "钙 H", 396.8, 1200],
  ["v", "sodium D", "钠 D", 589.0, 592.4],
  ["l", "sodium D", "钠 D", 589.0, 9000],
  ["v", "hydrogen-alpha", "氢 α", 656.3, 671.5],
  ["l", "hydrogen-alpha", "氢 α", 656.3, 2500],
];

const redshift: KnowledgePointDef = {
  id: "redshift-and-recession-speed",
  title: t("Redshift and recession speed", "红移与退行速度"),
  explanation: t(
    `Light from a receding galaxy reaches us stretched to longer wavelengths: a **redshift**

$$z = \\frac{\\lambda_{\\text{obs}} - \\lambda_{\\text{rest}}}{\\lambda_{\\text{rest}}} = \\frac{\\Delta\\lambda}{\\lambda}.$$

For speeds much less than light the Doppler formula gives simply

$$v \\approx cz,\\qquad c = 3.0 \\times 10^{5}\\ \\mathrm{km/s},$$

so a line shifted by 1% means a recession speed of $3000\\ \\mathrm{km/s}$. Astronomers recognize the lines by their pattern, hydrogen and calcium above all, and so know $\\lambda_{\\text{rest}}$. For $z$ near 1 or more the relativistic formula is needed.

> **Watch out.** $z$ uses the **rest** wavelength in the denominator, and is positive for a galaxy moving away.`,
    `远离我们的星系发出的光到达时被拉伸到更长的波长：这就是**红移**

$$z = \\frac{\\lambda_{\\text{观}} - \\lambda_{\\text{静}}}{\\lambda_{\\text{静}}} = \\frac{\\Delta\\lambda}{\\lambda}.$$

速度远小于光速时，多普勒公式简单地给出

$$v \\approx cz,\\qquad c = 3.0 \\times 10^{5}\\ \\mathrm{km/s},$$

所以谱线移动 1% 意味着退行速度为 $3000\\ \\mathrm{km/s}$。天文学家根据谱线的图样（首先是氢和钙）认出谱线，从而知道 $\\lambda_{\\text{静}}$。$z$ 接近或超过 1 时需要相对论公式。

> **注意。** $z$ 的分母是**静止**波长；星系远离时 $z$ 为正。`,
  ),
  generate(rng) {
    const [kind, en, zh, l0, x] = rng.cycle(shiftCases);
    const cNote = t(" (Take $c = 3.0 \\times 10^{5}\\ \\mathrm{km/s}$.)", "（取 $c = 3.0 \\times 10^{5}\\ \\mathrm{km/s}$。）");
    if (kind === "v") {
      const z = (x - l0) / l0;
      const v = cKm * z;
      return ask(
        t(
          `The ${en} line, at $${l0}\\ \\mathrm{nm}$ in the laboratory, appears at $${x}\\ \\mathrm{nm}$ in a galaxy's spectrum. How fast is the galaxy receding?${cNote.en}`,
          `实验室中位于 $${l0}\\ \\mathrm{nm}$ 的${zh}谱线，在某星系的光谱中出现在 $${x}\\ \\mathrm{nm}$。这个星系的退行速度是多少？${cNote["zh-CN"]}`,
        ),
        v,
        "km/s",
        [
          slip((cKm * (x - l0)) / x, t("Divide by the rest wavelength, not the observed one.", "要除以静止波长，不是观测波长。")),
          slip(cKm * (x / l0), t("$z$ is the fractional **change** in wavelength.", "$z$ 是波长的相对**变化量**。")),
        ],
        t(
          `$$z = \\frac{${x} - ${l0}}{${l0}} \\approx ${s(z, 4)},\\qquad v \\approx cz = 3.0 \\times 10^{5} \\times ${s(z, 4)} \\approx ${sq(v, "km/s")}.$$

The line is shifted to the red, so the galaxy is moving away.

**Check.** $z$ is small, so $v \\approx cz$ holds well. ✓`,
          `$$z = \\frac{${x} - ${l0}}{${l0}} \\approx ${s(z, 4)},\\qquad v \\approx cz = 3.0 \\times 10^{5} \\times ${s(z, 4)} \\approx ${sq(v, "km/s")}.$$

谱线向红端移动，所以星系在远离。

**检验。** $z$ 很小，所以 $v \\approx cz$ 很好地成立。✓`,
        ),
      );
    }
    const z = x / cKm;
    const lo = l0 * (1 + z);
    return ask(
      t(
        `A galaxy recedes at $${x}\\ \\mathrm{km/s}$. At what wavelength will we observe its ${en} line, which is at $${l0}\\ \\mathrm{nm}$ in the laboratory?${cNote.en}`,
        `某星系以 $${x}\\ \\mathrm{km/s}$ 的速度退行。实验室中位于 $${l0}\\ \\mathrm{nm}$ 的${zh}谱线，我们将在什么波长观测到？${cNote["zh-CN"]}`,
      ),
      lo,
      "nm",
      [
        slip(l0 * (1 - z), t("A receding source is **red**shifted: the wavelength grows.", "退行的光源发生**红**移：波长变长。")),
        slip(l0 * z, t("That is the shift; add it to the rest wavelength.", "那是移动量；要加到静止波长上。")),
      ],
      t(
        `$z = \\frac{v}{c} = \\frac{${x}}{3.0 \\times 10^{5}} = ${s(z, 4)}$, and the wavelength stretches by the factor $1 + z$:

$$\\lambda_{\\text{obs}} = \\lambda_{\\text{rest}}(1 + z) = ${l0} \\times ${s(1 + z, 5)} \\approx ${sq(lo, "nm", 4)}.$$

**Check.** Longer than $${l0}\\ \\mathrm{nm}$, shifted towards the red. ✓`,
        `$z = \\frac{v}{c} = \\frac{${x}}{3.0 \\times 10^{5}} = ${s(z, 4)}$，波长拉长为原来的 $1 + z$ 倍：

$$\\lambda_{\\text{观}} = \\lambda_{\\text{静}}(1 + z) = ${l0} \\times ${s(1 + z, 5)} \\approx ${sq(lo, "nm", 4)}.$$

**检验。** 比 $${l0}\\ \\mathrm{nm}$ 长，向红端移动。✓`,
      ),
    );
  },
};

const hubbleFigure = fig(
  graph({ xMax: 400, xStep: 50, yMin: 0, yMax: 30000, yStep: 5000, xName: "d (Mpc)", yName: "v (km/s)", xLabelEvery: 2, yLabelEvery: 2 }, [
    {
      kind: "line",
      points: [
        [0, 0],
        [400, 28000],
      ],
      accent: true,
    },
    ...(
      [
        [40, 3300],
        [75, 4900],
        [110, 8100],
        [150, 10200],
        [190, 13900],
        [230, 15500],
        [280, 20300],
        [320, 21600],
        [360, 25800],
      ] as const
    ).map(([x, y]): GraphMark => ({ kind: "point", at: [x, y] })),
  ]),
  "Recession speed v in km/s against distance d in Mpc for nine galaxies from 40 to 360 Mpc. The points scatter closely about a straight line through the origin reaching 28 000 km/s at 400 Mpc: slope about 70 km/s per Mpc.",
  "九个星系（40 到 360 Mpc）的退行速度 v（km/s）随距离 d（Mpc）的变化。各点紧密分布在一条过原点的直线两侧，直线在 400 Mpc 处达到 28 000 km/s：斜率约为每 Mpc 70 km/s。",
);

/** HubbleCase asks a distance from a speed, a speed from a distance, or the Hubble constant from both. */
type HubbleCase =
  | { readonly ask: "d"; readonly v: number }
  | { readonly ask: "v"; readonly d: number }
  | { readonly ask: "H"; readonly v: number; readonly d: number };
const hubbleCases: readonly HubbleCase[] = [
  { ask: "d", v: 7000 },
  { ask: "v", d: 16.5 },
  { ask: "H", v: 1340, d: 19 },
  { ask: "d", v: 21000 },
  { ask: "v", d: 100 },
  { ask: "H", v: 6900, d: 98 },
  { ask: "d", v: 1200 },
  { ask: "v", d: 250 },
  { ask: "H", v: 13800, d: 200 },
  { ask: "d", v: 15000 },
  { ask: "v", d: 3.6 },
  { ask: "H", v: 26500, d: 380 },
];

const hubble: KnowledgePointDef = {
  id: "hubbles-law",
  title: t("Hubble's law", "哈勃定律"),
  explanation: t(
    `In 1929 Hubble found that distant galaxies recede with speeds proportional to their distances:

{{figure 0}}

$$v = H_0d,\\qquad H_0 \\approx 70\\ \\mathrm{km/s}\\ \\text{per Mpc},$$

with $1\\ \\mathrm{Mpc}$ (megaparsec) $= 3.09 \\times 10^{19}\\ \\mathrm{km}$, about 3.26 million light-years. The slope of the plot is $H_0$. This is what a **uniformly expanding** universe looks like from any galaxy: every distance grows by the same factor, so twice as far means twice as fast. Measuring a redshift then gives a distance, $d = \\frac{v}{H_0}$.

> **Watch out.** Galaxies are not flying through space from a centre; space itself is stretching, and every observer sees the same law.`,
    `1929 年，哈勃发现遥远星系的退行速度与距离成正比：

{{figure 0}}

$$v = H_0d,\\qquad H_0 \\approx 70\\ \\mathrm{km/s}\\ \\text{每 Mpc},$$

其中 $1\\ \\mathrm{Mpc}$（百万秒差距）$= 3.09 \\times 10^{19}\\ \\mathrm{km}$，约 326 万光年。图线的斜率就是 $H_0$。这正是从任何一个星系看**均匀膨胀**的宇宙的样子：所有距离按相同比例增大，所以远一倍就快一倍。于是测出红移就能求出距离，$d = \\frac{v}{H_0}$。

> **注意。** 星系并不是从一个中心向外飞过空间；是空间本身在伸展，每个观测者看到的都是同一定律。`,
  ),
  figures: [hubbleFigure],
  generate(rng) {
    const f = rng.cycle(hubbleCases);
    const hNote = t(" (Take $H_0 = 70\\ \\mathrm{km/s}$ per Mpc.)", "（取 $H_0 = 70\\ \\mathrm{km/s}$ 每 Mpc。）");
    if (f.ask === "d") {
      const d = f.v / H0;
      return ask(
        t(
          `A galaxy recedes at $${f.v}\\ \\mathrm{km/s}$. How far away is it, in megaparsecs?${hNote.en}`,
          `某星系以 $${f.v}\\ \\mathrm{km/s}$ 的速度退行。它有多远（以百万秒差距计）？${hNote["zh-CN"]}`,
        ),
        d,
        "",
        [
          slip(f.v * H0, t("$d = \\frac{v}{H_0}$: divide by $H_0$.", "$d = \\frac{v}{H_0}$：要除以 $H_0$。")),
          slip(H0 / f.v, t("$d = \\frac{v}{H_0}$, speed over the constant.", "$d = \\frac{v}{H_0}$，速度除以常数。")),
        ],
        t(
          `$$d = \\frac{v}{H_0} = \\frac{${f.v}\\ \\mathrm{km/s}}{70\\ \\mathrm{km/s\\ per\\ Mpc}} \\approx ${s(d)}\\ \\mathrm{Mpc}.$$

**Check.** Each 70 km/s of recession means one more megaparsec. ✓`,
          `$$d = \\frac{v}{H_0} = \\frac{${f.v}\\ \\mathrm{km/s}}{70\\ \\mathrm{km/s}\\ \\text{每}\\ \\mathrm{Mpc}} \\approx ${s(d)}\\ \\mathrm{Mpc}.$$

**检验。** 退行速度每多 70 km/s，距离就多一个百万秒差距。✓`,
        ),
      );
    }
    if (f.ask === "v") {
      const v = H0 * f.d;
      return ask(
        t(
          `According to Hubble's law, how fast does a galaxy $${f.d}\\ \\mathrm{Mpc}$ away recede?${hNote.en}`,
          `按哈勃定律，$${f.d}\\ \\mathrm{Mpc}$ 远的星系以多大速度退行？${hNote["zh-CN"]}`,
        ),
        v,
        "km/s",
        [
          slip(f.d / H0, t("$v = H_0d$: multiply.", "$v = H_0d$：要相乘。")),
          slip(
            H0 * f.d * 3.09e19,
            t("$H_0$ is already per megaparsec; no conversion is needed.", "$H_0$ 已经是每百万秒差距；不需要换算。"),
          ),
        ],
        t(
          `$$v = H_0d = 70 \\times ${f.d} \\approx ${sq(v, "km/s")}.$$

**Check.** ${f.d < 10 ? "So near a galaxy has a small Hubble speed, and its own motion can even make it approach us, as Andromeda does." : "Far galaxies recede at thousands of km/s, a small fraction of the speed of light."} ✓`,
          `$$v = H_0d = 70 \\times ${f.d} \\approx ${sq(v, "km/s")}.$$

**检验。** ${f.d < 10 ? "这么近的星系哈勃速度很小，自身运动甚至能使它靠近我们，仙女座星系就是如此。" : "遥远的星系以每秒数千千米退行，只是光速的一小部分。"}✓`,
        ),
      );
    }
    const H = f.v / f.d;
    return ask(
      t(
        `A galaxy $${f.d}\\ \\mathrm{Mpc}$ away recedes at $${f.v}\\ \\mathrm{km/s}$. What value of the Hubble constant does it give, in km/s per Mpc?`,
        `距离为 $${f.d}\\ \\mathrm{Mpc}$ 的星系以 $${f.v}\\ \\mathrm{km/s}$ 的速度退行。它给出的哈勃常数是多少（以 km/s 每 Mpc 计）？`,
      ),
      H,
      "",
      [
        slip(f.d / f.v, t("$H_0 = \\frac{v}{d}$: speed over distance.", "$H_0 = \\frac{v}{d}$：速度除以距离。")),
        slip(f.v * f.d, t("$H_0 = \\frac{v}{d}$: divide, do not multiply.", "$H_0 = \\frac{v}{d}$：要相除，不是相乘。")),
      ],
      t(
        `$$H_0 = \\frac{v}{d} = \\frac{${f.v}}{${f.d}} \\approx ${s(H)}\\ \\mathrm{km/s\\ per\\ Mpc}.$$

**Check.** Close to the accepted 67 to 73; one galaxy's own motion adds scatter. ✓`,
        `$$H_0 = \\frac{v}{d} = \\frac{${f.v}}{${f.d}} \\approx ${s(H)}\\ \\mathrm{km/s}\\ \\text{每}\\ \\mathrm{Mpc}.$$

**检验。** 接近公认的 67 到 73；单个星系的自身运动会带来离散。✓`,
      ),
    );
  },
};

/** Mpc is a megaparsec in km and Gyr a billion years in s. */
const MpcKm = 3.09e19;
const GyrS = 3.156e16;
/** ageCases are a Hubble constant (asking the age) or an age in billions of years (asking the Hubble constant). */
const ageCases: readonly (readonly ["t" | "H", number])[] = [
  ["t", 70],
  ["H", 13.8],
  ["t", 50],
  ["t", 67.4],
  ["H", 10],
  ["t", 73],
  ["H", 12],
  ["t", 100],
  ["H", 15],
  ["t", 60],
  ["H", 20],
  ["t", 80],
];

const age: KnowledgePointDef = {
  id: "age-of-the-universe",
  title: t("The age of the universe", "宇宙的年龄"),
  explanation: t(
    `Run Hubble's law backwards. A galaxy at distance $d$ moving at $v = H_0d$ would have been on top of us a time

$$t \\approx \\frac{d}{v} = \\frac{1}{H_0}$$

ago, the same for every galaxy. This **Hubble time** estimates the age of the universe. With $H_0$ in km/s per Mpc, turn the megaparsec into kilometres ($1\\ \\mathrm{Mpc} = 3.09 \\times 10^{19}\\ \\mathrm{km}$) so the units cancel to seconds, then divide by $3.156 \\times 10^{16}\\ \\mathrm{s}$ per billion years. $H_0 = 70$ gives about 14 billion years, close to the 13.8 billion from detailed models (the expansion has not been steady, but slowing and speeding roughly cancel).

> **Watch out.** A larger $H_0$ means a **younger** universe.`,
    `把哈勃定律倒过来推。距离为 $d$、速度为 $v = H_0d$ 的星系，在

$$t \\approx \\frac{d}{v} = \\frac{1}{H_0}$$

之前应当与我们重合，对每个星系都一样。这个**哈勃时间**是宇宙年龄的估计。$H_0$ 以 km/s 每 Mpc 为单位时，要把百万秒差距化为千米（$1\\ \\mathrm{Mpc} = 3.09 \\times 10^{19}\\ \\mathrm{km}$），使单位约成秒，再除以每十亿年的 $3.156 \\times 10^{16}\\ \\mathrm{s}$。$H_0 = 70$ 给出约 140 亿年，接近详细模型给出的 138 亿年（膨胀并不匀速，但先减速后加速大致相互抵消）。

> **注意。** $H_0$ 越大，宇宙越**年轻**。`,
  ),
  generate(rng) {
    const [kind, x] = rng.cycle(ageCases);
    const note = t(
      " (Take $1\\ \\mathrm{Mpc} = 3.09 \\times 10^{19}\\ \\mathrm{km}$ and one billion years $= 3.156 \\times 10^{16}\\ \\mathrm{s}$.)",
      "（取 $1\\ \\mathrm{Mpc} = 3.09 \\times 10^{19}\\ \\mathrm{km}$，十亿年 $= 3.156 \\times 10^{16}\\ \\mathrm{s}$。）",
    );
    if (kind === "t") {
      const ts = MpcKm / x;
      const tG = ts / GyrS;
      return ask(
        t(
          `Estimate the age of the universe as $\\frac{1}{H_0}$ if $H_0 = ${x}\\ \\mathrm{km/s}$ per Mpc. Give it in billions of years.${note.en}`,
          `若 $H_0 = ${x}\\ \\mathrm{km/s}$ 每 Mpc，以 $\\frac{1}{H_0}$ 估算宇宙年龄，以十亿年为单位。${note["zh-CN"]}`,
        ),
        tG,
        "",
        [
          slip(ts, t("Convert the seconds to billions of years.", "要把秒化为十亿年。")),
          slip(
            tG * 1000,
            t(
              "Divide by $3.156 \\times 10^{16}\\ \\mathrm{s}$ per billion years, not per million.",
              "要除以每十亿年的 $3.156 \\times 10^{16}\\ \\mathrm{s}$，不是每百万年。",
            ),
          ),
        ],
        t(
          `$H_0 = \\frac{${x}\\ \\mathrm{km/s}}{3.09 \\times 10^{19}\\ \\mathrm{km}} = ${s(x / MpcKm)}\\ \\mathrm{s^{-1}}$, so

$$t \\approx \\frac{1}{H_0} = ${s(ts)}\\ \\mathrm{s} = \\frac{${s(ts)}}{3.156 \\times 10^{16}} \\approx ${s(tG)}\\ \\text{billion years}.$$

**Check.** $\\frac{978}{H_0}$ billion years: ${x > 70 ? "a larger constant, a younger universe" : x < 70 ? "a smaller constant, an older universe" : "close to the accepted 13.8 billion years"}. ✓`,
          `$H_0 = \\frac{${x}\\ \\mathrm{km/s}}{3.09 \\times 10^{19}\\ \\mathrm{km}} = ${s(x / MpcKm)}\\ \\mathrm{s^{-1}}$，所以

$$t \\approx \\frac{1}{H_0} = ${s(ts)}\\ \\mathrm{s} = \\frac{${s(ts)}}{3.156 \\times 10^{16}} \\approx ${s(tG)}\\ \\text{十亿年}.$$

**检验。** $\\frac{978}{H_0}$ 十亿年：${x > 70 ? "常数越大，宇宙越年轻" : x < 70 ? "常数越小，宇宙越老" : "接近公认的 138 亿年"}。✓`,
        ),
      );
    }
    const H = MpcKm / (x * GyrS);
    return ask(
      t(
        `If the universe's age were exactly $\\frac{1}{H_0} = ${x}$ billion years, what would $H_0$ be, in km/s per Mpc?${note.en}`,
        `若宇宙年龄恰为 $\\frac{1}{H_0} = ${x}$ 十亿年，$H_0$ 是多少（以 km/s 每 Mpc 计）？${note["zh-CN"]}`,
      ),
      H,
      "",
      [
        slip(
          1 / (x * GyrS),
          t(
            "Turn $\\mathrm{s^{-1}}$ into km/s per Mpc by multiplying by $3.09 \\times 10^{19}$.",
            "把 $\\mathrm{s^{-1}}$ 乘以 $3.09 \\times 10^{19}$ 化为 km/s 每 Mpc。",
          ),
        ),
        slip(
          H * 1000,
          t("Use $3.156 \\times 10^{16}\\ \\mathrm{s}$ per billion years.", "每十亿年用 $3.156 \\times 10^{16}\\ \\mathrm{s}$。"),
        ),
      ],
      t(
        `$t = ${x} \\times 3.156 \\times 10^{16} = ${s(x * GyrS)}\\ \\mathrm{s}$, so $H_0 = \\frac{1}{t} = ${s(1 / (x * GyrS))}\\ \\mathrm{s^{-1}}$. Multiplying by $3.09 \\times 10^{19}\\ \\mathrm{km}$ per Mpc:

$$H_0 \\approx ${s(H)}\\ \\mathrm{km/s\\ per\\ Mpc}.$$

**Check.** $H_0 \\approx \\frac{978}{t}$ with $t$ in billions of years. ✓`,
        `$t = ${x} \\times 3.156 \\times 10^{16} = ${s(x * GyrS)}\\ \\mathrm{s}$，所以 $H_0 = \\frac{1}{t} = ${s(1 / (x * GyrS))}\\ \\mathrm{s^{-1}}$。乘以每 Mpc 的 $3.09 \\times 10^{19}\\ \\mathrm{km}$：

$$H_0 \\approx ${s(H)}\\ \\mathrm{km/s}\\ \\text{每}\\ \\mathrm{Mpc}.$$

**检验。** $H_0 \\approx \\frac{978}{t}$，$t$ 以十亿年计。✓`,
      ),
    );
  },
};

/** expansion teaches redshift, Hubble's law and the age of the universe. */
export const expansion: TopicDef = {
  id: "hubbles-law-and-the-expanding-universe",
  title: t("Hubble's Law and the Expanding Universe", "哈勃定律与膨胀的宇宙"),
  summary: t(
    "Find recession speeds from redshifts, v ≈ cz, use Hubble's law v = H₀d for distances and speeds, and estimate the age of the universe as 1/H₀.",
    "由红移求退行速度 v ≈ cz，用哈勃定律 v = H₀d 求距离和速度，并以 1/H₀ 估算宇宙年龄。",
  ),
  strand: "modern",
  prerequisites: ["relativistic-doppler-effect"],
  encompasses: [],
  intro: t(
    `In the 1920s nearly every galaxy's light turned out to be shifted to the red, and the fainter, more distant galaxies were shifted more.

The universe is expanding. Run that expansion backwards and everything meets at one moment: the beginning of the universe as we know it.

In this lesson we turn redshifts into speeds and distances with Hubble's law, and estimate how long ago the expansion began.`,
    `20 世纪 20 年代人们发现，几乎每个星系的光都向红端移动，而且越暗、越远的星系移动得越多。

宇宙在膨胀。把这种膨胀倒推回去，一切都在同一时刻相遇：那就是我们所知的宇宙的开端。

这节课用哈勃定律把红移转化为速度和距离，并估算膨胀开始于多久以前。`,
  ),
  knowledgePoints: [redshift, hubble, age],
};

// ---------------------------------------------------------------- the cosmic microwave background

/** wien is Wien's constant in m·K. */
const wien = 2.9e-3;
/** planck gives a blackbody's spectral intensity at wavelength l in µm and temperature T, relative to its value at the 6000 K peak. */
const planckRel = (l: number, T: number) => {
  const peak = (lp: number) => lp ** -5 / (Math.exp(14388 / (lp * 6000)) - 1);
  return l ** -5 / (Math.exp(14388 / (l * T)) - 1) / peak(2898 / 6000);
};
const planckFigure = fig(
  graph({ xMax: 2.5, xStep: 0.25, yMin: 0, yMax: 1.1, yStep: 0.25, xName: "λ (µm)", yName: "I", xLabelEvery: 2, yLabelEvery: 100 }, [
    ...[6000, 5000, 4000].map(
      (T, i): GraphMark => ({
        kind: "line",
        points: Array.from({ length: 60 }, (_, j) => [0.1 + j * 0.04, planckRel(0.1 + j * 0.04, T)] as [number, number]),
        accent: i === 0,
      }),
    ),
    ...[6000, 5000, 4000].map(
      (T): GraphMark => ({ kind: "point", at: [2898 / T, planckRel(2898 / T, T)], label: `${T} K`, dir: T === 4000 ? "e" : "ne" }),
    ),
  ]),
  "Blackbody intensity against wavelength from 0 to 2.5 µm for three temperatures. The 6000 K curve is tallest and peaks near 0.48 µm; the 5000 K curve is lower and peaks near 0.58 µm; the 4000 K curve is lowest and peaks near 0.72 µm. Hotter bodies peak at shorter wavelengths.",
  "三种温度的黑体辐射强度随波长（0 到 2.5 µm）的变化。6000 K 曲线最高，峰值在 0.48 µm 附近；5000 K 曲线较低，峰值在 0.58 µm 附近；4000 K 曲线最低，峰值在 0.72 µm 附近。越热的物体峰值波长越短。",
);

/** wienCases are a body with its temperature in K (asking the peak wavelength in a unit) or a body with its peak wavelength (asking the temperature). */
const wienCases: readonly (readonly ["l", string, string, number, string] | readonly ["T", string, string, number, string])[] = [
  ["l", "the cosmic microwave background", "宇宙微波背景", 2.725, "mm"],
  ["T", "Sirius, whose spectrum peaks", "天狼星，光谱峰值", 290, "nm"],
  ["l", "the Sun's surface", "太阳表面", 5800, "nm"],
  ["T", "the Earth, whose thermal radiation peaks", "地球，其热辐射峰值", 10, "µm"],
  ["l", "a human body", "人体", 310, "µm"],
  ["T", "a red dwarf star, whose spectrum peaks", "一颗红矮星，光谱峰值", 970, "nm"],
  ["l", "Betelgeuse", "参宿四", 3500, "nm"],
  ["T", "the cosmic microwave background, measured to peak", "宇宙微波背景，测得峰值", 1.06, "mm"],
  ["l", "Rigel", "参宿七", 12000, "nm"],
  ["T", "a lamp filament, whose radiation peaks", "灯丝，其辐射峰值", 1.0, "µm"],
  ["l", "liquid nitrogen", "液氮", 77, "µm"],
  ["T", "a hot star, whose spectrum peaks", "一颗热星，光谱峰值", 150, "nm"],
];
const unitMetres: Readonly<Record<string, number>> = { mm: 1e-3, µm: 1e-6, nm: 1e-9 };

const wiensLaw: KnowledgePointDef = {
  id: "wiens-displacement-law",
  title: t("Wien's displacement law", "维恩位移定律"),
  explanation: t(
    `A blackbody at temperature $T$ radiates most strongly at the wavelength

$$\\lambda_{\\max} = \\frac{b}{T},\\qquad b = 2.9 \\times 10^{-3}\\ \\mathrm{m \\cdot K}.$$

{{figure 0}}

Hotter bodies peak at shorter wavelengths and radiate far more at every wavelength. The Sun (5800 K) peaks at about 500 nm, in the visible; a person (310 K) at about 9 µm, in the infrared; and the **cosmic microwave background**, at 2.725 K, at about 1 mm, in the microwaves. So a measured peak gives a temperature without touching the body: the colours of stars are their thermometers.

> **Watch out.** Use $T$ in kelvin and keep $\\lambda$ in metres until the end.`,
    `温度为 $T$ 的黑体在以下波长辐射最强：

$$\\lambda_{\\max} = \\frac{b}{T},\\qquad b = 2.9 \\times 10^{-3}\\ \\mathrm{m \\cdot K}.$$

{{figure 0}}

越热的物体峰值波长越短，而且在每个波长上的辐射都强得多。太阳（5800 K）的峰值约在 500 nm，属可见光；人体（310 K）约在 9 µm，属红外；**宇宙微波背景**为 2.725 K，峰值约在 1 mm，属微波。所以测出峰值就能不接触物体而得知其温度：恒星的颜色就是它们的温度计。

> **注意。** $T$ 用开尔文，$\\lambda$ 在算完之前一直用米。`,
  ),
  figures: [planckFigure],
  generate(rng) {
    const [kind, en, zh, x, unit] = rng.cycle(wienCases);
    const bNote = t(
      " (Take $b = 2.9 \\times 10^{-3}\\ \\mathrm{m \\cdot K}$.)",
      "（取 $b = 2.9 \\times 10^{-3}\\ \\mathrm{m \\cdot K}$。）",
    );
    const um = unitMetres[unit] ?? 1;
    const unitTex = unit === "µm" ? "\\mathrm{\\mu m}" : `\\mathrm{${unit}}`;
    if (kind === "l") {
      const l = wien / x;
      return ask(
        t(
          `At what wavelength does the radiation of ${en}, at $${x}\\ \\mathrm{K}$, peak?${bNote.en}`,
          `温度为 $${x}\\ \\mathrm{K}$ 的${zh}的辐射在什么波长达到峰值？${bNote["zh-CN"]}`,
        ),
        l / um,
        unit,
        [
          slip(
            (x / wien) * um,
            t("$\\lambda_{\\max} = \\frac{b}{T}$: divide $b$ by $T$.", "$\\lambda_{\\max} = \\frac{b}{T}$：用 $b$ 除以 $T$。"),
          ),
          slip(wien / (x + 273) / um, t("The temperature is already in kelvin.", "温度已经是开尔文。")),
        ],
        t(
          `$$\\lambda_{\\max} = \\frac{b}{T} = \\frac{2.9 \\times 10^{-3}}{${x}} \\approx ${s(l)}\\ \\mathrm{m} = ${s(l / um)}\\ ${unitTex}.$$

**Check.** ${l < 4e-7 ? "In the ultraviolet: a blue-white star." : l < 7.5e-7 ? "In the visible." : l < 1e-4 ? "In the infrared." : "In the microwaves: a very cold body."} ✓`,
          `$$\\lambda_{\\max} = \\frac{b}{T} = \\frac{2.9 \\times 10^{-3}}{${x}} \\approx ${s(l)}\\ \\mathrm{m} = ${s(l / um)}\\ ${unitTex}.$$

**检验。** ${l < 4e-7 ? "在紫外区：蓝白色的星。" : l < 7.5e-7 ? "在可见光区。" : l < 1e-4 ? "在红外区。" : "在微波区：极冷的物体。"}✓`,
        ),
      );
    }
    const T = wien / (x * um);
    return ask(
      t(
        `What is the temperature of ${en} at $${x}\\ ${unitTex}$?${bNote.en}`,
        `${zh}在 $${x}\\ ${unitTex}$，其温度是多少？${bNote["zh-CN"]}`,
      ),
      T,
      "K",
      [
        slip(wien / x, t(`Convert $${unitTex}$ to metres first.`, `先把 $${unitTex}$ 化为米。`)),
        slip(T - 273, t("Wien's law gives the temperature in kelvin directly.", "维恩定律直接给出开尔文温度。")),
      ],
      t(
        `$\\lambda_{\\max} = ${x}\\ ${unitTex} = ${s(x * um)}\\ \\mathrm{m}$, so

$$T = \\frac{b}{\\lambda_{\\max}} = \\frac{2.9 \\times 10^{-3}}{${s(x * um)}} \\approx ${sq(T, "K")}.$$

**Check.** A shorter peak wavelength means a hotter body. ✓`,
        `$\\lambda_{\\max} = ${x}\\ ${unitTex} = ${s(x * um)}\\ \\mathrm{m}$，所以

$$T = \\frac{b}{\\lambda_{\\max}} = \\frac{2.9 \\times 10^{-3}}{${s(x * um)}} \\approx ${sq(T, "K")}.$$

**检验。** 峰值波长越短，物体越热。✓`,
      ),
    );
  },
};

/** coolCases are a redshift (asking the temperature then, or the peak wavelength then in µm) or a temperature (asking the redshift). */
const coolCases: readonly (readonly ["T" | "l", number] | readonly ["z", number])[] = [
  ["T", 1100],
  ["z", 3000],
  ["l", 1100],
  ["T", 6],
  ["z", 10],
  ["T", 0.5],
  ["l", 9],
  ["z", 300],
  ["T", 20],
  ["l", 1],
  ["z", 6000],
  ["T", 3],
];
const T0cmb = 2.725;

const cooling: KnowledgePointDef = {
  id: "cooling-of-the-universe",
  title: t("The cooling of the universe", "宇宙的冷却"),
  explanation: t(
    `As space expands, every wavelength of the background radiation stretches with it. Light emitted when the universe was smaller by a factor $1 + z$ arrives with its wavelengths longer by $1 + z$, and since $\\lambda_{\\max} \\propto \\frac{1}{T}$, the radiation still has a blackbody spectrum, only cooler:

$$T = T_0(1 + z),\\qquad T_0 = 2.725\\ \\mathrm{K}.$$

At $z \\approx 1100$ the universe was about 3000 K, just cool enough for electrons and nuclei to form neutral atoms (**recombination**), about 380 000 years after the Big Bang. The universe then became transparent, and the light released then is the **cosmic microwave background** we see today, stretched from the near infrared to microwaves.

> **Watch out.** The factor is $1 + z$, not $z$.`,
    `空间膨胀时，背景辐射的每个波长都随之拉伸。在宇宙比现在小 $1 + z$ 倍时发出的光，到达时波长长了 $1 + z$ 倍；由于 $\\lambda_{\\max} \\propto \\frac{1}{T}$，辐射仍是黑体谱，只是变冷了：

$$T = T_0(1 + z),\\qquad T_0 = 2.725\\ \\mathrm{K}.$$

在 $z \\approx 1100$ 时宇宙约为 3000 K，刚好冷到电子和原子核能结合成中性原子（**复合**），约在大爆炸后 38 万年。此后宇宙变得透明，那时释放的光就是今天我们看到的**宇宙微波背景**，已从近红外拉伸到了微波。

> **注意。** 因子是 $1 + z$，不是 $z$。`,
  ),
  generate(rng) {
    const [kind, x] = rng.cycle(coolCases);
    const tNote = t(" (Take $T_0 = 2.725\\ \\mathrm{K}$ today.)", "（今天取 $T_0 = 2.725\\ \\mathrm{K}$。）");
    if (kind === "T") {
      const T = T0cmb * (1 + x);
      return ask(
        t(
          `What was the temperature of the background radiation at redshift $z = ${x}$?${tNote.en}`,
          `在红移 $z = ${x}$ 时，背景辐射的温度是多少？${tNote["zh-CN"]}`,
        ),
        T,
        "K",
        [
          slip(T0cmb * x, t("The factor is $1 + z$, not $z$.", "因子是 $1 + z$，不是 $z$。")),
          slip(T0cmb / (1 + x), t("The universe was hotter in the past.", "过去的宇宙更热。")),
        ],
        t(
          `$$T = T_0(1 + z) = 2.725 \\times ${s(1 + x, 4)} \\approx ${sq(T, "K")}.$$

**Check.** ${x > 500 ? "Around 3000 K: the time of recombination, when the background light set out." : "Hotter than today, as befits a smaller universe."} ✓`,
          `$$T = T_0(1 + z) = 2.725 \\times ${s(1 + x, 4)} \\approx ${sq(T, "K")}.$$

**检验。** ${x > 500 ? "约 3000 K：正是复合时期，背景光从那时出发。" : "比今天热，符合较小的宇宙。"}✓`,
        ),
      );
    }
    if (kind === "l") {
      const T = T0cmb * (1 + x);
      const l = (wien / T) * 1e6;
      return ask(
        t(
          `At what wavelength did the background radiation peak at redshift $z = ${x}$?${tNote.en.slice(0, -2)} and $b = 2.9 \\times 10^{-3}\\ \\mathrm{m \\cdot K}$.)`,
          `在红移 $z = ${x}$ 时，背景辐射的峰值波长是多少？${tNote["zh-CN"].slice(0, -2)}，$b = 2.9 \\times 10^{-3}\\ \\mathrm{m \\cdot K}$。）`,
        ),
        l,
        "µm",
        [
          slip(
            (wien / T0cmb) * 1e6,
            t("That is today's peak; at redshift $z$ it was shorter by $1 + z$.", "那是今天的峰值；在红移 $z$ 时要短 $1 + z$ 倍。"),
          ),
          slip((wien / (T0cmb * x)) * 1e6, t("The factor is $1 + z$, not $z$.", "因子是 $1 + z$，不是 $z$。")),
        ],
        t(
          `Then $T = 2.725 \\times ${s(1 + x, 4)} \\approx ${s(T, 4)}\\ \\mathrm{K}$, so

$$\\lambda_{\\max} = \\frac{b}{T} = \\frac{2.9 \\times 10^{-3}}{${s(T, 4)}} \\approx ${s(l / 1e6)}\\ \\mathrm{m} = ${s(l)}\\ \\mathrm{\\mu m}.$$

**Check.** Today's peak, about 1.06 mm, divided by $1 + z = ${s(1 + x, 4)}$. ✓`,
          `那时 $T = 2.725 \\times ${s(1 + x, 4)} \\approx ${s(T, 4)}\\ \\mathrm{K}$，所以

$$\\lambda_{\\max} = \\frac{b}{T} = \\frac{2.9 \\times 10^{-3}}{${s(T, 4)}} \\approx ${s(l / 1e6)}\\ \\mathrm{m} = ${s(l)}\\ \\mathrm{\\mu m}.$$

**检验。** 今天的峰值约 1.06 mm，除以 $1 + z = ${s(1 + x, 4)}$。✓`,
        ),
      );
    }
    const z = x / T0cmb - 1;
    return ask(
      t(
        `At what redshift was the background radiation at $${x}\\ \\mathrm{K}$?${tNote.en}`,
        `背景辐射为 $${x}\\ \\mathrm{K}$ 时的红移是多少？${tNote["zh-CN"]}`,
      ),
      z,
      "",
      [
        slip(x / T0cmb, t("$1 + z = \\frac{T}{T_0}$: subtract 1.", "$1 + z = \\frac{T}{T_0}$：要减去 1。")),
        slip(T0cmb / x, t("$1 + z = \\frac{T}{T_0}$: the earlier temperature on top.", "$1 + z = \\frac{T}{T_0}$：较早的温度在分子上。")),
      ],
      t(
        `From $T = T_0(1 + z)$:

$$1 + z = \\frac{T}{T_0} = \\frac{${x}}{2.725} \\approx ${s(x / T0cmb, 4)},\\qquad z \\approx ${s(z)}.$$

**Check.** $2.725 \\times ${s(x / T0cmb, 4)} \\approx ${x}\\ \\mathrm{K}$. ✓`,
        `由 $T = T_0(1 + z)$：

$$1 + z = \\frac{T}{T_0} = \\frac{${x}}{2.725} \\approx ${s(x / T0cmb, 4)},\\qquad z \\approx ${s(z)}.$$

**检验。** $2.725 \\times ${s(x / T0cmb, 4)} \\approx ${x}\\ \\mathrm{K}$。✓`,
      ),
    );
  },
};

const bigBangFacts: readonly Fact[] = [
  fact(
    ["What is the cosmic microwave background?", "宇宙微波背景是什么？"],
    [
      "Light released when the universe became transparent, about 380 000 years after the Big Bang, now cooled to 2.7 K",
      "宇宙在大爆炸后约 38 万年变得透明时释放的光，现已冷却到 2.7 K",
    ],
    [
      ["Radio noise from the Earth's atmosphere", "地球大气的无线电噪声"],
      ["Light from the first stars", "最早的恒星发出的光"],
      ["Microwaves from the Sun", "太阳发出的微波"],
    ],
    [
      "It comes equally from every direction and has a near-perfect blackbody spectrum at 2.725 K.",
      "它从各个方向均匀而来，具有近乎完美的 2.725 K 黑体谱。",
    ],
  ),
  fact(
    ["Who discovered the cosmic microwave background, and how?", "谁发现了宇宙微波背景？怎样发现的？"],
    ["Penzias and Wilson in 1965, as unexplained noise in a radio antenna", "彭齐亚斯和威尔逊在 1965 年，作为射电天线中无法解释的噪声"],
    [
      ["Hubble in 1929, with a telescope", "哈勃在 1929 年用望远镜"],
      ["Einstein in 1917, by calculation", "爱因斯坦在 1917 年通过计算"],
      ["The Hubble Space Telescope in 1990", "哈勃空间望远镜在 1990 年"],
    ],
    [
      "The hiss came from every direction, day and night; Dicke's group nearby had just predicted it.",
      "这种嘶嘶声昼夜都从各个方向传来；附近的迪克小组刚刚预言了它。",
    ],
  ),
  fact(
    ["Why is the cosmic microwave background such strong evidence for the Big Bang?", "为什么宇宙微波背景是大爆炸的有力证据？"],
    [
      "A hot, dense early universe predicts exactly such uniform blackbody radiation, cooled by expansion",
      "炽热致密的早期宇宙正好预言了这种均匀的、被膨胀冷却的黑体辐射",
    ],
    [
      ["It shows the universe is static", "它表明宇宙是静态的"],
      ["It comes from a single point in the sky", "它来自天空中的一个点"],
      ["It proves stars are made of hydrogen", "它证明恒星由氢组成"],
    ],
    [
      "A universe that had always looked as it does now would have no reason to be filled with radiation at one temperature.",
      "一个一直保持现在模样的宇宙没有理由充满同一温度的辐射。",
    ],
  ),
  fact(
    ["Which observation is not evidence for the Big Bang?", "哪项观测不是大爆炸的证据？"],
    ["The Sun rises in the east", "太阳从东方升起"],
    [
      ["The redshifts of distant galaxies", "遥远星系的红移"],
      ["The cosmic microwave background", "宇宙微波背景"],
      ["The amount of helium in the universe", "宇宙中氦的含量"],
    ],
    [
      "The three pillars are the expansion (Hubble's law), the background radiation and the abundances of the light elements.",
      "三大支柱是膨胀（哈勃定律）、背景辐射和轻元素的丰度。",
    ],
  ),
  fact(
    ["Why is about a quarter of the ordinary matter in the universe helium?", "为什么宇宙中普通物质约四分之一是氦？"],
    [
      "Fusion in the first few minutes after the Big Bang made it, before the universe cooled too much",
      "它是在大爆炸后最初几分钟、宇宙还没冷得太多时由聚变产生的",
    ],
    [
      ["It all came from stars", "全都来自恒星"],
      ["It fell from the Sun", "从太阳掉下来的"],
      ["It is left over from the decay of uranium", "是铀衰变留下的"],
    ],
    [
      "Stars have made only a few percent more; the observed 25% matches the prediction of Big Bang nucleosynthesis.",
      "恒星只额外产生了百分之几；观测到的 25% 与大爆炸核合成的预言相符。",
    ],
  ),
  fact(
    ["Why did the universe become transparent at about 3000 K?", "为什么宇宙在约 3000 K 时变得透明？"],
    [
      "Electrons and nuclei combined into neutral atoms, which scatter light far less than free electrons",
      "电子和原子核结合成中性原子，它们对光的散射远少于自由电子",
    ],
    [
      ["The stars switched on", "恒星开始发光"],
      ["All matter turned into light", "所有物质都变成了光"],
      ["The universe stopped expanding", "宇宙停止了膨胀"],
    ],
    [
      "Before that, photons scattered off free electrons constantly, as in the Sun's interior.",
      "在此之前，光子不断被自由电子散射，就像在太阳内部一样。",
    ],
  ),
  fact(
    [
      "The background radiation is almost the same in every direction. What do its tiny variations, about 1 part in 100 000, show?",
      "背景辐射在各个方向几乎相同。它约十万分之一的微小起伏说明什么？",
    ],
    ["The seeds of the galaxies and clusters that later formed", "后来形成的星系和星系团的种子"],
    [
      ["Errors in the instruments", "仪器的误差"],
      ["The motion of the Moon", "月球的运动"],
      ["Nothing of interest", "没有什么意义"],
    ],
    [
      "Slightly denser regions pulled in more matter by gravity; COBE (1992), WMAP and Planck mapped them.",
      "稍密的区域靠引力吸引更多物质；COBE（1992 年）、WMAP 和普朗克卫星测绘了它们。",
    ],
  ),
  fact(
    [
      "Hubble's law says every galaxy recedes from us. Does this mean we are at the centre of the universe?",
      "哈勃定律说每个星系都在远离我们。这是否意味着我们在宇宙中心？",
    ],
    ["No: in a uniformly expanding universe every observer sees the same law", "不：在均匀膨胀的宇宙中，每个观测者看到的都是同一定律"],
    [
      ["Yes, the Milky Way is the centre", "是，银河系是中心"],
      ["Yes, but only for nearby galaxies", "是，但只对近处的星系而言"],
      ["No, because galaxies do not really recede", "不，因为星系并没有真的退行"],
    ],
    [
      "Like dots on an inflating balloon, every dot sees all the others moving away, faster the farther they are.",
      "就像正在吹胀的气球上的点，每个点都看到其他点在远离，越远越快。",
    ],
  ),
  fact(
    ["What was the Big Bang?", "大爆炸是什么？"],
    ["The hot, dense early state from which the whole of space has been expanding", "整个空间由之开始膨胀的炽热致密的早期状态"],
    [
      ["An explosion at one point in an existing space", "在已存在的空间中某一点发生的爆炸"],
      ["The explosion of the first star", "第一颗恒星的爆炸"],
      ["A collision of two galaxies", "两个星系的碰撞"],
    ],
    [
      "It happened everywhere at once: there is no centre and no edge from which things fly outwards.",
      "它同时发生在每一处：没有中心，也没有让物体向外飞的边缘。",
    ],
  ),
  fact(
    ["As the universe expands, what happens to the background radiation?", "随着宇宙膨胀，背景辐射会怎样？"],
    ["Its wavelengths stretch and its temperature falls as $\\frac{1}{1 + z}$", "它的波长被拉伸，温度按 $\\frac{1}{1 + z}$ 下降"],
    [
      ["It gets hotter", "变得更热"],
      ["It stays at 3000 K", "保持在 3000 K"],
      ["It turns into matter", "变成物质"],
    ],
    [
      "From 3000 K at recombination it has cooled by a factor of about 1100 to 2.7 K.",
      "它已从复合时的 3000 K 冷却了约 1100 倍，到 2.7 K。",
    ],
  ),
];

const bigBang: KnowledgePointDef = {
  id: "evidence-for-the-big-bang",
  title: t("Evidence for the Big Bang", "大爆炸的证据"),
  explanation: t(
    `The **Big Bang** model says the universe began about 13.8 billion years ago in a hot, dense state and has been expanding and cooling ever since. Three observations support it:

- **the expansion:** galaxies recede according to Hubble's law, as if from a common beginning;
- **the cosmic microwave background:** a 2.725 K blackbody glow filling the sky, the light set free at recombination ($z \\approx 1100$, 3000 K), found by Penzias and Wilson in 1965; its variations of 1 part in $10^{5}$ are the seeds of galaxies;
- **the light elements:** fusion in the first minutes made about 25% helium by mass, as observed everywhere.

The Big Bang happened everywhere: space itself stretches, and there is no centre.

> **Watch out.** The Big Bang was not an explosion **into** space, but the expansion **of** space.`,
    `**大爆炸**模型认为，宇宙约在 138 亿年前始于炽热致密的状态，此后一直在膨胀和冷却。三项观测支持它：

- **膨胀：** 星系按哈勃定律退行，好像来自共同的开端；
- **宇宙微波背景：** 充满天空的 2.725 K 黑体辐射，是复合时（$z \\approx 1100$，3000 K）释放的光，由彭齐亚斯和威尔逊在 1965 年发现；其 $10^{-5}$ 量级的起伏是星系的种子；
- **轻元素：** 最初几分钟的聚变产生了按质量约 25% 的氦，与各处的观测相符。

大爆炸发生在每一处：是空间本身在伸展，没有中心。

> **注意。** 大爆炸不是**向**空间中的爆炸，而是空间**本身**的膨胀。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(bigBangFacts),
      t(
        "Expansion, the microwave background and the light elements all point to a hot, dense beginning.",
        "膨胀、微波背景和轻元素都指向一个炽热致密的开端。",
      ),
    );
  },
};

/** cmb teaches Wien's law, the cooling of the universe and the evidence for the Big Bang. */
export const cmb: TopicDef = {
  id: "cosmic-microwave-background",
  title: t("The Cosmic Microwave Background", "宇宙微波背景"),
  summary: t(
    "Use Wien's law λ_max = b/T to find temperatures and peak wavelengths, follow the cooling of the background radiation as T = T₀(1 + z), and weigh the evidence for the Big Bang.",
    "用维恩定律 λ_max = b/T 求温度和峰值波长，按 T = T₀(1 + z) 追踪背景辐射的冷却，并评估大爆炸的证据。",
  ),
  strand: "modern",
  prerequisites: ["hubbles-law-and-the-expanding-universe", "blackbody-radiation-and-energy-quanta"],
  encompasses: [],
  intro: t(
    `In 1965 two radio engineers could not get rid of a faint hiss in their antenna. It came from every direction, day and night, whatever they did, even after cleaning out the pigeons.

They had found the afterglow of the Big Bang: light that has travelled for 13.8 billion years and cooled to under three degrees above absolute zero.

In this lesson we read temperatures from blackbody peaks, follow the background radiation back to a hot young universe, and weigh the evidence for the Big Bang.`,
    `1965 年，两位射电工程师无法消除天线中一种微弱的嘶嘶声。无论他们怎么做，甚至赶走了鸽子，它都昼夜不停地从各个方向传来。

他们发现的是大爆炸的余辉：走了 138 亿年、已冷却到比绝对零度高不到三度的光。

这节课由黑体辐射的峰值读出温度，追溯背景辐射直到炽热年轻的宇宙，并评估大爆炸的证据。`,
  ),
  knowledgePoints: [wiensLaw, cooling, bigBang],
};
