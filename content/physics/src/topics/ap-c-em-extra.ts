import type { Figure, KnowledgePointDef, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { Point } from "@ga/subject-math";
import { Q } from "@ga/subject-math";
import type { CircuitPart, GraphMark, GraphView } from "@ga/subject-physics";
import { circuit, graph, qty, quantityProblem, show } from "@ga/subject-physics";
import { withCheck } from "./sound.ts";

const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });
const n = (x: number | string) => Q.parse(String(x));
const r2 = (x: number) => Math.round(x * 100) / 100;
const svg = (w: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" font-size="13" text-anchor="middle">${body}</svg>`;
const label = (x: number, y: number, s: string, anchor = "middle") =>
  `<text x="${r2(x)}" y="${r2(y)}" stroke="none" fill="currentColor" text-anchor="${anchor}">${s}</text>`;
const arrowHead = (x: number, y: number, dx: number, dy: number) => {
  const len = Math.hypot(dx, dy) || 1;
  const [ux, uy] = [dx / len, dy / len];
  const back: Point = [x - ux * 8, y - uy * 8];
  return `<polygon points="${r2(x)},${r2(y)} ${r2(back[0] - uy * 3.5)},${r2(back[1] + ux * 3.5)} ${r2(back[0] + uy * 3.5)},${r2(back[1] - ux * 3.5)}" fill="currentColor" stroke="none"/>`;
};

/** fq reads a floating-point result as an exact Q kept to six significant figures, for values of any size. */
const fq = (x: number): Q => {
  if (x === 0) return Q.zero;
  const e = Math.floor(Math.log10(Math.abs(x))) - 5;
  const m = Q.of(Math.round(x / 10 ** e));
  return e >= 0 ? m.mul(Q.of(10).pow(e)) : m.div(Q.of(10).pow(-e));
};

/** sci writes a mantissa and a power of ten as LaTeX, such as "2.5 \times 10^{-6}". */
const sci = (m: number, e: number) => (e === 0 ? `${m}` : `${m} \\times 10^{${e}}`);

const K = 9e9;
const EPS = 8.85e-12;
const MU = 4 * Math.PI * 1e-7;
const G = 9.8;

/** Element is a capacitor or an inductor drawn on the straight wire from `from` to `to`, on the grid of `circuit`. */
interface Element {
  readonly kind: "capacitor" | "inductor";
  readonly from: Point;
  readonly to: Point;
  readonly label?: string;
}

/** drawCircuit draws a circuit whose elements may include capacitors and inductors, which `circuit` does not draw itself. */
const drawCircuit = (parts: readonly (CircuitPart | Element)[], dots: readonly Point[] = []): string => {
  const plain: CircuitPart[] = [];
  const extra: string[] = [];
  for (const p of parts) {
    if (p.kind !== "capacitor" && p.kind !== "inductor") {
      plain.push(p as CircuitPart);
      continue;
    }
    const gap = p.kind === "capacitor" ? 5 / 60 : 24 / 60;
    const mid: Point = [(p.from[0] + p.to[0]) / 2, (p.from[1] + p.to[1]) / 2];
    const across = p.from[1] === p.to[1];
    const d: Point = across ? [Math.sign(p.to[0] - p.from[0]), 0] : [0, Math.sign(p.to[1] - p.from[1])];
    plain.push(
      { kind: "wire", from: p.from, to: [mid[0] - d[0] * gap, mid[1] - d[1] * gap] },
      { kind: "wire", from: [mid[0] + d[0] * gap, mid[1] + d[1] * gap], to: p.to },
    );
    const [cx, cy] = [36 + 60 * mid[0], 36 + 60 * mid[1]];
    if (p.kind === "capacitor") {
      extra.push(
        across
          ? `<path d="M${r2(cx - 5)} ${r2(cy - 13)} V${r2(cy + 13)} M${r2(cx + 5)} ${r2(cy - 13)} V${r2(cy + 13)}" stroke-width="2"/>`
          : `<path d="M${r2(cx - 13)} ${r2(cy - 5)} H${r2(cx + 13)} M${r2(cx - 13)} ${r2(cy + 5)} H${r2(cx + 13)}" stroke-width="2"/>`,
      );
    } else {
      const bumps = [0, 1, 2, 3].map(() => "a6 6 0 0 1 0 12").join(" ");
      extra.push(
        across
          ? `<path d="M${r2(cx - 24)} ${r2(cy)} ${[0, 1, 2, 3].map(() => "a6 6 0 0 1 12 0").join(" ")}" stroke-width="2"/>`
          : `<path d="M${r2(cx)} ${r2(cy - 24)} ${bumps}" stroke-width="2"/>`,
      );
    }
    if (p.label) extra.push(across ? label(cx, cy - 19, p.label) : label(cx + 19, cy + 4.5, p.label, "start"));
  }
  return circuit({ parts: plain, dots }).replace("</svg>", `${extra.join("")}</svg>`);
};

const lineMark = (points: readonly Point[], accent = true): GraphMark => ({ kind: "line", points, accent });
const plot = (view: GraphView, marks: readonly GraphMark[]) => graph(view, marks);

// Fields of arcs and nonuniform rods

const arcCases: readonly { readonly Q: number; readonly R: number; readonly phi: number }[] = [
  { Q: 20, R: 10, phi: 180 },
  { Q: 12, R: 5, phi: 90 },
  { Q: 30, R: 20, phi: 120 },
  { Q: 8, R: 4, phi: 60 },
  { Q: 50, R: 25, phi: 180 },
  { Q: 15, R: 10, phi: 90 },
  { Q: 40, R: 20, phi: 270 },
  { Q: 10, R: 5, phi: 120 },
  { Q: 25, R: 10, phi: 60 },
  { Q: 6, R: 3, phi: 180 },
  { Q: 18, R: 6, phi: 90 },
  { Q: 36, R: 12, phi: 240 },
];

/** arcFigure draws a charged arc of angle phi degrees, symmetric about the upward direction, with P at its centre. */
const arcFigure = (c: (typeof arcCases)[number]) => {
  const [cx, cy, R] = [120, 115, 75];
  const a1 = ((90 - c.phi / 2) * Math.PI) / 180;
  const a2 = ((90 + c.phi / 2) * Math.PI) / 180;
  const p = (a: number): Point => [r2(cx + R * Math.cos(a)), r2(cy - R * Math.sin(a))];
  const [s, e] = [p(a1), p(a2)];
  const am = ((90 + c.phi / 4) * Math.PI) / 180;
  const body = [
    `<path d="M${s[0]} ${s[1]} A${R} ${R} 0 ${c.phi > 180 ? 1 : 0} 0 ${e[0]} ${e[1]}" stroke-width="3"/>`,
    `<path d="M${cx} ${cy} L${s[0]} ${s[1]} M${cx} ${cy} L${e[0]} ${e[1]}" stroke-dasharray="4 3" stroke-width="1"/>`,
    `<path d="M${r2(cx + 18 * Math.cos(a1))} ${r2(cy - 18 * Math.sin(a1))} A18 18 0 ${c.phi > 180 ? 1 : 0} 0 ${r2(cx + 18 * Math.cos(a2))} ${r2(cy - 18 * Math.sin(a2))}" stroke-width="1"/>`,
    `<circle cx="${cx}" cy="${cy}" r="2.5" fill="currentColor" stroke="none"/>`,
    label(cx, cy + 20, "P"),
    label(r2(cx + 32 * Math.cos(Math.PI / 2)), r2(cy - 32 * Math.sin(Math.PI / 2) + 4), "φ"),
    label(r2((cx + s[0]) / 2 + 13 * Math.sin(a1)), r2((cy + s[1]) / 2 + 13 * Math.cos(a1) + 4), "R"),
    label(r2(cx + (R + 16) * Math.cos(am)), r2(cy - (R + 16) * Math.sin(am) + 4), "+Q"),
  ].join("");
  return fig(
    svg(240, 210, body),
    `A thin arc of radius R and angle φ = ${c.phi}°, carrying charge +Q spread evenly, with P at its centre.`,
    `半径为 R、圆心角 φ = ${c.phi}° 的细圆弧，均匀带电 +Q，P 为圆心。`,
  );
};

const fieldOfArc: KnowledgePointDef = {
  id: "field-at-the-centre-of-a-charged-arc",
  title: t("The field at the centre of a charged arc", "带电圆弧圆心处的电场"),
  explanation: t(
    `Cut an arc of radius $R$ into pieces $dq = \\lambda R\\,d\\theta$, where $\\lambda = \\frac{Q}{R\\varphi}$ and $\\varphi$ is the angle of the arc in radians. Every piece is the same distance $R$ from the centre, and by symmetry only the components along the arc's line of symmetry survive:
$$E = \\int_{-\\varphi/2}^{\\varphi/2} \\frac{k\\lambda R\\,d\\theta}{R^{2}}\\cos\\theta = \\frac{2k\\lambda}{R}\\sin\\frac{\\varphi}{2}.$$
For a semicircle, $\\varphi = \\pi$ and $E = \\frac{2k\\lambda}{R}$; for a whole ring, $E = 0$. The field points away from the middle of the arc for positive charge.

> **Watch out.** The pieces are all at distance $R$, but their fields point in different directions: $\\frac{kQ}{R^{2}}$ is too big except for a very short arc. Use the angle in **radians** in $\\lambda = \\frac{Q}{R\\varphi}$.`,
    `把半径为 $R$ 的圆弧分成小段 $dq = \\lambda R\\,d\\theta$，其中 $\\lambda = \\frac{Q}{R\\varphi}$，$\\varphi$ 为圆弧所对的圆心角（弧度）。各小段到圆心的距离都是 $R$，由对称性只有沿圆弧对称轴的分量保留下来：
$$E = \\int_{-\\varphi/2}^{\\varphi/2} \\frac{k\\lambda R\\,d\\theta}{R^{2}}\\cos\\theta = \\frac{2k\\lambda}{R}\\sin\\frac{\\varphi}{2}。$$
半圆 $\\varphi = \\pi$，$E = \\frac{2k\\lambda}{R}$；整个圆环 $E = 0$。正电荷的电场背离圆弧中点。

> **注意。** 各小段到圆心的距离都是 $R$，但它们的电场方向不同：除非圆弧很短，$\\frac{kQ}{R^{2}}$ 都偏大。$\\lambda = \\frac{Q}{R\\varphi}$ 中的角度要用**弧度**。`,
  ),
  generate(rng) {
    const c = rng.cycle(arcCases);
    const phi = (c.phi * Math.PI) / 180;
    const [Q, R] = [c.Q * 1e-9, c.R / 100];
    const lam = Q / (R * phi);
    const E = fq(((2 * K * lam) / R) * Math.sin(phi / 2));
    const point = fq((K * Q) / (R * R));
    return {
      ...quantityProblem({
        prompt: t(
          `A thin plastic arc of radius $${c.R}\\ \\mathrm{cm}$ subtends an angle of $${c.phi}^\\circ$ at its centre P and carries a charge of $${c.Q}\\ \\mathrm{nC}$ spread evenly along it. Find the size of the electric field at P. Take $k = 9.0 \\times 10^{9}\\ \\mathrm{N \\cdot m^2/C^2}$.`,
          `半径为 $${c.R}\\ \\mathrm{cm}$ 的细塑料圆弧对圆心 P 张角 $${c.phi}^\\circ$，均匀带电 $${c.Q}\\ \\mathrm{nC}$。求 P 点电场强度的大小。取 $k = 9.0 \\times 10^{9}\\ \\mathrm{N \\cdot m^2/C^2}$。`,
        ),
        answer: E,
        unit: "N/C",
        mistakes: [
          {
            value: point,
            why: t(
              "That treats the arc as a point charge; the sideways components of the pieces cancel.",
              "这是把圆弧当作点电荷；各小段的横向分量相互抵消。",
            ),
          },
          {
            value: fq(((K * lam) / R) * Math.sin(phi / 2)),
            why: t(
              "The integral of $\\cos\\theta$ from $-\\varphi/2$ to $\\varphi/2$ is $2\\sin(\\varphi/2)$: a factor 2 is missing.",
              "$\\cos\\theta$ 从 $-\\varphi/2$ 到 $\\varphi/2$ 的积分是 $2\\sin(\\varphi/2)$，少了因子 2。",
            ),
          },
        ],
        solution: withCheck(
          t(
            `$\\varphi = ${c.phi}^\\circ = ${show(fq(phi))}\\ \\mathrm{rad}$, so $\\lambda = \\frac{Q}{R\\varphi} = \\frac{${sci(c.Q, -9)}}{${show(n(c.R).div(n(100)))} \\times ${show(fq(phi))}} \\approx ${show(fq(lam))}\\ \\mathrm{C/m}$.\n\n$E = \\frac{2k\\lambda}{R}\\sin\\frac{\\varphi}{2} \\approx ${qty(E, "N/C")}$, along the arc's line of symmetry, away from the arc.`,
            `$\\varphi = ${c.phi}^\\circ = ${show(fq(phi))}\\ \\mathrm{rad}$，所以 $\\lambda = \\frac{Q}{R\\varphi} = \\frac{${sci(c.Q, -9)}}{${show(n(c.R).div(n(100)))} \\times ${show(fq(phi))}} \\approx ${show(fq(lam))}\\ \\mathrm{C/m}$。\n\n$E = \\frac{2k\\lambda}{R}\\sin\\frac{\\varphi}{2} \\approx ${qty(E, "N/C")}$，沿圆弧的对称轴，背离圆弧。`,
          ),
          t(
            `If the pieces all pointed the same way the field would be $\\frac{kQ}{R^{2}} \\approx ${show(point)}\\ \\mathrm{N/C}$; partial cancellation leaves the fraction $\\frac{2\\sin(\\varphi/2)}{\\varphi} = ${show(fq((2 * Math.sin(phi / 2)) / phi))}$ of it, which is less than 1. ✓`,
            `若各小段的电场方向都相同，电场应为 $\\frac{kQ}{R^{2}} \\approx ${show(point)}\\ \\mathrm{N/C}$；部分抵消后剩下其 $\\frac{2\\sin(\\varphi/2)}{\\varphi} = ${show(fq((2 * Math.sin(phi / 2)) / phi))}$ 倍，小于 1。✓`,
          ),
        ),
      }),
      figure: arcFigure(c),
    };
  },
};

const bisectorCases: readonly { readonly Q: number; readonly L: number; readonly d: number }[] = [
  { Q: 10, L: 6, d: 4 },
  { Q: 20, L: 8, d: 3 },
  { Q: 15, L: 12, d: 8 },
  { Q: 30, L: 10, d: 12 },
  { Q: 12, L: 16, d: 6 },
  { Q: 24, L: 18, d: 12 },
  { Q: 40, L: 24, d: 5 },
  { Q: 16, L: 30, d: 8 },
  { Q: 18, L: 16, d: 15 },
  { Q: 25, L: 14, d: 24 },
  { Q: 9, L: 40, d: 15 },
  { Q: 36, L: 10, d: 10 },
];

const fieldOnBisector: KnowledgePointDef = {
  id: "field-on-the-bisector-of-a-rod",
  title: t("The field on the perpendicular bisector of a rod", "带电棒中垂线上的电场"),
  explanation: t(
    `Put a rod of length $L$ and charge $Q$ along the $x$-axis from $-\\frac{L}{2}$ to $\\frac{L}{2}$, and a point P on the $y$-axis at distance $d$. Pieces at $x$ and $-x$ have opposite $x$-components, which cancel; their $y$-components add. With $\\lambda = \\frac{Q}{L}$,
$$E = \\int_{-L/2}^{L/2} \\frac{k\\lambda\\,dx}{d^{2} + x^{2}}\\cdot\\frac{d}{\\sqrt{d^{2} + x^{2}}} = \\frac{kQ}{d\\sqrt{d^{2} + L^{2}/4}}.$$
Far away, $d \\gg L$, it becomes $\\frac{kQ}{d^{2}}$; very close, $d \\ll L$, it becomes $\\frac{2k\\lambda}{d}$, the field of a long line.

> **Watch out.** The distance to the ends, $\\sqrt{d^{2} + L^{2}/4}$, is not the distance of every piece. Only one factor of it appears in the answer, with one factor of $d$.`,
    `把长为 $L$、电荷为 $Q$ 的棒放在 $x$ 轴上，从 $-\\frac{L}{2}$ 到 $\\frac{L}{2}$，P 点在 $y$ 轴上，距棒 $d$。位于 $x$ 与 $-x$ 的两小段，$x$ 分量相互抵消，$y$ 分量相加。取 $\\lambda = \\frac{Q}{L}$，
$$E = \\int_{-L/2}^{L/2} \\frac{k\\lambda\\,dx}{d^{2} + x^{2}}\\cdot\\frac{d}{\\sqrt{d^{2} + x^{2}}} = \\frac{kQ}{d\\sqrt{d^{2} + L^{2}/4}}。$$
很远处 $d \\gg L$，变为 $\\frac{kQ}{d^{2}}$；很近处 $d \\ll L$，变为 $\\frac{2k\\lambda}{d}$，即长直带电线的电场。

> **注意。** 到棒端的距离 $\\sqrt{d^{2} + L^{2}/4}$ 并不是每一小段的距离。答案中它只出现一次，另一个因子是 $d$。`,
  ),
  generate(rng) {
    const c = rng.cycle(bisectorCases);
    const [Q, L, d] = [c.Q * 1e-9, c.L / 100, c.d / 100];
    const end = Math.sqrt(d * d + (L * L) / 4);
    const E = fq((K * Q) / (d * end));
    const point = fq((K * Q) / (d * d));
    return quantityProblem({
      prompt: t(
        `A thin rod $${c.L}\\ \\mathrm{cm}$ long carries $${c.Q}\\ \\mathrm{nC}$ spread evenly. Point P lies on the perpendicular bisector of the rod, $${c.d}\\ \\mathrm{cm}$ from its middle. Find the size of the electric field at P. Take $k = 9.0 \\times 10^{9}\\ \\mathrm{N \\cdot m^2/C^2}$.`,
        `长 $${c.L}\\ \\mathrm{cm}$ 的细棒均匀带电 $${c.Q}\\ \\mathrm{nC}$。P 点在棒的中垂线上，距棒中点 $${c.d}\\ \\mathrm{cm}$。求 P 点电场强度的大小。取 $k = 9.0 \\times 10^{9}\\ \\mathrm{N \\cdot m^2/C^2}$。`,
      ),
      answer: E,
      unit: "N/C",
      mistakes: [
        {
          value: point,
          why: t(
            "That puts all the charge at the middle of the rod; most of it is farther away and pulls partly sideways.",
            "这是把全部电荷放在棒的中点；大部分电荷更远，而且部分方向偏斜。",
          ),
        },
        {
          value: fq((K * Q) / (end * end)),
          why: t(
            "That puts all the charge at the ends; the answer is $\\frac{kQ}{d\\sqrt{d^2 + L^2/4}}$.",
            "这是把全部电荷放在棒端；结果应为 $\\frac{kQ}{d\\sqrt{d^2 + L^2/4}}$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$\\sqrt{d^{2} + L^{2}/4} = \\sqrt{${show(fq(d))}^{2} + ${show(fq(L / 2))}^{2}} \\approx ${show(fq(end))}\\ \\mathrm{m}$.\n\n$E = \\frac{kQ}{d\\sqrt{d^{2} + L^{2}/4}} = \\frac{9.0 \\times 10^{9} \\times ${sci(c.Q, -9)}}{${show(fq(d))} \\times ${show(fq(end))}} \\approx ${qty(E, "N/C")}$, along the bisector, away from the rod.`,
          `$\\sqrt{d^{2} + L^{2}/4} = \\sqrt{${show(fq(d))}^{2} + ${show(fq(L / 2))}^{2}} \\approx ${show(fq(end))}\\ \\mathrm{m}$。\n\n$E = \\frac{kQ}{d\\sqrt{d^{2} + L^{2}/4}} = \\frac{9.0 \\times 10^{9} \\times ${sci(c.Q, -9)}}{${show(fq(d))} \\times ${show(fq(end))}} \\approx ${qty(E, "N/C")}$，沿中垂线背离棒。`,
        ),
        t(
          `The answer is the point-charge field $\\frac{kQ}{d^{2}} \\approx ${show(point)}\\ \\mathrm{N/C}$ times $\\frac{d}{\\sqrt{d^2 + L^2/4}} = ${show(fq(d / end))}$, less than 1, as it must be when the pieces are farther and slanted. ✓`,
          `结果等于点电荷电场 $\\frac{kQ}{d^{2}} \\approx ${show(point)}\\ \\mathrm{N/C}$ 乘以 $\\frac{d}{\\sqrt{d^2 + L^2/4}} = ${show(fq(d / end))}$，小于 1；各小段更远、方向又倾斜，理应如此。✓`,
        ),
      ),
    });
  },
};

const varyingRodCases: readonly { readonly A: number; readonly a: number; readonly b: number }[] = [
  { A: 50, a: 0.1, b: 0.3 },
  { A: 20, a: 0.2, b: 0.6 },
  { A: 100, a: 0.05, b: 0.25 },
  { A: 40, a: 0.1, b: 0.4 },
  { A: 80, a: 0.2, b: 0.5 },
  { A: 30, a: 0.1, b: 0.2 },
  { A: 60, a: 0.3, b: 0.9 },
  { A: 25, a: 0.5, b: 1.5 },
  { A: 120, a: 0.1, b: 0.5 },
  { A: 45, a: 0.2, b: 0.8 },
  { A: 90, a: 0.25, b: 0.5 },
  { A: 70, a: 0.1, b: 0.6 },
];

const fieldOfVaryingRod: KnowledgePointDef = {
  id: "field-of-a-rod-with-varying-density",
  title: t("The field of a rod whose charge density varies", "电荷密度变化的棒的电场"),
  explanation: t(
    `When the charge per unit length changes along a rod, $dq = \\lambda(x)\\,dx$ and the integral carries $\\lambda(x)$ inside. For a rod on the $x$-axis from $x = a$ to $x = b$ with $\\lambda = Ax$, every piece pushes a positive charge at the origin along $-x$, and
$$E = \\int_{a}^{b} \\frac{k\\,Ax\\,dx}{x^{2}} = kA\\int_{a}^{b}\\frac{dx}{x} = kA\\ln\\frac{b}{a}.$$
The total charge is $Q = \\int_a^b Ax\\,dx = \\frac{A}{2}(b^{2} - a^{2})$.

> **Watch out.** $\\lambda$ is not a constant here: keep the $x$ from $\\lambda = Ax$ inside the integral. Leaving it out gives $kA\\left(\\frac{1}{a} - \\frac{1}{b}\\right)$, which is wrong even in its units.`,
    `当棒上单位长度的电荷沿棒变化时，$dq = \\lambda(x)\\,dx$，积分中要带着 $\\lambda(x)$。棒在 $x$ 轴上从 $x = a$ 到 $x = b$，$\\lambda = Ax$，各小段对原点处正电荷的作用都沿 $-x$ 方向，
$$E = \\int_{a}^{b} \\frac{k\\,Ax\\,dx}{x^{2}} = kA\\int_{a}^{b}\\frac{dx}{x} = kA\\ln\\frac{b}{a}。$$
总电荷为 $Q = \\int_a^b Ax\\,dx = \\frac{A}{2}(b^{2} - a^{2})$。

> **注意。** 这里 $\\lambda$ 不是常量：要把 $\\lambda = Ax$ 中的 $x$ 留在积分里。漏掉它会得到 $kA\\left(\\frac{1}{a} - \\frac{1}{b}\\right)$，连单位都不对。`,
  ),
  generate(rng) {
    const c = rng.cycle(varyingRodCases);
    const A = c.A * 1e-9;
    const E = fq(K * A * Math.log(c.b / c.a));
    const Q = (A / 2) * (c.b * c.b - c.a * c.a);
    const mid = (c.a + c.b) / 2;
    return quantityProblem({
      prompt: t(
        `A thin rod lies on the $x$-axis from $x = ${c.a}\\ \\mathrm{m}$ to $x = ${c.b}\\ \\mathrm{m}$. Its charge per unit length is $\\lambda = Ax$ with $A = ${c.A}\\ \\mathrm{nC/m^2}$. Find the size of the electric field at the origin. Take $k = 9.0 \\times 10^{9}\\ \\mathrm{N \\cdot m^2/C^2}$.`,
        `细棒放在 $x$ 轴上，从 $x = ${c.a}\\ \\mathrm{m}$ 到 $x = ${c.b}\\ \\mathrm{m}$，电荷线密度 $\\lambda = Ax$，$A = ${c.A}\\ \\mathrm{nC/m^2}$。求原点处电场强度的大小。取 $k = 9.0 \\times 10^{9}\\ \\mathrm{N \\cdot m^2/C^2}$。`,
      ),
      answer: E,
      unit: "N/C",
      mistakes: [
        {
          value: fq(K * A * (1 / c.a - 1 / c.b)),
          why: t("That leaves the $x$ of $\\lambda = Ax$ out of the integral.", "这是在积分中漏掉了 $\\lambda = Ax$ 里的 $x$。"),
        },
        {
          value: fq((K * Q) / (mid * mid)),
          why: t(
            "That puts all the charge at the middle of the rod; the near pieces count for more.",
            "这是把全部电荷放在棒的中点；近处的小段作用更大。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$E = kA\\ln\\frac{b}{a} = 9.0 \\times 10^{9} \\times ${sci(c.A, -9)} \\times \\ln\\frac{${c.b}}{${c.a}} \\approx ${qty(E, "N/C")}$, along $-x$, away from the rod.`,
          `$E = kA\\ln\\frac{b}{a} = 9.0 \\times 10^{9} \\times ${sci(c.A, -9)} \\times \\ln\\frac{${c.b}}{${c.a}} \\approx ${qty(E, "N/C")}$，沿 $-x$ 方向，背离棒。`,
        ),
        t(
          `The rod carries $Q = \\frac{A}{2}(b^2 - a^2) \\approx ${show(fq(Q))}\\ \\mathrm{C}$. All of it at $b$ would give $\\frac{kQ}{b^2} \\approx ${show(fq((K * Q) / (c.b * c.b)))}\\ \\mathrm{N/C}$ and all of it at $a$ would give $\\frac{kQ}{a^2} \\approx ${show(fq((K * Q) / (c.a * c.a)))}\\ \\mathrm{N/C}$; the answer lies between. ✓`,
          `棒上电荷 $Q = \\frac{A}{2}(b^2 - a^2) \\approx ${show(fq(Q))}\\ \\mathrm{C}$。全部放在 $b$ 处得 $\\frac{kQ}{b^2} \\approx ${show(fq((K * Q) / (c.b * c.b)))}\\ \\mathrm{N/C}$，全部放在 $a$ 处得 $\\frac{kQ}{a^2} \\approx ${show(fq((K * Q) / (c.a * c.a)))}\\ \\mathrm{N/C}$；结果介于两者之间。✓`,
        ),
      ),
    });
  },
};

/** fieldsOfArcsAndNonuniformRods is the topic of fields of arcs, of rods off their axis and of rods with varying density. */
export const fieldsOfArcsAndNonuniformRods: TopicDef = {
  id: "fields-of-arcs-and-nonuniform-rods",
  title: t("Fields of Arcs and Nonuniform Rods", "圆弧与非均匀带电棒的电场"),
  summary: t(
    "Integrate the fields of the pieces of a charged arc, of a rod seen from its bisector and of a rod whose charge density varies.",
    "对带电圆弧、从中垂线看的带电棒以及电荷密度变化的棒，把各小段的电场积分相加。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electric-field-of-continuous-charge-distributions"],
  encompasses: [],
  intro: t(
    `Any charged body is a sum of point charges $dq$, and its field is $\\int k\\frac{dq}{r^2}\\hat r$. The art is choosing the piece: an angle for an arc, a length for a rod, and keeping a varying density inside the integral. Symmetry then cancels some components before any integral is done.`,
    `任何带电体都是许多点电荷 $dq$ 之和，电场为 $\\int k\\frac{dq}{r^2}\\hat r$。关键在于如何选小段：圆弧取角度，棒取长度；电荷密度变化时要把它留在积分里。积分之前，对称性往往已经让某些分量抵消。`,
  ),
  knowledgePoints: [fieldOfArc, fieldOnBisector, fieldOfVaryingRod],
};

// Gauss's law with nonuniform density

const ballChargeCases: readonly { readonly p: 1 | 2; readonly A: number; readonly R: number }[] = [
  { p: 1, A: 5, R: 0.2 },
  { p: 2, A: 10, R: 0.3 },
  { p: 1, A: 8, R: 0.5 },
  { p: 2, A: 4, R: 0.5 },
  { p: 1, A: 20, R: 0.1 },
  { p: 2, A: 50, R: 0.2 },
  { p: 1, A: 3, R: 0.4 },
  { p: 2, A: 6, R: 0.4 },
  { p: 1, A: 12, R: 0.3 },
  { p: 2, A: 20, R: 0.25 },
  { p: 1, A: 6, R: 0.6 },
  { p: 2, A: 15, R: 0.1 },
];

const rhoText = (p: 1 | 2) => (p === 1 ? "\\rho = Ar" : "\\rho = Ar^{2}");
const aUnit = (p: 1 | 2) => (p === 1 ? "\\mu\\mathrm{C/m^4}" : "\\mu\\mathrm{C/m^5}");

const chargeInBall: KnowledgePointDef = {
  id: "charge-in-a-ball-of-varying-density",
  title: t("The charge in a ball of varying density", "电荷密度变化的球内的电荷"),
  explanation: t(
    `When the charge density $\\rho$ of a ball depends on the distance $r$ from its centre, cut the ball into thin shells. A shell of radius $r$ and thickness $dr$ has volume $4\\pi r^{2}\\,dr$, so
$$Q(r) = \\int_0^r \\rho(r')\\,4\\pi r'^{2}\\,dr'.$$
For $\\rho = Ar$, $Q(r) = \\pi A r^{4}$; for $\\rho = Ar^{2}$, $Q(r) = \\frac{4}{5}\\pi A r^{5}$.

> **Watch out.** $\\rho$ times the whole volume, $\\rho(R)\\cdot\\frac{4}{3}\\pi R^{3}$, only works for a constant density. And the volume of a shell is $4\\pi r^{2}\\,dr$, not $dr$.`,
    `当球的电荷体密度 $\\rho$ 随到球心的距离 $r$ 变化时，把球分成许多薄球壳。半径 $r$、厚 $dr$ 的球壳体积为 $4\\pi r^{2}\\,dr$，所以
$$Q(r) = \\int_0^r \\rho(r')\\,4\\pi r'^{2}\\,dr'。$$
$\\rho = Ar$ 时 $Q(r) = \\pi A r^{4}$；$\\rho = Ar^{2}$ 时 $Q(r) = \\frac{4}{5}\\pi A r^{5}$。

> **注意。** 用 $\\rho(R)\\cdot\\frac{4}{3}\\pi R^{3}$ 即密度乘整个体积，只适用于密度不变的情形。薄球壳的体积是 $4\\pi r^{2}\\,dr$，不是 $dr$。`,
  ),
  generate(rng) {
    const c = rng.cycle(ballChargeCases);
    const A = c.A * 1e-6;
    const Qc = c.p === 1 ? Math.PI * A * c.R ** 4 : (4 / 5) * Math.PI * A * c.R ** 5;
    const Q = fq(Qc * 1e9);
    const outer = A * c.R ** c.p * (4 / 3) * Math.PI * c.R ** 3;
    return quantityProblem({
      prompt: t(
        `A ball of radius $${c.R}\\ \\mathrm{m}$ carries charge with density $${rhoText(c.p)}$, where $r$ is the distance from its centre and $A = ${c.A}\\ ${aUnit(c.p)}$. Find the total charge of the ball, in nanocoulombs.`,
        `半径为 $${c.R}\\ \\mathrm{m}$ 的球带电，电荷体密度 $${rhoText(c.p)}$，$r$ 为到球心的距离，$A = ${c.A}\\ ${aUnit(c.p)}$。求球所带的总电荷（以纳库为单位）。`,
      ),
      answer: Q,
      unit: "nC",
      mistakes: [
        {
          value: fq(outer * 1e9),
          why: t(
            "That uses the density at the surface for the whole ball; inside, the density is smaller.",
            "这是用表面处的密度乘整个球的体积；球内的密度更小。",
          ),
        },
        {
          value: fq(((A * c.R ** (c.p + 1)) / (c.p + 1)) * 1e9),
          why: t(
            "A shell's volume is $4\\pi r^2\\,dr$; integrating $\\rho\\,dr$ alone leaves out $4\\pi r^2$.",
            "球壳体积为 $4\\pi r^2\\,dr$；只积分 $\\rho\\,dr$ 漏掉了 $4\\pi r^2$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$Q = \\int_0^R ${c.p === 1 ? "Ar" : "Ar^{2}"}\\cdot 4\\pi r^{2}\\,dr = ${c.p === 1 ? "\\pi A R^{4}" : "\\frac{4}{5}\\pi A R^{5}"} = ${c.p === 1 ? "\\pi" : "\\frac{4}{5}\\pi"} \\times ${sci(c.A, -6)} \\times ${c.R}^{${c.p + 3}} \\approx ${show(fq(Qc))}\\ \\mathrm{C} = ${qty(Q, "nC")}$.`,
          `$Q = \\int_0^R ${c.p === 1 ? "Ar" : "Ar^{2}"}\\cdot 4\\pi r^{2}\\,dr = ${c.p === 1 ? "\\pi A R^{4}" : "\\frac{4}{5}\\pi A R^{5}"} = ${c.p === 1 ? "\\pi" : "\\frac{4}{5}\\pi"} \\times ${sci(c.A, -6)} \\times ${c.R}^{${c.p + 3}} \\approx ${show(fq(Qc))}\\ \\mathrm{C} = ${qty(Q, "nC")}$。`,
        ),
        t(
          `The density grows outwards, so the charge is less than the surface density times the volume, $${show(fq(outer * 1e9))}\\ \\mathrm{nC}$; it is the fraction $\\frac{3}{${c.p + 3}}$ of it. ✓`,
          `密度向外增大，所以电荷小于表面密度乘体积 $${show(fq(outer * 1e9))}\\ \\mathrm{nC}$，恰为其 $\\frac{3}{${c.p + 3}}$。✓`,
        ),
      ),
    });
  },
};

const ballFieldCases: readonly { readonly p: 1 | 2; readonly A: number; readonly R: number; readonly r: number }[] = [
  { p: 1, A: 2, R: 0.5, r: 0.1 },
  { p: 1, A: 5, R: 0.4, r: 0.2 },
  { p: 2, A: 10, R: 0.5, r: 0.3 },
  { p: 1, A: 8, R: 0.3, r: 0.15 },
  { p: 2, A: 20, R: 0.4, r: 0.2 },
  { p: 1, A: 3, R: 1, r: 0.5 },
  { p: 2, A: 4, R: 0.6, r: 0.5 },
  { p: 1, A: 10, R: 0.2, r: 0.1 },
  { p: 2, A: 50, R: 0.2, r: 0.1 },
  { p: 1, A: 6, R: 0.8, r: 0.4 },
  { p: 2, A: 8, R: 1, r: 0.25 },
  { p: 1, A: 1, R: 2, r: 1.5 },
];

const fieldInBall: KnowledgePointDef = {
  id: "field-inside-a-ball-of-varying-density",
  title: t("The field inside a ball of varying density", "电荷密度变化的球内的电场"),
  explanation: t(
    `Gauss's law on a sphere of radius $r$ inside the ball counts only the charge within $r$; the shells outside give no field there:
$$E\\cdot 4\\pi r^{2} = \\frac{Q(r)}{\\varepsilon_0}, \\qquad Q(r) = \\int_0^r \\rho\\,4\\pi r'^{2}\\,dr'.$$
For $\\rho = Ar$, $Q(r) = \\pi A r^{4}$ and $E = \\frac{Ar^{2}}{4\\varepsilon_0}$. For $\\rho = Ar^{2}$, $E = \\frac{Ar^{3}}{5\\varepsilon_0}$. The radius of the ball does not enter while $r < R$.

> **Watch out.** Use the charge **inside $r$**, not the whole ball's. And the uniform-ball formula $E = \\frac{\\rho r}{3\\varepsilon_0}$ does not hold when $\\rho$ varies.`,
    `在球内取半径为 $r$ 的球面应用高斯定理，只计入 $r$ 以内的电荷；外面的球壳在此处不产生电场：
$$E\\cdot 4\\pi r^{2} = \\frac{Q(r)}{\\varepsilon_0}，\\qquad Q(r) = \\int_0^r \\rho\\,4\\pi r'^{2}\\,dr'。$$
$\\rho = Ar$ 时 $Q(r) = \\pi A r^{4}$，$E = \\frac{Ar^{2}}{4\\varepsilon_0}$。$\\rho = Ar^{2}$ 时 $E = \\frac{Ar^{3}}{5\\varepsilon_0}$。只要 $r < R$，球的半径不出现在结果中。

> **注意。** 要用 **$r$ 以内** 的电荷，而不是整个球的电荷。密度变化时，均匀带电球的公式 $E = \\frac{\\rho r}{3\\varepsilon_0}$ 不成立。`,
  ),
  generate(rng) {
    const c = rng.cycle(ballFieldCases);
    const A = c.A * 1e-6;
    const field = (r: number) => (A * r ** (c.p + 1)) / ((c.p + 3) * EPS);
    const E = fq(field(c.r));
    const Qin = ((4 * Math.PI * A) / (c.p + 3)) * c.r ** (c.p + 3);
    return quantityProblem({
      prompt: t(
        `A ball of radius $${c.R}\\ \\mathrm{m}$ carries charge with density $${rhoText(c.p)}$, where $A = ${c.A}\\ ${aUnit(c.p)}$. Find the size of the electric field $${c.r}\\ \\mathrm{m}$ from the centre. Take $\\varepsilon_0 = 8.85 \\times 10^{-12}\\ \\mathrm{C^2/(N \\cdot m^2)}$.`,
        `半径为 $${c.R}\\ \\mathrm{m}$ 的球带电，电荷体密度 $${rhoText(c.p)}$，$A = ${c.A}\\ ${aUnit(c.p)}$。求距球心 $${c.r}\\ \\mathrm{m}$ 处电场强度的大小。取 $\\varepsilon_0 = 8.85 \\times 10^{-12}\\ \\mathrm{C^2/(N \\cdot m^2)}$。`,
      ),
      answer: E,
      unit: "N/C",
      mistakes: [
        {
          value: fq(field(c.R)),
          why: t(
            "That is the field at the surface; inside, only the charge within $r$ counts.",
            "这是球面处的电场；球内只计 $r$ 以内的电荷。",
          ),
        },
        {
          value: fq((A * c.r ** (c.p + 1)) / (3 * EPS)),
          why: t(
            "The uniform-ball formula $\\frac{\\rho r}{3\\varepsilon_0}$ does not hold when the density varies.",
            "密度变化时，均匀带电球的公式 $\\frac{\\rho r}{3\\varepsilon_0}$ 不成立。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `The charge within $r$ is $Q(r) = \\frac{4\\pi A}{${c.p + 3}}r^{${c.p + 3}}$, so $E = \\frac{Q(r)}{4\\pi\\varepsilon_0 r^{2}} = \\frac{A r^{${c.p + 1}}}{${c.p + 3}\\varepsilon_0} = \\frac{${sci(c.A, -6)} \\times ${c.r}^{${c.p + 1}}}{${c.p + 3} \\times 8.85 \\times 10^{-12}} \\approx ${qty(E, "N/C")}$.`,
          `$r$ 以内的电荷为 $Q(r) = \\frac{4\\pi A}{${c.p + 3}}r^{${c.p + 3}}$，所以 $E = \\frac{Q(r)}{4\\pi\\varepsilon_0 r^{2}} = \\frac{A r^{${c.p + 1}}}{${c.p + 3}\\varepsilon_0} = \\frac{${sci(c.A, -6)} \\times ${c.r}^{${c.p + 1}}}{${c.p + 3} \\times 8.85 \\times 10^{-12}} \\approx ${qty(E, "N/C")}$。`,
        ),
        t(
          `$Q(r) \\approx ${show(fq(Qin))}\\ \\mathrm{C}$, and a point charge of that size at the centre gives $\\frac{kQ(r)}{r^2} \\approx ${show(fq((K * Qin) / (c.r * c.r)))}\\ \\mathrm{N/C}$ at $r$, the same within rounding. ✓`,
          `$Q(r) \\approx ${show(fq(Qin))}\\ \\mathrm{C}$，同样大小的点电荷放在球心，在 $r$ 处产生 $\\frac{kQ(r)}{r^2} \\approx ${show(fq((K * Qin) / (c.r * c.r)))}\\ \\mathrm{N/C}$，在舍入误差内相同。✓`,
        ),
      ),
    });
  },
};

const cylinderCases: readonly { readonly A: number; readonly R: number; readonly r: number }[] = [
  { A: 2, R: 0.5, r: 0.2 },
  { A: 5, R: 0.2, r: 0.4 },
  { A: 10, R: 0.3, r: 0.1 },
  { A: 4, R: 0.1, r: 0.3 },
  { A: 8, R: 0.4, r: 0.3 },
  { A: 3, R: 0.2, r: 0.5 },
  { A: 6, R: 0.5, r: 0.25 },
  { A: 1, R: 1, r: 2 },
  { A: 12, R: 0.3, r: 0.15 },
  { A: 20, R: 0.1, r: 0.2 },
  { A: 7, R: 0.6, r: 0.3 },
  { A: 9, R: 0.2, r: 0.6 },
];

const fieldInCylinder: KnowledgePointDef = {
  id: "field-of-a-cylinder-of-varying-density",
  title: t("The field of a long cylinder of varying density", "电荷密度变化的长圆柱的电场"),
  explanation: t(
    `For a long cylinder of radius $R$ with density $\\rho = Ar$, take a coaxial Gaussian cylinder of radius $r$ and length $\\ell$. The field is radial, so only the curved side has flux, $E\\cdot 2\\pi r\\ell$. A thin shell of radius $r'$ has volume $2\\pi r'\\ell\\,dr'$:
- inside, $r < R$: $Q = \\int_0^r Ar'\\,2\\pi r'\\ell\\,dr' = \\frac{2\\pi A\\ell r^{3}}{3}$, so $E = \\frac{Ar^{2}}{3\\varepsilon_0}$;
- outside, $r > R$: all the charge, $\\frac{2\\pi A\\ell R^{3}}{3}$, so $E = \\frac{AR^{3}}{3\\varepsilon_0 r}$.

> **Watch out.** A cylinder is not a sphere: its shells have volume $2\\pi r\\ell\\,dr$ and its Gaussian surface area $2\\pi r\\ell$, so outside the field falls as $\\frac{1}{r}$, not $\\frac{1}{r^{2}}$.`,
    `半径为 $R$ 的长圆柱，电荷密度 $\\rho = Ar$。取半径 $r$、长 $\\ell$ 的同轴圆柱面为高斯面。电场沿径向，只有侧面有通量 $E\\cdot 2\\pi r\\ell$。半径 $r'$ 的薄圆柱壳体积为 $2\\pi r'\\ell\\,dr'$：
- 柱内 $r < R$：$Q = \\int_0^r Ar'\\,2\\pi r'\\ell\\,dr' = \\frac{2\\pi A\\ell r^{3}}{3}$，所以 $E = \\frac{Ar^{2}}{3\\varepsilon_0}$；
- 柱外 $r > R$：包含全部电荷 $\\frac{2\\pi A\\ell R^{3}}{3}$，所以 $E = \\frac{AR^{3}}{3\\varepsilon_0 r}$。

> **注意。** 圆柱不是球：薄壳体积为 $2\\pi r\\ell\\,dr$，高斯面面积为 $2\\pi r\\ell$，所以柱外电场按 $\\frac{1}{r}$ 减小，而不是 $\\frac{1}{r^{2}}$。`,
  ),
  generate(rng) {
    const c = rng.cycle(cylinderCases);
    const A = c.A * 1e-6;
    const inside = c.r < c.R;
    const E = fq(inside ? (A * c.r * c.r) / (3 * EPS) : (A * c.R ** 3) / (3 * EPS * c.r));
    const surface = fq((A * c.R * c.R) / (3 * EPS));
    return quantityProblem({
      prompt: t(
        `A long cylinder of radius $${c.R}\\ \\mathrm{m}$ carries charge with density $\\rho = Ar$, where $r$ is the distance from its axis and $A = ${c.A}\\ \\mu\\mathrm{C/m^4}$. Find the size of the electric field $${c.r}\\ \\mathrm{m}$ from the axis, far from the ends. Take $\\varepsilon_0 = 8.85 \\times 10^{-12}\\ \\mathrm{C^2/(N \\cdot m^2)}$.`,
        `半径为 $${c.R}\\ \\mathrm{m}$ 的长圆柱带电，电荷体密度 $\\rho = Ar$，$r$ 为到轴线的距离，$A = ${c.A}\\ \\mu\\mathrm{C/m^4}$。求远离两端、距轴线 $${c.r}\\ \\mathrm{m}$ 处电场强度的大小。取 $\\varepsilon_0 = 8.85 \\times 10^{-12}\\ \\mathrm{C^2/(N \\cdot m^2)}$。`,
      ),
      answer: E,
      unit: "N/C",
      mistakes: inside
        ? [
            {
              value: fq((A * c.r * c.r) / (4 * EPS)),
              why: t(
                "That is the result for a ball; a cylinder's shells have volume $2\\pi r\\ell\\,dr$.",
                "这是球的结果；圆柱壳的体积为 $2\\pi r\\ell\\,dr$。",
              ),
            },
            {
              value: surface,
              why: t(
                "That is the field at the surface; inside, only the charge within $r$ counts.",
                "这是圆柱表面处的电场；柱内只计 $r$ 以内的电荷。",
              ),
            },
          ]
        : [
            {
              value: fq((A * c.R ** 4) / (4 * EPS * c.r * c.r)),
              why: t(
                "That treats the cylinder as a ball; outside a long cylinder the field falls as $1/r$.",
                "这是把圆柱当作球；长圆柱外的电场按 $1/r$ 减小。",
              ),
            },
            {
              value: surface,
              why: t("That is the field at the surface; farther out it is smaller by $R/r$.", "这是圆柱表面处的电场；更远处要乘以 $R/r$。"),
            },
          ],
      solution: withCheck(
        inside
          ? t(
              `The point is inside ($r < R$): $E = \\frac{Ar^{2}}{3\\varepsilon_0} = \\frac{${sci(c.A, -6)} \\times ${c.r}^{2}}{3 \\times 8.85 \\times 10^{-12}} \\approx ${qty(E, "N/C")}$.`,
              `该点在柱内（$r < R$）：$E = \\frac{Ar^{2}}{3\\varepsilon_0} = \\frac{${sci(c.A, -6)} \\times ${c.r}^{2}}{3 \\times 8.85 \\times 10^{-12}} \\approx ${qty(E, "N/C")}$。`,
            )
          : t(
              `The point is outside ($r > R$): $E = \\frac{AR^{3}}{3\\varepsilon_0 r} = \\frac{${sci(c.A, -6)} \\times ${c.R}^{3}}{3 \\times 8.85 \\times 10^{-12} \\times ${c.r}} \\approx ${qty(E, "N/C")}$.`,
              `该点在柱外（$r > R$）：$E = \\frac{AR^{3}}{3\\varepsilon_0 r} = \\frac{${sci(c.A, -6)} \\times ${c.R}^{3}}{3 \\times 8.85 \\times 10^{-12} \\times ${c.r}} \\approx ${qty(E, "N/C")}$。`,
            ),
        t(
          `At the surface both formulas give $\\frac{AR^{2}}{3\\varepsilon_0} \\approx ${show(surface)}\\ \\mathrm{N/C}$, and the field ${inside ? "inside grows towards it as $r^2$" : "outside falls from it as $R/r$"}, so the answer is below that value. ✓`,
          `在表面处两个公式都给出 $\\frac{AR^{2}}{3\\varepsilon_0} \\approx ${show(surface)}\\ \\mathrm{N/C}$，${inside ? "柱内电场按 $r^2$ 增大到这个值" : "柱外电场按 $R/r$ 从这个值减小"}，所以结果小于该值。✓`,
        ),
      ),
    });
  },
};

/** gausssLawWithNonuniformDensity is the topic of Gauss's law for balls and cylinders whose density varies with radius. */
export const gausssLawWithNonuniformDensity: TopicDef = {
  id: "gausss-law-with-nonuniform-density",
  title: t("Gauss's Law with Nonuniform Density", "电荷密度不均匀时的高斯定理"),
  summary: t(
    "Integrate a density that varies with radius over shells to find the charge enclosed, then use Gauss's law inside and outside balls and cylinders.",
    "把随半径变化的电荷密度对薄壳积分求出包围的电荷，再在球和圆柱的内外应用高斯定理。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["gausss-law"],
  encompasses: [],
  intro: t(
    `Gauss's law needs only the charge enclosed. When the density changes with radius, that charge is an integral over thin shells, and the field follows from the symmetry of the surface: a sphere for a ball, a cylinder for a long rod.`,
    `高斯定理只需要知道包围的电荷。当电荷密度随半径变化时，这个电荷是对薄壳的积分，电场再由高斯面的对称性求出：球体用球面，长棒用圆柱面。`,
  ),
  knowledgePoints: [chargeInBall, fieldInBall, fieldInCylinder],
};

// Flux of nonuniform fields

const stripCases: readonly { readonly b: number; readonly w: number; readonly h: number; readonly y0: number }[] = [
  { b: 400, w: 0.2, h: 0.3, y0: 0 },
  { b: 250, w: 0.5, h: 0.4, y0: 0 },
  { b: 1000, w: 0.1, h: 0.2, y0: 0.1 },
  { b: 600, w: 0.3, h: 0.5, y0: 0 },
  { b: 800, w: 0.25, h: 0.2, y0: 0.2 },
  { b: 150, w: 1, h: 0.6, y0: 0 },
  { b: 500, w: 0.4, h: 0.1, y0: 0.3 },
  { b: 2000, w: 0.05, h: 0.4, y0: 0 },
  { b: 300, w: 0.6, h: 0.3, y0: 0.1 },
  { b: 1200, w: 0.2, h: 0.25, y0: 0 },
  { b: 900, w: 0.1, h: 0.5, y0: 0.5 },
  { b: 450, w: 0.8, h: 0.2, y0: 0 },
];

const fluxThroughStrip: KnowledgePointDef = {
  id: "flux-through-a-rectangle-in-a-varying-field",
  title: t("Flux through a rectangle in a varying field", "变化电场穿过矩形的通量"),
  explanation: t(
    `When the field changes across a surface, cut the surface into strips over which it is constant. For a field $\\vec E = by\\,\\hat x$ through a rectangle in a plane $x = $ constant, of width $w$ along $z$, from $y = y_0$ to $y_0 + h$, a strip of height $dy$ has area $w\\,dy$ and flux $by\\,w\\,dy$:
$$\\Phi_E = \\int_{y_0}^{y_0 + h} bw\\,y\\,dy = \\frac{bw}{2}\\left[(y_0 + h)^{2} - y_0^{2}\\right].$$
That equals the field at the middle of the rectangle times its area, because $E$ grows linearly.

> **Watch out.** Do not use the largest field, at the top edge, for the whole area, nor the field at $y = h$ when the rectangle does not start at $y = 0$.`,
    `电场在面上变化时，把面分成许多场强不变的窄条。电场 $\\vec E = by\\,\\hat x$ 穿过 $x$ 为常数的平面内一个矩形，矩形沿 $z$ 宽 $w$，从 $y = y_0$ 到 $y_0 + h$。高 $dy$ 的窄条面积为 $w\\,dy$，通量为 $by\\,w\\,dy$：
$$\\Phi_E = \\int_{y_0}^{y_0 + h} bw\\,y\\,dy = \\frac{bw}{2}\\left[(y_0 + h)^{2} - y_0^{2}\\right]。$$
因为 $E$ 线性增大，结果等于矩形中线处的场强乘面积。

> **注意。** 不能用上边缘处的最大场强乘整个面积；矩形不从 $y = 0$ 开始时，也不能用 $y = h$ 处的场强。`,
  ),
  generate(rng) {
    const c = rng.cycle(stripCases);
    const top = c.y0 + c.h;
    const flux = fq(((c.b * c.w) / 2) * (top * top - c.y0 * c.y0));
    return quantityProblem({
      prompt: t(
        `The electric field in a region is $\\vec E = by\\,\\hat x$ with $b = ${c.b}\\ \\mathrm{N/(C \\cdot m)}$. A rectangle lies in the plane $x = 0$, $${c.w}\\ \\mathrm{m}$ wide along $z$ and stretching from $y = ${c.y0}\\ \\mathrm{m}$ to $y = ${r2(top)}\\ \\mathrm{m}$. Find the electric flux through it.`,
        `某区域的电场为 $\\vec E = by\\,\\hat x$，$b = ${c.b}\\ \\mathrm{N/(C \\cdot m)}$。一个矩形位于 $x = 0$ 平面内，沿 $z$ 宽 $${c.w}\\ \\mathrm{m}$，从 $y = ${c.y0}\\ \\mathrm{m}$ 延伸到 $y = ${r2(top)}\\ \\mathrm{m}$。求穿过它的电通量。`,
      ),
      answer: flux,
      unit: "N·m^2/C",
      mistakes: [
        {
          value: fq(c.b * top * c.w * c.h),
          why: t(
            "That uses the field at the top edge for the whole rectangle; the field is smaller lower down.",
            "这是用上边缘的场强乘整个矩形；下方场强更小。",
          ),
        },
        {
          value: fq(((c.b * c.w) / 2) * c.h * c.h),
          why: t("That integrates from $y = 0$; the rectangle starts at $y_0$.", "这是从 $y = 0$ 积分；矩形从 $y_0$ 开始。"),
        },
      ],
      solution: withCheck(
        t(
          `$\\Phi_E = \\frac{bw}{2}\\left[(y_0 + h)^{2} - y_0^{2}\\right] = \\frac{${c.b} \\times ${c.w}}{2}\\left(${r2(top)}^{2} - ${c.y0}^{2}\\right) = ${qty(flux, "N·m^2/C")}$.`,
          `$\\Phi_E = \\frac{bw}{2}\\left[(y_0 + h)^{2} - y_0^{2}\\right] = \\frac{${c.b} \\times ${c.w}}{2}\\left(${r2(top)}^{2} - ${c.y0}^{2}\\right) = ${qty(flux, "N·m^2/C")}$。`,
        ),
        t(
          `At the middle line, $y = ${r2(c.y0 + c.h / 2)}\\ \\mathrm{m}$, the field is $${show(fq(c.b * (c.y0 + c.h / 2)))}\\ \\mathrm{N/C}$; times the area $${show(fq(c.w * c.h))}\\ \\mathrm{m^2}$ it gives the same flux. ✓`,
          `中线 $y = ${r2(c.y0 + c.h / 2)}\\ \\mathrm{m}$ 处场强为 $${show(fq(c.b * (c.y0 + c.h / 2)))}\\ \\mathrm{N/C}$，乘面积 $${show(fq(c.w * c.h))}\\ \\mathrm{m^2}$ 得到同样的通量。✓`,
        ),
      ),
    });
  },
};

const cubeCases: readonly { readonly p: 1 | 2; readonly b: number; readonly x1: number; readonly s: number }[] = [
  { p: 1, b: 1000, x1: 0.1, s: 0.1 },
  { p: 2, b: 500, x1: 0.2, s: 0.2 },
  { p: 1, b: 2000, x1: 0, s: 0.2 },
  { p: 2, b: 4000, x1: 0.1, s: 0.1 },
  { p: 1, b: 500, x1: 0.5, s: 0.3 },
  { p: 2, b: 800, x1: 0.3, s: 0.2 },
  { p: 1, b: 3000, x1: 0.2, s: 0.1 },
  { p: 2, b: 250, x1: 0.5, s: 0.5 },
  { p: 1, b: 1500, x1: 0.1, s: 0.4 },
  { p: 2, b: 1000, x1: 0.4, s: 0.1 },
  { p: 1, b: 800, x1: 1, s: 0.5 },
  { p: 2, b: 2000, x1: 0.2, s: 0.3 },
];

const chargeInCube: KnowledgePointDef = {
  id: "charge-in-a-cube-from-a-varying-field",
  title: t("The charge in a cube from a varying field", "由变化电场求立方体内的电荷"),
  explanation: t(
    `A field along $x$ that grows with $x$ sends more flux out through the far face of a cube than comes in through the near face, so the cube must hold charge. For $\\vec E = E(x)\\,\\hat x$ and a cube of side $s$ with faces at $x_1$ and $x_1 + s$, the four side faces carry no flux, and
$$\\Phi_{\\text{net}} = \\left[E(x_1 + s) - E(x_1)\\right]s^{2}, \\qquad q = \\varepsilon_0\\,\\Phi_{\\text{net}}.$$
For $E = bx$ this is $bs^{3}$ wherever the cube is; for $E = bx^{2}$ it depends on $x_1$.

> **Watch out.** Flux comes **in** through the near face: subtract it. Only the field's change across the cube matters, not its size.`,
    `沿 $x$ 方向且随 $x$ 增大的电场，从立方体远端面穿出的通量多于从近端面穿入的，所以立方体内必有电荷。设 $\\vec E = E(x)\\,\\hat x$，边长为 $s$ 的立方体两个端面位于 $x_1$ 和 $x_1 + s$，四个侧面没有通量，
$$\\Phi_{\\text{净}} = \\left[E(x_1 + s) - E(x_1)\\right]s^{2}，\\qquad q = \\varepsilon_0\\,\\Phi_{\\text{净}}。$$
$E = bx$ 时结果为 $bs^{3}$，与立方体的位置无关；$E = bx^{2}$ 时则与 $x_1$ 有关。

> **注意。** 近端面上通量是**穿入**的，要减去。起作用的只是电场在立方体两端的变化，而不是电场本身的大小。`,
  ),
  generate(rng) {
    const c = rng.cycle(cubeCases);
    const E = (x: number) => c.b * x ** c.p;
    const x2 = c.x1 + c.s;
    const net = (E(x2) - E(c.x1)) * c.s * c.s;
    const q = fq(EPS * net * 1e12);
    const form = c.p === 1 ? "bx" : "bx^{2}";
    const bu = c.p === 1 ? "\\mathrm{N/(C \\cdot m)}" : "\\mathrm{N/(C \\cdot m^2)}";
    return quantityProblem({
      prompt: t(
        `In a region the electric field is $\\vec E = ${form}\\,\\hat x$ with $b = ${c.b}\\ ${bu}$. A cube of side $${c.s}\\ \\mathrm{m}$ has its edges along the axes and two faces at $x = ${c.x1}\\ \\mathrm{m}$ and $x = ${r2(x2)}\\ \\mathrm{m}$. How much charge is inside the cube, in picocoulombs? Take $\\varepsilon_0 = 8.85 \\times 10^{-12}\\ \\mathrm{C^2/(N \\cdot m^2)}$.`,
        `某区域的电场为 $\\vec E = ${form}\\,\\hat x$，$b = ${c.b}\\ ${bu}$。边长 $${c.s}\\ \\mathrm{m}$ 的立方体棱沿坐标轴，两个面分别位于 $x = ${c.x1}\\ \\mathrm{m}$ 和 $x = ${r2(x2)}\\ \\mathrm{m}$。立方体内有多少电荷（以皮库为单位）？取 $\\varepsilon_0 = 8.85 \\times 10^{-12}\\ \\mathrm{C^2/(N \\cdot m^2)}$。`,
      ),
      answer: q,
      unit: "pC",
      mistakes: [
        {
          value: fq(EPS * E(x2) * c.s * c.s * 1e12),
          why: t(
            "That counts only the flux out of the far face; flux also comes in through the near face.",
            "这只算了从远端面穿出的通量；近端面还有穿入的通量。",
          ),
        },
        {
          value: fq(EPS * (E(x2) + E(c.x1)) * c.s * c.s * 1e12),
          why: t("The flux through the near face is inwards: subtract it, do not add it.", "近端面的通量是穿入的：要减去，而不是加上。"),
        },
      ],
      solution: withCheck(
        t(
          `Out through $x = ${r2(x2)}$: $E s^{2} = ${show(fq(E(x2)))} \\times ${c.s}^{2}$; in through $x = ${c.x1}$: $${show(fq(E(c.x1)))} \\times ${c.s}^{2}$. The net flux is $${show(fq(net))}\\ \\mathrm{N \\cdot m^2/C}$.\n\n$q = \\varepsilon_0\\Phi_{\\text{net}} = 8.85 \\times 10^{-12} \\times ${show(fq(net))} \\approx ${show(fq(EPS * net))}\\ \\mathrm{C} = ${qty(q, "pC")}$.`,
          `从 $x = ${r2(x2)}$ 面穿出：$E s^{2} = ${show(fq(E(x2)))} \\times ${c.s}^{2}$；从 $x = ${c.x1}$ 面穿入：$${show(fq(E(c.x1)))} \\times ${c.s}^{2}$。净通量为 $${show(fq(net))}\\ \\mathrm{N \\cdot m^2/C}$。\n\n$q = \\varepsilon_0\\Phi_{\\text{净}} = 8.85 \\times 10^{-12} \\times ${show(fq(net))} \\approx ${show(fq(EPS * net))}\\ \\mathrm{C} = ${qty(q, "pC")}$。`,
        ),
        t(
          `In differential form, $\\rho = \\varepsilon_0\\frac{dE}{dx}$; integrating $\\rho$ over the cube, $\\varepsilon_0 s^{2}\\int_{x_1}^{x_1+s}\\frac{dE}{dx}dx$, gives back $\\varepsilon_0 s^{2}\\left[E(x_1+s) - E(x_1)\\right]$, the same. ✓`,
          `用微分形式，$\\rho = \\varepsilon_0\\frac{dE}{dx}$；把 $\\rho$ 对立方体积分，$\\varepsilon_0 s^{2}\\int_{x_1}^{x_1+s}\\frac{dE}{dx}dx$，又得到 $\\varepsilon_0 s^{2}\\left[E(x_1+s) - E(x_1)\\right]$，结果相同。✓`,
        ),
      ),
    });
  },
};

const diskFluxCases: readonly { readonly q: number; readonly R: number; readonly d: number }[] = [
  { q: 10, R: 3, d: 4 },
  { q: 20, R: 4, d: 3 },
  { q: 5, R: 5, d: 12 },
  { q: 8, R: 12, d: 5 },
  { q: 15, R: 6, d: 8 },
  { q: 12, R: 8, d: 6 },
  { q: 30, R: 8, d: 15 },
  { q: 6, R: 15, d: 8 },
  { q: 25, R: 7, d: 24 },
  { q: 4, R: 24, d: 7 },
  { q: 18, R: 9, d: 12 },
  { q: 9, R: 12, d: 9 },
];

const fluxThroughDisk: KnowledgePointDef = {
  id: "flux-of-a-point-charge-through-a-disk",
  title: t("The flux of a point charge through a disk", "点电荷穿过圆盘的电通量"),
  explanation: t(
    `A point charge $q$ sits on the axis of a disk of radius $R$, a distance $d$ from it. Cut the disk into rings of radius $r$ and width $dr$. The field at a ring makes angle $\\theta$ with the axis, $\\cos\\theta = \\frac{d}{\\sqrt{d^{2} + r^{2}}}$, so
$$\\Phi_E = \\int_0^R \\frac{kq}{d^{2} + r^{2}}\\cdot\\frac{d}{\\sqrt{d^{2} + r^{2}}}\\,2\\pi r\\,dr = \\frac{q}{2\\varepsilon_0}\\left(1 - \\frac{d}{\\sqrt{d^{2} + R^{2}}}\\right).$$
As $R \\to \\infty$ the disk becomes a plane and catches half the total flux $\\frac{q}{\\varepsilon_0}$.

> **Watch out.** Only the component of $\\vec E$ along the disk's normal counts, and both $E$ and that component fall off towards the rim: the field at the centre times $\\pi R^{2}$ is too big.`,
    `点电荷 $q$ 位于半径为 $R$ 的圆盘轴线上，距圆盘 $d$。把圆盘分成半径 $r$、宽 $dr$ 的圆环。圆环处电场与轴线的夹角为 $\\theta$，$\\cos\\theta = \\frac{d}{\\sqrt{d^{2} + r^{2}}}$，所以
$$\\Phi_E = \\int_0^R \\frac{kq}{d^{2} + r^{2}}\\cdot\\frac{d}{\\sqrt{d^{2} + r^{2}}}\\,2\\pi r\\,dr = \\frac{q}{2\\varepsilon_0}\\left(1 - \\frac{d}{\\sqrt{d^{2} + R^{2}}}\\right)。$$
$R \\to \\infty$ 时圆盘变成平面，接收总通量 $\\frac{q}{\\varepsilon_0}$ 的一半。

> **注意。** 只有 $\\vec E$ 沿圆盘法线的分量起作用，而且 $E$ 和这个分量都向边缘减小：用盘心处的场强乘 $\\pi R^{2}$ 偏大。`,
  ),
  generate(rng) {
    const c = rng.cycle(diskFluxCases);
    const [q, R, d] = [c.q * 1e-9, c.R / 100, c.d / 100];
    const hyp = Math.hypot(R, d);
    const flux = fq((q / (2 * EPS)) * (1 - d / hyp));
    const half = fq(q / (2 * EPS));
    return quantityProblem({
      prompt: t(
        `A point charge of $${c.q}\\ \\mathrm{nC}$ lies on the axis of a flat disk of radius $${c.R}\\ \\mathrm{cm}$, $${c.d}\\ \\mathrm{cm}$ from its centre. Find the electric flux through the disk. Take $\\varepsilon_0 = 8.85 \\times 10^{-12}\\ \\mathrm{C^2/(N \\cdot m^2)}$.`,
        `电荷量为 $${c.q}\\ \\mathrm{nC}$ 的点电荷位于半径 $${c.R}\\ \\mathrm{cm}$ 的平面圆盘轴线上，距盘心 $${c.d}\\ \\mathrm{cm}$。求穿过圆盘的电通量。取 $\\varepsilon_0 = 8.85 \\times 10^{-12}\\ \\mathrm{C^2/(N \\cdot m^2)}$。`,
      ),
      answer: flux,
      unit: "N·m^2/C",
      mistakes: [
        {
          value: fq(((K * q) / (d * d)) * Math.PI * R * R),
          why: t(
            "That uses the field at the centre for the whole disk; towards the rim the field is weaker and slanted.",
            "这是用盘心的场强乘整个圆盘；向边缘场强变弱，方向也倾斜。",
          ),
        },
        {
          value: half,
          why: t(
            "Half the flux would cross an infinite plane; a finite disk catches less.",
            "无限大平面才接收一半通量；有限圆盘接收得更少。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$\\sqrt{d^{2} + R^{2}} = ${show(fq(hyp * 100))}\\ \\mathrm{cm}$, so $1 - \\frac{d}{\\sqrt{d^2+R^2}} = 1 - \\frac{${c.d}}{${show(fq(hyp * 100))}} = ${show(fq(1 - d / hyp))}$.\n\n$\\Phi_E = \\frac{q}{2\\varepsilon_0} \\times ${show(fq(1 - d / hyp))} = ${show(half)} \\times ${show(fq(1 - d / hyp))} \\approx ${qty(flux, "N·m^2/C")}$.`,
          `$\\sqrt{d^{2} + R^{2}} = ${show(fq(hyp * 100))}\\ \\mathrm{cm}$，所以 $1 - \\frac{d}{\\sqrt{d^2+R^2}} = 1 - \\frac{${c.d}}{${show(fq(hyp * 100))}} = ${show(fq(1 - d / hyp))}$。\n\n$\\Phi_E = \\frac{q}{2\\varepsilon_0} \\times ${show(fq(1 - d / hyp))} = ${show(half)} \\times ${show(fq(1 - d / hyp))} \\approx ${qty(flux, "N·m^2/C")}$。`,
        ),
        t(
          `The whole flux is $\\frac{q}{\\varepsilon_0} \\approx ${show(fq(q / EPS))}$, and the disk catches the fraction $\\frac{1}{2}\\left(1 - \\frac{d}{\\sqrt{d^2+R^2}}\\right) = ${show(fq(0.5 * (1 - d / hyp)))}$ of it, less than a half. ✓`,
          `总通量为 $\\frac{q}{\\varepsilon_0} \\approx ${show(fq(q / EPS))}$，圆盘接收其中的 $\\frac{1}{2}\\left(1 - \\frac{d}{\\sqrt{d^2+R^2}}\\right) = ${show(fq(0.5 * (1 - d / hyp)))}$，不到一半。✓`,
        ),
      ),
    });
  },
};

/** fluxOfNonuniformFields is the topic of electric flux by integration through rectangles, cubes and disks. */
export const fluxOfNonuniformFields: TopicDef = {
  id: "flux-of-nonuniform-fields",
  title: t("Flux of Nonuniform Fields", "非均匀电场的通量"),
  summary: t(
    "Find electric flux by integration where the field varies over a surface, and the charge in a cube from the flux through its faces.",
    "在电场随位置变化的面上用积分求电通量，并由立方体各面的通量求其中的电荷。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["gausss-law"],
  encompasses: [],
  intro: t(
    `$\\Phi_E = \\int \\vec E\\cdot d\\vec A$ is a sum over small patches. Where the field changes from place to place, choose patches over which it is constant: strips for a field that varies in one direction, rings for a point charge seen through a disk.`,
    `$\\Phi_E = \\int \\vec E\\cdot d\\vec A$ 是对许多小面元求和。电场随位置变化时，要选在其上场强不变的面元：电场沿一个方向变化时取窄条，从圆盘看点电荷时取圆环。`,
  ),
  knowledgePoints: [fluxThroughStrip, chargeInCube, fluxThroughDisk],
};

// Potential of continuous distributions

const rodPotCases: readonly { readonly Q: number; readonly L: number; readonly d: number }[] = [
  { Q: 10, L: 20, d: 10 },
  { Q: 20, L: 30, d: 10 },
  { Q: 5, L: 10, d: 10 },
  { Q: 12, L: 40, d: 10 },
  { Q: 8, L: 10, d: 5 },
  { Q: 30, L: 50, d: 25 },
  { Q: 15, L: 20, d: 20 },
  { Q: 6, L: 30, d: 15 },
  { Q: 25, L: 60, d: 20 },
  { Q: 18, L: 15, d: 5 },
  { Q: 40, L: 80, d: 20 },
  { Q: 9, L: 9, d: 3 },
];

const potentialOfRod: KnowledgePointDef = {
  id: "potential-on-the-axis-of-a-rod",
  title: t("The potential on the axis of a charged rod", "带电棒轴线上的电势"),
  explanation: t(
    `Potentials add as numbers, so a rod is the easiest body to integrate. For a rod of length $L$ and charge $Q$, $\\lambda = \\frac{Q}{L}$, and a point on its axis a distance $d$ beyond one end:
$$V = \\int_d^{d+L} \\frac{k\\lambda\\,dx}{x} = \\frac{kQ}{L}\\ln\\frac{d + L}{d},$$
taking $V = 0$ far away. Far from the rod, $\\ln(1 + L/d) \\approx L/d$ and $V \\to \\frac{kQ}{d}$.

> **Watch out.** Putting all of $Q$ at the near end gives too much, at the far end too little: the pieces lie at every distance from $d$ to $d + L$.`,
    `电势作为数相加，所以棒最容易积分。长为 $L$、电荷为 $Q$ 的棒，$\\lambda = \\frac{Q}{L}$，在其轴线上距一端 $d$ 的点：
$$V = \\int_d^{d+L} \\frac{k\\lambda\\,dx}{x} = \\frac{kQ}{L}\\ln\\frac{d + L}{d}，$$
取无穷远处 $V = 0$。离棒很远时 $\\ln(1 + L/d) \\approx L/d$，$V \\to \\frac{kQ}{d}$。

> **注意。** 把全部 $Q$ 放在近端会偏大，放在远端会偏小：各小段到该点的距离分布在 $d$ 到 $d + L$ 之间。`,
  ),
  generate(rng) {
    const c = rng.cycle(rodPotCases);
    const [Q, L, d] = [c.Q * 1e-9, c.L / 100, c.d / 100];
    const V = fq(((K * Q) / L) * Math.log((d + L) / d));
    return quantityProblem({
      prompt: t(
        `A thin rod $${c.L}\\ \\mathrm{cm}$ long carries $${c.Q}\\ \\mathrm{nC}$ spread evenly. Find the electric potential at a point on the rod's axis, $${c.d}\\ \\mathrm{cm}$ beyond one end, taking $V = 0$ far away. Take $k = 9.0 \\times 10^{9}\\ \\mathrm{N \\cdot m^2/C^2}$.`,
        `长 $${c.L}\\ \\mathrm{cm}$ 的细棒均匀带电 $${c.Q}\\ \\mathrm{nC}$。取无穷远处 $V = 0$，求棒的轴线上、距棒一端 $${c.d}\\ \\mathrm{cm}$ 处的电势。取 $k = 9.0 \\times 10^{9}\\ \\mathrm{N \\cdot m^2/C^2}$。`,
      ),
      answer: V,
      unit: "V",
      mistakes: [
        {
          value: fq((K * Q) / d),
          why: t("That puts all the charge at the near end; most of it is farther away.", "这是把全部电荷放在近端；大部分电荷更远。"),
        },
        {
          value: fq((K * Q) / (d + L / 2)),
          why: t(
            "Putting the charge at the middle is only an estimate; integrate $\\frac{k\\lambda\\,dx}{x}$.",
            "把电荷放在中点只是估计；要对 $\\frac{k\\lambda\\,dx}{x}$ 积分。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$\\lambda = \\frac{Q}{L} = ${show(fq(Q / L))}\\ \\mathrm{C/m}$, so $V = k\\lambda\\ln\\frac{d + L}{d} = 9.0 \\times 10^{9} \\times ${show(fq(Q / L))} \\times \\ln\\frac{${c.d + c.L}}{${c.d}} \\approx ${qty(V, "V")}$.`,
          `$\\lambda = \\frac{Q}{L} = ${show(fq(Q / L))}\\ \\mathrm{C/m}$，所以 $V = k\\lambda\\ln\\frac{d + L}{d} = 9.0 \\times 10^{9} \\times ${show(fq(Q / L))} \\times \\ln\\frac{${c.d + c.L}}{${c.d}} \\approx ${qty(V, "V")}$。`,
        ),
        t(
          `All the charge at the far end would give $\\frac{kQ}{d + L} \\approx ${show(fq((K * Q) / (d + L)))}\\ \\mathrm{V}$, and at the near end $\\frac{kQ}{d} \\approx ${show(fq((K * Q) / d))}\\ \\mathrm{V}$; the answer lies between. ✓`,
          `全部电荷放在远端得 $\\frac{kQ}{d + L} \\approx ${show(fq((K * Q) / (d + L)))}\\ \\mathrm{V}$，放在近端得 $\\frac{kQ}{d} \\approx ${show(fq((K * Q) / d))}\\ \\mathrm{V}$；结果介于两者之间。✓`,
        ),
      ),
    });
  },
};

const diskPotCases: readonly { readonly s: number; readonly R: number; readonly x: number }[] = [
  { s: 50, R: 3, x: 4 },
  { s: 20, R: 4, x: 3 },
  { s: 80, R: 5, x: 12 },
  { s: 30, R: 12, x: 5 },
  { s: 40, R: 6, x: 8 },
  { s: 100, R: 8, x: 6 },
  { s: 60, R: 8, x: 15 },
  { s: 25, R: 15, x: 8 },
  { s: 90, R: 7, x: 24 },
  { s: 15, R: 24, x: 7 },
  { s: 70, R: 9, x: 12 },
  { s: 35, R: 12, x: 9 },
];

const potentialOfDisk: KnowledgePointDef = {
  id: "potential-on-the-axis-of-a-disk",
  title: t("The potential on the axis of a charged disk", "带电圆盘轴线上的电势"),
  explanation: t(
    `Cut a disk of radius $R$ and surface charge density $\\sigma$ into rings of radius $r$ and width $dr$. A ring carries $dq = \\sigma\\,2\\pi r\\,dr$, and all of it is $\\sqrt{x^{2} + r^{2}}$ from a point on the axis at distance $x$:
$$V = \\int_0^R \\frac{k\\sigma\\,2\\pi r\\,dr}{\\sqrt{x^{2} + r^{2}}} = \\frac{\\sigma}{2\\varepsilon_0}\\left(\\sqrt{x^{2} + R^{2}} - x\\right).$$
Far away this tends to $\\frac{kQ}{x}$ with $Q = \\sigma\\pi R^{2}$.

> **Watch out.** Do not forget the $-x$: it comes from the lower limit $r = 0$ of the integral.`,
    `把半径为 $R$、面电荷密度为 $\\sigma$ 的圆盘分成半径 $r$、宽 $dr$ 的圆环。圆环带电 $dq = \\sigma\\,2\\pi r\\,dr$，它到轴线上距盘心 $x$ 的点的距离都是 $\\sqrt{x^{2} + r^{2}}$：
$$V = \\int_0^R \\frac{k\\sigma\\,2\\pi r\\,dr}{\\sqrt{x^{2} + r^{2}}} = \\frac{\\sigma}{2\\varepsilon_0}\\left(\\sqrt{x^{2} + R^{2}} - x\\right)。$$
很远处它趋于 $\\frac{kQ}{x}$，其中 $Q = \\sigma\\pi R^{2}$。

> **注意。** 别忘了 $-x$：它来自积分下限 $r = 0$。`,
  ),
  generate(rng) {
    const c = rng.cycle(diskPotCases);
    const [s, R, x] = [c.s * 1e-9, c.R / 100, c.x / 100];
    const hyp = Math.hypot(R, x);
    const V = fq((s / (2 * EPS)) * (hyp - x));
    const Q = s * Math.PI * R * R;
    return quantityProblem({
      prompt: t(
        `A flat disk of radius $${c.R}\\ \\mathrm{cm}$ carries charge spread evenly with $\\sigma = ${c.s}\\ \\mathrm{nC/m^2}$. Find the electric potential on its axis, $${c.x}\\ \\mathrm{cm}$ from its centre, taking $V = 0$ far away. Take $\\varepsilon_0 = 8.85 \\times 10^{-12}\\ \\mathrm{C^2/(N \\cdot m^2)}$.`,
        `半径 $${c.R}\\ \\mathrm{cm}$ 的平面圆盘均匀带电，$\\sigma = ${c.s}\\ \\mathrm{nC/m^2}$。取无穷远处 $V = 0$，求其轴线上距盘心 $${c.x}\\ \\mathrm{cm}$ 处的电势。取 $\\varepsilon_0 = 8.85 \\times 10^{-12}\\ \\mathrm{C^2/(N \\cdot m^2)}$。`,
      ),
      answer: V,
      unit: "V",
      mistakes: [
        {
          value: fq((s / (2 * EPS)) * hyp),
          why: t(
            "The lower limit $r = 0$ gives $-x$: $V = \\frac{\\sigma}{2\\varepsilon_0}(\\sqrt{x^2+R^2} - x)$.",
            "积分下限 $r = 0$ 给出 $-x$：$V = \\frac{\\sigma}{2\\varepsilon_0}(\\sqrt{x^2+R^2} - x)$。",
          ),
        },
        {
          value: fq((K * Q) / x),
          why: t(
            "That treats the disk as a point charge at its centre; the rest of the disk is farther away.",
            "这是把圆盘当作盘心处的点电荷；盘上其余部分更远。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$\\sqrt{x^{2} + R^{2}} = ${show(fq(hyp * 100))}\\ \\mathrm{cm}$, so $\\sqrt{x^{2} + R^{2}} - x = ${show(fq((hyp - x) * 100))}\\ \\mathrm{cm} = ${show(fq(hyp - x))}\\ \\mathrm{m}$.\n\n$V = \\frac{${sci(c.s, -9)}}{2 \\times 8.85 \\times 10^{-12}} \\times ${show(fq(hyp - x))} \\approx ${qty(V, "V")}$.`,
          `$\\sqrt{x^{2} + R^{2}} = ${show(fq(hyp * 100))}\\ \\mathrm{cm}$，所以 $\\sqrt{x^{2} + R^{2}} - x = ${show(fq((hyp - x) * 100))}\\ \\mathrm{cm} = ${show(fq(hyp - x))}\\ \\mathrm{m}$。\n\n$V = \\frac{${sci(c.s, -9)}}{2 \\times 8.85 \\times 10^{-12}} \\times ${show(fq(hyp - x))} \\approx ${qty(V, "V")}$。`,
        ),
        t(
          `The disk's charge is $Q = \\sigma\\pi R^{2} \\approx ${show(fq(Q))}\\ \\mathrm{C}$. Every piece is between $x$ and $\\sqrt{x^2+R^2}$ away, so $V$ must lie between $\\frac{kQ}{\\sqrt{x^2+R^2}} \\approx ${show(fq((K * Q) / hyp))}\\ \\mathrm{V}$ and $\\frac{kQ}{x} \\approx ${show(fq((K * Q) / x))}\\ \\mathrm{V}$, and it does. ✓`,
          `圆盘电荷 $Q = \\sigma\\pi R^{2} \\approx ${show(fq(Q))}\\ \\mathrm{C}$。各小段到该点的距离在 $x$ 与 $\\sqrt{x^2+R^2}$ 之间，所以 $V$ 应介于 $\\frac{kQ}{\\sqrt{x^2+R^2}} \\approx ${show(fq((K * Q) / hyp))}\\ \\mathrm{V}$ 与 $\\frac{kQ}{x} \\approx ${show(fq((K * Q) / x))}\\ \\mathrm{V}$ 之间，确实如此。✓`,
        ),
      ),
    });
  },
};

const potentialOfVaryingRod: KnowledgePointDef = {
  id: "potential-of-a-rod-with-varying-density",
  title: t("The potential of a rod whose charge density varies", "电荷密度变化的棒的电势"),
  explanation: t(
    `With $dq = \\lambda(x)\\,dx$ the potential is $V = \\int\\frac{k\\lambda(x)\\,dx}{r}$. For a rod on the $x$-axis from $a$ to $b$ with $\\lambda = Ax$, seen from the origin, $r = x$ and
$$V = \\int_a^b \\frac{kAx\\,dx}{x} = kA(b - a).$$
Each piece of length $dx$ contributes the same $kA\\,dx$: the farther pieces carry more charge in proportion to their distance.

> **Watch out.** This is the potential, $\\int\\frac{k\\,dq}{r}$, not the field, $\\int\\frac{k\\,dq}{r^{2}}$, which gives $kA\\ln\\frac{b}{a}$ instead.`,
    `取 $dq = \\lambda(x)\\,dx$，电势为 $V = \\int\\frac{k\\lambda(x)\\,dx}{r}$。棒在 $x$ 轴上从 $a$ 到 $b$，$\\lambda = Ax$，从原点看 $r = x$，
$$V = \\int_a^b \\frac{kAx\\,dx}{x} = kA(b - a)。$$
每段 $dx$ 的贡献都是 $kA\\,dx$：越远的小段所带电荷按距离成比例增多。

> **注意。** 这是电势 $\\int\\frac{k\\,dq}{r}$，不是电场 $\\int\\frac{k\\,dq}{r^{2}}$，后者给出 $kA\\ln\\frac{b}{a}$。`,
  ),
  generate(rng) {
    const c = rng.cycle(varyingRodCases);
    const A = c.A * 1e-9;
    const V = fq(K * A * (c.b - c.a));
    const Q = (A / 2) * (c.b * c.b - c.a * c.a);
    return quantityProblem({
      prompt: t(
        `A thin rod lies on the $x$-axis from $x = ${c.a}\\ \\mathrm{m}$ to $x = ${c.b}\\ \\mathrm{m}$, with charge per unit length $\\lambda = Ax$ and $A = ${c.A}\\ \\mathrm{nC/m^2}$. Find the electric potential at the origin, taking $V = 0$ far away. Take $k = 9.0 \\times 10^{9}\\ \\mathrm{N \\cdot m^2/C^2}$.`,
        `细棒放在 $x$ 轴上，从 $x = ${c.a}\\ \\mathrm{m}$ 到 $x = ${c.b}\\ \\mathrm{m}$，电荷线密度 $\\lambda = Ax$，$A = ${c.A}\\ \\mathrm{nC/m^2}$。取无穷远处 $V = 0$，求原点处的电势。取 $k = 9.0 \\times 10^{9}\\ \\mathrm{N \\cdot m^2/C^2}$。`,
      ),
      answer: V,
      unit: "V",
      mistakes: [
        {
          value: fq(K * A * Math.log(c.b / c.a)),
          why: t(
            "That integrates $\\frac{k\\,dq}{r^2}$, the field; the potential is $\\int\\frac{k\\,dq}{r}$.",
            "这是对 $\\frac{k\\,dq}{r^2}$ 积分，得到的是电场；电势是 $\\int\\frac{k\\,dq}{r}$。",
          ),
        },
        {
          value: fq((K * Q) / c.a),
          why: t("That puts all the charge at the near end; most of it is farther away.", "这是把全部电荷放在近端；大部分电荷更远。"),
        },
      ],
      solution: withCheck(
        t(
          `$V = kA(b - a) = 9.0 \\times 10^{9} \\times ${sci(c.A, -9)} \\times (${c.b} - ${c.a}) = ${qty(V, "V")}$.`,
          `$V = kA(b - a) = 9.0 \\times 10^{9} \\times ${sci(c.A, -9)} \\times (${c.b} - ${c.a}) = ${qty(V, "V")}$。`,
        ),
        t(
          `The rod carries $Q = \\frac{A}{2}(b^2 - a^2) \\approx ${show(fq(Q))}\\ \\mathrm{C}$; all at $b$ would give $\\frac{kQ}{b} \\approx ${show(fq((K * Q) / c.b))}\\ \\mathrm{V}$, all at $a$ would give $\\frac{kQ}{a} \\approx ${show(fq((K * Q) / c.a))}\\ \\mathrm{V}$, and the answer lies between. ✓`,
          `棒上电荷 $Q = \\frac{A}{2}(b^2 - a^2) \\approx ${show(fq(Q))}\\ \\mathrm{C}$；全部放在 $b$ 处得 $\\frac{kQ}{b} \\approx ${show(fq((K * Q) / c.b))}\\ \\mathrm{V}$，全部放在 $a$ 处得 $\\frac{kQ}{a} \\approx ${show(fq((K * Q) / c.a))}\\ \\mathrm{V}$，结果介于两者之间。✓`,
        ),
      ),
    });
  },
};

/** potentialOfContinuousDistributions is the topic of potentials of rods and disks by integration. */
export const potentialOfContinuousDistributions: TopicDef = {
  id: "potential-of-continuous-distributions",
  title: t("Potential of Continuous Charge Distributions", "连续分布电荷的电势"),
  summary: t(
    "Add the potentials of the pieces of a charged rod, a disk and a rod of varying density by integration.",
    "用积分把带电棒、圆盘以及电荷密度变化的棒各小段的电势相加。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["potential-by-integration"],
  encompasses: [],
  intro: t(
    `Potential is a scalar: $V = \\int\\frac{k\\,dq}{r}$ needs no components, only the distance of each piece. Choose pieces at a single distance, a length of a rod or a ring of a disk, and the integral is short.`,
    `电势是标量：$V = \\int\\frac{k\\,dq}{r}$ 不需要分解分量，只需要每一小段的距离。选取与该点距离相同的小段，如棒上的一小段、圆盘上的一个圆环，积分就很简短。`,
  ),
  knowledgePoints: [potentialOfRod, potentialOfDisk, potentialOfVaryingRod],
};

// Resistance by integration

const ohmM = (m: number, e: number) => `${sci(m, e)}\\ \\Omega \\cdot \\mathrm{m}`;

const taperCases: readonly { readonly m: number; readonly e: number; readonly L: number; readonly a: number; readonly b: number }[] = [
  { m: 1.1, e: -6, L: 20, a: 0.5, b: 1 },
  { m: 3.5, e: -5, L: 10, a: 1, b: 3 },
  { m: 1.7, e: -8, L: 50, a: 0.2, b: 0.6 },
  { m: 2.8, e: -8, L: 40, a: 0.25, b: 1 },
  { m: 1.1, e: -6, L: 30, a: 0.4, b: 1.2 },
  { m: 3.5, e: -5, L: 5, a: 2, b: 5 },
  { m: 5.6, e: -8, L: 25, a: 0.1, b: 0.4 },
  { m: 1, e: -7, L: 60, a: 0.3, b: 0.9 },
  { m: 4.9, e: -7, L: 15, a: 0.5, b: 2 },
  { m: 1.7, e: -8, L: 100, a: 0.1, b: 0.3 },
  { m: 6, e: -5, L: 8, a: 1.5, b: 4.5 },
  { m: 2, e: -6, L: 12, a: 0.6, b: 1.8 },
];

/** taperFigure draws a conductor shaped as a truncated cone, with its end radii and length marked. */
const taperFigure = () => {
  const body = [
    `<path d="M40 85 L200 60 M40 115 L200 140" stroke-width="2"/>`,
    `<ellipse cx="40" cy="100" rx="5" ry="15" stroke-width="2"/>`,
    `<ellipse cx="200" cy="100" rx="13" ry="40" stroke-width="2"/>`,
    `<path d="M40 100 H200" stroke-dasharray="4 3" stroke-width="1"/>`,
    `<path d="M40 100 V85 M200 100 V60" stroke-width="1"/>`,
    label(28, 96, "a"),
    label(222, 84, "b"),
    `<path d="M40 165 H200" stroke-width="1"/>`,
    arrowHead(40, 165, -1, 0),
    arrowHead(200, 165, 1, 0),
    label(120, 160, "L"),
  ].join("");
  return fig(
    svg(250, 185, body),
    "A conductor shaped like a truncated cone, of length L, with end radii a and b.",
    "长为 L、两端半径分别为 a 和 b 的圆台形导体。",
  );
};

const taperedRod: KnowledgePointDef = {
  id: "resistance-of-a-tapered-conductor",
  title: t("The resistance of a tapered conductor", "锥形导体的电阻"),
  explanation: t(
    `$R = \\frac{\\rho L}{A}$ holds only for a uniform cross-section. When the area changes along the conductor, cut it into thin slices in series: a slice of thickness $dx$ and area $A(x)$ has $dR = \\frac{\\rho\\,dx}{A(x)}$, and
$$R = \\int_0^L \\frac{\\rho\\,dx}{A(x)}.$$
For a truncated cone whose radius grows linearly from $a$ to $b$, $A = \\pi r^{2}$ with $dx = \\frac{L}{b - a}dr$, so
$$R = \\frac{\\rho L}{b - a}\\int_a^b \\frac{dr}{\\pi r^{2}} = \\frac{\\rho L}{\\pi ab}.$$

> **Watch out.** The average radius $\\frac{a + b}{2}$ does not give the right area: the narrow part, where $\\frac{1}{A}$ is large, counts for more.`,
    `$R = \\frac{\\rho L}{A}$ 只适用于横截面均匀的导体。横截面沿导体变化时，把导体分成许多串联的薄片：厚 $dx$、面积 $A(x)$ 的薄片电阻为 $dR = \\frac{\\rho\\,dx}{A(x)}$，
$$R = \\int_0^L \\frac{\\rho\\,dx}{A(x)}。$$
对于半径从 $a$ 线性增大到 $b$ 的圆台，$A = \\pi r^{2}$，$dx = \\frac{L}{b - a}dr$，所以
$$R = \\frac{\\rho L}{b - a}\\int_a^b \\frac{dr}{\\pi r^{2}} = \\frac{\\rho L}{\\pi ab}。$$

> **注意。** 用平均半径 $\\frac{a + b}{2}$ 得不到正确的面积：细的部分 $\\frac{1}{A}$ 大，作用更大。`,
  ),
  generate(rng) {
    const c = rng.cycle(taperCases);
    const rho = c.m * 10 ** c.e;
    const [L, a, b] = [c.L / 100, c.a / 1000, c.b / 1000];
    const R = fq((rho * L) / (Math.PI * a * b));
    const avg = (a + b) / 2;
    return {
      ...quantityProblem({
        prompt: t(
          `A conductor of resistivity $${ohmM(c.m, c.e)}$ is shaped like a truncated cone $${c.L}\\ \\mathrm{cm}$ long. The radius of one end is $${c.a}\\ \\mathrm{mm}$ and of the other $${c.b}\\ \\mathrm{mm}$, and it grows evenly along the length. Find the resistance between the two flat ends.`,
          `电阻率为 $${ohmM(c.m, c.e)}$ 的导体做成长 $${c.L}\\ \\mathrm{cm}$ 的圆台形，一端半径 $${c.a}\\ \\mathrm{mm}$，另一端半径 $${c.b}\\ \\mathrm{mm}$，半径沿长度均匀增大。求两个端面之间的电阻。`,
        ),
        answer: R,
        unit: "Ω",
        mistakes: [
          {
            value: fq((rho * L) / (Math.PI * avg * avg)),
            why: t(
              "The average radius does not give the right result; integrate $\\frac{\\rho\\,dx}{\\pi r^2}$.",
              "用平均半径得不到正确结果；要对 $\\frac{\\rho\\,dx}{\\pi r^2}$ 积分。",
            ),
          },
          {
            value: fq((rho * L) / (Math.PI * a * a)),
            why: t("That takes the narrow end's area for the whole length.", "这是把细端的面积用于整个长度。"),
          },
        ],
        solution: withCheck(
          t(
            `$R = \\frac{\\rho L}{\\pi ab} = \\frac{${sci(c.m, c.e)} \\times ${show(fq(L))}}{\\pi \\times ${sci(c.a, -3)} \\times ${sci(c.b, -3)}} \\approx ${qty(R, "Ω")}$.`,
            `$R = \\frac{\\rho L}{\\pi ab} = \\frac{${sci(c.m, c.e)} \\times ${show(fq(L))}}{\\pi \\times ${sci(c.a, -3)} \\times ${sci(c.b, -3)}} \\approx ${qty(R, "Ω")}$。`,
          ),
          t(
            `A uniform rod as wide as the wide end would have $\\frac{\\rho L}{\\pi b^{2}} \\approx ${show(fq((rho * L) / (Math.PI * b * b)))}\\ \\Omega$, and one as narrow as the narrow end $\\frac{\\rho L}{\\pi a^{2}} \\approx ${show(fq((rho * L) / (Math.PI * a * a)))}\\ \\Omega$; the cone lies between. ✓`,
            `与粗端一样粗的均匀棒电阻为 $\\frac{\\rho L}{\\pi b^{2}} \\approx ${show(fq((rho * L) / (Math.PI * b * b)))}\\ \\Omega$，与细端一样细的为 $\\frac{\\rho L}{\\pi a^{2}} \\approx ${show(fq((rho * L) / (Math.PI * a * a)))}\\ \\Omega$；圆台介于两者之间。✓`,
          ),
        ),
      }),
      figure: taperFigure(),
    };
  },
};

const coaxCases: readonly { readonly rho: number; readonly a: number; readonly b: number; readonly L: number }[] = [
  { rho: 100, a: 1, b: 3, L: 50 },
  { rho: 50, a: 2, b: 6, L: 20 },
  { rho: 200, a: 0.5, b: 2, L: 100 },
  { rho: 30, a: 1, b: 4, L: 10 },
  { rho: 500, a: 2, b: 5, L: 80 },
  { rho: 80, a: 0.5, b: 1.5, L: 40 },
  { rho: 1000, a: 1, b: 5, L: 200 },
  { rho: 20, a: 3, b: 9, L: 25 },
  { rho: 150, a: 0.8, b: 2.4, L: 60 },
  { rho: 400, a: 1.5, b: 6, L: 120 },
  { rho: 60, a: 2, b: 8, L: 30 },
  { rho: 250, a: 1, b: 2, L: 75 },
];

const coaxialLeak: KnowledgePointDef = {
  id: "resistance-between-coaxial-cylinders",
  title: t("The resistance between coaxial cylinders", "同轴圆柱面之间的电阻"),
  explanation: t(
    `When current flows outwards from an inner cylinder of radius $a$ to an outer one of radius $b$ through a material of resistivity $\\rho$, it crosses thin cylindrical shells in series. A shell of radius $r$, thickness $dr$ and length $L$ has area $2\\pi rL$ across the current, so
$$R = \\int_a^b \\frac{\\rho\\,dr}{2\\pi rL} = \\frac{\\rho}{2\\pi L}\\ln\\frac{b}{a}.$$
The same result gives the leakage resistance of a coaxial cable's insulation.

> **Watch out.** The current flows **radially**, so the length in $\\frac{\\rho\\,\\ell}{A}$ is the gap $dr$ and the area is the shell's, $2\\pi rL$, not the end area of the cylinder.`,
    `电流从半径为 $a$ 的内圆柱面经电阻率为 $\\rho$ 的材料沿径向流到半径为 $b$ 的外圆柱面，依次穿过许多串联的薄圆柱壳。半径 $r$、厚 $dr$、长 $L$ 的柱壳与电流垂直的面积为 $2\\pi rL$，所以
$$R = \\int_a^b \\frac{\\rho\\,dr}{2\\pi rL} = \\frac{\\rho}{2\\pi L}\\ln\\frac{b}{a}。$$
同轴电缆绝缘层的漏电阻也由此式给出。

> **注意。** 电流沿**径向**流动，所以 $\\frac{\\rho\\,\\ell}{A}$ 中的长度是间隙 $dr$，面积是柱壳的面积 $2\\pi rL$，而不是圆柱的端面积。`,
  ),
  generate(rng) {
    const c = rng.cycle(coaxCases);
    const [a, b, L] = [c.a / 100, c.b / 100, c.L / 100];
    const R = fq((c.rho / (2 * Math.PI * L)) * Math.log(b / a));
    const thick = b - a;
    return quantityProblem({
      prompt: t(
        `A metal rod of radius $${c.a}\\ \\mathrm{cm}$ lies along the axis of a metal tube of inner radius $${c.b}\\ \\mathrm{cm}$, both $${c.L}\\ \\mathrm{cm}$ long. The space between them is filled with a poorly conducting material of resistivity $${c.rho}\\ \\Omega \\cdot \\mathrm{m}$. Find the resistance between the rod and the tube.`,
        `半径 $${c.a}\\ \\mathrm{cm}$ 的金属棒沿内半径 $${c.b}\\ \\mathrm{cm}$ 的金属管轴线放置，两者都长 $${c.L}\\ \\mathrm{cm}$。它们之间充满电阻率为 $${c.rho}\\ \\Omega \\cdot \\mathrm{m}$ 的不良导体。求棒与管之间的电阻。`,
      ),
      answer: R,
      unit: "Ω",
      mistakes: [
        {
          value: fq((c.rho * thick) / (2 * Math.PI * a * L)),
          why: t(
            "That uses the area at the inner rod for the whole gap; the area $2\\pi rL$ grows outwards.",
            "这是把内棒处的面积用于整个间隙；面积 $2\\pi rL$ 向外增大。",
          ),
        },
        {
          value: fq((c.rho * L) / (Math.PI * (b * b - a * a))),
          why: t(
            "That sends the current along the axis; it flows radially, from the rod to the tube.",
            "这是让电流沿轴线流动；电流是从棒沿径向流到管。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$R = \\frac{\\rho}{2\\pi L}\\ln\\frac{b}{a} = \\frac{${c.rho}}{2\\pi \\times ${show(fq(L))}}\\ln\\frac{${c.b}}{${c.a}} \\approx ${qty(R, "Ω")}$.`,
          `$R = \\frac{\\rho}{2\\pi L}\\ln\\frac{b}{a} = \\frac{${c.rho}}{2\\pi \\times ${show(fq(L))}}\\ln\\frac{${c.b}}{${c.a}} \\approx ${qty(R, "Ω")}$。`,
        ),
        t(
          `Using the outer area $2\\pi bL$ for the whole gap gives $\\frac{\\rho(b - a)}{2\\pi bL} \\approx ${show(fq((c.rho * thick) / (2 * Math.PI * b * L)))}\\ \\Omega$, and the inner area $2\\pi aL$ gives $${show(fq((c.rho * thick) / (2 * Math.PI * a * L)))}\\ \\Omega$; the answer lies between. ✓`,
          `对整个间隙都用外表面积 $2\\pi bL$ 得 $\\frac{\\rho(b - a)}{2\\pi bL} \\approx ${show(fq((c.rho * thick) / (2 * Math.PI * b * L)))}\\ \\Omega$，都用内表面积 $2\\pi aL$ 得 $${show(fq((c.rho * thick) / (2 * Math.PI * a * L)))}\\ \\Omega$；结果介于两者之间。✓`,
        ),
      ),
    });
  },
};

const sphereCases: readonly { readonly rho: number; readonly a: number; readonly b: number }[] = [
  { rho: 100, a: 2, b: 5 },
  { rho: 50, a: 1, b: 3 },
  { rho: 200, a: 5, b: 10 },
  { rho: 30, a: 3, b: 8 },
  { rho: 500, a: 4, b: 12 },
  { rho: 80, a: 2, b: 4 },
  { rho: 1000, a: 10, b: 25 },
  { rho: 20, a: 1, b: 2 },
  { rho: 150, a: 6, b: 15 },
  { rho: 400, a: 5, b: 20 },
  { rho: 60, a: 1.5, b: 4.5 },
  { rho: 250, a: 8, b: 16 },
];

const sphericalLeak: KnowledgePointDef = {
  id: "resistance-between-concentric-spheres",
  title: t("The resistance between concentric spheres", "同心球面之间的电阻"),
  explanation: t(
    `Current flowing radially from a sphere of radius $a$ to a concentric sphere of radius $b$ crosses spherical shells of area $4\\pi r^{2}$ in series:
$$R = \\int_a^b \\frac{\\rho\\,dr}{4\\pi r^{2}} = \\frac{\\rho}{4\\pi}\\left(\\frac{1}{a} - \\frac{1}{b}\\right).$$
Most of the resistance lies near the inner sphere, where the area is small. As $b \\to \\infty$, $R \\to \\frac{\\rho}{4\\pi a}$: this is the resistance of a buried ball electrode to the far ground.

> **Watch out.** It is $\\frac{1}{a} - \\frac{1}{b}$, not $\\frac{1}{b - a}$ or $b - a$: the area changes as $r^{2}$ across the gap.`,
    `电流从半径为 $a$ 的球面沿径向流到半径为 $b$ 的同心球面，依次穿过面积为 $4\\pi r^{2}$ 的串联球壳：
$$R = \\int_a^b \\frac{\\rho\\,dr}{4\\pi r^{2}} = \\frac{\\rho}{4\\pi}\\left(\\frac{1}{a} - \\frac{1}{b}\\right)。$$
电阻大部分集中在内球附近，那里面积小。$b \\to \\infty$ 时 $R \\to \\frac{\\rho}{4\\pi a}$，这就是埋在地下的球形电极对远处大地的电阻。

> **注意。** 是 $\\frac{1}{a} - \\frac{1}{b}$，不是 $\\frac{1}{b - a}$，也不是 $b - a$：面积在间隙中按 $r^{2}$ 变化。`,
  ),
  generate(rng) {
    const c = rng.cycle(sphereCases);
    const [a, b] = [c.a / 100, c.b / 100];
    const R = fq((c.rho / (4 * Math.PI)) * (1 / a - 1 / b));
    const gap = b - a;
    return quantityProblem({
      prompt: t(
        `A metal ball of radius $${c.a}\\ \\mathrm{cm}$ sits at the centre of a thin metal shell of radius $${c.b}\\ \\mathrm{cm}$. The space between them is filled with a material of resistivity $${c.rho}\\ \\Omega \\cdot \\mathrm{m}$. Find the resistance between the ball and the shell.`,
        `半径 $${c.a}\\ \\mathrm{cm}$ 的金属球位于半径 $${c.b}\\ \\mathrm{cm}$ 的薄金属球壳中心，两者之间充满电阻率为 $${c.rho}\\ \\Omega \\cdot \\mathrm{m}$ 的材料。求球与球壳之间的电阻。`,
      ),
      answer: R,
      unit: "Ω",
      mistakes: [
        {
          value: fq(c.rho / (4 * Math.PI * a)),
          why: t(
            "That is the resistance to a shell infinitely far away; the shell at $b$ removes $\\frac{\\rho}{4\\pi b}$.",
            "这是到无穷远处球壳的电阻；$b$ 处的球壳要减去 $\\frac{\\rho}{4\\pi b}$。",
          ),
        },
        {
          value: fq((c.rho * gap) / (4 * Math.PI * a * a)),
          why: t(
            "That uses the area of the ball for the whole gap; the area $4\\pi r^2$ grows outwards.",
            "这是把小球的面积用于整个间隙；面积 $4\\pi r^2$ 向外增大。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$R = \\frac{\\rho}{4\\pi}\\left(\\frac{1}{a} - \\frac{1}{b}\\right) = \\frac{${c.rho}}{4\\pi}\\left(\\frac{1}{${show(fq(a))}} - \\frac{1}{${show(fq(b))}}\\right) \\approx ${qty(R, "Ω")}$.`,
          `$R = \\frac{\\rho}{4\\pi}\\left(\\frac{1}{a} - \\frac{1}{b}\\right) = \\frac{${c.rho}}{4\\pi}\\left(\\frac{1}{${show(fq(a))}} - \\frac{1}{${show(fq(b))}}\\right) \\approx ${qty(R, "Ω")}$。`,
        ),
        t(
          `$\\frac{1}{a} - \\frac{1}{b} = \\frac{b - a}{ab}$, so $R = \\frac{\\rho(b - a)}{4\\pi ab}$: a slab of thickness $b - a$ whose area is $4\\pi ab$, between the inner area $4\\pi a^2$ and the outer $4\\pi b^2$. ✓`,
          `$\\frac{1}{a} - \\frac{1}{b} = \\frac{b - a}{ab}$，所以 $R = \\frac{\\rho(b - a)}{4\\pi ab}$：相当于厚 $b - a$、面积 $4\\pi ab$ 的板，面积介于内表面积 $4\\pi a^2$ 与外表面积 $4\\pi b^2$ 之间。✓`,
        ),
      ),
    });
  },
};

/** resistanceByIntegration is the topic of resistances of tapered, cylindrical and spherical conductors by integration. */
export const resistanceByIntegration: TopicDef = {
  id: "resistance-by-integration",
  title: t("Resistance by Integration", "用积分求电阻"),
  summary: t(
    "Add the resistances of thin slices in series to find the resistance of a tapered conductor and between coaxial cylinders or concentric spheres.",
    "把串联薄层的电阻相加，求锥形导体以及同轴圆柱面、同心球面之间的电阻。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["resistivity"],
  encompasses: [],
  intro: t(
    `When a conductor's cross-section changes along the path of the current, $R = \\frac{\\rho L}{A}$ applies only to a thin slice. The slices are in series, so their resistances add: $R = \\int\\frac{\\rho\\,d\\ell}{A}$, with $d\\ell$ along the current and $A$ across it.`,
    `当导体横截面沿电流路径变化时，$R = \\frac{\\rho L}{A}$ 只适用于一个薄层。各薄层串联，电阻相加：$R = \\int\\frac{\\rho\\,d\\ell}{A}$，其中 $d\\ell$ 沿电流方向，$A$ 与电流垂直。`,
  ),
  knowledgePoints: [taperedRod, coaxialLeak, sphericalLeak],
};

// Energy in RC circuits

const chargeEnergyCases: readonly { readonly C: number; readonly E: number; readonly V0: number }[] = [
  { C: 100, E: 12, V0: 0 },
  { C: 470, E: 9, V0: 3 },
  { C: 220, E: 20, V0: 0 },
  { C: 50, E: 30, V0: 10 },
  { C: 1000, E: 6, V0: 0 },
  { C: 330, E: 15, V0: 5 },
  { C: 200, E: 24, V0: 0 },
  { C: 10, E: 100, V0: 40 },
  { C: 680, E: 5, V0: 0 },
  { C: 150, E: 40, V0: 20 },
  { C: 2200, E: 3, V0: 0 },
  { C: 47, E: 60, V0: 15 },
];

const mJ = (CuF: number, V2: number) => fq(CuF * V2 * 1e-3);

const chargingEnergy: KnowledgePointDef = {
  id: "heat-in-charging-a-capacitor",
  title: t("The heat produced in charging a capacitor", "电容器充电时产生的热量"),
  explanation: t(
    `A battery of emf $\\mathcal{E}$ charges a capacitor $C$ through a resistor. It moves charge $\\Delta Q$ across its whole emf, so it does work $W = \\mathcal{E}\\,\\Delta Q$; the capacitor's energy rises by $\\Delta U$; the rest becomes heat in the resistor, $H = W - \\Delta U$, whatever the resistance.
- From empty: $W = C\\mathcal{E}^{2}$, $\\Delta U = \\frac{1}{2}C\\mathcal{E}^{2}$, so $H = \\frac{1}{2}C\\mathcal{E}^{2}$: half the battery's work is lost.
- From $V_0$ to $\\mathcal{E}$: $\\Delta Q = C(\\mathcal{E} - V_0)$, $W = C\\mathcal{E}(\\mathcal{E} - V_0)$, $\\Delta U = \\frac{1}{2}C(\\mathcal{E}^{2} - V_0^{2})$, so $H = \\frac{1}{2}C(\\mathcal{E} - V_0)^{2}$.

> **Watch out.** The battery's work is $\\mathcal{E}\\Delta Q$, not $\\frac{1}{2}\\mathcal{E}\\Delta Q$: every coulomb crosses the full emf. The heat does not depend on $R$, which sets only how fast it happens.`,
    `电动势为 $\\mathcal{E}$ 的电池通过电阻给电容器 $C$ 充电。它把电荷 $\\Delta Q$ 移过整个电动势，做功 $W = \\mathcal{E}\\,\\Delta Q$；电容器能量增加 $\\Delta U$；其余变为电阻上的热量 $H = W - \\Delta U$，与电阻大小无关。
- 从不带电开始：$W = C\\mathcal{E}^{2}$，$\\Delta U = \\frac{1}{2}C\\mathcal{E}^{2}$，所以 $H = \\frac{1}{2}C\\mathcal{E}^{2}$：电池做功的一半损失了。
- 从 $V_0$ 充到 $\\mathcal{E}$：$\\Delta Q = C(\\mathcal{E} - V_0)$，$W = C\\mathcal{E}(\\mathcal{E} - V_0)$，$\\Delta U = \\frac{1}{2}C(\\mathcal{E}^{2} - V_0^{2})$，所以 $H = \\frac{1}{2}C(\\mathcal{E} - V_0)^{2}$。

> **注意。** 电池做的功是 $\\mathcal{E}\\Delta Q$，不是 $\\frac{1}{2}\\mathcal{E}\\Delta Q$：每库仑电荷都经过了整个电动势。热量与 $R$ 无关，$R$ 只决定过程的快慢。`,
  ),
  generate(rng) {
    const c = rng.cycle(chargeEnergyCases);
    const d = c.E - c.V0;
    const H = mJ(c.C, 0.5 * d * d);
    const W = mJ(c.C, c.E * d);
    const dU = mJ(c.C, 0.5 * (c.E * c.E - c.V0 * c.V0));
    const start =
      c.V0 === 0
        ? t("is uncharged", "不带电")
        : t(`is already charged to $${c.V0}\\ \\mathrm{V}$, with the same polarity`, `已充电到 $${c.V0}\\ \\mathrm{V}$，极性与电池一致`);
    return quantityProblem({
      prompt: t(
        `A $${c.C}\\ \\mu\\mathrm{F}$ capacitor that ${start.en} is connected through a resistor to an ideal $${c.E}\\ \\mathrm{V}$ battery and left until the current stops. How much heat is produced in the resistor, in millijoules?`,
        `一个 $${c.C}\\ \\mu\\mathrm{F}$ 的电容器${start["zh-CN"]}，通过电阻接到 $${c.E}\\ \\mathrm{V}$ 的理想电池上，直到电流停止。电阻上产生多少热量（以毫焦为单位）？`,
      ),
      answer: H,
      unit: "mJ",
      mistakes:
        c.V0 === 0
          ? [
              {
                value: W,
                why: t(
                  "$C\\mathcal{E}^2$ is the battery's work; half of it stays in the capacitor.",
                  "$C\\mathcal{E}^2$ 是电池做的功；其中一半储存在电容器里。",
                ),
              },
              {
                value: mJ(c.C, 0.25 * d * d),
                why: t(
                  "The heat is half the battery's work, $\\frac{1}{2}C\\mathcal{E}^2$, not a quarter.",
                  "热量是电池做功的一半 $\\frac{1}{2}C\\mathcal{E}^2$，不是四分之一。",
                ),
              },
            ]
          : [
              {
                value: dU,
                why: t(
                  "That is the rise in the capacitor's energy; the heat is the battery's work minus it.",
                  "这是电容器能量的增加；热量是电池做功减去它。",
                ),
              },
              {
                value: mJ(c.C, 0.5 * c.E * c.E),
                why: t("That ignores the charge already on the capacitor.", "这忽略了电容器上原有的电荷。"),
              },
            ],
      solution: withCheck(
        t(
          `$\\Delta Q = C(\\mathcal{E} - V_0) = ${c.C}\\ \\mu\\mathrm{F} \\times ${d}\\ \\mathrm{V} = ${c.C * d}\\ \\mu\\mathrm{C}$. The battery does $W = \\mathcal{E}\\Delta Q = ${qty(W, "mJ")}$ and the capacitor gains $\\Delta U = \\frac{1}{2}C(\\mathcal{E}^2 - V_0^2) = ${qty(dU, "mJ")}$.\n\n$H = W - \\Delta U = ${qty(H, "mJ")}$.`,
          `$\\Delta Q = C(\\mathcal{E} - V_0) = ${c.C}\\ \\mu\\mathrm{F} \\times ${d}\\ \\mathrm{V} = ${c.C * d}\\ \\mu\\mathrm{C}$。电池做功 $W = \\mathcal{E}\\Delta Q = ${qty(W, "mJ")}$，电容器能量增加 $\\Delta U = \\frac{1}{2}C(\\mathcal{E}^2 - V_0^2) = ${qty(dU, "mJ")}$。\n\n$H = W - \\Delta U = ${qty(H, "mJ")}$。`,
        ),
        t(
          `$\\frac{1}{2}C(\\mathcal{E} - V_0)^{2} = \\frac{1}{2} \\times ${c.C} \\times 10^{-6} \\times ${d}^{2}\\ \\mathrm{J} = ${show(H)}\\ \\mathrm{mJ}$, the same. ✓`,
          `$\\frac{1}{2}C(\\mathcal{E} - V_0)^{2} = \\frac{1}{2} \\times ${c.C} \\times 10^{-6} \\times ${d}^{2}\\ \\mathrm{J} = ${show(H)}\\ \\mathrm{mJ}$，结果相同。✓`,
        ),
      ),
    });
  },
};

const storedCases: readonly { readonly C: number; readonly R: number; readonly E: number; readonly t: number }[] = [
  { C: 100, R: 10, E: 12, t: 1000 },
  { C: 470, R: 2, E: 9, t: 470 },
  { C: 220, R: 5, E: 20, t: 2200 },
  { C: 50, R: 20, E: 30, t: 500 },
  { C: 1000, R: 1, E: 6, t: 2000 },
  { C: 330, R: 3, E: 15, t: 495 },
  { C: 200, R: 10, E: 24, t: 1000 },
  { C: 10, R: 100, E: 100, t: 3000 },
  { C: 680, R: 1.5, E: 5, t: 1020 },
  { C: 150, R: 4, E: 40, t: 300 },
  { C: 2200, R: 0.5, E: 3, t: 1650 },
  { C: 47, R: 20, E: 60, t: 1410 },
];

const storedWhileCharging: KnowledgePointDef = {
  id: "energy-stored-while-charging",
  title: t("The energy stored while a capacitor charges", "电容器充电过程中储存的能量"),
  explanation: t(
    `While a capacitor charges from empty through $R$, its voltage is $V = \\mathcal{E}(1 - e^{-t/\\tau})$ with $\\tau = RC$, so its energy is
$$U(t) = \\frac{1}{2}CV^{2} = \\frac{1}{2}C\\mathcal{E}^{2}\\left(1 - e^{-t/\\tau}\\right)^{2}.$$
After one time constant the charge is $63\\%$ of its final value, but the energy only $(0.632)^{2} \\approx 40\\%$.

> **Watch out.** Energy goes as $V^{2}$: square the whole bracket $(1 - e^{-t/\\tau})$, not just the exponential.`,
    `电容器从不带电开始经 $R$ 充电时，电压为 $V = \\mathcal{E}(1 - e^{-t/\\tau})$，$\\tau = RC$，所以能量为
$$U(t) = \\frac{1}{2}CV^{2} = \\frac{1}{2}C\\mathcal{E}^{2}\\left(1 - e^{-t/\\tau}\\right)^{2}。$$
经过一个时间常数，电荷达到终值的 $63\\%$，能量却只有 $(0.632)^{2} \\approx 40\\%$。

> **注意。** 能量与 $V^{2}$ 成正比：要把整个括号 $(1 - e^{-t/\\tau})$ 平方，而不只是指数项。`,
  ),
  generate(rng) {
    const c = rng.cycle(storedCases);
    const tau = c.R * c.C;
    const x = 1 - Math.exp(-c.t / tau);
    const full = 0.5 * c.C * c.E * c.E * 1e-3;
    const U = fq(full * x * x);
    return quantityProblem({
      prompt: t(
        `An uncharged $${c.C}\\ \\mu\\mathrm{F}$ capacitor is connected in series with a $${c.R}\\ \\mathrm{k\\Omega}$ resistor to an ideal $${c.E}\\ \\mathrm{V}$ battery at $t = 0$. How much energy is stored in the capacitor at $t = ${c.t}\\ \\mathrm{ms}$, in millijoules?`,
        `$t = 0$ 时，把不带电的 $${c.C}\\ \\mu\\mathrm{F}$ 电容器与 $${c.R}\\ \\mathrm{k\\Omega}$ 电阻串联接到 $${c.E}\\ \\mathrm{V}$ 的理想电池上。$t = ${c.t}\\ \\mathrm{ms}$ 时电容器储存多少能量（以毫焦为单位）？`,
      ),
      answer: U,
      unit: "mJ",
      mistakes: [
        {
          value: fq(full * x),
          why: t(
            "Energy goes as $V^2$: the bracket $(1 - e^{-t/\\tau})$ must be squared.",
            "能量与 $V^2$ 成正比：括号 $(1 - e^{-t/\\tau})$ 要平方。",
          ),
        },
        {
          value: fq(full * (1 - Math.exp((-2 * c.t) / tau))),
          why: t(
            "Square the whole bracket, not just the exponential: $(1 - e^{-t/\\tau})^2 \\ne 1 - e^{-2t/\\tau}$.",
            "要把整个括号平方，而不只是指数项：$(1 - e^{-t/\\tau})^2 \\ne 1 - e^{-2t/\\tau}$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$\\tau = RC = ${c.R}\\ \\mathrm{k\\Omega} \\times ${c.C}\\ \\mu\\mathrm{F} = ${show(fq(tau))}\\ \\mathrm{ms}$, so $\\frac{t}{\\tau} = ${show(fq(c.t / tau))}$ and $1 - e^{-t/\\tau} = ${show(fq(x))}$.\n\n$U = \\frac{1}{2}C\\mathcal{E}^{2}(1 - e^{-t/\\tau})^{2} = ${show(fq(full))}\\ \\mathrm{mJ} \\times ${show(fq(x))}^{2} \\approx ${qty(U, "mJ")}$.`,
          `$\\tau = RC = ${c.R}\\ \\mathrm{k\\Omega} \\times ${c.C}\\ \\mu\\mathrm{F} = ${show(fq(tau))}\\ \\mathrm{ms}$，所以 $\\frac{t}{\\tau} = ${show(fq(c.t / tau))}$，$1 - e^{-t/\\tau} = ${show(fq(x))}$。\n\n$U = \\frac{1}{2}C\\mathcal{E}^{2}(1 - e^{-t/\\tau})^{2} = ${show(fq(full))}\\ \\mathrm{mJ} \\times ${show(fq(x))}^{2} \\approx ${qty(U, "mJ")}$。`,
        ),
        t(
          `The voltage then is $${show(fq(c.E * x))}\\ \\mathrm{V}$, and $\\frac{1}{2}CV^{2} = \\frac{1}{2} \\times ${c.C} \\times 10^{-6} \\times ${show(fq(c.E * x))}^{2}\\ \\mathrm{J}$ gives the same, below the final $${show(fq(full))}\\ \\mathrm{mJ}$. ✓`,
          `此时电压为 $${show(fq(c.E * x))}\\ \\mathrm{V}$，$\\frac{1}{2}CV^{2} = \\frac{1}{2} \\times ${c.C} \\times 10^{-6} \\times ${show(fq(c.E * x))}^{2}\\ \\mathrm{J}$ 得到同样结果，小于最终的 $${show(fq(full))}\\ \\mathrm{mJ}$。✓`,
        ),
      ),
    });
  },
};

const fadeCases: readonly { readonly C: number; readonly R: number; readonly pct: number }[] = [
  { C: 100, R: 10, pct: 50 },
  { C: 470, R: 2, pct: 25 },
  { C: 220, R: 5, pct: 10 },
  { C: 50, R: 20, pct: 1 },
  { C: 1000, R: 1, pct: 50 },
  { C: 330, R: 3, pct: 20 },
  { C: 200, R: 10, pct: 5 },
  { C: 10, R: 100, pct: 50 },
  { C: 680, R: 1.5, pct: 30 },
  { C: 150, R: 4, pct: 2 },
  { C: 2200, R: 0.5, pct: 50 },
  { C: 47, R: 20, pct: 15 },
];

const energyFade: KnowledgePointDef = {
  id: "energy-falling-in-a-discharge",
  title: t("How fast a capacitor's energy falls in a discharge", "放电时电容器能量减小的快慢"),
  explanation: t(
    `In a discharge through $R$, the charge and the voltage fall as $e^{-t/\\tau}$ with $\\tau = RC$, so the energy $\\frac{1}{2}CV^{2}$ falls as $e^{-2t/\\tau}$: twice as fast. The energy falls to the fraction $f$ of its starting value when
$$e^{-2t/\\tau} = f, \\qquad t = \\frac{\\tau}{2}\\ln\\frac{1}{f}.$$
The energy halves in $\\frac{\\tau}{2}\\ln 2 \\approx 0.35\\tau$, the charge in $\\tau\\ln 2 \\approx 0.69\\tau$. All the stored energy ends up as heat in $R$.

> **Watch out.** $t = \\tau\\ln\\frac{1}{f}$ is the time for the **charge** to fall to $f$; the energy goes as the square of the charge.`,
    `电容器经 $R$ 放电时，电荷和电压按 $e^{-t/\\tau}$ 减小，$\\tau = RC$，所以能量 $\\frac{1}{2}CV^{2}$ 按 $e^{-2t/\\tau}$ 减小，快一倍。能量减小到初值的 $f$ 倍时，
$$e^{-2t/\\tau} = f，\\qquad t = \\frac{\\tau}{2}\\ln\\frac{1}{f}。$$
能量减半用时 $\\frac{\\tau}{2}\\ln 2 \\approx 0.35\\tau$，电荷减半用时 $\\tau\\ln 2 \\approx 0.69\\tau$。储存的能量最终全部变为 $R$ 上的热量。

> **注意。** $t = \\tau\\ln\\frac{1}{f}$ 是**电荷**减小到 $f$ 倍的时间；能量与电荷的平方成正比。`,
  ),
  generate(rng) {
    const c = rng.cycle(fadeCases);
    const tau = c.R * c.C;
    const f = c.pct / 100;
    const T = fq((tau / 2) * Math.log(1 / f));
    return quantityProblem({
      prompt: t(
        `A charged $${c.C}\\ \\mu\\mathrm{F}$ capacitor discharges through a $${c.R}\\ \\mathrm{k\\Omega}$ resistor. How long does it take for its stored energy to fall to $${c.pct}\\%$ of its starting value, in milliseconds?`,
        `已充电的 $${c.C}\\ \\mu\\mathrm{F}$ 电容器经 $${c.R}\\ \\mathrm{k\\Omega}$ 电阻放电。经过多长时间（以毫秒为单位）它储存的能量减小到初值的 $${c.pct}\\%$？`,
      ),
      answer: T,
      unit: "ms",
      mistakes: [
        {
          value: fq(tau * Math.log(1 / f)),
          why: t(
            "That is when the charge falls to that fraction; the energy, which goes as $Q^2$, falls twice as fast.",
            "这是电荷减小到该比例的时间；能量与 $Q^2$ 成正比，减小得快一倍。",
          ),
        },
        {
          value: fq(tau * (1 - f)),
          why: t(
            "The energy falls exponentially, not linearly: $e^{-2t/\\tau} = f$.",
            "能量按指数规律减小，不是线性的：$e^{-2t/\\tau} = f$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$\\tau = RC = ${c.R}\\ \\mathrm{k\\Omega} \\times ${c.C}\\ \\mu\\mathrm{F} = ${show(fq(tau))}\\ \\mathrm{ms}$.\n\n$e^{-2t/\\tau} = ${show(fq(f))}$ gives $t = \\frac{\\tau}{2}\\ln\\frac{1}{${show(fq(f))}} = \\frac{${show(fq(tau))}}{2} \\times ${show(fq(Math.log(1 / f)))} \\approx ${qty(T, "ms")}$.`,
          `$\\tau = RC = ${c.R}\\ \\mathrm{k\\Omega} \\times ${c.C}\\ \\mu\\mathrm{F} = ${show(fq(tau))}\\ \\mathrm{ms}$。\n\n由 $e^{-2t/\\tau} = ${show(fq(f))}$ 得 $t = \\frac{\\tau}{2}\\ln\\frac{1}{${show(fq(f))}} = \\frac{${show(fq(tau))}}{2} \\times ${show(fq(Math.log(1 / f)))} \\approx ${qty(T, "ms")}$。`,
        ),
        t(
          `At that time the charge is $e^{-t/\\tau} = ${show(fq(Math.sqrt(f)))}$ of its start, and its square is $${show(fq(f))}$, the energy fraction asked for. ✓`,
          `此时电荷为初值的 $e^{-t/\\tau} = ${show(fq(Math.sqrt(f)))}$ 倍，其平方为 $${show(fq(f))}$，正是所求的能量比例。✓`,
        ),
      ),
    });
  },
};

/** energyInRcCircuits is the topic of the battery's work, the heat and the stored energy in charging and discharging. */
export const energyInRcCircuits: TopicDef = {
  id: "energy-in-rc-circuits",
  title: t("Energy in RC Circuits", "RC 电路中的能量"),
  summary: t(
    "Follow the battery's work, the energy stored and the heat in the resistor while a capacitor charges and discharges.",
    "追踪电容器充放电时电池做的功、储存的能量以及电阻上的热量。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["rc-circuits"],
  encompasses: [],
  intro: t(
    `Charging a capacitor from a battery always wastes energy in the resistor, however small it is, and a discharge turns all the stored energy into heat. Energy goes as the square of the charge, so it rises and falls on its own timetable.`,
    `用电池给电容器充电，电阻上总会损耗能量，无论电阻多小；放电则把储存的能量全部变为热量。能量与电荷的平方成正比，所以它的增减有自己的时间规律。`,
  ),
  knowledgePoints: [chargingEnergy, storedWhileCharging, energyFade],
};

// RC circuits with several resistors

const rcNetCases: readonly {
  readonly kind: "a" | "b";
  readonly E: number;
  readonly R1: number;
  readonly R2: number;
  readonly C: number;
}[] = [
  { kind: "a", E: 12, R1: 2, R2: 4, C: 100 },
  { kind: "b", E: 9, R1: 3, R2: 6, C: 47 },
  { kind: "a", E: 24, R1: 6, R2: 3, C: 220 },
  { kind: "b", E: 12, R1: 4, R2: 2, C: 100 },
  { kind: "a", E: 9, R1: 1, R2: 2, C: 470 },
  { kind: "b", E: 20, R1: 10, R2: 5, C: 33 },
  { kind: "a", E: 15, R1: 10, R2: 10, C: 50 },
  { kind: "b", E: 6, R1: 2, R2: 3, C: 1000 },
  { kind: "a", E: 30, R1: 5, R2: 20, C: 10 },
  { kind: "b", E: 18, R1: 6, R2: 12, C: 150 },
  { kind: "a", E: 6, R1: 3, R2: 1, C: 680 },
  { kind: "b", E: 24, R1: 8, R2: 4, C: 22 },
];
type RcNet = (typeof rcNetCases)[number];

/** rcNetFigure draws circuit a, R₁ in series with R₂ and C in parallel, or circuit b, R₂ in parallel with R₁ and C in series. */
const rcNetFigure = (c: RcNet) => {
  const common = [
    { kind: "cell", from: [0, 2], to: [0, 0], label: "ℰ" },
    { kind: "switch", from: [0, 0], to: [1, 0], label: "S" },
    { kind: "wire", from: [0, 2], to: [2, 2] },
    { kind: "wire", from: [2, 2], to: [3, 2] },
  ] as const;
  const parts =
    c.kind === "a"
      ? [
          ...common,
          { kind: "resistor", from: [1, 0], to: [2, 0], label: "R₁" } as const,
          { kind: "resistor", from: [2, 0], to: [2, 2], label: "R₂" } as const,
          { kind: "wire", from: [2, 0], to: [3, 0] } as const,
          { kind: "capacitor", from: [3, 0], to: [3, 2], label: "C" } as const,
        ]
      : [
          ...common,
          { kind: "wire", from: [1, 0], to: [2, 0] } as const,
          { kind: "resistor", from: [2, 0], to: [2, 2], label: "R₂" } as const,
          { kind: "wire", from: [2, 0], to: [3, 0] } as const,
          { kind: "resistor", from: [3, 0], to: [3, 1], label: "R₁", below: true } as const,
          { kind: "capacitor", from: [3, 1], to: [3, 2], label: "C" } as const,
        ];
  return fig(
    drawCircuit(parts as readonly (CircuitPart | Element)[], [
      [2, 0],
      [2, 2],
    ]),
    c.kind === "a"
      ? "A battery with a switch drives R₁ in series with a pair in parallel: R₂ and the capacitor C."
      : "A battery with a switch drives two branches in parallel: R₂ alone, and R₁ in series with the capacitor C.",
    c.kind === "a"
      ? "电池经开关与 R₁ 串联，再接 R₂ 与电容器 C 的并联部分。"
      : "电池经开关接两条并联支路：一条只有 R₂，另一条是 R₁ 与电容器 C 串联。",
  );
};

const rcNetPrompt = (c: RcNet, en: string, zh: string) =>
  t(
    `In the circuit shown, $\\mathcal{E} = ${c.E}\\ \\mathrm{V}$ (ideal), $R_1 = ${c.R1}\\ \\mathrm{k\\Omega}$, $R_2 = ${c.R2}\\ \\mathrm{k\\Omega}$ and $C = ${c.C}\\ \\mu\\mathrm{F}$. The capacitor is uncharged when switch S is closed. ${en}`,
    `如图电路中，$\\mathcal{E} = ${c.E}\\ \\mathrm{V}$（理想电池），$R_1 = ${c.R1}\\ \\mathrm{k\\Omega}$，$R_2 = ${c.R2}\\ \\mathrm{k\\Omega}$，$C = ${c.C}\\ \\mu\\mathrm{F}$。闭合开关 S 时电容器不带电。${zh}`,
  );

const rcJustAfter: KnowledgePointDef = {
  id: "currents-just-after-closing-an-rc-circuit",
  title: t("Currents just after closing an RC circuit", "RC 电路刚闭合时的电流"),
  explanation: t(
    `An uncharged capacitor has no voltage across it, and its voltage cannot jump, because that would need an infinite current. So **just after** the switch closes, the capacitor acts like a plain wire:
- a resistor in parallel with it has no voltage across it and carries no current;
- a resistor in series with it carries the current a wire in its place would.

Then solve the circuit with the capacitor replaced by a wire.

> **Watch out.** Do not use the final currents: at $t = 0$ the capacitor short-circuits whatever is in parallel with it.`,
    `不带电的电容器两端没有电压，而且电压不能突变，否则需要无穷大的电流。所以开关闭合的**瞬间**，电容器相当于一根导线：
- 与它并联的电阻两端没有电压，没有电流；
- 与它串联的电阻中的电流，等于把它换成导线时的电流。

然后把电容器换成导线来求解电路。

> **注意。** 不要用最终的电流：$t = 0$ 时电容器把与它并联的部分短路了。`,
  ),
  generate(rng) {
    const c = rng.cycle(rcNetCases);
    const I = fq(c.kind === "a" ? c.E / c.R1 : c.E / c.R1 + c.E / c.R2);
    const late = fq(c.kind === "a" ? c.E / (c.R1 + c.R2) : c.E / c.R2);
    return {
      ...quantityProblem({
        prompt: rcNetPrompt(
          c,
          "Find the current from the battery just after S is closed, in milliamperes.",
          "求 S 闭合瞬间通过电池的电流（以毫安为单位）。",
        ),
        answer: I,
        unit: "mA",
        mistakes: [
          {
            value: late,
            why: t(
              "That is the current long after, when the capacitor carries none; just after closing it acts as a wire.",
              "这是很久以后的电流，那时电容器中没有电流；闭合瞬间它相当于导线。",
            ),
          },
          c.kind === "a"
            ? {
                value: fq(c.E / c.R2),
                why: t(
                  "Just after closing, $R_2$ is short-circuited by the capacitor and carries no current.",
                  "闭合瞬间 $R_2$ 被电容器短路，没有电流。",
                ),
              }
            : {
                value: fq(c.E / c.R1),
                why: t(
                  "$R_2$ still carries $\\frac{\\mathcal{E}}{R_2}$: add both branches.",
                  "$R_2$ 中仍有 $\\frac{\\mathcal{E}}{R_2}$ 的电流：两条支路要相加。",
                ),
              },
        ],
        solution: withCheck(
          c.kind === "a"
            ? t(
                `With the capacitor as a wire, $R_2$ is short-circuited and only $R_1$ is left: $I = \\frac{\\mathcal{E}}{R_1} = \\frac{${c.E}\\ \\mathrm{V}}{${c.R1}\\ \\mathrm{k\\Omega}} = ${qty(I, "mA")}$, all of it flowing into the capacitor.`,
                `把电容器换成导线，$R_2$ 被短路，只剩 $R_1$：$I = \\frac{\\mathcal{E}}{R_1} = \\frac{${c.E}\\ \\mathrm{V}}{${c.R1}\\ \\mathrm{k\\Omega}} = ${qty(I, "mA")}$，全部流入电容器。`,
              )
            : t(
                `With the capacitor as a wire, $R_1$ and $R_2$ each have the full $\\mathcal{E}$ across them: $I = \\frac{${c.E}}{${c.R1}} + \\frac{${c.E}}{${c.R2}} = ${qty(I, "mA")}$.`,
                `把电容器换成导线，$R_1$ 和 $R_2$ 两端都是全部的 $\\mathcal{E}$：$I = \\frac{${c.E}}{${c.R1}} + \\frac{${c.E}}{${c.R2}} = ${qty(I, "mA")}$。`,
              ),
          t(
            `Long after, the capacitor carries nothing and the current is $${show(late)}\\ \\mathrm{mA}$; the current just after closing is larger, as it must be while the capacitor is still taking charge. ✓`,
            `很久以后电容器中没有电流，电流为 $${show(late)}\\ \\mathrm{mA}$；闭合瞬间电容器还在充电，电流更大，理应如此。✓`,
          ),
        ),
      }),
      figure: rcNetFigure(c),
    };
  },
};

const rcLongAfter: KnowledgePointDef = {
  id: "charge-long-after-closing-an-rc-circuit",
  title: t("The capacitor's charge long after closing", "闭合很久后电容器的电荷"),
  explanation: t(
    `**Long after** the switch closes, the capacitor is fully charged and no current flows into it: it acts like a break in its branch. Solve the circuit with the capacitor removed, find the voltage across the points it joins, and then $Q = CV$.
- A capacitor in parallel with a resistor has that resistor's voltage.
- A resistor in series with a charged capacitor carries no current, so it has no voltage across it.

> **Watch out.** The capacitor does not always charge to the full emf: its voltage is whatever the steady currents leave across its two ends.`,
    `开关闭合**很久以后**，电容器充满电，不再有电流流入：它相当于所在支路断开。把电容器去掉求解电路，求出它所接两点间的电压，再用 $Q = CV$。
- 与电阻并联的电容器，电压等于该电阻的电压。
- 与已充满电的电容器串联的电阻中没有电流，两端没有电压。

> **注意。** 电容器并不总是充到全部电动势：它的电压就是稳恒电流在其两端留下的电压。`,
  ),
  generate(rng) {
    const c = rng.cycle(rcNetCases);
    const V = c.kind === "a" ? (c.E * c.R2) / (c.R1 + c.R2) : c.E;
    const Q = fq(c.C * V);
    return {
      ...quantityProblem({
        prompt: rcNetPrompt(
          c,
          "Find the charge on the capacitor long after S is closed, in microcoulombs.",
          "求 S 闭合很久以后电容器所带的电荷（以微库为单位）。",
        ),
        answer: Q,
        unit: "µC",
        mistakes:
          c.kind === "a"
            ? [
                {
                  value: fq(c.C * c.E),
                  why: t(
                    "The capacitor has $R_2$'s voltage, not the full emf: $R_1$ takes part of it.",
                    "电容器的电压等于 $R_2$ 的电压，不是全部电动势：$R_1$ 分去了一部分。",
                  ),
                },
                {
                  value: fq((c.C * c.E * c.R1) / (c.R1 + c.R2)),
                  why: t(
                    "That is $R_1$'s share of the voltage; the capacitor is in parallel with $R_2$.",
                    "这是 $R_1$ 分得的电压；电容器与 $R_2$ 并联。",
                  ),
                },
              ]
            : [
                {
                  value: fq((c.C * c.E * c.R2) / (c.R1 + c.R2)),
                  why: t(
                    "No current flows through $R_1$ at the end, so it takes no voltage: the capacitor has the full emf.",
                    "最后 $R_1$ 中没有电流，不分电压：电容器的电压等于全部电动势。",
                  ),
                },
                {
                  value: fq((c.C * c.E * c.R1) / (c.R1 + c.R2)),
                  why: t(
                    "$R_1$ and $R_2$ do not divide the voltage here: $R_1$ carries no steady current.",
                    "这里 $R_1$ 与 $R_2$ 并不分压：$R_1$ 中没有稳恒电流。",
                  ),
                },
              ],
        solution: withCheck(
          c.kind === "a"
            ? t(
                `Long after, the current flows through $R_1$ and $R_2$ in series: $I = \\frac{${c.E}}{${c.R1} + ${c.R2}} = ${show(fq(c.E / (c.R1 + c.R2)))}\\ \\mathrm{mA}$. The capacitor has $R_2$'s voltage, $V = IR_2 = ${show(fq(V))}\\ \\mathrm{V}$, so $Q = CV = ${c.C}\\ \\mu\\mathrm{F} \\times ${show(fq(V))}\\ \\mathrm{V} = ${qty(Q, "µC")}$.`,
                `很久以后电流流过串联的 $R_1$ 和 $R_2$：$I = \\frac{${c.E}}{${c.R1} + ${c.R2}} = ${show(fq(c.E / (c.R1 + c.R2)))}\\ \\mathrm{mA}$。电容器的电压等于 $R_2$ 的电压 $V = IR_2 = ${show(fq(V))}\\ \\mathrm{V}$，所以 $Q = CV = ${c.C}\\ \\mu\\mathrm{F} \\times ${show(fq(V))}\\ \\mathrm{V} = ${qty(Q, "µC")}$。`,
              )
            : t(
                `Long after, no current flows through $R_1$, so it has no voltage and the capacitor has the battery's full $${c.E}\\ \\mathrm{V}$: $Q = C\\mathcal{E} = ${c.C}\\ \\mu\\mathrm{F} \\times ${c.E}\\ \\mathrm{V} = ${qty(Q, "µC")}$.`,
                `很久以后 $R_1$ 中没有电流，两端没有电压，电容器的电压等于电池的全部 $${c.E}\\ \\mathrm{V}$：$Q = C\\mathcal{E} = ${c.C}\\ \\mu\\mathrm{F} \\times ${c.E}\\ \\mathrm{V} = ${qty(Q, "µC")}$。`,
              ),
          t(
            `Going round the loop through the capacitor's branch, the voltages add up to the emf: ${c.kind === "a" ? `$IR_1 + V_C = ${show(fq((c.E * c.R1) / (c.R1 + c.R2)))} + ${show(fq(V))} = ${c.E}\\ \\mathrm{V}$` : `$0 + V_C = ${c.E}\\ \\mathrm{V}$`}. ✓`,
            `沿包含电容器的回路一周，各电压之和等于电动势：${c.kind === "a" ? `$IR_1 + V_C = ${show(fq((c.E * c.R1) / (c.R1 + c.R2)))} + ${show(fq(V))} = ${c.E}\\ \\mathrm{V}$` : `$0 + V_C = ${c.E}\\ \\mathrm{V}$`}。✓`,
          ),
        ),
      }),
      figure: rcNetFigure(c),
    };
  },
};

const rcTau: KnowledgePointDef = {
  id: "time-constant-of-an-rc-network",
  title: t("The time constant of an RC network", "RC 网络的时间常数"),
  explanation: t(
    `With several resistors, the time constant is $\\tau = R_{\\text{eq}}C$, where $R_{\\text{eq}}$ is the resistance the capacitor **sees** between its two ends with the ideal battery replaced by a wire.
- $R_1$ in series with the pair $R_2 \\parallel C$: seen from the capacitor, $R_1$ and $R_2$ are in parallel, so $\\tau = \\frac{R_1R_2}{R_1 + R_2}C$.
- $R_1$ in series with $C$, and $R_2$ across the battery: with the battery a wire, $R_2$ is short-circuited, so $\\tau = R_1C$.

> **Watch out.** $R_{\\text{eq}}$ is not the total resistance seen by the battery. Look from the capacitor's terminals, with the battery replaced by a wire.`,
    `有多个电阻时，时间常数为 $\\tau = R_{\\text{等效}}C$，其中 $R_{\\text{等效}}$ 是把理想电池换成导线后，从电容器两端**看进去**的电阻。
- $R_1$ 与 $R_2 \\parallel C$ 串联：从电容器看，$R_1$ 与 $R_2$ 并联，所以 $\\tau = \\frac{R_1R_2}{R_1 + R_2}C$。
- $R_1$ 与 $C$ 串联，$R_2$ 直接接在电池两端：电池换成导线后 $R_2$ 被短路，所以 $\\tau = R_1C$。

> **注意。** $R_{\\text{等效}}$ 不是电池看到的总电阻。要从电容器两端看，并把电池换成导线。`,
  ),
  generate(rng) {
    const c = rng.cycle(rcNetCases);
    const par = (c.R1 * c.R2) / (c.R1 + c.R2);
    const tau = fq(c.kind === "a" ? par * c.C : c.R1 * c.C);
    return {
      ...quantityProblem({
        prompt: rcNetPrompt(
          c,
          "Find the time constant with which the capacitor charges, in milliseconds.",
          "求电容器充电的时间常数（以毫秒为单位）。",
        ),
        answer: tau,
        unit: "ms",
        mistakes:
          c.kind === "a"
            ? [
                {
                  value: fq((c.R1 + c.R2) * c.C),
                  why: t(
                    "Seen from the capacitor, with the battery a wire, $R_1$ and $R_2$ are in parallel, not in series.",
                    "把电池换成导线后，从电容器看 $R_1$ 与 $R_2$ 是并联，不是串联。",
                  ),
                },
                {
                  value: fq(c.R1 * c.C),
                  why: t(
                    "$R_2$ also connects the capacitor's ends: it is in parallel with $R_1$ as the capacitor sees them.",
                    "$R_2$ 也接在电容器两端：从电容器看，它与 $R_1$ 并联。",
                  ),
                },
              ]
            : [
                {
                  value: fq(par * c.C),
                  why: t(
                    "With the battery a wire, $R_2$ is short-circuited: only $R_1$ is in the capacitor's path.",
                    "电池换成导线后 $R_2$ 被短路：电容器的通路中只有 $R_1$。",
                  ),
                },
                {
                  value: fq((c.R1 + c.R2) * c.C),
                  why: t(
                    "$R_2$ is not in the charging path; the capacitor charges through $R_1$ alone.",
                    "$R_2$ 不在充电通路中；电容器只经 $R_1$ 充电。",
                  ),
                },
              ],
        solution: withCheck(
          c.kind === "a"
            ? t(
                `Replace the battery by a wire: from the capacitor's ends, $R_1$ and $R_2$ are in parallel, $R_{\\text{eq}} = \\frac{${c.R1} \\times ${c.R2}}{${c.R1} + ${c.R2}} = ${show(fq(par))}\\ \\mathrm{k\\Omega}$.\n\n$\\tau = R_{\\text{eq}}C = ${show(fq(par))}\\ \\mathrm{k\\Omega} \\times ${c.C}\\ \\mu\\mathrm{F} = ${qty(tau, "ms")}$.`,
                `把电池换成导线：从电容器两端看，$R_1$ 与 $R_2$ 并联，$R_{\\text{等效}} = \\frac{${c.R1} \\times ${c.R2}}{${c.R1} + ${c.R2}} = ${show(fq(par))}\\ \\mathrm{k\\Omega}$。\n\n$\\tau = R_{\\text{等效}}C = ${show(fq(par))}\\ \\mathrm{k\\Omega} \\times ${c.C}\\ \\mu\\mathrm{F} = ${qty(tau, "ms")}$。`,
              )
            : t(
                `Replace the battery by a wire: $R_2$ is short-circuited, and the capacitor sees only $R_1$. $\\tau = R_1C = ${c.R1}\\ \\mathrm{k\\Omega} \\times ${c.C}\\ \\mu\\mathrm{F} = ${qty(tau, "ms")}$.`,
                `把电池换成导线：$R_2$ 被短路，从电容器看只有 $R_1$。$\\tau = R_1C = ${c.R1}\\ \\mathrm{k\\Omega} \\times ${c.C}\\ \\mu\\mathrm{F} = ${qty(tau, "ms")}$。`,
              ),
          c.kind === "a"
            ? t(
                `The charging current starts at $\\frac{\\mathcal{E}}{R_1}$ and the final charge is $\\frac{C\\mathcal{E}R_2}{R_1 + R_2}$; at that starting rate the capacitor would fill in $\\frac{CR_1R_2}{R_1 + R_2}$, the same $\\tau$. ✓`,
                `充电电流从 $\\frac{\\mathcal{E}}{R_1}$ 开始，最终电荷为 $\\frac{C\\mathcal{E}R_2}{R_1 + R_2}$；若保持初始电流，充满所需时间为 $\\frac{CR_1R_2}{R_1 + R_2}$，正是这个 $\\tau$。✓`,
              )
            : t(
                `The charging current starts at $\\frac{\\mathcal{E}}{R_1}$ and the final charge is $C\\mathcal{E}$; at that starting rate the capacitor would fill in $R_1C$, the same $\\tau$. ✓`,
                `充电电流从 $\\frac{\\mathcal{E}}{R_1}$ 开始，最终电荷为 $C\\mathcal{E}$；若保持初始电流，充满所需时间为 $R_1C$，正是这个 $\\tau$。✓`,
              ),
        ),
      }),
      figure: rcNetFigure(c),
    };
  },
};

/** rcCircuitsWithSeveralResistors is the topic of RC networks: currents just after closing, final charge and time constant. */
export const rcCircuitsWithSeveralResistors: TopicDef = {
  id: "rc-circuits-with-several-resistors",
  title: t("RC Circuits with Several Resistors", "含多个电阻的 RC 电路"),
  summary: t(
    "Treat an uncharged capacitor as a wire just after switching and a charged one as a break long after, and find the time constant from the resistance the capacitor sees.",
    "刚接通时把不带电的电容器看作导线，很久以后把充满电的电容器看作断路，并由从电容器看进去的电阻求时间常数。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["rc-circuits", "combinations-of-resistors"],
  encompasses: [],
  intro: t(
    `A capacitor in a network of resistors has two easy moments: just after switching, when it acts like a wire, and long after, when it acts like a break. In between, everything changes as $e^{-t/\\tau}$, with $\\tau$ set by the resistance the capacitor sees.`,
    `电阻网络中的电容器有两个容易分析的时刻：刚接通时它相当于导线，很久以后它相当于断路。两者之间，一切都按 $e^{-t/\\tau}$ 变化，$\\tau$ 由从电容器看进去的电阻决定。`,
  ),
  knowledgePoints: [rcJustAfter, rcLongAfter, rcTau],
};

// Magnetic fields of composite wires

const muText = "\\mu_0 = 4\\pi \\times 10^{-7}\\ \\mathrm{T \\cdot m/A}";
const muZh = "\\mu_0 = 4\\pi \\times 10^{-7}\\ \\mathrm{T \\cdot m/A}";

const hairpinCases: readonly { readonly I: number; readonly R: number }[] = [
  { I: 10, R: 5 },
  { I: 4, R: 1 },
  { I: 20, R: 8 },
  { I: 6, R: 4 },
  { I: 15, R: 4 },
  { I: 8, R: 10 },
  { I: 12, R: 5 },
  { I: 9, R: 2 },
  { I: 25, R: 6 },
  { I: 5, R: 4 },
  { I: 30, R: 10 },
  { I: 7, R: 2 },
];

/** hairpinFigure draws a long hairpin: two parallel wires from far away joined by a semicircle, with P at its centre. */
const hairpinFigure = () => {
  const body = [
    `<path d="M20 60 H150 A40 40 0 0 1 150 140 H20" stroke-width="2"/>`,
    arrowHead(90, 60, 1, 0),
    arrowHead(80, 140, -1, 0),
    label(85, 50, "I"),
    `<circle cx="150" cy="100" r="2.5" fill="currentColor" stroke="none"/>`,
    label(140, 104, "P", "end"),
    `<path d="M150 100 L178 72" stroke-width="1" stroke-dasharray="4 3"/>`,
    label(170, 96, "R", "start"),
    label(14, 64, "…", "end"),
    label(14, 144, "…", "end"),
  ].join("");
  return fig(
    svg(220, 180, body),
    "A long hairpin: two straight parallel wires coming from far away, joined by a semicircle of radius R, with P at the centre of the semicircle.",
    "长发夹形导线：两根从远处来的平行直导线由半径为 R 的半圆连接，P 为半圆的圆心。",
  );
};

const hairpin: KnowledgePointDef = {
  id: "field-at-the-bend-of-a-hairpin",
  title: t("The field at the bend of a hairpin wire", "发夹形导线弯曲处的磁场"),
  explanation: t(
    `Split a composite wire into pieces whose fields you know, then add them as vectors. At the centre of the semicircle of a long hairpin:
- the semicircle gives half a loop's field, $\\frac{\\mu_0 I}{4R}$;
- each straight wire ends level with P, so it gives half an infinite wire's field, $\\frac{\\mu_0 I}{4\\pi R}$.

By the right-hand rule all three point the same way, out of or into the page, so
$$B = \\frac{\\mu_0 I}{4R} + \\frac{\\mu_0 I}{2\\pi R}.$$

> **Watch out.** A wire that **ends** level with the point gives only half of $\\frac{\\mu_0 I}{2\\pi R}$, because the Biot–Savart integral runs over only one side.`,
    `把组合导线分成磁场已知的几部分，再把它们作矢量相加。长发夹形导线在半圆圆心处：
- 半圆给出整个圆环磁场的一半 $\\frac{\\mu_0 I}{4R}$；
- 每根直导线的端点与 P 齐平，给出无限长直导线磁场的一半 $\\frac{\\mu_0 I}{4\\pi R}$。

由右手定则，三者方向相同，都垂直纸面向外或向里，所以
$$B = \\frac{\\mu_0 I}{4R} + \\frac{\\mu_0 I}{2\\pi R}。$$

> **注意。** 端点与该点齐平的导线只给出 $\\frac{\\mu_0 I}{2\\pi R}$ 的一半，因为毕奥–萨伐尔积分只覆盖一侧。`,
  ),
  generate(rng) {
    const c = rng.cycle(hairpinCases);
    const R = c.R / 100;
    const arc = (MU * c.I) / (4 * R);
    const line = (MU * c.I) / (4 * Math.PI * R);
    const B = fq((arc + 2 * line) * 1e6);
    return {
      ...quantityProblem({
        prompt: t(
          `A long wire is bent into a hairpin: two straight parallel lengths joined by a semicircle of radius $${c.R}\\ \\mathrm{cm}$. It carries a current of $${c.I}\\ \\mathrm{A}$. Find the size of the magnetic field at P, the centre of the semicircle, in microteslas. Take $${muText}$.`,
          `一根长导线弯成发夹形：两段平行直导线由半径为 $${c.R}\\ \\mathrm{cm}$ 的半圆连接，导线中电流为 $${c.I}\\ \\mathrm{A}$。求半圆圆心 P 处磁感应强度的大小（以微特为单位）。取 $${muZh}$。`,
        ),
        answer: B,
        unit: "µT",
        mistakes: [
          {
            value: fq(arc * 1e6),
            why: t(
              "That counts only the semicircle; the straight wires add their fields in the same direction.",
              "这只算了半圆；两根直导线的磁场方向相同，也要加上。",
            ),
          },
          {
            value: fq((arc + 4 * line) * 1e6),
            why: t(
              "Each straight wire ends level with P, so it gives half an infinite wire's field, $\\frac{\\mu_0 I}{4\\pi R}$.",
              "每根直导线的端点与 P 齐平，只给出无限长直导线磁场的一半 $\\frac{\\mu_0 I}{4\\pi R}$。",
            ),
          },
        ],
        solution: withCheck(
          t(
            `Semicircle: $\\frac{\\mu_0 I}{4R} = ${show(fq(arc * 1e6))}\\ \\mu\\mathrm{T}$. Each straight wire: $\\frac{\\mu_0 I}{4\\pi R} = ${show(fq(line * 1e6))}\\ \\mu\\mathrm{T}$. All point the same way, so $B = ${show(fq(arc * 1e6))} + 2 \\times ${show(fq(line * 1e6))} \\approx ${qty(B, "µT")}$.`,
            `半圆：$\\frac{\\mu_0 I}{4R} = ${show(fq(arc * 1e6))}\\ \\mu\\mathrm{T}$。每根直导线：$\\frac{\\mu_0 I}{4\\pi R} = ${show(fq(line * 1e6))}\\ \\mu\\mathrm{T}$。方向都相同，所以 $B = ${show(fq(arc * 1e6))} + 2 \\times ${show(fq(line * 1e6))} \\approx ${qty(B, "µT")}$。`,
          ),
          t(
            `In the top wire the current flows to the right, above P; in the bottom one it flows to the left, below P; and it turns round the semicircle clockwise. The right-hand rule gives every piece a field into the page at P, so they add. ✓`,
            `上面的导线中电流向右、在 P 上方；下面的导线中电流向左、在 P 下方；在半圆上电流顺时针转。由右手定则，各部分在 P 处的磁场都垂直纸面向里，因此相加。✓`,
          ),
        ),
      }),
      figure: hairpinFigure(),
    };
  },
};

const sectorCases: readonly { readonly I: number; readonly a: number; readonly b: number; readonly deg: number }[] = [
  { I: 10, a: 2, b: 5, deg: 90 },
  { I: 5, a: 1, b: 3, deg: 180 },
  { I: 20, a: 4, b: 8, deg: 60 },
  { I: 8, a: 2, b: 6, deg: 120 },
  { I: 12, a: 3, b: 9, deg: 90 },
  { I: 6, a: 1.5, b: 3, deg: 180 },
  { I: 15, a: 5, b: 10, deg: 120 },
  { I: 4, a: 1, b: 4, deg: 60 },
  { I: 25, a: 5, b: 15, deg: 90 },
  { I: 9, a: 3, b: 5, deg: 180 },
  { I: 30, a: 6, b: 10, deg: 60 },
  { I: 7, a: 2, b: 7, deg: 120 },
];

/** sectorFigure draws a loop made of two arcs about P joined by two radial segments, with the angle θ between them. */
const sectorFigure = (deg: number) => {
  const [cx, cy, A, Bo] = [120, 130, 40, 95];
  const h = (deg * Math.PI) / 360;
  const p = (r: number, s: number): Point => [r2(cx + r * Math.sin(s * h)), r2(cy - r * Math.cos(s * h))];
  const [ai, ao, bi, bo] = [p(A, -1), p(Bo, -1), p(A, 1), p(Bo, 1)];
  const big = deg > 180 ? 1 : 0;
  const mid = (r: number): Point => [cx, cy - r];
  const body = [
    `<path d="M${ai[0]} ${ai[1]} A${A} ${A} 0 ${big} 1 ${bi[0]} ${bi[1]} L${bo[0]} ${bo[1]} A${Bo} ${Bo} 0 ${big} 0 ${ao[0]} ${ao[1]} Z" stroke-width="2"/>`,
    `<path d="M${cx} ${cy} L${ai[0]} ${ai[1]} M${cx} ${cy} L${bi[0]} ${bi[1]}" stroke-width="1" stroke-dasharray="4 3"/>`,
    arrowHead(mid(A)[0] + 4, mid(A)[1], 1, 0),
    arrowHead(mid(Bo)[0] - 4, mid(Bo)[1], -1, 0),
    label(cx, mid(A)[1] + 16, "a"),
    label(cx, mid(Bo)[1] - 8, "b"),
    `<circle cx="${cx}" cy="${cy}" r="2.5" fill="currentColor" stroke="none"/>`,
    label(cx, cy + 18, "P"),
    label(cx + 26, cy - 8, "θ", "start"),
    label(bo[0] + 10, bo[1] + 4, "I", "start"),
  ].join("");
  return fig(
    svg(240, 165, body),
    `A loop made of an arc of radius a and an arc of radius b about P, each of angle θ = ${deg}°, joined by two radial segments.`,
    `由以 P 为圆心、半径分别为 a 和 b、圆心角都为 θ = ${deg}° 的两段圆弧及两段径向线段组成的回路。`,
  );
};

const sectorLoop: KnowledgePointDef = {
  id: "field-of-a-loop-of-two-arcs",
  title: t("The field of a loop made of two arcs", "两段圆弧组成的回路的磁场"),
  explanation: t(
    `An arc of radius $r$ and angle $\\theta$, in radians, gives at its centre
$$B = \\frac{\\mu_0 I}{4\\pi}\\cdot\\frac{\\theta}{r},$$
the fraction $\\frac{\\theta}{2\\pi}$ of a whole loop's $\\frac{\\mu_0 I}{2r}$. In a loop of two arcs about P joined by radial segments:
- the radial segments point straight at P, so $d\\vec\\ell \\times \\hat r = 0$ and they give nothing;
- the current goes round the two arcs in opposite senses, so their fields subtract:
$$B = \\frac{\\mu_0 I\\theta}{4\\pi}\\left(\\frac{1}{a} - \\frac{1}{b}\\right).$$

> **Watch out.** The two arcs carry the current in opposite senses, so their fields point opposite ways. And use $\\theta$ in radians.`,
    `半径为 $r$、圆心角为 $\\theta$（弧度）的圆弧在圆心处的磁场为
$$B = \\frac{\\mu_0 I}{4\\pi}\\cdot\\frac{\\theta}{r}，$$
即整个圆环磁场 $\\frac{\\mu_0 I}{2r}$ 的 $\\frac{\\theta}{2\\pi}$。由以 P 为圆心的两段圆弧和径向线段组成的回路中：
- 径向线段正对 P，$d\\vec\\ell \\times \\hat r = 0$，不产生磁场；
- 电流在两段圆弧上绕行方向相反，所以磁场相减：
$$B = \\frac{\\mu_0 I\\theta}{4\\pi}\\left(\\frac{1}{a} - \\frac{1}{b}\\right)。$$

> **注意。** 两段圆弧中电流绕行方向相反，磁场方向也相反。$\\theta$ 要用弧度。`,
  ),
  generate(rng) {
    const c = rng.cycle(sectorCases);
    const th = (c.deg * Math.PI) / 180;
    const [a, b] = [c.a / 100, c.b / 100];
    const one = (r: number) => ((MU * c.I * th) / (4 * Math.PI * r)) * 1e6;
    const B = fq(one(a) - one(b));
    return {
      ...quantityProblem({
        prompt: t(
          `A loop is made of an arc of radius $${c.a}\\ \\mathrm{cm}$ and an arc of radius $${c.b}\\ \\mathrm{cm}$, both centred on P and both of angle $${c.deg}^\\circ$, joined at their ends by two radial segments. It carries $${c.I}\\ \\mathrm{A}$. Find the size of the magnetic field at P, in microteslas. Take $${muText}$.`,
          `一个回路由半径 $${c.a}\\ \\mathrm{cm}$ 和半径 $${c.b}\\ \\mathrm{cm}$ 的两段圆弧组成，两段圆弧的圆心都在 P，圆心角都为 $${c.deg}^\\circ$，两端用两段径向线段相连。回路中电流为 $${c.I}\\ \\mathrm{A}$。求 P 处磁感应强度的大小（以微特为单位）。取 $${muZh}$。`,
        ),
        answer: B,
        unit: "µT",
        mistakes: [
          {
            value: fq(one(a) + one(b)),
            why: t(
              "The current goes round the two arcs in opposite senses, so their fields subtract.",
              "两段圆弧中电流绕行方向相反，磁场应相减。",
            ),
          },
          {
            value: fq(one(a)),
            why: t("The outer arc's field, opposite to the inner one's, must be subtracted.", "外弧的磁场与内弧相反，要减去。"),
          },
        ],
        solution: withCheck(
          t(
            `$\\theta = ${c.deg}^\\circ = ${show(fq(th))}\\ \\mathrm{rad}$. Inner arc: $\\frac{\\mu_0 I\\theta}{4\\pi a} = ${show(fq(one(a)))}\\ \\mu\\mathrm{T}$; outer arc: $\\frac{\\mu_0 I\\theta}{4\\pi b} = ${show(fq(one(b)))}\\ \\mu\\mathrm{T}$, the other way; the radial segments give nothing.\n\n$B = ${show(fq(one(a)))} - ${show(fq(one(b)))} \\approx ${qty(B, "µT")}$.`,
            `$\\theta = ${c.deg}^\\circ = ${show(fq(th))}\\ \\mathrm{rad}$。内弧：$\\frac{\\mu_0 I\\theta}{4\\pi a} = ${show(fq(one(a)))}\\ \\mu\\mathrm{T}$；外弧：$\\frac{\\mu_0 I\\theta}{4\\pi b} = ${show(fq(one(b)))}\\ \\mu\\mathrm{T}$，方向相反；径向线段不产生磁场。\n\n$B = ${show(fq(one(a)))} - ${show(fq(one(b)))} \\approx ${qty(B, "µT")}$。`,
          ),
          t(
            `The inner arc is closer, so it wins, and the answer is less than its field alone. As $b$ grows the outer arc's share vanishes and $B$ tends to $${show(fq(one(a)))}\\ \\mu\\mathrm{T}$. ✓`,
            `内弧更近，起主要作用，结果小于内弧单独的磁场。$b$ 越大，外弧的作用越小，$B$ 趋于 $${show(fq(one(a)))}\\ \\mu\\mathrm{T}$。✓`,
          ),
        ),
      }),
      figure: sectorFigure(c.deg),
    };
  },
};

const polygonCases: readonly { readonly sides: 3 | 4; readonly I: number; readonly a: number }[] = [
  { sides: 4, I: 10, a: 10 },
  { sides: 3, I: 5, a: 6 },
  { sides: 4, I: 2, a: 4 },
  { sides: 3, I: 12, a: 15 },
  { sides: 4, I: 20, a: 25 },
  { sides: 3, I: 8, a: 10 },
  { sides: 4, I: 5, a: 8 },
  { sides: 3, I: 3, a: 4 },
  { sides: 4, I: 15, a: 30 },
  { sides: 3, I: 20, a: 12 },
  { sides: 4, I: 6, a: 5 },
  { sides: 3, I: 10, a: 20 },
];

/** polygonFigure draws a square or an equilateral triangle carrying a current, with P at its centre. */
const polygonFigure = (sides: 3 | 4) => {
  const [cx, cy, R] = [110, sides === 4 ? 100 : 108, sides === 4 ? 70 : 80];
  const pts: Point[] = Array.from({ length: sides }, (_, i) => {
    const ang = -Math.PI / 2 + (2 * Math.PI * i) / sides + (sides === 4 ? Math.PI / 4 : 0);
    return [r2(cx + R * Math.cos(ang)), r2(cy + R * Math.sin(ang))];
  });
  const [p0, p1] = [pts[0] as Point, pts[1] as Point];
  const m: Point = [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2];
  const body = [
    `<polygon points="${pts.map((p) => p.join(",")).join(" ")}" stroke-width="2"/>`,
    arrowHead(m[0], m[1], p1[0] - p0[0], p1[1] - p0[1]),
    label(m[0] + (m[0] - cx) * 0.25, m[1] + (m[1] - cy) * 0.25 + 4, "I"),
    `<circle cx="${cx}" cy="${cy}" r="2.5" fill="currentColor" stroke="none"/>`,
    label(cx, cy + 18, "P"),
  ].join("");
  return fig(
    svg(220, 200, body),
    sides === 4
      ? "A square loop of side a carrying a current I, with P at its centre."
      : "An equilateral triangular loop of side a carrying a current I, with P at its centre.",
    sides === 4 ? "边长为 a、通有电流 I 的正方形线圈，P 为其中心。" : "边长为 a、通有电流 I 的正三角形线圈，P 为其中心。",
  );
};

const polygonLoop: KnowledgePointDef = {
  id: "field-at-the-centre-of-a-polygon-loop",
  title: t("The field at the centre of a square or triangular loop", "正方形或三角形线圈中心的磁场"),
  explanation: t(
    `A straight segment at perpendicular distance $d$ from P, whose ends are seen from P at angles $\\alpha_1$ and $\\alpha_2$ from the perpendicular, gives
$$B = \\frac{\\mu_0 I}{4\\pi d}(\\sin\\alpha_1 + \\sin\\alpha_2).$$
At the centre of a regular polygon, every side gives the same field in the same direction, so multiply one side by the number of sides.
- Square of side $a$: $d = \\frac{a}{2}$, $\\alpha = 45^\\circ$, so $B = 4 \\cdot \\frac{\\mu_0 I}{4\\pi (a/2)}\\cdot\\sqrt{2} = \\frac{2\\sqrt{2}\\,\\mu_0 I}{\\pi a}$.
- Equilateral triangle of side $a$: $d = \\frac{a}{2\\sqrt{3}}$, $\\alpha = 60^\\circ$, so $B = \\frac{9\\mu_0 I}{2\\pi a}$.

> **Watch out.** The sides are not infinite wires: $\\frac{\\mu_0 I}{2\\pi d}$ per side is too big.`,
    `与 P 的垂直距离为 $d$ 的直导线段，从 P 看两端与垂线的夹角为 $\\alpha_1$ 和 $\\alpha_2$，其磁场为
$$B = \\frac{\\mu_0 I}{4\\pi d}(\\sin\\alpha_1 + \\sin\\alpha_2)。$$
在正多边形中心，每条边产生的磁场大小相同、方向相同，所以把一条边的磁场乘以边数。
- 边长为 $a$ 的正方形：$d = \\frac{a}{2}$，$\\alpha = 45^\\circ$，所以 $B = 4 \\cdot \\frac{\\mu_0 I}{4\\pi (a/2)}\\cdot\\sqrt{2} = \\frac{2\\sqrt{2}\\,\\mu_0 I}{\\pi a}$。
- 边长为 $a$ 的正三角形：$d = \\frac{a}{2\\sqrt{3}}$，$\\alpha = 60^\\circ$，所以 $B = \\frac{9\\mu_0 I}{2\\pi a}$。

> **注意。** 各边不是无限长导线：每条边用 $\\frac{\\mu_0 I}{2\\pi d}$ 偏大。`,
  ),
  generate(rng) {
    const c = rng.cycle(polygonCases);
    const a = c.a / 100;
    const sq = c.sides === 4;
    const d = sq ? a / 2 : a / (2 * Math.sqrt(3));
    const s = sq ? Math.SQRT2 / 2 : Math.sqrt(3) / 2;
    const side = ((MU * c.I) / (4 * Math.PI * d)) * 2 * s * 1e6;
    const B = fq(side * c.sides);
    const name = sq ? t("square", "正方形") : t("equilateral triangle", "正三角形");
    return {
      ...quantityProblem({
        prompt: t(
          `A wire loop in the shape of a ${name.en} of side $${c.a}\\ \\mathrm{cm}$ carries a current of $${c.I}\\ \\mathrm{A}$. Find the size of the magnetic field at its centre P, in microteslas. Take $${muText}$.`,
          `边长为 $${c.a}\\ \\mathrm{cm}$ 的${name["zh-CN"]}导线框中电流为 $${c.I}\\ \\mathrm{A}$。求其中心 P 处磁感应强度的大小（以微特为单位）。取 $${muZh}$。`,
        ),
        answer: B,
        unit: "µT",
        mistakes: [
          {
            value: fq(((MU * c.I) / (2 * Math.PI * d)) * c.sides * 1e6),
            why: t(
              "That treats each side as an infinite wire; a side of finite length gives less.",
              "这是把每条边当作无限长导线；有限长的边产生的磁场更小。",
            ),
          },
          {
            value: fq(side),
            why: t(
              "That is one side only; every side gives the same field in the same direction.",
              "这只是一条边；每条边产生的磁场大小、方向都相同。",
            ),
          },
        ],
        solution: withCheck(
          t(
            `Each side is $d = ${show(fq(d * 100))}\\ \\mathrm{cm}$ from P, and its ends are seen at $${sq ? 45 : 60}^\\circ$ on each side of the perpendicular, so one side gives $\\frac{\\mu_0 I}{4\\pi d}\\cdot 2\\sin ${sq ? 45 : 60}^\\circ \\approx ${show(fq(side))}\\ \\mu\\mathrm{T}$.\n\n$B = ${c.sides} \\times ${show(fq(side))} \\approx ${qty(B, "µT")}$.`,
            `每条边到 P 的距离为 $d = ${show(fq(d * 100))}\\ \\mathrm{cm}$，从 P 看其两端在垂线两侧各偏 $${sq ? 45 : 60}^\\circ$，所以一条边给出 $\\frac{\\mu_0 I}{4\\pi d}\\cdot 2\\sin ${sq ? 45 : 60}^\\circ \\approx ${show(fq(side))}\\ \\mu\\mathrm{T}$。\n\n$B = ${c.sides} \\times ${show(fq(side))} \\approx ${qty(B, "µT")}$。`,
          ),
          t(
            `The formula $${sq ? "\\frac{2\\sqrt{2}\\,\\mu_0 I}{\\pi a}" : "\\frac{9\\mu_0 I}{2\\pi a}"}$ gives the same. A circle through the same corners, of radius $${show(fq((sq ? a / Math.SQRT2 : a / Math.sqrt(3)) * 100))}\\ \\mathrm{cm}$, would give $\\frac{\\mu_0 I}{2r} \\approx ${show(fq(((MU * c.I) / (2 * (sq ? a / Math.SQRT2 : a / Math.sqrt(3)))) * 1e6))}\\ \\mu\\mathrm{T}$; the ${sq ? "square" : "triangle"}, whose sides come closer to P, gives more. ✓`,
            `用公式 $${sq ? "\\frac{2\\sqrt{2}\\,\\mu_0 I}{\\pi a}" : "\\frac{9\\mu_0 I}{2\\pi a}"}$ 得到同样结果。过各顶点的圆，半径 $${show(fq((sq ? a / Math.SQRT2 : a / Math.sqrt(3)) * 100))}\\ \\mathrm{cm}$，给出 $\\frac{\\mu_0 I}{2r} \\approx ${show(fq(((MU * c.I) / (2 * (sq ? a / Math.SQRT2 : a / Math.sqrt(3)))) * 1e6))}\\ \\mu\\mathrm{T}$；${sq ? "正方形" : "三角形"}的边离 P 更近，磁场更大。✓`,
          ),
        ),
      }),
      figure: polygonFigure(c.sides),
    };
  },
};

/** magneticFieldsOfCompositeWires is the topic of adding the fields of arcs and straight pieces of a wire by Biot–Savart. */
export const magneticFieldsOfCompositeWires: TopicDef = {
  id: "magnetic-fields-of-composite-wires",
  title: t("Magnetic Fields of Composite Wires", "组合导线的磁场"),
  summary: t(
    "Add the Biot–Savart fields of arcs, half-infinite wires and finite segments to find the field of hairpins, arc loops and polygons.",
    "把圆弧、半无限长导线和有限长线段的毕奥–萨伐尔磁场相加，求发夹形导线、圆弧回路和多边形线圈的磁场。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["biot-savart-law"],
  encompasses: [],
  intro: t(
    `A wire bent into arcs and straight pieces is a sum of shapes whose fields we know. Find each piece's field at the point, check its direction with the right-hand rule, and add with signs; a piece pointing straight at the point gives nothing.`,
    `由圆弧和直线段弯成的导线，是若干磁场已知的形状之和。求出各部分在该点的磁场，用右手定则判断方向，再带符号相加；正对该点的线段不产生磁场。`,
  ),
  knowledgePoints: [hairpin, sectorLoop, polygonLoop],
};

// Ampère's law with nonuniform current

const wireCurrentCases: readonly { readonly p: 1 | 2; readonly A: number; readonly R: number }[] = [
  { p: 1, A: 2, R: 2 },
  { p: 2, A: 5, R: 1 },
  { p: 1, A: 6, R: 1 },
  { p: 2, A: 1, R: 2 },
  { p: 1, A: 0.5, R: 3 },
  { p: 2, A: 0.2, R: 3 },
  { p: 1, A: 3, R: 1.5 },
  { p: 2, A: 4, R: 1.5 },
  { p: 1, A: 1, R: 4 },
  { p: 2, A: 0.1, R: 4 },
  { p: 1, A: 10, R: 0.5 },
  { p: 2, A: 30, R: 0.5 },
];

const jText = (p: 1 | 2) => (p === 1 ? "J = Ar" : "J = Ar^{2}");
// A is given in A/mm³ (p = 1) or A/mm⁴ (p = 2), and R in mm, so currents come out in amperes.
const jUnit = (p: 1 | 2) => (p === 1 ? "\\mathrm{A/mm^3}" : "\\mathrm{A/mm^4}");

const wireCurrent: KnowledgePointDef = {
  id: "current-in-a-wire-of-varying-density",
  title: t("The current in a wire whose current density varies", "电流密度变化的导线中的电流"),
  explanation: t(
    `When the current density $J$ in a round wire depends on the distance $r$ from the axis, cut the cross-section into thin rings of area $2\\pi r\\,dr$:
$$I(r) = \\int_0^r J(r')\\,2\\pi r'\\,dr'.$$
For $J = Ar$, $I(r) = \\frac{2\\pi A r^{3}}{3}$; for $J = Ar^{2}$, $I(r) = \\frac{\\pi A r^{4}}{2}$.

> **Watch out.** $J$ times the whole area, $J(R)\\cdot\\pi R^{2}$, works only for a uniform density. The area of a ring is $2\\pi r\\,dr$, not $dr$.`,
    `圆导线中的电流密度 $J$ 随到轴线的距离 $r$ 变化时，把横截面分成面积为 $2\\pi r\\,dr$ 的细圆环：
$$I(r) = \\int_0^r J(r')\\,2\\pi r'\\,dr'。$$
$J = Ar$ 时 $I(r) = \\frac{2\\pi A r^{3}}{3}$；$J = Ar^{2}$ 时 $I(r) = \\frac{\\pi A r^{4}}{2}$。

> **注意。** 用 $J(R)\\cdot\\pi R^{2}$ 即密度乘整个面积，只适用于均匀的电流密度。细圆环的面积是 $2\\pi r\\,dr$，不是 $dr$。`,
  ),
  generate(rng) {
    const c = rng.cycle(wireCurrentCases);
    const I = fq(((2 * Math.PI * c.A) / (c.p + 2)) * c.R ** (c.p + 2));
    const outer = c.A * c.R ** c.p * Math.PI * c.R * c.R;
    return quantityProblem({
      prompt: t(
        `A long straight wire of radius $${c.R}\\ \\mathrm{mm}$ carries a current whose density is $${jText(c.p)}$, where $r$ is the distance from the axis and $A = ${c.A}\\ ${jUnit(c.p)}$. Find the total current in the wire.`,
        `半径为 $${c.R}\\ \\mathrm{mm}$ 的长直导线中，电流密度为 $${jText(c.p)}$，$r$ 为到轴线的距离，$A = ${c.A}\\ ${jUnit(c.p)}$。求导线中的总电流。`,
      ),
      answer: I,
      unit: "A",
      mistakes: [
        {
          value: fq(outer),
          why: t(
            "That uses the density at the surface for the whole cross-section; it is smaller inside.",
            "这是用表面处的电流密度乘整个横截面；内部密度更小。",
          ),
        },
        {
          value: fq((c.A * c.R ** (c.p + 1)) / (c.p + 1)),
          why: t(
            "A ring's area is $2\\pi r\\,dr$; integrating $J\\,dr$ alone leaves out $2\\pi r$.",
            "细圆环面积为 $2\\pi r\\,dr$；只积分 $J\\,dr$ 漏掉了 $2\\pi r$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$I = \\int_0^R ${c.p === 1 ? "Ar" : "Ar^{2}"}\\cdot 2\\pi r\\,dr = \\frac{2\\pi A R^{${c.p + 2}}}{${c.p + 2}} = \\frac{2\\pi \\times ${c.A} \\times ${c.R}^{${c.p + 2}}}{${c.p + 2}} \\approx ${qty(I, "A")}$, with $A$ in $${jUnit(c.p)}$ and $R$ in millimetres.`,
          `$I = \\int_0^R ${c.p === 1 ? "Ar" : "Ar^{2}"}\\cdot 2\\pi r\\,dr = \\frac{2\\pi A R^{${c.p + 2}}}{${c.p + 2}} = \\frac{2\\pi \\times ${c.A} \\times ${c.R}^{${c.p + 2}}}{${c.p + 2}} \\approx ${qty(I, "A")}$，其中 $A$ 以 $${jUnit(c.p)}$、$R$ 以毫米为单位。`,
        ),
        t(
          `The density grows outwards, so the current is less than the surface density times the area, $${show(fq(outer))}\\ \\mathrm{A}$; it is the fraction $\\frac{2}{${c.p + 2}}$ of it. ✓`,
          `电流密度向外增大，所以电流小于表面密度乘面积 $${show(fq(outer))}\\ \\mathrm{A}$，恰为其 $\\frac{2}{${c.p + 2}}$。✓`,
        ),
      ),
    });
  },
};

const wireFieldCases: readonly { readonly I: number; readonly R: number; readonly r: number }[] = [
  { I: 30, R: 4, r: 2 },
  { I: 20, R: 2, r: 4 },
  { I: 60, R: 6, r: 3 },
  { I: 10, R: 5, r: 10 },
  { I: 45, R: 3, r: 1 },
  { I: 50, R: 5, r: 8 },
  { I: 12, R: 2, r: 1 },
  { I: 40, R: 4, r: 6 },
  { I: 90, R: 6, r: 4 },
  { I: 25, R: 5, r: 20 },
  { I: 80, R: 8, r: 2 },
  { I: 15, R: 3, r: 5 },
];

const wireField: KnowledgePointDef = {
  id: "field-of-a-wire-of-varying-density",
  title: t("The field of a wire whose current density grows outwards", "电流密度向外增大的导线的磁场"),
  explanation: t(
    `Take a wire of radius $R$ carrying current $I$ with density $J = Ar$. Then $I = \\frac{2\\pi AR^{3}}{3}$, and the current inside radius $r$ is $I\\frac{r^{3}}{R^{3}}$. Ampère's law on a circle of radius $r$:
$$B\\cdot 2\\pi r = \\mu_0 I_{\\text{enc}}.$$
- Inside, $r < R$: $B = \\frac{\\mu_0 I r^{2}}{2\\pi R^{3}}$.
- Outside, $r > R$: $B = \\frac{\\mu_0 I}{2\\pi r}$, as for any long straight wire.

> **Watch out.** The uniform-wire result $\\frac{\\mu_0 I r}{2\\pi R^{2}}$ assumes $I_{\\text{enc}} \\propto r^{2}$; here $I_{\\text{enc}} \\propto r^{3}$.`,
    `半径为 $R$ 的导线中电流为 $I$，电流密度 $J = Ar$。则 $I = \\frac{2\\pi AR^{3}}{3}$，半径 $r$ 以内的电流为 $I\\frac{r^{3}}{R^{3}}$。对半径为 $r$ 的圆周应用安培环路定理：
$$B\\cdot 2\\pi r = \\mu_0 I_{\\text{内}}。$$
- 导线内 $r < R$：$B = \\frac{\\mu_0 I r^{2}}{2\\pi R^{3}}$。
- 导线外 $r > R$：$B = \\frac{\\mu_0 I}{2\\pi r}$，与任何长直导线相同。

> **注意。** 均匀导线的结果 $\\frac{\\mu_0 I r}{2\\pi R^{2}}$ 假定 $I_{\\text{内}} \\propto r^{2}$；这里 $I_{\\text{内}} \\propto r^{3}$。`,
  ),
  generate(rng) {
    const c = rng.cycle(wireFieldCases);
    const [R, r] = [c.R / 1000, c.r / 1000];
    const inside = r < R;
    const outside = (MU * c.I) / (2 * Math.PI * r);
    const B = fq((inside ? (MU * c.I * r * r) / (2 * Math.PI * R ** 3) : outside) * 1000);
    const uniform = fq(((MU * c.I * r) / (2 * Math.PI * R * R)) * 1000);
    return quantityProblem({
      prompt: t(
        `A long straight wire of radius $${c.R}\\ \\mathrm{mm}$ carries $${c.I}\\ \\mathrm{A}$, with a current density $J = Ar$ that grows in proportion to the distance from the axis. Find the size of the magnetic field $${c.r}\\ \\mathrm{mm}$ from the axis, in milliteslas. Take $${muText}$.`,
        `半径为 $${c.R}\\ \\mathrm{mm}$ 的长直导线中电流为 $${c.I}\\ \\mathrm{A}$，电流密度 $J = Ar$ 与到轴线的距离成正比。求距轴线 $${c.r}\\ \\mathrm{mm}$ 处磁感应强度的大小（以毫特为单位）。取 $${muZh}$。`,
      ),
      answer: B,
      unit: "mT",
      mistakes: inside
        ? [
            {
              value: uniform,
              why: t(
                "That is the result for a uniform current density; here the current inside $r$ grows as $r^3$.",
                "这是电流密度均匀时的结果；这里 $r$ 以内的电流按 $r^3$ 增大。",
              ),
            },
            {
              value: fq(outside * 1000),
              why: t("Inside the wire only the current within $r$ counts, not all of it.", "导线内只计 $r$ 以内的电流，不是全部电流。"),
            },
          ]
        : [
            {
              value: fq(((MU * c.I * r * r) / (2 * Math.PI * R ** 3)) * 1000),
              why: t(
                "The point is outside the wire, where all the current is enclosed: $B = \\frac{\\mu_0 I}{2\\pi r}$.",
                "该点在导线外，包围了全部电流：$B = \\frac{\\mu_0 I}{2\\pi r}$。",
              ),
            },
            {
              value: fq(((MU * c.I) / (2 * Math.PI * R)) * 1000),
              why: t(
                "That is the field at the surface; outside it falls as $\\frac{1}{r}$.",
                "这是导线表面处的磁场；导线外按 $\\frac{1}{r}$ 减小。",
              ),
            },
          ],
      solution: withCheck(
        inside
          ? t(
              `The point is inside ($r < R$). The current within $r$ is $I\\frac{r^3}{R^3} = ${c.I} \\times \\left(\\frac{${c.r}}{${c.R}}\\right)^{3} = ${show(fq((c.I * c.r ** 3) / c.R ** 3))}\\ \\mathrm{A}$, so $B = \\frac{\\mu_0 I_{\\text{enc}}}{2\\pi r} = \\frac{4\\pi \\times 10^{-7} \\times ${show(fq((c.I * c.r ** 3) / c.R ** 3))}}{2\\pi \\times ${show(fq(r))}} \\approx ${qty(B, "mT")}$.`,
              `该点在导线内（$r < R$）。$r$ 以内的电流为 $I\\frac{r^3}{R^3} = ${c.I} \\times \\left(\\frac{${c.r}}{${c.R}}\\right)^{3} = ${show(fq((c.I * c.r ** 3) / c.R ** 3))}\\ \\mathrm{A}$，所以 $B = \\frac{\\mu_0 I_{\\text{内}}}{2\\pi r} = \\frac{4\\pi \\times 10^{-7} \\times ${show(fq((c.I * c.r ** 3) / c.R ** 3))}}{2\\pi \\times ${show(fq(r))}} \\approx ${qty(B, "mT")}$。`,
            )
          : t(
              `The point is outside ($r > R$), so all $${c.I}\\ \\mathrm{A}$ is enclosed: $B = \\frac{\\mu_0 I}{2\\pi r} = \\frac{4\\pi \\times 10^{-7} \\times ${c.I}}{2\\pi \\times ${show(fq(r))}} \\approx ${qty(B, "mT")}$.`,
              `该点在导线外（$r > R$），包围了全部 $${c.I}\\ \\mathrm{A}$：$B = \\frac{\\mu_0 I}{2\\pi r} = \\frac{4\\pi \\times 10^{-7} \\times ${c.I}}{2\\pi \\times ${show(fq(r))}} \\approx ${qty(B, "mT")}$。`,
            ),
        t(
          `At the surface both formulas give $\\frac{\\mu_0 I}{2\\pi R} \\approx ${show(fq(((MU * c.I) / (2 * Math.PI * R)) * 1000))}\\ \\mathrm{mT}$, the largest field anywhere, and the answer is below it. ✓`,
          `在表面处两个公式都给出 $\\frac{\\mu_0 I}{2\\pi R} \\approx ${show(fq(((MU * c.I) / (2 * Math.PI * R)) * 1000))}\\ \\mathrm{mT}$，这是各处最大的磁场，结果小于它。✓`,
        ),
      ),
    });
  },
};

const slabCases: readonly { readonly J: number; readonly d: number; readonly y: number }[] = [
  { J: 2, d: 5, y: 2 },
  { J: 1, d: 10, y: 20 },
  { J: 5, d: 2, y: 1 },
  { J: 3, d: 4, y: 10 },
  { J: 0.5, d: 20, y: 5 },
  { J: 4, d: 5, y: 8 },
  { J: 2.5, d: 8, y: 6 },
  { J: 1.5, d: 6, y: 15 },
  { J: 10, d: 1, y: 0.5 },
  { J: 6, d: 3, y: 4 },
  { J: 0.8, d: 25, y: 10 },
  { J: 2, d: 10, y: 30 },
];

const slabField: KnowledgePointDef = {
  id: "field-of-a-thick-current-slab",
  title: t("The field of a thick slab of current", "厚电流平板的磁场"),
  explanation: t(
    `A wide slab of thickness $2d$ carries a uniform current density $J$ along its plane. By symmetry $\\vec B$ is parallel to the slab, perpendicular to the current, and opposite on the two sides of the middle plane. Take a rectangular Ampère loop of length $\\ell$ that straddles the middle plane symmetrically, with its long sides at distance $y$ on each side:
$$2B\\ell = \\mu_0 I_{\\text{enc}}.$$
- Inside, $y < d$: $I_{\\text{enc}} = J\\cdot 2y\\ell$, so $B = \\mu_0 Jy$.
- Outside, $y > d$: $I_{\\text{enc}} = J\\cdot 2d\\ell$, so $B = \\mu_0 Jd$, the same at every distance.

> **Watch out.** The loop has **two** long sides that both contribute $B\\ell$; forgetting one doubles the answer.`,
    `厚 $2d$ 的宽平板中沿板面有均匀电流密度 $J$。由对称性，$\\vec B$ 平行于平板、垂直于电流，在中面两侧方向相反。取长为 $\\ell$ 的矩形安培环路，对称地跨在中面两侧，长边各距中面 $y$：
$$2B\\ell = \\mu_0 I_{\\text{内}}。$$
- 板内 $y < d$：$I_{\\text{内}} = J\\cdot 2y\\ell$，所以 $B = \\mu_0 Jy$。
- 板外 $y > d$：$I_{\\text{内}} = J\\cdot 2d\\ell$，所以 $B = \\mu_0 Jd$，与距离无关。

> **注意。** 环路有**两条**长边，都贡献 $B\\ell$；漏掉一条会使结果加倍。`,
  ),
  generate(rng) {
    const c = rng.cycle(slabCases);
    const J = c.J * 1e6;
    const [d, y] = [c.d / 1000, c.y / 1000];
    const inside = y < d;
    const B = fq(MU * J * Math.min(y, d) * 1000);
    return quantityProblem({
      prompt: t(
        `A wide flat slab of copper, $${2 * c.d}\\ \\mathrm{mm}$ thick, carries a uniform current density of $${c.J}\\ \\mathrm{A/mm^2}$ along its length. Find the size of the magnetic field $${c.y}\\ \\mathrm{mm}$ from its middle plane, far from its edges, in milliteslas. Take $${muText}$.`,
        `厚 $${2 * c.d}\\ \\mathrm{mm}$ 的宽铜平板中，沿其长度方向有 $${c.J}\\ \\mathrm{A/mm^2}$ 的均匀电流密度。求远离边缘、距其中面 $${c.y}\\ \\mathrm{mm}$ 处磁感应强度的大小（以毫特为单位）。取 $${muZh}$。`,
      ),
      answer: B,
      unit: "mT",
      mistakes: [
        {
          value: fq(2 * MU * J * Math.min(y, d) * 1000),
          why: t(
            "Both long sides of the Ampère loop contribute $B\\ell$: $2B\\ell = \\mu_0 I_{\\text{enc}}$.",
            "安培环路的两条长边都贡献 $B\\ell$：$2B\\ell = \\mu_0 I_{\\text{内}}$。",
          ),
        },
        inside
          ? {
              value: fq(MU * J * d * 1000),
              why: t(
                "That is the field outside the slab; inside, only the current within $\\pm y$ is enclosed.",
                "这是板外的磁场；板内只包围 $\\pm y$ 之间的电流。",
              ),
            }
          : {
              value: fq(MU * J * y * 1000),
              why: t(
                "Beyond the surface the enclosed current stops growing: $B = \\mu_0 Jd$.",
                "超出板面后包围的电流不再增加：$B = \\mu_0 Jd$。",
              ),
            },
      ],
      solution: withCheck(
        inside
          ? t(
              `$d = ${c.d}\\ \\mathrm{mm}$ and the point is inside. $B = \\mu_0 Jy = 4\\pi \\times 10^{-7} \\times ${sci(c.J, 6)} \\times ${show(fq(y))} \\approx ${qty(B, "mT")}$.`,
              `$d = ${c.d}\\ \\mathrm{mm}$，该点在板内。$B = \\mu_0 Jy = 4\\pi \\times 10^{-7} \\times ${sci(c.J, 6)} \\times ${show(fq(y))} \\approx ${qty(B, "mT")}$。`,
            )
          : t(
              `$d = ${c.d}\\ \\mathrm{mm}$ and the point is outside. $B = \\mu_0 Jd = 4\\pi \\times 10^{-7} \\times ${sci(c.J, 6)} \\times ${show(fq(d))} \\approx ${qty(B, "mT")}$.`,
              `$d = ${c.d}\\ \\mathrm{mm}$，该点在板外。$B = \\mu_0 Jd = 4\\pi \\times 10^{-7} \\times ${sci(c.J, 6)} \\times ${show(fq(d))} \\approx ${qty(B, "mT")}$。`,
            ),
        t(
          `The slab carries $K = J\\cdot 2d = ${show(fq(J * 2 * d))}\\ \\mathrm{A/m}$ per metre of width, and outside a current sheet $B = \\frac{\\mu_0 K}{2} \\approx ${show(fq(MU * J * d * 1000))}\\ \\mathrm{mT}$; the field ${inside ? "inside grows linearly up to that value" : "outside equals that value"}. ✓`,
          `平板每米宽度的电流为 $K = J\\cdot 2d = ${show(fq(J * 2 * d))}\\ \\mathrm{A/m}$，电流平面外 $B = \\frac{\\mu_0 K}{2} \\approx ${show(fq(MU * J * d * 1000))}\\ \\mathrm{mT}$；${inside ? "板内磁场线性增大到这个值" : "板外磁场就等于这个值"}。✓`,
        ),
      ),
    });
  },
};

/** amperesLawWithNonuniformCurrent is the topic of Ampère's law for wires of varying current density and thick slabs. */
export const amperesLawWithNonuniformCurrent: TopicDef = {
  id: "amperes-law-with-nonuniform-current",
  title: t("Ampère's Law with Nonuniform Current", "电流不均匀时的安培环路定理"),
  summary: t(
    "Integrate a varying current density to find the current enclosed, and use Ampère's law inside and outside wires and thick slabs.",
    "对变化的电流密度积分求出包围的电流，在导线和厚平板的内外应用安培环路定理。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["amperes-law"],
  encompasses: [],
  intro: t(
    `Ampère's law needs only the current through the loop. When the current density varies, that current is an integral over rings or strips, and the symmetry of the conductor, a cylinder or a slab, tells us which loop to draw.`,
    `安培环路定理只需要穿过环路的电流。电流密度变化时，这个电流是对圆环或窄条的积分；导体的对称性（圆柱或平板）告诉我们应取怎样的环路。`,
  ),
  knowledgePoints: [wireCurrent, wireField, slabField],
};

// Forces on curved wires and in nonuniform fields

const curvedCases: readonly { readonly B: number; readonly I: number; readonly R: number; readonly deg: number }[] = [
  { B: 0.5, I: 4, R: 10, deg: 180 },
  { B: 0.2, I: 10, R: 20, deg: 90 },
  { B: 0.8, I: 3, R: 5, deg: 60 },
  { B: 0.3, I: 6, R: 15, deg: 120 },
  { B: 1.2, I: 2, R: 8, deg: 180 },
  { B: 0.4, I: 5, R: 25, deg: 90 },
  { B: 0.6, I: 8, R: 10, deg: 270 },
  { B: 0.25, I: 12, R: 12, deg: 60 },
  { B: 1, I: 1.5, R: 30, deg: 120 },
  { B: 0.15, I: 20, R: 6, deg: 180 },
  { B: 0.7, I: 3, R: 18, deg: 90 },
  { B: 0.35, I: 9, R: 14, deg: 240 },
];

const curvedWire: KnowledgePointDef = {
  id: "force-on-a-curved-wire",
  title: t("The force on a curved wire in a uniform field", "匀强磁场中弯曲导线受的力"),
  explanation: t(
    `The force on a piece of wire is $d\\vec F = I\\,d\\vec\\ell \\times \\vec B$. In a **uniform** field $\\vec B$ can come out of the integral:
$$\\vec F = I\\left(\\int d\\vec\\ell\\right) \\times \\vec B = I\\,\\vec L \\times \\vec B,$$
where $\\vec L$ is the straight line from the start of the wire to its end. So any wire in a uniform field perpendicular to its plane feels $F = BIL_{\\text{chord}}$. For an arc of radius $R$ and angle $\\theta$, the chord is $2R\\sin\\frac{\\theta}{2}$; for a semicircle, $2R$.

> **Watch out.** Use the straight distance between the ends, not the length along the wire. A closed loop in a uniform field feels no net force.`,
    `一小段导线受的力为 $d\\vec F = I\\,d\\vec\\ell \\times \\vec B$。在**匀强**磁场中 $\\vec B$ 可以提到积分外：
$$\\vec F = I\\left(\\int d\\vec\\ell\\right) \\times \\vec B = I\\,\\vec L \\times \\vec B，$$
其中 $\\vec L$ 是从导线起点到终点的直线段。所以在垂直于导线平面的匀强磁场中，任何形状的导线受力都是 $F = BIL_{\\text{弦}}$。半径为 $R$、圆心角为 $\\theta$ 的圆弧，弦长为 $2R\\sin\\frac{\\theta}{2}$；半圆为 $2R$。

> **注意。** 要用两端之间的直线距离，而不是沿导线的长度。匀强磁场中的闭合线圈所受合力为零。`,
  ),
  generate(rng) {
    const c = rng.cycle(curvedCases);
    const R = c.R / 100;
    const th = (c.deg * Math.PI) / 180;
    const chord = 2 * R * Math.sin(th / 2);
    const F = fq(c.B * c.I * chord);
    return quantityProblem({
      prompt: t(
        `A wire bent into an arc of a circle of radius $${c.R}\\ \\mathrm{cm}$, of angle $${c.deg}^\\circ$, lies in a plane perpendicular to a uniform magnetic field of $${c.B}\\ \\mathrm{T}$. It carries a current of $${c.I}\\ \\mathrm{A}$. Find the size of the total magnetic force on it.`,
        `一根导线弯成半径为 $${c.R}\\ \\mathrm{cm}$、圆心角为 $${c.deg}^\\circ$ 的圆弧，放在与 $${c.B}\\ \\mathrm{T}$ 的匀强磁场垂直的平面内，导线中电流为 $${c.I}\\ \\mathrm{A}$。求它受到的磁场力的合力大小。`,
      ),
      answer: F,
      unit: "N",
      mistakes: [
        {
          value: fq(c.B * c.I * R * th),
          why: t(
            "That uses the length along the arc; the forces on its pieces point different ways, and they add up to $BI$ times the chord.",
            "这是用沿圆弧的长度；各小段受力方向不同，合起来等于 $BI$ 乘弦长。",
          ),
        },
        {
          value: fq(c.B * c.I * R * Math.sin(th / 2)),
          why: t(
            "The chord of an arc of angle $\\theta$ is $2R\\sin\\frac{\\theta}{2}$: a factor 2 is missing.",
            "圆心角为 $\\theta$ 的圆弧弦长为 $2R\\sin\\frac{\\theta}{2}$，少了因子 2。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `The straight line between the ends is $2R\\sin\\frac{\\theta}{2} = 2 \\times ${show(fq(R))} \\times \\sin ${c.deg / 2}^\\circ \\approx ${show(fq(chord))}\\ \\mathrm{m}$.\n\n$F = BIL_{\\text{chord}} = ${c.B} \\times ${c.I} \\times ${show(fq(chord))} \\approx ${qty(F, "N")}$, perpendicular to the chord.`,
          `两端之间的直线距离为 $2R\\sin\\frac{\\theta}{2} = 2 \\times ${show(fq(R))} \\times \\sin ${c.deg / 2}^\\circ \\approx ${show(fq(chord))}\\ \\mathrm{m}$。\n\n$F = BIL_{\\text{弦}} = ${c.B} \\times ${c.I} \\times ${show(fq(chord))} \\approx ${qty(F, "N")}$，方向垂直于弦。`,
        ),
        t(
          `A straight wire along the chord would feel the same force. The arc is $R\\theta \\approx ${show(fq(R * th))}\\ \\mathrm{m}$ long, longer than the chord, and $BI$ times it, $${show(fq(c.B * c.I * R * th))}\\ \\mathrm{N}$, is more than the answer, as it must be when the pieces' forces partly cancel. ✓`,
          `沿弦放置的直导线受力相同。圆弧长 $R\\theta \\approx ${show(fq(R * th))}\\ \\mathrm{m}$，比弦长，$BI$ 乘弧长为 $${show(fq(c.B * c.I * R * th))}\\ \\mathrm{N}$，大于结果；各小段受力部分抵消，理应如此。✓`,
        ),
      ),
    });
  },
};

const loopForceCases: readonly { readonly I1: number; readonly I2: number; readonly a: number; readonly b: number; readonly L: number }[] =
  [
    { I1: 20, I2: 5, a: 2, b: 6, L: 30 },
    { I1: 10, I2: 10, a: 1, b: 3, L: 20 },
    { I1: 30, I2: 4, a: 5, b: 10, L: 40 },
    { I1: 50, I2: 2, a: 2, b: 4, L: 10 },
    { I1: 15, I2: 8, a: 3, b: 9, L: 25 },
    { I1: 40, I2: 6, a: 4, b: 12, L: 50 },
    { I1: 25, I2: 3, a: 1, b: 5, L: 15 },
    { I1: 12, I2: 12, a: 6, b: 10, L: 60 },
    { I1: 60, I2: 1, a: 2, b: 8, L: 20 },
    { I1: 8, I2: 20, a: 5, b: 15, L: 30 },
    { I1: 35, I2: 5, a: 3, b: 6, L: 45 },
    { I1: 18, I2: 10, a: 4, b: 8, L: 35 },
  ];

/** wireLoopFigure draws a long straight wire and a rectangular loop in its plane, with sides at distances a and b from it. */
const wireLoopFigure = (current2: boolean) => {
  const [wx, top, bot, ax, bx] = [40, 40, 160, 100, 200];
  const body = [
    `<path d="M${wx} 10 V190" stroke-width="2"/>`,
    arrowHead(wx, 22, 0, -1),
    label(wx - 8, 30, "I₁", "end"),
    `<rect x="${ax}" y="${top}" width="${bx - ax}" height="${bot - top}" stroke-width="2"/>`,
    current2 ? arrowHead(ax, 100, 0, -1) : "",
    current2 ? label(ax + 10, 104, "I₂", "start") : "",
    `<path d="M${wx} 178 H${ax}" stroke-width="1"/>`,
    arrowHead(ax, 178, 1, 0),
    label((wx + ax) / 2, 174, "a"),
    `<path d="M${wx} 192 H${bx}" stroke-width="1"/>`,
    arrowHead(bx, 192, 1, 0),
    label((ax + bx) / 2 + 10, 188, "b"),
    `<path d="M${bx + 14} ${top} V${bot}" stroke-width="1"/>`,
    arrowHead(bx + 14, top, 0, -1),
    arrowHead(bx + 14, bot, 0, 1),
    label(bx + 20, 104, "L", "start"),
  ].join("");
  return fig(
    svg(250, 205, body),
    current2
      ? "A long straight wire carrying I₁ and, in the same plane, a rectangular loop carrying I₂; its sides of length L, parallel to the wire, are at distances a and b from it."
      : "A long straight wire carrying I₁ and, in the same plane, a rectangular loop whose sides of length L, parallel to the wire, are at distances a and b from it.",
    current2
      ? "通有电流 I₁ 的长直导线与同一平面内通有电流 I₂ 的矩形线圈；线圈中与导线平行、长为 L 的两边到导线的距离分别为 a 和 b。"
      : "通有电流 I₁ 的长直导线与同一平面内的矩形线圈；线圈中与导线平行、长为 L 的两边到导线的距离分别为 a 和 b。",
  );
};

const loopForce: KnowledgePointDef = {
  id: "force-on-a-loop-beside-a-long-wire",
  title: t("The force on a loop beside a long wire", "长直导线旁矩形线圈受的力"),
  explanation: t(
    `A rectangular loop lies beside a long wire carrying $I_1$, its sides of length $L$ parallel to the wire at distances $a$ and $b$. The wire's field $\\frac{\\mu_0 I_1}{2\\pi r}$ is not uniform, so the forces on the loop do not cancel:
- the two sides perpendicular to the wire carry opposite currents through the same field, so their forces cancel;
- the near side, where the current is parallel to $I_1$, is attracted with $\\frac{\\mu_0 I_1 I_2 L}{2\\pi a}$; the far side, with the opposite current, is repelled with $\\frac{\\mu_0 I_1 I_2 L}{2\\pi b}$.

$$F = \\frac{\\mu_0 I_1 I_2 L}{2\\pi}\\left(\\frac{1}{a} - \\frac{1}{b}\\right),$$
towards the wire when the near side's current is parallel to $I_1$.

> **Watch out.** The far side's force is opposite to the near side's: subtract.`,
    `矩形线圈位于通有电流 $I_1$ 的长直导线旁，长为 $L$ 的两边与导线平行，距离分别为 $a$ 和 $b$。导线的磁场 $\\frac{\\mu_0 I_1}{2\\pi r}$ 不均匀，所以线圈受的力不会抵消：
- 与导线垂直的两边电流相反、所处磁场相同，受力抵消；
- 近边电流与 $I_1$ 同向，受吸引力 $\\frac{\\mu_0 I_1 I_2 L}{2\\pi a}$；远边电流反向，受排斥力 $\\frac{\\mu_0 I_1 I_2 L}{2\\pi b}$。

$$F = \\frac{\\mu_0 I_1 I_2 L}{2\\pi}\\left(\\frac{1}{a} - \\frac{1}{b}\\right)，$$
近边电流与 $I_1$ 同向时指向导线。

> **注意。** 远边受力与近边相反：要相减。`,
  ),
  generate(rng) {
    const c = rng.cycle(loopForceCases);
    const [a, b, L] = [c.a / 100, c.b / 100, c.L / 100];
    const side = (r: number) => (MU * c.I1 * c.I2 * L) / (2 * Math.PI * r);
    const F = fq((side(a) - side(b)) * 1e6);
    return {
      ...quantityProblem({
        prompt: t(
          `A long straight wire carries $${c.I1}\\ \\mathrm{A}$. A rectangular loop in the same plane carries $${c.I2}\\ \\mathrm{A}$; its sides of length $${c.L}\\ \\mathrm{cm}$ are parallel to the wire, at $${c.a}\\ \\mathrm{cm}$ and $${c.b}\\ \\mathrm{cm}$ from it, and the current in the near side flows the same way as in the wire. Find the size of the net force on the loop, in micronewtons. Take $${muText}$.`,
          `长直导线中电流为 $${c.I1}\\ \\mathrm{A}$。同一平面内的矩形线圈中电流为 $${c.I2}\\ \\mathrm{A}$；线圈中长为 $${c.L}\\ \\mathrm{cm}$ 的两边与导线平行，距导线分别为 $${c.a}\\ \\mathrm{cm}$ 和 $${c.b}\\ \\mathrm{cm}$，近边中电流与导线中电流同向。求线圈所受合力的大小（以微牛为单位）。取 $${muZh}$。`,
        ),
        answer: F,
        unit: "µN",
        mistakes: [
          {
            value: fq((side(a) + side(b)) * 1e6),
            why: t(
              "The far side carries the opposite current and is pushed the other way: subtract.",
              "远边电流反向，受力方向相反：要相减。",
            ),
          },
          {
            value: fq(side(a) * 1e6),
            why: t("That is the near side alone; the far side pushes back.", "这只是近边受的力；远边受的力方向相反。"),
          },
        ],
        solution: withCheck(
          t(
            `Near side: $\\frac{\\mu_0 I_1 I_2 L}{2\\pi a} = ${show(fq(side(a) * 1e6))}\\ \\mu\\mathrm{N}$, towards the wire. Far side: $\\frac{\\mu_0 I_1 I_2 L}{2\\pi b} = ${show(fq(side(b) * 1e6))}\\ \\mu\\mathrm{N}$, away. The other two sides cancel.\n\n$F = ${show(fq(side(a) * 1e6))} - ${show(fq(side(b) * 1e6))} \\approx ${qty(F, "µN")}$, towards the wire.`,
            `近边：$\\frac{\\mu_0 I_1 I_2 L}{2\\pi a} = ${show(fq(side(a) * 1e6))}\\ \\mu\\mathrm{N}$，指向导线。远边：$\\frac{\\mu_0 I_1 I_2 L}{2\\pi b} = ${show(fq(side(b) * 1e6))}\\ \\mu\\mathrm{N}$，背离导线。另两边受力抵消。\n\n$F = ${show(fq(side(a) * 1e6))} - ${show(fq(side(b) * 1e6))} \\approx ${qty(F, "µN")}$，指向导线。`,
          ),
          t(
            `In a uniform field the two forces would cancel exactly. Here the near side is in the stronger field, so the loop is pulled in. ✓`,
            `在匀强磁场中两个力会完全抵消。这里近边处磁场更强，所以线圈被吸向导线。✓`,
          ),
        ),
      }),
      figure: wireLoopFigure(true),
    };
  },
};

const rodNearWireCases: readonly { readonly I1: number; readonly I2: number; readonly a: number; readonly b: number }[] = [
  { I1: 20, I2: 5, a: 2, b: 10 },
  { I1: 10, I2: 10, a: 1, b: 5 },
  { I1: 30, I2: 4, a: 5, b: 20 },
  { I1: 50, I2: 2, a: 2, b: 20 },
  { I1: 15, I2: 8, a: 3, b: 12 },
  { I1: 40, I2: 6, a: 4, b: 40 },
  { I1: 25, I2: 3, a: 1, b: 10 },
  { I1: 12, I2: 12, a: 5, b: 15 },
  { I1: 60, I2: 1, a: 2, b: 6 },
  { I1: 8, I2: 20, a: 10, b: 50 },
  { I1: 35, I2: 5, a: 3, b: 30 },
  { I1: 18, I2: 10, a: 4, b: 16 },
];

/** rodNearWireFigure draws a straight rod perpendicular to a long wire, running from distance a to distance b. */
const rodNearWireFigure = () => {
  const body = [
    `<path d="M40 10 V170" stroke-width="2"/>`,
    arrowHead(40, 22, 0, -1),
    label(32, 30, "I₁", "end"),
    `<path d="M80 90 H210" stroke-width="3"/>`,
    arrowHead(150, 90, 1, 0),
    label(150, 80, "I₂"),
    `<path d="M40 130 H80" stroke-width="1"/>`,
    arrowHead(80, 130, 1, 0),
    label(60, 125, "a"),
    `<path d="M40 150 H210" stroke-width="1"/>`,
    arrowHead(210, 150, 1, 0),
    label(150, 145, "b"),
  ].join("");
  return fig(
    svg(240, 180, body),
    "A long straight wire carrying I₁ and a straight rod carrying I₂ perpendicular to it, in the same plane, from distance a to distance b.",
    "通有电流 I₁ 的长直导线，以及同一平面内与它垂直、通有电流 I₂ 的直棒，直棒从距导线 a 处延伸到 b 处。",
  );
};

const rodNearWire: KnowledgePointDef = {
  id: "force-on-a-rod-perpendicular-to-a-long-wire",
  title: t("The force on a rod perpendicular to a long wire", "与长直导线垂直的直棒受的力"),
  explanation: t(
    `A rod carrying $I_2$ runs straight away from a long wire carrying $I_1$, from distance $a$ to distance $b$, in the same plane. The wire's field is perpendicular to the plane and changes along the rod, so add the forces on pieces $dr$:
$$F = \\int_a^b I_2\\,\\frac{\\mu_0 I_1}{2\\pi r}\\,dr = \\frac{\\mu_0 I_1 I_2}{2\\pi}\\ln\\frac{b}{a}.$$
Every piece is pushed the same way, parallel to the wire.

> **Watch out.** The field at the middle of the rod times its length is only an estimate: the near end, in the stronger field, counts for more.`,
    `通有电流 $I_2$ 的直棒在同一平面内从长直导线（电流 $I_1$）垂直伸出，从距离 $a$ 到距离 $b$。导线的磁场垂直于该平面，并沿棒变化，所以要把各小段 $dr$ 受的力相加：
$$F = \\int_a^b I_2\\,\\frac{\\mu_0 I_1}{2\\pi r}\\,dr = \\frac{\\mu_0 I_1 I_2}{2\\pi}\\ln\\frac{b}{a}。$$
各小段受力方向相同，都与导线平行。

> **注意。** 用棒中点的磁场乘棒长只是估计：近端磁场更强，作用更大。`,
  ),
  generate(rng) {
    const c = rng.cycle(rodNearWireCases);
    const [a, b] = [c.a / 100, c.b / 100];
    const k = (MU * c.I1 * c.I2) / (2 * Math.PI);
    const F = fq(k * Math.log(b / a) * 1e6);
    return {
      ...quantityProblem({
        prompt: t(
          `A long straight wire carries $${c.I1}\\ \\mathrm{A}$. A straight rod carrying $${c.I2}\\ \\mathrm{A}$ lies in the same plane, perpendicular to the wire, from $${c.a}\\ \\mathrm{cm}$ to $${c.b}\\ \\mathrm{cm}$ from it. Find the size of the magnetic force on the rod, in micronewtons. Take $${muText}$.`,
          `长直导线中电流为 $${c.I1}\\ \\mathrm{A}$。通有 $${c.I2}\\ \\mathrm{A}$ 电流的直棒在同一平面内与导线垂直，从距导线 $${c.a}\\ \\mathrm{cm}$ 处延伸到 $${c.b}\\ \\mathrm{cm}$ 处。求直棒受到的磁场力的大小（以微牛为单位）。取 $${muZh}$。`,
        ),
        answer: F,
        unit: "µN",
        mistakes: [
          {
            value: fq(((k * (b - a)) / ((a + b) / 2)) * 1e6),
            why: t(
              "That uses the field at the middle of the rod; the field falls as $\\frac{1}{r}$, so integrate.",
              "这是用棒中点的磁场；磁场按 $\\frac{1}{r}$ 变化，要积分。",
            ),
          },
          {
            value: fq(((k * (b - a)) / a) * 1e6),
            why: t(
              "That uses the field at the near end for the whole rod; it is weaker farther out.",
              "这是把近端的磁场用于整根棒；远处磁场更弱。",
            ),
          },
        ],
        solution: withCheck(
          t(
            `$F = \\frac{\\mu_0 I_1 I_2}{2\\pi}\\ln\\frac{b}{a} = 2 \\times 10^{-7} \\times ${c.I1} \\times ${c.I2} \\times \\ln\\frac{${c.b}}{${c.a}} \\approx ${qty(F, "µN")}$, parallel to the wire.`,
            `$F = \\frac{\\mu_0 I_1 I_2}{2\\pi}\\ln\\frac{b}{a} = 2 \\times 10^{-7} \\times ${c.I1} \\times ${c.I2} \\times \\ln\\frac{${c.b}}{${c.a}} \\approx ${qty(F, "µN")}$，方向与导线平行。`,
          ),
          t(
            `With the far end's field everywhere the force would be $${show(fq(((k * (b - a)) / b) * 1e6))}\\ \\mu\\mathrm{N}$, with the near end's $${show(fq(((k * (b - a)) / a) * 1e6))}\\ \\mu\\mathrm{N}$; the answer lies between. ✓`,
            `若各处都用远端的磁场，力为 $${show(fq(((k * (b - a)) / b) * 1e6))}\\ \\mu\\mathrm{N}$；都用近端的磁场，为 $${show(fq(((k * (b - a)) / a) * 1e6))}\\ \\mu\\mathrm{N}$；结果介于两者之间。✓`,
          ),
        ),
      }),
      figure: rodNearWireFigure(),
    };
  },
};

/** forcesOnCurvedAndVaryingWires is the topic of magnetic forces on curved wires and on wires in the nonuniform field of a long wire. */
export const forcesOnCurvedAndVaryingWires: TopicDef = {
  id: "forces-on-curved-wires-and-in-nonuniform-fields",
  title: t("Forces on Curved Wires and in Nonuniform Fields", "弯曲导线及非匀强磁场中导线受的力"),
  summary: t(
    "Integrate $I\\,d\\vec\\ell \\times \\vec B$ along a wire: a curved wire in a uniform field, and a loop or a rod in the field of a long wire.",
    "沿导线对 $I\\,d\\vec\\ell \\times \\vec B$ 积分：匀强磁场中的弯曲导线，以及长直导线磁场中的线圈和直棒。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["forces-between-parallel-currents"],
  encompasses: [],
  intro: t(
    `$F = BIL$ is for a straight wire in a uniform field. In general the force is the sum $\\int I\\,d\\vec\\ell \\times \\vec B$: a uniform field lets the wire's shape collapse to the straight line between its ends, and a varying field must be integrated piece by piece.`,
    `$F = BIL$ 只适用于匀强磁场中的直导线。一般情况下，力是 $\\int I\\,d\\vec\\ell \\times \\vec B$ 之和：在匀强磁场中，导线形状可以换成两端之间的直线段；磁场变化时则要逐段积分。`,
  ),
  knowledgePoints: [curvedWire, loopForce, rodNearWire],
};

// Flux from a long wire and induction

const wireFluxCases: readonly { readonly I: number; readonly a: number; readonly b: number; readonly L: number }[] = [
  { I: 20, a: 2, b: 6, L: 30 },
  { I: 50, a: 1, b: 5, L: 20 },
  { I: 10, a: 5, b: 10, L: 40 },
  { I: 100, a: 2, b: 4, L: 10 },
  { I: 30, a: 3, b: 9, L: 25 },
  { I: 40, a: 4, b: 12, L: 50 },
  { I: 15, a: 1, b: 10, L: 15 },
  { I: 80, a: 6, b: 10, L: 60 },
  { I: 25, a: 2, b: 8, L: 20 },
  { I: 60, a: 5, b: 15, L: 30 },
  { I: 12, a: 3, b: 6, L: 45 },
  { I: 35, a: 4, b: 8, L: 35 },
];

const wireFlux: KnowledgePointDef = {
  id: "flux-through-a-loop-beside-a-long-wire",
  title: t("The flux through a loop beside a long wire", "穿过长直导线旁矩形线圈的磁通量"),
  explanation: t(
    `A long wire carrying $I$ makes a field $B = \\frac{\\mu_0 I}{2\\pi r}$ that weakens with distance, so the flux through a rectangle beside it needs an integral. Cut the rectangle, whose sides of length $L$ lie parallel to the wire at distances $a$ and $b$, into strips of width $dr$ and area $L\\,dr$:
$$\\Phi = \\int_a^b \\frac{\\mu_0 I}{2\\pi r}L\\,dr = \\frac{\\mu_0 IL}{2\\pi}\\ln\\frac{b}{a}.$$

> **Watch out.** The field at the middle of the rectangle, times its area, is only an estimate. The near strips, in the stronger field, count for more.`,
    `通有电流 $I$ 的长直导线的磁场 $B = \\frac{\\mu_0 I}{2\\pi r}$ 随距离减弱，所以穿过它旁边矩形的磁通量要用积分求。矩形中长为 $L$ 的两边与导线平行，距离分别为 $a$ 和 $b$；把矩形分成宽 $dr$、面积 $L\\,dr$ 的窄条：
$$\\Phi = \\int_a^b \\frac{\\mu_0 I}{2\\pi r}L\\,dr = \\frac{\\mu_0 IL}{2\\pi}\\ln\\frac{b}{a}。$$

> **注意。** 用矩形中线处的磁场乘面积只是估计。近处的窄条磁场更强，作用更大。`,
  ),
  generate(rng) {
    const c = rng.cycle(wireFluxCases);
    const [a, b, L] = [c.a / 100, c.b / 100, c.L / 100];
    const k = (MU * c.I * L) / (2 * Math.PI);
    const flux = fq(k * Math.log(b / a) * 1e6);
    return {
      ...quantityProblem({
        prompt: t(
          `A long straight wire carries $${c.I}\\ \\mathrm{A}$. A rectangular loop lies in the same plane, with its sides of length $${c.L}\\ \\mathrm{cm}$ parallel to the wire at $${c.a}\\ \\mathrm{cm}$ and $${c.b}\\ \\mathrm{cm}$ from it. Find the magnetic flux through the loop, in microwebers. Take $${muText}$.`,
          `长直导线中电流为 $${c.I}\\ \\mathrm{A}$。同一平面内有一个矩形线圈，其长为 $${c.L}\\ \\mathrm{cm}$ 的两边与导线平行，距导线分别为 $${c.a}\\ \\mathrm{cm}$ 和 $${c.b}\\ \\mathrm{cm}$。求穿过线圈的磁通量（以微韦为单位）。取 $${muZh}$。`,
        ),
        answer: flux,
        unit: "µWb",
        mistakes: [
          {
            value: fq(((k * (b - a)) / ((a + b) / 2)) * 1e6),
            why: t(
              "That uses the field at the middle of the loop; the field falls as $\\frac{1}{r}$, so integrate.",
              "这是用线圈中线处的磁场；磁场按 $\\frac{1}{r}$ 变化，要积分。",
            ),
          },
          {
            value: fq(((k * (b - a)) / a) * 1e6),
            why: t(
              "That uses the field at the near side for the whole loop; it is weaker farther out.",
              "这是把近边处的磁场用于整个线圈；远处磁场更弱。",
            ),
          },
        ],
        solution: withCheck(
          t(
            `$\\Phi = \\frac{\\mu_0 IL}{2\\pi}\\ln\\frac{b}{a} = 2 \\times 10^{-7} \\times ${c.I} \\times ${show(fq(L))} \\times \\ln\\frac{${c.b}}{${c.a}} \\approx ${qty(flux, "µWb")}$.`,
            `$\\Phi = \\frac{\\mu_0 IL}{2\\pi}\\ln\\frac{b}{a} = 2 \\times 10^{-7} \\times ${c.I} \\times ${show(fq(L))} \\times \\ln\\frac{${c.b}}{${c.a}} \\approx ${qty(flux, "µWb")}$。`,
          ),
          t(
            `With the far side's field over the whole area the flux would be $${show(fq(((k * (b - a)) / b) * 1e6))}\\ \\mu\\mathrm{Wb}$, with the near side's $${show(fq(((k * (b - a)) / a) * 1e6))}\\ \\mu\\mathrm{Wb}$; the answer lies between. ✓`,
            `若整个面积都用远边处的磁场，磁通量为 $${show(fq(((k * (b - a)) / b) * 1e6))}\\ \\mu\\mathrm{Wb}$；都用近边处的，为 $${show(fq(((k * (b - a)) / a) * 1e6))}\\ \\mu\\mathrm{Wb}$；结果介于两者之间。✓`,
          ),
        ),
      }),
      figure: wireLoopFigure(false),
    };
  },
};

const rampCases: readonly { readonly N: number; readonly rate: number; readonly a: number; readonly b: number; readonly L: number }[] = [
  { N: 1, rate: 500, a: 2, b: 6, L: 30 },
  { N: 50, rate: 20, a: 1, b: 5, L: 20 },
  { N: 10, rate: 100, a: 5, b: 10, L: 40 },
  { N: 200, rate: 5, a: 2, b: 4, L: 10 },
  { N: 20, rate: 50, a: 3, b: 9, L: 25 },
  { N: 100, rate: 10, a: 4, b: 12, L: 50 },
  { N: 5, rate: 400, a: 1, b: 10, L: 15 },
  { N: 40, rate: 25, a: 6, b: 10, L: 60 },
  { N: 25, rate: 80, a: 2, b: 8, L: 20 },
  { N: 300, rate: 2, a: 5, b: 15, L: 30 },
  { N: 2, rate: 1000, a: 3, b: 6, L: 45 },
  { N: 80, rate: 30, a: 4, b: 8, L: 35 },
];

const wireRamp: KnowledgePointDef = {
  id: "emf-from-a-changing-current-in-a-long-wire",
  title: t("The emf from a changing current in a nearby wire", "附近导线电流变化产生的感应电动势"),
  explanation: t(
    `The flux through each turn of a rectangular coil beside a long wire is $\\Phi = \\frac{\\mu_0 IL}{2\\pi}\\ln\\frac{b}{a}$, in proportion to the wire's current. When the current changes, Faraday's law for a coil of $N$ turns gives
$$|\\mathcal{E}| = N\\frac{d\\Phi}{dt} = \\frac{\\mu_0 NL}{2\\pi}\\ln\\frac{b}{a}\\cdot\\frac{dI}{dt}.$$
The factor $\\frac{\\mu_0 NL}{2\\pi}\\ln\\frac{b}{a}$ is the mutual inductance of the wire and the coil.

> **Watch out.** Every turn has the same flux, so multiply by $N$. And it is the **rate** $\\frac{dI}{dt}$ that matters, not the current itself.`,
    `长直导线旁矩形线圈每一匝的磁通量为 $\\Phi = \\frac{\\mu_0 IL}{2\\pi}\\ln\\frac{b}{a}$，与导线中的电流成正比。电流变化时，对 $N$ 匝线圈应用法拉第定律：
$$|\\mathcal{E}| = N\\frac{d\\Phi}{dt} = \\frac{\\mu_0 NL}{2\\pi}\\ln\\frac{b}{a}\\cdot\\frac{dI}{dt}。$$
因子 $\\frac{\\mu_0 NL}{2\\pi}\\ln\\frac{b}{a}$ 就是导线与线圈的互感。

> **注意。** 每一匝的磁通量相同，所以要乘以 $N$。起作用的是电流的**变化率** $\\frac{dI}{dt}$，而不是电流本身。`,
  ),
  generate(rng) {
    const c = rng.cycle(rampCases);
    const [a, b, L] = [c.a / 100, c.b / 100, c.L / 100];
    const perTurn = ((MU * L) / (2 * Math.PI)) * Math.log(b / a) * c.rate;
    const emf = fq(c.N * perTurn * 1e6);
    const turns =
      c.N === 1
        ? t("a single-turn rectangular loop", "一个单匝矩形线圈")
        : t(`a rectangular coil of $${c.N}$ turns`, `一个 $${c.N}$ 匝的矩形线圈`);
    return {
      ...quantityProblem({
        prompt: t(
          `The current in a long straight wire rises steadily at $${c.rate}\\ \\mathrm{A/s}$. Beside it, in the same plane, lies ${turns.en}, with its sides of length $${c.L}\\ \\mathrm{cm}$ parallel to the wire at $${c.a}\\ \\mathrm{cm}$ and $${c.b}\\ \\mathrm{cm}$ from it. Find the size of the emf induced in the coil, in microvolts. Take $${muText}$.`,
          `长直导线中的电流以 $${c.rate}\\ \\mathrm{A/s}$ 的速率均匀增大。同一平面内在它旁边有${turns["zh-CN"]}，其长为 $${c.L}\\ \\mathrm{cm}$ 的两边与导线平行，距导线分别为 $${c.a}\\ \\mathrm{cm}$ 和 $${c.b}\\ \\mathrm{cm}$。求线圈中感应电动势的大小（以微伏为单位）。取 $${muZh}$。`,
        ),
        answer: emf,
        unit: "µV",
        mistakes:
          c.N === 1
            ? [
                {
                  value: fq(((MU * L * (b - a)) / (2 * Math.PI * a)) * c.rate * 1e6),
                  why: t(
                    "That uses the field at the near side for the whole loop; integrate $\\frac{\\mu_0 I}{2\\pi r}L\\,dr$.",
                    "这是把近边处的磁场用于整个线圈；要对 $\\frac{\\mu_0 I}{2\\pi r}L\\,dr$ 积分。",
                  ),
                },
                {
                  value: fq(((MU * L * (b - a)) / (Math.PI * (a + b))) * c.rate * 1e6),
                  why: t(
                    "That uses the field at the middle of the loop; the field falls as $\\frac{1}{r}$, so integrate.",
                    "这是用线圈中线处的磁场；磁场按 $\\frac{1}{r}$ 变化，要积分。",
                  ),
                },
              ]
            : [
                {
                  value: fq(perTurn * 1e6),
                  why: t("That is the emf of one turn; the coil has $N$ turns in series.", "这是一匝的电动势；线圈有 $N$ 匝串联。"),
                },
                {
                  value: fq(((c.N * MU * L * (b - a)) / (2 * Math.PI * a)) * c.rate * 1e6),
                  why: t(
                    "That uses the field at the near side for the whole coil; integrate $\\frac{\\mu_0 I}{2\\pi r}L\\,dr$.",
                    "这是把近边处的磁场用于整个线圈；要对 $\\frac{\\mu_0 I}{2\\pi r}L\\,dr$ 积分。",
                  ),
                },
              ],
        solution: withCheck(
          t(
            `$|\\mathcal{E}| = \\frac{\\mu_0 NL}{2\\pi}\\ln\\frac{b}{a}\\cdot\\frac{dI}{dt} = 2 \\times 10^{-7} \\times ${c.N} \\times ${show(fq(L))} \\times \\ln\\frac{${c.b}}{${c.a}} \\times ${c.rate} \\approx ${qty(emf, "µV")}$.`,
            `$|\\mathcal{E}| = \\frac{\\mu_0 NL}{2\\pi}\\ln\\frac{b}{a}\\cdot\\frac{dI}{dt} = 2 \\times 10^{-7} \\times ${c.N} \\times ${show(fq(L))} \\times \\ln\\frac{${c.b}}{${c.a}} \\times ${c.rate} \\approx ${qty(emf, "µV")}$。`,
          ),
          t(
            `The mutual inductance is $M = \\frac{\\mu_0 NL}{2\\pi}\\ln\\frac{b}{a} \\approx ${show(fq((c.N * perTurn * 1e9) / c.rate))}\\ \\mathrm{nH}$, and $M\\frac{dI}{dt}$ gives the same emf. ✓`,
            `互感为 $M = \\frac{\\mu_0 NL}{2\\pi}\\ln\\frac{b}{a} \\approx ${show(fq((c.N * perTurn * 1e9) / c.rate))}\\ \\mathrm{nH}$，$M\\frac{dI}{dt}$ 得到同样的电动势。✓`,
          ),
        ),
      }),
      figure: wireLoopFigure(false),
    };
  },
};

const recedeCases: readonly { readonly I: number; readonly v: number; readonly a: number; readonly b: number; readonly L: number }[] = [
  { I: 20, v: 5, a: 2, b: 6, L: 30 },
  { I: 50, v: 2, a: 1, b: 5, L: 20 },
  { I: 10, v: 10, a: 5, b: 10, L: 40 },
  { I: 100, v: 1, a: 2, b: 4, L: 10 },
  { I: 30, v: 4, a: 3, b: 9, L: 25 },
  { I: 40, v: 3, a: 4, b: 12, L: 50 },
  { I: 15, v: 8, a: 1, b: 10, L: 15 },
  { I: 80, v: 2.5, a: 6, b: 10, L: 60 },
  { I: 25, v: 6, a: 2, b: 8, L: 20 },
  { I: 60, v: 1.5, a: 5, b: 15, L: 30 },
  { I: 12, v: 12, a: 3, b: 6, L: 45 },
  { I: 35, v: 2, a: 4, b: 8, L: 35 },
];

const recedingLoop: KnowledgePointDef = {
  id: "emf-of-a-loop-moving-away-from-a-wire",
  title: t("The emf of a loop moving away from a long wire", "远离长直导线运动的线圈中的感应电动势"),
  explanation: t(
    `A rectangular loop moves straight away from a long wire at speed $v$. Its two sides parallel to the wire cut field lines, each with a motional emf $BLv$, but the near side is in the stronger field. Around the loop the two emfs oppose, so
$$\\mathcal{E} = \\frac{\\mu_0 ILv}{2\\pi}\\left(\\frac{1}{a} - \\frac{1}{b}\\right),$$
where $a$ and $b$ are the sides' distances at that moment. The same result comes from $-\\frac{d\\Phi}{dt}$ with $\\Phi = \\frac{\\mu_0 IL}{2\\pi}\\ln\\frac{b}{a}$ and $\\frac{da}{dt} = \\frac{db}{dt} = v$.

> **Watch out.** The far side's emf is not added: it pushes the current the other way round the loop.`,
    `矩形线圈以速度 $v$ 沿垂直于长直导线的方向远离导线。与导线平行的两边切割磁感线，各有动生电动势 $BLv$，但近边处磁场更强。沿线圈一周两个电动势方向相反，所以
$$\\mathcal{E} = \\frac{\\mu_0 ILv}{2\\pi}\\left(\\frac{1}{a} - \\frac{1}{b}\\right)，$$
其中 $a$ 和 $b$ 是该时刻两边到导线的距离。由 $-\\frac{d\\Phi}{dt}$ 也得到同样结果，其中 $\\Phi = \\frac{\\mu_0 IL}{2\\pi}\\ln\\frac{b}{a}$，$\\frac{da}{dt} = \\frac{db}{dt} = v$。

> **注意。** 远边的电动势不能相加：它沿线圈推动电流的方向相反。`,
  ),
  generate(rng) {
    const c = rng.cycle(recedeCases);
    const [a, b, L] = [c.a / 100, c.b / 100, c.L / 100];
    const side = (r: number) => ((MU * c.I) / (2 * Math.PI * r)) * L * c.v * 1e6;
    const emf = fq(side(a) - side(b));
    return {
      ...quantityProblem({
        prompt: t(
          `A long straight wire carries a steady $${c.I}\\ \\mathrm{A}$. A rectangular loop in the same plane, with sides of length $${c.L}\\ \\mathrm{cm}$ parallel to the wire, moves straight away from it at $${c.v}\\ \\mathrm{m/s}$. Find the size of the emf in the loop at the moment its sides are $${c.a}\\ \\mathrm{cm}$ and $${c.b}\\ \\mathrm{cm}$ from the wire, in microvolts. Take $${muText}$.`,
          `长直导线中有 $${c.I}\\ \\mathrm{A}$ 的恒定电流。同一平面内的矩形线圈，其长为 $${c.L}\\ \\mathrm{cm}$ 的两边与导线平行，线圈以 $${c.v}\\ \\mathrm{m/s}$ 的速度沿垂直于导线的方向远离导线。求两边距导线 $${c.a}\\ \\mathrm{cm}$ 和 $${c.b}\\ \\mathrm{cm}$ 时线圈中感应电动势的大小（以微伏为单位）。取 $${muZh}$。`,
        ),
        answer: emf,
        unit: "µV",
        mistakes: [
          {
            value: fq(side(a) + side(b)),
            why: t("The two sides' emfs oppose each other around the loop: subtract.", "两边的电动势沿线圈方向相反：要相减。"),
          },
          {
            value: fq(side(a)),
            why: t(
              "That is the near side alone; the far side's emf, in the weaker field, opposes it.",
              "这只是近边的电动势；远边处磁场较弱，其电动势与之相反。",
            ),
          },
        ],
        solution: withCheck(
          t(
            `Near side: $B_aLv = \\frac{\\mu_0 I}{2\\pi a}Lv \\approx ${show(fq(side(a)))}\\ \\mu\\mathrm{V}$. Far side: $B_bLv \\approx ${show(fq(side(b)))}\\ \\mu\\mathrm{V}$, the other way round the loop.\n\n$\\mathcal{E} = ${show(fq(side(a)))} - ${show(fq(side(b)))} \\approx ${qty(emf, "µV")}$.`,
            `近边：$B_aLv = \\frac{\\mu_0 I}{2\\pi a}Lv \\approx ${show(fq(side(a)))}\\ \\mu\\mathrm{V}$。远边：$B_bLv \\approx ${show(fq(side(b)))}\\ \\mu\\mathrm{V}$，沿线圈方向相反。\n\n$\\mathcal{E} = ${show(fq(side(a)))} - ${show(fq(side(b)))} \\approx ${qty(emf, "µV")}$。`,
          ),
          t(
            `From the flux: $\\frac{d\\Phi}{dt} = \\frac{\\mu_0 IL}{2\\pi}\\left(\\frac{1}{b}\\frac{db}{dt} - \\frac{1}{a}\\frac{da}{dt}\\right) = -\\frac{\\mu_0 ILv}{2\\pi}\\left(\\frac{1}{a} - \\frac{1}{b}\\right)$, the same size. The flux falls, so the induced current flows the same way as the wire's current in the near side, which pulls the loop back. ✓`,
            `由磁通量：$\\frac{d\\Phi}{dt} = \\frac{\\mu_0 IL}{2\\pi}\\left(\\frac{1}{b}\\frac{db}{dt} - \\frac{1}{a}\\frac{da}{dt}\\right) = -\\frac{\\mu_0 ILv}{2\\pi}\\left(\\frac{1}{a} - \\frac{1}{b}\\right)$，大小相同。磁通量减小，所以近边中感应电流与导线电流同向，把线圈拉回。✓`,
          ),
        ),
      }),
      figure: wireLoopFigure(false),
    };
  },
};

/** fluxFromALongWireAndInduction is the topic of the flux of a long wire through a loop and the emfs it induces. */
export const fluxFromALongWireAndInduction: TopicDef = {
  id: "flux-from-a-long-wire-and-induction",
  title: t("Flux from a Long Wire and Induction", "长直导线的磁通量与电磁感应"),
  summary: t(
    "Integrate the field of a long wire over a rectangular loop, then find the emf when the current changes or the loop moves away.",
    "把长直导线的磁场对矩形线圈积分求磁通量，再求电流变化或线圈远离时的感应电动势。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["faradays-law-with-calculus"],
  encompasses: [],
  intro: t(
    `Beside a long wire the field falls as $\\frac{1}{r}$, so the flux through a loop is an integral, and it comes out as a logarithm. Change the current, or move the loop, and the flux changes: Faraday's law turns that into an emf.`,
    `长直导线旁的磁场按 $\\frac{1}{r}$ 减弱，所以穿过线圈的磁通量要积分，结果是一个对数。改变电流或移动线圈，磁通量就会变化，法拉第定律把它变为感应电动势。`,
  ),
  knowledgePoints: [wireFlux, wireRamp, recedingLoop],
};

// Mutual inductance of coils

const solenoidPairCases: readonly { readonly N1: number; readonly l: number; readonly N2: number; readonly r: number }[] = [
  { N1: 1000, l: 50, N2: 100, r: 2 },
  { N1: 500, l: 25, N2: 50, r: 1.5 },
  { N1: 2000, l: 40, N2: 200, r: 1 },
  { N1: 800, l: 20, N2: 80, r: 2.5 },
  { N1: 1200, l: 60, N2: 300, r: 1.2 },
  { N1: 600, l: 30, N2: 150, r: 3 },
  { N1: 1500, l: 50, N2: 40, r: 2 },
  { N1: 400, l: 10, N2: 250, r: 1 },
  { N1: 3000, l: 75, N2: 60, r: 1.8 },
  { N1: 900, l: 45, N2: 120, r: 2.2 },
  { N1: 2500, l: 50, N2: 20, r: 3 },
  { N1: 700, l: 35, N2: 500, r: 0.8 },
];

const solenoidPair: KnowledgePointDef = {
  id: "mutual-inductance-of-coaxial-coils",
  title: t("The mutual inductance of a coil inside a solenoid", "长螺线管内线圈的互感"),
  explanation: t(
    `The mutual inductance $M$ of two coils is the flux linkage in one per unit current in the other: $N_2\\Phi_2 = MI_1$, and then $\\mathcal{E}_2 = -M\\frac{dI_1}{dt}$. For a small coil of $N_2$ turns and radius $r$ inside a long solenoid of $N_1$ turns and length $l$, the solenoid's field $B = \\mu_0\\frac{N_1}{l}I_1$ is uniform over the small coil, so
$$M = \\frac{N_2\\Phi_2}{I_1} = \\frac{\\mu_0 N_1 N_2\\,\\pi r^{2}}{l}.$$
The same $M$ links the coils the other way: a current in the small coil induces $M\\frac{dI_2}{dt}$ in the solenoid.

> **Watch out.** The flux goes through the **small** coil's area only; the solenoid's own radius does not enter.`,
    `两个线圈的互感 $M$ 是一个线圈中单位电流在另一个线圈中产生的磁链：$N_2\\Phi_2 = MI_1$，于是 $\\mathcal{E}_2 = -M\\frac{dI_1}{dt}$。$N_2$ 匝、半径 $r$ 的小线圈放在 $N_1$ 匝、长 $l$ 的长螺线管内，螺线管的磁场 $B = \\mu_0\\frac{N_1}{l}I_1$ 在小线圈范围内均匀，所以
$$M = \\frac{N_2\\Phi_2}{I_1} = \\frac{\\mu_0 N_1 N_2\\,\\pi r^{2}}{l}。$$
反过来互感也相同：小线圈中的电流在螺线管中感应出 $M\\frac{dI_2}{dt}$。

> **注意。** 磁通量只穿过**小**线圈的面积；螺线管自身的半径不出现在结果中。`,
  ),
  generate(rng) {
    const c = rng.cycle(solenoidPairCases);
    const [l, r] = [c.l / 100, c.r / 100];
    const M = fq(((MU * c.N1 * c.N2 * Math.PI * r * r) / l) * 1e6);
    const big = 4;
    return quantityProblem({
      prompt: t(
        `A long solenoid of radius $${big}\\ \\mathrm{cm}$ and length $${c.l}\\ \\mathrm{cm}$ has $${c.N1}$ turns. A small coil of $${c.N2}$ turns and radius $${c.r}\\ \\mathrm{cm}$ sits at its middle, on the same axis. Find their mutual inductance, in microhenries. Take $${muText}$.`,
        `半径 $${big}\\ \\mathrm{cm}$、长 $${c.l}\\ \\mathrm{cm}$ 的长螺线管有 $${c.N1}$ 匝。一个 $${c.N2}$ 匝、半径 $${c.r}\\ \\mathrm{cm}$ 的小线圈同轴放在它的中部。求它们的互感（以微亨为单位）。取 $${muZh}$。`,
      ),
      answer: M,
      unit: "µH",
      mistakes: [
        {
          value: fq(((MU * c.N1 * c.N2 * Math.PI * (big / 100) ** 2) / l) * 1e6),
          why: t(
            "The solenoid's field passes through the small coil's area, not the solenoid's.",
            "螺线管的磁场穿过的是小线圈的面积，不是螺线管的面积。",
          ),
        },
        {
          value: fq(((MU * c.N1 * Math.PI * r * r) / l) * 1e6),
          why: t("The flux links all $N_2$ turns of the small coil: multiply by $N_2$.", "磁通量穿过小线圈的全部 $N_2$ 匝：要乘以 $N_2$。"),
        },
      ],
      solution: withCheck(
        t(
          `$M = \\frac{\\mu_0 N_1 N_2\\,\\pi r^{2}}{l} = \\frac{4\\pi \\times 10^{-7} \\times ${c.N1} \\times ${c.N2} \\times \\pi \\times ${show(fq(r))}^{2}}{${show(fq(l))}} \\approx ${qty(M, "µH")}$.`,
          `$M = \\frac{\\mu_0 N_1 N_2\\,\\pi r^{2}}{l} = \\frac{4\\pi \\times 10^{-7} \\times ${c.N1} \\times ${c.N2} \\times \\pi \\times ${show(fq(r))}^{2}}{${show(fq(l))}} \\approx ${qty(M, "µH")}$。`,
        ),
        t(
          `A current of $1\\ \\mathrm{A}$ in the solenoid makes $B = \\mu_0\\frac{N_1}{l} \\approx ${show(fq(((MU * c.N1) / l) * 1000))}\\ \\mathrm{mT}$; through $${c.N2}$ turns of area $\\pi r^2$ that links $${show(M)}\\ \\mu\\mathrm{Wb}$, which is $M$ times $1\\ \\mathrm{A}$. ✓`,
          `螺线管中 $1\\ \\mathrm{A}$ 的电流产生 $B = \\mu_0\\frac{N_1}{l} \\approx ${show(fq(((MU * c.N1) / l) * 1000))}\\ \\mathrm{mT}$；穿过 $${c.N2}$ 匝、面积 $\\pi r^2$ 的磁链为 $${show(M)}\\ \\mu\\mathrm{Wb}$，正是 $M$ 乘 $1\\ \\mathrm{A}$。✓`,
        ),
      ),
    });
  },
};

const rampGraphCases: readonly { readonly pts: readonly Point[]; readonly t: number; readonly M: number }[] = [
  {
    pts: [
      [0, 0],
      [2, 6],
      [5, 6],
      [8, 0],
    ],
    t: 6.5,
    M: 4,
  },
  {
    pts: [
      [0, 0],
      [1, 4],
      [4, 10],
      [6, 10],
    ],
    t: 3,
    M: 3,
  },
  {
    pts: [
      [0, 2],
      [3, 8],
      [5, 8],
      [9, 0],
    ],
    t: 7,
    M: 2,
  },
  {
    pts: [
      [0, 10],
      [4, 2],
      [8, 2],
    ],
    t: 2,
    M: 5,
  },
  {
    pts: [
      [0, 0],
      [3, 3],
      [4, 9],
      [8, 9],
    ],
    t: 3.75,
    M: 2,
  },
  {
    pts: [
      [0, 6],
      [2, 6],
      [6, 12],
      [8, 12],
    ],
    t: 4,
    M: 4,
  },
  {
    pts: [
      [0, 0],
      [5, 10],
      [7, 10],
      [9, 0],
    ],
    t: 8.5,
    M: 2,
  },
  {
    pts: [
      [0, 8],
      [2, 8],
      [4, 0],
      [8, 0],
    ],
    t: 2.5,
    M: 6,
  },
  {
    pts: [
      [0, 0],
      [4, 8],
      [6, 2],
      [8, 2],
    ],
    t: 5,
    M: 3,
  },
  {
    pts: [
      [0, 1],
      [3, 10],
      [6, 10],
      [7, 4],
    ],
    t: 6.5,
    M: 2,
  },
  {
    pts: [
      [0, 0],
      [1, 0],
      [3, 8],
      [8, 8],
    ],
    t: 2.5,
    M: 5,
  },
  {
    pts: [
      [0, 12],
      [6, 0],
      [9, 0],
    ],
    t: 4,
    M: 1.5,
  },
];

/** segmentAt returns the slope and the value at x of the piecewise-linear graph through pts. */
const segmentAt = (pts: readonly Point[], x: number) => {
  for (let i = 0; i + 1 < pts.length; i++) {
    const [p, q] = [pts[i] as Point, pts[i + 1] as Point];
    if (x >= p[0] && x <= q[0]) {
      const slope = (q[1] - p[1]) / (q[0] - p[0]);
      return { slope, value: p[1] + slope * (x - p[0]), from: p, to: q };
    }
  }
  throw new Error(`x = ${x} is off the graph`);
};

const rampGraph: KnowledgePointDef = {
  id: "emf-from-a-current-graph",
  title: t("The induced emf from a graph of current", "由电流图像求互感电动势"),
  explanation: t(
    `In a second coil linked to the first by mutual inductance $M$, the induced emf is
$$|\\mathcal{E}_2| = M\\left|\\frac{dI_1}{dt}\\right|,$$
the mutual inductance times the **slope** of the graph of $I_1$ against $t$. On a straight piece of the graph the emf is constant; where the current is steady, however large, the emf is zero; and where the slope changes sign, so does the emf.

> **Watch out.** Read the slope of the piece of the graph at that time, not the current there and not the current divided by the time since zero.`,
    `与第一个线圈之间互感为 $M$ 的第二个线圈中，感应电动势为
$$|\\mathcal{E}_2| = M\\left|\\frac{dI_1}{dt}\\right|，$$
即互感乘以 $I_1$–$t$ 图像的**斜率**。在图像的直线段上电动势不变；电流不变时，无论多大，电动势都为零；斜率变号时，电动势也变号。

> **注意。** 要读该时刻所在线段的斜率，而不是该时刻的电流，也不是电流除以从零开始的时间。`,
  ),
  generate(rng) {
    const c = rng.cycle(rampGraphCases);
    const s = segmentAt(c.pts, c.t);
    const emf = fq(c.M * Math.abs(s.slope));
    return {
      ...quantityProblem({
        prompt: t(
          `Two coils have a mutual inductance of $${c.M}\\ \\mathrm{mH}$. The graph shows the current $I_1$ in the first coil against time. Find the size of the emf induced in the second coil at $t = ${c.t}\\ \\mathrm{ms}$.`,
          `两个线圈之间的互感为 $${c.M}\\ \\mathrm{mH}$。图像表示第一个线圈中的电流 $I_1$ 随时间的变化。求 $t = ${c.t}\\ \\mathrm{ms}$ 时第二个线圈中感应电动势的大小。`,
        ),
        answer: emf,
        unit: "V",
        mistakes: [
          {
            value: fq(c.M * s.value),
            why: t(
              "The emf depends on how fast the current changes, not on the current itself.",
              "电动势取决于电流变化的快慢，而不是电流本身。",
            ),
          },
          {
            value: fq((c.M * s.value) / c.t),
            why: t(
              "That divides the current by the time since zero; use the slope of the piece of graph at that time.",
              "这是用电流除以从零开始的时间；要用该时刻所在线段的斜率。",
            ),
          },
        ],
        solution: withCheck(
          t(
            `At $t = ${c.t}\\ \\mathrm{ms}$ the graph runs from $(${s.from[0]}\\ \\mathrm{ms}, ${s.from[1]}\\ \\mathrm{A})$ to $(${s.to[0]}\\ \\mathrm{ms}, ${s.to[1]}\\ \\mathrm{A})$, so $\\frac{dI_1}{dt} = \\frac{${s.to[1]} - ${s.from[1]}}{${s.to[0]} - ${s.from[0]}} = ${show(fq(s.slope))}\\ \\mathrm{A/ms}$.\n\n$|\\mathcal{E}_2| = M\\left|\\frac{dI_1}{dt}\\right| = ${c.M} \\times 10^{-3}\\ \\mathrm{H} \\times ${show(fq(Math.abs(s.slope)))} \\times 10^{3}\\ \\mathrm{A/s} = ${qty(emf, "V")}$.`,
            `$t = ${c.t}\\ \\mathrm{ms}$ 时图像从 $(${s.from[0]}\\ \\mathrm{ms}, ${s.from[1]}\\ \\mathrm{A})$ 到 $(${s.to[0]}\\ \\mathrm{ms}, ${s.to[1]}\\ \\mathrm{A})$，所以 $\\frac{dI_1}{dt} = \\frac{${s.to[1]} - ${s.from[1]}}{${s.to[0]} - ${s.from[0]}} = ${show(fq(s.slope))}\\ \\mathrm{A/ms}$。\n\n$|\\mathcal{E}_2| = M\\left|\\frac{dI_1}{dt}\\right| = ${c.M} \\times 10^{-3}\\ \\mathrm{H} \\times ${show(fq(Math.abs(s.slope)))} \\times 10^{3}\\ \\mathrm{A/s} = ${qty(emf, "V")}$。`,
          ),
          t(
            `Units: $\\mathrm{mH} \\times \\mathrm{A/ms} = \\mathrm{H} \\times \\mathrm{A/s} = \\mathrm{V}$, so $${c.M} \\times ${show(fq(Math.abs(s.slope)))} = ${show(emf)}$ volts directly. ✓`,
            `单位：$\\mathrm{mH} \\times \\mathrm{A/ms} = \\mathrm{H} \\times \\mathrm{A/s} = \\mathrm{V}$，所以 $${c.M} \\times ${show(fq(Math.abs(s.slope)))} = ${show(emf)}$ 就是伏特数。✓`,
          ),
        ),
      }),
      figure: fig(
        plot({ xMax: 10, xStep: 1, yMin: 0, yMax: 12, yStep: 2, xName: "t/ms", yName: "I₁/A" }, [lineMark(c.pts)]),
        `A graph of the current I₁ against time, through the points ${c.pts.map((p) => `(${p[0]} ms, ${p[1]} A)`).join(", ")}.`,
        `电流 I₁ 随时间变化的图像，经过各点 ${c.pts.map((p) => `(${p[0]} ms, ${p[1]} A)`).join("、")}。`,
      ),
    };
  },
};

const measuredCases: readonly { readonly rate: number; readonly emf: number; readonly N2: number; readonly I: number }[] = [
  { rate: 50, emf: 20, N2: 100, I: 3 },
  { rate: 200, emf: 60, N2: 50, I: 5 },
  { rate: 10, emf: 4, N2: 200, I: 2 },
  { rate: 100, emf: 150, N2: 400, I: 4 },
  { rate: 25, emf: 5, N2: 20, I: 8 },
  { rate: 400, emf: 80, N2: 250, I: 1.5 },
  { rate: 80, emf: 12, N2: 60, I: 6 },
  { rate: 5, emf: 3, N2: 300, I: 10 },
  { rate: 150, emf: 45, N2: 90, I: 2.5 },
  { rate: 20, emf: 16, N2: 500, I: 12 },
  { rate: 300, emf: 30, N2: 30, I: 7 },
  { rate: 60, emf: 9, N2: 150, I: 0.5 },
];

const measuredM: KnowledgePointDef = {
  id: "mutual-inductance-from-a-measurement",
  title: t("Mutual inductance from a measurement", "由测量求互感"),
  explanation: t(
    `$M$ is found by experiment: change $I_1$ at a known rate and measure the emf in coil 2,
$$M = \\frac{|\\mathcal{E}_2|}{dI_1/dt}.$$
Once $M$ is known it also gives the flux: a steady current $I_1$ links $N_2\\Phi_2 = MI_1$ with coil 2, so the flux through **each turn** is
$$\\Phi_2 = \\frac{MI_1}{N_2}.$$

> **Watch out.** $MI_1$ is the flux linkage of all $N_2$ turns together; divide by $N_2$ for one turn.`,
    `互感 $M$ 可以由实验测出：让 $I_1$ 以已知的变化率变化，测量线圈 2 中的电动势，
$$M = \\frac{|\\mathcal{E}_2|}{dI_1/dt}。$$
知道 $M$ 后还可求磁通量：恒定电流 $I_1$ 在线圈 2 中产生的磁链为 $N_2\\Phi_2 = MI_1$，所以穿过**每一匝**的磁通量为
$$\\Phi_2 = \\frac{MI_1}{N_2}。$$

> **注意。** $MI_1$ 是全部 $N_2$ 匝的磁链；求一匝的磁通量要除以 $N_2$。`,
  ),
  generate(rng) {
    const c = rng.cycle(measuredCases);
    const M = (c.emf * 1e-3) / c.rate;
    const phi = fq(((M * c.I) / c.N2) * 1e6);
    return quantityProblem({
      prompt: t(
        `When the current in coil 1 rises steadily at $${c.rate}\\ \\mathrm{A/s}$, an emf of $${c.emf}\\ \\mathrm{mV}$ is measured across coil 2, which has $${c.N2}$ turns. What is the magnetic flux through each turn of coil 2 when a steady $${c.I}\\ \\mathrm{A}$ flows in coil 1, in microwebers?`,
        `线圈 1 中的电流以 $${c.rate}\\ \\mathrm{A/s}$ 的速率均匀增大时，测得 $${c.N2}$ 匝的线圈 2 两端电动势为 $${c.emf}\\ \\mathrm{mV}$。线圈 1 中通有 $${c.I}\\ \\mathrm{A}$ 的恒定电流时，穿过线圈 2 每一匝的磁通量是多少（以微韦为单位）？`,
      ),
      answer: phi,
      unit: "µWb",
      mistakes: [
        {
          value: fq(M * c.I * 1e6),
          why: t(
            "$MI_1$ is the flux linkage of all the turns together; divide by $N_2$ for one turn.",
            "$MI_1$ 是全部匝数的磁链；求一匝要除以 $N_2$。",
          ),
        },
        {
          value: fq(((M * c.rate) / c.N2) * 1e6),
          why: t(
            "That uses the rate at which the current rose, not the steady current $I_1$.",
            "这是用电流的变化率，而不是恒定电流 $I_1$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$M = \\frac{|\\mathcal{E}_2|}{dI_1/dt} = \\frac{${sci(c.emf, -3)}\\ \\mathrm{V}}{${c.rate}\\ \\mathrm{A/s}} = ${show(fq(M * 1e6))}\\ \\mu\\mathrm{H}$.\n\n$\\Phi_2 = \\frac{MI_1}{N_2} = \\frac{${show(fq(M * 1e6))}\\ \\mu\\mathrm{H} \\times ${c.I}\\ \\mathrm{A}}{${c.N2}} \\approx ${qty(phi, "µWb")}$.`,
          `$M = \\frac{|\\mathcal{E}_2|}{dI_1/dt} = \\frac{${sci(c.emf, -3)}\\ \\mathrm{V}}{${c.rate}\\ \\mathrm{A/s}} = ${show(fq(M * 1e6))}\\ \\mu\\mathrm{H}$。\n\n$\\Phi_2 = \\frac{MI_1}{N_2} = \\frac{${show(fq(M * 1e6))}\\ \\mu\\mathrm{H} \\times ${c.I}\\ \\mathrm{A}}{${c.N2}} \\approx ${qty(phi, "µWb")}$。`,
        ),
        t(
          `Faraday's law per turn: while the current rose, each turn's flux changed at $\\frac{|\\mathcal{E}_2|}{N_2} = ${show(fq((c.emf * 1e3) / c.N2))}\\ \\mu\\mathrm{Wb/s}$, that is $${show(fq((c.emf * 1e3) / (c.N2 * c.rate)))}\\ \\mu\\mathrm{Wb}$ per ampere; times $${c.I}\\ \\mathrm{A}$ it gives the same. ✓`,
          `按每一匝用法拉第定律：电流增大时，每匝磁通量的变化率为 $\\frac{|\\mathcal{E}_2|}{N_2} = ${show(fq((c.emf * 1e3) / c.N2))}\\ \\mu\\mathrm{Wb/s}$，即每安培 $${show(fq((c.emf * 1e3) / (c.N2 * c.rate)))}\\ \\mu\\mathrm{Wb}$；乘以 $${c.I}\\ \\mathrm{A}$ 得到同样结果。✓`,
        ),
      ),
    });
  },
};

/** mutualInductanceOfCoils is the topic of computing and measuring mutual inductance and using it with graphs of current. */
export const mutualInductanceOfCoils: TopicDef = {
  id: "mutual-inductance-of-coils",
  title: t("Mutual Inductance of Coils", "线圈的互感"),
  summary: t(
    "Compute the mutual inductance of a coil inside a solenoid, find induced emfs from a graph of current, and get flux from a measured mutual inductance.",
    "计算长螺线管内线圈的互感，由电流图像求感应电动势，并由测得的互感求磁通量。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["inductance-and-rl-circuits"],
  encompasses: [],
  intro: t(
    `Two coils share flux, and one number, the mutual inductance $M$, says how much: $N_2\\Phi_2 = MI_1$ and $\\mathcal{E}_2 = -M\\frac{dI_1}{dt}$. It depends only on the coils' shapes and positions, and it is the same in both directions.`,
    `两个线圈共享磁通量，一个数即互感 $M$ 说明共享多少：$N_2\\Phi_2 = MI_1$，$\\mathcal{E}_2 = -M\\frac{dI_1}{dt}$。它只取决于线圈的形状和相对位置，两个方向的互感相同。`,
  ),
  knowledgePoints: [solenoidPair, rampGraph, measuredM],
};

// A rod on rails, with calculus

const coastCases: readonly {
  readonly m: number;
  readonly R: number;
  readonly B: number;
  readonly L: number;
  readonly v0: number;
  readonly t: number;
}[] = [
  { m: 20, R: 0.5, B: 0.5, L: 0.2, v0: 4, t: 0.5 },
  { m: 50, R: 2, B: 1, L: 0.5, v0: 6, t: 0.2 },
  { m: 10, R: 1, B: 0.4, L: 0.25, v0: 3, t: 0.8 },
  { m: 40, R: 0.8, B: 0.8, L: 0.2, v0: 5, t: 1 },
  { m: 100, R: 4, B: 1, L: 0.4, v0: 2, t: 1.5 },
  { m: 25, R: 0.5, B: 0.5, L: 0.1, v0: 8, t: 2 },
  { m: 60, R: 1.5, B: 0.6, L: 0.5, v0: 3, t: 0.6 },
  { m: 15, R: 0.3, B: 0.3, L: 0.2, v0: 10, t: 0.75 },
  { m: 80, R: 2, B: 0.5, L: 0.8, v0: 4, t: 0.5 },
  { m: 30, R: 1.2, B: 0.6, L: 0.25, v0: 2.5, t: 1.2 },
  { m: 200, R: 0.5, B: 1, L: 0.5, v0: 1.5, t: 0.3 },
  { m: 12, R: 0.6, B: 0.2, L: 0.3, v0: 5, t: 0.2 },
];

const coastTau = (c: (typeof coastCases)[number]) => ((c.m / 1000) * c.R) / (c.B * c.B * c.L * c.L);

const coastSpeed: KnowledgePointDef = {
  id: "speed-of-a-coasting-rod",
  title: t("The speed of a rod coasting on rails", "导轨上滑行的导体棒的速度"),
  explanation: t(
    `A rod of mass $m$ and length $L$ slides without friction on rails joined by a resistor $R$, in a field $B$ perpendicular to the rails. At speed $v$ the emf is $BLv$, the current $\\frac{BLv}{R}$, and the magnetic force $\\frac{B^{2}L^{2}v}{R}$ opposes the motion:
$$m\\frac{dv}{dt} = -\\frac{B^{2}L^{2}}{R}v \\quad\\Longrightarrow\\quad v = v_0e^{-t/\\tau}, \\qquad \\tau = \\frac{mR}{B^{2}L^{2}}.$$
The rod slows quickly at first and more gently later, because the drag is proportional to the speed.

> **Watch out.** The drag falls as the rod slows, so the speed does not fall linearly. And the force has $B^{2}L^{2}$: $B$ and $L$ appear once in the emf and again in the force.`,
    `质量为 $m$、长为 $L$ 的导体棒在接有电阻 $R$ 的光滑导轨上滑行，磁场 $B$ 垂直于导轨平面。速度为 $v$ 时电动势为 $BLv$，电流为 $\\frac{BLv}{R}$，磁场力 $\\frac{B^{2}L^{2}v}{R}$ 阻碍运动：
$$m\\frac{dv}{dt} = -\\frac{B^{2}L^{2}}{R}v \\quad\\Longrightarrow\\quad v = v_0e^{-t/\\tau}，\\qquad \\tau = \\frac{mR}{B^{2}L^{2}}。$$
阻力与速度成正比，所以导体棒开始减速快，后来减速慢。

> **注意。** 阻力随速度减小，所以速度不是线性减小的。力中含 $B^{2}L^{2}$：$B$ 和 $L$ 在电动势中出现一次，在力中又出现一次。`,
  ),
  generate(rng) {
    const c = rng.cycle(coastCases);
    const tau = coastTau(c);
    const v = fq(c.v0 * Math.exp(-c.t / tau));
    const tau1 = ((c.m / 1000) * c.R) / (c.B * c.L);
    const linear = c.v0 * (1 - c.t / tau);
    return quantityProblem({
      prompt: t(
        `A metal rod of mass $${c.m}\\ \\mathrm{g}$ rests across two smooth horizontal rails $${c.L}\\ \\mathrm{m}$ apart, joined at one end by a $${c.R}\\ \\Omega$ resistor; the rod and rails have negligible resistance. A uniform vertical field of $${c.B}\\ \\mathrm{T}$ fills the region. The rod is given a speed of $${c.v0}\\ \\mathrm{m/s}$ along the rails and then left to coast. Find its speed $${c.t}\\ \\mathrm{s}$ later.`,
        `质量 $${c.m}\\ \\mathrm{g}$ 的金属棒横放在两根相距 $${c.L}\\ \\mathrm{m}$ 的光滑水平导轨上，导轨一端接 $${c.R}\\ \\Omega$ 的电阻，棒和导轨的电阻不计。该区域有 $${c.B}\\ \\mathrm{T}$ 的竖直匀强磁场。给棒一个沿导轨 $${c.v0}\\ \\mathrm{m/s}$ 的速度后让它自由滑行。求 $${c.t}\\ \\mathrm{s}$ 后它的速度。`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        linear > 0
          ? {
              value: fq(linear),
              why: t(
                "That keeps the starting deceleration; the drag falls with the speed, so $v = v_0e^{-t/\\tau}$.",
                "这是保持初始减速度不变；阻力随速度减小，所以 $v = v_0e^{-t/\\tau}$。",
              ),
            }
          : {
              value: fq(c.v0 * Math.exp((-2 * c.t) / tau)),
              why: t(
                "The time constant is $\\frac{mR}{B^2L^2}$; $v = v_0e^{-t/\\tau}$, not $e^{-2t/\\tau}$.",
                "时间常数为 $\\frac{mR}{B^2L^2}$；$v = v_0e^{-t/\\tau}$，不是 $e^{-2t/\\tau}$。",
              ),
            },
        {
          value: fq(c.v0 * Math.exp(-c.t / tau1)),
          why: t(
            "The drag is $\\frac{B^2L^2v}{R}$: $B$ and $L$ each appear squared in $\\tau$.",
            "阻力为 $\\frac{B^2L^2v}{R}$：$\\tau$ 中 $B$ 和 $L$ 都是平方。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$\\tau = \\frac{mR}{B^{2}L^{2}} = \\frac{${show(fq(c.m / 1000))} \\times ${c.R}}{${c.B}^{2} \\times ${c.L}^{2}} = ${show(fq(tau))}\\ \\mathrm{s}$.\n\n$v = v_0e^{-t/\\tau} = ${c.v0} \\times e^{-${show(fq(c.t / tau))}} \\approx ${qty(v, "m/s")}$.`,
          `$\\tau = \\frac{mR}{B^{2}L^{2}} = \\frac{${show(fq(c.m / 1000))} \\times ${c.R}}{${c.B}^{2} \\times ${c.L}^{2}} = ${show(fq(tau))}\\ \\mathrm{s}$。\n\n$v = v_0e^{-t/\\tau} = ${c.v0} \\times e^{-${show(fq(c.t / tau))}} \\approx ${qty(v, "m/s")}$。`,
        ),
        t(
          `At the start the drag is $\\frac{B^{2}L^{2}v_0}{R} = ${show(fq((c.B * c.B * c.L * c.L * c.v0) / c.R))}\\ \\mathrm{N}$, a deceleration of $\\frac{v_0}{\\tau} = ${show(fq(c.v0 / tau))}\\ \\mathrm{m/s^2}$, which is the slope of $v_0e^{-t/\\tau}$ at $t = 0$. ✓`,
          `开始时阻力为 $\\frac{B^{2}L^{2}v_0}{R} = ${show(fq((c.B * c.B * c.L * c.L * c.v0) / c.R))}\\ \\mathrm{N}$，减速度为 $\\frac{v_0}{\\tau} = ${show(fq(c.v0 / tau))}\\ \\mathrm{m/s^2}$，正是 $v_0e^{-t/\\tau}$ 在 $t = 0$ 时的斜率。✓`,
        ),
      ),
    });
  },
};

const coastDistance: KnowledgePointDef = {
  id: "distance-of-a-coasting-rod",
  title: t("How far a coasting rod slides", "滑行的导体棒滑过的距离"),
  explanation: t(
    `Although the speed $v_0e^{-t/\\tau}$ never quite reaches zero, the distance converges:
$$x = \\int_0^{\\infty} v_0e^{-t/\\tau}\\,dt = v_0\\tau = \\frac{mv_0R}{B^{2}L^{2}}.$$
The same follows from momentum: the impulse of the drag is $\\int\\frac{B^{2}L^{2}v}{R}dt = \\frac{B^{2}L^{2}}{R}x$, and it must equal $mv_0$.

> **Watch out.** The deceleration is not constant, so $x = \\frac{v_0^2}{2a_0}$ with the starting deceleration $a_0 = \\frac{v_0}{\\tau}$ gives only half the distance.`,
    `虽然速度 $v_0e^{-t/\\tau}$ 永远不会恰好为零，滑过的距离却是有限的：
$$x = \\int_0^{\\infty} v_0e^{-t/\\tau}\\,dt = v_0\\tau = \\frac{mv_0R}{B^{2}L^{2}}。$$
用动量也能得到：阻力的冲量为 $\\int\\frac{B^{2}L^{2}v}{R}dt = \\frac{B^{2}L^{2}}{R}x$，它必须等于 $mv_0$。

> **注意。** 减速度不是常量，所以用初始减速度 $a_0 = \\frac{v_0}{\\tau}$ 代入 $x = \\frac{v_0^2}{2a_0}$ 只得到一半距离。`,
  ),
  generate(rng) {
    const c = rng.cycle(coastCases);
    const tau = coastTau(c);
    const x = fq(c.v0 * tau);
    return quantityProblem({
      prompt: t(
        `A metal rod of mass $${c.m}\\ \\mathrm{g}$ rests across two smooth horizontal rails $${c.L}\\ \\mathrm{m}$ apart, joined at one end by a $${c.R}\\ \\Omega$ resistor; the rod and rails have negligible resistance. A uniform vertical field of $${c.B}\\ \\mathrm{T}$ fills the region. The rod is given a speed of $${c.v0}\\ \\mathrm{m/s}$ along the rails and left to coast. How far does it slide before coming (very nearly) to rest?`,
        `质量 $${c.m}\\ \\mathrm{g}$ 的金属棒横放在两根相距 $${c.L}\\ \\mathrm{m}$ 的光滑水平导轨上，导轨一端接 $${c.R}\\ \\Omega$ 的电阻，棒和导轨的电阻不计。该区域有 $${c.B}\\ \\mathrm{T}$ 的竖直匀强磁场。给棒一个沿导轨 $${c.v0}\\ \\mathrm{m/s}$ 的速度后让它自由滑行。它（几乎）停下之前滑过多远？`,
      ),
      answer: x,
      unit: "m",
      mistakes: [
        {
          value: fq((c.v0 * tau) / 2),
          why: t(
            "That assumes the starting deceleration lasts; the drag falls with the speed, and the rod slides twice as far.",
            "这是假定初始减速度不变；阻力随速度减小，棒滑过的距离是它的两倍。",
          ),
        },
        {
          value: fq(c.v0 * tau * (1 - Math.exp(-1))),
          why: t(
            "That is the distance in the first time constant only; integrate to $t \\to \\infty$.",
            "这只是第一个时间常数内的距离；要积分到 $t \\to \\infty$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$\\tau = \\frac{mR}{B^{2}L^{2}} = ${show(fq(tau))}\\ \\mathrm{s}$, so $x = v_0\\tau = ${c.v0} \\times ${show(fq(tau))} = ${qty(x, "m")}$.`,
          `$\\tau = \\frac{mR}{B^{2}L^{2}} = ${show(fq(tau))}\\ \\mathrm{s}$，所以 $x = v_0\\tau = ${c.v0} \\times ${show(fq(tau))} = ${qty(x, "m")}$。`,
        ),
        t(
          `Momentum: $\\frac{B^{2}L^{2}}{R}x = \\frac{${c.B}^{2} \\times ${c.L}^{2}}{${c.R}} \\times ${show(x)} \\approx ${show(fq((c.B * c.B * c.L * c.L * c.v0 * tau) / c.R))}\\ \\mathrm{N \\cdot s}$, equal to $mv_0 = ${show(fq((c.m / 1000) * c.v0))}\\ \\mathrm{kg \\cdot m/s}$. ✓`,
          `动量：$\\frac{B^{2}L^{2}}{R}x = \\frac{${c.B}^{2} \\times ${c.L}^{2}}{${c.R}} \\times ${show(x)} \\approx ${show(fq((c.B * c.B * c.L * c.L * c.v0 * tau) / c.R))}\\ \\mathrm{N \\cdot s}$，等于 $mv_0 = ${show(fq((c.m / 1000) * c.v0))}\\ \\mathrm{kg \\cdot m/s}$。✓`,
        ),
      ),
    });
  },
};

const fallCases: readonly { readonly m: number; readonly R: number; readonly B: number; readonly L: number; readonly t: number }[] = [
  { m: 10, R: 0.4, B: 0.5, L: 0.2, t: 0.3 },
  { m: 20, R: 1, B: 1, L: 0.2, t: 0.4 },
  { m: 5, R: 0.5, B: 0.5, L: 0.1, t: 0.5 },
  { m: 50, R: 0.2, B: 1, L: 0.5, t: 0.02 },
  { m: 8, R: 1.5, B: 0.6, L: 0.3, t: 0.25 },
  { m: 30, R: 0.5, B: 0.8, L: 0.4, t: 0.1 },
  { m: 15, R: 2, B: 0.5, L: 0.5, t: 0.2 },
  { m: 25, R: 0.8, B: 1, L: 0.25, t: 0.4 },
  { m: 4, R: 0.25, B: 0.2, L: 0.2, t: 0.3 },
  { m: 40, R: 1, B: 0.5, L: 0.8, t: 0.1 },
  { m: 12, R: 3, B: 1, L: 0.3, t: 0.5 },
  { m: 60, R: 0.3, B: 0.6, L: 0.5, t: 0.15 },
];

const fallSpeed: KnowledgePointDef = {
  id: "speed-of-a-falling-rod",
  title: t("The speed of a rod falling on vertical rails", "沿竖直导轨下落的导体棒的速度"),
  explanation: t(
    `A rod of mass $m$ falls from rest down smooth vertical rails joined by $R$, in a horizontal field $B$. Gravity pulls with $mg$ and the magnetic drag $\\frac{B^{2}L^{2}v}{R}$ grows with speed:
$$m\\frac{dv}{dt} = mg - \\frac{B^{2}L^{2}}{R}v \\quad\\Longrightarrow\\quad v = v_T\\left(1 - e^{-t/\\tau}\\right),$$
with the terminal speed $v_T = \\frac{mgR}{B^{2}L^{2}}$ and the time constant $\\tau = \\frac{mR}{B^{2}L^{2}} = \\frac{v_T}{g}$.

> **Watch out.** Free fall, $v = gt$, holds only at the very start; the rod never exceeds $v_T$.`,
    `质量为 $m$ 的导体棒从静止开始沿接有电阻 $R$ 的光滑竖直导轨下落，处在水平磁场 $B$ 中。重力为 $mg$，磁场阻力 $\\frac{B^{2}L^{2}v}{R}$ 随速度增大：
$$m\\frac{dv}{dt} = mg - \\frac{B^{2}L^{2}}{R}v \\quad\\Longrightarrow\\quad v = v_T\\left(1 - e^{-t/\\tau}\\right)，$$
其中收尾速度 $v_T = \\frac{mgR}{B^{2}L^{2}}$，时间常数 $\\tau = \\frac{mR}{B^{2}L^{2}} = \\frac{v_T}{g}$。

> **注意。** 自由落体 $v = gt$ 只在刚开始时成立；导体棒的速度永远不会超过 $v_T$。`,
  ),
  generate(rng) {
    const c = rng.cycle(fallCases);
    const vT = ((c.m / 1000) * G * c.R) / (c.B * c.B * c.L * c.L);
    const tau = vT / G;
    const v = fq(vT * (1 - Math.exp(-c.t / tau)));
    return quantityProblem({
      prompt: t(
        `A metal rod of mass $${c.m}\\ \\mathrm{g}$ and length $${c.L}\\ \\mathrm{m}$ is released from rest on two smooth vertical rails joined at the top by a $${c.R}\\ \\Omega$ resistor; the rod and rails have negligible resistance. A uniform horizontal field of $${c.B}\\ \\mathrm{T}$ is perpendicular to the plane of the rails. Find the rod's speed $${c.t}\\ \\mathrm{s}$ after release. Take $g = 9.8\\ \\mathrm{m/s^2}$.`,
        `质量 $${c.m}\\ \\mathrm{g}$、长 $${c.L}\\ \\mathrm{m}$ 的金属棒从静止释放，沿两根光滑竖直导轨下落，导轨顶端接 $${c.R}\\ \\Omega$ 的电阻，棒和导轨的电阻不计。$${c.B}\\ \\mathrm{T}$ 的水平匀强磁场垂直于导轨平面。求释放后 $${c.t}\\ \\mathrm{s}$ 时棒的速度。取 $g = 9.8\\ \\mathrm{m/s^2}$。`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        {
          value: fq(G * c.t),
          why: t(
            "That is free fall; the magnetic drag grows with the speed and holds the rod back.",
            "这是自由落体；磁场阻力随速度增大，使棒减速。",
          ),
        },
        {
          value: fq(vT),
          why: t(
            "That is the terminal speed, which the rod only approaches: $v = v_T(1 - e^{-t/\\tau})$.",
            "这是收尾速度，棒只是趋近它：$v = v_T(1 - e^{-t/\\tau})$。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `$v_T = \\frac{mgR}{B^{2}L^{2}} = \\frac{${show(fq(c.m / 1000))} \\times 9.8 \\times ${c.R}}{${c.B}^{2} \\times ${c.L}^{2}} = ${show(fq(vT))}\\ \\mathrm{m/s}$ and $\\tau = \\frac{v_T}{g} = ${show(fq(tau))}\\ \\mathrm{s}$.\n\n$v = v_T(1 - e^{-t/\\tau}) = ${show(fq(vT))} \\times (1 - e^{-${show(fq(c.t / tau))}}) \\approx ${qty(v, "m/s")}$.`,
          `$v_T = \\frac{mgR}{B^{2}L^{2}} = \\frac{${show(fq(c.m / 1000))} \\times 9.8 \\times ${c.R}}{${c.B}^{2} \\times ${c.L}^{2}} = ${show(fq(vT))}\\ \\mathrm{m/s}$，$\\tau = \\frac{v_T}{g} = ${show(fq(tau))}\\ \\mathrm{s}$。\n\n$v = v_T(1 - e^{-t/\\tau}) = ${show(fq(vT))} \\times (1 - e^{-${show(fq(c.t / tau))}}) \\approx ${qty(v, "m/s")}$。`,
        ),
        t(
          `The answer is below both the free-fall speed $gt = ${show(fq(G * c.t))}\\ \\mathrm{m/s}$ and the terminal speed $${show(fq(vT))}\\ \\mathrm{m/s}$, as it must be. ✓`,
          `结果既小于自由落体速度 $gt = ${show(fq(G * c.t))}\\ \\mathrm{m/s}$，也小于收尾速度 $${show(fq(vT))}\\ \\mathrm{m/s}$，理应如此。✓`,
        ),
      ),
    });
  },
};

/** rodOnRailsWithCalculus is the topic of the exponential motion of a rod on rails: coasting, its distance and falling. */
export const rodOnRailsWithCalculus: TopicDef = {
  id: "rod-on-rails-with-calculus",
  title: t("A Rod on Rails, with Calculus", "导轨上的导体棒（微积分）"),
  summary: t(
    "Solve Newton's second law with the magnetic drag $\\frac{B^2L^2v}{R}$ to find the speed of a coasting or falling rod and how far it slides.",
    "用含磁场阻力 $\\frac{B^2L^2v}{R}$ 的牛顿第二定律，求滑行或下落的导体棒的速度及其滑过的距离。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["rods-on-rails", "faradays-law-with-calculus"],
  encompasses: [],
  intro: t(
    `The magnetic force on a rod on rails is proportional to its speed, so Newton's second law becomes a differential equation, $m\\frac{dv}{dt} = F - \\frac{B^2L^2}{R}v$. Its solutions are exponentials with the time constant $\\tau = \\frac{mR}{B^2L^2}$.`,
    `导轨上导体棒受的磁场力与速度成正比，所以牛顿第二定律变为微分方程 $m\\frac{dv}{dt} = F - \\frac{B^2L^2}{R}v$。它的解是时间常数为 $\\tau = \\frac{mR}{B^2L^2}$ 的指数函数。`,
  ),
  knowledgePoints: [coastSpeed, coastDistance, fallSpeed],
};

// Inductors just after switching

const rlNetCases: readonly {
  readonly kind: "a" | "b";
  readonly E: number;
  readonly R1: number;
  readonly R2: number;
  readonly L: number;
}[] = [
  { kind: "a", E: 12, R1: 2, R2: 4, L: 50 },
  { kind: "b", E: 9, R1: 3, R2: 6, L: 20 },
  { kind: "a", E: 24, R1: 6, R2: 3, L: 100 },
  { kind: "b", E: 12, R1: 4, R2: 2, L: 40 },
  { kind: "a", E: 9, R1: 1, R2: 2, L: 10 },
  { kind: "b", E: 20, R1: 10, R2: 5, L: 200 },
  { kind: "a", E: 15, R1: 5, R2: 10, L: 30 },
  { kind: "b", E: 6, R1: 2, R2: 3, L: 15 },
  { kind: "a", E: 30, R1: 5, R2: 20, L: 80 },
  { kind: "b", E: 18, R1: 6, R2: 12, L: 60 },
  { kind: "a", E: 6, R1: 3, R2: 1, L: 25 },
  { kind: "b", E: 24, R1: 8, R2: 4, L: 120 },
];
type RlNet = (typeof rlNetCases)[number];

/** rlNetFigure draws circuit a, R₁ in series with R₂ and L in parallel, or circuit b, R₂ in parallel with R₁ and L in series. */
const rlNetFigure = (c: RlNet) => {
  const common = [
    { kind: "cell", from: [0, 2], to: [0, 0], label: "ℰ" },
    { kind: "switch", from: [0, 0], to: [1, 0], label: "S" },
    { kind: "wire", from: [0, 2], to: [2, 2] },
    { kind: "wire", from: [2, 2], to: [3, 2] },
  ] as const;
  const parts =
    c.kind === "a"
      ? [
          ...common,
          { kind: "resistor", from: [1, 0], to: [2, 0], label: "R₁" } as const,
          { kind: "resistor", from: [2, 0], to: [2, 2], label: "R₂" } as const,
          { kind: "wire", from: [2, 0], to: [3, 0] } as const,
          { kind: "inductor", from: [3, 0], to: [3, 2], label: "L" } as const,
        ]
      : [
          ...common,
          { kind: "wire", from: [1, 0], to: [2, 0] } as const,
          { kind: "resistor", from: [2, 0], to: [2, 2], label: "R₂" } as const,
          { kind: "wire", from: [2, 0], to: [3, 0] } as const,
          { kind: "resistor", from: [3, 0], to: [3, 1], label: "R₁", below: true } as const,
          { kind: "inductor", from: [3, 1], to: [3, 2], label: "L" } as const,
        ];
  return fig(
    drawCircuit(parts as readonly (CircuitPart | Element)[], [
      [2, 0],
      [2, 2],
    ]),
    c.kind === "a"
      ? "A battery with a switch drives R₁ in series with a pair in parallel: R₂ and the inductor L."
      : "A battery with a switch drives two branches in parallel: R₂ alone, and R₁ in series with the inductor L.",
    c.kind === "a"
      ? "电池经开关与 R₁ 串联，再接 R₂ 与电感 L 的并联部分。"
      : "电池经开关接两条并联支路：一条只有 R₂，另一条是 R₁ 与电感 L 串联。",
  );
};

const rlNetPrompt = (c: RlNet, en: string, zh: string) =>
  t(
    `In the circuit shown, $\\mathcal{E} = ${c.E}\\ \\mathrm{V}$ (ideal), $R_1 = ${c.R1}\\ \\Omega$, $R_2 = ${c.R2}\\ \\Omega$, and the inductor has $L = ${c.L}\\ \\mathrm{mH}$ and no resistance. ${en}`,
    `如图电路中，$\\mathcal{E} = ${c.E}\\ \\mathrm{V}$（理想电池），$R_1 = ${c.R1}\\ \\Omega$，$R_2 = ${c.R2}\\ \\Omega$，电感 $L = ${c.L}\\ \\mathrm{mH}$，电阻不计。${zh}`,
  );

const rlJustAfter: KnowledgePointDef = {
  id: "currents-just-after-closing-an-rl-circuit",
  title: t("Currents just after closing a circuit with an inductor", "含电感的电路刚闭合时的电流"),
  explanation: t(
    `The current through an inductor cannot jump, because that would need an infinite emf $L\\frac{dI}{dt}$. So **just after** a switch closes, an inductor that carried no current still carries none: it acts like a break in its branch. Solve the circuit with the inductor removed.
- A resistor in parallel with the inductor takes all the current that would have gone through it.
- A resistor in series with the inductor carries no current.

> **Watch out.** This is the opposite of a capacitor, which acts like a wire at first. At $t = 0$ the inductor's branch is open.`,
    `电感中的电流不能突变，否则需要无穷大的电动势 $L\\frac{dI}{dt}$。所以开关闭合的**瞬间**，原来没有电流的电感中仍然没有电流：它相当于所在支路断开。把电感去掉来求解电路。
- 与电感并联的电阻承担了本应流过电感的电流。
- 与电感串联的电阻中没有电流。

> **注意。** 这与电容器相反，电容器开始时相当于导线。$t = 0$ 时电感所在支路是断开的。`,
  ),
  generate(rng) {
    const c = rng.cycle(rlNetCases);
    const I = fq(c.kind === "a" ? c.E / (c.R1 + c.R2) : c.E / c.R2);
    return {
      ...quantityProblem({
        prompt: rlNetPrompt(
          c,
          "Switch S has been open for a long time. Find the current from the battery just after S is closed.",
          "开关 S 已断开很久。求 S 闭合瞬间通过电池的电流。",
        ),
        answer: I,
        unit: "A",
        mistakes:
          c.kind === "a"
            ? [
                {
                  value: fq(c.E / c.R1),
                  why: t(
                    "That is the current long after, when the inductor short-circuits $R_2$; just after closing it carries nothing.",
                    "这是很久以后的电流，那时电感把 $R_2$ 短路；闭合瞬间电感中没有电流。",
                  ),
                },
                {
                  value: fq(c.E / c.R2),
                  why: t(
                    "$R_1$ is in series with everything: just after closing the current goes through $R_1$ and $R_2$.",
                    "$R_1$ 与其余部分串联：闭合瞬间电流流过 $R_1$ 和 $R_2$。",
                  ),
                },
              ]
            : [
                {
                  value: fq(c.E / c.R1 + c.E / c.R2),
                  why: t(
                    "That is the current long after; just after closing the inductor's branch carries nothing.",
                    "这是很久以后的电流；闭合瞬间电感所在支路没有电流。",
                  ),
                },
                {
                  value: fq(c.E / (c.R1 + c.R2)),
                  why: t(
                    "$R_1$ and $R_2$ are in different branches, not in series; the branch with $L$ is open at first.",
                    "$R_1$ 与 $R_2$ 在不同支路中，不是串联；电感所在支路开始时是断开的。",
                  ),
                },
              ],
        solution: withCheck(
          c.kind === "a"
            ? t(
                `With the inductor as a break, the current flows through $R_1$ and $R_2$ in series: $I = \\frac{${c.E}}{${c.R1} + ${c.R2}} = ${qty(I, "A")}$.`,
                `把电感看作断路，电流流过串联的 $R_1$ 和 $R_2$：$I = \\frac{${c.E}}{${c.R1} + ${c.R2}} = ${qty(I, "A")}$。`,
              )
            : t(
                `With the inductor as a break, only $R_2$ carries current: $I = \\frac{\\mathcal{E}}{R_2} = \\frac{${c.E}}{${c.R2}} = ${qty(I, "A")}$.`,
                `把电感看作断路，只有 $R_2$ 中有电流：$I = \\frac{\\mathcal{E}}{R_2} = \\frac{${c.E}}{${c.R2}} = ${qty(I, "A")}$。`,
              ),
          t(
            `Long after, the inductor acts as a wire and the battery's current rises to $${show(fq(c.kind === "a" ? c.E / c.R1 : c.E / c.R1 + c.E / c.R2))}\\ \\mathrm{A}$; it starts lower, as it must while the inductor holds its current back. ✓`,
            `很久以后电感相当于导线，电池中电流增大到 $${show(fq(c.kind === "a" ? c.E / c.R1 : c.E / c.R1 + c.E / c.R2))}\\ \\mathrm{A}$；开始时电感阻碍电流增大，电流更小，理应如此。✓`,
          ),
        ),
      }),
      figure: rlNetFigure(c),
    };
  },
};

const rlLongAfter: KnowledgePointDef = {
  id: "current-in-an-inductor-long-after-closing",
  title: t("The current in an inductor long after closing", "闭合很久后电感中的电流"),
  explanation: t(
    `**Long after** a switch closes, the currents are steady, $\\frac{dI}{dt} = 0$, and an ideal inductor has no voltage across it: it acts like a plain wire. Replace it by a wire and solve the circuit.
- A resistor in parallel with the inductor is short-circuited and carries nothing.
- A resistor in series with the inductor sets the inductor's current.

The energy then stored in the inductor is $\\frac{1}{2}LI^{2}$.

> **Watch out.** A wire across a resistor takes all the current: $R_2$, in parallel with an ideal inductor, ends up with none.`,
    `开关闭合**很久以后**，电流稳定，$\\frac{dI}{dt} = 0$，理想电感两端没有电压：它相当于一根导线。把它换成导线来求解电路。
- 与电感并联的电阻被短路，没有电流。
- 与电感串联的电阻决定电感中的电流。

此时电感中储存的能量为 $\\frac{1}{2}LI^{2}$。

> **注意。** 与电阻并联的导线会分走全部电流：与理想电感并联的 $R_2$ 最终没有电流。`,
  ),
  generate(rng) {
    const c = rng.cycle(rlNetCases);
    const I = fq(c.E / c.R1);
    const U = fq(0.5 * c.L * (c.E / c.R1) ** 2);
    return {
      ...quantityProblem({
        prompt: rlNetPrompt(
          c,
          "Switch S is closed and left for a long time. Find the current through the inductor then.",
          "闭合开关 S 并保持很长时间。求此时通过电感的电流。",
        ),
        answer: I,
        unit: "A",
        mistakes:
          c.kind === "a"
            ? [
                {
                  value: fq(c.E / (c.R1 + c.R2)),
                  why: t(
                    "That is the current just after closing; long after, the inductor short-circuits $R_2$.",
                    "这是闭合瞬间的电流；很久以后电感把 $R_2$ 短路。",
                  ),
                },
                {
                  value: fq((c.E * c.R2) / (c.R1 * (c.R1 + c.R2))),
                  why: t(
                    "$R_2$ does not share the current: the inductor, a wire by now, takes all of it.",
                    "$R_2$ 并不分流：此时相当于导线的电感分走了全部电流。",
                  ),
                },
              ]
            : [
                {
                  value: fq(c.E / c.R1 + c.E / c.R2),
                  why: t(
                    "That is the battery's whole current; the inductor's branch carries only the part through $R_1$.",
                    "这是通过电池的总电流；电感所在支路只有流过 $R_1$ 的那部分。",
                  ),
                },
                {
                  value: fq(c.E / (c.R1 + c.R2)),
                  why: t(
                    "$R_1$ and $R_2$ are in parallel branches, each with the full emf across it.",
                    "$R_1$ 与 $R_2$ 在并联支路中，两端都是全部电动势。",
                  ),
                },
              ],
        solution: withCheck(
          c.kind === "a"
            ? t(
                `With the inductor as a wire, $R_2$ is short-circuited, and the current through $R_1$ all goes through the inductor: $I_L = \\frac{\\mathcal{E}}{R_1} = \\frac{${c.E}}{${c.R1}} = ${qty(I, "A")}$.`,
                `把电感换成导线，$R_2$ 被短路，流过 $R_1$ 的电流全部通过电感：$I_L = \\frac{\\mathcal{E}}{R_1} = \\frac{${c.E}}{${c.R1}} = ${qty(I, "A")}$。`,
              )
            : t(
                `With the inductor as a wire, its branch is $R_1$ alone across the battery: $I_L = \\frac{\\mathcal{E}}{R_1} = \\frac{${c.E}}{${c.R1}} = ${qty(I, "A")}$.`,
                `把电感换成导线，它所在支路只有 $R_1$ 接在电池两端：$I_L = \\frac{\\mathcal{E}}{R_1} = \\frac{${c.E}}{${c.R1}} = ${qty(I, "A")}$。`,
              ),
          t(
            `The inductor then stores $\\frac{1}{2}LI^{2} = \\frac{1}{2} \\times ${c.L}\\ \\mathrm{mH} \\times (${show(I)}\\ \\mathrm{A})^{2} = ${show(U)}\\ \\mathrm{mJ}$, and the voltage across it, $L\\frac{dI}{dt}$, is zero, so ${c.kind === "a" ? "$R_2$ has no voltage and no current" : "$R_1$ has the full emf"}, as assumed. ✓`,
            `此时电感储能 $\\frac{1}{2}LI^{2} = \\frac{1}{2} \\times ${c.L}\\ \\mathrm{mH} \\times (${show(I)}\\ \\mathrm{A})^{2} = ${show(U)}\\ \\mathrm{mJ}$，其两端电压 $L\\frac{dI}{dt}$ 为零，所以${c.kind === "a" ? " $R_2$ 两端没有电压，也没有电流" : " $R_1$ 两端是全部电动势"}，与假设一致。✓`,
          ),
        ),
      }),
      figure: rlNetFigure(c),
    };
  },
};

const rlOpen: KnowledgePointDef = {
  id: "emf-of-an-inductor-when-the-switch-opens",
  title: t("The inductor's emf when the switch opens", "开关断开时电感的电动势"),
  explanation: t(
    `When the switch opens after a long time, the inductor's current $I_0$ cannot stop at once. It keeps flowing, now round whatever loop is left that contains the inductor. If the resistance of that loop is $R_{\\text{loop}}$, just after opening
$$|\\mathcal{E}_L| = I_0R_{\\text{loop}},$$
and then the current decays as $I_0e^{-t/\\tau}$ with $\\tau = \\frac{L}{R_{\\text{loop}}}$. When $R_{\\text{loop}}$ is large, this emf can be much bigger than the battery's: that is the spark at a switch.

> **Watch out.** The battery is no longer in the loop. The inductor's emf is set by its current and the resistance it must now drive that current through.`,
    `开关闭合很久后再断开，电感中的电流 $I_0$ 不能立即消失。它继续流动，此时流经剩下的含电感的回路。设该回路的电阻为 $R_{\\text{回路}}$，断开瞬间
$$|\\mathcal{E}_L| = I_0R_{\\text{回路}}，$$
随后电流按 $I_0e^{-t/\\tau}$ 衰减，$\\tau = \\frac{L}{R_{\\text{回路}}}$。$R_{\\text{回路}}$ 很大时，这个电动势可以远大于电池的电动势：这就是开关处的火花。

> **注意。** 电池已不在回路中。电感的电动势由它的电流以及它此时必须驱动电流通过的电阻决定。`,
  ),
  generate(rng) {
    const c = rng.cycle(rlNetCases);
    const I0 = c.E / c.R1;
    const loop = c.kind === "a" ? c.R2 : c.R1 + c.R2;
    const emf = fq(I0 * loop);
    return {
      ...quantityProblem({
        prompt: rlNetPrompt(
          c,
          "Switch S has been closed for a long time and is then opened. Find the size of the emf across the inductor just after S opens.",
          "开关 S 闭合很久后断开。求 S 断开瞬间电感两端电动势的大小。",
        ),
        answer: emf,
        unit: "V",
        mistakes:
          c.kind === "a"
            ? [
                {
                  value: fq(c.E),
                  why: t(
                    "The battery is out of the loop; the inductor drives its current $\\frac{\\mathcal{E}}{R_1}$ through $R_2$.",
                    "电池已不在回路中；电感驱动电流 $\\frac{\\mathcal{E}}{R_1}$ 流过 $R_2$。",
                  ),
                },
                {
                  value: fq((c.E * c.R2) / (c.R1 + c.R2)),
                  why: t(
                    "Just after opening, the inductor's current is still its old value $\\frac{\\mathcal{E}}{R_1}$, and all of it goes through $R_2$.",
                    "断开瞬间电感中的电流仍是原来的 $\\frac{\\mathcal{E}}{R_1}$，全部流过 $R_2$。",
                  ),
                },
              ]
            : [
                {
                  value: fq(c.E),
                  why: t(
                    "The battery is out of the loop; the inductor drives its current through $R_1$ and $R_2$ in series.",
                    "电池已不在回路中；电感驱动电流流过串联的 $R_1$ 和 $R_2$。",
                  ),
                },
                {
                  value: fq(I0 * c.R2),
                  why: t(
                    "The loop left contains $R_1$ as well as $R_2$: $R_{\\text{loop}} = R_1 + R_2$.",
                    "剩下的回路中除 $R_2$ 外还有 $R_1$：$R_{\\text{回路}} = R_1 + R_2$。",
                  ),
                },
              ],
        solution: withCheck(
          c.kind === "a"
            ? t(
                `Before opening, $I_0 = \\frac{\\mathcal{E}}{R_1} = ${show(fq(I0))}\\ \\mathrm{A}$ flows through the inductor. With S open, the loop left is the inductor and $R_2$, so $|\\mathcal{E}_L| = I_0R_2 = ${show(fq(I0))} \\times ${c.R2} = ${qty(emf, "V")}$.`,
                `断开前电感中电流为 $I_0 = \\frac{\\mathcal{E}}{R_1} = ${show(fq(I0))}\\ \\mathrm{A}$。S 断开后，剩下的回路由电感和 $R_2$ 组成，所以 $|\\mathcal{E}_L| = I_0R_2 = ${show(fq(I0))} \\times ${c.R2} = ${qty(emf, "V")}$。`,
              )
            : t(
                `Before opening, $I_0 = \\frac{\\mathcal{E}}{R_1} = ${show(fq(I0))}\\ \\mathrm{A}$ flows through the inductor. With S open, the loop left is the inductor, $R_1$ and $R_2$ in series, so $|\\mathcal{E}_L| = I_0(R_1 + R_2) = ${show(fq(I0))} \\times ${c.R1 + c.R2} = ${qty(emf, "V")}$.`,
                `断开前电感中电流为 $I_0 = \\frac{\\mathcal{E}}{R_1} = ${show(fq(I0))}\\ \\mathrm{A}$。S 断开后，剩下的回路由电感、$R_1$ 和 $R_2$ 串联组成，所以 $|\\mathcal{E}_L| = I_0(R_1 + R_2) = ${show(fq(I0))} \\times ${c.R1 + c.R2} = ${qty(emf, "V")}$。`,
              ),
          t(
            `The current then decays with $\\tau = \\frac{L}{R_{\\text{loop}}} = \\frac{${c.L}\\ \\mathrm{mH}}{${loop}\\ \\Omega} = ${show(fq(c.L / loop))}\\ \\mathrm{ms}$, and the heat in the loop is the stored $\\frac{1}{2}LI_0^2 = ${show(fq(0.5 * c.L * I0 * I0))}\\ \\mathrm{mJ}$. The emf is $\\frac{R_{\\text{loop}}}{R_1} = ${show(fq(loop / c.R1))}$ times the battery's. ✓`,
            `随后电流以 $\\tau = \\frac{L}{R_{\\text{回路}}} = \\frac{${c.L}\\ \\mathrm{mH}}{${loop}\\ \\Omega} = ${show(fq(c.L / loop))}\\ \\mathrm{ms}$ 衰减，回路中的热量等于储存的 $\\frac{1}{2}LI_0^2 = ${show(fq(0.5 * c.L * I0 * I0))}\\ \\mathrm{mJ}$。电动势是电池电动势的 $\\frac{R_{\\text{回路}}}{R_1} = ${show(fq(loop / c.R1))}$ 倍。✓`,
          ),
        ),
      }),
      figure: rlNetFigure(c),
    };
  },
};

/** inductorsJustAfterSwitching is the topic of circuits with inductors just after closing, long after, and just after opening a switch. */
export const inductorsJustAfterSwitching: TopicDef = {
  id: "inductors-just-after-switching",
  title: t("Inductors Just After Switching", "开关切换时的电感"),
  summary: t(
    "Treat an inductor as a break just after closing and a wire long after, and find the emf it makes when the switch opens.",
    "刚闭合时把电感看作断路，很久以后看作导线，并求开关断开时它产生的电动势。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["inductance-and-rl-circuits", "combinations-of-resistors"],
  encompasses: [],
  intro: t(
    `An inductor's current cannot jump. That gives three easy moments in a circuit: just after closing, when an inductor with no current acts like a break; long after, when it acts like a wire; and just after opening, when it drives its old current through whatever loop is left.`,
    `电感中的电流不能突变。由此电路中有三个容易分析的时刻：刚闭合时，没有电流的电感相当于断路；很久以后，它相当于导线；刚断开时，它驱动原来的电流流过剩下的回路。`,
  ),
  knowledgePoints: [rlJustAfter, rlLongAfter, rlOpen],
};
