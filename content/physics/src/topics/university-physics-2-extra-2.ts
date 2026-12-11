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

/** K_E is Coulomb's constant 1/4πε₀ in N·m²/C², and EPS0 the permittivity of free space in F/m. */
const K_E = 8.988e9;
const EPS0 = 8.854e-12;
/** MU0 is the permeability of free space in T·m/A. */
const MU0 = 4 * Math.PI * 1e-7;
/** C_LIGHT is the speed of light in m/s, E_C the elementary charge in C, M_E the electron mass and M_P the proton mass in kg. */
const C_LIGHT = 2.998e8;
const E_C = 1.602e-19;
const M_E = 9.109e-31;
const M_P = 1.673e-27;

/** kTex, eps0Tex, mu0Tex and cTex state constants learners are given. */
const kTex = "$k = 8.988 \\times 10^{9}\\ \\mathrm{N \\cdot m^2/C^2}$";
const eps0Tex = "$\\varepsilon_0 = 8.854 \\times 10^{-12}\\ \\mathrm{F/m}$";
const mu0Tex = "$\\mu_0 = 4\\pi \\times 10^{-7}\\ \\mathrm{T \\cdot m/A}$";
const cTex = "$c = 2.998 \\times 10^{8}\\ \\mathrm{m/s}$";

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
const apart = (a: number, b: number): boolean => Math.abs(a - b) > 1e-3 * Math.max(Math.abs(a), Math.abs(b), 1e-30);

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

// Flux through flat and curved surfaces

const fluxIntro = t(
  `The **electric flux** through a flat surface of area $A$ in a uniform field $E$ is

$$\\Phi_E = EA\\cos\\theta$$

where $\\theta$ is the angle between the field and the **normal** to the surface. It counts the field lines crossing the surface: most when the field meets it head on, none when the field runs along it. Its unit is $\\mathrm{N \\cdot m^2/C}$.

Through a closed surface the flux is $\\frac{q_{\\text{in}}}{\\varepsilon_0}$ (Gauss's law), with ${eps0Tex}.`,
  `匀强电场 $E$ 中，穿过面积为 $A$ 的平面的**电通量**为

$$\\Phi_E = EA\\cos\\theta$$

其中 $\\theta$ 是电场与平面**法线**的夹角。它计数穿过该面的电场线：电场正对着面时最多，沿着面时为零。单位是 $\\mathrm{N \\cdot m^2/C}$。

穿过闭合曲面的电通量为 $\\frac{q_{\\text{内}}}{\\varepsilon_0}$（高斯定理），其中 ${eps0Tex}。`,
);

/** flatCases are the field in N/C, the sides of a rectangle in cm, an angle in degrees and whether it is measured from the normal or from the surface. */
const flatCases: readonly (readonly [number, number, number, number, "normal" | "surface"])[] = [
  [500, 20, 30, 30, "normal"],
  [1200, 10, 10, 60, "normal"],
  [800, 40, 25, 30, "surface"],
  [2500, 15, 20, 45, "normal"],
  [350, 50, 50, 20, "surface"],
  [4000, 8, 12, 70, "normal"],
  [900, 30, 30, 60, "surface"],
  [1500, 25, 10, 35, "normal"],
  [6000, 5, 6, 50, "surface"],
  [700, 60, 40, 15, "normal"],
  [3000, 12, 18, 25, "surface"],
  [450, 100, 50, 40, "normal"],
];

const flatKP = quantityKP(
  "flux-through-a-tilted-flat-surface",
  t("Flux through a tilted flat surface", "穿过倾斜平面的电通量"),
  both(
    fluxIntro,
    `Convert the area to square metres, then find the angle to the **normal**. If the angle is given between the field and the surface itself, the angle to the normal is $90° - $ that, so $\\cos\\theta$ becomes the sine of the given angle.

> **Watch out.** A field lying along the surface gives no flux, so check which angle you were given.`,
    `先把面积换算成平方米，再找出与**法线**的夹角。如果给出的是电场与平面本身的夹角，与法线的夹角就是 $90°$ 减去它，$\\cos\\theta$ 就变成所给角的正弦。

> **注意。** 沿着平面的电场不产生电通量，所以要看清给出的是哪个角。`,
  ),
  flatCases,
  ([e, a, b, ang, from]) => {
    const area = a * b * 1e-4;
    const cosT = from === "normal" ? Math.cos((ang * Math.PI) / 180) : Math.sin((ang * Math.PI) / 180);
    const other = from === "normal" ? Math.sin((ang * Math.PI) / 180) : Math.cos((ang * Math.PI) / 180);
    const phi = e * area * cosT;
    const where = from === "normal" ? t("the normal to the rectangle", "矩形的法线") : t("the plane of the rectangle", "矩形所在平面");
    return {
      prompt: t(
        `A uniform field of $${e}\\ \\mathrm{N/C}$ makes an angle of $${ang}°$ with ${where.en}, a rectangle $${a}\\ \\mathrm{cm}$ by $${b}\\ \\mathrm{cm}$. What is the electric flux through the rectangle?`,
        `$${e}\\ \\mathrm{N/C}$ 的匀强电场与${where["zh-CN"]}成 $${ang}°$ 角，矩形为 $${a}\\ \\mathrm{cm} \\times ${b}\\ \\mathrm{cm}$。穿过矩形的电通量是多少？`,
      ),
      answer: phi,
      unit: "N·m^2/C",
      mistakes: [
        miss(
          e * area * other,
          "Use the angle between the field and the normal; the other trigonometric function belongs to the other angle.",
          "要用电场与法线的夹角；另一个三角函数对应的是另一个角。",
        ),
        miss(
          e * area,
          "Only the component of the field along the normal carries flux through the surface.",
          "只有沿法线的电场分量才穿过该面。",
        ),
        miss(
          e * a * b * cosT,
          "Convert square centimetres to square metres: 1 cm² = 10⁻⁴ m².",
          "要把平方厘米换成平方米：1 cm² = 10⁻⁴ m²。",
        ),
      ],
      reason: t(
        `$$A = ${a} \\times ${b} \\times 10^{-4} = ${qv(area, "m^2")}, \\qquad \\Phi_E = ${e} \\times ${sh(area)} \\times ${sh(cosT)} = ${qv(phi, "N·m^2/C")}$$`,
        `$$A = ${a} \\times ${b} \\times 10^{-4} = ${qv(area, "m^2")}, \\qquad \\Phi_E = ${e} \\times ${sh(area)} \\times ${sh(cosT)} = ${qv(phi, "N·m^2/C")}$$`,
      ),
      check: t(
        `The flux is less than the head-on value $EA = ${qv(e * area, "N·m^2/C")}$. ✓`,
        `电通量小于正对时的值 $EA = ${qv(e * area, "N·m^2/C")}$。✓`,
      ),
    };
  },
);

/** Shape names an open curved surface: a hemisphere, a half-cylinder or a cone. */
type Shape = "hemisphere" | "half-cylinder" | "cone";

/** curvedCases are the shape, its radius in cm, its length or height in cm, the field in N/C and the angle of the field to the axis of the opening in degrees. */
const curvedCases: readonly (readonly [Shape, number, number, number, number])[] = [
  ["hemisphere", 10, 0, 800, 0],
  ["half-cylinder", 5, 40, 1200, 0],
  ["cone", 8, 20, 2000, 0],
  ["hemisphere", 20, 0, 500, 30],
  ["half-cylinder", 10, 25, 600, 0],
  ["cone", 15, 30, 400, 0],
  ["hemisphere", 6, 0, 3000, 60],
  ["half-cylinder", 3, 50, 5000, 0],
  ["cone", 4, 12, 9000, 0],
  ["hemisphere", 25, 0, 250, 45],
  ["half-cylinder", 8, 30, 1500, 0],
  ["cone", 12, 9, 700, 0],
];

/** shapeName names a shape in both locales. */
const shapeName = (s: Shape): Text =>
  s === "hemisphere" ? t("hemisphere", "半球面") : s === "half-cylinder" ? t("half-cylinder", "半圆柱面") : t("cone", "圆锥面");

const curvedKP = quantityKP(
  "flux-through-a-curved-open-surface",
  t("Flux through a curved open surface", "穿过弯曲开放曲面的电通量"),
  both(
    fluxIntro,
    `In a uniform field, close a curved open surface with the flat surface across its opening. The closed surface holds no charge, so its total flux is zero: every line entering through the flat face leaves through the curved one. Hence

$$\\Phi_{\\text{curved}} = \\Phi_{\\text{flat}} = EA_{\\text{opening}}\\cos\\theta$$

- hemisphere of radius $R$: opening $\\pi R^2$;
- half-cylinder of radius $R$ and length $L$, its flat side across the field: opening $2RL$;
- cone of base radius $R$, base across the field: opening $\\pi R^2$.

> **Watch out.** The curved area itself does not enter; only the area of the opening counts.`,
    `在匀强电场中，用跨过开口的平面把弯曲开放曲面封闭起来。这个闭合曲面内没有电荷，总电通量为零：从平面进入的每条电场线都从曲面穿出。所以

$$\\Phi_{\\text{曲面}} = \\Phi_{\\text{平面}} = EA_{\\text{开口}}\\cos\\theta$$

- 半径为 $R$ 的半球面：开口面积 $\\pi R^2$；
- 半径为 $R$、长为 $L$ 的半圆柱面，平的一侧垂直于电场：开口面积 $2RL$；
- 底面半径为 $R$ 的圆锥面，底面垂直于电场：开口面积 $\\pi R^2$。

> **注意。** 曲面本身的面积不起作用，只有开口的面积才算数。`,
  ),
  curvedCases,
  ([shape, r, l, e, ang]) => {
    const R = r / 100;
    const L = l / 100;
    const cosT = Math.cos((ang * Math.PI) / 180);
    const open = shape === "half-cylinder" ? 2 * R * L : Math.PI * R * R;
    const curvedArea =
      shape === "hemisphere" ? 2 * Math.PI * R * R : shape === "half-cylinder" ? Math.PI * R * L : Math.PI * R * Math.hypot(R, L);
    const phi = e * open * cosT;
    const name = shapeName(shape);
    const size =
      shape === "hemisphere"
        ? t(`radius $${r}\\ \\mathrm{cm}$`, `半径为 $${r}\\ \\mathrm{cm}$`)
        : shape === "half-cylinder"
          ? t(`radius $${r}\\ \\mathrm{cm}$ and length $${l}\\ \\mathrm{cm}$`, `半径为 $${r}\\ \\mathrm{cm}$、长为 $${l}\\ \\mathrm{cm}$`)
          : t(
              `base radius $${r}\\ \\mathrm{cm}$ and height $${l}\\ \\mathrm{cm}$`,
              `底面半径为 $${r}\\ \\mathrm{cm}$、高为 $${l}\\ \\mathrm{cm}$`,
            );
    const dir =
      ang === 0
        ? t("perpendicular to its opening", "垂直于它的开口")
        : t(`at $${ang}°$ to the normal of its opening`, `与它的开口的法线成 $${ang}°$ 角`);
    return {
      prompt: t(
        `A ${name.en} of ${size.en} sits in a uniform field of $${e}\\ \\mathrm{N/C}$ directed ${dir.en}. What is the electric flux through the curved surface?`,
        `${size["zh-CN"]}的${name["zh-CN"]}处于 $${e}\\ \\mathrm{N/C}$ 的匀强电场中，电场方向${dir["zh-CN"]}。穿过这个曲面的电通量是多少？`,
      ),
      answer: phi,
      unit: "N·m^2/C",
      mistakes: [
        miss(
          e * curvedArea * cosT,
          "The curved area does not count: as many lines cross the curved surface as cross its opening.",
          "曲面面积不算数：穿过曲面的电场线与穿过开口的一样多。",
        ),
        miss(
          0,
          "Zero is the flux through the closed surface; the open curved surface alone carries the flux of the opening.",
          "零是闭合曲面的电通量；单独的开放曲面的电通量等于开口的电通量。",
        ),
        miss(e * open, "Only the component of the field along the normal of the opening counts.", "只有沿开口法线的电场分量才算数。"),
      ],
      reason: t(
        `$$A_{\\text{opening}} = ${qv(open, "m^2")}, \\qquad \\Phi_E = ${e} \\times ${sh(open)}${ang === 0 ? "" : ` \\times \\cos ${ang}°`} = ${qv(phi, "N·m^2/C")}$$`,
        `$$A_{\\text{开口}} = ${qv(open, "m^2")}, \\qquad \\Phi_E = ${e} \\times ${sh(open)}${ang === 0 ? "" : ` \\times \\cos ${ang}°`} = ${qv(phi, "N·m^2/C")}$$`,
      ),
      check: t(
        `With the flat face the surface is closed and empty of charge: $${sh(phi)} - ${sh(phi)} = 0$. ✓`,
        `加上平面后曲面闭合且内无电荷：$${sh(phi)} - ${sh(phi)} = 0$。✓`,
      ),
    };
  },
);

/** cornerCases are a charge in nC and what is asked: a far face, all three far faces, or the whole cube. */
const cornerCases: readonly (readonly [number, "face" | "three" | "cube"])[] = [
  [12, "face"],
  [5, "three"],
  [24, "cube"],
  [8, "face"],
  [3, "cube"],
  [15, "three"],
  [40, "face"],
  [2, "three"],
  [-6, "face"],
  [10, "cube"],
  [-20, "three"],
  [1.5, "face"],
];

const cornerKP = quantityKP(
  "flux-of-a-charge-at-a-cube-corner",
  t("Flux of a charge at the corner of a cube", "立方体顶点处电荷的电通量"),
  both(
    fluxIntro,
    `Put a charge $q$ at a corner of a cube. Eight such cubes would surround it completely, so this cube catches one eighth of its flux:

$$\\Phi_{\\text{cube}} = \\frac{q}{8\\varepsilon_0}$$

The three faces that meet at the corner lie along the field lines, so they carry none of it. The three far faces share it equally, $\\frac{q}{24\\varepsilon_0}$ each.

> **Watch out.** It is not $\\frac{q}{6\\varepsilon_0}$ per face: that holds for a charge at the **centre**.`,
    `把电荷 $q$ 放在立方体的一个顶点上。八个这样的立方体才能把它完全包围，所以这个立方体只得到它八分之一的电通量：

$$\\Phi_{\\text{立方体}} = \\frac{q}{8\\varepsilon_0}$$

相交于该顶点的三个面沿着电场线，没有电通量穿过。三个远面平分电通量，每个 $\\frac{q}{24\\varepsilon_0}$。

> **注意。** 每个面不是 $\\frac{q}{6\\varepsilon_0}$：那是电荷在立方体**中心**时的结果。`,
  ),
  cornerCases,
  ([q, ask]) => {
    const total = (q * 1e-9) / EPS0;
    const share = ask === "face" ? 24 : ask === "three" ? 8 : 8;
    const phi = total / share;
    const what =
      ask === "face"
        ? t("one of the faces that do not touch the charge", "不与电荷接触的一个面")
        : ask === "three"
          ? t("the three faces that do not touch the charge together", "不与电荷接触的三个面合起来")
          : t("the whole closed surface of the cube", "立方体整个闭合表面");
    return {
      prompt: t(
        `A point charge of $${q}\\ \\mathrm{nC}$ sits at one corner of a cube. What is the electric flux through ${what.en}? (${eps0Tex}.)`,
        `一个 $${q}\\ \\mathrm{nC}$ 的点电荷位于立方体的一个顶点上。穿过${what["zh-CN"]}的电通量是多少？（${eps0Tex}。）`,
      ),
      answer: phi,
      unit: "N·m^2/C",
      mistakes: [
        miss(
          total / 6,
          "q/6ε₀ per face holds for a charge at the centre; at a corner the cube holds only an eighth of the flux.",
          "每面 q/6ε₀ 适用于中心处的电荷；在顶点时立方体只得到八分之一的电通量。",
        ),
        miss(
          total,
          "The cube does not enclose the charge; only an eighth of its flux passes through.",
          "立方体并未包围电荷；只有八分之一的电通量穿过。",
        ),
        miss(
          ask === "face" ? total / 48 : total / 16,
          "The three faces at the corner carry no flux; the three far faces share the eighth.",
          "顶点处的三个面没有电通量；三个远面平分这八分之一。",
        ),
      ],
      reason: t(
        `$$\\frac{q}{\\varepsilon_0} = \\frac{${q} \\times 10^{-9}}{8.854 \\times 10^{-12}} = ${qv(total, "N·m^2/C")}, \\qquad \\Phi_E = \\frac{${sh(total)}}{${share}} = ${qv(phi, "N·m^2/C")}$$`,
        `$$\\frac{q}{\\varepsilon_0} = \\frac{${q} \\times 10^{-9}}{8.854 \\times 10^{-12}} = ${qv(total, "N·m^2/C")}, \\qquad \\Phi_E = \\frac{${sh(total)}}{${share}} = ${qv(phi, "N·m^2/C")}$$`,
      ),
      check: t(
        `Eight cubes round the corner, three far faces each: $8 \\times 3 = 24$ faces carry all of $\\frac{q}{\\varepsilon_0}$. ✓`,
        `顶点周围八个立方体，各有三个远面：$8 \\times 3 = 24$ 个面分担全部 $\\frac{q}{\\varepsilon_0}$。✓`,
      ),
    };
  },
);

/** fluxThroughFlatAndCurvedSurfaces teaches the flux through tilted flat surfaces, curved open surfaces and the faces of a cube. */
export const fluxThroughFlatAndCurvedSurfaces: TopicDef = {
  id: "flux-through-flat-and-curved-surfaces",
  title: t("Flux through Flat and Curved Surfaces", "穿过平面与曲面的电通量"),
  summary: t(
    "Find the flux EA cos θ through a tilted flat surface, the flux through a curved open surface from the area of its opening, and the flux through the faces of a cube with a charge at a corner.",
    "求穿过倾斜平面的电通量 EA cos θ，由开口面积求穿过弯曲开放曲面的电通量，并求电荷位于顶点时穿过立方体各面的电通量。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["gausss-law"],
  encompasses: [],
  intro: t(
    `Flux measures how much field passes through a surface. For a closed surface Gauss's law fixes it; for an open one you must count what crosses.

Two ideas do most of the work: only the part of the field along the normal counts, and lines that enter a region with no charge in it must leave again. Together they turn awkward curved surfaces and odd corners into simple sums.

In this lesson you find the flux through tilted flat surfaces, curved open surfaces, and the faces of a cube with a charge at its corner.`,
    `电通量衡量穿过一个曲面的电场有多少。对闭合曲面，高斯定理确定了它；对开放曲面，就得数一数穿过的电场线。

两个想法完成大部分工作：只有沿法线的电场分量才算数；进入无电荷区域的电场线一定会再出来。它们合起来，把难算的曲面和奇特的顶点变成简单的加法。

这节课求穿过倾斜平面、弯曲开放曲面以及电荷在顶点时立方体各面的电通量。`,
  ),
  knowledgePoints: [flatKP, curvedKP, cornerKP],
};

// Fields of charged sheets and plates

const sheetIntro = t(
  `By Gauss's law a large flat sheet with charge $\\sigma$ per unit area makes a uniform field on each side,

$$E = \\frac{\\sigma}{2\\varepsilon_0}$$

pointing away from the sheet if $\\sigma > 0$ and towards it if $\\sigma < 0$, whatever the distance. Fields of several sheets add as vectors, which here means adding or subtracting along the normal. Take ${eps0Tex}.`,
  `由高斯定理，面电荷密度为 $\\sigma$ 的大平面在两侧各产生匀强电场

$$E = \\frac{\\sigma}{2\\varepsilon_0}$$

$\\sigma > 0$ 时背离平面，$\\sigma < 0$ 时指向平面，与距离无关。几个平面的电场按矢量相加，这里就是沿法线相加或相减。取 ${eps0Tex}。`,
);

/** sheetCases are the charge densities of two parallel sheets in nC/m² and the region asked: between them or outside. */
const sheetCases: readonly (readonly [number, number, "between" | "outside"])[] = [
  [5, -5, "between"],
  [8, 3, "between"],
  [6, -2, "outside"],
  [4, 4, "outside"],
  [10, -4, "between"],
  [-3, -9, "between"],
  [12, -12, "between"],
  [2, 9, "outside"],
  [-5, 2, "outside"],
  [7, 2, "outside"],
  [15, 2, "between"],
  [-8, 4, "between"],
];

const sheetKP = quantityKP(
  "field-of-two-parallel-sheets",
  t("The field of two parallel sheets", "两个平行带电平面的场"),
  both(
    sheetIntro,
    `Between two sheets their fields point in opposite directions if the charges have the same sign, and in the same direction if they are opposite:

$$E_{\\text{between}} = \\frac{|\\sigma_1 - \\sigma_2|}{2\\varepsilon_0}, \\qquad E_{\\text{outside}} = \\frac{|\\sigma_1 + \\sigma_2|}{2\\varepsilon_0}$$

Equal and opposite sheets, a parallel-plate capacitor, give $\\frac{\\sigma}{\\varepsilon_0}$ between and nothing outside.

> **Watch out.** Each sheet contributes $\\frac{\\sigma}{2\\varepsilon_0}$, not $\\frac{\\sigma}{\\varepsilon_0}$.`,
    `在两个平面之间，若电荷同号，它们的电场方向相反；若异号，方向相同：

$$E_{\\text{之间}} = \\frac{|\\sigma_1 - \\sigma_2|}{2\\varepsilon_0}, \\qquad E_{\\text{外侧}} = \\frac{|\\sigma_1 + \\sigma_2|}{2\\varepsilon_0}$$

等量异号的两个平面，即平行板电容器，在两板之间产生 $\\frac{\\sigma}{\\varepsilon_0}$，外侧为零。

> **注意。** 每个平面贡献 $\\frac{\\sigma}{2\\varepsilon_0}$，不是 $\\frac{\\sigma}{\\varepsilon_0}$。`,
  ),
  sheetCases,
  ([s1, s2, region]) => {
    const e = (Math.abs(region === "between" ? s1 - s2 : s1 + s2) * 1e-9) / (2 * EPS0);
    const wrongSign = (Math.abs(region === "between" ? s1 + s2 : s1 - s2) * 1e-9) / (2 * EPS0);
    const place = region === "between" ? t("between the sheets", "两平面之间") : t("outside the pair", "两平面外侧");
    return {
      prompt: t(
        `Two large parallel sheets carry $${s1}\\ \\mathrm{nC/m^2}$ and $${s2}\\ \\mathrm{nC/m^2}$. What is the size of the field ${place.en}? (${eps0Tex}.)`,
        `两个大的平行平面分别带有 $${s1}\\ \\mathrm{nC/m^2}$ 和 $${s2}\\ \\mathrm{nC/m^2}$ 的电荷。${place["zh-CN"]}的电场大小是多少？（${eps0Tex}。）`,
      ),
      answer: e,
      unit: "N/C",
      mistakes: [
        miss(2 * e, "Each sheet makes σ/2ε₀, not σ/ε₀.", "每个平面产生 σ/2ε₀，不是 σ/ε₀。"),
        miss(
          wrongSign,
          region === "between"
            ? "Between the sheets their fields point opposite ways when the charges have the same sign: subtract the densities."
            : "Outside, both fields point the same way when the charges have the same sign: add the densities.",
          region === "between" ? "两平面之间，电荷同号时电场方向相反：面密度要相减。" : "外侧，电荷同号时两个电场方向相同：面密度要相加。",
        ),
        miss(
          (Math.abs(s1) * 1e-9) / (2 * EPS0),
          "Both sheets make a field everywhere; add the two.",
          "两个平面在各处都产生电场；要把两者相加。",
        ),
      ],
      reason: t(
        `$$E = \\frac{|${s1} ${region === "between" ? "-" : "+"} (${s2})| \\times 10^{-9}}{2 \\times 8.854 \\times 10^{-12}} = ${qv(e, "N/C")}$$`,
        `$$E = \\frac{|${s1} ${region === "between" ? "-" : "+"} (${s2})| \\times 10^{-9}}{2 \\times 8.854 \\times 10^{-12}} = ${qv(e, "N/C")}$$`,
      ),
      check: t(
        `Each sheet alone gives $${qv((Math.abs(s1) * 1e-9) / (2 * EPS0), "N/C")}$ and $${qv((Math.abs(s2) * 1e-9) / (2 * EPS0), "N/C")}$; ${region === "between" ? "between" : "outside"} they ${(region === "between") === s1 * s2 > 0 ? "oppose" : "add"}. ✓`,
        `单独一个平面分别产生 $${qv((Math.abs(s1) * 1e-9) / (2 * EPS0), "N/C")}$ 和 $${qv((Math.abs(s2) * 1e-9) / (2 * EPS0), "N/C")}$；${region === "between" ? "两平面之间" : "外侧"}它们${(region === "between") === s1 * s2 > 0 ? "相互抵消一部分" : "相加"}。✓`,
      ),
    };
  },
);

/** pullCases are the charge densities of two parallel sheets in µC/m². */
const pullCases: readonly (readonly [number, number])[] = [
  [10, -10],
  [5, 5],
  [20, -8],
  [3, -12],
  [15, 15],
  [8, -2],
  [25, -25],
  [6, 9],
  [12, -4],
  [30, 10],
  [2, -40],
  [18, -6],
];

const pullKP = quantityKP(
  "force-between-charged-sheets",
  t("The force between charged sheets", "带电平面之间的力"),
  both(
    sheetIntro,
    `A sheet is pushed only by the field of the **other** sheet; its own field points both ways and exerts no net force on it. So the force on area $A$ of sheet 1 is $\\sigma_1A \\cdot \\frac{\\sigma_2}{2\\varepsilon_0}$, a force per unit area, a pressure,

$$\\frac{F}{A} = \\frac{|\\sigma_1\\sigma_2|}{2\\varepsilon_0}$$

attractive for opposite charges and repulsive for like ones.

> **Watch out.** Do not use the total field between the sheets; it includes the sheet's own field.`,
    `一个平面只受**另一个**平面的电场作用；它自己的电场指向两侧，对自身没有净作用力。所以平面 1 上面积 $A$ 所受的力为 $\\sigma_1A \\cdot \\frac{\\sigma_2}{2\\varepsilon_0}$，单位面积的力即压强为

$$\\frac{F}{A} = \\frac{|\\sigma_1\\sigma_2|}{2\\varepsilon_0}$$

异号电荷相吸，同号电荷相斥。

> **注意。** 不要用两平面之间的总电场；它包含了平面自身的电场。`,
  ),
  pullCases,
  ([s1, s2]) => {
    const p = Math.abs(s1 * s2 * 1e-12) / (2 * EPS0);
    const total = (Math.abs(s1 - s2) * 1e-6) / (2 * EPS0);
    return {
      prompt: t(
        `Two large parallel sheets carry $${s1}\\ \\mu\\mathrm{C/m^2}$ and $${s2}\\ \\mu\\mathrm{C/m^2}$. What force per square metre does each exert on the other? (${eps0Tex}.)`,
        `两个大的平行平面分别带有 $${s1}\\ \\mu\\mathrm{C/m^2}$ 和 $${s2}\\ \\mu\\mathrm{C/m^2}$ 的电荷。每个平面对另一个平面每平方米施加多大的力？（${eps0Tex}。）`,
      ),
      answer: p,
      unit: "Pa",
      mistakes: [
        miss(2 * p, "The other sheet's field is σ/2ε₀, not σ/ε₀.", "另一个平面的电场是 σ/2ε₀，不是 σ/ε₀。"),
        miss(
          Math.abs(s1 * 1e-6) * total,
          "The total field between the sheets includes the sheet's own field, which exerts no force on it.",
          "两平面之间的总电场包含平面自身的电场，而它对自身不施力。",
        ),
        miss(
          p / 2,
          "Multiply σ₁ by the other sheet's field σ₂/2ε₀ once; there is no second factor ½.",
          "σ₁ 乘以另一个平面的电场 σ₂/2ε₀ 即可；没有第二个因子 ½。",
        ),
      ],
      reason: t(
        `$$\\frac{F}{A} = \\frac{${Math.abs(s1)} \\times 10^{-6} \\times ${Math.abs(s2)} \\times 10^{-6}}{2 \\times 8.854 \\times 10^{-12}} = ${qv(p, "Pa")}$$`,
        `$$\\frac{F}{A} = \\frac{${Math.abs(s1)} \\times 10^{-6} \\times ${Math.abs(s2)} \\times 10^{-6}}{2 \\times 8.854 \\times 10^{-12}} = ${qv(p, "Pa")}$$`,
      ),
      check: t(
        `The sheets ${s1 * s2 < 0 ? "attract" : "repel"}, and by Newton's third law each pulls on the other equally. ✓`,
        `两平面相互${s1 * s2 < 0 ? "吸引" : "排斥"}，由牛顿第三定律，彼此的作用力大小相等。✓`,
      ),
    };
  },
);

/** plateCases are the charge on an isolated conducting plate in nC and the side of the square plate in cm. */
const plateCases: readonly (readonly [number, number])[] = [
  [10, 20],
  [50, 30],
  [4, 10],
  [25, 50],
  [80, 40],
  [6, 15],
  [100, 80],
  [2, 8],
  [45, 60],
  [15, 25],
  [60, 35],
  [9, 12],
];

const plateKP = quantityKP(
  "field-beside-a-charged-conducting-plate",
  t("The field beside a charged conducting plate", "带电导体板旁的场"),
  both(
    sheetIntro,
    `A charge $Q$ put on an isolated thin conducting plate of area $A$ spreads over **both** faces, $\\frac{Q}{2A}$ on each, and the field inside the metal is zero. Just outside either face

$$E = \\frac{\\sigma_{\\text{face}}}{\\varepsilon_0} = \\frac{Q}{2\\varepsilon_0A}$$

the same as a single sheet of density $\\frac{Q}{A}$.

> **Watch out.** Next to a conductor $E = \\frac{\\sigma}{\\varepsilon_0}$ uses the charge on that face only, which is half of $Q$.`,
    `把电荷 $Q$ 放到面积为 $A$ 的孤立薄导体板上，它分布在**两个**表面上，每面 $\\frac{Q}{2A}$，金属内部电场为零。紧靠任一表面外侧

$$E = \\frac{\\sigma_{\\text{表面}}}{\\varepsilon_0} = \\frac{Q}{2\\varepsilon_0A}$$

与面密度为 $\\frac{Q}{A}$ 的单个平面相同。

> **注意。** 导体旁的 $E = \\frac{\\sigma}{\\varepsilon_0}$ 只用该表面上的电荷，也就是 $Q$ 的一半。`,
  ),
  plateCases,
  ([q, side]) => {
    const area = (side / 100) ** 2;
    const e = (q * 1e-9) / (2 * EPS0 * area);
    return {
      prompt: t(
        `An isolated thin square metal plate $${side}\\ \\mathrm{cm}$ on a side carries $${q}\\ \\mathrm{nC}$. What is the field just outside the middle of one face? (${eps0Tex}.)`,
        `一块孤立的正方形薄金属板边长 $${side}\\ \\mathrm{cm}$，带电 $${q}\\ \\mathrm{nC}$。紧靠一个表面中部外侧的电场是多少？（${eps0Tex}。）`,
      ),
      answer: e,
      unit: "N/C",
      mistakes: [
        miss(2 * e, "The charge spreads over both faces; each holds Q/2A.", "电荷分布在两个表面上；每面为 Q/2A。"),
        miss(
          e / 2,
          "Next to a conductor the field is σ/ε₀ with σ the charge on that face, Q/2A.",
          "导体旁的电场是 σ/ε₀，σ 是该表面的面密度 Q/2A。",
        ),
        miss((q * 1e-9) / (2 * EPS0 * side * side), "Convert the area to square metres.", "要把面积换成平方米。"),
      ],
      reason: t(
        `$$\\sigma_{\\text{face}} = \\frac{${q} \\times 10^{-9}}{2 \\times ${sh(area)}} = ${qv((q * 1e-9) / (2 * area), "C/m^2")}, \\qquad E = \\frac{\\sigma_{\\text{face}}}{\\varepsilon_0} = ${qv(e, "N/C")}$$`,
        `$$\\sigma_{\\text{表面}} = \\frac{${q} \\times 10^{-9}}{2 \\times ${sh(area)}} = ${qv((q * 1e-9) / (2 * area), "C/m^2")}, \\qquad E = \\frac{\\sigma_{\\text{表面}}}{\\varepsilon_0} = ${qv(e, "N/C")}$$`,
      ),
      check: t(
        `A thin sheet with all $${q}\\ \\mathrm{nC}$ spread over it gives $\\frac{Q/A}{2\\varepsilon_0}$, the same value. ✓`,
        `把全部 $${q}\\ \\mathrm{nC}$ 摊在一个薄平面上，得到 $\\frac{Q/A}{2\\varepsilon_0}$，数值相同。✓`,
      ),
    };
  },
);

/** fieldsOfChargedSheetsAndPlates teaches the fields of parallel charged sheets, the force between them and the field beside a charged conducting plate. */
export const fieldsOfChargedSheetsAndPlates: TopicDef = {
  id: "fields-of-charged-sheets-and-plates",
  title: t("Fields of Charged Sheets and Plates", "带电平面与导体板的场"),
  summary: t(
    "Superpose the fields σ/2ε₀ of parallel charged sheets between and outside them, find the force per unit area between two sheets, and find the field beside a charged conducting plate.",
    "叠加平行带电平面的电场 σ/2ε₀，求两平面之间和外侧的电场，求两平面之间单位面积的力，并求带电导体板旁的电场。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["gausss-law"],
  encompasses: [],
  intro: t(
    `A large charged sheet makes a field that does not weaken with distance. Put two such sheets side by side and their fields add in some regions and cancel in others.

That is how a parallel-plate capacitor keeps its field between its plates, why its plates pull on each other, and why charge on a metal plate splits between its two faces.

In this lesson you find the field of two sheets, the force between them, and the field beside a charged conducting plate.`,
    `大的带电平面产生的电场不随距离减弱。把两个这样的平面并排放置，它们的电场在某些区域相加，在另一些区域抵消。

这说明了平行板电容器为什么把电场留在两板之间、两板为什么相互吸引，以及金属板上的电荷为什么分到两个表面上。

这节课求两个平面的电场、它们之间的力，以及带电导体板旁的电场。`,
  ),
  knowledgePoints: [sheetKP, pullKP, plateKP],
};

// Fields of thick shells and coaxial cylinders

const shellIntro = t(
  `Gauss's law gives the field of any charge with spherical or cylindrical symmetry. Choose a Gaussian surface through the point, a sphere of radius $r$ or a cylinder of radius $r$ and length $L$, and count only the charge inside it:

$$E \\cdot 4\\pi r^2 = \\frac{q_{\\text{in}}}{\\varepsilon_0} \\qquad \\text{or} \\qquad E \\cdot 2\\pi rL = \\frac{q_{\\text{in}}}{\\varepsilon_0}$$

Charge outside the surface, however much, adds nothing to the field there. Take ${eps0Tex} and ${kTex}.`,
  `高斯定理可以求出任何球对称或柱对称电荷的电场。选一个过该点的高斯面，半径为 $r$ 的球面或半径为 $r$、长为 $L$ 的圆柱面，只计其中的电荷：

$$E \\cdot 4\\pi r^2 = \\frac{q_{\\text{内}}}{\\varepsilon_0} \\qquad \\text{或} \\qquad E \\cdot 2\\pi rL = \\frac{q_{\\text{内}}}{\\varepsilon_0}$$

曲面外的电荷不论多少，对那里的电场都没有贡献。取 ${eps0Tex}，${kTex}。`,
);

/** thickCases are a charge density in µC/m³, the inner and outer radii of a thick spherical shell in cm, and the radius of the point in cm. */
const thickCases: readonly (readonly [number, number, number, number])[] = [
  [2, 5, 10, 8],
  [1, 10, 20, 15],
  [5, 2, 6, 4],
  [0.5, 20, 40, 35],
  [3, 4, 12, 10],
  [10, 1, 3, 2.5],
  [0.8, 15, 25, 22],
  [4, 3, 9, 5],
  [1.5, 6, 18, 12],
  [6, 2, 4, 3.5],
  [2.5, 8, 16, 9],
  [0.2, 30, 60, 50],
];

const thickKP = quantityKP(
  "field-inside-a-thick-charged-shell",
  t("The field inside a thick charged shell", "厚带电球壳内的场"),
  both(
    shellIntro,
    `For a thick shell $a < r < b$ of uniform density $\\rho$, a sphere of radius $r$ in the material encloses $\\rho \\cdot \\frac{4}{3}\\pi(r^3 - a^3)$, so

$$E = \\frac{\\rho(r^3 - a^3)}{3\\varepsilon_0r^2} \\qquad (a < r < b)$$

In the hollow, $r < a$, the field is zero.

> **Watch out.** Subtract the empty cavity: the charge inside is not $\\frac{4}{3}\\pi r^3\\rho$.`,
    `对于密度均匀为 $\\rho$ 的厚球壳 $a < r < b$，材料中半径为 $r$ 的球面所包围的电荷为 $\\rho \\cdot \\frac{4}{3}\\pi(r^3 - a^3)$，所以

$$E = \\frac{\\rho(r^3 - a^3)}{3\\varepsilon_0r^2} \\qquad (a < r < b)$$

在空腔中，$r < a$，电场为零。

> **注意。** 要减去空腔：内部的电荷不是 $\\frac{4}{3}\\pi r^3\\rho$。`,
  ),
  thickCases,
  ([rho, a, b, r]) => {
    const R = r / 100;
    const A = a / 100;
    const B = b / 100;
    const e = (rho * 1e-6 * (R ** 3 - A ** 3)) / (3 * EPS0 * R * R);
    return {
      prompt: t(
        `A thick spherical shell of insulating material, inner radius $${a}\\ \\mathrm{cm}$ and outer radius $${b}\\ \\mathrm{cm}$, carries a uniform charge density of $${rho}\\ \\mu\\mathrm{C/m^3}$. What is the field $${r}\\ \\mathrm{cm}$ from the centre? (${eps0Tex}.)`,
        `一个绝缘材料厚球壳，内半径 $${a}\\ \\mathrm{cm}$，外半径 $${b}\\ \\mathrm{cm}$，均匀带电，电荷密度为 $${rho}\\ \\mu\\mathrm{C/m^3}$。距球心 $${r}\\ \\mathrm{cm}$ 处的电场是多少？（${eps0Tex}。）`,
      ),
      answer: e,
      unit: "N/C",
      mistakes: [
        miss(
          (rho * 1e-6 * R) / (3 * EPS0),
          "That is a solid ball; subtract the charge the hollow would have held.",
          "这是实心球的结果；要减去空腔本该有的电荷。",
        ),
        miss(
          (rho * 1e-6 * (B ** 3 - A ** 3)) / (3 * EPS0 * R * R),
          "Only the charge inside radius r counts, not the whole shell.",
          "只计半径 r 以内的电荷，不是整个球壳。",
        ),
        miss(
          (rho * 1e-6 * (R ** 3 - A ** 3)) / (EPS0 * R * R),
          "The volume of a sphere is (4/3)πr³; with 4πr² that leaves a factor 1/3.",
          "球的体积是 (4/3)πr³；与 4πr² 相除留下因子 1/3。",
        ),
      ],
      reason: t(
        `$$E = \\frac{${rho} \\times 10^{-6} \\times (${sh(R)}^3 - ${sh(A)}^3)}{3 \\times 8.854 \\times 10^{-12} \\times ${sh(R)}^2} = ${qv(e, "N/C")}$$`,
        `$$E = \\frac{${rho} \\times 10^{-6} \\times (${sh(R)}^3 - ${sh(A)}^3)}{3 \\times 8.854 \\times 10^{-12} \\times ${sh(R)}^2} = ${qv(e, "N/C")}$$`,
      ),
      check: t(
        `The enclosed charge $${qv(rho * 1e-6 * (4 / 3) * Math.PI * (R ** 3 - A ** 3), "C")}$ acts as a point charge at the centre: $\\frac{kq}{r^2} = ${qv((K_E * rho * 1e-6 * (4 / 3) * Math.PI * (R ** 3 - A ** 3)) / (R * R), "N/C")}$. ✓`,
        `所包围的电荷 $${qv(rho * 1e-6 * (4 / 3) * Math.PI * (R ** 3 - A ** 3), "C")}$ 相当于球心的点电荷：$\\frac{kq}{r^2} = ${qv((K_E * rho * 1e-6 * (4 / 3) * Math.PI * (R ** 3 - A ** 3)) / (R * R), "N/C")}$。✓`,
      ),
    };
  },
);

/** coaxCases are the charge per length on the axis and on a coaxial thin cylindrical shell in nC/m, the shell's radius in cm and the radius of the point in cm. */
const coaxCases: readonly (readonly [number, number, number, number])[] = [
  [5, -5, 4, 2],
  [5, -3, 4, 8],
  [3, 6, 5, 10],
  [8, -2, 3, 1.5],
  [-4, 10, 6, 12],
  [2, 2, 10, 5],
  [10, -4, 2, 6],
  [6, -9, 5, 15],
  [1.5, 3, 8, 4],
  [-7, 2, 4, 16],
  [4, -1, 3, 2],
  [12, -6, 5, 25],
];

const coaxKP = quantityKP(
  "field-of-a-line-inside-a-charged-cylinder",
  t("The field of a line inside a charged cylinder", "带电圆柱面内一条线电荷的场"),
  both(
    shellIntro,
    `A line charge $\\lambda_1$ on the axis of a thin coaxial cylindrical shell of radius $R$ carrying $\\lambda_2$ per unit length: a cylinder of radius $r$ encloses $\\lambda_1L$ if $r < R$ and $(\\lambda_1 + \\lambda_2)L$ if $r > R$, so

$$E = \\frac{\\lambda_1}{2\\pi\\varepsilon_0r} \\quad (r < R), \\qquad E = \\frac{|\\lambda_1 + \\lambda_2|}{2\\pi\\varepsilon_0r} \\quad (r > R)$$

With $\\frac{1}{2\\pi\\varepsilon_0} = 2k$ this is $\\frac{2k\\lambda}{r}$. A coaxial cable with equal and opposite charges has no field outside.

> **Watch out.** Inside the shell its own charge adds nothing.`,
    `轴线上的线电荷 $\\lambda_1$ 位于半径为 $R$、单位长度带电 $\\lambda_2$ 的同轴薄圆柱面中：半径为 $r$ 的圆柱面，$r < R$ 时包围 $\\lambda_1L$，$r > R$ 时包围 $(\\lambda_1 + \\lambda_2)L$，所以

$$E = \\frac{\\lambda_1}{2\\pi\\varepsilon_0r} \\quad (r < R), \\qquad E = \\frac{|\\lambda_1 + \\lambda_2|}{2\\pi\\varepsilon_0r} \\quad (r > R)$$

由 $\\frac{1}{2\\pi\\varepsilon_0} = 2k$，即 $\\frac{2k\\lambda}{r}$。带等量异号电荷的同轴电缆外部没有电场。

> **注意。** 在圆柱面内部，它自身的电荷没有贡献。`,
  ),
  coaxCases,
  ([l1, l2, rs, r]) => {
    const R = r / 100;
    const inside = r < rs;
    const lam = inside ? Math.abs(l1) : Math.abs(l1 + l2);
    const e = (2 * K_E * lam * 1e-9) / R;
    return {
      prompt: t(
        `A long thin wire carrying $${l1}\\ \\mathrm{nC/m}$ runs along the axis of a long thin metal tube of radius $${rs}\\ \\mathrm{cm}$ carrying $${l2}\\ \\mathrm{nC/m}$. What is the field $${r}\\ \\mathrm{cm}$ from the axis? (${kTex}.)`,
        `一根带电 $${l1}\\ \\mathrm{nC/m}$ 的长细导线沿半径为 $${rs}\\ \\mathrm{cm}$、带电 $${l2}\\ \\mathrm{nC/m}$ 的长薄金属管的轴线放置。距轴线 $${r}\\ \\mathrm{cm}$ 处的电场是多少？（${kTex}。）`,
      ),
      answer: e,
      unit: "N/C",
      mistakes: inside
        ? [
            miss(
              (2 * K_E * Math.abs(l1 + l2) * 1e-9) / R,
              "Inside the tube only the wire is enclosed; the tube's charge adds nothing there.",
              "管内只包围了导线；管上的电荷在那里没有贡献。",
            ),
            miss((K_E * Math.abs(l1) * 1e-9) / R, "The field of a line is 2kλ/r: keep the 2.", "线电荷的电场是 2kλ/r：不要丢掉 2。"),
            miss((K_E * Math.abs(l1) * 1e-9) / (R * R), "A line's field falls as 1/r, not 1/r².", "线电荷的电场按 1/r 减小，不是 1/r²。"),
          ]
        : [
            miss(
              (2 * K_E * Math.abs(l1) * 1e-9) / R,
              "Outside the tube it is enclosed too: add its charge.",
              "在管外，管也被包围了：要加上它的电荷。",
            ),
            miss(
              (2 * K_E * (Math.abs(l1) + Math.abs(l2)) * 1e-9) / R,
              "Add the charges with their signs before taking the size.",
              "先带符号把电荷相加，再取大小。",
            ),
            miss((K_E * lam * 1e-9) / R, "The field of a line is 2kλ/r: keep the 2.", "线电荷的电场是 2kλ/r：不要丢掉 2。"),
          ],
      reason: t(
        `$$\\lambda_{\\text{in}} = ${inside ? `${l1}` : `${l1} + (${l2}) = ${l1 + l2}`}\\ \\mathrm{nC/m}, \\qquad E = \\frac{2 \\times 8.988 \\times 10^{9} \\times ${lam} \\times 10^{-9}}{${sh(R)}} = ${qv(e, "N/C")}$$`,
        `$$\\lambda_{\\text{内}} = ${inside ? `${l1}` : `${l1} + (${l2}) = ${l1 + l2}`}\\ \\mathrm{nC/m}, \\qquad E = \\frac{2 \\times 8.988 \\times 10^{9} \\times ${lam} \\times 10^{-9}}{${sh(R)}} = ${qv(e, "N/C")}$$`,
      ),
      check: t(
        `The point is ${inside ? "inside" : "outside"} the tube, $${r} ${inside ? "<" : ">"} ${rs}\\ \\mathrm{cm}$. ✓`,
        `该点在管${inside ? "内" : "外"}，$${r} ${inside ? "<" : ">"} ${rs}\\ \\mathrm{cm}$。✓`,
      ),
    };
  },
);

/** tubeCases are a charge density in µC/m³, the inner and outer radii of a thick cylindrical shell in cm, and the radius of the point in cm. */
const tubeCases: readonly (readonly [number, number, number, number])[] = [
  [2, 2, 6, 4],
  [1, 5, 10, 8],
  [4, 1, 4, 3],
  [0.5, 10, 20, 15],
  [3, 3, 9, 6],
  [8, 1, 2, 1.5],
  [1.2, 4, 12, 10],
  [6, 2, 5, 2.5],
  [0.3, 20, 40, 30],
  [2.5, 6, 14, 7],
  [5, 1.5, 3, 2],
  [1.8, 8, 16, 12],
];

const tubeKP = quantityKP(
  "field-inside-a-thick-charged-tube",
  t("The field inside a thick charged tube", "厚带电圆管内的场"),
  both(
    shellIntro,
    `For a long thick tube $a < r < b$ of uniform density $\\rho$, a cylinder of radius $r$ and length $L$ encloses $\\rho\\pi(r^2 - a^2)L$, so

$$E = \\frac{\\rho(r^2 - a^2)}{2\\varepsilon_0r} \\qquad (a < r < b)$$

> **Watch out.** For a cylinder the enclosed volume grows as $r^2$ and the area as $r$; do not reuse the sphere's $r^3$ and $r^2$.`,
    `对于密度均匀为 $\\rho$ 的长厚圆管 $a < r < b$，半径为 $r$、长为 $L$ 的圆柱面包围 $\\rho\\pi(r^2 - a^2)L$，所以

$$E = \\frac{\\rho(r^2 - a^2)}{2\\varepsilon_0r} \\qquad (a < r < b)$$

> **注意。** 对圆柱，所包围的体积按 $r^2$ 增长，面积按 $r$ 增长；不要套用球的 $r^3$ 和 $r^2$。`,
  ),
  tubeCases,
  ([rho, a, b, r]) => {
    const R = r / 100;
    const A = a / 100;
    const B = b / 100;
    const e = (rho * 1e-6 * (R * R - A * A)) / (2 * EPS0 * R);
    return {
      prompt: t(
        `A long thick tube of insulating material, inner radius $${a}\\ \\mathrm{cm}$ and outer radius $${b}\\ \\mathrm{cm}$, carries a uniform charge density of $${rho}\\ \\mu\\mathrm{C/m^3}$. What is the field $${r}\\ \\mathrm{cm}$ from its axis? (${eps0Tex}.)`,
        `一根绝缘材料的长厚圆管，内半径 $${a}\\ \\mathrm{cm}$，外半径 $${b}\\ \\mathrm{cm}$，均匀带电，电荷密度为 $${rho}\\ \\mu\\mathrm{C/m^3}$。距轴线 $${r}\\ \\mathrm{cm}$ 处的电场是多少？（${eps0Tex}。）`,
      ),
      answer: e,
      unit: "N/C",
      mistakes: [
        miss(
          (rho * 1e-6 * R) / (2 * EPS0),
          "That is a solid cylinder; subtract the charge of the hollow core.",
          "这是实心圆柱的结果；要减去空心部分的电荷。",
        ),
        miss(
          (rho * 1e-6 * (B * B - A * A)) / (2 * EPS0 * R),
          "Only the charge inside radius r counts, not the whole tube.",
          "只计半径 r 以内的电荷，不是整个圆管。",
        ),
        miss(
          (rho * 1e-6 * (R ** 3 - A ** 3)) / (3 * EPS0 * R * R),
          "That is the sphere's formula; a cylinder encloses πr²L and has side area 2πrL.",
          "这是球的公式；圆柱包围 πr²L，侧面积为 2πrL。",
        ),
      ],
      reason: t(
        `$$E = \\frac{${rho} \\times 10^{-6} \\times (${sh(R)}^2 - ${sh(A)}^2)}{2 \\times 8.854 \\times 10^{-12} \\times ${sh(R)}} = ${qv(e, "N/C")}$$`,
        `$$E = \\frac{${rho} \\times 10^{-6} \\times (${sh(R)}^2 - ${sh(A)}^2)}{2 \\times 8.854 \\times 10^{-12} \\times ${sh(R)}} = ${qv(e, "N/C")}$$`,
      ),
      check: t(
        `The enclosed charge per metre $\\lambda = ${qv(rho * 1e-6 * Math.PI * (R * R - A * A), "C/m")}$ acts as a line on the axis: $\\frac{2k\\lambda}{r} = ${qv((2 * K_E * rho * 1e-6 * Math.PI * (R * R - A * A)) / R, "N/C")}$. ✓`,
        `每米所包围的电荷 $\\lambda = ${qv(rho * 1e-6 * Math.PI * (R * R - A * A), "C/m")}$ 相当于轴线上的线电荷：$\\frac{2k\\lambda}{r} = ${qv((2 * K_E * rho * 1e-6 * Math.PI * (R * R - A * A)) / R, "N/C")}$。✓`,
      ),
    };
  },
);

/** fieldsOfThickShellsAndCoaxialCylinders teaches Gauss's law for thick spherical shells, coaxial line and tube, and thick tubes. */
export const fieldsOfThickShellsAndCoaxialCylinders: TopicDef = {
  id: "fields-of-thick-shells-and-coaxial-cylinders",
  title: t("Fields of Thick Shells and Coaxial Cylinders", "厚球壳与同轴圆柱的场"),
  summary: t(
    "Use Gauss's law for the field inside a thick charged spherical shell, of a line charge inside a charged coaxial tube, and inside a thick charged tube.",
    "用高斯定理求厚带电球壳内、带电同轴圆管中线电荷以及厚带电圆管内的电场。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["gausss-law"],
  encompasses: [],
  intro: t(
    `Gauss's law is at its best when the charge is arranged in layers: shells inside shells, a wire inside a tube. Only the charge inside the Gaussian surface counts, so the field at each radius depends on how much charge lies closer to the centre.

Coaxial cables, Geiger counters and charged insulating layers are built this way.

In this lesson you find the field inside a thick charged shell, of a line inside a charged tube, and inside a thick charged tube.`,
    `电荷分层排列时，高斯定理最好用：球壳套球壳，导线套在管里。只有高斯面内的电荷才算数，所以每个半径处的电场取决于离中心更近的电荷有多少。

同轴电缆、盖革计数器和带电的绝缘层都是这样构成的。

这节课求厚带电球壳内、带电圆管中线电荷以及厚带电圆管内的电场。`,
  ),
  knowledgePoints: [thickKP, coaxKP, tubeKP],
};

// Potentials of charged spheres and shells

const sphereIntro = t(
  `Outside any spherically symmetric charge $Q$ the field is that of a point charge at the centre, so the potential, taken as zero far away, is

$$V = \\frac{kQ}{r} \\qquad (r \\ge R)$$

Inside, $V$ is found by adding $-\\int E\\,dr$ from the surface inwards. Where the field is zero, as inside a thin shell or a conductor, the potential stays at its surface value. Potentials of several charges add as numbers. Take ${kTex}.`,
  `在任何球对称电荷 $Q$ 的外部，电场与球心处的点电荷相同，所以取无穷远处为零时，电势为

$$V = \\frac{kQ}{r} \\qquad (r \\ge R)$$

在内部，从表面向内加上 $-\\int E\\,dr$ 即得 $V$。电场为零处，如薄球壳内或导体内，电势保持表面的值。几个电荷的电势按代数值相加。取 ${kTex}。`,
);

/** shellPotCases are the charge on a thin shell in nC, its radius in cm and the distance of the point from the centre in cm. */
const shellPotCases: readonly (readonly [number, number, number])[] = [
  [10, 10, 5],
  [10, 10, 30],
  [-4, 5, 2],
  [25, 20, 50],
  [6, 8, 0],
  [-15, 12, 40],
  [3, 2, 1],
  [40, 50, 160],
  [-8, 6, 3],
  [12, 4, 25],
  [5, 16, 10],
  [-20, 25, 60],
];

const shellPotKP = quantityKP(
  "potential-in-and-around-a-charged-shell",
  t("The potential in and around a charged shell", "带电球壳内外的电势"),
  both(
    sphereIntro,
    `For a thin shell of radius $R$ the field inside is zero, so the potential there equals its value on the shell:

$$V = \\frac{kQ}{R} \\quad (r < R), \\qquad V = \\frac{kQ}{r} \\quad (r > R)$$

> **Watch out.** Zero field does not mean zero potential: inside the shell $V$ is constant, not zero.`,
    `半径为 $R$ 的薄球壳内部电场为零，所以那里的电势等于球壳上的值：

$$V = \\frac{kQ}{R} \\quad (r < R), \\qquad V = \\frac{kQ}{r} \\quad (r > R)$$

> **注意。** 电场为零不等于电势为零：球壳内 $V$ 是常量，不是零。`,
  ),
  shellPotCases,
  ([q, rs, r]) => {
    const inside = r < rs;
    const v = (K_E * q * 1e-9) / ((inside ? rs : r) / 100);
    return {
      prompt: t(
        `A thin spherical shell of radius $${rs}\\ \\mathrm{cm}$ carries $${q}\\ \\mathrm{nC}$ spread evenly over it. What is the potential ${r === 0 ? "at its centre" : `$${r}\\ \\mathrm{cm}$ from its centre`}? (${kTex}.)`,
        `半径为 $${rs}\\ \\mathrm{cm}$ 的薄球壳上均匀分布着 $${q}\\ \\mathrm{nC}$ 的电荷。${r === 0 ? "球心处" : `距球心 $${r}\\ \\mathrm{cm}$ 处`}的电势是多少？（${kTex}。）`,
      ),
      answer: v,
      unit: "V",
      mistakes: inside
        ? [
            miss(
              0,
              "The field inside is zero, but the potential keeps its value on the shell, kQ/R.",
              "内部电场为零，但电势保持球壳上的值 kQ/R。",
            ),
            miss(
              r === 0 ? Number.NaN : (K_E * q * 1e-9) / (r / 100),
              "kQ/r holds only outside the shell; inside the potential is kQ/R.",
              "kQ/r 只在球壳外成立；内部电势为 kQ/R。",
            ),
            miss(
              (K_E * q * 1e-9) / (rs / 100) ** 2,
              "That is the field at the surface, kQ/R², not the potential.",
              "这是表面的电场 kQ/R²，不是电势。",
            ),
          ]
        : [
            miss(
              (K_E * q * 1e-9) / (rs / 100),
              "That is the potential on the shell; outside it falls as kQ/r.",
              "这是球壳上的电势；在外部按 kQ/r 减小。",
            ),
            miss((K_E * q * 1e-9) / (r / 100) ** 2, "That is the field, kQ/r², not the potential.", "这是电场 kQ/r²，不是电势。"),
          ],
      reason: t(
        `$$V = \\frac{8.988 \\times 10^{9} \\times ${q} \\times 10^{-9}}{${sh((inside ? rs : r) / 100)}} = ${qv(v, "V")}$$`,
        `$$V = \\frac{8.988 \\times 10^{9} \\times ${q} \\times 10^{-9}}{${sh((inside ? rs : r) / 100)}} = ${qv(v, "V")}$$`,
      ),
      check: t(
        `The point is ${inside ? `inside the shell, so $V = \\frac{kQ}{R}$` : `outside the shell, so $V = \\frac{kQ}{r}$`}, and $V$ has the sign of $Q$. ✓`,
        `该点在球壳${inside ? `内，所以 $V = \\frac{kQ}{R}$` : `外，所以 $V = \\frac{kQ}{r}$`}，且 $V$ 与 $Q$ 同号。✓`,
      ),
    };
  },
);

/** concentricCases are the charges on an inner metal sphere and an outer thin metal shell in nC, their radii in cm, and what is asked. */
const concentricCases: readonly (readonly [number, number, number, number, "inner" | "outer" | "difference"])[] = [
  [10, -6, 5, 10, "inner"],
  [10, -10, 5, 10, "difference"],
  [4, 6, 2, 8, "inner"],
  [4, 6, 2, 8, "outer"],
  [-5, 12, 3, 9, "inner"],
  [8, 0, 4, 12, "difference"],
  [2, -8, 1, 5, "outer"],
  [15, 5, 10, 20, "inner"],
  [-6, -6, 3, 6, "difference"],
  [20, -4, 6, 15, "outer"],
  [3, 9, 1.5, 4.5, "inner"],
  [7, -3, 2, 7, "difference"],
];

const concentricKP = quantityKP(
  "potentials-of-concentric-spheres",
  t("Potentials of concentric spheres", "同心球的电势"),
  both(
    sphereIntro,
    `A metal sphere of radius $a$ with charge $q_1$ sits at the centre of a thin metal shell of radius $b$ with charge $q_2$. Add the potential of each:

$$V_a = \\frac{kq_1}{a} + \\frac{kq_2}{b}, \\qquad V_b = \\frac{k(q_1 + q_2)}{b}, \\qquad V_a - V_b = kq_1\\left(\\frac{1}{a} - \\frac{1}{b}\\right)$$

At the inner sphere the outer shell still contributes, since the sphere is inside it. The difference depends only on $q_1$: this is a spherical capacitor.

> **Watch out.** The outer shell's charge raises the potential everywhere inside it by $\\frac{kq_2}{b}$.`,
    `半径为 $a$、带电 $q_1$ 的金属球位于半径为 $b$、带电 $q_2$ 的薄金属球壳的中心。把各自的电势相加：

$$V_a = \\frac{kq_1}{a} + \\frac{kq_2}{b}, \\qquad V_b = \\frac{k(q_1 + q_2)}{b}, \\qquad V_a - V_b = kq_1\\left(\\frac{1}{a} - \\frac{1}{b}\\right)$$

内球在外壳里面，所以外壳仍对内球的电势有贡献。电势差只与 $q_1$ 有关：这就是球形电容器。

> **注意。** 外壳的电荷使其内部各处的电势都升高 $\\frac{kq_2}{b}$。`,
  ),
  concentricCases,
  ([q1, q2, a, b, ask]) => {
    const A = a / 100;
    const B = b / 100;
    const va = K_E * 1e-9 * (q1 / A + q2 / B);
    const vb = (K_E * 1e-9 * (q1 + q2)) / B;
    const v = ask === "inner" ? va : ask === "outer" ? vb : va - vb;
    const what =
      ask === "inner"
        ? t("the potential of the inner sphere", "内球的电势")
        : ask === "outer"
          ? t("the potential of the outer shell", "外壳的电势")
          : t("the potential of the inner sphere minus that of the outer shell", "内球与外壳的电势差（内减外）");
    return {
      prompt: t(
        `A metal sphere of radius $${a}\\ \\mathrm{cm}$ carrying $${q1}\\ \\mathrm{nC}$ sits at the centre of a thin metal shell of radius $${b}\\ \\mathrm{cm}$ carrying $${q2}\\ \\mathrm{nC}$. What is ${what.en}, taking zero far away? (${kTex}.)`,
        `半径为 $${a}\\ \\mathrm{cm}$、带电 $${q1}\\ \\mathrm{nC}$ 的金属球位于半径为 $${b}\\ \\mathrm{cm}$、带电 $${q2}\\ \\mathrm{nC}$ 的薄金属球壳的中心。取无穷远处为零，${what["zh-CN"]}是多少？（${kTex}。）`,
      ),
      answer: v,
      unit: "V",
      mistakes:
        ask === "inner"
          ? [
              miss(
                (K_E * 1e-9 * q1) / A,
                "The shell surrounds the sphere, so its potential kq₂/b adds there too.",
                "外壳包围着内球，所以它的电势 kq₂/b 也要加上。",
              ),
              miss(
                (K_E * 1e-9 * (q1 + q2)) / A,
                "The shell's charge sits at radius b, so it contributes kq₂/b, not kq₂/a.",
                "外壳的电荷在半径 b 处，所以它贡献 kq₂/b，不是 kq₂/a。",
              ),
            ]
          : ask === "outer"
            ? [
                miss(
                  (K_E * 1e-9 * q2) / B,
                  "Outside the inner sphere its charge acts from the centre: add kq₁/b.",
                  "在内球外部，它的电荷相当于在球心：要加上 kq₁/b。",
                ),
                miss(va, "That is the inner sphere; the shell is at k(q₁ + q₂)/b.", "这是内球的电势；外壳的电势是 k(q₁ + q₂)/b。"),
              ]
            : [
                miss(va + vb, "Subtract the shell's potential from the sphere's.", "要用内球的电势减去外壳的电势。"),
                miss((K_E * 1e-9 * q1) / A, "The shell's potential kq₁/b + kq₂/b must be subtracted.", "要减去外壳的电势 kq₁/b + kq₂/b。"),
                miss(
                  K_E * 1e-9 * (q1 + q2) * (1 / A - 1 / B),
                  "The shell's own charge raises both potentials equally and cancels from the difference.",
                  "外壳自身的电荷使两者电势升高相同的量，在差中相互抵消。",
                ),
              ],
      reason: t(
        `$$V_a = 8.988 \\times 10^{9} \\times 10^{-9}\\left(\\frac{${q1}}{${sh(A)}} + \\frac{${q2}}{${sh(B)}}\\right) = ${qv(va, "V")}, \\qquad V_b = \\frac{8.988 \\times ${q1 + q2}}{${sh(B)}} = ${qv(vb, "V")}$$

${ask === "inner" ? `The inner sphere is at $${qv(va, "V")}$.` : ask === "outer" ? `The shell is at $${qv(vb, "V")}$.` : `$$V_a - V_b = ${qv(va - vb, "V")}$$`}`,
        `$$V_a = 8.988 \\times 10^{9} \\times 10^{-9}\\left(\\frac{${q1}}{${sh(A)}} + \\frac{${q2}}{${sh(B)}}\\right) = ${qv(va, "V")}, \\qquad V_b = \\frac{8.988 \\times ${q1 + q2}}{${sh(B)}} = ${qv(vb, "V")}$$

${ask === "inner" ? `内球的电势为 $${qv(va, "V")}$。` : ask === "outer" ? `外壳的电势为 $${qv(vb, "V")}$。` : `$$V_a - V_b = ${qv(va - vb, "V")}$$`}`,
      ),
      check: t(
        `$V_a - V_b = kq_1\\left(\\frac{1}{a} - \\frac{1}{b}\\right) = ${qv(K_E * 1e-9 * q1 * (1 / A - 1 / B), "V")}$, which has the sign of $q_1$. ✓`,
        `$V_a - V_b = kq_1\\left(\\frac{1}{a} - \\frac{1}{b}\\right) = ${qv(K_E * 1e-9 * q1 * (1 / A - 1 / B), "V")}$，与 $q_1$ 同号。✓`,
      ),
    };
  },
);

/** ballCases are the charge of a uniformly charged insulating ball in nC, its radius in cm and the distance of the point from the centre in cm. */
const ballCases: readonly (readonly [number, number, number])[] = [
  [10, 10, 0],
  [10, 10, 5],
  [-6, 5, 2],
  [20, 20, 12],
  [4, 5, 0],
  [-12, 15, 12],
  [8, 6, 3],
  [30, 25, 0],
  [-3, 3, 1.5],
  [15, 12, 9],
  [5, 8, 4],
  [-25, 30, 0],
];

const ballKP = quantityKP(
  "potential-inside-a-charged-ball",
  t("The potential inside a uniformly charged ball", "均匀带电球体内的电势"),
  both(
    sphereIntro,
    `Inside a ball of radius $R$ with charge $Q$ spread uniformly, $E = \\frac{kQr}{R^3}$. Starting from $\\frac{kQ}{R}$ at the surface and adding $-\\int_R^r E\\,dr = \\frac{kQ(R^2 - r^2)}{2R^3}$:

$$V = \\frac{kQ(3R^2 - r^2)}{2R^3}, \\qquad V_{\\text{centre}} = \\frac{3kQ}{2R}$$

> **Watch out.** The potential keeps rising inside the ball, because the field there is not zero.`,
    `在半径为 $R$、电荷 $Q$ 均匀分布的球体内部，$E = \\frac{kQr}{R^3}$。从表面的 $\\frac{kQ}{R}$ 出发，加上 $-\\int_R^r E\\,dr = \\frac{kQ(R^2 - r^2)}{2R^3}$：

$$V = \\frac{kQ(3R^2 - r^2)}{2R^3}, \\qquad V_{\\text{中心}} = \\frac{3kQ}{2R}$$

> **注意。** 电势在球内继续升高，因为那里的电场不为零。`,
  ),
  ballCases,
  ([q, rb, r]) => {
    const R = rb / 100;
    const x = r / 100;
    const v = (K_E * q * 1e-9 * (3 * R * R - x * x)) / (2 * R ** 3);
    return {
      prompt: t(
        `An insulating ball of radius $${rb}\\ \\mathrm{cm}$ carries $${q}\\ \\mathrm{nC}$ spread uniformly through its volume. What is the potential ${r === 0 ? "at its centre" : `$${r}\\ \\mathrm{cm}$ from its centre`}, taking zero far away? (${kTex}.)`,
        `半径为 $${rb}\\ \\mathrm{cm}$ 的绝缘球体内均匀分布着 $${q}\\ \\mathrm{nC}$ 的电荷。取无穷远处为零，${r === 0 ? "球心处" : `距球心 $${r}\\ \\mathrm{cm}$ 处`}的电势是多少？（${kTex}。）`,
      ),
      answer: v,
      unit: "V",
      mistakes: [
        miss(
          (K_E * q * 1e-9) / R,
          "kQ/R is the potential at the surface; the field inside is not zero, so the potential keeps changing.",
          "kQ/R 是表面的电势；球内电场不为零，所以电势继续变化。",
        ),
        miss(
          r === 0 ? Number.NaN : (K_E * q * 1e-9) / x,
          "Inside the ball not all the charge is closer than r; kQ/r does not hold.",
          "在球内并非所有电荷都比 r 更近；kQ/r 不成立。",
        ),
        miss(
          (K_E * q * 1e-9 * (R * R - x * x)) / (2 * R ** 3),
          "Add the surface potential kQ/R to the rise from the surface inwards.",
          "要把表面电势 kQ/R 加上从表面向内的升高量。",
        ),
      ],
      reason: t(
        `$$V = \\frac{8.988 \\times 10^{9} \\times ${q} \\times 10^{-9} \\times (3 \\times ${sh(R)}^2 - ${sh(x)}^2)}{2 \\times ${sh(R)}^3} = ${qv(v, "V")}$$`,
        `$$V = \\frac{8.988 \\times 10^{9} \\times ${q} \\times 10^{-9} \\times (3 \\times ${sh(R)}^2 - ${sh(x)}^2)}{2 \\times ${sh(R)}^3} = ${qv(v, "V")}$$`,
      ),
      check: t(
        `It lies between the surface value $${qv((K_E * q * 1e-9) / R, "V")}$ and the centre value $${qv((1.5 * K_E * q * 1e-9) / R, "V")}$. ✓`,
        `它介于表面值 $${qv((K_E * q * 1e-9) / R, "V")}$ 与中心值 $${qv((1.5 * K_E * q * 1e-9) / R, "V")}$ 之间。✓`,
      ),
    };
  },
);

/** potentialsOfChargedSpheresAndShells teaches the potentials of charged shells, concentric spheres and uniformly charged balls. */
export const potentialsOfChargedSpheresAndShells: TopicDef = {
  id: "potentials-of-charged-spheres-and-shells",
  title: t("Potentials of Charged Spheres and Shells", "带电球与球壳的电势"),
  summary: t(
    "Find the potential in and around a charged shell, of concentric spheres and shells, and inside a uniformly charged ball, 3kQ/2R at its centre.",
    "求带电球壳内外、同心球与球壳的电势，以及均匀带电球体内的电势（球心处为 3kQ/2R）。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["potential-by-integration"],
  encompasses: [],
  intro: t(
    `The potential of a sphere is easy outside: it is that of a point charge. Inside, it depends on whether the field there is zero, as in a metal shell, or grows with radius, as in a charged ball.

Concentric spheres are the model of a spherical capacitor and of the shielding a metal shell gives; the charged ball is the classical model of a nucleus.

In this lesson you find the potential in and around a shell, of concentric spheres, and inside a uniformly charged ball.`,
    `球外的电势很简单：与点电荷相同。球内的电势取决于那里的电场是零（如金属球壳）还是随半径增大（如带电球体）。

同心球是球形电容器和金属球壳屏蔽的模型；带电球体是原子核的经典模型。

这节课求球壳内外、同心球以及均匀带电球体内的电势。`,
  ),
  knowledgePoints: [shellPotKP, concentricKP, ballKP],
};

// Field components from a potential

const gradIntro = t(
  `A field points where the potential falls fastest. Each component is minus the rate of change of $V$ along that axis, holding the other coordinates fixed:

$$E_x = -\\frac{\\partial V}{\\partial x}, \\qquad E_y = -\\frac{\\partial V}{\\partial y}, \\qquad E_z = -\\frac{\\partial V}{\\partial z}$$

so that $\\vec E = -\\nabla V$ and $E = \\sqrt{E_x^2 + E_y^2 + E_z^2}$. With $V$ in volts and lengths in metres the field comes out in $\\mathrm{V/m}$.`,
  `电场指向电势下降最快的方向。每个分量等于 $V$ 沿该轴的变化率（其余坐标保持不变）的相反数：

$$E_x = -\\frac{\\partial V}{\\partial x}, \\qquad E_y = -\\frac{\\partial V}{\\partial y}, \\qquad E_z = -\\frac{\\partial V}{\\partial z}$$

所以 $\\vec E = -\\nabla V$，$E = \\sqrt{E_x^2 + E_y^2 + E_z^2}$。$V$ 用伏特、长度用米时，电场的单位是 $\\mathrm{V/m}$。`,
);

/** GradCase is V = a·x² + b·x·y + c·z² in volts with coordinates in metres, a point, and the component asked. */
interface GradCase {
  readonly a: number;
  readonly b: number;
  readonly c: number;
  readonly x: number;
  readonly y: number;
  readonly z: number;
  readonly comp: "x" | "y" | "z";
}

/** gradCases are potentials V = a·x² + b·x·y + c·z², points, and components. */
const gradCases: readonly GradCase[] = [
  { a: 3, b: 2, c: -1, x: 1, y: 2, z: 1, comp: "x" },
  { a: 5, b: -4, c: 2, x: 2, y: 1, z: 3, comp: "y" },
  { a: -2, b: 6, c: 4, x: 1, y: -1, z: 2, comp: "z" },
  { a: 10, b: 5, c: -3, x: -1, y: 2, z: 1, comp: "x" },
  { a: 4, b: 8, c: 1, x: 0.5, y: 1, z: -2, comp: "y" },
  { a: -6, b: 3, c: -5, x: 2, y: 3, z: 0.5, comp: "z" },
  { a: 2, b: -7, c: 3, x: 3, y: 1, z: 1, comp: "x" },
  { a: 8, b: 1, c: 6, x: -2, y: 4, z: 1, comp: "y" },
  { a: 1, b: 9, c: -2, x: 1, y: 1, z: -3, comp: "z" },
  { a: -5, b: -2, c: 7, x: 2, y: -3, z: 1, comp: "x" },
  { a: 12, b: 4, c: -8, x: 0.5, y: 0.5, z: 0.5, comp: "y" },
  { a: 7, b: -3, c: 10, x: 1, y: 2, z: -1, comp: "z" },
];

/** gradField is the field (Ex, Ey, Ez) in V/m of V = a·x² + b·x·y + c·z² at a point. */
const gradField = (g: GradCase): readonly [number, number, number] => [-(2 * g.a * g.x + g.b * g.y), -g.b * g.x, -2 * g.c * g.z];

/** vTex writes V = a·x² + b·x·y + c·z² as LaTeX. */
const vTex = (g: GradCase): string => `V = ${g.a}x^2 ${g.b < 0 ? "-" : "+"} ${Math.abs(g.b)}xy ${g.c < 0 ? "-" : "+"} ${Math.abs(g.c)}z^2`;

const componentKP = quantityKP(
  "a-component-of-the-field-from-v",
  t("A component of the field from the potential", "由电势求电场的一个分量"),
  both(
    gradIntro,
    `For $V = ax^2 + bxy + cz^2$, treating the other letters as constants:

$$E_x = -(2ax + by), \\qquad E_y = -bx, \\qquad E_z = -2cz$$

then put in the coordinates of the point.

> **Watch out.** Keep the minus sign: the field points towards **lower** potential.`,
    `对于 $V = ax^2 + bxy + cz^2$，把其余字母当作常量：

$$E_x = -(2ax + by), \\qquad E_y = -bx, \\qquad E_z = -2cz$$

再代入该点的坐标。

> **注意。** 不要丢掉负号：电场指向电势**降低**的方向。`,
  ),
  gradCases,
  (g) => {
    const f = gradField(g);
    const i = g.comp === "x" ? 0 : g.comp === "y" ? 1 : 2;
    const e = f[i] ?? 0;
    const wrongVar = g.comp === "x" ? -g.b * g.x : g.comp === "y" ? -(2 * g.a * g.x + g.b * g.y) : -(2 * g.a * g.x);
    const vAt = g.a * g.x * g.x + g.b * g.x * g.y + g.c * g.z * g.z;
    const deriv =
      g.comp === "x"
        ? `-(2 \\times ${g.a} \\times ${g.x} + ${g.b} \\times ${g.y})`
        : g.comp === "y"
          ? `-(${g.b} \\times ${g.x})`
          : `-(2 \\times ${g.c} \\times ${g.z})`;
    return {
      prompt: t(
        `In a region the potential is $${vTex(g)}$, with $V$ in volts and $x$, $y$, $z$ in metres. What is $E_${g.comp}$ at the point $(${g.x}, ${g.y}, ${g.z})\\ \\mathrm{m}$?`,
        `某区域的电势为 $${vTex(g)}$，$V$ 的单位为伏特，$x$、$y$、$z$ 的单位为米。在点 $(${g.x}, ${g.y}, ${g.z})\\ \\mathrm{m}$ 处 $E_${g.comp}$ 是多少？`,
      ),
      answer: e,
      unit: "V/m",
      mistakes: [
        miss(-e, "E is minus the gradient of V: keep the minus sign.", "E 是 V 的梯度的相反数：不要丢掉负号。"),
        miss(
          wrongVar,
          `Differentiate with respect to ${g.comp}, holding the other coordinates fixed.`,
          `对 ${g.comp} 求偏导，其余坐标保持不变。`,
        ),
        miss(vAt, "That is the potential at the point; the field is its rate of change.", "这是该点的电势；电场是它的变化率。"),
      ],
      reason: t(
        `$$E_${g.comp} = -\\frac{\\partial V}{\\partial ${g.comp}} = ${deriv} = ${qv(e, "V/m")}$$`,
        `$$E_${g.comp} = -\\frac{\\partial V}{\\partial ${g.comp}} = ${deriv} = ${qv(e, "V/m")}$$`,
      ),
      check: t(
        `${e > 0 ? "A positive" : "A negative"} $E_${g.comp}$ means $V$ ${e > 0 ? "falls" : "rises"} as $${g.comp}$ grows there. ✓`,
        `$E_${g.comp}$ 为${e > 0 ? "正" : "负"}，说明在该处 $V$ 随 $${g.comp}$ 增大而${e > 0 ? "降低" : "升高"}。✓`,
      ),
    };
  },
);

/** sizeCases are potentials V = a·x² + b·x·y + c·z² and points; the component is unused. */
const sizeCases: readonly GradCase[] = [
  { a: 2, b: 3, c: 1, x: 1, y: 1, z: 1, comp: "x" },
  { a: 4, b: -2, c: 3, x: 2, y: 1, z: -1, comp: "x" },
  { a: -3, b: 5, c: 2, x: 1, y: 2, z: 2, comp: "x" },
  { a: 6, b: 1, c: -4, x: 0.5, y: 3, z: 1, comp: "x" },
  { a: 1, b: 8, c: 5, x: -1, y: 1, z: 0.5, comp: "x" },
  { a: 5, b: -6, c: -2, x: 2, y: -1, z: 3, comp: "x" },
  { a: -4, b: 2, c: 6, x: 3, y: 2, z: -1, comp: "x" },
  { a: 9, b: 3, c: 1, x: 1, y: -2, z: 4, comp: "x" },
  { a: 3, b: -9, c: -3, x: 1, y: 1, z: 1, comp: "x" },
  { a: 7, b: 4, c: 2, x: -2, y: 1, z: 2, comp: "x" },
  { a: -2, b: -5, c: 8, x: 1.5, y: 2, z: 0.5, comp: "x" },
  { a: 10, b: 2, c: -6, x: 1, y: 3, z: 2, comp: "x" },
];

const sizeKP = quantityKP(
  "size-of-the-field-from-v",
  t("The size of the field from the potential", "由电势求电场的大小"),
  both(
    gradIntro,
    `Find all three components at the point, then combine them as the sides of a box:

$$E = \\sqrt{E_x^2 + E_y^2 + E_z^2}$$

> **Watch out.** Square each component before adding; adding their sizes overestimates the field.`,
    `先求出该点的三个分量，再像长方体的三条棱那样合成：

$$E = \\sqrt{E_x^2 + E_y^2 + E_z^2}$$

> **注意。** 先把每个分量平方再相加；直接把它们的大小相加会高估电场。`,
  ),
  sizeCases,
  (g) => {
    const [ex, ey, ez] = gradField(g);
    const e = Math.hypot(ex, ey, ez);
    return {
      prompt: t(
        `In a region the potential is $${vTex(g)}$, with $V$ in volts and $x$, $y$, $z$ in metres. What is the size of the electric field at $(${g.x}, ${g.y}, ${g.z})\\ \\mathrm{m}$?`,
        `某区域的电势为 $${vTex(g)}$，$V$ 的单位为伏特，$x$、$y$、$z$ 的单位为米。在 $(${g.x}, ${g.y}, ${g.z})\\ \\mathrm{m}$ 处电场的大小是多少？`,
      ),
      answer: e,
      unit: "V/m",
      mistakes: [
        miss(
          Math.abs(ex) + Math.abs(ey) + Math.abs(ez),
          "Components combine by Pythagoras, not by adding their sizes.",
          "分量按勾股定理合成，不是把大小直接相加。",
        ),
        miss(Math.hypot(ex, ey), "Include the z component too.", "还要包括 z 分量。"),
        miss(Math.abs(ex), "That is only the x component; combine all three.", "这只是 x 分量；要把三个分量合成。"),
      ],
      reason: t(
        `$$E_x = ${sh(ex)}, \\quad E_y = ${sh(ey)}, \\quad E_z = ${sh(ez)}\\ \\mathrm{V/m}, \\qquad E = \\sqrt{${sh(ex)}^2 + ${sh(ey)}^2 + ${sh(ez)}^2} = ${qv(e, "V/m")}$$`,
        `$$E_x = ${sh(ex)}, \\quad E_y = ${sh(ey)}, \\quad E_z = ${sh(ez)}\\ \\mathrm{V/m}, \\qquad E = \\sqrt{${sh(ex)}^2 + ${sh(ey)}^2 + ${sh(ez)}^2} = ${qv(e, "V/m")}$$`,
      ),
      check: t(
        `The size is at least the largest component, $${qv(Math.max(Math.abs(ex), Math.abs(ey), Math.abs(ez)), "V/m")}$. ✓`,
        `大小不小于最大的分量 $${qv(Math.max(Math.abs(ex), Math.abs(ey), Math.abs(ez)), "V/m")}$。✓`,
      ),
    };
  },
);

/** gridCases are the potentials in V at the origin, at (d, 0) and at (0, d) in a uniform field in the xy-plane, and d in cm. */
const gridCases: readonly (readonly [number, number, number, number])[] = [
  [10, 4, 7, 2],
  [0, -6, 8, 5],
  [100, 70, 140, 10],
  [5, 9, 1, 1],
  [-20, -50, 20, 4],
  [12, 15, -6, 3],
  [50, 20, 44, 8],
  [0, 15, 30, 5],
  [8, -4, 13, 2.5],
  [30, 18, 21, 1.5],
  [-5, 25, -35, 10],
  [3, 0, 9, 0.5],
];

const gridKP = quantityKP(
  "uniform-field-from-three-potentials",
  t("A uniform field from three potentials", "由三个电势求匀强电场"),
  both(
    gradIntro,
    `In a uniform field $V$ changes at a steady rate along each axis. Knowing $V$ at the origin and a distance $d$ along $x$ and along $y$ gives

$$E_x = -\\frac{V(d, 0) - V(0, 0)}{d}, \\qquad E_y = -\\frac{V(0, d) - V(0, 0)}{d}$$

and the size $E = \\sqrt{E_x^2 + E_y^2}$ for a field in the $xy$-plane.

> **Watch out.** The potential differences along $x$ and $y$ are components; combine them with Pythagoras.`,
    `在匀强电场中，$V$ 沿每个轴均匀变化。已知原点以及沿 $x$ 轴、$y$ 轴距离 $d$ 处的 $V$，得

$$E_x = -\\frac{V(d, 0) - V(0, 0)}{d}, \\qquad E_y = -\\frac{V(0, d) - V(0, 0)}{d}$$

对于 $xy$ 平面内的电场，大小为 $E = \\sqrt{E_x^2 + E_y^2}$。

> **注意。** 沿 $x$ 和 $y$ 的电势差对应分量；要用勾股定理合成。`,
  ),
  gridCases,
  ([v0, v1, v2, dcm]) => {
    const d = dcm / 100;
    const ex = -(v1 - v0) / d;
    const ey = -(v2 - v0) / d;
    const e = Math.hypot(ex, ey);
    return {
      prompt: t(
        `A uniform electric field lies in the $xy$-plane. The potential is $${v0}\\ \\mathrm{V}$ at the origin, $${v1}\\ \\mathrm{V}$ at $(${dcm}, 0)\\ \\mathrm{cm}$ and $${v2}\\ \\mathrm{V}$ at $(0, ${dcm})\\ \\mathrm{cm}$. How strong is the field?`,
        `一个匀强电场位于 $xy$ 平面内。原点处电势为 $${v0}\\ \\mathrm{V}$，$(${dcm}, 0)\\ \\mathrm{cm}$ 处为 $${v1}\\ \\mathrm{V}$，$(0, ${dcm})\\ \\mathrm{cm}$ 处为 $${v2}\\ \\mathrm{V}$。电场有多强？`,
      ),
      answer: e,
      unit: "V/m",
      mistakes: [
        miss(
          Math.abs(ex) + Math.abs(ey),
          "The two components combine by Pythagoras, not by adding.",
          "两个分量按勾股定理合成，不是直接相加。",
        ),
        miss(
          Math.max(Math.abs(ex), Math.abs(ey)),
          "The field has components along both axes; combine them.",
          "电场沿两个轴都有分量；要把它们合成。",
        ),
        miss(e / 100, "Convert the distance to metres.", "要把距离换成米。"),
      ],
      reason: t(
        `$$E_x = -\\frac{${v1} - (${v0})}{${sh(d)}} = ${qv(ex, "V/m")}, \\qquad E_y = -\\frac{${v2} - (${v0})}{${sh(d)}} = ${qv(ey, "V/m")}$$

$$E = \\sqrt{(${sh(ex)})^2 + (${sh(ey)})^2} = ${qv(e, "V/m")}$$`,
        `$$E_x = -\\frac{${v1} - (${v0})}{${sh(d)}} = ${qv(ex, "V/m")}, \\qquad E_y = -\\frac{${v2} - (${v0})}{${sh(d)}} = ${qv(ey, "V/m")}$$

$$E = \\sqrt{(${sh(ex)})^2 + (${sh(ey)})^2} = ${qv(e, "V/m")}$$`,
      ),
      check: t(
        `Moving $${dcm}\\ \\mathrm{cm}$ along the field would change $V$ by $${qv(e * d, "V")}$, more than along either axis. ✓`,
        `沿电场方向移动 $${dcm}\\ \\mathrm{cm}$，$V$ 会改变 $${qv(e * d, "V")}$，比沿任一坐标轴都多。✓`,
      ),
    };
  },
);

/** fieldComponentsFromAPotential teaches finding the components and size of the field from a potential in three dimensions. */
export const fieldComponentsFromAPotential: TopicDef = {
  id: "field-components-from-a-potential",
  title: t("Field Components from a Potential", "由电势求电场分量"),
  summary: t(
    "Find the components E = −∂V/∂x, −∂V/∂y, −∂V/∂z of the field from a potential V(x, y, z), the size of the field, and a uniform field from the potentials at three points.",
    "由电势 V(x, y, z) 求电场分量 E = −∂V/∂x、−∂V/∂y、−∂V/∂z 和电场的大小，并由三个点的电势求匀强电场。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["potential-by-integration"],
  encompasses: [],
  intro: t(
    `The potential is a single number at each point, far easier to add up than vector fields. Once you have it, the field follows by differentiating: along each axis, the field is how fast the potential falls.

That is why physicists so often find the potential first and the field second.

In this lesson you find a component of the field from a potential, the size of the field, and a uniform field from the potentials at three points.`,
    `电势在每一点只是一个数，比矢量场容易相加得多。有了它，求导就得到电场：沿每个轴，电场就是电势下降的快慢。

这就是物理学家常常先求电势、再求电场的原因。

这节课由电势求电场的一个分量和电场的大小，并由三个点的电势求匀强电场。`,
  ),
  knowledgePoints: [componentKP, sizeKP, gridKP],
};

// Dielectric strength and breakdown

/** Insulator is a material in both locales with its dielectric constant and its dielectric strength in MV/m. */
interface Insulator {
  readonly en: string;
  readonly zh: string;
  readonly kappa: number;
  readonly emax: number;
}

/** insulators are common dielectrics with their dielectric constants and strengths in MV/m (OpenStax University Physics, Table 8.1). */
const insulators: readonly Insulator[] = [
  { en: "paper", zh: "纸", kappa: 3.7, emax: 16 },
  { en: "Teflon", zh: "聚四氟乙烯", kappa: 2.1, emax: 60 },
  { en: "polystyrene", zh: "聚苯乙烯", kappa: 2.56, emax: 24 },
  { en: "Pyrex glass", zh: "派热克斯玻璃", kappa: 5.6, emax: 14 },
  { en: "nylon", zh: "尼龙", kappa: 3.4, emax: 14 },
  { en: "Bakelite", zh: "电木", kappa: 4.9, emax: 24 },
  { en: "fused quartz", zh: "熔融石英", kappa: 3.78, emax: 8 },
  { en: "neoprene rubber", zh: "氯丁橡胶", kappa: 6.7, emax: 12 },
  { en: "silicone oil", zh: "硅油", kappa: 2.5, emax: 15 },
  { en: "strontium titanate", zh: "钛酸锶", kappa: 233, emax: 8 },
  { en: "dry air", zh: "干燥空气", kappa: 1.00059, emax: 3 },
];

/** insulatorAt is the insulator at index i, wrapping round. */
const insulatorAt = (i: number): Insulator => insulators[i % insulators.length] ?? { en: "paper", zh: "纸", kappa: 3.7, emax: 16 };

const breakdownIntro = t(
  `Every insulator conducts if the field in it is strong enough: electrons are torn loose and a spark jumps. The largest field it can stand is its **dielectric strength** $E_{\\max}$, for example

| Material | $\\kappa$ | $E_{\\max}$ ($\\mathrm{MV/m}$) |
| :--- | ---: | ---: |
| dry air | 1.00059 | 3 |
| paper | 3.7 | 16 |
| polystyrene | 2.56 | 24 |
| Pyrex glass | 5.6 | 14 |
| Teflon | 2.1 | 60 |
| strontium titanate | 233 | 8 |

It limits how much voltage a capacitor can take and how much charge a conductor can hold. Take ${eps0Tex} and ${kTex}.`,
  `任何绝缘体，只要其中的电场足够强，都会导电：电子被扯出来，火花随之跳过。它能承受的最大电场叫**介电强度** $E_{\\max}$，例如

| 材料 | $\\kappa$ | $E_{\\max}$（$\\mathrm{MV/m}$） |
| :--- | ---: | ---: |
| 干燥空气 | 1.00059 | 3 |
| 纸 | 3.7 | 16 |
| 聚苯乙烯 | 2.56 | 24 |
| 派热克斯玻璃 | 5.6 | 14 |
| 聚四氟乙烯 | 2.1 | 60 |
| 钛酸锶 | 233 | 8 |

它限制了电容器能承受的电压和导体能容纳的电荷。取 ${eps0Tex}，${kTex}。`,
);

/** gapCases are an insulator's index and the gap of a parallel-plate capacitor filled with it, in mm. */
const gapCases: readonly (readonly [number, number])[] = [
  [0, 0.1],
  [1, 0.05],
  [2, 0.2],
  [3, 1],
  [4, 0.5],
  [5, 2],
  [6, 0.3],
  [7, 0.8],
  [8, 1.5],
  [9, 0.02],
  [10, 5],
  [1, 0.3],
];

const gapKP = quantityKP(
  "largest-voltage-on-a-capacitor",
  t("The largest voltage on a capacitor", "电容器能承受的最大电压"),
  both(
    breakdownIntro,
    `Between parallel plates a distance $d$ apart the field is $\\frac{V}{d}$, so the dielectric breaks down when

$$V_{\\max} = E_{\\max}d$$

> **Watch out.** The dielectric constant does not enter: $\\kappa$ raises the capacitance, but the field at a given voltage is still $\\frac{V}{d}$.`,
    `间距为 $d$ 的平行板之间电场为 $\\frac{V}{d}$，所以电介质在下列电压时被击穿：

$$V_{\\max} = E_{\\max}d$$

> **注意。** 介电常量不出现在这里：$\\kappa$ 使电容增大，但给定电压下的电场仍是 $\\frac{V}{d}$。`,
  ),
  gapCases,
  ([i, dmm]) => {
    const m = insulatorAt(i);
    const v = m.emax * 1e6 * dmm * 1e-3;
    return {
      prompt: t(
        `A parallel-plate capacitor is filled with ${m.en}, dielectric strength $${m.emax}\\ \\mathrm{MV/m}$ and dielectric constant $${m.kappa}$, between plates $${dmm}\\ \\mathrm{mm}$ apart. What is the largest voltage it can take?`,
        `一个平行板电容器两板间距 $${dmm}\\ \\mathrm{mm}$，其中充满${m.zh}，介电强度为 $${m.emax}\\ \\mathrm{MV/m}$，介电常量为 $${m.kappa}$。它能承受的最大电压是多少？`,
      ),
      answer: v / 1000,
      unit: "kV",
      mistakes: [
        miss(
          (v * m.kappa) / 1000,
          "κ raises the capacitance, not the breakdown voltage: V = E_max·d.",
          "κ 增大的是电容，不是击穿电压：V = E_max·d。",
        ),
        miss(
          v / m.kappa / 1000,
          "The field between the plates is V/d whatever fills them; do not divide by κ.",
          "无论板间填充什么，电场都是 V/d；不要除以 κ。",
        ),
        miss(v, "Convert MV/m × mm: 1 MV/m × 1 mm = 1 kV.", "注意换算：1 MV/m × 1 mm = 1 kV。"),
        miss(
          (m.emax * 1e6) / (dmm * 1e-3) / 1000,
          "The field is V/d, so the voltage is the field times the gap, not divided by it.",
          "电场是 V/d，所以电压是电场乘以间距，不是除以间距。",
        ),
      ],
      reason: t(
        `$$V_{\\max} = ${m.emax} \\times 10^{6} \\times ${dmm} \\times 10^{-3} = ${qv(v, "V")} = ${qv(v / 1000, "kV")}$$`,
        `$$V_{\\max} = ${m.emax} \\times 10^{6} \\times ${dmm} \\times 10^{-3} = ${qv(v, "V")} = ${qv(v / 1000, "kV")}$$`,
      ),
      check: t(
        `At $${qv(v / 1000, "kV")}$ the field is $\\frac{${sh(v)}}{${dmm} \\times 10^{-3}} = ${m.emax} \\times 10^{6}\\ \\mathrm{V/m}$. ✓`,
        `在 $${qv(v / 1000, "kV")}$ 时电场为 $\\frac{${sh(v)}}{${dmm} \\times 10^{-3}} = ${m.emax} \\times 10^{6}\\ \\mathrm{V/m}$。✓`,
      ),
    };
  },
);

/** sphereMaxCases are the radius of a metal sphere in air in cm and what is asked: its largest charge or its largest potential. */
const sphereMaxCases: readonly (readonly [number, "charge" | "potential"])[] = [
  [10, "charge"],
  [20, "potential"],
  [1, "charge"],
  [50, "potential"],
  [15, "charge"],
  [2, "potential"],
  [30, "charge"],
  [5, "potential"],
  [100, "charge"],
  [0.5, "potential"],
  [8, "charge"],
  [40, "potential"],
];

const sphereMaxKP = quantityKP(
  "largest-charge-on-a-sphere-in-air",
  t("The largest charge on a sphere in air", "空气中球体能带的最大电荷"),
  both(
    breakdownIntro,
    `The field at the surface of a sphere of radius $R$ with charge $Q$ is $\\frac{kQ}{R^2}$, and its potential is $\\frac{kQ}{R}$. Air around it breaks down when the surface field reaches $3\\ \\mathrm{MV/m}$, so

$$Q_{\\max} = \\frac{E_{\\max}R^2}{k}, \\qquad V_{\\max} = E_{\\max}R$$

A small sphere, or a sharp point, sparks at a low potential; that is why the dome of a Van de Graaff generator is large and smooth.

> **Watch out.** The surface field goes as $\\frac{1}{R^2}$ and the potential as $\\frac{1}{R}$.`,
    `半径为 $R$、带电 $Q$ 的球表面的电场为 $\\frac{kQ}{R^2}$，电势为 $\\frac{kQ}{R}$。表面电场达到 $3\\ \\mathrm{MV/m}$ 时周围空气被击穿，所以

$$Q_{\\max} = \\frac{E_{\\max}R^2}{k}, \\qquad V_{\\max} = E_{\\max}R$$

小球或尖端在较低的电势下就会放电；所以范德格拉夫起电机的球罩又大又光滑。

> **注意。** 表面电场按 $\\frac{1}{R^2}$ 变化，电势按 $\\frac{1}{R}$ 变化。`,
  ),
  sphereMaxCases,
  ([rcm, ask]) => {
    const R = rcm / 100;
    const q = (3e6 * R * R) / K_E;
    const v = 3e6 * R;
    return {
      prompt:
        ask === "charge"
          ? t(
              `A metal sphere of radius $${rcm}\\ \\mathrm{cm}$ stands in dry air, whose dielectric strength is $3\\ \\mathrm{MV/m}$. What is the largest charge it can hold? (${kTex}.)`,
              `半径为 $${rcm}\\ \\mathrm{cm}$ 的金属球处于干燥空气中，空气的介电强度为 $3\\ \\mathrm{MV/m}$。它最多能带多少电荷？（${kTex}。）`,
            )
          : t(
              `A metal sphere of radius $${rcm}\\ \\mathrm{cm}$ stands in dry air, whose dielectric strength is $3\\ \\mathrm{MV/m}$. To what largest potential can it be charged? (${kTex}.)`,
              `半径为 $${rcm}\\ \\mathrm{cm}$ 的金属球处于干燥空气中，空气的介电强度为 $3\\ \\mathrm{MV/m}$。它最高能充电到多大的电势？（${kTex}。）`,
            ),
      answer: ask === "charge" ? q * 1e6 : v / 1000,
      unit: ask === "charge" ? "µC" : "kV",
      mistakes:
        ask === "charge"
          ? [
              miss(((3e6 * R) / K_E) * 1e6, "The surface field is kQ/R²; solve with R², not R.", "表面电场是 kQ/R²；求解时用 R²，不是 R。"),
              miss(3e6 * R * R * K_E * 1e6, "Divide by k: Q = E·R²/k.", "要除以 k：Q = E·R²/k。"),
              miss(((3e6 * rcm * rcm) / K_E) * 1e6, "Convert the radius to metres before squaring.", "平方之前先把半径换成米。"),
            ]
          : [
              miss((3e6 * R * R) / 1000, "The potential is E·R at the surface, not E·R².", "表面电势是 E·R，不是 E·R²。"),
              miss(3e6 / R / 1000, "V = kQ/R and E = kQ/R² give V = E·R.", "由 V = kQ/R 和 E = kQ/R² 得 V = E·R。"),
              miss((3e6 * rcm) / 1000, "Convert the radius to metres.", "要把半径换成米。"),
            ],
      reason:
        ask === "charge"
          ? t(
              `$$Q_{\\max} = \\frac{3 \\times 10^{6} \\times ${sh(R)}^2}{8.988 \\times 10^{9}} = ${qv(q, "C")} = ${qv(q * 1e6, "µC")}$$`,
              `$$Q_{\\max} = \\frac{3 \\times 10^{6} \\times ${sh(R)}^2}{8.988 \\times 10^{9}} = ${qv(q, "C")} = ${qv(q * 1e6, "µC")}$$`,
            )
          : t(
              `$$V_{\\max} = 3 \\times 10^{6} \\times ${sh(R)} = ${qv(v, "V")} = ${qv(v / 1000, "kV")}$$`,
              `$$V_{\\max} = 3 \\times 10^{6} \\times ${sh(R)} = ${qv(v, "V")} = ${qv(v / 1000, "kV")}$$`,
            ),
      check: t(
        `With $Q = ${qv(q, "C")}$ the surface field is $\\frac{kQ}{R^2} = ${qv((K_E * q) / (R * R), "V/m")}$ and the potential $\\frac{kQ}{R} = ${qv((K_E * q) / R, "V")}$. ✓`,
        `当 $Q = ${qv(q, "C")}$ 时，表面电场 $\\frac{kQ}{R^2} = ${qv((K_E * q) / (R * R), "V/m")}$，电势 $\\frac{kQ}{R} = ${qv((K_E * q) / R, "V")}$。✓`,
      ),
    };
  },
);

/** storeCases are an insulator's index, the plate area in cm² and the gap in mm of a filled parallel-plate capacitor. */
const storeCases: readonly (readonly [number, number, number])[] = [
  [0, 100, 0.1],
  [1, 50, 0.05],
  [2, 200, 0.2],
  [3, 10, 1],
  [4, 400, 0.5],
  [5, 25, 2],
  [6, 80, 0.3],
  [7, 150, 0.8],
  [8, 60, 1.5],
  [9, 4, 0.02],
  [10, 1000, 5],
  [1, 300, 0.1],
];

const storeKP = quantityKP(
  "most-energy-a-capacitor-can-store",
  t("The most energy a capacitor can store", "电容器能储存的最多能量"),
  both(
    breakdownIntro,
    `The energy density of the field in a dielectric is $u = \\frac{1}{2}\\kappa\\varepsilon_0E^2$, so a capacitor filled with it stores at most

$$U_{\\max} = \\frac{1}{2}\\kappa\\varepsilon_0E_{\\max}^2 \\cdot Ad$$

in the volume $Ad$ between its plates. A good material for storing energy needs both a large $\\kappa$ and a large $E_{\\max}$.

> **Watch out.** Both $\\kappa$ and $E_{\\max}^2$ appear; the energy depends on the volume, not on the area alone.`,
    `电介质中电场的能量密度为 $u = \\frac{1}{2}\\kappa\\varepsilon_0E^2$，所以充满它的电容器在两板间体积 $Ad$ 内最多储存

$$U_{\\max} = \\frac{1}{2}\\kappa\\varepsilon_0E_{\\max}^2 \\cdot Ad$$

的能量。适合储能的材料需要 $\\kappa$ 和 $E_{\\max}$ 都大。

> **注意。** $\\kappa$ 和 $E_{\\max}^2$ 都出现；能量取决于体积，不只是面积。`,
  ),
  storeCases,
  ([i, acm2, dmm]) => {
    const m = insulatorAt(i);
    const vol = acm2 * 1e-4 * dmm * 1e-3;
    const u = 0.5 * m.kappa * EPS0 * (m.emax * 1e6) ** 2 * vol;
    return {
      prompt: t(
        `A parallel-plate capacitor with plates of $${acm2}\\ \\mathrm{cm^2}$ a distance $${dmm}\\ \\mathrm{mm}$ apart is filled with ${m.en} ($\\kappa = ${m.kappa}$, dielectric strength $${m.emax}\\ \\mathrm{MV/m}$). What is the most energy it can store? (${eps0Tex}.)`,
        `一个平行板电容器极板面积 $${acm2}\\ \\mathrm{cm^2}$，间距 $${dmm}\\ \\mathrm{mm}$，其中充满${m.zh}（$\\kappa = ${m.kappa}$，介电强度 $${m.emax}\\ \\mathrm{MV/m}$）。它最多能储存多少能量？（${eps0Tex}。）`,
      ),
      answer: u * 1000,
      unit: "mJ",
      mistakes: [
        miss((u / m.kappa) * 1000, "The dielectric multiplies the energy density by κ.", "电介质使能量密度乘以 κ。"),
        miss(u * 2000, "The energy density is ½κε₀E²; keep the ½.", "能量密度是 ½κε₀E²；不要丢掉 ½。"),
        miss((u / (m.emax * 1e6)) * 1000, "The energy density goes as E², not E.", "能量密度与 E² 成正比，不是 E。"),
      ],
      reason: t(
        `$$U_{\\max} = \\frac{1}{2} \\times ${m.kappa} \\times 8.854 \\times 10^{-12} \\times (${m.emax} \\times 10^{6})^2 \\times ${sh(vol)} = ${qv(u, "J")} = ${qv(u * 1000, "mJ")}$$`,
        `$$U_{\\max} = \\frac{1}{2} \\times ${m.kappa} \\times 8.854 \\times 10^{-12} \\times (${m.emax} \\times 10^{6})^2 \\times ${sh(vol)} = ${qv(u, "J")} = ${qv(u * 1000, "mJ")}$$`,
      ),
      check: t(
        `The same from $\\frac{1}{2}CV^2$: $C = \\frac{\\kappa\\varepsilon_0A}{d} = ${qv((m.kappa * EPS0 * acm2 * 1e-4) / (dmm * 1e-3), "F")}$ and $V_{\\max} = ${qv(m.emax * 1e6 * dmm * 1e-3, "V")}$. ✓`,
        `用 $\\frac{1}{2}CV^2$ 得到同样结果：$C = \\frac{\\kappa\\varepsilon_0A}{d} = ${qv((m.kappa * EPS0 * acm2 * 1e-4) / (dmm * 1e-3), "F")}$，$V_{\\max} = ${qv(m.emax * 1e6 * dmm * 1e-3, "V")}$。✓`,
      ),
    };
  },
);

/** dielectricStrengthAndBreakdown teaches the dielectric strength of insulators and the limits it sets on capacitors and charged conductors. */
export const dielectricStrengthAndBreakdown: TopicDef = {
  id: "dielectric-strength-and-breakdown",
  title: t("Dielectric Strength and Breakdown", "介电强度与击穿"),
  summary: t(
    "Use the dielectric strength of an insulator to find the largest voltage on a capacitor, the largest charge and potential of a sphere in air, and the most energy a capacitor can store.",
    "用绝缘体的介电强度求电容器能承受的最大电压、空气中球体的最大电荷和电势，以及电容器能储存的最多能量。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["dielectrics"],
  encompasses: [],
  intro: t(
    `Lightning, the crack of a spark from a doorknob, and a capacitor that bursts are all the same event: an insulator that gave way because the field in it was too strong.

The field an insulator can stand sets the voltage rating of every capacitor and cable, and the charge a conductor can hold before the air around it glows and leaks.

In this lesson you find the largest voltage on a capacitor, the largest charge on a sphere in air, and the most energy a capacitor can store.`,
    `闪电、门把手上啪的一声火花、被击穿的电容器，都是同一件事：绝缘体中的电场太强，绝缘失效了。

绝缘体能承受的电场决定了每个电容器和电缆的额定电压，也决定了导体在周围空气发光漏电之前能带多少电荷。

这节课求电容器能承受的最大电压、空气中球体能带的最大电荷，以及电容器能储存的最多能量。`,
  ),
  knowledgePoints: [gapKP, sphereMaxKP, storeKP],
};

// Forces on capacitor plates

const plateForceIntro = t(
  `The plates of a charged capacitor attract. Each plate feels only the field of the **other**, $\\frac{\\sigma}{2\\varepsilon_0}$, half the field between them, so with $\\sigma = \\frac{Q}{A}$

$$F = Q \\cdot \\frac{\\sigma}{2\\varepsilon_0} = \\frac{Q^2}{2\\varepsilon_0A}$$

Equally, moving a plate by $dx$ changes the stored energy $U = \\frac{Q^2x}{2\\varepsilon_0A}$ by $F\\,dx$ when the charge is fixed. Take ${eps0Tex}.`,
  `带电电容器的两板相互吸引。每块板只受**另一块**板的电场 $\\frac{\\sigma}{2\\varepsilon_0}$ 的作用，它是两板间电场的一半，所以由 $\\sigma = \\frac{Q}{A}$

$$F = Q \\cdot \\frac{\\sigma}{2\\varepsilon_0} = \\frac{Q^2}{2\\varepsilon_0A}$$

同样，电荷不变时，把板移动 $dx$，储存的能量 $U = \\frac{Q^2x}{2\\varepsilon_0A}$ 改变 $F\\,dx$。取 ${eps0Tex}。`,
);

/** pullApartCases are the plate area in cm², the voltage the capacitor was charged to before being disconnected, and the initial and final gaps in mm. */
const pullApartCases: readonly (readonly [number, number, number, number])[] = [
  [100, 100, 1, 3],
  [200, 50, 0.5, 2],
  [50, 200, 2, 5],
  [400, 20, 1, 1.5],
  [100, 500, 2, 4],
  [25, 1000, 1, 2],
  [300, 60, 0.4, 1.2],
  [150, 300, 3, 6],
  [80, 120, 1.5, 4.5],
  [500, 40, 0.2, 1],
  [60, 800, 2.5, 3],
  [250, 150, 1, 5],
];

const pullApartKP = quantityKP(
  "work-to-pull-plates-apart",
  t("The work to pull capacitor plates apart", "拉开电容器极板所做的功"),
  both(
    plateForceIntro,
    `If the capacitor is charged to $V_0$ at gap $d_1$ and then **disconnected**, its charge $Q = \\frac{\\varepsilon_0AV_0}{d_1}$ stays fixed. The force is constant, so pulling the plates to $d_2$ takes

$$W = \\frac{Q^2(d_2 - d_1)}{2\\varepsilon_0A}$$

which appears as extra stored energy: the voltage rises to $V_0\\frac{d_2}{d_1}$.

> **Watch out.** Once disconnected the charge, not the voltage, stays the same.`,
    `电容器在间距 $d_1$ 时充电到 $V_0$，然后**断开电源**，它的电荷 $Q = \\frac{\\varepsilon_0AV_0}{d_1}$ 保持不变。力是恒定的，所以把两板拉到 $d_2$ 需要做功

$$W = \\frac{Q^2(d_2 - d_1)}{2\\varepsilon_0A}$$

这些功变成增加的储能：电压升高到 $V_0\\frac{d_2}{d_1}$。

> **注意。** 断开电源后，保持不变的是电荷，而不是电压。`,
  ),
  pullApartCases,
  ([acm2, v0, d1, d2]) => {
    const A = acm2 * 1e-4;
    const D1 = d1 * 1e-3;
    const D2 = d2 * 1e-3;
    const Q = (EPS0 * A * v0) / D1;
    const w = (Q * Q * (D2 - D1)) / (2 * EPS0 * A);
    const atV = 0.5 * EPS0 * A * v0 * v0 * (1 / D1 - 1 / D2);
    return {
      prompt: t(
        `A capacitor with plates of $${acm2}\\ \\mathrm{cm^2}$ is charged to $${v0}\\ \\mathrm{V}$ with its plates $${d1}\\ \\mathrm{mm}$ apart and then disconnected. How much work does it take to pull the plates to $${d2}\\ \\mathrm{mm}$ apart? (${eps0Tex}.)`,
        `一个极板面积为 $${acm2}\\ \\mathrm{cm^2}$ 的电容器在两板相距 $${d1}\\ \\mathrm{mm}$ 时充电到 $${v0}\\ \\mathrm{V}$，然后断开电源。把两板拉到相距 $${d2}\\ \\mathrm{mm}$ 需要做多少功？（${eps0Tex}。）`,
      ),
      answer: w * 1e6,
      unit: "µJ",
      mistakes: [
        miss(
          atV * 1e6,
          "That is the change at constant voltage; once disconnected the charge stays fixed and the voltage rises.",
          "这是电压不变时的变化；断开电源后电荷不变，电压升高。",
        ),
        miss(2 * w * 1e6, "Each plate feels the other's field σ/2ε₀, so F = Q²/2ε₀A.", "每块板受另一块板的电场 σ/2ε₀，所以 F = Q²/2ε₀A。"),
        miss(
          ((Q * Q * D2) / (2 * EPS0 * A)) * 1e6,
          "That is the final stored energy; the work is the change, from d₁ to d₂.",
          "这是最终的储能；功是从 d₁ 到 d₂ 的变化量。",
        ),
      ],
      reason: t(
        `$$Q = \\frac{8.854 \\times 10^{-12} \\times ${sh(A)} \\times ${v0}}{${sh(D1)}} = ${qv(Q, "C")}, \\qquad W = \\frac{(${sh(Q)})^2 \\times ${sh(D2 - D1)}}{2 \\times 8.854 \\times 10^{-12} \\times ${sh(A)}} = ${qv(w * 1e6, "µJ")}$$`,
        `$$Q = \\frac{8.854 \\times 10^{-12} \\times ${sh(A)} \\times ${v0}}{${sh(D1)}} = ${qv(Q, "C")}, \\qquad W = \\frac{(${sh(Q)})^2 \\times ${sh(D2 - D1)}}{2 \\times 8.854 \\times 10^{-12} \\times ${sh(A)}} = ${qv(w * 1e6, "µJ")}$$`,
      ),
      check: t(
        `The stored energy $\\frac{1}{2}QV$ rises from $${qv(0.5 * Q * v0 * 1e6, "µJ")}$ to $${qv(0.5 * Q * v0 * (d2 / d1) * 1e6, "µJ")}$ as the voltage climbs to $${qv(v0 * (d2 / d1), "V")}$. ✓`,
        `随着电压升到 $${qv(v0 * (d2 / d1), "V")}$，储能 $\\frac{1}{2}QV$ 从 $${qv(0.5 * Q * v0 * 1e6, "µJ")}$ 增加到 $${qv(0.5 * Q * v0 * (d2 / d1) * 1e6, "µJ")}$。✓`,
      ),
    };
  },
);

/** heldCases are the plate area in cm², the voltage a battery holds across the plates, and the initial and final gaps in mm. */
const heldCases: readonly (readonly [number, number, number, number])[] = [
  [100, 200, 1, 2],
  [200, 100, 0.5, 1.5],
  [50, 1000, 2, 3],
  [400, 50, 0.2, 1],
  [150, 500, 1, 4],
  [25, 2000, 1.5, 2.5],
  [300, 120, 0.4, 0.8],
  [80, 800, 2, 6],
  [500, 30, 0.1, 0.3],
  [60, 1500, 3, 4],
  [250, 300, 1, 1.2],
  [120, 600, 0.5, 2],
];

const heldKP = quantityKP(
  "work-to-pull-plates-apart-at-fixed-voltage",
  t("The work to pull plates apart at a fixed voltage", "电压一定时拉开极板所做的功"),
  both(
    plateForceIntro,
    `With a battery holding the voltage $V$, widening the gap from $d_1$ to $d_2$ lowers the capacitance by $|\\Delta C| = \\varepsilon_0A\\left(\\frac{1}{d_1} - \\frac{1}{d_2}\\right)$. Charge $|\\Delta C|V$ is pushed back into the battery, which takes in energy $|\\Delta C|V^2$, while the stored energy falls by $\\frac{1}{2}|\\Delta C|V^2$. The difference is the work you do:

$$W = |\\Delta C|V^2 - \\frac{1}{2}|\\Delta C|V^2 = \\frac{1}{2}\\varepsilon_0AV^2\\left(\\frac{1}{d_1} - \\frac{1}{d_2}\\right)$$

> **Watch out.** The stored energy falls, yet you still do positive work: the battery takes up both.`,
    `电池维持电压 $V$ 时，把间距从 $d_1$ 增大到 $d_2$，电容减小 $|\\Delta C| = \\varepsilon_0A\\left(\\frac{1}{d_1} - \\frac{1}{d_2}\\right)$。电荷 $|\\Delta C|V$ 被推回电池，电池得到能量 $|\\Delta C|V^2$，而电容器的储能减少 $\\frac{1}{2}|\\Delta C|V^2$。两者之差就是你做的功：

$$W = |\\Delta C|V^2 - \\frac{1}{2}|\\Delta C|V^2 = \\frac{1}{2}\\varepsilon_0AV^2\\left(\\frac{1}{d_1} - \\frac{1}{d_2}\\right)$$

> **注意。** 储能减少了，你却仍然做正功：两者都被电池吸收了。`,
  ),
  heldCases,
  ([acm2, v, d1, d2]) => {
    const A = acm2 * 1e-4;
    const D1 = d1 * 1e-3;
    const D2 = d2 * 1e-3;
    const dc = EPS0 * A * (1 / D1 - 1 / D2);
    const w = 0.5 * dc * v * v;
    const fixedQ = (((EPS0 * A * v) / D1) ** 2 * (D2 - D1)) / (2 * EPS0 * A);
    return {
      prompt: t(
        `A battery holds $${v}\\ \\mathrm{V}$ across a parallel-plate capacitor with plates of $${acm2}\\ \\mathrm{cm^2}$. How much work does it take to pull the plates from $${d1}\\ \\mathrm{mm}$ to $${d2}\\ \\mathrm{mm}$ apart? (${eps0Tex}.)`,
        `电池在极板面积为 $${acm2}\\ \\mathrm{cm^2}$ 的平行板电容器两端维持 $${v}\\ \\mathrm{V}$ 的电压。把两板从相距 $${d1}\\ \\mathrm{mm}$ 拉到相距 $${d2}\\ \\mathrm{mm}$ 需要做多少功？（${eps0Tex}。）`,
      ),
      answer: w * 1e6,
      unit: "µJ",
      mistakes: [
        miss(
          dc * v * v * 1e6,
          "|ΔC|V² is the energy the battery takes in; the capacitor gives up half of it, so you supply only the other half.",
          "|ΔC|V² 是电池吸收的能量；其中一半来自电容器，你只提供另一半。",
        ),
        miss(
          fixedQ * 1e6,
          "That holds when the capacitor is disconnected; with the battery connected the charge flows back and the force weakens as the gap grows.",
          "这是断开电源时的结果；接着电池时电荷流回，力随间距增大而减小。",
        ),
        miss(
          -w * 1e6,
          "The stored energy falls, but you still pull against the attraction, so your work is positive.",
          "储能虽然减少，但你仍在克服吸引力拉动，所以你做的功为正。",
        ),
        miss(w * 1e3, "Convert the gaps to metres before taking 1/d.", "求 1/d 之前要把间距换成米。"),
      ],
      reason: t(
        `$$|\\Delta C| = 8.854 \\times 10^{-12} \\times ${sh(A)} \\times \\left(\\frac{1}{${sh(D1)}} - \\frac{1}{${sh(D2)}}\\right) = ${qv(dc, "F")}$$

$$W = \\frac{1}{2} \\times ${sh(dc)} \\times ${v}^2 = ${qv(w, "J")} = ${qv(w * 1e6, "µJ")}$$`,
        `$$|\\Delta C| = 8.854 \\times 10^{-12} \\times ${sh(A)} \\times \\left(\\frac{1}{${sh(D1)}} - \\frac{1}{${sh(D2)}}\\right) = ${qv(dc, "F")}$$

$$W = \\frac{1}{2} \\times ${sh(dc)} \\times ${v}^2 = ${qv(w, "J")} = ${qv(w * 1e6, "µJ")}$$`,
      ),
      check: t(
        `Energy balances: your $${qv(w * 1e6, "µJ")}$ plus the $${qv(w * 1e6, "µJ")}$ the capacitor gives up equals the $${qv(2 * w * 1e6, "µJ")}$ the battery takes in. ✓`,
        `能量守恒：你做的 $${qv(w * 1e6, "µJ")}$ 加上电容器放出的 $${qv(w * 1e6, "µJ")}$，等于电池吸收的 $${qv(2 * w * 1e6, "µJ")}$。✓`,
      ),
    };
  },
);

/** voltForceCases are the plate area in cm², the voltage held across the plates and the gap in mm. */
const voltForceCases: readonly (readonly [number, number, number])[] = [
  [100, 1000, 1],
  [200, 500, 0.5],
  [50, 2000, 2],
  [400, 300, 0.2],
  [100, 5000, 4],
  [25, 1500, 1],
  [300, 800, 0.8],
  [150, 3000, 3],
  [80, 1200, 0.6],
  [500, 200, 0.1],
  [60, 4000, 4],
  [250, 600, 0.3],
];

const voltForceKP = quantityKP(
  "force-between-plates-at-a-fixed-voltage",
  t("The force between plates at a fixed voltage", "电压一定时两板之间的力"),
  both(
    plateForceIntro,
    `With a battery holding the voltage $V$, the charge is $Q = \\frac{\\varepsilon_0AV}{d}$, so

$$F = \\frac{Q^2}{2\\varepsilon_0A} = \\frac{\\varepsilon_0AV^2}{2d^2}$$

The force grows fast as the gap closes, which is the principle of the electrostatic voltmeter and of capacitive microphones.

> **Watch out.** At fixed voltage the force goes as $\\frac{1}{d^2}$.`,
    `电池维持电压 $V$ 时，电荷为 $Q = \\frac{\\varepsilon_0AV}{d}$，所以

$$F = \\frac{Q^2}{2\\varepsilon_0A} = \\frac{\\varepsilon_0AV^2}{2d^2}$$

间距变小时力迅速增大，这是静电电压表和电容式传声器的原理。

> **注意。** 电压一定时，力与 $\\frac{1}{d^2}$ 成正比。`,
  ),
  voltForceCases,
  ([acm2, v, dmm]) => {
    const A = acm2 * 1e-4;
    const d = dmm * 1e-3;
    const f = (EPS0 * A * v * v) / (2 * d * d);
    return {
      prompt: t(
        `A battery holds $${v}\\ \\mathrm{V}$ across the plates of a parallel-plate capacitor of area $${acm2}\\ \\mathrm{cm^2}$, $${dmm}\\ \\mathrm{mm}$ apart. With what force do the plates attract? (${eps0Tex}.)`,
        `电池在一个平行板电容器两板间维持 $${v}\\ \\mathrm{V}$ 的电压，极板面积 $${acm2}\\ \\mathrm{cm^2}$，间距 $${dmm}\\ \\mathrm{mm}$。两板相互吸引的力是多大？（${eps0Tex}。）`,
      ),
      answer: f * 1000,
      unit: "mN",
      mistakes: [
        miss(2 * f * 1000, "Each plate feels half the field between them, so keep the ½.", "每块板只受两板间电场的一半，所以要保留 ½。"),
        miss(((EPS0 * A * v * v) / (2 * d)) * 1000, "The force is ε₀AV²/2d²: square the gap.", "力是 ε₀AV²/2d²：间距要平方。"),
        miss(
          ((EPS0 * A * v) / (2 * d * d)) * 1000,
          "The force goes as V², through both the charge and the field.",
          "力与 V² 成正比，电荷和电场各贡献一个 V。",
        ),
      ],
      reason: t(
        `$$F = \\frac{8.854 \\times 10^{-12} \\times ${sh(A)} \\times ${v}^2}{2 \\times (${sh(d)})^2} = ${qv(f, "N")} = ${qv(f * 1000, "mN")}$$`,
        `$$F = \\frac{8.854 \\times 10^{-12} \\times ${sh(A)} \\times ${v}^2}{2 \\times (${sh(d)})^2} = ${qv(f, "N")} = ${qv(f * 1000, "mN")}$$`,
      ),
      check: t(
        `$Q = CV = ${qv((EPS0 * A * v) / d, "C")}$ and $\\frac{Q^2}{2\\varepsilon_0A} = ${qv(((EPS0 * A * v) / d) ** 2 / (2 * EPS0 * A), "N")}$. ✓`,
        `$Q = CV = ${qv((EPS0 * A * v) / d, "C")}$，$\\frac{Q^2}{2\\varepsilon_0A} = ${qv(((EPS0 * A * v) / d) ** 2 / (2 * EPS0 * A), "N")}$。✓`,
      ),
    };
  },
);

/** forcesOnCapacitorPlates teaches the attraction of capacitor plates at fixed charge and fixed voltage, and the work to separate them. */
export const forcesOnCapacitorPlates: TopicDef = {
  id: "forces-on-capacitor-plates",
  title: t("Work and Force on Capacitor Plates", "电容器极板上的功与力"),
  summary: t(
    "Find the work to pull capacitor plates apart with the charge fixed and with the voltage fixed, tracing the energy the battery takes in, and the force ε₀AV²/2d² at a fixed voltage.",
    "求电荷不变和电压不变时拉开电容器两板所做的功（追踪电池吸收的能量），以及电压一定时的力 ε₀AV²/2d²。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["capacitance-of-capacitors"],
  encompasses: [],
  intro: t(
    `Opposite charges attract, so the plates of a charged capacitor pull on each other. The force is tiny for an ordinary capacitor, but it is what moves the diaphragm of a capacitive microphone and the needle of an electrostatic voltmeter.

Working it out needs care: a plate does not push on itself, and whether the charge or the voltage stays fixed changes the answer.

In this lesson you find the work to pull the plates apart with the charge fixed and with the voltage fixed, and the force when a battery holds the voltage.`,
    `异号电荷相吸，所以带电电容器的两板相互拉扯。普通电容器的这个力很小，但电容式传声器的振膜和静电电压表的指针正是靠它运动的。

计算它要小心：板不会推自己，而电荷不变还是电压不变，答案也不同。

这节课求电荷不变和电压不变时拉开两板所做的功，以及电池维持电压时的力。`,
  ),
  knowledgePoints: [pullApartKP, heldKP, voltForceKP],
};

// Temperature dependence of resistance

/** Conductor is a material in both locales with its temperature coefficient of resistivity at 20 °C, per °C. */
interface Conductor {
  readonly en: string;
  readonly zh: string;
  readonly alpha: number;
}

/** conductors are materials with their temperature coefficients of resistivity at 20 °C (OpenStax University Physics, Table 9.1). */
const conductors: readonly Conductor[] = [
  { en: "copper", zh: "铜", alpha: 3.9e-3 },
  { en: "aluminium", zh: "铝", alpha: 3.9e-3 },
  { en: "tungsten", zh: "钨", alpha: 4.5e-3 },
  { en: "platinum", zh: "铂", alpha: 3.93e-3 },
  { en: "iron", zh: "铁", alpha: 5e-3 },
  { en: "silver", zh: "银", alpha: 3.8e-3 },
  { en: "gold", zh: "金", alpha: 3.4e-3 },
  { en: "nichrome", zh: "镍铬合金", alpha: 0.4e-3 },
  { en: "carbon", zh: "碳", alpha: -0.5e-3 },
];

/** conductorAt is the conductor at index i, wrapping round. */
const conductorAt = (i: number): Conductor => conductors[i % conductors.length] ?? { en: "copper", zh: "铜", alpha: 3.9e-3 };

/** alphaTex writes a temperature coefficient as LaTeX in units of 10⁻³ per °C. */
const alphaTex = (a: number): string => `${sh(a * 1000)} \\times 10^{-3}\\ (°\\mathrm{C})^{-1}`;

const tempIntro = t(
  `The resistance of a conductor changes with temperature. Over a moderate range it changes linearly:

$$R = R_0\\left[1 + \\alpha(T - T_0)\\right]$$

with $R_0$ the resistance at $T_0 = 20\\ °\\mathrm{C}$ and $\\alpha$ the **temperature coefficient of resistivity**. Metals have $\\alpha > 0$: hotter atoms vibrate more and scatter the electrons more often. Carbon and semiconductors have $\\alpha < 0$; alloys such as nichrome change very little. Some values at $20\\ °\\mathrm{C}$:

| Material | $\\alpha$ ($10^{-3}\\ (°\\mathrm{C})^{-1}$) |
| :--- | ---: |
| copper, aluminium | 3.9 |
| silver | 3.8 |
| platinum | 3.93 |
| tungsten | 4.5 |
| iron | 5.0 |
| nichrome | 0.4 |
| carbon | −0.5 |`,
  `导体的电阻随温度变化。在不太大的范围内，它线性变化：

$$R = R_0\\left[1 + \\alpha(T - T_0)\\right]$$

其中 $R_0$ 是 $T_0 = 20\\ °\\mathrm{C}$ 时的电阻，$\\alpha$ 是**电阻率温度系数**。金属的 $\\alpha > 0$：原子越热振动越剧烈，越频繁地散射电子。碳和半导体的 $\\alpha < 0$；镍铬合金等合金变化很小。$20\\ °\\mathrm{C}$ 时的一些数值：

| 材料 | $\\alpha$（$10^{-3}\\ (°\\mathrm{C})^{-1}$） |
| :--- | ---: |
| 铜、铝 | 3.9 |
| 银 | 3.8 |
| 铂 | 3.93 |
| 钨 | 4.5 |
| 铁 | 5.0 |
| 镍铬合金 | 0.4 |
| 碳 | −0.5 |`,
);

/** hotCases are a conductor's index, its resistance at 20 °C in Ω, and a temperature in °C. */
const hotCases: readonly (readonly [number, number, number])[] = [
  [0, 10, 80],
  [1, 2.5, 150],
  [2, 20, 1000],
  [3, 100, 350],
  [4, 5, -40],
  [5, 50, 120],
  [6, 8, 200],
  [7, 40, 600],
  [8, 220, 400],
  [0, 0.5, -20],
  [3, 25, 0],
  [4, 12, 500],
];

const hotKP = quantityKP(
  "resistance-at-another-temperature",
  t("Resistance at another temperature", "另一温度下的电阻"),
  both(
    tempIntro,
    `Multiply the change in temperature from $20\\ °\\mathrm{C}$ by $\\alpha$, add 1, and multiply by $R_0$.

> **Watch out.** Use the change $T - 20\\ °\\mathrm{C}$, not the temperature itself.`,
    `把相对于 $20\\ °\\mathrm{C}$ 的温度变化乘以 $\\alpha$，加 1，再乘以 $R_0$。

> **注意。** 要用温度变化 $T - 20\\ °\\mathrm{C}$，不是温度本身。`,
  ),
  hotCases,
  ([i, r0, temp]) => {
    const m = conductorAt(i);
    const r = r0 * (1 + m.alpha * (temp - 20));
    return {
      prompt: t(
        `A ${m.en} resistor ($\\alpha = ${alphaTex(m.alpha)}$) has resistance $${r0}\\ \\Omega$ at $20\\ °\\mathrm{C}$. What is its resistance at $${temp}\\ °\\mathrm{C}$?`,
        `一个${m.zh}电阻（$\\alpha = ${alphaTex(m.alpha)}$）在 $20\\ °\\mathrm{C}$ 时阻值为 $${r0}\\ \\Omega$。它在 $${temp}\\ °\\mathrm{C}$ 时的阻值是多少？`,
      ),
      answer: r,
      unit: "Ω",
      mistakes: [
        miss(r0 * (1 + m.alpha * temp), "Measure the change from 20 °C, where R₀ was taken.", "要从测得 R₀ 的 20 °C 起算温度变化。"),
        miss(r0 * m.alpha * (temp - 20), "That is only the change in resistance; add it to R₀.", "这只是电阻的变化量；要加上 R₀。"),
        miss(
          r0 * (1 - m.alpha * (temp - 20)),
          m.alpha > 0
            ? "For a metal the resistance rises with temperature."
            : "With α < 0 the resistance falls as it warms; keep the sign of α.",
          m.alpha > 0 ? "金属的电阻随温度升高而增大。" : "α < 0 时电阻随温度升高而减小；保留 α 的符号。",
        ),
      ],
      reason: t(
        `$$R = ${r0} \\times \\left[1 + ${sh(m.alpha)} \\times (${temp} - 20)\\right] = ${qv(r, "Ω")}$$`,
        `$$R = ${r0} \\times \\left[1 + ${sh(m.alpha)} \\times (${temp} - 20)\\right] = ${qv(r, "Ω")}$$`,
      ),
      check: t(
        `The resistance ${r > r0 ? "rose" : "fell"} by $${sh(Math.abs((r / r0 - 1) * 100))}\\%$ over $${temp - 20}\\ °\\mathrm{C}$. ✓`,
        `在 $${temp - 20}\\ °\\mathrm{C}$ 的变化中电阻${r > r0 ? "增大" : "减小"}了 $${sh(Math.abs((r / r0 - 1) * 100))}\\%$。✓`,
      ),
    };
  },
);

/** thermoCases are a conductor's index, its resistance at 20 °C in Ω, and its measured resistance in Ω. */
const thermoCases: readonly (readonly [number, number, number])[] = [
  [3, 100, 138.5],
  [3, 100, 92],
  [3, 25, 40],
  [0, 50, 60],
  [0, 10, 8.5],
  [5, 2, 2.6],
  [3, 1000, 1500],
  [2, 40, 52],
  [4, 15, 18],
  [3, 100, 239],
  [1, 4, 3.7],
  [6, 30, 36],
];

const thermoKP = quantityKP(
  "temperature-from-a-resistance",
  t("Temperature from a resistance", "由电阻求温度"),
  both(
    tempIntro,
    `Turned round, the rule makes a **resistance thermometer**: measure $R$ and

$$T = 20\\ °\\mathrm{C} + \\frac{1}{\\alpha}\\left(\\frac{R}{R_0} - 1\\right)$$

Platinum is used because it is stable and its $\\alpha$ is well known; a "Pt100" sensor has $100\\ \\Omega$ near room temperature.

> **Watch out.** The fraction gives the **change** from $20\\ °\\mathrm{C}$; add it on.`,
    `反过来，这个规律就成了**电阻温度计**：测出 $R$，则

$$T = 20\\ °\\mathrm{C} + \\frac{1}{\\alpha}\\left(\\frac{R}{R_0} - 1\\right)$$

用铂是因为它稳定，$\\alpha$ 也测得很准；"Pt100"传感器在室温附近的电阻约为 $100\\ \\Omega$。

> **注意。** 分式给出的是相对于 $20\\ °\\mathrm{C}$ 的**变化**；要加上 20。`,
  ),
  thermoCases,
  ([i, r0, r]) => {
    const m = conductorAt(i);
    const temp = 20 + (r / r0 - 1) / m.alpha;
    return {
      prompt: t(
        `A ${m.en} wire ($\\alpha = ${alphaTex(m.alpha)}$) used as a thermometer has resistance $${r0}\\ \\Omega$ at $20\\ °\\mathrm{C}$. What is the temperature when its resistance is $${r}\\ \\Omega$?`,
        `用作温度计的${m.zh}丝（$\\alpha = ${alphaTex(m.alpha)}$）在 $20\\ °\\mathrm{C}$ 时电阻为 $${r0}\\ \\Omega$。它的电阻为 $${r}\\ \\Omega$ 时温度是多少？`,
      ),
      answer: temp,
      unit: "°C",
      mistakes: [
        miss(temp - 20, "That is the change from 20 °C; add 20 °C.", "这是相对于 20 °C 的变化；要加上 20 °C。"),
        miss(20 + (r - r0) / m.alpha, "Divide the change in resistance by R₀ before dividing by α.", "先把电阻变化除以 R₀，再除以 α。"),
        miss(20 + r / r0 / m.alpha, "Subtract 1: the fraction R/R₀ − 1 is the relative change.", "要减去 1：R/R₀ − 1 才是相对变化。"),
      ],
      reason: t(
        `$$T = 20 + \\frac{1}{${sh(m.alpha)}}\\left(\\frac{${r}}{${r0}} - 1\\right) = ${qv(temp, "°C")}$$`,
        `$$T = 20 + \\frac{1}{${sh(m.alpha)}}\\left(\\frac{${r}}{${r0}} - 1\\right) = ${qv(temp, "°C")}$$`,
      ),
      check: t(
        `At $${qv(temp, "°C")}$, $R = ${r0}\\left[1 + ${sh(m.alpha)} \\times ${sh(temp - 20)}\\right] = ${qv(r0 * (1 + m.alpha * (temp - 20)), "Ω")}$. ✓`,
        `在 $${qv(temp, "°C")}$ 时，$R = ${r0}\\left[1 + ${sh(m.alpha)} \\times ${sh(temp - 20)}\\right] = ${qv(r0 * (1 + m.alpha * (temp - 20)), "Ω")}$。✓`,
      ),
    };
  },
);

/** bulbCases are the rated power in W and voltage in V of a tungsten lamp, and the temperature of its filament when lit in °C. */
const bulbCases: readonly (readonly [number, number, number])[] = [
  [60, 120, 2500],
  [100, 230, 2700],
  [40, 220, 2400],
  [25, 120, 2300],
  [75, 230, 2600],
  [150, 120, 2800],
  [60, 230, 2500],
  [5, 12, 2200],
  [21, 12, 2400],
  [100, 120, 2700],
  [10, 6, 2100],
  [200, 230, 2900],
];

const bulbKP = quantityKP(
  "resistance-of-a-cold-filament",
  t("The resistance of a cold filament", "冷灯丝的电阻"),
  both(
    tempIntro,
    `A lamp's rating gives its **hot** resistance, $R_{\\text{hot}} = \\frac{V^2}{P}$. Treating tungsten's $\\alpha$ as constant up to the working temperature, which is rough but customary, the cold filament has

$$R_{\\text{cold}} = \\frac{R_{\\text{hot}}}{1 + \\alpha(T - 20\\ °\\mathrm{C})}$$

so for an instant after switching on, a current many times the working one flows. That surge is why bulbs usually fail as they are switched on.

> **Watch out.** The rating describes the lamp when lit; the cold resistance is much **smaller**.`,
    `灯泡的额定值给出的是它**热态**的电阻，$R_{\\text{热}} = \\frac{V^2}{P}$。把钨的 $\\alpha$ 视为一直到工作温度都不变（这很粗略，但是惯常做法），冷灯丝的电阻为

$$R_{\\text{冷}} = \\frac{R_{\\text{热}}}{1 + \\alpha(T - 20\\ °\\mathrm{C})}$$

所以刚接通的一瞬间，流过的电流是工作电流的好多倍。这一冲击正是灯泡常在开灯时烧坏的原因。

> **注意。** 额定值描述的是点亮时的灯泡；冷态电阻要**小**得多。`,
  ),
  bulbCases,
  ([p, v, temp]) => {
    const alpha = 4.5e-3;
    const hot = (v * v) / p;
    const cold = hot / (1 + alpha * (temp - 20));
    return {
      prompt: t(
        `A $${p}\\ \\mathrm{W}$, $${v}\\ \\mathrm{V}$ lamp has a tungsten filament ($\\alpha = ${alphaTex(alpha)}$) that runs at $${temp}\\ °\\mathrm{C}$. Taking $\\alpha$ as constant, what is the filament's resistance at $20\\ °\\mathrm{C}$?`,
        `一个 $${p}\\ \\mathrm{W}$、$${v}\\ \\mathrm{V}$ 的灯泡，钨丝（$\\alpha = ${alphaTex(alpha)}$）工作温度为 $${temp}\\ °\\mathrm{C}$。把 $\\alpha$ 视为常量，灯丝在 $20\\ °\\mathrm{C}$ 时的电阻是多少？`,
      ),
      answer: cold,
      unit: "Ω",
      mistakes: [
        miss(hot, "V²/P is the resistance when lit; the cold filament resists much less.", "V²/P 是点亮时的电阻；冷灯丝的电阻小得多。"),
        miss(
          hot * (1 + alpha * (temp - 20)),
          "The filament is hotter when lit, so its cold resistance is smaller: divide.",
          "灯丝点亮时更热，所以冷态电阻更小：要除。",
        ),
        miss(v / p, "The hot resistance is V²/P, not V/P.", "热态电阻是 V²/P，不是 V/P。"),
      ],
      reason: t(
        `$$R_{\\text{hot}} = \\frac{${v}^2}{${p}} = ${qv(hot, "Ω")}, \\qquad R_{\\text{cold}} = \\frac{${sh(hot)}}{1 + 4.5 \\times 10^{-3} \\times ${temp - 20}} = ${qv(cold, "Ω")}$$`,
        `$$R_{\\text{热}} = \\frac{${v}^2}{${p}} = ${qv(hot, "Ω")}, \\qquad R_{\\text{冷}} = \\frac{${sh(hot)}}{1 + 4.5 \\times 10^{-3} \\times ${temp - 20}} = ${qv(cold, "Ω")}$$`,
      ),
      check: t(
        `At switch-on the current is $${sh(hot / cold)}$ times the working current $\\frac{P}{V} = ${qv(p / v, "A")}$. ✓`,
        `接通瞬间的电流是工作电流 $\\frac{P}{V} = ${qv(p / v, "A")}$ 的 $${sh(hot / cold)}$ 倍。✓`,
      ),
    };
  },
);

/** temperatureDependenceOfResistance teaches how resistance changes with temperature, resistance thermometers and cold filaments. */
export const temperatureDependenceOfResistance: TopicDef = {
  id: "temperature-dependence-of-resistance",
  title: t("Temperature Dependence of Resistance", "电阻与温度的关系"),
  summary: t(
    "Use R = R₀[1 + α(T − T₀)] to find a resistance at another temperature, a temperature from a resistance thermometer, and the resistance of a lamp filament when cold.",
    "用 R = R₀[1 + α(T − T₀)] 求另一温度下的电阻、由电阻温度计求温度，以及灯丝冷态时的电阻。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["resistivity"],
  encompasses: [],
  intro: t(
    `Warm a copper wire and its resistance rises; warm a piece of carbon and it falls. The change is small for each degree but large over hundreds, as in the filament of a lamp.

The same rule that makes this a nuisance makes it useful: a platinum wire whose resistance you can measure is an accurate thermometer.

In this lesson you find a resistance at another temperature, a temperature from a resistance, and the resistance of a cold filament.`,
    `把铜线加热，它的电阻增大；把一块碳加热，电阻反而减小。每升高一度变化很小，但升高几百度时就很大，比如灯泡的灯丝。

使这件事令人头疼的规律也使它有用：一根能测出电阻的铂丝就是一支精确的温度计。

这节课求另一温度下的电阻，由电阻求温度，并求冷灯丝的电阻。`,
  ),
  knowledgePoints: [hotKP, thermoKP, bulbKP],
};

// Helical motion in a magnetic field

/** Particle is a charged particle in both locales with its charge and mass in SI units. */
interface Particle {
  readonly en: string;
  readonly zh: string;
  readonly q: number;
  readonly m: number;
}

/** electron and proton are the particles of the helix problems. */
const electron: Particle = { en: "an electron", zh: "电子", q: E_C, m: M_E };
const proton: Particle = { en: "a proton", zh: "质子", q: E_C, m: M_P };

const helixIntro = t(
  `A charge moving at an angle $\\theta$ to a uniform magnetic field has two parts to its velocity. The part along the field, $v_\\parallel = v\\cos\\theta$, feels no force and stays the same. The part across it, $v_\\perp = v\\sin\\theta$, is turned in a circle. Together they trace a **helix** wound round the field lines, with

$$r = \\frac{mv_\\perp}{|q|B}, \\qquad T = \\frac{2\\pi m}{|q|B}, \\qquad p = v_\\parallel T = \\frac{2\\pi mv_\\parallel}{|q|B}$$

where $p$, the **pitch**, is the distance moved along the field in one turn. Take $e = 1.602 \\times 10^{-19}\\ \\mathrm{C}$, $m_e = 9.109 \\times 10^{-31}\\ \\mathrm{kg}$ and $m_p = 1.673 \\times 10^{-27}\\ \\mathrm{kg}$.`,
  `以与匀强磁场成 $\\theta$ 角运动的电荷，其速度有两部分。沿磁场的部分 $v_\\parallel = v\\cos\\theta$ 不受力，保持不变。垂直于磁场的部分 $v_\\perp = v\\sin\\theta$ 被转成圆周运动。两者合起来描出一条绕着磁感线的**螺旋线**，其中

$$r = \\frac{mv_\\perp}{|q|B}, \\qquad T = \\frac{2\\pi m}{|q|B}, \\qquad p = v_\\parallel T = \\frac{2\\pi mv_\\parallel}{|q|B}$$

$p$ 叫**螺距**，是转一圈沿磁场方向前进的距离。取 $e = 1.602 \\times 10^{-19}\\ \\mathrm{C}$，$m_e = 9.109 \\times 10^{-31}\\ \\mathrm{kg}$，$m_p = 1.673 \\times 10^{-27}\\ \\mathrm{kg}$。`,
);

/** helixCases are a particle, its speed in m/s, its angle to the field in degrees and the field in mT. */
const helixCases: readonly (readonly [Particle, number, number, number])[] = [
  [electron, 2e6, 30, 1],
  [proton, 5e5, 60, 200],
  [electron, 5e6, 45, 2],
  [proton, 1e6, 20, 500],
  [electron, 1e7, 70, 10],
  [proton, 3e5, 50, 100],
  [electron, 8e5, 15, 0.5],
  [proton, 2e6, 75, 800],
  [electron, 3e6, 85, 5],
  [proton, 4e5, 35, 50],
  [electron, 6e6, 25, 3],
  [proton, 1.5e6, 40, 300],
];

/** sciTex writes a speed such as 2e6 as LaTeX. */
const sciTex = (v: number): string => sh(v);

const radiusKP = quantityKP(
  "radius-of-a-helix",
  t("The radius of a helix", "螺旋线的半径"),
  both(
    helixIntro,
    `Only the part of the velocity across the field enters the radius:

$$r = \\frac{mv\\sin\\theta}{|q|B}$$

> **Watch out.** Using the whole speed $v$ gives the radius of a charge moving straight across the field.`,
    `只有垂直于磁场的速度分量决定半径：

$$r = \\frac{mv\\sin\\theta}{|q|B}$$

> **注意。** 用整个速度 $v$ 得到的是垂直于磁场运动的电荷的半径。`,
  ),
  helixCases,
  ([pa, v, ang, bmt]) => {
    const B = bmt * 1e-3;
    const s = Math.sin((ang * Math.PI) / 180);
    const c = Math.cos((ang * Math.PI) / 180);
    const r = (pa.m * v * s) / (pa.q * B);
    return {
      prompt: t(
        `${pa.en === "an electron" ? "An electron" : "A proton"} moves at $${sciTex(v)}\\ \\mathrm{m/s}$ at $${ang}°$ to a uniform magnetic field of $${bmt}\\ \\mathrm{mT}$. What is the radius of its helical path?`,
        `一个${pa.zh}以 $${sciTex(v)}\\ \\mathrm{m/s}$ 的速度、与 $${bmt}\\ \\mathrm{mT}$ 的匀强磁场成 $${ang}°$ 角运动。它的螺旋轨迹半径是多少？`,
      ),
      answer: r * 1000,
      unit: "mm",
      mistakes: [
        miss(
          ((pa.m * v) / (pa.q * B)) * 1000,
          "Only the component across the field, v sin θ, turns in the circle.",
          "只有垂直于磁场的分量 v sin θ 做圆周运动。",
        ),
        miss(
          ((pa.m * v * c) / (pa.q * B)) * 1000,
          "The component along the field is v cos θ; the one across it, which sets the radius, is v sin θ.",
          "沿磁场的分量是 v cos θ；决定半径的垂直分量是 v sin θ。",
        ),
        miss(
          ((2 * Math.PI * pa.m * v * c) / (pa.q * B)) * 1000,
          "That is the pitch, the distance along the field per turn, not the radius.",
          "这是螺距，即每圈沿磁场前进的距离，不是半径。",
        ),
      ],
      reason: t(
        `$$r = \\frac{${sh(pa.m, 4)} \\times ${sciTex(v)} \\times \\sin ${ang}°}{1.602 \\times 10^{-19} \\times ${sh(B)}} = ${qv(r, "m")} = ${qv(r * 1000, "mm")}$$`,
        `$$r = \\frac{${sh(pa.m, 4)} \\times ${sciTex(v)} \\times \\sin ${ang}°}{1.602 \\times 10^{-19} \\times ${sh(B)}} = ${qv(r, "m")} = ${qv(r * 1000, "mm")}$$`,
      ),
      check: t(
        `It is smaller than the radius $${qv(((pa.m * v) / (pa.q * B)) * 1000, "mm")}$ for motion straight across the field. ✓`,
        `它小于垂直于磁场运动时的半径 $${qv(((pa.m * v) / (pa.q * B)) * 1000, "mm")}$。✓`,
      ),
    };
  },
);

/** pitchCases are a particle, its speed in m/s, its angle to the field in degrees and the field in mT. */
const pitchCases: readonly (readonly [Particle, number, number, number])[] = [
  [electron, 3e6, 30, 2],
  [proton, 4e5, 45, 100],
  [electron, 1e6, 60, 0.5],
  [proton, 2e6, 10, 400],
  [electron, 8e6, 20, 5],
  [proton, 6e5, 70, 150],
  [electron, 2e6, 80, 1],
  [proton, 1e6, 35, 250],
  [electron, 5e5, 50, 0.2],
  [proton, 3e6, 25, 1000],
  [electron, 4e6, 40, 4],
  [proton, 8e5, 55, 80],
];

const pitchKP = quantityKP(
  "pitch-of-a-helix",
  t("The pitch of a helix", "螺旋线的螺距"),
  both(
    helixIntro,
    `The period $T = \\frac{2\\pi m}{|q|B}$ does not depend on the speed, and in one period the charge drifts along the field by

$$p = v\\cos\\theta \\cdot \\frac{2\\pi m}{|q|B}$$

> **Watch out.** The pitch uses the component **along** the field; the radius uses the one across it.`,
    `周期 $T = \\frac{2\\pi m}{|q|B}$ 与速度无关，一个周期内电荷沿磁场方向前进

$$p = v\\cos\\theta \\cdot \\frac{2\\pi m}{|q|B}$$

> **注意。** 螺距用的是**沿**磁场的分量；半径用的是垂直分量。`,
  ),
  pitchCases,
  ([pa, v, ang, bmt]) => {
    const B = bmt * 1e-3;
    const s = Math.sin((ang * Math.PI) / 180);
    const c = Math.cos((ang * Math.PI) / 180);
    const T = (2 * Math.PI * pa.m) / (pa.q * B);
    const p = v * c * T;
    return {
      prompt: t(
        `${pa.en === "an electron" ? "An electron" : "A proton"} enters a uniform magnetic field of $${bmt}\\ \\mathrm{mT}$ at $${sciTex(v)}\\ \\mathrm{m/s}$, at $${ang}°$ to the field. What is the pitch of its helix?`,
        `一个${pa.zh}以 $${sciTex(v)}\\ \\mathrm{m/s}$ 的速度、与磁场成 $${ang}°$ 角进入 $${bmt}\\ \\mathrm{mT}$ 的匀强磁场。它的螺旋线螺距是多少？`,
      ),
      answer: p * 1000,
      unit: "mm",
      mistakes: [
        miss(
          v * s * T * 1000,
          "The pitch is the drift along the field, v cos θ per second; v sin θ is the part across it.",
          "螺距是沿磁场的漂移，每秒 v cos θ；v sin θ 是垂直分量。",
        ),
        miss(v * T * 1000, "Only the component along the field carries the charge forward.", "只有沿磁场的分量使电荷前进。"),
        miss(((pa.m * v * c) / (pa.q * B)) * 1000, "In one turn the time is 2πm/qB; keep the 2π.", "转一圈的时间是 2πm/qB；不要丢掉 2π。"),
      ],
      reason: t(
        `$$T = \\frac{2\\pi \\times ${sh(pa.m, 4)}}{1.602 \\times 10^{-19} \\times ${sh(B)}} = ${qv(T, "s")}, \\qquad p = ${sciTex(v)} \\times \\cos ${ang}° \\times ${sh(T)} = ${qv(p * 1000, "mm")}$$`,
        `$$T = \\frac{2\\pi \\times ${sh(pa.m, 4)}}{1.602 \\times 10^{-19} \\times ${sh(B)}} = ${qv(T, "s")}, \\qquad p = ${sciTex(v)} \\times \\cos ${ang}° \\times ${sh(T)} = ${qv(p * 1000, "mm")}$$`,
      ),
      check: t(
        `The ratio of pitch to circumference is $\\frac{p}{2\\pi r} = \\frac{v_\\parallel}{v_\\perp} = \\cot ${ang}° = ${sh(c / s)}$. ✓`,
        `螺距与周长之比为 $\\frac{p}{2\\pi r} = \\frac{v_\\parallel}{v_\\perp} = \\cot ${ang}° = ${sh(c / s)}$。✓`,
      ),
    };
  },
);

/** angleCases are the measured radius and pitch of a helix in mm. */
const angleCases: readonly (readonly [number, number])[] = [
  [2, 30],
  [5, 10],
  [1.5, 40],
  [8, 8],
  [3, 60],
  [10, 25],
  [0.8, 10],
  [4, 90],
  [6, 20],
  [12, 50],
  [2.5, 4],
  [7, 35],
];

const angleKP = quantityKP(
  "angle-of-a-helix-from-its-shape",
  t("The angle of entry from the shape of a helix", "由螺旋线形状求入射角"),
  both(
    helixIntro,
    `In one turn the charge goes once round a circle, $2\\pi r$, at $v_\\perp$, and moves $p$ along the field at $v_\\parallel$, in the same time. So

$$\\tan\\theta = \\frac{v_\\perp}{v_\\parallel} = \\frac{2\\pi r}{p}$$

which gives the angle to the field without knowing the charge, the mass or the field.

> **Watch out.** Compare the pitch with the **circumference** $2\\pi r$, not with the radius.`,
    `转一圈时，电荷以 $v_\\perp$ 走过一个圆周 $2\\pi r$，同时以 $v_\\parallel$ 沿磁场前进 $p$，用时相同。所以

$$\\tan\\theta = \\frac{v_\\perp}{v_\\parallel} = \\frac{2\\pi r}{p}$$

无需知道电荷、质量或磁场，就能求出与磁场的夹角。

> **注意。** 要把螺距与**周长** $2\\pi r$ 比较，而不是与半径比较。`,
  ),
  angleCases,
  ([r, p]) => {
    const ang = (Math.atan((2 * Math.PI * r) / p) * 180) / Math.PI;
    return {
      prompt: t(
        `A charged particle in a uniform magnetic field moves on a helix of radius $${r}\\ \\mathrm{mm}$ and pitch $${p}\\ \\mathrm{mm}$. At what angle to the field is it moving?`,
        `一个带电粒子在匀强磁场中沿半径 $${r}\\ \\mathrm{mm}$、螺距 $${p}\\ \\mathrm{mm}$ 的螺旋线运动。它的运动方向与磁场成多大角度？`,
      ),
      answer: ang,
      unit: "°",
      mistakes: [
        miss(
          (Math.atan(r / p) * 180) / Math.PI,
          "In one turn it goes round the circumference 2πr, not the radius r.",
          "转一圈走过的是周长 2πr，不是半径 r。",
        ),
        miss(
          90 - ang,
          "tan θ = v⊥/v∥ = 2πr/p measures the angle from the field; its complement is the angle from the plane across it.",
          "tan θ = v⊥/v∥ = 2πr/p 是与磁场的夹角；它的余角是与垂直平面的夹角。",
        ),
        miss(
          (Math.atan(p / r) * 180) / Math.PI,
          "Put the distance round the circle, 2πr, over the pitch p.",
          "要用圆周距离 2πr 除以螺距 p。",
        ),
      ],
      reason: t(
        `$$\\tan\\theta = \\frac{2\\pi \\times ${r}}{${p}} = ${sh((2 * Math.PI * r) / p)}, \\qquad \\theta = ${qv(ang, "°")}$$`,
        `$$\\tan\\theta = \\frac{2\\pi \\times ${r}}{${p}} = ${sh((2 * Math.PI * r) / p)}, \\qquad \\theta = ${qv(ang, "°")}$$`,
      ),
      check: t(
        `${(2 * Math.PI * r) / p > 1 ? "The circumference is longer than the pitch, so the motion is mostly across the field and θ exceeds 45°." : "The pitch is longer than the circumference, so the motion is mostly along the field and θ is below 45°."} ✓`,
        `${(2 * Math.PI * r) / p > 1 ? "周长大于螺距，运动主要垂直于磁场，θ 大于 45°。" : "螺距大于周长，运动主要沿着磁场，θ 小于 45°。"}✓`,
      ),
    };
  },
);

/** helicalMotionInAMagneticField teaches the radius, pitch and angle of a charge's helix in a uniform magnetic field. */
export const helicalMotionInAMagneticField: TopicDef = {
  id: "helical-motion-in-a-magnetic-field",
  title: t("Helical Motion in a Magnetic Field", "磁场中的螺旋运动"),
  summary: t(
    "Split a charge's velocity along and across a uniform magnetic field to find the radius and pitch of its helix, and its angle to the field from the helix's shape.",
    "把电荷的速度分解为沿磁场和垂直磁场两部分，求螺旋线的半径和螺距，并由螺旋线的形状求它与磁场的夹角。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["circular-motion-in-a-magnetic-field"],
  encompasses: [],
  intro: t(
    `A charge that enters a magnetic field straight across it goes round in a circle. One that enters at any other angle also drifts along the field as it circles, tracing a helix like the thread of a screw.

That is how charged particles from the Sun spiral along the Earth's field lines down to the poles, where they light the aurora.

In this lesson you find the radius and the pitch of a helix, and the angle at which the charge moves from the shape of its path.`,
    `垂直进入磁场的电荷做圆周运动。以其他角度进入的电荷一边转圈一边沿磁场漂移，描出一条像螺纹那样的螺旋线。

来自太阳的带电粒子就是这样沿地球磁感线螺旋而下到达两极，点亮极光的。

这节课求螺旋线的半径和螺距，并由轨迹形状求电荷运动的角度。`,
  ),
  knowledgePoints: [radiusKP, pitchKP, angleKP],
};

// Helmholtz coils

const helmholtzIntro = t(
  `A circular coil of $N$ turns and radius $R$ carrying current $I$ makes, on its axis a distance $x$ from its centre, the field

$$B = \\frac{\\mu_0NIR^2}{2(R^2 + x^2)^{3/2}}$$

**Helmholtz coils** are two such coils on the same axis, a distance $R$ apart, with the same current in the same sense. Midway between them each is at $x = \\frac{R}{2}$, and their fields add to

$$B = \\left(\\frac{4}{5}\\right)^{3/2}\\frac{\\mu_0NI}{R} \\approx 0.716\\,\\frac{\\mu_0NI}{R}$$

At that spacing the field is remarkably even over the middle region, which is why physics labs use the pair to make a known, uniform field. Take ${mu0Tex}.`,
  `一个 $N$ 匝、半径为 $R$、通有电流 $I$ 的圆形线圈，在轴线上距中心 $x$ 处产生的磁场为

$$B = \\frac{\\mu_0NIR^2}{2(R^2 + x^2)^{3/2}}$$

**亥姆霍兹线圈**是同轴放置、相距 $R$、通有同向等大电流的两个这样的线圈。在它们正中间，每个线圈都处于 $x = \\frac{R}{2}$ 处，磁场相加为

$$B = \\left(\\frac{4}{5}\\right)^{3/2}\\frac{\\mu_0NI}{R} \\approx 0.716\\,\\frac{\\mu_0NI}{R}$$

在这个间距下，中部区域的磁场非常均匀，所以物理实验室用这对线圈产生已知的匀强磁场。取 ${mu0Tex}。`,
);

/** HH is (4/5)^{3/2}, the factor of the field midway between Helmholtz coils. */
const HH = 0.8 ** 1.5;

/** midCases are the turns of each coil, their radius in cm and the current in A. */
const midCases: readonly (readonly [number, number, number])[] = [
  [100, 15, 1],
  [130, 15, 2],
  [50, 10, 0.5],
  [200, 20, 1.5],
  [320, 25, 0.8],
  [20, 5, 3],
  [154, 20, 1.2],
  [80, 12, 2.5],
  [500, 30, 0.6],
  [10, 8, 5],
  [250, 18, 0.6],
  [60, 6, 1.8],
];

const midKP = quantityKP(
  "field-midway-between-helmholtz-coils",
  t("The field midway between Helmholtz coils", "亥姆霍兹线圈中点的磁场"),
  both(
    helmholtzIntro,
    `Each coil gives $\\frac{\\mu_0NIR^2}{2(5R^2/4)^{3/2}}$ at the midpoint, and the two add.

> **Watch out.** The midpoint is not at a coil's centre: each coil gives less than $\\frac{\\mu_0NI}{2R}$ there.`,
    `每个线圈在中点产生 $\\frac{\\mu_0NIR^2}{2(5R^2/4)^{3/2}}$，两者相加。

> **注意。** 中点不在线圈的中心：每个线圈在那里产生的磁场小于 $\\frac{\\mu_0NI}{2R}$。`,
  ),
  midCases,
  ([n, rcm, i]) => {
    const R = rcm / 100;
    const b = (HH * MU0 * n * i) / R;
    return {
      prompt: t(
        `Helmholtz coils of radius $${rcm}\\ \\mathrm{cm}$ have $${n}$ turns each and carry $${i}\\ \\mathrm{A}$. What is the magnetic field midway between them? (${mu0Tex}.)`,
        `半径 $${rcm}\\ \\mathrm{cm}$ 的亥姆霍兹线圈每个 $${n}$ 匝，通有 $${i}\\ \\mathrm{A}$ 的电流。两线圈正中间的磁场是多少？（${mu0Tex}。）`,
      ),
      answer: b * 1000,
      unit: "mT",
      mistakes: [
        miss(
          ((MU0 * n * i) / R) * 1000,
          "Each coil gives μ₀NI/2R only at its own centre; at R/2 along the axis its field is smaller.",
          "每个线圈只在自己中心处产生 μ₀NI/2R；在轴线上 R/2 处磁场更小。",
        ),
        miss(
          ((HH * MU0 * n * i) / (2 * R)) * 1000,
          "Both coils contribute equally at the midpoint: add the two.",
          "两个线圈在中点的贡献相等：要把两者相加。",
        ),
        miss(
          ((MU0 * n * i) / (2 * R)) * 1000,
          "That is one coil at its own centre; the midpoint gets both coils, each at a distance R/2.",
          "这是一个线圈在自身中心的磁场；中点受两个线圈作用，各相距 R/2。",
        ),
      ],
      reason: t(
        `$$B = 0.716 \\times \\frac{4\\pi \\times 10^{-7} \\times ${n} \\times ${i}}{${sh(R)}} = ${qv(b, "T")} = ${qv(b * 1000, "mT")}$$`,
        `$$B = 0.716 \\times \\frac{4\\pi \\times 10^{-7} \\times ${n} \\times ${i}}{${sh(R)}} = ${qv(b, "T")} = ${qv(b * 1000, "mT")}$$`,
      ),
      check: t(
        `Each coil gives $${qv((b / 2) * 1000, "mT")}$, which is $0.716$ of its value at its own centre, $${qv(((MU0 * n * i) / (2 * R)) * 1000, "mT")}$. ✓`,
        `每个线圈产生 $${qv((b / 2) * 1000, "mT")}$，是它在自身中心处的值 $${qv(((MU0 * n * i) / (2 * R)) * 1000, "mT")}$ 的 $0.716$ 倍。✓`,
      ),
    };
  },
);

/** cancelCases are a field to make in µT, the turns of each coil and their radius in cm. */
const cancelCases: readonly (readonly [number, number, number])[] = [
  [50, 100, 15],
  [30, 50, 10],
  [45, 200, 25],
  [60, 80, 12],
  [25, 20, 5],
  [100, 150, 20],
  [500, 320, 15],
  [40, 30, 8],
  [1000, 400, 20],
  [55, 10, 30],
  [200, 130, 15],
  [35, 60, 18],
];

const cancelKP = quantityKP(
  "current-for-a-helmholtz-field",
  t("The current for a chosen Helmholtz field", "产生指定亥姆霍兹磁场所需的电流"),
  both(
    helmholtzIntro,
    `To make a chosen field $B$ at the centre, for example to cancel the Earth's field of about $50\\ \\mu\\mathrm{T}$ in an experiment, solve for the current:

$$I = \\frac{BR}{(4/5)^{3/2}\\mu_0N}$$

> **Watch out.** Convert $\\mu\\mathrm{T}$ to tesla and centimetres to metres before dividing.`,
    `要在中心产生指定的磁场 $B$，例如在实验中抵消约 $50\\ \\mu\\mathrm{T}$ 的地磁场，就解出电流：

$$I = \\frac{BR}{(4/5)^{3/2}\\mu_0N}$$

> **注意。** 相除之前先把 $\\mu\\mathrm{T}$ 换成特斯拉，把厘米换成米。`,
  ),
  cancelCases,
  ([but, n, rcm]) => {
    const R = rcm / 100;
    const B = but * 1e-6;
    const i = (B * R) / (HH * MU0 * n);
    return {
      prompt: t(
        `Helmholtz coils of radius $${rcm}\\ \\mathrm{cm}$ have $${n}$ turns each. What current makes a field of $${but}\\ \\mu\\mathrm{T}$ midway between them? (${mu0Tex}.)`,
        `半径 $${rcm}\\ \\mathrm{cm}$ 的亥姆霍兹线圈每个 $${n}$ 匝。要在两线圈正中间产生 $${but}\\ \\mu\\mathrm{T}$ 的磁场，需要多大的电流？（${mu0Tex}。）`,
      ),
      answer: i * 1000,
      unit: "mA",
      mistakes: [
        miss(((B * R) / (MU0 * n)) * 1000, "The midpoint field is 0.716 μ₀NI/R, not μ₀NI/R.", "中点磁场是 0.716 μ₀NI/R，不是 μ₀NI/R。"),
        miss(
          ((2 * B * R) / (HH * MU0 * n)) * 1000,
          "Both coils carry the current and both contribute; the factor 0.716 already counts the pair.",
          "两个线圈都通电流、都有贡献；因子 0.716 已经包含了两个线圈。",
        ),
        miss(
          ((2 * B * R) / (MU0 * n)) * 1000,
          "That treats the midpoint as the centre of one coil; use the pair's factor (4/5)^{3/2}.",
          "这是把中点当作一个线圈的中心；要用两线圈的因子 (4/5)^{3/2}。",
        ),
      ],
      reason: t(
        `$$I = \\frac{${but} \\times 10^{-6} \\times ${sh(R)}}{0.716 \\times 4\\pi \\times 10^{-7} \\times ${n}} = ${qv(i, "A")} = ${qv(i * 1000, "mA")}$$`,
        `$$I = \\frac{${but} \\times 10^{-6} \\times ${sh(R)}}{0.716 \\times 4\\pi \\times 10^{-7} \\times ${n}} = ${qv(i, "A")} = ${qv(i * 1000, "mA")}$$`,
      ),
      check: t(
        `$0.716 \\times \\frac{\\mu_0 \\times ${n} \\times ${sh(i)}}{${sh(R)}} = ${qv(((HH * MU0 * n * i) / R) * 1e6, "µT")}$. ✓`,
        `$0.716 \\times \\frac{\\mu_0 \\times ${n} \\times ${sh(i)}}{${sh(R)}} = ${qv(((HH * MU0 * n * i) / R) * 1e6, "µT")}$。✓`,
      ),
    };
  },
);

/** centreCases are the turns of each coil, their radius in cm and the current in A. */
const centreCases: readonly (readonly [number, number, number])[] = [
  [100, 15, 1],
  [50, 10, 2],
  [200, 20, 0.5],
  [130, 15, 1.5],
  [320, 25, 0.8],
  [20, 5, 4],
  [80, 12, 1.2],
  [400, 30, 0.3],
  [10, 6, 5],
  [150, 18, 0.9],
  [60, 8, 2.5],
  [250, 22, 0.7],
];

const centreKP = quantityKP(
  "field-at-the-centre-of-one-helmholtz-coil",
  t("The field at the centre of one Helmholtz coil", "亥姆霍兹线圈之一中心处的磁场"),
  both(
    helmholtzIntro,
    `At the centre of one coil, its own field is $\\frac{\\mu_0NI}{2R}$, and the other coil, a distance $R$ away, adds $\\frac{\\mu_0NIR^2}{2(2R^2)^{3/2}}$:

$$B = \\frac{\\mu_0NI}{2R}\\left(1 + \\frac{1}{2^{3/2}}\\right) \\approx 0.677\\,\\frac{\\mu_0NI}{R}$$

only about $5\\%$ less than at the midpoint: the field is nearly even all the way between the coils.

> **Watch out.** The far coil still contributes; it is at distance $x = R$ along the axis.`,
    `在一个线圈的中心，它自身的磁场为 $\\frac{\\mu_0NI}{2R}$，相距 $R$ 的另一个线圈再加上 $\\frac{\\mu_0NIR^2}{2(2R^2)^{3/2}}$：

$$B = \\frac{\\mu_0NI}{2R}\\left(1 + \\frac{1}{2^{3/2}}\\right) \\approx 0.677\\,\\frac{\\mu_0NI}{R}$$

只比中点小约 $5\\%$：两线圈之间的磁场几乎处处均匀。

> **注意。** 远处的线圈仍有贡献；它在轴线上距离 $x = R$ 处。`,
  ),
  centreCases,
  ([n, rcm, i]) => {
    const R = rcm / 100;
    const own = (MU0 * n * i) / (2 * R);
    const b = own * (1 + 2 ** -1.5);
    return {
      prompt: t(
        `Helmholtz coils of radius $${rcm}\\ \\mathrm{cm}$ have $${n}$ turns each and carry $${i}\\ \\mathrm{A}$. What is the magnetic field at the centre of one of the coils? (${mu0Tex}.)`,
        `半径 $${rcm}\\ \\mathrm{cm}$ 的亥姆霍兹线圈每个 $${n}$ 匝，通有 $${i}\\ \\mathrm{A}$ 的电流。其中一个线圈中心处的磁场是多少？（${mu0Tex}。）`,
      ),
      answer: b * 1000,
      unit: "mT",
      mistakes: [
        miss(own * 1000, "The other coil, a distance R away, adds its field too.", "相距 R 的另一个线圈也贡献磁场。"),
        miss(
          2 * own * 1000,
          "The far coil is a distance R away, so it gives much less than μ₀NI/2R.",
          "远处线圈相距 R，所以它的贡献远小于 μ₀NI/2R。",
        ),
        miss(
          ((HH * MU0 * n * i) / R) * 1000,
          "That is the field at the midpoint; at a coil's centre the distances are 0 and R.",
          "这是中点的磁场；在线圈中心，两个距离分别是 0 和 R。",
        ),
      ],
      reason: t(
        `$$B = \\frac{4\\pi \\times 10^{-7} \\times ${n} \\times ${i}}{2 \\times ${sh(R)}}\\left(1 + 0.354\\right) = ${qv(b, "T")} = ${qv(b * 1000, "mT")}$$`,
        `$$B = \\frac{4\\pi \\times 10^{-7} \\times ${n} \\times ${i}}{2 \\times ${sh(R)}}\\left(1 + 0.354\\right) = ${qv(b, "T")} = ${qv(b * 1000, "mT")}$$`,
      ),
      check: t(
        `It is $${sh((b / ((HH * MU0 * n * i) / R)) * 100)}\\%$ of the midpoint field $${qv(((HH * MU0 * n * i) / R) * 1000, "mT")}$. ✓`,
        `它是中点磁场 $${qv(((HH * MU0 * n * i) / R) * 1000, "mT")}$ 的 $${sh((b / ((HH * MU0 * n * i) / R)) * 100)}\\%$。✓`,
      ),
    };
  },
);

/** helmholtzCoils teaches the field of Helmholtz coils at their midpoint and at a coil's centre, and the current for a chosen field. */
export const helmholtzCoils: TopicDef = {
  id: "helmholtz-coils",
  title: t("Helmholtz Coils", "亥姆霍兹线圈"),
  summary: t(
    "Add the axial fields of two coaxial coils a radius apart: the field (4/5)^{3/2} μ₀NI/R midway between them, the current for a chosen field, and the field at the centre of one coil.",
    "把相距一个半径的两个同轴线圈的轴向磁场相加：两者中点的磁场 (4/5)^{3/2} μ₀NI/R、产生指定磁场所需的电流，以及一个线圈中心处的磁场。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["biot-savart-law"],
  encompasses: [],
  intro: t(
    `One loop of current makes a field that is strongest at its centre and fades along the axis. Two loops on the same axis, a radius apart, fill in each other's weak spots and make a field that is nearly uniform between them.

That pair, the Helmholtz coils, is how laboratories measure the charge-to-mass ratio of the electron, calibrate magnetometers, and cancel the Earth's field.

In this lesson you find the field midway between Helmholtz coils, the current for a chosen field, and the field at the centre of one coil.`,
    `一个电流环产生的磁场在中心最强，沿轴线逐渐减弱。同轴相距一个半径的两个线圈互相弥补对方的薄弱处，在它们之间产生几乎均匀的磁场。

这对线圈即亥姆霍兹线圈，实验室用它测量电子的荷质比、校准磁强计、抵消地磁场。

这节课求亥姆霍兹线圈中点的磁场、产生指定磁场所需的电流，以及一个线圈中心处的磁场。`,
  ),
  knowledgePoints: [midKP, cancelKP, centreKP],
};

// Field of a finite solenoid

const finiteIntro = t(
  `An ideal, endless solenoid with $n$ turns per metre has $B = \\mu_0nI$ inside. A real one of length $L$ and radius $R$ is weaker, especially near its ends. Adding up its rings with the Biot–Savart law gives, at a point on the axis,

$$B = \\frac{\\mu_0nI}{2}\\left(\\cos\\alpha_1 + \\cos\\alpha_2\\right)$$

where $\\alpha_1$ and $\\alpha_2$ are the angles between the axis and the lines from the point to the rims of the two ends. For a point a distance $x_1$ from one end and $x_2$ from the other, $\\cos\\alpha = \\frac{x}{\\sqrt{x^2 + R^2}}$. Take ${mu0Tex}.`,
  `理想的无限长螺线管每米 $n$ 匝，内部 $B = \\mu_0nI$。长为 $L$、半径为 $R$ 的实际螺线管磁场较弱，在两端附近尤其如此。用毕奥–萨伐尔定律把它的各圈加起来，轴线上一点的磁场为

$$B = \\frac{\\mu_0nI}{2}\\left(\\cos\\alpha_1 + \\cos\\alpha_2\\right)$$

其中 $\\alpha_1$、$\\alpha_2$ 是轴线与该点到两端边缘连线的夹角。若该点距一端 $x_1$、距另一端 $x_2$，则 $\\cos\\alpha = \\frac{x}{\\sqrt{x^2 + R^2}}$。取 ${mu0Tex}。`,
);

/** solenoidField is the axial field in T of a solenoid with n turns per metre, current I in A and radius R in m, at distances x1 and x2 in m from its ends. */
const solenoidField = (n: number, i: number, r: number, x1: number, x2: number): number =>
  ((MU0 * n * i) / 2) * (x1 / Math.hypot(x1, r) + x2 / Math.hypot(x2, r));

/** midSolCases are the turns, the length and radius in cm and the current in A of a solenoid. */
const midSolCases: readonly (readonly [number, number, number, number])[] = [
  [500, 20, 3, 2],
  [200, 10, 5, 1],
  [1000, 40, 4, 0.5],
  [300, 15, 2, 3],
  [800, 25, 10, 1.5],
  [150, 6, 3, 4],
  [400, 30, 1.5, 2.5],
  [600, 12, 6, 0.8],
  [250, 50, 5, 5],
  [100, 5, 2.5, 6],
  [1200, 60, 3, 0.3],
  [350, 8, 4, 2],
];

const midSolKP = quantityKP(
  "field-at-the-centre-of-a-finite-solenoid",
  t("The field at the centre of a finite solenoid", "有限长螺线管中心的磁场"),
  both(
    finiteIntro,
    `At the centre both ends are $\\frac{L}{2}$ away, so

$$B = \\mu_0nI\\,\\frac{L/2}{\\sqrt{(L/2)^2 + R^2}}$$

which approaches $\\mu_0nI$ when the solenoid is long compared with its radius.

> **Watch out.** $n$ is turns per **metre**: divide the number of turns by the length in metres.`,
    `在中心，两端都相距 $\\frac{L}{2}$，所以

$$B = \\mu_0nI\\,\\frac{L/2}{\\sqrt{(L/2)^2 + R^2}}$$

当螺线管长度远大于半径时，它趋于 $\\mu_0nI$。

> **注意。** $n$ 是每**米**的匝数：要用匝数除以以米为单位的长度。`,
  ),
  midSolCases,
  ([turns, lcm, rcm, i]) => {
    const L = lcm / 100;
    const R = rcm / 100;
    const n = turns / L;
    const b = solenoidField(n, i, R, L / 2, L / 2);
    const cosA = L / 2 / Math.hypot(L / 2, R);
    return {
      prompt: t(
        `A solenoid $${lcm}\\ \\mathrm{cm}$ long and $${rcm}\\ \\mathrm{cm}$ in radius has $${turns}$ turns and carries $${i}\\ \\mathrm{A}$. What is the magnetic field at its centre? (${mu0Tex}.)`,
        `一个长 $${lcm}\\ \\mathrm{cm}$、半径 $${rcm}\\ \\mathrm{cm}$ 的螺线管有 $${turns}$ 匝，通有 $${i}\\ \\mathrm{A}$ 的电流。它中心处的磁场是多少？（${mu0Tex}。）`,
      ),
      answer: b * 1000,
      unit: "mT",
      mistakes: [
        miss(
          MU0 * n * i * 1000,
          "μ₀nI holds for an endless solenoid; a short one is weaker by the factor cos α.",
          "μ₀nI 只适用于无限长螺线管；短螺线管要乘以因子 cos α。",
        ),
        miss(
          (b / 2) * 1000,
          "At the centre both ends contribute: cos α₁ + cos α₂ = 2 cos α.",
          "在中心两端都有贡献：cos α₁ + cos α₂ = 2 cos α。",
        ),
        miss(MU0 * turns * i * cosA * 1000, "n is turns per metre; divide the turns by the length.", "n 是每米的匝数；要用匝数除以长度。"),
      ],
      reason: t(
        `$$n = \\frac{${turns}}{${sh(L)}} = ${sh(n)}\\ \\mathrm{m^{-1}}, \\qquad \\cos\\alpha = \\frac{${sh(L / 2)}}{\\sqrt{${sh(L / 2)}^2 + ${sh(R)}^2}} = ${sh(cosA)}$$

$$B = 4\\pi \\times 10^{-7} \\times ${sh(n)} \\times ${i} \\times ${sh(cosA)} = ${qv(b * 1000, "mT")}$$`,
        `$$n = \\frac{${turns}}{${sh(L)}} = ${sh(n)}\\ \\mathrm{m^{-1}}, \\qquad \\cos\\alpha = \\frac{${sh(L / 2)}}{\\sqrt{${sh(L / 2)}^2 + ${sh(R)}^2}} = ${sh(cosA)}$$

$$B = 4\\pi \\times 10^{-7} \\times ${sh(n)} \\times ${i} \\times ${sh(cosA)} = ${qv(b * 1000, "mT")}$$`,
      ),
      check: t(
        `It is $${sh(cosA * 100)}\\%$ of the ideal value $\\mu_0nI = ${qv(MU0 * n * i * 1000, "mT")}$. ✓`,
        `它是理想值 $\\mu_0nI = ${qv(MU0 * n * i * 1000, "mT")}$ 的 $${sh(cosA * 100)}\\%$。✓`,
      ),
    };
  },
);

/** endSolCases are the turns, the length and radius in cm and the current in A of a solenoid. */
const endSolCases: readonly (readonly [number, number, number, number])[] = [
  [500, 30, 2, 2],
  [200, 10, 4, 1],
  [1000, 50, 5, 0.5],
  [300, 20, 1, 3],
  [800, 40, 8, 1.5],
  [150, 5, 2, 4],
  [400, 25, 3, 2.5],
  [600, 15, 5, 0.8],
  [250, 60, 6, 5],
  [100, 8, 4, 6],
  [1200, 80, 2, 0.3],
  [350, 12, 3, 2],
];

const endSolKP = quantityKP(
  "field-at-the-end-of-a-solenoid",
  t("The field at the end of a solenoid", "螺线管端口处的磁场"),
  both(
    finiteIntro,
    `At the middle of one end, $x_1 = 0$ and $x_2 = L$:

$$B = \\frac{\\mu_0nI}{2}\\cdot\\frac{L}{\\sqrt{L^2 + R^2}}$$

For a long solenoid this is close to $\\frac{\\mu_0nI}{2}$, **half** the field deep inside: the turns lie on one side only.

> **Watch out.** At the end only one side has turns; the near rim contributes $\\cos 90° = 0$.`,
    `在一端的中点，$x_1 = 0$，$x_2 = L$：

$$B = \\frac{\\mu_0nI}{2}\\cdot\\frac{L}{\\sqrt{L^2 + R^2}}$$

对于长螺线管，它接近 $\\frac{\\mu_0nI}{2}$，是内部深处磁场的**一半**：线圈只在一侧。

> **注意。** 在端口处只有一侧有线圈；近端边缘贡献 $\\cos 90° = 0$。`,
  ),
  endSolCases,
  ([turns, lcm, rcm, i]) => {
    const L = lcm / 100;
    const R = rcm / 100;
    const n = turns / L;
    const b = solenoidField(n, i, R, 0, L);
    return {
      prompt: t(
        `A solenoid $${lcm}\\ \\mathrm{cm}$ long and $${rcm}\\ \\mathrm{cm}$ in radius has $${turns}$ turns and carries $${i}\\ \\mathrm{A}$. What is the magnetic field on its axis at the middle of one end? (${mu0Tex}.)`,
        `一个长 $${lcm}\\ \\mathrm{cm}$、半径 $${rcm}\\ \\mathrm{cm}$ 的螺线管有 $${turns}$ 匝，通有 $${i}\\ \\mathrm{A}$ 的电流。它一端中点（轴线上）的磁场是多少？（${mu0Tex}。）`,
      ),
      answer: b * 1000,
      unit: "mT",
      mistakes: [
        miss(
          MU0 * n * i * 1000,
          "At an end the turns lie on one side only, so the field is about half of μ₀nI.",
          "在端口处线圈只在一侧，所以磁场约为 μ₀nI 的一半。",
        ),
        miss(
          solenoidField(n, i, R, L / 2, L / 2) * 1000,
          "That is the field at the centre; at an end one angle is 90°.",
          "这是中心的磁场；在端口处一个角是 90°。",
        ),
        miss(
          ((MU0 * n * i) / 2) * 1000,
          "For a solenoid of finite length multiply by L/√(L² + R²).",
          "对于有限长螺线管，要乘以 L/√(L² + R²)。",
        ),
      ],
      reason: t(
        `$$n = \\frac{${turns}}{${sh(L)}} = ${sh(n)}\\ \\mathrm{m^{-1}}, \\qquad B = \\frac{4\\pi \\times 10^{-7} \\times ${sh(n)} \\times ${i}}{2} \\times \\frac{${sh(L)}}{\\sqrt{${sh(L)}^2 + ${sh(R)}^2}} = ${qv(b * 1000, "mT")}$$`,
        `$$n = \\frac{${turns}}{${sh(L)}} = ${sh(n)}\\ \\mathrm{m^{-1}}, \\qquad B = \\frac{4\\pi \\times 10^{-7} \\times ${sh(n)} \\times ${i}}{2} \\times \\frac{${sh(L)}}{\\sqrt{${sh(L)}^2 + ${sh(R)}^2}} = ${qv(b * 1000, "mT")}$$`,
      ),
      check: t(
        `It is $${sh((b / solenoidField(n, i, R, L / 2, L / 2)) * 100)}\\%$ of the field at the centre, $${qv(solenoidField(n, i, R, L / 2, L / 2) * 1000, "mT")}$. ✓`,
        `它是中心磁场 $${qv(solenoidField(n, i, R, L / 2, L / 2) * 1000, "mT")}$ 的 $${sh((b / solenoidField(n, i, R, L / 2, L / 2)) * 100)}\\%$。✓`,
      ),
    };
  },
);

/** pointSolCases are the turns, the length and radius in cm, the current in A, and the distance of a point on the axis from one end in cm. */
const pointSolCases: readonly (readonly [number, number, number, number, number])[] = [
  [500, 20, 3, 2, 5],
  [200, 10, 5, 1, 2],
  [1000, 40, 4, 0.5, 4],
  [300, 15, 2, 3, 1],
  [800, 25, 10, 1.5, 8],
  [150, 6, 3, 4, 1.5],
  [400, 30, 1.5, 2.5, 3],
  [600, 12, 6, 0.8, 9],
  [250, 50, 5, 5, 10],
  [100, 5, 2.5, 6, 1],
  [1200, 60, 3, 0.3, 2],
  [350, 8, 4, 2, 6],
];

const pointSolKP = quantityKP(
  "field-at-a-point-inside-a-solenoid",
  t("The field at a point inside a solenoid", "螺线管内一点的磁场"),
  both(
    finiteIntro,
    `For a point inside, a distance $x$ from one end of a solenoid of length $L$, the distances to the ends are $x_1 = x$ and $x_2 = L - x$:

$$B = \\frac{\\mu_0nI}{2}\\left(\\frac{x}{\\sqrt{x^2 + R^2}} + \\frac{L - x}{\\sqrt{(L - x)^2 + R^2}}\\right)$$

> **Watch out.** Each cosine uses the distance to **its own** end.`,
    `对于螺线管内距一端 $x$ 的点（螺线管长 $L$），到两端的距离为 $x_1 = x$，$x_2 = L - x$：

$$B = \\frac{\\mu_0nI}{2}\\left(\\frac{x}{\\sqrt{x^2 + R^2}} + \\frac{L - x}{\\sqrt{(L - x)^2 + R^2}}\\right)$$

> **注意。** 每个余弦都用到**它自己那一端**的距离。`,
  ),
  pointSolCases,
  ([turns, lcm, rcm, i, xcm]) => {
    const L = lcm / 100;
    const R = rcm / 100;
    const x = xcm / 100;
    const n = turns / L;
    const b = solenoidField(n, i, R, x, L - x);
    const c1 = x / Math.hypot(x, R);
    const c2 = (L - x) / Math.hypot(L - x, R);
    return {
      prompt: t(
        `A solenoid $${lcm}\\ \\mathrm{cm}$ long and $${rcm}\\ \\mathrm{cm}$ in radius has $${turns}$ turns and carries $${i}\\ \\mathrm{A}$. What is the magnetic field on its axis $${xcm}\\ \\mathrm{cm}$ from one end, inside it? (${mu0Tex}.)`,
        `一个长 $${lcm}\\ \\mathrm{cm}$、半径 $${rcm}\\ \\mathrm{cm}$ 的螺线管有 $${turns}$ 匝，通有 $${i}\\ \\mathrm{A}$ 的电流。它内部轴线上距一端 $${xcm}\\ \\mathrm{cm}$ 处的磁场是多少？（${mu0Tex}。）`,
      ),
      answer: b * 1000,
      unit: "mT",
      mistakes: [
        miss(
          MU0 * n * i * 1000,
          "μ₀nI holds deep inside an endless solenoid; add the two cosines for a finite one.",
          "μ₀nI 适用于无限长螺线管内部深处；有限长的要把两个余弦相加。",
        ),
        miss(
          MU0 * n * i * c1 * 1000,
          "Each end contributes its own cosine with a factor ½: use (cos α₁ + cos α₂)/2.",
          "每一端各贡献自己的余弦并带因子 ½：要用 (cos α₁ + cos α₂)/2。",
        ),
        miss(
          solenoidField(n, i, R, L / 2, L / 2) * 1000,
          "That is the field at the centre; this point is nearer one end.",
          "这是中心的磁场；这个点更靠近一端。",
        ),
      ],
      reason: t(
        `$$\\cos\\alpha_1 = \\frac{${sh(x)}}{\\sqrt{${sh(x)}^2 + ${sh(R)}^2}} = ${sh(c1)}, \\qquad \\cos\\alpha_2 = \\frac{${sh(L - x)}}{\\sqrt{${sh(L - x)}^2 + ${sh(R)}^2}} = ${sh(c2)}$$

$$B = \\frac{4\\pi \\times 10^{-7} \\times ${sh(n)} \\times ${i}}{2} \\times (${sh(c1)} + ${sh(c2)}) = ${qv(b * 1000, "mT")}$$`,
        `$$\\cos\\alpha_1 = \\frac{${sh(x)}}{\\sqrt{${sh(x)}^2 + ${sh(R)}^2}} = ${sh(c1)}, \\qquad \\cos\\alpha_2 = \\frac{${sh(L - x)}}{\\sqrt{${sh(L - x)}^2 + ${sh(R)}^2}} = ${sh(c2)}$$

$$B = \\frac{4\\pi \\times 10^{-7} \\times ${sh(n)} \\times ${i}}{2} \\times (${sh(c1)} + ${sh(c2)}) = ${qv(b * 1000, "mT")}$$`,
      ),
      check: t(
        `It lies between the field at the end, $${qv(solenoidField(n, i, R, 0, L) * 1000, "mT")}$, and at the centre, $${qv(solenoidField(n, i, R, L / 2, L / 2) * 1000, "mT")}$. ✓`,
        `它介于端口处的 $${qv(solenoidField(n, i, R, 0, L) * 1000, "mT")}$ 与中心处的 $${qv(solenoidField(n, i, R, L / 2, L / 2) * 1000, "mT")}$ 之间。✓`,
      ),
    };
  },
);

/** fieldOfAFiniteSolenoid teaches the axial field of a solenoid of finite length at its centre, at an end and at any point inside. */
export const fieldOfAFiniteSolenoid: TopicDef = {
  id: "field-of-a-finite-solenoid",
  title: t("The Field of a Finite Solenoid", "有限长螺线管的磁场"),
  summary: t(
    "Find the field (μ₀nI/2)(cos α₁ + cos α₂) on the axis of a solenoid of finite length: at its centre, at the middle of one end, and at any point inside.",
    "求有限长螺线管轴线上的磁场 (μ₀nI/2)(cos α₁ + cos α₂)：在中心、在一端中点以及内部任意一点。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["amperes-law"],
  encompasses: [],
  intro: t(
    `Ampère's law gives $\\mu_0nI$ inside a solenoid, but only for one that never ends. Real solenoids have ends, and near them the field spreads out and weakens.

Adding up the rings of the solenoid one by one gives the field anywhere on its axis, and shows how long a coil must be before the ideal formula is good enough.

In this lesson you find the field at the centre of a finite solenoid, at the middle of one end, and at any point inside it.`,
    `安培环路定理给出螺线管内的磁场为 $\\mu_0nI$，但只对无限长的螺线管成立。实际的螺线管有端口，在端口附近磁场散开、变弱。

把螺线管一圈一圈加起来，就得到轴线上任意一点的磁场，也能看出线圈要多长，理想公式才够准确。

这节课求有限长螺线管中心、一端中点以及内部任意一点的磁场。`,
  ),
  knowledgePoints: [midSolKP, endSolKP, pointSolKP],
};

// Magnetic field of a moving charge

const movingIntro = t(
  `A single point charge $q$ moving with velocity $\\vec v$ makes a magnetic field. At a point a distance $r$ away, with $\\theta$ the angle between $\\vec v$ and the line from the charge to the point,

$$B = \\frac{\\mu_0}{4\\pi}\\,\\frac{|q|v\\sin\\theta}{r^2}$$

directed along $\\vec v \\times \\hat r$, circling the line of motion. It is the Biot–Savart law for one charge, valid when $v$ is much less than the speed of light. Take ${mu0Tex}, so that $\\frac{\\mu_0}{4\\pi} = 10^{-7}\\ \\mathrm{T \\cdot m/A}$, and $e = 1.602 \\times 10^{-19}\\ \\mathrm{C}$.`,
  `以速度 $\\vec v$ 运动的单个点电荷 $q$ 产生磁场。在距离为 $r$ 的点，设 $\\theta$ 为 $\\vec v$ 与电荷到该点连线的夹角，则

$$B = \\frac{\\mu_0}{4\\pi}\\,\\frac{|q|v\\sin\\theta}{r^2}$$

方向沿 $\\vec v \\times \\hat r$，环绕运动直线。这是单个电荷的毕奥–萨伐尔定律，在 $v$ 远小于光速时成立。取 ${mu0Tex}，即 $\\frac{\\mu_0}{4\\pi} = 10^{-7}\\ \\mathrm{T \\cdot m/A}$，$e = 1.602 \\times 10^{-19}\\ \\mathrm{C}$。`,
);

/** pointChargeCases are a charge in nC, its speed in m/s, the distance to the point in cm and the angle in degrees. */
const pointChargeCases: readonly (readonly [number, number, number, number])[] = [
  [5, 2e5, 10, 90],
  [12, 5e4, 5, 30],
  [-8, 1e6, 20, 60],
  [2, 3e5, 2, 45],
  [20, 1e5, 15, 120],
  [-3, 8e5, 4, 90],
  [50, 2e4, 25, 150],
  [7, 6e5, 8, 20],
  [-15, 4e5, 30, 75],
  [1, 2e6, 1, 135],
  [30, 1.5e5, 12, 50],
  [-4, 9e5, 6, 100],
];

const pointChargeKP = quantityKP(
  "field-of-a-moving-point-charge",
  t("The field of a moving point charge", "运动点电荷的磁场"),
  both(
    movingIntro,
    `Put the numbers straight into the formula, with $r$ in metres and $q$ in coulombs.

> **Watch out.** The field falls as $\\frac{1}{r^2}$ and vanishes straight ahead of and behind the charge, where $\\sin\\theta = 0$.`,
    `把数值直接代入公式，$r$ 用米，$q$ 用库仑。

> **注意。** 磁场按 $\\frac{1}{r^2}$ 减小，在电荷的正前方和正后方 $\\sin\\theta = 0$，磁场为零。`,
  ),
  pointChargeCases,
  ([q, v, rcm, ang]) => {
    const r = rcm / 100;
    const s = Math.sin((ang * Math.PI) / 180);
    const b = (1e-7 * Math.abs(q) * 1e-9 * v * s) / (r * r);
    return {
      prompt: t(
        `A charge of $${q}\\ \\mathrm{nC}$ moves at $${sh(v)}\\ \\mathrm{m/s}$. What is the size of its magnetic field at a point $${rcm}\\ \\mathrm{cm}$ away, where the line from the charge to the point makes $${ang}°$ with its velocity? (${mu0Tex}.)`,
        `一个 $${q}\\ \\mathrm{nC}$ 的电荷以 $${sh(v)}\\ \\mathrm{m/s}$ 的速度运动。在距它 $${rcm}\\ \\mathrm{cm}$ 的一点，电荷到该点的连线与速度成 $${ang}°$ 角，该点磁场的大小是多少？（${mu0Tex}。）`,
      ),
      answer: b * 1e12,
      unit: "pT",
      mistakes: [
        miss(
          ((1e-7 * Math.abs(q) * 1e-9 * v) / (r * r)) * 1e12,
          "Only the part of the velocity across the line to the point counts: multiply by sin θ.",
          "只有垂直于连线的速度分量才算数：要乘以 sin θ。",
        ),
        miss(
          ((1e-7 * Math.abs(q) * 1e-9 * v * s) / r) * 1e12,
          "The field of a point charge falls as 1/r², not 1/r.",
          "点电荷的磁场按 1/r² 减小，不是 1/r。",
        ),
        miss(
          ((1e-7 * Math.abs(q) * 1e-9 * v * Math.abs(Math.cos((ang * Math.PI) / 180))) / (r * r)) * 1e12,
          "The field uses sin θ: it is largest at right angles to the motion.",
          "磁场用的是 sin θ：在与运动垂直的方向上最大。",
        ),
      ],
      reason: t(
        `$$B = 10^{-7} \\times \\frac{${Math.abs(q)} \\times 10^{-9} \\times ${sh(v)} \\times \\sin ${ang}°}{${sh(r)}^2} = ${qv(b, "T")} = ${qv(b * 1e12, "pT")}$$`,
        `$$B = 10^{-7} \\times \\frac{${Math.abs(q)} \\times 10^{-9} \\times ${sh(v)} \\times \\sin ${ang}°}{${sh(r)}^2} = ${qv(b, "T")} = ${qv(b * 1e12, "pT")}$$`,
      ),
      check: t(
        `At right angles it would be $${qv(((1e-7 * Math.abs(q) * 1e-9 * v) / (r * r)) * 1e12, "pT")}$, and this is $\\sin ${ang}° = ${sh(s)}$ of that. ✓`,
        `在垂直方向上会是 $${qv(((1e-7 * Math.abs(q) * 1e-9 * v) / (r * r)) * 1e12, "pT")}$，这里是它的 $\\sin ${ang}° = ${sh(s)}$ 倍。✓`,
      ),
    };
  },
);

/** orbitCases are the nuclear charge Z and the orbit number n of a hydrogen-like ion in the Bohr model. */
const orbitCases: readonly (readonly [number, number])[] = [
  [1, 1],
  [1, 2],
  [2, 1],
  [1, 3],
  [2, 2],
  [3, 1],
  [1, 4],
  [2, 3],
  [3, 2],
  [4, 1],
  [3, 3],
  [4, 2],
];

/** ionName names a hydrogen-like ion of nuclear charge z in both locales. */
const ionName = (z: number): Text =>
  z === 1
    ? t("a hydrogen atom", "氢原子")
    : z === 2
      ? t("a He⁺ ion", "He⁺ 离子")
      : z === 3
        ? t("a Li²⁺ ion", "Li²⁺ 离子")
        : t("a Be³⁺ ion", "Be³⁺ 离子");

const orbitKP = quantityKP(
  "field-of-an-orbiting-electron",
  t("The field of an orbiting electron at the nucleus", "绕核电子在原子核处的磁场"),
  both(
    movingIntro,
    `In the Bohr model of a hydrogen-like ion with nuclear charge $Ze$, the electron in orbit $n$ has

$$r_n = \\frac{n^2}{Z} \\times 5.29 \\times 10^{-11}\\ \\mathrm{m}, \\qquad v_n = \\frac{Z}{n} \\times 2.19 \\times 10^{6}\\ \\mathrm{m/s}$$

Its velocity is always at right angles to the line to the nucleus, so at the nucleus

$$B = \\frac{\\mu_0}{4\\pi}\\,\\frac{ev}{r^2}$$

the same as the field $\\frac{\\mu_0I}{2r}$ at the centre of a loop carrying $I = \\frac{ev}{2\\pi r}$.

> **Watch out.** Both $r$ and $v$ change with $n$ and $Z$; the field goes as $\\frac{Z^3}{n^5}$.`,
    `在核电荷为 $Ze$ 的类氢离子的玻尔模型中，第 $n$ 轨道上的电子

$$r_n = \\frac{n^2}{Z} \\times 5.29 \\times 10^{-11}\\ \\mathrm{m}, \\qquad v_n = \\frac{Z}{n} \\times 2.19 \\times 10^{6}\\ \\mathrm{m/s}$$

它的速度总与到原子核的连线垂直，所以在原子核处

$$B = \\frac{\\mu_0}{4\\pi}\\,\\frac{ev}{r^2}$$

与通有电流 $I = \\frac{ev}{2\\pi r}$ 的圆环在中心处的磁场 $\\frac{\\mu_0I}{2r}$ 相同。

> **注意。** $r$ 和 $v$ 都随 $n$ 和 $Z$ 变化；磁场与 $\\frac{Z^3}{n^5}$ 成正比。`,
  ),
  orbitCases,
  ([z, n]) => {
    const r = ((n * n) / z) * 5.29e-11;
    const v = (z / n) * 2.19e6;
    const b = (1e-7 * E_C * v) / (r * r);
    const ion = ionName(z);
    return {
      prompt: t(
        `In the Bohr model, what magnetic field does the electron in orbit $n = ${n}$ of ${ion.en} ($Z = ${z}$) make at the nucleus? Use $r_n = \\frac{n^2}{Z} \\times 5.29 \\times 10^{-11}\\ \\mathrm{m}$ and $v_n = \\frac{Z}{n} \\times 2.19 \\times 10^{6}\\ \\mathrm{m/s}$.`,
        `按玻尔模型，${ion["zh-CN"]}（$Z = ${z}$）第 $n = ${n}$ 轨道上的电子在原子核处产生多大的磁场？用 $r_n = \\frac{n^2}{Z} \\times 5.29 \\times 10^{-11}\\ \\mathrm{m}$，$v_n = \\frac{Z}{n} \\times 2.19 \\times 10^{6}\\ \\mathrm{m/s}$。`,
      ),
      answer: b,
      unit: "T",
      mistakes: [
        miss(
          (1e-7 * E_C * v) / r,
          "The field of a point charge falls as 1/r²; r is tiny, so the square matters.",
          "点电荷的磁场按 1/r² 减小；r 很小，平方影响很大。",
        ),
        miss(
          (1e-7 * E_C * 2.19e6) / 5.29e-11 ** 2,
          "That is the ground state of hydrogen; use this orbit's radius and speed.",
          "这是氢原子基态的值；要用这个轨道的半径和速度。",
        ),
        miss(
          (1e-7 * E_C * v) / (2 * Math.PI * r * r),
          "The field at the centre of a loop is μ₀I/2r with I = ev/2πr, which gives (μ₀/4π)ev/r²; the 2π cancels.",
          "圆环中心磁场为 μ₀I/2r，I = ev/2πr，得 (μ₀/4π)ev/r²；2π 消去了。",
        ),
      ],
      reason: t(
        `$$r = ${sh(r)}\\ \\mathrm{m}, \\qquad v = ${sh(v)}\\ \\mathrm{m/s}, \\qquad B = 10^{-7} \\times \\frac{1.602 \\times 10^{-19} \\times ${sh(v)}}{(${sh(r)})^2} = ${qv(b, "T")}$$`,
        `$$r = ${sh(r)}\\ \\mathrm{m}, \\qquad v = ${sh(v)}\\ \\mathrm{m/s}, \\qquad B = 10^{-7} \\times \\frac{1.602 \\times 10^{-19} \\times ${sh(v)}}{(${sh(r)})^2} = ${qv(b, "T")}$$`,
      ),
      check: t(
        `Hydrogen's ground state gives about $12.5\\ \\mathrm{T}$, and this is $\\frac{Z^3}{n^5} = ${sh(z ** 3 / n ** 5)}$ times that. ✓`,
        `氢原子基态约为 $12.5\\ \\mathrm{T}$，这里是它的 $\\frac{Z^3}{n^5} = ${sh(z ** 3 / n ** 5)}$ 倍。✓`,
      ),
    };
  },
);

/** pairCases are the common speed of two charges moving side by side, in m/s. */
const pairCases: readonly number[] = [3e5, 1e6, 3e6, 1e7, 2e7, 5e5, 6e7, 4e6, 2e5, 1.5e7, 8e6, 3e7];

const pairKP = quantityKP(
  "magnetic-against-electric-force-between-moving-charges",
  t("Magnetic against electric force between moving charges", "运动电荷之间磁力与电力之比"),
  both(
    movingIntro,
    `Two equal charges move side by side, a distance $r$ apart, with the same velocity $v$ at right angles to the line joining them. Each feels the other's electric force $\\frac{kq^2}{r^2}$ and magnetic force $qvB = \\frac{\\mu_0}{4\\pi}\\frac{q^2v^2}{r^2}$, so

$$\\frac{F_B}{F_E} = \\mu_0\\varepsilon_0v^2 = \\frac{v^2}{c^2}$$

using $\\mu_0\\varepsilon_0 = \\frac{1}{c^2}$, with ${cTex}. The magnetic force is tiny unless the charges move near the speed of light.

> **Watch out.** The ratio goes as $v^2$, not $v$.`,
    `两个相等的电荷并排运动，相距 $r$，速度都为 $v$ 且垂直于它们的连线。每个电荷受到另一个电荷的电力 $\\frac{kq^2}{r^2}$ 和磁力 $qvB = \\frac{\\mu_0}{4\\pi}\\frac{q^2v^2}{r^2}$，所以

$$\\frac{F_B}{F_E} = \\mu_0\\varepsilon_0v^2 = \\frac{v^2}{c^2}$$

这里用了 $\\mu_0\\varepsilon_0 = \\frac{1}{c^2}$，${cTex}。除非电荷接近光速运动，磁力都非常小。

> **注意。** 比值与 $v^2$ 成正比，不是 $v$。`,
  ),
  pairCases,
  (v) => {
    const ratio = (v / C_LIGHT) ** 2;
    return {
      prompt: t(
        `Two protons move side by side at $${sh(v)}\\ \\mathrm{m/s}$, their velocities parallel and at right angles to the line joining them. What is the ratio of the magnetic force between them to the electric force? (${cTex}.)`,
        `两个质子以 $${sh(v)}\\ \\mathrm{m/s}$ 的速度并排运动，速度平行且垂直于它们的连线。它们之间的磁力与电力之比是多少？（${cTex}。）`,
      ),
      answer: ratio,
      unit: "",
      mistakes: [
        miss(
          v / C_LIGHT,
          "The magnetic force has one v from the field and one from qvB: the ratio is v²/c².",
          "磁力中，磁场贡献一个 v，qvB 再贡献一个 v：比值是 v²/c²。",
        ),
        miss(1 / ratio, "The magnetic force is the smaller one: F_B/F_E = v²/c², less than 1.", "磁力较小：F_B/F_E = v²/c²，小于 1。"),
        miss(ratio * 4 * Math.PI, "μ₀ε₀ = 1/c² exactly; no factor 4π remains.", "μ₀ε₀ 恰好等于 1/c²；不剩因子 4π。"),
      ],
      reason: t(
        `$$\\frac{F_B}{F_E} = \\left(\\frac{${sh(v)}}{2.998 \\times 10^{8}}\\right)^2 = ${sh(ratio)}$$`,
        `$$\\frac{F_B}{F_E} = \\left(\\frac{${sh(v)}}{2.998 \\times 10^{8}}\\right)^2 = ${sh(ratio)}$$`,
      ),
      check: t(
        `The charges move at $${sh((v / C_LIGHT) * 100)}\\%$ of the speed of light, and the ratio is the square of $${sh(v / C_LIGHT)}$. ✓`,
        `电荷以光速的 $${sh((v / C_LIGHT) * 100)}\\%$ 运动，比值是 $${sh(v / C_LIGHT)}$ 的平方。✓`,
      ),
    };
  },
);

/** magneticFieldOfAMovingCharge teaches the field of a single moving charge, of an orbiting electron at the nucleus, and the magnetic against the electric force between moving charges. */
export const magneticFieldOfAMovingCharge: TopicDef = {
  id: "magnetic-field-of-a-moving-charge",
  title: t("The Magnetic Field of a Moving Charge", "运动电荷的磁场"),
  summary: t(
    "Find the field (μ₀/4π)qv sin θ/r² of a single moving charge, the field an orbiting electron makes at the nucleus, and the ratio v²/c² of the magnetic to the electric force between charges moving side by side.",
    "求单个运动电荷的磁场 (μ₀/4π)qv sin θ/r²、绕核电子在原子核处的磁场，以及并排运动的电荷之间磁力与电力之比 v²/c²。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["biot-savart-law", "lorentz-force"],
  encompasses: [],
  intro: t(
    `A current is many charges in motion, and its magnetic field is the sum of theirs. Taking the Biot–Savart law down to a single charge shows what each one contributes.

It also answers a puzzle: if moving charges attract magnetically, why do we hardly ever notice it between two moving charges? The answer lies in how small $v$ is compared with the speed of light.

In this lesson you find the field of a moving point charge, the field an orbiting electron makes at its nucleus, and how the magnetic force between moving charges compares with the electric one.`,
    `电流是许多运动的电荷，它的磁场就是这些电荷的磁场之和。把毕奥–萨伐尔定律用到单个电荷上，就能看出每个电荷的贡献。

它也解答了一个疑问：运动电荷之间既然有磁相互作用，为什么我们在两个运动电荷之间几乎察觉不到？答案在于 $v$ 与光速相比有多小。

这节课求运动点电荷的磁场、绕核电子在原子核处的磁场，并比较运动电荷之间的磁力与电力。`,
  ),
  knowledgePoints: [pointChargeKP, orbitKP, pairKP],
};

// Electromagnetic waves in matter

/** Medium is a transparent insulator in both locales with its dielectric constant at the frequency of the wave. */
interface Medium {
  readonly en: string;
  readonly zh: string;
  readonly kappa: number;
}

/** media are insulators with dielectric constants for the waves of the problems; their magnetic permeability is that of vacuum. */
const media: readonly Medium[] = [
  { en: "polyethylene", zh: "聚乙烯", kappa: 2.3 },
  { en: "Teflon", zh: "聚四氟乙烯", kappa: 2.1 },
  { en: "polystyrene", zh: "聚苯乙烯", kappa: 2.56 },
  { en: "fused quartz", zh: "熔融石英", kappa: 3.78 },
  { en: "Pyrex glass", zh: "派热克斯玻璃", kappa: 4.7 },
  { en: "nylon", zh: "尼龙", kappa: 3.4 },
  { en: "paraffin wax", zh: "石蜡", kappa: 2.25 },
  { en: "mica", zh: "云母", kappa: 6 },
  { en: "alumina ceramic", zh: "氧化铝陶瓷", kappa: 9.8 },
  { en: "polypropylene", zh: "聚丙烯", kappa: 2.2 },
  { en: "Bakelite", zh: "电木", kappa: 4.9 },
  { en: "silicon", zh: "硅", kappa: 11.7 },
];

/** mediumAt is the medium at index i, wrapping round. */
const mediumAt = (i: number): Medium => media[i % media.length] ?? { en: "polyethylene", zh: "聚乙烯", kappa: 2.3 };

const matterIntro = t(
  `In an insulator with dielectric constant $\\kappa$ and relative permeability $\\kappa_m$, Maxwell's equations give waves that travel at

$$v = \\frac{1}{\\sqrt{\\kappa\\varepsilon_0\\kappa_m\\mu_0}} = \\frac{c}{\\sqrt{\\kappa\\kappa_m}}$$

For most insulators $\\kappa_m \\approx 1$, so the refractive index is $n = \\frac{c}{v} = \\sqrt{\\kappa}$, with $\\kappa$ the value at the frequency of the wave. The frequency stays the same as the wave enters the material, so its wavelength shrinks to $\\lambda = \\frac{v}{f}$, and the fields are related by $E = vB$. Take ${cTex}.`,
  `在介电常量为 $\\kappa$、相对磁导率为 $\\kappa_m$ 的绝缘体中，麦克斯韦方程组给出的波以下列速度传播：

$$v = \\frac{1}{\\sqrt{\\kappa\\varepsilon_0\\kappa_m\\mu_0}} = \\frac{c}{\\sqrt{\\kappa\\kappa_m}}$$

大多数绝缘体 $\\kappa_m \\approx 1$，所以折射率 $n = \\frac{c}{v} = \\sqrt{\\kappa}$，这里 $\\kappa$ 取该波频率下的值。波进入材料时频率不变，所以波长缩短为 $\\lambda = \\frac{v}{f}$，电场与磁场满足 $E = vB$。取 ${cTex}。`,
);

/** speedCases are the index of a medium in which a radio or microwave signal travels. */
const speedCases: readonly number[] = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

const speedKP = quantityKP(
  "speed-of-a-wave-in-an-insulator",
  t("The speed of a wave in an insulator", "电磁波在绝缘体中的速度"),
  both(
    matterIntro,
    `Divide the speed of light by the square root of the dielectric constant.

> **Watch out.** It is $\\sqrt{\\kappa}$, not $\\kappa$: the speed depends on $\\varepsilon$ through a square root.`,
    `用光速除以介电常量的平方根。

> **注意。** 是 $\\sqrt{\\kappa}$，不是 $\\kappa$：速度通过平方根依赖于 $\\varepsilon$。`,
  ),
  speedCases,
  (i) => {
    const m = mediumAt(i);
    const v = C_LIGHT / Math.sqrt(m.kappa);
    return {
      prompt: t(
        `A microwave signal travels through ${m.en}, whose dielectric constant at that frequency is $${m.kappa}$ and whose permeability is that of vacuum. How fast does it travel? (${cTex}.)`,
        `一个微波信号在${m.zh}中传播，该频率下其介电常量为 $${m.kappa}$，磁导率与真空相同。它传播得有多快？（${cTex}。）`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        miss(C_LIGHT / m.kappa, "The speed is c/√κ: the square root of the dielectric constant.", "速度是 c/√κ：要开介电常量的平方根。"),
        miss(C_LIGHT * Math.sqrt(m.kappa), "Waves slow down in matter: divide by √κ.", "波在介质中变慢：要除以 √κ。"),
        miss(C_LIGHT, "In a dielectric the wave is slower than in vacuum.", "在电介质中波比在真空中慢。"),
      ],
      reason: t(
        `$$v = \\frac{2.998 \\times 10^{8}}{\\sqrt{${m.kappa}}} = ${qv(v, "m/s")}$$`,
        `$$v = \\frac{2.998 \\times 10^{8}}{\\sqrt{${m.kappa}}} = ${qv(v, "m/s")}$$`,
      ),
      check: t(
        `The refractive index is $\\frac{c}{v} = ${sh(C_LIGHT / v)} = \\sqrt{${m.kappa}}$. ✓`,
        `折射率为 $\\frac{c}{v} = ${sh(C_LIGHT / v)} = \\sqrt{${m.kappa}}$。✓`,
      ),
    };
  },
);

/** waveCases are the index of a medium and the frequency of the wave in GHz. */
const waveCases: readonly (readonly [number, number])[] = [
  [0, 2.4],
  [1, 10],
  [2, 5],
  [3, 1],
  [4, 24],
  [5, 3],
  [6, 0.9],
  [7, 12],
  [8, 6],
  [9, 1.8],
  [10, 0.5],
  [11, 30],
];

const wavelengthKP = quantityKP(
  "wavelength-in-an-insulator",
  t("The wavelength in an insulator", "绝缘体中的波长"),
  both(
    matterIntro,
    `The frequency is set by the source and does not change, so

$$\\lambda = \\frac{v}{f} = \\frac{c}{f\\sqrt{\\kappa}} = \\frac{\\lambda_0}{\\sqrt{\\kappa}}$$

where $\\lambda_0$ is the wavelength in vacuum. That is why antennas and circuit boards for microwaves are smaller when built on a material with a large $\\kappa$.

> **Watch out.** The frequency stays the same; it is the wavelength that shrinks.`,
    `频率由波源决定，不会改变，所以

$$\\lambda = \\frac{v}{f} = \\frac{c}{f\\sqrt{\\kappa}} = \\frac{\\lambda_0}{\\sqrt{\\kappa}}$$

其中 $\\lambda_0$ 是真空中的波长。这就是为什么做在 $\\kappa$ 较大的材料上的微波天线和电路板更小。

> **注意。** 频率不变；缩短的是波长。`,
  ),
  waveCases,
  ([i, fghz]) => {
    const m = mediumAt(i);
    const f = fghz * 1e9;
    const lam = C_LIGHT / (f * Math.sqrt(m.kappa));
    return {
      prompt: t(
        `A $${fghz}\\ \\mathrm{GHz}$ wave travels through ${m.en}, whose dielectric constant at that frequency is $${m.kappa}$ and whose permeability is that of vacuum. What is its wavelength in the material? (${cTex}.)`,
        `一列 $${fghz}\\ \\mathrm{GHz}$ 的波在${m.zh}中传播，该频率下其介电常量为 $${m.kappa}$，磁导率与真空相同。它在材料中的波长是多少？（${cTex}。）`,
      ),
      answer: lam * 1000,
      unit: "mm",
      mistakes: [
        miss(
          (C_LIGHT / f) * 1000,
          "That is the wavelength in vacuum; in the material it is shorter by √κ.",
          "这是真空中的波长；在材料中要缩短为 1/√κ。",
        ),
        miss((C_LIGHT / (f * m.kappa)) * 1000, "The wavelength shrinks by √κ, not κ.", "波长缩短为 1/√κ，不是 1/κ。"),
        miss(
          ((C_LIGHT * Math.sqrt(m.kappa)) / f) * 1000,
          "The wave is slower in the material, so the wavelength is shorter, not longer.",
          "波在材料中更慢，所以波长更短，不是更长。",
        ),
      ],
      reason: t(
        `$$\\lambda = \\frac{2.998 \\times 10^{8}}{${fghz} \\times 10^{9} \\times \\sqrt{${m.kappa}}} = ${qv(lam, "m")} = ${qv(lam * 1000, "mm")}$$`,
        `$$\\lambda = \\frac{2.998 \\times 10^{8}}{${fghz} \\times 10^{9} \\times \\sqrt{${m.kappa}}} = ${qv(lam, "m")} = ${qv(lam * 1000, "mm")}$$`,
      ),
      check: t(
        `In vacuum it would be $${qv((C_LIGHT / f) * 1000, "mm")}$, and $\\frac{${sh((C_LIGHT / f) * 1000)}}{${sh(Math.sqrt(m.kappa))}} = ${sh(lam * 1000)}$. ✓`,
        `在真空中会是 $${qv((C_LIGHT / f) * 1000, "mm")}$，$\\frac{${sh((C_LIGHT / f) * 1000)}}{${sh(Math.sqrt(m.kappa))}} = ${sh(lam * 1000)}$。✓`,
      ),
    };
  },
);

/** fieldRatioCases are the index of a medium and the amplitude of the electric field of a wave in it, in V/m. */
const fieldRatioCases: readonly (readonly [number, number])[] = [
  [0, 300],
  [1, 50],
  [2, 120],
  [3, 900],
  [4, 15],
  [5, 600],
  [6, 75],
  [7, 240],
  [8, 30],
  [9, 1500],
  [10, 450],
  [11, 90],
];

const fieldRatioKP = quantityKP(
  "fields-of-a-wave-in-an-insulator",
  t("The fields of a wave in an insulator", "绝缘体中电磁波的场"),
  both(
    matterIntro,
    `In vacuum $E = cB$; in the material the wave is slower and

$$B = \\frac{E}{v} = \\frac{\\sqrt{\\kappa}\\,E}{c}$$

so for the same electric field the magnetic field is larger by $\\sqrt{\\kappa}$.

> **Watch out.** Divide by the speed **in the material**, not by $c$.`,
    `在真空中 $E = cB$；在材料中波更慢，

$$B = \\frac{E}{v} = \\frac{\\sqrt{\\kappa}\\,E}{c}$$

所以同样的电场对应的磁场要大 $\\sqrt{\\kappa}$ 倍。

> **注意。** 要除以**材料中**的速度，不是 $c$。`,
  ),
  fieldRatioCases,
  ([i, e]) => {
    const m = mediumAt(i);
    const b = (Math.sqrt(m.kappa) * e) / C_LIGHT;
    return {
      prompt: t(
        `A wave travels through ${m.en}, whose dielectric constant at its frequency is $${m.kappa}$ and whose permeability is that of vacuum. Its electric field has amplitude $${e}\\ \\mathrm{V/m}$. What is the amplitude of its magnetic field? (${cTex}.)`,
        `一列波在${m.zh}中传播，该频率下其介电常量为 $${m.kappa}$，磁导率与真空相同。它的电场振幅为 $${e}\\ \\mathrm{V/m}$。它的磁场振幅是多少？（${cTex}。）`,
      ),
      answer: b * 1e6,
      unit: "µT",
      mistakes: [
        miss(
          (e / C_LIGHT) * 1e6,
          "E = cB holds in vacuum; in the material divide by the slower speed v = c/√κ.",
          "E = cB 只在真空中成立；在材料中要除以较慢的速度 v = c/√κ。",
        ),
        miss(((e * m.kappa) / C_LIGHT) * 1e6, "v = c/√κ, so multiply by √κ, not κ.", "v = c/√κ，所以乘以 √κ，不是 κ。"),
        miss(
          (e / (C_LIGHT * Math.sqrt(m.kappa))) * 1e6,
          "B = E/v and v is smaller than c, so B is larger than E/c.",
          "B = E/v，v 小于 c，所以 B 大于 E/c。",
        ),
      ],
      reason: t(
        `$$v = \\frac{c}{\\sqrt{${m.kappa}}} = ${qv(C_LIGHT / Math.sqrt(m.kappa), "m/s")}, \\qquad B = \\frac{${e}}{${sh(C_LIGHT / Math.sqrt(m.kappa))}} = ${qv(b, "T")} = ${qv(b * 1e6, "µT")}$$`,
        `$$v = \\frac{c}{\\sqrt{${m.kappa}}} = ${qv(C_LIGHT / Math.sqrt(m.kappa), "m/s")}, \\qquad B = \\frac{${e}}{${sh(C_LIGHT / Math.sqrt(m.kappa))}} = ${qv(b, "T")} = ${qv(b * 1e6, "µT")}$$`,
      ),
      check: t(
        `In vacuum the same $E$ goes with $${qv((e / C_LIGHT) * 1e6, "µT")}$; here $B$ is $\\sqrt{${m.kappa}} = ${sh(Math.sqrt(m.kappa))}$ times that. ✓`,
        `在真空中同样的 $E$ 对应 $${qv((e / C_LIGHT) * 1e6, "µT")}$；这里 $B$ 是它的 $\\sqrt{${m.kappa}} = ${sh(Math.sqrt(m.kappa))}$ 倍。✓`,
      ),
    };
  },
);

/** electromagneticWavesInMatter teaches the speed, wavelength and fields of electromagnetic waves in an insulator. */
export const electromagneticWavesInMatter: TopicDef = {
  id: "electromagnetic-waves-in-matter",
  title: t("Electromagnetic Waves in Matter", "介质中的电磁波"),
  summary: t(
    "Find the speed c/√κ of an electromagnetic wave in an insulator, its shorter wavelength there, and its magnetic field B = E/v, using n = √κ.",
    "利用 n = √κ，求电磁波在绝缘体中的速度 c/√κ、在其中缩短的波长，以及磁场 B = E/v。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["the-electromagnetic-spectrum", "dielectrics", "refractive-index-and-speed"],
  encompasses: [],
  intro: t(
    `Maxwell found the speed of light from $\\varepsilon_0$ and $\\mu_0$. Inside an insulator the same equations hold with the material's permittivity in place of $\\varepsilon_0$, and the wave slows down.

This ties together two numbers that seem unrelated: the dielectric constant measured with a capacitor, and the refractive index measured with a prism.

In this lesson you find the speed of a wave in an insulator, its wavelength there, and its magnetic field.`,
    `麦克斯韦由 $\\varepsilon_0$ 和 $\\mu_0$ 求出了光速。在绝缘体内部，同样的方程组成立，只是用材料的电容率代替 $\\varepsilon_0$，于是波变慢了。

这把两个看似无关的数联系了起来：用电容器测出的介电常量，和用棱镜测出的折射率。

这节课求电磁波在绝缘体中的速度、在其中的波长以及它的磁场。`,
  ),
  knowledgePoints: [speedKP, wavelengthKP, fieldRatioKP],
};

// Standing electromagnetic waves

const standingIntro = t(
  `A wave reflected from a perfect conductor runs back over itself and makes a **standing electromagnetic wave**. The electric field must be zero at the conductor's surface, so that surface is a **nodal plane** of $\\vec E$; further nodal planes of $\\vec E$ lie every $\\frac{\\lambda}{2}$. The nodal planes of $\\vec B$ lie halfway between them, where $\\vec E$ is largest.

Between two parallel conducting plates a distance $L$ apart, both must be nodal planes of $\\vec E$, so only waves with

$$L = n\\,\\frac{\\lambda_n}{2}, \\qquad f_n = \\frac{nc}{2L} \\qquad (n = 1, 2, 3, \\ldots)$$

can stand between them. These are the **normal modes** of the cavity. Take ${cTex}.`,
  `被理想导体反射的波沿原路返回，与入射波叠加，形成**电磁驻波**。导体表面处电场必须为零，所以该表面是 $\\vec E$ 的**波节面**；其他的 $\\vec E$ 波节面每隔 $\\frac{\\lambda}{2}$ 出现一个。$\\vec B$ 的波节面位于它们正中间，即 $\\vec E$ 最大的地方。

在相距 $L$ 的两块平行导体板之间，两板都必须是 $\\vec E$ 的波节面，所以只有满足

$$L = n\\,\\frac{\\lambda_n}{2}, \\qquad f_n = \\frac{nc}{2L} \\qquad (n = 1, 2, 3, \\ldots)$$

的波才能在它们之间形成驻波。这些是腔的**简正模**。取 ${cTex}。`,
);

/** nodeCases are the frequency of a standing wave in GHz and what is asked: the spacing of nodal planes of E, or the distance from a node of E to the nearest node of B. */
const nodeCases: readonly (readonly [number, "nodes" | "eb"])[] = [
  [2.45, "nodes"],
  [10, "eb"],
  [5, "nodes"],
  [24, "eb"],
  [1.2, "nodes"],
  [3, "eb"],
  [0.915, "nodes"],
  [6, "eb"],
  [15, "nodes"],
  [2.45, "eb"],
  [35, "nodes"],
  [1.5, "eb"],
];

const nodeKP = quantityKP(
  "nodal-planes-of-a-standing-wave",
  t("Nodal planes of a standing electromagnetic wave", "电磁驻波的波节面"),
  both(
    standingIntro,
    `Nodal planes of $\\vec E$ are $\\frac{\\lambda}{2}$ apart, and so are those of $\\vec B$; each nodal plane of $\\vec B$ is $\\frac{\\lambda}{4}$ from the nearest nodal plane of $\\vec E$. In a microwave oven the food heats least at the nodal planes of $\\vec E$, which is why it turns on a plate.

> **Watch out.** Neighbouring nodes are half a wavelength apart, not a whole one.`,
    `$\\vec E$ 的波节面相距 $\\frac{\\lambda}{2}$，$\\vec B$ 的也一样；每个 $\\vec B$ 波节面与最近的 $\\vec E$ 波节面相距 $\\frac{\\lambda}{4}$。在微波炉中，食物在 $\\vec E$ 的波节面处加热最少，所以要放在转盘上转动。

> **注意。** 相邻波节相距半个波长，不是一个波长。`,
  ),
  nodeCases,
  ([fghz, ask]) => {
    const lam = C_LIGHT / (fghz * 1e9);
    const d = ask === "nodes" ? lam / 2 : lam / 4;
    return {
      prompt:
        ask === "nodes"
          ? t(
              `A standing electromagnetic wave of frequency $${fghz}\\ \\mathrm{GHz}$ forms in front of a metal wall. How far apart are neighbouring nodal planes of its electric field? (${cTex}.)`,
              `频率为 $${fghz}\\ \\mathrm{GHz}$ 的电磁驻波在金属墙前形成。它的电场相邻波节面相距多远？（${cTex}。）`,
            )
          : t(
              `A standing electromagnetic wave of frequency $${fghz}\\ \\mathrm{GHz}$ forms in front of a metal wall. How far is a nodal plane of its electric field from the nearest nodal plane of its magnetic field? (${cTex}.)`,
              `频率为 $${fghz}\\ \\mathrm{GHz}$ 的电磁驻波在金属墙前形成。它的电场波节面与最近的磁场波节面相距多远？（${cTex}。）`,
            ),
      answer: d * 100,
      unit: "cm",
      mistakes:
        ask === "nodes"
          ? [
              miss(lam * 100, "Neighbouring nodes are half a wavelength apart.", "相邻波节相距半个波长。"),
              miss(
                (lam / 4) * 100,
                "λ/4 separates a node of E from a node of B; nodes of E are λ/2 apart.",
                "λ/4 是 E 的波节与 B 的波节之间的距离；E 的波节相距 λ/2。",
              ),
            ]
          : [
              miss(
                (lam / 2) * 100,
                "λ/2 separates neighbouring nodes of E; a node of B lies halfway between them.",
                "λ/2 是相邻 E 波节之间的距离；B 的波节在它们正中间。",
              ),
              miss(lam * 100, "A node of B lies a quarter wavelength from a node of E.", "B 的波节与 E 的波节相距四分之一波长。"),
              miss(0, "The nodes of E and B do not coincide: B is largest where E is zero.", "E 和 B 的波节不重合：E 为零处 B 最大。"),
            ],
      reason: t(
        `$$\\lambda = \\frac{2.998 \\times 10^{8}}{${fghz} \\times 10^{9}} = ${qv(lam * 100, "cm")}, \\qquad \\frac{\\lambda}{${ask === "nodes" ? 2 : 4}} = ${qv(d * 100, "cm")}$$`,
        `$$\\lambda = \\frac{2.998 \\times 10^{8}}{${fghz} \\times 10^{9}} = ${qv(lam * 100, "cm")}, \\qquad \\frac{\\lambda}{${ask === "nodes" ? 2 : 4}} = ${qv(d * 100, "cm")}$$`,
      ),
      check: t(
        `Measuring the node spacing and the frequency would give back $c = 2 \\times ${sh((lam / 2) * 100)}\\ \\mathrm{cm} \\times ${fghz}\\ \\mathrm{GHz} = ${qv(lam * fghz * 1e9, "m/s")}$. ✓`,
        `测出波节间距和频率，可以反过来得到 $c = 2 \\times ${sh((lam / 2) * 100)}\\ \\mathrm{cm} \\times ${fghz}\\ \\mathrm{GHz} = ${qv(lam * fghz * 1e9, "m/s")}$。✓`,
      ),
    };
  },
);

/** modeCases are the spacing of two parallel conducting plates in cm and the mode number. */
const modeCases: readonly (readonly [number, number])[] = [
  [10, 1],
  [5, 3],
  [20, 3],
  [1.5, 1],
  [30, 4],
  [2, 5],
  [12, 3],
  [8, 3],
  [50, 6],
  [0.6, 1],
  [25, 7],
  [4, 4],
];

const modeKP = quantityKP(
  "normal-modes-between-parallel-plates",
  t("Normal modes between parallel plates", "平行板之间的简正模"),
  both(
    standingIntro,
    `The lowest mode, $n = 1$, has just half a wavelength between the plates, $f_1 = \\frac{c}{2L}$; mode $n$ has $n$ half-wavelengths and $n$ times that frequency.

> **Watch out.** The plates hold $n$ **half** wavelengths: $\\lambda_n = \\frac{2L}{n}$.`,
    `最低的模 $n = 1$ 在两板之间恰好有半个波长，$f_1 = \\frac{c}{2L}$；第 $n$ 个模有 $n$ 个半波长，频率是它的 $n$ 倍。

> **注意。** 两板之间是 $n$ 个**半**波长：$\\lambda_n = \\frac{2L}{n}$。`,
  ),
  modeCases,
  ([lcm, n]) => {
    const L = lcm / 100;
    const f = (n * C_LIGHT) / (2 * L);
    return {
      prompt: t(
        `Two large parallel metal plates are $${lcm}\\ \\mathrm{cm}$ apart. What is the frequency of the standing electromagnetic wave of mode $n = ${n}$ between them? (${cTex}.)`,
        `两块大的平行金属板相距 $${lcm}\\ \\mathrm{cm}$。它们之间 $n = ${n}$ 模的电磁驻波频率是多少？（${cTex}。）`,
      ),
      answer: f / 1e9,
      unit: "GHz",
      mistakes: [
        miss(
          (n * C_LIGHT) / L / 1e9,
          "The plates hold n half wavelengths, so λ = 2L/n and f = nc/2L.",
          "两板之间是 n 个半波长，所以 λ = 2L/n，f = nc/2L。",
        ),
        miss(
          C_LIGHT / (2 * L) / 1e9,
          n === 1 ? "Use the gap in metres." : "That is the lowest mode; mode n has n times its frequency.",
          n === 1 ? "要用以米为单位的间距。" : "这是最低的模；第 n 个模的频率是它的 n 倍。",
        ),
        miss(
          (n * C_LIGHT) / (4 * L) / 1e9,
          "Both plates are nodes of E, so they are a whole number of half wavelengths apart, not quarter wavelengths.",
          "两板都是 E 的波节，所以间距是半波长的整数倍，不是四分之一波长。",
        ),
      ],
      reason: t(
        `$$f_{${n}} = \\frac{${n} \\times 2.998 \\times 10^{8}}{2 \\times ${sh(L)}} = ${qv(f, "Hz")} = ${qv(f / 1e9, "GHz")}$$`,
        `$$f_{${n}} = \\frac{${n} \\times 2.998 \\times 10^{8}}{2 \\times ${sh(L)}} = ${qv(f, "Hz")} = ${qv(f / 1e9, "GHz")}$$`,
      ),
      check: t(
        `Its wavelength $\\frac{2L}{n} = ${qv(((2 * L) / n) * 100, "cm")}$ times its frequency gives $${qv(((2 * L) / n) * f, "m/s")}$. ✓`,
        `它的波长 $\\frac{2L}{n} = ${qv(((2 * L) / n) * 100, "cm")}$ 乘以频率得 $${qv(((2 * L) / n) * f, "m/s")}$。✓`,
      ),
    };
  },
);

/** cavityCases are the length of a laser cavity in cm and the wavelength of its light in nm. */
const cavityCases: readonly (readonly [number, number])[] = [
  [30, 633],
  [15, 1064],
  [50, 514],
  [100, 633],
  [10, 1550],
  [25, 532],
  [5, 780],
  [75, 694],
  [20, 405],
  [40, 850],
  [60, 488],
  [12, 980],
];

const cavityKP = quantityKP(
  "mode-spacing-of-a-laser-cavity",
  t("The mode spacing of a laser cavity", "激光腔的纵模间隔"),
  both(
    standingIntro,
    `A laser's two mirrors act as the plates of a cavity of length $L$. Light of wavelength $\\lambda$ fits only if $n = \\frac{2L}{\\lambda}$ is a whole number, which for visible light is huge. Neighbouring modes differ in frequency by

$$\\Delta f = f_{n+1} - f_n = \\frac{c}{2L}$$

so a laser emits a comb of closely spaced frequencies.

> **Watch out.** The spacing depends on the length of the cavity only, not on the wavelength.`,
    `激光器的两面反射镜相当于长为 $L$ 的腔的两块板。只有当 $n = \\frac{2L}{\\lambda}$ 为整数时，波长为 $\\lambda$ 的光才能形成驻波；对可见光，这个数非常大。相邻模的频率相差

$$\\Delta f = f_{n+1} - f_n = \\frac{c}{2L}$$

所以激光器发出一串间隔很小的频率，像一把梳子。

> **注意。** 间隔只取决于腔长，与波长无关。`,
  ),
  cavityCases,
  ([lcm, nm]) => {
    const L = lcm / 100;
    const df = C_LIGHT / (2 * L);
    return {
      prompt: t(
        `A laser of wavelength $${nm}\\ \\mathrm{nm}$ has mirrors $${lcm}\\ \\mathrm{cm}$ apart. What is the frequency spacing between neighbouring modes of its cavity? (${cTex}.)`,
        `一台波长为 $${nm}\\ \\mathrm{nm}$ 的激光器，两面反射镜相距 $${lcm}\\ \\mathrm{cm}$。它的腔中相邻模之间的频率间隔是多少？（${cTex}。）`,
      ),
      answer: df / 1e6,
      unit: "MHz",
      mistakes: [
        miss(
          C_LIGHT / L / 1e6,
          "Neighbouring modes differ by one half wavelength over the cavity: Δf = c/2L.",
          "相邻模在腔中相差一个半波长：Δf = c/2L。",
        ),
        miss(
          C_LIGHT / (nm * 1e-9) / 1e6,
          "That is the frequency of the light itself, not the spacing between modes.",
          "这是光本身的频率，不是模之间的间隔。",
        ),
        miss(
          C_LIGHT / (4 * L) / 1e6,
          "The mirrors are nodes of E, so modes add half wavelengths, not quarter wavelengths.",
          "反射镜处是 E 的波节，所以相邻模相差半个波长，不是四分之一波长。",
        ),
      ],
      reason: t(
        `$$\\Delta f = \\frac{2.998 \\times 10^{8}}{2 \\times ${sh(L)}} = ${qv(df, "Hz")} = ${qv(df / 1e6, "MHz")}$$`,
        `$$\\Delta f = \\frac{2.998 \\times 10^{8}}{2 \\times ${sh(L)}} = ${qv(df, "Hz")} = ${qv(df / 1e6, "MHz")}$$`,
      ),
      check: t(
        `The light itself is at $${qv(C_LIGHT / (nm * 1e-9), "Hz")}$, about mode $n = \\frac{2L}{\\lambda} = ${sh((2 * L) / (nm * 1e-9))}$, so the comb's teeth are very fine. ✓`,
        `光本身的频率为 $${qv(C_LIGHT / (nm * 1e-9), "Hz")}$，约为第 $n = \\frac{2L}{\\lambda} = ${sh((2 * L) / (nm * 1e-9))}$ 个模，所以这把梳子的齿非常密。✓`,
      ),
    };
  },
);

/** standingElectromagneticWaves teaches the nodal planes of standing electromagnetic waves, the normal modes between conducting plates and the mode spacing of a laser cavity. */
export const standingElectromagneticWaves: TopicDef = {
  id: "standing-electromagnetic-waves",
  title: t("Standing Electromagnetic Waves", "电磁驻波"),
  summary: t(
    "Find the spacing λ/2 of the nodal planes of a standing electromagnetic wave, the frequencies nc/2L of the normal modes between parallel conducting plates, and the mode spacing c/2L of a laser cavity.",
    "求电磁驻波波节面的间距 λ/2、平行导体板之间简正模的频率 nc/2L，以及激光腔的纵模间隔 c/2L。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["the-electromagnetic-spectrum", "standing-waves"],
  encompasses: [],
  intro: t(
    `Electromagnetic waves reflect from metal as waves on a string reflect from a fixed end, and the two can stand just as a string does. The electric field is pinned to zero at the metal, which fixes where the nodes fall.

Standing electromagnetic waves heat food unevenly in a microwave oven, and they choose the colours a laser can emit.

In this lesson you find the spacing of the nodal planes, the frequencies of the modes between two conducting plates, and the spacing of the modes of a laser cavity.`,
    `电磁波在金属上的反射，就像弦上的波在固定端反射一样，两者都能形成驻波。金属处电场被固定为零，这就确定了波节的位置。

电磁驻波使微波炉中的食物加热不均匀，也决定了激光器能发出哪些颜色的光。

这节课求波节面的间距、两块导体板之间各模的频率，以及激光腔纵模的间隔。`,
  ),
  knowledgePoints: [nodeKP, modeKP, cavityKP],
};
