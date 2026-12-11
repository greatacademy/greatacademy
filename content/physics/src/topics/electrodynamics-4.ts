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

/** eps0 is the permittivity of free space in F/m, mu0 the permeability in T·m/A, c the speed of light in m/s. */
const eps0 = 8.85e-12;
const mu0 = 4 * Math.PI * 1e-7;
const c = 3e8;
/** e is the elementary charge in C and me the electron's mass in kg. */
const e = 1.6e-19;
const me = 9.11e-31;
const eps0Tex = "\\varepsilon_0 = 8.85 \\times 10^{-12}\\ \\mathrm{F/m}";
const mu0Tex = "\\mu_0 = 4\\pi \\times 10^{-7}\\ \\mathrm{T \\cdot m/A}";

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

/**
 * apart tells whether two values differ by more than a thousandth of the larger, so that a mistake never equals the
 * answer; it is relative at every scale, so that values as small as a molecule's polarizability are told apart too.
 */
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

// Laplace's equation in spherical coordinates

/** legendre gives the Legendre polynomial P_l at x, for l from 0 to 3. */
const legendre = (l: number, x: number): number => [1, x, (3 * x * x - 1) / 2, (5 * x ** 3 - 3 * x) / 2][l] ?? Number.NaN;
/** legendreTex writes P_l(x) in terms of x, for l from 0 to 3. */
const legendreTex = ["1", "x", "\\frac{1}{2}(3x^{2} - 1)", "\\frac{1}{2}(5x^{3} - 3x)"] as const;
/** cosd is the cosine of an angle in degrees. */
const cosd = (deg: number): number => Math.cos((deg * Math.PI) / 180);

/** legendreCases are an order l and an angle θ in degrees. */
const legendreCases: readonly (readonly [number, number])[] = [
  [1, 30],
  [2, 0],
  [2, 30],
  [2, 60],
  [2, 90],
  [2, 45],
  [3, 30],
  [3, 60],
  [3, 45],
  [3, 120],
  [2, 135],
  [3, 150],
];

const legendreExplanation = (enExtra: string, zhExtra: string): Text =>
  t(
    `In spherical coordinates, for problems with no dependence on $\\phi$, separating $V(r, \\theta) = R(r)\\Theta(\\theta)$ in Laplace's equation gives the general solution

$$V(r, \\theta) = \\sum_{l=0}^{\\infty}\\left(A_lr^{l} + \\frac{B_l}{r^{l+1}}\\right)P_l(\\cos\\theta),$$

where the $P_l$ are the **Legendre polynomials**: $P_0 = 1$, $P_1 = x$, $P_2 = \\frac{1}{2}(3x^{2} - 1)$, $P_3 = \\frac{1}{2}(5x^{3} - 3x)$, with $x = \\cos\\theta$. Like sines in a Fourier series, they are orthogonal, so a potential $V_0(\\theta)$ given on a sphere of radius $R$ can be expanded as $V_0 = \\sum C_lP_l(\\cos\\theta)$.

${enExtra}`,
    `在球坐标中，对于与 $\\phi$ 无关的问题，在拉普拉斯方程中分离变量 $V(r, \\theta) = R(r)\\Theta(\\theta)$，得到通解

$$V(r, \\theta) = \\sum_{l=0}^{\\infty}\\left(A_lr^{l} + \\frac{B_l}{r^{l+1}}\\right)P_l(\\cos\\theta),$$

其中 $P_l$ 是**勒让德多项式**：$P_0 = 1$，$P_1 = x$，$P_2 = \\frac{1}{2}(3x^{2} - 1)$，$P_3 = \\frac{1}{2}(5x^{3} - 3x)$，$x = \\cos\\theta$。与傅里叶级数中的正弦一样，它们彼此正交，所以半径为 $R$ 的球面上给定的电势 $V_0(\\theta)$ 可以展开为 $V_0 = \\sum C_lP_l(\\cos\\theta)$。

${zhExtra}`,
  );

const legendreKP = quantityKP(
  "legendre-polynomials",
  t("Legendre polynomials", "勒让德多项式"),
  legendreExplanation(
    `Every $P_l(1) = 1$, and $P_l(-x) = (-1)^{l}P_l(x)$: the even ones are symmetric between the two hemispheres, the odd ones change sign.

> **Watch out.** The argument is $x = \\cos\\theta$, not $\\theta$; and $P_2$ is not $\\cos^{2}\\theta$.`,
    `每个 $P_l(1) = 1$，且 $P_l(-x) = (-1)^{l}P_l(x)$：偶次的在两个半球间对称，奇次的变号。

> **注意。** 自变量是 $x = \\cos\\theta$，不是 $\\theta$；$P_2$ 也不是 $\\cos^{2}\\theta$。`,
  ),
  legendreCases,
  ([l, th]) => {
    const x = cosd(th);
    const P = legendre(l, x);
    return {
      prompt: t(
        `What is the Legendre polynomial $P_{${l}}(\\cos\\theta)$ at $\\theta = ${th}^\\circ$?`,
        `勒让德多项式 $P_{${l}}(\\cos\\theta)$ 在 $\\theta = ${th}^\\circ$ 处的值是多少？`,
      ),
      answer: P,
      unit: "",
      mistakes: [
        miss(x ** l, `P_${l} is not cos^${l}θ.`, `P_${l} 不是 cos^${l}θ。`),
        miss(legendre(l - 1, x), "That is the polynomial one order lower.", "那是低一阶的多项式。"),
        miss(-P, "Check the sign of each term.", "检查每一项的符号。"),
      ],
      reason: t(
        `With $x = \\cos ${th}^\\circ = ${sh(x)}$, $P_{${l}}(x) = ${legendreTex[l]} \\approx ${sh(P)}$.`,
        `取 $x = \\cos ${th}^\\circ = ${sh(x)}$，$P_{${l}}(x) = ${legendreTex[l]} \\approx ${sh(P)}$。`,
      ),
      check: t(
        `The value lies between $-1$ and $1$, as every $P_l(\\cos\\theta)$ must. ✓`,
        `结果在 $-1$ 与 $1$ 之间，每个 $P_l(\\cos\\theta)$ 都应如此。✓`,
      ),
    };
  },
);

/** Shape is a potential on a sphere: k cos θ, k cos²θ, k sin²θ, k cos³θ, or k(1 + cos θ). */
type Shape = "cos" | "cos2" | "sin2" | "cos3" | "lin";
/** shapeTex writes each surface potential. */
const shapeTex: Record<Shape, string> = {
  cos: "k\\cos\\theta",
  cos2: "k\\cos^{2}\\theta",
  sin2: "k\\sin^{2}\\theta",
  cos3: "k\\cos^{3}\\theta",
  lin: "k(1 + \\cos\\theta)",
};
/** shapeTerms gives the Legendre coefficients C_l of each surface potential, per unit k. */
const shapeTerms: Record<Shape, readonly (readonly [number, number])[]> = {
  cos: [[1, 1]],
  cos2: [
    [0, 1 / 3],
    [2, 2 / 3],
  ],
  sin2: [
    [0, 2 / 3],
    [2, -2 / 3],
  ],
  cos3: [
    [1, 3 / 5],
    [3, 2 / 5],
  ],
  lin: [
    [0, 1],
    [1, 1],
  ],
};
/** shapeSeries writes the Legendre expansion of each surface potential. */
const shapeSeries: Record<Shape, string> = {
  cos: "kP_1",
  cos2: "\\frac{k}{3}P_0 + \\frac{2k}{3}P_2",
  sin2: "\\frac{2k}{3}P_0 - \\frac{2k}{3}P_2",
  cos3: "\\frac{3k}{5}P_1 + \\frac{2k}{5}P_3",
  lin: "kP_0 + kP_1",
};
/** surfaceValue is the potential k·f(θ) on the sphere. */
const surfaceValue = (s: Shape, k: number, th: number): number =>
  shapeTerms[s].reduce((sum, [l, cl]) => sum + k * cl * legendre(l, cosd(th)), 0);

/** sphereCases are a surface potential, k in V, r/R, and θ in degrees. */
const insideCases: readonly (readonly [Shape, number, number, number])[] = [
  ["cos", 20, 0.5, 60],
  ["cos2", 30, 0.5, 0],
  ["cos2", 12, 0.4, 60],
  ["sin2", 60, 0.5, 90],
  ["sin2", 15, 0.3, 0],
  ["cos3", 50, 0.5, 0],
  ["cos3", 40, 0.6, 30],
  ["lin", 10, 0.5, 120],
  ["lin", 24, 0.25, 0],
  ["cos", 100, 0.2, 45],
  ["cos2", 90, 0.8, 90],
  ["sin2", 36, 0.6, 45],
];

const insideKP = quantityKP(
  "potential-inside-a-sphere-from-its-surface",
  t("The potential inside a sphere from its surface", "由球面求球内的电势"),
  legendreExplanation(
    `**Inside** the sphere $V$ must stay finite at $r = 0$, so only $r^{l}$ terms survive. Matching at $r = R$:

$$V(r, \\theta) = \\sum_l C_l\\left(\\frac{r}{R}\\right)^{l}P_l(\\cos\\theta).$$

So first write $V_0(\\theta)$ in Legendre polynomials, using $\\cos^{2}\\theta = \\frac{1}{3}P_0 + \\frac{2}{3}P_2$ and $\\cos^{3}\\theta = \\frac{3}{5}P_1 + \\frac{2}{5}P_3$; then scale each term by its own power of $r/R$.

> **Watch out.** Each term shrinks by its **own** power $(r/R)^{l}$; the constant term does not shrink at all.`,
    `在球**内**，$V$ 在 $r = 0$ 处必须有限，所以只保留 $r^{l}$ 项。在 $r = R$ 处匹配：

$$V(r, \\theta) = \\sum_l C_l\\left(\\frac{r}{R}\\right)^{l}P_l(\\cos\\theta).$$

所以先把 $V_0(\\theta)$ 写成勒让德多项式，利用 $\\cos^{2}\\theta = \\frac{1}{3}P_0 + \\frac{2}{3}P_2$ 和 $\\cos^{3}\\theta = \\frac{3}{5}P_1 + \\frac{2}{5}P_3$；再把每一项乘以它自己的 $r/R$ 的幂。

> **注意。** 每一项按**自己的**幂 $(r/R)^{l}$ 缩小；常数项完全不缩小。`,
  ),
  insideCases,
  ([s, k, rr, th]) => {
    const V = shapeTerms[s].reduce((sum, [l, cl]) => sum + k * cl * rr ** l * legendre(l, cosd(th)), 0);
    const V0 = surfaceValue(s, k, th);
    return {
      prompt: t(
        `The potential on a hollow sphere of radius $R$ is held at $V_0(\\theta) = ${shapeTex[s]}$ with $k = ${k}\\ \\mathrm{V}$, and there is no charge inside. What is the potential inside at $r = ${rr}R$, $\\theta = ${th}^\\circ$?`,
        `半径为 $R$ 的空心球面上的电势保持为 $V_0(\\theta) = ${shapeTex[s]}$，$k = ${k}\\ \\mathrm{V}$，球内没有电荷。球内 $r = ${rr}R$、$\\theta = ${th}^\\circ$ 处的电势是多少？`,
      ),
      answer: V,
      unit: "V",
      mistakes: [
        miss(
          V0,
          "The surface value does not carry straight inside; each term shrinks as (r/R)^l.",
          "球面上的值不会原样延伸到球内；每一项按 (r/R)^l 缩小。",
        ),
        miss(V0 * rr, "Each Legendre term has its own power of r/R.", "每个勒让德项有自己的 r/R 幂次。"),
        miss(
          shapeTerms[s].reduce((sum, [l, cl]) => sum + k * cl * rr ** (l + 1) * legendre(l, cosd(th)), 0),
          "Inside, the terms go as r^l, not r^(l+1).",
          "球内各项按 r^l 变化，不是 r^(l+1)。",
        ),
      ],
      reason: t(
        `On the sphere $V_0 = ${shapeSeries[s]}$. Inside, each $P_l$ term is multiplied by $(r/R)^{l}$, with $r/R = ${rr}$ and $\\cos\\theta = ${sh(cosd(th))}$:

$$V = ${shapeTerms[s].map(([l, cl]) => `(${sh(k * cl)})(${rr})^{${l}}P_{${l}}`).join(" + ")} \\approx ${qv(V, "V")}.$$`,
        `球面上 $V_0 = ${shapeSeries[s]}$。在球内，每个 $P_l$ 项乘以 $(r/R)^{l}$，$r/R = ${rr}$，$\\cos\\theta = ${sh(cosd(th))}$：

$$V = ${shapeTerms[s].map(([l, cl]) => `(${sh(k * cl)})(${rr})^{${l}}P_{${l}}`).join(" + ")} \\approx ${qv(V, "V")}.$$`,
      ),
      check: t(
        `At $r = R$ the same sum gives $${sh(V0)}\\ \\mathrm{V}$, the surface value $${shapeTex[s]}$ at $${th}^\\circ$. ✓`,
        `在 $r = R$ 处同样的求和给出 $${sh(V0)}\\ \\mathrm{V}$，正是 $${th}^\\circ$ 处的球面值 $${shapeTex[s]}$。✓`,
      ),
    };
  },
);

/** outsideCases are a surface potential, k in V, r/R, and θ in degrees. */
const outsideCases: readonly (readonly [Shape, number, number, number])[] = [
  ["cos", 20, 2, 0],
  ["cos2", 30, 2, 0],
  ["cos2", 12, 3, 90],
  ["sin2", 60, 2, 90],
  ["sin2", 15, 1.5, 0],
  ["cos3", 50, 2, 0],
  ["cos3", 40, 1.5, 60],
  ["lin", 10, 2, 60],
  ["lin", 24, 4, 180],
  ["cos", 100, 5, 60],
  ["cos2", 90, 1.5, 45],
  ["sin2", 36, 3, 30],
];

const outsideKP = quantityKP(
  "potential-outside-a-sphere-from-its-surface",
  t("The potential outside a sphere from its surface", "由球面求球外的电势"),
  legendreExplanation(
    `**Outside** the sphere $V$ must vanish far away, so only $r^{-(l+1)}$ terms survive:

$$V(r, \\theta) = \\sum_l C_l\\left(\\frac{R}{r}\\right)^{l+1}P_l(\\cos\\theta).$$

The $l = 0$ term is the field of a net charge, falling as $1/r$; the $l = 1$ term is a dipole, falling as $1/r^{2}$; higher terms fade faster still, so far away only the lowest term present matters.

> **Watch out.** Outside, the power is $l + 1$, not $l$: even the constant term falls as $R/r$.`,
    `在球**外**，$V$ 在远处必须为零，所以只保留 $r^{-(l+1)}$ 项：

$$V(r, \\theta) = \\sum_l C_l\\left(\\frac{R}{r}\\right)^{l+1}P_l(\\cos\\theta).$$

$l = 0$ 项是净电荷的场，按 $1/r$ 减小；$l = 1$ 项是偶极子，按 $1/r^{2}$ 减小；更高的项衰减得更快，所以在远处只有出现的最低项起作用。

> **注意。** 在球外幂次是 $l + 1$，不是 $l$：连常数项也按 $R/r$ 减小。`,
  ),
  outsideCases,
  ([s, k, rr, th]) => {
    const V = shapeTerms[s].reduce((sum, [l, cl]) => sum + k * cl * rr ** -(l + 1) * legendre(l, cosd(th)), 0);
    const V0 = surfaceValue(s, k, th);
    return {
      prompt: t(
        `The potential on a sphere of radius $R$ is held at $V_0(\\theta) = ${shapeTex[s]}$ with $k = ${k}\\ \\mathrm{V}$, with no charge outside and $V \\to 0$ far away. What is the potential at $r = ${rr}R$, $\\theta = ${th}^\\circ$?`,
        `半径为 $R$ 的球面上的电势保持为 $V_0(\\theta) = ${shapeTex[s]}$，$k = ${k}\\ \\mathrm{V}$，球外没有电荷，无穷远处 $V \\to 0$。$r = ${rr}R$、$\\theta = ${th}^\\circ$ 处的电势是多少？`,
      ),
      answer: V,
      unit: "V",
      mistakes: [
        miss(
          shapeTerms[s].reduce((sum, [l, cl]) => sum + k * cl * rr ** -l * legendre(l, cosd(th)), 0),
          "Outside, the terms go as (R/r)^(l+1), not (R/r)^l.",
          "球外各项按 (R/r)^(l+1) 变化，不是 (R/r)^l。",
        ),
        miss(V0 / rr, "Each Legendre term has its own power of R/r.", "每个勒让德项有自己的 R/r 幂次。"),
        miss(V0, "The potential falls off away from the sphere.", "离开球面后电势会减小。"),
      ],
      reason: t(
        `On the sphere $V_0 = ${shapeSeries[s]}$. Outside, each $P_l$ term is multiplied by $(R/r)^{l+1}$, with $R/r = ${sh(1 / rr)}$ and $\\cos\\theta = ${sh(cosd(th))}$:

$$V = ${shapeTerms[s].map(([l, cl]) => `(${sh(k * cl)})(${sh(1 / rr)})^{${l + 1}}P_{${l}}`).join(" + ")} \\approx ${qv(V, "V")}.$$`,
        `球面上 $V_0 = ${shapeSeries[s]}$。在球外，每个 $P_l$ 项乘以 $(R/r)^{l+1}$，$R/r = ${sh(1 / rr)}$，$\\cos\\theta = ${sh(cosd(th))}$：

$$V = ${shapeTerms[s].map(([l, cl]) => `(${sh(k * cl)})(${sh(1 / rr)})^{${l + 1}}P_{${l}}`).join(" + ")} \\approx ${qv(V, "V")}.$$`,
      ),
      check: t(
        `At $r = R$ the same sum gives $${sh(V0)}\\ \\mathrm{V}$, the surface value at $${th}^\\circ$. ✓`,
        `在 $r = R$ 处同样的求和给出 $${sh(V0)}\\ \\mathrm{V}$，正是 $${th}^\\circ$ 处的球面值。✓`,
      ),
    };
  },
);

/** laplacesEquationInSphericalCoordinates teaches the Legendre polynomials and the potential inside and outside a sphere with a given surface potential. */
export const laplacesEquationInSphericalCoordinates: TopicDef = {
  id: "laplaces-equation-in-spherical-coordinates",
  title: t("Laplace's Equation in Spherical Coordinates", "球坐标中的拉普拉斯方程"),
  summary: t(
    "Evaluate Legendre polynomials, expand a potential given on a sphere in them, and find the potential inside as Σ C_l (r/R)^l P_l and outside as Σ C_l (R/r)^(l+1) P_l.",
    "计算勒让德多项式，把球面上给定的电势按它们展开，求球内电势 Σ C_l (r/R)^l P_l 和球外电势 Σ C_l (R/r)^(l+1) P_l。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["separation-of-variables"],
  encompasses: [],
  intro: t(
    `Separation of variables in a box gives sines and exponentials. Round problems, such as a charged sphere, a planet, or an atom in a field, call for spherical coordinates, and there separation gives powers of $r$ and a new family of functions of the angle.

These are the Legendre polynomials. They do for the sphere what sines do for a box: any potential on a sphere can be built from them, and each one carries its own simple dependence on $r$.

In this lesson you evaluate them, expand potentials on a sphere, and find the potential everywhere inside and outside.`,
    `在盒子中分离变量得到正弦和指数函数。带电球、行星、场中的原子这类圆的问题需要球坐标，在那里分离变量得到 $r$ 的幂和一族新的角度函数。

这就是勒让德多项式。它们对球的作用就像正弦对盒子的作用：球面上任何电势都可以由它们构成，而每一个都带有自己简单的 $r$ 依赖关系。

这节课计算它们，把球面上的电势展开，并求出球内外各处的电势。`,
  ),
  knowledgePoints: [legendreKP, insideKP, outsideKP],
};

// The Maxwell stress tensor

/** tensorCases are a field's components in MV/m and the component of the tensor asked for. */
const tensorCases: readonly (readonly [number, number, number, "xx" | "xy" | "zz" | "yy"])[] = [
  [3, 0, 0, "xx"],
  [3, 0, 0, "yy"],
  [2, 2, 0, "xy"],
  [4, 3, 0, "xx"],
  [4, 3, 0, "zz"],
  [1, 2, 2, "xy"],
  [0, 5, 0, "xx"],
  [2, -1, 2, "yy"],
  [6, 0, 8, "zz"],
  [3, -4, 0, "xy"],
  [1, 1, 1, "xx"],
  [5, 2, 0, "yy"],
];

const tensorKP = quantityKP(
  "components-of-the-stress-tensor",
  t("Components of the stress tensor", "应力张量的分量"),
  t(
    `The force on the charges and currents inside a closed surface can be found from the fields on the surface alone, using the **Maxwell stress tensor**

$$T_{ij} = \\varepsilon_0\\left(E_iE_j - \\frac{1}{2}\\delta_{ij}E^{2}\\right) + \\frac{1}{\\mu_0}\\left(B_iB_j - \\frac{1}{2}\\delta_{ij}B^{2}\\right).$$

In static fields $\\mathbf{F} = \\oint \\overleftrightarrow{T}\\cdot d\\mathbf{a}$: $T_{ij}$ is the force per unit area in direction $i$ on a surface facing direction $j$. Along the field the stress is a **tension** $+\\frac{1}{2}\\varepsilon_0E^{2}$, pulling; across it, a **pressure** $-\\frac{1}{2}\\varepsilon_0E^{2}$, pushing.

> **Watch out.** The $-\\frac{1}{2}\\delta_{ij}E^{2}$ term appears only on the diagonal, $i = j$, and uses the **whole** $E^{2}$.`,
    `闭合面内电荷与电流所受的力，可以只用面上的场求出，办法是用**麦克斯韦应力张量**

$$T_{ij} = \\varepsilon_0\\left(E_iE_j - \\frac{1}{2}\\delta_{ij}E^{2}\\right) + \\frac{1}{\\mu_0}\\left(B_iB_j - \\frac{1}{2}\\delta_{ij}B^{2}\\right).$$

对静态场 $\\mathbf{F} = \\oint \\overleftrightarrow{T}\\cdot d\\mathbf{a}$：$T_{ij}$ 是朝向 $j$ 方向的面上沿 $i$ 方向单位面积的力。沿着场方向，应力是**张力** $+\\frac{1}{2}\\varepsilon_0E^{2}$，起拉的作用；垂直于场方向，是**压力** $-\\frac{1}{2}\\varepsilon_0E^{2}$，起推的作用。

> **注意。** $-\\frac{1}{2}\\delta_{ij}E^{2}$ 项只出现在对角线 $i = j$ 上，并且用的是**整个** $E^{2}$。`,
  ),
  tensorCases,
  ([ex, ey, ez, comp]) => {
    const E = { x: ex * 1e6, y: ey * 1e6, z: ez * 1e6 };
    const E2 = E.x ** 2 + E.y ** 2 + E.z ** 2;
    const i = comp[0] as "x" | "y" | "z";
    const j = comp[1] as "x" | "y" | "z";
    const diag = i === j;
    const T = eps0 * (E[i] * E[j] - (diag ? E2 / 2 : 0));
    return {
      prompt: t(
        `In a region with no magnetic field, the electric field is $(${ex}, ${ey}, ${ez})\\ \\mathrm{MV/m}$. What is the component $T_{${comp}}$ of the Maxwell stress tensor? ($${eps0Tex}$)`,
        `在没有磁场的区域，电场为 $(${ex}, ${ey}, ${ez})\\ \\mathrm{MV/m}$。麦克斯韦应力张量的分量 $T_{${comp}}$ 是多少？（$${eps0Tex}$）`,
      ),
      answer: T,
      unit: "Pa",
      mistakes: [
        ...(diag
          ? [
              miss(eps0 * E[i] * E[j], "On the diagonal subtract ½E².", "对角线上要减去 ½E²。"),
              miss(eps0 * (E[i] * E[j] + E2 / 2), "The ½δᵢⱼE² term is subtracted.", "½δᵢⱼE² 项是减去的。"),
            ]
          : [miss(eps0 * (E[i] * E[j] - E2 / 2), "Off the diagonal δᵢⱼ = 0, so there is no ½E² term.", "非对角元 δᵢⱼ = 0，没有 ½E² 项。")]),
        miss(T * 1e-12, "Convert MV/m to V/m before squaring.", "平方之前要把 MV/m 换成 V/m。"),
      ],
      reason: t(
        `$E^{2} = (${ex}^{2} + ${ey}^{2} + ${ez}^{2}) \\times 10^{12} = ${sh(E2)}\\ \\mathrm{V^2/m^2}$. ${diag ? `On the diagonal, $T_{${comp}} = \\varepsilon_0\\left(E_${i}^{2} - \\frac{1}{2}E^{2}\\right)$` : `Off the diagonal, $T_{${comp}} = \\varepsilon_0E_${i}E_${j}$`}:

$$T_{${comp}} = 8.85 \\times 10^{-12} \\times ${diag ? `\\left(${sh(E[i] ** 2)} - ${sh(E2 / 2)}\\right)` : `(${sh(E[i])})(${sh(E[j])})`} \\approx ${qv(T, "Pa")}.$$`,
        `$E^{2} = (${ex}^{2} + ${ey}^{2} + ${ez}^{2}) \\times 10^{12} = ${sh(E2)}\\ \\mathrm{V^2/m^2}$。${diag ? `对角元 $T_{${comp}} = \\varepsilon_0\\left(E_${i}^{2} - \\frac{1}{2}E^{2}\\right)$` : `非对角元 $T_{${comp}} = \\varepsilon_0E_${i}E_${j}$`}：

$$T_{${comp}} = 8.85 \\times 10^{-12} \\times ${diag ? `\\left(${sh(E[i] ** 2)} - ${sh(E2 / 2)}\\right)` : `(${sh(E[i])})(${sh(E[j])})`} \\approx ${qv(T, "Pa")}.$$`,
      ),
      check: t(
        `The size is at most $\\frac{1}{2}\\varepsilon_0E^{2} = ${sh((eps0 * E2) / 2)}\\ \\mathrm{Pa}$, the energy density, as every component of $T$ must be. ✓`,
        `其大小不超过能量密度 $\\frac{1}{2}\\varepsilon_0E^{2} = ${sh((eps0 * E2) / 2)}\\ \\mathrm{Pa}$，$T$ 的每个分量都应如此。✓`,
      ),
    };
  },
);

/** hemiCases are a body (a charged conducting sphere or a uniformly charged ball), its charge in μC and its radius in cm. */
const hemiCases: readonly (readonly ["shell" | "ball", number, number])[] = [
  ["shell", 1, 10],
  ["shell", 5, 20],
  ["shell", 0.5, 5],
  ["shell", 2, 15],
  ["shell", 10, 50],
  ["shell", 0.2, 2],
  ["ball", 1, 10],
  ["ball", 5, 20],
  ["ball", 0.5, 5],
  ["ball", 2, 15],
  ["ball", 10, 50],
  ["ball", 0.2, 2],
];

const hemiKP = quantityKP(
  "force-between-two-hemispheres",
  t("The force between two hemispheres", "两个半球之间的力"),
  t(
    `How hard do the two halves of a charged sphere push apart? Integrate $\\overleftrightarrow{T}\\cdot d\\mathbf{a}$ over a surface enclosing one hemisphere: its curved cap and its flat base.

- For a **conducting sphere** with charge $Q$ on its surface, the field is zero inside, so only the cap counts, where $E = \\frac{Q}{4\\pi\\varepsilon_0R^{2}}$ outward. Each bit is pulled out with $\\frac{1}{2}\\varepsilon_0E^{2}$ per unit area, and the components along the axis add to

$$F = \\frac{Q^{2}}{32\\pi\\varepsilon_0R^{2}}.$$

- For a **uniformly charged ball**, the flat base cuts through the field inside as well, and the result is

$$F = \\frac{3Q^{2}}{64\\pi\\varepsilon_0R^{2}}.$$

> **Watch out.** Only the component of each bit of force **along the axis** survives; the sideways parts cancel.`,
    `带电球的两半互相推开的力有多大？把 $\\overleftrightarrow{T}\\cdot d\\mathbf{a}$ 在包围一个半球的面上积分：弯曲的球冠和平的底面。

- 对于表面带电荷 $Q$ 的**导体球**，球内场为零，只有球冠起作用，那里 $E = \\frac{Q}{4\\pi\\varepsilon_0R^{2}}$ 向外。每一小块受到单位面积 $\\frac{1}{2}\\varepsilon_0E^{2}$ 的向外拉力，沿轴的分量加起来为

$$F = \\frac{Q^{2}}{32\\pi\\varepsilon_0R^{2}}.$$

- 对于**均匀带电球体**，平的底面也穿过了球内的场，结果为

$$F = \\frac{3Q^{2}}{64\\pi\\varepsilon_0R^{2}}.$$

> **注意。** 每一小块力只有**沿轴**的分量留下；侧向分量相互抵消。`,
  ),
  hemiCases,
  ([kind, QuC, Rcm]) => {
    const Q = QuC * 1e-6;
    const R = Rcm / 100;
    const shell = kind === "shell";
    const F = shell ? (Q * Q) / (32 * Math.PI * eps0 * R * R) : (3 * Q * Q) / (64 * Math.PI * eps0 * R * R);
    const other = shell ? (3 * Q * Q) / (64 * Math.PI * eps0 * R * R) : (Q * Q) / (32 * Math.PI * eps0 * R * R);
    return {
      prompt: t(
        shell
          ? `A conducting sphere of radius $${Rcm}\\ \\mathrm{cm}$ carries a charge of $${QuC}\\ \\mathrm{\\mu C}$. With what force does its northern hemisphere repel its southern hemisphere? ($${eps0Tex}$)`
          : `A ball of radius $${Rcm}\\ \\mathrm{cm}$ carries a charge of $${QuC}\\ \\mathrm{\\mu C}$ spread uniformly through its volume. With what force does its northern hemisphere repel its southern hemisphere? ($${eps0Tex}$)`,
        shell
          ? `半径 $${Rcm}\\ \\mathrm{cm}$ 的导体球带电荷 $${QuC}\\ \\mathrm{\\mu C}$。它的北半球以多大的力排斥南半球？（$${eps0Tex}$）`
          : `半径 $${Rcm}\\ \\mathrm{cm}$ 的球体带电荷 $${QuC}\\ \\mathrm{\\mu C}$，均匀分布在整个体积内。它的北半球以多大的力排斥南半球？（$${eps0Tex}$）`,
      ),
      answer: F,
      unit: "N",
      mistakes: [
        miss(
          other,
          shell
            ? "For a conductor the charge sits on the surface: Q²/(32πε₀R²)."
            : "For a uniform ball the flat base also counts: 3Q²/(64πε₀R²).",
          shell ? "导体的电荷在表面上：Q²/(32πε₀R²)。" : "均匀球体的平底面也要计入：3Q²/(64πε₀R²)。",
        ),
        miss(
          (Q * Q) / (4 * Math.PI * eps0 * R * R),
          "That is Coulomb's law with both charges at distance R; the spread-out halves push far less.",
          "那是把两份电荷都当作相距 R 的库仑定律；分散开的两半推力小得多。",
        ),
        miss(
          shell ? (Q * Q) / (16 * Math.PI * eps0 * R * R) : (3 * Q * Q) / (32 * Math.PI * eps0 * R * R),
          "Only the axial component of each bit of force survives.",
          "每一小块力只有沿轴分量留下。",
        ),
      ],
      reason: t(
        `${shell ? "For a charged conductor" : "For a uniformly charged ball"} the stress tensor gives $F = ${shell ? "\\frac{Q^{2}}{32\\pi\\varepsilon_0R^{2}}" : "\\frac{3Q^{2}}{64\\pi\\varepsilon_0R^{2}}"}$:

$$F = \\frac{${shell ? "" : "3 \\times "}(${sh(Q)})^{2}}{${shell ? 32 : 64}\\pi \\times 8.85 \\times 10^{-12} \\times (${sh(R)})^{2}} \\approx ${qv(F, "N")}.$$`,
        `${shell ? "对带电导体" : "对均匀带电球体"}，应力张量给出 $F = ${shell ? "\\frac{Q^{2}}{32\\pi\\varepsilon_0R^{2}}" : "\\frac{3Q^{2}}{64\\pi\\varepsilon_0R^{2}}"}$：

$$F = \\frac{${shell ? "" : "3 \\times "}(${sh(Q)})^{2}}{${shell ? 32 : 64}\\pi \\times 8.85 \\times 10^{-12} \\times (${sh(R)})^{2}} \\approx ${qv(F, "N")}.$$`,
      ),
      check: t(
        `The pressure $\\frac{1}{2}\\varepsilon_0E^{2}$ at the surface times the area $\\pi R^{2}$ of the hemisphere's shadow gives $${sh((Q * Q) / (32 * Math.PI * eps0 * R * R))}\\ \\mathrm{N}$${shell ? ", the same" : "; spreading the charge through the ball raises it by half"}. ✓`,
        `表面处的压强 $\\frac{1}{2}\\varepsilon_0E^{2}$ 乘以半球投影面积 $\\pi R^{2}$ 得 $${sh((Q * Q) / (32 * Math.PI * eps0 * R * R))}\\ \\mathrm{N}$${shell ? "，结果相同" : "；电荷分布在整个球体内使它增大一半"}。✓`,
      ),
    };
  },
);

/** pressureCases are a field B in T, or a winding density in turns per metre with a current in A. */
const pressureCases: readonly (readonly [number, number])[] = [
  [3, 0],
  [1.5, 0],
  [7, 0],
  [0.5, 0],
  [11.7, 0],
  [0.1, 0],
  [2000, 5],
  [1000, 20],
  [5000, 2],
  [500, 10],
  [10000, 50],
  [3000, 100],
];

const magneticPressureKP = quantityKP(
  "magnetic-pressure-on-a-solenoid",
  t("Magnetic pressure on a solenoid", "螺线管所受的磁压强"),
  t(
    `The magnetic part of the stress tensor works the same way: along $\\mathbf{B}$ there is a tension $\\frac{B^{2}}{2\\mu_0}$, across it a pressure $\\frac{B^{2}}{2\\mu_0}$. Inside a long solenoid the field $B = \\mu_0nI$ runs along the axis and is zero outside, so the winding is pushed **outward** with pressure

$$P = \\frac{B^{2}}{2\\mu_0},$$

equal to the field's energy density. The magnets of MRI scanners and particle accelerators must be built to withstand pressures of megapascals.

> **Watch out.** The pressure grows as $B^{2}$: doubling the current quadruples it.`,
    `应力张量的磁部分道理相同：沿 $\\mathbf{B}$ 有张力 $\\frac{B^{2}}{2\\mu_0}$，垂直于它有压力 $\\frac{B^{2}}{2\\mu_0}$。长螺线管内的场 $B = \\mu_0nI$ 沿轴，管外为零，所以绕组受到**向外**的压强

$$P = \\frac{B^{2}}{2\\mu_0},$$

等于场的能量密度。核磁共振成像仪和粒子加速器的磁体必须能承受兆帕量级的压强。

> **注意。** 压强与 $B^{2}$ 成正比：电流加倍，压强变为四倍。`,
  ),
  pressureCases,
  ([a, b]) => {
    const given = b === 0;
    const B = given ? a : mu0 * a * b;
    const P = (B * B) / (2 * mu0);
    return {
      prompt: given
        ? t(
            `The field inside a long solenoid magnet is $${a}\\ \\mathrm{T}$. What pressure does it exert outward on the winding? ($${mu0Tex}$)`,
            `长螺线管磁体内部的场为 $${a}\\ \\mathrm{T}$。它对绕组施加多大的向外压强？（$${mu0Tex}$）`,
          )
        : t(
            `A long solenoid has $${a}$ turns per metre carrying $${b}\\ \\mathrm{A}$. What pressure does its field exert outward on the winding? ($${mu0Tex}$)`,
            `长螺线管每米 $${a}$ 匝，通有 $${b}\\ \\mathrm{A}$ 的电流。它的场对绕组施加多大的向外压强？（$${mu0Tex}$）`,
          ),
      answer: P,
      unit: "Pa",
      mistakes: [
        miss((B * B) / mu0, "The pressure is B²/(2μ₀): keep the half.", "压强是 B²/(2μ₀)：保留二分之一。"),
        miss(B / (2 * mu0), "Square the field.", "场要平方。"),
        miss((B * B * mu0) / 2, "Divide by μ₀, do not multiply.", "要除以 μ₀，不是乘以。"),
      ],
      reason: t(
        `${given ? "" : `$B = \\mu_0nI = 4\\pi \\times 10^{-7} \\times ${a} \\times ${b} \\approx ${sh(B)}\\ \\mathrm{T}$. `}The outward pressure is

$$P = \\frac{B^{2}}{2\\mu_0} = \\frac{(${sh(B)})^{2}}{2 \\times 4\\pi \\times 10^{-7}} \\approx ${qv(P, "Pa")}.$$`,
        `${given ? "" : `$B = \\mu_0nI = 4\\pi \\times 10^{-7} \\times ${a} \\times ${b} \\approx ${sh(B)}\\ \\mathrm{T}$。`}向外的压强为

$$P = \\frac{B^{2}}{2\\mu_0} = \\frac{(${sh(B)})^{2}}{2 \\times 4\\pi \\times 10^{-7}} \\approx ${qv(P, "Pa")}.$$`,
      ),
      check: t(
        `That is $${sh(P / 101325)}$ atmospheres; ${P > 1e5 ? "the winding must be braced like a pressure vessel" : "small, as the field is modest"}. ✓`,
        `即 $${sh(P / 101325)}$ 个大气压；${P > 1e5 ? "绕组必须像压力容器一样加固" : "很小，因为场不强"}。✓`,
      ),
    };
  },
);

/** maxwellStressTensor teaches the components of the Maxwell stress tensor, the force between the halves of a charged sphere, and magnetic pressure. */
export const maxwellStressTensor: TopicDef = {
  id: "maxwell-stress-tensor",
  title: t("The Maxwell Stress Tensor", "麦克斯韦应力张量"),
  summary: t(
    "Compute components of the Maxwell stress tensor, find the force between the hemispheres of a charged conductor and of a charged ball, and the magnetic pressure B²/(2μ₀) on a solenoid.",
    "计算麦克斯韦应力张量的分量，求带电导体球和带电球体两个半球之间的力，以及螺线管所受的磁压强 B²/(2μ₀)。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["forces-on-conductor-surfaces", "momentum-in-fields-and-radiation-pressure"],
  encompasses: [],
  intro: t(
    `Faraday pictured field lines as stretched rubber bands that also push sideways on one another. Maxwell made the picture exact.

The force on everything inside a closed surface can be found from the fields on that surface alone, through a table of nine numbers: the Maxwell stress tensor. Along a field line it is a tension; across it, a pressure.

In this lesson you compute its components, use it to find how hard the two halves of a charged sphere repel, and find the outward pressure that a magnet's own field exerts on its windings.`,
    `法拉第把场线想象成拉伸的橡皮筋，彼此之间还有侧向的推力。麦克斯韦使这幅图景变得精确。

闭合面内一切物体所受的力，可以只用面上的场求出，办法是一张九个数的表：麦克斯韦应力张量。沿着场线它是张力；垂直于场线，它是压力。

这节课计算它的分量，用它求带电球的两半互相排斥的力，并求磁体自身的场对绕组施加的向外压强。`,
  ),
  knowledgePoints: [tensorKP, hemiKP, magneticPressureKP],
};

// The Clausius–Mossotti equation

/** gasCases are a gas's names, its polarizability volume α/(4πε₀) in units of 10⁻³⁰ m³, and its pressure in atmospheres at 0 °C. */
const gasCases: readonly (readonly [string, string, number, number])[] = [
  ["helium", "氦", 0.205, 1],
  ["neon", "氖", 0.396, 1],
  ["argon", "氩", 1.64, 1],
  ["krypton", "氪", 2.48, 1],
  ["xenon", "氙", 4.04, 1],
  ["hydrogen (H₂)", "氢气（H₂）", 0.8, 1],
  ["nitrogen (N₂)", "氮气（N₂）", 1.74, 1],
  ["oxygen (O₂)", "氧气（O₂）", 1.58, 1],
  ["carbon dioxide", "二氧化碳", 2.91, 1],
  ["methane", "甲烷", 2.59, 1],
  ["argon", "氩", 1.64, 10],
  ["xenon", "氙", 4.04, 5],
];

/** nStp is the number of molecules per cubic metre of a gas at 0 °C and one atmosphere. */
const nStp = 2.69e25;

const cmIntro = (enExtra: string, zhExtra: string): Text =>
  t(
    `A field $\\mathbf{E}$ induces in each atom or molecule a dipole $\\mathbf{p} = \\alpha\\mathbf{E}$, where $\\alpha$ is the polarizability, often quoted as the volume $\\alpha/(4\\pi\\varepsilon_0)$. With $N$ molecules per unit volume the polarization is $\\mathbf{P} = N\\alpha\\mathbf{E}_{\\text{local}}$, where $\\mathbf{E}_{\\text{local}}$ is the field at a molecule from everything **except** itself.

${enExtra}`,
    `电场 $\\mathbf{E}$ 在每个原子或分子中感生偶极矩 $\\mathbf{p} = \\alpha\\mathbf{E}$，$\\alpha$ 是极化率，常以体积 $\\alpha/(4\\pi\\varepsilon_0)$ 给出。每单位体积有 $N$ 个分子时，极化强度为 $\\mathbf{P} = N\\alpha\\mathbf{E}_{\\text{局部}}$，$\\mathbf{E}_{\\text{局部}}$ 是分子所在处由它**以外**的一切产生的场。

${zhExtra}`,
  );

const diluteKP = quantityKP(
  "susceptibility-of-a-dilute-gas",
  t("The susceptibility of a dilute gas", "稀薄气体的极化率"),
  cmIntro(
    `In a dilute gas the molecules are far apart, so the local field is just the applied field, and

$$\\chi_e = \\frac{N\\alpha}{\\varepsilon_0} = 4\\pi N\\,\\frac{\\alpha}{4\\pi\\varepsilon_0},\\qquad \\varepsilon_r = 1 + \\chi_e.$$

At $0\\ ^\\circ\\mathrm{C}$ and one atmosphere a gas has $N = 2.69 \\times 10^{25}\\ \\mathrm{m^{-3}}$, and $N$ grows in proportion to the pressure.

> **Watch out.** From the polarizability **volume**, $\\chi_e = 4\\pi N\\frac{\\alpha}{4\\pi\\varepsilon_0}$: the factor $4\\pi$ stays.`,
    `在稀薄气体中分子相距很远，局部场就是外加场，所以

$$\\chi_e = \\frac{N\\alpha}{\\varepsilon_0} = 4\\pi N\\,\\frac{\\alpha}{4\\pi\\varepsilon_0},\\qquad \\varepsilon_r = 1 + \\chi_e.$$

在 $0\\ ^\\circ\\mathrm{C}$、一个大气压下，气体 $N = 2.69 \\times 10^{25}\\ \\mathrm{m^{-3}}$，$N$ 与压强成正比。

> **注意。** 由极化率**体积**计算时，$\\chi_e = 4\\pi N\\frac{\\alpha}{4\\pi\\varepsilon_0}$：因子 $4\\pi$ 要保留。`,
  ),
  gasCases,
  ([en, zh, vol, atm]) => {
    const N = nStp * atm;
    const chi = 4 * Math.PI * N * vol * 1e-30;
    return {
      prompt: t(
        `The polarizability volume of ${en} is $${vol} \\times 10^{-30}\\ \\mathrm{m^3}$. What is the electric susceptibility $\\chi_e$ of the gas at $0\\ ^\\circ\\mathrm{C}$ and ${atm === 1 ? "one atmosphere" : `$${atm}$ atmospheres`}, where one atmosphere gives $N = 2.69 \\times 10^{25}\\ \\mathrm{m^{-3}}$?`,
        `${zh}的极化率体积为 $${vol} \\times 10^{-30}\\ \\mathrm{m^3}$。在 $0\\ ^\\circ\\mathrm{C}$、${atm === 1 ? "一个大气压" : `$${atm}$ 个大气压`}下（一个大气压时 $N = 2.69 \\times 10^{25}\\ \\mathrm{m^{-3}}$），这种气体的电极化率 $\\chi_e$ 是多少？`,
      ),
      answer: chi,
      unit: "",
      mistakes: [
        miss(N * vol * 1e-30, "χₑ = Nα/ε₀ = 4πN × (polarizability volume): keep the 4π.", "χₑ = Nα/ε₀ = 4πN ×（极化率体积）：保留 4π。"),
        miss(1 + chi, "That is εᵣ; the susceptibility is εᵣ − 1.", "那是 εᵣ；极化率是 εᵣ − 1。"),
        ...(atm !== 1 ? [miss(chi / atm, "N grows in proportion to the pressure.", "N 与压强成正比。")] : []),
      ],
      reason: t(
        `$N = ${sh(N)}\\ \\mathrm{m^{-3}}$, and the local field equals the applied field, so

$$\\chi_e = 4\\pi N\\frac{\\alpha}{4\\pi\\varepsilon_0} = 4\\pi \\times ${sh(N)} \\times ${vol} \\times 10^{-30} \\approx ${sh(chi)}.$$`,
        `$N = ${sh(N)}\\ \\mathrm{m^{-3}}$，局部场等于外加场，所以

$$\\chi_e = 4\\pi N\\frac{\\alpha}{4\\pi\\varepsilon_0} = 4\\pi \\times ${sh(N)} \\times ${vol} \\times 10^{-30} \\approx ${sh(chi)}.$$`,
      ),
      check: t(
        `So $\\varepsilon_r \\approx ${sh(1 + chi, 5)}$: a gas barely changes the field, which is why air is treated as vacuum in capacitors. ✓`,
        `所以 $\\varepsilon_r \\approx ${sh(1 + chi, 5)}$：气体几乎不改变场，这就是电容器中可以把空气当作真空的原因。✓`,
      ),
    };
  },
);

/** liquidCases are a dense substance's names, its molecules per m³, its polarizability volume in 10⁻³⁰ m³, and its measured εᵣ. */
const liquidCases: readonly (readonly [string, string, number, number, number])[] = [
  ["liquid argon", "液氩", 2.1e28, 1.64, 1.5],
  ["liquid nitrogen", "液氮", 1.74e28, 1.74, 1.43],
  ["liquid xenon", "液氙", 1.38e28, 4.04, 1.95],
  ["liquid krypton", "液氪", 1.73e28, 2.48, 1.66],
  ["liquid oxygen", "液氧", 2.15e28, 1.58, 1.5],
  ["liquid methane", "液态甲烷", 1.59e28, 2.59, 1.68],
  ["liquid hydrogen", "液氢", 2.13e28, 0.8, 1.23],
  ["liquid neon", "液氖", 3.6e28, 0.396, 1.19],
  ["solid argon", "固态氩", 2.44e28, 1.64, 1.6],
  ["benzene", "苯", 6.77e27, 10.3, 2.28],
  ["carbon tetrachloride", "四氯化碳", 6.24e27, 10.5, 2.24],
  ["cyclohexane", "环己烷", 5.58e27, 10.9, 2.02],
];

const denseKP = quantityKP(
  "clausius-mossotti-for-a-dense-medium",
  t("The Clausius–Mossotti equation", "克劳修斯–莫索提方程"),
  cmIntro(
    `In a liquid or solid the neighbours' dipoles add to the local field. For molecules in a cubic or random arrangement, $\\mathbf{E}_{\\text{local}} = \\mathbf{E} + \\frac{\\mathbf{P}}{3\\varepsilon_0}$, and solving for $\\varepsilon_r$ gives the **Clausius–Mossotti equation**

$$\\frac{\\varepsilon_r - 1}{\\varepsilon_r + 2} = \\frac{N\\alpha}{3\\varepsilon_0} = \\frac{4\\pi}{3}N\\frac{\\alpha}{4\\pi\\varepsilon_0} \\equiv x,\\qquad \\varepsilon_r = \\frac{1 + 2x}{1 - x}.$$

For small $x$ it reduces to the dilute result $\\varepsilon_r \\approx 1 + 3x$. It works well for nonpolar liquids, linking a molecule's polarizability to the bulk dielectric constant.

> **Watch out.** Do not use $\\varepsilon_r = 1 + N\\alpha/\\varepsilon_0$ for a liquid: the local field makes $\\varepsilon_r$ larger.`,
    `在液体或固体中，邻近分子的偶极子会增强局部场。对于立方排列或无序排列的分子，$\\mathbf{E}_{\\text{局部}} = \\mathbf{E} + \\frac{\\mathbf{P}}{3\\varepsilon_0}$，解出 $\\varepsilon_r$ 得到**克劳修斯–莫索提方程**

$$\\frac{\\varepsilon_r - 1}{\\varepsilon_r + 2} = \\frac{N\\alpha}{3\\varepsilon_0} = \\frac{4\\pi}{3}N\\frac{\\alpha}{4\\pi\\varepsilon_0} \\equiv x,\\qquad \\varepsilon_r = \\frac{1 + 2x}{1 - x}.$$

$x$ 很小时它化为稀薄情形的结果 $\\varepsilon_r \\approx 1 + 3x$。它对非极性液体很适用，把分子的极化率与宏观介电常数联系起来。

> **注意。** 对液体不要用 $\\varepsilon_r = 1 + N\\alpha/\\varepsilon_0$：局部场使 $\\varepsilon_r$ 更大。`,
  ),
  liquidCases,
  ([en, zh, N, vol, measured]) => {
    const x = ((4 * Math.PI) / 3) * N * vol * 1e-30;
    const er = (1 + 2 * x) / (1 - x);
    return {
      prompt: t(
        `${en[0]?.toUpperCase()}${en.slice(1)} has $${sh(N)}$ molecules per cubic metre, each with polarizability volume $${vol} \\times 10^{-30}\\ \\mathrm{m^3}$. What dielectric constant $\\varepsilon_r$ does the Clausius–Mossotti equation predict?`,
        `${zh}每立方米有 $${sh(N)}$ 个分子，每个分子的极化率体积为 $${vol} \\times 10^{-30}\\ \\mathrm{m^3}$。克劳修斯–莫索提方程预言的介电常数 $\\varepsilon_r$ 是多少？`,
      ),
      answer: er,
      unit: "",
      mistakes: [
        miss(
          1 + 3 * x,
          "The dilute formula ignores the neighbours' field; in a liquid use (1 + 2x)/(1 − x).",
          "稀薄公式忽略了邻近分子的场；液体要用 (1 + 2x)/(1 − x)。",
        ),
        miss(
          (1 + 2 * (x / (4 * Math.PI))) / (1 - x / (4 * Math.PI)),
          "x = (4π/3)N × (polarizability volume): keep the 4π.",
          "x = (4π/3)N ×（极化率体积）：保留 4π。",
        ),
        miss((1 + x) / (1 - 2 * x), "εᵣ = (1 + 2x)/(1 − x): check where the 2 goes.", "εᵣ = (1 + 2x)/(1 − x)：看清 2 的位置。"),
      ],
      reason: t(
        `$x = \\frac{4\\pi}{3} \\times ${sh(N)} \\times ${vol} \\times 10^{-30} \\approx ${sh(x)}$.

$$\\varepsilon_r = \\frac{1 + 2x}{1 - x} = \\frac{1 + 2 \\times ${sh(x)}}{1 - ${sh(x)}} \\approx ${sh(er)}.$$`,
        `$x = \\frac{4\\pi}{3} \\times ${sh(N)} \\times ${vol} \\times 10^{-30} \\approx ${sh(x)}$。

$$\\varepsilon_r = \\frac{1 + 2x}{1 - x} = \\frac{1 + 2 \\times ${sh(x)}}{1 - ${sh(x)}} \\approx ${sh(er)}.$$`,
      ),
      check: t(`The measured value is about $${measured}$, close to the prediction. ✓`, `实测值约为 $${measured}$，与预言相近。✓`),
    };
  },
);

const polarizabilityKP = quantityKP(
  "polarizability-from-the-dielectric-constant",
  t("Polarizability from the dielectric constant", "由介电常数求极化率"),
  cmIntro(
    `The Clausius–Mossotti equation can be read backwards: measuring $\\varepsilon_r$ and the number density $N$ of a substance gives the polarizability of one molecule,

$$\\frac{\\alpha}{4\\pi\\varepsilon_0} = \\frac{3}{4\\pi N}\\,\\frac{\\varepsilon_r - 1}{\\varepsilon_r + 2}.$$

This is how polarizabilities of molecules were first measured. The result, about $10^{-30}$ to $10^{-29}\\ \\mathrm{m^3}$, is roughly the molecule's own volume.

> **Watch out.** The denominator is $\\varepsilon_r + 2$, not $\\varepsilon_r$; the dilute formula $\\frac{\\varepsilon_r - 1}{4\\pi N}$ overestimates $\\alpha$ for a liquid.`,
    `克劳修斯–莫索提方程可以反过来用：测出一种物质的 $\\varepsilon_r$ 和数密度 $N$，就得到一个分子的极化率，

$$\\frac{\\alpha}{4\\pi\\varepsilon_0} = \\frac{3}{4\\pi N}\\,\\frac{\\varepsilon_r - 1}{\\varepsilon_r + 2}.$$

分子的极化率最初就是这样测出来的。结果约为 $10^{-30}$ 到 $10^{-29}\\ \\mathrm{m^3}$，大致就是分子本身的体积。

> **注意。** 分母是 $\\varepsilon_r + 2$，不是 $\\varepsilon_r$；对液体用稀薄公式 $\\frac{\\varepsilon_r - 1}{4\\pi N}$ 会高估 $\\alpha$。`,
  ),
  liquidCases,
  ([en, zh, N, vol, measured]) => {
    const a = ((3 / (4 * Math.PI * N)) * (measured - 1)) / (measured + 2);
    return {
      prompt: t(
        `${en[0]?.toUpperCase()}${en.slice(1)} has $${sh(N)}$ molecules per cubic metre and a measured dielectric constant of $${measured}$. Using the Clausius–Mossotti equation, what is the polarizability volume $\\alpha/(4\\pi\\varepsilon_0)$ of one molecule?`,
        `${zh}每立方米有 $${sh(N)}$ 个分子，测得的介电常数为 $${measured}$。用克劳修斯–莫索提方程，一个分子的极化率体积 $\\alpha/(4\\pi\\varepsilon_0)$ 是多少？`,
      ),
      answer: a,
      unit: "m^3",
      mistakes: [
        miss((measured - 1) / (4 * Math.PI * N), "The dilute formula ignores the local field.", "稀薄公式忽略了局部场。"),
        miss(((3 / N) * (measured - 1)) / (measured + 2), "Divide by 4π as well.", "还要除以 4π。"),
        miss(((3 / (4 * Math.PI * N)) * (measured - 1)) / measured, "The denominator is εᵣ + 2.", "分母是 εᵣ + 2。"),
      ],
      reason: t(
        `$\\frac{\\varepsilon_r - 1}{\\varepsilon_r + 2} = \\frac{${sh(measured - 1)}}{${sh(measured + 2)}} \\approx ${sh((measured - 1) / (measured + 2))}$, so

$$\\frac{\\alpha}{4\\pi\\varepsilon_0} = \\frac{3 \\times ${sh((measured - 1) / (measured + 2))}}{4\\pi \\times ${sh(N)}} \\approx ${qv(a, "m^3")}.$$`,
        `$\\frac{\\varepsilon_r - 1}{\\varepsilon_r + 2} = \\frac{${sh(measured - 1)}}{${sh(measured + 2)}} \\approx ${sh((measured - 1) / (measured + 2))}$，所以

$$\\frac{\\alpha}{4\\pi\\varepsilon_0} = \\frac{3 \\times ${sh((measured - 1) / (measured + 2))}}{4\\pi \\times ${sh(N)}} \\approx ${qv(a, "m^3")}.$$`,
      ),
      check: t(
        `Tables give about $${vol} \\times 10^{-30}\\ \\mathrm{m^3}$ for an isolated molecule, close to this. ✓`,
        `表中孤立分子的值约为 $${vol} \\times 10^{-30}\\ \\mathrm{m^3}$，与此相近。✓`,
      ),
    };
  },
);

/** clausiusMossottiEquation teaches the susceptibility of a dilute gas, the Clausius–Mossotti equation for a dense medium, and polarizability from a measured dielectric constant. */
export const clausiusMossottiEquation: TopicDef = {
  id: "clausius-mossotti-equation",
  title: t("The Clausius–Mossotti Equation", "克劳修斯–莫索提方程"),
  summary: t(
    "Find the susceptibility Nα/ε₀ of a dilute gas, predict the dielectric constant of a liquid from (εᵣ − 1)/(εᵣ + 2) = Nα/(3ε₀), and find a molecule's polarizability from a measured εᵣ.",
    "求稀薄气体的极化率 Nα/ε₀，由 (εᵣ − 1)/(εᵣ + 2) = Nα/(3ε₀) 预言液体的介电常数，由测得的 εᵣ 求分子的极化率。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["displacement-field-and-linear-dielectrics"],
  encompasses: [],
  intro: t(
    `A dielectric constant is a property of a whole material; a polarizability belongs to one molecule. How are the two related?

In a gas the answer is simple: add up the molecules' dipoles. In a liquid each molecule also feels the dipoles of its neighbours, which strengthen the field it sees, and the dielectric constant rises faster than the density.

Clausius and Mossotti found the formula that accounts for this. In this lesson you use it both ways: to predict a liquid's dielectric constant from its molecules, and to measure a molecule from its liquid.`,
    `介电常数是整块材料的性质；极化率属于单个分子。两者有什么关系？

在气体中答案很简单：把分子的偶极矩加起来。在液体中，每个分子还感受到邻近分子的偶极子，它们增强了分子所在处的场，所以介电常数比密度增长得更快。

克劳修斯和莫索提找到了考虑这一点的公式。这节课双向使用它：由分子预言液体的介电常数，由液体测出分子的极化率。`,
  ),
  knowledgePoints: [diluteKP, denseKP, polarizabilityKP],
};

// Energy and forces in dielectrics

/** energyCases say whether the capacitor stays connected ("V") or is isolated ("Q"), its empty capacitance in pF, its voltage in V before the slab goes in, and the slab's εᵣ. */
const energyCases: readonly (readonly ["V" | "Q", number, number, number])[] = [
  ["Q", 100, 50, 4],
  ["Q", 20, 200, 2.5],
  ["Q", 500, 12, 6],
  ["Q", 10, 1000, 3],
  ["Q", 250, 100, 5],
  ["Q", 47, 300, 2.2],
  ["V", 100, 50, 4],
  ["V", 20, 200, 2.5],
  ["V", 500, 12, 6],
  ["V", 10, 1000, 3],
  ["V", 250, 100, 5],
  ["V", 47, 300, 2.2],
];

const energyKP = quantityKP(
  "energy-of-a-capacitor-with-a-dielectric",
  t("The energy of a capacitor with a dielectric", "有电介质的电容器的能量"),
  t(
    `In a linear dielectric the energy density of the field is $\\frac{1}{2}\\mathbf{D}\\cdot\\mathbf{E} = \\frac{1}{2}\\varepsilon_r\\varepsilon_0E^{2}$, and a capacitor filled with dielectric has $C = \\varepsilon_rC_0$. What happens to the stored energy $W$ when a slab fills a charged capacitor depends on what is held fixed:

- **isolated** (fixed $Q$): $W = \\frac{Q^{2}}{2C}$ falls to $\\frac{W_0}{\\varepsilon_r}$; the field does work pulling the slab in;
- **connected to a battery** (fixed $V$): $W = \\frac{1}{2}CV^{2}$ rises to $\\varepsilon_rW_0$; the battery supplies twice that rise, half stored and half doing work on the slab.

> **Watch out.** Decide first whether $Q$ or $V$ is fixed: the energy falls in one case and rises in the other.`,
    `在线性电介质中，场的能量密度为 $\\frac{1}{2}\\mathbf{D}\\cdot\\mathbf{E} = \\frac{1}{2}\\varepsilon_r\\varepsilon_0E^{2}$，充满电介质的电容器 $C = \\varepsilon_rC_0$。介质板插满带电电容器时，储存的能量 $W$ 如何变化，取决于保持不变的是什么：

- **孤立**（$Q$ 不变）：$W = \\frac{Q^{2}}{2C}$ 降为 $\\frac{W_0}{\\varepsilon_r}$；场把介质板拉进去时做了功；
- **接在电池上**（$V$ 不变）：$W = \\frac{1}{2}CV^{2}$ 升为 $\\varepsilon_rW_0$；电池提供的能量是这一增量的两倍，一半储存，一半对介质板做功。

> **注意。** 先判断不变的是 $Q$ 还是 $V$：一种情形能量下降，另一种情形上升。`,
  ),
  energyCases,
  ([mode, CpF, V0, er]) => {
    const C0 = CpF * 1e-12;
    const W0 = 0.5 * C0 * V0 * V0;
    const W = mode === "Q" ? W0 / er : W0 * er;
    return {
      prompt: t(
        `A $${CpF}\\ \\mathrm{pF}$ air capacitor is charged to $${V0}\\ \\mathrm{V}$${mode === "Q" ? " and then disconnected" : " and left connected to the battery"}. A slab with $\\varepsilon_r = ${er}$ is slid in until it fills the gap. How much energy is stored in the capacitor then?`,
        `一个 $${CpF}\\ \\mathrm{pF}$ 的空气电容器充电到 $${V0}\\ \\mathrm{V}$，${mode === "Q" ? "然后断开电源" : "并一直接在电池上"}。把 $\\varepsilon_r = ${er}$ 的介质板滑进去，直到填满间隙。此时电容器中储存的能量是多少？`,
      ),
      answer: W,
      unit: "J",
      mistakes: [
        miss(
          mode === "Q" ? W0 * er : W0 / er,
          mode === "Q" ? "With the charge fixed, W = Q²/(2C) falls as C grows." : "With the voltage fixed, W = ½CV² rises as C grows.",
          mode === "Q" ? "电荷不变时，W = Q²/(2C) 随 C 增大而减小。" : "电压不变时，W = ½CV² 随 C 增大而增大。",
        ),
        miss(W0, "The capacitance changes, so the energy does too.", "电容变了，能量也随之改变。"),
        miss(mode === "Q" ? W0 / (er * er) : W0 * er * er, "The energy changes by εᵣ once, not twice.", "能量只变化 εᵣ 倍一次，不是两次。"),
      ],
      reason: t(
        `Before, $W_0 = \\frac{1}{2}C_0V_0^{2} = \\frac{1}{2} \\times ${sh(C0)} \\times ${V0}^{2} = ${sh(W0)}\\ \\mathrm{J}$. ${mode === "Q" ? "The charge stays fixed, so $W = \\frac{Q^{2}}{2\\varepsilon_rC_0} = \\frac{W_0}{\\varepsilon_r}$" : "The voltage stays fixed, so $W = \\frac{1}{2}\\varepsilon_rC_0V_0^{2} = \\varepsilon_rW_0$"}:

$$W = ${mode === "Q" ? `\\frac{${sh(W0)}}{${er}}` : `${er} \\times ${sh(W0)}`} \\approx ${qv(W, "J")}.$$`,
        `之前 $W_0 = \\frac{1}{2}C_0V_0^{2} = \\frac{1}{2} \\times ${sh(C0)} \\times ${V0}^{2} = ${sh(W0)}\\ \\mathrm{J}$。${mode === "Q" ? "电荷不变，所以 $W = \\frac{Q^{2}}{2\\varepsilon_rC_0} = \\frac{W_0}{\\varepsilon_r}$" : "电压不变，所以 $W = \\frac{1}{2}\\varepsilon_rC_0V_0^{2} = \\varepsilon_rW_0$"}：

$$W = ${mode === "Q" ? `\\frac{${sh(W0)}}{${er}}` : `${er} \\times ${sh(W0)}`} \\approx ${qv(W, "J")}.$$`,
      ),
      check: t(
        mode === "Q"
          ? `The energy fell by $${sh(W0 - W)}\\ \\mathrm{J}$, the work the field did pulling the slab in. ✓`
          : `The energy rose by $${sh(W - W0)}\\ \\mathrm{J}$; the battery supplied $${sh(2 * (W - W0))}\\ \\mathrm{J}$, and the rest did work pulling the slab in. ✓`,
        mode === "Q"
          ? `能量减少了 $${sh(W0 - W)}\\ \\mathrm{J}$，正是场把介质板拉进去所做的功。✓`
          : `能量增加了 $${sh(W - W0)}\\ \\mathrm{J}$；电池提供了 $${sh(2 * (W - W0))}\\ \\mathrm{J}$，其余用于把介质板拉进去做功。✓`,
      ),
    };
  },
);

/** slabVCases are the plates' width in cm, the gap in mm, the battery's voltage in V, and the slab's εᵣ. */
const slabVCases: readonly (readonly [number, number, number, number])[] = [
  [10, 1, 1000, 4],
  [20, 2, 5000, 3],
  [5, 0.5, 500, 6],
  [15, 1, 2000, 2.5],
  [30, 5, 20000, 5],
  [8, 0.2, 200, 10],
  [12, 3, 10000, 2],
  [25, 1, 3000, 3.5],
  [10, 0.5, 1500, 8],
  [40, 4, 15000, 2.2],
  [6, 1, 4000, 5],
  [18, 2, 6000, 4.5],
];

const slabVKP = quantityKP(
  "force-on-a-dielectric-slab-at-fixed-voltage",
  t("The force on a dielectric slab at fixed voltage", "电压不变时介质板所受的力"),
  t(
    `A dielectric slab partly inside a parallel-plate capacitor is pulled in by the **fringing field** at the plates' edge. The force is easiest to find from energy. With the slab in a distance $x$, plates of width $w$ and gap $d$, $C(x) = \\frac{\\varepsilon_0w}{d}\\left[\\varepsilon_rx + (l - x)\\right]$. With the battery connected,

$$F = \\frac{1}{2}V^{2}\\frac{dC}{dx} = \\frac{\\varepsilon_0(\\varepsilon_r - 1)wV^{2}}{2d},$$

the same wherever the slab is, until it is fully in.

> **Watch out.** At fixed $V$ the force is $+\\frac{1}{2}V^{2}\\frac{dC}{dx}$, pulling the slab in, even though the stored energy rises: the battery pays for both.`,
    `部分插入平行板电容器的介质板，被极板边缘的**边缘场**拉进去。这个力最容易用能量求出。介质板插入深度为 $x$，极板宽 $w$、间距 $d$ 时，$C(x) = \\frac{\\varepsilon_0w}{d}\\left[\\varepsilon_rx + (l - x)\\right]$。接着电池时，

$$F = \\frac{1}{2}V^{2}\\frac{dC}{dx} = \\frac{\\varepsilon_0(\\varepsilon_r - 1)wV^{2}}{2d},$$

在完全插入之前，无论介质板在哪里，力都相同。

> **注意。** $V$ 不变时力为 $+\\frac{1}{2}V^{2}\\frac{dC}{dx}$，把介质板往里拉，尽管储存的能量在增加：两者都由电池支付。`,
  ),
  slabVCases,
  ([wcm, dmm, V, er]) => {
    const w = wcm / 100;
    const d = dmm / 1000;
    const F = (eps0 * (er - 1) * w * V * V) / (2 * d);
    return {
      prompt: t(
        `Parallel plates $${wcm}\\ \\mathrm{cm}$ wide and $${dmm}\\ \\mathrm{mm}$ apart are held at $${V}\\ \\mathrm{V}$ by a battery. A slab with $\\varepsilon_r = ${er}$ that just fills the gap is partly inserted. With what force is it pulled in? ($${eps0Tex}$)`,
        `宽 $${wcm}\\ \\mathrm{cm}$、间距 $${dmm}\\ \\mathrm{mm}$ 的平行板由电池保持在 $${V}\\ \\mathrm{V}$。一块恰好填满间隙、$\\varepsilon_r = ${er}$ 的介质板部分插入。它被以多大的力拉进去？（$${eps0Tex}$）`,
      ),
      answer: F,
      unit: "N",
      mistakes: [
        miss(
          (eps0 * er * w * V * V) / (2 * d),
          "dC/dx involves εᵣ − 1: the slab replaces air, it does not add to it.",
          "dC/dx 中是 εᵣ − 1：介质板是替换空气，而不是叠加。",
        ),
        miss((eps0 * (er - 1) * w * V * V) / d, "F = ½V² dC/dx: keep the half.", "F = ½V² dC/dx：保留二分之一。"),
        miss((eps0 * (er - 1) * wcm * V * V) / (2 * dmm), "Convert cm and mm to metres.", "要把 cm 和 mm 换成米。"),
      ],
      reason: t(
        `$\\frac{dC}{dx} = \\frac{\\varepsilon_0(\\varepsilon_r - 1)w}{d}$, so

$$F = \\frac{\\varepsilon_0(\\varepsilon_r - 1)wV^{2}}{2d} = \\frac{8.85 \\times 10^{-12} \\times ${sh(er - 1)} \\times ${sh(w)} \\times ${V}^{2}}{2 \\times ${sh(d)}} \\approx ${qv(F, "N")}.$$`,
        `$\\frac{dC}{dx} = \\frac{\\varepsilon_0(\\varepsilon_r - 1)w}{d}$，所以

$$F = \\frac{\\varepsilon_0(\\varepsilon_r - 1)wV^{2}}{2d} = \\frac{8.85 \\times 10^{-12} \\times ${sh(er - 1)} \\times ${sh(w)} \\times ${V}^{2}}{2 \\times ${sh(d)}} \\approx ${qv(F, "N")}.$$`,
      ),
      check: t(
        `The force does not depend on how far in the slab is, nor on the plates' length: only the edge, where the field fringes, pulls. ✓`,
        `力与介质板插入多深无关，也与极板长度无关：起拉动作用的只是场发生弯曲的边缘。✓`,
      ),
    };
  },
);

/** slabQCases are the square plates' side in cm, the gap in mm, the charge in nC, the slab's εᵣ, and how far in it is in cm. */
const slabQCases: readonly (readonly [number, number, number, number, number])[] = [
  [10, 1, 20, 4, 5],
  [10, 1, 20, 4, 2],
  [20, 2, 50, 3, 10],
  [5, 0.5, 5, 6, 1],
  [15, 1, 30, 2.5, 12],
  [30, 5, 100, 5, 15],
  [8, 0.2, 10, 10, 4],
  [12, 3, 40, 2, 3],
  [25, 1, 80, 3.5, 20],
  [10, 0.5, 15, 8, 8],
  [40, 4, 200, 2.2, 10],
  [6, 1, 8, 5, 3],
];

const slabQKP = quantityKP(
  "force-on-a-dielectric-slab-at-fixed-charge",
  t("The force on a dielectric slab at fixed charge", "电荷不变时介质板所受的力"),
  t(
    `If the capacitor is isolated, the charge $Q$ stays fixed and the force is minus the rate of change of the stored energy $W = \\frac{Q^{2}}{2C}$:

$$F = -\\frac{dW}{dx} = \\frac{Q^{2}}{2C^{2}}\\frac{dC}{dx} = \\frac{1}{2}V(x)^{2}\\frac{dC}{dx},$$

where the voltage $V(x) = Q/C(x)$ now **falls** as the slab goes in. For square plates of side $l$, $C(x) = \\frac{\\varepsilon_0l}{d}\\left[\\varepsilon_rx + (l - x)\\right]$ and $\\frac{dC}{dx} = \\frac{\\varepsilon_0(\\varepsilon_r - 1)l}{d}$. The pull weakens as the slab goes deeper.

> **Watch out.** Use the capacitance $C(x)$ at the slab's present position, not the empty capacitance.`,
    `如果电容器是孤立的，电荷 $Q$ 不变，力等于储存能量 $W = \\frac{Q^{2}}{2C}$ 变化率的负值：

$$F = -\\frac{dW}{dx} = \\frac{Q^{2}}{2C^{2}}\\frac{dC}{dx} = \\frac{1}{2}V(x)^{2}\\frac{dC}{dx},$$

其中电压 $V(x) = Q/C(x)$ 随介质板插入而**下降**。对边长为 $l$ 的正方形极板，$C(x) = \\frac{\\varepsilon_0l}{d}\\left[\\varepsilon_rx + (l - x)\\right]$，$\\frac{dC}{dx} = \\frac{\\varepsilon_0(\\varepsilon_r - 1)l}{d}$。介质板插得越深，拉力越弱。

> **注意。** 要用介质板当前位置的电容 $C(x)$，而不是空电容器的电容。`,
  ),
  slabQCases,
  ([lcm, dmm, QnC, er, xcm]) => {
    const l = lcm / 100;
    const d = dmm / 1000;
    const Q = QnC * 1e-9;
    const x = xcm / 100;
    const dC = (eps0 * (er - 1) * l) / d;
    const C = ((eps0 * l) / d) * (er * x + (l - x));
    const C0 = (eps0 * l * l) / d;
    const F = (Q * Q * dC) / (2 * C * C);
    return {
      prompt: t(
        `Square plates of side $${lcm}\\ \\mathrm{cm}$, $${dmm}\\ \\mathrm{mm}$ apart, carry $\\pm${QnC}\\ \\mathrm{nC}$ and are isolated. A slab with $\\varepsilon_r = ${er}$ that fills the gap has been pushed $${xcm}\\ \\mathrm{cm}$ in. With what force is it pulled in now? ($${eps0Tex}$)`,
        `边长 $${lcm}\\ \\mathrm{cm}$、间距 $${dmm}\\ \\mathrm{mm}$ 的正方形极板带 $\\pm${QnC}\\ \\mathrm{nC}$ 电荷，处于孤立状态。一块填满间隙、$\\varepsilon_r = ${er}$ 的介质板已插入 $${xcm}\\ \\mathrm{cm}$。此时它被以多大的力拉进去？（$${eps0Tex}$）`,
      ),
      answer: F,
      unit: "N",
      mistakes: [
        miss(
          (Q * Q * dC) / (2 * C0 * C0),
          "Use C(x) with the slab partly in, not the empty capacitance.",
          "要用介质板部分插入时的 C(x)，而不是空电容器的电容。",
        ),
        miss((Q * Q * ((eps0 * er * l) / d)) / (2 * C * C), "dC/dx = ε₀(εᵣ − 1)l/d.", "dC/dx = ε₀(εᵣ − 1)l/d。"),
        miss((Q * Q * dC) / (C * C), "F = (Q²/2C²) dC/dx: keep the half.", "F = (Q²/2C²) dC/dx：保留二分之一。"),
      ],
      reason: t(
        `$C(x) = \\frac{\\varepsilon_0l}{d}[\\varepsilon_rx + (l - x)] = ${sh(C)}\\ \\mathrm{F}$ and $\\frac{dC}{dx} = \\frac{\\varepsilon_0(\\varepsilon_r - 1)l}{d} = ${sh(dC)}\\ \\mathrm{F/m}$.

$$F = \\frac{Q^{2}}{2C^{2}}\\frac{dC}{dx} = \\frac{(${sh(Q)})^{2} \\times ${sh(dC)}}{2 \\times (${sh(C)})^{2}} \\approx ${qv(F, "N")}.$$`,
        `$C(x) = \\frac{\\varepsilon_0l}{d}[\\varepsilon_rx + (l - x)] = ${sh(C)}\\ \\mathrm{F}$，$\\frac{dC}{dx} = \\frac{\\varepsilon_0(\\varepsilon_r - 1)l}{d} = ${sh(dC)}\\ \\mathrm{F/m}$。

$$F = \\frac{Q^{2}}{2C^{2}}\\frac{dC}{dx} = \\frac{(${sh(Q)})^{2} \\times ${sh(dC)}}{2 \\times (${sh(C)})^{2}} \\approx ${qv(F, "N")}.$$`,
      ),
      check: t(
        `The voltage now is $V = Q/C \\approx ${sh(Q / C)}\\ \\mathrm{V}$, and $\\frac{1}{2}V^{2}\\frac{dC}{dx}$ gives the same force. ✓`,
        `此时电压 $V = Q/C \\approx ${sh(Q / C)}\\ \\mathrm{V}$，$\\frac{1}{2}V^{2}\\frac{dC}{dx}$ 给出相同的力。✓`,
      ),
    };
  },
);

/** energyAndForcesInDielectrics teaches the energy of a capacitor with a dielectric and the force pulling a dielectric slab into a capacitor at fixed voltage and at fixed charge. */
export const energyAndForcesInDielectrics: TopicDef = {
  id: "energy-and-forces-in-dielectrics",
  title: t("Energy and Forces in Dielectrics", "电介质中的能量与力"),
  summary: t(
    "Find a capacitor's energy when a dielectric fills it at fixed charge or fixed voltage, and the force ½V² dC/dx pulling a dielectric slab into a capacitor in each case.",
    "求电介质在电荷不变或电压不变时填满电容器后的能量，以及每种情形下把介质板拉入电容器的力 ½V² dC/dx。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["displacement-field-and-linear-dielectrics"],
  encompasses: [],
  intro: t(
    `Hold a glass plate near the edge of a charged capacitor and it is sucked in. What pulls it? Inside the plates the field is perpendicular to the slab and cannot push it sideways. The pull comes from the fringing field at the edge, which is hard to compute directly.

Energy gives the answer without it. The force is the rate at which the energy changes as the slab moves, taking care of whether a battery holds the voltage or the charge is fixed.

In this lesson you find the energy stored with a dielectric in both cases, and the force on a slab partly inside the plates.`,
    `把玻璃板靠近带电电容器的边缘，它会被吸进去。是什么在拉它？极板之间的场垂直于介质板，不能把它侧向推动。拉力来自边缘的边缘场，而它很难直接计算。

能量可以绕开它给出答案。力就是介质板移动时能量的变化率，只是要注意是电池保持电压，还是电荷保持不变。

这节课求两种情形下有电介质时储存的能量，以及部分插入极板之间的介质板所受的力。`,
  ),
  knowledgePoints: [energyKP, slabVKP, slabQKP],
};

// The uniformly magnetized sphere

/** magSphereCases are a sphere's magnetization in kA/m. */
const magInsideCases: readonly number[] = [100, 250, 400, 800, 1000, 1200, 50, 600, 900, 1500, 30, 700];

const magSphereIntro = (enExtra: string, zhExtra: string): Text =>
  t(
    `A sphere magnetized uniformly with $\\mathbf{M} = M\\hat{\\mathbf{z}}$ has no volume current ($\\nabla \\times \\mathbf{M} = 0$) but a surface current $K = M\\sin\\theta$, just like a spinning charged shell. Its field is

$$\\mathbf{B}_{\\text{in}} = \\frac{2}{3}\\mu_0\\mathbf{M},\\qquad \\mathbf{B}_{\\text{out}} = \\text{the field of a dipole } \\mathbf{m} = \\frac{4}{3}\\pi R^{3}\\mathbf{M}.$$

${enExtra}`,
    `均匀磁化的球 $\\mathbf{M} = M\\hat{\\mathbf{z}}$ 没有体束缚电流（$\\nabla \\times \\mathbf{M} = 0$），但有面电流 $K = M\\sin\\theta$，就像旋转的带电球壳。它的场为

$$\\mathbf{B}_{\\text{内}} = \\frac{2}{3}\\mu_0\\mathbf{M},\\qquad \\mathbf{B}_{\\text{外}} = \\text{磁矩 } \\mathbf{m} = \\frac{4}{3}\\pi R^{3}\\mathbf{M} \\text{ 的偶极场}.$$

${zhExtra}`,
  );

const magInsideKP = quantityKP(
  "field-inside-a-magnetized-sphere",
  t("The field inside a magnetized sphere", "磁化球内的场"),
  magSphereIntro(
    `The field inside is **uniform**, whatever the sphere's size. Then $\\mathbf{H} = \\mathbf{B}/\\mu_0 - \\mathbf{M} = -\\frac{1}{3}\\mathbf{M}$ points against the magnetization: the **demagnetizing field**.

> **Watch out.** Inside a sphere $B = \\frac{2}{3}\\mu_0M$, not $\\mu_0M$: that is the value deep inside a long rod.`,
    `球内的场是**均匀的**，与球的大小无关。于是 $\\mathbf{H} = \\mathbf{B}/\\mu_0 - \\mathbf{M} = -\\frac{1}{3}\\mathbf{M}$，与磁化方向相反：这就是**退磁场**。

> **注意。** 球内 $B = \\frac{2}{3}\\mu_0M$，不是 $\\mu_0M$：后者是长棒深处的值。`,
  ),
  magInsideCases,
  (MkA) => {
    const M = MkA * 1e3;
    const B = (2 / 3) * mu0 * M;
    return {
      prompt: t(
        `A sphere is magnetized uniformly with $M = ${MkA}\\ \\mathrm{kA/m}$. What is the magnetic field $B$ inside it? ($${mu0Tex}$)`,
        `一个球均匀磁化，$M = ${MkA}\\ \\mathrm{kA/m}$。球内的磁场 $B$ 是多少？（$${mu0Tex}$）`,
      ),
      answer: B * 1000,
      unit: "mT",
      mistakes: [
        miss(
          mu0 * M * 1000,
          "μ₀M is the field inside a long rod; a sphere gives two thirds of it.",
          "μ₀M 是长棒内部的场；球只有它的三分之二。",
        ),
        miss((mu0 * M * 1000) / 3, "That is the size of μ₀H inside; B = (2/3)μ₀M.", "那是球内 μ₀H 的大小；B = (2/3)μ₀M。"),
        miss(B, "Give the answer in millitesla.", "答案用毫特斯拉表示。"),
      ],
      reason: t(
        `$$B = \\frac{2}{3}\\mu_0M = \\frac{2}{3} \\times 4\\pi \\times 10^{-7} \\times ${sh(M)} \\approx ${qv(B * 1000, "mT")}.$$`,
        `$$B = \\frac{2}{3}\\mu_0M = \\frac{2}{3} \\times 4\\pi \\times 10^{-7} \\times ${sh(M)} \\approx ${qv(B * 1000, "mT")}.$$`,
      ),
      check: t(
        `$H = -M/3 \\approx ${sh(-M / 3)}\\ \\mathrm{A/m}$, and $\\mu_0(H + M) = \\frac{2}{3}\\mu_0M$ gives the same $B$. ✓`,
        `$H = -M/3 \\approx ${sh(-M / 3)}\\ \\mathrm{A/m}$，$\\mu_0(H + M) = \\frac{2}{3}\\mu_0M$ 给出同样的 $B$。✓`,
      ),
    };
  },
);

/** magOutsideCases are the magnetization in kA/m, the radius in cm, and the distance along the axis in cm. */
const magOutsideCases: readonly (readonly [number, number, number])[] = [
  [800, 1, 2],
  [800, 1, 3],
  [1000, 2, 5],
  [500, 0.5, 1],
  [1200, 1.5, 3],
  [300, 5, 10],
  [900, 0.5, 2],
  [1000, 1, 1.5],
  [600, 3, 12],
  [1100, 0.25, 1],
  [400, 2, 4],
  [700, 1, 5],
];

const magOutsideKP = quantityKP(
  "field-outside-a-magnetized-sphere",
  t("The field outside a magnetized sphere", "磁化球外的场"),
  magSphereIntro(
    `Outside, the field is **exactly** that of a point dipole at the centre. On the axis, at distance $r$ from the centre,

$$B = \\frac{\\mu_0}{4\\pi}\\frac{2m}{r^{3}} = \\frac{\\mu_0m}{2\\pi r^{3}} = \\frac{2}{3}\\mu_0M\\left(\\frac{R}{r}\\right)^{3}.$$

At the pole, $r = R$, it equals the field inside, as the normal component of $\\mathbf{B}$ must be continuous.

> **Watch out.** Measure $r$ from the **centre**, not from the surface.`,
    `在球外，场**恰好**是位于球心的点偶极子的场。在轴上，距球心 $r$ 处，

$$B = \\frac{\\mu_0}{4\\pi}\\frac{2m}{r^{3}} = \\frac{\\mu_0m}{2\\pi r^{3}} = \\frac{2}{3}\\mu_0M\\left(\\frac{R}{r}\\right)^{3}.$$

在极点 $r = R$ 处，它等于球内的场，因为 $\\mathbf{B}$ 的法向分量必须连续。

> **注意。** $r$ 从**球心**量起，不是从表面量起。`,
  ),
  magOutsideCases,
  ([MkA, Rcm, rcm]) => {
    const M = MkA * 1e3;
    const R = Rcm / 100;
    const r = rcm / 100;
    const m = (4 / 3) * Math.PI * R ** 3 * M;
    const B = (mu0 * m) / (2 * Math.PI * r ** 3);
    return {
      prompt: t(
        `A sphere of radius $${Rcm}\\ \\mathrm{cm}$ is magnetized uniformly with $M = ${MkA}\\ \\mathrm{kA/m}$. What is the field $B$ on its axis, $${rcm}\\ \\mathrm{cm}$ from its centre? ($${mu0Tex}$)`,
        `半径 $${Rcm}\\ \\mathrm{cm}$ 的球均匀磁化，$M = ${MkA}\\ \\mathrm{kA/m}$。在它的轴上距球心 $${rcm}\\ \\mathrm{cm}$ 处，场 $B$ 是多少？（$${mu0Tex}$）`,
      ),
      answer: B * 1000,
      unit: "mT",
      mistakes: [
        miss(
          (mu0 * m * 1000) / (4 * Math.PI * r ** 3),
          "On the axis a dipole gives μ₀·2m/(4πr³), twice the side-on value.",
          "在轴上偶极子给出 μ₀·2m/(4πr³)，是侧向值的两倍。",
        ),
        miss((mu0 * m * 1000) / (2 * Math.PI * (r - R) ** 3), "Measure r from the centre, not the surface.", "r 从球心量起，不是从表面。"),
        miss((2 / 3) * mu0 * M * 1000, "That is the field inside; outside it falls as (R/r)³.", "那是球内的场；球外按 (R/r)³ 减小。"),
      ],
      reason: t(
        `$m = \\frac{4}{3}\\pi R^{3}M = \\frac{4}{3}\\pi(${sh(R)})^{3} \\times ${sh(M)} \\approx ${sh(m)}\\ \\mathrm{A \\cdot m^{2}}$. On the axis,

$$B = \\frac{\\mu_0m}{2\\pi r^{3}} = \\frac{4\\pi \\times 10^{-7} \\times ${sh(m)}}{2\\pi(${sh(r)})^{3}} \\approx ${qv(B * 1000, "mT")}.$$`,
        `$m = \\frac{4}{3}\\pi R^{3}M = \\frac{4}{3}\\pi(${sh(R)})^{3} \\times ${sh(M)} \\approx ${sh(m)}\\ \\mathrm{A \\cdot m^{2}}$。在轴上，

$$B = \\frac{\\mu_0m}{2\\pi r^{3}} = \\frac{4\\pi \\times 10^{-7} \\times ${sh(m)}}{2\\pi(${sh(r)})^{3}} \\approx ${qv(B * 1000, "mT")}.$$`,
      ),
      check: t(
        `Equivalently $\\frac{2}{3}\\mu_0M(R/r)^{3} = ${sh((2 / 3) * mu0 * M * 1000)} \\times (${sh(R / r)})^{3}\\ \\mathrm{mT}$, the same. ✓`,
        `等价地，$\\frac{2}{3}\\mu_0M(R/r)^{3} = ${sh((2 / 3) * mu0 * M * 1000)} \\times (${sh(R / r)})^{3}\\ \\mathrm{mT}$，结果相同。✓`,
      ),
    };
  },
);

/** linearSphereCases are a material's names, its susceptibility χₘ, and the applied field B₀ in mT. */
const linearSphereCases: readonly (readonly [string, string, number, number])[] = [
  ["an iron alloy", "一种铁合金", 1000, 2],
  ["a ferrite", "一种铁氧体", 100, 5],
  ["a soft ferrite", "一种软铁氧体", 20, 10],
  ["a steel", "一种钢", 300, 1],
  ["a ferrofluid", "一种磁流体", 2, 50],
  ["a ferrofluid", "一种磁流体", 0.5, 100],
  ["a permalloy", "一种坡莫合金", 5000, 0.5],
  ["a nickel alloy", "一种镍合金", 50, 20],
  ["a magnetite powder", "一种磁铁矿粉", 5, 40],
  ["a composite", "一种复合材料", 10, 30],
  ["a cobalt alloy", "一种钴合金", 200, 3],
  ["a ferrofluid", "一种磁流体", 1, 80],
];

const linearSphereKP = quantityKP(
  "linear-magnetic-sphere-in-a-uniform-field",
  t("A linear magnetic sphere in a uniform field", "匀强场中的线性磁介质球"),
  magSphereIntro(
    `Put a sphere of linear material, $\\mathbf{M} = \\chi_m\\mathbf{H}$, into a uniform field $B_0$. It magnetizes uniformly, and its own field adds to $B_0$. Inside, $H = B_0/\\mu_0 - M/3$, so $M = \\chi_m(B_0/\\mu_0 - M/3)$, which gives

$$M = \\frac{3\\chi_m}{3 + \\chi_m}\\frac{B_0}{\\mu_0},\\qquad B_{\\text{in}} = B_0 + \\frac{2}{3}\\mu_0M = \\frac{3(1 + \\chi_m)}{3 + \\chi_m}B_0.$$

However large $\\chi_m$ becomes, $B_{\\text{in}}$ never exceeds $3B_0$: the demagnetizing field limits it.

> **Watch out.** The field inside is not $(1 + \\chi_m)B_0$; that would hold only for a long rod along the field.`,
    `把线性材料 $\\mathbf{M} = \\chi_m\\mathbf{H}$ 做成的球放入匀强场 $B_0$。它被均匀磁化，自身的场叠加到 $B_0$ 上。球内 $H = B_0/\\mu_0 - M/3$，所以 $M = \\chi_m(B_0/\\mu_0 - M/3)$，由此得到

$$M = \\frac{3\\chi_m}{3 + \\chi_m}\\frac{B_0}{\\mu_0},\\qquad B_{\\text{内}} = B_0 + \\frac{2}{3}\\mu_0M = \\frac{3(1 + \\chi_m)}{3 + \\chi_m}B_0.$$

无论 $\\chi_m$ 多大，$B_{\\text{内}}$ 都不超过 $3B_0$：退磁场限制了它。

> **注意。** 球内的场不是 $(1 + \\chi_m)B_0$；那只对沿场方向的长棒成立。`,
  ),
  linearSphereCases,
  ([en, zh, chi, B0mT]) => {
    const Bin = ((3 * (1 + chi)) / (3 + chi)) * B0mT;
    return {
      prompt: t(
        `A sphere of ${en} with susceptibility $\\chi_m = ${chi}$ is placed in a uniform field $B_0 = ${B0mT}\\ \\mathrm{mT}$. Treating it as linear, what is the field inside it?`,
        `用${zh}做成的球，磁化率 $\\chi_m = ${chi}$，放在匀强场 $B_0 = ${B0mT}\\ \\mathrm{mT}$ 中。把它当作线性材料，球内的场是多少？`,
      ),
      answer: Bin,
      unit: "mT",
      mistakes: [
        miss((1 + chi) * B0mT, "(1 + χ)B₀ ignores the demagnetizing field of the sphere.", "(1 + χ)B₀ 忽略了球的退磁场。"),
        miss(B0mT * (1 + (2 / 3) * chi), "M is not χH₀: the sphere's own H reduces it.", "M 不是 χH₀：球自身的 H 会减小它。"),
        miss(((3 * chi) / (3 + chi)) * B0mT, "Add the applied field: B = B₀ + (2/3)μ₀M.", "要加上外场：B = B₀ + (2/3)μ₀M。"),
      ],
      reason: t(
        `$$B_{\\text{in}} = \\frac{3(1 + \\chi_m)}{3 + \\chi_m}B_0 = \\frac{3 \\times ${sh(1 + chi)}}{${sh(3 + chi)}} \\times ${B0mT} \\approx ${qv(Bin, "mT")}.$$`,
        `$$B_{\\text{内}} = \\frac{3(1 + \\chi_m)}{3 + \\chi_m}B_0 = \\frac{3 \\times ${sh(1 + chi)}}{${sh(3 + chi)}} \\times ${B0mT} \\approx ${qv(Bin, "mT")}.$$`,
      ),
      check: t(
        `The field is $${sh(Bin / B0mT)}$ times $B_0$, between $1$ and the limit $3$. ✓`,
        `场是 $B_0$ 的 $${sh(Bin / B0mT)}$ 倍，在 $1$ 与极限 $3$ 之间。✓`,
      ),
    };
  },
);

/** uniformlyMagnetizedSphere teaches the field inside and outside a uniformly magnetized sphere and a linear magnetic sphere in a uniform field. */
export const uniformlyMagnetizedSphere: TopicDef = {
  id: "uniformly-magnetized-sphere",
  title: t("The Uniformly Magnetized Sphere", "均匀磁化球"),
  summary: t(
    "Find the uniform field (2/3)μ₀M inside a magnetized sphere and the dipole field μ₀m/(2πr³) on its axis outside, and the field 3(1 + χ)B₀/(3 + χ) inside a linear magnetic sphere in a uniform field.",
    "求磁化球内的匀强场 (2/3)μ₀M 和球外轴上的偶极场 μ₀m/(2πr³)，以及匀强场中线性磁介质球内的场 3(1 + χ)B₀/(3 + χ)。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["h-field-and-linear-magnetic-materials"],
  encompasses: [],
  intro: t(
    `A magnetized sphere is the simplest permanent magnet to solve exactly, and a good model of a planet's core, a magnetic bead, or a single magnetic domain.

Its bound currents flow round it like those on a spinning charged shell. The result is remarkable: inside, a perfectly uniform field; outside, exactly the field of a point dipole.

In this lesson you find both, and then let the sphere be magnetized by an outside field, which shows how a body's shape limits how strongly it can be magnetized.`,
    `磁化球是能精确求解的最简单的永磁体，也是行星内核、磁性小珠或单个磁畴的好模型。

它的束缚电流绕着它流动，就像旋转带电球壳上的电流。结果很漂亮：球内是完全均匀的场；球外恰好是点偶极子的场。

这节课求出这两者，然后让球被外场磁化，看物体的形状如何限制它被磁化的程度。`,
  ),
  knowledgePoints: [magInsideKP, magOutsideKP, linearSphereKP],
};

// Ohm's law and charge relaxation

/** materials lists a material's names, its conductivity in S/m and its εᵣ. */
const materials: Record<string, readonly [string, string, number, number]> = {
  copper: ["copper", "铜", 5.96e7, 1],
  seawater: ["seawater", "海水", 4.8, 80],
  glass: ["glass", "玻璃", 1e-12, 5],
  water: ["distilled water", "蒸馏水", 5.5e-6, 80],
  silicon: ["pure silicon", "纯硅", 4.3e-4, 11.7],
  teflon: ["teflon", "聚四氟乙烯", 1e-23, 2.1],
  soil: ["moist soil", "潮湿土壤", 0.01, 15],
  germanium: ["pure germanium", "纯锗", 2.2, 16],
  quartz: ["fused quartz", "熔融石英", 1e-17, 3.8],
  wood: ["dry wood", "干木头", 1e-14, 3],
  rubber: ["rubber", "橡胶", 1e-13, 3],
  ice: ["ice", "冰", 1e-8, 3.2],
};
/** mat looks up a material, failing loudly if the key is missing. */
const mat = (k: string): readonly [string, string, number, number] => {
  const m = materials[k];
  if (!m) throw new Error(`unknown material ${k}`);
  return m;
};

const relaxIntro = (enExtra: string, zhExtra: string): Text =>
  t(
    `In most materials the current density is proportional to the field, $\\mathbf{J} = \\sigma\\mathbf{E}$: **Ohm's law**, with conductivity $\\sigma$ in $\\mathrm{S/m}$. Combined with charge conservation $\\nabla\\cdot\\mathbf{J} = -\\partial\\rho/\\partial t$ and Gauss's law $\\nabla\\cdot\\mathbf{E} = \\rho/\\varepsilon$, a free charge placed inside a material obeys

$$\\frac{\\partial\\rho}{\\partial t} = -\\frac{\\sigma}{\\varepsilon}\\rho,\\qquad \\rho(t) = \\rho_0e^{-t/\\tau},\\qquad \\tau = \\frac{\\varepsilon}{\\sigma} = \\frac{\\varepsilon_r\\varepsilon_0}{\\sigma}.$$

The charge flows to the surface in the **relaxation time** $\\tau$.

${enExtra}`,
    `在大多数材料中，电流密度与场成正比，$\\mathbf{J} = \\sigma\\mathbf{E}$：这就是**欧姆定律**，电导率 $\\sigma$ 的单位是 $\\mathrm{S/m}$。与电荷守恒 $\\nabla\\cdot\\mathbf{J} = -\\partial\\rho/\\partial t$ 和高斯定律 $\\nabla\\cdot\\mathbf{E} = \\rho/\\varepsilon$ 结合，放入材料内部的自由电荷满足

$$\\frac{\\partial\\rho}{\\partial t} = -\\frac{\\sigma}{\\varepsilon}\\rho,\\qquad \\rho(t) = \\rho_0e^{-t/\\tau},\\qquad \\tau = \\frac{\\varepsilon}{\\sigma} = \\frac{\\varepsilon_r\\varepsilon_0}{\\sigma}.$$

电荷在**弛豫时间** $\\tau$ 内流到表面。

${zhExtra}`,
  );

/** relaxCases are material keys. */
const relaxCases: readonly string[] = [
  "copper",
  "seawater",
  "glass",
  "water",
  "silicon",
  "teflon",
  "soil",
  "germanium",
  "quartz",
  "wood",
  "rubber",
  "ice",
];

const relaxKP = quantityKP(
  "charge-relaxation-time",
  t("The charge relaxation time", "电荷弛豫时间"),
  relaxIntro(
    `It ranges from about $10^{-19}\\ \\mathrm{s}$ in copper (where in practice collisions, not $\\tau$, limit the speed) to days or years in good insulators.

> **Watch out.** $\\tau = \\varepsilon/\\sigma$: a **better** conductor relaxes **faster**.`,
    `它从铜中约 $10^{-19}\\ \\mathrm{s}$（实际上限制速度的是碰撞，而不是 $\\tau$）到良好绝缘体中的几天甚至几年不等。

> **注意。** $\\tau = \\varepsilon/\\sigma$：导电性**越好**，弛豫**越快**。`,
  ),
  relaxCases,
  (k) => {
    const [en, zh, sigma, er] = mat(k);
    const tau = (er * eps0) / sigma;
    return {
      prompt: t(
        `${en[0]?.toUpperCase()}${en.slice(1)} has conductivity $${sh(sigma)}\\ \\mathrm{S/m}$ and $\\varepsilon_r = ${er}$. How long does free charge placed inside it take to fall to $1/e$ of its value? ($${eps0Tex}$)`,
        `${zh}的电导率为 $${sh(sigma)}\\ \\mathrm{S/m}$，$\\varepsilon_r = ${er}$。放在它内部的自由电荷要多长时间减少到原来的 $1/e$？（$${eps0Tex}$）`,
      ),
      answer: tau,
      unit: "s",
      mistakes: [
        miss(sigma / (er * eps0), "τ = ε/σ, not σ/ε.", "τ = ε/σ，不是 σ/ε。"),
        ...(er !== 1 ? [miss(eps0 / sigma, "Use the material's permittivity εᵣε₀.", "要用材料的介电常数 εᵣε₀。")] : []),
        miss(tau * Math.LN2, "That is the half-life; the 1/e time is τ itself.", "那是半衰期；降到 1/e 的时间就是 τ。"),
      ],
      reason: t(
        `$$\\tau = \\frac{\\varepsilon_r\\varepsilon_0}{\\sigma} = \\frac{${er} \\times 8.85 \\times 10^{-12}}{${sh(sigma)}} \\approx ${qv(tau, "s")}.$$`,
        `$$\\tau = \\frac{\\varepsilon_r\\varepsilon_0}{\\sigma} = \\frac{${er} \\times 8.85 \\times 10^{-12}}{${sh(sigma)}} \\approx ${qv(tau, "s")}.$$`,
      ),
      check: t(
        tau < 1e-6
          ? `So fast that charge in ${en} is always on the surface, as for a conductor. ✓`
          : tau > 1
            ? `Slow: charge placed in ${en} stays put, as in an insulator. ✓`
            : `In between: ${en} behaves as a conductor at low frequencies and an insulator at high ones. ✓`,
        tau < 1e-6
          ? `快到${zh}中的电荷总在表面上，与导体一样。✓`
          : tau > 1
            ? `很慢：放进${zh}的电荷停在原处，与绝缘体一样。✓`
            : `介于两者之间：${zh}在低频时像导体，在高频时像绝缘体。✓`,
      ),
    };
  },
);

/** resistCases are a material key and a capacitance in pF between two electrodes. */
const resistCases: readonly (readonly [string, number])[] = [
  ["seawater", 100],
  ["water", 50],
  ["soil", 20],
  ["silicon", 10],
  ["glass", 5],
  ["germanium", 200],
  ["ice", 30],
  ["seawater", 1],
  ["water", 500],
  ["soil", 1000],
  ["rubber", 15],
  ["wood", 8],
];

const resistKP = quantityKP(
  "resistance-from-capacitance",
  t("Resistance from capacitance", "由电容求电阻"),
  relaxIntro(
    `The same fields govern capacitance and resistance. For two electrodes of any shape embedded in a uniform material, $C = \\varepsilon\\frac{\\oint \\mathbf{E}\\cdot d\\mathbf{a}}{V}$ and $\\frac{1}{R} = \\sigma\\frac{\\oint \\mathbf{E}\\cdot d\\mathbf{a}}{V}$, so

$$RC = \\frac{\\varepsilon}{\\sigma} = \\tau.$$

Measuring one gives the other, whatever the geometry.

> **Watch out.** Use the capacitance with the material filling the space, $\\varepsilon = \\varepsilon_r\\varepsilon_0$.`,
    `电容与电阻由同样的场决定。对于埋在均匀材料中的任意形状的两个电极，$C = \\varepsilon\\frac{\\oint \\mathbf{E}\\cdot d\\mathbf{a}}{V}$，$\\frac{1}{R} = \\sigma\\frac{\\oint \\mathbf{E}\\cdot d\\mathbf{a}}{V}$，所以

$$RC = \\frac{\\varepsilon}{\\sigma} = \\tau.$$

测出一个就得到另一个，与几何形状无关。

> **注意。** 电容要用材料充满空间时的值，$\\varepsilon = \\varepsilon_r\\varepsilon_0$。`,
  ),
  resistCases,
  ([k, CpF]) => {
    const [en, zh, sigma, er] = mat(k);
    const C = CpF * 1e-12;
    const R = (er * eps0) / (sigma * C);
    return {
      prompt: t(
        `Two electrodes are buried in ${en} ($\\sigma = ${sh(sigma)}\\ \\mathrm{S/m}$, $\\varepsilon_r = ${er}$). The capacitance between them is $${CpF}\\ \\mathrm{pF}$. What is the resistance between them? ($${eps0Tex}$)`,
        `两个电极埋在${zh}中（$\\sigma = ${sh(sigma)}\\ \\mathrm{S/m}$，$\\varepsilon_r = ${er}$）。它们之间的电容为 $${CpF}\\ \\mathrm{pF}$。它们之间的电阻是多少？（$${eps0Tex}$）`,
      ),
      answer: R,
      unit: "Ω",
      mistakes: [
        miss(eps0 / (sigma * C), "Use ε = εᵣε₀ of the material.", "要用材料的 ε = εᵣε₀。"),
        miss((sigma * C) / (er * eps0), "R = ε/(σC), not σC/ε.", "R = ε/(σC)，不是 σC/ε。"),
        miss((er * eps0) / (sigma * CpF), "Convert pF to F.", "要把 pF 换成 F。"),
      ],
      reason: t(
        `$RC = \\varepsilon/\\sigma$, so

$$R = \\frac{\\varepsilon_r\\varepsilon_0}{\\sigma C} = \\frac{${er} \\times 8.85 \\times 10^{-12}}{${sh(sigma)} \\times ${sh(C)}} \\approx ${qv(R, "Ω")}.$$`,
        `$RC = \\varepsilon/\\sigma$，所以

$$R = \\frac{\\varepsilon_r\\varepsilon_0}{\\sigma C} = \\frac{${er} \\times 8.85 \\times 10^{-12}}{${sh(sigma)} \\times ${sh(C)}} \\approx ${qv(R, "Ω")}.$$`,
      ),
      check: t(
        `$RC = ${sh(R * C)}\\ \\mathrm{s}$, the relaxation time of ${en}. ✓`,
        `$RC = ${sh(R * C)}\\ \\mathrm{s}$，正是${zh}的弛豫时间。✓`,
      ),
    };
  },
);

/** crossCases are material keys for the crossover frequency. */
const crossCases: readonly string[] = [
  "seawater",
  "water",
  "silicon",
  "soil",
  "germanium",
  "ice",
  "seawater",
  "soil",
  "water",
  "germanium",
  "silicon",
  "ice",
];
/** crossAsk says, for each crossover case, the frequency in Hz at which to compare conduction and displacement currents, or 0 to ask for the crossover itself. */
const crossAsk: readonly number[] = [0, 0, 0, 0, 0, 0, 1e9, 1e6, 1e3, 1e12, 1e9, 1e6];

const crossKP = quantityKP(
  "conductor-or-insulator-by-frequency",
  t("Conductor or insulator by frequency", "随频率而定的导体或绝缘体"),
  relaxIntro(
    `In a field oscillating at angular frequency $\\omega$, the conduction current $\\sigma E$ competes with the displacement current $\\varepsilon\\,\\partial E/\\partial t$, of size $\\omega\\varepsilon E$. Their ratio is

$$\\frac{J_{\\text{cond}}}{J_{\\text{disp}}} = \\frac{\\sigma}{\\omega\\varepsilon} = \\frac{1}{\\omega\\tau}.$$

The material acts as a **conductor** below the crossover frequency $f_c = \\frac{\\sigma}{2\\pi\\varepsilon}$ and as an **insulator** above it.

> **Watch out.** The crossover uses $\\omega = 2\\pi f$: $f_c = \\frac{1}{2\\pi\\tau}$, not $\\frac{1}{\\tau}$.`,
    `在角频率为 $\\omega$ 的振荡场中，传导电流 $\\sigma E$ 与大小为 $\\omega\\varepsilon E$ 的位移电流 $\\varepsilon\\,\\partial E/\\partial t$ 相竞争。两者之比为

$$\\frac{J_{\\text{传导}}}{J_{\\text{位移}}} = \\frac{\\sigma}{\\omega\\varepsilon} = \\frac{1}{\\omega\\tau}.$$

在交叉频率 $f_c = \\frac{\\sigma}{2\\pi\\varepsilon}$ 以下材料表现为**导体**，以上表现为**绝缘体**。

> **注意。** 交叉频率用 $\\omega = 2\\pi f$：$f_c = \\frac{1}{2\\pi\\tau}$，不是 $\\frac{1}{\\tau}$。`,
  ),
  crossCases.map((k, i) => [k, crossAsk[i] ?? 0] as const),
  ([k, f]) => {
    const [en, zh, sigma, er] = mat(k);
    const eps = er * eps0;
    if (f === 0) {
      const fc = sigma / (2 * Math.PI * eps);
      return {
        prompt: t(
          `${en[0]?.toUpperCase()}${en.slice(1)} has $\\sigma = ${sh(sigma)}\\ \\mathrm{S/m}$ and $\\varepsilon_r = ${er}$. At what frequency are its conduction and displacement currents equal? ($${eps0Tex}$)`,
          `${zh}的 $\\sigma = ${sh(sigma)}\\ \\mathrm{S/m}$，$\\varepsilon_r = ${er}$。在什么频率下它的传导电流与位移电流相等？（$${eps0Tex}$）`,
        ),
        answer: fc,
        unit: "Hz",
        mistakes: [
          miss(sigma / eps, "σ/ε is the angular frequency; divide by 2π.", "σ/ε 是角频率；还要除以 2π。"),
          miss(sigma / (2 * Math.PI * eps0), "Use the material's permittivity εᵣε₀.", "要用材料的介电常数 εᵣε₀。"),
          miss((2 * Math.PI * eps) / sigma, "f = σ/(2πε), not its inverse.", "f = σ/(2πε)，不是它的倒数。"),
        ],
        reason: t(
          `The two are equal when $\\omega\\varepsilon = \\sigma$:

$$f_c = \\frac{\\sigma}{2\\pi\\varepsilon_r\\varepsilon_0} = \\frac{${sh(sigma)}}{2\\pi \\times ${er} \\times 8.85 \\times 10^{-12}} \\approx ${qv(fc, "Hz")}.$$`,
          `当 $\\omega\\varepsilon = \\sigma$ 时两者相等：

$$f_c = \\frac{\\sigma}{2\\pi\\varepsilon_r\\varepsilon_0} = \\frac{${sh(sigma)}}{2\\pi \\times ${er} \\times 8.85 \\times 10^{-12}} \\approx ${qv(fc, "Hz")}.$$`,
        ),
        check: t(
          `Below $${sh(fc)}\\ \\mathrm{Hz}$ ${en} conducts; above it, it acts as a dielectric. ✓`,
          `在 $${sh(fc)}\\ \\mathrm{Hz}$ 以下${zh}导电；在它以上，表现为电介质。✓`,
        ),
      };
    }
    const ratio = sigma / (2 * Math.PI * f * eps);
    return {
      prompt: t(
        `${en[0]?.toUpperCase()}${en.slice(1)} has $\\sigma = ${sh(sigma)}\\ \\mathrm{S/m}$ and $\\varepsilon_r = ${er}$. In a field oscillating at $${sh(f)}\\ \\mathrm{Hz}$, what is the ratio of the conduction current to the displacement current? ($${eps0Tex}$)`,
        `${zh}的 $\\sigma = ${sh(sigma)}\\ \\mathrm{S/m}$，$\\varepsilon_r = ${er}$。在频率为 $${sh(f)}\\ \\mathrm{Hz}$ 的振荡场中，传导电流与位移电流之比是多少？（$${eps0Tex}$）`,
      ),
      answer: ratio,
      unit: "",
      mistakes: [
        miss(sigma / (f * eps), "Use ω = 2πf.", "要用 ω = 2πf。"),
        miss(1 / ratio, "That is displacement over conduction.", "那是位移电流比传导电流。"),
        miss(sigma / (2 * Math.PI * f * eps0), "Use the material's permittivity εᵣε₀.", "要用材料的介电常数 εᵣε₀。"),
      ],
      reason: t(
        `$$\\frac{J_{\\text{cond}}}{J_{\\text{disp}}} = \\frac{\\sigma}{2\\pi f\\varepsilon_r\\varepsilon_0} = \\frac{${sh(sigma)}}{2\\pi \\times ${sh(f)} \\times ${er} \\times 8.85 \\times 10^{-12}} \\approx ${sh(ratio)}.$$`,
        `$$\\frac{J_{\\text{传导}}}{J_{\\text{位移}}} = \\frac{\\sigma}{2\\pi f\\varepsilon_r\\varepsilon_0} = \\frac{${sh(sigma)}}{2\\pi \\times ${sh(f)} \\times ${er} \\times 8.85 \\times 10^{-12}} \\approx ${sh(ratio)}.$$`,
      ),
      check: t(
        ratio > 1
          ? `More than 1: at this frequency ${en} behaves as a conductor. ✓`
          : `Less than 1: at this frequency ${en} behaves as a dielectric. ✓`,
        ratio > 1 ? `大于 1：在这个频率下${zh}表现为导体。✓` : `小于 1：在这个频率下${zh}表现为电介质。✓`,
      ),
    };
  },
);

/** ohmsLawAndChargeRelaxation teaches Ohm's law J = σE, the charge relaxation time ε/σ, resistance from capacitance, and the frequency that divides conductors from insulators. */
export const ohmsLawAndChargeRelaxation: TopicDef = {
  id: "ohms-law-and-charge-relaxation",
  title: t("Ohm's Law and Charge Relaxation", "欧姆定律与电荷弛豫"),
  summary: t(
    "Find how fast free charge inside a material flows to its surface, τ = ε/σ, the resistance between electrodes from their capacitance, RC = ε/σ, and the frequency σ/(2πε) dividing conduction from displacement current.",
    "求材料内部自由电荷流到表面的快慢 τ = ε/σ，由电容求电极间的电阻 RC = ε/σ，以及区分传导电流与位移电流的频率 σ/(2πε)。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["lorentz-force-and-current-density", "gausss-law-in-differential-form"],
  encompasses: [],
  intro: t(
    `Why does charge on a conductor always end up on its surface, and how quickly? Ohm's law in its local form, $\\mathbf{J} = \\sigma\\mathbf{E}$, together with Gauss's law and charge conservation, gives the answer: exponentially, with a time set by the ratio of permittivity to conductivity.

That one time, $\\varepsilon/\\sigma$, also links the resistance and capacitance of any pair of electrodes, and decides whether a material conducts or insulates at a given frequency: seawater is a conductor to radio waves but a dielectric to light.

In this lesson you compute it and use it all three ways.`,
    `为什么导体上的电荷总是跑到表面上，又有多快？局部形式的欧姆定律 $\\mathbf{J} = \\sigma\\mathbf{E}$，加上高斯定律和电荷守恒，给出了答案：按指数衰减，时间由介电常数与电导率之比决定。

这一个时间 $\\varepsilon/\\sigma$，还联系着任何一对电极的电阻与电容，并决定材料在给定频率下是导电还是绝缘：海水对无线电波是导体，对光却是电介质。

这节课计算它，并从这三方面使用它。`,
  ),
  knowledgePoints: [relaxKP, resistKP, crossKP],
};

// Dispersion in dielectrics

/** lorentzCases are electrons per m³ taking part, the resonance wavelength in nm, and the light's wavelength in nm. */
const lorentzCases: readonly (readonly [number, number, number])[] = [
  [5.4e25, 100, 400],
  [5.4e25, 100, 300],
  [2.7e25, 80, 250],
  [1e26, 120, 500],
  [2.7e25, 60, 200],
  [5.4e25, 100, 200],
  [8e25, 90, 350],
  [1.6e26, 110, 400],
  [2.7e25, 100, 150],
  [4e25, 70, 280],
  [5.4e25, 120, 360],
  [1.1e26, 85, 300],
];

const dispersionIntro = (enExtra: string, zhExtra: string): Text =>
  t(
    `In a dielectric the electrons are bound to their molecules like masses on springs, with a natural frequency $\\omega_0$. Light drives them, and the dipoles they form change the wave's speed: $n = c/v$ depends on the frequency. This is **dispersion**, and it is why a prism separates colours.

${enExtra}`,
    `在电介质中，电子像弹簧上的质量一样被束缚在分子上，有固有频率 $\\omega_0$。光驱动它们，它们形成的偶极子改变了波的速度：$n = c/v$ 随频率变化。这就是**色散**，也是棱镜能把颜色分开的原因。

${zhExtra}`,
  );

const lorentzKP = quantityKP(
  "lorentz-model-of-the-index",
  t("The Lorentz model of the index", "折射率的洛伦兹模型"),
  dispersionIntro(
    `With $N$ electrons per unit volume, and ignoring damping, the driven dipoles give

$$n - 1 \\approx \\frac{Nq^{2}}{2m\\varepsilon_0(\\omega_0^{2} - \\omega^{2})},\\qquad \\omega = \\frac{2\\pi c}{\\lambda}.$$

Below the resonance $n$ **rises** with frequency, so blue light bends more than red: **normal dispersion**. Very near $\\omega_0$, damping takes over and $n$ falls with frequency: **anomalous dispersion**, together with strong absorption. Gases and glass have their resonances in the ultraviolet, so across visible light their dispersion is normal.

> **Watch out.** Use angular frequencies, $\\omega = 2\\pi c/\\lambda$, not $c/\\lambda$; the factor $2\\pi$ is squared.`,
    `每单位体积有 $N$ 个电子，忽略阻尼时，受迫偶极子给出

$$n - 1 \\approx \\frac{Nq^{2}}{2m\\varepsilon_0(\\omega_0^{2} - \\omega^{2})},\\qquad \\omega = \\frac{2\\pi c}{\\lambda}.$$

在共振频率以下，$n$ 随频率**增大**，所以蓝光比红光偏折得多：这是**正常色散**。非常靠近 $\\omega_0$ 时阻尼起主要作用，$n$ 随频率减小：这是**反常色散**，同时伴有强烈吸收。气体和玻璃的共振在紫外区，所以在可见光范围内它们的色散是正常的。

> **注意。** 要用角频率 $\\omega = 2\\pi c/\\lambda$，不是 $c/\\lambda$；因子 $2\\pi$ 要平方。`,
  ),
  lorentzCases,
  ([N, l0, l]) => {
    const w0 = (2 * Math.PI * c) / (l0 * 1e-9);
    const w = (2 * Math.PI * c) / (l * 1e-9);
    const k = (N * e * e) / (2 * me * eps0);
    const n1 = k / (w0 * w0 - w * w);
    return {
      prompt: t(
        `In a gas, $${sh(N)}$ electrons per cubic metre are bound with a resonance at $\\lambda_0 = ${l0}\\ \\mathrm{nm}$. Ignoring damping, what is $n - 1$ for light of wavelength $${l}\\ \\mathrm{nm}$? ($e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$, $m_e = 9.11 \\times 10^{-31}\\ \\mathrm{kg}$, $${eps0Tex}$, $c = 3 \\times 10^{8}\\ \\mathrm{m/s}$)`,
        `某气体中每立方米有 $${sh(N)}$ 个束缚电子，共振波长 $\\lambda_0 = ${l0}\\ \\mathrm{nm}$。忽略阻尼，对波长 $${l}\\ \\mathrm{nm}$ 的光，$n - 1$ 是多少？（$e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$，$m_e = 9.11 \\times 10^{-31}\\ \\mathrm{kg}$，$${eps0Tex}$，$c = 3 \\times 10^{8}\\ \\mathrm{m/s}$）`,
      ),
      answer: n1,
      unit: "",
      mistakes: [
        miss(k / (w0 * w0), "Keep ω² in the denominator: n depends on the light's frequency.", "分母中要保留 ω²：n 取决于光的频率。"),
        miss((2 * k) / (w0 * w0 - w * w), "n − 1 is half of Nq²/(mε₀(ω₀² − ω²)).", "n − 1 是 Nq²/(mε₀(ω₀² − ω²)) 的一半。"),
        miss(n1 * 4 * Math.PI * Math.PI, "Use ω = 2πc/λ, not c/λ.", "要用 ω = 2πc/λ，不是 c/λ。"),
      ],
      reason: t(
        `$\\omega_0 = 2\\pi c/\\lambda_0 = ${sh(w0)}\\ \\mathrm{s^{-1}}$ and $\\omega = 2\\pi c/\\lambda = ${sh(w)}\\ \\mathrm{s^{-1}}$. Then $\\frac{Nq^{2}}{2m\\varepsilon_0} = ${sh(k)}\\ \\mathrm{s^{-2}}$, and

$$n - 1 = \\frac{${sh(k)}}{(${sh(w0)})^{2} - (${sh(w)})^{2}} \\approx ${sh(n1)}.$$`,
        `$\\omega_0 = 2\\pi c/\\lambda_0 = ${sh(w0)}\\ \\mathrm{s^{-1}}$，$\\omega = 2\\pi c/\\lambda = ${sh(w)}\\ \\mathrm{s^{-1}}$。于是 $\\frac{Nq^{2}}{2m\\varepsilon_0} = ${sh(k)}\\ \\mathrm{s^{-2}}$，

$$n - 1 = \\frac{${sh(k)}}{(${sh(w0)})^{2} - (${sh(w)})^{2}} \\approx ${sh(n1)}.$$`,
      ),
      check: t(
        `Positive and small, as for a gas; a shorter wavelength, closer to the resonance, would make it larger. ✓`,
        `为正且很小，与气体相符；波长更短、更接近共振时，它会更大。✓`,
      ),
    };
  },
);

/** cauchyGlasses are a material's names and its Cauchy coefficients A and B, with B in nm². */
const cauchyGlasses: readonly (readonly [string, string, number, number])[] = [
  ["a borosilicate crown glass", "一种硼硅酸盐冕牌玻璃", 1.5046, 4200],
  ["fused silica", "熔融石英", 1.458, 3540],
  ["a light flint glass", "一种轻火石玻璃", 1.56, 7000],
  ["a dense flint glass", "一种重火石玻璃", 1.728, 13420],
  ["acrylic", "亚克力", 1.4795, 4400],
  ["a barium crown glass", "一种钡冕牌玻璃", 1.555, 5000],
];
/** cauchyN is the index A + B/λ² at a wavelength in nm. */
const cauchyN = (A: number, B: number, l: number): number => A + B / (l * l);

/** spreadCases are a glass's index in cauchyGlasses and two wavelengths in nm. */
const spreadCases: readonly (readonly [number, number, number])[] = [
  [0, 486, 656],
  [1, 486, 656],
  [2, 486, 656],
  [3, 486, 656],
  [4, 486, 656],
  [5, 486, 656],
  [0, 400, 700],
  [1, 400, 700],
  [2, 450, 600],
  [3, 400, 550],
  [4, 420, 680],
  [5, 380, 760],
];

const spreadKP = quantityKP(
  "dispersion-by-cauchys-formula",
  t("Dispersion by Cauchy's formula", "用柯西公式求色散"),
  dispersionIntro(
    `Far below the ultraviolet resonance, the Lorentz model can be expanded in powers of $1/\\lambda^{2}$. Keeping two terms gives **Cauchy's formula**,

$$n(\\lambda) = A + \\frac{B}{\\lambda^{2}},$$

with $A$ and $B$ fitted to measurements for each material. The spread of indices between two colours is then

$$n(\\lambda_1) - n(\\lambda_2) = B\\left(\\frac{1}{\\lambda_1^{2}} - \\frac{1}{\\lambda_2^{2}}\\right).$$

> **Watch out.** The shorter wavelength has the **larger** index; and $B$ in $\\mathrm{nm^{2}}$ goes with $\\lambda$ in $\\mathrm{nm}$.`,
    `在远低于紫外共振的地方，洛伦兹模型可以按 $1/\\lambda^{2}$ 的幂展开。保留两项得到**柯西公式**

$$n(\\lambda) = A + \\frac{B}{\\lambda^{2}},$$

$A$ 和 $B$ 由每种材料的测量值拟合。两种颜色之间的折射率差为

$$n(\\lambda_1) - n(\\lambda_2) = B\\left(\\frac{1}{\\lambda_1^{2}} - \\frac{1}{\\lambda_2^{2}}\\right).$$

> **注意。** 波长较短的折射率**较大**；$B$ 以 $\\mathrm{nm^{2}}$ 为单位时，$\\lambda$ 要用 $\\mathrm{nm}$。`,
  ),
  spreadCases,
  ([gi, l1, l2]) => {
    const [en, zh, A, B] = cauchyGlasses[gi] ?? ["", "", 0, 0];
    const dn = cauchyN(A, B, l1) - cauchyN(A, B, l2);
    return {
      prompt: t(
        `For ${en}, Cauchy's formula $n = A + B/\\lambda^{2}$ has $A = ${A}$ and $B = ${B}\\ \\mathrm{nm^{2}}$. By how much does its index at $${l1}\\ \\mathrm{nm}$ exceed its index at $${l2}\\ \\mathrm{nm}$?`,
        `${zh}的柯西公式 $n = A + B/\\lambda^{2}$ 中 $A = ${A}$，$B = ${B}\\ \\mathrm{nm^{2}}$。它在 $${l1}\\ \\mathrm{nm}$ 处的折射率比在 $${l2}\\ \\mathrm{nm}$ 处大多少？`,
      ),
      answer: dn,
      unit: "",
      mistakes: [
        miss(
          B / (l1 - l2) ** 2,
          "Subtract the two terms B/λ²; do not square the difference of wavelengths.",
          "要把两个 B/λ² 相减；不要把波长差平方。",
        ),
        miss((B * (1 / l1 - 1 / l2)) / 1000, "The index goes as 1/λ², not 1/λ.", "折射率按 1/λ² 变化，不是 1/λ。"),
        miss(B / (l1 * l1), "Subtract the index at the second wavelength too.", "还要减去第二个波长处的折射率。"),
      ],
      reason: t(
        `$$\\Delta n = B\\left(\\frac{1}{\\lambda_1^{2}} - \\frac{1}{\\lambda_2^{2}}\\right) = ${B}\\left(\\frac{1}{${l1}^{2}} - \\frac{1}{${l2}^{2}}\\right) \\approx ${sh(dn)}.$$`,
        `$$\\Delta n = B\\left(\\frac{1}{\\lambda_1^{2}} - \\frac{1}{\\lambda_2^{2}}\\right) = ${B}\\left(\\frac{1}{${l1}^{2}} - \\frac{1}{${l2}^{2}}\\right) \\approx ${sh(dn)}.$$`,
      ),
      check: t(
        `$n(${l1}) \\approx ${sh(cauchyN(A, B, l1), 5)}$ and $n(${l2}) \\approx ${sh(cauchyN(A, B, l2), 5)}$: the shorter wavelength bends more, as normal dispersion requires. ✓`,
        `$n(${l1}) \\approx ${sh(cauchyN(A, B, l1), 5)}$，$n(${l2}) \\approx ${sh(cauchyN(A, B, l2), 5)}$：波长较短的偏折更多，符合正常色散。✓`,
      ),
    };
  },
);

/** abbeCases are a glass's index in cauchyGlasses and the middle line's wavelength in nm. */
const abbeCases: readonly (readonly [number, number])[] = [
  [0, 589],
  [1, 589],
  [2, 589],
  [3, 589],
  [4, 589],
  [5, 589],
  [0, 546],
  [1, 546],
  [2, 546],
  [3, 546],
  [4, 546],
  [5, 546],
];

const abbeKP = quantityKP(
  "the-abbe-number",
  t("The Abbe number", "阿贝数"),
  dispersionIntro(
    `Lens designers measure how strongly a glass disperses by its **Abbe number**,

$$V = \\frac{n_{\\text{mid}} - 1}{n_F - n_C},$$

where $n_F$ and $n_C$ are the indices at the blue $486\\ \\mathrm{nm}$ and red $656\\ \\mathrm{nm}$ hydrogen lines, and $n_{\\text{mid}}$ is at a middle line (the yellow $589\\ \\mathrm{nm}$ or the green $546\\ \\mathrm{nm}$). The numerator measures how much the glass bends light; the denominator, how much it spreads colours. Crown glasses have $V$ above about $50$; flints, below. An achromatic doublet pairs one of each so their colour errors cancel.

> **Watch out.** The numerator is $n - 1$, not $n$: a large $V$ means **little** dispersion.`,
    `镜头设计者用**阿贝数**衡量玻璃的色散强弱，

$$V = \\frac{n_{\\text{中}} - 1}{n_F - n_C},$$

其中 $n_F$ 和 $n_C$ 是蓝色 $486\\ \\mathrm{nm}$ 和红色 $656\\ \\mathrm{nm}$ 氢谱线处的折射率，$n_{\\text{中}}$ 在中间的谱线处（黄色 $589\\ \\mathrm{nm}$ 或绿色 $546\\ \\mathrm{nm}$）。分子衡量玻璃使光偏折的程度；分母衡量它把颜色分开的程度。冕牌玻璃的 $V$ 大约在 $50$ 以上；火石玻璃在其下。消色差双合透镜把两者各用一片，使颜色误差相互抵消。

> **注意。** 分子是 $n - 1$，不是 $n$：$V$ 大表示色散**小**。`,
  ),
  abbeCases,
  ([gi, lm]) => {
    const [en, zh, A, B] = cauchyGlasses[gi] ?? ["", "", 0, 0];
    const nF = cauchyN(A, B, 486);
    const nC = cauchyN(A, B, 656);
    const nm = cauchyN(A, B, lm);
    const V = (nm - 1) / (nF - nC);
    return {
      prompt: t(
        `For ${en}, $n = A + B/\\lambda^{2}$ with $A = ${A}$ and $B = ${B}\\ \\mathrm{nm^{2}}$. Using $${lm}\\ \\mathrm{nm}$ for the middle line, what is its Abbe number $V = (n_{\\text{mid}} - 1)/(n_{486} - n_{656})$?`,
        `${zh}的 $n = A + B/\\lambda^{2}$，$A = ${A}$，$B = ${B}\\ \\mathrm{nm^{2}}$。中间谱线取 $${lm}\\ \\mathrm{nm}$，它的阿贝数 $V = (n_{\\text{中}} - 1)/(n_{486} - n_{656})$ 是多少？`,
      ),
      answer: V,
      unit: "",
      mistakes: [
        miss(nm / (nF - nC), "The numerator is n − 1, how much the glass bends light.", "分子是 n − 1，即玻璃使光偏折的程度。"),
        miss((nF - nC) / (nm - 1), "That is 1/V.", "那是 1/V。"),
        miss((A - 1) / (nF - nC), "Evaluate n at the middle line, not just A.", "要计算中间谱线处的 n，而不只是 A。"),
      ],
      reason: t(
        `$n_{486} = ${sh(nF, 5)}$, $n_{656} = ${sh(nC, 5)}$ and $n_{${lm}} = ${sh(nm, 5)}$, so

$$V = \\frac{${sh(nm - 1, 4)}}{${sh(nF - nC, 4)}} \\approx ${sh(V)}.$$`,
        `$n_{486} = ${sh(nF, 5)}$，$n_{656} = ${sh(nC, 5)}$，$n_{${lm}} = ${sh(nm, 5)}$，所以

$$V = \\frac{${sh(nm - 1, 4)}}{${sh(nF - nC, 4)}} \\approx ${sh(V)}.$$`,
      ),
      check: t(
        V > 50
          ? `Above $50$: ${en} disperses little, like a crown glass. ✓`
          : `Below $50$: ${en} disperses strongly, like a flint glass. ✓`,
        V > 50 ? `大于 $50$：${zh}色散小，像冕牌玻璃。✓` : `小于 $50$：${zh}色散强，像火石玻璃。✓`,
      ),
    };
  },
);

/** dispersionInDielectrics teaches the Lorentz model of the index, dispersion by Cauchy's formula, and the Abbe number. */
export const dispersionInDielectrics: TopicDef = {
  id: "dispersion-in-dielectrics",
  title: t("Dispersion in Dielectrics", "电介质中的色散"),
  summary: t(
    "Find a gas's index from bound electrons, n − 1 = Nq²/(2mε₀(ω₀² − ω²)), the spread of indices between colours from Cauchy's formula n = A + B/λ², and a glass's Abbe number.",
    "由束缚电子求气体的折射率 n − 1 = Nq²/(2mε₀(ω₀² − ω²))，由柯西公式 n = A + B/λ² 求不同颜色间的折射率差，并求玻璃的阿贝数。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["waves-in-linear-media-and-normal-incidence"],
  encompasses: [],
  intro: t(
    `A prism splits white light because glass slows blue light more than red. Where does that come from?

The answer lies in the electrons of the glass, bound like masses on springs with natural frequencies in the ultraviolet. Light shakes them, and how strongly depends on how near its frequency is to theirs. The closer to resonance, the more they respond, and the larger the index.

In this lesson you compute an index from this model, describe real glasses with Cauchy's formula, and measure their dispersion as lens designers do.`,
    `棱镜能把白光分开，是因为玻璃使蓝光比红光减速更多。这从何而来？

答案在于玻璃中的电子：它们像弹簧上的质量一样被束缚，固有频率在紫外区。光使它们振动，振动的强弱取决于光的频率离它们的固有频率有多近。越接近共振，响应越强，折射率越大。

这节课用这个模型计算折射率，用柯西公式描述实际的玻璃，并像镜头设计者那样衡量它们的色散。`,
  ),
  knowledgePoints: [lorentzKP, spreadKP, abbeKP],
};

// Coaxial transmission lines

/** coaxCases are a cable's names, its inner radius in mm, its outer radius in mm, and the insulator's εᵣ. */
const coaxCases: readonly (readonly [string, string, number, number, number])[] = [
  ["RG-58 cable", "RG-58 电缆", 0.45, 1.47, 2.25],
  ["RG-6 cable", "RG-6 电缆", 0.512, 2.34, 1.6],
  ["an air-filled line", "一条空气线", 1.5, 3.45, 1],
  ["a teflon-filled line", "一条聚四氟乙烯填充线", 0.5, 1.68, 2.1],
  ["an air-filled line", "一条空气线", 3, 13.7, 1],
  ["a polyethylene line", "一条聚乙烯线", 1, 3.5, 2.25],
  ["a foam-filled line", "一条泡沫填充线", 1.4, 5, 1.4],
  ["a ceramic-filled line", "一条陶瓷填充线", 0.3, 3, 9],
  ["RG-213 cable", "RG-213 电缆", 1.13, 3.62, 2.25],
  ["a semirigid line", "一条半刚性线", 0.255, 0.84, 2.1],
  ["an air-filled line", "一条空气线", 2, 4.6, 1],
  ["a polyethylene line", "一条聚乙烯线", 0.4, 2, 2.3],
];

const coaxIntro = (enExtra: string, zhExtra: string): Text =>
  t(
    `A coaxial cable, an inner wire of radius $a$ inside a conducting tube of radius $b$, guides a **TEM wave**: $\\mathbf{E}$ radial and $\\mathbf{B}$ around the axis, both transverse, with no cutoff frequency. Per unit length it has inductance and capacitance

$$\\mathcal{L} = \\frac{\\mu_0}{2\\pi}\\ln\\frac{b}{a},\\qquad \\mathcal{C} = \\frac{2\\pi\\varepsilon}{\\ln(b/a)},$$

so a wave travels at $v = 1/\\sqrt{\\mathcal{L}\\mathcal{C}} = c/\\sqrt{\\varepsilon_r}$, the speed of light in the insulator.

${enExtra}`,
    `同轴电缆是半径 $b$ 的导体管内套一根半径 $a$ 的导线，它引导**TEM 波**：$\\mathbf{E}$ 沿径向，$\\mathbf{B}$ 绕轴，两者都是横向的，没有截止频率。单位长度的电感和电容为

$$\\mathcal{L} = \\frac{\\mu_0}{2\\pi}\\ln\\frac{b}{a},\\qquad \\mathcal{C} = \\frac{2\\pi\\varepsilon}{\\ln(b/a)},$$

所以波速 $v = 1/\\sqrt{\\mathcal{L}\\mathcal{C}} = c/\\sqrt{\\varepsilon_r}$，即绝缘体中的光速。

${zhExtra}`,
  );

const impedanceKP = quantityKP(
  "characteristic-impedance-of-a-coaxial-line",
  t("The characteristic impedance of a coaxial line", "同轴线的特性阻抗"),
  coaxIntro(
    `The ratio of voltage to current in a wave travelling one way is the **characteristic impedance**

$$Z_0 = \\sqrt{\\frac{\\mathcal{L}}{\\mathcal{C}}} = \\frac{1}{2\\pi}\\sqrt{\\frac{\\mu_0}{\\varepsilon}}\\ln\\frac{b}{a} \\approx \\frac{60\\ \\Omega}{\\sqrt{\\varepsilon_r}}\\ln\\frac{b}{a}.$$

A load equal to $Z_0$ absorbs the wave without reflection. Cables are made with $Z_0 = 50\\ \\Omega$ or $75\\ \\Omega$.

> **Watch out.** The logarithm is natural, of the ratio $b/a$; and $\\sqrt{\\varepsilon_r}$ divides.`,
    `沿一个方向传播的波中，电压与电流之比是**特性阻抗**

$$Z_0 = \\sqrt{\\frac{\\mathcal{L}}{\\mathcal{C}}} = \\frac{1}{2\\pi}\\sqrt{\\frac{\\mu_0}{\\varepsilon}}\\ln\\frac{b}{a} \\approx \\frac{60\\ \\Omega}{\\sqrt{\\varepsilon_r}}\\ln\\frac{b}{a}.$$

等于 $Z_0$ 的负载吸收波而不反射。电缆通常做成 $Z_0 = 50\\ \\Omega$ 或 $75\\ \\Omega$。

> **注意。** 对数是自然对数，取比值 $b/a$；$\\sqrt{\\varepsilon_r}$ 在分母上。`,
  ),
  coaxCases,
  ([en, zh, a, b, er]) => {
    const Z = (60 / Math.sqrt(er)) * Math.log(b / a);
    return {
      prompt: t(
        `${en[0]?.toUpperCase()}${en.slice(1)} has an inner conductor of radius $${a}\\ \\mathrm{mm}$, an outer conductor of radius $${b}\\ \\mathrm{mm}$, and an insulator with $\\varepsilon_r = ${er}$. What is its characteristic impedance? (Use $\\frac{1}{2\\pi}\\sqrt{\\mu_0/\\varepsilon_0} \\approx 60\\ \\Omega$.)`,
        `${zh}的内导体半径 $${a}\\ \\mathrm{mm}$，外导体半径 $${b}\\ \\mathrm{mm}$，绝缘体 $\\varepsilon_r = ${er}$。它的特性阻抗是多少？（取 $\\frac{1}{2\\pi}\\sqrt{\\mu_0/\\varepsilon_0} \\approx 60\\ \\Omega$。）`,
      ),
      answer: Z,
      unit: "Ω",
      mistakes: [
        ...(er !== 1
          ? [
              miss(60 * Math.log(b / a), "Divide by √εᵣ.", "要除以 √εᵣ。"),
              miss((60 / er) * Math.log(b / a), "Divide by √εᵣ, not εᵣ.", "要除以 √εᵣ，不是 εᵣ。"),
            ]
          : []),
        miss((60 / Math.sqrt(er)) * Math.log10(b / a), "Use the natural logarithm.", "要用自然对数。"),
        miss((60 / Math.sqrt(er)) * (b / a), "Take the logarithm of b/a.", "要取 b/a 的对数。"),
      ],
      reason: t(
        `$\\ln(b/a) = \\ln(${b}/${a}) \\approx ${sh(Math.log(b / a))}$, so

$$Z_0 = \\frac{60\\ \\Omega}{\\sqrt{${er}}} \\times ${sh(Math.log(b / a))} \\approx ${qv(Z, "Ω")}.$$`,
        `$\\ln(b/a) = \\ln(${b}/${a}) \\approx ${sh(Math.log(b / a))}$，所以

$$Z_0 = \\frac{60\\ \\Omega}{\\sqrt{${er}}} \\times ${sh(Math.log(b / a))} \\approx ${qv(Z, "Ω")}.$$`,
      ),
      check: t(
        `Between about $10$ and $150\\ \\Omega$, the range of real cables. ✓`,
        `在大约 $10$ 到 $150\\ \\Omega$ 之间，符合实际电缆的范围。✓`,
      ),
    };
  },
);

/** delayCases are a cable's length in m and its insulator's εᵣ. */
const delayCases: readonly (readonly [number, number])[] = [
  [10, 2.25],
  [1, 2.1],
  [100, 1.6],
  [5, 1],
  [30, 2.25],
  [2, 9],
  [50, 1.4],
  [0.5, 2.1],
  [20, 2.3],
  [3, 4],
  [15, 1.6],
  [7, 2.25],
];

const delayKP = quantityKP(
  "delay-along-a-coaxial-line",
  t("The delay along a coaxial line", "同轴线上的延迟"),
  coaxIntro(
    `A signal takes $t = L/v = \\frac{L\\sqrt{\\varepsilon_r}}{c}$ to travel a length $L$. Engineers quote the **velocity factor** $v/c = 1/\\sqrt{\\varepsilon_r}$, about $0.66$ for polyethylene. In fast electronics and in timing experiments, a few nanoseconds of cable matter.

> **Watch out.** The wave is slowed by $\\sqrt{\\varepsilon_r}$, not by $\\varepsilon_r$.`,
    `信号传过长度 $L$ 需要 $t = L/v = \\frac{L\\sqrt{\\varepsilon_r}}{c}$。工程师用**速度因子** $v/c = 1/\\sqrt{\\varepsilon_r}$ 来描述，聚乙烯约为 $0.66$。在高速电子学和计时实验中，几纳秒的电缆延迟就很重要。

> **注意。** 波速减小为 $1/\\sqrt{\\varepsilon_r}$，不是 $1/\\varepsilon_r$。`,
  ),
  delayCases,
  ([L, er]) => {
    const tt = (L * Math.sqrt(er)) / c;
    return {
      prompt: t(
        `How long does a pulse take to travel $${L}\\ \\mathrm{m}$ along a coaxial cable whose insulator has $\\varepsilon_r = ${er}$? ($c = 3 \\times 10^{8}\\ \\mathrm{m/s}$)`,
        `脉冲沿绝缘体 $\\varepsilon_r = ${er}$ 的同轴电缆传播 $${L}\\ \\mathrm{m}$ 需要多长时间？（$c = 3 \\times 10^{8}\\ \\mathrm{m/s}$）`,
      ),
      answer: tt * 1e9,
      unit: "ns",
      mistakes: [
        ...(er !== 1
          ? [
              miss((L / c) * 1e9, "The wave travels at c/√εᵣ in the insulator, not c.", "波在绝缘体中以 c/√εᵣ 传播，不是 c。"),
              miss(((L * er) / c) * 1e9, "Multiply by √εᵣ, not εᵣ.", "要乘以 √εᵣ，不是 εᵣ。"),
            ]
          : []),
        miss(((2 * L * Math.sqrt(er)) / c) * 1e9, "That is the round trip.", "那是往返时间。"),
      ],
      reason: t(
        `$$t = \\frac{L\\sqrt{\\varepsilon_r}}{c} = \\frac{${L} \\times \\sqrt{${er}}}{3 \\times 10^{8}} \\approx ${qv(tt * 1e9, "ns")}.$$`,
        `$$t = \\frac{L\\sqrt{\\varepsilon_r}}{c} = \\frac{${L} \\times \\sqrt{${er}}}{3 \\times 10^{8}} \\approx ${qv(tt * 1e9, "ns")}.$$`,
      ),
      check: t(
        `Light in vacuum covers $30\\ \\mathrm{cm}$ in a nanosecond; in this cable the signal covers $${sh(30 / Math.sqrt(er))}\\ \\mathrm{cm}$. ✓`,
        `真空中的光每纳秒走 $30\\ \\mathrm{cm}$；在这条电缆中信号每纳秒走 $${sh(30 / Math.sqrt(er))}\\ \\mathrm{cm}$。✓`,
      ),
    };
  },
);

/** powerCases are the wave's peak voltage in V and the line's impedance in Ω. */
const powerCases: readonly (readonly [number, number])[] = [
  [10, 50],
  [100, 50],
  [5, 75],
  [300, 50],
  [50, 75],
  [1000, 50],
  [2, 50],
  [20, 75],
  [500, 75],
  [150, 50],
  [70, 93],
  [30, 50],
];

const lineFieldKP = quantityKP(
  "power-carried-by-a-coaxial-line",
  t("The power carried by a coaxial line", "同轴线传输的功率"),
  coaxIntro(
    `In a wave travelling one way, current and voltage are in step, $I = V/Z_0$, so a sinusoidal wave of peak voltage $V_0$ carries average power

$$\\langle P\\rangle = \\frac{V_0^{2}}{2Z_0}.$$

The same power is found by integrating the Poynting vector $\\frac{1}{\\mu_0}\\mathbf{E}\\times\\mathbf{B}$ over the insulator between the conductors: the energy flows in the field, not in the wires.

> **Watch out.** For a peak voltage keep the $\\frac{1}{2}$; with an rms voltage it is $V_{\\text{rms}}^{2}/Z_0$.`,
    `在沿一个方向传播的波中，电流和电压同相，$I = V/Z_0$，所以峰值电压为 $V_0$ 的正弦波传输的平均功率为

$$\\langle P\\rangle = \\frac{V_0^{2}}{2Z_0}.$$

把坡印廷矢量 $\\frac{1}{\\mu_0}\\mathbf{E}\\times\\mathbf{B}$ 在两导体之间的绝缘体上积分，得到同样的功率：能量在场中流动，而不是在导线中。

> **注意。** 用峰值电压时要保留 $\\frac{1}{2}$；用有效值时是 $V_{\\text{有效}}^{2}/Z_0$。`,
  ),
  powerCases,
  ([V0, Z]) => {
    const P = (V0 * V0) / (2 * Z);
    return {
      prompt: t(
        `A sinusoidal wave with peak voltage $${V0}\\ \\mathrm{V}$ travels along a $${Z}\\ \\Omega$ coaxial line into a matched load. What average power does it carry?`,
        `峰值电压为 $${V0}\\ \\mathrm{V}$ 的正弦波沿 $${Z}\\ \\Omega$ 的同轴线传向匹配负载。它传输的平均功率是多少？`,
      ),
      answer: P,
      unit: "W",
      mistakes: [
        miss((V0 * V0) / Z, "Average over a cycle: ⟨P⟩ = V₀²/(2Z₀).", "要对一个周期取平均：⟨P⟩ = V₀²/(2Z₀)。"),
        miss(V0 / (2 * Z), "Square the voltage.", "电压要平方。"),
        miss((V0 * V0 * Z) / 2, "Divide by the impedance.", "要除以阻抗。"),
      ],
      reason: t(
        `$$\\langle P\\rangle = \\frac{V_0^{2}}{2Z_0} = \\frac{${V0}^{2}}{2 \\times ${Z}} \\approx ${qv(P, "W")}.$$`,
        `$$\\langle P\\rangle = \\frac{V_0^{2}}{2Z_0} = \\frac{${V0}^{2}}{2 \\times ${Z}} \\approx ${qv(P, "W")}.$$`,
      ),
      check: t(
        `The peak current is $V_0/Z_0 = ${sh(V0 / Z)}\\ \\mathrm{A}$, and $\\frac{1}{2}V_0I_0$ gives the same power. ✓`,
        `峰值电流 $V_0/Z_0 = ${sh(V0 / Z)}\\ \\mathrm{A}$，$\\frac{1}{2}V_0I_0$ 给出同样的功率。✓`,
      ),
    };
  },
);

/** coaxialTransmissionLines teaches the characteristic impedance of a coaxial line, the delay along it, and the power it carries. */
export const coaxialTransmissionLines: TopicDef = {
  id: "coaxial-transmission-lines",
  title: t("Coaxial Transmission Lines", "同轴传输线"),
  summary: t(
    "Find a coaxial line's characteristic impedance (60 Ω/√εᵣ) ln(b/a), the delay L√εᵣ/c along it, and the average power V₀²/(2Z₀) it carries.",
    "求同轴线的特性阻抗 (60 Ω/√εᵣ) ln(b/a)、沿线的延迟 L√εᵣ/c，以及它传输的平均功率 V₀²/(2Z₀)。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["waves-in-linear-media-and-normal-incidence", "inductance-and-rl-circuits"],
  encompasses: [],
  intro: t(
    `A waveguide cannot carry frequencies below its cutoff. A coaxial cable can carry any frequency, from audio to tens of gigahertz, which is why it connects antennas, oscilloscopes and television sets.

Its secret is a second conductor down the middle. The wave between the two conductors has both fields transverse, travels at the speed of light in the insulator, and sees the cable as a fixed impedance.

In this lesson you find that impedance from the cable's dimensions, the delay a signal suffers, and the power the field carries.`,
    `波导不能传输低于截止频率的波。同轴电缆可以传输任何频率，从音频到几十吉赫，所以天线、示波器和电视机都用它连接。

它的秘密在于中间的第二个导体。两导体之间的波，两个场都是横向的，以绝缘体中的光速传播，并把电缆看作一个固定的阻抗。

这节课由电缆的尺寸求出这个阻抗、信号的延迟，以及场传输的功率。`,
  ),
  knowledgePoints: [impedanceKP, delayKP, lineFieldKP],
};

// Radiation from relativistic charges

/** mec2 is the electron's rest energy in MeV. */
const mec2 = 0.511;

/** ratioCases say whether the acceleration is along the velocity ("line") or across it ("circle"), and the electron's kinetic energy in MeV. */
const ratioCases: readonly (readonly ["line" | "circle", number])[] = [
  ["line", 0.511],
  ["line", 1],
  ["line", 2],
  ["line", 0.2],
  ["line", 5],
  ["line", 0.1],
  ["circle", 0.511],
  ["circle", 1],
  ["circle", 2],
  ["circle", 10],
  ["circle", 0.2],
  ["circle", 50],
];

const relRadIntro = (enExtra: string, zhExtra: string): Text =>
  t(
    `Larmor's formula $P = \\frac{q^{2}a^{2}}{6\\pi\\varepsilon_0c^{3}}$ holds for a slow charge. For a fast one, Liénard's generalization gives

$$P = \\frac{q^{2}\\gamma^{6}}{6\\pi\\varepsilon_0c^{3}}\\left(a^{2} - \\frac{|\\mathbf{v}\\times\\mathbf{a}|^{2}}{c^{2}}\\right).$$

- Acceleration **along** the velocity (a linear accelerator): $P = \\gamma^{6}P_{\\text{Larmor}}$.
- Acceleration **across** the velocity (circular motion): $P = \\gamma^{4}P_{\\text{Larmor}}$.

The radiation is beamed forward into a cone of half-angle about $1/\\gamma$.

${enExtra}`,
    `拉莫尔公式 $P = \\frac{q^{2}a^{2}}{6\\pi\\varepsilon_0c^{3}}$ 适用于慢速电荷。对于快速电荷，李纳的推广给出

$$P = \\frac{q^{2}\\gamma^{6}}{6\\pi\\varepsilon_0c^{3}}\\left(a^{2} - \\frac{|\\mathbf{v}\\times\\mathbf{a}|^{2}}{c^{2}}\\right).$$

- 加速度**沿**速度方向（直线加速器）：$P = \\gamma^{6}P_{\\text{拉莫尔}}$。
- 加速度**垂直于**速度（圆周运动）：$P = \\gamma^{4}P_{\\text{拉莫尔}}$。

辐射向前集中在半角约为 $1/\\gamma$ 的锥内。

${zhExtra}`,
  );

const ratioKP = quantityKP(
  "lienards-generalization-of-larmor",
  t("Liénard's generalization of Larmor's formula", "拉莫尔公式的李纳推广"),
  relRadIntro(
    `For an electron, $\\gamma = 1 + K/(m_ec^{2})$ with $m_ec^{2} = 0.511\\ \\mathrm{MeV}$.

> **Watch out.** For the same acceleration, motion along the velocity gives $\\gamma^{6}$ and motion across it $\\gamma^{4}$.`,
    `对电子，$\\gamma = 1 + K/(m_ec^{2})$，$m_ec^{2} = 0.511\\ \\mathrm{MeV}$。

> **注意。** 加速度相同时，沿速度方向给出 $\\gamma^{6}$，垂直于速度给出 $\\gamma^{4}$。`,
  ),
  ratioCases,
  ([kind, K]) => {
    const g = 1 + K / mec2;
    const line = kind === "line";
    const ratio = line ? g ** 6 : g ** 4;
    return {
      prompt: t(
        line
          ? `An electron with kinetic energy $${K}\\ \\mathrm{MeV}$ is accelerated along its direction of motion. By what factor does it radiate more than Larmor's formula predicts for the same acceleration? ($m_ec^{2} = 0.511\\ \\mathrm{MeV}$)`
          : `An electron with kinetic energy $${K}\\ \\mathrm{MeV}$ moves in a circle. By what factor does it radiate more than Larmor's formula predicts for the same acceleration? ($m_ec^{2} = 0.511\\ \\mathrm{MeV}$)`,
        line
          ? `动能为 $${K}\\ \\mathrm{MeV}$ 的电子沿运动方向加速。在加速度相同时，它的辐射是拉莫尔公式预言值的多少倍？（$m_ec^{2} = 0.511\\ \\mathrm{MeV}$）`
          : `动能为 $${K}\\ \\mathrm{MeV}$ 的电子做圆周运动。在加速度相同时，它的辐射是拉莫尔公式预言值的多少倍？（$m_ec^{2} = 0.511\\ \\mathrm{MeV}$）`,
      ),
      answer: ratio,
      unit: "",
      mistakes: [
        miss(
          line ? g ** 4 : g ** 6,
          line ? "Acceleration along the velocity gives γ⁶." : "Acceleration across the velocity gives γ⁴.",
          line ? "沿速度方向的加速度给出 γ⁶。" : "垂直于速度的加速度给出 γ⁴。",
        ),
        miss(line ? (K / mec2) ** 6 : (K / mec2) ** 4, "γ = 1 + K/(mₑc²): add the rest energy.", "γ = 1 + K/(mₑc²)：要加上静能。"),
        miss(g ** 2, "The power grows much faster than γ².", "功率的增长远快于 γ²。"),
      ],
      reason: t(
        `$\\gamma = 1 + \\frac{${K}}{0.511} \\approx ${sh(g)}$. ${line ? "Along the velocity" : "Across the velocity"} the factor is $\\gamma^{${line ? 6 : 4}}$:

$$\\frac{P}{P_{\\text{Larmor}}} = (${sh(g)})^{${line ? 6 : 4}} \\approx ${sh(ratio)}.$$`,
        `$\\gamma = 1 + \\frac{${K}}{0.511} \\approx ${sh(g)}$。${line ? "沿速度方向" : "垂直于速度"}时倍数为 $\\gamma^{${line ? 6 : 4}}$：

$$\\frac{P}{P_{\\text{拉莫尔}}} = (${sh(g)})^{${line ? 6 : 4}} \\approx ${sh(ratio)}.$$`,
      ),
      check: t(
        `Greater than $1$, and growing steeply with energy: fast charges radiate far more than slow ones. ✓`,
        `大于 $1$，且随能量急剧增长：快速电荷的辐射远多于慢速电荷。✓`,
      ),
    };
  },
);

/** synchCases are an electron's energy in GeV and the radius of its orbit in m. */
const synchCases: readonly (readonly [number, number])[] = [
  [1, 10],
  [3, 30],
  [6, 100],
  [2, 5],
  [0.5, 2],
  [8, 200],
  [100, 3100],
  [45, 3100],
  [1.5, 4],
  [4, 50],
  [0.3, 1],
  [10, 500],
];

const synchPowerKP = quantityKP(
  "power-radiated-by-a-circulating-electron",
  t("The power radiated by a circulating electron", "做圆周运动的电子的辐射功率"),
  relRadIntro(
    `In a ring of radius $R$, an ultrarelativistic electron has $v \\approx c$ and $a = v^{2}/R \\approx c^{2}/R$, so it radiates **synchrotron radiation** with power

$$P = \\frac{e^{2}c\\,\\gamma^{4}}{6\\pi\\varepsilon_0R^{2}},\\qquad \\gamma = \\frac{E}{m_ec^{2}}.$$

> **Watch out.** At these energies $\\gamma = E/(m_ec^{2})$ is huge, and it enters to the **fourth** power.`,
    `在半径为 $R$ 的环中，极端相对论性电子 $v \\approx c$，$a = v^{2}/R \\approx c^{2}/R$，所以它发出**同步辐射**，功率为

$$P = \\frac{e^{2}c\\,\\gamma^{4}}{6\\pi\\varepsilon_0R^{2}},\\qquad \\gamma = \\frac{E}{m_ec^{2}}.$$

> **注意。** 在这样的能量下 $\\gamma = E/(m_ec^{2})$ 非常大，而且以**四**次方出现。`,
  ),
  synchCases,
  ([EGeV, R]) => {
    const g = (EGeV * 1000) / mec2;
    const P = (e * e * c * g ** 4) / (6 * Math.PI * eps0 * R * R);
    return {
      prompt: t(
        `An electron with energy $${EGeV}\\ \\mathrm{GeV}$ circulates in a storage ring of radius $${R}\\ \\mathrm{m}$. What power does it radiate? ($m_ec^{2} = 0.511\\ \\mathrm{MeV}$, $e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$, $${eps0Tex}$, $c = 3 \\times 10^{8}\\ \\mathrm{m/s}$)`,
        `能量为 $${EGeV}\\ \\mathrm{GeV}$ 的电子在半径 $${R}\\ \\mathrm{m}$ 的储存环中做圆周运动。它的辐射功率是多少？（$m_ec^{2} = 0.511\\ \\mathrm{MeV}$，$e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$，$${eps0Tex}$，$c = 3 \\times 10^{8}\\ \\mathrm{m/s}$）`,
      ),
      answer: P,
      unit: "W",
      mistakes: [
        miss((e * e * c) / (6 * Math.PI * eps0 * R * R), "Larmor's formula alone misses the factor γ⁴.", "只用拉莫尔公式漏掉了因子 γ⁴。"),
        miss(
          (e * e * c * g ** 6) / (6 * Math.PI * eps0 * R * R),
          "In circular motion the factor is γ⁴, not γ⁶.",
          "圆周运动的因子是 γ⁴，不是 γ⁶。",
        ),
        miss((e * e * c * g ** 4) / (6 * Math.PI * eps0 * R), "a = c²/R, so P goes as 1/R².", "a = c²/R，所以 P 按 1/R² 变化。"),
      ],
      reason: t(
        `$\\gamma = \\frac{${EGeV} \\times 10^{3}}{0.511} \\approx ${sh(g)}$, so $\\gamma^{4} \\approx ${sh(g ** 4)}$.

$$P = \\frac{e^{2}c\\,\\gamma^{4}}{6\\pi\\varepsilon_0R^{2}} = \\frac{(1.6 \\times 10^{-19})^{2} \\times 3 \\times 10^{8} \\times ${sh(g ** 4)}}{6\\pi \\times 8.85 \\times 10^{-12} \\times ${R}^{2}} \\approx ${qv(P, "W")}.$$`,
        `$\\gamma = \\frac{${EGeV} \\times 10^{3}}{0.511} \\approx ${sh(g)}$，所以 $\\gamma^{4} \\approx ${sh(g ** 4)}$。

$$P = \\frac{e^{2}c\\,\\gamma^{4}}{6\\pi\\varepsilon_0R^{2}} = \\frac{(1.6 \\times 10^{-19})^{2} \\times 3 \\times 10^{8} \\times ${sh(g ** 4)}}{6\\pi \\times 8.85 \\times 10^{-12} \\times ${R}^{2}} \\approx ${qv(P, "W")}.$$`,
      ),
      check: t(
        `Tiny for one electron, but a ring stores about $10^{12}$ of them, giving $${sh(P * 1e12)}\\ \\mathrm{W}$ that the radio-frequency cavities must replace. ✓`,
        `对一个电子很小，但环中储存约 $10^{12}$ 个电子，总共 $${sh(P * 1e12)}\\ \\mathrm{W}$，必须由射频腔补充。✓`,
      ),
    };
  },
);

const lossKP = quantityKP(
  "energy-lost-per-turn",
  t("The energy lost per turn", "每圈损失的能量"),
  relRadIntro(
    `In one turn, taking time $2\\pi R/c$, a circulating electron loses

$$\\Delta E = P\\frac{2\\pi R}{c} = \\frac{e^{2}\\gamma^{4}}{3\\varepsilon_0R},\\qquad \\text{or in electronvolts}\\quad \\frac{e\\,\\gamma^{4}}{3\\varepsilon_0R}.$$

Because $\\Delta E \\propto E^{4}/R$, electron rings at high energy must be huge: at CERN's LEP, $100\\ \\mathrm{GeV}$ electrons in a ring of radius $3.1\\ \\mathrm{km}$ lost about $3\\ \\mathrm{GeV}$ a turn. Protons, $1836$ times heavier, lose $1836^{4} \\approx 10^{13}$ times less at the same energy.

> **Watch out.** A larger ring lowers the loss as $1/R$, but a higher energy raises it as $E^{4}$.`,
    `转一圈用时 $2\\pi R/c$，做圆周运动的电子损失能量

$$\\Delta E = P\\frac{2\\pi R}{c} = \\frac{e^{2}\\gamma^{4}}{3\\varepsilon_0R},\\qquad \\text{以电子伏特计为}\\quad \\frac{e\\,\\gamma^{4}}{3\\varepsilon_0R}.$$

因为 $\\Delta E \\propto E^{4}/R$，高能电子环必须非常大：在欧洲核子研究中心的 LEP 上，半径 $3.1\\ \\mathrm{km}$ 的环中 $100\\ \\mathrm{GeV}$ 的电子每圈损失约 $3\\ \\mathrm{GeV}$。质子重 $1836$ 倍，在同样能量下损失少 $1836^{4} \\approx 10^{13}$ 倍。

> **注意。** 环越大，损失按 $1/R$ 减小，但能量越高，损失按 $E^{4}$ 增大。`,
  ),
  synchCases,
  ([EGeV, R]) => {
    const g = (EGeV * 1000) / mec2;
    const dEeV = (e * g ** 4) / (3 * eps0 * R);
    const big = dEeV >= 1e6;
    const unit = big ? "MeV" : "keV";
    const scale = big ? 1e-6 : 1e-3;
    const v = dEeV * scale;
    return {
      prompt: t(
        `An electron with energy $${EGeV}\\ \\mathrm{GeV}$ circulates in a ring of radius $${R}\\ \\mathrm{m}$. How much energy does it radiate in one turn? ($m_ec^{2} = 0.511\\ \\mathrm{MeV}$, $e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$, $${eps0Tex}$)`,
        `能量为 $${EGeV}\\ \\mathrm{GeV}$ 的电子在半径 $${R}\\ \\mathrm{m}$ 的环中做圆周运动。它每转一圈辐射多少能量？（$m_ec^{2} = 0.511\\ \\mathrm{MeV}$，$e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$，$${eps0Tex}$）`,
      ),
      answer: v,
      unit,
      mistakes: [
        miss(v / (2 * Math.PI), "Multiply the power by the whole period 2πR/c.", "功率要乘以整个周期 2πR/c。"),
        miss(v * ((EGeV * 1000) / mec2) ** 2, "In circular motion the factor is γ⁴, not γ⁶.", "圆周运动的因子是 γ⁴，不是 γ⁶。"),
        miss(v / R, "ΔE = eγ⁴/(3ε₀R): R appears once.", "ΔE = eγ⁴/(3ε₀R)：R 只出现一次。"),
      ],
      reason: t(
        `$\\gamma = \\frac{${EGeV} \\times 10^{3}}{0.511} \\approx ${sh(g)}$. In electronvolts,

$$\\Delta E = \\frac{e\\,\\gamma^{4}}{3\\varepsilon_0R} = \\frac{1.6 \\times 10^{-19} \\times ${sh(g ** 4)}}{3 \\times 8.85 \\times 10^{-12} \\times ${R}}\\ \\mathrm{eV} \\approx ${qv(v, unit)}.$$`,
        `$\\gamma = \\frac{${EGeV} \\times 10^{3}}{0.511} \\approx ${sh(g)}$。以电子伏特计，

$$\\Delta E = \\frac{e\\,\\gamma^{4}}{3\\varepsilon_0R} = \\frac{1.6 \\times 10^{-19} \\times ${sh(g ** 4)}}{3 \\times 8.85 \\times 10^{-12} \\times ${R}}\\ \\mathrm{eV} \\approx ${qv(v, unit)}.$$`,
      ),
      check: t(
        `That is $${sh((dEeV / (EGeV * 1e9)) * 100)}\\%$ of the electron's energy each turn, which the ring's cavities must restore. ✓`,
        `即每圈损失电子能量的 $${sh((dEeV / (EGeV * 1e9)) * 100)}\\%$，必须由环的加速腔补回。✓`,
      ),
    };
  },
);

/** radiationFromRelativisticCharges teaches Liénard's generalization of Larmor's formula and synchrotron radiation: the power of a circulating electron and the energy it loses per turn. */
export const radiationFromRelativisticCharges: TopicDef = {
  id: "radiation-from-relativistic-charges",
  title: t("Radiation from Relativistic Charges", "相对论性电荷的辐射"),
  summary: t(
    "Use Liénard's factors γ⁶ for acceleration along the velocity and γ⁴ across it, and find the synchrotron power e²cγ⁴/(6πε₀R²) of a circulating electron and the energy eγ⁴/(3ε₀R) it loses per turn.",
    "使用李纳因子：沿速度加速时为 γ⁶，垂直于速度时为 γ⁴；求做圆周运动的电子的同步辐射功率 e²cγ⁴/(6πε₀R²) 和每圈损失的能量 eγ⁴/(3ε₀R)。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electric-dipole-radiation", "lorentz-transformations"],
  encompasses: [],
  intro: t(
    `Larmor's formula assumes the charge moves slowly. In a particle accelerator it does not, and the radiation grows enormously with energy.

This growth is both a problem and a gift. It limits how far electrons can be accelerated in a ring, which is why the highest-energy electron collider of its time needed a tunnel 27 kilometres round. And it makes synchrotron light sources, rings built on purpose to radiate intense, beamed X-rays for science.

In this lesson you find how much faster relativistic charges radiate, and the power and energy per turn lost by electrons in a ring.`,
    `拉莫尔公式假定电荷运动很慢。在粒子加速器中并非如此，辐射随能量急剧增长。

这种增长既是麻烦也是礼物。它限制了电子在环中能被加速到多高的能量，所以当时能量最高的电子对撞机需要周长 27 千米的隧道。它也造就了同步辐射光源：专门建造来发出强烈、定向的 X 射线供科学研究的环。

这节课求相对论性电荷的辐射快多少，以及环中电子的辐射功率和每圈损失的能量。`,
  ),
  knowledgePoints: [ratioKP, synchPowerKP, lossKP],
};

// Radiation reaction

/** particles are a charged particle's names, its charge in units of e, and its mass in kg. */
const particles: readonly (readonly [string, string, number, number])[] = [
  ["an electron", "电子", 1, 9.11e-31],
  ["a muon", "μ 子", 1, 1.88e-28],
  ["a proton", "质子", 1, 1.67e-27],
  ["a deuteron", "氘核", 1, 3.34e-27],
  ["an alpha particle", "α 粒子", 2, 6.64e-27],
  ["a charged pion", "带电 π 介子", 1, 2.49e-28],
  ["a triton", "氚核", 1, 5.01e-27],
  ["a helium-3 nucleus", "氦-3 核", 2, 5.01e-27],
  ["a lithium-7 nucleus", "锂-7 核", 3, 1.165e-26],
  ["a carbon-12 nucleus", "碳-12 核", 6, 1.993e-26],
  ["a tau lepton", "τ 子", 1, 3.17e-27],
  ["an oxygen-16 nucleus", "氧-16 核", 8, 2.656e-26],
];
/** tauOf is the characteristic time q²/(6πε₀mc³) of a particle with charge z·e and mass m in kg. */
const tauOf = (z: number, m: number): number => (z * e) ** 2 / (6 * Math.PI * eps0 * m * c ** 3);

const reactIntro = (enExtra: string, zhExtra: string): Text =>
  t(
    `A radiating charge loses energy, so something must slow it: the **radiation reaction** force. For motion that repeats, energy balance gives the **Abraham–Lorentz formula**

$$\\mathbf{F}_{\\text{rad}} = m\\tau\\dot{\\mathbf{a}},\\qquad \\tau = \\frac{q^{2}}{6\\pi\\varepsilon_0mc^{3}}.$$

${enExtra}`,
    `辐射的电荷损失能量，所以必有某种力使它减慢：这就是**辐射反作用**力。对于重复的运动，能量平衡给出**亚伯拉罕–洛伦兹公式**

$$\\mathbf{F}_{\\text{rad}} = m\\tau\\dot{\\mathbf{a}},\\qquad \\tau = \\frac{q^{2}}{6\\pi\\varepsilon_0mc^{3}}.$$

${zhExtra}`,
  );

const tauKP = quantityKP(
  "the-radiation-reaction-time",
  t("The radiation reaction time", "辐射反作用时间"),
  reactIntro(
    `The time $\\tau$ is the time light takes to cross about the classical radius of the particle. For an electron it is $6.26 \\times 10^{-24}\\ \\mathrm{s}$; for heavier particles it is smaller still. Radiation reaction matters only when the motion changes on a time scale near $\\tau$, or acts over very many cycles.

> **Watch out.** The charge is squared and the mass is not: an alpha particle has four times the $q^{2}$ of a proton but about four times its mass.`,
    `时间 $\\tau$ 约为光穿过粒子经典半径所用的时间。电子的 $\\tau$ 为 $6.26 \\times 10^{-24}\\ \\mathrm{s}$；更重的粒子更小。只有当运动在接近 $\\tau$ 的时间尺度上变化，或者作用经过非常多的周期时，辐射反作用才重要。

> **注意。** 电荷要平方，质量不要：α 粒子的 $q^{2}$ 是质子的四倍，但质量也约为质子的四倍。`,
  ),
  particles,
  ([en, zh, z, m]) => {
    const tau = tauOf(z, m);
    return {
      prompt: t(
        `What is the radiation reaction time $\\tau = q^{2}/(6\\pi\\varepsilon_0mc^{3})$ of ${en}, with charge $${z === 1 ? "" : z}e$ and mass $${sh(m)}\\ \\mathrm{kg}$? ($e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$, $${eps0Tex}$, $c = 3 \\times 10^{8}\\ \\mathrm{m/s}$)`,
        `${zh}的电荷为 $${z === 1 ? "" : z}e$，质量为 $${sh(m)}\\ \\mathrm{kg}$，它的辐射反作用时间 $\\tau = q^{2}/(6\\pi\\varepsilon_0mc^{3})$ 是多少？（$e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$，$${eps0Tex}$，$c = 3 \\times 10^{8}\\ \\mathrm{m/s}$）`,
      ),
      answer: tau,
      unit: "s",
      mistakes: [
        ...(z !== 1 ? [miss(tau / z, "Square the whole charge ze.", "要把整个电荷 ze 平方。")] : []),
        miss(tau * c, "Divide by c³, not c².", "要除以 c³，不是 c²。"),
        miss(tau * 6 * Math.PI, "Keep the 6π in the denominator.", "分母中要保留 6π。"),
      ],
      reason: t(
        `$$\\tau = \\frac{(${z === 1 ? "" : `${z} \\times `}1.6 \\times 10^{-19})^{2}}{6\\pi \\times 8.85 \\times 10^{-12} \\times ${sh(m)} \\times (3 \\times 10^{8})^{3}} \\approx ${qv(tau, "s")}.$$`,
        `$$\\tau = \\frac{(${z === 1 ? "" : `${z} \\times `}1.6 \\times 10^{-19})^{2}}{6\\pi \\times 8.85 \\times 10^{-12} \\times ${sh(m)} \\times (3 \\times 10^{8})^{3}} \\approx ${qv(tau, "s")}.$$`,
      ),
      check: t(
        `Far shorter than any time an experiment resolves: radiation reaction is a tiny correction. ✓`,
        `远短于任何实验能分辨的时间：辐射反作用只是一个微小的修正。✓`,
      ),
    };
  },
);

/** dampCases are a wavelength of the radiation in nm, for an electron oscillating as a classical atom. */
const dampCases: readonly number[] = [400, 500, 600, 700, 656, 486, 589, 300, 1000, 250, 800, 434];
/** tauE is the radiation reaction time of an electron in s. */
const tauE = tauOf(1, me);

const dampKP = quantityKP(
  "radiative-damping-of-an-oscillator",
  t("The radiative damping of an oscillator", "振子的辐射阻尼"),
  reactIntro(
    `For an electron bound as an oscillator of angular frequency $\\omega$, $\\dot{\\mathbf{a}} = -\\omega^{2}\\mathbf{v}$, so the force acts like friction, $-m\\tau\\omega^{2}\\mathbf{v}$. The energy decays as $e^{-t/t_d}$ with damping time

$$t_d = \\frac{1}{\\omega^{2}\\tau},\\qquad \\omega = \\frac{2\\pi c}{\\lambda}.$$

For visible light this is about $10^{-8}\\ \\mathrm{s}$, close to the measured lifetimes of excited atoms: the classical model gets the order of magnitude right.

> **Watch out.** $\\omega$ is squared: halving the wavelength cuts the lifetime by four.`,
    `对于以角频率 $\\omega$ 振动的束缚电子，$\\dot{\\mathbf{a}} = -\\omega^{2}\\mathbf{v}$，所以这个力像摩擦力 $-m\\tau\\omega^{2}\\mathbf{v}$。能量按 $e^{-t/t_d}$ 衰减，阻尼时间为

$$t_d = \\frac{1}{\\omega^{2}\\tau},\\qquad \\omega = \\frac{2\\pi c}{\\lambda}.$$

对可见光它约为 $10^{-8}\\ \\mathrm{s}$，接近实测的受激原子寿命：经典模型给出了正确的数量级。

> **注意。** $\\omega$ 要平方：波长减半，寿命缩短为四分之一。`,
  ),
  dampCases,
  (l) => {
    const w = (2 * Math.PI * c) / (l * 1e-9);
    const td = 1 / (w * w * tauE);
    return {
      prompt: t(
        `A classical electron oscillator radiates light of wavelength $${l}\\ \\mathrm{nm}$. With $\\tau = 6.26 \\times 10^{-24}\\ \\mathrm{s}$ for the electron, what is the damping time of its energy? ($c = 3 \\times 10^{8}\\ \\mathrm{m/s}$)`,
        `经典电子振子发出波长 $${l}\\ \\mathrm{nm}$ 的光。电子的 $\\tau = 6.26 \\times 10^{-24}\\ \\mathrm{s}$，它的能量的阻尼时间是多少？（$c = 3 \\times 10^{8}\\ \\mathrm{m/s}$）`,
      ),
      answer: td * 1e9,
      unit: "ns",
      mistakes: [
        miss(td * 1e9 * 4 * Math.PI * Math.PI, "Use ω = 2πc/λ, not c/λ.", "要用 ω = 2πc/λ，不是 c/λ。"),
        miss((1 / (w * tauE)) * 1e9, "t_d = 1/(ω²τ): square ω.", "t_d = 1/(ω²τ)：ω 要平方。"),
        miss(td * 2e9, "That is the decay time of the amplitude; the energy decays twice as fast.", "那是振幅的衰减时间；能量衰减快一倍。"),
      ],
      reason: t(
        `$\\omega = \\frac{2\\pi c}{\\lambda} = \\frac{2\\pi \\times 3 \\times 10^{8}}{${l} \\times 10^{-9}} \\approx ${sh(w)}\\ \\mathrm{s^{-1}}$, so

$$t_d = \\frac{1}{\\omega^{2}\\tau} = \\frac{1}{(${sh(w)})^{2} \\times 6.26 \\times 10^{-24}} \\approx ${qv(td * 1e9, "ns")}.$$`,
        `$\\omega = \\frac{2\\pi c}{\\lambda} = \\frac{2\\pi \\times 3 \\times 10^{8}}{${l} \\times 10^{-9}} \\approx ${sh(w)}\\ \\mathrm{s^{-1}}$，所以

$$t_d = \\frac{1}{\\omega^{2}\\tau} = \\frac{1}{(${sh(w)})^{2} \\times 6.26 \\times 10^{-24}} \\approx ${qv(td * 1e9, "ns")}.$$`,
      ),
      check: t(
        `The oscillator completes about $${sh(td * (c / (l * 1e-9)))}$ cycles before its energy falls to $1/e$: a very sharp resonance. ✓`,
        `在能量降到 $1/e$ 之前振子约振动 $${sh(td * (c / (l * 1e-9)))}$ 次：这是非常尖锐的共振。✓`,
      ),
    };
  },
);

/** qCases are wavelengths in nm for the quality factor of a classical electron oscillator. */
const qCases: readonly number[] = [500, 400, 600, 700, 656, 300, 1000, 486, 200, 1500, 550, 350];

const qualityKP = quantityKP(
  "quality-factor-of-a-classical-atom",
  t("The quality factor of a classical atom", "经典原子的品质因数"),
  reactIntro(
    `The sharpness of the oscillator's resonance is its quality factor, the number of radians of oscillation in one damping time:

$$Q = \\omega t_d = \\frac{1}{\\omega\\tau} = \\frac{\\lambda}{2\\pi c\\tau}.$$

The resonance has a width $\\Delta\\omega = 1/t_d = \\omega/Q$. In wavelength, $\\Delta\\lambda = \\lambda/Q = 2\\pi c\\tau \\approx 1.18 \\times 10^{-14}\\ \\mathrm{m}$, the same for every line: the classical **natural linewidth**.

> **Watch out.** A longer wavelength gives a **larger** $Q$, because the oscillator radiates less each cycle.`,
    `振子共振的尖锐程度由品质因数描述，即一个阻尼时间内振动的弧度数：

$$Q = \\omega t_d = \\frac{1}{\\omega\\tau} = \\frac{\\lambda}{2\\pi c\\tau}.$$

共振宽度 $\\Delta\\omega = 1/t_d = \\omega/Q$。用波长表示，$\\Delta\\lambda = \\lambda/Q = 2\\pi c\\tau \\approx 1.18 \\times 10^{-14}\\ \\mathrm{m}$，对每条谱线都相同：这就是经典的**自然线宽**。

> **注意。** 波长越长，$Q$ **越大**，因为振子每个周期辐射得更少。`,
  ),
  qCases,
  (l) => {
    const Q = (l * 1e-9) / (2 * Math.PI * c * tauE);
    return {
      prompt: t(
        `What is the quality factor $Q$ of a classical electron oscillator radiating at $${l}\\ \\mathrm{nm}$, with $\\tau = 6.26 \\times 10^{-24}\\ \\mathrm{s}$? ($c = 3 \\times 10^{8}\\ \\mathrm{m/s}$)`,
        `发出 $${l}\\ \\mathrm{nm}$ 辐射的经典电子振子，$\\tau = 6.26 \\times 10^{-24}\\ \\mathrm{s}$，它的品质因数 $Q$ 是多少？（$c = 3 \\times 10^{8}\\ \\mathrm{m/s}$）`,
      ),
      answer: Q,
      unit: "",
      mistakes: [
        miss((l * 1e-9) / (c * tauE), "ω = 2πc/λ: divide by 2π as well.", "ω = 2πc/λ：还要除以 2π。"),
        miss((2 * Math.PI * c * tauE) / (l * 1e-9), "That is 1/Q.", "那是 1/Q。"),
        miss(Q / (2 * Math.PI), "Q counts radians, ωt_d, not cycles.", "Q 计的是弧度 ωt_d，不是周期数。"),
      ],
      reason: t(
        `$$Q = \\frac{\\lambda}{2\\pi c\\tau} = \\frac{${l} \\times 10^{-9}}{2\\pi \\times 3 \\times 10^{8} \\times 6.26 \\times 10^{-24}} \\approx ${sh(Q)}.$$`,
        `$$Q = \\frac{\\lambda}{2\\pi c\\tau} = \\frac{${l} \\times 10^{-9}}{2\\pi \\times 3 \\times 10^{8} \\times 6.26 \\times 10^{-24}} \\approx ${sh(Q)}.$$`,
      ),
      check: t(
        `The linewidth $\\lambda/Q = ${sh((l * 1e-9) / Q)}\\ \\mathrm{m}$ is the classical $1.18 \\times 10^{-14}\\ \\mathrm{m}$, whatever the wavelength. ✓`,
        `线宽 $\\lambda/Q = ${sh((l * 1e-9) / Q)}\\ \\mathrm{m}$，正是经典值 $1.18 \\times 10^{-14}\\ \\mathrm{m}$，与波长无关。✓`,
      ),
    };
  },
);

/** radiationReaction teaches the Abraham–Lorentz radiation reaction time, the radiative damping of an oscillator, and the quality factor and natural linewidth of a classical atom. */
export const radiationReaction: TopicDef = {
  id: "radiation-reaction",
  title: t("Radiation Reaction", "辐射反作用"),
  summary: t(
    "Find the Abraham–Lorentz time τ = q²/(6πε₀mc³) of a particle, the damping time 1/(ω²τ) of a radiating classical oscillator, and its quality factor λ/(2πcτ).",
    "求粒子的亚伯拉罕–洛伦兹时间 τ = q²/(6πε₀mc³)、辐射的经典振子的阻尼时间 1/(ω²τ)，以及它的品质因数 λ/(2πcτ)。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electric-dipole-radiation"],
  encompasses: [],
  intro: t(
    `A charge that radiates carries energy away, so its own field must push back on it. This recoil, the radiation reaction, is one of the subtlest points of classical electrodynamics.

For most purposes it is tiny, set by a time of about $10^{-23}$ seconds for an electron. But over many cycles it adds up: it is why a classical atom would glow for about ten nanoseconds before its light died away, and why spectral lines have a natural width.

In this lesson you find that time for different particles, and the damping and sharpness of a radiating oscillator.`,
    `辐射的电荷带走能量，所以它自身的场必定对它产生反推。这种反冲，即辐射反作用，是经典电动力学中最微妙的问题之一。

在大多数情况下它很小，由电子约 $10^{-23}$ 秒的时间决定。但经过许多周期它会累积起来：这就是经典原子发光约十纳秒后光就消失的原因，也是谱线具有自然宽度的原因。

这节课求不同粒子的这个时间，以及辐射振子的阻尼和共振的尖锐程度。`,
  ),
  knowledgePoints: [tauKP, dampKP, qualityKP],
};
