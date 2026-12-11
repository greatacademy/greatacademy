import type { Figure, KnowledgePointDef, Problem, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { Q } from "@ga/subject-math";
import { graph, qty, quantityProblem, show, toQ } from "@ga/subject-physics";
import type { Case, Category } from "./sound.ts";
import { classify, withCheck } from "./sound.ts";

/** num reads a floating-point result as an exact Q to eight significant figures, so that tiny and huge values survive. */
const num = (x: number): Q => toQ(String(Number(x.toPrecision(8))));
/** sh writes a number as LaTeX to `digits` significant figures. */
const sh = (x: number, digits = 3): string => show(num(x), digits);
/** qv writes a number with its unit as LaTeX to `digits` significant figures. */
const qv = (x: number, unit: string, digits = 3): string => qty(num(x), unit, digits);

/** C_LIGHT is the speed of light in m/s. */
const C_LIGHT = 3e8;
/** G is the gravitational constant in N·m²/kg². */
const G = 6.67e-11;
/** K_B is Boltzmann's constant in J/K. */
const K_B = 1.381e-23;
/** K_EV is Boltzmann's constant in eV/K. */
const K_EV = 8.617e-5;
/** H_PLANCK is Planck's constant in J·s. */
const H_PLANCK = 6.626e-34;
/** E_CHARGE is the elementary charge in C. */
const E_CHARGE = 1.602e-19;
/** R_GAS is the gas constant in J/(mol·K). */
const R_GAS = 8.314;
/** N_A is Avogadro's number per mole. */
const N_A = 6.022e23;

/** Miss is a likely wrong value with what went wrong. */
interface Miss {
  readonly x: number;
  readonly why: Text;
}
/** miss records a likely wrong value with what went wrong, in both languages. */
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

// Newton's second law in polar coordinates

/** polarCases are r in m, ṙ in m/s, r̈ in m/s², φ̇ in rad/s and φ̈ in rad/s² at one instant. */
const polarCases = [
  [2, 0.5, 1.2, 3, 0.4],
  [0.8, -0.3, 0.5, 2.5, 0.2],
  [1.5, 1, -2, 1.2, 0.6],
  [3, 0.2, 4, 0.8, -0.2],
  [0.5, 0.2, 0.3, 6, 1],
  [1.2, -0.6, -1.5, 2, 0.5],
  [4, 2, 1, 0.5, 0.1],
  [0.6, 0.1, 2, 4, -1],
  [2.5, -1, 0.8, 1.6, 0.3],
  [1, 0.4, 10, 2, 0.1],
  [0.3, 0.05, 0.2, 10, 2],
  [5, -0.5, -0.4, 0.3, 0.05],
] as const;

/** polarPrompt states the instant of a polar-coordinate case in both languages. */
const polarPrompt = ([r, rd, rdd, pd, pdd]: (typeof polarCases)[number]): [string, string] => [
  `A particle moves in a plane. At one instant, in polar coordinates, $r = ${qv(r, "m")}$, $\\dot r = ${qv(rd, "m/s")}$, $\\ddot r = ${qv(rdd, "m/s^2")}$, $\\dot\\phi = ${qv(pd, "rad/s")}$ and $\\ddot\\phi = ${qv(pdd, "rad/s^2")}$.`,
  `质点在平面内运动。某时刻在极坐标中 $r = ${qv(r, "m")}$，$\\dot r = ${qv(rd, "m/s")}$，$\\ddot r = ${qv(rdd, "m/s^2")}$，$\\dot\\phi = ${qv(pd, "rad/s")}$，$\\ddot\\phi = ${qv(pdd, "rad/s^2")}$。`,
];

const radialKP = quantityKP(
  "radial-acceleration-in-polar-coordinates",
  t("The radial acceleration", "径向加速度"),
  t(
    `In polar coordinates the unit vectors turn as the particle moves: $\\dot{\\hat{\\mathbf r}} = \\dot\\phi\\,\\hat{\\boldsymbol\\phi}$ and $\\dot{\\hat{\\boldsymbol\\phi}} = -\\dot\\phi\\,\\hat{\\mathbf r}$. Differentiating $\\mathbf r = r\\hat{\\mathbf r}$ twice gives

$$\\mathbf v = \\dot r\\,\\hat{\\mathbf r} + r\\dot\\phi\\,\\hat{\\boldsymbol\\phi}, \\qquad \\mathbf a = \\left(\\ddot r - r\\dot\\phi^{2}\\right)\\hat{\\mathbf r} + \\left(r\\ddot\\phi + 2\\dot r\\dot\\phi\\right)\\hat{\\boldsymbol\\phi}.$$

So Newton's second law splits into $F_r = m(\\ddot r - r\\dot\\phi^{2})$ and $F_\\phi = m(r\\ddot\\phi + 2\\dot r\\dot\\phi)$. The term $-r\\dot\\phi^{2}$ is the centripetal acceleration: a particle on a circle has $\\ddot r = 0$ and still accelerates inwards by $r\\dot\\phi^{2} = v^{2}/r$.

> **Watch out.** $a_r$ is not $\\ddot r$. Even when the distance $r$ is not changing at all, the radial acceleration is $-r\\dot\\phi^{2}$.`,
    `在极坐标中，单位矢量随质点运动而转动：$\\dot{\\hat{\\mathbf r}} = \\dot\\phi\\,\\hat{\\boldsymbol\\phi}$，$\\dot{\\hat{\\boldsymbol\\phi}} = -\\dot\\phi\\,\\hat{\\mathbf r}$。对 $\\mathbf r = r\\hat{\\mathbf r}$ 求两次导数得

$$\\mathbf v = \\dot r\\,\\hat{\\mathbf r} + r\\dot\\phi\\,\\hat{\\boldsymbol\\phi}, \\qquad \\mathbf a = \\left(\\ddot r - r\\dot\\phi^{2}\\right)\\hat{\\mathbf r} + \\left(r\\ddot\\phi + 2\\dot r\\dot\\phi\\right)\\hat{\\boldsymbol\\phi}.$$

于是牛顿第二定律分成 $F_r = m(\\ddot r - r\\dot\\phi^{2})$ 和 $F_\\phi = m(r\\ddot\\phi + 2\\dot r\\dot\\phi)$。$-r\\dot\\phi^{2}$ 一项就是向心加速度：沿圆周运动的质点 $\\ddot r = 0$，却仍有指向圆心的加速度 $r\\dot\\phi^{2} = v^{2}/r$。

> **注意。** $a_r$ 不等于 $\\ddot r$。即使距离 $r$ 完全不变，径向加速度也是 $-r\\dot\\phi^{2}$。`,
  ),
  polarCases,
  (c) => {
    const [r, , rdd, pd] = c;
    const [en, zh] = polarPrompt(c);
    const ar = rdd - r * pd ** 2;
    return {
      prompt: t(
        `${en} Find the radial component of its acceleration, $a_r$ (positive outwards).`,
        `${zh}求其加速度的径向分量 $a_r$（向外为正）。`,
      ),
      answer: ar,
      unit: "m/s^2",
      mistakes: [
        miss(rdd, "The radial acceleration also has the centripetal term −rφ̇².", "径向加速度还包含向心项 −rφ̇²。"),
        miss(rdd + r * pd ** 2, "The centripetal term points inwards: subtract rφ̇².", "向心项指向内侧，应减去 rφ̇²。"),
        miss(rdd - r * pd, "The centripetal term is rφ̇², with the angular velocity squared.", "向心项是 rφ̇²，角速度要平方。"),
      ],
      reason: t(
        `$$a_r = \\ddot r - r\\dot\\phi^{2} = ${sh(rdd)} - ${sh(r)} \\times ${sh(pd)}^{2} = ${qv(ar, "m/s^2")}.$$`,
        `$$a_r = \\ddot r - r\\dot\\phi^{2} = ${sh(rdd)} - ${sh(r)} \\times ${sh(pd)}^{2} = ${qv(ar, "m/s^2")}.$$`,
      ),
      check: t(
        `$\\dot r$ and $\\ddot\\phi$ do not enter $a_r$; they belong to the other component. ✓`,
        `$\\dot r$ 和 $\\ddot\\phi$ 不出现在 $a_r$ 中，它们属于另一个分量。✓`,
      ),
    };
  },
);

const azimuthalKP = quantityKP(
  "azimuthal-acceleration-and-the-coriolis-term",
  t("The azimuthal acceleration", "横向加速度"),
  t(
    `The component along $\\hat{\\boldsymbol\\phi}$ is

$$a_\\phi = r\\ddot\\phi + 2\\dot r\\dot\\phi.$$

The first term is the familiar tangential acceleration $r\\alpha$. The second, $2\\dot r\\dot\\phi$, appears whenever the particle moves outwards or inwards while turning: half comes from the growing lever arm of $r\\dot\\phi$, half from $\\hat{\\mathbf r}$ turning into $\\hat{\\boldsymbol\\phi}$. It is the term that, seen from a rotating frame, becomes the Coriolis force.

For a central force $F_\\phi = 0$, so $r\\ddot\\phi + 2\\dot r\\dot\\phi = \\frac1r\\frac{d}{dt}\\left(r^{2}\\dot\\phi\\right) = 0$: $r^{2}\\dot\\phi$ is constant, which is the conservation of angular momentum.

> **Watch out.** The factor is $2$, not $1$; dropping it breaks the conservation of angular momentum.`,
    `沿 $\\hat{\\boldsymbol\\phi}$ 的分量为

$$a_\\phi = r\\ddot\\phi + 2\\dot r\\dot\\phi.$$

第一项是熟悉的切向加速度 $r\\alpha$。第二项 $2\\dot r\\dot\\phi$ 在质点一边转动一边向外或向内运动时出现：一半来自 $r\\dot\\phi$ 中力臂的增大，一半来自 $\\hat{\\mathbf r}$ 转向 $\\hat{\\boldsymbol\\phi}$。在转动参考系中看，这一项就成了科里奥利力。

对有心力 $F_\\phi = 0$，所以 $r\\ddot\\phi + 2\\dot r\\dot\\phi = \\frac1r\\frac{d}{dt}\\left(r^{2}\\dot\\phi\\right) = 0$：$r^{2}\\dot\\phi$ 不变，这就是角动量守恒。

> **注意。** 系数是 $2$ 而不是 $1$；丢掉它，角动量守恒就不成立了。`,
  ),
  polarCases,
  (c) => {
    const [r, rd, , pd, pdd] = c;
    const [en, zh] = polarPrompt(c);
    const ap = r * pdd + 2 * rd * pd;
    return {
      prompt: t(
        `${en} Find the azimuthal component of its acceleration, $a_\\phi$ (positive in the direction of increasing $\\phi$).`,
        `${zh}求其加速度的横向分量 $a_\\phi$（沿 $\\phi$ 增大的方向为正）。`,
      ),
      answer: ap,
      unit: "m/s^2",
      mistakes: [
        miss(r * pdd, "Moving outwards while turning adds 2ṙφ̇.", "一边转动一边沿径向运动，还要加上 2ṙφ̇。"),
        miss(
          r * pdd + rd * pd,
          "The term is 2ṙφ̇: both the lever arm and the turning of r̂ contribute.",
          "这一项是 2ṙφ̇：力臂的变化和 r̂ 的转动各贡献一半。",
        ),
      ],
      reason: t(
        `$$a_\\phi = r\\ddot\\phi + 2\\dot r\\dot\\phi = ${sh(r)} \\times ${sh(pdd)} + 2 \\times ${sh(rd)} \\times ${sh(pd)} = ${qv(ap, "m/s^2")}.$$`,
        `$$a_\\phi = r\\ddot\\phi + 2\\dot r\\dot\\phi = ${sh(r)} \\times ${sh(pdd)} + 2 \\times ${sh(rd)} \\times ${sh(pd)} = ${qv(ap, "m/s^2")}.$$`,
      ),
      check: t(
        `$\\ddot r$ does not enter $a_\\phi$; it belongs to the radial component. ✓`,
        `$\\ddot r$ 不出现在 $a_\\phi$ 中，它属于径向分量。✓`,
      ),
    };
  },
);

/** beadCases are a bead's mass in kg, its starting distance from the axis in m, the rod's angular velocity in rad/s and the time in s. */
const beadCases = [
  [0.05, 0.1, 2, 0.5],
  [0.02, 0.2, 3, 0.4],
  [0.1, 0.05, 4, 0.3],
  [0.2, 0.15, 1.5, 1],
  [0.04, 0.3, 2.5, 0.6],
  [0.08, 0.12, 5, 0.2],
  [0.03, 0.25, 1, 1.5],
  [0.15, 0.08, 3.5, 0.5],
  [0.06, 0.4, 0.8, 2],
  [0.01, 0.1, 6, 0.25],
  [0.25, 0.2, 2, 0.8],
  [0.12, 0.05, 10, 0.1],
] as const;

const beadKP = quantityKP(
  "bead-on-a-rotating-rod",
  t("A bead on a rotating rod", "转动细杆上的珠子"),
  t(
    `A smooth rod turns in a horizontal plane about a vertical axis at a steady $\\omega$, and a bead slides freely along it. The rod can push only at right angles to itself, so radially there is no force:

$$\\ddot r - r\\omega^{2} = 0 \\quad\\Rightarrow\\quad r = r_0\\cosh\\omega t$$

for a bead released at rest on the rod at $r_0$, and $\\dot r = r_0\\omega\\sinh\\omega t$. Along $\\hat{\\boldsymbol\\phi}$, with $\\ddot\\phi = 0$, the rod must supply

$$F_\\phi = m\\left(r\\ddot\\phi + 2\\dot r\\dot\\phi\\right) = 2m\\omega\\dot r.$$

This push grows as the bead speeds outwards; it is what keeps turning the bead's growing radial velocity.

> **Watch out.** The rod's push is not $mr\\omega^{2}$: nothing pulls the bead inwards, so the radial equation has no force at all.`,
    `光滑细杆在水平面内绕竖直轴以恒定的 $\\omega$ 转动，珠子可沿杆自由滑动。杆只能沿垂直于自身的方向推珠子，所以径向不受力：

$$\\ddot r - r\\omega^{2} = 0 \\quad\\Rightarrow\\quad r = r_0\\cosh\\omega t$$

（珠子在 $r_0$ 处相对杆由静止释放），$\\dot r = r_0\\omega\\sinh\\omega t$。沿 $\\hat{\\boldsymbol\\phi}$ 方向，$\\ddot\\phi = 0$，杆必须提供

$$F_\\phi = m\\left(r\\ddot\\phi + 2\\dot r\\dot\\phi\\right) = 2m\\omega\\dot r.$$

珠子向外越跑越快，这个推力也越来越大；正是它不断改变珠子增大的径向速度的方向。

> **注意。** 杆的推力不是 $mr\\omega^{2}$：没有力把珠子拉向轴，径向方程中根本没有力。`,
  ),
  beadCases,
  ([m, r0, w, time]) => {
    const rd = r0 * w * Math.sinh(w * time);
    const r = r0 * Math.cosh(w * time);
    const f = 2 * m * w * rd;
    return {
      prompt: t(
        `A smooth rod turns in a horizontal plane about a vertical axis through one end at $${qv(w, "rad/s")}$. A bead of mass $${qv(m, "kg")}$ is released at rest relative to the rod, $${qv(r0, "m")}$ from the axis. What horizontal force does the rod exert on the bead $${qv(time, "s")}$ later?`,
        `光滑细杆在水平面内绕过其一端的竖直轴以 $${qv(w, "rad/s")}$ 转动。质量为 $${qv(m, "kg")}$ 的珠子在离轴 $${qv(r0, "m")}$ 处相对杆由静止释放。$${qv(time, "s")}$ 后杆对珠子的水平作用力是多大？`,
      ),
      answer: f,
      unit: "N",
      mistakes: [
        miss(m * w * rd, "The azimuthal equation has 2ṙφ̇, not ṙφ̇.", "横向方程中是 2ṙφ̇，不是 ṙφ̇。"),
        miss(
          m * r * w ** 2,
          "Nothing pulls the bead inwards: the rod pushes sideways, with 2mωṙ.",
          "没有力把珠子拉向轴：杆是侧向推珠子，大小为 2mωṙ。",
        ),
      ],
      reason: t(
        `With no radial force, $r = r_0\\cosh\\omega t$ and $\\dot r = r_0\\omega\\sinh\\omega t = ${sh(r0)} \\times ${sh(w)} \\times \\sinh ${sh(w * time)} = ${qv(rd, "m/s")}$. The rod supplies
$$F = 2m\\omega\\dot r = 2 \\times ${sh(m)} \\times ${sh(w)} \\times ${sh(rd)} = ${qv(f, "N")}.$$`,
        `径向不受力，$r = r_0\\cosh\\omega t$，$\\dot r = r_0\\omega\\sinh\\omega t = ${sh(r0)} \\times ${sh(w)} \\times \\sinh ${sh(w * time)} = ${qv(rd, "m/s")}$。杆提供的力为
$$F = 2m\\omega\\dot r = 2 \\times ${sh(m)} \\times ${sh(w)} \\times ${sh(rd)} = ${qv(f, "N")}.$$`,
      ),
      check: t(
        `At the start $\\dot r = 0$ and the rod need not push; the force grows as the bead flies out, now at $r = ${qv(r, "m")}$. ✓`,
        `刚开始 $\\dot r = 0$，杆不必推；珠子向外飞出时推力增大，此时 $r = ${qv(r, "m")}$。✓`,
      ),
    };
  },
);

export const newtonsSecondLawInPolarCoordinates: TopicDef = {
  id: "newtons-second-law-in-polar-coordinates",
  title: t("Newton's Second Law in Polar Coordinates", "极坐标中的牛顿第二定律"),
  summary: t(
    "Write velocity and acceleration in polar coordinates, a_r = r̈ − rφ̇² and a_φ = rφ̈ + 2ṙφ̇, and use them for a bead sliding on a turning rod.",
    "在极坐标中写出速度和加速度，a_r = r̈ − rφ̇²，a_φ = rφ̈ + 2ṙφ̇，并用于转动细杆上滑动的珠子。",
  ),
  strand: "mechanics",
  prerequisites: ["calculus-kinematics", "centripetal-acceleration"],
  encompasses: [],
  intro: t(
    "Many problems turn about a centre: orbits, pendulums, beads on spinning rods. In polar coordinates the unit vectors themselves turn, and differentiating them gives two extra terms in the acceleration: the centripetal −rφ̇² and the 2ṙφ̇ that becomes the Coriolis force.",
    "许多问题围绕一个中心转动：轨道、单摆、转动细杆上的珠子。在极坐标中单位矢量本身在转动，对它们求导，加速度中多出两项：向心项 −rφ̇² 和变成科里奥利力的 2ṙφ̇。",
  ),
  knowledgePoints: [radialKP, azimuthalKP, beadKP],
};

// The Dirac delta function

/** quad evaluates p·x² + q·x + s. */
const quad = (p: number, q: number, s: number, x: number): number => p * x * x + q * x + s;
/** quadTex writes p·x² + q·x + s as LaTeX, leaving out zero terms. */
const quadTex = (p: number, q: number, s: number): string => {
  const terms: string[] = [];
  if (p !== 0) terms.push(`${p === 1 ? "" : p === -1 ? "-" : sh(p)}x^{2}`);
  if (q !== 0) terms.push(`${terms.length > 0 && q > 0 ? "+ " : ""}${q === 1 ? "" : q === -1 ? "-" : sh(q)}x`);
  if (s !== 0) terms.push(`${terms.length > 0 && s > 0 ? "+ " : ""}${sh(s)}`);
  return terms.join(" ").replace(/(\S)-/g, "$1 -");
};

/** siftCases are p, q, s of f(x) = px² + qx + s, the point c, and the limits a and b, with c between them. */
const siftCases = [
  [3, -2, 1, 2, 0, 5],
  [1, 4, -3, -1, -2, 2],
  [2, 0, 5, 3, -1, 4],
  [-1, 3, 2, 1.5, 0, 2],
  [4, -1, 0, -0.5, -1, 0],
  [1, 1, 1, 2.5, 0, 3],
  [0.5, -2, 3, 2, -3, 3],
  [2, 3, -1, -2, -5, 0],
  [-2, 0, 7, 1, 0, 4],
  [1, -6, 12, 3, 1, 5],
  [3, 1, -2, -3, -4, -2],
  [0, 5, 1, 0.4, 0, 1],
] as const;

const siftKP = quantityKP(
  "sifting-with-the-delta-function",
  t("Sifting with the delta function", "δ 函数的筛选性质"),
  t(
    `The **Dirac delta function** $\\delta(x)$ is zero everywhere except at $x = 0$, and so sharply peaked there that its integral is one:

$$\\int_{-\\infty}^{\\infty}\\delta(x)\\,dx = 1.$$

It is the limit of ever narrower, ever taller spikes of unit area, such as rectangles of width $\\epsilon$ and height $1/\\epsilon$. Inside an integral it picks out one value:

$$\\int_a^b f(x)\\,\\delta(x - c)\\,dx = f(c) \\quad\\text{if } a < c < b,$$

and zero if $c$ lies outside the range. This is how a point charge is written as a density: $\\lambda(x) = q\\,\\delta(x - c)$ for a charge $q$ at $c$ on a line.

> **Watch out.** The delta function is evaluated where its argument vanishes, $x = c$, not at $x = 0$.`,
    `**狄拉克 δ 函数** $\\delta(x)$ 除 $x = 0$ 外处处为零，在该点尖锐到积分等于一：

$$\\int_{-\\infty}^{\\infty}\\delta(x)\\,dx = 1.$$

它是面积为一、越来越窄越来越高的尖峰的极限，例如宽 $\\epsilon$、高 $1/\\epsilon$ 的矩形。在积分中它只挑出一个值：

$$\\int_a^b f(x)\\,\\delta(x - c)\\,dx = f(c) \\quad\\text{当 } a < c < b,$$

若 $c$ 在积分范围之外则为零。点电荷就是这样写成密度的：直线上 $c$ 处的电荷 $q$ 为 $\\lambda(x) = q\\,\\delta(x - c)$。

> **注意。** 在 δ 函数宗量为零的地方 $x = c$ 取值，而不是在 $x = 0$。`,
  ),
  siftCases,
  ([p, q, s, c, a, b]) => {
    const v = quad(p, q, s, c);
    const f = quadTex(p, q, s);
    const shift = c < 0 ? `x + ${sh(-c)}` : `x - ${sh(c)}`;
    return {
      prompt: t(
        `Evaluate $\\displaystyle\\int_{${sh(a)}}^{${sh(b)}} \\left(${f}\\right)\\delta(${shift})\\,dx$.`,
        `计算 $\\displaystyle\\int_{${sh(a)}}^{${sh(b)}} \\left(${f}\\right)\\delta(${shift})\\,dx$。`,
      ),
      answer: v,
      unit: "",
      mistakes: [
        miss(
          s,
          "The delta function picks the value where its argument vanishes, x = c, not x = 0.",
          "δ 函数在宗量为零处取值，即 x = c，不是 x = 0。",
        ),
        miss(quad(p, q, s, -c), "δ(x − c) vanishes except at x = +c.", "δ(x − c) 只在 x = +c 处不为零。"),
        miss(
          1,
          "The delta function weights f; the answer is f(c), not the delta's own integral.",
          "δ 函数给 f 加权；结果是 f(c)，不是 δ 函数自身的积分。",
        ),
      ],
      reason: t(
        `The spike sits at $x = ${sh(c)}$, which lies between $${sh(a)}$ and $${sh(b)}$, so the integral is $f(${sh(c)}) = ${sh(v)}$.`,
        `尖峰位于 $x = ${sh(c)}$，在 $${sh(a)}$ 与 $${sh(b)}$ 之间，所以积分等于 $f(${sh(c)}) = ${sh(v)}$。`,
      ),
      check: t(`Had $${sh(c)}$ been outside the limits, the integral would have been zero. ✓`, `若 $${sh(c)}$ 在积分限之外，积分将为零。✓`),
    };
  },
);

/** scaleCases are p, q, s of f(x) = px² + qx + s, and k and d of δ(kx − d). */
const scaleCases = [
  [1, 0, 2, 2, 4],
  [2, -1, 0, -3, 6],
  [0, 3, 1, 0.5, 1],
  [1, 2, 3, 4, -8],
  [-1, 0, 10, -2, -2],
  [3, 0, 0, 5, 10],
  [0, 1, 4, -1, 3],
  [2, 2, 2, 3, 3],
  [1, -4, 1, 0.25, 1],
  [0.5, 0, 1, -4, -8],
  [1, 1, 0, 6, -12],
  [4, 0, 1, 2, 1],
] as const;

const scaleKP = quantityKP(
  "scaling-the-delta-function",
  t("Scaling the delta function", "δ 函数的伸缩"),
  t(
    `Squeezing the argument of a delta function changes its area. Substituting $u = kx$,

$$\\delta(kx) = \\frac{1}{|k|}\\,\\delta(x),$$

and more generally $\\delta(kx - d) = \\frac{1}{|k|}\\,\\delta\\!\\left(x - \\frac{d}{k}\\right)$. So

$$\\int_{-\\infty}^{\\infty} f(x)\\,\\delta(kx - d)\\,dx = \\frac{1}{|k|}\\,f\\!\\left(\\frac{d}{k}\\right).$$

The absolute value matters: for negative $k$ the substitution also swaps the limits, which cancels the minus sign.

> **Watch out.** Find where the argument vanishes, $x = d/k$, and divide by $|k|$, never by $k$ itself.`,
    `压缩 δ 函数的宗量会改变它的面积。令 $u = kx$，

$$\\delta(kx) = \\frac{1}{|k|}\\,\\delta(x),$$

更一般地 $\\delta(kx - d) = \\frac{1}{|k|}\\,\\delta\\!\\left(x - \\frac{d}{k}\\right)$。所以

$$\\int_{-\\infty}^{\\infty} f(x)\\,\\delta(kx - d)\\,dx = \\frac{1}{|k|}\\,f\\!\\left(\\frac{d}{k}\\right).$$

绝对值很重要：$k$ 为负时代换还会交换积分上下限，正好抵消负号。

> **注意。** 先找宗量为零处 $x = d/k$，再除以 $|k|$，而不是 $k$。`,
  ),
  scaleCases,
  ([p, q, s, k, d]) => {
    const x0 = d / k;
    const v = quad(p, q, s, x0) / Math.abs(k);
    const arg = `${k === -1 ? "-" : sh(k)}x ${d < 0 ? `+ ${sh(-d)}` : `- ${sh(d)}`}`;
    return {
      prompt: t(
        `Evaluate $\\displaystyle\\int_{-\\infty}^{\\infty} \\left(${quadTex(p, q, s)}\\right)\\delta(${arg})\\,dx$.`,
        `计算 $\\displaystyle\\int_{-\\infty}^{\\infty} \\left(${quadTex(p, q, s)}\\right)\\delta(${arg})\\,dx$。`,
      ),
      answer: v,
      unit: "",
      mistakes: [
        miss(quad(p, q, s, x0), "Squeezing the argument by k divides the delta's area by |k|.", "宗量压缩 k 倍，δ 函数的面积要除以 |k|。"),
        miss(
          quad(p, q, s, x0) / k,
          "Divide by |k|: the area of a delta function is never negative.",
          "要除以 |k|：δ 函数的面积不会是负的。",
        ),
        miss(quad(p, q, s, d) / Math.abs(k), "The spike sits where kx − d = 0, at x = d/k.", "尖峰位于 kx − d = 0 处，即 x = d/k。"),
      ],
      reason: t(
        `The argument vanishes at $x = ${sh(d)}/${k < 0 ? `(${sh(k)})` : sh(k)} = ${sh(x0)}$, where $f = ${sh(quad(p, q, s, x0))}$. Dividing by $|k| = ${sh(Math.abs(k))}$ gives $${sh(v)}$.`,
        `宗量在 $x = ${sh(d)}/${k < 0 ? `(${sh(k)})` : sh(k)} = ${sh(x0)}$ 处为零，此处 $f = ${sh(quad(p, q, s, x0))}$。除以 $|k| = ${sh(Math.abs(k))}$ 得 $${sh(v)}$。`,
      ),
      check: t(`With $k = 1$ this would reduce to plain sifting, $f(d)$. ✓`, `若 $k = 1$，就回到普通的筛选性质 $f(d)$。✓`),
    };
  },
);

/** divCases are k and c of v = k r̂/r² + c r, the radius R of a sphere and the distance D of its centre from the origin. */
const divCases = [
  [2, 1, 1, 0.5],
  [3, 0.5, 2, 3],
  [1, 2, 0.5, 0.2],
  [5, 1, 1, 2],
  [0.5, 3, 1, 0],
  [4, 0.2, 3, 1],
  [2, 1.5, 2, 2.5],
  [6, 0.1, 1, 0.9],
  [1, 4, 0.5, 1],
  [3, 2, 1.5, 1],
  [2, 0.25, 2, 5],
  [7, 1, 0.8, 0.3],
] as const;

const divKP = quantityKP(
  "divergence-of-r-hat-over-r-squared",
  t("The divergence of r̂/r²", "r̂/r² 的散度"),
  t(
    `The field $\\mathbf v = \\hat{\\mathbf r}/r^{2}$ spreads out from the origin, yet a direct calculation gives $\\nabla\\cdot\\mathbf v = 0$ everywhere except $r = 0$. The divergence theorem on a sphere of radius $R$ about the origin says otherwise:

$$\\oint \\mathbf v\\cdot d\\mathbf a = \\frac{1}{R^{2}}\\,4\\pi R^{2} = 4\\pi.$$

All of it is concentrated at the origin:

$$\\nabla\\cdot\\left(\\frac{\\hat{\\mathbf r}}{r^{2}}\\right) = 4\\pi\\,\\delta^{3}(\\mathbf r),$$

with $\\delta^{3}(\\mathbf r) = \\delta(x)\\delta(y)\\delta(z)$. This is why Gauss's law $\\nabla\\cdot\\mathbf E = \\rho/\\epsilon_0$ holds for a point charge. Integrated over a volume, it gives $4\\pi$ if the origin is inside, $0$ if not. A smooth field adds its ordinary divergence: $\\nabla\\cdot\\mathbf r = 3$.

> **Watch out.** "Zero everywhere" misses the origin, where all of the divergence sits.`,
    `场 $\\mathbf v = \\hat{\\mathbf r}/r^{2}$ 从原点向外发散，但直接计算却得到除 $r = 0$ 外处处 $\\nabla\\cdot\\mathbf v = 0$。在以原点为中心、半径为 $R$ 的球面上用散度定理却得

$$\\oint \\mathbf v\\cdot d\\mathbf a = \\frac{1}{R^{2}}\\,4\\pi R^{2} = 4\\pi.$$

散度全部集中在原点：

$$\\nabla\\cdot\\left(\\frac{\\hat{\\mathbf r}}{r^{2}}\\right) = 4\\pi\\,\\delta^{3}(\\mathbf r),$$

其中 $\\delta^{3}(\\mathbf r) = \\delta(x)\\delta(y)\\delta(z)$。正因如此，高斯定律 $\\nabla\\cdot\\mathbf E = \\rho/\\epsilon_0$ 对点电荷也成立。对一个体积积分，原点在内得 $4\\pi$，不在内得 $0$。光滑的场再加上它普通的散度：$\\nabla\\cdot\\mathbf r = 3$。

> **注意。** "处处为零"漏掉了原点，而全部散度就在那里。`,
  ),
  divCases,
  ([k, c, R, D]) => {
    const inside = D < R;
    const smooth = 4 * Math.PI * c * R ** 3;
    const v = (inside ? 4 * Math.PI * k : 0) + smooth;
    return {
      prompt: t(
        `Let $\\mathbf v = ${sh(k)}\\,\\dfrac{\\hat{\\mathbf r}}{r^{2}} + ${sh(c)}\\,\\mathbf r$. Find $\\displaystyle\\int_V \\nabla\\cdot\\mathbf v\\,d\\tau$ over a ball of radius $${sh(R)}$ whose centre is ${D === 0 ? "at the origin" : `a distance $${sh(D)}$ from the origin`}.`,
        `设 $\\mathbf v = ${sh(k)}\\,\\dfrac{\\hat{\\mathbf r}}{r^{2}} + ${sh(c)}\\,\\mathbf r$。对半径为 $${sh(R)}$、球心${D === 0 ? "在原点" : `离原点 $${sh(D)}$`}的球体求 $\\displaystyle\\int_V \\nabla\\cdot\\mathbf v\\,d\\tau$。`,
      ),
      answer: v,
      unit: "",
      mistakes: [
        miss(
          inside ? smooth : smooth + 4 * Math.PI * k,
          inside
            ? "The origin is inside the ball: r̂/r² contributes 4π times its coefficient."
            : "The origin is outside the ball, so r̂/r² contributes nothing.",
          inside ? "原点在球内：r̂/r² 贡献其系数的 4π 倍。" : "原点在球外，r̂/r² 没有贡献。",
        ),
        miss((inside ? 4 * Math.PI * k : 0) + smooth / 3, "∇·r = 3, not 1.", "∇·r = 3，不是 1。"),
        miss(
          inside ? 4 * Math.PI * k : 4 * Math.PI * k + smooth / 3,
          "The smooth part c r also has a divergence, 3c, over the whole ball.",
          "光滑部分 c r 也有散度 3c，遍布整个球。",
        ),
      ],
      reason: t(
        `The origin is ${inside ? "inside" : "outside"} the ball (${sh(D)} ${inside ? "<" : ">"} ${sh(R)}), so the first term gives $${inside ? `4\\pi \\times ${sh(k)}` : "0"}$. The second has $\\nabla\\cdot(${sh(c)}\\mathbf r) = ${sh(3 * c)}$ everywhere, giving $${sh(3 * c)} \\times \\tfrac43\\pi \\times ${sh(R)}^{3} = ${sh(smooth)}$. Together: $${sh(v)}$.`,
        `原点在球${inside ? "内" : "外"}（${sh(D)} ${inside ? "<" : ">"} ${sh(R)}），第一项给出 $${inside ? `4\\pi \\times ${sh(k)}` : "0"}$。第二项处处 $\\nabla\\cdot(${sh(c)}\\mathbf r) = ${sh(3 * c)}$，给出 $${sh(3 * c)} \\times \\tfrac43\\pi \\times ${sh(R)}^{3} = ${sh(smooth)}$。合计 $${sh(v)}$。`,
      ),
      check: t(
        "By the divergence theorem the same total is the flux out of the ball's surface, which r̂/r² has only when its source is enclosed. ✓",
        "由散度定理，同样的总量等于穿出球面的通量，而 r̂/r² 只在源被包围时才有净通量。✓",
      ),
    };
  },
);

export const theDiracDeltaFunction: TopicDef = {
  id: "the-dirac-delta-function",
  title: t("The Dirac Delta Function", "狄拉克 δ 函数"),
  summary: t(
    "Use the sifting property of δ(x − c), rescale δ(kx − d), and find volume integrals of ∇·(r̂/r²) = 4πδ³(r).",
    "用 δ(x − c) 的筛选性质，对 δ(kx − d) 做伸缩，并求 ∇·(r̂/r²) = 4πδ³(r) 的体积分。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["vector-calculus-for-fields"],
  encompasses: [],
  intro: t(
    "A point charge has infinite density at one point and none elsewhere, yet a finite total. The Dirac delta function captures exactly this, and it resolves a paradox: the field of a point charge has zero divergence everywhere except where the charge is.",
    "点电荷在一点密度无穷大，其他地方为零，总量却有限。狄拉克 δ 函数正好描述这一点，并解开一个悖论：点电荷电场的散度除了电荷所在处外处处为零。",
  ),
  knowledgePoints: [siftKP, scaleKP, divKP],
};

// The field tensor and the four-current

/** gammaOf is the Lorentz factor of a speed β = v/c. */
const gammaOf = (b: number): number => 1 / Math.sqrt(1 - b * b);

/** wireCases are a current in A and an observer's speed as a fraction of c. */
const wireCases = [
  [10, 0.6],
  [2, 0.8],
  [50, 0.3],
  [5, 0.5],
  [100, 0.1],
  [20, 0.9],
  [1, 0.6],
  [8, 0.25],
  [30, 0.75],
  [3, 0.4],
  [15, 0.95],
  [60, 0.2],
] as const;

const wireKP = quantityKP(
  "magnetism-from-a-moving-frame",
  t("A neutral wire seen from a moving frame", "从运动参考系看中性导线"),
  t(
    `Charge density and current density form a **four-vector**, $J^{\\mu} = (c\\rho, J_x, J_y, J_z)$, which transforms like $(ct, x, y, z)$. For a frame moving at $v$ along $x$:

$$\\rho' = \\gamma\\left(\\rho - \\frac{vJ_x}{c^{2}}\\right), \\qquad J_x' = \\gamma\\left(J_x - v\\rho\\right).$$

For a wire with line densities, $\\lambda' = \\gamma(\\lambda - vI/c^{2})$. A wire that is **neutral** in the lab, $\\lambda = 0$, carrying current $I$, is therefore **charged** in a frame moving along it:

$$\\lambda' = -\\frac{\\gamma vI}{c^{2}}.$$

The positive ions and the drifting electrons contract by different amounts. A charge moving alongside the wire at $v$ is at rest in that frame and feels only the electric field of $\\lambda'$; transformed back, this force is exactly $qvB$ with $B = \\mu_0 I/2\\pi s$. Magnetism is what electrostatics looks like from another frame.

> **Watch out.** The densities need the factor $\\gamma$ and $c^{2}$: $\\lambda'$ is tiny for everyday currents, yet it is the whole magnetic force.`,
    `电荷密度和电流密度组成一个**四维矢量** $J^{\\mu} = (c\\rho, J_x, J_y, J_z)$，变换方式与 $(ct, x, y, z)$ 相同。对沿 $x$ 以 $v$ 运动的参考系：

$$\\rho' = \\gamma\\left(\\rho - \\frac{vJ_x}{c^{2}}\\right), \\qquad J_x' = \\gamma\\left(J_x - v\\rho\\right).$$

对导线用线密度，$\\lambda' = \\gamma(\\lambda - vI/c^{2})$。所以在实验室中**中性**（$\\lambda = 0$）、载有电流 $I$ 的导线，在沿它运动的参考系中**带电**：

$$\\lambda' = -\\frac{\\gamma vI}{c^{2}}.$$

正离子和漂移的电子收缩的程度不同。沿导线以 $v$ 运动的电荷在该参考系中静止，只受 $\\lambda'$ 的电场作用；变换回实验室，这个力正好是 $qvB$，$B = \\mu_0 I/2\\pi s$。磁现象就是从另一个参考系看到的静电现象。

> **注意。** 密度变换中有 $\\gamma$ 和 $c^{2}$：日常电流的 $\\lambda'$ 极小，却是磁力的全部来源。`,
  ),
  wireCases,
  ([I, b]) => {
    const g = gammaOf(b);
    const lam = (g * b * C_LIGHT * I) / C_LIGHT ** 2;
    return {
      prompt: t(
        `A long straight wire is electrically neutral in the lab and carries a current of $${qv(I, "A")}$. What is the magnitude of its line charge density in a frame moving parallel to the wire at $${sh(b)}c$?`,
        `一根长直导线在实验室中呈电中性，载有 $${qv(I, "A")}$ 的电流。在平行于导线以 $${sh(b)}c$ 运动的参考系中，它的线电荷密度大小是多少？`,
      ),
      answer: lam,
      unit: "C/m",
      mistakes: [
        miss(lam / g, "The four-current transforms with the factor γ.", "四维电流的变换中有因子 γ。"),
        miss(lam * C_LIGHT, "ρ′ = γ(ρ − vJ/c²): the current is divided by c², not c.", "ρ′ = γ(ρ − vJ/c²)：电流要除以 c²，不是 c。"),
      ],
      reason: t(
        `$\\gamma = 1/\\sqrt{1 - ${sh(b)}^{2}} = ${sh(g, 4)}$ and $v = ${sh(b * C_LIGHT)}\\ \\mathrm{m/s}$, so
$$|\\lambda'| = \\frac{\\gamma vI}{c^{2}} = \\frac{${sh(g, 4)} \\times ${sh(b * C_LIGHT)} \\times ${sh(I)}}{(3.00 \\times 10^{8})^{2}} = ${qv(lam, "C/m")}.$$`,
        `$\\gamma = 1/\\sqrt{1 - ${sh(b)}^{2}} = ${sh(g, 4)}$，$v = ${sh(b * C_LIGHT)}\\ \\mathrm{m/s}$，所以
$$|\\lambda'| = \\frac{\\gamma vI}{c^{2}} = \\frac{${sh(g, 4)} \\times ${sh(b * C_LIGHT)} \\times ${sh(I)}}{(3.00 \\times 10^{8})^{2}} = ${qv(lam, "C/m")}.$$`,
      ),
      check: t(
        "The charge is negative if the frame moves with the conventional current; tiny as it is, its electric field reproduces the magnetic force qvB. ✓",
        "若参考系沿电流方向运动，电荷为负；它虽然极小，其电场却正好给出磁力 qvB。✓",
      ),
    };
  },
);

/** currentCases are a charge density in µC/m³, a current density along x in A/m², and a frame's speed along x as a fraction of c. */
const currentCases = [
  [2, 300, 0.5],
  [5, 900, 0.6],
  [1, 240, 0.8],
  [4, -600, 0.3],
  [3, 450, 0.9],
  [8, 1200, 0.2],
  [6, 600, 0.6],
  [1.5, 360, 0.4],
  [2.5, -150, 0.7],
  [7, 1800, 0.75],
  [9, 2400, 0.1],
  [1.2, 270, 0.95],
] as const;

const fourCurrentKP = quantityKP(
  "transforming-the-four-current",
  t("Transforming charge and current density", "电荷密度和电流密度的变换"),
  t(
    `Because $J^{\\mu} = (c\\rho, \\mathbf J)$ is a four-vector, the charge density seen from a frame moving at $v$ along $x$ is

$$\\rho' = \\gamma\\left(\\rho - \\frac{vJ_x}{c^{2}}\\right).$$

Two effects combine. A charge distribution at rest looks denser by $\\gamma$, through length contraction. And charges that are moving get their density mixed with the current, just as time mixes with space. The equation of continuity, $\\partial\\rho/\\partial t + \\nabla\\cdot\\mathbf J = 0$, becomes $\\partial_{\\mu}J^{\\mu} = 0$, true in every frame: charge is conserved, and the same everywhere.

> **Watch out.** Use the current density in the original frame, with its sign: a current against the motion of the frame raises $\\rho'$.`,
    `因为 $J^{\\mu} = (c\\rho, \\mathbf J)$ 是四维矢量，沿 $x$ 以 $v$ 运动的参考系中看到的电荷密度为

$$\\rho' = \\gamma\\left(\\rho - \\frac{vJ_x}{c^{2}}\\right).$$

两种效应合在一起：静止的电荷分布因长度收缩显得密 $\\gamma$ 倍；运动的电荷则使密度和电流混合，就像时间与空间混合一样。连续性方程 $\\partial\\rho/\\partial t + \\nabla\\cdot\\mathbf J = 0$ 写成 $\\partial_{\\mu}J^{\\mu} = 0$，在每个参考系中都成立：电荷守恒，处处如此。

> **注意。** 要用原参考系中带符号的电流密度：电流与参考系运动方向相反时，$\\rho'$ 会增大。`,
  ),
  currentCases,
  ([rho, J, b]) => {
    const g = gammaOf(b);
    const jc = (J / C_LIGHT) * 1e6;
    const r2 = g * (rho - b * jc);
    return {
      prompt: t(
        `In the lab a region has charge density $\\rho = ${qv(rho, "µC/m^3")}$ and current density $J_x = ${qv(J, "A/m^2")}$. Find the charge density in a frame moving at $${sh(b)}c$ along $+x$.`,
        `在实验室中某区域的电荷密度 $\\rho = ${qv(rho, "µC/m^3")}$，电流密度 $J_x = ${qv(J, "A/m^2")}$。求沿 $+x$ 以 $${sh(b)}c$ 运动的参考系中的电荷密度。`,
      ),
      answer: r2,
      unit: "µC/m^3",
      mistakes: [
        miss(
          g * rho,
          "Moving charges mix with the current: subtract vJ_x/c² before multiplying by γ.",
          "运动电荷与电流混合：先减去 vJ_x/c² 再乘以 γ。",
        ),
        miss(rho - b * jc, "Multiply by γ: the four-current transforms like (ct, x).", "要乘以 γ：四维电流像 (ct, x) 那样变换。"),
        miss(g * (rho + b * jc), "The sign is minus: ρ′ = γ(ρ − vJ_x/c²).", "符号为负：ρ′ = γ(ρ − vJ_x/c²)。"),
      ],
      reason: t(
        `$vJ_x/c^{2} = ${sh(b)} \\times ${sh(J)}/(3.00 \\times 10^{8}) = ${sh(b * jc)}\\ \\mu\\mathrm{C/m^{3}}$ and $\\gamma = ${sh(g, 4)}$, so
$$\\rho' = ${sh(g, 4)} \\times \\left(${sh(rho)} - ${sh(b * jc)}\\right) = ${qv(r2, "µC/m^3")}.$$`,
        `$vJ_x/c^{2} = ${sh(b)} \\times ${sh(J)}/(3.00 \\times 10^{8}) = ${sh(b * jc)}\\ \\mu\\mathrm{C/m^{3}}$，$\\gamma = ${sh(g, 4)}$，所以
$$\\rho' = ${sh(g, 4)} \\times \\left(${sh(rho)} - ${sh(b * jc)}\\right) = ${qv(r2, "µC/m^3")}.$$`,
      ),
      check: t(
        `The interval $(c\\rho)^{2} - J^{2}$ is the same in both frames, as for any four-vector. ✓`,
        `与任何四维矢量一样，$(c\\rho)^{2} - J^{2}$ 在两个参考系中相同。✓`,
      ),
    };
  },
);

/** tensorCases are the tensor (F or its dual G), the indices μ and ν, E in V/m and B in mT. */
const tensorCases: readonly (readonly ["F" | "G", number, number, readonly [number, number, number], readonly [number, number, number]])[] =
  [
    ["F", 0, 2, [6e5, -3e5, 9e5], [2, -1, 4]],
    ["F", 1, 2, [3e5, 6e5, -1.5e5], [-3, 5, 1.5]],
    ["F", 1, 3, [-9e5, 3e5, 6e5], [1, 2.5, -2]],
    ["F", 2, 0, [1.2e6, 4.5e5, -3e5], [0.5, 2, 3]],
    ["F", 3, 1, [3e5, -6e5, 1.5e5], [4, -1.5, 2]],
    ["F", 2, 3, [6e5, 1.5e5, -9e5], [-2.5, 1, 3]],
    ["G", 0, 1, [-3e5, 9e5, 6e5], [3.5, -2, 1]],
    ["G", 1, 3, [6e5, -1.2e6, 3e5], [2, 1, -1]],
    ["G", 2, 3, [-7.5e5, 3e5, 1.5e5], [1, -3, 2]],
    ["F", 3, 0, [1.5e5, 3e5, -6e5], [2, 2, -4]],
    ["G", 2, 1, [9e5, -3e5, 4.5e5], [-1, 3, 2.5]],
    ["G", 3, 2, [-4.5e5, 6e5, 3e5], [5, -2, 1]],
  ];

/** fieldTensor builds F^{μν} (or its dual G^{μν}) in mT from E in V/m and B in mT. */
const fieldTensor = (which: "F" | "G", e: readonly [number, number, number], bm: readonly [number, number, number]): number[][] => {
  const [ex, ey, ez] = e.map((x) => (x / C_LIGHT) * 1e3) as [number, number, number];
  const [bx, by, bz] = bm;
  const up =
    which === "F"
      ? [
          [0, ex, ey, ez],
          [0, 0, bz, -by],
          [0, 0, 0, bx],
        ]
      : [
          [0, bx, by, bz],
          [0, 0, ez, -ey],
          [0, 0, 0, ex],
        ];
  const m = [0, 1, 2, 3].map(() => [0, 0, 0, 0]);
  for (let i = 0; i < 3; i++) {
    for (let j = i + 1; j < 4; j++) {
      const v = up[i]?.[j] ?? 0;
      (m[i] as number[])[j] = v;
      (m[j] as number[])[i] = -v;
    }
  }
  return m;
};

const tensorKP = quantityKP(
  "components-of-the-field-tensor",
  t("Components of the field tensor", "场张量的分量"),
  t(
    `$\\mathbf E$ and $\\mathbf B$ are not separate vectors in relativity but the six components of one antisymmetric **field tensor** (Griffiths' convention, $\\mu, \\nu = 0, 1, 2, 3$):

$$F^{\\mu\\nu} = \\begin{pmatrix} 0 & E_x/c & E_y/c & E_z/c \\\\ -E_x/c & 0 & B_z & -B_y \\\\ -E_y/c & -B_z & 0 & B_x \\\\ -E_z/c & B_y & -B_x & 0 \\end{pmatrix}.$$

The **dual tensor** $G^{\\mu\\nu}$ is the same with $\\mathbf E/c \\to \\mathbf B$ and $\\mathbf B \\to -\\mathbf E/c$: its top row is $(0, B_x, B_y, B_z)$ and $G^{12} = E_z/c$, $G^{13} = -E_y/c$, $G^{23} = E_x/c$. Maxwell's equations become $\\partial_\\nu F^{\\mu\\nu} = \\mu_0 J^{\\mu}$ and $\\partial_\\nu G^{\\mu\\nu} = 0$, and the fields transform as $F'^{\\mu\\nu} = \\Lambda^{\\mu}{}_{\\lambda}\\Lambda^{\\nu}{}_{\\sigma}F^{\\lambda\\sigma}$.

> **Watch out.** The tensor is antisymmetric: $F^{\\nu\\mu} = -F^{\\mu\\nu}$, so swapping the indices flips the sign.`,
    `在相对论中 $\\mathbf E$ 和 $\\mathbf B$ 不是两个独立的矢量，而是一个反对称**场张量**的六个分量（格里菲斯的约定，$\\mu, \\nu = 0, 1, 2, 3$）：

$$F^{\\mu\\nu} = \\begin{pmatrix} 0 & E_x/c & E_y/c & E_z/c \\\\ -E_x/c & 0 & B_z & -B_y \\\\ -E_y/c & -B_z & 0 & B_x \\\\ -E_z/c & B_y & -B_x & 0 \\end{pmatrix}.$$

**对偶张量** $G^{\\mu\\nu}$ 把 $\\mathbf E/c \\to \\mathbf B$、$\\mathbf B \\to -\\mathbf E/c$：第一行为 $(0, B_x, B_y, B_z)$，且 $G^{12} = E_z/c$，$G^{13} = -E_y/c$，$G^{23} = E_x/c$。麦克斯韦方程组成为 $\\partial_\\nu F^{\\mu\\nu} = \\mu_0 J^{\\mu}$ 和 $\\partial_\\nu G^{\\mu\\nu} = 0$，场按 $F'^{\\mu\\nu} = \\Lambda^{\\mu}{}_{\\lambda}\\Lambda^{\\nu}{}_{\\sigma}F^{\\lambda\\sigma}$ 变换。

> **注意。** 张量是反对称的：$F^{\\nu\\mu} = -F^{\\mu\\nu}$，交换指标要变号。`,
  ),
  tensorCases,
  ([which, mu, nu, e, bm]) => {
    const v = fieldTensor(which, e, bm)[mu]?.[nu] ?? 0;
    const other = fieldTensor(which === "F" ? "G" : "F", e, bm)[mu]?.[nu] ?? 0;
    const name = which === "F" ? "F" : "G";
    const vec = (x: readonly number[], unit: string): string => `(${x.map((y) => sh(y)).join(", ")})\\ \\mathrm{${unit}}`;
    return {
      prompt: t(
        `In some frame $\\mathbf E = ${vec(e, "V/m")}$ and $\\mathbf B = ${vec(bm, "mT")}$. Using Griffiths' convention, find the component $${name}^{${mu}${nu}}$ of the ${which === "F" ? "field tensor" : "dual field tensor"}, in mT.`,
        `某参考系中 $\\mathbf E = ${vec(e, "V/m")}$，$\\mathbf B = ${vec(bm, "mT")}$。按格里菲斯的约定，求${which === "F" ? "场张量" : "对偶场张量"}的分量 $${name}^{${mu}${nu}}$，以 mT 为单位。`,
      ),
      answer: v,
      unit: "mT",
      mistakes: [
        miss(
          -v,
          "The tensor is antisymmetric: mind the order of the indices and the signs in the matrix.",
          "张量是反对称的：注意指标的顺序和矩阵中的符号。",
        ),
        miss(
          other,
          which === "F"
            ? "That entry belongs to the dual G; F has E/c in its first row."
            : "That entry belongs to F; the dual G has B in its first row.",
          which === "F" ? "这是对偶张量 G 的分量；F 的第一行是 E/c。" : "这是 F 的分量；对偶张量 G 的第一行是 B。",
        ),
      ],
      reason: t(
        `Reading row $${mu}$, column $${nu}$ of $${name}^{\\mu\\nu}$, with $\\mathbf E/c = ${vec(
          e.map((x) => (x / C_LIGHT) * 1e3),
          "mT",
        )}$: $${name}^{${mu}${nu}} = ${qv(v, "mT")}$.`,
        `读 $${name}^{\\mu\\nu}$ 的第 $${mu}$ 行第 $${nu}$ 列，其中 $\\mathbf E/c = ${vec(
          e.map((x) => (x / C_LIGHT) * 1e3),
          "mT",
        )}$：$${name}^{${mu}${nu}} = ${qv(v, "mT")}$。`,
      ),
      check: t(
        `Swapping the indices would give $${sh(-v)}\\ \\mathrm{mT}$, the opposite sign. ✓`,
        `交换指标将得到 $${sh(-v)}\\ \\mathrm{mT}$，符号相反。✓`,
      ),
    };
  },
);

export const theFieldTensorAndTheFourCurrent: TopicDef = {
  id: "the-field-tensor-and-the-four-current",
  title: t("The Field Tensor and the Four-Current", "场张量与四维电流"),
  summary: t(
    "Transform charge and current densities as the four-vector J^μ = (cρ, J), see magnetism as electrostatics in a moving frame, and read E and B from the field tensor F^μν and its dual.",
    "把电荷密度和电流密度作为四维矢量 J^μ = (cρ, J) 来变换，把磁现象看作运动参考系中的静电现象，并从场张量 F^μν 及其对偶张量中读出 E 和 B。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["relativistic-transformation-of-fields"],
  encompasses: [],
  intro: t(
    "Electrodynamics was relativistic before relativity. Charge and current density combine into one four-vector, the electric and magnetic fields into one tensor, and a current-carrying wire that is neutral in the lab is charged in a moving frame: the magnetic force is the electric force seen from somewhere else.",
    "电动力学在相对论之前就已经是相对论性的。电荷密度和电流密度组成一个四维矢量，电场和磁场组成一个张量；在实验室中中性的载流导线在运动参考系中带电：磁力就是从另一处看到的电力。",
  ),
  knowledgePoints: [wireKP, fourCurrentKP, tensorKP],
};

// Symmetries and conservation laws in quantum mechanics

/** ParityKind tells whether parity alone forces a matrix element to vanish. */
type ParityKind = "zero" | "allowed";

/** parityCats name the two outcomes of the parity test. */
const parityCats: Record<ParityKind, Category> = {
  zero: {
    name: t("Zero by parity", "由宇称可知为零"),
    not: t("Parity forces a zero only when the whole integrand is odd.", "只有整个被积函数为奇函数时，宇称才使它为零。"),
  },
  allowed: {
    name: t("Not ruled out by parity", "宇称不能排除"),
    not: t("When the integrand is odd, the integral over all space vanishes.", "被积函数为奇函数时，对全空间的积分为零。"),
  },
};

/** parityCases are matrix elements to be tested by parity. */
const parityCases: readonly Case<ParityKind>[] = [
  {
    q: t(
      "Harmonic oscillator: is $\\langle 0|\\hat x|1\\rangle$ zero by parity?",
      "谐振子：$\\langle 0|\\hat x|1\\rangle$ 是否由宇称可知为零？",
    ),
    k: "allowed",
    reason: t(
      "$\\psi_0$ is even, $x$ odd, $\\psi_1$ odd: the integrand is even, so parity allows it.",
      "$\\psi_0$ 为偶，$x$ 为奇，$\\psi_1$ 为奇：被积函数为偶，宇称允许。",
    ),
  },
  {
    q: t(
      "Harmonic oscillator: is $\\langle 0|\\hat x|2\\rangle$ zero by parity?",
      "谐振子：$\\langle 0|\\hat x|2\\rangle$ 是否由宇称可知为零？",
    ),
    k: "zero",
    reason: t(
      "Both states are even and $x$ is odd: the integrand is odd, so the element vanishes.",
      "两个态都为偶，$x$ 为奇：被积函数为奇，矩阵元为零。",
    ),
  },
  {
    q: t(
      "Harmonic oscillator: is $\\langle 1|\\hat x^{2}|3\\rangle$ zero by parity?",
      "谐振子：$\\langle 1|\\hat x^{2}|3\\rangle$ 是否由宇称可知为零？",
    ),
    k: "allowed",
    reason: t("Both states are odd and $x^{2}$ is even: the integrand is even.", "两个态都为奇，$x^{2}$ 为偶：被积函数为偶。"),
  },
  {
    q: t(
      "Harmonic oscillator: is $\\langle 0|\\hat x^{2}|1\\rangle$ zero by parity?",
      "谐振子：$\\langle 0|\\hat x^{2}|1\\rangle$ 是否由宇称可知为零？",
    ),
    k: "zero",
    reason: t("Even times even times odd is odd: the element vanishes.", "偶乘偶乘奇为奇：矩阵元为零。"),
  },
  {
    q: t(
      "Harmonic oscillator: is $\\langle 2|\\hat p|3\\rangle$ zero by parity?",
      "谐振子：$\\langle 2|\\hat p|3\\rangle$ 是否由宇称可知为零？",
    ),
    k: "allowed",
    reason: t(
      "$\\hat p$ is odd under parity, like $\\hat x$; between states of opposite parity it is allowed.",
      "$\\hat p$ 与 $\\hat x$ 一样在宇称下为奇；在宇称相反的态之间允许。",
    ),
  },
  {
    q: t(
      "Harmonic oscillator: is $\\langle 1|\\hat p|3\\rangle$ zero by parity?",
      "谐振子：$\\langle 1|\\hat p|3\\rangle$ 是否由宇称可知为零？",
    ),
    k: "zero",
    reason: t("Both states are odd and $\\hat p$ is odd: the element vanishes.", "两个态都为奇，$\\hat p$ 为奇：矩阵元为零。"),
  },
  {
    q: t("Hydrogen: is $\\langle 100|z|200\\rangle$ zero by parity?", "氢原子：$\\langle 100|z|200\\rangle$ 是否由宇称可知为零？"),
    k: "zero",
    reason: t(
      "Both states have $l = 0$, parity $(-1)^{0} = +1$, and $z$ is odd: zero. This is why 2s cannot decay to 1s by a dipole photon.",
      "两个态都是 $l = 0$，宇称 $(-1)^{0} = +1$，而 $z$ 为奇：为零。所以 2s 不能通过偶极光子衰变到 1s。",
    ),
  },
  {
    q: t("Hydrogen: is $\\langle 100|z|210\\rangle$ zero by parity?", "氢原子：$\\langle 100|z|210\\rangle$ 是否由宇称可知为零？"),
    k: "allowed",
    reason: t(
      "Parity $(-1)^{l}$: $+1$ for $l = 0$, $-1$ for $l = 1$; with odd $z$ the integrand is even.",
      "宇称 $(-1)^{l}$：$l = 0$ 为 $+1$，$l = 1$ 为 $-1$；乘以奇的 $z$，被积函数为偶。",
    ),
  },
  {
    q: t("Hydrogen: is $\\langle 210|z|320\\rangle$ zero by parity?", "氢原子：$\\langle 210|z|320\\rangle$ 是否由宇称可知为零？"),
    k: "allowed",
    reason: t("$l = 1$ is odd and $l = 2$ even; with odd $z$ the product is even.", "$l = 1$ 为奇，$l = 2$ 为偶；乘以奇的 $z$，乘积为偶。"),
  },
  {
    q: t(
      "Infinite well from $-a/2$ to $a/2$: is $\\langle \\psi_1|\\hat x|\\psi_2\\rangle$ zero by parity?",
      "从 $-a/2$ 到 $a/2$ 的无限深势阱：$\\langle \\psi_1|\\hat x|\\psi_2\\rangle$ 是否由宇称可知为零？",
    ),
    k: "allowed",
    reason: t(
      "About the centre $\\psi_1$ is even (a cosine) and $\\psi_2$ odd (a sine): allowed.",
      "相对中心，$\\psi_1$ 为偶（余弦），$\\psi_2$ 为奇（正弦）：允许。",
    ),
  },
  {
    q: t(
      "Infinite well from $-a/2$ to $a/2$: is $\\langle \\psi_1|\\hat x|\\psi_3\\rangle$ zero by parity?",
      "从 $-a/2$ 到 $a/2$ 的无限深势阱：$\\langle \\psi_1|\\hat x|\\psi_3\\rangle$ 是否由宇称可知为零？",
    ),
    k: "zero",
    reason: t(
      "$\\psi_1$ and $\\psi_3$ are both even about the centre and $x$ is odd: zero.",
      "$\\psi_1$ 和 $\\psi_3$ 相对中心都为偶，$x$ 为奇：为零。",
    ),
  },
  {
    q: t(
      "Hydrogen's ground state in an electric field along $z$: is the first-order shift $\\langle 100|e\\mathcal E z|100\\rangle$ zero by parity?",
      "处在沿 $z$ 的电场中的氢原子基态：一级能移 $\\langle 100|e\\mathcal E z|100\\rangle$ 是否由宇称可知为零？",
    ),
    k: "zero",
    reason: t(
      "$|\\psi_{100}|^{2}$ is even and $z$ odd: no first-order Stark shift.",
      "$|\\psi_{100}|^{2}$ 为偶，$z$ 为奇：没有一级斯塔克效应。",
    ),
  },
];

const parityKP: KnowledgePointDef = {
  id: "parity-selection-rules",
  title: t("Parity and vanishing matrix elements", "宇称与为零的矩阵元"),
  explanation: t(
    `The **parity operator** reflects through the origin: $\\hat\\Pi\\,\\psi(\\mathbf r) = \\psi(-\\mathbf r)$. Its eigenvalues are $\\pm1$: even and odd functions. When the potential is symmetric, $V(-\\mathbf r) = V(\\mathbf r)$, $\\hat\\Pi$ commutes with $\\hat H$ and the stationary states can be chosen even or odd:

- oscillator and centred well: $\\psi_n$ has parity $(-1)^{n}$ (counting the oscillator from $n = 0$, the well from $n = 1$ with parity $(-1)^{n+1}$);
- central potentials: $\\psi_{nlm}$ has parity $(-1)^{l}$.

Operators have parity too: $\\hat{\\mathbf r}$ and $\\hat{\\mathbf p}$ are odd, $x^{2}$ and $\\hat{\\mathbf L}$ are even. A matrix element $\\langle a|\\hat O|b\\rangle$ is an integral over all space; if the product of the three parities is $-1$ the integrand is odd and the element is zero. This gives the **Laporte rule**: dipole transitions connect states of opposite parity.

> **Watch out.** Parity can force a zero, never a nonzero: an allowed element may still vanish for another reason, such as $\\Delta m$.`,
    `**宇称算符**作关于原点的反射：$\\hat\\Pi\\,\\psi(\\mathbf r) = \\psi(-\\mathbf r)$。它的本征值为 $\\pm1$：偶函数和奇函数。势对称时，$V(-\\mathbf r) = V(\\mathbf r)$，$\\hat\\Pi$ 与 $\\hat H$ 对易，定态可以取为偶或奇：

- 谐振子和中心对称的势阱：谐振子 $\\psi_n$（从 $n = 0$ 数起）的宇称为 $(-1)^{n}$，势阱从 $n = 1$ 数起，宇称为 $(-1)^{n+1}$；
- 中心势：$\\psi_{nlm}$ 的宇称为 $(-1)^{l}$。

算符也有宇称：$\\hat{\\mathbf r}$ 和 $\\hat{\\mathbf p}$ 为奇，$x^{2}$ 和 $\\hat{\\mathbf L}$ 为偶。矩阵元 $\\langle a|\\hat O|b\\rangle$ 是对全空间的积分；三者宇称之积为 $-1$ 时被积函数为奇，矩阵元为零。这就是**拉波特定则**：偶极跃迁只连接宇称相反的态。

> **注意。** 宇称只能断定为零，不能断定不为零：宇称允许的矩阵元仍可能因别的原因（如 $\\Delta m$）为零。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      parityCats,
      parityCases,
      t(
        "Multiply the parities of the two states and the operator; −1 means the integrand is odd and the element is zero. ✓",
        "把两个态和算符的宇称相乘；乘积为 −1 时被积函数为奇，矩阵元为零。✓",
      ),
    ),
};

/** ConservedKind tells whether an observable is conserved. */
type ConservedKind = "yes" | "no";

/** conservedCats name the two outcomes. */
const conservedCats: Record<ConservedKind, Category> = {
  yes: {
    name: t("Conserved", "守恒"),
    not: t(
      "An observable is conserved only if it commutes with a time-independent Hamiltonian.",
      "只有与不含时的哈密顿量对易的可观测量才守恒。",
    ),
  },
  no: {
    name: t("Not conserved", "不守恒"),
    not: t("If the observable commutes with H, its expectation value never changes.", "若可观测量与 H 对易，它的期望值永不改变。"),
  },
};

/** conservedCases are observables with Hamiltonians, to be sorted by whether they are conserved. */
const conservedCases: readonly Case<ConservedKind>[] = [
  {
    q: t("Is the momentum $\\hat p$ of a free particle conserved?", "自由粒子的动量 $\\hat p$ 守恒吗？"),
    k: "yes",
    reason: t("$H = p^{2}/2m$ commutes with $p$: space is the same everywhere.", "$H = p^{2}/2m$ 与 $p$ 对易：空间处处相同。"),
  },
  {
    q: t("Is the momentum $\\hat p$ of a harmonic oscillator conserved?", "谐振子的动量 $\\hat p$ 守恒吗？"),
    k: "no",
    reason: t(
      "$[\\tfrac12 m\\omega^{2}x^{2}, p] = i\\hbar m\\omega^{2}x \\ne 0$: the potential breaks translation symmetry.",
      "$[\\tfrac12 m\\omega^{2}x^{2}, p] = i\\hbar m\\omega^{2}x \\ne 0$：势破坏了平移对称性。",
    ),
  },
  {
    q: t(
      "In a potential $V(y)$ that depends only on $y$, is $\\hat p_x$ conserved?",
      "在只与 $y$ 有关的势 $V(y)$ 中，$\\hat p_x$ 守恒吗？",
    ),
    k: "yes",
    reason: t(
      "$V(y)$ commutes with $p_x = -i\\hbar\\,\\partial/\\partial x$: the system is symmetric under shifts along $x$.",
      "$V(y)$ 与 $p_x = -i\\hbar\\,\\partial/\\partial x$ 对易：系统沿 $x$ 平移对称。",
    ),
  },
  {
    q: t(
      "For a particle in any central potential $V(r)$, is $\\hat L_z$ conserved?",
      "在任意中心势 $V(r)$ 中，粒子的 $\\hat L_z$ 守恒吗？",
    ),
    k: "yes",
    reason: t(
      "Rotations leave $V(r)$ unchanged, so every component of $\\mathbf L$ commutes with $H$.",
      "转动不改变 $V(r)$，所以 $\\mathbf L$ 的每个分量都与 $H$ 对易。",
    ),
  },
  {
    q: t("For a particle in a central potential, is $\\hat L^{2}$ conserved?", "在中心势中，粒子的 $\\hat L^{2}$ 守恒吗？"),
    k: "yes",
    reason: t("$L^{2}$ commutes with the kinetic energy and with $V(r)$.", "$L^{2}$ 与动能和 $V(r)$ 都对易。"),
  },
  {
    q: t(
      "A hydrogen atom in a uniform magnetic field along $z$: is $\\hat L_z$ conserved?",
      "处在沿 $z$ 的均匀磁场中的氢原子：$\\hat L_z$ 守恒吗？",
    ),
    k: "yes",
    reason: t(
      "The field adds a term in $L_z$, which commutes with $L_z$; rotations about $z$ are still a symmetry.",
      "磁场增加了含 $L_z$ 的项，它与 $L_z$ 对易；绕 $z$ 轴的转动仍是对称操作。",
    ),
  },
  {
    q: t(
      "A hydrogen atom in a uniform magnetic field along $z$: is $\\hat L_x$ conserved?",
      "处在沿 $z$ 的均匀磁场中的氢原子：$\\hat L_x$ 守恒吗？",
    ),
    k: "no",
    reason: t(
      "$[L_z, L_x] = i\\hbar L_y \\ne 0$: the field picks out a direction, and $\\mathbf L$ precesses about it.",
      "$[L_z, L_x] = i\\hbar L_y \\ne 0$：磁场选定了方向，$\\mathbf L$ 绕它进动。",
    ),
  },
  {
    q: t(
      "An electron at rest in a magnetic field along $x$: is $\\hat S_z$ conserved?",
      "静止在沿 $x$ 的磁场中的电子：$\\hat S_z$ 守恒吗？",
    ),
    k: "no",
    reason: t(
      "$H \\propto S_x$ and $[S_x, S_z] \\ne 0$: the spin precesses about $x$, so $\\langle S_z\\rangle$ oscillates.",
      "$H \\propto S_x$，$[S_x, S_z] \\ne 0$：自旋绕 $x$ 进动，$\\langle S_z\\rangle$ 振荡。",
    ),
  },
  {
    q: t("A particle in a symmetric double well, $V(-x) = V(x)$: is parity conserved?", "在对称双势阱 $V(-x) = V(x)$ 中，宇称守恒吗？"),
    k: "yes",
    reason: t("A symmetric potential commutes with $\\hat\\Pi$: an even state stays even.", "对称势与 $\\hat\\Pi$ 对易：偶态始终是偶态。"),
  },
  {
    q: t(
      "A charged particle in a uniform electric field, $V = -q\\mathcal E x$: is parity conserved?",
      "带电粒子处在均匀电场中，$V = -q\\mathcal E x$：宇称守恒吗？",
    ),
    k: "no",
    reason: t(
      "$V$ is odd, so it does not commute with $\\hat\\Pi$; the field mixes even and odd states.",
      "$V$ 为奇函数，与 $\\hat\\Pi$ 不对易；电场使奇偶态混合。",
    ),
  },
  {
    q: t(
      "Hydrogen with spin–orbit coupling $\\propto \\mathbf L\\cdot\\mathbf S$: is the total $\\hat J_z$ conserved?",
      "考虑自旋–轨道耦合 $\\propto \\mathbf L\\cdot\\mathbf S$ 的氢原子：总的 $\\hat J_z$ 守恒吗？",
    ),
    k: "yes",
    reason: t(
      "$\\mathbf L\\cdot\\mathbf S$ is unchanged when orbit and spin are turned together, so $\\mathbf J$ commutes with it.",
      "轨道和自旋一起转动时 $\\mathbf L\\cdot\\mathbf S$ 不变，所以 $\\mathbf J$ 与它对易。",
    ),
  },
  {
    q: t(
      "Hydrogen with spin–orbit coupling $\\propto \\mathbf L\\cdot\\mathbf S$: is $\\hat L_z$ alone conserved?",
      "考虑自旋–轨道耦合 $\\propto \\mathbf L\\cdot\\mathbf S$ 的氢原子：单独的 $\\hat L_z$ 守恒吗？",
    ),
    k: "no",
    reason: t(
      "$[L_z, \\mathbf L\\cdot\\mathbf S] = i\\hbar(\\mathbf L\\times\\mathbf S)_z \\ne 0$: orbit and spin trade angular momentum.",
      "$[L_z, \\mathbf L\\cdot\\mathbf S] = i\\hbar(\\mathbf L\\times\\mathbf S)_z \\ne 0$：轨道和自旋交换角动量。",
    ),
  },
];

const conservedKP: KnowledgePointDef = {
  id: "conserved-quantities-and-symmetries",
  title: t("Symmetries and conserved quantities", "对称性与守恒量"),
  explanation: t(
    `By the generalized Ehrenfest theorem, for an observable $\\hat Q$ with no explicit time dependence,

$$\\frac{d}{dt}\\langle Q\\rangle = \\frac{i}{\\hbar}\\langle[\\hat H, \\hat Q]\\rangle.$$

If $[\\hat H, \\hat Q] = 0$, $\\langle Q\\rangle$ never changes, nor does the probability of each value of $Q$: $Q$ is **conserved**. Each symmetry of $\\hat H$ gives such an operator, as Noether's theorem does in classical mechanics:

| symmetry of $H$ | operator | conserved |
| :--- | :--- | :--- |
| translation | $e^{-ia\\hat p/\\hbar}$ | momentum |
| rotation | $e^{-i\\varphi\\hat L_z/\\hbar}$ | angular momentum |
| reflection | $\\hat\\Pi$ | parity |
| time translation | $e^{-it\\hat H/\\hbar}$ | energy |

> **Watch out.** A field or potential that picks out a direction breaks only the symmetries that move it: a field along $z$ keeps $L_z$ conserved but not $L_x$ or $L_y$.`,
    `由推广的埃伦费斯特定理，对不显含时间的可观测量 $\\hat Q$，

$$\\frac{d}{dt}\\langle Q\\rangle = \\frac{i}{\\hbar}\\langle[\\hat H, \\hat Q]\\rangle.$$

若 $[\\hat H, \\hat Q] = 0$，$\\langle Q\\rangle$ 永不改变，$Q$ 每个取值的概率也不变：$Q$ **守恒**。哈密顿量的每一种对称性都给出这样的算符，就像经典力学中的诺特定理：

| $H$ 的对称性 | 算符 | 守恒量 |
| :--- | :--- | :--- |
| 平移 | $e^{-ia\\hat p/\\hbar}$ | 动量 |
| 转动 | $e^{-i\\varphi\\hat L_z/\\hbar}$ | 角动量 |
| 反射 | $\\hat\\Pi$ | 宇称 |
| 时间平移 | $e^{-it\\hat H/\\hbar}$ | 能量 |

> **注意。** 选定某个方向的场或势只破坏会移动它的那些对称性：沿 $z$ 的场使 $L_z$ 仍守恒，但 $L_x$、$L_y$ 不守恒。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      conservedCats,
      conservedCases,
      t(
        "Ask whether the Hamiltonian is unchanged by the transformation the observable generates; if so, they commute and the observable is conserved. ✓",
        "看哈密顿量在该可观测量生成的变换下是否不变；若不变，二者对易，可观测量守恒。✓",
      ),
    ),
};

/** blochCases are the number N of atoms on a ring and the index n of a Bloch state. */
const blochCases = [
  [6, 1],
  [8, 3],
  [10, 7],
  [12, 5],
  [5, 2],
  [20, 13],
  [9, 4],
  [16, 10],
  [7, 3],
  [24, 5],
  [15, 11],
  [100, 30],
] as const;

const blochKP = quantityKP(
  "bloch-phase-from-the-translation-operator",
  t("Translations and Bloch's theorem", "平移与布洛赫定理"),
  t(
    `The **translation operator** $\\hat T(a)$ shifts a wave function, $\\hat T(a)\\psi(x) = \\psi(x - a)$, and equals $e^{-ia\\hat p/\\hbar}$: momentum generates translations. For a periodic potential, $V(x + a) = V(x)$, $\\hat T(a)$ commutes with $\\hat H$, so the stationary states can be eigenstates of $\\hat T$ too. Since $\\hat T$ preserves normalization its eigenvalues are phases, which gives **Bloch's theorem**:

$$\\psi(x + a) = e^{iqa}\\,\\psi(x).$$

On a ring of $N$ atoms, going round once must return the same function: $e^{iqNa} = 1$, so

$$qa = \\frac{2\\pi n}{N}, \\qquad n = 0, 1, \\ldots, N - 1,$$

and each band holds exactly $N$ states. Phases that differ by $2\\pi$ are the same, so $qa$ is usually taken between $-\\pi$ and $\\pi$ (the first Brillouin zone).

> **Watch out.** $n$ and $n - N$ give the same state; bring $qa$ back into $(-\\pi, \\pi]$ by subtracting $2\\pi$.`,
    `**平移算符** $\\hat T(a)$ 使波函数平移，$\\hat T(a)\\psi(x) = \\psi(x - a)$，且等于 $e^{-ia\\hat p/\\hbar}$：动量生成平移。对周期势 $V(x + a) = V(x)$，$\\hat T(a)$ 与 $\\hat H$ 对易，所以定态也可以取为 $\\hat T$ 的本征态。$\\hat T$ 保持归一化，本征值是相因子，这就是**布洛赫定理**：

$$\\psi(x + a) = e^{iqa}\\,\\psi(x).$$

在 $N$ 个原子组成的环上，绕一圈必须回到同一个函数：$e^{iqNa} = 1$，所以

$$qa = \\frac{2\\pi n}{N}, \\qquad n = 0, 1, \\ldots, N - 1,$$

每个能带恰好有 $N$ 个态。相差 $2\\pi$ 的相位相同，所以 $qa$ 通常取在 $-\\pi$ 与 $\\pi$ 之间（第一布里渊区）。

> **注意。** $n$ 和 $n - N$ 给出同一个态；减去 $2\\pi$ 把 $qa$ 移回 $(-\\pi, \\pi]$。`,
  ),
  blochCases,
  ([N, n]) => {
    const raw = (2 * Math.PI * n) / N;
    const phase = raw > Math.PI + 1e-9 ? raw - 2 * Math.PI : raw;
    return {
      prompt: t(
        `A ring of $${N}$ identical atoms is closed on itself. A Bloch state has $qa = 2\\pi \\times ${n}/${N}$ as first written. Give its phase $qa$ in the first Brillouin zone, between $-\\pi$ and $\\pi$.`,
        `$${N}$ 个相同原子首尾相接成环。某布洛赫态最初写作 $qa = 2\\pi \\times ${n}/${N}$。给出它在第一布里渊区（$-\\pi$ 与 $\\pi$ 之间）的相位 $qa$。`,
      ),
      answer: phase,
      unit: "rad",
      mistakes: [
        miss(
          raw,
          "The phase is defined only up to 2π: subtract 2π to bring it between −π and π.",
          "相位只确定到相差 2π：减去 2π，把它移到 −π 与 π 之间。",
        ),
        miss(
          raw / 2,
          "Going round the ring gives e^{iqNa} = 1, so qa = 2πn/N, not πn/N.",
          "绕环一圈 e^{iqNa} = 1，所以 qa = 2πn/N，不是 πn/N。",
        ),
        miss(
          -raw,
          "Bring the phase into the zone by subtracting 2π, not by changing its sign.",
          "要减去 2π 把相位移入布里渊区，而不是改变符号。",
        ),
      ],
      reason: t(
        `$qa = 2\\pi \\times ${n}/${N} = ${sh(raw)}\\ \\mathrm{rad}$${raw > Math.PI + 1e-9 ? `, more than $\\pi$; subtracting $2\\pi$ gives $${sh(phase)}\\ \\mathrm{rad}$, the same state as $n = ${n - N}$` : ", already between −π and π"}.`,
        `$qa = 2\\pi \\times ${n}/${N} = ${sh(raw)}\\ \\mathrm{rad}$${raw > Math.PI + 1e-9 ? `，大于 $\\pi$；减去 $2\\pi$ 得 $${sh(phase)}\\ \\mathrm{rad}$，与 $n = ${n - N}$ 是同一个态` : "，已在 −π 与 π 之间"}。`,
      ),
      check: t(
        `$e^{iqNa} = e^{i \\times ${N} \\times ${sh(phase)}} = 1$, as going round the ring requires. ✓`,
        `$e^{iqNa} = e^{i \\times ${N} \\times ${sh(phase)}} = 1$，符合绕环一圈的要求。✓`,
      ),
    };
  },
);

export const symmetriesAndConservationLawsInQuantumMechanics: TopicDef = {
  id: "symmetries-and-conservation-laws-in-quantum-mechanics",
  title: t("Symmetries and Conservation Laws in Quantum Mechanics", "量子力学中的对称性与守恒定律"),
  summary: t(
    "Use parity to find matrix elements that vanish, tell conserved observables by whether they commute with H, and find Bloch phases from the translation operator.",
    "用宇称判断为零的矩阵元，用是否与 H 对易判断守恒的可观测量，并由平移算符求布洛赫相位。",
  ),
  strand: "modern",
  prerequisites: ["quantum-measurement-and-generalized-uncertainty", "orbital-angular-momentum"],
  encompasses: [],
  intro: t(
    "Every symmetry of a Hamiltonian is an operator that commutes with it, and every such operator is a conserved quantity: translations give momentum, rotations angular momentum, reflections parity. Symmetry also tells, before any integral is done, which matrix elements must vanish.",
    "哈密顿量的每一种对称性都是一个与它对易的算符，每个这样的算符都是一个守恒量：平移给出动量，转动给出角动量，反射给出宇称。对称性还能在做任何积分之前告诉我们哪些矩阵元必为零。",
  ),
  knowledgePoints: [parityKP, conservedKP, blochKP],
};

// Phase diagrams of mixtures

/** mixCases are an amount in mol, the mole fraction of one component and a temperature in K. */
const mixCases = [
  [1, 0.5, 300],
  [2, 0.3, 350],
  [0.5, 0.1, 400],
  [3, 0.25, 298],
  [1.5, 0.6, 500],
  [4, 0.05, 320],
  [2.5, 0.45, 280],
  [1, 0.2, 1000],
  [0.8, 0.7, 450],
  [5, 0.15, 310],
  [2, 0.9, 600],
  [1.2, 0.35, 1200],
] as const;

const mixKP = quantityKP(
  "free-energy-of-mixing",
  t("The free energy of mixing", "混合自由能"),
  t(
    `Mixing $n$ moles of two ideal components, in mole fractions $x$ and $1 - x$, raises the entropy by $\\Delta S_{\\text{mix}} = -nR\\left[x\\ln x + (1 - x)\\ln(1 - x)\\right]$ and, with no change of energy, lowers the Gibbs free energy by

$$-\\Delta G_{\\text{mix}} = -nRT\\left[x\\ln x + (1 - x)\\ln(1 - x)\\right].$$

The curve $G(x)$ is therefore bowed downwards, steeply near $x = 0$ and $x = 1$: a little of anything always dissolves. Real mixtures add an energy of mixing; if unlike neighbours attract less than like ones, $G(x)$ can rise in the middle at low temperature and the mixture separates into two phases, whose compositions are found by a line touching the curve at two points.

> **Watch out.** Use natural logarithms, and both terms: $x\\ln x$ and $(1 - x)\\ln(1 - x)$ are both negative.`,
    `把 $n$ 摩尔两种理想组分按摩尔分数 $x$ 和 $1 - x$ 混合，熵增加 $\\Delta S_{\\text{mix}} = -nR\\left[x\\ln x + (1 - x)\\ln(1 - x)\\right]$；能量不变，吉布斯自由能减少

$$-\\Delta G_{\\text{mix}} = -nRT\\left[x\\ln x + (1 - x)\\ln(1 - x)\\right].$$

所以 $G(x)$ 曲线向下弯，在 $x = 0$ 和 $x = 1$ 附近很陡：任何物质总能溶解一点。实际混合物还有混合能；若异类近邻的吸引弱于同类，低温时 $G(x)$ 中部可以隆起，混合物分成两相，两相的组成由同时与曲线相切于两点的直线确定。

> **注意。** 用自然对数，且两项都要：$x\\ln x$ 和 $(1 - x)\\ln(1 - x)$ 都是负的。`,
  ),
  mixCases,
  ([n, x, T]) => {
    const s = x * Math.log(x) + (1 - x) * Math.log(1 - x);
    const dg = -n * R_GAS * T * s;
    return {
      prompt: t(
        `$${sh(n)}\\ \\mathrm{mol}$ of an ideal mixture with mole fractions $${sh(x)}$ and $${sh(1 - x)}$ is formed at $${qv(T, "K")}$. By how much is the Gibbs free energy lowered?`,
        `在 $${qv(T, "K")}$ 下形成 $${sh(n)}\\ \\mathrm{mol}$ 理想混合物，两种组分的摩尔分数为 $${sh(x)}$ 和 $${sh(1 - x)}$。吉布斯自由能降低了多少？`,
      ),
      answer: dg,
      unit: "J",
      mistakes: [
        miss(
          -n * R_GAS * T * x * Math.log(x),
          "Both components gain entropy: include (1 − x) ln(1 − x).",
          "两种组分的熵都增加：还要加上 (1 − x) ln(1 − x)。",
        ),
        miss(dg / Math.LN10, "Use natural logarithms.", "要用自然对数。"),
        miss(-R_GAS * T * s, "Multiply by the amount, n moles.", "要乘以物质的量 n。"),
      ],
      reason: t(
        `$x\\ln x + (1 - x)\\ln(1 - x) = ${sh(x)}\\ln ${sh(x)} + ${sh(1 - x)}\\ln ${sh(1 - x)} = ${sh(s, 4)}$, so
$$-\\Delta G_{\\text{mix}} = -${sh(n)} \\times 8.314 \\times ${sh(T)} \\times (${sh(s, 4)}) = ${qv(dg, "J")}.$$`,
        `$x\\ln x + (1 - x)\\ln(1 - x) = ${sh(x)}\\ln ${sh(x)} + ${sh(1 - x)}\\ln ${sh(1 - x)} = ${sh(s, 4)}$，所以
$$-\\Delta G_{\\text{mix}} = -${sh(n)} \\times 8.314 \\times ${sh(T)} \\times (${sh(s, 4)}) = ${qv(dg, "J")}.$$`,
      ),
      check: t(
        `The bracket is largest in size, $\\ln 2 = 0.693$, at $x = 0.5$; here it is $${sh(-s, 3)}$, no more. ✓`,
        `括号的绝对值在 $x = 0.5$ 时最大，为 $\\ln 2 = 0.693$；这里是 $${sh(-s, 3)}$，没有超过。✓`,
      ),
    };
  },
);

/** leverCases are the overall composition, the liquid's and the solid's, in percent of one component. */
const leverCases = [
  [40, 25, 60],
  [50, 30, 80],
  [35, 20, 45],
  [60, 45, 90],
  [20, 10, 35],
  [70, 55, 85],
  [30, 12, 50],
  [45, 40, 70],
  [55, 35, 62],
  [25, 5, 40],
  [65, 50, 95],
  [15, 8, 22],
] as const;

const leverKP = quantityKP(
  "the-lever-rule",
  t("The lever rule", "杠杆定则"),
  t(
    `On a binary phase diagram, a mixture of overall composition $x_0$ that falls between two phase boundaries at some temperature splits into two phases whose compositions are read off the ends of the horizontal **tie line**: liquid at $x_L$, solid at $x_S$. Conserving the amount of each component gives the **lever rule**:

$$f_L = \\frac{x_S - x_0}{x_S - x_L}, \\qquad f_S = \\frac{x_0 - x_L}{x_S - x_L}.$$

Like a lever balanced at $x_0$, each phase's share is the length of the **opposite** arm over the whole tie line: the closer $x_0$ is to $x_L$, the more liquid there is. With compositions in mole fractions the shares are in moles; with mass fractions, in mass.

> **Watch out.** The fraction of liquid uses the arm from $x_0$ to the **solid's** composition, not the arm next to the liquid.`,
    `在二元相图上，总组成为 $x_0$ 的混合物在某温度下若落在两条相界之间，就分成两相，两相的组成从水平**联结线**两端读出：液相 $x_L$，固相 $x_S$。由各组分的量守恒得**杠杆定则**：

$$f_L = \\frac{x_S - x_0}{x_S - x_L}, \\qquad f_S = \\frac{x_0 - x_L}{x_S - x_L}.$$

就像在 $x_0$ 处平衡的杠杆，每一相所占份额等于**对面**一段力臂与整条联结线之比：$x_0$ 越靠近 $x_L$，液相越多。组成用摩尔分数时，份额按摩尔计；用质量分数时按质量计。

> **注意。** 液相份额用的是从 $x_0$ 到**固相**组成的那一段，不是靠近液相的那一段。`,
  ),
  leverCases,
  ([x0, xl, xs]) => {
    const f = ((xs - x0) / (xs - xl)) * 100;
    return {
      prompt: t(
        `An alloy with $${x0}\\%$ of component B is held at a temperature where it is partly melted. The tie line meets the liquidus at $${xl}\\%$ B and the solidus at $${xs}\\%$ B. What percentage of the alloy (by mass, compositions in mass percent) is liquid?`,
        `含 B $${x0}\\%$ 的合金保持在部分熔化的温度。联结线与液相线交于 $${xl}\\%$ B，与固相线交于 $${xs}\\%$ B。合金中液相占百分之几（按质量计，组成为质量分数）？`,
      ),
      answer: f,
      unit: "%",
      mistakes: [
        miss(
          100 - f,
          "That is the solid's share: the liquid's uses the arm from x₀ to the solid's composition.",
          "这是固相的份额：液相份额用从 x₀ 到固相组成的那段力臂。",
        ),
        miss(((x0 - xl) / x0) * 100, "Divide by the whole tie line, x_S − x_L.", "要除以整条联结线 x_S − x_L。"),
      ],
      reason: t(
        `$$f_L = \\frac{x_S - x_0}{x_S - x_L} = \\frac{${xs} - ${x0}}{${xs} - ${xl}} = ${sh(f)}\\%.$$`,
        `$$f_L = \\frac{x_S - x_0}{x_S - x_L} = \\frac{${xs} - ${x0}}{${xs} - ${xl}} = ${sh(f)}\\%.$$`,
      ),
      check: t(
        `B balances: $${sh(f / 100)} \\times ${xl} + ${sh(1 - f / 100)} \\times ${xs} = ${sh((f / 100) * xl + (1 - f / 100) * xs)}\\%$, the overall composition. ✓`,
        `B 守恒：$${sh(f / 100)} \\times ${xl} + ${sh(1 - f / 100)} \\times ${xs} = ${sh((f / 100) * xl + (1 - f / 100) * xs)}\\%$，等于总组成。✓`,
      ),
    };
  },
);

/** eutecticCases are an alloy's name in both languages, its mass in g, its composition, and the compositions of the α phase, the eutectic and the β phase at the eutectic temperature, in mass percent of the second element. */
const eutecticCases = [
  ["lead–tin solder", "铅锡焊料", 200, 30, 18.3, 61.9, 97.8],
  ["lead–tin alloy", "铅锡合金", 150, 40, 18.3, 61.9, 97.8],
  ["lead–tin solder", "铅锡焊料", 500, 50, 18.3, 61.9, 97.8],
  ["lead–tin alloy", "铅锡合金", 300, 75, 18.3, 61.9, 97.8],
  ["lead–tin alloy", "铅锡合金", 100, 90, 18.3, 61.9, 97.8],
  ["aluminium–silicon casting alloy", "铝硅铸造合金", 400, 5, 1.65, 12.6, 99.98],
  ["aluminium–silicon casting alloy", "铝硅铸造合金", 250, 8, 1.65, 12.6, 99.98],
  ["aluminium–silicon casting alloy", "铝硅铸造合金", 120, 11, 1.65, 12.6, 99.98],
  ["aluminium–silicon piston alloy", "铝硅活塞合金", 600, 18, 1.65, 12.6, 99.98],
  ["silver–copper brazing alloy", "银铜钎焊合金", 80, 15, 8.8, 28.1, 92],
  ["silver–copper alloy", "银铜合金", 60, 50, 8.8, 28.1, 92],
  ["silver–copper alloy", "银铜合金", 50, 70, 8.8, 28.1, 92],
] as const;

/** eutecticSecond names the second element of each alloy family. */
const eutecticSecond = (name: string): [string, string] =>
  name.startsWith("lead") ? ["Sn", "Sn"] : name.startsWith("aluminium") ? ["Si", "Si"] : ["Cu", "Cu"];

/** curve samples a function of x from a to b at n + 1 points, for a line of a graph. */
const curve = (f: (x: number) => number, a: number, b: number, n = 24): [number, number][] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const x = a + ((b - a) * i) / n;
    return [x, f(x)];
  });

/**
 * eutecticFigure draws the lead–tin phase diagram above 150 °C: lead melts at 327 °C and tin at 232 °C, the liquidus
 * lines meet at the eutectic E, 61.9 % tin and 183 °C, and the eutectic line runs from α at 18.3 % to β at 97.8 %.
 */
const eutecticFigure: Figure = {
  svg: graph({ xMax: 100, xStep: 20, yMin: 150, yMax: 350, yStep: 50, xName: "w(Sn)/%", yName: "T/°C" }, [
    { kind: "line", points: curve((x) => 327 - 144 * (x / 61.9) ** 1.15, 0, 61.9), accent: true },
    { kind: "line", points: curve((x) => 232 - 49 * ((100 - x) / 38.1) ** 1.15, 61.9, 100), accent: true },
    { kind: "line", points: curve((x) => 327 - 144 * (x / 18.3), 0, 18.3, 4) },
    { kind: "line", points: curve((x) => 232 - 49 * ((100 - x) / 2.2), 97.8, 100, 4) },
    {
      kind: "line",
      points: [
        [18.3, 183],
        [97.8, 183],
      ],
    },
    {
      kind: "line",
      points: [
        [18.3, 183],
        [16.5, 165],
        [14.5, 150],
      ],
    },
    {
      kind: "line",
      points: [
        [97.8, 183],
        [98.3, 165],
        [98.6, 150],
      ],
    },
    { kind: "point", at: [61.9, 183], label: "E", dir: "n", accent: true },
    { kind: "label", at: [48, 290], text: "L", dir: "e" },
    { kind: "label", at: [19, 228], text: "α + L", dir: "e" },
    { kind: "label", at: [78, 197], text: "β + L", dir: "e" },
    { kind: "label", at: [1, 200], text: "α", dir: "e" },
    { kind: "label", at: [45, 162], text: "α + β", dir: "e" },
  ]),
  alt: t(
    "The phase diagram of lead–tin, temperature T in °C against the mass percent of tin. Lead melts at 327 °C and tin at 232 °C; the two liquidus lines fall from there to meet at the eutectic point E, 61.9 % tin and 183 °C. Above them is liquid L; between each liquidus line and the solid phase beside it are α + L and β + L; the horizontal eutectic line at 183 °C runs from α at 18.3 % to β at 97.8 %, and below it is α + β.",
    "铅锡相图：温度 T（°C）随锡的质量分数的变化。铅在 327 °C 熔化，锡在 232 °C 熔化；两条液相线从这两点下降，交于共晶点 E（含锡 61.9 %，183 °C）。液相线上方是液相 L；液相线与两侧固相之间分别是 α + L 和 β + L；183 °C 处的水平共晶线从含锡 18.3 % 的 α 延伸到 97.8 % 的 β，其下方是 α + β。",
  ),
};

const eutecticKP: KnowledgePointDef = {
  ...quantityKP(
    "solidifying-through-a-eutectic",
    t("Solidifying through a eutectic", "经过共晶点的凝固"),
    t(
      `Many alloys, such as lead–tin solder, have a **eutectic** phase diagram: two solid phases, $\\alpha$ and $\\beta$, each with little of the other element, and a liquid that stays liquid down to the lowest temperature, the **eutectic point**, at composition $x_E$.

{{figure 0}}

Cooling an alloy with $x_\\alpha < x_0 < x_E$, crystals of $\\alpha$ form first, and the remaining liquid grows richer in the second element until, just above the eutectic temperature, it reaches $x_E$. By the lever rule the liquid left is

$$m_L = m\\,\\frac{x_0 - x_\\alpha}{x_E - x_\\alpha},$$

and all of it then freezes at once, at constant temperature, into a fine mixture of $\\alpha$ and $\\beta$: the eutectic. For $x_E < x_0 < x_\\beta$, $\\beta$ forms first and $m_L = m\\,(x_\\beta - x_0)/(x_\\beta - x_E)$. An alloy of exactly the eutectic composition melts sharply at the lowest temperature, which is why it makes the best solder.

> **Watch out.** Decide first which side of the eutectic the alloy lies on: it tells which solid forms first and which arm of the lever to use.`,
      `许多合金（例如铅锡焊料）具有**共晶**相图：两种固相 $\\alpha$ 和 $\\beta$ 各自只含很少的另一种元素；液相在组成 $x_E$ 处一直保持液态，直到最低的温度，即**共晶点**。

{{figure 0}}

冷却 $x_\\alpha < x_0 < x_E$ 的合金时，先析出 $\\alpha$ 晶体，剩余液体中第二种元素越来越多，直到刚高于共晶温度时达到 $x_E$。由杠杆定则，剩下的液体为

$$m_L = m\\,\\frac{x_0 - x_\\alpha}{x_E - x_\\alpha},$$

然后它在恒温下一下子全部凝固成 $\\alpha$ 与 $\\beta$ 的细密混合物：共晶体。若 $x_E < x_0 < x_\\beta$，先析出 $\\beta$，$m_L = m\\,(x_\\beta - x_0)/(x_\\beta - x_E)$。恰为共晶组成的合金在最低温度下突然熔化，所以是最好的焊料。

> **注意。** 先判断合金在共晶点的哪一侧：这决定先析出哪种固相，以及用杠杆的哪一段。`,
    ),
    eutecticCases,
    ([en, zh, m, x0, xa, xe, xb]) => {
      const [el] = eutecticSecond(en);
      const left = x0 < xe;
      const ml = left ? (m * (x0 - xa)) / (xe - xa) : (m * (xb - x0)) / (xb - xe);
      const first = left ? "α" : "β";
      return {
        prompt: t(
          `A $${qv(m, "g")}$ ${en} with $${x0}\\%$ ${el} by mass cools slowly from the melt. At the eutectic temperature the α phase holds $${xa}\\%$ ${el}, the eutectic liquid $${xe}\\%$ and the β phase $${xb}\\%$. What mass of liquid is left just above the eutectic temperature, to freeze as eutectic?`,
          `$${qv(m, "g")}$ 含 ${el} $${x0}\\%$（质量分数）的${zh}从熔融状态缓慢冷却。共晶温度下 α 相含 ${el} $${xa}\\%$，共晶液体含 $${xe}\\%$，β 相含 $${xb}\\%$。刚高于共晶温度时还剩多少液体，将凝固为共晶体？`,
        ),
        answer: ml,
        unit: "g",
        mistakes: [
          miss(
            m - ml,
            "That is the mass of the first solid; the liquid's share uses the other arm of the lever.",
            "这是先析出固相的质量；液相份额用杠杆的另一段。",
          ),
          miss(
            (m * x0) / xe,
            "Use the lever rule between the solid and the eutectic, not a simple ratio of compositions.",
            "要在固相与共晶组成之间用杠杆定则，而不是简单的组成之比。",
          ),
          miss(
            left ? (m * (xb - x0)) / (xb - xe) : (m * (x0 - xa)) / (xe - xa),
            `This alloy lies on the ${left ? "α" : "β"} side of the eutectic, so ${first} forms first.`,
            `该合金在共晶点的 ${left ? "α" : "β"} 一侧，所以先析出 ${first}。`,
          ),
        ],
        reason: t(
          `$${x0}\\%$ is ${left ? "below" : "above"} the eutectic $${xe}\\%$, so ${first} crystals form first. Just above the eutectic temperature,
$$m_L = ${sh(m)} \\times \\frac{${left ? `${x0} - ${xa}` : `${xb} - ${x0}`}}{${left ? `${xe} - ${xa}` : `${xb} - ${xe}`}} = ${qv(ml, "g")}.$$`,
          `$${x0}\\%$ ${left ? "低于" : "高于"}共晶组成 $${xe}\\%$，所以先析出 ${first} 晶体。刚高于共晶温度时
$$m_L = ${sh(m)} \\times \\frac{${left ? `${x0} - ${xa}` : `${xb} - ${x0}`}}{${left ? `${xe} - ${xa}` : `${xb} - ${xe}`}} = ${qv(ml, "g")}.$$`,
        ),
        check: t(
          `${el} balances: $${sh(m - ml)}\\ \\mathrm{g}$ of ${first} at $${left ? xa : xb}\\%$ and $${sh(ml)}\\ \\mathrm{g}$ of liquid at $${xe}\\%$ hold $${sh(((m - ml) * (left ? xa : xb) + ml * xe) / 100)}\\ \\mathrm{g}$, the same as $${x0}\\%$ of $${sh(m)}\\ \\mathrm{g}$. ✓`,
          `${el} 守恒：$${sh(m - ml)}\\ \\mathrm{g}$ 含 $${left ? xa : xb}\\%$ 的 ${first} 与 $${sh(ml)}\\ \\mathrm{g}$ 含 $${xe}\\%$ 的液体共含 $${sh(((m - ml) * (left ? xa : xb) + ml * xe) / 100)}\\ \\mathrm{g}$，等于 $${sh(m)}\\ \\mathrm{g}$ 的 $${x0}\\%$。✓`,
        ),
      };
    },
  ),
  figures: [eutecticFigure],
};

export const phaseDiagramsOfMixtures: TopicDef = {
  id: "phase-diagrams-of-mixtures",
  title: t("Phase Diagrams of Mixtures", "混合物的相图"),
  summary: t(
    "Find the free energy of ideal mixing, read the shares of two phases with the lever rule, and follow an alloy as it freezes through a eutectic.",
    "求理想混合的自由能，用杠杆定则读出两相的份额，并追踪合金经过共晶点的凝固过程。",
  ),
  strand: "thermal",
  prerequisites: ["clausius-clapeyron-and-phase-diagrams"],
  encompasses: [],
  intro: t(
    "Solder, steel and salty ice all melt and freeze over a range of temperatures, not at one point. Their phase diagrams follow from the free energy of mixing: they tell which phases are present, what each is made of, and, through the lever rule, how much of each there is.",
    "焊料、钢和盐水冰都在一段温度范围内熔化和凝固，而不是在一个温度。它们的相图源于混合自由能：相图告诉我们有哪些相、各相的组成，并通过杠杆定则告诉我们各有多少。",
  ),
  knowledgePoints: [mixKP, leverKP, eutecticKP],
};

// The second virial coefficient

/** sigmaCases are hard-sphere diameters in nm. */
const sigmaCases = [0.26, 0.3, 0.34, 0.37, 0.4, 0.25, 0.28, 0.36, 0.42, 0.33, 0.29, 0.45] as const;

const hardSphereKP = quantityKP(
  "virial-coefficient-of-hard-spheres",
  t("The virial coefficient of hard spheres", "硬球的维里系数"),
  t(
    `At low density a real gas obeys the **virial expansion**

$$\\frac{PV}{nRT} = 1 + \\frac{B(T)}{V/n} + \\frac{C(T)}{(V/n)^{2}} + \\cdots,$$

where the **second virial coefficient** comes from pairs of molecules with interaction energy $u(r)$:

$$B(T) = 2\\pi N_A\\int_0^{\\infty}\\left(1 - e^{-u(r)/kT}\\right)r^{2}\\,dr.$$

For hard spheres of diameter $\\sigma$, $u = \\infty$ inside $r = \\sigma$ and $0$ outside, so the bracket is $1$ up to $\\sigma$:

$$B = \\frac{2\\pi}{3}N_A\\sigma^{3},$$

four times the volume of the molecules themselves, $N_A\\pi\\sigma^{3}/6$. It is the volume each pair excludes, shared between two.

> **Watch out.** $\\sigma$ is the diameter of a molecule, the closest distance between two centres; convert nm to cm before cubing to get cm³/mol.`,
    `低密度时实际气体满足**维里展开**

$$\\frac{PV}{nRT} = 1 + \\frac{B(T)}{V/n} + \\frac{C(T)}{(V/n)^{2}} + \\cdots,$$

其中**第二维里系数**来自相互作用能为 $u(r)$ 的分子对：

$$B(T) = 2\\pi N_A\\int_0^{\\infty}\\left(1 - e^{-u(r)/kT}\\right)r^{2}\\,dr.$$

对直径为 $\\sigma$ 的硬球，$r < \\sigma$ 时 $u = \\infty$，之外为 $0$，所以括号在 $\\sigma$ 以内等于 $1$：

$$B = \\frac{2\\pi}{3}N_A\\sigma^{3},$$

是分子自身体积 $N_A\\pi\\sigma^{3}/6$ 的四倍：每一对分子排斥掉的体积，由两个分子分摊。

> **注意。** $\\sigma$ 是分子的直径，即两个中心的最近距离；先把 nm 换成 cm 再立方，才得到 cm³/mol。`,
  ),
  sigmaCases,
  (s) => {
    const cm = s * 1e-7;
    const b = (2 * Math.PI * N_A * cm ** 3) / 3;
    return {
      prompt: t(
        `Model a gas as hard spheres of diameter $${qv(s, "nm")}$. Find its second virial coefficient $B$ in cm³/mol.`,
        `把某气体看作直径为 $${qv(s, "nm")}$ 的硬球。求它的第二维里系数 $B$，以 cm³/mol 为单位。`,
      ),
      answer: b,
      unit: "cm^3/mol",
      mistakes: [
        miss(
          2 * b,
          "B = (2π/3)N_Aσ³: half the excluded sphere of radius σ, because each pair is shared by two molecules.",
          "B = (2π/3)N_Aσ³：半径为 σ 的排斥球的一半，因为每一对由两个分子分摊。",
        ),
        miss(b / 4, "That is the molecules' own volume; B is four times it.", "这是分子自身的体积；B 是它的四倍。"),
        miss(
          b / 8,
          "σ is the diameter, the distance between centres at contact, not the radius.",
          "σ 是直径，即相碰时两中心的距离，不是半径。",
        ),
      ],
      reason: t(
        `$\\sigma = ${sh(cm)}\\ \\mathrm{cm}$, so
$$B = \\frac{2\\pi}{3} \\times 6.022 \\times 10^{23} \\times (${sh(cm)})^{3} = ${qv(b, "cm^3/mol")}.$$`,
        `$\\sigma = ${sh(cm)}\\ \\mathrm{cm}$，所以
$$B = \\frac{2\\pi}{3} \\times 6.022 \\times 10^{23} \\times (${sh(cm)})^{3} = ${qv(b, "cm^3/mol")}.$$`,
      ),
      check: t(
        `A mole of gas at room conditions fills about $24\\,000\\ \\mathrm{cm^{3}}$, so $B/(V/n)$ is a correction of about $${sh((b / 24000) * 100, 2)}\\%$. ✓`,
        `常温常压下一摩尔气体约占 $24\\,000\\ \\mathrm{cm^{3}}$，所以 $B/(V/n)$ 约为 $${sh((b / 24000) * 100, 2)}\\%$ 的修正。✓`,
      ),
    };
  },
);

/** vdwGases are gases with their van der Waals a in Pa·m⁶/mol² and b in m³/mol. */
const vdwGases = [
  ["helium", "氦", 0.00346, 2.38e-5],
  ["neon", "氖", 0.0208, 1.67e-5],
  ["argon", "氩", 0.1355, 3.2e-5],
  ["krypton", "氪", 0.2318, 3.96e-5],
  ["xenon", "氙", 0.425, 5.11e-5],
  ["hydrogen", "氢气", 0.0248, 2.66e-5],
  ["nitrogen", "氮气", 0.137, 3.87e-5],
  ["oxygen", "氧气", 0.138, 3.18e-5],
  ["carbon dioxide", "二氧化碳", 0.364, 4.27e-5],
  ["methane", "甲烷", 0.23, 4.31e-5],
  ["ammonia", "氨", 0.4225, 3.71e-5],
  ["water vapour", "水蒸气", 0.5536, 3.05e-5],
] as const;

const boyleKP = quantityKP(
  "the-boyle-temperature",
  t("The Boyle temperature", "玻意耳温度"),
  t(
    `For the van der Waals gas, expanding $P = \\dfrac{nRT}{V - nb} - \\dfrac{an^{2}}{V^{2}}$ in powers of $n/V$ gives

$$B(T) = b - \\frac{a}{RT}.$$

The two terms are the two halves of a real potential: the hard core excludes volume and raises the pressure ($b$), the attraction pulls molecules together and lowers it ($a/RT$), more so at low temperature, when the Boltzmann factor favours close pairs. They cancel at the **Boyle temperature**

$$T_B = \\frac{a}{Rb},$$

where a dilute gas obeys $PV = nRT$ unusually well. Below $T_B$, $B < 0$ and $PV/nRT$ dips below one; above it, $B > 0$.

> **Watch out.** $T_B = a/Rb$ is not the critical temperature $8a/27Rb$; it is $27/8$ times higher.`,
    `把范德瓦耳斯方程 $P = \\dfrac{nRT}{V - nb} - \\dfrac{an^{2}}{V^{2}}$ 按 $n/V$ 的幂展开，得

$$B(T) = b - \\frac{a}{RT}.$$

两项对应真实势的两半：硬核排斥掉体积，使压强升高（$b$）；吸引使分子聚拢，使压强降低（$a/RT$），温度低时更明显，因为玻尔兹曼因子有利于靠近的分子对。二者在**玻意耳温度**相消：

$$T_B = \\frac{a}{Rb},$$

此时稀薄气体特别好地遵守 $PV = nRT$。低于 $T_B$ 时 $B < 0$，$PV/nRT$ 小于一；高于它时 $B > 0$。

> **注意。** $T_B = a/Rb$ 不是临界温度 $8a/27Rb$；它是后者的 $27/8$ 倍。`,
  ),
  vdwGases,
  ([en, zh, a, b]) => {
    const tb = a / (R_GAS * b);
    return {
      prompt: t(
        `For ${en}, $a = ${qv(a, "Pa·m^6/mol^2", 3)}$ and $b = ${qv(b, "m^3/mol", 3)}$. Estimate its Boyle temperature from the van der Waals model.`,
        `${zh}的 $a = ${qv(a, "Pa·m^6/mol^2", 3)}$，$b = ${qv(b, "m^3/mol", 3)}$。用范德瓦耳斯模型估算它的玻意耳温度。`,
      ),
      answer: tb,
      unit: "K",
      mistakes: [
        miss(
          (8 * tb) / 27,
          "That is the critical temperature, 8a/27Rb; the Boyle temperature is a/Rb.",
          "这是临界温度 8a/27Rb；玻意耳温度是 a/Rb。",
        ),
        miss(tb / 2, "B = b − a/RT vanishes at T = a/Rb, with no factor of 2.", "B = b − a/RT 在 T = a/Rb 时为零，没有因子 2。"),
      ],
      reason: t(
        `$$T_B = \\frac{a}{Rb} = \\frac{${sh(a)}}{8.314 \\times ${sh(b)}} = ${qv(tb, "K")}.$$`,
        `$$T_B = \\frac{a}{Rb} = \\frac{${sh(a)}}{8.314 \\times ${sh(b)}} = ${qv(tb, "K")}.$$`,
      ),
      check: t(
        `It is $27/8$ of the van der Waals critical temperature, $${qv((8 * tb) / 27, "K")}$. ✓`,
        `它是范德瓦耳斯临界温度 $${qv((8 * tb) / 27, "K")}$ 的 $27/8$ 倍。✓`,
      ),
    };
  },
);

/** zCases index vdwGases and give a temperature in K and a pressure in bar. */
const zCases = [
  [0, 300, 50],
  [6, 300, 50],
  [8, 300, 20],
  [2, 200, 30],
  [9, 250, 40],
  [5, 100, 10],
  [4, 300, 10],
  [1, 150, 60],
  [7, 400, 80],
  [10, 400, 10],
  [3, 350, 30],
  [11, 600, 20],
] as const;

const zKP = quantityKP(
  "departure-from-the-ideal-gas-law",
  t("How far a gas departs from PV = nRT", "气体偏离 PV = nRT 的程度"),
  t(
    `To first order in the density, with $n/V \\approx P/RT$,

$$Z = \\frac{PV}{nRT} \\approx 1 + B\\,\\frac{P}{RT}, \\qquad B = b - \\frac{a}{RT}.$$

So the percentage departure from the ideal gas law is $100\\,BP/RT$. Light gases far above their Boyle temperature, such as helium at room temperature, have $Z > 1$: the hard core wins. Heavy, polar or cold gases, such as carbon dioxide or ammonia, have $Z < 1$: the attraction wins. At a few bar the departures are a few percent at most, which is why the ideal gas law works so well.

> **Watch out.** Keep the units consistent: $P$ in Pa, $R = 8.314\\ \\mathrm{J/(mol\\cdot K)}$, $b$ in m³/mol; 1 bar is $10^{5}\\ \\mathrm{Pa}$.`,
    `在密度的一阶近似下，取 $n/V \\approx P/RT$，

$$Z = \\frac{PV}{nRT} \\approx 1 + B\\,\\frac{P}{RT}, \\qquad B = b - \\frac{a}{RT}.$$

所以偏离理想气体定律的百分比为 $100\\,BP/RT$。远高于玻意耳温度的轻气体（如室温下的氦）$Z > 1$：硬核占上风。重的、极性的或冷的气体（如二氧化碳或氨）$Z < 1$：吸引占上风。几个巴时偏离至多百分之几，所以理想气体定律如此好用。

> **注意。** 单位要统一：$P$ 用 Pa，$R = 8.314\\ \\mathrm{J/(mol\\cdot K)}$，$b$ 用 m³/mol；1 bar 为 $10^{5}\\ \\mathrm{Pa}$。`,
  ),
  zCases,
  ([i, T, bar]) => {
    const [en, zh, a, b] = vdwGases[i] as (typeof vdwGases)[number];
    const P = bar * 1e5;
    const B = b - a / (R_GAS * T);
    const pct = (100 * B * P) / (R_GAS * T);
    return {
      prompt: t(
        `${en.charAt(0).toUpperCase()}${en.slice(1)} ($a = ${qv(a, "Pa·m^6/mol^2", 3)}$, $b = ${qv(b, "m^3/mol", 3)}$) is at $${qv(T, "K")}$ and $${qv(bar, "bar")}$. Using the second virial coefficient of the van der Waals model, by what percentage does $PV/nRT$ differ from one (negative if below)?`,
        `${zh}（$a = ${qv(a, "Pa·m^6/mol^2", 3)}$，$b = ${qv(b, "m^3/mol", 3)}$）处在 $${qv(T, "K")}$、$${qv(bar, "bar")}$。用范德瓦耳斯模型的第二维里系数，$PV/nRT$ 与一相差百分之几（小于一为负）？`,
      ),
      answer: pct,
      unit: "%",
      mistakes: [
        miss((100 * b * P) / (R_GAS * T), "Include the attraction: B = b − a/RT.", "要计入吸引：B = b − a/RT。"),
        miss((100 * (-a / (R_GAS * T)) * P) / (R_GAS * T), "Include the hard core: B = b − a/RT.", "要计入硬核：B = b − a/RT。"),
        miss(
          (100 * (b + a / (R_GAS * T)) * P) / (R_GAS * T),
          "Attraction lowers the pressure: B = b − a/RT.",
          "吸引使压强降低：B = b − a/RT。",
        ),
      ],
      reason: t(
        `$B = b - \\dfrac{a}{RT} = ${sh(b)} - \\dfrac{${sh(a)}}{8.314 \\times ${sh(T)}} = ${sh(B)}\\ \\mathrm{m^{3}/mol}$. Then
$$100\\,\\frac{BP}{RT} = 100 \\times \\frac{${sh(B)} \\times ${sh(P)}}{8.314 \\times ${sh(T)}} = ${sh(pct)}\\%.$$`,
        `$B = b - \\dfrac{a}{RT} = ${sh(b)} - \\dfrac{${sh(a)}}{8.314 \\times ${sh(T)}} = ${sh(B)}\\ \\mathrm{m^{3}/mol}$。于是
$$100\\,\\frac{BP}{RT} = 100 \\times \\frac{${sh(B)} \\times ${sh(P)}}{8.314 \\times ${sh(T)}} = ${sh(pct)}\\%.$$`,
      ),
      check: t(
        `The gas is ${T > a / (R_GAS * b) ? "above" : "below"} its Boyle temperature, $${qv(a / (R_GAS * b), "K")}$, so $Z$ is ${T > a / (R_GAS * b) ? "above" : "below"} one. ✓`,
        `气体${T > a / (R_GAS * b) ? "高于" : "低于"}其玻意耳温度 $${qv(a / (R_GAS * b), "K")}$，所以 $Z$ ${T > a / (R_GAS * b) ? "大于" : "小于"}一。✓`,
      ),
    };
  },
);

export const theSecondVirialCoefficient: TopicDef = {
  id: "the-second-virial-coefficient",
  title: t("Weakly Interacting Gases and the Second Virial Coefficient", "弱相互作用气体与第二维里系数"),
  summary: t(
    "Expand PV/nRT in the density, find the second virial coefficient of hard spheres, the Boyle temperature a/Rb and the departure of a real gas from PV = nRT.",
    "把 PV/nRT 按密度展开，求硬球的第二维里系数、玻意耳温度 a/Rb 以及实际气体偏离 PV = nRT 的程度。",
  ),
  strand: "thermal",
  prerequisites: ["van-der-waals-gas", "boltzmann-factor-and-partition-function"],
  encompasses: [],
  intro: t(
    "The ideal gas law ignores the forces between molecules. The first correction comes from pairs: a hard core that excludes volume and an attraction that pulls molecules together. Their balance, the second virial coefficient, decides whether a real gas is stiffer or softer than an ideal one.",
    "理想气体定律忽略了分子间的作用力。第一个修正来自分子对：排斥掉体积的硬核和使分子聚拢的吸引。二者的平衡，即第二维里系数，决定实际气体比理想气体更难还是更易压缩。",
  ),
  knowledgePoints: [hardSphereKP, boyleKP, zKP],
};

// Monte Carlo and the Metropolis algorithm

/** flipCases are the number of neighbours z, ε in meV, the spin's value (+1 or −1) and how many neighbours point up. */
const flipCases = [
  [4, 2, 1, 4],
  [4, 2, 1, 3],
  [4, 3, -1, 1],
  [6, 1, 1, 5],
  [6, 2.5, -1, 4],
  [2, 4, 1, 0],
  [2, 5, -1, 2],
  [4, 1, -1, 4],
  [6, 0.5, 1, 1],
  [4, 2.5, 1, 1],
  [6, 3, -1, 0],
  [6, 1.5, 1, 6],
] as const;

/** latticeName names a lattice by its number of neighbours. */
const latticeName = (z: number): [string, string] =>
  z === 2 ? ["a chain", "一维链"] : z === 4 ? ["a square lattice", "正方晶格"] : ["a simple cubic lattice", "简单立方晶格"];

/** flipEnergy is the energy change, in units of ε, of flipping a spin s with u of its z neighbours up. */
const flipEnergy = (z: number, s: number, u: number): number => 2 * s * (2 * u - z);

const flipKP = quantityKP(
  "energy-change-of-a-spin-flip",
  t("The energy change of one spin flip", "翻转一个自旋的能量变化"),
  t(
    `In the Ising model $U = -\\epsilon\\sum s_i s_j$ over neighbouring pairs, with $s = \\pm1$. Flipping one spin $s_i$ changes only its bonds with its $z$ neighbours. Before the flip they contribute $-\\epsilon s_i S$, where $S = \\sum_{\\text{nbrs}} s_j$; after, $+\\epsilon s_i S$. So

$$\\Delta U = 2\\epsilon\\,s_i\\,S, \\qquad S = (\\text{up}) - (\\text{down}).$$

A spin aligned with all its neighbours costs $2z\\epsilon$ to flip; a spin against most of them gains energy by flipping. This local formula is all a Monte Carlo program needs at each step: it never has to compute the total energy.

> **Watch out.** Each of the bonds changes from $-\\epsilon s_i s_j$ to $+\\epsilon s_i s_j$, a change of $2\\epsilon$, not $\\epsilon$.`,
    `伊辛模型中 $U = -\\epsilon\\sum s_i s_j$，对近邻对求和，$s = \\pm1$。翻转一个自旋 $s_i$ 只改变它与 $z$ 个近邻的键。翻转前它们贡献 $-\\epsilon s_i S$，其中 $S = \\sum_{\\text{近邻}} s_j$；翻转后为 $+\\epsilon s_i S$。所以

$$\\Delta U = 2\\epsilon\\,s_i\\,S, \\qquad S = (\\text{向上数}) - (\\text{向下数}).$$

与所有近邻同向的自旋翻转要花 $2z\\epsilon$；与多数近邻反向的自旋翻转则放出能量。蒙特卡罗程序每一步只需要这个局部公式，从不需要计算总能量。

> **注意。** 每个键从 $-\\epsilon s_i s_j$ 变成 $+\\epsilon s_i s_j$，变化 $2\\epsilon$，不是 $\\epsilon$。`,
  ),
  flipCases,
  ([z, eps, s, u]) => {
    const [en, zh] = latticeName(z);
    const du = eps * flipEnergy(z, s, u);
    return {
      prompt: t(
        `In an Ising model on ${en} with $\\epsilon = ${qv(eps, "meV")}$, a spin pointing ${s > 0 ? "up" : "down"} has ${u} of its ${z} neighbours up. What is the energy change $\\Delta U$ if it flips?`,
        `${zh}上的伊辛模型，$\\epsilon = ${qv(eps, "meV")}$。一个${s > 0 ? "向上" : "向下"}的自旋，其 ${z} 个近邻中有 ${u} 个向上。若它翻转，能量变化 $\\Delta U$ 是多少？`,
      ),
      answer: du,
      unit: "meV",
      mistakes: [
        miss(du / 2, "Each bond changes from −εsᵢsⱼ to +εsᵢsⱼ, by 2ε.", "每个键从 −εsᵢsⱼ 变为 +εsᵢsⱼ，变化 2ε。"),
        miss(-du, "Before the flip the energy is −εsS; after, +εsS: ΔU = +2εsS.", "翻转前能量为 −εsS，翻转后为 +εsS：ΔU = +2εsS。"),
        miss(2 * eps * s * u, "S counts down neighbours as −1: S = up − down.", "向下的近邻按 −1 计：S = 向上数 − 向下数。"),
      ],
      reason: t(
        `$S = ${u} - ${z - u} = ${2 * u - z}$ and $s_i = ${s}$, so
$$\\Delta U = 2\\epsilon\\,s_i S = 2 \\times ${sh(eps)} \\times (${s}) \\times (${2 * u - z}) = ${qv(du, "meV")}.$$`,
        `$S = ${u} - ${z - u} = ${2 * u - z}$，$s_i = ${s}$，所以
$$\\Delta U = 2\\epsilon\\,s_i S = 2 \\times ${sh(eps)} \\times (${s}) \\times (${2 * u - z}) = ${qv(du, "meV")}.$$`,
      ),
      check: t(
        `${du > 0 ? "The spin agrees with most of its neighbours, so flipping it costs energy" : "The spin disagrees with most of its neighbours, so flipping it releases energy"}. ✓`,
        `${du > 0 ? "该自旋与多数近邻同向，翻转要耗费能量" : "该自旋与多数近邻反向，翻转会放出能量"}。✓`,
      ),
    };
  },
);

/** acceptCases are z, ε in meV, the spin's value, how many neighbours are up, and the temperature in K. */
const acceptCases = [
  [4, 2, 1, 4, 100],
  [4, 2, 1, 3, 80],
  [4, 3, -1, 1, 150],
  [6, 1, 1, 5, 40],
  [6, 2.5, -1, 4, 200],
  [2, 4, -1, 0, 60],
  [4, 1, 1, 4, 30],
  [6, 0.5, -1, 1, 20],
  [4, 2.5, 1, 4, 300],
  [6, 3, -1, 0, 500],
  [2, 5, 1, 2, 250],
  [4, 1.5, 1, 1, 100],
] as const;

const acceptKP = quantityKP(
  "metropolis-acceptance-probability",
  t("The Metropolis acceptance probability", "梅特罗波利斯接受概率"),
  t(
    `The **Metropolis algorithm** samples states with Boltzmann probabilities without ever summing over them all:

1. pick a spin at random and compute $\\Delta U$ for flipping it;
2. if $\\Delta U \\le 0$, flip it;
3. if $\\Delta U > 0$, flip it with probability $e^{-\\Delta U/kT}$ (draw a random number between 0 and 1 and flip if it is smaller).

Repeating this many times, the chain of states visits each state with probability proportional to $e^{-U/kT}$, because the rule obeys **detailed balance**: the rates of $a \\to b$ and $b \\to a$ are in the ratio $e^{-(U_b - U_a)/kT}$. This is **importance sampling**: the important states are visited often, the improbable ones almost never.

> **Watch out.** A move that lowers the energy is always accepted, 100%, not $e^{+|\\Delta U|/kT}$.`,
    `**梅特罗波利斯算法**无需对所有状态求和，就能按玻尔兹曼概率对状态抽样：

1. 随机选一个自旋，计算翻转它的 $\\Delta U$；
2. 若 $\\Delta U \\le 0$，翻转；
3. 若 $\\Delta U > 0$，以概率 $e^{-\\Delta U/kT}$ 翻转（取 0 到 1 之间的随机数，小于该概率就翻转）。

重复许多次后，状态链访问每个状态的概率正比于 $e^{-U/kT}$，因为这个规则满足**细致平衡**：$a \\to b$ 与 $b \\to a$ 的速率之比为 $e^{-(U_b - U_a)/kT}$。这就是**重要性抽样**：重要的状态经常被访问，不太可能的状态几乎从不出现。

> **注意。** 使能量降低的翻转总被接受，概率为 100%，而不是 $e^{+|\\Delta U|/kT}$。`,
  ),
  acceptCases,
  ([z, eps, s, u, T]) => {
    const [en, zh] = latticeName(z);
    const du = eps * flipEnergy(z, s, u);
    const kt = K_EV * T * 1e3;
    const p = du <= 0 ? 100 : 100 * Math.exp(-du / kt);
    return {
      prompt: t(
        `A Metropolis simulation of the Ising model on ${en} ($\\epsilon = ${qv(eps, "meV")}$) runs at $${qv(T, "K")}$. It picks a spin pointing ${s > 0 ? "up" : "down"} with ${u} of its ${z} neighbours up. What is the probability, in percent, that it flips?`,
        `在 $${qv(T, "K")}$ 下对${zh}上的伊辛模型（$\\epsilon = ${qv(eps, "meV")}$）做梅特罗波利斯模拟。程序选中一个${s > 0 ? "向上" : "向下"}的自旋，其 ${z} 个近邻中有 ${u} 个向上。它翻转的概率是百分之几？`,
      ),
      answer: p,
      unit: "%",
      mistakes: [
        miss(100 * Math.exp(-Math.abs(du) / 2 / kt), "ΔU = 2εsS: each bond changes by 2ε.", "ΔU = 2εsS：每个键变化 2ε。"),
        miss(
          100 * Math.exp(-Math.abs(du) / kt),
          du <= 0
            ? "A flip that lowers the energy is always accepted."
            : "That is right only for a flip that raises the energy; check the sign of ΔU.",
          du <= 0 ? "使能量降低的翻转总被接受。" : "检查 ΔU 的符号。",
        ),
        miss(
          100 * Math.exp(-Math.abs(du) / (kt / 1e3)),
          "Put kT in meV too: k = 8.617 × 10⁻⁵ eV/K.",
          "kT 也要用 meV：k = 8.617 × 10⁻⁵ eV/K。",
        ),
      ],
      reason: t(
        `$\\Delta U = 2\\epsilon s_i S = 2 \\times ${sh(eps)} \\times (${s}) \\times (${2 * u - z}) = ${qv(du, "meV")}$ and $kT = ${qv(kt, "meV")}$. ${
          du <= 0
            ? "The flip lowers the energy, so it is always accepted: $100\\%$."
            : `The flip raises the energy, so it is accepted with probability $e^{-${sh(du)}/${sh(kt)}} = ${sh(p)}\\%$.`
        }`,
        `$\\Delta U = 2\\epsilon s_i S = 2 \\times ${sh(eps)} \\times (${s}) \\times (${2 * u - z}) = ${qv(du, "meV")}$，$kT = ${qv(kt, "meV")}$。${
          du <= 0 ? "翻转使能量降低，总被接受：$100\\%$。" : `翻转使能量升高，接受概率为 $e^{-${sh(du)}/${sh(kt)}} = ${sh(p)}\\%$。`
        }`,
      ),
      check: t(
        "The probability never exceeds 100% and falls as the cost rises or the temperature drops. ✓",
        "概率不超过 100%，代价越大或温度越低就越小。✓",
      ),
    };
  },
);

/** sumCases are the side L of an L × L lattice and a computer's speed in states per second. */
const sumCases = [
  [4, 1e6],
  [5, 1e6],
  [6, 1e9],
  [7, 1e9],
  [8, 1e9],
  [10, 1e10],
  [5, 1e3],
  [6, 1e6],
  [9, 1e12],
  [12, 1e15],
  [20, 1e18],
  [3, 1],
] as const;

const sumKP = quantityKP(
  "why-sample-instead-of-summing",
  t("Why sample instead of summing", "为什么抽样而不求和"),
  t(
    `The partition function $Z = \\sum e^{-U/kT}$ runs over every state. An Ising lattice of $N$ spins has $2^{N}$ states, so the time to list them all at $R$ states per second is

$$t = \\frac{2^{N}}{R}.$$

For a $10 \\times 10$ lattice, $2^{100} \\approx 1.3 \\times 10^{30}$: even at $10^{10}$ states a second this takes $10^{20}\\ \\mathrm{s}$, far longer than the age of the universe, $4 \\times 10^{17}\\ \\mathrm{s}$. Yet almost all those states have negligible Boltzmann factors. A Monte Carlo simulation instead visits a few million typical states, with the Metropolis rule, and averages over them; its error falls as one over the square root of the number of independent samples.

> **Watch out.** The count grows as $2^{N}$ with the number of spins $N = L^{2}$, not with the side $L$.`,
    `配分函数 $Z = \\sum e^{-U/kT}$ 要对所有状态求和。$N$ 个自旋的伊辛晶格有 $2^{N}$ 个状态，以每秒 $R$ 个状态的速度全部列出所需时间为

$$t = \\frac{2^{N}}{R}.$$

$10 \\times 10$ 的晶格有 $2^{100} \\approx 1.3 \\times 10^{30}$ 个状态：即使每秒 $10^{10}$ 个，也要 $10^{20}\\ \\mathrm{s}$，远超宇宙年龄 $4 \\times 10^{17}\\ \\mathrm{s}$。而这些状态中几乎全部的玻尔兹曼因子都可忽略。蒙特卡罗模拟只用梅特罗波利斯规则访问几百万个典型状态，并对它们求平均；误差随独立样本数的平方根反比下降。

> **注意。** 状态数随自旋数 $N = L^{2}$ 按 $2^{N}$ 增长，而不是随边长 $L$。`,
  ),
  sumCases,
  ([L, R]) => {
    const N = L * L;
    const time = 2 ** N / R;
    return {
      prompt: t(
        `A computer can evaluate $${sh(R)}$ states of an Ising model per second. How long would it take to sum the partition function of a $${L} \\times ${L}$ lattice exactly, state by state?`,
        `一台计算机每秒能计算伊辛模型的 $${sh(R)}$ 个状态。逐个状态精确求出 $${L} \\times ${L}$ 晶格的配分函数需要多长时间？`,
      ),
      answer: time,
      unit: "s",
      mistakes: [
        miss(2 ** L / R, "The lattice has N = L² spins, so 2^(L²) states.", "晶格有 N = L² 个自旋，所以有 2^(L²) 个状态。"),
        miss(
          (2 * N) / R,
          "Each spin has two values independently: the states multiply, 2^N, not add.",
          "每个自旋独立地取两个值：状态数相乘得 2^N，而不是相加。",
        ),
      ],
      reason: t(
        `$N = ${L}^{2} = ${N}$ spins give $2^{${N}} = ${sh(2 ** N)}$ states, so
$$t = \\frac{2^{${N}}}{${sh(R)}\\ \\mathrm{s^{-1}}} = ${qv(time, "s")}.$$`,
        `$N = ${L}^{2} = ${N}$ 个自旋有 $2^{${N}} = ${sh(2 ** N)}$ 个状态，所以
$$t = \\frac{2^{${N}}}{${sh(R)}\\ \\mathrm{s^{-1}}} = ${qv(time, "s")}.$$`,
      ),
      check: t(
        `Compared with the age of the universe, $4 \\times 10^{17}\\ \\mathrm{s}$, this is ${time > 4e17 ? "hopelessly long" : "feasible, but adding a few rows would make it hopeless"}. ✓`,
        `与宇宙年龄 $4 \\times 10^{17}\\ \\mathrm{s}$ 相比，这${time > 4e17 ? "长得毫无希望" : "可以做到，但只要再加几行就毫无希望"}。✓`,
      ),
    };
  },
);

export const monteCarloAndTheMetropolisAlgorithm: TopicDef = {
  id: "monte-carlo-and-the-metropolis-algorithm",
  title: t("Monte Carlo Simulation and the Metropolis Algorithm", "蒙特卡罗模拟与梅特罗波利斯算法"),
  summary: t(
    "Find the energy change of flipping one Ising spin, the Metropolis probability of accepting it, and why sampling replaces summing over 2^N states.",
    "求翻转一个伊辛自旋的能量变化、梅特罗波利斯算法接受它的概率，以及为什么要用抽样代替对 2^N 个状态求和。",
  ),
  strand: "thermal",
  prerequisites: ["ising-model-mean-field"],
  encompasses: [],
  intro: t(
    "The Ising model in two dimensions has more states than can ever be counted, and mean-field theory gets its critical behaviour wrong. A computer can still find its properties by wandering through typical states with the Metropolis rule: always go downhill, sometimes uphill, with the Boltzmann factor as the odds.",
    "二维伊辛模型的状态多到永远数不完，平均场理论又给不出正确的临界行为。计算机仍能用梅特罗波利斯规则在典型状态之间游走，求出它的性质：下坡总是走，上坡有时走，概率由玻尔兹曼因子决定。",
  ),
  knowledgePoints: [flipKP, acceptKP, sumKP],
};

// Classical and quantum distributions

/** fdCases are E − E_F in eV and the temperature in K. */
const fdCases = [
  [0.1, 300],
  [-0.05, 300],
  [0.02, 300],
  [0.2, 1000],
  [-0.1, 500],
  [0.05, 77],
  [0.01, 77],
  [-0.3, 3000],
  [0.5, 5800],
  [0.3, 2000],
  [-0.02, 150],
  [0.15, 600],
] as const;

const fdKP = quantityKP(
  "fermi-dirac-occupation",
  t("The Fermi–Dirac distribution", "费米–狄拉克分布"),
  t(
    `Particles of a gas share out energy in one of three ways. The mean number in a single state of energy $E$ is

| particles | distribution |
| :--- | :--- |
| distinguishable (classical) | $f_{MB} = e^{-(E - \\mu)/kT}$ |
| bosons (photons, ⁴He) | $f_{BE} = \\dfrac{1}{e^{(E - \\mu)/kT} - 1}$ |
| fermions (electrons, protons) | $f_{FD} = \\dfrac{1}{e^{(E - \\mu)/kT} + 1}$ |

For electrons in a metal $\\mu$ is the **Fermi energy** $E_F$. The $+1$ keeps $f_{FD}$ below one, as the Pauli principle demands: well below $E_F$ every state is full, well above it nearly empty, and at $E = E_F$ exactly half full. The change from full to empty takes a few $kT$, about $0.1\\ \\mathrm{eV}$ at room temperature, small beside Fermi energies of several eV.

> **Watch out.** For fermions the sign is $+1$; with $E$ below $E_F$ the exponent is negative and $f$ is close to one, not greater than one.`,
    `气体中的粒子以三种方式之一分配能量。能量为 $E$ 的一个态上的平均粒子数为

| 粒子 | 分布 |
| :--- | :--- |
| 可区分粒子（经典） | $f_{MB} = e^{-(E - \\mu)/kT}$ |
| 玻色子（光子、⁴He） | $f_{BE} = \\dfrac{1}{e^{(E - \\mu)/kT} - 1}$ |
| 费米子（电子、质子） | $f_{FD} = \\dfrac{1}{e^{(E - \\mu)/kT} + 1}$ |

对金属中的电子，$\\mu$ 就是**费米能** $E_F$。$+1$ 使 $f_{FD}$ 不超过一，正如泡利原理所要求：远低于 $E_F$ 的态全满，远高于它的态几乎全空，$E = E_F$ 时恰好半满。从满到空的过渡宽约几个 $kT$，室温下约 $0.1\\ \\mathrm{eV}$，比几 eV 的费米能小得多。

> **注意。** 费米子取 $+1$；$E$ 低于 $E_F$ 时指数为负，$f$ 接近一，而不会大于一。`,
  ),
  fdCases,
  ([de, T]) => {
    const kt = K_EV * T;
    const x = de / kt;
    const f = 1 / (Math.exp(x) + 1);
    return {
      prompt: t(
        `At $${qv(T, "K")}$, what is the probability that an electron state $${qv(Math.abs(de), "eV")}$ ${de > 0 ? "above" : "below"} the Fermi energy is occupied?`,
        `在 $${qv(T, "K")}$ 时，比费米能${de > 0 ? "高" : "低"} $${qv(Math.abs(de), "eV")}$ 的电子态被占据的概率是多少？`,
      ),
      answer: f,
      unit: "",
      mistakes: [
        miss(
          Math.exp(-x),
          "Electrons are fermions: f = 1/(e^x + 1), not the classical e^(−x).",
          "电子是费米子：f = 1/(eˣ + 1)，不是经典的 e^(−x)。",
        ),
        miss(1 / (Math.exp(x) - 1), "The sign is +1 for fermions; −1 is for bosons.", "费米子取 +1；−1 属于玻色子。"),
        miss(
          1 / (Math.exp(-x) + 1),
          `The state is ${de > 0 ? "above" : "below"} E_F, so E − E_F is ${de > 0 ? "positive" : "negative"}.`,
          `该态${de > 0 ? "高于" : "低于"} E_F，所以 E − E_F 为${de > 0 ? "正" : "负"}。`,
        ),
      ],
      reason: t(
        `$kT = 8.617 \\times 10^{-5} \\times ${sh(T)} = ${sh(kt)}\\ \\mathrm{eV}$, so $(E - E_F)/kT = ${sh(x)}$ and
$$f = \\frac{1}{e^{${sh(x)}} + 1} = ${sh(f)}.$$`,
        `$kT = 8.617 \\times 10^{-5} \\times ${sh(T)} = ${sh(kt)}\\ \\mathrm{eV}$，所以 $(E - E_F)/kT = ${sh(x)}$，
$$f = \\frac{1}{e^{${sh(x)}} + 1} = ${sh(f)}.$$`,
      ),
      check: t(
        `The state lies ${de > 0 ? "above" : "below"} $E_F$, so $f$ is ${de > 0 ? "below" : "above"} one half. ✓`,
        `该态${de > 0 ? "高于" : "低于"} $E_F$，所以 $f$ ${de > 0 ? "小于" : "大于"}二分之一。✓`,
      ),
    };
  },
);

/** beCases are a wavelength in nm and a temperature in K. */
const beCases = [
  [500, 5800],
  [10000, 300],
  [1e6, 2.725],
  [2e6, 2.725],
  [2.1e8, 2.725],
  [1.2e8, 300],
  [2000, 3000],
  [100000, 300],
  [1e9, 300],
  [50000, 1000],
  [400, 10000],
  [3000, 1500],
] as const;

const beKP = quantityKP(
  "bose-einstein-occupation-of-photon-modes",
  t("Photons and the Bose–Einstein distribution", "光子与玻色–爱因斯坦分布"),
  t(
    `Photons are bosons whose number is not conserved: walls absorb and emit them freely, so their chemical potential is zero and the mean number of photons in one mode of frequency $f$ is

$$\\bar n = \\frac{1}{e^{hf/kT} - 1}.$$

This is Planck's result, and with the number of modes it gives the blackbody spectrum. When $hf \\gg kT$ it reduces to $e^{-hf/kT}$, the classical Boltzmann factor, and modes are almost empty; when $hf \\ll kT$ it becomes $kT/hf$, many photons per mode, and light behaves as a classical wave. Bosons gather in the same state; the $-1$ makes $\\bar n$ larger than the classical value.

> **Watch out.** Compute the photon energy $hf = hc/\\lambda$ and $kT$ in the same units; $hc = 1240\\ \\mathrm{eV\\cdot nm}$.`,
    `光子是数目不守恒的玻色子：器壁可以自由地吸收和发射光子，所以它们的化学势为零，频率为 $f$ 的一个模式中的平均光子数为

$$\\bar n = \\frac{1}{e^{hf/kT} - 1}.$$

这就是普朗克的结果，乘上模式数就得到黑体辐射谱。$hf \\gg kT$ 时它化为经典的玻尔兹曼因子 $e^{-hf/kT}$，模式几乎全空；$hf \\ll kT$ 时它变为 $kT/hf$，每个模式中有许多光子，光表现为经典波。玻色子倾向于聚集在同一个态；$-1$ 使 $\\bar n$ 大于经典值。

> **注意。** 光子能量 $hf = hc/\\lambda$ 和 $kT$ 要用相同单位；$hc = 1240\\ \\mathrm{eV\\cdot nm}$。`,
  ),
  beCases,
  ([lam, T]) => {
    const e = (H_PLANCK * C_LIGHT) / (lam * 1e-9 * E_CHARGE);
    const kt = K_EV * T;
    const x = e / kt;
    const n = 1 / Math.expm1(x);
    const lamText = lam >= 1e6 ? qv(lam / 1e6, "mm") : lam >= 1e4 ? qv(lam / 1e3, "µm") : qv(lam, "nm");
    return {
      prompt: t(
        `Radiation in equilibrium at $${qv(T, "K", 4)}$: what is the mean number of photons in one mode of wavelength $${lamText}$?`,
        `处在 $${qv(T, "K", 4)}$ 热平衡中的辐射：波长为 $${lamText}$ 的一个模式中平均有多少个光子？`,
      ),
      answer: n,
      unit: "",
      mistakes: [
        miss(
          Math.exp(-x),
          "Photons are bosons: n̄ = 1/(e^x − 1), not the classical e^(−x).",
          "光子是玻色子：n̄ = 1/(eˣ − 1)，不是经典的 e^(−x)。",
        ),
        miss(1 / (Math.exp(x) + 1), "The +1 is for fermions; photons take −1.", "+1 属于费米子；光子取 −1。"),
      ],
      reason: t(
        `$hf = hc/\\lambda = ${sh(e)}\\ \\mathrm{eV}$ and $kT = ${sh(kt)}\\ \\mathrm{eV}$, so $hf/kT = ${sh(x)}$ and
$$\\bar n = \\frac{1}{e^{${sh(x)}} - 1} = ${sh(n)}.$$`,
        `$hf = hc/\\lambda = ${sh(e)}\\ \\mathrm{eV}$，$kT = ${sh(kt)}\\ \\mathrm{eV}$，所以 $hf/kT = ${sh(x)}$，
$$\\bar n = \\frac{1}{e^{${sh(x)}} - 1} = ${sh(n)}.$$`,
      ),
      check: t(
        x > 1
          ? "With hf above kT the mode is nearly empty, close to the classical e^(−hf/kT). ✓"
          : "With hf below kT the mode holds many photons, close to kT/hf: light acts as a classical wave. ✓",
        x > 1 ? "hf 大于 kT，模式几乎全空，接近经典的 e^(−hf/kT)。✓" : "hf 小于 kT，模式中有许多光子，接近 kT/hf：光表现为经典波。✓",
      ),
    };
  },
);

/** degenCases are a system's name in both languages, its number density in m⁻³, the particle mass in kg and the temperature in K. */
const degenCases = [
  ["helium gas at 0 °C and 1 atm", "0 °C、1 atm 的氦气", 2.69e25, 6.646e-27, 273],
  ["conduction electrons in copper at 300 K", "300 K 时铜中的传导电子", 8.47e28, 9.109e-31, 300],
  ["electrons in doped silicon, 10²² m⁻³ at 300 K", "掺杂硅中的电子，300 K 时 10²² m⁻³", 1e22, 9.109e-31, 300],
  ["liquid helium-4 at 2 K", "2 K 的液氦-4", 2.18e28, 6.646e-27, 2],
  ["neutrons in a neutron star at 10⁸ K", "10⁸ K 的中子星中的中子", 4e44, 1.675e-27, 1e8],
  ["electrons in a white dwarf at 10⁷ K", "10⁷ K 的白矮星中的电子", 1e36, 9.109e-31, 1e7],
  ["electrons in the Sun's core", "太阳核心的电子", 6e31, 9.109e-31, 1.5e7],
  ["protons in the Sun's core", "太阳核心的质子", 6e31, 1.673e-27, 1.5e7],
  ["sodium atoms in a cold trap at 1 µK", "1 µK 冷阱中的钠原子", 1e20, 3.82e-26, 1e-6],
  ["nitrogen in air at 300 K", "300 K 空气中的氮", 2.45e25, 4.65e-26, 300],
  ["electrons in the solar corona", "日冕中的电子", 1e15, 9.109e-31, 1e6],
  ["hydrogen gas at 20 K and 1 atm", "20 K、1 atm 的氢气", 3.67e26, 3.35e-27, 20],
] as const;

const degenKP = quantityKP(
  "when-classical-statistics-apply",
  t("When the three distributions agree", "三种分布何时一致"),
  t(
    `All three distributions agree when every state is nearly empty, $f \\ll 1$: then the $\\pm1$ hardly matters. This happens when the particles are far apart compared with their quantum wavelength. Compare the number density $n$ with the **quantum length**

$$\\ell_Q = \\frac{h}{\\sqrt{2\\pi mkT}},$$

roughly the de Broglie wavelength at temperature $T$:

- $n\\ell_Q^{3} \\ll 1$: wave packets do not overlap, Maxwell–Boltzmann statistics hold (ordinary gases);
- $n\\ell_Q^{3} \\gtrsim 1$: the gas is **degenerate**, and the difference between bosons and fermions decides everything (electrons in metals, white dwarfs, liquid helium, cold atoms).

Light particles, high densities and low temperatures make a gas quantum.

> **Watch out.** Cube the quantum length: it is a volume per particle, $1/n$, that is compared with $\\ell_Q^{3}$.`,
    `每个态都几乎全空（$f \\ll 1$）时，三种分布一致：这时 $\\pm1$ 几乎无关紧要。当粒子间距远大于它们的量子波长时就是这样。把数密度 $n$ 与**量子长度**

$$\\ell_Q = \\frac{h}{\\sqrt{2\\pi mkT}}$$

（大致是温度 $T$ 下的德布罗意波长）比较：

- $n\\ell_Q^{3} \\ll 1$：波包互不重叠，适用麦克斯韦–玻尔兹曼统计（普通气体）；
- $n\\ell_Q^{3} \\gtrsim 1$：气体**简并**，玻色子与费米子的区别决定一切（金属中的电子、白矮星、液氦、冷原子）。

质量小、密度高、温度低的气体是量子气体。

> **注意。** 量子长度要立方：拿来与 $\\ell_Q^{3}$ 比较的是每个粒子占的体积 $1/n$。`,
  ),
  degenCases,
  ([en, zh, n, m, T]) => {
    const lq = H_PLANCK / Math.sqrt(2 * Math.PI * m * K_B * T);
    const d = n * lq ** 3;
    return {
      prompt: t(
        `For ${en}, the number density is $${qv(n, "m^-3")}$, the particle mass $${qv(m, "kg", 4)}$ and the temperature $${qv(T, "K")}$. Find $n\\ell_Q^{3}$, with $\\ell_Q = h/\\sqrt{2\\pi mkT}$.`,
        `${zh}：数密度为 $${qv(n, "m^-3")}$，粒子质量 $${qv(m, "kg", 4)}$，温度 $${qv(T, "K")}$。求 $n\\ell_Q^{3}$，其中 $\\ell_Q = h/\\sqrt{2\\pi mkT}$。`,
      ),
      answer: d,
      unit: "",
      mistakes: [
        miss(
          n * (H_PLANCK / Math.sqrt(3 * m * K_B * T)) ** 3,
          "Use ℓ_Q = h/√(2πmkT), not the wavelength at the rms speed.",
          "要用 ℓ_Q = h/√(2πmkT)，不是方均根速率对应的波长。",
        ),
        miss(n * (H_PLANCK / Math.sqrt(m * K_B * T)) ** 3, "Include the 2π under the square root.", "根号下要有 2π。"),
        miss(n * lq, "Compare volumes: cube the quantum length.", "要比较体积：量子长度要立方。"),
      ],
      reason: t(
        `$$\\ell_Q = \\frac{6.626 \\times 10^{-34}}{\\sqrt{2\\pi \\times ${sh(m, 4)} \\times 1.381 \\times 10^{-23} \\times ${sh(T)}}} = ${qv(lq, "m")},$$
so $n\\ell_Q^{3} = ${sh(n)} \\times (${sh(lq)})^{3} = ${sh(d)}$.`,
        `$$\\ell_Q = \\frac{6.626 \\times 10^{-34}}{\\sqrt{2\\pi \\times ${sh(m, 4)} \\times 1.381 \\times 10^{-23} \\times ${sh(T)}}} = ${qv(lq, "m")},$$
所以 $n\\ell_Q^{3} = ${sh(n)} \\times (${sh(lq)})^{3} = ${sh(d)}$。`,
      ),
      check: t(
        d < 0.01
          ? "Far below one: the particles behave classically, and Maxwell–Boltzmann statistics hold. ✓"
          : d < 1
            ? "Not far below one: quantum effects begin to matter. ✓"
            : "Above one: the gas is degenerate, and the particles' quantum statistics decide its behaviour. ✓",
        d < 0.01
          ? "远小于一：粒子表现为经典粒子，适用麦克斯韦–玻尔兹曼统计。✓"
          : d < 1
            ? "不比一小很多：量子效应开始显现。✓"
            : "大于一：气体简并，粒子的量子统计决定其行为。✓",
      ),
    };
  },
);

export const classicalAndQuantumDistributions: TopicDef = {
  id: "classical-and-quantum-distributions",
  title: t("Classical and Quantum Distributions", "经典分布与量子分布"),
  summary: t(
    "Use the Maxwell–Boltzmann, Bose–Einstein and Fermi–Dirac distributions: occupation of electron states near the Fermi energy, photons in a mode, and the test nℓ_Q³ for when quantum statistics matter.",
    "使用麦克斯韦–玻尔兹曼、玻色–爱因斯坦和费米–狄拉克分布：费米能附近电子态的占据、一个模式中的光子，以及判断量子统计何时重要的 nℓ_Q³。",
  ),
  strand: "modern",
  prerequisites: ["lasers-and-stimulated-emission", "pauli-principle-and-x-ray-spectra"],
  encompasses: [],
  intro: t(
    "How particles share energy depends on what they are. Classical particles follow the Boltzmann factor; bosons crowd into the same state; fermions refuse to share. The difference shows only when the particles' waves overlap, and then it explains blackbody light, metals, white dwarfs and superfluids.",
    "粒子怎样分配能量取决于它们是什么。经典粒子遵循玻尔兹曼因子；玻色子挤进同一个态；费米子拒绝共用。只有当粒子的波彼此重叠时差别才显现，而那时它解释了黑体辐射、金属、白矮星和超流体。",
  ),
  knowledgePoints: [fdKP, beKP, degenKP],
};

// Superconductivity

/** superconductors are type I superconductors with their names in both languages, T_c in K, B_c(0) in mT and a temperature in K. */
const superconductors = [
  ["lead", "铅", 7.2, 80.3, 4.2],
  ["mercury", "汞", 4.15, 41.1, 2],
  ["tin", "锡", 3.72, 30.5, 1.5],
  ["indium", "铟", 3.41, 28.2, 2.5],
  ["aluminium", "铝", 1.18, 10.5, 0.6],
  ["rhenium", "铼", 1.7, 20.1, 1],
  ["tantalum", "钽", 4.47, 82.9, 3],
  ["molybdenum", "钼", 0.92, 9.6, 0.5],
  ["zinc", "锌", 0.85, 5.4, 0.5],
  ["thallium", "铊", 2.38, 17.8, 1.8],
  ["gallium", "镓", 1.08, 5.8, 0.7],
  ["cadmium", "镉", 0.52, 2.8, 0.3],
] as const;

const criticalFieldKP = quantityKP(
  "critical-magnetic-field",
  t("The critical magnetic field", "临界磁场"),
  t(
    `Below its **critical temperature** $T_c$ a superconductor has exactly zero resistance and expels magnetic fields from its interior (the **Meissner effect**): it is a perfect diamagnet, not merely a perfect conductor. A strong enough field destroys the state. For a type I superconductor the **critical field** depends on temperature as

$$B_c(T) = B_c(0)\\left[1 - \\left(\\frac{T}{T_c}\\right)^{2}\\right],$$

falling to zero at $T_c$. The field of a current in the superconductor itself counts too, which limits the current a superconducting wire can carry. Type II materials, such as niobium–titanium, let the field in as quantized vortices and stay superconducting to far higher fields; they make the magnets of MRI scanners.

> **Watch out.** The temperature enters squared, as a fraction of $T_c$: not $1 - T/T_c$.`,
    `低于**临界温度** $T_c$ 时，超导体的电阻严格为零，并把磁场排出体内（**迈斯纳效应**）：它是完全抗磁体，而不仅仅是理想导体。足够强的磁场会破坏超导态。I 类超导体的**临界磁场**随温度的变化为

$$B_c(T) = B_c(0)\\left[1 - \\left(\\frac{T}{T_c}\\right)^{2}\\right],$$

在 $T_c$ 处降到零。超导体自身电流产生的磁场也算在内，这限制了超导线能承载的电流。II 类材料（如铌钛）以量子化涡旋的形式让磁场进入，在高得多的磁场下仍保持超导；核磁共振成像仪的磁体就用它们。

> **注意。** 温度以与 $T_c$ 之比的平方出现，不是 $1 - T/T_c$。`,
  ),
  superconductors,
  ([en, zh, tc, b0, T]) => {
    const r = T / tc;
    const bc = b0 * (1 - r * r);
    return {
      prompt: t(
        `${en.charAt(0).toUpperCase()}${en.slice(1)} becomes superconducting below $${qv(tc, "K")}$, with $B_c(0) = ${qv(b0, "mT")}$. What is the largest magnetic field it can expel at $${qv(T, "K")}$?`,
        `${zh}在 $${qv(tc, "K")}$ 以下成为超导体，$B_c(0) = ${qv(b0, "mT")}$。在 $${qv(T, "K")}$ 时它能排出的最大磁场是多少？`,
      ),
      answer: bc,
      unit: "mT",
      mistakes: [
        miss(b0 * (1 - r), "The critical field goes as 1 − (T/T_c)², not 1 − T/T_c.", "临界磁场按 1 − (T/T_c)² 变化，不是 1 − T/T_c。"),
        miss(b0 * (1 - r) ** 2, "Square the ratio T/T_c, then subtract from one.", "先把 T/T_c 平方，再用一减去它。"),
      ],
      reason: t(
        `$T/T_c = ${sh(T)}/${sh(tc)} = ${sh(r)}$, so
$$B_c = ${sh(b0)} \\times \\left(1 - ${sh(r)}^{2}\\right) = ${qv(bc, "mT")}.$$`,
        `$T/T_c = ${sh(T)}/${sh(tc)} = ${sh(r)}$，所以
$$B_c = ${sh(b0)} \\times \\left(1 - ${sh(r)}^{2}\\right) = ${qv(bc, "mT")}.$$`,
      ),
      check: t(
        `It lies between $0$ at $T_c$ and $${qv(b0, "mT")}$ at absolute zero. ✓`,
        `它介于 $T_c$ 时的 $0$ 与绝对零度时的 $${qv(b0, "mT")}$ 之间。✓`,
      ),
    };
  },
);

const gapKP = quantityKP(
  "the-superconducting-energy-gap",
  t("The energy gap", "能隙"),
  t(
    `The BCS theory explains superconductivity by **Cooper pairs**: two electrons of opposite momentum and spin, bound weakly through vibrations of the lattice. The pairs, being bosons, condense into one state, and breaking a pair costs the **energy gap** $2\\Delta$. At absolute zero BCS theory gives

$$2\\Delta(0) = 3.53\\,kT_c.$$

So photons can break pairs only if $hf \\ge 2\\Delta$: superconductors absorb microwaves weakly but far-infrared light strongly, and the threshold, measured by absorption or tunnelling, confirmed the theory. The gap is a few meV, a thousand times smaller than band gaps of semiconductors.

> **Watch out.** Breaking a pair frees two electrons, so the threshold is the full gap $2\\Delta = 3.53\\,kT_c$, not $\\Delta$.`,
    `BCS 理论用**库珀对**解释超导：两个动量和自旋相反的电子通过晶格振动弱束缚在一起。电子对是玻色子，凝聚到同一个态，拆开一对要花**能隙** $2\\Delta$。BCS 理论给出绝对零度时

$$2\\Delta(0) = 3.53\\,kT_c.$$

所以只有 $hf \\ge 2\\Delta$ 的光子才能拆开电子对：超导体对微波吸收很弱，对远红外光吸收很强，用吸收或隧穿测得的阈值证实了这一理论。能隙只有几 meV，比半导体的带隙小一千倍。

> **注意。** 拆开一对会放出两个电子，所以阈值是整个能隙 $2\\Delta = 3.53\\,kT_c$，不是 $\\Delta$。`,
  ),
  superconductors,
  ([en, zh, tc]) => {
    const gap = 3.53 * K_B * tc;
    const f = gap / H_PLANCK / 1e9;
    return {
      prompt: t(
        `${en.charAt(0).toUpperCase()}${en.slice(1)} has $T_c = ${qv(tc, "K")}$. Using BCS theory, find the lowest frequency of radiation that can break Cooper pairs in it near absolute zero.`,
        `${zh}的 $T_c = ${qv(tc, "K")}$。用 BCS 理论求接近绝对零度时能拆开其中库珀对的辐射的最低频率。`,
      ),
      answer: f,
      unit: "GHz",
      mistakes: [
        miss(
          f / 2,
          "A photon must supply the whole gap 2Δ = 3.53kT_c to break a pair.",
          "光子必须提供整个能隙 2Δ = 3.53kT_c 才能拆开一对。",
        ),
        miss(f / 3.53, "The gap is 3.53kT_c, not kT_c.", "能隙是 3.53kT_c，不是 kT_c。"),
      ],
      reason: t(
        `$2\\Delta = 3.53\\,kT_c = 3.53 \\times 1.381 \\times 10^{-23} \\times ${sh(tc)} = ${qv(gap, "J")}$ $(${qv(gap / E_CHARGE / 1e-3, "meV")})$, so
$$f = \\frac{2\\Delta}{h} = ${qv(f, "GHz")}.$$`,
        `$2\\Delta = 3.53\\,kT_c = 3.53 \\times 1.381 \\times 10^{-23} \\times ${sh(tc)} = ${qv(gap, "J")}$（$${qv(gap / E_CHARGE / 1e-3, "meV")}$），所以
$$f = \\frac{2\\Delta}{h} = ${qv(f, "GHz")}.$$`,
      ),
      check: t(
        `The wavelength, $${qv(C_LIGHT / (f * 1e9) / 1e-3, "mm")}$, lies in the microwave to far-infrared range, as measured. ✓`,
        `对应波长 $${qv(C_LIGHT / (f * 1e9) / 1e-3, "mm")}$，在微波到远红外范围，与测量相符。✓`,
      ),
    };
  },
);

/** fluxCases are a number of flux quanta and a ring's radius in µm. */
const fluxCases = [
  [1, 10],
  [1, 5],
  [3, 20],
  [10, 50],
  [2, 1],
  [5, 100],
  [1, 2],
  [4, 25],
  [25, 200],
  [7, 30],
  [1, 0.5],
  [12, 40],
] as const;

/** PHI_0 is the superconducting flux quantum h/2e in Wb. */
const PHI_0 = H_PLANCK / (2 * E_CHARGE);

const fluxKP = quantityKP(
  "flux-quantization-in-a-ring",
  t("Flux quantization", "磁通量子化"),
  t(
    `The Cooper pairs of a superconductor share one wave function, which must be single-valued round a ring. This forces the magnetic flux through a superconducting ring to come in whole numbers of the **flux quantum**

$$\\Phi_0 = \\frac{h}{2e} = 2.07 \\times 10^{-15}\\ \\mathrm{Wb},$$

with $2e$ because the carriers are pairs. A ring cooled in a field traps the nearest whole number of quanta, and keeps them by a persistent current. Measuring $h/2e$ in 1961 was the first direct evidence for pairs; today SQUIDs count fractions of $\\Phi_0$ to detect fields of the human brain.

> **Watch out.** The quantum is $h/2e$, half of $h/e$, because each carrier has charge $2e$.`,
    `超导体中的库珀对共有一个波函数，它绕环一周必须单值。这迫使穿过超导环的磁通量只能是**磁通量子**

$$\\Phi_0 = \\frac{h}{2e} = 2.07 \\times 10^{-15}\\ \\mathrm{Wb}$$

的整数倍，其中是 $2e$，因为载流子是电子对。在磁场中冷却的环俘获最接近的整数个量子，并用持续电流保持住。1961 年测出 $h/2e$ 是电子对存在的第一个直接证据；今天的超导量子干涉器件能分辨 $\\Phi_0$ 的分数，用来探测人脑的磁场。

> **注意。** 量子是 $h/2e$，是 $h/e$ 的一半，因为每个载流子带电 $2e$。`,
  ),
  fluxCases,
  ([N, r]) => {
    const area = Math.PI * (r * 1e-6) ** 2;
    const b = ((N * PHI_0) / area) * 1e6;
    return {
      prompt: t(
        `A thin superconducting ring of radius $${qv(r, "µm")}$ holds exactly ${N === 1 ? "one flux quantum" : `${N} flux quanta`}. What uniform field through the ring corresponds to this flux?`,
        `半径为 $${qv(r, "µm")}$ 的细超导环中恰好有 ${N} 个磁通量子。与这一磁通量对应的穿过环的均匀磁场是多少？`,
      ),
      answer: b,
      unit: "µT",
      mistakes: [
        miss(2 * b, "Superconducting carriers are pairs: Φ₀ = h/2e, not h/e.", "超导载流子是电子对：Φ₀ = h/2e，不是 h/e。"),
        miss(b * Math.PI, "Divide by the area πr², including π.", "要除以面积 πr²，包括 π。"),
        miss(b / 4, "r is the radius; the area is πr².", "r 是半径，面积是 πr²。"),
      ],
      reason: t(
        `$\\Phi = N\\Phi_0 = ${N} \\times ${sh(PHI_0)}\\ \\mathrm{Wb}$ and $A = \\pi r^{2} = ${sh(area)}\\ \\mathrm{m^{2}}$, so
$$B = \\frac{N\\Phi_0}{\\pi r^{2}} = ${qv(b, "µT")}.$$`,
        `$\\Phi = N\\Phi_0 = ${N} \\times ${sh(PHI_0)}\\ \\mathrm{Wb}$，$A = \\pi r^{2} = ${sh(area)}\\ \\mathrm{m^{2}}$，所以
$$B = \\frac{N\\Phi_0}{\\pi r^{2}} = ${qv(b, "µT")}.$$`,
      ),
      check: t(
        `For comparison the Earth's field is about $50\\ \\mu\\mathrm{T}$: one quantum is a tiny flux, measurable only on small rings. ✓`,
        `作为比较，地磁场约 $50\\ \\mu\\mathrm{T}$：一个量子是极小的磁通量，只有在小环上才能测到。✓`,
      ),
    };
  },
);

export const superconductivity: TopicDef = {
  id: "superconductivity",
  title: t("Superconductivity", "超导"),
  summary: t(
    "Use the critical field B_c(T) = B_c(0)[1 − (T/T_c)²], the BCS gap 2Δ = 3.53kT_c and the flux quantum h/2e.",
    "使用临界磁场 B_c(T) = B_c(0)[1 − (T/T_c)²]、BCS 能隙 2Δ = 3.53kT_c 和磁通量子 h/2e。",
  ),
  strand: "modern",
  prerequisites: ["band-theory-of-solids"],
  encompasses: [],
  intro: t(
    "Cooled below a few kelvin, many metals lose all resistance and push magnetic fields out. The explanation, paired electrons condensed into one quantum state, shows up in three measurable ways: a critical field, an energy gap of a few meV, and magnetic flux that comes only in quanta of h/2e.",
    "许多金属冷却到几开以下就失去全部电阻，并把磁场排出。其解释，即凝聚到同一量子态的电子对，表现为三个可测的方面：临界磁场、几 meV 的能隙，以及只能以 h/2e 为单位出现的磁通量。",
  ),
  knowledgePoints: [criticalFieldKP, gapKP, fluxKP],
};

// The nuclear shell model and nuclear spin

/** shellLevels are the nuclear levels in order of filling, with their names, j, l and capacities. */
const shellLevels = [
  ["1s_{1/2}", 0.5, 0],
  ["1p_{3/2}", 1.5, 1],
  ["1p_{1/2}", 0.5, 1],
  ["1d_{5/2}", 2.5, 2],
  ["2s_{1/2}", 0.5, 0],
  ["1d_{3/2}", 1.5, 2],
  ["1f_{7/2}", 3.5, 3],
  ["2p_{3/2}", 1.5, 1],
  ["1f_{5/2}", 2.5, 3],
  ["2p_{1/2}", 0.5, 1],
  ["1g_{9/2}", 4.5, 4],
  ["1g_{7/2}", 3.5, 4],
] as const;

/** filledThrough counts the nucleons of one kind that fill every level up to and including level i. */
const filledThrough = (i: number): number => shellLevels.slice(0, i + 1).reduce((s, [, j]) => s + 2 * j + 1, 0);

const shellTable = `| level | $1s_{1/2}$ | $1p_{3/2}$ | $1p_{1/2}$ | $1d_{5/2}$ | $2s_{1/2}$ | $1d_{3/2}$ | $1f_{7/2}$ | $2p_{3/2}$ | $1f_{5/2}$ | $2p_{1/2}$ | $1g_{9/2}$ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| $2j + 1$ | 2 | 4 | 2 | 6 | 2 | 4 | 8 | 4 | 6 | 2 | 10 |`;

const shellTableZh = shellTable.replace("| level |", "| 能级 |");

const fillKP = quantityKP(
  "filling-nuclear-shells",
  t("Filling the nuclear shells", "填充原子核的壳层"),
  t(
    `Nuclei with $2, 8, 20, 28, 50, 82$ or $126$ protons or neutrons are unusually stable: more tightly bound, more abundant, with more stable isotopes. The **shell model** explains these **magic numbers**: each nucleon moves in the average potential of the others, filling levels as electrons do in atoms, protons and neutrons separately. The decisive ingredient is a strong **spin–orbit** force that splits each level of orbital $l$ into $j = l \\pm \\tfrac12$ and pushes $j = l + \\tfrac12$ down. A level holds $2j + 1$ nucleons of each kind. In order of filling:

${shellTable}

then $1g_{7/2}$ and more up to 82. The gaps after $1p_{1/2}$, $1d_{3/2}$, $1f_{7/2}$ and $1g_{9/2}$ make the magic numbers.

> **Watch out.** Count $2j + 1$, not $2(2l + 1)$: the spin–orbit force splits each $l$ into two levels, which is why 28 and 50 are magic.`,
    `质子数或中子数为 $2, 8, 20, 28, 50, 82$ 或 $126$ 的原子核特别稳定：结合得更紧，丰度更高，稳定同位素更多。**壳层模型**解释了这些**幻数**：每个核子在其余核子的平均势中运动，像原子中的电子那样逐级填充，质子和中子各自分开填。关键是很强的**自旋–轨道**作用，它把轨道 $l$ 的每个能级分裂成 $j = l \\pm \\tfrac12$，并把 $j = l + \\tfrac12$ 压低。每个能级可容纳每种核子 $2j + 1$ 个。按填充顺序：

${shellTableZh}

之后是 $1g_{7/2}$ 等，直到 82。$1p_{1/2}$、$1d_{3/2}$、$1f_{7/2}$ 和 $1g_{9/2}$ 之后的能隙给出幻数。

> **注意。** 每级数 $2j + 1$，不是 $2(2l + 1)$：自旋–轨道作用把每个 $l$ 分成两级，所以 28 和 50 才是幻数。`,
  ),
  shellLevels.map((_, i) => i),
  (i) => {
    const [name, j] = shellLevels[i] as (typeof shellLevels)[number];
    const total = filledThrough(i);
    const before = i > 0 ? filledThrough(i - 1) : 0;
    return {
      prompt: t(
        `In the shell model, how many protons are needed to fill every level up to and including $${name}$?`,
        `在壳层模型中，填满直到 $${name}$（含）的所有能级需要多少个质子？`,
      ),
      answer: total,
      unit: "",
      mistakes: [
        miss(before, `Include the ${name} level itself.`, `要包括 ${name} 能级本身。`),
        miss(2 * j + 1, "Add the capacities of all the lower levels too.", "还要加上所有更低能级的容量。"),
      ],
      reason: t(
        `Adding $2j + 1$ for each level in order: $${shellLevels
          .slice(0, i + 1)
          .map(([, jj]) => 2 * jj + 1)
          .join(" + ")} = ${total}$.`,
        `按顺序把每级的 $2j + 1$ 相加：$${shellLevels
          .slice(0, i + 1)
          .map(([, jj]) => 2 * jj + 1)
          .join(" + ")} = ${total}$。`,
      ),
      check: t(
        [2, 8, 20, 28, 50].includes(total)
          ? `${total} is a magic number: a large gap follows this level. ✓`
          : `${total} is not magic: the next level lies close above. ✓`,
        [2, 8, 20, 28, 50].includes(total) ? `${total} 是幻数：这一能级之后有很大的能隙。✓` : `${total} 不是幻数：下一能级紧挨在上方。✓`,
      ),
    };
  },
);

/** spinNuclei are odd-A nuclei with their symbols, Z and N; the odd nucleon sets the spin. */
const spinNuclei = [
  ["^{7}\\mathrm{Li}", 3, 4],
  ["^{9}\\mathrm{Be}", 4, 5],
  ["^{13}\\mathrm{C}", 6, 7],
  ["^{15}\\mathrm{N}", 7, 8],
  ["^{17}\\mathrm{O}", 8, 9],
  ["^{27}\\mathrm{Al}", 13, 14],
  ["^{29}\\mathrm{Si}", 14, 15],
  ["^{33}\\mathrm{S}", 16, 17],
  ["^{35}\\mathrm{Cl}", 17, 18],
  ["^{39}\\mathrm{K}", 19, 20],
  ["^{41}\\mathrm{Ca}", 20, 21],
  ["^{93}\\mathrm{Nb}", 41, 52],
] as const;

/** levelOf finds the level that holds the k-th nucleon of one kind. */
const levelOf = (k: number): number => shellLevels.findIndex((_, i) => filledThrough(i) >= k);

const spinKP = quantityKP(
  "ground-state-spin-of-odd-nuclei",
  t("The spin of an odd nucleus", "奇 A 核的自旋"),
  t(
    `Nucleons of the same kind pair off in a level, with opposite $m_j$, to total angular momentum zero. So every even–even nucleus has spin $0$, and in a nucleus with an odd number of protons or of neutrons the whole spin and parity come from the **one unpaired nucleon**:

$$I = j, \\qquad \\text{parity} = (-1)^{l}$$

of the level it occupies. Find which kind is odd, count to that nucleon through the filling order, and read off its level. For example ¹⁷O has 9 neutrons: 8 fill to $1p_{1/2}$, the ninth goes into $1d_{5/2}$, so $I = \\tfrac52$ with even parity, written $\\tfrac52^{+}$, as measured.

> **Watch out.** The spin is $j$ of the level, not its $l$ and not its capacity $2j + 1$.`,
    `同种核子在一个能级中两两配对，$m_j$ 相反，总角动量为零。所以偶偶核的自旋都是 $0$；质子数或中子数为奇数的核，其自旋和宇称完全来自**那个未配对的核子**：

$$I = j, \\qquad \\text{宇称} = (-1)^{l},$$

即它所在能级的值。先判断哪种核子为奇数，按填充顺序数到那个核子，读出它的能级。例如 ¹⁷O 有 9 个中子：8 个填到 $1p_{1/2}$，第九个进入 $1d_{5/2}$，所以 $I = \\tfrac52$，宇称为偶，记作 $\\tfrac52^{+}$，与测量一致。

> **注意。** 自旋是该能级的 $j$，不是它的 $l$，也不是容量 $2j + 1$。`,
  ),
  spinNuclei,
  ([sym, Z, N]) => {
    const oddProton = Z % 2 === 1;
    const k = oddProton ? Z : N;
    const i = levelOf(k);
    const [name, j, l] = shellLevels[i] as (typeof shellLevels)[number];
    const before = i > 0 ? filledThrough(i - 1) : 0;
    const kind: [string, string] = oddProton ? ["proton", "质子"] : ["neutron", "中子"];
    return {
      prompt: t(
        `Use the shell model to predict the ground-state spin $I$ of $${sym}$ ($Z = ${Z}$).`,
        `用壳层模型预言 $${sym}$（$Z = ${Z}$）基态的自旋 $I$。`,
      ),
      answer: j,
      unit: "",
      mistakes: [
        miss(l, "The spin is j of the level; l is its orbital part.", "自旋是能级的 j；l 只是轨道部分。"),
        miss(2 * j + 1, "2j + 1 is how many nucleons the level holds; the spin is j.", "2j + 1 是该能级能容纳的核子数；自旋是 j。"),
      ],
      reason: t(
        `$Z = ${Z}$, $N = ${N}$: the ${kind[0]}s are odd. Levels up to the one below hold ${before}, so ${kind[0]} number ${k} is in $${name}$, giving $I = ${sh(j)}$ with parity $(-1)^{${l}} = ${l % 2 === 0 ? "+" : "-"}$.`,
        `$Z = ${Z}$，$N = ${N}$：${kind[1]}数为奇数。之前的能级共容纳 ${before} 个，所以第 ${k} 个${kind[1]}在 $${name}$，得 $I = ${sh(j)}$，宇称 $(-1)^{${l}} = ${l % 2 === 0 ? "+" : "-"}$。`,
      ),
      check: t(
        `The even number of ${oddProton ? "neutrons" : "protons"} pairs to zero and adds nothing. ✓`,
        `偶数个${oddProton ? "中子" : "质子"}配对为零，没有贡献。✓`,
      ),
    };
  },
);

/** nmrNuclei are nuclei with their symbols, magnetic moments in nuclear magnetons, spins and a field in T. */
const nmrNuclei = [
  ["^{1}\\mathrm{H}", 2.7928, 0.5, 1.5],
  ["^{2}\\mathrm{H}", 0.8574, 1, 9.4],
  ["^{7}\\mathrm{Li}", 3.2564, 1.5, 7],
  ["^{13}\\mathrm{C}", 0.7024, 0.5, 11.7],
  ["^{15}\\mathrm{N}", -0.2831, 0.5, 14.1],
  ["^{17}\\mathrm{O}", -1.8938, 2.5, 9.4],
  ["^{19}\\mathrm{F}", 2.6289, 0.5, 3],
  ["^{23}\\mathrm{Na}", 2.2175, 1.5, 4.7],
  ["^{27}\\mathrm{Al}", 3.6415, 2.5, 11.7],
  ["^{31}\\mathrm{P}", 1.1316, 0.5, 7],
  ["^{39}\\mathrm{K}", 0.3915, 1.5, 18.8],
  ["^{59}\\mathrm{Co}", 4.627, 3.5, 2.35],
] as const;

/** MU_N is the nuclear magneton in J/T. */
const MU_N = 5.0508e-27;

const nmrKP = quantityKP(
  "nuclear-magnetic-resonance-frequency",
  t("Nuclear magnetic resonance", "核磁共振"),
  t(
    `A nucleus of spin $I$ has a magnetic moment $\\mu$, measured in **nuclear magnetons** $\\mu_N = e\\hbar/2m_p = 5.05 \\times 10^{-27}\\ \\mathrm{J/T}$, nearly two thousand times smaller than the Bohr magneton. In a field $B$ its $2I + 1$ orientations $m_I = -I, \\ldots, I$ have energies $-\\mu B\\,m_I/I$, equally spaced by $|\\mu| B/I$. Radio waves of frequency

$$f = \\frac{|\\mu| B}{Ih}$$

drive transitions between neighbouring levels: **nuclear magnetic resonance**. Each nucleus resonates at its own frequency, protons at $42.6\\ \\mathrm{MHz}$ per tesla, so NMR identifies nuclei and, through tiny shifts, their chemical surroundings; MRI maps protons in the body.

> **Watch out.** Divide by the spin $I$: the levels are $\\mu B/I$ apart. For spin ½ that is $2\\mu B$, for spin 1 just $\\mu B$.`,
    `自旋为 $I$ 的原子核有磁矩 $\\mu$，以**核磁子** $\\mu_N = e\\hbar/2m_p = 5.05 \\times 10^{-27}\\ \\mathrm{J/T}$ 为单位，比玻尔磁子小近两千倍。在磁场 $B$ 中它的 $2I + 1$ 个取向 $m_I = -I, \\ldots, I$ 的能量为 $-\\mu B\\,m_I/I$，间隔均为 $|\\mu| B/I$。频率为

$$f = \\frac{|\\mu| B}{Ih}$$

的射频波引起相邻能级间的跃迁：**核磁共振**。每种原子核在各自的频率共振，质子为每特斯拉 $42.6\\ \\mathrm{MHz}$，所以核磁共振能辨认原子核，并通过微小的位移辨认其化学环境；磁共振成像描绘体内质子的分布。

> **注意。** 要除以自旋 $I$：能级间隔为 $\\mu B/I$。自旋 ½ 时为 $2\\mu B$，自旋 1 时就是 $\\mu B$。`,
  ),
  nmrNuclei,
  ([sym, mu, I, B]) => {
    const f = (Math.abs(mu) * MU_N * B) / (I * H_PLANCK) / 1e6;
    return {
      prompt: t(
        `$${sym}$ has spin $I = ${sh(I)}$ and magnetic moment $\\mu = ${sh(mu, 5)}\\,\\mu_N$. At what frequency does it resonate in a field of $${qv(B, "T")}$?`,
        `$${sym}$ 的自旋 $I = ${sh(I)}$，磁矩 $\\mu = ${sh(mu, 5)}\\,\\mu_N$。它在 $${qv(B, "T")}$ 的磁场中的共振频率是多少？`,
      ),
      answer: f,
      unit: "MHz",
      mistakes: [
        miss(f * I, "The levels are μB/I apart: divide by the spin.", "能级间隔为 μB/I：要除以自旋。"),
        miss(f * 2 * I, "2μB/h holds only for spin ½; in general the spacing is μB/I.", "2μB/h 只适用于自旋 ½；一般间隔为 μB/I。"),
        miss(f * 2 * Math.PI, "That is the angular frequency ω; f = ω/2π.", "这是角频率 ω；f = ω/2π。"),
      ],
      reason: t(
        `$$f = \\frac{|\\mu| B}{Ih} = \\frac{${sh(Math.abs(mu), 5)} \\times 5.051 \\times 10^{-27} \\times ${sh(B)}}{${sh(I)} \\times 6.626 \\times 10^{-34}} = ${qv(f, "MHz")}.$$`,
        `$$f = \\frac{|\\mu| B}{Ih} = \\frac{${sh(Math.abs(mu), 5)} \\times 5.051 \\times 10^{-27} \\times ${sh(B)}}{${sh(I)} \\times 6.626 \\times 10^{-34}} = ${qv(f, "MHz")}.$$`,
      ),
      check: t(
        `That is $${sh(f / B)}\\ \\mathrm{MHz}$ per tesla${sym.includes("{1}") ? ", the familiar 42.6 MHz/T of protons" : ", below the protons' 42.6 MHz/T"}. ✓`,
        `即每特斯拉 $${sh(f / B)}\\ \\mathrm{MHz}$${sym.includes("{1}") ? "，正是熟悉的质子 42.6 MHz/T" : "，低于质子的 42.6 MHz/T"}。✓`,
      ),
    };
  },
);

export const nuclearShellModelAndNuclearSpin: TopicDef = {
  id: "nuclear-shell-model-and-nuclear-spin",
  title: t("The Nuclear Shell Model and Nuclear Spin", "原子核壳层模型与核自旋"),
  summary: t(
    "Fill nuclear levels split by the spin–orbit force to find the magic numbers, predict the spins of odd nuclei, and find their nuclear magnetic resonance frequencies.",
    "按被自旋–轨道作用分裂的核能级填充核子，得出幻数，预言奇 A 核的自旋，并求它们的核磁共振频率。",
  ),
  strand: "modern",
  prerequisites: ["binding-energy-and-the-liquid-drop-model", "spin-and-the-zeeman-effect"],
  encompasses: [],
  intro: t(
    "The liquid drop explains the binding energy curve but not why nuclei with 2, 8, 20, 28, 50, 82 or 126 nucleons stand out. The shell model does: nucleons fill levels like electrons in atoms, with a strong spin–orbit force. It also predicts nuclear spins, which nuclear magnetic resonance measures.",
    "液滴模型解释了结合能曲线，却解释不了为什么核子数为 2、8、20、28、50、82 或 126 的核与众不同。壳层模型做到了：核子像原子中的电子那样填充能级，并有很强的自旋–轨道作用。它还能预言核自旋，而核磁共振可以测量核自旋。",
  ),
  knowledgePoints: [fillKP, spinKP, nmrKP],
};

// Gravitational redshift and black holes

/** heights are heights in m with what they are, in both languages. */
const heights = [
  [22.5, "the Harvard tower of Pound and Rebka's experiment", "庞德和雷布卡实验中的哈佛塔楼"],
  [0.33, "the upper of two optical clocks compared in 2010", "2010 年比较的两台光钟中较高的一台"],
  [74, "a 74 m tower", "74 m 高的塔"],
  [443, "the top of the Empire State Building", "帝国大厦楼顶"],
  [632, "the top of the Shanghai Tower", "上海中心大厦顶部"],
  [828, "the top of the Burj Khalifa", "哈利法塔顶部"],
  [1600, "Denver, 1600 m up", "海拔 1600 m 的丹佛"],
  [3650, "Lhasa, 3650 m up", "海拔 3650 m 的拉萨"],
  [8849, "the summit of Everest", "珠穆朗玛峰顶"],
  [10000, "an airliner at 10 km", "10 km 高的客机"],
  [1, "a shelf 1 m higher", "高 1 m 的架子"],
  [5000, "a mountain observatory at 5000 m", "海拔 5000 m 的山地天文台"],
] as const;

const redshiftKP = quantityKP(
  "gravitational-redshift-near-the-earth",
  t("Gravitational redshift", "引力红移"),
  t(
    `Einstein's **equivalence principle** says a uniform gravitational field cannot be told apart from an accelerating frame. Light sent up a height $H$ in a rocket accelerating at $g$ takes $H/c$ to arrive, by which time the receiver moves at $gH/c$ away from where the light was sent: it sees a Doppler shift. So in a gravitational field light climbing $H$ is **redshifted** by

$$\\frac{\\Delta f}{f} = \\frac{gH}{c^{2}},$$

and in general by the change of gravitational potential over $c^{2}$. Equivalently, clocks run faster higher up. Pound and Rebka measured the shift of $\\gamma$ rays over $22.5\\ \\mathrm{m}$ in 1959; optical clocks now detect it over $33\\ \\mathrm{cm}$.

> **Watch out.** Divide by $c^{2}$, not $c$: the shift is a ratio of energies, $mgH$ against $mc^{2}$.`,
    `爱因斯坦的**等效原理**指出，均匀引力场与加速参考系无法区分。在以 $g$ 加速的火箭中，光向上传播高度 $H$ 要用 $H/c$，此时接收者已相对发射时以 $gH/c$ 远离：它看到多普勒频移。所以在引力场中光上升 $H$ 时**红移**

$$\\frac{\\Delta f}{f} = \\frac{gH}{c^{2}},$$

一般地等于引力势的变化除以 $c^{2}$。等价地说，高处的时钟走得快。1959 年庞德和雷布卡测出了 $\\gamma$ 射线上升 $22.5\\ \\mathrm{m}$ 的频移；如今光钟在 $33\\ \\mathrm{cm}$ 的高度差上就能测到。

> **注意。** 要除以 $c^{2}$，不是 $c$：频移是能量之比，$mgH$ 比 $mc^{2}$。`,
  ),
  heights,
  ([h, en, zh]) => {
    const z = (9.81 * h) / C_LIGHT ** 2;
    return {
      prompt: t(
        `Light is sent from the ground up to ${en}, $${qv(h, "m")}$ above. By what fraction $\\Delta f/f$ is its frequency lowered on arrival? ($g = 9.81\\ \\mathrm{m/s^{2}}$)`,
        `光从地面向上发送到${zh}，高 $${qv(h, "m")}$。到达时其频率降低的比例 $\\Delta f/f$ 是多少？（$g = 9.81\\ \\mathrm{m/s^{2}}$）`,
      ),
      answer: z,
      unit: "",
      mistakes: [
        miss(z * C_LIGHT, "Divide gH by c², not c.", "gH 要除以 c²，不是 c。"),
        miss(z / 2, "The shift is gH/c², with no factor ½.", "频移为 gH/c²，没有因子 ½。"),
      ],
      reason: t(
        `$$\\frac{\\Delta f}{f} = \\frac{gH}{c^{2}} = \\frac{9.81 \\times ${sh(h)}}{(3.00 \\times 10^{8})^{2}} = ${sh(z)}.$$`,
        `$$\\frac{\\Delta f}{f} = \\frac{gH}{c^{2}} = \\frac{9.81 \\times ${sh(h)}}{(3.00 \\times 10^{8})^{2}} = ${sh(z)}.$$`,
      ),
      check: t(
        `A clock there gains $${sh(z * 86400 * 1e9)}\\ \\mathrm{ns}$ a day: tiny, but within reach of modern clocks. ✓`,
        `那里的时钟每天快 $${sh(z * 86400 * 1e9)}\\ \\mathrm{ns}$：极小，但现代时钟能测到。✓`,
      ),
    };
  },
);

/** SUN is the mass of the Sun in kg. */
const SUN = 1.989e30;

/** holeCases are a mass in kg, what it is in both languages, and the unit to answer in. */
const holeCases = [
  [SUN, "the Sun", "太阳", "km"],
  [5.972e24, "the Earth", "地球", "mm"],
  [7.35e22, "the Moon", "月球", "mm"],
  [1.898e27, "Jupiter", "木星", "m"],
  [10 * SUN, "a star of 10 solar masses", "10 倍太阳质量的恒星", "km"],
  [
    4.3e6 * SUN,
    "Sagittarius A*, the Milky Way's central black hole (4.3 million solar masses)",
    "银河系中心黑洞人马座 A*（430 万倍太阳质量）",
    "km",
  ],
  [6.5e9 * SUN, "M87*, the first black hole imaged (6.5 billion solar masses)", "第一个被拍摄的黑洞 M87*（65 亿倍太阳质量）", "km"],
  [1.4 * SUN, "a neutron star of 1.4 solar masses", "1.4 倍太阳质量的中子星", "km"],
  [70, "a person of 70 kg", "70 kg 的人", "m"],
  [3 * SUN, "a stellar black hole of 3 solar masses", "3 倍太阳质量的恒星级黑洞", "km"],
  [1.5e12 * SUN, "the whole Milky Way (1.5 × 10¹² solar masses)", "整个银河系（1.5 × 10¹² 倍太阳质量）", "km"],
  [6.4e23, "Mars", "火星", "mm"],
] as const;

/** unitScale is the size in m of the units used for Schwarzschild radii. */
const unitScale: Record<string, number> = { km: 1e3, m: 1, mm: 1e-3 };

const schwarzschildKP = quantityKP(
  "schwarzschild-radius",
  t("The Schwarzschild radius", "史瓦西半径"),
  t(
    `A mass $M$ squeezed inside the **Schwarzschild radius**

$$R_S = \\frac{2GM}{c^{2}}$$

becomes a **black hole**: nothing that crosses this event horizon, not even light, can come back out. Newton's escape speed $\\sqrt{2GM/r}$ happens to reach $c$ at the same radius, though general relativity is needed to explain why light cannot escape. Clocks near the horizon run slow, by $\\sqrt{1 - R_S/r}$, and light climbing out is redshifted without limit as it starts closer to $R_S$. The Sun's $R_S$ is $3\\ \\mathrm{km}$; for the Earth it is the size of a marble.

> **Watch out.** The factor is $2GM/c^{2}$; $GM/c^{2}$ is half the Schwarzschild radius.`,
    `质量 $M$ 被压缩到**史瓦西半径**

$$R_S = \\frac{2GM}{c^{2}}$$

以内就成为**黑洞**：任何越过这个事件视界的东西，连光在内，都无法返回。牛顿的逃逸速度 $\\sqrt{2GM/r}$ 恰好也在这一半径处达到 $c$，不过要用广义相对论才能解释光为什么逃不出来。视界附近的时钟按 $\\sqrt{1 - R_S/r}$ 变慢，从越接近 $R_S$ 处出发向外传播的光红移越大，没有上限。太阳的 $R_S$ 为 $3\\ \\mathrm{km}$；地球的只有弹珠大小。

> **注意。** 系数是 $2GM/c^{2}$；$GM/c^{2}$ 只是史瓦西半径的一半。`,
  ),
  holeCases,
  ([m, en, zh, unit]) => {
    const rs = (2 * G * m) / C_LIGHT ** 2;
    const scale = unitScale[unit] ?? 1;
    return {
      prompt: t(`What is the Schwarzschild radius of ${en}, mass $${qv(m, "kg")}$?`, `${zh}（质量 $${qv(m, "kg")}$）的史瓦西半径是多少？`),
      answer: rs / scale,
      unit,
      mistakes: [
        miss(rs / 2 / scale, "R_S = 2GM/c²: the factor 2 is part of it.", "R_S = 2GM/c²：要有因子 2。"),
        miss((rs * C_LIGHT) / scale, "Divide by c², not c.", "要除以 c²，不是 c。"),
      ],
      reason: t(
        `$$R_S = \\frac{2GM}{c^{2}} = \\frac{2 \\times 6.67 \\times 10^{-11} \\times ${sh(m)}}{(3.00 \\times 10^{8})^{2}} = ${qv(rs, "m")} = ${qv(rs / scale, unit)}.$$`,
        `$$R_S = \\frac{2GM}{c^{2}} = \\frac{2 \\times 6.67 \\times 10^{-11} \\times ${sh(m)}}{(3.00 \\times 10^{8})^{2}} = ${qv(rs, "m")} = ${qv(rs / scale, unit)}.$$`,
      ),
      check: t("R_S grows in proportion to the mass: about 2.95 km for each solar mass. ✓", "R_S 与质量成正比：每个太阳质量约 2.95 km。✓"),
    };
  },
);

/** orbitCases are orbit radii in m with what they are, in both languages. */
const orbitCases = [
  [6.78e6, "the International Space Station", "国际空间站"],
  [6.92e6, "the Hubble Space Telescope", "哈勃空间望远镜"],
  [7.2e6, "a polar weather satellite", "极轨气象卫星"],
  [8e6, "a satellite 1600 km up", "高 1600 km 的卫星"],
  [9.56e6, "a satellite at 1.5 Earth radii", "位于 1.5 倍地球半径处的卫星"],
  [1.2e7, "a satellite at 12 000 km", "位于 12 000 km 处的卫星"],
  [2.03e7, "a satellite at 20 300 km", "位于 20 300 km 处的卫星"],
  [2.551e7, "a GLONASS navigation satellite", "格洛纳斯导航卫星"],
  [2.656e7, "a GPS satellite", "GPS 卫星"],
  [2.96e7, "a Galileo navigation satellite", "伽利略导航卫星"],
  [4.2164e7, "a geostationary satellite", "地球静止卫星"],
  [3.84e8, "a clock carried at the Moon's distance", "位于月球距离处的时钟"],
] as const;

/** M_EARTH is the mass of the Earth in kg and R_EARTH its radius in m. */
const M_EARTH = 5.972e24;
const R_EARTH = 6.37e6;

const orbitClockKP = quantityKP(
  "clocks-in-orbit",
  t("Clocks in orbit", "轨道上的时钟"),
  t(
    `A clock in a circular orbit of radius $r$ differs from one on the ground for two reasons:

- **gravity**: it is higher in the potential, so it runs fast by $\\dfrac{GM}{c^{2}}\\left(\\dfrac1R - \\dfrac1r\\right)$;
- **speed**: it moves at $v = \\sqrt{GM/r}$, so time dilation makes it run slow by $\\dfrac{v^{2}}{2c^{2}} = \\dfrac{GM}{2rc^{2}}$.

(The ground clock's own speed from the Earth's rotation is small and is ignored here.) Multiplying the net fraction by $86\\,400\\ \\mathrm{s}$ gives the gain per day. For GPS the gravitational gain, about $+45\\ \\mu\\mathrm{s}$, beats the loss from speed, about $-7\\ \\mu\\mathrm{s}$; uncorrected, $38\\ \\mu\\mathrm{s}$ a day would put positions off by about $10\\ \\mathrm{km}$ a day. Low orbits, such as the space station's, lose more from speed than they gain from height.

> **Watch out.** The two effects have opposite signs: gravity speeds the orbiting clock up, motion slows it down.`,
    `在半径为 $r$ 的圆轨道上的时钟与地面上的时钟有两点不同：

- **引力**：它在引力势中更高，所以走快 $\\dfrac{GM}{c^{2}}\\left(\\dfrac1R - \\dfrac1r\\right)$；
- **速度**：它以 $v = \\sqrt{GM/r}$ 运动，时间延缓使它走慢 $\\dfrac{v^{2}}{2c^{2}} = \\dfrac{GM}{2rc^{2}}$。

（地面时钟随地球自转的速度很小，这里忽略。）净比例乘以 $86\\,400\\ \\mathrm{s}$ 就是每天快的时间。对 GPS，引力使其快约 $+45\\ \\mu\\mathrm{s}$，超过速度造成的约 $-7\\ \\mu\\mathrm{s}$；若不修正，每天 $38\\ \\mu\\mathrm{s}$ 会使定位每天偏差约 $10\\ \\mathrm{km}$。低轨道（如空间站）因速度损失的比因高度得到的多。

> **注意。** 两个效应符号相反：引力使轨道上的时钟变快，运动使它变慢。`,
  ),
  orbitCases,
  ([r, en, zh]) => {
    const gm = (G * M_EARTH) / C_LIGHT ** 2;
    const grav = gm * (1 / R_EARTH - 1 / r) * 86400 * 1e6;
    const vel = (gm / (2 * r)) * 86400 * 1e6;
    const net = grav - vel;
    return {
      prompt: t(
        `A clock rides on ${en}, in a circular orbit of radius $${qv(r, "m")}$. Compared with a clock on the ground ($R = ${qv(R_EARTH, "m")}$, $M = ${qv(M_EARTH, "kg")}$), how much does it gain per day? (Negative if it loses.)`,
        `一台时钟随${zh}在半径为 $${qv(r, "m")}$ 的圆轨道上运行。与地面上的时钟（$R = ${qv(R_EARTH, "m")}$，$M = ${qv(M_EARTH, "kg")}$）相比，它每天快多少？（变慢则为负。）`,
      ),
      answer: net,
      unit: "µs",
      mistakes: [
        miss(grav, "Include the slowing from the orbital speed, v²/2c².", "还要计入轨道速度造成的变慢 v²/2c²。"),
        miss(-vel, "Include the gain from being higher in the gravitational potential.", "还要计入在引力势中位置更高带来的变快。"),
        miss(grav + vel, "Motion slows a clock: subtract v²/2c².", "运动使时钟变慢：要减去 v²/2c²。"),
      ],
      reason: t(
        `$GM/c^{2} = ${qv(gm, "m")}$. Gravity: $${sh(gm)} \\times \\left(\\frac{1}{${sh(R_EARTH)}} - \\frac{1}{${sh(r)}}\\right) \\times 86\\,400\\ \\mathrm{s} = ${qv(grav, "µs")}$. Speed: $\\frac{${sh(gm)}}{2 \\times ${sh(r)}} \\times 86\\,400\\ \\mathrm{s} = ${qv(vel, "µs")}$. Net: $${sh(grav)} - ${sh(vel)} = ${qv(net, "µs")}$ per day.`,
        `$GM/c^{2} = ${qv(gm, "m")}$。引力：$${sh(gm)} \\times \\left(\\frac{1}{${sh(R_EARTH)}} - \\frac{1}{${sh(r)}}\\right) \\times 86\\,400\\ \\mathrm{s} = ${qv(grav, "µs")}$。速度：$\\frac{${sh(gm)}}{2 \\times ${sh(r)}} \\times 86\\,400\\ \\mathrm{s} = ${qv(vel, "µs")}$。净结果：每天 $${sh(grav)} - ${sh(vel)} = ${qv(net, "µs")}$。`,
      ),
      check: t(
        `The two effects cancel at $r = 1.5R$; this orbit is ${r > 1.5 * R_EARTH + 1e4 ? "higher, so the clock gains" : r < 1.5 * R_EARTH - 1e4 ? "lower, so the clock loses" : "right there, so the net effect is tiny"}. ✓`,
        `两种效应在 $r = 1.5R$ 处抵消；该轨道${r > 1.5 * R_EARTH + 1e4 ? "更高，所以时钟变快" : r < 1.5 * R_EARTH - 1e4 ? "更低，所以时钟变慢" : "恰在此处，所以净效应很小"}。✓`,
      ),
    };
  },
);

export const gravitationalRedshiftAndBlackHoles: TopicDef = {
  id: "gravitational-redshift-and-black-holes",
  title: t("Gravitational Redshift and Black Holes", "引力红移与黑洞"),
  summary: t(
    "Use the equivalence principle for the gravitational redshift gH/c², find Schwarzschild radii 2GM/c², and combine gravity and speed for clocks in orbit.",
    "用等效原理得出引力红移 gH/c²，求史瓦西半径 2GM/c²，并综合引力和速度两种效应分析轨道上的时钟。",
  ),
  strand: "modern",
  prerequisites: ["spacetime-interval-and-proper-time", "universal-gravitation"],
  encompasses: [],
  intro: t(
    "General relativity starts from one observation: in free fall gravity disappears. It follows that light loses frequency as it climbs, that clocks run faster higher up, and that enough mass in a small enough space traps light altogether. GPS satellites must correct for both gravity and speed every day.",
    "广义相对论始于一个观察：自由下落时引力消失了。由此可知光上升时频率降低，高处的时钟走得快，足够多的质量压缩到足够小的空间就会把光完全困住。GPS 卫星每天都必须同时修正引力和速度两种效应。",
  ),
  knowledgePoints: [redshiftKP, schwarzschildKP, orbitClockKP],
};

// Nuclear cross sections and neutron activation

/** targets are target nuclides with names in both languages, sample mass in g, molar mass in g/mol, isotopic abundance, capture cross section in b and neutron flux in cm⁻²·s⁻¹. */
const targets = [
  ["gold-197", "金-197", 0.5, 196.97, 1, 98.7, 1e10],
  ["cobalt-59", "钴-59", 1, 58.93, 1, 37.2, 1e12],
  ["sodium-23", "钠-23", 2, 22.99, 1, 0.53, 1e13],
  ["manganese-55", "锰-55", 0.2, 54.94, 1, 13.3, 5e11],
  ["aluminium-27", "铝-27", 5, 26.98, 1, 0.231, 1e12],
  ["copper-63 in natural copper", "天然铜中的铜-63", 1, 63.55, 0.692, 4.5, 2e12],
  ["indium-115 in natural indium", "天然铟中的铟-115", 0.1, 114.82, 0.957, 202, 1e9],
  ["silver-109 in natural silver", "天然银中的银-109", 0.3, 107.87, 0.482, 91, 1e11],
  ["iridium-191 in natural iridium", "天然铱中的铱-191", 0.05, 192.22, 0.373, 954, 1e10],
  ["scandium-45", "钪-45", 0.5, 44.96, 1, 27.2, 1e12],
  ["europium-151 in natural europium", "天然铕中的铕-151", 0.01, 151.96, 0.478, 9200, 1e11],
  ["iron-58 in natural iron", "天然铁中的铁-58", 10, 55.85, 0.0028, 1.3, 1e13],
] as const;

const rateKP = quantityKP(
  "reaction-rate-from-a-cross-section",
  t("The reaction rate from a cross section", "由截面求反应率"),
  t(
    `How likely a nucleus is to react with a passing particle is measured by its **cross section** $\\sigma$, the effective target area it presents. Nuclear cross sections are measured in **barns**, $1\\ \\mathrm{b} = 10^{-24}\\ \\mathrm{cm^{2}} = 10^{-28}\\ \\mathrm{m^{2}}$, roughly the geometric size of a nucleus, though slow neutrons can see far larger ones. A thin sample of $N$ target nuclei in a flux $\\Phi$ (particles per cm² per second) reacts at

$$R = \\sigma\\,\\Phi\\,N, \\qquad N = \\frac{m}{M}\\,N_A\\,a,$$

with $a$ the isotopic abundance of the target nuclide. Capturing neutrons, stable nuclei become radioactive: **neutron activation**, used to make medical isotopes and to find traces of elements in samples.

> **Watch out.** Convert barns to cm² to match a flux per cm², and count only the target isotope.`,
    `原子核与经过的粒子发生反应的可能性用**截面** $\\sigma$ 表示，即它呈现的有效靶面积。核截面以**靶恩**为单位，$1\\ \\mathrm{b} = 10^{-24}\\ \\mathrm{cm^{2}} = 10^{-28}\\ \\mathrm{m^{2}}$，大致是原子核的几何大小，但慢中子看到的截面可以大得多。$N$ 个靶核组成的薄样品处在通量 $\\Phi$（每平方厘米每秒的粒子数）中，反应率为

$$R = \\sigma\\,\\Phi\\,N, \\qquad N = \\frac{m}{M}\\,N_A\\,a,$$

其中 $a$ 是靶核素的同位素丰度。稳定核俘获中子后变成放射性核：这就是**中子活化**，用于制备医用同位素和查找样品中的微量元素。

> **注意。** 通量按每平方厘米计时，要把靶恩换成 cm²，并且只计靶同位素。`,
  ),
  targets,
  ([en, zh, m, M, a, sigma, phi]) => {
    const N = (m / M) * N_A * a;
    const R = sigma * 1e-24 * phi * N;
    return {
      prompt: t(
        `A $${qv(m, "g")}$ sample (molar mass $${sh(M, 4)}\\ \\mathrm{g/mol}$${a < 1 ? `, ${sh(a * 100)}\\%$ of atoms being the target nuclide` : ""}) is placed in a thermal neutron flux of $${sh(phi)}\\ \\mathrm{cm^{-2}\\,s^{-1}}$. The capture cross section of ${en} is $${sh(sigma)}\\ \\mathrm{b}$. How many captures happen per second?`,
        `$${qv(m, "g")}$ 样品（摩尔质量 $${sh(M, 4)}\\ \\mathrm{g/mol}$${a < 1 ? `，其中 $${sh(a * 100)}\\%$ 的原子是靶核素` : ""}）放在 $${sh(phi)}\\ \\mathrm{cm^{-2}\\,s^{-1}}$ 的热中子通量中。${zh}的俘获截面为 $${sh(sigma)}\\ \\mathrm{b}$。每秒发生多少次俘获？`,
      ),
      answer: R,
      unit: "s^-1",
      mistakes: [
        miss(R / a, "Only the target isotope captures: multiply by its abundance.", "只有靶同位素俘获中子：要乘以它的丰度。"),
        miss(R * 1e-4, "With the flux per cm², 1 b = 10⁻²⁴ cm², not 10⁻²⁸.", "通量按每平方厘米计时，1 b = 10⁻²⁴ cm²，不是 10⁻²⁸。"),
        miss(R / N_A, "Count nuclei, not moles: multiply by Avogadro's number.", "要数原子核，不是摩尔：乘以阿伏伽德罗常数。"),
      ],
      reason: t(
        `$N = \\dfrac{${sh(m)}}{${sh(M, 4)}} \\times 6.022 \\times 10^{23}${a < 1 ? ` \\times ${sh(a)}` : ""} = ${sh(N)}$ target nuclei, so
$$R = \\sigma\\Phi N = ${sh(sigma)} \\times 10^{-24} \\times ${sh(phi)} \\times ${sh(N)} = ${qv(R, "s^-1")}.$$`,
        `$N = \\dfrac{${sh(m)}}{${sh(M, 4)}} \\times 6.022 \\times 10^{23}${a < 1 ? ` \\times ${sh(a)}` : ""} = ${sh(N)}$ 个靶核，所以
$$R = \\sigma\\Phi N = ${sh(sigma)} \\times 10^{-24} \\times ${sh(phi)} \\times ${sh(N)} = ${qv(R, "s^-1")}.$$`,
      ),
      check: t(
        `Each nucleus captures only once in $1/(\\sigma\\Phi) = ${qv(1 / (sigma * 1e-24 * phi), "s")}$ on average, so the sample is hardly used up. ✓`,
        `平均每个核要 $1/(\\sigma\\Phi) = ${qv(1 / (sigma * 1e-24 * phi), "s")}$ 才俘获一次，样品几乎不被消耗。✓`,
      ),
    };
  },
);

/** activationCases are a product with names in both languages, the capture rate in s⁻¹, its half-life and the irradiation time in a shared unit. */
const activationCases = [
  ["gold-198", "金-198", 5e8, 2.695, 1, "d"],
  ["sodium-24", "钠-24", 2e9, 15, 6, "h"],
  ["manganese-56", "锰-56", 8e8, 2.58, 5, "h"],
  ["aluminium-28", "铝-28", 3e9, 2.24, 3, "min"],
  ["copper-64", "铜-64", 1.2e9, 12.7, 24, "h"],
  ["indium-116m", "铟-116m", 4e7, 54.3, 30, "min"],
  ["silver-110", "银-110", 6e8, 24.6, 60, "s"],
  ["scandium-46", "钪-46", 2.5e9, 83.8, 7, "d"],
  ["iridium-192", "铱-192", 7e8, 73.8, 30, "d"],
  ["cobalt-60", "钴-60", 4e11, 1925, 100, "d"],
  ["iron-59", "铁-59", 3e7, 44.5, 10, "d"],
  ["manganese-56", "锰-56", 1.5e9, 2.58, 1, "h"],
] as const;

const activationKP = quantityKP(
  "activity-after-irradiation",
  t("Activity after irradiation", "辐照后的活度"),
  t(
    `While a sample is irradiated, radioactive nuclei are made at the steady rate $R$ and decay at $\\lambda N^{*}$. So $dN^{*}/dt = R - \\lambda N^{*}$, and starting from none,

$$A = \\lambda N^{*} = R\\left(1 - e^{-\\lambda t}\\right), \\qquad \\lambda = \\frac{\\ln 2}{T_{1/2}}.$$

The activity climbs towards the **saturation activity** $R$, where decays balance production: half of it after one half-life, three quarters after two, $97\\%$ after five. Irradiating for much longer than a few half-lives gains almost nothing, which is why short-lived isotopes are made just before use.

> **Watch out.** Early on, $A \\approx R\\lambda t$ grows in proportion to time, but it never exceeds $R$.`,
    `样品受辐照时，放射性核以恒定的速率 $R$ 产生，同时以 $\\lambda N^{*}$ 衰变。所以 $dN^{*}/dt = R - \\lambda N^{*}$，从零开始，

$$A = \\lambda N^{*} = R\\left(1 - e^{-\\lambda t}\\right), \\qquad \\lambda = \\frac{\\ln 2}{T_{1/2}}.$$

活度趋于**饱和活度** $R$，此时衰变与产生平衡：一个半衰期后达到一半，两个后达到四分之三，五个后达到 $97\\%$。辐照远长于几个半衰期几乎没有收获，所以短寿命同位素要在使用前临时制备。

> **注意。** 开始时 $A \\approx R\\lambda t$ 与时间成正比，但它永远不会超过 $R$。`,
  ),
  activationCases,
  ([en, zh, R, half, time, unit]) => {
    const n = time / half;
    const A = R * (1 - 0.5 ** n);
    const tx = (x: number): string => `${sh(x)}\\ \\mathrm{${unit}}`;
    return {
      prompt: t(
        `Neutron capture makes ${en} (half-life $${tx(half)}$) at a steady $${sh(R)}$ nuclei per second. What is its activity, in decays per second, after irradiating for $${tx(time)}$?`,
        `中子俘获以每秒 $${sh(R)}$ 个核的恒定速率产生${zh}（半衰期 $${tx(half)}$）。辐照 $${tx(time)}$ 后，它的活度是每秒多少次衰变？`,
      ),
      answer: A,
      unit: "s^-1",
      mistakes: [
        miss(R, "R is the saturation activity, reached only after many half-lives.", "R 是饱和活度，要经过许多个半衰期才能达到。"),
        miss(R * 0.5 ** n, "The activity grows towards R as 1 − e^(−λt), not e^(−λt).", "活度按 1 − e^(−λt) 趋于 R，不是 e^(−λt)。"),
        miss(R * Math.LN2 * n, "Rλt holds only early on; the activity cannot exceed R.", "Rλt 只在开始时成立；活度不会超过 R。"),
      ],
      reason: t(
        `$t/T_{1/2} = ${sh(n)}$, so $e^{-\\lambda t} = 2^{-${sh(n)}} = ${sh(0.5 ** n)}$ and
$$A = R\\left(1 - e^{-\\lambda t}\\right) = ${sh(R)} \\times \\left(1 - ${sh(0.5 ** n)}\\right) = ${qv(A, "s^-1")}.$$`,
        `$t/T_{1/2} = ${sh(n)}$，所以 $e^{-\\lambda t} = 2^{-${sh(n)}} = ${sh(0.5 ** n)}$，
$$A = R\\left(1 - e^{-\\lambda t}\\right) = ${sh(R)} \\times \\left(1 - ${sh(0.5 ** n)}\\right) = ${qv(A, "s^-1")}.$$`,
      ),
      check: t(
        `That is $${sh((A / R) * 100)}\\%$ of saturation after $${sh(n)}$ half-lives. ✓`,
        `经过 $${sh(n)}$ 个半衰期，达到饱和活度的 $${sh((A / R) * 100)}\\%$。✓`,
      ),
    };
  },
);

/** shields are absorbers with names in both languages, atoms per cm³, cross section in b and thickness in cm. */
const shields = [
  ["cadmium", "镉", 4.63e22, 2450, 0.01],
  ["natural boron", "天然硼", 1.3e23, 767, 0.01],
  ["water (per hydrogen atom)", "水（按氢原子计）", 6.69e22, 20.5, 1],
  ["gadolinium", "钆", 3.02e22, 49000, 0.001],
  ["lead", "铅", 3.3e22, 11, 5],
  ["iron", "铁", 8.49e22, 14, 2],
  ["aluminium", "铝", 6.02e22, 1.6, 10],
  ["graphite", "石墨", 8.0e22, 4.7, 5],
  ["cadmium", "镉", 4.63e22, 2450, 0.05],
  ["indium", "铟", 3.83e22, 194, 0.02],
  ["gold", "金", 5.9e22, 98.7, 0.1],
  ["boron carbide (per boron atom)", "碳化硼（按硼原子计）", 1.1e23, 767, 0.02],
] as const;

const beamKP = quantityKP(
  "attenuation-of-a-neutron-beam",
  t("A neutron beam through a slab", "中子束穿过板材"),
  t(
    `A slab with $n$ nuclei per unit volume, each of cross section $\\sigma$, removes a fraction $n\\sigma\\,dx$ of a beam in each thin layer $dx$. So the beam that gets through a thickness $x$ without interacting is

$$\\frac{I}{I_0} = e^{-n\\sigma x},$$

with **mean free path** $1/(n\\sigma)$. This is the same law as for γ rays, with $\\mu = n\\sigma$. Thermal neutrons are stopped by a fraction of a millimetre of cadmium, boron or gadolinium, whose cross sections are thousands of barns, which is why they make control rods and neutron shields, while centimetres of lead barely affect them.

> **Watch out.** The fall is exponential, not linear: $1 - n\\sigma x$ is only the first term and goes negative for thick slabs.`,
    `每单位体积有 $n$ 个核、每个截面为 $\\sigma$ 的板材，在每一薄层 $dx$ 中使束流减少 $n\\sigma\\,dx$ 的比例。所以穿过厚度 $x$ 而未发生作用的束流为

$$\\frac{I}{I_0} = e^{-n\\sigma x},$$

**平均自由程**为 $1/(n\\sigma)$。这与 γ 射线的规律相同，$\\mu = n\\sigma$。零点几毫米的镉、硼或钆就能挡住热中子，因为它们的截面有几千靶恩，所以用来做控制棒和中子屏蔽；而几厘米的铅对热中子几乎没有影响。

> **注意。** 束流按指数减少，而不是线性减少：$1 - n\\sigma x$ 只是第一项，板厚时会变成负值。`,
  ),
  shields,
  ([en, zh, n, sigma, x]) => {
    const mu = n * sigma * 1e-24;
    const frac = 100 * Math.exp(-mu * x);
    const lin = 100 * (1 - mu * x);
    return {
      prompt: t(
        `Thermal neutrons fall on a slab of ${en}, $${qv(x, "cm")}$ thick, with $${sh(n)}$ nuclei per cm³ of cross section $${sh(sigma)}\\ \\mathrm{b}$. What percentage of the beam passes through without interacting?`,
        `热中子射向厚 $${qv(x, "cm")}$ 的${zh}板，每 cm³ 有 $${sh(n)}$ 个截面为 $${sh(sigma)}\\ \\mathrm{b}$ 的核。束流中有百分之几未发生作用而穿过？`,
      ),
      answer: frac,
      unit: "%",
      mistakes: [
        ...(lin > 0
          ? [miss(lin, "The beam falls exponentially, e^(−nσx), not linearly.", "束流按 e^(−nσx) 指数减少，不是线性减少。")]
          : []),
        miss(100 * Math.exp(-mu * x * 1e-4), "1 b = 10⁻²⁴ cm², to match n per cm³.", "n 按每 cm³ 计时，1 b = 10⁻²⁴ cm²。"),
        miss(
          100 * (1 - Math.exp(-mu * x)),
          "That is the fraction removed; the question asks what gets through.",
          "这是被移除的比例；题目问的是穿过的比例。",
        ),
      ],
      reason: t(
        `$n\\sigma = ${sh(n)} \\times ${sh(sigma)} \\times 10^{-24} = ${sh(mu)}\\ \\mathrm{cm^{-1}}$, so $n\\sigma x = ${sh(mu * x)}$ and
$$\\frac{I}{I_0} = e^{-${sh(mu * x)}} = ${sh(frac)}\\%.$$`,
        `$n\\sigma = ${sh(n)} \\times ${sh(sigma)} \\times 10^{-24} = ${sh(mu)}\\ \\mathrm{cm^{-1}}$，所以 $n\\sigma x = ${sh(mu * x)}$，
$$\\frac{I}{I_0} = e^{-${sh(mu * x)}} = ${sh(frac)}\\%.$$`,
      ),
      check: t(
        `The mean free path is $${qv(1 / mu, "cm")}$; the slab is $${sh(mu * x)}$ of them thick. ✓`,
        `平均自由程为 $${qv(1 / mu, "cm")}$；板厚为它的 $${sh(mu * x)}$ 倍。✓`,
      ),
    };
  },
);

export const nuclearCrossSectionsAndNeutronActivation: TopicDef = {
  id: "nuclear-cross-sections-and-neutron-activation",
  title: t("Nuclear Cross Sections and Neutron Activation", "核反应截面与中子活化"),
  summary: t(
    "Find reaction rates R = σΦN from cross sections in barns, the activity R(1 − e^(−λt)) built up by irradiation, and the fraction of a neutron beam that passes a slab, e^(−nσx).",
    "由以靶恩为单位的截面求反应率 R = σΦN，求辐照积累的活度 R(1 − e^(−λt))，以及中子束穿过板材的比例 e^(−nσx)。",
  ),
  strand: "modern",
  prerequisites: ["nuclear-reactions-and-q-values", "radioactive-decay-law"],
  encompasses: [],
  intro: t(
    "A Q value says whether a reaction can happen; a cross section says how often it does. With cross sections in barns one finds how fast a sample in a reactor captures neutrons, how its activity builds up towards saturation, and why a millimetre of cadmium stops a neutron beam that centimetres of lead let through.",
    "Q 值告诉我们反应能否发生；截面告诉我们它多常发生。有了以靶恩为单位的截面，就能求出反应堆中样品俘获中子的快慢、活度怎样趋于饱和，以及为什么一毫米镉就能挡住几厘米铅都挡不住的中子束。",
  ),
  knowledgePoints: [rateKP, activationKP, beamKP],
};
