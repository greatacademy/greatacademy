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

/** K is Coulomb's constant in N·m²/C². */
const K = 8.99e9;
/** EPS0 is the permittivity of free space in F/m. */
const EPS0 = 8.85e-12;
/** MU0 is the permeability of free space in T·m/A. */
const MU0 = 4 * Math.PI * 1e-7;
/** C is the speed of light in m/s. */
const C = 3e8;
/** E_CHARGE is the elementary charge in C. */
const E_CHARGE = 1.6e-19;
/** M_E is the electron's mass in kg and M_P the proton's. */
const M_E = 9.11e-31;
const M_P = 1.67e-27;
/** DEG converts degrees to radians. */
const DEG = Math.PI / 180;
/** kTex states Coulomb's constant, eps0Tex the permittivity and mu0Tex the permeability of free space. */
const kTex = "k = 8.99 \\times 10^{9}\\ \\mathrm{N \\cdot m^2/C^2}";
const eps0Tex = "\\varepsilon_0 = 8.85 \\times 10^{-12}\\ \\mathrm{F/m}";
const mu0Tex = "\\mu_0 = 4\\pi \\times 10^{-7}\\ \\mathrm{T \\cdot m/A}";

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

/** deg turns an angle in radians into degrees. */
const deg = (rad: number): number => rad / DEG;

// Line integrals and the curl of E

const curlIntro = t(
  `An electrostatic field, the field of charges at rest, has **no curl**:

$$\\nabla \\times \\vec E = 0, \\qquad \\oint \\vec E \\cdot d\\vec l = 0.$$

The two statements say the same thing, by Stokes' theorem. Because the line integral around every closed path is zero, the line integral from $a$ to $b$ is the same along **every** path, and it defines the potential:

$$V(b) - V(a) = -\\int_a^b \\vec E \\cdot d\\vec l, \\qquad \\vec E = -\\nabla V.$$

A trial field whose curl is not zero cannot be the field of any arrangement of charges at rest.`,
  `静电场，即静止电荷的场，**没有旋度**：

$$\\nabla \\times \\vec E = 0, \\qquad \\oint \\vec E \\cdot d\\vec l = 0。$$

由斯托克斯定理，两种说法是一回事。因为沿任何闭合路径的线积分都为零，从 $a$ 到 $b$ 的线积分沿**任何**路径都相同，它定义了电势：

$$V(b) - V(a) = -\\int_a^b \\vec E \\cdot d\\vec l, \\qquad \\vec E = -\\nabla V。$$

旋度不为零的试探场，不可能是任何静止电荷分布产生的场。`,
);

/** curlCases are a and b in V/m³ of the field E = (a x y, b x², 0) and the x of the point in m. */
const curlCases: readonly (readonly [number, number, number])[] = [
  [4, 3, 2],
  [6, 1, 3],
  [2, 5, 1.5],
  [10, 2, 0.5],
  [3, 4, 2.5],
  [8, 1, 4],
  [5, 6, 2],
  [12, 3, 1.5],
  [7, 7, 3],
  [9, 2, 2],
  [1, 4, 5],
  [6, 9, 0.4],
];

const curlKP = quantityKP(
  "curl-of-a-trial-field",
  t("The curl of a trial field", "试探场的旋度"),
  both(
    curlIntro,
    `For a field in the $xy$ plane, $\\vec E = (E_x, E_y, 0)$, only the $z$ component of the curl survives:

$$(\\nabla \\times \\vec E)_z = \\frac{\\partial E_y}{\\partial x} - \\frac{\\partial E_x}{\\partial y}.$$

Differentiate each component with respect to the **other** coordinate, subtract in this order, and evaluate at the point. If the result is not zero, the field is not electrostatic.

> **Watch out.** The order matters: $\\partial_x E_y$ comes first. And differentiate before you put in the point's coordinates.`,
    `对 $xy$ 平面内的场 $\\vec E = (E_x, E_y, 0)$，旋度只剩 $z$ 分量：

$$(\\nabla \\times \\vec E)_z = \\frac{\\partial E_y}{\\partial x} - \\frac{\\partial E_x}{\\partial y}。$$

每个分量对**另一个**坐标求导，按这个次序相减，再代入该点。结果不为零，这个场就不是静电场。

> **注意。** 次序要紧：$\\partial_x E_y$ 在前。先求导，再代入点的坐标。`,
  ),
  curlCases,
  ([a, b, x]) => {
    const value = x * (2 * b - a);
    return {
      prompt: t(
        `A proposed field is $\\vec E = (${a}\\,xy,\\ ${b}\\,x^{2},\\ 0)\\ \\mathrm{V/m}$ with $x, y$ in metres. What is $(\\nabla \\times \\vec E)_z$ at the point $x = ${x}\\ \\mathrm{m}$, $y = 1\\ \\mathrm{m}$?`,
        `设想的场为 $\\vec E = (${a}\\,xy,\\ ${b}\\,x^{2},\\ 0)\\ \\mathrm{V/m}$，$x, y$ 以米计。在 $x = ${x}\\ \\mathrm{m}$、$y = 1\\ \\mathrm{m}$ 处 $(\\nabla \\times \\vec E)_z$ 是多少？`,
      ),
      answer: value,
      unit: "V/m^2",
      mistakes: [
        miss(x * (a - 2 * b), "The curl is ∂E_y/∂x − ∂E_x/∂y, in that order.", "旋度是 ∂E_y/∂x − ∂E_x/∂y，次序不能颠倒。"),
        miss(x * (b - a), "∂(b x²)/∂x = 2b x: keep the 2 from the square.", "∂(b x²)/∂x = 2b x：平方求导带出的 2 不能丢。"),
        miss(2 * b - a, "Both derivatives still carry a factor x; evaluate it at the point.", "两个导数都还带着因子 x，要代入该点的值。"),
        miss(x * (2 * b + a), "The two derivatives are subtracted, not added.", "两个导数相减，而不是相加。"),
      ],
      reason: t(
        `$\\frac{\\partial E_y}{\\partial x} = ${2 * b}x$ and $\\frac{\\partial E_x}{\\partial y} = ${a}x$, so

$$(\\nabla \\times \\vec E)_z = (${2 * b} - ${a})x = ${sh(2 * b - a)} \\times ${x} = ${qv(value, "V/m^2")}.$$

It is not zero, so no arrangement of charges at rest makes this field.`,
        `$\\frac{\\partial E_y}{\\partial x} = ${2 * b}x$，$\\frac{\\partial E_x}{\\partial y} = ${a}x$，所以

$$(\\nabla \\times \\vec E)_z = (${2 * b} - ${a})x = ${sh(2 * b - a)} \\times ${x} = ${qv(value, "V/m^2")}。$$

它不为零，所以任何静止电荷分布都产生不了这个场。`,
      ),
      check: t(
        `The field would be curl-free only if $2b = a$, that is if $E_y = \\frac{a}{2}x^{2}$; then $\\vec E = -\\nabla(-\\frac{a}{2}x^{2}y)$. Here $2b = ${2 * b} \\ne ${a}$. ✓`,
        `只有 $2b = a$，即 $E_y = \\frac{a}{2}x^{2}$ 时场才无旋，那时 $\\vec E = -\\nabla(-\\frac{a}{2}x^{2}y)$。这里 $2b = ${2 * b} \\ne ${a}$。✓`,
      ),
    };
  },
);

/** pathCases are a in V/m³ of the field E = (2a x y, a x², 0) and the point (x, y) in m. */
const pathCases: readonly (readonly [number, number, number])[] = [
  [5, 2, 3],
  [2, 1.5, 4],
  [10, 1, 2],
  [3, 2, -1],
  [4, 3, 0.5],
  [6, 0.5, 4],
  [1, 4, 2],
  [8, 1.5, -2],
  [2.5, 2, 2],
  [12, 1, 0.5],
  [7, 2, 1],
  [0.5, 3, 6],
];

const pathKP = quantityKP(
  "potential-difference-along-any-path",
  t("A potential difference along any path", "沿任意路径的电势差"),
  both(
    curlIntro,
    `When the curl is zero you may choose the easiest path. From the origin to $(x_0, y_0)$, go along the $x$ axis first, where $y = 0$, and then straight up at $x = x_0$:

$$V(x_0, y_0) - V(0, 0) = -\\int_0^{x_0} E_x(x, 0)\\,dx - \\int_0^{y_0} E_y(x_0, y)\\,dy.$$

Or find a function whose negative gradient is $\\vec E$ and subtract its values at the two ends.

> **Watch out.** The minus sign: the potential **falls** along the field. On the leg along the $x$ axis, put $y = 0$ into $E_x$ before integrating.`,
    `旋度为零时，可以挑最省事的路径。从原点到 $(x_0, y_0)$，先沿 $x$ 轴走（那里 $y = 0$），再在 $x = x_0$ 处竖直向上：

$$V(x_0, y_0) - V(0, 0) = -\\int_0^{x_0} E_x(x, 0)\\,dx - \\int_0^{y_0} E_y(x_0, y)\\,dy。$$

也可以找一个负梯度等于 $\\vec E$ 的函数，用两端的值相减。

> **注意。** 负号：电势沿着场的方向**降低**。沿 $x$ 轴那一段，先把 $y = 0$ 代入 $E_x$ 再积分。`,
  ),
  pathCases,
  ([a, x, y]) => {
    const value = -a * x * x * y;
    return {
      prompt: t(
        `An electrostatic field is $\\vec E = (${2 * a}\\,xy,\\ ${a}\\,x^{2},\\ 0)\\ \\mathrm{V/m}$ with $x, y$ in metres. What is $V(P) - V(O)$ between the origin $O$ and the point $P = (${x}, ${y}, 0)\\ \\mathrm{m}$?`,
        `静电场为 $\\vec E = (${2 * a}\\,xy,\\ ${a}\\,x^{2},\\ 0)\\ \\mathrm{V/m}$，$x, y$ 以米计。原点 $O$ 与点 $P = (${x}, ${y}, 0)\\ \\mathrm{m}$ 之间的 $V(P) - V(O)$ 是多少？`,
      ),
      answer: value,
      unit: "V",
      mistakes: [
        miss(-value, "V(b) − V(a) = −∫E·dl: the potential falls along the field.", "V(b) − V(a) = −∫E·dl：电势沿场的方向降低。"),
        miss(
          2 * value,
          "On the x axis y = 0, so E_x does nothing there; only the vertical leg counts.",
          "x 轴上 y = 0，E_x 在那里不做贡献，只有竖直那一段有贡献。",
        ),
        miss(
          3 * value,
          "Along the diagonal, x and y both grow with the parameter t, giving ∫3a x₀²y₀ t² dt, not 3a x₀²y₀.",
          "沿对角线，x、y 都随参数 t 增大，得到 ∫3a x₀²y₀ t² dt，而不是 3a x₀²y₀。",
        ),
        miss(-a * x * y, "E_y = a x²: at x = x₀ it is a x₀², not a x₀.", "E_y = a x²：在 x = x₀ 处它是 a x₀²，而不是 a x₀。"),
      ],
      reason: t(
        `Along the $x$ axis $E_x = 0$, so the first leg adds nothing. Up the line $x = ${x}$, $E_y = ${a}(${x})^{2} = ${sh(a * x * x)}\\ \\mathrm{V/m}$ is constant:

$$V(P) - V(O) = -${sh(a * x * x)} \\times ${y} = ${qv(value, "V")}.$$`,
        `沿 $x$ 轴 $E_x = 0$，第一段没有贡献。沿直线 $x = ${x}$ 向上，$E_y = ${a}(${x})^{2} = ${sh(a * x * x)}\\ \\mathrm{V/m}$ 为常量：

$$V(P) - V(O) = -${sh(a * x * x)} \\times ${y} = ${qv(value, "V")}。$$`,
      ),
      check: t(
        `$V = -${a}x^{2}y$ gives $-\\partial_x V = ${2 * a}xy$ and $-\\partial_y V = ${a}x^{2}$, the given field, and $V(P) = -${a}(${x})^{2}(${y}) = ${sh(value)}\\ \\mathrm{V}$. ✓`,
        `$V = -${a}x^{2}y$ 给出 $-\\partial_x V = ${2 * a}xy$、$-\\partial_y V = ${a}x^{2}$，正是所给的场；$V(P) = -${a}(${x})^{2}(${y}) = ${sh(value)}\\ \\mathrm{V}$。✓`,
      ),
    };
  },
);

/** power writes a variable raised to a whole power as LaTeX, leaving out powers 0 and 1. */
const power = (v: string, k: number): string => (k === 0 ? "" : k === 1 ? v : `${v}^{${k}}`);
/** mono writes the monomial xᵐyⁿ as LaTeX. */
const mono = (m: number, n: number): string => `${power("x", m)}${power("y", n)}` || "1";

/** powerCases are the powers m and n in the field E = E₀(xᵐyⁿ, β xᵐ⁺¹yⁿ⁻¹, 0). */
const powerCases: readonly (readonly [number, number])[] = [
  [1, 2],
  [2, 1],
  [1, 3],
  [3, 2],
  [0, 2],
  [2, 2],
  [3, 1],
  [0, 3],
  [4, 2],
  [2, 4],
  [4, 1],
  [3, 4],
];

const powerKP = quantityKP(
  "constant-that-makes-a-field-curl-free",
  t("The constant that makes a field curl-free", "使场无旋的常数"),
  both(
    curlIntro,
    `A field with an unknown constant can be made electrostatic by choosing the constant so that the curl vanishes everywhere. For $\\vec E = E_0(x^{m}y^{n},\\ \\beta x^{m+1}y^{n-1},\\ 0)$:

$$\\frac{\\partial E_y}{\\partial x} = E_0\\beta(m+1)x^{m}y^{n-1}, \\qquad \\frac{\\partial E_x}{\\partial y} = E_0 n\\,x^{m}y^{n-1}.$$

The two are equal at every point only if $\\beta(m+1) = n$.

> **Watch out.** The power of $x$ in $E_y$ is $m + 1$, so its derivative brings down $m + 1$, not $m$.`,
    `带未知常数的场，可以选这个常数让旋度处处为零，从而成为静电场。对 $\\vec E = E_0(x^{m}y^{n},\\ \\beta x^{m+1}y^{n-1},\\ 0)$：

$$\\frac{\\partial E_y}{\\partial x} = E_0\\beta(m+1)x^{m}y^{n-1}, \\qquad \\frac{\\partial E_x}{\\partial y} = E_0 n\\,x^{m}y^{n-1}。$$

只有 $\\beta(m+1) = n$ 时两者才处处相等。

> **注意。** $E_y$ 中 $x$ 的幂是 $m + 1$，求导带下来的是 $m + 1$，而不是 $m$。`,
  ),
  powerCases,
  ([m, n]) => {
    const value = n / (m + 1);
    const ex = mono(m, n);
    const ey = mono(m + 1, n - 1);
    const dd = mono(m, n - 1);
    return {
      prompt: t(
        `A field is $\\vec E = E_0\\,(${ex},\\ \\beta\\,${ey},\\ 0)$, with $E_0$ a constant. For what number $\\beta$ is it an electrostatic field?`,
        `场为 $\\vec E = E_0\\,(${ex},\\ \\beta\\,${ey},\\ 0)$，$E_0$ 是常量。$\\beta$ 取什么数时它是静电场？`,
      ),
      answer: value,
      unit: "",
      mistakes: [
        miss((m + 1) / n, "Setting β(m+1) = n gives β = n/(m+1), not its reciprocal.", "由 β(m+1) = n 得 β = n/(m+1)，不是它的倒数。"),
        miss(
          n / m,
          "The power of x in E_y is m + 1, so its derivative brings down m + 1.",
          "E_y 中 x 的幂是 m + 1，求导带下来的是 m + 1。",
        ),
        miss(n, "The derivative of x^(m+1) brings down m + 1; divide by it.", "x^(m+1) 求导带下 m + 1，要除以它。"),
        miss(-value, "The curl vanishes when the two derivatives are equal, not opposite.", "两个导数相等时旋度为零，而不是相反。"),
      ],
      reason: t(
        `$\\partial_x E_y = E_0\\beta(${m + 1})${dd}$ and $\\partial_y E_x = E_0(${n})${dd}$. Equal everywhere when

$$\\beta = \\frac{${n}}{${m + 1}} = ${sh(value)}.$$`,
        `$\\partial_x E_y = E_0\\beta(${m + 1})${dd}$，$\\partial_y E_x = E_0(${n})${dd}$。两者处处相等要求

$$\\beta = \\frac{${n}}{${m + 1}} = ${sh(value)}。$$`,
      ),
      check: t(
        `With this $\\beta$, $\\vec E = -\\nabla V$ for $V = -\\frac{E_0}{${m + 1}}${mono(m + 1, n)}$: $-\\partial_x V = E_0 ${ex}$ and $-\\partial_y V = \\frac{${n}}{${m + 1}}E_0 ${ey}$. ✓`,
        `取这个 $\\beta$，$\\vec E = -\\nabla V$，其中 $V = -\\frac{E_0}{${m + 1}}${mono(m + 1, n)}$：$-\\partial_x V = E_0 ${ex}$，$-\\partial_y V = \\frac{${n}}{${m + 1}}E_0 ${ey}$。✓`,
      ),
    };
  },
);

/** lineIntegralsAndTheCurlOfE teaches that an electrostatic field has no curl, so its line integrals do not depend on the path. */
export const lineIntegralsAndTheCurlOfE: TopicDef = {
  id: "line-integrals-and-the-curl-of-e",
  title: t("Line Integrals and the Curl of E", "线积分与 E 的旋度"),
  summary: t(
    "Test a trial field for curl, find a potential difference along the easiest path when the curl is zero, and choose the constant that makes a field electrostatic.",
    "检验试探场的旋度，在旋度为零时沿最省事的路径求电势差，并选出使场成为静电场的常数。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["vector-calculus-for-fields", "potential-by-integration"],
  encompasses: [],
  intro: t(
    `Coulomb's law gives fields that point straight away from each charge, and a sum of such fields cannot swirl. That is the content of $\\nabla \\times \\vec E = 0$.

It is what makes the potential possible: the work per unit charge from one point to another does not depend on the way you go. It also gives a quick test: a field that curls is not the field of any charges at rest.

In this lesson you take the curl of a trial field, find potential differences along a convenient path, and fix a constant so that a field has no curl.`,
    `库仑定律给出的场都从各个电荷沿直线向外，这样的场叠加起来不会打旋。这就是 $\\nabla \\times \\vec E = 0$ 的含义。

正因如此才有电势：从一点到另一点，单位电荷所受的功与所走的路径无关。它也给出一个快速检验：会打旋的场不是任何静止电荷的场。

这节课求试探场的旋度，沿方便的路径求电势差，并定出使场无旋的常数。`,
  ),
  knowledgePoints: [curlKP, pathKP, powerKP],
};

// Surface charge and the jump in the field

const jumpIntro = t(
  `A sheet of surface charge $\\sigma$ makes the electric field **jump** as you cross it. Gauss's law on a thin pillbox and the zero curl of $\\vec E$ on a thin loop give the two boundary conditions:

$$E_{\\text{above}}^{\\perp} - E_{\\text{below}}^{\\perp} = \\frac{\\sigma}{\\varepsilon_0}, \\qquad \\vec E_{\\text{above}}^{\\parallel} = \\vec E_{\\text{below}}^{\\parallel}.$$

Here $\\perp$ means the component along the normal that points from below to above. Only the normal part jumps; the part along the surface is continuous. Other charges nearby add the same field on both sides, so the jump depends on $\\sigma$ alone.`,
  `面电荷 $\\sigma$ 使电场在穿过它时**跃变**。在薄扁盒上用高斯定律、在细回路上用 $\\vec E$ 的旋度为零，得到两条边界条件：

$$E_{\\text{上}}^{\\perp} - E_{\\text{下}}^{\\perp} = \\frac{\\sigma}{\\varepsilon_0}, \\qquad \\vec E_{\\text{上}}^{\\parallel} = \\vec E_{\\text{下}}^{\\parallel}。$$

$\\perp$ 指沿从下指向上的法线方向的分量。只有法向分量跃变，沿表面的分量连续。附近其他电荷在两侧产生相同的场，所以跃变只取决于 $\\sigma$。`,
);

/** jumpCases are the normal field components above and below a sheet, in kV/m, along the upward normal. */
const jumpCases: readonly (readonly [number, number])[] = [
  [50, 20],
  [30, -10],
  [-20, 40],
  [80, 35],
  [12, -12],
  [65, 5],
  [-15, -60],
  [45, 30],
  [100, 25],
  [8, -32],
  [-5, 70],
  [24, 6],
];

const jumpKP = quantityKP(
  "surface-charge-from-the-field-jump",
  t("Surface charge from the jump in the field", "由场的跃变求面电荷"),
  both(
    jumpIntro,
    `Measure the normal component of the field just above and just below the sheet, both along the **same** upward normal, and

$$\\sigma = \\varepsilon_0\\left(E_{\\text{above}}^{\\perp} - E_{\\text{below}}^{\\perp}\\right).$$

A field pointing down counts as negative. A sheet alone, with $\\sigma > 0$, has $+\\frac{\\sigma}{2\\varepsilon_0}$ above and $-\\frac{\\sigma}{2\\varepsilon_0}$ below.

> **Watch out.** Subtract the components with their signs. Adding the magnitudes is right only when the field points away from the sheet on both sides.`,
    `测出紧贴面上方和下方电场的法向分量，二者都沿**同一条**向上的法线，则

$$\\sigma = \\varepsilon_0\\left(E_{\\text{上}}^{\\perp} - E_{\\text{下}}^{\\perp}\\right)。$$

向下的场记为负。单独一张 $\\sigma > 0$ 的面，上方为 $+\\frac{\\sigma}{2\\varepsilon_0}$，下方为 $-\\frac{\\sigma}{2\\varepsilon_0}$。

> **注意。** 分量要带着符号相减。只有两侧场都背离面时，才能把大小相加。`,
  ),
  jumpCases,
  ([up, down]) => {
    const value = EPS0 * (up - down) * 1e3 * 1e9;
    return {
      prompt: t(
        `Just above a charged sheet the normal component of the electric field is $${up}\\ \\mathrm{kV/m}$, and just below it is $${down}\\ \\mathrm{kV/m}$, both measured along the upward normal. What is the surface charge density of the sheet, in nC/m²? (${eps0Tex}.)`,
        `紧贴带电面上方，电场的法向分量为 $${up}\\ \\mathrm{kV/m}$，紧贴下方为 $${down}\\ \\mathrm{kV/m}$，都沿向上的法线测量。这张面的面电荷密度是多少 nC/m²？（${eps0Tex}。）`,
      ),
      answer: value,
      unit: "nC/m^2",
      mistakes: [
        miss(-value, "σ/ε₀ is the field above minus the field below, not the reverse.", "σ/ε₀ 是上方的场减下方的场，不是反过来。"),
        miss(EPS0 * (up + down) * 1e12, "Subtract the components with their signs; do not add them.", "分量要带符号相减，不能相加。"),
        miss(
          2 * value,
          "The whole jump is σ/ε₀; σ/(2ε₀) is the field of a lone sheet on one side.",
          "整个跃变是 σ/ε₀；σ/(2ε₀) 是单独一张面在一侧的场。",
        ),
        miss(value / 2, "The jump is σ/ε₀, so σ = ε₀ × jump, with no factor ½.", "跃变是 σ/ε₀，所以 σ = ε₀ × 跃变，没有因子 ½。"),
      ],
      reason: t(
        `The jump is $${up} - (${down}) = ${up - down}\\ \\mathrm{kV/m}$, so

$$\\sigma = \\varepsilon_0 \\times ${sh((up - down) * 1e3)}\\ \\mathrm{V/m} = ${qv(value, "nC/m^2")}.$$`,
        `跃变为 $${up} - (${down}) = ${up - down}\\ \\mathrm{kV/m}$，所以

$$\\sigma = \\varepsilon_0 \\times ${sh((up - down) * 1e3)}\\ \\mathrm{V/m} = ${qv(value, "nC/m^2")}。$$`,
      ),
      check: t(
        `The sheet alone gives $\\pm\\frac{\\sigma}{2\\varepsilon_0} = \\pm${sh((up - down) / 2)}\\ \\mathrm{kV/m}$; the rest, $${sh((up + down) / 2)}\\ \\mathrm{kV/m}$ on both sides, comes from other charges: $${sh((up + down) / 2)} + ${sh((up - down) / 2)} = ${up}$. ✓`,
        `单独这张面给出 $\\pm\\frac{\\sigma}{2\\varepsilon_0} = \\pm${sh((up - down) / 2)}\\ \\mathrm{kV/m}$；其余两侧相同的 $${sh((up + down) / 2)}\\ \\mathrm{kV/m}$ 来自别的电荷：$${sh((up + down) / 2)} + ${sh((up - down) / 2)} = ${up}$。✓`,
      ),
    };
  },
);

/** belowCases are the normal field above a sheet in kV/m and its surface charge in nC/m². */
const belowCases: readonly (readonly [number, number])[] = [
  [50, 200],
  [30, -150],
  [80, 400],
  [-20, 100],
  [10, 300],
  [60, -250],
  [45, 120],
  [-35, -500],
  [25, 80],
  [90, 600],
  [15, -60],
  [70, 350],
];

const belowKP = quantityKP(
  "normal-field-below-a-charged-sheet",
  t("The field on the far side of a charged sheet", "带电面另一侧的场"),
  both(
    jumpIntro,
    `Knowing the field on one side and the charge on the sheet gives the normal field on the other side:

$$E_{\\text{below}}^{\\perp} = E_{\\text{above}}^{\\perp} - \\frac{\\sigma}{\\varepsilon_0}.$$

The whole jump $\\frac{\\sigma}{\\varepsilon_0}$ is used, because it is the difference between the two sides.

> **Watch out.** Going **down** through a positive sheet the normal component **falls** by $\\frac{\\sigma}{\\varepsilon_0}$. A result that changes sign means the field points the other way below.`,
    `已知一侧的场和面上的电荷，就得到另一侧的法向场：

$$E_{\\text{下}}^{\\perp} = E_{\\text{上}}^{\\perp} - \\frac{\\sigma}{\\varepsilon_0}。$$

用的是整个跃变 $\\frac{\\sigma}{\\varepsilon_0}$，因为它就是两侧之差。

> **注意。** 向**下**穿过带正电的面，法向分量**减小** $\\frac{\\sigma}{\\varepsilon_0}$。结果变号，说明下方的场指向反方向。`,
  ),
  belowCases,
  ([up, s]) => {
    const jump = (s * 1e-9) / EPS0 / 1e3;
    const value = up - jump;
    return {
      prompt: t(
        `Just above a sheet carrying $${s}\\ \\mathrm{nC/m^2}$, the normal component of the electric field along the upward normal is $${up}\\ \\mathrm{kV/m}$. What is the normal component just below the sheet, along the same normal? (${eps0Tex}.)`,
        `一张带 $${s}\\ \\mathrm{nC/m^2}$ 的面，紧贴其上方电场沿向上法线的分量为 $${up}\\ \\mathrm{kV/m}$。紧贴下方沿同一法线的分量是多少？（${eps0Tex}。）`,
      ),
      answer: value,
      unit: "kV/m",
      mistakes: [
        miss(up + jump, "Going down through the sheet the normal field falls by σ/ε₀.", "向下穿过这张面，法向场减小 σ/ε₀。"),
        miss(up - jump / 2, "The jump across the sheet is σ/ε₀, not σ/(2ε₀).", "穿过面的跃变是 σ/ε₀，不是 σ/(2ε₀)。"),
        miss(jump - up, "Keep the order: E_below = E_above − σ/ε₀.", "保持次序：E_下 = E_上 − σ/ε₀。"),
        miss(
          -up,
          "Other charges add the same field on both sides; only σ/ε₀ changes it.",
          "别的电荷在两侧加上同样的场，只有 σ/ε₀ 改变它。",
        ),
      ],
      reason: t(
        `The jump is $\\frac{\\sigma}{\\varepsilon_0} = \\frac{${sh(s * 1e-9)}}{8.85 \\times 10^{-12}} = ${qv(jump, "kV/m")}$, so

$$E_{\\text{below}}^{\\perp} = ${up} - (${sh(jump)}) = ${qv(value, "kV/m")}.$$`,
        `跃变为 $\\frac{\\sigma}{\\varepsilon_0} = \\frac{${sh(s * 1e-9)}}{8.85 \\times 10^{-12}} = ${qv(jump, "kV/m")}$，所以

$$E_{\\text{下}}^{\\perp} = ${up} - (${sh(jump)}) = ${qv(value, "kV/m")}。$$`,
      ),
      check: t(
        `$\\varepsilon_0(E_{\\text{above}}^{\\perp} - E_{\\text{below}}^{\\perp}) = 8.85 \\times 10^{-12} \\times ${sh((up - value) * 1e3)} \\approx ${sh(EPS0 * (up - value) * 1e12)}\\ \\mathrm{nC/m^2}$, the charge on the sheet. ✓`,
        `$\\varepsilon_0(E_{\\text{上}}^{\\perp} - E_{\\text{下}}^{\\perp}) = 8.85 \\times 10^{-12} \\times ${sh((up - value) * 1e3)} \\approx ${sh(EPS0 * (up - value) * 1e12)}\\ \\mathrm{nC/m^2}$，正是面上的电荷。✓`,
      ),
    };
  },
);

/** bendCases are the field above a sheet in kV/m, its angle from the normal in degrees and the sheet's charge in nC/m². */
const bendCases: readonly (readonly [number, number, number])[] = [
  [40, 30, 100],
  [60, 45, 150],
  [50, 20, -200],
  [80, 60, 120],
  [30, 40, 50],
  [100, 35, 400],
  [45, 50, -100],
  [70, 25, 250],
  [25, 55, 60],
  [90, 15, -300],
  [55, 70, 40],
  [120, 30, 600],
];

const bendKP = quantityKP(
  "bending-of-the-field-at-a-sheet",
  t("How the field bends at a charged sheet", "电场在带电面处的偏折"),
  both(
    jumpIntro,
    `Split the field above into a part along the surface and a part along the normal. The part along the surface carries straight through; the normal part changes by $\\frac{\\sigma}{\\varepsilon_0}$:

$$E^{\\parallel} = E_1\\sin\\theta_1, \\qquad E_{\\text{below}}^{\\perp} = E_1\\cos\\theta_1 - \\frac{\\sigma}{\\varepsilon_0}, \\qquad \\tan\\theta_2 = \\frac{E^{\\parallel}}{E_{\\text{below}}^{\\perp}}.$$

The angles are measured from the normal.

> **Watch out.** The tangential part is the one that stays the same, not the angle. Measure both angles from the **normal**, not from the surface.`,
    `把上方的场分成沿表面的部分和沿法线的部分。沿表面的部分原样穿过；法向部分改变 $\\frac{\\sigma}{\\varepsilon_0}$：

$$E^{\\parallel} = E_1\\sin\\theta_1, \\qquad E_{\\text{下}}^{\\perp} = E_1\\cos\\theta_1 - \\frac{\\sigma}{\\varepsilon_0}, \\qquad \\tan\\theta_2 = \\frac{E^{\\parallel}}{E_{\\text{下}}^{\\perp}}。$$

两个角都从法线量起。

> **注意。** 保持不变的是切向分量，而不是角度。两个角都要从**法线**量起，不要从表面量起。`,
  ),
  bendCases,
  ([e1, th, s]) => {
    const jump = (s * 1e-9) / EPS0 / 1e3;
    const par = e1 * Math.sin(th * DEG);
    const nAbove = e1 * Math.cos(th * DEG);
    const nBelow = nAbove - jump;
    const value = deg(Math.atan(par / nBelow));
    return {
      prompt: t(
        `Just above a sheet carrying $${s}\\ \\mathrm{nC/m^2}$, the electric field is $${e1}\\ \\mathrm{kV/m}$ at $${th}^{\\circ}$ to the upward normal, pointing away from the sheet. At what angle to the normal is the field just below the sheet? (${eps0Tex}.)`,
        `一张带 $${s}\\ \\mathrm{nC/m^2}$ 的面，紧贴其上方电场为 $${e1}\\ \\mathrm{kV/m}$，与向上法线成 $${th}^{\\circ}$，背离面。紧贴面下方的场与法线成多大角？（${eps0Tex}。）`,
      ),
      answer: value,
      unit: "°",
      mistakes: [
        miss(
          deg(Math.atan(par / (nAbove + jump))),
          "Going down through the sheet the normal part falls by σ/ε₀, not rises.",
          "向下穿过面，法向部分减小 σ/ε₀，而不是增大。",
        ),
        miss(deg(Math.atan(par / (nAbove - jump / 2))), "The normal field jumps by σ/ε₀, not σ/(2ε₀).", "法向场跃变 σ/ε₀，不是 σ/(2ε₀)。"),
        miss(
          th,
          "Only the tangential part is continuous; the normal part changes, so the angle does.",
          "只有切向分量连续；法向分量变了，角度也就变了。",
        ),
        miss(90 - value, "The angle is measured from the normal, not from the surface.", "角从法线量起，不是从表面量起。"),
      ],
      reason: t(
        `$E^{\\parallel} = ${e1}\\sin${th}^{\\circ} = ${sh(par)}\\ \\mathrm{kV/m}$, $E_{\\text{above}}^{\\perp} = ${e1}\\cos${th}^{\\circ} = ${sh(nAbove)}\\ \\mathrm{kV/m}$ and $\\frac{\\sigma}{\\varepsilon_0} = ${sh(jump)}\\ \\mathrm{kV/m}$, so $E_{\\text{below}}^{\\perp} = ${sh(nBelow)}\\ \\mathrm{kV/m}$ and

$$\\theta_2 = \\arctan\\frac{${sh(par)}}{${sh(nBelow)}} = ${qv(value, "°")}.$$`,
        `$E^{\\parallel} = ${e1}\\sin${th}^{\\circ} = ${sh(par)}\\ \\mathrm{kV/m}$，$E_{\\text{上}}^{\\perp} = ${e1}\\cos${th}^{\\circ} = ${sh(nAbove)}\\ \\mathrm{kV/m}$，$\\frac{\\sigma}{\\varepsilon_0} = ${sh(jump)}\\ \\mathrm{kV/m}$，所以 $E_{\\text{下}}^{\\perp} = ${sh(nBelow)}\\ \\mathrm{kV/m}$，

$$\\theta_2 = \\arctan\\frac{${sh(par)}}{${sh(nBelow)}} = ${qv(value, "°")}。$$`,
      ),
      check: t(
        `A positive sheet weakens the normal field below, so the field there leans further from the normal: ${s > 0 ? `$${sh(value)}^{\\circ} > ${th}^{\\circ}$` : `here $\\sigma < 0$ strengthens it, and $${sh(value)}^{\\circ} < ${th}^{\\circ}$`}. ✓`,
        `带正电的面削弱下方的法向场，所以那里的场离法线更远：${s > 0 ? `$${sh(value)}^{\\circ} > ${th}^{\\circ}$` : `这里 $\\sigma < 0$，法向场增强，$${sh(value)}^{\\circ} < ${th}^{\\circ}$`}。✓`,
      ),
    };
  },
);

/** surfaceChargeAndTheFieldJump teaches the boundary conditions on the electric field at a sheet of surface charge. */
export const surfaceChargeAndTheFieldJump: TopicDef = {
  id: "surface-charge-and-the-field-jump",
  title: t("Surface Charge and the Jump in the Field", "面电荷与场的跃变"),
  summary: t(
    "Use E⊥above − E⊥below = σ/ε₀ and the continuity of the tangential field to find a surface charge from the field on both sides, the field on the far side of a sheet, and how the field bends as it crosses.",
    "用 E⊥上 − E⊥下 = σ/ε₀ 和切向场的连续性，由两侧的场求面电荷，求带电面另一侧的场，以及电场穿过时如何偏折。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["gausss-law-in-differential-form"],
  encompasses: [],
  intro: t(
    `Charge spread over a surface has no thickness, so the field cannot change smoothly across it: it jumps. How much it jumps follows from the two equations of electrostatics, Gauss's law and the zero curl of $\\vec E$, applied to boxes and loops that straddle the surface.

These boundary conditions are the tools of every later problem with conductors, dielectrics and charged sheets.

In this lesson you find a surface charge from the field on its two sides, the field across a sheet, and the angle through which the field bends.`,
    `分布在面上的电荷没有厚度，场穿过它时不能平滑变化，而是跃变。跃变多少，由静电学的两个方程，即高斯定律和 $\\vec E$ 的旋度为零，用在跨过表面的小盒和小回路上得出。

这些边界条件是以后一切导体、电介质和带电面问题的工具。

这节课由两侧的场求面电荷，求穿过带电面后的场，以及电场偏折的角度。`,
  ),
  knowledgePoints: [jumpKP, belowKP, bendKP],
};

// Energy stored in a region of field

const regionIntro = t(
  `The energy of a set of charges can be counted as energy stored in their field, with density

$$u = \\frac{\\varepsilon_0}{2}E^{2}, \\qquad W = \\frac{\\varepsilon_0}{2}\\int E^{2}\\,d\\tau.$$

Counting it this way tells you not only how much energy there is but **where** it is: integrate $u$ over just the region you care about. For fields with spherical or cylindrical symmetry, cut the region into thin shells: $d\\tau = 4\\pi r^{2}dr$ or, per length $L$, $d\\tau = 2\\pi s L\\,ds$.`,
  `一组电荷的能量可以看作储存在它们的场中，能量密度为

$$u = \\frac{\\varepsilon_0}{2}E^{2}, \\qquad W = \\frac{\\varepsilon_0}{2}\\int E^{2}\\,d\\tau。$$

这样计数，不仅知道能量有多少，还知道它在**哪里**：只在关心的区域上积分 $u$。对球对称或柱对称的场，把区域切成薄壳：$d\\tau = 4\\pi r^{2}dr$，或对长度 $L$ 取 $d\\tau = 2\\pi s L\\,ds$。`,
);

/** shellCases are a point charge in nC and the inner and outer radii of a shell of space around it in cm. */
const shellCases: readonly (readonly [number, number, number])[] = [
  [10, 2, 5],
  [5, 1, 4],
  [20, 5, 10],
  [8, 2, 3],
  [15, 3, 12],
  [12, 1, 2],
  [6, 4, 20],
  [25, 10, 25],
  [3, 0.5, 1.5],
  [40, 8, 16],
  [18, 2, 6],
  [9, 3, 4],
];

const shellKP = quantityKP(
  "energy-in-a-shell-around-a-charge",
  t("Energy in a shell of space around a charge", "电荷周围一层空间中的能量"),
  both(
    regionIntro,
    `Around a point charge $E = \\frac{kq}{r^{2}}$, so between radii $a$ and $b$

$$W = \\int_a^b \\frac{\\varepsilon_0}{2}\\left(\\frac{kq}{r^{2}}\\right)^{2}4\\pi r^{2}\\,dr = \\frac{kq^{2}}{2}\\left(\\frac{1}{a} - \\frac{1}{b}\\right).$$

Most of the energy sits close in: a point charge has infinite energy because the integral diverges as $a \\to 0$.

> **Watch out.** Keep the $\\frac{1}{2}$ from $u = \\frac{\\varepsilon_0}{2}E^{2}$, and do not stop at $\\frac{1}{a}$: the region ends at $b$, not at infinity.`,
    `点电荷周围 $E = \\frac{kq}{r^{2}}$，所以在半径 $a$ 与 $b$ 之间

$$W = \\int_a^b \\frac{\\varepsilon_0}{2}\\left(\\frac{kq}{r^{2}}\\right)^{2}4\\pi r^{2}\\,dr = \\frac{kq^{2}}{2}\\left(\\frac{1}{a} - \\frac{1}{b}\\right)。$$

大部分能量集中在近处：点电荷的能量无穷大，因为 $a \\to 0$ 时积分发散。

> **注意。** 别丢掉 $u = \\frac{\\varepsilon_0}{2}E^{2}$ 中的 $\\frac{1}{2}$，也不要只取 $\\frac{1}{a}$：区域止于 $b$，不是无穷远。`,
  ),
  shellCases,
  ([q, a, b]) => {
    const kq2 = K * (q * 1e-9) ** 2;
    const value = (kq2 / 2) * (1 / (a / 100) - 1 / (b / 100)) * 1e6;
    return {
      prompt: t(
        `How much electrostatic energy is stored in the space between $r = ${a}\\ \\mathrm{cm}$ and $r = ${b}\\ \\mathrm{cm}$ around a point charge of $${q}\\ \\mathrm{nC}$, in µJ? (${kTex}.)`,
        `电荷量为 $${q}\\ \\mathrm{nC}$ 的点电荷周围，$r = ${a}\\ \\mathrm{cm}$ 到 $r = ${b}\\ \\mathrm{cm}$ 之间的空间储存了多少静电能，以 µJ 为单位？（${kTex}。）`,
      ),
      answer: value,
      unit: "µJ",
      mistakes: [
        miss(2 * value, "u = ε₀E²/2: keep the ½.", "u = ε₀E²/2：别丢掉 ½。"),
        miss(
          (kq2 / 2) * (100 / a) * 1e6,
          "The region stops at r = b; subtract the energy beyond it.",
          "区域止于 r = b，要减去它外面的能量。",
        ),
        miss(
          (kq2 / 2) * (100 / a + 100 / b) * 1e6,
          "The integral of 1/r² from a to b is 1/a − 1/b.",
          "1/r² 从 a 到 b 的积分是 1/a − 1/b。",
        ),
        miss(
          (kq2 / 2) * (1 / (a / 100) - 1 / (b / 100)),
          "The energy came out in J; one joule is 10⁶ µJ.",
          "算出的能量以 J 为单位，1 J = 10⁶ µJ。",
        ),
      ],
      reason: t(
        `$kq^{2} = 8.99 \\times 10^{9} \\times (${sh(q * 1e-9)})^{2} = ${sh(kq2)}\\ \\mathrm{J \\cdot m}$, so

$$W = \\frac{${sh(kq2)}}{2}\\left(\\frac{1}{${sh(a / 100)}} - \\frac{1}{${sh(b / 100)}}\\right) = ${qv(value, "µJ")}.$$`,
        `$kq^{2} = 8.99 \\times 10^{9} \\times (${sh(q * 1e-9)})^{2} = ${sh(kq2)}\\ \\mathrm{J \\cdot m}$，所以

$$W = \\frac{${sh(kq2)}}{2}\\left(\\frac{1}{${sh(a / 100)}} - \\frac{1}{${sh(b / 100)}}\\right) = ${qv(value, "µJ")}。$$`,
      ),
      check: t(
        `This equals the energy of a conducting shell of radius ${a} cm carrying $q$, $\\frac{kq^{2}}{2a} = ${sh((kq2 / 2 / (a / 100)) * 1e6)}\\ \\mathrm{\\mu J}$, minus that of one of radius ${b} cm, $${sh((kq2 / 2 / (b / 100)) * 1e6)}\\ \\mathrm{\\mu J}$. ✓`,
        `它等于半径 ${a} cm、带电 $q$ 的导体球壳的能量 $\\frac{kq^{2}}{2a} = ${sh((kq2 / 2 / (a / 100)) * 1e6)}\\ \\mathrm{\\mu J}$，减去半径 ${b} cm 的球壳的能量 $${sh((kq2 / 2 / (b / 100)) * 1e6)}\\ \\mathrm{\\mu J}$。✓`,
      ),
    };
  },
);

/** BallPart is the region of a charged ball's field asked about: inside it, outside it, or everywhere. */
type BallPart = "inside" | "outside" | "total";

/** ballCases are the charge of a uniformly charged ball in nC, its radius in cm and the region asked about. */
const ballCases: readonly (readonly [number, number, BallPart])[] = [
  [10, 5, "inside"],
  [20, 4, "outside"],
  [15, 3, "total"],
  [8, 2, "inside"],
  [30, 10, "outside"],
  [12, 6, "total"],
  [25, 5, "inside"],
  [6, 1.5, "outside"],
  [40, 8, "total"],
  [18, 3, "inside"],
  [9, 2.5, "outside"],
  [50, 20, "total"],
];

/** ballShare is the fraction of kQ²/R stored in each region of a uniformly charged ball's field. */
const ballShare: Record<BallPart, number> = { inside: 1 / 10, outside: 1 / 2, total: 3 / 5 };

const ballKP = quantityKP(
  "energy-inside-and-outside-a-charged-ball",
  t("Energy inside and outside a charged ball", "带电球内外的能量"),
  both(
    regionIntro,
    `A ball of radius $R$ with charge $Q$ spread evenly through it has $E = \\frac{kQr}{R^{3}}$ inside and $E = \\frac{kQ}{r^{2}}$ outside. Integrating shell by shell:

$$W_{\\text{in}} = \\frac{kQ^{2}}{10R}, \\qquad W_{\\text{out}} = \\frac{kQ^{2}}{2R}, \\qquad W = \\frac{3kQ^{2}}{5R}.$$

Only a sixth of the energy is inside the ball; five sixths are in the field outside.

> **Watch out.** Inside, $E$ grows as $r$, so $E^{2}r^{2}$ grows as $r^{4}$ and integrates to $\\frac{R^{5}}{5}$. A conducting sphere, with its charge on the surface, has no field inside at all.`,
    `半径 $R$、电荷 $Q$ 均匀分布在体内的球，内部 $E = \\frac{kQr}{R^{3}}$，外部 $E = \\frac{kQ}{r^{2}}$。逐层积分：

$$W_{\\text{内}} = \\frac{kQ^{2}}{10R}, \\qquad W_{\\text{外}} = \\frac{kQ^{2}}{2R}, \\qquad W = \\frac{3kQ^{2}}{5R}。$$

球内只有六分之一的能量，六分之五在球外的场中。

> **注意。** 球内 $E$ 正比于 $r$，$E^{2}r^{2}$ 正比于 $r^{4}$，积分得 $\\frac{R^{5}}{5}$。导体球的电荷在表面上，内部根本没有场。`,
  ),
  ballCases,
  ([q, r, part]) => {
    const kq2r = (K * (q * 1e-9) ** 2) / (r / 100);
    const value = ballShare[part] * kq2r * 1e6;
    const where = {
      inside: ["inside the ball", "球内"],
      outside: ["in the field outside the ball", "球外的场中"],
      total: ["in the whole field", "整个场中"],
    }[part];
    const others = (Object.keys(ballShare) as BallPart[]).filter((p) => p !== part).map((p) => ballShare[p] * kq2r * 1e6);
    return {
      prompt: t(
        `A charge of $${q}\\ \\mathrm{nC}$ is spread evenly through a ball of radius $${r}\\ \\mathrm{cm}$. How much energy is stored ${where[0]}, in µJ? (${kTex}.)`,
        `$${q}\\ \\mathrm{nC}$ 的电荷均匀分布在半径 $${r}\\ \\mathrm{cm}$ 的球体内。${where[1]}储存了多少能量，以 µJ 为单位？（${kTex}。）`,
      ),
      answer: value,
      unit: "µJ",
      mistakes: [
        miss(
          others[0] ?? Number.NaN,
          "That is the energy of another region; the field inside gives kQ²/(10R), outside kQ²/(2R), in all 3kQ²/(5R).",
          "那是另一区域的能量：球内为 kQ²/(10R)，球外为 kQ²/(2R)，总共 3kQ²/(5R)。",
        ),
        miss(
          others[1] ?? Number.NaN,
          "That is the energy of another region; the field inside gives kQ²/(10R), outside kQ²/(2R), in all 3kQ²/(5R).",
          "那是另一区域的能量：球内为 kQ²/(10R)，球外为 kQ²/(2R)，总共 3kQ²/(5R)。",
        ),
        miss(
          kq2r * 1e6 * (part === "inside" ? 1 / 6 : part === "outside" ? 1 : 1 / 2),
          "Inside, E² r² grows as r⁴ and integrates to R⁵/5; keep the ½ in u = ε₀E²/2.",
          "球内 E² r² 正比于 r⁴，积分得 R⁵/5；u = ε₀E²/2 中的 ½ 要保留。",
        ),
      ],
      reason: t(
        `$\\frac{kQ^{2}}{R} = \\frac{8.99 \\times 10^{9} \\times (${sh(q * 1e-9)})^{2}}{${sh(r / 100)}} = ${sh(kq2r * 1e6)}\\ \\mathrm{\\mu J}$, and the share ${where[0]} is $${part === "inside" ? "\\frac{1}{10}" : part === "outside" ? "\\frac{1}{2}" : "\\frac{3}{5}"}$:

$$W = ${qv(value, "µJ")}.$$`,
        `$\\frac{kQ^{2}}{R} = \\frac{8.99 \\times 10^{9} \\times (${sh(q * 1e-9)})^{2}}{${sh(r / 100)}} = ${sh(kq2r * 1e6)}\\ \\mathrm{\\mu J}$，${where[1]}占的份额为 $${part === "inside" ? "\\frac{1}{10}" : part === "outside" ? "\\frac{1}{2}" : "\\frac{3}{5}"}$：

$$W = ${qv(value, "µJ")}。$$`,
      ),
      check: t(
        `The parts add up: $\\frac{1}{10} + \\frac{1}{2} = \\frac{3}{5}$, so inside $${sh(0.1 * kq2r * 1e6)}$ plus outside $${sh(0.5 * kq2r * 1e6)}$ gives $${sh(0.6 * kq2r * 1e6)}\\ \\mathrm{\\mu J}$ in all. ✓`,
        `各部分相加：$\\frac{1}{10} + \\frac{1}{2} = \\frac{3}{5}$，球内 $${sh(0.1 * kq2r * 1e6)}$ 加球外 $${sh(0.5 * kq2r * 1e6)}$，共 $${sh(0.6 * kq2r * 1e6)}\\ \\mathrm{\\mu J}$。✓`,
      ),
    };
  },
);

/** coaxCases are a line charge in nC/m, the inner and outer radii of the region in mm and its length in m. */
const coaxCases: readonly (readonly [number, number, number, number])[] = [
  [50, 1, 5, 2],
  [20, 2, 8, 10],
  [100, 0.5, 4, 1],
  [30, 1, 10, 5],
  [80, 3, 6, 0.5],
  [15, 0.2, 2, 20],
  [60, 2, 20, 3],
  [40, 1.5, 3, 4],
  [120, 1, 3, 0.2],
  [25, 0.5, 10, 8],
  [70, 4, 12, 1.5],
  [10, 1, 50, 50],
];

const coaxKP = quantityKP(
  "energy-in-a-cylindrical-region",
  t("Energy in a cylindrical region around a line charge", "线电荷周围圆柱区域中的能量"),
  both(
    regionIntro,
    `A long line charge $\\lambda$, or the inner wire of a coaxial cable, has $E = \\frac{\\lambda}{2\\pi\\varepsilon_0 s} = \\frac{2k\\lambda}{s}$. Between radii $a$ and $b$, along a length $L$:

$$W = \\int_a^b \\frac{\\varepsilon_0}{2}\\left(\\frac{\\lambda}{2\\pi\\varepsilon_0 s}\\right)^{2}2\\pi sL\\,ds = \\frac{\\lambda^{2}L}{4\\pi\\varepsilon_0}\\ln\\frac{b}{a} = k\\lambda^{2}L\\ln\\frac{b}{a}.$$

It agrees with $\\frac{Q^{2}}{2C}$ for a coaxial capacitor, $C = \\frac{2\\pi\\varepsilon_0 L}{\\ln(b/a)}$.

> **Watch out.** The logarithm is natural, and $\\frac{b}{a}$ has no units, so millimetres can stay millimetres inside it.`,
    `长线电荷 $\\lambda$，或同轴电缆的内导线，有 $E = \\frac{\\lambda}{2\\pi\\varepsilon_0 s} = \\frac{2k\\lambda}{s}$。在半径 $a$ 与 $b$ 之间、长度 $L$ 上：

$$W = \\int_a^b \\frac{\\varepsilon_0}{2}\\left(\\frac{\\lambda}{2\\pi\\varepsilon_0 s}\\right)^{2}2\\pi sL\\,ds = \\frac{\\lambda^{2}L}{4\\pi\\varepsilon_0}\\ln\\frac{b}{a} = k\\lambda^{2}L\\ln\\frac{b}{a}。$$

它与同轴电容器的 $\\frac{Q^{2}}{2C}$ 一致，其中 $C = \\frac{2\\pi\\varepsilon_0 L}{\\ln(b/a)}$。

> **注意。** 对数是自然对数；$\\frac{b}{a}$ 没有单位，括号里的毫米不必换算。`,
  ),
  coaxCases,
  ([lam, a, b, len]) => {
    const kl2 = K * (lam * 1e-9) ** 2;
    const value = kl2 * len * Math.log(b / a) * 1e6;
    return {
      prompt: t(
        `A long straight wire carries $${lam}\\ \\mathrm{nC/m}$. How much electrostatic energy is stored in the space between $s = ${a}\\ \\mathrm{mm}$ and $s = ${b}\\ \\mathrm{mm}$ from it, along a length of $${len}\\ \\mathrm{m}$, in µJ? (${kTex}.)`,
        `一根长直导线带 $${lam}\\ \\mathrm{nC/m}$。离它 $s = ${a}\\ \\mathrm{mm}$ 到 $s = ${b}\\ \\mathrm{mm}$ 之间、长 $${len}\\ \\mathrm{m}$ 的空间储存了多少静电能，以 µJ 为单位？（${kTex}。）`,
      ),
      answer: value,
      unit: "µJ",
      mistakes: [
        miss(2 * value, "The ½ in u = ε₀E²/2 brings 2kλ² down to kλ².", "u = ε₀E²/2 中的 ½ 把 2kλ² 变成 kλ²。"),
        miss(
          value / 2,
          "With E = 2kλ/s, (ε₀/2)E² · 2πs integrates to kλ² ln(b/a), with no further ½.",
          "E = 2kλ/s 时，(ε₀/2)E² · 2πs 积分得 kλ² ln(b/a)，没有另外的 ½。",
        ),
        miss(kl2 * len * Math.log10(b / a) * 1e6, "The integral of 1/s is the natural logarithm.", "1/s 的积分是自然对数。"),
        miss(
          kl2 * len * (1 - a / b) * 1e6,
          "E falls as 1/s, so E² · 2πs falls as 1/s and integrates to a logarithm.",
          "E 按 1/s 减小，E² · 2πs 按 1/s 减小，积分得对数。",
        ),
      ],
      reason: t(
        `$k\\lambda^{2} = 8.99 \\times 10^{9} \\times (${sh(lam * 1e-9)})^{2} = ${sh(kl2)}\\ \\mathrm{J/m}$ and $\\ln\\frac{${b}}{${a}} = ${sh(Math.log(b / a))}$, so

$$W = ${sh(kl2)} \\times ${len} \\times ${sh(Math.log(b / a))} = ${qv(value, "µJ")}.$$`,
        `$k\\lambda^{2} = 8.99 \\times 10^{9} \\times (${sh(lam * 1e-9)})^{2} = ${sh(kl2)}\\ \\mathrm{J/m}$，$\\ln\\frac{${b}}{${a}} = ${sh(Math.log(b / a))}$，所以

$$W = ${sh(kl2)} \\times ${len} \\times ${sh(Math.log(b / a))} = ${qv(value, "µJ")}。$$`,
      ),
      check: t(
        `As a coaxial capacitor: $Q = ${sh(lam * 1e-9 * len)}\\ \\mathrm{C}$, $C = \\frac{${len}}{2k\\ln(b/a)} = ${sh(len / (2 * K * Math.log(b / a)))}\\ \\mathrm{F}$, and $\\frac{Q^{2}}{2C} \\approx ${sh(((lam * 1e-9 * len) ** 2 / (2 * (len / (2 * K * Math.log(b / a))))) * 1e6)}\\ \\mathrm{\\mu J}$. ✓`,
        `看作同轴电容器：$Q = ${sh(lam * 1e-9 * len)}\\ \\mathrm{C}$，$C = \\frac{${len}}{2k\\ln(b/a)} = ${sh(len / (2 * K * Math.log(b / a)))}\\ \\mathrm{F}$，$\\frac{Q^{2}}{2C} \\approx ${sh(((lam * 1e-9 * len) ** 2 / (2 * (len / (2 * K * Math.log(b / a))))) * 1e6)}\\ \\mathrm{\\mu J}$。✓`,
      ),
    };
  },
);

/** energyStoredInARegionOfField teaches how to find the electrostatic energy stored in one region of a field by integrating ε₀E²/2. */
export const energyStoredInARegionOfField: TopicDef = {
  id: "energy-stored-in-a-region-of-field",
  title: t("Energy Stored in a Region of Field", "一个区域的场所储存的能量"),
  summary: t(
    "Integrate u = ε₀E²/2 over shells to find the energy in a region around a point charge, inside and outside a uniformly charged ball, and around a line charge.",
    "对薄壳积分 u = ε₀E²/2，求点电荷周围某一区域、均匀带电球内外，以及线电荷周围的能量。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electrostatic-energy-of-charges", "capacitance-of-capacitors"],
  encompasses: [],
  intro: t(
    `The work needed to assemble charges can be written as an integral over the field they make. That changes the picture: the energy is not in the charges but spread through space, with density $\\frac{\\varepsilon_0}{2}E^{2}$.

So you can ask how much energy lies in one region, close to a charge or far from it, inside a ball or outside it. The answers show where the field is strong and why a point charge would carry infinite energy.

In this lesson you integrate the energy density over shells around a point charge, a charged ball and a line charge.`,
    `组装电荷所需的功可以写成对它们所产生的场的积分。这改变了图像：能量不在电荷上，而是以密度 $\\frac{\\varepsilon_0}{2}E^{2}$ 分布在空间中。

于是可以问：某一区域，靠近电荷或远离电荷、球内或球外，有多少能量。答案显示出场在哪里强，以及点电荷为什么会有无穷大的能量。

这节课对点电荷、带电球和线电荷周围的薄壳积分能量密度。`,
  ),
  knowledgePoints: [shellKP, ballKP, coaxKP],
};

// Electric dipoles in nonuniform fields

const nonuniformIntro = t(
  `In a uniform field the forces on the two ends of a dipole cancel, leaving only a torque. In a **nonuniform** field they do not: the end in the stronger field is pulled harder. For a small dipole $\\vec p$

$$\\vec F = (\\vec p \\cdot \\nabla)\\vec E, \\qquad U = -\\vec p \\cdot \\vec E.$$

A dipole lined up with the field is drawn toward where the field is **stronger**; that is why charged objects pick up neutral bits of paper, whose molecules are polarized along the field.`,
  `在均匀场中，偶极子两端所受的力相互抵消，只剩力矩。在**非均匀**场中则不然：处在较强场中的一端受力更大。对小偶极子 $\\vec p$

$$\\vec F = (\\vec p \\cdot \\nabla)\\vec E, \\qquad U = -\\vec p \\cdot \\vec E。$$

与场同向排列的偶极子被拉向场**更强**的地方；带电物体能吸起中性的纸屑，就是因为纸屑的分子沿场被极化了。`,
);

/** pullCases are a point charge in nC, the dipole's end charges in nC and spacing in mm, and the distance in cm. */
const pullCases: readonly (readonly [number, number, number, number])[] = [
  [10, 2, 1, 5],
  [20, 1, 2, 4],
  [5, 3, 1, 2],
  [50, 0.5, 2, 10],
  [15, 2, 0.5, 3],
  [8, 4, 1, 6],
  [30, 1, 1, 5],
  [12, 5, 2, 8],
  [40, 2, 3, 12],
  [25, 1.5, 1, 4],
  [6, 6, 0.5, 2.5],
  [100, 0.2, 2, 15],
];

const pullKP = quantityKP(
  "force-on-a-dipole-near-a-point-charge",
  t("The force on a dipole near a point charge", "点电荷附近偶极子所受的力"),
  both(
    nonuniformIntro,
    `On the line from a point charge $Q$ the field is radial, $E = \\frac{kQ}{r^{2}}$. A dipole lying along that line feels

$$F = p\\,\\frac{dE}{dr} = -\\frac{2kQp}{r^{3}},$$

a pull toward $Q$ of size $\\frac{2kQp}{r^{3}}$ when $\\vec p$ points along the field. It falls as $\\frac{1}{r^{3}}$, faster than the $\\frac{1}{r^{2}}$ force on a single charge, because it is the **difference** of two nearly equal forces.

> **Watch out.** Differentiating $\\frac{1}{r^{2}}$ brings down the factor $2$. The force on one end, $\\frac{kQq}{r^{2}}$, is far larger than the net force.`,
    `在从点电荷 $Q$ 出发的直线上，场沿径向，$E = \\frac{kQ}{r^{2}}$。沿这条线放置的偶极子受力

$$F = p\\,\\frac{dE}{dr} = -\\frac{2kQp}{r^{3}}，$$

$\\vec p$ 沿场方向时，它被拉向 $Q$，大小为 $\\frac{2kQp}{r^{3}}$。它按 $\\frac{1}{r^{3}}$ 减小，比单个电荷所受的 $\\frac{1}{r^{2}}$ 力减得快，因为它是两个几乎相等的力之**差**。

> **注意。** 对 $\\frac{1}{r^{2}}$ 求导带出因子 $2$。一端所受的力 $\\frac{kQq}{r^{2}}$ 远大于合力。`,
  ),
  pullCases,
  ([qBig, q, dMm, rCm]) => {
    const p = q * 1e-9 * dMm * 1e-3;
    const r = rCm / 100;
    const value = ((2 * K * qBig * 1e-9 * p) / r ** 3) * 1e6;
    const exact = K * qBig * 1e-9 * q * 1e-9 * (1 / (r - dMm / 2000) ** 2 - 1 / (r + dMm / 2000) ** 2) * 1e6;
    return {
      prompt: t(
        `A small dipole made of charges $\\pm${q}\\ \\mathrm{nC}$ held $${dMm}\\ \\mathrm{mm}$ apart lies along the line from a point charge of $${qBig}\\ \\mathrm{nC}$, at $${rCm}\\ \\mathrm{cm}$ from it, with its moment pointing along the field. What is the size of the net force on the dipole, in µN? (${kTex}.)`,
        `由 $\\pm${q}\\ \\mathrm{nC}$、相距 $${dMm}\\ \\mathrm{mm}$ 的电荷组成的小偶极子，沿着从 $${qBig}\\ \\mathrm{nC}$ 点电荷出发的直线放在距它 $${rCm}\\ \\mathrm{cm}$ 处，偶极矩沿场的方向。偶极子所受合力多大，以 µN 为单位？（${kTex}。）`,
      ),
      answer: value,
      unit: "µN",
      mistakes: [
        miss(value / 2, "dE/dr of kQ/r² is −2kQ/r³: keep the 2.", "kQ/r² 对 r 求导得 −2kQ/r³：别丢掉 2。"),
        miss(
          ((K * qBig * 1e-9 * q * 1e-9) / r ** 2) * 1e6,
          "That is the force on one end; the two ends nearly cancel.",
          "那是一端所受的力，两端的力几乎抵消。",
        ),
        miss(
          ((2 * K * qBig * 1e-9 * p) / r ** 2) * 1e6,
          "The force goes as the derivative of E, which falls as 1/r³.",
          "力正比于 E 的导数，按 1/r³ 减小。",
        ),
        miss(
          value * 1.5,
          "On the line from the charge the force is 2kQp/r³; 3kQp/r³ is not a coefficient here.",
          "在从电荷出发的直线上力为 2kQp/r³，这里没有系数 3。",
        ),
      ],
      reason: t(
        `$p = ${sh(q * 1e-9)} \\times ${sh(dMm * 1e-3)} = ${sh(p)}\\ \\mathrm{C \\cdot m}$, so

$$F = \\frac{2kQp}{r^{3}} = \\frac{2 \\times 8.99 \\times 10^{9} \\times ${sh(qBig * 1e-9)} \\times ${sh(p)}}{(${sh(r)})^{3}} = ${qv(value, "µN")},$$

a pull toward the charge.`,
        `$p = ${sh(q * 1e-9)} \\times ${sh(dMm * 1e-3)} = ${sh(p)}\\ \\mathrm{C \\cdot m}$，所以

$$F = \\frac{2kQp}{r^{3}} = \\frac{2 \\times 8.99 \\times 10^{9} \\times ${sh(qBig * 1e-9)} \\times ${sh(p)}}{(${sh(r)})^{3}} = ${qv(value, "µN")}，$$

方向指向点电荷。`,
      ),
      check: t(
        `Adding the two Coulomb forces exactly, with the ends at $r \\mp \\frac{d}{2}$, gives $${sh(exact)}\\ \\mathrm{\\mu N}$, nearly the same because $d \\ll r$. ✓`,
        `把两端（位于 $r \\mp \\frac{d}{2}$）的库仑力精确相加，得 $${sh(exact)}\\ \\mathrm{\\mu N}$，几乎相同，因为 $d \\ll r$。✓`,
      ),
    };
  },
);

/** tiltCases are a point charge in nC, a dipole moment in units of 10⁻¹² C·m, the distance in cm and the angle between p and E in degrees. */
const tiltCases: readonly (readonly [number, number, number, number])[] = [
  [50, 2, 5, 0],
  [20, 5, 3, 180],
  [100, 1, 4, 60],
  [30, 4, 2, 120],
  [80, 3, 6, 0],
  [40, 6, 5, 100],
  [60, 2, 3, 45],
  [25, 8, 4, 150],
  [120, 1.5, 8, 180],
  [10, 10, 2, 30],
  [70, 4, 7, 135],
  [200, 0.5, 10, 0],
];

const tiltKP = quantityKP(
  "energy-of-a-dipole-near-a-point-charge",
  t("The energy of a dipole near a point charge", "点电荷附近偶极子的能量"),
  both(
    nonuniformIntro,
    `The energy of a small dipole in the field of a point charge uses the field at the dipole's centre:

$$U = -pE\\cos\\alpha = -\\frac{kQp\\cos\\alpha}{r^{2}},$$

where $\\alpha$ is the angle between $\\vec p$ and $\\vec E$. It is lowest, and negative, when the dipole points along the field, and highest when it points against it.

> **Watch out.** The energy goes as $\\frac{1}{r^{2}}$, like the field, not as $\\frac{1}{r}$ like the potential of a single charge. At $\\alpha = 90^{\\circ}$ it is zero.`,
    `小偶极子在点电荷场中的能量，用偶极子中心处的场：

$$U = -pE\\cos\\alpha = -\\frac{kQp\\cos\\alpha}{r^{2}}，$$

其中 $\\alpha$ 是 $\\vec p$ 与 $\\vec E$ 的夹角。偶极子沿场方向时能量最低且为负，逆着场时最高。

> **注意。** 能量与场一样按 $\\frac{1}{r^{2}}$ 变化，而不像单个电荷的电势那样按 $\\frac{1}{r}$ 变化。$\\alpha = 90^{\\circ}$ 时为零。`,
  ),
  tiltCases,
  ([qBig, pE12, rCm, alpha]) => {
    const p = pE12 * 1e-12;
    const r = rCm / 100;
    const e = (K * qBig * 1e-9) / r ** 2;
    const value = -p * e * Math.cos(alpha * DEG) * 1e6;
    return {
      prompt: t(
        `A small dipole of moment $${sh(p)}\\ \\mathrm{C \\cdot m}$ sits $${rCm}\\ \\mathrm{cm}$ from a point charge of $${qBig}\\ \\mathrm{nC}$, its moment at $${alpha}^{\\circ}$ to the field there. What is its potential energy $U = -\\vec p \\cdot \\vec E$, in µJ? (${kTex}.)`,
        `偶极矩为 $${sh(p)}\\ \\mathrm{C \\cdot m}$ 的小偶极子位于距 $${qBig}\\ \\mathrm{nC}$ 点电荷 $${rCm}\\ \\mathrm{cm}$ 处，偶极矩与该处的场成 $${alpha}^{\\circ}$。它的势能 $U = -\\vec p \\cdot \\vec E$ 是多少 µJ？（${kTex}。）`,
      ),
      answer: value,
      unit: "µJ",
      mistakes: [
        miss(-value, "U = −p·E: lowest when p points along E.", "U = −p·E：p 沿 E 时最低。"),
        miss(
          -p * e * r * Math.cos(alpha * DEG) * 1e6,
          "Use the field kQ/r² at the dipole, not the potential kQ/r.",
          "用偶极子处的场 kQ/r²，而不是电势 kQ/r。",
        ),
        miss(
          -p * e * Math.sin(alpha * DEG) * 1e6,
          "The dot product takes the cosine; the sine belongs to the torque.",
          "点积取余弦，正弦属于力矩。",
        ),
        miss(-p * e * 1e6, "Include cos α for the angle between p and E.", "要乘上 p 与 E 夹角的 cos α。"),
      ],
      reason: t(
        `The field there is $E = \\frac{kQ}{r^{2}} = ${sh(e)}\\ \\mathrm{V/m}$, so

$$U = -pE\\cos\\alpha = -${sh(p)} \\times ${sh(e)} \\times \\cos${alpha}^{\\circ} = ${qv(value, "µJ")}.$$`,
        `该处的场为 $E = \\frac{kQ}{r^{2}} = ${sh(e)}\\ \\mathrm{V/m}$，所以

$$U = -pE\\cos\\alpha = -${sh(p)} \\times ${sh(e)} \\times \\cos${alpha}^{\\circ} = ${qv(value, "µJ")}。$$`,
      ),
      check: t(
        `${alpha < 90 ? "The moment leans along the field, so the energy is negative" : "The moment leans against the field, so the energy is positive"}, and it is $\\cos${alpha}^{\\circ} = ${sh(Math.cos(alpha * DEG))}$ times the extreme $\\mp pE = \\mp${sh(p * e * 1e6)}\\ \\mathrm{\\mu J}$. ✓`,
        `${alpha < 90 ? "偶极矩偏向场的方向，能量为负" : "偶极矩偏向逆场方向，能量为正"}，且是极值 $\\mp pE = \\mp${sh(p * e * 1e6)}\\ \\mathrm{\\mu J}$ 的 $\\cos${alpha}^{\\circ} = ${sh(Math.cos(alpha * DEG))}$ 倍。✓`,
      ),
    };
  },
);

/** pairCases are two dipole moments in units of 10⁻¹² C·m, their distance in cm, and whether they lie end to end or side by side. */
const pairCases: readonly (readonly [number, number, number, "end" | "side"])[] = [
  [3, 2, 2, "end"],
  [5, 5, 3, "side"],
  [2, 4, 1.5, "end"],
  [6, 1, 2, "side"],
  [4, 4, 4, "end"],
  [8, 3, 5, "side"],
  [1, 6, 1, "end"],
  [10, 2, 3, "side"],
  [5, 7, 2.5, "end"],
  [3, 9, 2, "side"],
  [12, 4, 6, "end"],
  [7, 7, 3.5, "side"],
];

const pairKP = quantityKP(
  "force-between-two-dipoles",
  t("The force between two dipoles", "两个偶极子之间的力"),
  both(
    nonuniformIntro,
    `The field of a dipole $p_1$ is $\\frac{2kp_1}{r^{3}}$ along its axis and $\\frac{kp_1}{r^{3}}$ to its side. A second dipole $p_2$, parallel to the first, feels the gradient of that field:

$$F_{\\text{end to end}} = \\frac{6kp_1p_2}{r^{4}}\\ \\text{(attract)}, \\qquad F_{\\text{side by side}} = \\frac{3kp_1p_2}{r^{4}}\\ \\text{(repel)}.$$

The force falls as $\\frac{1}{r^{4}}$: dipoles barely interact once they are a few sizes apart.

> **Watch out.** Differentiating $\\frac{1}{r^{3}}$ brings down a $3$; end to end there is also the $2$ of the axial field, giving $6$.`,
    `偶极子 $p_1$ 的场，沿其轴线为 $\\frac{2kp_1}{r^{3}}$，在侧面为 $\\frac{kp_1}{r^{3}}$。与它平行的第二个偶极子 $p_2$ 感受到这个场的梯度：

$$F_{\\text{首尾相接}} = \\frac{6kp_1p_2}{r^{4}}\\ \\text{（相吸）}, \\qquad F_{\\text{并排}} = \\frac{3kp_1p_2}{r^{4}}\\ \\text{（相斥）}。$$

力按 $\\frac{1}{r^{4}}$ 减小：相距几倍自身尺寸后，偶极子几乎不再相互作用。

> **注意。** 对 $\\frac{1}{r^{3}}$ 求导带下 $3$；首尾相接时还有轴向场的 $2$，合起来是 $6$。`,
  ),
  pairCases,
  ([p1, p2, rCm, how]) => {
    const r = rCm / 100;
    const base = (K * p1 * 1e-12 * p2 * 1e-12) / r ** 4;
    const coef = how === "end" ? 6 : 3;
    const value = coef * base * 1e6;
    return {
      prompt: t(
        `Two small dipoles of moments $${sh(p1 * 1e-12)}$ and $${sh(p2 * 1e-12)}\\ \\mathrm{C \\cdot m}$ point the same way and are $${rCm}\\ \\mathrm{cm}$ apart, ${how === "end" ? "one behind the other along their common axis" : "side by side, the line between them perpendicular to the moments"}. What is the size of the force between them, in µN? (${kTex}.)`,
        `偶极矩为 $${sh(p1 * 1e-12)}$ 和 $${sh(p2 * 1e-12)}\\ \\mathrm{C \\cdot m}$ 的两个小偶极子同向，相距 $${rCm}\\ \\mathrm{cm}$，${how === "end" ? "沿共同的轴线一前一后" : "并排放置，连线垂直于偶极矩"}。它们之间的力多大，以 µN 为单位？（${kTex}。）`,
      ),
      answer: value,
      unit: "µN",
      mistakes: [
        miss(
          (9 - coef) * base * 1e6,
          how === "end"
            ? "End to end the axial field 2kp/r³ gives 6kp₁p₂/r⁴; 3 is for side by side."
            : "Side by side the field is kp/r³, giving 3kp₁p₂/r⁴; 6 is for end to end.",
          how === "end"
            ? "首尾相接时轴向场为 2kp/r³，得 6kp₁p₂/r⁴；3 是并排的系数。"
            : "并排时场为 kp/r³，得 3kp₁p₂/r⁴；6 是首尾相接的系数。",
        ),
        miss((coef / 3) * base * 1e6, "Differentiating 1/r³ brings down a 3.", "对 1/r³ 求导带下因子 3。"),
        miss(
          (coef / 3) * base * r * 1e6,
          "The force is the gradient of a 1/r³ field, so it falls as 1/r⁴.",
          "力是 1/r³ 场的梯度，按 1/r⁴ 减小。",
        ),
      ],
      reason: t(
        `$\\frac{kp_1p_2}{r^{4}} = \\frac{8.99 \\times 10^{9} \\times ${sh(p1 * 1e-12)} \\times ${sh(p2 * 1e-12)}}{(${sh(r)})^{4}} = ${sh(base * 1e6)}\\ \\mathrm{\\mu N}$, and ${how === "end" ? "end to end" : "side by side"} the coefficient is $${coef}$:

$$F = ${coef} \\times ${sh(base * 1e6)} = ${qv(value, "µN")},$$

${how === "end" ? "an attraction" : "a repulsion"}.`,
        `$\\frac{kp_1p_2}{r^{4}} = \\frac{8.99 \\times 10^{9} \\times ${sh(p1 * 1e-12)} \\times ${sh(p2 * 1e-12)}}{(${sh(r)})^{4}} = ${sh(base * 1e6)}\\ \\mathrm{\\mu N}$，${how === "end" ? "首尾相接" : "并排"}时系数为 $${coef}$：

$$F = ${coef} \\times ${sh(base * 1e6)} = ${qv(value, "µN")}，$$

${how === "end" ? "为吸引力" : "为排斥力"}。`,
      ),
      check: t(
        `End to end, $+$ faces $-$ across the gap and they attract; side by side, like ends sit beside like ends and they repel, half as strongly. ✓`,
        `首尾相接时，隔着间隙相对的是 $+$ 与 $-$，相互吸引；并排时同号端彼此相邻，相互排斥，强度只有一半。✓`,
      ),
    };
  },
);

/** electricDipolesInNonuniformFields teaches the force and energy of an electric dipole where the field changes from place to place. */
export const electricDipolesInNonuniformFields: TopicDef = {
  id: "electric-dipoles-in-nonuniform-fields",
  title: t("Electric Dipoles in Nonuniform Fields", "非均匀电场中的电偶极子"),
  summary: t(
    "Find the net force F = (p·∇)E on a dipole near a point charge, its energy U = −p·E there, and the force between two dipoles end to end and side by side.",
    "求点电荷附近偶极子所受的合力 F = (p·∇)E、它在那里的能量 U = −p·E，以及两个偶极子首尾相接和并排时的相互作用力。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["multipole-expansion", "electric-dipoles-in-uniform-fields"],
  encompasses: [],
  intro: t(
    `A neutral object with separated charges, a dipole, feels no net force in a uniform field. Put it near a charge, where the field changes from place to place, and it is pulled.

That pull explains why a charged comb picks up paper, why polar molecules cling to ions, and why molecules attract one another at all. It is weaker and shorter in range than the force between charges, because it is the small difference of two large forces.

In this lesson you find the force on a dipole near a point charge, its energy there, and the force between two dipoles.`,
    `电荷分开的中性物体，即偶极子，在均匀场中不受合力。把它放到电荷附近，场随位置变化，它就被拉动。

这种拉力解释了带电梳子为什么能吸起纸屑，极性分子为什么附着在离子上，以及分子之间为什么会相互吸引。它比电荷之间的力弱、作用距离短，因为它是两个大力之间的小差值。

这节课求点电荷附近偶极子所受的力和能量，以及两个偶极子之间的力。`,
  ),
  knowledgePoints: [pullKP, tiltKP, pairKP],
};

// Image charges near spheres and corners

const imageIntro = t(
  `The method of images replaces a grounded conductor by fictitious charges outside the region of interest, chosen so that the conductor's surface stays at zero potential. By uniqueness, the field in the region is then right, and so is the **force** on the real charge: it is the force from the images.

- A charge $q$ at distance $d$ from the centre of a grounded sphere of radius $R$ has an image $q' = -\\frac{R}{d}q$ at $\\frac{R^{2}}{d}$ from the centre.
- Two grounded planes meeting at a right angle need three images: $-q$ mirrored in each plane, and $+q$ mirrored in both.`,
  `镜像法用所关心区域之外的假想电荷代替接地导体，选取它们使导体表面保持零电势。由唯一性定理，区域内的场就是正确的，实际电荷所受的**力**也正确：就是镜像电荷对它的力。

- 电荷 $q$ 距半径为 $R$ 的接地球的球心 $d$，像电荷为 $q' = -\\frac{R}{d}q$，位于距球心 $\\frac{R^{2}}{d}$ 处。
- 两块成直角的接地平面需要三个像：分别在两个平面中镜像的 $-q$，以及在两个平面中都镜像一次的 $+q$。`,
);

/** sphereCases are a charge in nC, a sphere's radius in cm and the charge's distance from the centre in cm. */
const sphereCases: readonly (readonly [number, number, number])[] = [
  [10, 5, 10],
  [20, 3, 5],
  [5, 2, 8],
  [15, 10, 15],
  [8, 4, 6],
  [30, 5, 20],
  [12, 6, 8],
  [25, 2, 4],
  [6, 8, 10],
  [40, 10, 30],
  [18, 3, 9],
  [50, 5, 7],
];

const groundedKP = quantityKP(
  "force-near-a-grounded-sphere",
  t("The force on a charge near a grounded sphere", "接地球附近电荷所受的力"),
  both(
    imageIntro,
    `The force on $q$ is the Coulomb attraction of its image $q' = -\\frac{R}{d}q$, which sits at $\\frac{R^{2}}{d}$ from the centre, a distance $d - \\frac{R^{2}}{d}$ from $q$:

$$F = \\frac{k q^{2}(R/d)}{(d - R^{2}/d)^{2}} = \\frac{kq^{2}Rd}{(d^{2} - R^{2})^{2}}.$$

Far away it falls as $\\frac{1}{d^{3}}$; close to the surface it approaches the plane result $\\frac{kq^{2}}{4x^{2}}$, with $x = d - R$.

> **Watch out.** The image is not at the centre and is not $-q$: both its size and its place depend on $d$.`,
    `$q$ 所受的力就是像电荷 $q' = -\\frac{R}{d}q$ 的库仑吸引力。像位于距球心 $\\frac{R^{2}}{d}$ 处，与 $q$ 相距 $d - \\frac{R^{2}}{d}$：

$$F = \\frac{k q^{2}(R/d)}{(d - R^{2}/d)^{2}} = \\frac{kq^{2}Rd}{(d^{2} - R^{2})^{2}}。$$

远处它按 $\\frac{1}{d^{3}}$ 减小；靠近表面时趋于平面的结果 $\\frac{kq^{2}}{4x^{2}}$，其中 $x = d - R$。

> **注意。** 像电荷不在球心，也不是 $-q$：它的大小和位置都取决于 $d$。`,
  ),
  sphereCases,
  ([q, rCm, dCm]) => {
    const R = rCm / 100;
    const d = dCm / 100;
    const kq2 = K * (q * 1e-9) ** 2;
    const value = ((kq2 * R * d) / (d * d - R * R) ** 2) * 1e6;
    return {
      prompt: t(
        `A charge of $${q}\\ \\mathrm{nC}$ is $${dCm}\\ \\mathrm{cm}$ from the centre of a grounded metal sphere of radius $${rCm}\\ \\mathrm{cm}$. What is the size of the force the sphere exerts on it, in µN? (${kTex}.)`,
        `$${q}\\ \\mathrm{nC}$ 的电荷距半径 $${rCm}\\ \\mathrm{cm}$ 的接地金属球球心 $${dCm}\\ \\mathrm{cm}$。球对它的作用力多大，以 µN 为单位？（${kTex}。）`,
      ),
      answer: value,
      unit: "µN",
      mistakes: [
        miss(
          ((kq2 * R) / d ** 3) * 1e6,
          "The image is at R²/d from the centre, not at the centre.",
          "像电荷位于距球心 R²/d 处，而不在球心。",
        ),
        miss(
          (kq2 / (4 * (d - R) ** 2)) * 1e6,
          "A sphere is not a plane: the image is −qR/d at R²/d, not −q at the mirror point.",
          "球不是平面：像电荷是位于 R²/d 处的 −qR/d，而不是镜像点上的 −q。",
        ),
        miss((kq2 / (d - (R * R) / d) ** 2) * 1e6, "The image charge is −qR/d, smaller than q.", "像电荷是 −qR/d，比 q 小。"),
        miss(
          ((kq2 * R) / (d * (d - R) ** 2)) * 1e6,
          "The image sits inside the sphere at R²/d, so the gap is d − R²/d, not d − R.",
          "像在球内 R²/d 处，间距是 d − R²/d，而不是 d − R。",
        ),
      ],
      reason: t(
        `The image is $q' = -\\frac{${rCm}}{${dCm}}q = ${sh((-q * rCm) / dCm)}\\ \\mathrm{nC}$ at $\\frac{R^{2}}{d} = ${sh((rCm * rCm) / dCm)}\\ \\mathrm{cm}$ from the centre, $${sh(dCm - (rCm * rCm) / dCm)}\\ \\mathrm{cm}$ from $q$:

$$F = \\frac{kq^{2}Rd}{(d^{2} - R^{2})^{2}} = ${qv(value, "µN")},$$

an attraction toward the sphere.`,
        `像电荷 $q' = -\\frac{${rCm}}{${dCm}}q = ${sh((-q * rCm) / dCm)}\\ \\mathrm{nC}$，位于距球心 $\\frac{R^{2}}{d} = ${sh((rCm * rCm) / dCm)}\\ \\mathrm{cm}$ 处，与 $q$ 相距 $${sh(dCm - (rCm * rCm) / dCm)}\\ \\mathrm{cm}$：

$$F = \\frac{kq^{2}Rd}{(d^{2} - R^{2})^{2}} = ${qv(value, "µN")}，$$

为指向球的吸引力。`,
      ),
      check: t(
        `Coulomb's law with the image directly: $\\frac{k \\cdot ${q} \\times ${sh((q * rCm) / dCm)} \\times 10^{-18}}{(${sh(d - (R * R) / d)})^{2}} = ${sh(((K * q * 1e-9 * ((q * rCm) / dCm) * 1e-9) / (d - (R * R) / d) ** 2) * 1e6)}\\ \\mathrm{\\mu N}$. ✓`,
        `直接对像电荷用库仑定律：$\\frac{k \\cdot ${q} \\times ${sh((q * rCm) / dCm)} \\times 10^{-18}}{(${sh(d - (R * R) / d)})^{2}} = ${sh(((K * q * 1e-9 * ((q * rCm) / dCm) * 1e-9) / (d - (R * R) / d) ** 2) * 1e6)}\\ \\mathrm{\\mu N}$。✓`,
      ),
    };
  },
);

const neutralKP = quantityKP(
  "force-near-a-neutral-isolated-sphere",
  t("The force on a charge near a neutral, isolated sphere", "中性孤立球附近电荷所受的力"),
  both(
    imageIntro,
    `An isolated sphere that carries no net charge is not at zero potential. Keep the image $-\\frac{R}{d}q$ at $\\frac{R^{2}}{d}$, which makes the surface an equipotential, and add $+\\frac{R}{d}q$ at the **centre** to make the total charge zero; a charge at the centre keeps the surface an equipotential. The force on $q$ is

$$F = kq^{2}\\frac{R}{d}\\left[\\frac{1}{(d - R^{2}/d)^{2}} - \\frac{1}{d^{2}}\\right],$$

still an attraction, but weaker than for a grounded sphere.

> **Watch out.** Without the charge at the centre the sphere would carry $-\\frac{R}{d}q$, which an isolated neutral sphere cannot.`,
    `不带净电荷的孤立球，电势不为零。保留位于 $\\frac{R^{2}}{d}$ 处的像 $-\\frac{R}{d}q$（它使球面成为等势面），再在**球心**加上 $+\\frac{R}{d}q$，使总电荷为零；球心处的电荷不破坏球面的等势性。$q$ 所受的力为

$$F = kq^{2}\\frac{R}{d}\\left[\\frac{1}{(d - R^{2}/d)^{2}} - \\frac{1}{d^{2}}\\right]，$$

仍是吸引力，但比接地球的弱。

> **注意。** 没有球心处的电荷，球就带了 $-\\frac{R}{d}q$，而孤立的中性球不可能带电。`,
  ),
  sphereCases,
  ([q, rCm, dCm]) => {
    const R = rCm / 100;
    const d = dCm / 100;
    const kq2 = K * (q * 1e-9) ** 2;
    const pull = (kq2 * (R / d)) / (d - (R * R) / d) ** 2;
    const push = (kq2 * (R / d)) / (d * d);
    const value = (pull - push) * 1e6;
    return {
      prompt: t(
        `A charge of $${q}\\ \\mathrm{nC}$ is $${dCm}\\ \\mathrm{cm}$ from the centre of an isolated, uncharged metal sphere of radius $${rCm}\\ \\mathrm{cm}$. What is the size of the force the sphere exerts on it, in µN? (${kTex}.)`,
        `$${q}\\ \\mathrm{nC}$ 的电荷距半径 $${rCm}\\ \\mathrm{cm}$ 的孤立、不带电金属球球心 $${dCm}\\ \\mathrm{cm}$。球对它的作用力多大，以 µN 为单位？（${kTex}。）`,
      ),
      answer: value,
      unit: "µN",
      mistakes: [
        miss(
          pull * 1e6,
          "That is the grounded sphere; a neutral sphere also has +qR/d at its centre, which pushes.",
          "那是接地球；中性球在球心还有 +qR/d，它产生斥力。",
        ),
        miss(
          (pull + push) * 1e6,
          "The charge at the centre has the same sign as q, so it repels: subtract.",
          "球心处的电荷与 q 同号，产生斥力，要相减。",
        ),
        miss(push * 1e6, "Both images act; the nearer, negative one wins.", "两个像都起作用，较近的负像占优。"),
      ],
      reason: t(
        `The image $-\\frac{R}{d}q$ at $\\frac{R^{2}}{d}$ pulls with $${sh(pull * 1e6)}\\ \\mathrm{\\mu N}$; the charge $+\\frac{R}{d}q = ${sh((q * rCm) / dCm)}\\ \\mathrm{nC}$ at the centre pushes with $\\frac{kq^{2}R/d}{d^{2}} = ${sh(push * 1e6)}\\ \\mathrm{\\mu N}$:

$$F = ${sh(pull * 1e6)} - ${sh(push * 1e6)} = ${qv(value, "µN")},$$

an attraction.`,
        `位于 $\\frac{R^{2}}{d}$ 处的像 $-\\frac{R}{d}q$ 以 $${sh(pull * 1e6)}\\ \\mathrm{\\mu N}$ 吸引；球心处的 $+\\frac{R}{d}q = ${sh((q * rCm) / dCm)}\\ \\mathrm{nC}$ 以 $\\frac{kq^{2}R/d}{d^{2}} = ${sh(push * 1e6)}\\ \\mathrm{\\mu N}$ 排斥：

$$F = ${sh(pull * 1e6)} - ${sh(push * 1e6)} = ${qv(value, "µN")}，$$

为吸引力。`,
      ),
      check: t(
        `Far away the force falls as $\\frac{1}{d^{5}}$, faster than the grounded sphere's $\\frac{1}{d^{3}}$, because the sphere is neutral and only polarized; here it is $${sh(value / (pull * 1e6))}$ of the grounded value. ✓`,
        `远处这个力按 $\\frac{1}{d^{5}}$ 减小，比接地球的 $\\frac{1}{d^{3}}$ 快，因为球是中性的，只是被极化；这里它是接地时的 $${sh(value / (pull * 1e6))}$ 倍。✓`,
      ),
    };
  },
);

/** cornerCases are a charge in nC and its distances in cm from two grounded plates that meet at a right angle. */
const cornerCases: readonly (readonly [number, number, number])[] = [
  [20, 2, 2],
  [10, 1, 3],
  [30, 3, 4],
  [15, 2, 5],
  [40, 4, 4],
  [25, 1.5, 2],
  [12, 3, 1],
  [50, 5, 10],
  [8, 1, 1],
  [35, 2, 6],
  [18, 4, 3],
  [60, 6, 8],
];

const cornerKP = quantityKP(
  "charge-in-a-grounded-corner",
  t("A charge in a grounded right-angled corner", "接地直角墙角中的电荷"),
  both(
    imageIntro,
    `Put the corner at the origin and the charge at $(a, b)$. The images are $-q$ at $(-a, b)$ and at $(a, -b)$, and $+q$ at $(-a, -b)$. Each pair of opposite images keeps one plate at zero potential. The force components on $q$ are

$$F_x = -\\frac{kq^{2}}{(2a)^{2}} + \\frac{kq^{2}\\,2a}{\\left[(2a)^{2} + (2b)^{2}\\right]^{3/2}}, \\qquad F_y = -\\frac{kq^{2}}{(2b)^{2}} + \\frac{kq^{2}\\,2b}{\\left[(2a)^{2} + (2b)^{2}\\right]^{3/2}},$$

and $F = \\sqrt{F_x^{2} + F_y^{2}}$.

> **Watch out.** The third image, $+q$ in the far corner, pushes $q$ away and partly offsets the two pulls. Leave it out and the plates are not at zero potential.`,
    `把墙角放在原点，电荷放在 $(a, b)$。像电荷为位于 $(-a, b)$ 和 $(a, -b)$ 的 $-q$，以及位于 $(-a, -b)$ 的 $+q$。每对相对的像使一块板保持零电势。$q$ 所受力的分量为

$$F_x = -\\frac{kq^{2}}{(2a)^{2}} + \\frac{kq^{2}\\,2a}{\\left[(2a)^{2} + (2b)^{2}\\right]^{3/2}}, \\qquad F_y = -\\frac{kq^{2}}{(2b)^{2}} + \\frac{kq^{2}\\,2b}{\\left[(2a)^{2} + (2b)^{2}\\right]^{3/2}}，$$

$F = \\sqrt{F_x^{2} + F_y^{2}}$。

> **注意。** 第三个像，即对角上的 $+q$，把 $q$ 推开，部分抵消两个吸引力。漏掉它，两块板就不在零电势。`,
  ),
  cornerCases,
  ([q, aCm, bCm]) => {
    const a = aCm / 100;
    const b = bCm / 100;
    const kq2 = K * (q * 1e-9) ** 2;
    const far = ((2 * a) ** 2 + (2 * b) ** 2) ** 1.5;
    const fx = -kq2 / (2 * a) ** 2 + (kq2 * 2 * a) / far;
    const fy = -kq2 / (2 * b) ** 2 + (kq2 * 2 * b) / far;
    const value = Math.hypot(fx, fy) * 1e3;
    const two = Math.hypot(kq2 / (2 * a) ** 2, kq2 / (2 * b) ** 2) * 1e3;
    const wrong = Math.hypot(kq2 / (2 * a) ** 2 + (kq2 * 2 * a) / far, kq2 / (2 * b) ** 2 + (kq2 * 2 * b) / far) * 1e3;
    return {
      prompt: t(
        `Two large grounded metal plates meet at a right angle. A charge of $${q}\\ \\mathrm{nC}$ sits $${aCm}\\ \\mathrm{cm}$ from one plate and $${bCm}\\ \\mathrm{cm}$ from the other. What is the size of the force on it, in mN? (${kTex}.)`,
        `两块大的接地金属板成直角相交。$${q}\\ \\mathrm{nC}$ 的电荷距一块板 $${aCm}\\ \\mathrm{cm}$，距另一块 $${bCm}\\ \\mathrm{cm}$。它所受的力多大，以 mN 为单位？（${kTex}。）`,
      ),
      answer: value,
      unit: "mN",
      mistakes: [
        miss(two, "A third image, +q in the far corner, is needed and pushes q outward.", "还需要对角上的第三个像 +q，它把 q 向外推。"),
        miss(
          wrong,
          "The far image has the same sign as q, so it repels; subtract its pull.",
          "对角的像与 q 同号，产生斥力，不能当作吸引力相加。",
        ),
        miss(
          (kq2 / (2 * Math.min(a, b)) ** 2) * 1e3,
          "Both plates act; the nearer one alone is not enough.",
          "两块板都起作用，只算较近的那块不够。",
        ),
        miss(
          Math.hypot(kq2 / a ** 2, kq2 / b ** 2) * 1e3,
          "Each image is mirrored through the plate, so it is 2a, not a, from the charge.",
          "像是关于板对称的，与电荷相距 2a 而不是 a。",
        ),
      ],
      reason: t(
        `With $kq^{2} = ${sh(kq2)}\\ \\mathrm{N \\cdot m^2}$: $F_x = ${sh(fx * 1e3)}\\ \\mathrm{mN}$ and $F_y = ${sh(fy * 1e3)}\\ \\mathrm{mN}$, both toward the plates, so

$$F = \\sqrt{F_x^{2} + F_y^{2}} = ${qv(value, "mN")}.$$`,
        `$kq^{2} = ${sh(kq2)}\\ \\mathrm{N \\cdot m^2}$：$F_x = ${sh(fx * 1e3)}\\ \\mathrm{mN}$，$F_y = ${sh(fy * 1e3)}\\ \\mathrm{mN}$，都指向板，所以

$$F = \\sqrt{F_x^{2} + F_y^{2}} = ${qv(value, "mN")}。$$`,
      ),
      check: t(
        `The potential on the plate $x = 0$, at a point $(0, y)$: the charge and its image across that plate are equally far, and so are the other two, so their contributions cancel in pairs. ✓`,
        `在板 $x = 0$ 上任一点 $(0, y)$：电荷与它关于这块板的像距离相等，另外两个也一样，所以贡献成对抵消，电势为零。✓`,
      ),
    };
  },
);

/** imageChargesNearSpheresAndCorners teaches the forces found with image charges for spheres and for a right-angled corner. */
export const imageChargesNearSpheresAndCorners: TopicDef = {
  id: "image-charges-near-spheres-and-corners",
  title: t("Image Charges near Spheres and Corners", "球与墙角附近的像电荷"),
  summary: t(
    "Use image charges to find the force on a charge near a grounded sphere, near a neutral isolated sphere, and in a grounded right-angled corner.",
    "用像电荷求接地球附近、中性孤立球附近以及接地直角墙角中电荷所受的力。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["method-of-images"],
  encompasses: [],
  intro: t(
    `A charge near a conductor draws charge of the other sign onto the facing surface and is attracted by it. Working out that induced charge directly is hard; the method of images makes it a matter of Coulomb's law.

For a plane one image is enough. A sphere needs an image of a different size, off its centre, and a neutral sphere one more at the centre. A corner of two planes needs three images.

In this lesson you find the force on a charge near a grounded sphere, a neutral sphere and in a grounded corner.`,
    `导体附近的电荷把异号电荷吸到朝向它的表面上，并被它吸引。直接求这些感应电荷很难；镜像法把它变成库仑定律的问题。

对平面，一个像就够了。球需要一个大小不同、偏离球心的像，中性球还要在球心再加一个。两个平面组成的墙角需要三个像。

这节课求接地球附近、中性球附近和接地墙角中电荷所受的力。`,
  ),
  knowledgePoints: [groundedKP, neutralKP, cornerKP],
};

// Quadrupoles

const quadIntro = t(
  `When both the total charge and the dipole moment of an arrangement are zero, the first term left in the multipole expansion is the **quadrupole** term, which falls as $\\frac{1}{r^{3}}$:

$$V_{\\text{quad}} = \\frac{k}{r^{3}}\\sum_i q_i r_i^{2}\\,P_2(\\cos\\theta_i'), \\qquad P_2(x) = \\frac{1}{2}(3x^{2} - 1),$$

where $\\theta_i'$ is the angle between the charge's position and the direction to the field point. The simplest is the **linear quadrupole**: $+q$ at $z = \\pm d$ and $-2q$ at the origin, two dipoles back to back.`,
  `当一个电荷分布的总电荷和偶极矩都为零时，多极展开中剩下的第一项是**四极**项，它按 $\\frac{1}{r^{3}}$ 减小：

$$V_{\\text{四极}} = \\frac{k}{r^{3}}\\sum_i q_i r_i^{2}\\,P_2(\\cos\\theta_i'), \\qquad P_2(x) = \\frac{1}{2}(3x^{2} - 1)，$$

其中 $\\theta_i'$ 是电荷位置与场点方向之间的夹角。最简单的是**线形四极子**：$+q$ 位于 $z = \\pm d$，$-2q$ 位于原点，相当于两个背对背的偶极子。`,
);

/** axisCases are q in nC, the spacing d in mm and the distance along the axis in cm. */
const axisCases: readonly (readonly [number, number, number])[] = [
  [5, 2, 5],
  [10, 1, 3],
  [2, 5, 10],
  [20, 1, 4],
  [8, 3, 6],
  [15, 2, 8],
  [4, 4, 5],
  [50, 0.5, 2],
  [12, 3, 12],
  [30, 2, 10],
  [6, 5, 15],
  [25, 1.5, 3],
];

const axisKP = quantityKP(
  "potential-on-the-axis-of-a-linear-quadrupole",
  t("The potential on the axis of a linear quadrupole", "线形四极子轴线上的电势"),
  both(
    quadIntro,
    `On the axis, $\\theta' = 0$ for both outer charges and $P_2(1) = 1$; the middle charge sits at the origin and contributes nothing to the quadrupole term:

$$V \\approx \\frac{k}{z^{3}}(qd^{2} + qd^{2}) = \\frac{2kqd^{2}}{z^{3}}.$$

The exact potential is $kq\\left(\\frac{1}{z - d} + \\frac{1}{z + d} - \\frac{2}{z}\\right) = \\frac{2kqd^{2}}{z(z^{2} - d^{2})}$, which agrees when $z \\gg d$.

> **Watch out.** The monopole and dipole terms are both zero, so the potential falls as $\\frac{1}{z^{3}}$, not $\\frac{1}{z}$ or $\\frac{1}{z^{2}}$. Both outer charges count.`,
    `在轴线上，两端电荷的 $\\theta' = 0$，$P_2(1) = 1$；中间的电荷在原点，对四极项没有贡献：

$$V \\approx \\frac{k}{z^{3}}(qd^{2} + qd^{2}) = \\frac{2kqd^{2}}{z^{3}}。$$

精确的电势为 $kq\\left(\\frac{1}{z - d} + \\frac{1}{z + d} - \\frac{2}{z}\\right) = \\frac{2kqd^{2}}{z(z^{2} - d^{2})}$，$z \\gg d$ 时与之一致。

> **注意。** 单极项和偶极项都为零，所以电势按 $\\frac{1}{z^{3}}$ 减小，而不是 $\\frac{1}{z}$ 或 $\\frac{1}{z^{2}}$。两端的电荷都要算。`,
  ),
  axisCases,
  ([q, dMm, zCm]) => {
    const d = dMm / 1000;
    const z = zCm / 100;
    const kq = K * q * 1e-9;
    const value = (2 * kq * d * d) / z ** 3;
    const exact = kq * (1 / (z - d) + 1 / (z + d) - 2 / z);
    return {
      prompt: t(
        `Charges of $${q}\\ \\mathrm{nC}$ sit at $z = \\pm${dMm}\\ \\mathrm{mm}$ and a charge of $${-2 * q}\\ \\mathrm{nC}$ at the origin. What is the potential at $z = ${zCm}\\ \\mathrm{cm}$ on the axis, from the quadrupole term? (${kTex}.)`,
        `$${q}\\ \\mathrm{nC}$ 的电荷位于 $z = \\pm${dMm}\\ \\mathrm{mm}$，$${-2 * q}\\ \\mathrm{nC}$ 的电荷位于原点。按四极项，轴线上 $z = ${zCm}\\ \\mathrm{cm}$ 处的电势是多少？（${kTex}。）`,
      ),
      answer: value,
      unit: "V",
      mistakes: [
        miss(value / 2, "Both outer charges contribute q d², giving 2kqd²/z³.", "两端的电荷各贡献 q d²，合起来是 2kqd²/z³。"),
        miss(
          (2 * kq * d) / z ** 2,
          "The dipole moment is zero here; the leading term is the quadrupole, 1/z³.",
          "这里偶极矩为零，首项是四极项，按 1/z³ 变化。",
        ),
        miss((2 * kq * d * d) / z ** 2, "The quadrupole term falls as 1/z³.", "四极项按 1/z³ 减小。"),
        miss(-value, "On the axis the quadrupole term has the sign of the outer charges.", "在轴线上，四极项的符号与两端电荷相同。"),
      ],
      reason: t(
        `$kq = ${sh(kq)}\\ \\mathrm{V \\cdot m}$, $d = ${sh(d)}\\ \\mathrm{m}$, $z = ${sh(z)}\\ \\mathrm{m}$:

$$V = \\frac{2kqd^{2}}{z^{3}} = \\frac{2 \\times ${sh(kq)} \\times (${sh(d)})^{2}}{(${sh(z)})^{3}} = ${qv(value, "V")}.$$`,
        `$kq = ${sh(kq)}\\ \\mathrm{V \\cdot m}$，$d = ${sh(d)}\\ \\mathrm{m}$，$z = ${sh(z)}\\ \\mathrm{m}$：

$$V = \\frac{2kqd^{2}}{z^{3}} = \\frac{2 \\times ${sh(kq)} \\times (${sh(d)})^{2}}{(${sh(z)})^{3}} = ${qv(value, "V")}。$$`,
      ),
      check: t(
        `The exact sum $kq\\left(\\frac{1}{z - d} + \\frac{1}{z + d} - \\frac{2}{z}\\right) = ${sh(exact)}\\ \\mathrm{V}$, larger by the factor $\\frac{z^{2}}{z^{2} - d^{2}} = ${sh((z * z) / (z * z - d * d), 5)}$. ✓`,
        `精确求和 $kq\\left(\\frac{1}{z - d} + \\frac{1}{z + d} - \\frac{2}{z}\\right) = ${sh(exact)}\\ \\mathrm{V}$，大了因子 $\\frac{z^{2}}{z^{2} - d^{2}} = ${sh((z * z) / (z * z - d * d), 5)}$。✓`,
      ),
    };
  },
);

/** angleCases are q in nC, the spacing d in mm, the distance r in cm and the angle from the axis in degrees. */
const angleCases: readonly (readonly [number, number, number, number])[] = [
  [5, 2, 5, 30],
  [10, 1, 3, 90],
  [2, 5, 10, 60],
  [20, 1, 4, 45],
  [8, 3, 6, 120],
  [15, 2, 8, 70],
  [4, 4, 5, 20],
  [50, 0.5, 2, 80],
  [12, 3, 12, 150],
  [30, 2, 10, 40],
  [6, 5, 15, 65],
  [25, 1.5, 3, 10],
];

const angleKP = quantityKP(
  "potential-of-a-linear-quadrupole-off-the-axis",
  t("The potential of a linear quadrupole off the axis", "线形四极子轴外的电势"),
  both(
    quadIntro,
    `At distance $r$ and angle $\\theta$ from the axis, both outer charges have $\\cos\\theta' = \\pm\\cos\\theta$, and $P_2$ is the same for both since it is even:

$$V \\approx \\frac{2kqd^{2}}{r^{3}}P_2(\\cos\\theta) = \\frac{kqd^{2}}{r^{3}}(3\\cos^{2}\\theta - 1).$$

It is positive near the axis, negative near the equator, and zero on the cone $\\cos^{2}\\theta = \\frac{1}{3}$, about $54.7^{\\circ}$.

> **Watch out.** $P_2$ carries a $\\frac{1}{2}$, which cancels the $2$ from the two charges. It is $\\cos^{2}\\theta$, not $\\cos\\theta$.`,
    `在距离 $r$、与轴成 $\\theta$ 角处，两端电荷的 $\\cos\\theta' = \\pm\\cos\\theta$，$P_2$ 是偶函数，所以两者相同：

$$V \\approx \\frac{2kqd^{2}}{r^{3}}P_2(\\cos\\theta) = \\frac{kqd^{2}}{r^{3}}(3\\cos^{2}\\theta - 1)。$$

它在轴附近为正，赤道附近为负，在 $\\cos^{2}\\theta = \\frac{1}{3}$ 即约 $54.7^{\\circ}$ 的锥面上为零。

> **注意。** $P_2$ 带有 $\\frac{1}{2}$，它与两个电荷带来的 $2$ 相消。是 $\\cos^{2}\\theta$，不是 $\\cos\\theta$。`,
  ),
  angleCases,
  ([q, dMm, rCm, th]) => {
    const d = dMm / 1000;
    const r = rCm / 100;
    const kq = K * q * 1e-9;
    const c = Math.cos(th * DEG);
    const value = ((kq * d * d) / r ** 3) * (3 * c * c - 1);
    const exact = kq * (1 / Math.sqrt(r * r + d * d - 2 * r * d * c) + 1 / Math.sqrt(r * r + d * d + 2 * r * d * c) - 2 / r);
    return {
      prompt: t(
        `Charges of $${q}\\ \\mathrm{nC}$ sit at $z = \\pm${dMm}\\ \\mathrm{mm}$ and $${-2 * q}\\ \\mathrm{nC}$ at the origin. From the quadrupole term, what is the potential at $r = ${rCm}\\ \\mathrm{cm}$ from the origin, at $${th}^{\\circ}$ to the $z$ axis? (${kTex}.)`,
        `$${q}\\ \\mathrm{nC}$ 的电荷位于 $z = \\pm${dMm}\\ \\mathrm{mm}$，$${-2 * q}\\ \\mathrm{nC}$ 的电荷位于原点。按四极项，距原点 $r = ${rCm}\\ \\mathrm{cm}$、与 $z$ 轴成 $${th}^{\\circ}$ 处的电势是多少？（${kTex}。）`,
      ),
      answer: value,
      unit: "V",
      mistakes: [
        miss(
          2 * value,
          "P₂ = ½(3cos²θ − 1): its ½ cancels the 2 from the two charges.",
          "P₂ = ½(3cos²θ − 1)：它的 ½ 与两个电荷的 2 相消。",
        ),
        miss(((kq * d * d) / r ** 3) * (3 * c - 1), "P₂ uses cos²θ, not cos θ.", "P₂ 用的是 cos²θ，不是 cos θ。"),
        miss(
          (2 * kq * d * d) / r ** 3,
          "That is the value on the axis; off it, multiply by P₂(cos θ).",
          "那是轴线上的值；离开轴线要乘以 P₂(cos θ)。",
        ),
        miss(
          ((kq * d * d) / r ** 3) * (3 * (1 - c * c) - 1),
          "θ is measured from the axis, so the factor is 3cos²θ − 1.",
          "θ 从轴量起，因子是 3cos²θ − 1。",
        ),
      ],
      reason: t(
        `$\\cos^{2}${th}^{\\circ} = ${sh(c * c)}$, so $3\\cos^{2}\\theta - 1 = ${sh(3 * c * c - 1)}$, and

$$V = \\frac{kqd^{2}}{r^{3}}(3\\cos^{2}\\theta - 1) = ${sh((kq * d * d) / r ** 3)} \\times ${sh(3 * c * c - 1)} = ${qv(value, "V")}.$$`,
        `$\\cos^{2}${th}^{\\circ} = ${sh(c * c)}$，$3\\cos^{2}\\theta - 1 = ${sh(3 * c * c - 1)}$，所以

$$V = \\frac{kqd^{2}}{r^{3}}(3\\cos^{2}\\theta - 1) = ${sh((kq * d * d) / r ** 3)} \\times ${sh(3 * c * c - 1)} = ${qv(value, "V")}。$$`,
      ),
      check: t(
        `Summing the three charges exactly gives $${sh(exact)}\\ \\mathrm{V}$, close because $d \\ll r$. ✓`,
        `对三个电荷精确求和得 $${sh(exact)}\\ \\mathrm{V}$，因为 $d \\ll r$，两者很接近。✓`,
      ),
    };
  },
);

/** squareCases are q in nC, the half-diagonal a in mm, the distance in cm, and whether the point lies on the line through the positive or the negative charges. */
const squareCases: readonly (readonly [number, number, number, "plus" | "minus"])[] = [
  [5, 2, 5, "plus"],
  [10, 1, 3, "minus"],
  [2, 5, 10, "plus"],
  [20, 1, 4, "minus"],
  [8, 3, 6, "plus"],
  [15, 2, 8, "minus"],
  [4, 4, 5, "plus"],
  [50, 0.5, 2, "minus"],
  [12, 3, 12, "plus"],
  [30, 2, 10, "minus"],
  [6, 5, 15, "plus"],
  [25, 1.5, 3, "minus"],
];

const squareKP = quantityKP(
  "potential-of-a-square-quadrupole",
  t("The potential of a square quadrupole", "正方形四极子的电势"),
  both(
    quadIntro,
    `Put $+q$ at $(\\pm a, 0)$ and $-q$ at $(0, \\pm a)$, alternate corners of a square. On the $x$ axis, far away, expand each term to order $\\frac{a^{2}}{x^{3}}$:

$$kq\\left(\\frac{1}{x - a} + \\frac{1}{x + a}\\right) \\approx \\frac{2kq}{x} + \\frac{2kqa^{2}}{x^{3}}, \\qquad -\\frac{2kq}{\\sqrt{x^{2} + a^{2}}} \\approx -\\frac{2kq}{x} + \\frac{kqa^{2}}{x^{3}}.$$

So $V \\approx \\frac{3kqa^{2}}{x^{3}}$ on the line through the positive charges, and $-\\frac{3kqa^{2}}{y^{3}}$ on the line through the negative ones. Along the diagonals it is zero.

> **Watch out.** Both pairs contribute to the $\\frac{1}{x^{3}}$ term, with the **same** sign on the $x$ axis.`,
    `把 $+q$ 放在 $(\\pm a, 0)$，$-q$ 放在 $(0, \\pm a)$，即正方形相间的顶点。在 $x$ 轴远处，把每一项展开到 $\\frac{a^{2}}{x^{3}}$ 阶：

$$kq\\left(\\frac{1}{x - a} + \\frac{1}{x + a}\\right) \\approx \\frac{2kq}{x} + \\frac{2kqa^{2}}{x^{3}}, \\qquad -\\frac{2kq}{\\sqrt{x^{2} + a^{2}}} \\approx -\\frac{2kq}{x} + \\frac{kqa^{2}}{x^{3}}。$$

所以在过正电荷的直线上 $V \\approx \\frac{3kqa^{2}}{x^{3}}$，在过负电荷的直线上为 $-\\frac{3kqa^{2}}{y^{3}}$。沿对角线为零。

> **注意。** 两对电荷都对 $\\frac{1}{x^{3}}$ 项有贡献，在 $x$ 轴上符号**相同**。`,
  ),
  squareCases,
  ([q, aMm, xCm, line]) => {
    const a = aMm / 1000;
    const x = xCm / 100;
    const kq = K * q * 1e-9;
    const sign = line === "plus" ? 1 : -1;
    const value = (sign * 3 * kq * a * a) / x ** 3;
    const near = kq * (1 / (x - a) + 1 / (x + a));
    const far = (2 * kq) / Math.sqrt(x * x + a * a);
    const exact = sign * (near - far);
    return {
      prompt: t(
        `Charges of $+${q}\\ \\mathrm{nC}$ sit at $(\\pm${aMm}, 0)\\ \\mathrm{mm}$ and $-${q}\\ \\mathrm{nC}$ at $(0, \\pm${aMm})\\ \\mathrm{mm}$. From the quadrupole term, what is the potential at ${line === "plus" ? `$(${xCm}, 0)$` : `$(0, ${xCm})$`} cm? (${kTex}.)`,
        `$+${q}\\ \\mathrm{nC}$ 的电荷位于 $(\\pm${aMm}, 0)\\ \\mathrm{mm}$，$-${q}\\ \\mathrm{nC}$ 的电荷位于 $(0, \\pm${aMm})\\ \\mathrm{mm}$。按四极项，${line === "plus" ? `$(${xCm}, 0)$` : `$(0, ${xCm})$`} cm 处的电势是多少？（${kTex}。）`,
      ),
      answer: value,
      unit: "V",
      mistakes: [
        miss((sign * 2 * kq * a * a) / x ** 3, "The far pair contributes too: kqa²/x³ more.", "远处那一对也有贡献，再加 kqa²/x³。"),
        miss((sign * kq * a * a) / x ** 3, "The near pair contributes 2kqa²/x³ as well.", "近处那一对也贡献 2kqa²/x³。"),
        miss(
          -value,
          line === "plus"
            ? "On the line through the positive charges the potential is positive."
            : "On the line through the negative charges the potential is negative.",
          line === "plus" ? "在过正电荷的直线上电势为正。" : "在过负电荷的直线上电势为负。",
        ),
        miss(
          (sign * 3 * kq * a) / x ** 2,
          "Total charge and dipole moment are both zero, so the potential falls as 1/r³.",
          "总电荷和偶极矩都为零，电势按 1/r³ 减小。",
        ),
      ],
      reason: t(
        `$kq = ${sh(kq)}\\ \\mathrm{V \\cdot m}$, $a = ${sh(a)}\\ \\mathrm{m}$, and the point is $${sh(x)}\\ \\mathrm{m}$ out along the line through the ${line === "plus" ? "positive" : "negative"} charges:

$$V = ${sign < 0 ? "-" : ""}\\frac{3kqa^{2}}{r^{3}} = ${qv(value, "V")}.$$`,
        `$kq = ${sh(kq)}\\ \\mathrm{V \\cdot m}$，$a = ${sh(a)}\\ \\mathrm{m}$，该点在过${line === "plus" ? "正" : "负"}电荷的直线上，距中心 $${sh(x)}\\ \\mathrm{m}$：

$$V = ${sign < 0 ? "-" : ""}\\frac{3kqa^{2}}{r^{3}} = ${qv(value, "V")}。$$`,
      ),
      check: t(
        `Summing the four charges exactly gives $${sh(exact)}\\ \\mathrm{V}$. ✓`,
        `对四个电荷精确求和得 $${sh(exact)}\\ \\mathrm{V}$。✓`,
      ),
    };
  },
);

/** quadrupoles teaches the potential of arrangements whose charge and dipole moment both vanish. */
export const quadrupoles: TopicDef = {
  id: "quadrupoles",
  title: t("Quadrupoles", "电四极子"),
  summary: t(
    "Find the potential of a linear quadrupole on and off its axis from the quadrupole term, 2kqd²P₂(cos θ)/r³, and of a square quadrupole along its lines of charges.",
    "用四极项 2kqd²P₂(cos θ)/r³ 求线形四极子在轴上和轴外的电势，以及正方形四极子沿电荷连线方向的电势。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["multipole-expansion"],
  encompasses: [],
  intro: t(
    `From far away, any arrangement of charges looks first like a point charge, then like a dipole. If both vanish, what remains is a quadrupole, whose potential falls as $\\frac{1}{r^{3}}$ and changes sign with direction.

Quadrupoles describe the shapes of nuclei and molecules such as carbon dioxide, and the focusing magnets of accelerators are their magnetic cousins.

In this lesson you find the potential of a linear quadrupole on and off its axis, and of a square of alternating charges.`,
    `从远处看，任何电荷分布首先像一个点电荷，其次像一个偶极子。如果两者都为零，剩下的是四极子，它的电势按 $\\frac{1}{r^{3}}$ 减小，并随方向改变符号。

四极子描述原子核以及二氧化碳等分子的形状，加速器的聚焦磁铁则是它的磁学同类。

这节课求线形四极子轴上和轴外的电势，以及正负相间的正方形电荷的电势。`,
  ),
  knowledgePoints: [axisKP, angleKP, squareKP],
};

// Separation of variables in cylindrical coordinates

const cylIntro = t(
  `For a long cylinder across a uniform field $E_0$, nothing depends on $z$, and Laplace's equation in the polar coordinates $(s, \\phi)$ separates. Its solutions that change as $\\cos\\phi$ are $s\\cos\\phi$ and $\\frac{\\cos\\phi}{s}$, the two-dimensional cousins of $r\\cos\\theta$ and $\\frac{\\cos\\theta}{r^{2}}$.

For a grounded conducting cylinder of radius $R$, with $E_0$ along $\\phi = 0$:

$$V = -E_0\\left(s - \\frac{R^{2}}{s}\\right)\\cos\\phi.$$

It is $-E_0 s\\cos\\phi$ far away, the uniform field, and zero on $s = R$.`,
  `长圆柱横放在均匀场 $E_0$ 中时，一切与 $z$ 无关，极坐标 $(s, \\phi)$ 下的拉普拉斯方程可以分离变量。按 $\\cos\\phi$ 变化的解是 $s\\cos\\phi$ 和 $\\frac{\\cos\\phi}{s}$，相当于 $r\\cos\\theta$ 和 $\\frac{\\cos\\theta}{r^{2}}$ 在二维中的对应。

对半径为 $R$ 的接地导体圆柱，$E_0$ 沿 $\\phi = 0$ 方向：

$$V = -E_0\\left(s - \\frac{R^{2}}{s}\\right)\\cos\\phi。$$

远处它是 $-E_0 s\\cos\\phi$，即均匀场；在 $s = R$ 上为零。`,
);

/** cylChargeCases are the applied field in kV/m and the angle φ from the field direction in degrees. */
const cylChargeCases: readonly (readonly [number, number])[] = [
  [50, 30],
  [100, 0],
  [20, 60],
  [80, 45],
  [150, 120],
  [40, 20],
  [200, 180],
  [60, 75],
  [30, 135],
  [120, 10],
  [90, 150],
  [250, 50],
];

const cylChargeKP = quantityKP(
  "charge-on-a-cylinder-in-a-uniform-field",
  t("The charge on a conducting cylinder in a uniform field", "均匀场中导体圆柱上的电荷"),
  both(
    cylIntro,
    `The surface charge is $\\varepsilon_0$ times the outward field at the surface:

$$\\sigma = -\\varepsilon_0\\frac{\\partial V}{\\partial s}\\Big|_{s = R} = \\varepsilon_0E_0\\left(1 + \\frac{R^{2}}{s^{2}}\\right)\\cos\\phi\\Big|_{s = R} = 2\\varepsilon_0E_0\\cos\\phi.$$

It is positive on the side the field points to and negative on the other. For a sphere the factor is $3$; for a cylinder it is $2$.

> **Watch out.** Differentiate both terms: $\\frac{R^{2}}{s}$ gives $+\\frac{R^{2}}{s^{2}}$, which doubles the result at the surface.`,
    `面电荷等于 $\\varepsilon_0$ 乘表面处向外的场：

$$\\sigma = -\\varepsilon_0\\frac{\\partial V}{\\partial s}\\Big|_{s = R} = \\varepsilon_0E_0\\left(1 + \\frac{R^{2}}{s^{2}}\\right)\\cos\\phi\\Big|_{s = R} = 2\\varepsilon_0E_0\\cos\\phi。$$

在场所指的一侧为正，另一侧为负。球的因子是 $3$，圆柱是 $2$。

> **注意。** 两项都要求导：$\\frac{R^{2}}{s}$ 给出 $+\\frac{R^{2}}{s^{2}}$，在表面处使结果加倍。`,
  ),
  cylChargeCases,
  ([e0, phi]) => {
    const c = Math.cos(phi * DEG);
    const value = 2 * EPS0 * e0 * 1e3 * c * 1e9;
    return {
      prompt: t(
        `A long grounded metal cylinder lies across a uniform field of $${e0}\\ \\mathrm{kV/m}$. What is the surface charge density on it at the point $${phi}^{\\circ}$ round from the direction of the field, in nC/m²? (${eps0Tex}.)`,
        `一根接地的长金属圆柱横放在 $${e0}\\ \\mathrm{kV/m}$ 的均匀场中。从场的方向转过 $${phi}^{\\circ}$ 处，它表面的面电荷密度是多少 nC/m²？（${eps0Tex}。）`,
      ),
      answer: value,
      unit: "nC/m^2",
      mistakes: [
        miss(
          value / 2,
          "Differentiate R²/s too: at s = R the field is doubled, σ = 2ε₀E₀cos φ.",
          "R²/s 也要求导：在 s = R 处场加倍，σ = 2ε₀E₀cos φ。",
        ),
        miss(1.5 * value, "3ε₀E₀cos θ is for a sphere; a cylinder has 2.", "3ε₀E₀cos θ 是球的结果，圆柱是 2。"),
        miss(
          2 * EPS0 * e0 * 1e12 * Math.sin(phi * DEG),
          "φ is measured from the field direction, so σ goes as cos φ.",
          "φ 从场的方向量起，σ 随 cos φ 变化。",
        ),
        miss(-value, "The side the field points toward carries positive charge.", "场所指向的一侧带正电。"),
      ],
      reason: t(
        `$$\\sigma = 2\\varepsilon_0E_0\\cos\\phi = 2 \\times 8.85 \\times 10^{-12} \\times ${sh(e0 * 1e3)} \\times \\cos${phi}^{\\circ} = ${qv(value, "nC/m^2")}.$$`,
        `$$\\sigma = 2\\varepsilon_0E_0\\cos\\phi = 2 \\times 8.85 \\times 10^{-12} \\times ${sh(e0 * 1e3)} \\times \\cos${phi}^{\\circ} = ${qv(value, "nC/m^2")}。$$`,
      ),
      check: t(
        `The charge is $+$ on one half and $-$ on the other in equal amounts, so the grounded cylinder stays neutral: $\\int_0^{2\\pi}\\cos\\phi\\,d\\phi = 0$. ✓`,
        `一半带正电、一半带等量负电，接地圆柱整体保持中性：$\\int_0^{2\\pi}\\cos\\phi\\,d\\phi = 0$。✓`,
      ),
    };
  },
);

/** besideCases are the applied field in kV/m, the radius in cm, the distance from the axis in cm, and whether the point lies along the field or across it. */
const besideCases: readonly (readonly [number, number, number, "along" | "across"])[] = [
  [50, 2, 4, "along"],
  [100, 5, 6, "across"],
  [20, 1, 1.5, "along"],
  [80, 3, 9, "across"],
  [40, 4, 5, "along"],
  [150, 2, 3, "across"],
  [60, 10, 12, "along"],
  [30, 1, 2, "across"],
  [120, 6, 18, "along"],
  [200, 3, 4, "across"],
  [90, 2, 2.5, "along"],
  [70, 5, 8, "across"],
];

const besideKP = quantityKP(
  "field-beside-a-cylinder-in-a-uniform-field",
  t("The field beside a conducting cylinder", "导体圆柱旁边的场"),
  both(
    cylIntro,
    `From $\\vec E = -\\nabla V$: on the line through the axis **along** the field ($\\phi = 0$) the field is radial,

$$E = E_0\\left(1 + \\frac{R^{2}}{s^{2}}\\right),$$

strengthened by the induced charges, up to $2E_0$ at the surface. On the line **across** the field ($\\phi = 90^{\\circ}$) it is tangential,

$$E = E_0\\left(1 - \\frac{R^{2}}{s^{2}}\\right),$$

weakened, down to zero at the surface, where a conductor's field must be normal.

> **Watch out.** The correction goes as $\\frac{R^{2}}{s^{2}}$ for a cylinder, not $\\frac{R^{3}}{r^{3}}$ as for a sphere.`,
    `由 $\\vec E = -\\nabla V$：在过轴且**沿**场方向的直线上（$\\phi = 0$），场沿径向，

$$E = E_0\\left(1 + \\frac{R^{2}}{s^{2}}\\right)，$$

被感应电荷加强，在表面达到 $2E_0$。在**横**过场的直线上（$\\phi = 90^{\\circ}$），场沿切向，

$$E = E_0\\left(1 - \\frac{R^{2}}{s^{2}}\\right)，$$

被削弱，在表面降为零，因为导体表面的场必须垂直于表面。

> **注意。** 圆柱的修正项是 $\\frac{R^{2}}{s^{2}}$，而不是球的 $\\frac{R^{3}}{r^{3}}$。`,
  ),
  besideCases,
  ([e0, rCm, sCm, where]) => {
    const ratio = (rCm / sCm) ** 2;
    const sign = where === "along" ? 1 : -1;
    const value = e0 * (1 + sign * ratio);
    return {
      prompt: t(
        `A long grounded metal cylinder of radius $${rCm}\\ \\mathrm{cm}$ lies across a uniform field of $${e0}\\ \\mathrm{kV/m}$. How strong is the field at $${sCm}\\ \\mathrm{cm}$ from its axis, on the line through the axis ${where === "along" ? "parallel" : "perpendicular"} to the applied field?`,
        `半径 $${rCm}\\ \\mathrm{cm}$ 的接地长金属圆柱横放在 $${e0}\\ \\mathrm{kV/m}$ 的均匀场中。在过轴且与外场${where === "along" ? "平行" : "垂直"}的直线上、距轴 $${sCm}\\ \\mathrm{cm}$ 处，场强多大？`,
      ),
      answer: value,
      unit: "kV/m",
      mistakes: [
        miss(
          e0 * (1 - sign * ratio),
          where === "along" ? "Along the field the induced charges add to E₀." : "Across the field the induced charges oppose E₀.",
          where === "along" ? "沿场方向，感应电荷的场与 E₀ 相加。" : "横过场的方向，感应电荷的场与 E₀ 相反。",
        ),
        miss(
          e0 * (1 + 2 * sign * (rCm / sCm) ** 3),
          "2R³/r³ is the sphere's correction; a cylinder's goes as R²/s².",
          "2R³/r³ 是球的修正，圆柱的按 R²/s² 变化。",
        ),
        miss(
          e0 * (1 + sign * (rCm / sCm)),
          "The correction goes as R²/s², the derivative of R²/s.",
          "修正项按 R²/s² 变化，是 R²/s 的导数。",
        ),
        miss(e0, "The induced charges change the field near the cylinder.", "感应电荷改变了圆柱附近的场。"),
      ],
      reason: t(
        `$\\frac{R^{2}}{s^{2}} = \\left(\\frac{${rCm}}{${sCm}}\\right)^{2} = ${sh(ratio)}$, so

$$E = ${e0}\\,(1 ${sign > 0 ? "+" : "-"} ${sh(ratio)}) = ${qv(value, "kV/m")}.$$`,
        `$\\frac{R^{2}}{s^{2}} = \\left(\\frac{${rCm}}{${sCm}}\\right)^{2} = ${sh(ratio)}$，所以

$$E = ${e0}\\,(1 ${sign > 0 ? "+" : "-"} ${sh(ratio)}) = ${qv(value, "kV/m")}。$$`,
      ),
      check: t(
        `At the surface the formula gives ${where === "along" ? "$2E_0$, matching $\\sigma = 2\\varepsilon_0E_0$" : "$0$, as a tangential field at a conductor must be"}; far away it gives $E_0$. Here $s$ lies between, and so does $${sh(value)}$. ✓`,
        `在表面公式给出${where === "along" ? " $2E_0$，与 $\\sigma = 2\\varepsilon_0E_0$ 一致" : " $0$，导体表面的切向场必须如此"}；远处给出 $E_0$。这里 $s$ 介于两者之间，$${sh(value)}$ 也是。✓`,
      ),
    };
  },
);

/** dielCylCases are the applied field in kV/m and the relative permittivity of a long dielectric cylinder. */
const dielCylCases: readonly (readonly [number, number])[] = [
  [50, 3],
  [100, 5],
  [20, 2],
  [80, 4],
  [40, 10],
  [150, 2.5],
  [60, 6],
  [30, 81],
  [120, 1.5],
  [200, 3.5],
  [90, 7],
  [70, 12],
];

const dielCylKP = quantityKP(
  "field-inside-a-dielectric-cylinder",
  t("The field inside a dielectric cylinder", "电介质圆柱内的场"),
  both(
    cylIntro,
    `For a long dielectric cylinder of permittivity $\\varepsilon_r$ across the field, try $V = -As\\cos\\phi$ inside and $V = -E_0\\left(s - \\frac{B}{s}\\right)\\cos\\phi$ outside. $V$ continuous and $\\varepsilon_r\\frac{\\partial V}{\\partial s}$ continuous at $s = R$ give a **uniform** field inside,

$$E_{\\text{in}} = \\frac{2}{\\varepsilon_r + 1}E_0.$$

The bound charge on the surface opposes the applied field and weakens it inside.

> **Watch out.** A sphere gives $\\frac{3}{\\varepsilon_r + 2}E_0$. A cylinder has $2$ and $1$ where the sphere has $3$ and $2$.`,
    `对横放在场中、相对介电常数为 $\\varepsilon_r$ 的长电介质圆柱，内部试取 $V = -As\\cos\\phi$，外部 $V = -E_0\\left(s - \\frac{B}{s}\\right)\\cos\\phi$。在 $s = R$ 处 $V$ 连续、$\\varepsilon_r\\frac{\\partial V}{\\partial s}$ 连续，得到内部的**均匀**场

$$E_{\\text{内}} = \\frac{2}{\\varepsilon_r + 1}E_0。$$

表面的束缚电荷与外场相反，使内部的场减弱。

> **注意。** 球给出 $\\frac{3}{\\varepsilon_r + 2}E_0$。圆柱是 $2$ 和 $1$，球是 $3$ 和 $2$。`,
  ),
  dielCylCases,
  ([e0, er]) => {
    const value = (2 * e0) / (er + 1);
    return {
      prompt: t(
        `A long cylinder of a dielectric with $\\varepsilon_r = ${er}$ lies across a uniform field of $${e0}\\ \\mathrm{kV/m}$. How strong is the field inside it?`,
        `一根 $\\varepsilon_r = ${er}$ 的电介质长圆柱横放在 $${e0}\\ \\mathrm{kV/m}$ 的均匀场中。它内部的场强多大？`,
      ),
      answer: value,
      unit: "kV/m",
      mistakes: [
        miss(
          (3 * e0) / (er + 2),
          "3E₀/(εᵣ + 2) is the sphere; a long cylinder gives 2E₀/(εᵣ + 1).",
          "3E₀/(εᵣ + 2) 是球的结果；长圆柱是 2E₀/(εᵣ + 1)。",
        ),
        miss(e0 / er, "E₀/εᵣ holds for a slab across the field, not for a cylinder.", "E₀/εᵣ 适用于垂直于场的平板，不适用于圆柱。"),
        miss(e0, "The bound charge on the surface weakens the field inside.", "表面的束缚电荷使内部的场减弱。"),
        miss((2 * e0 * er) / (er + 1), "The field inside is weaker than E₀, not stronger.", "内部的场比 E₀ 弱，而不是更强。"),
      ],
      reason: t(
        `$$E_{\\text{in}} = \\frac{2}{\\varepsilon_r + 1}E_0 = \\frac{2}{${er + 1}} \\times ${e0} = ${qv(value, "kV/m")}.$$`,
        `$$E_{\\text{内}} = \\frac{2}{\\varepsilon_r + 1}E_0 = \\frac{2}{${er + 1}} \\times ${e0} = ${qv(value, "kV/m")}。$$`,
      ),
      check: t(
        `With $\\varepsilon_r = 1$ the formula gives $E_0$, no cylinder at all, and as $\\varepsilon_r \\to \\infty$ it gives $0$, a conductor. Here $${sh(value)}$ lies between. ✓`,
        `$\\varepsilon_r = 1$ 时公式给出 $E_0$，相当于没有圆柱；$\\varepsilon_r \\to \\infty$ 时给出 $0$，相当于导体。这里 $${sh(value)}$ 介于两者之间。✓`,
      ),
    };
  },
);

/** separationOfVariablesInCylindricalCoordinates teaches Laplace's equation for long cylinders across a uniform field. */
export const separationOfVariablesInCylindricalCoordinates: TopicDef = {
  id: "separation-of-variables-in-cylindrical-coordinates",
  title: t("Separation of Variables in Cylindrical Coordinates", "柱坐标中的分离变量"),
  summary: t(
    "Solve Laplace's equation for a long cylinder across a uniform field, V = −E₀(s − R²/s)cos φ, and find the induced charge 2ε₀E₀cos φ, the field beside the cylinder, and the field 2E₀/(εᵣ + 1) inside a dielectric one.",
    "解横放在均匀场中长圆柱的拉普拉斯方程 V = −E₀(s − R²/s)cos φ，求感应电荷 2ε₀E₀cos φ、圆柱旁的场，以及电介质圆柱内的场 2E₀/(εᵣ + 1)。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["conducting-sphere-in-a-uniform-field"],
  encompasses: [],
  intro: t(
    `Wires, pipes and rods are long cylinders, and across a field their problems are two-dimensional. Laplace's equation in polar coordinates has simple solutions, $s^{n}\\cos n\\phi$ and $s^{-n}\\cos n\\phi$, and the uniform field needs only $n = 1$.

The answers parallel those for a sphere, with different numbers: the induced charge, the field beside the cylinder and the field inside a dielectric one.

In this lesson you find each of them for a long cylinder across a uniform field.`,
    `导线、管道和杆都是长圆柱，横放在场中时问题是二维的。极坐标中的拉普拉斯方程有简单的解 $s^{n}\\cos n\\phi$ 和 $s^{-n}\\cos n\\phi$，均匀场只需要 $n = 1$。

结果与球的情形平行，只是数不同：感应电荷、圆柱旁的场和电介质圆柱内的场。

这节课对横放在均匀场中的长圆柱逐一求出它们。`,
  ),
  knowledgePoints: [cylChargeKP, besideKP, dielCylKP],
};

// Field lines at a dielectric boundary

const dielBoundIntro = t(
  `Where two dielectrics meet with no free charge on the boundary, the fields obey

$$E_1^{\\parallel} = E_2^{\\parallel}, \\qquad \\varepsilon_{r1}E_1^{\\perp} = \\varepsilon_{r2}E_2^{\\perp}.$$

The tangential part of $\\vec E$ is continuous, and so is the normal part of $\\vec D = \\varepsilon_0\\varepsilon_r\\vec E$. Dividing the two, with the angles $\\theta$ measured from the normal,

$$\\frac{\\tan\\theta_2}{\\tan\\theta_1} = \\frac{\\varepsilon_{r2}}{\\varepsilon_{r1}}.$$

Field lines bend **away** from the normal on entering the material with the larger permittivity.`,
  `两种电介质交界、界面上没有自由电荷时，场满足

$$E_1^{\\parallel} = E_2^{\\parallel}, \\qquad \\varepsilon_{r1}E_1^{\\perp} = \\varepsilon_{r2}E_2^{\\perp}。$$

$\\vec E$ 的切向分量连续，$\\vec D = \\varepsilon_0\\varepsilon_r\\vec E$ 的法向分量也连续。两式相除，角 $\\theta$ 从法线量起，

$$\\frac{\\tan\\theta_2}{\\tan\\theta_1} = \\frac{\\varepsilon_{r2}}{\\varepsilon_{r1}}。$$

电场线进入介电常数较大的材料时**偏离**法线。`,
);

/** dielBoundCases are εᵣ on the first side, εᵣ on the second, the field on the first side in kV/m and its angle from the normal in degrees. */
const dielBoundCases: readonly (readonly [number, number, number, number])[] = [
  [1, 4, 30, 30],
  [5, 2, 50, 40],
  [2, 6, 20, 20],
  [1, 2.5, 100, 45],
  [8, 2, 40, 60],
  [3, 1, 60, 25],
  [1, 10, 15, 10],
  [4, 1.5, 80, 50],
  [2.2, 7, 25, 35],
  [6, 3, 70, 15],
  [1.5, 4.5, 45, 55],
  [10, 4, 90, 20],
];

const dielAngleKP = quantityKP(
  "angle-of-the-field-across-a-dielectric-boundary",
  t("The angle of the field across a dielectric boundary", "穿过电介质界面后电场的方向"),
  both(
    dielBoundIntro,
    `To find the angle on the far side:

$$\\theta_2 = \\arctan\\left(\\frac{\\varepsilon_{r2}}{\\varepsilon_{r1}}\\tan\\theta_1\\right).$$

It is not Snell's law: it relates tangents, not sines, and the field bends the opposite way to light, toward the surface in the denser material.

> **Watch out.** Put the permittivity of the side you are going **to** on top. Measure angles from the normal.`,
    `求另一侧的角：

$$\\theta_2 = \\arctan\\left(\\frac{\\varepsilon_{r2}}{\\varepsilon_{r1}}\\tan\\theta_1\\right)。$$

它不是斯涅尔定律：联系的是正切而不是正弦，而且电场偏折的方向与光相反，在介电常数大的材料中更贴近表面。

> **注意。** 要去的那一侧的介电常数放在分子上。角从法线量起。`,
  ),
  dielBoundCases,
  ([e1r, e2r, , th]) => {
    const tan1 = Math.tan(th * DEG);
    const value = deg(Math.atan((e2r / e1r) * tan1));
    return {
      prompt: t(
        `An electric field in a dielectric with $\\varepsilon_r = ${e1r}$ meets the flat boundary with a dielectric of $\\varepsilon_r = ${e2r}$ at $${th}^{\\circ}$ to the normal. There is no free charge on the boundary. At what angle to the normal is the field in the second dielectric?`,
        `$\\varepsilon_r = ${e1r}$ 的电介质中的电场以与法线成 $${th}^{\\circ}$ 的方向到达与 $\\varepsilon_r = ${e2r}$ 的电介质之间的平坦界面，界面上没有自由电荷。第二种电介质中的场与法线成多大角？`,
      ),
      answer: value,
      unit: "°",
      mistakes: [
        miss(
          deg(Math.atan((e1r / e2r) * tan1)),
          "tan θ₂/tan θ₁ = ε₂/ε₁: the side the field goes to is on top.",
          "tan θ₂/tan θ₁ = ε₂/ε₁：场进入的一侧放在分子上。",
        ),
        miss(
          deg(Math.asin(Math.min(1, (e1r / e2r) * Math.sin(th * DEG)))),
          "This is not Snell's law; the boundary conditions relate tangents.",
          "这不是斯涅尔定律；边界条件联系的是正切。",
        ),
        miss(th, "The normal component changes across the boundary, so the angle does too.", "法向分量在界面处改变，角度也就改变。"),
        miss(90 - value, "Measure the angle from the normal, not from the surface.", "角从法线量起，不是从表面量起。"),
      ],
      reason: t(
        `$$\\tan\\theta_2 = \\frac{${e2r}}{${e1r}}\\tan${th}^{\\circ} = ${sh((e2r / e1r) * tan1)}, \\qquad \\theta_2 = ${qv(value, "°")}.$$`,
        `$$\\tan\\theta_2 = \\frac{${e2r}}{${e1r}}\\tan${th}^{\\circ} = ${sh((e2r / e1r) * tan1)}, \\qquad \\theta_2 = ${qv(value, "°")}。$$`,
      ),
      check: t(
        `${e2r > e1r ? "The second dielectric has the larger permittivity, so the field leans further from the normal" : "The second dielectric has the smaller permittivity, so the field turns toward the normal"}: $${sh(value)}^{\\circ}$ ${e2r > e1r ? ">" : "<"} $${th}^{\\circ}$. ✓`,
        `${e2r > e1r ? "第二种电介质的介电常数较大，场更偏离法线" : "第二种电介质的介电常数较小，场转向法线"}：$${sh(value)}^{\\circ}$ ${e2r > e1r ? ">" : "<"} $${th}^{\\circ}$。✓`,
      ),
    };
  },
);

const dielStrengthKP = quantityKP(
  "field-strength-across-a-dielectric-boundary",
  t("The field strength across a dielectric boundary", "穿过电介质界面后的场强"),
  both(
    dielBoundIntro,
    `Split the field on the first side into its parts, carry each across by its own rule, and recombine:

$$E^{\\parallel} = E_1\\sin\\theta_1, \\qquad E_2^{\\perp} = \\frac{\\varepsilon_{r1}}{\\varepsilon_{r2}}E_1\\cos\\theta_1, \\qquad E_2 = \\sqrt{(E^{\\parallel})^{2} + (E_2^{\\perp})^{2}}.$$

> **Watch out.** Only the normal part is scaled by the ratio of permittivities. Scaling the whole field is right only when it meets the boundary head on.`,
    `把第一侧的场分解，各分量按各自的规则穿过界面，再合成：

$$E^{\\parallel} = E_1\\sin\\theta_1, \\qquad E_2^{\\perp} = \\frac{\\varepsilon_{r1}}{\\varepsilon_{r2}}E_1\\cos\\theta_1, \\qquad E_2 = \\sqrt{(E^{\\parallel})^{2} + (E_2^{\\perp})^{2}}。$$

> **注意。** 只有法向分量按介电常数之比缩放。只有场正对界面时，整个场才按比例缩放。`,
  ),
  dielBoundCases,
  ([e1r, e2r, e1, th]) => {
    const par = e1 * Math.sin(th * DEG);
    const perp = (e1r / e2r) * e1 * Math.cos(th * DEG);
    const value = Math.hypot(par, perp);
    return {
      prompt: t(
        `An electric field of $${e1}\\ \\mathrm{kV/m}$ in a dielectric with $\\varepsilon_r = ${e1r}$ meets the flat boundary with a dielectric of $\\varepsilon_r = ${e2r}$ at $${th}^{\\circ}$ to the normal. There is no free charge on the boundary. How strong is the field just inside the second dielectric?`,
        `$\\varepsilon_r = ${e1r}$ 的电介质中 $${e1}\\ \\mathrm{kV/m}$ 的电场以与法线成 $${th}^{\\circ}$ 的方向到达与 $\\varepsilon_r = ${e2r}$ 的电介质之间的平坦界面，界面上没有自由电荷。紧贴界面的第二种电介质中场强多大？`,
      ),
      answer: value,
      unit: "kV/m",
      mistakes: [
        miss(
          (e1r / e2r) * e1,
          "Only the normal part scales with ε₁/ε₂; the tangential part carries over unchanged.",
          "只有法向分量按 ε₁/ε₂ 缩放，切向分量原样保持。",
        ),
        miss(
          Math.hypot(par, (e2r / e1r) * e1 * Math.cos(th * DEG)),
          "D⊥ is continuous, so E₂⊥ = (ε₁/ε₂)E₁⊥.",
          "D⊥ 连续，所以 E₂⊥ = (ε₁/ε₂)E₁⊥。",
        ),
        miss(e1, "The normal component changes, so the strength changes too.", "法向分量变了，场强也就变了。"),
        miss(
          par + perp,
          "Combine perpendicular components with Pythagoras, not by adding.",
          "互相垂直的分量用勾股定理合成，不能直接相加。",
        ),
      ],
      reason: t(
        `$E^{\\parallel} = ${e1}\\sin${th}^{\\circ} = ${sh(par)}\\ \\mathrm{kV/m}$ and $E_2^{\\perp} = \\frac{${e1r}}{${e2r}} \\times ${e1}\\cos${th}^{\\circ} = ${sh(perp)}\\ \\mathrm{kV/m}$, so

$$E_2 = \\sqrt{${sh(par)}^{2} + ${sh(perp)}^{2}} = ${qv(value, "kV/m")}.$$`,
        `$E^{\\parallel} = ${e1}\\sin${th}^{\\circ} = ${sh(par)}\\ \\mathrm{kV/m}$，$E_2^{\\perp} = \\frac{${e1r}}{${e2r}} \\times ${e1}\\cos${th}^{\\circ} = ${sh(perp)}\\ \\mathrm{kV/m}$，所以

$$E_2 = \\sqrt{${sh(par)}^{2} + ${sh(perp)}^{2}} = ${qv(value, "kV/m")}。$$`,
      ),
      check: t(
        `The answer lies between $E^{\\parallel} = ${sh(par)}$, all that would be left if the second side were a conductor, and $E_1 = ${e1}$ scaled by the larger of $1$ and $\\frac{${e1r}}{${e2r}}$. ✓`,
        `结果介于 $E^{\\parallel} = ${sh(par)}$（若第二侧是导体，只剩这一部分）与 $E_1 = ${e1}$ 乘以 $1$ 和 $\\frac{${e1r}}{${e2r}}$ 中较大者之间。✓`,
      ),
    };
  },
);

const dielBoundChargeKP = quantityKP(
  "bound-charge-on-a-dielectric-boundary",
  t("The bound charge on a dielectric boundary", "电介质界面上的束缚电荷"),
  both(
    dielBoundIntro,
    `Even with no free charge, the boundary carries **bound** charge, because the two materials are polarized by different amounts. Gauss's law for $\\vec E$ counts all charge, so with the normal pointing from side 1 into side 2:

$$\\sigma_b = \\varepsilon_0\\left(E_2^{\\perp} - E_1^{\\perp}\\right), \\qquad E_2^{\\perp} = \\frac{\\varepsilon_{r1}}{\\varepsilon_{r2}}E_1^{\\perp}.$$

> **Watch out.** It is $\\vec E$, not $\\vec D$, whose jump gives the bound charge; $D^{\\perp}$ does not jump at all here. The sign depends on which side is more polarizable.`,
    `即使没有自由电荷，界面上也有**束缚**电荷，因为两种材料的极化程度不同。$\\vec E$ 的高斯定律计入一切电荷，所以取法线从第 1 侧指向第 2 侧：

$$\\sigma_b = \\varepsilon_0\\left(E_2^{\\perp} - E_1^{\\perp}\\right), \\qquad E_2^{\\perp} = \\frac{\\varepsilon_{r1}}{\\varepsilon_{r2}}E_1^{\\perp}。$$

> **注意。** 给出束缚电荷的是 $\\vec E$ 的跃变，而不是 $\\vec D$ 的；这里 $D^{\\perp}$ 根本不跃变。符号取决于哪一侧更容易极化。`,
  ),
  dielBoundCases,
  ([e1r, e2r, e1, th]) => {
    const n1 = e1 * Math.cos(th * DEG) * 1e3;
    const n2 = (e1r / e2r) * n1;
    const value = EPS0 * (n2 - n1) * 1e9;
    return {
      prompt: t(
        `An electric field of $${e1}\\ \\mathrm{kV/m}$ in a dielectric with $\\varepsilon_r = ${e1r}$ crosses into a dielectric with $\\varepsilon_r = ${e2r}$, meeting the flat boundary at $${th}^{\\circ}$ to the normal. There is no free charge on the boundary. What is the bound surface charge density there, in nC/m²? (${eps0Tex}.)`,
        `$\\varepsilon_r = ${e1r}$ 的电介质中 $${e1}\\ \\mathrm{kV/m}$ 的电场进入 $\\varepsilon_r = ${e2r}$ 的电介质，与平坦界面的法线成 $${th}^{\\circ}$。界面上没有自由电荷。那里的束缚面电荷密度是多少 nC/m²？（${eps0Tex}。）`,
      ),
      answer: value,
      unit: "nC/m^2",
      mistakes: [
        miss(-value, "With the normal from side 1 into side 2, σ_b = ε₀(E₂⊥ − E₁⊥).", "法线从第 1 侧指向第 2 侧时，σ_b = ε₀(E₂⊥ − E₁⊥)。"),
        miss(EPS0 * (n2 - n1) * 1e9 * (1 / Math.cos(th * DEG)), "Use only the normal components, E cos θ.", "只用法向分量 E cos θ。"),
        miss(
          EPS0 * ((e2r / e1r) * n1 - n1) * 1e9,
          "D⊥ is continuous, so E₂⊥ = (ε₁/ε₂)E₁⊥, not the inverse.",
          "D⊥ 连续，所以 E₂⊥ = (ε₁/ε₂)E₁⊥，不是反过来。",
        ),
        miss(EPS0 * e1r * (n2 - n1) * 1e9, "Gauss's law for E counts bound charge with ε₀ alone.", "E 的高斯定律计入束缚电荷时只用 ε₀。"),
      ],
      reason: t(
        `$E_1^{\\perp} = ${e1}\\cos${th}^{\\circ} = ${sh(n1 / 1e3)}\\ \\mathrm{kV/m}$ and $E_2^{\\perp} = \\frac{${e1r}}{${e2r}}E_1^{\\perp} = ${sh(n2 / 1e3)}\\ \\mathrm{kV/m}$, so

$$\\sigma_b = 8.85 \\times 10^{-12} \\times (${sh(n2)} - ${sh(n1)}) = ${qv(value, "nC/m^2")}.$$`,
        `$E_1^{\\perp} = ${e1}\\cos${th}^{\\circ} = ${sh(n1 / 1e3)}\\ \\mathrm{kV/m}$，$E_2^{\\perp} = \\frac{${e1r}}{${e2r}}E_1^{\\perp} = ${sh(n2 / 1e3)}\\ \\mathrm{kV/m}$，所以

$$\\sigma_b = 8.85 \\times 10^{-12} \\times (${sh(n2)} - ${sh(n1)}) = ${qv(value, "nC/m^2")}。$$`,
      ),
      check: t(
        `From the polarizations: $\\sigma_b = P_1^{\\perp} - P_2^{\\perp} = \\varepsilon_0[(${e1r} - 1)E_1^{\\perp} - (${e2r} - 1)E_2^{\\perp}] = ${sh(EPS0 * ((e1r - 1) * n1 - (e2r - 1) * n2) * 1e9)}\\ \\mathrm{nC/m^2}$. ✓`,
        `由极化强度：$\\sigma_b = P_1^{\\perp} - P_2^{\\perp} = \\varepsilon_0[(${e1r} - 1)E_1^{\\perp} - (${e2r} - 1)E_2^{\\perp}] = ${sh(EPS0 * ((e1r - 1) * n1 - (e2r - 1) * n2) * 1e9)}\\ \\mathrm{nC/m^2}$。✓`,
      ),
    };
  },
);

/** fieldLinesAtADielectricBoundary teaches how the electric field bends, changes strength and leaves bound charge where two dielectrics meet. */
export const fieldLinesAtADielectricBoundary: TopicDef = {
  id: "field-lines-at-a-dielectric-boundary",
  title: t("Field Lines at a Dielectric Boundary", "电介质界面上的电场线"),
  summary: t(
    "Use the continuity of E∥ and D⊥ to find how a field bends across a boundary between dielectrics, tan θ₂/tan θ₁ = ε₂/ε₁, how strong it is there, and the bound charge left on the boundary.",
    "用 E∥ 和 D⊥ 的连续性，求电场穿过电介质界面时如何偏折（tan θ₂/tan θ₁ = ε₂/ε₁）、那里的场强，以及界面上的束缚电荷。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["displacement-field-and-linear-dielectrics"],
  encompasses: [],
  intro: t(
    `Where one insulator meets another, in a cable, a capacitor with two layers, or a droplet in oil, the electric field changes direction and strength. The rules come from the two boundary conditions: $\\vec E$ along the surface and $\\vec D$ across it carry over unchanged.

They predict that field lines crowd into the material with the larger permittivity and lie nearly flat inside it, and that the boundary holds a layer of bound charge.

In this lesson you find the angle and strength of the field across a boundary and the bound charge on it.`,
    `一种绝缘体与另一种相接处，例如电缆中、双层电容器中、油中的液滴上，电场的方向和强弱都会改变。规则来自两条边界条件：沿表面的 $\\vec E$ 和穿过表面的 $\\vec D$ 原样保持。

由此可知，电场线挤进介电常数较大的材料并几乎贴着表面，界面上留有一层束缚电荷。

这节课求穿过界面后场的方向和强弱，以及界面上的束缚电荷。`,
  ),
  knowledgePoints: [dielAngleKP, dielStrengthKP, dielBoundChargeKP],
};

// Magnetic circuits and field lines at iron

const ironIntro = t(
  `Inside a linear magnetic material $\\vec B = \\mu_0\\mu_r\\vec H$, and Ampère's law for $\\vec H$ counts only the free current: $\\oint \\vec H \\cdot d\\vec l = NI$. Where two materials meet,

$$B_1^{\\perp} = B_2^{\\perp}, \\qquad H_1^{\\parallel} = H_2^{\\parallel},$$

so field lines obey $\\frac{\\tan\\theta_2}{\\tan\\theta_1} = \\frac{\\mu_{r2}}{\\mu_{r1}}$. Iron, with $\\mu_r$ in the thousands, therefore guides the flux like a wire guides current, and the lines leave its surface almost along the normal.`,
  `在线性磁介质中 $\\vec B = \\mu_0\\mu_r\\vec H$，$\\vec H$ 的安培环路定理只计入自由电流：$\\oint \\vec H \\cdot d\\vec l = NI$。两种材料交界处

$$B_1^{\\perp} = B_2^{\\perp}, \\qquad H_1^{\\parallel} = H_2^{\\parallel}，$$

所以磁感线满足 $\\frac{\\tan\\theta_2}{\\tan\\theta_1} = \\frac{\\mu_{r2}}{\\mu_{r1}}$。$\\mu_r$ 达到数千的铁因而像导线引导电流那样引导磁通，磁感线几乎沿法线离开它的表面。`,
);

/** gapCases are turns, current in A, iron path in cm, gap in mm and the iron's relative permeability. */
const gapCases: readonly (readonly [number, number, number, number, number])[] = [
  [500, 2, 40, 2, 2000],
  [1000, 1, 30, 1, 1500],
  [200, 5, 50, 3, 1000],
  [800, 1.5, 25, 0.5, 3000],
  [300, 4, 60, 2, 500],
  [1200, 0.5, 20, 1, 4000],
  [600, 3, 80, 5, 800],
  [400, 2.5, 35, 1.5, 1200],
  [1500, 1, 45, 2, 600],
  [250, 6, 30, 1, 2500],
  [700, 2, 100, 4, 300],
  [900, 1.2, 40, 0.8, 5000],
];

const gapKP = quantityKP(
  "field-in-the-gap-of-an-electromagnet",
  t("The field in the gap of an electromagnet", "电磁铁气隙中的磁场"),
  both(
    ironIntro,
    `An iron ring of path length $l$, cut by a thin gap $g$, is wound with $N$ turns carrying $I$. The flux crosses the gap without spreading much, and $B^{\\perp}$ is continuous, so $B$ is the same in iron and gap. Ampère's law for $\\vec H$ around the ring:

$$\\frac{B}{\\mu_0\\mu_r}l + \\frac{B}{\\mu_0}g = NI \\quad\\Rightarrow\\quad B = \\frac{\\mu_0NI}{g + l/\\mu_r}.$$

A gap of a millimetre usually counts for more than tens of centimetres of iron.

> **Watch out.** Both terms belong: $H$ is $\\mu_r$ times larger in the gap than in the iron. Put lengths in metres.`,
    `程长为 $l$ 的铁环被开出一个细缝 $g$，绕有 $N$ 匝、通电流 $I$ 的线圈。磁通穿过气隙时几乎不扩散，且 $B^{\\perp}$ 连续，所以铁中和气隙中 $B$ 相同。沿环对 $\\vec H$ 用安培环路定理：

$$\\frac{B}{\\mu_0\\mu_r}l + \\frac{B}{\\mu_0}g = NI \\quad\\Rightarrow\\quad B = \\frac{\\mu_0NI}{g + l/\\mu_r}。$$

一毫米的气隙往往比几十厘米的铁影响还大。

> **注意。** 两项都要算：气隙中的 $H$ 是铁中的 $\\mu_r$ 倍。长度用米。`,
  ),
  gapCases,
  ([n, i, lCm, gMm, mur]) => {
    const l = lCm / 100;
    const g = gMm / 1000;
    const value = ((MU0 * n * i) / (g + l / mur)) * 1e3;
    return {
      prompt: t(
        `An iron ring with a mean path of $${lCm}\\ \\mathrm{cm}$ and $\\mu_r = ${mur}$ has a gap of $${gMm}\\ \\mathrm{mm}$ cut across it. It is wound with $${n}$ turns carrying $${i}\\ \\mathrm{A}$. What is the magnetic field in the gap, in mT? (${mu0Tex}.)`,
        `平均磁路长 $${lCm}\\ \\mathrm{cm}$、$\\mu_r = ${mur}$ 的铁环上开有 $${gMm}\\ \\mathrm{mm}$ 的气隙，绕有 $${n}$ 匝通 $${i}\\ \\mathrm{A}$ 的线圈。气隙中的磁场是多少 mT？（${mu0Tex}。）`,
      ),
      answer: value,
      unit: "mT",
      mistakes: [
        miss(
          ((MU0 * n * i) / g) * 1e3,
          "The iron path also takes a share of NI: add l/μᵣ to the gap.",
          "铁中的磁路也分走一部分 NI：要在气隙长度上加 l/μᵣ。",
        ),
        miss(
          ((MU0 * mur * n * i) / l) * 1e3,
          "Without the gap the iron would give μ₀μᵣNI/l; the gap dominates.",
          "没有气隙时铁环给出 μ₀μᵣNI/l；有气隙时气隙起主要作用。",
        ),
        miss(
          ((MU0 * n * i) / (g + l * mur)) * 1e3,
          "In iron H = B/(μ₀μᵣ), so its length is divided by μᵣ, not multiplied.",
          "铁中 H = B/(μ₀μᵣ)，它的长度要除以 μᵣ，而不是乘。",
        ),
        miss(
          ((MU0 * n * i) / (g + l / mur)) * 1e3 * 1e3,
          "The answer came out in T; 1 T = 1000 mT, not 10⁶.",
          "算出的单位是 T，1 T = 1000 mT，而不是 10⁶。",
        ),
      ],
      reason: t(
        `$\\frac{l}{\\mu_r} = \\frac{${sh(l)}}{${mur}} = ${sh(l / mur)}\\ \\mathrm{m}$, and with $g = ${sh(g)}\\ \\mathrm{m}$:

$$B = \\frac{\\mu_0NI}{g + l/\\mu_r} = \\frac{4\\pi \\times 10^{-7} \\times ${n} \\times ${i}}{${sh(g + l / mur)}} = ${qv(value, "mT")}.$$`,
        `$\\frac{l}{\\mu_r} = \\frac{${sh(l)}}{${mur}} = ${sh(l / mur)}\\ \\mathrm{m}$，$g = ${sh(g)}\\ \\mathrm{m}$：

$$B = \\frac{\\mu_0NI}{g + l/\\mu_r} = \\frac{4\\pi \\times 10^{-7} \\times ${n} \\times ${i}}{${sh(g + l / mur)}} = ${qv(value, "mT")}。$$`,
      ),
      check: t(
        `Around the ring: $H_{\\text{iron}}l + H_{\\text{gap}}g = ${sh((value / 1e3 / (MU0 * mur)) * l)} + ${sh((value / 1e3 / MU0) * g)} = ${sh((value / 1e3 / (MU0 * mur)) * l + (value / 1e3 / MU0) * g)}\\ \\mathrm{A} = NI = ${n * i}\\ \\mathrm{A}$. ✓`,
        `沿环一周：$H_{\\text{铁}}l + H_{\\text{隙}}g = ${sh((value / 1e3 / (MU0 * mur)) * l)} + ${sh((value / 1e3 / MU0) * g)} = ${sh((value / 1e3 / (MU0 * mur)) * l + (value / 1e3 / MU0) * g)}\\ \\mathrm{A} = NI = ${n * i}\\ \\mathrm{A}$。✓`,
      ),
    };
  },
);

/** needCases are the wanted field in mT, turns, iron path in cm, gap in mm and the iron's relative permeability. */
const needCases: readonly (readonly [number, number, number, number, number])[] = [
  [500, 400, 40, 2, 2000],
  [800, 1000, 30, 1, 1500],
  [300, 200, 50, 3, 1000],
  [1000, 800, 25, 0.5, 3000],
  [200, 300, 60, 2, 500],
  [1200, 1200, 20, 1, 4000],
  [400, 600, 80, 5, 800],
  [600, 400, 35, 1.5, 1200],
  [700, 1500, 45, 2, 600],
  [900, 250, 30, 1, 2500],
  [250, 700, 100, 4, 300],
  [1500, 900, 40, 0.8, 5000],
];

const needKP = quantityKP(
  "current-for-a-field-in-a-gap",
  t("The current needed for a field in a gap", "使气隙获得一定磁场所需的电流"),
  both(
    ironIntro,
    `Turn the magnetic circuit around to design a magnet: for a wanted field $B$ in the gap,

$$NI = B\\left(\\frac{g}{\\mu_0} + \\frac{l}{\\mu_0\\mu_r}\\right), \\qquad I = \\frac{B(g + l/\\mu_r)}{\\mu_0N}.$$

The quantity $NI$ is the **magnetomotive force**, in ampere-turns; most of it is spent driving the flux across the gap.

> **Watch out.** Convert the field to tesla and the lengths to metres before dividing by $\\mu_0$.`,
    `把磁路反过来用就能设计磁铁：要在气隙中得到磁场 $B$，

$$NI = B\\left(\\frac{g}{\\mu_0} + \\frac{l}{\\mu_0\\mu_r}\\right), \\qquad I = \\frac{B(g + l/\\mu_r)}{\\mu_0N}。$$

$NI$ 叫做**磁动势**，单位是安匝；其中大部分用于驱动磁通穿过气隙。

> **注意。** 除以 $\\mu_0$ 之前，先把磁场换成特斯拉，长度换成米。`,
  ),
  needCases,
  ([bmT, n, lCm, gMm, mur]) => {
    const b = bmT / 1000;
    const l = lCm / 100;
    const g = gMm / 1000;
    const value = (b * (g + l / mur)) / (MU0 * n);
    return {
      prompt: t(
        `An electromagnet is an iron ring with a mean path of $${lCm}\\ \\mathrm{cm}$ and $\\mu_r = ${mur}$, with a gap of $${gMm}\\ \\mathrm{mm}$, wound with $${n}$ turns. What current gives a field of $${bmT}\\ \\mathrm{mT}$ in the gap? (${mu0Tex}.)`,
        `一个电磁铁由平均磁路长 $${lCm}\\ \\mathrm{cm}$、$\\mu_r = ${mur}$ 的铁环构成，开有 $${gMm}\\ \\mathrm{mm}$ 的气隙，绕 $${n}$ 匝。要在气隙中得到 $${bmT}\\ \\mathrm{mT}$ 的磁场，需要多大电流？（${mu0Tex}。）`,
      ),
      answer: value,
      unit: "A",
      mistakes: [
        miss((b * g) / (MU0 * n), "The iron needs some ampere-turns too: B l/(μ₀μᵣ).", "铁也要消耗一些安匝：B l/(μ₀μᵣ)。"),
        miss((b * (g + l * mur)) / (MU0 * n), "In iron H = B/(μ₀μᵣ): divide its length by μᵣ.", "铁中 H = B/(μ₀μᵣ)：它的长度要除以 μᵣ。"),
        miss(
          (b * l) / (MU0 * mur * n),
          "The gap cannot be left out; it needs most of the ampere-turns.",
          "气隙不能忽略，它需要大部分安匝。",
        ),
        miss((b * (g + l / mur)) / MU0, "That is the total NI; divide by the number of turns.", "那是总的 NI，还要除以匝数。"),
      ],
      reason: t(
        `$$NI = \\frac{B(g + l/\\mu_r)}{\\mu_0} = \\frac{${sh(b)} \\times ${sh(g + l / mur)}}{4\\pi \\times 10^{-7}} = ${sh(value * n)}\\ \\mathrm{A}, \\qquad I = \\frac{${sh(value * n)}}{${n}} = ${qv(value, "A")}.$$`,
        `$$NI = \\frac{B(g + l/\\mu_r)}{\\mu_0} = \\frac{${sh(b)} \\times ${sh(g + l / mur)}}{4\\pi \\times 10^{-7}} = ${sh(value * n)}\\ \\mathrm{A}, \\qquad I = \\frac{${sh(value * n)}}{${n}} = ${qv(value, "A")}。$$`,
      ),
      check: t(
        `Of the $${sh(value * n)}$ ampere-turns, the gap takes $\\frac{Bg}{\\mu_0} = ${sh((b * g) / MU0)}$, that is $${sh((100 * g) / (g + l / mur))}\\%$. ✓`,
        `在 $${sh(value * n)}$ 安匝中，气隙占 $\\frac{Bg}{\\mu_0} = ${sh((b * g) / MU0)}$，即 $${sh((100 * g) / (g + l / mur))}\\%$。✓`,
      ),
    };
  },
);

/** leaveCases are the iron's relative permeability and the angle of the field inside the iron from the normal, in degrees. */
const leaveCases: readonly (readonly [number, number])[] = [
  [50, 85],
  [100, 88],
  [20, 80],
  [200, 89],
  [10, 70],
  [500, 89.5],
  [30, 75],
  [80, 87],
  [15, 60],
  [1000, 89.9],
  [40, 82],
  [300, 89.7],
];

const leaveKP = quantityKP(
  "field-lines-leaving-iron",
  t("Field lines leaving iron", "离开铁的磁感线"),
  both(
    ironIntro,
    `Going from iron ($\\mu_r$) into air ($\\mu_r = 1$):

$$\\tan\\theta_{\\text{air}} = \\frac{\\tan\\theta_{\\text{iron}}}{\\mu_r}.$$

Even a field that runs nearly along the surface inside the iron leaves it close to the normal. That is why the poles of an electromagnet send their field straight across the gap.

> **Watch out.** It is the tangents that scale, by $\\mu_r$, not the sines; and going into air the angle gets **smaller**.`,
    `从铁（$\\mu_r$）进入空气（$\\mu_r = 1$）：

$$\\tan\\theta_{\\text{空气}} = \\frac{\\tan\\theta_{\\text{铁}}}{\\mu_r}。$$

即使在铁中几乎沿表面走的磁场，离开时也接近法线。所以电磁铁的磁极把磁场径直送过气隙。

> **注意。** 按 $\\mu_r$ 缩放的是正切而不是正弦；进入空气时角度**变小**。`,
  ),
  leaveCases,
  ([mur, th]) => {
    const tanIron = Math.tan(th * DEG);
    const value = deg(Math.atan(tanIron / mur));
    return {
      prompt: t(
        `Inside a block of iron with $\\mu_r = ${mur}$, the magnetic field meets the flat surface at $${th}^{\\circ}$ to the normal. At what angle to the normal does it leave into the air?`,
        `在 $\\mu_r = ${mur}$ 的铁块内部，磁场以与法线成 $${th}^{\\circ}$ 的方向到达平坦表面。它进入空气时与法线成多大角？`,
      ),
      answer: value,
      unit: "°",
      mistakes: [
        miss(
          deg(Math.atan(tanIron * mur)),
          "Going into air, with the smaller μᵣ, the field turns toward the normal: divide by μᵣ.",
          "进入 μᵣ 较小的空气，场转向法线：要除以 μᵣ。",
        ),
        miss(
          deg(Math.asin(Math.sin(th * DEG) / mur)),
          "The boundary conditions relate tangents, not sines.",
          "边界条件联系的是正切，不是正弦。",
        ),
        miss(th, "B⊥ and H∥ are continuous, not the direction.", "连续的是 B⊥ 和 H∥，而不是方向。"),
        miss(90 - value, "Measure from the normal, not from the surface.", "角从法线量起，不是从表面量起。"),
      ],
      reason: t(
        `$$\\tan\\theta_{\\text{air}} = \\frac{\\tan${th}^{\\circ}}{${mur}} = \\frac{${sh(tanIron)}}{${mur}} = ${sh(tanIron / mur)}, \\qquad \\theta_{\\text{air}} = ${qv(value, "°")}.$$`,
        `$$\\tan\\theta_{\\text{空气}} = \\frac{\\tan${th}^{\\circ}}{${mur}} = \\frac{${sh(tanIron)}}{${mur}} = ${sh(tanIron / mur)}, \\qquad \\theta_{\\text{空气}} = ${qv(value, "°")}。$$`,
      ),
      check: t(
        `$B^{\\perp}$ is shared and $H^{\\parallel}$ is shared, so $\\frac{B_{\\text{air}}^{\\parallel}}{B^{\\perp}} = \\frac{1}{\\mu_r}\\frac{B_{\\text{iron}}^{\\parallel}}{B^{\\perp}}$: the field in air leans $${mur}$ times less in tangent. ✓`,
        `$B^{\\perp}$ 相同，$H^{\\parallel}$ 相同，所以 $\\frac{B_{\\text{空气}}^{\\parallel}}{B^{\\perp}} = \\frac{1}{\\mu_r}\\frac{B_{\\text{铁}}^{\\parallel}}{B^{\\perp}}$：空气中场倾角的正切小到 $\\frac{1}{${mur}}$。✓`,
      ),
    };
  },
);

/** magneticCircuitsAndIronBoundaries teaches the field in the gap of an electromagnet and how field lines leave iron. */
export const magneticCircuitsAndIronBoundaries: TopicDef = {
  id: "magnetic-circuits-and-iron-boundaries",
  title: t("Magnetic Circuits and Field Lines at Iron", "磁路与铁表面的磁感线"),
  summary: t(
    "Use Ampère's law for H around an iron ring with a gap to find the field in the gap, B = μ₀NI/(g + l/μᵣ), the current needed for a given field, and the angle at which field lines leave iron.",
    "沿开有气隙的铁环对 H 用安培环路定理，求气隙中的磁场 B = μ₀NI/(g + l/μᵣ)、得到给定磁场所需的电流，以及磁感线离开铁时的角度。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["h-field-and-linear-magnetic-materials"],
  encompasses: [],
  intro: t(
    `Transformers, motors, relays and the magnets of laboratories all steer magnetic flux through iron. Because iron's permeability is so large, the flux follows the iron almost as a current follows a wire, and the problem becomes a **magnetic circuit**.

The boundary conditions on $\\vec B$ and $\\vec H$ explain why: field lines cross into air nearly along the normal, and a thin gap of air limits the whole circuit.

In this lesson you find the field in the gap of an electromagnet, the current a design needs, and the angle at which field lines leave iron.`,
    `变压器、电动机、继电器和实验室的磁铁，都用铁来引导磁通。铁的磁导率极大，磁通沿铁走，几乎就像电流沿导线走，问题于是成了**磁路**。

$\\vec B$ 和 $\\vec H$ 的边界条件解释了其中的道理：磁感线几乎沿法线进入空气，一条细小的空气隙限制了整个磁路。

这节课求电磁铁气隙中的磁场、设计所需的电流，以及磁感线离开铁时的角度。`,
  ),
  knowledgePoints: [gapKP, needKP, leaveKP],
};

// Momentum and angular momentum in fields

const fieldMomIntro = t(
  `Electromagnetic fields carry momentum as well as energy. Wherever $\\vec E$ and $\\vec B$ cross, there is a momentum density

$$\\vec g = \\varepsilon_0\\,\\vec E \\times \\vec B = \\frac{\\vec S}{c^{2}},$$

and an angular momentum density $\\vec r \\times \\vec g$. Even static fields can hold momentum. When the fields are switched off, that momentum is handed to the charges and currents, so the total momentum of matter and field is conserved.`,
  `电磁场不仅携带能量，也携带动量。只要 $\\vec E$ 与 $\\vec B$ 相交，就有动量密度

$$\\vec g = \\varepsilon_0\\,\\vec E \\times \\vec B = \\frac{\\vec S}{c^{2}}，$$

以及角动量密度 $\\vec r \\times \\vec g$。即使静态的场也可以含有动量。场被关掉时，这些动量交给电荷和电流，所以物质与场的总动量守恒。`,
);

/** crossCases are E in kV/m, B in T, the angle between them in degrees and the volume in cm³. */
const crossCases: readonly (readonly [number, number, number, number])[] = [
  [100, 1, 90, 1000],
  [50, 0.5, 60, 2000],
  [200, 2, 90, 500],
  [300, 1.5, 30, 400],
  [80, 0.8, 45, 5000],
  [500, 1, 90, 100],
  [150, 2.5, 75, 300],
  [40, 0.2, 90, 10000],
  [250, 1.2, 50, 800],
  [120, 3, 20, 600],
  [60, 0.4, 90, 8000],
  [400, 0.6, 120, 250],
];

const crossKP = quantityKP(
  "momentum-stored-in-crossed-fields",
  t("Momentum stored in crossed static fields", "相交静态场中储存的动量"),
  both(
    fieldMomIntro,
    `In a region of volume $V$ where uniform $\\vec E$ and $\\vec B$ make an angle $\\alpha$,

$$p = \\varepsilon_0EB\\sin\\alpha\\,V,$$

pointing along $\\vec E \\times \\vec B$. The amounts are tiny: a strong laboratory field holds about a nanonewton-second per litre.

> **Watch out.** It is a cross product, so it takes $\\sin\\alpha$ and vanishes when the fields are parallel. There is no $\\frac{1}{2}$, unlike the energy density.`,
    `在体积为 $V$、均匀的 $\\vec E$ 与 $\\vec B$ 成 $\\alpha$ 角的区域中，

$$p = \\varepsilon_0EB\\sin\\alpha\\,V，$$

方向沿 $\\vec E \\times \\vec B$。数量极小：实验室中的强场每升大约只有一纳牛·秒。

> **注意。** 这是叉积，要乘 $\\sin\\alpha$，场平行时为零。与能量密度不同，这里没有 $\\frac{1}{2}$。`,
  ),
  crossCases,
  ([eK, b, alpha, vCm3]) => {
    const vol = vCm3 * 1e-6;
    const s = Math.sin(alpha * DEG);
    const value = EPS0 * eK * 1e3 * b * s * vol * 1e9;
    return {
      prompt: t(
        `In a region of $${vCm3}\\ \\mathrm{cm^3}$ there is a uniform electric field of $${eK}\\ \\mathrm{kV/m}$ and a uniform magnetic field of $${b}\\ \\mathrm{T}$, at $${alpha}^{\\circ}$ to each other. How much momentum do the fields hold, in nN·s? (${eps0Tex}.)`,
        `在 $${vCm3}\\ \\mathrm{cm^3}$ 的区域中有 $${eK}\\ \\mathrm{kV/m}$ 的均匀电场和 $${b}\\ \\mathrm{T}$ 的均匀磁场，二者成 $${alpha}^{\\circ}$。场中含有多少动量，以 nN·s 为单位？（${eps0Tex}。）`,
      ),
      answer: value,
      unit: "nN·s",
      mistakes: [
        miss(
          EPS0 * eK * 1e3 * b * Math.cos(alpha * DEG) * vol * 1e9,
          "A cross product takes sin α, not cos α.",
          "叉积取 sin α，而不是 cos α。",
        ),
        miss(value / 2, "g = ε₀E × B has no ½.", "g = ε₀E × B 没有 ½。"),
        miss(
          EPS0 * eK * 1e3 * b * vol * 1e9,
          "Only the perpendicular parts of E and B cross: include sin α.",
          "只有 E 与 B 相互垂直的部分才相交：要乘 sin α。",
        ),
        miss(EPS0 * eK * 1e3 * b * s * vCm3 * 1e9, "Convert cm³ to m³: 1 cm³ = 10⁻⁶ m³.", "要把 cm³ 换成 m³：1 cm³ = 10⁻⁶ m³。"),
      ],
      reason: t(
        `$$p = \\varepsilon_0EB\\sin\\alpha\\,V = 8.85 \\times 10^{-12} \\times ${sh(eK * 1e3)} \\times ${b} \\times \\sin${alpha}^{\\circ} \\times ${sh(vol)} = ${qv(value, "nN·s")}.$$`,
        `$$p = \\varepsilon_0EB\\sin\\alpha\\,V = 8.85 \\times 10^{-12} \\times ${sh(eK * 1e3)} \\times ${b} \\times \\sin${alpha}^{\\circ} \\times ${sh(vol)} = ${qv(value, "nN·s")}。$$`,
      ),
      check: t(
        `As $\\frac{S}{c^{2}}V$: $S = \\frac{EB\\sin\\alpha}{\\mu_0} = ${sh((eK * 1e3 * b * s) / MU0)}\\ \\mathrm{W/m^2}$, and $\\frac{SV}{c^{2}} = ${sh((((eK * 1e3 * b * s) / MU0) * vol * 1e9) / (C * C))}\\ \\mathrm{nN \\cdot s}$, the same since $\\varepsilon_0\\mu_0 = \\frac{1}{c^{2}}$. ✓`,
        `用 $\\frac{S}{c^{2}}V$ 验算：$S = \\frac{EB\\sin\\alpha}{\\mu_0} = ${sh((eK * 1e3 * b * s) / MU0)}\\ \\mathrm{W/m^2}$，$\\frac{SV}{c^{2}} = ${sh((((eK * 1e3 * b * s) / MU0) * vol * 1e9) / (C * C))}\\ \\mathrm{nN \\cdot s}$，因为 $\\varepsilon_0\\mu_0 = \\frac{1}{c^{2}}$，二者相同。✓`,
      ),
    };
  },
);

/** kickCases are the charge on a capacitor in µC, the plate gap in mm and the magnetic field along the plates in T. */
const kickCases: readonly (readonly [number, number, number])[] = [
  [5, 4, 0.5],
  [10, 2, 1],
  [2, 5, 2],
  [20, 1, 0.8],
  [8, 3, 1.5],
  [50, 0.5, 0.3],
  [15, 6, 0.4],
  [3, 10, 1.2],
  [25, 2, 2.5],
  [12, 8, 0.6],
  [40, 1.5, 1],
  [6, 12, 0.25],
];

const kickKP = quantityKP(
  "impulse-from-discharging-a-capacitor-in-a-field",
  t("The kick from discharging a capacitor in a magnetic field", "磁场中电容器放电时获得的冲量"),
  both(
    fieldMomIntro,
    `A parallel-plate capacitor with charge $Q$ and gap $d$ sits in a uniform $\\vec B$ along its plates. Between the plates $E = \\frac{Q}{\\varepsilon_0A}$, so the fields hold

$$p = \\varepsilon_0EB(Ad) = QBd.$$

Connect the plates through a wire across the gap and the discharge current $I$ feels the force $IdB$; over the whole discharge the impulse is $QdB$, exactly the momentum the field held.

> **Watch out.** The plate area cancels. The gap goes in metres; the result is independent of how fast the capacitor discharges.`,
    `电荷为 $Q$、间距为 $d$ 的平行板电容器处在沿板方向的均匀 $\\vec B$ 中。板间 $E = \\frac{Q}{\\varepsilon_0A}$，所以场中含有

$$p = \\varepsilon_0EB(Ad) = QBd。$$

用横跨间隙的导线把两板接通，放电电流 $I$ 受力 $IdB$；整个放电过程的冲量为 $QdB$，恰好等于场原来含有的动量。

> **注意。** 极板面积约去了。间距用米；结果与电容器放电的快慢无关。`,
  ),
  kickCases,
  ([qUc, dMm, b]) => {
    const value = qUc * 1e-6 * (dMm / 1000) * b * 1e9;
    return {
      prompt: t(
        `A parallel-plate capacitor holding $${qUc}\\ \\mathrm{\\mu C}$, with its plates $${dMm}\\ \\mathrm{mm}$ apart, sits in a uniform magnetic field of $${b}\\ \\mathrm{T}$ parallel to the plates. It is discharged through a straight wire across the gap. What impulse does the capacitor receive, in nN·s?`,
        `带电 $${qUc}\\ \\mathrm{\\mu C}$、板间距 $${dMm}\\ \\mathrm{mm}$ 的平行板电容器处在与极板平行的 $${b}\\ \\mathrm{T}$ 均匀磁场中，通过横跨间隙的直导线放电。电容器获得多大冲量，以 nN·s 为单位？`,
      ),
      answer: value,
      unit: "nN·s",
      mistakes: [
        miss(value / 2, "The impulse is the whole QBd, the momentum the field held.", "冲量是整个 QBd，即场所含的动量。"),
        miss(value * 1000, "Put the gap in metres: 1 mm = 10⁻³ m.", "间距用米：1 mm = 10⁻³ m。"),
        miss(qUc * 1e-6 * b * 1e9, "The force on the wire is IdB, so the gap d multiplies.", "导线受力 IdB，要乘以间距 d。"),
        miss(
          2 * value,
          "Only the wire across the gap carries the current through B; the impulse is QdB.",
          "只有横跨间隙的导线中的电流在 B 中受力，冲量为 QdB。",
        ),
      ],
      reason: t(
        `$$J = \\int IdB\\,dt = QdB = ${sh(qUc * 1e-6)} \\times ${sh(dMm / 1000)} \\times ${b} = ${qv(value, "nN·s")}.$$`,
        `$$J = \\int IdB\\,dt = QdB = ${sh(qUc * 1e-6)} \\times ${sh(dMm / 1000)} \\times ${b} = ${qv(value, "nN·s")}。$$`,
      ),
      check: t(
        `For plates of $1\\ \\mathrm{m^2}$: $E = \\frac{Q}{\\varepsilon_0A} = ${sh((qUc * 1e-6) / EPS0)}\\ \\mathrm{V/m}$ and $\\varepsilon_0EB(Ad) = ${sh(EPS0 * ((qUc * 1e-6) / EPS0) * b * (dMm / 1000) * 1e9)}\\ \\mathrm{nN \\cdot s}$; any other area gives the same. ✓`,
        `设极板面积为 $1\\ \\mathrm{m^2}$：$E = \\frac{Q}{\\varepsilon_0A} = ${sh((qUc * 1e-6) / EPS0)}\\ \\mathrm{V/m}$，$\\varepsilon_0EB(Ad) = ${sh(EPS0 * ((qUc * 1e-6) / EPS0) * b * (dMm / 1000) * 1e9)}\\ \\mathrm{nN \\cdot s}$；换成别的面积结果相同。✓`,
      ),
    };
  },
);

/** spinCases are the charge on a cylindrical shell in µC, the solenoid's field in T, and the solenoid's and the shell's radii in cm. */
const spinCases: readonly (readonly [number, number, number, number])[] = [
  [10, 0.5, 2, 5],
  [5, 1, 3, 4],
  [20, 0.2, 5, 10],
  [8, 1.5, 1, 3],
  [50, 0.1, 4, 6],
  [2, 2, 2, 2.5],
  [15, 0.8, 6, 8],
  [30, 0.3, 3, 12],
  [12, 1.2, 2.5, 4],
  [4, 2.5, 1.5, 2],
  [25, 0.6, 4, 9],
  [40, 0.4, 5, 7],
];

const spinKP = quantityKP(
  "angular-momentum-from-switching-off-a-solenoid",
  t("The spin from switching off a solenoid", "关断螺线管时获得的角动量"),
  both(
    fieldMomIntro,
    `A long solenoid of radius $a$ carries a field $B$. Around it, a coaxial cylindrical shell of radius $b > a$ carries charge $Q$ and is free to turn. As the current is switched off, the falling flux $\\pi a^{2}B$ induces a circulating electric field at the shell, $E \\cdot 2\\pi b = \\pi a^{2}\\frac{dB}{dt}$, whose torque $QEb$ spins it up:

$$L = \\int QEb\\,dt = \\frac{QBa^{2}}{2}.$$

The angular momentum was stored in the static fields: the charge's radial $\\vec E$ crossed the solenoid's $\\vec B$.

> **Watch out.** Only the flux inside the solenoid counts, so it is $a^{2}$, not $b^{2}$. The shell's radius cancels.`,
    `半径为 $a$ 的长螺线管内有磁场 $B$。它外面一个半径 $b > a$ 的同轴圆筒带电 $Q$，可以自由转动。关断电流时，减小的磁通 $\\pi a^{2}B$ 在圆筒处感应出环向电场 $E \\cdot 2\\pi b = \\pi a^{2}\\frac{dB}{dt}$，它的力矩 $QEb$ 使圆筒转起来：

$$L = \\int QEb\\,dt = \\frac{QBa^{2}}{2}。$$

角动量原本储存在静态场中：电荷的径向 $\\vec E$ 与螺线管的 $\\vec B$ 相交。

> **注意。** 只有螺线管内的磁通起作用，所以是 $a^{2}$ 而不是 $b^{2}$。圆筒半径约去了。`,
  ),
  spinCases,
  ([qUc, b, aCm, bCm]) => {
    const a = aCm / 100;
    const value = (qUc * 1e-6 * b * a * a) / 2;
    return {
      prompt: t(
        `A long solenoid of radius $${aCm}\\ \\mathrm{cm}$ holds a field of $${b}\\ \\mathrm{T}$. A coaxial cylindrical shell of radius $${bCm}\\ \\mathrm{cm}$, carrying $${qUc}\\ \\mathrm{\\mu C}$, surrounds it and is free to turn. The solenoid's current is switched off. What angular momentum does the shell gain?`,
        `半径 $${aCm}\\ \\mathrm{cm}$ 的长螺线管内有 $${b}\\ \\mathrm{T}$ 的磁场。一个半径 $${bCm}\\ \\mathrm{cm}$、带电 $${qUc}\\ \\mathrm{\\mu C}$ 的同轴圆筒套在它外面，可以自由转动。螺线管的电流被关断。圆筒获得多大角动量？`,
      ),
      answer: value,
      unit: "kg·m^2/s",
      mistakes: [
        miss(
          (qUc * 1e-6 * b * (bCm / 100) ** 2) / 2,
          "Only the flux inside the solenoid, πa²B, induces the field, so use a².",
          "只有螺线管内的磁通 πa²B 感应出电场，所以用 a²。",
        ),
        miss(
          qUc * 1e-6 * b * a * a,
          "E·2πb = πa² dB/dt gives E = a²(dB/dt)/(2b): keep the ½.",
          "E·2πb = πa² dB/dt 给出 E = a²(dB/dt)/(2b)：保留 ½。",
        ),
        miss(
          (qUc * 1e-6 * b * a * (bCm / 100)) / 2,
          "The shell's radius cancels between the field and the lever arm.",
          "圆筒半径在场强和力臂之间约去了。",
        ),
        miss((qUc * 1e-6 * b * aCm * aCm) / 2, "Put the radius in metres before squaring.", "半径先换成米再平方。"),
      ],
      reason: t(
        `$$L = \\frac{QBa^{2}}{2} = \\frac{${sh(qUc * 1e-6)} \\times ${b} \\times (${sh(a)})^{2}}{2} = ${qv(value, "kg·m^2/s")}.$$`,
        `$$L = \\frac{QBa^{2}}{2} = \\frac{${sh(qUc * 1e-6)} \\times ${b} \\times (${sh(a)})^{2}}{2} = ${qv(value, "kg·m^2/s")}。$$`,
      ),
      check: t(
        `Units: $\\mathrm{C \\cdot T \\cdot m^2} = \\mathrm{C \\cdot \\frac{N \\cdot s}{C \\cdot m} \\cdot m^2} = \\mathrm{N \\cdot m \\cdot s} = \\mathrm{kg \\cdot m^2/s}$. The answer is the same whatever $b$ is, $${bCm}\\ \\mathrm{cm}$ here. ✓`,
        `单位：$\\mathrm{C \\cdot T \\cdot m^2} = \\mathrm{C \\cdot \\frac{N \\cdot s}{C \\cdot m} \\cdot m^2} = \\mathrm{N \\cdot m \\cdot s} = \\mathrm{kg \\cdot m^2/s}$。不论 $b$ 是多少（这里为 $${bCm}\\ \\mathrm{cm}$），结果都相同。✓`,
      ),
    };
  },
);

/** momentumAndAngularMomentumInFields teaches the momentum and angular momentum stored in static electric and magnetic fields. */
export const momentumAndAngularMomentumInFields: TopicDef = {
  id: "momentum-and-angular-momentum-in-fields",
  title: t("Momentum and Angular Momentum in Static Fields", "静态场中的动量与角动量"),
  summary: t(
    "Find the momentum ε₀EB sin α V held by crossed static fields, the kick QBd a capacitor in a magnetic field gets when it discharges, and the angular momentum QBa²/2 a charged shell gains when a solenoid inside it is switched off.",
    "求相交静态场所含的动量 ε₀EB sin α V、磁场中电容器放电时获得的冲量 QBd，以及关断其内部螺线管时带电圆筒获得的角动量 QBa²/2。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["momentum-in-fields-and-radiation-pressure"],
  encompasses: [],
  intro: t(
    `A beam of light pushes on what it strikes because it carries momentum. Less obviously, fields that never change, a charge beside a magnet, also hold momentum and angular momentum.

You notice only when they change: switch off the magnet and something starts to move or turn, with no visible push. The field gave up what it held, and momentum is conserved.

In this lesson you find the momentum stored in crossed static fields, the kick a discharging capacitor gets in a magnetic field, and the spin a charged shell gets from a solenoid.`,
    `一束光推动它照到的物体，因为光携带动量。不那么明显的是，从不变化的场，例如磁铁旁的电荷，也含有动量和角动量。

只有它们改变时才会察觉：关掉磁铁，某个东西开始移动或转动，却看不到推动。场交出了它所含的动量，动量守恒。

这节课求相交静态场所含的动量、放电电容器在磁场中获得的冲量，以及带电圆筒因螺线管而获得的转动。`,
  ),
  knowledgePoints: [crossKP, kickKP, spinKP],
};

// Scattering of radiation by charges

/** SIGMA_T is the Thomson cross section of the electron in m², and R_E the classical electron radius in m. */
const SIGMA_T = 6.65e-29;
const R_E = 2.82e-15;

const scatterIntro = t(
  `A wave falling on a charge shakes it, and the shaken charge radiates as a dipole, sending energy off in other directions: the wave is **scattered**. The power scattered is the incident intensity times a **cross section** $\\sigma$, the area the charge seems to block:

$$P = \\sigma I.$$

For a free charge $q$ of mass $m$, Larmor's formula gives the **Thomson** cross section, which does not depend on frequency:

$$\\sigma = \\frac{8\\pi}{3}\\left(\\frac{q^{2}}{4\\pi\\varepsilon_0 mc^{2}}\\right)^{2}, \\qquad \\sigma_T = \\frac{8\\pi}{3}r_e^{2} = 6.65 \\times 10^{-29}\\ \\mathrm{m^2}$$

for the electron, with $r_e = 2.82 \\times 10^{-15}\\ \\mathrm{m}$. A charge bound in a molecule, driven far below its natural frequency, scatters as $\\omega^{4}$ instead: **Rayleigh** scattering.`,
  `波照到电荷上使它振动，振动的电荷像偶极子一样辐射，把能量送往别的方向：波被**散射**了。散射功率等于入射强度乘以**截面** $\\sigma$，即电荷看起来挡住的面积：

$$P = \\sigma I。$$

对质量为 $m$ 的自由电荷 $q$，拉莫尔公式给出与频率无关的**汤姆孙**截面：

$$\\sigma = \\frac{8\\pi}{3}\\left(\\frac{q^{2}}{4\\pi\\varepsilon_0 mc^{2}}\\right)^{2}, \\qquad \\sigma_T = \\frac{8\\pi}{3}r_e^{2} = 6.65 \\times 10^{-29}\\ \\mathrm{m^2}$$

后者是电子的，$r_e = 2.82 \\times 10^{-15}\\ \\mathrm{m}$。束缚在分子中的电荷，在远低于其固有频率处被驱动时，散射按 $\\omega^{4}$ 变化：这是**瑞利**散射。`,
);

/** freePathCases are the electron density as a mantissa and a power of ten, in electrons per m³. */
const freePathCases: readonly (readonly [number, number])[] = [
  [1, 24],
  [3, 25],
  [5, 22],
  [2, 26],
  [8, 23],
  [4, 21],
  [6, 24],
  [1.5, 27],
  [2.5, 22],
  [7, 25],
  [9, 20],
  [1.2, 23],
];

const freePathKP = quantityKP(
  "mean-free-path-for-thomson-scattering",
  t("The mean free path of light among free electrons", "光在自由电子中的平均自由程"),
  both(
    scatterIntro,
    `In a gas of $n$ free electrons per unit volume, a beam loses a fraction $n\\sigma_T\\,dx$ in a thin layer $dx$. It falls off as $e^{-x/\\ell}$ with the **mean free path**

$$\\ell = \\frac{1}{n\\sigma_T}.$$

That is how far light travels, on average, between scatterings. In the Sun's interior it is under a millimetre, which is why light takes so long to get out.

> **Watch out.** The cross section is $\\frac{8\\pi}{3}r_e^{2}$, not $r_e^{2}$ or $\\pi r_e^{2}$. Keep the density per cubic **metre**.`,
    `在每单位体积有 $n$ 个自由电子的气体中，光束经过薄层 $dx$ 损失 $n\\sigma_T\\,dx$ 的份额，按 $e^{-x/\\ell}$ 衰减，**平均自由程**为

$$\\ell = \\frac{1}{n\\sigma_T}。$$

这是光在两次散射之间平均走过的距离。太阳内部它不到一毫米，所以光要很久才能逃出来。

> **注意。** 截面是 $\\frac{8\\pi}{3}r_e^{2}$，不是 $r_e^{2}$ 或 $\\pi r_e^{2}$。密度用每立方**米**。`,
  ),
  freePathCases,
  ([mant, pow]) => {
    const n = mant * 10 ** pow;
    const value = 1 / (n * SIGMA_T) / 1000;
    return {
      prompt: t(
        `A fully ionized gas has $${mant} \\times 10^{${pow}}$ free electrons per cubic metre. What is the mean free path of light in it against Thomson scattering, in km? ($\\sigma_T = 6.65 \\times 10^{-29}\\ \\mathrm{m^2}$.)`,
        `一团完全电离的气体每立方米有 $${mant} \\times 10^{${pow}}$ 个自由电子。光在其中因汤姆孙散射的平均自由程是多少 km？（$\\sigma_T = 6.65 \\times 10^{-29}\\ \\mathrm{m^2}$。）`,
      ),
      answer: value,
      unit: "km",
      mistakes: [
        miss(1 / (n * R_E * R_E) / 1000, "The cross section is (8π/3)r_e², not r_e².", "截面是 (8π/3)r_e²，不是 r_e²。"),
        miss(
          1 / (n * Math.PI * R_E * R_E) / 1000,
          "The cross section is (8π/3)r_e², not the geometric πr_e².",
          "截面是 (8π/3)r_e²，不是几何截面 πr_e²。",
        ),
        miss(1 / (n * SIGMA_T), "That is in metres; divide by 1000 for km.", "这是以米为单位的，换成 km 要除以 1000。"),
        miss(2 / (n * SIGMA_T) / 1000, "The mean free path is 1/(nσ), with no factor 2.", "平均自由程是 1/(nσ)，没有因子 2。"),
      ],
      reason: t(
        `$$\\ell = \\frac{1}{n\\sigma_T} = \\frac{1}{${sh(n)} \\times 6.65 \\times 10^{-29}} = ${sh(value * 1000)}\\ \\mathrm{m} = ${qv(value, "km")}.$$`,
        `$$\\ell = \\frac{1}{n\\sigma_T} = \\frac{1}{${sh(n)} \\times 6.65 \\times 10^{-29}} = ${sh(value * 1000)}\\ \\mathrm{m} = ${qv(value, "km")}。$$`,
      ),
      check: t(
        `$n\\sigma_T\\ell = ${sh(n)} \\times 6.65 \\times 10^{-29} \\times ${sh(value * 1000)} = 1$: one scattering, on average, per mean free path. ✓`,
        `$n\\sigma_T\\ell = ${sh(n)} \\times 6.65 \\times 10^{-29} \\times ${sh(value * 1000)} = 1$：平均每个自由程散射一次。✓`,
      ),
    };
  },
);

/** particleCases are a particle's names in English and Chinese, its charge number and its mass in electron masses. */
const particleCases: readonly (readonly [string, string, number, number])[] = [
  ["a proton", "质子", 1, 1836],
  ["a muon", "μ 子", 1, 206.8],
  ["an alpha particle", "α 粒子", 2, 7294],
  ["a deuteron", "氘核", 1, 3671],
  ["a triton", "氚核", 1, 5497],
  ["a helium-3 nucleus", "氦-3 核", 2, 5495],
  ["a charged pion", "带电 π 介子", 1, 273.1],
  ["a lithium-7 nucleus", "锂-7 核", 3, 12786],
  ["a carbon-12 nucleus", "碳-12 核", 6, 21868],
  ["an oxygen-16 nucleus", "氧-16 核", 8, 29148],
  ["a charged kaon", "带电 K 介子", 1, 966],
  ["a tau lepton", "τ 轻子", 1, 3477],
];

const particleKP = quantityKP(
  "thomson-cross-section-of-other-particles",
  t("The Thomson cross section of other particles", "其他粒子的汤姆孙截面"),
  both(
    scatterIntro,
    `The Thomson cross section goes as $\\left(\\frac{q^{2}}{m}\\right)^{2}$. For a particle of charge $Ze$ and mass $m$, compared with the electron:

$$\\frac{\\sigma}{\\sigma_T} = Z^{4}\\left(\\frac{m_e}{m}\\right)^{2}.$$

Heavy particles barely scatter light: a proton's cross section is about $3 \\times 10^{-7}$ of an electron's, so in a plasma it is the electrons that scatter.

> **Watch out.** The charge enters to the **fourth** power and the mass to the second: $q^{2}$ in the radius, then the radius squared.`,
    `汤姆孙截面正比于 $\\left(\\frac{q^{2}}{m}\\right)^{2}$。电荷为 $Ze$、质量为 $m$ 的粒子与电子相比：

$$\\frac{\\sigma}{\\sigma_T} = Z^{4}\\left(\\frac{m_e}{m}\\right)^{2}。$$

重粒子几乎不散射光：质子的截面约为电子的 $3 \\times 10^{-7}$，所以等离子体中起散射作用的是电子。

> **注意。** 电荷以**四**次方出现，质量以二次方出现：半径中有 $q^{2}$，再把半径平方。`,
  ),
  particleCases,
  ([en, zh, z, mass]) => {
    const value = z ** 4 / mass ** 2;
    return {
      prompt: t(
        `The Thomson cross section of a free electron is $\\sigma_T$. What is the Thomson cross section of ${en}, of charge $${z}e$ and mass $${mass}\\,m_e$, as a fraction of $\\sigma_T$?`,
        `自由电子的汤姆孙截面为 $\\sigma_T$。电荷为 $${z}e$、质量为 $${mass}\\,m_e$ 的${zh}的汤姆孙截面是 $\\sigma_T$ 的几倍？`,
      ),
      answer: value,
      unit: "",
      mistakes: [
        miss(
          z ** 2 / mass ** 2,
          "The radius q²/(4πε₀mc²) is squared, so the charge enters as Z⁴.",
          "半径 q²/(4πε₀mc²) 要平方，所以电荷以 Z⁴ 出现。",
        ),
        miss(z ** 4 / mass, "The cross section goes as 1/m², the square of the radius's 1/m.", "截面正比于 1/m²，是半径中 1/m 的平方。"),
        miss(z ** 2 / mass, "σ ∝ (q²/m)²: square both the charge factor and the mass factor.", "σ ∝ (q²/m)²：电荷因子和质量因子都要平方。"),
        miss(mass ** 2 / z ** 4, "That is σ_T/σ; the heavier particle has the smaller cross section.", "这是 σ_T/σ；较重的粒子截面更小。"),
      ],
      reason: t(
        `$$\\frac{\\sigma}{\\sigma_T} = Z^{4}\\left(\\frac{m_e}{m}\\right)^{2} = \\frac{${z ** 4}}{${mass}^{2}} = ${sh(value)}.$$`,
        `$$\\frac{\\sigma}{\\sigma_T} = Z^{4}\\left(\\frac{m_e}{m}\\right)^{2} = \\frac{${z ** 4}}{${mass}^{2}} = ${sh(value)}。$$`,
      ),
      check: t(
        `In square metres that is $${sh(value * SIGMA_T)}\\ \\mathrm{m^2}$, far below the electron's $6.65 \\times 10^{-29}\\ \\mathrm{m^2}$, as a particle ${sh(mass)} times heavier must give. ✓`,
        `换成平方米是 $${sh(value * SIGMA_T)}\\ \\mathrm{m^2}$，远小于电子的 $6.65 \\times 10^{-29}\\ \\mathrm{m^2}$，重了 ${sh(mass)} 倍的粒子理应如此。✓`,
      ),
    };
  },
);

/** rayleighCases are two wavelengths in nm, the shorter first. */
const rayleighCases: readonly (readonly [number, number])[] = [
  [450, 700],
  [400, 650],
  [470, 620],
  [420, 560],
  [380, 760],
  [500, 600],
  [440, 680],
  [410, 530],
  [460, 590],
  [430, 750],
  [480, 640],
  [400, 500],
];

/**
 * rayleighFigure draws Rayleigh scattering across the visible: the scattered power, relative to red light of 700 nm,
 * against frequency, growing as ω⁴ to about 9.4 times as much at violet light of 400 nm.
 */
const rayleighFigure: Figure = {
  svg: graph({ xMax: 8, xStep: 1, yMin: 0, yMax: 10, yStep: 2, xName: "f/(10¹⁴ Hz)", yName: "P/P₇₀₀" }, [
    {
      kind: "line",
      points: Array.from({ length: 41 }, (_, i): [number, number] => {
        const f = (7.49 * i) / 40;
        return [f, (f / 4.28) ** 4];
      }),
      accent: true,
    },
    { kind: "point", at: [4.28, 1], label: "700 nm", dir: "se" },
    { kind: "point", at: [7.49, (7.49 / 4.28) ** 4], label: "400 nm", dir: "w" },
  ]),
  alt: t(
    "The power a bound electron scatters, relative to red light of 700 nm, against the frequency f in units of 10¹⁴ Hz. The curve rises as f⁴: 1 at 700 nm (4.28 × 10¹⁴ Hz) and about 9.4 at violet light of 400 nm (7.49 × 10¹⁴ Hz).",
    "束缚电子散射的功率（以 700 nm 红光为 1）随频率 f（单位 10¹⁴ Hz）的变化。曲线按 f⁴ 上升：700 nm（4.28 × 10¹⁴ Hz）处为 1，400 nm 紫光（7.49 × 10¹⁴ Hz）处约为 9.4。",
  ),
};

const rayleighKP: KnowledgePointDef = {
  ...quantityKP(
    "rayleigh-scattering-between-two-wavelengths",
    t("Rayleigh scattering at two wavelengths", "两种波长的瑞利散射"),
    both(
      scatterIntro,
      `A bound electron driven well below its resonance moves with an amplitude nearly independent of frequency, so its acceleration, and the field it radiates, grow as $\\omega^{2}$. The scattered power grows as $\\omega^{4}$:

$$\\frac{P_1}{P_2} = \\left(\\frac{\\omega_1}{\\omega_2}\\right)^{4} = \\left(\\frac{\\lambda_2}{\\lambda_1}\\right)^{4}.$$

That is why the sky is blue and the setting Sun red: blue light is scattered several times more strongly than red.

{{figure 0}}

> **Watch out.** The power goes as the **fourth** power, and shorter wavelengths scatter **more**.`,
      `在远低于共振频率处被驱动的束缚电子，振幅几乎与频率无关，所以它的加速度以及辐射的场按 $\\omega^{2}$ 增大，散射功率按 $\\omega^{4}$ 增大：

$$\\frac{P_1}{P_2} = \\left(\\frac{\\omega_1}{\\omega_2}\\right)^{4} = \\left(\\frac{\\lambda_2}{\\lambda_1}\\right)^{4}。$$

所以天空是蓝的，落日是红的：蓝光被散射的强度是红光的好几倍。

{{figure 0}}

> **注意。** 功率按**四**次方变化，波长越短散射越**强**。`,
    ),
    rayleighCases,
    ([l1, l2]) => {
      const value = (l2 / l1) ** 4;
      return {
        prompt: t(
          `Air molecules scatter sunlight by Rayleigh scattering. How many times more strongly is light of $${l1}\\ \\mathrm{nm}$ scattered than light of $${l2}\\ \\mathrm{nm}$, at the same intensity?`,
          `空气分子以瑞利散射散射阳光。强度相同时，$${l1}\\ \\mathrm{nm}$ 的光被散射的强度是 $${l2}\\ \\mathrm{nm}$ 的光的几倍？`,
        ),
        answer: value,
        unit: "",
        mistakes: [
          miss((l2 / l1) ** 2, "The field goes as ω², so the power goes as ω⁴.", "场按 ω² 变化，功率按 ω⁴ 变化。"),
          miss(l2 / l1, "Rayleigh scattering goes as the fourth power of frequency.", "瑞利散射按频率的四次方变化。"),
          miss((l1 / l2) ** 4, "Shorter wavelengths scatter more, so the ratio is above 1.", "波长越短散射越强，比值大于 1。"),
          miss((l2 / l1) ** 3, "The power goes as ω⁴, not ω³.", "功率按 ω⁴ 变化，不是 ω³。"),
        ],
        reason: t(
          `$$\\frac{P_{${l1}}}{P_{${l2}}} = \\left(\\frac{${l2}}{${l1}}\\right)^{4} = (${sh(l2 / l1, 4)})^{4} = ${sh(value)}.$$`,
          `$$\\frac{P_{${l1}}}{P_{${l2}}} = \\left(\\frac{${l2}}{${l1}}\\right)^{4} = (${sh(l2 / l1, 4)})^{4} = ${sh(value)}。$$`,
        ),
        check: t(
          `The two wavelengths differ by a factor $${sh(l2 / l1)}$; raising it to the fourth power gives the larger ratio $${sh(value)}$, and the shorter wavelength wins. ✓`,
          `两波长相差 $${sh(l2 / l1)}$ 倍，四次方后得到更大的比值 $${sh(value)}$，较短的波长散射更强。✓`,
        ),
      };
    },
  ),
  figures: [rayleighFigure],
};

/** scatteringOfRadiationByCharges teaches Thomson scattering by free charges and Rayleigh scattering by molecules. */
export const scatteringOfRadiationByCharges: TopicDef = {
  id: "scattering-of-radiation-by-charges",
  title: t("Scattering of Radiation by Charges", "电荷对辐射的散射"),
  summary: t(
    "Use the Thomson cross section σ_T = (8π/3)r_e² to find the mean free path of light among free electrons and the cross section of heavier particles, and the ω⁴ law of Rayleigh scattering to compare two colours.",
    "用汤姆孙截面 σ_T = (8π/3)r_e² 求光在自由电子中的平均自由程和较重粒子的截面，并用瑞利散射的 ω⁴ 定律比较两种颜色。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electric-dipole-radiation"],
  encompasses: [],
  intro: t(
    `Radiation is made by accelerated charges, and a wave passing a charge accelerates it. So every charge in the path of a wave sends out a little wave of its own, in all directions.

From Larmor's formula follow two laws: free electrons scatter all frequencies alike, which sets how light finds its way out of a star, and charges bound in molecules scatter high frequencies far more, which colours the sky.

In this lesson you find the mean free path of light in a plasma, the cross section of heavier particles, and the ratio of scattering at two colours.`,
    `辐射来自加速的电荷，而经过电荷的波会使它加速。所以波路径上的每个电荷都会向四面八方发出自己的一点小波。

由拉莫尔公式得出两条规律：自由电子对一切频率的散射都一样，这决定了光如何从恒星中走出来；分子中的束缚电荷对高频的散射强得多，这给天空着了色。

这节课求等离子体中光的平均自由程、较重粒子的截面，以及两种颜色的散射之比。`,
  ),
  knowledgePoints: [freePathKP, particleKP, rayleighKP],
};

// The field of a uniformly moving charge

const movingIntro = t(
  `A charge $q$ moving at constant velocity $v = \\beta c$ has an electric field that still points straight out from its **present** position, but is no longer the same in all directions. At distance $r$ and angle $\\theta$ from the line of motion,

$$E = \\frac{kq}{r^{2}}\\,\\frac{1 - \\beta^{2}}{(1 - \\beta^{2}\\sin^{2}\\theta)^{3/2}}.$$

The field is squashed into a pancake: weaker ahead and behind, stronger to the sides. It follows from the Coulomb field in the charge's own frame by a Lorentz transformation.`,
  `以恒定速度 $v = \\beta c$ 运动的电荷 $q$，电场仍从它的**当前**位置沿直线向外，但不再各向相同。在距离 $r$、与运动方向成 $\\theta$ 角处，

$$E = \\frac{kq}{r^{2}}\\,\\frac{1 - \\beta^{2}}{(1 - \\beta^{2}\\sin^{2}\\theta)^{3/2}}。$$

场被压成薄饼状：前方和后方变弱，两侧变强。它由电荷自身参考系中的库仑场经洛伦兹变换得到。`,
);

/** movingCases are a charge in nC, a distance in cm and the speed as a fraction of c. */
const movingCases: readonly (readonly [number, number, number])[] = [
  [10, 3, 0.6],
  [5, 2, 0.8],
  [20, 5, 0.9],
  [1, 1, 0.5],
  [8, 4, 0.95],
  [15, 6, 0.7],
  [2, 1.5, 0.99],
  [30, 10, 0.3],
  [12, 3, 0.85],
  [4, 2, 0.75],
  [25, 8, 0.6],
  [6, 2.5, 0.98],
];

/** gammaOf is the Lorentz factor of a speed given as a fraction of c. */
const gammaOf = (b: number): number => 1 / Math.sqrt(1 - b * b);

const besideMovingKP = quantityKP(
  "field-beside-a-moving-charge",
  t("The field beside a moving charge", "运动电荷侧旁的场"),
  both(
    movingIntro,
    `At $\\theta = 90^{\\circ}$, beside the charge, $\\sin^{2}\\theta = 1$ and

$$E_{\\perp} = \\frac{kq}{r^{2}}\\,\\frac{1 - \\beta^{2}}{(1 - \\beta^{2})^{3/2}} = \\gamma\\frac{kq}{r^{2}}.$$

The field to the side is stronger by $\\gamma$. In the charge's frame it is $\\frac{kq}{r^{2}}$, and a transverse electric field is multiplied by $\\gamma$ on transforming to the frame where the charge moves.

> **Watch out.** Sideways the field grows by $\\gamma$, not $\\gamma^{2}$; it is ahead that it shrinks by $\\gamma^{2}$.`,
    `在 $\\theta = 90^{\\circ}$，即电荷侧旁，$\\sin^{2}\\theta = 1$，

$$E_{\\perp} = \\frac{kq}{r^{2}}\\,\\frac{1 - \\beta^{2}}{(1 - \\beta^{2})^{3/2}} = \\gamma\\frac{kq}{r^{2}}。$$

侧旁的场增强为 $\\gamma$ 倍。在电荷自身的参考系中它是 $\\frac{kq}{r^{2}}$，变换到电荷运动的参考系时，横向电场乘以 $\\gamma$。

> **注意。** 侧旁的场增大 $\\gamma$ 倍，不是 $\\gamma^{2}$；在前方才是减小 $\\gamma^{2}$ 倍。`,
  ),
  movingCases,
  ([q, rCm, b]) => {
    const g = gammaOf(b);
    const e0 = (K * q * 1e-9) / (rCm / 100) ** 2 / 1e3;
    const value = g * e0;
    return {
      prompt: t(
        `A charge of $${q}\\ \\mathrm{nC}$ moves at $${b}c$. How strong is its electric field at a point $${rCm}\\ \\mathrm{cm}$ from its present position, at right angles to its motion? (${kTex}.)`,
        `$${q}\\ \\mathrm{nC}$ 的电荷以 $${b}c$ 运动。在与它当前位置相距 $${rCm}\\ \\mathrm{cm}$、与运动方向垂直的点，电场多强？（${kTex}。）`,
      ),
      answer: value,
      unit: "kV/m",
      mistakes: [
        miss(
          e0,
          "The field of a moving charge is not Coulomb's: to the side it is γ times stronger.",
          "运动电荷的场不是库仑场：侧旁增强为 γ 倍。",
        ),
        miss(e0 / g, "To the side the field grows by γ; it is ahead that it is weakened.", "侧旁的场增大 γ 倍；在前方它才减弱。"),
        miss(
          g * g * e0,
          "Sideways the factor is (1 − β²)/(1 − β²)^(3/2) = γ, not γ².",
          "侧旁的因子是 (1 − β²)/(1 − β²)^(3/2) = γ，不是 γ²。",
        ),
      ],
      reason: t(
        `$\\gamma = \\frac{1}{\\sqrt{1 - ${b}^{2}}} = ${sh(g)}$ and $\\frac{kq}{r^{2}} = ${sh(e0)}\\ \\mathrm{kV/m}$, so

$$E_{\\perp} = \\gamma\\frac{kq}{r^{2}} = ${qv(value, "kV/m")}.$$`,
        `$\\gamma = \\frac{1}{\\sqrt{1 - ${b}^{2}}} = ${sh(g)}$，$\\frac{kq}{r^{2}} = ${sh(e0)}\\ \\mathrm{kV/m}$，所以

$$E_{\\perp} = \\gamma\\frac{kq}{r^{2}} = ${qv(value, "kV/m")}。$$`,
      ),
      check: t(
        `As $\\beta \\to 0$, $\\gamma \\to 1$ and the field returns to Coulomb's $${sh(e0)}\\ \\mathrm{kV/m}$; at $${b}c$ it is $${sh(g)}$ times that. ✓`,
        `$\\beta \\to 0$ 时 $\\gamma \\to 1$，场回到库仑场 $${sh(e0)}\\ \\mathrm{kV/m}$；在 $${b}c$ 时是它的 $${sh(g)}$ 倍。✓`,
      ),
    };
  },
);

const aheadMovingKP = quantityKP(
  "field-ahead-of-a-moving-charge",
  t("The field ahead of a moving charge", "运动电荷前方的场"),
  both(
    movingIntro,
    `At $\\theta = 0$, straight ahead or behind, $\\sin\\theta = 0$ and

$$E_{\\parallel} = (1 - \\beta^{2})\\frac{kq}{r^{2}} = \\frac{1}{\\gamma^{2}}\\frac{kq}{r^{2}}.$$

The ratio of the field to the side to the field ahead, at the same distance, is $\\gamma^{3}$.

> **Watch out.** The distance is from where the charge **is now**, not from where it was when a signal left it. The factor ahead is $\\frac{1}{\\gamma^{2}}$, not $\\frac{1}{\\gamma}$.`,
    `在 $\\theta = 0$，即正前方或正后方，$\\sin\\theta = 0$，

$$E_{\\parallel} = (1 - \\beta^{2})\\frac{kq}{r^{2}} = \\frac{1}{\\gamma^{2}}\\frac{kq}{r^{2}}。$$

同一距离处侧旁的场与前方的场之比为 $\\gamma^{3}$。

> **注意。** 距离从电荷**现在**所在的位置算起，而不是从发出信号时的位置。前方的因子是 $\\frac{1}{\\gamma^{2}}$，不是 $\\frac{1}{\\gamma}$。`,
  ),
  movingCases,
  ([q, rCm, b]) => {
    const g = gammaOf(b);
    const e0 = (K * q * 1e-9) / (rCm / 100) ** 2 / 1e3;
    const value = e0 / (g * g);
    return {
      prompt: t(
        `A charge of $${q}\\ \\mathrm{nC}$ moves at $${b}c$. How strong is its electric field at a point $${rCm}\\ \\mathrm{cm}$ directly ahead of its present position? (${kTex}.)`,
        `$${q}\\ \\mathrm{nC}$ 的电荷以 $${b}c$ 运动。在它当前位置正前方 $${rCm}\\ \\mathrm{cm}$ 处，电场多强？（${kTex}。）`,
      ),
      answer: value,
      unit: "kV/m",
      mistakes: [
        miss(e0, "Ahead of a moving charge the field is weaker than Coulomb's by 1 − β².", "运动电荷前方的场比库仑场弱，乘以 1 − β²。"),
        miss(e0 / g, "Ahead the factor is 1 − β² = 1/γ², not 1/γ.", "前方的因子是 1 − β² = 1/γ²，不是 1/γ。"),
        miss(g * e0, "γkq/r² is the field to the side; ahead it is weakened.", "γkq/r² 是侧旁的场；前方的场被削弱。"),
      ],
      reason: t(
        `$1 - \\beta^{2} = 1 - ${b}^{2} = ${sh(1 - b * b)}$ and $\\frac{kq}{r^{2}} = ${sh(e0)}\\ \\mathrm{kV/m}$, so

$$E_{\\parallel} = (1 - \\beta^{2})\\frac{kq}{r^{2}} = ${qv(value, "kV/m")}.$$`,
        `$1 - \\beta^{2} = 1 - ${b}^{2} = ${sh(1 - b * b)}$，$\\frac{kq}{r^{2}} = ${sh(e0)}\\ \\mathrm{kV/m}$，所以

$$E_{\\parallel} = (1 - \\beta^{2})\\frac{kq}{r^{2}} = ${qv(value, "kV/m")}。$$`,
      ),
      check: t(
        `At the same distance to the side the field is $\\gamma\\frac{kq}{r^{2}} = ${sh(g * e0)}\\ \\mathrm{kV/m}$, and the field ahead is smaller by a factor $\\gamma^{3} = ${sh(g ** 3)}$. ✓`,
        `同一距离的侧旁，场为 $\\gamma\\frac{kq}{r^{2}} = ${sh(g * e0)}\\ \\mathrm{kV/m}$，前方的场小了 $\\gamma^{3} = ${sh(g ** 3)}$ 倍。✓`,
      ),
    };
  },
);

/** slantCases are a charge in nC, a distance in cm, the speed as a fraction of c and the angle from the line of motion in degrees. */
const slantCases: readonly (readonly [number, number, number, number])[] = [
  [10, 3, 0.6, 30],
  [5, 2, 0.8, 60],
  [20, 5, 0.9, 45],
  [1, 1, 0.5, 70],
  [8, 4, 0.95, 80],
  [15, 6, 0.7, 20],
  [2, 1.5, 0.99, 85],
  [30, 10, 0.3, 50],
  [12, 3, 0.85, 40],
  [4, 2, 0.75, 120],
  [25, 8, 0.6, 150],
  [6, 2.5, 0.98, 75],
];

const slantKP = quantityKP(
  "field-at-an-angle-from-a-moving-charge",
  t("The field at an angle from a moving charge", "运动电荷斜方向上的场"),
  both(
    movingIntro,
    `In any other direction use the full formula. Compute $1 - \\beta^{2}$ and $1 - \\beta^{2}\\sin^{2}\\theta$ separately, then raise the second to the power $\\frac{3}{2}$.

The field passes from weaker than Coulomb's to stronger at the angle where $(1 - \\beta^{2}\\sin^{2}\\theta)^{3/2} = 1 - \\beta^{2}$. At high speeds almost all of the field is crowded into a thin disc across the motion.

> **Watch out.** $\\theta$ is measured from the line of motion, so the $\\sin^{2}\\theta$ is in the denominator. The field at $\\theta$ and at $180^{\\circ} - \\theta$ is the same.`,
    `其他方向用完整的公式。分别算出 $1 - \\beta^{2}$ 和 $1 - \\beta^{2}\\sin^{2}\\theta$，再把后者取 $\\frac{3}{2}$ 次方。

在 $(1 - \\beta^{2}\\sin^{2}\\theta)^{3/2} = 1 - \\beta^{2}$ 的角度处，场从弱于库仑场变为强于库仑场。速度很高时，几乎所有的场都挤在垂直于运动方向的薄盘里。

> **注意。** $\\theta$ 从运动方向量起，所以分母中是 $\\sin^{2}\\theta$。$\\theta$ 与 $180^{\\circ} - \\theta$ 处的场相同。`,
  ),
  slantCases,
  ([q, rCm, b, th]) => {
    const e0 = (K * q * 1e-9) / (rCm / 100) ** 2 / 1e3;
    const s2 = Math.sin(th * DEG) ** 2;
    const c2 = 1 - s2;
    const factor = (1 - b * b) / (1 - b * b * s2) ** 1.5;
    const value = e0 * factor;
    return {
      prompt: t(
        `A charge of $${q}\\ \\mathrm{nC}$ moves at $${b}c$. How strong is its electric field at a point $${rCm}\\ \\mathrm{cm}$ from its present position, on a line at $${th}^{\\circ}$ to its velocity? (${kTex}.)`,
        `$${q}\\ \\mathrm{nC}$ 的电荷以 $${b}c$ 运动。在与它当前位置相距 $${rCm}\\ \\mathrm{cm}$、与速度方向成 $${th}^{\\circ}$ 的直线上的点，电场多强？（${kTex}。）`,
      ),
      answer: value,
      unit: "kV/m",
      mistakes: [
        miss(
          e0 * ((1 - b * b) / (1 - b * b * c2) ** 1.5),
          "θ is measured from the velocity, so the denominator has sin²θ.",
          "θ 从速度方向量起，分母中是 sin²θ。",
        ),
        miss(e0 / (1 - b * b * s2) ** 1.5, "Keep the factor 1 − β² in the numerator.", "分子中的因子 1 − β² 要保留。"),
        miss(e0 * ((1 - b * b) / Math.sqrt(1 - b * b * s2)), "The denominator is raised to the power 3/2.", "分母要取 3/2 次方。"),
        miss(e0, "A moving charge's field depends on direction.", "运动电荷的场与方向有关。"),
      ],
      reason: t(
        `$\\frac{kq}{r^{2}} = ${sh(e0)}\\ \\mathrm{kV/m}$, $1 - \\beta^{2} = ${sh(1 - b * b)}$ and $1 - \\beta^{2}\\sin^{2}${th}^{\\circ} = ${sh(1 - b * b * s2)}$, so

$$E = ${sh(e0)} \\times \\frac{${sh(1 - b * b)}}{(${sh(1 - b * b * s2)})^{3/2}} = ${qv(value, "kV/m")}.$$`,
        `$\\frac{kq}{r^{2}} = ${sh(e0)}\\ \\mathrm{kV/m}$，$1 - \\beta^{2} = ${sh(1 - b * b)}$，$1 - \\beta^{2}\\sin^{2}${th}^{\\circ} = ${sh(1 - b * b * s2)}$，所以

$$E = ${sh(e0)} \\times \\frac{${sh(1 - b * b)}}{(${sh(1 - b * b * s2)})^{3/2}} = ${qv(value, "kV/m")}。$$`,
      ),
      check: t(
        `The factor $${sh(factor)}$ lies between the value ahead, $1 - \\beta^{2} = ${sh(1 - b * b)}$, and the value to the side, $\\gamma = ${sh(gammaOf(b))}$. ✓`,
        `因子 $${sh(factor)}$ 介于前方的值 $1 - \\beta^{2} = ${sh(1 - b * b)}$ 与侧旁的值 $\\gamma = ${sh(gammaOf(b))}$ 之间。✓`,
      ),
    };
  },
);

/** fieldOfAUniformlyMovingCharge teaches how the electric field of a charge in uniform motion is flattened across its motion. */
export const fieldOfAUniformlyMovingCharge: TopicDef = {
  id: "field-of-a-uniformly-moving-charge",
  title: t("The Field of a Uniformly Moving Charge", "匀速运动电荷的场"),
  summary: t(
    "Find the electric field of a charge in uniform motion beside it, γkq/r², ahead of it, kq/(γ²r²), and in any direction from its present position.",
    "求匀速运动电荷侧旁的电场 γkq/r²、前方的电场 kq/(γ²r²)，以及从它当前位置出发任一方向上的电场。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["relativistic-transformation-of-fields"],
  encompasses: [],
  intro: t(
    `Coulomb's law describes a charge at rest. Set the charge moving steadily and its field still points away from where it is now, but it is no longer the same in every direction.

The faster the charge, the more its field is pressed into a disc at right angles to its motion: strong to the side, weak ahead and behind. A fast proton passing an atom delivers its electric kick in a brief, intense pulse for this reason.

In this lesson you find the field of a moving charge beside it, ahead of it, and at any angle.`,
    `库仑定律描述的是静止的电荷。让电荷匀速运动，它的场仍从当前位置向外，但各个方向不再相同。

电荷越快，场就越被压进垂直于运动方向的圆盘里：侧旁强，前后弱。正因如此，快速掠过原子的质子给出的电冲击是一个短暂而强烈的脉冲。

这节课求运动电荷侧旁、前方以及任意角度上的场。`,
  ),
  knowledgePoints: [besideMovingKP, aheadMovingKP, slantKP],
};

// Relativistic particles in magnetic fields

const relCircleIntro = t(
  `The magnetic force $q\\vec v \\times \\vec B$ does no work, so it changes the direction of a particle's momentum but not its speed or energy. With relativistic momentum $p = \\gamma mv$ the circle's radius is still

$$r = \\frac{p}{|q|B},$$

but $p$ must be found relativistically, from $(pc)^{2} = K^{2} + 2Kmc^{2}$, where $K$ is the kinetic energy. The angular frequency of the circling, $\\omega = \\frac{|q|B}{\\gamma m}$, falls as the energy rises.`,
  `磁力 $q\\vec v \\times \\vec B$ 不做功，只改变粒子动量的方向，不改变速率和能量。用相对论动量 $p = \\gamma mv$，圆周半径仍为

$$r = \\frac{p}{|q|B}，$$

但 $p$ 要按相对论求，由 $(pc)^{2} = K^{2} + 2Kmc^{2}$ 得出，$K$ 是动能。绕圈的角频率 $\\omega = \\frac{|q|B}{\\gamma m}$ 随能量升高而降低。`,
);

/** Particle is an electron or a proton. */
type Particle = "electron" | "proton";

/** restEnergy is a particle's rest energy in MeV. */
const restEnergy: Record<Particle, number> = { electron: 0.511, proton: 938.3 };
/** restMass is a particle's mass in kg. */
const restMass: Record<Particle, number> = { electron: M_E, proton: M_P };
/** particleName names a particle in English and Chinese. */
const particleName: Record<Particle, readonly [string, string]> = { electron: ["An electron", "电子"], proton: ["A proton", "质子"] };

/** radiusCases are a particle, its kinetic energy in MeV and the field in T. */
const radiusCases: readonly (readonly [Particle, number, number])[] = [
  ["electron", 1, 0.1],
  ["electron", 2, 0.5],
  ["electron", 0.5, 0.05],
  ["electron", 5, 1],
  ["electron", 10, 0.3],
  ["electron", 0.2, 0.02],
  ["proton", 100, 1],
  ["proton", 500, 2],
  ["proton", 1000, 1.5],
  ["proton", 50, 0.5],
  ["proton", 200, 0.8],
  ["proton", 2000, 3],
];

const radiusKP = quantityKP(
  "radius-of-a-relativistic-particle",
  t("The radius of a relativistic particle's circle", "相对论性粒子的圆周半径"),
  both(
    relCircleIntro,
    `Find $pc$ in MeV from the kinetic energy, then

$$r = \\frac{p}{eB} = \\frac{pc}{ecB}, \\qquad r\\,[\\mathrm{m}] = \\frac{pc\\,[\\mathrm{MeV}]}{300\\,B\\,[\\mathrm{T}]}$$

with $c = 3 \\times 10^{8}\\ \\mathrm{m/s}$, since $1\\ \\mathrm{MeV} = 10^{6}e$ joules.

> **Watch out.** The classical $p = \\sqrt{2mK}$ is too small once $K$ is comparable with $mc^{2}$; $pc = K$ is right only when $K \\gg mc^{2}$; and $pc$ is not the total energy $K + mc^{2}$.`,
    `由动能求出以 MeV 计的 $pc$，然后

$$r = \\frac{p}{eB} = \\frac{pc}{ecB}, \\qquad r\\,[\\mathrm{m}] = \\frac{pc\\,[\\mathrm{MeV}]}{300\\,B\\,[\\mathrm{T}]}$$

取 $c = 3 \\times 10^{8}\\ \\mathrm{m/s}$，因为 $1\\ \\mathrm{MeV} = 10^{6}e$ 焦耳。

> **注意。** $K$ 与 $mc^{2}$ 相当时，经典的 $p = \\sqrt{2mK}$ 偏小；只有 $K \\gg mc^{2}$ 时 $pc = K$ 才对；$pc$ 也不是总能量 $K + mc^{2}$。`,
  ),
  radiusCases,
  ([who, k, b]) => {
    const m = restEnergy[who];
    const pc = Math.sqrt(k * k + 2 * k * m);
    const rOf = (x: number): number => ((x * 1e6) / (C * b)) * 100;
    const value = rOf(pc);
    return {
      prompt: t(
        `${particleName[who][0]} (rest energy $${m}\\ \\mathrm{MeV}$) with a kinetic energy of $${k}\\ \\mathrm{MeV}$ moves at right angles to a magnetic field of $${b}\\ \\mathrm{T}$. What is the radius of its circle, in cm? ($c = 3 \\times 10^{8}\\ \\mathrm{m/s}$.)`,
        `动能为 $${k}\\ \\mathrm{MeV}$ 的${particleName[who][1]}（静能 $${m}\\ \\mathrm{MeV}$）垂直于 $${b}\\ \\mathrm{T}$ 的磁场运动。它的圆周半径是多少 cm？（$c = 3 \\times 10^{8}\\ \\mathrm{m/s}$。）`,
      ),
      answer: value,
      unit: "cm",
      mistakes: [
        miss(
          rOf(Math.sqrt(2 * k * m)),
          "p = √(2mK) is the classical momentum; use (pc)² = K² + 2Kmc².",
          "p = √(2mK) 是经典动量；要用 (pc)² = K² + 2Kmc²。",
        ),
        miss(rOf(k), "pc = K only when K ≫ mc².", "只有 K ≫ mc² 时 pc = K。"),
        miss(rOf(k + m), "K + mc² is the total energy E; pc = √(E² − (mc²)²).", "K + mc² 是总能量 E；pc = √(E² − (mc²)²)。"),
      ],
      reason: t(
        `$$pc = \\sqrt{K^{2} + 2Kmc^{2}} = \\sqrt{${k}^{2} + 2 \\times ${k} \\times ${m}} = ${sh(pc)}\\ \\mathrm{MeV},$$

$$r = \\frac{${sh(pc)} \\times 10^{6}}{3 \\times 10^{8} \\times ${b}} = ${sh(value / 100)}\\ \\mathrm{m} = ${qv(value, "cm")}.$$`,
        `$$pc = \\sqrt{K^{2} + 2Kmc^{2}} = \\sqrt{${k}^{2} + 2 \\times ${k} \\times ${m}} = ${sh(pc)}\\ \\mathrm{MeV}，$$

$$r = \\frac{${sh(pc)} \\times 10^{6}}{3 \\times 10^{8} \\times ${b}} = ${sh(value / 100)}\\ \\mathrm{m} = ${qv(value, "cm")}。$$`,
      ),
      check: t(
        `$E = K + mc^{2} = ${sh(k + m)}\\ \\mathrm{MeV}$, and $\\sqrt{E^{2} - (mc^{2})^{2}} = ${sh(Math.sqrt((k + m) ** 2 - m * m))}\\ \\mathrm{MeV} = pc$. ✓`,
        `$E = K + mc^{2} = ${sh(k + m)}\\ \\mathrm{MeV}$，$\\sqrt{E^{2} - (mc^{2})^{2}} = ${sh(Math.sqrt((k + m) ** 2 - m * m))}\\ \\mathrm{MeV} = pc$。✓`,
      ),
    };
  },
);

const freqKP = quantityKP(
  "cyclotron-frequency-of-a-relativistic-particle",
  t("The cyclotron frequency of a relativistic particle", "相对论性粒子的回旋频率"),
  both(
    relCircleIntro,
    `The time round the circle is $\\frac{2\\pi r}{v} = \\frac{2\\pi\\gamma m}{|q|B}$, so the frequency is

$$f = \\frac{|q|B}{2\\pi\\gamma m}, \\qquad \\gamma = 1 + \\frac{K}{mc^{2}}.$$

At low energy it is the classical cyclotron frequency; as the energy rises it falls by $\\gamma$. A fixed-frequency cyclotron therefore falls out of step, which is why synchrocyclotrons sweep their frequency down.

> **Watch out.** $\\gamma$ divides the frequency. And $\\frac{|q|B}{\\gamma m}$ is the angular frequency $\\omega$; divide by $2\\pi$ for $f$.`,
    `绕一圈的时间为 $\\frac{2\\pi r}{v} = \\frac{2\\pi\\gamma m}{|q|B}$，所以频率为

$$f = \\frac{|q|B}{2\\pi\\gamma m}, \\qquad \\gamma = 1 + \\frac{K}{mc^{2}}。$$

低能时它就是经典回旋频率；能量升高时它减小为 $\\frac{1}{\\gamma}$。固定频率的回旋加速器因此会失步，所以同步回旋加速器要把频率逐渐调低。

> **注意。** $\\gamma$ 除频率。$\\frac{|q|B}{\\gamma m}$ 是角频率 $\\omega$，再除以 $2\\pi$ 才是 $f$。`,
  ),
  radiusCases,
  ([who, k, b]) => {
    const m = restEnergy[who];
    const g = 1 + k / m;
    const unitScale = who === "electron" ? 1e9 : 1e6;
    const unit = who === "electron" ? "GHz" : "MHz";
    const f0 = (E_CHARGE * b) / (2 * Math.PI * restMass[who]) / unitScale;
    const value = f0 / g;
    return {
      prompt: t(
        `${particleName[who][0]} (rest energy $${m}\\ \\mathrm{MeV}$, mass $${sh(restMass[who])}\\ \\mathrm{kg}$) with a kinetic energy of $${k}\\ \\mathrm{MeV}$ circles in a magnetic field of $${b}\\ \\mathrm{T}$. What is its frequency of revolution, in ${unit}? ($e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$.)`,
        `动能为 $${k}\\ \\mathrm{MeV}$ 的${particleName[who][1]}（静能 $${m}\\ \\mathrm{MeV}$，质量 $${sh(restMass[who])}\\ \\mathrm{kg}$）在 $${b}\\ \\mathrm{T}$ 的磁场中绕圈。它的回转频率是多少 ${unit}？（$e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$。）`,
      ),
      answer: value,
      unit,
      mistakes: [
        miss(f0, "The relativistic mass γm sets the period: divide by γ.", "决定周期的是 γm：要除以 γ。"),
        miss((f0 * 2 * Math.PI) / g, "|q|B/(γm) is ω; divide by 2π for the frequency.", "|q|B/(γm) 是 ω，除以 2π 才是频率。"),
        miss(f0 * g, "Heavier with energy, the particle goes round more slowly: divide by γ.", "能量越高粒子越“重”，转得越慢：要除以 γ。"),
      ],
      reason: t(
        `$\\gamma = 1 + \\frac{${k}}{${m}} = ${sh(g)}$ and $\\frac{eB}{2\\pi m} = ${qv(f0, unit)}$, so

$$f = \\frac{eB}{2\\pi\\gamma m} = \\frac{${sh(f0)}}{${sh(g)}} = ${qv(value, unit)}.$$`,
        `$\\gamma = 1 + \\frac{${k}}{${m}} = ${sh(g)}$，$\\frac{eB}{2\\pi m} = ${qv(f0, unit)}$，所以

$$f = \\frac{eB}{2\\pi\\gamma m} = \\frac{${sh(f0)}}{${sh(g)}} = ${qv(value, unit)}。$$`,
      ),
      check: t(
        `From the speed: $\\beta = \\sqrt{1 - 1/\\gamma^{2}} = ${sh(Math.sqrt(1 - 1 / (g * g)))}$ and $r = \\frac{pc}{300B}$, so $\\frac{v}{2\\pi r} = ${sh((Math.sqrt(1 - 1 / (g * g)) * C) / (2 * Math.PI * ((Math.sqrt(k * k + 2 * k * m) * 1e6) / (C * b))) / unitScale)}\\ \\mathrm{${unit}}$. ✓`,
        `由速率验算：$\\beta = \\sqrt{1 - 1/\\gamma^{2}} = ${sh(Math.sqrt(1 - 1 / (g * g)))}$，$r = \\frac{pc}{300B}$，所以 $\\frac{v}{2\\pi r} = ${sh((Math.sqrt(1 - 1 / (g * g)) * C) / (2 * Math.PI * ((Math.sqrt(k * k + 2 * k * m) * 1e6) / (C * b))) / unitScale)}\\ \\mathrm{${unit}}$。✓`,
      ),
    };
  },
);

/** rigidityCases are a beam's names in English and Chinese, its momentum in GeV/c and its charge number. */
const rigidityCases: readonly (readonly [string, string, number, number])[] = [
  ["protons", "质子", 1, 1],
  ["protons", "质子", 10, 1],
  ["protons", "质子", 450, 1],
  ["protons", "质子", 6500, 1],
  ["fully stripped carbon ions", "全剥离的碳离子", 100, 6],
  ["alpha particles", "α 粒子", 3, 2],
  ["muons", "μ 子", 20, 1],
  ["fully stripped oxygen ions", "全剥离的氧离子", 50, 8],
  ["electrons", "电子", 0.5, 1],
  ["fully stripped lead ions", "全剥离的铅离子", 500, 82],
  ["alpha particles", "α 粒子", 30, 2],
  ["electrons", "电子", 6, 1],
];

const rigidityKP = quantityKP(
  "magnetic-rigidity-of-a-beam",
  t("The magnetic rigidity of a beam", "束流的磁刚度"),
  both(
    relCircleIntro,
    `Accelerator physicists describe how hard a beam is to bend by its **magnetic rigidity**, the product of field and radius it needs:

$$B\\rho = \\frac{p}{Ze}.$$

With $p$ in GeV/$c$, $p = \\frac{p\\,[\\mathrm{GeV}] \\times 10^{9}e}{c}$, so

$$B\\rho\\,[\\mathrm{T \\cdot m}] = \\frac{10^{9}}{c}\\frac{p\\,[\\mathrm{GeV}/c]}{Z} = 3.33\\,\\frac{p\\,[\\mathrm{GeV}/c]}{Z}.$$

> **Watch out.** Divide by the charge number $Z$: an ion with more charge is easier to bend at the same momentum. The factor is $3.33$, not $0.3$; $0.3$ goes the other way, $p = 0.3ZB\\rho$.`,
    `加速器物理学家用**磁刚度**描述束流有多难偏转，即所需的磁场与半径之积：

$$B\\rho = \\frac{p}{Ze}。$$

$p$ 以 GeV/$c$ 为单位时，$p = \\frac{p\\,[\\mathrm{GeV}] \\times 10^{9}e}{c}$，所以

$$B\\rho\\,[\\mathrm{T \\cdot m}] = \\frac{10^{9}}{c}\\frac{p\\,[\\mathrm{GeV}/c]}{Z} = 3.33\\,\\frac{p\\,[\\mathrm{GeV}/c]}{Z}。$$

> **注意。** 要除以电荷数 $Z$：同样的动量，电荷多的离子更容易偏转。因子是 $3.33$ 而不是 $0.3$；$0.3$ 用于反过来的式子 $p = 0.3ZB\\rho$。`,
  ),
  rigidityCases,
  ([en, zh, p, z]) => {
    const value = (p * 1e9) / C / z;
    return {
      prompt: t(
        `A beam of ${en}, each of charge $${z}e$, has a momentum of $${p}\\ \\mathrm{GeV}/c$ per particle. What is its magnetic rigidity $B\\rho$? ($c = 3 \\times 10^{8}\\ \\mathrm{m/s}$.)`,
        `一束${zh}，每个粒子带电 $${z}e$，动量为每粒子 $${p}\\ \\mathrm{GeV}/c$。它的磁刚度 $B\\rho$ 是多少？（$c = 3 \\times 10^{8}\\ \\mathrm{m/s}$。）`,
      ),
      answer: value,
      unit: "T·m",
      mistakes: [
        miss((p * 1e9) / C, "Divide by the charge number Z: Bρ = p/(Ze).", "要除以电荷数 Z：Bρ = p/(Ze)。"),
        miss((p * 1e9 * z) / C, "More charge makes a beam easier to bend: divide by Z.", "电荷越多越容易偏转：要除以 Z。"),
        miss((0.3 * p) / z, "The conversion is Bρ = 3.33 p/Z; 0.3 belongs to p = 0.3ZBρ.", "换算是 Bρ = 3.33 p/Z；0.3 属于 p = 0.3ZBρ。"),
        miss((p * 1e6) / C / z, "1 GeV is 10⁹ eV, not 10⁶ eV.", "1 GeV 是 10⁹ eV，不是 10⁶ eV。"),
      ],
      reason: t(
        `$$B\\rho = \\frac{10^{9}}{3 \\times 10^{8}} \\times \\frac{${p}}{${z}} = ${qv(value, "T·m")}.$$`,
        `$$B\\rho = \\frac{10^{9}}{3 \\times 10^{8}} \\times \\frac{${p}}{${z}} = ${qv(value, "T·m")}。$$`,
      ),
      check: t(
        `In SI units $p = \\frac{${p} \\times 10^{9} \\times 1.6 \\times 10^{-19}}{3 \\times 10^{8}} = ${sh((p * 1e9 * E_CHARGE) / C)}\\ \\mathrm{kg \\cdot m/s}$, and $\\frac{p}{Ze} = ${sh((p * 1e9 * E_CHARGE) / C / (z * E_CHARGE))}\\ \\mathrm{T \\cdot m}$. ✓`,
        `用国际单位：$p = \\frac{${p} \\times 10^{9} \\times 1.6 \\times 10^{-19}}{3 \\times 10^{8}} = ${sh((p * 1e9 * E_CHARGE) / C)}\\ \\mathrm{kg \\cdot m/s}$，$\\frac{p}{Ze} = ${sh((p * 1e9 * E_CHARGE) / C / (z * E_CHARGE))}\\ \\mathrm{T \\cdot m}$。✓`,
      ),
    };
  },
);

/** relativisticParticlesInMagneticFields teaches the circular motion of fast charged particles in a magnetic field. */
export const relativisticParticlesInMagneticFields: TopicDef = {
  id: "relativistic-particles-in-magnetic-fields",
  title: t("Relativistic Particles in Magnetic Fields", "磁场中的相对论性粒子"),
  summary: t(
    "Find the radius r = p/(qB) of a fast particle's circle with relativistic momentum, its revolution frequency qB/(2πγm), and the magnetic rigidity Bρ = p/(Ze) of a beam.",
    "用相对论动量求快速粒子的圆周半径 r = p/(qB)、回转频率 qB/(2πγm)，以及束流的磁刚度 Bρ = p/(Ze)。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["relativistic-momentum-and-energy", "lorentz-force"],
  encompasses: [],
  intro: t(
    `Particle accelerators, bubble chambers and cosmic rays all bend charged particles in magnetic fields at speeds close to light. The rule $r = \\frac{p}{qB}$ still holds, but only with the relativistic momentum.

Its consequences shape the machines: the frequency of revolution falls as particles gain energy, and the size of a ring is set by the momentum it must bend and the strongest field its magnets can make.

In this lesson you find the radius and the frequency of a fast particle's circle, and the magnetic rigidity of a beam.`,
    `粒子加速器、气泡室和宇宙线，都在磁场中让接近光速的带电粒子偏转。规则 $r = \\frac{p}{qB}$ 仍然成立，但必须用相对论动量。

它的推论决定了机器的样子：粒子获得能量后回转频率下降；环的大小由它要偏转的动量和磁铁所能产生的最强磁场决定。

这节课求快速粒子圆周的半径和频率，以及束流的磁刚度。`,
  ),
  knowledgePoints: [radiusKP, freqKP, rigidityKP],
};

// Drift in crossed electric and magnetic fields

const driftIntro = t(
  `In crossed fields, $\\vec E$ perpendicular to $\\vec B$, a charged particle does not run off along $\\vec E$. It drifts sideways, perpendicular to both, at

$$v_d = \\frac{E}{B}, \\qquad \\vec v_d = \\frac{\\vec E \\times \\vec B}{B^{2}},$$

whatever its charge or mass. In the frame moving at $\\vec v_d$ the electric field vanishes, and the particle simply circles in the remaining magnetic field; seen from the lab its path is a cycloid. Such a frame exists only when $E < cB$.`,
  `在正交场中，即 $\\vec E$ 垂直于 $\\vec B$，带电粒子不会沿 $\\vec E$ 跑掉，而是沿垂直于二者的方向侧向漂移，速度为

$$v_d = \\frac{E}{B}, \\qquad \\vec v_d = \\frac{\\vec E \\times \\vec B}{B^{2}}，$$

与电荷和质量都无关。在以 $\\vec v_d$ 运动的参考系中电场消失，粒子只在剩下的磁场中绕圈；从实验室看，它的轨迹是摆线。只有 $E < cB$ 时才存在这样的参考系。`,
);

/** driftCases are E in kV/m, B in mT and the angle between them in degrees. */
const driftCases: readonly (readonly [number, number, number])[] = [
  [10, 20, 90],
  [5, 50, 60],
  [50, 100, 90],
  [2, 4, 45],
  [100, 500, 30],
  [20, 10, 75],
  [1, 2, 90],
  [30, 60, 50],
  [8, 200, 90],
  [15, 25, 120],
  [40, 80, 20],
  [3, 30, 70],
];

const driftKP = quantityKP(
  "drift-speed-in-crossed-fields",
  t("The drift speed in crossed fields", "正交场中的漂移速度"),
  both(
    driftIntro,
    `If $\\vec E$ makes an angle $\\alpha$ with $\\vec B$, only its part perpendicular to $\\vec B$ causes the drift:

$$v_d = \\frac{E\\sin\\alpha}{B}.$$

The part along $\\vec B$ simply accelerates the particle along the field lines.

> **Watch out.** Put $E$ in V/m and $B$ in T before dividing. The drift does not depend on $q$ or $m$, so electrons and ions drift together.`,
    `若 $\\vec E$ 与 $\\vec B$ 成 $\\alpha$ 角，只有它垂直于 $\\vec B$ 的部分引起漂移：

$$v_d = \\frac{E\\sin\\alpha}{B}。$$

沿 $\\vec B$ 的部分只是使粒子沿磁感线加速。

> **注意。** 相除之前，$E$ 用 V/m，$B$ 用 T。漂移与 $q$、$m$ 无关，所以电子和离子一起漂移。`,
  ),
  driftCases,
  ([eK, bmT, alpha]) => {
    const s = Math.sin(alpha * DEG);
    const value = (eK * 1e3 * s) / (bmT / 1000) / 1000;
    return {
      prompt: t(
        `A region has an electric field of $${eK}\\ \\mathrm{kV/m}$ and a magnetic field of $${bmT}\\ \\mathrm{mT}$, at $${alpha}^{\\circ}$ to each other. At what speed do charged particles drift across both fields, in km/s?`,
        `某区域有 $${eK}\\ \\mathrm{kV/m}$ 的电场和 $${bmT}\\ \\mathrm{mT}$ 的磁场，二者成 $${alpha}^{\\circ}$。带电粒子横越两场的漂移速度是多少 km/s？`,
      ),
      answer: value,
      unit: "km/s",
      mistakes: [
        miss(
          (eK * 1e3) / (bmT / 1000) / 1000,
          "Only the part of E perpendicular to B drives the drift: E sin α.",
          "只有 E 垂直于 B 的部分引起漂移：E sin α。",
        ),
        miss(
          (eK * 1e3 * Math.cos(alpha * DEG)) / (bmT / 1000) / 1000,
          "The perpendicular part is E sin α, not E cos α.",
          "垂直分量是 E sin α，不是 E cos α。",
        ),
        miss((eK * 1e3 * s) / bmT / 1000, "Convert mT to T before dividing.", "相除之前先把 mT 换成 T。"),
        miss((eK * 1e3 * s) / (bmT / 1000), "That is in m/s; divide by 1000 for km/s.", "这是以 m/s 为单位的，换成 km/s 要除以 1000。"),
      ],
      reason: t(
        `$E_{\\perp} = ${eK}\\sin${alpha}^{\\circ} = ${sh(eK * s)}\\ \\mathrm{kV/m}$, so

$$v_d = \\frac{E_{\\perp}}{B} = \\frac{${sh(eK * 1e3 * s)}}{${sh(bmT / 1000)}} = ${sh(value * 1000)}\\ \\mathrm{m/s} = ${qv(value, "km/s")}.$$`,
        `$E_{\\perp} = ${eK}\\sin${alpha}^{\\circ} = ${sh(eK * s)}\\ \\mathrm{kV/m}$，所以

$$v_d = \\frac{E_{\\perp}}{B} = \\frac{${sh(eK * 1e3 * s)}}{${sh(bmT / 1000)}} = ${sh(value * 1000)}\\ \\mathrm{m/s} = ${qv(value, "km/s")}。$$`,
      ),
      check: t(
        `At $v_d$ the magnetic force cancels the electric one: $qv_dB = q \\times ${sh(value * 1000)} \\times ${sh(bmT / 1000)} = q \\times ${sh(value * 1000 * (bmT / 1000))}\\ \\mathrm{V/m} = qE_{\\perp}$. It is far below $c$. ✓`,
        `以 $v_d$ 运动时磁力抵消电力：$qv_dB = q \\times ${sh(value * 1000)} \\times ${sh(bmT / 1000)} = q \\times ${sh(value * 1000 * (bmT / 1000))}\\ \\mathrm{V/m} = qE_{\\perp}$。它远小于 $c$。✓`,
      ),
    };
  },
);

/** frameCases are E in MV/m and B in T, with E < cB. */
const frameCases: readonly (readonly [number, number])[] = [
  [24, 0.1],
  [15, 0.1],
  [30, 0.2],
  [36, 0.15],
  [54, 0.2],
  [9, 0.05],
  [60, 0.25],
  [27, 0.1],
  [18, 0.08],
  [45, 0.3],
  [12, 0.05],
  [42, 0.2],
];

const frameKP = quantityKP(
  "magnetic-field-in-the-drift-frame",
  t("The magnetic field in the drift frame", "漂移参考系中的磁场"),
  both(
    driftIntro,
    `Transform the fields to the frame moving at $v_d = \\frac{E}{B}$, with $\\beta = \\frac{E}{cB}$:

$$E' = \\gamma(E - v_dB) = 0, \\qquad B' = \\gamma\\left(B - \\frac{v_dE}{c^{2}}\\right) = \\gamma B(1 - \\beta^{2}) = \\frac{B}{\\gamma}.$$

So $B' = \\sqrt{B^{2} - \\frac{E^{2}}{c^{2}}}$, which agrees with the invariant $B^{2} - \\frac{E^{2}}{c^{2}}$ being the same in every frame.

> **Watch out.** The field in the drift frame is **smaller** than $B$, by $\\frac{1}{\\gamma}$, not $\\frac{1}{\\gamma^{2}}$.`,
    `把场变换到以 $v_d = \\frac{E}{B}$ 运动的参考系，$\\beta = \\frac{E}{cB}$：

$$E' = \\gamma(E - v_dB) = 0, \\qquad B' = \\gamma\\left(B - \\frac{v_dE}{c^{2}}\\right) = \\gamma B(1 - \\beta^{2}) = \\frac{B}{\\gamma}。$$

所以 $B' = \\sqrt{B^{2} - \\frac{E^{2}}{c^{2}}}$，与不变量 $B^{2} - \\frac{E^{2}}{c^{2}}$ 在一切参考系中相同一致。

> **注意。** 漂移参考系中的场比 $B$ **小**，是 $\\frac{1}{\\gamma}$ 倍而不是 $\\frac{1}{\\gamma^{2}}$ 倍。`,
  ),
  frameCases,
  ([eM, b]) => {
    const beta = (eM * 1e6) / (C * b);
    const g = gammaOf(beta);
    const value = (b / g) * 1000;
    return {
      prompt: t(
        `A uniform electric field of $${eM}\\ \\mathrm{MV/m}$ is perpendicular to a uniform magnetic field of $${b}\\ \\mathrm{T}$. In the frame where the electric field vanishes, how strong is the magnetic field, in mT? ($c = 3 \\times 10^{8}\\ \\mathrm{m/s}$.)`,
        `$${eM}\\ \\mathrm{MV/m}$ 的均匀电场垂直于 $${b}\\ \\mathrm{T}$ 的均匀磁场。在电场消失的参考系中，磁场多强，以 mT 为单位？（$c = 3 \\times 10^{8}\\ \\mathrm{m/s}$。）`,
      ),
      answer: value,
      unit: "mT",
      mistakes: [
        miss(b * 1000, "The magnetic field transforms too: B′ = B/γ.", "磁场也要变换：B′ = B/γ。"),
        miss(g * b * 1000, "B′ = γ(B − vE/c²) = B/γ, smaller than B.", "B′ = γ(B − vE/c²) = B/γ，比 B 小。"),
        miss((b / (g * g)) * 1000, "γB(1 − β²) = B/γ, not B/γ².", "γB(1 − β²) = B/γ，不是 B/γ²。"),
      ],
      reason: t(
        `$\\beta = \\frac{E}{cB} = \\frac{${sh(eM * 1e6)}}{3 \\times 10^{8} \\times ${b}} = ${sh(beta)}$, $\\gamma = ${sh(g)}$, so

$$B' = \\frac{B}{\\gamma} = \\frac{${b}}{${sh(g)}} = ${qv(value, "mT")}.$$`,
        `$\\beta = \\frac{E}{cB} = \\frac{${sh(eM * 1e6)}}{3 \\times 10^{8} \\times ${b}} = ${sh(beta)}$，$\\gamma = ${sh(g)}$，所以

$$B' = \\frac{B}{\\gamma} = \\frac{${b}}{${sh(g)}} = ${qv(value, "mT")}。$$`,
      ),
      check: t(
        `The invariant: $\\sqrt{B^{2} - E^{2}/c^{2}} = \\sqrt{${b}^{2} - ${sh(((eM * 1e6) / C) ** 2)}} = ${sh(Math.sqrt(b * b - ((eM * 1e6) / C) ** 2) * 1000)}\\ \\mathrm{mT}$. ✓`,
        `用不变量验算：$\\sqrt{B^{2} - E^{2}/c^{2}} = \\sqrt{${b}^{2} - ${sh(((eM * 1e6) / C) ** 2)}} = ${sh(Math.sqrt(b * b - ((eM * 1e6) / C) ** 2) * 1000)}\\ \\mathrm{mT}$。✓`,
      ),
    };
  },
);

/** cycloidCases are a particle, E in V/m and B in mT. */
const cycloidCases: readonly (readonly [Particle, number, number])[] = [
  ["electron", 1000, 1],
  ["electron", 500, 2],
  ["electron", 2000, 0.5],
  ["electron", 100, 0.2],
  ["electron", 3000, 5],
  ["electron", 50, 0.1],
  ["proton", 100, 50],
  ["proton", 1000, 100],
  ["proton", 500, 200],
  ["proton", 2000, 500],
  ["proton", 50, 20],
  ["proton", 10000, 1000],
];

const cycloidKP = quantityKP(
  "how-far-a-particle-strays-in-crossed-fields",
  t("How far a particle strays in crossed fields", "正交场中粒子偏离的最大距离"),
  both(
    driftIntro,
    `A particle released from rest has velocity $-\\vec v_d$ in the drift frame, so there it circles with speed $v_d$ and radius

$$r = \\frac{mv_d}{|q|B} = \\frac{mE}{|q|B^{2}}.$$

In the lab the circle rolls along at $v_d$: a cycloid. The particle moves out along $\\vec E$ (or against it, if negative) up to $2r$ from where it started, stops for an instant, and comes back, while drifting on.

> **Watch out.** The farthest point is a **diameter**, $2r$, away. $B$ enters squared: once from $v_d = \\frac{E}{B}$ and once from the radius.`,
    `从静止释放的粒子，在漂移参考系中速度为 $-\\vec v_d$，所以在那里以速率 $v_d$ 绕圈，半径为

$$r = \\frac{mv_d}{|q|B} = \\frac{mE}{|q|B^{2}}。$$

在实验室中这个圆以 $v_d$ 向前滚动：轨迹是摆线。粒子沿 $\\vec E$（负电荷则逆着 $\\vec E$）移出，最远离开出发处 $2r$，瞬时停住，再返回，同时继续漂移。

> **注意。** 最远点相距一个**直径** $2r$。$B$ 以平方出现：一次来自 $v_d = \\frac{E}{B}$，一次来自半径。`,
  ),
  cycloidCases,
  ([who, e, bmT]) => {
    const b = bmT / 1000;
    const m = restMass[who];
    const value = ((2 * m * e) / (E_CHARGE * b * b)) * 1000;
    return {
      prompt: t(
        `${particleName[who][0]} (mass $${sh(m)}\\ \\mathrm{kg}$) is released from rest where an electric field of $${e}\\ \\mathrm{V/m}$ is perpendicular to a magnetic field of $${bmT}\\ \\mathrm{mT}$. How far from its starting line, measured along the electric field, does it get, in mm? ($e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$.)`,
        `${particleName[who][1]}（质量 $${sh(m)}\\ \\mathrm{kg}$）在 $${e}\\ \\mathrm{V/m}$ 的电场垂直于 $${bmT}\\ \\mathrm{mT}$ 的磁场处从静止释放。沿电场方向量，它离出发线最远多少 mm？（$e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$。）`,
      ),
      answer: value,
      unit: "mm",
      mistakes: [
        miss(value / 2, "The farthest point is a diameter, 2r, from the start.", "最远点离出发处一个直径 2r。"),
        miss(
          ((2 * m * e) / (E_CHARGE * b)) * 1000,
          "B enters squared: v_d = E/B and r = mv_d/(qB).",
          "B 以平方出现：v_d = E/B，r = mv_d/(qB)。",
        ),
        miss(2 * value, "The circle's diameter is 2mE/(qB²); there is no further factor 2.", "圆的直径是 2mE/(qB²)，没有另外的因子 2。"),
      ],
      reason: t(
        `$v_d = \\frac{E}{B} = ${sh(e / b)}\\ \\mathrm{m/s}$ and $r = \\frac{mv_d}{eB} = ${sh(((m * (e / b)) / (E_CHARGE * b)) * 1000)}\\ \\mathrm{mm}$, so the farthest point is

$$2r = \\frac{2mE}{eB^{2}} = ${qv(value, "mm")}.$$`,
        `$v_d = \\frac{E}{B} = ${sh(e / b)}\\ \\mathrm{m/s}$，$r = \\frac{mv_d}{eB} = ${sh(((m * (e / b)) / (E_CHARGE * b)) * 1000)}\\ \\mathrm{mm}$，所以最远点为

$$2r = \\frac{2mE}{eB^{2}} = ${qv(value, "mm")}。$$`,
      ),
      check: t(
        `Energy: at the farthest point the particle moves at $2v_d$, and $\\frac{1}{2}m(2v_d)^{2} = ${sh(0.5 * m * (2 * (e / b)) ** 2)}\\ \\mathrm{J}$ equals $eE \\cdot 2r = ${sh(E_CHARGE * e * (value / 1000))}\\ \\mathrm{J}$, the work of the electric field. ✓`,
        `能量验算：在最远点粒子速率为 $2v_d$，$\\frac{1}{2}m(2v_d)^{2} = ${sh(0.5 * m * (2 * (e / b)) ** 2)}\\ \\mathrm{J}$，等于电场做的功 $eE \\cdot 2r = ${sh(E_CHARGE * e * (value / 1000))}\\ \\mathrm{J}$。✓`,
      ),
    };
  },
);

/** driftInCrossedElectricAndMagneticFields teaches the E × B drift, the frame where the electric field vanishes, and the cycloid of a particle released from rest. */
export const driftInCrossedElectricAndMagneticFields: TopicDef = {
  id: "drift-in-crossed-electric-and-magnetic-fields",
  title: t("Drift in Crossed Electric and Magnetic Fields", "正交电磁场中的漂移"),
  summary: t(
    "Find the E × B drift speed E sin α/B, the magnetic field B/γ in the frame where the electric field vanishes, and how far a particle released from rest strays along E, 2mE/(qB²).",
    "求 E × B 漂移速度 E sin α/B、电场消失的参考系中的磁场 B/γ，以及从静止释放的粒子沿 E 偏离的最大距离 2mE/(qB²)。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["relativistic-transformation-of-fields"],
  encompasses: [],
  intro: t(
    `Put a charged particle where an electric field crosses a magnetic one and it does not fall along the electric field. It loops and drifts sideways, at a speed that is the same for every particle.

The drift governs plasmas in fusion machines and in space, the electrons in a magnetron, and the velocity selectors of mass spectrometers. Relativity explains it simply: there is a frame in which the electric field is gone.

In this lesson you find the drift speed, the magnetic field in that frame, and how far a particle released from rest strays.`,
    `把带电粒子放在电场与磁场相交的地方，它不会顺着电场落下去，而是一边打圈一边侧向漂移，漂移速度对每种粒子都相同。

这种漂移支配着聚变装置和太空中的等离子体、磁控管中的电子，以及质谱仪的速度选择器。相对论给出简单的解释：存在一个参考系，电场在其中消失了。

这节课求漂移速度、那个参考系中的磁场，以及从静止释放的粒子偏离多远。`,
  ),
  knowledgePoints: [driftKP, frameKP, cycloidKP],
};
