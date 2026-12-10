import type { Figure, KnowledgePointDef, Problem, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import { graph, qty, quantityProblem, show } from "@ga/subject-physics";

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

/** k is Coulomb's constant in N·m²/C², eps0 the permittivity of free space in F/m and mu0 the permeability of free space in T·m/A. */
const k = 8.99e9;
const eps0 = 8.85e-12;
const mu0 = 4 * Math.PI * 1e-7;
const kTex = "k = 8.99 \\times 10^{9}\\ \\mathrm{N \\cdot m^2/C^2}";
const eps0Tex = "\\varepsilon_0 = 8.85 \\times 10^{-12}\\ \\mathrm{F/m}";
const mu0Tex = "\\mu_0 = 4\\pi \\times 10^{-7}\\ \\mathrm{T \\cdot m/A}";

/** Mistake is a wrong value a typical slip gives, with why, and its unit when it differs from the answer's. */
interface Mistake {
  readonly value: Q;
  readonly why: Text;
  readonly unit?: string;
}
/** slip builds a Mistake from a floating-point value. */
const slip = (x: number, why: Text, unit?: string): Mistake => ({ value: sci(x), why, ...(unit !== undefined && { unit }) });

/** ask builds a quantity problem from a floating-point answer, dropping mistakes that equal it. */
function ask(prompt: Text, answer: number, unit: string, mistakes: readonly Mistake[], solution: Text): Problem {
  const a = sci(answer);
  const kept = mistakes.filter((m) => (!m.value.isZero() || answer === 0) && (m.unit !== undefined || !m.value.eq(a)));
  return quantityProblem({ prompt, answer: a, unit, mistakes: kept, solution });
}

/** fig builds a Figure. */
const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });

/** svgOpen starts a hand-drawn figure `w` wide and `h` high. */
const svgOpen = (w: number, h: number) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" font-size="13" text-anchor="middle">`;
/** curve samples a function on [a, b] as graph points. */
const curve = (f: (x: number) => number, a: number, b: number, n = 60): [number, number][] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const x = a + ((b - a) * i) / n;
    return [x, f(x)] as [number, number];
  });

// Vector calculus for fields

/** mono writes a·vⁿ as LaTeX. */
function mono(a: number, v: string, n: number): string {
  if (a === 0) return "0";
  if (n === 0) return `${a}`;
  const power = n === 1 ? v : `${v}^{${n}}`;
  if (a === 1) return power;
  if (a === -1) return `-${power}`;
  return `${a}${power}`;
}
/** sum joins LaTeX terms with plus signs, a leading minus turning a plus into a minus. */
const sum = (terms: readonly string[]) => terms.join(" + ").replace(/\+ -/g, "- ");
/** vec writes three components as a LaTeX triple. */
const vec = (x: string, y: string, z: string) => `\\left(${x},\\ ${y},\\ ${z}\\right)`;

/** divergenceCases are fields (a xᵐ, b yⁿ, c zᵖ) as [a, m, b, n, c, p] and a point [x, y, z]. */
const divergenceCases: readonly (readonly [number, number, number, number, number, number, number, number, number])[] = [
  [3, 2, -2, 1, 1, 3, 1, 2, 1],
  [2, 3, 4, 2, -1, 1, 1, -1, 2],
  [-1, 2, 3, 3, 2, 2, 2, 1, -1],
  [5, 1, 2, 2, 3, 3, 0, 3, 1],
  [1, 3, -3, 2, 4, 1, 2, 1, 5],
  [4, 2, 1, 3, -2, 2, -1, 2, -1],
  [2, 2, 2, 2, 2, 2, 1, 1, 1],
  [-3, 3, 5, 1, 1, 2, 1, 0, 4],
  [6, 1, -1, 3, 2, 3, 3, 1, -1],
  [1, 2, 4, 1, 3, 2, -2, 5, 1],
  [2, 3, -2, 3, 1, 1, -1, 1, 3],
  [3, 1, 3, 2, -4, 3, 0, -2, 1],
];

const divergenceKP: KnowledgePointDef = {
  id: "divergence-of-a-field",
  title: t("The divergence of a field", "场的散度"),
  explanation: t(
    `The **divergence** of a vector field $\\vec F = (F_x, F_y, F_z)$ is the scalar

$$\\nabla \\cdot \\vec F = \\frac{\\partial F_x}{\\partial x} + \\frac{\\partial F_y}{\\partial y} + \\frac{\\partial F_z}{\\partial z}.$$

It measures how much the field **spreads out** from a point: the net outward flux per unit volume of a tiny box around it. A field pouring out of a point, like $\\vec E$ near a positive charge, has positive divergence there; a field flowing in has negative divergence; a field that only swirls has none.

For $\\vec F = (x^2,\\ 3y,\\ -z)$ at $(1, 0, 2)$: $\\nabla \\cdot \\vec F = 2x + 3 - 1 = 2 + 3 - 1 = 4$.

> **Watch out.** Each component is differentiated only by **its own** coordinate: $F_x$ by $x$, $F_y$ by $y$, $F_z$ by $z$. Differentiate first, then put in the point.`,
    `向量场 $\\vec F = (F_x, F_y, F_z)$ 的**散度**是标量

$$\\nabla \\cdot \\vec F = \\frac{\\partial F_x}{\\partial x} + \\frac{\\partial F_y}{\\partial y} + \\frac{\\partial F_z}{\\partial z}.$$

它衡量场从一点**向外发散**的程度：围绕该点的小盒子单位体积的净向外通量。像正电荷附近的 $\\vec E$ 那样从一点涌出的场，在那里散度为正；流入的场散度为负；只旋转的场散度为零。

对 $\\vec F = (x^2,\\ 3y,\\ -z)$，在 $(1, 0, 2)$ 处：$\\nabla \\cdot \\vec F = 2x + 3 - 1 = 2 + 3 - 1 = 4$。

> **注意。** 每个分量只对**它自己的**坐标求导：$F_x$ 对 $x$，$F_y$ 对 $y$，$F_z$ 对 $z$。先求导，再代入点的坐标。`,
  ),
  generate(rng) {
    const [a, m, b, n, c, p, x, y, z] = rng.cycle(divergenceCases);
    const dx = a * m * x ** (m - 1);
    const dy = b * n * y ** (n - 1);
    const dz = c * p * z ** (p - 1);
    const div = dx + dy + dz;
    const field = vec(mono(a, "x", m), mono(b, "y", n), mono(c, "z", p));
    const parts = sum([mono(a * m, "x", m - 1), mono(b * n, "y", n - 1), mono(c * p, "z", p - 1)]);
    return ask(
      t(
        `What is the divergence of $\\vec F = ${field}$ at the point $(${x}, ${y}, ${z})$?`,
        `$\\vec F = ${field}$ 在点 $(${x}, ${y}, ${z})$ 处的散度是多少？`,
      ),
      div,
      "",
      [
        slip(
          a * x ** m + b * y ** n + c * z ** p,
          t("Differentiate each component before putting in the point.", "先对每个分量求导，再代入点的坐标。"),
        ),
        slip(
          a * m * x ** m + b * n * y ** n + c * p * z ** p,
          t("The derivative of $x^n$ is $nx^{n-1}$: lower the power by one.", "$x^n$ 的导数是 $nx^{n-1}$：指数要减一。"),
        ),
        slip(
          dx,
          t(
            "Add all three partial derivatives, not only $\\partial F_x/\\partial x$.",
            "三个偏导数都要相加，不只是 $\\partial F_x/\\partial x$。",
          ),
        ),
      ],
      t(
        `Differentiate each component by its own coordinate:

$$\\nabla \\cdot \\vec F = ${parts}.$$

At $(${x}, ${y}, ${z})$ the three terms are $${dx}$, $${dy}$ and $${dz}$, so $\\nabla \\cdot \\vec F = ${div}$.

**Check.** The sign says whether the field spreads out (${div > 0 ? "here, yes" : "here, no: it converges"}) at that point. ✓`,
        `每个分量对它自己的坐标求导：

$$\\nabla \\cdot \\vec F = ${parts}.$$

在 $(${x}, ${y}, ${z})$ 处三项分别为 $${dx}$、$${dy}$ 和 $${dz}$，所以 $\\nabla \\cdot \\vec F = ${div}$。

**检验。** 符号说明场在该点是否向外发散（${div > 0 ? "这里是" : "这里不是，而是汇聚"}）。✓`,
      ),
    );
  },
};

/** curlCases are fields (α yᵐ, β xⁿ, c z) as [α, m, β, n, c] and a point (x, y) in the plane z = 1. */
const curlCases: readonly (readonly [number, number, number, number, number, number, number])[] = [
  [-2, 1, 2, 1, 3, 1, 1],
  [3, 2, 1, 2, 1, 2, 1],
  [-1, 2, 4, 1, 2, 3, 2],
  [2, 3, -1, 2, 5, 1, 1],
  [1, 1, 3, 3, -2, 1, 2],
  [-4, 1, 1, 1, 1, 0, 0],
  [2, 2, 2, 3, 3, -1, 1],
  [-3, 3, 2, 1, 4, 2, -1],
  [5, 1, -2, 2, 1, 3, 0],
  [1, 2, 1, 2, -1, 1, -3],
  [-2, 3, 3, 2, 2, 2, 1],
  [4, 1, 6, 1, 1, 5, 5],
];

const curlKP: KnowledgePointDef = {
  id: "curl-of-a-field",
  title: t("The curl of a field", "场的旋度"),
  explanation: t(
    `The **curl** of $\\vec F$ is the vector

$$\\nabla \\times \\vec F = \\left(\\frac{\\partial F_z}{\\partial y} - \\frac{\\partial F_y}{\\partial z},\\ \\frac{\\partial F_x}{\\partial z} - \\frac{\\partial F_z}{\\partial x},\\ \\frac{\\partial F_y}{\\partial x} - \\frac{\\partial F_x}{\\partial y}\\right).$$

It measures how much the field **circulates** around a point: its component along $\\hat z$ is the circulation per unit area of a tiny loop in the $xy$ plane, counted anticlockwise. A paddle wheel placed in a flow with curl would spin.

For the rigid rotation $\\vec F = (-y,\\ x,\\ 0)$: $(\\nabla \\times \\vec F)_z = 1 - (-1) = 2$ everywhere. For $\\vec F = (x, y, 0)$, which only spreads out, the curl is zero.

> **Watch out.** The order matters: $(\\nabla \\times \\vec F)_z = \\frac{\\partial F_y}{\\partial x} - \\frac{\\partial F_x}{\\partial y}$, the $y$ component differentiated by $x$ first. Swapping the terms flips the sign.`,
    `$\\vec F$ 的**旋度**是向量

$$\\nabla \\times \\vec F = \\left(\\frac{\\partial F_z}{\\partial y} - \\frac{\\partial F_y}{\\partial z},\\ \\frac{\\partial F_x}{\\partial z} - \\frac{\\partial F_z}{\\partial x},\\ \\frac{\\partial F_y}{\\partial x} - \\frac{\\partial F_x}{\\partial y}\\right).$$

它衡量场绕一点**环流**的程度：沿 $\\hat z$ 的分量是 $xy$ 平面内一个小回路单位面积的环量，按逆时针计。放在有旋度的流动中的小桨轮会转动。

对刚体转动 $\\vec F = (-y,\\ x,\\ 0)$：处处 $(\\nabla \\times \\vec F)_z = 1 - (-1) = 2$。对只向外发散的 $\\vec F = (x, y, 0)$，旋度为零。

> **注意。** 顺序很重要：$(\\nabla \\times \\vec F)_z = \\frac{\\partial F_y}{\\partial x} - \\frac{\\partial F_x}{\\partial y}$，先是 $y$ 分量对 $x$ 求导。两项交换会使符号反过来。`,
  ),
  generate(rng) {
    const [al, m, be, n, c, x, y] = rng.cycle(curlCases);
    const dFy = be * n * x ** (n - 1);
    const dFx = al * m * y ** (m - 1);
    const curl = dFy - dFx;
    const field = vec(mono(al, "y", m), mono(be, "x", n), mono(c, "z", 1));
    return ask(
      t(
        `What is the $z$ component of the curl of $\\vec F = ${field}$ at the point $(${x}, ${y}, 1)$?`,
        `$\\vec F = ${field}$ 的旋度在点 $(${x}, ${y}, 1)$ 处的 $z$ 分量是多少？`,
      ),
      curl,
      "",
      [
        slip(
          -curl,
          t(
            "$(\\nabla \\times \\vec F)_z = \\partial F_y/\\partial x - \\partial F_x/\\partial y$, not the other way round.",
            "$(\\nabla \\times \\vec F)_z = \\partial F_y/\\partial x - \\partial F_x/\\partial y$，不是反过来。",
          ),
        ),
        slip(dFy + dFx, t("The two terms are subtracted, not added.", "两项相减，不是相加。")),
        slip(dFy, t("Include $-\\partial F_x/\\partial y$ too.", "还要减去 $\\partial F_x/\\partial y$。")),
      ],
      t(
        `Only $F_x$ and $F_y$ enter the $z$ component; $F_z = ${mono(c, "z", 1)}$ does not.

$$\\frac{\\partial F_y}{\\partial x} = ${dFy},\\qquad \\frac{\\partial F_x}{\\partial y} = ${dFx},\\qquad (\\nabla \\times \\vec F)_z = ${dFy} - (${dFx}) = ${curl}.$$

**Check.** A positive value means anticlockwise circulation seen from $+z$; here it is ${curl > 0 ? "anticlockwise" : "clockwise"}. ✓`,
        `只有 $F_x$ 和 $F_y$ 进入 $z$ 分量；$F_z = ${mono(c, "z", 1)}$ 不进入。

$$\\frac{\\partial F_y}{\\partial x} = ${dFy},\\qquad \\frac{\\partial F_x}{\\partial y} = ${dFx},\\qquad (\\nabla \\times \\vec F)_z = ${dFy} - (${dFx}) = ${curl}.$$

**检验。** 正值表示从 $+z$ 看为逆时针环流；这里是${curl > 0 ? "逆时针" : "顺时针"}。✓`,
      ),
    );
  },
};

/** theoremCases are a field (a x, b y, c z) in V/m with a cube of side L in m, or a rotating flow of angular speed ω in rad/s with a circle of radius R in m. */
const theoremCases: readonly (
  | { readonly kind: "cube"; readonly a: number; readonly b: number; readonly c: number; readonly L: number }
  | { readonly kind: "circle"; readonly w: number; readonly R: number }
)[] = [
  { kind: "cube", a: 200, b: 300, c: -100, L: 0.2 },
  { kind: "circle", w: 2, R: 0.5 },
  { kind: "cube", a: 50, b: 50, c: 50, L: 0.5 },
  { kind: "circle", w: 0.5, R: 2 },
  { kind: "cube", a: 1000, b: -400, c: 200, L: 0.1 },
  { kind: "circle", w: 3, R: 0.1 },
  { kind: "cube", a: 120, b: 0, c: 80, L: 0.3 },
  { kind: "circle", w: 1.5, R: 1 },
  { kind: "cube", a: -300, b: 500, c: 100, L: 0.4 },
  { kind: "circle", w: 10, R: 0.2 },
  { kind: "cube", a: 600, b: 600, c: -200, L: 0.25 },
  { kind: "circle", w: 0.8, R: 3 },
];

const theoremsKP: KnowledgePointDef = {
  id: "divergence-and-stokes-theorems",
  title: t("The divergence and Stokes theorems", "散度定理与斯托克斯定理"),
  explanation: t(
    `Two theorems turn the local derivatives into totals.

The **divergence theorem**: the flux out of a closed surface equals the divergence added up through the volume inside,

$$\\oint_S \\vec F \\cdot \\mathrm{d}\\vec A = \\int_V (\\nabla \\cdot \\vec F)\\,\\mathrm{d}V.$$

**Stokes's theorem**: the circulation around a closed loop equals the curl added up over any surface it bounds,

$$\\oint_C \\vec F \\cdot \\mathrm{d}\\vec l = \\int_S (\\nabla \\times \\vec F) \\cdot \\mathrm{d}\\vec A.$$

When the divergence or curl is constant, the integral is that constant times a volume or an area. For $\\vec E = (ax, by, cz)$, $\\nabla \\cdot \\vec E = a + b + c$, so the flux out of a cube of side $L$ is $(a + b + c)L^3$. For a fluid turning like a rigid body, $\\vec v = \\omega(-y, x, 0)$, the curl is $2\\omega$, so the circulation round a circle of radius $R$ is $2\\omega \\cdot \\pi R^2$.

> **Watch out.** The divergence theorem multiplies by a **volume**, Stokes's theorem by an **area**; and the curl of a rigid rotation is $2\\omega$, not $\\omega$.`,
    `两个定理把局部导数变成总量。

**散度定理**：穿出闭合曲面的通量，等于其内部体积中散度的总和，

$$\\oint_S \\vec F \\cdot \\mathrm{d}\\vec A = \\int_V (\\nabla \\cdot \\vec F)\\,\\mathrm{d}V.$$

**斯托克斯定理**：沿闭合回路的环量，等于它所围任一曲面上旋度的总和，

$$\\oint_C \\vec F \\cdot \\mathrm{d}\\vec l = \\int_S (\\nabla \\times \\vec F) \\cdot \\mathrm{d}\\vec A.$$

散度或旋度为常量时，积分就是这个常量乘以体积或面积。对 $\\vec E = (ax, by, cz)$，$\\nabla \\cdot \\vec E = a + b + c$，所以穿出边长 $L$ 的立方体的通量为 $(a + b + c)L^3$。对像刚体一样转动的流体 $\\vec v = \\omega(-y, x, 0)$，旋度为 $2\\omega$，所以沿半径 $R$ 的圆的环量为 $2\\omega \\cdot \\pi R^2$。

> **注意。** 散度定理乘的是**体积**，斯托克斯定理乘的是**面积**；刚体转动的旋度是 $2\\omega$，不是 $\\omega$。`,
  ),
  generate(rng) {
    const f = rng.cycle(theoremCases);
    if (f.kind === "cube") {
      const div = f.a + f.b + f.c;
      const flux = div * f.L ** 3;
      const field = vec(mono(f.a, "x", 1), mono(f.b, "y", 1), mono(f.c, "z", 1));
      return ask(
        t(
          `An electric field is $\\vec E = ${field}\\ \\mathrm{V/m}$, with $x, y, z$ in metres. What is the electric flux out of the closed surface of a cube of side $${f.L}\\ \\mathrm{m}$ with one corner at the origin and edges along the axes?`,
          `电场为 $\\vec E = ${field}\\ \\mathrm{V/m}$，$x, y, z$ 以米为单位。一个边长 $${f.L}\\ \\mathrm{m}$、一个顶点在原点、棱沿坐标轴的立方体，穿出其闭合表面的电通量是多少？`,
        ),
        flux,
        "V·m",
        [
          slip(
            div * f.L ** 2,
            t("The divergence theorem multiplies by the volume $L^3$, not an area.", "散度定理乘的是体积 $L^3$，不是面积。"),
          ),
          slip(f.a * f.L ** 3, t("The divergence adds all three derivatives, $a + b + c$.", "散度要把三个导数都加上：$a + b + c$。")),
        ],
        t(
          `The divergence is constant:

$$\\nabla \\cdot \\vec E = ${f.a} + ${f.b} + ${f.c} = ${div}\\ \\mathrm{V/m^2}.$$

By the divergence theorem the flux is this times the volume: $${div} \\times ${f.L}^3 = ${sq(flux, "V·m")}$.

**Check.** On the faces through the origin the outward normal points along $-x$, $-y$ or $-z$ where the field component is zero; only the three far faces carry flux, $aL \\cdot L^2 + bL \\cdot L^2 + cL \\cdot L^2$, the same. ✓`,
          `散度是常量：

$$\\nabla \\cdot \\vec E = ${f.a} + ${f.b} + ${f.c} = ${div}\\ \\mathrm{V/m^2}.$$

由散度定理，通量等于它乘以体积：$${div} \\times ${f.L}^3 = ${sq(flux, "V·m")}$。

**检验。** 过原点的三个面上，场的法向分量为零；只有三个远端的面有通量，$aL \\cdot L^2 + bL \\cdot L^2 + cL \\cdot L^2$，结果相同。✓`,
        ),
      );
    }
    const circ = 2 * f.w * Math.PI * f.R ** 2;
    return ask(
      t(
        `Water in a tank turns like a rigid body, $\\vec v = ${f.w}\\,(-y,\\ x,\\ 0)\\ \\mathrm{m/s}$ with $x, y$ in metres. What is the circulation $\\oint \\vec v \\cdot \\mathrm{d}\\vec l$ round a circle of radius $${f.R}\\ \\mathrm{m}$ about the axis, taken anticlockwise?`,
        `水箱中的水像刚体一样转动，$\\vec v = ${f.w}\\,(-y,\\ x,\\ 0)\\ \\mathrm{m/s}$，$x, y$ 以米为单位。沿绕轴、半径 $${f.R}\\ \\mathrm{m}$ 的圆逆时针的环量 $\\oint \\vec v \\cdot \\mathrm{d}\\vec l$ 是多少？`,
      ),
      circ,
      "m^2/s",
      [
        slip(
          f.w * Math.PI * f.R ** 2,
          t("The curl of a rigid rotation is $2\\omega$, not $\\omega$.", "刚体转动的旋度是 $2\\omega$，不是 $\\omega$。"),
        ),
        slip(
          2 * f.w * 2 * Math.PI * f.R,
          t(
            "Stokes's theorem multiplies the curl by the area $\\pi R^2$, not the circumference.",
            "斯托克斯定理用旋度乘以面积 $\\pi R^2$，不是周长。",
          ),
        ),
      ],
      t(
        `The curl is constant, $(\\nabla \\times \\vec v)_z = ${f.w} - (-${f.w}) = ${2 * f.w}\\ \\mathrm{s^{-1}}$. By Stokes's theorem,

$$\\oint \\vec v \\cdot \\mathrm{d}\\vec l = ${2 * f.w} \\times \\pi \\times ${f.R}^2 \\approx ${sq(circ, "m^2/s")}.$$

**Check.** Directly: on the circle the speed is $\\omega R$ along the path, so the circulation is $\\omega R \\cdot 2\\pi R = 2\\pi\\omega R^2$, the same. ✓`,
        `旋度是常量，$(\\nabla \\times \\vec v)_z = ${f.w} - (-${f.w}) = ${2 * f.w}\\ \\mathrm{s^{-1}}$。由斯托克斯定理，

$$\\oint \\vec v \\cdot \\mathrm{d}\\vec l = ${2 * f.w} \\times \\pi \\times ${f.R}^2 \\approx ${sq(circ, "m^2/s")}.$$

**检验。** 直接算：圆上速率为 $\\omega R$，沿路径方向，所以环量为 $\\omega R \\cdot 2\\pi R = 2\\pi\\omega R^2$，结果相同。✓`,
      ),
    );
  },
};

/** vectorCalculus is the topic of divergence, curl and their theorems, the language of field equations. */
export const vectorCalculus: TopicDef = {
  id: "vector-calculus-for-fields",
  title: t("Vector calculus for fields", "场的矢量微积分"),
  summary: t(
    "Divergence and curl, and the divergence and Stokes theorems that relate them to flux and circulation.",
    "散度与旋度，以及把它们与通量和环量联系起来的散度定理与斯托克斯定理。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["gausss-law"],
  encompasses: [],
  intro: t(
    `Gauss's and Ampère's laws in integral form speak of whole surfaces and loops. To say what a field does **at each point** we need two derivatives of a vector field: the divergence, which measures spreading out, and the curl, which measures circulating.

The divergence theorem and Stokes's theorem connect the two pictures: flux through a closed surface is the divergence summed inside, and circulation round a loop is the curl summed across it.

These are the tools of the rest of electrodynamics: every one of Maxwell's equations is a statement about a divergence or a curl.`,
    `积分形式的高斯定律和安培定律讲的是整个曲面和回路。要说出场在**每一点**做什么，需要向量场的两种导数：衡量发散的散度，和衡量环流的旋度。

散度定理和斯托克斯定理把两种图景联系起来：穿过闭合曲面的通量是内部散度之和，沿回路的环量是其所围面上旋度之和。

这些是电动力学其余部分的工具：麦克斯韦方程组的每一个都是关于散度或旋度的陈述。`,
  ),
  knowledgePoints: [divergenceKP, curlKP, theoremsKP],
};

// Gauss's law in differential form

/** densityCases are fields and the ρ they imply: (ax, by, cz) in V/m, a r⃗ radially, or a x² x̂, with a, b, c in V/m² or V/m³. */
const densityCases: readonly (
  | { readonly kind: "linear"; readonly a: number; readonly b: number; readonly c: number }
  | { readonly kind: "radial"; readonly a: number }
  | { readonly kind: "square"; readonly a: number; readonly x: number }
)[] = [
  { kind: "linear", a: 2000, b: 1000, c: -500 },
  { kind: "radial", a: 3000 },
  { kind: "square", a: 4000, x: 0.5 },
  { kind: "linear", a: 500, b: 500, c: 500 },
  { kind: "radial", a: -1000 },
  { kind: "square", a: 1500, x: 2 },
  { kind: "linear", a: 4000, b: -1000, c: -1000 },
  { kind: "radial", a: 600 },
  { kind: "square", a: -2000, x: 1.5 },
  { kind: "linear", a: 0, b: 3000, c: 1000 },
  { kind: "radial", a: 8000 },
  { kind: "square", a: 500, x: 3 },
];

const chargeDensityKP: KnowledgePointDef = {
  id: "charge-density-from-a-field",
  title: t("Charge density from a field", "由场求电荷密度"),
  explanation: t(
    `Apply the divergence theorem to Gauss's law, $\\oint \\vec E \\cdot \\mathrm{d}\\vec A = Q_{\\text{enc}}/\\varepsilon_0$, for any volume at all:

$$\\int_V \\nabla \\cdot \\vec E\\,\\mathrm{d}V = \\frac{1}{\\varepsilon_0}\\int_V \\rho\\,\\mathrm{d}V\\quad\\Longrightarrow\\quad \\nabla \\cdot \\vec E = \\frac{\\rho}{\\varepsilon_0}.$$

This is **Gauss's law in differential form**. It works backwards too: given the field, $\\rho = \\varepsilon_0\\,\\nabla \\cdot \\vec E$ tells where the charge is.

A radial field $\\vec E = a\\vec r = a(x, y, z)$ has $\\nabla \\cdot \\vec E = 3a$, so $\\rho = 3\\varepsilon_0 a$ everywhere: a uniform charge density.

> **Watch out.** Charge sits only where the divergence is non-zero. Outside a point charge, $\\vec E \\propto \\hat r/r^2$ spreads out yet has zero divergence: there is no charge there.`,
    `把散度定理用于高斯定律 $\\oint \\vec E \\cdot \\mathrm{d}\\vec A = Q_{\\text{enc}}/\\varepsilon_0$，对任意体积都成立：

$$\\int_V \\nabla \\cdot \\vec E\\,\\mathrm{d}V = \\frac{1}{\\varepsilon_0}\\int_V \\rho\\,\\mathrm{d}V\\quad\\Longrightarrow\\quad \\nabla \\cdot \\vec E = \\frac{\\rho}{\\varepsilon_0}.$$

这就是**微分形式的高斯定律**。它也能反过来用：已知场，$\\rho = \\varepsilon_0\\,\\nabla \\cdot \\vec E$ 告诉我们电荷在哪里。

径向场 $\\vec E = a\\vec r = a(x, y, z)$ 的 $\\nabla \\cdot \\vec E = 3a$，所以处处 $\\rho = 3\\varepsilon_0 a$：均匀的电荷密度。

> **注意。** 只有散度不为零的地方才有电荷。点电荷外，$\\vec E \\propto \\hat r/r^2$ 虽然向外发散，散度却为零：那里没有电荷。`,
  ),
  generate(rng) {
    const f = rng.cycle(densityCases);
    const nC = (x: number) => eps0 * x * 1e9;
    if (f.kind === "linear") {
      const div = f.a + f.b + f.c;
      const field = vec(mono(f.a, "x", 1), mono(f.b, "y", 1), mono(f.c, "z", 1));
      return ask(
        t(
          `In a region the electric field is $\\vec E = ${field}\\ \\mathrm{V/m}$, with coordinates in metres. What is the charge density there, in nC/m³? (${eps0Tex}.)`,
          `某区域电场为 $\\vec E = ${field}\\ \\mathrm{V/m}$，坐标以米为单位。那里的电荷密度是多少（nC/m³）？（${eps0Tex}。）`,
        ),
        nC(div),
        "nC/m^3",
        [
          slip(
            nC(f.a),
            t(
              "Add all three derivatives: $\\nabla \\cdot \\vec E = a + b + c$.",
              "三个导数都要相加：$\\nabla \\cdot \\vec E = a + b + c$。",
            ),
          ),
        ],
        t(
          `$\\nabla \\cdot \\vec E = ${f.a} + ${f.b} + ${f.c} = ${div}\\ \\mathrm{V/m^2}$, so

$$\\rho = \\varepsilon_0\\,\\nabla \\cdot \\vec E = 8.85 \\times 10^{-12} \\times ${div} \\approx ${sq(nC(div), "nC/m^3")}.$$

**Check.** The divergence is the same everywhere, so the charge is spread uniformly. ✓`,
          `$\\nabla \\cdot \\vec E = ${f.a} + ${f.b} + ${f.c} = ${div}\\ \\mathrm{V/m^2}$，所以

$$\\rho = \\varepsilon_0\\,\\nabla \\cdot \\vec E = 8.85 \\times 10^{-12} \\times ${div} \\approx ${sq(nC(div), "nC/m^3")}.$$

**检验。** 散度处处相同，所以电荷是均匀分布的。✓`,
        ),
      );
    }
    if (f.kind === "radial") {
      return ask(
        t(
          `In a region the electric field points straight out from the origin, $\\vec E = ${f.a}\\,\\vec r\\ \\mathrm{V/m}$, where $\\vec r$ is the position vector in metres. What is the charge density there, in nC/m³? (${eps0Tex}.)`,
          `某区域电场从原点沿径向，$\\vec E = ${f.a}\\,\\vec r\\ \\mathrm{V/m}$，$\\vec r$ 是以米为单位的位置矢量。那里的电荷密度是多少（nC/m³）？（${eps0Tex}。）`,
        ),
        nC(3 * f.a),
        "nC/m^3",
        [
          slip(
            nC(f.a),
            t(
              "$\\vec r = (x, y, z)$, so $\\nabla \\cdot \\vec r = 3$: the field spreads in three directions.",
              "$\\vec r = (x, y, z)$，所以 $\\nabla \\cdot \\vec r = 3$：场向三个方向发散。",
            ),
          ),
        ],
        t(
          `With $\\vec E = ${f.a}(x, y, z)$, each of the three derivatives is $${f.a}$, so $\\nabla \\cdot \\vec E = ${3 * f.a}\\ \\mathrm{V/m^2}$ and

$$\\rho = \\varepsilon_0\\,\\nabla \\cdot \\vec E = 8.85 \\times 10^{-12} \\times ${3 * f.a} \\approx ${sq(nC(3 * f.a), "nC/m^3")}.$$

**Check.** Inside a uniformly charged ball, $E = \\frac{\\rho r}{3\\varepsilon_0}$, a field proportional to $\\vec r$ with $a = \\frac{\\rho}{3\\varepsilon_0}$: the same relation. ✓`,
          `$\\vec E = ${f.a}(x, y, z)$，三个导数都是 $${f.a}$，所以 $\\nabla \\cdot \\vec E = ${3 * f.a}\\ \\mathrm{V/m^2}$，

$$\\rho = \\varepsilon_0\\,\\nabla \\cdot \\vec E = 8.85 \\times 10^{-12} \\times ${3 * f.a} \\approx ${sq(nC(3 * f.a), "nC/m^3")}.$$

**检验。** 均匀带电球内 $E = \\frac{\\rho r}{3\\varepsilon_0}$，是正比于 $\\vec r$ 的场，$a = \\frac{\\rho}{3\\varepsilon_0}$：关系相同。✓`,
        ),
      );
    }
    const div = 2 * f.a * f.x;
    return ask(
      t(
        `In a region the electric field is $\\vec E = ${f.a}\\,x^2\\,\\hat x\\ \\mathrm{V/m}$, with $x$ in metres. What is the charge density at $x = ${f.x}\\ \\mathrm{m}$, in nC/m³? (${eps0Tex}.)`,
        `某区域电场为 $\\vec E = ${f.a}\\,x^2\\,\\hat x\\ \\mathrm{V/m}$，$x$ 以米为单位。$x = ${f.x}\\ \\mathrm{m}$ 处的电荷密度是多少（nC/m³）？（${eps0Tex}。）`,
      ),
      nC(div),
      "nC/m^3",
      [
        slip(
          nC(f.a * f.x ** 2),
          t("Use the divergence $\\partial E_x/\\partial x$, not the field itself.", "要用散度 $\\partial E_x/\\partial x$，不是场本身。"),
        ),
        slip(
          nC(f.a * f.x),
          t("$\\frac{\\mathrm{d}}{\\mathrm{d}x}x^2 = 2x$: keep the 2.", "$\\frac{\\mathrm{d}}{\\mathrm{d}x}x^2 = 2x$：不要丢掉 2。"),
        ),
      ],
      t(
        `Only $E_x$ is non-zero, so $\\nabla \\cdot \\vec E = \\frac{\\partial}{\\partial x}(${f.a}x^2) = ${2 * f.a}x = ${div}\\ \\mathrm{V/m^2}$ at $x = ${f.x}$. Then

$$\\rho = \\varepsilon_0\\,\\nabla \\cdot \\vec E = 8.85 \\times 10^{-12} \\times ${div} \\approx ${sq(nC(div), "nC/m^3")}.$$

**Check.** The density grows with $x$, so it is not uniform: the field must grow faster than linearly. ✓`,
        `只有 $E_x$ 不为零，所以在 $x = ${f.x}$ 处 $\\nabla \\cdot \\vec E = \\frac{\\partial}{\\partial x}(${f.a}x^2) = ${2 * f.a}x = ${div}\\ \\mathrm{V/m^2}$。于是

$$\\rho = \\varepsilon_0\\,\\nabla \\cdot \\vec E = 8.85 \\times 10^{-12} \\times ${div} \\approx ${sq(nC(div), "nC/m^3")}.$$

**检验。** 密度随 $x$ 增大，并不均匀：场必须比线性增长得更快。✓`,
      ),
    );
  },
};

const ballFigure = fig(
  graph({ xMax: 3, xStep: 0.5, yMin: 0, yMax: 1.2, yStep: 0.25, xName: "r/R", yName: "E/E(R)", xLabelEvery: 2, yLabelEvery: 2 }, [
    {
      kind: "line",
      points: [
        [0, 0],
        [1, 1],
      ],
      accent: true,
    },
    { kind: "line", points: curve((r) => 1 / r ** 2, 1, 3), accent: true },
    { kind: "guide", at: [1, 1] },
  ]),
  "The field of a uniformly charged ball against distance from the centre in units of its radius R: a straight line rising from zero at the centre to its peak at r = R, then falling as 1/r² outside.",
  "均匀带电球的场随到球心距离（以球半径 R 为单位）的变化：从球心处的零沿直线上升到 r = R 处的最大值，球外按 1/r² 下降。",
);

/** ballCases are a ball's charge density in µC/m³, its radius R and a radius r inside, in m. */
const ballCases: readonly (readonly [number, number, number])[] = [
  [1, 0.2, 0.1],
  [2, 0.5, 0.3],
  [0.5, 0.1, 0.05],
  [4, 0.3, 0.1],
  [1.5, 1, 0.6],
  [3, 0.2, 0.15],
  [0.8, 0.4, 0.25],
  [5, 0.1, 0.02],
  [2.5, 0.6, 0.4],
  [6, 0.05, 0.03],
  [0.2, 2, 1.2],
  [1.2, 0.8, 0.5],
];

const ballKP: KnowledgePointDef = {
  id: "field-inside-a-uniformly-charged-ball",
  title: t("The field inside a uniformly charged ball", "均匀带电球内部的场"),
  explanation: t(
    `In spherical coordinates, for a field that points along $\\hat r$ and depends only on $r$, the divergence is

$$\\nabla \\cdot \\vec E = \\frac{1}{r^2}\\frac{\\mathrm{d}}{\\mathrm{d}r}\\left(r^2E\\right).$$

Inside a ball of uniform density $\\rho$, Gauss's law gives $\\frac{1}{r^2}\\frac{\\mathrm{d}}{\\mathrm{d}r}(r^2E) = \\frac{\\rho}{\\varepsilon_0}$. Integrating from the centre, where $E$ must be finite, $r^2E = \\frac{\\rho r^3}{3\\varepsilon_0}$:

$$E = \\frac{\\rho r}{3\\varepsilon_0}\\quad (r \\le R).$$

Outside, $\\rho = 0$, so $r^2E$ is constant and $E \\propto \\frac{1}{r^2}$: the field of a point charge $Q = \\frac43\\pi R^3\\rho$.

{{figure 0}}

> **Watch out.** Inside, $E$ grows with $r$ and the radius in the formula is the point's $r$, not the ball's $R$. The factor 3 comes from three dimensions.`,
    `在球坐标中，对沿 $\\hat r$、只依赖于 $r$ 的场，散度为

$$\\nabla \\cdot \\vec E = \\frac{1}{r^2}\\frac{\\mathrm{d}}{\\mathrm{d}r}\\left(r^2E\\right).$$

在密度均匀为 $\\rho$ 的球内，高斯定律给出 $\\frac{1}{r^2}\\frac{\\mathrm{d}}{\\mathrm{d}r}(r^2E) = \\frac{\\rho}{\\varepsilon_0}$。从球心（那里 $E$ 必须有限）积分，$r^2E = \\frac{\\rho r^3}{3\\varepsilon_0}$：

$$E = \\frac{\\rho r}{3\\varepsilon_0}\\quad (r \\le R).$$

球外 $\\rho = 0$，所以 $r^2E$ 为常量，$E \\propto \\frac{1}{r^2}$：等于点电荷 $Q = \\frac43\\pi R^3\\rho$ 的场。

{{figure 0}}

> **注意。** 球内 $E$ 随 $r$ 增大，公式中的半径是该点的 $r$，不是球的 $R$。因子 3 来自三维。`,
  ),
  figures: [ballFigure],
  generate(rng) {
    const [rhoU, R, r] = rng.cycle(ballCases);
    const rho = rhoU * 1e-6;
    const E = (rho * r) / (3 * eps0) / 1000;
    return ask(
      t(
        `A ball of radius $${R}\\ \\mathrm{m}$ carries a uniform charge density $${rhoU}\\ \\mathrm{\\mu C/m^3}$. What is the electric field $${r}\\ \\mathrm{m}$ from its centre, in kV/m? (${eps0Tex}.)`,
        `半径 $${R}\\ \\mathrm{m}$ 的球带均匀电荷密度 $${rhoU}\\ \\mathrm{\\mu C/m^3}$。距球心 $${r}\\ \\mathrm{m}$ 处的电场是多少（kV/m）？（${eps0Tex}。）`,
      ),
      E,
      "kV/m",
      [
        slip(
          3 * E,
          t(
            "In three dimensions $E = \\frac{\\rho r}{3\\varepsilon_0}$: divide by 3.",
            "三维中 $E = \\frac{\\rho r}{3\\varepsilon_0}$：要除以 3。",
          ),
        ),
        slip((E * R) / r, t("Use the point's distance $r$, not the ball's radius.", "要用该点到球心的距离 $r$，不是球的半径。")),
        slip(
          1.5 * E,
          t(
            "$\\frac{\\rho r}{2\\varepsilon_0}$ is the field in a long cylinder; a ball has $\\frac{\\rho r}{3\\varepsilon_0}$.",
            "$\\frac{\\rho r}{2\\varepsilon_0}$ 是长圆柱内的场；球内是 $\\frac{\\rho r}{3\\varepsilon_0}$。",
          ),
        ),
      ],
      t(
        `The point is inside, since $${r} < ${R}$, so

$$E = \\frac{\\rho r}{3\\varepsilon_0} = \\frac{${s(rho)} \\times ${r}}{3 \\times 8.85 \\times 10^{-12}} \\approx ${sq(E * 1000, "V/m")} = ${sq(E, "kV/m")}.$$

**Check.** The charge inside radius $r$ is $\\frac43\\pi r^3\\rho$; Coulomb's law with that charge gives $\\frac{\\rho r^3}{3\\varepsilon_0 r^2} = \\frac{\\rho r}{3\\varepsilon_0}$, the same. ✓`,
        `因为 $${r} < ${R}$，该点在球内，所以

$$E = \\frac{\\rho r}{3\\varepsilon_0} = \\frac{${s(rho)} \\times ${r}}{3 \\times 8.85 \\times 10^{-12}} \\approx ${sq(E * 1000, "V/m")} = ${sq(E, "kV/m")}.$$

**检验。** 半径 $r$ 内的电荷为 $\\frac43\\pi r^3\\rho$；用这个电荷代入库仑定律得 $\\frac{\\rho r^3}{3\\varepsilon_0 r^2} = \\frac{\\rho r}{3\\varepsilon_0}$，结果相同。✓`,
      ),
    );
  },
};

/** slabCases are a slab's charge density in µC/m³, its half-thickness a and the distance x from its middle plane, in cm. */
const slabCases: readonly (readonly [number, number, number])[] = [
  [2, 5, 3],
  [1, 10, 15],
  [4, 2, 1],
  [0.5, 20, 30],
  [3, 4, 2.5],
  [6, 1, 5],
  [1.5, 8, 6],
  [5, 3, 10],
  [2.5, 6, 1],
  [8, 1, 0.5],
  [0.8, 15, 25],
  [1.2, 5, 2],
];

const slabKP: KnowledgePointDef = {
  id: "field-of-a-charged-slab",
  title: t("The field of a charged slab", "带电平板层的场"),
  explanation: t(
    `Take a very wide slab, $-a < x < a$, with uniform density $\\rho$. By symmetry $\\vec E = E(x)\\,\\hat x$, with $E(0) = 0$ on the middle plane. Gauss's law in differential form reduces to

$$\\frac{\\mathrm{d}E}{\\mathrm{d}x} = \\frac{\\rho}{\\varepsilon_0}.$$

Integrating from the middle plane:

$$E = \\frac{\\rho x}{\\varepsilon_0}\\quad (|x| \\le a),\\qquad E = \\frac{\\rho a}{\\varepsilon_0}\\quad (|x| \\ge a).$$

Outside, $\\rho = 0$, so the field stops growing: it is uniform, as for a charged sheet with $\\sigma = 2\\rho a$, since $\\frac{\\sigma}{2\\varepsilon_0} = \\frac{\\rho a}{\\varepsilon_0}$.

> **Watch out.** Outside the slab the field no longer depends on $x$; and $a$ is the **half**-thickness, from the middle plane to a face.`,
    `取一块很宽的平板层 $-a < x < a$，电荷密度均匀为 $\\rho$。由对称性 $\\vec E = E(x)\\,\\hat x$，中间平面上 $E(0) = 0$。微分形式的高斯定律化为

$$\\frac{\\mathrm{d}E}{\\mathrm{d}x} = \\frac{\\rho}{\\varepsilon_0}.$$

从中间平面积分：

$$E = \\frac{\\rho x}{\\varepsilon_0}\\quad (|x| \\le a),\\qquad E = \\frac{\\rho a}{\\varepsilon_0}\\quad (|x| \\ge a).$$

层外 $\\rho = 0$，场不再增大：它是均匀的，就像面密度 $\\sigma = 2\\rho a$ 的带电平面，因为 $\\frac{\\sigma}{2\\varepsilon_0} = \\frac{\\rho a}{\\varepsilon_0}$。

> **注意。** 在层外，场不再依赖于 $x$；$a$ 是**半**厚度，从中间平面到一个表面。`,
  ),
  generate(rng) {
    const [rhoU, aCm, xCm] = rng.cycle(slabCases);
    const rho = rhoU * 1e-6;
    const a = aCm / 100;
    const x = xCm / 100;
    const inside = xCm < aCm;
    const E = (rho * (inside ? x : a)) / eps0 / 1000;
    return ask(
      t(
        `A wide slab $${2 * aCm}\\ \\mathrm{cm}$ thick carries a uniform charge density $${rhoU}\\ \\mathrm{\\mu C/m^3}$. What is the electric field $${xCm}\\ \\mathrm{cm}$ from its middle plane, in kV/m? (${eps0Tex}.)`,
        `一块厚 $${2 * aCm}\\ \\mathrm{cm}$ 的宽平板层带均匀电荷密度 $${rhoU}\\ \\mathrm{\\mu C/m^3}$。距其中间平面 $${xCm}\\ \\mathrm{cm}$ 处的电场是多少（kV/m）？（${eps0Tex}。）`,
      ),
      E,
      "kV/m",
      inside
        ? [
            slip(
              E / 2,
              t(
                "$\\frac{\\mathrm{d}E}{\\mathrm{d}x} = \\frac{\\rho}{\\varepsilon_0}$ gives $E = \\frac{\\rho x}{\\varepsilon_0}$, with no factor $\\frac12$.",
                "$\\frac{\\mathrm{d}E}{\\mathrm{d}x} = \\frac{\\rho}{\\varepsilon_0}$ 给出 $E = \\frac{\\rho x}{\\varepsilon_0}$，没有因子 $\\frac12$。",
              ),
            ),
            slip(
              (rho * a) / eps0 / 1000,
              t("The point is inside: use its distance $x$, not the half-thickness.", "该点在层内：要用它的距离 $x$，不是半厚度。"),
            ),
          ]
        : [
            slip(
              (rho * x) / eps0 / 1000,
              t("Outside the slab there is no charge, so the field stops growing at the face.", "层外没有电荷，场在表面处就不再增大。"),
            ),
            slip(
              (2 * rho * a) / eps0 / 1000,
              t(
                "$a$ is the half-thickness: $E = \\frac{\\rho a}{\\varepsilon_0}$.",
                "$a$ 是半厚度：$E = \\frac{\\rho a}{\\varepsilon_0}$。",
              ),
            ),
          ],
      t(
        `The half-thickness is $a = ${aCm}\\ \\mathrm{cm}$, so the point is ${inside ? "inside" : "outside"} the slab. ${inside ? "Integrating $\\frac{\\mathrm{d}E}{\\mathrm{d}x} = \\frac{\\rho}{\\varepsilon_0}$ from the middle plane:" : "The field grows up to the face and is constant beyond it:"}

$$E = \\frac{\\rho ${inside ? "x" : "a"}}{\\varepsilon_0} = \\frac{${s(rho)} \\times ${inside ? x : a}}{8.85 \\times 10^{-12}} \\approx ${sq(E, "kV/m")}.$$

**Check.** The answer is no larger than the field at the face, $\\frac{\\rho a}{\\varepsilon_0}$, the largest value anywhere. ✓`,
        `半厚度 $a = ${aCm}\\ \\mathrm{cm}$，所以该点在层${inside ? "内" : "外"}。${inside ? "从中间平面积分 $\\frac{\\mathrm{d}E}{\\mathrm{d}x} = \\frac{\\rho}{\\varepsilon_0}$：" : "场增大到表面为止，之外保持不变："}

$$E = \\frac{\\rho ${inside ? "x" : "a"}}{\\varepsilon_0} = \\frac{${s(rho)} \\times ${inside ? x : a}}{8.85 \\times 10^{-12}} \\approx ${sq(E, "kV/m")}.$$

**检验。** 结果不大于表面处的场 $\\frac{\\rho a}{\\varepsilon_0}$，它是各处的最大值。✓`,
      ),
    );
  },
};

/** gaussDifferential is the topic of Gauss's law at a point, ∇·E = ρ/ε₀. */
export const gaussDifferential: TopicDef = {
  id: "gausss-law-in-differential-form",
  title: t("Gauss's law in differential form", "微分形式的高斯定律"),
  summary: t(
    "∇·E = ρ/ε₀: charge density from a field, and fields inside charged balls and slabs.",
    "∇·E = ρ/ε₀：由场求电荷密度，以及带电球和带电平板层内的场。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["vector-calculus-for-fields"],
  encompasses: [],
  intro: t(
    `Gauss's law says the flux out of a closed surface is the charge inside over $\\varepsilon_0$. Shrink the surface to a point and it becomes a statement about the divergence of $\\vec E$ there.

$\\nabla \\cdot \\vec E = \\rho/\\varepsilon_0$ is the first of Maxwell's equations in the form physicists use: local, true at every point, and usable in both directions.

With it we read charge densities off fields, and find fields inside charge distributions by integrating a simple differential equation.`,
    `高斯定律说，穿出闭合曲面的通量等于内部电荷除以 $\\varepsilon_0$。把曲面缩成一点，它就变成关于该点 $\\vec E$ 散度的陈述。

$\\nabla \\cdot \\vec E = \\rho/\\varepsilon_0$ 是麦克斯韦方程组中的第一个，采用物理学家常用的形式：局部的、在每一点成立，且两个方向都能用。

有了它，可以从场读出电荷密度，也可以通过积分一个简单的微分方程求出电荷分布内部的场。`,
  ),
  knowledgePoints: [chargeDensityKP, ballKP, slabKP],
};

// Poisson's and Laplace's equations

/** poissonCases are a charge density in nC/m³ between grounded plates d cm apart, and the distance x in cm from one plate. */
const poissonCases: readonly (readonly [number, number, number])[] = [
  [10, 10, 5],
  [20, 4, 1],
  [5, 20, 5],
  [50, 2, 1],
  [8, 10, 3],
  [30, 6, 2],
  [100, 1, 0.5],
  [2, 40, 10],
  [15, 8, 6],
  [40, 5, 2],
  [25, 12, 4],
  [60, 3, 1.5],
];

const poissonKP: KnowledgePointDef = {
  id: "potential-from-poissons-equation",
  title: t("The potential from Poisson's equation", "由泊松方程求电势"),
  explanation: t(
    `Since $\\vec E = -\\nabla V$, Gauss's law $\\nabla \\cdot \\vec E = \\rho/\\varepsilon_0$ becomes **Poisson's equation**:

$$\\nabla^2 V = \\frac{\\partial^2 V}{\\partial x^2} + \\frac{\\partial^2 V}{\\partial y^2} + \\frac{\\partial^2 V}{\\partial z^2} = -\\frac{\\rho}{\\varepsilon_0}.$$

Where there is no charge it becomes **Laplace's equation**, $\\nabla^2 V = 0$.

Between two wide grounded plates at $x = 0$ and $x = d$ filled with uniform charge $\\rho$, $V'' = -\\rho/\\varepsilon_0$. Integrating twice and setting $V = 0$ at both plates:

$$V(x) = \\frac{\\rho}{2\\varepsilon_0}\\,x(d - x),$$

a parabola, highest midway: $V_{\\max} = \\frac{\\rho d^2}{8\\varepsilon_0}$.

> **Watch out.** Mind the minus sign: positive charge makes $V'' < 0$, so the potential has a **maximum** in the charge, not a minimum.`,
    `由于 $\\vec E = -\\nabla V$，高斯定律 $\\nabla \\cdot \\vec E = \\rho/\\varepsilon_0$ 变为**泊松方程**：

$$\\nabla^2 V = \\frac{\\partial^2 V}{\\partial x^2} + \\frac{\\partial^2 V}{\\partial y^2} + \\frac{\\partial^2 V}{\\partial z^2} = -\\frac{\\rho}{\\varepsilon_0}.$$

在没有电荷的地方，它变为**拉普拉斯方程** $\\nabla^2 V = 0$。

两块接地的宽平板位于 $x = 0$ 和 $x = d$，其间充满均匀电荷 $\\rho$，则 $V'' = -\\rho/\\varepsilon_0$。积分两次，并令两板处 $V = 0$：

$$V(x) = \\frac{\\rho}{2\\varepsilon_0}\\,x(d - x),$$

是一条抛物线，中点最高：$V_{\\max} = \\frac{\\rho d^2}{8\\varepsilon_0}$。

> **注意。** 注意负号：正电荷使 $V'' < 0$，所以电势在电荷中有**极大值**，而不是极小值。`,
  ),
  generate(rng) {
    const [rhoN, dCm, xCm] = rng.cycle(poissonCases);
    const rho = rhoN * 1e-9;
    const d = dCm / 100;
    const x = xCm / 100;
    const V = (rho * x * (d - x)) / (2 * eps0);
    return ask(
      t(
        `The space between two wide parallel plates $${dCm}\\ \\mathrm{cm}$ apart, both grounded, is filled with a uniform charge density $${rhoN}\\ \\mathrm{nC/m^3}$. What is the potential $${xCm}\\ \\mathrm{cm}$ from one plate? (${eps0Tex}.)`,
        `两块相距 $${dCm}\\ \\mathrm{cm}$ 的宽平行板都接地，其间充满均匀电荷密度 $${rhoN}\\ \\mathrm{nC/m^3}$。距一块板 $${xCm}\\ \\mathrm{cm}$ 处的电势是多少？（${eps0Tex}。）`,
      ),
      V,
      "V",
      [
        slip(
          2 * V,
          t(
            "Integrating $V'' = -\\rho/\\varepsilon_0$ twice gives the factor $\\frac{1}{2}$.",
            "对 $V'' = -\\rho/\\varepsilon_0$ 积分两次会得到因子 $\\frac{1}{2}$。",
          ),
        ),
        slip(
          (rho * x * x) / (2 * eps0),
          t(
            "Both plates are at zero, so $V = \\frac{\\rho}{2\\varepsilon_0}x(d - x)$, not $\\frac{\\rho x^2}{2\\varepsilon_0}$.",
            "两板都为零，所以 $V = \\frac{\\rho}{2\\varepsilon_0}x(d - x)$，不是 $\\frac{\\rho x^2}{2\\varepsilon_0}$。",
          ),
        ),
        slip(-V, t("Positive charge raises the potential above the grounded plates.", "正电荷使电势高于接地的板。")),
      ],
      t(
        `Solving $V'' = -\\rho/\\varepsilon_0$ with $V(0) = V(d) = 0$ gives $V = \\frac{\\rho}{2\\varepsilon_0}x(d - x)$. With $x = ${x}\\ \\mathrm{m}$ and $d = ${d}\\ \\mathrm{m}$:

$$V = \\frac{${s(rho)} \\times ${x} \\times ${s(d - x)}}{2 \\times 8.85 \\times 10^{-12}} \\approx ${sq(V, "V")}.$$

**Check.** It is no more than the midway maximum $\\frac{\\rho d^2}{8\\varepsilon_0} \\approx ${sq((rho * d * d) / (8 * eps0), "V")}$. ✓`,
        `在 $V(0) = V(d) = 0$ 下解 $V'' = -\\rho/\\varepsilon_0$，得 $V = \\frac{\\rho}{2\\varepsilon_0}x(d - x)$。代入 $x = ${x}\\ \\mathrm{m}$、$d = ${d}\\ \\mathrm{m}$：

$$V = \\frac{${s(rho)} \\times ${x} \\times ${s(d - x)}}{2 \\times 8.85 \\times 10^{-12}} \\approx ${sq(V, "V")}.$$

**检验。** 它不超过中点处的最大值 $\\frac{\\rho d^2}{8\\varepsilon_0} \\approx ${sq((rho * d * d) / (8 * eps0), "V")}$。✓`,
      ),
    );
  },
};

/** laplaceCases ask the coefficient c making a x² + b y² + c z² harmonic, or the average of a(x² − y²) + b z over a sphere centred at (x0, y0, z0) with radius R. */
const laplaceCases: readonly (
  | { readonly kind: "coef"; readonly a: number; readonly b: number }
  | {
      readonly kind: "mean";
      readonly a: number;
      readonly b: number;
      readonly x: number;
      readonly y: number;
      readonly z: number;
      readonly R: number;
    }
)[] = [
  { kind: "coef", a: 3, b: 2 },
  { kind: "mean", a: 2, b: 5, x: 1, y: 0, z: 2, R: 0.5 },
  { kind: "coef", a: -1, b: 4 },
  { kind: "mean", a: 1, b: 3, x: 2, y: 1, z: 1, R: 0.3 },
  { kind: "coef", a: 5, b: -2 },
  { kind: "mean", a: 4, b: 2, x: 0, y: 1, z: 3, R: 1 },
  { kind: "coef", a: 1, b: 1 },
  { kind: "mean", a: -1, b: 6, x: 3, y: 1, z: 1, R: 0.5 },
  { kind: "coef", a: -3, b: -1 },
  { kind: "mean", a: 3, b: -2, x: 1, y: 2, z: -1, R: 0.4 },
  { kind: "coef", a: 2, b: 7 },
  { kind: "mean", a: 0.5, b: 4, x: 4, y: 2, z: 0.5, R: 1 },
];

const laplaceKP: KnowledgePointDef = {
  id: "properties-of-laplaces-equation",
  title: t("Properties of Laplace's equation", "拉普拉斯方程的性质"),
  explanation: t(
    `A potential that obeys $\\nabla^2 V = 0$ in a region with no charge is called **harmonic**. Two facts follow.

First, the curvatures must balance: $\\frac{\\partial^2 V}{\\partial x^2} + \\frac{\\partial^2 V}{\\partial y^2} + \\frac{\\partial^2 V}{\\partial z^2} = 0$. For $V = ax^2 + by^2 + cz^2$ this needs $2a + 2b + 2c = 0$, so $c = -(a + b)$.

Second, the **mean value property**: the potential at any point equals the average of $V$ over any sphere centred there (with no charge inside). So $V$ can have **no maximum or minimum** inside a charge-free region; its extremes lie on the boundary. This is Earnshaw's theorem in disguise: no static field can trap a charge in stable equilibrium.

> **Watch out.** The average over the sphere equals the value at the **centre**, whatever the radius; the value at a point on the sphere is generally different.`,
    `在没有电荷的区域满足 $\\nabla^2 V = 0$ 的电势称为**调和的**。由此有两个结论。

第一，各方向的弯曲必须平衡：$\\frac{\\partial^2 V}{\\partial x^2} + \\frac{\\partial^2 V}{\\partial y^2} + \\frac{\\partial^2 V}{\\partial z^2} = 0$。对 $V = ax^2 + by^2 + cz^2$，需要 $2a + 2b + 2c = 0$，所以 $c = -(a + b)$。

第二，**平均值性质**：任一点的电势等于以它为中心的任一球面（内部无电荷）上 $V$ 的平均值。所以在无电荷区域内 $V$ **不可能有极大或极小值**；极值都在边界上。这就是恩肖定理的另一种说法：静电场不能把电荷束缚在稳定平衡中。

> **注意。** 球面上的平均值等于**球心**处的值，与半径无关；球面上某点的值一般不同。`,
  ),
  generate(rng) {
    const f = rng.cycle(laplaceCases);
    if (f.kind === "coef") {
      const c = -(f.a + f.b);
      return ask(
        t(
          `In a charge-free region the potential is $V = ${mono(f.a, "x", 2)} ${f.b < 0 ? "-" : "+"} ${mono(Math.abs(f.b), "y", 2)} + cz^2$, in volts with coordinates in metres. What must $c$ be, in V/m²?`,
          `在无电荷区域，电势为 $V = ${mono(f.a, "x", 2)} ${f.b < 0 ? "-" : "+"} ${mono(Math.abs(f.b), "y", 2)} + cz^2$（单位为伏特，坐标以米为单位）。$c$ 必须是多少（V/m²）？`,
        ),
        c,
        "V/m^2",
        [
          slip(
            f.a + f.b,
            t(
              "The second derivatives must add to zero, so $c$ has the opposite sign of $a + b$.",
              "二阶导数之和必须为零，所以 $c$ 与 $a + b$ 异号。",
            ),
          ),
          slip(-f.a, t("All three curvatures must balance: $c = -(a + b)$.", "三个方向的弯曲都要平衡：$c = -(a + b)$。")),
        ],
        t(
          `No charge means $\\nabla^2 V = 0$:

$$2(${f.a}) + 2(${f.b}) + 2c = 0\\quad\\Longrightarrow\\quad c = -(${f.a} + ${f.b}) = ${c}\\ \\mathrm{V/m^2}.$$

**Check.** The coefficients $${f.a}$, $${f.b}$ and $${c}$ add to zero, so $V$ curves up in some directions and down in others: no minimum or maximum. ✓`,
          `没有电荷意味着 $\\nabla^2 V = 0$：

$$2(${f.a}) + 2(${f.b}) + 2c = 0\\quad\\Longrightarrow\\quad c = -(${f.a} + ${f.b}) = ${c}\\ \\mathrm{V/m^2}.$$

**检验。** 系数 $${f.a}$、$${f.b}$ 与 $${c}$ 之和为零，所以 $V$ 在某些方向上凹、某些方向上凸：没有极小或极大值。✓`,
        ),
      );
    }
    const V0 = f.a * (f.x ** 2 - f.y ** 2) + f.b * f.z;
    return ask(
      t(
        `In a charge-free region the potential is $V = ${f.a}(x^2 - y^2) + ${f.b}z$, in volts with coordinates in metres. What is the average of $V$ over a sphere of radius $${f.R}\\ \\mathrm{m}$ centred at $(${f.x}, ${f.y}, ${f.z})$?`,
        `在无电荷区域，电势为 $V = ${f.a}(x^2 - y^2) + ${f.b}z$（单位为伏特，坐标以米为单位）。以 $(${f.x}, ${f.y}, ${f.z})$ 为中心、半径 $${f.R}\\ \\mathrm{m}$ 的球面上 $V$ 的平均值是多少？`,
      ),
      V0,
      "V",
      [
        slip(
          V0 + f.b * f.R,
          t("The average equals the value at the centre, not at the top of the sphere.", "平均值等于球心处的值，不是球顶的值。"),
        ),
        slip(0, t("The average is not zero: it is the potential at the centre.", "平均值不是零，而是球心处的电势。")),
      ],
      t(
        `$\\nabla^2 V = 2${f.a === 1 ? "" : `(${f.a})`} - 2${f.a === 1 ? "" : `(${f.a})`} + 0 = 0$, so $V$ is harmonic and its average over the sphere equals its value at the centre:

$$\\bar V = V(${f.x}, ${f.y}, ${f.z}) = ${f.a}(${f.x ** 2} - ${f.y ** 2}) + ${f.b} \\times ${f.z} = ${s(V0)}\\ \\mathrm{V}.$$

**Check.** The radius does not enter: the parts of the sphere above and below the centre's value cancel in the average. ✓`,
        `$\\nabla^2 V = 2${f.a === 1 ? "" : `(${f.a})`} - 2${f.a === 1 ? "" : `(${f.a})`} + 0 = 0$，所以 $V$ 是调和的，它在球面上的平均值等于球心处的值：

$$\\bar V = V(${f.x}, ${f.y}, ${f.z}) = ${f.a}(${f.x ** 2} - ${f.y ** 2}) + ${f.b} \\times ${f.z} = ${s(V0)}\\ \\mathrm{V}.$$

**检验。** 半径不出现：球面上高于和低于球心值的部分在平均中相互抵消。✓`,
      ),
    );
  },
};

const shellsFigure = fig(
  graph({ xMax: 3.2, xStep: 0.5, yMin: 0, yMax: 110, yStep: 25, xName: "r/cm", yName: "V/V", xLabelEvery: 2, yLabelEvery: 2 }, [
    { kind: "line", points: curve((r) => 100 * (1 - (1 - 1 / r) / (1 - 1 / 3)), 1, 3), accent: true },
    {
      kind: "line",
      points: [
        [1, 100],
        [3, 0],
      ],
      dashed: true,
    },
    { kind: "guide", at: [1, 100] },
    { kind: "guide", at: [2, 25] },
  ]),
  "The potential between two concentric spheres of radii 1 cm at 100 V and 3 cm at 0 V: a curve falling steeply near the inner sphere and reaching 25 V at r = 2 cm, below a dashed straight line from 100 V to 0 V, which is wrong.",
  "两个同心球面之间的电势，内球半径 1 cm、电势 100 V，外球半径 3 cm、电势 0 V：曲线在内球附近下降很快，在 r = 2 cm 处为 25 V，位于从 100 V 到 0 V 的虚线直线之下，那条直线是错的。",
);

/** uniquenessCases are plates (potentials V1, V2 in V, gap d and position x in cm), or concentric spheres or coaxial cylinders (radii a, b in cm at Va, Vb in V, and r in cm). */
const uniquenessCases: readonly (
  | { readonly kind: "plates"; readonly v1: number; readonly v2: number; readonly d: number; readonly x: number }
  | {
      readonly kind: "spheres" | "cylinders";
      readonly a: number;
      readonly b: number;
      readonly va: number;
      readonly vb: number;
      readonly r: number;
    }
)[] = [
  { kind: "spheres", a: 1, b: 3, va: 100, vb: 0, r: 2 },
  { kind: "cylinders", a: 1, b: 10, va: 0, vb: 200, r: 3 },
  { kind: "plates", v1: 0, v2: 100, d: 10, x: 3 },
  { kind: "spheres", a: 2, b: 10, va: 0, vb: 500, r: 4 },
  { kind: "cylinders", a: 2, b: 8, va: 120, vb: 0, r: 4 },
  { kind: "plates", v1: 50, v2: -50, d: 4, x: 1 },
  { kind: "spheres", a: 5, b: 15, va: 300, vb: 100, r: 10 },
  { kind: "cylinders", a: 0.5, b: 5, va: -100, vb: 100, r: 1.5 },
  { kind: "plates", v1: 200, v2: 20, d: 8, x: 6 },
  { kind: "spheres", a: 1, b: 4, va: -50, vb: 150, r: 2 },
  { kind: "cylinders", a: 1, b: 20, va: 500, vb: 0, r: 5 },
  { kind: "plates", v1: -30, v2: 90, d: 5, x: 4 },
];

const uniquenessKP: KnowledgePointDef = {
  id: "the-uniqueness-theorem",
  title: t("The uniqueness theorem", "唯一性定理"),
  explanation: t(
    `The **uniqueness theorem**: in a region with no charge, the solution of Laplace's equation is fixed completely by the potential on the boundary. So any function that satisfies $\\nabla^2 V = 0$ **and** takes the right boundary values is **the** answer, however it was found, even by guessing.

Symmetry suggests the guesses. In one dimension $\\nabla^2 V = V'' = 0$ gives a straight line, $V = A + Bx$. With spherical symmetry $\\frac{1}{r^2}(r^2V')' = 0$ gives $V = A + \\frac{B}{r}$. With cylindrical symmetry $\\frac{1}{s}(sV')' = 0$ gives $V = A + B\\ln s$. Fit $A$ and $B$ to the two surfaces and the problem is solved.

{{figure 0}}

> **Watch out.** Between spheres or cylinders the potential is **not** a straight line in $r$: it changes fastest near the inner surface, where the field is strongest.`,
    `**唯一性定理**：在无电荷区域，拉普拉斯方程的解完全由边界上的电势确定。所以任何满足 $\\nabla^2 V = 0$ **并且**取正确边界值的函数就是**唯一**的答案，不论它是怎样得到的，哪怕是猜出来的。

对称性提示了如何猜。一维中 $\\nabla^2 V = V'' = 0$ 给出直线 $V = A + Bx$。球对称时 $\\frac{1}{r^2}(r^2V')' = 0$ 给出 $V = A + \\frac{B}{r}$。柱对称时 $\\frac{1}{s}(sV')' = 0$ 给出 $V = A + B\\ln s$。用两个表面定出 $A$ 和 $B$，问题就解决了。

{{figure 0}}

> **注意。** 在两个球面或两个圆柱面之间，电势随 $r$ **不是**直线变化：在内表面附近变化最快，那里场最强。`,
  ),
  figures: [shellsFigure],
  generate(rng) {
    const f = rng.cycle(uniquenessCases);
    if (f.kind === "plates") {
      const V = f.v1 + ((f.v2 - f.v1) * f.x) / f.d;
      return ask(
        t(
          `Two wide parallel plates $${f.d}\\ \\mathrm{cm}$ apart are held at $${f.v1}\\ \\mathrm{V}$ and $${f.v2}\\ \\mathrm{V}$, with no charge between them. What is the potential $${f.x}\\ \\mathrm{cm}$ from the first plate?`,
          `两块相距 $${f.d}\\ \\mathrm{cm}$ 的宽平行板分别保持在 $${f.v1}\\ \\mathrm{V}$ 和 $${f.v2}\\ \\mathrm{V}$，其间没有电荷。距第一块板 $${f.x}\\ \\mathrm{cm}$ 处的电势是多少？`,
        ),
        V,
        "V",
        [
          slip(
            f.v2 + ((f.v1 - f.v2) * f.x) / f.d,
            t("Measure from the first plate, which is at $V_1$.", "要从第一块板（电势 $V_1$）量起。"),
          ),
          slip(
            (f.v1 + f.v2) / 2,
            t("Only the midpoint has the average potential; elsewhere $V$ changes linearly.", "只有中点处是平均电势；别处 $V$ 线性变化。"),
          ),
        ],
        t(
          `$V = A + Bx$ satisfies $V'' = 0$; matching the plates, $A = ${f.v1}\\ \\mathrm{V}$ and $B = \\frac{${f.v2} - (${f.v1})}{${f.d}}\\ \\mathrm{V/cm}$. By uniqueness this is the potential:

$$V = ${f.v1} + \\frac{${f.v2 - f.v1}}{${f.d}} \\times ${f.x} = ${s(V)}\\ \\mathrm{V}.$$

**Check.** The value lies between $${f.v1}$ and $${f.v2}$, nearer the plate the point is nearer to. ✓`,
          `$V = A + Bx$ 满足 $V'' = 0$；与两板匹配，$A = ${f.v1}\\ \\mathrm{V}$，$B = \\frac{${f.v2} - (${f.v1})}{${f.d}}\\ \\mathrm{V/cm}$。由唯一性，这就是电势：

$$V = ${f.v1} + \\frac{${f.v2 - f.v1}}{${f.d}} \\times ${f.x} = ${s(V)}\\ \\mathrm{V}.$$

**检验。** 结果介于 $${f.v1}$ 和 $${f.v2}$ 之间，更接近离该点较近的那块板的电势。✓`,
        ),
      );
    }
    const sphere = f.kind === "spheres";
    const g = (r: number) => (sphere ? 1 / r : Math.log(r));
    const frac = (g(f.r) - g(f.a)) / (g(f.b) - g(f.a));
    const V = f.va + (f.vb - f.va) * frac;
    const linear = f.va + ((f.vb - f.va) * (f.r - f.a)) / (f.b - f.a);
    const shape = sphere ? t("concentric metal spheres", "同心金属球面") : t("long coaxial metal cylinders", "长同轴金属圆柱面");
    const form = sphere ? "V = A + \\frac{B}{r}" : "V = A + B\\ln r";
    const fracTex = sphere
      ? `\\frac{\\frac{1}{${f.r}} - \\frac{1}{${f.a}}}{\\frac{1}{${f.b}} - \\frac{1}{${f.a}}}`
      : `\\frac{\\ln(${f.r}/${f.a})}{\\ln(${f.b}/${f.a})}`;
    return ask(
      t(
        `Two ${shape.en} of radii $${f.a}\\ \\mathrm{cm}$ and $${f.b}\\ \\mathrm{cm}$ are held at $${f.va}\\ \\mathrm{V}$ and $${f.vb}\\ \\mathrm{V}$, with no charge between them. What is the potential at $r = ${f.r}\\ \\mathrm{cm}$?`,
        `两个${shape["zh-CN"]}，半径分别为 $${f.a}\\ \\mathrm{cm}$ 和 $${f.b}\\ \\mathrm{cm}$，分别保持在 $${f.va}\\ \\mathrm{V}$ 和 $${f.vb}\\ \\mathrm{V}$，其间没有电荷。$r = ${f.r}\\ \\mathrm{cm}$ 处的电势是多少？`,
      ),
      V,
      "V",
      [
        slip(linear, t(`The potential is not linear in $r$: here $${form}$.`, `电势随 $r$ 不是线性的：这里 $${form}$。`)),
        ...(sphere
          ? [
              slip(
                f.va + (f.vb - f.va) * ((Math.log(f.r) - Math.log(f.a)) / (Math.log(f.b) - Math.log(f.a))),
                t("$\\ln r$ belongs to cylinders; spheres have $\\frac{1}{r}$.", "$\\ln r$ 属于圆柱；球面是 $\\frac{1}{r}$。"),
              ),
            ]
          : [
              slip(
                f.va + (f.vb - f.va) * ((1 / f.r - 1 / f.a) / (1 / f.b - 1 / f.a)),
                t("$\\frac{1}{r}$ belongs to spheres; cylinders have $\\ln r$.", "$\\frac{1}{r}$ 属于球面；圆柱是 $\\ln r$。"),
              ),
            ]),
      ],
      t(
        `$${form}$ satisfies Laplace's equation with this symmetry; fitting it to the two surfaces and invoking uniqueness,

$$V = V_a + (V_b - V_a)\\,${fracTex} = ${f.va} + (${f.vb - f.va}) \\times ${s(frac)} \\approx ${sq(V, "V")}.$$

**Check.** The fraction $${s(frac)}$ of the way is more than the straight-line fraction $${s((f.r - f.a) / (f.b - f.a))}$: the potential changes fastest near the inner surface. ✓`,
        `$${form}$ 在这种对称下满足拉普拉斯方程；用两个表面定出常量，再由唯一性，

$$V = V_a + (V_b - V_a)\\,${fracTex} = ${f.va} + (${f.vb - f.va}) \\times ${s(frac)} \\approx ${sq(V, "V")}.$$

**检验。** 变化的比例 $${s(frac)}$ 大于直线比例 $${s((f.r - f.a) / (f.b - f.a))}$：电势在内表面附近变化最快。✓`,
      ),
    );
  },
};

/** poissonLaplace is the topic of Poisson's and Laplace's equations and the uniqueness theorem. */
export const poissonLaplace: TopicDef = {
  id: "poissons-and-laplaces-equations",
  title: t("Poisson's and Laplace's equations", "泊松方程与拉普拉斯方程"),
  summary: t(
    "∇²V = −ρ/ε₀ and ∇²V = 0: potentials in charged regions, harmonic functions and the uniqueness theorem.",
    "∇²V = −ρ/ε₀ 与 ∇²V = 0：带电区域中的电势、调和函数与唯一性定理。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["gausss-law-in-differential-form", "potential-by-integration"],
  encompasses: [],
  intro: t(
    `Fields are vectors, three functions at every point; the potential is one. Writing Gauss's law for the potential gives a single equation, Poisson's, and in empty space Laplace's.

Laplace's equation is the central equation of electrostatics. Its solutions have no bumps or dips, and they are fixed completely by their values on the boundary.

That last fact, the uniqueness theorem, is what makes clever guesses legitimate: if a guess fits, it is right. The next topics, images and separation of variables, are both built on it.`,
    `场是矢量，每一点有三个函数；电势只有一个。用电势写出高斯定律得到一个方程，即泊松方程，在真空中则是拉普拉斯方程。

拉普拉斯方程是静电学的核心方程。它的解没有凸起或凹陷，并且完全由边界上的值确定。

最后这一点，即唯一性定理，使巧妙的猜测成为正当的方法：只要猜的解符合条件，它就是对的。接下来的镜像法和分离变量法都建立在它之上。`,
  ),
  knowledgePoints: [poissonKP, laplaceKP, uniquenessKP],
};

// The method of images

/** label writes a text label at (x, y). */
const label = (x: number, y: number, text: string, anchor = "middle") =>
  `<text x="${x}" y="${y}" stroke="none" fill="currentColor" text-anchor="${anchor}">${text}</text>`;

const imagesFigure = fig(
  `${svgOpen(300, 200)}<line x1="20" y1="100" x2="280" y2="100" stroke-width="2.5"/>${Array.from(
    { length: 17 },
    (_, i) => `<line x1="${30 + i * 15}" y1="100" x2="${22 + i * 15}" y2="110"/>`,
  ).join(
    "",
  )}<line x1="150" y1="56" x2="150" y2="144" stroke-dasharray="4 3"/><circle cx="150" cy="50" r="6" fill="currentColor"/><circle cx="150" cy="150" r="6" stroke-dasharray="3 2"/>${label(170, 54, "+q", "start")}${label(170, 155, "−q", "start")}${label(140, 80, "d", "end")}${label(140, 130, "d", "end")}${label(270, 92, "V = 0", "end")}</svg>`,
  "A point charge +q at height d above a grounded conducting plane, V = 0, and its image, a dashed charge −q at the same distance d below the plane.",
  "接地导体平面（V = 0）上方高 d 处的点电荷 +q，以及它的像：平面下方同样距离 d 处的虚线电荷 −q。",
);

/** planeCases are a charge in nC at a height d in cm above a grounded plane, asking the force on it or the work to pull it away. */
const planeCases: readonly (readonly [number, number, "force" | "work"])[] = [
  [10, 1, "force"],
  [5, 2, "work"],
  [20, 5, "force"],
  [2, 0.5, "work"],
  [50, 10, "force"],
  [8, 4, "work"],
  [3, 0.3, "force"],
  [40, 8, "work"],
  [15, 3, "force"],
  [1, 0.2, "work"],
  [25, 2.5, "force"],
  [12, 6, "work"],
];

const planeKP: KnowledgePointDef = {
  id: "a-charge-near-a-grounded-plane",
  title: t("A charge near a grounded plane", "接地平面附近的电荷"),
  explanation: t(
    `A charge $q$ sits a height $d$ above a large grounded conducting plane. The plane is at $V = 0$, and induced charge gathers on it, so the field is not simply that of $q$.

The trick: remove the plane and put an **image charge** $-q$ at the mirror point, a distance $d$ below. Above the plane, this pair satisfies Laplace's equation (apart from $q$ itself) and gives $V = 0$ on the plane, the right boundary values. By uniqueness it is **the** field above the plane.

{{figure 0}}

So the charge is pulled toward the plane by the image, $2d$ away:

$$F = \\frac{kq^2}{(2d)^2}.$$

> **Watch out.** The image is only a device for the region **above** the plane. The work to pull $q$ away to infinity is $\\frac{kq^2}{4d}$, **half** of what a real fixed charge $-q$ would need, because the image follows $q$ outward and the field exists only on one side.`,
    `电荷 $q$ 位于大接地导体平面上方高 $d$ 处。平面电势 $V = 0$，其上聚集了感应电荷，所以场不只是 $q$ 的场。

技巧是：移去平面，在镜像点、平面下方距离 $d$ 处放一个**像电荷** $-q$。在平面上方，这一对电荷满足拉普拉斯方程（$q$ 本身所在处除外），并使平面上 $V = 0$，边界值正确。由唯一性，它就是平面上方的**那个**场。

{{figure 0}}

所以电荷被相距 $2d$ 的像吸向平面：

$$F = \\frac{kq^2}{(2d)^2}.$$

> **注意。** 像只是用于平面**上方**区域的手段。把 $q$ 拉到无穷远所需的功是 $\\frac{kq^2}{4d}$，是真实固定电荷 $-q$ 所需的**一半**，因为像会随 $q$ 一起外移，并且场只存在于一侧。`,
  ),
  figures: [imagesFigure],
  generate(rng) {
    const [qn, dCm, what] = rng.cycle(planeCases);
    const q = qn * 1e-9;
    const d = dCm / 100;
    if (what === "force") {
      const F = (k * q * q) / (2 * d) ** 2;
      return ask(
        t(
          `A charge of $${qn}\\ \\mathrm{nC}$ is held $${dCm}\\ \\mathrm{cm}$ above a large grounded metal plate. What force does the plate exert on it, in mN? (${kTex}.)`,
          `一个 $${qn}\\ \\mathrm{nC}$ 的电荷被固定在大接地金属板上方 $${dCm}\\ \\mathrm{cm}$ 处。金属板对它的作用力是多少（mN）？（${kTex}。）`,
        ),
        F * 1000,
        "mN",
        [
          slip(4 * F * 1000, t("The image is $2d$ from the charge, not $d$.", "像到电荷的距离是 $2d$，不是 $d$。")),
          slip(2 * F * 1000, t("Square the whole distance: $(2d)^2 = 4d^2$.", "整个距离都要平方：$(2d)^2 = 4d^2$。")),
        ],
        t(
          `Replace the plate by an image $-${qn}\\ \\mathrm{nC}$ a distance $${dCm}\\ \\mathrm{cm}$ below it, so $${2 * dCm}\\ \\mathrm{cm}$ from the charge:

$$F = \\frac{kq^2}{(2d)^2} = \\frac{8.99 \\times 10^{9} \\times (${s(q)})^2}{(${s(2 * d)})^2} \\approx ${sq(F, "N")},$$

that is $${sq(F * 1000, "mN")}$, an attraction toward the plate.

**Check.** The induced charge on the plate is $-q$ in total and lies at least $d$ away; the force must be less than $\\frac{kq^2}{d^2}$, and it is a quarter of it. ✓`,
          `用金属板下方 $${dCm}\\ \\mathrm{cm}$ 处的像 $-${qn}\\ \\mathrm{nC}$ 代替金属板，它到电荷的距离为 $${2 * dCm}\\ \\mathrm{cm}$：

$$F = \\frac{kq^2}{(2d)^2} = \\frac{8.99 \\times 10^{9} \\times (${s(q)})^2}{(${s(2 * d)})^2} \\approx ${sq(F, "N")},$$

即 $${sq(F * 1000, "mN")}$，是指向金属板的吸引力。

**检验。** 板上感应电荷总量为 $-q$，且距离至少为 $d$；力必须小于 $\\frac{kq^2}{d^2}$，它正好是其四分之一。✓`,
        ),
      );
    }
    const W = (k * q * q) / (4 * d);
    return ask(
      t(
        `A charge of $${qn}\\ \\mathrm{nC}$ sits $${dCm}\\ \\mathrm{cm}$ above a large grounded metal plate. How much work is needed to pull it slowly away to a great distance, in µJ? (${kTex}.)`,
        `一个 $${qn}\\ \\mathrm{nC}$ 的电荷位于大接地金属板上方 $${dCm}\\ \\mathrm{cm}$ 处。把它缓慢拉到很远处需要做多少功（µJ）？（${kTex}。）`,
      ),
      W * 1e6,
      "µJ",
      [
        slip(
          2 * W * 1e6,
          t(
            "The image moves as the charge does; integrating $\\frac{kq^2}{4z^2}$ gives $\\frac{kq^2}{4d}$, half of $\\frac{kq^2}{2d}$.",
            "像随电荷移动；对 $\\frac{kq^2}{4z^2}$ 积分得 $\\frac{kq^2}{4d}$，是 $\\frac{kq^2}{2d}$ 的一半。",
          ),
        ),
        slip(
          4 * W * 1e6,
          t("The image is $2d$ away, not $d$; and it moves with the charge.", "像相距 $2d$ 而不是 $d$；而且它随电荷移动。"),
        ),
      ],
      t(
        `At height $z$ the force toward the plate is $\\frac{kq^2}{(2z)^2}$. The work against it from $d$ to infinity is

$$W = \\int_d^{\\infty}\\frac{kq^2}{4z^2}\\,\\mathrm{d}z = \\frac{kq^2}{4d} = \\frac{8.99 \\times 10^{9} \\times (${s(q)})^2}{4 \\times ${d}} \\approx ${sq(W * 1e6, "µJ")}.$$

**Check.** This is half the energy $\\frac{kq^2}{2d}$ of two real charges $2d$ apart: the field fills only the half-space above the plate. ✓`,
        `在高度 $z$ 处，指向板的力为 $\\frac{kq^2}{(2z)^2}$。从 $d$ 到无穷远克服它做的功为

$$W = \\int_d^{\\infty}\\frac{kq^2}{4z^2}\\,\\mathrm{d}z = \\frac{kq^2}{4d} = \\frac{8.99 \\times 10^{9} \\times (${s(q)})^2}{4 \\times ${d}} \\approx ${sq(W * 1e6, "µJ")}.$$

**检验。** 这是两个相距 $2d$ 的真实电荷能量 $\\frac{kq^2}{2d}$ 的一半：场只充满板上方的半个空间。✓`,
      ),
    );
  },
};

/** inducedCases are a charge in nC at height d in cm above a grounded plane, and the distance r in cm along the plane from the foot of the perpendicular. */
const inducedCases: readonly (readonly [number, number, number])[] = [
  [10, 2, 0],
  [5, 1, 1],
  [20, 5, 5],
  [8, 3, 4],
  [2, 1, 0],
  [50, 10, 10],
  [4, 2, 3],
  [15, 4, 0],
  [30, 6, 8],
  [6, 1.5, 2],
  [12, 3, 3],
  [25, 5, 12],
];

const inducedKP: KnowledgePointDef = {
  id: "charge-induced-on-a-grounded-plane",
  title: t("The charge induced on a grounded plane", "接地平面上的感应电荷"),
  explanation: t(
    `Just above a conductor the field is normal to it and $E = \\frac{\\sigma}{\\varepsilon_0}$. For a charge $q$ at height $d$, the image solution gives the normal field at a point of the plane a distance $r$ from the foot of the perpendicular; both charges contribute a downward component, $\\frac{kq}{r^2 + d^2}\\cdot\\frac{d}{\\sqrt{r^2 + d^2}}$ each. So

$$\\sigma = -\\varepsilon_0 E = -\\frac{qd}{2\\pi\\left(r^2 + d^2\\right)^{3/2}}.$$

The density is largest right under the charge, $-\\frac{q}{2\\pi d^2}$, and falls off as $\\frac{1}{r^3}$ far away. Adding it over the whole plane gives exactly $-q$, the image's charge.

> **Watch out.** The induced charge is opposite in sign to $q$; and the distance in the formula is from the charge itself, $\\sqrt{r^2 + d^2}$, not $r$.`,
    `导体表面外紧邻处，场垂直于表面，$E = \\frac{\\sigma}{\\varepsilon_0}$。对高度 $d$ 处的电荷 $q$，镜像解给出平面上距垂足 $r$ 的点处的法向场：两个电荷各贡献一个向下的分量 $\\frac{kq}{r^2 + d^2}\\cdot\\frac{d}{\\sqrt{r^2 + d^2}}$。所以

$$\\sigma = -\\varepsilon_0 E = -\\frac{qd}{2\\pi\\left(r^2 + d^2\\right)^{3/2}}.$$

密度在电荷正下方最大，为 $-\\frac{q}{2\\pi d^2}$，远处按 $\\frac{1}{r^3}$ 减小。在整个平面上求和恰好得 $-q$，即像的电荷。

> **注意。** 感应电荷与 $q$ 异号；公式中的距离是到电荷本身的距离 $\\sqrt{r^2 + d^2}$，不是 $r$。`,
  ),
  generate(rng) {
    const [qn, dCm, rCm] = rng.cycle(inducedCases);
    const d = dCm / 100;
    const r = rCm / 100;
    const sigma = (-qn * d) / (2 * Math.PI * (r * r + d * d) ** 1.5);
    const where =
      rCm === 0
        ? t("directly beneath the charge", "电荷正下方")
        : t(`$${rCm}\\ \\mathrm{cm}$ from the point directly beneath the charge`, `距电荷正下方的点 $${rCm}\\ \\mathrm{cm}$ 处`);
    return ask(
      t(
        `A charge of $+${qn}\\ \\mathrm{nC}$ is held $${dCm}\\ \\mathrm{cm}$ above a large grounded metal plate. What is the surface charge density induced on the plate ${where.en}, in nC/m²?`,
        `一个 $+${qn}\\ \\mathrm{nC}$ 的电荷被固定在大接地金属板上方 $${dCm}\\ \\mathrm{cm}$ 处。金属板上${where["zh-CN"]}的感应面电荷密度是多少（nC/m²）？`,
      ),
      sigma,
      "nC/m^2",
      [
        slip(-sigma, t("The induced charge is opposite in sign to the charge above.", "感应电荷与上方的电荷异号。")),
        slip(sigma / 2, t("Both the charge and its image contribute to the field at the plane.", "电荷和它的像都对平面处的场有贡献。")),
        ...(rCm > 0
          ? [
              slip(
                (-qn * d) / (2 * Math.PI * d ** 3),
                t(
                  "Away from the foot, use the distance $\\sqrt{r^2 + d^2}$ to the charge.",
                  "离开垂足后，要用到电荷的距离 $\\sqrt{r^2 + d^2}$。",
                ),
              ),
            ]
          : []),
      ],
      t(
        `With $q = ${qn}\\ \\mathrm{nC}$, $d = ${d}\\ \\mathrm{m}$ and $r = ${r}\\ \\mathrm{m}$:

$$\\sigma = -\\frac{qd}{2\\pi\\left(r^2 + d^2\\right)^{3/2}} = -\\frac{${qn} \\times ${d}}{2\\pi \\times (${s(r * r + d * d)})^{3/2}} \\approx ${sq(sigma, "nC/m^2")}.$$

**Check.** The magnitude is at most the value under the charge, $\\frac{q}{2\\pi d^2} \\approx ${sq(qn / (2 * Math.PI * d * d), "nC/m^2")}$. ✓`,
        `$q = ${qn}\\ \\mathrm{nC}$，$d = ${d}\\ \\mathrm{m}$，$r = ${r}\\ \\mathrm{m}$：

$$\\sigma = -\\frac{qd}{2\\pi\\left(r^2 + d^2\\right)^{3/2}} = -\\frac{${qn} \\times ${d}}{2\\pi \\times (${s(r * r + d * d)})^{3/2}} \\approx ${sq(sigma, "nC/m^2")}.$$

**检验。** 其大小不超过电荷正下方的值 $\\frac{q}{2\\pi d^2} \\approx ${sq(qn / (2 * Math.PI * d * d), "nC/m^2")}$。✓`,
      ),
    );
  },
};

/** sphereCases are a charge in nC at distance a in cm from the centre of a grounded sphere of radius R in cm, asking the image's charge or its distance from the centre. */
const sphereCases: readonly (readonly [number, number, number, "charge" | "place"])[] = [
  [10, 5, 10, "charge"],
  [6, 4, 12, "place"],
  [20, 10, 25, "charge"],
  [3, 2, 8, "place"],
  [9, 3, 9, "charge"],
  [12, 6, 10, "place"],
  [8, 5, 20, "charge"],
  [5, 10, 15, "place"],
  [15, 2, 3, "charge"],
  [4, 9, 12, "place"],
  [25, 4, 5, "charge"],
  [7, 8, 32, "place"],
];

const sphereKP: KnowledgePointDef = {
  id: "image-in-a-grounded-sphere",
  title: t("The image in a grounded sphere", "接地球的像"),
  explanation: t(
    `A charge $q$ sits a distance $a$ from the centre of a grounded conducting sphere of radius $R < a$. One image charge inside the sphere makes its whole surface $V = 0$:

$$q' = -\\frac{R}{a}\\,q,\\qquad b = \\frac{R^2}{a},$$

on the line to $q$, a distance $b$ from the centre. On the surface, the distances to $q$ and to $q'$ are always in the ratio $a : R$, which is why one point charge can cancel the potential everywhere on it.

The image is **weaker** than $q$, since only part of $q$'s field lines end on the sphere. As $q$ approaches the surface, $q' \\to -q$ and $b \\to R$: up close the sphere looks like a plane.

> **Watch out.** Unlike the plane, the image is **not** a simple mirror reflection: its charge is scaled by $\\frac{R}{a}$ and its distance from the centre is $\\frac{R^2}{a}$, not $2R - a$.`,
    `电荷 $q$ 位于半径 $R < a$ 的接地导体球外、距球心 $a$ 处。球内一个像电荷就能使整个球面 $V = 0$：

$$q' = -\\frac{R}{a}\\,q,\\qquad b = \\frac{R^2}{a},$$

位于球心到 $q$ 的连线上、距球心 $b$ 处。在球面上，到 $q$ 和到 $q'$ 的距离之比总是 $a : R$，所以一个点电荷就能在球面各处抵消电势。

像比 $q$ **弱**，因为 $q$ 的电场线只有一部分终止在球上。当 $q$ 靠近球面时，$q' \\to -q$，$b \\to R$：近看球面就像一个平面。

> **注意。** 与平面不同，这里的像**不是**简单的镜面反射：它的电荷按 $\\frac{R}{a}$ 缩小，到球心的距离是 $\\frac{R^2}{a}$，不是 $2R - a$。`,
  ),
  generate(rng) {
    const [qn, R, a, what] = rng.cycle(sphereCases);
    if (what === "charge") {
      const qi = (-R / a) * qn;
      return ask(
        t(
          `A charge of $${qn}\\ \\mathrm{nC}$ is $${a}\\ \\mathrm{cm}$ from the centre of a grounded metal sphere of radius $${R}\\ \\mathrm{cm}$. What is the charge of its image?`,
          `一个 $${qn}\\ \\mathrm{nC}$ 的电荷距半径 $${R}\\ \\mathrm{cm}$ 的接地金属球球心 $${a}\\ \\mathrm{cm}$。它的像电荷是多少？`,
        ),
        qi,
        "nC",
        [
          slip(
            -qn,
            t(
              "For a sphere the image is scaled by $\\frac{R}{a}$; only a plane has $q' = -q$.",
              "对球面，像按 $\\frac{R}{a}$ 缩小；只有平面才是 $q' = -q$。",
            ),
          ),
          slip(-qi, t("The image has the opposite sign, so the sphere's potential can be zero.", "像与原电荷异号，球面电势才能为零。")),
          slip(
            (-a / R) * qn,
            t(
              "$q' = -\\frac{R}{a}q$: the image is weaker than the charge, not stronger.",
              "$q' = -\\frac{R}{a}q$：像比原电荷弱，不是更强。",
            ),
          ),
        ],
        t(
          `For a grounded sphere,

$$q' = -\\frac{R}{a}\\,q = -\\frac{${R}}{${a}} \\times ${qn} \\approx ${sq(qi, "nC")}.$$

It sits $\\frac{R^2}{a} = ${s((R * R) / a)}\\ \\mathrm{cm}$ from the centre.

**Check.** On the near point of the surface, $${s(a - R)}\\ \\mathrm{cm}$ from $q$ and $${s(R - (R * R) / a)}\\ \\mathrm{cm}$ from $q'$, the potentials $\\frac{${qn}}{${s(a - R)}}$ and $\\frac{${s(qi)}}{${s(R - (R * R) / a)}}$ cancel. ✓`,
          `对接地球，

$$q' = -\\frac{R}{a}\\,q = -\\frac{${R}}{${a}} \\times ${qn} \\approx ${sq(qi, "nC")}.$$

它位于距球心 $\\frac{R^2}{a} = ${s((R * R) / a)}\\ \\mathrm{cm}$ 处。

**检验。** 在球面最近点，到 $q$ 为 $${s(a - R)}\\ \\mathrm{cm}$，到 $q'$ 为 $${s(R - (R * R) / a)}\\ \\mathrm{cm}$，电势 $\\frac{${qn}}{${s(a - R)}}$ 与 $\\frac{${s(qi)}}{${s(R - (R * R) / a)}}$ 相互抵消。✓`,
        ),
      );
    }
    const b = (R * R) / a;
    return ask(
      t(
        `A charge of $${qn}\\ \\mathrm{nC}$ is $${a}\\ \\mathrm{cm}$ from the centre of a grounded metal sphere of radius $${R}\\ \\mathrm{cm}$. How far from the centre of the sphere is its image?`,
        `一个 $${qn}\\ \\mathrm{nC}$ 的电荷距半径 $${R}\\ \\mathrm{cm}$ 的接地金属球球心 $${a}\\ \\mathrm{cm}$。它的像距球心多远？`,
      ),
      b,
      "cm",
      [
        slip(2 * R - a, t("A sphere is not a flat mirror: $b = \\frac{R^2}{a}$.", "球面不是平面镜：$b = \\frac{R^2}{a}$。")),
        slip((a * a) / R, t("The image is inside the sphere: $b = \\frac{R^2}{a} < R$.", "像在球内：$b = \\frac{R^2}{a} < R$。")),
      ],
      t(
        `For a grounded sphere the image lies on the line to the charge at

$$b = \\frac{R^2}{a} = \\frac{${R}^2}{${a}} = ${sq(b, "cm")}$$

from the centre, with charge $-\\frac{R}{a}q = ${s((-R / a) * qn)}\\ \\mathrm{nC}$.

**Check.** $a \\cdot b = R^2$: the charge and its image are inverse points of the sphere, one outside and one inside. ✓`,
        `对接地球，像在球心到电荷的连线上，距球心

$$b = \\frac{R^2}{a} = \\frac{${R}^2}{${a}} = ${sq(b, "cm")}$$

电荷为 $-\\frac{R}{a}q = ${s((-R / a) * qn)}\\ \\mathrm{nC}$。

**检验。** $a \\cdot b = R^2$：电荷与它的像是关于球面的反演点，一个在球外，一个在球内。✓`,
      ),
    );
  },
};

/** methodOfImages is the topic of image charges for planes and spheres. */
export const methodOfImages: TopicDef = {
  id: "method-of-images",
  title: t("The method of images", "镜像法"),
  summary: t(
    "Replacing a grounded conductor by image charges: the force on a charge near a plane, the induced charge, and the image in a sphere.",
    "用像电荷代替接地导体：平面附近电荷所受的力、感应电荷，以及球的像。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["poissons-and-laplaces-equations", "conductors-in-electrostatic-equilibrium"],
  encompasses: [],
  intro: t(
    `When a charge is brought near a conductor, charge moves on the conductor's surface in a way we do not know in advance. Finding the field directly is hard.

The method of images sidesteps it. Imagine the conductor gone and put fictitious charges behind its surface, chosen so the surface has the right potential. By the uniqueness theorem the field of the real and fictitious charges together is the true field outside.

For a plane the image is a mirror charge; for a sphere it is a smaller charge at the inverse point. From the image we read the force, the energy and the induced charge.`,
    `把电荷移近导体时，导体表面的电荷会以事先未知的方式移动。直接求场很困难。

镜像法绕开了这个困难。设想导体不存在，在其表面后方放上虚构的电荷，使表面的电势正确。由唯一性定理，真实电荷与虚构电荷合起来的场就是外部的真实场。

对平面，像是镜像电荷；对球面，像是位于反演点的较小电荷。由像可以求出力、能量和感应电荷。`,
  ),
  knowledgePoints: [planeKP, inducedKP, sphereKP],
};

// Separation of variables

const slotFigure = fig(
  graph({ xMax: 1.5, xStep: 0.25, yMin: 0, yMax: 1.1, yStep: 0.25, xName: "x/a", yName: "V/V₀", xLabelEvery: 2, yLabelEvery: 2 }, [
    { kind: "line", points: curve((x) => Math.exp(-Math.PI * x), 0, 1.5), accent: true },
    { kind: "line", points: curve((x) => Math.exp(-3 * Math.PI * x), 0, 1.5), dashed: true },
    { kind: "label", at: [0.5, Math.exp(-Math.PI * 0.5)], text: "n = 1", dir: "ne" },
    { kind: "label", at: [0.2, Math.exp(-3 * Math.PI * 0.2)], text: "n = 3", dir: "ne" },
  ]),
  "How the size of a mode of the potential falls along the slot, against x/a from 0 to 1.5: the n = 1 mode falls as e^(−πx/a), to about 0.21 at x = a/2; the dashed n = 3 mode falls three times as fast.",
  "电势的模式沿槽衰减的情况，横轴 x/a 从 0 到 1.5：n = 1 的模式按 e^(−πx/a) 衰减，在 x = a/2 处约为 0.21；虚线的 n = 3 模式衰减快三倍。",
);

/** modeCases are a slot of width a in cm whose end carries V₀ sin(nπy/a), and a point (x, y) in cm. */
const modeCases: readonly (readonly [number, number, number, number, number])[] = [
  [100, 1, 10, 5, 5],
  [50, 2, 10, 2, 2.5],
  [200, 1, 4, 3, 1],
  [80, 3, 9, 1, 1.5],
  [120, 1, 20, 10, 10],
  [60, 2, 6, 1, 1],
  [300, 1, 5, 1, 2],
  [40, 3, 12, 2, 2],
  [150, 1, 8, 6, 4],
  [90, 2, 4, 0.5, 1.5],
  [250, 1, 10, 2, 3],
  [70, 1, 6, 4, 5],
];

const modeKP: KnowledgePointDef = {
  id: "separable-solutions-in-a-slot",
  title: t("Separable solutions in a slot", "槽中的分离变量解"),
  explanation: t(
    `Two grounded plates at $y = 0$ and $y = a$ run off to $x \\to \\infty$; the end at $x = 0$ is held at some potential $V_0(y)$. Inside, $\\nabla^2 V = 0$ with no $z$ dependence.

Try $V = X(x)\\,Y(y)$. Then $\\frac{X''}{X} + \\frac{Y''}{Y} = 0$, and since each term depends on a different variable, each is a constant: $\\frac{X''}{X} = k^2$, $\\frac{Y''}{Y} = -k^2$. The plates need $Y = \\sin ky$ with $ka = n\\pi$; the far end needs $X$ to decay. So each **mode** is

$$V_n = C_n \\sin\\frac{n\\pi y}{a}\\;e^{-n\\pi x/a}.$$

If the end carries exactly $V_0 \\sin\\frac{n\\pi y}{a}$, that single mode is the whole answer, by uniqueness.

{{figure 0}}

> **Watch out.** The decay length is $\\frac{a}{n\\pi}$, not $a$: even the slowest mode falls by $e^{-\\pi} \\approx 0.04$ over one slot width.`,
    `两块接地板位于 $y = 0$ 和 $y = a$，一直延伸到 $x \\to \\infty$；$x = 0$ 处的端面保持某个电势 $V_0(y)$。内部 $\\nabla^2 V = 0$，与 $z$ 无关。

试 $V = X(x)\\,Y(y)$。则 $\\frac{X''}{X} + \\frac{Y''}{Y} = 0$，由于两项依赖不同的变量，各自是常量：$\\frac{X''}{X} = k^2$，$\\frac{Y''}{Y} = -k^2$。两板要求 $Y = \\sin ky$，且 $ka = n\\pi$；远端要求 $X$ 衰减。所以每个**模式**是

$$V_n = C_n \\sin\\frac{n\\pi y}{a}\\;e^{-n\\pi x/a}.$$

如果端面恰好是 $V_0 \\sin\\frac{n\\pi y}{a}$，那么由唯一性，这一个模式就是全部答案。

{{figure 0}}

> **注意。** 衰减长度是 $\\frac{a}{n\\pi}$，不是 $a$：即使最慢的模式，经过一个槽宽也降到 $e^{-\\pi} \\approx 0.04$。`,
  ),
  figures: [slotFigure],
  generate(rng) {
    const [V0, n, a, x, y] = rng.cycle(modeCases);
    const sinPart = Math.sin((n * Math.PI * y) / a);
    const decay = Math.exp((-n * Math.PI * x) / a);
    const V = V0 * sinPart * decay;
    const nTex = n === 1 ? "" : `${n}`;
    return ask(
      t(
        `Two grounded plates at $y = 0$ and $y = ${a}\\ \\mathrm{cm}$ run off to infinity along $x$. The end at $x = 0$ is held at $V = ${V0}\\sin\\frac{${nTex}\\pi y}{${a}\\ \\mathrm{cm}}\\ \\mathrm{V}$. What is the potential at $x = ${x}\\ \\mathrm{cm}$, $y = ${y}\\ \\mathrm{cm}$?`,
        `两块接地板位于 $y = 0$ 和 $y = ${a}\\ \\mathrm{cm}$，沿 $x$ 延伸到无穷远。$x = 0$ 处的端面保持 $V = ${V0}\\sin\\frac{${nTex}\\pi y}{${a}\\ \\mathrm{cm}}\\ \\mathrm{V}$。$x = ${x}\\ \\mathrm{cm}$、$y = ${y}\\ \\mathrm{cm}$ 处的电势是多少？`,
      ),
      V,
      "V",
      [
        slip(V0 * sinPart, t("The mode decays along the slot as $e^{-n\\pi x/a}$.", "模式沿槽按 $e^{-n\\pi x/a}$ 衰减。")),
        slip(
          V0 * sinPart * Math.exp(-x / a),
          t("The decay length is $\\frac{a}{n\\pi}$, not $a$.", "衰减长度是 $\\frac{a}{n\\pi}$，不是 $a$。"),
        ),
      ],
      t(
        `The end carries a single mode, so by uniqueness $V = ${V0}\\sin\\frac{${nTex}\\pi y}{a}\\,e^{-${nTex}\\pi x/a}$ everywhere:

$$V = ${V0} \\times \\sin\\frac{${nTex}\\pi \\times ${y}}{${a}} \\times e^{-${nTex}\\pi \\times ${x}/${a}} = ${V0} \\times ${s(sinPart)} \\times ${s(decay)} \\approx ${sq(V, "V")}.$$

**Check.** $\\nabla^2 V = \\left(\\frac{${nTex}\\pi}{a}\\right)^2V - \\left(\\frac{${nTex}\\pi}{a}\\right)^2V = 0$, $V = 0$ on both plates and $V \\to 0$ far away. ✓`,
        `端面只有一个模式，所以由唯一性，各处 $V = ${V0}\\sin\\frac{${nTex}\\pi y}{a}\\,e^{-${nTex}\\pi x/a}$：

$$V = ${V0} \\times \\sin\\frac{${nTex}\\pi \\times ${y}}{${a}} \\times e^{-${nTex}\\pi \\times ${x}/${a}} = ${V0} \\times ${s(sinPart)} \\times ${s(decay)} \\approx ${sq(V, "V")}.$$

**检验。** $\\nabla^2 V = \\left(\\frac{${nTex}\\pi}{a}\\right)^2V - \\left(\\frac{${nTex}\\pi}{a}\\right)^2V = 0$，两板上 $V = 0$，远处 $V \\to 0$。✓`,
      ),
    );
  },
};

/** decayCases are a slot width a in cm, a mode number n, and the fraction its potential falls to. */
const decayCases: readonly (readonly [number, number, number])[] = [
  [10, 1, 0.01],
  [4, 2, 0.1],
  [20, 1, 0.5],
  [6, 3, 0.01],
  [8, 1, 0.1],
  [12, 2, 0.001],
  [5, 1, 0.05],
  [30, 3, 0.1],
  [2, 1, 0.001],
  [15, 2, 0.5],
  [9, 1, 0.2],
  [25, 4, 0.01],
];

const decayKP: KnowledgePointDef = {
  id: "how-far-a-mode-reaches",
  title: t("How far a mode reaches", "模式能延伸多远"),
  explanation: t(
    `Each mode in the slot dies away as $e^{-n\\pi x/a}$. It falls to a fraction $f$ of its size at the end when

$$\\frac{n\\pi x}{a} = \\ln\\frac{1}{f}\\quad\\Longrightarrow\\quad x = \\frac{a}{n\\pi}\\ln\\frac{1}{f}.$$

Higher modes, with more wiggles across the slot, die away faster: their positive and negative patches cancel each other's influence quickly. Far down the slot only the $n = 1$ mode survives, whatever the potential at the end.

This is why the fine detail of an electrode hardly matters a little way off: the potential smooths out over distances comparable to the gap.

> **Watch out.** Use the natural logarithm, and remember the $\\pi$: for $n = 1$ the potential falls to 1% after $x = \\frac{a}{\\pi}\\ln 100 \\approx 1.47a$.`,
    `槽中每个模式按 $e^{-n\\pi x/a}$ 衰减。当

$$\\frac{n\\pi x}{a} = \\ln\\frac{1}{f}\\quad\\Longrightarrow\\quad x = \\frac{a}{n\\pi}\\ln\\frac{1}{f}$$

时，它降到端面处大小的 $f$ 倍。

越高的模式在槽宽方向起伏越多，衰减越快：它的正负区域很快相互抵消影响。在槽的深处只剩 $n = 1$ 的模式，不论端面的电势是什么。

这就是为什么电极的细节在稍远处几乎无关紧要：电势在与间隙相当的距离上就被抹平了。

> **注意。** 用自然对数，并且别忘了 $\\pi$：对 $n = 1$，在 $x = \\frac{a}{\\pi}\\ln 100 \\approx 1.47a$ 处电势降到 1%。`,
  ),
  generate(rng) {
    const [a, n, f] = rng.cycle(decayCases);
    const x = (a / (n * Math.PI)) * Math.log(1 / f);
    const pct = `${s(f * 100)}\\%`;
    return ask(
      t(
        `In a slot between grounded plates $${a}\\ \\mathrm{cm}$ apart, the end carries the mode $n = ${n}$. How far along the slot does this mode's potential fall to $${pct}$ of its value at the end?`,
        `在相距 $${a}\\ \\mathrm{cm}$ 的两块接地板之间的槽中，端面是 $n = ${n}$ 的模式。沿槽多远处，这个模式的电势降到端面值的 $${pct}$？`,
      ),
      x,
      "cm",
      [
        slip(a * Math.log(1 / f), t("The decay length is $\\frac{a}{n\\pi}$, not $a$.", "衰减长度是 $\\frac{a}{n\\pi}$，不是 $a$。")),
        slip(
          (a / (n * Math.PI)) * Math.log10(1 / f),
          t("$e^{-n\\pi x/a} = f$ needs the natural logarithm.", "$e^{-n\\pi x/a} = f$ 要用自然对数。"),
        ),
        ...(n > 1
          ? [
              slip(
                (a / Math.PI) * Math.log(1 / f),
                t(`Mode $n = ${n}$ decays $${n}$ times as fast as $n = 1$.`, `模式 $n = ${n}$ 衰减速度是 $n = 1$ 的 $${n}$ 倍。`),
              ),
            ]
          : []),
      ],
      t(
        `Set $e^{-n\\pi x/a} = ${s(f)}$:

$$x = \\frac{a}{n\\pi}\\ln\\frac{1}{f} = \\frac{${a}}{${n === 1 ? "" : n}\\pi}\\ln ${s(1 / f)} \\approx ${sq(x, "cm")}.$$

**Check.** $e^{-${n}\\pi \\times ${s(x)}/${a}} \\approx ${s(Math.exp((-n * Math.PI * x) / a))}$, the fraction asked for. ✓`,
        `令 $e^{-n\\pi x/a} = ${s(f)}$：

$$x = \\frac{a}{n\\pi}\\ln\\frac{1}{f} = \\frac{${a}}{${n === 1 ? "" : n}\\pi}\\ln ${s(1 / f)} \\approx ${sq(x, "cm")}.$$

**检验。** $e^{-${n}\\pi \\times ${s(x)}/${a}} \\approx ${s(Math.exp((-n * Math.PI * x) / a))}$，正是所求的比例。✓`,
      ),
    );
  },
};

/** fourierCases are an end held at a constant V₀ in V, asking a coefficient Cₙ, or the potential far along the middle of a slot of width a at distance x (in units of a). */
const fourierCases: readonly (
  | { readonly kind: "coef"; readonly V0: number; readonly n: number }
  | { readonly kind: "far"; readonly V0: number; readonly x: number }
)[] = [
  { kind: "coef", V0: 100, n: 1 },
  { kind: "far", V0: 100, x: 1 },
  { kind: "coef", V0: 50, n: 3 },
  { kind: "far", V0: 200, x: 0.8 },
  { kind: "coef", V0: 220, n: 5 },
  { kind: "far", V0: 12, x: 1.5 },
  { kind: "coef", V0: 12, n: 1 },
  { kind: "far", V0: 500, x: 2 },
  { kind: "coef", V0: 300, n: 7 },
  { kind: "far", V0: 60, x: 1.2 },
  { kind: "coef", V0: 9, n: 3 },
  { kind: "far", V0: 1000, x: 2.5 },
];

const fourierKP: KnowledgePointDef = {
  id: "fourier-series-for-the-boundary",
  title: t("A Fourier series for the boundary", "边界的傅里叶级数"),
  explanation: t(
    `When the end of the slot is held at a constant $V_0$, no single mode fits. But a sum of modes can:

$$V_0 = \\sum_n C_n \\sin\\frac{n\\pi y}{a},\\qquad C_n = \\frac{2}{a}\\int_0^a V_0\\sin\\frac{n\\pi y}{a}\\,\\mathrm{d}y = \\begin{cases}\\dfrac{4V_0}{n\\pi} & n \\text{ odd},\\\\[4pt] 0 & n \\text{ even}.\\end{cases}$$

The coefficients come from the **orthogonality** of the sines: multiplying by $\\sin\\frac{m\\pi y}{a}$ and integrating picks out one term. Then the potential everywhere is

$$V = \\frac{4V_0}{\\pi}\\sum_{n\\ \\text{odd}}\\frac{1}{n}\\sin\\frac{n\\pi y}{a}\\,e^{-n\\pi x/a}.$$

Far from the end, the first term is all that matters: $V \\approx \\frac{4V_0}{\\pi}\\sin\\frac{\\pi y}{a}e^{-\\pi x/a}$.

> **Watch out.** The first coefficient, $\\frac{4V_0}{\\pi} \\approx 1.27V_0$, is **larger** than $V_0$: the higher modes pull the sum back down to $V_0$ at the end.`,
    `当槽的端面保持常量 $V_0$ 时，没有单个模式能符合。但多个模式之和可以：

$$V_0 = \\sum_n C_n \\sin\\frac{n\\pi y}{a},\\qquad C_n = \\frac{2}{a}\\int_0^a V_0\\sin\\frac{n\\pi y}{a}\\,\\mathrm{d}y = \\begin{cases}\\dfrac{4V_0}{n\\pi} & n \\text{ 为奇数},\\\\[4pt] 0 & n \\text{ 为偶数}.\\end{cases}$$

系数来自正弦函数的**正交性**：乘以 $\\sin\\frac{m\\pi y}{a}$ 再积分，就只剩一项。于是各处的电势是

$$V = \\frac{4V_0}{\\pi}\\sum_{n\\ \\text{为奇数}}\\frac{1}{n}\\sin\\frac{n\\pi y}{a}\\,e^{-n\\pi x/a}.$$

远离端面时，只有第一项起作用：$V \\approx \\frac{4V_0}{\\pi}\\sin\\frac{\\pi y}{a}e^{-\\pi x/a}$。

> **注意。** 第一个系数 $\\frac{4V_0}{\\pi} \\approx 1.27V_0$ **大于** $V_0$：更高的模式把和在端面处拉回到 $V_0$。`,
  ),
  generate(rng) {
    const f = rng.cycle(fourierCases);
    if (f.kind === "coef") {
      const C = (4 * f.V0) / (f.n * Math.PI);
      return ask(
        t(
          `The end of a slot between grounded plates is held at a constant $${f.V0}\\ \\mathrm{V}$. In the series $V = \\sum C_n\\sin\\frac{n\\pi y}{a}\\,e^{-n\\pi x/a}$, what is $C_{${f.n}}$?`,
          `接地板之间的槽，其端面保持常量 $${f.V0}\\ \\mathrm{V}$。在级数 $V = \\sum C_n\\sin\\frac{n\\pi y}{a}\\,e^{-n\\pi x/a}$ 中，$C_{${f.n}}$ 是多少？`,
        ),
        C,
        "V",
        [
          slip(
            C / 2,
            t(
              "$C_n = \\frac{2}{a}\\int_0^a V_0\\sin\\frac{n\\pi y}{a}\\,\\mathrm{d}y = \\frac{4V_0}{n\\pi}$ for odd $n$.",
              "奇数 $n$ 时 $C_n = \\frac{2}{a}\\int_0^a V_0\\sin\\frac{n\\pi y}{a}\\,\\mathrm{d}y = \\frac{4V_0}{n\\pi}$。",
            ),
          ),
          ...(f.n > 1
            ? [slip((4 * f.V0) / Math.PI, t("Each coefficient carries a factor $\\frac{1}{n}$.", "每个系数都带有因子 $\\frac{1}{n}$。"))]
            : [
                slip(
                  f.V0,
                  t("The first coefficient is $\\frac{4V_0}{\\pi}$, more than $V_0$.", "第一个系数是 $\\frac{4V_0}{\\pi}$，大于 $V_0$。"),
                ),
              ]),
        ],
        t(
          `For odd $n$, $\\int_0^a \\sin\\frac{n\\pi y}{a}\\,\\mathrm{d}y = \\frac{2a}{n\\pi}$, so

$$C_{${f.n}} = \\frac{2}{a} \\cdot V_0 \\cdot \\frac{2a}{${f.n}\\pi} = \\frac{4 \\times ${f.V0}}{${f.n === 1 ? "" : f.n}\\pi} \\approx ${sq(C, "V")}.$$

**Check.** The coefficients fall as $\\frac{1}{n}$: $C_1 : C_3 : C_5 = 1 : \\frac13 : \\frac15$. ✓`,
          `奇数 $n$ 时，$\\int_0^a \\sin\\frac{n\\pi y}{a}\\,\\mathrm{d}y = \\frac{2a}{n\\pi}$，所以

$$C_{${f.n}} = \\frac{2}{a} \\cdot V_0 \\cdot \\frac{2a}{${f.n}\\pi} = \\frac{4 \\times ${f.V0}}{${f.n === 1 ? "" : f.n}\\pi} \\approx ${sq(C, "V")}.$$

**检验。** 系数按 $\\frac{1}{n}$ 减小：$C_1 : C_3 : C_5 = 1 : \\frac13 : \\frac15$。✓`,
        ),
      );
    }
    const V = ((4 * f.V0) / Math.PI) * Math.exp(-Math.PI * f.x);
    return ask(
      t(
        `The end of a slot between grounded plates a distance $a$ apart is held at a constant $${f.V0}\\ \\mathrm{V}$. Using the first term of the series, what is the potential on the slot's middle line at a distance $x = ${f.x}a$ from the end?`,
        `相距 $a$ 的两块接地板之间的槽，端面保持常量 $${f.V0}\\ \\mathrm{V}$。用级数的第一项，槽的中线上距端面 $x = ${f.x}a$ 处的电势是多少？`,
      ),
      V,
      "V",
      [
        slip(
          f.V0 * Math.exp(-Math.PI * f.x),
          t("The first coefficient is $\\frac{4V_0}{\\pi}$, not $V_0$.", "第一个系数是 $\\frac{4V_0}{\\pi}$，不是 $V_0$。"),
        ),
        slip(
          ((4 * f.V0) / Math.PI) * Math.exp(-f.x),
          t("The decay is $e^{-\\pi x/a}$: include the $\\pi$.", "衰减是 $e^{-\\pi x/a}$：要包含 $\\pi$。"),
        ),
      ],
      t(
        `On the middle line $y = \\frac{a}{2}$, $\\sin\\frac{\\pi}{2} = 1$, so

$$V \\approx \\frac{4V_0}{\\pi}e^{-\\pi x/a} = \\frac{4 \\times ${f.V0}}{\\pi}e^{-${f.x}\\pi} \\approx ${sq(V, "V")}.$$

**Check.** The next term, $n = 3$, is smaller by $\\frac{1}{3}e^{-2\\pi \\times ${f.x}} \\approx ${s(Math.exp(-2 * Math.PI * f.x) / 3)}$ relative to this one: negligible. ✓`,
        `在中线 $y = \\frac{a}{2}$ 上 $\\sin\\frac{\\pi}{2} = 1$，所以

$$V \\approx \\frac{4V_0}{\\pi}e^{-\\pi x/a} = \\frac{4 \\times ${f.V0}}{\\pi}e^{-${f.x}\\pi} \\approx ${sq(V, "V")}.$$

**检验。** 下一项 $n = 3$ 相对它小 $\\frac{1}{3}e^{-2\\pi \\times ${f.x}} \\approx ${s(Math.exp(-2 * Math.PI * f.x) / 3)}$ 倍：可以忽略。✓`,
      ),
    );
  },
};

/** separationOfVariables is the topic of solving Laplace's equation in Cartesian coordinates by separation of variables. */
export const separationOfVariables: TopicDef = {
  id: "separation-of-variables",
  title: t("Separation of variables", "分离变量法"),
  summary: t(
    "Solving Laplace's equation in a slot: separable modes, how fast they die away, and Fourier series for the boundary.",
    "在槽中解拉普拉斯方程：可分离的模式、它们衰减的快慢，以及边界的傅里叶级数。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["poissons-and-laplaces-equations"],
  encompasses: [],
  intro: t(
    `When the boundary is a box rather than a sphere or a plane, images do not help. Instead we build the solution from products of functions of one variable each.

Laplace's equation splits into ordinary equations: sines across the slot, exponentials along it. Each product is a mode, and the boundary values decide how much of each mode is present.

The coefficients come from a Fourier series. The same method solves heat flow, vibrating membranes and quantum wells.`,
    `当边界是盒子而不是球面或平面时，镜像法帮不上忙。我们改用各只含一个变量的函数之积来构造解。

拉普拉斯方程分解为常微分方程：横跨槽是正弦，沿槽是指数。每个乘积是一个模式，边界值决定每个模式的成分有多少。

系数由傅里叶级数给出。同样的方法也能求解热传导、振动膜和量子阱。`,
  ),
  knowledgePoints: [modeKP, decayKP, fourierKP],
};

// The multipole expansion

/** momentCases are charges in nC at positions on the x axis in cm, each set with zero net charge. */
const momentCases: readonly (readonly (readonly [number, number])[])[] = [
  [
    [3, 2],
    [-3, -2],
  ],
  [
    [2, 1],
    [-1, 4],
    [-1, -1],
  ],
  [
    [5, 0],
    [-5, 3],
  ],
  [
    [-4, 1],
    [4, 6],
  ],
  [
    [1, -2],
    [1, 2],
    [-2, 5],
  ],
  [
    [6, 1.5],
    [-6, -1.5],
  ],
  [
    [2, 3],
    [-3, 0],
    [1, -4],
  ],
  [
    [-2, 2],
    [2, -3],
  ],
  [
    [10, 0.5],
    [-10, -0.5],
  ],
  [
    [3, 4],
    [-1, 0],
    [-2, 1],
  ],
  [
    [-8, 2.5],
    [8, 0],
  ],
  [
    [4, -1],
    [-2, 2],
    [-2, 3],
  ],
];

const momentKP: KnowledgePointDef = {
  id: "the-dipole-moment",
  title: t("The dipole moment", "电偶极矩"),
  explanation: t(
    `Far from a cluster of charges, its potential can be expanded in powers of $\\frac{1}{r}$, the **multipole expansion**:

$$V = k\\left[\\frac{Q}{r} + \\frac{p\\cos\\theta}{r^2} + \\cdots\\right].$$

The first term is the **monopole**, the net charge $Q$. When $Q = 0$, the leading term is the **dipole**, set by the dipole moment

$$\\vec p = \\sum_i q_i\\,\\vec r_i,$$

the charges weighted by their positions. For two charges $\\pm q$ a distance $d$ apart, $p = qd$, pointing from $-q$ to $+q$.

When the net charge is zero, $\\vec p$ does not depend on where the origin is: shifting every $\\vec r_i$ by $\\vec a$ adds $Q\\vec a = 0$.

> **Watch out.** Positions carry signs: a negative charge at a negative position contributes **positively** to $p_x$.`,
    `在远离一组电荷处，它的电势可以按 $\\frac{1}{r}$ 的幂展开，即**多极展开**：

$$V = k\\left[\\frac{Q}{r} + \\frac{p\\cos\\theta}{r^2} + \\cdots\\right].$$

第一项是**单极**项，即净电荷 $Q$。当 $Q = 0$ 时，主导项是**偶极**项，由偶极矩决定：

$$\\vec p = \\sum_i q_i\\,\\vec r_i,$$

即以位置加权的电荷之和。对相距 $d$ 的两个电荷 $\\pm q$，$p = qd$，方向从 $-q$ 指向 $+q$。

净电荷为零时，$\\vec p$ 与原点位置无关：把每个 $\\vec r_i$ 平移 $\\vec a$，只增加 $Q\\vec a = 0$。

> **注意。** 位置带符号：位于负位置的负电荷对 $p_x$ 的贡献是**正的**。`,
  ),
  generate(rng) {
    const charges = rng.cycle(momentCases);
    const p = charges.reduce((sum, [q, x]) => sum + q * x, 0) / 100;
    const list = charges.map(([q, x]) => `$${q}\\ \\mathrm{nC}$ at $x = ${x}\\ \\mathrm{cm}$`).join(", ");
    const listZh = charges.map(([q, x]) => `$x = ${x}\\ \\mathrm{cm}$ 处的 $${q}\\ \\mathrm{nC}$`).join("、");
    const terms = sum(charges.map(([q, x]) => `(${q})(${x})`));
    return ask(
      t(
        `Charges lie on the $x$ axis: ${list}. What is the $x$ component of their dipole moment, in nC·m?`,
        `电荷位于 $x$ 轴上：${listZh}。它们的偶极矩的 $x$ 分量是多少（nC·m）？`,
      ),
      p,
      "nC·m",
      [
        slip(charges.reduce((sum, [q, x]) => sum + q * Math.abs(x), 0) / 100, t("Keep the signs of the positions.", "要保留位置的符号。")),
        slip(
          charges.reduce((sum, [q, x]) => sum + q * x, 0),
          t("Convert centimetres to metres.", "要把厘米化为米。"),
        ),
        slip(
          -p,
          t(
            "$\\vec p = \\sum q_i\\vec r_i$ points from the negative charge toward the positive.",
            "$\\vec p = \\sum q_i\\vec r_i$ 从负电荷指向正电荷。",
          ),
        ),
      ],
      t(
        `The net charge is zero, so the dipole term leads. With positions in metres,

$$p_x = \\sum_i q_ix_i = [${terms}] \\times 10^{-2}\\ \\mathrm{nC \\cdot m} = ${sq(p, "nC·m")}.$$

**Check.** Moving the origin by any amount $a$ adds $a\\sum q_i = 0$, so the answer does not depend on where we measured from. ✓`,
        `净电荷为零，所以偶极项是主导项。位置以米为单位，

$$p_x = \\sum_i q_ix_i = [${terms}] \\times 10^{-2}\\ \\mathrm{nC \\cdot m} = ${sq(p, "nC·m")}.$$

**检验。** 把原点移动任意距离 $a$，只增加 $a\\sum q_i = 0$，所以答案与从哪里量起无关。✓`,
      ),
    );
  },
};

const dipoleFigure = fig(
  `${svgOpen(260, 200)}<line x1="80" y1="140" x2="80" y2="20" stroke-dasharray="4 3"/><circle cx="80" cy="118" r="5" fill="currentColor"/><circle cx="80" cy="162" r="5"/><line x1="80" y1="140" x2="186" y2="34"/><circle cx="186" cy="34" r="3" fill="currentColor"/><path d="M80 105 A35 35 0 0 1 104.7 115.3"/>${label(64, 122, "+q", "end")}${label(64, 166, "−q", "end")}${label(98, 98, "θ")}${label(142, 80, "r", "start")}${label(196, 30, "P", "start")}${label(94, 26, "z", "start")}</svg>`,
  "A dipole on the z axis, +q above −q, centred on the origin. A line of length r runs from the origin to a far point P at angle θ from the axis.",
  "位于 z 轴上的偶极子，+q 在 −q 上方，中心在原点。一条长 r 的线从原点连到远处的点 P，与轴成 θ 角。",
);

/** dipolePotentialCases are a dipole moment in nC·m, a distance r in m and an angle θ in degrees from its axis. */
const dipolePotentialCases: readonly (readonly [number, number, number])[] = [
  [0.1, 1, 0],
  [0.5, 2, 60],
  [0.02, 0.5, 30],
  [1, 3, 45],
  [0.2, 0.4, 120],
  [0.05, 1, 0],
  [2, 5, 30],
  [0.3, 0.6, 135],
  [0.08, 0.2, 60],
  [1.5, 2.5, 0],
  [0.4, 1, 150],
  [0.6, 1.2, 45],
];

const dipolePotentialKP: KnowledgePointDef = {
  id: "potential-of-a-dipole",
  title: t("The potential of a dipole", "偶极子的电势"),
  explanation: t(
    `With the dipole $\\vec p$ along the $z$ axis, the potential at distance $r \\gg d$ and angle $\\theta$ from the axis is

$$V = \\frac{kp\\cos\\theta}{r^2} = \\frac{k\\,\\vec p \\cdot \\hat r}{r^2}.$$

{{figure 0}}

It falls as $\\frac{1}{r^2}$, faster than a point charge's $\\frac{1}{r}$, because the two charges nearly cancel. It is positive on the $+q$ side, negative on the $-q$ side, and zero on the plane through the middle, $\\theta = 90°$.

> **Watch out.** The angle is measured from the dipole's axis, pointing from $-q$ to $+q$; beyond $90°$, $\\cos\\theta < 0$ and the potential is negative.`,
    `偶极子 $\\vec p$ 沿 $z$ 轴时，在距离 $r \\gg d$、与轴成 $\\theta$ 角处的电势为

$$V = \\frac{kp\\cos\\theta}{r^2} = \\frac{k\\,\\vec p \\cdot \\hat r}{r^2}.$$

{{figure 0}}

它按 $\\frac{1}{r^2}$ 减小，比点电荷的 $\\frac{1}{r}$ 快，因为两个电荷几乎相互抵消。在 $+q$ 一侧为正，在 $-q$ 一侧为负，在过中点的平面 $\\theta = 90°$ 上为零。

> **注意。** 角度从偶极子的轴（由 $-q$ 指向 $+q$）量起；超过 $90°$ 时 $\\cos\\theta < 0$，电势为负。`,
  ),
  figures: [dipoleFigure],
  generate(rng) {
    const [pn, r, deg] = rng.cycle(dipolePotentialCases);
    const p = pn * 1e-9;
    const cos = Math.cos((deg * Math.PI) / 180);
    const V = (k * p * cos) / (r * r);
    return ask(
      t(
        `A small dipole has moment $${pn}\\ \\mathrm{nC \\cdot m}$. What is its potential $${r}\\ \\mathrm{m}$ away, at $${deg}°$ from its axis? (${kTex}.)`,
        `一个小偶极子的偶极矩为 $${pn}\\ \\mathrm{nC \\cdot m}$。在距它 $${r}\\ \\mathrm{m}$、与其轴成 $${deg}°$ 处的电势是多少？（${kTex}。）`,
      ),
      V,
      "V",
      [
        ...(deg !== 0
          ? [
              slip(
                (k * p) / (r * r),
                t("Include $\\cos\\theta$: the potential depends on direction.", "要包含 $\\cos\\theta$：电势与方向有关。"),
              ),
            ]
          : []),
        slip(
          (k * p * cos) / r,
          t(
            "A dipole's potential falls as $\\frac{1}{r^2}$, not $\\frac{1}{r}$.",
            "偶极子的电势按 $\\frac{1}{r^2}$ 减小，不是 $\\frac{1}{r}$。",
          ),
        ),
        ...(deg !== 0
          ? [
              slip(
                (k * p * Math.sin((deg * Math.PI) / 180)) / (r * r),
                t(
                  "$\\theta$ is measured from the axis, so the factor is $\\cos\\theta$.",
                  "$\\theta$ 从轴量起，所以因子是 $\\cos\\theta$。",
                ),
              ),
            ]
          : []),
      ],
      t(
        `$$V = \\frac{kp\\cos\\theta}{r^2} = \\frac{8.99 \\times 10^{9} \\times ${s(p)} \\times \\cos ${deg}°}{${r}^2} \\approx ${sq(V, "V")}.$$

${cos < 0 ? "The point is on the $-q$ side, so the potential is negative." : "The point is on the $+q$ side, so the potential is positive."}

**Check.** Doubling $r$ would quarter the answer, as it should for a $\\frac{1}{r^2}$ potential. ✓`,
        `$$V = \\frac{kp\\cos\\theta}{r^2} = \\frac{8.99 \\times 10^{9} \\times ${s(p)} \\times \\cos ${deg}°}{${r}^2} \\approx ${sq(V, "V")}.$$

${cos < 0 ? "该点在 $-q$ 一侧，所以电势为负。" : "该点在 $+q$ 一侧，所以电势为正。"}

**检验。** $r$ 加倍会使结果变为四分之一，符合 $\\frac{1}{r^2}$ 的电势。✓`,
      ),
    );
  },
};

/** dipoleFieldCases are a dipole moment in nC·m, a distance r in m and where the point lies: on the axis, on the middle plane or at an angle θ in degrees. */
const dipoleFieldCases: readonly (readonly [number, number, number])[] = [
  [0.1, 1, 0],
  [0.5, 2, 90],
  [0.02, 0.5, 60],
  [1, 3, 0],
  [0.2, 0.4, 90],
  [0.05, 0.25, 30],
  [2, 5, 0],
  [0.3, 0.6, 90],
  [0.08, 0.2, 45],
  [1.5, 2.5, 0],
  [0.4, 1, 90],
  [0.6, 1.2, 120],
];

const dipoleFieldKP: KnowledgePointDef = {
  id: "field-of-a-dipole",
  title: t("The field of a dipole", "偶极子的场"),
  explanation: t(
    `Taking $\\vec E = -\\nabla V$ of $V = \\frac{kp\\cos\\theta}{r^2}$ in spherical coordinates:

$$E_r = -\\frac{\\partial V}{\\partial r} = \\frac{2kp\\cos\\theta}{r^3},\\qquad E_\\theta = -\\frac{1}{r}\\frac{\\partial V}{\\partial \\theta} = \\frac{kp\\sin\\theta}{r^3}.$$

So the field's size is $E = \\frac{kp}{r^3}\\sqrt{1 + 3\\cos^2\\theta}$. On the axis it is $\\frac{2kp}{r^3}$, along $\\vec p$; on the middle plane it is $\\frac{kp}{r^3}$, pointing opposite to $\\vec p$. The axial field is twice the equatorial one.

> **Watch out.** The field falls as $\\frac{1}{r^3}$, one power faster than the potential; and on the middle plane, where $V = 0$, the field is **not** zero.`,
    `在球坐标中对 $V = \\frac{kp\\cos\\theta}{r^2}$ 取 $\\vec E = -\\nabla V$：

$$E_r = -\\frac{\\partial V}{\\partial r} = \\frac{2kp\\cos\\theta}{r^3},\\qquad E_\\theta = -\\frac{1}{r}\\frac{\\partial V}{\\partial \\theta} = \\frac{kp\\sin\\theta}{r^3}.$$

所以场的大小为 $E = \\frac{kp}{r^3}\\sqrt{1 + 3\\cos^2\\theta}$。在轴上为 $\\frac{2kp}{r^3}$，沿 $\\vec p$ 方向；在中垂面上为 $\\frac{kp}{r^3}$，与 $\\vec p$ 反向。轴上的场是中垂面上的两倍。

> **注意。** 场按 $\\frac{1}{r^3}$ 减小，比电势快一次幂；在 $V = 0$ 的中垂面上，场**不**为零。`,
  ),
  generate(rng) {
    const [pn, r, deg] = rng.cycle(dipoleFieldCases);
    const p = pn * 1e-9;
    const cos = Math.cos((deg * Math.PI) / 180);
    const factor = Math.sqrt(1 + 3 * cos * cos);
    const E = ((k * p) / r ** 3) * factor;
    const where =
      deg === 0
        ? t("on its axis", "在其轴上")
        : deg === 90
          ? t("on the plane through its middle, perpendicular to its axis", "在过其中点、垂直于其轴的平面上")
          : t(`at $${deg}°$ from its axis`, `与其轴成 $${deg}°$ 处`);
    return ask(
      t(
        `A small dipole has moment $${pn}\\ \\mathrm{nC \\cdot m}$. How strong is its electric field $${r}\\ \\mathrm{m}$ away, ${where.en}? (${kTex}.)`,
        `一个小偶极子的偶极矩为 $${pn}\\ \\mathrm{nC \\cdot m}$。在距它 $${r}\\ \\mathrm{m}$、${where["zh-CN"]}，电场强度是多少？（${kTex}。）`,
      ),
      E,
      "V/m",
      [
        slip((k * p) / r ** 2, t("A dipole's field falls as $\\frac{1}{r^3}$.", "偶极子的场按 $\\frac{1}{r^3}$ 减小。")),
        ...(deg === 0
          ? [
              slip(
                (k * p) / r ** 3,
                t(
                  "On the axis the field is $\\frac{2kp}{r^3}$, twice that on the middle plane.",
                  "轴上的场是 $\\frac{2kp}{r^3}$，是中垂面上的两倍。",
                ),
              ),
            ]
          : deg === 90
            ? [
                slip(
                  (2 * k * p) / r ** 3,
                  t(
                    "$\\frac{2kp}{r^3}$ is the field on the axis; on the middle plane it is $\\frac{kp}{r^3}$.",
                    "$\\frac{2kp}{r^3}$ 是轴上的场；中垂面上是 $\\frac{kp}{r^3}$。",
                  ),
                ),
              ]
            : [
                slip(
                  ((2 * k * p) / r ** 3) * Math.abs(cos),
                  t(
                    "Add the $E_\\theta$ component too: $E = \\frac{kp}{r^3}\\sqrt{1 + 3\\cos^2\\theta}$.",
                    "还要加上 $E_\\theta$ 分量：$E = \\frac{kp}{r^3}\\sqrt{1 + 3\\cos^2\\theta}$。",
                  ),
                ),
              ]),
      ],
      t(
        `With $\\theta = ${deg}°$, $\\sqrt{1 + 3\\cos^2\\theta} = ${s(factor)}$, so

$$E = \\frac{kp}{r^3}\\sqrt{1 + 3\\cos^2\\theta} = \\frac{8.99 \\times 10^{9} \\times ${s(p)}}{${r}^3} \\times ${s(factor)} \\approx ${sq(E, "V/m")}.$$

**Check.** The factor lies between 1 (middle plane) and 2 (axis), as it must. ✓`,
        `$\\theta = ${deg}°$ 时，$\\sqrt{1 + 3\\cos^2\\theta} = ${s(factor)}$，所以

$$E = \\frac{kp}{r^3}\\sqrt{1 + 3\\cos^2\\theta} = \\frac{8.99 \\times 10^{9} \\times ${s(p)}}{${r}^3} \\times ${s(factor)} \\approx ${sq(E, "V/m")}.$$

**检验。** 这个因子介于 1（中垂面）和 2（轴上）之间，理应如此。✓`,
      ),
    );
  },
};

/** multipoleExpansion is the topic of the multipole expansion, the dipole moment and dipole fields. */
export const multipoleExpansion: TopicDef = {
  id: "multipole-expansion",
  title: t("The multipole expansion", "多极展开"),
  summary: t(
    "The potential of a distant charge cluster in powers of 1/r: dipole moments, and the potential and field of a dipole.",
    "远处电荷组的电势按 1/r 的幂展开：偶极矩，以及偶极子的电势和场。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["poissons-and-laplaces-equations"],
  encompasses: [],
  intro: t(
    `Seen from far away, any cluster of charges looks like a point charge, the sum of its charges. But many important clusters, molecules and atoms in a field, have no net charge, and then the next term matters.

That next term is the dipole: two equal and opposite charges slightly apart. Its potential falls as $\\frac{1}{r^2}$ and its field as $\\frac{1}{r^3}$, with a characteristic shape.

Dipoles are the key to matter in fields: the next topics describe insulators as vast numbers of tiny dipoles.`,
    `从远处看，任何电荷组都像一个点电荷，即其电荷之和。但许多重要的电荷组，如场中的分子和原子，净电荷为零，这时下一项就重要了。

下一项是偶极子：两个相距很近、等量异号的电荷。它的电势按 $\\frac{1}{r^2}$ 减小，场按 $\\frac{1}{r^3}$ 减小，形状很有特点。

偶极子是理解场中物质的关键：接下来的主题把绝缘体描述成大量微小的偶极子。`,
  ),
  knowledgePoints: [momentKP, dipolePotentialKP, dipoleFieldKP],
};

// Polarization and bound charges

/** polarizationCases are an atom (symbol, English and Chinese names, α/4πε₀ in 10⁻³⁰ m³) in a field in MV/m, or a number density in m⁻³ of molecules with dipole moment p in C·m. */
const polarizationCases: readonly (
  | { readonly kind: "atom"; readonly sym: string; readonly en: string; readonly zh: string; readonly vol: number; readonly E: number }
  | { readonly kind: "bulk"; readonly n: number; readonly p: number }
)[] = [
  { kind: "atom", sym: "H", en: "hydrogen", zh: "氢", vol: 0.667, E: 1 },
  { kind: "bulk", n: 2.7e25, p: 7.4e-35 },
  { kind: "atom", sym: "He", en: "helium", zh: "氦", vol: 0.205, E: 5 },
  { kind: "bulk", n: 3.3e28, p: 1e-31 },
  { kind: "atom", sym: "Ar", en: "argon", zh: "氩", vol: 1.64, E: 2 },
  { kind: "bulk", n: 1e28, p: 2e-32 },
  { kind: "atom", sym: "Na", en: "sodium", zh: "钠", vol: 24.1, E: 0.5 },
  { kind: "bulk", n: 5e26, p: 3e-33 },
  { kind: "atom", sym: "K", en: "potassium", zh: "钾", vol: 43.4, E: 0.2 },
  { kind: "bulk", n: 2e27, p: 6e-31 },
  { kind: "atom", sym: "Ne", en: "neon", zh: "氖", vol: 0.396, E: 3 },
  { kind: "bulk", n: 8e28, p: 4e-33 },
];

const polarizationKP: KnowledgePointDef = {
  id: "polarization",
  title: t("Polarization", "极化"),
  explanation: t(
    `In an electric field, each atom of an insulator stretches a little: its electron cloud shifts against the field, leaving a tiny **induced dipole**

$$\\vec p = \\alpha\\vec E,$$

where $\\alpha$ is the atom's **polarizability**. It is usually quoted as a volume, $\\frac{\\alpha}{4\\pi\\varepsilon_0}$, about $0.67 \\times 10^{-30}\\ \\mathrm{m^3}$ for hydrogen. Molecules such as water already carry permanent dipoles, which the field tends to line up.

The **polarization** $\\vec P$ is the dipole moment per unit volume. With $n$ molecules per cubic metre, each of moment $\\vec p$,

$$\\vec P = n\\vec p,$$

measured in $\\mathrm{C \\cdot m}/\\mathrm{m^3} = \\mathrm{C/m^2}$.

> **Watch out.** A tabulated polarizability volume must be multiplied by $4\\pi\\varepsilon_0$ to give $\\alpha$ in SI units.`,
    `在电场中，绝缘体的每个原子都会被拉伸一点：电子云逆着场移动，留下一个微小的**感应偶极子**

$$\\vec p = \\alpha\\vec E,$$

其中 $\\alpha$ 是原子的**极化率**。它通常以体积 $\\frac{\\alpha}{4\\pi\\varepsilon_0}$ 给出，氢约为 $0.67 \\times 10^{-30}\\ \\mathrm{m^3}$。水之类的分子本来就带有永久偶极子，场使它们趋于排列整齐。

**极化强度** $\\vec P$ 是单位体积的偶极矩。若每立方米有 $n$ 个分子，各自的偶极矩为 $\\vec p$，则

$$\\vec P = n\\vec p,$$

单位是 $\\mathrm{C \\cdot m}/\\mathrm{m^3} = \\mathrm{C/m^2}$。

> **注意。** 表中给出的极化率体积要乘以 $4\\pi\\varepsilon_0$ 才得到国际单位的 $\\alpha$。`,
  ),
  generate(rng) {
    const f = rng.cycle(polarizationCases);
    if (f.kind === "atom") {
      const alpha = 4 * Math.PI * eps0 * f.vol * 1e-30;
      const p = alpha * f.E * 1e6;
      return ask(
        t(
          `The polarizability volume of ${f.en} (${f.sym}) is $\\frac{\\alpha}{4\\pi\\varepsilon_0} = ${f.vol} \\times 10^{-30}\\ \\mathrm{m^3}$. What dipole moment does a field of $${f.E}\\ \\mathrm{MV/m}$ induce in one atom? (${eps0Tex}.)`,
          `${f.zh}（${f.sym}）的极化率体积为 $\\frac{\\alpha}{4\\pi\\varepsilon_0} = ${f.vol} \\times 10^{-30}\\ \\mathrm{m^3}$。$${f.E}\\ \\mathrm{MV/m}$ 的电场在一个原子中感应出的偶极矩是多少？（${eps0Tex}。）`,
        ),
        p,
        "C·m",
        [
          slip(
            f.vol * 1e-30 * f.E * 1e6,
            t(
              "Multiply the polarizability volume by $4\\pi\\varepsilon_0$ to get $\\alpha$.",
              "极化率体积要乘以 $4\\pi\\varepsilon_0$ 才是 $\\alpha$。",
            ),
          ),
          slip(p / 1e6, t("Convert MV/m to V/m.", "要把 MV/m 化为 V/m。")),
        ],
        t(
          `First $\\alpha = 4\\pi\\varepsilon_0 \\times ${f.vol} \\times 10^{-30} \\approx ${s(alpha)}\\ \\mathrm{C \\cdot m^2/V}$. Then

$$p = \\alpha E = ${s(alpha)} \\times ${s(f.E * 1e6)} \\approx ${sq(p, "C·m")}.$$

**Check.** Dividing by $e$ gives a charge separation of $${s(p / 1.6e-19)}\\ \\mathrm{m}$, far smaller than the atom: the field only nudges the electron cloud. ✓`,
          `先求 $\\alpha = 4\\pi\\varepsilon_0 \\times ${f.vol} \\times 10^{-30} \\approx ${s(alpha)}\\ \\mathrm{C \\cdot m^2/V}$。于是

$$p = \\alpha E = ${s(alpha)} \\times ${s(f.E * 1e6)} \\approx ${sq(p, "C·m")}.$$

**检验。** 除以 $e$ 得电荷分离距离 $${s(p / 1.6e-19)}\\ \\mathrm{m}$，比原子小得多：场只是轻轻推动了电子云。✓`,
        ),
      );
    }
    const P = f.n * f.p;
    return ask(
      t(
        `A material has $${s(f.n)}$ molecules per cubic metre, each with an aligned dipole moment of $${s(f.p)}\\ \\mathrm{C \\cdot m}$. What is its polarization?`,
        `某材料每立方米有 $${s(f.n)}$ 个分子，每个分子都有同向排列的偶极矩 $${s(f.p)}\\ \\mathrm{C \\cdot m}$。它的极化强度是多少？`,
      ),
      P,
      "C/m^2",
      [
        slip(
          f.p / f.n,
          t("Polarization is dipole moment per volume: multiply by the number density.", "极化强度是单位体积的偶极矩：要乘以数密度。"),
        ),
        slip(f.p, t("Add up the dipoles in a cubic metre: $P = np$.", "把一立方米中的偶极子加起来：$P = np$。")),
      ],
      t(
        `The polarization is the dipole moment per unit volume:

$$P = np = ${s(f.n)} \\times ${s(f.p)} \\approx ${sq(P, "C/m^2")}.$$

**Check.** The units: $\\mathrm{m^{-3}} \\times \\mathrm{C \\cdot m} = \\mathrm{C/m^2}$, a charge per area, as for a surface charge. ✓`,
        `极化强度是单位体积的偶极矩：

$$P = np = ${s(f.n)} \\times ${s(f.p)} \\approx ${sq(P, "C/m^2")}.$$

**检验。** 单位：$\\mathrm{m^{-3}} \\times \\mathrm{C \\cdot m} = \\mathrm{C/m^2}$，是单位面积的电荷，与面电荷相同。✓`,
      ),
    );
  },
};

/** surfaceCases are a uniform polarization in µC/m² and the angle in degrees between it and a surface's outward normal. */
const surfaceCases: readonly (readonly [number, number])[] = [
  [5, 0],
  [3, 60],
  [8, 180],
  [2, 30],
  [10, 120],
  [4, 45],
  [6, 150],
  [1.5, 0],
  [12, 135],
  [7, 75],
  [9, 180],
  [2.5, 20],
];

const boundSurfaceKP: KnowledgePointDef = {
  id: "bound-surface-charge",
  title: t("Bound surface charge", "束缚面电荷"),
  explanation: t(
    `A polarized material acts, outside and in, like a set of **bound charges**. Inside a uniformly polarized block the dipoles' plus and minus ends cancel, but at the surface one end is left over. The result is a surface charge

$$\\sigma_b = \\vec P \\cdot \\hat n = P\\cos\\theta,$$

where $\\hat n$ is the outward normal and $\\theta$ the angle between $\\vec P$ and $\\hat n$.

A slab polarized across its thickness gets $+P$ on the face $\\vec P$ points out of and $-P$ on the opposite face. A uniformly polarized sphere gets $P\\cos\\theta$, positive on one hemisphere and negative on the other.

> **Watch out.** Use the **outward** normal: where $\\vec P$ points into the surface, the bound charge is negative. Where $\\vec P$ runs along the surface, there is none.`,
    `极化的材料无论在内还是在外，都表现得像一组**束缚电荷**。在均匀极化的块体内部，偶极子的正负两端相互抵消，但在表面会剩下一端。结果是面电荷

$$\\sigma_b = \\vec P \\cdot \\hat n = P\\cos\\theta,$$

其中 $\\hat n$ 是外法线，$\\theta$ 是 $\\vec P$ 与 $\\hat n$ 的夹角。

沿厚度方向极化的平板，在 $\\vec P$ 穿出的面上得到 $+P$，对面得到 $-P$。均匀极化的球得到 $P\\cos\\theta$，一个半球为正，另一个为负。

> **注意。** 要用**外**法线：$\\vec P$ 指向表面内侧的地方，束缚电荷为负。$\\vec P$ 沿表面方向的地方没有束缚电荷。`,
  ),
  generate(rng) {
    const [P, deg] = rng.cycle(surfaceCases);
    const cos = Math.cos((deg * Math.PI) / 180);
    const sigma = P * cos;
    return ask(
      t(
        `A piece of insulator has a uniform polarization of $${P}\\ \\mathrm{\\mu C/m^2}$. At a point of its surface, the outward normal makes an angle of $${deg}°$ with $\\vec P$. What is the bound surface charge density there?`,
        `一块绝缘体有均匀的极化强度 $${P}\\ \\mathrm{\\mu C/m^2}$。在其表面某点，外法线与 $\\vec P$ 成 $${deg}°$ 角。那里的束缚面电荷密度是多少？`,
      ),
      sigma,
      "µC/m^2",
      [
        ...(deg !== 0 && deg !== 180
          ? [
              slip(
                P * Math.abs(Math.sin((deg * Math.PI) / 180)) * Math.sign(cos),
                t(
                  "$\\sigma_b = \\vec P \\cdot \\hat n$: only the component of $\\vec P$ along the normal counts.",
                  "$\\sigma_b = \\vec P \\cdot \\hat n$：只有 $\\vec P$ 沿法线的分量起作用。",
                ),
              ),
            ]
          : []),
        slip(
          -sigma,
          t(
            "With the outward normal, $\\sigma_b$ is positive where $\\vec P$ points out of the surface.",
            "用外法线时，$\\vec P$ 穿出表面的地方 $\\sigma_b$ 为正。",
          ),
        ),
        ...(deg !== 0 ? [slip(P, t("Multiply by $\\cos\\theta$.", "要乘以 $\\cos\\theta$。"))] : []),
      ],
      t(
        `$$\\sigma_b = \\vec P \\cdot \\hat n = P\\cos\\theta = ${P} \\times \\cos ${deg}° \\approx ${sq(sigma, "µC/m^2")}.$$

${cos < 0 ? "$\\vec P$ points into the surface here, so the bound charge is negative." : "$\\vec P$ points out through the surface here, so the bound charge is positive."}

**Check.** Over the whole closed surface of a uniformly polarized object, the positive and negative bound charges add to zero. ✓`,
        `$$\\sigma_b = \\vec P \\cdot \\hat n = P\\cos\\theta = ${P} \\times \\cos ${deg}° \\approx ${sq(sigma, "µC/m^2")}.$$

${cos < 0 ? "这里 $\\vec P$ 指向表面内侧，所以束缚电荷为负。" : "这里 $\\vec P$ 从表面穿出，所以束缚电荷为正。"}

**检验。** 在均匀极化物体的整个闭合表面上，正负束缚电荷之和为零。✓`,
      ),
    );
  },
};

/** volumeCases are non-uniform polarizations: P = c x x̂, P = c r⃗, or P = (c/r) r̂ at radius r in m, with c in µC/m³ or µC/m. */
const volumeCases: readonly (
  | { readonly kind: "linear" | "radial"; readonly c: number }
  | { readonly kind: "inverse"; readonly c: number; readonly r: number }
)[] = [
  { kind: "linear", c: 4 },
  { kind: "radial", c: 2 },
  { kind: "inverse", c: 3, r: 0.5 },
  { kind: "linear", c: -6 },
  { kind: "radial", c: 5 },
  { kind: "inverse", c: 0.5, r: 0.2 },
  { kind: "linear", c: 12 },
  { kind: "radial", c: -1.5 },
  { kind: "inverse", c: 8, r: 2 },
  { kind: "linear", c: 0.8 },
  { kind: "radial", c: 10 },
  { kind: "inverse", c: 1.2, r: 0.4 },
];

const boundVolumeKP: KnowledgePointDef = {
  id: "bound-volume-charge",
  title: t("Bound volume charge", "束缚体电荷"),
  explanation: t(
    `When the polarization is **not** uniform, the dipoles' ends no longer cancel inside, and bound charge appears in the volume too:

$$\\rho_b = -\\nabla \\cdot \\vec P.$$

The minus sign makes sense: where $\\vec P$ spreads out from a region, the dipoles' positive ends have moved away and left negative charge behind.

For $\\vec P = c\\,x\\,\\hat x$, $\\rho_b = -c$. For a radial $\\vec P = c\\,\\vec r$, $\\rho_b = -3c$. For $\\vec P = \\frac{c}{r}\\hat r$, $\\rho_b = -\\frac{1}{r^2}\\frac{\\mathrm{d}}{\\mathrm{d}r}(r^2 \\cdot \\frac{c}{r}) = -\\frac{c}{r^2}$.

> **Watch out.** Do not drop the minus sign; and for radial fields use the spherical divergence $\\frac{1}{r^2}\\frac{\\mathrm{d}}{\\mathrm{d}r}(r^2P_r)$. The bound volume and surface charges of a neutral object always add to zero.`,
    `当极化**不**均匀时，偶极子的两端在内部不再抵消，体内也会出现束缚电荷：

$$\\rho_b = -\\nabla \\cdot \\vec P.$$

负号是合理的：$\\vec P$ 从某区域向外发散的地方，偶极子的正端移走了，留下负电荷。

对 $\\vec P = c\\,x\\,\\hat x$，$\\rho_b = -c$。对径向的 $\\vec P = c\\,\\vec r$，$\\rho_b = -3c$。对 $\\vec P = \\frac{c}{r}\\hat r$，$\\rho_b = -\\frac{1}{r^2}\\frac{\\mathrm{d}}{\\mathrm{d}r}(r^2 \\cdot \\frac{c}{r}) = -\\frac{c}{r^2}$。

> **注意。** 不要丢掉负号；对径向场要用球坐标中的散度 $\\frac{1}{r^2}\\frac{\\mathrm{d}}{\\mathrm{d}r}(r^2P_r)$。中性物体的束缚体电荷与面电荷之和总为零。`,
  ),
  generate(rng) {
    const f = rng.cycle(volumeCases);
    if (f.kind === "inverse") {
      const rho = -f.c / f.r ** 2;
      return ask(
        t(
          `In a sphere the polarization points radially, $\\vec P = \\frac{${f.c}}{r}\\,\\hat r\\ \\mathrm{\\mu C/m^2}$ with $r$ in metres. What is the bound charge density at $r = ${f.r}\\ \\mathrm{m}$?`,
          `某球体内极化沿径向，$\\vec P = \\frac{${f.c}}{r}\\,\\hat r\\ \\mathrm{\\mu C/m^2}$，$r$ 以米为单位。$r = ${f.r}\\ \\mathrm{m}$ 处的束缚电荷密度是多少？`,
        ),
        rho,
        "µC/m^3",
        [
          slip(-rho, t("$\\rho_b = -\\nabla \\cdot \\vec P$: keep the minus sign.", "$\\rho_b = -\\nabla \\cdot \\vec P$：要保留负号。")),
          slip(
            f.c / f.r ** 2,
            t(
              "In spherical coordinates the divergence is $\\frac{1}{r^2}\\frac{\\mathrm{d}}{\\mathrm{d}r}(r^2P_r)$, and $\\rho_b$ is minus it.",
              "球坐标中散度是 $\\frac{1}{r^2}\\frac{\\mathrm{d}}{\\mathrm{d}r}(r^2P_r)$，$\\rho_b$ 是它的相反数。",
            ),
          ),
          slip(-f.c / f.r, t(`Differentiate $r^2P_r = ${f.c}r$ and divide by $r^2$.`, `对 $r^2P_r = ${f.c}r$ 求导，再除以 $r^2$。`)),
        ],
        t(
          `$r^2P_r = ${f.c}\\,r$, whose derivative is $${f.c}$. So

$$\\rho_b = -\\frac{1}{r^2}\\frac{\\mathrm{d}}{\\mathrm{d}r}\\left(r^2P_r\\right) = -\\frac{${f.c}}{${f.r}^2} \\approx ${sq(rho, "µC/m^3")}.$$

**Check.** $\\vec P$ spreads outward, so the dipoles' positive ends have moved out and the inside is left negative. ✓`,
          `$r^2P_r = ${f.c}\\,r$，其导数为 $${f.c}$。所以

$$\\rho_b = -\\frac{1}{r^2}\\frac{\\mathrm{d}}{\\mathrm{d}r}\\left(r^2P_r\\right) = -\\frac{${f.c}}{${f.r}^2} \\approx ${sq(rho, "µC/m^3")}.$$

**检验。** $\\vec P$ 向外发散，偶极子的正端移向外面，内部留下负电荷。✓`,
        ),
      );
    }
    const linear = f.kind === "linear";
    const rho = linear ? -f.c : -3 * f.c;
    const field = linear ? `${f.c}\\,x\\,\\hat x` : `${f.c}\\,\\vec r`;
    return ask(
      t(
        `In a block the polarization is $\\vec P = ${field}\\ \\mathrm{\\mu C/m^2}$, with ${linear ? "$x$" : "the position vector $\\vec r$"} in metres. What is the bound charge density inside?`,
        `某块体内极化强度为 $\\vec P = ${field}\\ \\mathrm{\\mu C/m^2}$，${linear ? "$x$" : "位置矢量 $\\vec r$"} 以米为单位。内部的束缚电荷密度是多少？`,
      ),
      rho,
      "µC/m^3",
      [
        slip(-rho, t("$\\rho_b = -\\nabla \\cdot \\vec P$: keep the minus sign.", "$\\rho_b = -\\nabla \\cdot \\vec P$：要保留负号。")),
        ...(linear
          ? []
          : [
              slip(
                -f.c,
                t(
                  "$\\nabla \\cdot \\vec r = 3$: the polarization spreads in three directions.",
                  "$\\nabla \\cdot \\vec r = 3$：极化向三个方向发散。",
                ),
              ),
            ]),
      ],
      t(
        `${linear ? `Only $P_x$ varies: $\\nabla \\cdot \\vec P = \\frac{\\partial}{\\partial x}(${f.c}x) = ${f.c}$.` : `$\\vec P = ${f.c}(x, y, z)$, so $\\nabla \\cdot \\vec P = 3 \\times ${f.c} = ${3 * f.c}$.`} Then

$$\\rho_b = -\\nabla \\cdot \\vec P = ${sq(rho, "µC/m^3")}.$$

**Check.** The density is uniform; the surfaces carry bound charge $\\vec P \\cdot \\hat n$ of the opposite total, so the block stays neutral. ✓`,
        `${linear ? `只有 $P_x$ 变化：$\\nabla \\cdot \\vec P = \\frac{\\partial}{\\partial x}(${f.c}x) = ${f.c}$。` : `$\\vec P = ${f.c}(x, y, z)$，所以 $\\nabla \\cdot \\vec P = 3 \\times ${f.c} = ${3 * f.c}$。`}于是

$$\\rho_b = -\\nabla \\cdot \\vec P = ${sq(rho, "µC/m^3")}.$$

**检验。** 密度是均匀的；表面带有总量相反的束缚电荷 $\\vec P \\cdot \\hat n$，所以块体保持中性。✓`,
      ),
    );
  },
};

/** polarizationTopic is the topic of polarization and the bound charges it produces. */
export const polarizationTopic: TopicDef = {
  id: "polarization-and-bound-charges",
  title: t("Polarization and bound charges", "极化与束缚电荷"),
  summary: t(
    "Induced dipoles and polarization, and the bound surface and volume charges σ_b = P·n̂ and ρ_b = −∇·P.",
    "感应偶极子与极化强度，以及束缚面电荷 σ_b = P·n̂ 和束缚体电荷 ρ_b = −∇·P。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["multipole-expansion", "dielectrics"],
  encompasses: [],
  intro: t(
    `An insulator in a field has no free charges to move, yet it changes the field: every atom or molecule becomes a small dipole. Their sum per unit volume is the polarization.

The field of all those dipoles is the same as that of two simple charge distributions: a bound surface charge $\\vec P \\cdot \\hat n$ and a bound volume charge $-\\nabla \\cdot \\vec P$.

This turns the electrostatics of matter back into the electrostatics of charges, which we already know how to solve.`,
    `场中的绝缘体没有可自由移动的电荷，却会改变场：每个原子或分子都成为一个小偶极子。单位体积内它们的总和就是极化强度。

所有这些偶极子的场，与两种简单电荷分布的场相同：束缚面电荷 $\\vec P \\cdot \\hat n$ 和束缚体电荷 $-\\nabla \\cdot \\vec P$。

这就把物质的静电学又变回了电荷的静电学，而后者我们已经会解。`,
  ),
  knowledgePoints: [polarizationKP, boundSurfaceKP, boundVolumeKP],
};

// The displacement field and linear dielectrics

/** displacementCases are a free charge in nC inside a large dielectric of relative permittivity εr, a distance r in cm, and the field asked: D, E or P. */
const displacementCases: readonly (readonly [number, number, number, "D" | "E" | "P"])[] = [
  [10, 2, 5, "D"],
  [5, 4, 10, "E"],
  [20, 3, 20, "P"],
  [2, 80, 1, "E"],
  [8, 5, 4, "D"],
  [15, 2.5, 6, "P"],
  [1, 6, 2, "E"],
  [30, 4, 30, "D"],
  [6, 10, 3, "P"],
  [12, 2.2, 8, "E"],
  [4, 3.5, 2, "D"],
  [25, 8, 15, "P"],
];

const displacementKP: KnowledgePointDef = {
  id: "the-displacement-field",
  title: t("The displacement field", "电位移"),
  explanation: t(
    `Split the charge into free charge $\\rho_f$, which we place, and bound charge $\\rho_b = -\\nabla \\cdot \\vec P$, which the material produces. Gauss's law $\\varepsilon_0\\nabla \\cdot \\vec E = \\rho_f - \\nabla \\cdot \\vec P$ rearranges to

$$\\nabla \\cdot \\vec D = \\rho_f,\\qquad \\vec D = \\varepsilon_0\\vec E + \\vec P.$$

$\\vec D$ is the **electric displacement**. Its integral form, $\\oint \\vec D \\cdot \\mathrm{d}\\vec A = Q_{f,\\text{enc}}$, needs only the free charge. With symmetry it gives $\\vec D$ at once; in a **linear** dielectric of relative permittivity $\\varepsilon_r$, $\\vec E = \\frac{\\vec D}{\\varepsilon_0\\varepsilon_r}$.

Around a free charge $Q$ inside a large dielectric, $D = \\frac{Q}{4\\pi r^2}$ and $E = \\frac{Q}{4\\pi\\varepsilon_0\\varepsilon_r r^2}$, weaker by $\\varepsilon_r$ because bound charge gathers round $Q$ and partly screens it.

> **Watch out.** $\\vec D$ is set by free charge alone, but $\\vec E$ is the field that pushes charges. And $\\vec P = \\vec D - \\varepsilon_0\\vec E$, not $\\vec D$ itself.`,
    `把电荷分为我们放置的自由电荷 $\\rho_f$，和材料产生的束缚电荷 $\\rho_b = -\\nabla \\cdot \\vec P$。高斯定律 $\\varepsilon_0\\nabla \\cdot \\vec E = \\rho_f - \\nabla \\cdot \\vec P$ 整理为

$$\\nabla \\cdot \\vec D = \\rho_f,\\qquad \\vec D = \\varepsilon_0\\vec E + \\vec P.$$

$\\vec D$ 是**电位移**。它的积分形式 $\\oint \\vec D \\cdot \\mathrm{d}\\vec A = Q_{f,\\text{enc}}$ 只需要自由电荷。有对称性时它立即给出 $\\vec D$；在相对介电常量为 $\\varepsilon_r$ 的**线性**电介质中，$\\vec E = \\frac{\\vec D}{\\varepsilon_0\\varepsilon_r}$。

大块电介质中的自由电荷 $Q$ 周围，$D = \\frac{Q}{4\\pi r^2}$，$E = \\frac{Q}{4\\pi\\varepsilon_0\\varepsilon_r r^2}$，弱了 $\\varepsilon_r$ 倍，因为束缚电荷聚集在 $Q$ 周围，部分屏蔽了它。

> **注意。** $\\vec D$ 只由自由电荷决定，而推动电荷的是 $\\vec E$。并且 $\\vec P = \\vec D - \\varepsilon_0\\vec E$，不是 $\\vec D$ 本身。`,
  ),
  generate(rng) {
    const [qn, er, rCm, what] = rng.cycle(displacementCases);
    const q = qn * 1e-9;
    const r = rCm / 100;
    const D = q / (4 * Math.PI * r * r);
    const E = D / (eps0 * er);
    const P = D * (1 - 1 / er);
    const ask3 = {
      D: [t("the electric displacement $D$, in nC/m²", "电位移 $D$（nC/m²）"), D * 1e9, "nC/m^2"],
      E: [t("the electric field $E$, in kV/m", "电场 $E$（kV/m）"), E / 1000, "kV/m"],
      P: [t("the polarization $P$, in nC/m²", "极化强度 $P$（nC/m²）"), P * 1e9, "nC/m^2"],
    } as const;
    const [what3, answer, unit] = ask3[what];
    const mistakes =
      what === "D"
        ? [
            slip(
              (D * 1e9) / er,
              t(
                "$D$ depends only on the free charge: do not divide by $\\varepsilon_r$.",
                "$D$ 只取决于自由电荷：不要除以 $\\varepsilon_r$。",
              ),
            ),
            slip(
              D * 1e9 * 4 * Math.PI,
              t("$D = \\frac{Q}{4\\pi r^2}$: divide by the area of the sphere.", "$D = \\frac{Q}{4\\pi r^2}$：要除以球面面积。"),
            ),
          ]
        : what === "E"
          ? [
              slip(
                (E * er) / 1000,
                t(
                  "In the dielectric, $E = \\frac{D}{\\varepsilon_0\\varepsilon_r}$: divide by $\\varepsilon_r$.",
                  "在电介质中 $E = \\frac{D}{\\varepsilon_0\\varepsilon_r}$：要除以 $\\varepsilon_r$。",
                ),
              ),
              slip(E / er / 1000, t("Divide by $\\varepsilon_r$ once only.", "只除以一次 $\\varepsilon_r$。")),
            ]
          : [
              slip(D * 1e9, t("$P = D - \\varepsilon_0E$: subtract the vacuum part.", "$P = D - \\varepsilon_0E$：要减去真空部分。")),
              slip(
                (D * 1e9) / er,
                t(
                  "$\\varepsilon_0E = \\frac{D}{\\varepsilon_r}$ is the part to subtract; $P = D\\left(1 - \\frac{1}{\\varepsilon_r}\\right)$.",
                  "要减去的是 $\\varepsilon_0E = \\frac{D}{\\varepsilon_r}$；$P = D\\left(1 - \\frac{1}{\\varepsilon_r}\\right)$。",
                ),
              ),
            ];
    return ask(
      t(
        `A charge of $${qn}\\ \\mathrm{nC}$ is embedded in a large block of dielectric with relative permittivity $${er}$. What is ${what3.en} $${rCm}\\ \\mathrm{cm}$ from it? (${eps0Tex}.)`,
        `一个 $${qn}\\ \\mathrm{nC}$ 的电荷嵌在相对介电常量为 $${er}$ 的大块电介质中。距它 $${rCm}\\ \\mathrm{cm}$ 处的${what3["zh-CN"]}是多少？（${eps0Tex}。）`,
      ),
      answer,
      unit,
      mistakes,
      t(
        `Gauss's law for $\\vec D$ on a sphere of radius $r = ${r}\\ \\mathrm{m}$ needs only the free charge:

$$D = \\frac{Q}{4\\pi r^2} = \\frac{${s(q)}}{4\\pi \\times ${r}^2} \\approx ${sq(D * 1e9, "nC/m^2")}.$$

${what === "D" ? "" : what === "E" ? `Then $E = \\frac{D}{\\varepsilon_0\\varepsilon_r} = \\frac{${s(D)}}{8.85 \\times 10^{-12} \\times ${er}} \\approx ${sq(E / 1000, "kV/m")}$.` : `Then $P = D - \\varepsilon_0E = D\\left(1 - \\frac{1}{\\varepsilon_r}\\right) = ${s(D * 1e9)} \\times ${s(1 - 1 / er)} \\approx ${sq(P * 1e9, "nC/m^2")}$.`}

**Check.** $\\varepsilon_0E + P = ${s((eps0 * E + P) * 1e9)}\\ \\mathrm{nC/m^2} = D$. ✓`,
        `对半径 $r = ${r}\\ \\mathrm{m}$ 的球面用 $\\vec D$ 的高斯定律，只需要自由电荷：

$$D = \\frac{Q}{4\\pi r^2} = \\frac{${s(q)}}{4\\pi \\times ${r}^2} \\approx ${sq(D * 1e9, "nC/m^2")}.$$

${what === "D" ? "" : what === "E" ? `于是 $E = \\frac{D}{\\varepsilon_0\\varepsilon_r} = \\frac{${s(D)}}{8.85 \\times 10^{-12} \\times ${er}} \\approx ${sq(E / 1000, "kV/m")}$。` : `于是 $P = D - \\varepsilon_0E = D\\left(1 - \\frac{1}{\\varepsilon_r}\\right) = ${s(D * 1e9)} \\times ${s(1 - 1 / er)} \\approx ${sq(P * 1e9, "nC/m^2")}$。`}

**检验。** $\\varepsilon_0E + P = ${s((eps0 * E + P) * 1e9)}\\ \\mathrm{nC/m^2} = D$。✓`,
      ),
    );
  },
};

/** linearCases are a capacitor's free surface charge in µC/m² and its dielectric's susceptibility χ, asking the bound surface charge or the field inside. */
const linearCases: readonly (readonly [number, number, "bound" | "field"])[] = [
  [10, 1, "bound"],
  [5, 4, "field"],
  [8, 3, "bound"],
  [2, 79, "field"],
  [20, 1.5, "bound"],
  [12, 2, "field"],
  [6, 9, "bound"],
  [3, 0.5, "field"],
  [15, 4, "bound"],
  [9, 1.2, "field"],
  [4, 0.25, "bound"],
  [25, 5, "field"],
];

const linearKP: KnowledgePointDef = {
  id: "linear-dielectrics",
  title: t("Linear dielectrics", "线性电介质"),
  explanation: t(
    `In most materials, for fields that are not too strong, the polarization is proportional to the field:

$$\\vec P = \\varepsilon_0\\chi_e\\vec E,$$

with $\\chi_e$ the **electric susceptibility**. Then $\\vec D = \\varepsilon_0(1 + \\chi_e)\\vec E = \\varepsilon_0\\varepsilon_r\\vec E$, so

$$\\varepsilon_r = 1 + \\chi_e.$$

Fill a parallel-plate capacitor carrying free charge $\\pm\\sigma_f$ with such a material. Gauss's law for $\\vec D$ gives $D = \\sigma_f$, so $E = \\frac{\\sigma_f}{\\varepsilon_0\\varepsilon_r}$. The bound charge on the dielectric's faces is

$$\\sigma_b = P = \\sigma_f\\left(1 - \\frac{1}{\\varepsilon_r}\\right) = \\sigma_f\\frac{\\chi_e}{1 + \\chi_e},$$

opposite in sign to the plate it touches, so it cancels part of $\\sigma_f$.

> **Watch out.** $\\chi_e = \\varepsilon_r - 1$, not $\\varepsilon_r$; and the bound charge is always less than the free charge.`,
    `在大多数材料中，只要场不太强，极化强度就正比于场：

$$\\vec P = \\varepsilon_0\\chi_e\\vec E,$$

$\\chi_e$ 是**电极化率**。于是 $\\vec D = \\varepsilon_0(1 + \\chi_e)\\vec E = \\varepsilon_0\\varepsilon_r\\vec E$，所以

$$\\varepsilon_r = 1 + \\chi_e.$$

在带自由电荷 $\\pm\\sigma_f$ 的平行板电容器中充满这种材料。$\\vec D$ 的高斯定律给出 $D = \\sigma_f$，所以 $E = \\frac{\\sigma_f}{\\varepsilon_0\\varepsilon_r}$。电介质表面上的束缚电荷为

$$\\sigma_b = P = \\sigma_f\\left(1 - \\frac{1}{\\varepsilon_r}\\right) = \\sigma_f\\frac{\\chi_e}{1 + \\chi_e},$$

与它所贴的极板异号，因此抵消了部分 $\\sigma_f$。

> **注意。** $\\chi_e = \\varepsilon_r - 1$，不是 $\\varepsilon_r$；束缚电荷总小于自由电荷。`,
  ),
  generate(rng) {
    const [sf, chi, what] = rng.cycle(linearCases);
    const er = 1 + chi;
    if (what === "bound") {
      const sb = (sf * chi) / er;
      return ask(
        t(
          `The plates of a capacitor carry free charge $\\pm${sf}\\ \\mathrm{\\mu C/m^2}$, and the gap is filled with a linear dielectric of susceptibility $\\chi_e = ${chi}$. What is the size of the bound surface charge density on the dielectric's faces?`,
          `电容器两板带自由电荷 $\\pm${sf}\\ \\mathrm{\\mu C/m^2}$，间隙中充满电极化率 $\\chi_e = ${chi}$ 的线性电介质。电介质表面上束缚面电荷密度的大小是多少？`,
        ),
        sb,
        "µC/m^2",
        [
          slip(
            sf / er,
            t(
              "$\\frac{\\sigma_f}{\\varepsilon_r}$ is what is left after screening; the bound charge is $\\sigma_f - \\frac{\\sigma_f}{\\varepsilon_r}$.",
              "$\\frac{\\sigma_f}{\\varepsilon_r}$ 是屏蔽后剩下的部分；束缚电荷是 $\\sigma_f - \\frac{\\sigma_f}{\\varepsilon_r}$。",
            ),
          ),
          slip(sf * (1 - 1 / chi), t("$\\varepsilon_r = 1 + \\chi_e$, not $\\chi_e$.", "$\\varepsilon_r = 1 + \\chi_e$，不是 $\\chi_e$。")),
          slip(
            sf * chi,
            t(
              "$P = \\varepsilon_0\\chi_eE$ uses the field in the dielectric, $E = \\frac{\\sigma_f}{\\varepsilon_0\\varepsilon_r}$.",
              "$P = \\varepsilon_0\\chi_eE$ 用的是电介质中的场 $E = \\frac{\\sigma_f}{\\varepsilon_0\\varepsilon_r}$。",
            ),
          ),
        ],
        t(
          `$\\varepsilon_r = 1 + ${chi} = ${s(er)}$, and $D = \\sigma_f$, so $\\varepsilon_0E = \\frac{\\sigma_f}{\\varepsilon_r}$. The bound charge equals $P = D - \\varepsilon_0E$:

$$\\sigma_b = \\sigma_f\\left(1 - \\frac{1}{\\varepsilon_r}\\right) = ${sf} \\times \\left(1 - \\frac{1}{${s(er)}}\\right) \\approx ${sq(sb, "µC/m^2")}.$$

**Check.** The net charge at each plate, $${sf} - ${s(sb)} = ${s(sf - sb)}$, is $\\sigma_f/\\varepsilon_r$: the field is cut by $\\varepsilon_r$. ✓`,
          `$\\varepsilon_r = 1 + ${chi} = ${s(er)}$，$D = \\sigma_f$，所以 $\\varepsilon_0E = \\frac{\\sigma_f}{\\varepsilon_r}$。束缚电荷等于 $P = D - \\varepsilon_0E$：

$$\\sigma_b = \\sigma_f\\left(1 - \\frac{1}{\\varepsilon_r}\\right) = ${sf} \\times \\left(1 - \\frac{1}{${s(er)}}\\right) \\approx ${sq(sb, "µC/m^2")}.$$

**检验。** 每块板处的净电荷 $${sf} - ${s(sb)} = ${s(sf - sb)}$ 等于 $\\sigma_f/\\varepsilon_r$：场减小为 $\\frac{1}{\\varepsilon_r}$。✓`,
        ),
      );
    }
    const E = (sf * 1e-6) / (eps0 * er) / 1000;
    return ask(
      t(
        `The plates of a capacitor carry free charge $\\pm${sf}\\ \\mathrm{\\mu C/m^2}$, and the gap is filled with a linear dielectric of susceptibility $\\chi_e = ${chi}$. What is the electric field in the dielectric, in kV/m? (${eps0Tex}.)`,
        `电容器两板带自由电荷 $\\pm${sf}\\ \\mathrm{\\mu C/m^2}$，间隙中充满电极化率 $\\chi_e = ${chi}$ 的线性电介质。电介质中的电场是多少（kV/m）？（${eps0Tex}。）`,
      ),
      E,
      "kV/m",
      [
        slip((E * er) / chi, t("$\\varepsilon_r = 1 + \\chi_e$, not $\\chi_e$.", "$\\varepsilon_r = 1 + \\chi_e$，不是 $\\chi_e$。")),
        slip(E * er, t("The dielectric weakens the field: divide by $\\varepsilon_r$.", "电介质使场减弱：要除以 $\\varepsilon_r$。")),
      ],
      t(
        `Gauss's law for $\\vec D$ gives $D = \\sigma_f$; with $\\varepsilon_r = 1 + ${chi} = ${s(er)}$,

$$E = \\frac{\\sigma_f}{\\varepsilon_0\\varepsilon_r} = \\frac{${s(sf * 1e-6)}}{8.85 \\times 10^{-12} \\times ${s(er)}} \\approx ${sq(E * 1000, "V/m")} = ${sq(E, "kV/m")}.$$

**Check.** Without the dielectric the field would be $${s(E * er)}\\ \\mathrm{kV/m}$, $\\varepsilon_r$ times larger. ✓`,
        `$\\vec D$ 的高斯定律给出 $D = \\sigma_f$；$\\varepsilon_r = 1 + ${chi} = ${s(er)}$，

$$E = \\frac{\\sigma_f}{\\varepsilon_0\\varepsilon_r} = \\frac{${s(sf * 1e-6)}}{8.85 \\times 10^{-12} \\times ${s(er)}} \\approx ${sq(E * 1000, "V/m")} = ${sq(E, "kV/m")}.$$

**检验。** 没有电介质时场为 $${s(E * er)}\\ \\mathrm{kV/m}$，大 $\\varepsilon_r$ 倍。✓`,
      ),
    );
  },
};

const refractionFigure = fig(
  `${svgOpen(280, 210)}<rect x="20" y="105" width="240" height="90" stroke="none" fill="currentColor" fill-opacity="0.08"/><line x1="20" y1="105" x2="260" y2="105"/><line x1="140" y1="15" x2="140" y2="195" stroke-dasharray="4 3"/><line x1="92" y1="22" x2="140" y2="105" stroke-width="2"/><line x1="140" y1="105" x2="232" y2="180" stroke-width="2"/><path d="M140 60 A45 45 0 0 0 117.5 66"/><path d="M140 150 A45 45 0 0 0 174.9 133.4"/>${label(127, 52, "θ₁")}${label(160, 162, "θ₂")}${label(240, 95, "ε₁", "end")}${label(240, 125, "ε₂", "end")}</svg>`,
  "A field line crossing the flat boundary between two dielectrics, ε₁ above and ε₂ below, with a dashed normal. Above it makes angle θ₁ with the normal; below, in the material with the larger permittivity, it bends away to a larger angle θ₂.",
  "一条电场线穿过两种电介质的平直界面，上方为 ε₁，下方为 ε₂，虚线为法线。上方它与法线成 θ₁ 角；在下方介电常量较大的材料中，它偏离法线，成更大的角 θ₂。",
);

/** boundaryCases are relative permittivities above and below a boundary and the field's angle in degrees from the normal above it. */
const boundaryCases: readonly (readonly [number, number, number])[] = [
  [1, 4, 20],
  [2, 6, 30],
  [5, 1, 60],
  [1, 2.5, 40],
  [3, 9, 15],
  [80, 1, 70],
  [1, 3, 45],
  [4, 2, 50],
  [2.2, 1, 35],
  [1, 6, 10],
  [6, 2, 65],
  [1.5, 4.5, 25],
];

const boundaryKP: KnowledgePointDef = {
  id: "boundary-conditions-for-d-and-e",
  title: t("Boundary conditions for D and E", "D 与 E 的边界条件"),
  explanation: t(
    `At the boundary between two dielectrics with no free charge on it:

- A flat Gaussian pillbox across the boundary shows that the **normal component of $\\vec D$** is continuous: $\\varepsilon_1E_{1\\perp} = \\varepsilon_2E_{2\\perp}$.
- A thin rectangular loop across it, with $\\oint \\vec E \\cdot \\mathrm{d}\\vec l = 0$, shows that the **tangential component of $\\vec E$** is continuous: $E_{1\\parallel} = E_{2\\parallel}$.

So the field line bends. With $\\theta$ measured from the normal, $\\tan\\theta = \\frac{E_\\parallel}{E_\\perp}$, and

$$\\frac{\\tan\\theta_2}{\\tan\\theta_1} = \\frac{\\varepsilon_2}{\\varepsilon_1}.$$

{{figure 0}}

> **Watch out.** This is not Snell's law: it relates **tangents**, and the line bends **away** from the normal on entering the material of larger permittivity.`,
    `在两种电介质的界面上，若其上没有自由电荷：

- 跨越界面的扁平高斯盒表明，**$\\vec D$ 的法向分量**连续：$\\varepsilon_1E_{1\\perp} = \\varepsilon_2E_{2\\perp}$。
- 跨越界面的细长矩形回路，由 $\\oint \\vec E \\cdot \\mathrm{d}\\vec l = 0$ 表明，**$\\vec E$ 的切向分量**连续：$E_{1\\parallel} = E_{2\\parallel}$。

所以电场线会弯折。$\\theta$ 从法线量起，$\\tan\\theta = \\frac{E_\\parallel}{E_\\perp}$，于是

$$\\frac{\\tan\\theta_2}{\\tan\\theta_1} = \\frac{\\varepsilon_2}{\\varepsilon_1}.$$

{{figure 0}}

> **注意。** 这不是斯涅尔定律：它联系的是**正切**，并且进入介电常量较大的材料时，电场线**偏离**法线。`,
  ),
  figures: [refractionFigure],
  generate(rng) {
    const [e1, e2, th1] = rng.cycle(boundaryCases);
    const rad = Math.PI / 180;
    const th2 = Math.atan((e2 / e1) * Math.tan(th1 * rad)) / rad;
    return ask(
      t(
        `An electric field line crosses the flat boundary from a dielectric with $\\varepsilon_r = ${e1}$ into one with $\\varepsilon_r = ${e2}$, with no free charge on the boundary. It meets the boundary at $${th1}°$ from the normal. At what angle from the normal does it leave?`,
        `一条电场线从 $\\varepsilon_r = ${e1}$ 的电介质穿过平直界面进入 $\\varepsilon_r = ${e2}$ 的电介质，界面上没有自由电荷。它与法线成 $${th1}°$ 角到达界面。它以与法线成多大的角离开？`,
      ),
      th2,
      "°",
      [
        slip(
          Math.atan((e1 / e2) * Math.tan(th1 * rad)) / rad,
          t(
            `$\\tan\\theta_2 = \\frac{\\varepsilon_2}{\\varepsilon_1}\\tan\\theta_1$: the line bends away from the normal in the larger permittivity.`,
            "$\\tan\\theta_2 = \\frac{\\varepsilon_2}{\\varepsilon_1}\\tan\\theta_1$：在介电常量较大处电场线偏离法线。",
          ),
        ),
        ...((e1 / e2) * Math.sin(th1 * rad) <= 1
          ? [
              slip(
                Math.asin((e1 / e2) * Math.sin(th1 * rad)) / rad,
                t(
                  "This is not Snell's law: the tangents, not the sines, are in the ratio of the permittivities.",
                  "这不是斯涅尔定律：成介电常量之比的是正切，不是正弦。",
                ),
              ),
            ]
          : []),
      ],
      t(
        `$E_\\parallel$ is continuous and $\\varepsilon E_\\perp$ is continuous, so

$$\\tan\\theta_2 = \\frac{\\varepsilon_2}{\\varepsilon_1}\\tan\\theta_1 = \\frac{${e2}}{${e1}} \\times \\tan ${th1}° \\approx ${s(Math.tan(th2 * rad))},\\qquad \\theta_2 \\approx ${s(th2)}°.$$

**Check.** ${e2 > e1 ? "The second material has the larger permittivity, so the line bends away from the normal" : "The second material has the smaller permittivity, so the line bends toward the normal"}: $${s(th2)}° ${e2 > e1 ? ">" : "<"} ${th1}°$. ✓`,
        `$E_\\parallel$ 连续，$\\varepsilon E_\\perp$ 连续，所以

$$\\tan\\theta_2 = \\frac{\\varepsilon_2}{\\varepsilon_1}\\tan\\theta_1 = \\frac{${e2}}{${e1}} \\times \\tan ${th1}° \\approx ${s(Math.tan(th2 * rad))},\\qquad \\theta_2 \\approx ${s(th2)}°.$$

**检验。** ${e2 > e1 ? "第二种材料的介电常量较大，所以电场线偏离法线" : "第二种材料的介电常量较小，所以电场线偏向法线"}：$${s(th2)}° ${e2 > e1 ? ">" : "<"} ${th1}°$。✓`,
      ),
    );
  },
};

/** displacementTopic is the topic of the displacement field, linear dielectrics and boundary conditions. */
export const displacementTopic: TopicDef = {
  id: "displacement-field-and-linear-dielectrics",
  title: t("The displacement field and linear dielectrics", "电位移与线性电介质"),
  summary: t(
    "D = ε₀E + P and ∇·D = ρ_f; susceptibility and permittivity; how D and E behave at a boundary.",
    "D = ε₀E + P 与 ∇·D = ρ_f；电极化率与介电常量；D 和 E 在界面处的行为。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["polarization-and-bound-charges"],
  encompasses: [],
  intro: t(
    `In a dielectric we control the free charge but not the bound charge, which depends on the field it helps to make. The displacement field $\\vec D$ is built so that its sources are the free charges alone.

For most materials the polarization is simply proportional to the field. Then a single number, the permittivity, says everything: fields are weakened by $\\varepsilon_r$ and $\\vec D = \\varepsilon_0\\varepsilon_r\\vec E$.

At a boundary between materials, the normal part of $\\vec D$ and the tangential part of $\\vec E$ carry across unchanged, and field lines bend.`,
    `在电介质中，我们能控制自由电荷，却控制不了束缚电荷，后者取决于它参与产生的场。电位移 $\\vec D$ 就是为此构造的：它的源只有自由电荷。

对大多数材料，极化强度简单地正比于场。这时一个数，即介电常量，就说明了一切：场减弱为 $\\frac{1}{\\varepsilon_r}$，$\\vec D = \\varepsilon_0\\varepsilon_r\\vec E$。

在两种材料的界面上，$\\vec D$ 的法向部分和 $\\vec E$ 的切向部分保持不变，电场线会弯折。`,
  ),
  knowledgePoints: [displacementKP, linearKP, boundaryKP],
};

// The Lorentz force and current density

/** selectorCases are crossed fields E in kV/m and B in mT, and a particle speed in km/s (0 to ask the speed that passes straight), with a charge in units of e. */
const selectorCases: readonly (readonly [number, number, number, number])[] = [
  [20, 50, 0, 1],
  [10, 100, 200, 1],
  [150, 300, 0, 1],
  [40, 20, 1000, 2],
  [5, 2, 0, 1],
  [60, 120, 300, 1],
  [300, 600, 0, 2],
  [8, 40, 100, 1],
  [90, 15, 0, 1],
  [25, 250, 50, 1],
  [12, 30, 0, 1],
  [200, 100, 3000, 1],
];

const selectorKP: KnowledgePointDef = {
  id: "crossed-electric-and-magnetic-fields",
  title: t("Crossed electric and magnetic fields", "正交的电场与磁场"),
  explanation: t(
    `The force on a charge $q$ moving with velocity $\\vec v$ is the **Lorentz force**

$$\\vec F = q\\left(\\vec E + \\vec v \\times \\vec B\\right).$$

Suppose $\\vec E$ and $\\vec B$ are perpendicular and the charge moves perpendicular to both, in the direction where the two forces oppose. The electric force is $qE$ and the magnetic force $qvB$, so the net force is

$$F = q\\,|E - vB|.$$

It vanishes at one speed, $v = \\frac{E}{B}$: those particles pass straight through, whatever their charge or mass. This is a **velocity selector**.

> **Watch out.** $v = \\frac{E}{B}$, not $\\frac{B}{E}$: check the units, $\\frac{\\mathrm{V/m}}{\\mathrm{T}} = \\mathrm{m/s}$. The magnetic force grows with speed; the electric force does not.`,
    `以速度 $\\vec v$ 运动的电荷 $q$ 所受的力是**洛伦兹力**

$$\\vec F = q\\left(\\vec E + \\vec v \\times \\vec B\\right).$$

设 $\\vec E$ 与 $\\vec B$ 互相垂直，电荷垂直于两者运动，方向使两个力相反。电场力为 $qE$，磁场力为 $qvB$，所以合力为

$$F = q\\,|E - vB|.$$

在某一速率 $v = \\frac{E}{B}$ 时合力为零：这样的粒子直线通过，与电荷和质量无关。这就是**速度选择器**。

> **注意。** $v = \\frac{E}{B}$，不是 $\\frac{B}{E}$：检查单位，$\\frac{\\mathrm{V/m}}{\\mathrm{T}} = \\mathrm{m/s}$。磁场力随速率增大，电场力则不变。`,
  ),
  generate(rng) {
    const [Ek, Bm, vk, z] = rng.cycle(selectorCases);
    const E = Ek * 1000;
    const B = Bm / 1000;
    if (vk === 0) {
      const v = E / B / 1000;
      return ask(
        t(
          `In a velocity selector the electric field is $${Ek}\\ \\mathrm{kV/m}$ and the magnetic field $${Bm}\\ \\mathrm{mT}$, perpendicular to each other. At what speed do ions pass straight through, in km/s?`,
          `速度选择器中电场为 $${Ek}\\ \\mathrm{kV/m}$，磁场为 $${Bm}\\ \\mathrm{mT}$，两者互相垂直。离子以多大速率可以直线通过（km/s）？`,
        ),
        v,
        "km/s",
        [
          slip(
            B / E / 1000,
            t(
              "$v = \\frac{E}{B}$: the units $\\frac{\\mathrm{V/m}}{\\mathrm{T}}$ give m/s.",
              "$v = \\frac{E}{B}$：单位 $\\frac{\\mathrm{V/m}}{\\mathrm{T}}$ 给出 m/s。",
            ),
          ),
          slip(Ek / Bm, t("Convert kV/m to V/m and mT to T first.", "先把 kV/m 化为 V/m，把 mT 化为 T。")),
        ],
        t(
          `Straight through means the forces balance, $qE = qvB$:

$$v = \\frac{E}{B} = \\frac{${s(E)}}{${s(B)}} = ${sq(v * 1000, "m/s")} = ${sq(v, "km/s")}.$$

**Check.** The charge cancels, so every ion with this speed passes, whatever its charge or mass. ✓`,
          `直线通过意味着两力平衡，$qE = qvB$：

$$v = \\frac{E}{B} = \\frac{${s(E)}}{${s(B)}} = ${sq(v * 1000, "m/s")} = ${sq(v, "km/s")}.$$

**检验。** 电荷消去了，所以凡是这个速率的离子都能通过，与电荷和质量无关。✓`,
        ),
      );
    }
    const v = vk * 1000;
    const q = z * 1.6e-19;
    const F = q * Math.abs(E - v * B);
    return ask(
      t(
        `An ion of charge $${z === 1 ? "" : z}e$ moves at $${vk}\\ \\mathrm{km/s}$ through perpendicular fields $E = ${Ek}\\ \\mathrm{kV/m}$ and $B = ${Bm}\\ \\mathrm{mT}$, with its velocity perpendicular to both and the electric and magnetic forces opposite. What is the size of the net force on it? ($e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$.)`,
        `电荷为 $${z === 1 ? "" : z}e$ 的离子以 $${vk}\\ \\mathrm{km/s}$ 穿过互相垂直的场 $E = ${Ek}\\ \\mathrm{kV/m}$、$B = ${Bm}\\ \\mathrm{mT}$，速度与两者都垂直，电场力与磁场力方向相反。它所受合力的大小是多少？（$e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$。）`,
      ),
      F,
      "N",
      [
        slip(q * (E + v * B), t("The two forces are opposite: subtract them.", "两个力方向相反：要相减。")),
        slip(q * E, t("Include the magnetic force $qvB$ too.", "还要考虑磁场力 $qvB$。")),
      ],
      t(
        `The electric force is $qE = ${s(q)} \\times ${s(E)} = ${s(q * E)}\\ \\mathrm{N}$ and the magnetic force $qvB = ${s(q)} \\times ${s(v)} \\times ${s(B)} = ${s(q * v * B)}\\ \\mathrm{N}$. They oppose, so

$$F = q\\,|E - vB| \\approx ${sq(F, "N")}.$$

**Check.** The balancing speed is $\\frac{E}{B} = ${s(E / B / 1000)}\\ \\mathrm{km/s}$; the ion is ${v > E / B ? "faster, so the magnetic force wins" : "slower, so the electric force wins"}. ✓`,
        `电场力 $qE = ${s(q)} \\times ${s(E)} = ${s(q * E)}\\ \\mathrm{N}$，磁场力 $qvB = ${s(q)} \\times ${s(v)} \\times ${s(B)} = ${s(q * v * B)}\\ \\mathrm{N}$。两者相反，所以

$$F = q\\,|E - vB| \\approx ${sq(F, "N")}.$$

**检验。** 平衡速率为 $\\frac{E}{B} = ${s(E / B / 1000)}\\ \\mathrm{km/s}$；该离子${v > E / B ? "更快，所以磁场力占上风" : "更慢，所以电场力占上风"}。✓`,
      ),
    );
  },
};

/** currentDensityCases are a current in A through a copper wire of diameter d in mm, asking the current density or the drift speed. */
const currentDensityCases: readonly (readonly [number, number, "J" | "drift"])[] = [
  [2, 1, "J"],
  [10, 2, "drift"],
  [0.5, 0.5, "J"],
  [5, 1.5, "drift"],
  [20, 4, "J"],
  [1, 0.8, "drift"],
  [15, 2.5, "J"],
  [3, 1, "drift"],
  [0.2, 0.3, "J"],
  [30, 5, "drift"],
  [8, 1.2, "J"],
  [0.1, 0.2, "drift"],
];

const currentDensityKP: KnowledgePointDef = {
  id: "current-density",
  title: t("Current density", "电流密度"),
  explanation: t(
    `The **current density** $\\vec J$ is the current per unit area perpendicular to the flow, in $\\mathrm{A/m^2}$. For carriers of charge $q$, number density $n$ and drift velocity $\\vec v_d$,

$$\\vec J = nq\\vec v_d,\\qquad I = \\int \\vec J \\cdot \\mathrm{d}\\vec A.$$

In a uniform wire of cross-section $A$, $J = \\frac{I}{A}$. In copper, with $n = 8.5 \\times 10^{28}$ free electrons per cubic metre, a few amperes through a millimetre wire give a drift speed of only a fraction of a millimetre per second.

The force on a current then follows from the Lorentz force on each carrier: per unit volume, $\\vec f = \\vec J \\times \\vec B$.

> **Watch out.** Use the radius, half the diameter, in $A = \\pi r^2$. Drift speeds are tiny; the signal travels fast because the field is set up at nearly the speed of light.`,
    `**电流密度** $\\vec J$ 是垂直于流动方向的单位面积上的电流，单位 $\\mathrm{A/m^2}$。若载流子电荷为 $q$、数密度为 $n$、漂移速度为 $\\vec v_d$，则

$$\\vec J = nq\\vec v_d,\\qquad I = \\int \\vec J \\cdot \\mathrm{d}\\vec A.$$

在截面积为 $A$ 的均匀导线中，$J = \\frac{I}{A}$。铜中每立方米有 $n = 8.5 \\times 10^{28}$ 个自由电子，几安培的电流通过一毫米粗的导线，漂移速率只有每秒零点几毫米。

电流所受的力来自每个载流子所受的洛伦兹力：单位体积上 $\\vec f = \\vec J \\times \\vec B$。

> **注意。** $A = \\pi r^2$ 中要用半径，即直径的一半。漂移速率很小；信号传得快，是因为场以接近光速建立起来。`,
  ),
  generate(rng) {
    const [I, dMm, what] = rng.cycle(currentDensityCases);
    const r = dMm / 2000;
    const A = Math.PI * r * r;
    const J = I / A;
    if (what === "J") {
      return ask(
        t(
          `A current of $${I}\\ \\mathrm{A}$ flows through a wire $${dMm}\\ \\mathrm{mm}$ in diameter. What is the current density, in A/mm²?`,
          `$${I}\\ \\mathrm{A}$ 的电流通过直径 $${dMm}\\ \\mathrm{mm}$ 的导线。电流密度是多少（A/mm²）？`,
        ),
        J / 1e6,
        "A/mm^2",
        [slip(J / 4e6, t("Use the radius, half the diameter, in $\\pi r^2$.", "$\\pi r^2$ 中要用半径，即直径的一半。"))],
        t(
          `The cross-section is $A = \\pi r^2 = \\pi \\times (${dMm / 2}\\ \\mathrm{mm})^2 \\approx ${s(A * 1e6)}\\ \\mathrm{mm^2}$, so

$$J = \\frac{I}{A} = \\frac{${I}}{${s(A * 1e6)}} \\approx ${sq(J / 1e6, "A/mm^2")}.$$

**Check.** That is $${s(J)}\\ \\mathrm{A/m^2}$; household wiring is rated at a few A/mm². ✓`,
          `截面积 $A = \\pi r^2 = \\pi \\times (${dMm / 2}\\ \\mathrm{mm})^2 \\approx ${s(A * 1e6)}\\ \\mathrm{mm^2}$，所以

$$J = \\frac{I}{A} = \\frac{${I}}{${s(A * 1e6)}} \\approx ${sq(J / 1e6, "A/mm^2")}.$$

**检验。** 即 $${s(J)}\\ \\mathrm{A/m^2}$；家用电线的额定值是每平方毫米几安培。✓`,
        ),
      );
    }
    const n = 8.5e28;
    const v = J / (n * 1.6e-19);
    return ask(
      t(
        `A current of $${I}\\ \\mathrm{A}$ flows through a copper wire $${dMm}\\ \\mathrm{mm}$ in diameter. Copper has $8.5 \\times 10^{28}$ free electrons per cubic metre. What is their drift speed, in mm/s? ($e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$.)`,
        `$${I}\\ \\mathrm{A}$ 的电流通过直径 $${dMm}\\ \\mathrm{mm}$ 的铜导线。铜每立方米有 $8.5 \\times 10^{28}$ 个自由电子。它们的漂移速率是多少（mm/s）？（$e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$。）`,
      ),
      v * 1000,
      "mm/s",
      [
        slip((v * 1000) / 4, t("Use the radius, half the diameter, in $\\pi r^2$.", "$\\pi r^2$ 中要用半径，即直径的一半。")),
        slip(v * 1000 * 1e6, t("Convert the area from mm² to m².", "要把面积从 mm² 化为 m²。")),
      ],
      t(
        `$J = \\frac{I}{\\pi r^2} = \\frac{${I}}{\\pi \\times (${s(r)})^2} \\approx ${s(J)}\\ \\mathrm{A/m^2}$. From $J = nev_d$:

$$v_d = \\frac{J}{ne} = \\frac{${s(J)}}{8.5 \\times 10^{28} \\times 1.6 \\times 10^{-19}} \\approx ${sq(v, "m/s")} = ${sq(v * 1000, "mm/s")}.$$

**Check.** A snail's pace: the electrons take minutes to cross a metre of wire, yet a lamp lights at once. ✓`,
        `$J = \\frac{I}{\\pi r^2} = \\frac{${I}}{\\pi \\times (${s(r)})^2} \\approx ${s(J)}\\ \\mathrm{A/m^2}$。由 $J = nev_d$：

$$v_d = \\frac{J}{ne} = \\frac{${s(J)}}{8.5 \\times 10^{28} \\times 1.6 \\times 10^{-19}} \\approx ${sq(v, "m/s")} = ${sq(v * 1000, "mm/s")}.$$

**检验。** 像蜗牛一样慢：电子要几分钟才能走过一米导线，灯却立即亮了。✓`,
      ),
    );
  },
};

/** continuityCases are current densities: J = (a x, b y, c z), J = c r⃗, or J = c x² x̂ at a point x in m, with coefficients in A/m³ or A/m⁴. */
const continuityCases: readonly (
  | { readonly kind: "linear"; readonly a: number; readonly b: number; readonly c: number }
  | { readonly kind: "radial"; readonly c: number }
  | { readonly kind: "square"; readonly c: number; readonly x: number }
)[] = [
  { kind: "linear", a: 2, b: 3, c: -1 },
  { kind: "radial", c: 4 },
  { kind: "square", c: 5, x: 2 },
  { kind: "linear", a: -4, b: 1, c: 1 },
  { kind: "radial", c: -2 },
  { kind: "square", c: -3, x: 0.5 },
  { kind: "linear", a: 10, b: 0, c: 5 },
  { kind: "radial", c: 0.5 },
  { kind: "square", c: 8, x: 1.5 },
  { kind: "linear", a: 6, b: -2, c: 4 },
  { kind: "radial", c: 12 },
  { kind: "square", c: 2, x: 3 },
];

const continuityKP: KnowledgePointDef = {
  id: "the-continuity-equation",
  title: t("The continuity equation", "连续性方程"),
  explanation: t(
    `Charge is conserved: the current flowing out of a closed surface equals the rate at which the charge inside falls, $\\oint \\vec J \\cdot \\mathrm{d}\\vec A = -\\frac{\\mathrm{d}Q_{\\text{enc}}}{\\mathrm{d}t}$. By the divergence theorem, at every point,

$$\\nabla \\cdot \\vec J = -\\frac{\\partial \\rho}{\\partial t}.$$

This is the **continuity equation**. Where current spreads out, charge is draining away; where it converges, charge piles up. In a steady current nothing piles up anywhere, so $\\nabla \\cdot \\vec J = 0$: what flows in flows out.

For $\\vec J = (2x, 3y, -z)\\ \\mathrm{A/m^2}$, $\\nabla \\cdot \\vec J = 4\\ \\mathrm{A/m^3}$, so the charge density falls at $4\\ \\mathrm{C/(m^3 \\cdot s)}$.

> **Watch out.** The minus sign: positive divergence means charge is **decreasing**. Units: $\\mathrm{A/m^3} = \\mathrm{C/(m^3 \\cdot s)}$.`,
    `电荷守恒：流出闭合曲面的电流等于内部电荷减少的速率，$\\oint \\vec J \\cdot \\mathrm{d}\\vec A = -\\frac{\\mathrm{d}Q_{\\text{enc}}}{\\mathrm{d}t}$。由散度定理，在每一点

$$\\nabla \\cdot \\vec J = -\\frac{\\partial \\rho}{\\partial t}.$$

这就是**连续性方程**。电流向外发散的地方，电荷在流失；电流汇聚的地方，电荷在堆积。稳恒电流中没有任何地方堆积电荷，所以 $\\nabla \\cdot \\vec J = 0$：流进多少就流出多少。

对 $\\vec J = (2x, 3y, -z)\\ \\mathrm{A/m^2}$，$\\nabla \\cdot \\vec J = 4\\ \\mathrm{A/m^3}$，所以电荷密度以 $4\\ \\mathrm{C/(m^3 \\cdot s)}$ 的速率减小。

> **注意。** 注意负号：散度为正意味着电荷在**减少**。单位：$\\mathrm{A/m^3} = \\mathrm{C/(m^3 \\cdot s)}$。`,
  ),
  generate(rng) {
    const f = rng.cycle(continuityCases);
    const div = f.kind === "linear" ? f.a + f.b + f.c : f.kind === "radial" ? 3 * f.c : 2 * f.c * f.x;
    const field =
      f.kind === "linear"
        ? vec(mono(f.a, "x", 1), mono(f.b, "y", 1), mono(f.c, "z", 1))
        : f.kind === "radial"
          ? `${f.c}\\,\\vec r`
          : `${f.c}\\,x^2\\,\\hat x`;
    const at = f.kind === "square" ? t(` at $x = ${f.x}\\ \\mathrm{m}$`, `在 $x = ${f.x}\\ \\mathrm{m}$ 处`) : t("", "");
    const work =
      f.kind === "linear" ? `${f.a} + ${f.b} + ${f.c}` : f.kind === "radial" ? `3 \\times ${f.c}` : `2 \\times ${f.c} \\times ${f.x}`;
    return ask(
      t(
        `The current density in a region is $\\vec J = ${field}\\ \\mathrm{A/m^2}$, with coordinates in metres. At what rate is the charge density changing${at.en}, in A/m³?`,
        `某区域的电流密度为 $\\vec J = ${field}\\ \\mathrm{A/m^2}$，坐标以米为单位。${at["zh-CN"]}电荷密度的变化率是多少（A/m³）？`,
      ),
      -div,
      "A/m^3",
      [
        slip(
          div,
          t(
            "$\\frac{\\partial \\rho}{\\partial t} = -\\nabla \\cdot \\vec J$: current spreading out drains charge.",
            "$\\frac{\\partial \\rho}{\\partial t} = -\\nabla \\cdot \\vec J$：向外发散的电流使电荷流失。",
          ),
        ),
        ...(f.kind === "radial" ? [slip(-f.c, t("$\\nabla \\cdot \\vec r = 3$.", "$\\nabla \\cdot \\vec r = 3$。"))] : []),
        ...(f.kind === "square"
          ? [
              slip(
                -f.c * f.x * f.x,
                t(
                  "Use the divergence, $\\frac{\\partial J_x}{\\partial x}$, not $J_x$.",
                  "要用散度 $\\frac{\\partial J_x}{\\partial x}$，不是 $J_x$。",
                ),
              ),
            ]
          : []),
      ],
      t(
        `$\\nabla \\cdot \\vec J = ${work} = ${div}\\ \\mathrm{A/m^3}$. By the continuity equation,

$$\\frac{\\partial \\rho}{\\partial t} = -\\nabla \\cdot \\vec J = ${sq(-div, "A/m^3")}.$$

**Check.** ${div > 0 ? "The current spreads out, so charge drains away and $\\rho$ falls." : "The current converges, so charge piles up and $\\rho$ rises."} ✓`,
        `$\\nabla \\cdot \\vec J = ${work} = ${div}\\ \\mathrm{A/m^3}$。由连续性方程，

$$\\frac{\\partial \\rho}{\\partial t} = -\\nabla \\cdot \\vec J = ${sq(-div, "A/m^3")}.$$

**检验。** ${div > 0 ? "电流向外发散，电荷流失，$\\rho$ 减小。" : "电流汇聚，电荷堆积，$\\rho$ 增大。"}✓`,
      ),
    );
  },
};

/** lorentzCurrent is the topic of the Lorentz force law, current density and the continuity equation. */
export const lorentzCurrent: TopicDef = {
  id: "lorentz-force-and-current-density",
  title: t("The Lorentz force and current density", "洛伦兹力与电流密度"),
  summary: t(
    "F = q(E + v×B) in crossed fields, current density J = nqv, and charge conservation ∇·J = −∂ρ/∂t.",
    "正交场中的 F = q(E + v×B)、电流密度 J = nqv，以及电荷守恒 ∇·J = −∂ρ/∂t。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["lorentz-force", "vector-calculus-for-fields"],
  encompasses: [],
  intro: t(
    `Magnetostatics begins with what a magnetic field does: it pushes on moving charges, sideways to their motion. Together with the electric force this is the Lorentz force law, which defines both fields.

Moving charges make currents. To describe currents that spread through a volume, not only along wires, we use the current density $\\vec J$, the current per unit area.

Charge is never created or destroyed. Written with $\\vec J$, this becomes the continuity equation, which every set of field equations must respect.`,
    `静磁学从磁场的作用开始：它推动运动的电荷，方向垂直于运动。与电场力合起来就是洛伦兹力定律，它定义了这两种场。

运动的电荷形成电流。为了描述在体积中流动、而不只沿导线流动的电流，我们使用电流密度 $\\vec J$，即单位面积上的电流。

电荷既不会产生也不会消灭。用 $\\vec J$ 写出来就是连续性方程，任何场方程组都必须遵守它。`,
  ),
  knowledgePoints: [selectorKP, currentDensityKP, continuityKP],
};

// Ampère's law in differential form

/** curlBCases are fields B in mT: rigid swirl a(−y, x, 0), a s φ̂ around an axis, or a x² ŷ at a point x in m. */
const curlBCases: readonly (
  | { readonly kind: "swirl" | "axial"; readonly a: number }
  | { readonly kind: "square"; readonly a: number; readonly x: number }
)[] = [
  { kind: "swirl", a: 2 },
  { kind: "axial", a: 5 },
  { kind: "square", a: 3, x: 0.5 },
  { kind: "swirl", a: 0.5 },
  { kind: "axial", a: 12 },
  { kind: "square", a: 10, x: 0.2 },
  { kind: "swirl", a: 8 },
  { kind: "axial", a: 0.8 },
  { kind: "square", a: 1.5, x: 2 },
  { kind: "swirl", a: 20 },
  { kind: "axial", a: 3 },
  { kind: "square", a: 6, x: 1 },
];

const curlBKP: KnowledgePointDef = {
  id: "current-density-from-the-curl-of-b",
  title: t("Current density from the curl of B", "由 B 的旋度求电流密度"),
  explanation: t(
    `Apply Stokes's theorem to Ampère's law, $\\oint \\vec B \\cdot \\mathrm{d}\\vec l = \\mu_0 I_{\\text{enc}}$, round any small loop:

$$\\nabla \\times \\vec B = \\mu_0\\vec J.$$

With the Biot–Savart law one can also show $\\nabla \\cdot \\vec B = 0$: there are no magnetic charges, and field lines never begin or end. These two equations are magnetostatics at a point, just as $\\nabla \\cdot \\vec E = \\frac{\\rho}{\\varepsilon_0}$ and $\\nabla \\times \\vec E = 0$ are electrostatics.

Read backwards, $\\vec J = \\frac{1}{\\mu_0}\\nabla \\times \\vec B$ finds the current from the field. For $B_\\varphi = as$ around an axis, the cylindrical curl is $\\frac{1}{s}\\frac{\\mathrm{d}}{\\mathrm{d}s}(sB_\\varphi) = 2a$, the same as for $\\vec B = a(-y, x, 0)$.

> **Watch out.** A rigid swirl of strength $a$ has curl $2a$, not $a$; and the current flows along the curl, perpendicular to the plane in which $\\vec B$ circulates.`,
    `把斯托克斯定理用于安培定律 $\\oint \\vec B \\cdot \\mathrm{d}\\vec l = \\mu_0 I_{\\text{enc}}$，对任意小回路：

$$\\nabla \\times \\vec B = \\mu_0\\vec J.$$

由毕奥–萨伐尔定律还可以证明 $\\nabla \\cdot \\vec B = 0$：不存在磁荷，磁感线既无起点也无终点。这两个方程就是一点处的静磁学，正如 $\\nabla \\cdot \\vec E = \\frac{\\rho}{\\varepsilon_0}$ 和 $\\nabla \\times \\vec E = 0$ 是静电学。

反过来读，$\\vec J = \\frac{1}{\\mu_0}\\nabla \\times \\vec B$ 由场求出电流。对绕轴的 $B_\\varphi = as$，柱坐标中的旋度为 $\\frac{1}{s}\\frac{\\mathrm{d}}{\\mathrm{d}s}(sB_\\varphi) = 2a$，与 $\\vec B = a(-y, x, 0)$ 相同。

> **注意。** 强度为 $a$ 的刚性旋转场，旋度是 $2a$ 而不是 $a$；电流沿旋度方向，垂直于 $\\vec B$ 环绕的平面。`,
  ),
  generate(rng) {
    const f = rng.cycle(curlBCases);
    const curl = f.kind === "square" ? 2 * f.a * f.x : 2 * f.a;
    const xs = f.kind === "square" ? f.x : 0;
    const J = (curl * 1e-3) / mu0;
    const field =
      f.kind === "swirl" ? `${f.a}\\,(-y,\\ x,\\ 0)` : f.kind === "axial" ? `${f.a}\\,s\\,\\hat\\varphi` : `${f.a}\\,x^2\\,\\hat y`;
    const where = f.kind === "square" ? t(` at $x = ${f.x}\\ \\mathrm{m}$`, `在 $x = ${f.x}\\ \\mathrm{m}$ 处`) : t("", "");
    return ask(
      t(
        `In a region the magnetic field is $\\vec B = ${field}\\ \\mathrm{mT}$, with ${f.kind === "axial" ? "$s$ the distance from the $z$ axis" : "coordinates"} in metres. What is the current density${where.en}, in A/m²? (${mu0Tex}.)`,
        `某区域磁场为 $\\vec B = ${field}\\ \\mathrm{mT}$，${f.kind === "axial" ? "$s$ 为到 $z$ 轴的距离" : "坐标"}以米为单位。${where["zh-CN"]}电流密度是多少（A/m²）？（${mu0Tex}。）`,
      ),
      J,
      "A/m^2",
      [
        ...(f.kind === "square"
          ? [
              slip(
                (f.a * f.x * f.x * 1e-3) / mu0,
                t(
                  "Use the curl, $\\frac{\\partial B_y}{\\partial x}$, not $B_y$.",
                  "要用旋度 $\\frac{\\partial B_y}{\\partial x}$，不是 $B_y$。",
                ),
              ),
            ]
          : [
              slip(
                J / 2,
                t("The swirl has curl $2a$: both terms of the curl contribute.", "这种旋转场的旋度是 $2a$：旋度的两项都有贡献。"),
              ),
            ]),
        slip(
          curl * 1e-3 * mu0,
          t(
            "$J = \\frac{1}{\\mu_0}\\nabla \\times \\vec B$: divide by $\\mu_0$.",
            "$J = \\frac{1}{\\mu_0}\\nabla \\times \\vec B$：要除以 $\\mu_0$。",
          ),
        ),
        slip(J * 1000, t("Convert mT to T.", "要把 mT 化为 T。")),
      ],
      t(
        `${f.kind === "swirl" ? `$(\\nabla \\times \\vec B)_z = \\frac{\\partial B_y}{\\partial x} - \\frac{\\partial B_x}{\\partial y} = ${f.a} + ${f.a} = ${curl}\\ \\mathrm{mT/m}$.` : f.kind === "axial" ? `$(\\nabla \\times \\vec B)_z = \\frac{1}{s}\\frac{\\mathrm{d}}{\\mathrm{d}s}(s \\cdot ${f.a}s) = ${curl}\\ \\mathrm{mT/m}$.` : `$(\\nabla \\times \\vec B)_z = \\frac{\\partial B_y}{\\partial x} = 2 \\times ${f.a} \\times ${xs} = ${s(curl)}\\ \\mathrm{mT/m}$.`} Then

$$J = \\frac{1}{\\mu_0}(\\nabla \\times \\vec B)_z = \\frac{${s(curl * 1e-3)}}{4\\pi \\times 10^{-7}} \\approx ${sq(J, "A/m^2")},$$

along $\\hat z$.

**Check.** $\\nabla \\cdot \\vec B = 0$ for this field, as every magnetic field must have. ✓`,
        `${f.kind === "swirl" ? `$(\\nabla \\times \\vec B)_z = \\frac{\\partial B_y}{\\partial x} - \\frac{\\partial B_x}{\\partial y} = ${f.a} + ${f.a} = ${curl}\\ \\mathrm{mT/m}$。` : f.kind === "axial" ? `$(\\nabla \\times \\vec B)_z = \\frac{1}{s}\\frac{\\mathrm{d}}{\\mathrm{d}s}(s \\cdot ${f.a}s) = ${curl}\\ \\mathrm{mT/m}$。` : `$(\\nabla \\times \\vec B)_z = \\frac{\\partial B_y}{\\partial x} = 2 \\times ${f.a} \\times ${xs} = ${s(curl)}\\ \\mathrm{mT/m}$。`}于是

$$J = \\frac{1}{\\mu_0}(\\nabla \\times \\vec B)_z = \\frac{${s(curl * 1e-3)}}{4\\pi \\times 10^{-7}} \\approx ${sq(J, "A/m^2")},$$

沿 $\\hat z$ 方向。

**检验。** 这个场的 $\\nabla \\cdot \\vec B = 0$，所有磁场都必须如此。✓`,
      ),
    );
  },
};

const wireFigure = fig(
  graph({ xMax: 3, xStep: 0.5, yMin: 0, yMax: 1.2, yStep: 0.25, xName: "s/R", yName: "B/B(R)", xLabelEvery: 2, yLabelEvery: 2 }, [
    {
      kind: "line",
      points: [
        [0, 0],
        [1, 1],
      ],
      accent: true,
    },
    { kind: "line", points: curve((x) => 1 / x, 1, 3), accent: true },
    { kind: "guide", at: [1, 1] },
  ]),
  "The magnetic field of a thick wire with uniform current against distance from its axis in units of its radius R: a straight line from zero on the axis to a peak at s = R, then falling as 1/s outside.",
  "电流均匀的粗导线的磁场随到轴距离（以导线半径 R 为单位）的变化：从轴上的零沿直线上升到 s = R 处的最大值，导线外按 1/s 下降。",
);

/** wireCases are a current in A along a wire of radius R in mm, and a distance s in mm from its axis. */
const wireCases: readonly (readonly [number, number, number])[] = [
  [10, 2, 1],
  [50, 5, 10],
  [20, 4, 3],
  [5, 1, 0.5],
  [100, 10, 25],
  [30, 3, 2],
  [8, 2, 6],
  [200, 20, 5],
  [15, 5, 4],
  [60, 6, 9],
  [2, 0.5, 0.2],
  [40, 8, 16],
];

const thickWireKP: KnowledgePointDef = {
  id: "field-inside-a-thick-wire",
  title: t("The field inside a thick wire", "粗导线内部的磁场"),
  explanation: t(
    `A long straight wire of radius $R$ carries a current $I$ spread uniformly over its cross-section, $J = \\frac{I}{\\pi R^2}$. By symmetry $\\vec B$ circles the axis. Ampère's law round a circle of radius $s$ encloses current $I\\frac{s^2}{R^2}$ inside the wire, so

$$B = \\frac{\\mu_0 I s}{2\\pi R^2}\\quad (s \\le R),\\qquad B = \\frac{\\mu_0 I}{2\\pi s}\\quad (s \\ge R).$$

In differential form, $\\frac{1}{s}\\frac{\\mathrm{d}}{\\mathrm{d}s}(sB) = \\mu_0 J$ gives the same inside, and zero curl outside.

{{figure 0}}

> **Watch out.** Inside, only the current within radius $s$ counts: $B$ grows linearly from zero on the axis. The largest field is at the surface.`,
    `一根半径为 $R$ 的长直导线，电流 $I$ 均匀分布在截面上，$J = \\frac{I}{\\pi R^2}$。由对称性 $\\vec B$ 绕轴环绕。沿半径 $s$ 的圆用安培定律，导线内包围的电流为 $I\\frac{s^2}{R^2}$，所以

$$B = \\frac{\\mu_0 I s}{2\\pi R^2}\\quad (s \\le R),\\qquad B = \\frac{\\mu_0 I}{2\\pi s}\\quad (s \\ge R).$$

用微分形式，$\\frac{1}{s}\\frac{\\mathrm{d}}{\\mathrm{d}s}(sB) = \\mu_0 J$ 在内部给出同样结果，外部旋度为零。

{{figure 0}}

> **注意。** 在内部，只有半径 $s$ 以内的电流起作用：$B$ 从轴上的零线性增大。最大的场在表面。`,
  ),
  figures: [wireFigure],
  generate(rng) {
    const [I, Rmm, smm] = rng.cycle(wireCases);
    const R = Rmm / 1000;
    const sm = smm / 1000;
    const inside = smm < Rmm;
    const B = inside ? (mu0 * I * sm) / (2 * Math.PI * R * R) : (mu0 * I) / (2 * Math.PI * sm);
    return ask(
      t(
        `A long straight wire of radius $${Rmm}\\ \\mathrm{mm}$ carries $${I}\\ \\mathrm{A}$, spread uniformly over its cross-section. What is the magnetic field $${smm}\\ \\mathrm{mm}$ from its axis, in mT? (${mu0Tex}.)`,
        `一根半径 $${Rmm}\\ \\mathrm{mm}$ 的长直导线通有 $${I}\\ \\mathrm{A}$ 电流，均匀分布在截面上。距其轴 $${smm}\\ \\mathrm{mm}$ 处的磁场是多少（mT）？（${mu0Tex}。）`,
      ),
      B * 1000,
      "mT",
      inside
        ? [
            slip(
              ((mu0 * I) / (2 * Math.PI * sm)) * 1000,
              t("Inside the wire only the current within radius $s$ is enclosed.", "在导线内部，只包围了半径 $s$ 以内的电流。"),
            ),
            slip(
              ((mu0 * I) / (2 * Math.PI * R)) * 1000,
              t("That is the field at the surface; inside it is smaller by $\\frac{s}{R}$.", "那是表面处的场；内部要乘以 $\\frac{s}{R}$。"),
            ),
          ]
        : [
            slip(
              ((mu0 * I * sm) / (2 * Math.PI * R * R)) * 1000,
              t(
                "Outside the wire all the current is enclosed: $B = \\frac{\\mu_0 I}{2\\pi s}$.",
                "在导线外，全部电流都被包围：$B = \\frac{\\mu_0 I}{2\\pi s}$。",
              ),
            ),
            slip(((mu0 * I) / (2 * Math.PI * R)) * 1000, t("Use the distance $s$, not the wire's radius.", "要用距离 $s$，不是导线半径。")),
          ],
      t(
        `The point is ${inside ? "inside" : "outside"} the wire, so the enclosed current is ${inside ? `$I\\frac{s^2}{R^2}$` : "all of $I$"}:

$$B = ${inside ? "\\frac{\\mu_0 I s}{2\\pi R^2}" : "\\frac{\\mu_0 I}{2\\pi s}"} = \\frac{4\\pi \\times 10^{-7} \\times ${I}${inside ? ` \\times ${s(sm)}` : ""}}{2\\pi \\times ${inside ? `(${s(R)})^2` : s(sm)}} \\approx ${sq(B * 1000, "mT")}.$$

**Check.** The answer is at most the surface field $\\frac{\\mu_0 I}{2\\pi R} \\approx ${sq(((mu0 * I) / (2 * Math.PI * R)) * 1000, "mT")}$. ✓`,
        `该点在导线${inside ? "内" : "外"}，包围的电流为${inside ? ` $I\\frac{s^2}{R^2}$` : "全部 $I$"}：

$$B = ${inside ? "\\frac{\\mu_0 I s}{2\\pi R^2}" : "\\frac{\\mu_0 I}{2\\pi s}"} = \\frac{4\\pi \\times 10^{-7} \\times ${I}${inside ? ` \\times ${s(sm)}` : ""}}{2\\pi \\times ${inside ? `(${s(R)})^2` : s(sm)}} \\approx ${sq(B * 1000, "mT")}.$$

**检验。** 结果不超过表面处的场 $\\frac{\\mu_0 I}{2\\pi R} \\approx ${sq(((mu0 * I) / (2 * Math.PI * R)) * 1000, "mT")}$。✓`,
      ),
    );
  },
};

/** sheetCases are a surface current K in A/m for one sheet or two opposite sheets, or a current density J in kA/m² in a slab at a distance x in cm from its middle plane. */
const sheetCases: readonly (
  | { readonly kind: "sheet" | "pair"; readonly K: number }
  | { readonly kind: "slab"; readonly J: number; readonly x: number }
)[] = [
  { kind: "sheet", K: 100 },
  { kind: "pair", K: 50 },
  { kind: "slab", J: 10, x: 1 },
  { kind: "sheet", K: 500 },
  { kind: "pair", K: 200 },
  { kind: "slab", J: 4, x: 2.5 },
  { kind: "sheet", K: 20 },
  { kind: "pair", K: 1000 },
  { kind: "slab", J: 50, x: 0.4 },
  { kind: "sheet", K: 2500 },
  { kind: "pair", K: 80 },
  { kind: "slab", J: 2, x: 5 },
];

const sheetKP: KnowledgePointDef = {
  id: "field-of-a-current-sheet",
  title: t("The field of a current sheet", "面电流的磁场"),
  explanation: t(
    `A wide flat sheet carries a **surface current** $K$, the current per unit width, in A/m. By symmetry $\\vec B$ is parallel to the sheet and perpendicular to the current, opposite on the two sides. An Ampère rectangle straddling the sheet gives $2BL = \\mu_0KL$:

$$B = \\frac{\\mu_0K}{2},$$

the same at every distance. Two parallel sheets with opposite currents, like the two sides of a flat solenoid, give $\\mu_0K$ between them and zero outside.

A thick slab $-a < x < a$ with uniform current density $J$ acts like the charged slab of electrostatics: $\\frac{\\mathrm{d}B}{\\mathrm{d}x} = \\mu_0J$ from $\\nabla \\times \\vec B = \\mu_0\\vec J$, so $B = \\mu_0Jx$ inside, zero on the middle plane.

> **Watch out.** One sheet gives $\\frac{\\mu_0K}{2}$; only between two opposite sheets do the fields add to $\\mu_0K$.`,
    `一块宽平板承载**面电流** $K$，即单位宽度的电流，单位 A/m。由对称性 $\\vec B$ 平行于平板、垂直于电流，两侧方向相反。跨过平板的安培矩形回路给出 $2BL = \\mu_0KL$：

$$B = \\frac{\\mu_0K}{2},$$

在任何距离都相同。两块电流相反的平行板，就像扁平螺线管的两侧，在两板之间给出 $\\mu_0K$，外面为零。

电流密度均匀为 $J$ 的厚板 $-a < x < a$ 就像静电学中的带电平板层：由 $\\nabla \\times \\vec B = \\mu_0\\vec J$ 得 $\\frac{\\mathrm{d}B}{\\mathrm{d}x} = \\mu_0J$，所以内部 $B = \\mu_0Jx$，中间平面上为零。

> **注意。** 一块板给出 $\\frac{\\mu_0K}{2}$；只有在两块电流相反的板之间，场才叠加为 $\\mu_0K$。`,
  ),
  generate(rng) {
    const f = rng.cycle(sheetCases);
    if (f.kind === "slab") {
      const B = mu0 * f.J * 1000 * (f.x / 100);
      return ask(
        t(
          `A thick flat slab carries a uniform current density of $${f.J}\\ \\mathrm{kA/m^2}$ and is wider than it is thick. The point lies inside the slab, $${f.x}\\ \\mathrm{cm}$ from its middle plane. What is the magnetic field there, in µT? (${mu0Tex}.)`,
          `一块厚平板承载均匀电流密度 $${f.J}\\ \\mathrm{kA/m^2}$，其宽度远大于厚度。某点位于板内，距中间平面 $${f.x}\\ \\mathrm{cm}$。那里的磁场是多少（µT）？（${mu0Tex}。）`,
        ),
        B * 1e6,
        "µT",
        [
          slip(
            (B * 1e6) / 2,
            t(
              "$\\frac{\\mathrm{d}B}{\\mathrm{d}x} = \\mu_0J$ gives $B = \\mu_0Jx$, with no factor $\\frac12$.",
              "$\\frac{\\mathrm{d}B}{\\mathrm{d}x} = \\mu_0J$ 给出 $B = \\mu_0Jx$，没有因子 $\\frac12$。",
            ),
          ),
          slip(B * 1e4, t("Convert centimetres to metres.", "要把厘米化为米。")),
        ],
        t(
          `$B$ is zero on the middle plane and grows as $\\frac{\\mathrm{d}B}{\\mathrm{d}x} = \\mu_0J$:

$$B = \\mu_0Jx = 4\\pi \\times 10^{-7} \\times ${s(f.J * 1000)} \\times ${f.x / 100} \\approx ${sq(B * 1e6, "µT")}.$$

**Check.** An Ampère rectangle from the middle plane out to $x$, of length $L$, encloses $JxL$, and only its outer side carries field: $BL = \\mu_0JxL$. ✓`,
          `$B$ 在中间平面上为零，按 $\\frac{\\mathrm{d}B}{\\mathrm{d}x} = \\mu_0J$ 增大：

$$B = \\mu_0Jx = 4\\pi \\times 10^{-7} \\times ${s(f.J * 1000)} \\times ${f.x / 100} \\approx ${sq(B * 1e6, "µT")}.$$

**检验。** 从中间平面到 $x$、长 $L$ 的安培矩形回路包围 $JxL$，只有外侧边上有场：$BL = \\mu_0JxL$。✓`,
        ),
      );
    }
    const one = f.kind === "sheet";
    const B = one ? (mu0 * f.K) / 2 : mu0 * f.K;
    return ask(
      t(
        one
          ? `A wide flat conducting sheet carries a surface current of $${f.K}\\ \\mathrm{A/m}$. What is the magnetic field near it, in µT? (${mu0Tex}.)`
          : `Two wide parallel sheets carry surface currents of $${f.K}\\ \\mathrm{A/m}$ in opposite directions. What is the magnetic field between them, in µT? (${mu0Tex}.)`,
        one
          ? `一块宽平导体板承载 $${f.K}\\ \\mathrm{A/m}$ 的面电流。它附近的磁场是多少（µT）？（${mu0Tex}。）`
          : `两块宽平行板分别承载方向相反、大小为 $${f.K}\\ \\mathrm{A/m}$ 的面电流。两板之间的磁场是多少（µT）？（${mu0Tex}。）`,
      ),
      B * 1e6,
      "µT",
      one
        ? [
            slip(
              mu0 * f.K * 1e6,
              t("Ampère's rectangle has field on both sides: $2BL = \\mu_0KL$.", "安培矩形回路两侧都有场：$2BL = \\mu_0KL$。"),
            ),
          ]
        : [
            slip(
              ((mu0 * f.K) / 2) * 1e6,
              t("Between the sheets both fields point the same way and add.", "两板之间两个场方向相同，要相加。"),
            ),
            slip(0, t("The fields cancel outside the sheets, not between them.", "两个场在板外抵消，而不是在两板之间。")),
          ],
      t(
        one
          ? `An Ampère rectangle crossing the sheet has field $B$ on both long sides: $2BL = \\mu_0KL$, so

$$B = \\frac{\\mu_0K}{2} = \\frac{4\\pi \\times 10^{-7} \\times ${f.K}}{2} \\approx ${sq(B * 1e6, "µT")}.$$

**Check.** The answer does not depend on the distance from the sheet, as for the electric field of a charged plane. ✓`
          : `Each sheet gives $\\frac{\\mu_0K}{2}$; between the sheets the two fields point the same way, so

$$B = \\mu_0K = 4\\pi \\times 10^{-7} \\times ${f.K} \\approx ${sq(B * 1e6, "µT")}.$$

**Check.** This is the field of a solenoid, $\\mu_0nI$, with $nI = K$ the current per unit length. ✓`,
        one
          ? `跨过平板的安培矩形回路两条长边上都有场 $B$：$2BL = \\mu_0KL$，所以

$$B = \\frac{\\mu_0K}{2} = \\frac{4\\pi \\times 10^{-7} \\times ${f.K}}{2} \\approx ${sq(B * 1e6, "µT")}.$$

**检验。** 结果与到平板的距离无关，就像带电平面的电场一样。✓`
          : `每块板给出 $\\frac{\\mu_0K}{2}$；两板之间两个场方向相同，所以

$$B = \\mu_0K = 4\\pi \\times 10^{-7} \\times ${f.K} \\approx ${sq(B * 1e6, "µT")}.$$

**检验。** 这就是螺线管的场 $\\mu_0nI$，其中 $nI = K$ 是单位长度的电流。✓`,
      ),
    );
  },
};

/** amperesDifferential is the topic of Ampère's law at a point, ∇×B = μ₀J, with ∇·B = 0. */
export const amperesDifferential: TopicDef = {
  id: "amperes-law-in-differential-form",
  title: t("Ampère's law in differential form", "微分形式的安培定律"),
  summary: t(
    "∇×B = μ₀J and ∇·B = 0: current density from a field, the field inside a thick wire, and current sheets.",
    "∇×B = μ₀J 与 ∇·B = 0：由场求电流密度、粗导线内部的场，以及面电流。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["amperes-law", "lorentz-force-and-current-density"],
  encompasses: [],
  intro: t(
    `The Biot–Savart law gives the magnetic field of any steady current, and from it follow two local statements: the divergence of $\\vec B$ is zero, and its curl is $\\mu_0\\vec J$.

They are the magnetic counterparts of Gauss's law and of $\\nabla \\times \\vec E = 0$, with the roles swapped: electric fields spread from charges, magnetic fields curl round currents.

With Ampère's law and symmetry we find the fields of thick wires, slabs and sheets as easily as Gauss's law gave those of charged balls and slabs.`,
    `毕奥–萨伐尔定律给出任意稳恒电流的磁场，由它可推出两个局部的陈述：$\\vec B$ 的散度为零，它的旋度为 $\\mu_0\\vec J$。

它们是高斯定律和 $\\nabla \\times \\vec E = 0$ 在磁学中的对应，只是角色互换：电场从电荷发散，磁场绕电流旋转。

借助安培定律和对称性，我们求粗导线、厚板和面电流的场，就像用高斯定律求带电球和带电平板层的场一样容易。`,
  ),
  knowledgePoints: [curlBKP, thickWireKP, sheetKP],
};

// The vector potential

/** potentialCases are vector potentials A = (α yᵐ, β xⁿ, 0) in mT·m, with a point (x, y) in m. */
const potentialCases: readonly (readonly [number, number, number, number, number, number])[] = [
  [-1, 1, 1, 1, 1, 1],
  [0, 1, 3, 2, 0.5, 0],
  [-2, 2, 0, 1, 0, 1.5],
  [-0.5, 1, 0.5, 1, 2, 2],
  [0, 1, 2, 3, 0.4, 0],
  [-4, 2, 1, 2, 1, 0.5],
  [-3, 1, 3, 1, 0, 0],
  [1, 2, 2, 2, 1.5, -1],
  [0, 1, -5, 2, 0.2, 1],
  [-1.5, 3, 0, 1, 0, 1],
  [2, 1, 4, 1, 1, 1],
  [-6, 2, 2, 3, 0.5, 0.25],
];

const curlAKP: KnowledgePointDef = {
  id: "b-from-a-vector-potential",
  title: t("B from a vector potential", "由矢势求 B"),
  explanation: t(
    `Since $\\nabla \\cdot \\vec B = 0$ everywhere, $\\vec B$ can always be written as the curl of another field, the **vector potential**:

$$\\vec B = \\nabla \\times \\vec A.$$

It plays the part for $\\vec B$ that $V$ plays for $\\vec E$, though it is a vector. Its units are $\\mathrm{T \\cdot m}$. A uniform field $B_0\\hat z$, for example, comes from $\\vec A = \\frac{B_0}{2}(-y,\\ x,\\ 0)$, whose curl is $\\frac{B_0}{2} + \\frac{B_0}{2} = B_0$.

$\\vec A$ is not unique: adding the gradient of any function leaves $\\nabla \\times \\vec A$ unchanged, since the curl of a gradient is zero. $\\vec A = (0,\\ B_0x,\\ 0)$ gives the same uniform field.

> **Watch out.** For a field in the $xy$ plane, $B_z = \\frac{\\partial A_y}{\\partial x} - \\frac{\\partial A_x}{\\partial y}$: mind the order and the minus sign.`,
    `由于处处 $\\nabla \\cdot \\vec B = 0$，$\\vec B$ 总可以写成另一个场的旋度，即**矢势**：

$$\\vec B = \\nabla \\times \\vec A.$$

它对 $\\vec B$ 的作用，相当于 $V$ 对 $\\vec E$ 的作用，只不过它是矢量。单位是 $\\mathrm{T \\cdot m}$。例如，均匀场 $B_0\\hat z$ 来自 $\\vec A = \\frac{B_0}{2}(-y,\\ x,\\ 0)$，其旋度为 $\\frac{B_0}{2} + \\frac{B_0}{2} = B_0$。

$\\vec A$ 不唯一：加上任意函数的梯度，$\\nabla \\times \\vec A$ 不变，因为梯度的旋度为零。$\\vec A = (0,\\ B_0x,\\ 0)$ 给出同样的均匀场。

> **注意。** 对 $xy$ 平面内的矢势，$B_z = \\frac{\\partial A_y}{\\partial x} - \\frac{\\partial A_x}{\\partial y}$：注意顺序和负号。`,
  ),
  generate(rng) {
    const [al, m, be, n, x, y] = rng.cycle(potentialCases);
    const dAy = be * n * x ** (n - 1);
    const dAx = al * m * y ** (m - 1);
    const B = dAy - dAx;
    const field = vec(mono(al, "y", m), mono(be, "x", n), "0");
    return ask(
      t(
        `The vector potential in a region is $\\vec A = ${field}\\ \\mathrm{mT \\cdot m}$, with coordinates in metres. What is $B_z$ at $(${x}, ${y}, 0)$, in mT?`,
        `某区域的矢势为 $\\vec A = ${field}\\ \\mathrm{mT \\cdot m}$，坐标以米为单位。$(${x}, ${y}, 0)$ 处的 $B_z$ 是多少（mT）？`,
      ),
      B,
      "mT",
      [
        slip(
          -B,
          t(
            "$B_z = \\frac{\\partial A_y}{\\partial x} - \\frac{\\partial A_x}{\\partial y}$, not the other way round.",
            "$B_z = \\frac{\\partial A_y}{\\partial x} - \\frac{\\partial A_x}{\\partial y}$，不是反过来。",
          ),
        ),
        slip(dAy + dAx, t("The two derivatives are subtracted.", "两个导数相减。")),
        slip(al * y ** m + be * x ** n, t("$\\vec B$ is the curl of $\\vec A$: differentiate.", "$\\vec B$ 是 $\\vec A$ 的旋度：要求导。")),
      ],
      t(
        `$$\\frac{\\partial A_y}{\\partial x} = ${s(dAy)},\\qquad \\frac{\\partial A_x}{\\partial y} = ${s(dAx)},$$

so $B_z = ${s(dAy)} - (${s(dAx)}) = ${s(B)}\\ \\mathrm{mT}$.

**Check.** $\\mathrm{mT \\cdot m}$ differentiated by metres gives mT, the unit of a field. ✓`,
        `$$\\frac{\\partial A_y}{\\partial x} = ${s(dAy)},\\qquad \\frac{\\partial A_x}{\\partial y} = ${s(dAx)},$$

所以 $B_z = ${s(dAy)} - (${s(dAx)}) = ${s(B)}\\ \\mathrm{mT}$。

**检验。** $\\mathrm{mT \\cdot m}$ 对米求导得 mT，正是场的单位。✓`,
      ),
    );
  },
};

/** solenoidACases are a solenoid's turns per metre, current in A and radius R in cm, and a distance s in cm from its axis. */
const solenoidACases: readonly (readonly [number, number, number, number])[] = [
  [1000, 2, 2, 1],
  [500, 5, 3, 6],
  [2000, 1, 1, 0.5],
  [800, 3, 4, 10],
  [1500, 0.5, 2.5, 2],
  [3000, 2, 1.5, 3],
  [400, 10, 5, 4],
  [1200, 4, 2, 8],
  [2500, 1.5, 1, 0.2],
  [600, 6, 3, 12],
  [5000, 0.2, 2, 1.5],
  [1000, 8, 1, 5],
];

const solenoidAKP: KnowledgePointDef = {
  id: "vector-potential-of-a-solenoid",
  title: t("The vector potential of a solenoid", "螺线管的矢势"),
  explanation: t(
    `Stokes's theorem turns $\\vec B = \\nabla \\times \\vec A$ into a statement about loops:

$$\\oint \\vec A \\cdot \\mathrm{d}\\vec l = \\int \\vec B \\cdot \\mathrm{d}\\vec a = \\Phi,$$

the flux through the loop. For a long solenoid of radius $R$, with $B = \\mu_0nI$ inside, $\\vec A$ circles the axis. A circle of radius $s$ gives $2\\pi sA = \\Phi$:

$$A = \\frac{\\mu_0nIs}{2}\\quad (s \\le R),\\qquad A = \\frac{\\mu_0nIR^2}{2s}\\quad (s \\ge R).$$

> **Watch out.** Outside the solenoid $\\vec B = 0$ but $\\vec A$ is **not** zero: every loop round the solenoid encloses its full flux. In quantum mechanics this $\\vec A$ has measurable effects (the Aharonov–Bohm effect).`,
    `斯托克斯定理把 $\\vec B = \\nabla \\times \\vec A$ 变为关于回路的陈述：

$$\\oint \\vec A \\cdot \\mathrm{d}\\vec l = \\int \\vec B \\cdot \\mathrm{d}\\vec a = \\Phi,$$

即穿过回路的通量。对半径为 $R$、内部 $B = \\mu_0nI$ 的长螺线管，$\\vec A$ 绕轴环绕。沿半径 $s$ 的圆得 $2\\pi sA = \\Phi$：

$$A = \\frac{\\mu_0nIs}{2}\\quad (s \\le R),\\qquad A = \\frac{\\mu_0nIR^2}{2s}\\quad (s \\ge R).$$

> **注意。** 螺线管外 $\\vec B = 0$，但 $\\vec A$ **不**为零：绕螺线管的每个回路都包围了它的全部通量。在量子力学中，这个 $\\vec A$ 有可测量的效应（阿哈罗诺夫–玻姆效应）。`,
  ),
  generate(rng) {
    const [n, I, Rcm, scm] = rng.cycle(solenoidACases);
    const R = Rcm / 100;
    const sm = scm / 100;
    const inside = scm < Rcm;
    const B = mu0 * n * I;
    const A = inside ? (B * sm) / 2 : (B * R * R) / (2 * sm);
    return ask(
      t(
        `A long solenoid of radius $${Rcm}\\ \\mathrm{cm}$ has $${n}$ turns per metre carrying $${I}\\ \\mathrm{A}$. What is the size of the vector potential $${scm}\\ \\mathrm{cm}$ from its axis, in µT·m? (${mu0Tex}.)`,
        `一个半径 $${Rcm}\\ \\mathrm{cm}$ 的长螺线管每米 $${n}$ 匝，通有 $${I}\\ \\mathrm{A}$ 电流。距其轴 $${scm}\\ \\mathrm{cm}$ 处矢势的大小是多少（µT·m）？（${mu0Tex}。）`,
      ),
      A * 1e6,
      "µT·m",
      inside
        ? [
            slip(
              ((B * R * R) / (2 * sm)) * 1e6,
              t("Inside, the loop of radius $s$ encloses flux $B\\pi s^2$ only.", "在内部，半径 $s$ 的回路只包围通量 $B\\pi s^2$。"),
            ),
            slip(B * sm * 1e6, t("$2\\pi sA = B\\pi s^2$ gives $A = \\frac{Bs}{2}$.", "$2\\pi sA = B\\pi s^2$ 给出 $A = \\frac{Bs}{2}$。")),
          ]
        : [
            slip(
              0,
              t(
                "$\\vec B$ is zero outside, but the loop still encloses the solenoid's flux, so $\\vec A$ is not.",
                "外部 $\\vec B$ 为零，但回路仍包围螺线管的通量，所以 $\\vec A$ 不为零。",
              ),
            ),
            slip(
              ((B * sm) / 2) * 1e6,
              t("Outside, the enclosed flux stops growing at $B\\pi R^2$.", "在外部，包围的通量停在 $B\\pi R^2$ 不再增大。"),
            ),
          ],
      t(
        `Inside the solenoid $B = \\mu_0nI = ${s(B)}\\ \\mathrm{T}$. A circle of radius $s$ encloses flux $${inside ? "B\\pi s^2" : "B\\pi R^2"}$, and $2\\pi sA$ equals it:

$$A = ${inside ? "\\frac{Bs}{2}" : "\\frac{BR^2}{2s}"} = ${inside ? `\\frac{${s(B)} \\times ${sm}}{2}` : `\\frac{${s(B)} \\times ${R}^2}{2 \\times ${sm}}`} \\approx ${sq(A * 1e6, "µT·m")}.$$

**Check.** At $s = R$ both formulas give $\\frac{BR}{2} = ${s(((B * R) / 2) * 1e6)}\\ \\mathrm{\\mu T \\cdot m}$, the largest value; the answer is no more than that. ✓`,
        `螺线管内 $B = \\mu_0nI = ${s(B)}\\ \\mathrm{T}$。半径 $s$ 的圆包围通量 $${inside ? "B\\pi s^2" : "B\\pi R^2"}$，$2\\pi sA$ 等于它：

$$A = ${inside ? "\\frac{Bs}{2}" : "\\frac{BR^2}{2s}"} = ${inside ? `\\frac{${s(B)} \\times ${sm}}{2}` : `\\frac{${s(B)} \\times ${R}^2}{2 \\times ${sm}}`} \\approx ${sq(A * 1e6, "µT·m")}.$$

**检验。** 在 $s = R$ 处两个公式都给出 $\\frac{BR}{2} = ${s(((B * R) / 2) * 1e6)}\\ \\mathrm{\\mu T \\cdot m}$，是最大值；结果不超过它。✓`,
      ),
    );
  },
};

/** fluxACases are a circulating vector potential of size A in µT·m at radius s in cm, asking the flux through the circle, or a uniform field B in mT asking A at radius s. */
const fluxACases: readonly (readonly ["flux" | "potential", number, number])[] = [
  ["flux", 5, 2],
  ["potential", 10, 3],
  ["flux", 20, 10],
  ["potential", 2, 5],
  ["flux", 1.5, 4],
  ["potential", 50, 1],
  ["flux", 80, 0.5],
  ["potential", 0.5, 20],
  ["flux", 12, 6],
  ["potential", 25, 4],
  ["flux", 3, 15],
  ["potential", 100, 0.2],
];

const fluxAKP: KnowledgePointDef = {
  id: "flux-from-the-vector-potential",
  title: t("Flux from the vector potential", "由矢势求通量"),
  explanation: t(
    `The line integral of $\\vec A$ round a closed loop is the magnetic flux through it:

$$\\Phi = \\oint \\vec A \\cdot \\mathrm{d}\\vec l.$$

When $\\vec A$ circles an axis with the same size $A$ all round a circle of radius $s$, $\\Phi = 2\\pi sA$. Conversely, a uniform field $B$ along the axis needs $2\\pi sA = B\\pi s^2$, so

$$A = \\frac{Bs}{2}.$$

This is how $\\vec A$ is usually found: like Ampère's law for $\\vec B$, but with flux in place of current.

> **Watch out.** The loop integral multiplies $A$ by the **circumference** $2\\pi s$; the flux of a uniform field multiplies $B$ by the **area** $\\pi s^2$.`,
    `$\\vec A$ 沿闭合回路的线积分就是穿过它的磁通量：

$$\\Phi = \\oint \\vec A \\cdot \\mathrm{d}\\vec l.$$

当 $\\vec A$ 绕轴环绕、在半径 $s$ 的圆上大小处处为 $A$ 时，$\\Phi = 2\\pi sA$。反过来，沿轴的均匀场 $B$ 要求 $2\\pi sA = B\\pi s^2$，所以

$$A = \\frac{Bs}{2}.$$

通常就是这样求 $\\vec A$ 的：像求 $\\vec B$ 的安培定律，只是用通量代替电流。

> **注意。** 回路积分是 $A$ 乘以**周长** $2\\pi s$；均匀场的通量是 $B$ 乘以**面积** $\\pi s^2$。`,
  ),
  generate(rng) {
    const [what, v, scm] = rng.cycle(fluxACases);
    const sm = scm / 100;
    if (what === "flux") {
      const Phi = 2 * Math.PI * sm * v * 1e-6;
      return ask(
        t(
          `The vector potential circles an axis with size $${v}\\ \\mathrm{\\mu T \\cdot m}$ everywhere on a circle of radius $${scm}\\ \\mathrm{cm}$ about it. What is the magnetic flux through the circle, in µWb?`,
          `矢势绕某轴环绕，在绕轴半径 $${scm}\\ \\mathrm{cm}$ 的圆上大小处处为 $${v}\\ \\mathrm{\\mu T \\cdot m}$。穿过这个圆的磁通量是多少（µWb）？`,
        ),
        Phi * 1e6,
        "µWb",
        [
          slip(
            Math.PI * sm * sm * v,
            t(
              "$\\Phi = \\oint \\vec A \\cdot \\mathrm{d}\\vec l$: multiply by the circumference, not the area.",
              "$\\Phi = \\oint \\vec A \\cdot \\mathrm{d}\\vec l$：乘以周长，不是面积。",
            ),
          ),
          slip(sm * v, t("The circumference is $2\\pi s$.", "周长是 $2\\pi s$。")),
        ],
        t(
          `$\\vec A$ is along the circle with constant size, so

$$\\Phi = \\oint \\vec A \\cdot \\mathrm{d}\\vec l = 2\\pi sA = 2\\pi \\times ${sm} \\times ${v} \\approx ${sq(Phi * 1e6, "µWb")}.$$

**Check.** $\\mathrm{T \\cdot m} \\times \\mathrm{m} = \\mathrm{T \\cdot m^2} = \\mathrm{Wb}$. ✓`,
          `$\\vec A$ 沿圆周方向且大小不变，所以

$$\\Phi = \\oint \\vec A \\cdot \\mathrm{d}\\vec l = 2\\pi sA = 2\\pi \\times ${sm} \\times ${v} \\approx ${sq(Phi * 1e6, "µWb")}.$$

**检验。** $\\mathrm{T \\cdot m} \\times \\mathrm{m} = \\mathrm{T \\cdot m^2} = \\mathrm{Wb}$。✓`,
        ),
      );
    }
    const A = ((v / 1000) * sm) / 2;
    return ask(
      t(
        `A uniform magnetic field of $${v}\\ \\mathrm{mT}$ points along the $z$ axis. Choosing $\\vec A$ to circle the axis, what is its size $${scm}\\ \\mathrm{cm}$ from the axis, in µT·m?`,
        `$${v}\\ \\mathrm{mT}$ 的均匀磁场沿 $z$ 轴。取绕轴环绕的 $\\vec A$，距轴 $${scm}\\ \\mathrm{cm}$ 处它的大小是多少（µT·m）？`,
      ),
      A * 1e6,
      "µT·m",
      [
        slip(
          2 * A * 1e6,
          t(
            "$2\\pi sA = B\\pi s^2$ gives $A = \\frac{Bs}{2}$: keep the $\\frac12$.",
            "$2\\pi sA = B\\pi s^2$ 给出 $A = \\frac{Bs}{2}$：要保留 $\\frac12$。",
          ),
        ),
        slip(
          (((v / 1000) * sm * sm) / 2) * 1e6,
          t("Divide the flux $B\\pi s^2$ by the circumference $2\\pi s$.", "通量 $B\\pi s^2$ 要除以周长 $2\\pi s$。"),
        ),
      ],
      t(
        `The flux through a circle of radius $s$ is $B\\pi s^2$, and it equals $\\oint \\vec A \\cdot \\mathrm{d}\\vec l = 2\\pi sA$:

$$A = \\frac{Bs}{2} = \\frac{${s(v / 1000)} \\times ${sm}}{2} \\approx ${sq(A * 1e6, "µT·m")}.$$

**Check.** This is $\\vec A = \\frac{B}{2}(-y,\\ x,\\ 0)$, whose curl is $B$. ✓`,
        `半径 $s$ 的圆的通量为 $B\\pi s^2$，它等于 $\\oint \\vec A \\cdot \\mathrm{d}\\vec l = 2\\pi sA$：

$$A = \\frac{Bs}{2} = \\frac{${s(v / 1000)} \\times ${sm}}{2} \\approx ${sq(A * 1e6, "µT·m")}.$$

**检验。** 这就是 $\\vec A = \\frac{B}{2}(-y,\\ x,\\ 0)$，它的旋度为 $B$。✓`,
      ),
    );
  },
};

/** vectorPotential is the topic of the magnetic vector potential A, with B = ∇×A. */
export const vectorPotential: TopicDef = {
  id: "vector-potential",
  title: t("The vector potential", "矢势"),
  summary: t(
    "B = ∇×A: finding B from A, the vector potential of a solenoid, and flux as the loop integral of A.",
    "B = ∇×A：由 A 求 B、螺线管的矢势，以及作为 A 的回路积分的通量。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["amperes-law-in-differential-form"],
  encompasses: [],
  intro: t(
    `The electric field has a scalar potential because its curl is zero. The magnetic field has zero divergence instead, and that is enough for a potential of another kind: a vector field whose curl is $\\vec B$.

The vector potential is less intuitive than $V$, and it is not unique, but it is indispensable. It makes the magnetic field of complicated currents easier to compute, and it is the form in which magnetism enters quantum mechanics and relativity.

We find $\\vec A$ from symmetry with a rule much like Ampère's law, and recover $\\vec B$ by taking its curl.`,
    `电场有标势，因为它的旋度为零。磁场则散度为零，这足以给出另一种势：一个旋度为 $\\vec B$ 的矢量场。

矢势不如 $V$ 直观，也不唯一，但不可或缺。它使复杂电流的磁场更容易计算，而且磁学正是以这种形式进入量子力学和相对论的。

我们借助对称性、用很像安培定律的规则求出 $\\vec A$，再取它的旋度得到 $\\vec B$。`,
  ),
  knowledgePoints: [curlAKP, solenoidAKP, fluxAKP],
};

// Magnetization and bound currents

/** loopMomentCases are a loop of N turns with current in A and radius in cm, asking the torque in a field B in mT at angle θ in degrees, or the field on its axis at a distance z in cm. */
const loopMomentCases: readonly (
  | { readonly kind: "torque"; readonly N: number; readonly I: number; readonly r: number; readonly B: number; readonly deg: number }
  | { readonly kind: "axis"; readonly N: number; readonly I: number; readonly r: number; readonly z: number }
)[] = [
  { kind: "torque", N: 100, I: 0.5, r: 2, B: 50, deg: 90 },
  { kind: "axis", N: 50, I: 2, r: 1, z: 20 },
  { kind: "torque", N: 20, I: 3, r: 5, B: 200, deg: 30 },
  { kind: "axis", N: 200, I: 0.5, r: 2, z: 30 },
  { kind: "torque", N: 1, I: 10, r: 10, B: 100, deg: 60 },
  { kind: "axis", N: 10, I: 5, r: 3, z: 50 },
  { kind: "torque", N: 500, I: 0.1, r: 1, B: 400, deg: 45 },
  { kind: "axis", N: 1000, I: 0.2, r: 0.5, z: 10 },
  { kind: "torque", N: 50, I: 1, r: 3, B: 20, deg: 120 },
  { kind: "axis", N: 25, I: 4, r: 4, z: 40 },
  { kind: "torque", N: 200, I: 0.25, r: 1.5, B: 800, deg: 90 },
  { kind: "axis", N: 300, I: 1, r: 1, z: 25 },
];

const loopMomentKP: KnowledgePointDef = {
  id: "magnetic-dipole-moment",
  title: t("The magnetic dipole moment", "磁偶极矩"),
  explanation: t(
    `Far away, any small current loop looks like a **magnetic dipole** with moment

$$\\vec m = NI\\vec a,$$

for $N$ turns of current $I$ round a flat area $a$, pointing along the normal by the right-hand rule. Its units are $\\mathrm{A \\cdot m^2}$.

In a uniform field it feels a torque that turns it to line up with $\\vec B$:

$$\\tau = mB\\sin\\theta.$$

Its own field, far away, has the same shape as an electric dipole's. On the axis, at distance $z$,

$$B = \\frac{\\mu_0}{2\\pi}\\frac{m}{z^3}.$$

> **Watch out.** The area is $\\pi r^2$, not the circumference; $\\theta$ is the angle between $\\vec m$ (the loop's normal) and $\\vec B$, not between the loop's plane and $\\vec B$. The axial formula holds only for $z \\gg r$.`,
    `从远处看，任何小电流回路都像一个**磁偶极子**，其偶极矩为

$$\\vec m = NI\\vec a,$$

其中电流 $I$ 绕面积为 $a$ 的平面 $N$ 匝，方向按右手定则沿法线。单位是 $\\mathrm{A \\cdot m^2}$。

在均匀场中它受到力矩，使它转向与 $\\vec B$ 一致：

$$\\tau = mB\\sin\\theta.$$

它自身在远处的场，形状与电偶极子的相同。在轴上距离 $z$ 处，

$$B = \\frac{\\mu_0}{2\\pi}\\frac{m}{z^3}.$$

> **注意。** 面积是 $\\pi r^2$，不是周长；$\\theta$ 是 $\\vec m$（回路法线）与 $\\vec B$ 的夹角，不是回路平面与 $\\vec B$ 的夹角。轴上的公式只在 $z \\gg r$ 时成立。`,
  ),
  generate(rng) {
    const f = rng.cycle(loopMomentCases);
    const r = f.r / 100;
    const m = f.N * f.I * Math.PI * r * r;
    if (f.kind === "torque") {
      const B = f.B / 1000;
      const sin = Math.sin((f.deg * Math.PI) / 180);
      const tau = m * B * sin;
      return ask(
        t(
          `A coil of $${f.N}$ turn${f.N === 1 ? "" : "s"} of radius $${f.r}\\ \\mathrm{cm}$ carries $${f.I}\\ \\mathrm{A}$. Its normal makes $${f.deg}°$ with a uniform field of $${f.B}\\ \\mathrm{mT}$. What torque acts on it, in mN·m?`,
          `一个 $${f.N}$ 匝、半径 $${f.r}\\ \\mathrm{cm}$ 的线圈通有 $${f.I}\\ \\mathrm{A}$ 电流。它的法线与 $${f.B}\\ \\mathrm{mT}$ 的均匀场成 $${f.deg}°$。作用在它上面的力矩是多少（mN·m）？`,
        ),
        tau * 1000,
        "mN·m",
        [
          ...(f.deg !== 90
            ? [
                slip(
                  m * B * Math.abs(Math.cos((f.deg * Math.PI) / 180)) * 1000,
                  t(
                    "$\\tau = mB\\sin\\theta$, with $\\theta$ between the normal and the field.",
                    "$\\tau = mB\\sin\\theta$，$\\theta$ 是法线与场的夹角。",
                  ),
                ),
              ]
            : []),
          slip(
            f.N * f.I * 2 * Math.PI * r * B * sin * 1000,
            t("The moment uses the area $\\pi r^2$, not the circumference.", "偶极矩用面积 $\\pi r^2$，不是周长。"),
          ),
          ...(f.N > 1 ? [slip((tau * 1000) / f.N, t("Every turn adds to the moment: $m = NIa$.", "每一匝都贡献偶极矩：$m = NIa$。"))] : []),
        ],
        t(
          `$m = NI\\pi r^2 = ${f.N} \\times ${f.I} \\times \\pi \\times ${r}^2 \\approx ${s(m)}\\ \\mathrm{A \\cdot m^2}$. Then

$$\\tau = mB\\sin\\theta = ${s(m)} \\times ${B} \\times \\sin ${f.deg}° \\approx ${sq(tau, "N·m")} = ${sq(tau * 1000, "mN·m")}.$$

**Check.** The torque is largest when the normal is perpendicular to the field and zero when they line up. ✓`,
          `$m = NI\\pi r^2 = ${f.N} \\times ${f.I} \\times \\pi \\times ${r}^2 \\approx ${s(m)}\\ \\mathrm{A \\cdot m^2}$。于是

$$\\tau = mB\\sin\\theta = ${s(m)} \\times ${B} \\times \\sin ${f.deg}° \\approx ${sq(tau, "N·m")} = ${sq(tau * 1000, "mN·m")}.$$

**检验。** 法线垂直于场时力矩最大，两者一致时为零。✓`,
        ),
      );
    }
    const z = f.z / 100;
    const B = (mu0 / (2 * Math.PI)) * (m / z ** 3);
    return ask(
      t(
        `A small coil of $${f.N}$ turns of radius $${f.r}\\ \\mathrm{cm}$ carries $${f.I}\\ \\mathrm{A}$. Treating it as a dipole, what is its magnetic field on its axis $${f.z}\\ \\mathrm{cm}$ away, in µT? (${mu0Tex}.)`,
        `一个 $${f.N}$ 匝、半径 $${f.r}\\ \\mathrm{cm}$ 的小线圈通有 $${f.I}\\ \\mathrm{A}$ 电流。把它当作偶极子，在其轴上 $${f.z}\\ \\mathrm{cm}$ 处的磁场是多少（µT）？（${mu0Tex}。）`,
      ),
      B * 1e6,
      "µT",
      [
        slip(
          (mu0 / (4 * Math.PI)) * (m / z ** 3) * 1e6,
          t(
            "On the axis the dipole field is $\\frac{\\mu_0}{4\\pi}\\frac{2m}{z^3}$; the $\\frac{\\mu_0}{4\\pi}\\frac{m}{z^3}$ is the side-on value.",
            "轴上的偶极场是 $\\frac{\\mu_0}{4\\pi}\\frac{2m}{z^3}$；$\\frac{\\mu_0}{4\\pi}\\frac{m}{z^3}$ 是侧向的值。",
          ),
        ),
        slip(
          (mu0 / (2 * Math.PI)) * (m / z ** 2) * 1e6,
          t("A dipole's field falls as $\\frac{1}{z^3}$.", "偶极子的场按 $\\frac{1}{z^3}$ 减小。"),
        ),
      ],
      t(
        `$m = NI\\pi r^2 = ${f.N} \\times ${f.I} \\times \\pi \\times ${r}^2 \\approx ${s(m)}\\ \\mathrm{A \\cdot m^2}$. On the axis,

$$B = \\frac{\\mu_0}{2\\pi}\\frac{m}{z^3} = 2 \\times 10^{-7} \\times \\frac{${s(m)}}{${z}^3} \\approx ${sq(B * 1e6, "µT")}.$$

**Check.** The exact loop formula $\\frac{\\mu_0NIr^2}{2(r^2 + z^2)^{3/2}}$ gives $${s(((mu0 * f.N * f.I * r * r) / (2 * (r * r + z * z) ** 1.5)) * 1e6)}\\ \\mathrm{\\mu T}$, close, since $z \\gg r$. ✓`,
        `$m = NI\\pi r^2 = ${f.N} \\times ${f.I} \\times \\pi \\times ${r}^2 \\approx ${s(m)}\\ \\mathrm{A \\cdot m^2}$。在轴上，

$$B = \\frac{\\mu_0}{2\\pi}\\frac{m}{z^3} = 2 \\times 10^{-7} \\times \\frac{${s(m)}}{${z}^3} \\approx ${sq(B * 1e6, "µT")}.$$

**检验。** 精确的线圈公式 $\\frac{\\mu_0NIr^2}{2(r^2 + z^2)^{3/2}}$ 给出 $${s(((mu0 * f.N * f.I * r * r) / (2 * (r * r + z * z) ** 1.5)) * 1e6)}\\ \\mathrm{\\mu T}$，很接近，因为 $z \\gg r$。✓`,
      ),
    );
  },
};

/** boundCurrentCases are a magnetization M in kA/m with the angle in degrees between M and a surface's outward normal, or a magnetization (0, c x, 0) in kA/m² asking the bound volume current. */
const boundCurrentCases: readonly (
  | { readonly kind: "surface"; readonly M: number; readonly deg: number }
  | { readonly kind: "volume"; readonly c: number }
)[] = [
  { kind: "surface", M: 800, deg: 90 },
  { kind: "volume", c: 5 },
  { kind: "surface", M: 50, deg: 30 },
  { kind: "volume", c: -2 },
  { kind: "surface", M: 300, deg: 60 },
  { kind: "volume", c: 12 },
  { kind: "surface", M: 1000, deg: 45 },
  { kind: "volume", c: 0.8 },
  { kind: "surface", M: 120, deg: 120 },
  { kind: "volume", c: -7 },
  { kind: "surface", M: 20, deg: 75 },
  { kind: "volume", c: 30 },
];

const boundCurrentKP: KnowledgePointDef = {
  id: "bound-currents",
  title: t("Bound currents", "束缚电流"),
  explanation: t(
    `In a magnetized material, each atom is a tiny current loop. The **magnetization** $\\vec M$ is the magnetic moment per unit volume, in A/m. Just as polarization makes bound charges, magnetization makes **bound currents**:

$$\\vec K_b = \\vec M \\times \\hat n,\\qquad \\vec J_b = \\nabla \\times \\vec M.$$

Inside a uniformly magnetized block, neighbouring loops' currents cancel; at the surface they do not, leaving a sheet of current $K_b = M\\sin\\theta$, where $\\theta$ is the angle between $\\vec M$ and the outward normal. A rod magnetized along its axis has $K_b = M$ round its side, like a solenoid's winding, and none on its ends.

When $\\vec M$ varies, the cancellation inside fails too: for $\\vec M = (0,\\ cx,\\ 0)$, $\\vec J_b = c\\,\\hat z$.

> **Watch out.** The surface current involves $\\sin\\theta$, not $\\cos\\theta$: it is largest where $\\vec M$ runs **along** the surface, and zero where $\\vec M$ points straight out.`,
    `在磁化的材料中，每个原子都是一个微小的电流回路。**磁化强度** $\\vec M$ 是单位体积的磁矩，单位 A/m。正如极化产生束缚电荷，磁化产生**束缚电流**：

$$\\vec K_b = \\vec M \\times \\hat n,\\qquad \\vec J_b = \\nabla \\times \\vec M.$$

在均匀磁化的块体内，相邻回路的电流相互抵消；在表面则不能抵消，留下一层面电流 $K_b = M\\sin\\theta$，$\\theta$ 是 $\\vec M$ 与外法线的夹角。沿轴磁化的棒，侧面有 $K_b = M$，就像螺线管的绕组，两端则没有。

当 $\\vec M$ 变化时，内部的抵消也不完全：对 $\\vec M = (0,\\ cx,\\ 0)$，$\\vec J_b = c\\,\\hat z$。

> **注意。** 面电流含 $\\sin\\theta$ 而不是 $\\cos\\theta$：$\\vec M$ **沿**表面时最大，$\\vec M$ 垂直穿出表面时为零。`,
  ),
  generate(rng) {
    const f = rng.cycle(boundCurrentCases);
    if (f.kind === "volume") {
      return ask(
        t(
          `In a block the magnetization is $\\vec M = (0,\\ ${f.c}\\,x,\\ 0)\\ \\mathrm{kA/m}$, with $x$ in metres. What is the $z$ component of the bound volume current density, in kA/m²?`,
          `某块体内磁化强度为 $\\vec M = (0,\\ ${f.c}\\,x,\\ 0)\\ \\mathrm{kA/m}$，$x$ 以米为单位。束缚体电流密度的 $z$ 分量是多少（kA/m²）？`,
        ),
        f.c,
        "kA/m^2",
        [
          slip(
            -f.c,
            t(
              "$(\\nabla \\times \\vec M)_z = \\frac{\\partial M_y}{\\partial x} - \\frac{\\partial M_x}{\\partial y}$: the first term is positive.",
              "$(\\nabla \\times \\vec M)_z = \\frac{\\partial M_y}{\\partial x} - \\frac{\\partial M_x}{\\partial y}$：第一项为正。",
            ),
          ),
          slip(
            0,
            t("$\\vec M$ varies across the block, so neighbouring currents do not cancel.", "$\\vec M$ 在块体中变化，相邻电流不能抵消。"),
          ),
        ],
        t(
          `$\\vec J_b = \\nabla \\times \\vec M$, and only $\\frac{\\partial M_y}{\\partial x}$ is non-zero:

$$J_{b,z} = \\frac{\\partial M_y}{\\partial x} - \\frac{\\partial M_x}{\\partial y} = ${f.c} - 0 = ${sq(f.c, "kA/m^2")}.$$

**Check.** $\\nabla \\cdot \\vec J_b = 0$, as for any steady current: bound currents never pile up charge. ✓`,
          `$\\vec J_b = \\nabla \\times \\vec M$，只有 $\\frac{\\partial M_y}{\\partial x}$ 不为零：

$$J_{b,z} = \\frac{\\partial M_y}{\\partial x} - \\frac{\\partial M_x}{\\partial y} = ${f.c} - 0 = ${sq(f.c, "kA/m^2")}.$$

**检验。** $\\nabla \\cdot \\vec J_b = 0$，与任何稳恒电流一样：束缚电流从不堆积电荷。✓`,
        ),
      );
    }
    const sin = Math.sin((f.deg * Math.PI) / 180);
    const K = f.M * sin;
    return ask(
      t(
        `A magnet has a uniform magnetization of $${f.M}\\ \\mathrm{kA/m}$. At a point of its surface, $\\vec M$ makes an angle of $${f.deg}°$ with the outward normal. What is the size of the bound surface current there, in kA/m?`,
        `一块磁体有均匀的磁化强度 $${f.M}\\ \\mathrm{kA/m}$。在其表面某点，$\\vec M$ 与外法线成 $${f.deg}°$ 角。那里束缚面电流的大小是多少（kA/m）？`,
      ),
      K,
      "kA/m",
      [
        ...(f.deg !== 90
          ? [
              slip(
                f.M * Math.abs(Math.cos((f.deg * Math.PI) / 180)),
                t(
                  "$K_b = |\\vec M \\times \\hat n| = M\\sin\\theta$, not $\\cos\\theta$.",
                  "$K_b = |\\vec M \\times \\hat n| = M\\sin\\theta$，不是 $\\cos\\theta$。",
                ),
              ),
              slip(
                f.M,
                t("Only the part of $\\vec M$ along the surface makes a surface current.", "只有 $\\vec M$ 沿表面的部分产生面电流。"),
              ),
            ]
          : [
              slip(
                0,
                t(
                  "Where $\\vec M$ runs along the surface the bound current is largest, $K_b = M$.",
                  "$\\vec M$ 沿表面时束缚电流最大，$K_b = M$。",
                ),
              ),
            ]),
      ],
      t(
        `$$K_b = |\\vec M \\times \\hat n| = M\\sin\\theta = ${f.M} \\times \\sin ${f.deg}° \\approx ${sq(K, "kA/m")}.$$

It flows along the surface, perpendicular to both $\\vec M$ and $\\hat n$.

**Check.** Where $\\vec M$ points straight out of a face, $\\sin 0° = 0$ and no current flows; the side of a rod magnetized along its axis carries the full $M$. ✓`,
        `$$K_b = |\\vec M \\times \\hat n| = M\\sin\\theta = ${f.M} \\times \\sin ${f.deg}° \\approx ${sq(K, "kA/m")}.$$

它沿表面流动，与 $\\vec M$ 和 $\\hat n$ 都垂直。

**检验。** $\\vec M$ 垂直穿出端面时 $\\sin 0° = 0$，没有电流；沿轴磁化的棒，侧面承载全部的 $M$。✓`,
      ),
    );
  },
};

/** rodCases are a long rod magnetized along its axis: M in kA/m asking B inside, B in T asking M, or M with the rod's length in cm asking the total bound current. */
const rodCases: readonly (readonly ["B" | "M" | "I", number, number])[] = [
  ["B", 800, 0],
  ["M", 1.2, 0],
  ["I", 500, 5],
  ["B", 50, 0],
  ["M", 0.4, 0],
  ["I", 1000, 2],
  ["B", 1100, 0],
  ["M", 1.4, 0],
  ["I", 200, 10],
  ["B", 300, 0],
  ["M", 0.05, 0],
  ["I", 900, 3],
];

const rodKP: KnowledgePointDef = {
  id: "field-of-a-uniformly-magnetized-rod",
  title: t("The field of a uniformly magnetized rod", "均匀磁化棒的场"),
  explanation: t(
    `A long rod magnetized uniformly along its axis has no bound volume current, since $\\nabla \\times \\vec M = 0$, and a surface current $K_b = M$ circling its side. That is exactly a long solenoid with current per unit length $nI = M$. So inside, away from the ends,

$$B = \\mu_0M,$$

and outside, apart from near the ends, the field is nearly zero. The total bound current round a rod of length $L$ is $ML$.

A strong neodymium magnet has $M \\approx 10^6\\ \\mathrm{A/m}$, so $B \\approx 1.3\\ \\mathrm{T}$ inside: the bound current is like a million ampere-turns per metre, with no wire and no heating.

> **Watch out.** This holds for a long rod. A short magnet behaves like a short solenoid: its field inside is smaller, and outside it is the field of a dipole of moment $M \\times \\text{volume}$.`,
    `沿轴均匀磁化的长棒，$\\nabla \\times \\vec M = 0$，没有束缚体电流，只有绕侧面的面电流 $K_b = M$。这正是单位长度电流 $nI = M$ 的长螺线管。所以在内部、远离两端处，

$$B = \\mu_0M,$$

而外部除两端附近外，场几乎为零。长 $L$ 的棒上总的束缚电流为 $ML$。

强钕磁体的 $M \\approx 10^6\\ \\mathrm{A/m}$，所以内部 $B \\approx 1.3\\ \\mathrm{T}$：束缚电流相当于每米一百万安匝，却没有导线，也不发热。

> **注意。** 这只对长棒成立。短磁体像短螺线管：内部的场较小，外部是磁矩为 $M \\times$ 体积的偶极子的场。`,
  ),
  generate(rng) {
    const [what, v, Lcm] = rng.cycle(rodCases);
    if (what === "B") {
      const B = mu0 * v * 1000;
      return ask(
        t(
          `A long rod is magnetized uniformly along its axis, with $M = ${v}\\ \\mathrm{kA/m}$. What is the magnetic field inside it, far from the ends, in T? (${mu0Tex}.)`,
          `一根长棒沿轴均匀磁化，$M = ${v}\\ \\mathrm{kA/m}$。在其内部、远离两端处，磁场是多少（T）？（${mu0Tex}。）`,
        ),
        B,
        "T",
        [
          slip(
            B / 2,
            t(
              "The rod is like a long solenoid, $B = \\mu_0K_b$; $\\frac{\\mu_0K}{2}$ is a single flat sheet.",
              "棒就像长螺线管，$B = \\mu_0K_b$；$\\frac{\\mu_0K}{2}$ 是单块平板。",
            ),
          ),
          slip(B / 1000, t("Convert kA/m to A/m.", "要把 kA/m 化为 A/m。")),
        ],
        t(
          `The bound surface current is $K_b = M = ${s(v * 1000)}\\ \\mathrm{A/m}$ round the side, like a solenoid's winding. So

$$B = \\mu_0M = 4\\pi \\times 10^{-7} \\times ${s(v * 1000)} \\approx ${sq(B, "T")}.$$

**Check.** Strong permanent magnets reach about a tesla, with $M$ near $10^6\\ \\mathrm{A/m}$. ✓`,
          `侧面的束缚面电流为 $K_b = M = ${s(v * 1000)}\\ \\mathrm{A/m}$，就像螺线管的绕组。所以

$$B = \\mu_0M = 4\\pi \\times 10^{-7} \\times ${s(v * 1000)} \\approx ${sq(B, "T")}.$$

**检验。** 强永磁体的场可达约一特斯拉，$M$ 接近 $10^6\\ \\mathrm{A/m}$。✓`,
        ),
      );
    }
    if (what === "M") {
      const M = v / mu0 / 1000;
      return ask(
        t(
          `Inside a long rod magnetized along its axis, far from the ends, the field is $${v}\\ \\mathrm{T}$. What is its magnetization, in kA/m? (${mu0Tex}.)`,
          `沿轴磁化的长棒内部、远离两端处，场为 $${v}\\ \\mathrm{T}$。它的磁化强度是多少（kA/m）？（${mu0Tex}。）`,
        ),
        M,
        "kA/m",
        [
          slip((v * mu0) / 1000, t("$B = \\mu_0M$, so divide by $\\mu_0$.", "$B = \\mu_0M$，所以要除以 $\\mu_0$。")),
          slip(M * 2, t("A long rod has $B = \\mu_0M$, not $\\frac{\\mu_0M}{2}$.", "长棒中 $B = \\mu_0M$，不是 $\\frac{\\mu_0M}{2}$。")),
        ],
        t(
          `The rod acts as a solenoid with $nI = M$, so $B = \\mu_0M$ and

$$M = \\frac{B}{\\mu_0} = \\frac{${v}}{4\\pi \\times 10^{-7}} \\approx ${sq(M * 1000, "A/m")} = ${sq(M, "kA/m")}.$$

**Check.** A solenoid would need $${s(M * 1000)}$ ampere-turns per metre to match it. ✓`,
          `这根棒相当于 $nI = M$ 的螺线管，所以 $B = \\mu_0M$，

$$M = \\frac{B}{\\mu_0} = \\frac{${v}}{4\\pi \\times 10^{-7}} \\approx ${sq(M * 1000, "A/m")} = ${sq(M, "kA/m")}.$$

**检验。** 螺线管需要每米 $${s(M * 1000)}$ 安匝才能与之相当。✓`,
        ),
      );
    }
    const I = v * 1000 * (Lcm / 100);
    return ask(
      t(
        `A rod $${Lcm}\\ \\mathrm{cm}$ long is magnetized uniformly along its axis, with $M = ${v}\\ \\mathrm{kA/m}$. What is the total bound current circling its side, in A?`,
        `一根长 $${Lcm}\\ \\mathrm{cm}$ 的棒沿轴均匀磁化，$M = ${v}\\ \\mathrm{kA/m}$。绕其侧面的总束缚电流是多少（A）？`,
      ),
      I,
      "A",
      [
        slip(v * 1000, t("$K_b = M$ is per metre of length: multiply by the rod's length.", "$K_b = M$ 是每米长度的电流：要乘以棒长。")),
        slip(v * Lcm, t("Convert to A/m and metres.", "要化为 A/m 和米。")),
      ],
      t(
        `The surface current per unit length is $K_b = M = ${s(v * 1000)}\\ \\mathrm{A/m}$, so over the length $L$:

$$I_b = K_bL = ${s(v * 1000)} \\times ${Lcm / 100} = ${sq(I, "A")}.$$

**Check.** A coil of wire would need this many ampere-turns to give the same field. ✓`,
        `单位长度的面电流为 $K_b = M = ${s(v * 1000)}\\ \\mathrm{A/m}$，所以在长度 $L$ 上：

$$I_b = K_bL = ${s(v * 1000)} \\times ${Lcm / 100} = ${sq(I, "A")}.$$

**检验。** 用导线绕成的线圈需要这么多安匝才能产生同样的场。✓`,
      ),
    );
  },
};

/** magnetizationTopic is the topic of magnetic dipoles, magnetization and bound currents. */
export const magnetizationTopic: TopicDef = {
  id: "magnetization-and-bound-currents",
  title: t("Magnetization and bound currents", "磁化与束缚电流"),
  summary: t(
    "Magnetic dipole moments, magnetization M, and the bound currents K_b = M×n̂ and J_b = ∇×M it produces.",
    "磁偶极矩、磁化强度 M，以及它产生的束缚电流 K_b = M×n̂ 和 J_b = ∇×M。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["vector-potential"],
  encompasses: [],
  intro: t(
    `Every atom carries tiny currents: electrons orbiting and spinning. Each acts as a magnetic dipole, and in a magnetized material they line up. Their moment per unit volume is the magnetization.

The field of all these little loops equals the field of two ordinary current distributions: a bound surface current and a bound volume current. This is the magnetic twin of bound charge in a dielectric.

So a bar magnet is, as far as its field is concerned, a solenoid without wire.`,
    `每个原子都带有微小的电流：电子的轨道运动和自旋。每个都像一个磁偶极子，在磁化的材料中它们排列整齐。单位体积的磁矩就是磁化强度。

所有这些小回路的场，等于两种普通电流分布的场：束缚面电流和束缚体电流。这是电介质中束缚电荷在磁学中的孪生兄弟。

所以就其场而言，条形磁铁就是一个没有导线的螺线管。`,
  ),
  knowledgePoints: [loopMomentKP, boundCurrentKP, rodKP],
};

// The H field and linear magnetic materials

/** hCases are a wire's free current in A and a distance in cm, a solenoid's turns per metre and current in A, or a field B in T and H in kA/m in a material asking M. */
const hCases: readonly (
  | { readonly kind: "wire"; readonly I: number; readonly s: number }
  | { readonly kind: "solenoid"; readonly n: number; readonly I: number }
  | { readonly kind: "M"; readonly B: number; readonly H: number }
)[] = [
  { kind: "wire", I: 10, s: 2 },
  { kind: "M", B: 1.2, H: 0.5 },
  { kind: "solenoid", n: 2000, I: 1.5 },
  { kind: "wire", I: 50, s: 10 },
  { kind: "M", B: 0.8, H: 2 },
  { kind: "solenoid", n: 500, I: 4 },
  { kind: "wire", I: 2, s: 0.5 },
  { kind: "M", B: 1.5, H: 10 },
  { kind: "solenoid", n: 10000, I: 0.2 },
  { kind: "wire", I: 120, s: 25 },
  { kind: "M", B: 0.3, H: 0.1 },
  { kind: "solenoid", n: 800, I: 0.75 },
];

const hFieldKP: KnowledgePointDef = {
  id: "the-h-field",
  title: t("The H field", "磁场强度 H"),
  explanation: t(
    `Split the current into free current $\\vec J_f$, which flows in wires we control, and bound current $\\vec J_b = \\nabla \\times \\vec M$. Ampère's law $\\nabla \\times \\vec B = \\mu_0(\\vec J_f + \\nabla \\times \\vec M)$ rearranges to

$$\\nabla \\times \\vec H = \\vec J_f,\\qquad \\vec H = \\frac{\\vec B}{\\mu_0} - \\vec M.$$

In integral form, $\\oint \\vec H \\cdot \\mathrm{d}\\vec l = I_{f,\\text{enc}}$: only the free current counts, so with symmetry $\\vec H$ follows at once. Round a long wire, $H = \\frac{I}{2\\pi s}$ whatever material surrounds it; in a long solenoid, $H = nI$. Its unit is A/m, like $\\vec M$.

> **Watch out.** $\\vec H$ is set by free currents, but it is $\\vec B$ that pushes on moving charges. In a material $\\vec B = \\mu_0(\\vec H + \\vec M)$: do not forget either term.`,
    `把电流分为在我们控制的导线中流动的自由电流 $\\vec J_f$，和束缚电流 $\\vec J_b = \\nabla \\times \\vec M$。安培定律 $\\nabla \\times \\vec B = \\mu_0(\\vec J_f + \\nabla \\times \\vec M)$ 整理为

$$\\nabla \\times \\vec H = \\vec J_f,\\qquad \\vec H = \\frac{\\vec B}{\\mu_0} - \\vec M.$$

积分形式为 $\\oint \\vec H \\cdot \\mathrm{d}\\vec l = I_{f,\\text{enc}}$：只计自由电流，所以有对称性时立即得到 $\\vec H$。长直导线周围 $H = \\frac{I}{2\\pi s}$，不论周围是什么材料；长螺线管中 $H = nI$。单位是 A/m，与 $\\vec M$ 相同。

> **注意。** $\\vec H$ 由自由电流决定，但推动运动电荷的是 $\\vec B$。在材料中 $\\vec B = \\mu_0(\\vec H + \\vec M)$：两项都不要忘记。`,
  ),
  generate(rng) {
    const f = rng.cycle(hCases);
    if (f.kind === "wire") {
      const H = f.I / (2 * Math.PI * (f.s / 100));
      return ask(
        t(
          `A long straight wire carrying $${f.I}\\ \\mathrm{A}$ is embedded in a magnetic material. What is $H$ at $${f.s}\\ \\mathrm{cm}$ from the wire, in A/m?`,
          `一根通有 $${f.I}\\ \\mathrm{A}$ 电流的长直导线埋在一种磁性材料中。距导线 $${f.s}\\ \\mathrm{cm}$ 处的 $H$ 是多少（A/m）？`,
        ),
        H,
        "A/m",
        [
          slip(f.I / (f.s / 100), t("Divide by the circumference $2\\pi s$.", "要除以周长 $2\\pi s$。")),
          slip(f.I / (2 * Math.PI * f.s), t("Convert centimetres to metres.", "要把厘米化为米。")),
        ],
        t(
          `Only free current enters $\\oint \\vec H \\cdot \\mathrm{d}\\vec l = I_f$, so the material does not matter. Round a circle of radius $s$:

$$H = \\frac{I}{2\\pi s} = \\frac{${f.I}}{2\\pi \\times ${f.s / 100}} \\approx ${sq(H, "A/m")}.$$

**Check.** In vacuum $B = \\mu_0H$ would be $${s(mu0 * H * 1e6)}\\ \\mathrm{\\mu T}$; the material changes $\\vec B$, not $\\vec H$. ✓`,
          `只有自由电流进入 $\\oint \\vec H \\cdot \\mathrm{d}\\vec l = I_f$，所以材料无关紧要。沿半径 $s$ 的圆：

$$H = \\frac{I}{2\\pi s} = \\frac{${f.I}}{2\\pi \\times ${f.s / 100}} \\approx ${sq(H, "A/m")}.$$

**检验。** 在真空中 $B = \\mu_0H$ 为 $${s(mu0 * H * 1e6)}\\ \\mathrm{\\mu T}$；材料改变的是 $\\vec B$，不是 $\\vec H$。✓`,
        ),
      );
    }
    if (f.kind === "solenoid") {
      const H = f.n * f.I;
      return ask(
        t(
          `A long solenoid with $${f.n}$ turns per metre carries $${f.I}\\ \\mathrm{A}$ and is filled with an iron core. What is $H$ inside it, in A/m?`,
          `一个每米 $${f.n}$ 匝的长螺线管通有 $${f.I}\\ \\mathrm{A}$ 电流，内有铁芯。其内部的 $H$ 是多少（A/m）？`,
        ),
        H,
        "A/m",
        [slip(mu0 * H, t("$\\mu_0nI$ is $B$ in vacuum; $H = nI$ has no $\\mu_0$.", "$\\mu_0nI$ 是真空中的 $B$；$H = nI$ 不含 $\\mu_0$。"))],
        t(
          `An Ampère rectangle with one side inside, of length $L$, encloses free current $nLI$; outside $H \\approx 0$. So

$$H = nI = ${f.n} \\times ${f.I} = ${sq(H, "A/m")}.$$

**Check.** The iron does not change $H$; it multiplies $B$ by adding a large $\\vec M$. ✓`,
          `一边在内部、长 $L$ 的安培矩形回路包围自由电流 $nLI$；外部 $H \\approx 0$。所以

$$H = nI = ${f.n} \\times ${f.I} = ${sq(H, "A/m")}.$$

**检验。** 铁芯不改变 $H$；它通过增加很大的 $\\vec M$ 使 $B$ 成倍增大。✓`,
        ),
      );
    }
    const M = f.B / mu0 / 1000 - f.H;
    return ask(
      t(
        `In a piece of iron, $B = ${f.B}\\ \\mathrm{T}$ and $H = ${f.H}\\ \\mathrm{kA/m}$, in the same direction. What is the magnetization, in kA/m? (${mu0Tex}.)`,
        `在一块铁中，$B = ${f.B}\\ \\mathrm{T}$，$H = ${f.H}\\ \\mathrm{kA/m}$，两者同向。磁化强度是多少（kA/m）？（${mu0Tex}。）`,
      ),
      M,
      "kA/m",
      [
        slip(f.B / mu0 / 1000, t("$M = \\frac{B}{\\mu_0} - H$: subtract $H$.", "$M = \\frac{B}{\\mu_0} - H$：要减去 $H$。")),
        slip(
          f.B / mu0 / 1000 + f.H,
          t("$\\frac{B}{\\mu_0} = H + M$, so $M$ is the difference.", "$\\frac{B}{\\mu_0} = H + M$，所以 $M$ 是差值。"),
        ),
      ],
      t(
        `From $\\vec B = \\mu_0(\\vec H + \\vec M)$:

$$M = \\frac{B}{\\mu_0} - H = \\frac{${f.B}}{4\\pi \\times 10^{-7}} - ${s(f.H * 1000)} \\approx ${s(f.B / mu0)} - ${s(f.H * 1000)} \\approx ${sq(M, "kA/m")}.$$

**Check.** $M$ is ${M > 10 * f.H ? "far larger than $H$: almost all the field comes from the iron's aligned atoms" : "comparable to $H$"}. ✓`,
        `由 $\\vec B = \\mu_0(\\vec H + \\vec M)$：

$$M = \\frac{B}{\\mu_0} - H = \\frac{${f.B}}{4\\pi \\times 10^{-7}} - ${s(f.H * 1000)} \\approx ${s(f.B / mu0)} - ${s(f.H * 1000)} \\approx ${sq(M, "kA/m")}.$$

**检验。** $M$ ${M > 10 * f.H ? "远大于 $H$：场几乎全部来自铁中排列整齐的原子" : "与 $H$ 相当"}。✓`,
      ),
    );
  },
};

/** susceptibilityCases are a material (English and Chinese names, susceptibility χ) in a solenoid with turns per metre and current in A, asking M; or a soft-iron core of relative permeability μr with the current in mA, asking B. */
const susceptibilityCases: readonly (
  | { readonly kind: "M"; readonly en: string; readonly zh: string; readonly chi: number; readonly n: number; readonly I: number }
  | { readonly kind: "B"; readonly mur: number; readonly n: number; readonly mA: number }
)[] = [
  { kind: "M", en: "aluminium", zh: "铝", chi: 2.2e-5, n: 1000, I: 2 },
  { kind: "B", mur: 1000, n: 500, mA: 100 },
  { kind: "M", en: "bismuth", zh: "铋", chi: -1.66e-4, n: 2000, I: 5 },
  { kind: "B", mur: 4000, n: 200, mA: 50 },
  { kind: "M", en: "liquid oxygen", zh: "液氧", chi: 3.9e-3, n: 500, I: 4 },
  { kind: "B", mur: 200, n: 1000, mA: 400 },
  { kind: "M", en: "copper", zh: "铜", chi: -9.7e-6, n: 5000, I: 1 },
  { kind: "B", mur: 5000, n: 100, mA: 20 },
  { kind: "M", en: "platinum", zh: "铂", chi: 2.7e-4, n: 3000, I: 1.5 },
  { kind: "B", mur: 600, n: 800, mA: 250 },
  { kind: "M", en: "water", zh: "水", chi: -9e-6, n: 10000, I: 2 },
  { kind: "B", mur: 2500, n: 300, mA: 150 },
];

const susceptibilityKP: KnowledgePointDef = {
  id: "magnetic-susceptibility",
  title: t("Magnetic susceptibility", "磁化率"),
  explanation: t(
    `In most materials the magnetization is proportional to $\\vec H$:

$$\\vec M = \\chi_m\\vec H,\\qquad \\vec B = \\mu_0(1 + \\chi_m)\\vec H = \\mu_0\\mu_r\\vec H.$$

$\\chi_m$ is the **magnetic susceptibility**. For **paramagnets**, such as aluminium and oxygen, it is small and positive: $\\vec M$ lines up with $\\vec H$. For **diamagnets**, such as copper, bismuth and water, it is small and negative: $\\vec M$ points against $\\vec H$. Either way $|\\chi_m|$ is about $10^{-5}$, so the change in $B$ is tiny.

**Ferromagnets** like iron are different: $\\vec M$ depends on the history, not just on $\\vec H$. For soft iron below saturation, a large effective $\\mu_r$, hundreds to thousands, is a useful description.

> **Watch out.** A negative $\\chi_m$ gives a magnetization **opposite** to $\\vec H$. And $\\mu_r = 1 + \\chi_m$, so for a paramagnet $\\mu_r$ is only slightly above 1.`,
    `在大多数材料中，磁化强度正比于 $\\vec H$：

$$\\vec M = \\chi_m\\vec H,\\qquad \\vec B = \\mu_0(1 + \\chi_m)\\vec H = \\mu_0\\mu_r\\vec H.$$

$\\chi_m$ 是**磁化率**。**顺磁体**如铝和氧，磁化率小而为正：$\\vec M$ 与 $\\vec H$ 同向。**抗磁体**如铜、铋和水，磁化率小而为负：$\\vec M$ 与 $\\vec H$ 反向。无论哪种，$|\\chi_m|$ 都约为 $10^{-5}$，所以 $B$ 的变化很小。

像铁这样的**铁磁体**则不同：$\\vec M$ 取决于历史，而不只取决于 $\\vec H$。对未饱和的软铁，用一个几百到几千的有效 $\\mu_r$ 来描述很有用。

> **注意。** 负的 $\\chi_m$ 使磁化强度与 $\\vec H$ **反向**。并且 $\\mu_r = 1 + \\chi_m$，所以顺磁体的 $\\mu_r$ 只比 1 稍大。`,
  ),
  generate(rng) {
    const f = rng.cycle(susceptibilityCases);
    if (f.kind === "M") {
      const H = f.n * f.I;
      const M = f.chi * H;
      return ask(
        t(
          `A long solenoid with $${f.n}$ turns per metre carrying $${f.I}\\ \\mathrm{A}$ is filled with ${f.en}, of magnetic susceptibility $${s(f.chi)}$. What is the magnetization of the ${f.en}, in A/m? (Give a sign: positive along $\\vec H$.)`,
          `一个每米 $${f.n}$ 匝、通有 $${f.I}\\ \\mathrm{A}$ 电流的长螺线管中充满${f.zh}，其磁化率为 $${s(f.chi)}$。${f.zh}的磁化强度是多少（A/m）？（要给出符号：沿 $\\vec H$ 为正。）`,
        ),
        M,
        "A/m",
        [
          slip(
            -M,
            t(
              f.chi < 0 ? "A diamagnet's magnetization points against $\\vec H$." : "A paramagnet's magnetization points along $\\vec H$.",
              f.chi < 0 ? "抗磁体的磁化强度与 $\\vec H$ 反向。" : "顺磁体的磁化强度与 $\\vec H$ 同向。",
            ),
          ),
          slip(
            f.chi * mu0 * H,
            t(
              "$M = \\chi_mH$ with $H = nI$ in A/m, not $B$ in tesla.",
              "$M = \\chi_mH$，其中 $H = nI$ 以 A/m 为单位，不是以特斯拉为单位的 $B$。",
            ),
          ),
        ],
        t(
          `$H = nI = ${f.n} \\times ${f.I} = ${s(H)}\\ \\mathrm{A/m}$, so

$$M = \\chi_mH = ${s(f.chi)} \\times ${s(H)} \\approx ${sq(M, "A/m")}.$$

**Check.** ${f.chi < 0 ? `Negative: ${f.en} is diamagnetic, and $M$ points against $H$` : "Positive: the material is paramagnetic, and $M$ points along $H$"}; either way $M$ is tiny next to $H$. ✓`,
          `$H = nI = ${f.n} \\times ${f.I} = ${s(H)}\\ \\mathrm{A/m}$，所以

$$M = \\chi_mH = ${s(f.chi)} \\times ${s(H)} \\approx ${sq(M, "A/m")}.$$

**检验。** ${f.chi < 0 ? "为负：这种材料是抗磁体，$M$ 与 $H$ 反向" : "为正：这种材料是顺磁体，$M$ 与 $H$ 同向"}；无论哪种，$M$ 都远小于 $H$。✓`,
        ),
      );
    }
    const I = f.mA / 1000;
    const B = mu0 * f.mur * f.n * I;
    return ask(
      t(
        `A long solenoid with $${f.n}$ turns per metre carries $${f.mA}\\ \\mathrm{mA}$ and is filled with soft iron of relative permeability $${f.mur}$. What is the magnetic field inside, in mT? (${mu0Tex}.)`,
        `一个每米 $${f.n}$ 匝的长螺线管通有 $${f.mA}\\ \\mathrm{mA}$ 电流，内部充满相对磁导率为 $${f.mur}$ 的软铁。内部的磁场是多少（mT）？（${mu0Tex}。）`,
      ),
      B * 1000,
      "mT",
      [
        slip(mu0 * f.n * I * 1000, t("The iron multiplies the field by $\\mu_r$.", "铁芯使场增大为 $\\mu_r$ 倍。")),
        slip(B * 1e6, t("Convert milliamperes to amperes.", "要把毫安化为安培。")),
      ],
      t(
        `$H = nI = ${f.n} \\times ${I} = ${s(f.n * I)}\\ \\mathrm{A/m}$, and

$$B = \\mu_0\\mu_rH = 4\\pi \\times 10^{-7} \\times ${f.mur} \\times ${s(f.n * I)} \\approx ${sq(B, "T")} = ${sq(B * 1000, "mT")}.$$

**Check.** Without the iron the field would be only $${s(mu0 * f.n * I * 1000)}\\ \\mathrm{mT}$; this is why electromagnets have iron cores. ✓`,
        `$H = nI = ${f.n} \\times ${I} = ${s(f.n * I)}\\ \\mathrm{A/m}$，

$$B = \\mu_0\\mu_rH = 4\\pi \\times 10^{-7} \\times ${f.mur} \\times ${s(f.n * I)} \\approx ${sq(B, "T")} = ${sq(B * 1000, "mT")}.$$

**检验。** 没有铁芯时场只有 $${s(mu0 * f.n * I * 1000)}\\ \\mathrm{mT}$；这就是电磁铁要有铁芯的原因。✓`,
      ),
    );
  },
};

/** magneticBoundaryCases are relative permeabilities on each side of a boundary and the field line's angle in degrees from the normal on the first side. */
const magneticBoundaryCases: readonly (readonly [number, number, number])[] = [
  [1, 1000, 1],
  [1000, 1, 80],
  [1, 200, 5],
  [500, 1, 60],
  [1, 50, 10],
  [2000, 1, 85],
  [1, 4000, 0.5],
  [100, 1, 45],
  [1, 10, 20],
  [5000, 1, 89],
  [1, 300, 2],
  [50, 1, 30],
];

const magneticBoundaryKP: KnowledgePointDef = {
  id: "boundary-conditions-for-b-and-h",
  title: t("Boundary conditions for B and H", "B 与 H 的边界条件"),
  explanation: t(
    `At the boundary between two magnetic materials with no free surface current:

- $\\nabla \\cdot \\vec B = 0$ on a flat pillbox: the **normal component of $\\vec B$** is continuous, $\\mu_1H_{1\\perp} = \\mu_2H_{2\\perp}$.
- $\\oint \\vec H \\cdot \\mathrm{d}\\vec l = 0$ on a thin loop: the **tangential component of $\\vec H$** is continuous.

These are the magnetic twins of the conditions on $\\vec D$ and $\\vec E$, and the field lines bend the same way. With $\\theta$ from the normal,

$$\\frac{\\tan\\theta_2}{\\tan\\theta_1} = \\frac{\\mu_2}{\\mu_1}.$$

Since $\\mu_r$ for iron is in the thousands, a field line inside iron runs almost along the surface, and leaving it into air, it comes out almost **perpendicular** to the surface. Iron guides magnetic flux the way a wire guides current.

> **Watch out.** The ratio is of **tangents**, and the line bends away from the normal entering the material of larger permeability.`,
    `在两种磁性材料的界面上，若没有自由面电流：

- 在扁平盒上用 $\\nabla \\cdot \\vec B = 0$：**$\\vec B$ 的法向分量**连续，$\\mu_1H_{1\\perp} = \\mu_2H_{2\\perp}$。
- 在细回路上用 $\\oint \\vec H \\cdot \\mathrm{d}\\vec l = 0$：**$\\vec H$ 的切向分量**连续。

这是 $\\vec D$ 和 $\\vec E$ 条件在磁学中的孪生版本，磁感线也以同样的方式弯折。$\\theta$ 从法线量起，

$$\\frac{\\tan\\theta_2}{\\tan\\theta_1} = \\frac{\\mu_2}{\\mu_1}.$$

铁的 $\\mu_r$ 达几千，所以铁内的磁感线几乎沿表面走，从铁进入空气时，几乎**垂直**于表面穿出。铁引导磁通，就像导线引导电流。

> **注意。** 成比例的是**正切**；进入磁导率较大的材料时，磁感线偏离法线。`,
  ),
  generate(rng) {
    const [m1, m2, th1] = rng.cycle(magneticBoundaryCases);
    const rad = Math.PI / 180;
    const th2 = Math.atan((m2 / m1) * Math.tan(th1 * rad)) / rad;
    const name = (mu: number) => (mu === 1 ? t("air", "空气") : t(`iron of relative permeability $${mu}$`, `相对磁导率为 $${mu}$ 的铁`));
    return ask(
      t(
        `A magnetic field line passes from ${name(m1).en} into ${name(m2).en} across a flat boundary with no free current. It meets the boundary at $${th1}°$ from the normal. At what angle from the normal does it leave?`,
        `一条磁感线从${name(m1)["zh-CN"]}穿过平直界面进入${name(m2)["zh-CN"]}，界面上没有自由电流。它与法线成 $${th1}°$ 角到达界面。它以与法线成多大的角离开？`,
      ),
      th2,
      "°",
      [
        slip(
          Math.atan((m1 / m2) * Math.tan(th1 * rad)) / rad,
          t(
            "$\\tan\\theta_2 = \\frac{\\mu_2}{\\mu_1}\\tan\\theta_1$: the line bends away from the normal in the larger permeability.",
            "$\\tan\\theta_2 = \\frac{\\mu_2}{\\mu_1}\\tan\\theta_1$：在磁导率较大处磁感线偏离法线。",
          ),
        ),
        slip(
          th1,
          t("The tangential $H$ and normal $B$ are continuous, so the direction changes.", "切向 $H$ 和法向 $B$ 连续，所以方向会改变。"),
        ),
      ],
      t(
        `$B_\\perp$ and $H_\\parallel$ are continuous, so

$$\\tan\\theta_2 = \\frac{\\mu_2}{\\mu_1}\\tan\\theta_1 = \\frac{${m2}}{${m1}} \\times \\tan ${th1}° \\approx ${s(Math.tan(th2 * rad))},\\qquad \\theta_2 \\approx ${s(th2)}°.$$

**Check.** ${m2 > m1 ? "Entering iron, even a nearly normal line swings round to run nearly along the surface." : "Leaving iron, even a line nearly along the surface comes out nearly normal to it."} ✓`,
        `$B_\\perp$ 和 $H_\\parallel$ 连续，所以

$$\\tan\\theta_2 = \\frac{\\mu_2}{\\mu_1}\\tan\\theta_1 = \\frac{${m2}}{${m1}} \\times \\tan ${th1}° \\approx ${s(Math.tan(th2 * rad))},\\qquad \\theta_2 \\approx ${s(th2)}°.$$

**检验。** ${m2 > m1 ? "进入铁时，即使接近法线的磁感线也会转为几乎沿表面走。" : "离开铁时，即使几乎沿表面的磁感线也会几乎垂直于表面穿出。"}✓`,
      ),
    );
  },
};

/** hFieldTopic is the topic of the H field, susceptibility and permeability, and magnetic boundary conditions. */
export const hFieldTopic: TopicDef = {
  id: "h-field-and-linear-magnetic-materials",
  title: t("The H field and linear magnetic materials", "磁场强度 H 与线性磁介质"),
  summary: t(
    "H = B/μ₀ − M and ∮H·dl = I_f; paramagnets, diamagnets and iron; how B and H behave at a boundary.",
    "H = B/μ₀ − M 与 ∮H·dl = I_f；顺磁体、抗磁体与铁；B 和 H 在界面处的行为。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["magnetization-and-bound-currents"],
  encompasses: [],
  intro: t(
    `We control the current in the wires but not the bound currents of the atoms, which depend on the field they help to make. The auxiliary field $\\vec H$ has only free currents as its source, just as $\\vec D$ has only free charges.

In most materials the magnetization is proportional to $\\vec H$, with a tiny susceptibility, positive for paramagnets and negative for diamagnets. Iron is the great exception, multiplying the field by thousands.

At boundaries, the normal part of $\\vec B$ and the tangential part of $\\vec H$ carry across, and iron draws field lines into itself.`,
    `我们能控制导线中的电流，却控制不了原子的束缚电流，后者取决于它参与产生的场。辅助场 $\\vec H$ 只以自由电流为源，正如 $\\vec D$ 只以自由电荷为源。

在大多数材料中，磁化强度正比于 $\\vec H$，磁化率很小，顺磁体为正，抗磁体为负。铁是重要的例外，能把场增大几千倍。

在界面上，$\\vec B$ 的法向部分和 $\\vec H$ 的切向部分保持不变，铁会把磁感线吸入自身。`,
  ),
  knowledgePoints: [hFieldKP, susceptibilityKP, magneticBoundaryKP],
};

// Faraday's law in differential form

const curlingFigure = fig(
  graph({ xMax: 4, xStep: 0.5, yMin: 0, yMax: 0.6, yStep: 0.125, xName: "s/R", yName: "E", xLabelEvery: 2, yLabelEvery: 100 }, [
    {
      kind: "line",
      points: [
        [0, 0],
        [1, 0.5],
      ],
      accent: true,
    },
    { kind: "line", points: curve((x) => 0.5 / x, 1, 4), accent: true },
    { kind: "guide", at: [1, 0.5] },
  ]),
  "The induced electric field round a long solenoid whose field is changing, against distance from its axis in units of its radius R: rising linearly to a peak at s = R, then falling as 1/s outside, where the magnetic field is zero.",
  "磁场变化的长螺线管周围的感应电场随到轴距离（以半径 R 为单位）的变化：线性上升到 s = R 处的最大值，然后在磁场为零的外部按 1/s 下降。",
);

/** curlingCases are a solenoid radius R in cm, the rate of change of its field in T/s and a distance s in cm from its axis. */
const curlingCases: readonly (readonly [number, number, number])[] = [
  [5, 0.5, 2],
  [2, 2, 6],
  [10, 0.1, 5],
  [3, 5, 3],
  [4, 1.5, 12],
  [1, 20, 0.5],
  [8, 0.4, 20],
  [6, 3, 4],
  [2.5, 10, 1],
  [5, 0.8, 15],
  [12, 0.05, 6],
  [1.5, 50, 4.5],
];

const curlingKP: KnowledgePointDef = {
  id: "induced-electric-field-of-a-changing-field",
  title: t("The induced electric field of a changing field", "变化磁场的感应电场"),
  explanation: t(
    `Apply Stokes's theorem to Faraday's law, $\\oint \\vec E \\cdot \\mathrm{d}\\vec l = -\\frac{\\mathrm{d}\\Phi}{\\mathrm{d}t}$, round any small loop:

$$\\nabla \\times \\vec E = -\\frac{\\partial \\vec B}{\\partial t}.$$

A changing magnetic field makes an electric field that **curls**, with no charges at all. In a long solenoid whose uniform field $B$ changes, $\\vec E$ circles the axis; a circle of radius $s$ gives $2\\pi sE = \\left|\\frac{\\mathrm{d}\\Phi}{\\mathrm{d}t}\\right|$:

$$E = \\frac{s}{2}\\frac{\\mathrm{d}B}{\\mathrm{d}t}\\quad (s \\le R),\\qquad E = \\frac{R^2}{2s}\\frac{\\mathrm{d}B}{\\mathrm{d}t}\\quad (s \\ge R).$$

{{figure 0}}

> **Watch out.** Outside the solenoid $\\vec B$ is zero, yet $\\vec E$ is not: the loop still encloses the changing flux $\\pi R^2B$.`,
    `把斯托克斯定理用于法拉第定律 $\\oint \\vec E \\cdot \\mathrm{d}\\vec l = -\\frac{\\mathrm{d}\\Phi}{\\mathrm{d}t}$，对任意小回路：

$$\\nabla \\times \\vec E = -\\frac{\\partial \\vec B}{\\partial t}.$$

变化的磁场产生**有旋**的电场，完全不需要电荷。在均匀场 $B$ 变化的长螺线管中，$\\vec E$ 绕轴环绕；半径 $s$ 的圆给出 $2\\pi sE = \\left|\\frac{\\mathrm{d}\\Phi}{\\mathrm{d}t}\\right|$：

$$E = \\frac{s}{2}\\frac{\\mathrm{d}B}{\\mathrm{d}t}\\quad (s \\le R),\\qquad E = \\frac{R^2}{2s}\\frac{\\mathrm{d}B}{\\mathrm{d}t}\\quad (s \\ge R).$$

{{figure 0}}

> **注意。** 螺线管外 $\\vec B$ 为零，$\\vec E$ 却不为零：回路仍包围着变化的通量 $\\pi R^2B$。`,
  ),
  figures: [curlingFigure],
  generate(rng) {
    const [Rcm, dB, scm] = rng.cycle(curlingCases);
    const R = Rcm / 100;
    const sm = scm / 100;
    const inside = scm < Rcm;
    const E = inside ? (sm / 2) * dB : ((R * R) / (2 * sm)) * dB;
    return ask(
      t(
        `The uniform field inside a long solenoid of radius $${Rcm}\\ \\mathrm{cm}$ is increasing at $${dB}\\ \\mathrm{T/s}$. What is the size of the induced electric field $${scm}\\ \\mathrm{cm}$ from its axis, in mV/m?`,
        `半径 $${Rcm}\\ \\mathrm{cm}$ 的长螺线管内的均匀磁场以 $${dB}\\ \\mathrm{T/s}$ 增大。距其轴 $${scm}\\ \\mathrm{cm}$ 处感应电场的大小是多少（mV/m）？`,
      ),
      E * 1000,
      "mV/m",
      inside
        ? [
            slip(
              sm * dB * 1000,
              t(
                "$2\\pi sE = \\pi s^2\\frac{\\mathrm{d}B}{\\mathrm{d}t}$ gives $E = \\frac{s}{2}\\frac{\\mathrm{d}B}{\\mathrm{d}t}$.",
                "$2\\pi sE = \\pi s^2\\frac{\\mathrm{d}B}{\\mathrm{d}t}$ 给出 $E = \\frac{s}{2}\\frac{\\mathrm{d}B}{\\mathrm{d}t}$。",
              ),
            ),
            slip(
              ((R * R) / (2 * sm)) * dB * 1000,
              t("Inside, the loop encloses flux $\\pi s^2B$ only.", "在内部，回路只包围通量 $\\pi s^2B$。"),
            ),
          ]
        : [
            slip(
              0,
              t(
                "$\\vec B = 0$ outside, but the loop still encloses the changing flux, so $\\vec E \\ne 0$.",
                "外部 $\\vec B = 0$，但回路仍包围变化的通量，所以 $\\vec E \\ne 0$。",
              ),
            ),
            slip(
              (sm / 2) * dB * 1000,
              t("Outside, the enclosed flux is $\\pi R^2B$, not $\\pi s^2B$.", "在外部，包围的通量是 $\\pi R^2B$，不是 $\\pi s^2B$。"),
            ),
          ],
      t(
        `A circle of radius $s$ encloses flux $${inside ? "\\pi s^2B" : "\\pi R^2B"}$. Faraday's law, $2\\pi sE = ${inside ? "\\pi s^2" : "\\pi R^2"}\\frac{\\mathrm{d}B}{\\mathrm{d}t}$, gives

$$E = ${inside ? "\\frac{s}{2}" : "\\frac{R^2}{2s}"}\\frac{\\mathrm{d}B}{\\mathrm{d}t} = ${inside ? `\\frac{${sm}}{2}` : `\\frac{${R}^2}{2 \\times ${sm}}`} \\times ${dB} \\approx ${sq(E * 1000, "mV/m")}.$$

**Check.** At $s = R$ both formulas agree on $\\frac{R}{2}\\frac{\\mathrm{d}B}{\\mathrm{d}t} = ${s((R / 2) * dB * 1000)}\\ \\mathrm{mV/m}$, the largest value. ✓`,
        `半径 $s$ 的圆包围通量 $${inside ? "\\pi s^2B" : "\\pi R^2B"}$。法拉第定律 $2\\pi sE = ${inside ? "\\pi s^2" : "\\pi R^2"}\\frac{\\mathrm{d}B}{\\mathrm{d}t}$ 给出

$$E = ${inside ? "\\frac{s}{2}" : "\\frac{R^2}{2s}"}\\frac{\\mathrm{d}B}{\\mathrm{d}t} = ${inside ? `\\frac{${sm}}{2}` : `\\frac{${R}^2}{2 \\times ${sm}}`} \\times ${dB} \\approx ${sq(E * 1000, "mV/m")}.$$

**检验。** 在 $s = R$ 处两个公式都给出 $\\frac{R}{2}\\frac{\\mathrm{d}B}{\\mathrm{d}t} = ${s((R / 2) * dB * 1000)}\\ \\mathrm{mV/m}$，是最大值。✓`,
      ),
    );
  },
};

/** discCases are a disc's radius in cm, the field in T and its rotation in revolutions per second, and a load resistance in Ω (0 to ask the emf). */
const discCases: readonly (readonly [number, number, number, number])[] = [
  [10, 0.5, 20, 0],
  [5, 1, 50, 0.01],
  [20, 0.2, 10, 0],
  [15, 1.5, 30, 0.05],
  [8, 0.8, 100, 0],
  [25, 0.1, 5, 0.002],
  [12, 2, 25, 0],
  [30, 0.3, 15, 0.1],
  [4, 1.2, 200, 0],
  [50, 0.05, 3, 0.001],
  [6, 0.6, 60, 0],
  [18, 1, 40, 0.02],
];

const discKP: KnowledgePointDef = {
  id: "the-faraday-disc",
  title: t("The Faraday disc", "法拉第圆盘"),
  explanation: t(
    `In general the emf round a circuit is the work per unit charge done by the force on the charges:

$$\\mathcal{E} = \\oint \\left(\\vec E + \\vec v \\times \\vec B\\right) \\cdot \\mathrm{d}\\vec l.$$

When conductors move through a steady field, only the $\\vec v \\times \\vec B$ part acts. In a **Faraday disc**, a metal disc of radius $R$ spins at angular speed $\\omega$ in a uniform field $B$ along its axis. A charge at radius $r$ moves at $v = \\omega r$ and feels $vB$ along the radius, so between the axle and the rim

$$\\mathcal{E} = \\int_0^R \\omega rB\\,\\mathrm{d}r = \\tfrac12 B\\omega R^2.$$

Sliding contacts at the axle and the rim draw a steady direct current. This is the **homopolar generator**.

> **Watch out.** $\\omega = 2\\pi f$ when the rotation is given in revolutions per second; and the $\\frac12$ comes from the speed growing from zero at the axle.`,
    `一般来说，回路的电动势是作用在电荷上的力对单位电荷所做的功：

$$\\mathcal{E} = \\oint \\left(\\vec E + \\vec v \\times \\vec B\\right) \\cdot \\mathrm{d}\\vec l.$$

导体在稳定场中运动时，只有 $\\vec v \\times \\vec B$ 部分起作用。在**法拉第圆盘**中，半径 $R$ 的金属圆盘在沿其轴的均匀场 $B$ 中以角速度 $\\omega$ 转动。半径 $r$ 处的电荷以 $v = \\omega r$ 运动，沿半径方向受到 $vB$，所以轴与边缘之间

$$\\mathcal{E} = \\int_0^R \\omega rB\\,\\mathrm{d}r = \\tfrac12 B\\omega R^2.$$

轴和边缘上的滑动触点引出稳定的直流电。这就是**单极发电机**。

> **注意。** 转速以每秒转数给出时 $\\omega = 2\\pi f$；因子 $\\frac12$ 来自速率从轴处的零开始增大。`,
  ),
  generate(rng) {
    const [Rcm, B, f, load] = rng.cycle(discCases);
    const R = Rcm / 100;
    const w = 2 * Math.PI * f;
    const emf = 0.5 * B * w * R * R;
    if (load === 0) {
      return ask(
        t(
          `A copper disc of radius $${Rcm}\\ \\mathrm{cm}$ spins at $${f}$ revolutions per second in a uniform field of $${B}\\ \\mathrm{T}$ along its axis. What emf appears between its axle and its rim, in mV?`,
          `半径 $${Rcm}\\ \\mathrm{cm}$ 的铜圆盘在沿其轴、大小为 $${B}\\ \\mathrm{T}$ 的均匀场中以每秒 $${f}$ 转的转速转动。其轴与边缘之间的电动势是多少（mV）？`,
        ),
        emf * 1000,
        "mV",
        [
          slip(
            2 * emf * 1000,
            t(
              "The speed grows from zero at the axle: $\\mathcal{E} = \\frac12B\\omega R^2$.",
              "速率从轴处的零开始增大：$\\mathcal{E} = \\frac12B\\omega R^2$。",
            ),
          ),
          slip(
            0.5 * B * f * R * R * 1000,
            t(
              "Convert revolutions per second to radians per second: $\\omega = 2\\pi f$.",
              "要把每秒转数化为每秒弧度：$\\omega = 2\\pi f$。",
            ),
          ),
        ],
        t(
          `$\\omega = 2\\pi \\times ${f} \\approx ${s(w)}\\ \\mathrm{rad/s}$. Integrating $vB = \\omega rB$ from the axle to the rim:

$$\\mathcal{E} = \\tfrac12B\\omega R^2 = \\tfrac12 \\times ${B} \\times ${s(w)} \\times ${R}^2 \\approx ${sq(emf * 1000, "mV")}.$$

**Check.** In one turn the radius sweeps area $\\pi R^2$, cutting flux $B\\pi R^2$; times $f$ turns per second gives $B\\pi R^2f = \\frac12B\\omega R^2$. ✓`,
          `$\\omega = 2\\pi \\times ${f} \\approx ${s(w)}\\ \\mathrm{rad/s}$。从轴到边缘对 $vB = \\omega rB$ 积分：

$$\\mathcal{E} = \\tfrac12B\\omega R^2 = \\tfrac12 \\times ${B} \\times ${s(w)} \\times ${R}^2 \\approx ${sq(emf * 1000, "mV")}.$$

**检验。** 每转一圈，半径扫过面积 $\\pi R^2$，切割通量 $B\\pi R^2$；乘以每秒 $f$ 转得 $B\\pi R^2f = \\frac12B\\omega R^2$。✓`,
        ),
      );
    }
    const I = emf / load;
    return ask(
      t(
        `A copper disc of radius $${Rcm}\\ \\mathrm{cm}$ spins at $${f}$ revolutions per second in a uniform field of $${B}\\ \\mathrm{T}$ along its axis. Sliding contacts at the axle and rim connect it to a circuit of total resistance $${load}\\ \\Omega$. What current flows, in A?`,
        `半径 $${Rcm}\\ \\mathrm{cm}$ 的铜圆盘在沿其轴、大小为 $${B}\\ \\mathrm{T}$ 的均匀场中以每秒 $${f}$ 转的转速转动。轴和边缘上的滑动触点把它接入总电阻为 $${load}\\ \\Omega$ 的电路。电流是多少（A）？`,
      ),
      I,
      "A",
      [
        slip(
          2 * I,
          t(
            "The speed grows from zero at the axle: $\\mathcal{E} = \\frac12B\\omega R^2$.",
            "速率从轴处的零开始增大：$\\mathcal{E} = \\frac12B\\omega R^2$。",
          ),
        ),
        slip(
          (0.5 * B * f * R * R) / load,
          t(
            "Convert revolutions per second to radians per second: $\\omega = 2\\pi f$.",
            "要把每秒转数化为每秒弧度：$\\omega = 2\\pi f$。",
          ),
        ),
      ],
      t(
        `$\\omega = 2\\pi \\times ${f} \\approx ${s(w)}\\ \\mathrm{rad/s}$, so the emf is

$$\\mathcal{E} = \\tfrac12B\\omega R^2 = \\tfrac12 \\times ${B} \\times ${s(w)} \\times ${R}^2 \\approx ${sq(emf, "V")},$$

and the current is $I = \\frac{\\mathcal{E}}{R_{\\text{load}}} = \\frac{${s(emf)}}{${load}} \\approx ${sq(I, "A")}$.

**Check.** Homopolar generators give small voltages and large currents; the resistance must be tiny for a useful current. ✓`,
        `$\\omega = 2\\pi \\times ${f} \\approx ${s(w)}\\ \\mathrm{rad/s}$，所以电动势为

$$\\mathcal{E} = \\tfrac12B\\omega R^2 = \\tfrac12 \\times ${B} \\times ${s(w)} \\times ${R}^2 \\approx ${sq(emf, "V")},$$

电流 $I = \\frac{\\mathcal{E}}{R_{\\text{负载}}} = \\frac{${s(emf)}}{${load}} \\approx ${sq(I, "A")}$。

**检验。** 单极发电机电压小、电流大；电阻必须很小才有可观的电流。✓`,
      ),
    );
  },
};

/** betatronCases are an orbit radius in cm and the rate of change of the field averaged over it in T/s, asking the energy gained per turn or the force on the electron. */
const betatronCases: readonly (readonly [number, number, "energy" | "force"])[] = [
  [50, 100, "energy"],
  [20, 500, "force"],
  [80, 50, "energy"],
  [10, 2000, "force"],
  [100, 200, "energy"],
  [30, 300, "force"],
  [40, 800, "energy"],
  [60, 120, "force"],
  [15, 1000, "energy"],
  [90, 40, "force"],
  [25, 600, "energy"],
  [70, 250, "force"],
];

const betatronKP: KnowledgePointDef = {
  id: "the-betatron",
  title: t("The betatron", "电子感应加速器"),
  explanation: t(
    `A **betatron** accelerates electrons round a circular orbit with no electrodes at all, using only the curling electric field of a changing magnetic field. If the field averaged over the orbit's disc changes at $\\frac{\\mathrm{d}\\bar B}{\\mathrm{d}t}$, the flux through the orbit of radius $r$ changes at $\\pi r^2\\frac{\\mathrm{d}\\bar B}{\\mathrm{d}t}$, so on each turn an electron gains

$$\\Delta K = e\\,\\pi r^2\\frac{\\mathrm{d}\\bar B}{\\mathrm{d}t},$$

that is $\\pi r^2\\frac{\\mathrm{d}\\bar B}{\\mathrm{d}t}$ electronvolts. Along the orbit the induced field is $E = \\frac{r}{2}\\frac{\\mathrm{d}\\bar B}{\\mathrm{d}t}$, pushing with force $eE$.

To keep the radius fixed as the electrons speed up, the field **at** the orbit must be half the average field inside it, the **betatron condition** $B_{\\text{orbit}} = \\frac12\\bar B$.

> **Watch out.** The energy per turn in electronvolts equals the emf round one turn in volts; multiply by the number of turns for the total.`,
    `**电子感应加速器**完全不用电极，只利用变化磁场产生的有旋电场，使电子沿圆形轨道加速。若轨道所围圆盘上的平均磁场以 $\\frac{\\mathrm{d}\\bar B}{\\mathrm{d}t}$ 变化，穿过半径 $r$ 的轨道的通量以 $\\pi r^2\\frac{\\mathrm{d}\\bar B}{\\mathrm{d}t}$ 变化，所以电子每转一圈获得

$$\\Delta K = e\\,\\pi r^2\\frac{\\mathrm{d}\\bar B}{\\mathrm{d}t},$$

即 $\\pi r^2\\frac{\\mathrm{d}\\bar B}{\\mathrm{d}t}$ 电子伏特。沿轨道的感应电场为 $E = \\frac{r}{2}\\frac{\\mathrm{d}\\bar B}{\\mathrm{d}t}$，推动力为 $eE$。

为使电子加速时轨道半径不变，轨道**处**的磁场必须是轨道内平均磁场的一半，即**电子感应加速器条件** $B_{\\text{轨道}} = \\frac12\\bar B$。

> **注意。** 以电子伏特计的每圈能量，等于以伏特计的一圈电动势；乘以圈数得总能量。`,
  ),
  generate(rng) {
    const [rcm, dB, what] = rng.cycle(betatronCases);
    const r = rcm / 100;
    if (what === "energy") {
      const eV = Math.PI * r * r * dB;
      return ask(
        t(
          `In a betatron the electrons circle at radius $${rcm}\\ \\mathrm{cm}$, and the magnetic field averaged over the orbit's disc rises at $${dB}\\ \\mathrm{T/s}$. How much energy does an electron gain per turn, in eV?`,
          `电子感应加速器中电子在半径 $${rcm}\\ \\mathrm{cm}$ 处环行，轨道所围圆盘上的平均磁场以 $${dB}\\ \\mathrm{T/s}$ 增大。电子每转一圈获得多少能量（eV）？`,
        ),
        eV,
        "eV",
        [
          slip(
            2 * Math.PI * r * dB,
            t(
              "The emf uses the flux through the orbit, area $\\pi r^2$, not its circumference.",
              "电动势用的是穿过轨道的通量，面积为 $\\pi r^2$，不是周长。",
            ),
          ),
          slip(
            (r / 2) * dB,
            t(
              "$\\frac{r}{2}\\frac{\\mathrm{d}\\bar B}{\\mathrm{d}t}$ is the field; multiply by the circumference $2\\pi r$.",
              "$\\frac{r}{2}\\frac{\\mathrm{d}\\bar B}{\\mathrm{d}t}$ 是场；要乘以周长 $2\\pi r$。",
            ),
          ),
        ],
        t(
          `The emf round one turn is the rate of change of flux:

$$\\mathcal{E} = \\pi r^2\\frac{\\mathrm{d}\\bar B}{\\mathrm{d}t} = \\pi \\times ${r}^2 \\times ${dB} \\approx ${sq(eV, "V")},$$

so each turn gives the electron $e\\mathcal{E} \\approx ${sq(eV, "eV")}$.

**Check.** Small per turn, but the electrons make hundreds of thousands of turns while the field rises, reaching millions of electronvolts. ✓`,
          `一圈的电动势等于通量的变化率：

$$\\mathcal{E} = \\pi r^2\\frac{\\mathrm{d}\\bar B}{\\mathrm{d}t} = \\pi \\times ${r}^2 \\times ${dB} \\approx ${sq(eV, "V")},$$

所以每圈电子获得 $e\\mathcal{E} \\approx ${sq(eV, "eV")}$。

**检验。** 每圈很少，但在磁场上升期间电子转几十万圈，能量可达数百万电子伏特。✓`,
        ),
      );
    }
    const E = (r / 2) * dB;
    const F = 1.6e-19 * E;
    return ask(
      t(
        `In a betatron the electrons circle at radius $${rcm}\\ \\mathrm{cm}$, and the magnetic field averaged over the orbit's disc rises at $${dB}\\ \\mathrm{T/s}$. What force does the induced electric field exert on an electron along its orbit? ($e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$.)`,
        `电子感应加速器中电子在半径 $${rcm}\\ \\mathrm{cm}$ 处环行，轨道所围圆盘上的平均磁场以 $${dB}\\ \\mathrm{T/s}$ 增大。感应电场沿轨道对电子的作用力是多少？（$e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$。）`,
      ),
      F,
      "N",
      [
        slip(
          2 * F,
          t(
            "$2\\pi rE = \\pi r^2\\frac{\\mathrm{d}\\bar B}{\\mathrm{d}t}$ gives $E = \\frac{r}{2}\\frac{\\mathrm{d}\\bar B}{\\mathrm{d}t}$.",
            "$2\\pi rE = \\pi r^2\\frac{\\mathrm{d}\\bar B}{\\mathrm{d}t}$ 给出 $E = \\frac{r}{2}\\frac{\\mathrm{d}\\bar B}{\\mathrm{d}t}$。",
          ),
        ),
        slip(
          1.6e-19 * Math.PI * r * r * dB,
          t(
            "$\\pi r^2\\frac{\\mathrm{d}\\bar B}{\\mathrm{d}t}$ is the emf; divide by the circumference for the field.",
            "$\\pi r^2\\frac{\\mathrm{d}\\bar B}{\\mathrm{d}t}$ 是电动势；除以周长才是场。",
          ),
        ),
      ],
      t(
        `Faraday's law round the orbit, $2\\pi rE = \\pi r^2\\frac{\\mathrm{d}\\bar B}{\\mathrm{d}t}$, gives $E = \\frac{r}{2}\\frac{\\mathrm{d}\\bar B}{\\mathrm{d}t} = \\frac{${r}}{2} \\times ${dB} = ${s(E)}\\ \\mathrm{V/m}$. Then

$$F = eE = 1.6 \\times 10^{-19} \\times ${s(E)} \\approx ${sq(F, "N")}.$$

**Check.** Over one turn this force does work $F \\cdot 2\\pi r \\approx ${s(F * 2 * Math.PI * r)}\\ \\mathrm{J}$, which is $${s(Math.PI * r * r * dB)}\\ \\mathrm{eV}$, the emf of one turn. ✓`,
        `沿轨道用法拉第定律，$2\\pi rE = \\pi r^2\\frac{\\mathrm{d}\\bar B}{\\mathrm{d}t}$，得 $E = \\frac{r}{2}\\frac{\\mathrm{d}\\bar B}{\\mathrm{d}t} = \\frac{${r}}{2} \\times ${dB} = ${s(E)}\\ \\mathrm{V/m}$。于是

$$F = eE = 1.6 \\times 10^{-19} \\times ${s(E)} \\approx ${sq(F, "N")}.$$

**检验。** 一圈中这个力做功 $F \\cdot 2\\pi r \\approx ${s(F * 2 * Math.PI * r)}\\ \\mathrm{J}$，即 $${s(Math.PI * r * r * dB)}\\ \\mathrm{eV}$，正是一圈的电动势。✓`,
      ),
    );
  },
};

/** faradayDifferential is the topic of Faraday's law at a point, ∇×E = −∂B/∂t, and emf from moving conductors. */
export const faradayDifferential: TopicDef = {
  id: "faradays-law-in-differential-form",
  title: t("Faraday's law in differential form", "微分形式的法拉第定律"),
  summary: t(
    "∇×E = −∂B/∂t: the curling electric field of a changing field, the Faraday disc, and the betatron.",
    "∇×E = −∂B/∂t：变化磁场的有旋电场、法拉第圆盘与电子感应加速器。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["faradays-law-with-calculus", "amperes-law-in-differential-form"],
  encompasses: [],
  intro: t(
    `In electrostatics the electric field has no curl. Faraday's discovery, written at a point, says that this fails whenever the magnetic field changes: $\\nabla \\times \\vec E = -\\partial \\vec B/\\partial t$.

The induced electric field is real: it pushes charges round closed paths with no battery and no charges as its source, even where the magnetic field itself is zero.

Emf can also come from conductors moving through a steady field, through the magnetic part of the Lorentz force. The Faraday disc and the betatron show the two mechanisms at work.`,
    `在静电学中，电场没有旋度。法拉第的发现写在一点上就是：只要磁场变化，这一点就不再成立，$\\nabla \\times \\vec E = -\\partial \\vec B/\\partial t$。

感应电场是真实的：它沿闭合路径推动电荷，既不需要电池，也不以电荷为源，甚至在磁场本身为零的地方也存在。

电动势也可以来自导体在稳定场中的运动，即洛伦兹力的磁场部分。法拉第圆盘和电子感应加速器展示了这两种机制。`,
  ),
  knowledgePoints: [curlingKP, discKP, betatronKP],
};

// Energy in electromagnetic fields

/** sphereEnergyCases are a charge in nC on a conducting shell or spread through a ball, of radius R in cm. */
const sphereEnergyCases: readonly (readonly ["shell" | "ball", number, number])[] = [
  ["shell", 10, 5],
  ["ball", 20, 10],
  ["shell", 50, 20],
  ["ball", 5, 2],
  ["shell", 100, 50],
  ["ball", 40, 8],
  ["shell", 2, 1],
  ["ball", 100, 30],
  ["shell", 30, 3],
  ["ball", 8, 4],
  ["shell", 15, 12],
  ["ball", 60, 15],
];

const sphereEnergyKP: KnowledgePointDef = {
  id: "energy-of-a-charged-sphere",
  title: t("The energy of a charged sphere", "带电球的能量"),
  explanation: t(
    `The work needed to assemble a charge distribution is stored in its field, with energy density $\\frac{\\varepsilon_0}{2}E^2$:

$$U = \\frac{\\varepsilon_0}{2}\\int E^2\\,\\mathrm{d}V.$$

For a charge $Q$ on a thin spherical shell of radius $R$, the field is zero inside and $\\frac{kQ}{r^2}$ outside. Integrating over shells of area $4\\pi r^2$ from $R$ to infinity:

$$U_{\\text{shell}} = \\frac{kQ^2}{2R}.$$

For the same charge spread evenly through a ball, there is extra field inside, $\\frac{kQr}{R^3}$, and

$$U_{\\text{ball}} = \\frac{3}{5}\\frac{kQ^2}{R}.$$

> **Watch out.** The factor is $\\frac12$ for a shell and $\\frac35$ for a ball; neither is $\\frac{kQ^2}{R}$, which counts every pair of charges twice.`,
    `组装一个电荷分布所需的功储存在它的场中，能量密度为 $\\frac{\\varepsilon_0}{2}E^2$：

$$U = \\frac{\\varepsilon_0}{2}\\int E^2\\,\\mathrm{d}V.$$

对半径 $R$ 的薄球壳上的电荷 $Q$，内部场为零，外部为 $\\frac{kQ}{r^2}$。对面积 $4\\pi r^2$ 的球层从 $R$ 积分到无穷远：

$$U_{\\text{球壳}} = \\frac{kQ^2}{2R}.$$

同样的电荷均匀分布在球体中时，内部多了场 $\\frac{kQr}{R^3}$，

$$U_{\\text{球体}} = \\frac{3}{5}\\frac{kQ^2}{R}.$$

> **注意。** 球壳的因子是 $\\frac12$，球体是 $\\frac35$；都不是 $\\frac{kQ^2}{R}$，那样把每对电荷算了两次。`,
  ),
  generate(rng) {
    const [what, qn, Rcm] = rng.cycle(sphereEnergyCases);
    const Q = qn * 1e-9;
    const R = Rcm / 100;
    const base = (k * Q * Q) / R;
    const shell = what === "shell";
    const U = shell ? base / 2 : (3 / 5) * base;
    return ask(
      t(
        shell
          ? `A charge of $${qn}\\ \\mathrm{nC}$ sits on a thin metal sphere of radius $${Rcm}\\ \\mathrm{cm}$. How much energy is stored in its field, in µJ? (${kTex}.)`
          : `A charge of $${qn}\\ \\mathrm{nC}$ is spread evenly through a ball of radius $${Rcm}\\ \\mathrm{cm}$. How much energy is stored in its field, in µJ? (${kTex}.)`,
        shell
          ? `一个 $${qn}\\ \\mathrm{nC}$ 的电荷分布在半径 $${Rcm}\\ \\mathrm{cm}$ 的薄金属球面上。它的场中储存了多少能量（µJ）？（${kTex}。）`
          : `一个 $${qn}\\ \\mathrm{nC}$ 的电荷均匀分布在半径 $${Rcm}\\ \\mathrm{cm}$ 的球体中。它的场中储存了多少能量（µJ）？（${kTex}。）`,
      ),
      U * 1e6,
      "µJ",
      [
        slip(
          base * 1e6,
          t(
            "$\\frac{kQ^2}{R}$ counts each pair twice; the energy has a factor less than 1.",
            "$\\frac{kQ^2}{R}$ 把每对电荷算了两次；能量有一个小于 1 的因子。",
          ),
        ),
        slip(
          shell ? (3 / 5) * base * 1e6 : (base / 2) * 1e6,
          t(
            shell
              ? "$\\frac35$ is for a uniform ball; a shell has no field inside, giving $\\frac12$."
              : "$\\frac12$ is for a shell; a ball also has field inside, giving $\\frac35$.",
            shell ? "$\\frac35$ 是均匀球体的；球壳内部没有场，得 $\\frac12$。" : "$\\frac12$ 是球壳的；球体内部也有场，得 $\\frac35$。",
          ),
        ),
      ],
      t(
        `${shell ? "The field is zero inside the shell, so all the energy lies outside:" : "The energy lies both outside the ball and inside it:"}

$$U = ${shell ? "\\frac{kQ^2}{2R}" : "\\frac{3}{5}\\frac{kQ^2}{R}"} = ${shell ? "\\frac12" : "\\frac35"} \\times \\frac{8.99 \\times 10^{9} \\times (${s(Q)})^2}{${R}} \\approx ${sq(U * 1e6, "µJ")}.$$

**Check.** ${shell ? "The ball's energy would be $\\frac{6}{5}$ of this: concentrating the charge on the surface costs less." : "The shell's energy would be $\\frac{5}{6}$ of this: the extra field inside the ball adds energy."} ✓`,
        `${shell ? "球壳内部场为零，所以能量全部在外部：" : "能量既在球外，也在球内："}

$$U = ${shell ? "\\frac{kQ^2}{2R}" : "\\frac{3}{5}\\frac{kQ^2}{R}"} = ${shell ? "\\frac12" : "\\frac35"} \\times \\frac{8.99 \\times 10^{9} \\times (${s(Q)})^2}{${R}} \\approx ${sq(U * 1e6, "µJ")}.$$

**检验。** ${shell ? "球体的能量是这个的 $\\frac{6}{5}$：电荷集中在表面上所需的能量更少。" : "球壳的能量是这个的 $\\frac{5}{6}$：球体内部额外的场增加了能量。"}✓`,
      ),
    );
  },
};

/** densityFieldCases are an electric field in kV/m and a magnetic field in mT at a point (either may be 0). */
const densityFieldCases: readonly (readonly [number, number])[] = [
  [1000, 0],
  [0, 100],
  [300, 1],
  [3000, 0],
  [0, 1000],
  [100, 10],
  [500, 0],
  [0, 20],
  [3000, 10],
  [10000, 0],
  [0, 500],
  [600, 2],
];

const densityFieldKP: KnowledgePointDef = {
  id: "energy-density-of-electric-and-magnetic-fields",
  title: t("Energy density of electric and magnetic fields", "电场与磁场的能量密度"),
  explanation: t(
    `Both fields store energy. Per cubic metre,

$$u = \\frac{\\varepsilon_0}{2}E^2 + \\frac{1}{2\\mu_0}B^2.$$

The electric part follows from the work to charge a capacitor, the magnetic part from the work to build up current in an inductor against its back emf. Both grow as the **square** of the field.

The magnetic term is large in practice: a $1\\ \\mathrm{T}$ field stores about $400\\ \\mathrm{kJ/m^3}$, while air breaks down at about $3\\ \\mathrm{MV/m}$, where the electric term is only about $40\\ \\mathrm{J/m^3}$. In a light wave, $E = cB$ and the two terms are equal.

> **Watch out.** Square the fields and keep the $\\frac12$; convert kV/m and mT to SI units before squaring.`,
    `两种场都储存能量。每立方米中

$$u = \\frac{\\varepsilon_0}{2}E^2 + \\frac{1}{2\\mu_0}B^2.$$

电场部分来自给电容器充电所做的功，磁场部分来自克服反电动势在电感器中建立电流所做的功。两者都随场的**平方**增大。

实际上磁场项很大：$1\\ \\mathrm{T}$ 的场储存约 $400\\ \\mathrm{kJ/m^3}$，而空气在约 $3\\ \\mathrm{MV/m}$ 时击穿，那时电场项只有约 $40\\ \\mathrm{J/m^3}$。在光波中 $E = cB$，两项相等。

> **注意。** 场要平方，并保留 $\\frac12$；平方之前先把 kV/m 和 mT 化为国际单位。`,
  ),
  generate(rng) {
    const [Ek, Bm] = rng.cycle(densityFieldCases);
    const E = Ek * 1000;
    const B = Bm / 1000;
    const uE = (eps0 / 2) * E * E;
    const uB = (B * B) / (2 * mu0);
    const u = uE + uB;
    const fields =
      Ek === 0
        ? t(`a magnetic field of $${Bm}\\ \\mathrm{mT}$ and no electric field`, `$${Bm}\\ \\mathrm{mT}$ 的磁场、没有电场`)
        : Bm === 0
          ? t(`an electric field of $${Ek}\\ \\mathrm{kV/m}$ and no magnetic field`, `$${Ek}\\ \\mathrm{kV/m}$ 的电场、没有磁场`)
          : t(
              `an electric field of $${Ek}\\ \\mathrm{kV/m}$ and a magnetic field of $${Bm}\\ \\mathrm{mT}$`,
              `$${Ek}\\ \\mathrm{kV/m}$ 的电场和 $${Bm}\\ \\mathrm{mT}$ 的磁场`,
            );
    return ask(
      t(
        `At a point in empty space there is ${fields.en}. What is the energy density of the field there, in J/m³? (${eps0Tex}, ${mu0Tex}.)`,
        `真空中某点有${fields["zh-CN"]}。那里场的能量密度是多少（J/m³）？（${eps0Tex}，${mu0Tex}。）`,
      ),
      u,
      "J/m^3",
      [
        slip(2 * u, t("Each term has a $\\frac12$.", "每一项都有 $\\frac12$。")),
        ...(Ek > 0 && Bm > 0
          ? [
              slip(uB, t("Add the electric energy density as well.", "还要加上电场的能量密度。")),
              slip(uE, t("Add the magnetic energy density as well.", "还要加上磁场的能量密度。")),
            ]
          : []),
        ...(Ek === 0
          ? [
              slip(
                (B * B * mu0) / 2,
                t("The magnetic term is $\\frac{B^2}{2\\mu_0}$: divide by $\\mu_0$.", "磁场项是 $\\frac{B^2}{2\\mu_0}$：要除以 $\\mu_0$。"),
              ),
            ]
          : []),
        ...(Bm === 0 ? [slip((eps0 / 2) * E, t("Square the field.", "场要平方。"))] : []),
      ],
      t(
        `$$u_E = \\frac{\\varepsilon_0}{2}E^2 = \\frac{8.85 \\times 10^{-12}}{2} \\times (${s(E)})^2 \\approx ${s(uE)}\\ \\mathrm{J/m^3},$$

$$u_B = \\frac{B^2}{2\\mu_0} = \\frac{(${s(B)})^2}{2 \\times 4\\pi \\times 10^{-7}} \\approx ${s(uB)}\\ \\mathrm{J/m^3}.$$

The total is $u \\approx ${sq(u, "J/m^3")}$.

**Check.** ${Ek > 0 && Bm > 0 ? `The ratio $\\frac{u_B}{u_E} \\approx ${s(uB / uE)}$ equals $\\left(\\frac{cB}{E}\\right)^2$, as $\\varepsilon_0\\mu_0 = \\frac{1}{c^2}$ requires.` : "Doubling the field would quadruple the energy density."} ✓`,
        `$$u_E = \\frac{\\varepsilon_0}{2}E^2 = \\frac{8.85 \\times 10^{-12}}{2} \\times (${s(E)})^2 \\approx ${s(uE)}\\ \\mathrm{J/m^3},$$

$$u_B = \\frac{B^2}{2\\mu_0} = \\frac{(${s(B)})^2}{2 \\times 4\\pi \\times 10^{-7}} \\approx ${s(uB)}\\ \\mathrm{J/m^3}.$$

总和 $u \\approx ${sq(u, "J/m^3")}$。

**检验。** ${Ek > 0 && Bm > 0 ? `比值 $\\frac{u_B}{u_E} \\approx ${s(uB / uE)}$ 等于 $\\left(\\frac{cB}{E}\\right)^2$，这是 $\\varepsilon_0\\mu_0 = \\frac{1}{c^2}$ 所要求的。` : "场加倍会使能量密度变为四倍。"}✓`,
      ),
    );
  },
};

/** solenoidEnergyCases are a solenoid's turns per metre, current in A, radius in cm and length in cm. */
const solenoidEnergyCases: readonly (readonly [number, number, number, number])[] = [
  [1000, 2, 2, 20],
  [2000, 5, 1, 10],
  [500, 10, 5, 50],
  [5000, 1, 1.5, 30],
  [800, 4, 3, 40],
  [10000, 0.5, 0.5, 8],
  [1500, 3, 2.5, 25],
  [300, 20, 10, 100],
  [4000, 2, 1, 15],
  [1200, 6, 4, 60],
  [2500, 1.5, 2, 12],
  [600, 8, 6, 80],
];

const solenoidEnergyKP: KnowledgePointDef = {
  id: "magnetic-energy-of-a-solenoid",
  title: t("The magnetic energy of a solenoid", "螺线管的磁场能量"),
  explanation: t(
    `Inside a long solenoid the field $B = \\mu_0nI$ is uniform and outside it is nearly zero, so the energy is the energy density times the inside volume:

$$U = \\frac{B^2}{2\\mu_0}\\cdot \\pi R^2\\ell.$$

This must equal $\\frac12LI^2$, the work to build up the current against the back emf. With $L = \\mu_0n^2\\pi R^2\\ell$, it does:

$$\\frac{(\\mu_0nI)^2}{2\\mu_0}\\pi R^2\\ell = \\frac12\\left(\\mu_0n^2\\pi R^2\\ell\\right)I^2.$$

The energy of a circuit can therefore be pictured as living in its field.

> **Watch out.** Use the inside volume $\\pi R^2\\ell$, with $R$ the radius; and $n$ is turns per metre, not the total number of turns.`,
    `长螺线管内部的场 $B = \\mu_0nI$ 是均匀的，外部几乎为零，所以能量等于能量密度乘以内部体积：

$$U = \\frac{B^2}{2\\mu_0}\\cdot \\pi R^2\\ell.$$

它必须等于 $\\frac12LI^2$，即克服反电动势建立电流所做的功。代入 $L = \\mu_0n^2\\pi R^2\\ell$，确实相等：

$$\\frac{(\\mu_0nI)^2}{2\\mu_0}\\pi R^2\\ell = \\frac12\\left(\\mu_0n^2\\pi R^2\\ell\\right)I^2.$$

因此，电路的能量可以看作储存在它的场中。

> **注意。** 用内部体积 $\\pi R^2\\ell$，$R$ 是半径；$n$ 是每米匝数，不是总匝数。`,
  ),
  generate(rng) {
    const [n, I, Rcm, lcm] = rng.cycle(solenoidEnergyCases);
    const R = Rcm / 100;
    const l = lcm / 100;
    const B = mu0 * n * I;
    const V = Math.PI * R * R * l;
    const U = ((B * B) / (2 * mu0)) * V;
    return ask(
      t(
        `A long solenoid of radius $${Rcm}\\ \\mathrm{cm}$ and length $${lcm}\\ \\mathrm{cm}$ has $${n}$ turns per metre carrying $${I}\\ \\mathrm{A}$. How much energy is stored in its magnetic field, in mJ? (${mu0Tex}.)`,
        `一个半径 $${Rcm}\\ \\mathrm{cm}$、长 $${lcm}\\ \\mathrm{cm}$ 的长螺线管每米 $${n}$ 匝，通有 $${I}\\ \\mathrm{A}$ 电流。它的磁场中储存了多少能量（mJ）？（${mu0Tex}。）`,
      ),
      U * 1000,
      "mJ",
      [
        slip(
          2 * U * 1000,
          t("The energy density is $\\frac{B^2}{2\\mu_0}$: keep the $\\frac12$.", "能量密度是 $\\frac{B^2}{2\\mu_0}$：要保留 $\\frac12$。"),
        ),
        slip(((B * B) / (2 * mu0)) * R * R * l * 1000, t("The volume is $\\pi R^2\\ell$.", "体积是 $\\pi R^2\\ell$。")),
        slip(
          ((mu0 * n * I * I) / 2) * V * 1000,
          t("$B = \\mu_0nI$ must be squared: $u = \\frac{\\mu_0n^2I^2}{2}$.", "$B = \\mu_0nI$ 要平方：$u = \\frac{\\mu_0n^2I^2}{2}$。"),
        ),
      ],
      t(
        `$B = \\mu_0nI = 4\\pi \\times 10^{-7} \\times ${n} \\times ${I} \\approx ${s(B)}\\ \\mathrm{T}$ and the volume is $\\pi R^2\\ell = \\pi \\times ${R}^2 \\times ${l} \\approx ${s(V)}\\ \\mathrm{m^3}$, so

$$U = \\frac{B^2}{2\\mu_0}\\,\\pi R^2\\ell \\approx \\frac{(${s(B)})^2}{2 \\times 4\\pi \\times 10^{-7}} \\times ${s(V)} \\approx ${sq(U * 1000, "mJ")}.$$

**Check.** $L = \\mu_0n^2\\pi R^2\\ell \\approx ${s(mu0 * n * n * V)}\\ \\mathrm{H}$ and $\\frac12LI^2 \\approx ${s(0.5 * mu0 * n * n * V * I * I * 1000)}\\ \\mathrm{mJ}$, the same. ✓`,
        `$B = \\mu_0nI = 4\\pi \\times 10^{-7} \\times ${n} \\times ${I} \\approx ${s(B)}\\ \\mathrm{T}$，体积 $\\pi R^2\\ell = \\pi \\times ${R}^2 \\times ${l} \\approx ${s(V)}\\ \\mathrm{m^3}$，所以

$$U = \\frac{B^2}{2\\mu_0}\\,\\pi R^2\\ell \\approx \\frac{(${s(B)})^2}{2 \\times 4\\pi \\times 10^{-7}} \\times ${s(V)} \\approx ${sq(U * 1000, "mJ")}.$$

**检验。** $L = \\mu_0n^2\\pi R^2\\ell \\approx ${s(mu0 * n * n * V)}\\ \\mathrm{H}$，$\\frac12LI^2 \\approx ${s(0.5 * mu0 * n * n * V * I * I * 1000)}\\ \\mathrm{mJ}$，结果相同。✓`,
      ),
    );
  },
};

/** fieldEnergy is the topic of the energy stored in electric and magnetic fields. */
export const fieldEnergy: TopicDef = {
  id: "energy-in-electromagnetic-fields",
  title: t("Energy in electromagnetic fields", "电磁场中的能量"),
  summary: t(
    "u = ε₀E²/2 + B²/2μ₀: the energy of charged spheres, energy densities, and the magnetic energy of a solenoid.",
    "u = ε₀E²/2 + B²/2μ₀：带电球的能量、能量密度，以及螺线管的磁场能量。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["faradays-law-in-differential-form", "displacement-field-and-linear-dielectrics"],
  encompasses: [],
  intro: t(
    `Assembling charges takes work against their repulsion; building up a current takes work against the back emf. Where does that energy go?

Electrodynamics answers: into the fields. Every cubic metre of space with a field $\\vec E$ holds $\\frac{\\varepsilon_0}{2}E^2$ joules, and with a field $\\vec B$ holds $\\frac{B^2}{2\\mu_0}$.

This view gives the self-energy of charge distributions, matches $\\frac12LI^2$ for inductors, and prepares for light, which carries energy through empty space in exactly these fields.`,
    `组装电荷需要克服它们的排斥做功；建立电流需要克服反电动势做功。这些能量去了哪里？

电动力学的回答是：进入了场中。有场 $\\vec E$ 的每立方米空间储存 $\\frac{\\varepsilon_0}{2}E^2$ 焦耳，有场 $\\vec B$ 的储存 $\\frac{B^2}{2\\mu_0}$ 焦耳。

这种观点给出电荷分布的自能，与电感器的 $\\frac12LI^2$ 相符，并为光做好准备：光正是以这样的场在真空中传输能量。`,
  ),
  knowledgePoints: [sphereEnergyKP, densityFieldKP, solenoidEnergyKP],
};
