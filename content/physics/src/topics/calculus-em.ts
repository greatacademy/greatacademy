import type { Figure, KnowledgePointDef, Problem, Rng, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import { choiceProblem, exponential, gauss, graph, qty, quantityProblem, show, source } from "@ga/subject-physics";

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
/** r3 rounds a value to three significant figures, as a prompt states it. */
const r3 = (x: number) => Number(x.toPrecision(3));

/** k is Coulomb's constant, ε0 the permittivity and μ0 the permeability of free space, c the speed of light, in SI units. */
const k = 9e9;
const eps0 = 8.85e-12;
const mu0 = 4 * Math.PI * 1e-7;
const c = 3e8;
const kTex = "9.0 \\times 10^{9}\\ \\mathrm{N \\cdot m^{2}/C^{2}}";
const epsTex = "8.85 \\times 10^{-12}\\ \\mathrm{C^{2}/(N \\cdot m^{2})}";
const muTex = "4\\pi \\times 10^{-7}\\ \\mathrm{T \\cdot m/A}";
const takeK = t(` (Take $k = ${kTex}$.)`, `（取 $k = ${kTex}$。）`);
const takeEps = t(` (Take $\\varepsilon_0 = ${epsTex}$.)`, `（取 $\\varepsilon_0 = ${epsTex}$。）`);
const takeMu = t(` (Take $\\mu_0 = ${muTex}$.)`, `（取 $\\mu_0 = ${muTex}$。）`);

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

/** drawn gives a problem a figure. */
const drawn = (problem: Problem, figure: Figure): Problem => ({ ...problem, figure });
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

// ---------------------------------------------------------------- fields of continuous charge distributions

const rodFigure = fig(
  source({ kind: "rod" }),
  "A charged rod of length L lies along an axis; the point P is on the axis a distance d beyond the rod's right end.",
  "长为 L 的带电细棒沿一条轴线放置；P 点在轴线上，距棒的右端 d。",
);
const ringFigure = fig(
  source({ kind: "ring" }),
  "A ring of radius R carrying charge Q, seen at a slant; the point P is on its axis a distance x from its centre.",
  "半径为 R、带电荷量 Q 的圆环（斜视图）；P 点在其轴线上，距环心 x。",
);
const diskFigure = fig(
  source({ kind: "disk" }),
  "A disk of radius R with charge spread evenly over it, density σ; the point P is on its axis a distance x from its centre.",
  "半径为 R、电荷面密度为 σ 的均匀带电圆盘；P 点在其轴线上，距盘心 x。",
);

/** rodCases are the charge in μC, the length and the distance in m, and whether the charge is asked from the field. */
const rodCases: readonly (readonly [number, number, number, boolean])[] = [
  [2, 0.4, 0.1, false],
  [3, 0.5, 0.25, false],
  [4, 0.2, 0.2, false],
  [1.5, 0.6, 0.3, false],
  [2.5, 0.3, 0.15, true],
  [5, 1.0, 0.5, false],
  [6, 0.8, 0.4, false],
  [8, 0.5, 0.5, true],
  [1, 0.1, 0.05, false],
  [3.6, 0.9, 0.3, false],
  [4.5, 0.6, 0.2, true],
  [2, 0.25, 0.5, false],
];

const chargedRod: KnowledgePointDef = {
  id: "field-of-a-charged-rod",
  title: t("The field on the axis of a charged rod", "带电细棒轴线上的电场"),
  explanation: t(
    `A charge spread along a body is cut into small pieces $dq$, each treated as a point charge, and their fields are **added by integration**: $\\vec E = \\int k\\frac{dq}{r^{2}}\\hat r$.

For a thin rod of length $L$ with charge $Q$ spread evenly, the charge per unit length is $\\lambda = \\frac{Q}{L}$, and a piece $dx$ carries $dq = \\lambda\\,dx$. At a point P on the rod's axis, a distance $d$ beyond its end, every piece pulls or pushes along the axis, so the magnitudes simply add:

{{figure 0}}

$$E = \\int_{d}^{d+L} \\frac{k\\lambda\\,dx}{x^{2}} = k\\lambda\\left(\\frac{1}{d} - \\frac{1}{d+L}\\right) = \\frac{kQ}{d(d+L)}.$$

Far away, $d \\gg L$, this becomes $\\frac{kQ}{d^{2}}$: the rod looks like a point charge.

> **Watch out.** The pieces are at different distances: do not put all of $Q$ at the near end, nor at the centre.`,
    `沿物体分布的电荷可以分成许多小段 $dq$，每段当作点电荷，它们的电场**用积分相加**：$\\vec E = \\int k\\frac{dq}{r^{2}}\\hat r$。

长为 $L$、均匀带电 $Q$ 的细棒，电荷线密度 $\\lambda = \\frac{Q}{L}$，一小段 $dx$ 带电 $dq = \\lambda\\,dx$。在棒的轴线上、距棒端 $d$ 的 P 点，各小段的电场都沿轴线，大小直接相加：

{{figure 0}}

$$E = \\int_{d}^{d+L} \\frac{k\\lambda\\,dx}{x^{2}} = k\\lambda\\left(\\frac{1}{d} - \\frac{1}{d+L}\\right) = \\frac{kQ}{d(d+L)}.$$

在很远处，$d \\gg L$，结果变为 $\\frac{kQ}{d^{2}}$：棒看起来像点电荷。

> **注意。** 各小段到 P 的距离不同：不能把电荷 $Q$ 全放在近端，也不能全放在中点。`,
  ),
  figures: [rodFigure],
  generate(rng) {
    const [qu, L, d, findQ] = rng.cycle(rodCases);
    const Qc = qu * 1e-6;
    const E = r3((k * Qc) / (d * (d + L)));
    const pointCentre = (k * Qc) / (d + L / 2) ** 2;
    if (findQ)
      return drawn(
        ask(
          t(
            `A thin rod $${L}\\ \\mathrm{m}$ long carries a charge spread evenly along it. On its axis, $${d}\\ \\mathrm{m}$ beyond its end, the field is $${sq(E, "N/C")}$. What is the charge on the rod?${takeK.en}`,
            `长 $${L}\\ \\mathrm{m}$ 的细棒均匀带电。在其轴线上、距棒端 $${d}\\ \\mathrm{m}$ 处，电场强度为 $${sq(E, "N/C")}$。棒所带的电荷量是多少？${takeK["zh-CN"]}`,
          ),
          (E * d * (d + L)) / k,
          "µC",
          [
            slip(
              (E * d * d) / k,
              t(
                "The charge is not all at the near end: use $E = \\frac{kQ}{d(d+L)}$.",
                "电荷并非全在近端：要用 $E = \\frac{kQ}{d(d+L)}$。",
              ),
              "C",
            ),
            slip(
              (E * d * d) / k / 1e-6,
              t(
                "The charge is not all at the near end: use $E = \\frac{kQ}{d(d+L)}$.",
                "电荷并非全在近端：要用 $E = \\frac{kQ}{d(d+L)}$。",
              ),
            ),
          ],
          t(
            `Integrating the fields of the pieces gives $E = \\frac{kQ}{d(d+L)}$, so

$$Q = \\frac{E\\,d(d+L)}{k} = \\frac{${s(E)} \\times ${d} \\times ${s(d + L)}}{9.0 \\times 10^{9}} \\approx ${sq((E * d * (d + L)) / k, "C")} = ${sq((E * d * (d + L)) / k / 1e-6, "µC")}.$$

**Check.** $\\frac{kQ}{d(d+L)}$ with this charge gives back $${s(E)}\\ \\mathrm{N/C}$. ✓`,
            `对各小段的电场积分得 $E = \\frac{kQ}{d(d+L)}$，所以

$$Q = \\frac{E\\,d(d+L)}{k} = \\frac{${s(E)} \\times ${d} \\times ${s(d + L)}}{9.0 \\times 10^{9}} \\approx ${sq((E * d * (d + L)) / k, "C")} = ${sq((E * d * (d + L)) / k / 1e-6, "µC")}.$$

**检验。** 用这个电荷量算 $\\frac{kQ}{d(d+L)}$，得回 $${s(E)}\\ \\mathrm{N/C}$。✓`,
          ),
        ),
        rodFigure,
      );
    const exact = (k * Qc) / (d * (d + L));
    return drawn(
      ask(
        t(
          `A thin rod $${L}\\ \\mathrm{m}$ long carries $${qu}\\ \\mu\\mathrm{C}$ spread evenly along it. What is the electric field strength on its axis, $${d}\\ \\mathrm{m}$ beyond its end?${takeK.en}`,
          `长 $${L}\\ \\mathrm{m}$ 的细棒均匀带电 $${qu}\\ \\mu\\mathrm{C}$。它的轴线上、距棒端 $${d}\\ \\mathrm{m}$ 处的电场强度是多少？${takeK["zh-CN"]}`,
        ),
        exact,
        "N/C",
        [
          slip(
            (k * Qc) / (d * d),
            t("Not all the charge is at the near end, a distance $d$ away.", "并非所有电荷都在距 P 为 $d$ 的近端。"),
          ),
          slip(
            pointCentre,
            t(
              "Putting all the charge at the centre is only an estimate; integrate the pieces.",
              "把电荷全放在中点只是近似；要对各小段积分。",
            ),
          ),
          slip((k * Qc) / (d + L) ** 2, t("Not all the charge is at the far end.", "并非所有电荷都在远端。")),
        ],
        t(
          `With $\\lambda = \\frac{Q}{L}$, a piece $dx$ a distance $x$ from P gives $dE = \\frac{k\\lambda\\,dx}{x^{2}}$ along the axis. Integrating from $x = d$ to $x = d + L$:

$$E = \\frac{kQ}{d(d+L)} = \\frac{9.0 \\times 10^{9} \\times ${qu} \\times 10^{-6}}{${d} \\times ${s(d + L)}} \\approx ${sq(exact, "N/C")}.$$

**Check.** A point charge $Q$ at the rod's centre would give $${sq(pointCentre, "N/C")}$, a little less, since the near half of the rod counts for more. ✓`,
          `取 $\\lambda = \\frac{Q}{L}$，距 P 为 $x$ 的一小段 $dx$ 产生沿轴线的 $dE = \\frac{k\\lambda\\,dx}{x^{2}}$。从 $x = d$ 积分到 $x = d + L$：

$$E = \\frac{kQ}{d(d+L)} = \\frac{9.0 \\times 10^{9} \\times ${qu} \\times 10^{-6}}{${d} \\times ${s(d + L)}} \\approx ${sq(exact, "N/C")}.$$

**检验。** 若电荷 $Q$ 全在棒的中点，电场为 $${sq(pointCentre, "N/C")}$，略小一些，因为棒的近半段贡献更大。✓`,
        ),
      ),
      rodFigure,
    );
  },
};

/** ringCases are the charge in μC, the radius and the distance on the axis in m, or "max" where the field is greatest is asked. */
const ringCases: readonly (readonly [number, number, number | "max"])[] = [
  [2, 0.1, 0.1],
  [3, 0.2, 0.15],
  [5, 0.3, 0.4],
  [4, 0.2, "max"],
  [1, 0.05, 0.12],
  [6, 0.15, 0.2],
  [2.5, 0.4, 0.3],
  [3, 0.3, "max"],
  [8, 0.5, 1.2],
  [1.5, 0.08, 0.06],
  [7, 0.25, 0.6],
  [5, 0.12, "max"],
];

const chargedRing: KnowledgePointDef = {
  id: "field-on-the-axis-of-a-ring",
  title: t("The field on the axis of a charged ring", "带电圆环轴线上的电场"),
  explanation: t(
    `Every piece $dq$ of a ring of radius $R$ is the same distance $r = \\sqrt{x^{2} + R^{2}}$ from a point P on the axis, a distance $x$ from the centre.

{{figure 0}}

By **symmetry**, the pieces' components across the axis cancel in opposite pairs; only the components along the axis, $dE\\cos\\theta$ with $\\cos\\theta = \\frac{x}{r}$, add up:

$$E = \\int \\frac{k\\,dq}{r^{2}}\\cdot\\frac{x}{r} = \\frac{kQx}{(x^{2} + R^{2})^{3/2}}.$$

At the centre, $x = 0$, the field is zero; far away it is $\\frac{kQ}{x^{2}}$. In between it is greatest where $\\frac{dE}{dx} = 0$, at $x = \\frac{R}{\\sqrt 2}$.

> **Watch out.** Only the axial component survives: forgetting the factor $\\frac{x}{r}$ gives $\\frac{kQ}{x^{2} + R^{2}}$, which is wrong.`,
    `半径为 $R$ 的圆环上每一小段 $dq$ 到轴线上 P 点（距环心 $x$）的距离都是 $r = \\sqrt{x^{2} + R^{2}}$。

{{figure 0}}

由**对称性**，各小段垂直于轴线的分量两两抵消，只有沿轴线的分量 $dE\\cos\\theta$（$\\cos\\theta = \\frac{x}{r}$）相加：

$$E = \\int \\frac{k\\,dq}{r^{2}}\\cdot\\frac{x}{r} = \\frac{kQx}{(x^{2} + R^{2})^{3/2}}.$$

在环心 $x = 0$ 处电场为零；很远处为 $\\frac{kQ}{x^{2}}$。在两者之间，由 $\\frac{dE}{dx} = 0$ 知电场在 $x = \\frac{R}{\\sqrt 2}$ 处最大。

> **注意。** 只有沿轴线的分量保留下来：漏掉因子 $\\frac{x}{r}$ 会得到错误的 $\\frac{kQ}{x^{2} + R^{2}}$。`,
  ),
  figures: [ringFigure],
  generate(rng) {
    const [qu, R, x] = rng.cycle(ringCases);
    if (x === "max")
      return drawn(
        ask(
          t(
            `A ring of radius $${R}\\ \\mathrm{m}$ carries $${qu}\\ \\mu\\mathrm{C}$ spread evenly. How far from its centre, along its axis, is the field strongest?`,
            `半径为 $${R}\\ \\mathrm{m}$ 的圆环均匀带电 $${qu}\\ \\mu\\mathrm{C}$。在其轴线上，距环心多远处电场最强？`,
          ),
          R / Math.SQRT2,
          "m",
          [
            slip(
              R,
              t(
                "Set $\\frac{dE}{dx} = 0$: the maximum is at $\\frac{R}{\\sqrt 2}$, not at $R$.",
                "令 $\\frac{dE}{dx} = 0$：最大值在 $\\frac{R}{\\sqrt 2}$ 处，不在 $R$ 处。",
              ),
            ),
            slip(0, t("At the centre the field is zero, not greatest.", "环心处电场为零，不是最大。")),
            slip(
              R * Math.SQRT2,
              t(
                "$x^{2} = \\frac{R^{2}}{2}$, so $x = \\frac{R}{\\sqrt 2}$.",
                "$x^{2} = \\frac{R^{2}}{2}$，所以 $x = \\frac{R}{\\sqrt 2}$。",
              ),
            ),
          ],
          t(
            `$E = \\frac{kQx}{(x^{2} + R^{2})^{3/2}}$. Differentiating, $\\frac{dE}{dx} = kQ\\frac{(x^{2} + R^{2}) - 3x^{2}}{(x^{2} + R^{2})^{5/2}}$, which is zero when $R^{2} = 2x^{2}$.

So $x = \\frac{R}{\\sqrt 2} = \\frac{${R}}{\\sqrt 2} \\approx ${sq(R / Math.SQRT2, "m")}$; the charge does not matter.

**Check.** The field is zero at the centre and falls off far away, so it must peak in between, closer than $R$. ✓`,
            `$E = \\frac{kQx}{(x^{2} + R^{2})^{3/2}}$。求导得 $\\frac{dE}{dx} = kQ\\frac{(x^{2} + R^{2}) - 3x^{2}}{(x^{2} + R^{2})^{5/2}}$，当 $R^{2} = 2x^{2}$ 时为零。

所以 $x = \\frac{R}{\\sqrt 2} = \\frac{${R}}{\\sqrt 2} \\approx ${sq(R / Math.SQRT2, "m")}$，与电荷量无关。

**检验。** 环心处电场为零，远处电场趋于零，所以中间必有最大值，且在 $R$ 以内。✓`,
          ),
        ),
        ringFigure,
      );
    const Qc = qu * 1e-6;
    const r2 = x * x + R * R;
    const E = (k * Qc * x) / r2 ** 1.5;
    return drawn(
      ask(
        t(
          `A ring of radius $${R}\\ \\mathrm{m}$ carries $${qu}\\ \\mu\\mathrm{C}$ spread evenly. What is the field strength on its axis, $${x}\\ \\mathrm{m}$ from its centre?${takeK.en}`,
          `半径为 $${R}\\ \\mathrm{m}$ 的圆环均匀带电 $${qu}\\ \\mu\\mathrm{C}$。在其轴线上距环心 $${x}\\ \\mathrm{m}$ 处的电场强度是多少？${takeK["zh-CN"]}`,
        ),
        E,
        "N/C",
        [
          slip(
            (k * Qc) / r2,
            t("Only the component along the axis survives: multiply by $\\frac{x}{r}$.", "只有沿轴线的分量保留：要乘以 $\\frac{x}{r}$。"),
          ),
          slip(
            (k * Qc) / (x * x),
            t("The charge is $\\sqrt{x^{2} + R^{2}}$ away, not $x$.", "电荷到 P 的距离是 $\\sqrt{x^{2} + R^{2}}$，不是 $x$。"),
          ),
        ],
        t(
          `Each piece is $r = \\sqrt{x^{2} + R^{2}} = \\sqrt{${x}^{2} + ${R}^{2}} \\approx ${s(Math.sqrt(r2))}\\ \\mathrm{m}$ from P; the components across the axis cancel, and those along it add:

$$E = \\frac{kQx}{(x^{2} + R^{2})^{3/2}} = \\frac{9.0 \\times 10^{9} \\times ${qu} \\times 10^{-6} \\times ${x}}{(${s(r2, 4)})^{3/2}} \\approx ${sq(E, "N/C")}.$$

**Check.** It is less than $\\frac{kQ}{x^{2}} \\approx ${sq((k * Qc) / (x * x), "N/C")}$, as the pieces are farther than $x$ and pull partly sideways. ✓`,
          `每一小段到 P 的距离 $r = \\sqrt{x^{2} + R^{2}} = \\sqrt{${x}^{2} + ${R}^{2}} \\approx ${s(Math.sqrt(r2))}\\ \\mathrm{m}$；垂直轴线的分量抵消，沿轴线的分量相加：

$$E = \\frac{kQx}{(x^{2} + R^{2})^{3/2}} = \\frac{9.0 \\times 10^{9} \\times ${qu} \\times 10^{-6} \\times ${x}}{(${s(r2, 4)})^{3/2}} \\approx ${sq(E, "N/C")}.$$

**检验。** 结果小于 $\\frac{kQ}{x^{2}} \\approx ${sq((k * Qc) / (x * x), "N/C")}$，因为各段比 $x$ 远，而且电场有一部分沿侧向。✓`,
        ),
      ),
      ringFigure,
    );
  },
};

/** diskCases are the surface density in μC/m², the radius in m, and the distance on the axis in m or "near" the surface. */
const diskCases: readonly (readonly [number, number, number | "near"])[] = [
  [2, 0.1, 0.05],
  [3, 0.2, 0.1],
  [1, 0.3, 0.4],
  [4, 0.1, "near"],
  [5, 0.1, 0.2],
  [4, 0.5, 0.02],
  [2.5, 0.15, 0.15],
  [6, 0.2, 0.05],
  [7, 0.3, "near"],
  [1.5, 0.4, 0.3],
  [8, 0.05, 0.1],
  [3.5, 0.25, 0.6],
];

const chargedDisk: KnowledgePointDef = {
  id: "field-on-the-axis-of-a-disk",
  title: t("The field on the axis of a charged disk", "带电圆盘轴线上的电场"),
  explanation: t(
    `A disk of radius $R$ with surface charge density $\\sigma$ is a set of thin rings. The ring of radius $r$ and width $dr$ carries $dq = \\sigma \\cdot 2\\pi r\\,dr$ and gives, on the axis at distance $x$, $dE = \\frac{k\\,dq\\,x}{(x^{2} + r^{2})^{3/2}}$. Adding the rings from $r = 0$ to $R$:

{{figure 0}}

$$E = \\frac{\\sigma}{2\\varepsilon_0}\\left(1 - \\frac{x}{\\sqrt{x^{2} + R^{2}}}\\right),$$

using $k = \\frac{1}{4\\pi\\varepsilon_0}$. Very close to the disk, $x \\ll R$, the bracket is nearly 1 and $E = \\frac{\\sigma}{2\\varepsilon_0}$: the disk looks like an infinite plane.

> **Watch out.** The bracket is $1$ minus the fraction, and the factor in front is $\\frac{\\sigma}{2\\varepsilon_0}$, not $\\frac{\\sigma}{\\varepsilon_0}$.`,
    `半径为 $R$、电荷面密度为 $\\sigma$ 的圆盘可以看成许多细圆环。半径为 $r$、宽 $dr$ 的圆环带电 $dq = \\sigma \\cdot 2\\pi r\\,dr$，在轴线上距离 $x$ 处产生 $dE = \\frac{k\\,dq\\,x}{(x^{2} + r^{2})^{3/2}}$。从 $r = 0$ 到 $R$ 把各环相加：

{{figure 0}}

$$E = \\frac{\\sigma}{2\\varepsilon_0}\\left(1 - \\frac{x}{\\sqrt{x^{2} + R^{2}}}\\right),$$

其中用到 $k = \\frac{1}{4\\pi\\varepsilon_0}$。在非常靠近圆盘处，$x \\ll R$，括号接近 1，$E = \\frac{\\sigma}{2\\varepsilon_0}$：圆盘看起来像无限大平面。

> **注意。** 括号里是 $1$ 减去那个分数；前面的因子是 $\\frac{\\sigma}{2\\varepsilon_0}$，不是 $\\frac{\\sigma}{\\varepsilon_0}$。`,
  ),
  figures: [diskFigure],
  generate(rng) {
    const [su, R, x] = rng.cycle(diskCases);
    const sigma = su * 1e-6;
    const plane = sigma / (2 * eps0);
    if (x === "near")
      return drawn(
        ask(
          t(
            `A disk of radius $${R}\\ \\mathrm{m}$ carries charge spread evenly, $${su}\\ \\mu\\mathrm{C/m^{2}}$. What is the field strength on its axis very close to its surface?${takeEps.en}`,
            `半径为 $${R}\\ \\mathrm{m}$ 的圆盘均匀带电，面密度为 $${su}\\ \\mu\\mathrm{C/m^{2}}$。在其轴线上紧靠盘面处的电场强度是多少？${takeEps["zh-CN"]}`,
          ),
          plane,
          "N/C",
          [
            slip(
              sigma / eps0,
              t(
                "A single charged surface gives $\\frac{\\sigma}{2\\varepsilon_0}$, half of this.",
                "单个带电面产生 $\\frac{\\sigma}{2\\varepsilon_0}$，是它的一半。",
              ),
            ),
          ],
          t(
            `Close to the disk, $x \\to 0$, the bracket $1 - \\frac{x}{\\sqrt{x^{2} + R^{2}}}$ tends to 1, so

$$E = \\frac{\\sigma}{2\\varepsilon_0} = \\frac{${su} \\times 10^{-6}}{2 \\times 8.85 \\times 10^{-12}} \\approx ${sq(plane, "N/C")}.$$

**Check.** This is the field of an infinite charged plane: so close, the disk's edge seems infinitely far away. ✓`,
            `紧靠圆盘处 $x \\to 0$，括号 $1 - \\frac{x}{\\sqrt{x^{2} + R^{2}}}$ 趋于 1，所以

$$E = \\frac{\\sigma}{2\\varepsilon_0} = \\frac{${su} \\times 10^{-6}}{2 \\times 8.85 \\times 10^{-12}} \\approx ${sq(plane, "N/C")}.$$

**检验。** 这正是无限大带电平面的电场：离得这么近，圆盘的边缘仿佛在无穷远处。✓`,
          ),
        ),
        diskFigure,
      );
    const frac = x / Math.sqrt(x * x + R * R);
    const E = plane * (1 - frac);
    return drawn(
      ask(
        t(
          `A disk of radius $${R}\\ \\mathrm{m}$ carries charge spread evenly, $${su}\\ \\mu\\mathrm{C/m^{2}}$. What is the field strength on its axis, $${x}\\ \\mathrm{m}$ from its centre?${takeEps.en}`,
          `半径为 $${R}\\ \\mathrm{m}$ 的圆盘均匀带电，面密度为 $${su}\\ \\mu\\mathrm{C/m^{2}}$。在其轴线上距盘心 $${x}\\ \\mathrm{m}$ 处的电场强度是多少？${takeEps["zh-CN"]}`,
        ),
        E,
        "N/C",
        [
          slip(
            plane,
            t(
              "That is the field of an infinite plane; the disk's field is smaller by the bracket.",
              "这是无限大平面的电场；圆盘的电场还要乘以括号。",
            ),
          ),
          slip(
            plane * frac,
            t(
              "The bracket is $1 - \\frac{x}{\\sqrt{x^{2} + R^{2}}}$, not the fraction itself.",
              "括号是 $1 - \\frac{x}{\\sqrt{x^{2} + R^{2}}}$，不是那个分数本身。",
            ),
          ),
          slip(2 * E, t("The factor in front is $\\frac{\\sigma}{2\\varepsilon_0}$.", "前面的因子是 $\\frac{\\sigma}{2\\varepsilon_0}$。")),
        ],
        t(
          `First the fraction: $\\frac{x}{\\sqrt{x^{2} + R^{2}}} = \\frac{${x}}{\\sqrt{${x}^{2} + ${R}^{2}}} \\approx ${s(frac)}$, and $\\frac{\\sigma}{2\\varepsilon_0} = \\frac{${su} \\times 10^{-6}}{2 \\times 8.85 \\times 10^{-12}} \\approx ${s(plane)}\\ \\mathrm{N/C}$.

$$E = \\frac{\\sigma}{2\\varepsilon_0}\\left(1 - \\frac{x}{\\sqrt{x^{2} + R^{2}}}\\right) \\approx ${s(plane)} \\times ${s(1 - frac)} \\approx ${sq(E, "N/C")}.$$

**Check.** The field is less than the infinite plane's $${sq(plane, "N/C")}$, as it must be: the disk is only part of a plane. ✓`,
          `先算分数：$\\frac{x}{\\sqrt{x^{2} + R^{2}}} = \\frac{${x}}{\\sqrt{${x}^{2} + ${R}^{2}}} \\approx ${s(frac)}$，而 $\\frac{\\sigma}{2\\varepsilon_0} = \\frac{${su} \\times 10^{-6}}{2 \\times 8.85 \\times 10^{-12}} \\approx ${s(plane)}\\ \\mathrm{N/C}$。

$$E = \\frac{\\sigma}{2\\varepsilon_0}\\left(1 - \\frac{x}{\\sqrt{x^{2} + R^{2}}}\\right) \\approx ${s(plane)} \\times ${s(1 - frac)} \\approx ${sq(E, "N/C")}.$$

**检验。** 结果小于无限大平面的 $${sq(plane, "N/C")}$，理应如此：圆盘只是平面的一部分。✓`,
        ),
      ),
      diskFigure,
    );
  },
};

/** continuousCharges teaches fields of charge spread along a rod, a ring and a disk, found by integration. */
export const continuousCharges: TopicDef = {
  id: "electric-field-of-continuous-charge-distributions",
  title: t("Electric Fields of Continuous Charge Distributions", "连续分布电荷的电场"),
  summary: t(
    "Find electric fields by integrating the fields of small pieces of charge: on the axis of a rod, a ring and a disk.",
    "把电荷分成小段、对它们的电场积分求电场：细棒、圆环和圆盘轴线上的电场。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electric-field-strength"],
  encompasses: [],
  intro: t(
    `Coulomb's law gives the field of a point charge. But real charge sits on rods, rings, plates and wires, spread over billions of electrons.

Calculus solves this: cut the charge into tiny pieces, treat each as a point charge, and add their fields with an integral. Symmetry often makes most of the work vanish.

In this lesson we integrate to find the fields of a charged rod, ring and disk.`,
    `库仑定律给出点电荷的电场。但实际的电荷分布在棒、环、板和导线上，由数以亿计的电子组成。

微积分解决了这个问题：把电荷切成无数小段，每段当作点电荷，再用积分把它们的电场加起来。对称性往往让大部分计算消失。

这节课用积分求带电细棒、圆环和圆盘的电场。`,
  ),
  knowledgePoints: [chargedRod, chargedRing, chargedDisk],
};

// ---------------------------------------------------------------- Gauss's law

/** FluxCase is a flux problem: through a closed surface around charges, one face of a cube, or a flat area in a uniform field. */
type FluxCase =
  | { readonly kind: "closed"; readonly inside: readonly number[]; readonly outside: number }
  | { readonly kind: "cube"; readonly q: number }
  | { readonly kind: "flat"; readonly E: number; readonly A: number; readonly angle: number }
  | { readonly kind: "charge"; readonly flux: number };

const fluxCases: readonly FluxCase[] = [
  { kind: "closed", inside: [2, -5], outside: 3 },
  { kind: "cube", q: 4 },
  { kind: "flat", E: 200, A: 0.5, angle: 30 },
  { kind: "charge", flux: 2e5 },
  { kind: "closed", inside: [3, 4], outside: -6 },
  { kind: "cube", q: 9 },
  { kind: "flat", E: 500, A: 0.2, angle: 60 },
  { kind: "closed", inside: [-1, -2, 6], outside: 5 },
  { kind: "charge", flux: -4.5e5 },
  { kind: "flat", E: 1000, A: 0.04, angle: 0 },
  { kind: "cube", q: 1.5 },
  { kind: "closed", inside: [8], outside: -8 },
];

const fluxAndGauss: KnowledgePointDef = {
  id: "electric-flux-and-gausss-law",
  title: t("Electric flux and Gauss's law", "电通量与高斯定理"),
  explanation: t(
    `The **electric flux** through a surface counts the field lines crossing it. Through a flat area $A$ in a uniform field, at angle $\\theta$ between the field and the area's normal, $\\Phi_E = EA\\cos\\theta$; in general $\\Phi_E = \\int \\vec E \\cdot d\\vec A$, in $\\mathrm{N \\cdot m^{2}/C}$.

**Gauss's law**: the flux out of any **closed** surface equals the charge enclosed divided by $\\varepsilon_0$:

$$\\oint \\vec E \\cdot d\\vec A = \\frac{q_{\\text{enc}}}{\\varepsilon_0}.$$

Charges outside add as many lines in as out, so they give no net flux. A charge at the centre of a cube sends its flux equally through the six faces, $\\frac{q}{6\\varepsilon_0}$ each.

> **Watch out.** Count only the charge **inside**, with its sign; the field on the surface still depends on charges outside, but the total flux does not.`,
    `穿过一个面的**电通量**表示穿过它的电场线的多少。在匀强电场中，面积为 $A$ 的平面，电场与平面法线的夹角为 $\\theta$，则 $\\Phi_E = EA\\cos\\theta$；一般地 $\\Phi_E = \\int \\vec E \\cdot d\\vec A$，单位为 $\\mathrm{N \\cdot m^{2}/C}$。

**高斯定理**：穿出任意**闭合**曲面的电通量等于它所包围的电荷量除以 $\\varepsilon_0$：

$$\\oint \\vec E \\cdot d\\vec A = \\frac{q_{\\text{内}}}{\\varepsilon_0}.$$

面外的电荷穿入和穿出的电场线一样多，净通量为零。立方体中心的电荷，其电通量平均穿过六个面，每个面 $\\frac{q}{6\\varepsilon_0}$。

> **注意。** 只计**面内**的电荷，并带上符号；面上各点的电场仍与面外电荷有关，但总通量与之无关。`,
  ),
  generate(rng) {
    const f = rng.cycle(fluxCases);
    if (f.kind === "flat") {
      const flux = f.E * f.A * Math.cos((f.angle * Math.PI) / 180);
      return ask(
        t(
          `A flat surface of area $${f.A}\\ \\mathrm{m^{2}}$ lies in a uniform field of $${f.E}\\ \\mathrm{N/C}$; the field makes an angle of $${f.angle}^{\\circ}$ with the surface's normal. What is the electric flux through it?`,
          `面积为 $${f.A}\\ \\mathrm{m^{2}}$ 的平面处在 $${f.E}\\ \\mathrm{N/C}$ 的匀强电场中，电场与平面法线的夹角为 $${f.angle}^{\\circ}$。穿过它的电通量是多少？`,
        ),
        flux,
        "N·m^2/C",
        [
          ...(f.angle !== 0
            ? [
                slip(
                  f.E * f.A * Math.sin((f.angle * Math.PI) / 180),
                  t("The angle is measured from the normal, so use $\\cos\\theta$.", "角是与法线的夹角，所以用 $\\cos\\theta$。"),
                ),
              ]
            : []),
          slip(f.E / f.A, t("Flux is field times area.", "电通量等于电场乘面积。")),
        ],
        t(
          `Only the component of the field along the normal crosses the surface:

$$\\Phi_E = EA\\cos\\theta = ${f.E} \\times ${f.A} \\times \\cos ${f.angle}^{\\circ} \\approx ${sq(flux, "N·m^2/C")}.$$

**Check.** The flux is at most $EA = ${s(f.E * f.A)}$, when the field is along the normal. ✓`,
          `只有沿法线方向的电场分量穿过平面：

$$\\Phi_E = EA\\cos\\theta = ${f.E} \\times ${f.A} \\times \\cos ${f.angle}^{\\circ} \\approx ${sq(flux, "N·m^2/C")}.$$

**检验。** 电场沿法线时通量最大，为 $EA = ${s(f.E * f.A)}$。✓`,
        ),
      );
    }
    if (f.kind === "charge") {
      const q = f.flux * eps0;
      return ask(
        t(
          `The net electric flux out of a closed surface is $${sq(f.flux, "N·m^2/C")}$. How much charge does it enclose?${takeEps.en}`,
          `穿出某闭合曲面的净电通量为 $${sq(f.flux, "N·m^2/C")}$。它包围的电荷量是多少？${takeEps["zh-CN"]}`,
        ),
        q / 1e-6,
        "µC",
        [
          slip(
            f.flux / eps0 / 1e6,
            t(
              "Multiply the flux by $\\varepsilon_0$: $q = \\varepsilon_0\\Phi_E$.",
              "通量乘以 $\\varepsilon_0$：$q = \\varepsilon_0\\Phi_E$。",
            ),
          ),
          slip(
            -q / 1e-6,
            t("A flux outward means positive charge inside; inward, negative.", "通量向外表示面内有正电荷，向内表示负电荷。"),
          ),
        ],
        t(
          `By Gauss's law, $\\Phi_E = \\frac{q_{\\text{enc}}}{\\varepsilon_0}$, so

$$q_{\\text{enc}} = \\varepsilon_0\\Phi_E = 8.85 \\times 10^{-12} \\times ${s(f.flux)} \\approx ${sq(q, "C")} = ${sq(q / 1e-6, "µC")}.$$

**Check.** The flux is ${f.flux > 0 ? "outward, so the charge inside is positive" : "inward, so the charge inside is negative"}. ✓`,
          `由高斯定理 $\\Phi_E = \\frac{q_{\\text{内}}}{\\varepsilon_0}$，所以

$$q_{\\text{内}} = \\varepsilon_0\\Phi_E = 8.85 \\times 10^{-12} \\times ${s(f.flux)} \\approx ${sq(q, "C")} = ${sq(q / 1e-6, "µC")}.$$

**检验。** 通量${f.flux > 0 ? "向外，所以面内电荷为正" : "向内，所以面内电荷为负"}。✓`,
        ),
      );
    }
    if (f.kind === "cube") {
      const total = (f.q * 1e-6) / eps0;
      return ask(
        t(
          `A charge of $${f.q}\\ \\mu\\mathrm{C}$ sits at the centre of a cube. What is the electric flux through one face of the cube?${takeEps.en}`,
          `$${f.q}\\ \\mu\\mathrm{C}$ 的点电荷位于立方体的中心。穿过立方体一个面的电通量是多少？${takeEps["zh-CN"]}`,
        ),
        total / 6,
        "N·m^2/C",
        [
          slip(
            total,
            t(
              "That is the flux through all six faces; by symmetry each takes a sixth.",
              "这是穿过六个面的总通量；由对称性，每个面占六分之一。",
            ),
          ),
        ],
        t(
          `By Gauss's law the flux out of the whole cube is $\\frac{q}{\\varepsilon_0} = \\frac{${f.q} \\times 10^{-6}}{8.85 \\times 10^{-12}} \\approx ${s(total)}\\ \\mathrm{N \\cdot m^{2}/C}$.

By symmetry the six faces share it equally: $\\Phi_E = \\frac{q}{6\\varepsilon_0} \\approx ${sq(total / 6, "N·m^2/C")}$.

**Check.** Six faces times $${s(total / 6)}$ gives back the total. ✓`,
          `由高斯定理，穿出整个立方体的通量为 $\\frac{q}{\\varepsilon_0} = \\frac{${f.q} \\times 10^{-6}}{8.85 \\times 10^{-12}} \\approx ${s(total)}\\ \\mathrm{N \\cdot m^{2}/C}$。

由对称性，六个面平分：$\\Phi_E = \\frac{q}{6\\varepsilon_0} \\approx ${sq(total / 6, "N·m^2/C")}$。

**检验。** 六个面各 $${s(total / 6)}$，合起来正是总通量。✓`,
        ),
      );
    }
    const qin = f.inside.reduce((a, b) => a + b, 0);
    const flux = (qin * 1e-6) / eps0;
    const list = f.inside.map((v) => `${v}\\ \\mu\\mathrm{C}`).join(", ");
    return ask(
      t(
        `A closed surface encloses charges of $${list}$; a charge of $${f.outside}\\ \\mu\\mathrm{C}$ sits outside it. What is the net electric flux out of the surface?${takeEps.en}`,
        `一个闭合曲面内有电荷 $${list}$，面外有一个 $${f.outside}\\ \\mu\\mathrm{C}$ 的电荷。穿出该曲面的净电通量是多少？${takeEps["zh-CN"]}`,
      ),
      flux,
      "N·m^2/C",
      [
        slip(
          ((qin + f.outside) * 1e-6) / eps0,
          t("A charge outside gives no net flux: its lines go in and out again.", "面外电荷的净通量为零：电场线穿入又穿出。"),
        ),
        slip(qin * 1e-6 * eps0, t("Divide by $\\varepsilon_0$.", "要除以 $\\varepsilon_0$。"), "N·m^2/C"),
      ],
      t(
        `Only the charge inside counts: $q_{\\text{enc}} = ${f.inside.join(" + ").replace(/\+ -/g, "- ")} = ${qin}\\ \\mu\\mathrm{C}$; the charge outside gives no net flux.

$$\\Phi_E = \\frac{q_{\\text{enc}}}{\\varepsilon_0} = \\frac{${qin} \\times 10^{-6}}{8.85 \\times 10^{-12}} \\approx ${sq(flux, "N·m^2/C")}.$$

**Check.** The net charge inside is ${qin > 0 ? "positive, so the flux is outward" : "negative, so the flux is inward"}. ✓`,
        `只计面内电荷：$q_{\\text{内}} = ${f.inside.join(" + ").replace(/\+ -/g, "- ")} = ${qin}\\ \\mu\\mathrm{C}$；面外电荷的净通量为零。

$$\\Phi_E = \\frac{q_{\\text{内}}}{\\varepsilon_0} = \\frac{${qin} \\times 10^{-6}}{8.85 \\times 10^{-12}} \\approx ${sq(flux, "N·m^2/C")}.$$

**检验。** 面内净电荷为${qin > 0 ? "正，所以通量向外" : "负，所以通量向内"}。✓`,
      ),
    );
  },
};

const sphereIn = fig(
  gauss({ kind: "sphere", at: "in" }),
  "A uniformly charged sphere of radius R; a dashed spherical surface of radius r inside it passes through the point P.",
  "半径为 R 的均匀带电球体；球内半径为 r 的虚线球面经过 P 点。",
);
const sphereOut = fig(
  gauss({ kind: "sphere", at: "out" }),
  "A uniformly charged sphere of radius R; a dashed spherical surface of radius r outside it passes through the point P.",
  "半径为 R 的均匀带电球体；球外半径为 r 的虚线球面经过 P 点。",
);

/** sphereCases are the charge in μC, the sphere's radius and the distance from its centre in m. */
const sphereCases: readonly (readonly [number, number, number])[] = [
  [4, 0.1, 0.05],
  [4, 0.1, 0.3],
  [6, 0.2, 0.1],
  [2, 0.05, 0.2],
  [9, 0.3, 0.15],
  [3, 0.15, 0.45],
  [5, 0.25, 0.2],
  [8, 0.1, 0.4],
  [1.5, 0.05, 0.02],
  [7, 0.2, 0.5],
  [2.5, 0.12, 0.09],
  [10, 0.4, 0.8],
];

const chargedSphere: KnowledgePointDef = {
  id: "field-of-a-charged-sphere",
  title: t("The field of a uniformly charged sphere", "均匀带电球体的电场"),
  explanation: t(
    `Gauss's law gives the field quickly when symmetry fixes its direction and makes its size the same all over a surface. For a sphere of radius $R$ with charge $Q$ spread evenly through it, take a **Gaussian sphere** of radius $r$ about the centre: $\\oint \\vec E \\cdot d\\vec A = E \\cdot 4\\pi r^{2}$.

{{figure 0}}

- **Outside**, $r \\ge R$: all of $Q$ is enclosed, so $E = \\frac{Q}{4\\pi\\varepsilon_0 r^{2}} = \\frac{kQ}{r^{2}}$, as if the charge were at the centre.
- **Inside**, $r < R$: only the fraction $\\frac{r^{3}}{R^{3}}$ is enclosed, so $E = \\frac{kQr}{R^{3}}$, growing in proportion to $r$.

{{figure 1}}

The two agree at the surface, $\\frac{kQ}{R^{2}}$, the strongest field.

> **Watch out.** Inside, the charge enclosed is less than $Q$; using $\\frac{kQ}{r^{2}}$ there is wrong.`,
    `当对称性确定了电场的方向、并使电场在某个曲面上大小处处相同时，用高斯定理求电场最快。对于半径为 $R$、电荷 $Q$ 均匀分布在体内的球体，取同心、半径为 $r$ 的**高斯球面**：$\\oint \\vec E \\cdot d\\vec A = E \\cdot 4\\pi r^{2}$。

{{figure 0}}

- **球外** $r \\ge R$：包围全部电荷 $Q$，所以 $E = \\frac{Q}{4\\pi\\varepsilon_0 r^{2}} = \\frac{kQ}{r^{2}}$，如同电荷集中在球心。
- **球内** $r < R$：只包围 $\\frac{r^{3}}{R^{3}}$ 的电荷，所以 $E = \\frac{kQr}{R^{3}}$，与 $r$ 成正比。

{{figure 1}}

两式在球面上一致，都等于 $\\frac{kQ}{R^{2}}$，是最强的电场。

> **注意。** 在球内，包围的电荷少于 $Q$；在球内用 $\\frac{kQ}{r^{2}}$ 是错的。`,
  ),
  figures: [sphereIn, sphereOut],
  generate(rng) {
    const [qu, R, r] = rng.cycle(sphereCases);
    const Qc = qu * 1e-6;
    const inside = r < R;
    const E = inside ? (k * Qc * r) / R ** 3 : (k * Qc) / (r * r);
    const enclosed = inside ? (r / R) ** 3 : 1;
    return drawn(
      ask(
        t(
          `A sphere of radius $${R}\\ \\mathrm{m}$ carries $${qu}\\ \\mu\\mathrm{C}$ spread evenly through its volume. What is the field strength $${r}\\ \\mathrm{m}$ from its centre?${takeK.en}`,
          `半径为 $${R}\\ \\mathrm{m}$ 的球体，电荷 $${qu}\\ \\mu\\mathrm{C}$ 均匀分布在整个球体内。距球心 $${r}\\ \\mathrm{m}$ 处的电场强度是多少？${takeK["zh-CN"]}`,
        ),
        E,
        "N/C",
        inside
          ? [
              slip((k * Qc) / (r * r), t("Inside, only the charge within radius $r$ counts.", "在球内，只计半径 $r$ 以内的电荷。")),
              slip(
                (k * Qc) / (R * R),
                t("That is the field at the surface; inside it grows in proportion to $r$.", "这是球面处的电场；球内电场与 $r$ 成正比。"),
              ),
            ]
          : [
              slip(
                (k * Qc * r) / R ** 3,
                t("Outside, all the charge is enclosed: $E = \\frac{kQ}{r^{2}}$.", "在球外，全部电荷都被包围：$E = \\frac{kQ}{r^{2}}$。"),
              ),
              slip((k * Qc) / (R * R), t("Use the distance from the centre, $r$, not the radius.", "要用到球心的距离 $r$，不是半径。")),
            ],
        t(
          `Take a Gaussian sphere of radius $r = ${r}\\ \\mathrm{m}$, ${inside ? "inside" : "outside"} the charged sphere. It encloses ${inside ? `the fraction $\\frac{r^{3}}{R^{3}} = \\left(\\frac{${r}}{${R}}\\right)^{3} \\approx ${s(enclosed)}$ of the charge` : "all the charge"}, and $E \\cdot 4\\pi r^{2} = \\frac{q_{\\text{enc}}}{\\varepsilon_0}$.

$$E = ${inside ? "\\frac{kQr}{R^{3}}" : "\\frac{kQ}{r^{2}}"} = ${inside ? `\\frac{9.0 \\times 10^{9} \\times ${qu} \\times 10^{-6} \\times ${r}}{${R}^{3}}` : `\\frac{9.0 \\times 10^{9} \\times ${qu} \\times 10^{-6}}{${r}^{2}}`} \\approx ${sq(E, "N/C")}.$$

**Check.** It is no more than the field at the surface, $\\frac{kQ}{R^{2}} \\approx ${sq((k * Qc) / (R * R), "N/C")}$, the greatest anywhere. ✓`,
          `取半径 $r = ${r}\\ \\mathrm{m}$ 的高斯球面，它在带电球体${inside ? "内" : "外"}，包围了${inside ? `电荷的 $\\frac{r^{3}}{R^{3}} = \\left(\\frac{${r}}{${R}}\\right)^{3} \\approx ${s(enclosed)}$` : "全部电荷"}，且 $E \\cdot 4\\pi r^{2} = \\frac{q_{\\text{内}}}{\\varepsilon_0}$。

$$E = ${inside ? "\\frac{kQr}{R^{3}}" : "\\frac{kQ}{r^{2}}"} = ${inside ? `\\frac{9.0 \\times 10^{9} \\times ${qu} \\times 10^{-6} \\times ${r}}{${R}^{3}}` : `\\frac{9.0 \\times 10^{9} \\times ${qu} \\times 10^{-6}}{${r}^{2}}`} \\approx ${sq(E, "N/C")}.$$

**检验。** 它不超过球面处的电场 $\\frac{kQ}{R^{2}} \\approx ${sq((k * Qc) / (R * R), "N/C")}$，那是各处最大的电场。✓`,
        ),
      ),
      inside ? sphereIn : sphereOut,
    );
  },
};

const lineFigure = fig(
  gauss({ kind: "line" }),
  "A long straight line of charge λ inside a dashed cylinder of radius r and length l; the point P is on the cylinder's side.",
  "电荷线密度为 λ 的无限长直线，外面是半径为 r、长为 l 的虚线圆柱面；P 点在圆柱侧面上。",
);
const planeFigure = fig(
  gauss({ kind: "plane" }),
  "A large sheet of charge σ crossed by a dashed cylinder whose two ends, of area A, lie on either side; the field E points away from the sheet on both sides.",
  "面密度为 σ 的大带电平面被一个虚线圆柱穿过，圆柱两端面积为 A，分处平面两侧；两侧的电场 E 都背离平面。",
);

/** LinePlaneCase is a line of charge in μC/m at a distance, a sheet in μC/m², two opposite sheets, or the line's density asked. */
type LinePlaneCase =
  | { readonly kind: "line"; readonly lambda: number; readonly r: number }
  | { readonly kind: "lambda"; readonly E: number; readonly r: number }
  | { readonly kind: "sheet"; readonly sigma: number }
  | { readonly kind: "pair"; readonly sigma: number };

const linePlaneCases: readonly LinePlaneCase[] = [
  { kind: "line", lambda: 2, r: 0.1 },
  { kind: "sheet", sigma: 3 },
  { kind: "line", lambda: 5, r: 0.25 },
  { kind: "pair", sigma: 2 },
  { kind: "lambda", E: 3.6e5, r: 0.05 },
  { kind: "line", lambda: 1.5, r: 0.03 },
  { kind: "sheet", sigma: 8 },
  { kind: "line", lambda: 4, r: 0.4 },
  { kind: "pair", sigma: 5 },
  { kind: "lambda", E: 9e4, r: 0.2 },
  { kind: "line", lambda: 0.8, r: 0.02 },
  { kind: "sheet", sigma: 1.2 },
];

const lineAndPlane: KnowledgePointDef = {
  id: "field-of-a-line-and-a-plane",
  title: t("Fields of a long line and a large plane", "无限长直线和无限大平面的电场"),
  explanation: t(
    `**A long line** with charge $\\lambda$ per unit length: the field points straight out from the line. A Gaussian **cylinder** of radius $r$ and length $l$ has flux only through its curved side, $E \\cdot 2\\pi r l = \\frac{\\lambda l}{\\varepsilon_0}$, so

{{figure 0}}

$$E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r} = \\frac{2k\\lambda}{r}.$$

**A large plane** with charge $\\sigma$ per unit area: the field is perpendicular to it on both sides. A **pillbox** through the plane has flux only through its two ends, $2EA = \\frac{\\sigma A}{\\varepsilon_0}$, so $E = \\frac{\\sigma}{2\\varepsilon_0}$, the same at every distance.

{{figure 1}}

Two large plates with $+\\sigma$ and $-\\sigma$: their fields add between them, $E = \\frac{\\sigma}{\\varepsilon_0}$, and cancel outside.

> **Watch out.** A line's field falls as $\\frac{1}{r}$, not $\\frac{1}{r^{2}}$; a plane's does not fall at all.`,
    `**无限长直线**，电荷线密度为 $\\lambda$：电场沿垂直于直线的方向向外。取半径为 $r$、长为 $l$ 的高斯**圆柱面**，只有侧面有通量，$E \\cdot 2\\pi r l = \\frac{\\lambda l}{\\varepsilon_0}$，所以

{{figure 0}}

$$E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r} = \\frac{2k\\lambda}{r}.$$

**无限大平面**，电荷面密度为 $\\sigma$：两侧电场都垂直于平面。取穿过平面的**扁圆柱**，只有两个端面有通量，$2EA = \\frac{\\sigma A}{\\varepsilon_0}$，所以 $E = \\frac{\\sigma}{2\\varepsilon_0}$，与距离无关。

{{figure 1}}

两块分别带 $+\\sigma$ 和 $-\\sigma$ 的大平板：两板之间电场相加，$E = \\frac{\\sigma}{\\varepsilon_0}$；两板外侧电场抵消。

> **注意。** 直线的电场按 $\\frac{1}{r}$ 减小，不是 $\\frac{1}{r^{2}}$；平面的电场根本不随距离减小。`,
  ),
  figures: [lineFigure, planeFigure],
  generate(rng) {
    const f = rng.cycle(linePlaneCases);
    if (f.kind === "line") {
      const E = (2 * k * f.lambda * 1e-6) / f.r;
      return drawn(
        ask(
          t(
            `A long straight wire carries $${f.lambda}\\ \\mu\\mathrm{C/m}$. What is the field strength $${f.r}\\ \\mathrm{m}$ from it?${takeK.en}`,
            `一根长直导线带电 $${f.lambda}\\ \\mu\\mathrm{C/m}$。距它 $${f.r}\\ \\mathrm{m}$ 处的电场强度是多少？${takeK["zh-CN"]}`,
          ),
          E,
          "N/C",
          [
            slip(
              (k * f.lambda * 1e-6) / (f.r * f.r),
              t(
                "A line's field is $\\frac{2k\\lambda}{r}$, falling as $\\frac{1}{r}$.",
                "直线的电场是 $\\frac{2k\\lambda}{r}$，按 $\\frac{1}{r}$ 减小。",
              ),
            ),
            slip(
              E / 2,
              t("The factor is $2k$: $\\frac{1}{2\\pi\\varepsilon_0} = 2k$.", "系数是 $2k$：$\\frac{1}{2\\pi\\varepsilon_0} = 2k$。"),
            ),
          ],
          t(
            `A Gaussian cylinder of radius $r$ and length $l$ encloses $\\lambda l$; the flux crosses only its side: $E \\cdot 2\\pi r l = \\frac{\\lambda l}{\\varepsilon_0}$.

$$E = \\frac{2k\\lambda}{r} = \\frac{2 \\times 9.0 \\times 10^{9} \\times ${f.lambda} \\times 10^{-6}}{${f.r}} \\approx ${sq(E, "N/C")}.$$

**Check.** The length $l$ cancels, as it must for an infinitely long line. ✓`,
            `半径为 $r$、长为 $l$ 的高斯圆柱面包围电荷 $\\lambda l$，通量只穿过侧面：$E \\cdot 2\\pi r l = \\frac{\\lambda l}{\\varepsilon_0}$。

$$E = \\frac{2k\\lambda}{r} = \\frac{2 \\times 9.0 \\times 10^{9} \\times ${f.lambda} \\times 10^{-6}}{${f.r}} \\approx ${sq(E, "N/C")}.$$

**检验。** 长度 $l$ 消掉了，对无限长直线理应如此。✓`,
          ),
        ),
        lineFigure,
      );
    }
    if (f.kind === "lambda") {
      const lambda = (f.E * f.r) / (2 * k);
      return drawn(
        ask(
          t(
            `The field $${f.r}\\ \\mathrm{m}$ from a long charged wire is $${sq(f.E, "N/C")}$. What is the charge per metre on the wire?${takeK.en}`,
            `距一根长带电导线 $${f.r}\\ \\mathrm{m}$ 处的电场强度为 $${sq(f.E, "N/C")}$。导线每米带电多少？${takeK["zh-CN"]}`,
          ),
          lambda / 1e-6,
          "µC/m",
          [
            slip(
              (f.E * f.r) / k / 1e-6,
              t(
                "$E = \\frac{2k\\lambda}{r}$, so $\\lambda = \\frac{Er}{2k}$.",
                "$E = \\frac{2k\\lambda}{r}$，所以 $\\lambda = \\frac{Er}{2k}$。",
              ),
            ),
            slip(
              (f.E * f.r * f.r) / (2 * k) / 1e-6,
              t("A line's field falls as $\\frac{1}{r}$: multiply by $r$ once.", "直线的电场按 $\\frac{1}{r}$ 减小：只乘一次 $r$。"),
            ),
          ],
          t(
            `From Gauss's law with a cylinder, $E = \\frac{2k\\lambda}{r}$, so

$$\\lambda = \\frac{Er}{2k} = \\frac{${s(f.E)} \\times ${f.r}}{2 \\times 9.0 \\times 10^{9}} \\approx ${sq(lambda, "C/m")} = ${sq(lambda / 1e-6, "µC/m")}.$$

**Check.** $\\frac{2k\\lambda}{r}$ gives back $${s(f.E)}\\ \\mathrm{N/C}$. ✓`,
            `由高斯定理（取圆柱面），$E = \\frac{2k\\lambda}{r}$，所以

$$\\lambda = \\frac{Er}{2k} = \\frac{${s(f.E)} \\times ${f.r}}{2 \\times 9.0 \\times 10^{9}} \\approx ${sq(lambda, "C/m")} = ${sq(lambda / 1e-6, "µC/m")}.$$

**检验。** 代回 $\\frac{2k\\lambda}{r}$ 得 $${s(f.E)}\\ \\mathrm{N/C}$。✓`,
          ),
        ),
        lineFigure,
      );
    }
    const sigma = f.sigma * 1e-6;
    const pair = f.kind === "pair";
    const E = pair ? sigma / eps0 : sigma / (2 * eps0);
    const problem = ask(
      pair
        ? t(
            `Two large parallel plates carry $+${f.sigma}\\ \\mu\\mathrm{C/m^{2}}$ and $-${f.sigma}\\ \\mu\\mathrm{C/m^{2}}$. What is the field strength between them?${takeEps.en}`,
            `两块平行的大平板分别带 $+${f.sigma}\\ \\mu\\mathrm{C/m^{2}}$ 和 $-${f.sigma}\\ \\mu\\mathrm{C/m^{2}}$ 的电荷。两板之间的电场强度是多少？${takeEps["zh-CN"]}`,
          )
        : t(
            `A large flat sheet carries $${f.sigma}\\ \\mu\\mathrm{C/m^{2}}$ spread evenly. What is the field strength $2\\ \\mathrm{cm}$ from it?${takeEps.en}`,
            `一块大平面均匀带电，面密度为 $${f.sigma}\\ \\mu\\mathrm{C/m^{2}}$。距它 $2\\ \\mathrm{cm}$ 处的电场强度是多少？${takeEps["zh-CN"]}`,
          ),
      E,
      "N/C",
      pair
        ? [
            slip(
              E / 2,
              t(
                "Between the plates both fields point the same way and add: $\\frac{\\sigma}{\\varepsilon_0}$.",
                "两板之间两个电场同向相加：$\\frac{\\sigma}{\\varepsilon_0}$。",
              ),
            ),
          ]
        : [
            slip(
              E * 2,
              t(
                "Half the flux leaves through each side: $E = \\frac{\\sigma}{2\\varepsilon_0}$.",
                "通量从两侧各出去一半：$E = \\frac{\\sigma}{2\\varepsilon_0}$。",
              ),
            ),
            slip(
              (k * sigma) / 0.0004,
              t("A plane is not a point charge: its field does not depend on the distance.", "平面不是点电荷：它的电场与距离无关。"),
            ),
          ],
      pair
        ? t(
            `Each plate alone gives $\\frac{\\sigma}{2\\varepsilon_0}$. Between them the two fields point the same way, from $+$ to $-$, and add; outside they cancel.

$$E = \\frac{\\sigma}{\\varepsilon_0} = \\frac{${f.sigma} \\times 10^{-6}}{8.85 \\times 10^{-12}} \\approx ${sq(E, "N/C")}.$$

**Check.** The field between the plates is uniform: the result has no distance in it. ✓`,
            `每块板单独产生 $\\frac{\\sigma}{2\\varepsilon_0}$。两板之间两个电场方向相同（由正板指向负板），相加；外侧则抵消。

$$E = \\frac{\\sigma}{\\varepsilon_0} = \\frac{${f.sigma} \\times 10^{-6}}{8.85 \\times 10^{-12}} \\approx ${sq(E, "N/C")}.$$

**检验。** 两板间是匀强电场：结果中没有距离。✓`,
          )
        : t(
            `A pillbox through the sheet, with ends of area $A$, encloses $\\sigma A$; the flux leaves through both ends: $2EA = \\frac{\\sigma A}{\\varepsilon_0}$.

$$E = \\frac{\\sigma}{2\\varepsilon_0} = \\frac{${f.sigma} \\times 10^{-6}}{2 \\times 8.85 \\times 10^{-12}} \\approx ${sq(E, "N/C")}.$$

**Check.** The distance, $2\\ \\mathrm{cm}$, does not enter: a large sheet's field is the same at every distance. ✓`,
            `取穿过平面的扁圆柱，端面面积为 $A$，包围电荷 $\\sigma A$；通量从两个端面穿出：$2EA = \\frac{\\sigma A}{\\varepsilon_0}$。

$$E = \\frac{\\sigma}{2\\varepsilon_0} = \\frac{${f.sigma} \\times 10^{-6}}{2 \\times 8.85 \\times 10^{-12}} \\approx ${sq(E, "N/C")}.$$

**检验。** 距离 $2\\ \\mathrm{cm}$ 没有用到：大平面的电场在各处相同。✓`,
          ),
    );
    return pair ? problem : drawn(problem, planeFigure);
  },
};

/** gaussLaw teaches electric flux and Gauss's law, with the fields of a sphere, a line and a plane. */
export const gaussLaw: TopicDef = {
  id: "gausss-law",
  title: t("Gauss's Law", "高斯定理"),
  summary: t(
    "Find electric flux, apply Gauss's law, and use symmetric Gaussian surfaces to find the fields of a charged sphere, a long line and a large plane.",
    "计算电通量，应用高斯定理，并用对称的高斯面求带电球体、无限长直线和无限大平面的电场。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electric-field-of-continuous-charge-distributions", "electric-field-lines"],
  encompasses: [],
  intro: t(
    `Integrating piece by piece works, but it is slow. Gauss found a shortcut: the total flux of field out of any closed surface depends only on the charge inside.

When a charge distribution has symmetry, a sphere, a long cylinder or a flat sheet, a well-chosen surface turns Gauss's law into a one-line calculation of the field.

In this lesson we calculate flux and use Gauss's law to find fields.`,
    `逐段积分可行，但很慢。高斯找到了一条捷径：穿出任意闭合曲面的电通量只取决于面内的电荷。

当电荷分布具有对称性，如球、长圆柱或平面时，选好高斯面，高斯定理就把电场的计算变成一行式子。

这节课计算电通量，并用高斯定理求电场。`,
  ),
  knowledgePoints: [fluxAndGauss, chargedSphere, lineAndPlane],
};

// ---------------------------------------------------------------- conductors in electrostatic equilibrium

/** shellFigure draws a conducting shell around a charge q at its centre, with a Gaussian surface inside the metal. */
const shellFigure = fig(
  gauss({ kind: "shell", charge: "q" }),
  "A thick conducting spherical shell with inner radius a and outer radius b, a point charge q at its centre, and a dashed spherical surface inside the metal.",
  "内半径为 a、外半径为 b 的导体厚球壳，球心有点电荷 q，金属内部画有一个虚线球面。",
);

/** shellCases are the charge at the centre and the shell's own net charge, in μC, and which surface's charge is asked. */
const shellCases: readonly (readonly [number, number, "inner" | "outer"])[] = [
  [3, 5, "outer"],
  [3, 5, "inner"],
  [-2, 6, "outer"],
  [4, -1, "outer"],
  [-5, -3, "inner"],
  [6, 0, "outer"],
  [2, -7, "outer"],
  [-4, 4, "outer"],
  [7, 2, "inner"],
  [-1, 9, "outer"],
  [5, -5, "outer"],
  [-6, 3, "inner"],
];

const shellCharges: KnowledgePointDef = {
  id: "charges-on-conducting-shells",
  title: t("Charges on a conducting shell", "导体球壳上的电荷"),
  explanation: t(
    `In **electrostatic equilibrium** the field inside the metal of a conductor is zero: otherwise its free electrons would move. Any extra charge therefore lies on its surfaces.

A conducting shell with net charge $Q_s$ surrounds a point charge $q$ at its centre. Take a Gaussian surface **inside the metal**: $E = 0$ there, so the charge it encloses is zero.

{{figure 0}}

- The **inner** surface carries $-q$, the charge **induced** by $q$.
- The **outer** surface carries the rest of the shell's charge: $Q_s - (-q) = Q_s + q$.

> **Watch out.** The shell's own charge does not all go to its outer surface when a charge sits inside: the outer surface carries $Q_s + q$.`,
    `在**静电平衡**时，导体金属内部的电场为零，否则其中的自由电子会移动。所以导体多余的电荷只分布在表面上。

带净电荷 $Q_s$ 的导体球壳，球心处有点电荷 $q$。在**金属内部**取高斯面：那里 $E = 0$，所以它包围的电荷为零。

{{figure 0}}

- **内表面**带 $-q$，是 $q$ **感应**出的电荷。
- **外表面**带球壳其余的电荷：$Q_s - (-q) = Q_s + q$。

> **注意。** 腔内有电荷时，球壳自身的电荷并不都在外表面：外表面带的是 $Q_s + q$。`,
  ),
  figures: [shellFigure],
  generate(rng) {
    const [q, Qs, which] = rng.cycle(shellCases);
    const inner = -q;
    const outer = Qs + q;
    const answer = which === "inner" ? inner : outer;
    return drawn(
      ask(
        t(
          `A thick conducting spherical shell carries a net charge of $${Qs}\\ \\mu\\mathrm{C}$. A point charge of $${q}\\ \\mu\\mathrm{C}$ is placed at its centre. What charge is on the shell's ${which} surface?`,
          `一个导体厚球壳带净电荷 $${Qs}\\ \\mu\\mathrm{C}$，在它的球心放一个 $${q}\\ \\mu\\mathrm{C}$ 的点电荷。球壳${which === "inner" ? "内" : "外"}表面带电多少？`,
        ),
        answer,
        "µC",
        which === "inner"
          ? [
              slip(
                q,
                t(
                  "The inner surface carries the opposite of $q$, so that no field enters the metal.",
                  "内表面带与 $q$ 等量异号的电荷，使金属内无电场。",
                ),
              ),
              slip(0, t("The inner surface is not neutral: $q$ induces $-q$ on it.", "内表面并非不带电：$q$ 在其上感应出 $-q$。")),
            ]
          : [
              slip(
                Qs,
                t(
                  "The outer surface carries $Q_s + q$: the inner surface took $-q$ from the shell.",
                  "外表面带 $Q_s + q$：内表面从球壳中取走了 $-q$。",
                ),
              ),
              slip(
                Qs - q,
                t(
                  "The inner surface holds $-q$, so the outer holds $Q_s - (-q) = Q_s + q$.",
                  "内表面带 $-q$，所以外表面带 $Q_s - (-q) = Q_s + q$。",
                ),
              ),
            ],
        t(
          `A Gaussian surface inside the metal has $E = 0$ on it, so it encloses no net charge: the inner surface carries $-q = ${inner}\\ \\mu\\mathrm{C}$.

The shell's total is $${Qs}\\ \\mu\\mathrm{C}$, so the outer surface carries $Q_s + q = ${Qs} + (${q}) = ${outer}\\ \\mu\\mathrm{C}$. The ${which} surface carries $${answer}\\ \\mu\\mathrm{C}$.

**Check.** Inner plus outer, $${inner} + (${outer}) = ${Qs}\\ \\mu\\mathrm{C}$, is the shell's net charge. ✓`,
          `金属内部的高斯面上 $E = 0$，所以它包围的净电荷为零：内表面带 $-q = ${inner}\\ \\mu\\mathrm{C}$。

球壳总电荷为 $${Qs}\\ \\mu\\mathrm{C}$，所以外表面带 $Q_s + q = ${Qs} + (${q}) = ${outer}\\ \\mu\\mathrm{C}$。${which === "inner" ? "内" : "外"}表面带 $${answer}\\ \\mu\\mathrm{C}$。

**检验。** 内外表面之和 $${inner} + (${outer}) = ${Qs}\\ \\mu\\mathrm{C}$，等于球壳的净电荷。✓`,
        ),
      ),
      shellFigure,
    );
  },
};

/** shellFieldCases are q and Q_s in μC, the radii a and b and the distance r in m. */
const shellFieldCases: readonly (readonly [number, number, number, number, number])[] = [
  [2, 4, 0.1, 0.15, 0.05],
  [2, 4, 0.1, 0.15, 0.12],
  [2, 4, 0.1, 0.15, 0.3],
  [-3, 5, 0.2, 0.25, 0.5],
  [5, -1, 0.1, 0.2, 0.08],
  [1, 3, 0.05, 0.1, 0.4],
  [6, 0, 0.3, 0.35, 0.6],
  [-2, -2, 0.1, 0.12, 0.11],
  [4, 2, 0.2, 0.3, 0.1],
  [3, -6, 0.15, 0.2, 0.25],
  [-5, 1, 0.1, 0.2, 0.05],
  [8, 2, 0.2, 0.25, 1.0],
];

const shellField: KnowledgePointDef = {
  id: "field-around-a-conducting-shell",
  title: t("The field in and around a conducting shell", "导体球壳内外的电场"),
  explanation: t(
    `For a conducting shell of radii $a < b$ with net charge $Q_s$, and a point charge $q$ at its centre, a Gaussian sphere of radius $r$ gives the field in each region:

| region | charge enclosed | field |
| :--- | :--- | :--- |
| cavity, $r < a$ | $q$ | $\\frac{kq}{r^{2}}$ |
| metal, $a < r < b$ | $q - q = 0$ | $0$ |
| outside, $r > b$ | $q + Q_s$ | $\\frac{k(q + Q_s)}{r^{2}}$ |

Outside, the shell acts as if all the charge were at the centre. Inside the cavity, the shell's own charge gives no field: a uniform spherical layer of charge gives none within it.

> **Watch out.** The field is zero in the **metal**, not in the cavity when a charge sits there; and outside, use the total charge $q + Q_s$.`,
    `内外半径为 $a < b$、带净电荷 $Q_s$ 的导体球壳，球心有点电荷 $q$。取半径为 $r$ 的高斯球面，各区域的电场为：

| 区域 | 包围的电荷 | 电场 |
| :--- | :--- | :--- |
| 空腔 $r < a$ | $q$ | $\\frac{kq}{r^{2}}$ |
| 金属 $a < r < b$ | $q - q = 0$ | $0$ |
| 外部 $r > b$ | $q + Q_s$ | $\\frac{k(q + Q_s)}{r^{2}}$ |

在外部，球壳如同全部电荷集中在球心。在空腔里，球壳自身的电荷不产生电场：均匀的球面电荷层在其内部的电场为零。

> **注意。** 电场为零的是**金属内部**；腔内有电荷时空腔中电场不为零。在外部要用总电荷 $q + Q_s$。`,
  ),
  generate(rng) {
    const [q, Qs, a, b, r] = rng.cycle(shellFieldCases);
    const region = r < a ? "cavity" : r < b ? "metal" : "outside";
    const enclosed = region === "cavity" ? q : region === "metal" ? 0 : q + Qs;
    const E = Math.abs((k * enclosed * 1e-6) / (r * r));
    const regionText = {
      cavity: t("in the cavity", "空腔内"),
      metal: t("inside the metal", "金属内部"),
      outside: t("outside the shell", "球壳外"),
    }[region];
    const mistakes =
      region === "metal"
        ? [
            slip(
              Math.abs((k * q * 1e-6) / (r * r)),
              t("Inside the metal of a conductor in equilibrium the field is zero.", "静电平衡时导体金属内部的电场为零。"),
            ),
          ]
        : region === "cavity"
          ? [
              slip(
                0,
                t(
                  "Only the metal has zero field; the charge in the cavity makes a field there.",
                  "只有金属内部电场为零；腔内电荷在空腔中产生电场。",
                ),
              ),
              slip(
                Math.abs((k * (q + Qs) * 1e-6) / (r * r)),
                t("The shell's charge gives no field inside it; only $q$ counts.", "球壳的电荷在其内部不产生电场；只计 $q$。"),
              ),
            ]
          : [
              slip(
                Math.abs((k * q * 1e-6) / (r * r)),
                t("Outside, the shell's charge counts too: use $q + Q_s$.", "在外部，球壳的电荷也要计入：用 $q + Q_s$。"),
              ),
              slip(
                Math.abs((k * Qs * 1e-6) / (r * r)),
                t("Outside, the charge at the centre counts too: use $q + Q_s$.", "在外部，球心的电荷也要计入：用 $q + Q_s$。"),
              ),
            ];
    return drawn(
      ask(
        t(
          `A point charge of $${q}\\ \\mu\\mathrm{C}$ sits at the centre of a conducting spherical shell of inner radius $${a}\\ \\mathrm{m}$ and outer radius $${b}\\ \\mathrm{m}$, which carries a net charge of $${Qs}\\ \\mu\\mathrm{C}$. What is the field strength $${r}\\ \\mathrm{m}$ from the centre?${takeK.en}`,
          `点电荷 $${q}\\ \\mu\\mathrm{C}$ 位于内半径 $${a}\\ \\mathrm{m}$、外半径 $${b}\\ \\mathrm{m}$ 的导体球壳的球心，球壳带净电荷 $${Qs}\\ \\mu\\mathrm{C}$。距球心 $${r}\\ \\mathrm{m}$ 处的电场强度是多少？${takeK["zh-CN"]}`,
        ),
        E,
        "N/C",
        mistakes,
        t(
          `$r = ${r}\\ \\mathrm{m}$ is ${regionText.en}, so a Gaussian sphere of that radius encloses $${region === "cavity" ? "q" : region === "metal" ? "q + (-q)" : "q + Q_s"} = ${enclosed}\\ \\mu\\mathrm{C}$.

${region === "metal" ? "With no charge enclosed, the field is zero: $E = 0$, as it must be inside a conductor in equilibrium." : `$$E = \\frac{k|q_{\\text{enc}}|}{r^{2}} = \\frac{9.0 \\times 10^{9} \\times ${Math.abs(enclosed)} \\times 10^{-6}}{${r}^{2}} \\approx ${sq(E, "N/C")}.$$`}

**Check.** ${region === "metal" ? "The free electrons of the metal feel no force, so they stay still. ✓" : `The field points ${enclosed > 0 ? "outward, the enclosed charge being positive" : "inward, the enclosed charge being negative"}. ✓`}`,
          `$r = ${r}\\ \\mathrm{m}$ 在${regionText["zh-CN"]}，以此为半径的高斯球面包围 $${region === "cavity" ? "q" : region === "metal" ? "q + (-q)" : "q + Q_s"} = ${enclosed}\\ \\mu\\mathrm{C}$。

${region === "metal" ? "没有包围电荷，电场为零：$E = 0$，静电平衡的导体内部理应如此。" : `$$E = \\frac{k|q_{\\text{内}}|}{r^{2}} = \\frac{9.0 \\times 10^{9} \\times ${Math.abs(enclosed)} \\times 10^{-6}}{${r}^{2}} \\approx ${sq(E, "N/C")}.$$`}

**检验。** ${region === "metal" ? "金属中的自由电子不受力，保持静止。✓" : `电场${enclosed > 0 ? "向外，因为包围的电荷为正" : "向内，因为包围的电荷为负"}。✓`}`,
        ),
      ),
      shellFigure,
    );
  },
};

const conductorFacts: readonly Fact[] = [
  fact(
    ["What is the electric field inside the metal of a conductor in electrostatic equilibrium?", "静电平衡时，导体金属内部的电场是多少？"],
    ["Zero", "零"],
    [
      ["The same as just outside it", "与紧靠外表面处相同"],
      ["Greatest at the centre", "在中心最大"],
      ["$\\frac{\\sigma}{\\varepsilon_0}$", "$\\frac{\\sigma}{\\varepsilon_0}$"],
    ],
    [
      "If there were a field, the free electrons would move; in equilibrium they are still, so the field is zero.",
      "如果有电场，自由电子就会移动；静电平衡时它们静止，所以电场为零。",
    ],
  ),
  fact(
    ["Where does the extra charge on a solid conductor in equilibrium sit?", "静电平衡时，实心导体上多余的电荷分布在哪里？"],
    ["On its outer surface", "外表面上"],
    [
      ["Spread evenly through its volume", "均匀分布在整个体积内"],
      ["At its centre", "集中在中心"],
      ["Half inside, half on the surface", "一半在内部，一半在表面"],
    ],
    [
      "A Gaussian surface just inside the surface has $E = 0$ on it, so it encloses no charge: all the charge is on the surface.",
      "紧贴表面内侧的高斯面上 $E = 0$，所以它不包围电荷：全部电荷在表面上。",
    ],
  ),
  fact(
    ["Just outside a charged conductor in equilibrium, which way does the field point?", "静电平衡的带电导体表面外侧，电场方向如何？"],
    ["Perpendicular to the surface", "垂直于表面"],
    [
      ["Along the surface", "沿着表面"],
      ["At $45^{\\circ}$ to the surface", "与表面成 $45^{\\circ}$"],
      ["It depends on the conductor's shape", "取决于导体的形状"],
    ],
    [
      "A component along the surface would push charges along it; in equilibrium none is left, so the field is perpendicular: the surface is an equipotential.",
      "沿表面的分量会推动电荷沿表面移动；静电平衡时它不存在，所以电场垂直于表面：表面是等势面。",
    ],
  ),
  fact(
    [
      "What is the field just outside a conductor where its surface charge density is $\\sigma$?",
      "导体表面电荷面密度为 $\\sigma$ 处，紧靠表面外侧的电场是多少？",
    ],
    ["$\\frac{\\sigma}{\\varepsilon_0}$", "$\\frac{\\sigma}{\\varepsilon_0}$"],
    [
      ["$\\frac{\\sigma}{2\\varepsilon_0}$", "$\\frac{\\sigma}{2\\varepsilon_0}$"],
      ["$0$", "$0$"],
      ["$\\frac{2\\sigma}{\\varepsilon_0}$", "$\\frac{2\\sigma}{\\varepsilon_0}$"],
    ],
    [
      "A pillbox across the surface has flux only through its outer end, since the field inside the metal is zero: $EA = \\frac{\\sigma A}{\\varepsilon_0}$.",
      "穿过表面的扁圆柱只有外端面有通量，因为金属内电场为零：$EA = \\frac{\\sigma A}{\\varepsilon_0}$。",
    ],
  ),
  fact(
    ["On a charged pear-shaped conductor, where is the surface charge density greatest?", "梨形带电导体上，哪里的电荷面密度最大？"],
    ["At the sharpest point", "最尖的地方"],
    [
      ["On the flattest part", "最平坦的地方"],
      ["It is the same everywhere", "处处相同"],
      ["Where the conductor is thickest", "导体最粗的地方"],
    ],
    [
      "The whole surface is at one potential, and for that the charge crowds where the curvature is greatest; that is why sharp points discharge into the air.",
      "整个表面电势相同，为此电荷聚集在曲率最大处；这就是尖端放电的原因。",
    ],
  ),
  fact(
    [
      "A hollow metal box with no charge inside it is placed in a strong external field. What is the field in the empty space inside?",
      "把内部没有电荷的空心金属盒放进强电场中。盒内空腔的电场是多少？",
    ],
    ["Zero", "零"],
    [
      ["The same as the external field", "与外电场相同"],
      ["Half the external field", "外电场的一半"],
      ["Twice the external field", "外电场的两倍"],
    ],
    [
      "Charges induced on the outer surface cancel the field everywhere inside: this is **electrostatic shielding**, the idea of a Faraday cage.",
      "外表面感应出的电荷使内部各处的电场抵消：这就是**静电屏蔽**，法拉第笼的原理。",
    ],
  ),
  fact(
    [
      "A positive charge is brought near, but not touching, a neutral metal sphere. What happens on the sphere?",
      "把正电荷移近（不接触）一个不带电的金属球。金属球上会怎样？",
    ],
    ["Negative charge gathers on the near side, positive on the far side", "近侧聚集负电荷，远侧聚集正电荷"],
    [
      ["The whole sphere becomes negative", "整个球带负电"],
      ["Nothing, since the sphere is neutral", "不变，因为球不带电"],
      ["Positive charge gathers on the near side", "近侧聚集正电荷"],
    ],
    [
      "Free electrons are pulled towards the positive charge, leaving the far side short of electrons; the sphere's net charge stays zero.",
      "自由电子被正电荷吸引到近侧，远侧缺少电子而带正电；金属球的净电荷仍为零。",
    ],
  ),
  fact(
    [
      "A charge $+q$ hangs inside an uncharged hollow conductor without touching it. What is the charge on the conductor's outer surface?",
      "电荷 $+q$ 悬挂在不带电的空心导体内部，不与之接触。导体外表面带多少电荷？",
    ],
    ["$+q$", "$+q$"],
    [
      ["$0$", "$0$"],
      ["$-q$", "$-q$"],
      ["$+2q$", "$+2q$"],
    ],
    [
      "The inner surface takes $-q$, so that no field enters the metal; the conductor being neutral, $+q$ is left on its outer surface.",
      "内表面感应出 $-q$，使金属内无电场；导体整体不带电，所以外表面留下 $+q$。",
    ],
  ),
  fact(
    [
      "The outer surface of a charged hollow conductor is grounded, with a charge $+q$ still inside its cavity. What charge stays on its outer surface?",
      "带电空心导体的外表面接地，腔内仍有电荷 $+q$。外表面上留下多少电荷？",
    ],
    ["None", "零"],
    [
      ["$+q$", "$+q$"],
      ["$-q$", "$-q$"],
      ["The same as before grounding", "与接地前相同"],
    ],
    [
      "Grounding brings the conductor to the earth's potential; the charge on the outer surface flows away, while $-q$ stays on the inner surface, held by $+q$.",
      "接地使导体与大地等势；外表面的电荷流走，而内表面的 $-q$ 被腔内的 $+q$ 吸引而留下。",
    ],
  ),
  fact(
    ["How does the potential vary inside a charged solid conductor in equilibrium?", "静电平衡的带电实心导体内部，电势如何变化？"],
    ["It is the same everywhere, equal to the surface's", "处处相同，等于表面的电势"],
    [
      ["It is zero everywhere", "处处为零"],
      ["It is greatest at the centre", "中心最高"],
      ["It falls towards the centre", "向中心逐渐降低"],
    ],
    [
      "With $E = 0$ inside, $\\Delta V = -\\int \\vec E \\cdot d\\vec l = 0$ between any two points: the conductor is an equipotential body, not necessarily at zero.",
      "内部 $E = 0$，任意两点间 $\\Delta V = -\\int \\vec E \\cdot d\\vec l = 0$：导体是等势体，但电势不一定为零。",
    ],
  ),
];

const conductorFactsKp: KnowledgePointDef = {
  id: "properties-of-conductors",
  title: t("Properties of conductors in equilibrium", "静电平衡导体的性质"),
  explanation: t(
    `A conductor reaches **electrostatic equilibrium** within a tiny fraction of a second, once its free charges stop moving. Then:

1. the field inside the metal is **zero**;
2. any net charge lies on its **surfaces**;
3. the field just outside is **perpendicular** to the surface, of size $\\frac{\\sigma}{\\varepsilon_0}$;
4. the whole conductor is at **one potential**;
5. charge crowds where the surface curves most sharply.

An external charge **induces** opposite charge on the near side of a conductor and like charge on the far side. A closed conducting shell **shields** its inside from outside fields.

> **Watch out.** "The field is zero" means inside the metal; an empty cavity is also field-free, but a cavity with a charge in it is not.`,
    `导体在极短时间内自由电荷停止移动，达到**静电平衡**。这时：

1. 金属内部电场为**零**；
2. 净电荷只分布在**表面**；
3. 表面外侧的电场**垂直**于表面，大小为 $\\frac{\\sigma}{\\varepsilon_0}$；
4. 整个导体是**等势体**；
5. 表面弯曲越厉害处电荷越密。

外部电荷在导体近侧**感应**出异号电荷，远侧出现同号电荷。闭合导体壳能使内部不受外电场影响，即**静电屏蔽**。

> **注意。** "电场为零"指金属内部；空的空腔中电场也为零，但腔内有电荷时空腔中的电场不为零。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(conductorFacts),
      t(
        "In equilibrium the free charges are still, so there is no field in the metal and none along its surface.",
        "静电平衡时自由电荷静止，所以金属内部和沿表面方向都没有电场。",
      ),
    );
  },
};

/** conductors teaches conductors in electrostatic equilibrium: their fields, surface charges and induced charges. */
export const conductors: TopicDef = {
  id: "conductors-in-electrostatic-equilibrium",
  title: t("Conductors in Electrostatic Equilibrium", "静电平衡中的导体"),
  summary: t(
    "Use Gauss's law to find the charges on the surfaces of conducting shells and the fields around them, and describe induced charges and shielding.",
    "用高斯定理求导体球壳各表面的电荷及其周围的电场，描述感应电荷和静电屏蔽。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["gausss-law"],
  encompasses: [{ topic: "gausss-law", weight: 0.3 }],
  intro: t(
    `Sit in a car during a thunderstorm and you are safe even if lightning strikes it: the charge runs over the metal body, and the field inside stays zero.

Conductors are full of free electrons, which move until the field inside the metal vanishes. That one fact, together with Gauss's law, tells where every charge on a conductor must go.

In this lesson we find the charges and fields of conductors in electrostatic equilibrium.`,
    `雷雨天坐在汽车里，即使被闪电击中也是安全的：电荷沿金属车身流走，车内的电场仍为零。

导体中有大量自由电子，它们会一直移动，直到金属内部的电场消失。这一事实加上高斯定理，就能确定导体上每一份电荷的去处。

这节课求静电平衡导体上的电荷和电场。`,
  ),
  knowledgePoints: [shellCharges, shellField, conductorFactsKp],
};

// ---------------------------------------------------------------- potential by integration

/** power writes a·x^n as LaTeX, x^1 as x. */
const power = (a: number, n: number) => `${a === 1 ? "" : a}x${n === 1 ? "" : `^{${n}}`}`;

/** fieldCases are a field E = a·xⁿ along x in N/C, and the points A and B in m. */
const fieldCases: readonly (readonly [number, number, number, number])[] = [
  [200, 1, 1, 3],
  [50, 2, 0, 2],
  [30, 3, 1, 2],
  [400, 1, 0.5, 1.5],
  [120, 2, 1, 4],
  [10, 3, 0, 3],
  [600, 1, 2, 1],
  [80, 2, 3, 1],
  [250, 1, 0, 4],
  [24, 3, 2, 0],
  [150, 2, 0.5, 2.5],
  [900, 1, 1, 0.2],
];

const potentialFromField: KnowledgePointDef = {
  id: "potential-difference-from-a-field",
  title: t("Potential difference from a field, V = −∫E·dl", "由电场求电势差：V = −∫E·dl"),
  explanation: t(
    `The potential difference between two points is the work per unit charge done **against** the field in moving between them:

$$V_B - V_A = -\\int_A^B \\vec E \\cdot d\\vec l.$$

For a field along the $x$-axis, $E_x(x)$, this is $V_B - V_A = -\\int_{x_A}^{x_B} E_x\\,dx$, the negative of the area under the $E_x$–$x$ graph. In a uniform field it reduces to $-E\\,\\Delta x$.

For example, with $E_x = 200x\\ \\mathrm{N/C}$ from $x = 1\\ \\mathrm{m}$ to $3\\ \\mathrm{m}$: $V_B - V_A = -[100x^{2}]_{1}^{3} = -800\\ \\mathrm{V}$.

> **Watch out.** Mind the minus sign: moving **along** the field, the potential **falls**.`,
    `两点间的电势差等于把单位电荷从一点移到另一点时**克服**电场力做的功：

$$V_B - V_A = -\\int_A^B \\vec E \\cdot d\\vec l.$$

若电场沿 $x$ 轴，为 $E_x(x)$，则 $V_B - V_A = -\\int_{x_A}^{x_B} E_x\\,dx$，即 $E_x$–$x$ 图线下面积的相反数。在匀强电场中它化为 $-E\\,\\Delta x$。

例如 $E_x = 200x\\ \\mathrm{N/C}$，从 $x = 1\\ \\mathrm{m}$ 到 $3\\ \\mathrm{m}$：$V_B - V_A = -[100x^{2}]_{1}^{3} = -800\\ \\mathrm{V}$。

> **注意。** 别丢负号：**顺着**电场线移动，电势**降低**。`,
  ),
  generate(rng) {
    const [a, n, xA, xB] = rng.cycle(fieldCases);
    const integral = (a * (xB ** (n + 1) - xA ** (n + 1))) / (n + 1);
    const dV = -integral;
    return ask(
      t(
        `The electric field along the $x$-axis is $E_x = ${power(a, n)}$, with $E_x$ in $\\mathrm{N/C}$ and $x$ in metres. Point A is at $x = ${xA}\\ \\mathrm{m}$ and point B at $x = ${xB}\\ \\mathrm{m}$. What is $V_B - V_A$?`,
        `沿 $x$ 轴的电场为 $E_x = ${power(a, n)}$（$E_x$ 的单位为 $\\mathrm{N/C}$，$x$ 的单位为米）。A 点在 $x = ${xA}\\ \\mathrm{m}$，B 点在 $x = ${xB}\\ \\mathrm{m}$。$V_B - V_A$ 是多少？`,
      ),
      dV,
      "V",
      [
        slip(
          integral,
          t("$V_B - V_A = -\\int E\\,dx$: the potential falls along the field.", "$V_B - V_A = -\\int E\\,dx$：沿电场方向电势降低。"),
        ),
        slip(
          -a * (xB ** n - xA ** n),
          t("Integrate the field; do not just take the difference of its values.", "要对电场积分，不是取两点电场值之差。"),
        ),
        slip(
          -a * xB ** n * (xB - xA),
          t("The field changes along the way: integrate rather than multiply.", "电场沿途在变：要积分，不能直接相乘。"),
        ),
      ],
      t(
        `Integrate the field from A to B:

$$\\int_{${xA}}^{${xB}} ${power(a, n)}\\,dx = \\left[\\frac{${a}}{${n + 1}}x^{${n + 1}}\\right]_{${xA}}^{${xB}} = \\frac{${a}}{${n + 1}}\\left(${xB}^{${n + 1}} - ${xA}^{${n + 1}}\\right) \\approx ${s(integral)}\\ \\mathrm{V},$$

so $V_B - V_A = -\\int_A^B E_x\\,dx \\approx ${sq(dV, "V")}$.

**Check.** ${xB > xA ? "B lies further along the field than A, so its potential is lower: the answer is negative." : "B lies back against the field from A, so its potential is higher: the answer is positive."} ✓`,
        `从 A 到 B 对电场积分：

$$\\int_{${xA}}^{${xB}} ${power(a, n)}\\,dx = \\left[\\frac{${a}}{${n + 1}}x^{${n + 1}}\\right]_{${xA}}^{${xB}} = \\frac{${a}}{${n + 1}}\\left(${xB}^{${n + 1}} - ${xA}^{${n + 1}}\\right) \\approx ${s(integral)}\\ \\mathrm{V},$$

所以 $V_B - V_A = -\\int_A^B E_x\\,dx \\approx ${sq(dV, "V")}$。

**检验。** ${xB > xA ? "B 比 A 更顺着电场方向，电势较低：答案为负。" : "B 在 A 逆着电场方向的一侧，电势较高：答案为正。"}✓`,
      ),
    );
  },
};

/** RingSphereCase is a ring with charge Q in μC, radius R and axial distance x in m; a conducting sphere at r; or an insulating sphere's centre. */
type RingSphereCase =
  | { readonly kind: "ring"; readonly q: number; readonly R: number; readonly x: number }
  | { readonly kind: "conductor"; readonly q: number; readonly R: number; readonly r: number }
  | { readonly kind: "centre"; readonly q: number; readonly R: number };

const ringSphereCases: readonly RingSphereCase[] = [
  { kind: "ring", q: 2, R: 0.3, x: 0.4 },
  { kind: "conductor", q: 3, R: 0.1, r: 0.3 },
  { kind: "ring", q: 5, R: 0.1, x: 0 },
  { kind: "conductor", q: 4, R: 0.2, r: 0.1 },
  { kind: "centre", q: 6, R: 0.2 },
  { kind: "ring", q: -3, R: 0.05, x: 0.12 },
  { kind: "conductor", q: -2, R: 0.05, r: 0.5 },
  { kind: "ring", q: 8, R: 0.6, x: 0.8 },
  { kind: "centre", q: 2, R: 0.1 },
  { kind: "conductor", q: 9, R: 0.3, r: 0.15 },
  { kind: "ring", q: 1.5, R: 0.2, x: 0.15 },
  { kind: "centre", q: -4, R: 0.3 },
];

const ringAndSpherePotential: KnowledgePointDef = {
  id: "potential-of-a-ring-and-a-sphere",
  title: t("Potentials of a ring and a sphere", "圆环和球的电势"),
  explanation: t(
    `Potential is a **scalar**, so the potentials of the pieces simply add, $V = \\int \\frac{k\\,dq}{r}$, with no components to resolve.

- **Ring** of radius $R$, on its axis at distance $x$: every piece is $\\sqrt{x^{2} + R^{2}}$ away, so $V = \\frac{kQ}{\\sqrt{x^{2} + R^{2}}}$. At the centre, $V = \\frac{kQ}{R}$ although $E = 0$.
- **Conducting sphere** of radius $R$: outside, $V = \\frac{kQ}{r}$; on and inside it the potential is constant, $V = \\frac{kQ}{R}$.
- **Uniformly charged insulating sphere**: integrating $E$ in from infinity, $V = \\frac{kQ}{2R}\\left(3 - \\frac{r^{2}}{R^{2}}\\right)$ inside, $\\frac{3kQ}{2R}$ at the centre.

> **Watch out.** A zero field does not mean a zero potential: inside a charged conductor $E = 0$, but $V = \\frac{kQ}{R}$.`,
    `电势是**标量**，各小段电荷的电势直接相加，$V = \\int \\frac{k\\,dq}{r}$，无需分解分量。

- 半径为 $R$ 的**圆环**轴线上距环心 $x$ 处：各小段都相距 $\\sqrt{x^{2} + R^{2}}$，所以 $V = \\frac{kQ}{\\sqrt{x^{2} + R^{2}}}$。环心处 $E = 0$，但 $V = \\frac{kQ}{R}$。
- 半径为 $R$ 的**导体球**：球外 $V = \\frac{kQ}{r}$；球面上和球内电势不变，$V = \\frac{kQ}{R}$。
- **均匀带电的绝缘球体**：从无穷远把 $E$ 积分到球内，得 $V = \\frac{kQ}{2R}\\left(3 - \\frac{r^{2}}{R^{2}}\\right)$，球心处为 $\\frac{3kQ}{2R}$。

> **注意。** 电场为零不等于电势为零：带电导体内部 $E = 0$，但 $V = \\frac{kQ}{R}$。`,
  ),
  generate(rng) {
    const f = rng.cycle(ringSphereCases);
    const Qc = f.q * 1e-6;
    if (f.kind === "ring") {
      const r = Math.sqrt(f.x * f.x + f.R * f.R);
      const V = (k * Qc) / r;
      return drawn(
        ask(
          t(
            `A ring of radius $${f.R}\\ \\mathrm{m}$ carries $${f.q}\\ \\mu\\mathrm{C}$. What is the potential on its axis${f.x === 0 ? " at its centre" : `, $${f.x}\\ \\mathrm{m}$ from its centre`}, taking $V = 0$ far away?${takeK.en}`,
            `半径为 $${f.R}\\ \\mathrm{m}$ 的圆环带电 $${f.q}\\ \\mu\\mathrm{C}$。取无穷远处电势为零，其轴线上${f.x === 0 ? "环心处" : `距环心 $${f.x}\\ \\mathrm{m}$ 处`}的电势是多少？${takeK["zh-CN"]}`,
          ),
          V,
          "V",
          [
            ...(f.x === 0
              ? [slip(0, t("The field at the centre is zero, but the potential is not.", "环心处电场为零，但电势不为零。"))]
              : [
                  slip(
                    (k * Qc * f.x) / r ** 3,
                    t(
                      "That is the field's formula; potential is a scalar: $V = \\frac{kQ}{r}$.",
                      "那是电场的公式；电势是标量：$V = \\frac{kQ}{r}$。",
                    ),
                  ),
                  slip(
                    (k * Qc) / f.x,
                    t(
                      "Every piece is $\\sqrt{x^{2} + R^{2}}$ from the point, not $x$.",
                      "各小段到该点的距离是 $\\sqrt{x^{2} + R^{2}}$，不是 $x$。",
                    ),
                  ),
                ]),
          ],
          t(
            `Every piece of the ring is the same distance from the point: $r = \\sqrt{x^{2} + R^{2}} = \\sqrt{${f.x}^{2} + ${f.R}^{2}} \\approx ${s(r)}\\ \\mathrm{m}$. Potentials are scalars and add directly:

$$V = \\frac{kQ}{\\sqrt{x^{2} + R^{2}}} = \\frac{9.0 \\times 10^{9} \\times ${f.q} \\times 10^{-6}}{${s(r)}} \\approx ${sq(V, "V")}.$$

**Check.** The potential has the sign of the charge, ${f.q > 0 ? "positive" : "negative"}, and is greatest in size at the centre, where $r = R$. ✓`,
            `圆环上每一小段到该点的距离相同：$r = \\sqrt{x^{2} + R^{2}} = \\sqrt{${f.x}^{2} + ${f.R}^{2}} \\approx ${s(r)}\\ \\mathrm{m}$。电势是标量，直接相加：

$$V = \\frac{kQ}{\\sqrt{x^{2} + R^{2}}} = \\frac{9.0 \\times 10^{9} \\times ${f.q} \\times 10^{-6}}{${s(r)}} \\approx ${sq(V, "V")}.$$

**检验。** 电势与电荷同号，为${f.q > 0 ? "正" : "负"}；在环心 $r = R$ 处绝对值最大。✓`,
          ),
        ),
        ringFigure,
      );
    }
    if (f.kind === "conductor") {
      const inside = f.r < f.R;
      const V = (k * Qc) / (inside ? f.R : f.r);
      return ask(
        t(
          `A conducting sphere of radius $${f.R}\\ \\mathrm{m}$ carries $${f.q}\\ \\mu\\mathrm{C}$. What is the potential $${f.r}\\ \\mathrm{m}$ from its centre, taking $V = 0$ far away?${takeK.en}`,
          `半径为 $${f.R}\\ \\mathrm{m}$ 的导体球带电 $${f.q}\\ \\mu\\mathrm{C}$。取无穷远处电势为零，距球心 $${f.r}\\ \\mathrm{m}$ 处的电势是多少？${takeK["zh-CN"]}`,
        ),
        V,
        "V",
        inside
          ? [
              slip(
                0,
                t(
                  "The field inside is zero, so the potential is constant, equal to the surface's, not zero.",
                  "球内电场为零，所以电势不变，等于球面电势，而不是零。",
                ),
              ),
              slip(
                (k * Qc) / f.r,
                t("Inside, the potential stays at its surface value $\\frac{kQ}{R}$.", "在球内，电势保持球面的值 $\\frac{kQ}{R}$。"),
              ),
            ]
          : [
              slip(
                (k * Qc) / f.R,
                t("Outside, use the distance from the centre, $\\frac{kQ}{r}$.", "在球外，要用到球心的距离：$\\frac{kQ}{r}$。"),
              ),
              slip(
                (k * Qc) / (f.r * f.r),
                t("Potential falls as $\\frac{1}{r}$, not $\\frac{1}{r^{2}}$.", "电势按 $\\frac{1}{r}$ 变化，不是 $\\frac{1}{r^{2}}$。"),
              ),
            ],
        t(
          `${inside ? `The point is inside the conductor, where $E = 0$; so the potential is the same as on the surface, $V = \\frac{kQ}{R}$.` : `Outside, the sphere's field is that of a point charge at the centre, so $V = -\\int_{\\infty}^{r} E\\,dr = \\frac{kQ}{r}$.`}

$$V = \\frac{9.0 \\times 10^{9} \\times ${f.q} \\times 10^{-6}}{${inside ? f.R : f.r}} \\approx ${sq(V, "V")}.$$

**Check.** The potential at the surface is $\\frac{kQ}{R} \\approx ${sq((k * Qc) / f.R, "V")}$, the largest in size; ${inside ? "inside it stays the same" : "farther out it is smaller"}. ✓`,
          `${inside ? `该点在导体内部，那里 $E = 0$，所以电势与球面相同，$V = \\frac{kQ}{R}$。` : `在球外，导体球的电场如同球心处点电荷的电场，所以 $V = -\\int_{\\infty}^{r} E\\,dr = \\frac{kQ}{r}$。`}

$$V = \\frac{9.0 \\times 10^{9} \\times ${f.q} \\times 10^{-6}}{${inside ? f.R : f.r}} \\approx ${sq(V, "V")}.$$

**检验。** 球面电势 $\\frac{kQ}{R} \\approx ${sq((k * Qc) / f.R, "V")}$，绝对值最大；${inside ? "球内保持不变" : "更远处更小"}。✓`,
        ),
      );
    }
    const V = (3 * k * Qc) / (2 * f.R);
    return ask(
      t(
        `An insulating sphere of radius $${f.R}\\ \\mathrm{m}$ carries $${f.q}\\ \\mu\\mathrm{C}$ spread evenly through its volume. What is the potential at its centre, taking $V = 0$ far away?${takeK.en}`,
        `半径为 $${f.R}\\ \\mathrm{m}$ 的绝缘球体，电荷 $${f.q}\\ \\mu\\mathrm{C}$ 均匀分布在整个体积内。取无穷远处电势为零，球心的电势是多少？${takeK["zh-CN"]}`,
      ),
      V,
      "V",
      [
        slip(
          (k * Qc) / f.R,
          t(
            "That is the potential at the surface; it keeps rising inside, since $E \\ne 0$ there.",
            "那是球面的电势；球内 $E \\ne 0$，电势继续升高。",
          ),
        ),
        slip(0, t("The field at the centre is zero, but the potential is not.", "球心处电场为零，但电势不为零。")),
      ],
      t(
        `Integrate the field from infinity to the surface, giving $\\frac{kQ}{R}$, then on through the inside, where $E = \\frac{kQr}{R^{3}}$: $\\int_{0}^{R} \\frac{kQr}{R^{3}}\\,dr = \\frac{kQ}{2R}$ more.

$$V_{\\text{centre}} = \\frac{kQ}{R} + \\frac{kQ}{2R} = \\frac{3kQ}{2R} = \\frac{3 \\times 9.0 \\times 10^{9} \\times ${f.q} \\times 10^{-6}}{2 \\times ${f.R}} \\approx ${sq(V, "V")}.$$

**Check.** It is $1.5$ times the surface potential $${sq((k * Qc) / f.R, "V")}$: the potential keeps changing inside the sphere because the field there is not zero. ✓`,
        `从无穷远把电场积分到球面，得 $\\frac{kQ}{R}$；再在球内积分，那里 $E = \\frac{kQr}{R^{3}}$：又增加 $\\int_{0}^{R} \\frac{kQr}{R^{3}}\\,dr = \\frac{kQ}{2R}$。

$$V_{\\text{心}} = \\frac{kQ}{R} + \\frac{kQ}{2R} = \\frac{3kQ}{2R} = \\frac{3 \\times 9.0 \\times 10^{9} \\times ${f.q} \\times 10^{-6}}{2 \\times ${f.R}} \\approx ${sq(V, "V")}.$$

**检验。** 它是球面电势 $${sq((k * Qc) / f.R, "V")}$ 的 $1.5$ 倍：球内电场不为零，电势继续变化。✓`,
      ),
    );
  },
};

/** gradientCases are a potential V = a·xⁿ + b·x in volts, or V = a/x when n is −1, and the point x₀ in m. */
const gradientCases: readonly (readonly [number, number, number, number])[] = [
  [3, 2, 0, 2],
  [5, 2, -4, 1],
  [2, 3, 0, 1.5],
  [60, -1, 0, 2],
  [-4, 2, 10, 3],
  [1, 3, -12, 2],
  [120, -1, 0, 0.5],
  [8, 2, 6, 0.5],
  [-2, 3, 5, 1],
  [6, 2, -30, 4],
  [90, -1, 0, 3],
  [0.5, 3, 2, 4],
];

const fieldFromPotential: KnowledgePointDef = {
  id: "field-from-potential",
  title: t("The field from the potential, E = −dV/dx", "由电势求电场：E = −dV/dx"),
  explanation: t(
    `Reversing $V = -\\int E\\,dx$, the field is the negative **gradient** of the potential:

$$E_x = -\\frac{dV}{dx}.$$

The field points the way the potential **falls** fastest, and is strong where equipotentials crowd together. In three dimensions, $E_x = -\\frac{\\partial V}{\\partial x}$, and likewise for $y$ and $z$.

For example, if $V = 3x^{2}$ volts, then $E_x = -6x$; at $x = 2\\ \\mathrm{m}$, $E_x = -12\\ \\mathrm{V/m}$: $12\\ \\mathrm{V/m}$ in the $-x$ direction. One volt per metre is one newton per coulomb.

> **Watch out.** The field depends on how fast $V$ changes, not on $V$ itself: where $V$ is largest the field may be zero.`,
    `把 $V = -\\int E\\,dx$ 反过来，电场是电势**梯度**的相反数：

$$E_x = -\\frac{dV}{dx}.$$

电场指向电势**降低**最快的方向；等势面越密处电场越强。在三维中，$E_x = -\\frac{\\partial V}{\\partial x}$，$y$、$z$ 方向同理。

例如 $V = 3x^{2}$（伏特），则 $E_x = -6x$；在 $x = 2\\ \\mathrm{m}$ 处，$E_x = -12\\ \\mathrm{V/m}$，即沿 $-x$ 方向 $12\\ \\mathrm{V/m}$。$1\\ \\mathrm{V/m}$ 等于 $1\\ \\mathrm{N/C}$。

> **注意。** 电场取决于 $V$ 变化的快慢，而不是 $V$ 本身：$V$ 最大的地方电场可能为零。`,
  ),
  generate(rng) {
    const [a, n, b, x0] = rng.cycle(gradientCases);
    const inverse = n === -1;
    const Vtex = inverse ? `\\frac{${a}}{x}` : `${power(a, n)}${b === 0 ? "" : ` ${b > 0 ? "+" : "-"} ${Math.abs(b)}x`}`;
    const slope = inverse ? -a / (x0 * x0) : n * a * x0 ** (n - 1) + b;
    const Ex = -slope;
    const V0 = inverse ? a / x0 : a * x0 ** n + b * x0;
    const dTex = inverse
      ? `-\\frac{${a}}{x^{2}}`
      : `${n * a === 1 ? "" : n * a}${n - 1 === 0 ? "" : n - 1 === 1 ? "x" : `x^{${n - 1}}`}${b === 0 ? "" : ` ${b > 0 ? "+" : "-"} ${Math.abs(b)}`}`;
    return ask(
      t(
        `Along the $x$-axis the potential is $V = ${Vtex}$, with $V$ in volts and $x$ in metres. What is the $x$-component of the electric field at $x = ${x0}\\ \\mathrm{m}$?`,
        `沿 $x$ 轴的电势为 $V = ${Vtex}$（$V$ 的单位为伏特，$x$ 的单位为米）。$x = ${x0}\\ \\mathrm{m}$ 处电场的 $x$ 分量是多少？`,
      ),
      Ex,
      "V/m",
      [
        slip(
          slope,
          t("$E_x = -\\frac{dV}{dx}$: the field points the way the potential falls.", "$E_x = -\\frac{dV}{dx}$：电场指向电势降低的方向。"),
        ),
        ...(V0 !== 0 && V0 !== Ex
          ? [
              slip(
                -V0,
                t(
                  "Differentiate $V$; the field depends on how fast it changes, not on its value.",
                  "要对 $V$ 求导；电场取决于它变化的快慢，而不是它的值。",
                ),
              ),
            ]
          : []),
      ],
      t(
        `Differentiate the potential: $\\frac{dV}{dx} = ${dTex}$, which at $x = ${x0}$ is $${s(slope)}\\ \\mathrm{V/m}$.

$$E_x = -\\frac{dV}{dx} = ${s(Ex)}\\ \\mathrm{V/m},$$

that is, $${s(Math.abs(Ex))}\\ \\mathrm{V/m}$ in the ${Ex > 0 ? "$+x$" : "$-x$"} direction.

**Check.** The potential is ${slope > 0 ? "rising" : "falling"} with $x$ there, so the field points towards ${slope > 0 ? "smaller" : "larger"} $x$. ✓`,
        `对电势求导：$\\frac{dV}{dx} = ${dTex}$，在 $x = ${x0}$ 处为 $${s(slope)}\\ \\mathrm{V/m}$。

$$E_x = -\\frac{dV}{dx} = ${s(Ex)}\\ \\mathrm{V/m},$$

即沿 ${Ex > 0 ? "$+x$" : "$-x$"} 方向 $${s(Math.abs(Ex))}\\ \\mathrm{V/m}$。

**检验。** 该处电势随 $x$ ${slope > 0 ? "升高" : "降低"}，所以电场指向 $x$ ${slope > 0 ? "减小" : "增大"}的方向。✓`,
      ),
    );
  },
};

/** potentialByIntegration teaches potential from fields by integration, the potentials of rings and spheres, and fields from potentials. */
export const potentialByIntegration: TopicDef = {
  id: "potential-by-integration",
  title: t("Electric Potential and Calculus", "电势与微积分"),
  summary: t(
    "Find potential differences by integrating fields, V = −∫E·dl, the potentials of rings and spheres, and fields from potentials, E = −dV/dx.",
    "用积分由电场求电势差 V = −∫E·dl，求圆环和球的电势，并由电势求电场 E = −dV/dx。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["gausss-law", "electric-potential"],
  encompasses: [],
  intro: t(
    `Fields are vectors, with directions to keep track of; potentials are plain numbers that simply add. Calculus connects the two: the potential is an integral of the field, and the field a derivative of the potential.

Often the easiest way to a field is through the potential: add up the potentials, then differentiate.

In this lesson we move between fields and potentials with integrals and derivatives.`,
    `电场是矢量，要顾及方向；电势是标量，可以直接相加。微积分把两者联系起来：电势是电场的积分，电场是电势的导数。

求电场最简便的途径常常是先求电势：把电势加起来，再求导。

这节课用积分和导数在电场与电势之间转换。`,
  ),
  knowledgePoints: [potentialFromField, ringAndSpherePotential, fieldFromPotential],
};

// ---------------------------------------------------------------- capacitance

/** plateCases are the plate area in m², the gap in mm, a voltage in V, and what is asked. */
const plateCases: readonly (readonly [number, number, number, "C" | "Q" | "A"])[] = [
  [0.02, 1, 12, "C"],
  [0.05, 2, 100, "Q"],
  [0.01, 0.5, 9, "C"],
  [0.2, 5, 50, "Q"],
  [0.1, 1, 0, "A"],
  [0.04, 0.2, 6, "C"],
  [0.5, 4, 200, "Q"],
  [0.03, 3, 0, "A"],
  [1.0, 10, 1000, "C"],
  [0.08, 0.8, 24, "Q"],
  [0.25, 2.5, 0, "A"],
  [0.006, 0.3, 5, "C"],
];

const parallelPlates: KnowledgePointDef = {
  id: "capacitance-of-parallel-plates-from-gauss",
  title: t("Capacitance of parallel plates from Gauss's law", "由高斯定理求平行板电容"),
  explanation: t(
    `**Capacitance** is charge per volt, $C = \\frac{Q}{V}$. To find it for any pair of conductors: put $\\pm Q$ on them, find the field with Gauss's law, integrate it to get $V$, and divide.

For plates of area $A$ a gap $d$ apart, the field between is $E = \\frac{\\sigma}{\\varepsilon_0} = \\frac{Q}{\\varepsilon_0 A}$, so $V = Ed = \\frac{Qd}{\\varepsilon_0 A}$ and

$$C = \\frac{\\varepsilon_0 A}{d}.$$

The capacitance depends only on the shape and size of the conductors, not on $Q$ or $V$. Plates of $1\\ \\mathrm{m^{2}}$, $1\\ \\mathrm{mm}$ apart, have only $8.85 \\times 10^{-9}\\ \\mathrm{F}$: the farad is a huge unit.

> **Watch out.** Convert the gap to metres and the area to square metres; capacitances usually come out in $\\mathrm{pF}$ or $\\mathrm{nF}$.`,
    `**电容**是每伏电压所带的电荷量，$C = \\frac{Q}{V}$。求任意一对导体的电容：让它们带 $\\pm Q$，用高斯定理求电场，积分得电压 $V$，再相除。

面积为 $A$、间距为 $d$ 的平行板之间，电场 $E = \\frac{\\sigma}{\\varepsilon_0} = \\frac{Q}{\\varepsilon_0 A}$，所以 $V = Ed = \\frac{Qd}{\\varepsilon_0 A}$，

$$C = \\frac{\\varepsilon_0 A}{d}.$$

电容只取决于导体的形状和大小，与 $Q$、$V$ 无关。面积 $1\\ \\mathrm{m^{2}}$、相距 $1\\ \\mathrm{mm}$ 的两板只有 $8.85 \\times 10^{-9}\\ \\mathrm{F}$：法拉是很大的单位。

> **注意。** 间距化为米、面积化为平方米；电容通常以 $\\mathrm{pF}$ 或 $\\mathrm{nF}$ 为单位。`,
  ),
  generate(rng) {
    const [A, dmm, V, what] = rng.cycle(plateCases);
    const d = dmm / 1000;
    const C = (eps0 * A) / d;
    if (what === "A") {
      const target = r3(C / 1e-12);
      const area = (target * 1e-12 * d) / eps0;
      return ask(
        t(
          `What plate area gives a parallel-plate capacitor of $${target}\\ \\mathrm{pF}$ with a gap of $${dmm}\\ \\mathrm{mm}$ of air?${takeEps.en}`,
          `平行板电容器两板间是空气，间距为 $${dmm}\\ \\mathrm{mm}$。要使电容为 $${target}\\ \\mathrm{pF}$，极板面积应为多少？${takeEps["zh-CN"]}`,
        ),
        area,
        "m^2",
        [
          slip((target * 1e-12 * dmm) / eps0, t("Put the gap in metres.", "间距要化为米。")),
          slip(
            (target * 1e-12) / (eps0 * d),
            t(
              "$C = \\frac{\\varepsilon_0 A}{d}$, so $A = \\frac{Cd}{\\varepsilon_0}$.",
              "$C = \\frac{\\varepsilon_0 A}{d}$，所以 $A = \\frac{Cd}{\\varepsilon_0}$。",
            ),
          ),
        ],
        t(
          `From $C = \\frac{\\varepsilon_0 A}{d}$:

$$A = \\frac{Cd}{\\varepsilon_0} = \\frac{${target} \\times 10^{-12} \\times ${s(d)}}{8.85 \\times 10^{-12}} \\approx ${sq(area, "m^2")}.$$

**Check.** $\\frac{\\varepsilon_0 A}{d}$ with this area gives back $${target}\\ \\mathrm{pF}$. ✓`,
          `由 $C = \\frac{\\varepsilon_0 A}{d}$ 得

$$A = \\frac{Cd}{\\varepsilon_0} = \\frac{${target} \\times 10^{-12} \\times ${s(d)}}{8.85 \\times 10^{-12}} \\approx ${sq(area, "m^2")}.$$

**检验。** 用这个面积算 $\\frac{\\varepsilon_0 A}{d}$，得回 $${target}\\ \\mathrm{pF}$。✓`,
        ),
      );
    }
    if (what === "Q") {
      const Qc = C * V;
      return ask(
        t(
          `A parallel-plate capacitor has plates of area $${A}\\ \\mathrm{m^{2}}$, $${dmm}\\ \\mathrm{mm}$ apart in air. It is connected to $${V}\\ \\mathrm{V}$. What charge is on each plate?${takeEps.en}`,
          `平行板电容器的极板面积为 $${A}\\ \\mathrm{m^{2}}$，两板相距 $${dmm}\\ \\mathrm{mm}$，其间是空气。把它接在 $${V}\\ \\mathrm{V}$ 的电源上。每块极板带电多少？${takeEps["zh-CN"]}`,
        ),
        Qc,
        "C",
        [slip(C / V, t("$Q = CV$: multiply.", "$Q = CV$：相乘。")), slip(C * V * 1000, t("Put the gap in metres.", "间距要化为米。"))],
        t(
          `First the capacitance: $C = \\frac{\\varepsilon_0 A}{d} = \\frac{8.85 \\times 10^{-12} \\times ${A}}{${s(d)}} \\approx ${sq(C, "F")}$.

Then $Q = CV \\approx ${s(C)} \\times ${V} \\approx ${sq(Qc, "C")}$.

**Check.** The field between the plates, $\\frac{V}{d} \\approx ${sq(V / d, "V/m")}$, equals $\\frac{Q}{\\varepsilon_0 A}$, as Gauss's law requires. ✓`,
          `先求电容：$C = \\frac{\\varepsilon_0 A}{d} = \\frac{8.85 \\times 10^{-12} \\times ${A}}{${s(d)}} \\approx ${sq(C, "F")}$。

再求 $Q = CV \\approx ${s(C)} \\times ${V} \\approx ${sq(Qc, "C")}$。

**检验。** 两板间电场 $\\frac{V}{d} \\approx ${sq(V / d, "V/m")}$，等于 $\\frac{Q}{\\varepsilon_0 A}$，与高斯定理相符。✓`,
        ),
      );
    }
    return ask(
      t(
        `A parallel-plate capacitor has plates of area $${A}\\ \\mathrm{m^{2}}$, $${dmm}\\ \\mathrm{mm}$ apart in air. What is its capacitance?${takeEps.en}`,
        `平行板电容器的极板面积为 $${A}\\ \\mathrm{m^{2}}$，两板相距 $${dmm}\\ \\mathrm{mm}$，其间是空气。它的电容是多少？${takeEps["zh-CN"]}`,
      ),
      C,
      "pF",
      [
        slip((eps0 * A) / dmm, t("Put the gap in metres.", "间距要化为米。"), "F"),
        slip(
          (eps0 * d) / A,
          t("$C = \\frac{\\varepsilon_0 A}{d}$: area on top.", "$C = \\frac{\\varepsilon_0 A}{d}$：面积在分子上。"),
          "F",
        ),
      ],
      t(
        `With $\\pm Q$ on the plates, Gauss's law gives $E = \\frac{Q}{\\varepsilon_0 A}$ between them, so $V = Ed$ and $C = \\frac{Q}{V} = \\frac{\\varepsilon_0 A}{d}$.

$$C = \\frac{8.85 \\times 10^{-12} \\times ${A}}{${s(d)}} \\approx ${sq(C, "F")} = ${sq(C / 1e-12, "pF")}.$$

**Check.** Larger plates or a smaller gap would give more capacitance; neither the charge nor the voltage enters. ✓`,
        `两板带 $\\pm Q$ 时，由高斯定理得板间 $E = \\frac{Q}{\\varepsilon_0 A}$，所以 $V = Ed$，$C = \\frac{Q}{V} = \\frac{\\varepsilon_0 A}{d}$。

$$C = \\frac{8.85 \\times 10^{-12} \\times ${A}}{${s(d)}} \\approx ${sq(C, "F")} = ${sq(C / 1e-12, "pF")}.$$

**检验。** 极板越大或间距越小，电容越大；电荷和电压都不出现在式中。✓`,
      ),
    );
  },
};

/** shapeCases are a spherical capacitor (radii a and b in cm), a cylindrical one (a and b in mm, length in m), or an isolated sphere (radius in m). */
type ShapeCase =
  | { readonly kind: "spherical"; readonly a: number; readonly b: number }
  | { readonly kind: "cylindrical"; readonly a: number; readonly b: number; readonly L: number }
  | { readonly kind: "isolated"; readonly R: number };

const shapeCases: readonly ShapeCase[] = [
  { kind: "spherical", a: 10, b: 12 },
  { kind: "cylindrical", a: 1, b: 4, L: 2 },
  { kind: "isolated", R: 0.5 },
  { kind: "spherical", a: 5, b: 6 },
  { kind: "cylindrical", a: 0.5, b: 3, L: 10 },
  { kind: "spherical", a: 20, b: 25 },
  { kind: "isolated", R: 6.4e6 },
  { kind: "cylindrical", a: 2, b: 5, L: 0.5 },
  { kind: "spherical", a: 8, b: 9 },
  { kind: "cylindrical", a: 1.5, b: 6, L: 50 },
  { kind: "isolated", R: 0.1 },
  { kind: "spherical", a: 3, b: 9 },
];

const sphericalCylindrical: KnowledgePointDef = {
  id: "spherical-and-cylindrical-capacitors",
  title: t("Spherical and cylindrical capacitors", "球形和圆柱形电容器"),
  explanation: t(
    `The same recipe, charge, Gauss, integrate, divide, works for other shapes.

**Spherical capacitor**, concentric spheres of radii $a < b$: between them $E = \\frac{kQ}{r^{2}}$, so $V = \\int_a^b \\frac{kQ}{r^{2}}dr = kQ\\left(\\frac{1}{a} - \\frac{1}{b}\\right)$ and

$$C = \\frac{ab}{k(b - a)} = \\frac{4\\pi\\varepsilon_0 ab}{b - a}.$$

Letting $b \\to \\infty$ gives an **isolated sphere**: $C = 4\\pi\\varepsilon_0 R = \\frac{R}{k}$.

**Cylindrical capacitor**, coaxial cylinders of radii $a < b$ and length $L$: $E = \\frac{2k\\lambda}{r}$, so $V = 2k\\lambda\\ln\\frac{b}{a}$ and

$$C = \\frac{2\\pi\\varepsilon_0 L}{\\ln(b/a)} = \\frac{L}{2k\\ln(b/a)}.$$

> **Watch out.** Only the ratio $\\frac{b}{a}$ enters the logarithm, so its units cancel; but $L$, $a$ and $b$ elsewhere must be in metres.`,
    `同样的步骤：带电、用高斯定理、积分、相除，适用于其他形状。

**球形电容器**，半径为 $a < b$ 的同心球面：其间 $E = \\frac{kQ}{r^{2}}$，所以 $V = \\int_a^b \\frac{kQ}{r^{2}}dr = kQ\\left(\\frac{1}{a} - \\frac{1}{b}\\right)$，

$$C = \\frac{ab}{k(b - a)} = \\frac{4\\pi\\varepsilon_0 ab}{b - a}.$$

令 $b \\to \\infty$ 得**孤立导体球**：$C = 4\\pi\\varepsilon_0 R = \\frac{R}{k}$。

**圆柱形电容器**，半径为 $a < b$、长为 $L$ 的同轴圆柱面：$E = \\frac{2k\\lambda}{r}$，所以 $V = 2k\\lambda\\ln\\frac{b}{a}$，

$$C = \\frac{2\\pi\\varepsilon_0 L}{\\ln(b/a)} = \\frac{L}{2k\\ln(b/a)}.$$

> **注意。** 对数里只有比值 $\\frac{b}{a}$，单位约去；但其他地方的 $L$、$a$、$b$ 必须用米。`,
  ),
  generate(rng) {
    const f = rng.cycle(shapeCases);
    if (f.kind === "spherical") {
      const [a, b] = [f.a / 100, f.b / 100];
      const C = (a * b) / (k * (b - a));
      return ask(
        t(
          `A spherical capacitor is made of two concentric metal spheres of radii $${f.a}\\ \\mathrm{cm}$ and $${f.b}\\ \\mathrm{cm}$, with air between. What is its capacitance?${takeK.en}`,
          `球形电容器由半径为 $${f.a}\\ \\mathrm{cm}$ 和 $${f.b}\\ \\mathrm{cm}$ 的两个同心金属球壳组成，其间是空气。它的电容是多少？${takeK["zh-CN"]}`,
        ),
        C,
        "pF",
        [
          slip((f.a * f.b) / (k * (f.b - f.a)), t("Put the radii in metres.", "半径要化为米。"), "F"),
          slip(
            b / k,
            t(
              "That is an isolated sphere; the outer sphere raises the capacitance to $\\frac{ab}{k(b-a)}$.",
              "那是孤立球；外球壳使电容增大为 $\\frac{ab}{k(b-a)}$。",
            ),
            "F",
          ),
        ],
        t(
          `With $\\pm Q$ on the spheres, $V = kQ\\left(\\frac{1}{a} - \\frac{1}{b}\\right) = \\frac{kQ(b - a)}{ab}$, so $C = \\frac{ab}{k(b - a)}$.

$$C = \\frac{${a} \\times ${b}}{9.0 \\times 10^{9} \\times ${s(b - a)}} \\approx ${sq(C, "F")} = ${sq(C / 1e-12, "pF")}.$$

**Check.** It is more than the inner sphere alone, $\\frac{a}{k} \\approx ${sq(a / k / 1e-12, "pF")}$, since the outer sphere is close by. ✓`,
          `两球带 $\\pm Q$ 时，$V = kQ\\left(\\frac{1}{a} - \\frac{1}{b}\\right) = \\frac{kQ(b - a)}{ab}$，所以 $C = \\frac{ab}{k(b - a)}$。

$$C = \\frac{${a} \\times ${b}}{9.0 \\times 10^{9} \\times ${s(b - a)}} \\approx ${sq(C, "F")} = ${sq(C / 1e-12, "pF")}.$$

**检验。** 它比单独的内球 $\\frac{a}{k} \\approx ${sq(a / k / 1e-12, "pF")}$ 大，因为外球壳离得很近。✓`,
        ),
      );
    }
    if (f.kind === "cylindrical") {
      const ln = Math.log(f.b / f.a);
      const C = f.L / (2 * k * ln);
      return ask(
        t(
          `A coaxial cable $${f.L}\\ \\mathrm{m}$ long has an inner conductor of radius $${f.a}\\ \\mathrm{mm}$ and an outer conductor of radius $${f.b}\\ \\mathrm{mm}$, with air between. What is its capacitance?${takeK.en}`,
          `一段长 $${f.L}\\ \\mathrm{m}$ 的同轴电缆，内导体半径为 $${f.a}\\ \\mathrm{mm}$，外导体半径为 $${f.b}\\ \\mathrm{mm}$，其间是空气。它的电容是多少？${takeK["zh-CN"]}`,
        ),
        C,
        "pF",
        [
          slip(f.L / (2 * k * (f.b / f.a)), t("The ratio of the radii goes inside a natural logarithm.", "半径之比要取自然对数。"), "F"),
          slip(f.L / (k * ln), t("$C = \\frac{L}{2k\\ln(b/a)}$: there is a factor of 2.", "$C = \\frac{L}{2k\\ln(b/a)}$：有因子 2。"), "F"),
        ],
        t(
          `With $\\pm\\lambda$ per metre, $E = \\frac{2k\\lambda}{r}$ between the conductors, so $V = 2k\\lambda\\ln\\frac{b}{a}$ and $C = \\frac{\\lambda L}{V} = \\frac{L}{2k\\ln(b/a)}$. Here $\\ln\\frac{${f.b}}{${f.a}} \\approx ${s(ln)}$.

$$C = \\frac{${f.L}}{2 \\times 9.0 \\times 10^{9} \\times ${s(ln)}} \\approx ${sq(C, "F")} = ${sq(C / 1e-12, "pF")}.$$

**Check.** That is $${s(C / f.L / 1e-12)}\\ \\mathrm{pF}$ per metre, typical of a cable. ✓`,
          `每米带 $\\pm\\lambda$ 时，两导体间 $E = \\frac{2k\\lambda}{r}$，所以 $V = 2k\\lambda\\ln\\frac{b}{a}$，$C = \\frac{\\lambda L}{V} = \\frac{L}{2k\\ln(b/a)}$。这里 $\\ln\\frac{${f.b}}{${f.a}} \\approx ${s(ln)}$。

$$C = \\frac{${f.L}}{2 \\times 9.0 \\times 10^{9} \\times ${s(ln)}} \\approx ${sq(C, "F")} = ${sq(C / 1e-12, "pF")}.$$

**检验。** 每米约 $${s(C / f.L / 1e-12)}\\ \\mathrm{pF}$，是电缆的典型值。✓`,
        ),
      );
    }
    const C = f.R / k;
    const earth = f.R > 1000;
    return ask(
      t(
        earth
          ? `Treating the Earth as an isolated conducting sphere of radius $6.4 \\times 10^{6}\\ \\mathrm{m}$, what is its capacitance?${takeK.en}`
          : `What is the capacitance of an isolated metal sphere of radius $${f.R}\\ \\mathrm{m}$?${takeK.en}`,
        earth
          ? `把地球看作半径为 $6.4 \\times 10^{6}\\ \\mathrm{m}$ 的孤立导体球，它的电容是多少？${takeK["zh-CN"]}`
          : `半径为 $${f.R}\\ \\mathrm{m}$ 的孤立金属球的电容是多少？${takeK["zh-CN"]}`,
      ),
      C,
      earth ? "µF" : "pF",
      [
        slip(
          f.R * k,
          t("$C = \\frac{R}{k} = 4\\pi\\varepsilon_0 R$: divide by $k$.", "$C = \\frac{R}{k} = 4\\pi\\varepsilon_0 R$：除以 $k$。"),
          "F",
        ),
      ],
      t(
        `An isolated sphere with charge $Q$ is at potential $V = \\frac{kQ}{R}$, so $C = \\frac{Q}{V} = \\frac{R}{k} = 4\\pi\\varepsilon_0 R$.

$$C = \\frac{${earth ? "6.4 \\times 10^{6}" : f.R}}{9.0 \\times 10^{9}} \\approx ${sq(C, "F")}.$$

**Check.** ${earth ? "Even the whole Earth has less than a millifarad: the farad is a huge unit." : "A sphere you could hold has only picofarads."} ✓`,
        `带电 $Q$ 的孤立球电势 $V = \\frac{kQ}{R}$，所以 $C = \\frac{Q}{V} = \\frac{R}{k} = 4\\pi\\varepsilon_0 R$。

$$C = \\frac{${earth ? "6.4 \\times 10^{6}" : f.R}}{9.0 \\times 10^{9}} \\approx ${sq(C, "F")}.$$

**检验。** ${earth ? "整个地球的电容也不到一毫法：法拉是很大的单位。" : "手中能拿的金属球只有几皮法。"}✓`,
      ),
    );
  },
};

/** densityCases are a field in kV/m for an energy density, plates (area m², gap mm, voltage V) for a stored energy, or an energy density in J/m³ for the field. */
type DensityCase =
  | { readonly kind: "u"; readonly E: number }
  | { readonly kind: "U"; readonly A: number; readonly d: number; readonly V: number }
  | { readonly kind: "E"; readonly u: number };

const densityCases: readonly DensityCase[] = [
  { kind: "u", E: 100 },
  { kind: "U", A: 0.1, d: 1, V: 500 },
  { kind: "E", u: 0.5 },
  { kind: "u", E: 3000 },
  { kind: "U", A: 0.02, d: 0.5, V: 200 },
  { kind: "u", E: 500 },
  { kind: "E", u: 10 },
  { kind: "U", A: 0.5, d: 2, V: 1000 },
  { kind: "u", E: 20 },
  { kind: "E", u: 0.02 },
  { kind: "U", A: 0.04, d: 0.1, V: 50 },
  { kind: "u", E: 1500 },
];

const energyDensity: KnowledgePointDef = {
  id: "energy-density-of-an-electric-field",
  title: t("Energy density of an electric field, u = ½ε₀E²", "电场的能量密度 u = ½ε₀E²"),
  explanation: t(
    `Charging a capacitor stores energy $U = \\frac{1}{2}CV^{2}$. For parallel plates, $C = \\frac{\\varepsilon_0 A}{d}$ and $V = Ed$, so

$$U = \\frac{1}{2}\\frac{\\varepsilon_0 A}{d}(Ed)^{2} = \\frac{1}{2}\\varepsilon_0 E^{2} \\cdot Ad.$$

$Ad$ is the volume the field fills, so the energy is stored **in the field**, with **energy density**

$$u = \\frac{1}{2}\\varepsilon_0 E^{2}\\quad(\\mathrm{J/m^{3}}).$$

This holds for any electric field, not only a capacitor's: wherever there is a field, there is energy, $U = \\int u\\,dV$.

> **Watch out.** Square the field, and put it in $\\mathrm{V/m}$: $1\\ \\mathrm{kV/m} = 1000\\ \\mathrm{V/m}$.`,
    `给电容器充电储存的能量 $U = \\frac{1}{2}CV^{2}$。对平行板电容器，$C = \\frac{\\varepsilon_0 A}{d}$，$V = Ed$，所以

$$U = \\frac{1}{2}\\frac{\\varepsilon_0 A}{d}(Ed)^{2} = \\frac{1}{2}\\varepsilon_0 E^{2} \\cdot Ad.$$

$Ad$ 是电场所占的体积，所以能量储存在**电场中**，**能量密度**为

$$u = \\frac{1}{2}\\varepsilon_0 E^{2}\\quad(\\mathrm{J/m^{3}}).$$

这对任何电场都成立，不只是电容器：有电场的地方就有能量，$U = \\int u\\,dV$。

> **注意。** 电场要平方，并化为 $\\mathrm{V/m}$：$1\\ \\mathrm{kV/m} = 1000\\ \\mathrm{V/m}$。`,
  ),
  generate(rng) {
    const f = rng.cycle(densityCases);
    if (f.kind === "u") {
      const E = f.E * 1000;
      const u = 0.5 * eps0 * E * E;
      return ask(
        t(
          `What is the energy density of an electric field of $${f.E}\\ \\mathrm{kV/m}$ in air?${takeEps.en}`,
          `空气中 $${f.E}\\ \\mathrm{kV/m}$ 的电场，能量密度是多少？${takeEps["zh-CN"]}`,
        ),
        u,
        "J/m^3",
        [
          slip(0.5 * eps0 * f.E * f.E, t("Put the field in volts per metre.", "电场要化为伏每米。")),
          slip(
            eps0 * E * E,
            t("$u = \\frac{1}{2}\\varepsilon_0 E^{2}$: there is a half.", "$u = \\frac{1}{2}\\varepsilon_0 E^{2}$：有因子二分之一。"),
          ),
          slip(0.5 * eps0 * E, t("Square the field.", "电场要平方。")),
        ],
        t(
          `The field is $E = ${f.E} \\times 10^{3}\\ \\mathrm{V/m}$. The energy stored per unit volume is

$$u = \\frac{1}{2}\\varepsilon_0 E^{2} = \\frac{1}{2} \\times 8.85 \\times 10^{-12} \\times (${s(E)})^{2} \\approx ${sq(u, "J/m^3")}.$$

**Check.** Doubling the field would store four times the energy, as $u \\propto E^{2}$. ✓`,
          `电场 $E = ${f.E} \\times 10^{3}\\ \\mathrm{V/m}$。单位体积储存的能量为

$$u = \\frac{1}{2}\\varepsilon_0 E^{2} = \\frac{1}{2} \\times 8.85 \\times 10^{-12} \\times (${s(E)})^{2} \\approx ${sq(u, "J/m^3")}.$$

**检验。** 电场加倍，能量变为四倍，因为 $u \\propto E^{2}$。✓`,
        ),
      );
    }
    if (f.kind === "E") {
      const E = Math.sqrt((2 * f.u) / eps0);
      return ask(
        t(
          `An electric field in air stores $${f.u}\\ \\mathrm{J/m^{3}}$. How strong is the field?${takeEps.en}`,
          `空气中某电场的能量密度为 $${f.u}\\ \\mathrm{J/m^{3}}$。电场强度是多少？${takeEps["zh-CN"]}`,
        ),
        E,
        "V/m",
        [
          slip(
            (2 * f.u) / eps0,
            t("Take the square root: $E = \\sqrt{\\frac{2u}{\\varepsilon_0}}$.", "要开平方：$E = \\sqrt{\\frac{2u}{\\varepsilon_0}}$。"),
          ),
          slip(
            Math.sqrt(f.u / eps0),
            t(
              "$u = \\frac{1}{2}\\varepsilon_0 E^{2}$, so $E^{2} = \\frac{2u}{\\varepsilon_0}$.",
              "$u = \\frac{1}{2}\\varepsilon_0 E^{2}$，所以 $E^{2} = \\frac{2u}{\\varepsilon_0}$。",
            ),
          ),
        ],
        t(
          `From $u = \\frac{1}{2}\\varepsilon_0 E^{2}$:

$$E = \\sqrt{\\frac{2u}{\\varepsilon_0}} = \\sqrt{\\frac{2 \\times ${f.u}}{8.85 \\times 10^{-12}}} \\approx ${sq(E, "V/m")}.$$

**Check.** $\\frac{1}{2}\\varepsilon_0 E^{2}$ with this field gives back $${f.u}\\ \\mathrm{J/m^{3}}$${E > 3e6 ? "; so strong a field would break down air, which fails near $3 \\times 10^{6}\\ \\mathrm{V/m}$" : ""}. ✓`,
          `由 $u = \\frac{1}{2}\\varepsilon_0 E^{2}$ 得

$$E = \\sqrt{\\frac{2u}{\\varepsilon_0}} = \\sqrt{\\frac{2 \\times ${f.u}}{8.85 \\times 10^{-12}}} \\approx ${sq(E, "V/m")}.$$

**检验。** 用这个电场算 $\\frac{1}{2}\\varepsilon_0 E^{2}$，得回 $${f.u}\\ \\mathrm{J/m^{3}}$${E > 3e6 ? "；这么强的电场会击穿空气（约 $3 \\times 10^{6}\\ \\mathrm{V/m}$ 时击穿）" : ""}。✓`,
        ),
      );
    }
    const d = f.d / 1000;
    const E = f.V / d;
    const u = 0.5 * eps0 * E * E;
    const U = u * f.A * d;
    return ask(
      t(
        `A parallel-plate capacitor has plates of area $${f.A}\\ \\mathrm{m^{2}}$, $${f.d}\\ \\mathrm{mm}$ apart in air, at $${f.V}\\ \\mathrm{V}$. Using the energy density of the field between them, how much energy is stored?${takeEps.en}`,
        `平行板电容器极板面积为 $${f.A}\\ \\mathrm{m^{2}}$，相距 $${f.d}\\ \\mathrm{mm}$，其间是空气，电压为 $${f.V}\\ \\mathrm{V}$。用板间电场的能量密度计算，它储存了多少能量？${takeEps["zh-CN"]}`,
      ),
      U,
      "J",
      [
        slip(u, t("Multiply the energy density by the volume between the plates, $Ad$.", "能量密度要乘以板间体积 $Ad$。")),
        slip(
          2 * U,
          t("$u = \\frac{1}{2}\\varepsilon_0 E^{2}$: there is a half.", "$u = \\frac{1}{2}\\varepsilon_0 E^{2}$：有因子二分之一。"),
        ),
      ],
      t(
        `The field between the plates is $E = \\frac{V}{d} = \\frac{${f.V}}{${s(d)}} \\approx ${s(E)}\\ \\mathrm{V/m}$, so $u = \\frac{1}{2}\\varepsilon_0 E^{2} \\approx ${s(u)}\\ \\mathrm{J/m^{3}}$.

The field fills the volume $Ad = ${f.A} \\times ${s(d)} = ${s(f.A * d)}\\ \\mathrm{m^{3}}$, so $U = u\\,Ad \\approx ${sq(U, "J")}$.

**Check.** $\\frac{1}{2}CV^{2}$ with $C = \\frac{\\varepsilon_0 A}{d} \\approx ${sq((eps0 * f.A) / d, "F")}$ gives the same energy. ✓`,
        `板间电场 $E = \\frac{V}{d} = \\frac{${f.V}}{${s(d)}} \\approx ${s(E)}\\ \\mathrm{V/m}$，所以 $u = \\frac{1}{2}\\varepsilon_0 E^{2} \\approx ${s(u)}\\ \\mathrm{J/m^{3}}$。

电场充满体积 $Ad = ${f.A} \\times ${s(d)} = ${s(f.A * d)}\\ \\mathrm{m^{3}}$，所以 $U = u\\,Ad \\approx ${sq(U, "J")}$。

**检验。** 用 $C = \\frac{\\varepsilon_0 A}{d} \\approx ${sq((eps0 * f.A) / d, "F")}$ 算 $\\frac{1}{2}CV^{2}$，得到同样的能量。✓`,
      ),
    );
  },
};

/** capacitance teaches capacitance from Gauss's law for plates, spheres and cylinders, and the energy density of a field. */
export const capacitance: TopicDef = {
  id: "capacitance-of-capacitors",
  title: t("Capacitance and Field Energy", "电容与电场能量"),
  summary: t(
    "Derive the capacitance of parallel-plate, spherical and cylindrical capacitors with Gauss's law, and use the energy density of a field, u = ½ε₀E².",
    "用高斯定理推导平行板、球形和圆柱形电容器的电容，并使用电场的能量密度 u = ½ε₀E²。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["capacitors", "potential-by-integration"],
  encompasses: [],
  intro: t(
    `Every pair of conductors is a capacitor: the plates in a camera flash, the core and shield of a television cable, even the Earth and the clouds above it.

Gauss's law and an integral give the capacitance of each shape. And the energy a capacitor stores turns out to live in the space between its plates, in the electric field itself.

In this lesson we find capacitances of different shapes and the energy stored in electric fields.`,
    `任何一对导体都是电容器：相机闪光灯里的极板、电视电缆的芯线和屏蔽层，甚至地球和它上空的云层。

用高斯定理和积分可以求出各种形状的电容。而电容器储存的能量，原来存在于两板之间的空间里，存在于电场本身。

这节课求各种形状的电容和电场中储存的能量。`,
  ),
  knowledgePoints: [parallelPlates, sphericalCylindrical, energyDensity],
};

// ---------------------------------------------------------------- dielectrics

/** dielectricCases are the capacitance in μF without the dielectric, κ, the voltage, whether the battery stays connected, and what is asked. */
const dielectricCases: readonly (readonly [number, number, number, boolean, "C" | "Q" | "V" | "U"])[] = [
  [2, 3, 12, true, "Q"],
  [5, 2.5, 10, false, "V"],
  [1, 4, 100, true, "U"],
  [10, 2, 6, false, "U"],
  [4, 5, 9, true, "C"],
  [3, 6, 20, false, "V"],
  [0.5, 3.5, 200, true, "Q"],
  [8, 2.2, 50, false, "U"],
  [2.5, 4, 24, true, "U"],
  [6, 3, 15, false, "Q"],
  [1.5, 7, 40, false, "V"],
  [20, 1.5, 5, true, "Q"],
];

const withDielectric: KnowledgePointDef = {
  id: "capacitance-with-a-dielectric",
  title: t("A capacitor filled with a dielectric, C = κC₀", "充满电介质的电容器：C = κC₀"),
  explanation: t(
    `A **dielectric** is an insulator. In a field its molecules **polarize**, lining up their charges so that a layer of bound charge appears on each face, opposite to the plates'. This weakens the field between the plates by a factor $\\kappa$, the **dielectric constant**, so filling a capacitor raises its capacitance:

$$C = \\kappa C_0 = \\frac{\\kappa\\varepsilon_0 A}{d}.$$

What else changes depends on whether the battery stays connected:

| | $V$ | $Q$ | $U$ |
| :--- | :--- | :--- | :--- |
| battery connected | same | $\\times\\kappa$ | $\\times\\kappa$ |
| capacitor isolated | $\\div\\kappa$ | same | $\\div\\kappa$ |

> **Watch out.** An isolated capacitor keeps its charge, so its voltage and energy fall; one left on a battery keeps its voltage, so its charge and energy rise.`,
    `**电介质**是绝缘体。在电场中它的分子被**极化**，电荷排列起来，使电介质两个表面出现与极板异号的束缚电荷层。这使板间电场减弱为原来的 $\\frac{1}{\\kappa}$（$\\kappa$ 叫**相对介电常数**），所以充满电介质后电容增大：

$$C = \\kappa C_0 = \\frac{\\kappa\\varepsilon_0 A}{d}.$$

其他量怎样变化，取决于电源是否保持连接：

| | $V$ | $Q$ | $U$ |
| :--- | :--- | :--- | :--- |
| 保持与电源连接 | 不变 | $\\times\\kappa$ | $\\times\\kappa$ |
| 断开电源 | $\\div\\kappa$ | 不变 | $\\div\\kappa$ |

> **注意。** 断开电源的电容器电荷量不变，所以电压和能量减小；保持接在电源上的电容器电压不变，所以电荷量和能量增大。`,
  ),
  generate(rng) {
    const [C0u, kappa, V0, connected, what] = rng.cycle(dielectricCases);
    const C0 = C0u * 1e-6;
    const C = kappa * C0;
    const Q0 = C0 * V0;
    const Q = connected ? kappa * Q0 : Q0;
    const V = connected ? V0 : V0 / kappa;
    const U = 0.5 * C * V * V;
    const U0 = 0.5 * C0 * V0 * V0;
    const value = { C: C / 1e-6, Q: Q / 1e-6, V, U }[what];
    const unit = { C: "µF", Q: "µC", V: "V", U: "J" }[what];
    const name = {
      C: t("its capacitance", "它的电容"),
      Q: t("the charge on its plates", "极板上的电荷量"),
      V: t("the voltage across it", "它两端的电压"),
      U: t("the energy it stores", "它储存的能量"),
    }[what];
    const wrongWay = {
      C: C0 / kappa / 1e-6,
      Q: (connected ? Q0 : kappa * Q0) / 1e-6,
      V: connected ? V0 / kappa : V0,
      U: connected ? U0 / kappa : U0 * kappa,
    }[what];
    return ask(
      t(
        `A $${C0u}\\ \\mu\\mathrm{F}$ air capacitor is charged to $${V0}\\ \\mathrm{V}$${connected ? " and left connected to the battery" : ", then disconnected from the battery"}. A dielectric with $\\kappa = ${kappa}$ is slid in to fill the gap. What is ${name.en} now?`,
        `$${C0u}\\ \\mu\\mathrm{F}$ 的空气电容器充电到 $${V0}\\ \\mathrm{V}$，${connected ? "并保持与电源连接" : "然后断开电源"}。再插入 $\\kappa = ${kappa}$ 的电介质充满两板间。这时${name["zh-CN"]}是多少？`,
      ),
      value,
      unit,
      [
        slip(
          wrongWay,
          connected
            ? t(
                "With the battery connected the voltage stays the same; the charge flows on to the plates.",
                "保持接电源时电压不变；电荷流到极板上。",
              )
            : t("Once disconnected, the charge cannot change; the voltage falls instead.", "断开电源后电荷量不能变；变的是电压。"),
        ),
        ...(what !== "C"
          ? [
              slip(
                { Q: Q0 / 1e-6, V: V0, U: U0 }[what],
                t("The dielectric changes the capacitance, and with it this quantity.", "电介质改变了电容，这个量也随之改变。"),
              ),
            ]
          : []),
      ],
      t(
        `The dielectric multiplies the capacitance: $C = \\kappa C_0 = ${kappa} \\times ${C0u}\\ \\mu\\mathrm{F} = ${s(C / 1e-6)}\\ \\mu\\mathrm{F}$. ${connected ? `The battery holds the voltage at $${V0}\\ \\mathrm{V}$, so $Q = CV \\approx ${s(Q / 1e-6)}\\ \\mu\\mathrm{C}$.` : `Disconnected, the charge stays $Q = C_0V_0 = ${s(Q0 / 1e-6)}\\ \\mu\\mathrm{C}$, so $V = \\frac{Q}{C} \\approx ${s(V)}\\ \\mathrm{V}$.`}

${what === "C" ? `So $C \\approx ${sq(C / 1e-6, "µF")}$.` : what === "Q" ? `So $Q \\approx ${sq(Q / 1e-6, "µC")}$.` : what === "V" ? `So $V \\approx ${sq(V, "V")}$.` : `So $U = \\frac{1}{2}CV^{2} \\approx ${sq(U, "J")}$, compared with $${sq(U0, "J")}$ before.`}

**Check.** ${connected ? "With the voltage fixed and the capacitance larger, the charge and energy grow $\\kappa$ times." : "With the charge fixed and the capacitance larger, the voltage and energy fall $\\kappa$ times; the field pulls the dielectric in, doing work."} ✓`,
        `电介质使电容变为 $C = \\kappa C_0 = ${kappa} \\times ${C0u}\\ \\mu\\mathrm{F} = ${s(C / 1e-6)}\\ \\mu\\mathrm{F}$。${connected ? `电源使电压保持 $${V0}\\ \\mathrm{V}$，所以 $Q = CV \\approx ${s(Q / 1e-6)}\\ \\mu\\mathrm{C}$。` : `断开电源后电荷量保持 $Q = C_0V_0 = ${s(Q0 / 1e-6)}\\ \\mu\\mathrm{C}$，所以 $V = \\frac{Q}{C} \\approx ${s(V)}\\ \\mathrm{V}$。`}

${what === "C" ? `所以 $C \\approx ${sq(C / 1e-6, "µF")}$。` : what === "Q" ? `所以 $Q \\approx ${sq(Q / 1e-6, "µC")}$。` : what === "V" ? `所以 $V \\approx ${sq(V, "V")}$。` : `所以 $U = \\frac{1}{2}CV^{2} \\approx ${sq(U, "J")}$，原来是 $${sq(U0, "J")}$。`}

**检验。** ${connected ? "电压不变、电容增大，电荷量和能量都变为 $\\kappa$ 倍。" : "电荷量不变、电容增大，电压和能量都变为 $\\frac{1}{\\kappa}$；电场把电介质吸进去，做了功。"}✓`,
      ),
    );
  },
};

/** partCases are the plate area in m², the gap and a slab's thickness in mm (or 0 for half the area filled), and κ. */
const partCases: readonly (readonly [number, number, number, number])[] = [
  [0.02, 2, 1, 3],
  [0.05, 4, 0, 5],
  [0.1, 3, 2, 4],
  [0.01, 1, 0, 2],
  [0.04, 5, 2.5, 2],
  [0.2, 2, 0, 3],
  [0.03, 6, 3, 6],
  [0.5, 10, 0, 2.5],
  [0.08, 4, 1, 5],
  [0.06, 3, 0, 7],
  [0.15, 8, 6, 4],
  [0.025, 2.5, 0, 4],
];

const partlyFilled: KnowledgePointDef = {
  id: "partly-filled-capacitor",
  title: t("A partly filled capacitor", "部分填充电介质的电容器"),
  explanation: t(
    `When a dielectric fills only part of the gap, split the capacitor into simpler ones.

**A slab of thickness $t$ across the gap $d$**: the field is $E_0 = \\frac{\\sigma}{\\varepsilon_0}$ in the air and $\\frac{E_0}{\\kappa}$ in the slab, so $V = E_0(d - t) + \\frac{E_0}{\\kappa}t$ and

$$C = \\frac{\\varepsilon_0 A}{d - t + \\frac{t}{\\kappa}}.$$

This is two capacitors **in series**: one of air, of gap $d - t$, and one of dielectric, of gap $t$.

**A dielectric filling a fraction of the area**, side by side with air: both parts have the same voltage, so they are **in parallel**, $C = \\frac{\\varepsilon_0}{d}(A_{\\text{air}} + \\kappa A_{\\text{dielectric}})$. Half filled, $C = \\frac{\\kappa + 1}{2}C_0$.

> **Watch out.** A slab across the gap is in **series** with the air; a dielectric beside the air is in **parallel** with it.`,
    `电介质只填充一部分时，把电容器分成几个简单的电容器。

**厚为 $t$ 的电介质板平行于极板放在间距 $d$ 中**：空气中电场为 $E_0 = \\frac{\\sigma}{\\varepsilon_0}$，介质中为 $\\frac{E_0}{\\kappa}$，所以 $V = E_0(d - t) + \\frac{E_0}{\\kappa}t$，

$$C = \\frac{\\varepsilon_0 A}{d - t + \\frac{t}{\\kappa}}.$$

这相当于两个电容器**串联**：间距 $d - t$ 的空气电容器和间距 $t$ 的介质电容器。

**电介质只占一部分面积**，与空气并排：两部分电压相同，是**并联**，$C = \\frac{\\varepsilon_0}{d}(A_{\\text{空气}} + \\kappa A_{\\text{介质}})$。填满一半面积时，$C = \\frac{\\kappa + 1}{2}C_0$。

> **注意。** 横跨间隙的介质板与空气层是**串联**；与空气并排的介质是**并联**。`,
  ),
  generate(rng) {
    const [A, dmm, tmm, kappa] = rng.cycle(partCases);
    const d = dmm / 1000;
    const C0 = (eps0 * A) / d;
    if (tmm === 0) {
      const C = ((kappa + 1) / 2) * C0;
      return ask(
        t(
          `A parallel-plate capacitor has plates of area $${A}\\ \\mathrm{m^{2}}$, $${dmm}\\ \\mathrm{mm}$ apart. A dielectric with $\\kappa = ${kappa}$ fills the whole gap over half the plates' area; the other half is air. What is the capacitance?${takeEps.en}`,
          `平行板电容器极板面积为 $${A}\\ \\mathrm{m^{2}}$，相距 $${dmm}\\ \\mathrm{mm}$。$\\kappa = ${kappa}$ 的电介质在一半面积上充满间隙，另一半是空气。电容是多少？${takeEps["zh-CN"]}`,
        ),
        C,
        "pF",
        [
          slip(kappa * C0, t("Only half the area is filled; the two halves are in parallel.", "只填了一半面积；两半是并联。"), "F"),
          slip(
            (2 * kappa * C0) / (kappa + 1),
            t("Side by side, the halves share the voltage: they are in parallel, not series.", "两半并排，电压相同：是并联，不是串联。"),
            "F",
          ),
        ],
        t(
          `The two halves have the same voltage, so they are in parallel: $C = \\frac{\\varepsilon_0}{d}\\left(\\frac{A}{2} + \\kappa\\frac{A}{2}\\right) = \\frac{\\kappa + 1}{2}C_0$, where $C_0 = \\frac{\\varepsilon_0 A}{d} \\approx ${sq(C0 / 1e-12, "pF")}$.

$$C = \\frac{${kappa} + 1}{2} \\times ${s(C0 / 1e-12)}\\ \\mathrm{pF} \\approx ${sq(C / 1e-12, "pF")}.$$

**Check.** It lies between $C_0$, all air, and $\\kappa C_0 \\approx ${sq((kappa * C0) / 1e-12, "pF")}$, all filled, exactly halfway. ✓`,
          `两半电压相同，是并联：$C = \\frac{\\varepsilon_0}{d}\\left(\\frac{A}{2} + \\kappa\\frac{A}{2}\\right) = \\frac{\\kappa + 1}{2}C_0$，其中 $C_0 = \\frac{\\varepsilon_0 A}{d} \\approx ${sq(C0 / 1e-12, "pF")}$。

$$C = \\frac{${kappa} + 1}{2} \\times ${s(C0 / 1e-12)}\\ \\mathrm{pF} \\approx ${sq(C / 1e-12, "pF")}.$$

**检验。** 它在全是空气的 $C_0$ 与全部充满的 $\\kappa C_0 \\approx ${sq((kappa * C0) / 1e-12, "pF")}$ 正中间。✓`,
        ),
      );
    }
    const tt = tmm / 1000;
    const C = (eps0 * A) / (d - tt + tt / kappa);
    return ask(
      t(
        `A parallel-plate capacitor has plates of area $${A}\\ \\mathrm{m^{2}}$, $${dmm}\\ \\mathrm{mm}$ apart. A slab of dielectric $${tmm}\\ \\mathrm{mm}$ thick, with $\\kappa = ${kappa}$, lies flat between the plates; the rest of the gap is air. What is the capacitance?${takeEps.en}`,
        `平行板电容器极板面积为 $${A}\\ \\mathrm{m^{2}}$，相距 $${dmm}\\ \\mathrm{mm}$。两板间平放一块厚 $${tmm}\\ \\mathrm{mm}$、$\\kappa = ${kappa}$ 的电介质板，其余是空气。电容是多少？${takeEps["zh-CN"]}`,
      ),
      C,
      "pF",
      [
        slip(
          kappa * C0,
          t("The slab fills only part of the gap; the air layer is in series with it.", "介质板只占间隙的一部分；空气层与它串联。"),
          "F",
        ),
        slip(
          (eps0 * A) / (d - tt),
          t(
            "The slab still has a field in it, $\\frac{E_0}{\\kappa}$; it adds $\\frac{t}{\\kappa}$ to the gap.",
            "介质板中仍有电场 $\\frac{E_0}{\\kappa}$；它使等效间距增加 $\\frac{t}{\\kappa}$。",
          ),
          "F",
        ),
      ],
      t(
        `The air layer, $d - t = ${s((d - tt) * 1000)}\\ \\mathrm{mm}$, and the slab, $t = ${tmm}\\ \\mathrm{mm}$, are in series; the slab counts as a gap of $\\frac{t}{\\kappa} = ${s((tt / kappa) * 1000)}\\ \\mathrm{mm}$ of air.

$$C = \\frac{\\varepsilon_0 A}{d - t + \\frac{t}{\\kappa}} = \\frac{8.85 \\times 10^{-12} \\times ${A}}{${s(d - tt + tt / kappa)}} \\approx ${sq(C, "F")} = ${sq(C / 1e-12, "pF")}.$$

**Check.** It lies between the empty capacitor's $${sq(C0 / 1e-12, "pF")}$ and the full one's $${sq((kappa * C0) / 1e-12, "pF")}$. ✓`,
        `空气层 $d - t = ${s((d - tt) * 1000)}\\ \\mathrm{mm}$ 与介质板 $t = ${tmm}\\ \\mathrm{mm}$ 串联；介质板相当于 $\\frac{t}{\\kappa} = ${s((tt / kappa) * 1000)}\\ \\mathrm{mm}$ 的空气层。

$$C = \\frac{\\varepsilon_0 A}{d - t + \\frac{t}{\\kappa}} = \\frac{8.85 \\times 10^{-12} \\times ${A}}{${s(d - tt + tt / kappa)}} \\approx ${sq(C, "F")} = ${sq(C / 1e-12, "pF")}.$$

**检验。** 它在空的电容 $${sq(C0 / 1e-12, "pF")}$ 与充满时的 $${sq((kappa * C0) / 1e-12, "pF")}$ 之间。✓`,
      ),
    );
  },
};

const dielectricFacts: readonly Fact[] = [
  fact(
    ["Why does a dielectric weaken the field between a capacitor's plates?", "电介质为什么会使电容器板间的电场减弱？"],
    ["Its polarized molecules leave bound charges on its faces, opposite to the plates'", "极化的分子在其表面留下与极板异号的束缚电荷"],
    [
      ["It conducts some of the charge away", "它把部分电荷导走"],
      ["It absorbs the field's energy as heat", "它把电场能量吸收为热"],
      ["It pushes the plates apart", "它把极板推开"],
    ],
    [
      "The molecules' charges shift a little in the field; the layers of bound charge on the faces set up a field against the plates' field.",
      "分子中的电荷在电场中略微移动；表面的束缚电荷层产生与极板电场相反的电场。",
    ],
  ),
  fact(
    [
      "An isolated charged capacitor has a dielectric slid in. What happens to the voltage across it?",
      "断开电源的带电电容器中插入电介质。它两端的电压怎样变化？",
    ],
    ["It falls", "减小"],
    [
      ["It rises", "增大"],
      ["It stays the same", "不变"],
      ["It drops to zero", "变为零"],
    ],
    [
      "The charge cannot change, and the capacitance rises $\\kappa$ times, so $V = \\frac{Q}{C}$ falls $\\kappa$ times.",
      "电荷量不能变，电容增大为 $\\kappa$ 倍，所以 $V = \\frac{Q}{C}$ 减小为 $\\frac{1}{\\kappa}$。",
    ],
  ),
  fact(
    [
      "A capacitor stays connected to a battery while a dielectric is slid in. What happens to the charge on it?",
      "电容器保持与电源连接时插入电介质。它的电荷量怎样变化？",
    ],
    ["It rises", "增大"],
    [
      ["It falls", "减小"],
      ["It stays the same", "不变"],
      ["It drops to zero", "变为零"],
    ],
    [
      "The battery holds $V$ fixed while $C$ rises $\\kappa$ times, so more charge flows on: $Q = CV$.",
      "电源使 $V$ 不变，而 $C$ 增大为 $\\kappa$ 倍，所以有更多电荷流上极板：$Q = CV$。",
    ],
  ),
  fact(
    ["What is the dielectric constant of a vacuum?", "真空的相对介电常数是多少？"],
    ["Exactly 1", "恰好为 1"],
    [
      ["0", "0"],
      ["$8.85 \\times 10^{-12}$", "$8.85 \\times 10^{-12}$"],
      ["Infinite", "无穷大"],
    ],
    [
      "$\\kappa$ compares a material's capacitance with a vacuum's; air is very close to 1, about $1.0006$.",
      "$\\kappa$ 是材料与真空中电容之比；空气非常接近 1，约为 $1.0006$。",
    ],
  ),
  fact(
    [
      "Besides raising the capacitance, what else does a good dielectric do for a capacitor?",
      "好的电介质除了增大电容，还对电容器有什么作用？",
    ],
    ["It lets the capacitor take a higher voltage before sparking across", "使电容器能承受更高的电压而不被击穿"],
    [
      ["It lets current flow between the plates", "让电流在两板间流动"],
      ["It stores charge inside itself", "在自身内部储存自由电荷"],
      ["It makes the plates attract less", "使两板的吸引力减小为零"],
    ],
    [
      "A dielectric's **dielectric strength** is usually much greater than air's, so the plates can be closer and the voltage higher.",
      "电介质的**介电强度**通常远大于空气，所以两板可以更近、电压可以更高。",
    ],
  ),
  fact(
    [
      "A slab of dielectric is partly inside an isolated charged capacitor. What does the field do to it?",
      "一块电介质部分插入断开电源的带电电容器中。电场对它有什么作用？",
    ],
    ["Pulls it further in", "把它往里拉"],
    [
      ["Pushes it out", "把它往外推"],
      ["Exerts no force", "不施力"],
      ["Twists it without moving it", "只使它转动"],
    ],
    [
      "The energy $\\frac{Q^{2}}{2C}$ falls as more of the slab enters, so the field pulls it in, as the edge field acts on its bound charges.",
      "介质插入越多，能量 $\\frac{Q^{2}}{2C}$ 越小，所以电场把它往里拉：边缘电场作用在它的束缚电荷上。",
    ],
  ),
  fact(
    [
      "A capacitor is half-filled with a slab across the whole area. How is it best treated?",
      "电介质板覆盖整个面积、占间隙的一半。怎样处理最好？",
    ],
    ["As an air capacitor and a dielectric capacitor in series", "看作空气电容器与介质电容器串联"],
    [
      ["As two capacitors in parallel", "看作两个电容器并联"],
      ["As a capacitor with $C = \\kappa C_0$", "看作 $C = \\kappa C_0$ 的电容器"],
      ["As an air capacitor; the slab changes nothing", "看作空气电容器，介质板不起作用"],
    ],
    [
      "The same charge sits on each layer and their voltages add, which is how capacitors in series behave.",
      "每一层带的电荷相同、电压相加，这正是串联电容器的特点。",
    ],
  ),
  fact(
    ["Inside a dielectric filling a capacitor with fixed charge, the field is…", "电荷量不变的电容器充满电介质后，介质内的电场…"],
    ["$\\frac{1}{\\kappa}$ of the field without it", "是原来的 $\\frac{1}{\\kappa}$"],
    [
      ["$\\kappa$ times the field without it", "是原来的 $\\kappa$ 倍"],
      ["Zero, as in a conductor", "为零，像导体一样"],
      ["Unchanged", "不变"],
    ],
    [
      "A dielectric only partly cancels the field: unlike a conductor's free charges, its bound charges cannot move far enough to cancel it.",
      "电介质只能部分抵消电场：它的束缚电荷不像导体的自由电荷那样能移动到完全抵消电场。",
    ],
  ),
  fact(
    [
      "Which property of water makes it a dielectric with a very large $\\kappa$, about 80?",
      "水的相对介电常数很大（约 80），这是因为水的什么性质？",
    ],
    ["Its molecules are polar and turn to line up with the field", "水分子是极性分子，会转向与电场排列"],
    [
      ["It conducts electricity well", "它导电性好"],
      ["It is dense", "它密度大"],
      ["It is transparent", "它是透明的"],
    ],
    [
      "Polar molecules carry permanent dipoles; lining up in the field, they give a large bound charge and a large $\\kappa$.",
      "极性分子有固有电偶极矩；它们在电场中排列，产生大量束缚电荷，所以 $\\kappa$ 很大。",
    ],
  ),
  fact(
    [
      "For an isolated capacitor, what happens to the stored energy when a dielectric is inserted?",
      "对断开电源的电容器，插入电介质后储存的能量怎样变化？",
    ],
    ["It falls by a factor $\\kappa$", "减小为 $\\frac{1}{\\kappa}$"],
    [
      ["It rises by a factor $\\kappa$", "增大为 $\\kappa$ 倍"],
      ["It stays the same", "不变"],
      ["It rises by a factor $\\kappa^{2}$", "增大为 $\\kappa^{2}$ 倍"],
    ],
    [
      "$U = \\frac{Q^{2}}{2C}$ with $Q$ fixed and $C$ larger; the missing energy is the work the field did pulling the slab in.",
      "$U = \\frac{Q^{2}}{2C}$，$Q$ 不变而 $C$ 增大；减少的能量是电场把介质拉进去所做的功。",
    ],
  ),
];

const dielectricFactsKp: KnowledgePointDef = {
  id: "how-dielectrics-work",
  title: t("How dielectrics work", "电介质的作用"),
  explanation: t(
    `In a field, the molecules of a dielectric **polarize**: non-polar molecules stretch, and polar ones, such as water's, turn to line up. Inside, the shifted charges cancel; on the faces, layers of **bound charge** remain, opposite to the charge on the neighbouring plate.

The bound charge weakens the field inside the dielectric to $\\frac{E_0}{\\kappa}$. Unlike a conductor, a dielectric cannot cancel the field completely. Dielectrics also withstand far stronger fields than air before breaking down, which lets capacitors be small.

> **Watch out.** Bound charges are not free: they cannot be drawn off the dielectric, and they do not count as charge on the plates.`,
    `在电场中，电介质的分子被**极化**：无极分子被拉长，水分子这样的极性分子转向排列。介质内部移动的电荷相互抵消；在表面留下与相邻极板异号的**束缚电荷**层。

束缚电荷使介质内的电场减弱为 $\\frac{E_0}{\\kappa}$。与导体不同，电介质不能把电场完全抵消。电介质能承受的电场也远比空气强，不易被击穿，这使电容器可以做得很小。

> **注意。** 束缚电荷不是自由电荷：它们不能从电介质上被取走，也不计入极板上的电荷。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(dielectricFacts),
      t(
        "A dielectric multiplies the capacitance by κ; whether Q or V stays fixed depends on the battery.",
        "电介质使电容变为 κ 倍；Q 与 V 哪个不变取决于是否接着电源。",
      ),
    );
  },
};

/** dielectrics teaches capacitors with dielectrics: C = κC₀, partly filled capacitors and polarization. */
export const dielectrics: TopicDef = {
  id: "dielectrics",
  title: t("Dielectrics", "电介质"),
  summary: t(
    "Use C = κC₀ for a capacitor filled with a dielectric, with or without its battery, treat partly filled capacitors as series or parallel, and explain polarization.",
    "使用 C = κC₀ 处理充满电介质的电容器（接或不接电源），把部分填充的电容器看作串联或并联，并解释极化。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["capacitance-of-capacitors"],
  encompasses: [],
  intro: t(
    `Open up an electronic device and you will find capacitors smaller than a grain of rice holding microfarads. The secret is the insulator between their plates.

A dielectric's molecules line up in a field and partly cancel it, so the same voltage holds far more charge. Filling a capacitor with one can multiply its capacitance many times.

In this lesson we calculate with dielectrics in capacitors.`,
    `打开电子设备，你会发现比米粒还小的电容器能有几微法的电容。秘密在于两板之间的绝缘体。

电介质的分子在电场中排列起来，部分抵消电场，于是同样的电压能容纳多得多的电荷。在电容器中充满电介质，电容可以增大许多倍。

这节课计算含电介质的电容器。`,
  ),
  knowledgePoints: [withDielectric, partlyFilled, dielectricFactsKp],
};

// ---------------------------------------------------------------- RC circuits

/** rcGraph draws a charging or discharging curve of the voltage across a capacitor with time constant τ, the tangent at t = 0 dashed. */
function rcGraph(tau: number, top: number, rise: boolean, yName: string): Figure {
  const tMax = tau * 5;
  return fig(
    graph({ xMax: tMax, xStep: tau, yMin: 0, yMax: top * 1.25, yStep: top / 4, xName: "t/s", yName }, [
      { kind: "line", points: exponential(tau, tMax, rise, top), accent: true },
      {
        kind: "line",
        points: rise
          ? [
              [0, 0],
              [tau, top],
            ]
          : [
              [0, top],
              [tau, 0],
            ],
        dashed: true,
      },
      ...(rise
        ? [
            {
              kind: "line" as const,
              points: [
                [0, top],
                [tMax, top],
              ] as [number, number][],
              dashed: true,
            },
          ]
        : []),
    ]),
    rise
      ? `A curve rising from zero towards ${top} and levelling off, with time in seconds; a dashed tangent at the start reaches ${top} at t = ${tau} s.`
      : `A curve falling from ${top} towards zero, with time in seconds; a dashed tangent at the start reaches zero at t = ${tau} s.`,
    rise
      ? `一条从零上升、逐渐趋于 ${top} 的曲线，横轴为时间（秒）；起点处的虚线切线在 t = ${tau} s 时到达 ${top}。`
      : `一条从 ${top} 下降、逐渐趋于零的曲线，横轴为时间（秒）；起点处的虚线切线在 t = ${tau} s 时到达零。`,
  );
}

/** chargeCases are the emf in V, R in kΩ, C in μF, the time in s, and what is asked. */
const chargeCases: readonly (readonly [number, number, number, number, "q" | "V" | "I"])[] = [
  [12, 10, 100, 1, "q"],
  [9, 20, 50, 2, "V"],
  [6, 5, 200, 0.5, "I"],
  [24, 100, 10, 1, "q"],
  [10, 2, 500, 2, "V"],
  [5, 50, 20, 0.5, "I"],
  [15, 4, 250, 1, "V"],
  [20, 1, 1000, 3, "q"],
  [3, 30, 100, 3, "I"],
  [12, 47, 22, 2, "V"],
  [9, 10, 470, 4.7, "q"],
  [48, 200, 5, 2, "I"],
];

const chargingCapacitor: KnowledgePointDef = {
  id: "charging-a-capacitor",
  title: t("Charging a capacitor through a resistor", "通过电阻给电容器充电"),
  explanation: t(
    `A battery of emf $\\varepsilon$ charges a capacitor $C$ through a resistor $R$. Around the loop, $\\varepsilon - IR - \\frac{q}{C} = 0$ with $I = \\frac{dq}{dt}$, a differential equation whose solution is

$$q = C\\varepsilon\\left(1 - e^{-t/RC}\\right),\\qquad I = \\frac{\\varepsilon}{R}e^{-t/RC}.$$

{{figure 0}}

The charge rises quickly at first, then ever more slowly towards $C\\varepsilon$; the current starts at $\\frac{\\varepsilon}{R}$, as if the capacitor were a plain wire, and dies away. The voltage across the capacitor is $\\frac{q}{C} = \\varepsilon\\left(1 - e^{-t/RC}\\right)$.

> **Watch out.** Put $R$ in ohms and $C$ in farads, so that $RC$ is in seconds: $1\\ \\mathrm{k\\Omega} \\times 1\\ \\mu\\mathrm{F} = 1\\ \\mathrm{ms}$.`,
    `电动势为 $\\varepsilon$ 的电源通过电阻 $R$ 给电容器 $C$ 充电。沿回路有 $\\varepsilon - IR - \\frac{q}{C} = 0$，其中 $I = \\frac{dq}{dt}$。解这个微分方程得

$$q = C\\varepsilon\\left(1 - e^{-t/RC}\\right),\\qquad I = \\frac{\\varepsilon}{R}e^{-t/RC}.$$

{{figure 0}}

电荷量开始增加得快，后来越来越慢，趋于 $C\\varepsilon$；电流开始时为 $\\frac{\\varepsilon}{R}$，仿佛电容器只是一根导线，然后逐渐消失。电容器两端的电压为 $\\frac{q}{C} = \\varepsilon\\left(1 - e^{-t/RC}\\right)$。

> **注意。** $R$ 用欧姆、$C$ 用法拉，$RC$ 才是秒：$1\\ \\mathrm{k\\Omega} \\times 1\\ \\mu\\mathrm{F} = 1\\ \\mathrm{ms}$。`,
  ),
  figures: [rcGraph(1, 12, true, "U/V")],
  generate(rng) {
    const [emf, Rk, Cu, time, what] = rng.cycle(chargeCases);
    const R = Rk * 1000;
    const C = Cu * 1e-6;
    const tau = R * C;
    const f = Math.exp(-time / tau);
    const value = what === "q" ? (C * emf * (1 - f)) / 1e-6 : what === "V" ? emf * (1 - f) : ((emf / R) * f) / 1e-3;
    const unit = what === "q" ? "µC" : what === "V" ? "V" : "mA";
    const name = {
      q: t("the charge on the capacitor", "电容器上的电荷量"),
      V: t("the voltage across the capacitor", "电容器两端的电压"),
      I: t("the current", "电流"),
    }[what];
    return ask(
      t(
        `An uncharged $${Cu}\\ \\mu\\mathrm{F}$ capacitor is connected in series with a $${Rk}\\ \\mathrm{k\\Omega}$ resistor to a $${emf}\\ \\mathrm{V}$ battery at $t = 0$. What is ${name.en} at $t = ${time}\\ \\mathrm{s}$?`,
        `$t = 0$ 时，把不带电的 $${Cu}\\ \\mu\\mathrm{F}$ 电容器与 $${Rk}\\ \\mathrm{k\\Omega}$ 电阻串联后接到 $${emf}\\ \\mathrm{V}$ 的电源上。$t = ${time}\\ \\mathrm{s}$ 时${name["zh-CN"]}是多少？`,
      ),
      value,
      unit,
      what === "I"
        ? [
            slip(
              ((emf / R) * (1 - f)) / 1e-3,
              t(
                "The current is largest at the start and dies away: $I = \\frac{\\varepsilon}{R}e^{-t/RC}$.",
                "电流开始时最大，然后衰减：$I = \\frac{\\varepsilon}{R}e^{-t/RC}$。",
              ),
            ),
            slip(emf / R / 1e-3, t("That is the current at $t = 0$; it has fallen since.", "那是 $t = 0$ 时的电流；此后它已减小。")),
          ]
        : [
            slip(
              what === "q" ? (C * emf * f) / 1e-6 : emf * f,
              t("Charging rises as $1 - e^{-t/RC}$, not $e^{-t/RC}$.", "充电按 $1 - e^{-t/RC}$ 增长，不是 $e^{-t/RC}$。"),
            ),
            slip(
              what === "q" ? (C * emf) / 1e-6 : emf,
              t("That is the final value; at this time the capacitor is not yet full.", "那是最终值；此时电容器还没有充满。"),
            ),
          ],
      t(
        `The time constant is $\\tau = RC = ${Rk} \\times 10^{3} \\times ${Cu} \\times 10^{-6} = ${s(tau)}\\ \\mathrm{s}$, so $e^{-t/RC} = e^{-${s(time / tau)}} \\approx ${s(f)}$.

${what === "q" ? `$$q = C\\varepsilon\\left(1 - e^{-t/RC}\\right) = ${Cu}\\ \\mu\\mathrm{F} \\times ${emf}\\ \\mathrm{V} \\times ${s(1 - f)} \\approx ${sq(value, "µC")}.$$` : what === "V" ? `$$U_C = \\varepsilon\\left(1 - e^{-t/RC}\\right) = ${emf} \\times ${s(1 - f)} \\approx ${sq(value, "V")}.$$` : `$$I = \\frac{\\varepsilon}{R}e^{-t/RC} = \\frac{${emf}}{${Rk} \\times 10^{3}} \\times ${s(f)} \\approx ${sq(value, "mA")}.$$`}

**Check.** ${what === "I" ? `At this moment the resistor takes $IR \\approx ${s(emf * f)}\\ \\mathrm{V}$ and the capacitor the rest, $${s(emf * (1 - f))}\\ \\mathrm{V}$, adding to the emf.` : `After ${s(time / tau)} time constants the capacitor is ${s((1 - f) * 100)}\\% charged, less than full.`} ✓`,
        `时间常数 $\\tau = RC = ${Rk} \\times 10^{3} \\times ${Cu} \\times 10^{-6} = ${s(tau)}\\ \\mathrm{s}$，所以 $e^{-t/RC} = e^{-${s(time / tau)}} \\approx ${s(f)}$。

${what === "q" ? `$$q = C\\varepsilon\\left(1 - e^{-t/RC}\\right) = ${Cu}\\ \\mu\\mathrm{F} \\times ${emf}\\ \\mathrm{V} \\times ${s(1 - f)} \\approx ${sq(value, "µC")}.$$` : what === "V" ? `$$U_C = \\varepsilon\\left(1 - e^{-t/RC}\\right) = ${emf} \\times ${s(1 - f)} \\approx ${sq(value, "V")}.$$` : `$$I = \\frac{\\varepsilon}{R}e^{-t/RC} = \\frac{${emf}}{${Rk} \\times 10^{3}} \\times ${s(f)} \\approx ${sq(value, "mA")}.$$`}

**检验。** ${what === "I" ? `此刻电阻上电压 $IR \\approx ${s(emf * f)}\\ \\mathrm{V}$，电容器上为其余的 $${s(emf * (1 - f))}\\ \\mathrm{V}$，两者之和等于电动势。` : `经过 ${s(time / tau)} 个时间常数，电容器充到 ${s((1 - f) * 100)}\\%，尚未充满。`}✓`,
      ),
    );
  },
};

/** dischargeCases are the starting voltage in V, R in kΩ, C in μF, and a time in s, or the fraction of charge left when the time is asked. */
const dischargeCases: readonly (readonly [number, number, number, number, "V" | "I" | "t"])[] = [
  [12, 10, 100, 2, "V"],
  [9, 5, 200, 0.5, "I"],
  [20, 100, 10, 0.5, "t"],
  [6, 2, 1000, 1, "V"],
  [50, 1000, 4.7, 3, "I"],
  [15, 20, 50, 0.25, "t"],
  [24, 33, 100, 5, "V"],
  [10, 4, 220, 0.4, "I"],
  [100, 500, 2, 0.1, "t"],
  [3, 15, 68, 2, "V"],
  [36, 10, 330, 1.5, "I"],
  [8, 47, 47, 0.5, "t"],
];

const dischargingCapacitor: KnowledgePointDef = {
  id: "discharging-a-capacitor",
  title: t("Discharging a capacitor", "电容器放电"),
  explanation: t(
    `A capacitor charged to $V_0$, holding $Q_0 = CV_0$, discharges through a resistor $R$. Now $\\frac{q}{C} = IR$ with $I = -\\frac{dq}{dt}$, so $\\frac{dq}{dt} = -\\frac{q}{RC}$, whose solution decays exponentially:

$$q = Q_0e^{-t/RC},\\qquad U_C = V_0e^{-t/RC},\\qquad I = \\frac{V_0}{R}e^{-t/RC}.$$

{{figure 0}}

In each time $RC$ everything falls to $\\frac{1}{e} \\approx 37\\%$. To find when a fraction $f$ of the charge is left, take logarithms: $t = RC\\ln\\frac{1}{f}$; half is left after $RC\\ln 2 \\approx 0.69RC$.

> **Watch out.** All three, charge, voltage and current, fall by the **same** factor $e^{-t/RC}$.`,
    `电压为 $V_0$、电荷量为 $Q_0 = CV_0$ 的电容器通过电阻 $R$ 放电。这时 $\\frac{q}{C} = IR$，$I = -\\frac{dq}{dt}$，所以 $\\frac{dq}{dt} = -\\frac{q}{RC}$，解按指数衰减：

$$q = Q_0e^{-t/RC},\\qquad U_C = V_0e^{-t/RC},\\qquad I = \\frac{V_0}{R}e^{-t/RC}.$$

{{figure 0}}

每经过 $RC$，各量都减为原来的 $\\frac{1}{e} \\approx 37\\%$。要求电荷剩下比例 $f$ 的时刻，取对数：$t = RC\\ln\\frac{1}{f}$；剩一半需要 $RC\\ln 2 \\approx 0.69RC$。

> **注意。** 电荷量、电压和电流三者按**同一个**因子 $e^{-t/RC}$ 减小。`,
  ),
  figures: [rcGraph(2, 12, false, "U/V")],
  generate(rng) {
    const [V0, Rk, Cu, x, what] = rng.cycle(dischargeCases);
    const tau = Rk * 1000 * Cu * 1e-6;
    if (what === "t") {
      const time = tau * Math.log(1 / x);
      return ask(
        t(
          `A $${Cu}\\ \\mu\\mathrm{F}$ capacitor charged to $${V0}\\ \\mathrm{V}$ discharges through a $${Rk}\\ \\mathrm{k\\Omega}$ resistor. How long until ${x === 0.5 ? "half" : `${x * 100}\\%`} of its charge is left?`,
          `充电到 $${V0}\\ \\mathrm{V}$ 的 $${Cu}\\ \\mu\\mathrm{F}$ 电容器通过 $${Rk}\\ \\mathrm{k\\Omega}$ 的电阻放电。经过多长时间电荷剩下${x === 0.5 ? "一半" : ` $${x * 100}\\%$`}？`,
        ),
        time,
        "s",
        [
          slip(
            tau * x,
            t("Solve $e^{-t/RC} = f$ with a logarithm: $t = RC\\ln\\frac{1}{f}$.", "用对数解 $e^{-t/RC} = f$：$t = RC\\ln\\frac{1}{f}$。"),
          ),
          slip(tau * Math.log(1 / (1 - x)), t("$f$ is the fraction left, not the fraction gone.", "$f$ 是剩下的比例，不是放掉的比例。")),
          slip(tau, t("After one time constant $37\\%$ is left, not this fraction.", "经过一个时间常数剩下 $37\\%$，不是这个比例。")),
        ],
        t(
          `$\\tau = RC = ${Rk} \\times 10^{3} \\times ${Cu} \\times 10^{-6} = ${s(tau)}\\ \\mathrm{s}$. The charge left is $q = Q_0e^{-t/RC}$, so $e^{-t/RC} = ${x}$.

$$t = RC\\ln\\frac{1}{${x}} = ${s(tau)} \\times ${s(Math.log(1 / x))} \\approx ${sq(time, "s")}.$$

**Check.** ${x < 1 / Math.E ? "Less than 37% is left, so it takes longer than one time constant." : "More than 37% is left, so it takes less than one time constant."} ✓`,
          `$\\tau = RC = ${Rk} \\times 10^{3} \\times ${Cu} \\times 10^{-6} = ${s(tau)}\\ \\mathrm{s}$。剩余电荷 $q = Q_0e^{-t/RC}$，所以 $e^{-t/RC} = ${x}$。

$$t = RC\\ln\\frac{1}{${x}} = ${s(tau)} \\times ${s(Math.log(1 / x))} \\approx ${sq(time, "s")}.$$

**检验。** ${x < 1 / Math.E ? "剩下不到 37%，所以用时比一个时间常数长。" : "剩下超过 37%，所以用时不到一个时间常数。"}✓`,
        ),
      );
    }
    const f = Math.exp(-x / tau);
    const value = what === "V" ? V0 * f : ((V0 / (Rk * 1000)) * f) / 1e-3;
    return ask(
      t(
        `A $${Cu}\\ \\mu\\mathrm{F}$ capacitor charged to $${V0}\\ \\mathrm{V}$ starts to discharge through a $${Rk}\\ \\mathrm{k\\Omega}$ resistor at $t = 0$. What is ${what === "V" ? "the voltage across it" : "the current"} at $t = ${x}\\ \\mathrm{s}$?`,
        `$t = 0$ 时，充电到 $${V0}\\ \\mathrm{V}$ 的 $${Cu}\\ \\mu\\mathrm{F}$ 电容器开始通过 $${Rk}\\ \\mathrm{k\\Omega}$ 的电阻放电。$t = ${x}\\ \\mathrm{s}$ 时${what === "V" ? "它两端的电压" : "电流"}是多少？`,
      ),
      value,
      what === "V" ? "V" : "mA",
      [
        slip(
          what === "V" ? V0 * (1 - f) : ((V0 / (Rk * 1000)) * (1 - f)) / 1e-3,
          t("Discharging decays as $e^{-t/RC}$.", "放电按 $e^{-t/RC}$ 衰减。"),
        ),
        slip(
          what === "V" ? V0 * Math.exp(-x * tau) : ((V0 / (Rk * 1000)) * Math.exp(-x * tau)) / 1e-3,
          t("The exponent is $-\\frac{t}{RC}$: divide by the time constant.", "指数是 $-\\frac{t}{RC}$：要除以时间常数。"),
        ),
      ],
      t(
        `$\\tau = RC = ${Rk} \\times 10^{3} \\times ${Cu} \\times 10^{-6} = ${s(tau)}\\ \\mathrm{s}$, so after $${x}\\ \\mathrm{s}$ everything has fallen by $e^{-t/RC} = e^{-${s(x / tau)}} \\approx ${s(f)}$.

${what === "V" ? `$$U_C = V_0e^{-t/RC} = ${V0} \\times ${s(f)} \\approx ${sq(value, "V")}.$$` : `$$I = \\frac{V_0}{R}e^{-t/RC} = \\frac{${V0}}{${Rk} \\times 10^{3}} \\times ${s(f)} \\approx ${sq(value, "mA")}.$$`}

**Check.** ${x > tau ? "More than one time constant has passed, so less than 37% is left." : "Less than one time constant has passed, so more than 37% is left."} ✓`,
        `$\\tau = RC = ${Rk} \\times 10^{3} \\times ${Cu} \\times 10^{-6} = ${s(tau)}\\ \\mathrm{s}$，所以经过 $${x}\\ \\mathrm{s}$ 各量都乘以 $e^{-t/RC} = e^{-${s(x / tau)}} \\approx ${s(f)}$。

${what === "V" ? `$$U_C = V_0e^{-t/RC} = ${V0} \\times ${s(f)} \\approx ${sq(value, "V")}.$$` : `$$I = \\frac{V_0}{R}e^{-t/RC} = \\frac{${V0}}{${Rk} \\times 10^{3}} \\times ${s(f)} \\approx ${sq(value, "mA")}.$$`}

**检验。** ${x > tau ? "已超过一个时间常数，剩下不到 37%。" : "还不到一个时间常数，剩下超过 37%。"}✓`,
      ),
    );
  },
};

/** TauCase is a time constant from R in kΩ and C in μF, a resistance from τ in s and C, or τ read from a graph whose tangent meets the axis at τ, with R in kΩ to find C. */
type TauCase =
  | { readonly kind: "tau"; readonly R: number; readonly C: number }
  | { readonly kind: "R"; readonly tau: number; readonly C: number }
  | { readonly kind: "graph"; readonly tau: number; readonly V0: number; readonly R: number };

const tauCases: readonly TauCase[] = [
  { kind: "tau", R: 10, C: 100 },
  { kind: "graph", tau: 2, V0: 12, R: 20 },
  { kind: "R", tau: 0.5, C: 50 },
  { kind: "tau", R: 470, C: 2.2 },
  { kind: "graph", tau: 4, V0: 8, R: 40 },
  { kind: "R", tau: 3, C: 1000 },
  { kind: "tau", R: 1, C: 4700 },
  { kind: "graph", tau: 1, V0: 6, R: 5 },
  { kind: "R", tau: 0.02, C: 10 },
  { kind: "tau", R: 56, C: 33 },
  { kind: "graph", tau: 5, V0: 20, R: 100 },
  { kind: "R", tau: 12, C: 220 },
];

const timeConstant: KnowledgePointDef = {
  id: "time-constant-of-an-rc-circuit",
  title: t("The time constant τ = RC", "时间常数 τ = RC"),
  explanation: t(
    `The **time constant** $\\tau = RC$ sets the pace of charging and discharging. In one $\\tau$:

- a charging capacitor reaches $1 - \\frac{1}{e} \\approx 63\\%$ of its final charge;
- a discharging capacitor falls to $\\frac{1}{e} \\approx 37\\%$.

After about $5\\tau$ the process is practically over, under $1\\%$ from the end.

On a graph, the **tangent** at $t = 0$ reaches the final value (or zero) after exactly $\\tau$: the starting rate is $\\frac{V_0}{\\tau}$.

{{figure 0}}

> **Watch out.** $\\mathrm{k\\Omega} \\times \\mu\\mathrm{F} = \\mathrm{ms}$; with $R$ in ohms and $C$ in farads, $RC$ comes out in seconds.`,
    `**时间常数** $\\tau = RC$ 决定充放电的快慢。经过一个 $\\tau$：

- 充电的电容器达到最终电荷量的 $1 - \\frac{1}{e} \\approx 63\\%$；
- 放电的电容器减小到 $\\frac{1}{e} \\approx 37\\%$。

大约经过 $5\\tau$，过程基本结束，离终值不到 $1\\%$。

在图像上，$t = 0$ 处的**切线**恰好在 $\\tau$ 时到达终值（或零）：起始变化率为 $\\frac{V_0}{\\tau}$。

{{figure 0}}

> **注意。** $\\mathrm{k\\Omega} \\times \\mu\\mathrm{F} = \\mathrm{ms}$；$R$ 用欧姆、$C$ 用法拉时，$RC$ 的单位是秒。`,
  ),
  figures: [rcGraph(2, 12, false, "U/V")],
  generate(rng) {
    const f = rng.cycle(tauCases);
    if (f.kind === "tau") {
      const tau = f.R * 1000 * f.C * 1e-6;
      return ask(
        t(
          `What is the time constant of a $${f.R}\\ \\mathrm{k\\Omega}$ resistor in series with a $${f.C}\\ \\mu\\mathrm{F}$ capacitor?`,
          `$${f.R}\\ \\mathrm{k\\Omega}$ 的电阻与 $${f.C}\\ \\mu\\mathrm{F}$ 的电容器串联，时间常数是多少？`,
        ),
        tau,
        "s",
        [
          slip(f.R * f.C, t("Convert: kilohms to ohms and microfarads to farads.", "要换算：千欧化为欧，微法化为法。")),
          slip((f.R * 1000) / (f.C * 1e-6), t("$\\tau = RC$: multiply.", "$\\tau = RC$：相乘。")),
        ],
        t(
          `$$\\tau = RC = ${f.R} \\times 10^{3}\\ \\Omega \\times ${f.C} \\times 10^{-6}\\ \\mathrm{F} \\approx ${sq(tau, "s")}.$$

In that time the capacitor charges to $63\\%$ of its final charge, or discharges to $37\\%$.

**Check.** $\\mathrm{k\\Omega} \\times \\mu\\mathrm{F} = \\mathrm{ms}$: $${f.R} \\times ${f.C} = ${s(f.R * f.C)}\\ \\mathrm{ms}$. ✓`,
          `$$\\tau = RC = ${f.R} \\times 10^{3}\\ \\Omega \\times ${f.C} \\times 10^{-6}\\ \\mathrm{F} \\approx ${sq(tau, "s")}.$$

在这段时间里电容器充到最终电荷量的 $63\\%$，或放电到 $37\\%$。

**检验。** $\\mathrm{k\\Omega} \\times \\mu\\mathrm{F} = \\mathrm{ms}$：$${f.R} \\times ${f.C} = ${s(f.R * f.C)}\\ \\mathrm{ms}$。✓`,
        ),
      );
    }
    if (f.kind === "R") {
      const R = f.tau / (f.C * 1e-6);
      return ask(
        t(
          `What resistance in series with a $${f.C}\\ \\mu\\mathrm{F}$ capacitor gives a time constant of $${f.tau}\\ \\mathrm{s}$?`,
          `与 $${f.C}\\ \\mu\\mathrm{F}$ 的电容器串联，要使时间常数为 $${f.tau}\\ \\mathrm{s}$，电阻应为多少？`,
        ),
        R / 1000,
        "kΩ",
        [
          slip(f.tau * f.C * 1e-6, t("$R = \\frac{\\tau}{C}$: divide.", "$R = \\frac{\\tau}{C}$：相除。"), "Ω"),
          slip(f.tau / f.C, t("Put the capacitance in farads.", "电容要化为法拉。"), "Ω"),
        ],
        t(
          `From $\\tau = RC$:

$$R = \\frac{\\tau}{C} = \\frac{${f.tau}}{${f.C} \\times 10^{-6}} \\approx ${sq(R, "Ω")} = ${sq(R / 1000, "kΩ")}.$$

**Check.** $${s(R / 1000)}\\ \\mathrm{k\\Omega} \\times ${f.C}\\ \\mu\\mathrm{F} = ${s((R / 1000) * f.C)}\\ \\mathrm{ms} = ${f.tau}\\ \\mathrm{s}$. ✓`,
          `由 $\\tau = RC$ 得

$$R = \\frac{\\tau}{C} = \\frac{${f.tau}}{${f.C} \\times 10^{-6}} \\approx ${sq(R, "Ω")} = ${sq(R / 1000, "kΩ")}.$$

**检验。** $${s(R / 1000)}\\ \\mathrm{k\\Omega} \\times ${f.C}\\ \\mu\\mathrm{F} = ${s((R / 1000) * f.C)}\\ \\mathrm{ms} = ${f.tau}\\ \\mathrm{s}$。✓`,
        ),
      );
    }
    const C = f.tau / (f.R * 1000);
    return drawn(
      ask(
        t(
          `The graph shows the voltage across a capacitor discharging through a $${f.R}\\ \\mathrm{k\\Omega}$ resistor; the dashed line is the tangent to the curve at $t = 0$. What is the capacitance?`,
          `图为电容器通过 $${f.R}\\ \\mathrm{k\\Omega}$ 电阻放电时两端电压随时间变化的图像，虚线是曲线在 $t = 0$ 处的切线。电容是多少？`,
        ),
        C / 1e-6,
        "µF",
        [
          slip(
            (f.tau * 0.37) / (f.R * 1000) / 1e-6,
            t("The tangent meets the time axis at $\\tau$ itself.", "切线与时间轴的交点就是 $\\tau$。"),
          ),
          slip((f.tau * f.R * 1000) / 1e-6, t("$C = \\frac{\\tau}{R}$: divide.", "$C = \\frac{\\tau}{R}$：相除。")),
        ],
        t(
          `The tangent at $t = 0$ falls at the starting rate $\\frac{V_0}{\\tau}$, so it reaches zero at $t = \\tau$: from the graph, $\\tau = ${f.tau}\\ \\mathrm{s}$.

$$C = \\frac{\\tau}{R} = \\frac{${f.tau}}{${f.R} \\times 10^{3}} \\approx ${sq(C, "F")} = ${sq(C / 1e-6, "µF")}.$$

**Check.** At $t = ${f.tau}\\ \\mathrm{s}$ the curve is at about $37\\%$ of $${f.V0}\\ \\mathrm{V}$, $${s(0.368 * f.V0)}\\ \\mathrm{V}$. ✓`,
          `$t = 0$ 处的切线以起始变化率 $\\frac{V_0}{\\tau}$ 下降，所以在 $t = \\tau$ 时到达零：由图得 $\\tau = ${f.tau}\\ \\mathrm{s}$。

$$C = \\frac{\\tau}{R} = \\frac{${f.tau}}{${f.R} \\times 10^{3}} \\approx ${sq(C, "F")} = ${sq(C / 1e-6, "µF")}.$$

**检验。** $t = ${f.tau}\\ \\mathrm{s}$ 时曲线约为 $${f.V0}\\ \\mathrm{V}$ 的 $37\\%$，即 $${s(0.368 * f.V0)}\\ \\mathrm{V}$。✓`,
        ),
      ),
      rcGraph(f.tau, f.V0, false, "U/V"),
    );
  },
};

/** rcCircuits teaches charging and discharging capacitors through resistors and the time constant RC. */
export const rcCircuits: TopicDef = {
  id: "rc-circuits",
  title: t("RC Circuits", "RC 电路"),
  summary: t(
    "Solve RC circuits: charging q = Cε(1 − e^(−t/RC)), discharging q = Q₀e^(−t/RC), the current at time t and the time constant τ = RC.",
    "求解 RC 电路：充电 q = Cε(1 − e^(−t/RC))，放电 q = Q₀e^(−t/RC)，某时刻的电流，以及时间常数 τ = RC。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["capacitors", "emf-and-internal-resistance"],
  encompasses: [],
  intro: t(
    `A camera flash whines for a few seconds before it is ready; a heart pacemaker ticks at a steady rhythm; a wiper on a slow setting pauses between sweeps. Each times itself with a capacitor filling or emptying through a resistor.

The charge does not change steadily but exponentially, and a single number, RC, sets the pace.

In this lesson we solve circuits of resistors and capacitors in time.`,
    `相机闪光灯要充电几秒才能用；心脏起搏器以稳定的节奏跳动；雨刮器在慢档时两次刮动之间会停顿。它们都用电容器通过电阻充电或放电来计时。

电荷量不是均匀变化，而是按指数变化，一个数 RC 决定了快慢。

这节课求解电阻电容电路随时间的变化。`,
  ),
  knowledgePoints: [chargingCapacitor, dischargingCapacitor, timeConstant],
};

// ---------------------------------------------------------------- the Biot–Savart law

const loopFigure = fig(
  source({ kind: "loop" }),
  "A circular loop of radius R carrying current I, seen at a slant; the point P is on its axis a distance x from its centre.",
  "通有电流 I、半径为 R 的圆形线圈（斜视图）；P 点在其轴线上，距圆心 x。",
);
const wireFigure = fig(
  source({ kind: "wire" }),
  "A straight wire of finite length carrying current I upward; the point P is a distance d from the wire, and the lines from P to the wire's ends make angles θ₁ and θ₂ with the perpendicular from P.",
  "向上通有电流 I 的有限长直导线；P 点到导线的距离为 d，P 与导线两端的连线和 P 到导线的垂线分别成 θ₁、θ₂ 角。",
);
/** arcFigure draws an arc of current spanning `angle` degrees about P. */
const arcFigure = (angle: number) =>
  fig(
    source({ kind: "arc", angle }),
    `An arc of wire of radius R spanning an angle θ of ${angle}° carries current I; P is the arc's centre.`,
    `半径为 R、圆心角 θ 为 ${angle}° 的圆弧导线通有电流 I；P 是圆弧的圆心。`,
  );

/** arcCases are the current in A, the radius in cm, the angle in degrees (360 for whole loops) and the number of turns. */
const arcCases: readonly (readonly [number, number, number, number])[] = [
  [5, 10, 360, 1],
  [4, 5, 180, 1],
  [2, 8, 90, 1],
  [3, 6, 360, 50],
  [10, 20, 120, 1],
  [6, 3, 270, 1],
  [1.5, 4, 360, 200],
  [8, 12, 60, 1],
  [12, 15, 180, 1],
  [2.5, 5, 360, 10],
  [20, 25, 90, 1],
  [7, 7, 240, 1],
];

const loopCentre: KnowledgePointDef = {
  id: "field-at-the-centre-of-a-loop-or-arc",
  title: t("The field at the centre of a loop or an arc", "圆线圈或圆弧圆心处的磁场"),
  explanation: t(
    `The **Biot–Savart law** gives the field of a short piece $d\\vec l$ of a wire carrying current $I$, at displacement $\\vec r$ from it:

$$d\\vec B = \\frac{\\mu_0}{4\\pi}\\frac{I\\,d\\vec l \\times \\hat r}{r^{2}},\\qquad dB = \\frac{\\mu_0}{4\\pi}\\frac{I\\,dl\\sin\\theta}{r^{2}}.$$

At the centre of an arc of radius $R$, every piece is $R$ away and at right angles to $\\vec r$, and all give fields in the same direction. Adding them over the arc's length $R\\theta$:

{{figure 0}}

$$B = \\frac{\\mu_0}{4\\pi}\\frac{I\\,R\\theta}{R^{2}} = \\frac{\\mu_0 I\\theta}{4\\pi R}.$$

A whole loop, $\\theta = 2\\pi$, gives $B = \\frac{\\mu_0 I}{2R}$; a coil of $N$ turns, $\\frac{\\mu_0 NI}{2R}$. The straight leads that point at the centre add nothing, since there $d\\vec l \\parallel \\vec r$.

> **Watch out.** Put the angle in **radians**, and the radius in metres; $\\frac{\\mu_0}{4\\pi} = 10^{-7}\\ \\mathrm{T \\cdot m/A}$ exactly.`,
    `**毕奥–萨伐尔定律**给出通有电流 $I$ 的一小段导线 $d\\vec l$ 在位移 $\\vec r$ 处产生的磁场：

$$d\\vec B = \\frac{\\mu_0}{4\\pi}\\frac{I\\,d\\vec l \\times \\hat r}{r^{2}},\\qquad dB = \\frac{\\mu_0}{4\\pi}\\frac{I\\,dl\\sin\\theta}{r^{2}}.$$

在半径为 $R$ 的圆弧的圆心处，每一小段都相距 $R$、与 $\\vec r$ 垂直，产生的磁场方向相同。沿弧长 $R\\theta$ 相加：

{{figure 0}}

$$B = \\frac{\\mu_0}{4\\pi}\\frac{I\\,R\\theta}{R^{2}} = \\frac{\\mu_0 I\\theta}{4\\pi R}.$$

整个圆线圈 $\\theta = 2\\pi$，$B = \\frac{\\mu_0 I}{2R}$；$N$ 匝线圈为 $\\frac{\\mu_0 NI}{2R}$。指向圆心的直导线部分没有贡献，因为那里 $d\\vec l \\parallel \\vec r$。

> **注意。** 角度用**弧度**，半径用米；$\\frac{\\mu_0}{4\\pi} = 10^{-7}\\ \\mathrm{T \\cdot m/A}$（精确值）。`,
  ),
  figures: [arcFigure(120)],
  generate(rng) {
    const [I, Rcm, angle, N] = rng.cycle(arcCases);
    const R = Rcm / 100;
    const theta = (angle * Math.PI) / 180;
    const B = (1e-7 * N * I * theta) / R;
    const loop = angle === 360;
    const problem = ask(
      loop
        ? t(
            `A flat circular coil of ${N === 1 ? "one turn" : `${N} turns`} and radius $${Rcm}\\ \\mathrm{cm}$ carries $${I}\\ \\mathrm{A}$. What is the magnetic field at its centre?${takeMu.en}`,
            `${N === 1 ? "单匝" : `${N} 匝`}、半径为 $${Rcm}\\ \\mathrm{cm}$ 的扁平圆线圈通有 $${I}\\ \\mathrm{A}$ 的电流。圆心处的磁感应强度是多少？${takeMu["zh-CN"]}`,
          )
        : t(
            `A wire bent into an arc of radius $${Rcm}\\ \\mathrm{cm}$ spanning $${angle}^{\\circ}$ carries $${I}\\ \\mathrm{A}$; its straight leads point at the arc's centre. What is the magnetic field at the centre?${takeMu.en}`,
            `导线弯成半径为 $${Rcm}\\ \\mathrm{cm}$、圆心角为 $${angle}^{\\circ}$ 的圆弧，通有 $${I}\\ \\mathrm{A}$ 的电流，两端的直导线沿半径指向圆心。圆心处的磁感应强度是多少？${takeMu["zh-CN"]}`,
          ),
      B / 1e-6,
      "µT",
      [
        slip((1e-7 * N * I * angle) / R / 1e-6, t("Put the angle in radians.", "角度要化为弧度。")),
        slip(
          (2e-7 * N * I) / R / 1e-6,
          t(
            "That is a long straight wire's field, $\\frac{\\mu_0 I}{2\\pi R}$; an arc gives $\\frac{\\mu_0 I\\theta}{4\\pi R}$.",
            "那是长直导线的磁场 $\\frac{\\mu_0 I}{2\\pi R}$；圆弧是 $\\frac{\\mu_0 I\\theta}{4\\pi R}$。",
          ),
        ),
        slip((1e-7 * N * I * theta) / Rcm / 1e-6, t("Put the radius in metres.", "半径要化为米。")),
      ],
      t(
        `Each piece of the ${loop ? "coil" : "arc"} is $R = ${R}\\ \\mathrm{m}$ from the centre and perpendicular to the line to it, and all give fields the same way. ${loop ? `A whole turn spans $\\theta = 2\\pi$${N > 1 ? `, and the ${N} turns add` : ""}.` : `The angle is $\\theta = ${angle}^{\\circ} = ${s(theta)}\\ \\mathrm{rad}$; the straight leads add nothing.`}

$$B = \\frac{\\mu_0 ${N > 1 ? "N" : ""}I\\theta}{4\\pi R} = \\frac{10^{-7} \\times ${N > 1 ? `${N} \\times ` : ""}${I} \\times ${s(theta)}}{${R}} \\approx ${sq(B, "T")} = ${sq(B / 1e-6, "µT")}.$$

**Check.** ${loop ? `It equals $\\frac{\\mu_0 NI}{2R}$, as for any loop.` : `It is $\\frac{${angle}}{360}$ of the field of a whole loop, $\\frac{\\mu_0 I}{2R} \\approx ${sq((2 * Math.PI * 1e-7 * I) / R / 1e-6, "µT")}$.`} ✓`,
        `${loop ? "线圈" : "圆弧"}上每一小段到圆心的距离都是 $R = ${R}\\ \\mathrm{m}$，且与连线垂直，产生的磁场方向相同。${loop ? `一整匝对应 $\\theta = 2\\pi$${N > 1 ? `，${N} 匝相加` : ""}。` : `圆心角 $\\theta = ${angle}^{\\circ} = ${s(theta)}\\ \\mathrm{rad}$；直导线部分没有贡献。`}

$$B = \\frac{\\mu_0 ${N > 1 ? "N" : ""}I\\theta}{4\\pi R} = \\frac{10^{-7} \\times ${N > 1 ? `${N} \\times ` : ""}${I} \\times ${s(theta)}}{${R}} \\approx ${sq(B, "T")} = ${sq(B / 1e-6, "µT")}.$$

**检验。** ${loop ? `它等于 $\\frac{\\mu_0 NI}{2R}$，与任何圆线圈相同。` : `它是整个圆线圈磁场 $\\frac{\\mu_0 I}{2R} \\approx ${sq((2 * Math.PI * 1e-7 * I) / R / 1e-6, "µT")}$ 的 $\\frac{${angle}}{360}$。`}✓`,
      ),
    );
    return loop ? problem : drawn(problem, arcFigure(angle));
  },
};

/** axisCases are the current in A, the radius and the distance along the axis in cm. */
const axisCases: readonly (readonly [number, number, number])[] = [
  [5, 10, 10],
  [3, 5, 12],
  [10, 20, 15],
  [2, 4, 3],
  [8, 15, 20],
  [4, 6, 8],
  [12, 25, 0],
  [6, 10, 30],
  [1.5, 3, 4],
  [20, 50, 50],
  [7, 8, 6],
  [9, 12, 5],
];

const loopAxis: KnowledgePointDef = {
  id: "field-on-the-axis-of-a-loop",
  title: t("The field on the axis of a current loop", "圆电流轴线上的磁场"),
  explanation: t(
    `At a point P on the axis of a loop of radius $R$, a distance $x$ from its centre, every piece $dl$ is $r = \\sqrt{x^{2} + R^{2}}$ away and perpendicular to $\\vec r$. Each $d\\vec B$ is tilted; by symmetry the components across the axis cancel, and the axial ones, a fraction $\\frac{R}{r}$, add:

{{figure 0}}

$$B = \\int \\frac{\\mu_0}{4\\pi}\\frac{I\\,dl}{r^{2}}\\cdot\\frac{R}{r} = \\frac{\\mu_0 IR^{2}}{2(x^{2} + R^{2})^{3/2}}.$$

At the centre, $x = 0$, this is $\\frac{\\mu_0 I}{2R}$. Far away, $x \\gg R$, it falls as $\\frac{1}{x^{3}}$, like the field of a bar magnet: a loop is a **magnetic dipole**.

> **Watch out.** The power is $\\frac{3}{2}$ on $x^{2} + R^{2}$, and $R^{2}$ stands on top.`,
    `在半径为 $R$ 的圆线圈轴线上、距圆心 $x$ 的 P 点，每一小段 $dl$ 到 P 的距离都是 $r = \\sqrt{x^{2} + R^{2}}$，且与 $\\vec r$ 垂直。每个 $d\\vec B$ 都是倾斜的；由对称性，垂直于轴线的分量抵消，沿轴线的分量（占 $\\frac{R}{r}$）相加：

{{figure 0}}

$$B = \\int \\frac{\\mu_0}{4\\pi}\\frac{I\\,dl}{r^{2}}\\cdot\\frac{R}{r} = \\frac{\\mu_0 IR^{2}}{2(x^{2} + R^{2})^{3/2}}.$$

在圆心 $x = 0$ 处为 $\\frac{\\mu_0 I}{2R}$。在远处 $x \\gg R$，磁场按 $\\frac{1}{x^{3}}$ 减小，与条形磁铁的磁场相似：圆电流是一个**磁偶极子**。

> **注意。** $x^{2} + R^{2}$ 的指数是 $\\frac{3}{2}$，分子上是 $R^{2}$。`,
  ),
  figures: [loopFigure],
  generate(rng) {
    const [I, Rcm, xcm] = rng.cycle(axisCases);
    const [R, x] = [Rcm / 100, xcm / 100];
    const r2 = x * x + R * R;
    const B = (mu0 * I * R * R) / (2 * r2 ** 1.5);
    const centre = (mu0 * I) / (2 * R);
    return drawn(
      ask(
        t(
          `A circular loop of radius $${Rcm}\\ \\mathrm{cm}$ carries $${I}\\ \\mathrm{A}$. What is the magnetic field on its axis${xcm === 0 ? " at its centre" : `, $${xcm}\\ \\mathrm{cm}$ from its centre`}?${takeMu.en}`,
          `半径为 $${Rcm}\\ \\mathrm{cm}$ 的圆线圈通有 $${I}\\ \\mathrm{A}$ 的电流。其轴线上${xcm === 0 ? "圆心处" : `距圆心 $${xcm}\\ \\mathrm{cm}$ 处`}的磁感应强度是多少？${takeMu["zh-CN"]}`,
        ),
        B / 1e-6,
        "µT",
        [
          ...(xcm === 0
            ? [
                slip(
                  (mu0 * I) / (2 * Math.PI * R) / 1e-6,
                  t(
                    "A loop's centre field is $\\frac{\\mu_0 I}{2R}$, without the $\\pi$ of a straight wire.",
                    "圆电流圆心处是 $\\frac{\\mu_0 I}{2R}$，没有直导线公式中的 $\\pi$。",
                  ),
                ),
              ]
            : [
                slip(centre / 1e-6, t("That is the field at the centre; on the axis it is weaker.", "那是圆心处的磁场；轴线上更弱。")),
                slip(
                  (mu0 * I * R * R) / (2 * r2) / 1e-6,
                  t("The power on $x^{2} + R^{2}$ is $\\frac{3}{2}$.", "$x^{2} + R^{2}$ 的指数是 $\\frac{3}{2}$。"),
                ),
              ]),
        ],
        t(
          `Every piece of the loop is $r = \\sqrt{x^{2} + R^{2}} \\approx ${s(Math.sqrt(r2))}\\ \\mathrm{m}$ from P; the components across the axis cancel and the axial ones add:

$$B = \\frac{\\mu_0 IR^{2}}{2(x^{2} + R^{2})^{3/2}} = \\frac{4\\pi \\times 10^{-7} \\times ${I} \\times ${R}^{2}}{2 \\times (${s(r2, 4)})^{3/2}} \\approx ${sq(B, "T")} = ${sq(B / 1e-6, "µT")}.$$

**Check.** ${xcm === 0 ? `At the centre the formula becomes $\\frac{\\mu_0 I}{2R}$, the same value.` : `It is less than the field at the centre, $\\frac{\\mu_0 I}{2R} \\approx ${sq(centre / 1e-6, "µT")}$.`} ✓`,
          `线圈上每一小段到 P 的距离 $r = \\sqrt{x^{2} + R^{2}} \\approx ${s(Math.sqrt(r2))}\\ \\mathrm{m}$；垂直轴线的分量抵消，沿轴线的分量相加：

$$B = \\frac{\\mu_0 IR^{2}}{2(x^{2} + R^{2})^{3/2}} = \\frac{4\\pi \\times 10^{-7} \\times ${I} \\times ${R}^{2}}{2 \\times (${s(r2, 4)})^{3/2}} \\approx ${sq(B, "T")} = ${sq(B / 1e-6, "µT")}.$$

**检验。** ${xcm === 0 ? `在圆心处公式化为 $\\frac{\\mu_0 I}{2R}$，结果相同。` : `它小于圆心处的磁场 $\\frac{\\mu_0 I}{2R} \\approx ${sq(centre / 1e-6, "µT")}$。`}✓`,
        ),
      ),
      loopFigure,
    );
  },
};

/** WireCase is a wire of length L in cm with P opposite its midpoint or one end at d cm, or with the angles θ₁ and θ₂ given; the current in A. */
type WireCase =
  | { readonly kind: "middle" | "end"; readonly I: number; readonly L: number; readonly d: number }
  | { readonly kind: "angles"; readonly I: number; readonly a1: number; readonly a2: number; readonly d: number };

const wireCases: readonly WireCase[] = [
  { kind: "middle", I: 5, L: 20, d: 10 },
  { kind: "end", I: 4, L: 30, d: 10 },
  { kind: "angles", I: 6, a1: 30, a2: 60, d: 5 },
  { kind: "middle", I: 10, L: 10, d: 5 },
  { kind: "end", I: 8, L: 40, d: 30 },
  { kind: "angles", I: 3, a1: 45, a2: 45, d: 2 },
  { kind: "middle", I: 2, L: 100, d: 5 },
  { kind: "end", I: 12, L: 15, d: 20 },
  { kind: "angles", I: 10, a1: 0, a2: 30, d: 4 },
  { kind: "middle", I: 7, L: 24, d: 16 },
  { kind: "angles", I: 5, a1: 60, a2: 60, d: 8 },
  { kind: "end", I: 1.5, L: 12, d: 5 },
];

const finiteWire: KnowledgePointDef = {
  id: "field-of-a-finite-wire",
  title: t("The field of a straight wire of finite length", "有限长直导线的磁场"),
  explanation: t(
    `Integrating the Biot–Savart law along a straight wire, at a point P a perpendicular distance $d$ from it, gives

$$B = \\frac{\\mu_0 I}{4\\pi d}(\\sin\\theta_1 + \\sin\\theta_2),$$

where $\\theta_1$ and $\\theta_2$ are the angles at P between the perpendicular to the wire and the lines to its two ends.

{{figure 0}}

- P opposite the **middle** of a wire of length $L$: $\\sin\\theta_1 = \\sin\\theta_2 = \\frac{L/2}{\\sqrt{d^{2} + (L/2)^{2}}}$.
- P opposite one **end**: $\\theta_1 = 0$ and $\\sin\\theta_2 = \\frac{L}{\\sqrt{d^{2} + L^{2}}}$.
- An **infinite** wire: $\\theta_1 = \\theta_2 = 90^{\\circ}$, giving the familiar $\\frac{\\mu_0 I}{2\\pi d}$.

> **Watch out.** The angles are measured from the **perpendicular** at P, not from the wire; an end beside P's foot on the wire has angle $0$.`,
    `沿直导线对毕奥–萨伐尔定律积分，在到导线垂直距离为 $d$ 的 P 点得

$$B = \\frac{\\mu_0 I}{4\\pi d}(\\sin\\theta_1 + \\sin\\theta_2),$$

其中 $\\theta_1$、$\\theta_2$ 是 P 点处到导线的垂线与 P 到导线两端连线的夹角。

{{figure 0}}

- P 正对长为 $L$ 的导线**中点**：$\\sin\\theta_1 = \\sin\\theta_2 = \\frac{L/2}{\\sqrt{d^{2} + (L/2)^{2}}}$。
- P 正对导线一**端**：$\\theta_1 = 0$，$\\sin\\theta_2 = \\frac{L}{\\sqrt{d^{2} + L^{2}}}$。
- **无限长**导线：$\\theta_1 = \\theta_2 = 90^{\\circ}$，得熟悉的 $\\frac{\\mu_0 I}{2\\pi d}$。

> **注意。** 角度从 P 点处的**垂线**量起，不是从导线量起；位于垂足处的端点对应的角为 $0$。`,
  ),
  figures: [wireFigure],
  generate(rng) {
    const f = rng.cycle(wireCases);
    const d = f.d / 100;
    let s1: number;
    let s2: number;
    if (f.kind === "angles") {
      s1 = Math.sin((f.a1 * Math.PI) / 180);
      s2 = Math.sin((f.a2 * Math.PI) / 180);
    } else if (f.kind === "middle") {
      const half = f.L / 200;
      s1 = s2 = half / Math.sqrt(d * d + half * half);
    } else {
      const L = f.L / 100;
      s1 = 0;
      s2 = L / Math.sqrt(d * d + L * L);
    }
    const B = ((1e-7 * f.I) / d) * (s1 + s2);
    const infinite = (2e-7 * f.I) / d;
    const where =
      f.kind === "angles"
        ? t(
            `the lines from P to the wire's ends make angles of $${f.a1}^{\\circ}$ and $${f.a2}^{\\circ}$ with the perpendicular from P to the wire, and P is $${f.d}\\ \\mathrm{cm}$ from the wire`,
            `P 到导线两端的连线与 P 到导线的垂线分别成 $${f.a1}^{\\circ}$ 和 $${f.a2}^{\\circ}$ 角，P 到导线的距离为 $${f.d}\\ \\mathrm{cm}$`,
          )
        : t(
            `the wire is $${f.L}\\ \\mathrm{cm}$ long and P is $${f.d}\\ \\mathrm{cm}$ from it, opposite its ${f.kind === "middle" ? "midpoint" : "end"}`,
            `导线长 $${f.L}\\ \\mathrm{cm}$，P 距导线 $${f.d}\\ \\mathrm{cm}$，正对导线的${f.kind === "middle" ? "中点" : "一端"}`,
          );
    return drawn(
      ask(
        t(
          `A straight wire carries $${f.I}\\ \\mathrm{A}$; ${where.en}. What is the magnetic field at P due to the wire?${takeMu.en}`,
          `直导线通有 $${f.I}\\ \\mathrm{A}$ 的电流；${where["zh-CN"]}。导线在 P 点产生的磁感应强度是多少？${takeMu["zh-CN"]}`,
        ),
        B / 1e-6,
        "µT",
        [
          slip(
            infinite / 1e-6,
            t(
              "That is the field of an infinite wire; a finite one gives $\\frac{\\mu_0 I}{4\\pi d}(\\sin\\theta_1 + \\sin\\theta_2)$.",
              "那是无限长导线的磁场；有限长导线为 $\\frac{\\mu_0 I}{4\\pi d}(\\sin\\theta_1 + \\sin\\theta_2)$。",
            ),
          ),
          ...(f.kind === "angles" && f.a1 !== f.a2
            ? [
                slip(
                  (((1e-7 * f.I) / d) * (Math.cos((f.a1 * Math.PI) / 180) + Math.cos((f.a2 * Math.PI) / 180))) / 1e-6,
                  t("The angles are from the perpendicular, so take their sines.", "角是与垂线的夹角，所以取正弦。"),
                ),
              ]
            : []),
        ],
        t(
          `Here $\\sin\\theta_1 ${s1 === 0 ? "=" : "\\approx"} ${s(s1)}$ and $\\sin\\theta_2 \\approx ${s(s2)}$${f.kind === "middle" ? `, each $\\frac{L/2}{\\sqrt{d^{2} + (L/2)^{2}}}$` : f.kind === "end" ? `: P's foot on the wire is at one end, and $\\sin\\theta_2 = \\frac{L}{\\sqrt{d^{2} + L^{2}}}$` : ""}.

$$B = \\frac{\\mu_0 I}{4\\pi d}(\\sin\\theta_1 + \\sin\\theta_2) = \\frac{10^{-7} \\times ${f.I}}{${d}} \\times ${s(s1 + s2)} \\approx ${sq(B, "T")} = ${sq(B / 1e-6, "µT")}.$$

**Check.** It is less than an infinite wire's $\\frac{\\mu_0 I}{2\\pi d} \\approx ${sq(infinite / 1e-6, "µT")}$, since each sine is below 1. ✓`,
          `这里 $\\sin\\theta_1 ${s1 === 0 ? "=" : "\\approx"} ${s(s1)}$，$\\sin\\theta_2 \\approx ${s(s2)}$${f.kind === "middle" ? `，都等于 $\\frac{L/2}{\\sqrt{d^{2} + (L/2)^{2}}}$` : f.kind === "end" ? `：垂足在导线一端，$\\sin\\theta_2 = \\frac{L}{\\sqrt{d^{2} + L^{2}}}$` : ""}。

$$B = \\frac{\\mu_0 I}{4\\pi d}(\\sin\\theta_1 + \\sin\\theta_2) = \\frac{10^{-7} \\times ${f.I}}{${d}} \\times ${s(s1 + s2)} \\approx ${sq(B, "T")} = ${sq(B / 1e-6, "µT")}.$$

**检验。** 它小于无限长导线的 $\\frac{\\mu_0 I}{2\\pi d} \\approx ${sq(infinite / 1e-6, "µT")}$，因为每个正弦都小于 1。✓`,
        ),
      ),
      wireFigure,
    );
  },
};

/** biotSavart teaches the Biot–Savart law: fields of arcs, loops on their axis and finite straight wires. */
export const biotSavart: TopicDef = {
  id: "biot-savart-law",
  title: t("The Biot–Savart Law", "毕奥–萨伐尔定律"),
  summary: t(
    "Use the Biot–Savart law to find the magnetic field at the centre of a loop or arc, on the axis of a loop, and near a straight wire of finite length.",
    "用毕奥–萨伐尔定律求圆线圈或圆弧圆心处、圆线圈轴线上以及有限长直导线附近的磁场。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["magnetic-flux-density-and-flux"],
  encompasses: [],
  intro: t(
    `Every current makes a magnetic field, but how strong, and where? In 1820, within weeks of Ørsted's discovery, Biot and Savart measured the field around wires and found the rule for each small piece of current.

Like Coulomb's law for charges, their law is added up by integration, and symmetry does much of the work.

In this lesson we use the Biot–Savart law to find the fields of loops, arcs and wires.`,
    `每一个电流都会产生磁场，但有多强、在哪里？1820 年，在奥斯特发现电流磁效应后的几周内，毕奥和萨伐尔测量了导线周围的磁场，找到了每一小段电流产生磁场的规律。

与电荷的库仑定律一样，这个定律要用积分相加，而对称性能省去大部分计算。

这节课用毕奥–萨伐尔定律求圆线圈、圆弧和直导线的磁场。`,
  ),
  knowledgePoints: [loopCentre, loopAxis, finiteWire],
};

// ---------------------------------------------------------------- Ampère's law

/** thickCases are the current in A, the wire's radius and the distance from its axis in mm. */
const thickCases: readonly (readonly [number, number, number])[] = [
  [10, 2, 1],
  [10, 2, 5],
  [20, 5, 3],
  [5, 1, 4],
  [30, 4, 2],
  [15, 3, 10],
  [8, 2, 0.5],
  [25, 5, 25],
  [12, 3, 1.5],
  [40, 10, 6],
  [6, 1.5, 3],
  [50, 8, 40],
];

const thickWire: KnowledgePointDef = {
  id: "field-inside-and-outside-a-long-wire",
  title: t("Ampère's law: inside and outside a long wire", "安培环路定理：长导线内外的磁场"),
  explanation: t(
    `**Ampère's law**: around any closed loop, the line integral of $\\vec B$ equals $\\mu_0$ times the current threading the loop:

$$\\oint \\vec B \\cdot d\\vec l = \\mu_0 I_{\\text{enc}}.$$

Like Gauss's law, it gives fields quickly when symmetry makes $B$ constant along a loop. Around a long straight wire of radius $R$ carrying current $I$ spread evenly, take a circle of radius $r$ about the axis, so $\\oint \\vec B \\cdot d\\vec l = B \\cdot 2\\pi r$:

- **outside**, $r \\ge R$: all of $I$ is enclosed, $B = \\frac{\\mu_0 I}{2\\pi r}$;
- **inside**, $r < R$: the fraction $\\frac{r^{2}}{R^{2}}$ of the current is enclosed, $B = \\frac{\\mu_0 Ir}{2\\pi R^{2}}$.

The field is greatest at the surface and zero on the axis.

> **Watch out.** Inside, the enclosed current grows with the **area** of the loop, $r^{2}$, so the field grows in proportion to $r$.`,
    `**安培环路定理**：沿任意闭合回路，$\\vec B$ 的线积分等于 $\\mu_0$ 乘以穿过回路的电流：

$$\\oint \\vec B \\cdot d\\vec l = \\mu_0 I_{\\text{内}}.$$

与高斯定理一样，当对称性使 $B$ 沿回路大小不变时，用它求磁场很快。半径为 $R$ 的长直导线均匀通有电流 $I$，取以轴线为中心、半径为 $r$ 的圆，$\\oint \\vec B \\cdot d\\vec l = B \\cdot 2\\pi r$：

- **导线外** $r \\ge R$：包围全部电流，$B = \\frac{\\mu_0 I}{2\\pi r}$；
- **导线内** $r < R$：包围 $\\frac{r^{2}}{R^{2}}$ 的电流，$B = \\frac{\\mu_0 Ir}{2\\pi R^{2}}$。

导线表面处磁场最强，轴线上为零。

> **注意。** 在导线内，包围的电流随回路**面积** $r^{2}$ 增大，所以磁场与 $r$ 成正比。`,
  ),
  generate(rng) {
    const [I, Rmm, rmm] = rng.cycle(thickCases);
    const [R, r] = [Rmm / 1000, rmm / 1000];
    const inside = r < R;
    const B = inside ? (2e-7 * I * r) / (R * R) : (2e-7 * I) / r;
    return ask(
      t(
        `A long straight wire of radius $${Rmm}\\ \\mathrm{mm}$ carries $${I}\\ \\mathrm{A}$, spread evenly over its cross-section. What is the magnetic field $${rmm}\\ \\mathrm{mm}$ from its axis?${takeMu.en}`,
        `半径为 $${Rmm}\\ \\mathrm{mm}$ 的长直导线通有 $${I}\\ \\mathrm{A}$ 的电流，电流在横截面上均匀分布。距轴线 $${rmm}\\ \\mathrm{mm}$ 处的磁感应强度是多少？${takeMu["zh-CN"]}`,
      ),
      B / 1e-3,
      "mT",
      inside
        ? [
            slip(
              (2e-7 * I) / r / 1e-3,
              t(
                "Inside the wire only part of the current is enclosed, $\\frac{r^{2}}{R^{2}}I$.",
                "导线内只包围部分电流 $\\frac{r^{2}}{R^{2}}I$。",
              ),
            ),
            slip(
              (((2e-7 * I * r * r) / (R * R * r)) * (r / R)) / 1e-3,
              t("The enclosed current goes as $r^{2}$, so $B \\propto r$.", "包围的电流与 $r^{2}$ 成正比，所以 $B \\propto r$。"),
            ),
          ]
        : [
            slip(
              (2e-7 * I * r) / (R * R) / 1e-3,
              t(
                "Outside, all the current is enclosed: $B = \\frac{\\mu_0 I}{2\\pi r}$.",
                "导线外包围全部电流：$B = \\frac{\\mu_0 I}{2\\pi r}$。",
              ),
            ),
            slip((2e-7 * I) / R / 1e-3, t("Use the distance from the axis, $r$, not the radius.", "要用到轴线的距离 $r$，不是半径。")),
          ],
      t(
        `Take a circle of radius $r = ${rmm}\\ \\mathrm{mm}$ about the axis, ${inside ? "inside" : "outside"} the wire. It encloses ${inside ? `$I\\frac{r^{2}}{R^{2}} = ${I} \\times \\left(\\frac{${rmm}}{${Rmm}}\\right)^{2} \\approx ${s((I * r * r) / (R * R))}\\ \\mathrm{A}$` : `all $${I}\\ \\mathrm{A}$`}, and $B \\cdot 2\\pi r = \\mu_0 I_{\\text{enc}}$.

$$B = ${inside ? "\\frac{\\mu_0 Ir}{2\\pi R^{2}}" : "\\frac{\\mu_0 I}{2\\pi r}"} = ${inside ? `\\frac{2 \\times 10^{-7} \\times ${I} \\times ${s(r)}}{(${s(R)})^{2}}` : `\\frac{2 \\times 10^{-7} \\times ${I}}{${s(r)}}`} \\approx ${sq(B, "T")} = ${sq(B / 1e-3, "mT")}.$$

**Check.** It is no more than the field at the surface, $\\frac{\\mu_0 I}{2\\pi R} \\approx ${sq((2e-7 * I) / R / 1e-3, "mT")}$, the greatest anywhere. ✓`,
        `取以轴线为中心、半径 $r = ${rmm}\\ \\mathrm{mm}$ 的圆，它在导线${inside ? "内" : "外"}，包围电流 ${inside ? `$I\\frac{r^{2}}{R^{2}} = ${I} \\times \\left(\\frac{${rmm}}{${Rmm}}\\right)^{2} \\approx ${s((I * r * r) / (R * R))}\\ \\mathrm{A}$` : `全部 $${I}\\ \\mathrm{A}$`}，且 $B \\cdot 2\\pi r = \\mu_0 I_{\\text{内}}$。

$$B = ${inside ? "\\frac{\\mu_0 Ir}{2\\pi R^{2}}" : "\\frac{\\mu_0 I}{2\\pi r}"} = ${inside ? `\\frac{2 \\times 10^{-7} \\times ${I} \\times ${s(r)}}{(${s(R)})^{2}}` : `\\frac{2 \\times 10^{-7} \\times ${I}}{${s(r)}}`} \\approx ${sq(B, "T")} = ${sq(B / 1e-3, "mT")}.$$

**检验。** 它不超过导线表面处的磁场 $\\frac{\\mu_0 I}{2\\pi R} \\approx ${sq((2e-7 * I) / R / 1e-3, "mT")}$，那是各处最大值。✓`,
      ),
    );
  },
};

/** SolenoidCase is a solenoid (turns, length in cm, current in A), a toroid (turns, radius in cm, current), or the current a solenoid needs for a field in mT. */
type SolenoidCase =
  | { readonly kind: "solenoid"; readonly N: number; readonly l: number; readonly I: number }
  | { readonly kind: "toroid"; readonly N: number; readonly r: number; readonly I: number }
  | { readonly kind: "current"; readonly N: number; readonly l: number; readonly B: number };

const solenoidCases: readonly SolenoidCase[] = [
  { kind: "solenoid", N: 500, l: 25, I: 2 },
  { kind: "toroid", N: 1000, r: 10, I: 1.5 },
  { kind: "current", N: 800, l: 40, B: 5 },
  { kind: "solenoid", N: 2000, l: 50, I: 0.5 },
  { kind: "toroid", N: 400, r: 5, I: 3 },
  { kind: "solenoid", N: 300, l: 10, I: 4 },
  { kind: "current", N: 1200, l: 30, B: 10 },
  { kind: "toroid", N: 2500, r: 20, I: 0.8 },
  { kind: "solenoid", N: 1500, l: 60, I: 6 },
  { kind: "current", N: 250, l: 20, B: 2 },
  { kind: "toroid", N: 600, r: 8, I: 2.5 },
  { kind: "solenoid", N: 100, l: 5, I: 10 },
];

const solenoidToroid: KnowledgePointDef = {
  id: "field-of-a-solenoid-and-a-toroid",
  title: t("Fields of a solenoid and a toroid", "螺线管和螺绕环的磁场"),
  explanation: t(
    `**A long solenoid** with $n = \\frac{N}{l}$ turns per metre: the field inside is uniform and along the axis, and outside it is nearly zero. A rectangular Amperian loop with one side of length $h$ inside gives $Bh = \\mu_0 nhI$, so

$$B = \\mu_0 nI = \\frac{\\mu_0 NI}{l}.$$

**A toroid**, a solenoid bent into a ring of $N$ turns: the field circles inside the ring. A circle of radius $r$ inside it threads the current $N$ times: $B \\cdot 2\\pi r = \\mu_0 NI$, so

$$B = \\frac{\\mu_0 NI}{2\\pi r},$$

weaker towards the outside of the ring, and zero outside the ring altogether.

> **Watch out.** For a solenoid use turns **per metre**; neither the solenoid's radius nor the position inside it enters.`,
    `**长螺线管**，每米 $n = \\frac{N}{l}$ 匝：管内是沿轴线的匀强磁场，管外几乎为零。取一边长 $h$ 在管内的矩形安培回路，$Bh = \\mu_0 nhI$，所以

$$B = \\mu_0 nI = \\frac{\\mu_0 NI}{l}.$$

**螺绕环**是弯成圆环的螺线管，共 $N$ 匝：磁场在环内绕行。环内半径为 $r$ 的圆被电流穿过 $N$ 次：$B \\cdot 2\\pi r = \\mu_0 NI$，所以

$$B = \\frac{\\mu_0 NI}{2\\pi r},$$

越靠环的外侧越弱；环外磁场为零。

> **注意。** 螺线管要用**每米**匝数；螺线管的半径和管内位置都不出现在式中。`,
  ),
  generate(rng) {
    const f = rng.cycle(solenoidCases);
    if (f.kind === "current") {
      const n = f.N / (f.l / 100);
      const I = (f.B * 1e-3) / (mu0 * n);
      return ask(
        t(
          `A solenoid $${f.l}\\ \\mathrm{cm}$ long has $${f.N}$ turns. What current gives a field of $${f.B}\\ \\mathrm{mT}$ inside it?${takeMu.en}`,
          `长 $${f.l}\\ \\mathrm{cm}$ 的螺线管有 $${f.N}$ 匝。要使管内磁感应强度为 $${f.B}\\ \\mathrm{mT}$，电流应为多少？${takeMu["zh-CN"]}`,
        ),
        I,
        "A",
        [
          slip((f.B * 1e-3) / (mu0 * f.N), t("Use turns per metre, $n = \\frac{N}{l}$.", "要用每米匝数 $n = \\frac{N}{l}$。")),
          slip((f.B * 1e-3) / (mu0 * (f.N / f.l)), t("Put the length in metres.", "长度要化为米。")),
        ],
        t(
          `The turns per metre are $n = \\frac{${f.N}}{${f.l / 100}\\ \\mathrm{m}} = ${s(n)}\\ \\mathrm{m^{-1}}$. From $B = \\mu_0 nI$:

$$I = \\frac{B}{\\mu_0 n} = \\frac{${f.B} \\times 10^{-3}}{4\\pi \\times 10^{-7} \\times ${s(n)}} \\approx ${sq(I, "A")}.$$

**Check.** $\\mu_0 nI$ with this current gives back $${f.B}\\ \\mathrm{mT}$. ✓`,
          `每米匝数 $n = \\frac{${f.N}}{${f.l / 100}\\ \\mathrm{m}} = ${s(n)}\\ \\mathrm{m^{-1}}$。由 $B = \\mu_0 nI$ 得

$$I = \\frac{B}{\\mu_0 n} = \\frac{${f.B} \\times 10^{-3}}{4\\pi \\times 10^{-7} \\times ${s(n)}} \\approx ${sq(I, "A")}.$$

**检验。** 用这个电流算 $\\mu_0 nI$，得回 $${f.B}\\ \\mathrm{mT}$。✓`,
        ),
      );
    }
    if (f.kind === "toroid") {
      const r = f.r / 100;
      const B = (mu0 * f.N * f.I) / (2 * Math.PI * r);
      return ask(
        t(
          `A toroid of $${f.N}$ turns carries $${f.I}\\ \\mathrm{A}$. What is the magnetic field inside its windings, $${f.r}\\ \\mathrm{cm}$ from its centre?${takeMu.en}`,
          `$${f.N}$ 匝的螺绕环通有 $${f.I}\\ \\mathrm{A}$ 的电流。环内距环心 $${f.r}\\ \\mathrm{cm}$ 处的磁感应强度是多少？${takeMu["zh-CN"]}`,
        ),
        B / 1e-3,
        "mT",
        [
          slip(
            (mu0 * f.I) / (2 * Math.PI * r) / 1e-3,
            t("The circle threads the current once for every turn: $\\mu_0 NI$.", "圆被每一匝电流穿过一次：$\\mu_0 NI$。"),
          ),
          slip((mu0 * f.N * f.I) / r / 1e-3, t("The circle's length is $2\\pi r$.", "圆周长是 $2\\pi r$。")),
        ],
        t(
          `A circle of radius $r = ${r}\\ \\mathrm{m}$ inside the windings is threaded by the current $N$ times, so $B \\cdot 2\\pi r = \\mu_0 NI$.

$$B = \\frac{\\mu_0 NI}{2\\pi r} = \\frac{4\\pi \\times 10^{-7} \\times ${f.N} \\times ${f.I}}{2\\pi \\times ${r}} \\approx ${sq(B, "T")} = ${sq(B / 1e-3, "mT")}.$$

**Check.** It equals $\\mu_0 nI$ with $n = \\frac{N}{2\\pi r}$, the turns per metre around the ring: a toroid is a solenoid bent round. ✓`,
          `环内半径 $r = ${r}\\ \\mathrm{m}$ 的圆被电流穿过 $N$ 次，所以 $B \\cdot 2\\pi r = \\mu_0 NI$。

$$B = \\frac{\\mu_0 NI}{2\\pi r} = \\frac{4\\pi \\times 10^{-7} \\times ${f.N} \\times ${f.I}}{2\\pi \\times ${r}} \\approx ${sq(B, "T")} = ${sq(B / 1e-3, "mT")}.$$

**检验。** 它等于 $\\mu_0 nI$，其中 $n = \\frac{N}{2\\pi r}$ 是沿环每米的匝数：螺绕环就是弯成环的螺线管。✓`,
        ),
      );
    }
    const n = f.N / (f.l / 100);
    const B = mu0 * n * f.I;
    return ask(
      t(
        `A solenoid $${f.l}\\ \\mathrm{cm}$ long has $${f.N}$ turns and carries $${f.I}\\ \\mathrm{A}$. What is the magnetic field inside it?${takeMu.en}`,
        `长 $${f.l}\\ \\mathrm{cm}$ 的螺线管有 $${f.N}$ 匝，通有 $${f.I}\\ \\mathrm{A}$ 的电流。管内的磁感应强度是多少？${takeMu["zh-CN"]}`,
      ),
      B / 1e-3,
      "mT",
      [
        slip((mu0 * f.N * f.I) / 1e-3, t("Use turns per metre, $n = \\frac{N}{l}$.", "要用每米匝数 $n = \\frac{N}{l}$。")),
        slip((mu0 * (f.N / f.l) * f.I) / 1e-3, t("Put the length in metres.", "长度要化为米。")),
      ],
      t(
        `The turns per metre are $n = \\frac{N}{l} = \\frac{${f.N}}{${f.l / 100}} = ${s(n)}\\ \\mathrm{m^{-1}}$. A rectangular loop half inside the solenoid gives $Bh = \\mu_0 nhI$.

$$B = \\mu_0 nI = 4\\pi \\times 10^{-7} \\times ${s(n)} \\times ${f.I} \\approx ${sq(B, "T")} = ${sq(B / 1e-3, "mT")}.$$

**Check.** Doubling the turns per metre or the current would double the field; the solenoid's width does not enter. ✓`,
        `每米匝数 $n = \\frac{N}{l} = \\frac{${f.N}}{${f.l / 100}} = ${s(n)}\\ \\mathrm{m^{-1}}$。取一半在管内的矩形回路，$Bh = \\mu_0 nhI$。

$$B = \\mu_0 nI = 4\\pi \\times 10^{-7} \\times ${s(n)} \\times ${f.I} \\approx ${sq(B, "T")} = ${sq(B / 1e-3, "mT")}.$$

**检验。** 每米匝数或电流加倍，磁场加倍；螺线管的粗细不出现在式中。✓`,
      ),
    );
  },
};

/** coaxCases are the current in A, the radii a, b and c in mm, and the distance r in mm. */
const coaxCases: readonly (readonly [number, number, number, number, number])[] = [
  [10, 1, 4, 5, 0.5],
  [10, 1, 4, 5, 2],
  [10, 1, 4, 5, 8],
  [5, 2, 6, 7, 1],
  [20, 1.5, 5, 6, 3],
  [8, 1, 3, 4, 3.5],
  [15, 2, 8, 10, 9],
  [12, 0.5, 3, 4, 0.25],
  [6, 1, 5, 6, 12],
  [25, 2, 6, 8, 4],
  [4, 1, 4, 5, 4.5],
  [30, 3, 9, 10, 1.5],
];

const coaxField: KnowledgePointDef = {
  id: "field-in-a-coaxial-cable",
  title: t("The field in a coaxial cable", "同轴电缆中的磁场"),
  explanation: t(
    `A coaxial cable carries current $I$ one way along its solid core, of radius $a$, and back the other way along its outer sheath, from radius $b$ to $c$, both spread evenly. Circles of radius $r$ about the axis give, by Ampère's law, $B \\cdot 2\\pi r = \\mu_0 I_{\\text{enc}}$:

{{figure 0}}

| region | current enclosed | field |
| :--- | :--- | :--- |
| core, $r < a$ | $I\\frac{r^{2}}{a^{2}}$ | $\\frac{\\mu_0 Ir}{2\\pi a^{2}}$ |
| gap, $a < r < b$ | $I$ | $\\frac{\\mu_0 I}{2\\pi r}$ |
| sheath, $b < r < c$ | $I\\frac{c^{2} - r^{2}}{c^{2} - b^{2}}$ | $\\frac{\\mu_0 I}{2\\pi r}\\cdot\\frac{c^{2} - r^{2}}{c^{2} - b^{2}}$ |
| outside, $r > c$ | $I - I = 0$ | $0$ |

The field outside is zero, so a coaxial cable neither disturbs nor is disturbed by its surroundings.

> **Watch out.** In the sheath, subtract the part of the return current inside the circle: what is left enclosed is $I\\frac{c^{2} - r^{2}}{c^{2} - b^{2}}$.`,
    `同轴电缆中电流 $I$ 沿半径为 $a$ 的实心芯线流去，再沿半径从 $b$ 到 $c$ 的外层导体流回，两者都均匀分布。由安培环路定理，取以轴线为中心、半径为 $r$ 的圆，$B \\cdot 2\\pi r = \\mu_0 I_{\\text{内}}$：

{{figure 0}}

| 区域 | 包围的电流 | 磁场 |
| :--- | :--- | :--- |
| 芯线 $r < a$ | $I\\frac{r^{2}}{a^{2}}$ | $\\frac{\\mu_0 Ir}{2\\pi a^{2}}$ |
| 夹层 $a < r < b$ | $I$ | $\\frac{\\mu_0 I}{2\\pi r}$ |
| 外层 $b < r < c$ | $I\\frac{c^{2} - r^{2}}{c^{2} - b^{2}}$ | $\\frac{\\mu_0 I}{2\\pi r}\\cdot\\frac{c^{2} - r^{2}}{c^{2} - b^{2}}$ |
| 外部 $r > c$ | $I - I = 0$ | $0$ |

外部磁场为零，所以同轴电缆既不干扰周围，也不受周围干扰。

> **注意。** 在外层导体中，要减去圆内那部分返回电流：剩下包围的电流为 $I\\frac{c^{2} - r^{2}}{c^{2} - b^{2}}$。`,
  ),
  figures: [
    fig(
      gauss({ kind: "coax", at: "between" }),
      "The cross-section of a coaxial cable: a core of radius a carrying current out of the page, a sheath from radius b to c carrying it into the page, and a dashed circle of radius r between them.",
      "同轴电缆的横截面：半径为 a 的芯线中电流垂直纸面向外，半径从 b 到 c 的外层导体中电流垂直纸面向里，两者之间有一个半径为 r 的虚线圆。",
    ),
  ],
  generate(rng) {
    const [I, amm, bmm, cmm, rmm] = rng.cycle(coaxCases);
    const [a, b, c2, r] = [amm / 1000, bmm / 1000, cmm / 1000, rmm / 1000];
    const region = r < a ? "core" : r < b ? "gap" : r < c2 ? "sheath" : "outside";
    const enclosed =
      region === "core"
        ? (I * r * r) / (a * a)
        : region === "gap"
          ? I
          : region === "sheath"
            ? (I * (c2 * c2 - r * r)) / (c2 * c2 - b * b)
            : 0;
    const B = (2e-7 * enclosed) / r;
    const at = region === "core" ? "in" : region === "outside" ? "out" : "between";
    const names = {
      core: t("in the core", "在芯线内"),
      gap: t("between the core and the sheath", "在芯线与外层之间"),
      sheath: t("in the sheath", "在外层导体内"),
      outside: t("outside the cable", "在电缆外"),
    }[region];
    return drawn(
      ask(
        t(
          `A coaxial cable has a core of radius $${amm}\\ \\mathrm{mm}$ and a sheath from $${bmm}\\ \\mathrm{mm}$ to $${cmm}\\ \\mathrm{mm}$; $${I}\\ \\mathrm{A}$ flows along the core and back along the sheath, each spread evenly. What is the magnetic field $${rmm}\\ \\mathrm{mm}$ from the axis?${takeMu.en}`,
          `同轴电缆芯线半径为 $${amm}\\ \\mathrm{mm}$，外层导体半径从 $${bmm}\\ \\mathrm{mm}$ 到 $${cmm}\\ \\mathrm{mm}$；$${I}\\ \\mathrm{A}$ 的电流沿芯线流去、沿外层流回，均匀分布。距轴线 $${rmm}\\ \\mathrm{mm}$ 处的磁感应强度是多少？${takeMu["zh-CN"]}`,
        ),
        B / 1e-3,
        "mT",
        [
          ...(region !== "gap"
            ? [
                slip(
                  (2e-7 * I) / r / 1e-3,
                  t(
                    "Count only the current threading the circle, with the return current subtracted.",
                    "只计穿过圆的电流，并减去返回电流。",
                  ),
                ),
              ]
            : []),
          ...(region === "outside"
            ? []
            : [slip(0, t("Only outside the whole cable do the two currents cancel.", "只有在整根电缆外，两股电流才抵消。"))]),
        ],
        t(
          `$r = ${rmm}\\ \\mathrm{mm}$ is ${names.en}, so the circle of that radius encloses ${region === "core" ? `$I\\frac{r^{2}}{a^{2}} \\approx ${s(enclosed)}\\ \\mathrm{A}$` : region === "gap" ? `the core's whole current, $${I}\\ \\mathrm{A}$` : region === "sheath" ? `$I\\frac{c^{2} - r^{2}}{c^{2} - b^{2}} \\approx ${s(enclosed)}\\ \\mathrm{A}$, the core's current less the part of the sheath's inside the circle` : "both currents, which cancel"}.

${region === "outside" ? "With no current enclosed, $B \\cdot 2\\pi r = 0$, so $B = 0$." : `$$B = \\frac{\\mu_0 I_{\\text{enc}}}{2\\pi r} = \\frac{2 \\times 10^{-7} \\times ${s(enclosed)}}{${s(r)}} \\approx ${sq(B, "T")} = ${sq(B / 1e-3, "mT")}.$$`}

**Check.** ${region === "outside" ? "A coaxial cable keeps its field inside, which is why it is used for signals. ✓" : `It is no more than the field at the core's surface, $\\frac{\\mu_0 I}{2\\pi a} \\approx ${sq((2e-7 * I) / a / 1e-3, "mT")}$. ✓`}`,
          `$r = ${rmm}\\ \\mathrm{mm}$ ${names["zh-CN"]}，以此为半径的圆包围的电流为${region === "core" ? ` $I\\frac{r^{2}}{a^{2}} \\approx ${s(enclosed)}\\ \\mathrm{A}$` : region === "gap" ? `芯线的全部电流 $${I}\\ \\mathrm{A}$` : region === "sheath" ? ` $I\\frac{c^{2} - r^{2}}{c^{2} - b^{2}} \\approx ${s(enclosed)}\\ \\mathrm{A}$，即芯线电流减去圆内那部分外层电流` : "两股电流之和，相互抵消"}。

${region === "outside" ? "没有包围电流，$B \\cdot 2\\pi r = 0$，所以 $B = 0$。" : `$$B = \\frac{\\mu_0 I_{\\text{内}}}{2\\pi r} = \\frac{2 \\times 10^{-7} \\times ${s(enclosed)}}{${s(r)}} \\approx ${sq(B, "T")} = ${sq(B / 1e-3, "mT")}.$$`}

**检验。** ${region === "outside" ? "同轴电缆把磁场限制在内部，所以用来传输信号。✓" : `它不超过芯线表面处的磁场 $\\frac{\\mu_0 I}{2\\pi a} \\approx ${sq((2e-7 * I) / a / 1e-3, "mT")}$。✓`}`,
        ),
      ),
      fig(
        gauss({ kind: "coax", at }),
        "The cross-section of a coaxial cable: a core of radius a carrying current out of the page, a sheath from radius b to c carrying it into the page, and a dashed circle of radius r.",
        "同轴电缆的横截面：半径为 a 的芯线中电流垂直纸面向外，半径从 b 到 c 的外层导体中电流垂直纸面向里，还有一个半径为 r 的虚线圆。",
      ),
    );
  },
};

/** amperesLaw teaches Ampère's law: the fields of thick wires, solenoids, toroids and coaxial cables. */
export const amperesLaw: TopicDef = {
  id: "amperes-law",
  title: t("Ampère's Law", "安培环路定理"),
  summary: t(
    "Apply Ampère's law, ∮B·dl = μ₀I_enc, to find the fields inside and outside a long wire, in a solenoid and a toroid, and in a coaxial cable.",
    "应用安培环路定理 ∮B·dl = μ₀I内，求长导线内外、螺线管和螺绕环内以及同轴电缆中的磁场。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["biot-savart-law"],
  encompasses: [{ topic: "biot-savart-law", weight: 0.2 }],
  intro: t(
    `Gauss's law turned hard integrals of electric fields into one-line answers for symmetric charges. Magnetism has its own shortcut, found by Ampère: walk around a closed loop adding up the field, and the total depends only on the current threading the loop.

With the right loop, the fields of thick wires, solenoids and cables follow at once.

In this lesson we use Ampère's law to find magnetic fields.`,
    `高斯定理把对称电荷电场的复杂积分变成一行式子。磁学也有自己的捷径，由安培发现：沿闭合回路把磁场加起来，总和只取决于穿过回路的电流。

选对回路，粗导线、螺线管和电缆的磁场立刻就能求出。

这节课用安培环路定理求磁场。`,
  ),
  knowledgePoints: [thickWire, solenoidToroid, coaxField],
};

// ---------------------------------------------------------------- Faraday's law with calculus

/** FluxTimeCase is a field B = a·t² + b·t through a coil (turns N, area in cm²) at time t, or a flux Φ = a·t³ in mWb through one loop. */
type FluxTimeCase =
  | { readonly kind: "B"; readonly a: number; readonly b: number; readonly N: number; readonly A: number; readonly t: number }
  | { readonly kind: "flux"; readonly a: number; readonly t: number };

const fluxTimeCases: readonly FluxTimeCase[] = [
  { kind: "B", a: 0.2, b: 0.1, N: 100, A: 50, t: 2 },
  { kind: "flux", a: 4, t: 1 },
  { kind: "B", a: 0.5, b: 0, N: 200, A: 20, t: 1.5 },
  { kind: "B", a: 0.05, b: 0.3, N: 50, A: 100, t: 3 },
  { kind: "flux", a: 2, t: 3 },
  { kind: "B", a: 1, b: -0.4, N: 10, A: 400, t: 0.5 },
  { kind: "B", a: 0.3, b: 0.2, N: 500, A: 10, t: 4 },
  { kind: "flux", a: 0.5, t: 2 },
  { kind: "B", a: 0.08, b: 0.5, N: 250, A: 30, t: 1 },
  { kind: "B", a: 2, b: -1, N: 20, A: 25, t: 2 },
  { kind: "flux", a: 10, t: 0.5 },
  { kind: "B", a: 0.4, b: 0.6, N: 150, A: 60, t: 2.5 },
];

const emfFromFluxTime: KnowledgePointDef = {
  id: "emf-from-a-changing-flux-by-calculus",
  title: t("The emf from a flux that changes in time", "随时间变化的磁通量产生的电动势"),
  explanation: t(
    `**Faraday's law** gives the emf in a coil of $N$ turns as the rate of change of flux:

$$\\varepsilon = -N\\frac{d\\Phi_B}{dt},\\qquad \\Phi_B = \\int \\vec B \\cdot d\\vec A.$$

When the flux is a known function of time, differentiate it. For a field $B(t)$ perpendicular to a fixed area $A$, $\\Phi_B = AB(t)$ and $|\\varepsilon| = NA\\frac{dB}{dt}$.

For example, with $B = 0.2t^{2}\\ \\mathrm{T}$ through 100 turns of $50\\ \\mathrm{cm^{2}}$: $\\frac{dB}{dt} = 0.4t$, so at $t = 2\\ \\mathrm{s}$, $|\\varepsilon| = 100 \\times 0.005 \\times 0.8 = 0.4\\ \\mathrm{V}$. The minus sign is **Lenz's law**: the emf drives a current opposing the change.

> **Watch out.** The emf depends on how fast the flux is **changing** at that instant, not on the flux itself; differentiate before substituting the time.`,
    `**法拉第电磁感应定律**：$N$ 匝线圈中的感应电动势等于磁通量的变化率：

$$\\varepsilon = -N\\frac{d\\Phi_B}{dt},\\qquad \\Phi_B = \\int \\vec B \\cdot d\\vec A.$$

磁通量是已知的时间函数时，对它求导。磁场 $B(t)$ 垂直穿过固定面积 $A$，则 $\\Phi_B = AB(t)$，$|\\varepsilon| = NA\\frac{dB}{dt}$。

例如 $B = 0.2t^{2}\\ \\mathrm{T}$ 穿过 100 匝、面积 $50\\ \\mathrm{cm^{2}}$ 的线圈：$\\frac{dB}{dt} = 0.4t$，在 $t = 2\\ \\mathrm{s}$ 时 $|\\varepsilon| = 100 \\times 0.005 \\times 0.8 = 0.4\\ \\mathrm{V}$。负号就是**楞次定律**：感应电动势产生的电流阻碍磁通量的变化。

> **注意。** 电动势取决于该时刻磁通量**变化**的快慢，而不是磁通量本身；先求导，再代入时间。`,
  ),
  generate(rng) {
    const f = rng.cycle(fluxTimeCases);
    if (f.kind === "flux") {
      const emf = 3 * f.a * f.t * f.t;
      return ask(
        t(
          `The magnetic flux through a single loop is $\\Phi_B = ${f.a}t^{3}$, with $\\Phi_B$ in milliwebers and $t$ in seconds. What is the size of the induced emf at $t = ${f.t}\\ \\mathrm{s}$?`,
          `穿过单匝线圈的磁通量为 $\\Phi_B = ${f.a}t^{3}$（$\\Phi_B$ 的单位为毫韦伯，$t$ 的单位为秒）。$t = ${f.t}\\ \\mathrm{s}$ 时感应电动势的大小是多少？`,
        ),
        emf,
        "mV",
        [
          slip(
            f.a * f.t ** 3,
            t(
              "The emf is the rate of change, $\\frac{d\\Phi_B}{dt}$, not the flux.",
              "电动势是变化率 $\\frac{d\\Phi_B}{dt}$，不是磁通量。",
            ),
          ),
          slip(f.a * f.t ** 2, t("Differentiate: $\\frac{d}{dt}(at^{3}) = 3at^{2}$.", "求导：$\\frac{d}{dt}(at^{3}) = 3at^{2}$。")),
        ],
        t(
          `By Faraday's law $|\\varepsilon| = \\frac{d\\Phi_B}{dt}$. Differentiating, $\\frac{d\\Phi_B}{dt} = ${3 * f.a}t^{2}$ milliwebers per second.

At $t = ${f.t}\\ \\mathrm{s}$: $|\\varepsilon| = ${3 * f.a} \\times ${f.t}^{2} = ${s(emf)}\\ \\mathrm{mV}$, since $1\\ \\mathrm{mWb/s} = 1\\ \\mathrm{mV}$.

**Check.** The flux grows ever faster, so the emf grows with time too, as $t^{2}$. ✓`,
          `由法拉第定律 $|\\varepsilon| = \\frac{d\\Phi_B}{dt}$。求导得 $\\frac{d\\Phi_B}{dt} = ${3 * f.a}t^{2}$（毫韦伯每秒）。

在 $t = ${f.t}\\ \\mathrm{s}$ 时：$|\\varepsilon| = ${3 * f.a} \\times ${f.t}^{2} = ${s(emf)}\\ \\mathrm{mV}$，因为 $1\\ \\mathrm{mWb/s} = 1\\ \\mathrm{mV}$。

**检验。** 磁通量增加得越来越快，所以电动势也随时间按 $t^{2}$ 增大。✓`,
        ),
      );
    }
    const A = f.A / 1e4;
    const rate = 2 * f.a * f.t + f.b;
    const emf = Math.abs(f.N * A * rate);
    const Btex = `${f.a}t^{2}${f.b === 0 ? "" : ` ${f.b > 0 ? "+" : "-"} ${Math.abs(f.b)}t`}`;
    return ask(
      t(
        `A coil of $${f.N}$ turns, each of area $${f.A}\\ \\mathrm{cm^{2}}$, lies perpendicular to a magnetic field $B = ${Btex}$, with $B$ in teslas and $t$ in seconds. What is the size of the induced emf at $t = ${f.t}\\ \\mathrm{s}$?`,
        `$${f.N}$ 匝线圈每匝面积为 $${f.A}\\ \\mathrm{cm^{2}}$，垂直于磁场放置，磁场 $B = ${Btex}$（$B$ 的单位为特斯拉，$t$ 的单位为秒）。$t = ${f.t}\\ \\mathrm{s}$ 时感应电动势的大小是多少？`,
      ),
      emf,
      "V",
      [
        slip(
          Math.abs(f.N * A * (f.a * f.t * f.t + f.b * f.t)),
          t("Use the rate of change of $B$, not $B$ itself.", "要用 $B$ 的变化率，不是 $B$ 本身。"),
        ),
        slip(
          Math.abs(f.N * f.A * rate),
          t(
            "Put the area in square metres: $1\\ \\mathrm{cm^{2}} = 10^{-4}\\ \\mathrm{m^{2}}$.",
            "面积要化为平方米：$1\\ \\mathrm{cm^{2}} = 10^{-4}\\ \\mathrm{m^{2}}$。",
          ),
        ),
        slip(Math.abs(A * rate), t("Every turn adds its emf: multiply by $N$.", "每一匝的电动势相加：要乘以 $N$。")),
      ],
      t(
        `The flux through each turn is $\\Phi_B = AB$, so $|\\varepsilon| = NA\\frac{dB}{dt}$. Differentiating, $\\frac{dB}{dt} = ${2 * f.a}t${f.b === 0 ? "" : ` ${f.b > 0 ? "+" : "-"} ${Math.abs(f.b)}`}$, which at $t = ${f.t}\\ \\mathrm{s}$ is $${s(rate)}\\ \\mathrm{T/s}$.

$$|\\varepsilon| = NA\\frac{dB}{dt} = ${f.N} \\times ${s(A)} \\times ${s(Math.abs(rate))} \\approx ${sq(emf, "V")}.$$

**Check.** The units work: $\\mathrm{m^{2} \\cdot T/s} = \\mathrm{Wb/s} = \\mathrm{V}$. ✓`,
        `每匝的磁通量 $\\Phi_B = AB$，所以 $|\\varepsilon| = NA\\frac{dB}{dt}$。求导得 $\\frac{dB}{dt} = ${2 * f.a}t${f.b === 0 ? "" : ` ${f.b > 0 ? "+" : "-"} ${Math.abs(f.b)}`}$，在 $t = ${f.t}\\ \\mathrm{s}$ 时为 $${s(rate)}\\ \\mathrm{T/s}$。

$$|\\varepsilon| = NA\\frac{dB}{dt} = ${f.N} \\times ${s(A)} \\times ${s(Math.abs(rate))} \\approx ${sq(emf, "V")}.$$

**检验。** 单位相符：$\\mathrm{m^{2} \\cdot T/s} = \\mathrm{Wb/s} = \\mathrm{V}$。✓`,
      ),
    );
  },
};

/** rotateCases are the turns, the area in cm², the field in T, the rotation in revolutions per second, and the time in s (0 for the peak). */
const rotateCases: readonly (readonly [number, number, number, number, number])[] = [
  [100, 200, 0.5, 50, 0],
  [50, 400, 0.2, 10, 0.01],
  [200, 100, 0.1, 25, 0],
  [20, 500, 0.8, 5, 0.02],
  [150, 300, 0.3, 50, 0.004],
  [80, 250, 0.4, 20, 0],
  [10, 1000, 1.2, 2, 0.1],
  [300, 50, 0.25, 60, 0.002],
  [60, 600, 0.15, 30, 0],
  [500, 40, 0.05, 100, 0.0025],
  [40, 800, 0.6, 12.5, 0],
  [120, 150, 0.35, 40, 0.005],
];

const rotatingCoil: KnowledgePointDef = {
  id: "emf-of-a-rotating-coil-by-calculus",
  title: t("The emf of a rotating coil, by calculus", "用微积分求转动线圈的电动势"),
  explanation: t(
    `A coil of $N$ turns and area $A$ turns at angular speed $\\omega$ in a uniform field $B$. If its normal lies along the field at $t = 0$, the angle at time $t$ is $\\omega t$ and the flux through each turn is

$$\\Phi_B = BA\\cos\\omega t.$$

Differentiating, the emf is

$$\\varepsilon = -N\\frac{d\\Phi_B}{dt} = NBA\\omega\\sin\\omega t,$$

an alternating emf of peak $NBA\\omega$, reached when the coil's plane lies along the field and the flux, though zero, changes fastest. Here $\\omega = 2\\pi f$, with $f$ in revolutions per second.

> **Watch out.** The emf is greatest when the flux is **zero**, and zero when the flux is greatest: it follows the slope of $\\cos\\omega t$, not its value. Work out $\\omega t$ in radians.`,
    `$N$ 匝、面积为 $A$ 的线圈在匀强磁场 $B$ 中以角速度 $\\omega$ 转动。若 $t = 0$ 时线圈法线沿磁场方向，则 $t$ 时刻转过的角度为 $\\omega t$，每匝的磁通量为

$$\\Phi_B = BA\\cos\\omega t.$$

求导得电动势

$$\\varepsilon = -N\\frac{d\\Phi_B}{dt} = NBA\\omega\\sin\\omega t,$$

这是峰值为 $NBA\\omega$ 的交变电动势：线圈平面与磁场平行时，磁通量虽为零却变化最快，电动势最大。这里 $\\omega = 2\\pi f$，$f$ 为每秒转数。

> **注意。** 磁通量为**零**时电动势最大，磁通量最大时电动势为零：电动势取决于 $\\cos\\omega t$ 的斜率，而不是它的值。$\\omega t$ 要用弧度计算。`,
  ),
  generate(rng) {
    const [N, Acm, B, rev, time] = rng.cycle(rotateCases);
    const A = Acm / 1e4;
    const w = 2 * Math.PI * rev;
    const peak = N * B * A * w;
    if (time === 0)
      return ask(
        t(
          `A coil of $${N}$ turns, each of area $${Acm}\\ \\mathrm{cm^{2}}$, turns at $${rev}$ revolutions per second in a uniform field of $${B}\\ \\mathrm{T}$, about an axis perpendicular to the field. What is the peak emf?`,
          `$${N}$ 匝线圈每匝面积为 $${Acm}\\ \\mathrm{cm^{2}}$，在 $${B}\\ \\mathrm{T}$ 的匀强磁场中绕垂直于磁场的轴以每秒 $${rev}$ 转的转速转动。感应电动势的峰值是多少？`,
        ),
        peak,
        "V",
        [
          slip(N * B * A * rev, t("Use the angular speed, $\\omega = 2\\pi f$.", "要用角速度 $\\omega = 2\\pi f$。")),
          slip(N * B * Acm * w, t("Put the area in square metres.", "面积要化为平方米。")),
        ],
        t(
          `The flux through each turn is $\\Phi_B = BA\\cos\\omega t$, so $\\varepsilon = NBA\\omega\\sin\\omega t$, whose peak is $NBA\\omega$. Here $\\omega = 2\\pi \\times ${rev} \\approx ${s(w)}\\ \\mathrm{rad/s}$.

$$\\varepsilon_{\\max} = NBA\\omega = ${N} \\times ${B} \\times ${s(A)} \\times ${s(w)} \\approx ${sq(peak, "V")}.$$

**Check.** The peak comes when the coil's plane lies along the field: the flux is zero then but changing fastest. ✓`,
          `每匝的磁通量 $\\Phi_B = BA\\cos\\omega t$，所以 $\\varepsilon = NBA\\omega\\sin\\omega t$，峰值为 $NBA\\omega$。这里 $\\omega = 2\\pi \\times ${rev} \\approx ${s(w)}\\ \\mathrm{rad/s}$。

$$\\varepsilon_{\\max} = NBA\\omega = ${N} \\times ${B} \\times ${s(A)} \\times ${s(w)} \\approx ${sq(peak, "V")}.$$

**检验。** 峰值出现在线圈平面与磁场平行时：此时磁通量为零，但变化最快。✓`,
        ),
      );
    const phase = w * time;
    const emf = peak * Math.sin(phase);
    return ask(
      t(
        `A coil of $${N}$ turns, each of area $${Acm}\\ \\mathrm{cm^{2}}$, turns at $${rev}$ revolutions per second in a uniform field of $${B}\\ \\mathrm{T}$; at $t = 0$ its plane is perpendicular to the field. What is the emf at $t = ${time}\\ \\mathrm{s}$?`,
        `$${N}$ 匝线圈每匝面积为 $${Acm}\\ \\mathrm{cm^{2}}$，在 $${B}\\ \\mathrm{T}$ 的匀强磁场中以每秒 $${rev}$ 转的转速转动；$t = 0$ 时线圈平面与磁场垂直。$t = ${time}\\ \\mathrm{s}$ 时的电动势是多少？`,
      ),
      emf,
      "V",
      [
        slip(
          peak * Math.cos(phase),
          t(
            "The flux goes as $\\cos\\omega t$, so the emf goes as its derivative, $\\sin\\omega t$.",
            "磁通量按 $\\cos\\omega t$ 变化，电动势按其导数 $\\sin\\omega t$ 变化。",
          ),
        ),
        slip(peak, t("That is the peak; at this moment the coil is at a different angle.", "那是峰值；此刻线圈在另一个角度。")),
      ],
      t(
        `With the plane perpendicular to the field at $t = 0$, $\\Phi_B = BA\\cos\\omega t$ and $\\varepsilon = NBA\\omega\\sin\\omega t$. Here $\\omega = 2\\pi \\times ${rev} \\approx ${s(w)}\\ \\mathrm{rad/s}$, so the peak is $NBA\\omega \\approx ${s(peak)}\\ \\mathrm{V}$ and $\\omega t \\approx ${s(phase)}\\ \\mathrm{rad}$.

$$\\varepsilon = ${s(peak)} \\times \\sin ${s(phase)} \\approx ${sq(emf, "V")}.$$

**Check.** The coil has turned $${s((phase * 180) / Math.PI)}^{\\circ}$, ${Math.abs(Math.sin(phase)) > 0.99 ? "with its plane along the field, where the emf peaks" : "and the emf lies between zero and its peak"}. ✓`,
        `$t = 0$ 时线圈平面与磁场垂直，$\\Phi_B = BA\\cos\\omega t$，$\\varepsilon = NBA\\omega\\sin\\omega t$。这里 $\\omega = 2\\pi \\times ${rev} \\approx ${s(w)}\\ \\mathrm{rad/s}$，峰值 $NBA\\omega \\approx ${s(peak)}\\ \\mathrm{V}$，$\\omega t \\approx ${s(phase)}\\ \\mathrm{rad}$。

$$\\varepsilon = ${s(peak)} \\times \\sin ${s(phase)} \\approx ${sq(emf, "V")}.$$

**检验。** 线圈已转过 $${s((phase * 180) / Math.PI)}^{\\circ}$，${Math.abs(Math.sin(phase)) > 0.99 ? "平面与磁场平行，电动势达到峰值" : "电动势在零与峰值之间"}。✓`,
      ),
    );
  },
};

/** InducedCase is an induced field at r cm from the axis of a region of radius R cm whose field changes at a rate in T/s, or a fact. */
type InducedCase =
  | { readonly kind: "E"; readonly R: number; readonly r: number; readonly rate: number }
  | { readonly kind: "fact"; readonly fact: Fact };

const inducedFacts: readonly Fact[] = [
  fact(
    ["What produces an induced electric field?", "什么产生感应电场？"],
    ["A magnetic field that changes in time", "随时间变化的磁场"],
    [
      ["A steady magnetic field", "恒定的磁场"],
      ["A charge at rest", "静止的电荷"],
      ["A steady current", "恒定的电流"],
    ],
    [
      "Faraday's law in general form, $\\oint \\vec E \\cdot d\\vec l = -\\frac{d\\Phi_B}{dt}$, says a changing magnetic flux makes an electric field, whether or not a wire is there.",
      "法拉第定律的一般形式 $\\oint \\vec E \\cdot d\\vec l = -\\frac{d\\Phi_B}{dt}$ 表明，变化的磁通量产生电场，无论有没有导线。",
    ],
  ),
  fact(
    [
      "What shape are the field lines of the induced electric field around a changing uniform magnetic field?",
      "变化的匀强磁场周围，感应电场的电场线是什么形状？",
    ],
    ["Closed loops around the changing field", "环绕变化磁场的闭合曲线"],
    [
      ["Straight lines from positive to negative charges", "从正电荷到负电荷的直线"],
      ["Lines parallel to the magnetic field", "与磁场平行的直线"],
      ["Lines that start and end on the magnet", "起止于磁体的曲线"],
    ],
    [
      "Induced fields have no charges to start or end on; their lines close on themselves, circling the region where $B$ changes.",
      "感应电场没有电荷作为起点和终点；电场线自身闭合，环绕磁场变化的区域。",
    ],
  ),
  fact(
    ["Why can there be no potential for an induced electric field?", "为什么感应电场不能定义电势？"],
    ["Its line integral around a closed loop is not zero", "它沿闭合回路的线积分不为零"],
    [
      ["It is too weak", "它太弱"],
      ["It points along the magnetic field", "它沿磁场方向"],
      ["It exists only inside wires", "它只存在于导线中"],
    ],
    [
      "Going once round a loop, an induced field does work $\\varepsilon = \\oint \\vec E \\cdot d\\vec l \\ne 0$, so the work depends on the path: the field is non-conservative.",
      "绕回路一周，感应电场做功 $\\varepsilon = \\oint \\vec E \\cdot d\\vec l \\ne 0$，所以做功与路径有关：这种电场是非保守场。",
    ],
  ),
  fact(
    ["In a betatron, what speeds up the electrons going round a ring?", "电子感应加速器中，是什么使沿环运动的电子加速？"],
    ["The induced electric field of a magnetic field that grows in time", "随时间增强的磁场产生的感应电场"],
    [
      ["The magnetic force on the electrons", "电子受的洛伦兹力"],
      ["A battery connected to the ring", "接在环上的电池"],
      ["Charged plates at either end of the ring", "环两端的带电极板"],
    ],
    [
      "The magnetic force does no work; the growing flux through the ring makes a circular induced electric field along the electrons' path, which pushes them faster.",
      "洛伦兹力不做功；穿过环的磁通量增大，沿电子轨道产生环形感应电场，推动电子加速。",
    ],
  ),
];

const inducedCases: readonly InducedCase[] = [
  { kind: "E", R: 10, r: 5, rate: 0.5 },
  { kind: "fact", fact: inducedFacts[0] as Fact },
  { kind: "E", R: 10, r: 20, rate: 0.5 },
  { kind: "E", R: 5, r: 2, rate: 2 },
  { kind: "fact", fact: inducedFacts[1] as Fact },
  { kind: "E", R: 8, r: 16, rate: 0.1 },
  { kind: "E", R: 20, r: 10, rate: 0.05 },
  { kind: "fact", fact: inducedFacts[2] as Fact },
  { kind: "E", R: 4, r: 12, rate: 3 },
  { kind: "E", R: 15, r: 15, rate: 0.2 },
  { kind: "fact", fact: inducedFacts[3] as Fact },
  { kind: "E", R: 6, r: 3, rate: 1.5 },
];

const inducedField: KnowledgePointDef = {
  id: "induced-electric-fields",
  title: t("Induced electric fields", "感应电场"),
  explanation: t(
    `A changing magnetic field makes an **electric field**, even in empty space. Faraday's law in general form says

$$\\oint \\vec E \\cdot d\\vec l = -\\frac{d\\Phi_B}{dt}.$$

This induced field forms **closed loops**: it is non-conservative, and it has no potential. A wire placed along it simply has its charges pushed round.

In a long cylindrical region of radius $R$ where a uniform field changes at the rate $\\frac{dB}{dt}$, symmetry makes $E$ circle the axis, the same size all round a circle of radius $r$: $E \\cdot 2\\pi r = \\pi r_{\\text{in}}^{2}\\frac{dB}{dt}$, so

- **inside**, $r < R$: $E = \\frac{r}{2}\\frac{dB}{dt}$;
- **outside**, $r > R$: $E = \\frac{R^{2}}{2r}\\frac{dB}{dt}$, though $B$ is zero there.

> **Watch out.** Outside the region the magnetic field is zero, but the induced electric field is not: only the flux inside the circle counts.`,
    `变化的磁场产生**电场**，即使在真空中也是如此。法拉第定律的一般形式为

$$\\oint \\vec E \\cdot d\\vec l = -\\frac{d\\Phi_B}{dt}.$$

这种感应电场的电场线是**闭合曲线**：它是非保守场，不能定义电势。放在其中的导线，电荷就被推着绕行。

在半径为 $R$ 的长圆柱形区域内，匀强磁场以 $\\frac{dB}{dt}$ 变化，由对称性 $E$ 环绕轴线，在半径为 $r$ 的圆上大小处处相同：$E \\cdot 2\\pi r = \\pi r_{\\text{内}}^{2}\\frac{dB}{dt}$，所以

- **区域内** $r < R$：$E = \\frac{r}{2}\\frac{dB}{dt}$；
- **区域外** $r > R$：$E = \\frac{R^{2}}{2r}\\frac{dB}{dt}$，尽管那里 $B$ 为零。

> **注意。** 区域外磁场为零，但感应电场不为零：只计圆内的磁通量。`,
  ),
  generate(rng) {
    const kase = rng.cycle(inducedCases);
    if (kase.kind === "fact")
      return factProblem(
        rng,
        kase.fact,
        t(
          "A changing magnetic flux drives an electric field around any loop, by Faraday's law.",
          "由法拉第定律，变化的磁通量沿任何回路产生电场。",
        ),
      );
    const [R, r] = [kase.R / 100, kase.r / 100];
    const inside = r <= R;
    const E = inside ? (r / 2) * kase.rate : ((R * R) / (2 * r)) * kase.rate;
    return ask(
      t(
        `A uniform magnetic field fills a long cylindrical region of radius $${kase.R}\\ \\mathrm{cm}$ and grows at $${kase.rate}\\ \\mathrm{T/s}$. What is the induced electric field $${kase.r}\\ \\mathrm{cm}$ from the axis?`,
        `匀强磁场充满半径为 $${kase.R}\\ \\mathrm{cm}$ 的长圆柱形区域，并以 $${kase.rate}\\ \\mathrm{T/s}$ 增大。距轴线 $${kase.r}\\ \\mathrm{cm}$ 处的感应电场是多少？`,
      ),
      E,
      "V/m",
      inside
        ? [
            slip(
              r * kase.rate,
              t(
                "$E \\cdot 2\\pi r = \\pi r^{2}\\frac{dB}{dt}$ gives $\\frac{r}{2}\\frac{dB}{dt}$.",
                "$E \\cdot 2\\pi r = \\pi r^{2}\\frac{dB}{dt}$，得 $\\frac{r}{2}\\frac{dB}{dt}$。",
              ),
            ),
            slip(kase.r * kase.rate * 0.5, t("Put the radius in metres.", "半径要化为米。")),
          ]
        : [
            slip(
              0,
              t(
                "The magnetic field is zero out here, but the flux inside the circle still changes.",
                "这里磁场为零，但圆内的磁通量仍在变化。",
              ),
            ),
            slip(
              (r / 2) * kase.rate,
              t(
                "Only the region of radius $R$ holds changing flux: $E = \\frac{R^{2}}{2r}\\frac{dB}{dt}$.",
                "只有半径为 $R$ 的区域内磁通量在变：$E = \\frac{R^{2}}{2r}\\frac{dB}{dt}$。",
              ),
            ),
          ],
      t(
        `By symmetry the induced field circles the axis, the same size all round a circle of radius $r = ${r}\\ \\mathrm{m}$: $E \\cdot 2\\pi r = \\frac{d\\Phi_B}{dt}$, where the changing flux fills ${inside ? "the whole circle, $\\pi r^{2}$" : "only the region, $\\pi R^{2}$"}.

$$E = ${inside ? "\\frac{r}{2}\\frac{dB}{dt}" : "\\frac{R^{2}}{2r}\\frac{dB}{dt}"} = ${inside ? `\\frac{${r}}{2} \\times ${kase.rate}` : `\\frac{${R}^{2}}{2 \\times ${r}} \\times ${kase.rate}`} \\approx ${sq(E, "V/m")}.$$

**Check.** The field is greatest at the edge of the region, $\\frac{R}{2}\\frac{dB}{dt} = ${s((R / 2) * kase.rate)}\\ \\mathrm{V/m}$, and this is no more. ✓`,
        `由对称性，感应电场环绕轴线，在半径 $r = ${r}\\ \\mathrm{m}$ 的圆上大小相同：$E \\cdot 2\\pi r = \\frac{d\\Phi_B}{dt}$，其中变化的磁通量${inside ? "充满整个圆，面积 $\\pi r^{2}$" : "只在区域内，面积 $\\pi R^{2}$"}。

$$E = ${inside ? "\\frac{r}{2}\\frac{dB}{dt}" : "\\frac{R^{2}}{2r}\\frac{dB}{dt}"} = ${inside ? `\\frac{${r}}{2} \\times ${kase.rate}` : `\\frac{${R}^{2}}{2 \\times ${r}} \\times ${kase.rate}`} \\approx ${sq(E, "V/m")}.$$

**检验。** 电场在区域边缘最大，为 $\\frac{R}{2}\\frac{dB}{dt} = ${s((R / 2) * kase.rate)}\\ \\mathrm{V/m}$，这个结果不超过它。✓`,
      ),
    );
  },
};

/** faradayCalculus teaches Faraday's law with derivatives: emfs from Φ(t), rotating coils and induced electric fields. */
export const faradayCalculus: TopicDef = {
  id: "faradays-law-with-calculus",
  title: t("Faraday's Law with Calculus", "法拉第定律与微积分"),
  summary: t(
    "Differentiate the flux to find induced emfs, ε = −N dΦ/dt, for fields changing in time and rotating coils, and find induced electric fields.",
    "对磁通量求导求感应电动势 ε = −N dΦ/dt（随时间变化的磁场、转动线圈），并求感应电场。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["generating-alternating-current", "amperes-law"],
  encompasses: [],
  intro: t(
    `Faraday's law says the emf is the rate of change of flux, and a rate of change is a derivative. With calculus, any flux that changes in time, however it changes, gives its emf at every instant.

Faraday's law also says something deeper: a changing magnetic field makes an electric field in space itself, with or without a wire to feel it.

In this lesson we use derivatives to find induced emfs and induced electric fields.`,
    `法拉第定律说感应电动势等于磁通量的变化率，而变化率就是导数。有了微积分，无论磁通量怎样随时间变化，都能求出每一时刻的电动势。

法拉第定律还揭示了更深的道理：变化的磁场在空间中产生电场，无论有没有导线去感受它。

这节课用导数求感应电动势和感应电场。`,
  ),
  knowledgePoints: [emfFromFluxTime, rotatingCoil, inducedField],
};

// ---------------------------------------------------------------- inductance and RL circuits

/** InductorCase is a solenoid's inductance (turns, length cm, radius cm), a self-induced emf (L in mH, rate in A/s), or the rate from an emf. */
type InductorCase =
  | { readonly kind: "L"; readonly N: number; readonly l: number; readonly r: number }
  | { readonly kind: "emf"; readonly L: number; readonly rate: number }
  | { readonly kind: "rate"; readonly L: number; readonly emf: number };

const inductorCases: readonly InductorCase[] = [
  { kind: "L", N: 500, l: 20, r: 2 },
  { kind: "emf", L: 50, rate: 200 },
  { kind: "L", N: 1000, l: 50, r: 3 },
  { kind: "rate", L: 20, emf: 5 },
  { kind: "L", N: 200, l: 10, r: 1 },
  { kind: "emf", L: 300, rate: 40 },
  { kind: "L", N: 2000, l: 40, r: 2.5 },
  { kind: "rate", L: 150, emf: 12 },
  { kind: "emf", L: 8, rate: 1500 },
  { kind: "L", N: 800, l: 30, r: 4 },
  { kind: "rate", L: 2.5, emf: 0.5 },
  { kind: "emf", L: 120, rate: 25 },
];

const solenoidInductance: KnowledgePointDef = {
  id: "inductance-of-a-solenoid",
  title: t("The inductance of a solenoid", "螺线管的自感系数"),
  explanation: t(
    `A current in a coil makes a flux through its own turns. The **inductance** $L$ is the flux linkage per ampere, $L = \\frac{N\\Phi_B}{I}$, in **henries** ($\\mathrm{H} = \\mathrm{Wb/A}$). When the current changes, Faraday's law gives a **self-induced emf**

$$\\varepsilon = -L\\frac{dI}{dt},$$

opposing the change.

For a long solenoid of $N$ turns, length $l$ and cross-section $A$, $B = \\frac{\\mu_0 NI}{l}$, so $N\\Phi_B = N\\frac{\\mu_0 NI}{l}A$ and

$$L = \\frac{\\mu_0 N^{2}A}{l}.$$

The inductance grows as the **square** of the turns: doubling $N$ doubles both the field and the turns it threads.

> **Watch out.** Use the cross-sectional area $A = \\pi r^{2}$ in square metres, and $N^{2}$, not $N$.`,
    `线圈中的电流在它自身的各匝中产生磁通量。**自感系数** $L$ 是每安培电流产生的磁链，$L = \\frac{N\\Phi_B}{I}$，单位为**亨利**（$\\mathrm{H} = \\mathrm{Wb/A}$）。电流变化时，由法拉第定律产生**自感电动势**

$$\\varepsilon = -L\\frac{dI}{dt},$$

阻碍电流的变化。

$N$ 匝、长 $l$、横截面积 $A$ 的长螺线管，$B = \\frac{\\mu_0 NI}{l}$，所以 $N\\Phi_B = N\\frac{\\mu_0 NI}{l}A$，

$$L = \\frac{\\mu_0 N^{2}A}{l}.$$

自感系数与匝数的**平方**成正比：匝数加倍，磁场加倍，被穿过的匝数也加倍。

> **注意。** 横截面积 $A = \\pi r^{2}$ 要用平方米，并且是 $N^{2}$，不是 $N$。`,
  ),
  generate(rng) {
    const f = rng.cycle(inductorCases);
    if (f.kind === "L") {
      const A = Math.PI * (f.r / 100) ** 2;
      const L = (mu0 * f.N * f.N * A) / (f.l / 100);
      return ask(
        t(
          `A solenoid $${f.l}\\ \\mathrm{cm}$ long and $${f.r}\\ \\mathrm{cm}$ in radius has $${f.N}$ turns. What is its inductance?${takeMu.en}`,
          `长 $${f.l}\\ \\mathrm{cm}$、半径 $${f.r}\\ \\mathrm{cm}$ 的螺线管有 $${f.N}$ 匝。它的自感系数是多少？${takeMu["zh-CN"]}`,
        ),
        L / 1e-3,
        "mH",
        [
          slip(
            (mu0 * f.N * A) / (f.l / 100) / 1e-3,
            t("The turns enter squared: $L = \\frac{\\mu_0 N^{2}A}{l}$.", "匝数要平方：$L = \\frac{\\mu_0 N^{2}A}{l}$。"),
          ),
          slip((mu0 * f.N * f.N * Math.PI * f.r * f.r) / f.l / 1e-3, t("Put the lengths in metres.", "长度要化为米。")),
        ],
        t(
          `The cross-section is $A = \\pi r^{2} = \\pi \\times ${f.r / 100}^{2} \\approx ${s(A)}\\ \\mathrm{m^{2}}$, and $L = \\frac{N\\Phi_B}{I} = \\frac{\\mu_0 N^{2}A}{l}$.

$$L = \\frac{4\\pi \\times 10^{-7} \\times ${f.N}^{2} \\times ${s(A)}}{${f.l / 100}} \\approx ${sq(L, "H")} = ${sq(L / 1e-3, "mH")}.$$

**Check.** With twice the turns the inductance would be four times as great, $L \\propto N^{2}$. ✓`,
          `横截面积 $A = \\pi r^{2} = \\pi \\times ${f.r / 100}^{2} \\approx ${s(A)}\\ \\mathrm{m^{2}}$，$L = \\frac{N\\Phi_B}{I} = \\frac{\\mu_0 N^{2}A}{l}$。

$$L = \\frac{4\\pi \\times 10^{-7} \\times ${f.N}^{2} \\times ${s(A)}}{${f.l / 100}} \\approx ${sq(L, "H")} = ${sq(L / 1e-3, "mH")}.$$

**检验。** 匝数加倍，自感系数变为四倍，$L \\propto N^{2}$。✓`,
        ),
      );
    }
    if (f.kind === "emf") {
      const emf = f.L * 1e-3 * f.rate;
      return ask(
        t(
          `The current in a $${f.L}\\ \\mathrm{mH}$ inductor changes at $${f.rate}\\ \\mathrm{A/s}$. What is the size of the self-induced emf?`,
          `$${f.L}\\ \\mathrm{mH}$ 的电感器中电流以 $${f.rate}\\ \\mathrm{A/s}$ 变化。自感电动势的大小是多少？`,
        ),
        emf,
        "V",
        [
          slip(
            f.L * f.rate,
            t(
              "Put the inductance in henries: $1\\ \\mathrm{mH} = 10^{-3}\\ \\mathrm{H}$.",
              "自感系数要化为亨利：$1\\ \\mathrm{mH} = 10^{-3}\\ \\mathrm{H}$。",
            ),
          ),
          slip((f.L * 1e-3) / f.rate, t("$\\varepsilon = L\\frac{dI}{dt}$: multiply.", "$\\varepsilon = L\\frac{dI}{dt}$：相乘。")),
        ],
        t(
          `The changing current changes the coil's own flux, so by Faraday's law $|\\varepsilon| = L\\frac{dI}{dt}$.

$$|\\varepsilon| = ${f.L} \\times 10^{-3} \\times ${f.rate} \\approx ${sq(emf, "V")}.$$

**Check.** One henry gives one volt for a change of one ampere per second; this coil, at $${f.rate}\\ \\mathrm{A/s}$, gives $${s(emf)}\\ \\mathrm{V}$. ✓`,
          `电流变化使线圈自身的磁通量变化，由法拉第定律 $|\\varepsilon| = L\\frac{dI}{dt}$。

$$|\\varepsilon| = ${f.L} \\times 10^{-3} \\times ${f.rate} \\approx ${sq(emf, "V")}.$$

**检验。** 1 亨利的线圈在电流每秒变化 1 安培时产生 1 伏电动势；这个线圈在 $${f.rate}\\ \\mathrm{A/s}$ 时产生 $${s(emf)}\\ \\mathrm{V}$。✓`,
        ),
      );
    }
    const rate = f.emf / (f.L * 1e-3);
    return ask(
      t(
        `A self-induced emf of $${f.emf}\\ \\mathrm{V}$ appears across a $${f.L}\\ \\mathrm{mH}$ inductor. How fast is its current changing?`,
        `$${f.L}\\ \\mathrm{mH}$ 的电感器两端出现 $${f.emf}\\ \\mathrm{V}$ 的自感电动势。电流变化得多快？`,
      ),
      rate,
      "A/s",
      [
        slip(f.emf / f.L, t("Put the inductance in henries.", "自感系数要化为亨利。")),
        slip(
          f.emf * f.L * 1e-3,
          t("$\\frac{dI}{dt} = \\frac{\\varepsilon}{L}$: divide.", "$\\frac{dI}{dt} = \\frac{\\varepsilon}{L}$：相除。"),
        ),
      ],
      t(
        `From $|\\varepsilon| = L\\frac{dI}{dt}$:

$$\\frac{dI}{dt} = \\frac{\\varepsilon}{L} = \\frac{${f.emf}}{${f.L} \\times 10^{-3}} \\approx ${sq(rate, "A/s")}.$$

**Check.** $L\\frac{dI}{dt} = ${f.L} \\times 10^{-3} \\times ${s(rate)} \\approx ${f.emf}\\ \\mathrm{V}$. ✓`,
        `由 $|\\varepsilon| = L\\frac{dI}{dt}$ 得

$$\\frac{dI}{dt} = \\frac{\\varepsilon}{L} = \\frac{${f.emf}}{${f.L} \\times 10^{-3}} \\approx ${sq(rate, "A/s")}.$$

**检验。** $L\\frac{dI}{dt} = ${f.L} \\times 10^{-3} \\times ${s(rate)} \\approx ${f.emf}\\ \\mathrm{V}$。✓`,
      ),
    );
  },
};

/** InductorEnergyCase is the energy in an inductor (L in mH, current in A), the current for an energy in J, or the energy density of a field in T. */
type InductorEnergyCase =
  | { readonly kind: "U"; readonly L: number; readonly I: number }
  | { readonly kind: "I"; readonly L: number; readonly U: number }
  | { readonly kind: "u"; readonly B: number };

const inductorEnergyCases: readonly InductorEnergyCase[] = [
  { kind: "U", L: 50, I: 2 },
  { kind: "u", B: 0.5 },
  { kind: "I", L: 200, U: 0.4 },
  { kind: "U", L: 300, I: 0.5 },
  { kind: "u", B: 1.2 },
  { kind: "I", L: 10, U: 0.02 },
  { kind: "U", L: 5, I: 8 },
  { kind: "u", B: 0.01 },
  { kind: "I", L: 80, U: 1.6 },
  { kind: "U", L: 120, I: 3 },
  { kind: "u", B: 2 },
  { kind: "I", L: 25, U: 0.5 },
];

const inductorEnergy: KnowledgePointDef = {
  id: "energy-in-an-inductor",
  title: t("Energy in an inductor, U = ½LI²", "电感器中的能量 U = ½LI²"),
  explanation: t(
    `To build up a current in an inductor, the source must push against the self-induced emf, delivering power $LI\\frac{dI}{dt}$. Adding this up from zero to $I$:

$$U = \\int_0^{I} LI\\,dI = \\frac{1}{2}LI^{2}.$$

The energy is stored **in the magnetic field**. For a solenoid, with $L = \\frac{\\mu_0 N^{2}A}{l}$ and $B = \\frac{\\mu_0 NI}{l}$, this becomes $\\frac{B^{2}}{2\\mu_0}$ times the volume $Al$, so the **energy density** of a magnetic field is

$$u_B = \\frac{B^{2}}{2\\mu_0},$$

the partner of $u_E = \\frac{1}{2}\\varepsilon_0 E^{2}$ for electric fields.

> **Watch out.** Square the current or the field; and the energy is released, often as a spark, when the current is switched off.`,
    `要在电感器中建立电流，电源必须克服自感电动势，输入功率 $LI\\frac{dI}{dt}$。从零到 $I$ 累加：

$$U = \\int_0^{I} LI\\,dI = \\frac{1}{2}LI^{2}.$$

能量储存在**磁场中**。对螺线管，$L = \\frac{\\mu_0 N^{2}A}{l}$，$B = \\frac{\\mu_0 NI}{l}$，上式化为 $\\frac{B^{2}}{2\\mu_0}$ 乘以体积 $Al$，所以磁场的**能量密度**为

$$u_B = \\frac{B^{2}}{2\\mu_0},$$

与电场的 $u_E = \\frac{1}{2}\\varepsilon_0 E^{2}$ 相对应。

> **注意。** 电流或磁场要平方；断开电流时，这些能量会释放出来，常常形成火花。`,
  ),
  generate(rng) {
    const f = rng.cycle(inductorEnergyCases);
    if (f.kind === "u") {
      const u = (f.B * f.B) / (2 * mu0);
      return ask(
        t(
          `What is the energy density of a magnetic field of $${f.B}\\ \\mathrm{T}$?${takeMu.en}`,
          `$${f.B}\\ \\mathrm{T}$ 的磁场，能量密度是多少？${takeMu["zh-CN"]}`,
        ),
        u,
        "J/m^3",
        [
          slip(f.B / (2 * mu0), t("Square the field: $u_B = \\frac{B^{2}}{2\\mu_0}$.", "磁场要平方：$u_B = \\frac{B^{2}}{2\\mu_0}$。")),
          slip((f.B * f.B) / mu0, t("There is a 2 below: $\\frac{B^{2}}{2\\mu_0}$.", "分母上有 2：$\\frac{B^{2}}{2\\mu_0}$。")),
        ],
        t(
          `The energy per unit volume of a magnetic field is $u_B = \\frac{B^{2}}{2\\mu_0}$:

$$u_B = \\frac{${f.B}^{2}}{2 \\times 4\\pi \\times 10^{-7}} \\approx ${sq(u, "J/m^3")}.$$

**Check.** Magnetic fields store much more energy than electric fields of everyday size: a field of $1\\ \\mathrm{T}$ holds about $4 \\times 10^{5}\\ \\mathrm{J/m^{3}}$. ✓`,
          `磁场单位体积的能量 $u_B = \\frac{B^{2}}{2\\mu_0}$：

$$u_B = \\frac{${f.B}^{2}}{2 \\times 4\\pi \\times 10^{-7}} \\approx ${sq(u, "J/m^3")}.$$

**检验。** 日常大小的磁场比电场储存的能量多得多：$1\\ \\mathrm{T}$ 的磁场约有 $4 \\times 10^{5}\\ \\mathrm{J/m^{3}}$。✓`,
        ),
      );
    }
    if (f.kind === "I") {
      const I = Math.sqrt((2 * f.U) / (f.L * 1e-3));
      return ask(
        t(
          `A $${f.L}\\ \\mathrm{mH}$ inductor stores $${f.U}\\ \\mathrm{J}$. What current flows in it?`,
          `$${f.L}\\ \\mathrm{mH}$ 的电感器储存了 $${f.U}\\ \\mathrm{J}$ 的能量。其中的电流是多少？`,
        ),
        I,
        "A",
        [
          slip(
            (2 * f.U) / (f.L * 1e-3),
            t("Take the square root: $I = \\sqrt{\\frac{2U}{L}}$.", "要开平方：$I = \\sqrt{\\frac{2U}{L}}$。"),
          ),
          slip(
            Math.sqrt(f.U / (f.L * 1e-3)),
            t("$U = \\frac{1}{2}LI^{2}$, so $I^{2} = \\frac{2U}{L}$.", "$U = \\frac{1}{2}LI^{2}$，所以 $I^{2} = \\frac{2U}{L}$。"),
          ),
        ],
        t(
          `From $U = \\frac{1}{2}LI^{2}$:

$$I = \\sqrt{\\frac{2U}{L}} = \\sqrt{\\frac{2 \\times ${f.U}}{${f.L} \\times 10^{-3}}} \\approx ${sq(I, "A")}.$$

**Check.** $\\frac{1}{2} \\times ${f.L} \\times 10^{-3} \\times ${s(I)}^{2} \\approx ${f.U}\\ \\mathrm{J}$. ✓`,
          `由 $U = \\frac{1}{2}LI^{2}$ 得

$$I = \\sqrt{\\frac{2U}{L}} = \\sqrt{\\frac{2 \\times ${f.U}}{${f.L} \\times 10^{-3}}} \\approx ${sq(I, "A")}.$$

**检验。** $\\frac{1}{2} \\times ${f.L} \\times 10^{-3} \\times ${s(I)}^{2} \\approx ${f.U}\\ \\mathrm{J}$。✓`,
        ),
      );
    }
    const U = 0.5 * f.L * 1e-3 * f.I * f.I;
    return ask(
      t(
        `How much energy is stored in a $${f.L}\\ \\mathrm{mH}$ inductor carrying $${f.I}\\ \\mathrm{A}$?`,
        `通有 $${f.I}\\ \\mathrm{A}$ 电流的 $${f.L}\\ \\mathrm{mH}$ 电感器储存了多少能量？`,
      ),
      U,
      "J",
      [
        slip(0.5 * f.L * 1e-3 * f.I, t("Square the current: $U = \\frac{1}{2}LI^{2}$.", "电流要平方：$U = \\frac{1}{2}LI^{2}$。")),
        slip(f.L * 1e-3 * f.I * f.I, t("$U = \\frac{1}{2}LI^{2}$: there is a half.", "$U = \\frac{1}{2}LI^{2}$：有因子二分之一。")),
        slip(0.5 * f.L * f.I * f.I, t("Put the inductance in henries.", "自感系数要化为亨利。")),
      ],
      t(
        `Building the current up against the self-induced emf takes work $\\int_0^{I} LI\\,dI = \\frac{1}{2}LI^{2}$, stored in the magnetic field.

$$U = \\frac{1}{2}LI^{2} = \\frac{1}{2} \\times ${f.L} \\times 10^{-3} \\times ${f.I}^{2} \\approx ${sq(U, "J")}.$$

**Check.** Like $\\frac{1}{2}CV^{2}$ and $\\frac{1}{2}mv^{2}$, the energy goes as the square: twice the current, four times the energy. ✓`,
        `克服自感电动势建立电流需要做功 $\\int_0^{I} LI\\,dI = \\frac{1}{2}LI^{2}$，储存在磁场中。

$$U = \\frac{1}{2}LI^{2} = \\frac{1}{2} \\times ${f.L} \\times 10^{-3} \\times ${f.I}^{2} \\approx ${sq(U, "J")}.$$

**检验。** 与 $\\frac{1}{2}CV^{2}$、$\\frac{1}{2}mv^{2}$ 一样，能量与平方成正比：电流加倍，能量变为四倍。✓`,
      ),
    );
  },
};

/** rlCases are the emf in V, R in Ω, L in mH, the time in ms, and what is asked: the current while rising or decaying, or τ. */
const rlCases: readonly (readonly [number, number, number, number, "rise" | "decay" | "tau"])[] = [
  [12, 6, 30, 5, "rise"],
  [9, 3, 60, 10, "decay"],
  [24, 12, 240, 0, "tau"],
  [6, 2, 10, 2, "rise"],
  [10, 5, 100, 30, "decay"],
  [15, 30, 600, 0, "tau"],
  [20, 4, 80, 40, "rise"],
  [5, 10, 50, 2.5, "decay"],
  [36, 18, 9, 0, "tau"],
  [3, 1.5, 15, 8, "rise"],
  [48, 24, 120, 6, "decay"],
  [8, 0.5, 5, 0, "tau"],
];

const rlCircuit: KnowledgePointDef = {
  id: "current-in-an-rl-circuit",
  title: t("Current in an RL circuit", "RL 电路中的电流"),
  explanation: t(
    `A battery of emf $\\varepsilon$ is switched on to a resistor $R$ in series with an inductor $L$. Around the loop, $\\varepsilon - IR - L\\frac{dI}{dt} = 0$, whose solution is

$$I = \\frac{\\varepsilon}{R}\\left(1 - e^{-t/\\tau}\\right),\\qquad \\tau = \\frac{L}{R}.$$

{{figure 0}}

The inductor's emf holds the current back at first; it rises towards $\\frac{\\varepsilon}{R}$, reaching $63\\%$ of it after one time constant. If the battery is then replaced by a wire, the current **decays**: $I = I_0e^{-t/\\tau}$.

> **Watch out.** For an RL circuit the time constant is $\\frac{L}{R}$, not $LR$: a larger resistance makes it **faster**.`,
    `电动势为 $\\varepsilon$ 的电源接通电阻 $R$ 与电感 $L$ 串联的电路。沿回路有 $\\varepsilon - IR - L\\frac{dI}{dt} = 0$，解为

$$I = \\frac{\\varepsilon}{R}\\left(1 - e^{-t/\\tau}\\right),\\qquad \\tau = \\frac{L}{R}.$$

{{figure 0}}

开始时电感的自感电动势阻碍电流；电流逐渐增大，趋于 $\\frac{\\varepsilon}{R}$，经过一个时间常数达到它的 $63\\%$。若再把电源换成导线，电流**衰减**：$I = I_0e^{-t/\\tau}$。

> **注意。** RL 电路的时间常数是 $\\frac{L}{R}$，不是 $LR$：电阻越大，变化越**快**。`,
  ),
  figures: [
    fig(
      graph({ xMax: 25, xStep: 5, yMin: 0, yMax: 2.5, yStep: 0.5, xName: "t/ms", yName: "I/A" }, [
        { kind: "line", points: exponential(5, 25, true, 2), accent: true },
        {
          kind: "line",
          points: [
            [0, 2],
            [25, 2],
          ],
          dashed: true,
        },
        {
          kind: "line",
          points: [
            [0, 0],
            [5, 2],
          ],
          dashed: true,
        },
      ]),
      "A curve of current against time in milliseconds rising from zero towards 2 A and levelling off; a dashed line marks 2 A, and the dashed tangent at the start reaches it at 5 ms.",
      "电流随时间（毫秒）变化的曲线，从零上升并趋于 2 A；虚线标出 2 A，起点处的虚线切线在 5 ms 时到达 2 A。",
    ),
  ],
  generate(rng) {
    const [emf, R, Lm, tms, what] = rng.cycle(rlCases);
    const tau = (Lm * 1e-3) / R;
    if (what === "tau")
      return ask(
        t(
          `A $${Lm}\\ \\mathrm{mH}$ inductor is in series with a $${R}\\ \\Omega$ resistor and a $${emf}\\ \\mathrm{V}$ battery. What is the circuit's time constant?`,
          `$${Lm}\\ \\mathrm{mH}$ 的电感与 $${R}\\ \\Omega$ 的电阻、$${emf}\\ \\mathrm{V}$ 的电源串联。电路的时间常数是多少？`,
        ),
        tau / 1e-3,
        "ms",
        [
          slip(
            Lm * 1e-3 * R,
            t("For an RL circuit, $\\tau = \\frac{L}{R}$, not $LR$.", "RL 电路的 $\\tau = \\frac{L}{R}$，不是 $LR$。"),
            "s",
          ),
          slip(R / (Lm * 1e-3), t("$\\tau = \\frac{L}{R}$: inductance on top.", "$\\tau = \\frac{L}{R}$：电感在分子上。"), "s"),
        ],
        t(
          `$$\\tau = \\frac{L}{R} = \\frac{${Lm} \\times 10^{-3}}{${R}} \\approx ${sq(tau, "s")} = ${sq(tau / 1e-3, "ms")}.$$

In this time the current reaches $63\\%$ of its final value $\\frac{\\varepsilon}{R} = ${s(emf / R)}\\ \\mathrm{A}$; the battery's emf does not affect $\\tau$.

**Check.** The units: $\\mathrm{H/\\Omega} = \\frac{\\mathrm{V \\cdot s/A}}{\\mathrm{V/A}} = \\mathrm{s}$. ✓`,
          `$$\\tau = \\frac{L}{R} = \\frac{${Lm} \\times 10^{-3}}{${R}} \\approx ${sq(tau, "s")} = ${sq(tau / 1e-3, "ms")}.$$

在这段时间里电流达到终值 $\\frac{\\varepsilon}{R} = ${s(emf / R)}\\ \\mathrm{A}$ 的 $63\\%$；电源电动势不影响 $\\tau$。

**检验。** 单位：$\\mathrm{H/\\Omega} = \\frac{\\mathrm{V \\cdot s/A}}{\\mathrm{V/A}} = \\mathrm{s}$。✓`,
        ),
      );
    const f = Math.exp(-(tms * 1e-3) / tau);
    const I0 = emf / R;
    const I = what === "rise" ? I0 * (1 - f) : I0 * f;
    return ask(
      what === "rise"
        ? t(
            `A $${emf}\\ \\mathrm{V}$ battery is switched on at $t = 0$ to a $${R}\\ \\Omega$ resistor in series with a $${Lm}\\ \\mathrm{mH}$ inductor. What is the current at $t = ${tms}\\ \\mathrm{ms}$?`,
            `$t = 0$ 时把 $${emf}\\ \\mathrm{V}$ 的电源接到 $${R}\\ \\Omega$ 电阻与 $${Lm}\\ \\mathrm{mH}$ 电感串联的电路上。$t = ${tms}\\ \\mathrm{ms}$ 时电流是多少？`,
          )
        : t(
            `A steady current flows from a $${emf}\\ \\mathrm{V}$ battery through a $${R}\\ \\Omega$ resistor and a $${Lm}\\ \\mathrm{mH}$ inductor. At $t = 0$ the battery is replaced by a wire, leaving R and L in a loop. What is the current at $t = ${tms}\\ \\mathrm{ms}$?`,
            `$${emf}\\ \\mathrm{V}$ 的电源通过 $${R}\\ \\Omega$ 电阻和 $${Lm}\\ \\mathrm{mH}$ 电感形成稳定电流。$t = 0$ 时把电源换成导线，R 与 L 仍构成回路。$t = ${tms}\\ \\mathrm{ms}$ 时电流是多少？`,
          ),
      I,
      "A",
      [
        slip(
          what === "rise" ? I0 * f : I0 * (1 - f),
          what === "rise"
            ? t("The current grows as $1 - e^{-t/\\tau}$.", "电流按 $1 - e^{-t/\\tau}$ 增长。")
            : t("The current decays as $e^{-t/\\tau}$.", "电流按 $e^{-t/\\tau}$ 衰减。"),
        ),
        slip(
          what === "rise" ? I0 * (1 - Math.exp(-(tms * 1e-3) / (Lm * 1e-3 * R))) : I0 * Math.exp(-(tms * 1e-3) / (Lm * 1e-3 * R)),
          t("The time constant is $\\frac{L}{R}$, not $LR$.", "时间常数是 $\\frac{L}{R}$，不是 $LR$。"),
        ),
        slip(I0, t("That is the steady current; the inductor has not let it get there yet.", "那是稳定电流；电感使电流还没到达那里。")),
      ],
      t(
        `The steady current is $\\frac{\\varepsilon}{R} = \\frac{${emf}}{${R}} = ${s(I0)}\\ \\mathrm{A}$ and the time constant $\\tau = \\frac{L}{R} = ${s(tau / 1e-3)}\\ \\mathrm{ms}$, so $e^{-t/\\tau} = e^{-${s((tms * 1e-3) / tau)}} \\approx ${s(f)}$.

$$I = ${what === "rise" ? "\\frac{\\varepsilon}{R}\\left(1 - e^{-t/\\tau}\\right)" : "I_0e^{-t/\\tau}"} = ${s(I0)} \\times ${s(what === "rise" ? 1 - f : f)} \\approx ${sq(I, "A")}.$$

**Check.** After ${s((tms * 1e-3) / tau)} time constants the current is ${what === "rise" ? `${s((1 - f) * 100)}\\% of the way up` : `${s(f * 100)}\\% of its start`}. ✓`,
        `稳定电流 $\\frac{\\varepsilon}{R} = \\frac{${emf}}{${R}} = ${s(I0)}\\ \\mathrm{A}$，时间常数 $\\tau = \\frac{L}{R} = ${s(tau / 1e-3)}\\ \\mathrm{ms}$，所以 $e^{-t/\\tau} = e^{-${s((tms * 1e-3) / tau)}} \\approx ${s(f)}$。

$$I = ${what === "rise" ? "\\frac{\\varepsilon}{R}\\left(1 - e^{-t/\\tau}\\right)" : "I_0e^{-t/\\tau}"} = ${s(I0)} \\times ${s(what === "rise" ? 1 - f : f)} \\approx ${sq(I, "A")}.$$

**检验。** 经过 ${s((tms * 1e-3) / tau)} 个时间常数，电流${what === "rise" ? `已增长到终值的 ${s((1 - f) * 100)}\\%` : `剩下初值的 ${s(f * 100)}\\%`}。✓`,
      ),
    );
  },
};

/** inductance teaches inductance: L of a solenoid, energy ½LI² and the magnetic energy density, and RL circuits. */
export const inductance: TopicDef = {
  id: "inductance-and-rl-circuits",
  title: t("Inductance and RL Circuits", "自感与 RL 电路"),
  summary: t(
    "Find the inductance of a solenoid and self-induced emfs, the energy ½LI² and density B²/2μ₀, and the current I(t) = (ε/R)(1 − e^(−t/τ)) in RL circuits with τ = L/R.",
    "求螺线管的自感系数和自感电动势、能量 ½LI² 和能量密度 B²/2μ₀，以及 RL 电路中的电流 I(t) = (ε/R)(1 − e^(−t/τ))，τ = L/R。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["self-and-mutual-induction", "amperes-law"],
  encompasses: [],
  intro: t(
    `Pull the plug of a running vacuum cleaner and you may see a spark at the socket: the motor's coils fight to keep the current going. A coil resists changes in its own current, as a heavy body resists changes in its motion.

That property, inductance, stores energy in magnetic fields and makes currents grow and die away gradually, with a time constant of their own.

In this lesson we calculate inductances, the energy they store, and currents in RL circuits.`,
    `拔下正在工作的吸尘器插头时，插座处可能会冒出火花：电机线圈在竭力维持电流。线圈阻碍自身电流的变化，就像重物阻碍运动状态的改变。

这种性质叫自感，它把能量储存在磁场中，使电流按自己的时间常数逐渐增长或消失。

这节课计算自感系数、储存的能量以及 RL 电路中的电流。`,
  ),
  knowledgePoints: [solenoidInductance, inductorEnergy, rlCircuit],
};

// ---------------------------------------------------------------- LC and RLC circuits

/** lcCases are L in mH, C in μF, and what is asked: ω, f, the period, or the C to tune to a frequency in kHz. */
const lcCases: readonly (readonly [number, number, "w" | "f" | "T" | "C", number])[] = [
  [10, 100, "w", 0],
  [2, 50, "f", 0],
  [50, 20, "T", 0],
  [0.5, 0, "C", 10],
  [100, 10, "f", 0],
  [1, 1, "w", 0],
  [20, 5, "T", 0],
  [0.25, 0, "C", 100],
  [400, 25, "w", 0],
  [5, 0.2, "f", 0],
  [8, 2, "T", 0],
  [2.5, 0, "C", 1],
];

const lcFrequency: KnowledgePointDef = {
  id: "angular-frequency-of-an-lc-circuit",
  title: t("The frequency of an LC circuit, ω = 1/√(LC)", "LC 电路的频率 ω = 1/√(LC)"),
  explanation: t(
    `A charged capacitor connected across an inductor drives a current, which the inductor keeps going after the capacitor is empty, charging it the other way. Around the loop, $L\\frac{dI}{dt} + \\frac{q}{C} = 0$ with $I = \\frac{dq}{dt}$:

$$\\frac{d^{2}q}{dt^{2}} = -\\frac{1}{LC}q,$$

the equation of simple harmonic motion. The charge oscillates, $q = Q_0\\cos\\omega t$, with

$$\\omega = \\frac{1}{\\sqrt{LC}},\\qquad f = \\frac{1}{2\\pi\\sqrt{LC}},\\qquad T = 2\\pi\\sqrt{LC}.$$

It is the electrical twin of a mass on a spring: $L$ plays the mass, $\\frac{1}{C}$ the spring constant.

> **Watch out.** Put $L$ in henries and $C$ in farads; $\\omega$ in $\\mathrm{rad/s}$ is $2\\pi$ times $f$ in hertz.`,
    `把带电的电容器接到电感两端，电容器放电形成电流；电容器放完电后，电感使电流继续流动，又把电容器反向充电。沿回路有 $L\\frac{dI}{dt} + \\frac{q}{C} = 0$，$I = \\frac{dq}{dt}$：

$$\\frac{d^{2}q}{dt^{2}} = -\\frac{1}{LC}q,$$

这正是简谐运动的方程。电荷量振荡，$q = Q_0\\cos\\omega t$，其中

$$\\omega = \\frac{1}{\\sqrt{LC}},\\qquad f = \\frac{1}{2\\pi\\sqrt{LC}},\\qquad T = 2\\pi\\sqrt{LC}.$$

它与弹簧振子对应：$L$ 相当于质量，$\\frac{1}{C}$ 相当于劲度系数。

> **注意。** $L$ 用亨利、$C$ 用法拉；以 $\\mathrm{rad/s}$ 为单位的 $\\omega$ 是以赫兹为单位的 $f$ 的 $2\\pi$ 倍。`,
  ),
  generate(rng) {
    const [Lm, Cu, what, fk] = rng.cycle(lcCases);
    const L = Lm * 1e-3;
    if (what === "C") {
      const f = fk * 1000;
      const C = 1 / (4 * Math.PI * Math.PI * f * f * L);
      return ask(
        t(
          `What capacitance, with a $${Lm}\\ \\mathrm{mH}$ inductor, makes an LC circuit oscillate at $${fk}\\ \\mathrm{kHz}$?`,
          `与 $${Lm}\\ \\mathrm{mH}$ 的电感组成 LC 电路，要使振荡频率为 $${fk}\\ \\mathrm{kHz}$，电容应为多少？`,
        ),
        C / 1e-9,
        "nF",
        [
          slip(
            1 / (f * f * L) / 1e-9,
            t(
              "$f = \\frac{1}{2\\pi\\sqrt{LC}}$, so $C = \\frac{1}{4\\pi^{2}f^{2}L}$.",
              "$f = \\frac{1}{2\\pi\\sqrt{LC}}$，所以 $C = \\frac{1}{4\\pi^{2}f^{2}L}$。",
            ),
          ),
          slip(
            1 / (2 * Math.PI * f * L) / 1e-9,
            t("Square the frequency: $C = \\frac{1}{4\\pi^{2}f^{2}L}$.", "频率要平方：$C = \\frac{1}{4\\pi^{2}f^{2}L}$。"),
          ),
        ],
        t(
          `From $f = \\frac{1}{2\\pi\\sqrt{LC}}$, squaring: $C = \\frac{1}{4\\pi^{2}f^{2}L}$.

$$C = \\frac{1}{4\\pi^{2} \\times (${s(f)})^{2} \\times ${Lm} \\times 10^{-3}} \\approx ${sq(C, "F")} = ${sq(C / 1e-9, "nF")}.$$

**Check.** $\\frac{1}{2\\pi\\sqrt{LC}}$ with this capacitance gives back $${fk}\\ \\mathrm{kHz}$; this is how a radio is tuned. ✓`,
          `由 $f = \\frac{1}{2\\pi\\sqrt{LC}}$ 两边平方：$C = \\frac{1}{4\\pi^{2}f^{2}L}$。

$$C = \\frac{1}{4\\pi^{2} \\times (${s(f)})^{2} \\times ${Lm} \\times 10^{-3}} \\approx ${sq(C, "F")} = ${sq(C / 1e-9, "nF")}.$$

**检验。** 用这个电容算 $\\frac{1}{2\\pi\\sqrt{LC}}$，得回 $${fk}\\ \\mathrm{kHz}$；收音机就是这样调谐的。✓`,
        ),
      );
    }
    const C = Cu * 1e-6;
    const w = 1 / Math.sqrt(L * C);
    const value = what === "w" ? w : what === "f" ? w / (2 * Math.PI) : (2 * Math.PI) / w / 1e-3;
    const unit = what === "w" ? "rad/s" : what === "f" ? "Hz" : "ms";
    const name = {
      w: t("its angular frequency", "它的角频率"),
      f: t("its frequency", "它的频率"),
      T: t("its period", "它的周期"),
    }[what];
    return ask(
      t(
        `An LC circuit has a $${Lm}\\ \\mathrm{mH}$ inductor and a $${Cu}\\ \\mu\\mathrm{F}$ capacitor. What is ${name.en}?`,
        `LC 电路中电感为 $${Lm}\\ \\mathrm{mH}$，电容为 $${Cu}\\ \\mu\\mathrm{F}$。${name["zh-CN"]}是多少？`,
      ),
      value,
      unit,
      what === "w"
        ? [
            slip(
              w / (2 * Math.PI),
              t(
                "That is $f$; the angular frequency is $\\omega = \\frac{1}{\\sqrt{LC}}$, without $2\\pi$.",
                "那是 $f$；角频率 $\\omega = \\frac{1}{\\sqrt{LC}}$，没有 $2\\pi$。",
              ),
              "Hz",
            ),
            slip(1 / (L * C), t("Take the square root of $LC$.", "要对 $LC$ 开平方。")),
          ]
        : what === "f"
          ? [
              slip(w, t("That is $\\omega$; divide by $2\\pi$ for $f$.", "那是 $\\omega$；除以 $2\\pi$ 才是 $f$。"), "rad/s"),
              slip(1 / (2 * Math.PI * Math.sqrt(Lm * Cu)), t("Put $L$ in henries and $C$ in farads.", "$L$ 用亨利、$C$ 用法拉。")),
            ]
          : [
              slip(1 / w / 1e-3, t("$T = 2\\pi\\sqrt{LC}$: there is a $2\\pi$.", "$T = 2\\pi\\sqrt{LC}$：有 $2\\pi$。")),
              slip(w / (2 * Math.PI) / 1e3, t("The period is $\\frac{1}{f}$, not $f$.", "周期是 $\\frac{1}{f}$，不是 $f$。")),
            ],
      t(
        `$LC = ${Lm} \\times 10^{-3} \\times ${Cu} \\times 10^{-6} = ${s(L * C)}\\ \\mathrm{s^{2}}$, so $\\omega = \\frac{1}{\\sqrt{LC}} \\approx ${s(w)}\\ \\mathrm{rad/s}$.

${what === "w" ? `So $\\omega \\approx ${sq(w, "rad/s")}$.` : what === "f" ? `$$f = \\frac{\\omega}{2\\pi} \\approx ${sq(value, "Hz")}.$$` : `$$T = \\frac{2\\pi}{\\omega} = 2\\pi\\sqrt{LC} \\approx ${sq(value / 1e3, "s")} = ${sq(value, "ms")}.$$`}

**Check.** $\\omega = 2\\pi f$ and $T = \\frac{1}{f}$: here $f \\approx ${s(w / (2 * Math.PI))}\\ \\mathrm{Hz}$ and $T \\approx ${s((2 * Math.PI) / w / 1e-3)}\\ \\mathrm{ms}$ agree. ✓`,
        `$LC = ${Lm} \\times 10^{-3} \\times ${Cu} \\times 10^{-6} = ${s(L * C)}\\ \\mathrm{s^{2}}$，所以 $\\omega = \\frac{1}{\\sqrt{LC}} \\approx ${s(w)}\\ \\mathrm{rad/s}$。

${what === "w" ? `所以 $\\omega \\approx ${sq(w, "rad/s")}$。` : what === "f" ? `$$f = \\frac{\\omega}{2\\pi} \\approx ${sq(value, "Hz")}.$$` : `$$T = \\frac{2\\pi}{\\omega} = 2\\pi\\sqrt{LC} \\approx ${sq(value / 1e3, "s")} = ${sq(value, "ms")}.$$`}

**检验。** $\\omega = 2\\pi f$，$T = \\frac{1}{f}$：这里 $f \\approx ${s(w / (2 * Math.PI))}\\ \\mathrm{Hz}$ 与 $T \\approx ${s((2 * Math.PI) / w / 1e-3)}\\ \\mathrm{ms}$ 相符。✓`,
      ),
    );
  },
};

/** lcEnergyCases are L in mH, C in μF, the starting charge in μC, and what is asked: the peak current, the total energy, or the charge when the energy is shared equally. */
const lcEnergyCases: readonly (readonly [number, number, number, "I" | "U" | "q"])[] = [
  [10, 100, 500, "I"],
  [2, 50, 200, "U"],
  [50, 20, 100, "q"],
  [100, 10, 40, "I"],
  [5, 200, 1000, "U"],
  [1, 1, 10, "q"],
  [20, 5, 60, "I"],
  [400, 25, 250, "U"],
  [8, 2, 30, "q"],
  [0.5, 0.5, 5, "I"],
  [25, 40, 800, "U"],
  [60, 15, 90, "q"],
];

const lcEnergy: KnowledgePointDef = {
  id: "energy-in-an-lc-circuit",
  title: t("Energy in an LC circuit", "LC 电路中的能量"),
  explanation: t(
    `With no resistance, the energy of an LC circuit is constant; it passes back and forth between the capacitor's electric field and the inductor's magnetic field:

$$\\frac{q^{2}}{2C} + \\frac{1}{2}LI^{2} = \\frac{Q_0^{2}}{2C}.$$

- When the capacitor holds its full charge $Q_0$, the current is zero and all the energy is electric.
- A quarter period later the capacitor is empty, the current is greatest and all the energy is magnetic: $\\frac{1}{2}LI_{\\max}^{2} = \\frac{Q_0^{2}}{2C}$, so $I_{\\max} = \\frac{Q_0}{\\sqrt{LC}} = \\omega Q_0$.

The energy is shared equally when $q = \\frac{Q_0}{\\sqrt 2}$.

> **Watch out.** The current is largest when the charge is **zero**, just as a pendulum is fastest at the bottom of its swing.`,
    `没有电阻时，LC 电路的总能量不变；它在电容器的电场和电感的磁场之间来回转换：

$$\\frac{q^{2}}{2C} + \\frac{1}{2}LI^{2} = \\frac{Q_0^{2}}{2C}.$$

- 电容器带最大电荷 $Q_0$ 时，电流为零，能量全是电场能。
- 四分之一周期后电容器放完电，电流最大，能量全是磁场能：$\\frac{1}{2}LI_{\\max}^{2} = \\frac{Q_0^{2}}{2C}$，所以 $I_{\\max} = \\frac{Q_0}{\\sqrt{LC}} = \\omega Q_0$。

当 $q = \\frac{Q_0}{\\sqrt 2}$ 时两种能量相等。

> **注意。** 电荷量为**零**时电流最大，正如单摆在最低点速度最大。`,
  ),
  generate(rng) {
    const [Lm, Cu, Qu, what] = rng.cycle(lcEnergyCases);
    const [L, C, Q0] = [Lm * 1e-3, Cu * 1e-6, Qu * 1e-6];
    const U = (Q0 * Q0) / (2 * C);
    if (what === "U")
      return ask(
        t(
          `In an LC circuit with a $${Lm}\\ \\mathrm{mH}$ inductor, a $${Cu}\\ \\mu\\mathrm{F}$ capacitor is charged with $${Qu}\\ \\mu\\mathrm{C}$ at the start. What is the total energy of the oscillation?`,
          `LC 电路中电感为 $${Lm}\\ \\mathrm{mH}$，$${Cu}\\ \\mu\\mathrm{F}$ 的电容器开始时带电 $${Qu}\\ \\mu\\mathrm{C}$。振荡的总能量是多少？`,
        ),
        U / 1e-3,
        "mJ",
        [
          slip((Q0 * Q0) / C / 1e-3, t("$U = \\frac{Q_0^{2}}{2C}$: there is a 2 below.", "$U = \\frac{Q_0^{2}}{2C}$：分母上有 2。")),
          slip(Q0 / (2 * C) / 1e-3, t("Square the charge.", "电荷量要平方。")),
        ],
        t(
          `At the start all the energy is in the capacitor, and with no resistance it stays constant:

$$U = \\frac{Q_0^{2}}{2C} = \\frac{(${Qu} \\times 10^{-6})^{2}}{2 \\times ${Cu} \\times 10^{-6}} \\approx ${sq(U, "J")} = ${sq(U / 1e-3, "mJ")}.$$

**Check.** The inductance does not enter: it sets how fast the energy moves, not how much there is. ✓`,
          `开始时能量全部在电容器中，没有电阻时总能量不变：

$$U = \\frac{Q_0^{2}}{2C} = \\frac{(${Qu} \\times 10^{-6})^{2}}{2 \\times ${Cu} \\times 10^{-6}} \\approx ${sq(U, "J")} = ${sq(U / 1e-3, "mJ")}.$$

**检验。** 电感不出现在式中：它决定能量转换的快慢，而不是能量的多少。✓`,
        ),
      );
    if (what === "q") {
      const q = Q0 / Math.SQRT2;
      return ask(
        t(
          `An LC circuit has a $${Lm}\\ \\mathrm{mH}$ inductor and a $${Cu}\\ \\mu\\mathrm{F}$ capacitor whose greatest charge is $${Qu}\\ \\mu\\mathrm{C}$. What is the charge on the capacitor when the energy is shared equally between it and the inductor?`,
          `LC 电路中电感为 $${Lm}\\ \\mathrm{mH}$，$${Cu}\\ \\mu\\mathrm{F}$ 电容器的最大电荷量为 $${Qu}\\ \\mu\\mathrm{C}$。当电容器与电感中的能量相等时，电容器的电荷量是多少？`,
        ),
        q,
        "µC",
        [
          slip(
            Qu / 2,
            t(
              "The energy goes as $q^{2}$: half the energy means $\\frac{Q_0}{\\sqrt 2}$, not $\\frac{Q_0}{2}$.",
              "能量与 $q^{2}$ 成正比：能量一半对应 $\\frac{Q_0}{\\sqrt 2}$，不是 $\\frac{Q_0}{2}$。",
            ),
          ),
          slip(
            Qu / 4,
            t(
              "Half the energy, not a quarter: $\\frac{q^{2}}{2C} = \\frac{1}{2}\\cdot\\frac{Q_0^{2}}{2C}$.",
              "是一半能量，不是四分之一：$\\frac{q^{2}}{2C} = \\frac{1}{2}\\cdot\\frac{Q_0^{2}}{2C}$。",
            ),
          ),
        ],
        t(
          `Equal shares means the capacitor holds half the total: $\\frac{q^{2}}{2C} = \\frac{1}{2}\\cdot\\frac{Q_0^{2}}{2C}$, so $q^{2} = \\frac{Q_0^{2}}{2}$.

$$q = \\frac{Q_0}{\\sqrt 2} = \\frac{${Qu}}{\\sqrt 2} \\approx ${sq(q, "µC")}.$$

**Check.** Neither $L$ nor $C$ matters: the fraction is set by the square law alone. ✓`,
          `能量相等即电容器中有总能量的一半：$\\frac{q^{2}}{2C} = \\frac{1}{2}\\cdot\\frac{Q_0^{2}}{2C}$，所以 $q^{2} = \\frac{Q_0^{2}}{2}$。

$$q = \\frac{Q_0}{\\sqrt 2} = \\frac{${Qu}}{\\sqrt 2} \\approx ${sq(q, "µC")}.$$

**检验。** $L$ 和 $C$ 都不影响结果：比例只由平方关系决定。✓`,
        ),
      );
    }
    const I = Q0 / Math.sqrt(L * C);
    return ask(
      t(
        `An LC circuit has a $${Lm}\\ \\mathrm{mH}$ inductor and a $${Cu}\\ \\mu\\mathrm{F}$ capacitor that starts with $${Qu}\\ \\mu\\mathrm{C}$. What is the greatest current?`,
        `LC 电路中电感为 $${Lm}\\ \\mathrm{mH}$，$${Cu}\\ \\mu\\mathrm{F}$ 的电容器开始时带电 $${Qu}\\ \\mu\\mathrm{C}$。最大电流是多少？`,
      ),
      I / 1e-3,
      "mA",
      [
        slip(
          (Q0 * Math.sqrt(L * C)) / 1e-3,
          t("$I_{\\max} = \\omega Q_0 = \\frac{Q_0}{\\sqrt{LC}}$: divide.", "$I_{\\max} = \\omega Q_0 = \\frac{Q_0}{\\sqrt{LC}}$：相除。"),
        ),
        slip(Q0 / (L * C) / 1e-3, t("Take the square root of $LC$.", "要对 $LC$ 开平方。")),
      ],
      t(
        `When the capacitor is empty all the energy is in the inductor: $\\frac{1}{2}LI_{\\max}^{2} = \\frac{Q_0^{2}}{2C}$, so $I_{\\max} = \\frac{Q_0}{\\sqrt{LC}}$. Here $\\sqrt{LC} \\approx ${s(Math.sqrt(L * C))}\\ \\mathrm{s}$.

$$I_{\\max} = \\frac{${Qu} \\times 10^{-6}}{${s(Math.sqrt(L * C))}} \\approx ${sq(I, "A")} = ${sq(I / 1e-3, "mA")}.$$

**Check.** $\\frac{1}{2}LI_{\\max}^{2} \\approx ${sq(0.5 * L * I * I, "J")}$ equals the capacitor's starting energy $\\frac{Q_0^{2}}{2C}$. ✓`,
        `电容器放完电时，能量全部在电感中：$\\frac{1}{2}LI_{\\max}^{2} = \\frac{Q_0^{2}}{2C}$，所以 $I_{\\max} = \\frac{Q_0}{\\sqrt{LC}}$。这里 $\\sqrt{LC} \\approx ${s(Math.sqrt(L * C))}\\ \\mathrm{s}$。

$$I_{\\max} = \\frac{${Qu} \\times 10^{-6}}{${s(Math.sqrt(L * C))}} \\approx ${sq(I, "A")} = ${sq(I / 1e-3, "mA")}.$$

**检验。** $\\frac{1}{2}LI_{\\max}^{2} \\approx ${sq(0.5 * L * I * I, "J")}$，等于电容器开始时的能量 $\\frac{Q_0^{2}}{2C}$。✓`,
      ),
    );
  },
};

/** rlcCases are R in Ω, L in mH, C in μF, the source's rms voltage and frequency in Hz (0 for resonance), and what is asked. */
const rlcCases: readonly (readonly [number, number, number, number, number, "f0" | "Z" | "I"])[] = [
  [10, 100, 10, 0, 0, "f0"],
  [20, 50, 20, 10, 100, "Z"],
  [5, 10, 100, 12, 0, "I"],
  [50, 200, 5, 0, 0, "f0"],
  [30, 100, 50, 20, 50, "Z"],
  [8, 40, 40, 24, 200, "I"],
  [100, 500, 2, 0, 0, "f0"],
  [40, 20, 10, 6, 500, "Z"],
  [15, 80, 30, 30, 0, "I"],
  [25, 1, 1, 0, 0, "f0"],
  [60, 300, 4, 120, 60, "Z"],
  [12, 5, 20, 9, 300, "I"],
];

const rlcResonance: KnowledgePointDef = {
  id: "resonance-of-an-rlc-circuit",
  title: t("A series RLC circuit and resonance", "RLC 串联电路与谐振"),
  explanation: t(
    `In a series RLC circuit driven at angular frequency $\\omega$, the inductor and capacitor resist the alternating current with **reactances** $X_L = \\omega L$ and $X_C = \\frac{1}{\\omega C}$, which act against each other. The **impedance** is

$$Z = \\sqrt{R^{2} + (X_L - X_C)^{2}},\\qquad I_{\\text{rms}} = \\frac{V_{\\text{rms}}}{Z}.$$

At **resonance**, $X_L = X_C$, which happens at $\\omega_0 = \\frac{1}{\\sqrt{LC}}$, the circuit's own frequency. Then $Z = R$, its least, and the current is greatest, $\\frac{V}{R}$: the source drives the circuit in step with its natural oscillation, like a swing pushed at the right moments.

> **Watch out.** Use $\\omega = 2\\pi f$ in the reactances; and the reactances subtract before squaring, they do not add.`,
    `RLC 串联电路由角频率为 $\\omega$ 的交流电源驱动时，电感和电容对交流电的阻碍作用为**感抗** $X_L = \\omega L$ 和**容抗** $X_C = \\frac{1}{\\omega C}$，两者作用相反。电路的**阻抗**为

$$Z = \\sqrt{R^{2} + (X_L - X_C)^{2}},\\qquad I_{\\text{有效}} = \\frac{U_{\\text{有效}}}{Z}.$$

**谐振**时 $X_L = X_C$，发生在 $\\omega_0 = \\frac{1}{\\sqrt{LC}}$，即电路的固有频率。这时 $Z = R$ 最小，电流最大，为 $\\frac{U}{R}$：电源与电路的固有振荡同步，就像在恰当时刻推秋千。

> **注意。** 计算电抗要用 $\\omega = 2\\pi f$；两个电抗先相减再平方，不是相加。`,
  ),
  generate(rng) {
    const [R, Lm, Cu, V, fHz, what] = rng.cycle(rlcCases);
    const [L, C] = [Lm * 1e-3, Cu * 1e-6];
    const w0 = 1 / Math.sqrt(L * C);
    const f0 = w0 / (2 * Math.PI);
    if (what === "f0")
      return ask(
        t(
          `A series circuit has a $${R}\\ \\Omega$ resistor, a $${Lm}\\ \\mathrm{mH}$ inductor and a $${Cu}\\ \\mu\\mathrm{F}$ capacitor. At what frequency does it resonate?`,
          `串联电路中有 $${R}\\ \\Omega$ 的电阻、$${Lm}\\ \\mathrm{mH}$ 的电感和 $${Cu}\\ \\mu\\mathrm{F}$ 的电容。它的谐振频率是多少？`,
        ),
        f0,
        "Hz",
        [
          slip(
            w0,
            t(
              "That is $\\omega_0$; divide by $2\\pi$ for the frequency in hertz.",
              "那是 $\\omega_0$；除以 $2\\pi$ 得以赫兹为单位的频率。",
            ),
            "rad/s",
          ),
          slip(
            1 / (2 * Math.PI * L * C),
            t("Take the square root: $f_0 = \\frac{1}{2\\pi\\sqrt{LC}}$.", "要开平方：$f_0 = \\frac{1}{2\\pi\\sqrt{LC}}$。"),
          ),
        ],
        t(
          `Resonance is where $X_L = X_C$: $\\omega L = \\frac{1}{\\omega C}$, so $\\omega_0 = \\frac{1}{\\sqrt{LC}}$. The resistance does not affect it.

$$f_0 = \\frac{1}{2\\pi\\sqrt{LC}} = \\frac{1}{2\\pi\\sqrt{${Lm} \\times 10^{-3} \\times ${Cu} \\times 10^{-6}}} \\approx ${sq(f0, "Hz")}.$$

**Check.** At this frequency $X_L = 2\\pi f_0 L \\approx ${s(w0 * L)}\\ \\Omega$ and $X_C = \\frac{1}{2\\pi f_0 C} \\approx ${s(1 / (w0 * C))}\\ \\Omega$ are equal. ✓`,
          `谐振时 $X_L = X_C$：$\\omega L = \\frac{1}{\\omega C}$，所以 $\\omega_0 = \\frac{1}{\\sqrt{LC}}$。电阻不影响谐振频率。

$$f_0 = \\frac{1}{2\\pi\\sqrt{LC}} = \\frac{1}{2\\pi\\sqrt{${Lm} \\times 10^{-3} \\times ${Cu} \\times 10^{-6}}} \\approx ${sq(f0, "Hz")}.$$

**检验。** 在这个频率下，$X_L = 2\\pi f_0 L \\approx ${s(w0 * L)}\\ \\Omega$ 与 $X_C = \\frac{1}{2\\pi f_0 C} \\approx ${s(1 / (w0 * C))}\\ \\Omega$ 相等。✓`,
        ),
      );
    if (what === "I" && fHz === 0) {
      const I = V / R;
      return ask(
        t(
          `A series circuit of a $${R}\\ \\Omega$ resistor, a $${Lm}\\ \\mathrm{mH}$ inductor and a $${Cu}\\ \\mu\\mathrm{F}$ capacitor is driven by a source of $${V}\\ \\mathrm{V}$ rms at its resonant frequency. What is the rms current?`,
          `$${R}\\ \\Omega$ 电阻、$${Lm}\\ \\mathrm{mH}$ 电感和 $${Cu}\\ \\mu\\mathrm{F}$ 电容组成的串联电路，由有效值为 $${V}\\ \\mathrm{V}$ 的电源以谐振频率驱动。电流的有效值是多少？`,
        ),
        I,
        "A",
        [
          slip(
            V / Math.sqrt(R * R + (w0 * L) ** 2 + (1 / (w0 * C)) ** 2),
            t("At resonance $X_L$ and $X_C$ cancel; they are not added.", "谐振时 $X_L$ 与 $X_C$ 相互抵消，不是相加。"),
          ),
          slip(V / (w0 * L), t("At resonance the impedance is just $R$.", "谐振时阻抗就是 $R$。")),
        ],
        t(
          `At resonance $X_L = X_C$, so they cancel: $Z = \\sqrt{R^{2} + 0} = R = ${R}\\ \\Omega$. (Here $f_0 \\approx ${s(f0)}\\ \\mathrm{Hz}$.)

$$I = \\frac{V}{Z} = \\frac{${V}}{${R}} = ${sq(I, "A")}.$$

**Check.** At any other frequency $Z > R$, so this is the greatest current the circuit can carry. ✓`,
          `谐振时 $X_L = X_C$，两者抵消：$Z = \\sqrt{R^{2} + 0} = R = ${R}\\ \\Omega$。（这里 $f_0 \\approx ${s(f0)}\\ \\mathrm{Hz}$。）

$$I = \\frac{U}{Z} = \\frac{${V}}{${R}} = ${sq(I, "A")}.$$

**检验。** 在其他频率下 $Z > R$，所以这是电路中可能的最大电流。✓`,
        ),
      );
    }
    const w = 2 * Math.PI * fHz;
    const XL = w * L;
    const XC = 1 / (w * C);
    const Z = Math.sqrt(R * R + (XL - XC) ** 2);
    const value = what === "Z" ? Z : V / Z;
    return ask(
      t(
        `A series circuit of a $${R}\\ \\Omega$ resistor, a $${Lm}\\ \\mathrm{mH}$ inductor and a $${Cu}\\ \\mu\\mathrm{F}$ capacitor is driven by a source of $${V}\\ \\mathrm{V}$ rms at $${fHz}\\ \\mathrm{Hz}$. What is ${what === "Z" ? "the impedance" : "the rms current"}?`,
        `$${R}\\ \\Omega$ 电阻、$${Lm}\\ \\mathrm{mH}$ 电感和 $${Cu}\\ \\mu\\mathrm{F}$ 电容组成的串联电路，接在有效值 $${V}\\ \\mathrm{V}$、频率 $${fHz}\\ \\mathrm{Hz}$ 的电源上。${what === "Z" ? "阻抗" : "电流的有效值"}是多少？`,
      ),
      value,
      what === "Z" ? "Ω" : "A",
      what === "Z"
        ? [
            slip(
              R + XL + XC,
              t(
                "Combine as $\\sqrt{R^{2} + (X_L - X_C)^{2}}$: the reactances subtract.",
                "按 $\\sqrt{R^{2} + (X_L - X_C)^{2}}$ 合成：两个电抗相减。",
              ),
            ),
            slip(
              Math.sqrt(R * R + (XL + XC) ** 2),
              t("$X_L$ and $X_C$ act against each other: subtract them.", "$X_L$ 与 $X_C$ 作用相反：要相减。"),
            ),
          ]
        : [
            slip(
              V / R,
              t(
                "Away from resonance the reactances do not cancel: divide by $Z$, not $R$.",
                "不在谐振时两个电抗不抵消：要除以 $Z$，不是 $R$。",
              ),
            ),
            slip(V / (R + XL + XC), t("Combine as $\\sqrt{R^{2} + (X_L - X_C)^{2}}$.", "按 $\\sqrt{R^{2} + (X_L - X_C)^{2}}$ 合成。")),
          ],
      t(
        `With $\\omega = 2\\pi \\times ${fHz} \\approx ${s(w)}\\ \\mathrm{rad/s}$: $X_L = \\omega L \\approx ${s(XL)}\\ \\Omega$ and $X_C = \\frac{1}{\\omega C} \\approx ${s(XC)}\\ \\Omega$.

$$Z = \\sqrt{R^{2} + (X_L - X_C)^{2}} = \\sqrt{${R}^{2} + (${s(XL - XC)})^{2}} \\approx ${s(Z)}\\ \\Omega${what === "I" ? `,\\qquad I = \\frac{V}{Z} \\approx ${sq(value, "A")}` : ""}.$$

**Check.** The circuit's resonant frequency is $${s(f0)}\\ \\mathrm{Hz}$; at $${fHz}\\ \\mathrm{Hz}$ it is ${XL > XC ? "above resonance, so the inductor dominates" : "below resonance, so the capacitor dominates"}, and $Z > R$. ✓`,
        `$\\omega = 2\\pi \\times ${fHz} \\approx ${s(w)}\\ \\mathrm{rad/s}$：$X_L = \\omega L \\approx ${s(XL)}\\ \\Omega$，$X_C = \\frac{1}{\\omega C} \\approx ${s(XC)}\\ \\Omega$。

$$Z = \\sqrt{R^{2} + (X_L - X_C)^{2}} = \\sqrt{${R}^{2} + (${s(XL - XC)})^{2}} \\approx ${s(Z)}\\ \\Omega${what === "I" ? `,\\qquad I = \\frac{U}{Z} \\approx ${sq(value, "A")}` : ""}.$$

**检验。** 电路的谐振频率为 $${s(f0)}\\ \\mathrm{Hz}$；在 $${fHz}\\ \\mathrm{Hz}$ 时${XL > XC ? "高于谐振频率，电感起主要作用" : "低于谐振频率，电容起主要作用"}，且 $Z > R$。✓`,
      ),
    );
  },
};

/** lcCircuits teaches LC oscillation, its energy, and series RLC circuits and resonance. */
export const lcCircuits: TopicDef = {
  id: "lc-and-rlc-circuits",
  title: t("LC and RLC Circuits", "LC 与 RLC 电路"),
  summary: t(
    "Find the frequency ω = 1/√(LC) of an LC circuit and the energy exchanged between its capacitor and inductor, and the impedance, current and resonance of a series RLC circuit.",
    "求 LC 电路的频率 ω = 1/√(LC) 以及电容与电感之间的能量转换，并求 RLC 串联电路的阻抗、电流和谐振。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["inductance-and-rl-circuits", "lc-oscillation-and-electromagnetic-waves"],
  encompasses: [],
  intro: t(
    `Turn the dial of a radio and you change a capacitor in an LC circuit, tuning it to one station among thousands. The circuit oscillates at its own frequency, and answers strongly only to signals at that frequency.

A capacitor and an inductor pass energy back and forth like a mass on a spring; add a resistor and a source, and you have resonance.

In this lesson we find the frequencies, energies and currents of LC and RLC circuits.`,
    `转动收音机的旋钮，就是改变 LC 电路中的电容，从成千上万个电台中调到一个。电路以自己的固有频率振荡，只对这个频率的信号有强烈响应。

电容器和电感像弹簧振子一样来回交换能量；再加上电阻和电源，就出现了谐振。

这节课求 LC 和 RLC 电路的频率、能量和电流。`,
  ),
  knowledgePoints: [lcFrequency, lcEnergy, rlcResonance],
};

// ---------------------------------------------------------------- Maxwell's equations

/** DisplacementCase is the displacement current of a capacitor (C in μF, rate in V/s), or of a field (plate area in cm², dE/dt in V/(m·s)). */
type DisplacementCase =
  | { readonly kind: "C"; readonly C: number; readonly rate: number }
  | { readonly kind: "E"; readonly A: number; readonly rate: number }
  | { readonly kind: "rate"; readonly C: number; readonly I: number };

const displacementCases: readonly DisplacementCase[] = [
  { kind: "C", C: 2, rate: 5000 },
  { kind: "E", A: 100, rate: 1e12 },
  { kind: "rate", C: 10, I: 0.5 },
  { kind: "C", C: 0.5, rate: 2e4 },
  { kind: "E", A: 400, rate: 5e11 },
  { kind: "rate", C: 1, I: 0.02 },
  { kind: "C", C: 47, rate: 300 },
  { kind: "E", A: 25, rate: 4e13 },
  { kind: "rate", C: 220, I: 1.5 },
  { kind: "C", C: 100, rate: 60 },
  { kind: "E", A: 50, rate: 2e12 },
  { kind: "rate", C: 4.7, I: 0.1 },
];

const displacementCurrent: KnowledgePointDef = {
  id: "displacement-current",
  title: t("Displacement current", "位移电流"),
  explanation: t(
    `While a capacitor charges, current flows in the wires but no charge crosses the gap. Ampère's law would then give different answers for a surface cut by the wire and one passing between the plates. Maxwell resolved this: a changing electric field counts as a current, the **displacement current**

$$I_d = \\varepsilon_0\\frac{d\\Phi_E}{dt}.$$

Between parallel plates, $\\Phi_E = EA = \\frac{q}{\\varepsilon_0}$, so $I_d = \\frac{dq}{dt}$: exactly the current in the wires. For a capacitor, $q = CV$, so

$$I_d = C\\frac{dV}{dt}.$$

Ampère's law becomes $\\oint \\vec B \\cdot d\\vec l = \\mu_0(I + I_d)$: a changing electric field makes a magnetic field.

> **Watch out.** The displacement current is not a flow of charge; it is the rate of change of the electric flux, times $\\varepsilon_0$.`,
    `电容器充电时，导线中有电流，但没有电荷越过两板之间的间隙。这样，对导线穿过的曲面和从两板之间穿过的曲面，安培环路定理会给出不同的结果。麦克斯韦解决了这个矛盾：变化的电场相当于一种电流，叫**位移电流**

$$I_d = \\varepsilon_0\\frac{d\\Phi_E}{dt}.$$

在平行板之间，$\\Phi_E = EA = \\frac{q}{\\varepsilon_0}$，所以 $I_d = \\frac{dq}{dt}$，正好等于导线中的电流。对电容器，$q = CV$，所以

$$I_d = C\\frac{dV}{dt}.$$

安培环路定理变为 $\\oint \\vec B \\cdot d\\vec l = \\mu_0(I + I_d)$：变化的电场产生磁场。

> **注意。** 位移电流不是电荷的流动；它是电通量的变化率乘以 $\\varepsilon_0$。`,
  ),
  generate(rng) {
    const f = rng.cycle(displacementCases);
    if (f.kind === "E") {
      const A = f.A / 1e4;
      const Id = eps0 * A * f.rate;
      return ask(
        t(
          `Between the plates of a charging capacitor, each of area $${f.A}\\ \\mathrm{cm^{2}}$, the uniform electric field grows at $${show(f.rate, 2)}\\ \\mathrm{V/(m \\cdot s)}$. What is the displacement current?${takeEps.en}`,
          `正在充电的电容器极板面积为 $${f.A}\\ \\mathrm{cm^{2}}$，两板间的匀强电场以 $${show(f.rate, 2)}\\ \\mathrm{V/(m \\cdot s)}$ 增大。位移电流是多少？${takeEps["zh-CN"]}`,
        ),
        Id / 1e-3,
        "mA",
        [
          slip((eps0 * f.A * f.rate) / 1e-3, t("Put the area in square metres.", "面积要化为平方米。")),
          slip(
            (A * f.rate) / 1e-3,
            t(
              "Multiply by $\\varepsilon_0$: $I_d = \\varepsilon_0\\frac{d\\Phi_E}{dt}$.",
              "要乘以 $\\varepsilon_0$：$I_d = \\varepsilon_0\\frac{d\\Phi_E}{dt}$。",
            ),
          ),
        ],
        t(
          `The electric flux is $\\Phi_E = EA$, so $\\frac{d\\Phi_E}{dt} = A\\frac{dE}{dt} = ${s(A)} \\times ${show(f.rate, 2)} \\approx ${s(A * f.rate)}\\ \\mathrm{V \\cdot m/s}$.

$$I_d = \\varepsilon_0\\frac{d\\Phi_E}{dt} = 8.85 \\times 10^{-12} \\times ${s(A * f.rate)} \\approx ${sq(Id, "A")} = ${sq(Id / 1e-3, "mA")}.$$

**Check.** The same current flows in the wires charging the plates, keeping the current continuous across the gap. ✓`,
          `电通量 $\\Phi_E = EA$，所以 $\\frac{d\\Phi_E}{dt} = A\\frac{dE}{dt} = ${s(A)} \\times ${show(f.rate, 2)} \\approx ${s(A * f.rate)}\\ \\mathrm{V \\cdot m/s}$。

$$I_d = \\varepsilon_0\\frac{d\\Phi_E}{dt} = 8.85 \\times 10^{-12} \\times ${s(A * f.rate)} \\approx ${sq(Id, "A")} = ${sq(Id / 1e-3, "mA")}.$$

**检验。** 给极板充电的导线中流过同样大的电流，使电流在间隙两边连续。✓`,
        ),
      );
    }
    if (f.kind === "rate") {
      const rate = f.I / (f.C * 1e-6);
      return ask(
        t(
          `A displacement current of $${f.I}\\ \\mathrm{A}$ flows between the plates of a $${f.C}\\ \\mu\\mathrm{F}$ capacitor. How fast is the voltage across it changing?`,
          `$${f.C}\\ \\mu\\mathrm{F}$ 电容器两板之间的位移电流为 $${f.I}\\ \\mathrm{A}$。它两端的电压变化得多快？`,
        ),
        rate,
        "V/s",
        [
          slip(f.I / f.C, t("Put the capacitance in farads.", "电容要化为法拉。")),
          slip(f.I * f.C * 1e-6, t("$\\frac{dV}{dt} = \\frac{I_d}{C}$: divide.", "$\\frac{dV}{dt} = \\frac{I_d}{C}$：相除。")),
        ],
        t(
          `Between the plates $I_d = \\varepsilon_0\\frac{d\\Phi_E}{dt} = \\frac{dq}{dt} = C\\frac{dV}{dt}$, so

$$\\frac{dV}{dt} = \\frac{I_d}{C} = \\frac{${f.I}}{${f.C} \\times 10^{-6}} \\approx ${sq(rate, "V/s")}.$$

**Check.** $C\\frac{dV}{dt} = ${f.C} \\times 10^{-6} \\times ${s(rate)} \\approx ${f.I}\\ \\mathrm{A}$. ✓`,
          `两板之间 $I_d = \\varepsilon_0\\frac{d\\Phi_E}{dt} = \\frac{dq}{dt} = C\\frac{dV}{dt}$，所以

$$\\frac{dV}{dt} = \\frac{I_d}{C} = \\frac{${f.I}}{${f.C} \\times 10^{-6}} \\approx ${sq(rate, "V/s")}.$$

**检验。** $C\\frac{dV}{dt} = ${f.C} \\times 10^{-6} \\times ${s(rate)} \\approx ${f.I}\\ \\mathrm{A}$。✓`,
        ),
      );
    }
    const Id = f.C * 1e-6 * f.rate;
    return ask(
      t(
        `The voltage across a $${f.C}\\ \\mu\\mathrm{F}$ capacitor is rising at $${f.rate}\\ \\mathrm{V/s}$. What is the displacement current between its plates?`,
        `$${f.C}\\ \\mu\\mathrm{F}$ 电容器两端的电压以 $${f.rate}\\ \\mathrm{V/s}$ 升高。两板之间的位移电流是多少？`,
      ),
      Id / 1e-3,
      "mA",
      [
        slip((f.C * f.rate) / 1e-3, t("Put the capacitance in farads.", "电容要化为法拉。")),
        slip(
          0,
          t(
            "No charge crosses the gap, but the changing field there is a displacement current.",
            "没有电荷越过间隙，但那里变化的电场就是位移电流。",
          ),
        ),
      ],
      t(
        `Between the plates $\\Phi_E = \\frac{q}{\\varepsilon_0}$, so $I_d = \\varepsilon_0\\frac{d\\Phi_E}{dt} = \\frac{dq}{dt} = C\\frac{dV}{dt}$.

$$I_d = ${f.C} \\times 10^{-6} \\times ${f.rate} \\approx ${sq(Id, "A")} = ${sq(Id / 1e-3, "mA")}.$$

**Check.** It equals the charging current in the wires: the current is continuous through the capacitor. ✓`,
        `两板之间 $\\Phi_E = \\frac{q}{\\varepsilon_0}$，所以 $I_d = \\varepsilon_0\\frac{d\\Phi_E}{dt} = \\frac{dq}{dt} = C\\frac{dV}{dt}$。

$$I_d = ${f.C} \\times 10^{-6} \\times ${f.rate} \\approx ${sq(Id, "A")} = ${sq(Id / 1e-3, "mA")}.$$

**检验。** 它等于导线中的充电电流：电流穿过电容器保持连续。✓`,
      ),
    );
  },
};

/** platesFieldCases are the plates' radius in cm, the charging current in A, and the distance from the axis in cm. */
const platesFieldCases: readonly (readonly [number, number, number])[] = [
  [5, 2, 2],
  [5, 2, 10],
  [10, 1, 5],
  [4, 3, 4],
  [8, 0.5, 16],
  [6, 4, 3],
  [10, 5, 20],
  [3, 1.5, 1],
  [12, 2.5, 6],
  [5, 0.8, 8],
  [7, 6, 7],
  [20, 10, 30],
];

const fieldBetweenPlates: KnowledgePointDef = {
  id: "magnetic-field-between-charging-plates",
  title: t("The magnetic field between charging plates", "充电极板之间的磁场"),
  explanation: t(
    `Between the circular plates of a charging capacitor, radius $R$, the displacement current $I_d$ equals the charging current $I$ and is spread evenly over the plates. Ampère–Maxwell's law, $\\oint \\vec B \\cdot d\\vec l = \\mu_0 I_d$, on a circle of radius $r$ about the axis gives a magnetic field circling the axis:

- **inside**, $r < R$: the circle encloses $I\\frac{r^{2}}{R^{2}}$, so $B = \\frac{\\mu_0 Ir}{2\\pi R^{2}}$;
- **outside**, $r > R$: it encloses all of $I$, so $B = \\frac{\\mu_0 I}{2\\pi r}$, as around the wire itself.

The pattern is the same as inside and outside a thick wire, though here no charge moves: the field comes from the changing electric field alone.

> **Watch out.** Inside the plates only the fraction $\\frac{r^{2}}{R^{2}}$ of the displacement current is enclosed.`,
    `半径为 $R$ 的圆形极板电容器充电时，两板之间的位移电流 $I_d$ 等于充电电流 $I$，并均匀分布在极板面积上。对以轴线为中心、半径为 $r$ 的圆应用安培–麦克斯韦定律 $\\oint \\vec B \\cdot d\\vec l = \\mu_0 I_d$，得到环绕轴线的磁场：

- **极板范围内** $r < R$：圆包围 $I\\frac{r^{2}}{R^{2}}$，所以 $B = \\frac{\\mu_0 Ir}{2\\pi R^{2}}$；
- **极板范围外** $r > R$：包围全部 $I$，所以 $B = \\frac{\\mu_0 I}{2\\pi r}$，与导线周围一样。

这与粗导线内外的磁场分布相同，但这里没有电荷移动：磁场完全来自变化的电场。

> **注意。** 在极板范围内，只包围了 $\\frac{r^{2}}{R^{2}}$ 的位移电流。`,
  ),
  generate(rng) {
    const [Rcm, I, rcm] = rng.cycle(platesFieldCases);
    const [R, r] = [Rcm / 100, rcm / 100];
    const inside = r <= R;
    const B = inside ? (2e-7 * I * r) / (R * R) : (2e-7 * I) / r;
    return ask(
      t(
        `A capacitor with circular plates of radius $${Rcm}\\ \\mathrm{cm}$ is being charged by a current of $${I}\\ \\mathrm{A}$. What is the magnetic field between the plates, $${rcm}\\ \\mathrm{cm}$ from their common axis?${takeMu.en}`,
        `圆形极板半径为 $${Rcm}\\ \\mathrm{cm}$ 的电容器以 $${I}\\ \\mathrm{A}$ 的电流充电。两板之间距中心轴 $${rcm}\\ \\mathrm{cm}$ 处的磁感应强度是多少？${takeMu["zh-CN"]}`,
      ),
      B / 1e-6,
      "µT",
      [
        ...(inside
          ? [
              slip(
                (2e-7 * I) / r / 1e-6,
                t(
                  "Inside the plates only $\\frac{r^{2}}{R^{2}}$ of the displacement current is enclosed.",
                  "在极板范围内只包围 $\\frac{r^{2}}{R^{2}}$ 的位移电流。",
                ),
              ),
            ]
          : [
              slip(
                (2e-7 * I * r) / (R * R) / 1e-6,
                t("Outside the plates all the displacement current is enclosed.", "在极板范围外包围全部位移电流。"),
              ),
            ]),
        slip(
          0,
          t(
            "No charge crosses the gap, but the changing electric field makes a magnetic field.",
            "没有电荷越过间隙，但变化的电场产生磁场。",
          ),
        ),
      ],
      t(
        `The displacement current between the plates equals the charging current, $${I}\\ \\mathrm{A}$, spread over the plates. A circle of radius $r = ${r}\\ \\mathrm{m}$ encloses ${inside ? `$I\\frac{r^{2}}{R^{2}} \\approx ${s((I * r * r) / (R * R))}\\ \\mathrm{A}$ of it` : "all of it"}, and $B \\cdot 2\\pi r = \\mu_0 I_{d,\\text{enc}}$.

$$B = ${inside ? "\\frac{\\mu_0 Ir}{2\\pi R^{2}}" : "\\frac{\\mu_0 I}{2\\pi r}"} \\approx ${sq(B, "T")} = ${sq(B / 1e-6, "µT")}.$$

**Check.** The field is greatest at the plates' edge, $\\frac{\\mu_0 I}{2\\pi R} \\approx ${sq((2e-7 * I) / R / 1e-6, "µT")}$; this is no more. ✓`,
        `两板间的位移电流等于充电电流 $${I}\\ \\mathrm{A}$，均匀分布在极板面积上。半径 $r = ${r}\\ \\mathrm{m}$ 的圆包围${inside ? `其中的 $I\\frac{r^{2}}{R^{2}} \\approx ${s((I * r * r) / (R * R))}\\ \\mathrm{A}$` : "全部位移电流"}，且 $B \\cdot 2\\pi r = \\mu_0 I_{d,\\text{内}}$。

$$B = ${inside ? "\\frac{\\mu_0 Ir}{2\\pi R^{2}}" : "\\frac{\\mu_0 I}{2\\pi r}"} \\approx ${sq(B, "T")} = ${sq(B / 1e-6, "µT")}.$$

**检验。** 磁场在极板边缘最大，为 $\\frac{\\mu_0 I}{2\\pi R} \\approx ${sq((2e-7 * I) / R / 1e-6, "µT")}$；这个结果不超过它。✓`,
      ),
    );
  },
};

const maxwellFacts: readonly Fact[] = [
  fact(
    [
      "Which of Maxwell's equations says that magnetic field lines never begin or end?",
      "麦克斯韦方程组中哪一个表明磁感线既无起点也无终点？",
    ],
    ["Gauss's law for magnetism, $\\oint \\vec B \\cdot d\\vec A = 0$", "磁场的高斯定理 $\\oint \\vec B \\cdot d\\vec A = 0$"],
    [
      [
        "Gauss's law, $\\oint \\vec E \\cdot d\\vec A = \\frac{Q}{\\varepsilon_0}$",
        "高斯定理 $\\oint \\vec E \\cdot d\\vec A = \\frac{Q}{\\varepsilon_0}$",
      ],
      ["Faraday's law", "法拉第定律"],
      ["The Ampère–Maxwell law", "安培–麦克斯韦定律"],
    ],
    [
      "The net magnetic flux out of any closed surface is zero: there are no magnetic charges, no monopoles.",
      "穿出任何闭合曲面的净磁通量为零：不存在磁荷，即磁单极子。",
    ],
  ),
  fact(
    [
      "Which of Maxwell's equations says a changing magnetic field makes an electric field?",
      "麦克斯韦方程组中哪一个表明变化的磁场产生电场？",
    ],
    [
      "Faraday's law, $\\oint \\vec E \\cdot d\\vec l = -\\frac{d\\Phi_B}{dt}$",
      "法拉第定律 $\\oint \\vec E \\cdot d\\vec l = -\\frac{d\\Phi_B}{dt}$",
    ],
    [
      ["Gauss's law for magnetism", "磁场的高斯定理"],
      ["Gauss's law for electricity", "电场的高斯定理"],
      ["Coulomb's law", "库仑定律"],
    ],
    [
      "Faraday's law links the circulation of $\\vec E$ to the rate of change of magnetic flux; it is the law of induction.",
      "法拉第定律把 $\\vec E$ 的环流与磁通量的变化率联系起来；它就是电磁感应定律。",
    ],
  ),
  fact(
    ["What term did Maxwell add to Ampère's law?", "麦克斯韦在安培环路定理中加上了哪一项？"],
    ["The displacement current, $\\varepsilon_0\\frac{d\\Phi_E}{dt}$", "位移电流 $\\varepsilon_0\\frac{d\\Phi_E}{dt}$"],
    [
      ["The rate of change of magnetic flux", "磁通量的变化率"],
      ["The charge enclosed", "包围的电荷"],
      ["The resistance of the loop", "回路的电阻"],
    ],
    [
      "Without it, Ampère's law fails between the plates of a charging capacitor; with it, a changing electric field makes a magnetic field.",
      "没有这一项，安培环路定理在充电电容器两板之间就不成立；加上它，变化的电场就产生磁场。",
    ],
  ),
  fact(
    ["What did Maxwell's equations predict that had never been observed?", "麦克斯韦方程组预言了什么此前从未观察到的现象？"],
    ["Electromagnetic waves travelling at the speed of light", "以光速传播的电磁波"],
    [
      ["Magnetic monopoles", "磁单极子"],
      ["The electron", "电子"],
      ["Superconductivity", "超导"],
    ],
    [
      "A changing $\\vec E$ makes $\\vec B$ and a changing $\\vec B$ makes $\\vec E$, so the fields can sustain each other as a wave; Hertz made them in 1887.",
      "变化的 $\\vec E$ 产生 $\\vec B$，变化的 $\\vec B$ 产生 $\\vec E$，两者可以相互维持而形成波；赫兹在 1887 年产生了电磁波。",
    ],
  ),
  fact(
    ["From Maxwell's equations, the speed of electromagnetic waves in a vacuum is…", "由麦克斯韦方程组，电磁波在真空中的速度为…"],
    ["$\\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}}$", "$\\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}}$"],
    [
      ["$\\sqrt{\\mu_0\\varepsilon_0}$", "$\\sqrt{\\mu_0\\varepsilon_0}$"],
      ["$\\frac{\\mu_0}{\\varepsilon_0}$", "$\\frac{\\mu_0}{\\varepsilon_0}$"],
      ["$\\mu_0\\varepsilon_0$", "$\\mu_0\\varepsilon_0$"],
    ],
    [
      "$\\frac{1}{\\sqrt{4\\pi \\times 10^{-7} \\times 8.85 \\times 10^{-12}}} \\approx 3.0 \\times 10^{8}\\ \\mathrm{m/s}$: the speed of light, which showed light is an electromagnetic wave.",
      "$\\frac{1}{\\sqrt{4\\pi \\times 10^{-7} \\times 8.85 \\times 10^{-12}}} \\approx 3.0 \\times 10^{8}\\ \\mathrm{m/s}$，正是光速，表明光是电磁波。",
    ],
  ),
  fact(
    ["Which of Maxwell's equations generalizes Coulomb's law?", "麦克斯韦方程组中哪一个是库仑定律的推广？"],
    [
      "Gauss's law, $\\oint \\vec E \\cdot d\\vec A = \\frac{Q_{\\text{enc}}}{\\varepsilon_0}$",
      "高斯定理 $\\oint \\vec E \\cdot d\\vec A = \\frac{Q_{\\text{内}}}{\\varepsilon_0}$",
    ],
    [
      ["Faraday's law", "法拉第定律"],
      ["Gauss's law for magnetism", "磁场的高斯定理"],
      ["The Ampère–Maxwell law", "安培–麦克斯韦定律"],
    ],
    [
      "Applied to a sphere around a point charge, Gauss's law gives $E = \\frac{Q}{4\\pi\\varepsilon_0 r^{2}}$, Coulomb's law.",
      "对点电荷周围的球面应用高斯定理，得 $E = \\frac{Q}{4\\pi\\varepsilon_0 r^{2}}$，即库仑定律。",
    ],
  ),
  fact(
    [
      "In an electromagnetic wave, how are $\\vec E$, $\\vec B$ and the direction of travel arranged?",
      "电磁波中，$\\vec E$、$\\vec B$ 与传播方向怎样排列？",
    ],
    ["All three are mutually perpendicular", "三者两两垂直"],
    [
      ["$\\vec E$ and $\\vec B$ are parallel, both across the direction of travel", "$\\vec E$ 与 $\\vec B$ 平行，都垂直于传播方向"],
      ["$\\vec E$ lies along the direction of travel", "$\\vec E$ 沿传播方向"],
      ["$\\vec B$ lies along the direction of travel", "$\\vec B$ 沿传播方向"],
    ],
    [
      "Electromagnetic waves are transverse; the wave travels along $\\vec E \\times \\vec B$.",
      "电磁波是横波；波沿 $\\vec E \\times \\vec B$ 的方向传播。",
    ],
  ),
  fact(
    ["What can produce a magnetic field, according to the Ampère–Maxwell law?", "根据安培–麦克斯韦定律，什么能产生磁场？"],
    ["Both currents and changing electric fields", "电流和变化的电场都能"],
    [
      ["Only currents", "只有电流"],
      ["Only changing electric fields", "只有变化的电场"],
      ["Only magnets", "只有磁体"],
    ],
    [
      "$\\oint \\vec B \\cdot d\\vec l = \\mu_0 I + \\mu_0\\varepsilon_0\\frac{d\\Phi_E}{dt}$: conduction current and displacement current both count.",
      "$\\oint \\vec B \\cdot d\\vec l = \\mu_0 I + \\mu_0\\varepsilon_0\\frac{d\\Phi_E}{dt}$：传导电流和位移电流都起作用。",
    ],
  ),
  fact(
    ["How many of Maxwell's four equations involve the rate of change of a flux?", "麦克斯韦的四个方程中，有几个含有通量的变化率？"],
    ["Two: Faraday's law and the Ampère–Maxwell law", "两个：法拉第定律和安培–麦克斯韦定律"],
    [
      ["None", "没有"],
      ["One: Faraday's law", "一个：法拉第定律"],
      ["All four", "全部四个"],
    ],
    [
      "The two Gauss's laws are about the flux through closed surfaces at an instant; the other two link each field's circulation to the other's changing flux.",
      "两个高斯定理说的是某一时刻穿过闭合曲面的通量；另两个把一种场的环流与另一种场通量的变化联系起来。",
    ],
  ),
  fact(
    [
      "Between the plates of a capacitor being charged, what is the displacement current equal to?",
      "正在充电的电容器两板之间，位移电流等于什么？",
    ],
    ["The current in the wires leading to the plates", "通向极板的导线中的电流"],
    [
      ["Zero, since no charge crosses the gap", "零，因为没有电荷越过间隙"],
      ["The charge on the plates", "极板上的电荷量"],
      ["The voltage divided by the capacitance", "电压除以电容"],
    ],
    [
      "$I_d = \\varepsilon_0\\frac{d\\Phi_E}{dt} = \\frac{dq}{dt}$, the rate at which charge arrives on the plates: the current is continuous.",
      "$I_d = \\varepsilon_0\\frac{d\\Phi_E}{dt} = \\frac{dq}{dt}$，即电荷到达极板的速率：电流是连续的。",
    ],
  ),
];

const fourEquations: KnowledgePointDef = {
  id: "maxwells-four-equations",
  title: t("Maxwell's four equations", "麦克斯韦方程组"),
  explanation: t(
    `All of electricity and magnetism rests on four equations:

| law | equation | says |
| :--- | :--- | :--- |
| Gauss | $\\oint \\vec E \\cdot d\\vec A = \\frac{Q_{\\text{enc}}}{\\varepsilon_0}$ | charges are sources of $\\vec E$ |
| Gauss, magnetism | $\\oint \\vec B \\cdot d\\vec A = 0$ | there are no magnetic charges |
| Faraday | $\\oint \\vec E \\cdot d\\vec l = -\\frac{d\\Phi_B}{dt}$ | a changing $\\vec B$ makes $\\vec E$ |
| Ampère–Maxwell | $\\oint \\vec B \\cdot d\\vec l = \\mu_0 I + \\mu_0\\varepsilon_0\\frac{d\\Phi_E}{dt}$ | currents and a changing $\\vec E$ make $\\vec B$ |

Together they predict waves of $\\vec E$ and $\\vec B$, each sustaining the other, travelling at $c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$: light.

> **Watch out.** The two Gauss's laws use **closed surfaces**; Faraday's and Ampère–Maxwell's use **closed loops** and the flux through a surface bounded by them.`,
    `全部电磁学建立在四个方程之上：

| 定律 | 方程 | 含义 |
| :--- | :--- | :--- |
| 高斯定理 | $\\oint \\vec E \\cdot d\\vec A = \\frac{Q_{\\text{内}}}{\\varepsilon_0}$ | 电荷是 $\\vec E$ 的源 |
| 磁场的高斯定理 | $\\oint \\vec B \\cdot d\\vec A = 0$ | 不存在磁荷 |
| 法拉第定律 | $\\oint \\vec E \\cdot d\\vec l = -\\frac{d\\Phi_B}{dt}$ | 变化的 $\\vec B$ 产生 $\\vec E$ |
| 安培–麦克斯韦定律 | $\\oint \\vec B \\cdot d\\vec l = \\mu_0 I + \\mu_0\\varepsilon_0\\frac{d\\Phi_E}{dt}$ | 电流和变化的 $\\vec E$ 产生 $\\vec B$ |

它们共同预言了 $\\vec E$ 与 $\\vec B$ 相互维持的波，以 $c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$ 传播：这就是光。

> **注意。** 两个高斯定理用的是**闭合曲面**；法拉第定律和安培–麦克斯韦定律用的是**闭合回路**，以及以回路为边界的曲面的通量。`,
  ),
  generate(rng) {
    return factProblem(
      rng,
      rng.cycle(maxwellFacts),
      t(
        "Maxwell's four equations: two Gauss's laws, Faraday's law and the Ampère–Maxwell law.",
        "麦克斯韦方程组：两个高斯定理、法拉第定律和安培–麦克斯韦定律。",
      ),
    );
  },
};

/** maxwellsEquations teaches the displacement current, the field it makes, and Maxwell's four equations. */
export const maxwellsEquations: TopicDef = {
  id: "maxwells-equations",
  title: t("Maxwell's Equations", "麦克斯韦方程组"),
  summary: t(
    "Calculate displacement currents, I_d = ε₀ dΦ_E/dt, and the magnetic field between charging plates, and know what each of Maxwell's four equations says.",
    "计算位移电流 I_d = ε₀ dΦ_E/dt 和充电极板之间的磁场，并了解麦克斯韦四个方程各自的含义。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["faradays-law-with-calculus", "capacitance-of-capacitors"],
  encompasses: [],
  intro: t(
    `In 1865 James Clerk Maxwell gathered all of electricity and magnetism into four equations, adding one term no experiment had yet demanded. That term, the displacement current, let changing electric and magnetic fields keep each other going, and out of the equations came waves travelling at the speed of light.

Light, radio and X-rays turned out to be one thing.

In this lesson we calculate displacement currents and learn what each of Maxwell's equations says.`,
    `1865 年，麦克斯韦把全部电磁学归结为四个方程，并加上了一项当时还没有实验要求的项。这一项叫位移电流，它使变化的电场和磁场能相互维持，于是从方程中得出了以光速传播的波。

光、无线电波和 X 射线原来是同一种东西。

这节课计算位移电流，并了解麦克斯韦方程组每个方程的含义。`,
  ),
  knowledgePoints: [displacementCurrent, fieldBetweenPlates, fourEquations],
};

// ---------------------------------------------------------------- energy and momentum of EM waves

/** IntensityCase is the intensity of a wave of amplitude E₀ in V/m, the amplitude from an intensity in W/m², B₀ from E₀, or the intensity at r m from a source of power P in W. */
type IntensityCase =
  | { readonly kind: "I"; readonly E0: number }
  | { readonly kind: "E0"; readonly I: number }
  | { readonly kind: "B0"; readonly E0: number }
  | { readonly kind: "source"; readonly P: number; readonly r: number };

const intensityCases: readonly IntensityCase[] = [
  { kind: "I", E0: 100 },
  { kind: "E0", I: 1000 },
  { kind: "source", P: 100, r: 2 },
  { kind: "B0", E0: 300 },
  { kind: "I", E0: 1000 },
  { kind: "E0", I: 1360 },
  { kind: "source", P: 50000, r: 1000 },
  { kind: "B0", E0: 60 },
  { kind: "I", E0: 20 },
  { kind: "E0", I: 0.5 },
  { kind: "source", P: 3.8e26, r: 1.5e11 },
  { kind: "B0", E0: 900 },
];

const waveIntensity: KnowledgePointDef = {
  id: "intensity-of-an-em-wave",
  title: t("The intensity of an electromagnetic wave", "电磁波的强度"),
  explanation: t(
    `In an electromagnetic wave the fields $E = E_0\\sin(kx - \\omega t)$ and $B = B_0\\sin(kx - \\omega t)$ rise and fall together, with

$$E_0 = cB_0.$$

The electric and magnetic energy densities are equal, $\\frac{1}{2}\\varepsilon_0E^{2} = \\frac{B^{2}}{2\\mu_0}$, and the energy flows at speed $c$. Averaging $\\sin^{2}$ to $\\frac{1}{2}$, the **intensity**, the power through each square metre, is

$$I = \\frac{1}{2}c\\varepsilon_0E_0^{2} = \\frac{E_0B_0}{2\\mu_0}.$$

A source radiating power $P$ equally in all directions spreads it over a sphere: $I = \\frac{P}{4\\pi r^{2}}$.

> **Watch out.** The intensity goes as the **square** of the amplitude, and the half comes from averaging over a cycle.`,
    `电磁波中，电场 $E = E_0\\sin(kx - \\omega t)$ 与磁场 $B = B_0\\sin(kx - \\omega t)$ 同步变化，且

$$E_0 = cB_0.$$

电场和磁场的能量密度相等，$\\frac{1}{2}\\varepsilon_0E^{2} = \\frac{B^{2}}{2\\mu_0}$，能量以速度 $c$ 传播。$\\sin^{2}$ 的平均值为 $\\frac{1}{2}$，所以**强度**（每平方米通过的功率）为

$$I = \\frac{1}{2}c\\varepsilon_0E_0^{2} = \\frac{E_0B_0}{2\\mu_0}.$$

向各个方向均匀辐射功率 $P$ 的波源，功率分布在球面上：$I = \\frac{P}{4\\pi r^{2}}$。

> **注意。** 强度与振幅的**平方**成正比；因子二分之一来自对一个周期取平均。`,
  ),
  generate(rng) {
    const f = rng.cycle(intensityCases);
    if (f.kind === "I") {
      const I = 0.5 * c * eps0 * f.E0 * f.E0;
      return ask(
        t(
          `An electromagnetic wave in a vacuum has an electric field amplitude of $${f.E0}\\ \\mathrm{V/m}$. What is its intensity?${takeEps.en}`,
          `真空中电磁波的电场振幅为 $${f.E0}\\ \\mathrm{V/m}$。它的强度是多少？${takeEps["zh-CN"]}`,
        ),
        I,
        "W/m^2",
        [
          slip(
            c * eps0 * f.E0 * f.E0,
            t(
              "Averaging over a cycle gives a half: $I = \\frac{1}{2}c\\varepsilon_0E_0^{2}$.",
              "对一个周期取平均得因子二分之一：$I = \\frac{1}{2}c\\varepsilon_0E_0^{2}$。",
            ),
          ),
          slip(0.5 * c * eps0 * f.E0, t("Square the amplitude.", "振幅要平方。")),
        ],
        t(
          `The average power per square metre is

$$I = \\frac{1}{2}c\\varepsilon_0E_0^{2} = \\frac{1}{2} \\times 3.0 \\times 10^{8} \\times 8.85 \\times 10^{-12} \\times ${f.E0}^{2} \\approx ${sq(I, "W/m^2")}.$$

**Check.** Doubling the field amplitude would give four times the intensity. ✓`,
          `每平方米的平均功率为

$$I = \\frac{1}{2}c\\varepsilon_0E_0^{2} = \\frac{1}{2} \\times 3.0 \\times 10^{8} \\times 8.85 \\times 10^{-12} \\times ${f.E0}^{2} \\approx ${sq(I, "W/m^2")}.$$

**检验。** 电场振幅加倍，强度变为四倍。✓`,
        ),
      );
    }
    if (f.kind === "E0") {
      const E0 = Math.sqrt((2 * f.I) / (c * eps0));
      return ask(
        t(
          `Radiation of intensity $${f.I}\\ \\mathrm{W/m^{2}}$ falls on a surface. What is the amplitude of its electric field?${takeEps.en}`,
          `强度为 $${f.I}\\ \\mathrm{W/m^{2}}$ 的辐射照到一个表面上。它的电场振幅是多少？${takeEps["zh-CN"]}`,
        ),
        E0,
        "V/m",
        [
          slip(
            Math.sqrt(f.I / (c * eps0)),
            t(
              "$I = \\frac{1}{2}c\\varepsilon_0E_0^{2}$, so $E_0^{2} = \\frac{2I}{c\\varepsilon_0}$.",
              "$I = \\frac{1}{2}c\\varepsilon_0E_0^{2}$，所以 $E_0^{2} = \\frac{2I}{c\\varepsilon_0}$。",
            ),
          ),
          slip((2 * f.I) / (c * eps0), t("Take the square root.", "要开平方。")),
        ],
        t(
          `From $I = \\frac{1}{2}c\\varepsilon_0E_0^{2}$:

$$E_0 = \\sqrt{\\frac{2I}{c\\varepsilon_0}} = \\sqrt{\\frac{2 \\times ${f.I}}{3.0 \\times 10^{8} \\times 8.85 \\times 10^{-12}}} \\approx ${sq(E0, "V/m")}.$$

**Check.** The magnetic amplitude is $B_0 = \\frac{E_0}{c} \\approx ${sq(E0 / c / 1e-6, "µT")}$, tiny beside the Earth's field. ✓`,
          `由 $I = \\frac{1}{2}c\\varepsilon_0E_0^{2}$ 得

$$E_0 = \\sqrt{\\frac{2I}{c\\varepsilon_0}} = \\sqrt{\\frac{2 \\times ${f.I}}{3.0 \\times 10^{8} \\times 8.85 \\times 10^{-12}}} \\approx ${sq(E0, "V/m")}.$$

**检验。** 磁场振幅 $B_0 = \\frac{E_0}{c} \\approx ${sq(E0 / c / 1e-6, "µT")}$，与地磁场相比很小。✓`,
        ),
      );
    }
    if (f.kind === "B0") {
      const B0 = f.E0 / c;
      return ask(
        t(
          `An electromagnetic wave in a vacuum has an electric field amplitude of $${f.E0}\\ \\mathrm{V/m}$. What is the amplitude of its magnetic field?`,
          `真空中电磁波的电场振幅为 $${f.E0}\\ \\mathrm{V/m}$。它的磁场振幅是多少？`,
        ),
        B0 / 1e-6,
        "µT",
        [
          slip((f.E0 * c) / 1e-6, t("$B_0 = \\frac{E_0}{c}$: divide.", "$B_0 = \\frac{E_0}{c}$：相除。")),
          slip(Math.sqrt(f.E0) / c / 1e-6, t("$E_0 = cB_0$ is a plain proportion.", "$E_0 = cB_0$ 是简单的正比关系。")),
        ],
        t(
          `In an electromagnetic wave the fields keep the ratio $\\frac{E}{B} = c$ at every instant, so

$$B_0 = \\frac{E_0}{c} = \\frac{${f.E0}}{3.0 \\times 10^{8}} \\approx ${sq(B0, "T")} = ${sq(B0 / 1e-6, "µT")}.$$

**Check.** The energy densities then match: $\\frac{1}{2}\\varepsilon_0E_0^{2} = \\frac{B_0^{2}}{2\\mu_0}$, since $c^{2} = \\frac{1}{\\mu_0\\varepsilon_0}$. ✓`,
          `电磁波中电场与磁场每一时刻都保持 $\\frac{E}{B} = c$，所以

$$B_0 = \\frac{E_0}{c} = \\frac{${f.E0}}{3.0 \\times 10^{8}} \\approx ${sq(B0, "T")} = ${sq(B0 / 1e-6, "µT")}.$$

**检验。** 这时两种能量密度相等：$\\frac{1}{2}\\varepsilon_0E_0^{2} = \\frac{B_0^{2}}{2\\mu_0}$，因为 $c^{2} = \\frac{1}{\\mu_0\\varepsilon_0}$。✓`,
        ),
      );
    }
    const I = f.P / (4 * Math.PI * f.r * f.r);
    const sun = f.P > 1e20;
    return ask(
      t(
        sun
          ? "The Sun radiates $3.8 \\times 10^{26}\\ \\mathrm{W}$. What is the intensity of sunlight at the Earth, $1.5 \\times 10^{11}\\ \\mathrm{m}$ away?"
          : `A source radiates $${show(f.P, 3)}\\ \\mathrm{W}$ of electromagnetic waves equally in all directions. What is the intensity $${f.r}\\ \\mathrm{m}$ away?`,
        sun
          ? "太阳的辐射功率为 $3.8 \\times 10^{26}\\ \\mathrm{W}$。在距太阳 $1.5 \\times 10^{11}\\ \\mathrm{m}$ 的地球处，阳光的强度是多少？"
          : `一个波源向各个方向均匀辐射 $${show(f.P, 3)}\\ \\mathrm{W}$ 的电磁波。距它 $${f.r}\\ \\mathrm{m}$ 处的强度是多少？`,
      ),
      I,
      "W/m^2",
      [
        slip(
          f.P / (4 * Math.PI * f.r),
          t(
            "The power spreads over a sphere, area $4\\pi r^{2}$: square the distance.",
            "功率分布在面积为 $4\\pi r^{2}$ 的球面上：距离要平方。",
          ),
        ),
        slip(f.P / (Math.PI * f.r * f.r), t("A sphere's area is $4\\pi r^{2}$.", "球面积是 $4\\pi r^{2}$。")),
      ],
      t(
        `The power spreads evenly over a sphere of radius $r$, of area $4\\pi r^{2}$:

$$I = \\frac{P}{4\\pi r^{2}} = \\frac{${show(f.P, 3)}}{4\\pi \\times (${show(f.r, 3)})^{2}} \\approx ${sq(I, "W/m^2")}.$$

**Check.** ${sun ? "This is the solar constant, about $1.36\\ \\mathrm{kW/m^{2}}$ above the atmosphere." : "Twice as far away the intensity would be a quarter as much."} ✓`,
        `功率均匀分布在半径为 $r$、面积为 $4\\pi r^{2}$ 的球面上：

$$I = \\frac{P}{4\\pi r^{2}} = \\frac{${show(f.P, 3)}}{4\\pi \\times (${show(f.r, 3)})^{2}} \\approx ${sq(I, "W/m^2")}.$$

**检验。** ${sun ? "这就是太阳常数，大气层外约为 $1.36\\ \\mathrm{kW/m^{2}}$。" : "距离加倍，强度变为四分之一。"}✓`,
      ),
    );
  },
};

/** pressureCases are the intensity in W/m², whether the surface absorbs or reflects, and an area in m² for a force (0 for the pressure). */
const pressureCases: readonly (readonly [number, boolean, number])[] = [
  [1360, true, 0],
  [1360, false, 0],
  [1000, true, 2],
  [500, false, 10],
  [1.0e6, true, 0],
  [1360, false, 1000],
  [3000, true, 0.5],
  [800, false, 0],
  [1.2e9, true, 1e-6],
  [100, false, 50],
  [5.0e4, true, 0],
  [1360, true, 4000],
];

const radiationPressure: KnowledgePointDef = {
  id: "radiation-pressure",
  title: t("Radiation pressure", "辐射压强"),
  explanation: t(
    `Electromagnetic waves carry **momentum** as well as energy: energy $U$ comes with momentum $p = \\frac{U}{c}$. A beam hitting a surface pushes on it, with a **radiation pressure**

- **absorbed** completely: $P_{\\text{rad}} = \\frac{I}{c}$;
- **reflected** straight back: $P_{\\text{rad}} = \\frac{2I}{c}$, since the momentum reverses.

The force on an area $A$ facing the beam is $F = P_{\\text{rad}}A$. Sunlight at the Earth, $1.36\\ \\mathrm{kW/m^{2}}$, gives only about $5 \\times 10^{-6}\\ \\mathrm{Pa}$, yet it is enough to steer spacecraft and push comets' tails away from the Sun.

> **Watch out.** A mirror gets **twice** the push of a black surface: reflecting reverses the light's momentum.`,
    `电磁波不仅携带能量，还携带**动量**：能量 $U$ 伴随动量 $p = \\frac{U}{c}$。光束照到表面上会推它，产生**辐射压强**

- 完全**吸收**：$P_{\\text{辐}} = \\frac{I}{c}$；
- 垂直**反射**回去：$P_{\\text{辐}} = \\frac{2I}{c}$，因为动量反向。

垂直于光束、面积为 $A$ 的表面受力 $F = P_{\\text{辐}}A$。地球处的阳光 $1.36\\ \\mathrm{kW/m^{2}}$ 只产生约 $5 \\times 10^{-6}\\ \\mathrm{Pa}$ 的压强，却足以调整航天器的姿态，并把彗尾推向背离太阳的方向。

> **注意。** 镜面受到的推力是黑色表面的**两倍**：反射使光的动量反向。`,
  ),
  generate(rng) {
    const [I, absorbed, A] = rng.cycle(pressureCases);
    const P = (absorbed ? 1 : 2) * (I / c);
    const surface = absorbed
      ? t("a perfectly absorbing (black) surface", "完全吸收（黑色）的表面")
      : t("a perfectly reflecting mirror", "完全反射的镜面");
    const wrong = slip(
      A === 0 ? (absorbed ? 2 : 1) * (I / c) : (absorbed ? 2 : 1) * (I / c) * A,
      absorbed
        ? t("An absorbing surface takes the momentum once: $\\frac{I}{c}$.", "吸收表面只接受一次动量：$\\frac{I}{c}$。")
        : t("Reflection reverses the momentum, doubling the push: $\\frac{2I}{c}$.", "反射使动量反向，推力加倍：$\\frac{2I}{c}$。"),
    );
    if (A === 0)
      return ask(
        t(
          `Light of intensity $${show(I, 3)}\\ \\mathrm{W/m^{2}}$ falls straight onto ${surface.en}. What is the radiation pressure?`,
          `强度为 $${show(I, 3)}\\ \\mathrm{W/m^{2}}$ 的光垂直照到${surface["zh-CN"]}上。辐射压强是多少？`,
        ),
        P,
        "Pa",
        [wrong, slip(I * c, t("Divide the intensity by $c$.", "强度要除以 $c$。"))],
        t(
          `Each second, each square metre receives energy $I$ and with it momentum $\\frac{I}{c}$. ${absorbed ? "Absorbed, that momentum is all transferred" : "Reflected, the momentum reverses, so twice as much is transferred"}.

$$P_{\\text{rad}} = ${absorbed ? "\\frac{I}{c}" : "\\frac{2I}{c}"} = \\frac{${absorbed ? "" : "2 \\times "}${show(I, 3)}}{3.0 \\times 10^{8}} \\approx ${sq(P, "Pa")}.$$

**Check.** ${absorbed ? "A mirror in the same light would feel twice this." : "A black surface in the same light would feel half this."} ✓`,
          `每秒每平方米接收能量 $I$，同时接收动量 $\\frac{I}{c}$。${absorbed ? "被吸收时，这些动量全部传给表面" : "被反射时动量反向，传给表面的动量加倍"}。

$$P_{\\text{辐}} = ${absorbed ? "\\frac{I}{c}" : "\\frac{2I}{c}"} = \\frac{${absorbed ? "" : "2 \\times "}${show(I, 3)}}{3.0 \\times 10^{8}} \\approx ${sq(P, "Pa")}.$$

**检验。** ${absorbed ? "同样的光照到镜面上，压强是它的两倍。" : "同样的光照到黑色表面上，压强是它的一半。"}✓`,
        ),
      );
    const F = P * A;
    return ask(
      t(
        `Light of intensity $${show(I, 3)}\\ \\mathrm{W/m^{2}}$ falls straight onto ${surface.en} of area $${show(A, 3)}\\ \\mathrm{m^{2}}$. What force does the light exert on it?`,
        `强度为 $${show(I, 3)}\\ \\mathrm{W/m^{2}}$ 的光垂直照到面积为 $${show(A, 3)}\\ \\mathrm{m^{2}}$ 的${surface["zh-CN"]}上。光对它的作用力是多少？`,
      ),
      F,
      "N",
      [wrong, slip(P, t("Multiply the pressure by the area.", "压强要乘以面积。"))],
      t(
        `The radiation pressure is ${absorbed ? "$\\frac{I}{c}$ for an absorbing surface" : "$\\frac{2I}{c}$ for a mirror, as the momentum reverses"}: $P_{\\text{rad}} \\approx ${s(P)}\\ \\mathrm{Pa}$.

$$F = P_{\\text{rad}}A \\approx ${s(P)} \\times ${show(A, 3)} \\approx ${sq(F, "N")}.$$

**Check.** Equivalently, $F = ${absorbed ? "" : "2"}\\frac{\\text{power}}{c}$, with power $IA = ${show(I * A, 3)}\\ \\mathrm{W}$. ✓`,
        `辐射压强${absorbed ? "对吸收表面为 $\\frac{I}{c}$" : "对镜面为 $\\frac{2I}{c}$，因为动量反向"}：$P_{\\text{辐}} \\approx ${s(P)}\\ \\mathrm{Pa}$。

$$F = P_{\\text{辐}}A \\approx ${s(P)} \\times ${show(A, 3)} \\approx ${sq(F, "N")}.$$

**检验。** 也可以写成 $F = ${absorbed ? "" : "2"}\\frac{\\text{功率}}{c}$，功率 $IA = ${show(I * A, 3)}\\ \\mathrm{W}$。✓`,
      ),
    );
  },
};

/** MomentumCase is the momentum of a pulse of energy U in J, absorbed or reflected; the energy density of a wave of intensity I in W/m²; or the force of a laser beam of power P in W. */
type MomentumCase =
  | { readonly kind: "p"; readonly U: number; readonly absorbed: boolean }
  | { readonly kind: "u"; readonly I: number }
  | { readonly kind: "laser"; readonly P: number; readonly absorbed: boolean };

const momentumCases: readonly MomentumCase[] = [
  { kind: "p", U: 10, absorbed: true },
  { kind: "u", I: 1360 },
  { kind: "laser", P: 5, absorbed: true },
  { kind: "p", U: 300, absorbed: false },
  { kind: "u", I: 1.0e6 },
  { kind: "laser", P: 1000, absorbed: false },
  { kind: "p", U: 0.5, absorbed: true },
  { kind: "u", I: 50 },
  { kind: "laser", P: 0.001, absorbed: true },
  { kind: "p", U: 4500, absorbed: false },
  { kind: "u", I: 3.0e9 },
  { kind: "laser", P: 2.0e4, absorbed: false },
];

const waveMomentum: KnowledgePointDef = {
  id: "momentum-and-energy-density-of-em-waves",
  title: t("Momentum and energy density of electromagnetic waves", "电磁波的动量和能量密度"),
  explanation: t(
    `Electromagnetic waves carry momentum $p = \\frac{U}{c}$ along with energy $U$. A pulse absorbed by a body gives it momentum $\\frac{U}{c}$; reflected straight back, $\\frac{2U}{c}$.

A beam of power $P$ delivers momentum $\\frac{P}{c}$ each second, so it pushes with a force $F = \\frac{P}{c}$ when absorbed, $\\frac{2P}{c}$ when reflected.

The energy moves at speed $c$, so the intensity is the energy density times $c$: the average **energy density** of a wave is

$$u = \\frac{I}{c} = \\frac{1}{2}\\varepsilon_0E_0^{2},$$

half of it in the electric field and half in the magnetic field.

> **Watch out.** Dividing by $c$ makes these momenta and forces very small; a $1\\ \\mathrm{W}$ laser pushes with only $3.3 \\times 10^{-9}\\ \\mathrm{N}$.`,
    `电磁波携带能量 $U$ 的同时携带动量 $p = \\frac{U}{c}$。物体吸收一个光脉冲获得动量 $\\frac{U}{c}$；把它垂直反射回去获得 $\\frac{2U}{c}$。

功率为 $P$ 的光束每秒传递动量 $\\frac{P}{c}$，所以被吸收时产生推力 $F = \\frac{P}{c}$，被反射时为 $\\frac{2P}{c}$。

能量以速度 $c$ 传播，所以强度等于能量密度乘以 $c$：电磁波的平均**能量密度**为

$$u = \\frac{I}{c} = \\frac{1}{2}\\varepsilon_0E_0^{2},$$

一半在电场中，一半在磁场中。

> **注意。** 除以 $c$ 使这些动量和力都很小；$1\\ \\mathrm{W}$ 的激光推力只有 $3.3 \\times 10^{-9}\\ \\mathrm{N}$。`,
  ),
  generate(rng) {
    const f = rng.cycle(momentumCases);
    if (f.kind === "u") {
      const u = f.I / c;
      return ask(
        t(
          `What is the average energy density of an electromagnetic wave of intensity $${show(f.I, 3)}\\ \\mathrm{W/m^{2}}$ in a vacuum?`,
          `真空中强度为 $${show(f.I, 3)}\\ \\mathrm{W/m^{2}}$ 的电磁波，平均能量密度是多少？`,
        ),
        u,
        "J/m^3",
        [
          slip(f.I * c, t("The intensity is $uc$, so $u = \\frac{I}{c}$: divide.", "强度等于 $uc$，所以 $u = \\frac{I}{c}$：相除。")),
          slip(
            f.I / (2 * c),
            t("$u = \\frac{I}{c}$ is the total, electric and magnetic together.", "$u = \\frac{I}{c}$ 是电场与磁场能量密度之和。"),
          ),
        ],
        t(
          `The energy in a column of unit cross-section moves at speed $c$, so the power through each square metre is $I = uc$:

$$u = \\frac{I}{c} = \\frac{${show(f.I, 3)}}{3.0 \\times 10^{8}} \\approx ${sq(u, "J/m^3")}.$$

**Check.** Half is in the electric field, $\\frac{1}{4}\\varepsilon_0E_0^{2}$ on average, and half in the magnetic field. ✓`,
          `单位截面的能量柱以速度 $c$ 前进，所以每平方米通过的功率 $I = uc$：

$$u = \\frac{I}{c} = \\frac{${show(f.I, 3)}}{3.0 \\times 10^{8}} \\approx ${sq(u, "J/m^3")}.$$

**检验。** 一半在电场中（平均 $\\frac{1}{4}\\varepsilon_0E_0^{2}$），一半在磁场中。✓`,
        ),
      );
    }
    const factor = f.absorbed ? 1 : 2;
    const how = f.absorbed ? t("absorbed completely", "被完全吸收") : t("reflected straight back", "被垂直反射回去");
    if (f.kind === "p") {
      const p = (factor * f.U) / c;
      return ask(
        t(
          `A pulse of light carrying $${f.U}\\ \\mathrm{J}$ is ${how.en} by a body. What momentum does the body gain?`,
          `一个携带 $${f.U}\\ \\mathrm{J}$ 能量的光脉冲${how["zh-CN"]}。物体获得多少动量？`,
        ),
        p,
        "kg·m/s",
        [
          slip(
            ((3 - factor) * f.U) / c,
            f.absorbed
              ? t("Absorbed, the pulse gives its momentum once: $\\frac{U}{c}$.", "被吸收时只传递一次动量：$\\frac{U}{c}$。")
              : t("Reflected, the momentum reverses: $\\frac{2U}{c}$.", "被反射时动量反向：$\\frac{2U}{c}$。"),
          ),
          slip(f.U / (c * c), t("Momentum is $\\frac{U}{c}$, not $\\frac{U}{c^{2}}$.", "动量是 $\\frac{U}{c}$，不是 $\\frac{U}{c^{2}}$。")),
        ],
        t(
          `The pulse carries momentum $\\frac{U}{c}$. ${f.absorbed ? "Absorbed, it gives all of it to the body." : "Reflected, it leaves with the same momentum reversed, so the body gains twice as much."}

$$p = ${f.absorbed ? "\\frac{U}{c}" : "\\frac{2U}{c}"} = \\frac{${f.absorbed ? "" : "2 \\times "}${f.U}}{3.0 \\times 10^{8}} \\approx ${sq(p, "kg·m/s")}.$$

**Check.** So small a momentum shows why we never feel the push of light in everyday life. ✓`,
          `光脉冲携带动量 $\\frac{U}{c}$。${f.absorbed ? "被吸收时，全部动量传给物体。" : "被反射时，它以大小相同、方向相反的动量离开，所以物体获得两倍的动量。"}

$$p = ${f.absorbed ? "\\frac{U}{c}" : "\\frac{2U}{c}"} = \\frac{${f.absorbed ? "" : "2 \\times "}${f.U}}{3.0 \\times 10^{8}} \\approx ${sq(p, "kg·m/s")}.$$

**检验。** 动量如此之小，说明日常生活中我们感觉不到光的推力。✓`,
        ),
      );
    }
    const F = (factor * f.P) / c;
    return ask(
      t(
        `A laser beam of power $${show(f.P, 3)}\\ \\mathrm{W}$ is ${how.en} by a target. What force does the beam exert?`,
        `功率为 $${show(f.P, 3)}\\ \\mathrm{W}$ 的激光束照到靶上，${how["zh-CN"]}。光束对靶的作用力是多少？`,
      ),
      F,
      "N",
      [
        slip(
          ((3 - factor) * f.P) / c,
          f.absorbed
            ? t("Absorbed: $F = \\frac{P}{c}$.", "被吸收：$F = \\frac{P}{c}$。")
            : t("Reflected: $F = \\frac{2P}{c}$.", "被反射：$F = \\frac{2P}{c}$。"),
        ),
        slip(f.P * c, t("Divide the power by $c$.", "功率要除以 $c$。")),
      ],
      t(
        `Each second the beam brings energy $P$ and momentum $\\frac{P}{c}$; force is momentum delivered per second. ${f.absorbed ? "Absorbed, all of it is delivered." : "Reflected, the momentum reverses, delivering twice as much."}

$$F = ${f.absorbed ? "\\frac{P}{c}" : "\\frac{2P}{c}"} = \\frac{${f.absorbed ? "" : "2 \\times "}${show(f.P, 3)}}{3.0 \\times 10^{8}} \\approx ${sq(F, "N")}.$$

**Check.** One watt absorbed gives $3.3 \\times 10^{-9}\\ \\mathrm{N}$; this beam gives $${show(f.P, 3)}$ times ${f.absorbed ? "that" : "twice that"}. ✓`,
        `光束每秒带来能量 $P$ 和动量 $\\frac{P}{c}$；力就是每秒传递的动量。${f.absorbed ? "被吸收时全部传递。" : "被反射时动量反向，传递两倍。"}

$$F = ${f.absorbed ? "\\frac{P}{c}" : "\\frac{2P}{c}"} = \\frac{${f.absorbed ? "" : "2 \\times "}${show(f.P, 3)}}{3.0 \\times 10^{8}} \\approx ${sq(F, "N")}.$$

**检验。** 每瓦被吸收产生 $3.3 \\times 10^{-9}\\ \\mathrm{N}$；这束光是它的 $${show(f.P, 3)}$ 倍${f.absorbed ? "" : "再乘以 2"}。✓`,
      ),
    );
  },
};

/** emWaveEnergy teaches the intensity, radiation pressure, momentum and energy density of electromagnetic waves. */
export const emWaveEnergy: TopicDef = {
  id: "energy-and-momentum-of-em-waves",
  title: t("Energy and Momentum of Electromagnetic Waves", "电磁波的能量和动量"),
  summary: t(
    "Find the intensity of an electromagnetic wave, I = ½cε₀E₀², with B₀ = E₀/c and I = P/4πr², its radiation pressure I/c or 2I/c, and the momentum and energy density it carries.",
    "求电磁波的强度 I = ½cε₀E₀²（B₀ = E₀/c，I = P/4πr²）、辐射压强 I/c 或 2I/c，以及它携带的动量和能量密度。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["maxwells-equations"],
  encompasses: [],
  intro: t(
    `Sunlight warms your skin, so it carries energy; it can also push. A comet's tail always points away from the Sun, blown by sunlight and the solar wind, and spacecraft have sailed on light alone.

The energy and momentum of light both follow from its electric and magnetic fields.

In this lesson we calculate the intensity, pressure and momentum of electromagnetic waves.`,
    `阳光使皮肤变暖，说明它携带能量；它还能推动物体。彗尾总是背离太阳，是被阳光和太阳风吹的；航天器也曾只靠光来航行。

光的能量和动量都来自它的电场和磁场。

这节课计算电磁波的强度、压强和动量。`,
  ),
  knowledgePoints: [waveIntensity, radiationPressure, waveMomentum],
};
