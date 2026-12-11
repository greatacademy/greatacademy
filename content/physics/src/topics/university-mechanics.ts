import type { Figure, KnowledgePointDef, Problem, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { Q } from "@ga/subject-math";
import { beam, choiceProblem, graph, qty, quantityProblem, show, toQ } from "@ga/subject-physics";
import type { Case, Category } from "./sound.ts";
import { classify, withCheck } from "./sound.ts";

/** fig pairs an SVG with its alt text in both languages. */
const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });
/** num reads a floating-point result as an exact Q to eight significant figures, so that tiny and huge values survive. */
const num = (x: number): Q => toQ(String(Number(x.toPrecision(8))));
const sh = (x: number, digits = 3): string => show(num(x), digits);
const qv = (x: number, unit: string, digits = 3): string => qty(num(x), unit, digits);
const miss = (x: number, en: string, zh: string) => ({ value: num(x), why: t(en, zh) });
const rad = (deg: number): number => (deg * Math.PI) / 180;
const g = 9.8;
const takeG = t("Take $g = 9.8\\ \\mathrm{m/s^2}$.", "取 $g = 9.8\\ \\mathrm{m/s^2}$。");

/** Worked is one worked quantity problem: its prompt, answer, likely mistakes, the reasoning and the check. */
interface Worked {
  readonly prompt: Text;
  readonly answer: number;
  readonly unit: string;
  readonly mistakes?: readonly { readonly value: Q; readonly why: Text }[];
  readonly reason: Text;
  readonly check: Text;
  readonly figure?: Figure;
}

/** quantityKP makes a knowledge point that works the case the seed selects into a quantity problem. */
const quantityKP = <C>(id: string, title: Text, explanation: Text, cases: readonly C[], build: (c: C) => Worked): KnowledgePointDef => ({
  id,
  title,
  explanation,
  generate(rng): Problem {
    const w = build(rng.cycle(cases));
    const p = quantityProblem({
      prompt: w.prompt,
      answer: num(w.answer),
      unit: w.unit,
      ...(w.mistakes && { mistakes: w.mistakes }),
      solution: withCheck(w.reason, w.check),
    });
    return w.figure ? { ...p, figure: w.figure } : p;
  },
});

/** withT appends a sentence in both languages to a prompt. */
const withT = (a: Text, b: Text): Text => t(`${a.en} ${b.en}`, `${a["zh-CN"]}${b["zh-CN"]}`);

// Dot and cross products

const unitVectors = ["\\hat{\\imath}", "\\hat{\\jmath}", "\\hat{k}"];

/** vec writes a vector of components in unit-vector form, such as 3î − 2ĵ + k̂. */
const vec = (cs: readonly number[]): string => {
  let s = "";
  cs.forEach((c, i) => {
    if (c === 0) return;
    const mag = Math.abs(c);
    const body = `${mag === 1 ? "" : mag}${unitVectors[i]}`;
    s += s === "" ? (c < 0 ? `-${body}` : body) : c < 0 ? ` - ${body}` : ` + ${body}`;
  });
  return s === "" ? "0" : s;
};
const par = (x: number): string => (x < 0 ? `(${x})` : String(x));
const dot = (a: readonly number[], b: readonly number[]): number => a.reduce((s, x, i) => s + x * (b[i] ?? 0), 0);
const norm = (a: readonly number[]): number => Math.sqrt(dot(a, a));

const workCases: readonly { F: readonly number[]; d: readonly number[] }[] = [
  { F: [3, 4, 0], d: [2, 1, 0] },
  { F: [5, -2, 1], d: [4, 3, 0] },
  { F: [2, 0, -3], d: [1, 5, 2] },
  { F: [-4, 6, 0], d: [3, 2, 1] },
  { F: [10, 0, 0], d: [3, 4, 0] },
  { F: [6, -3, 2], d: [-1, 2, 4] },
  { F: [0, -8, 5], d: [2, 3, 6] },
  { F: [7, 2, -1], d: [2, -3, 0] },
  { F: [-5, -5, 4], d: [-2, 1, 3] },
  { F: [12, 9, 0], d: [-3, 4, 0] },
  { F: [1, 4, 6], d: [5, -2, 1] },
  { F: [8, -6, 3], d: [0, 2, -4] },
];

const workDotKP = quantityKP(
  "dot-product-and-work",
  t("Work as a dot product", "功是点积"),
  t(
    `The **dot product** of two vectors multiplies them into a number:

$$\\vec A \\cdot \\vec B = AB\\cos\\theta = A_xB_x + A_yB_y + A_zB_z.$$

The work of a constant force over a displacement is $W = \\vec F \\cdot \\vec d$. Multiply matching components and add: for $\\vec F = (2\\hat\\imath + 3\\hat\\jmath)\\ \\mathrm{N}$ and $\\vec d = (4\\hat\\imath - \\hat\\jmath)\\ \\mathrm{m}$, $W = 2 \\times 4 + 3 \\times (-1) = 5\\ \\mathrm{J}$.

> **Watch out.** Keep the signs: a negative product means that part of the force acts against the motion, and the work can come out negative or zero.`,
    `两个矢量的**点积**（数量积）是一个数：

$$\\vec A \\cdot \\vec B = AB\\cos\\theta = A_xB_x + A_yB_y + A_zB_z。$$

恒力在一段位移上做的功是 $W = \\vec F \\cdot \\vec d$。对应分量相乘再相加：$\\vec F = (2\\hat\\imath + 3\\hat\\jmath)\\ \\mathrm{N}$、$\\vec d = (4\\hat\\imath - \\hat\\jmath)\\ \\mathrm{m}$ 时，$W = 2 \\times 4 + 3 \\times (-1) = 5\\ \\mathrm{J}$。

> **注意。** 保留正负号：乘积为负表示那部分力与运动方向相反，功可能为负或为零。`,
  ),
  workCases,
  ({ F, d }) => {
    const W = dot(F, d);
    const terms = F.map((f, i) => `${par(f)} \\times ${par(d[i] ?? 0)}`).join(" + ");
    return {
      prompt: t(
        `A constant force $\\vec F = (${vec(F)})\\ \\mathrm{N}$ acts on a body while it moves through $\\vec d = (${vec(d)})\\ \\mathrm{m}$. How much work does the force do?`,
        `恒力 $\\vec F = (${vec(F)})\\ \\mathrm{N}$ 作用在物体上，物体的位移为 $\\vec d = (${vec(d)})\\ \\mathrm{m}$。这个力做了多少功？`,
      ),
      answer: W,
      unit: "J",
      mistakes: [
        miss(
          F.reduce((s, f, i) => s + Math.abs(f * (d[i] ?? 0)), 0),
          "Keep the signs of the components.",
          "要保留分量的正负号。",
        ),
        miss(norm(F) * norm(d), "That is FΔd, true only if the force is along the motion.", "这是 Fd，只在力沿运动方向时成立。"),
      ],
      reason: t(
        `$W = \\vec F \\cdot \\vec d = F_xd_x + F_yd_y + F_zd_z = ${terms} = ${qv(W, "J")}$.`,
        `$W = \\vec F \\cdot \\vec d = F_xd_x + F_yd_y + F_zd_z = ${terms} = ${qv(W, "J")}$。`,
      ),
      check: t(
        `$|W| \\le Fd = ${sh(norm(F) * norm(d))}\\ \\mathrm{J}$, as $|\\cos\\theta| \\le 1$. ✓`,
        `$|W| \\le Fd = ${sh(norm(F) * norm(d))}\\ \\mathrm{J}$，因为 $|\\cos\\theta| \\le 1$。✓`,
      ),
    };
  },
);

const angleCases: readonly { A: readonly number[]; B: readonly number[] }[] = [
  { A: [1, 2, 2], B: [2, 1, -2] },
  { A: [3, 4, 0], B: [4, 3, 0] },
  { A: [1, 1, 0], B: [0, 1, 1] },
  { A: [2, -1, 2], B: [1, 2, 3] },
  { A: [3, 0, 4], B: [-3, 0, 4] },
  { A: [1, -2, 0], B: [-2, 4, 1] },
  { A: [5, 0, 0], B: [3, 4, 0] },
  { A: [2, 3, 6], B: [1, 0, 0] },
  { A: [1, 1, 1], B: [1, -1, 0] },
  { A: [4, -3, 0], B: [-1, 2, 2] },
  { A: [6, 2, -3], B: [2, -3, 6] },
  { A: [1, 2, 0], B: [-3, 1, 2] },
];

const angleKP = quantityKP(
  "angle-between-vectors",
  t("The angle between two vectors", "两个矢量的夹角"),
  t(
    `The two forms of the dot product give the angle between two vectors:

$$\\cos\\theta = \\frac{\\vec A \\cdot \\vec B}{AB} = \\frac{A_xB_x + A_yB_y + A_zB_z}{\\sqrt{A_x^2 + A_y^2 + A_z^2}\\,\\sqrt{B_x^2 + B_y^2 + B_z^2}}.$$

A zero dot product means the vectors are **perpendicular**; a negative one means the angle is more than $90^{\\circ}$.

> **Watch out.** Divide by both magnitudes, not by their sum, and take the inverse cosine of the ratio, which lies between $-1$ and $1$.`,
    `点积的两种形式给出两个矢量的夹角：

$$\\cos\\theta = \\frac{\\vec A \\cdot \\vec B}{AB} = \\frac{A_xB_x + A_yB_y + A_zB_z}{\\sqrt{A_x^2 + A_y^2 + A_z^2}\\,\\sqrt{B_x^2 + B_y^2 + B_z^2}}。$$

点积为零表示两矢量**垂直**；点积为负表示夹角大于 $90^{\\circ}$。

> **注意。** 要除以两个矢量大小的乘积，而不是它们的和；再对这个比值（在 $-1$ 与 $1$ 之间）取反余弦。`,
  ),
  angleCases,
  ({ A, B }) => {
    const d = dot(A, B);
    const cos = d / (norm(A) * norm(B));
    const theta = (Math.acos(cos) * 180) / Math.PI;
    return {
      prompt: t(
        `Find the angle between $\\vec A = ${vec(A)}$ and $\\vec B = ${vec(B)}$, in degrees.`,
        `求 $\\vec A = ${vec(A)}$ 与 $\\vec B = ${vec(B)}$ 的夹角（以度为单位）。`,
      ),
      answer: theta,
      unit: "°",
      mistakes: [
        miss(90 - theta, "That is the complement; θ is the inverse cosine of the ratio.", "这是余角；θ 是比值的反余弦。"),
        miss(
          (Math.acos(Math.max(-1, Math.min(1, d / (norm(A) + norm(B))))) * 180) / Math.PI,
          "Divide by the product of the magnitudes, not their sum.",
          "要除以大小的乘积，而不是和。",
        ),
      ],
      reason: t(
        `$\\vec A \\cdot \\vec B = ${d}$, $A = ${sh(norm(A))}$, $B = ${sh(norm(B))}$, so $\\cos\\theta = \\dfrac{${d}}{${sh(norm(A))} \\times ${sh(norm(B))}} = ${sh(cos)}$ and $\\theta = ${sh(theta)}^{\\circ}$.`,
        `$\\vec A \\cdot \\vec B = ${d}$，$A = ${sh(norm(A))}$，$B = ${sh(norm(B))}$，所以 $\\cos\\theta = \\dfrac{${d}}{${sh(norm(A))} \\times ${sh(norm(B))}} = ${sh(cos)}$，$\\theta = ${sh(theta)}^{\\circ}$。`,
      ),
      check: t(
        d < 0
          ? "The dot product is negative, so θ is more than 90°. ✓"
          : d === 0
            ? "A zero dot product: perpendicular. ✓"
            : "The dot product is positive, so θ is less than 90°. ✓",
        d < 0 ? "点积为负，所以 θ 大于 90°。✓" : d === 0 ? "点积为零：垂直。✓" : "点积为正，所以 θ 小于 90°。✓",
      ),
    };
  },
);

const torqueCases: readonly { r: readonly [number, number]; F: readonly [number, number] }[] = [
  { r: [2, 1], F: [3, 4] },
  { r: [0.5, 0], F: [0, 20] },
  { r: [3, -2], F: [5, 1] },
  { r: [-1, 2], F: [4, 3] },
  { r: [0.4, 0.3], F: [-10, 6] },
  { r: [1.5, 0], F: [8, -6] },
  { r: [0, 2], F: [12, 5] },
  { r: [2, 2], F: [-3, 7] },
  { r: [-0.6, -0.8], F: [15, -20] },
  { r: [4, 1], F: [2, 0.5] },
  { r: [1.2, -0.5], F: [-6, -9] },
  { r: [0.25, 0.75], F: [40, 16] },
];

const torqueCrossKP = quantityKP(
  "cross-product-and-torque",
  t("Torque as a cross product", "力矩是叉积"),
  t(
    `The **cross product** $\\vec A \\times \\vec B$ is a vector at right angles to both, of size $AB\\sin\\theta$, its direction given by the **right-hand rule**. The torque of a force about a point is

$$\\vec \\tau = \\vec r \\times \\vec F,$$

with $\\vec r$ drawn from the point to where the force acts. For $\\vec r$ and $\\vec F$ in the $xy$-plane the torque points along $z$:

$$\\tau_z = r_xF_y - r_yF_x.$$

A positive $\\tau_z$ turns the body anticlockwise seen from the $+z$ side.

> **Watch out.** The order matters: $\\vec F \\times \\vec r = -\\vec r \\times \\vec F$. Keep the minus sign between the two products.`,
    `**叉积** $\\vec A \\times \\vec B$ 是一个同时垂直于两者的矢量，大小为 $AB\\sin\\theta$，方向由**右手定则**确定。力对某点的力矩为

$$\\vec \\tau = \\vec r \\times \\vec F，$$

其中 $\\vec r$ 从该点指向力的作用点。$\\vec r$ 与 $\\vec F$ 都在 $xy$ 平面内时，力矩沿 $z$ 轴：

$$\\tau_z = r_xF_y - r_yF_x。$$

从 $+z$ 方向看，$\\tau_z$ 为正表示使物体逆时针转动。

> **注意。** 顺序很重要：$\\vec F \\times \\vec r = -\\vec r \\times \\vec F$。两个乘积之间是减号。`,
  ),
  torqueCases,
  ({ r, F }) => {
    const tz = r[0] * F[1] - r[1] * F[0];
    return {
      prompt: t(
        `A force $\\vec F = (${vec(F)})\\ \\mathrm{N}$ acts at the point $\\vec r = (${vec(r)})\\ \\mathrm{m}$ from an axis along $z$ through the origin. Find the $z$-component of its torque $\\vec \\tau = \\vec r \\times \\vec F$, with its sign.`,
        `力 $\\vec F = (${vec(F)})\\ \\mathrm{N}$ 作用在相对原点 $\\vec r = (${vec(r)})\\ \\mathrm{m}$ 处，转轴沿 $z$ 轴通过原点。求力矩 $\\vec \\tau = \\vec r \\times \\vec F$ 的 $z$ 分量（带正负号）。`,
      ),
      answer: tz,
      unit: "N·m",
      mistakes: [
        miss(-tz, "That is F × r; the order is r × F.", "这是 F × r；顺序应为 r × F。"),
        miss(r[0] * F[1] + r[1] * F[0], "The two products are subtracted, not added.", "两个乘积相减，不是相加。"),
      ],
      reason: t(
        `$\\tau_z = r_xF_y - r_yF_x = ${par(r[0])} \\times ${par(F[1])} - ${par(r[1])} \\times ${par(F[0])} = ${qv(tz, "N·m")}$.`,
        `$\\tau_z = r_xF_y - r_yF_x = ${par(r[0])} \\times ${par(F[1])} - ${par(r[1])} \\times ${par(F[0])} = ${qv(tz, "N·m")}$。`,
      ),
      check: t(
        `$|\\tau_z| \\le rF = ${sh(norm(r) * norm(F))}\\ \\mathrm{N \\cdot m}$; its sign says the force turns the body ${tz > 0 ? "anticlockwise" : "clockwise"} seen from $+z$. ✓`,
        `$|\\tau_z| \\le rF = ${sh(norm(r) * norm(F))}\\ \\mathrm{N \\cdot m}$；正负号说明从 $+z$ 看力使物体${tz > 0 ? "逆时针" : "顺时针"}转动。✓`,
      ),
    };
  },
);

/** dotAndCrossProducts is the topic of the dot and cross products: work as F·d, angles between vectors and torque as r × F. */
export const dotAndCrossProducts: TopicDef = {
  id: "dot-and-cross-products",
  title: t("Dot and Cross Products", "点积与叉积"),
  summary: t(
    "Multiply vectors in components: work as the dot product F·d, the angle between two vectors, and torque as the cross product r × F.",
    "用分量做矢量乘法：功是点积 F·d，求两矢量的夹角，力矩是叉积 r × F。",
  ),
  strand: "mechanics",
  prerequisites: ["work-done-by-a-force", "torque"],
  encompasses: [{ topic: "vector-components", weight: 0.2 }],
  intro: t(
    `Work and torque both multiply a force by a distance, but in different ways. Work counts only the part of the force along the motion, $Fd\\cos\\theta$; torque counts only the part at right angles to the lever arm, $rF\\sin\\theta$.

When the vectors are given in components, two products of vectors do this directly. The **dot product** gives a number and so gives work; the **cross product** gives a vector and so gives torque, with its direction telling which way the body turns.

In this lesson we multiply vectors in components.`,
    `功和力矩都是力乘距离，但乘法不同。功只计力沿运动方向的部分，$Fd\\cos\\theta$；力矩只计垂直于力臂的部分，$rF\\sin\\theta$。

矢量用分量给出时，两种矢量乘法可以直接完成这件事。**点积**得到一个数，于是给出功；**叉积**得到一个矢量，于是给出力矩，它的方向说明物体转动的方向。

这节课用分量做矢量乘法。`,
  ),
  knowledgePoints: [workDotKP, angleKP, torqueCrossKP],
};

// Rolling without slipping

interface Shape {
  readonly name: Text;
  readonly k: number;
  readonly tex: string;
}

const solidSphere: Shape = { name: t("solid sphere", "实心球"), k: 0.4, tex: "\\tfrac25" };
const hollowSphere: Shape = { name: t("thin hollow sphere", "薄壁空心球"), k: 2 / 3, tex: "\\tfrac23" };
const solidCylinder: Shape = { name: t("solid cylinder", "实心圆柱"), k: 0.5, tex: "\\tfrac12" };
const hoop: Shape = { name: t("thin hoop", "细圆环"), k: 1, tex: "1" };

const rollingTable = t(
  `$k = I/mr^2$ is $\\tfrac25$ for a solid sphere, $\\tfrac23$ for a thin hollow sphere, $\\tfrac12$ for a solid cylinder and $1$ for a thin hoop.`,
  `实心球的 $k = I/mr^2$ 为 $\\tfrac25$，薄壁空心球为 $\\tfrac23$，实心圆柱为 $\\tfrac12$，细圆环为 $1$。`,
);

const rollAccelCases: readonly { s: Shape; angle: number }[] = [
  { s: solidCylinder, angle: 30 },
  { s: solidSphere, angle: 20 },
  { s: hoop, angle: 30 },
  { s: hollowSphere, angle: 25 },
  { s: solidSphere, angle: 37 },
  { s: solidCylinder, angle: 15 },
  { s: hoop, angle: 45 },
  { s: hollowSphere, angle: 10 },
  { s: solidSphere, angle: 12 },
  { s: solidCylinder, angle: 40 },
  { s: hoop, angle: 8 },
  { s: hollowSphere, angle: 35 },
];

const rollAccelKP = quantityKP(
  "acceleration-of-a-rolling-body",
  t("The acceleration of a rolling body", "滚动物体的加速度"),
  t(
    `A body that **rolls without slipping** has $v = \\omega r$ and $a = \\alpha r$: the point touching the slope is at rest for an instant. Static friction $f$ up the slope turns it. Write its moment of inertia as $I = kmr^2$.

- Along the slope: $mg\\sin\\theta - f = ma$.
- About the centre: $fr = I\\alpha = kmr^2 \\cdot \\dfrac{a}{r}$, so $f = kma$.

Together:

$$a = \\frac{g\\sin\\theta}{1 + k}.$$

${rollingTable.en}

> **Watch out.** $g\\sin\\theta$ is the acceleration of a body that slides without friction. A rolling body is slower, as friction holds it back and turns it.`,
    `**无滑动滚动**的物体满足 $v = \\omega r$、$a = \\alpha r$：与斜面接触的点瞬时静止。沿斜面向上的静摩擦力 $f$ 使它转动。把它的转动惯量写成 $I = kmr^2$。

- 沿斜面：$mg\\sin\\theta - f = ma$；
- 对质心：$fr = I\\alpha = kmr^2 \\cdot \\dfrac{a}{r}$，所以 $f = kma$。

联立得

$$a = \\frac{g\\sin\\theta}{1 + k}。$$

${rollingTable["zh-CN"]}

> **注意。** $g\\sin\\theta$ 是无摩擦滑下的物体的加速度。滚动的物体慢一些，因为摩擦力阻碍它平动并使它转动。`,
  ),
  rollAccelCases,
  ({ s, angle }) => {
    const sin = Math.sin(rad(angle));
    const a = (g * sin) / (1 + s.k);
    return {
      prompt: withT(
        t(
          `A ${s.name.en} rolls without slipping down a slope at $${angle}^{\\circ}$ to the horizontal. Find its acceleration.`,
          `一个${s.name["zh-CN"]}沿倾角为 $${angle}^{\\circ}$ 的斜面无滑动地滚下。求它的加速度。`,
        ),
        takeG,
      ),
      answer: a,
      unit: "m/s^2",
      mistakes: [
        miss(g * sin, "That is sliding without friction; rolling also turns the body.", "这是无摩擦滑动；滚动时物体还要转动。"),
        miss(g * sin * (1 - s.k), "Divide by 1 + k, not multiply by 1 − k.", "应除以 1 + k，而不是乘以 1 − k。"),
      ],
      reason: t(
        `For a ${s.name.en} $k = ${s.tex}$, so $a = \\dfrac{g\\sin\\theta}{1 + k} = \\dfrac{9.8 \\times \\sin ${angle}^{\\circ}}{1 + ${s.tex}} = ${qv(a, "m/s^2")}$.`,
        `${s.name["zh-CN"]}的 $k = ${s.tex}$，所以 $a = \\dfrac{g\\sin\\theta}{1 + k} = \\dfrac{9.8 \\times \\sin ${angle}^{\\circ}}{1 + ${s.tex}} = ${qv(a, "m/s^2")}$。`,
      ),
      check: t(
        `It is less than $g\\sin\\theta = ${sh(g * sin)}\\ \\mathrm{m/s^2}$ for sliding, and does not depend on the mass or the radius. ✓`,
        `它小于滑动时的 $g\\sin\\theta = ${sh(g * sin)}\\ \\mathrm{m/s^2}$，且与质量和半径无关。✓`,
      ),
    };
  },
);

const frictionCases: readonly { s: Shape; m: number; angle: number }[] = [
  { s: solidCylinder, m: 4, angle: 30 },
  { s: solidSphere, m: 2, angle: 25 },
  { s: hoop, m: 1.5, angle: 20 },
  { s: hollowSphere, m: 0.6, angle: 30 },
  { s: solidCylinder, m: 10, angle: 12 },
  { s: solidSphere, m: 7, angle: 40 },
  { s: hoop, m: 3, angle: 35 },
  { s: hollowSphere, m: 2.5, angle: 15 },
  { s: solidCylinder, m: 0.8, angle: 45 },
  { s: solidSphere, m: 5, angle: 10 },
  { s: hoop, m: 12, angle: 6 },
];

const rollFrictionKP = quantityKP(
  "friction-on-a-rolling-body",
  t("The friction that makes a body roll", "使物体滚动的摩擦力"),
  t(
    `The static friction that turns a rolling body is found from the turning equation, $f = kma$, with $a = \\dfrac{g\\sin\\theta}{1 + k}$:

$$f = \\frac{k}{1 + k}\\,mg\\sin\\theta.$$

It does no work, because the point where it acts does not slip. It only moves energy from the motion along the slope into spinning.

> **Watch out.** This is static friction, not $\\mu N$: it is only as large as the rolling needs. If the slope needs more than $\\mu_s N$, the body slides as it rolls.`,
    `使滚动物体转动的静摩擦力由转动方程 $f = kma$ 求出，其中 $a = \\dfrac{g\\sin\\theta}{1 + k}$：

$$f = \\frac{k}{1 + k}\\,mg\\sin\\theta。$$

它不做功，因为作用点不滑动；它只把沿斜面运动的能量转为转动的能量。

> **注意。** 这是静摩擦力，不是 $\\mu N$：它只取滚动所需的大小。若所需大于 $\\mu_s N$，物体就会边滚边滑。`,
  ),
  frictionCases,
  ({ s, m, angle }) => {
    const sin = Math.sin(rad(angle));
    const f = (s.k / (1 + s.k)) * m * g * sin;
    return {
      prompt: withT(
        t(
          `A ${s.name.en} of mass $${m}\\ \\mathrm{kg}$ rolls without slipping down a slope at $${angle}^{\\circ}$. How large is the friction force on it?`,
          `一个质量为 $${m}\\ \\mathrm{kg}$ 的${s.name["zh-CN"]}沿倾角为 $${angle}^{\\circ}$ 的斜面无滑动地滚下。它受到的摩擦力多大？`,
        ),
        takeG,
      ),
      answer: f,
      unit: "N",
      mistakes: [
        miss(m * g * sin, "That is the whole component of the weight along the slope.", "这是重力沿斜面的全部分力。"),
        miss((1 / (1 + s.k)) * m * g * sin, "That is ma; the friction is k times ma.", "这是 ma；摩擦力是 ma 的 k 倍。"),
      ],
      reason: t(
        `$k = ${s.tex}$, $a = \\dfrac{g\\sin\\theta}{1 + k} = ${qv((g * sin) / (1 + s.k), "m/s^2")}$, so $f = kma = ${s.tex} \\times ${m} \\times ${sh((g * sin) / (1 + s.k))} = ${qv(f, "N")}$.`,
        `$k = ${s.tex}$，$a = \\dfrac{g\\sin\\theta}{1 + k} = ${qv((g * sin) / (1 + s.k), "m/s^2")}$，所以 $f = kma = ${s.tex} \\times ${m} \\times ${sh((g * sin) / (1 + s.k))} = ${qv(f, "N")}$。`,
      ),
      check: t(
        `$mg\\sin\\theta - f = ${sh(m * g * sin - f)}\\ \\mathrm{N}$ equals $ma$. ✓`,
        `$mg\\sin\\theta - f = ${sh(m * g * sin - f)}\\ \\mathrm{N}$，等于 $ma$。✓`,
      ),
    };
  },
);

const spinShareCases: readonly { s: Shape; m: number; h: number }[] = [
  { s: solidSphere, m: 2, h: 1.5 },
  { s: solidCylinder, m: 3, h: 0.8 },
  { s: hoop, m: 0.5, h: 2 },
  { s: hollowSphere, m: 0.45, h: 1.2 },
  { s: solidSphere, m: 6, h: 0.5 },
  { s: solidCylinder, m: 1.2, h: 2.5 },
  { s: hoop, m: 4, h: 0.6 },
  { s: hollowSphere, m: 1.5, h: 3 },
  { s: solidSphere, m: 0.2, h: 4 },
  { s: solidCylinder, m: 8, h: 1.1 },
  { s: hollowSphere, m: 2, h: 0.75 },
];

const spinShareKP = quantityKP(
  "energy-of-a-rolling-body",
  t("How a rolling body shares its energy", "滚动物体的能量分配"),
  t(
    `A rolling body has kinetic energy of moving and of spinning. With $\\omega = v/r$ and $I = kmr^2$:

$$E_k = \\tfrac12 mv^2 + \\tfrac12 I\\omega^2 = \\tfrac12 (1 + k)mv^2.$$

Rolling from rest through a height $h$, $mgh = \\tfrac12(1 + k)mv^2$. The share of the energy that goes into spinning is always

$$\\frac{E_{\\text{rot}}}{E_k} = \\frac{k}{1 + k}.$$

> **Watch out.** Friction does no work in rolling without slipping, so mechanical energy is conserved; it just splits between the two kinds.`,
    `滚动物体既有平动动能，也有转动动能。由 $\\omega = v/r$、$I = kmr^2$：

$$E_k = \\tfrac12 mv^2 + \\tfrac12 I\\omega^2 = \\tfrac12 (1 + k)mv^2。$$

从静止滚下高度 $h$ 时，$mgh = \\tfrac12(1 + k)mv^2$。转动动能所占的比例总是

$$\\frac{E_{\\text{转}}}{E_k} = \\frac{k}{1 + k}。$$

> **注意。** 无滑动滚动时摩擦力不做功，机械能守恒，只是分成了两种动能。`,
  ),
  spinShareCases,
  ({ s, m, h }) => {
    const E = m * g * h;
    const rot = (E * s.k) / (1 + s.k);
    return {
      prompt: withT(
        t(
          `A ${s.name.en} of mass $${m}\\ \\mathrm{kg}$ rolls without slipping from rest down a slope, falling a height of $${h}\\ \\mathrm{m}$. How much of its kinetic energy at the bottom is the energy of spinning?`,
          `一个质量为 $${m}\\ \\mathrm{kg}$ 的${s.name["zh-CN"]}从静止开始沿斜面无滑动地滚下，下降高度 $${h}\\ \\mathrm{m}$。到底端时它的动能中转动动能有多少？`,
        ),
        takeG,
      ),
      answer: rot,
      unit: "J",
      mistakes: [
        miss(E, "That is all the kinetic energy; part of it is the energy of moving along.", "这是全部动能；其中一部分是平动动能。"),
        miss(E - rot, "That is the energy of moving along, not of spinning.", "这是平动动能，不是转动动能。"),
        miss(E * s.k, "The share is k/(1 + k), not k.", "比例是 k/(1 + k)，不是 k。"),
      ],
      reason: t(
        `$E_k = mgh = ${m} \\times 9.8 \\times ${h} = ${qv(E, "J")}$. With $k = ${s.tex}$, the spinning share is $\\dfrac{k}{1 + k}$, so $E_{\\text{rot}} = ${qv(rot, "J")}$.`,
        `$E_k = mgh = ${m} \\times 9.8 \\times ${h} = ${qv(E, "J")}$。$k = ${s.tex}$，转动部分占 $\\dfrac{k}{1 + k}$，所以 $E_{\\text{转}} = ${qv(rot, "J")}$。`,
      ),
      check: t(
        `The rest, $${qv(E - rot, "J")}$, is $\\tfrac12 mv^2$, and the two add up to $mgh$. ✓`,
        `其余的 $${qv(E - rot, "J")}$ 是 $\\tfrac12 mv^2$，两者之和等于 $mgh$。✓`,
      ),
    };
  },
);

const racePairs: readonly { a: Shape; b: Shape; ma: number; mb: number; same?: Text }[] = [
  { a: solidSphere, b: hoop, ma: 2, mb: 0.5 },
  { a: hollowSphere, b: solidCylinder, ma: 1, mb: 3 },
  { a: hoop, b: solidCylinder, ma: 5, mb: 1 },
  { a: solidCylinder, b: solidSphere, ma: 4, mb: 0.3 },
  { a: hollowSphere, b: solidSphere, ma: 0.4, mb: 0.4 },
  { a: hoop, b: hollowSphere, ma: 0.2, mb: 2 },
  { a: solidSphere, b: hollowSphere, ma: 1.5, mb: 6 },
  { a: solidCylinder, b: hoop, ma: 2, mb: 2 },
  { a: solidSphere, b: solidSphere, ma: 0.1, mb: 7, same: t("of different sizes", "大小不同") },
  { a: hoop, b: hoop, ma: 3, mb: 0.5, same: t("of different radii", "半径不同") },
  { a: solidCylinder, b: hollowSphere, ma: 0.9, mb: 0.3 },
  { a: hollowSphere, b: hoop, ma: 2.4, mb: 0.8 },
  { a: solidCylinder, b: solidCylinder, ma: 8, mb: 1, same: t("one long and heavy, one short and light", "一个长而重，一个短而轻") },
];

const raceKP: KnowledgePointDef = {
  id: "which-rolls-down-first",
  title: t("Which rolls down first", "哪个先滚到底"),
  explanation: t(
    `Bodies released together at the top of one slope reach the bottom in the order of their accelerations, $a = \\dfrac{g\\sin\\theta}{1 + k}$. **The smaller $k = I/mr^2$, the sooner a body arrives**: less of its energy goes into spinning.

So a solid sphere beats a solid cylinder, which beats a hollow sphere, which beats a hoop, whatever their masses and sizes.

> **Watch out.** Mass and radius cancel. Two bodies of the same shape arrive together, however heavy or large each is.`,
    `从同一斜面顶端同时释放的物体按加速度 $a = \\dfrac{g\\sin\\theta}{1 + k}$ 的大小先后到达底端。**$k = I/mr^2$ 越小，越早到达**：转动分去的能量越少。

所以实心球先于实心圆柱，实心圆柱先于空心球，空心球先于圆环，与它们的质量和大小无关。

> **注意。** 质量和半径会约去。形状相同的两个物体同时到达，无论各自多重多大。`,
  ),
  generate(rng) {
    const c = rng.cycle(racePairs);
    const nameA = t(`The ${c.a.name.en} of ${c.ma} kg`, `${c.ma} kg 的${c.a.name["zh-CN"]}`);
    const nameB = t(`The ${c.b.name.en} of ${c.mb} kg`, `${c.mb} kg 的${c.b.name["zh-CN"]}`);
    const tie = t("They arrive together", "同时到达");
    const winner = c.a.k < c.b.k ? nameA : c.b.k < c.a.k ? nameB : tie;
    const slower = c.a.k < c.b.k ? c.b : c.a;
    const prompt = c.same
      ? t(
          `Two ${c.a.name.en}s ${c.same.en}, of ${c.ma} kg and ${c.mb} kg, are released together from rest at the top of the same slope and roll without slipping. Which reaches the bottom first?`,
          `两个${c.a.name["zh-CN"]}${c.same["zh-CN"]}，质量分别为 ${c.ma} kg 和 ${c.mb} kg，从同一斜面顶端同时由静止释放，无滑动地滚下。哪个先到达底端？`,
        )
      : t(
          `A ${c.a.name.en} of ${c.ma} kg and a ${c.b.name.en} of ${c.mb} kg are released together from rest at the top of the same slope and roll without slipping. Which reaches the bottom first?`,
          `一个 ${c.ma} kg 的${c.a.name["zh-CN"]}和一个 ${c.mb} kg 的${c.b.name["zh-CN"]}从同一斜面顶端同时由静止释放，无滑动地滚下。哪个先到达底端？`,
        );
    const options = c.same
      ? [
          {
            text: t(`The one of ${c.ma} kg`, `${c.ma} kg 的那个`),
            why: t("Mass and radius cancel for the same shape.", "形状相同时质量和半径会约去。"),
          },
          {
            text: t(`The one of ${c.mb} kg`, `${c.mb} kg 的那个`),
            why: t("Mass and radius cancel for the same shape.", "形状相同时质量和半径会约去。"),
          },
        ]
      : [
          {
            text: winner === nameA ? nameB : nameA,
            why: t(
              `The ${slower.name.en} has the larger I/mr², so more of its energy goes into spinning.`,
              `${slower.name["zh-CN"]}的 I/mr² 较大，更多能量用于转动。`,
            ),
          },
          { text: tie, why: t("Mass cancels, but the shape does not.", "质量会约去，形状不会。") },
        ];
    const reason = c.same
      ? t(
          `Both have $k = ${c.a.tex}$, and $a = \\dfrac{g\\sin\\theta}{1 + k}$ has no mass or radius in it: **they arrive together**.`,
          `两者的 $k = ${c.a.tex}$ 相同，而 $a = \\dfrac{g\\sin\\theta}{1 + k}$ 中没有质量和半径：**同时到达**。`,
        )
      : t(
          `$k = ${c.a.tex}$ for the ${c.a.name.en} and $${c.b.tex}$ for the ${c.b.name.en}; the smaller $k$ has the larger $a = \\dfrac{g\\sin\\theta}{1 + k}$: **${winner.en.toLowerCase()}**.`,
          `${c.a.name["zh-CN"]}的 $k = ${c.a.tex}$，${c.b.name["zh-CN"]}的 $k = ${c.b.tex}$；$k$ 小的加速度 $a = \\dfrac{g\\sin\\theta}{1 + k}$ 大：**${winner["zh-CN"]}**。`,
        );
    return choiceProblem(rng, {
      prompt,
      correct: winner,
      wrong: options,
      solution: withCheck(
        reason,
        t("The masses never enter: only the shape, through I/mr², decides. ✓", "质量从不出现：只有形状通过 I/mr² 起作用。✓"),
      ),
    });
  },
};

/** rollingWithoutSlipping is the topic of bodies rolling down slopes: their acceleration, the friction that turns them, how they share energy and which arrives first. */
export const rollingWithoutSlipping: TopicDef = {
  id: "rolling-without-slipping",
  title: t("Rolling Without Slipping", "无滑动滚动"),
  summary: t(
    "Find the acceleration a = g sinθ/(1 + I/mr²) of a body rolling down a slope and the friction that turns it, split its kinetic energy between moving and spinning, and tell which shape reaches the bottom first.",
    "求沿斜面滚下的物体的加速度 a = g sinθ/(1 + I/mr²) 和使它转动的摩擦力，把动能分为平动和转动两部分，并判断哪种形状先到达底端。",
  ),
  strand: "mechanics",
  prerequisites: ["rotational-kinetic-energy", "forces-on-a-slope"],
  encompasses: [{ topic: "rotational-kinetic-energy", weight: 0.2 }],
  intro: t(
    `Race a ball, a can of soup and a ring down the same ramp. The ball always wins and the ring always comes last, whatever they weigh.

A rolling body both moves along and spins. Friction at the point of contact turns it, and holds back its motion along the slope. How much depends only on how its mass is spread out, measured by $k = I/mr^2$.

In this lesson we apply Newton's laws for moving and for turning to rolling bodies.`,
    `让一个球、一罐汤和一个圆环从同一斜坡滚下。无论它们多重，总是球最先到、圆环最后到。

滚动的物体既平动又转动。接触点处的摩擦力使它转动，同时阻碍它沿斜面的运动。阻碍多少只取决于质量的分布，用 $k = I/mr^2$ 衡量。

这节课对滚动物体同时运用平动和转动的牛顿定律。`,
  ),
  knowledgePoints: [rollAccelKP, rollFrictionKP, spinShareKP, raceKP],
};

// Angular momentum as a vector

const particleLCases: readonly { m: number; r: readonly [number, number]; v: readonly [number, number] }[] = [
  { m: 2, r: [3, 0], v: [0, 4] },
  { m: 0.5, r: [2, 1], v: [3, -2] },
  { m: 1.5, r: [-1, 4], v: [2, 2] },
  { m: 3, r: [0, 2], v: [5, 0] },
  { m: 0.2, r: [4, -3], v: [-6, 1] },
  { m: 4, r: [1.5, 2], v: [-2, 3] },
  { m: 0.8, r: [-2, -2], v: [5, -5] },
  { m: 2.5, r: [6, 1], v: [0, -3] },
  { m: 1, r: [0.5, -1.5], v: [4, 8] },
  { m: 5, r: [-3, 0], v: [1, 2] },
  { m: 0.3, r: [2, 5], v: [10, 4] },
];

const particleLKP = quantityKP(
  "angular-momentum-of-a-particle",
  t("The angular momentum of a particle", "质点的角动量"),
  t(
    `The **angular momentum** of a particle about a point is the vector

$$\\vec L = \\vec r \\times \\vec p = m\\,\\vec r \\times \\vec v,$$

with $\\vec r$ drawn from the point to the particle. A particle need not go round in a circle to have it: one moving in a straight line past the point has $L = mvd$, where $d$ is the perpendicular distance of its line from the point. For motion in the $xy$-plane:

$$L_z = m(xv_y - yv_x).$$

> **Watch out.** A particle moving straight towards or away from the point has $L = 0$, however fast it goes.`,
    `质点对某点的**角动量**是矢量

$$\\vec L = \\vec r \\times \\vec p = m\\,\\vec r \\times \\vec v，$$

$\\vec r$ 从该点指向质点。质点不必做圆周运动也有角动量：沿直线经过该点附近的质点有 $L = mvd$，$d$ 是运动直线到该点的垂直距离。在 $xy$ 平面内运动时：

$$L_z = m(xv_y - yv_x)。$$

> **注意。** 正对该点或背离该点运动的质点 $L = 0$，无论速度多大。`,
  ),
  particleLCases,
  ({ m, r, v }) => {
    const L = m * (r[0] * v[1] - r[1] * v[0]);
    return {
      prompt: t(
        `A particle of mass $${m}\\ \\mathrm{kg}$ is at $\\vec r = (${vec(r)})\\ \\mathrm{m}$ with velocity $\\vec v = (${vec(v)})\\ \\mathrm{m/s}$. Find the $z$-component of its angular momentum about the origin, with its sign.`,
        `质量为 $${m}\\ \\mathrm{kg}$ 的质点位于 $\\vec r = (${vec(r)})\\ \\mathrm{m}$，速度为 $\\vec v = (${vec(v)})\\ \\mathrm{m/s}$。求它对原点的角动量的 $z$ 分量（带正负号）。`,
      ),
      answer: L,
      unit: "kg·m^2/s",
      mistakes: [
        miss(-L, "That is p × r; the order is r × p.", "这是 p × r；顺序应为 r × p。"),
        miss(m * (r[0] * v[1] + r[1] * v[0]), "The two products are subtracted.", "两个乘积相减。"),
        miss(m * norm(r) * norm(v), "That is mrv, true only if v is at right angles to r.", "这是 mrv，只在 v 垂直于 r 时成立。"),
      ],
      reason: t(
        `$L_z = m(xv_y - yv_x) = ${m} \\times (${par(r[0])} \\times ${par(v[1])} - ${par(r[1])} \\times ${par(v[0])}) = ${qv(L, "kg·m^2/s")}$.`,
        `$L_z = m(xv_y - yv_x) = ${m} \\times (${par(r[0])} \\times ${par(v[1])} - ${par(r[1])} \\times ${par(v[0])}) = ${qv(L, "kg·m^2/s")}$。`,
      ),
      check: t(
        `$|L_z| \\le mrv = ${sh(m * norm(r) * norm(v))}\\ \\mathrm{kg \\cdot m^2/s}$. ✓`,
        `$|L_z| \\le mrv = ${sh(m * norm(r) * norm(v))}\\ \\mathrm{kg \\cdot m^2/s}$。✓`,
      ),
    };
  },
);

const turntableCases: readonly { I: number; w: number; m: number; R: number; r?: number }[] = [
  { I: 200, w: 2, m: 30, R: 2 },
  { I: 120, w: 1.5, m: 25, R: 1.5 },
  { I: 500, w: 1.2, m: 40, R: 2.5 },
  { I: 80, w: 3, m: 20, R: 1.2 },
  { I: 300, w: 0.8, m: 35, R: 2 },
  { I: 150, w: 2.4, m: 18, R: 1.8 },
  { I: 200, w: 1, m: 30, R: 2, r: 0.5 },
  { I: 100, w: 1.5, m: 25, R: 1.6, r: 0.4 },
  { I: 400, w: 0.6, m: 50, R: 2.4, r: 0 },
  { I: 250, w: 1.2, m: 28, R: 2.2, r: 1 },
  { I: 60, w: 2, m: 15, R: 1.4, r: 0.2 },
];

const turntableKP = quantityKP(
  "child-on-a-turntable",
  t("A child on a turntable", "转台上的孩子"),
  t(
    `When no outside torque acts about an axis, the angular momentum about it stays the same:

$$I_1\\omega_1 = I_2\\omega_2.$$

A child of mass $m$ at a distance $r$ from the axis adds $mr^2$ to the moment of inertia. A child stepping onto the rim of a turning roundabout makes it slow down; a child walking inwards makes it speed up, as a skater does by pulling in the arms.

> **Watch out.** Count the child in the moment of inertia both before and after, at the distance where they are each time.`,
    `绕某轴没有外力矩时，对该轴的角动量保持不变：

$$I_1\\omega_1 = I_2\\omega_2。$$

质量为 $m$、离轴 $r$ 的孩子使转动惯量增加 $mr^2$。孩子跳上转动的转盘边缘，转盘会变慢；孩子向中心走，转盘会变快，就像花样滑冰运动员收拢双臂一样。

> **注意。** 前后两次都要把孩子算进转动惯量，用他当时到轴的距离。`,
  ),
  turntableCases,
  ({ I, w, m, R, r }) => {
    const walking = r !== undefined;
    const I1 = walking ? I + m * R * R : I;
    const I2 = walking ? I + m * (r ?? 0) ** 2 : I + m * R * R;
    const w2 = (I1 * w) / I2;
    return {
      prompt: walking
        ? t(
            `A roundabout with moment of inertia $${I}\\ \\mathrm{kg \\cdot m^2}$ turns at $${w}\\ \\mathrm{rad/s}$ with a child of $${m}\\ \\mathrm{kg}$ standing at its rim, $${R}\\ \\mathrm{m}$ from the axis. The child walks in to ${r === 0 ? "the axis" : `$${r}\\ \\mathrm{m}$ from the axis`}. Ignoring friction at the axle, how fast does the roundabout then turn?`,
            `转动惯量为 $${I}\\ \\mathrm{kg \\cdot m^2}$ 的转盘以 $${w}\\ \\mathrm{rad/s}$ 转动，一个 $${m}\\ \\mathrm{kg}$ 的孩子站在离轴 $${R}\\ \\mathrm{m}$ 的边缘。孩子走到${r === 0 ? "转轴处" : `离轴 $${r}\\ \\mathrm{m}$ 处`}。不计轴的摩擦，此时转盘转动的角速度是多少？`,
          )
        : t(
            `A roundabout with moment of inertia $${I}\\ \\mathrm{kg \\cdot m^2}$ turns freely at $${w}\\ \\mathrm{rad/s}$. A child of $${m}\\ \\mathrm{kg}$, at rest beside it, steps onto its rim, $${R}\\ \\mathrm{m}$ from the axis. How fast does it then turn?`,
            `转动惯量为 $${I}\\ \\mathrm{kg \\cdot m^2}$ 的转盘以 $${w}\\ \\mathrm{rad/s}$ 自由转动。一个 $${m}\\ \\mathrm{kg}$、原来静止在旁边的孩子跳上离轴 $${R}\\ \\mathrm{m}$ 的边缘。此时转盘转动的角速度是多少？`,
          ),
      answer: w2,
      unit: "rad/s",
      mistakes: [
        miss(w, "Angular momentum stays; the angular velocity changes with I.", "守恒的是角动量；角速度随 I 改变。"),
        miss(
          walking ? (I * w) / (I + m * (r ?? 0) ** 2) : (I * w) / (I + m),
          walking ? "Count the child at the rim before walking in." : "The child adds mR², not m.",
          walking ? "走动前要把边缘处的孩子算进去。" : "孩子增加的是 mR²，不是 m。",
        ),
      ],
      reason: t(
        `$I_1 = ${walking ? `${I} + ${m} \\times ${R}^2 = ${sh(I1, 4)}` : `${I}`}\\ \\mathrm{kg \\cdot m^2}$ and $I_2 = ${I} + ${m} \\times ${walking ? r : R}^2 = ${sh(I2, 4)}\\ \\mathrm{kg \\cdot m^2}$, so $\\omega_2 = \\dfrac{I_1\\omega_1}{I_2} = \\dfrac{${sh(I1, 4)} \\times ${w}}{${sh(I2, 4)}} = ${qv(w2, "rad/s")}$.`,
        `$I_1 = ${walking ? `${I} + ${m} \\times ${R}^2 = ${sh(I1, 4)}` : `${I}`}\\ \\mathrm{kg \\cdot m^2}$，$I_2 = ${I} + ${m} \\times ${walking ? r : R}^2 = ${sh(I2, 4)}\\ \\mathrm{kg \\cdot m^2}$，所以 $\\omega_2 = \\dfrac{I_1\\omega_1}{I_2} = \\dfrac{${sh(I1, 4)} \\times ${w}}{${sh(I2, 4)}} = ${qv(w2, "rad/s")}$。`,
      ),
      check: t(
        walking ? "The child moved in, I fell, so ω rose. ✓" : "The child added to I, so ω fell. ✓",
        walking ? "孩子向内走，I 减小，所以 ω 增大。✓" : "孩子使 I 增大，所以 ω 减小。✓",
      ),
    };
  },
);

const bulletCases: readonly { M: number; L: number; m: number; v: number; at: number }[] = [
  { M: 2, L: 1, m: 0.02, v: 400, at: 1 },
  { M: 1.5, L: 0.8, m: 0.01, v: 500, at: 1 },
  { M: 3, L: 1.2, m: 0.05, v: 300, at: 0.75 },
  { M: 0.9, L: 0.6, m: 0.015, v: 350, at: 1 },
  { M: 4, L: 1.5, m: 0.03, v: 450, at: 0.5 },
  { M: 1.2, L: 1, m: 0.008, v: 600, at: 0.8 },
  { M: 2.5, L: 0.9, m: 0.04, v: 250, at: 1 },
  { M: 5, L: 2, m: 0.06, v: 380, at: 0.75 },
  { M: 0.6, L: 0.5, m: 0.005, v: 700, at: 1 },
  { M: 3.5, L: 1.4, m: 0.025, v: 420, at: 0.6 },
  { M: 1, L: 0.7, m: 0.012, v: 320, at: 0.9 },
];

const bulletKP = quantityKP(
  "bullet-into-a-rod",
  t("A bullet into a hanging rod", "子弹射入悬挂的杆"),
  t(
    `A uniform rod of mass $M$ and length $L$ hangs from a pivot at its top end. A bullet of mass $m$ flying horizontally at $v$ hits it at a distance $d$ below the pivot and stays in it.

During the impact the pivot pushes on the rod, so **linear momentum is not conserved**. But that push acts at the axis and has no torque about it, so **angular momentum about the pivot is**:

$$mvd = \\left(\\tfrac13 ML^2 + md^2\\right)\\omega.$$

> **Watch out.** Do not use $mv = (M + m)v'$: the pivot's force changes the momentum. Count the bullet in the moment of inertia after the impact.`,
    `质量为 $M$、长为 $L$ 的均匀杆从顶端的转轴悬挂。质量为 $m$、以速度 $v$ 水平飞行的子弹在转轴下方 $d$ 处射入杆并留在其中。

撞击时转轴对杆有作用力，所以**动量不守恒**。但这个力作用在转轴上，对转轴没有力矩，所以**对转轴的角动量守恒**：

$$mvd = \\left(\\tfrac13 ML^2 + md^2\\right)\\omega。$$

> **注意。** 不能用 $mv = (M + m)v'$：转轴的力改变了动量。撞击后的转动惯量要算上子弹。`,
  ),
  bulletCases,
  ({ M, L, m, v, at }) => {
    const d = at * L;
    const Irod = (M * L * L) / 3;
    const w = (m * v * d) / (Irod + m * d * d);
    return {
      prompt: t(
        `A uniform rod of mass $${M}\\ \\mathrm{kg}$ and length $${L}\\ \\mathrm{m}$ hangs at rest from a pivot at its top end. A bullet of $${sh(m * 1000)}\\ \\mathrm{g}$ moving horizontally at $${v}\\ \\mathrm{m/s}$ hits it ${at === 1 ? "at its lower end" : `$${sh(d)}\\ \\mathrm{m}$ below the pivot`} and stays in it. Find the angular velocity of the rod just after.`,
        `质量为 $${M}\\ \\mathrm{kg}$、长为 $${L}\\ \\mathrm{m}$ 的均匀杆从顶端的转轴静止悬挂。质量为 $${sh(m * 1000)}\\ \\mathrm{g}$、以 $${v}\\ \\mathrm{m/s}$ 水平飞行的子弹射入${at === 1 ? "杆的下端" : `转轴下方 $${sh(d)}\\ \\mathrm{m}$ 处`}并留在杆中。求撞击后瞬间杆的角速度。`,
      ),
      answer: w,
      unit: "rad/s",
      mistakes: [
        miss(
          (m * v) / (M + m) / d,
          "Linear momentum is not conserved: the pivot pushes during the impact.",
          "动量不守恒：撞击时转轴有作用力。",
        ),
        miss((m * v * d) / ((M * L * L) / 12 + m * d * d), "The rod turns about its end: I = ⅓ML².", "杆绕端点转动：I = ⅓ML²。"),
      ],
      reason: t(
        `About the pivot: $mvd = ${sh(m)} \\times ${v} \\times ${sh(d)} = ${sh(m * v * d)}\\ \\mathrm{kg \\cdot m^2/s}$, and $I = \\tfrac13 ML^2 + md^2 = ${sh(Irod + m * d * d, 4)}\\ \\mathrm{kg \\cdot m^2}$, so $\\omega = ${qv(w, "rad/s")}$.`,
        `对转轴：$mvd = ${sh(m)} \\times ${v} \\times ${sh(d)} = ${sh(m * v * d)}\\ \\mathrm{kg \\cdot m^2/s}$，$I = \\tfrac13 ML^2 + md^2 = ${sh(Irod + m * d * d, 4)}\\ \\mathrm{kg \\cdot m^2}$，所以 $\\omega = ${qv(w, "rad/s")}$。`,
      ),
      check: t(
        `The bullet's own share $md^2 = ${sh(m * d * d, 2)}$ is tiny beside $\\tfrac13 ML^2 = ${sh(Irod)}$, as a light bullet should be. ✓`,
        `子弹自身的 $md^2 = ${sh(m * d * d, 2)}$ 比 $\\tfrac13 ML^2 = ${sh(Irod)}$ 小得多，符合子弹很轻。✓`,
      ),
    };
  },
);

/** angularMomentumAsAVector is the topic of angular momentum as r × p and its conservation on turntables and in collisions with pivoted bodies. */
export const angularMomentumAsAVector: TopicDef = {
  id: "angular-momentum-as-a-vector",
  title: t("Angular Momentum as a Vector", "角动量矢量"),
  summary: t(
    "Find the angular momentum L = r × p of a particle, and use its conservation for a child on a turntable and a bullet hitting a pivoted rod.",
    "求质点的角动量 L = r × p，并用角动量守恒分析转台上的孩子和射入可转动杆的子弹。",
  ),
  strand: "mechanics",
  prerequisites: ["angular-momentum", "dot-and-cross-products"],
  encompasses: [{ topic: "angular-momentum", weight: 0.2 }],
  intro: t(
    `A spinning body has angular momentum $I\\omega$. But so does a single particle flying past a point in a straight line: it has a lever arm about that point, just as a force does.

Written as $\\vec L = \\vec r \\times \\vec p$, angular momentum is a vector, and its rate of change is the torque, $\\vec \\tau = d\\vec L/dt$. When no outside torque acts, it is conserved, even in a collision where a pivot spoils the conservation of ordinary momentum.

In this lesson we work with angular momentum as a vector and use its conservation.`,
    `转动的物体有角动量 $I\\omega$。但沿直线从某点旁飞过的单个质点也有：和力一样，它对那一点有力臂。

写成 $\\vec L = \\vec r \\times \\vec p$，角动量是矢量，它的变化率就是力矩，$\\vec \\tau = d\\vec L/dt$。没有外力矩时它守恒，即使在转轴使普通动量不守恒的碰撞中也是如此。

这节课把角动量作为矢量处理，并运用它的守恒。`,
  ),
  knowledgePoints: [particleLKP, turntableKP, bulletKP],
};

// SHM from the differential equation

const odeCases: readonly { a: number; b: number }[] = [
  { a: 1, b: 25 },
  { a: 1, b: 16 },
  { a: 2, b: 50 },
  { a: 0.5, b: 18 },
  { a: 1, b: 9.8 },
  { a: 4, b: 100 },
  { a: 1, b: 400 },
  { a: 0.2, b: 80 },
  { a: 3, b: 12 },
  { a: 1, b: 2 },
  { a: 0.25, b: 36 },
  { a: 1.5, b: 600 },
];

const odeKP = quantityKP(
  "period-from-the-equation-of-motion",
  t("The period from the equation of motion", "由运动方程求周期"),
  t(
    `Newton's second law for a mass on a spring, $m\\dfrac{d^2x}{dt^2} = -kx$, is a **differential equation**:

$$\\frac{d^2x}{dt^2} = -\\omega^2 x, \\qquad \\omega = \\sqrt{\\frac{k}{m}}.$$

Its solutions are $x = A\\cos(\\omega t + \\varphi)$: differentiating twice brings down $-\\omega^2$. Any equation of the form $a\\ddot x + bx = 0$ with $a, b > 0$ is simple harmonic, with $\\omega = \\sqrt{b/a}$ and period $T = 2\\pi/\\omega$.

> **Watch out.** The number in front of $x$ is $\\omega^2$, not $\\omega$: take its square root before finding $T$.`,
    `弹簧振子的牛顿第二定律 $m\\dfrac{d^2x}{dt^2} = -kx$ 是一个**微分方程**：

$$\\frac{d^2x}{dt^2} = -\\omega^2 x，\\qquad \\omega = \\sqrt{\\frac{k}{m}}。$$

它的解是 $x = A\\cos(\\omega t + \\varphi)$：求两次导数得到 $-\\omega^2$。任何形如 $a\\ddot x + bx = 0$（$a, b > 0$）的方程都描述简谐运动，$\\omega = \\sqrt{b/a}$，周期 $T = 2\\pi/\\omega$。

> **注意。** $x$ 前的系数是 $\\omega^2$ 而不是 $\\omega$：先开方，再求 $T$。`,
  ),
  odeCases,
  ({ a, b }) => {
    const w = Math.sqrt(b / a);
    const T = (2 * Math.PI) / w;
    const eq = a === 1 ? `\\dfrac{d^{2}x}{dt^{2}} + ${b}x = 0` : `${a}\\dfrac{d^{2}x}{dt^{2}} + ${b}x = 0`;
    return {
      prompt: t(
        `The displacement of an oscillating body obeys $${eq}$, with $x$ in metres and $t$ in seconds. Find its period.`,
        `振动物体的位移满足 $${eq}$，其中 $x$ 的单位是米，$t$ 的单位是秒。求它的周期。`,
      ),
      answer: T,
      unit: "s",
      mistakes: [
        miss((2 * Math.PI * a) / b, "The coefficient ratio is ω², not ω.", "系数之比是 ω²，不是 ω。"),
        miss(1 / w, "T = 2π/ω.", "T = 2π/ω。"),
        miss(2 * Math.PI * w, "T = 2π/ω, not 2πω.", "T = 2π/ω，不是 2πω。"),
      ],
      reason: t(
        `$\\omega^2 = \\dfrac{${b}}{${a}} = ${sh(b / a, 4)}\\ \\mathrm{s^{-2}}$, so $\\omega = ${sh(w)}\\ \\mathrm{rad/s}$ and $T = \\dfrac{2\\pi}{\\omega} = ${qv(T, "s")}$.`,
        `$\\omega^2 = \\dfrac{${b}}{${a}} = ${sh(b / a, 4)}\\ \\mathrm{s^{-2}}$，所以 $\\omega = ${sh(w)}\\ \\mathrm{rad/s}$，$T = \\dfrac{2\\pi}{\\omega} = ${qv(T, "s")}$。`,
      ),
      check: t(
        `$x = A\\cos\\omega t$ gives $\\ddot x = -\\omega^2 x = -${sh(b / a, 4)}x$, as the equation says. ✓`,
        `$x = A\\cos\\omega t$ 给出 $\\ddot x = -\\omega^2 x = -${sh(b / a, 4)}x$，与方程一致。✓`,
      ),
    };
  },
);

const initialCases: readonly { w: number; x0: number; v0: number; ask: "A" | "phi" }[] = [
  { w: 4, x0: 0.03, v0: -0.16, ask: "A" },
  { w: 5, x0: 0, v0: 0.5, ask: "phi" },
  { w: 2, x0: 0.06, v0: 0.16, ask: "A" },
  { w: 4, x0: 0.03, v0: -0.16, ask: "phi" },
  { w: 10, x0: -0.05, v0: 0, ask: "phi" },
  { w: 3, x0: 0.04, v0: 0.09, ask: "A" },
  { w: 2, x0: 0.06, v0: 0.16, ask: "phi" },
  { w: 6, x0: 0.1, v0: 0.36, ask: "A" },
  { w: 3, x0: 0.04, v0: 0.09, ask: "phi" },
  { w: 8, x0: -0.02, v0: -0.4, ask: "A" },
  { w: 8, x0: -0.02, v0: -0.4, ask: "phi" },
  { w: 5, x0: 0.12, v0: -0.25, ask: "A" },
];

const initialKP = quantityKP(
  "amplitude-and-phase-from-initial-conditions",
  t("Amplitude and phase from the start", "由初始条件求振幅和初相"),
  t(
    `In $x = A\\cos(\\omega t + \\varphi)$, the amplitude $A$ and the **phase constant** $\\varphi$ come from where the body starts and how fast it moves then. At $t = 0$:

$$x_0 = A\\cos\\varphi, \\qquad v_0 = -A\\omega\\sin\\varphi.$$

So

$$A = \\sqrt{x_0^2 + \\left(\\frac{v_0}{\\omega}\\right)^2}, \\qquad \\cos\\varphi = \\frac{x_0}{A},\\ \\sin\\varphi = -\\frac{v_0}{A\\omega}.$$

Take $\\varphi$ between $-\\pi$ and $\\pi$, in the quadrant the signs of $\\cos\\varphi$ and $\\sin\\varphi$ give.

> **Watch out.** $x_0$ is the amplitude only if the body starts at rest. And $\\sin\\varphi$ has the opposite sign to $v_0$: a body moving up through $x = 0$ has $\\varphi = -\\pi/2$.`,
    `在 $x = A\\cos(\\omega t + \\varphi)$ 中，振幅 $A$ 和**初相** $\\varphi$ 由物体开始时的位置和速度决定。$t = 0$ 时：

$$x_0 = A\\cos\\varphi，\\qquad v_0 = -A\\omega\\sin\\varphi。$$

所以

$$A = \\sqrt{x_0^2 + \\left(\\frac{v_0}{\\omega}\\right)^2}，\\qquad \\cos\\varphi = \\frac{x_0}{A}，\\ \\sin\\varphi = -\\frac{v_0}{A\\omega}。$$

$\\varphi$ 取在 $-\\pi$ 与 $\\pi$ 之间，所在象限由 $\\cos\\varphi$ 和 $\\sin\\varphi$ 的正负决定。

> **注意。** 只有物体从静止开始时 $x_0$ 才是振幅。$\\sin\\varphi$ 与 $v_0$ 符号相反：沿正方向经过 $x = 0$ 的物体 $\\varphi = -\\pi/2$。`,
  ),
  initialCases,
  ({ w, x0, v0, ask }) => {
    const A = Math.sqrt(x0 * x0 + (v0 / w) ** 2);
    const phi = Math.atan2(-v0 / w + 0, x0);
    const setup = t(
      `A body moves in simple harmonic motion, $x = A\\cos(\\omega t + \\varphi)$, with $\\omega = ${w}\\ \\mathrm{rad/s}$. At $t = 0$ it is at $x_0 = ${x0}\\ \\mathrm{m}$ with velocity $v_0 = ${v0}\\ \\mathrm{m/s}$.`,
      `物体做简谐运动 $x = A\\cos(\\omega t + \\varphi)$，$\\omega = ${w}\\ \\mathrm{rad/s}$。$t = 0$ 时它位于 $x_0 = ${x0}\\ \\mathrm{m}$，速度 $v_0 = ${v0}\\ \\mathrm{m/s}$。`,
    );
    const working = t(
      `$\\dfrac{v_0}{\\omega} = ${sh(v0 / w)}\\ \\mathrm{m}$, so $A = \\sqrt{${par(x0)}^2 + ${par(Number((v0 / w).toFixed(6)))}^2} = ${qv(A, "m")}$`,
      `$\\dfrac{v_0}{\\omega} = ${sh(v0 / w)}\\ \\mathrm{m}$，所以 $A = \\sqrt{${par(x0)}^2 + ${par(Number((v0 / w).toFixed(6)))}^2} = ${qv(A, "m")}$`,
    );
    if (ask === "A")
      return {
        prompt: withT(setup, t("Find the amplitude.", "求振幅。")),
        answer: A,
        unit: "m",
        mistakes: [
          miss(Math.abs(x0), "The body is moving at t = 0, so it goes beyond x₀.", "t = 0 时物体在运动，会越过 x₀。"),
          miss(Math.sqrt(x0 * x0 + v0 * v0), "Divide v₀ by ω before adding.", "相加前要把 v₀ 除以 ω。"),
        ],
        reason: t(`${working.en}.`, `${working["zh-CN"]}。`),
        check: t(
          `$A \\ge |x_0| = ${Math.abs(x0)}\\ \\mathrm{m}$, and $\\tfrac12 kA^2$ is the potential energy at $x_0$ plus the kinetic energy there. ✓`,
          `$A \\ge |x_0| = ${Math.abs(x0)}\\ \\mathrm{m}$，且 $\\tfrac12 kA^2$ 等于 $x_0$ 处的势能加动能。✓`,
        ),
      };
    return {
      prompt: withT(
        setup,
        t("Find the phase constant $\\varphi$, with $-\\pi < \\varphi \\le \\pi$.", "求初相 $\\varphi$（$-\\pi < \\varphi \\le \\pi$）。"),
      ),
      answer: phi,
      unit: "rad",
      mistakes: [
        ...(phi !== 0 && Math.abs(phi) !== Math.PI
          ? [miss(-phi, "sin φ = −v₀/(Aω): it has the opposite sign to v₀.", "sin φ = −v₀/(Aω)：与 v₀ 符号相反。")]
          : []),
        ...(x0 !== 0
          ? [
              miss(
                Math.atan(-v0 / (w * x0)),
                "Choose the quadrant from the signs of cos φ and sin φ.",
                "要由 cos φ 和 sin φ 的正负确定象限。",
              ),
            ]
          : []),
      ],
      reason: t(
        `${working.en}. Then $\\cos\\varphi = \\dfrac{x_0}{A} = ${sh(x0 / A)}$ and $\\sin\\varphi = -\\dfrac{v_0}{A\\omega} = ${sh(-v0 / w / A)}$, so $\\varphi = ${qv(phi, "rad")}$.`,
        `${working["zh-CN"]}。于是 $\\cos\\varphi = \\dfrac{x_0}{A} = ${sh(x0 / A)}$，$\\sin\\varphi = -\\dfrac{v_0}{A\\omega} = ${sh(-v0 / w / A)}$，所以 $\\varphi = ${qv(phi, "rad")}$。`,
      ),
      check: t(
        `$A\\cos\\varphi = ${sh(A * Math.cos(phi))}\\ \\mathrm{m} = x_0$ and $-A\\omega\\sin\\varphi = ${sh(-A * w * Math.sin(phi))}\\ \\mathrm{m/s} = v_0$. ✓`,
        `$A\\cos\\varphi = ${sh(A * Math.cos(phi))}\\ \\mathrm{m} = x_0$，$-A\\omega\\sin\\varphi = ${sh(-A * w * Math.sin(phi))}\\ \\mathrm{m/s} = v_0$。✓`,
      ),
    };
  },
);

const atTimeCases: readonly { A: number; w: number; phi: number; t: number; ask: "v" | "a" }[] = [
  { A: 0.05, w: 4, phi: 0, t: 0.3, ask: "v" },
  { A: 0.1, w: 2, phi: 0.5, t: 1, ask: "a" },
  { A: 0.08, w: 5, phi: -1.2, t: 0.2, ask: "v" },
  { A: 0.2, w: 3, phi: 1, t: 0.5, ask: "a" },
  { A: 0.04, w: 10, phi: 0.3, t: 0.15, ask: "v" },
  { A: 0.15, w: 1.5, phi: -0.8, t: 2, ask: "a" },
  { A: 0.06, w: 8, phi: 2, t: 0.1, ask: "v" },
  { A: 0.12, w: 6, phi: 0, t: 0.4, ask: "a" },
  { A: 0.3, w: 1, phi: -1.5, t: 3, ask: "v" },
  { A: 0.02, w: 20, phi: 0.6, t: 0.05, ask: "a" },
  { A: 0.25, w: 2.5, phi: 1.8, t: 0.6, ask: "v" },
  { A: 0.09, w: 4, phi: -2.5, t: 0.9, ask: "a" },
];

const atTimeKP = quantityKP(
  "velocity-and-acceleration-at-a-time",
  t("Velocity and acceleration at a given time", "某时刻的速度和加速度"),
  t(
    `Differentiate $x = A\\cos(\\omega t + \\varphi)$ once and twice:

$$v = \\frac{dx}{dt} = -A\\omega\\sin(\\omega t + \\varphi), \\qquad a = \\frac{dv}{dt} = -A\\omega^2\\cos(\\omega t + \\varphi) = -\\omega^2 x.$$

Work out the phase $\\omega t + \\varphi$ first, in **radians**, then take its sine or cosine.

> **Watch out.** The phase is in radians: set the calculator to radians. And do not drop the minus signs; they say which way the body moves and is pushed.`,
    `对 $x = A\\cos(\\omega t + \\varphi)$ 求一阶和二阶导数：

$$v = \\frac{dx}{dt} = -A\\omega\\sin(\\omega t + \\varphi)，\\qquad a = \\frac{dv}{dt} = -A\\omega^2\\cos(\\omega t + \\varphi) = -\\omega^2 x。$$

先算出相位 $\\omega t + \\varphi$（用**弧度**），再求它的正弦或余弦。

> **注意。** 相位以弧度为单位，计算器要设成弧度。不要丢掉负号：它们说明物体运动和受力的方向。`,
  ),
  atTimeCases,
  ({ A, w, phi, t: time, ask }) => {
    const ph = w * time + phi;
    const v = -A * w * Math.sin(ph);
    const a = -A * w * w * Math.cos(ph);
    const law = `x = ${A}\\cos(${w}t ${phi < 0 ? "-" : "+"} ${Math.abs(phi)})`;
    const lawShown = phi === 0 ? `x = ${A}\\cos ${w}t` : law;
    const what = ask === "v" ? t("velocity", "速度") : t("acceleration", "加速度");
    return {
      prompt: t(
        `A body oscillates with $${lawShown}$, where $x$ is in metres and $t$ in seconds. Find its ${what.en}, with its sign, at $t = ${time}\\ \\mathrm{s}$.`,
        `物体按 $${lawShown}$ 振动，其中 $x$ 的单位是米，$t$ 的单位是秒。求 $t = ${time}\\ \\mathrm{s}$ 时它的${what["zh-CN"]}（带正负号）。`,
      ),
      answer: ask === "v" ? v : a,
      unit: ask === "v" ? "m/s" : "m/s^2",
      mistakes:
        ask === "v"
          ? [
              miss(-v, "dx/dt of cos is −sin: keep the minus sign.", "cos 的导数是 −sin：保留负号。"),
              miss(A * w * Math.cos(ph), "Differentiate cos into −sin, not cos.", "cos 求导得 −sin，不是 cos。"),
            ]
          : [
              miss(-a, "a = −ω²x: the acceleration points back towards the centre.", "a = −ω²x：加速度指向平衡位置。"),
              miss(-A * w * Math.cos(ph), "Differentiating twice brings down ω², not ω.", "求两次导数得到 ω²，不是 ω。"),
            ],
      reason:
        ask === "v"
          ? t(
              `The phase is $${w} \\times ${time} ${phi < 0 ? "-" : "+"} ${Math.abs(phi)} = ${sh(ph, 4)}\\ \\mathrm{rad}$, so $v = -A\\omega\\sin(\\omega t + \\varphi) = -${A} \\times ${w} \\times \\sin ${sh(ph, 4)} = ${qv(v, "m/s")}$.`,
              `相位为 $${w} \\times ${time} ${phi < 0 ? "-" : "+"} ${Math.abs(phi)} = ${sh(ph, 4)}\\ \\mathrm{rad}$，所以 $v = -A\\omega\\sin(\\omega t + \\varphi) = -${A} \\times ${w} \\times \\sin ${sh(ph, 4)} = ${qv(v, "m/s")}$。`,
            )
          : t(
              `The phase is $${w} \\times ${time} ${phi < 0 ? "-" : "+"} ${Math.abs(phi)} = ${sh(ph, 4)}\\ \\mathrm{rad}$, so $a = -A\\omega^2\\cos(\\omega t + \\varphi) = -${A} \\times ${w}^2 \\times \\cos ${sh(ph, 4)} = ${qv(a, "m/s^2")}$.`,
              `相位为 $${w} \\times ${time} ${phi < 0 ? "-" : "+"} ${Math.abs(phi)} = ${sh(ph, 4)}\\ \\mathrm{rad}$，所以 $a = -A\\omega^2\\cos(\\omega t + \\varphi) = -${A} \\times ${w}^2 \\times \\cos ${sh(ph, 4)} = ${qv(a, "m/s^2")}$。`,
            ),
      check:
        ask === "v"
          ? t(`$|v| \\le A\\omega = ${sh(A * w)}\\ \\mathrm{m/s}$. ✓`, `$|v| \\le A\\omega = ${sh(A * w)}\\ \\mathrm{m/s}$。✓`)
          : t(
              `$x = ${sh(A * Math.cos(ph))}\\ \\mathrm{m}$ at that time, and $a = -\\omega^2 x$ has the opposite sign. ✓`,
              `该时刻 $x = ${sh(A * Math.cos(ph))}\\ \\mathrm{m}$，$a = -\\omega^2 x$ 与之符号相反。✓`,
            ),
    };
  },
);

/** shmFromTheDifferentialEquation is the topic of simple harmonic motion as the solution of d²x/dt² = −ω²x, with its phase fixed by the start. */
export const shmFromTheDifferentialEquation: TopicDef = {
  id: "shm-from-the-differential-equation",
  title: t("SHM from the Differential Equation", "由微分方程描述简谐运动"),
  summary: t(
    "Read ω and the period from an equation of motion d²x/dt² = −ω²x, find the amplitude and phase of x = A cos(ωt + φ) from the starting position and velocity, and find v and a at any time.",
    "由运动方程 d²x/dt² = −ω²x 读出 ω 和周期，由初始位置和速度求 x = A cos(ωt + φ) 的振幅和初相，并求任意时刻的 v 和 a。",
  ),
  strand: "mechanics",
  prerequisites: ["mass-on-a-spring", "calculus-kinematics"],
  encompasses: [{ topic: "mass-on-a-spring", weight: 0.2 }],
  intro: t(
    `For a mass on a spring, Newton's second law says the acceleration is proportional to the displacement and opposite to it. In the language of calculus, the second derivative of $x$ is $-\\omega^2$ times $x$ itself.

Only sines and cosines behave like that, so every such system oscillates as $x = A\\cos(\\omega t + \\varphi)$. The equation fixes $\\omega$; how the motion starts fixes $A$ and $\\varphi$.

In this lesson we solve the equation of simple harmonic motion and use its solution.`,
    `对弹簧振子，牛顿第二定律说明加速度与位移成正比且方向相反。用微积分的语言说，$x$ 的二阶导数等于 $-\\omega^2$ 乘 $x$ 本身。

只有正弦和余弦函数有这样的性质，所以所有这样的系统都按 $x = A\\cos(\\omega t + \\varphi)$ 振动。方程决定 $\\omega$；运动如何开始决定 $A$ 和 $\\varphi$。

这节课求解简谐运动的方程并运用它的解。`,
  ),
  knowledgePoints: [odeKP, initialKP, atTimeKP],
};

// Physical and torsion pendulums

interface Swinger {
  readonly name: Text;
  readonly size: string;
  /** I is I/(m·size²) about the pivot, d is the pivot-to-centre distance over the size. */
  readonly I: number;
  readonly d: number;
  readonly Itex: string;
  readonly dtex: string;
}

const rodEnd: Swinger = {
  name: t("a uniform rod of length $L$ pivoted at one end", "绕一端转动、长为 $L$ 的均匀杆"),
  size: "L",
  I: 1 / 3,
  d: 0.5,
  Itex: "\\tfrac13 mL^2",
  dtex: "\\tfrac12 L",
};
const rodQuarter: Swinger = {
  name: t("a uniform rod of length $L$ pivoted a quarter of its length from one end", "绕距一端四分之一长度处转动、长为 $L$ 的均匀杆"),
  size: "L",
  I: 7 / 48,
  d: 0.25,
  Itex: "\\tfrac{7}{48} mL^2",
  dtex: "\\tfrac14 L",
};
const hoopNail: Swinger = {
  name: t("a thin hoop of radius $R$ hung on a nail", "挂在钉子上、半径为 $R$ 的细圆环"),
  size: "R",
  I: 2,
  d: 1,
  Itex: "2mR^2",
  dtex: "R",
};
const discRim: Swinger = {
  name: t("a uniform disc of radius $R$ pivoted at its rim", "绕边缘一点转动、半径为 $R$ 的均匀圆盘"),
  size: "R",
  I: 1.5,
  d: 1,
  Itex: "\\tfrac32 mR^2",
  dtex: "R",
};

const physicalCases: readonly { s: Swinger; x: number }[] = [
  { s: rodEnd, x: 1.2 },
  { s: hoopNail, x: 0.3 },
  { s: discRim, x: 0.2 },
  { s: rodQuarter, x: 1 },
  { s: rodEnd, x: 0.6 },
  { s: hoopNail, x: 0.5 },
  { s: discRim, x: 0.15 },
  { s: rodQuarter, x: 2 },
  { s: rodEnd, x: 2.4 },
  { s: hoopNail, x: 0.12 },
  { s: discRim, x: 0.4 },
];

const physicalKP = quantityKP(
  "period-of-a-physical-pendulum",
  t("The period of a physical pendulum", "复摆的周期"),
  t(
    `A **physical pendulum** is any rigid body swinging about a pivot. Its centre of mass is a distance $d$ below the pivot. Displaced by a small angle $\\theta$, its weight has a torque $-mgd\\sin\\theta \\approx -mgd\\,\\theta$ about the pivot, so

$$I\\frac{d^2\\theta}{dt^2} = -mgd\\,\\theta, \\qquad T = 2\\pi\\sqrt{\\frac{I}{mgd}},$$

with $I$ the moment of inertia **about the pivot**, by the parallel axis theorem $I = I_{\\text{cm}} + md^2$. A point mass on a string has $I = md^2$ and gives back $T = 2\\pi\\sqrt{d/g}$.

> **Watch out.** Use $I$ about the pivot, not about the centre of mass, and $d$ to the centre of mass, not to the bottom of the body.`,
    `**复摆**是绕转轴摆动的任意刚体。它的质心在转轴下方 $d$ 处。偏离一个小角度 $\\theta$ 时，重力对转轴的力矩为 $-mgd\\sin\\theta \\approx -mgd\\,\\theta$，所以

$$I\\frac{d^2\\theta}{dt^2} = -mgd\\,\\theta，\\qquad T = 2\\pi\\sqrt{\\frac{I}{mgd}}，$$

其中 $I$ 是**对转轴**的转动惯量，由平行轴定理 $I = I_{\\text{cm}} + md^2$。质点单摆的 $I = md^2$，代回得 $T = 2\\pi\\sqrt{d/g}$。

> **注意。** $I$ 要对转轴，而不是对质心；$d$ 是到质心的距离，而不是到物体底端的距离。`,
  ),
  physicalCases,
  ({ s, x }) => {
    const T = 2 * Math.PI * Math.sqrt((s.I * x) / (g * s.d));
    const Icm = s.I - s.d * s.d;
    return {
      prompt: withT(
        t(
          `Find the period of small oscillations of ${s.name.en}, with $${s.size} = ${x}\\ \\mathrm{m}$.`,
          `求${s.name["zh-CN"]}做小角度摆动的周期，$${s.size} = ${x}\\ \\mathrm{m}$。`,
        ),
        takeG,
      ),
      answer: T,
      unit: "s",
      mistakes: [
        miss(2 * Math.PI * Math.sqrt(x / g), `It is not a simple pendulum of length ${s.size}.`, `它不是摆长为 ${s.size} 的单摆。`),
        miss(
          2 * Math.PI * Math.sqrt((s.d * x) / g),
          "That treats the mass as a point at the centre of mass.",
          "这把质量当成集中在质心的质点。",
        ),
        miss(
          2 * Math.PI * Math.sqrt((Icm * x) / (g * s.d)),
          "Use I about the pivot, not about the centre of mass.",
          "要用对转轴的 I，而不是对质心的。",
        ),
      ],
      reason: t(
        `About the pivot $I = ${s.Itex}$ and $d = ${s.dtex}$, so $T = 2\\pi\\sqrt{\\dfrac{I}{mgd}} = 2\\pi\\sqrt{\\dfrac{${sh(s.I / s.d, 4)} \\times ${x}}{9.8}} = ${qv(T, "s")}$.`,
        `对转轴 $I = ${s.Itex}$，$d = ${s.dtex}$，所以 $T = 2\\pi\\sqrt{\\dfrac{I}{mgd}} = 2\\pi\\sqrt{\\dfrac{${sh(s.I / s.d, 4)} \\times ${x}}{9.8}} = ${qv(T, "s")}$。`,
      ),
      check: t(
        `The mass cancels, and the body swings like a simple pendulum of length $I/md = ${sh((s.I / s.d) * x)}\\ \\mathrm{m}$. ✓`,
        `质量约去了，它的摆动与摆长为 $I/md = ${sh((s.I / s.d) * x)}\\ \\mathrm{m}$ 的单摆相同。✓`,
      ),
    };
  },
);

const torsionCases: readonly { body: "disc" | "rod"; m: number; x: number; kappa: number }[] = [
  { body: "disc", m: 0.5, x: 0.1, kappa: 0.02 },
  { body: "rod", m: 0.2, x: 0.3, kappa: 0.005 },
  { body: "disc", m: 2, x: 0.15, kappa: 0.4 },
  { body: "rod", m: 0.1, x: 0.5, kappa: 0.002 },
  { body: "disc", m: 1.2, x: 0.08, kappa: 0.015 },
  { body: "rod", m: 0.6, x: 0.4, kappa: 0.03 },
  { body: "disc", m: 0.3, x: 0.05, kappa: 0.001 },
  { body: "rod", m: 1, x: 1, kappa: 0.25 },
  { body: "disc", m: 4, x: 0.25, kappa: 1.5 },
  { body: "rod", m: 0.05, x: 0.2, kappa: 0.0004 },
  { body: "disc", m: 0.8, x: 0.12, kappa: 0.05 },
];

const torsionBody = (body: "disc" | "rod", m: number, x: number) =>
  body === "disc"
    ? {
        text: t(
          `a uniform disc of mass $${m}\\ \\mathrm{kg}$ and radius $${x}\\ \\mathrm{m}$ hangs horizontally from its centre`,
          `质量为 $${m}\\ \\mathrm{kg}$、半径为 $${x}\\ \\mathrm{m}$ 的均匀圆盘从中心水平悬挂`,
        ),
        I: 0.5 * m * x * x,
        tex: `\\tfrac12 mR^2 = \\tfrac12 \\times ${m} \\times ${x}^2`,
      }
    : {
        text: t(
          `a uniform rod of mass $${m}\\ \\mathrm{kg}$ and length $${x}\\ \\mathrm{m}$ hangs horizontally from its middle`,
          `质量为 $${m}\\ \\mathrm{kg}$、长为 $${x}\\ \\mathrm{m}$ 的均匀杆从中点水平悬挂`,
        ),
        I: (m * x * x) / 12,
        tex: `\\tfrac{1}{12} mL^2 = \\tfrac{1}{12} \\times ${m} \\times ${x}^2`,
      };

const torsionExplanation = t(
  `A **torsion pendulum** is a body hanging from a wire, turning back and forth about the wire. Twisted by an angle $\\theta$, the wire pulls back with a torque $\\tau = -\\kappa\\theta$, where $\\kappa$ is its **torsion constant** in N·m/rad. So

$$I\\frac{d^2\\theta}{dt^2} = -\\kappa\\theta, \\qquad T = 2\\pi\\sqrt{\\frac{I}{\\kappa}}.$$

Unlike a swinging pendulum, the restoring torque is exactly proportional to $\\theta$, so the period stays the same even for large twists. Torsion balances measure tiny forces this way, as Cavendish did for gravity.

> **Watch out.** $I$ is the moment of inertia about the wire: $\\tfrac12 mR^2$ for a disc hanging from its centre, $\\tfrac{1}{12}mL^2$ for a rod hanging from its middle.`,
  `**扭摆**是悬挂在金属丝下、绕金属丝来回转动的物体。转过角度 $\\theta$ 时，金属丝产生回复力矩 $\\tau = -\\kappa\\theta$，$\\kappa$ 是它的**扭转常量**，单位 N·m/rad。所以

$$I\\frac{d^2\\theta}{dt^2} = -\\kappa\\theta，\\qquad T = 2\\pi\\sqrt{\\frac{I}{\\kappa}}。$$

与摆动的摆不同，回复力矩严格与 $\\theta$ 成正比，所以即使扭转角很大，周期也不变。扭秤就用这种方法测量极小的力，卡文迪什就这样测出了引力。

> **注意。** $I$ 是对金属丝的转动惯量：从中心悬挂的圆盘为 $\\tfrac12 mR^2$，从中点悬挂的杆为 $\\tfrac{1}{12}mL^2$。`,
);

const torsionKP = quantityKP(
  "period-of-a-torsion-pendulum",
  t("The period of a torsion pendulum", "扭摆的周期"),
  torsionExplanation,
  torsionCases,
  ({ body, m, x, kappa }) => {
    const b = torsionBody(body, m, x);
    const T = 2 * Math.PI * Math.sqrt(b.I / kappa);
    return {
      prompt: t(
        `In a torsion pendulum, ${b.text.en} by a wire of torsion constant $${kappa}\\ \\mathrm{N \\cdot m/rad}$. Find the period of its twisting oscillations.`,
        `扭摆中，${b.text["zh-CN"]}，金属丝的扭转常量为 $${kappa}\\ \\mathrm{N \\cdot m/rad}$。求它扭转振动的周期。`,
      ),
      answer: T,
      unit: "s",
      mistakes: [
        miss(
          2 * Math.PI * Math.sqrt((m * x * x) / kappa),
          `I is ${body === "disc" ? "½mR²" : "mL²/12"}, not mx².`,
          `I 是 ${body === "disc" ? "½mR²" : "mL²/12"}，不是 mx²。`,
        ),
        miss(Math.sqrt(b.I / kappa), "T = 2π√(I/κ).", "T = 2π√(I/κ)。"),
        miss(2 * Math.PI * Math.sqrt(kappa / b.I), "I goes on top: a heavier body turns more slowly.", "I 在分子上：越重的物体转得越慢。"),
      ],
      reason: t(
        `$I = ${b.tex} = ${sh(b.I)}\\ \\mathrm{kg \\cdot m^2}$, so $T = 2\\pi\\sqrt{\\dfrac{I}{\\kappa}} = 2\\pi\\sqrt{\\dfrac{${sh(b.I)}}{${kappa}}} = ${qv(T, "s")}$.`,
        `$I = ${b.tex} = ${sh(b.I)}\\ \\mathrm{kg \\cdot m^2}$，所以 $T = 2\\pi\\sqrt{\\dfrac{I}{\\kappa}} = 2\\pi\\sqrt{\\dfrac{${sh(b.I)}}{${kappa}}} = ${qv(T, "s")}$。`,
      ),
      check: t(
        `$\\kappa T^2/4\\pi^2 = ${sh((kappa * T * T) / (4 * Math.PI * Math.PI))}\\ \\mathrm{kg \\cdot m^2}$ gives back $I$. ✓`,
        `$\\kappa T^2/4\\pi^2 = ${sh((kappa * T * T) / (4 * Math.PI * Math.PI))}\\ \\mathrm{kg \\cdot m^2}$，还原出 $I$。✓`,
      ),
    };
  },
);

const kappaCases: readonly { body: "disc" | "rod"; m: number; x: number; T: number }[] = [
  { body: "disc", m: 0.5, x: 0.1, T: 2.5 },
  { body: "rod", m: 0.2, x: 0.3, T: 4 },
  { body: "disc", m: 2, x: 0.2, T: 1.8 },
  { body: "rod", m: 0.12, x: 0.5, T: 6 },
  { body: "disc", m: 1, x: 0.15, T: 3.2 },
  { body: "rod", m: 0.8, x: 0.4, T: 2 },
  { body: "disc", m: 0.25, x: 0.06, T: 5 },
  { body: "rod", m: 1.5, x: 1.2, T: 8 },
  { body: "disc", m: 3, x: 0.3, T: 1.2 },
  { body: "rod", m: 0.05, x: 0.25, T: 10 },
  { body: "disc", m: 0.7, x: 0.09, T: 0.9 },
];

const kappaKP = quantityKP(
  "torsion-constant-from-a-period",
  t("The torsion constant from a period", "由周期求扭转常量"),
  torsionExplanation,
  kappaCases,
  ({ body, m, x, T }) => {
    const b = torsionBody(body, m, x);
    const kappa = (4 * Math.PI * Math.PI * b.I) / (T * T);
    return {
      prompt: t(
        `In a torsion pendulum, ${b.text.en} by a wire, and twists back and forth with a period of $${T}\\ \\mathrm{s}$. Find the torsion constant of the wire.`,
        `扭摆中，${b.text["zh-CN"]}，挂在一根金属丝下，扭转振动的周期为 $${T}\\ \\mathrm{s}$。求金属丝的扭转常量。`,
      ),
      answer: kappa,
      unit: "N·m/rad",
      mistakes: [
        miss(b.I / (T * T), "κ = 4π²I/T²: keep the 4π².", "κ = 4π²I/T²：不要漏掉 4π²。"),
        miss((4 * Math.PI * Math.PI * b.I) / T, "Square the period.", "周期要平方。"),
        miss(
          (4 * Math.PI * Math.PI * m * x * x) / (T * T),
          `I is ${body === "disc" ? "½mR²" : "mL²/12"}, not mx².`,
          `I 是 ${body === "disc" ? "½mR²" : "mL²/12"}，不是 mx²。`,
        ),
      ],
      reason: t(
        `$I = ${b.tex} = ${sh(b.I)}\\ \\mathrm{kg \\cdot m^2}$. From $T = 2\\pi\\sqrt{I/\\kappa}$, $\\kappa = \\dfrac{4\\pi^2 I}{T^2} = \\dfrac{4\\pi^2 \\times ${sh(b.I)}}{${T}^2} = ${qv(kappa, "N·m/rad")}$.`,
        `$I = ${b.tex} = ${sh(b.I)}\\ \\mathrm{kg \\cdot m^2}$。由 $T = 2\\pi\\sqrt{I/\\kappa}$ 得 $\\kappa = \\dfrac{4\\pi^2 I}{T^2} = \\dfrac{4\\pi^2 \\times ${sh(b.I)}}{${T}^2} = ${qv(kappa, "N·m/rad")}$。`,
      ),
      check: t(
        `$2\\pi\\sqrt{I/\\kappa} = ${sh(2 * Math.PI * Math.sqrt(b.I / kappa))}\\ \\mathrm{s}$, the period given. ✓`,
        `$2\\pi\\sqrt{I/\\kappa} = ${sh(2 * Math.PI * Math.sqrt(b.I / kappa))}\\ \\mathrm{s}$，等于已知周期。✓`,
      ),
    };
  },
);

/** physicalAndTorsionPendulums is the topic of rigid bodies swinging about a pivot and twisting on a wire. */
export const physicalAndTorsionPendulums: TopicDef = {
  id: "physical-and-torsion-pendulums",
  title: t("Physical and Torsion Pendulums", "复摆与扭摆"),
  summary: t(
    "Find the period T = 2π√(I/mgd) of a rigid body swinging about a pivot, and the period T = 2π√(I/κ) of a torsion pendulum and its torsion constant.",
    "求绕转轴摆动的刚体的周期 T = 2π√(I/mgd)，以及扭摆的周期 T = 2π√(I/κ) 和扭转常量。",
  ),
  strand: "mechanics",
  prerequisites: ["simple-pendulum", "moment-of-inertia-by-integration", "shm-from-the-differential-equation"],
  encompasses: [{ topic: "simple-pendulum", weight: 0.2 }],
  intro: t(
    `A simple pendulum is a point mass on a light string. Real pendulums, such as a swinging leg, a clock's rod or a hoop on a nail, are rigid bodies with their mass spread out.

Writing Newton's law for rotation, $I\\ddot\\theta = \\tau$, gives the same differential equation as before, now for the angle. Whenever the restoring torque is proportional to the angle, the motion is simple harmonic and the period follows from $I$ and the torque per radian.

In this lesson we find the periods of physical and torsion pendulums.`,
    `单摆是挂在轻绳上的质点。真实的摆，如摆动的腿、钟摆的摆杆或挂在钉子上的圆环，都是质量分散的刚体。

写出转动的牛顿定律 $I\\ddot\\theta = \\tau$，得到与前面相同的微分方程，只是变量换成了角度。只要回复力矩与角度成正比，运动就是简谐运动，周期由 $I$ 和每弧度的回复力矩决定。

这节课求复摆和扭摆的周期。`,
  ),
  knowledgePoints: [physicalKP, torsionKP, kappaKP],
};

// Damped and driven oscillations

const decayCases: readonly { m: number; b: number; A0: number; t: number; ask: "A" | "half" }[] = [
  { m: 0.5, b: 0.1, A0: 8, t: 10, ask: "A" },
  { m: 2, b: 0.4, A0: 5, t: 0, ask: "half" },
  { m: 0.25, b: 0.05, A0: 12, t: 6, ask: "A" },
  { m: 1, b: 0.02, A0: 4, t: 0, ask: "half" },
  { m: 1.5, b: 0.6, A0: 10, t: 3, ask: "A" },
  { m: 0.2, b: 0.08, A0: 6, t: 0, ask: "half" },
  { m: 4, b: 0.5, A0: 20, t: 12, ask: "A" },
  { m: 0.8, b: 0.016, A0: 3, t: 0, ask: "half" },
  { m: 0.1, b: 0.01, A0: 15, t: 25, ask: "A" },
  { m: 3, b: 1.2, A0: 9, t: 0, ask: "half" },
  { m: 0.6, b: 0.09, A0: 7, t: 8, ask: "A" },
  { m: 5, b: 0.25, A0: 2.5, t: 0, ask: "half" },
];

const decayKP = quantityKP(
  "amplitude-decay-with-damping",
  t("How damping shrinks the amplitude", "阻尼使振幅减小"),
  t(
    `Add a drag force $-bv$ to a mass on a spring:

$$m\\frac{d^2x}{dt^2} = -kx - b\\frac{dx}{dt}.$$

For light damping the solution is an oscillation whose amplitude dies away exponentially:

$$x = A_0e^{-bt/2m}\\cos(\\omega' t + \\varphi), \\qquad A(t) = A_0e^{-bt/2m}.$$

The amplitude falls by the same fraction in every equal interval of time. It halves in $t_{1/2} = \\dfrac{2m\\ln 2}{b}$.

> **Watch out.** The exponent is $bt/2m$, with the 2. The amplitude falls exponentially, not by a fixed amount each second.`,
    `在弹簧振子上加阻力 $-bv$：

$$m\\frac{d^2x}{dt^2} = -kx - b\\frac{dx}{dt}。$$

阻尼较小时，解是振幅按指数衰减的振动：

$$x = A_0e^{-bt/2m}\\cos(\\omega' t + \\varphi)，\\qquad A(t) = A_0e^{-bt/2m}。$$

振幅在每段相等的时间内按相同的比例减小，减半所需的时间为 $t_{1/2} = \\dfrac{2m\\ln 2}{b}$。

> **注意。** 指数是 $bt/2m$，不要漏掉 2。振幅按指数减小，而不是每秒减小固定的量。`,
  ),
  decayCases,
  ({ m, b, A0, t: time, ask }) => {
    const A = A0 * Math.exp((-b * time) / (2 * m));
    const half = (2 * m * Math.log(2)) / b;
    const setup = t(
      `A mass of $${m}\\ \\mathrm{kg}$ oscillates on a spring against a damping force $-bv$, with $b = ${b}\\ \\mathrm{kg/s}$.`,
      `质量为 $${m}\\ \\mathrm{kg}$ 的物体在弹簧上振动，受到阻尼力 $-bv$，$b = ${b}\\ \\mathrm{kg/s}$。`,
    );
    if (ask === "A")
      return {
        prompt: withT(
          setup,
          t(
            `Its amplitude is $${A0}\\ \\mathrm{cm}$ at $t = 0$. What is it at $t = ${time}\\ \\mathrm{s}$?`,
            `$t = 0$ 时振幅为 $${A0}\\ \\mathrm{cm}$。$t = ${time}\\ \\mathrm{s}$ 时振幅是多少？`,
          ),
        ),
        answer: A,
        unit: "cm",
        mistakes: [
          miss(A0 * Math.exp((-b * time) / m), "The exponent is bt/2m.", "指数是 bt/2m。"),
          miss(
            A0 * (1 - (b * time) / (2 * m)),
            "The amplitude falls exponentially, not in a straight line.",
            "振幅按指数减小，不是线性减小。",
          ),
        ],
        reason: t(
          `$\\dfrac{bt}{2m} = \\dfrac{${b} \\times ${time}}{2 \\times ${m}} = ${sh((b * time) / (2 * m), 4)}$, so $A = ${A0}e^{-${sh((b * time) / (2 * m), 4)}} = ${qv(A, "cm")}$.`,
          `$\\dfrac{bt}{2m} = \\dfrac{${b} \\times ${time}}{2 \\times ${m}} = ${sh((b * time) / (2 * m), 4)}$，所以 $A = ${A0}e^{-${sh((b * time) / (2 * m), 4)}} = ${qv(A, "cm")}$。`,
        ),
        check: t(
          `The amplitude halves every $${sh(half)}\\ \\mathrm{s}$; ${sh(time / half)} halvings leave $${A0} \\times 0.5^{${sh(time / half)}} = ${sh(A)}\\ \\mathrm{cm}$. ✓`,
          `振幅每 $${sh(half)}\\ \\mathrm{s}$ 减半；减半 ${sh(time / half)} 次后剩 $${A0} \\times 0.5^{${sh(time / half)}} = ${sh(A)}\\ \\mathrm{cm}$。✓`,
        ),
      };
    return {
      prompt: withT(setup, t("How long does its amplitude take to fall to half?", "振幅减为一半需要多长时间？")),
      answer: half,
      unit: "s",
      mistakes: [
        miss((m * Math.log(2)) / b, "The exponent is bt/2m, so t = 2m ln 2/b.", "指数是 bt/2m，所以 t = 2m ln 2/b。"),
        miss((2 * m) / b, "That is the time to fall to 1/e; for a half, multiply by ln 2.", "这是减为 1/e 的时间；减半要乘 ln 2。"),
      ],
      reason: t(
        `$e^{-bt/2m} = \\tfrac12$ gives $t = \\dfrac{2m\\ln 2}{b} = \\dfrac{2 \\times ${m} \\times 0.693}{${b}} = ${qv(half, "s")}$.`,
        `由 $e^{-bt/2m} = \\tfrac12$ 得 $t = \\dfrac{2m\\ln 2}{b} = \\dfrac{2 \\times ${m} \\times 0.693}{${b}} = ${qv(half, "s")}$。`,
      ),
      check: t(
        `$e^{-${b} \\times ${sh(half)}/(2 \\times ${m})} = ${sh(Math.exp((-b * half) / (2 * m)))}$. ✓`,
        `$e^{-${b} \\times ${sh(half)}/(2 \\times ${m})} = ${sh(Math.exp((-b * half) / (2 * m)))}$。✓`,
      ),
    };
  },
);

const dampGraphCases: readonly { m: number; T: number; A0: number; An: number; N: number }[] = [
  { m: 0.5, T: 1, A0: 8, An: 4, N: 4 },
  { m: 0.2, T: 0.5, A0: 10, An: 2.5, N: 6 },
  { m: 1, T: 2, A0: 6, An: 2, N: 3 },
  { m: 2, T: 1.5, A0: 9, An: 6, N: 4 },
  { m: 0.4, T: 0.8, A0: 8, An: 2, N: 5 },
  { m: 0.1, T: 0.25, A0: 10, An: 5, N: 8 },
  { m: 1.5, T: 3, A0: 7, An: 3.5, N: 2 },
  { m: 0.25, T: 1, A0: 9, An: 3, N: 6 },
  { m: 3, T: 2.5, A0: 10, An: 8, N: 4 },
  { m: 0.6, T: 1.2, A0: 6, An: 1.5, N: 5 },
  { m: 0.8, T: 0.4, A0: 8, An: 6, N: 10 },
];

const dampGraph = (T: number, A0: number, An: number, N: number): string => {
  const span = N * T;
  const gamma = Math.log(A0 / An) / span;
  const xMax = Math.ceil(span * 1.15 * 10) / 10;
  const step = xMax > 8 ? 1 : xMax > 4 ? 0.5 : xMax > 2 ? 0.25 : 0.1;
  const pts: [number, number][] = [];
  for (let i = 0; i <= 600; i++) {
    const time = (xMax * i) / 600;
    pts.push([time, A0 * Math.exp(-gamma * time) * Math.cos((2 * Math.PI * time) / T)]);
  }
  return graph(
    {
      xMax,
      xStep: step,
      yMin: -12,
      yMax: 12,
      yStep: 2,
      xName: "t/s",
      yName: "x/cm",
      xLabelEvery: step < 0.25 ? 5 : step < 0.5 ? 4 : 2,
      yLabelEvery: 2,
    },
    [
      { kind: "line", points: pts, accent: true },
      { kind: "point", at: [0, A0], label: `${A0}`, dir: "e" },
      { kind: "point", at: [span, An], label: `${An}`, dir: "n" },
      { kind: "guide", at: [span, An] },
    ],
  );
};

const dampGraphKP = quantityKP(
  "damping-constant-from-a-graph",
  t("The damping constant from a graph", "由图像求阻尼系数"),
  t(
    `On a displacement–time graph of a lightly damped oscillator, the peaks lie on the curve $A_0e^{-bt/2m}$. Read the amplitude $A_0$ at the start and $A_N$ after $N$ periods, a time $t = NT$ later:

$$\\frac{A_N}{A_0} = e^{-bt/2m} \\quad\\Rightarrow\\quad b = \\frac{2m}{t}\\ln\\frac{A_0}{A_N}.$$

> **Watch out.** Take the time from the start to the later peak, $N$ whole periods, and use the natural logarithm of the ratio of the two peaks.`,
    `在小阻尼振子的位移—时间图像上，各个峰值都落在曲线 $A_0e^{-bt/2m}$ 上。读出开始时的振幅 $A_0$ 和经过 $N$ 个周期（时间 $t = NT$）后的振幅 $A_N$：

$$\\frac{A_N}{A_0} = e^{-bt/2m} \\quad\\Rightarrow\\quad b = \\frac{2m}{t}\\ln\\frac{A_0}{A_N}。$$

> **注意。** 时间要从开始量到后一个峰值，即 $N$ 个整周期；对两个峰值之比取自然对数。`,
  ),
  dampGraphCases,
  ({ m, T, A0, An, N }) => {
    const span = N * T;
    const b = ((2 * m) / span) * Math.log(A0 / An);
    return {
      prompt: t(
        `The graph shows the displacement of a $${m}\\ \\mathrm{kg}$ mass oscillating on a spring with light damping, its period $${T}\\ \\mathrm{s}$. The amplitude falls from $${A0}\\ \\mathrm{cm}$ to $${An}\\ \\mathrm{cm}$ in ${N} periods. Find the damping constant $b$ of the force $-bv$.`,
        `图像表示质量为 $${m}\\ \\mathrm{kg}$ 的物体在弹簧上做小阻尼振动的位移，周期为 $${T}\\ \\mathrm{s}$。振幅经过 ${N} 个周期从 $${A0}\\ \\mathrm{cm}$ 减小到 $${An}\\ \\mathrm{cm}$。求阻尼力 $-bv$ 中的阻尼系数 $b$。`,
      ),
      answer: b,
      unit: "kg/s",
      mistakes: [
        miss(b / 2, "The exponent is bt/2m: b = (2m/t) ln(A₀/A_N).", "指数是 bt/2m：b = (2m/t) ln(A₀/A_N)。"),
        miss(((2 * m) / T) * Math.log(A0 / An), `The time is ${N} periods, not one.`, `时间是 ${N} 个周期，不是一个。`),
        miss(((2 * m) / span) * Math.log10(A0 / An), "Use the natural logarithm.", "要用自然对数。"),
      ],
      reason: t(
        `$t = ${N} \\times ${T} = ${sh(span)}\\ \\mathrm{s}$, so $b = \\dfrac{2m}{t}\\ln\\dfrac{A_0}{A_N} = \\dfrac{2 \\times ${m}}{${sh(span)}}\\ln\\dfrac{${A0}}{${An}} = ${qv(b, "kg/s")}$.`,
        `$t = ${N} \\times ${T} = ${sh(span)}\\ \\mathrm{s}$，所以 $b = \\dfrac{2m}{t}\\ln\\dfrac{A_0}{A_N} = \\dfrac{2 \\times ${m}}{${sh(span)}}\\ln\\dfrac{${A0}}{${An}} = ${qv(b, "kg/s")}$。`,
      ),
      check: t(
        `$${A0}e^{-bt/2m} = ${sh(A0 * Math.exp((-b * span) / (2 * m)))}\\ \\mathrm{cm}$, the later peak. ✓`,
        `$${A0}e^{-bt/2m} = ${sh(A0 * Math.exp((-b * span) / (2 * m)))}\\ \\mathrm{cm}$，即后一个峰值。✓`,
      ),
      figure: fig(
        dampGraph(T, A0, An, N),
        `A displacement–time graph of a damped oscillation, its peaks falling from ${A0} cm at the start to ${An} cm after ${N} periods.`,
        `阻尼振动的位移—时间图像，峰值从开始时的 ${A0} cm 经过 ${N} 个周期减小到 ${An} cm。`,
      ),
    };
  },
);

const resonanceCurve = (Q: number): [number, number][] => {
  const pts: [number, number][] = [];
  for (let i = 0; i <= 200; i++) {
    const r = (2.2 * i) / 200;
    pts.push([r, 1 / Math.sqrt((1 - r * r) ** 2 + (r / Q) ** 2)]);
  }
  return pts;
};

const resonanceFigure = fig(
  graph({ xMax: 2.2, xStep: 0.2, yMin: 0, yMax: 6, yStep: 1, xName: "f/f₀", yName: "A/A₀", xLabelEvery: 5 }, [
    { kind: "line", points: resonanceCurve(5), accent: true },
    { kind: "line", points: resonanceCurve(1.5), dashed: true },
    { kind: "label", at: [1.08, 5], text: "Q = 5", dir: "e" },
    { kind: "label", at: [0.88, 1.15], text: "Q = 1.5", dir: "s" },
  ]),
  "Amplitude against driving frequency for a lightly damped oscillator, Q = 5, a tall narrow peak near f₀, and a heavily damped one, Q = 1.5, a low broad hump.",
  "受迫振动的振幅随驱动频率变化：小阻尼（Q = 5）在 f₀ 附近有高而窄的峰，大阻尼（Q = 1.5）只有低而宽的隆起。",
);

const resonanceCategories: Record<"up" | "down" | "same", Category> = {
  up: { name: t("It increases", "增大"), not: t("Think about which way the change pushes it.", "想一想这一变化使它朝哪个方向变。") },
  down: { name: t("It decreases", "减小"), not: t("Think about which way the change pushes it.", "想一想这一变化使它朝哪个方向变。") },
  same: { name: t("It stays about the same", "基本不变"), not: t("This change does affect it.", "这一变化确实会影响它。") },
};

const resonanceCases: readonly Case<"up" | "down" | "same">[] = [
  {
    q: t(
      "The damping of a driven oscillator is increased. What happens to the height of its resonance peak?",
      "增大受迫振子的阻尼，共振峰的高度怎样变化？",
    ),
    k: "down",
    reason: t(
      "More damping takes more energy each cycle: the peak is **lower**, from the solid curve to the dashed one.",
      "阻尼越大，每个周期耗散的能量越多：峰**变低**，由实线变为虚线。",
    ),
  },
  {
    q: t(
      "The damping of a driven oscillator is increased. What happens to the width of its resonance peak?",
      "增大受迫振子的阻尼，共振峰的宽度怎样变化？",
    ),
    k: "up",
    reason: t(
      "A heavily damped oscillator responds over a broad band of frequencies: the peak **widens**.",
      "大阻尼振子在很宽的频率范围内都有响应：峰**变宽**。",
    ),
  },
  {
    q: t("The damping of an oscillator is reduced. What happens to its Q factor?", "减小振子的阻尼，它的品质因数 Q 怎样变化？"),
    k: "up",
    reason: t("$Q = m\\omega_0/b$: smaller $b$, **larger Q**, a sharper peak.", "$Q = m\\omega_0/b$：$b$ 越小，**Q 越大**，峰越尖。"),
  },
  {
    q: t(
      "A lightly damped oscillator is driven first at its natural frequency, then at twice it. What happens to the amplitude?",
      "先用固有频率、再用两倍固有频率驱动一个小阻尼振子，振幅怎样变化？",
    ),
    k: "down",
    reason: t(
      "Far from $f_0$ the drive is out of step with the motion: the amplitude **falls** far below the peak.",
      "远离 $f_0$ 时驱动力与运动不同步：振幅**大大减小**。",
    ),
  },
  {
    q: t(
      "The driving frequency is raised from almost zero towards the natural frequency. What happens to the amplitude?",
      "驱动频率从接近零逐渐升高到固有频率，振幅怎样变化？",
    ),
    k: "up",
    reason: t("The amplitude **rises** along the curve to the peak near $f_0$.", "振幅沿曲线**增大**，在 $f_0$ 附近达到峰值。"),
  },
  {
    q: t(
      "The damping of a lightly damped oscillator is reduced a little. What happens to the frequency at which the peak lies?",
      "把小阻尼振子的阻尼稍微减小，峰所在的频率怎样变化？",
    ),
    k: "same",
    reason: t("For light damping the peak stays **at about the natural frequency** $f_0$.", "小阻尼时峰**基本仍在固有频率** $f_0$ 处。"),
  },
  {
    q: t(
      "The amplitude of the driving force is doubled. What happens to the frequency at which resonance happens?",
      "驱动力的幅值加倍，发生共振的频率怎样变化？",
    ),
    k: "same",
    reason: t(
      "Resonance happens at the oscillator's natural frequency, which the drive does not change: **the same**.",
      "共振发生在振子的固有频率，驱动力不改变它：**不变**。",
    ),
  },
  {
    q: t(
      "The amplitude of the driving force is doubled, at the resonant frequency. What happens to the amplitude of the oscillation?",
      "在共振频率下把驱动力的幅值加倍，振动的振幅怎样变化？",
    ),
    k: "up",
    reason: t("The steady amplitude is proportional to the driving force: it **doubles**.", "稳定振幅与驱动力成正比：**加倍**。"),
  },
  {
    q: t(
      "A larger mass is hung on the spring of a driven oscillator. What happens to its resonant frequency?",
      "在受迫振子的弹簧上换挂质量更大的物体，共振频率怎样变化？",
    ),
    k: "down",
    reason: t(
      "$f_0 = \\dfrac{1}{2\\pi}\\sqrt{k/m}$: larger $m$, **lower** resonant frequency.",
      "$f_0 = \\dfrac{1}{2\\pi}\\sqrt{k/m}$：$m$ 越大，共振频率**越低**。",
    ),
  },
  {
    q: t(
      "The spring of a driven oscillator is replaced by a stiffer one. What happens to its resonant frequency?",
      "把受迫振子的弹簧换成劲度系数更大的，共振频率怎样变化？",
    ),
    k: "up",
    reason: t(
      "$f_0 = \\dfrac{1}{2\\pi}\\sqrt{k/m}$: larger $k$, **higher** resonant frequency.",
      "$f_0 = \\dfrac{1}{2\\pi}\\sqrt{k/m}$：$k$ 越大，共振频率**越高**。",
    ),
  },
  {
    q: t(
      "The damping of a freely oscillating body is increased. What happens to the time its amplitude takes to halve?",
      "增大自由振动物体的阻尼，振幅减半所需的时间怎样变化？",
    ),
    k: "down",
    reason: t("$t_{1/2} = 2m\\ln 2/b$: larger $b$, **shorter** time.", "$t_{1/2} = 2m\\ln 2/b$：$b$ 越大，时间**越短**。"),
  },
  {
    q: t(
      "An oscillator is driven well above its natural frequency, and the driving frequency is raised further. What happens to the amplitude?",
      "驱动频率已远高于固有频率，再继续升高，振幅怎样变化？",
    ),
    k: "down",
    reason: t("Beyond the peak the curve keeps falling: the amplitude **decreases**.", "峰的右侧曲线一直下降：振幅**减小**。"),
  },
];

const resonanceKP: KnowledgePointDef = {
  id: "resonance-and-the-q-factor",
  title: t("Resonance and the Q factor", "共振与品质因数"),
  explanation: t(
    `A damped oscillator driven by a force $F_0\\cos\\omega t$ settles into oscillating at the **driving** frequency. Its amplitude depends on how near that is to its natural frequency $f_0$: it peaks there, at **resonance**.

The **quality factor** $Q = \\dfrac{m\\omega_0}{b}$ measures how lightly damped it is. A high $Q$ gives a tall, narrow peak, about $f_0/Q$ wide; a low $Q$ gives a low, broad one. The steady amplitude is proportional to $F_0$.

> **Watch out.** Damping changes the height and width of the peak, not, for light damping, where it lies: that is set by $k$ and $m$.`,
    `受驱动力 $F_0\\cos\\omega t$ 作用的阻尼振子，最终以**驱动力**的频率振动。振幅取决于驱动频率与固有频率 $f_0$ 的接近程度：在 $f_0$ 处达到峰值，即**共振**。

**品质因数** $Q = \\dfrac{m\\omega_0}{b}$ 衡量阻尼有多小。$Q$ 大，峰高而窄，宽约 $f_0/Q$；$Q$ 小，峰低而宽。稳定振幅与 $F_0$ 成正比。

> **注意。** 阻尼改变峰的高度和宽度，但（小阻尼时）不改变峰的位置：峰的位置由 $k$ 和 $m$ 决定。`,
  ),
  generate: (rng): Problem => ({
    ...classify(rng, resonanceCategories, resonanceCases, t("Compare with the two curves in the graph. ✓", "与图中两条曲线对照。✓")),
    figure: resonanceFigure,
  }),
};

/** dampedAndDrivenOscillations is the topic of the exponential decay of damped oscillations and the resonance of driven ones. */
export const dampedAndDrivenOscillations: TopicDef = {
  id: "damped-and-driven-oscillations",
  title: t("Damped and Driven Oscillations", "阻尼振动与受迫振动"),
  summary: t(
    "Find how the amplitude A₀e^(−bt/2m) of a damped oscillator decays, find b from a graph, and tell how damping, mass, stiffness and the drive change a resonance curve.",
    "求阻尼振子振幅 A₀e^(−bt/2m) 的衰减，由图像求 b，并判断阻尼、质量、劲度和驱动力如何改变共振曲线。",
  ),
  strand: "mechanics",
  prerequisites: ["damping-and-resonance", "shm-from-the-differential-equation"],
  encompasses: [{ topic: "damping-and-resonance", weight: 0.2 }],
  intro: t(
    `A real swing slows down unless someone pushes it. Add a drag force proportional to the speed to the equation of motion, and its solution is still an oscillation, but one whose amplitude shrinks exponentially.

Push the swing in time with its natural frequency and the amplitude grows until the energy put in each cycle equals the energy lost: resonance. The damping decides how high and how sharp the response is.

In this lesson we work out damped oscillations and the resonance of driven ones.`,
    `秋千没人推就会慢慢停下。在运动方程中加上与速度成正比的阻力，解仍然是振动，但振幅按指数减小。

按秋千的固有频率推它，振幅会增大，直到每个周期输入的能量等于损失的能量：这就是共振。阻尼决定响应有多大、有多尖锐。

这节课分析阻尼振动和受迫振动的共振。`,
  ),
  knowledgePoints: [decayKP, dampGraphKP, resonanceKP],
};

// Gravitation with calculus

const GRAV = 6.67e-11;

interface Body {
  readonly name: Text;
  readonly M: number;
  readonly R: number;
  readonly gs: number;
}

const earth: Body = { name: t("the Earth", "地球"), M: 5.97e24, R: 6.37e6, gs: 9.8 };
const moon: Body = { name: t("the Moon", "月球"), M: 7.35e22, R: 1.74e6, gs: 1.62 };
const mars: Body = { name: t("Mars", "火星"), M: 6.42e23, R: 3.39e6, gs: 3.7 };
const venus: Body = { name: t("Venus", "金星"), M: 4.87e24, R: 6.05e6, gs: 8.9 };
const ceres: Body = { name: t("the dwarf planet Ceres", "矮行星谷神星"), M: 9.4e20, R: 4.7e5, gs: 0.28 };
const titan: Body = { name: t("Titan, a moon of Saturn", "土卫六"), M: 1.35e23, R: 2.57e6, gs: 1.35 };

const insideCases: readonly { b: Body; f: number }[] = [
  { b: earth, f: 0.5 },
  { b: earth, f: 2 },
  { b: mars, f: 0.25 },
  { b: moon, f: 3 },
  { b: earth, f: 0.75 },
  { b: venus, f: 1.5 },
  { b: mars, f: 2.5 },
  { b: moon, f: 0.4 },
  { b: earth, f: 4 },
  { b: venus, f: 0.2 },
  { b: titan, f: 0.6 },
  { b: titan, f: 1.25 },
];

const fieldGraph = (b: Body, f: number): string => {
  const top = Math.ceil(b.gs * 1.2);
  const step = top > 8 ? 2 : top > 3 ? 1 : 0.5;
  const pts: [number, number][] = [];
  for (let i = 0; i <= 200; i++) {
    const r = (4.4 * i) / 200;
    pts.push([r, r <= 1 ? b.gs * r : b.gs / (r * r)]);
  }
  const gAt = f <= 1 ? b.gs * f : b.gs / (f * f);
  return graph({ xMax: 4.5, xStep: 0.5, yMin: 0, yMax: top, yStep: step, xName: "r/R", yName: "g/(m·s⁻²)", xLabelEvery: 2 }, [
    { kind: "line", points: pts, accent: true },
    { kind: "point", at: [1, b.gs], label: `${b.gs}`, dir: "ne" },
    { kind: "point", at: [f, gAt], label: "P", dir: "ne" },
  ]);
};

const insideKP = quantityKP(
  "field-inside-a-uniform-sphere",
  t("The field inside and outside a uniform sphere", "均匀球体内外的引力场"),
  t(
    `Adding up the pulls of all the pieces of a spherical shell, by integration, gives Newton's **shell theorem**:

- outside a uniform shell, its pull is as if all its mass were at the centre;
- inside it, the pulls cancel exactly, and the field is zero.

For a uniform sphere of radius $R$ and surface field $g_s$, at a distance $r$ from the centre only the mass inside $r$ pulls, a fraction $(r/R)^3$ of the whole. So

$$g = g_s\\frac{r}{R}\\ \\ (r \\le R), \\qquad g = g_s\\frac{R^2}{r^2}\\ \\ (r \\ge R).$$

The field rises in a straight line from zero at the centre to $g_s$ at the surface, then falls as $1/r^2$.

> **Watch out.** Inside, the field falls towards the centre, not rises: the inverse square law of the whole mass holds only outside.`,
    `用积分把球壳各部分的引力相加，得到牛顿的**球壳定理**：

- 在均匀球壳外，它的引力如同全部质量集中在球心；
- 在球壳内，各部分的引力恰好抵消，场强为零。

对半径为 $R$、表面场强为 $g_s$ 的均匀球体，在离球心 $r$ 处只有 $r$ 以内的质量产生引力，占总质量的 $(r/R)^3$。所以

$$g = g_s\\frac{r}{R}\\ \\ (r \\le R)，\\qquad g = g_s\\frac{R^2}{r^2}\\ \\ (r \\ge R)。$$

场强从球心的零沿直线增大到表面的 $g_s$，再按 $1/r^2$ 减小。

> **注意。** 在球体内部，越靠近球心场强越小，而不是越大：整个质量的平方反比规律只在外部成立。`,
  ),
  insideCases,
  ({ b, f }) => {
    const gv = f <= 1 ? b.gs * f : b.gs / (f * f);
    const inside = f <= 1;
    return {
      prompt: t(
        `Treat ${b.name.en} as a uniform sphere of radius $R$, with $g_s = ${b.gs}\\ \\mathrm{m/s^2}$ at its surface. The graph shows its field strength against the distance $r$ from its centre. Find the field strength at point P, where $r = ${f}R$.`,
        `把${b.name["zh-CN"]}看作半径为 $R$ 的均匀球体，表面 $g_s = ${b.gs}\\ \\mathrm{m/s^2}$。图像表示它的场强随离球心距离 $r$ 的变化。求 P 点（$r = ${f}R$）处的场强。`,
      ),
      answer: gv,
      unit: "m/s^2",
      mistakes: inside
        ? [
            miss(b.gs / (f * f), "Inside, only the mass within r pulls: g = g_s r/R.", "在内部只有 r 以内的质量起作用：g = g_s r/R。"),
            miss(
              b.gs * f ** 3,
              "The mass inside is (r/R)³ of the whole, but it is also nearer: g = g_s r/R.",
              "内部质量占 (r/R)³，但距离也更近：g = g_s r/R。",
            ),
          ]
        : [
            miss(b.gs * f, "Outside, the field falls as 1/r².", "在外部，场强按 1/r² 减小。"),
            miss(b.gs / f, "The field falls as the square of the distance.", "场强与距离的平方成反比。"),
          ],
      reason: inside
        ? t(
            `P is inside, so $g = g_s\\dfrac{r}{R} = ${b.gs} \\times ${f} = ${qv(gv, "m/s^2")}$.`,
            `P 在内部，所以 $g = g_s\\dfrac{r}{R} = ${b.gs} \\times ${f} = ${qv(gv, "m/s^2")}$。`,
          )
        : t(
            `P is outside, so $g = g_s\\dfrac{R^2}{r^2} = \\dfrac{${b.gs}}{${f}^2} = ${qv(gv, "m/s^2")}$.`,
            `P 在外部，所以 $g = g_s\\dfrac{R^2}{r^2} = \\dfrac{${b.gs}}{${f}^2} = ${qv(gv, "m/s^2")}$。`,
          ),
      check: t(
        `It is less than the surface value $${b.gs}\\ \\mathrm{m/s^2}$, the peak of the graph. ✓`,
        `它小于表面值 $${b.gs}\\ \\mathrm{m/s^2}$，即图像的最高点。✓`,
      ),
      figure: fig(
        fieldGraph(b, f),
        `Field strength against r/R for a uniform sphere: a straight line from 0 to ${b.gs} at r = R, then falling as 1/r²; point P at r = ${f}R.`,
        `均匀球体的场强随 r/R 的变化：从 0 沿直线增大到 r = R 处的 ${b.gs}，然后按 1/r² 减小；P 点在 r = ${f}R 处。`,
      ),
    };
  },
);

const escapeCases: readonly Body[] = [earth, moon, mars, venus, ceres, titan];
const escapeAsk: readonly { b: Body; by: "M" | "g" }[] = escapeCases.flatMap((b) => [
  { b, by: "M" as const },
  { b, by: "g" as const },
]);

const escapeKP = quantityKP(
  "escape-speed",
  t("Escape speed", "逃逸速度"),
  t(
    `The work needed to take a mass $m$ from a distance $R$ to far away is an integral of the inverse square force:

$$W = \\int_R^{\\infty}\\frac{GMm}{r^2}\\,dr = \\frac{GMm}{R},$$

so the potential energy is $U = -\\dfrac{GMm}{r}$, zero far away. A body thrown up with kinetic energy at least $GMm/R$ never comes back:

$$v_{\\text{esc}} = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2g_sR},$$

using $g_s = GM/R^2$. The escape speed does not depend on the mass of the body or the direction it is thrown.

> **Watch out.** $\\sqrt{GM/R}$ is the speed of a low circular orbit; escape needs $\\sqrt2$ times as much.`,
    `把质量 $m$ 从距离 $R$ 处移到无穷远所需的功是平方反比力的积分：

$$W = \\int_R^{\\infty}\\frac{GMm}{r^2}\\,dr = \\frac{GMm}{R}，$$

所以势能为 $U = -\\dfrac{GMm}{r}$，无穷远处为零。以至少 $GMm/R$ 的动能抛出的物体再也不会回来：

$$v_{\\text{逃}} = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2g_sR}，$$

其中用了 $g_s = GM/R^2$。逃逸速度与物体的质量和抛出方向都无关。

> **注意。** $\\sqrt{GM/R}$ 是近地圆轨道的速度；逃逸需要它的 $\\sqrt2$ 倍。`,
  ),
  escapeAsk,
  ({ b, by }) => {
    const v = Math.sqrt((2 * GRAV * b.M) / b.R);
    const vg = Math.sqrt(2 * b.gs * b.R);
    const ans = by === "M" ? v : vg;
    return {
      prompt:
        by === "M"
          ? t(
              `${b.name.en.charAt(0).toUpperCase()}${b.name.en.slice(1)} has a mass of $${show(num(b.M), 3)}\\ \\mathrm{kg}$ and a radius of $${show(num(b.R), 3)}\\ \\mathrm{m}$. Find the escape speed from its surface, in km/s. Take $G = 6.67 \\times 10^{-11}\\ \\mathrm{N \\cdot m^2/kg^2}$.`,
              `${b.name["zh-CN"]}的质量为 $${show(num(b.M), 3)}\\ \\mathrm{kg}$，半径为 $${show(num(b.R), 3)}\\ \\mathrm{m}$。求从它表面出发的逃逸速度（单位 km/s）。取 $G = 6.67 \\times 10^{-11}\\ \\mathrm{N \\cdot m^2/kg^2}$。`,
            )
          : t(
              `At the surface of ${b.name.en}, of radius $${show(num(b.R), 3)}\\ \\mathrm{m}$, the field strength is $${b.gs}\\ \\mathrm{m/s^2}$. Find the escape speed from its surface, in km/s.`,
              `${b.name["zh-CN"]}的半径为 $${show(num(b.R), 3)}\\ \\mathrm{m}$，表面场强为 $${b.gs}\\ \\mathrm{m/s^2}$。求从它表面出发的逃逸速度（单位 km/s）。`,
            ),
      answer: ans / 1000,
      unit: "km/s",
      mistakes: [
        miss(
          ans / Math.SQRT2 / 1000,
          "That is the speed of a low circular orbit; escape needs √2 times it.",
          "这是近地圆轨道的速度；逃逸需要它的 √2 倍。",
        ),
        miss((ans * ans) / 1000, "Take the square root.", "要开平方。"),
      ],
      reason:
        by === "M"
          ? t(
              `$v_{\\text{esc}} = \\sqrt{\\dfrac{2GM}{R}} = \\sqrt{\\dfrac{2 \\times 6.67 \\times 10^{-11} \\times ${show(num(b.M), 3)}}{${show(num(b.R), 3)}}} = ${qv(v, "m/s")} = ${qv(v / 1000, "km/s")}$.`,
              `$v_{\\text{逃}} = \\sqrt{\\dfrac{2GM}{R}} = \\sqrt{\\dfrac{2 \\times 6.67 \\times 10^{-11} \\times ${show(num(b.M), 3)}}{${show(num(b.R), 3)}}} = ${qv(v, "m/s")} = ${qv(v / 1000, "km/s")}$。`,
            )
          : t(
              `$v_{\\text{esc}} = \\sqrt{2g_sR} = \\sqrt{2 \\times ${b.gs} \\times ${show(num(b.R), 3)}} = ${qv(vg, "m/s")} = ${qv(vg / 1000, "km/s")}$.`,
              `$v_{\\text{逃}} = \\sqrt{2g_sR} = \\sqrt{2 \\times ${b.gs} \\times ${show(num(b.R), 3)}} = ${qv(vg, "m/s")} = ${qv(vg / 1000, "km/s")}$。`,
            ),
      check: t(
        `$\\tfrac12 v^2 = ${sh((ans * ans) / 2)}\\ \\mathrm{J/kg}$ equals $GM/R = g_sR$ per kilogram. ✓`,
        `$\\tfrac12 v^2 = ${sh((ans * ans) / 2)}\\ \\mathrm{J/kg}$，等于每千克的 $GM/R = g_sR$。✓`,
      ),
    };
  },
);

const ME = 5.97e24;
const RE = 6.37e6;

const orbitCases: readonly { m: number; h1: number; h2?: number }[] = [
  { m: 1000, h1: 400 },
  { m: 500, h1: 300, h2: 800 },
  { m: 2000, h1: 35800 },
  { m: 1500, h1: 200, h2: 35800 },
  { m: 800, h1: 1000 },
  { m: 4000, h1: 500, h2: 2000 },
  { m: 300, h1: 20200 },
  { m: 1200, h1: 600, h2: 1200 },
  { m: 6000, h1: 250 },
  { m: 100, h1: 400, h2: 20200 },
  { m: 2500, h1: 3000 },
  { m: 900, h1: 1500, h2: 6000 },
];

const orbitKP = quantityKP(
  "energy-of-an-orbit",
  t("The energy of an orbit", "轨道的能量"),
  t(
    `A satellite of mass $m$ in a circular orbit of radius $r$ has $\\dfrac{mv^2}{r} = \\dfrac{GMm}{r^2}$, so its kinetic energy is $\\dfrac{GMm}{2r}$, half the size of its potential energy $-\\dfrac{GMm}{r}$. Its total energy is

$$E = -\\frac{GMm}{2r}.$$

A higher orbit has a **less negative**, so larger, total energy. The energy needed to move from radius $r_1$ to $r_2$ is

$$\\Delta E = \\frac{GMm}{2}\\left(\\frac{1}{r_1} - \\frac{1}{r_2}\\right).$$

> **Watch out.** $r$ is measured from the centre of the planet: add its radius to the height. And the total energy is half the potential energy, not all of it.`,
    `质量为 $m$、在半径为 $r$ 的圆轨道上运动的卫星满足 $\\dfrac{mv^2}{r} = \\dfrac{GMm}{r^2}$，所以动能为 $\\dfrac{GMm}{2r}$，是势能 $-\\dfrac{GMm}{r}$ 大小的一半。总能量为

$$E = -\\frac{GMm}{2r}。$$

轨道越高，总能量**越不负**，即越大。从半径 $r_1$ 变到 $r_2$ 所需的能量为

$$\\Delta E = \\frac{GMm}{2}\\left(\\frac{1}{r_1} - \\frac{1}{r_2}\\right)。$$

> **注意。** $r$ 从行星中心量起：高度要加上行星半径。总能量是势能的一半，而不是全部。`,
  ),
  orbitCases,
  ({ m, h1, h2 }) => {
    const r1 = RE + h1 * 1000;
    const data = t(
      `Take the Earth's mass as $5.97 \\times 10^{24}\\ \\mathrm{kg}$, its radius as $6370\\ \\mathrm{km}$ and $G = 6.67 \\times 10^{-11}\\ \\mathrm{N \\cdot m^2/kg^2}$.`,
      `地球质量取 $5.97 \\times 10^{24}\\ \\mathrm{kg}$，半径取 $6370\\ \\mathrm{km}$，$G = 6.67 \\times 10^{-11}\\ \\mathrm{N \\cdot m^2/kg^2}$。`,
    );
    const GMm = GRAV * ME * m;
    if (h2 === undefined) {
      const E = -GMm / (2 * r1);
      return {
        prompt: withT(
          t(
            `A satellite of mass $${m}\\ \\mathrm{kg}$ is in a circular orbit $${h1}\\ \\mathrm{km}$ above the Earth's surface. Find its total mechanical energy, taking the potential energy as zero far away.`,
            `质量为 $${m}\\ \\mathrm{kg}$ 的卫星在离地面 $${h1}\\ \\mathrm{km}$ 的圆轨道上运动。取无穷远处势能为零，求它的总机械能。`,
          ),
          data,
        ),
        answer: E,
        unit: "J",
        mistakes: [
          miss(-GMm / r1, "That is the potential energy alone; add the kinetic energy GMm/2r.", "这只是势能；还要加上动能 GMm/2r。"),
          miss(GMm / (2 * r1), "A bound orbit has a negative total energy.", "束缚轨道的总能量为负。"),
          miss(-GMm / (2 * h1 * 1000), "r is from the Earth's centre: add the radius.", "r 从地心量起：要加上地球半径。"),
        ],
        reason: t(
          `$r = 6370 + ${h1} = ${sh(r1 / 1000, 5)}\\ \\mathrm{km}$, so $E = -\\dfrac{GMm}{2r} = -\\dfrac{6.67 \\times 10^{-11} \\times 5.97 \\times 10^{24} \\times ${m}}{2 \\times ${show(num(r1), 4)}} = ${qv(E, "J")}$.`,
          `$r = 6370 + ${h1} = ${sh(r1 / 1000, 5)}\\ \\mathrm{km}$，所以 $E = -\\dfrac{GMm}{2r} = -\\dfrac{6.67 \\times 10^{-11} \\times 5.97 \\times 10^{24} \\times ${m}}{2 \\times ${show(num(r1), 4)}} = ${qv(E, "J")}$。`,
        ),
        check: t(
          `The kinetic energy is $${qv(-E, "J")}$ and the potential energy $${qv(2 * E, "J")}$; they add up to $E$. ✓`,
          `动能为 $${qv(-E, "J")}$，势能为 $${qv(2 * E, "J")}$，两者之和为 $E$。✓`,
        ),
      };
    }
    const r2 = RE + h2 * 1000;
    const dE = (GMm / 2) * (1 / r1 - 1 / r2);
    return {
      prompt: withT(
        t(
          `A satellite of mass $${m}\\ \\mathrm{kg}$ is moved from a circular orbit $${h1}\\ \\mathrm{km}$ above the Earth's surface to one $${h2}\\ \\mathrm{km}$ above it. How much energy must its engines supply?`,
          `把质量为 $${m}\\ \\mathrm{kg}$ 的卫星从离地面 $${h1}\\ \\mathrm{km}$ 的圆轨道移到离地面 $${h2}\\ \\mathrm{km}$ 的圆轨道。发动机需要提供多少能量？`,
        ),
        data,
      ),
      answer: dE,
      unit: "J",
      mistakes: [
        miss(
          2 * dE,
          "That is the change of potential energy; the kinetic energy falls by half of it.",
          "这是势能的变化；动能减少了其中的一半。",
        ),
        miss(m * 9.8 * (h2 - h1) * 1000, "g is not constant over such heights.", "在这样的高度范围内 g 不是常量。"),
      ],
      reason: t(
        `$r_1 = ${show(num(r1), 4)}\\ \\mathrm{m}$, $r_2 = ${show(num(r2), 4)}\\ \\mathrm{m}$, so $\\Delta E = \\dfrac{GMm}{2}\\left(\\dfrac{1}{r_1} - \\dfrac{1}{r_2}\\right) = ${qv(dE, "J")}$.`,
        `$r_1 = ${show(num(r1), 4)}\\ \\mathrm{m}$，$r_2 = ${show(num(r2), 4)}\\ \\mathrm{m}$，所以 $\\Delta E = \\dfrac{GMm}{2}\\left(\\dfrac{1}{r_1} - \\dfrac{1}{r_2}\\right) = ${qv(dE, "J")}$。`,
      ),
      check: t(
        `It is positive: the higher orbit has more energy, though the satellite moves more slowly there. ✓`,
        `结果为正：高轨道的能量更大，尽管卫星在那里运动得更慢。✓`,
      ),
    };
  },
);

/** gravitationWithCalculus is the topic of the shell theorem, escape speed and the energy of orbits, found by integrating the inverse square law. */
export const gravitationWithCalculus: TopicDef = {
  id: "gravitation-with-calculus",
  title: t("Gravitation with Calculus", "用微积分研究引力"),
  summary: t(
    "Use the shell theorem for the field inside and outside a uniform sphere, find escape speeds from U = −GMm/r, and find the energy E = −GMm/2r of a circular orbit and the energy to change orbits.",
    "用球壳定理求均匀球体内外的场强，由 U = −GMm/r 求逃逸速度，并求圆轨道的能量 E = −GMm/2r 和变轨所需的能量。",
  ),
  strand: "mechanics",
  prerequisites: ["cosmic-velocities", "potential-energy-and-force"],
  encompasses: [{ topic: "cosmic-velocities", weight: 0.2 }],
  intro: t(
    `Newton's law of gravitation is written for point masses, yet we apply it to the Earth as if all its mass sat at its centre. Newton proved this was right by adding up, in effect integrating, the pulls of all the pieces of a sphere.

Integration also gives the work against gravity over large distances, where $mgh$ fails: the potential energy is $-GMm/r$. From it come the speed needed to escape a planet and the energy of a satellite in orbit.

In this lesson we apply calculus to gravitation.`,
    `万有引力定律是对质点写出的，但我们把地球当作质量全部集中在中心来用。牛顿把球体各部分的引力加起来，实际上就是积分，证明了这样做是对的。

积分还给出大距离上克服引力做的功，此时 $mgh$ 不再适用：势能为 $-GMm/r$。由此得到逃离行星所需的速度和轨道上卫星的能量。

这节课用微积分研究引力。`,
  ),
  knowledgePoints: [insideKP, escapeKP, orbitKP],
};

// Static equilibrium of extended bodies

const ladderCases: readonly { L: number; m: number; angle: number; M: number; d: number; ask: "f" | "mu" }[] = [
  { L: 5, m: 12, angle: 60, M: 0, d: 0, ask: "f" },
  { L: 4, m: 10, angle: 65, M: 70, d: 3, ask: "f" },
  { L: 6, m: 15, angle: 70, M: 80, d: 4, ask: "mu" },
  { L: 3, m: 8, angle: 55, M: 0, d: 0, ask: "mu" },
  { L: 5, m: 20, angle: 75, M: 60, d: 5, ask: "f" },
  { L: 8, m: 25, angle: 68, M: 75, d: 6, ask: "mu" },
  { L: 4.5, m: 9, angle: 62, M: 50, d: 2, ask: "f" },
  { L: 7, m: 18, angle: 72, M: 90, d: 7, ask: "mu" },
  { L: 3.5, m: 6, angle: 58, M: 45, d: 3, ask: "f" },
  { L: 10, m: 30, angle: 74, M: 85, d: 8, ask: "mu" },
  { L: 6, m: 14, angle: 66, M: 0, d: 0, ask: "f" },
];

const ladderKP = quantityKP(
  "ladder-against-a-smooth-wall",
  t("A ladder against a smooth wall", "靠在光滑墙上的梯子"),
  t(
    `A body at rest has **no net force and no net torque**, about any point. For a ladder of length $L$ leaning on a smooth wall at an angle $\\theta$ to the ground:

- the wall pushes horizontally, $N_w$ (a smooth wall gives no friction);
- the ground pushes up, $N_g$, and friction $f$ holds the foot from sliding out.

Forces: $N_g = $ the total weight, and $f = N_w$. Taking torques **about the foot** removes $N_g$ and $f$: the weights turn the ladder towards the ground and $N_w$ turns it back,

$$N_w L\\sin\\theta = \\left(mg\\tfrac{L}{2} + Mg\\,d\\right)\\cos\\theta,$$

with a person of weight $Mg$ a distance $d$ up the ladder. The ladder stays only if $f \\le \\mu N_g$.

> **Watch out.** The lever arm of a vertical weight is its horizontal distance from the foot, $d\\cos\\theta$; that of the horizontal wall force is the height, $L\\sin\\theta$.`,
    `静止的物体**合力为零，对任意一点的合力矩也为零**。对长为 $L$、与地面成 $\\theta$ 角靠在光滑墙上的梯子：

- 墙施加水平的支持力 $N_w$（光滑墙没有摩擦力）；
- 地面施加竖直向上的支持力 $N_g$，摩擦力 $f$ 阻止梯脚向外滑。

由力的平衡：$N_g$ 等于总重力，$f = N_w$。**对梯脚**取力矩可以消去 $N_g$ 和 $f$：重力使梯子倒向地面，$N_w$ 使它转回，

$$N_w L\\sin\\theta = \\left(mg\\tfrac{L}{2} + Mg\\,d\\right)\\cos\\theta，$$

其中重力为 $Mg$ 的人站在沿梯子 $d$ 处。只有 $f \\le \\mu N_g$ 时梯子才不滑动。

> **注意。** 竖直重力的力臂是它到梯脚的水平距离 $d\\cos\\theta$；水平墙力的力臂是高度 $L\\sin\\theta$。`,
  ),
  ladderCases,
  ({ L, m, angle, M, d, ask }) => {
    const c = Math.cos(rad(angle));
    const s = Math.sin(rad(angle));
    const f = ((m * g * (L / 2) + M * g * d) * c) / (L * s);
    const Ng = (m + M) * g;
    const mu = f / Ng;
    const who =
      M > 0
        ? t(
            `A person of $${M}\\ \\mathrm{kg}$ stands $${d}\\ \\mathrm{m}$ up the ladder.`,
            `一个 $${M}\\ \\mathrm{kg}$ 的人站在沿梯子 $${d}\\ \\mathrm{m}$ 处。`,
          )
        : t("No one is on it.", "梯子上没有人。");
    const setup = t(
      `A uniform ladder $${L}\\ \\mathrm{m}$ long, of mass $${m}\\ \\mathrm{kg}$, leans against a smooth wall at $${angle}^{\\circ}$ to the ground. ${who.en}`,
      `长 $${L}\\ \\mathrm{m}$、质量 $${m}\\ \\mathrm{kg}$ 的均匀梯子与地面成 $${angle}^{\\circ}$ 靠在光滑墙上。${who["zh-CN"]}`,
    );
    const torque = t(
      `About the foot: $N_w \\times ${L}\\sin ${angle}^{\\circ} = (${m} \\times 9.8 \\times ${sh(L / 2)}${M > 0 ? ` + ${M} \\times 9.8 \\times ${d}` : ""})\\cos ${angle}^{\\circ}$, so $N_w = ${qv(f, "N")}$, and the friction $f = N_w$.`,
      `对梯脚：$N_w \\times ${L}\\sin ${angle}^{\\circ} = (${m} \\times 9.8 \\times ${sh(L / 2)}${M > 0 ? ` + ${M} \\times 9.8 \\times ${d}` : ""})\\cos ${angle}^{\\circ}$，所以 $N_w = ${qv(f, "N")}$，摩擦力 $f = N_w$。`,
    );
    const swapped = ((m * g * (L / 2) + M * g * d) * s) / (L * c);
    if (ask === "f")
      return {
        prompt: withT(withT(setup, t("Find the friction force the ground exerts on its foot.", "求地面对梯脚的摩擦力。")), takeG),
        answer: f,
        unit: "N",
        mistakes: [
          miss(
            swapped,
            "The weight's arm is horizontal (cos θ), the wall force's is vertical (sin θ).",
            "重力的力臂是水平距离（cos θ），墙力的力臂是高度（sin θ）。",
          ),
          ...(M > 0 ? [miss((m * g * (L / 2) * c) / (L * s), "Count the person's torque too.", "还要算人的力矩。")] : []),
        ],
        reason: torque,
        check: t(
          `Torques about the top, with $N_g = ${qv(Ng, "N")}$, balance as well. ✓`,
          `以梯顶为轴、$N_g = ${qv(Ng, "N")}$ 时力矩同样平衡。✓`,
        ),
      };
    return {
      prompt: withT(
        withT(
          setup,
          t(
            "What is the least coefficient of friction between the foot and the ground for the ladder not to slip?",
            "要使梯子不滑动，梯脚与地面间的动摩擦因数至少为多少？",
          ),
        ),
        takeG,
      ),
      answer: mu,
      unit: "",
      mistakes: [
        miss(
          swapped / Ng,
          "The weight's arm is horizontal (cos θ), the wall force's is vertical (sin θ).",
          "重力的力臂是水平距离（cos θ），墙力的力臂是高度（sin θ）。",
        ),
        ...(M > 0
          ? [miss(f / (m * g), "The ground holds up the person as well: N_g = (m + M)g.", "地面也支撑着人：N_g = (m + M)g。")]
          : []),
      ],
      reason: t(
        `${torque.en} The ground pushes up with $N_g = ${qv(Ng, "N")}$, so $\\mu \\ge \\dfrac{f}{N_g} = ${sh(mu)}$.`,
        `${torque["zh-CN"]}地面支持力 $N_g = ${qv(Ng, "N")}$，所以 $\\mu \\ge \\dfrac{f}{N_g} = ${sh(mu)}$。`,
      ),
      check: t(
        `${M > 0 ? "A person higher up would need more friction" : "A steeper ladder would need less friction"}, as $\\cos\\theta/\\sin\\theta$ shows. ✓`,
        `${M > 0 ? "人站得越高需要的摩擦越大" : "梯子越陡需要的摩擦越小"}，由 $\\cos\\theta/\\sin\\theta$ 可见。✓`,
      ),
    };
  },
);

const hingeCases: readonly { L: number; m: number; M: number; x: number; angle: number; ask: "T" | "H" | "V" }[] = [
  { L: 2, m: 10, M: 20, x: 2, angle: 30, ask: "T" },
  { L: 3, m: 15, M: 40, x: 2, angle: 37, ask: "H" },
  { L: 1.5, m: 8, M: 12, x: 1.5, angle: 45, ask: "V" },
  { L: 2.5, m: 20, M: 30, x: 2.5, angle: 40, ask: "T" },
  { L: 4, m: 25, M: 50, x: 3, angle: 30, ask: "V" },
  { L: 2, m: 6, M: 25, x: 1.6, angle: 53, ask: "H" },
  { L: 1.2, m: 5, M: 10, x: 1.2, angle: 60, ask: "T" },
  { L: 3, m: 18, M: 0, x: 0, angle: 35, ask: "H" },
  { L: 2.2, m: 12, M: 35, x: 2.2, angle: 25, ask: "V" },
  { L: 5, m: 40, M: 60, x: 4, angle: 30, ask: "T" },
  { L: 1.8, m: 9, M: 15, x: 1, angle: 50, ask: "H" },
  { L: 3.6, m: 22, M: 18, x: 3.6, angle: 42, ask: "V" },
];

const hingeKP = quantityKP(
  "beam-hinged-to-a-wall",
  t("A beam hinged to a wall", "铰接在墙上的横梁"),
  t(
    `A horizontal uniform beam of length $L$ is hinged to a wall at one end and held up by a cable from its far end to the wall, at an angle $\\theta$ above the beam. A load hangs a distance $x$ from the wall.

Take torques **about the hinge**: its unknown force then has no torque, and only the vertical part of the tension, $T\\sin\\theta$, turns the beam up:

$$T\\sin\\theta\\,L = mg\\tfrac{L}{2} + Mg\\,x.$$

Then the forces give the hinge's pushes: horizontally $H = T\\cos\\theta$, away from the wall; vertically $V = (m + M)g - T\\sin\\theta$.

> **Watch out.** The cable's torque is $TL\\sin\\theta$, not $TL$. And the hinge pushes up as well as out, unless the cable carries all the weight.`,
    `长为 $L$ 的水平均匀横梁一端铰接在墙上，另一端用缆绳拉向墙面，缆绳与横梁成 $\\theta$ 角。重物挂在离墙 $x$ 处。

**对铰链**取力矩：铰链的未知力没有力矩，只有拉力的竖直分量 $T\\sin\\theta$ 使横梁向上转：

$$T\\sin\\theta\\,L = mg\\tfrac{L}{2} + Mg\\,x。$$

再由力的平衡求铰链的力：水平分量 $H = T\\cos\\theta$，背离墙面；竖直分量 $V = (m + M)g - T\\sin\\theta$。

> **注意。** 缆绳的力矩是 $TL\\sin\\theta$，不是 $TL$。除非缆绳承担了全部重力，铰链对横梁既有水平推力，也有竖直力。`,
  ),
  hingeCases,
  ({ L, m, M, x, angle, ask }) => {
    const s = Math.sin(rad(angle));
    const c = Math.cos(rad(angle));
    const T = (m * g * (L / 2) + M * g * x) / (L * s);
    const H = T * c;
    const V = (m + M) * g - T * s;
    const load =
      M > 0
        ? t(
            `A load of $${M}\\ \\mathrm{kg}$ hangs $${x}\\ \\mathrm{m}$ from the wall.`,
            `离墙 $${x}\\ \\mathrm{m}$ 处挂着 $${M}\\ \\mathrm{kg}$ 的重物。`,
          )
        : t("Nothing hangs from it.", "横梁上没有挂重物。");
    const asked = {
      T: t("the tension in the cable", "缆绳的拉力"),
      H: t("the horizontal force of the hinge on the beam", "铰链对横梁的水平作用力"),
      V: t("the vertical force of the hinge on the beam", "铰链对横梁的竖直作用力"),
    }[ask];
    const tension = t(
      `About the hinge: $T\\sin ${angle}^{\\circ} \\times ${L} = ${m} \\times 9.8 \\times ${sh(L / 2)}${M > 0 ? ` + ${M} \\times 9.8 \\times ${x}` : ""}$, so $T = ${qv(T, "N")}$.`,
      `对铰链：$T\\sin ${angle}^{\\circ} \\times ${L} = ${m} \\times 9.8 \\times ${sh(L / 2)}${M > 0 ? ` + ${M} \\times 9.8 \\times ${x}` : ""}$，所以 $T = ${qv(T, "N")}$。`,
    );
    const answer = { T, H, V }[ask];
    const reason =
      ask === "T"
        ? tension
        : ask === "H"
          ? t(
              `${tension.en} Horizontally, $H = T\\cos ${angle}^{\\circ} = ${qv(H, "N")}$.`,
              `${tension["zh-CN"]}水平方向 $H = T\\cos ${angle}^{\\circ} = ${qv(H, "N")}$。`,
            )
          : t(
              `${tension.en} Vertically, $V = (m + M)g - T\\sin ${angle}^{\\circ} = ${sh((m + M) * g)} - ${sh(T * s)} = ${qv(V, "N")}$.`,
              `${tension["zh-CN"]}竖直方向 $V = (m + M)g - T\\sin ${angle}^{\\circ} = ${sh((m + M) * g)} - ${sh(T * s)} = ${qv(V, "N")}$。`,
            );
    const noSin = (m * g * (L / 2) + M * g * x) / L;
    return {
      prompt: withT(
        t(
          `A uniform horizontal beam $${L}\\ \\mathrm{m}$ long, of mass $${m}\\ \\mathrm{kg}$, is hinged to a wall at one end. A cable from its far end to the wall makes $${angle}^{\\circ}$ with the beam. ${load.en} Find ${asked.en}.`,
          `长 $${L}\\ \\mathrm{m}$、质量 $${m}\\ \\mathrm{kg}$ 的水平均匀横梁一端铰接在墙上，从另一端拉到墙上的缆绳与横梁成 $${angle}^{\\circ}$。${load["zh-CN"]}求${asked["zh-CN"]}。`,
        ),
        takeG,
      ),
      answer,
      unit: "N",
      mistakes:
        ask === "T"
          ? [
              miss(noSin, "Only the part T sin θ at right angles to the beam has a torque.", "只有垂直于横梁的分量 T sin θ 有力矩。"),
              miss(((m + M) * g) / s, "Take torques: the hinge carries part of the weight.", "要列力矩方程：铰链承担了一部分重力。"),
            ]
          : ask === "H"
            ? [
                miss(T * s, "The horizontal part of the tension is T cos θ.", "拉力的水平分量是 T cos θ。"),
                miss(T, "Only the horizontal part of T is balanced by H.", "H 只平衡 T 的水平分量。"),
              ]
            : [
                miss(0, "The cable carries only part of the weight.", "缆绳只承担了一部分重力。"),
                miss((m + M) * g, "Take away the part the cable holds up, T sin θ.", "要减去缆绳承担的 T sin θ。"),
              ],
      reason,
      check: t(
        `Torques about the far end: $V \\times ${L} = ${m} \\times 9.8 \\times ${sh(L / 2)}${M > 0 && x !== L ? ` + ${M} \\times 9.8 \\times ${sh(L - x)}` : ""}$ gives $V = ${qv(V, "N")}$ too. ✓`,
        `对远端取力矩：$V \\times ${L} = ${m} \\times 9.8 \\times ${sh(L / 2)}${M > 0 && x !== L ? ` + ${M} \\times 9.8 \\times ${sh(L - x)}` : ""}$，同样得 $V = ${qv(V, "N")}$。✓`,
      ),
    };
  },
);

const plankCases: readonly { L: number; W: number; a: number; b: number; P: number; x: number; ask: "A" | "B" }[] = [
  { L: 6, W: 200, a: 1, b: 5, P: 600, x: 2, ask: "B" },
  { L: 5, W: 150, a: 0, b: 4, P: 500, x: 3, ask: "A" },
  { L: 8, W: 300, a: 1, b: 6, P: 700, x: 7, ask: "B" },
  { L: 4, W: 100, a: 0.5, b: 3.5, P: 400, x: 1, ask: "A" },
  { L: 6, W: 240, a: 0, b: 4, P: 650, x: 5, ask: "A" },
  { L: 10, W: 500, a: 2, b: 8, P: 800, x: 3, ask: "B" },
  { L: 5, W: 180, a: 1, b: 4, P: 550, x: 4.5, ask: "B" },
  { L: 7, W: 210, a: 0.5, b: 6.5, P: 720, x: 6, ask: "A" },
  { L: 4, W: 120, a: 0, b: 3, P: 450, x: 3.5, ask: "B" },
  { L: 9, W: 360, a: 1.5, b: 7.5, P: 600, x: 2, ask: "A" },
  { L: 6, W: 150, a: 1, b: 4, P: 750, x: 5, ask: "B" },
];

const plankKP = quantityKP(
  "plank-on-two-supports",
  t("A plank on two supports", "架在两个支点上的木板"),
  t(
    `A plank rests on two supports A and B, with a person standing on it. Each support pushes up. To find one of the forces, take torques **about the other support**, which removes it:

$$F_B\\,(b - a) = W\\left(\\tfrac{L}{2} - a\\right) + P\\,(x - a),$$

with distances measured from the left end. Then $F_A + F_B = W + P$ gives the other. A weight beyond a support, on the overhanging end, has a torque the other way and can tip the plank once $F_A$ or $F_B$ falls to zero.

> **Watch out.** Measure each lever arm from the support you take torques about, not from the end of the plank, and give it a sign: a weight on the far side of that support turns the other way.`,
    `木板架在两个支点 A、B 上，上面站着一个人。每个支点都向上推木板。要求其中一个力，**对另一个支点**取力矩，就能消去那个支点的力：

$$F_B\\,(b - a) = W\\left(\\tfrac{L}{2} - a\\right) + P\\,(x - a)，$$

距离都从左端量起。再由 $F_A + F_B = W + P$ 求另一个力。站在支点外侧悬伸部分上的人，力矩方向相反；当 $F_A$ 或 $F_B$ 减到零时木板就会翻倒。

> **注意。** 力臂要从取力矩的支点量起，而不是从木板端点量起，并注意正负：在该支点另一侧的重力转向相反。`,
  ),
  plankCases,
  ({ L, W, a, b, P, x, ask }) => {
    const FB = (W * (L / 2 - a) + P * (x - a)) / (b - a);
    const FA = W + P - FB;
    const spans = [
      ...(a > 0 ? [{ from: 0, to: a, label: `${a} m` }] : []),
      { from: a, to: b, label: `${sh(b - a)} m` },
      { from: 0, to: x, label: `${x} m` },
    ];
    const svg = beam({
      length: L,
      pivot: a,
      loads: [
        { at: x, label: `${P} N`, kind: "down" },
        { at: b, label: "B", kind: "up", accent: ask === "B" },
      ],
      spans,
      centre: `${W} N`,
    }).replace(
      "</svg>",
      `<text x="${Math.round(40 + (a / L) * 300 - 25)}" y="114" text-anchor="end" stroke="none" fill="currentColor">A</text></svg>`,
    );
    const answer = ask === "A" ? FA : FB;
    return {
      prompt: t(
        `A uniform plank $${L}\\ \\mathrm{m}$ long, weighing $${W}\\ \\mathrm{N}$, rests on a support A ${a === 0 ? "at its left end" : `$${a}\\ \\mathrm{m}$ from its left end`} and a support B $${b}\\ \\mathrm{m}$ from its left end. A person weighing $${P}\\ \\mathrm{N}$ stands $${x}\\ \\mathrm{m}$ from the left end. Find the upward force of support ${ask} on the plank.`,
        `长 $${L}\\ \\mathrm{m}$、重 $${W}\\ \\mathrm{N}$ 的均匀木板架在支点 A（${a === 0 ? "在左端" : `离左端 $${a}\\ \\mathrm{m}$`}）和支点 B（离左端 $${b}\\ \\mathrm{m}$）上。重 $${P}\\ \\mathrm{N}$ 的人站在离左端 $${x}\\ \\mathrm{m}$ 处。求支点 ${ask} 对木板向上的力。`,
      ),
      answer,
      unit: "N",
      mistakes: [
        miss(
          ask === "A" ? FB : FA,
          `That is the force of support ${ask === "A" ? "B" : "A"}.`,
          `这是支点 ${ask === "A" ? "B" : "A"} 的力。`,
        ),
        miss(
          (W + P) / 2,
          "The supports share the weight equally only if it is centred between them.",
          "只有重心在两支点正中时两支点才平分重力。",
        ),
        miss(
          ask === "B" ? (W * (L / 2) + P * x) / b : W + P - (W * (L / 2) + P * x) / b,
          "Measure the lever arms from support A, not from the end.",
          "力臂要从支点 A 量起，而不是从端点。",
        ),
      ],
      reason: t(
        `About A: $F_B \\times ${sh(b - a)} = ${W} \\times ${sh(L / 2 - a)} + ${P} \\times ${par(Number((x - a).toFixed(4)))}$, so $F_B = ${qv(FB, "N")}$.${ask === "A" ? ` Then $F_A = ${W} + ${P} - ${sh(FB, 4)} = ${qv(FA, "N")}$.` : ""}`,
        `对 A 取力矩：$F_B \\times ${sh(b - a)} = ${W} \\times ${sh(L / 2 - a)} + ${P} \\times ${par(Number((x - a).toFixed(4)))}$，所以 $F_B = ${qv(FB, "N")}$。${ask === "A" ? `于是 $F_A = ${W} + ${P} - ${sh(FB, 4)} = ${qv(FA, "N")}$。` : ""}`,
      ),
      check: t(
        `$F_A + F_B = ${sh(FA, 4)} + ${sh(FB, 4)} = ${W + P}\\ \\mathrm{N}$, the total weight, and both are positive, so the plank does not tip. ✓`,
        `$F_A + F_B = ${sh(FA, 4)} + ${sh(FB, 4)} = ${W + P}\\ \\mathrm{N}$，等于总重力，且两者都为正，木板不会翻倒。✓`,
      ),
      figure: fig(
        svg,
        `A plank ${L} m long on a support A and pushed up at B, with its weight ${W} N at its centre and a person's weight ${P} N at ${x} m from the left end.`,
        `长 ${L} m 的木板架在支点 A 上，B 处受向上的力；木板重 ${W} N 作用在中点，人重 ${P} N 作用在离左端 ${x} m 处。`,
      ),
    };
  },
);

/** staticEquilibriumOfExtendedBodies is the topic of bodies held at rest by several forces: ladders, hinged beams and planks on supports. */
export const staticEquilibriumOfExtendedBodies: TopicDef = {
  id: "static-equilibrium-of-extended-bodies",
  title: t("Static Equilibrium of Extended Bodies", "刚体的静力平衡"),
  summary: t(
    "Balance both forces and torques on extended bodies: the friction a ladder needs against a smooth wall, the tension and hinge forces on a beam held by a cable, and the forces of two supports under a plank.",
    "对刚体同时列力和力矩的平衡方程：靠在光滑墙上的梯子所需的摩擦力，缆绳拉住的横梁的拉力和铰链力，以及两个支点对木板的支持力。",
  ),
  strand: "mechanics",
  prerequisites: ["rotational-equilibrium", "friction", "composition-and-resolution-of-forces"],
  encompasses: [{ topic: "rotational-equilibrium", weight: 0.2 }],
  intro: t(
    `A ladder, a shelf bracket and a bridge all stay put because two conditions hold at once: the forces on them add to zero, and so do the torques about any point.

The second condition is the powerful one. Choose the point to take torques about where an unknown force acts, and that force drops out of the equation. One well-chosen point can give an answer in a single line.

In this lesson we balance forces and torques on extended bodies.`,
    `梯子、搁板支架和桥梁都能保持静止，是因为同时满足两个条件：作用在它们上面的力的合力为零，对任意一点的力矩之和也为零。

第二个条件更有用。把取力矩的点选在未知力的作用点上，这个力就从方程中消失了。选好一个点，往往一行就能求出答案。

这节课对刚体同时列力和力矩的平衡方程。`,
  ),
  knowledgePoints: [ladderKP, hingeKP, plankKP],
};

// Energy and power of a wave on a string

const wavePowerCases: readonly { mu: number; T: number; f: number; A: number }[] = [
  { mu: 5, T: 80, f: 60, A: 6 },
  { mu: 2, T: 50, f: 100, A: 3 },
  { mu: 10, T: 200, f: 40, A: 10 },
  { mu: 1, T: 25, f: 120, A: 2 },
  { mu: 8, T: 128, f: 50, A: 5 },
  { mu: 4, T: 100, f: 80, A: 4 },
  { mu: 20, T: 500, f: 30, A: 12 },
  { mu: 0.5, T: 18, f: 200, A: 1.5 },
  { mu: 3, T: 75, f: 90, A: 8 },
  { mu: 12, T: 300, f: 25, A: 15 },
  { mu: 6, T: 150, f: 70, A: 2.5 },
];

const powerExplanation = t(
  `Each piece of a string carrying a sinusoidal wave moves in simple harmonic motion, with energy per unit length $\\tfrac12\\mu\\omega^2A^2$, where $\\mu$ is the mass per unit length. The wave carries this energy along at its speed $v = \\sqrt{T/\\mu}$, so the **power** it carries is

$$P = \\tfrac12\\mu\\omega^2A^2v, \\qquad \\omega = 2\\pi f.$$

The power grows as the **square** of the amplitude and the square of the frequency.

> **Watch out.** Put $\\mu$ in kg/m and $A$ in metres: 5 g/m is 0.005 kg/m, 4 mm is 0.004 m. And $\\omega = 2\\pi f$, not $f$.`,
  `传播正弦波的绳子上每一小段都做简谐运动，单位长度的能量为 $\\tfrac12\\mu\\omega^2A^2$，$\\mu$ 是单位长度的质量。波以速度 $v = \\sqrt{T/\\mu}$ 把能量向前输送，所以它输送的**功率**为

$$P = \\tfrac12\\mu\\omega^2A^2v，\\qquad \\omega = 2\\pi f。$$

功率与振幅的**平方**、频率的平方成正比。

> **注意。** $\\mu$ 要用 kg/m，$A$ 要用米：5 g/m 是 0.005 kg/m，4 mm 是 0.004 m。$\\omega = 2\\pi f$，不是 $f$。`,
);

const wavePowerKP = quantityKP(
  "power-of-a-wave-on-a-string",
  t("The power carried by a wave on a string", "绳波输送的功率"),
  powerExplanation,
  wavePowerCases,
  ({ mu, T, f, A }) => {
    const m = mu / 1000;
    const a = A / 1000;
    const v = Math.sqrt(T / m);
    const w = 2 * Math.PI * f;
    const P = 0.5 * m * w * w * a * a * v;
    return {
      prompt: t(
        `A string of $${mu}\\ \\mathrm{g/m}$ is under a tension of $${T}\\ \\mathrm{N}$. A sinusoidal wave of frequency $${f}\\ \\mathrm{Hz}$ and amplitude $${A}\\ \\mathrm{mm}$ travels along it. What power does the wave carry?`,
        `线密度为 $${mu}\\ \\mathrm{g/m}$ 的绳子受到 $${T}\\ \\mathrm{N}$ 的拉力，频率为 $${f}\\ \\mathrm{Hz}$、振幅为 $${A}\\ \\mathrm{mm}$ 的正弦波沿它传播。这列波输送的功率是多少？`,
      ),
      answer: P,
      unit: "W",
      mistakes: [
        miss(P * 2, "P = ½μω²A²v: keep the ½.", "P = ½μω²A²v：不要漏掉 ½。"),
        miss(P / (4 * Math.PI * Math.PI), "ω = 2πf, not f.", "ω = 2πf，不是 f。"),
        miss(P / a, "Square the amplitude.", "振幅要平方。"),
      ],
      reason: t(
        `$v = \\sqrt{T/\\mu} = \\sqrt{${T}/${sh(m)}} = ${sh(v)}\\ \\mathrm{m/s}$ and $\\omega = 2\\pi \\times ${f} = ${sh(w)}\\ \\mathrm{rad/s}$, so $P = \\tfrac12 \\times ${sh(m)} \\times ${sh(w)}^2 \\times ${sh(a)}^2 \\times ${sh(v)} = ${qv(P, "W")}$.`,
        `$v = \\sqrt{T/\\mu} = \\sqrt{${T}/${sh(m)}} = ${sh(v)}\\ \\mathrm{m/s}$，$\\omega = 2\\pi \\times ${f} = ${sh(w)}\\ \\mathrm{rad/s}$，所以 $P = \\tfrac12 \\times ${sh(m)} \\times ${sh(w)}^2 \\times ${sh(a)}^2 \\times ${sh(v)} = ${qv(P, "W")}$。`,
      ),
      check: t(
        `The units: $\\mathrm{kg/m} \\times \\mathrm{s^{-2}} \\times \\mathrm{m^2} \\times \\mathrm{m/s} = \\mathrm{J/s} = \\mathrm{W}$. ✓`,
        `单位：$\\mathrm{kg/m} \\times \\mathrm{s^{-2}} \\times \\mathrm{m^2} \\times \\mathrm{m/s} = \\mathrm{J/s} = \\mathrm{W}$。✓`,
      ),
    };
  },
);

const amplitudeCases: readonly { mu: number; T: number; f: number; P: number }[] = [
  { mu: 5, T: 80, f: 60, P: 2 },
  { mu: 2, T: 50, f: 100, P: 1 },
  { mu: 10, T: 250, f: 40, P: 5 },
  { mu: 1, T: 36, f: 150, P: 0.5 },
  { mu: 8, T: 200, f: 50, P: 3 },
  { mu: 4, T: 100, f: 80, P: 10 },
  { mu: 20, T: 320, f: 25, P: 8 },
  { mu: 0.8, T: 20, f: 220, P: 0.4 },
  { mu: 3, T: 120, f: 90, P: 6 },
  { mu: 15, T: 135, f: 30, P: 1.5 },
  { mu: 6, T: 96, f: 70, P: 4 },
];

const amplitudeKP = quantityKP(
  "amplitude-for-a-wave-power",
  t("The amplitude for a given power", "由功率求振幅"),
  powerExplanation,
  amplitudeCases,
  ({ mu, T, f, P }) => {
    const m = mu / 1000;
    const v = Math.sqrt(T / m);
    const w = 2 * Math.PI * f;
    const a = Math.sqrt((2 * P) / (m * w * w * v));
    return {
      prompt: t(
        `A string of $${mu}\\ \\mathrm{g/m}$ under a tension of $${T}\\ \\mathrm{N}$ is shaken at $${f}\\ \\mathrm{Hz}$, sending $${P}\\ \\mathrm{W}$ along it. What is the amplitude of the wave, in millimetres?`,
        `线密度为 $${mu}\\ \\mathrm{g/m}$、拉力为 $${T}\\ \\mathrm{N}$ 的绳子以 $${f}\\ \\mathrm{Hz}$ 抖动，沿绳输送 $${P}\\ \\mathrm{W}$ 的功率。波的振幅是多少毫米？`,
      ),
      answer: a * 1000,
      unit: "mm",
      mistakes: [
        miss(((2 * P) / (m * w * w * v)) * 1000, "Take the square root of A².", "要对 A² 开平方。"),
        miss(Math.sqrt(P / (m * w * w * v)) * 1000, "P = ½μω²A²v: A² = 2P/(μω²v).", "P = ½μω²A²v：A² = 2P/(μω²v)。"),
      ],
      reason: t(
        `$v = \\sqrt{T/\\mu} = ${sh(v)}\\ \\mathrm{m/s}$, $\\omega = ${sh(w)}\\ \\mathrm{rad/s}$, so $A = \\sqrt{\\dfrac{2P}{\\mu\\omega^2 v}} = \\sqrt{\\dfrac{2 \\times ${P}}{${sh(m)} \\times ${sh(w)}^2 \\times ${sh(v)}}} = ${qv(a, "m")} = ${qv(a * 1000, "mm")}$.`,
        `$v = \\sqrt{T/\\mu} = ${sh(v)}\\ \\mathrm{m/s}$，$\\omega = ${sh(w)}\\ \\mathrm{rad/s}$，所以 $A = \\sqrt{\\dfrac{2P}{\\mu\\omega^2 v}} = \\sqrt{\\dfrac{2 \\times ${P}}{${sh(m)} \\times ${sh(w)}^2 \\times ${sh(v)}}} = ${qv(a, "m")} = ${qv(a * 1000, "mm")}$。`,
      ),
      check: t(
        `$\\tfrac12\\mu\\omega^2A^2v = ${sh(0.5 * m * w * w * a * a * v)}\\ \\mathrm{W}$, the power given. ✓`,
        `$\\tfrac12\\mu\\omega^2A^2v = ${sh(0.5 * m * w * w * a * a * v)}\\ \\mathrm{W}$，等于已知功率。✓`,
      ),
    };
  },
);

const scaleCases: readonly { A: number; f: number; T: number }[] = [
  { A: 2, f: 1, T: 1 },
  { A: 1, f: 3, T: 1 },
  { A: 1, f: 1, T: 4 },
  { A: 2, f: 2, T: 1 },
  { A: 0.5, f: 1, T: 1 },
  { A: 1, f: 0.5, T: 4 },
  { A: 3, f: 1, T: 9 },
  { A: 2, f: 1, T: 0.25 },
  { A: 1, f: 2, T: 16 },
  { A: 1.5, f: 1, T: 1 },
  { A: 0.5, f: 2, T: 1 },
  { A: 1, f: 1.5, T: 0.36 },
];

const changeText = (A: number, f: number, T: number): Text => {
  const parts: Text[] = [];
  const by = (x: number, en: string, zh: string): Text =>
    x === 2
      ? t(`the ${en} is doubled`, `${zh}加倍`)
      : x === 0.5
        ? t(`the ${en} is halved`, `${zh}减半`)
        : t(`the ${en} is multiplied by ${x}`, `${zh}变为原来的 ${x} 倍`);
  if (A !== 1) parts.push(by(A, "amplitude", "振幅"));
  if (f !== 1) parts.push(by(f, "frequency", "频率"));
  if (T !== 1) parts.push(by(T, "tension", "拉力"));
  return t(parts.map((p) => p.en).join(" and "), parts.map((p) => p["zh-CN"]).join("，"));
};

const scaleKP = quantityKP(
  "how-wave-power-scales",
  t("How the power of a wave scales", "波的功率如何变化"),
  t(
    `Put $v = \\sqrt{T/\\mu}$ into $P = \\tfrac12\\mu\\omega^2A^2v$:

$$P = \\tfrac12\\sqrt{\\mu T}\\,\\omega^2A^2.$$

So on the same string, $P \\propto A^2f^2\\sqrt{T}$. Doubling the amplitude or the frequency makes the power **four** times as large; quadrupling the tension only doubles it.

> **Watch out.** The tension enters through the wave speed, as a square root, while amplitude and frequency enter squared.`,
    `把 $v = \\sqrt{T/\\mu}$ 代入 $P = \\tfrac12\\mu\\omega^2A^2v$：

$$P = \\tfrac12\\sqrt{\\mu T}\\,\\omega^2A^2。$$

所以在同一根绳子上 $P \\propto A^2f^2\\sqrt{T}$。振幅或频率加倍，功率变为**四**倍；拉力变为四倍，功率只加倍。

> **注意。** 拉力通过波速以平方根的形式出现，而振幅和频率以平方的形式出现。`,
  ),
  scaleCases,
  ({ A, f, T }) => {
    const k = A * A * f * f * Math.sqrt(T);
    const change = changeText(A, f, T);
    return {
      prompt: t(
        `A wave travels along a string. If ${change.en}, by what factor does the power the wave carries change?`,
        `一列波沿绳子传播。若${change["zh-CN"]}，波输送的功率变为原来的多少倍？`,
      ),
      answer: k,
      unit: "",
      mistakes: [
        miss(A * f * Math.sqrt(T), "Amplitude and frequency enter squared.", "振幅和频率以平方的形式出现。"),
        ...(T !== 1
          ? [
              miss(
                A * A * f * f * T,
                "The tension enters through v = √(T/μ): as a square root.",
                "拉力通过 v = √(T/μ) 出现：以平方根的形式。",
              ),
            ]
          : []),
        ...(T !== 1 ? [miss(A * A * f * f, "The tension changes the wave speed, and so the power.", "拉力改变波速，从而改变功率。")] : []),
      ],
      reason: t(
        `$P \\propto A^2f^2\\sqrt{T}$, so the factor is $${par(A)}^2 \\times ${par(f)}^2 \\times \\sqrt{${T}} = ${sh(k)}$.`,
        `$P \\propto A^2f^2\\sqrt{T}$，所以倍数为 $${par(A)}^2 \\times ${par(f)}^2 \\times \\sqrt{${T}} = ${sh(k)}$。`,
      ),
      check: t(
        `Each change acts on its own: ${A !== 1 ? `amplitude ×${sh(A * A)}, ` : ""}${f !== 1 ? `frequency ×${sh(f * f)}, ` : ""}${T !== 1 ? `tension ×${sh(Math.sqrt(T))}, ` : ""}multiplied together. ✓`,
        `各个变化分别起作用：${A !== 1 ? `振幅 ×${sh(A * A)}，` : ""}${f !== 1 ? `频率 ×${sh(f * f)}，` : ""}${T !== 1 ? `拉力 ×${sh(Math.sqrt(T))}，` : ""}再相乘。✓`,
      ),
    };
  },
);

/** energyAndPowerOfAWaveOnAString is the topic of the energy a sinusoidal wave carries along a string, P = ½μω²A²v. */
export const energyAndPowerOfAWaveOnAString: TopicDef = {
  id: "energy-and-power-of-a-wave-on-a-string",
  title: t("Energy and Power of a Wave on a String", "绳波的能量与功率"),
  summary: t(
    "Find the power P = ½μω²A²v a sinusoidal wave carries along a string, the amplitude for a given power, and how the power changes with amplitude, frequency and tension.",
    "求正弦波沿绳输送的功率 P = ½μω²A²v，由功率求振幅，并判断功率如何随振幅、频率和拉力变化。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["wave-speed-on-a-string", "energy-in-shm"],
  encompasses: [{ topic: "wave-speed-on-a-string", weight: 0.2 }],
  intro: t(
    `Shake one end of a long rope and the far end starts to move: energy has travelled along the rope, though no piece of rope has.

Every piece of the rope oscillates in simple harmonic motion, so it carries the energy of an oscillator, $\\tfrac12 m\\omega^2A^2$. The wave hands this energy on from piece to piece at the wave speed, and the rate at which it does so is the power of the wave.

In this lesson we find the energy and power a wave carries along a string.`,
    `抖动长绳的一端，远端也开始运动：能量沿绳传过去了，而绳子本身并没有过去。

绳上每一小段都做简谐运动，具有振子的能量 $\\tfrac12 m\\omega^2A^2$。波以波速把这些能量一段一段传下去，传递能量的快慢就是波的功率。

这节课求波沿绳子输送的能量和功率。`,
  ),
  knowledgePoints: [wavePowerKP, amplitudeKP, scaleKP],
};
