import type { Figure, KnowledgePointDef, Problem, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { Q } from "@ga/subject-math";
import { graph, qty, quantityProblem, show, toQ } from "@ga/subject-physics";
import type { Case, Category, Situation } from "./sound.ts";
import { classify, fromBank, withCheck } from "./sound.ts";

/** fig pairs an SVG with its alt text in both languages. */
const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });
/** num reads a floating-point result as an exact Q to eight significant figures, so that tiny and huge values survive. */
const num = (x: number): Q => toQ(String(Number(x.toPrecision(8))));
const sh = (x: number, digits = 3): string => show(num(x), digits);
const qv = (x: number, unit: string, digits = 3): string => qty(num(x), unit, digits);
const rad = (deg: number): number => (deg * Math.PI) / 180;
const g = 9.8;
const takeG = t("Take $g = 9.8\\ \\mathrm{m/s^2}$.", "取 $g = 9.8\\ \\mathrm{m/s^2}$。");
/** tex writes the same formula in both languages. */
const tex = (s: string): Text => t(`$${s}$`, `$${s}$`);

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

/** apart tells whether two values differ by more than a thousandth, so that a mistake never equals the answer. */
const apart = (a: number, b: number): boolean => Math.abs(a - b) > 1e-3 * Math.max(Math.abs(a), Math.abs(b), 1e-12);

/** quantityKP makes a knowledge point that works the case the seed selects into a quantity problem. */
const quantityKP = <C>(
  id: string,
  title: Text,
  explanation: Text,
  cases: readonly C[],
  build: (c: C) => Worked,
  figures?: readonly Figure[],
): KnowledgePointDef => ({
  id,
  title,
  explanation,
  ...(figures && { figures }),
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

/** withT appends a sentence in both languages to a prompt. */
const withT = (a: Text, b: Text): Text => t(`${a.en} ${b.en}`, `${a["zh-CN"]}${b["zh-CN"]}`);

/** sit builds a bank item whose answer and wrong options are formulas. */
const sit = (q: Text, a: string, wrong: readonly [string, string, string][], reasonEn: string, reasonZh: string): Situation => ({
  q,
  a: tex(a),
  wrong: wrong.map(([f, en, zh]) => ({ text: tex(f), why: t(en, zh) })),
  reason: t(reasonEn, reasonZh),
});

/** sample lists points of a function from 0 to xMax for a graph. */
const sample = (f: (x: number) => number, xMax: number, n = 400): [number, number][] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const x = (xMax * i) / n;
    return [x, f(x)];
  });

const r2 = (x: number) => Math.round(x * 100) / 100;
const svgText = (x: number, y: number, s: string, anchor = "middle") =>
  `<text x="${r2(x)}" y="${r2(y)}" stroke="none" fill="currentColor" text-anchor="${anchor}">${s}</text>`;
const arrowHead = (x: number, y: number, dx: number, dy: number, size = 7) => {
  const l = Math.hypot(dx, dy);
  const ux = dx / l;
  const uy = dy / l;
  const bx = x - ux * size;
  const by = y - uy * size;
  return `<polygon points="${r2(x)},${r2(y)} ${r2(bx - uy * size * 0.45)},${r2(by + ux * size * 0.45)} ${r2(bx + uy * size * 0.45)},${r2(by - ux * size * 0.45)}" fill="currentColor" stroke="none"/>`;
};
const svgOpen = (w: number, h: number) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" font-size="13" text-anchor="middle">`;

// The Hamiltonian

const momentumCases: readonly (
  | { kind: "polar"; m: number; r: number; w: number }
  | { kind: "pendulum"; m: number; l: number; w: number }
  | { kind: "rolling"; m: number; v: number }
)[] = [
  { kind: "polar", m: 2, r: 0.5, w: 4 },
  { kind: "pendulum", m: 0.5, l: 1.2, w: 2 },
  { kind: "rolling", m: 3, v: 2 },
  { kind: "polar", m: 0.4, r: 1.5, w: 3 },
  { kind: "pendulum", m: 2, l: 0.8, w: 1.5 },
  { kind: "rolling", m: 0.8, v: 5 },
  { kind: "polar", m: 5, r: 0.2, w: 10 },
  { kind: "pendulum", m: 0.2, l: 2, w: 0.6 },
  { kind: "rolling", m: 12, v: 1.5 },
  { kind: "polar", m: 1, r: 3, w: 0.5 },
  { kind: "pendulum", m: 1.5, l: 0.5, w: 4 },
  { kind: "rolling", m: 2.5, v: 3.2 },
];

const momentumKP = quantityKP(
  "momentum-conjugate-to-a-coordinate",
  t("The momentum conjugate to a coordinate", "与坐标共轭的动量"),
  t(
    `For each generalized coordinate $q$ the Lagrangian defines a **conjugate momentum**

$$p = \\frac{\\partial L}{\\partial \\dot q}.$$

For a Cartesian coordinate it is the ordinary momentum $m\\dot x$. For an angle it is an angular momentum: with $L = \\tfrac12m(\\dot r^2 + r^2\\dot\\varphi^2) - U(r)$,

$$p_\\varphi = mr^2\\dot\\varphi.$$

For a cylinder rolling without slipping, $T = \\tfrac34m\\dot x^2$ includes the rotation, so $p_x = \\tfrac32m\\dot x$, more than $m\\dot x$.

> **Watch out.** Differentiate the whole of $T$ with respect to $\\dot q$: the factor $\\tfrac12$ cancels against the 2 from the square, and every term containing $\\dot q$ counts.`,
    `对每个广义坐标 $q$，拉格朗日量定义一个**共轭动量**

$$p = \\frac{\\partial L}{\\partial \\dot q}。$$

对笛卡儿坐标，它就是普通动量 $m\\dot x$。对角度，它是角动量：若 $L = \\tfrac12m(\\dot r^2 + r^2\\dot\\varphi^2) - U(r)$，则

$$p_\\varphi = mr^2\\dot\\varphi。$$

对纯滚动的圆柱，$T = \\tfrac34m\\dot x^2$ 包含转动，所以 $p_x = \\tfrac32m\\dot x$，比 $m\\dot x$ 大。

> **注意。** 要对整个 $T$ 关于 $\\dot q$ 求导：因子 $\\tfrac12$ 与平方求导得到的 2 相消，凡含 $\\dot q$ 的项都要算上。`,
  ),
  momentumCases,
  (c) => {
    if (c.kind === "polar") {
      const p = c.m * c.r * c.r * c.w;
      return {
        prompt: t(
          `A particle of mass $${c.m}\\ \\mathrm{kg}$ moves in a plane with $L = \\tfrac12m(\\dot r^2 + r^2\\dot\\varphi^2) - U(r)$. At $r = ${c.r}\\ \\mathrm{m}$ its angle changes at $\\dot\\varphi = ${c.w}\\ \\mathrm{rad/s}$. Find the momentum $p_\\varphi$ conjugate to $\\varphi$.`,
          `质量为 $${c.m}\\ \\mathrm{kg}$ 的质点在平面内运动，$L = \\tfrac12m(\\dot r^2 + r^2\\dot\\varphi^2) - U(r)$。在 $r = ${c.r}\\ \\mathrm{m}$ 处，它的角度以 $\\dot\\varphi = ${c.w}\\ \\mathrm{rad/s}$ 变化。求与 $\\varphi$ 共轭的动量 $p_\\varphi$。`,
        ),
        answer: p,
        unit: "kg·m^2/s",
        mistakes: [
          miss(c.m * c.r * c.w, "p_φ = mr²φ̇: the r is squared.", "p_φ = mr²φ̇：r 要平方。"),
          miss(
            0.5 * c.m * c.r * c.r * c.w,
            "Differentiating ½mr²φ̇² brings down a 2 that cancels the ½.",
            "对 ½mr²φ̇² 求导得到的 2 与 ½ 相消。",
          ),
        ],
        reason: t(
          `Only the term $\\tfrac12mr^2\\dot\\varphi^2$ contains $\\dot\\varphi$, so $p_\\varphi = \\dfrac{\\partial L}{\\partial\\dot\\varphi} = mr^2\\dot\\varphi = ${c.m} \\times ${c.r}^2 \\times ${c.w} = ${qv(p, "kg·m^2/s")}$.`,
          `只有 $\\tfrac12mr^2\\dot\\varphi^2$ 含 $\\dot\\varphi$，所以 $p_\\varphi = \\dfrac{\\partial L}{\\partial\\dot\\varphi} = mr^2\\dot\\varphi = ${c.m} \\times ${c.r}^2 \\times ${c.w} = ${qv(p, "kg·m^2/s")}$。`,
        ),
        check: t(
          `This is the angular momentum $mrv_\\perp$ with $v_\\perp = r\\dot\\varphi = ${qv(c.r * c.w, "m/s")}$: $${c.m} \\times ${c.r} \\times ${sh(c.r * c.w)} = ${sh(p)}$. ✓`,
          `这正是角动量 $mrv_\\perp$，其中 $v_\\perp = r\\dot\\varphi = ${qv(c.r * c.w, "m/s")}$：$${c.m} \\times ${c.r} \\times ${sh(c.r * c.w)} = ${sh(p)}$。✓`,
        ),
      };
    }
    if (c.kind === "pendulum") {
      const p = c.m * c.l * c.l * c.w;
      return {
        prompt: t(
          `A simple pendulum of mass $${c.m}\\ \\mathrm{kg}$ and length $${c.l}\\ \\mathrm{m}$ has $L = \\tfrac12ml^2\\dot\\theta^2 + mgl\\cos\\theta$. At some moment $\\dot\\theta = ${c.w}\\ \\mathrm{rad/s}$. Find the momentum $p_\\theta$ conjugate to $\\theta$.`,
          `质量为 $${c.m}\\ \\mathrm{kg}$、摆长为 $${c.l}\\ \\mathrm{m}$ 的单摆，$L = \\tfrac12ml^2\\dot\\theta^2 + mgl\\cos\\theta$。某时刻 $\\dot\\theta = ${c.w}\\ \\mathrm{rad/s}$。求与 $\\theta$ 共轭的动量 $p_\\theta$。`,
        ),
        answer: p,
        unit: "kg·m^2/s",
        mistakes: [
          miss(c.m * c.l * c.w, "p_θ = ml²θ̇: the length is squared.", "p_θ = ml²θ̇：摆长要平方。"),
          miss(
            0.5 * c.m * c.l * c.l * c.w,
            "Differentiating ½ml²θ̇² brings down a 2 that cancels the ½.",
            "对 ½ml²θ̇² 求导得到的 2 与 ½ 相消。",
          ),
        ],
        reason: t(
          `The potential term does not contain $\\dot\\theta$, so $p_\\theta = \\dfrac{\\partial L}{\\partial\\dot\\theta} = ml^2\\dot\\theta = ${c.m} \\times ${c.l}^2 \\times ${c.w} = ${qv(p, "kg·m^2/s")}$.`,
          `势能项不含 $\\dot\\theta$，所以 $p_\\theta = \\dfrac{\\partial L}{\\partial\\dot\\theta} = ml^2\\dot\\theta = ${c.m} \\times ${c.l}^2 \\times ${c.w} = ${qv(p, "kg·m^2/s")}$。`,
        ),
        check: t(
          `It is the angular momentum of the bob about the pivot, $l \\times mv$ with $v = l\\dot\\theta = ${qv(c.l * c.w, "m/s")}$: $${c.l} \\times ${c.m} \\times ${sh(c.l * c.w)} = ${sh(p)}$. ✓`,
          `它是摆球对悬点的角动量 $l \\times mv$，其中 $v = l\\dot\\theta = ${qv(c.l * c.w, "m/s")}$：$${c.l} \\times ${c.m} \\times ${sh(c.l * c.w)} = ${sh(p)}$。✓`,
        ),
      };
    }
    const p = 1.5 * c.m * c.v;
    return {
      prompt: t(
        `A uniform cylinder of mass $${c.m}\\ \\mathrm{kg}$ rolls without slipping down a slope, with $L = \\tfrac34m\\dot x^2 + mgx\\sin\\alpha$, where $x$ is the distance along the slope. At some moment $\\dot x = ${c.v}\\ \\mathrm{m/s}$. Find the momentum $p_x$ conjugate to $x$.`,
        `质量为 $${c.m}\\ \\mathrm{kg}$ 的均匀圆柱沿斜面纯滚动下滚，$L = \\tfrac34m\\dot x^2 + mgx\\sin\\alpha$，$x$ 为沿斜面的距离。某时刻 $\\dot x = ${c.v}\\ \\mathrm{m/s}$。求与 $x$ 共轭的动量 $p_x$。`,
      ),
      answer: p,
      unit: "kg·m/s",
      mistakes: [
        miss(c.m * c.v, "That leaves out the rotation; p_x = ∂L/∂ẋ = 3mẋ/2.", "这漏掉了转动；p_x = ∂L/∂ẋ = 3mẋ/2。"),
        miss(0.75 * c.m * c.v, "Differentiating ¾mẋ² gives 3mẋ/2, not 3mẋ/4.", "对 ¾mẋ² 求导得 3mẋ/2，不是 3mẋ/4。"),
      ],
      reason: t(
        `$p_x = \\dfrac{\\partial L}{\\partial\\dot x} = \\tfrac32m\\dot x = 1.5 \\times ${c.m} \\times ${c.v} = ${qv(p, "kg·m/s")}$.`,
        `$p_x = \\dfrac{\\partial L}{\\partial\\dot x} = \\tfrac32m\\dot x = 1.5 \\times ${c.m} \\times ${c.v} = ${qv(p, "kg·m/s")}$。`,
      ),
      check: t(
        `It exceeds the linear momentum $m\\dot x = ${qv(c.m * c.v, "kg·m/s")}$ by half, the share of the rotation, $\\tfrac14m\\dot x^2$ out of $\\tfrac34m\\dot x^2$ would give. ✓`,
        `它比线动量 $m\\dot x = ${qv(c.m * c.v, "kg·m/s")}$ 大一半，正是转动动能 $\\tfrac14m\\dot x^2$ 在 $\\tfrac34m\\dot x^2$ 中所占的份额带来的。✓`,
      ),
    };
  },
);

const hamQ = (L: string): Text =>
  t(`Which is the Hamiltonian $H(q, p)$ of the system with $L = ${L}$?`, `拉格朗日量为 $L = ${L}$ 的系统，其哈密顿量 $H(q, p)$ 是哪个？`);

const hamBank: readonly Situation[] = [
  sit(
    hamQ("\\tfrac12m\\dot x^2"),
    "H = \\dfrac{p^2}{2m}",
    [
      ["H = \\tfrac12mp^2", "H is written in p = mẋ, so ½mẋ² = p²/2m.", "H 用 p = mẋ 表示，所以 ½mẋ² = p²/2m。"],
      ["H = \\dfrac{p^2}{m}", "pẋ − L = p²/m − p²/2m = p²/2m.", "pẋ − L = p²/m − p²/2m = p²/2m。"],
    ],
    "$p = m\\dot x$, so $H = p\\dot x - L = \\dfrac{p^2}{m} - \\dfrac{p^2}{2m} = \\dfrac{p^2}{2m}$.",
    "$p = m\\dot x$，所以 $H = p\\dot x - L = \\dfrac{p^2}{m} - \\dfrac{p^2}{2m} = \\dfrac{p^2}{2m}$。",
  ),
  sit(
    hamQ("\\tfrac12m\\dot x^2 - \\tfrac12kx^2"),
    "H = \\dfrac{p^2}{2m} + \\tfrac12kx^2",
    [
      [
        "H = \\dfrac{p^2}{2m} - \\tfrac12kx^2",
        "H = pẋ − L flips the sign of the potential: H = T + V.",
        "H = pẋ − L 使势能变号：H = T + V。",
      ],
      ["H = \\tfrac12mp^2 + \\tfrac12kx^2", "With p = mẋ the kinetic energy is p²/2m.", "由 p = mẋ，动能为 p²/2m。"],
    ],
    "$p = m\\dot x$ and $H = p\\dot x - L = \\dfrac{p^2}{2m} + \\tfrac12kx^2$, the energy.",
    "$p = m\\dot x$，$H = p\\dot x - L = \\dfrac{p^2}{2m} + \\tfrac12kx^2$，即能量。",
  ),
  sit(
    hamQ("\\tfrac12ml^2\\dot\\theta^2 + mgl\\cos\\theta"),
    "H = \\dfrac{p_\\theta^2}{2ml^2} - mgl\\cos\\theta",
    [
      [
        "H = \\dfrac{p_\\theta^2}{2ml^2} + mgl\\cos\\theta",
        "The potential is −mgl cos θ, and H = T + V.",
        "势能是 −mgl cos θ，H = T + V。",
      ],
      ["H = \\dfrac{p_\\theta^2}{2m} - mgl\\cos\\theta", "p_θ = ml²θ̇, so T = p_θ²/2ml².", "p_θ = ml²θ̇，所以 T = p_θ²/2ml²。"],
    ],
    "$p_\\theta = ml^2\\dot\\theta$, so $T = \\dfrac{p_\\theta^2}{2ml^2}$, and $H = T + V$ with $V = -mgl\\cos\\theta$.",
    "$p_\\theta = ml^2\\dot\\theta$，所以 $T = \\dfrac{p_\\theta^2}{2ml^2}$，$H = T + V$，$V = -mgl\\cos\\theta$。",
  ),
  sit(
    hamQ("\\tfrac12m(\\dot r^2 + r^2\\dot\\varphi^2) - U(r)"),
    "H = \\dfrac{p_r^2}{2m} + \\dfrac{p_\\varphi^2}{2mr^2} + U(r)",
    [
      [
        "H = \\dfrac{p_r^2}{2m} + \\dfrac{p_\\varphi^2}{2m} + U(r)",
        "p_φ = mr²φ̇, so ½mr²φ̇² = p_φ²/2mr².",
        "p_φ = mr²φ̇，所以 ½mr²φ̇² = p_φ²/2mr²。",
      ],
      [
        "H = \\dfrac{p_r^2}{2m} + \\dfrac{p_\\varphi^2}{2mr^2} - U(r)",
        "H = T + V: the potential enters with a plus sign.",
        "H = T + V：势能取正号。",
      ],
    ],
    "$p_r = m\\dot r$ and $p_\\varphi = mr^2\\dot\\varphi$; writing $T$ in them gives $\\dfrac{p_r^2}{2m} + \\dfrac{p_\\varphi^2}{2mr^2}$, and $H = T + U$.",
    "$p_r = m\\dot r$，$p_\\varphi = mr^2\\dot\\varphi$；用它们表示 $T$ 得 $\\dfrac{p_r^2}{2m} + \\dfrac{p_\\varphi^2}{2mr^2}$，$H = T + U$。",
  ),
  sit(
    hamQ("\\tfrac12m\\dot z^2 - mgz"),
    "H = \\dfrac{p^2}{2m} + mgz",
    [
      ["H = \\dfrac{p^2}{2m} - mgz", "H = pż − L = T + V, so the sign of mgz turns positive.", "H = pż − L = T + V，mgz 变为正号。"],
      ["H = \\tfrac12m\\dot z^2 + mgz", "H must be written in the momentum, not the velocity.", "H 必须用动量表示，不能用速度。"],
    ],
    "$p = m\\dot z$, and $H = p\\dot z - L = \\dfrac{p^2}{2m} + mgz$.",
    "$p = m\\dot z$，$H = p\\dot z - L = \\dfrac{p^2}{2m} + mgz$。",
  ),
  sit(
    hamQ("\\tfrac12m(\\dot r^2 + \\omega^2r^2)"),
    "H = \\dfrac{p^2}{2m} - \\tfrac12m\\omega^2r^2",
    [
      [
        "H = \\dfrac{p^2}{2m} + \\tfrac12m\\omega^2r^2",
        "That is the energy. Only ṙ is a velocity here, so H = pṙ − L flips the sign of the ω² term.",
        "这是能量。这里只有 ṙ 是速度，所以 H = pṙ − L 使 ω² 项变号。",
      ],
      [
        "H = \\dfrac{p^2}{2m}",
        "The ω² term does not contain ṙ, so it stays in H, with its sign flipped.",
        "ω² 项不含 ṙ，所以留在 H 中，并且变号。",
      ],
    ],
    "This is a bead on a rod turned at a fixed rate $\\omega$. $p = m\\dot r$, and $H = p\\dot r - L = \\dfrac{p^2}{2m} - \\tfrac12m\\omega^2r^2$, which is not the energy, because the constraint moves.",
    "这是套在以恒定角速度 $\\omega$ 转动的杆上的珠子。$p = m\\dot r$，$H = p\\dot r - L = \\dfrac{p^2}{2m} - \\tfrac12m\\omega^2r^2$；它不是能量，因为约束在运动。",
  ),
  sit(
    hamQ("\\tfrac34m\\dot x^2 + mgx\\sin\\alpha"),
    "H = \\dfrac{p^2}{3m} - mgx\\sin\\alpha",
    [
      ["H = \\dfrac{p^2}{2m} - mgx\\sin\\alpha", "p = 3mẋ/2 here, so ¾mẋ² = p²/3m.", "这里 p = 3mẋ/2，所以 ¾mẋ² = p²/3m。"],
      ["H = \\dfrac{p^2}{3m} + mgx\\sin\\alpha", "With x measured down the slope, V = −mgx sin α.", "x 沿斜面向下量，V = −mgx sin α。"],
    ],
    "$p = \\tfrac32m\\dot x$, so $\\dot x = \\dfrac{2p}{3m}$ and $T = \\tfrac34m\\dot x^2 = \\dfrac{p^2}{3m}$; $H = T + V$ with $V = -mgx\\sin\\alpha$.",
    "$p = \\tfrac32m\\dot x$，所以 $\\dot x = \\dfrac{2p}{3m}$，$T = \\tfrac34m\\dot x^2 = \\dfrac{p^2}{3m}$；$H = T + V$，$V = -mgx\\sin\\alpha$。",
  ),
  sit(
    hamQ("\\tfrac12(m_1 + m_2)\\dot x^2 + (m_1 - m_2)gx"),
    "H = \\dfrac{p^2}{2(m_1 + m_2)} - (m_1 - m_2)gx",
    [
      [
        "H = \\dfrac{p^2}{2(m_1 - m_2)} - (m_1 - m_2)gx",
        "Both masses move, so the inertia is m₁ + m₂.",
        "两个质量都在运动，惯性是 m₁ + m₂。",
      ],
      [
        "H = \\dfrac{p^2}{2(m_1 + m_2)} + (m_1 - m_2)gx",
        "H = T + V flips the sign of the potential term of L.",
        "H = T + V 使 L 中势能项变号。",
      ],
    ],
    "This is an Atwood machine. $p = (m_1 + m_2)\\dot x$, and $H = T + V = \\dfrac{p^2}{2(m_1 + m_2)} - (m_1 - m_2)gx$.",
    "这是阿特伍德机。$p = (m_1 + m_2)\\dot x$，$H = T + V = \\dfrac{p^2}{2(m_1 + m_2)} - (m_1 - m_2)gx$。",
  ),
  sit(
    hamQ("\\tfrac12ml^2(\\dot\\theta^2 + \\sin^2\\theta\\,\\dot\\varphi^2) + mgl\\cos\\theta"),
    "H = \\dfrac{p_\\theta^2}{2ml^2} + \\dfrac{p_\\varphi^2}{2ml^2\\sin^2\\theta} - mgl\\cos\\theta",
    [
      [
        "H = \\dfrac{p_\\theta^2 + p_\\varphi^2}{2ml^2} - mgl\\cos\\theta",
        "p_φ = ml² sin²θ φ̇, so its term carries sin²θ in the denominator.",
        "p_φ = ml² sin²θ φ̇，所以它的项分母带 sin²θ。",
      ],
      [
        "H = \\dfrac{p_\\theta^2}{2ml^2} + \\dfrac{p_\\varphi^2\\sin^2\\theta}{2ml^2} - mgl\\cos\\theta",
        "Solving p_φ = ml² sin²θ φ̇ for φ̇ divides by sin²θ.",
        "由 p_φ = ml² sin²θ φ̇ 解出 φ̇ 要除以 sin²θ。",
      ],
    ],
    "This is a spherical pendulum. $p_\\theta = ml^2\\dot\\theta$ and $p_\\varphi = ml^2\\sin^2\\theta\\,\\dot\\varphi$; writing $T$ in them and adding $V = -mgl\\cos\\theta$ gives $H$.",
    "这是球面摆。$p_\\theta = ml^2\\dot\\theta$，$p_\\varphi = ml^2\\sin^2\\theta\\,\\dot\\varphi$；用它们表示 $T$，再加上 $V = -mgl\\cos\\theta$ 得 $H$。",
  ),
  sit(
    hamQ("\\tfrac12m(\\dot x^2 + \\dot y^2) - \\tfrac12k(x^2 + y^2)"),
    "H = \\dfrac{p_x^2 + p_y^2}{2m} + \\tfrac12k(x^2 + y^2)",
    [
      [
        "H = \\dfrac{p_x^2 + p_y^2}{2m} - \\tfrac12k(x^2 + y^2)",
        "H = T + V: the potential enters with a plus sign.",
        "H = T + V：势能取正号。",
      ],
      [
        "H = \\dfrac{(p_x + p_y)^2}{2m} + \\tfrac12k(x^2 + y^2)",
        "Each momentum is squared on its own: T = (p_x² + p_y²)/2m.",
        "每个动量分别平方：T = (p_x² + p_y²)/2m。",
      ],
    ],
    "$p_x = m\\dot x$ and $p_y = m\\dot y$, so $T = \\dfrac{p_x^2 + p_y^2}{2m}$, and $H = T + V$.",
    "$p_x = m\\dot x$，$p_y = m\\dot y$，所以 $T = \\dfrac{p_x^2 + p_y^2}{2m}$，$H = T + V$。",
  ),
];

const hamKP: KnowledgePointDef = {
  id: "hamiltonian-of-a-system",
  title: t("The Hamiltonian of a system", "系统的哈密顿量"),
  explanation: t(
    `The **Hamiltonian** trades the velocities for the momenta by a **Legendre transform**:

$$H(q, p) = \\sum_i p_i\\dot q_i - L,$$

with every $\\dot q_i$ then written in terms of the $p_i$.

When $T$ is a quadratic form in the velocities and nothing in the system moves by itself, $\\sum p_i\\dot q_i = 2T$, so

$$H = 2T - (T - V) = T + V,$$

the energy, written in coordinates and momenta.

> **Watch out.** $H$ must be a function of $q$ and $p$, never of $\\dot q$. And when a constraint is driven, as with a bead on a rod turned at a fixed rate, $H$ is not the energy: work it out from $p\\dot q - L$.`,
    `**哈密顿量**通过**勒让德变换**把速度换成动量：

$$H(q, p) = \\sum_i p_i\\dot q_i - L，$$

然后把每个 $\\dot q_i$ 都用 $p_i$ 表示。

当 $T$ 是速度的二次型、系统中没有自行运动的部分时，$\\sum p_i\\dot q_i = 2T$，所以

$$H = 2T - (T - V) = T + V，$$

即用坐标和动量写出的能量。

> **注意。** $H$ 必须是 $q$ 和 $p$ 的函数，不能含 $\\dot q$。约束被驱动时（例如套在以恒定角速度转动的杆上的珠子），$H$ 不是能量：要由 $p\\dot q - L$ 算出。`,
  ),
  generate: (rng) =>
    fromBank(rng, hamBank, t("Differentiating H with respect to p gives back the velocity q̇. ✓", "将 H 对 p 求导，应得回速度 q̇。✓")),
};

const hValueCases: readonly (
  | { kind: "osc"; m: number; k: number; x: number; p: number }
  | { kind: "pend"; m: number; l: number; th: number; p: number }
  | { kind: "rod"; m: number; w: number; r: number; p: number }
)[] = [
  { kind: "osc", m: 2, k: 50, x: 0.1, p: 1.2 },
  { kind: "pend", m: 0.5, l: 1, th: 30, p: 0.4 },
  { kind: "rod", m: 0.2, w: 5, r: 0.3, p: 0.1 },
  { kind: "osc", m: 0.5, k: 200, x: 0.05, p: 0.6 },
  { kind: "pend", m: 2, l: 0.5, th: 60, p: 0.9 },
  { kind: "rod", m: 0.1, w: 10, r: 0.2, p: 0.25 },
  { kind: "osc", m: 1, k: 10, x: -0.3, p: -2 },
  { kind: "pend", m: 1, l: 2, th: 10, p: 3 },
  { kind: "rod", m: 0.5, w: 2, r: 1, p: 0.8 },
  { kind: "osc", m: 4, k: 100, x: 0.2, p: 4 },
  { kind: "pend", m: 0.2, l: 1.5, th: 45, p: 0.2 },
  { kind: "rod", m: 0.3, w: 4, r: 0.5, p: 0.9 },
];

const hValueKP = quantityKP(
  "value-of-a-hamiltonian",
  t("The value of a Hamiltonian", "哈密顿量的值"),
  t(
    `To evaluate $H$, write it in coordinates and momenta first, then put in the state $(q, p)$:

- a spring: $H = \\dfrac{p^2}{2m} + \\tfrac12kx^2$;
- a pendulum: $H = \\dfrac{p_\\theta^2}{2ml^2} - mgl\\cos\\theta$, measured from the level of the pivot;
- a bead on a rod turned at a fixed rate $\\omega$: $H = \\dfrac{p^2}{2m} - \\tfrac12m\\omega^2r^2$.

In the first two $H$ is the energy; in the third it is not, but it is still conserved, because $L$ does not depend on time.

> **Watch out.** Read the state as momentum, not velocity: $p^2/2m$ with $p$ in kg·m/s. For the pendulum, $p_\\theta$ is an angular momentum and the inertia is $ml^2$.`,
    `求 $H$ 的值时，先把它用坐标和动量写出，再代入状态 $(q, p)$：

- 弹簧：$H = \\dfrac{p^2}{2m} + \\tfrac12kx^2$；
- 单摆：$H = \\dfrac{p_\\theta^2}{2ml^2} - mgl\\cos\\theta$，以悬点高度为零势能面；
- 套在以恒定角速度 $\\omega$ 转动的杆上的珠子：$H = \\dfrac{p^2}{2m} - \\tfrac12m\\omega^2r^2$。

前两种 $H$ 是能量；第三种不是，但它仍守恒，因为 $L$ 不显含时间。

> **注意。** 状态给的是动量，不是速度：$p^2/2m$ 中 $p$ 的单位是 kg·m/s。单摆的 $p_\\theta$ 是角动量，惯性是 $ml^2$。`,
  ),
  hValueCases,
  (c) => {
    if (c.kind === "osc") {
      const T = (c.p * c.p) / (2 * c.m);
      const V = 0.5 * c.k * c.x * c.x;
      return {
        prompt: t(
          `A mass of $${c.m}\\ \\mathrm{kg}$ on a spring of stiffness $${c.k}\\ \\mathrm{N/m}$ has $H = \\dfrac{p^2}{2m} + \\tfrac12kx^2$. Find $H$ in the state $x = ${c.x}\\ \\mathrm{m}$, $p = ${c.p}\\ \\mathrm{kg{\\cdot}m/s}$.`,
          `劲度系数 $${c.k}\\ \\mathrm{N/m}$ 的弹簧上质量 $${c.m}\\ \\mathrm{kg}$ 的物体，$H = \\dfrac{p^2}{2m} + \\tfrac12kx^2$。求状态 $x = ${c.x}\\ \\mathrm{m}$、$p = ${c.p}\\ \\mathrm{kg{\\cdot}m/s}$ 下的 $H$。`,
        ),
        answer: T + V,
        unit: "J",
        mistakes: [
          miss(T - V, "H = T + V: both terms are positive.", "H = T + V：两项都为正。"),
          miss(0.5 * c.m * c.p * c.p + V, "With p given, the kinetic energy is p²/2m, not ½mp².", "给的是 p，动能是 p²/2m，不是 ½mp²。"),
        ],
        reason: t(
          `$\\dfrac{p^2}{2m} = \\dfrac{(${c.p})^2}{2 \\times ${c.m}} = ${qv(T, "J")}$ and $\\tfrac12kx^2 = \\tfrac12 \\times ${c.k} \\times (${c.x})^2 = ${qv(V, "J")}$, so $H = ${qv(T + V, "J")}$.`,
          `$\\dfrac{p^2}{2m} = \\dfrac{(${c.p})^2}{2 \\times ${c.m}} = ${qv(T, "J")}$，$\\tfrac12kx^2 = \\tfrac12 \\times ${c.k} \\times (${c.x})^2 = ${qv(V, "J")}$，所以 $H = ${qv(T + V, "J")}$。`,
        ),
        check: t(
          `The velocity is $p/m = ${qv(c.p / c.m, "m/s")}$, and $\\tfrac12mv^2 = ${sh(0.5 * c.m * (c.p / c.m) ** 2)}\\ \\mathrm{J}$ agrees with $p^2/2m$. ✓`,
          `速度为 $p/m = ${qv(c.p / c.m, "m/s")}$，$\\tfrac12mv^2 = ${sh(0.5 * c.m * (c.p / c.m) ** 2)}\\ \\mathrm{J}$ 与 $p^2/2m$ 一致。✓`,
        ),
      };
    }
    if (c.kind === "pend") {
      const T = (c.p * c.p) / (2 * c.m * c.l * c.l);
      const V = -c.m * g * c.l * Math.cos(rad(c.th));
      return {
        prompt: withT(
          t(
            `A pendulum of mass $${c.m}\\ \\mathrm{kg}$ and length $${c.l}\\ \\mathrm{m}$ has $H = \\dfrac{p_\\theta^2}{2ml^2} - mgl\\cos\\theta$. Find $H$ when $\\theta = ${c.th}^\\circ$ and $p_\\theta = ${c.p}\\ \\mathrm{kg{\\cdot}m^2/s}$.`,
            `质量 $${c.m}\\ \\mathrm{kg}$、摆长 $${c.l}\\ \\mathrm{m}$ 的单摆，$H = \\dfrac{p_\\theta^2}{2ml^2} - mgl\\cos\\theta$。求 $\\theta = ${c.th}^\\circ$、$p_\\theta = ${c.p}\\ \\mathrm{kg{\\cdot}m^2/s}$ 时的 $H$。`,
          ),
          takeG,
        ),
        answer: T + V,
        unit: "J",
        mistakes: [
          miss(T - V, "The potential, measured from the pivot, is −mgl cos θ, below zero.", "以悬点为零点，势能是 −mgl cos θ，为负。"),
          miss((c.p * c.p) / (2 * c.m) + V, "p_θ is an angular momentum: T = p_θ²/2ml².", "p_θ 是角动量：T = p_θ²/2ml²。"),
        ],
        reason: t(
          `$\\dfrac{p_\\theta^2}{2ml^2} = \\dfrac{${c.p}^2}{2 \\times ${c.m} \\times ${c.l}^2} = ${qv(T, "J")}$ and $-mgl\\cos\\theta = ${qv(V, "J")}$, so $H = ${qv(T + V, "J")}$.`,
          `$\\dfrac{p_\\theta^2}{2ml^2} = \\dfrac{${c.p}^2}{2 \\times ${c.m} \\times ${c.l}^2} = ${qv(T, "J")}$，$-mgl\\cos\\theta = ${qv(V, "J")}$，所以 $H = ${qv(T + V, "J")}$。`,
        ),
        check: t(
          `$H$ is not below the lowest possible energy, $-mgl = ${qv(-c.m * g * c.l, "J")}$, of the bob at rest at the bottom. ✓`,
          `$H$ 不低于摆球静止在最低点时的最低能量 $-mgl = ${qv(-c.m * g * c.l, "J")}$。✓`,
        ),
      };
    }
    const T = (c.p * c.p) / (2 * c.m);
    const V = 0.5 * c.m * c.w * c.w * c.r * c.r;
    return {
      prompt: t(
        `A bead of mass $${c.m}\\ \\mathrm{kg}$ slides without friction on a horizontal rod turned at $\\omega = ${c.w}\\ \\mathrm{rad/s}$, with $H = \\dfrac{p^2}{2m} - \\tfrac12m\\omega^2r^2$. Find $H$ when $r = ${c.r}\\ \\mathrm{m}$ and $p = ${c.p}\\ \\mathrm{kg{\\cdot}m/s}$.`,
        `质量 $${c.m}\\ \\mathrm{kg}$ 的珠子在以 $\\omega = ${c.w}\\ \\mathrm{rad/s}$ 转动的水平杆上无摩擦滑动，$H = \\dfrac{p^2}{2m} - \\tfrac12m\\omega^2r^2$。求 $r = ${c.r}\\ \\mathrm{m}$、$p = ${c.p}\\ \\mathrm{kg{\\cdot}m/s}$ 时的 $H$。`,
      ),
      answer: T - V,
      unit: "J",
      mistakes: [
        miss(
          T + V,
          "That is the kinetic energy of the bead, radial plus sideways; H has a minus sign here.",
          "这是珠子的动能（径向加横向）；这里 H 是减号。",
        ),
        miss(T - V / 2, "The term is ½mω²r²: put in all of it.", "这一项是 ½mω²r²：要完整代入。"),
      ],
      reason: t(
        `$\\dfrac{p^2}{2m} = ${qv(T, "J")}$ and $\\tfrac12m\\omega^2r^2 = \\tfrac12 \\times ${c.m} \\times ${c.w}^2 \\times ${c.r}^2 = ${qv(V, "J")}$, so $H = ${qv(T - V, "J")}$.`,
        `$\\dfrac{p^2}{2m} = ${qv(T, "J")}$，$\\tfrac12m\\omega^2r^2 = \\tfrac12 \\times ${c.m} \\times ${c.w}^2 \\times ${c.r}^2 = ${qv(V, "J")}$，所以 $H = ${qv(T - V, "J")}$。`,
      ),
      check: t(
        `The bead's energy $T + \\tfrac12m\\omega^2r^2 = ${qv(T + V, "J")}$ is larger than $H$; the rod does work on the bead, so only $H$ is conserved. ✓`,
        `珠子的能量 $T + \\tfrac12m\\omega^2r^2 = ${qv(T + V, "J")}$ 比 $H$ 大；杆对珠子做功，所以只有 $H$ 守恒。✓`,
      ),
    };
  },
);

/** legendreTransformAndTheHamiltonian is the topic of conjugate momenta and the Hamiltonian H = Σpq̇ − L. */
export const legendreTransformAndTheHamiltonian: TopicDef = {
  id: "legendre-transform-and-the-hamiltonian",
  title: t("The Legendre Transform and the Hamiltonian", "勒让德变换与哈密顿量"),
  summary: t(
    "Find the momentum conjugate to a coordinate, write the Hamiltonian H = Σpq̇ − L of standard systems, and evaluate it in a given state.",
    "求与坐标共轭的动量，写出标准系统的哈密顿量 H = Σpq̇ − L，并求它在给定状态下的值。",
  ),
  strand: "mechanics",
  prerequisites: ["cyclic-coordinates-and-conserved-momenta"],
  encompasses: [],
  intro: t(
    `Lagrange describes motion with coordinates and velocities. Hamilton swaps the velocities for momenta, and in return each second-order equation of motion splits into two first-order ones.

The swap is the Legendre transform, and what it produces, the Hamiltonian, is usually just the energy written in coordinates and momenta. It is the starting point of statistical and quantum mechanics.

In this lesson we find conjugate momenta and build Hamiltonians.`,
    `拉格朗日用坐标和速度描述运动。哈密顿把速度换成动量，换来的是每个二阶运动方程拆成两个一阶方程。

这一替换就是勒让德变换，它得到的哈密顿量通常就是用坐标和动量写出的能量。它是统计力学和量子力学的出发点。

这节课求共轭动量并构造哈密顿量。`,
  ),
  knowledgePoints: [momentumKP, hamKP, hValueKP],
};

// Hamilton's equations

const eqQ = (H: string): Text => t(`Which are Hamilton's equations for $H = ${H}$?`, `$H = ${H}$ 的哈密顿方程是哪一组？`);

const eqBank: readonly Situation[] = [
  sit(
    eqQ("\\dfrac{p^2}{2m} + \\tfrac12kx^2"),
    "\\dot x = \\dfrac{p}{m},\\quad \\dot p = -kx",
    [
      [
        "\\dot x = \\dfrac{p}{m},\\quad \\dot p = kx",
        "ṗ = −∂H/∂x: the minus sign makes the spring pull back.",
        "ṗ = −∂H/∂x：负号使弹簧往回拉。",
      ],
      [
        "\\dot x = -kx,\\quad \\dot p = \\dfrac{p}{m}",
        "ẋ = ∂H/∂p and ṗ = −∂H/∂x, not the other way round.",
        "ẋ = ∂H/∂p，ṗ = −∂H/∂x，不能颠倒。",
      ],
    ],
    "$\\dot x = \\partial H/\\partial p = p/m$ and $\\dot p = -\\partial H/\\partial x = -kx$.",
    "$\\dot x = \\partial H/\\partial p = p/m$，$\\dot p = -\\partial H/\\partial x = -kx$。",
  ),
  sit(
    eqQ("\\dfrac{p^2}{2m} + mgz"),
    "\\dot z = \\dfrac{p}{m},\\quad \\dot p = -mg",
    [
      ["\\dot z = \\dfrac{p}{m},\\quad \\dot p = mg", "ṗ = −∂H/∂z = −mg: gravity pulls down.", "ṗ = −∂H/∂z = −mg：重力向下。"],
      ["\\dot z = \\dfrac{p}{2m},\\quad \\dot p = -mg", "∂(p²/2m)/∂p = p/m.", "∂(p²/2m)/∂p = p/m。"],
    ],
    "$\\dot z = p/m$ and $\\dot p = -\\partial H/\\partial z = -mg$.",
    "$\\dot z = p/m$，$\\dot p = -\\partial H/\\partial z = -mg$。",
  ),
  sit(
    eqQ("\\dfrac{p_\\theta^2}{2ml^2} - mgl\\cos\\theta"),
    "\\dot\\theta = \\dfrac{p_\\theta}{ml^2},\\quad \\dot p_\\theta = -mgl\\sin\\theta",
    [
      [
        "\\dot\\theta = \\dfrac{p_\\theta}{ml^2},\\quad \\dot p_\\theta = mgl\\sin\\theta",
        "∂(−mgl cos θ)/∂θ = mgl sin θ, and ṗ is minus that.",
        "∂(−mgl cos θ)/∂θ = mgl sin θ，ṗ 是它的相反数。",
      ],
      [
        "\\dot\\theta = \\dfrac{p_\\theta}{ml^2},\\quad \\dot p_\\theta = -mgl\\cos\\theta",
        "Differentiate cos θ: the torque goes as sin θ.",
        "要对 cos θ 求导：力矩与 sin θ 成正比。",
      ],
    ],
    "$\\dot\\theta = \\partial H/\\partial p_\\theta = p_\\theta/ml^2$ and $\\dot p_\\theta = -\\partial H/\\partial\\theta = -mgl\\sin\\theta$, the torque of gravity.",
    "$\\dot\\theta = \\partial H/\\partial p_\\theta = p_\\theta/ml^2$，$\\dot p_\\theta = -\\partial H/\\partial\\theta = -mgl\\sin\\theta$，即重力矩。",
  ),
  sit(
    eqQ("\\dfrac{p_r^2}{2m} + \\dfrac{p_\\varphi^2}{2mr^2} - \\dfrac{k}{r}"),
    "\\dot p_r = \\dfrac{p_\\varphi^2}{mr^3} - \\dfrac{k}{r^2},\\quad \\dot p_\\varphi = 0",
    [
      [
        "\\dot p_r = -\\dfrac{p_\\varphi^2}{mr^3} - \\dfrac{k}{r^2},\\quad \\dot p_\\varphi = 0",
        "−∂/∂r of p_φ²/2mr² is +p_φ²/mr³: the centrifugal term pushes out.",
        "p_φ²/2mr² 对 r 求导再取负得 +p_φ²/mr³：离心项向外推。",
      ],
      [
        "\\dot p_r = \\dfrac{p_\\varphi^2}{mr^3} - \\dfrac{k}{r^2},\\quad \\dot p_\\varphi = \\dfrac{p_\\varphi}{mr^2}",
        "H does not contain φ, so ṗ_φ = −∂H/∂φ = 0; p_φ/mr² is φ̇.",
        "H 不含 φ，所以 ṗ_φ = −∂H/∂φ = 0；p_φ/mr² 是 φ̇。",
      ],
    ],
    "$\\dot p_r = -\\partial H/\\partial r = \\dfrac{p_\\varphi^2}{mr^3} - \\dfrac{k}{r^2}$, and $\\varphi$ does not appear in $H$, so $\\dot p_\\varphi = 0$.",
    "$\\dot p_r = -\\partial H/\\partial r = \\dfrac{p_\\varphi^2}{mr^3} - \\dfrac{k}{r^2}$；$H$ 不含 $\\varphi$，所以 $\\dot p_\\varphi = 0$。",
  ),
  sit(
    eqQ("\\dfrac{p^2}{2m} - \\tfrac12m\\omega^2r^2"),
    "\\dot r = \\dfrac{p}{m},\\quad \\dot p = m\\omega^2r",
    [
      [
        "\\dot r = \\dfrac{p}{m},\\quad \\dot p = -m\\omega^2r",
        "−∂H/∂r = +mω²r: the bead is flung outward.",
        "−∂H/∂r = +mω²r：珠子被甩向外。",
      ],
      ["\\dot r = \\dfrac{p}{2m},\\quad \\dot p = m\\omega^2r", "∂(p²/2m)/∂p = p/m.", "∂(p²/2m)/∂p = p/m。"],
    ],
    "$\\dot r = p/m$ and $\\dot p = -\\partial H/\\partial r = m\\omega^2r$: the bead on the turning rod is flung outward.",
    "$\\dot r = p/m$，$\\dot p = -\\partial H/\\partial r = m\\omega^2r$：转动杆上的珠子被甩向外。",
  ),
  sit(
    eqQ("\\dfrac{p^2}{2m} + \\lambda x^4"),
    "\\dot x = \\dfrac{p}{m},\\quad \\dot p = -4\\lambda x^3",
    [
      ["\\dot x = \\dfrac{p}{m},\\quad \\dot p = -\\lambda x^3", "d(x⁴)/dx = 4x³.", "d(x⁴)/dx = 4x³。"],
      ["\\dot x = \\dfrac{p}{m},\\quad \\dot p = 4\\lambda x^3", "ṗ = −∂H/∂x carries a minus sign.", "ṗ = −∂H/∂x 带负号。"],
    ],
    "$\\dot x = p/m$ and $\\dot p = -\\partial H/\\partial x = -4\\lambda x^3$.",
    "$\\dot x = p/m$，$\\dot p = -\\partial H/\\partial x = -4\\lambda x^3$。",
  ),
  sit(
    eqQ("\\dfrac{p^2}{3m} - mgx\\sin\\alpha"),
    "\\dot x = \\dfrac{2p}{3m},\\quad \\dot p = mg\\sin\\alpha",
    [
      ["\\dot x = \\dfrac{p}{3m},\\quad \\dot p = mg\\sin\\alpha", "∂(p²/3m)/∂p = 2p/3m.", "∂(p²/3m)/∂p = 2p/3m。"],
      [
        "\\dot x = \\dfrac{2p}{3m},\\quad \\dot p = -mg\\sin\\alpha",
        "−∂H/∂x = +mg sin α: the cylinder speeds up down the slope.",
        "−∂H/∂x = +mg sin α：圆柱沿斜面向下加速。",
      ],
    ],
    "$\\dot x = \\partial H/\\partial p = 2p/3m$ and $\\dot p = -\\partial H/\\partial x = mg\\sin\\alpha$; together $\\ddot x = \\tfrac23g\\sin\\alpha$, the rolling result.",
    "$\\dot x = \\partial H/\\partial p = 2p/3m$，$\\dot p = -\\partial H/\\partial x = mg\\sin\\alpha$；合起来 $\\ddot x = \\tfrac23g\\sin\\alpha$，正是滚动的结果。",
  ),
  sit(
    eqQ("\\dfrac{p^2}{2m} + Fx"),
    "\\dot x = \\dfrac{p}{m},\\quad \\dot p = -F",
    [
      ["\\dot x = \\dfrac{p}{m},\\quad \\dot p = F", "ṗ = −∂H/∂x = −F.", "ṗ = −∂H/∂x = −F。"],
      ["\\dot x = \\dfrac{p}{m} + F,\\quad \\dot p = 0", "Fx does not contain p, so it does not enter ẋ.", "Fx 不含 p，不进入 ẋ。"],
    ],
    "$\\dot x = p/m$ and $\\dot p = -\\partial H/\\partial x = -F$: a constant force in the $-x$ direction.",
    "$\\dot x = p/m$，$\\dot p = -\\partial H/\\partial x = -F$：沿 $-x$ 方向的恒力。",
  ),
  sit(
    eqQ("\\dfrac{p_x^2 + p_y^2}{2m} + \\tfrac12k(x^2 + 4y^2)"),
    "\\dot p_x = -kx,\\quad \\dot p_y = -4ky",
    [
      ["\\dot p_x = -kx,\\quad \\dot p_y = -2ky", "∂(½k·4y²)/∂y = 4ky.", "∂(½k·4y²)/∂y = 4ky。"],
      [
        "\\dot p_x = -kx,\\quad \\dot p_y = -ky",
        "The y spring is four times as stiff, so the force is −4ky.",
        "y 方向的弹簧劲度是 4 倍，力为 −4ky。",
      ],
    ],
    "$\\dot p_x = -\\partial H/\\partial x = -kx$ and $\\dot p_y = -\\partial H/\\partial y = -4ky$.",
    "$\\dot p_x = -\\partial H/\\partial x = -kx$，$\\dot p_y = -\\partial H/\\partial y = -4ky$。",
  ),
  sit(
    eqQ("\\dfrac{p^2}{2m} - \\dfrac{k}{x}"),
    "\\dot x = \\dfrac{p}{m},\\quad \\dot p = -\\dfrac{k}{x^2}",
    [
      [
        "\\dot x = \\dfrac{p}{m},\\quad \\dot p = \\dfrac{k}{x^2}",
        "∂(−k/x)/∂x = k/x², and ṗ is minus that: an attraction.",
        "∂(−k/x)/∂x = k/x²，ṗ 是它的相反数：吸引。",
      ],
      [
        "\\dot x = \\dfrac{p}{m},\\quad \\dot p = -\\dfrac{k}{x}",
        "Differentiate −k/x: the force goes as 1/x².",
        "要对 −k/x 求导：力与 1/x² 成正比。",
      ],
    ],
    "$\\dot x = p/m$ and $\\dot p = -\\partial H/\\partial x = -k/x^2$, an attraction toward $x = 0$.",
    "$\\dot x = p/m$，$\\dot p = -\\partial H/\\partial x = -k/x^2$，指向 $x = 0$ 的吸引力。",
  ),
];

const eqKP: KnowledgePointDef = {
  id: "hamiltons-equations-of-a-system",
  title: t("Hamilton's equations of a system", "系统的哈密顿方程"),
  explanation: t(
    `From $H(q, p)$, the motion follows from **Hamilton's equations**, two first-order equations for each degree of freedom:

$$\\dot q = \\frac{\\partial H}{\\partial p}, \\qquad \\dot p = -\\frac{\\partial H}{\\partial q}.$$

The first gives back the relation between velocity and momentum; the second is Newton's law, force equals rate of change of momentum. For $H = \\dfrac{p^2}{2m} + V(x)$ they give $\\dot x = p/m$ and $\\dot p = -V'(x)$.

A coordinate missing from $H$ has a conserved momentum: $\\dot p = 0$.

> **Watch out.** The minus sign is on $\\dot p$, not on $\\dot q$. A quick test: the force must push the system toward lower $V$.`,
    `由 $H(q, p)$，运动遵循**哈密顿方程**，每个自由度两个一阶方程：

$$\\dot q = \\frac{\\partial H}{\\partial p}, \\qquad \\dot p = -\\frac{\\partial H}{\\partial q}。$$

第一个给回速度与动量的关系；第二个就是牛顿定律，力等于动量的变化率。对 $H = \\dfrac{p^2}{2m} + V(x)$，得 $\\dot x = p/m$，$\\dot p = -V'(x)$。

$H$ 中不出现的坐标，其动量守恒：$\\dot p = 0$。

> **注意。** 负号在 $\\dot p$ 上，不在 $\\dot q$ 上。快速检验：力必须把系统推向 $V$ 较低处。`,
  ),
  generate: (rng) => fromBank(rng, eqBank, t("The force −∂H/∂q points toward lower potential energy. ✓", "力 −∂H/∂q 指向势能较低处。✓")),
};

const rateCases: readonly (
  | { kind: "osc"; k: number; x: number }
  | { kind: "pend"; m: number; l: number; th: number }
  | { kind: "central"; m: number; k: number; pf: number; r: number }
)[] = [
  { kind: "osc", k: 40, x: 0.15 },
  { kind: "pend", m: 0.5, l: 1.2, th: 20 },
  { kind: "central", m: 1, k: 8, pf: 4, r: 1.5 },
  { kind: "osc", k: 250, x: -0.04 },
  { kind: "pend", m: 2, l: 0.6, th: -35 },
  { kind: "central", m: 2, k: 10, pf: 5, r: 2 },
  { kind: "osc", k: 12, x: 0.5 },
  { kind: "pend", m: 0.3, l: 2, th: 50 },
  { kind: "central", m: 0.5, k: 6, pf: 2, r: 0.5 },
  { kind: "osc", k: 80, x: -0.25 },
  { kind: "pend", m: 1, l: 0.9, th: 12 },
  { kind: "central", m: 1, k: 12, pf: 3, r: 0.6 },
];

const rateKP = quantityKP(
  "rate-of-change-of-a-momentum",
  t("The rate of change of a momentum", "动量的变化率"),
  t(
    `Hamilton's second equation, $\\dot p = -\\partial H/\\partial q$, gives the rate of change of a momentum in any state:

- a spring, $H = \\dfrac{p^2}{2m} + \\tfrac12kx^2$: $\\dot p = -kx$, a force in newtons;
- a pendulum, $H = \\dfrac{p_\\theta^2}{2ml^2} - mgl\\cos\\theta$: $\\dot p_\\theta = -mgl\\sin\\theta$, a torque;
- a central force, $H = \\dfrac{p_r^2}{2m} + \\dfrac{p_\\varphi^2}{2mr^2} - \\dfrac{k}{r}$: $\\dot p_r = \\dfrac{p_\\varphi^2}{mr^3} - \\dfrac{k}{r^2}$, the centrifugal push minus the attraction.

> **Watch out.** Take the derivative with $p$ held fixed. In the central case $p_\\varphi$ is a constant, so $p_\\varphi^2/2mr^2$ depends on $r$ only through $r^2$.`,
    `哈密顿第二方程 $\\dot p = -\\partial H/\\partial q$ 给出任一状态下动量的变化率：

- 弹簧，$H = \\dfrac{p^2}{2m} + \\tfrac12kx^2$：$\\dot p = -kx$，单位为牛顿的力；
- 单摆，$H = \\dfrac{p_\\theta^2}{2ml^2} - mgl\\cos\\theta$：$\\dot p_\\theta = -mgl\\sin\\theta$，一个力矩；
- 有心力，$H = \\dfrac{p_r^2}{2m} + \\dfrac{p_\\varphi^2}{2mr^2} - \\dfrac{k}{r}$：$\\dot p_r = \\dfrac{p_\\varphi^2}{mr^3} - \\dfrac{k}{r^2}$，离心推力减去吸引力。

> **注意。** 求导时保持 $p$ 不变。在有心力情形中 $p_\\varphi$ 是常量，所以 $p_\\varphi^2/2mr^2$ 只通过 $r^2$ 依赖于 $r$。`,
  ),
  rateCases,
  (c) => {
    if (c.kind === "osc") {
      const v = -c.k * c.x;
      return {
        prompt: t(
          `A mass on a spring has $H = \\dfrac{p^2}{2m} + \\tfrac12kx^2$ with $k = ${c.k}\\ \\mathrm{N/m}$. Find $\\dot p$ when $x = ${c.x}\\ \\mathrm{m}$.`,
          `弹簧振子 $H = \\dfrac{p^2}{2m} + \\tfrac12kx^2$，$k = ${c.k}\\ \\mathrm{N/m}$。求 $x = ${c.x}\\ \\mathrm{m}$ 时的 $\\dot p$。`,
        ),
        answer: v,
        unit: "N",
        mistakes: [
          miss(-v, "ṗ = −∂H/∂x: the spring pulls back toward x = 0.", "ṗ = −∂H/∂x：弹簧往 x = 0 拉回。"),
          miss(v / 2, "∂(½kx²)/∂x = kx; the ½ cancels.", "∂(½kx²)/∂x = kx；½ 被消去。"),
        ],
        reason: t(
          `$\\dot p = -\\dfrac{\\partial H}{\\partial x} = -kx = -${c.k} \\times (${c.x}) = ${qv(v, "N")}$.`,
          `$\\dot p = -\\dfrac{\\partial H}{\\partial x} = -kx = -${c.k} \\times (${c.x}) = ${qv(v, "N")}$。`,
        ),
        check: t(
          `The force points opposite to the displacement, back toward equilibrium, as Hooke's law says. ✓`,
          `力与位移方向相反，指回平衡位置，符合胡克定律。✓`,
        ),
      };
    }
    if (c.kind === "pend") {
      const v = -c.m * g * c.l * Math.sin(rad(c.th));
      return {
        prompt: withT(
          t(
            `A pendulum of mass $${c.m}\\ \\mathrm{kg}$ and length $${c.l}\\ \\mathrm{m}$ has $H = \\dfrac{p_\\theta^2}{2ml^2} - mgl\\cos\\theta$. Find $\\dot p_\\theta$ when $\\theta = ${c.th}^\\circ$.`,
            `质量 $${c.m}\\ \\mathrm{kg}$、摆长 $${c.l}\\ \\mathrm{m}$ 的单摆，$H = \\dfrac{p_\\theta^2}{2ml^2} - mgl\\cos\\theta$。求 $\\theta = ${c.th}^\\circ$ 时的 $\\dot p_\\theta$。`,
          ),
          takeG,
        ),
        answer: v,
        unit: "N·m",
        mistakes: [
          miss(-v, "ṗ_θ = −∂H/∂θ = −mgl sin θ, a torque back toward θ = 0.", "ṗ_θ = −∂H/∂θ = −mgl sin θ，指回 θ = 0 的力矩。"),
          miss(-c.m * g * c.l * Math.cos(rad(c.th)), "The derivative of −cos θ is sin θ.", "−cos θ 的导数是 sin θ。"),
        ],
        reason: t(
          `$\\dot p_\\theta = -\\dfrac{\\partial H}{\\partial\\theta} = -mgl\\sin\\theta = -${c.m} \\times 9.8 \\times ${c.l} \\times \\sin(${c.th}^\\circ) = ${qv(v, "N·m")}$.`,
          `$\\dot p_\\theta = -\\dfrac{\\partial H}{\\partial\\theta} = -mgl\\sin\\theta = -${c.m} \\times 9.8 \\times ${c.l} \\times \\sin(${c.th}^\\circ) = ${qv(v, "N·m")}$。`,
        ),
        check: t(
          `It is the torque of gravity about the pivot, weight $${qv(c.m * g, "N")}$ times the lever arm $l\\sin\\theta$, turning the bob back toward the bottom. ✓`,
          `它就是重力对悬点的力矩：重力 $${qv(c.m * g, "N")}$ 乘力臂 $l\\sin\\theta$，使摆球转回最低点。✓`,
        ),
      };
    }
    const cf = (c.pf * c.pf) / (c.m * c.r ** 3);
    const at = c.k / (c.r * c.r);
    return {
      prompt: t(
        `A particle of mass $${c.m}\\ \\mathrm{kg}$ has $H = \\dfrac{p_r^2}{2m} + \\dfrac{p_\\varphi^2}{2mr^2} - \\dfrac{k}{r}$ with $k = ${c.k}\\ \\mathrm{N{\\cdot}m^2}$ and $p_\\varphi = ${c.pf}\\ \\mathrm{kg{\\cdot}m^2/s}$. Find $\\dot p_r$ at $r = ${c.r}\\ \\mathrm{m}$.`,
        `质量 $${c.m}\\ \\mathrm{kg}$ 的质点，$H = \\dfrac{p_r^2}{2m} + \\dfrac{p_\\varphi^2}{2mr^2} - \\dfrac{k}{r}$，$k = ${c.k}\\ \\mathrm{N{\\cdot}m^2}$，$p_\\varphi = ${c.pf}\\ \\mathrm{kg{\\cdot}m^2/s}$。求 $r = ${c.r}\\ \\mathrm{m}$ 处的 $\\dot p_r$。`,
      ),
      answer: cf - at,
      unit: "N",
      mistakes: [
        miss(
          -cf - at,
          "−∂/∂r of p_φ²/2mr² is +p_φ²/mr³: the centrifugal term pushes outward.",
          "p_φ²/2mr² 对 r 求导取负得 +p_φ²/mr³：离心项向外推。",
        ),
        miss(-at, "Keep the centrifugal term p_φ²/mr³.", "要保留离心项 p_φ²/mr³。"),
      ],
      reason: t(
        `$\\dot p_r = -\\dfrac{\\partial H}{\\partial r} = \\dfrac{p_\\varphi^2}{mr^3} - \\dfrac{k}{r^2} = ${sh(cf)} - ${sh(at)} = ${qv(cf - at, "N")}$.`,
        `$\\dot p_r = -\\dfrac{\\partial H}{\\partial r} = \\dfrac{p_\\varphi^2}{mr^3} - \\dfrac{k}{r^2} = ${sh(cf)} - ${sh(at)} = ${qv(cf - at, "N")}$。`,
      ),
      check: t(
        `The circular orbit is at $r_0 = p_\\varphi^2/mk = ${qv((c.pf * c.pf) / (c.m * c.k), "m")}$; ${c.r < (c.pf * c.pf) / (c.m * c.k) ? "inside it the push outward wins, so $\\dot p_r > 0$" : "outside it the attraction wins, so $\\dot p_r < 0$"}. ✓`,
        `圆轨道在 $r_0 = p_\\varphi^2/mk = ${qv((c.pf * c.pf) / (c.m * c.k), "m")}$；${c.r < (c.pf * c.pf) / (c.m * c.k) ? "在它以内向外的推力占优，所以 $\\dot p_r > 0$" : "在它以外吸引力占优，所以 $\\dot p_r < 0$"}。✓`,
      ),
    };
  },
);

/** phaseSvg draws the phase portrait of an oscillator: three nested ellipses in the (x, p) plane, traversed clockwise. */
const phaseSvg = (): string => {
  const cx = 160;
  const cy = 118;
  let body = `<line x1="24" y1="${cy}" x2="300" y2="${cy}" stroke-width="1"/>${arrowHead(306, cy, 1, 0)}`;
  body += `<line x1="${cx}" y1="214" x2="${cx}" y2="24" stroke-width="1"/>${arrowHead(cx, 18, 0, -1)}`;
  body += svgText(304, cy + 20, "x") + svgText(cx + 14, 24, "p", "start");
  const sizes = [1, 2, 3];
  for (const n of sizes) {
    const rx = 52 * Math.sqrt(n);
    const ry = 33 * Math.sqrt(n);
    body += `<ellipse cx="${cx}" cy="${cy}" rx="${r2(rx)}" ry="${r2(ry)}"${n === 3 ? ' class="accent"' : ""}/>`;
    body += arrowHead(cx + 8, cy - ry, 1, 0) + arrowHead(cx - 8, cy + ry, -1, 0);
    const th = rad(20 * n);
    const px = cx + rx * Math.cos(th);
    const py = cy + ry * Math.sin(th);
    const ly = cy + 8 + 21 * n;
    body += `<line x1="${r2(px)}" y1="${r2(py)}" x2="256" y2="${r2(ly)}" stroke-width="0.75"/>`;
    body += svgText(260, ly + 5, `E${["₁", "₂", "₃"][n - 1]}`, "start");
  }
  return `${svgOpen(320, 228)}${body}</svg>`;
};

const phaseFigure = fig(
  phaseSvg(),
  "The phase plane of an oscillator, with position x across and momentum p up. Three ellipses centred on the origin, for energies E₁ < E₂ < E₃, are each traversed clockwise: moving right along the top and left along the bottom.",
  "振子的相平面，横轴为位置 x，纵轴为动量 p。三个以原点为中心的椭圆对应能量 E₁ < E₂ < E₃，都按顺时针方向运行：上半部向右，下半部向左。",
);

const phaseCases: readonly { m: number; k: number; E: number; ask: "x" | "p" }[] = [
  { m: 2, k: 50, E: 1, ask: "x" },
  { m: 0.5, k: 200, E: 0.25, ask: "p" },
  { m: 1, k: 10, E: 5, ask: "x" },
  { m: 4, k: 100, E: 2, ask: "p" },
  { m: 0.2, k: 20, E: 0.4, ask: "x" },
  { m: 3, k: 300, E: 6, ask: "p" },
  { m: 1.5, k: 60, E: 0.75, ask: "x" },
  { m: 0.1, k: 40, E: 0.05, ask: "p" },
  { m: 5, k: 80, E: 10, ask: "x" },
  { m: 0.8, k: 120, E: 1.6, ask: "p" },
  { m: 2.5, k: 25, E: 3, ask: "x" },
  { m: 1, k: 400, E: 0.5, ask: "p" },
];

const phaseKP = quantityKP(
  "phase-space-orbit-of-an-oscillator",
  t("The phase-space orbit of an oscillator", "振子在相空间中的轨道"),
  t(
    `The state of a system with one degree of freedom is a point $(q, p)$ of the **phase plane**, and Hamilton's equations move it along a curve of constant $H$.

For an oscillator, $\\dfrac{p^2}{2m} + \\tfrac12kx^2 = E$ is an ellipse with semi-axes

$$x_{\\max} = \\sqrt{\\frac{2E}{k}}, \\qquad p_{\\max} = \\sqrt{2mE},$$

traversed clockwise once per period. Larger energies give larger ellipses, nested inside one another; two phase curves never cross, because a state fixes its own future.

{{figure 0}}

> **Watch out.** $x_{\\max}$ is reached where $p = 0$ and $p_{\\max}$ where $x = 0$: at each end all the energy is in one term, so each semi-axis comes from setting the other term to zero.`,
    `一个自由度的系统，其状态是**相平面**上的一点 $(q, p)$，哈密顿方程使它沿 $H$ 不变的曲线运动。

对振子，$\\dfrac{p^2}{2m} + \\tfrac12kx^2 = E$ 是一个椭圆，半轴为

$$x_{\\max} = \\sqrt{\\frac{2E}{k}}, \\qquad p_{\\max} = \\sqrt{2mE}，$$

每个周期顺时针转一圈。能量越大椭圆越大，一个套一个；两条相轨道永不相交，因为状态决定了它自己的未来。

{{figure 0}}

> **注意。** $x_{\\max}$ 在 $p = 0$ 处达到，$p_{\\max}$ 在 $x = 0$ 处达到：在这两处能量全在一项中，所以每个半轴都由令另一项为零得出。`,
  ),
  phaseCases,
  ({ m, k, E, ask }) => {
    const xm = Math.sqrt((2 * E) / k);
    const pm = Math.sqrt(2 * m * E);
    const prompt = t(
      `An oscillator of mass $${m}\\ \\mathrm{kg}$ on a spring of stiffness $${k}\\ \\mathrm{N/m}$ has energy $${E}\\ \\mathrm{J}$. Its phase-space orbit is an ellipse. Find ${ask === "x" ? "the semi-axis along $x$, the amplitude $x_{\\max}$" : "the semi-axis along $p$, the greatest momentum $p_{\\max}$"}.`,
      `质量 $${m}\\ \\mathrm{kg}$、弹簧劲度系数 $${k}\\ \\mathrm{N/m}$ 的振子能量为 $${E}\\ \\mathrm{J}$。它在相空间中的轨道是椭圆。求${ask === "x" ? "沿 $x$ 方向的半轴，即振幅 $x_{\\max}$" : "沿 $p$ 方向的半轴，即最大动量 $p_{\\max}$"}。`,
    );
    if (ask === "x") {
      return {
        prompt,
        answer: xm,
        unit: "m",
        mistakes: [
          miss(Math.sqrt(E / k), "At x_max, ½kx² = E, so x² = 2E/k.", "在 x_max 处 ½kx² = E，所以 x² = 2E/k。"),
          miss((2 * E) / k, "Take the square root: x_max = √(2E/k).", "要开平方：x_max = √(2E/k)。"),
        ],
        reason: t(
          `At the end of the swing $p = 0$, so $\\tfrac12kx_{\\max}^2 = E$ and $x_{\\max} = \\sqrt{2E/k} = \\sqrt{2 \\times ${E}/${k}} = ${qv(xm, "m")}$.`,
          `摆到端点时 $p = 0$，所以 $\\tfrac12kx_{\\max}^2 = E$，$x_{\\max} = \\sqrt{2E/k} = \\sqrt{2 \\times ${E}/${k}} = ${qv(xm, "m")}$。`,
        ),
        check: t(
          `$\\tfrac12 \\times ${k} \\times ${sh(xm)}^2 = ${sh(0.5 * k * xm * xm)}\\ \\mathrm{J} = E$. ✓`,
          `$\\tfrac12 \\times ${k} \\times ${sh(xm)}^2 = ${sh(0.5 * k * xm * xm)}\\ \\mathrm{J} = E$。✓`,
        ),
        figure: phaseFigure,
      };
    }
    return {
      prompt,
      answer: pm,
      unit: "kg·m/s",
      mistakes: [
        miss(Math.sqrt(m * E), "At p_max, p²/2m = E, so p² = 2mE.", "在 p_max 处 p²/2m = E，所以 p² = 2mE。"),
        miss(Math.sqrt((2 * E) / m), "That is the greatest speed; the momentum is m times it.", "这是最大速率；动量是它的 m 倍。"),
      ],
      reason: t(
        `Passing the middle $x = 0$, so $\\dfrac{p_{\\max}^2}{2m} = E$ and $p_{\\max} = \\sqrt{2mE} = \\sqrt{2 \\times ${m} \\times ${E}} = ${qv(pm, "kg·m/s")}$.`,
        `经过中点时 $x = 0$，所以 $\\dfrac{p_{\\max}^2}{2m} = E$，$p_{\\max} = \\sqrt{2mE} = \\sqrt{2 \\times ${m} \\times ${E}} = ${qv(pm, "kg·m/s")}$。`,
      ),
      check: t(
        `$p_{\\max}/x_{\\max} = m\\omega$: $${sh(pm)}/${sh(xm)} = ${sh(pm / xm)}$ and $m\\sqrt{k/m} = ${sh(Math.sqrt(m * k))}$. ✓`,
        `$p_{\\max}/x_{\\max} = m\\omega$：$${sh(pm)}/${sh(xm)} = ${sh(pm / xm)}$，$m\\sqrt{k/m} = ${sh(Math.sqrt(m * k))}$。✓`,
      ),
      figure: phaseFigure,
    };
  },
  [phaseFigure],
);

/** hamiltonsEquations is the topic of Hamilton's equations q̇ = ∂H/∂p, ṗ = −∂H/∂q and motion in phase space. */
export const hamiltonsEquations: TopicDef = {
  id: "hamiltons-equations",
  title: t("Hamilton's Equations", "哈密顿方程"),
  summary: t(
    "Write Hamilton's equations q̇ = ∂H/∂p, ṗ = −∂H/∂q for standard systems, evaluate the rate of change of a momentum, and find the phase-space ellipse of an oscillator.",
    "写出标准系统的哈密顿方程 q̇ = ∂H/∂p、ṗ = −∂H/∂q，求动量的变化率，并求振子在相空间中的椭圆轨道。",
  ),
  strand: "mechanics",
  prerequisites: ["legendre-transform-and-the-hamiltonian"],
  encompasses: [{ topic: "legendre-transform-and-the-hamiltonian", weight: 0.2 }],
  intro: t(
    `Lagrange's equations are second order: they tell how the velocity changes. Hamilton's are first order and come in pairs, one telling how the coordinate moves and one how the momentum changes.

Coordinates and momenta then stand on an equal footing, and the state of a system becomes a point in phase space, flowing along curves of constant energy.

In this lesson we write and use Hamilton's equations.`,
    `拉格朗日方程是二阶的：它告诉我们速度怎样变化。哈密顿方程是一阶的，并且成对出现，一个说明坐标怎样运动，一个说明动量怎样变化。

于是坐标与动量地位平等，系统的状态成为相空间中的一个点，沿能量不变的曲线流动。

这节课写出并使用哈密顿方程。`,
  ),
  knowledgePoints: [eqKP, rateKP, phaseKP],
};

// Poisson brackets

const bracketCases: readonly {
  f: string;
  g: string;
  fq: (q: number, p: number) => number;
  fp: (q: number, p: number) => number;
  gq: (q: number, p: number) => number;
  gp: (q: number, p: number) => number;
  q: number;
  p: number;
}[] = [
  { f: "q^2p", g: "qp", fq: (q, p) => 2 * q * p, fp: (q) => q * q, gq: (_, p) => p, gp: (q) => q, q: 2, p: 3 },
  { f: "q^3", g: "p^2", fq: (q) => 3 * q * q, fp: () => 0, gq: () => 0, gp: (_, p) => 2 * p, q: 1.5, p: 2 },
  { f: "qp^2", g: "q^2", fq: (_, p) => p * p, fp: (q, p) => 2 * q * p, gq: (q) => 2 * q, gp: () => 0, q: 1, p: -2 },
  { f: "p^3", g: "q^2p", fq: () => 0, fp: (_, p) => 3 * p * p, gq: (q, p) => 2 * q * p, gp: (q) => q * q, q: 0.5, p: 2 },
  { f: "q^2 + p^2", g: "qp", fq: (q) => 2 * q, fp: (_, p) => 2 * p, gq: (_, p) => p, gp: (q) => q, q: 3, p: 1 },
  { f: "qp", g: "p^2", fq: (_, p) => p, fp: (q) => q, gq: () => 0, gp: (_, p) => 2 * p, q: 4, p: 1.5 },
  { f: "q", g: "p^3", fq: () => 1, fp: () => 0, gq: () => 0, gp: (_, p) => 3 * p * p, q: 7, p: -1.5 },
  { f: "q^2p^2", g: "q", fq: (q, p) => 2 * q * p * p, fp: (q, p) => 2 * q * q * p, gq: () => 1, gp: () => 0, q: 1.5, p: 2 },
  { f: "q^3p", g: "p^2", fq: (q, p) => 3 * q * q * p, fp: (q) => q ** 3, gq: () => 0, gp: (_, p) => 2 * p, q: 1, p: 3 },
  { f: "qp", g: "q^2 + p^2", fq: (_, p) => p, fp: (q) => q, gq: (q) => 2 * q, gp: (_, p) => 2 * p, q: 2, p: 5 },
  { f: "p^2q", g: "p^3", fq: (_, p) => p * p, fp: (q, p) => 2 * p * q, gq: () => 0, gp: (_, p) => 3 * p * p, q: 3, p: 1 },
  { f: "q^4", g: "qp", fq: (q) => 4 * q ** 3, fp: () => 0, gq: (_, p) => p, gp: (q) => q, q: 1.5, p: 4 },
];

const bracketKP = quantityKP(
  "value-of-a-poisson-bracket",
  t("The value of a Poisson bracket", "泊松括号的值"),
  t(
    `For two functions $f(q, p)$ and $g(q, p)$ the **Poisson bracket** is

$$\\{f, g\\} = \\frac{\\partial f}{\\partial q}\\frac{\\partial g}{\\partial p} - \\frac{\\partial f}{\\partial p}\\frac{\\partial g}{\\partial q},$$

summed over all pairs $(q_i, p_i)$ when there are several. It is antisymmetric, $\\{g, f\\} = -\\{f, g\\}$, and $\\{q, p\\} = 1$.

To evaluate it at a state, take the four partial derivatives, put in the numbers, and combine.

> **Watch out.** The order matters: the first term is $\\partial f/\\partial q$ times $\\partial g/\\partial p$. Swapping $f$ and $g$ flips the sign.`,
    `两个函数 $f(q, p)$ 与 $g(q, p)$ 的**泊松括号**是

$$\\{f, g\\} = \\frac{\\partial f}{\\partial q}\\frac{\\partial g}{\\partial p} - \\frac{\\partial f}{\\partial p}\\frac{\\partial g}{\\partial q}，$$

有多对 $(q_i, p_i)$ 时对所有对求和。它是反对称的，$\\{g, f\\} = -\\{f, g\\}$，并且 $\\{q, p\\} = 1$。

在某个状态求值时，求出四个偏导数，代入数值再组合。

> **注意。** 顺序很重要：第一项是 $\\partial f/\\partial q$ 乘 $\\partial g/\\partial p$。交换 $f$ 与 $g$ 会改变符号。`,
  ),
  bracketCases,
  (c) => {
    const a = c.fq(c.q, c.p);
    const b = c.gp(c.q, c.p);
    const d = c.fp(c.q, c.p);
    const e = c.gq(c.q, c.p);
    const v = a * b - d * e;
    return {
      prompt: t(
        `Find the Poisson bracket $\\{f, g\\}$ of $f = ${c.f}$ and $g = ${c.g}$ at $q = ${c.q}$, $p = ${c.p}$.`,
        `求 $f = ${c.f}$ 与 $g = ${c.g}$ 的泊松括号 $\\{f, g\\}$ 在 $q = ${c.q}$、$p = ${c.p}$ 处的值。`,
      ),
      answer: v,
      unit: "",
      mistakes: [
        miss(-v, "That is {g, f}: the first term is ∂f/∂q · ∂g/∂p.", "这是 {g, f}：第一项是 ∂f/∂q · ∂g/∂p。"),
        miss(a * b, "Subtract the second term, ∂f/∂p · ∂g/∂q.", "要减去第二项 ∂f/∂p · ∂g/∂q。"),
        miss(a * b + d * e, "The two terms are subtracted, not added.", "两项相减，不是相加。"),
      ],
      reason: t(
        `$\\dfrac{\\partial f}{\\partial q} = ${sh(a)}$, $\\dfrac{\\partial g}{\\partial p} = ${sh(b)}$, $\\dfrac{\\partial f}{\\partial p} = ${sh(d)}$, $\\dfrac{\\partial g}{\\partial q} = ${sh(e)}$, so $\\{f, g\\} = ${sh(a)} \\times ${sh(b)} - ${sh(d)} \\times ${sh(e)} = ${sh(v)}$.`,
        `$\\dfrac{\\partial f}{\\partial q} = ${sh(a)}$，$\\dfrac{\\partial g}{\\partial p} = ${sh(b)}$，$\\dfrac{\\partial f}{\\partial p} = ${sh(d)}$，$\\dfrac{\\partial g}{\\partial q} = ${sh(e)}$，所以 $\\{f, g\\} = ${sh(a)} \\times ${sh(b)} - ${sh(d)} \\times ${sh(e)} = ${sh(v)}$。`,
      ),
      check: t(
        `In the other order, $\\{g, f\\} = ${sh(e)} \\times ${sh(d)} - ${sh(b)} \\times ${sh(a)} = ${sh(-v)}$, the negative, as antisymmetry requires. ✓`,
        `反过来，$\\{g, f\\} = ${sh(e)} \\times ${sh(d)} - ${sh(b)} \\times ${sh(a)} = ${sh(-v)}$，正是相反数，符合反对称性。✓`,
      ),
    };
  },
);

type Kept = "kept" | "not";
const keptCategories: Record<Kept, Category> = {
  kept: {
    name: t("Conserved", "守恒"),
    not: t("Work out dF/dt = {F, H} + ∂F/∂t: it is not zero here.", "算出 dF/dt = {F, H} + ∂F/∂t：这里它不为零。"),
  },
  not: {
    name: t("Not conserved", "不守恒"),
    not: t("Work out dF/dt = {F, H} + ∂F/∂t: here it vanishes.", "算出 dF/dt = {F, H} + ∂F/∂t：这里它为零。"),
  },
};

const keptCases: readonly Case<Kept>[] = [
  {
    q: t(
      "For $H = \\dfrac{p^2}{2m} + \\tfrac12kx^2$, is $H$ itself conserved?",
      "对 $H = \\dfrac{p^2}{2m} + \\tfrac12kx^2$，$H$ 本身守恒吗？",
    ),
    k: "kept",
    reason: t(
      "$\\{H, H\\} = 0$ and $H$ does not depend on time explicitly: **conserved**.",
      "$\\{H, H\\} = 0$，且 $H$ 不显含时间：**守恒**。",
    ),
  },
  {
    q: t("For $H = \\dfrac{p^2}{2m} + \\tfrac12kx^2$, is $p$ conserved?", "对 $H = \\dfrac{p^2}{2m} + \\tfrac12kx^2$，$p$ 守恒吗？"),
    k: "not",
    reason: t(
      "$\\{p, H\\} = -\\partial H/\\partial x = -kx \\ne 0$: **not conserved**; the spring changes the momentum.",
      "$\\{p, H\\} = -\\partial H/\\partial x = -kx \\ne 0$：**不守恒**，弹簧改变动量。",
    ),
  },
  {
    q: t(
      "For $H = \\dfrac{p_r^2}{2m} + \\dfrac{p_\\varphi^2}{2mr^2} + U(r)$, is $p_\\varphi$ conserved?",
      "对 $H = \\dfrac{p_r^2}{2m} + \\dfrac{p_\\varphi^2}{2mr^2} + U(r)$，$p_\\varphi$ 守恒吗？",
    ),
    k: "kept",
    reason: t(
      "$\\{p_\\varphi, H\\} = -\\partial H/\\partial\\varphi = 0$: **conserved**, the angular momentum.",
      "$\\{p_\\varphi, H\\} = -\\partial H/\\partial\\varphi = 0$：**守恒**，即角动量。",
    ),
  },
  {
    q: t(
      "For $H = \\dfrac{p_r^2}{2m} + \\dfrac{p_\\varphi^2}{2mr^2} + U(r)$, is $p_r$ conserved?",
      "对 $H = \\dfrac{p_r^2}{2m} + \\dfrac{p_\\varphi^2}{2mr^2} + U(r)$，$p_r$ 守恒吗？",
    ),
    k: "not",
    reason: t(
      "$\\{p_r, H\\} = -\\partial H/\\partial r \\ne 0$: **not conserved**.",
      "$\\{p_r, H\\} = -\\partial H/\\partial r \\ne 0$：**不守恒**。",
    ),
  },
  {
    q: t(
      "For a projectile, $H = \\dfrac{p_x^2 + p_z^2}{2m} + mgz$, is $p_x$ conserved?",
      "对抛体，$H = \\dfrac{p_x^2 + p_z^2}{2m} + mgz$，$p_x$ 守恒吗？",
    ),
    k: "kept",
    reason: t("$x$ does not appear in $H$, so $\\{p_x, H\\} = 0$: **conserved**.", "$H$ 中不出现 $x$，所以 $\\{p_x, H\\} = 0$：**守恒**。"),
  },
  {
    q: t(
      "For a projectile, $H = \\dfrac{p_x^2 + p_z^2}{2m} + mgz$, is $p_z$ conserved?",
      "对抛体，$H = \\dfrac{p_x^2 + p_z^2}{2m} + mgz$，$p_z$ 守恒吗？",
    ),
    k: "not",
    reason: t(
      "$\\{p_z, H\\} = -mg$: **not conserved**; gravity changes it steadily.",
      "$\\{p_z, H\\} = -mg$：**不守恒**，重力使它均匀变化。",
    ),
  },
  {
    q: t(
      "For $H = \\dfrac{p_x^2 + p_y^2}{2m} + \\tfrac12k(x^2 + y^2)$, is $L_z = xp_y - yp_x$ conserved?",
      "对 $H = \\dfrac{p_x^2 + p_y^2}{2m} + \\tfrac12k(x^2 + y^2)$，$L_z = xp_y - yp_x$ 守恒吗？",
    ),
    k: "kept",
    reason: t(
      "$\\{L_z, H\\} = \\dfrac{p_xp_y}{m} - kxy - \\dfrac{p_yp_x}{m} + kyx = 0$: **conserved**; the potential is symmetric under rotation.",
      "$\\{L_z, H\\} = \\dfrac{p_xp_y}{m} - kxy - \\dfrac{p_yp_x}{m} + kyx = 0$：**守恒**；势能在转动下对称。",
    ),
  },
  {
    q: t(
      "For $H = \\dfrac{p_x^2 + p_y^2}{2m} + \\tfrac12k(x^2 + 4y^2)$, is $L_z = xp_y - yp_x$ conserved?",
      "对 $H = \\dfrac{p_x^2 + p_y^2}{2m} + \\tfrac12k(x^2 + 4y^2)$，$L_z = xp_y - yp_x$ 守恒吗？",
    ),
    k: "not",
    reason: t(
      "$\\{L_z, H\\} = -4kxy + kxy = -3kxy \\ne 0$: **not conserved**; the potential is not symmetric under rotation.",
      "$\\{L_z, H\\} = -4kxy + kxy = -3kxy \\ne 0$：**不守恒**；势能在转动下不对称。",
    ),
  },
  {
    q: t(
      "For $H = \\dfrac{p^2}{2m} + \\tfrac12k(t)x^2$, with a spring stiffness that changes with time, is $H$ conserved?",
      "对 $H = \\dfrac{p^2}{2m} + \\tfrac12k(t)x^2$，弹簧劲度随时间变化，$H$ 守恒吗？",
    ),
    k: "not",
    reason: t(
      "$dH/dt = \\partial H/\\partial t = \\tfrac12\\dot kx^2 \\ne 0$: **not conserved**.",
      "$dH/dt = \\partial H/\\partial t = \\tfrac12\\dot kx^2 \\ne 0$：**不守恒**。",
    ),
  },
  {
    q: t(
      "For a bead on a rod turned at a fixed rate, $H = \\dfrac{p^2}{2m} - \\tfrac12m\\omega^2r^2$, is $H$ conserved?",
      "对以恒定角速度转动的杆上的珠子，$H = \\dfrac{p^2}{2m} - \\tfrac12m\\omega^2r^2$，$H$ 守恒吗？",
    ),
    k: "kept",
    reason: t(
      "$H$ has no explicit time dependence, so $dH/dt = \\{H, H\\} = 0$: **conserved**, even though the energy of the bead is not.",
      "$H$ 不显含时间，所以 $dH/dt = \\{H, H\\} = 0$：**守恒**，尽管珠子的能量不守恒。",
    ),
  },
  {
    q: t(
      "For a free particle, $H = \\dfrac{p^2}{2m}$, is $F = x - \\dfrac{pt}{m}$ conserved?",
      "对自由粒子 $H = \\dfrac{p^2}{2m}$，$F = x - \\dfrac{pt}{m}$ 守恒吗？",
    ),
    k: "kept",
    reason: t(
      "$\\{F, H\\} = p/m$ and $\\partial F/\\partial t = -p/m$, so $dF/dt = 0$: **conserved**; it is the starting position.",
      "$\\{F, H\\} = p/m$，$\\partial F/\\partial t = -p/m$，所以 $dF/dt = 0$：**守恒**；它就是初始位置。",
    ),
  },
  {
    q: t(
      "For $H = \\dfrac{p_r^2}{2m} + \\dfrac{p_\\varphi^2}{2mr^2} + U(r)$, written in Cartesian terms, is the momentum $p_x$ conserved?",
      "对 $H = \\dfrac{p_r^2}{2m} + \\dfrac{p_\\varphi^2}{2mr^2} + U(r)$，用直角坐标写出时，动量 $p_x$ 守恒吗？",
    ),
    k: "not",
    reason: t(
      "$\\{p_x, H\\} = -\\partial U/\\partial x = -U'(r)\\,x/r \\ne 0$: **not conserved**; the central force pushes the particle around.",
      "$\\{p_x, H\\} = -\\partial U/\\partial x = -U'(r)\\,x/r \\ne 0$：**不守恒**；有心力不断改变质点的动量。",
    ),
  },
];

const keptKP: KnowledgePointDef = {
  id: "conserved-quantities-from-poisson-brackets",
  title: t("Conserved quantities from Poisson brackets", "由泊松括号判断守恒量"),
  explanation: t(
    `Any quantity $F(q, p, t)$ changes along the motion at the rate

$$\\frac{dF}{dt} = \\{F, H\\} + \\frac{\\partial F}{\\partial t}.$$

So a quantity with no explicit time dependence is **conserved** exactly when its bracket with $H$ vanishes, $\\{F, H\\} = 0$. In particular, $H$ is conserved whenever it does not depend on time explicitly, and the momentum of a coordinate absent from $H$ is conserved.

> **Watch out.** For a quantity that contains $t$ itself, add $\\partial F/\\partial t$: a nonzero bracket can be cancelled by it, and a zero bracket does not then suffice.`,
    `任何量 $F(q, p, t)$ 沿运动的变化率为

$$\\frac{dF}{dt} = \\{F, H\\} + \\frac{\\partial F}{\\partial t}。$$

所以不显含时间的量，当且仅当它与 $H$ 的泊松括号为零时**守恒**，$\\{F, H\\} = 0$。特别地，只要 $H$ 不显含时间，$H$ 就守恒；$H$ 中不出现的坐标，其动量守恒。

> **注意。** 对本身含 $t$ 的量，要加上 $\\partial F/\\partial t$：不为零的括号可能被它抵消，而括号为零也就不再足够。`,
  ),
  generate: (rng) =>
    classify(rng, keptCategories, keptCases, t("dF/dt = {F, H} + ∂F/∂t decides it. ✓", "由 dF/dt = {F, H} + ∂F/∂t 判断。✓")),
};

const pbQ = (f: string): Text => t(`What is $${f}$?`, `$${f}$ 等于什么？`);

const pbBank: readonly Situation[] = [
  sit(
    pbQ("\\{q, p\\}"),
    "1",
    [
      ["0", "∂q/∂q · ∂p/∂p = 1.", "∂q/∂q · ∂p/∂p = 1。"],
      ["-1", "That is {p, q}.", "这是 {p, q}。"],
    ],
    "$\\{q, p\\} = \\dfrac{\\partial q}{\\partial q}\\dfrac{\\partial p}{\\partial p} - 0 = 1$.",
    "$\\{q, p\\} = \\dfrac{\\partial q}{\\partial q}\\dfrac{\\partial p}{\\partial p} - 0 = 1$。",
  ),
  sit(
    pbQ("\\{p, q\\}"),
    "-1",
    [
      ["1", "Swapping the entries flips the sign.", "交换两项会改变符号。"],
      ["0", "∂p/∂p · ∂q/∂q = 1 enters with a minus sign.", "∂p/∂p · ∂q/∂q = 1 带负号进入。"],
    ],
    "$\\{p, q\\} = 0 - \\dfrac{\\partial p}{\\partial p}\\dfrac{\\partial q}{\\partial q} = -1$.",
    "$\\{p, q\\} = 0 - \\dfrac{\\partial p}{\\partial p}\\dfrac{\\partial q}{\\partial q} = -1$。",
  ),
  sit(
    pbQ("\\{q, H\\}"),
    "\\dfrac{\\partial H}{\\partial p}",
    [
      ["-\\dfrac{\\partial H}{\\partial q}", "That is {p, H}.", "这是 {p, H}。"],
      ["\\dfrac{\\partial H}{\\partial q}", "Only ∂q/∂q = 1 survives, times ∂H/∂p.", "只剩下 ∂q/∂q = 1 乘以 ∂H/∂p。"],
    ],
    "$\\{q, H\\} = \\dfrac{\\partial H}{\\partial p} = \\dot q$, Hamilton's first equation.",
    "$\\{q, H\\} = \\dfrac{\\partial H}{\\partial p} = \\dot q$，即哈密顿第一方程。",
  ),
  sit(
    pbQ("\\{p, H\\}"),
    "-\\dfrac{\\partial H}{\\partial q}",
    [
      ["\\dfrac{\\partial H}{\\partial p}", "That is {q, H}.", "这是 {q, H}。"],
      ["\\dfrac{\\partial H}{\\partial q}", "The second term carries the minus sign.", "第二项带负号。"],
    ],
    "$\\{p, H\\} = -\\dfrac{\\partial H}{\\partial q} = \\dot p$, Hamilton's second equation.",
    "$\\{p, H\\} = -\\dfrac{\\partial H}{\\partial q} = \\dot p$，即哈密顿第二方程。",
  ),
  sit(
    pbQ("\\{q^2, p\\}"),
    "2q",
    [
      ["-2q", "{q², p} = ∂(q²)/∂q · 1 = 2q, positive.", "{q², p} = ∂(q²)/∂q · 1 = 2q，为正。"],
      ["q^2", "Differentiate q²: the bracket with p acts as ∂/∂q.", "要对 q² 求导：与 p 的括号相当于 ∂/∂q。"],
    ],
    "$\\{f, p\\} = \\partial f/\\partial q$, so $\\{q^2, p\\} = 2q$.",
    "$\\{f, p\\} = \\partial f/\\partial q$，所以 $\\{q^2, p\\} = 2q$。",
  ),
  sit(
    pbQ("\\{q, p^3\\}"),
    "3p^2",
    [
      ["-3p^2", "{q, g} = ∂g/∂p, positive.", "{q, g} = ∂g/∂p，为正。"],
      ["p^3", "The bracket with q acts as ∂/∂p.", "与 q 的括号相当于 ∂/∂p。"],
    ],
    "$\\{q, g\\} = \\partial g/\\partial p$, so $\\{q, p^3\\} = 3p^2$.",
    "$\\{q, g\\} = \\partial g/\\partial p$，所以 $\\{q, p^3\\} = 3p^2$。",
  ),
  sit(
    pbQ("\\{x, L_z\\},\\quad L_z = xp_y - yp_x"),
    "-y",
    [
      ["y", "{x, L_z} = ∂L_z/∂p_x = −y.", "{x, L_z} = ∂L_z/∂p_x = −y。"],
      ["p_y", "Only ∂L_z/∂p_x enters.", "只有 ∂L_z/∂p_x 进入。"],
    ],
    "$\\{x, L_z\\} = \\dfrac{\\partial L_z}{\\partial p_x} = -y$: $L_z$ generates rotations about $z$.",
    "$\\{x, L_z\\} = \\dfrac{\\partial L_z}{\\partial p_x} = -y$：$L_z$ 生成绕 $z$ 轴的转动。",
  ),
  sit(
    pbQ("\\{p_x, L_z\\},\\quad L_z = xp_y - yp_x"),
    "-p_y",
    [
      ["p_y", "{p_x, L_z} = −∂L_z/∂x = −p_y.", "{p_x, L_z} = −∂L_z/∂x = −p_y。"],
      ["-y", "That is {x, L_z}.", "这是 {x, L_z}。"],
    ],
    "$\\{p_x, L_z\\} = -\\dfrac{\\partial L_z}{\\partial x} = -p_y$.",
    "$\\{p_x, L_z\\} = -\\dfrac{\\partial L_z}{\\partial x} = -p_y$。",
  ),
  sit(
    pbQ("\\{L_x, L_y\\}"),
    "L_z",
    [
      ["-L_z", "The cyclic order x → y → z gives +L_z.", "按 x → y → z 的循环顺序得 +L_z。"],
      ["0", "Angular momentum components do not commute: {L_x, L_y} = L_z.", "角动量分量彼此不对易：{L_x, L_y} = L_z。"],
    ],
    "Working out the derivatives gives $\\{L_x, L_y\\} = L_z$, and cyclically; the quantum version is $[\\hat L_x, \\hat L_y] = i\\hbar\\hat L_z$.",
    "求出各偏导数得 $\\{L_x, L_y\\} = L_z$，其余按循环顺序；量子版本是 $[\\hat L_x, \\hat L_y] = i\\hbar\\hat L_z$。",
  ),
  sit(
    pbQ("\\{f, f\\}"),
    "0",
    [
      ["1", "The two terms are equal and cancel.", "两项相等，互相抵消。"],
      [
        "2\\dfrac{\\partial f}{\\partial q}\\dfrac{\\partial f}{\\partial p}",
        "The terms are subtracted, not added.",
        "两项相减，不是相加。",
      ],
    ],
    "$\\{f, f\\} = f_qf_p - f_pf_q = 0$, so any $H$ without explicit time dependence is conserved.",
    "$\\{f, f\\} = f_qf_p - f_pf_q = 0$，所以不显含时间的 $H$ 守恒。",
  ),
];

const pbKP: KnowledgePointDef = {
  id: "rules-of-poisson-brackets",
  title: t("The rules of Poisson brackets", "泊松括号的规则"),
  explanation: t(
    `A few brackets come up again and again:

- the **fundamental brackets** $\\{q_i, p_j\\} = \\delta_{ij}$, $\\{q_i, q_j\\} = \\{p_i, p_j\\} = 0$;
- the equations of motion: $\\{q, H\\} = \\partial H/\\partial p = \\dot q$ and $\\{p, H\\} = -\\partial H/\\partial q = \\dot p$;
- the bracket with $p$ differentiates by $q$, $\\{f, p\\} = \\partial f/\\partial q$, and the bracket with $q$ differentiates by $p$, $\\{q, g\\} = \\partial g/\\partial p$;
- angular momentum: $\\{L_x, L_y\\} = L_z$ and cyclically.

These are the classical forms of the quantum commutators, with $[\\hat A, \\hat B] = i\\hbar\\{A, B\\}$.

> **Watch out.** Brackets are antisymmetric: $\\{p, q\\} = -1$, not $1$. Keep the order of the entries.`,
    `有几个括号反复出现：

- **基本括号** $\\{q_i, p_j\\} = \\delta_{ij}$，$\\{q_i, q_j\\} = \\{p_i, p_j\\} = 0$；
- 运动方程：$\\{q, H\\} = \\partial H/\\partial p = \\dot q$，$\\{p, H\\} = -\\partial H/\\partial q = \\dot p$；
- 与 $p$ 的括号对 $q$ 求导，$\\{f, p\\} = \\partial f/\\partial q$；与 $q$ 的括号对 $p$ 求导，$\\{q, g\\} = \\partial g/\\partial p$；
- 角动量：$\\{L_x, L_y\\} = L_z$，其余按循环顺序。

它们是量子对易子的经典形式，$[\\hat A, \\hat B] = i\\hbar\\{A, B\\}$。

> **注意。** 括号是反对称的：$\\{p, q\\} = -1$，不是 $1$。要保持两项的顺序。`,
  ),
  generate: (rng) => fromBank(rng, pbBank, t("Swapping the two entries must flip the sign. ✓", "交换两项必须改变符号。✓")),
};

/** poissonBrackets is the topic of Poisson brackets, their rules and conserved quantities. */
export const poissonBrackets: TopicDef = {
  id: "poisson-brackets",
  title: t("Poisson Brackets", "泊松括号"),
  summary: t(
    "Evaluate Poisson brackets {f, g}, use their rules and the fundamental brackets, and decide from dF/dt = {F, H} + ∂F/∂t whether a quantity is conserved.",
    "计算泊松括号 {f, g}，使用其规则和基本括号，并由 dF/dt = {F, H} + ∂F/∂t 判断一个量是否守恒。",
  ),
  strand: "mechanics",
  prerequisites: ["hamiltons-equations"],
  encompasses: [],
  intro: t(
    `How fast does a quantity change as a system moves? Hamilton's equations answer with one compact expression, the Poisson bracket of the quantity with the Hamiltonian.

When the bracket vanishes, the quantity is conserved. The same brackets, with $i\\hbar$ attached, become the commutators of quantum mechanics.

In this lesson we compute Poisson brackets and use them to find conserved quantities.`,
    `系统运动时，一个量变化得多快？哈密顿方程用一个简洁的式子回答：这个量与哈密顿量的泊松括号。

括号为零时，这个量守恒。同样的括号乘上 $i\\hbar$，就成了量子力学中的对易子。

这节课计算泊松括号，并用它们找出守恒量。`,
  ),
  knowledgePoints: [bracketKP, keptKP, pbKP],
};

// Phase space and Liouville's theorem

type Area = "kept" | "shrinks";
const areaCategories: Record<Area, Category> = {
  kept: {
    name: t("The phase-space area stays the same", "相空间面积保持不变"),
    not: t(
      "Friction or another loss is at work, so the motion is not Hamiltonian and the cloud shrinks.",
      "这里有摩擦或其他损耗，运动不是哈密顿的，点云会收缩。",
    ),
  },
  shrinks: {
    name: t("The phase-space area shrinks", "相空间面积收缩"),
    not: t(
      "The motion follows from a Hamiltonian, so by Liouville's theorem the area is kept, however the cloud is stretched.",
      "运动由哈密顿量决定，由刘维尔定理，无论点云怎样拉伸，面积保持不变。",
    ),
  },
};

const areaCases: readonly Case<Area>[] = [
  {
    q: t(
      "A cloud of states of a frictionless pendulum, all with slightly different starting angles and speeds, moves through phase space. What happens to the area it covers?",
      "无摩擦单摆的一团状态，初始角度和速度略有不同，在相空间中运动。它覆盖的面积怎样变化？",
    ),
    k: "kept",
    reason: t(
      "The pendulum is a Hamiltonian system: the cloud may stretch and swirl, but its area **stays the same**.",
      "单摆是哈密顿系统：点云可以拉伸、旋转，但面积**保持不变**。",
    ),
  },
  {
    q: t(
      "A cloud of states of a damped oscillator moves through phase space. What happens to the area it covers?",
      "阻尼振子的一团状态在相空间中运动。它覆盖的面积怎样变化？",
    ),
    k: "shrinks",
    reason: t(
      "Damping removes energy: every state spirals in toward rest, and the area **shrinks**.",
      "阻尼使能量减少：每个状态都螺旋趋向静止，面积**收缩**。",
    ),
  },
  {
    q: t(
      "Asteroids with nearby orbits round the Sun, followed in phase space. What happens to the area of their cloud of states?",
      "绕太阳、轨道相近的一群小行星，在相空间中追踪。它们的状态点云面积怎样变化？",
    ),
    k: "kept",
    reason: t(
      "Gravity alone acts, a Hamiltonian system: the area **stays the same**, though the cloud spreads along the orbit.",
      "只有引力作用，是哈密顿系统：面积**保持不变**，尽管点云沿轨道散开。",
    ),
  },
  {
    q: t(
      "Balls bouncing on a floor, losing a tenth of their speed at each bounce. What happens to the area of their cloud of states?",
      "在地面上弹跳的球，每次弹跳损失十分之一的速度。它们的状态点云面积怎样变化？",
    ),
    k: "shrinks",
    reason: t("Inelastic bounces lose energy: the area **shrinks**.", "非弹性碰撞损失能量：面积**收缩**。"),
  },
  {
    q: t(
      "Charged particles moving in a steady magnetic field, with no collisions. What happens to the area of their cloud of states?",
      "在稳定磁场中运动、没有碰撞的带电粒子。它们的状态点云面积怎样变化？",
    ),
    k: "kept",
    reason: t(
      "Motion in a static magnetic field follows from a Hamiltonian: the area **stays the same**.",
      "静磁场中的运动由哈密顿量决定：面积**保持不变**。",
    ),
  },
  {
    q: t(
      "Projectiles slowed by air resistance. What happens to the area of their cloud of states?",
      "受空气阻力减速的抛体。它们的状态点云面积怎样变化？",
    ),
    k: "shrinks",
    reason: t("Air drag dissipates energy: the area **shrinks**.", "空气阻力耗散能量：面积**收缩**。"),
  },
  {
    q: t(
      "Free particles in a beam, with a spread of positions and speeds, drift without forces. What happens to the area of their cloud in the $(x, p)$ plane?",
      "束流中的自由粒子位置和速度略有分散，在无力作用下漂移。它们在 $(x, p)$ 平面中的点云面积怎样变化？",
    ),
    k: "kept",
    reason: t(
      "Faster particles get ahead, so the cloud is sheared, but the area **stays the same**.",
      "快的粒子跑到前面，点云被剪切，但面积**保持不变**。",
    ),
  },
  {
    q: t(
      "Atoms slowed by laser cooling, which scatters photons and carries entropy away. What happens to the area of their cloud of states?",
      "被激光冷却减速的原子，散射光子并带走熵。它们的状态点云面积怎样变化？",
    ),
    k: "shrinks",
    reason: t(
      "Laser cooling is not Hamiltonian for the atoms alone: the area **shrinks**, which is why it can cool.",
      "对原子本身，激光冷却不是哈密顿过程：面积**收缩**，这正是它能降温的原因。",
    ),
  },
  {
    q: t(
      "Molecules of a gas colliding elastically in a sealed box. What happens to the volume of their cloud of states in phase space?",
      "密封容器中做弹性碰撞的气体分子。它们的状态点云在相空间中的体积怎样变化？",
    ),
    k: "kept",
    reason: t(
      "Elastic collisions and walls are Hamiltonian: the volume **stays the same**.",
      "弹性碰撞和容器壁都是哈密顿的：体积**保持不变**。",
    ),
  },
  {
    q: t(
      "Beads sliding with friction along a wire. What happens to the area of their cloud of states?",
      "沿金属丝有摩擦滑动的珠子。它们的状态点云面积怎样变化？",
    ),
    k: "shrinks",
    reason: t("Friction drains energy: the area **shrinks**.", "摩擦耗散能量：面积**收缩**。"),
  },
  {
    q: t(
      "Ions in a particle accelerator focused by electric lenses, with no collisions or radiation. What happens to the area of their cloud of states?",
      "粒子加速器中被电透镜聚焦的离子，没有碰撞或辐射。它们的状态点云面积怎样变化？",
    ),
    k: "kept",
    reason: t(
      "Lenses can trade spread in position for spread in momentum, but the area, the beam's emittance, **stays the same**.",
      "透镜可以用位置的分散换取动量的分散，但面积，即束流的发射度，**保持不变**。",
    ),
  },
  {
    q: t(
      "A pendulum whose pivot has a little friction. What happens to the area of a cloud of its states?",
      "悬点有少许摩擦的单摆。它的一团状态点云面积怎样变化？",
    ),
    k: "shrinks",
    reason: t("Pivot friction removes energy: the area **shrinks**.", "悬点摩擦耗散能量：面积**收缩**。"),
  },
];

const areaKP: KnowledgePointDef = {
  id: "liouvilles-theorem",
  title: t("Liouville's theorem", "刘维尔定理"),
  explanation: t(
    `Follow not one state but a whole cloud of nearby states through phase space. **Liouville's theorem** says that under Hamilton's equations the cloud moves like an incompressible fluid: its shape may stretch, fold and swirl, but its area (its volume, with more degrees of freedom) never changes.

The reason is that the flow $(\\dot q, \\dot p) = (\\partial H/\\partial p, -\\partial H/\\partial q)$ has zero divergence: $\\partial\\dot q/\\partial q + \\partial\\dot p/\\partial p = 0$.

Friction, drag and inelastic collisions are not Hamiltonian: they make every state lose energy, and a cloud of states shrinks.

> **Watch out.** Liouville's theorem keeps the **area**, not the shape: a cloud of free particles is sheared into a long thin sliver, but its area is unchanged.`,
    `不只跟踪一个状态，而是跟踪相空间中一团相邻的状态。**刘维尔定理**说：在哈密顿方程下，这团点像不可压缩流体一样运动：形状可以拉伸、折叠、旋转，但面积（自由度更多时是体积）永不改变。

原因是流 $(\\dot q, \\dot p) = (\\partial H/\\partial p, -\\partial H/\\partial q)$ 的散度为零：$\\partial\\dot q/\\partial q + \\partial\\dot p/\\partial p = 0$。

摩擦、阻力和非弹性碰撞不是哈密顿的：它们使每个状态都损失能量，一团状态会收缩。

> **注意。** 刘维尔定理保持的是**面积**，不是形状：自由粒子的点云被剪切成细长的一条，但面积不变。`,
  ),
  generate: (rng) => classify(rng, areaCategories, areaCases, t("Ask whether anything dissipates energy. ✓", "问一问是否有能量耗散。✓")),
};

const areaCalcCases: readonly { m: number; k: number; E: number }[] = [
  { m: 2, k: 50, E: 1 },
  { m: 0.5, k: 200, E: 0.25 },
  { m: 1, k: 10, E: 5 },
  { m: 4, k: 100, E: 2 },
  { m: 0.2, k: 20, E: 0.4 },
  { m: 3, k: 300, E: 6 },
  { m: 1.5, k: 60, E: 0.75 },
  { m: 0.1, k: 40, E: 0.05 },
  { m: 5, k: 80, E: 10 },
  { m: 0.8, k: 120, E: 1.6 },
  { m: 2.5, k: 25, E: 3 },
  { m: 1, k: 400, E: 0.5 },
];

const areaCalcKP = quantityKP(
  "phase-space-area-of-an-oscillator",
  t("The phase-space area of an oscillator", "振子的相空间面积"),
  t(
    `An oscillator of energy $E$ traces an ellipse with semi-axes $x_{\\max} = \\sqrt{2E/k}$ and $p_{\\max} = \\sqrt{2mE}$. Its area is

$$A = \\pi x_{\\max}p_{\\max} = \\pi\\sqrt{\\frac{2E}{k}}\\sqrt{2mE} = \\frac{2\\pi E}{\\omega}, \\qquad \\omega = \\sqrt{\\frac{k}{m}}.$$

It has the units of action, J·s, the same as angular momentum. In quantum mechanics this area comes in steps of Planck's constant $h$, which gives $E = (n + \\tfrac12)\\hbar\\omega$.

{{figure 0}}

> **Watch out.** The area of an ellipse is $\\pi ab$ with the **semi**-axes, not the full widths $2a$ and $2b$.`,
    `能量为 $E$ 的振子画出半轴为 $x_{\\max} = \\sqrt{2E/k}$、$p_{\\max} = \\sqrt{2mE}$ 的椭圆。它的面积是

$$A = \\pi x_{\\max}p_{\\max} = \\pi\\sqrt{\\frac{2E}{k}}\\sqrt{2mE} = \\frac{2\\pi E}{\\omega}, \\qquad \\omega = \\sqrt{\\frac{k}{m}}。$$

它具有作用量的单位 J·s，与角动量相同。在量子力学中，这一面积以普朗克常量 $h$ 为步长，由此得 $E = (n + \\tfrac12)\\hbar\\omega$。

{{figure 0}}

> **注意。** 椭圆面积是 $\\pi ab$，用的是**半**轴，不是全宽 $2a$ 和 $2b$。`,
  ),
  areaCalcCases,
  ({ m, k, E }) => {
    const w = Math.sqrt(k / m);
    const A = (2 * Math.PI * E) / w;
    const xm = Math.sqrt((2 * E) / k);
    const pm = Math.sqrt(2 * m * E);
    return {
      prompt: t(
        `An oscillator of mass $${m}\\ \\mathrm{kg}$ on a spring of stiffness $${k}\\ \\mathrm{N/m}$ has energy $${E}\\ \\mathrm{J}$. Find the area enclosed by its orbit in the phase plane.`,
        `质量 $${m}\\ \\mathrm{kg}$、弹簧劲度系数 $${k}\\ \\mathrm{N/m}$ 的振子能量为 $${E}\\ \\mathrm{J}$。求它在相平面中的轨道所围的面积。`,
      ),
      answer: A,
      unit: "kg·m^2/s",
      mistakes: [
        miss(4 * A, "Use the semi-axes in πab, not the full widths.", "πab 中要用半轴，不是全宽。"),
        miss(E / w, "The area is 2πE/ω.", "面积是 2πE/ω。"),
        miss(xm * pm, "The area of an ellipse is π times the product of its semi-axes.", "椭圆面积是两半轴乘积的 π 倍。"),
      ],
      reason: t(
        `$x_{\\max} = \\sqrt{2E/k} = ${qv(xm, "m")}$ and $p_{\\max} = \\sqrt{2mE} = ${qv(pm, "kg·m/s")}$, so $A = \\pi x_{\\max}p_{\\max} = ${qv(A, "kg·m^2/s")}$.`,
        `$x_{\\max} = \\sqrt{2E/k} = ${qv(xm, "m")}$，$p_{\\max} = \\sqrt{2mE} = ${qv(pm, "kg·m/s")}$，所以 $A = \\pi x_{\\max}p_{\\max} = ${qv(A, "kg·m^2/s")}$。`,
      ),
      check: t(
        `$\\omega = \\sqrt{k/m} = ${qv(w, "rad/s")}$ and $2\\pi E/\\omega = ${sh(A)}$, the same. ✓`,
        `$\\omega = \\sqrt{k/m} = ${qv(w, "rad/s")}$，$2\\pi E/\\omega = ${sh(A)}$，相同。✓`,
      ),
    };
  },
  [phaseFigure],
);

const adiabaticCases: readonly (
  | { kind: "length"; E: number; l1: number; l2: number }
  | { kind: "spring"; E: number; k1: number; k2: number }
)[] = [
  { kind: "length", E: 0.2, l1: 2, l2: 0.5 },
  { kind: "spring", E: 1, k1: 100, k2: 400 },
  { kind: "length", E: 0.05, l1: 1, l2: 1.44 },
  { kind: "spring", E: 3, k1: 50, k2: 18 },
  { kind: "length", E: 0.8, l1: 3, l2: 1.2 },
  { kind: "spring", E: 0.4, k1: 20, k2: 45 },
  { kind: "length", E: 0.12, l1: 0.8, l2: 2 },
  { kind: "spring", E: 2, k1: 300, k2: 75 },
  { kind: "length", E: 1.5, l1: 4, l2: 1 },
  { kind: "spring", E: 0.6, k1: 64, k2: 100 },
  { kind: "length", E: 0.3, l1: 1.6, l2: 0.9 },
  { kind: "spring", E: 5, k1: 10, k2: 90 },
];

const adiabaticKP = quantityKP(
  "energy-after-a-slow-change",
  t("The energy after a slow change", "缓慢变化后的能量"),
  t(
    `If a parameter of an oscillator, such as the length of a pendulum or the stiffness of a spring, changes slowly compared with a period, the energy changes but the phase-space area $2\\pi E/\\omega$ does not. It is an **adiabatic invariant**:

$$\\frac{E}{\\omega} = \\text{const}, \\qquad E_2 = E_1\\frac{\\omega_2}{\\omega_1}.$$

For a pendulum $\\omega = \\sqrt{g/l}$, so $E_2 = E_1\\sqrt{l_1/l_2}$; for a spring $\\omega = \\sqrt{k/m}$, so $E_2 = E_1\\sqrt{k_2/k_1}$.

Shortening a pendulum by pulling its string up through the pivot raises its energy, because the pull does work.

> **Watch out.** The energy scales with the frequency, not with its square: halving the period doubles the energy.`,
    `若振子的某个参数，例如单摆的摆长或弹簧的劲度，相对于一个周期变化得很缓慢，则能量会变，但相空间面积 $2\\pi E/\\omega$ 不变。它是一个**浸渐不变量**：

$$\\frac{E}{\\omega} = \\text{常量}, \\qquad E_2 = E_1\\frac{\\omega_2}{\\omega_1}。$$

对单摆 $\\omega = \\sqrt{g/l}$，所以 $E_2 = E_1\\sqrt{l_1/l_2}$；对弹簧 $\\omega = \\sqrt{k/m}$，所以 $E_2 = E_1\\sqrt{k_2/k_1}$。

把摆线从悬点处慢慢向上拉、使单摆变短时，它的能量增加，因为拉力做了功。

> **注意。** 能量与频率成正比，不是与频率的平方成正比：周期减半，能量加倍。`,
  ),
  adiabaticCases,
  (c) => {
    const ratio = c.kind === "length" ? Math.sqrt(c.l1 / c.l2) : Math.sqrt(c.k2 / c.k1);
    const E2 = c.E * ratio;
    return {
      prompt:
        c.kind === "length"
          ? t(
              `A pendulum swings with energy $${c.E}\\ \\mathrm{J}$ (measured from rest at the bottom). Its string is slowly drawn through the pivot, changing the length from $${c.l1}\\ \\mathrm{m}$ to $${c.l2}\\ \\mathrm{m}$ over many swings. Find its new energy of swinging.`,
              `单摆摆动的能量为 $${c.E}\\ \\mathrm{J}$（以静止于最低点为零）。在许多次摆动中，摆线从悬点处被慢慢拉动，摆长从 $${c.l1}\\ \\mathrm{m}$ 变为 $${c.l2}\\ \\mathrm{m}$。求它新的摆动能量。`,
            )
          : t(
              `A mass oscillates on a spring with energy $${c.E}\\ \\mathrm{J}$. Over many periods the spring's stiffness slowly changes from $${c.k1}\\ \\mathrm{N/m}$ to $${c.k2}\\ \\mathrm{N/m}$. Find the new energy of oscillation.`,
              `弹簧振子振动的能量为 $${c.E}\\ \\mathrm{J}$。在许多个周期中，弹簧的劲度从 $${c.k1}\\ \\mathrm{N/m}$ 缓慢变为 $${c.k2}\\ \\mathrm{N/m}$。求新的振动能量。`,
            ),
      answer: E2,
      unit: "J",
      mistakes: [
        miss(
          c.E,
          "The energy is not conserved: the parameter change does work. E/ω is what stays fixed.",
          "能量不守恒：参数变化做了功。保持不变的是 E/ω。",
        ),
        miss(c.E / ratio, "E rises with ω: E₂ = E₁ω₂/ω₁, not ω₁/ω₂.", "E 随 ω 增大：E₂ = E₁ω₂/ω₁，不是 ω₁/ω₂。"),
        miss(c.E * ratio * ratio, "E/ω is invariant, so E scales with ω, not ω².", "不变的是 E/ω，所以 E 与 ω 成正比，不是与 ω² 成正比。"),
      ],
      reason:
        c.kind === "length"
          ? t(
              `$\\omega \\propto 1/\\sqrt{l}$, so $\\dfrac{\\omega_2}{\\omega_1} = \\sqrt{\\dfrac{${c.l1}}{${c.l2}}} = ${sh(ratio)}$ and $E_2 = ${c.E} \\times ${sh(ratio)} = ${qv(E2, "J")}$.`,
              `$\\omega \\propto 1/\\sqrt{l}$，所以 $\\dfrac{\\omega_2}{\\omega_1} = \\sqrt{\\dfrac{${c.l1}}{${c.l2}}} = ${sh(ratio)}$，$E_2 = ${c.E} \\times ${sh(ratio)} = ${qv(E2, "J")}$。`,
            )
          : t(
              `$\\omega \\propto \\sqrt{k}$, so $\\dfrac{\\omega_2}{\\omega_1} = \\sqrt{\\dfrac{${c.k2}}{${c.k1}}} = ${sh(ratio)}$ and $E_2 = ${c.E} \\times ${sh(ratio)} = ${qv(E2, "J")}$.`,
              `$\\omega \\propto \\sqrt{k}$，所以 $\\dfrac{\\omega_2}{\\omega_1} = \\sqrt{\\dfrac{${c.k2}}{${c.k1}}} = ${sh(ratio)}$，$E_2 = ${c.E} \\times ${sh(ratio)} = ${qv(E2, "J")}$。`,
            ),
      check: t(
        `The frequency ${ratio > 1 ? "rises" : "falls"}, and so does the energy, in the same ratio $${sh(ratio)}$, keeping the phase-space area $2\\pi E/\\omega$ fixed. ✓`,
        `频率${ratio > 1 ? "升高" : "降低"}，能量也按相同比例 $${sh(ratio)}$ ${ratio > 1 ? "升高" : "降低"}，相空间面积 $2\\pi E/\\omega$ 保持不变。✓`,
      ),
    };
  },
);

/** phaseSpaceAndLiouvillesTheorem is the topic of clouds of states in phase space, Liouville's theorem and the adiabatic invariant. */
export const phaseSpaceAndLiouvillesTheorem: TopicDef = {
  id: "phase-space-and-liouvilles-theorem",
  title: t("Phase Space and Liouville's Theorem", "相空间与刘维尔定理"),
  summary: t(
    "Tell when a cloud of states keeps its phase-space area (Liouville's theorem), find the area 2πE/ω of an oscillator's orbit, and use it as an adiabatic invariant.",
    "判断一团状态何时保持相空间面积（刘维尔定理），求振子轨道面积 2πE/ω，并把它作为浸渐不变量使用。",
  ),
  strand: "mechanics",
  prerequisites: ["hamiltons-equations"],
  encompasses: [],
  intro: t(
    `We rarely know the state of a system exactly. More often we know it lies somewhere in a small region of phase space, and we follow how that region moves.

Hamilton's equations make the region flow like an incompressible fluid: it can be stretched thin, but its area never changes. This fact, Liouville's theorem, underlies statistical mechanics and limits how tightly a beam of particles can be focused.

In this lesson we use phase-space areas and the adiabatic invariant they give.`,
    `我们很少确切知道系统的状态。更常见的是只知道它位于相空间的一个小区域内，然后跟踪这个区域如何运动。

哈密顿方程使这个区域像不可压缩流体一样流动：它可以被拉得很细，但面积永不改变。这一事实就是刘维尔定理，它是统计力学的基础，也限制了粒子束能被聚焦到多紧。

这节课使用相空间面积以及由它得出的浸渐不变量。`,
  ),
  knowledgePoints: [areaKP, areaCalcKP, adiabaticKP],
};

// Coupled oscillators

/** springPath draws a zigzag spring between x1 and x2 at height y. */
const springPath = (x1: number, x2: number, y: number, teeth = 8): string => {
  const lead = 8;
  const pts: string[] = [`${r2(x1)},${y}`, `${r2(x1 + lead)},${y}`];
  const step = (x2 - x1 - 2 * lead) / (teeth * 2);
  for (let i = 0; i < teeth * 2; i++) pts.push(`${r2(x1 + lead + step * (i + 0.5))},${y + (i % 2 === 0 ? -7 : 7)}`);
  pts.push(`${r2(x2 - lead)},${y}`, `${r2(x2)},${y}`);
  return `<polyline points="${pts.join(" ")}"/>`;
};

/** coupledSvg draws two equal masses between two walls, joined to the walls by springs k and to each other by a spring k′. */
const coupledSvg = (): string => {
  const y = 50;
  const wall = (x: number, dir: number) => {
    let s = `<line x1="${x}" y1="20" x2="${x}" y2="80"/>`;
    for (let i = 0; i < 6; i++) s += `<line x1="${x}" y1="${24 + i * 10}" x2="${x - dir * 8}" y2="${32 + i * 10}" stroke-width="1"/>`;
    return s;
  };
  let body = wall(20, 1) + wall(380, -1);
  body += `<line x1="20" y1="80" x2="380" y2="80" stroke-width="1"/>`;
  body += springPath(20, 110, y) + springPath(150, 250, y) + springPath(290, 380, y);
  body += `<rect x="110" y="30" width="40" height="40" class="accent"/><rect x="250" y="30" width="40" height="40" class="accent"/>`;
  body += svgText(130, 55, "m") + svgText(270, 55, "m");
  body += svgText(65, 33, "k") + svgText(200, 33, "k′") + svgText(335, 33, "k");
  body += `<g stroke-width="1"><line x1="130" y1="92" x2="130" y2="100"/><line x1="130" y1="96" x2="160" y2="96"/>${arrowHead(166, 96, 1, 0, 6)}<line x1="270" y1="92" x2="270" y2="100"/><line x1="270" y1="96" x2="300" y2="96"/>${arrowHead(306, 96, 1, 0, 6)}</g>`;
  body += svgText(146, 116, "x₁") + svgText(286, 116, "x₂");
  return `${svgOpen(400, 124)}${body}</svg>`;
};

const coupledFigure = fig(
  coupledSvg(),
  "Two equal masses m on a horizontal frictionless floor between two walls. Each is joined to its wall by a spring k and to the other mass by a middle spring k′; their displacements from equilibrium are x₁ and x₂, measured to the right.",
  "两个相等的质量 m 在两面墙之间的光滑水平面上。每个质量用劲度为 k 的弹簧连到墙上，两质量之间用劲度为 k′ 的弹簧相连；它们离开平衡位置的位移为 x₁ 和 x₂，向右为正。",
);

const massCases: readonly { m: number; k: number; kc: number; fast: boolean }[] = [
  { m: 0.5, k: 50, kc: 10, fast: true },
  { m: 2, k: 200, kc: 50, fast: false },
  { m: 1, k: 100, kc: 25, fast: true },
  { m: 0.2, k: 20, kc: 40, fast: true },
  { m: 4, k: 400, kc: 100, fast: false },
  { m: 0.8, k: 80, kc: 5, fast: true },
  { m: 1.5, k: 60, kc: 30, fast: false },
  { m: 0.3, k: 27, kc: 9, fast: true },
  { m: 3, k: 120, kc: 60, fast: true },
  { m: 0.1, k: 10, kc: 2, fast: false },
  { m: 2.5, k: 250, kc: 125, fast: true },
  { m: 0.6, k: 30, kc: 15, fast: false },
];

const massKP = quantityKP(
  "normal-frequencies-of-two-coupled-masses",
  t("The normal frequencies of two coupled masses", "两个耦合质量的简正频率"),
  t(
    `Two equal masses, each tied to a wall by a spring $k$ and to each other by a spring $k'$, obey

$$m\\ddot x_1 = -kx_1 - k'(x_1 - x_2), \\qquad m\\ddot x_2 = -kx_2 - k'(x_2 - x_1).$$

Trying $x_1 = A_1\\cos\\omega t$, $x_2 = A_2\\cos\\omega t$ gives two **normal frequencies**:

$$\\omega_1 = \\sqrt{\\frac{k}{m}}, \\qquad \\omega_2 = \\sqrt{\\frac{k + 2k'}{m}}.$$

In the slow mode the masses move together and the middle spring is never stretched; in the fast mode they move oppositely and the middle spring is stretched twice as much as either mass moves, hence $2k'$.

{{figure 0}}

> **Watch out.** The fast mode has $k + 2k'$, not $k + k'$: when the masses move apart by $x$ each, the middle spring stretches by $2x$.`,
    `两个相等的质量，各用劲度为 $k$ 的弹簧连到墙上，彼此用劲度为 $k'$ 的弹簧相连，满足

$$m\\ddot x_1 = -kx_1 - k'(x_1 - x_2), \\qquad m\\ddot x_2 = -kx_2 - k'(x_2 - x_1)。$$

设 $x_1 = A_1\\cos\\omega t$，$x_2 = A_2\\cos\\omega t$，得两个**简正频率**：

$$\\omega_1 = \\sqrt{\\frac{k}{m}}, \\qquad \\omega_2 = \\sqrt{\\frac{k + 2k'}{m}}。$$

慢模式中两质量一起运动，中间弹簧始终不被拉伸；快模式中两质量反向运动，中间弹簧的伸长是每个质量位移的两倍，所以是 $2k'$。

{{figure 0}}

> **注意。** 快模式是 $k + 2k'$，不是 $k + k'$：两质量各向外移动 $x$ 时，中间弹簧伸长 $2x$。`,
  ),
  massCases,
  ({ m, k, kc, fast }) => {
    const w1 = Math.sqrt(k / m);
    const w2 = Math.sqrt((k + 2 * kc) / m);
    const w = fast ? w2 : w1;
    return {
      prompt: t(
        `In the figure each mass is $${m}\\ \\mathrm{kg}$, the outer springs have $k = ${k}\\ \\mathrm{N/m}$ and the middle spring $k' = ${kc}\\ \\mathrm{N/m}$. Find the angular frequency of the ${fast ? "faster" : "slower"} normal mode.`,
        `图中每个质量为 $${m}\\ \\mathrm{kg}$，外侧弹簧 $k = ${k}\\ \\mathrm{N/m}$，中间弹簧 $k' = ${kc}\\ \\mathrm{N/m}$。求${fast ? "较快" : "较慢"}的简正模式的角频率。`,
      ),
      answer: w,
      unit: "rad/s",
      mistakes: [
        miss(fast ? w1 : w2, `That is the ${fast ? "slower" : "faster"} mode.`, `这是${fast ? "较慢" : "较快"}的模式。`),
        miss(
          Math.sqrt((k + kc) / m),
          "In the opposite mode the middle spring stretches by 2x, so it counts as 2k′.",
          "反向模式中中间弹簧伸长 2x，所以算作 2k′。",
        ),
        miss(
          w / (2 * Math.PI),
          "The question asks for the angular frequency in rad/s, not the frequency in Hz.",
          "题目要的是以 rad/s 为单位的角频率，不是以 Hz 为单位的频率。",
        ),
      ],
      reason: fast
        ? t(
            `In the faster mode the masses move oppositely, so $\\omega_2 = \\sqrt{\\dfrac{k + 2k'}{m}} = \\sqrt{\\dfrac{${k} + 2 \\times ${kc}}{${m}}} = ${qv(w2, "rad/s")}$.`,
            `较快的模式中两质量反向运动，所以 $\\omega_2 = \\sqrt{\\dfrac{k + 2k'}{m}} = \\sqrt{\\dfrac{${k} + 2 \\times ${kc}}{${m}}} = ${qv(w2, "rad/s")}$。`,
          )
        : t(
            `In the slower mode the masses move together and the middle spring keeps its length, so $\\omega_1 = \\sqrt{k/m} = \\sqrt{${k}/${m}} = ${qv(w1, "rad/s")}$.`,
            `较慢的模式中两质量一起运动，中间弹簧长度不变，所以 $\\omega_1 = \\sqrt{k/m} = \\sqrt{${k}/${m}} = ${qv(w1, "rad/s")}$。`,
          ),
      check: t(
        `The two modes are $${sh(w1)}$ and $${sh(w2)}\\ \\mathrm{rad/s}$; the faster one is faster because the middle spring adds to the restoring force. ✓`,
        `两个模式为 $${sh(w1)}$ 和 $${sh(w2)}\\ \\mathrm{rad/s}$；较快的模式更快，是因为中间弹簧增加了回复力。✓`,
      ),
      figure: coupledFigure,
    };
  },
  [coupledFigure],
);

const pendCases: readonly { m: number; l: number; kc: number; fast: boolean }[] = [
  { m: 0.5, l: 1, kc: 2, fast: true },
  { m: 1, l: 0.5, kc: 3, fast: true },
  { m: 0.2, l: 2, kc: 0.5, fast: false },
  { m: 2, l: 1.5, kc: 4, fast: true },
  { m: 0.3, l: 0.8, kc: 1.2, fast: true },
  { m: 1.5, l: 0.4, kc: 6, fast: false },
  { m: 0.8, l: 1.2, kc: 1, fast: true },
  { m: 0.4, l: 0.6, kc: 0.8, fast: true },
  { m: 3, l: 2.5, kc: 9, fast: false },
  { m: 0.25, l: 1, kc: 0.4, fast: true },
  { m: 1, l: 3, kc: 2.5, fast: true },
  { m: 0.6, l: 0.9, kc: 3, fast: false },
];

const pendKP = quantityKP(
  "normal-frequencies-of-coupled-pendulums",
  t("The normal frequencies of coupled pendulums", "耦合单摆的简正频率"),
  t(
    `Two identical pendulums of length $l$ and mass $m$, joined by a light spring $k'$ between their bobs, behave for small swings like the masses on springs, with $g/l$ in place of $k/m$:

$$\\omega_1 = \\sqrt{\\frac{g}{l}}, \\qquad \\omega_2 = \\sqrt{\\frac{g}{l} + \\frac{2k'}{m}}.$$

In the slow mode the pendulums swing together and the spring is idle; in the fast mode they swing oppositely and the spring adds its pull.

> **Watch out.** The coupling spring adds $2k'/m$ to $\\omega^2$, not to $\\omega$: add inside the square root.`,
    `两个相同的单摆，摆长 $l$、质量 $m$，摆球之间用劲度为 $k'$ 的轻弹簧相连，小角度摆动时与弹簧上的质量相同，只是用 $g/l$ 代替 $k/m$：

$$\\omega_1 = \\sqrt{\\frac{g}{l}}, \\qquad \\omega_2 = \\sqrt{\\frac{g}{l} + \\frac{2k'}{m}}。$$

慢模式中两摆一起摆动，弹簧不起作用；快模式中两摆反向摆动，弹簧增加拉力。

> **注意。** 耦合弹簧给 $\\omega^2$ 加上 $2k'/m$，不是给 $\\omega$ 加：要在根号里面相加。`,
  ),
  pendCases,
  ({ m, l, kc, fast }) => {
    const w1 = Math.sqrt(g / l);
    const w2 = Math.sqrt(g / l + (2 * kc) / m);
    return {
      prompt: withT(
        t(
          `Two identical pendulums of length $${l}\\ \\mathrm{m}$ with bobs of $${m}\\ \\mathrm{kg}$ are joined by a light spring of stiffness $${kc}\\ \\mathrm{N/m}$. Find the angular frequency of the ${fast ? "faster" : "slower"} normal mode of small swings.`,
          `两个相同的单摆，摆长 $${l}\\ \\mathrm{m}$，摆球质量 $${m}\\ \\mathrm{kg}$，用劲度系数 $${kc}\\ \\mathrm{N/m}$ 的轻弹簧相连。求小角度摆动时${fast ? "较快" : "较慢"}的简正模式的角频率。`,
        ),
        takeG,
      ),
      answer: fast ? w2 : w1,
      unit: "rad/s",
      mistakes: [
        miss(fast ? w1 : w2, `That is the ${fast ? "slower" : "faster"} mode.`, `这是${fast ? "较慢" : "较快"}的模式。`),
        miss(
          Math.sqrt(g / l + kc / m),
          "The opposite mode stretches the spring by twice each swing: 2k′/m.",
          "反向模式中弹簧伸长是每个摆位移的两倍：2k′/m。",
        ),
        miss(w1 + Math.sqrt((2 * kc) / m), "Add 2k′/m to ω², inside the root, not to ω.", "要把 2k′/m 加到根号里的 ω² 上，不是加到 ω 上。"),
      ],
      reason: fast
        ? t(
            `$\\omega_2 = \\sqrt{\\dfrac{g}{l} + \\dfrac{2k'}{m}} = \\sqrt{${sh(g / l)} + ${sh((2 * kc) / m)}} = ${qv(w2, "rad/s")}$.`,
            `$\\omega_2 = \\sqrt{\\dfrac{g}{l} + \\dfrac{2k'}{m}} = \\sqrt{${sh(g / l)} + ${sh((2 * kc) / m)}} = ${qv(w2, "rad/s")}$。`,
          )
        : t(
            `In the slower mode the spring is idle, so $\\omega_1 = \\sqrt{g/l} = \\sqrt{9.8/${l}} = ${qv(w1, "rad/s")}$, whatever the spring.`,
            `较慢的模式中弹簧不起作用，所以 $\\omega_1 = \\sqrt{g/l} = \\sqrt{9.8/${l}} = ${qv(w1, "rad/s")}$，与弹簧无关。`,
          ),
      check: t(
        `The two modes are $${sh(w1)}$ and $${sh(w2)}\\ \\mathrm{rad/s}$: the spring raises only the opposite mode. ✓`,
        `两个模式为 $${sh(w1)}$ 和 $${sh(w2)}\\ \\mathrm{rad/s}$：弹簧只提高反向模式的频率。✓`,
      ),
    };
  },
);

type Mode = "together" | "opposite";
const modeCategories: Record<Mode, Category> = {
  together: {
    name: t("The mode in which they move together", "两者同向运动的模式"),
    not: t("In that mode the coupling is idle: the two move in step.", "在那个模式中耦合不起作用：两者同步运动。"),
  },
  opposite: {
    name: t("The mode in which they move oppositely", "两者反向运动的模式"),
    not: t("In that mode the coupling is stretched: the two move against each other.", "在那个模式中耦合被拉伸：两者相对运动。"),
  },
};

const modeCases: readonly Case<Mode>[] = [
  {
    q: t("Which normal mode of two identical coupled pendulums is the slower one?", "两个相同的耦合单摆，哪个简正模式较慢？"),
    k: "together",
    reason: t(
      "Moving **together**, the spring is idle and only gravity restores: the slower mode.",
      "**同向**运动时弹簧不起作用，只有重力回复：较慢的模式。",
    ),
  },
  {
    q: t("Which normal mode of two identical coupled pendulums is the faster one?", "两个相同的耦合单摆，哪个简正模式较快？"),
    k: "opposite",
    reason: t(
      "Moving **oppositely**, the spring adds its pull to gravity: the faster mode.",
      "**反向**运动时弹簧的拉力加在重力上：较快的模式。",
    ),
  },
  {
    q: t("In which normal mode is the coupling spring never stretched?", "在哪个简正模式中耦合弹簧始终不被拉伸？"),
    k: "together",
    reason: t("When the two move **together** the distance between them never changes.", "两者**同向**运动时，它们之间的距离不变。"),
  },
  {
    q: t("Which normal mode has a frequency that does not depend on the coupling spring?", "哪个简正模式的频率与耦合弹簧无关？"),
    k: "together",
    reason: t(
      "The spring is idle when they move **together**, so the frequency is that of either one alone.",
      "两者**同向**运动时弹簧不起作用，所以频率就是单个振子的频率。",
    ),
  },
  {
    q: t("Which normal mode becomes faster when the coupling spring is made stiffer?", "耦合弹簧变硬时，哪个简正模式变快？"),
    k: "opposite",
    reason: t("Only when they move **oppositely** does the spring work.", "只有在**反向**运动时弹簧才起作用。"),
  },
  {
    q: t(
      "For two equal masses, in which normal mode does the centre of mass stay still?",
      "两个相等的质量，在哪个简正模式中质心保持不动？",
    ),
    k: "opposite",
    reason: t("Equal and **opposite** displacements leave the centre of mass where it is.", "大小相等、方向**相反**的位移使质心不动。"),
  },
  {
    q: t(
      "Both masses are pulled $2\\ \\mathrm{cm}$ to the right and released together. Which normal mode is excited?",
      "两个质量都向右拉 $2\\ \\mathrm{cm}$ 后同时释放。激发的是哪个简正模式？",
    ),
    k: "together",
    reason: t(
      "Equal displacements in the same direction are exactly the shape of the mode in which they move **together**.",
      "同方向的相等位移正是**同向**模式的形状。",
    ),
  },
  {
    q: t(
      "The masses are pulled $2\\ \\mathrm{cm}$ apart, one each way, and released together. Which normal mode is excited?",
      "两个质量各向相反方向拉开 $2\\ \\mathrm{cm}$ 后同时释放。激发的是哪个简正模式？",
    ),
    k: "opposite",
    reason: t(
      "Equal and opposite displacements are the shape of the mode in which they move **oppositely**.",
      "大小相等、方向相反的位移正是**反向**模式的形状。",
    ),
  },
  {
    q: t(
      "In the figure, which normal mode has angular frequency $\\sqrt{(k + 2k')/m}$?",
      "图中哪个简正模式的角频率为 $\\sqrt{(k + 2k')/m}$？",
    ),
    k: "opposite",
    reason: t(
      "The $2k'$ comes from the middle spring stretched by both masses moving **oppositely**.",
      "$2k'$ 来自两质量**反向**运动对中间弹簧的拉伸。",
    ),
  },
  {
    q: t("In the figure, which normal mode has angular frequency $\\sqrt{k/m}$?", "图中哪个简正模式的角频率为 $\\sqrt{k/m}$？"),
    k: "together",
    reason: t(
      "Without $k'$, the middle spring is idle: the masses move **together**.",
      "没有 $k'$，中间弹簧不起作用：两质量**同向**运动。",
    ),
  },
  {
    q: t(
      "In which normal mode of two equal coupled masses does the midpoint of the middle spring stay still?",
      "两个相等的耦合质量，在哪个简正模式中中间弹簧的中点保持不动？",
    ),
    k: "opposite",
    reason: t(
      "With **opposite** motion the middle of the spring is a fixed point by symmetry.",
      "**反向**运动时，由对称性，弹簧中点是不动点。",
    ),
  },
  {
    q: t(
      "Two identical tuning forks on one bench share a slow sway of the bench in which they lean the same way. Which normal mode is that?",
      "同一工作台上的两个相同音叉，随着工作台一起缓慢同向倾斜摇摆。这是哪个简正模式？",
    ),
    k: "together",
    reason: t("Leaning the same way, they move **together**.", "同向倾斜，它们**同向**运动。"),
  },
];

const modeKP: KnowledgePointDef = {
  id: "shapes-of-normal-modes",
  title: t("The shapes of normal modes", "简正模式的形状"),
  explanation: t(
    `In a **normal mode** every part of a system oscillates at the same frequency, in step. For two identical coupled oscillators there are two:

- the **symmetric** mode, $x_1 = x_2$: the two move together, the coupling is idle, and the frequency is that of one oscillator alone, the lower one;
- the **antisymmetric** mode, $x_1 = -x_2$: the two move oppositely, the coupling is stretched, and the frequency is higher.

Any motion is a sum of the two modes. Starting in the shape of one mode excites only that mode.

> **Watch out.** The faster mode is the one that stretches the coupling: more restoring force means a higher frequency.`,
    `在**简正模式**中，系统的每一部分都以相同频率同步振动。两个相同的耦合振子有两个：

- **对称**模式，$x_1 = x_2$：两者同向运动，耦合不起作用，频率就是单个振子的频率，较低；
- **反对称**模式，$x_1 = -x_2$：两者反向运动，耦合被拉伸，频率较高。

任何运动都是两个模式的叠加。以某个模式的形状开始，就只激发这个模式。

> **注意。** 较快的模式是拉伸耦合的那个：回复力越大，频率越高。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      modeCategories,
      modeCases,
      t("Ask whether the coupling is stretched in that mode. ✓", "问一问在那个模式中耦合是否被拉伸。✓"),
    ),
};

/** coupledOscillators is the topic of two coupled oscillators: their normal frequencies and the shapes of their normal modes. */
export const coupledOscillators: TopicDef = {
  id: "coupled-oscillators",
  title: t("Coupled Oscillators", "耦合振子"),
  summary: t(
    "Find the normal frequencies √(k/m) and √((k + 2k′)/m) of two coupled masses and of coupled pendulums, and tell the symmetric mode from the antisymmetric one.",
    "求两个耦合质量和耦合单摆的简正频率 √(k/m) 与 √((k + 2k′)/m)，并区分对称模式和反对称模式。",
  ),
  strand: "mechanics",
  prerequisites: ["lagrangian-equations-of-motion"],
  encompasses: [],
  intro: t(
    `Join two pendulums by a spring, set one swinging, and its motion gradually passes to the other and back. The motion looks complicated, but it is the sum of two simple ones.

In each of these normal modes, both pendulums swing at one frequency, either together or oppositely. Molecules, crystals and bridges all vibrate in normal modes.

In this lesson we find the normal modes of two coupled oscillators.`,
    `用弹簧连接两个单摆，让其中一个摆动，它的运动会逐渐传到另一个，再传回来。这种运动看似复杂，其实是两种简单运动之和。

在每个简正模式中，两个单摆以同一频率摆动，要么同向，要么反向。分子、晶体和桥梁都以简正模式振动。

这节课求两个耦合振子的简正模式。`,
  ),
  knowledgePoints: [massKP, pendKP, modeKP],
};

// Normal modes and beats

const beatW1 = 2 * Math.PI * 2;
const beatW2 = 2 * Math.PI * 2.25;
const beatFigure = fig(
  graph({ xMax: 8, xStep: 1, yMin: -1, yMax: 1, yStep: 0.5, xName: "t/s", yName: "x₁/A", xLabelEvery: 2, yLabelEvery: 2 }, [
    {
      kind: "line",
      points: sample((x) => Math.cos(((beatW2 - beatW1) * x) / 2) * Math.cos(((beatW2 + beatW1) * x) / 2), 8, 1600),
      accent: true,
    },
    { kind: "line", points: sample((x) => Math.abs(Math.cos(((beatW2 - beatW1) * x) / 2)), 8, 200), dashed: true },
    { kind: "line", points: sample((x) => -Math.abs(Math.cos(((beatW2 - beatW1) * x) / 2)), 8, 200), dashed: true },
  ]),
  "The displacement of the first of two coupled pendulums against time, after it alone was pulled aside and released. It swings rapidly inside a dashed envelope that shrinks to zero at 2 s, grows back to full size at 4 s, shrinks again at 6 s and is full again at 8 s.",
  "两个耦合单摆中第一个的位移随时间变化，开始时只把它拉开再释放。它在虚线包络内快速摆动，包络在 2 s 时缩为零，4 s 时恢复满幅，6 s 时又缩为零，8 s 时再次满幅。",
);

const beatCases: readonly { m: number; l: number; kc: number }[] = [
  { m: 0.5, l: 1, kc: 0.2 },
  { m: 1, l: 0.5, kc: 0.5 },
  { m: 0.2, l: 2, kc: 0.05 },
  { m: 2, l: 1.5, kc: 0.6 },
  { m: 0.3, l: 0.8, kc: 0.15 },
  { m: 1.5, l: 0.4, kc: 1.2 },
  { m: 0.8, l: 1.2, kc: 0.1 },
  { m: 0.4, l: 0.6, kc: 0.3 },
  { m: 3, l: 2.5, kc: 0.4 },
  { m: 0.25, l: 1, kc: 0.08 },
  { m: 1, l: 3, kc: 0.12 },
  { m: 0.6, l: 0.9, kc: 0.45 },
];

const beatsExplanation = (en: string, zh: string): Text =>
  t(
    `Pull the first of two coupled pendulums aside and release it, the second at rest. That start is half the symmetric mode plus half the antisymmetric one, so

$$x_1 = A\\cos\\frac{\\Delta\\omega\\,t}{2}\\cos\\bar\\omega t, \\qquad x_2 = A\\sin\\frac{\\Delta\\omega\\,t}{2}\\sin\\bar\\omega t,$$

with $\\Delta\\omega = \\omega_2 - \\omega_1$ and $\\bar\\omega = \\tfrac12(\\omega_1 + \\omega_2)$. Each pendulum swings at $\\bar\\omega$ inside a slowly varying envelope: the two **beat**, and the energy passes back and forth between them.

${en}

{{figure 0}}`,
    `把两个耦合单摆中的第一个拉开再释放，第二个静止。这个初始状态是对称模式的一半加反对称模式的一半，所以

$$x_1 = A\\cos\\frac{\\Delta\\omega\\,t}{2}\\cos\\bar\\omega t, \\qquad x_2 = A\\sin\\frac{\\Delta\\omega\\,t}{2}\\sin\\bar\\omega t，$$

其中 $\\Delta\\omega = \\omega_2 - \\omega_1$，$\\bar\\omega = \\tfrac12(\\omega_1 + \\omega_2)$。每个单摆以 $\\bar\\omega$ 在缓慢变化的包络内摆动：两者发生**拍**，能量在它们之间来回传递。

${zh}

{{figure 0}}`,
  );

const beatPeriodKP = quantityKP(
  "beat-period-of-coupled-pendulums",
  t("The beat period of coupled pendulums", "耦合单摆的拍周期"),
  beatsExplanation(
    `The envelope $|\\cos(\\Delta\\omega\\,t/2)|$ returns to full size after the **beat period**

$$T_{\\text{beat}} = \\frac{2\\pi}{\\omega_2 - \\omega_1}.$$

> **Watch out.** The cosine has argument $\\Delta\\omega\\,t/2$, but its absolute value repeats twice as often, so the beat period is $2\\pi/\\Delta\\omega$, not $4\\pi/\\Delta\\omega$.`,
    `包络 $|\\cos(\\Delta\\omega\\,t/2)|$ 经过**拍周期**

$$T_{\\text{拍}} = \\frac{2\\pi}{\\omega_2 - \\omega_1}$$

后恢复满幅。

> **注意。** 余弦的宗量是 $\\Delta\\omega\\,t/2$，但它的绝对值重复得快一倍，所以拍周期是 $2\\pi/\\Delta\\omega$，不是 $4\\pi/\\Delta\\omega$。`,
  ),
  beatCases,
  ({ m, l, kc }) => {
    const w1 = Math.sqrt(g / l);
    const w2 = Math.sqrt(g / l + (2 * kc) / m);
    const T = (2 * Math.PI) / (w2 - w1);
    return {
      prompt: withT(
        t(
          `Two identical pendulums of length $${l}\\ \\mathrm{m}$ with bobs of $${m}\\ \\mathrm{kg}$ are joined by a weak spring of stiffness $${kc}\\ \\mathrm{N/m}$. One is pulled aside and released. How long does it take for its swing to die away and come back to full size?`,
          `两个相同的单摆，摆长 $${l}\\ \\mathrm{m}$，摆球质量 $${m}\\ \\mathrm{kg}$，用劲度系数 $${kc}\\ \\mathrm{N/m}$ 的弱弹簧相连。把其中一个拉开后释放。它的摆动消失又恢复到满幅需要多长时间？`,
        ),
        takeG,
      ),
      answer: T,
      unit: "s",
      mistakes: [
        miss(
          T / 2,
          "That is the time for the swing to pass to the other pendulum; coming back takes twice as long.",
          "这是摆动传到另一个单摆所需的时间；传回来要两倍长。",
        ),
        miss(2 * T, "The envelope |cos(Δωt/2)| repeats every 2π/Δω.", "包络 |cos(Δωt/2)| 每隔 2π/Δω 重复一次。"),
        miss((2 * Math.PI) / w1, "That is the period of a single swing, not of the beat.", "这是单次摆动的周期，不是拍的周期。"),
      ],
      reason: t(
        `$\\omega_1 = \\sqrt{g/l} = ${qv(w1, "rad/s")}$ and $\\omega_2 = \\sqrt{g/l + 2k'/m} = ${qv(w2, "rad/s")}$, so $\\Delta\\omega = ${qv(w2 - w1, "rad/s")}$ and $T_{\\text{beat}} = 2\\pi/\\Delta\\omega = ${qv(T, "s")}$.`,
        `$\\omega_1 = \\sqrt{g/l} = ${qv(w1, "rad/s")}$，$\\omega_2 = \\sqrt{g/l + 2k'/m} = ${qv(w2, "rad/s")}$，所以 $\\Delta\\omega = ${qv(w2 - w1, "rad/s")}$，$T_{\\text{拍}} = 2\\pi/\\Delta\\omega = ${qv(T, "s")}$。`,
      ),
      check: t(
        `A weak spring makes $\\Delta\\omega$ small, so the beat lasts many swings: here about $${sh(T / ((2 * Math.PI) / ((w1 + w2) / 2)), 2)}$ swings of period $${qv((4 * Math.PI) / (w1 + w2), "s")}$. ✓`,
        `弱弹簧使 $\\Delta\\omega$ 很小，所以一个拍包含许多次摆动：这里约 $${sh(T / ((2 * Math.PI) / ((w1 + w2) / 2)), 2)}$ 次，每次周期 $${qv((4 * Math.PI) / (w1 + w2), "s")}$。✓`,
      ),
    };
  },
  [beatFigure],
);

const transferKP = quantityKP(
  "time-for-energy-to-pass-between-pendulums",
  t("The time for energy to pass between coupled pendulums", "耦合单摆之间能量转移的时间"),
  beatsExplanation(
    `The first pendulum comes to rest, and all the energy is in the second, when $\\cos(\\Delta\\omega\\,t/2) = 0$, first at

$$t = \\frac{\\pi}{\\omega_2 - \\omega_1},$$

half a beat period.

> **Watch out.** The transfer takes half a beat period: by the full beat period the energy has come back.`,
    `当 $\\cos(\\Delta\\omega\\,t/2) = 0$ 时，第一个单摆静止，能量全部在第二个中，第一次发生在

$$t = \\frac{\\pi}{\\omega_2 - \\omega_1}，$$

即半个拍周期。

> **注意。** 转移只需半个拍周期：到一个完整的拍周期时，能量已经传回来了。`,
  ),
  beatCases,
  ({ m, l, kc }) => {
    const w1 = Math.sqrt(g / l);
    const w2 = Math.sqrt(g / l + (2 * kc) / m);
    const tt = Math.PI / (w2 - w1);
    return {
      prompt: withT(
        t(
          `Two identical pendulums of length $${l}\\ \\mathrm{m}$ with bobs of $${m}\\ \\mathrm{kg}$ are joined by a weak spring of stiffness $${kc}\\ \\mathrm{N/m}$. One is pulled aside and released, the other at rest. How long until the first stops and the second swings fully?`,
          `两个相同的单摆，摆长 $${l}\\ \\mathrm{m}$，摆球质量 $${m}\\ \\mathrm{kg}$，用劲度系数 $${kc}\\ \\mathrm{N/m}$ 的弱弹簧相连。把一个拉开后释放，另一个静止。经过多长时间第一个停下、第二个满幅摆动？`,
        ),
        takeG,
      ),
      answer: tt,
      unit: "s",
      mistakes: [
        miss(2 * tt, "That is the full beat period; the transfer takes half of it.", "这是整个拍周期；转移只需一半。"),
        miss(tt / 2, "The first pendulum stops when Δωt/2 = π/2, so t = π/Δω.", "Δωt/2 = π/2 时第一个单摆停下，所以 t = π/Δω。"),
      ],
      reason: t(
        `$\\omega_1 = ${qv(w1, "rad/s")}$ and $\\omega_2 = \\sqrt{g/l + 2k'/m} = ${qv(w2, "rad/s")}$, so $t = \\dfrac{\\pi}{\\omega_2 - \\omega_1} = \\dfrac{\\pi}{${sh(w2 - w1)}} = ${qv(tt, "s")}$.`,
        `$\\omega_1 = ${qv(w1, "rad/s")}$，$\\omega_2 = \\sqrt{g/l + 2k'/m} = ${qv(w2, "rad/s")}$，所以 $t = \\dfrac{\\pi}{\\omega_2 - \\omega_1} = \\dfrac{\\pi}{${sh(w2 - w1)}} = ${qv(tt, "s")}$。`,
      ),
      check: t(
        `At this time $\\sin(\\Delta\\omega\\,t/2) = \\sin(\\pi/2) = 1$: the second pendulum has the full amplitude $A$. ✓`,
        `此时 $\\sin(\\Delta\\omega\\,t/2) = \\sin(\\pi/2) = 1$：第二个单摆达到满振幅 $A$。✓`,
      ),
    };
  },
  [beatFigure],
);

const envCases: readonly { w1: number; w2: number; A: number; time: number; second: boolean }[] = [
  { w1: 3.13, w2: 3.33, A: 10, time: 5, second: false },
  { w1: 4.43, w2: 4.6, A: 8, time: 12, second: true },
  { w1: 2.21, w2: 2.35, A: 6, time: 8, second: false },
  { w1: 3.5, w2: 3.8, A: 5, time: 4, second: true },
  { w1: 2.56, w2: 2.7, A: 12, time: 15, second: false },
  { w1: 4.95, w2: 5.2, A: 4, time: 6, second: true },
  { w1: 2.86, w2: 2.96, A: 9, time: 20, second: false },
  { w1: 4.04, w2: 4.3, A: 7, time: 3, second: true },
  { w1: 1.98, w2: 2.1, A: 15, time: 10, second: false },
  { w1: 3.13, w2: 3.25, A: 5, time: 18, second: true },
  { w1: 1.81, w2: 1.9, A: 10, time: 25, second: false },
  { w1: 4.2, w2: 4.5, A: 6, time: 9, second: true },
];

const envKP = quantityKP(
  "amplitude-during-beats",
  t("The amplitude during beats", "拍中的振幅"),
  beatsExplanation(
    `At time $t$ the amplitudes of the two swings are the envelopes

$$A_1 = A\\left|\\cos\\frac{\\Delta\\omega\\,t}{2}\\right|, \\qquad A_2 = A\\left|\\sin\\frac{\\Delta\\omega\\,t}{2}\\right|,$$

and since $A_1^2 + A_2^2 = A^2$ the total energy stays the same.

> **Watch out.** The pendulum that was pulled aside follows the cosine and starts at full size; the one that started at rest follows the sine. Work the angle $\\Delta\\omega\\,t/2$ in radians.`,
    `在时刻 $t$，两个摆动的振幅就是包络

$$A_1 = A\\left|\\cos\\frac{\\Delta\\omega\\,t}{2}\\right|, \\qquad A_2 = A\\left|\\sin\\frac{\\Delta\\omega\\,t}{2}\\right|，$$

由于 $A_1^2 + A_2^2 = A^2$，总能量保持不变。

> **注意。** 被拉开的那个单摆遵循余弦，从满幅开始；开始时静止的那个遵循正弦。角 $\\Delta\\omega\\,t/2$ 要用弧度计算。`,
  ),
  envCases,
  ({ w1, w2, A, time, second }) => {
    const ph = ((w2 - w1) * time) / 2;
    const a1 = A * Math.abs(Math.cos(ph));
    const a2 = A * Math.abs(Math.sin(ph));
    const v = second ? a2 : a1;
    return {
      prompt: t(
        `Two coupled pendulums have normal angular frequencies $${w1}$ and $${w2}\\ \\mathrm{rad/s}$. The first is pulled aside $${A}\\ \\mathrm{cm}$ and released, the second at rest. Find the amplitude of the ${second ? "second" : "first"} pendulum's swing $${time}\\ \\mathrm{s}$ later.`,
        `两个耦合单摆的简正角频率为 $${w1}$ 和 $${w2}\\ \\mathrm{rad/s}$。把第一个拉开 $${A}\\ \\mathrm{cm}$ 后释放，第二个静止。求 $${time}\\ \\mathrm{s}$ 后${second ? "第二个" : "第一个"}单摆的摆动振幅。`,
      ),
      answer: v,
      unit: "cm",
      mistakes: [
        miss(
          second ? a1 : a2,
          `That is the ${second ? "first" : "second"} pendulum: the one pulled aside follows the cosine.`,
          `这是${second ? "第一个" : "第二个"}单摆：被拉开的那个遵循余弦。`,
        ),
        miss(
          A * Math.abs(second ? Math.sin(2 * ph) : Math.cos(2 * ph)),
          "The envelope has argument Δωt/2: keep the half.",
          "包络的宗量是 Δωt/2：要保留一半。",
        ),
      ],
      reason: t(
        `$\\dfrac{\\Delta\\omega\\,t}{2} = \\dfrac{(${w2} - ${w1}) \\times ${time}}{2} = ${sh(ph)}\\ \\mathrm{rad}$, so $A_${second ? "2" : "1"} = ${A}\\left|\\${second ? "sin" : "cos"}(${sh(ph)})\\right| = ${qv(v, "cm")}$.`,
        `$\\dfrac{\\Delta\\omega\\,t}{2} = \\dfrac{(${w2} - ${w1}) \\times ${time}}{2} = ${sh(ph)}\\ \\mathrm{rad}$，所以 $A_${second ? "2" : "1"} = ${A}\\left|\\${second ? "sin" : "cos"}(${sh(ph)})\\right| = ${qv(v, "cm")}$。`,
      ),
      check: t(
        `The other pendulum has $${qv(second ? a1 : a2, "cm")}$, and $${sh(a1)}^2 + ${sh(a2)}^2 = ${sh(a1 * a1 + a2 * a2)} = ${A}^2$: the energy is shared, not lost. ✓`,
        `另一个单摆的振幅为 $${qv(second ? a1 : a2, "cm")}$，$${sh(a1)}^2 + ${sh(a2)}^2 = ${sh(a1 * a1 + a2 * a2)} = ${A}^2$：能量被分享，没有损失。✓`,
      ),
    };
  },
  [beatFigure],
);

/** normalModesAndBeats is the topic of beats between coupled oscillators: the beat period, the transfer of energy and the envelopes. */
export const normalModesAndBeats: TopicDef = {
  id: "normal-modes-and-beats",
  title: t("Normal Modes and Beats", "简正模式与拍"),
  summary: t(
    "Treat the swing of one coupled pendulum as a sum of normal modes, and find the beat period 2π/Δω, the time π/Δω for the energy to pass over and the amplitudes during beats.",
    "把一个耦合单摆的摆动看作简正模式之和，求拍周期 2π/Δω、能量转移所需时间 π/Δω 以及拍中的振幅。",
  ),
  strand: "mechanics",
  prerequisites: ["coupled-oscillators"],
  encompasses: [{ topic: "coupled-oscillators", weight: 0.2 }],
  intro: t(
    `Set one of two weakly coupled pendulums swinging. Slowly its swing fades while the other's grows, until the first stands still; then the energy flows back.

This is beating: two normal modes of nearly equal frequency drift in and out of step. The same arithmetic explains the throb of two nearly matched guitar strings.

In this lesson we find how fast the energy passes back and forth.`,
    `让两个弱耦合单摆中的一个摆动。它的摆动慢慢减弱，另一个的摆动逐渐增强，直到第一个完全静止；然后能量又流回来。

这就是拍：两个频率相近的简正模式时而同步、时而错开。同样的计算也解释了两根音调相近的吉他弦发出的起伏声。

这节课求能量来回传递的快慢。`,
  ),
  knowledgePoints: [beatPeriodKP, transferKP, envKP],
};

// A chain of masses

const dispersionFigure = fig(
  graph({ xMax: 1, xStep: 0.25, yMin: 0, yMax: 1.2, yStep: 0.25, xName: "qa/π", yName: "ω/ωₘₐₓ", xLabelEvery: 2, yLabelEvery: 4 }, [
    { kind: "line", points: sample((x) => Math.sin((Math.PI * x) / 2), 1, 200), accent: true },
    { kind: "line", points: sample((x) => (Math.PI * x) / 2, 0.75, 20), dashed: true },
    { kind: "point", at: [1, 1] },
    { kind: "label", at: [0.62, 1.05], text: "ω = vq", dir: "w" },
  ]),
  "The dispersion relation of a chain of masses: angular frequency, as a fraction of its greatest value, against qa/π. The curve rises along a dashed straight line ω = vq for long waves, then bends over and levels off at its greatest value at qa = π.",
  "质量链的色散关系：角频率（以最大值的分数表示）随 qa/π 变化。对长波，曲线沿虚线直线 ω = vq 上升，然后弯曲，在 qa = π 处达到最大值并变平。",
);

const chainCases: readonly { m: number; k: number; a: number; lam: number }[] = [
  { m: 0.1, k: 40, a: 0.05, lam: 0.4 },
  { m: 0.5, k: 200, a: 0.1, lam: 0.3 },
  { m: 0.02, k: 8, a: 0.02, lam: 0.1 },
  { m: 1, k: 100, a: 0.2, lam: 1.6 },
  { m: 0.2, k: 50, a: 0.05, lam: 0.12 },
  { m: 0.05, k: 20, a: 0.03, lam: 0.06 },
  { m: 2, k: 800, a: 0.25, lam: 1 },
  { m: 0.3, k: 30, a: 0.1, lam: 0.25 },
  { m: 0.08, k: 18, a: 0.04, lam: 0.5 },
  { m: 0.4, k: 160, a: 0.08, lam: 0.2 },
  { m: 1.5, k: 600, a: 0.15, lam: 0.45 },
  { m: 0.01, k: 4, a: 0.01, lam: 0.025 },
];

const chainKP = quantityKP(
  "frequency-of-a-wave-on-a-chain",
  t("The frequency of a wave on a chain of masses", "质量链上波的频率"),
  t(
    `A long chain of masses $m$, spaced $a$ apart and joined by springs $k$, obeys $m\\ddot x_n = k(x_{n+1} - 2x_n + x_{n-1})$. A wave $x_n = A\\cos(qna - \\omega t)$, with wave number $q = 2\\pi/\\lambda$, solves it when

$$\\omega = 2\\sqrt{\\frac{k}{m}}\\left|\\sin\\frac{qa}{2}\\right|.$$

This **dispersion relation** is not a straight line: waves of different wavelengths travel at different speeds. For long waves, $qa \\ll 1$, it is nearly linear, $\\omega \\approx a\\sqrt{k/m}\\,q$, like a continuous string.

{{figure 0}}

> **Watch out.** The angle is $qa/2 = \\pi a/\\lambda$ in radians; and the factor in front is $2\\sqrt{k/m}$, not $\\sqrt{k/m}$.`,
    `一条长质量链，质量 $m$，间距 $a$，用劲度为 $k$ 的弹簧相连，满足 $m\\ddot x_n = k(x_{n+1} - 2x_n + x_{n-1})$。波 $x_n = A\\cos(qna - \\omega t)$（波数 $q = 2\\pi/\\lambda$）是它的解，条件是

$$\\omega = 2\\sqrt{\\frac{k}{m}}\\left|\\sin\\frac{qa}{2}\\right|。$$

这一**色散关系**不是直线：不同波长的波传播速度不同。对长波，$qa \\ll 1$，它近似为线性，$\\omega \\approx a\\sqrt{k/m}\\,q$，与连续的弦相同。

{{figure 0}}

> **注意。** 角是 $qa/2 = \\pi a/\\lambda$，用弧度；前面的因子是 $2\\sqrt{k/m}$，不是 $\\sqrt{k/m}$。`,
  ),
  chainCases,
  ({ m, k, a, lam }) => {
    const w0 = Math.sqrt(k / m);
    const ang = (Math.PI * a) / lam;
    const w = 2 * w0 * Math.sin(ang);
    return {
      prompt: t(
        `A chain of masses of $${m}\\ \\mathrm{kg}$ each, spaced $${a}\\ \\mathrm{m}$ apart, is joined by springs of stiffness $${k}\\ \\mathrm{N/m}$. Find the angular frequency of a wave of wavelength $${lam}\\ \\mathrm{m}$ on it.`,
        `一条质量链，每个质量 $${m}\\ \\mathrm{kg}$，间距 $${a}\\ \\mathrm{m}$，用劲度系数 $${k}\\ \\mathrm{N/m}$ 的弹簧相连。求其上波长为 $${lam}\\ \\mathrm{m}$ 的波的角频率。`,
      ),
      answer: w,
      unit: "rad/s",
      mistakes: [
        miss(
          w0 * ((2 * Math.PI) / lam) * a,
          "ω = a√(k/m)·q holds only for long waves; use 2√(k/m)|sin(qa/2)|.",
          "ω = a√(k/m)·q 只对长波成立；要用 2√(k/m)|sin(qa/2)|。",
        ),
        miss(w0 * Math.sin(ang), "The factor in front is 2√(k/m).", "前面的因子是 2√(k/m)。"),
        miss(2 * w0 * Math.abs(Math.sin(2 * ang)), "The angle is qa/2 = πa/λ, not qa.", "角是 qa/2 = πa/λ，不是 qa。"),
      ],
      reason: t(
        `$\\sqrt{k/m} = ${qv(w0, "rad/s")}$ and $\\dfrac{qa}{2} = \\dfrac{\\pi a}{\\lambda} = \\dfrac{\\pi \\times ${a}}{${lam}} = ${sh(ang)}\\ \\mathrm{rad}$, so $\\omega = 2 \\times ${sh(w0)} \\times \\sin(${sh(ang)}) = ${qv(w, "rad/s")}$.`,
        `$\\sqrt{k/m} = ${qv(w0, "rad/s")}$，$\\dfrac{qa}{2} = \\dfrac{\\pi a}{\\lambda} = \\dfrac{\\pi \\times ${a}}{${lam}} = ${sh(ang)}\\ \\mathrm{rad}$，所以 $\\omega = 2 \\times ${sh(w0)} \\times \\sin(${sh(ang)}) = ${qv(w, "rad/s")}$。`,
      ),
      check: t(
        `It is below both the greatest frequency $2\\sqrt{k/m} = ${qv(2 * w0, "rad/s")}$ and the long-wave line $a\\sqrt{k/m}\\,q = ${qv(w0 * ((2 * Math.PI) / lam) * a, "rad/s")}$, as the curve bends below the line. ✓`,
        `它低于最大频率 $2\\sqrt{k/m} = ${qv(2 * w0, "rad/s")}$，也低于长波直线 $a\\sqrt{k/m}\\,q = ${qv(w0 * ((2 * Math.PI) / lam) * a, "rad/s")}$，因为曲线弯到直线下方。✓`,
      ),
    };
  },
  [dispersionFigure],
);

const cutoffCases: readonly { m: number; k: number }[] = [
  { m: 0.1, k: 40 },
  { m: 0.5, k: 200 },
  { m: 0.02, k: 8 },
  { m: 1, k: 100 },
  { m: 0.2, k: 50 },
  { m: 0.05, k: 20 },
  { m: 2, k: 800 },
  { m: 0.3, k: 30 },
  { m: 0.08, k: 18 },
  { m: 0.4, k: 160 },
  { m: 1.5, k: 600 },
  { m: 0.01, k: 4 },
];

const cutoffKP = quantityKP(
  "highest-frequency-of-a-chain",
  t("The highest frequency of a chain of masses", "质量链的最高频率"),
  t(
    `Since $|\\sin(qa/2)| \\le 1$, a chain of masses carries waves only up to the **cutoff**

$$\\omega_{\\max} = 2\\sqrt{\\frac{k}{m}}, \\qquad f_{\\max} = \\frac{\\omega_{\\max}}{2\\pi} = \\frac{1}{\\pi}\\sqrt{\\frac{k}{m}},$$

reached at $qa = \\pi$, wavelength $\\lambda = 2a$, where neighbouring masses move exactly oppositely. Driven faster than this, the chain does not carry a wave: the motion dies away within a few masses.

> **Watch out.** Convert carefully: $f = \\omega/2\\pi$, so $f_{\\max} = \\sqrt{k/m}/\\pi$, not $\\sqrt{k/m}/2\\pi$.`,
    `由于 $|\\sin(qa/2)| \\le 1$，质量链只能传播频率不超过**截止频率**的波：

$$\\omega_{\\max} = 2\\sqrt{\\frac{k}{m}}, \\qquad f_{\\max} = \\frac{\\omega_{\\max}}{2\\pi} = \\frac{1}{\\pi}\\sqrt{\\frac{k}{m}}，$$

在 $qa = \\pi$、即波长 $\\lambda = 2a$ 处达到，此时相邻质量恰好反向运动。驱动得更快时，链不能传播波：运动在几个质量之内就衰减了。

> **注意。** 换算要小心：$f = \\omega/2\\pi$，所以 $f_{\\max} = \\sqrt{k/m}/\\pi$，不是 $\\sqrt{k/m}/2\\pi$。`,
  ),
  cutoffCases,
  ({ m, k }) => {
    const w0 = Math.sqrt(k / m);
    const f = w0 / Math.PI;
    return {
      prompt: t(
        `A chain of masses of $${m}\\ \\mathrm{kg}$ each is joined by springs of stiffness $${k}\\ \\mathrm{N/m}$. What is the highest frequency, in hertz, of a wave it can carry?`,
        `一条质量链，每个质量 $${m}\\ \\mathrm{kg}$，用劲度系数 $${k}\\ \\mathrm{N/m}$ 的弹簧相连。它能传播的波的最高频率是多少赫兹？`,
      ),
      answer: f,
      unit: "Hz",
      mistakes: [
        miss(
          w0 / (2 * Math.PI),
          "The greatest angular frequency is 2√(k/m), so f_max = √(k/m)/π.",
          "最大角频率是 2√(k/m)，所以 f_max = √(k/m)/π。",
        ),
        miss(2 * w0, "That is ω_max in rad/s; divide by 2π for hertz.", "这是以 rad/s 为单位的 ω_max；除以 2π 得赫兹。"),
      ],
      reason: t(
        `$\\omega_{\\max} = 2\\sqrt{k/m} = 2\\sqrt{${k}/${m}} = ${qv(2 * w0, "rad/s")}$, so $f_{\\max} = \\omega_{\\max}/2\\pi = ${qv(f, "Hz")}$.`,
        `$\\omega_{\\max} = 2\\sqrt{k/m} = 2\\sqrt{${k}/${m}} = ${qv(2 * w0, "rad/s")}$，所以 $f_{\\max} = \\omega_{\\max}/2\\pi = ${qv(f, "Hz")}$。`,
      ),
      check: t(
        `It is twice the frequency $\\sqrt{k/m}/2\\pi = ${qv(w0 / (2 * Math.PI), "Hz")}$ of one mass on one spring, because at the cutoff each mass is pulled by two stretched springs. ✓`,
        `它是一个质量挂一个弹簧时频率 $\\sqrt{k/m}/2\\pi = ${qv(w0 / (2 * Math.PI), "Hz")}$ 的两倍，因为在截止频率处每个质量受两根被拉伸的弹簧作用。✓`,
      ),
    };
  },
);

const longCases: readonly { m: number; k: number; a: number }[] = [
  { m: 0.1, k: 40, a: 0.05 },
  { m: 0.5, k: 200, a: 0.1 },
  { m: 0.02, k: 8, a: 0.02 },
  { m: 1, k: 100, a: 0.2 },
  { m: 0.2, k: 50, a: 0.05 },
  { m: 0.05, k: 20, a: 0.03 },
  { m: 2, k: 800, a: 0.25 },
  { m: 0.3, k: 30, a: 0.1 },
  { m: 0.08, k: 18, a: 0.04 },
  { m: 0.4, k: 160, a: 0.08 },
  { m: 1.5, k: 600, a: 0.15 },
  { m: 0.01, k: 4, a: 0.01 },
];

const longKP = quantityKP(
  "speed-of-long-waves-on-a-chain",
  t("The speed of long waves on a chain of masses", "质量链上长波的速度"),
  t(
    `For wavelengths much longer than the spacing, $\\sin(qa/2) \\approx qa/2$ and the dispersion relation becomes $\\omega = vq$ with

$$v = a\\sqrt{\\frac{k}{m}}.$$

All long waves travel at this one speed, as on a continuous string: with mass per length $\\mu = m/a$ and tension-like stiffness $ka$, $v = \\sqrt{ka/\\mu}$ is the same thing. Shorter waves travel more slowly, and at the cutoff they do not travel at all.

> **Watch out.** $\\sqrt{k/m}$ is an angular frequency in rad/s; multiply by the spacing $a$ to get a speed in m/s.`,
    `当波长远大于间距时，$\\sin(qa/2) \\approx qa/2$，色散关系变为 $\\omega = vq$，其中

$$v = a\\sqrt{\\frac{k}{m}}。$$

所有长波都以这一速度传播，与连续的弦相同：线密度 $\\mu = m/a$，类似张力的劲度为 $ka$，$v = \\sqrt{ka/\\mu}$ 是同一回事。较短的波传播得较慢，在截止频率处根本不传播。

> **注意。** $\\sqrt{k/m}$ 是以 rad/s 为单位的角频率；乘以间距 $a$ 才得到以 m/s 为单位的速度。`,
  ),
  longCases,
  ({ m, k, a }) => {
    const v = a * Math.sqrt(k / m);
    return {
      prompt: t(
        `A chain of masses of $${m}\\ \\mathrm{kg}$ each, spaced $${a}\\ \\mathrm{m}$ apart, is joined by springs of stiffness $${k}\\ \\mathrm{N/m}$. How fast do waves much longer than the spacing travel along it?`,
        `一条质量链，每个质量 $${m}\\ \\mathrm{kg}$，间距 $${a}\\ \\mathrm{m}$，用劲度系数 $${k}\\ \\mathrm{N/m}$ 的弹簧相连。远长于间距的波沿它传播的速度是多少？`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        miss(Math.sqrt(k / m), "√(k/m) is in rad/s; multiply by the spacing a.", "√(k/m) 的单位是 rad/s；要乘以间距 a。"),
        miss(2 * v, "For long waves sin(qa/2) ≈ qa/2, and the 2 cancels: v = a√(k/m).", "对长波 sin(qa/2) ≈ qa/2，2 被消去：v = a√(k/m)。"),
        miss(a * Math.sqrt(m / k), "Stiffer springs make faster waves: √(k/m), not √(m/k).", "弹簧越硬波越快：是 √(k/m)，不是 √(m/k)。"),
      ],
      reason: t(
        `$v = a\\sqrt{k/m} = ${a} \\times \\sqrt{${k}/${m}} = ${a} \\times ${sh(Math.sqrt(k / m))} = ${qv(v, "m/s")}$.`,
        `$v = a\\sqrt{k/m} = ${a} \\times \\sqrt{${k}/${m}} = ${a} \\times ${sh(Math.sqrt(k / m))} = ${qv(v, "m/s")}$。`,
      ),
      check: t(
        `As a string: $\\mu = m/a = ${qv(m / a, "kg/m")}$ and stiffness $ka = ${qv(k * a, "N")}$, so $\\sqrt{ka/\\mu} = ${sh(Math.sqrt((k * a) / (m / a)))}\\ \\mathrm{m/s}$, the same. ✓`,
        `看作弦：$\\mu = m/a = ${qv(m / a, "kg/m")}$，劲度 $ka = ${qv(k * a, "N")}$，所以 $\\sqrt{ka/\\mu} = ${sh(Math.sqrt((k * a) / (m / a)))}\\ \\mathrm{m/s}$，相同。✓`,
      ),
    };
  },
);

/** chainOfMasses is the topic of waves on a chain of masses and springs: the dispersion relation, its cutoff and the speed of long waves. */
export const chainOfMasses: TopicDef = {
  id: "chain-of-masses",
  title: t("Waves on a Chain of Masses", "质量链上的波"),
  summary: t(
    "Use the dispersion relation ω = 2√(k/m)|sin(qa/2)| of a chain of masses and springs, find its cutoff frequency, and the speed a√(k/m) of long waves.",
    "使用质量弹簧链的色散关系 ω = 2√(k/m)|sin(qa/2)|，求它的截止频率以及长波的速度 a√(k/m)。",
  ),
  strand: "mechanics",
  prerequisites: ["coupled-oscillators", "wave-speed-on-a-string"],
  encompasses: [],
  intro: t(
    `Couple not two oscillators but a long row of them, and a disturbance at one end travels down the row as a wave. A crystal, with atoms joined by springy bonds, is such a chain.

Because the chain is made of separate masses, it does not behave quite like a string: short waves travel slowly, and above a certain frequency no wave travels at all.

In this lesson we work with the dispersion relation of a chain of masses.`,
    `耦合的不是两个振子，而是一长排振子时，一端的扰动会以波的形式沿这一排传播。原子之间以弹性键相连的晶体就是这样的链。

由于链由分立的质量组成，它的行为与弦不完全相同：短波传播得慢，高于某个频率时根本没有波传播。

这节课研究质量链的色散关系。`,
  ),
  knowledgePoints: [chainKP, cutoffKP, longKP],
};

// The inertia tensor

/** massList writes a list of point masses in the xy plane in both languages. */
const massList = (ms: readonly (readonly [number, number, number])[]): Text => {
  const en = ms.map(([m, x, y]) => `$${m}\\ \\mathrm{kg}$ at $(${x}, ${y})\\ \\mathrm{m}$`);
  const zh = ms.map(([m, x, y]) => `$(${x}, ${y})\\ \\mathrm{m}$ 处的 $${m}\\ \\mathrm{kg}$`);
  return t(`${en.slice(0, -1).join(", ")} and ${en[en.length - 1]}`, zh.join("、"));
};

const productCases: readonly (readonly (readonly [number, number, number])[])[] = [
  [
    [2, 1, 2],
    [3, -1, 1],
  ],
  [
    [1, 2, 3],
    [1, -2, -3],
    [2, 1, -1],
  ],
  [
    [0.5, 4, 2],
    [1.5, 2, -2],
  ],
  [
    [4, 0.5, 0.5],
    [2, -1, 2],
    [1, 3, 0],
  ],
  [
    [3, 2, 2],
    [3, -2, 2],
  ],
  [
    [1, 1, 1],
    [2, 2, 1],
    [3, 3, 1],
  ],
  [
    [0.2, 5, -3],
    [0.8, -1, -2],
  ],
  [
    [2, -1, -1],
    [2, 1, 1],
    [1, 2, -2],
  ],
  [
    [5, 0.4, 0.6],
    [5, 0.6, -0.4],
  ],
  [
    [1, 3, 2],
    [2, -2, 1],
    [1, 0, 4],
  ],
  [
    [6, 0.5, 1],
    [2, -1.5, 1],
  ],
  [
    [1, 2, 2],
    [1, -2, 2],
    [1, 0, -3],
  ],
];

const productKP = quantityKP(
  "product-of-inertia",
  t("A product of inertia", "惯性积"),
  t(
    `For rotation about an axis that is not special, the angular momentum is not parallel to $\\boldsymbol\\omega$: $\\mathbf L = \\mathsf I\\boldsymbol\\omega$, with the **inertia tensor**

$$\\mathsf I = \\begin{pmatrix} I_{xx} & I_{xy} & I_{xz} \\\\ I_{yx} & I_{yy} & I_{yz} \\\\ I_{zx} & I_{zy} & I_{zz} \\end{pmatrix}.$$

Its diagonal entries are the moments of inertia, such as $I_{xx} = \\sum m(y^2 + z^2)$. The off-diagonal entries are the **products of inertia**,

$$I_{xy} = I_{yx} = -\\sum m\\,xy,$$

and similarly for the other pairs. They vanish when the body is symmetric about the axes.

> **Watch out.** The product of inertia carries a minus sign: masses in the first and third quadrants make $I_{xy}$ negative.`,
    `绕非特殊轴转动时，角动量与 $\\boldsymbol\\omega$ 不平行：$\\mathbf L = \\mathsf I\\boldsymbol\\omega$，其中**惯性张量**为

$$\\mathsf I = \\begin{pmatrix} I_{xx} & I_{xy} & I_{xz} \\\\ I_{yx} & I_{yy} & I_{yz} \\\\ I_{zx} & I_{zy} & I_{zz} \\end{pmatrix}。$$

对角元是转动惯量，例如 $I_{xx} = \\sum m(y^2 + z^2)$。非对角元是**惯性积**，

$$I_{xy} = I_{yx} = -\\sum m\\,xy，$$

其余各对类似。物体关于坐标轴对称时它们为零。

> **注意。** 惯性积带负号：位于第一、三象限的质量使 $I_{xy}$ 为负。`,
  ),
  productCases,
  (ms) => {
    const sum = ms.reduce((s, [m, x, y]) => s + m * x * y, 0);
    const izz = ms.reduce((s, [m, x, y]) => s + m * (x * x + y * y), 0);
    const terms = ms.map(([m, x, y]) => `${m} \\times (${x}) \\times (${y})`).join(" + ");
    return {
      prompt: t(
        `A rigid body is made of point masses in the $xy$ plane: ${massList(ms).en}. Find the product of inertia $I_{xy}$.`,
        `刚体由 $xy$ 平面内的质点组成：${massList(ms)["zh-CN"]}。求惯性积 $I_{xy}$。`,
      ),
      answer: -sum,
      unit: "kg·m^2",
      mistakes: [
        miss(sum, "I_xy = −Σmxy: keep the minus sign.", "I_xy = −Σmxy：要保留负号。"),
        miss(izz, "That is the moment of inertia I_zz = Σm(x² + y²), a diagonal entry.", "这是对角元 I_zz = Σm(x² + y²)。"),
      ],
      reason: t(
        `$\\sum m\\,xy = ${terms} = ${sh(sum)}\\ \\mathrm{kg{\\cdot}m^2}$, so $I_{xy} = -\\sum m\\,xy = ${qv(-sum, "kg·m^2")}$.`,
        `$\\sum m\\,xy = ${terms} = ${sh(sum)}\\ \\mathrm{kg{\\cdot}m^2}$，所以 $I_{xy} = -\\sum m\\,xy = ${qv(-sum, "kg·m^2")}$。`,
      ),
      check: t(
        `${sum === 0 ? "The contributions cancel: the body is balanced about the axes." : `The sign: the masses weigh more toward the ${sum > 0 ? "first and third" : "second and fourth"} quadrants, so $I_{xy}$ is ${sum > 0 ? "negative" : "positive"}.`} ✓`,
        `${sum === 0 ? "各项贡献相互抵消：物体关于坐标轴平衡。" : `符号：质量更多地分布在第${sum > 0 ? "一、三" : "二、四"}象限，所以 $I_{xy}$ 为${sum > 0 ? "负" : "正"}。`}✓`,
      ),
    };
  },
);

const principalCases: readonly { ixx: number; iyy: number; ixy: number; big: boolean }[] = [
  { ixx: 4, iyy: 2, ixy: -1, big: true },
  { ixx: 5, iyy: 5, ixy: 2, big: false },
  { ixx: 3, iyy: 1, ixy: 1, big: true },
  { ixx: 10, iyy: 6, ixy: -3, big: false },
  { ixx: 2, iyy: 8, ixy: 4, big: true },
  { ixx: 0.6, iyy: 0.4, ixy: -0.2, big: false },
  { ixx: 7, iyy: 3, ixy: 2, big: true },
  { ixx: 1.2, iyy: 1.8, ixy: -0.4, big: false },
  { ixx: 9, iyy: 9, ixy: -4, big: true },
  { ixx: 0.5, iyy: 2.5, ixy: 1, big: false },
  { ixx: 6, iyy: 4, ixy: 2.5, big: true },
  { ixx: 12, iyy: 5, ixy: -6, big: false },
];

const principalKP = quantityKP(
  "principal-moments-of-a-flat-body",
  t("The principal moments of a flat body", "平板物体的主转动惯量"),
  t(
    `The inertia tensor is symmetric, so it can always be made diagonal by turning the axes. The new axes are the **principal axes** and the diagonal entries the **principal moments**: about a principal axis, $\\mathbf L$ is parallel to $\\boldsymbol\\omega$.

For a flat body in the $xy$ plane the in-plane part is a $2 \\times 2$ matrix, whose eigenvalues are

$$I_{\\pm} = \\frac{I_{xx} + I_{yy}}{2} \\pm \\sqrt{\\left(\\frac{I_{xx} - I_{yy}}{2}\\right)^2 + I_{xy}^2}.$$

The third principal axis is the normal $z$, with $I_{zz} = I_{xx} + I_{yy}$.

> **Watch out.** The principal moments are not the diagonal entries $I_{xx}$ and $I_{yy}$ unless $I_{xy} = 0$: the larger one exceeds both and the smaller one is below both.`,
    `惯性张量是对称的，所以总能通过转动坐标轴使它对角化。新的轴是**主轴**，对角元是**主转动惯量**：绕主轴转动时，$\\mathbf L$ 与 $\\boldsymbol\\omega$ 平行。

对 $xy$ 平面内的平板物体，平面内部分是一个 $2 \\times 2$ 矩阵，其本征值为

$$I_{\\pm} = \\frac{I_{xx} + I_{yy}}{2} \\pm \\sqrt{\\left(\\frac{I_{xx} - I_{yy}}{2}\\right)^2 + I_{xy}^2}。$$

第三个主轴是法向 $z$，$I_{zz} = I_{xx} + I_{yy}$。

> **注意。** 除非 $I_{xy} = 0$，主转动惯量不是对角元 $I_{xx}$ 和 $I_{yy}$：较大的比两者都大，较小的比两者都小。`,
  ),
  principalCases,
  ({ ixx, iyy, ixy, big }) => {
    const mean = (ixx + iyy) / 2;
    const rad2 = Math.sqrt(((ixx - iyy) / 2) ** 2 + ixy * ixy);
    const v = big ? mean + rad2 : mean - rad2;
    return {
      prompt: t(
        `A flat body in the $xy$ plane has $I_{xx} = ${ixx}$, $I_{yy} = ${iyy}$ and $I_{xy} = ${ixy}\\ \\mathrm{kg{\\cdot}m^2}$. Find its ${big ? "larger" : "smaller"} principal moment of inertia in that plane.`,
        `$xy$ 平面内的平板物体，$I_{xx} = ${ixx}$，$I_{yy} = ${iyy}$，$I_{xy} = ${ixy}\\ \\mathrm{kg{\\cdot}m^2}$。求它在该平面内${big ? "较大" : "较小"}的主转动惯量。`,
      ),
      answer: v,
      unit: "kg·m^2",
      mistakes: [
        miss(
          big ? mean - rad2 : mean + rad2,
          `That is the ${big ? "smaller" : "larger"} principal moment.`,
          `这是${big ? "较小" : "较大"}的主转动惯量。`,
        ),
        miss(
          big ? Math.max(ixx, iyy) : Math.min(ixx, iyy),
          "The diagonal entries are principal moments only when I_xy = 0.",
          "只有 I_xy = 0 时对角元才是主转动惯量。",
        ),
        miss(
          big ? mean + Math.abs(ixy) : mean - Math.abs(ixy),
          "Combine the two parts under the root: √(((I_xx − I_yy)/2)² + I_xy²).",
          "两部分要在根号下合起来：√(((I_xx − I_yy)/2)² + I_xy²)。",
        ),
      ],
      reason: t(
        `$\\dfrac{I_{xx} + I_{yy}}{2} = ${sh(mean)}$ and $\\sqrt{\\left(\\dfrac{${ixx} - ${iyy}}{2}\\right)^2 + (${ixy})^2} = ${sh(rad2)}$, so $I_${big ? "+" : "-"} = ${sh(mean)} ${big ? "+" : "-"} ${sh(rad2)} = ${qv(v, "kg·m^2")}$.`,
        `$\\dfrac{I_{xx} + I_{yy}}{2} = ${sh(mean)}$，$\\sqrt{\\left(\\dfrac{${ixx} - ${iyy}}{2}\\right)^2 + (${ixy})^2} = ${sh(rad2)}$，所以 $I_${big ? "+" : "-"} = ${sh(mean)} ${big ? "+" : "-"} ${sh(rad2)} = ${qv(v, "kg·m^2")}$。`,
      ),
      check: t(
        `The two principal moments $${sh(mean + rad2)}$ and $${sh(mean - rad2)}$ add to $I_{xx} + I_{yy} = ${sh(ixx + iyy)}$, as the trace must. ✓`,
        `两个主转动惯量 $${sh(mean + rad2)}$ 与 $${sh(mean - rad2)}$ 之和为 $I_{xx} + I_{yy} = ${sh(ixx + iyy)}$，与迹相等。✓`,
      ),
    };
  },
);

const keCases: readonly { ixx: number; iyy: number; ixy: number; wx: number; wy: number }[] = [
  { ixx: 4, iyy: 2, ixy: -1, wx: 3, wy: 2 },
  { ixx: 5, iyy: 5, ixy: 2, wx: 1, wy: -1 },
  { ixx: 3, iyy: 1, ixy: 1, wx: 2, wy: 4 },
  { ixx: 10, iyy: 6, ixy: -3, wx: 0.5, wy: 1.5 },
  { ixx: 2, iyy: 8, ixy: 4, wx: -2, wy: 1 },
  { ixx: 0.6, iyy: 0.4, ixy: -0.2, wx: 5, wy: 5 },
  { ixx: 7, iyy: 3, ixy: 2, wx: 1, wy: 3 },
  { ixx: 1.2, iyy: 1.8, ixy: -0.4, wx: 4, wy: -2 },
  { ixx: 9, iyy: 9, ixy: -4, wx: 2, wy: 2 },
  { ixx: 0.5, iyy: 2.5, ixy: 1, wx: 6, wy: 1 },
  { ixx: 6, iyy: 4, ixy: 2.5, wx: -1, wy: 2 },
  { ixx: 12, iyy: 5, ixy: -6, wx: 1, wy: 1 },
];

const keKP = quantityKP(
  "kinetic-energy-from-the-inertia-tensor",
  t("Kinetic energy from the inertia tensor", "由惯性张量求动能"),
  t(
    `The rotational kinetic energy of a rigid body is

$$T = \\tfrac12\\boldsymbol\\omega \\cdot \\mathsf I\\boldsymbol\\omega = \\tfrac12\\sum_{i,j} I_{ij}\\omega_i\\omega_j.$$

For $\\boldsymbol\\omega = (\\omega_x, \\omega_y, 0)$ it is

$$T = \\tfrac12\\left(I_{xx}\\omega_x^2 + 2I_{xy}\\omega_x\\omega_y + I_{yy}\\omega_y^2\\right),$$

the cross term counted twice, once as $I_{xy}$ and once as $I_{yx}$.

> **Watch out.** $I_{xy}$ here is the entry of the tensor, which already contains the minus sign of $-\\sum mxy$: put it in as given, and do not drop the cross term.`,
    `刚体的转动动能为

$$T = \\tfrac12\\boldsymbol\\omega \\cdot \\mathsf I\\boldsymbol\\omega = \\tfrac12\\sum_{i,j} I_{ij}\\omega_i\\omega_j。$$

对 $\\boldsymbol\\omega = (\\omega_x, \\omega_y, 0)$，它为

$$T = \\tfrac12\\left(I_{xx}\\omega_x^2 + 2I_{xy}\\omega_x\\omega_y + I_{yy}\\omega_y^2\\right)，$$

交叉项计两次，一次是 $I_{xy}$，一次是 $I_{yx}$。

> **注意。** 这里的 $I_{xy}$ 是张量的元，已经包含 $-\\sum mxy$ 中的负号：按所给值代入，不要漏掉交叉项。`,
  ),
  keCases,
  ({ ixx, iyy, ixy, wx, wy }) => {
    const T = 0.5 * (ixx * wx * wx + 2 * ixy * wx * wy + iyy * wy * wy);
    return {
      prompt: t(
        `A rigid body has inertia tensor entries $I_{xx} = ${ixx}$, $I_{yy} = ${iyy}$ and $I_{xy} = ${ixy}\\ \\mathrm{kg{\\cdot}m^2}$. It turns with $\\boldsymbol\\omega = (${wx}, ${wy}, 0)\\ \\mathrm{rad/s}$. Find its kinetic energy.`,
        `刚体的惯性张量元为 $I_{xx} = ${ixx}$，$I_{yy} = ${iyy}$，$I_{xy} = ${ixy}\\ \\mathrm{kg{\\cdot}m^2}$。它以 $\\boldsymbol\\omega = (${wx}, ${wy}, 0)\\ \\mathrm{rad/s}$ 转动。求它的动能。`,
      ),
      answer: T,
      unit: "J",
      mistakes: [
        miss(0.5 * (ixx * wx * wx + iyy * wy * wy), "Include the cross term 2I_xy ω_x ω_y.", "要包含交叉项 2I_xy ω_x ω_y。"),
        miss(
          0.5 * (ixx * wx * wx - 2 * ixy * wx * wy + iyy * wy * wy),
          "I_xy is the tensor entry, sign included; do not flip it again.",
          "I_xy 是张量元，已含符号；不要再变号。",
        ),
        miss(
          0.5 * (ixx * wx * wx + ixy * wx * wy + iyy * wy * wy),
          "The cross term appears twice, as I_xy and I_yx.",
          "交叉项出现两次，即 I_xy 和 I_yx。",
        ),
      ],
      reason: t(
        `$T = \\tfrac12\\left(${ixx} \\times ${wx}^2 + 2 \\times (${ixy}) \\times ${wx} \\times ${wy} + ${iyy} \\times ${wy}^2\\right) = \\tfrac12(${sh(ixx * wx * wx)} + ${sh(2 * ixy * wx * wy)} + ${sh(iyy * wy * wy)}) = ${qv(T, "J")}$.`,
        `$T = \\tfrac12\\left(${ixx} \\times ${wx}^2 + 2 \\times (${ixy}) \\times ${wx} \\times ${wy} + ${iyy} \\times ${wy}^2\\right) = \\tfrac12(${sh(ixx * wx * wx)} + ${sh(2 * ixy * wx * wy)} + ${sh(iyy * wy * wy)}) = ${qv(T, "J")}$。`,
      ),
      check: t(
        `$\\mathbf L = \\mathsf I\\boldsymbol\\omega = (${sh(ixx * wx + ixy * wy)}, ${sh(ixy * wx + iyy * wy)}, 0)$ and $\\tfrac12\\mathbf L \\cdot \\boldsymbol\\omega = ${sh(0.5 * ((ixx * wx + ixy * wy) * wx + (ixy * wx + iyy * wy) * wy))}\\ \\mathrm{J}$, the same. ✓`,
        `$\\mathbf L = \\mathsf I\\boldsymbol\\omega = (${sh(ixx * wx + ixy * wy)}, ${sh(ixy * wx + iyy * wy)}, 0)$，$\\tfrac12\\mathbf L \\cdot \\boldsymbol\\omega = ${sh(0.5 * ((ixx * wx + ixy * wy) * wx + (ixy * wx + iyy * wy) * wy))}\\ \\mathrm{J}$，相同。✓`,
      ),
    };
  },
);

/** theInertiaTensor is the topic of the inertia tensor: products of inertia, principal moments and the kinetic energy. */
export const theInertiaTensor: TopicDef = {
  id: "the-inertia-tensor",
  title: t("The Inertia Tensor", "惯性张量"),
  summary: t(
    "Find products of inertia −Σmxy, the principal moments of a flat body as eigenvalues of its inertia tensor, and the kinetic energy ½ω·Iω.",
    "求惯性积 −Σmxy，把平板物体的主转动惯量作为惯性张量的本征值求出，并求动能 ½ω·Iω。",
  ),
  strand: "mechanics",
  prerequisites: ["moment-of-inertia-by-integration", "angular-momentum-as-a-vector"],
  encompasses: [],
  intro: t(
    `Spin a wheel about its axle and its angular momentum points along the axle. Spin a lopsided body about an arbitrary axis, and the angular momentum points somewhere else, so the axle must push to keep it turning.

One number is no longer enough to describe how a body resists turning. It takes a table of nine, the inertia tensor, and along three special axes the table becomes simple again.

In this lesson we work with the inertia tensor and its principal axes.`,
    `让轮子绕轮轴转动，它的角动量沿轮轴方向。让一个不对称的物体绕任意轴转动，角动量就指向别处，轴必须施力才能使它保持转动。

一个数已不足以描述物体抵抗转动的能力。需要一张九个数的表，即惯性张量；沿三个特殊的轴，这张表又变得简单。

这节课研究惯性张量及其主轴。`,
  ),
  knowledgePoints: [productKP, principalKP, keKP],
};

// Euler's equations

const eulerQ = (en: string, zh: string): Text => t(en, zh);

const eulerBank: readonly Situation[] = [
  sit(
    eulerQ(
      "Which is the first of Euler's equations for a body turning freely, with no torque?",
      "无力矩时自由转动的物体，欧拉方程的第一个是哪个？",
    ),
    "I_1\\dot\\omega_1 = (I_2 - I_3)\\omega_2\\omega_3",
    [
      ["I_1\\dot\\omega_1 = (I_3 - I_2)\\omega_2\\omega_3", "The indices run cyclically: 1 ← (2 − 3).", "下标按循环顺序：1 ← (2 − 3)。"],
      [
        "I_1\\dot\\omega_1 = (I_2 - I_3)\\omega_1\\omega_3",
        "The right side has the two other components, ω₂ω₃.",
        "右边是另外两个分量 ω₂ω₃。",
      ],
    ],
    "In principal axes, $I_1\\dot\\omega_1 - (I_2 - I_3)\\omega_2\\omega_3 = N_1$, with $N_1 = 0$ for free rotation.",
    "在主轴中，$I_1\\dot\\omega_1 - (I_2 - I_3)\\omega_2\\omega_3 = N_1$，自由转动时 $N_1 = 0$。",
  ),
  sit(
    eulerQ("Which is the second of Euler's equations for a body turning freely?", "自由转动的物体，欧拉方程的第二个是哪个？"),
    "I_2\\dot\\omega_2 = (I_3 - I_1)\\omega_3\\omega_1",
    [
      ["I_2\\dot\\omega_2 = (I_1 - I_3)\\omega_3\\omega_1", "Cyclic order: 2 ← (3 − 1).", "循环顺序：2 ← (3 − 1)。"],
      ["I_2\\dot\\omega_2 = (I_3 - I_1)\\omega_2\\omega_1", "The right side has ω₃ω₁, the other two.", "右边是另外两个分量 ω₃ω₁。"],
    ],
    "Cycling $1 \\to 2 \\to 3 \\to 1$ in the first equation gives $I_2\\dot\\omega_2 = (I_3 - I_1)\\omega_3\\omega_1$.",
    "把第一个方程按 $1 \\to 2 \\to 3 \\to 1$ 循环得 $I_2\\dot\\omega_2 = (I_3 - I_1)\\omega_3\\omega_1$。",
  ),
  sit(
    eulerQ("Which is the third of Euler's equations for a body turning freely?", "自由转动的物体，欧拉方程的第三个是哪个？"),
    "I_3\\dot\\omega_3 = (I_1 - I_2)\\omega_1\\omega_2",
    [
      ["I_3\\dot\\omega_3 = (I_2 - I_1)\\omega_1\\omega_2", "Cyclic order: 3 ← (1 − 2).", "循环顺序：3 ← (1 − 2)。"],
      ["I_3\\dot\\omega_3 = 0", "That holds only when I₁ = I₂.", "只有 I₁ = I₂ 时才成立。"],
    ],
    "Cycling once more: $I_3\\dot\\omega_3 = (I_1 - I_2)\\omega_1\\omega_2$.",
    "再循环一次：$I_3\\dot\\omega_3 = (I_1 - I_2)\\omega_1\\omega_2$。",
  ),
  sit(
    eulerQ("Which is the first of Euler's equations with a torque component $N_1$?", "有力矩分量 $N_1$ 时，欧拉方程的第一个是哪个？"),
    "I_1\\dot\\omega_1 - (I_2 - I_3)\\omega_2\\omega_3 = N_1",
    [
      [
        "I_1\\dot\\omega_1 + (I_2 - I_3)\\omega_2\\omega_3 = N_1",
        "Without torque it must reduce to I₁ω̇₁ = (I₂ − I₃)ω₂ω₃.",
        "无力矩时它必须化为 I₁ω̇₁ = (I₂ − I₃)ω₂ω₃。",
      ],
      ["I_1\\dot\\omega_1 = N_1", "That ignores the rotation of the body axes.", "这忽略了体轴本身的转动。"],
    ],
    "$I_1\\dot\\omega_1 - (I_2 - I_3)\\omega_2\\omega_3 = N_1$: the torque adds to the free equation.",
    "$I_1\\dot\\omega_1 - (I_2 - I_3)\\omega_2\\omega_3 = N_1$：力矩加到自由方程上。",
  ),
  sit(
    eulerQ(
      "For a symmetric body, $I_1 = I_2$, turning freely, which follows from Euler's equations?",
      "对称物体 $I_1 = I_2$ 自由转动时，由欧拉方程可得哪个？",
    ),
    "\\dot\\omega_3 = 0",
    [
      ["\\dot\\omega_1 = 0", "ω̇₁ ∝ (I₂ − I₃)ω₂ω₃, which need not vanish.", "ω̇₁ ∝ (I₂ − I₃)ω₂ω₃，不一定为零。"],
      [
        "\\dot\\omega_1 = \\dot\\omega_2 = \\dot\\omega_3 = 0",
        "Only ω₃ is fixed; ω₁ and ω₂ rotate about the symmetry axis.",
        "只有 ω₃ 固定；ω₁、ω₂ 绕对称轴转动。",
      ],
    ],
    "$I_3\\dot\\omega_3 = (I_1 - I_2)\\omega_1\\omega_2 = 0$, so the spin about the symmetry axis is constant.",
    "$I_3\\dot\\omega_3 = (I_1 - I_2)\\omega_1\\omega_2 = 0$，所以绕对称轴的自转不变。",
  ),
  sit(
    eulerQ(
      "For a body with $I_1 = I_2 = I_3$, such as a uniform sphere or cube, turning freely, which follows?",
      "对 $I_1 = I_2 = I_3$ 的物体（如均匀球或立方体）自由转动，可得哪个？",
    ),
    "\\dot{\\boldsymbol\\omega} = 0",
    [
      [
        "\\dot\\omega_3 = 0\\ \\text{only}",
        "All three differences of moments vanish, so all three rates do.",
        "三个转动惯量之差都为零，所以三个变化率都为零。",
      ],
      [
        "\\dot{\\boldsymbol\\omega} = \\boldsymbol\\omega \\times \\mathbf L",
        "For equal moments L ∥ ω, and every right side of Euler's equations is zero.",
        "转动惯量相等时 L ∥ ω，欧拉方程右边都为零。",
      ],
    ],
    "Every right side $(I_j - I_k)\\omega_j\\omega_k$ vanishes, so $\\boldsymbol\\omega$ stays fixed in the body.",
    "每个右边 $(I_j - I_k)\\omega_j\\omega_k$ 都为零，所以 $\\boldsymbol\\omega$ 在体内固定不变。",
  ),
  sit(
    eulerQ(
      "For a symmetric body $I_1 = I_2 = I$, turning freely, what is $\\dot\\omega_1$?",
      "对称物体 $I_1 = I_2 = I$ 自由转动时，$\\dot\\omega_1$ 是什么？",
    ),
    "\\dot\\omega_1 = -\\dfrac{I_3 - I}{I}\\omega_3\\,\\omega_2",
    [
      [
        "\\dot\\omega_1 = \\dfrac{I_3 - I}{I}\\omega_3\\,\\omega_2",
        "I₁ω̇₁ = (I₂ − I₃)ω₂ω₃ = −(I₃ − I)ω₃ω₂.",
        "I₁ω̇₁ = (I₂ − I₃)ω₂ω₃ = −(I₃ − I)ω₃ω₂。",
      ],
      ["\\dot\\omega_1 = -\\dfrac{I_3 - I}{I_3}\\omega_3\\,\\omega_2", "Divide by I₁ = I, not by I₃.", "要除以 I₁ = I，不是 I₃。"],
    ],
    "$I\\dot\\omega_1 = (I - I_3)\\omega_2\\omega_3$, so $\\dot\\omega_1 = -\\Omega\\omega_2$ with $\\Omega = \\dfrac{I_3 - I}{I}\\omega_3$: $(\\omega_1, \\omega_2)$ turns at the rate $\\Omega$.",
    "$I\\dot\\omega_1 = (I - I_3)\\omega_2\\omega_3$，所以 $\\dot\\omega_1 = -\\Omega\\omega_2$，$\\Omega = \\dfrac{I_3 - I}{I}\\omega_3$：$(\\omega_1, \\omega_2)$ 以速率 $\\Omega$ 转动。",
  ),
  sit(
    eulerQ(
      "Euler's equations come from Newton's law for rotation written in axes fixed in the body. Which is it?",
      "欧拉方程来自在固连于物体的轴中写出的转动牛顿定律。它是哪个？",
    ),
    "\\left(\\dfrac{d\\mathbf L}{dt}\\right)_{\\text{body}} + \\boldsymbol\\omega \\times \\mathbf L = \\mathbf N",
    [
      [
        "\\left(\\dfrac{d\\mathbf L}{dt}\\right)_{\\text{body}} = \\mathbf N",
        "That holds in a fixed frame; turning axes add ω × L.",
        "这在固定参考系中成立；转动的轴要加 ω × L。",
      ],
      [
        "\\left(\\dfrac{d\\mathbf L}{dt}\\right)_{\\text{body}} - \\boldsymbol\\omega \\times \\mathbf L = \\mathbf N",
        "The rate in the fixed frame is the body rate plus ω × L.",
        "固定参考系中的变化率等于体内变化率加 ω × L。",
      ],
    ],
    "A vector's rate of change in a fixed frame is its rate in the turning frame plus $\\boldsymbol\\omega \\times$ it. With $\\mathbf L = (I_1\\omega_1, I_2\\omega_2, I_3\\omega_3)$, the components give Euler's equations.",
    "矢量在固定参考系中的变化率等于它在转动参考系中的变化率加 $\\boldsymbol\\omega \\times$ 它。代入 $\\mathbf L = (I_1\\omega_1, I_2\\omega_2, I_3\\omega_3)$，各分量就是欧拉方程。",
  ),
  sit(
    eulerQ(
      "Which quantity, besides $L^2$, do Euler's equations without torque keep constant?",
      "无力矩时，除 $L^2$ 外，欧拉方程还保持哪个量不变？",
    ),
    "\\tfrac12(I_1\\omega_1^2 + I_2\\omega_2^2 + I_3\\omega_3^2)",
    [
      [
        "\\omega_1^2 + \\omega_2^2 + \\omega_3^2",
        "The angular speed changes when the moments differ; the energy does not.",
        "转动惯量不同时角速率会变，能量不变。",
      ],
      [
        "I_1\\omega_1 + I_2\\omega_2 + I_3\\omega_3",
        "That sum of components is not conserved; the energy is.",
        "这个分量之和不守恒；守恒的是能量。",
      ],
    ],
    "Multiplying each equation by $\\omega_i$ and adding gives $\\dfrac{d}{dt}\\tfrac12\\sum I_i\\omega_i^2 = 0$: the kinetic energy.",
    "每个方程乘以 $\\omega_i$ 再相加，得 $\\dfrac{d}{dt}\\tfrac12\\sum I_i\\omega_i^2 = 0$：即动能守恒。",
  ),
  sit(
    eulerQ("In principal axes, which is the square of the angular momentum?", "在主轴中，角动量的平方是哪个？"),
    "L^2 = I_1^2\\omega_1^2 + I_2^2\\omega_2^2 + I_3^2\\omega_3^2",
    [
      [
        "L^2 = I_1\\omega_1^2 + I_2\\omega_2^2 + I_3\\omega_3^2",
        "That is twice the kinetic energy; the components of L are I_iω_i.",
        "这是动能的两倍；L 的分量是 I_iω_i。",
      ],
      [
        "L^2 = (I_1 + I_2 + I_3)^2(\\omega_1^2 + \\omega_2^2 + \\omega_3^2)",
        "Each component of L is I_iω_i, squared on its own.",
        "L 的每个分量是 I_iω_i，各自平方。",
      ],
    ],
    "In principal axes $\\mathbf L = (I_1\\omega_1, I_2\\omega_2, I_3\\omega_3)$, so $L^2 = \\sum I_i^2\\omega_i^2$.",
    "在主轴中 $\\mathbf L = (I_1\\omega_1, I_2\\omega_2, I_3\\omega_3)$，所以 $L^2 = \\sum I_i^2\\omega_i^2$。",
  ),
];

const eulerKP: KnowledgePointDef = {
  id: "eulers-equations-of-a-rigid-body",
  title: t("Euler's equations of a rigid body", "刚体的欧拉方程"),
  explanation: t(
    `Write Newton's law for rotation, $d\\mathbf L/dt = \\mathbf N$, in principal axes fixed in the body. Because those axes turn with the body, $\\left(d\\mathbf L/dt\\right)_{\\text{body}} + \\boldsymbol\\omega \\times \\mathbf L = \\mathbf N$, which gives **Euler's equations**:

$$I_1\\dot\\omega_1 - (I_2 - I_3)\\omega_2\\omega_3 = N_1,$$
$$I_2\\dot\\omega_2 - (I_3 - I_1)\\omega_3\\omega_1 = N_2,$$
$$I_3\\dot\\omega_3 - (I_1 - I_2)\\omega_1\\omega_2 = N_3.$$

Without torque, a body can still change how it spins relative to its own axes, while $L^2$ and the kinetic energy stay constant.

> **Watch out.** The indices go round in cyclic order $1 \\to 2 \\to 3 \\to 1$; getting one difference backwards flips the sign of the whole effect.`,
    `把转动的牛顿定律 $d\\mathbf L/dt = \\mathbf N$ 写在固连于物体的主轴中。由于这些轴随物体转动，$\\left(d\\mathbf L/dt\\right)_{\\text{体}} + \\boldsymbol\\omega \\times \\mathbf L = \\mathbf N$，由此得**欧拉方程**：

$$I_1\\dot\\omega_1 - (I_2 - I_3)\\omega_2\\omega_3 = N_1，$$
$$I_2\\dot\\omega_2 - (I_3 - I_1)\\omega_3\\omega_1 = N_2，$$
$$I_3\\dot\\omega_3 - (I_1 - I_2)\\omega_1\\omega_2 = N_3。$$

即使没有力矩，物体相对于自身轴的转动方式仍可改变，而 $L^2$ 和动能保持不变。

> **注意。** 下标按 $1 \\to 2 \\to 3 \\to 1$ 循环；把一个差弄反，整个效应的符号就反了。`,
  ),
  generate: (rng) =>
    fromBank(
      rng,
      eulerBank,
      t("Cycling the indices 1 → 2 → 3 → 1 must map one equation onto the next. ✓", "下标按 1 → 2 → 3 → 1 循环，应把一个方程变成下一个。✓"),
    ),
};

type Spin = "stable" | "unstable";
const spinCategories: Record<Spin, Category> = {
  stable: {
    name: t("Stable: it keeps spinning about that axis", "稳定：保持绕该轴转动"),
    not: t("That is the axis of the intermediate moment, where a small wobble grows.", "那是中间转动惯量的轴，小的摆动会增长。"),
  },
  unstable: {
    name: t("Unstable: it soon tumbles", "不稳定：很快翻滚"),
    not: t(
      "That is the axis of the largest or smallest moment, where a small wobble stays small.",
      "那是最大或最小转动惯量的轴，小的摆动保持很小。",
    ),
  },
};

const spinCases: readonly Case<Spin>[] = [
  {
    q: t(
      "A box has principal moments $1$, $2$ and $3\\ \\mathrm{kg{\\cdot}m^2}$. Thrown spinning about the axis with moment $2\\ \\mathrm{kg{\\cdot}m^2}$, is its spin stable?",
      "盒子的主转动惯量为 $1$、$2$、$3\\ \\mathrm{kg{\\cdot}m^2}$。绕转动惯量为 $2\\ \\mathrm{kg{\\cdot}m^2}$ 的轴旋转抛出，它的转动稳定吗？",
    ),
    k: "unstable",
    reason: t("$2$ is the intermediate moment: **unstable**.", "$2$ 是中间的转动惯量：**不稳定**。"),
  },
  {
    q: t(
      "A box has principal moments $1$, $2$ and $3\\ \\mathrm{kg{\\cdot}m^2}$. Thrown spinning about the axis with moment $3\\ \\mathrm{kg{\\cdot}m^2}$, is its spin stable?",
      "盒子的主转动惯量为 $1$、$2$、$3\\ \\mathrm{kg{\\cdot}m^2}$。绕转动惯量为 $3\\ \\mathrm{kg{\\cdot}m^2}$ 的轴旋转抛出，它的转动稳定吗？",
    ),
    k: "stable",
    reason: t("$3$ is the largest moment: **stable**.", "$3$ 是最大的转动惯量：**稳定**。"),
  },
  {
    q: t(
      "A box has principal moments $1$, $2$ and $3\\ \\mathrm{kg{\\cdot}m^2}$. Thrown spinning about the axis with moment $1\\ \\mathrm{kg{\\cdot}m^2}$, is its spin stable?",
      "盒子的主转动惯量为 $1$、$2$、$3\\ \\mathrm{kg{\\cdot}m^2}$。绕转动惯量为 $1\\ \\mathrm{kg{\\cdot}m^2}$ 的轴旋转抛出，它的转动稳定吗？",
    ),
    k: "stable",
    reason: t("$1$ is the smallest moment: **stable**.", "$1$ 是最小的转动惯量：**稳定**。"),
  },
  {
    q: t(
      "A body has principal moments $0.4$, $0.9$ and $0.6\\ \\mathrm{kg{\\cdot}m^2}$. Spinning about the axis with moment $0.6\\ \\mathrm{kg{\\cdot}m^2}$, is it stable?",
      "物体的主转动惯量为 $0.4$、$0.9$、$0.6\\ \\mathrm{kg{\\cdot}m^2}$。绕转动惯量为 $0.6\\ \\mathrm{kg{\\cdot}m^2}$ 的轴转动，它稳定吗？",
    ),
    k: "unstable",
    reason: t(
      "In order, $0.4 < 0.6 < 0.9$: $0.6$ is the intermediate one, **unstable**.",
      "按大小 $0.4 < 0.6 < 0.9$：$0.6$ 是中间的，**不稳定**。",
    ),
  },
  {
    q: t(
      "A body has principal moments $5$, $2$ and $8\\ \\mathrm{kg{\\cdot}m^2}$. Spinning about the axis with moment $2\\ \\mathrm{kg{\\cdot}m^2}$, is it stable?",
      "物体的主转动惯量为 $5$、$2$、$8\\ \\mathrm{kg{\\cdot}m^2}$。绕转动惯量为 $2\\ \\mathrm{kg{\\cdot}m^2}$ 的轴转动，它稳定吗？",
    ),
    k: "stable",
    reason: t("$2$ is the smallest: **stable**.", "$2$ 是最小的：**稳定**。"),
  },
  {
    q: t(
      "A body has principal moments $5$, $2$ and $8\\ \\mathrm{kg{\\cdot}m^2}$. Spinning about the axis with moment $5\\ \\mathrm{kg{\\cdot}m^2}$, is it stable?",
      "物体的主转动惯量为 $5$、$2$、$8\\ \\mathrm{kg{\\cdot}m^2}$。绕转动惯量为 $5\\ \\mathrm{kg{\\cdot}m^2}$ 的轴转动，它稳定吗？",
    ),
    k: "unstable",
    reason: t("$2 < 5 < 8$: the intermediate moment, **unstable**.", "$2 < 5 < 8$：中间的转动惯量，**不稳定**。"),
  },
  {
    q: t("A tennis racket is tossed spinning about its handle. Is the spin stable?", "网球拍绕手柄旋转抛出。转动稳定吗？"),
    k: "stable",
    reason: t(
      "Most of the mass is close to the handle's axis: the smallest moment, **stable**.",
      "大部分质量靠近手柄轴：最小的转动惯量，**稳定**。",
    ),
  },
  {
    q: t(
      "A tennis racket is tossed spinning about the axis in the plane of its head, at right angles to the handle. Is the spin stable?",
      "网球拍绕位于拍面内、垂直于手柄的轴旋转抛出。转动稳定吗？",
    ),
    k: "unstable",
    reason: t(
      "That axis has the intermediate moment: the racket flips over as it turns, the tennis racket theorem. **Unstable**.",
      "这根轴的转动惯量居中：球拍转动时会翻面，即网球拍定理。**不稳定**。",
    ),
  },
  {
    q: t(
      "A tennis racket is tossed spinning about the axis at right angles to the plane of its head. Is the spin stable?",
      "网球拍绕垂直于拍面的轴旋转抛出。转动稳定吗？",
    ),
    k: "stable",
    reason: t("That axis has the largest moment: **stable**.", "这根轴的转动惯量最大：**稳定**。"),
  },
  {
    q: t(
      "In orbit, a wing nut spun about the axis of intermediate moment flips over every few seconds. Is that spin stable?",
      "在轨道上，绕中间转动惯量轴旋转的蝶形螺母每隔几秒就翻转一次。这种转动稳定吗？",
    ),
    k: "unstable",
    reason: t("Spin about the intermediate axis is **unstable**, the Dzhanibekov effect.", "绕中间轴的转动**不稳定**，即贾尼别科夫效应。"),
  },
  {
    q: t(
      "A coin is spun about the axis through its centre at right angles to its face. Is the spin stable?",
      "硬币绕通过中心、垂直于币面的轴旋转。转动稳定吗？",
    ),
    k: "stable",
    reason: t("That is the axis of largest moment: **stable**.", "这是最大转动惯量的轴：**稳定**。"),
  },
  {
    q: t(
      "A book with three unequal sides is thrown spinning about the axis through its middle-sized dimension. Is the spin stable?",
      "三边不等的书绕中等尺寸方向的轴旋转抛出。转动稳定吗？",
    ),
    k: "unstable",
    reason: t(
      "That axis has the intermediate moment: the book wobbles and tumbles. **Unstable**.",
      "这根轴的转动惯量居中：书会摇摆翻滚。**不稳定**。",
    ),
  },
];

const spinKP: KnowledgePointDef = {
  id: "stability-of-rotation-about-principal-axes",
  title: t("The stability of rotation about principal axes", "绕主轴转动的稳定性"),
  explanation: t(
    `A body spinning about a principal axis, say axis 1, keeps spinning: Euler's equations give all $\\dot\\omega_i = 0$. But nudge it, so that small $\\omega_2$ and $\\omega_3$ appear. Then

$$\\ddot\\omega_2 = \\frac{(I_3 - I_1)(I_1 - I_2)}{I_2I_3}\\,\\omega_1^2\\,\\omega_2.$$

If $I_1$ is the **largest** or the **smallest** moment, the factor is negative: $\\omega_2$ oscillates and stays small, a **stable** spin. If $I_1$ is the **intermediate** moment, the factor is positive: the wobble grows exponentially and the body tumbles, an **unstable** spin. This is the tennis racket theorem.

> **Watch out.** Only the order of the three moments matters, not which label the axis carries: sort them before deciding.`,
    `绕主轴（例如轴 1）旋转的物体会一直这样旋转：欧拉方程给出所有 $\\dot\\omega_i = 0$。但稍加扰动，出现小的 $\\omega_2$ 和 $\\omega_3$。于是

$$\\ddot\\omega_2 = \\frac{(I_3 - I_1)(I_1 - I_2)}{I_2I_3}\\,\\omega_1^2\\,\\omega_2。$$

若 $I_1$ 是**最大**或**最小**的转动惯量，因子为负：$\\omega_2$ 振动并保持很小，转动**稳定**。若 $I_1$ 是**中间**的转动惯量，因子为正：摆动按指数增长，物体翻滚，转动**不稳定**。这就是网球拍定理。

> **注意。** 只有三个转动惯量的大小顺序要紧，与轴的编号无关：先排序再判断。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      spinCategories,
      spinCases,
      t("Sort the three moments: only the middle one is unstable. ✓", "把三个转动惯量排序：只有中间的那个不稳定。✓"),
    ),
};

const accelCases: readonly { i1: number; i2: number; i3: number; w2: number; w3: number; n1: number }[] = [
  { i1: 2, i2: 3, i3: 5, w2: 1, w3: 2, n1: 0 },
  { i1: 4, i2: 6, i3: 1, w2: 0.5, w3: 3, n1: 2 },
  { i1: 1, i2: 2, i3: 4, w2: 2, w3: -1, n1: 1.5 },
  { i1: 0.5, i2: 0.8, i3: 0.3, w2: 4, w3: 2, n1: 0 },
  { i1: 3, i2: 1, i3: 2, w2: 2, w3: 2, n1: -1 },
  { i1: 6, i2: 4, i3: 9, w2: -1, w3: 1.5, n1: 3 },
  { i1: 1.2, i2: 2.4, i3: 0.6, w2: 1, w3: 1, n1: 0 },
  { i1: 5, i2: 2, i3: 7, w2: 3, w3: 0.5, n1: 4 },
  { i1: 0.2, i2: 0.5, i3: 0.4, w2: 10, w3: 5, n1: 0 },
  { i1: 8, i2: 10, i3: 4, w2: 0.2, w3: 1, n1: -2 },
  { i1: 2.5, i2: 1.5, i3: 3.5, w2: -2, w3: -2, n1: 0.5 },
  { i1: 1, i2: 3, i3: 2, w2: 1.5, w3: 2, n1: 0 },
];

const accelKP = quantityKP(
  "angular-acceleration-from-eulers-equations",
  t("Angular acceleration from Euler's equations", "由欧拉方程求角加速度"),
  t(
    `Solve the first of Euler's equations for the rate of change of $\\omega_1$:

$$\\dot\\omega_1 = \\frac{(I_2 - I_3)\\omega_2\\omega_3 + N_1}{I_1}.$$

Even with no torque, $\\dot\\omega_1$ is not zero when the body turns about two axes at once with unequal moments: the spin is redistributed among the body axes. The other two follow by cycling the indices.

> **Watch out.** The difference is $I_2 - I_3$, in that order, for $\\dot\\omega_1$; and divide by $I_1$, the moment about the axis whose rate you want.`,
    `由欧拉方程的第一个解出 $\\omega_1$ 的变化率：

$$\\dot\\omega_1 = \\frac{(I_2 - I_3)\\omega_2\\omega_3 + N_1}{I_1}。$$

即使没有力矩，当物体同时绕两根转动惯量不等的轴转动时，$\\dot\\omega_1$ 也不为零：转动在体轴之间重新分配。另两个方程按循环顺序得出。

> **注意。** 对 $\\dot\\omega_1$，差是 $I_2 - I_3$，顺序不能反；要除以 $I_1$，即所求变化率那根轴的转动惯量。`,
  ),
  accelCases,
  ({ i1, i2, i3, w2, w3, n1 }) => {
    const gyro = (i2 - i3) * w2 * w3;
    const a = (gyro + n1) / i1;
    return {
      prompt: t(
        `A rigid body has principal moments $I_1 = ${i1}$, $I_2 = ${i2}$, $I_3 = ${i3}\\ \\mathrm{kg{\\cdot}m^2}$. At some instant $\\omega_2 = ${w2}\\ \\mathrm{rad/s}$, $\\omega_3 = ${w3}\\ \\mathrm{rad/s}$${n1 === 0 ? ", and no torque acts" : ` and the torque about axis 1 is $N_1 = ${n1}\\ \\mathrm{N{\\cdot}m}$`}. Find $\\dot\\omega_1$.`,
        `刚体的主转动惯量为 $I_1 = ${i1}$、$I_2 = ${i2}$、$I_3 = ${i3}\\ \\mathrm{kg{\\cdot}m^2}$。某时刻 $\\omega_2 = ${w2}\\ \\mathrm{rad/s}$，$\\omega_3 = ${w3}\\ \\mathrm{rad/s}$${n1 === 0 ? "，没有力矩作用" : `，绕轴 1 的力矩 $N_1 = ${n1}\\ \\mathrm{N{\\cdot}m}$`}。求 $\\dot\\omega_1$。`,
      ),
      answer: a,
      unit: "rad/s^2",
      mistakes: [
        miss((-gyro + n1) / i1, "For ω̇₁ the difference is I₂ − I₃.", "对 ω̇₁，差是 I₂ − I₃。"),
        miss(n1 / i1, "Even without a large torque, the term (I₂ − I₃)ω₂ω₃ changes ω₁.", "即使力矩不大，(I₂ − I₃)ω₂ω₃ 项也会改变 ω₁。"),
        miss((gyro + n1) / i2, "Divide by I₁, the moment about axis 1.", "要除以 I₁，即绕轴 1 的转动惯量。"),
      ],
      reason: t(
        `$(I_2 - I_3)\\omega_2\\omega_3 = (${i2} - ${i3}) \\times ${w2} \\times ${w3} = ${qv(gyro, "N·m")}$, so $\\dot\\omega_1 = \\dfrac{${sh(gyro)} + ${n1}}{${i1}} = ${qv(a, "rad/s^2")}$.`,
        `$(I_2 - I_3)\\omega_2\\omega_3 = (${i2} - ${i3}) \\times ${w2} \\times ${w3} = ${qv(gyro, "N·m")}$，所以 $\\dot\\omega_1 = \\dfrac{${sh(gyro)} + ${n1}}{${i1}} = ${qv(a, "rad/s^2")}$。`,
      ),
      check: t(
        `Units: $\\mathrm{kg{\\cdot}m^2} \\times \\mathrm{rad^2/s^2}$ is a torque, and a torque divided by $\\mathrm{kg{\\cdot}m^2}$ is an angular acceleration. ✓`,
        `单位：$\\mathrm{kg{\\cdot}m^2} \\times \\mathrm{rad^2/s^2}$ 是力矩，力矩除以 $\\mathrm{kg{\\cdot}m^2}$ 是角加速度。✓`,
      ),
    };
  },
);

/** eulersEquations is the topic of Euler's equations of a rigid body and the stability of rotation about principal axes. */
export const eulersEquations: TopicDef = {
  id: "eulers-equations",
  title: t("Euler's Equations", "欧拉方程"),
  summary: t(
    "Write Euler's equations of a rigid body in principal axes, find an angular acceleration from them, and tell which principal axes give stable spin (not the intermediate one).",
    "在主轴中写出刚体的欧拉方程，由它们求角加速度，并判断绕哪些主轴的转动稳定（中间轴不稳定）。",
  ),
  strand: "mechanics",
  prerequisites: ["the-inertia-tensor"],
  encompasses: [{ topic: "the-inertia-tensor", weight: 0.2 }],
  intro: t(
    `Toss a book spinning about its longest or shortest dimension and it spins steadily. Toss it about the middle one and it wobbles and flips, every time.

Euler's equations explain this. They are Newton's law for rotation written in axes that turn with the body, and they show how spin can shift between the axes of a body with no torque at all.

In this lesson we write and use Euler's equations.`,
    `让书绕最长或最短的方向旋转抛出，它会稳定地旋转。绕中间的方向抛出，它每次都会摇摆翻转。

欧拉方程解释了这一点。它们是写在随物体转动的轴中的转动牛顿定律，说明即使完全没有力矩，转动也能在物体的各轴之间转移。

这节课写出并使用欧拉方程。`,
  ),
  knowledgePoints: [eulerKP, spinKP, accelKP],
};

// The free symmetric top

const freeCases: readonly { i1: number; i3: number; w3: number; th: number }[] = [
  { i1: 2, i3: 3, w3: 10, th: 10 },
  { i1: 0.5, i3: 1, w3: 6, th: 20 },
  { i1: 4, i3: 3, w3: 8, th: 15 },
  { i1: 1, i3: 1.2, w3: 30, th: 5 },
  { i1: 3, i3: 2, w3: 5, th: 30 },
  { i1: 0.2, i3: 0.35, w3: 20, th: 12 },
  { i1: 6, i3: 9, w3: 2, th: 25 },
  { i1: 1.5, i3: 1, w3: 12, th: 8 },
  { i1: 0.8, i3: 1.6, w3: 4, th: 40 },
  { i1: 5, i3: 5.5, w3: 50, th: 3 },
  { i1: 2.5, i3: 1.5, w3: 6, th: 18 },
  { i1: 0.4, i3: 0.5, w3: 15, th: 35 },
];

const bodyPrecKP = quantityKP(
  "precession-rate-in-the-body",
  t("The rate of free precession seen from the body", "从物体上看自由进动的速率"),
  t(
    `For a symmetric body, $I_1 = I_2$, with no torque, $\\omega_3$ is constant and Euler's equations become $\\dot\\omega_1 = -\\Omega\\omega_2$, $\\dot\\omega_2 = \\Omega\\omega_1$ with

$$\\Omega = \\frac{I_3 - I_1}{I_1}\\,\\omega_3.$$

Seen from the body, the angular velocity $\\boldsymbol\\omega$ circles the symmetry axis at the rate $\\Omega$. For a flattened body, $I_3 > I_1$, it circles one way; for an elongated one, $I_3 < I_1$, the other.

> **Watch out.** Divide by $I_1$, the moment about an axis at right angles to the symmetry axis, not by $I_3$. A rate is a size: report $|\\Omega|$.`,
    `对称物体 $I_1 = I_2$ 无力矩时，$\\omega_3$ 不变，欧拉方程化为 $\\dot\\omega_1 = -\\Omega\\omega_2$，$\\dot\\omega_2 = \\Omega\\omega_1$，其中

$$\\Omega = \\frac{I_3 - I_1}{I_1}\\,\\omega_3。$$

从物体上看，角速度 $\\boldsymbol\\omega$ 以速率 $\\Omega$ 绕对称轴转圈。扁平物体 $I_3 > I_1$ 时朝一个方向转；细长物体 $I_3 < I_1$ 时朝另一个方向转。

> **注意。** 要除以 $I_1$，即绕垂直于对称轴的轴的转动惯量，不是 $I_3$。速率是大小：给出 $|\\Omega|$。`,
  ),
  freeCases,
  ({ i1, i3, w3 }) => {
    const O = (Math.abs(i3 - i1) / i1) * w3;
    return {
      prompt: t(
        `A symmetric body with $I_1 = I_2 = ${i1}\\ \\mathrm{kg{\\cdot}m^2}$ and $I_3 = ${i3}\\ \\mathrm{kg{\\cdot}m^2}$ spins freely with $\\omega_3 = ${w3}\\ \\mathrm{rad/s}$ about its symmetry axis and a slight wobble. At what rate does $\\boldsymbol\\omega$ circle the symmetry axis, as seen from the body?`,
        `对称物体 $I_1 = I_2 = ${i1}\\ \\mathrm{kg{\\cdot}m^2}$，$I_3 = ${i3}\\ \\mathrm{kg{\\cdot}m^2}$，绕对称轴以 $\\omega_3 = ${w3}\\ \\mathrm{rad/s}$ 自由旋转并略有摆动。从物体上看，$\\boldsymbol\\omega$ 绕对称轴转圈的速率是多少？`,
      ),
      answer: O,
      unit: "rad/s",
      mistakes: [
        miss((Math.abs(i3 - i1) / i3) * w3, "Divide by I₁, not I₃.", "要除以 I₁，不是 I₃。"),
        miss(
          (i3 / i1) * w3,
          "Use the difference I₃ − I₁: a sphere, I₃ = I₁, does not precess at all.",
          "要用差 I₃ − I₁：球 I₃ = I₁，根本不进动。",
        ),
      ],
      reason: t(
        `$|\\Omega| = \\dfrac{|I_3 - I_1|}{I_1}\\,\\omega_3 = \\dfrac{|${i3} - ${i1}|}{${i1}} \\times ${w3} = ${qv(O, "rad/s")}$.`,
        `$|\\Omega| = \\dfrac{|I_3 - I_1|}{I_1}\\,\\omega_3 = \\dfrac{|${i3} - ${i1}|}{${i1}} \\times ${w3} = ${qv(O, "rad/s")}$。`,
      ),
      check: t(
        `The body is ${i3 > i1 ? "flattened" : "elongated"} ($I_3 ${i3 > i1 ? ">" : "<"} I_1$), and the closer $I_3$ is to $I_1$, the slower the wobble turns: here $${sh(O / w3)}$ of the spin rate. ✓`,
        `物体是${i3 > i1 ? "扁平" : "细长"}的（$I_3 ${i3 > i1 ? ">" : "<"} I_1$），$I_3$ 越接近 $I_1$，摆动转得越慢：这里是自转速率的 $${sh(O / w3)}$ 倍。✓`,
      ),
    };
  },
);

const spacePrecKP = quantityKP(
  "precession-rate-in-space",
  t("The rate of free precession seen from outside", "从外面看自由进动的速率"),
  t(
    `Seen from outside, the angular momentum $\\mathbf L$ is fixed, and the symmetry axis sweeps a cone around it at a steady angle $\\theta$. Since the component of $\\mathbf L$ along the symmetry axis is $L\\cos\\theta = I_3\\omega_3$, and the axis turns about $\\mathbf L$ at $L/I_1$,

$$\\dot\\varphi = \\frac{L}{I_1} = \\frac{I_3\\omega_3}{I_1\\cos\\theta}.$$

This is the wobble you see when a thrown plate or a frisbee spins slightly off its axis.

> **Watch out.** The space rate $\\dot\\varphi$ is not the body rate $\\Omega = (I_3 - I_1)\\omega_3/I_1$: the two describe the same motion from different frames.`,
    `从外面看，角动量 $\\mathbf L$ 固定，对称轴以恒定角 $\\theta$ 绕它扫出一个圆锥。由于 $\\mathbf L$ 沿对称轴的分量为 $L\\cos\\theta = I_3\\omega_3$，而对称轴以 $L/I_1$ 绕 $\\mathbf L$ 转动，

$$\\dot\\varphi = \\frac{L}{I_1} = \\frac{I_3\\omega_3}{I_1\\cos\\theta}。$$

这就是抛出的盘子或飞盘稍微偏离自转轴旋转时看到的摆动。

> **注意。** 空间中的速率 $\\dot\\varphi$ 不是体内速率 $\\Omega = (I_3 - I_1)\\omega_3/I_1$：两者是从不同参考系描述同一运动。`,
  ),
  freeCases,
  ({ i1, i3, w3, th }) => {
    const p = (i3 * w3) / (i1 * Math.cos(rad(th)));
    return {
      prompt: t(
        `A symmetric body with $I_1 = I_2 = ${i1}\\ \\mathrm{kg{\\cdot}m^2}$ and $I_3 = ${i3}\\ \\mathrm{kg{\\cdot}m^2}$ spins freely with $\\omega_3 = ${w3}\\ \\mathrm{rad/s}$, its symmetry axis tilted $${th}^\\circ$ from the fixed angular momentum. At what rate does the symmetry axis go round the angular momentum?`,
        `对称物体 $I_1 = I_2 = ${i1}\\ \\mathrm{kg{\\cdot}m^2}$，$I_3 = ${i3}\\ \\mathrm{kg{\\cdot}m^2}$，以 $\\omega_3 = ${w3}\\ \\mathrm{rad/s}$ 自由旋转，对称轴与固定的角动量成 $${th}^\\circ$ 角。对称轴绕角动量转动的速率是多少？`,
      ),
      answer: p,
      unit: "rad/s",
      mistakes: [
        miss((i3 * w3) / i1, "L = I₃ω₃/cos θ, larger than I₃ω₃: divide by cos θ.", "L = I₃ω₃/cos θ，比 I₃ω₃ 大：要除以 cos θ。"),
        miss(
          (Math.abs(i3 - i1) / i1) * w3,
          "That is the rate seen from the body; from outside it is L/I₁.",
          "这是从物体上看的速率；从外面看是 L/I₁。",
        ),
        miss((i3 * w3 * Math.cos(rad(th))) / i1, "I₃ω₃ = L cos θ, so L = I₃ω₃/cos θ.", "I₃ω₃ = L cos θ，所以 L = I₃ω₃/cos θ。"),
      ],
      reason: t(
        `$L = \\dfrac{I_3\\omega_3}{\\cos\\theta} = \\dfrac{${i3} \\times ${w3}}{\\cos ${th}^\\circ} = ${qv((i3 * w3) / Math.cos(rad(th)), "kg·m^2/s")}$, so $\\dot\\varphi = L/I_1 = ${qv(p, "rad/s")}$.`,
        `$L = \\dfrac{I_3\\omega_3}{\\cos\\theta} = \\dfrac{${i3} \\times ${w3}}{\\cos ${th}^\\circ} = ${qv((i3 * w3) / Math.cos(rad(th)), "kg·m^2/s")}$，所以 $\\dot\\varphi = L/I_1 = ${qv(p, "rad/s")}$。`,
      ),
      check: t(
        `For a small tilt $\\cos\\theta \\approx 1$ and $\\dot\\varphi \\approx I_3\\omega_3/I_1 = ${sh((i3 * w3) / i1)}\\ \\mathrm{rad/s}$, a little below the answer, as a ${th}° tilt should give. ✓`,
        `倾角小时 $\\cos\\theta \\approx 1$，$\\dot\\varphi \\approx I_3\\omega_3/I_1 = ${sh((i3 * w3) / i1)}\\ \\mathrm{rad/s}$，比答案略小，符合 ${th}° 的倾角。✓`,
      ),
    };
  },
);

const wobbleCases: readonly { name: Text; T: number; e: number }[] = [
  {
    name: t(
      "The Earth turns once in $23.93\\ \\mathrm{h}$ and has $(I_3 - I_1)/I_1 = 1/305$",
      "地球每 $23.93\\ \\mathrm{h}$ 转一圈，$(I_3 - I_1)/I_1 = 1/305$",
    ),
    T: 23.93,
    e: 1 / 305,
  },
  {
    name: t(
      "Mars turns once in $24.62\\ \\mathrm{h}$ and has $(I_3 - I_1)/I_1 = 0.0054$",
      "火星每 $24.62\\ \\mathrm{h}$ 转一圈，$(I_3 - I_1)/I_1 = 0.0054$",
    ),
    T: 24.62,
    e: 0.0054,
  },
  {
    name: t(
      "A planet turns once in $10\\ \\mathrm{h}$ and has $(I_3 - I_1)/I_1 = 0.02$",
      "某行星每 $10\\ \\mathrm{h}$ 转一圈，$(I_3 - I_1)/I_1 = 0.02$",
    ),
    T: 10,
    e: 0.02,
  },
  {
    name: t(
      "A moon turns once in $40\\ \\mathrm{h}$ and has $(I_3 - I_1)/I_1 = 0.001$",
      "某卫星每 $40\\ \\mathrm{h}$ 转一圈，$(I_3 - I_1)/I_1 = 0.001$",
    ),
    T: 40,
    e: 0.001,
  },
  {
    name: t(
      "A planet turns once in $16\\ \\mathrm{h}$ and has $(I_3 - I_1)/I_1 = 0.004$",
      "某行星每 $16\\ \\mathrm{h}$ 转一圈，$(I_3 - I_1)/I_1 = 0.004$",
    ),
    T: 16,
    e: 0.004,
  },
  {
    name: t(
      "An asteroid turns once in $6\\ \\mathrm{h}$ and has $(I_3 - I_1)/I_1 = 0.1$",
      "某小行星每 $6\\ \\mathrm{h}$ 转一圈，$(I_3 - I_1)/I_1 = 0.1$",
    ),
    T: 6,
    e: 0.1,
  },
  {
    name: t(
      "A planet turns once in $30\\ \\mathrm{h}$ and has $(I_3 - I_1)/I_1 = 0.0025$",
      "某行星每 $30\\ \\mathrm{h}$ 转一圈，$(I_3 - I_1)/I_1 = 0.0025$",
    ),
    T: 30,
    e: 0.0025,
  },
  {
    name: t(
      "A dwarf planet turns once in $4\\ \\mathrm{h}$ and has $(I_3 - I_1)/I_1 = 0.15$",
      "某矮行星每 $4\\ \\mathrm{h}$ 转一圈，$(I_3 - I_1)/I_1 = 0.15$",
    ),
    T: 4,
    e: 0.15,
  },
  {
    name: t(
      "A planet turns once in $20\\ \\mathrm{h}$ and has $(I_3 - I_1)/I_1 = 0.008$",
      "某行星每 $20\\ \\mathrm{h}$ 转一圈，$(I_3 - I_1)/I_1 = 0.008$",
    ),
    T: 20,
    e: 0.008,
  },
  {
    name: t(
      "A moon turns once in $72\\ \\mathrm{h}$ and has $(I_3 - I_1)/I_1 = 0.0005$",
      "某卫星每 $72\\ \\mathrm{h}$ 转一圈，$(I_3 - I_1)/I_1 = 0.0005$",
    ),
    T: 72,
    e: 0.0005,
  },
  {
    name: t(
      "A planet turns once in $12\\ \\mathrm{h}$ and has $(I_3 - I_1)/I_1 = 0.05$",
      "某行星每 $12\\ \\mathrm{h}$ 转一圈，$(I_3 - I_1)/I_1 = 0.05$",
    ),
    T: 12,
    e: 0.05,
  },
  {
    name: t(
      "An asteroid turns once in $8\\ \\mathrm{h}$ and has $(I_3 - I_1)/I_1 = 0.03$",
      "某小行星每 $8\\ \\mathrm{h}$ 转一圈，$(I_3 - I_1)/I_1 = 0.03$",
    ),
    T: 8,
    e: 0.03,
  },
];

const wobbleKP = quantityKP(
  "period-of-a-free-wobble",
  t("The period of a planet's free wobble", "行星自由摆动的周期"),
  t(
    `A spinning planet is a slightly flattened symmetric top. If its spin axis is a little off its symmetry axis, the spin axis circles the symmetry axis at $\\Omega = \\dfrac{I_3 - I_1}{I_1}\\omega_3$, so the wobble takes

$$T_{\\text{wobble}} = \\frac{2\\pi}{\\Omega} = \\frac{I_1}{I_3 - I_1}\\,T_{\\text{spin}},$$

many turns of the planet. For the Earth, $(I_3 - I_1)/I_1 \\approx 1/305$, Euler predicted about 305 days. The observed **Chandler wobble** takes about 433 days, longer because the Earth is not perfectly rigid.

> **Watch out.** The ratio is $I_1/(I_3 - I_1)$, so a small flattening gives a long wobble: divide by the small number, do not multiply by it. Convert hours to days at the end.`,
    `自转的行星是一个略扁的对称陀螺。若它的自转轴稍微偏离对称轴，自转轴以 $\\Omega = \\dfrac{I_3 - I_1}{I_1}\\omega_3$ 绕对称轴转圈，所以摆动一周用时

$$T_{\\text{摆动}} = \\frac{2\\pi}{\\Omega} = \\frac{I_1}{I_3 - I_1}\\,T_{\\text{自转}}，$$

即行星转许多圈。对地球，$(I_3 - I_1)/I_1 \\approx 1/305$，欧拉预言约 305 天。观测到的**钱德勒摆动**约为 433 天，更长，因为地球不是完全刚性的。

> **注意。** 比值是 $I_1/(I_3 - I_1)$，所以扁率小时摆动周期长：要除以这个小数，不能乘以它。最后把小时换算成天。`,
  ),
  wobbleCases,
  ({ name, T, e }) => {
    const days = T / e / 24;
    return {
      prompt: t(
        `${name.en}. Treating it as rigid, how many days does its free wobble take?`,
        `${name["zh-CN"]}。把它看作刚体，它的自由摆动周期是多少天？`,
      ),
      answer: days,
      unit: "",
      mistakes: [
        miss(T / e, "That is in hours; divide by 24 for days.", "这是小时；除以 24 得天数。"),
        miss((T * e) / 24, "The wobble is slower than the spin: divide by (I₃ − I₁)/I₁.", "摆动比自转慢：要除以 (I₃ − I₁)/I₁。"),
      ],
      reason: t(
        `$T_{\\text{wobble}} = \\dfrac{T_{\\text{spin}}}{(I_3 - I_1)/I_1} = \\dfrac{${T}\\ \\mathrm{h}}{${sh(e)}} = ${qv(T / e, "h")}$, which is $${sh(days)}$ days.`,
        `$T_{\\text{摆动}} = \\dfrac{T_{\\text{自转}}}{(I_3 - I_1)/I_1} = \\dfrac{${T}\\ \\mathrm{h}}{${sh(e)}} = ${qv(T / e, "h")}$，即 $${sh(days)}$ 天。`,
      ),
      check: t(
        `The wobble lasts $${sh(1 / e)}$ turns of the body, a large number because the body is only slightly flattened. ✓`,
        `摆动一周相当于物体转 $${sh(1 / e)}$ 圈，数目很大，因为物体只是略扁。✓`,
      ),
    };
  },
);

/** freeSymmetricTop is the topic of the torque-free symmetric top: its precession seen from the body and from outside, and planetary wobble. */
export const freeSymmetricTop: TopicDef = {
  id: "free-symmetric-top",
  title: t("The Free Symmetric Top", "自由对称陀螺"),
  summary: t(
    "Find the rate (I₃ − I₁)ω₃/I₁ at which a free symmetric body's angular velocity circles its axis, the rate I₃ω₃/(I₁ cos θ) of its precession in space, and the period of a planet's free wobble.",
    "求自由对称物体的角速度绕其轴转动的速率 (I₃ − I₁)ω₃/I₁、它在空间中进动的速率 I₃ω₃/(I₁ cos θ)，以及行星自由摆动的周期。",
  ),
  strand: "mechanics",
  prerequisites: ["eulers-equations"],
  encompasses: [{ topic: "eulers-equations", weight: 0.2 }],
  intro: t(
    `Throw a plate spinning slightly off its axis and it wobbles as it flies. No torque acts on it, yet its axis does not stay put.

Euler's equations for a symmetric body describe this wobble exactly. The same motion, on a vast scale, makes the Earth's axis wander by a few metres at the poles over about fourteen months.

In this lesson we find the rates of free precession.`,
    `把盘子稍微偏离其轴旋转抛出，它飞行时会摆动。没有力矩作用在它上面，但它的轴并不保持不动。

对称物体的欧拉方程准确地描述了这种摆动。同样的运动在巨大的尺度上，使地球的自转轴在约十四个月中于两极处漂移几米。

这节课求自由进动的速率。`,
  ),
  knowledgePoints: [bodyPrecKP, spacePrecKP, wobbleKP],
};

// The heavy symmetric top

const topCases: readonly { M: number; l: number; i3: number; w3: number }[] = [
  { M: 0.2, l: 0.04, i3: 2e-4, w3: 150 },
  { M: 0.5, l: 0.05, i3: 8e-4, w3: 100 },
  { M: 0.1, l: 0.03, i3: 5e-5, w3: 300 },
  { M: 1, l: 0.1, i3: 4e-3, w3: 200 },
  { M: 0.3, l: 0.06, i3: 6e-4, w3: 120 },
  { M: 0.05, l: 0.02, i3: 1e-5, w3: 500 },
  { M: 2, l: 0.15, i3: 0.02, w3: 80 },
  { M: 0.4, l: 0.08, i3: 1.2e-3, w3: 250 },
  { M: 0.15, l: 0.025, i3: 1.5e-4, w3: 180 },
  { M: 0.8, l: 0.12, i3: 5e-3, w3: 90 },
  { M: 0.25, l: 0.05, i3: 4e-4, w3: 400 },
  { M: 1.5, l: 0.2, i3: 0.015, w3: 150 },
];

const topKP = quantityKP(
  "slow-precession-of-a-heavy-top",
  t("The slow precession of a heavy top", "重陀螺的慢进动"),
  t(
    `A top of mass $M$ spins fast about its symmetry axis, its centre of mass a distance $l$ from the point it rests on. Gravity exerts a torque of size $Mgl\\sin\\theta$, horizontal and at right angles to the axis, so it turns the angular momentum $\\mathbf L \\approx I_3\\omega_3\\hat{\\mathbf e}_3$ sideways instead of toppling the top. The axis **precesses** at

$$\\Omega = \\frac{Mgl}{I_3\\omega_3},$$

independent of the tilt. This slow precession holds when the spin is fast, $I_3\\omega_3 \\gg \\sqrt{I_1Mgl}$.

> **Watch out.** The faster the spin, the **slower** the precession: $\\omega_3$ is in the denominator.`,
    `质量为 $M$ 的陀螺绕对称轴快速自转，质心离支点的距离为 $l$。重力的力矩大小为 $Mgl\\sin\\theta$，沿水平方向且垂直于轴，所以它使角动量 $\\mathbf L \\approx I_3\\omega_3\\hat{\\mathbf e}_3$ 侧向转动，而不是使陀螺倒下。轴以

$$\\Omega = \\frac{Mgl}{I_3\\omega_3}$$

**进动**，与倾角无关。这种慢进动在自转很快、$I_3\\omega_3 \\gg \\sqrt{I_1Mgl}$ 时成立。

> **注意。** 自转越快，进动越**慢**：$\\omega_3$ 在分母上。`,
  ),
  topCases,
  ({ M, l, i3, w3 }) => {
    const O = (M * g * l) / (i3 * w3);
    return {
      prompt: withT(
        t(
          `A top of mass $${M}\\ \\mathrm{kg}$ has its centre of mass $${l}\\ \\mathrm{m}$ from its point and moment of inertia $${sh(i3)}\\ \\mathrm{kg{\\cdot}m^2}$ about its axis. It spins at $${w3}\\ \\mathrm{rad/s}$. Find the angular speed of its slow precession.`,
          `质量 $${M}\\ \\mathrm{kg}$ 的陀螺，质心离尖端 $${l}\\ \\mathrm{m}$，绕自身轴的转动惯量为 $${sh(i3)}\\ \\mathrm{kg{\\cdot}m^2}$，以 $${w3}\\ \\mathrm{rad/s}$ 自转。求它慢进动的角速度。`,
        ),
        takeG,
      ),
      answer: O,
      unit: "rad/s",
      mistakes: [
        miss((i3 * w3) / (M * g * l), "That is upside down: Ω = Mgl/(I₃ω₃).", "这上下颠倒了：Ω = Mgl/(I₃ω₃)。"),
        miss(
          (M * g * l * w3) / i3,
          "A faster spin gives a slower precession: ω₃ goes in the denominator.",
          "自转越快进动越慢：ω₃ 在分母上。",
        ),
      ],
      reason: t(
        `$Mgl = ${M} \\times 9.8 \\times ${l} = ${qv(M * g * l, "N·m")}$ and $I_3\\omega_3 = ${qv(i3 * w3, "kg·m^2/s")}$, so $\\Omega = ${qv(O, "rad/s")}$.`,
        `$Mgl = ${M} \\times 9.8 \\times ${l} = ${qv(M * g * l, "N·m")}$，$I_3\\omega_3 = ${qv(i3 * w3, "kg·m^2/s")}$，所以 $\\Omega = ${qv(O, "rad/s")}$。`,
      ),
      check: t(
        `The precession is much slower than the spin, $\\Omega/\\omega_3 = ${sh(O / w3)}$, as the slow-precession approximation needs. ✓`,
        `进动比自转慢得多，$\\Omega/\\omega_3 = ${sh(O / w3)}$，符合慢进动近似的要求。✓`,
      ),
    };
  },
);

const gyroCases: readonly { M: number; R: number; l: number; w3: number }[] = [
  { M: 0.2, R: 0.03, l: 0.04, w3: 300 },
  { M: 0.5, R: 0.05, l: 0.06, w3: 200 },
  { M: 1, R: 0.08, l: 0.1, w3: 150 },
  { M: 0.1, R: 0.025, l: 0.03, w3: 500 },
  { M: 2, R: 0.1, l: 0.12, w3: 100 },
  { M: 0.3, R: 0.04, l: 0.05, w3: 400 },
  { M: 0.8, R: 0.06, l: 0.08, w3: 250 },
  { M: 0.15, R: 0.035, l: 0.045, w3: 350 },
  { M: 1.5, R: 0.12, l: 0.15, w3: 120 },
  { M: 0.4, R: 0.05, l: 0.07, w3: 220 },
  { M: 0.6, R: 0.07, l: 0.09, w3: 180 },
  { M: 0.25, R: 0.045, l: 0.05, w3: 280 },
];

const gyroKP = quantityKP(
  "precession-period-of-a-gyroscope",
  t("The precession period of a gyroscope", "陀螺仪的进动周期"),
  t(
    `A toy gyroscope is a uniform disc, $I_3 = \\tfrac12MR^2$, on an axle whose end rests on a stand a distance $l$ from the disc. Spinning fast, it precesses round the stand once every

$$T = \\frac{2\\pi}{\\Omega} = \\frac{2\\pi I_3\\omega_3}{Mgl} = \\frac{\\pi R^2\\omega_3}{gl}.$$

The mass cancels: a heavier disc has more angular momentum and more torque in the same proportion.

> **Watch out.** A disc spinning about its axis has $I_3 = \\tfrac12MR^2$, not $MR^2$, and a period needs the $2\\pi$.`,
    `玩具陀螺仪是一个均匀圆盘，$I_3 = \\tfrac12MR^2$，装在一根轴上，轴的一端搁在支架上，离圆盘的距离为 $l$。快速自转时，它绕支架进动一周的时间为

$$T = \\frac{2\\pi}{\\Omega} = \\frac{2\\pi I_3\\omega_3}{Mgl} = \\frac{\\pi R^2\\omega_3}{gl}。$$

质量消去了：圆盘越重，角动量和力矩按相同比例增大。

> **注意。** 圆盘绕自身轴的转动惯量是 $I_3 = \\tfrac12MR^2$，不是 $MR^2$；求周期要乘 $2\\pi$。`,
  ),
  gyroCases,
  ({ M, R, l, w3 }) => {
    const i3 = 0.5 * M * R * R;
    const T = (2 * Math.PI * i3 * w3) / (M * g * l);
    return {
      prompt: withT(
        t(
          `A gyroscope is a uniform disc of mass $${M}\\ \\mathrm{kg}$ and radius $${R}\\ \\mathrm{m}$, spinning at $${w3}\\ \\mathrm{rad/s}$ on a light horizontal axle whose end rests on a stand $${l}\\ \\mathrm{m}$ from the disc. How long does one precession round the stand take?`,
          `陀螺仪是质量 $${M}\\ \\mathrm{kg}$、半径 $${R}\\ \\mathrm{m}$ 的均匀圆盘，以 $${w3}\\ \\mathrm{rad/s}$ 绕水平轻轴自转，轴端搁在离圆盘 $${l}\\ \\mathrm{m}$ 的支架上。绕支架进动一周要多长时间？`,
        ),
        takeG,
      ),
      answer: T,
      unit: "s",
      mistakes: [
        miss(2 * T, "A uniform disc has I₃ = ½MR², not MR².", "均匀圆盘 I₃ = ½MR²，不是 MR²。"),
        miss(T / (2 * Math.PI), "That is 1/Ω; the period is 2π/Ω.", "这是 1/Ω；周期是 2π/Ω。"),
      ],
      reason: t(
        `$I_3 = \\tfrac12MR^2 = ${qv(i3, "kg·m^2")}$, so $\\Omega = \\dfrac{Mgl}{I_3\\omega_3} = ${qv((M * g * l) / (i3 * w3), "rad/s")}$ and $T = 2\\pi/\\Omega = ${qv(T, "s")}$.`,
        `$I_3 = \\tfrac12MR^2 = ${qv(i3, "kg·m^2")}$，所以 $\\Omega = \\dfrac{Mgl}{I_3\\omega_3} = ${qv((M * g * l) / (i3 * w3), "rad/s")}$，$T = 2\\pi/\\Omega = ${qv(T, "s")}$。`,
      ),
      check: t(
        `Without the mass: $\\dfrac{\\pi R^2\\omega_3}{gl} = \\dfrac{\\pi \\times ${R}^2 \\times ${w3}}{9.8 \\times ${l}} = ${sh((Math.PI * R * R * w3) / (g * l))}\\ \\mathrm{s}$, the same. ✓`,
        `不用质量：$\\dfrac{\\pi R^2\\omega_3}{gl} = \\dfrac{\\pi \\times ${R}^2 \\times ${w3}}{9.8 \\times ${l}} = ${sh((Math.PI * R * R * w3) / (g * l))}\\ \\mathrm{s}$，相同。✓`,
      ),
    };
  },
);

const sleepCases: readonly { M: number; l: number; i1: number; i3: number }[] = [
  { M: 0.2, l: 0.04, i1: 4e-4, i3: 2e-4 },
  { M: 0.5, l: 0.05, i1: 1.5e-3, i3: 8e-4 },
  { M: 0.1, l: 0.03, i1: 1e-4, i3: 5e-5 },
  { M: 1, l: 0.1, i1: 0.012, i3: 4e-3 },
  { M: 0.3, l: 0.06, i1: 1.4e-3, i3: 6e-4 },
  { M: 0.05, l: 0.02, i1: 2.5e-5, i3: 1e-5 },
  { M: 2, l: 0.15, i1: 0.05, i3: 0.02 },
  { M: 0.4, l: 0.08, i1: 3e-3, i3: 1.2e-3 },
  { M: 0.15, l: 0.025, i1: 2e-4, i3: 1.5e-4 },
  { M: 0.8, l: 0.12, i1: 0.014, i3: 5e-3 },
  { M: 0.25, l: 0.05, i1: 7e-4, i3: 4e-4 },
  { M: 1.5, l: 0.2, i1: 0.07, i3: 0.015 },
];

const sleepKP = quantityKP(
  "spin-for-a-sleeping-top",
  t("The spin a sleeping top needs", "睡陀螺所需的自转"),
  t(
    `A top spinning upright, with its axis vertical, is said to **sleep**. It stays upright only if it spins fast enough: a small tilt then leads to a small precession instead of a fall. The condition, from the effective potential of the tilt angle, is

$$I_3\\omega_3 > 2\\sqrt{I_1Mgl}, \\qquad \\omega_3 > \\frac{2\\sqrt{I_1Mgl}}{I_3},$$

where $I_1$ is the moment about a horizontal axis through the point of the top. As friction slows the spin below this, the top begins to wobble and then falls.

> **Watch out.** $I_1$ is measured about the **point** of the top, not the centre of mass, and the factor is $2\\sqrt{\\ }$, not $\\sqrt{\\ }$.`,
    `轴竖直、直立旋转的陀螺称为**睡陀螺**。只有自转足够快，它才能保持直立：此时小的倾斜只引起小的进动，而不是倒下。由倾角的有效势得到的条件是

$$I_3\\omega_3 > 2\\sqrt{I_1Mgl}, \\qquad \\omega_3 > \\frac{2\\sqrt{I_1Mgl}}{I_3}，$$

其中 $I_1$ 是绕通过陀螺尖端的水平轴的转动惯量。摩擦使自转慢到低于这个值时，陀螺开始摇晃，然后倒下。

> **注意。** $I_1$ 是绕陀螺**尖端**的转动惯量，不是绕质心的；因子是 $2\\sqrt{\\ }$，不是 $\\sqrt{\\ }$。`,
  ),
  sleepCases,
  ({ M, l, i1, i3 }) => {
    const w = (2 * Math.sqrt(i1 * M * g * l)) / i3;
    return {
      prompt: withT(
        t(
          `A top of mass $${M}\\ \\mathrm{kg}$ has its centre of mass $${l}\\ \\mathrm{m}$ above its point, $I_3 = ${sh(i3)}\\ \\mathrm{kg{\\cdot}m^2}$ about its axis and $I_1 = ${sh(i1)}\\ \\mathrm{kg{\\cdot}m^2}$ about a horizontal axis through its point. What is the least spin at which it can sleep upright?`,
          `质量 $${M}\\ \\mathrm{kg}$ 的陀螺，质心在尖端上方 $${l}\\ \\mathrm{m}$，绕自身轴 $I_3 = ${sh(i3)}\\ \\mathrm{kg{\\cdot}m^2}$，绕通过尖端的水平轴 $I_1 = ${sh(i1)}\\ \\mathrm{kg{\\cdot}m^2}$。它能直立睡着的最小自转角速度是多少？`,
        ),
        takeG,
      ),
      answer: w,
      unit: "rad/s",
      mistakes: [
        miss(w / 2, "The condition is I₃ω₃ > 2√(I₁Mgl): keep the 2.", "条件是 I₃ω₃ > 2√(I₁Mgl)：要保留 2。"),
        miss(
          (2 * Math.sqrt(i3 * M * g * l)) / i3,
          "Under the root goes I₁, the moment about a horizontal axis.",
          "根号下是 I₁，即绕水平轴的转动惯量。",
        ),
      ],
      reason: t(
        `$\\sqrt{I_1Mgl} = \\sqrt{${sh(i1)} \\times ${M} \\times 9.8 \\times ${l}} = ${qv(Math.sqrt(i1 * M * g * l), "kg·m^2/s")}$, so $\\omega_3 > \\dfrac{2 \\times ${sh(Math.sqrt(i1 * M * g * l))}}{${sh(i3)}} = ${qv(w, "rad/s")}$.`,
        `$\\sqrt{I_1Mgl} = \\sqrt{${sh(i1)} \\times ${M} \\times 9.8 \\times ${l}} = ${qv(Math.sqrt(i1 * M * g * l), "kg·m^2/s")}$，所以 $\\omega_3 > \\dfrac{2 \\times ${sh(Math.sqrt(i1 * M * g * l))}}{${sh(i3)}} = ${qv(w, "rad/s")}$。`,
      ),
      check: t(
        `That is about $${sh(w / (2 * Math.PI))}$ turns per second, a brisk but reachable spin for a top of this size. ✓`,
        `约每秒 $${sh(w / (2 * Math.PI))}$ 转，对这样大小的陀螺来说转得较快但能做到。✓`,
      ),
    };
  },
);

/** heavySymmetricTop is the topic of a top in gravity: slow precession, the gyroscope and the sleeping top. */
export const heavySymmetricTop: TopicDef = {
  id: "heavy-symmetric-top",
  title: t("The Heavy Symmetric Top", "重对称陀螺"),
  summary: t(
    "Find the slow precession rate Mgl/(I₃ω₃) of a top, the precession period of a gyroscope, and the least spin 2√(I₁Mgl)/I₃ at which a top sleeps upright.",
    "求陀螺的慢进动速率 Mgl/(I₃ω₃)、陀螺仪的进动周期，以及陀螺能直立睡着的最小自转 2√(I₁Mgl)/I₃。",
  ),
  strand: "mechanics",
  prerequisites: ["free-symmetric-top"],
  encompasses: [{ topic: "free-symmetric-top", weight: 0.2 }],
  intro: t(
    `A spinning top leans over, yet instead of falling it circles slowly around. Gravity pulls it down, but on a spinning body that pull turns the axis sideways.

The faster the top spins, the slower it precesses, and above a certain spin it can even stand straight up. The same physics steers gyroscopes in ships and spacecraft.

In this lesson we find how fast tops and gyroscopes precess, and when a top can sleep.`,
    `旋转的陀螺倾斜了，却不倒下，而是慢慢绕圈。重力把它往下拉，但对于旋转的物体，这个拉力使轴侧向转动。

陀螺转得越快，进动越慢；转速超过某个值时，它甚至可以直立。同样的物理原理也为船舶和航天器中的陀螺仪导航。

这节课求陀螺和陀螺仪进动的快慢，以及陀螺何时能睡着。`,
  ),
  knowledgePoints: [topKP, gyroKP, sleepKP],
};

// Centrifugal and Coriolis forces

const earthW = 7.29e-5;
const earthR = 6.371e6;

type CorCase = { kind: "earth"; m: number; v: number; lat: number; place: Text } | { kind: "plat"; m: number; v: number; w: number };
const corCases: readonly CorCase[] = [
  { kind: "earth", m: 1000, v: 30, lat: 45, place: t("a car at latitude $45^\\circ$ N", "北纬 $45^\\circ$ 处的汽车") },
  { kind: "plat", m: 0.5, v: 2, w: 1.5 },
  { kind: "earth", m: 2e5, v: 250, lat: 60, place: t("an airliner at latitude $60^\\circ$ N", "北纬 $60^\\circ$ 处的客机") },
  { kind: "plat", m: 0.2, v: 3, w: 2 },
  { kind: "earth", m: 1e8, v: 8, lat: 30, place: t("a tanker ship at latitude $30^\\circ$ S", "南纬 $30^\\circ$ 处的油轮") },
  { kind: "plat", m: 60, v: 1.2, w: 0.8 },
  { kind: "earth", m: 0.045, v: 800, lat: 52, place: t("a rifle bullet at latitude $52^\\circ$ N", "北纬 $52^\\circ$ 处的步枪子弹") },
  { kind: "plat", m: 1.5, v: 0.5, w: 3 },
  { kind: "earth", m: 4e5, v: 80, lat: 35, place: t("a train at latitude $35^\\circ$ N", "北纬 $35^\\circ$ 处的列车") },
  { kind: "plat", m: 0.1, v: 4, w: 5 },
  { kind: "earth", m: 70, v: 10, lat: 40, place: t("a sprinter at latitude $40^\\circ$ N", "北纬 $40^\\circ$ 处的短跑运动员") },
  { kind: "plat", m: 30, v: 2.5, w: 0.4 },
];

const corKP = quantityKP(
  "coriolis-force-on-a-moving-body",
  t("The Coriolis force on a moving body", "运动物体所受的科里奥利力"),
  t(
    `In a frame turning at angular velocity $\\boldsymbol\\omega$, Newton's law holds only if two fictitious forces are added: the **centrifugal force** $-m\\boldsymbol\\omega \\times (\\boldsymbol\\omega \\times \\mathbf r)$, of size $m\\omega^2\\rho$ outward from the axis, and the **Coriolis force**

$$\\mathbf F_{\\text{Cor}} = -2m\\,\\boldsymbol\\omega \\times \\mathbf v,$$

which acts only on bodies that move in the turning frame, at right angles to their velocity.

- On a turntable, for a body moving in the plane of the turntable, $F = 2m\\omega v$.
- On the Earth, for horizontal motion at latitude $\\lambda$, only the vertical part of $\\boldsymbol\\omega$, $\\omega\\sin\\lambda$, pushes sideways: $F = 2m\\omega v\\sin\\lambda$, with $\\omega = 7.29 \\times 10^{-5}\\ \\mathrm{rad/s}$.

> **Watch out.** The factor is $2$, not $1$; and on the Earth use $\\sin\\lambda$ of the latitude, which makes the sideways force vanish at the equator.`,
    `在以角速度 $\\boldsymbol\\omega$ 转动的参考系中，必须加上两个惯性力，牛顿定律才成立：**离心力** $-m\\boldsymbol\\omega \\times (\\boldsymbol\\omega \\times \\mathbf r)$，大小为 $m\\omega^2\\rho$，背离转轴；以及**科里奥利力**

$$\\mathbf F_{\\text{科}} = -2m\\,\\boldsymbol\\omega \\times \\mathbf v，$$

它只作用于在转动参考系中运动的物体，方向垂直于速度。

- 在转盘上，物体在转盘平面内运动时，$F = 2m\\omega v$。
- 在地球上，纬度 $\\lambda$ 处水平运动时，只有 $\\boldsymbol\\omega$ 的竖直分量 $\\omega\\sin\\lambda$ 产生侧向力：$F = 2m\\omega v\\sin\\lambda$，其中 $\\omega = 7.29 \\times 10^{-5}\\ \\mathrm{rad/s}$。

> **注意。** 因子是 $2$，不是 $1$；在地球上要用纬度的 $\\sin\\lambda$，所以在赤道上侧向力为零。`,
  ),
  corCases,
  (c) => {
    if (c.kind === "plat") {
      const F = 2 * c.m * c.w * c.v;
      return {
        prompt: t(
          `A turntable turns at $${c.w}\\ \\mathrm{rad/s}$. A body of mass $${c.m}\\ \\mathrm{kg}$ slides across it at $${c.v}\\ \\mathrm{m/s}$ relative to the turntable. Find the size of the Coriolis force on it in the turntable's frame.`,
          `转盘以 $${c.w}\\ \\mathrm{rad/s}$ 转动。质量 $${c.m}\\ \\mathrm{kg}$ 的物体以相对转盘 $${c.v}\\ \\mathrm{m/s}$ 的速度在盘面上滑动。求在转盘参考系中它所受科里奥利力的大小。`,
        ),
        answer: F,
        unit: "N",
        mistakes: [
          miss(F / 2, "The Coriolis force is 2mωv: keep the 2.", "科里奥利力是 2mωv：要保留 2。"),
          miss(
            c.m * c.w * c.w * c.v,
            "mω²ρ is the centrifugal force, and it needs a distance; the Coriolis force is 2mωv.",
            "mω²ρ 是离心力，而且需要距离；科里奥利力是 2mωv。",
          ),
        ],
        reason: t(
          `The velocity lies in the plane, at right angles to $\\boldsymbol\\omega$, so $F = 2m\\omega v = 2 \\times ${c.m} \\times ${c.w} \\times ${c.v} = ${qv(F, "N")}$.`,
          `速度在盘面内，与 $\\boldsymbol\\omega$ 垂直，所以 $F = 2m\\omega v = 2 \\times ${c.m} \\times ${c.w} \\times ${c.v} = ${qv(F, "N")}$。`,
        ),
        check: t(
          `It does not depend on where on the turntable the body is, only on its velocity: unlike the centrifugal force. ✓`,
          `它与物体在转盘上的位置无关，只与速度有关：这一点与离心力不同。✓`,
        ),
      };
    }
    const s = Math.sin(rad(c.lat));
    const F = 2 * c.m * earthW * c.v * s;
    return {
      prompt: t(
        `Find the sideways Coriolis force on ${c.place.en}, of mass $${sh(c.m)}\\ \\mathrm{kg}$, moving horizontally at $${c.v}\\ \\mathrm{m/s}$. The Earth turns at $7.29 \\times 10^{-5}\\ \\mathrm{rad/s}$.`,
        `求${c.place["zh-CN"]}所受的侧向科里奥利力，其质量为 $${sh(c.m)}\\ \\mathrm{kg}$，以 $${c.v}\\ \\mathrm{m/s}$ 水平运动。地球自转角速度为 $7.29 \\times 10^{-5}\\ \\mathrm{rad/s}$。`,
      ),
      answer: F,
      unit: "N",
      mistakes: [
        miss(F / 2, "The Coriolis force is 2mωv sin λ: keep the 2.", "科里奥利力是 2mωv sin λ：要保留 2。"),
        miss(
          2 * c.m * earthW * c.v * Math.cos(rad(c.lat)),
          "Only the vertical part of ω, ω sin λ, pushes sideways on horizontal motion.",
          "只有 ω 的竖直分量 ω sin λ 对水平运动产生侧向力。",
        ),
        miss(2 * c.m * earthW * c.v, "At latitude λ only ω sin λ acts sideways.", "在纬度 λ 处只有 ω sin λ 产生侧向力。"),
      ],
      reason: t(
        `$F = 2m\\omega v\\sin\\lambda = 2 \\times ${sh(c.m)} \\times 7.29 \\times 10^{-5} \\times ${c.v} \\times \\sin ${c.lat}^\\circ = ${qv(F, "N")}$.`,
        `$F = 2m\\omega v\\sin\\lambda = 2 \\times ${sh(c.m)} \\times 7.29 \\times 10^{-5} \\times ${c.v} \\times \\sin ${c.lat}^\\circ = ${qv(F, "N")}$。`,
      ),
      check: t(
        `Compared with the weight $mg = ${qv(c.m * g, "N")}$ it is tiny, a fraction $${sh(F / (c.m * g))}$: the Coriolis force matters only over long times or distances. ✓`,
        `与重力 $mg = ${qv(c.m * g, "N")}$ 相比它极小，只占 $${sh(F / (c.m * g))}$：科里奥利力只在长时间或长距离上才显著。✓`,
      ),
    };
  },
);

type Side = "right" | "left" | "none";
const sideCategories: Record<Side, Category> = {
  right: {
    name: t("To the right of its motion", "向运动方向的右侧"),
    not: t(
      "Look again at the sense of rotation: here −2ω × v points to the other side, or vanishes.",
      "再看转动方向：这里 −2ω × v 指向另一侧，或者为零。",
    ),
  },
  left: {
    name: t("To the left of its motion", "向运动方向的左侧"),
    not: t(
      "Look again at the sense of rotation: here −2ω × v points to the other side, or vanishes.",
      "再看转动方向：这里 −2ω × v 指向另一侧，或者为零。",
    ),
  },
  none: {
    name: t("Not sideways at all", "完全没有侧向偏转"),
    not: t(
      "Here ω has a part at right angles to the motion and to the vertical, so −2ω × v does push sideways.",
      "这里 ω 有垂直于运动方向和竖直方向的分量，所以 −2ω × v 确实产生侧向力。",
    ),
  },
};

const sideCases: readonly Case<Side>[] = [
  {
    q: t(
      "A cannonball is fired due north in the northern hemisphere. Which way does the Coriolis force deflect it, looking along its path?",
      "在北半球向正北发射炮弹。沿其路径看，科里奥利力使它向哪边偏？",
    ),
    k: "right",
    reason: t(
      "In the northern hemisphere moving bodies are deflected to the **right**, whatever their direction.",
      "在北半球，运动物体无论朝哪个方向都向**右**偏。",
    ),
  },
  {
    q: t(
      "A cannonball is fired due west in the northern hemisphere. Which way is it deflected, looking along its path?",
      "在北半球向正西发射炮弹。沿其路径看，它向哪边偏？",
    ),
    k: "right",
    reason: t("The northern hemisphere deflects to the **right** in every horizontal direction.", "在北半球，任何水平方向都向**右**偏。"),
  },
  {
    q: t(
      "Wind blows due south in the southern hemisphere. Which way does the Coriolis force deflect it, looking downwind?",
      "在南半球风向正南吹。顺风看，科里奥利力使它向哪边偏？",
    ),
    k: "left",
    reason: t(
      "In the southern hemisphere $\\omega\\sin\\lambda$ points down, so bodies are deflected to the **left**.",
      "在南半球 $\\omega\\sin\\lambda$ 指向下方，所以物体向**左**偏。",
    ),
  },
  {
    q: t(
      "A ship sails due east in the southern hemisphere. Which way is it deflected, looking ahead?",
      "在南半球船向正东航行。向前看，它向哪边偏？",
    ),
    k: "left",
    reason: t("The southern hemisphere deflects to the **left**.", "在南半球向**左**偏。"),
  },
  {
    q: t(
      "A puck slides north across the ice exactly on the equator. Which way does the Coriolis force push it sideways?",
      "冰球恰在赤道上向北滑动。科里奥利力使它向哪边侧偏？",
    ),
    k: "none",
    reason: t(
      "On the equator $\\boldsymbol\\omega$ points north, parallel to the motion, so $\\boldsymbol\\omega \\times \\mathbf v = 0$: **no** deflection.",
      "在赤道上 $\\boldsymbol\\omega$ 指向北，与运动平行，所以 $\\boldsymbol\\omega \\times \\mathbf v = 0$：**没有**偏转。",
    ),
  },
  {
    q: t(
      "A train runs due east exactly on the equator. Which way does the Coriolis force push it sideways?",
      "列车恰在赤道上向正东行驶。科里奥利力使它向哪边侧偏？",
    ),
    k: "none",
    reason: t(
      "$-2\\boldsymbol\\omega \\times \\mathbf v$ points straight up here, lightening the train a little, but it has **no** sideways part.",
      "这里 $-2\\boldsymbol\\omega \\times \\mathbf v$ 竖直向上，使列车稍轻，但**没有**侧向分量。",
    ),
  },
  {
    q: t(
      "A turntable turns anticlockwise seen from above. A ball rolls across it. Which way is the ball deflected in the turntable's frame, looking along its path?",
      "从上方看转盘逆时针转动。一个球在盘上滚过。在转盘参考系中沿其路径看，球向哪边偏？",
    ),
    k: "right",
    reason: t(
      "Anticlockwise from above means $\\boldsymbol\\omega$ points up, like the northern hemisphere: deflection to the **right**.",
      "从上方看逆时针意味着 $\\boldsymbol\\omega$ 向上，与北半球相同：向**右**偏。",
    ),
  },
  {
    q: t(
      "A turntable turns clockwise seen from above. A ball rolls across it. Which way is the ball deflected in the turntable's frame, looking along its path?",
      "从上方看转盘顺时针转动。一个球在盘上滚过。在转盘参考系中沿其路径看，球向哪边偏？",
    ),
    k: "left",
    reason: t(
      "Clockwise from above means $\\boldsymbol\\omega$ points down: deflection to the **left**.",
      "从上方看顺时针意味着 $\\boldsymbol\\omega$ 向下：向**左**偏。",
    ),
  },
  {
    q: t(
      "On a merry-go-round turning anticlockwise seen from above, a bead slides up a vertical pole parallel to the axis. Which way is it pushed sideways?",
      "从上方看逆时针转动的旋转木马上，一颗珠子沿平行于转轴的竖直杆上滑。它被推向哪边？",
    ),
    k: "none",
    reason: t(
      "Its velocity is parallel to $\\boldsymbol\\omega$, so $\\boldsymbol\\omega \\times \\mathbf v = 0$: **no** Coriolis force.",
      "它的速度与 $\\boldsymbol\\omega$ 平行，所以 $\\boldsymbol\\omega \\times \\mathbf v = 0$：**没有**科里奥利力。",
    ),
  },
  {
    q: t(
      "A body sits at rest on a turning turntable, away from the axis. Which way does the Coriolis force push it?",
      "物体静止在转动的转盘上，离转轴有一段距离。科里奥利力把它推向哪边？",
    ),
    k: "none",
    reason: t(
      "At rest in the turning frame $\\mathbf v = 0$: **no** Coriolis force, only the centrifugal one.",
      "在转动参考系中静止，$\\mathbf v = 0$：**没有**科里奥利力，只有离心力。",
    ),
  },
  {
    q: t(
      "Air flows toward a low-pressure centre in Australia. Which way is it deflected, looking along its flow?",
      "在澳大利亚，空气流向低压中心。沿气流方向看，它向哪边偏？",
    ),
    k: "left",
    reason: t(
      "Australia is in the southern hemisphere: to the **left**, so cyclones there turn clockwise.",
      "澳大利亚在南半球：向**左**偏，所以那里的气旋顺时针旋转。",
    ),
  },
  {
    q: t(
      "Air flows toward a low-pressure centre over Japan. Which way is it deflected, looking along its flow?",
      "在日本上空，空气流向低压中心。沿气流方向看，它向哪边偏？",
    ),
    k: "right",
    reason: t(
      "Japan is in the northern hemisphere: to the **right**, so typhoons there turn anticlockwise.",
      "日本在北半球：向**右**偏，所以那里的台风逆时针旋转。",
    ),
  },
];

const sideKP: KnowledgePointDef = {
  id: "direction-of-coriolis-deflection",
  title: t("The direction of Coriolis deflection", "科里奥利偏转的方向"),
  explanation: t(
    `The Coriolis force $-2m\\boldsymbol\\omega \\times \\mathbf v$ is at right angles to both $\\boldsymbol\\omega$ and $\\mathbf v$. For horizontal motion, the sideways push comes from the vertical part of $\\boldsymbol\\omega$:

- where it points **up** (the northern hemisphere, or a turntable turning anticlockwise seen from above), bodies are deflected to the **right** of their motion;
- where it points **down** (the southern hemisphere, or a turntable turning clockwise), to the **left**;
- where it is zero (on the equator) or where $\\mathbf v \\parallel \\boldsymbol\\omega$, or the body is at rest, there is **no** sideways push.

This is why cyclones turn anticlockwise in the north and clockwise in the south.

> **Watch out.** The direction does not depend on which way the body moves horizontally: in the north it is always to the right.`,
    `科里奥利力 $-2m\\boldsymbol\\omega \\times \\mathbf v$ 同时垂直于 $\\boldsymbol\\omega$ 和 $\\mathbf v$。对水平运动，侧向力来自 $\\boldsymbol\\omega$ 的竖直分量：

- 它**向上**时（北半球，或从上方看逆时针转动的转盘），物体向运动方向的**右**侧偏；
- 它**向下**时（南半球，或顺时针转动的转盘），向**左**偏；
- 它为零时（赤道上），或 $\\mathbf v \\parallel \\boldsymbol\\omega$，或物体静止时，**没有**侧向力。

这就是气旋在北半球逆时针、在南半球顺时针旋转的原因。

> **注意。** 偏转方向与物体水平运动的方向无关：在北半球总是向右。`,
  ),
  generate: (rng) =>
    classify(rng, sideCategories, sideCases, t("Ask which way the vertical part of ω points. ✓", "问一问 ω 的竖直分量指向哪里。✓")),
};

const gCases: readonly { body: Text; T: number; R: number; lat: number }[] = [
  { body: t("the Earth", "地球"), T: 23.93, R: earthR, lat: 0 },
  { body: t("the Earth", "地球"), T: 23.93, R: earthR, lat: 30 },
  { body: t("the Earth", "地球"), T: 23.93, R: earthR, lat: 45 },
  { body: t("the Earth", "地球"), T: 23.93, R: earthR, lat: 60 },
  { body: t("the Earth", "地球"), T: 23.93, R: earthR, lat: 20 },
  { body: t("Jupiter", "木星"), T: 9.925, R: 7.149e7, lat: 0 },
  { body: t("Jupiter", "木星"), T: 9.925, R: 7.149e7, lat: 40 },
  { body: t("Saturn", "土星"), T: 10.56, R: 6.027e7, lat: 0 },
  { body: t("Saturn", "土星"), T: 10.56, R: 6.027e7, lat: 25 },
  { body: t("Mars", "火星"), T: 24.62, R: 3.39e6, lat: 0 },
  { body: t("Mars", "火星"), T: 24.62, R: 3.39e6, lat: 50 },
  { body: t("Neptune", "海王星"), T: 16.11, R: 2.476e7, lat: 15 },
];

const gKP = quantityKP(
  "reduction-of-apparent-gravity",
  t("The reduction of apparent gravity by the spin", "自转使视重力减小"),
  t(
    `On a spinning planet a body at rest feels, besides gravity, the centrifugal force $m\\omega^2\\rho$, where $\\rho = R\\cos\\lambda$ is its distance from the axis at latitude $\\lambda$. Only the part of it along the vertical, $m\\omega^2R\\cos\\lambda \\cdot \\cos\\lambda$, reduces the weight, so the apparent $g$ is smaller by about

$$\\Delta g = \\omega^2R\\cos^2\\lambda, \\qquad \\omega = \\frac{2\\pi}{T}.$$

It is largest on the equator and zero at the poles. On the Earth it is $0.034\\ \\mathrm{m/s^2}$ on the equator, a third of a percent.

> **Watch out.** Use the sidereal day for $T$ in seconds, and $\\cos^2\\lambda$: one $\\cos$ for the distance from the axis, one for the vertical part of the force.`,
    `在自转的行星上，静止的物体除重力外还受离心力 $m\\omega^2\\rho$，其中 $\\rho = R\\cos\\lambda$ 是纬度 $\\lambda$ 处离转轴的距离。只有它沿竖直方向的分量 $m\\omega^2R\\cos\\lambda \\cdot \\cos\\lambda$ 减小重量，所以视 $g$ 约减小

$$\\Delta g = \\omega^2R\\cos^2\\lambda, \\qquad \\omega = \\frac{2\\pi}{T}。$$

它在赤道上最大，在两极为零。在地球赤道上为 $0.034\\ \\mathrm{m/s^2}$，约千分之三。

> **注意。** $T$ 用以秒为单位的恒星日；要用 $\\cos^2\\lambda$：一个 $\\cos$ 来自离转轴的距离，一个来自力的竖直分量。`,
  ),
  gCases,
  ({ body, T, R, lat }) => {
    const w = (2 * Math.PI) / (T * 3600);
    const c = Math.cos(rad(lat));
    const dg = w * w * R * c * c;
    return {
      prompt: t(
        `${body.en} turns once in $${T}\\ \\mathrm{h}$ and has radius $${sh(R / 1000, 4)}\\ \\mathrm{km}$. By how much does its spin reduce the apparent acceleration of gravity at latitude $${lat}^\\circ$?`,
        `${body["zh-CN"]}每 $${T}\\ \\mathrm{h}$ 自转一圈，半径为 $${sh(R / 1000, 4)}\\ \\mathrm{km}$。在纬度 $${lat}^\\circ$ 处，它的自转使视重力加速度减小多少？`,
      ),
      answer: dg,
      unit: "m/s^2",
      mistakes: [
        ...(lat === 0
          ? []
          : [
              miss(
                w * w * R,
                "That holds only on the equator; at latitude λ multiply by cos²λ.",
                "这只在赤道上成立；在纬度 λ 处要乘以 cos²λ。",
              ),
              miss(
                w * w * R * c,
                "Two factors of cos λ: one for the distance from the axis, one for the vertical part.",
                "有两个 cos λ 因子：一个来自离转轴的距离，一个来自竖直分量。",
              ),
            ]),
        miss(((2 * Math.PI) / T) ** 2 * R * c * c, "Convert the period to seconds before finding ω.", "求 ω 之前先把周期换算成秒。"),
        miss(w * R * c * c, "The centrifugal acceleration is ω²ρ, not ωρ.", "离心加速度是 ω²ρ，不是 ωρ。"),
      ],
      reason: t(
        `$\\omega = \\dfrac{2\\pi}{${T} \\times 3600\\ \\mathrm{s}} = ${qv(w, "rad/s")}$, so $\\Delta g = \\omega^2R\\cos^2\\lambda = (${sh(w)})^2 \\times ${sh(R)} \\times \\cos^2 ${lat}^\\circ = ${qv(dg, "m/s^2")}$.`,
        `$\\omega = \\dfrac{2\\pi}{${T} \\times 3600\\ \\mathrm{s}} = ${qv(w, "rad/s")}$，所以 $\\Delta g = \\omega^2R\\cos^2\\lambda = (${sh(w)})^2 \\times ${sh(R)} \\times \\cos^2 ${lat}^\\circ = ${qv(dg, "m/s^2")}$。`,
      ),
      check: t(
        `On the equator it would be $\\omega^2R = ${qv(w * w * R, "m/s^2")}$; ${lat === 0 ? "this is the equator, so that is the answer" : `at $${lat}^\\circ$ the factor $\\cos^2\\lambda = ${sh(c * c)}$ makes it smaller`}. ✓`,
        `在赤道上为 $\\omega^2R = ${qv(w * w * R, "m/s^2")}$；${lat === 0 ? "这里就是赤道，所以就是答案" : `在 $${lat}^\\circ$ 处因子 $\\cos^2\\lambda = ${sh(c * c)}$ 使它变小`}。✓`,
      ),
    };
  },
);

/** centrifugalAndCoriolisForces is the topic of the fictitious forces in a turning frame: the Coriolis force, its direction and the centrifugal reduction of gravity. */
export const centrifugalAndCoriolisForces: TopicDef = {
  id: "centrifugal-and-coriolis-forces",
  title: t("Centrifugal and Coriolis Forces", "离心力和科里奥利力"),
  summary: t(
    "Find the Coriolis force 2mωv sin λ on a moving body, tell which way it deflects, and find how much the centrifugal force ω²R cos²λ reduces apparent gravity.",
    "求运动物体所受的科里奥利力 2mωv sin λ，判断它使物体向哪边偏，并求离心力使视重力减小多少 ω²R cos²λ。",
  ),
  strand: "mechanics",
  prerequisites: ["centripetal-force", "angular-momentum-as-a-vector"],
  encompasses: [],
  intro: t(
    `We live on a turning platform, the Earth. Describing motion from it, as we always do, we must add forces that no body exerts: the centrifugal force, which pushes outward from the axis, and the Coriolis force, which pushes moving bodies sideways.

They are small on the scale of a room but shape the weather: they set cyclones turning and steer ocean currents.

In this lesson we work out the fictitious forces of a turning frame.`,
    `我们生活在一个转动的平台——地球上。我们总是从地球上描述运动，因此必须加上并非由任何物体施加的力：把物体推离转轴的离心力，以及使运动物体侧偏的科里奥利力。

在房间的尺度上它们很小，却塑造了天气：它们使气旋旋转，引导洋流。

这节课计算转动参考系中的惯性力。`,
  ),
  knowledgePoints: [corKP, sideKP, gKP],
};

// The Foucault pendulum and falling bodies

const places: readonly { name: Text; lat: number }[] = [
  { name: t("Paris, at latitude $48.85^\\circ$ N", "巴黎，北纬 $48.85^\\circ$"), lat: 48.85 },
  { name: t("Beijing, at latitude $39.9^\\circ$ N", "北京，北纬 $39.9^\\circ$"), lat: 39.9 },
  { name: t("Singapore, at latitude $1.35^\\circ$ N", "新加坡，北纬 $1.35^\\circ$"), lat: 1.35 },
  { name: t("Sydney, at latitude $33.87^\\circ$ S", "悉尼，南纬 $33.87^\\circ$"), lat: 33.87 },
  { name: t("Oslo, at latitude $59.91^\\circ$ N", "奥斯陆，北纬 $59.91^\\circ$"), lat: 59.91 },
  { name: t("Shanghai, at latitude $31.23^\\circ$ N", "上海，北纬 $31.23^\\circ$"), lat: 31.23 },
  { name: t("the South Pole, at latitude $90^\\circ$ S", "南极点，南纬 $90^\\circ$"), lat: 90 },
  { name: t("Nairobi, at latitude $1.29^\\circ$ S", "内罗毕，南纬 $1.29^\\circ$"), lat: 1.29 },
  { name: t("Tokyo, at latitude $35.68^\\circ$ N", "东京，北纬 $35.68^\\circ$"), lat: 35.68 },
  { name: t("Reykjavík, at latitude $64.15^\\circ$ N", "雷克雅未克，北纬 $64.15^\\circ$"), lat: 64.15 },
  { name: t("Buenos Aires, at latitude $34.6^\\circ$ S", "布宜诺斯艾利斯，南纬 $34.6^\\circ$"), lat: 34.6 },
  { name: t("Hong Kong, at latitude $22.3^\\circ$ N", "香港，北纬 $22.3^\\circ$"), lat: 22.3 },
];

const foucaultKP = quantityKP(
  "foucault-precession-period",
  t("The precession period of a Foucault pendulum", "傅科摆的进动周期"),
  t(
    `A long pendulum free to swing in any plane is pushed sideways by the Coriolis force, a little on each swing. As a result its plane of swing turns slowly, at the rate of the vertical part of the Earth's rotation, $\\omega\\sin\\lambda$. The plane goes round once in

$$T = \\frac{T_{\\text{sidereal}}}{\\sin\\lambda} = \\frac{23.93\\ \\mathrm{h}}{\\sin\\lambda}.$$

At a pole it takes one sidereal day, as the Earth simply turns under the pendulum; on the equator it does not turn at all. Foucault showed this in Paris in 1851, the first proof of the Earth's rotation without looking at the sky.

> **Watch out.** Divide by $\\sin\\lambda$, not $\\cos\\lambda$: the period grows longer toward the equator.`,
    `可以在任何平面内摆动的长摆，每次摆动都被科里奥利力稍稍侧推。结果它的摆动平面以地球自转的竖直分量 $\\omega\\sin\\lambda$ 缓慢转动。摆动平面转一圈用时

$$T = \\frac{T_{\\text{恒星日}}}{\\sin\\lambda} = \\frac{23.93\\ \\mathrm{h}}{\\sin\\lambda}。$$

在极点上用时一个恒星日，因为地球只是在摆下面转动；在赤道上根本不转。傅科 1851 年在巴黎演示了这一点，这是不看天空而证明地球自转的第一个证据。

> **注意。** 要除以 $\\sin\\lambda$，不是 $\\cos\\lambda$：越靠近赤道，周期越长。`,
  ),
  places,
  ({ name, lat }) => {
    const s = Math.sin(rad(lat));
    const T = 23.93 / s;
    return {
      prompt: t(
        `A Foucault pendulum hangs in ${name.en}. How many hours does its plane of swing take to go round once? The sidereal day is $23.93\\ \\mathrm{h}$.`,
        `一个傅科摆悬挂在${name["zh-CN"]}。它的摆动平面转一圈需要多少小时？恒星日为 $23.93\\ \\mathrm{h}$。`,
      ),
      answer: T,
      unit: "h",
      mistakes: [
        miss(23.93 / Math.cos(rad(lat)), "The plane turns at ω sin λ, so divide by sin λ.", "摆动平面以 ω sin λ 转动，所以要除以 sin λ。"),
        miss(
          23.93 * s,
          "A smaller sin λ makes the turning slower and the period longer: divide.",
          "sin λ 越小，转动越慢，周期越长：要除。",
        ),
        miss(24 / s, "Use the sidereal day, 23.93 h, the time of one turn of the Earth.", "要用恒星日 23.93 h，即地球转一圈的时间。"),
      ],
      reason: t(
        `$\\sin ${lat}^\\circ = ${sh(s)}$, so $T = \\dfrac{23.93\\ \\mathrm{h}}{${sh(s)}} = ${qv(T, "h")}$${T > 48 ? `, about $${sh(T / 24)}$ days` : ""}.`,
        `$\\sin ${lat}^\\circ = ${sh(s)}$，所以 $T = \\dfrac{23.93\\ \\mathrm{h}}{${sh(s)}} = ${qv(T, "h")}$${T > 48 ? `，约 $${sh(T / 24)}$ 天` : ""}。`,
      ),
      check: t(
        `It is at least one sidereal day, reached only at a pole, and ${lat > 45 ? "this high latitude is fairly close to that" : "this place, nearer the equator, takes considerably longer"}. ✓`,
        `它至少是一个恒星日（只在极点达到），${lat > 45 ? "这个高纬度相当接近这个值" : "这个地方更靠近赤道，用时长得多"}。✓`,
      ),
    };
  },
);

const dropCases: readonly { h: number; lat: number; what: Text }[] = [
  { h: 100, lat: 45, what: t("a tower", "塔") },
  { h: 300, lat: 40, what: t("a tower", "塔") },
  { h: 50, lat: 30, what: t("a cliff", "悬崖") },
  { h: 828, lat: 25.2, what: t("the Burj Khalifa", "哈利法塔") },
  { h: 158, lat: 51, what: t("a mine shaft", "矿井") },
  { h: 632, lat: 31.2, what: t("the Shanghai Tower", "上海中心大厦") },
  { h: 76, lat: 52, what: t("a bell tower", "钟楼") },
  { h: 200, lat: 0, what: t("a tower", "塔") },
  { h: 400, lat: 60, what: t("a mine shaft", "矿井") },
  { h: 541, lat: 40.7, what: t("a skyscraper", "摩天大楼") },
  { h: 120, lat: 35, what: t("a cliff", "悬崖") },
  { h: 1000, lat: 48, what: t("a deep shaft", "深井") },
];

const dropKP = quantityKP(
  "eastward-deflection-of-a-falling-body",
  t("The eastward deflection of a falling body", "落体的向东偏移"),
  t(
    `A body dropped from rest falls with velocity $\\mathbf v = -gt\\,\\hat{\\mathbf z}$. The Coriolis acceleration $-2\\boldsymbol\\omega \\times \\mathbf v$ then points **east**, of size $2\\omega gt\\cos\\lambda$. Integrating twice, after falling for a time $t$ the body is east of the plumb line by

$$d = \\tfrac13\\,\\omega g t^3\\cos\\lambda, \\qquad t = \\sqrt{\\frac{2h}{g}}.$$

The top of a tower moves east a little faster than its foot, so the body, keeping that faster speed, lands east of the foot. The effect is largest at the equator.

> **Watch out.** The factor is $\\tfrac13$, from integrating $2\\omega g t\\cos\\lambda$ twice; and the falling body is deflected by the horizontal part $\\omega\\cos\\lambda$, not $\\omega\\sin\\lambda$.`,
    `从静止释放的物体以速度 $\\mathbf v = -gt\\,\\hat{\\mathbf z}$ 下落。于是科里奥利加速度 $-2\\boldsymbol\\omega \\times \\mathbf v$ 指向**东**，大小为 $2\\omega gt\\cos\\lambda$。积分两次，下落时间 $t$ 后物体偏到铅垂线以东

$$d = \\tfrac13\\,\\omega g t^3\\cos\\lambda, \\qquad t = \\sqrt{\\frac{2h}{g}}。$$

塔顶向东运动比塔底略快，物体保持这一较快的速度，所以落在塔底以东。这个效应在赤道上最大。

> **注意。** 因子是 $\\tfrac13$，来自对 $2\\omega g t\\cos\\lambda$ 积分两次；落体受水平分量 $\\omega\\cos\\lambda$ 偏转，不是 $\\omega\\sin\\lambda$。`,
  ),
  dropCases,
  ({ h, lat, what }) => {
    const tt = Math.sqrt((2 * h) / g);
    const c = Math.cos(rad(lat));
    const d = (earthW * g * tt ** 3 * c) / 3;
    return {
      prompt: withT(
        t(
          `A stone is dropped from rest down ${what.en} $${h}\\ \\mathrm{m}$ high at latitude $${lat}^\\circ$. Ignoring air, how far east of the plumb line does it land, in millimetres? The Earth turns at $7.29 \\times 10^{-5}\\ \\mathrm{rad/s}$.`,
          `在纬度 $${lat}^\\circ$ 处，从高 $${h}\\ \\mathrm{m}$ 的${what["zh-CN"]}上由静止释放一块石头。忽略空气，它落在铅垂线以东多少毫米处？地球自转角速度为 $7.29 \\times 10^{-5}\\ \\mathrm{rad/s}$。`,
        ),
        takeG,
      ),
      answer: d * 1000,
      unit: "mm",
      mistakes: [
        miss(3 * d * 1000, "Integrating 2ωgt cos λ twice gives ⅓ωgt³ cos λ.", "对 2ωgt cos λ 积分两次得 ⅓ωgt³ cos λ。"),
        miss(d * 1000 * 1.5, "Integrate the acceleration 2ωgt cos λ twice: ⅓, not ½.", "对加速度 2ωgt cos λ 积分两次：是 ⅓，不是 ½。"),
        ...(lat === 0
          ? []
          : [
              miss(
                ((earthW * g * tt ** 3 * Math.sin(rad(lat))) / 3) * 1000,
                "A vertical fall is deflected by the horizontal part ω cos λ.",
                "竖直下落受水平分量 ω cos λ 偏转。",
              ),
            ]),
      ],
      reason: t(
        `$t = \\sqrt{2h/g} = \\sqrt{2 \\times ${h}/9.8} = ${qv(tt, "s")}$, so $d = \\tfrac13 \\times 7.29 \\times 10^{-5} \\times 9.8 \\times ${sh(tt)}^3 \\times \\cos ${lat}^\\circ = ${qv(d, "m")} = ${qv(d * 1000, "mm")}$.`,
        `$t = \\sqrt{2h/g} = \\sqrt{2 \\times ${h}/9.8} = ${qv(tt, "s")}$，所以 $d = \\tfrac13 \\times 7.29 \\times 10^{-5} \\times 9.8 \\times ${sh(tt)}^3 \\times \\cos ${lat}^\\circ = ${qv(d, "m")} = ${qv(d * 1000, "mm")}$。`,
      ),
      check: t(
        `The deflection is tiny next to the height, a fraction $${sh(d / h)}$ of it, which is why it took careful experiments in deep mine shafts to measure. ✓`,
        `偏移与高度相比极小，只占 $${sh(d / h)}$，所以要在深矿井中精心实验才能测出。✓`,
      ),
    };
  },
);

const shotCases: readonly { v: number; t: number; lat: number; what: Text }[] = [
  { v: 800, t: 1.5, lat: 52, what: t("A rifle bullet", "步枪子弹") },
  { v: 50, t: 2, lat: 40, what: t("A hockey puck on long ice", "长冰面上的冰球") },
  { v: 300, t: 10, lat: 45, what: t("A long-range shell, treated as moving horizontally,", "远程炮弹（看作水平运动）") },
  { v: 900, t: 2, lat: 60, what: t("A sniper's bullet", "狙击子弹") },
  { v: 40, t: 3, lat: 30, what: t("A cricket ball", "板球") },
  {
    v: 250,
    t: 20,
    lat: 50,
    what: t("A shell in the First World War, treated as moving horizontally,", "第一次世界大战中的炮弹（看作水平运动）"),
  },
  { v: 30, t: 4, lat: 35, what: t("A curling stone, sliding fast,", "快速滑行的冰壶") },
  { v: 700, t: 3, lat: 25, what: t("A rifle bullet", "步枪子弹") },
  { v: 100, t: 5, lat: 55, what: t("An arrow from a crossbow, treated as moving horizontally,", "弩箭（看作水平运动）") },
  { v: 500, t: 8, lat: 38, what: t("A shell", "炮弹") },
  { v: 20, t: 10, lat: 48, what: t("A slow puck on a frozen lake", "冰湖上的慢速冰球") },
  { v: 1000, t: 1, lat: 65, what: t("A fast bullet", "高速子弹") },
];

const shotKP = quantityKP(
  "deflection-of-a-horizontal-projectile",
  t("The sideways deflection of a horizontal projectile", "水平抛射体的侧向偏移"),
  t(
    `A body moving horizontally at speed $v$ at latitude $\\lambda$ has a steady sideways Coriolis acceleration $a = 2\\omega v\\sin\\lambda$. Over a flight time $t$ it drifts sideways by

$$d = \\tfrac12at^2 = \\omega v t^2\\sin\\lambda,$$

to the right in the northern hemisphere and to the left in the southern. Long-range gunners must correct for it: a shell flying for a minute can land hundreds of metres off.

> **Watch out.** The $\\tfrac12$ of $\\tfrac12at^2$ cancels the $2$ of $2\\omega v$; and for horizontal motion it is the vertical part, $\\sin\\lambda$, that counts.`,
    `在纬度 $\\lambda$ 处以速率 $v$ 水平运动的物体，有恒定的侧向科里奥利加速度 $a = 2\\omega v\\sin\\lambda$。飞行时间 $t$ 内它侧向漂移

$$d = \\tfrac12at^2 = \\omega v t^2\\sin\\lambda，$$

北半球向右，南半球向左。远程炮手必须修正它：飞行一分钟的炮弹可能偏离几百米。

> **注意。** $\\tfrac12at^2$ 中的 $\\tfrac12$ 与 $2\\omega v$ 中的 $2$ 相消；水平运动要看竖直分量 $\\sin\\lambda$。`,
  ),
  shotCases,
  ({ v, t: tt, lat, what }) => {
    const s = Math.sin(rad(lat));
    const d = earthW * v * tt * tt * s;
    return {
      prompt: t(
        `${what.en} travels at $${v}\\ \\mathrm{m/s}$ for $${tt}\\ \\mathrm{s}$ at latitude $${lat}^\\circ$ N. How far sideways does the Coriolis force move it? The Earth turns at $7.29 \\times 10^{-5}\\ \\mathrm{rad/s}$.`,
        `${what["zh-CN"]}在北纬 $${lat}^\\circ$ 处以 $${v}\\ \\mathrm{m/s}$ 飞行 $${tt}\\ \\mathrm{s}$。科里奥利力使它侧向偏移多少？地球自转角速度为 $7.29 \\times 10^{-5}\\ \\mathrm{rad/s}$。`,
      ),
      answer: d,
      unit: "m",
      mistakes: [
        miss(2 * d, "d = ½at² with a = 2ωv sin λ: the ½ and the 2 cancel.", "d = ½at²，a = 2ωv sin λ：½ 与 2 相消。"),
        miss(
          earthW * v * tt * tt * Math.cos(rad(lat)),
          "For horizontal motion the vertical part ω sin λ acts.",
          "对水平运动起作用的是竖直分量 ω sin λ。",
        ),
        miss(
          2 * earthW * v * tt * s,
          "That is the sideways speed after time t; the distance needs ½at².",
          "这是时间 t 后的侧向速度；距离要用 ½at²。",
        ),
      ],
      reason: t(
        `$a = 2\\omega v\\sin\\lambda = ${qv(2 * earthW * v * s, "m/s^2")}$, so $d = \\tfrac12at^2 = \\omega vt^2\\sin\\lambda = 7.29 \\times 10^{-5} \\times ${v} \\times ${tt}^2 \\times \\sin ${lat}^\\circ = ${qv(d, "m")}$, to the right.`,
        `$a = 2\\omega v\\sin\\lambda = ${qv(2 * earthW * v * s, "m/s^2")}$，所以 $d = \\tfrac12at^2 = \\omega vt^2\\sin\\lambda = 7.29 \\times 10^{-5} \\times ${v} \\times ${tt}^2 \\times \\sin ${lat}^\\circ = ${qv(d, "m")}$，向右。`,
      ),
      check: t(
        `Over the range $vt = ${qv(v * tt, "m")}$ the drift is a fraction $${sh(d / (v * tt))}$ of it: small, but it grows with the square of the time. ✓`,
        `在射程 $vt = ${qv(v * tt, "m")}$ 上，漂移只占 $${sh(d / (v * tt))}$：很小，但它随时间的平方增长。✓`,
      ),
    };
  },
);

/** foucaultPendulumAndFallingBodies is the topic of the Coriolis effects of the Earth's rotation: the Foucault pendulum, the eastward deflection of falling bodies and the drift of projectiles. */
export const foucaultPendulumAndFallingBodies: TopicDef = {
  id: "foucault-pendulum-and-falling-bodies",
  title: t("The Foucault Pendulum and Falling Bodies", "傅科摆与落体"),
  summary: t(
    "Find the period 23.93 h/sin λ of a Foucault pendulum, the eastward deflection ⅓ωgt³ cos λ of a falling body, and the sideways drift ωvt² sin λ of a horizontal projectile.",
    "求傅科摆的周期 23.93 h/sin λ、落体的向东偏移 ⅓ωgt³ cos λ，以及水平抛射体的侧向漂移 ωvt² sin λ。",
  ),
  strand: "mechanics",
  prerequisites: ["centrifugal-and-coriolis-forces"],
  encompasses: [{ topic: "centrifugal-and-coriolis-forces", weight: 0.2 }],
  intro: t(
    `In 1851 Léon Foucault hung a heavy ball on a 67-metre wire under the dome of the Panthéon in Paris. Over the hours its plane of swing turned slowly around, and visitors watched the Earth rotate beneath it.

The Coriolis force also makes dropped stones land east of the plumb line and makes bullets drift sideways. The effects are small, but they can be measured and must be corrected for.

In this lesson we work out these effects of the Earth's rotation.`,
    `1851 年，莱昂·傅科在巴黎先贤祠的穹顶下，用一根 67 米长的钢丝挂起一个重球。几个小时里，它的摆动平面慢慢转动，参观者看到了地球在它下面转动。

科里奥利力还使落下的石头落在铅垂线以东，使子弹侧向漂移。这些效应很小，但可以测出，而且必须修正。

这节课计算地球自转的这些效应。`,
  ),
  knowledgePoints: [foucaultKP, dropKP, shotKP],
};

// Small oscillations about equilibrium

type WellCase =
  | { kind: "lj"; m: number; A: number; B: number }
  | { kind: "dw"; m: number; a: number; b: number }
  | { kind: "morse"; m: number; D: number; al: number };
const wellCases: readonly WellCase[] = [
  { kind: "lj", m: 2, A: 4, B: 8 },
  { kind: "dw", m: 0.5, a: 2, b: 8 },
  { kind: "morse", m: 1, D: 50, al: 2 },
  { kind: "lj", m: 0.5, A: 1, B: 4 },
  { kind: "dw", m: 2, a: 1, b: 18 },
  { kind: "morse", m: 0.2, D: 10, al: 3 },
  { kind: "lj", m: 1, A: 2, B: 6 },
  { kind: "dw", m: 1, a: 0.5, b: 4 },
  { kind: "morse", m: 4, D: 200, al: 0.5 },
  { kind: "lj", m: 3, A: 9, B: 12 },
  { kind: "dw", m: 0.25, a: 4, b: 1 },
  { kind: "morse", m: 0.5, D: 8, al: 5 },
];

const wellKP = quantityKP(
  "frequency-of-small-oscillations",
  t("The frequency of small oscillations about a minimum", "极小值附近小振动的频率"),
  t(
    `Near a stable equilibrium $x_0$, where $U'(x_0) = 0$ and $U''(x_0) > 0$, the potential is nearly a parabola:

$$U(x) \\approx U(x_0) + \\tfrac12U''(x_0)(x - x_0)^2.$$

So a body of mass $m$ oscillates about $x_0$ like a mass on a spring of stiffness $k = U''(x_0)$:

$$\\omega = \\sqrt{\\frac{U''(x_0)}{m}}.$$

First find the minimum from $U' = 0$, then the curvature there.

> **Watch out.** Take $U''$ at the **minimum**, not at $x = 0$ or anywhere else; at a maximum $U'' < 0$ and there is no oscillation.`,
    `在稳定平衡点 $x_0$ 附近，$U'(x_0) = 0$，$U''(x_0) > 0$，势能近似为抛物线：

$$U(x) \\approx U(x_0) + \\tfrac12U''(x_0)(x - x_0)^2。$$

所以质量为 $m$ 的物体在 $x_0$ 附近的振动，就像挂在劲度 $k = U''(x_0)$ 的弹簧上的质量：

$$\\omega = \\sqrt{\\frac{U''(x_0)}{m}}。$$

先由 $U' = 0$ 求出极小值点，再求那里的曲率。

> **注意。** $U''$ 要在**极小值点**取，不是在 $x = 0$ 或别处；在极大值点 $U'' < 0$，没有振动。`,
  ),
  wellCases,
  (c) => {
    const units = t("All quantities are in SI units.", "所有量都用国际单位。");
    if (c.kind === "lj") {
      const x0 = (2 * c.A) / c.B;
      const k = c.B ** 4 / (8 * c.A ** 3);
      const w = Math.sqrt(k / c.m);
      return {
        prompt: withT(
          t(
            `A particle of mass $${c.m}$ moves in the potential $U(x) = \\dfrac{${c.A}}{x^2} - \\dfrac{${c.B}}{x}$ for $x > 0$. Find the angular frequency of small oscillations about its minimum.`,
            `质量为 $${c.m}$ 的粒子在势 $U(x) = \\dfrac{${c.A}}{x^2} - \\dfrac{${c.B}}{x}$（$x > 0$）中运动。求它在极小值附近小振动的角频率。`,
          ),
          units,
        ),
        answer: w,
        unit: "rad/s",
        mistakes: [
          miss(k / c.m, "ω is the square root of U″/m.", "ω 是 U″/m 的平方根。"),
          miss(Math.sqrt((6 * c.A) / x0 ** 4 / c.m), "U″ has two terms, 6A/x⁴ − 2B/x³.", "U″ 有两项：6A/x⁴ − 2B/x³。"),
        ],
        reason: t(
          `$U' = -\\dfrac{${2 * c.A}}{x^3} + \\dfrac{${c.B}}{x^2} = 0$ gives $x_0 = ${sh(x0)}$. Then $U''(x_0) = \\dfrac{${6 * c.A}}{x_0^4} - \\dfrac{${2 * c.B}}{x_0^3} = ${sh(k)}$, so $\\omega = \\sqrt{${sh(k)}/${c.m}} = ${qv(w, "rad/s")}$.`,
          `$U' = -\\dfrac{${2 * c.A}}{x^3} + \\dfrac{${c.B}}{x^2} = 0$ 得 $x_0 = ${sh(x0)}$。于是 $U''(x_0) = \\dfrac{${6 * c.A}}{x_0^4} - \\dfrac{${2 * c.B}}{x_0^3} = ${sh(k)}$，所以 $\\omega = \\sqrt{${sh(k)}/${c.m}} = ${qv(w, "rad/s")}$。`,
        ),
        check: t(
          `$U''(x_0) = ${sh(k)} > 0$: it is a minimum, so the motion is an oscillation. ✓`,
          `$U''(x_0) = ${sh(k)} > 0$：是极小值，所以运动是振动。✓`,
        ),
      };
    }
    if (c.kind === "dw") {
      const x0 = Math.sqrt(c.b / (2 * c.a));
      const k = 4 * c.b;
      const w = Math.sqrt(k / c.m);
      return {
        prompt: withT(
          t(
            `A particle of mass $${c.m}$ moves in the double well $U(x) = ${c.a}x^4 - ${c.b}x^2$. Find the angular frequency of small oscillations about either minimum.`,
            `质量为 $${c.m}$ 的粒子在双势阱 $U(x) = ${c.a}x^4 - ${c.b}x^2$ 中运动。求它在任一极小值附近小振动的角频率。`,
          ),
          units,
        ),
        answer: w,
        unit: "rad/s",
        mistakes: [
          miss(
            Math.sqrt((2 * c.b) / c.m),
            "U″(0) = −2b is at the top of the hump; take U″ at the minimum, 4b.",
            "U″(0) = −2b 在势垒顶上；要在极小值点取 U″，即 4b。",
          ),
          miss(k / c.m, "ω is the square root of U″/m.", "ω 是 U″/m 的平方根。"),
        ],
        reason: t(
          `$U' = ${4 * c.a}x^3 - ${2 * c.b}x = 0$ gives minima at $x_0 = \\pm${sh(x0)}$. Then $U''(x_0) = ${12 * c.a}x_0^2 - ${2 * c.b} = ${sh(k)}$, so $\\omega = \\sqrt{${sh(k)}/${c.m}} = ${qv(w, "rad/s")}$.`,
          `$U' = ${4 * c.a}x^3 - ${2 * c.b}x = 0$ 得极小值点 $x_0 = \\pm${sh(x0)}$。于是 $U''(x_0) = ${12 * c.a}x_0^2 - ${2 * c.b} = ${sh(k)}$，所以 $\\omega = \\sqrt{${sh(k)}/${c.m}} = ${qv(w, "rad/s")}$。`,
        ),
        check: t(
          `At $x = 0$, $U'' = -${2 * c.b} < 0$: that is the hump between the wells, not a place of oscillation. ✓`,
          `在 $x = 0$ 处 $U'' = -${2 * c.b} < 0$：那是两阱之间的势垒，不是振动的位置。✓`,
        ),
      };
    }
    const k = 2 * c.D * c.al * c.al;
    const w = Math.sqrt(k / c.m);
    return {
      prompt: withT(
        t(
          `A particle of mass $${c.m}$ moves in the Morse potential $U(x) = ${c.D}\\left(1 - e^{-${c.al}x}\\right)^2$. Find the angular frequency of small oscillations about its minimum.`,
          `质量为 $${c.m}$ 的粒子在莫尔斯势 $U(x) = ${c.D}\\left(1 - e^{-${c.al}x}\\right)^2$ 中运动。求它在极小值附近小振动的角频率。`,
        ),
        units,
      ),
      answer: w,
      unit: "rad/s",
      mistakes: [
        miss(Math.sqrt((c.D * c.al * c.al) / c.m), "U″(0) = 2Dα²: keep the 2.", "U″(0) = 2Dα²：要保留 2。"),
        miss(k / c.m, "ω is the square root of U″/m.", "ω 是 U″/m 的平方根。"),
        miss(
          Math.sqrt((2 * c.D * c.al) / c.m),
          "Each derivative brings down a factor α: U″ has α².",
          "每次求导带出一个 α 因子：U″ 中是 α²。",
        ),
      ],
      reason: t(
        `The minimum is at $x = 0$, where $U = 0$. Near it $1 - e^{-\\alpha x} \\approx \\alpha x$, so $U \\approx D\\alpha^2x^2$ and $U''(0) = 2D\\alpha^2 = 2 \\times ${c.D} \\times ${c.al}^2 = ${sh(k)}$. Then $\\omega = \\sqrt{${sh(k)}/${c.m}} = ${qv(w, "rad/s")}$.`,
        `极小值在 $x = 0$，此处 $U = 0$。在它附近 $1 - e^{-\\alpha x} \\approx \\alpha x$，所以 $U \\approx D\\alpha^2x^2$，$U''(0) = 2D\\alpha^2 = 2 \\times ${c.D} \\times ${c.al}^2 = ${sh(k)}$。于是 $\\omega = \\sqrt{${sh(k)}/${c.m}} = ${qv(w, "rad/s")}$。`,
      ),
      check: t(
        `$U \\ge 0$ everywhere and $U(0) = 0$, so $x = 0$ is indeed the minimum. ✓`,
        `$U$ 处处 $\\ge 0$，且 $U(0) = 0$，所以 $x = 0$ 确实是极小值点。✓`,
      ),
    };
  },
);

const hessCases: readonly { m: number; k11: number; k22: number; k12: number; big: boolean }[] = [
  { m: 1, k11: 5, k22: 5, k12: -3, big: true },
  { m: 2, k11: 10, k22: 6, k12: -2, big: false },
  { m: 0.5, k11: 4, k22: 2, k12: 1, big: true },
  { m: 1, k11: 8, k22: 8, k12: -2, big: false },
  { m: 0.25, k11: 3, k22: 5, k12: -1, big: true },
  { m: 3, k11: 30, k22: 12, k12: 6, big: false },
  { m: 1, k11: 7, k22: 3, k12: -2, big: true },
  { m: 0.2, k11: 2, k22: 2, k12: 1.5, big: false },
  { m: 4, k11: 40, k22: 20, k12: -10, big: true },
  { m: 0.5, k11: 6, k22: 9, k12: 3, big: false },
  { m: 2, k11: 18, k22: 8, k12: 4, big: true },
  { m: 1, k11: 12, k22: 4, k12: -3, big: false },
];

const hessKP = quantityKP(
  "normal-frequencies-from-a-hessian",
  t("Normal frequencies from the matrix of second derivatives", "由二阶导数矩阵求简正频率"),
  t(
    `For two coordinates of equal mass $m$, near a minimum the potential is

$$U \\approx U_0 + \\tfrac12\\left(k_{11}\\xi_1^2 + 2k_{12}\\xi_1\\xi_2 + k_{22}\\xi_2^2\\right), \\qquad k_{ij} = \\frac{\\partial^2U}{\\partial q_i\\,\\partial q_j},$$

and the equations of motion are $m\\ddot{\\boldsymbol\\xi} = -\\mathsf K\\boldsymbol\\xi$. The normal frequencies come from the eigenvalues of the matrix $\\mathsf K$, the **Hessian**:

$$m\\omega^2 = \\frac{k_{11} + k_{22}}{2} \\pm \\sqrt{\\left(\\frac{k_{11} - k_{22}}{2}\\right)^2 + k_{12}^2}.$$

The eigenvectors are the shapes of the normal modes. The two coupled masses of the earlier lesson are the case $k_{11} = k_{22} = k + k'$, $k_{12} = -k'$.

> **Watch out.** The diagonal entries alone are not the normal frequencies unless $k_{12} = 0$; and remember the square root, $\\omega = \\sqrt{\\lambda/m}$.`,
    `对质量都为 $m$ 的两个坐标，在极小值附近势能为

$$U \\approx U_0 + \\tfrac12\\left(k_{11}\\xi_1^2 + 2k_{12}\\xi_1\\xi_2 + k_{22}\\xi_2^2\\right), \\qquad k_{ij} = \\frac{\\partial^2U}{\\partial q_i\\,\\partial q_j}，$$

运动方程为 $m\\ddot{\\boldsymbol\\xi} = -\\mathsf K\\boldsymbol\\xi$。简正频率由矩阵 $\\mathsf K$（**黑塞矩阵**）的本征值给出：

$$m\\omega^2 = \\frac{k_{11} + k_{22}}{2} \\pm \\sqrt{\\left(\\frac{k_{11} - k_{22}}{2}\\right)^2 + k_{12}^2}。$$

本征矢量就是简正模式的形状。前面课中的两个耦合质量就是 $k_{11} = k_{22} = k + k'$、$k_{12} = -k'$ 的情形。

> **注意。** 除非 $k_{12} = 0$，单看对角元并不能得到简正频率；别忘了平方根，$\\omega = \\sqrt{\\lambda/m}$。`,
  ),
  hessCases,
  ({ m, k11, k22, k12, big }) => {
    const mean = (k11 + k22) / 2;
    const r = Math.sqrt(((k11 - k22) / 2) ** 2 + k12 * k12);
    const lam = big ? mean + r : mean - r;
    const w = Math.sqrt(lam / m);
    return {
      prompt: t(
        `Two coordinates, each of mass $${m}\\ \\mathrm{kg}$, have near equilibrium the second derivatives $k_{11} = ${k11}$, $k_{22} = ${k22}$ and $k_{12} = ${k12}\\ \\mathrm{N/m}$. Find the ${big ? "higher" : "lower"} normal angular frequency.`,
        `两个坐标，质量都为 $${m}\\ \\mathrm{kg}$，在平衡点附近的二阶导数为 $k_{11} = ${k11}$、$k_{22} = ${k22}$、$k_{12} = ${k12}\\ \\mathrm{N/m}$。求${big ? "较高" : "较低"}的简正角频率。`,
      ),
      answer: w,
      unit: "rad/s",
      mistakes: [
        miss(
          Math.sqrt((big ? mean - r : mean + r) / m),
          `That is the ${big ? "lower" : "higher"} normal frequency.`,
          `这是${big ? "较低" : "较高"}的简正频率。`,
        ),
        miss(
          Math.sqrt((big ? Math.max(k11, k22) : Math.min(k11, k22)) / m),
          "The diagonal entries give the normal frequencies only when k₁₂ = 0.",
          "只有 k₁₂ = 0 时对角元才给出简正频率。",
        ),
        miss(lam / m, "ω² = λ/m: take the square root.", "ω² = λ/m：要开平方。"),
      ],
      reason: t(
        `The eigenvalues of $\\mathsf K$ are $${sh(mean)} \\pm \\sqrt{(${sh((k11 - k22) / 2)})^2 + (${k12})^2} = ${sh(mean)} \\pm ${sh(r)}$, so $\\lambda = ${sh(lam)}\\ \\mathrm{N/m}$ and $\\omega = \\sqrt{\\lambda/m} = \\sqrt{${sh(lam)}/${m}} = ${qv(w, "rad/s")}$.`,
        `$\\mathsf K$ 的本征值为 $${sh(mean)} \\pm \\sqrt{(${sh((k11 - k22) / 2)})^2 + (${k12})^2} = ${sh(mean)} \\pm ${sh(r)}$，所以 $\\lambda = ${sh(lam)}\\ \\mathrm{N/m}$，$\\omega = \\sqrt{\\lambda/m} = \\sqrt{${sh(lam)}/${m}} = ${qv(w, "rad/s")}$。`,
      ),
      check: t(
        `The two eigenvalues multiply to $\\det\\mathsf K = ${sh(k11 * k22 - k12 * k12)}$ and add to $k_{11} + k_{22} = ${sh(k11 + k22)}$; both are positive, so the equilibrium is stable. ✓`,
        `两个本征值之积为 $\\det\\mathsf K = ${sh(k11 * k22 - k12 * k12)}$，之和为 $k_{11} + k_{22} = ${sh(k11 + k22)}$；两者都为正，所以平衡是稳定的。✓`,
      ),
    };
  },
);

type Eq = "stable" | "max" | "saddle";
const equCategories: Record<Eq, Category> = {
  stable: {
    name: t("Stable: a minimum", "稳定：极小值"),
    not: t("A minimum needs both eigenvalues positive: det > 0 and trace > 0.", "极小值要求两个本征值都为正：行列式 > 0 且迹 > 0。"),
  },
  max: {
    name: t("Unstable: a maximum", "不稳定：极大值"),
    not: t("A maximum needs both eigenvalues negative: det > 0 and trace < 0.", "极大值要求两个本征值都为负：行列式 > 0 且迹 < 0。"),
  },
  saddle: {
    name: t("Unstable: a saddle", "不稳定：鞍点"),
    not: t("A saddle needs eigenvalues of opposite signs: det < 0.", "鞍点要求本征值异号：行列式 < 0。"),
  },
};

const hess = (a: number, b: number, c: number): Text => tex(`\\mathsf K = \\begin{pmatrix} ${a} & ${b} \\\\ ${b} & ${c} \\end{pmatrix}`);
const equQ = (a: number, b: number, c: number): Text => {
  const h = hess(a, b, c);
  return t(
    `An equilibrium has the matrix of second derivatives ${h.en}. What kind of equilibrium is it?`,
    `某平衡点的二阶导数矩阵为 ${h["zh-CN"]}。它是哪种平衡？`,
  );
};
const equR = (a: number, b: number, c: number, word: string, zh: string): Text => {
  const d = a * c - b * b;
  return t(
    `$\\det\\mathsf K = ${a} \\times ${c} - ${b}^2 = ${sh(d)}$ and the trace is $${sh(a + c)}$: ${word}.`,
    `$\\det\\mathsf K = ${a} \\times ${c} - ${b}^2 = ${sh(d)}$，迹为 $${sh(a + c)}$：${zh}。`,
  );
};

const equCases: readonly Case<Eq>[] = [
  {
    q: equQ(2, 0, 3),
    k: "stable",
    reason: equR(2, 0, 3, "both eigenvalues positive, a **stable** minimum", "两个本征值都为正，**稳定**的极小值"),
  },
  {
    q: equQ(2, 1, 2),
    k: "stable",
    reason: equR(2, 1, 2, "both eigenvalues positive, a **stable** minimum", "两个本征值都为正，**稳定**的极小值"),
  },
  {
    q: equQ(5, 2, 2),
    k: "stable",
    reason: equR(5, 2, 2, "both eigenvalues positive, a **stable** minimum", "两个本征值都为正，**稳定**的极小值"),
  },
  {
    q: t("A marble rests at the bottom of a round bowl. What kind of equilibrium is it?", "弹珠静止在圆碗底部。这是哪种平衡？"),
    k: "stable",
    reason: t("The bowl curves up in every direction: a **stable** minimum.", "碗在各个方向都向上弯：**稳定**的极小值。"),
  },
  {
    q: equQ(-1, 0, -4),
    k: "max",
    reason: equR(-1, 0, -4, "both eigenvalues negative, an unstable **maximum**", "两个本征值都为负，不稳定的**极大值**"),
  },
  {
    q: equQ(-3, 1, -3),
    k: "max",
    reason: equR(-3, 1, -3, "both eigenvalues negative, an unstable **maximum**", "两个本征值都为负，不稳定的**极大值**"),
  },
  {
    q: equQ(-2, -1, -3),
    k: "max",
    reason: equR(-2, -1, -3, "both eigenvalues negative, an unstable **maximum**", "两个本征值都为负，不稳定的**极大值**"),
  },
  {
    q: t(
      "A pencil is balanced on its tip, free to fall in any direction. What kind of equilibrium is it?",
      "铅笔以笔尖立住，可以向任何方向倒下。这是哪种平衡？",
    ),
    k: "max",
    reason: t("Its potential energy falls in every direction: an unstable **maximum**.", "它的势能在各个方向都下降：不稳定的**极大值**。"),
  },
  { q: equQ(2, 0, -1), k: "saddle", reason: equR(2, 0, -1, "eigenvalues of opposite signs, a **saddle**", "本征值异号，**鞍点**") },
  { q: equQ(1, 2, 1), k: "saddle", reason: equR(1, 2, 1, "eigenvalues of opposite signs, a **saddle**", "本征值异号，**鞍点**") },
  { q: equQ(1, 3, 2), k: "saddle", reason: equR(1, 3, 2, "eigenvalues of opposite signs, a **saddle**", "本征值异号，**鞍点**") },
  {
    q: t(
      "A ball rests on a mountain pass, the lowest point of a ridge between two peaks. What kind of equilibrium is it?",
      "一个球停在山口上，即两座山峰之间山脊的最低点。这是哪种平衡？",
    ),
    k: "saddle",
    reason: t(
      "Along the ridge it is a minimum, across it a maximum: a **saddle**, unstable.",
      "沿山脊是极小值，横越山脊是极大值：**鞍点**，不稳定。",
    ),
  },
];

const equKP: KnowledgePointDef = {
  id: "kinds-of-equilibrium-in-two-dimensions",
  title: t("Kinds of equilibrium in two dimensions", "二维中的平衡类型"),
  explanation: t(
    `At an equilibrium of a system with two coordinates, the signs of the two eigenvalues of the Hessian $\\mathsf K$ decide what happens:

- both positive, $\\det\\mathsf K > 0$ and $\\operatorname{tr}\\mathsf K > 0$: a **minimum**, stable, with two normal oscillations;
- both negative, $\\det\\mathsf K > 0$ and $\\operatorname{tr}\\mathsf K < 0$: a **maximum**, unstable in every direction;
- opposite signs, $\\det\\mathsf K < 0$: a **saddle**, stable along one normal direction and unstable along the other, so unstable overall.

Since the eigenvalues multiply to $\\det\\mathsf K = k_{11}k_{22} - k_{12}^2$ and add to $\\operatorname{tr}\\mathsf K = k_{11} + k_{22}$, there is no need to find them.

> **Watch out.** Positive diagonal entries do not make a minimum: a large off-diagonal $k_{12}$ can make $\\det\\mathsf K < 0$, a saddle.`,
    `对有两个坐标的系统，在平衡点处，黑塞矩阵 $\\mathsf K$ 的两个本征值的符号决定会发生什么：

- 都为正，$\\det\\mathsf K > 0$ 且 $\\operatorname{tr}\\mathsf K > 0$：**极小值**，稳定，有两个简正振动；
- 都为负，$\\det\\mathsf K > 0$ 且 $\\operatorname{tr}\\mathsf K < 0$：**极大值**，在各个方向都不稳定；
- 异号，$\\det\\mathsf K < 0$：**鞍点**，沿一个简正方向稳定，沿另一个不稳定，所以总体不稳定。

由于本征值之积为 $\\det\\mathsf K = k_{11}k_{22} - k_{12}^2$，之和为 $\\operatorname{tr}\\mathsf K = k_{11} + k_{22}$，不必求出它们。

> **注意。** 对角元为正并不保证是极小值：较大的非对角元 $k_{12}$ 可使 $\\det\\mathsf K < 0$，成为鞍点。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      equCategories,
      equCases,
      t("Check the sign of the determinant first, then of the trace. ✓", "先看行列式的符号，再看迹的符号。✓"),
    ),
};

/** smallOscillationsAboutEquilibrium is the topic of small oscillations near equilibrium: the frequency from U″, normal frequencies from the Hessian and the kinds of equilibrium. */
export const smallOscillationsAboutEquilibrium: TopicDef = {
  id: "small-oscillations-about-equilibrium",
  title: t("Small Oscillations about Equilibrium", "平衡点附近的小振动"),
  summary: t(
    "Find the frequency √(U″/m) of small oscillations about a minimum, the normal frequencies of two coordinates from the eigenvalues of the Hessian, and tell a minimum from a maximum or a saddle.",
    "求极小值附近小振动的频率 √(U″/m)，由黑塞矩阵的本征值求两个坐标的简正频率，并区分极小值、极大值和鞍点。",
  ),
  strand: "mechanics",
  prerequisites: ["coupled-oscillators"],
  encompasses: [],
  intro: t(
    `Almost any system near a stable equilibrium oscillates like a mass on a spring. Atoms in a molecule, a ball in a bowl, a planet nudged from a circular orbit: close to the bottom, every potential looks like a parabola.

So the curvature of the potential at its minimum fixes the frequency, and with several coordinates a matrix of curvatures fixes the normal modes.

In this lesson we find small oscillations about any equilibrium.`,
    `几乎任何系统在稳定平衡点附近都像弹簧上的质量那样振动。分子中的原子、碗里的球、稍离圆轨道的行星：在底部附近，每个势都像一条抛物线。

所以势在极小值处的曲率决定频率；有多个坐标时，曲率矩阵决定简正模式。

这节课求任何平衡点附近的小振动。`,
  ),
  knowledgePoints: [wellKP, hessKP, equKP],
};
