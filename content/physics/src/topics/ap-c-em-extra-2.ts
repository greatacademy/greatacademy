import type { Figure, KnowledgePointDef, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import type { QuantityProblem } from "@ga/subject-physics";
import { circuit, qty, quantityProblem, show } from "@ga/subject-physics";
import { withCheck } from "./sound.ts";

const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });
const r2 = (x: number) => Math.round(x * 100) / 100;
const svg = (w: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" font-size="13" text-anchor="middle">${body}</svg>`;
const label = (x: number, y: number, s: string, anchor = "middle") =>
  `<text x="${r2(x)}" y="${r2(y)}" stroke="none" fill="currentColor" text-anchor="${anchor}">${s}</text>`;

/** fq reads a floating-point result as an exact Q kept to six significant figures, for values of any size. */
const fq = (x: number): Q => {
  if (x === 0) return Q.zero;
  const e = Math.floor(Math.log10(Math.abs(x))) - 5;
  const m = Q.of(Math.round(x / 10 ** e));
  return e >= 0 ? m.mul(Q.of(10).pow(e)) : m.div(Q.of(10).pow(-e));
};

/** sh writes a floating-point value as LaTeX to four significant figures. */
const sh = (x: number) => show(fq(x));

/** sci writes a mantissa and a power of ten as LaTeX, such as "2.5 \times 10^{-6}". */
const sci = (m: number, e: number) => (e === 0 ? `${m}` : `${m} \\times 10^{${e}}`);

const K = 9e9;
const EPS = 8.85e-12;
const MU = 4 * Math.PI * 1e-7;
const deg = (a: number) => (a * Math.PI) / 180;
const MICRO_C = "\u00b5C";
const MICRO_H = "\u00b5H";

const takeK = t(
  " Take $k = 9.0 \\times 10^{9}\\ \\mathrm{N \\cdot m^2/C^2}$.",
  "取 $k = 9.0 \\times 10^{9}\\ \\mathrm{N \\cdot m^2/C^2}$。",
);
const takeEps = t(
  " Take $\\varepsilon_0 = 8.85 \\times 10^{-12}\\ \\mathrm{C^2/(N \\cdot m^2)}$.",
  "取 $\\varepsilon_0 = 8.85 \\times 10^{-12}\\ \\mathrm{C^2/(N \\cdot m^2)}$。",
);
const takeMu = t(
  " Take $\\mu_0 = 4\\pi \\times 10^{-7}\\ \\mathrm{T \\cdot m/A}$.",
  "取 $\\mu_0 = 4\\pi \\times 10^{-7}\\ \\mathrm{T \\cdot m/A}$。",
);

/** ask joins a prompt in both locales with an optional note of constants. */
const ask = (en: string, zh: string, note?: Text): Text => (note ? t(`${en}${note.en}`, `${zh}${note["zh-CN"]}`) : t(en, zh));

/** QuantityKP describes a knowledge point whose problems are numerical, one for each of its cases. */
interface QuantityKP<C> {
  readonly id: string;
  readonly title: Text;
  readonly explanation: Text;
  readonly cases: readonly C[];
  readonly make: (c: C) => QuantityProblem;
  readonly figure?: (c: C) => Figure;
}

/** quantityKP makes a knowledge point that asks the case the seed selects, with its figure when it has one. */
function quantityKP<C>(def: QuantityKP<C>): KnowledgePointDef {
  return {
    id: def.id,
    title: def.title,
    explanation: def.explanation,
    generate(rng) {
      const c = rng.cycle(def.cases);
      const problem = quantityProblem(def.make(c));
      return def.figure ? { ...problem, figure: def.figure(c) } : problem;
    },
  };
}

// Fields of an electric dipole

/** DipoleCase is a dipole of charges ±q in nC, d cm apart, and a point r cm from its midpoint. */
interface DipoleCase {
  readonly q: number;
  readonly d: number;
  readonly r: number;
}

/** dipoleFigure draws the two charges to scale, with P on their axis beyond +q or on their perpendicular bisector. */
const dipoleFigure = (c: DipoleCase, onAxis: boolean) => {
  const s = onAxis ? 170 / (c.r + c.d / 2 + 0.5 * c.d) : Math.min(120 / c.r, 150 / c.d);
  const [x0, y0] = onAxis ? [40 + (c.d / 2) * s + 10, 70] : [140, 150];
  const xm = x0 - (c.d / 2) * s;
  const xp = x0 + (c.d / 2) * s;
  const P: [number, number] = onAxis ? [x0 + c.r * s, y0] : [x0, y0 - c.r * s];
  const body = [
    `<circle cx="${r2(xm)}" cy="${y0}" r="7"/>`,
    `<circle class="accent" cx="${r2(xp)}" cy="${y0}" r="7"/>`,
    label(xm, y0 + 4.5, "−"),
    label(xp, y0 + 4.5, "+"),
    `<circle cx="${r2(P[0])}" cy="${r2(P[1])}" r="2.5" fill="currentColor" stroke="none"/>`,
    label(P[0] + (onAxis ? 0 : 12), P[1] - 8, "P"),
    `<path d="M${r2(xm)} ${y0 + 22} H${r2(xp)} M${r2(xm)} ${y0 + 17} V${y0 + 27} M${r2(xp)} ${y0 + 17} V${y0 + 27}" stroke-width="1"/>`,
    label(x0, y0 + 40, "d"),
    onAxis
      ? `<path d="M${r2(xm + 7)} ${y0} H${r2(xp - 7)} M${r2(xp + 7)} ${y0} H${r2(P[0])}" stroke-dasharray="4 3" stroke-width="1"/><path d="M${r2(x0)} ${y0 - 22} H${r2(P[0])} M${r2(x0)} ${y0 - 27} V${y0 - 17} M${r2(P[0])} ${y0 - 27} V${y0 - 17}" stroke-width="1"/>${label((x0 + P[0]) / 2, y0 - 30, "r")}`
      : `<path d="M${r2(x0)} ${y0} V${r2(P[1])}" stroke-dasharray="4 3" stroke-width="1"/>${label(x0 - 10, (y0 + P[1]) / 2 + 4, "r", "end")}`,
  ].join("");
  return fig(
    svg(280, onAxis ? 120 : 200, body),
    onAxis
      ? "Charges −q and +q a distance d apart, with P on the line through them, a distance r from their midpoint on the side of +q."
      : "Charges −q and +q a distance d apart, with P on their perpendicular bisector, a distance r from their midpoint.",
    onAxis
      ? "电荷 −q 与 +q 相距 d，P 在两电荷的连线上，位于 +q 一侧，到连线中点的距离为 r。"
      : "电荷 −q 与 +q 相距 d，P 在两电荷连线的中垂线上，到连线中点的距离为 r。",
  );
};

const axisCases: readonly DipoleCase[] = [
  { q: 2, d: 2, r: 3 },
  { q: 5, d: 4, r: 5 },
  { q: 3, d: 1, r: 2 },
  { q: 8, d: 2, r: 4 },
  { q: 4, d: 6, r: 9 },
  { q: 10, d: 2, r: 3 },
  { q: 6, d: 4, r: 10 },
  { q: 1.5, d: 1, r: 1.5 },
  { q: 12, d: 3, r: 6 },
  { q: 2.5, d: 2, r: 5 },
  { q: 7, d: 5, r: 8 },
  { q: 9, d: 1, r: 3 },
];

const dipoleAxis = quantityKP({
  id: "field-on-the-axis-of-a-dipole",
  title: t("The field on the axis of a dipole", "电偶极子轴线上的电场"),
  explanation: t(
    `Charges $+q$ and $-q$ a distance $d$ apart form an **electric dipole** of moment $p = qd$, pointing from $-q$ to $+q$. On the line through them, at a distance $r$ from the midpoint on the side of $+q$, the two fields point in opposite directions and the nearer charge wins:
$$E = kq\\left[\\frac{1}{(r - d/2)^{2}} - \\frac{1}{(r + d/2)^{2}}\\right] = \\frac{2kpr}{(r^{2} - d^{2}/4)^{2}},$$
along $\\vec p$. Far away, $r \\gg d$, this becomes $E \\approx \\frac{2kp}{r^{3}}$: the field of a dipole falls off as $\\frac{1}{r^{3}}$, faster than that of one charge, because the two fields nearly cancel.

> **Watch out.** On the axis the two fields point in opposite directions, so subtract them. Close to the dipole, $\\frac{2kp}{r^{3}}$ is too small: use the exact difference.`,
    `相距 $d$ 的电荷 $+q$ 与 $-q$ 组成**电偶极子**，电偶极矩 $p = qd$，方向由 $-q$ 指向 $+q$。在两电荷的连线上、$+q$ 一侧、到中点距离为 $r$ 处，两个电场方向相反，较近的电荷占优：
$$E = kq\\left[\\frac{1}{(r - d/2)^{2}} - \\frac{1}{(r + d/2)^{2}}\\right] = \\frac{2kpr}{(r^{2} - d^{2}/4)^{2}}$$
方向沿 $\\vec p$。在远处 $r \\gg d$，它变为 $E \\approx \\frac{2kp}{r^{3}}$：两个电场几乎抵消，所以电偶极子的电场按 $\\frac{1}{r^{3}}$ 减小，比单个电荷的电场减小得快。

> **注意。** 在轴线上两个电场方向相反，要相减。离电偶极子较近时，$\\frac{2kp}{r^{3}}$ 偏小，要用精确的差。`,
  ),
  cases: axisCases,
  figure: (c) => dipoleFigure(c, true),
  make(c) {
    const [q, d, r] = [c.q * 1e-9, c.d / 100, c.r / 100];
    const [a, b] = [r - d / 2, r + d / 2];
    const E = K * q * (1 / (a * a) - 1 / (b * b));
    const far = (2 * K * q * d) / r ** 3;
    return {
      prompt: ask(
        `Charges of $+${c.q}\\ \\mathrm{nC}$ and $-${c.q}\\ \\mathrm{nC}$ are $${c.d}\\ \\mathrm{cm}$ apart. Point P lies on the line through them, $${c.r}\\ \\mathrm{cm}$ from their midpoint on the side of the positive charge. Find the size of the electric field at P.`,
        `电荷 $+${c.q}\\ \\mathrm{nC}$ 与 $-${c.q}\\ \\mathrm{nC}$ 相距 $${c.d}\\ \\mathrm{cm}$。P 点在两电荷的连线上，位于正电荷一侧，到连线中点 $${c.r}\\ \\mathrm{cm}$。求 P 点电场强度的大小。`,
        takeK,
      ),
      answer: fq(E),
      unit: "N/C",
      mistakes: [
        {
          value: fq(far),
          why: t(
            "That is the far-field rule $\\frac{2kp}{r^3}$; P is too close for it.",
            "这是远处的近似式 $\\frac{2kp}{r^3}$；P 点离得太近，不能用。",
          ),
        },
        {
          value: fq(K * q * (1 / (a * a) + 1 / (b * b))),
          why: t("The two fields point in opposite directions on the axis: subtract them.", "轴线上两个电场方向相反，应当相减。"),
        },
      ],
      solution: withCheck(
        t(
          `P is $r - \\frac{d}{2} = ${sh(a)}\\ \\mathrm{m}$ from $+q$ and $r + \\frac{d}{2} = ${sh(b)}\\ \\mathrm{m}$ from $-q$. The field of $+q$ points away from the dipole, that of $-q$ towards it.\n\n$E = kq\\left[\\frac{1}{${sh(a)}^{2}} - \\frac{1}{${sh(b)}^{2}}\\right] \\approx ${qty(fq(E), "N/C")}$, pointing away from the dipole along $\\vec p$.`,
          `P 到 $+q$ 的距离为 $r - \\frac{d}{2} = ${sh(a)}\\ \\mathrm{m}$，到 $-q$ 的距离为 $r + \\frac{d}{2} = ${sh(b)}\\ \\mathrm{m}$。$+q$ 的电场背离电偶极子，$-q$ 的电场指向它。\n\n$E = kq\\left[\\frac{1}{${sh(a)}^{2}} - \\frac{1}{${sh(b)}^{2}}\\right] \\approx ${qty(fq(E), "N/C")}$，沿 $\\vec p$ 背离电偶极子。`,
        ),
        t(
          `The far-field rule gives $\\frac{2kp}{r^{3}} \\approx ${sh(far)}\\ \\mathrm{N/C}$. The exact field $\\frac{2kpr}{(r^2 - d^2/4)^2}$ must be a little larger, since $r^2 - \\frac{d^2}{4} < r^2$, and it is. ✓`,
          `远处近似式给出 $\\frac{2kp}{r^{3}} \\approx ${sh(far)}\\ \\mathrm{N/C}$。由于 $r^2 - \\frac{d^2}{4} < r^2$，精确值 $\\frac{2kpr}{(r^2 - d^2/4)^2}$ 应略大于它，确实如此。✓`,
        ),
      ),
    };
  },
});

const bisectorCases: readonly DipoleCase[] = [
  { q: 4, d: 2, r: 3 },
  { q: 6, d: 4, r: 4 },
  { q: 2, d: 2, r: 2 },
  { q: 10, d: 6, r: 4 },
  { q: 3, d: 1, r: 2 },
  { q: 8, d: 4, r: 6 },
  { q: 5, d: 2, r: 5 },
  { q: 12, d: 6, r: 8 },
  { q: 1, d: 2, r: 1 },
  { q: 9, d: 4, r: 3 },
  { q: 7, d: 3, r: 4 },
  { q: 15, d: 8, r: 6 },
];

const dipoleBisector = quantityKP({
  id: "field-on-the-bisector-of-a-dipole",
  title: t("The field on the bisector of a dipole", "电偶极子中垂线上的电场"),
  explanation: t(
    `On the perpendicular bisector of a dipole, at a distance $r$ from its midpoint, each charge is $s = \\sqrt{r^{2} + d^{2}/4}$ away and gives a field $\\frac{kq}{s^{2}}$. The components along the bisector cancel; the components parallel to the axis add, each a fraction $\\frac{d/2}{s}$ of the field:
$$E = 2\\cdot\\frac{kq}{s^{2}}\\cdot\\frac{d}{2s} = \\frac{kp}{(r^{2} + d^{2}/4)^{3/2}},$$
pointing parallel to the axis, from the side of $+q$ to the side of $-q$: opposite to $\\vec p$. Far away it becomes $\\frac{kp}{r^{3}}$, half the field at the same distance on the axis.

> **Watch out.** The field on the bisector is not zero: only the components along the bisector cancel. Nor is it $\\frac{2kq}{s^2}$, which adds the two fields as if they were parallel.`,
    `在电偶极子的中垂线上、到中点距离为 $r$ 处，每个电荷都相距 $s = \\sqrt{r^{2} + d^{2}/4}$，产生的电场为 $\\frac{kq}{s^{2}}$。沿中垂线的分量相互抵消；平行于轴线的分量相加，各占电场的 $\\frac{d/2}{s}$：
$$E = 2\\cdot\\frac{kq}{s^{2}}\\cdot\\frac{d}{2s} = \\frac{kp}{(r^{2} + d^{2}/4)^{3/2}}$$
方向平行于轴线，由 $+q$ 一侧指向 $-q$ 一侧，与 $\\vec p$ 相反。在远处它变为 $\\frac{kp}{r^{3}}$，是同一距离处轴线上电场的一半。

> **注意。** 中垂线上的电场不为零：抵消的只是沿中垂线的分量。它也不是 $\\frac{2kq}{s^2}$，那是把两个电场当作同向相加。`,
  ),
  cases: bisectorCases,
  figure: (c) => dipoleFigure(c, false),
  make(c) {
    const [q, d, r] = [c.q * 1e-9, c.d / 100, c.r / 100];
    const s = Math.sqrt(r * r + (d * d) / 4);
    const E = (K * q * d) / s ** 3;
    const far = (K * q * d) / r ** 3;
    return {
      prompt: ask(
        `Charges of $+${c.q}\\ \\mathrm{nC}$ and $-${c.q}\\ \\mathrm{nC}$ are $${c.d}\\ \\mathrm{cm}$ apart. Point P lies on the perpendicular bisector of the line joining them, $${c.r}\\ \\mathrm{cm}$ from its midpoint. Find the size of the electric field at P.`,
        `电荷 $+${c.q}\\ \\mathrm{nC}$ 与 $-${c.q}\\ \\mathrm{nC}$ 相距 $${c.d}\\ \\mathrm{cm}$。P 点在两电荷连线的中垂线上，到连线中点 $${c.r}\\ \\mathrm{cm}$。求 P 点电场强度的大小。`,
        takeK,
      ),
      answer: fq(E),
      unit: "N/C",
      mistakes: [
        {
          value: Q.zero,
          why: t(
            "Only the components along the bisector cancel; those parallel to the axis add.",
            "抵消的只是沿中垂线的分量，平行于轴线的分量相加。",
          ),
        },
        {
          value: fq((2 * K * q) / (s * s)),
          why: t(
            "The two fields are not parallel: take only their components parallel to the axis.",
            "两个电场并不同向，只取平行于轴线的分量。",
          ),
        },
        {
          value: fq(far),
          why: t(
            "That is the far-field rule $\\frac{kp}{r^3}$; P is too close for it.",
            "这是远处的近似式 $\\frac{kp}{r^3}$；P 点离得太近，不能用。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `Each charge is $s = \\sqrt{r^{2} + d^{2}/4} = ${sh(s)}\\ \\mathrm{m}$ from P and gives $\\frac{kq}{s^{2}} \\approx ${sh((K * q) / (s * s))}\\ \\mathrm{N/C}$. The components parallel to the axis are a fraction $\\frac{d/2}{s} = ${sh(d / 2 / s)}$ of it, and they add.\n\n$E = \\frac{kqd}{s^{3}} \\approx ${qty(fq(E), "N/C")}$, parallel to the axis, from the side of $+q$ towards the side of $-q$.`,
          `每个电荷到 P 的距离为 $s = \\sqrt{r^{2} + d^{2}/4} = ${sh(s)}\\ \\mathrm{m}$，电场为 $\\frac{kq}{s^{2}} \\approx ${sh((K * q) / (s * s))}\\ \\mathrm{N/C}$。平行于轴线的分量是它的 $\\frac{d/2}{s} = ${sh(d / 2 / s)}$ 倍，两者相加。\n\n$E = \\frac{kqd}{s^{3}} \\approx ${qty(fq(E), "N/C")}$，平行于轴线，由 $+q$ 一侧指向 $-q$ 一侧。`,
        ),
        t(
          `Since $s > r$, the field must be smaller than the far-field value $\\frac{kp}{r^{3}} \\approx ${sh(far)}\\ \\mathrm{N/C}$, and it is. ✓`,
          `由于 $s > r$，电场应小于远处近似值 $\\frac{kp}{r^{3}} \\approx ${sh(far)}\\ \\mathrm{N/C}$，确实如此。✓`,
        ),
      ),
    };
  },
});

/** PotentialCase is a dipole of ±q nC, d mm apart, and a far point r cm away at theta degrees to its moment. */
interface PotentialCase {
  readonly q: number;
  readonly d: number;
  readonly r: number;
  readonly th: number;
}

const potentialCases: readonly PotentialCase[] = [
  { q: 2, d: 2, r: 10, th: 0 },
  { q: 5, d: 1, r: 20, th: 60 },
  { q: 3, d: 4, r: 15, th: 30 },
  { q: 8, d: 2, r: 25, th: 120 },
  { q: 4, d: 5, r: 10, th: 150 },
  { q: 6, d: 3, r: 30, th: 180 },
  { q: 10, d: 1, r: 12, th: 60 },
  { q: 1, d: 6, r: 8, th: 30 },
  { q: 12, d: 2, r: 40, th: 0 },
  { q: 7, d: 4, r: 20, th: 120 },
  { q: 9, d: 3, r: 18, th: 150 },
  { q: 2.5, d: 8, r: 16, th: 60 },
];

const dipolePotential = quantityKP({
  id: "potential-far-from-a-dipole",
  title: t("The potential far from a dipole", "远离电偶极子处的电势"),
  explanation: t(
    `The potential is a scalar, so the potentials of the two charges simply add: $V = kq\\left(\\frac{1}{r_+} - \\frac{1}{r_-}\\right)$. At a point far away, a distance $r$ from the midpoint at an angle $\\theta$ to $\\vec p$, the distances differ by almost exactly $d\\cos\\theta$, so
$$V \\approx \\frac{kq\\,d\\cos\\theta}{r^{2}} = \\frac{kp\\cos\\theta}{r^{2}}.$$
It is positive on the side of $+q$ ($\\theta < 90^\\circ$), negative on the side of $-q$, and zero on the bisector, where $\\theta = 90^\\circ$. It falls off as $\\frac{1}{r^{2}}$, one power faster than the potential of one charge.

> **Watch out.** Keep the $\\cos\\theta$, and its sign: on the side of $-q$ the potential is negative. The angle is measured from $\\vec p$, which points from $-q$ to $+q$.`,
    `电势是标量，两个电荷的电势直接相加：$V = kq\\left(\\frac{1}{r_+} - \\frac{1}{r_-}\\right)$。在远处、到中点距离为 $r$、与 $\\vec p$ 成 $\\theta$ 角的点，两段距离之差几乎正好是 $d\\cos\\theta$，所以
$$V \\approx \\frac{kq\\,d\\cos\\theta}{r^{2}} = \\frac{kp\\cos\\theta}{r^{2}}$$
在 $+q$ 一侧（$\\theta < 90^\\circ$）为正，在 $-q$ 一侧为负，在中垂线上（$\\theta = 90^\\circ$）为零。它按 $\\frac{1}{r^{2}}$ 减小，比单个电荷的电势快一个幂次。

> **注意。** 不要丢掉 $\\cos\\theta$ 及其符号：在 $-q$ 一侧电势为负。角度从 $\\vec p$ 量起，$\\vec p$ 由 $-q$ 指向 $+q$。`,
  ),
  cases: potentialCases,
  make(c) {
    const p = c.q * 1e-9 * c.d * 1e-3;
    const r = c.r / 100;
    const cos = Math.cos(deg(c.th));
    const V = (K * p * cos) / (r * r);
    const rp = Math.sqrt(r * r + (c.d * 1e-3) ** 2 / 4 - r * c.d * 1e-3 * cos);
    const rm = Math.sqrt(r * r + (c.d * 1e-3) ** 2 / 4 + r * c.d * 1e-3 * cos);
    const exact = K * c.q * 1e-9 * (1 / rp - 1 / rm);
    return {
      prompt: ask(
        `A dipole is made of charges $\\pm ${c.q}\\ \\mathrm{nC}$ that are $${c.d}\\ \\mathrm{mm}$ apart. Find the electric potential at a point $${c.r}\\ \\mathrm{cm}$ from its centre, on a line at $${c.th}^\\circ$ to the dipole moment $\\vec p$ (which points from $-q$ to $+q$).`,
        `电偶极子由相距 $${c.d}\\ \\mathrm{mm}$ 的电荷 $\\pm ${c.q}\\ \\mathrm{nC}$ 组成。求距其中心 $${c.r}\\ \\mathrm{cm}$、所在直线与电偶极矩 $\\vec p$（由 $-q$ 指向 $+q$）成 $${c.th}^\\circ$ 角的点的电势。`,
        takeK,
      ),
      answer: fq(V),
      unit: "V",
      mistakes: [
        { value: fq((K * p) / (r * r)), why: t("The factor $\\cos\\theta$ is missing.", "漏掉了因子 $\\cos\\theta$。") },
        {
          value: fq((K * p * cos) / r),
          why: t(
            "A dipole's potential falls off as $\\frac{1}{r^2}$, not $\\frac{1}{r}$.",
            "电偶极子的电势按 $\\frac{1}{r^2}$ 减小，不是 $\\frac{1}{r}$。",
          ),
        },
        {
          value: fq((K * p * Math.sin(deg(c.th))) / (r * r)),
          why: t("Use the cosine of the angle from $\\vec p$, not the sine.", "应当用与 $\\vec p$ 夹角的余弦，而不是正弦。"),
        },
      ],
      solution: withCheck(
        t(
          `$p = qd = ${sci(c.q, -9)} \\times ${sci(c.d, -3)} = ${sh(p)}\\ \\mathrm{C \\cdot m}$, and $r = ${sh(r)}\\ \\mathrm{m}$ is far larger than $d$.\n\n$V = \\frac{kp\\cos\\theta}{r^{2}} = \\frac{9.0 \\times 10^{9} \\times ${sh(p)} \\times ${sh(cos)}}{${sh(r)}^{2}} \\approx ${qty(fq(V), "V")}$.`,
          `$p = qd = ${sci(c.q, -9)} \\times ${sci(c.d, -3)} = ${sh(p)}\\ \\mathrm{C \\cdot m}$，$r = ${sh(r)}\\ \\mathrm{m}$ 远大于 $d$。\n\n$V = \\frac{kp\\cos\\theta}{r^{2}} = \\frac{9.0 \\times 10^{9} \\times ${sh(p)} \\times ${sh(cos)}}{${sh(r)}^{2}} \\approx ${qty(fq(V), "V")}$。`,
        ),
        t(
          `Adding the two potentials exactly, $kq\\left(\\frac{1}{r_+} - \\frac{1}{r_-}\\right)$ with the distances from the law of cosines, gives $${sh(exact)}\\ \\mathrm{V}$: the same to well within a percent, as it should be so far away. ✓`,
          `用余弦定理求出两段距离，精确相加 $kq\\left(\\frac{1}{r_+} - \\frac{1}{r_-}\\right)$ 得 $${sh(exact)}\\ \\mathrm{V}$，相差远小于百分之一；离得这么远，理应如此。✓`,
        ),
      ),
    };
  },
});

/** electricFieldsOfDipoles is the topic of the field and potential of an electric dipole, exactly and far away. */
export const electricFieldsOfDipoles: TopicDef = {
  id: "electric-fields-of-dipoles",
  title: t("Fields and Potentials of a Dipole", "电偶极子的电场与电势"),
  summary: t(
    "Add the fields of the two charges of a dipole on its axis and on its bisector, and its potential far away, which falls off as 1/r².",
    "把电偶极子两个电荷的电场在轴线上和中垂线上相加，并求远处按 1/r² 减小的电势。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electric-dipoles-in-uniform-fields", "electric-potential"],
  encompasses: [],
  intro: t(
    `A molecule of water, an antenna and the charges on a cell membrane all act as **dipoles**: equal and opposite charges a small distance apart. Their fields almost cancel far away, which is why they fall off faster than the field of a single charge. Here we add the two fields exactly where the geometry is simple, and find how the potential falls off far away.`,
    `水分子、天线、细胞膜上的电荷，都可以看作**电偶极子**：相距很近的等量异号电荷。在远处它们的电场几乎抵消，所以比单个电荷的电场减小得快。本课在几何关系简单的位置把两个电场精确相加，并求出远处电势减小的规律。`,
  ),
  knowledgePoints: [dipoleAxis, dipoleBisector, dipolePotential],
};

// Fields of charged slabs

/** SlabCase is a slab of charge density rho in µC/m³ and thickness t cm, and a distance x cm. */
interface SlabCase {
  readonly rho: number;
  readonly t: number;
  readonly x: number;
}

const slabInsideCases: readonly SlabCase[] = [
  { rho: 2, t: 10, x: 2 },
  { rho: 5, t: 8, x: 1 },
  { rho: 1, t: 20, x: 6 },
  { rho: 3, t: 6, x: 2 },
  { rho: 8, t: 4, x: 1.5 },
  { rho: 4, t: 12, x: 5 },
  { rho: 6, t: 10, x: 4 },
  { rho: 10, t: 2, x: 0.5 },
  { rho: 1.5, t: 30, x: 10 },
  { rho: 7, t: 5, x: 2 },
  { rho: 2.5, t: 16, x: 3 },
  { rho: 12, t: 3, x: 1 },
];

const slabInside = quantityKP({
  id: "field-inside-a-charged-slab",
  title: t("The field inside a charged slab", "带电平板层内部的电场"),
  explanation: t(
    `Take a large flat slab of insulator, thickness $t$, with a uniform charge density $\\rho$. By symmetry its field is at right angles to the slab, zero on its central plane, and the same size at equal distances on either side. For a Gaussian box of face area $S$ whose faces are at $\\pm x$ from the central plane, the flux comes out through **both** faces:
$$2ES = \\frac{\\rho \\cdot S \\cdot 2x}{\\varepsilon_0} \\quad\\Longrightarrow\\quad E = \\frac{\\rho x}{\\varepsilon_0}\\qquad(|x| \\le t/2).$$
The field grows in proportion to the distance from the central plane, up to $\\frac{\\rho t}{2\\varepsilon_0}$ at the faces.

> **Watch out.** Measure $x$ from the **central plane**, not from a face. The box has two faces, and it holds the charge of a thickness $2x$.`,
    `取一块很大的绝缘平板层，厚度为 $t$，电荷体密度 $\\rho$ 均匀。由对称性，电场垂直于板面，在中心平面上为零，在两侧相同距离处大小相等。取两个底面分别位于中心平面两侧 $\\pm x$ 处、底面积为 $S$ 的高斯面，电通量从**两个**底面穿出：
$$2ES = \\frac{\\rho \\cdot S \\cdot 2x}{\\varepsilon_0} \\quad\\Longrightarrow\\quad E = \\frac{\\rho x}{\\varepsilon_0}\\qquad(|x| \\le t/2)$$
电场与到中心平面的距离成正比，在板面处达到 $\\frac{\\rho t}{2\\varepsilon_0}$。

> **注意。** $x$ 要从**中心平面**量起，而不是从板面量起。高斯面有两个底面，包含厚度为 $2x$ 的电荷。`,
  ),
  cases: slabInsideCases,
  make(c) {
    const [rho, t0, x] = [c.rho * 1e-6, c.t / 100, c.x / 100];
    const E = (rho * x) / EPS;
    const face = (rho * t0) / (2 * EPS);
    return {
      prompt: ask(
        `A large flat slab of insulator $${c.t}\\ \\mathrm{cm}$ thick carries a uniform charge density of $${c.rho}\\ \\mu\\mathrm{C/m^3}$. Find the size of the electric field inside it, $${c.x}\\ \\mathrm{cm}$ from its central plane, far from its edges.`,
        `一块很大的绝缘平板层厚 $${c.t}\\ \\mathrm{cm}$，电荷体密度均匀，为 $${c.rho}\\ \\mu\\mathrm{C/m^3}$。求板内、距中心平面 $${c.x}\\ \\mathrm{cm}$ 处（远离板的边缘）电场强度的大小。`,
        takeEps,
      ),
      answer: fq(E),
      unit: "N/C",
      mistakes: [
        {
          value: fq(E / 2),
          why: t(
            "The Gaussian box has two faces, and it holds the charge of a thickness $2x$.",
            "高斯面有两个底面，包含厚度为 $2x$ 的电荷。",
          ),
        },
        {
          value: fq(face),
          why: t("That is the field at the faces and outside; inside it is smaller.", "这是板面处和板外的电场；板内要小一些。"),
        },
        {
          value: fq((rho * (t0 / 2 - x)) / EPS),
          why: t("Measure $x$ from the central plane, not from a face.", "$x$ 要从中心平面量起，而不是从板面量起。"),
        },
      ],
      solution: withCheck(
        t(
          `A box with faces at $\\pm x$ holds charge $\\rho S \\cdot 2x$, and the flux $2ES$ leaves through its two faces, so $E = \\frac{\\rho x}{\\varepsilon_0}$.\n\n$E = \\frac{${sci(c.rho, -6)} \\times ${sh(x)}}{8.85 \\times 10^{-12}} \\approx ${qty(fq(E), "N/C")}$, at right angles to the slab, away from its central plane.`,
          `底面位于 $\\pm x$ 的高斯面包含电荷 $\\rho S \\cdot 2x$，电通量 $2ES$ 从两个底面穿出，所以 $E = \\frac{\\rho x}{\\varepsilon_0}$。\n\n$E = \\frac{${sci(c.rho, -6)} \\times ${sh(x)}}{8.85 \\times 10^{-12}} \\approx ${qty(fq(E), "N/C")}$，垂直于板面，背离中心平面。`,
        ),
        t(
          `At the faces, $x = \\frac{t}{2}$, the field reaches $\\frac{\\rho t}{2\\varepsilon_0} \\approx ${sh(face)}\\ \\mathrm{N/C}$; the point is inside, so the field there is smaller, in the ratio $\\frac{2x}{t} = ${sh((2 * x) / t0)}$. ✓`,
          `在板面 $x = \\frac{t}{2}$ 处电场达到 $\\frac{\\rho t}{2\\varepsilon_0} \\approx ${sh(face)}\\ \\mathrm{N/C}$；该点在板内，电场应较小，二者之比为 $\\frac{2x}{t} = ${sh((2 * x) / t0)}$。✓`,
        ),
      ),
    };
  },
});

const slabOutsideCases: readonly SlabCase[] = [
  { rho: 3, t: 4, x: 5 },
  { rho: 6, t: 2, x: 10 },
  { rho: 1, t: 10, x: 3 },
  { rho: 4, t: 5, x: 20 },
  { rho: 2, t: 8, x: 1 },
  { rho: 10, t: 1, x: 4 },
  { rho: 5, t: 6, x: 12 },
  { rho: 8, t: 3, x: 2 },
  { rho: 1.5, t: 20, x: 30 },
  { rho: 12, t: 2, x: 6 },
  { rho: 7, t: 4, x: 8 },
  { rho: 2.5, t: 12, x: 15 },
];

const slabOutside = quantityKP({
  id: "field-outside-a-charged-slab",
  title: t("The field outside a charged slab", "带电平板层外部的电场"),
  explanation: t(
    `Outside the slab, a Gaussian box whose faces lie beyond both faces of the slab holds the whole thickness $t$ of charge:
$$2ES = \\frac{\\rho S t}{\\varepsilon_0} \\quad\\Longrightarrow\\quad E = \\frac{\\rho t}{2\\varepsilon_0}.$$
This does not depend on the distance from the slab: like a single charged sheet, a large slab makes a **uniform** field on each side. Indeed the slab carries charge $\\sigma = \\rho t$ per unit area, and a sheet's field is $\\frac{\\sigma}{2\\varepsilon_0}$.

> **Watch out.** The distance from the slab does not appear: the field outside a large slab does not fall off. And it is $\\frac{\\rho t}{2\\varepsilon_0}$, not $\\frac{\\rho t}{\\varepsilon_0}$: the flux leaves through two faces.`,
    `在平板层外，底面位于板两侧之外的高斯面包含整个厚度 $t$ 的电荷：
$$2ES = \\frac{\\rho S t}{\\varepsilon_0} \\quad\\Longrightarrow\\quad E = \\frac{\\rho t}{2\\varepsilon_0}$$
它与到板的距离无关：和一张带电平面一样，很大的平板层在两侧产生**匀强**电场。事实上，平板层单位面积带电 $\\sigma = \\rho t$，而带电平面的电场为 $\\frac{\\sigma}{2\\varepsilon_0}$。

> **注意。** 结果中没有到板的距离：很大的平板层外的电场不随距离减小。它是 $\\frac{\\rho t}{2\\varepsilon_0}$，不是 $\\frac{\\rho t}{\\varepsilon_0}$：电通量从两个底面穿出。`,
  ),
  cases: slabOutsideCases,
  make(c) {
    const [rho, t0, s] = [c.rho * 1e-6, c.t / 100, c.x / 100];
    const E = (rho * t0) / (2 * EPS);
    return {
      prompt: ask(
        `A large flat slab of insulator $${c.t}\\ \\mathrm{cm}$ thick carries a uniform charge density of $${c.rho}\\ \\mu\\mathrm{C/m^3}$. Find the size of the electric field outside it, $${c.x}\\ \\mathrm{cm}$ from one of its faces, far from its edges.`,
        `一块很大的绝缘平板层厚 $${c.t}\\ \\mathrm{cm}$，电荷体密度均匀，为 $${c.rho}\\ \\mu\\mathrm{C/m^3}$。求板外、距一个板面 $${c.x}\\ \\mathrm{cm}$ 处（远离板的边缘）电场强度的大小。`,
        takeEps,
      ),
      answer: fq(E),
      unit: "N/C",
      mistakes: [
        {
          value: fq(2 * E),
          why: t("The flux leaves through both faces of the Gaussian box: divide by $2$.", "电通量从高斯面的两个底面穿出，要除以 $2$。"),
        },
        {
          value: fq((rho * (t0 / 2 + s)) / EPS),
          why: t(
            "The inside rule $\\frac{\\rho x}{\\varepsilon_0}$ holds only within the slab; outside there is no more charge to enclose.",
            "$\\frac{\\rho x}{\\varepsilon_0}$ 只适用于板内；板外再没有电荷被包进来。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `A box reaching beyond both faces holds charge $\\rho S t$, and the flux $2ES$ leaves through its two faces, so $E = \\frac{\\rho t}{2\\varepsilon_0}$, whatever the distance.\n\n$E = \\frac{${sci(c.rho, -6)} \\times ${sh(t0)}}{2 \\times 8.85 \\times 10^{-12}} \\approx ${qty(fq(E), "N/C")}$, at right angles to the slab, pointing away from it.`,
          `伸出板两侧的高斯面包含电荷 $\\rho S t$，电通量 $2ES$ 从两个底面穿出，所以 $E = \\frac{\\rho t}{2\\varepsilon_0}$，与距离无关。\n\n$E = \\frac{${sci(c.rho, -6)} \\times ${sh(t0)}}{2 \\times 8.85 \\times 10^{-12}} \\approx ${qty(fq(E), "N/C")}$，垂直于板面，背离平板层。`,
        ),
        t(
          `The slab carries $\\sigma = \\rho t = ${sh(rho * t0)}\\ \\mathrm{C/m^2}$, and a sheet with that charge gives $\\frac{\\sigma}{2\\varepsilon_0} \\approx ${sh(E)}\\ \\mathrm{N/C}$, the same. ✓`,
          `平板层单位面积带电 $\\sigma = \\rho t = ${sh(rho * t0)}\\ \\mathrm{C/m^2}$，同样带电的平面产生 $\\frac{\\sigma}{2\\varepsilon_0} \\approx ${sh(E)}\\ \\mathrm{N/C}$，结果相同。✓`,
        ),
      ),
    };
  },
});

/** VaryingSlabCase is a slab from -a to a cm of density A x² with A in µC/m⁵, and a point x cm from its central plane. */
interface VaryingSlabCase {
  readonly A: number;
  readonly a: number;
  readonly x: number;
}

const varyingSlabCases: readonly VaryingSlabCase[] = [
  { A: 200, a: 5, x: 3 },
  { A: 500, a: 4, x: 6 },
  { A: 100, a: 10, x: 5 },
  { A: 1000, a: 2, x: 1 },
  { A: 300, a: 6, x: 9 },
  { A: 800, a: 3, x: 2 },
  { A: 150, a: 8, x: 12 },
  { A: 400, a: 5, x: 4 },
  { A: 2000, a: 2, x: 3 },
  { A: 250, a: 10, x: 7 },
  { A: 600, a: 4, x: 2 },
  { A: 120, a: 12, x: 15 },
];

const varyingSlab = quantityKP({
  id: "field-of-a-slab-of-varying-density",
  title: t("The field of a slab whose density varies", "电荷密度变化的平板层的电场"),
  explanation: t(
    `If the density varies across a slab but is the same at $x$ and $-x$, the symmetry still holds, and Gauss's law needs only the charge between the faces of the box, now an integral. For $\\rho = Ax^{2}$ in a slab from $-a$ to $a$:
$$2ES = \\frac{S}{\\varepsilon_0}\\int_{-x}^{x} Ax'^{2}\\,dx' = \\frac{2SAx^{3}}{3\\varepsilon_0} \\quad\\Longrightarrow\\quad E = \\frac{Ax^{3}}{3\\varepsilon_0}\\qquad(|x| \\le a).$$
Outside, the box holds all the charge, so $E = \\frac{Aa^{3}}{3\\varepsilon_0}$ at every distance.

> **Watch out.** Integrate the density across the box; do not multiply the density at $x$ by the thickness. Outside the slab, the limits of the integral stop at $\\pm a$, not at $\\pm x$.`,
    `如果平板层内电荷密度随位置变化，但在 $x$ 与 $-x$ 处相同，对称性仍然成立，高斯定理只需要两底面之间的电荷，现在要用积分求。平板层从 $-a$ 到 $a$，$\\rho = Ax^{2}$：
$$2ES = \\frac{S}{\\varepsilon_0}\\int_{-x}^{x} Ax'^{2}\\,dx' = \\frac{2SAx^{3}}{3\\varepsilon_0} \\quad\\Longrightarrow\\quad E = \\frac{Ax^{3}}{3\\varepsilon_0}\\qquad(|x| \\le a)$$
在板外，高斯面包含全部电荷，所以在任何距离处 $E = \\frac{Aa^{3}}{3\\varepsilon_0}$。

> **注意。** 要把密度在高斯面内积分，不要用 $x$ 处的密度乘以厚度。在板外，积分上下限止于 $\\pm a$，而不是 $\\pm x$。`,
  ),
  cases: varyingSlabCases,
  make(c) {
    const [A, a, x] = [c.A * 1e-6, c.a / 100, c.x / 100];
    const inside = x <= a;
    const E = inside ? (A * x ** 3) / (3 * EPS) : (A * a ** 3) / (3 * EPS);
    const face = (A * a ** 3) / (3 * EPS);
    return {
      prompt: ask(
        `A large slab of insulator lies between $x = -${c.a}\\ \\mathrm{cm}$ and $x = ${c.a}\\ \\mathrm{cm}$. Its charge density is $\\rho = Ax^{2}$, with $A = ${c.A}\\ \\mu\\mathrm{C/m^5}$ and $x$ measured from its central plane. Find the size of the electric field at $x = ${c.x}\\ \\mathrm{cm}$.`,
        `一块很大的绝缘平板层位于 $x = -${c.a}\\ \\mathrm{cm}$ 与 $x = ${c.a}\\ \\mathrm{cm}$ 之间，电荷密度 $\\rho = Ax^{2}$，$A = ${c.A}\\ \\mu\\mathrm{C/m^5}$，$x$ 从中心平面量起。求 $x = ${c.x}\\ \\mathrm{cm}$ 处电场强度的大小。`,
        takeEps,
      ),
      answer: fq(E),
      unit: "N/C",
      mistakes: inside
        ? [
            {
              value: fq(3 * E),
              why: t(
                "The density varies: integrate $Ax'^2$ across the box instead of multiplying the density at $x$ by the thickness.",
                "密度在变化：应把 $Ax'^2$ 在高斯面内积分，而不是用 $x$ 处的密度乘以厚度。",
              ),
            },
            { value: fq(2 * E), why: t("The flux leaves through both faces of the box: $2ES$.", "电通量从两个底面穿出：$2ES$。") },
          ]
        : [
            {
              value: fq((A * x ** 3) / (3 * EPS)),
              why: t("The point is outside the slab: the charge stops at $x = a$.", "该点在板外：电荷到 $x = a$ 为止。"),
            },
            { value: fq(2 * face), why: t("The flux leaves through both faces of the box: $2ES$.", "电通量从两个底面穿出：$2ES$。") },
          ],
      solution: withCheck(
        inside
          ? t(
              `The point is inside, so the box from $-x$ to $x$ holds $\\frac{2SAx^{3}}{3}$, and $E = \\frac{Ax^{3}}{3\\varepsilon_0}$.\n\n$E = \\frac{${sci(c.A, -6)} \\times ${sh(x)}^{3}}{3 \\times 8.85 \\times 10^{-12}} \\approx ${qty(fq(E), "N/C")}$.`,
              `该点在板内，从 $-x$ 到 $x$ 的高斯面包含电荷 $\\frac{2SAx^{3}}{3}$，所以 $E = \\frac{Ax^{3}}{3\\varepsilon_0}$。\n\n$E = \\frac{${sci(c.A, -6)} \\times ${sh(x)}^{3}}{3 \\times 8.85 \\times 10^{-12}} \\approx ${qty(fq(E), "N/C")}$。`,
            )
          : t(
              `The point is outside, so the box holds all the charge, $\\frac{2SAa^{3}}{3}$, and $E = \\frac{Aa^{3}}{3\\varepsilon_0}$.\n\n$E = \\frac{${sci(c.A, -6)} \\times ${sh(a)}^{3}}{3 \\times 8.85 \\times 10^{-12}} \\approx ${qty(fq(E), "N/C")}$.`,
              `该点在板外，高斯面包含全部电荷 $\\frac{2SAa^{3}}{3}$，所以 $E = \\frac{Aa^{3}}{3\\varepsilon_0}$。\n\n$E = \\frac{${sci(c.A, -6)} \\times ${sh(a)}^{3}}{3 \\times 8.85 \\times 10^{-12}} \\approx ${qty(fq(E), "N/C")}$。`,
            ),
        inside
          ? t(
              `At the faces the field is $\\frac{Aa^{3}}{3\\varepsilon_0} \\approx ${sh(face)}\\ \\mathrm{N/C}$; inside it grows as $x^{3}$, so it is smaller here, by $\\left(\\frac{x}{a}\\right)^{3} = ${sh((x / a) ** 3)}$. ✓`,
              `板面处电场为 $\\frac{Aa^{3}}{3\\varepsilon_0} \\approx ${sh(face)}\\ \\mathrm{N/C}$；板内电场按 $x^{3}$ 增大，所以这里较小，为其 $\\left(\\frac{x}{a}\\right)^{3} = ${sh((x / a) ** 3)}$ 倍。✓`,
            )
          : t(
              `The slab carries $\\sigma = \\frac{2Aa^{3}}{3} = ${sh((2 * A * a ** 3) / 3)}\\ \\mathrm{C/m^2}$, and a sheet with that charge gives $\\frac{\\sigma}{2\\varepsilon_0} \\approx ${sh(face)}\\ \\mathrm{N/C}$, the same. ✓`,
              `平板层单位面积带电 $\\sigma = \\frac{2Aa^{3}}{3} = ${sh((2 * A * a ** 3) / 3)}\\ \\mathrm{C/m^2}$，同样带电的平面产生 $\\frac{\\sigma}{2\\varepsilon_0} \\approx ${sh(face)}\\ \\mathrm{N/C}$，结果相同。✓`,
            ),
      ),
    };
  },
});

/** fieldsOfChargedSlabs is the topic of Gauss's law for thick slabs of charge, uniform and varying, inside and out. */
export const fieldsOfChargedSlabs: TopicDef = {
  id: "fields-of-charged-slabs",
  title: t("Fields of Charged Slabs", "带电平板层的电场"),
  summary: t(
    "Use a Gaussian box with two faces to find the field inside and outside a thick slab of charge, uniform or varying across it.",
    "用有两个底面的高斯面，求均匀或非均匀带电的厚平板层内外的电场。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["gausss-law"],
  encompasses: [],
  intro: t(
    `A charged sheet has no thickness, but real layers of charge do: the charge in a semiconductor junction, or in a thick plate of charged plastic. Gauss's law handles them with the same box as for a sheet, now holding only part of the charge when its faces lie inside the slab.`,
    `带电平面没有厚度，但真实的电荷层有厚度：半导体结中的电荷、带电的厚塑料板都是如此。高斯定理处理它们时用的仍是处理带电平面的那种高斯面，只是当底面位于板内时，它只包含部分电荷。`,
  ),
  knowledgePoints: [slabInside, slabOutside, varyingSlab],
};

// Energy conservation with point charges

/** ReleaseCase is a fixed charge Q and a ball of charge q, both in µC, mass m in g, from r1 cm to r2 cm (0 for very far). */
interface ReleaseCase {
  readonly Q: number;
  readonly q: number;
  readonly m: number;
  readonly r1: number;
  readonly r2: number;
}

const releaseCases: readonly ReleaseCase[] = [
  { Q: 2, q: 1, m: 1, r1: 5, r2: 10 },
  { Q: 5, q: 2, m: 2, r1: 10, r2: 0 },
  { Q: 3, q: 0.5, m: 0.5, r1: 4, r2: 12 },
  { Q: 1, q: 1, m: 0.2, r1: 3, r2: 0 },
  { Q: 4, q: 3, m: 5, r1: 6, r2: 18 },
  { Q: 6, q: 1, m: 1, r1: 10, r2: 30 },
  { Q: 2, q: 2, m: 0.8, r1: 5, r2: 0 },
  { Q: 8, q: 0.5, m: 1, r1: 12, r2: 24 },
  { Q: 3, q: 3, m: 3, r1: 9, r2: 0 },
  { Q: 1.5, q: 1, m: 0.4, r1: 2, r2: 8 },
  { Q: 10, q: 0.2, m: 0.5, r1: 15, r2: 45 },
  { Q: 4, q: 1, m: 2, r1: 8, r2: 0 },
];

const releasedCharge = quantityKP({
  id: "speed-of-a-charge-pushed-away-by-a-fixed-charge",
  title: t("The speed of a charge pushed away by a fixed charge", "被固定电荷推开的电荷的速度"),
  explanation: t(
    `A fixed charge $Q$ repels a charge $q$ of the same sign. The force changes with distance, so the acceleration is not constant and the equations of uniform acceleration fail. Energy still works: the potential energy $U = \\frac{kQq}{r}$ lost becomes kinetic energy,
$$\\frac{1}{2}mv^{2} = kQq\\left(\\frac{1}{r_1} - \\frac{1}{r_2}\\right),$$
and when the charge escapes very far away, $\\frac{1}{r_2} \\to 0$ and all of $\\frac{kQq}{r_1}$ becomes kinetic energy.

> **Watch out.** Work with $\\frac{1}{r}$, the potential energy, not $\\frac{1}{r^{2}}$, the force. And keep the $\\frac{1}{2}$ of the kinetic energy: $v = \\sqrt{\\frac{2\\Delta U}{m}}$.`,
    `固定电荷 $Q$ 排斥同号电荷 $q$。力随距离变化，加速度不是常量，匀变速运动的公式不能用。能量方法仍然适用：减少的电势能 $U = \\frac{kQq}{r}$ 转化为动能，
$$\\frac{1}{2}mv^{2} = kQq\\left(\\frac{1}{r_1} - \\frac{1}{r_2}\\right)$$
当电荷运动到很远处时，$\\frac{1}{r_2} \\to 0$，$\\frac{kQq}{r_1}$ 全部转化为动能。

> **注意。** 要用电势能里的 $\\frac{1}{r}$，不要用库仑力里的 $\\frac{1}{r^{2}}$。动能中的 $\\frac{1}{2}$ 不能丢：$v = \\sqrt{\\frac{2\\Delta U}{m}}$。`,
  ),
  cases: releaseCases,
  make(c) {
    const kQq = K * c.Q * 1e-6 * c.q * 1e-6;
    const m = c.m / 1000;
    const far = c.r2 === 0;
    const dU = kQq * (100 / c.r1 - (far ? 0 : 100 / c.r2));
    const v = Math.sqrt((2 * dU) / m);
    const farTerm = far ? "0" : `\\frac{1}{${sh(c.r2 / 100)}}`;
    const whereEn = far ? "very far away" : `$${c.r2}\\ \\mathrm{cm}$ from the fixed charge`;
    const whereZh = far ? "运动到很远处" : `到固定电荷的距离为 $${c.r2}\\ \\mathrm{cm}$`;
    return {
      prompt: ask(
        `A charge of $${c.Q}\\ \\mu\\mathrm{C}$ is held fixed. A small ball of mass $${c.m}\\ \\mathrm{g}$ carrying $${c.q}\\ \\mu\\mathrm{C}$ is released from rest $${c.r1}\\ \\mathrm{cm}$ from it. Ignoring gravity, how fast is the ball moving when it is ${whereEn}?`,
        `电荷 $${c.Q}\\ \\mu\\mathrm{C}$ 被固定。质量为 $${c.m}\\ \\mathrm{g}$、带电 $${c.q}\\ \\mu\\mathrm{C}$ 的小球在距它 $${c.r1}\\ \\mathrm{cm}$ 处由静止释放。不计重力，小球${whereZh}时速度多大？`,
        takeK,
      ),
      answer: fq(v),
      unit: "m/s",
      mistakes: [
        {
          value: fq(Math.sqrt(dU / m)),
          why: t(
            "Keep the $\\frac{1}{2}$ of the kinetic energy: $v = \\sqrt{2\\Delta U/m}$.",
            "动能中的 $\\frac{1}{2}$ 不能丢：$v = \\sqrt{2\\Delta U/m}$。",
          ),
        },
        ...(far
          ? []
          : [
              {
                value: fq(Math.sqrt((2 * kQq * (100 / c.r1)) / m)),
                why: t(
                  "The ball has not gone far away: it still has potential energy $\\frac{kQq}{r_2}$.",
                  "小球并没有运动到很远处：它仍有电势能 $\\frac{kQq}{r_2}$。",
                ),
              },
            ]),
      ],
      solution: withCheck(
        t(
          `$kQq = 9.0 \\times 10^{9} \\times ${sci(c.Q, -6)} \\times ${sci(c.q, -6)} = ${sh(kQq)}\\ \\mathrm{J \\cdot m}$, so the potential energy lost is $\\Delta U = kQq\\left(\\frac{1}{${sh(c.r1 / 100)}} - ${farTerm}\\right) \\approx ${sh(dU)}\\ \\mathrm{J}$.\n\n$v = \\sqrt{\\frac{2\\Delta U}{m}} = \\sqrt{\\frac{2 \\times ${sh(dU)}}{${sh(m)}}} \\approx ${qty(fq(v), "m/s")}$.`,
          `$kQq = 9.0 \\times 10^{9} \\times ${sci(c.Q, -6)} \\times ${sci(c.q, -6)} = ${sh(kQq)}\\ \\mathrm{J \\cdot m}$，减少的电势能为 $\\Delta U = kQq\\left(\\frac{1}{${sh(c.r1 / 100)}} - ${farTerm}\\right) \\approx ${sh(dU)}\\ \\mathrm{J}$。\n\n$v = \\sqrt{\\frac{2\\Delta U}{m}} = \\sqrt{\\frac{2 \\times ${sh(dU)}}{${sh(m)}}} \\approx ${qty(fq(v), "m/s")}$。`,
        ),
        far
          ? t(
              `$\\frac{1}{2}mv^{2} = \\frac{1}{2} \\times ${sh(m)} \\times ${sh(v)}^{2} \\approx ${sh(dU)}\\ \\mathrm{J}$, all of the potential energy the ball started with. ✓`,
              `$\\frac{1}{2}mv^{2} = \\frac{1}{2} \\times ${sh(m)} \\times ${sh(v)}^{2} \\approx ${sh(dU)}\\ \\mathrm{J}$，正是小球开始时的全部电势能。✓`,
            )
          : t(
              `Escaping very far away the ball would reach $${sh(Math.sqrt((2 * kQq * (100 / c.r1)) / m))}\\ \\mathrm{m/s}$; at $r_2$ it still keeps some potential energy, so it must be slower, and it is. ✓`,
              `若运动到很远处，小球的速度将达到 $${sh(Math.sqrt((2 * kQq * (100 / c.r1)) / m))}\\ \\mathrm{m/s}$；在 $r_2$ 处它仍保留部分电势能，速度应较小，确实如此。✓`,
            ),
      ),
    };
  },
});

/** ApproachCase is a fixed charge Q and a ball of charge q, both in µC, mass m in g, speed v0 m/s, r0 cm away. */
interface ApproachCase {
  readonly Q: number;
  readonly q: number;
  readonly m: number;
  readonly v0: number;
  readonly r0: number;
}

const approachCases: readonly ApproachCase[] = [
  { Q: 2, q: 1, m: 1, v0: 10, r0: 50 },
  { Q: 5, q: 1, m: 2, v0: 20, r0: 100 },
  { Q: 1, q: 1, m: 0.5, v0: 12, r0: 40 },
  { Q: 3, q: 2, m: 1, v0: 30, r0: 60 },
  { Q: 4, q: 0.5, m: 0.4, v0: 15, r0: 30 },
  { Q: 2, q: 2, m: 2, v0: 8, r0: 80 },
  { Q: 6, q: 1, m: 1.5, v0: 25, r0: 90 },
  { Q: 1, q: 3, m: 0.8, v0: 18, r0: 50 },
  { Q: 8, q: 0.5, m: 1, v0: 20, r0: 120 },
  { Q: 3, q: 1, m: 0.3, v0: 14, r0: 25 },
  { Q: 5, q: 2, m: 4, v0: 10, r0: 150 },
  { Q: 2.5, q: 1, m: 0.6, v0: 16, r0: 45 },
];

const closestApproach = quantityKP({
  id: "closest-approach-of-a-charge",
  title: t("How close a charge comes", "电荷能靠得多近"),
  explanation: t(
    `A charge $q$ fired straight at a fixed charge $Q$ of the same sign slows down as it climbs the potential hill, stops for an instant at the closest distance $r_{\\min}$ and is pushed back. At that instant all its kinetic energy has become potential energy:
$$\\frac{1}{2}mv_0^{2} + \\frac{kQq}{r_0} = \\frac{kQq}{r_{\\min}}.$$
If it starts very far away, $\\frac{kQq}{r_0} \\to 0$ and $r_{\\min} = \\frac{2kQq}{mv_0^{2}}$.

> **Watch out.** A charge that starts at a finite distance $r_0$ already has potential energy $\\frac{kQq}{r_0}$: count it with the kinetic energy, or the charge seems to stop too far away.`,
    `电荷 $q$ 正对同号的固定电荷 $Q$ 射去，在“爬”电势能的“坡”时减速，在最近距离 $r_{\\min}$ 处瞬间停下，然后被推回。此时它的动能全部转化为电势能：
$$\\frac{1}{2}mv_0^{2} + \\frac{kQq}{r_0} = \\frac{kQq}{r_{\\min}}$$
若它从很远处出发，$\\frac{kQq}{r_0} \\to 0$，$r_{\\min} = \\frac{2kQq}{mv_0^{2}}$。

> **注意。** 从有限距离 $r_0$ 出发的电荷本来就有电势能 $\\frac{kQq}{r_0}$，要与动能一起计入，否则算出的停止位置偏远。`,
  ),
  cases: approachCases,
  make(c) {
    const kQq = K * c.Q * 1e-6 * c.q * 1e-6;
    const m = c.m / 1000;
    const r0 = c.r0 / 100;
    const KE = 0.5 * m * c.v0 ** 2;
    const U0 = kQq / r0;
    const rmin = kQq / (KE + U0);
    return {
      prompt: ask(
        `A charge of $${c.Q}\\ \\mu\\mathrm{C}$ is held fixed. A small ball of mass $${c.m}\\ \\mathrm{g}$ carrying $+${c.q}\\ \\mu\\mathrm{C}$, of the same sign, is $${c.r0}\\ \\mathrm{cm}$ away and moving straight towards it at $${c.v0}\\ \\mathrm{m/s}$. Ignoring gravity, how close does the ball come to the fixed charge?`,
        `电荷 $${c.Q}\\ \\mu\\mathrm{C}$ 被固定。质量为 $${c.m}\\ \\mathrm{g}$、带同号电荷 $+${c.q}\\ \\mu\\mathrm{C}$ 的小球在距它 $${c.r0}\\ \\mathrm{cm}$ 处，正以 $${c.v0}\\ \\mathrm{m/s}$ 的速度朝它直线运动。不计重力，小球离固定电荷最近有多远？`,
        takeK,
      ),
      answer: fq(rmin * 100),
      unit: "cm",
      mistakes: [
        {
          value: fq((kQq / KE) * 100),
          why: t(
            "The ball starts with potential energy $\\frac{kQq}{r_0}$ as well as kinetic energy.",
            "小球开始时除了动能，还有电势能 $\\frac{kQq}{r_0}$。",
          ),
        },
        {
          value: fq((kQq / (2 * KE + U0)) * 100),
          why: t("The kinetic energy is $\\frac{1}{2}mv_0^2$, not $mv_0^2$.", "动能是 $\\frac{1}{2}mv_0^2$，不是 $mv_0^2$。"),
        },
      ],
      solution: withCheck(
        t(
          `At the start, $\\frac{1}{2}mv_0^{2} = \\frac{1}{2} \\times ${sh(m)} \\times ${c.v0}^{2} = ${sh(KE)}\\ \\mathrm{J}$ and $\\frac{kQq}{r_0} = \\frac{${sh(kQq)}}{${sh(r0)}} \\approx ${sh(U0)}\\ \\mathrm{J}$.\n\nAt the closest point the ball stops, so $\\frac{kQq}{r_{\\min}} = ${sh(KE + U0)}\\ \\mathrm{J}$ and $r_{\\min} = \\frac{${sh(kQq)}}{${sh(KE + U0)}} \\approx ${sh(rmin)}\\ \\mathrm{m} = ${qty(fq(rmin * 100), "cm")}$.`,
          `开始时 $\\frac{1}{2}mv_0^{2} = \\frac{1}{2} \\times ${sh(m)} \\times ${c.v0}^{2} = ${sh(KE)}\\ \\mathrm{J}$，$\\frac{kQq}{r_0} = \\frac{${sh(kQq)}}{${sh(r0)}} \\approx ${sh(U0)}\\ \\mathrm{J}$。\n\n在最近点小球停下，所以 $\\frac{kQq}{r_{\\min}} = ${sh(KE + U0)}\\ \\mathrm{J}$，$r_{\\min} = \\frac{${sh(kQq)}}{${sh(KE + U0)}} \\approx ${sh(rmin)}\\ \\mathrm{m} = ${qty(fq(rmin * 100), "cm")}$。`,
        ),
        t(
          `The closest distance is less than the starting $${c.r0}\\ \\mathrm{cm}$, as it must be, and the potential energy there, $\\frac{kQq}{r_{\\min}}$, equals the total energy at the start. ✓`,
          `最近距离小于出发时的 $${c.r0}\\ \\mathrm{cm}$，理应如此；该处的电势能 $\\frac{kQq}{r_{\\min}}$ 等于开始时的总能量。✓`,
        ),
      ),
    };
  },
});

/** PairCase is two balls of charges q1, q2 in µC and masses m1, m2 in g, released r0 cm apart. */
interface PairCase {
  readonly q1: number;
  readonly q2: number;
  readonly m1: number;
  readonly m2: number;
  readonly r0: number;
}

const pairCases: readonly PairCase[] = [
  { q1: 2, q2: 3, m1: 1, m2: 2, r0: 10 },
  { q1: 1, q2: 1, m1: 2, m2: 1, r0: 5 },
  { q1: 4, q2: 2, m1: 3, m2: 1, r0: 20 },
  { q1: 5, q2: 1, m1: 1, m2: 4, r0: 15 },
  { q1: 2, q2: 2, m1: 2, m2: 3, r0: 8 },
  { q1: 3, q2: 3, m1: 4, m2: 1, r0: 12 },
  { q1: 1, q2: 4, m1: 1, m2: 1, r0: 6 },
  { q1: 6, q2: 1, m1: 2, m2: 5, r0: 25 },
  { q1: 2, q2: 5, m1: 5, m2: 2, r0: 30 },
  { q1: 3, q2: 1, m1: 1, m2: 3, r0: 9 },
  { q1: 4, q2: 4, m1: 3, m2: 2, r0: 16 },
  { q1: 1, q2: 2, m1: 1, m2: 5, r0: 4 },
];

const releasedPair = quantityKP({
  id: "two-charges-released-together",
  title: t("Two charges released together", "同时释放的两个电荷"),
  explanation: t(
    `When two free charges push each other apart, both move. Two laws together fix their speeds. The forces are equal and opposite, so the **momentum** stays zero: $m_1v_1 = m_2v_2$. And the **energy** is conserved: once they are far apart, all of $\\frac{kq_1q_2}{r_0}$ is kinetic,
$$\\frac{1}{2}m_1v_1^{2} + \\frac{1}{2}m_2v_2^{2} = \\frac{kq_1q_2}{r_0} \\quad\\Longrightarrow\\quad v_1 = \\sqrt{\\frac{2U_0\\,m_2}{m_1(m_1 + m_2)}}.$$
The lighter one gets the larger share of the energy, in the ratio of the masses: $\\frac{K_1}{K_2} = \\frac{m_2}{m_1}$.

> **Watch out.** Neither charge is fixed, so neither gets all the energy. Unless the masses are equal, they do not share it equally either.`,
    `两个自由电荷相互推开时，两者都会运动。两条定律一起决定它们的速度。相互作用力等大反向，所以**动量**保持为零：$m_1v_1 = m_2v_2$。**能量**守恒：远离之后，$\\frac{kq_1q_2}{r_0}$ 全部变为动能，
$$\\frac{1}{2}m_1v_1^{2} + \\frac{1}{2}m_2v_2^{2} = \\frac{kq_1q_2}{r_0} \\quad\\Longrightarrow\\quad v_1 = \\sqrt{\\frac{2U_0\\,m_2}{m_1(m_1 + m_2)}}$$
较轻的一个分得较多的能量，与质量成反比：$\\frac{E_{k1}}{E_{k2}} = \\frac{m_2}{m_1}$。

> **注意。** 两个电荷都没有固定，谁也得不到全部能量；除非质量相等，它们也不平分能量。`,
  ),
  cases: pairCases,
  make(c) {
    const U = (K * c.q1 * 1e-6 * c.q2 * 1e-6) / (c.r0 / 100);
    const [m1, m2] = [c.m1 / 1000, c.m2 / 1000];
    const v1 = Math.sqrt((2 * U * m2) / (m1 * (m1 + m2)));
    const v2 = (m1 * v1) / m2;
    return {
      prompt: ask(
        `Two small balls carry charges of $${c.q1}\\ \\mu\\mathrm{C}$ and $${c.q2}\\ \\mu\\mathrm{C}$; their masses are $${c.m1}\\ \\mathrm{g}$ and $${c.m2}\\ \\mathrm{g}$. They are released from rest $${c.r0}\\ \\mathrm{cm}$ apart on a smooth horizontal surface. How fast is the $${c.m1}\\ \\mathrm{g}$ ball moving when they are very far apart?`,
        `两个小球分别带电 $${c.q1}\\ \\mu\\mathrm{C}$ 和 $${c.q2}\\ \\mu\\mathrm{C}$，质量分别为 $${c.m1}\\ \\mathrm{g}$ 和 $${c.m2}\\ \\mathrm{g}$，在光滑水平面上相距 $${c.r0}\\ \\mathrm{cm}$ 由静止释放。两球相距很远时，质量为 $${c.m1}\\ \\mathrm{g}$ 的小球速度多大？`,
        takeK,
      ),
      answer: fq(v1),
      unit: "m/s",
      mistakes: [
        {
          value: fq(Math.sqrt((2 * U) / m1)),
          why: t("The other ball moves too, and takes part of the energy.", "另一个小球也在运动，分走了部分能量。"),
        },
        {
          value: fq(Math.sqrt(U / m1)),
          why: t("The balls share the energy in the inverse ratio of their masses, not equally.", "两球按质量的反比分配能量，而不是平分。"),
        },
      ],
      solution: withCheck(
        t(
          `The potential energy at the start is $U_0 = \\frac{kq_1q_2}{r_0} \\approx ${sh(U)}\\ \\mathrm{J}$. Momentum stays zero, $m_1v_1 = m_2v_2$, and energy is conserved, so $v_1 = \\sqrt{\\frac{2U_0\\,m_2}{m_1(m_1 + m_2)}}$.\n\n$v_1 = \\sqrt{\\frac{2 \\times ${sh(U)} \\times ${sh(m2)}}{${sh(m1)} \\times ${sh(m1 + m2)}}} \\approx ${qty(fq(v1), "m/s")}$.`,
          `开始时的电势能为 $U_0 = \\frac{kq_1q_2}{r_0} \\approx ${sh(U)}\\ \\mathrm{J}$。动量保持为零，$m_1v_1 = m_2v_2$，能量守恒，所以 $v_1 = \\sqrt{\\frac{2U_0\\,m_2}{m_1(m_1 + m_2)}}$。\n\n$v_1 = \\sqrt{\\frac{2 \\times ${sh(U)} \\times ${sh(m2)}}{${sh(m1)} \\times ${sh(m1 + m2)}}} \\approx ${qty(fq(v1), "m/s")}$。`,
        ),
        t(
          `The other ball moves at $v_2 = \\frac{m_1v_1}{m_2} \\approx ${sh(v2)}\\ \\mathrm{m/s}$, and $\\frac{1}{2}m_1v_1^{2} + \\frac{1}{2}m_2v_2^{2} \\approx ${sh(0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2)}\\ \\mathrm{J} = U_0$. ✓`,
          `另一个小球的速度为 $v_2 = \\frac{m_1v_1}{m_2} \\approx ${sh(v2)}\\ \\mathrm{m/s}$，且 $\\frac{1}{2}m_1v_1^{2} + \\frac{1}{2}m_2v_2^{2} \\approx ${sh(0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2)}\\ \\mathrm{J} = U_0$。✓`,
        ),
      ),
    };
  },
});

/** energyConservationWithPointCharges is the topic of speeds and distances of charges moving under their mutual forces. */
export const energyConservationWithPointCharges: TopicDef = {
  id: "energy-conservation-with-point-charges",
  title: t("Energy Conservation with Point Charges", "点电荷的能量守恒"),
  summary: t(
    "Use the potential energy kQq/r, with momentum where both charges move, to find speeds and the closest approach of charges.",
    "利用电势能 kQq/r，两个电荷都运动时再结合动量守恒，求电荷的速度和最近距离。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electrostatic-energy-of-charges", "motion-of-charged-particles"],
  encompasses: [],
  intro: t(
    `Near a point charge the force changes with every millimetre, so the equations of uniform acceleration are useless. Energy is not: the potential energy $\\frac{kQq}{r}$ depends only on where the charges are, so it tells us speeds and turning points without following the motion step by step. This is how Rutherford knew how close his alpha particles came to a nucleus.`,
    `在点电荷附近，力每移动一毫米都在变，匀变速运动的公式毫无用处。能量方法却仍然有效：电势能 $\\frac{kQq}{r}$ 只取决于电荷所在的位置，不必一步步追踪运动，就能求出速度和折返点。卢瑟福正是这样知道 α 粒子离原子核能有多近的。`,
  ),
  knowledgePoints: [releasedCharge, closestApproach, releasedPair],
};

// Grounded conductors

/** earth draws the symbol of a connection to the earth hanging below (x, y). */
const earth = (x: number, y: number) =>
  `<path d="M${x} ${y} V${y + 12} M${x - 12} ${y + 12} H${x + 12} M${x - 8} ${y + 17} H${x + 8} M${x - 4} ${y + 22} H${x + 4}"/>`;

/** groundedShellFigure draws a charge at the centre of a thick conducting shell joined to the earth. */
const groundedShellFigure = fig(
  svg(
    240,
    230,
    [
      `<path d="M40 100 A80 80 0 1 0 200 100 A80 80 0 1 0 40 100 Z M62 100 A58 58 0 1 0 178 100 A58 58 0 1 0 62 100 Z" fill="currentColor" fill-opacity="0.15" fill-rule="evenodd"/>`,
      `<circle class="accent" cx="120" cy="100" r="5" fill="currentColor" stroke="none"/>`,
      label(120, 122, "q"),
      `<path d="M120 180 V196"/>`,
      earth(120, 196),
      label(196, 34, "Q"),
    ].join(""),
  ),
  "A point charge q at the centre of a thick conducting shell carrying Q; a wire joins the outside of the shell to the earth.",
  "点电荷 q 位于带电 Q 的厚导体球壳的中心；一根导线把球壳外侧接地。",
);

/** GroundedShellCase is a charge q nC at the centre of a shell that carried Q nC before it was grounded. */
interface GroundedShellCase {
  readonly q: number;
  readonly Q: number;
}

const groundedShellCases: readonly GroundedShellCase[] = [
  { q: 3, Q: 5 },
  { q: 2, Q: 8 },
  { q: 6, Q: 4 },
  { q: 1, Q: 9 },
  { q: 4, Q: 10 },
  { q: 7, Q: 2 },
  { q: 5, Q: 12 },
  { q: 8, Q: 3 },
  { q: 2.5, Q: 6 },
  { q: 9, Q: 1 },
  { q: 4.5, Q: 7 },
  { q: 6, Q: 15 },
];

const groundedShell = quantityKP({
  id: "charge-that-flows-from-a-grounded-shell",
  title: t("The charge that flows when a shell is grounded", "球壳接地时流走的电荷"),
  explanation: t(
    `Joining a conductor to the earth makes its potential zero, the potential far away; charge flows between them until it is. Take a conducting shell with a charge $q$ at its centre. Inside the metal $E = 0$, so a Gaussian surface in the metal shows that the **inner** surface always holds $-q$; whatever else the shell carries sits on its **outer** surface. The potential of the shell is set by that outer charge alone: $V = \\frac{kQ_{\\text{outer}}}{b}$. Grounding makes it zero, so the outer charge flows away, and the shell is left with $-q$.

> **Watch out.** Grounding does not leave the shell uncharged: the inner surface keeps $-q$, held there by the charge at the centre. Only the outer surface is emptied.`,
    `把导体接地，就使它的电势为零，即无穷远处的电势；电荷在导体与大地之间流动，直到如此。取一个中心有电荷 $q$ 的导体球壳。导体内部 $E = 0$，在导体内取高斯面可知，**内**表面总带 $-q$；球壳所带的其余电荷都在**外**表面。球壳的电势只由外表面电荷决定：$V = \\frac{kQ_{\\text{外}}}{b}$。接地使它为零，于是外表面的电荷流走，球壳只剩下 $-q$。

> **注意。** 接地后球壳并不是不带电：内表面仍有 $-q$，被中心的电荷吸引着。被清空的只是外表面。`,
  ),
  cases: groundedShellCases,
  figure: () => groundedShellFigure,
  make(c) {
    return {
      prompt: t(
        `A charge of $+${c.q}\\ \\mathrm{nC}$ is held at the centre of a thick metal shell, which carries $+${c.Q}\\ \\mathrm{nC}$. The shell is then joined to the earth by a wire. How much charge flows from the shell to the earth?`,
        `电荷 $+${c.q}\\ \\mathrm{nC}$ 固定在一个厚金属球壳的中心，球壳带电 $+${c.Q}\\ \\mathrm{nC}$。然后用导线把球壳接地。有多少电荷从球壳流入大地？`,
      ),
      answer: c.Q + c.q,
      unit: "nC",
      mistakes: [
        {
          value: c.Q,
          why: t(
            "The shell's outer surface held $Q + q$, not $Q$: the inner surface's $-q$ was balanced by $+q$ outside.",
            "球壳外表面带的是 $Q + q$，不是 $Q$：内表面的 $-q$ 是由外表面的 $+q$ 平衡的。",
          ),
        },
        {
          value: c.q,
          why: t(
            "All the charge on the outer surface flows away, including the shell's own $Q$.",
            "外表面的电荷全部流走，包括球壳原有的 $Q$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `The inner surface holds $-q = -${c.q}\\ \\mathrm{nC}$, so before grounding the outer surface held $Q + q = ${c.Q + c.q}\\ \\mathrm{nC}$.\n\nGrounding makes the shell's potential, $\\frac{kQ_{\\text{outer}}}{b}$, zero, so all the outer charge flows away: $${qty(c.Q + c.q, "nC")}$ flows to the earth.`,
          `内表面带 $-q = -${c.q}\\ \\mathrm{nC}$，所以接地前外表面带 $Q + q = ${c.Q + c.q}\\ \\mathrm{nC}$。\n\n接地使球壳的电势 $\\frac{kQ_{\\text{外}}}{b}$ 为零，外表面的电荷全部流走：$${qty(c.Q + c.q, "nC")}$ 流入大地。`,
        ),
        t(
          `The shell keeps $${c.Q} - ${c.Q + c.q} = -${c.q}\\ \\mathrm{nC}$, which with the $+${c.q}\\ \\mathrm{nC}$ at the centre makes zero: outside the shell the field and the potential are zero, as grounding requires. ✓`,
          `球壳剩下 $${c.Q} - ${c.Q + c.q} = -${c.q}\\ \\mathrm{nC}$，与中心的 $+${c.q}\\ \\mathrm{nC}$ 合起来为零：球壳外的电场和电势都为零，正符合接地的要求。✓`,
        ),
      ),
    };
  },
});

/** innerGroundedFigure draws a metal sphere inside a thin charged shell, joined to the earth through a hole in the shell. */
const innerGroundedFigure = (c: { readonly a: number; readonly b: number }) => {
  const s = 80 / c.b;
  const [ra, rb] = [r2(c.a * s), 80];
  return fig(
    svg(
      240,
      240,
      [
        `<circle cx="120" cy="100" r="${rb}"/>`,
        `<circle class="accent" cx="120" cy="100" r="${ra}" fill="currentColor" fill-opacity="0.15"/>`,
        `<path d="M120 ${r2(100 + ra)} V196"/>`,
        earth(120, 196),
        `<path d="M${r2(120 - rb * Math.sin(0.5))} ${r2(100 + rb * Math.cos(0.5))} L120 100" stroke-dasharray="4 3" stroke-width="1"/>`,
        label(r2(120 - (rb * Math.sin(0.5)) / 2 - 10), r2(100 + (rb * Math.cos(0.5)) / 2 + 2), "b"),
        `<path d="M120 100 H${r2(120 + ra)}" stroke-dasharray="4 3" stroke-width="1"/>`,
        label(r2(120 + ra / 2), 94, "a"),
        label(196, 34, "Q"),
      ].join(""),
    ),
    "A metal sphere of radius a at the centre of a thin metal shell of radius b carrying Q; a wire from the sphere passes through a small hole in the shell to the earth.",
    "半径为 a 的金属球位于半径为 b、带电 Q 的薄金属球壳的中心；导线从金属球穿过球壳上的小孔接地。",
  );
};

/** InnerCase is a sphere of radius a cm inside a thin shell of radius b cm carrying Q nC. */
interface InnerCase {
  readonly a: number;
  readonly b: number;
  readonly Q: number;
}

const innerCases: readonly InnerCase[] = [
  { a: 2, b: 5, Q: 10 },
  { a: 3, b: 6, Q: 8 },
  { a: 4, b: 10, Q: 15 },
  { a: 1, b: 4, Q: 12 },
  { a: 5, b: 8, Q: 16 },
  { a: 2, b: 10, Q: 20 },
  { a: 6, b: 9, Q: 9 },
  { a: 3, b: 12, Q: 6 },
  { a: 4, b: 5, Q: 25 },
  { a: 1.5, b: 6, Q: 18 },
  { a: 5, b: 15, Q: 30 },
  { a: 2.5, b: 10, Q: 14 },
];

const innerExplanation = t(
  `Ground a metal sphere of radius $a$ that sits inside a thin shell of radius $b$ carrying $Q$. The sphere's potential is the sum of its own charge's and the shell's; inside a shell the shell's potential is the same everywhere, $\\frac{kQ}{b}$. Grounding makes the total zero:
$$\\frac{kq'}{a} + \\frac{kQ}{b} = 0 \\quad\\Longrightarrow\\quad q' = -\\frac{a}{b}Q.$$
The sphere draws up from the earth only the fraction $\\frac{a}{b}$ of $-Q$. The shell is then at $V_b = \\frac{k(Q + q')}{b} = \\frac{kQ}{b}\\left(1 - \\frac{a}{b}\\right)$, and the field between them is that of $q'$ alone.

> **Watch out.** A grounded conductor has zero **potential**, not zero charge, and it need not cancel the charge around it: here $|q'| < Q$.`,
  `把半径为 $a$ 的金属球接地，它位于半径为 $b$、带电 $Q$ 的薄球壳内。金属球的电势是它自身电荷的电势与球壳电势之和；在球壳内部，球壳的电势处处相同，为 $\\frac{kQ}{b}$。接地使总电势为零：
$$\\frac{kq'}{a} + \\frac{kQ}{b} = 0 \\quad\\Longrightarrow\\quad q' = -\\frac{a}{b}Q$$
金属球从大地吸上来的只是 $-Q$ 的 $\\frac{a}{b}$。这时球壳的电势为 $V_b = \\frac{k(Q + q')}{b} = \\frac{kQ}{b}\\left(1 - \\frac{a}{b}\\right)$，两者之间的电场只由 $q'$ 产生。

> **注意。** 接地的导体**电势**为零，而不是电荷为零；它也不必抵消周围的电荷：这里 $|q'| < Q$。`,
);

const innerPrompt = (c: InnerCase, en: string, zh: string) =>
  t(
    `A metal sphere of radius $${c.a}\\ \\mathrm{cm}$ sits at the centre of a thin metal shell of radius $${c.b}\\ \\mathrm{cm}$, which carries $+${c.Q}\\ \\mathrm{nC}$. A thin wire through a small hole in the shell joins the sphere to the earth. ${en}`,
    `半径为 $${c.a}\\ \\mathrm{cm}$ 的金属球位于半径为 $${c.b}\\ \\mathrm{cm}$ 的薄金属球壳的中心，球壳带电 $+${c.Q}\\ \\mathrm{nC}$。一根细导线穿过球壳上的小孔把金属球接地。${zh}`,
  );

const innerGrounded = quantityKP({
  id: "charge-on-a-grounded-sphere-inside-a-shell",
  title: t("The charge on a grounded sphere inside a shell", "球壳内接地金属球的电荷"),
  explanation: innerExplanation,
  cases: innerCases,
  figure: innerGroundedFigure,
  make(c) {
    const q = (-c.Q * c.a) / c.b;
    return {
      prompt: innerPrompt(c, "What charge is on the sphere now?", "此时金属球带多少电荷？"),
      answer: fq(q),
      unit: "nC",
      mistakes: [
        {
          value: -c.Q,
          why: t(
            "The sphere need not cancel the shell's charge; it only needs zero potential.",
            "金属球不必抵消球壳的电荷，只需电势为零。",
          ),
        },
        {
          value: fq(-q),
          why: t(
            "The shell raises the sphere's potential, so grounding draws up charge of the opposite sign.",
            "球壳使金属球的电势升高，接地时吸上来的是异号电荷。",
          ),
        },
        {
          value: 0,
          why: t(
            "Grounding makes the potential zero, not the charge; the shell's potential must be cancelled.",
            "接地使电势为零，而不是使电荷为零；必须抵消球壳的电势。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `The sphere's potential is $\\frac{kq'}{a} + \\frac{kQ}{b}$, and grounding makes it zero.\n\n$q' = -\\frac{a}{b}Q = -\\frac{${c.a}}{${c.b}} \\times ${c.Q} \\approx ${qty(fq(q), "nC")}$.`,
          `金属球的电势为 $\\frac{kq'}{a} + \\frac{kQ}{b}$，接地使它为零。\n\n$q' = -\\frac{a}{b}Q = -\\frac{${c.a}}{${c.b}} \\times ${c.Q} \\approx ${qty(fq(q), "nC")}$。`,
        ),
        t(
          `$\\frac{q'}{a} = \\frac{${sh(q)}}{${c.a}} = ${sh(q / c.a)}$ and $\\frac{Q}{b} = \\frac{${c.Q}}{${c.b}} = ${sh(c.Q / c.b)}$ cancel, so the sphere's potential is zero; and $|q'| < Q$ because $a < b$. ✓`,
          `$\\frac{q'}{a} = \\frac{${sh(q)}}{${c.a}} = ${sh(q / c.a)}$ 与 $\\frac{Q}{b} = \\frac{${c.Q}}{${c.b}} = ${sh(c.Q / c.b)}$ 相互抵消，金属球电势为零；由于 $a < b$，$|q'| < Q$。✓`,
        ),
      ),
    };
  },
});

const shellPotentialCases: readonly InnerCase[] = [
  { a: 2, b: 5, Q: 12 },
  { a: 3, b: 8, Q: 10 },
  { a: 1, b: 4, Q: 8 },
  { a: 4, b: 6, Q: 15 },
  { a: 2, b: 8, Q: 20 },
  { a: 5, b: 10, Q: 6 },
  { a: 3, b: 5, Q: 9 },
  { a: 6, b: 12, Q: 24 },
  { a: 1.5, b: 3, Q: 5 },
  { a: 4, b: 16, Q: 18 },
  { a: 2, b: 3, Q: 30 },
  { a: 5, b: 20, Q: 16 },
];

const shellPotential = quantityKP({
  id: "potential-of-a-shell-round-a-grounded-sphere",
  title: t("The potential of a shell round a grounded sphere", "包围接地金属球的球壳的电势"),
  explanation: innerExplanation,
  cases: shellPotentialCases,
  figure: innerGroundedFigure,
  make(c) {
    const qn = (-c.Q * c.a) / c.b;
    const b = c.b / 100;
    const V = (K * (c.Q + qn) * 1e-9) / b;
    const ungrounded = (K * c.Q * 1e-9) / b;
    const sphereSide = -K * qn * 1e-9 * (1 / (c.a / 100) - 1 / b);
    return {
      prompt: ask(
        innerPrompt(c, "What is the potential of the shell now?", "").en,
        innerPrompt(c, "", "此时球壳的电势是多少？")["zh-CN"],
        takeK,
      ),
      answer: fq(V),
      unit: "V",
      mistakes: [
        {
          value: fq(ungrounded),
          why: t(
            "The grounded sphere now carries $q' = -\\frac{a}{b}Q$, which lowers the shell's potential.",
            "接地的金属球带有 $q' = -\\frac{a}{b}Q$，使球壳的电势降低。",
          ),
        },
        { value: 0, why: t("Only the sphere is grounded; the shell is at a potential above it.", "接地的只是金属球；球壳的电势高于它。") },
        {
          value: fq((K * (c.Q - qn) * 1e-9) / b),
          why: t("The sphere's charge is negative: it lowers the shell's potential.", "金属球的电荷为负，它使球壳的电势降低。"),
        },
      ],
      solution: withCheck(
        t(
          `Grounding gives the sphere $q' = -\\frac{a}{b}Q = ${sh(qn)}\\ \\mathrm{nC}$. Outside both, the charges act as if at the centre, so the shell is at $V_b = \\frac{k(Q + q')}{b}$.\n\n$V_b = \\frac{9.0 \\times 10^{9} \\times ${sh(c.Q + qn)} \\times 10^{-9}}{${sh(b)}} \\approx ${qty(fq(V), "V")}$.`,
          `接地使金属球带电 $q' = -\\frac{a}{b}Q = ${sh(qn)}\\ \\mathrm{nC}$。在两者之外，电荷如同集中在球心，所以球壳的电势为 $V_b = \\frac{k(Q + q')}{b}$。\n\n$V_b = \\frac{9.0 \\times 10^{9} \\times ${sh(c.Q + qn)} \\times 10^{-9}}{${sh(b)}} \\approx ${qty(fq(V), "V")}$。`,
        ),
        t(
          `Between the sphere and the shell only $q'$ makes a field, so $V_b - 0 = -kq'\\left(\\frac{1}{a} - \\frac{1}{b}\\right) \\approx ${sh(sphereSide)}\\ \\mathrm{V}$, the same. ✓`,
          `金属球与球壳之间只有 $q'$ 产生电场，所以 $V_b - 0 = -kq'\\left(\\frac{1}{a} - \\frac{1}{b}\\right) \\approx ${sh(sphereSide)}\\ \\mathrm{V}$，结果相同。✓`,
        ),
      ),
    };
  },
});

/** groundedConductors is the topic of grounding conductors: shells round charges and spheres inside charged shells. */
export const groundedConductors: TopicDef = {
  id: "grounded-conductors",
  title: t("Grounded Conductors", "接地导体"),
  summary: t(
    "Ground a shell round a charge and a sphere inside a charged shell: find the charge that flows and the potentials that result.",
    "把包围电荷的球壳、带电球壳内的金属球接地，求流过的电荷和由此得到的电势。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["conductors-in-electrostatic-equilibrium", "potential-by-integration"],
  encompasses: [],
  intro: t(
    `The earth is so large that taking charge from it or giving charge to it does not change its potential: it is the zero of potential, like the potential far away. Joining a conductor to it with a wire fixes one thing, the conductor's potential, and lets the charge be whatever that needs. This is the idea behind earthing an appliance, and behind shielding.`,
    `大地非常大，从它取走或给它电荷都不会改变它的电势：它就是电势的零点，与无穷远处的电势一样。用导线把导体接地，确定的是一件事，即导体的电势，电荷则取满足这一条件所需的值。电器接地和静电屏蔽都基于这个想法。`,
  ),
  knowledgePoints: [groundedShell, innerGrounded, shellPotential],
};

// Joining charged capacitors

/** JoinCase is a capacitor C1 µF charged to V0 volts, joined to an uncharged C2 µF. */
interface JoinCase {
  readonly C1: number;
  readonly C2: number;
  readonly V0: number;
}

const joinCases: readonly JoinCase[] = [
  { C1: 4, C2: 2, V0: 90 },
  { C1: 3, C2: 6, V0: 120 },
  { C1: 10, C2: 5, V0: 60 },
  { C1: 2, C2: 8, V0: 100 },
  { C1: 6, C2: 3, V0: 45 },
  { C1: 5, C2: 15, V0: 80 },
  { C1: 8, C2: 2, V0: 50 },
  { C1: 1, C2: 4, V0: 200 },
  { C1: 12, C2: 4, V0: 24 },
  { C1: 2, C2: 3, V0: 150 },
  { C1: 9, C2: 6, V0: 30 },
  { C1: 4, C2: 12, V0: 64 },
];

const joinedVoltage = quantityKP({
  id: "common-voltage-of-joined-capacitors",
  title: t("The common voltage of joined capacitors", "连接后电容器的共同电压"),
  explanation: t(
    `Charge a capacitor $C_1$ to $V_0$, take it off the battery, and join it plate to plate to an uncharged $C_2$. Charge flows until both have the same voltage $V$; none is lost, because the joined plates form an isolated conductor. So
$$C_1V_0 = (C_1 + C_2)V \\quad\\Longrightarrow\\quad V = \\frac{C_1}{C_1 + C_2}V_0.$$
The charge is shared in proportion to the capacitances, $Q_1 : Q_2 = C_1 : C_2$.

> **Watch out.** The voltage is not simply halved: the larger capacitor takes the larger share of the charge. What is conserved is the **charge**, not the voltage.`,
    `把电容器 $C_1$ 充电到 $V_0$，断开电池，再把它与不带电的 $C_2$ 对应极板相连。电荷流动，直到两者电压相同，都为 $V$；相连的极板构成孤立导体，电荷不会损失。所以
$$C_1V_0 = (C_1 + C_2)V \\quad\\Longrightarrow\\quad V = \\frac{C_1}{C_1 + C_2}V_0$$
电荷按电容之比分配，$Q_1 : Q_2 = C_1 : C_2$。

> **注意。** 电压并不简单地减半：电容大的分得的电荷多。守恒的是**电荷**，不是电压。`,
  ),
  cases: joinCases,
  make(c) {
    const V = (c.C1 * c.V0) / (c.C1 + c.C2);
    return {
      prompt: t(
        `A $${c.C1}\\ \\mu\\mathrm{F}$ capacitor is charged to $${c.V0}\\ \\mathrm{V}$ and taken off the battery. It is then joined, positive plate to one plate and negative plate to the other, across an uncharged $${c.C2}\\ \\mu\\mathrm{F}$ capacitor. What is the voltage across them once the charge stops moving?`,
        `$${c.C1}\\ \\mu\\mathrm{F}$ 的电容器充电到 $${c.V0}\\ \\mathrm{V}$ 后断开电池，再把它的两块极板分别接到不带电的 $${c.C2}\\ \\mu\\mathrm{F}$ 电容器的两块极板上。电荷停止移动后，它们两端的电压是多少？`,
      ),
      answer: fq(V),
      unit: "V",
      mistakes: [
        {
          value: c.V0 / 2,
          why: t("The charge is shared in proportion to the capacitances, not equally.", "电荷按电容之比分配，而不是平分。"),
        },
        {
          value: fq((c.C2 * c.V0) / (c.C1 + c.C2)),
          why: t(
            "The fraction is $\\frac{C_1}{C_1 + C_2}$: the charge came from $C_1$.",
            "比例是 $\\frac{C_1}{C_1 + C_2}$：电荷来自 $C_1$。",
          ),
        },
        { value: c.V0, why: t("Charge flows onto the second capacitor, so the voltage falls.", "电荷流到第二个电容器上，电压随之下降。") },
      ],
      solution: withCheck(
        t(
          `The charge is $Q = C_1V_0 = ${c.C1} \\times ${c.V0} = ${c.C1 * c.V0}\\ \\mu\\mathrm{C}$, and it is conserved while it spreads over both capacitors, in parallel.\n\n$V = \\frac{Q}{C_1 + C_2} = \\frac{${c.C1 * c.V0}}{${c.C1 + c.C2}} \\approx ${qty(fq(V), "V")}$.`,
          `电荷 $Q = C_1V_0 = ${c.C1} \\times ${c.V0} = ${c.C1 * c.V0}\\ \\mu\\mathrm{C}$，它分布到并联的两个电容器上，总量守恒。\n\n$V = \\frac{Q}{C_1 + C_2} = \\frac{${c.C1 * c.V0}}{${c.C1 + c.C2}} \\approx ${qty(fq(V), "V")}$。`,
        ),
        t(
          `Now $C_1$ holds $${sh(c.C1 * V)}\\ \\mu\\mathrm{C}$ and $C_2$ holds $${sh(c.C2 * V)}\\ \\mu\\mathrm{C}$, which add up to the $${c.C1 * c.V0}\\ \\mu\\mathrm{C}$ we started with. ✓`,
          `此时 $C_1$ 带 $${sh(c.C1 * V)}\\ \\mu\\mathrm{C}$，$C_2$ 带 $${sh(c.C2 * V)}\\ \\mu\\mathrm{C}$，合起来正是开始时的 $${c.C1 * c.V0}\\ \\mu\\mathrm{C}$。✓`,
        ),
      ),
    };
  },
});

const lossCases: readonly JoinCase[] = [
  { C1: 4, C2: 4, V0: 100 },
  { C1: 2, C2: 6, V0: 200 },
  { C1: 10, C2: 10, V0: 50 },
  { C1: 5, C2: 20, V0: 120 },
  { C1: 6, C2: 2, V0: 80 },
  { C1: 3, C2: 1, V0: 240 },
  { C1: 8, C2: 4, V0: 60 },
  { C1: 1, C2: 2, V0: 300 },
  { C1: 20, C2: 5, V0: 40 },
  { C1: 4, C2: 12, V0: 90 },
  { C1: 15, C2: 30, V0: 30 },
  { C1: 2, C2: 2, V0: 150 },
];

const joinedLoss = quantityKP({
  id: "energy-lost-when-capacitors-are-joined",
  title: t("The energy lost when capacitors are joined", "电容器连接时损失的能量"),
  explanation: t(
    `Charge is conserved when a charged $C_1$ is joined to an uncharged $C_2$, but energy is not. Before, the energy is $\\frac{1}{2}C_1V_0^{2}$; after, it is $\\frac{1}{2}(C_1 + C_2)V^{2}$ with $V = \\frac{C_1V_0}{C_1 + C_2}$. The difference,
$$\\Delta U = \\frac{1}{2}\\frac{C_1C_2}{C_1 + C_2}V_0^{2},$$
is turned into heat in the connecting wires and radiated as the charge surges across, however small their resistance. For equal capacitors, exactly half the energy is lost.

> **Watch out.** Charge conservation does not mean energy conservation here. The loss does not depend on the resistance of the wires: a smaller resistance means a larger current for a shorter time.`,
    `带电的 $C_1$ 与不带电的 $C_2$ 相连时，电荷守恒，能量却不守恒。连接前能量为 $\\frac{1}{2}C_1V_0^{2}$；连接后为 $\\frac{1}{2}(C_1 + C_2)V^{2}$，其中 $V = \\frac{C_1V_0}{C_1 + C_2}$。二者之差
$$\\Delta U = \\frac{1}{2}\\frac{C_1C_2}{C_1 + C_2}V_0^{2}$$
在电荷涌过时变成导线中的热并以电磁波辐射出去，无论导线电阻多小都是如此。两个电容相等时，恰好损失一半能量。

> **注意。** 这里电荷守恒并不意味着能量守恒。损失的能量与导线电阻无关：电阻越小，电流越大，持续时间越短。`,
  ),
  cases: lossCases,
  make(c) {
    const U0 = 0.5 * c.C1 * c.V0 ** 2 * 1e-3;
    const V = (c.C1 * c.V0) / (c.C1 + c.C2);
    const U1 = 0.5 * (c.C1 + c.C2) * V * V * 1e-3;
    const loss = U0 - U1;
    return {
      prompt: t(
        `A $${c.C1}\\ \\mu\\mathrm{F}$ capacitor charged to $${c.V0}\\ \\mathrm{V}$ is taken off the battery and joined across an uncharged $${c.C2}\\ \\mu\\mathrm{F}$ capacitor, plate to plate. How much energy is lost as the charge spreads out?`,
        `充电到 $${c.V0}\\ \\mathrm{V}$ 的 $${c.C1}\\ \\mu\\mathrm{F}$ 电容器断开电池后，与不带电的 $${c.C2}\\ \\mu\\mathrm{F}$ 电容器对应极板相连。电荷重新分布的过程中损失了多少能量？`,
      ),
      answer: fq(loss),
      unit: "mJ",
      mistakes: [
        {
          value: 0,
          why: t(
            "Charge is conserved, but energy is not: it is lost as heat in the wires.",
            "电荷守恒，但能量不守恒：它在导线中变成了热。",
          ),
        },
        {
          value: fq(U1),
          why: t(
            "That is the energy left after joining; the question asks for the energy lost.",
            "这是连接后剩余的能量，题目问的是损失的能量。",
          ),
        },
        {
          value: fq(U0),
          why: t("Not all the energy is lost: the joined capacitors still store some.", "能量并没有全部损失：相连的电容器仍储存了一部分。"),
        },
      ],
      solution: withCheck(
        t(
          `Before: $U_0 = \\frac{1}{2}C_1V_0^{2} = \\frac{1}{2} \\times ${sci(c.C1, -6)} \\times ${c.V0}^{2} = ${sh(U0)}\\ \\mathrm{mJ}$. After: $V = \\frac{C_1V_0}{C_1 + C_2} = ${sh(V)}\\ \\mathrm{V}$, so $U_1 = \\frac{1}{2}(C_1 + C_2)V^{2} \\approx ${sh(U1)}\\ \\mathrm{mJ}$.\n\nThe energy lost is $U_0 - U_1 \\approx ${qty(fq(loss), "mJ")}$.`,
          `连接前：$U_0 = \\frac{1}{2}C_1V_0^{2} = \\frac{1}{2} \\times ${sci(c.C1, -6)} \\times ${c.V0}^{2} = ${sh(U0)}\\ \\mathrm{mJ}$。连接后：$V = \\frac{C_1V_0}{C_1 + C_2} = ${sh(V)}\\ \\mathrm{V}$，所以 $U_1 = \\frac{1}{2}(C_1 + C_2)V^{2} \\approx ${sh(U1)}\\ \\mathrm{mJ}$。\n\n损失的能量为 $U_0 - U_1 \\approx ${qty(fq(loss), "mJ")}$。`,
        ),
        t(
          `The formula $\\frac{1}{2}\\frac{C_1C_2}{C_1 + C_2}V_0^{2}$ gives the same, a fraction $\\frac{C_2}{C_1 + C_2} = ${sh(c.C2 / (c.C1 + c.C2))}$ of the starting energy. ✓`,
          `用公式 $\\frac{1}{2}\\frac{C_1C_2}{C_1 + C_2}V_0^{2}$ 得到相同结果，占开始时能量的 $\\frac{C_2}{C_1 + C_2} = ${sh(c.C2 / (c.C1 + c.C2))}$。✓`,
        ),
      ),
    };
  },
});

/** OppositeCase is C1 µF charged to V1 volts and C2 µF charged to V2 volts, joined positive to negative. */
interface OppositeCase {
  readonly C1: number;
  readonly V1: number;
  readonly C2: number;
  readonly V2: number;
}

const oppositeCases: readonly OppositeCase[] = [
  { C1: 4, V1: 100, C2: 2, V2: 50 },
  { C1: 3, V1: 60, C2: 6, V2: 20 },
  { C1: 5, V1: 80, C2: 5, V2: 40 },
  { C1: 2, V1: 150, C2: 8, V2: 30 },
  { C1: 10, V1: 20, C2: 4, V2: 100 },
  { C1: 6, V1: 90, C2: 3, V2: 60 },
  { C1: 1, V1: 300, C2: 2, V2: 100 },
  { C1: 8, V1: 50, C2: 2, V2: 120 },
  { C1: 4, V1: 45, C2: 12, V2: 5 },
  { C1: 3, V1: 200, C2: 1, V2: 240 },
  { C1: 9, V1: 40, C2: 6, V2: 30 },
  { C1: 2, V1: 120, C2: 3, V2: 60 },
];

const oppositeJoin = quantityKP({
  id: "capacitors-joined-positive-to-negative",
  title: t("Capacitors joined positive to negative", "正负极板相连的电容器"),
  explanation: t(
    `Join two charged capacitors with the positive plate of each to the negative plate of the other. Each pair of joined plates is an isolated conductor, and it holds the **difference** of the charges: $Q_1 - Q_2$ on one side, $Q_2 - Q_1$ on the other. That charge spreads over the two capacitors, now in parallel:
$$V = \\frac{|C_1V_1 - C_2V_2|}{C_1 + C_2}.$$
The larger charge wins, and its sign decides which pair of plates ends up positive.

> **Watch out.** Joined plus to minus, the charges partly cancel: subtract them before sharing. Adding them is right only when like plates are joined.`,
    `把两个带电电容器的正极板分别接到对方的负极板上。每一对相连的极板构成孤立导体，所带电荷是两者之**差**：一侧为 $Q_1 - Q_2$，另一侧为 $Q_2 - Q_1$。这些电荷分布到此时并联的两个电容器上：
$$V = \\frac{|C_1V_1 - C_2V_2|}{C_1 + C_2}$$
电荷多的一方占优，它的符号决定哪一对极板最终带正电。

> **注意。** 正负极板相连时电荷部分抵消，要先相减再分配。只有同号极板相连时才相加。`,
  ),
  cases: oppositeCases,
  make(c) {
    const [Q1, Q2] = [c.C1 * c.V1, c.C2 * c.V2];
    const V = Math.abs(Q1 - Q2) / (c.C1 + c.C2);
    return {
      prompt: t(
        `A $${c.C1}\\ \\mu\\mathrm{F}$ capacitor is charged to $${c.V1}\\ \\mathrm{V}$ and a $${c.C2}\\ \\mu\\mathrm{F}$ capacitor to $${c.V2}\\ \\mathrm{V}$, both then taken off their batteries. They are joined with the positive plate of each connected to the negative plate of the other. What is the voltage across them afterwards?`,
        `$${c.C1}\\ \\mu\\mathrm{F}$ 的电容器充电到 $${c.V1}\\ \\mathrm{V}$，$${c.C2}\\ \\mu\\mathrm{F}$ 的电容器充电到 $${c.V2}\\ \\mathrm{V}$，然后都断开电池。把每个电容器的正极板接到另一个的负极板上。之后它们两端的电压是多少？`,
      ),
      answer: fq(V),
      unit: "V",
      mistakes: [
        {
          value: fq((Q1 + Q2) / (c.C1 + c.C2)),
          why: t("Plus joined to minus: the charges partly cancel, so subtract them.", "正极板接负极板，电荷部分抵消，应当相减。"),
        },
        {
          value: Math.abs(c.V1 - c.V2),
          why: t(
            "Charge is conserved, not voltage: subtract the charges, then share them over $C_1 + C_2$.",
            "守恒的是电荷而不是电压：先把电荷相减，再分配到 $C_1 + C_2$ 上。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `The charges are $Q_1 = ${c.C1} \\times ${c.V1} = ${Q1}\\ \\mu\\mathrm{C}$ and $Q_2 = ${c.C2} \\times ${c.V2} = ${Q2}\\ \\mu\\mathrm{C}$. Each pair of joined plates holds their difference, $${Math.abs(Q1 - Q2)}\\ \\mu\\mathrm{C}$.\n\n$V = \\frac{${Math.abs(Q1 - Q2)}}{${c.C1} + ${c.C2}} \\approx ${qty(fq(V), "V")}$.`,
          `电荷分别为 $Q_1 = ${c.C1} \\times ${c.V1} = ${Q1}\\ \\mu\\mathrm{C}$ 和 $Q_2 = ${c.C2} \\times ${c.V2} = ${Q2}\\ \\mu\\mathrm{C}$。每一对相连的极板带两者之差，$${Math.abs(Q1 - Q2)}\\ \\mu\\mathrm{C}$。\n\n$V = \\frac{${Math.abs(Q1 - Q2)}}{${c.C1} + ${c.C2}} \\approx ${qty(fq(V), "V")}$。`,
        ),
        t(
          `Afterwards the capacitors hold $${sh(c.C1 * V)}\\ \\mu\\mathrm{C}$ and $${sh(c.C2 * V)}\\ \\mu\\mathrm{C}$, which add up to the $${Math.abs(Q1 - Q2)}\\ \\mu\\mathrm{C}$ left on each pair of joined plates. ✓`,
          `之后两个电容器分别带 $${sh(c.C1 * V)}\\ \\mu\\mathrm{C}$ 和 $${sh(c.C2 * V)}\\ \\mu\\mathrm{C}$，合起来正是每对相连极板上剩下的 $${Math.abs(Q1 - Q2)}\\ \\mu\\mathrm{C}$。✓`,
        ),
      ),
    };
  },
});

/** joiningChargedCapacitors is the topic of sharing charge between capacitors and the energy lost in doing so. */
export const joiningChargedCapacitors: TopicDef = {
  id: "joining-charged-capacitors",
  title: t("Joining Charged Capacitors", "带电电容器的连接"),
  summary: t(
    "Join charged capacitors plate to plate: conserve the charge to find the common voltage, and find the energy lost as it spreads.",
    "把带电电容器的极板相连：由电荷守恒求共同电压，并求电荷重新分布时损失的能量。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["combinations-of-capacitors"],
  encompasses: [],
  intro: t(
    `A charged capacitor taken off its battery keeps its charge. Join it to another capacitor and the charge spreads until the voltages match. Two pieces of bookkeeping decide what happens: the charge on each isolated set of joined plates is conserved, and the energy is not, which surprises almost everyone the first time.`,
    `断开电池的带电电容器保持其电荷。把它与另一个电容器相连，电荷就会重新分布，直到电压相等。决定结果的是两笔账：每一组孤立的相连极板上电荷守恒；能量却不守恒，这几乎让每个人第一次见到时都感到意外。`,
  ),
  knowledgePoints: [joinedVoltage, joinedLoss, oppositeJoin],
};

// Fields and bound charge in dielectrics

/** LayerCase is a gap d mm across a battery of V volts, holding a slab t mm thick of dielectric constant k. */
interface LayerCase {
  readonly V: number;
  readonly d: number;
  readonly t: number;
  readonly k: number;
}

const layerCases: readonly LayerCase[] = [
  { V: 100, d: 5, t: 2, k: 4 },
  { V: 60, d: 3, t: 1, k: 3 },
  { V: 200, d: 10, t: 5, k: 2.5 },
  { V: 50, d: 4, t: 3, k: 5 },
  { V: 120, d: 6, t: 2, k: 2 },
  { V: 90, d: 2, t: 1, k: 6 },
  { V: 300, d: 8, t: 4, k: 3.5 },
  { V: 24, d: 1, t: 0.5, k: 4 },
  { V: 150, d: 5, t: 4, k: 3 },
  { V: 80, d: 4, t: 1, k: 8 },
  { V: 240, d: 12, t: 6, k: 2 },
  { V: 45, d: 3, t: 2, k: 4.5 },
];

const layerField = quantityKP({
  id: "field-in-a-dielectric-layer",
  title: t("The field in a dielectric layer", "电介质层中的电场"),
  explanation: t(
    `Put a slab of dielectric, thickness $t$, against one plate of a capacitor with gap $d$. The free charge on the plates is the same over the whole gap, but the bound charge on the slab's faces weakens the field inside the slab by the factor $\\kappa$: if the field in the slab is $E$, the field in the air is $\\kappa E$. The voltages across the two layers add up to the battery's:
$$V = \\kappa E(d - t) + Et \\quad\\Longrightarrow\\quad E = \\frac{V}{\\kappa(d - t) + t}.$$

> **Watch out.** The field is not $\\frac{V}{d}$ anywhere: the gap is not uniform. The air layer has the **stronger** field, $\\kappa$ times that in the slab, which is why air gaps break down first.`,
    `把厚度为 $t$ 的电介质板贴在间距为 $d$ 的电容器的一块极板上。整个间隙中极板上的自由电荷相同，但电介质表面的束缚电荷使板内电场减弱为 $\\frac{1}{\\kappa}$：若板内电场为 $E$，空气中的电场为 $\\kappa E$。两层上的电压之和等于电池电压：
$$V = \\kappa E(d - t) + Et \\quad\\Longrightarrow\\quad E = \\frac{V}{\\kappa(d - t) + t}$$

> **注意。** 间隙中处处都不是 $\\frac{V}{d}$：间隙并不均匀。空气层的电场**更强**，是板内的 $\\kappa$ 倍，所以空气隙最先被击穿。`,
  ),
  cases: layerCases,
  make(c) {
    const [d, t0] = [c.d / 1000, c.t / 1000];
    const E = c.V / (c.k * (d - t0) + t0);
    return {
      prompt: t(
        `A parallel-plate capacitor with a gap of $${c.d}\\ \\mathrm{mm}$ stays connected to a $${c.V}\\ \\mathrm{V}$ battery. A slab of dielectric constant $${c.k}$ and thickness $${c.t}\\ \\mathrm{mm}$, as large as the plates, lies flat against one plate. Find the electric field inside the slab.`,
        `间距为 $${c.d}\\ \\mathrm{mm}$ 的平行板电容器始终接在 $${c.V}\\ \\mathrm{V}$ 的电池上。一块与极板一样大、介电常数为 $${c.k}$、厚 $${c.t}\\ \\mathrm{mm}$ 的电介质板平贴在一块极板上。求电介质板内的电场强度。`,
      ),
      answer: fq(E),
      unit: "V/m",
      mistakes: [
        {
          value: fq(c.V / d),
          why: t("The gap is not uniform, so the field is not $\\frac{V}{d}$ anywhere.", "间隙并不均匀，所以处处都不是 $\\frac{V}{d}$。"),
        },
        {
          value: fq(c.V / (c.k * d)),
          why: t(
            "Only part of the gap is filled, so the field is not simply $\\frac{V}{\\kappa d}$.",
            "只填充了部分间隙，电场不是简单的 $\\frac{V}{\\kappa d}$。",
          ),
        },
        {
          value: fq(c.k * E),
          why: t("That is the field in the air layer, $\\kappa$ times that in the slab.", "这是空气层中的电场，是板内的 $\\kappa$ 倍。"),
        },
      ],
      solution: withCheck(
        t(
          `With $E$ in the slab and $\\kappa E$ in the air, $V = \\kappa E(d - t) + Et$.\n\n$E = \\frac{${c.V}}{${c.k} \\times ${sh(d - t0)} + ${sh(t0)}} \\approx ${qty(fq(E), "V/m")}$.`,
          `板内电场为 $E$，空气中为 $\\kappa E$，$V = \\kappa E(d - t) + Et$。\n\n$E = \\frac{${c.V}}{${c.k} \\times ${sh(d - t0)} + ${sh(t0)}} \\approx ${qty(fq(E), "V/m")}$。`,
        ),
        t(
          `The air layer then takes $\\kappa E(d - t) \\approx ${sh(c.k * E * (d - t0))}\\ \\mathrm{V}$ and the slab $Et \\approx ${sh(E * t0)}\\ \\mathrm{V}$, which add up to the battery's $${c.V}\\ \\mathrm{V}$. ✓`,
          `于是空气层上的电压为 $\\kappa E(d - t) \\approx ${sh(c.k * E * (d - t0))}\\ \\mathrm{V}$，电介质板上为 $Et \\approx ${sh(E * t0)}\\ \\mathrm{V}$，合起来等于电池的 $${c.V}\\ \\mathrm{V}$。✓`,
        ),
      ),
    };
  },
});

/** BoundCase is a free charge Q nC on the plates and a dielectric constant k filling the gap. */
interface BoundCase {
  readonly Q: number;
  readonly k: number;
}

const boundCases: readonly BoundCase[] = [
  { Q: 10, k: 4 },
  { Q: 6, k: 3 },
  { Q: 20, k: 5 },
  { Q: 12, k: 1.5 },
  { Q: 8, k: 5 },
  { Q: 15, k: 2.5 },
  { Q: 30, k: 6 },
  { Q: 9, k: 3 },
  { Q: 24, k: 8 },
  { Q: 5, k: 2.5 },
  { Q: 18, k: 4 },
  { Q: 40, k: 1.25 },
];

const boundCharge = quantityKP({
  id: "bound-charge-on-a-dielectric",
  title: t("The bound charge on a dielectric", "电介质上的束缚电荷"),
  explanation: t(
    `In a field, the molecules of a dielectric are stretched or turned into line. Inside, their charges still cancel, but a layer of **bound charge** is left on each face: negative next to the positive plate, positive next to the negative one. It partly cancels the free charge $Q$ on the plates, and the field in the dielectric is that of what remains. Since the field falls by the factor $\\kappa$,
$$Q - Q_b = \\frac{Q}{\\kappa} \\quad\\Longrightarrow\\quad Q_b = Q\\left(1 - \\frac{1}{\\kappa}\\right).$$
A good dielectric, with large $\\kappa$, cancels nearly all the free charge.

> **Watch out.** The bound charge is not $\\frac{Q}{\\kappa}$; that is the **net** charge, free minus bound, that is left to make the field.`,
    `在电场中，电介质的分子被拉伸或转向排列。内部的电荷仍相互抵消，但在每个表面上留下一层**束缚电荷**：靠近正极板的一面为负，靠近负极板的一面为正。它部分抵消了极板上的自由电荷 $Q$，电介质中的电场由剩下的电荷产生。电场减弱为 $\\frac{1}{\\kappa}$，所以
$$Q - Q_b = \\frac{Q}{\\kappa} \\quad\\Longrightarrow\\quad Q_b = Q\\left(1 - \\frac{1}{\\kappa}\\right)$$
$\\kappa$ 大的电介质几乎抵消全部自由电荷。

> **注意。** 束缚电荷不是 $\\frac{Q}{\\kappa}$；$\\frac{Q}{\\kappa}$ 是自由电荷减去束缚电荷后剩下的、产生电场的**净**电荷。`,
  ),
  cases: boundCases,
  make(c) {
    const Qb = c.Q * (1 - 1 / c.k);
    return {
      prompt: t(
        `The plates of an isolated capacitor carry $\\pm ${c.Q}\\ \\mathrm{nC}$. A dielectric of constant $${c.k}$ fills the space between them. How much bound charge appears on each face of the dielectric?`,
        `孤立电容器的极板带电 $\\pm ${c.Q}\\ \\mathrm{nC}$，两板间充满介电常数为 $${c.k}$ 的电介质。电介质的每个表面上出现多少束缚电荷？`,
      ),
      answer: fq(Qb),
      unit: "nC",
      mistakes: [
        {
          value: fq(c.Q / c.k),
          why: t(
            "$\\frac{Q}{\\kappa}$ is the net charge left to make the field, not the bound charge.",
            "$\\frac{Q}{\\kappa}$ 是剩下的产生电场的净电荷，不是束缚电荷。",
          ),
        },
        {
          value: fq(c.Q * (c.k - 1)),
          why: t(
            "The bound charge cannot exceed the free charge: it is $Q\\left(1 - \\frac{1}{\\kappa}\\right)$.",
            "束缚电荷不会超过自由电荷：它是 $Q\\left(1 - \\frac{1}{\\kappa}\\right)$。",
          ),
        },
        {
          value: c.Q,
          why: t(
            "The bound charge only partly cancels the free charge; otherwise there would be no field.",
            "束缚电荷只部分抵消自由电荷，否则就没有电场了。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `The field in the dielectric is $\\frac{1}{\\kappa}$ of the field the free charge alone would make, so the net charge is $\\frac{Q}{\\kappa}$.\n\n$Q_b = Q\\left(1 - \\frac{1}{\\kappa}\\right) = ${c.Q} \\times \\left(1 - \\frac{1}{${c.k}}\\right) \\approx ${qty(fq(Qb), "nC")}$, negative on the face next to the positive plate.`,
          `电介质中的电场是自由电荷单独产生的电场的 $\\frac{1}{\\kappa}$，所以净电荷为 $\\frac{Q}{\\kappa}$。\n\n$Q_b = Q\\left(1 - \\frac{1}{\\kappa}\\right) = ${c.Q} \\times \\left(1 - \\frac{1}{${c.k}}\\right) \\approx ${qty(fq(Qb), "nC")}$，靠近正极板的一面为负。`,
        ),
        t(
          `The net charge is $${c.Q} - ${sh(Qb)} = ${sh(c.Q - Qb)}\\ \\mathrm{nC}$, and $\\frac{${c.Q}}{${sh(c.Q - Qb)}} = ${sh(c.Q / (c.Q - Qb))} = \\kappa$: the field is weakened by exactly $\\kappa$. ✓`,
          `净电荷为 $${c.Q} - ${sh(Qb)} = ${sh(c.Q - Qb)}\\ \\mathrm{nC}$，而 $\\frac{${c.Q}}{${sh(c.Q - Qb)}} = ${sh(c.Q / (c.Q - Qb))} = \\kappa$：电场恰好减弱为 $\\frac{1}{\\kappa}$。✓`,
        ),
      ),
    };
  },
});

/** GradedCase is plates of area A cm², d mm apart, with a dielectric constant rising evenly from k1 to k2 across the gap. */
interface GradedCase {
  readonly A: number;
  readonly d: number;
  readonly k1: number;
  readonly k2: number;
}

const gradedCases: readonly GradedCase[] = [
  { A: 100, d: 1, k1: 2, k2: 4 },
  { A: 50, d: 2, k1: 1, k2: 3 },
  { A: 200, d: 1, k1: 3, k2: 6 },
  { A: 80, d: 0.5, k1: 2, k2: 5 },
  { A: 150, d: 2, k1: 1, k2: 4 },
  { A: 40, d: 0.2, k1: 2.5, k2: 5 },
  { A: 120, d: 1.5, k1: 1.5, k2: 6 },
  { A: 60, d: 1, k1: 4, k2: 8 },
  { A: 300, d: 3, k1: 1, k2: 2 },
  { A: 90, d: 0.5, k1: 3, k2: 9 },
  { A: 250, d: 2.5, k1: 2, k2: 7 },
  { A: 70, d: 0.4, k1: 1, k2: 5 },
];

const gradedDielectric = quantityKP({
  id: "capacitor-with-a-graded-dielectric",
  title: t("A capacitor with a graded dielectric", "介电常数渐变的电容器"),
  explanation: t(
    `If the dielectric constant changes across the gap, $\\kappa = \\kappa(x)$, cut the gap into thin layers of thickness $dx$. The layers are capacitors **in series**, each with $\\frac{1}{dC} = \\frac{dx}{\\kappa(x)\\varepsilon_0 A}$, so
$$\\frac{1}{C} = \\frac{1}{\\varepsilon_0 A}\\int_0^{d}\\frac{dx}{\\kappa(x)}.$$
For $\\kappa$ rising evenly from $\\kappa_1$ to $\\kappa_2$, $\\kappa = \\kappa_1 + (\\kappa_2 - \\kappa_1)\\frac{x}{d}$, the integral is $\\frac{d}{\\kappa_2 - \\kappa_1}\\ln\\frac{\\kappa_2}{\\kappa_1}$ and
$$C = \\frac{\\varepsilon_0 A(\\kappa_2 - \\kappa_1)}{d\\,\\ln(\\kappa_2/\\kappa_1)}.$$

> **Watch out.** The layers are in series, so add their $\\frac{1}{C}$: averaging $\\kappa$ gives too large a capacitance. That would be right for strips side by side, which are in parallel.`,
    `如果介电常数在间隙中变化，$\\kappa = \\kappa(x)$，就把间隙分成厚度为 $dx$ 的薄层。这些薄层是**串联**的电容器，每一层 $\\frac{1}{dC} = \\frac{dx}{\\kappa(x)\\varepsilon_0 A}$，所以
$$\\frac{1}{C} = \\frac{1}{\\varepsilon_0 A}\\int_0^{d}\\frac{dx}{\\kappa(x)}$$
若 $\\kappa$ 从 $\\kappa_1$ 均匀增大到 $\\kappa_2$，$\\kappa = \\kappa_1 + (\\kappa_2 - \\kappa_1)\\frac{x}{d}$，积分为 $\\frac{d}{\\kappa_2 - \\kappa_1}\\ln\\frac{\\kappa_2}{\\kappa_1}$，
$$C = \\frac{\\varepsilon_0 A(\\kappa_2 - \\kappa_1)}{d\\,\\ln(\\kappa_2/\\kappa_1)}$$

> **注意。** 各层是串联的，要把 $\\frac{1}{C}$ 相加：取 $\\kappa$ 的平均值会使电容偏大。取平均值只适用于并排的条带，它们是并联的。`,
  ),
  cases: gradedCases,
  make(c) {
    const [A, d] = [c.A * 1e-4, c.d * 1e-3];
    const C = ((EPS * A * (c.k2 - c.k1)) / (d * Math.log(c.k2 / c.k1))) * 1e12;
    const mean = ((EPS * A * (c.k1 + c.k2)) / (2 * d)) * 1e12;
    const [lo, hi] = [((EPS * A * c.k1) / d) * 1e12, ((EPS * A * c.k2) / d) * 1e12];
    return {
      prompt: ask(
        `The plates of a capacitor have an area of $${c.A}\\ \\mathrm{cm^2}$ and are $${c.d}\\ \\mathrm{mm}$ apart. The dielectric between them is made so that its dielectric constant rises evenly from $${c.k1}$ at one plate to $${c.k2}$ at the other. Find the capacitance.`,
        `电容器极板面积为 $${c.A}\\ \\mathrm{cm^2}$，间距为 $${c.d}\\ \\mathrm{mm}$。两板间电介质的介电常数从一块极板处的 $${c.k1}$ 均匀增大到另一块极板处的 $${c.k2}$。求电容。`,
        takeEps,
      ),
      answer: fq(C),
      unit: "pF",
      mistakes: [
        {
          value: fq(mean),
          why: t(
            "The layers are in series: add $\\frac{dx}{\\kappa}$, do not average $\\kappa$.",
            "各层是串联的：要把 $\\frac{dx}{\\kappa}$ 相加，不能取 $\\kappa$ 的平均值。",
          ),
        },
        {
          value: fq(lo),
          why: t(
            "The dielectric constant is $\\kappa_1$ only at one plate; it rises across the gap.",
            "只有一块极板处的介电常数是 $\\kappa_1$，它在间隙中逐渐增大。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `In series, $\\frac{1}{C} = \\frac{1}{\\varepsilon_0 A}\\int_0^{d}\\frac{dx}{\\kappa(x)} = \\frac{d\\,\\ln(\\kappa_2/\\kappa_1)}{\\varepsilon_0 A(\\kappa_2 - \\kappa_1)}$, with $\\ln\\frac{${c.k2}}{${c.k1}} = ${sh(Math.log(c.k2 / c.k1))}$.\n\n$C = \\frac{8.85 \\times 10^{-12} \\times ${sh(A)} \\times ${sh(c.k2 - c.k1)}}{${sh(d)} \\times ${sh(Math.log(c.k2 / c.k1))}} \\approx ${qty(fq(C), "pF")}$.`,
          `各层串联，$\\frac{1}{C} = \\frac{1}{\\varepsilon_0 A}\\int_0^{d}\\frac{dx}{\\kappa(x)} = \\frac{d\\,\\ln(\\kappa_2/\\kappa_1)}{\\varepsilon_0 A(\\kappa_2 - \\kappa_1)}$，其中 $\\ln\\frac{${c.k2}}{${c.k1}} = ${sh(Math.log(c.k2 / c.k1))}$。\n\n$C = \\frac{8.85 \\times 10^{-12} \\times ${sh(A)} \\times ${sh(c.k2 - c.k1)}}{${sh(d)} \\times ${sh(Math.log(c.k2 / c.k1))}} \\approx ${qty(fq(C), "pF")}$。`,
        ),
        t(
          `Filled with $\\kappa_1$ throughout it would have $${sh(lo)}\\ \\mathrm{pF}$, with $\\kappa_2$ throughout $${sh(hi)}\\ \\mathrm{pF}$; the answer lies between, and below the $${sh(mean)}\\ \\mathrm{pF}$ of the average $\\kappa$, as layers in series must. ✓`,
          `全部充满 $\\kappa_1$ 时电容为 $${sh(lo)}\\ \\mathrm{pF}$，全部充满 $\\kappa_2$ 时为 $${sh(hi)}\\ \\mathrm{pF}$；结果介于两者之间，并且小于按平均 $\\kappa$ 算出的 $${sh(mean)}\\ \\mathrm{pF}$，串联的各层理应如此。✓`,
        ),
      ),
    };
  },
});

/** fieldsAndBoundChargeInDielectrics is the topic of the field in a layered dielectric, its bound charge and graded dielectrics. */
export const fieldsAndBoundChargeInDielectrics: TopicDef = {
  id: "fields-and-bound-charge-in-dielectrics",
  title: t("Fields and Bound Charge in Dielectrics", "电介质中的电场与束缚电荷"),
  summary: t(
    "Find the field in a dielectric layer, the bound charge on a dielectric's faces, and the capacitance with a dielectric that varies across the gap.",
    "求电介质层中的电场、电介质表面的束缚电荷，以及介电常数在间隙中变化时的电容。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["dielectrics"],
  encompasses: [],
  intro: t(
    `A dielectric raises a capacitance because its molecules line up in the field and leave a layer of bound charge on each face, which partly cancels the charge on the plates. Here we look inside: at the fields in each layer when a slab only partly fills the gap, at how much bound charge there is, and at a dielectric whose constant changes across the gap.`,
    `电介质能增大电容，是因为它的分子在电场中有序排列，在每个表面上留下一层束缚电荷，部分抵消了极板上的电荷。本课深入内部：电介质只填充部分间隙时各层中的电场、束缚电荷有多少，以及介电常数在间隙中变化的电介质。`,
  ),
  knowledgePoints: [layerField, boundCharge, gradedDielectric],
};

// Current density and the field in a wire

/** Metal is a metal with its resistivity as a mantissa and power of ten, in Ω·m. */
interface Metal {
  readonly en: string;
  readonly zh: string;
  readonly m: number;
  readonly e: number;
}

const copper: Metal = { en: "copper", zh: "铜", m: 1.7, e: -8 };
const aluminium: Metal = { en: "aluminium", zh: "铝", m: 2.8, e: -8 };
const nichrome: Metal = { en: "nichrome", zh: "镍铬合金", m: 1.1, e: -6 };
const tungsten: Metal = { en: "tungsten", zh: "钨", m: 5.6, e: -8 };
const iron: Metal = { en: "iron", zh: "铁", m: 1.0, e: -7 };

/** WireCase is a wire of a metal, diameter D mm, carrying I amperes. */
interface WireCase {
  readonly metal: Metal;
  readonly D: number;
  readonly I: number;
}

const wireCases: readonly WireCase[] = [
  { metal: copper, D: 1, I: 10 },
  { metal: nichrome, D: 0.5, I: 2 },
  { metal: aluminium, D: 2, I: 15 },
  { metal: tungsten, D: 0.2, I: 0.5 },
  { metal: iron, D: 1.5, I: 6 },
  { metal: copper, D: 2.5, I: 30 },
  { metal: nichrome, D: 0.8, I: 4 },
  { metal: aluminium, D: 1.2, I: 8 },
  { metal: tungsten, D: 0.1, I: 0.3 },
  { metal: iron, D: 0.6, I: 1.5 },
  { metal: copper, D: 0.4, I: 3 },
  { metal: nichrome, D: 1.2, I: 5 },
];

const wireField = quantityKP({
  id: "field-in-a-wire-from-its-current",
  title: t("The field in a wire from its current", "由电流求导线中的电场"),
  explanation: t(
    `The **current density** $J$ is the current per unit area of cross-section, $J = \\frac{I}{A}$, in $\\mathrm{A/m^2}$; in general $I = \\int \\vec J \\cdot d\\vec A$. In a metal, the current density at each point is proportional to the field there:
$$\\vec E = \\rho\\vec J,$$
which is Ohm's law point by point. Multiplying by the length $L$ of a uniform wire gives back $V = EL = \\rho\\frac{L}{A}I = IR$. A field of a fraction of a volt per metre is enough to drive amperes through a metal.

> **Watch out.** The area is $\\pi r^{2}$ with the **radius**, half the diameter. And the field in a wire carrying a current is not zero: only in a conductor in electrostatic equilibrium is it zero.`,
    `**电流密度** $J$ 是通过单位横截面积的电流，$J = \\frac{I}{A}$，单位为 $\\mathrm{A/m^2}$；一般地 $I = \\int \\vec J \\cdot d\\vec A$。在金属中，各点的电流密度与该点的电场成正比：
$$\\vec E = \\rho\\vec J$$
这是逐点成立的欧姆定律。对均匀导线乘以长度 $L$，又回到 $V = EL = \\rho\\frac{L}{A}I = IR$。不到一伏每米的电场就足以在金属中驱动几安的电流。

> **注意。** 面积是 $\\pi r^{2}$，用的是**半径**，即直径的一半。有电流的导线中电场不为零：只有处于静电平衡的导体内部电场才为零。`,
  ),
  cases: wireCases,
  make(c) {
    const r = c.D / 2000;
    const A = Math.PI * r * r;
    const J = c.I / A;
    const rho = c.metal.m * 10 ** c.metal.e;
    const E = rho * J;
    return {
      prompt: t(
        `A ${c.metal.en} wire of diameter $${c.D}\\ \\mathrm{mm}$ carries a steady current of $${c.I}\\ \\mathrm{A}$. The resistivity of ${c.metal.en} is $${sci(c.metal.m, c.metal.e)}\\ \\Omega \\cdot \\mathrm{m}$. Find the electric field inside the wire.`,
        `直径 $${c.D}\\ \\mathrm{mm}$ 的${c.metal.zh}导线中通有 $${c.I}\\ \\mathrm{A}$ 的恒定电流。${c.metal.zh}的电阻率为 $${sci(c.metal.m, c.metal.e)}\\ \\Omega \\cdot \\mathrm{m}$。求导线内的电场强度。`,
      ),
      answer: fq(E),
      unit: "V/m",
      mistakes: [
        { value: fq(E / 4), why: t("The area uses the radius, half the diameter.", "面积要用半径，即直径的一半。") },
        {
          value: fq(E * Math.PI),
          why: t("The area of the cross-section is $\\pi r^2$: the $\\pi$ is missing.", "横截面积是 $\\pi r^2$，漏掉了 $\\pi$。"),
        },
        {
          value: 0,
          why: t(
            "Only in electrostatic equilibrium is the field in a conductor zero; a current needs a field.",
            "只有静电平衡时导体内电场才为零；电流需要电场来驱动。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$r = ${sh(r)}\\ \\mathrm{m}$, so $A = \\pi r^{2} \\approx ${sh(A)}\\ \\mathrm{m^2}$ and $J = \\frac{I}{A} \\approx ${sh(J)}\\ \\mathrm{A/m^2}$.\n\n$E = \\rho J = ${sci(c.metal.m, c.metal.e)} \\times ${sh(J)} \\approx ${qty(fq(E), "V/m")}$, along the wire, in the direction of the current.`,
          `$r = ${sh(r)}\\ \\mathrm{m}$，所以 $A = \\pi r^{2} \\approx ${sh(A)}\\ \\mathrm{m^2}$，$J = \\frac{I}{A} \\approx ${sh(J)}\\ \\mathrm{A/m^2}$。\n\n$E = \\rho J = ${sci(c.metal.m, c.metal.e)} \\times ${sh(J)} \\approx ${qty(fq(E), "V/m")}$，沿导线，与电流同向。`,
        ),
        t(
          `A metre of this wire has $R = \\frac{\\rho \\cdot 1\\ \\mathrm{m}}{A} \\approx ${sh(rho / A)}\\ \\Omega$, so the voltage across it is $IR \\approx ${sh(c.I * (rho / A))}\\ \\mathrm{V}$, which is the field times one metre. ✓`,
          `这种导线 1 m 长的电阻为 $R = \\frac{\\rho \\cdot 1\\ \\mathrm{m}}{A} \\approx ${sh(rho / A)}\\ \\Omega$，两端电压 $IR \\approx ${sh(c.I * (rho / A))}\\ \\mathrm{V}$，正是电场乘以 1 m。✓`,
        ),
      ),
    };
  },
});

/** RampCase is a current I = a t² + b in A, with a in A/s², over the first T seconds. */
interface RampCase {
  readonly a: number;
  readonly b: number;
  readonly T: number;
}

const rampCases: readonly RampCase[] = [
  { a: 0.5, b: 2, T: 3 },
  { a: 1, b: 0.5, T: 2 },
  { a: 0.2, b: 1, T: 5 },
  { a: 2, b: 3, T: 1.5 },
  { a: 0.3, b: 0, T: 4 },
  { a: 0.1, b: 2, T: 6 },
  { a: 1.5, b: 1, T: 2 },
  { a: 0.4, b: 0.5, T: 3 },
  { a: 0.05, b: 1.5, T: 10 },
  { a: 3, b: 0.2, T: 1 },
  { a: 0.6, b: 4, T: 2.5 },
  { a: 0.25, b: 0.8, T: 4 },
];

const chargeFromCurrent = quantityKP({
  id: "charge-from-a-varying-current",
  title: t("The charge carried by a varying current", "变化电流输送的电荷"),
  explanation: t(
    `Current is the rate at which charge passes, $I = \\frac{dq}{dt}$. When the current changes, the charge that passes in a time is not $I$ times the time but the integral
$$q = \\int_0^{T} I\\,dt,$$
the area under the graph of $I$ against $t$. For $I = at^{2} + b$, $q = \\frac{aT^{3}}{3} + bT$.

> **Watch out.** Do not multiply the final current by the time: the current was smaller earlier. Integrate, and remember the $\\frac{1}{3}$ that comes from $\\int t^{2}\\,dt$.`,
    `电流是电荷通过的快慢，$I = \\frac{dq}{dt}$。电流变化时，一段时间内通过的电荷不是电流乘以时间，而是积分
$$q = \\int_0^{T} I\\,dt$$
即 $I$–$t$ 图线下的面积。对 $I = at^{2} + b$，$q = \\frac{aT^{3}}{3} + bT$。

> **注意。** 不要用最后的电流乘以时间：之前的电流较小。要积分，并且不要漏掉 $\\int t^{2}\\,dt$ 带来的 $\\frac{1}{3}$。`,
  ),
  cases: rampCases,
  make(c) {
    const q = (c.a * c.T ** 3) / 3 + c.b * c.T;
    const IT = c.a * c.T ** 2 + c.b;
    return {
      prompt: t(
        `The current in a wire is $I = at^{2} + b$, with $a = ${c.a}\\ \\mathrm{A/s^2}$, $b = ${c.b}\\ \\mathrm{A}$ and $t$ in seconds. How much charge passes a cross-section of the wire in the first $${c.T}\\ \\mathrm{s}$?`,
        `导线中的电流 $I = at^{2} + b$，$a = ${c.a}\\ \\mathrm{A/s^2}$，$b = ${c.b}\\ \\mathrm{A}$，$t$ 的单位为秒。前 $${c.T}\\ \\mathrm{s}$ 内通过导线横截面的电荷是多少？`,
      ),
      answer: fq(q),
      unit: "C",
      mistakes: [
        {
          value: fq(IT * c.T),
          why: t(
            "The current was smaller earlier: integrate instead of multiplying the final current by the time.",
            "之前的电流较小：要积分，不能用最后的电流乘以时间。",
          ),
        },
        {
          value: fq(c.a * c.T ** 3 + c.b * c.T),
          why: t("The integral of $t^2$ is $\\frac{t^3}{3}$.", "$t^2$ 的积分是 $\\frac{t^3}{3}$。"),
        },
        {
          value: fq(((c.b + IT) / 2) * c.T),
          why: t(
            "The current does not rise evenly, so its average is not halfway between the ends.",
            "电流并非均匀增大，其平均值不在两端的正中间。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$q = \\int_0^{T}(at^{2} + b)\\,dt = \\frac{aT^{3}}{3} + bT$.\n\n$q = \\frac{${c.a} \\times ${c.T}^{3}}{3} + ${c.b} \\times ${c.T} \\approx ${qty(fq(q), "C")}$.`,
          `$q = \\int_0^{T}(at^{2} + b)\\,dt = \\frac{aT^{3}}{3} + bT$。\n\n$q = \\frac{${c.a} \\times ${c.T}^{3}}{3} + ${c.b} \\times ${c.T} \\approx ${qty(fq(q), "C")}$。`,
        ),
        t(
          `The current rose from $${c.b}\\ \\mathrm{A}$ to $${sh(IT)}\\ \\mathrm{A}$, so the charge must lie between $${sh(c.b * c.T)}\\ \\mathrm{C}$ and $${sh(IT * c.T)}\\ \\mathrm{C}$, and it does. ✓`,
          `电流从 $${c.b}\\ \\mathrm{A}$ 增大到 $${sh(IT)}\\ \\mathrm{A}$，电荷应介于 $${sh(c.b * c.T)}\\ \\mathrm{C}$ 与 $${sh(IT * c.T)}\\ \\mathrm{C}$ 之间，确实如此。✓`,
        ),
      ),
    };
  },
});

/** ChargeCase is a charge q = a t³ + b t² in mC, with a in mC/s³ and b in mC/s², at time t0 seconds. */
interface ChargeCase {
  readonly a: number;
  readonly b: number;
  readonly t0: number;
}

const chargeCases: readonly ChargeCase[] = [
  { a: 2, b: 3, t0: 2 },
  { a: 1, b: 5, t0: 3 },
  { a: 0.5, b: 2, t0: 4 },
  { a: 4, b: 1, t0: 1.5 },
  { a: 3, b: 0.5, t0: 2.5 },
  { a: 0.2, b: 4, t0: 5 },
  { a: 5, b: 2, t0: 1 },
  { a: 1.5, b: 6, t0: 2 },
  { a: 0.1, b: 1, t0: 10 },
  { a: 2.5, b: 4, t0: 3 },
  { a: 6, b: 0.2, t0: 0.5 },
  { a: 0.8, b: 3, t0: 6 },
];

const currentFromCharge = quantityKP({
  id: "current-from-a-changing-charge",
  title: t("The current from a changing charge", "由变化的电荷求电流"),
  explanation: t(
    `If we know how much charge $q(t)$ has passed a point by each time, the current at any instant is its derivative,
$$I = \\frac{dq}{dt},$$
the slope of the graph of $q$ against $t$. For $q = at^{3} + bt^{2}$, $I = 3at^{2} + 2bt$. A charge in millicoulombs changing over seconds gives a current in milliamperes.

> **Watch out.** $\\frac{q}{t}$ is the **average** current since $t = 0$, not the current at the instant $t$. Differentiate every term.`,
    `如果知道到每一时刻通过某点的电荷 $q(t)$，任一瞬间的电流就是它的导数
$$I = \\frac{dq}{dt}$$
即 $q$–$t$ 图线的斜率。对 $q = at^{3} + bt^{2}$，$I = 3at^{2} + 2bt$。以毫库为单位的电荷在几秒内变化，得到的电流以毫安为单位。

> **注意。** $\\frac{q}{t}$ 是从 $t = 0$ 起的**平均**电流，不是 $t$ 时刻的电流。每一项都要求导。`,
  ),
  cases: chargeCases,
  make(c) {
    const I = 3 * c.a * c.t0 ** 2 + 2 * c.b * c.t0;
    const q = c.a * c.t0 ** 3 + c.b * c.t0 ** 2;
    return {
      prompt: t(
        `The charge that has passed a point in a circuit by time $t$ is $q = at^{3} + bt^{2}$, with $a = ${c.a}\\ \\mathrm{mC/s^3}$ and $b = ${c.b}\\ \\mathrm{mC/s^2}$. What is the current at $t = ${c.t0}\\ \\mathrm{s}$?`,
        `到 $t$ 时刻为止通过电路中某点的电荷为 $q = at^{3} + bt^{2}$，$a = ${c.a}\\ \\mathrm{mC/s^3}$，$b = ${c.b}\\ \\mathrm{mC/s^2}$。$t = ${c.t0}\\ \\mathrm{s}$ 时电流是多少？`,
      ),
      answer: fq(I),
      unit: "mA",
      mistakes: [
        {
          value: fq(q / c.t0),
          why: t(
            "$\\frac{q}{t}$ is the average current since $t = 0$; the current now is $\\frac{dq}{dt}$.",
            "$\\frac{q}{t}$ 是从 $t = 0$ 起的平均电流；此刻的电流是 $\\frac{dq}{dt}$。",
          ),
        },
        {
          value: fq(3 * c.a * c.t0 ** 2),
          why: t("Differentiate every term: $bt^2$ gives $2bt$.", "每一项都要求导：$bt^2$ 的导数是 $2bt$。"),
        },
      ],
      solution: withCheck(
        t(
          `$I = \\frac{dq}{dt} = 3at^{2} + 2bt$.\n\n$I = 3 \\times ${c.a} \\times ${c.t0}^{2} + 2 \\times ${c.b} \\times ${c.t0} \\approx ${qty(fq(I), "mA")}$.`,
          `$I = \\frac{dq}{dt} = 3at^{2} + 2bt$。\n\n$I = 3 \\times ${c.a} \\times ${c.t0}^{2} + 2 \\times ${c.b} \\times ${c.t0} \\approx ${qty(fq(I), "mA")}$。`,
        ),
        t(
          `By then $q = ${sh(q)}\\ \\mathrm{mC}$ has passed, an average of $${sh(q / c.t0)}\\ \\mathrm{mA}$. The current has been growing, so it must now be above its average, and it is. ✓`,
          `到此时已通过 $q = ${sh(q)}\\ \\mathrm{mC}$，平均电流为 $${sh(q / c.t0)}\\ \\mathrm{mA}$。电流一直在增大，此刻的值应高于平均值，确实如此。✓`,
        ),
      ),
    };
  },
});

/** currentDensityAndTheFieldInAWire is the topic of current density, Ohm's law point by point, and currents that vary in time. */
export const currentDensityAndTheFieldInAWire: TopicDef = {
  id: "current-density-and-the-field-in-a-wire",
  title: t("Current Density and Changing Currents", "电流密度与变化的电流"),
  summary: t(
    "Find the field that drives a current from the current density, E = ρJ, and the charge and current from each other by integrating and differentiating.",
    "由电流密度求驱动电流的电场 E = ρJ，并通过积分和求导由电流求电荷、由电荷求电流。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["resistivity"],
  encompasses: [],
  intro: t(
    `Ohm's law $V = IR$ describes a whole wire. Inside it, every bit of metal obeys the same law on its own: the field there drives a current density in proportion. And current itself is a rate, the derivative of the charge that has passed, so a changing current is handled with calculus, like a changing velocity.`,
    `欧姆定律 $V = IR$ 描述的是整根导线。在导线内部，每一小块金属自身也遵守同样的规律：那里的电场驱动成正比的电流密度。电流本身是一个变化率，即通过的电荷对时间的导数，所以变化的电流要像变化的速度一样用微积分处理。`,
  ),
  knowledgePoints: [wireField, chargeFromCurrent, currentFromCharge],
};

// Capacitors with a changing voltage

/** VoltageRampCase is a capacitor C µF whose voltage is V = a t + b t², with a in V/s and b in V/s², at t0 seconds. */
interface VoltageRampCase {
  readonly C: number;
  readonly a: number;
  readonly b: number;
  readonly t0: number;
}

const voltageRampCases: readonly VoltageRampCase[] = [
  { C: 10, a: 50, b: 20, t0: 2 },
  { C: 4, a: 100, b: 10, t0: 3 },
  { C: 20, a: 5, b: 2, t0: 4 },
  { C: 2, a: 200, b: 50, t0: 1 },
  { C: 50, a: 10, b: 1, t0: 5 },
  { C: 1, a: 500, b: 100, t0: 1.5 },
  { C: 100, a: 2, b: 0.5, t0: 6 },
  { C: 5, a: 30, b: 15, t0: 2.5 },
  { C: 8, a: 25, b: 5, t0: 3 },
  { C: 15, a: 12, b: 3, t0: 4 },
  { C: 3, a: 80, b: 40, t0: 0.5 },
  { C: 25, a: 6, b: 4, t0: 2 },
];

const currentFromVoltage = quantityKP({
  id: "current-into-a-capacitor-from-its-voltage",
  title: t("The current into a capacitor from its voltage", "由电压求流入电容器的电流"),
  explanation: t(
    `The charge on a capacitor is $q = CV$, so whenever its voltage changes, charge must flow onto it:
$$I = \\frac{dq}{dt} = C\\frac{dV}{dt}.$$
The current depends on how fast the voltage is changing, not on how large it is: a steady voltage, however large, draws no current, and a voltage that changes quickly draws a large one.

> **Watch out.** The current is $C\\frac{dV}{dt}$, not $\\frac{CV}{t}$, which is only the average since $t = 0$. Differentiate each term of $V(t)$.`,
    `电容器上的电荷 $q = CV$，所以只要电压变化，就必须有电荷流到它上面：
$$I = \\frac{dq}{dt} = C\\frac{dV}{dt}$$
电流取决于电压变化的快慢，而不是电压的大小：电压恒定时，无论多大都没有电流；电压变化得快，电流就大。

> **注意。** 电流是 $C\\frac{dV}{dt}$，不是 $\\frac{CV}{t}$，后者只是从 $t = 0$ 起的平均值。$V(t)$ 的每一项都要求导。`,
  ),
  cases: voltageRampCases,
  make(c) {
    const rate = c.a + 2 * c.b * c.t0;
    const I = c.C * 1e-3 * rate;
    const V = c.a * c.t0 + c.b * c.t0 ** 2;
    return {
      prompt: t(
        `The voltage across a $${c.C}\\ \\mu\\mathrm{F}$ capacitor is made to change as $V = at + bt^{2}$, with $a = ${c.a}\\ \\mathrm{V/s}$ and $b = ${c.b}\\ \\mathrm{V/s^2}$. What current flows onto it at $t = ${c.t0}\\ \\mathrm{s}$?`,
        `使 $${c.C}\\ \\mu\\mathrm{F}$ 电容器两端的电压按 $V = at + bt^{2}$ 变化，$a = ${c.a}\\ \\mathrm{V/s}$，$b = ${c.b}\\ \\mathrm{V/s^2}$。$t = ${c.t0}\\ \\mathrm{s}$ 时流向它的电流是多少？`,
      ),
      answer: fq(I),
      unit: "mA",
      mistakes: [
        {
          value: fq((c.C * 1e-3 * V) / c.t0),
          why: t(
            "$\\frac{CV}{t}$ is the average current since $t = 0$; the current now is $C\\frac{dV}{dt}$.",
            "$\\frac{CV}{t}$ 是从 $t = 0$ 起的平均电流；此刻的电流是 $C\\frac{dV}{dt}$。",
          ),
        },
        { value: fq(c.C * 1e-3 * c.a), why: t("Differentiate every term: $bt^2$ gives $2bt$.", "每一项都要求导：$bt^2$ 的导数是 $2bt$。") },
        {
          value: fq(c.C * 1e-3 * (c.a + c.b * c.t0)),
          why: t("The derivative of $bt^2$ is $2bt$, not $bt$.", "$bt^2$ 的导数是 $2bt$，不是 $bt$。"),
        },
      ],
      solution: withCheck(
        t(
          `$\\frac{dV}{dt} = a + 2bt = ${c.a} + 2 \\times ${c.b} \\times ${c.t0} = ${sh(rate)}\\ \\mathrm{V/s}$.\n\n$I = C\\frac{dV}{dt} = ${sci(c.C, -6)} \\times ${sh(rate)} \\approx ${qty(fq(I), "mA")}$.`,
          `$\\frac{dV}{dt} = a + 2bt = ${c.a} + 2 \\times ${c.b} \\times ${c.t0} = ${sh(rate)}\\ \\mathrm{V/s}$。\n\n$I = C\\frac{dV}{dt} = ${sci(c.C, -6)} \\times ${sh(rate)} \\approx ${qty(fq(I), "mA")}$。`,
        ),
        t(
          `By then the capacitor holds $CV = ${sh(c.C * V)}\\ \\mu\\mathrm{C}$, an average current of $${sh((c.C * 1e-3 * V) / c.t0)}\\ \\mathrm{mA}$. The voltage rises faster and faster, so the current now must be above that average, and it is. ✓`,
          `到此时电容器带电 $CV = ${sh(c.C * V)}\\ \\mu\\mathrm{C}$，平均电流为 $${sh((c.C * 1e-3 * V) / c.t0)}\\ \\mathrm{mA}$。电压上升得越来越快，此刻的电流应大于平均值，确实如此。✓`,
        ),
      ),
    };
  },
});

/** ChargingCase is a capacitor C µF charged from zero by a current I = k t, with k in mA/s, for T seconds. */
interface ChargingCase {
  readonly C: number;
  readonly k: number;
  readonly T: number;
}

const chargingCases: readonly ChargingCase[] = [
  { C: 100, k: 2, T: 3 },
  { C: 50, k: 1, T: 4 },
  { C: 200, k: 5, T: 2 },
  { C: 20, k: 0.5, T: 6 },
  { C: 470, k: 10, T: 3 },
  { C: 10, k: 0.2, T: 5 },
  { C: 1000, k: 20, T: 4 },
  { C: 220, k: 3, T: 2.5 },
  { C: 47, k: 0.8, T: 3 },
  { C: 330, k: 6, T: 5 },
  { C: 68, k: 1.5, T: 2 },
  { C: 150, k: 4, T: 1.5 },
];

const voltageFromCurrent = quantityKP({
  id: "voltage-of-a-capacitor-from-its-current",
  title: t("The voltage of a capacitor from its current", "由电流求电容器的电压"),
  explanation: t(
    `Run the relation the other way: the charge on a capacitor is the integral of the current that has flowed onto it, and its voltage follows,
$$V = \\frac{q}{C} = \\frac{1}{C}\\int_0^{T} I\\,dt.$$
For a current that grows steadily from zero, $I = kt$, the charge is the area of a triangle, $q = \\frac{1}{2}kT^{2}$, and $V = \\frac{kT^{2}}{2C}$.

> **Watch out.** The current was smaller earlier, so the charge is not the final current times the time: it is the area under the $I$–$t$ graph, here a triangle.`,
    `反过来看：电容器上的电荷是流到它上面的电流的积分，电压随之而定：
$$V = \\frac{q}{C} = \\frac{1}{C}\\int_0^{T} I\\,dt$$
若电流从零开始均匀增大，$I = kt$，电荷就是三角形的面积 $q = \\frac{1}{2}kT^{2}$，$V = \\frac{kT^{2}}{2C}$。

> **注意。** 之前的电流较小，所以电荷不是最后的电流乘以时间，而是 $I$–$t$ 图线下的面积，这里是一个三角形。`,
  ),
  cases: chargingCases,
  make(c) {
    const q = 0.5 * c.k * c.T ** 2;
    const V = (q * 1000) / c.C;
    return {
      prompt: t(
        `An uncharged $${c.C}\\ \\mu\\mathrm{F}$ capacitor is charged by a current that grows steadily from zero, $I = kt$ with $k = ${c.k}\\ \\mathrm{mA/s}$. What is the voltage across it after $${c.T}\\ \\mathrm{s}$?`,
        `不带电的 $${c.C}\\ \\mu\\mathrm{F}$ 电容器由从零开始均匀增大的电流充电，$I = kt$，$k = ${c.k}\\ \\mathrm{mA/s}$。$${c.T}\\ \\mathrm{s}$ 后它两端的电压是多少？`,
      ),
      answer: fq(V),
      unit: "V",
      mistakes: [
        {
          value: fq(2 * V),
          why: t(
            "The current grew from zero: the charge is the area of a triangle, $\\frac{1}{2}kT^2$.",
            "电流从零开始增大：电荷是三角形的面积 $\\frac{1}{2}kT^2$。",
          ),
        },
        {
          value: fq((c.k * c.T * 1000) / c.C),
          why: t(
            "That divides a current by the capacitance; first find the charge, $\\int I\\,dt$.",
            "这是用电流除以电容；要先求电荷 $\\int I\\,dt$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$q = \\int_0^{T} kt\\,dt = \\frac{1}{2}kT^{2} = \\frac{1}{2} \\times ${c.k} \\times ${c.T}^{2} = ${sh(q)}\\ \\mathrm{mC}$.\n\n$V = \\frac{q}{C} = \\frac{${sh(q)} \\times 10^{-3}}{${sci(c.C, -6)}} \\approx ${qty(fq(V), "V")}$.`,
          `$q = \\int_0^{T} kt\\,dt = \\frac{1}{2}kT^{2} = \\frac{1}{2} \\times ${c.k} \\times ${c.T}^{2} = ${sh(q)}\\ \\mathrm{mC}$。\n\n$V = \\frac{q}{C} = \\frac{${sh(q)} \\times 10^{-3}}{${sci(c.C, -6)}} \\approx ${qty(fq(V), "V")}$。`,
        ),
        t(
          `The voltage $\\frac{kt^{2}}{2C}$ has the slope $\\frac{kt}{C}$, and at $t = T$, $C\\frac{dV}{dt} = kT = ${sh(c.k * c.T)}\\ \\mathrm{mA}$, the current flowing then. ✓`,
          `电压 $\\frac{kt^{2}}{2C}$ 的斜率为 $\\frac{kt}{C}$；在 $t = T$ 时 $C\\frac{dV}{dt} = kT = ${sh(c.k * c.T)}\\ \\mathrm{mA}$，正是那时的电流。✓`,
        ),
      ),
    };
  },
});

/** PowerCase is a capacitor C µF whose voltage is V = a t², with a in V/s², at t0 seconds. */
interface PowerCase {
  readonly C: number;
  readonly a: number;
  readonly t0: number;
}

const powerCases: readonly PowerCase[] = [
  { C: 100, a: 5, t0: 2 },
  { C: 50, a: 10, t0: 3 },
  { C: 20, a: 20, t0: 1.5 },
  { C: 200, a: 2, t0: 4 },
  { C: 10, a: 50, t0: 1 },
  { C: 470, a: 1, t0: 5 },
  { C: 1000, a: 0.5, t0: 6 },
  { C: 220, a: 3, t0: 2.5 },
  { C: 33, a: 8, t0: 3 },
  { C: 68, a: 4, t0: 4 },
  { C: 150, a: 6, t0: 2 },
  { C: 5, a: 100, t0: 0.5 },
];

const powerIntoCapacitor = quantityKP({
  id: "power-into-a-capacitor",
  title: t("The power delivered to a capacitor", "输入电容器的功率"),
  explanation: t(
    `Energy flows into a capacitor at the rate $P = VI$. With $I = C\\frac{dV}{dt}$,
$$P = CV\\frac{dV}{dt} = \\frac{d}{dt}\\left(\\frac{1}{2}CV^{2}\\right),$$
the rate of change of the stored energy, as it must be. For $V = at^{2}$, the stored energy is $\\frac{1}{2}Ca^{2}t^{4}$ and the power at time $t$ is $2Ca^{2}t^{3}$.

> **Watch out.** The power at an instant is $VI$ at that instant, not the energy stored so far divided by the time, which is only the average power since $t = 0$.`,
    `能量以 $P = VI$ 的功率流入电容器。由 $I = C\\frac{dV}{dt}$，
$$P = CV\\frac{dV}{dt} = \\frac{d}{dt}\\left(\\frac{1}{2}CV^{2}\\right)$$
正是储能的变化率，理应如此。对 $V = at^{2}$，储能为 $\\frac{1}{2}Ca^{2}t^{4}$，$t$ 时刻的功率为 $2Ca^{2}t^{3}$。

> **注意。** 某一瞬间的功率是该瞬间的 $VI$，而不是到此时储存的能量除以时间；后者只是从 $t = 0$ 起的平均功率。`,
  ),
  cases: powerCases,
  make(c) {
    const C = c.C * 1e-6;
    const V = c.a * c.t0 ** 2;
    const I = C * 2 * c.a * c.t0;
    const P = V * I * 1000;
    const U = 0.5 * C * V * V * 1000;
    return {
      prompt: t(
        `The voltage across a $${c.C}\\ \\mu\\mathrm{F}$ capacitor is made to rise as $V = at^{2}$, with $a = ${c.a}\\ \\mathrm{V/s^2}$. At what rate is energy being stored in it at $t = ${c.t0}\\ \\mathrm{s}$?`,
        `使 $${c.C}\\ \\mu\\mathrm{F}$ 电容器两端的电压按 $V = at^{2}$ 升高，$a = ${c.a}\\ \\mathrm{V/s^2}$。$t = ${c.t0}\\ \\mathrm{s}$ 时它储存能量的功率是多少？`,
      ),
      answer: fq(P),
      unit: "mW",
      mistakes: [
        {
          value: fq(U / c.t0),
          why: t(
            "That is the average power since $t = 0$; the power now is $VI$ now.",
            "这是从 $t = 0$ 起的平均功率；此刻的功率是此刻的 $VI$。",
          ),
        },
        {
          value: fq(P / 2),
          why: t(
            "$\\frac{d}{dt}\\left(\\frac{1}{2}CV^2\\right) = CV\\frac{dV}{dt}$: the $\\frac{1}{2}$ cancels against the 2 of the derivative.",
            "$\\frac{d}{dt}\\left(\\frac{1}{2}CV^2\\right) = CV\\frac{dV}{dt}$：$\\frac{1}{2}$ 与求导得到的 2 相消。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `At $t = ${c.t0}\\ \\mathrm{s}$: $V = at^{2} = ${sh(V)}\\ \\mathrm{V}$ and $I = C\\frac{dV}{dt} = C \\cdot 2at = ${sh(I * 1000)}\\ \\mathrm{mA}$.\n\n$P = VI = ${sh(V)} \\times ${sh(I * 1000)} \\times 10^{-3} \\approx ${qty(fq(P), "mW")}$.`,
          `$t = ${c.t0}\\ \\mathrm{s}$ 时，$V = at^{2} = ${sh(V)}\\ \\mathrm{V}$，$I = C\\frac{dV}{dt} = C \\cdot 2at = ${sh(I * 1000)}\\ \\mathrm{mA}$。\n\n$P = VI = ${sh(V)} \\times ${sh(I * 1000)} \\times 10^{-3} \\approx ${qty(fq(P), "mW")}$。`,
        ),
        t(
          `The stored energy is $\\frac{1}{2}Ca^{2}t^{4}$, whose derivative $2Ca^{2}t^{3} = 2 \\times ${sci(c.C, -6)} \\times ${c.a}^{2} \\times ${c.t0}^{3} \\approx ${sh(P)}\\ \\mathrm{mW}$ is the same. ✓`,
          `储能为 $\\frac{1}{2}Ca^{2}t^{4}$，其导数 $2Ca^{2}t^{3} = 2 \\times ${sci(c.C, -6)} \\times ${c.a}^{2} \\times ${c.t0}^{3} \\approx ${sh(P)}\\ \\mathrm{mW}$，结果相同。✓`,
        ),
      ),
    };
  },
});

/** capacitorsWithChangingVoltage is the topic of I = C dV/dt: currents, voltages and power of a capacitor whose voltage changes. */
export const capacitorsWithChangingVoltage: TopicDef = {
  id: "capacitors-with-changing-voltage",
  title: t("Capacitors with a Changing Voltage", "电压变化的电容器"),
  summary: t(
    "Use I = C dV/dt to find the current onto a capacitor from its voltage, its voltage from the current, and the power stored.",
    "利用 I = C dV/dt，由电压求流向电容器的电流，由电流求电压，并求储能的功率。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["capacitors", "electric-current"],
  encompasses: [],
  intro: t(
    `A capacitor takes current only while its voltage changes. That one fact, $I = C\\frac{dV}{dt}$, explains why a capacitor blocks a steady current but passes a changing one, and it is the key to every circuit with capacitors in it. Here we use it directly, differentiating and integrating, before meeting it inside RC circuits.`,
    `电容器只在电压变化时才有电流。这一个事实 $I = C\\frac{dV}{dt}$ 解释了电容器为什么阻断恒定电流而让变化的电流通过，它也是分析一切含电容器电路的关键。本课在学习 RC 电路之前，先通过求导和积分直接运用它。`,
  ),
  knowledgePoints: [currentFromVoltage, voltageFromCurrent, powerIntoCapacitor],
};

// Potentials around a circuit

/** ChargerCase is a supply of emf E1 and internal resistance r1 charging a battery of emf E2 and internal resistance r2 through R, in volts and ohms. */
interface ChargerCase {
  readonly E1: number;
  readonly r1: number;
  readonly E2: number;
  readonly r2: number;
  readonly R: number;
}

const chargerCases: readonly ChargerCase[] = [
  { E1: 15, r1: 0.5, E2: 12, r2: 0.5, R: 2 },
  { E1: 9, r1: 1, E2: 6, r2: 0.5, R: 1.5 },
  { E1: 20, r1: 1, E2: 12, r2: 1, R: 2 },
  { E1: 14, r1: 0.4, E2: 12, r2: 0.6, R: 1 },
  { E1: 24, r1: 2, E2: 18, r2: 1, R: 3 },
  { E1: 12, r1: 0.2, E2: 9, r2: 0.8, R: 2 },
  { E1: 6, r1: 0.5, E2: 3, r2: 0.25, R: 0.75 },
  { E1: 18, r1: 1.5, E2: 12, r2: 0.5, R: 4 },
  { E1: 10, r1: 0.3, E2: 7.5, r2: 0.2, R: 0.5 },
  { E1: 30, r1: 2, E2: 24, r2: 1, R: 1 },
  { E1: 16, r1: 1, E2: 12, r2: 2, R: 5 },
  { E1: 8, r1: 0.6, E2: 4.5, r2: 0.4, R: 1.5 },
];

const chargerPrompt = (c: ChargerCase, en: string, zh: string) =>
  t(
    `A supply of emf $${c.E1}\\ \\mathrm{V}$ and internal resistance $${c.r1}\\ \\Omega$ charges a battery of emf $${c.E2}\\ \\mathrm{V}$ and internal resistance $${c.r2}\\ \\Omega$, through a $${c.R}\\ \\Omega$ resistor. The positive terminals are joined through the resistor, so current is forced into the battery's positive terminal. ${en}`,
    `电动势为 $${c.E1}\\ \\mathrm{V}$、内阻为 $${c.r1}\\ \\Omega$ 的电源通过 $${c.R}\\ \\Omega$ 的电阻给电动势为 $${c.E2}\\ \\mathrm{V}$、内阻为 $${c.r2}\\ \\Omega$ 的电池充电。两者的正极经电阻相连，电流被迫从电池的正极流入。${zh}`,
  );

const chargerCurrent = (c: ChargerCase) => (c.E1 - c.E2) / (c.R + c.r1 + c.r2);

const chargingTerminal = quantityKP({
  id: "terminal-voltage-of-a-battery-being-charged",
  title: t("The terminal voltage of a battery being charged", "充电时电池的端电压"),
  explanation: t(
    `Walk round a loop adding up the changes of potential and the total is zero. Crossing a source from $-$ to $+$ the potential rises by its emf; crossing a resistance in the direction of the current it falls by $IR$. When a stronger supply charges a battery, the two emfs oppose each other and
$$I = \\frac{\\mathcal{E}_1 - \\mathcal{E}_2}{R + r_1 + r_2}.$$
The current runs **backwards** through the battery being charged, into its positive terminal, so its internal resistance adds to its emf: its terminal voltage is $\\mathcal{E}_2 + Ir_2$, above its emf.

> **Watch out.** $V = \\mathcal{E} - Ir$ holds only while a source drives current out of its positive terminal. Charging reverses the current and the sign: $V = \\mathcal{E} + Ir$.`,
    `沿回路走一圈，把电势的变化相加，总和为零。从负极到正极穿过电源，电势升高电动势那么多；顺着电流方向穿过电阻，电势降低 $IR$。电动势较大的电源给电池充电时，两个电动势方向相反，
$$I = \\frac{\\mathcal{E}_1 - \\mathcal{E}_2}{R + r_1 + r_2}$$
电流**反向**流过被充电的电池，从它的正极流入，所以内阻上的电压与电动势相加：它的端电压为 $\\mathcal{E}_2 + Ir_2$，高于电动势。

> **注意。** $V = \\mathcal{E} - Ir$ 只在电源从正极向外输出电流时成立。充电时电流反向，符号也随之改变：$V = \\mathcal{E} + Ir$。`,
  ),
  cases: chargerCases,
  make(c) {
    const I = chargerCurrent(c);
    const V = c.E2 + I * c.r2;
    return {
      prompt: chargerPrompt(c, "What is the voltage across the battery's terminals?", "电池两端的电压是多少？"),
      answer: fq(V),
      unit: "V",
      mistakes: [
        {
          value: fq(c.E2 - I * c.r2),
          why: t(
            "While charging, the current enters the positive terminal, so $V = \\mathcal{E} + Ir$.",
            "充电时电流从正极流入，所以 $V = \\mathcal{E} + Ir$。",
          ),
        },
        {
          value: c.E2,
          why: t(
            "A current flows through the internal resistance, so the terminal voltage differs from the emf.",
            "内阻中有电流，端电压不等于电动势。",
          ),
        },
        {
          value: fq(c.E1 - I * c.r1),
          why: t("That is the supply's terminal voltage; the resistor takes some of it.", "这是电源的端电压，电阻上还要分去一部分。"),
        },
      ],
      solution: withCheck(
        t(
          `Round the loop, $I = \\frac{\\mathcal{E}_1 - \\mathcal{E}_2}{R + r_1 + r_2} = \\frac{${c.E1} - ${c.E2}}{${sh(c.R + c.r1 + c.r2)}} = ${sh(I)}\\ \\mathrm{A}$.\n\nThe current enters the battery's positive terminal, so $V_2 = \\mathcal{E}_2 + Ir_2 = ${c.E2} + ${sh(I)} \\times ${c.r2} \\approx ${qty(fq(V), "V")}$.`,
          `沿回路，$I = \\frac{\\mathcal{E}_1 - \\mathcal{E}_2}{R + r_1 + r_2} = \\frac{${c.E1} - ${c.E2}}{${sh(c.R + c.r1 + c.r2)}} = ${sh(I)}\\ \\mathrm{A}$。\n\n电流从电池正极流入，所以 $V_2 = \\mathcal{E}_2 + Ir_2 = ${c.E2} + ${sh(I)} \\times ${c.r2} \\approx ${qty(fq(V), "V")}$。`,
        ),
        t(
          `The supply's terminals are at $\\mathcal{E}_1 - Ir_1 = ${sh(c.E1 - I * c.r1)}\\ \\mathrm{V}$, and the resistor takes $IR = ${sh(I * c.R)}\\ \\mathrm{V}$, leaving $${sh(c.E1 - I * c.r1 - I * c.R)}\\ \\mathrm{V}$ for the battery, the same. ✓`,
          `电源的端电压为 $\\mathcal{E}_1 - Ir_1 = ${sh(c.E1 - I * c.r1)}\\ \\mathrm{V}$，电阻上 $IR = ${sh(I * c.R)}\\ \\mathrm{V}$，剩给电池的是 $${sh(c.E1 - I * c.r1 - I * c.R)}\\ \\mathrm{V}$，结果相同。✓`,
        ),
      ),
    };
  },
});

const chargingPower = quantityKP({
  id: "power-stored-in-a-battery-being-charged",
  title: t("The power stored in a battery being charged", "充电时电池储存能量的功率"),
  explanation: t(
    `Power into any part of a circuit is $VI$. For a battery being charged, the power in, $V_2I = (\\mathcal{E}_2 + Ir_2)I$, splits into two parts:
$$V_2I = \\mathcal{E}_2I + I^{2}r_2.$$
$\\mathcal{E}_2I$ is stored as chemical energy, and $I^{2}r_2$ heats the battery. Of the supply's $\\mathcal{E}_1I$, the rest is heat in the resistor and in the supply itself.

> **Watch out.** Not all the power delivered to the battery is stored: the part $I^{2}r_2$ only warms it. Only $\\mathcal{E}_2I$ is stored.`,
    `输入电路任何部分的功率都是 $VI$。对被充电的电池，输入功率 $V_2I = (\\mathcal{E}_2 + Ir_2)I$ 分成两部分：
$$V_2I = \\mathcal{E}_2I + I^{2}r_2$$
$\\mathcal{E}_2I$ 储存为化学能，$I^{2}r_2$ 使电池发热。电源的 $\\mathcal{E}_1I$ 中其余的部分变成电阻和电源本身的热。

> **注意。** 输入电池的功率并不全部储存起来：$I^{2}r_2$ 那部分只使它变热。储存的只有 $\\mathcal{E}_2I$。`,
  ),
  cases: chargerCases,
  make(c) {
    const I = chargerCurrent(c);
    const P = c.E2 * I;
    return {
      prompt: chargerPrompt(c, "At what rate is energy being stored in the battery?", "电池储存能量的功率是多少？"),
      answer: fq(P),
      unit: "W",
      mistakes: [
        {
          value: fq((c.E2 + I * c.r2) * I),
          why: t(
            "That is all the power into the battery; the part $I^2r_2$ only heats it.",
            "这是输入电池的全部功率，其中 $I^2r_2$ 只使它发热。",
          ),
        },
        {
          value: fq(I * I * c.r2),
          why: t(
            "That is the heat in the battery's internal resistance, not the energy stored.",
            "这是电池内阻中的发热功率，不是储存的能量。",
          ),
        },
        {
          value: fq(c.E1 * I),
          why: t(
            "That is the power of the supply's emf, much of which becomes heat on the way.",
            "这是电源电动势的功率，其中很多在途中变成了热。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$I = \\frac{${c.E1} - ${c.E2}}{${sh(c.R + c.r1 + c.r2)}} = ${sh(I)}\\ \\mathrm{A}$.\n\nThe energy stored per second is $\\mathcal{E}_2I = ${c.E2} \\times ${sh(I)} \\approx ${qty(fq(P), "W")}$.`,
          `$I = \\frac{${c.E1} - ${c.E2}}{${sh(c.R + c.r1 + c.r2)}} = ${sh(I)}\\ \\mathrm{A}$。\n\n每秒储存的能量为 $\\mathcal{E}_2I = ${c.E2} \\times ${sh(I)} \\approx ${qty(fq(P), "W")}$。`,
        ),
        t(
          `The supply gives $\\mathcal{E}_1I = ${sh(c.E1 * I)}\\ \\mathrm{W}$; the heat is $I^{2}(R + r_1 + r_2) = ${sh(I * I * (c.R + c.r1 + c.r2))}\\ \\mathrm{W}$, and $${sh(c.E1 * I)} - ${sh(I * I * (c.R + c.r1 + c.r2))} = ${sh(c.E1 * I - I * I * (c.R + c.r1 + c.r2))}\\ \\mathrm{W}$ is left to store. ✓`,
          `电源提供 $\\mathcal{E}_1I = ${sh(c.E1 * I)}\\ \\mathrm{W}$；发热 $I^{2}(R + r_1 + r_2) = ${sh(I * I * (c.R + c.r1 + c.r2))}\\ \\mathrm{W}$，剩下 $${sh(c.E1 * I)} - ${sh(I * I * (c.R + c.r1 + c.r2))} = ${sh(c.E1 * I - I * I * (c.R + c.r1 + c.r2))}\\ \\mathrm{W}$ 储存起来。✓`,
        ),
      ),
    };
  },
});

/** GroundCase is a cell of emf E and internal resistance r driving R1 then R2, in volts and ohms, the point between them earthed; at is the point asked. */
interface GroundCase {
  readonly E: number;
  readonly r: number;
  readonly R1: number;
  readonly R2: number;
  readonly at: "A" | "B";
}

const groundCases: readonly GroundCase[] = [
  { E: 12, r: 1, R1: 3, R2: 2, at: "A" },
  { E: 9, r: 0.5, R1: 2, R2: 2, at: "B" },
  { E: 6, r: 1, R1: 1, R2: 4, at: "A" },
  { E: 24, r: 2, R1: 6, R2: 4, at: "B" },
  { E: 15, r: 0.5, R1: 5, R2: 4.5, at: "A" },
  { E: 10, r: 1, R1: 2, R2: 7, at: "B" },
  { E: 18, r: 1.5, R1: 4, R2: 6.5, at: "A" },
  { E: 3, r: 0.2, R1: 0.8, R2: 2, at: "B" },
  { E: 20, r: 2, R1: 10, R2: 8, at: "A" },
  { E: 8, r: 0.4, R1: 1.6, R2: 2, at: "B" },
  { E: 30, r: 1, R1: 5, R2: 9, at: "A" },
  { E: 4.5, r: 0.5, R1: 1, R2: 1.5, at: "B" },
];

/** groundedCircuitFigure draws a cell with R₁ along the top and R₂ along the bottom, the right side earthed at P. */
const groundedCircuitFigure = fig(
  circuit({
    parts: [
      { kind: "cell", from: [0, 2], to: [0, 0], label: "E, r" },
      { kind: "resistor", from: [0, 0], to: [3, 0], label: "R₁" },
      { kind: "wire", from: [3, 0], to: [3, 2] },
      { kind: "resistor", from: [3, 2], to: [0, 2], label: "R₂", below: true },
    ],
    dots: [[3, 1]],
    marks: [
      { at: [0, 0], label: "A" },
      { at: [0, 2], label: "B", below: true },
    ],
  }).replace(
    "</svg>",
    `<path d="M216 96 H232"/>${earth(232, 96).replace("<path", '<path class="accent"')}<text x="206" y="100" stroke="none" fill="currentColor" text-anchor="end">P</text></svg>`,
  ),
  "A single loop: a cell E, r on the left with its positive terminal at the top, at point A; resistor R₁ along the top; a plain wire down the right side, earthed at its middle, P; and resistor R₂ along the bottom back to point B at the cell's negative terminal.",
  "单回路：左边是电池 E、r，正极在上，接点 A；上边是电阻 R₁；右边是导线，中点 P 接地；下边是电阻 R₂，回到电池负极处的点 B。",
);

const groundedPotential = quantityKP({
  id: "potential-at-a-point-of-an-earthed-circuit",
  title: t("Potentials in a circuit with an earthed point", "有接地点的电路中的电势"),
  explanation: t(
    `Only differences of potential are fixed by a circuit; to give each point a potential, choose one point as zero. Joining a point to the earth does exactly that: the earthed point is at $0$, and no current flows into the earth through a single connection, so the currents are unchanged.

Then start from the earthed point and walk to the point wanted, adding the changes: **against** the current through a resistor, the potential **rises** by $IR$; **with** the current, it falls by $IR$. Points on the high side of the earthed point are positive, those on the low side negative.

> **Watch out.** Earthing a point does not change the current. A point can have a **negative** potential: there is nothing wrong with that, it is only below the chosen zero.`,
    `电路只确定电势差；要给每一点一个电势，必须选一点为零。把一点接地正是如此：接地点电势为 $0$，而只有一处接地时没有电流流入大地，所以各处电流不变。

然后从接地点出发走到所求的点，把电势变化相加：**逆着**电流穿过电阻，电势**升高** $IR$；**顺着**电流，电势降低 $IR$。高于接地点一侧的点电势为正，低于的一侧为负。

> **注意。** 把一点接地不会改变电流。一点的电势可以是**负的**：这没有问题，只是说明它低于所选的零点。`,
  ),
  cases: groundCases,
  figure: () => groundedCircuitFigure,
  make(c) {
    const I = c.E / (c.R1 + c.R2 + c.r);
    const V = c.at === "A" ? I * c.R1 : -I * c.R2;
    const mistakes =
      c.at === "A"
        ? [
            {
              value: fq(-I * c.R1),
              why: t(
                "Going from P to A is against the current through $R_1$, so the potential rises.",
                "从 P 到 A 是逆着电流穿过 $R_1$，电势升高。",
              ),
            },
            {
              value: c.E,
              why: t("A is only $IR_1$ above the earthed point P, not a whole emf.", "A 只比接地点 P 高 $IR_1$，而不是整个电动势。"),
            },
            {
              value: fq(I * (c.R1 + c.R2)),
              why: t(
                "That is the terminal voltage, A relative to B, but B is not the earthed point.",
                "这是端电压，即 A 相对 B 的电势差，但接地的不是 B。",
              ),
            },
          ]
        : [
            {
              value: fq(I * c.R2),
              why: t(
                "Going from P to B is with the current through $R_2$, so the potential falls.",
                "从 P 到 B 是顺着电流穿过 $R_2$，电势降低。",
              ),
            },
            { value: fq(-I * c.R1), why: t("Between P and B lies $R_2$, not $R_1$.", "P 与 B 之间是 $R_2$，不是 $R_1$。") },
            {
              value: -c.E,
              why: t("B is only $IR_2$ below the earthed point P, not a whole emf.", "B 只比接地点 P 低 $IR_2$，而不是整个电动势。"),
            },
          ];
    return {
      prompt: t(
        `In the circuit shown, the cell has emf $${c.E}\\ \\mathrm{V}$ and internal resistance $${c.r}\\ \\Omega$, $R_1 = ${c.R1}\\ \\Omega$ and $R_2 = ${c.R2}\\ \\Omega$. Point P is earthed. What is the potential of point ${c.at}?`,
        `如图所示的电路中，电池电动势为 $${c.E}\\ \\mathrm{V}$，内阻为 $${c.r}\\ \\Omega$，$R_1 = ${c.R1}\\ \\Omega$，$R_2 = ${c.R2}\\ \\Omega$。P 点接地。${c.at} 点的电势是多少？`,
      ),
      answer: fq(V),
      unit: "V",
      mistakes,
      solution: withCheck(
        t(
          `$I = \\frac{\\mathcal{E}}{R_1 + R_2 + r} = \\frac{${c.E}}{${sh(c.R1 + c.R2 + c.r)}} = ${sh(I)}\\ \\mathrm{A}$, clockwise: out of the positive terminal at A, through $R_1$ to P, then through $R_2$ to B.\n\n${
            c.at === "A"
              ? `From P to A is against the current through $R_1$, so $V_A = 0 + IR_1 = ${sh(I)} \\times ${c.R1} \\approx ${qty(fq(V), "V")}$.`
              : `From P to B is with the current through $R_2$, so $V_B = 0 - IR_2 = -${sh(I)} \\times ${c.R2} \\approx ${qty(fq(V), "V")}$.`
          }`,
          `$I = \\frac{\\mathcal{E}}{R_1 + R_2 + r} = \\frac{${c.E}}{${sh(c.R1 + c.R2 + c.r)}} = ${sh(I)}\\ \\mathrm{A}$，沿顺时针方向：从 A 处的正极流出，经 $R_1$ 到 P，再经 $R_2$ 到 B。\n\n${
            c.at === "A"
              ? `从 P 到 A 是逆着电流穿过 $R_1$，所以 $V_A = 0 + IR_1 = ${sh(I)} \\times ${c.R1} \\approx ${qty(fq(V), "V")}$。`
              : `从 P 到 B 是顺着电流穿过 $R_2$，所以 $V_B = 0 - IR_2 = -${sh(I)} \\times ${c.R2} \\approx ${qty(fq(V), "V")}$。`
          }`,
        ),
        t(
          `$V_A = ${sh(I * c.R1)}\\ \\mathrm{V}$ and $V_B = ${sh(-I * c.R2)}\\ \\mathrm{V}$ differ by $${sh(I * (c.R1 + c.R2))}\\ \\mathrm{V}$, which is the terminal voltage $\\mathcal{E} - Ir$. ✓`,
          `$V_A = ${sh(I * c.R1)}\\ \\mathrm{V}$ 与 $V_B = ${sh(-I * c.R2)}\\ \\mathrm{V}$ 相差 $${sh(I * (c.R1 + c.R2))}\\ \\mathrm{V}$，正是端电压 $\\mathcal{E} - Ir$。✓`,
        ),
      ),
    };
  },
});

/** potentialsAroundACircuit is the topic of walking round a circuit: batteries being charged, the power they store, and potentials with an earthed point. */
export const potentialsAroundACircuit: TopicDef = {
  id: "potentials-around-a-circuit",
  title: t("Potentials Around a Circuit", "电路中各点的电势"),
  summary: t(
    "Walk round a circuit adding rises and falls of potential: the terminal voltage and stored power of a battery being charged, and the potentials of points when one is earthed.",
    "沿电路走一圈，把电势的升降相加：求被充电电池的端电压和储能功率，以及一点接地时各点的电势。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["kirchhoffs-rules"],
  encompasses: [],
  intro: t(
    `The loop rule says that the rises and falls of potential round any closed path add up to zero. Used step by step, it does more than find currents: it gives the voltage across a battery that is being charged rather than discharged, and, once one point is chosen as zero, the potential of every point in the circuit.`,
    `回路定则说：沿任何闭合路径，电势的升高和降低相加为零。一步一步地使用它，不只能求电流：还能求出正在充电而不是放电的电池两端的电压；选定一点为零后，还能求出电路中每一点的电势。`,
  ),
  knowledgePoints: [chargingTerminal, chargingPower, groundedPotential],
};

// Torque on a current loop

/** CoilCase is a coil of N turns carrying I amperes, a circle of radius a cm when b is 0, otherwise an a by b cm rectangle. */
interface CoilCase {
  readonly N: number;
  readonly I: number;
  readonly a: number;
  readonly b: number;
}

const coilCases: readonly CoilCase[] = [
  { N: 50, I: 2, a: 5, b: 0 },
  { N: 100, I: 0.5, a: 4, b: 6 },
  { N: 200, I: 0.3, a: 3, b: 0 },
  { N: 20, I: 5, a: 10, b: 15 },
  { N: 80, I: 1.5, a: 8, b: 0 },
  { N: 150, I: 0.2, a: 2, b: 5 },
  { N: 10, I: 4, a: 12, b: 0 },
  { N: 500, I: 0.1, a: 3, b: 4 },
  { N: 30, I: 2.5, a: 6, b: 0 },
  { N: 60, I: 1, a: 5, b: 8 },
  { N: 400, I: 0.05, a: 2.5, b: 0 },
  { N: 25, I: 3, a: 7, b: 10 },
];

const coilArea = (c: CoilCase) => (c.b === 0 ? Math.PI * (c.a / 100) ** 2 : (c.a / 100) * (c.b / 100));

const coilShape = (c: CoilCase) =>
  c.b === 0
    ? t(`a circular coil of radius $${c.a}\\ \\mathrm{cm}$`, `半径为 $${c.a}\\ \\mathrm{cm}$ 的圆形线圈`)
    : t(
        `a rectangular coil $${c.a}\\ \\mathrm{cm}$ by $${c.b}\\ \\mathrm{cm}$`,
        `$${c.a}\\ \\mathrm{cm} \\times ${c.b}\\ \\mathrm{cm}$ 的矩形线圈`,
      );

const magneticMoment = quantityKP({
  id: "magnetic-moment-of-a-coil",
  title: t("The magnetic moment of a coil", "线圈的磁矩"),
  explanation: t(
    `A flat loop carrying a current behaves in a field like a small magnet. Its strength is measured by its **magnetic moment**, a vector at right angles to its plane:
$$\\mu = NIA,$$
for $N$ turns of area $A$ carrying a current $I$, in $\\mathrm{A \\cdot m^2}$. Its direction follows the right-hand rule: curl the fingers along the current and the thumb points along $\\vec\\mu$. The shape of the loop does not matter, only its area.

> **Watch out.** Use the **area** enclosed by the loop, not its perimeter, and count every turn: $N$ turns carry the current round $N$ times.`,
    `通电的平面线圈在磁场中的表现像一个小磁体。它的强弱用**磁矩**表示，这是一个垂直于线圈平面的矢量：
$$\\mu = NIA$$
其中 $N$ 为匝数，$A$ 为每匝的面积，$I$ 为电流，单位为 $\\mathrm{A \\cdot m^2}$。方向由右手定则确定：四指沿电流方向弯曲，拇指指向 $\\vec\\mu$。线圈的形状无关紧要，只有面积有关。

> **注意。** 要用线圈围成的**面积**，而不是周长；每一匝都要算上：$N$ 匝线圈让电流绕 $N$ 圈。`,
  ),
  cases: coilCases,
  make(c) {
    const A = coilArea(c);
    const mu = c.N * c.I * A;
    const areaTerm = c.b === 0 ? `$A = \\pi r^{2} = \\pi \\times ${sh(c.a / 100)}^{2}` : `$A = ${sh(c.a / 100)} \\times ${sh(c.b / 100)}`;
    const perim = c.b === 0 ? (2 * Math.PI * c.a) / 100 : (2 * (c.a + c.b)) / 100;
    return {
      prompt: t(
        `${coilShape(c).en.replace(/^a/, "A")} has $${c.N}$ turns and carries a current of $${c.I}\\ \\mathrm{A}$. What is the size of its magnetic moment?`,
        `${coilShape(c)["zh-CN"]}有 $${c.N}$ 匝，通有 $${c.I}\\ \\mathrm{A}$ 的电流。它的磁矩是多大？`,
      ),
      answer: fq(mu),
      unit: "A·m^2",
      mistakes: [
        { value: fq(c.I * A), why: t("Count every turn: $\\mu = NIA$.", "每一匝都要算上：$\\mu = NIA$。") },
        {
          value: fq(c.N * c.I * perim),
          why: t("The moment uses the area enclosed, not the length of the wire round it.", "磁矩用的是围成的面积，而不是一圈导线的长度。"),
        },
      ],
      solution: withCheck(
        t(
          `${areaTerm} \\approx ${sh(A)}\\ \\mathrm{m^2}$.\n\n$\\mu = NIA = ${c.N} \\times ${c.I} \\times ${sh(A)} \\approx ${qty(fq(mu), "A·m^2")}$, at right angles to the coil.`,
          `${areaTerm} \\approx ${sh(A)}\\ \\mathrm{m^2}$。\n\n$\\mu = NIA = ${c.N} \\times ${c.I} \\times ${sh(A)} \\approx ${qty(fq(mu), "A·m^2")}$，方向垂直于线圈平面。`,
        ),
        t(
          `The total current round the coil is $NI = ${sh(c.N * c.I)}\\ \\mathrm{A}$, and $${sh(c.N * c.I)}\\ \\mathrm{A} \\times ${sh(A)}\\ \\mathrm{m^2}$ gives the same, with the units $\\mathrm{A \\cdot m^2}$. ✓`,
          `线圈中绕行的总电流为 $NI = ${sh(c.N * c.I)}\\ \\mathrm{A}$，$${sh(c.N * c.I)}\\ \\mathrm{A} \\times ${sh(A)}\\ \\mathrm{m^2}$ 给出同样的结果，单位为 $\\mathrm{A \\cdot m^2}$。✓`,
        ),
      ),
    };
  },
});

/** TorqueCase is a coil of N turns of area A cm² carrying I amperes in a field of B tesla, its plane at phi degrees to the field. */
interface TorqueCase {
  readonly N: number;
  readonly A: number;
  readonly I: number;
  readonly B: number;
  readonly phi: number;
}

const torqueCases: readonly TorqueCase[] = [
  { N: 100, A: 20, I: 0.5, B: 0.4, phi: 30 },
  { N: 50, A: 40, I: 2, B: 0.2, phi: 60 },
  { N: 200, A: 10, I: 0.1, B: 0.5, phi: 20 },
  { N: 20, A: 100, I: 3, B: 0.15, phi: 70 },
  { N: 300, A: 5, I: 0.2, B: 0.8, phi: 35 },
  { N: 80, A: 25, I: 1.5, B: 0.3, phi: 55 },
  { N: 10, A: 200, I: 5, B: 0.1, phi: 15 },
  { N: 150, A: 12, I: 0.4, B: 0.6, phi: 75 },
  { N: 40, A: 60, I: 1, B: 0.25, phi: 40 },
  { N: 250, A: 8, I: 0.3, B: 0.9, phi: 65 },
  { N: 60, A: 30, I: 2.5, B: 0.2, phi: 25 },
  { N: 120, A: 15, I: 0.8, B: 0.35, phi: 50 },
];

const coilTorque = quantityKP({
  id: "torque-on-a-coil-in-a-field",
  title: t("The torque on a coil in a field", "磁场中线圈受到的力矩"),
  explanation: t(
    `In a uniform field the forces on the sides of a loop add up to zero, but they make a torque
$$\\vec\\tau = \\vec\\mu \\times \\vec B, \\qquad \\tau = \\mu B\\sin\\theta = NIAB\\sin\\theta,$$
where $\\theta$ is the angle between the moment $\\vec\\mu$, the normal to the coil, and the field. The torque turns $\\vec\\mu$ towards $\\vec B$. It is largest when the coil's **plane** lies along the field ($\\theta = 90^\\circ$) and zero when the plane is across it.

If you are given the angle $\\varphi$ between the coil's **plane** and the field, then $\\theta = 90^\\circ - \\varphi$ and $\\tau = NIAB\\cos\\varphi$.

> **Watch out.** Check which angle you are given: the one to the coil's plane or the one to its normal. They differ by $90^\\circ$ and swap sine for cosine.`,
    `在匀强磁场中，线圈各边受力的合力为零，但会产生力矩
$$\\vec\\tau = \\vec\\mu \\times \\vec B, \\qquad \\tau = \\mu B\\sin\\theta = NIAB\\sin\\theta$$
其中 $\\theta$ 是磁矩 $\\vec\\mu$（即线圈法线）与磁场的夹角。力矩使 $\\vec\\mu$ 转向 $\\vec B$。线圈**平面**与磁场平行（$\\theta = 90^\\circ$）时力矩最大，平面与磁场垂直时为零。

若给出的是线圈**平面**与磁场的夹角 $\\varphi$，则 $\\theta = 90^\\circ - \\varphi$，$\\tau = NIAB\\cos\\varphi$。

> **注意。** 看清给出的是哪个角：与线圈平面的夹角还是与法线的夹角。二者相差 $90^\\circ$，正弦和余弦也随之互换。`,
  ),
  cases: torqueCases,
  make(c) {
    const NIAB = c.N * c.I * c.A * 1e-4 * c.B;
    const tau = NIAB * Math.cos(deg(c.phi));
    return {
      prompt: t(
        `A flat coil of $${c.N}$ turns, each of area $${c.A}\\ \\mathrm{cm^2}$, carries $${c.I}\\ \\mathrm{A}$ in a uniform field of $${c.B}\\ \\mathrm{T}$. The plane of the coil makes an angle of $${c.phi}^\\circ$ with the field. What torque does the field exert on the coil?`,
        `$${c.N}$ 匝的平面线圈，每匝面积为 $${c.A}\\ \\mathrm{cm^2}$，通有 $${c.I}\\ \\mathrm{A}$ 的电流，处在 $${c.B}\\ \\mathrm{T}$ 的匀强磁场中。线圈平面与磁场成 $${c.phi}^\\circ$ 角。磁场对线圈的力矩是多大？`,
      ),
      answer: fq(tau),
      unit: "N·m",
      mistakes: [
        {
          value: fq(NIAB * Math.sin(deg(c.phi))),
          why: t(
            "The angle given is to the coil's plane, so the angle between $\\vec\\mu$ and $\\vec B$ is $90^\\circ - \\varphi$: use the cosine.",
            "给出的是与线圈平面的夹角，$\\vec\\mu$ 与 $\\vec B$ 的夹角是 $90^\\circ - \\varphi$：要用余弦。",
          ),
        },
        {
          value: fq(NIAB),
          why: t(
            "The torque is largest only when the plane lies along the field; here it is at an angle.",
            "只有线圈平面与磁场平行时力矩才最大；这里有夹角。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `The normal makes $\\theta = 90^\\circ - ${c.phi}^\\circ = ${90 - c.phi}^\\circ$ with the field, so $\\tau = NIAB\\sin\\theta = NIAB\\cos\\varphi$.\n\n$\\tau = ${c.N} \\times ${c.I} \\times ${sci(c.A, -4)} \\times ${c.B} \\times \\cos ${c.phi}^\\circ \\approx ${qty(fq(tau), "N·m")}$.`,
          `法线与磁场的夹角 $\\theta = 90^\\circ - ${c.phi}^\\circ = ${90 - c.phi}^\\circ$，所以 $\\tau = NIAB\\sin\\theta = NIAB\\cos\\varphi$。\n\n$\\tau = ${c.N} \\times ${c.I} \\times ${sci(c.A, -4)} \\times ${c.B} \\times \\cos ${c.phi}^\\circ \\approx ${qty(fq(tau), "N·m")}$。`,
        ),
        t(
          `The largest torque, with the plane along the field, is $NIAB = ${sh(NIAB)}\\ \\mathrm{N \\cdot m}$. Turned $${c.phi}^\\circ$ away from that, the torque must be smaller, and it is, by the factor $\\cos ${c.phi}^\\circ = ${sh(Math.cos(deg(c.phi)))}$. ✓`,
          `线圈平面与磁场平行时力矩最大，为 $NIAB = ${sh(NIAB)}\\ \\mathrm{N \\cdot m}$。从那里转过 $${c.phi}^\\circ$，力矩应当变小，确实如此，乘了 $\\cos ${c.phi}^\\circ = ${sh(Math.cos(deg(c.phi)))}$。✓`,
        ),
      ),
    };
  },
});

/** TurnCase is a coil of moment mu A·m² in a field of B tesla, turned from th1 to th2 degrees between its moment and the field. */
interface TurnCase {
  readonly mu: number;
  readonly B: number;
  readonly th1: number;
  readonly th2: number;
}

const turnCases: readonly TurnCase[] = [
  { mu: 0.2, B: 0.5, th1: 0, th2: 90 },
  { mu: 0.05, B: 0.8, th1: 0, th2: 180 },
  { mu: 0.4, B: 0.3, th1: 30, th2: 90 },
  { mu: 0.1, B: 1.2, th1: 60, th2: 180 },
  { mu: 0.25, B: 0.4, th1: 0, th2: 60 },
  { mu: 0.6, B: 0.2, th1: 90, th2: 180 },
  { mu: 0.08, B: 1.5, th1: 45, th2: 135 },
  { mu: 0.3, B: 0.6, th1: 0, th2: 120 },
  { mu: 0.15, B: 0.9, th1: 30, th2: 150 },
  { mu: 0.5, B: 0.25, th1: 20, th2: 90 },
  { mu: 0.12, B: 0.7, th1: 0, th2: 30 },
  { mu: 0.35, B: 0.45, th1: 60, th2: 120 },
];

const turnWork = quantityKP({
  id: "work-to-turn-a-coil-in-a-field",
  title: t("The work to turn a coil in a field", "在磁场中转动线圈所做的功"),
  explanation: t(
    `Turning a coil against the torque of the field takes work, which is stored as potential energy. With $\\theta$ the angle between $\\vec\\mu$ and $\\vec B$, the torque is $\\mu B\\sin\\theta$, and the work to turn it from $\\theta_1$ to $\\theta_2$ is
$$W = \\int_{\\theta_1}^{\\theta_2}\\mu B\\sin\\theta\\,d\\theta = \\mu B(\\cos\\theta_1 - \\cos\\theta_2).$$
So the potential energy is $U = -\\vec\\mu \\cdot \\vec B = -\\mu B\\cos\\theta$: lowest, $-\\mu B$, with $\\vec\\mu$ along the field, and highest, $+\\mu B$, pointing against it.

> **Watch out.** The torque changes as the coil turns, so the work is not the torque times the angle: integrate, or use the difference of $-\\mu B\\cos\\theta$.`,
    `逆着磁场的力矩转动线圈需要做功，这些功储存为势能。设 $\\theta$ 为 $\\vec\\mu$ 与 $\\vec B$ 的夹角，力矩为 $\\mu B\\sin\\theta$，从 $\\theta_1$ 转到 $\\theta_2$ 所做的功为
$$W = \\int_{\\theta_1}^{\\theta_2}\\mu B\\sin\\theta\\,d\\theta = \\mu B(\\cos\\theta_1 - \\cos\\theta_2)$$
所以势能为 $U = -\\vec\\mu \\cdot \\vec B = -\\mu B\\cos\\theta$：$\\vec\\mu$ 沿磁场方向时最低，为 $-\\mu B$；与磁场反向时最高，为 $+\\mu B$。

> **注意。** 线圈转动时力矩在变化，所以功不等于力矩乘以角度：要积分，或者用 $-\\mu B\\cos\\theta$ 之差。`,
  ),
  cases: turnCases,
  make(c) {
    const muB = c.mu * c.B;
    const W = muB * (Math.cos(deg(c.th1)) - Math.cos(deg(c.th2))) * 1000;
    const dth = deg(c.th2 - c.th1);
    return {
      prompt: t(
        `A coil with a magnetic moment of $${c.mu}\\ \\mathrm{A \\cdot m^2}$ sits in a uniform field of $${c.B}\\ \\mathrm{T}$. It is turned slowly so that the angle between its moment and the field goes from $${c.th1}^\\circ$ to $${c.th2}^\\circ$. How much work must be done?`,
        `磁矩为 $${c.mu}\\ \\mathrm{A \\cdot m^2}$ 的线圈处在 $${c.B}\\ \\mathrm{T}$ 的匀强磁场中。把它缓慢转动，使磁矩与磁场的夹角从 $${c.th1}^\\circ$ 变为 $${c.th2}^\\circ$。需要做多少功？`,
      ),
      answer: fq(W),
      unit: "mJ",
      mistakes: [
        {
          value: fq(muB * (Math.sin(deg(c.th2)) - Math.sin(deg(c.th1))) * 1000),
          why: t(
            "$U = -\\mu B\\cos\\theta$, with the cosine of the angle between $\\vec\\mu$ and $\\vec B$.",
            "$U = -\\mu B\\cos\\theta$，用的是 $\\vec\\mu$ 与 $\\vec B$ 夹角的余弦。",
          ),
        },
        {
          value: fq(muB * dth * 1000),
          why: t(
            "The torque changes as the coil turns, so the work is not $\\mu B$ times the angle.",
            "线圈转动时力矩在变化，功不等于 $\\mu B$ 乘以角度。",
          ),
        },
        {
          value: fq(muB * (1 - Math.cos(dth)) * 1000),
          why: t(
            "The energy depends on the angles to the field at the start and end, not only on the angle turned.",
            "能量取决于开始和结束时与磁场的夹角，而不只是转过的角度。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$W = U_2 - U_1 = \\mu B(\\cos\\theta_1 - \\cos\\theta_2)$, with $\\mu B = ${sh(muB)}\\ \\mathrm{J}$.\n\n$W = ${sh(muB)} \\times (\\cos ${c.th1}^\\circ - \\cos ${c.th2}^\\circ) = ${sh(muB)} \\times ${sh(Math.cos(deg(c.th1)) - Math.cos(deg(c.th2)))} \\approx ${qty(fq(W), "mJ")}$.`,
          `$W = U_2 - U_1 = \\mu B(\\cos\\theta_1 - \\cos\\theta_2)$，其中 $\\mu B = ${sh(muB)}\\ \\mathrm{J}$。\n\n$W = ${sh(muB)} \\times (\\cos ${c.th1}^\\circ - \\cos ${c.th2}^\\circ) = ${sh(muB)} \\times ${sh(Math.cos(deg(c.th1)) - Math.cos(deg(c.th2)))} \\approx ${qty(fq(W), "mJ")}$。`,
        ),
        t(
          `The work is positive, since the coil was turned away from the field, and it is no more than $2\\mu B = ${sh(2 * muB * 1000)}\\ \\mathrm{mJ}$, the work to turn it all the way from along the field to against it. ✓`,
          `功为正，因为线圈被转离了磁场方向；它也不超过 $2\\mu B = ${sh(2 * muB * 1000)}\\ \\mathrm{mJ}$，即从顺着磁场一直转到逆着磁场所需的功。✓`,
        ),
      ),
    };
  },
});

/** torqueOnACurrentLoop is the topic of the magnetic moment of a coil, the torque on it in a field and the work to turn it. */
export const torqueOnACurrentLoop: TopicDef = {
  id: "magnetic-moment-and-torque-on-a-coil",
  title: t("Magnetic Moment and Torque on a Coil", "线圈的磁矩与力矩"),
  summary: t(
    "Find a coil's magnetic moment NIA, the torque μB sin θ a field exerts on it, and the work to turn it, from U = −μ·B.",
    "求线圈的磁矩 NIA、磁场对它的力矩 μB sin θ，并由 U = −μ·B 求转动它所做的功。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["the-motor-effect"],
  encompasses: [],
  intro: t(
    `A coil carrying a current turns in a magnetic field: that is how motors and moving-coil meters work. Here we make it quantitative. The coil is described by one vector, its magnetic moment; the field turns that vector towards itself with a torque, and turning it back takes work, stored as potential energy, just as for an electric dipole in an electric field.`,
    `通电线圈在磁场中会转动，电动机和磁电式电表就是这样工作的。本课进行定量分析：线圈用一个矢量，即磁矩来描述；磁场以力矩把这个矢量转向自己的方向，把它转回去需要做功，并储存为势能，这和电偶极子在电场中完全一样。`,
  ),
  knowledgePoints: [magneticMoment, coilTorque, turnWork],
};

// Rods driven by a force or a battery

/** PulledCase is a rod of mass m kg and length L m on rails joined by R ohms in a field B tesla, pulled from rest by F newtons, asked at t seconds. */
interface PulledCase {
  readonly m: number;
  readonly L: number;
  readonly R: number;
  readonly B: number;
  readonly F: number;
  readonly t: number;
}

const pulledCases: readonly PulledCase[] = [
  { m: 0.2, L: 1, R: 2, B: 0.5, F: 0.5, t: 2 },
  { m: 0.1, L: 0.5, R: 1, B: 0.8, F: 0.4, t: 0.5 },
  { m: 0.5, L: 0.8, R: 4, B: 1, F: 1.2, t: 3 },
  { m: 0.05, L: 0.4, R: 0.5, B: 1.5, F: 0.3, t: 0.2 },
  { m: 0.3, L: 1.2, R: 3, B: 0.6, F: 0.8, t: 1.5 },
  { m: 1, L: 1, R: 1, B: 1, F: 2, t: 1 },
  { m: 0.4, L: 0.5, R: 2, B: 2, F: 1.5, t: 0.4 },
  { m: 0.25, L: 1.5, R: 5, B: 0.4, F: 0.6, t: 4 },
  { m: 0.15, L: 0.6, R: 1.5, B: 1.2, F: 0.9, t: 0.6 },
  { m: 0.8, L: 2, R: 8, B: 0.5, F: 2.5, t: 5 },
  { m: 0.6, L: 1, R: 2.5, B: 0.9, F: 1, t: 2.5 },
  { m: 0.12, L: 0.3, R: 0.4, B: 2, F: 0.5, t: 0.3 },
];

const pulledSpeed = quantityKP({
  id: "speed-of-a-pulled-rod-at-a-time",
  title: t("The speed of a pulled rod at a time", "被拉动的导体棒在某时刻的速度"),
  explanation: t(
    `A rod of mass $m$ and length $L$ lies on frictionless rails joined by a resistance $R$, across a field $B$. A steady force $F$ pulls it from rest. The induced current $\\frac{BLv}{R}$ brings a magnetic force $\\frac{B^{2}L^{2}v}{R}$ against the motion, so
$$m\\frac{dv}{dt} = F - \\frac{B^{2}L^{2}}{R}v.$$
Separating the variables and integrating from $v = 0$ gives
$$v = v_T\\left(1 - e^{-t/\\tau}\\right), \\qquad v_T = \\frac{FR}{B^{2}L^{2}}, \\quad \\tau = \\frac{mR}{B^{2}L^{2}}.$$
The speed rises towards the terminal speed $v_T$ exactly as the charge on a capacitor rises in an RC circuit.

> **Watch out.** The acceleration is not $\\frac{F}{m}$ for long: it falls as the rod speeds up. And the rod never quite reaches $v_T$; after one time constant it has $1 - e^{-1} \\approx 63\\%$ of it.`,
    `质量为 $m$、长为 $L$ 的导体棒放在光滑导轨上，导轨间接电阻 $R$，处在磁场 $B$ 中。恒力 $F$ 从静止开始拉它。感应电流 $\\frac{BLv}{R}$ 带来阻碍运动的安培力 $\\frac{B^{2}L^{2}v}{R}$，所以
$$m\\frac{dv}{dt} = F - \\frac{B^{2}L^{2}}{R}v$$
分离变量，从 $v = 0$ 积分得
$$v = v_T\\left(1 - e^{-t/\\tau}\\right), \\qquad v_T = \\frac{FR}{B^{2}L^{2}}, \\quad \\tau = \\frac{mR}{B^{2}L^{2}}$$
速度趋向收尾速度 $v_T$，与 RC 电路中电容器上电荷的增长完全一样。

> **注意。** 加速度只在开始时是 $\\frac{F}{m}$，随着棒加速而减小。棒永远达不到 $v_T$；经过一个时间常数，速度达到它的 $1 - e^{-1} \\approx 63\\%$。`,
  ),
  cases: pulledCases,
  make(c) {
    const k = (c.B * c.L) ** 2;
    const vT = (c.F * c.R) / k;
    const tau = (c.m * c.R) / k;
    const e = Math.exp(-c.t / tau);
    const v = vT * (1 - e);
    return {
      prompt: t(
        `A rod of mass $${c.m}\\ \\mathrm{kg}$ lies across two smooth horizontal rails $${c.L}\\ \\mathrm{m}$ apart, joined at one end by a $${c.R}\\ \\Omega$ resistor; the rod and rails have no resistance. A vertical field of $${c.B}\\ \\mathrm{T}$ fills the space. A steady force of $${c.F}\\ \\mathrm{N}$ along the rails pulls the rod from rest. How fast is it moving after $${c.t}\\ \\mathrm{s}$?`,
        `质量为 $${c.m}\\ \\mathrm{kg}$ 的导体棒横放在相距 $${c.L}\\ \\mathrm{m}$ 的两根光滑水平导轨上，导轨一端接 $${c.R}\\ \\Omega$ 的电阻，棒和导轨的电阻不计。空间有 $${c.B}\\ \\mathrm{T}$ 的竖直磁场。沿导轨的恒力 $${c.F}\\ \\mathrm{N}$ 从静止开始拉棒。$${c.t}\\ \\mathrm{s}$ 后它的速度是多大？`,
      ),
      answer: fq(v),
      unit: "m/s",
      mistakes: [
        {
          value: fq((c.F * c.t) / c.m),
          why: t(
            "The magnetic force grows with the speed and holds the rod back; the acceleration is not $\\frac{F}{m}$ throughout.",
            "安培力随速度增大而阻碍棒的运动；加速度并非始终是 $\\frac{F}{m}$。",
          ),
        },
        { value: fq(vT), why: t("That is the terminal speed, which the rod only approaches.", "这是收尾速度，棒只是趋近它。") },
        {
          value: fq(vT * e),
          why: t("The speed rises from zero: $v = v_T(1 - e^{-t/\\tau})$.", "速度从零开始增大：$v = v_T(1 - e^{-t/\\tau})$。"),
        },
      ],
      solution: withCheck(
        t(
          `$B^{2}L^{2} = ${sh(k)}\\ \\mathrm{T^2 \\cdot m^2}$, so $v_T = \\frac{FR}{B^{2}L^{2}} = ${sh(vT)}\\ \\mathrm{m/s}$ and $\\tau = \\frac{mR}{B^{2}L^{2}} = ${sh(tau)}\\ \\mathrm{s}$.\n\n$v = v_T\\left(1 - e^{-t/\\tau}\\right) = ${sh(vT)} \\times \\left(1 - e^{-${sh(c.t / tau)}}\\right) \\approx ${qty(fq(v), "m/s")}$.`,
          `$B^{2}L^{2} = ${sh(k)}\\ \\mathrm{T^2 \\cdot m^2}$，所以 $v_T = \\frac{FR}{B^{2}L^{2}} = ${sh(vT)}\\ \\mathrm{m/s}$，$\\tau = \\frac{mR}{B^{2}L^{2}} = ${sh(tau)}\\ \\mathrm{s}$。\n\n$v = v_T\\left(1 - e^{-t/\\tau}\\right) = ${sh(vT)} \\times \\left(1 - e^{-${sh(c.t / tau)}}\\right) \\approx ${qty(fq(v), "m/s")}$。`,
        ),
        t(
          `The speed is below both $v_T = ${sh(vT)}\\ \\mathrm{m/s}$ and the $\\frac{Ft}{m} = ${sh((c.F * c.t) / c.m)}\\ \\mathrm{m/s}$ the rod would reach with no magnetic force, as it must be. ✓`,
          `速度既小于 $v_T = ${sh(vT)}\\ \\mathrm{m/s}$，也小于没有安培力时会达到的 $\\frac{Ft}{m} = ${sh((c.F * c.t) / c.m)}\\ \\mathrm{m/s}$，理应如此。✓`,
        ),
      ),
    };
  },
});

/** BatteryRodCase is a battery of E volts driving a rod of length L m on rails in a field B tesla, total resistance R ohms; v is its speed and f a friction force in newtons. */
interface BatteryRodCase {
  readonly E: number;
  readonly R: number;
  readonly B: number;
  readonly L: number;
  readonly v: number;
  readonly f: number;
}

const batteryRodCases: readonly BatteryRodCase[] = [
  { E: 6, R: 2, B: 0.5, L: 1, v: 4, f: 0.3 },
  { E: 12, R: 3, B: 0.8, L: 0.5, v: 10, f: 0.4 },
  { E: 3, R: 0.5, B: 1, L: 0.4, v: 2, f: 0.8 },
  { E: 9, R: 1.5, B: 0.6, L: 1.2, v: 5, f: 1.2 },
  { E: 24, R: 4, B: 1.5, L: 0.8, v: 8, f: 2 },
  { E: 1.5, R: 0.2, B: 0.4, L: 0.5, v: 3, f: 0.5 },
  { E: 4.5, R: 1, B: 1.2, L: 0.6, v: 2.5, f: 0.9 },
  { E: 10, R: 2.5, B: 0.5, L: 2, v: 6, f: 0.6 },
  { E: 2, R: 0.4, B: 2, L: 0.2, v: 1, f: 0.6 },
  { E: 15, R: 5, B: 1, L: 1, v: 6, f: 1.5 },
  { E: 7.5, R: 1.2, B: 0.9, L: 0.5, v: 7, f: 0.75 },
  { E: 5, R: 0.8, B: 0.25, L: 1.6, v: 4.5, f: 0.4 },
];

const batteryRodPrompt = (c: BatteryRodCase, en: string, zh: string) =>
  t(
    `Two horizontal rails $${c.L}\\ \\mathrm{m}$ apart are joined at one end by a $${c.E}\\ \\mathrm{V}$ battery, and a rod lies across them in a vertical field of $${c.B}\\ \\mathrm{T}$. The total resistance of the circuit is $${c.R}\\ \\Omega$. The battery's current pushes the rod along the rails. ${en}`,
    `相距 $${c.L}\\ \\mathrm{m}$ 的两根水平导轨一端接 $${c.E}\\ \\mathrm{V}$ 的电池，一根导体棒横放在导轨上，处在 $${c.B}\\ \\mathrm{T}$ 的竖直磁场中。电路总电阻为 $${c.R}\\ \\Omega$。电池的电流推动棒沿导轨运动。${zh}`,
  );

const batteryRodCurrent = quantityKP({
  id: "current-in-a-battery-driven-rod",
  title: t("The current in a battery-driven rod", "电池驱动的导体棒中的电流"),
  explanation: t(
    `Join a battery across rails and a rod on them becomes a simple motor: the current $I$ through it in the field $B$ feels a force $BIL$ and the rod moves. But a moving rod is also a generator, with emf $BLv$, and by Lenz's law that emf **opposes** the current that drives it, a **back emf**. Round the loop,
$$I = \\frac{\\mathcal{E} - BLv}{R}.$$
As the rod speeds up, the back emf grows and the current falls.

> **Watch out.** The current is not $\\frac{\\mathcal{E}}{R}$ once the rod moves: subtract the back emf. It opposes the battery, so it never adds to it.`,
    `把电池接在导轨上，导轨上的棒就成了一个简单的电动机：棒中的电流 $I$ 在磁场 $B$ 中受力 $BIL$，棒随之运动。但运动的棒同时也是发电机，电动势为 $BLv$；由楞次定律，这个电动势**阻碍**驱动它的电流，叫做**反电动势**。沿回路，
$$I = \\frac{\\mathcal{E} - BLv}{R}$$
棒越来越快，反电动势随之增大，电流随之减小。

> **注意。** 棒一旦运动，电流就不再是 $\\frac{\\mathcal{E}}{R}$：要减去反电动势。反电动势与电池方向相反，绝不会与它相加。`,
  ),
  cases: batteryRodCases,
  make(c) {
    const back = c.B * c.L * c.v;
    const I = (c.E - back) / c.R;
    return {
      prompt: batteryRodPrompt(
        c,
        `What is the current at the moment the rod is moving at $${c.v}\\ \\mathrm{m/s}$?`,
        `棒的速度为 $${c.v}\\ \\mathrm{m/s}$ 时，电流是多大？`,
      ),
      answer: fq(I),
      unit: "A",
      mistakes: [
        {
          value: fq(c.E / c.R),
          why: t("The moving rod makes a back emf $BLv$ that opposes the battery.", "运动的棒产生与电池方向相反的反电动势 $BLv$。"),
        },
        {
          value: fq((c.E + back) / c.R),
          why: t(
            "By Lenz's law the rod's emf opposes the current that drives it: subtract it.",
            "由楞次定律，棒的电动势阻碍驱动它的电流：要减去它。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `The back emf is $BLv = ${c.B} \\times ${c.L} \\times ${c.v} = ${sh(back)}\\ \\mathrm{V}$.\n\n$I = \\frac{\\mathcal{E} - BLv}{R} = \\frac{${c.E} - ${sh(back)}}{${c.R}} \\approx ${qty(fq(I), "A")}$.`,
          `反电动势 $BLv = ${c.B} \\times ${c.L} \\times ${c.v} = ${sh(back)}\\ \\mathrm{V}$。\n\n$I = \\frac{\\mathcal{E} - BLv}{R} = \\frac{${c.E} - ${sh(back)}}{${c.R}} \\approx ${qty(fq(I), "A")}$。`,
        ),
        t(
          `Power balances: the battery gives $\\mathcal{E}I = ${sh(c.E * I)}\\ \\mathrm{W}$, of which $I^{2}R = ${sh(I * I * c.R)}\\ \\mathrm{W}$ is heat and $BIL \\cdot v = ${sh(c.B * I * c.L * c.v)}\\ \\mathrm{W}$ is work on the rod, and they add up. ✓`,
          `功率平衡：电池提供 $\\mathcal{E}I = ${sh(c.E * I)}\\ \\mathrm{W}$，其中 $I^{2}R = ${sh(I * I * c.R)}\\ \\mathrm{W}$ 变成热，$BIL \\cdot v = ${sh(c.B * I * c.L * c.v)}\\ \\mathrm{W}$ 对棒做功，两者相加正好相等。✓`,
        ),
      ),
    };
  },
});

const batteryRodTerminal = quantityKP({
  id: "terminal-speed-of-a-battery-driven-rod",
  title: t("The terminal speed of a battery-driven rod", "电池驱动的导体棒的收尾速度"),
  explanation: t(
    `A rod driven by a battery speeds up until the magnetic force $BIL$ just balances the friction $f$ against it. Then
$$I = \\frac{f}{BL}, \\qquad \\mathcal{E} - BLv_T = IR \\quad\\Longrightarrow\\quad v_T = \\frac{\\mathcal{E} - \\frac{fR}{BL}}{BL}.$$
With no friction at all, the current falls to zero and the rod runs at the speed whose back emf equals the battery's emf, $v_T = \\frac{\\mathcal{E}}{BL}$.

> **Watch out.** At the terminal speed the current is not zero when there is friction: it must keep supplying the force $BIL = f$. Subtract the voltage $IR$ that drives it.`,
    `电池驱动的导体棒不断加速，直到安培力 $BIL$ 恰好与阻碍它的摩擦力 $f$ 平衡。此时
$$I = \\frac{f}{BL}, \\qquad \\mathcal{E} - BLv_T = IR \\quad\\Longrightarrow\\quad v_T = \\frac{\\mathcal{E} - \\frac{fR}{BL}}{BL}$$
完全没有摩擦时，电流减小到零，棒以反电动势等于电池电动势的速度运动，$v_T = \\frac{\\mathcal{E}}{BL}$。

> **注意。** 有摩擦时，收尾速度下电流并不为零：它必须继续提供 $BIL = f$ 的力。要减去驱动这个电流的电压 $IR$。`,
  ),
  cases: batteryRodCases,
  make(c) {
    const I = c.f / (c.B * c.L);
    const vT = (c.E - I * c.R) / (c.B * c.L);
    return {
      prompt: batteryRodPrompt(
        c,
        `A friction force of $${c.f}\\ \\mathrm{N}$ acts against the rod. What is its terminal speed?`,
        `棒受到 $${c.f}\\ \\mathrm{N}$ 的摩擦阻力。它的收尾速度是多大？`,
      ),
      answer: fq(vT),
      unit: "m/s",
      mistakes: [
        {
          value: fq(c.E / (c.B * c.L)),
          why: t(
            "With friction a current must keep flowing to balance it, so the back emf stays below the battery's emf.",
            "有摩擦时必须一直有电流来平衡它，反电动势总小于电池电动势。",
          ),
        },
        {
          value: fq((c.E + I * c.R) / (c.B * c.L)),
          why: t("The back emf opposes the battery: $BLv_T = \\mathcal{E} - IR$.", "反电动势与电池方向相反：$BLv_T = \\mathcal{E} - IR$。"),
        },
      ],
      solution: withCheck(
        t(
          `At the terminal speed $BIL = f$, so $I = \\frac{f}{BL} = \\frac{${c.f}}{${sh(c.B * c.L)}} = ${sh(I)}\\ \\mathrm{A}$.\n\nThen $BLv_T = \\mathcal{E} - IR = ${c.E} - ${sh(I * c.R)} = ${sh(c.E - I * c.R)}\\ \\mathrm{V}$, so $v_T = \\frac{${sh(c.E - I * c.R)}}{${sh(c.B * c.L)}} \\approx ${qty(fq(vT), "m/s")}$.`,
          `收尾速度下 $BIL = f$，所以 $I = \\frac{f}{BL} = \\frac{${c.f}}{${sh(c.B * c.L)}} = ${sh(I)}\\ \\mathrm{A}$。\n\n于是 $BLv_T = \\mathcal{E} - IR = ${c.E} - ${sh(I * c.R)} = ${sh(c.E - I * c.R)}\\ \\mathrm{V}$，$v_T = \\frac{${sh(c.E - I * c.R)}}{${sh(c.B * c.L)}} \\approx ${qty(fq(vT), "m/s")}$。`,
        ),
        t(
          `The power the battery gives, $\\mathcal{E}I = ${sh(c.E * I)}\\ \\mathrm{W}$, equals the heat $I^{2}R = ${sh(I * I * c.R)}\\ \\mathrm{W}$ plus the work against friction $fv_T = ${sh(c.f * vT)}\\ \\mathrm{W}$. ✓`,
          `电池提供的功率 $\\mathcal{E}I = ${sh(c.E * I)}\\ \\mathrm{W}$，等于发热 $I^{2}R = ${sh(I * I * c.R)}\\ \\mathrm{W}$ 加上克服摩擦的功率 $fv_T = ${sh(c.f * vT)}\\ \\mathrm{W}$。✓`,
        ),
      ),
    };
  },
});

/** rodsDrivenByAForceOrABattery is the topic of rods on rails pulled by a steady force or pushed by a battery's current. */
export const rodsDrivenByAForceOrABattery: TopicDef = {
  id: "rods-driven-by-a-force-or-a-battery",
  title: t("Rods Driven by a Force or a Battery", "受恒力或电池驱动的导体棒"),
  summary: t(
    "Solve m dv/dt = F − B²L²v/R for a pulled rod's speed in time, and use the back emf BLv to find the current and terminal speed of a rod driven by a battery.",
    "解 m dv/dt = F − B²L²v/R 求被拉动的棒的速度随时间的变化，并用反电动势 BLv 求电池驱动的棒的电流和收尾速度。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["rod-on-rails-with-calculus"],
  encompasses: [],
  intro: t(
    `A rod on rails in a magnetic field is the simplest generator and the simplest motor. Pulled by a force, it makes a current that holds it back, and its speed creeps up towards a terminal value along an exponential curve. Driven by a battery, it makes a back emf that chokes off the current that drives it, just as a real motor does.`,
    `磁场中导轨上的导体棒是最简单的发电机，也是最简单的电动机。被力拉动时，它产生的电流阻碍它的运动，速度沿指数曲线逐渐趋于收尾值。由电池驱动时，它产生的反电动势削弱驱动它的电流，与真实的电动机完全一样。`,
  ),
  knowledgePoints: [pulledSpeed, batteryRodCurrent, batteryRodTerminal],
};

// Inductance of toroids and coaxial cables

/** toroidFigure draws a toroid cut through its axis: two rectangles of winding at radii a to b, of height h. */
const toroidFigure = fig(
  svg(
    250,
    175,
    [
      `<path d="M125 12 V150" stroke-dasharray="5 4" stroke-width="1"/>`,
      `<rect class="accent" x="150" y="40" width="60" height="70" fill="currentColor" fill-opacity="0.15"/>`,
      `<rect class="accent" x="40" y="40" width="60" height="70" fill="currentColor" fill-opacity="0.15"/>`,
      `<path d="M150 40 L210 110 M210 40 L150 110 M40 40 L100 110 M100 40 L40 110" stroke-width="0.8"/>`,
      `<path d="M125 128 H150 M125 124 V132 M150 124 V132" stroke-width="1"/>`,
      label(137.5, 145, "a"),
      `<path d="M125 155 H210 M210 151 V159" stroke-width="1"/>`,
      label(167.5, 170, "b"),
      `<path d="M225 40 V110 M221 40 H229 M221 110 H229" stroke-width="1"/>`,
      label(238, 80, "h"),
    ].join(""),
  ),
  "A toroid cut through its axis, a dashed vertical line. The winding appears as two equal rectangles, one on each side of the axis. Each rectangle runs from distance a to distance b from the axis and has height h.",
  "环形螺线管沿轴线剖开，轴线为竖直虚线。绕组显示为轴两侧两个相同的矩形，每个矩形从离轴 a 处延伸到 b 处，高为 h。",
);

/** ToroidCase is a toroid of N turns, of rectangular section h cm high from radius a cm to b cm. */
interface ToroidCase {
  readonly N: number;
  readonly h: number;
  readonly a: number;
  readonly b: number;
}

const toroidCases: readonly ToroidCase[] = [
  { N: 500, h: 2, a: 4, b: 6 },
  { N: 1000, h: 1.5, a: 5, b: 8 },
  { N: 200, h: 3, a: 10, b: 15 },
  { N: 800, h: 1, a: 2, b: 4 },
  { N: 1500, h: 2.5, a: 6, b: 9 },
  { N: 300, h: 4, a: 8, b: 12 },
  { N: 2000, h: 1, a: 3, b: 5 },
  { N: 600, h: 2, a: 5, b: 10 },
  { N: 1200, h: 3, a: 4, b: 7 },
  { N: 400, h: 5, a: 12, b: 16 },
  { N: 2500, h: 0.8, a: 1.5, b: 3 },
  { N: 750, h: 1.2, a: 2.5, b: 6 },
];

const toroidInductance = quantityKP({
  id: "inductance-of-a-toroid",
  title: t("The inductance of a toroid", "环形螺线管的自感"),
  explanation: t(
    `Inside a toroid of $N$ turns carrying $I$, Ampère's law round a circle of radius $r$ gives $B = \\frac{\\mu_0NI}{2\\pi r}$: the field is stronger near the inner edge. For a rectangular section of height $h$ from $r = a$ to $r = b$, the flux through one turn is
$$\\Phi = \\int_a^{b}\\frac{\\mu_0NI}{2\\pi r}h\\,dr = \\frac{\\mu_0NIh}{2\\pi}\\ln\\frac{b}{a},$$
and the inductance, $L = \\frac{N\\Phi}{I}$, is
$$L = \\frac{\\mu_0N^{2}h}{2\\pi}\\ln\\frac{b}{a}.$$

> **Watch out.** $N$ appears twice: once in the field and once more because the flux links all $N$ turns. And the field is not uniform across the section, so integrate rather than multiply one value of $B$ by the area.`,
    `在 $N$ 匝、通有电流 $I$ 的环形螺线管内，沿半径为 $r$ 的圆用安培环路定理得 $B = \\frac{\\mu_0NI}{2\\pi r}$：越靠近内缘，磁场越强。对高为 $h$、从 $r = a$ 到 $r = b$ 的矩形截面，穿过一匝的磁通量为
$$\\Phi = \\int_a^{b}\\frac{\\mu_0NI}{2\\pi r}h\\,dr = \\frac{\\mu_0NIh}{2\\pi}\\ln\\frac{b}{a}$$
自感 $L = \\frac{N\\Phi}{I}$ 为
$$L = \\frac{\\mu_0N^{2}h}{2\\pi}\\ln\\frac{b}{a}$$

> **注意。** $N$ 出现两次：一次在磁场里，另一次因为磁通量穿过全部 $N$ 匝。截面上的磁场并不均匀，所以要积分，而不能用某一个 $B$ 乘以面积。`,
  ),
  cases: toroidCases,
  figure: () => toroidFigure,
  make(c) {
    const ln = Math.log(c.b / c.a);
    const L = ((MU * c.N ** 2 * (c.h / 100)) / (2 * Math.PI)) * ln * 1000;
    const inner = ((MU * c.N ** 2 * (c.h / 100) * ((c.b - c.a) / 100)) / (2 * Math.PI * (c.a / 100))) * 1000;
    return {
      prompt: ask(
        `A toroid of $${c.N}$ turns has a rectangular cross-section, as shown, with $a = ${c.a}\\ \\mathrm{cm}$, $b = ${c.b}\\ \\mathrm{cm}$ and $h = ${c.h}\\ \\mathrm{cm}$. Find its inductance.`,
        `如图所示，$${c.N}$ 匝的环形螺线管截面为矩形，$a = ${c.a}\\ \\mathrm{cm}$，$b = ${c.b}\\ \\mathrm{cm}$，$h = ${c.h}\\ \\mathrm{cm}$。求它的自感。`,
        takeMu,
      ),
      answer: fq(L),
      unit: "mH",
      mistakes: [
        {
          value: fq(L / c.N),
          why: t(
            "The flux links all $N$ turns, so $L = \\frac{N\\Phi}{I}$ has $N^2$.",
            "磁通量穿过全部 $N$ 匝，所以 $L = \\frac{N\\Phi}{I}$ 中有 $N^2$。",
          ),
        },
        {
          value: fq(inner),
          why: t(
            "The field falls off as $\\frac{1}{r}$ across the section; it is not its inner value everywhere.",
            "截面上的磁场按 $\\frac{1}{r}$ 减小，并非处处都等于内缘的值。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$\\Phi = \\frac{\\mu_0NIh}{2\\pi}\\ln\\frac{b}{a}$, so $L = \\frac{\\mu_0N^{2}h}{2\\pi}\\ln\\frac{b}{a}$, with $\\ln\\frac{${c.b}}{${c.a}} = ${sh(ln)}$.\n\n$L = 2 \\times 10^{-7} \\times ${c.N}^{2} \\times ${sh(c.h / 100)} \\times ${sh(ln)} \\approx ${qty(fq(L), "mH")}$.`,
          `$\\Phi = \\frac{\\mu_0NIh}{2\\pi}\\ln\\frac{b}{a}$，所以 $L = \\frac{\\mu_0N^{2}h}{2\\pi}\\ln\\frac{b}{a}$，其中 $\\ln\\frac{${c.b}}{${c.a}} = ${sh(ln)}$。\n\n$L = 2 \\times 10^{-7} \\times ${c.N}^{2} \\times ${sh(c.h / 100)} \\times ${sh(ln)} \\approx ${qty(fq(L), "mH")}$。`,
        ),
        t(
          `Taking the field at the inner edge everywhere gives $${sh(inner)}\\ \\mathrm{mH}$, an overestimate, since the field is weaker further out; the true value is a little below it. ✓`,
          `若处处取内缘处的磁场，得 $${sh(inner)}\\ \\mathrm{mH}$，这是偏大的估计，因为外侧磁场较弱；真实值略小于它。✓`,
        ),
      ),
    };
  },
});

/** CoaxCase is a coaxial cable l m long, inner radius a mm and outer radius b mm, carrying I amperes. */
interface CoaxCase {
  readonly l: number;
  readonly a: number;
  readonly b: number;
  readonly I: number;
}

const coaxCases: readonly CoaxCase[] = [
  { l: 10, a: 1, b: 3.5, I: 100 },
  { l: 25, a: 0.5, b: 2, I: 60 },
  { l: 4, a: 2, b: 8, I: 200 },
  { l: 50, a: 0.8, b: 3, I: 40 },
  { l: 15, a: 1.5, b: 6, I: 150 },
  { l: 100, a: 0.4, b: 1.5, I: 30 },
  { l: 8, a: 3, b: 9, I: 250 },
  { l: 30, a: 1, b: 2.5, I: 80 },
  { l: 20, a: 0.6, b: 4, I: 50 },
  { l: 60, a: 1.2, b: 5, I: 70 },
  { l: 5, a: 2.5, b: 12, I: 300 },
  { l: 40, a: 0.9, b: 2.7, I: 120 },
];

const coaxInductance = quantityKP({
  id: "inductance-of-a-coaxial-cable",
  title: t("The inductance of a coaxial cable", "同轴电缆的自感"),
  explanation: t(
    `A coaxial cable carries a current $I$ along its thin inner conductor, radius $a$, and back along its outer one, radius $b$. Between them, Ampère's law gives $B = \\frac{\\mu_0I}{2\\pi r}$; outside, the two currents cancel and $B = 0$. The flux through a strip of length $l$ between the conductors is
$$\\Phi = \\int_a^{b}\\frac{\\mu_0I}{2\\pi r}l\\,dr = \\frac{\\mu_0Il}{2\\pi}\\ln\\frac{b}{a},$$
so the inductance is
$$L = \\frac{\\Phi}{I} = \\frac{\\mu_0l}{2\\pi}\\ln\\frac{b}{a}.$$
It grows with the length and only slowly with the ratio of the radii.

> **Watch out.** It is the natural logarithm, $\\ln$, from integrating $\\frac{dr}{r}$, not $\\log_{10}$. And only the ratio $\\frac{b}{a}$ matters, not the gap $b - a$.`,
    `同轴电缆中，电流 $I$ 沿半径为 $a$ 的细内导体流去，沿半径为 $b$ 的外导体流回。两导体之间，由安培环路定理得 $B = \\frac{\\mu_0I}{2\\pi r}$；外面两个电流抵消，$B = 0$。穿过两导体间长为 $l$ 的一条截面的磁通量为
$$\\Phi = \\int_a^{b}\\frac{\\mu_0I}{2\\pi r}l\\,dr = \\frac{\\mu_0Il}{2\\pi}\\ln\\frac{b}{a}$$
所以自感为
$$L = \\frac{\\Phi}{I} = \\frac{\\mu_0l}{2\\pi}\\ln\\frac{b}{a}$$
它随长度增大，随半径之比只缓慢增大。

> **注意。** 积分 $\\frac{dr}{r}$ 得到的是自然对数 $\\ln$，不是 $\\log_{10}$。起作用的只是比值 $\\frac{b}{a}$，而不是间距 $b - a$。`,
  ),
  cases: coaxCases,
  make(c) {
    const ln = Math.log(c.b / c.a);
    const L = 2e-7 * c.l * ln * 1e6;
    return {
      prompt: ask(
        `A coaxial cable $${c.l}\\ \\mathrm{m}$ long has an inner conductor of radius $${c.a}\\ \\mathrm{mm}$ and a thin outer conductor of radius $${c.b}\\ \\mathrm{mm}$. Ignoring the field inside the inner conductor, find the cable's inductance.`,
        `长 $${c.l}\\ \\mathrm{m}$ 的同轴电缆，内导体半径为 $${c.a}\\ \\mathrm{mm}$，薄外导体半径为 $${c.b}\\ \\mathrm{mm}$。不计内导体内部的磁场，求电缆的自感。`,
        takeMu,
      ),
      answer: fq(L),
      unit: MICRO_H,
      mistakes: [
        {
          value: fq(2e-7 * c.l * Math.log10(c.b / c.a) * 1e6),
          why: t(
            "Integrating $\\frac{dr}{r}$ gives the natural logarithm, not $\\log_{10}$.",
            "积分 $\\frac{dr}{r}$ 得到自然对数，不是 $\\log_{10}$。",
          ),
        },
        {
          value: fq(MU * c.l * ln * 1e6),
          why: t(
            "The field between the conductors is $\\frac{\\mu_0I}{2\\pi r}$: keep the $2\\pi$.",
            "两导体之间的磁场是 $\\frac{\\mu_0I}{2\\pi r}$：不要丢掉 $2\\pi$。",
          ),
        },
        {
          value: fq(2e-7 * c.l * ((c.b - c.a) / c.a) * 1e6),
          why: t(
            "The field falls off as $\\frac{1}{r}$; integrate instead of using its value at the inner conductor.",
            "磁场按 $\\frac{1}{r}$ 减小；要积分，不能都用内导体处的值。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$L = \\frac{\\mu_0l}{2\\pi}\\ln\\frac{b}{a}$, with $\\frac{\\mu_0}{2\\pi} = 2 \\times 10^{-7}\\ \\mathrm{H/m}$ and $\\ln\\frac{${c.b}}{${c.a}} = ${sh(ln)}$.\n\n$L = 2 \\times 10^{-7} \\times ${c.l} \\times ${sh(ln)} \\approx ${qty(fq(L), MICRO_H)}$.`,
          `$L = \\frac{\\mu_0l}{2\\pi}\\ln\\frac{b}{a}$，其中 $\\frac{\\mu_0}{2\\pi} = 2 \\times 10^{-7}\\ \\mathrm{H/m}$，$\\ln\\frac{${c.b}}{${c.a}} = ${sh(ln)}$。\n\n$L = 2 \\times 10^{-7} \\times ${c.l} \\times ${sh(ln)} \\approx ${qty(fq(L), MICRO_H)}$。`,
        ),
        t(
          `Per metre the cable has $${sh(L / c.l)}\\ \\mu\\mathrm{H/m}$, a fraction of a microhenry, typical of real cables whose radii differ by a few times. ✓`,
          `每米电缆的自感为 $${sh(L / c.l)}\\ \\mu\\mathrm{H/m}$，不到一微亨，这正是半径相差几倍的实际电缆的典型值。✓`,
        ),
      ),
    };
  },
});

const coaxEnergy = quantityKP({
  id: "magnetic-energy-in-a-coaxial-cable",
  title: t("The magnetic energy in a coaxial cable", "同轴电缆中的磁场能"),
  explanation: t(
    `The energy of a magnetic field is stored in space, with density $u_B = \\frac{B^{2}}{2\\mu_0}$. Between the conductors of a coaxial cable, $B = \\frac{\\mu_0I}{2\\pi r}$, so a thin shell of radius $r$, thickness $dr$ and length $l$ holds
$$dU = \\frac{1}{2\\mu_0}\\left(\\frac{\\mu_0I}{2\\pi r}\\right)^{2}2\\pi rl\\,dr = \\frac{\\mu_0I^{2}l}{4\\pi}\\frac{dr}{r}.$$
Integrating from $a$ to $b$,
$$U = \\frac{\\mu_0I^{2}l}{4\\pi}\\ln\\frac{b}{a},$$
which is exactly $\\frac{1}{2}LI^{2}$ with the cable's inductance: two routes, one answer.

> **Watch out.** The energy is $\\frac{1}{2}LI^{2}$, not $LI^{2}$. Most of it sits close to the inner conductor, where the field is strongest.`,
    `磁场的能量储存在空间中，能量密度为 $u_B = \\frac{B^{2}}{2\\mu_0}$。同轴电缆两导体之间 $B = \\frac{\\mu_0I}{2\\pi r}$，所以半径为 $r$、厚 $dr$、长 $l$ 的薄圆筒中储存
$$dU = \\frac{1}{2\\mu_0}\\left(\\frac{\\mu_0I}{2\\pi r}\\right)^{2}2\\pi rl\\,dr = \\frac{\\mu_0I^{2}l}{4\\pi}\\frac{dr}{r}$$
从 $a$ 积分到 $b$，
$$U = \\frac{\\mu_0I^{2}l}{4\\pi}\\ln\\frac{b}{a}$$
这恰好是用电缆的自感算出的 $\\frac{1}{2}LI^{2}$：两条路，一个答案。

> **注意。** 能量是 $\\frac{1}{2}LI^{2}$，不是 $LI^{2}$。大部分能量集中在内导体附近，那里磁场最强。`,
  ),
  cases: coaxCases,
  make(c) {
    const ln = Math.log(c.b / c.a);
    const U = 1e-7 * c.I ** 2 * c.l * ln * 1000;
    return {
      prompt: ask(
        `A coaxial cable $${c.l}\\ \\mathrm{m}$ long, with an inner conductor of radius $${c.a}\\ \\mathrm{mm}$ and a thin outer conductor of radius $${c.b}\\ \\mathrm{mm}$, carries a steady current of $${c.I}\\ \\mathrm{A}$. How much energy is stored in the magnetic field between the conductors?`,
        `长 $${c.l}\\ \\mathrm{m}$ 的同轴电缆，内导体半径为 $${c.a}\\ \\mathrm{mm}$，薄外导体半径为 $${c.b}\\ \\mathrm{mm}$，通有 $${c.I}\\ \\mathrm{A}$ 的恒定电流。两导体之间的磁场储存了多少能量？`,
        takeMu,
      ),
      answer: fq(U),
      unit: "mJ",
      mistakes: [
        { value: fq(2 * U), why: t("The energy is $\\frac{1}{2}LI^2$, not $LI^2$.", "能量是 $\\frac{1}{2}LI^2$，不是 $LI^2$。") },
        {
          value: fq(1e-7 * c.I ** 2 * c.l * Math.log10(c.b / c.a) * 1000),
          why: t(
            "Integrating $\\frac{dr}{r}$ gives the natural logarithm, not $\\log_{10}$.",
            "积分 $\\frac{dr}{r}$ 得到自然对数，不是 $\\log_{10}$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$U = \\int_a^{b}\\frac{B^{2}}{2\\mu_0}2\\pi rl\\,dr = \\frac{\\mu_0I^{2}l}{4\\pi}\\ln\\frac{b}{a}$, with $\\frac{\\mu_0}{4\\pi} = 10^{-7}\\ \\mathrm{H/m}$ and $\\ln\\frac{${c.b}}{${c.a}} = ${sh(ln)}$.\n\n$U = 10^{-7} \\times ${c.I}^{2} \\times ${c.l} \\times ${sh(ln)} \\approx ${qty(fq(U), "mJ")}$.`,
          `$U = \\int_a^{b}\\frac{B^{2}}{2\\mu_0}2\\pi rl\\,dr = \\frac{\\mu_0I^{2}l}{4\\pi}\\ln\\frac{b}{a}$，其中 $\\frac{\\mu_0}{4\\pi} = 10^{-7}\\ \\mathrm{H/m}$，$\\ln\\frac{${c.b}}{${c.a}} = ${sh(ln)}$。\n\n$U = 10^{-7} \\times ${c.I}^{2} \\times ${c.l} \\times ${sh(ln)} \\approx ${qty(fq(U), "mJ")}$。`,
        ),
        t(
          `The cable's inductance is $L = \\frac{\\mu_0l}{2\\pi}\\ln\\frac{b}{a} = ${sh(2e-7 * c.l * ln * 1e6)}\\ \\mu\\mathrm{H}$, and $\\frac{1}{2}LI^{2}$ gives the same $${sh(U)}\\ \\mathrm{mJ}$. ✓`,
          `电缆的自感 $L = \\frac{\\mu_0l}{2\\pi}\\ln\\frac{b}{a} = ${sh(2e-7 * c.l * ln * 1e6)}\\ \\mu\\mathrm{H}$，$\\frac{1}{2}LI^{2}$ 同样得到 $${sh(U)}\\ \\mathrm{mJ}$。✓`,
        ),
      ),
    };
  },
});

/** inductanceOfToroidsAndCoaxialCables is the topic of inductances found by integrating the flux, and the energy stored in the field. */
export const inductanceOfToroidsAndCoaxialCables: TopicDef = {
  id: "inductance-of-toroids-and-coaxial-cables",
  title: t("Inductance of Toroids and Coaxial Cables", "环形螺线管与同轴电缆的自感"),
  summary: t(
    "Find inductances by integrating a 1/r field over a section, L = (μ₀N²h/2π) ln(b/a) and (μ₀l/2π) ln(b/a), and the energy stored from u = B²/2μ₀.",
    "对按 1/r 变化的磁场在截面上积分求自感，L = (μ₀N²h/2π) ln(b/a) 与 (μ₀l/2π) ln(b/a)，并由 u = B²/2μ₀ 求储存的能量。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["inductance-and-rl-circuits"],
  encompasses: [],
  intro: t(
    `An inductance is found the same way for any shape: suppose a current, find the field from Ampère's law, add up the flux it sends through the circuit, and divide by the current. For a solenoid the field is uniform and the flux is a product. In a toroid or a coaxial cable the field falls as $\\frac{1}{r}$, and the flux, and the stored energy, become integrals.`,
    `任何形状的自感都用同样的方法求：设有电流，用安培环路定理求磁场，把它穿过电路的磁通量加起来，再除以电流。螺线管中磁场均匀，磁通量是一个乘积。环形螺线管和同轴电缆中磁场按 $\\frac{1}{r}$ 减小，磁通量和储存的能量都要用积分求。`,
  ),
  knowledgePoints: [toroidInductance, coaxInductance, coaxEnergy],
};

// RL circuits in time

/** RLCase is a battery of E volts switched on at t = 0 to R ohms in series with L millihenries, asked at t milliseconds; I1 is a current in amperes to be reached. */
interface RLCase {
  readonly E: number;
  readonly R: number;
  readonly L: number;
  readonly t: number;
  readonly I1: number;
}

const rlCases: readonly RLCase[] = [
  { E: 12, R: 4, L: 20, t: 3, I1: 2 },
  { E: 9, R: 3, L: 60, t: 10, I1: 1.5 },
  { E: 6, R: 2, L: 10, t: 4, I1: 2.5 },
  { E: 24, R: 8, L: 40, t: 2, I1: 1 },
  { E: 10, R: 5, L: 100, t: 15, I1: 1.2 },
  { E: 15, R: 3, L: 30, t: 6, I1: 4 },
  { E: 5, R: 1, L: 5, t: 2, I1: 3 },
  { E: 18, R: 6, L: 90, t: 20, I1: 2.7 },
  { E: 3, R: 0.5, L: 8, t: 12, I1: 5 },
  { E: 20, R: 10, L: 50, t: 4, I1: 0.6 },
  { E: 8, R: 2, L: 25, t: 9, I1: 3.5 },
  { E: 36, R: 12, L: 48, t: 5, I1: 2.2 },
];

const rlRate = quantityKP({
  id: "rate-of-change-of-current-in-an-rl-circuit",
  title: t("The rate of change of current in an RL circuit", "RL 电路中电流的变化率"),
  explanation: t(
    `When a battery is switched on to $R$ and $L$ in series, the current grows as $I = \\frac{\\mathcal{E}}{R}\\left(1 - e^{-t/\\tau}\\right)$ with $\\tau = \\frac{L}{R}$. Its rate of change is
$$\\frac{dI}{dt} = \\frac{\\mathcal{E}}{L}e^{-t/\\tau}.$$
At the switch-on all the battery's emf is across the inductor, so $\\frac{dI}{dt} = \\frac{\\mathcal{E}}{L}$; as the current grows, the resistor takes more of the emf and the rate dies away. The loop rule says the same: $L\\frac{dI}{dt} = \\mathcal{E} - IR$.

> **Watch out.** The rate is largest at the start and falls with time, the opposite of the current itself. $\\frac{I}{t}$ is only an average rate, not the rate at the instant $t$.`,
    `电池接通 $R$ 与 $L$ 串联电路时，电流按 $I = \\frac{\\mathcal{E}}{R}\\left(1 - e^{-t/\\tau}\\right)$ 增大，$\\tau = \\frac{L}{R}$。它的变化率为
$$\\frac{dI}{dt} = \\frac{\\mathcal{E}}{L}e^{-t/\\tau}$$
接通瞬间，电池的电动势全部加在电感上，$\\frac{dI}{dt} = \\frac{\\mathcal{E}}{L}$；随着电流增大，电阻分得的电压越来越多，变化率逐渐减小。回路定则给出同样的结论：$L\\frac{dI}{dt} = \\mathcal{E} - IR$。

> **注意。** 变化率在开始时最大、随时间减小，正好与电流本身相反。$\\frac{I}{t}$ 只是平均变化率，不是 $t$ 时刻的变化率。`,
  ),
  cases: rlCases,
  make(c) {
    const tau = c.L / c.R;
    const e = Math.exp(-c.t / tau);
    const rate = (c.E / (c.L / 1000)) * e;
    const I = (c.E / c.R) * (1 - e);
    return {
      prompt: t(
        `A $${c.E}\\ \\mathrm{V}$ battery is switched on at $t = 0$ to a $${c.R}\\ \\Omega$ resistor in series with a $${c.L}\\ \\mathrm{mH}$ inductor. At what rate is the current changing at $t = ${c.t}\\ \\mathrm{ms}$?`,
        `$t = 0$ 时，$${c.E}\\ \\mathrm{V}$ 的电池接通到 $${c.R}\\ \\Omega$ 电阻与 $${c.L}\\ \\mathrm{mH}$ 电感的串联电路上。$t = ${c.t}\\ \\mathrm{ms}$ 时电流的变化率是多少？`,
      ),
      answer: fq(rate),
      unit: "A/s",
      mistakes: [
        {
          value: fq(c.E / (c.L / 1000)),
          why: t(
            "$\\frac{\\mathcal{E}}{L}$ is the rate only at the switch-on; it dies away as $e^{-t/\\tau}$.",
            "$\\frac{\\mathcal{E}}{L}$ 只是接通瞬间的变化率，之后按 $e^{-t/\\tau}$ 减小。",
          ),
        },
        {
          value: fq((c.E / (c.L / 1000)) * (1 - e)),
          why: t(
            "The rate falls with time, as $e^{-t/\\tau}$; it is the current that rises as $1 - e^{-t/\\tau}$.",
            "变化率按 $e^{-t/\\tau}$ 随时间减小；按 $1 - e^{-t/\\tau}$ 增大的是电流。",
          ),
        },
        {
          value: fq(I / (c.t / 1000)),
          why: t(
            "$\\frac{I}{t}$ is the average rate since the switch-on, not the rate now.",
            "$\\frac{I}{t}$ 是接通以来的平均变化率，不是此刻的变化率。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$\\tau = \\frac{L}{R} = \\frac{${c.L}}{${c.R}} = ${sh(tau)}\\ \\mathrm{ms}$, so $e^{-t/\\tau} = e^{-${sh(c.t / tau)}} = ${sh(e)}$.\n\n$\\frac{dI}{dt} = \\frac{\\mathcal{E}}{L}e^{-t/\\tau} = \\frac{${c.E}}{${sh(c.L / 1000)}} \\times ${sh(e)} \\approx ${qty(fq(rate), "A/s")}$.`,
          `$\\tau = \\frac{L}{R} = \\frac{${c.L}}{${c.R}} = ${sh(tau)}\\ \\mathrm{ms}$，所以 $e^{-t/\\tau} = e^{-${sh(c.t / tau)}} = ${sh(e)}$。\n\n$\\frac{dI}{dt} = \\frac{\\mathcal{E}}{L}e^{-t/\\tau} = \\frac{${c.E}}{${sh(c.L / 1000)}} \\times ${sh(e)} \\approx ${qty(fq(rate), "A/s")}$。`,
        ),
        t(
          `By the loop rule: the current is then $${sh(I)}\\ \\mathrm{A}$, the resistor takes $IR = ${sh(I * c.R)}\\ \\mathrm{V}$, leaving $${sh(c.E - I * c.R)}\\ \\mathrm{V}$ across the inductor, and $\\frac{${sh(c.E - I * c.R)}}{${sh(c.L / 1000)}} \\approx ${sh(rate)}\\ \\mathrm{A/s}$. ✓`,
          `用回路定则：此时电流为 $${sh(I)}\\ \\mathrm{A}$，电阻上 $IR = ${sh(I * c.R)}\\ \\mathrm{V}$，电感上剩 $${sh(c.E - I * c.R)}\\ \\mathrm{V}$，$\\frac{${sh(c.E - I * c.R)}}{${sh(c.L / 1000)}} \\approx ${sh(rate)}\\ \\mathrm{A/s}$。✓`,
        ),
      ),
    };
  },
});

const rlTime = quantityKP({
  id: "time-for-an-rl-current-to-reach-a-value",
  title: t("The time for an RL current to reach a value", "RL 电路电流达到某值所需的时间"),
  explanation: t(
    `To find when the growing current $I = I_\\infty\\left(1 - e^{-t/\\tau}\\right)$ reaches a value $I_1$, with $I_\\infty = \\frac{\\mathcal{E}}{R}$, solve for $t$:
$$e^{-t/\\tau} = 1 - \\frac{I_1}{I_\\infty} \\quad\\Longrightarrow\\quad t = -\\tau\\ln\\left(1 - \\frac{I_1}{I_\\infty}\\right).$$
Half the final current takes $\\tau\\ln 2 \\approx 0.69\\tau$, and $63\\%$ of it takes exactly $\\tau$.

> **Watch out.** The current does not grow at a steady rate, so the time is not $\\tau$ times the fraction $\\frac{I_1}{I_\\infty}$. Take the logarithm of what is **left**, $1 - \\frac{I_1}{I_\\infty}$, not of the fraction reached.`,
    `要求增大的电流 $I = I_\\infty\\left(1 - e^{-t/\\tau}\\right)$ 何时达到 $I_1$，其中 $I_\\infty = \\frac{\\mathcal{E}}{R}$，就解出 $t$：
$$e^{-t/\\tau} = 1 - \\frac{I_1}{I_\\infty} \\quad\\Longrightarrow\\quad t = -\\tau\\ln\\left(1 - \\frac{I_1}{I_\\infty}\\right)$$
达到最终电流的一半需要 $\\tau\\ln 2 \\approx 0.69\\tau$，达到 $63\\%$ 恰好需要 $\\tau$。

> **注意。** 电流不是匀速增大的，所以时间不等于 $\\tau$ 乘以比例 $\\frac{I_1}{I_\\infty}$。要对**剩下的**部分 $1 - \\frac{I_1}{I_\\infty}$ 取对数，而不是对已达到的比例取对数。`,
  ),
  cases: rlCases,
  make(c) {
    const tau = c.L / c.R;
    const Iinf = c.E / c.R;
    const f = c.I1 / Iinf;
    const time = -tau * Math.log(1 - f);
    return {
      prompt: t(
        `A $${c.E}\\ \\mathrm{V}$ battery is switched on at $t = 0$ to a $${c.R}\\ \\Omega$ resistor in series with a $${c.L}\\ \\mathrm{mH}$ inductor. How long does the current take to reach $${c.I1}\\ \\mathrm{A}$?`,
        `$t = 0$ 时，$${c.E}\\ \\mathrm{V}$ 的电池接通到 $${c.R}\\ \\Omega$ 电阻与 $${c.L}\\ \\mathrm{mH}$ 电感的串联电路上。电流经过多长时间达到 $${c.I1}\\ \\mathrm{A}$？`,
      ),
      answer: fq(time),
      unit: "ms",
      mistakes: [
        {
          value: fq(tau * f),
          why: t(
            "The current does not grow at a steady rate; solve $1 - e^{-t/\\tau} = \\frac{I_1}{I_\\infty}$.",
            "电流不是匀速增大的；要解 $1 - e^{-t/\\tau} = \\frac{I_1}{I_\\infty}$。",
          ),
        },
        {
          value: fq(-tau * Math.log(f)),
          why: t(
            "Take the logarithm of what is left, $1 - \\frac{I_1}{I_\\infty}$, not of the fraction reached.",
            "要对剩下的部分 $1 - \\frac{I_1}{I_\\infty}$ 取对数，而不是对已达到的比例。",
          ),
        },
        {
          value: fq(tau),
          why: t(
            "One time constant brings the current to 63% of its final value, not to any value asked.",
            "一个时间常数使电流达到最终值的 63%，并非任意所求的值。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$I_\\infty = \\frac{\\mathcal{E}}{R} = ${sh(Iinf)}\\ \\mathrm{A}$ and $\\tau = \\frac{L}{R} = ${sh(tau)}\\ \\mathrm{ms}$; the fraction wanted is $\\frac{${c.I1}}{${sh(Iinf)}} = ${sh(f)}$.\n\n$t = -\\tau\\ln(1 - ${sh(f)}) = ${sh(tau)} \\times ${sh(-Math.log(1 - f))} \\approx ${qty(fq(time), "ms")}$.`,
          `$I_\\infty = \\frac{\\mathcal{E}}{R} = ${sh(Iinf)}\\ \\mathrm{A}$，$\\tau = \\frac{L}{R} = ${sh(tau)}\\ \\mathrm{ms}$；所求比例为 $\\frac{${c.I1}}{${sh(Iinf)}} = ${sh(f)}$。\n\n$t = -\\tau\\ln(1 - ${sh(f)}) = ${sh(tau)} \\times ${sh(-Math.log(1 - f))} \\approx ${qty(fq(time), "ms")}$。`,
        ),
        t(
          `Put it back: $1 - e^{-${sh(time / tau)}} = ${sh(1 - Math.exp(-time / tau))}$, and $${sh(Iinf)} \\times ${sh(1 - Math.exp(-time / tau))} \\approx ${c.I1}\\ \\mathrm{A}$. ✓`,
          `代回：$1 - e^{-${sh(time / tau)}} = ${sh(1 - Math.exp(-time / tau))}$，$${sh(Iinf)} \\times ${sh(1 - Math.exp(-time / tau))} \\approx ${c.I1}\\ \\mathrm{A}$。✓`,
        ),
      ),
    };
  },
});

/** DecayCase is a current I0 amperes in L millihenries and R ohms left in a loop at t = 0, asked over the first t milliseconds. */
interface DecayCase {
  readonly I0: number;
  readonly L: number;
  readonly R: number;
  readonly t: number;
}

const decayCases: readonly DecayCase[] = [
  { I0: 2, L: 50, R: 10, t: 3 },
  { I0: 3, L: 20, R: 4, t: 5 },
  { I0: 1.5, L: 100, R: 20, t: 2 },
  { I0: 5, L: 10, R: 2, t: 4 },
  { I0: 4, L: 30, R: 15, t: 1 },
  { I0: 0.8, L: 200, R: 25, t: 6 },
  { I0: 6, L: 12, R: 3, t: 2 },
  { I0: 2.5, L: 80, R: 8, t: 12 },
  { I0: 1.2, L: 150, R: 50, t: 1.5 },
  { I0: 10, L: 5, R: 1, t: 3 },
  { I0: 3.5, L: 40, R: 5, t: 10 },
  { I0: 0.5, L: 400, R: 40, t: 8 },
];

const rlHeat = quantityKP({
  id: "heat-from-a-decaying-rl-current",
  title: t("The heat from a decaying RL current", "RL 电路中衰减电流产生的热"),
  explanation: t(
    `Remove the battery from an RL circuit, leaving $L$ and $R$ in a loop, and the current dies away as $I = I_0e^{-t/\\tau}$, $\\tau = \\frac{L}{R}$. The inductor's energy, $\\frac{1}{2}LI_0^{2}$, is turned into heat in the resistor. The heat in the first time $t$ is
$$Q = \\int_0^{t}I^{2}R\\,dt' = \\frac{1}{2}LI_0^{2}\\left(1 - e^{-2t/\\tau}\\right).$$
The energy goes as $I^{2}$, so it falls twice as fast as the current: the energy has the time constant $\\frac{\\tau}{2}$.

> **Watch out.** The power $I^{2}R$ falls with the current, so the heat is not $I_0^{2}Rt$. And because it goes as $I^{2}$, the exponent is $-\\frac{2t}{\\tau}$, not $-\\frac{t}{\\tau}$.`,
    `把 RL 电路的电池撤去，只留下 $L$ 与 $R$ 组成回路，电流按 $I = I_0e^{-t/\\tau}$ 衰减，$\\tau = \\frac{L}{R}$。电感的能量 $\\frac{1}{2}LI_0^{2}$ 在电阻中变成热。最初一段时间 $t$ 内产生的热为
$$Q = \\int_0^{t}I^{2}R\\,dt' = \\frac{1}{2}LI_0^{2}\\left(1 - e^{-2t/\\tau}\\right)$$
能量与 $I^{2}$ 成正比，所以它比电流衰减得快一倍：能量的时间常数为 $\\frac{\\tau}{2}$。

> **注意。** 功率 $I^{2}R$ 随电流减小，所以热量不是 $I_0^{2}Rt$。又因为它与 $I^{2}$ 成正比，指数是 $-\\frac{2t}{\\tau}$，不是 $-\\frac{t}{\\tau}$。`,
  ),
  cases: decayCases,
  make(c) {
    const tau = c.L / c.R;
    const U0 = 0.5 * (c.L / 1000) * c.I0 ** 2 * 1000;
    const Q = U0 * (1 - Math.exp((-2 * c.t) / tau));
    return {
      prompt: t(
        `A steady current of $${c.I0}\\ \\mathrm{A}$ flows through a $${c.L}\\ \\mathrm{mH}$ inductor. At $t = 0$ the battery is replaced by a wire, leaving the inductor in a loop with a $${c.R}\\ \\Omega$ resistor. How much heat is produced in the resistor during the first $${c.t}\\ \\mathrm{ms}$?`,
        `$${c.L}\\ \\mathrm{mH}$ 的电感中通有 $${c.I0}\\ \\mathrm{A}$ 的恒定电流。$t = 0$ 时用导线代替电池，电感与 $${c.R}\\ \\Omega$ 的电阻组成回路。最初 $${c.t}\\ \\mathrm{ms}$ 内电阻中产生多少热？`,
      ),
      answer: fq(Q),
      unit: "mJ",
      mistakes: [
        {
          value: fq(U0 * (1 - Math.exp(-c.t / tau))),
          why: t(
            "The heat goes as $I^2$, so the exponent is $-\\frac{2t}{\\tau}$.",
            "热与 $I^2$ 成正比，所以指数是 $-\\frac{2t}{\\tau}$。",
          ),
        },
        {
          value: fq(c.I0 ** 2 * c.R * c.t),
          why: t("The current, and so the power $I^2R$, falls as time goes on.", "电流在减小，功率 $I^2R$ 也随之减小。"),
        },
        {
          value: fq(U0),
          why: t(
            "That is all the inductor's energy, which is released only over a long time.",
            "这是电感的全部能量，要经过很长时间才全部释放。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$\\tau = \\frac{L}{R} = ${sh(tau)}\\ \\mathrm{ms}$ and the inductor starts with $\\frac{1}{2}LI_0^{2} = \\frac{1}{2} \\times ${sh(c.L / 1000)} \\times ${c.I0}^{2} = ${sh(U0)}\\ \\mathrm{mJ}$.\n\n$Q = \\frac{1}{2}LI_0^{2}\\left(1 - e^{-2t/\\tau}\\right) = ${sh(U0)} \\times \\left(1 - e^{-${sh((2 * c.t) / tau)}}\\right) \\approx ${qty(fq(Q), "mJ")}$.`,
          `$\\tau = \\frac{L}{R} = ${sh(tau)}\\ \\mathrm{ms}$，电感开始时储能 $\\frac{1}{2}LI_0^{2} = \\frac{1}{2} \\times ${sh(c.L / 1000)} \\times ${c.I0}^{2} = ${sh(U0)}\\ \\mathrm{mJ}$。\n\n$Q = \\frac{1}{2}LI_0^{2}\\left(1 - e^{-2t/\\tau}\\right) = ${sh(U0)} \\times \\left(1 - e^{-${sh((2 * c.t) / tau)}}\\right) \\approx ${qty(fq(Q), "mJ")}$。`,
        ),
        t(
          `By energy: the current is then $I_0e^{-t/\\tau} = ${sh(c.I0 * Math.exp(-c.t / tau))}\\ \\mathrm{A}$, so the inductor still holds $${sh(0.5 * c.L * (c.I0 * Math.exp(-c.t / tau)) ** 2)}\\ \\mathrm{mJ}$; the $${sh(U0)}\\ \\mathrm{mJ}$ it had, less this, is the same heat. ✓`,
          `用能量检验：此时电流为 $I_0e^{-t/\\tau} = ${sh(c.I0 * Math.exp(-c.t / tau))}\\ \\mathrm{A}$，电感还储存 $${sh(0.5 * c.L * (c.I0 * Math.exp(-c.t / tau)) ** 2)}\\ \\mathrm{mJ}$；原有的 $${sh(U0)}\\ \\mathrm{mJ}$ 减去它，正是这些热。✓`,
        ),
      ),
    };
  },
});

/** rlCircuitsInTime is the topic of RL currents in time: the rate of change, the time to reach a value, and the heat as the current decays. */
export const rlCircuitsInTime: TopicDef = {
  id: "rl-circuits-in-time",
  title: t("RL Circuits in Time", "RL 电路随时间的变化"),
  summary: t(
    "Follow an RL circuit in time: the rate dI/dt = (ε/L)e^(−t/τ), the time to reach a current, and the heat ½LI₀²(1 − e^(−2t/τ)) as the current dies away.",
    "跟踪 RL 电路随时间的变化：变化率 dI/dt = (ε/L)e^(−t/τ)、电流达到某值的时间，以及电流衰减时产生的热 ½LI₀²(1 − e^(−2t/τ))。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["inductors-just-after-switching"],
  encompasses: [],
  intro: t(
    `An inductor slows every change of current, so after a switch is thrown the current in an RL circuit creeps exponentially towards its new value, with the time constant $\\tau = \\frac{L}{R}$. Here we ask the questions that need the whole curve: how fast the current is changing at a moment, when it reaches a value, and how the inductor's energy leaves as heat.`,
    `电感阻碍电流的每一次变化，所以开关切换后，RL 电路中的电流以时间常数 $\\tau = \\frac{L}{R}$ 按指数规律逐渐趋向新值。本课提出需要整条曲线才能回答的问题：某一时刻电流变化多快，何时达到某个值，电感的能量又是怎样以热的形式离开的。`,
  ),
  knowledgePoints: [rlRate, rlTime, rlHeat],
};

// LC circuits in time

/** LCCase is an inductor of L millihenries across a capacitor of C microfarads first charged with Q0 microcoulombs; t is a time in ms and q a charge in µC. */
interface LCCase {
  readonly L: number;
  readonly C: number;
  readonly Q0: number;
  readonly t: number;
  readonly q: number;
}

const lcCases: readonly LCCase[] = [
  { L: 10, C: 4, Q0: 40, t: 0.1, q: 20 },
  { L: 25, C: 1, Q0: 15, t: 0.2, q: 5 },
  { L: 50, C: 2, Q0: 30, t: 0.5, q: 12 },
  { L: 4, C: 9, Q0: 90, t: 0.15, q: 60 },
  { L: 100, C: 10, Q0: 50, t: 2, q: 10 },
  { L: 20, C: 5, Q0: 25, t: 0.4, q: 18 },
  { L: 1, C: 25, Q0: 100, t: 0.08, q: 75 },
  { L: 40, C: 0.5, Q0: 8, t: 0.25, q: 3 },
  { L: 16, C: 16, Q0: 64, t: 0.9, q: 16 },
  { L: 80, C: 2, Q0: 20, t: 0.3, q: 15 },
  { L: 5, C: 20, Q0: 60, t: 0.45, q: 40 },
  { L: 36, C: 4, Q0: 48, t: 1.2, q: 24 },
];

const lcOmega = (c: LCCase) => 1 / Math.sqrt((c.L / 1000) * (c.C * 1e-6));

const lcPrompt = (c: LCCase, en: string, zh: string) =>
  t(
    `A $${c.C}\\ \\mu\\mathrm{F}$ capacitor charged with $${c.Q0}\\ \\mu\\mathrm{C}$ is connected at $t = 0$ across a $${c.L}\\ \\mathrm{mH}$ inductor; the circuit has no resistance. ${en}`,
    `带电 $${c.Q0}\\ \\mu\\mathrm{C}$ 的 $${c.C}\\ \\mu\\mathrm{F}$ 电容器在 $t = 0$ 时接到 $${c.L}\\ \\mathrm{mH}$ 的电感两端，电路电阻不计。${zh}`,
  );

const lcCharge = quantityKP({
  id: "charge-on-an-lc-capacitor-at-a-time",
  title: t("The charge on an LC capacitor at a time", "LC 电路中电容器在某时刻的电荷"),
  explanation: t(
    `Round an LC loop, $L\\frac{d^{2}q}{dt^{2}} + \\frac{q}{C} = 0$, the equation of simple harmonic motion. A capacitor that starts full, with $q = Q_0$ and no current, follows
$$q = Q_0\\cos\\omega t, \\qquad \\omega = \\frac{1}{\\sqrt{LC}}.$$
The charge swings from $+Q_0$ through zero to $-Q_0$ (the other plate positive) and back, with period $T = \\frac{2\\pi}{\\omega}$.

> **Watch out.** $\\omega t$ is in **radians**: set the calculator to radians. And $\\omega = \\frac{1}{\\sqrt{LC}}$ is the angular frequency, not the frequency $f = \\frac{\\omega}{2\\pi}$.`,
    `沿 LC 回路，$L\\frac{d^{2}q}{dt^{2}} + \\frac{q}{C} = 0$，这正是简谐运动的方程。电容器开始时充满电，$q = Q_0$，没有电流，于是
$$q = Q_0\\cos\\omega t, \\qquad \\omega = \\frac{1}{\\sqrt{LC}}$$
电荷从 $+Q_0$ 经过零变到 $-Q_0$（另一块极板带正电），再变回来，周期 $T = \\frac{2\\pi}{\\omega}$。

> **注意。** $\\omega t$ 的单位是**弧度**：计算器要设为弧度模式。$\\omega = \\frac{1}{\\sqrt{LC}}$ 是角频率，不是频率 $f = \\frac{\\omega}{2\\pi}$。`,
  ),
  cases: lcCases,
  make(c) {
    const w = lcOmega(c);
    const ph = (w * c.t) / 1000;
    const q = c.Q0 * Math.cos(ph);
    return {
      prompt: lcPrompt(
        c,
        `What is the charge on the plate that was positive at first, at $t = ${c.t}\\ \\mathrm{ms}$? Give a negative answer if that plate is then negative.`,
        `$t = ${c.t}\\ \\mathrm{ms}$ 时，开始带正电的那块极板上的电荷是多少？若此时该极板带负电，答案取负值。`,
      ),
      answer: fq(q),
      unit: MICRO_C,
      mistakes: [
        { value: fq(c.Q0 * Math.cos(deg(ph))), why: t("$\\omega t$ is in radians, not degrees.", "$\\omega t$ 的单位是弧度，不是度。") },
        {
          value: fq(c.Q0 * Math.sin(ph)),
          why: t(
            "The capacitor starts full, so the charge goes as $\\cos\\omega t$, not $\\sin\\omega t$.",
            "电容器开始时充满电，所以电荷按 $\\cos\\omega t$ 变化，不是 $\\sin\\omega t$。",
          ),
        },
        {
          value: fq(c.Q0 * Math.cos(ph / (2 * Math.PI))),
          why: t(
            "$\\frac{1}{\\sqrt{LC}}$ is the angular frequency $\\omega$; use $\\omega t$ directly.",
            "$\\frac{1}{\\sqrt{LC}}$ 就是角频率 $\\omega$，直接用 $\\omega t$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$\\omega = \\frac{1}{\\sqrt{LC}} = \\frac{1}{\\sqrt{${sh(c.L / 1000)} \\times ${sci(c.C, -6)}}} = ${sh(w)}\\ \\mathrm{rad/s}$, so $\\omega t = ${sh(w)} \\times ${sh(c.t / 1000)} = ${sh(ph)}\\ \\mathrm{rad}$.\n\n$q = Q_0\\cos\\omega t = ${c.Q0} \\times \\cos ${sh(ph)} \\approx ${qty(fq(q), MICRO_C)}$.`,
          `$\\omega = \\frac{1}{\\sqrt{LC}} = \\frac{1}{\\sqrt{${sh(c.L / 1000)} \\times ${sci(c.C, -6)}}} = ${sh(w)}\\ \\mathrm{rad/s}$，所以 $\\omega t = ${sh(w)} \\times ${sh(c.t / 1000)} = ${sh(ph)}\\ \\mathrm{rad}$。\n\n$q = Q_0\\cos\\omega t = ${c.Q0} \\times \\cos ${sh(ph)} \\approx ${qty(fq(q), MICRO_C)}$。`,
        ),
        t(
          `The period is $T = \\frac{2\\pi}{\\omega} = ${sh((2 * Math.PI * 1000) / w)}\\ \\mathrm{ms}$, so $t$ is $${sh((c.t * w) / (2 * Math.PI * 1000))}$ of a period. The charge is ${q > 0 ? "positive" : "negative"}, as it should be ${q > 0 ? "before a quarter period or after three quarters" : "between a quarter and three quarters of a period"}. ✓`,
          `周期 $T = \\frac{2\\pi}{\\omega} = ${sh((2 * Math.PI * 1000) / w)}\\ \\mathrm{ms}$，所以 $t$ 是周期的 $${sh((c.t * w) / (2 * Math.PI * 1000))}$。电荷为${q > 0 ? "正" : "负"}，${q > 0 ? "在四分之一周期之前或四分之三周期之后" : "在四分之一到四分之三周期之间"}理应如此。✓`,
        ),
      ),
    };
  },
});

const lcCurrent = quantityKP({
  id: "current-in-an-lc-circuit-at-a-time",
  title: t("The current in an LC circuit at a time", "LC 电路在某时刻的电流"),
  explanation: t(
    `Differentiating $q = Q_0\\cos\\omega t$ gives the current,
$$I = \\frac{dq}{dt} = -\\omega Q_0\\sin\\omega t,$$
whose size is $\\omega Q_0|\\sin\\omega t|$. The current is a quarter period behind the charge: it is zero when the capacitor is full and greatest, $\\omega Q_0$, when the capacitor is empty and all the energy is in the inductor.

> **Watch out.** The current goes as $\\sin\\omega t$ when the charge goes as $\\cos\\omega t$: the current is greatest when the charge is zero, not when it is largest.`,
    `对 $q = Q_0\\cos\\omega t$ 求导得电流
$$I = \\frac{dq}{dt} = -\\omega Q_0\\sin\\omega t$$
其大小为 $\\omega Q_0|\\sin\\omega t|$。电流比电荷落后四分之一周期：电容器充满时电流为零；电容器放空、能量全部在电感中时电流最大，为 $\\omega Q_0$。

> **注意。** 电荷按 $\\cos\\omega t$ 变化时，电流按 $\\sin\\omega t$ 变化：电流在电荷为零时最大，而不是在电荷最大时。`,
  ),
  cases: lcCases,
  make(c) {
    const w = lcOmega(c);
    const ph = (w * c.t) / 1000;
    const Imax = w * c.Q0 * 1e-3;
    const I = Imax * Math.abs(Math.sin(ph));
    return {
      prompt: lcPrompt(c, `What is the size of the current at $t = ${c.t}\\ \\mathrm{ms}$?`, `$t = ${c.t}\\ \\mathrm{ms}$ 时电流是多大？`),
      answer: fq(I),
      unit: "mA",
      mistakes: [
        {
          value: fq(Imax * Math.abs(Math.cos(ph))),
          why: t(
            "The current is zero at the start, when the capacitor is full: it goes as $\\sin\\omega t$.",
            "开始时电容器充满，电流为零：电流按 $\\sin\\omega t$ 变化。",
          ),
        },
        {
          value: fq(Imax),
          why: t(
            "$\\omega Q_0$ is the greatest current, reached only when the capacitor is empty.",
            "$\\omega Q_0$ 是最大电流，只在电容器放空时达到。",
          ),
        },
        {
          value: fq(Imax * Math.abs(Math.sin(deg(ph)))),
          why: t("$\\omega t$ is in radians, not degrees.", "$\\omega t$ 的单位是弧度，不是度。"),
        },
      ],
      solution: withCheck(
        t(
          `$\\omega = \\frac{1}{\\sqrt{LC}} = ${sh(w)}\\ \\mathrm{rad/s}$, so $\\omega t = ${sh(ph)}\\ \\mathrm{rad}$ and $\\omega Q_0 = ${sh(w)} \\times ${sci(c.Q0, -6)} = ${sh(Imax)}\\ \\mathrm{mA}$.\n\n$|I| = \\omega Q_0|\\sin\\omega t| = ${sh(Imax)} \\times |\\sin ${sh(ph)}| \\approx ${qty(fq(I), "mA")}$.`,
          `$\\omega = \\frac{1}{\\sqrt{LC}} = ${sh(w)}\\ \\mathrm{rad/s}$，所以 $\\omega t = ${sh(ph)}\\ \\mathrm{rad}$，$\\omega Q_0 = ${sh(w)} \\times ${sci(c.Q0, -6)} = ${sh(Imax)}\\ \\mathrm{mA}$。\n\n$|I| = \\omega Q_0|\\sin\\omega t| = ${sh(Imax)} \\times |\\sin ${sh(ph)}| \\approx ${qty(fq(I), "mA")}$。`,
        ),
        t(
          `Energy is conserved: $\\frac{q^{2}}{2C} + \\frac{1}{2}LI^{2}$ with $q = ${sh(c.Q0 * Math.cos(ph))}\\ \\mu\\mathrm{C}$ gives $${sh((c.Q0 * Math.cos(ph)) ** 2 / (2 * c.C) + 0.5 * c.L * (I / 1000) ** 2 * 1000)}\\ \\mu\\mathrm{J}$, equal to the $\\frac{Q_0^{2}}{2C} = ${sh(c.Q0 ** 2 / (2 * c.C))}\\ \\mu\\mathrm{J}$ at the start. ✓`,
          `能量守恒：取 $q = ${sh(c.Q0 * Math.cos(ph))}\\ \\mu\\mathrm{C}$，$\\frac{q^{2}}{2C} + \\frac{1}{2}LI^{2} = ${sh((c.Q0 * Math.cos(ph)) ** 2 / (2 * c.C) + 0.5 * c.L * (I / 1000) ** 2 * 1000)}\\ \\mu\\mathrm{J}$，等于开始时的 $\\frac{Q_0^{2}}{2C} = ${sh(c.Q0 ** 2 / (2 * c.C))}\\ \\mu\\mathrm{J}$。✓`,
        ),
      ),
    };
  },
});

const lcFirstTime = quantityKP({
  id: "first-time-an-lc-capacitor-reaches-a-charge",
  title: t("When an LC capacitor first reaches a charge", "LC 电路中电容器首次达到某电荷的时刻"),
  explanation: t(
    `To find when the charge $q = Q_0\\cos\\omega t$ first falls to a value $q_1$ between $0$ and $Q_0$, solve
$$\\cos\\omega t = \\frac{q_1}{Q_0} \\quad\\Longrightarrow\\quad t = \\frac{1}{\\omega}\\arccos\\frac{q_1}{Q_0},$$
taking the arccosine in radians, between $0$ and $\\frac{\\pi}{2}$ here. Half the charge is first reached at $\\omega t = \\frac{\\pi}{3}$, a sixth of a period.

> **Watch out.** The charge falls along a cosine, not a straight line: half the charge is gone after a sixth of a period, not after an eighth. And the capacitor starts full, so use $\\arccos$, not $\\arcsin$.`,
    `要求电荷 $q = Q_0\\cos\\omega t$ 何时首次降到 $0$ 与 $Q_0$ 之间的某值 $q_1$，就解
$$\\cos\\omega t = \\frac{q_1}{Q_0} \\quad\\Longrightarrow\\quad t = \\frac{1}{\\omega}\\arccos\\frac{q_1}{Q_0}$$
反余弦取弧度，这里在 $0$ 到 $\\frac{\\pi}{2}$ 之间。电荷首次减半时 $\\omega t = \\frac{\\pi}{3}$，即六分之一周期。

> **注意。** 电荷按余弦曲线而不是直线减小：减半需要六分之一周期，而不是八分之一。电容器开始时充满电，所以用 $\\arccos$，不是 $\\arcsin$。`,
  ),
  cases: lcCases,
  make(c) {
    const w = lcOmega(c);
    const f = c.q / c.Q0;
    const time = (Math.acos(f) / w) * 1000;
    const T = ((2 * Math.PI) / w) * 1000;
    return {
      prompt: lcPrompt(
        c,
        `When does the charge on the capacitor first fall to $${c.q}\\ \\mu\\mathrm{C}$?`,
        `电容器上的电荷何时首次降到 $${c.q}\\ \\mu\\mathrm{C}$？`,
      ),
      answer: fq(time),
      unit: "ms",
      mistakes: [
        {
          value: fq((Math.asin(f) / w) * 1000),
          why: t(
            "The capacitor starts full, so $q = Q_0\\cos\\omega t$: use $\\arccos$.",
            "电容器开始时充满，$q = Q_0\\cos\\omega t$：要用 $\\arccos$。",
          ),
        },
        {
          value: fq((1 - f) * (T / 4)),
          why: t(
            "The charge falls along a cosine, not a straight line, during the first quarter period.",
            "在最初四分之一周期内，电荷按余弦曲线减小，而不是沿直线。",
          ),
        },
        {
          value: fq((Math.acos(f) / (w / (2 * Math.PI))) * 1000),
          why: t(
            "Divide by the angular frequency $\\omega = \\frac{1}{\\sqrt{LC}}$, not by $f = \\frac{\\omega}{2\\pi}$.",
            "要除以角频率 $\\omega = \\frac{1}{\\sqrt{LC}}$，而不是 $f = \\frac{\\omega}{2\\pi}$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$\\omega = \\frac{1}{\\sqrt{LC}} = ${sh(w)}\\ \\mathrm{rad/s}$, and $\\cos\\omega t = \\frac{${c.q}}{${c.Q0}} = ${sh(f)}$, so $\\omega t = \\arccos ${sh(f)} = ${sh(Math.acos(f))}\\ \\mathrm{rad}$.\n\n$t = \\frac{${sh(Math.acos(f))}}{${sh(w)}} \\approx ${qty(fq(time), "ms")}$.`,
          `$\\omega = \\frac{1}{\\sqrt{LC}} = ${sh(w)}\\ \\mathrm{rad/s}$，$\\cos\\omega t = \\frac{${c.q}}{${c.Q0}} = ${sh(f)}$，所以 $\\omega t = \\arccos ${sh(f)} = ${sh(Math.acos(f))}\\ \\mathrm{rad}$。\n\n$t = \\frac{${sh(Math.acos(f))}}{${sh(w)}} \\approx ${qty(fq(time), "ms")}$。`,
        ),
        t(
          `The capacitor is first empty after a quarter period, $\\frac{T}{4} = ${sh(T / 4)}\\ \\mathrm{ms}$; the charge is still positive, so the time must be shorter than that, and it is. ✓`,
          `电容器在四分之一周期 $\\frac{T}{4} = ${sh(T / 4)}\\ \\mathrm{ms}$ 时首次放空；此时电荷仍为正，所以时间应比它短，确实如此。✓`,
        ),
      ),
    };
  },
});

/** lcCircuitsInTime is the topic of an LC circuit in time: the charge and current at a moment, and when a charge is first reached. */
export const lcCircuitsInTime: TopicDef = {
  id: "lc-circuits-in-time",
  title: t("LC Circuits in Time", "LC 电路随时间的变化"),
  summary: t(
    "Follow an LC circuit in time: the charge Q₀ cos ωt and the current ωQ₀ sin ωt at a moment, and the first time a charge is reached.",
    "跟踪 LC 电路随时间的变化：某时刻的电荷 Q₀ cos ωt 与电流 ωQ₀ sin ωt，以及首次达到某电荷的时刻。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["lc-and-rlc-circuits"],
  encompasses: [],
  intro: t(
    `An LC circuit is an oscillator: the charge on its capacitor obeys the same equation as a mass on a spring, with $L$ playing the mass and $\\frac{1}{C}$ the stiffness. Knowing $\\omega = \\frac{1}{\\sqrt{LC}}$, we can follow the oscillation through time: the charge and the current at any moment, and when the charge reaches a given value.`,
    `LC 电路是一个振荡器：电容器上电荷满足的方程与弹簧振子相同，$L$ 相当于质量，$\\frac{1}{C}$ 相当于劲度系数。知道了 $\\omega = \\frac{1}{\\sqrt{LC}}$，就能跟踪振荡随时间的变化：任一时刻的电荷和电流，以及电荷何时达到给定值。`,
  ),
  knowledgePoints: [lcCharge, lcCurrent, lcFirstTime],
};
