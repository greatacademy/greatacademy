import type { Figure, KnowledgePointDef, Problem, Rng, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { dec, Q, svgDocument } from "@ga/subject-math";

import { numberProblem, steps, why } from "../problems.ts";
import { reasoned } from "../wrong-reasons.ts";
import { mathText, pickChoice } from "./grade-4-fractions.ts";

// SAT Math Prep, geometry, data and problem solving: geometry problems that lead to quadratic equations, right triangles
// inside other triangles, bar graphs, probabilities from frequency tables, best-fit lines read from graphs whose axes do
// not start at zero and after the data are transformed, quadratic and exponential models, percentages of variables,
// successive percentage changes, and expressions with rates and ratios.

/** topic builds a TopicDef with the common fields filled in. */
function topic(
  id: string,
  title: Text,
  summary: Text,
  prerequisites: string[],
  standards: string[],
  knowledgePoints: KnowledgePointDef[],
  intro?: Text,
): TopicDef {
  return {
    id,
    title,
    summary,
    prerequisites,
    encompasses: [],
    xp: 10,
    standards: standards.map((s) => `CCSS.${s}`),
    knowledgePoints,
    ...(intro ? { intro } : {}),
  };
}

/** kp builds a KnowledgePointDef. */
function kp(id: string, title: Text, explanation: Text, generate: (rng: Rng) => Problem): KnowledgePointDef {
  return { id, title, explanation, generate };
}

/** Slip is a wrong value with what to say about it in English and Chinese. */
type Slip = readonly [Q | number, string, string];

/** apart keeps the slips whose values differ from the answer and from earlier slips, as mistakes. */
function apart(answer: Q | number, slips: readonly Slip[]) {
  const q = (v: Q | number) => (typeof v === "number" ? Q.of(v) : v);
  const seen: Q[] = [q(answer)];
  const out: ReturnType<typeof why>[] = [];
  for (const [v, en, zh] of slips) {
    if (seen.some((s) => s.eq(q(v)))) continue;
    seen.push(q(v));
    out.push(why(v, en, zh));
  }
  return out;
}

/** paren wraps a negative number in parentheses. */
function paren(v: number | string): string {
  const s = String(v);
  return s.startsWith("-") ? `(${s})` : s;
}

/** pq writes a rational, wrapping a negative one in parentheses. */
const pq = (v: Q) => (v.sign() < 0 ? `\\left(${v.toLatex()}\\right)` : v.toLatex());

/** qplus writes "+ v" or "- |v|" after a term, and nothing for 0. */
const qplus = (v: Q) => (v.isZero() ? "" : ` ${v.sign() < 0 ? "-" : "+"} ${v.abs().toLatex()}`);

/** dplus writes "+ v" or "- |v|" in decimals after a term, and nothing for 0. */
const dplus = (v: Q) => (v.isZero() ? "" : ` ${v.sign() < 0 ? "-" : "+"} ${dec(v.abs())}`);

/** r rounds a coordinate to one decimal place. */
const r = (v: number) => Math.round(v * 10) / 10;

// ---------------------------------------------------------------------------
// Geometry

/** modelingGeometryProblemsWithQuadraticEquations writes and solves quadratic equations for areas of rectangles and frames. */
export const modelingGeometryProblemsWithQuadraticEquations = topic(
  "modeling-geometry-problems-with-quadratic-equations",
  t("Modeling Geometry Problems With Quadratic Equations", "用二次方程解几何问题"),
  t(
    "Write a quadratic equation for the area of a rectangle or a framed region, solve it, and keep the solution that makes sense as a length.",
    "为矩形或带边框区域的面积写出二次方程，解方程，并保留能作为长度的解。",
  ),
  ["solving-quadratic-equations-by-factoring", "area-of-rectangles-and-squares"],
  ["A-CED.A.1", "G-MG.A.3"],
  [
    kp(
      "rectangles-with-related-sides",
      t("Rectangles with related sides", "边长相关的矩形"),
      t(
        "If the length of a rectangle is $d$ more than its width $w$, its area is $w(w + d)$. Setting this equal to the given area gives a quadratic equation. For an area of $60$ and a length $4$ more than the width, $w^{2} + 4w - 60 = 0$ factors as $(w + 10)(w - 6) = 0$. A width cannot be negative, so $w = 6$.\n\n> **Watch out.** The area is the width times the length, not their sum, so the equation is quadratic. Of its two roots only the positive one is a length, and once $w$ is found, the length is $w + d$.",
        "如果矩形的长比宽 $w$ 多 $d$，那么它的面积是 $w(w + d)$。令它等于给定的面积，就得到一个二次方程。若面积为 $60$，长比宽多 $4$，则 $w^{2} + 4w - 60 = 0$ 分解为 $(w + 10)(w - 6) = 0$。宽不能为负，所以 $w = 6$。\n\n> **注意。** 面积是宽乘以长，而不是两者之和，所以方程是二次的。两个根中只有正根能作为长度；求出 $w$ 后，长是 $w + d$。",
      ),
      (rng) => {
        const w = rng.int(2, 15);
        const d = rng.int(1, 9);
        const area = w * (w + d);
        const askLength = rng.bool();
        const answer = askLength ? w + d : w;
        const thing = rng.pick([
          { en: "A rectangular garden", zh: "一个矩形花园", unit: "square meters", unitZh: "平方米" },
          { en: "A rectangular rug", zh: "一块矩形地毯", unit: "square feet", unitZh: "平方英尺" },
          { en: "A rectangular poster", zh: "一张矩形海报", unit: "square inches", unitZh: "平方英寸" },
        ]);
        const dw = `${d === 1 ? "" : d}w`;
        return numberProblem({
          prompt: t(
            `${thing.en} has an area of $${area}$ ${thing.unit}. Its length is $${d}$ more than its width. What is its ${askLength ? "length" : "width"}?`,
            `${thing.zh}的面积为 $${area}$ ${thing.unitZh}，长比宽多 $${d}$。它的${askLength ? "长" : "宽"}是多少？`,
          ),
          answer,
          form: "integer",
          mistakes: apart(answer, [
            askLength
              ? [w, "This is the width. The question asks for the length.", "这是宽。题目问的是长。"]
              : [w + d, "This is the length. The question asks for the width.", "这是长。题目问的是宽。"],
            [w + 2 * d, `This is $${d}$ more than the length: it adds $${d}$ twice.`, `这比长还多 $${d}$：把 $${d}$ 加了两次。`],
            [
              area - d,
              `This subtracts $${d}$ from the area, as if the area were a sum of the sides. It is the width times the length.`,
              `这里从面积中减去了 $${d}$，好像面积是边长之和。面积是宽乘以长。`,
            ],
            [
              Q.of(area, 2),
              "This halves the area. The two sides are not equal and they multiply, not add, to give the area.",
              "这里把面积除以了 $2$。两边不相等，而且面积是两边相乘，不是相加。",
            ],
          ]),
          solution: t(
            `**Step 1: Write the equation.** Let $w$ be the width, so the length is $w + ${d}$:${steps(`w(w + ${d}) = ${area}`, `w^{2} + ${dw} - ${area} = 0`)}**Step 2: Factor and keep the positive root.**${steps(`(w + ${w + d})(w - ${w}) = 0`)}The roots are $${-(w + d)}$ and $${w}$. A width is positive, so $w = ${w}$${askLength ? ` and the length is $${w} + ${d} = ${w + d}$` : ""}.\n\n**Check.** $${w} \\times ${w + d} = ${area}$ ${thing.unit}, and $${w + d}$ is $${d}$ more than $${w}$.`,
            `**第一步：列方程。** 设宽为 $w$，则长为 $w + ${d}$：${steps(`w(w + ${d}) = ${area}`, `w^{2} + ${dw} - ${area} = 0`)}**第二步：因式分解并取正根。**${steps(`(w + ${w + d})(w - ${w}) = 0`)}两个根是 $${-(w + d)}$ 和 $${w}$。宽为正数，所以 $w = ${w}$${askLength ? `，长为 $${w} + ${d} = ${w + d}$` : ""}。\n\n**检验。** $${w} \\times ${w + d} = ${area}$ ${thing.unitZh}，而且 $${w + d}$ 比 $${w}$ 多 $${d}$。`,
          ),
        });
      },
    ),
    kp(
      "uniform-borders",
      t("Uniform borders", "宽度均匀的边框"),
      t(
        "A border of width $x$ around an $a$ by $b$ rectangle adds $x$ on each side, so the outer rectangle is $(a + 2x)$ by $(b + 2x)$. If a $6$ by $4$ photo with its frame has a total area of $80$, then $(6 + 2x)(4 + 2x) = 80$, which simplifies to $x^{2} + 5x - 14 = 0$ and $(x + 7)(x - 2) = 0$. The border width is $x = 2$.\n\n> **Watch out.** The border is on both sides, so each dimension grows by $2x$, not $x$. Keep the $4x^{2}$ term from the corners when you expand, and reject the negative root.",
        "宽为 $x$ 的边框围在 $a \\times b$ 的矩形外面，每条边都增加 $x$，所以外面的矩形是 $(a + 2x) \\times (b + 2x)$。若 $6 \\times 4$ 的照片连同相框的总面积为 $80$，则 $(6 + 2x)(4 + 2x) = 80$，化简为 $x^{2} + 5x - 14 = 0$，即 $(x + 7)(x - 2) = 0$。边框宽 $x = 2$。\n\n> **注意。** 边框在两侧都有，所以每个边长增加 $2x$，而不是 $x$。展开时要保留四个角带来的 $4x^{2}$ 项，并舍去负根。",
      ),
      (rng) => {
        const half = rng.int(2, 9);
        const a = 2 * half + 2 * rng.int(0, 4);
        const b = 2 * half;
        const x = rng.int(1, 5);
        const total = (a + 2 * x) * (b + 2 * x);
        // (a + 2x)(b + 2x) = total ⇔ x² + ((a + b)/2)x + (ab − total)/4 = 0.
        const p = (a + b) / 2;
        const c = (a * b - total) / 4;
        const other = -p - x;
        const big = (x + 1) * 2;
        return numberProblem({
          prompt: t(
            `A rectangular painting $${a}$ inches wide and $${b}$ inches tall is surrounded by a frame of uniform width $x$ inches. The painting and frame together cover $${total}$ square inches. What is the value of $x$?`,
            `一幅宽 $${a}$ 英寸、高 $${b}$ 英寸的矩形画被宽度均匀为 $x$ 英寸的画框围住。画和画框一共占 $${total}$ 平方英寸。求 $x$ 的值。`,
          ),
          answer: x,
          form: "integer",
          mistakes: apart(x, [
            [
              2 * x,
              `This is $2x$, how much the frame adds to each dimension. The frame on one side is half of that.`,
              `这是 $2x$，即画框使每个边长增加的量。一侧的画框宽只有它的一半。`,
            ],
            [
              Q.of(total - a * b, 2 * (a + b)),
              "This leaves out the $4x^{2}$ term, the four corners of the frame.",
              "这里漏掉了 $4x^{2}$ 项，即画框的四个角。",
            ],
            [
              -other,
              `This drops the sign of the other root, $${other}$. Only the positive root is a width.`,
              `这里去掉了另一个根 $${other}$ 的负号。只有正根才能作为宽度。`,
            ],
            [
              x + 1,
              `With $x = ${x + 1}$ the area would be $${a + big} \\times ${b + big} = ${(a + big) * (b + big)}$ square inches, not $${total}$.`,
              `若 $x = ${x + 1}$，面积是 $${a + big} \\times ${b + big} = ${(a + big) * (b + big)}$ 平方英寸，而不是 $${total}$。`,
            ],
          ]),
          solution: t(
            `**Step 1: Write the equation.** The outer rectangle is $${a} + 2x$ by $${b} + 2x$:${steps(`(${a} + 2x)(${b} + 2x) = ${total}`, `4x^{2} + ${2 * (a + b)}x + ${a * b} = ${total}`, `x^{2} + ${p}x - ${-c} = 0`)}**Step 2: Factor and keep the positive root.**${steps(`(x + ${-other})(x - ${x}) = 0`)}The roots are $${other}$ and $${x}$. A width is positive, so $x = ${x}$.\n\n**Check.** The outer rectangle is $${a + 2 * x}$ by $${b + 2 * x}$, and $${a + 2 * x} \\times ${b + 2 * x} = ${total}$ square inches.`,
            `**第一步：列方程。** 外面的矩形是 $(${a} + 2x) \\times (${b} + 2x)$：${steps(`(${a} + 2x)(${b} + 2x) = ${total}`, `4x^{2} + ${2 * (a + b)}x + ${a * b} = ${total}`, `x^{2} + ${p}x - ${-c} = 0`)}**第二步：因式分解并取正根。**${steps(`(x + ${-other})(x - ${x}) = 0`)}两个根是 $${other}$ 和 $${x}$。宽度为正数，所以 $x = ${x}$。\n\n**检验。** 外面的矩形是 $${a + 2 * x} \\times ${b + 2 * x}$，而 $${a + 2 * x} \\times ${b + 2 * x} = ${total}$ 平方英寸。`,
          ),
        });
      },
    ),
  ],
  t(
    "A rectangle is $2$ units longer than it is wide and has area $35$. With width $w$, $w(w + 2) = 35$, so $w^{2} + 2w - 35 = 0$ and $(w + 7)(w - 5) = 0$. Only $w = 5$ can be a width.\n\nCheck: $5 \\times 7 = 35$.\n\nIn this lesson we write quadratic equations for areas of rectangles and frames and keep the root that makes sense.",
    "一个矩形的长比宽多 $2$，面积为 $35$。设宽为 $w$，则 $w(w + 2) = 35$，所以 $w^{2} + 2w - 35 = 0$，$(w + 7)(w - 5) = 0$。只有 $w = 5$ 能作为宽。\n\n检验：$5 \\times 7 = 35$。\n\n本课我们为矩形和边框的面积列出二次方程，并保留合理的根。",
  ),
);

/** primitiveTriples are right triangles with whole sides, as [leg, leg, hypotenuse]. */
const primitiveTriples = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
  [20, 21, 29],
  [9, 40, 41],
] as const;

/** byLeg maps a leg length up to 60 to the [other leg, hypotenuse] of every whole right triangle with that leg. */
const byLeg = (() => {
  const map = new Map<number, [number, number][]>();
  for (const [p, q, h] of primitiveTriples)
    for (let k = 1; k * Math.min(p, q) <= 60; k++)
      for (const [leg, other] of [
        [p, q],
        [q, p],
      ] as const) {
        if (k * leg > 60) continue;
        const list = map.get(k * leg) ?? [];
        if (!list.some(([o]) => o === k * other)) list.push([k * other, k * h]);
        map.set(k * leg, list);
      }
  return [...map.entries()].filter(([, list]) => list.length >= 2);
})();

/** embeddedFigure draws triangle ABC with the altitude AD to BC, D between B and C. */
function embeddedFigure(bd: number, dc: number, ad: number, labels: Text): Figure {
  const scale = 240 / Math.max(bd + dc, ad * 1.6);
  const [bx, by] = [40, 20 + ad * scale];
  const dx = r(bx + bd * scale);
  const cx = r(dx + dc * scale);
  const ay = 20;
  const box = 8;
  const body =
    `<path d="M${bx} ${r(by)} L${dx} ${ay} L${cx} ${r(by)} Z"/>` +
    `<line x1="${dx}" y1="${ay}" x2="${dx}" y2="${r(by)}" stroke-dasharray="4 3"/>` +
    `<path d="M${dx} ${r(by - box)} L${r(dx + box)} ${r(by - box)} L${r(dx + box)} ${r(by)}" stroke-width="1"/>` +
    `<text x="${dx}" y="${ay - 6}">A</text><text x="${bx - 10}" y="${r(by + 4)}">B</text>` +
    `<text x="${dx}" y="${r(by + 16)}">D</text><text x="${cx + 10}" y="${r(by + 4)}">C</text>`;
  return { svg: svgDocument(Math.ceil(by + 24), body), alt: labels };
}

/** solvingProblemsWithEmbeddedRightTriangles solves triangles split by an altitude into two right triangles. */
export const solvingProblemsWithEmbeddedRightTriangles = topic(
  "solving-problems-with-embedded-right-triangles",
  t("Solving Problems With Embedded Right Triangles", "解含有嵌套直角三角形的问题"),
  t(
    "Split a triangle along an altitude into two right triangles that share a leg, and use the Pythagorean theorem and similarity to find lengths.",
    "沿高把三角形分成两个共用一条直角边的直角三角形，用勾股定理和相似求出长度。",
  ),
  ["the-pythagorean-theorem", "the-aa-similarity-criterion"],
  ["G-SRT.B.5", "8.G.B.7"],
  [
    kp(
      "two-right-triangles-sharing-a-leg",
      t("Two right triangles sharing a leg", "共用一条直角边的两个直角三角形"),
      t(
        "An altitude $AD$ from $A$ to side $BC$ splits triangle $ABC$ into two right triangles, $ABD$ and $ACD$, which share the leg $AD$. Use the Pythagorean theorem in each one: $BD = \\sqrt{AB^{2} - AD^{2}}$ and $DC = \\sqrt{AC^{2} - AD^{2}}$. When $D$ lies between $B$ and $C$, the base is $BC = BD + DC$. With $AB = 15$, $AC = 13$ and $AD = 12$, $BD = 9$, $DC = 5$ and $BC = 14$.\n\n> **Watch out.** In each small right triangle the slanted side is the hypotenuse, so subtract the square of $AD$ from its square. The base $BC$ is $BD + DC$, not the sum of the slanted sides, and the height that goes with it is $AD$.",
        "从 $A$ 到边 $BC$ 的高 $AD$ 把三角形 $ABC$ 分成两个直角三角形 $ABD$ 和 $ACD$，它们共用直角边 $AD$。在每个三角形中用勾股定理：$BD = \\sqrt{AB^{2} - AD^{2}}$，$DC = \\sqrt{AC^{2} - AD^{2}}$。当 $D$ 在 $B$、$C$ 之间时，底边 $BC = BD + DC$。若 $AB = 15$、$AC = 13$、$AD = 12$，则 $BD = 9$，$DC = 5$，$BC = 14$。\n\n> **注意。** 在每个小直角三角形中，斜着的边是斜边，所以要用它的平方减去 $AD$ 的平方。底边 $BC$ 是 $BD + DC$，不是两条斜边之和，与它对应的高是 $AD$。",
      ),
      (rng) => {
        const [ad, list] = rng.pick(byLeg);
        const [[bd, ab], [dc, ac]] = rng.sample(list, 2) as [[number, number], [number, number]];
        const askArea = rng.bool(0.3);
        const bc = bd + dc;
        const answer = askArea ? Q.of(bc * ad, 2) : Q.of(bc);
        return {
          ...numberProblem({
            prompt: t(
              `In triangle $ABC$, point $D$ lies on $\\overline{BC}$ and $\\overline{AD}$ is perpendicular to $\\overline{BC}$. If $AB = ${ab}$, $AC = ${ac}$ and $AD = ${ad}$, what is ${askArea ? "the area of triangle $ABC$" : "the length of $\\overline{BC}$"}?`,
              `在三角形 $ABC$ 中，点 $D$ 在 $\\overline{BC}$ 上，且 $\\overline{AD}$ 垂直于 $\\overline{BC}$。若 $AB = ${ab}$、$AC = ${ac}$、$AD = ${ad}$，求${askArea ? "三角形 $ABC$ 的面积" : " $\\overline{BC}$ 的长度"}。`,
            ),
            answer,
            mistakes: apart(
              answer,
              askArea
                ? [
                    [
                      Q.of(bc * ad),
                      "This is base times height without the $\\frac{1}{2}$ of a triangle's area.",
                      "这是底乘高，漏了三角形面积中的 $\\frac{1}{2}$。",
                    ],
                    [
                      Q.of(ab * ac, 2),
                      "This uses the slanted sides $AB$ and $AC$; the height must be perpendicular to the base, so use $AD$ with $BC$.",
                      "这里用了斜着的边 $AB$ 和 $AC$；高必须垂直于底，所以要用 $AD$ 和 $BC$。",
                    ],
                    [
                      Q.of(bd * ad, 2),
                      "This is the area of triangle $ABD$ alone; the base of $ABC$ is all of $BC$.",
                      "这只是三角形 $ABD$ 的面积；三角形 $ABC$ 的底是整个 $BC$。",
                    ],
                  ]
                : [
                    [
                      Q.of(ab + ac - ad),
                      "This adds the slanted sides and subtracts $AD$; find each piece of $BC$ with the Pythagorean theorem.",
                      "这里把两条斜边相加再减去 $AD$；要用勾股定理分别求出 $BC$ 的两段。",
                    ],
                    [
                      Q.of(Math.abs(bd - dc)),
                      "This subtracts the pieces, as if $D$ were outside $BC$; $D$ lies between $B$ and $C$, so add them.",
                      "这里把两段相减，好像 $D$ 在 $BC$ 之外；$D$ 在 $B$、$C$ 之间，所以要相加。",
                    ],
                    [
                      Q.of(ab + ac),
                      "This adds the slanted sides $AB$ and $AC$; the base is $BD + DC$.",
                      "这里把斜边 $AB$ 和 $AC$ 相加了；底边是 $BD + DC$。",
                    ],
                    [Q.of(bd), "This is $BD$ alone; add $DC$ as well.", "这只是 $BD$；还要加上 $DC$。"],
                  ],
            ),
            solution: t(
              `**Step 1: Find BD.** In right triangle $ABD$, $AB$ is the hypotenuse:${steps(`BD = \\sqrt{${ab}^{2} - ${ad}^{2}} = \\sqrt{${ab * ab - ad * ad}} = ${bd}`)}**Step 2: Find DC.** In right triangle $ACD$, $AC$ is the hypotenuse:${steps(`DC = \\sqrt{${ac}^{2} - ${ad}^{2}} = \\sqrt{${ac * ac - ad * ad}} = ${dc}`)}**Step 3: Add the pieces.** $D$ lies between $B$ and $C$:${steps(`BC = ${bd} + ${dc} = ${bc}`)}${askArea ? `**Step 4: Find the area.** The base $BC$ goes with the height $AD$:${steps(`\\frac{1}{2} \\times ${bc} \\times ${ad} = ${answer.toLatex()}`)}` : ""}**Check.** $${bd}^{2} + ${ad}^{2} = ${ab * ab} = ${ab}^{2}$ and $${dc}^{2} + ${ad}^{2} = ${ac * ac} = ${ac}^{2}$.`,
              `**第一步：求底边的一段。** 在直角三角形 $ABD$ 中，$AB$ 是斜边：${steps(`BD = \\sqrt{${ab}^{2} - ${ad}^{2}} = \\sqrt{${ab * ab - ad * ad}} = ${bd}`)}**第二步：求底边的另一段。** 在直角三角形 $ACD$ 中，$AC$ 是斜边：${steps(`DC = \\sqrt{${ac}^{2} - ${ad}^{2}} = \\sqrt{${ac * ac - ad * ad}} = ${dc}`)}**第三步：两段相加。** $D$ 在 $B$、$C$ 之间：${steps(`BC = ${bd} + ${dc} = ${bc}`)}${askArea ? `**第四步：求面积。** 底 $BC$ 对应的高是 $AD$：${steps(`\\frac{1}{2} \\times ${bc} \\times ${ad} = ${answer.toLatex()}`)}` : ""}**检验。** $${bd}^{2} + ${ad}^{2} = ${ab * ab} = ${ab}^{2}$，$${dc}^{2} + ${ad}^{2} = ${ac * ac} = ${ac}^{2}$。`,
            ),
          }),
          figure: embeddedFigure(
            bd,
            dc,
            ad,
            t(
              "Triangle ABC with the altitude AD drawn from A perpendicular to side BC, meeting it at D between B and C.",
              "三角形 ABC，从 A 向边 BC 作垂线 AD，垂足 D 在 B、C 之间。",
            ),
          ),
        };
      },
    ),
    kp(
      "the-altitude-to-the-hypotenuse",
      t("The altitude to the hypotenuse", "斜边上的高"),
      t(
        "In a right triangle, the altitude to the hypotenuse makes two smaller right triangles that are similar to each other and to the whole triangle. If the altitude $h$ divides the hypotenuse into pieces $p$ and $q$, similarity gives $\\frac{p}{h} = \\frac{h}{q}$, so $h^{2} = pq$. Pieces of $4$ and $9$ give an altitude of $\\sqrt{36} = 6$.\n\n> **Watch out.** The altitude is the square root of the product of the two pieces, not their average or their difference. To find a piece, divide the square of the altitude by the other piece.",
        "在直角三角形中，斜边上的高把它分成两个较小的直角三角形，它们彼此相似，也都与原三角形相似。若高 $h$ 把斜边分成 $p$ 和 $q$ 两段，由相似得 $\\frac{p}{h} = \\frac{h}{q}$，所以 $h^{2} = pq$。两段分别为 $4$ 和 $9$ 时，高为 $\\sqrt{36} = 6$。\n\n> **注意。** 高是两段之积的平方根，不是两段的平均数或差。要求其中一段，用高的平方除以另一段。",
      ),
      (rng) => {
        const h = rng.int(2, 20);
        const ds: number[] = [];
        for (let p = 1; p < h; p++) if ((h * h) % p === 0) ds.push(p);
        if (ds.length === 0) return solvingProblemsWithEmbeddedRightTriangles.knowledgePoints[1]!.generate(rng);
        const p = rng.pick(ds);
        const q = (h * h) / p;
        const askAltitude = rng.bool();
        const answer = askAltitude ? h : q;
        return {
          ...numberProblem({
            prompt: askAltitude
              ? t(
                  `In right triangle $ABC$, the right angle is at $A$, and $\\overline{AD}$ is the altitude to the hypotenuse $\\overline{BC}$. If $BD = ${p}$ and $DC = ${q}$, what is $AD$?`,
                  `在直角三角形 $ABC$ 中，直角在 $A$，$\\overline{AD}$ 是斜边 $\\overline{BC}$ 上的高。若 $BD = ${p}$、$DC = ${q}$，求 $AD$。`,
                )
              : t(
                  `In right triangle $ABC$, the right angle is at $A$, and $\\overline{AD}$ is the altitude to the hypotenuse $\\overline{BC}$. If $BD = ${p}$ and $AD = ${h}$, what is $DC$?`,
                  `在直角三角形 $ABC$ 中，直角在 $A$，$\\overline{AD}$ 是斜边 $\\overline{BC}$ 上的高。若 $BD = ${p}$、$AD = ${h}$，求 $DC$。`,
                ),
            answer,
            form: "integer",
            mistakes: apart(
              answer,
              askAltitude
                ? [
                    [
                      Q.of(p + q, 2),
                      "This is the average of the two pieces; the altitude is the square root of their product.",
                      "这是两段的平均数；高是两段之积的平方根。",
                    ],
                    [Q.of(p * q), "This is $AD^{2}$; take its square root.", "这是 $AD^{2}$；还要开平方。"],
                    [
                      Q.of(q - p),
                      "This subtracts the pieces; similarity gives $AD^{2} = BD \\times DC$.",
                      "这里把两段相减了；由相似得 $AD^{2} = BD \\times DC$。",
                    ],
                  ]
                : [
                    [
                      Q.of(h - p),
                      "This subtracts $BD$ from $AD$; similarity gives $AD^{2} = BD \\times DC$, so divide $AD^{2}$ by $BD$.",
                      "这里用 $AD$ 减去了 $BD$；由相似得 $AD^{2} = BD \\times DC$，所以用 $AD^{2}$ 除以 $BD$。",
                    ],
                    [
                      Q.of(h * p),
                      "This multiplies $AD$ by $BD$; divide $AD^{2}$ by $BD$ instead.",
                      "这里把 $AD$ 乘以 $BD$；应该用 $AD^{2}$ 除以 $BD$。",
                    ],
                    [
                      Q.of(h + p),
                      "This adds $AD$ and $BD$; divide $AD^{2}$ by $BD$ instead.",
                      "这里把 $AD$ 和 $BD$ 相加了；应该用 $AD^{2}$ 除以 $BD$。",
                    ],
                    [Q.of(h * h), "This is $AD^{2}$; divide it by $BD$ to get $DC$.", "这是 $AD^{2}$；还要除以 $BD$ 才得到 $DC$。"],
                  ],
            ),
            solution: askAltitude
              ? t(
                  `**Step 1: Use the similar triangles.** Triangles $ABD$ and $CAD$ are similar, so $\\frac{BD}{AD} = \\frac{AD}{DC}$:${steps(`AD^{2} = BD \\times DC = ${p} \\times ${q} = ${h * h}`)}**Step 2: Take the square root.** A length is positive:${steps(`AD = \\sqrt{${h * h}} = ${h}`)}**Check.** $\\frac{${p}}{${h}}$ and $\\frac{${h}}{${q}}$ both equal $${Q.of(p, h).toLatex()}$.`,
                  `**第一步：利用相似三角形。** 三角形 $ABD$ 与 $CAD$ 相似，所以 $\\frac{BD}{AD} = \\frac{AD}{DC}$：${steps(`AD^{2} = BD \\times DC = ${p} \\times ${q} = ${h * h}`)}**第二步：开平方。** 长度为正：${steps(`AD = \\sqrt{${h * h}} = ${h}`)}**检验。** $\\frac{${p}}{${h}}$ 与 $\\frac{${h}}{${q}}$ 都等于 $${Q.of(p, h).toLatex()}$。`,
                )
              : t(
                  `**Step 1: Use the similar triangles.** Triangles $ABD$ and $CAD$ are similar, so $AD^{2} = BD \\times DC$:${steps(`${h}^{2} = ${p} \\times DC`)}**Step 2: Divide.** Divide $${h * h}$ by $${p}$:${steps(`DC = \\frac{${h * h}}{${p}} = ${q}`)}**Check.** $\\frac{${p}}{${h}}$ and $\\frac{${h}}{${q}}$ both equal $${Q.of(p, h).toLatex()}$.`,
                  `**第一步：利用相似三角形。** 三角形 $ABD$ 与 $CAD$ 相似，所以 $AD^{2} = BD \\times DC$：${steps(`${h}^{2} = ${p} \\times DC`)}**第二步：相除。** 用 $${h * h}$ 除以 $${p}$：${steps(`DC = \\frac{${h * h}}{${p}} = ${q}`)}**检验。** $\\frac{${p}}{${h}}$ 与 $\\frac{${h}}{${q}}$ 都等于 $${Q.of(p, h).toLatex()}$。`,
                ),
          }),
          figure: embeddedFigure(
            p,
            q,
            h,
            t(
              "Right triangle ABC with the right angle at A and the altitude AD drawn to the hypotenuse BC.",
              "直角三角形 ABC，直角在 A，从 A 向斜边 BC 作高 AD。",
            ),
          ),
        };
      },
    ),
  ],
  t(
    "A tent pole $12$ feet tall is held by two ropes staked on opposite sides, $15$ and $13$ feet long. The pole splits the triangle of ropes and ground into two right triangles that share the pole as a leg.\n\nCheck: how far from the pole is each stake, and how far apart are the stakes?\n\nIn this lesson we split a triangle along an altitude into two right triangles and use the Pythagorean theorem and similarity to find lengths.",
    "一根 $12$ 英尺高的帐篷杆由两侧两根分别长 $15$ 英尺和 $13$ 英尺的绳子固定在地上。杆子把绳子和地面围成的三角形分成两个直角三角形，它们共用杆子这条直角边。\n\n检验：每个地桩离杆子多远？两个地桩相距多远？\n\n本课我们沿高把三角形分成两个直角三角形，用勾股定理和相似求出长度。",
  ),
);

// ---------------------------------------------------------------------------
// Bar graphs and frequency tables

/** BarSet is a bar graph: what is counted, the categories and the values on a scale with a gridline every step. */
interface BarSet {
  readonly en: string;
  readonly zh: string;
  readonly names: readonly string[];
  readonly values: readonly number[];
  readonly step: number;
}

/** barSvg draws vertical bars labeled with the category names, over a value scale with a gridline every step. */
function barSvg(d: BarSet): string {
  const top = Math.max(...d.values);
  const lines = Math.ceil(top / d.step);
  const max = lines * d.step;
  const [x0, x1, y0, y1] = [48, 304, 170, 14];
  const slot = (x1 - x0) / d.values.length;
  const y = (v: number) => r(y0 - (v / max) * (y0 - y1));
  let out = "";
  for (let k = 1; k <= lines; k++)
    out += `<line x1="${x0}" y1="${y(k * d.step)}" x2="${x1}" y2="${y(k * d.step)}" stroke-width="0.4" stroke-dasharray="2 2"/>`;
  const every = lines > 10 ? 2 : 1;
  for (let k = 0; k <= lines; k += every)
    out += `<line x1="${x0 - 4}" y1="${y(k * d.step)}" x2="${x0}" y2="${y(k * d.step)}"/><text x="${x0 - 8}" y="${y(k * d.step) + 4}" text-anchor="end">${k * d.step}</text>`;
  for (const [i, v] of d.values.entries()) {
    const bx = r(x0 + i * slot + slot * 0.2);
    out += `<rect class="accent" x="${bx}" y="${y(v)}" width="${r(slot * 0.6)}" height="${r(y0 - y(v))}" fill="currentColor" fill-opacity="0.25"/>`;
    out += `<text x="${r(x0 + (i + 0.5) * slot)}" y="${y0 + 18}">${d.names[i]}</text>`;
  }
  out += `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y1 - 6}"/>`;
  return svgDocument(y0 + 26, out);
}

/** barFigure draws a bar graph, with alt text giving each bar. */
function barFigure(d: BarSet): Figure {
  return {
    svg: barSvg(d),
    alt: t(
      `Bar graph of ${d.en}: ${d.names.map((n, i) => `${n} ${d.values[i]}`).join(", ")}.`,
      `${d.zh}的条形图：${d.names.map((n, i) => `${n} ${d.values[i]}`).join("，")}。`,
    ),
  };
}

/** barContexts are what a bar graph counts, for categories named by letters. */
const barContexts = [
  { en: "the number of books sold by five stores", zh: "五家书店售出的图书数量", who: "store", whoZh: "书店" },
  { en: "the number of members in five clubs", zh: "五个社团的成员人数", who: "club", whoZh: "社团" },
  { en: "the number of goals scored by five teams", zh: "五支球队的进球数", who: "team", whoZh: "球队" },
] as const;

/** barSet draws the values of a bar graph with five categories. */
function barSet(rng: Rng): BarSet & { readonly who: string; readonly whoZh: string } {
  const ctx = rng.pick(barContexts);
  const step = rng.pick([1, 2, 5, 10]);
  const values = Array.from({ length: 5 }, () => step * rng.int(1, 10));
  return { en: ctx.en, zh: ctx.zh, names: ["A", "B", "C", "D", "E"], values, step, who: ctx.who, whoZh: ctx.whoZh };
}

/** barGraphs reads totals, differences and percentages from bar graphs. */
export const barGraphs = topic(
  "bar-graphs",
  t("Bar Graphs", "条形图"),
  t(
    "Read values from a bar graph using its scale, and combine them into totals, differences and percentages.",
    "根据刻度从条形图中读出数值，并由此求出总和、差和百分比。",
  ),
  ["frequency-tables", "finding-a-percentage-given-two-numbers"],
  ["6.SP.B.4", "S-ID.A.1"],
  [
    kp(
      "reading-a-bar-graph",
      t("Reading values from a bar graph", "从条形图中读数"),
      t(
        "A bar graph shows a value for each category by the height of its bar. Read the height against the scale on the vertical axis, and check how much each gridline is worth: if the gridlines are $5$ apart, a bar reaching the fourth line stands for $20$. Then add or subtract the values you read to answer the question.\n\n> **Watch out.** Count gridlines only after you know what each one is worth; the number of gridlines is not the value unless they are $1$ apart. A total adds the two values, and “how much greater” subtracts them.",
        "条形图用每个条形的高度表示每一类的数值。对照纵轴的刻度读出高度，并注意每条网格线代表多少：若网格线间隔为 $5$，到达第四条线的条形表示 $20$。然后把读出的数值相加或相减来回答问题。\n\n> **注意。** 先弄清每条网格线代表多少，再数格子；除非间隔为 $1$，网格线的条数并不是数值。求总数要相加，问“多多少”要相减。",
      ),
      (rng) => {
        const d = barSet(rng);
        const [i, j] = rng.sample([0, 1, 2, 3, 4], 2) as [number, number];
        const askTotal = rng.bool();
        const vi = d.values[i]!;
        const vj = d.values[j]!;
        if (!askTotal && vi === vj) return barGraphs.knowledgePoints[0]!.generate(rng);
        const answer = askTotal ? vi + vj : Math.abs(vi - vj);
        const [hi, lo] = vi > vj ? [i, j] : [j, i];
        const sum = vi + vj;
        const diff = Math.abs(vi - vj);
        const Who = `${d.who[0]!.toUpperCase()}${d.who.slice(1)}`;
        return {
          ...numberProblem({
            prompt: askTotal
              ? t(
                  `The bar graph shows ${d.en}. What is the total for ${d.who}s ${d.names[i]} and ${d.names[j]}?`,
                  `条形图显示了${d.zh}。${d.whoZh} ${d.names[i]} 与 ${d.names[j]} 的总数是多少？`,
                )
              : t(
                  `The bar graph shows ${d.en}. How much greater is the value for ${d.who} ${d.names[hi]} than for ${d.who} ${d.names[lo]}?`,
                  `条形图显示了${d.zh}。${d.whoZh} ${d.names[hi]} 的数值比${d.whoZh} ${d.names[lo]} 多多少？`,
                ),
            answer,
            form: "integer",
            mistakes: apart(answer, [
              askTotal
                ? [diff, "This is the difference of the two bars. The question asks for their total.", "这是两个条形的差。题目问的是总数。"]
                : [
                    sum,
                    "This is the total of the two bars. The question asks how much greater one is.",
                    "这是两个条形的总数。题目问的是多多少。",
                  ],
              [
                sum / d.step,
                `This counts gridlines, $${sum / d.step}$ for the two bars together, instead of reading their values. Each gridline is worth $${d.step}$.`,
                `这里数的是网格线，两个条形一共 $${sum / d.step}$ 条，而没有读出数值。每条网格线代表 $${d.step}$。`,
              ],
              [
                diff / d.step,
                `This counts the $${diff / d.step}$ gridlines between the tops of the bars instead of reading their values. Each gridline is worth $${d.step}$.`,
                `这里数的是两个条形顶端之间的 $${diff / d.step}$ 条网格线，而没有读出数值。每条网格线代表 $${d.step}$。`,
              ],
            ]),
            solution: t(
              `**Step 1: Read the bars.** Each gridline is worth $${d.step}$. ${Who} ${d.names[i]} has $${vi}$ and ${d.who} ${d.names[j]} has $${vj}$.\n\n**Step 2: ${askTotal ? "Add" : "Subtract"}.**${steps(askTotal ? `${vi} + ${vj} = ${answer}` : `${Math.max(vi, vj)} - ${Math.min(vi, vj)} = ${answer}`)}**Check.** ${askTotal ? `$${answer} - ${vj} = ${vi}$, the value of ${d.who} ${d.names[i]}.` : `$${Math.min(vi, vj)} + ${answer} = ${Math.max(vi, vj)}$, the value of ${d.who} ${d.names[hi]}.`}`,
              `**第一步：读出条形的数值。** 每条网格线代表 $${d.step}$。${d.whoZh} ${d.names[i]} 为 $${vi}$，${d.whoZh} ${d.names[j]} 为 $${vj}$。\n\n**第二步：${askTotal ? "相加" : "相减"}。**${steps(askTotal ? `${vi} + ${vj} = ${answer}` : `${Math.max(vi, vj)} - ${Math.min(vi, vj)} = ${answer}`)}**检验。** ${askTotal ? `$${answer} - ${vj} = ${vi}$，正是${d.whoZh} ${d.names[i]} 的数值。` : `$${Math.min(vi, vj)} + ${answer} = ${Math.max(vi, vj)}$，正是${d.whoZh} ${d.names[hi]} 的数值。`}`,
            ),
          }),
          figure: barFigure(d),
        };
      },
    ),
    kp(
      "percentages-from-a-bar-graph",
      t("Percentages from a bar graph", "由条形图求百分比"),
      t(
        "To find what percent of the whole one category is, add the heights of all the bars to get the total, divide the category's value by the total, and multiply by $100$. If five bars show $10$, $20$, $5$, $10$ and $5$, the total is $50$, so the first category is $\\frac{10}{50} = 20\\%$ of the whole.\n\n> **Watch out.** Divide by the total of all the bars, not by the tallest bar, and do not assume the bars are equal. The value of the bar itself is a count, not a percent.",
        "要求某一类占总体的百分比，先把所有条形的高度相加得到总数，再用这一类的数值除以总数并乘以 $100$。若五个条形分别为 $10$、$20$、$5$、$10$、$5$，总数为 $50$，第一类占总体的 $\\frac{10}{50} = 20\\%$。\n\n> **注意。** 要除以所有条形的总数，而不是最高的条形，也不要以为各条形相等。条形本身的数值是个数，不是百分比。",
      ),
      (rng) => {
        const d = barSet(rng);
        const total = d.values.reduce((s, v) => s + v, 0);
        const i = rng.int(0, 4);
        const pct = Q.of(100 * d.values[i]!, total);
        if (!pct.mul(Q.of(10)).isInteger()) return barGraphs.knowledgePoints[1]!.generate(rng);
        const vi = d.values[i]!;
        const top = Math.max(...d.values);
        return {
          ...numberProblem({
            prompt: t(
              `The bar graph shows ${d.en}. What percent of the total belongs to ${d.who} ${d.names[i]}?`,
              `条形图显示了${d.zh}。${d.whoZh} ${d.names[i]} 占总数的百分之几？`,
            ),
            answer: pct,
            form: "decimal",
            unit: "%",
            mistakes: apart(pct, [
              [
                vi,
                `This is the value of the bar itself, not a percent. Divide it by the total, $${total}$.`,
                `这是条形本身的数值，不是百分比。要把它除以总数 $${total}$。`,
              ],
              [
                Q.of(100 * vi, top),
                `This divides by the tallest bar, $${top}$, instead of by the total of all the bars, $${total}$.`,
                `这里除以的是最高的条形 $${top}$，而不是所有条形的总数 $${total}$。`,
              ],
              [
                20,
                "This assumes the five bars are equal, each $20\\%$ of the whole. They have different heights.",
                "这里以为五个条形相等，各占 $20\\%$。实际上它们高度不同。",
              ],
            ]),
            solution: t(
              `**Step 1: Find the total.**${steps(`${d.values.join(" + ")} = ${total}`)}**Step 2: Divide and multiply by $100$.**${steps(`\\frac{${vi}}{${total}} \\times 100 = ${dec(pct)}\\%`)}**Check.** $${dec(pct)}\\%$ of $${total}$ is $${dec(pct.div(Q.of(100)))} \\times ${total} = ${vi}$, the value of ${d.who} ${d.names[i]}.`,
              `**第一步：求总数。**${steps(`${d.values.join(" + ")} = ${total}`)}**第二步：相除再乘以一百。**${steps(`\\frac{${vi}}{${total}} \\times 100 = ${dec(pct)}\\%`)}**检验。** $${total}$ 的 $${dec(pct)}\\%$ 是 $${dec(pct.div(Q.of(100)))} \\times ${total} = ${vi}$，正是${d.whoZh} ${d.names[i]} 的数值。`,
            ),
          }),
          figure: barFigure(d),
        };
      },
    ),
  ],
  t(
    "A bar graph with gridlines every $5$ shows store A at the fifth line and store B at the third, so A sold $25$ books and B sold $15$. A sold $25 - 15 = 10$ more.\n\nCheck: $15 + 10 = 25$.\n\nIn this lesson we read values from bar graphs using their scales and combine them into totals, differences and percentages.",
    "一张网格线间隔为 $5$ 的条形图中，书店 A 到第五条线，书店 B 到第三条线，所以 A 卖出 $25$ 本，B 卖出 $15$ 本。A 比 B 多卖 $25 - 15 = 10$ 本。\n\n检验：$15 + 10 = 25$。\n\n本课我们根据刻度从条形图中读数，并求出总和、差和百分比。",
  ),
);

/** freqTable writes a frequency table of values and how often each occurs. */
function freqTable(head: Text, values: readonly number[], freqs: readonly number[]): Text {
  const row = (h: string, xs: readonly (number | string)[]) => `${h} & ${xs.join(" & ")}`;
  const make = (h: string, f: string) =>
    `$$\\begin{array}{c|${"c".repeat(values.length)}} ${row(`\\text{${h}}`, values)} \\\\ \\hline ${row(`\\text{${f}}`, freqs)} \\end{array}$$`;
  return t(make(head.en, "Frequency"), make(head["zh-CN"], "频数"));
}

/** freqContexts are the data a frequency table counts. */
const freqContexts = [
  {
    head: t("Pets", "宠物数"),
    en: "the number of pets owned by each student in a class",
    zh: "某班每位学生养的宠物数",
    one: "student",
    ones: "students",
    oneZh: "学生",
    what: "pets",
    whatZh: "只宠物",
  },
  {
    head: t("Siblings", "兄弟姐妹数"),
    en: "the number of siblings of each person in a group",
    zh: "一组人中每个人的兄弟姐妹数",
    one: "person",
    ones: "people",
    oneZh: "人",
    what: "siblings",
    whatZh: "个兄弟姐妹",
  },
  {
    head: t("Books", "图书数"),
    en: "the number of books each member of a club read last month",
    zh: "某社团每位成员上个月读的图书数",
    one: "member",
    ones: "members",
    oneZh: "成员",
    what: "books",
    whatZh: "本书",
  },
] as const;

/** calculatingProbabilitiesFromFrequencyTables finds probabilities of events from frequency tables. */
export const calculatingProbabilitiesFromFrequencyTables = topic(
  "calculating-probabilities-from-frequency-tables",
  t("Calculating Probabilities From Frequency Tables", "由频数表计算概率"),
  t(
    "Find the probability that a randomly chosen member of a data set has a given value or a value in a given range.",
    "求从数据集中随机选出的成员取某个值或落在某个范围内的概率。",
  ),
  ["frequency-tables", "single-events-in-probability"],
  ["S-CP.A.4", "7.SP.C.5"],
  [
    kp(
      "probability-of-a-value",
      t("The probability of one value", "取某个值的概率"),
      t(
        "If one member of a data set is chosen at random, each member is equally likely. The probability of a value is its frequency divided by the total of all the frequencies. In a table where $6$ of $30$ students own exactly $2$ pets, the probability that a randomly chosen student owns $2$ pets is $\\frac{6}{30} = \\frac{1}{5}$.\n\n> **Watch out.** The numerator is the frequency of the value, not the value itself, and the denominator is the total of all the frequencies. The values in the top row are not equally likely, so the probability is not $\\frac{1}{5}$ unless the table says so.",
        "从数据集中随机选出一个成员时，每个成员被选中的可能性相同。某个值的概率等于它的频数除以所有频数的总和。若表中 $30$ 名学生里有 $6$ 名恰好养 $2$ 只宠物，那么随机选出的学生养 $2$ 只宠物的概率是 $\\frac{6}{30} = \\frac{1}{5}$。\n\n> **注意。** 分子是这个值的频数，而不是这个值本身；分母是所有频数的总和。第一行的各个值并不等可能，所以概率一般不是 $\\frac{1}{5}$。",
      ),
      (rng) => {
        const ctx = rng.pick(freqContexts);
        const values = [0, 1, 2, 3, 4];
        const freqs = values.map(() => rng.int(1, 15));
        const total = freqs.reduce((s, f) => s + f, 0);
        const v = rng.int(0, 4);
        const answer = Q.of(freqs[v]!, total);
        const f = freqs[v]!;
        const reduced = answer.d === BigInt(total) ? "" : ` = ${answer.toLatex()}`;
        return numberProblem({
          prompt: t(
            `The table shows ${ctx.en}. ${freqTable(ctx.head, values, freqs).en}If one ${ctx.one} is chosen at random, what is the probability that the ${ctx.one} has exactly $${v}$ ${ctx.what}?`,
            `下表给出${ctx.zh}。${freqTable(ctx.head, values, freqs)["zh-CN"]}随机选出一名${ctx.oneZh}，这名${ctx.oneZh}恰好有 $${v}$ ${ctx.whatZh}的概率是多少？`,
          ),
          answer,
          form: "fraction",
          mistakes: apart(answer, [
            [
              Q.of(f, 100),
              `This divides by $100$. There are $${total}$ ${ctx.ones} in all, so divide by $${total}$.`,
              `这里除以了 $100$。总共有 $${total}$ 名${ctx.oneZh}，应除以 $${total}$。`,
            ],
            [
              Q.of(1, 5),
              "This treats the five values as equally likely. Their frequencies are different.",
              "这里把五个值当成了等可能。它们的频数并不相同。",
            ],
            [
              Q.of(v, total),
              `This uses the value $${v}$ instead of its frequency, $${f}$.`,
              `这里用的是值 $${v}$，而不是它的频数 $${f}$。`,
            ],
            [
              Q.of(f, total - f),
              `This divides by the $${total - f}$ ${ctx.ones} who do not have $${v}$ ${ctx.what}. Divide by all $${total}$.`,
              `这里除以的是不满足条件的 $${total - f}$ 名${ctx.oneZh}。应除以全部 $${total}$ 名。`,
            ],
          ]),
          solution: t(
            `**Step 1: Find the total.** Add all the frequencies:${steps(`${freqs.join(" + ")} = ${total}`)}**Step 2: Divide the frequency by the total.** $${f}$ ${ctx.ones} have $${v}$ ${ctx.what}, so the probability is${steps(`\\frac{${f}}{${total}}${reduced}`)}**Check.** $${answer.toLatex()}$ of the $${total}$ ${ctx.ones} is $${f}$, the frequency in the table.`,
            `**第一步：求总数。** 把所有频数相加：${steps(`${freqs.join(" + ")} = ${total}`)}**第二步：频数除以总数。** 有 $${f}$ 名${ctx.oneZh}有 $${v}$ ${ctx.whatZh}，所以概率为${steps(`\\frac{${f}}{${total}}${reduced}`)}**检验。** $${total}$ 名${ctx.oneZh}的 $${answer.toLatex()}$ 是 $${f}$ 名，正是表中的频数。`,
          ),
        });
      },
    ),
    kp(
      "probability-of-a-range-of-values",
      t("The probability of a range of values", "落在某个范围内的概率"),
      t(
        'For an event such as "at least $2$" or "fewer than $2$", add the frequencies of every value that satisfies it, then divide by the total. "At least $2$" includes $2$ itself, while "more than $2$" does not. If the frequencies of $2$, $3$ and $4$ are $5$, $3$ and $2$ out of $25$, then the probability of at least $2$ is $\\frac{10}{25} = \\frac{2}{5}$.\n\n> **Watch out.** Decide first whether the boundary value belongs to the event: “at least” includes it, “more than” and “fewer than” do not. Divide by the total of all the frequencies, not by the number outside the event.',
        "对于“至少 $2$”或“少于 $2$”这样的事件，把满足条件的每个值的频数相加，再除以总数。“至少 $2$”包括 $2$ 本身，而“多于 $2$”不包括。若 $25$ 个数据中 $2$、$3$、$4$ 的频数分别为 $5$、$3$、$2$，则至少为 $2$ 的概率是 $\\frac{10}{25} = \\frac{2}{5}$。\n\n> **注意。** 先判断边界值是否属于这个事件：“至少”包括它，“多于”和“少于”都不包括。要除以所有频数的总和，而不是事件之外的个数。",
      ),
      (rng) => {
        const ctx = rng.pick(freqContexts);
        const values = [0, 1, 2, 3, 4];
        const freqs = values.map(() => rng.int(1, 15));
        const total = freqs.reduce((s, f) => s + f, 0);
        const k = rng.int(1, 3);
        const kind = rng.pick(["atLeast", "moreThan", "fewerThan"] as const);
        const keep = (v: number) => (kind === "atLeast" ? v >= k : kind === "moreThan" ? v > k : v < k);
        const count = values.filter(keep).reduce((s, v) => s + freqs[v]!, 0);
        const answer = Q.of(count, total);
        const nearCount = kind === "atLeast" ? count - freqs[k]! : kind === "moreThan" ? count + freqs[k]! : count + freqs[k]!;
        const phraseEn = { atLeast: `at least $${k}$`, moreThan: `more than $${k}$`, fewerThan: `fewer than $${k}$` }[kind];
        const phraseZh = { atLeast: `至少 $${k}$`, moreThan: `多于 $${k}$`, fewerThan: `少于 $${k}$` }[kind];
        const kept = values.filter(keep);
        const reduced = answer.d === BigInt(total) ? "" : ` = ${answer.toLatex()}`;
        const sumOf = kept.length === 1 ? `${count}` : `${kept.map((v) => freqs[v]).join(" + ")} = ${count}`;
        return numberProblem({
          prompt: t(
            `The table shows ${ctx.en}. ${freqTable(ctx.head, values, freqs).en}If one ${ctx.one} is chosen at random, what is the probability that the ${ctx.one} has ${phraseEn} ${ctx.what}?`,
            `下表给出${ctx.zh}。${freqTable(ctx.head, values, freqs)["zh-CN"]}随机选出一名${ctx.oneZh}，这名${ctx.oneZh}有${phraseZh} ${ctx.whatZh}的概率是多少？`,
          ),
          answer,
          form: "fraction",
          mistakes: apart(answer, [
            [
              Q.of(nearCount, total),
              kind === "atLeast"
                ? `This leaves out the value $${k}$ itself. “At least $${k}$” includes $${k}$.`
                : `This includes the value $${k}$. “${kind === "moreThan" ? "More" : "Fewer"} than $${k}$” does not include $${k}$.`,
              kind === "atLeast"
                ? `这里漏掉了值 $${k}$ 本身。“至少 $${k}$”包括 $${k}$。`
                : `这里把值 $${k}$ 也算进去了。“${phraseZh}”不包括 $${k}$。`,
            ],
            [
              Q.of(total - count, total),
              `This is the probability of the opposite event, the ${ctx.ones} who do not have ${phraseEn} ${ctx.what}.`,
              `这是对立事件的概率，即不满足“${phraseZh}”的${ctx.oneZh}。`,
            ],
            [
              Q.of(count, total - count || 1),
              `This divides by the $${total - count}$ ${ctx.ones} outside the event instead of by all $${total}$.`,
              `这里除以的是事件之外的 $${total - count}$ 名${ctx.oneZh}，而不是全部 $${total}$ 名。`,
            ],
          ]),
          solution: t(
            `**Step 1: Add the frequencies in the event.** The values with ${phraseEn} ${ctx.what} are ${kept.map((v) => `$${v}$`).join(", ")}, and their frequencies add up to${steps(sumOf)}The total of all the frequencies is $${freqs.join(" + ")} = ${total}$.\n\n**Step 2: Divide by the total.**${steps(`\\frac{${count}}{${total}}${reduced}`)}**Check.** The other values have $${total - count}$ ${ctx.ones}, and $${count} + ${total - count} = ${total}$, every ${ctx.one} counted once.`,
            `**第一步：把事件中的频数相加。** 满足“${phraseZh}”的值为 ${kept.map((v) => `$${v}$`).join("、")}，它们的频数之和为${steps(sumOf)}所有频数的总和为 $${freqs.join(" + ")} = ${total}$。\n\n**第二步：除以总数。**${steps(`\\frac{${count}}{${total}}${reduced}`)}**检验。** 其余的值共有 $${total - count}$ 名${ctx.oneZh}，$${count} + ${total - count} = ${total}$，每名${ctx.oneZh}都只算了一次。`,
          ),
        });
      },
    ),
  ],
  t(
    "In a class of $20$ students, $4$ have exactly $2$ pets. A student chosen at random has $2$ pets with probability $\\frac{4}{20} = \\frac{1}{5}$.\n\nCheck: $\\frac{1}{5}$ of $20$ students is $4$.\n\nIn this lesson we find probabilities of a value, and of a range of values, from frequency tables.",
    "一个班有 $20$ 名学生，其中 $4$ 名恰好养 $2$ 只宠物。随机选一名学生，他养 $2$ 只宠物的概率是 $\\frac{4}{20} = \\frac{1}{5}$。\n\n检验：$20$ 名学生的 $\\frac{1}{5}$ 是 $4$ 名。\n\n本课我们由频数表求取某个值以及落在某个范围内的概率。",
  ),
);

// ---------------------------------------------------------------------------
// Best-fit lines

/** Compressed is a scatter plot whose axes start at x0 and y0, with gridlines every sx and sy, and a best-fit line through grid points (0, ja) and (8, jb). */
interface Compressed {
  readonly x0: number;
  readonly y0: number;
  readonly sx: number;
  readonly sy: number;
  readonly ja: number;
  readonly jb: number;
  readonly pts: readonly (readonly [number, number])[];
}

/** compressedSvg draws a scatter plot on 8 by 8 gridlines whose axes start at x0 and y0, marked by breaks near the origin. */
function compressedSvg(c: Compressed): string {
  const [left, right, bottom, top] = [52, 300, 176, 16];
  const gx = (i: number) => r(left + (i / 8) * (right - left));
  const gy = (j: number) => r(bottom - (j / 8) * (bottom - top));
  let out = "";
  for (let k = 1; k <= 8; k++) {
    out += `<line x1="${gx(k)}" y1="${bottom}" x2="${gx(k)}" y2="${top}" stroke-width="0.4" stroke-dasharray="2 2"/>`;
    out += `<line x1="${left}" y1="${gy(k)}" x2="${right}" y2="${gy(k)}" stroke-width="0.4" stroke-dasharray="2 2"/>`;
  }
  for (let k = 0; k <= 8; k += 2) {
    out += `<text x="${gx(k)}" y="${bottom + 16}">${c.x0 + k * c.sx}</text>`;
    out += `<text x="${left - 8}" y="${gy(k) + 4}" text-anchor="end">${c.y0 + k * c.sy}</text>`;
  }
  out += `<line x1="${left}" y1="${bottom}" x2="${right}" y2="${bottom}"/><line x1="${left}" y1="${bottom}" x2="${left}" y2="${top - 6}"/>`;
  // Breaks: a zigzag on each axis next to the origin shows that the axis does not start at 0.
  out += `<path d="M${left + 6} ${bottom} l3 -5 l4 10 l3 -5" stroke-width="1.2"/>`;
  out += `<path d="M${left} ${bottom - 6} l-5 -3 l10 -4 l-5 -3" stroke-width="1.2"/>`;
  out += `<line class="accent" x1="${gx(0)}" y1="${gy(c.ja)}" x2="${gx(8)}" y2="${gy(c.jb)}" stroke="currentColor"/>`;
  for (const [i, j] of c.pts) out += `<circle cx="${gx(i)}" cy="${gy(j)}" r="3" fill="currentColor"/>`;
  return svgDocument(bottom + 24, out);
}

/** compressedPlot draws the data of a compressed-axis scatter plot near its best-fit line. */
function compressedPlot(rng: Rng): Compressed {
  const x0 = rng.pick([10, 20, 30, 40, 50]);
  const y0 = rng.pick([20, 40, 50, 100, 200]);
  const sx = rng.pick([1, 2, 5]);
  const sy = rng.pick([2, 5, 10]);
  const ja = rng.int(1, 7);
  let jb = rng.int(1, 7);
  while (jb === ja) jb = rng.int(1, 7);
  const pts = [0.5, 1.5, 2.5, 3.5, 4.5, 5.5, 6.5, 7.5].map((i): readonly [number, number] => {
    const j = ja + ((jb - ja) * i) / 8 + rng.int(-6, 6) / 10;
    return [i, Math.min(7.8, Math.max(0.2, r(j)))];
  });
  return { x0, y0, sx, sy, ja, jb, pts };
}

/** compressedFigure draws a compressed-axis scatter plot, with alt text giving the scales and the line. */
function compressedFigure(c: Compressed, xs: Text, ys: Text): Figure {
  const end = c.x0 + 8 * c.sx;
  return {
    svg: compressedSvg(c),
    alt: t(
      `Scatter plot of ${ys.en} against ${xs.en}. The horizontal axis runs from ${c.x0} to ${end} with gridlines every ${c.sx}; the vertical axis runs from ${c.y0} to ${c.y0 + 8 * c.sy} with gridlines every ${c.sy}. A line of best fit passes through (${c.x0}, ${c.y0 + c.ja * c.sy}) and (${end}, ${c.y0 + c.jb * c.sy}).`,
      `${ys["zh-CN"]}关于${xs["zh-CN"]}的散点图。横轴从 ${c.x0} 到 ${end}，每 ${c.sx} 一条网格线；纵轴从 ${c.y0} 到 ${c.y0 + 8 * c.sy}，每 ${c.sy} 一条网格线。最佳拟合直线经过 (${c.x0}, ${c.y0 + c.ja * c.sy}) 和 (${end}, ${c.y0 + c.jb * c.sy})。`,
    ),
  };
}

/** compressedContexts name the variables of compressed-axis scatter plots. */
const compressedContexts = [
  {
    x: t("age, in years", "年龄（岁）"),
    y: t("resting heart rate, in beats per minute", "静息心率（次/分）"),
    en: "age $x$, in years, and resting heart rate $y$, in beats per minute,",
    zh: "年龄 $x$（岁）与静息心率 $y$（次/分）",
  },
  {
    x: t("temperature, in degrees", "气温（度）"),
    y: t("drinks sold", "饮料销量"),
    en: "the temperature $x$, in degrees, and the number of drinks sold $y$",
    zh: "气温 $x$（度）与饮料销量 $y$",
  },
  {
    x: t("hours of practice", "练习小时数"),
    y: t("test score", "测试成绩"),
    en: "hours of practice $x$ and test score $y$",
    zh: "练习小时数 $x$ 与测试成绩 $y$",
  },
] as const;

/** bestFitLinesWithCompressedAxes reads slopes and intercepts of best-fit lines from graphs whose axes do not start at 0. */
export const bestFitLinesWithCompressedAxes = topic(
  "best-fit-lines-with-compressed-axes",
  t("Best-Fit Lines With Compressed Axes", "坐标轴有截断的最佳拟合直线"),
  t(
    "Find the slope and the y-intercept of a best-fit line drawn on axes that do not start at zero.",
    "在不从零开始的坐标轴上，求出最佳拟合直线的斜率和 y 轴截距。",
  ),
  ["trend-lines"],
  ["S-ID.B.6.c", "8.SP.A.3"],
  [
    kp(
      "slope-on-compressed-axes",
      t("The slope on compressed axes", "截断坐标轴上的斜率"),
      t(
        "A break mark on an axis means the axis does not start at $0$, so the gridlines are labeled by their values rather than counted from the origin. To find the slope of a line, pick two points on it, read their coordinates from the axis labels, and divide the change in $y$ by the change in $x$. Each gridline may stand for a different amount on the two axes, so never count squares alone.\n\n> **Watch out.** Read both coordinates of each point from the axis labels, then divide the change in $y$ by the change in $x$, not the other way around. Dividing the coordinates of a single point gives the slope only for a line through the origin.",
        "坐标轴上的截断符号表示它不从 $0$ 开始，所以要按网格线上标注的数值读数，而不是从原点数格子。要求直线的斜率，在直线上取两个点，从坐标轴的标注读出它们的坐标，再用 $y$ 的变化量除以 $x$ 的变化量。两条坐标轴上每格代表的量可能不同，所以不能只数格子。\n\n> **注意。** 每个点的两个坐标都要按坐标轴的标注读出，再用 $y$ 的变化量除以 $x$ 的变化量，不要颠倒。用一个点的两个坐标相除，只有直线经过原点时才得到斜率。",
      ),
      (rng) => {
        const c = compressedPlot(rng);
        const ctx = rng.pick(compressedContexts);
        const dy = (c.jb - c.ja) * c.sy;
        const dx = 8 * c.sx;
        const answer = Q.of(dy, dx);
        const ya = c.y0 + c.ja * c.sy;
        const yb = c.y0 + c.jb * c.sy;
        return {
          ...numberProblem({
            prompt: t(
              `The scatter plot shows ${ctx.en} for a group of data, along with a line of best fit. What is the slope of the line of best fit?`,
              `散点图显示了一组数据的${ctx.zh}，并画出了最佳拟合直线。最佳拟合直线的斜率是多少？`,
            ),
            answer,
            form: "fraction",
            mistakes: apart(answer, [
              [
                Q.of(c.jb - c.ja, 8),
                `This counts squares, $${c.jb - c.ja}$ up and $8$ across, but a square is worth $${c.sy}$ vertically and $${c.sx}$ horizontally.`,
                `这里数的是格子，向上 $${c.jb - c.ja}$ 格、向右 $8$ 格，但每格在纵向代表 $${c.sy}$，在横向代表 $${c.sx}$。`,
              ],
              [
                Q.of(dx, dy),
                "This divides the change in $x$ by the change in $y$. The slope is the change in $y$ over the change in $x$.",
                "这里用 $x$ 的变化量除以了 $y$ 的变化量。斜率是 $y$ 的变化量除以 $x$ 的变化量。",
              ],
              [
                Q.of(yb, c.x0 + dx),
                "This divides the coordinates of a single point, as if the line passed through the origin. The axes do not start at $0$.",
                "这里用一个点的两个坐标相除，好像直线经过原点。坐标轴并不从 $0$ 开始。",
              ],
              [
                dy,
                `This is the change in $y$ alone. Divide it by the change in $x$, $${dx}$.`,
                `这只是 $y$ 的变化量，还要除以 $x$ 的变化量 $${dx}$。`,
              ],
            ]),
            solution: t(
              `**Step 1: Read two points on the line.** From the axis labels, the line passes through $(${c.x0}, ${ya})$ and $(${c.x0 + dx}, ${yb})$.\n\n**Step 2: Divide the changes.**${steps(`m = \\frac{${yb} - ${ya}}{${c.x0 + dx} - ${c.x0}} = \\frac{${dy}}{${dx}}${answer.d === BigInt(dx) ? "" : ` = ${answer.toLatex()}`}`)}**Check.** Starting at $(${c.x0}, ${ya})$ and moving $${dx}$ to the right, the line changes by $${answer.toLatex()} \\times ${dx} = ${dy}$, reaching $${ya}${dy < 0 ? " - " : " + "}${Math.abs(dy)} = ${yb}$.`,
              `**第一步：在直线上读出两个点。** 根据坐标轴的标注，直线经过 $(${c.x0}, ${ya})$ 和 $(${c.x0 + dx}, ${yb})$。\n\n**第二步：两个变化量相除。**${steps(`m = \\frac{${yb} - ${ya}}{${c.x0 + dx} - ${c.x0}} = \\frac{${dy}}{${dx}}${answer.d === BigInt(dx) ? "" : ` = ${answer.toLatex()}`}`)}**检验。** 从 $(${c.x0}, ${ya})$ 向右移动 $${dx}$，直线变化 $${answer.toLatex()} \\times ${dx} = ${dy}$，到达 $${ya}${dy < 0 ? " - " : " + "}${Math.abs(dy)} = ${yb}$。`,
            ),
          }),
          figure: compressedFigure(c, ctx.x, ctx.y),
        };
      },
    ),
    kp(
      "intercept-off-the-graph",
      t("A y-intercept off the graph", "图外的 y 轴截距"),
      t(
        "When the horizontal axis does not start at $0$, the place where the line meets the left edge of the graph is not its $y$-intercept. Find the slope $m$ from two points, then use one point $(x_{1}, y_{1})$ and $b = y_{1} - mx_{1}$. A line through $(10, 70)$ and $(20, 50)$ has slope $-2$ and $y$-intercept $70 - (-2)(10) = 90$, even if the graph shows only $x$ from $10$ to $20$.\n\n> **Watch out.** The left edge of the graph is at $x = x_{1}$, not at $x = 0$, so the height there is not $b$, and neither is the lowest label on the vertical axis. Subtract $mx_{1}$ from $y_{1}$; adding it moves the wrong way.",
        "当横轴不从 $0$ 开始时，直线与图左边缘的交点并不是它的 $y$ 轴截距。先用两点求斜率 $m$，再取一点 $(x_{1}, y_{1})$，由 $b = y_{1} - mx_{1}$ 求出截距。经过 $(10, 70)$ 和 $(20, 50)$ 的直线斜率为 $-2$，$y$ 轴截距为 $70 - (-2)(10) = 90$，即使图中只显示了 $x$ 从 $10$ 到 $20$ 的部分。\n\n> **注意。** 图的左边缘在 $x = x_{1}$ 处，而不是 $x = 0$ 处，所以那里的高度不是 $b$，纵轴上最小的标注也不是。要从 $y_{1}$ 中减去 $mx_{1}$；加上它就方向反了。",
      ),
      (rng) => {
        const c = compressedPlot(rng);
        const ctx = rng.pick(compressedContexts);
        const m = Q.of((c.jb - c.ja) * c.sy, 8 * c.sx);
        const ya = c.y0 + c.ja * c.sy;
        const b = Q.of(ya).sub(m.mul(Q.of(c.x0)));
        const mx = m.mul(Q.of(c.x0));
        return {
          ...numberProblem({
            prompt: t(
              `The scatter plot shows ${ctx.en} for a group of data, along with a line of best fit. The line of best fit has the equation $y = mx + b$. What is the value of $b$?`,
              `散点图显示了一组数据的${ctx.zh}，并画出了最佳拟合直线。最佳拟合直线的方程为 $y = mx + b$。求 $b$ 的值。`,
            ),
            answer: b,
            form: "fraction",
            mistakes: apart(b, [
              [
                ya,
                `This is the height of the line at the left edge of the graph, where $x = ${c.x0}$, not where $x = 0$.`,
                `这是直线在图左边缘的高度，那里 $x = ${c.x0}$，而不是 $x = 0$。`,
              ],
              [
                c.y0,
                `This is the lowest label on the vertical axis. The axes are broken, so it is not where the line crosses $x = 0$.`,
                `这是纵轴上最小的标注。坐标轴有截断，所以它不是直线与 $x = 0$ 的交点。`,
              ],
              [
                Q.of(ya).add(mx),
                `This adds $m \\times ${c.x0} = ${mx.toLatex()}$ instead of subtracting it: $b = y_{1} - mx_{1}$.`,
                `这里加上了 $m \\times ${c.x0} = ${mx.toLatex()}$，而不是减去：$b = y_{1} - mx_{1}$。`,
              ],
              [
                c.ja * c.sy,
                `This measures the height above the bottom of the graph, as if the vertical axis started at $0$ and the horizontal axis at $0$ too.`,
                `这里量的是距图底边的高度，好像纵轴和横轴都从 $0$ 开始。`,
              ],
            ]),
            solution: t(
              `**Step 1: Find the slope.** The line passes through $(${c.x0}, ${ya})$ and $(${c.x0 + 8 * c.sx}, ${c.y0 + c.jb * c.sy})$, so${steps(`m = \\frac{${c.y0 + c.jb * c.sy} - ${ya}}{${8 * c.sx}} = ${m.toLatex()}`)}**Step 2: Work back to $x = 0$.** The $x$-axis starts at $${c.x0}$, not $0$, so use $b = y_{1} - mx_{1}$:${steps(`b = ${ya} - ${pq(m)} \\times ${c.x0} = ${b.toLatex()}`)}**Check.** At $x = ${c.x0}$ the line $y = ${m.toLatex()}x${qplus(b)}$ gives $${mx.toLatex()}${qplus(b)} = ${ya}$, the height read from the graph.`,
              `**第一步：求斜率。** 直线经过 $(${c.x0}, ${ya})$ 和 $(${c.x0 + 8 * c.sx}, ${c.y0 + c.jb * c.sy})$，所以${steps(`m = \\frac{${c.y0 + c.jb * c.sy} - ${ya}}{${8 * c.sx}} = ${m.toLatex()}`)}**第二步：倒推到横坐标为零处。** 横轴从 $${c.x0}$ 而不是 $0$ 开始，所以用 $b = y_{1} - mx_{1}$：${steps(`b = ${ya} - ${pq(m)} \\times ${c.x0} = ${b.toLatex()}`)}**检验。** 在 $x = ${c.x0}$ 处，直线 $y = ${m.toLatex()}x${qplus(b)}$ 给出 $${mx.toLatex()}${qplus(b)} = ${ya}$，正是从图中读出的高度。`,
            ),
          }),
          figure: compressedFigure(c, ctx.x, ctx.y),
        };
      },
    ),
  ],
  t(
    "A graph whose $x$-axis starts at $20$ shows a line through $(20, 50)$ and $(30, 70)$. Its slope is $\\frac{70 - 50}{30 - 20} = 2$, and working back to $x = 0$ gives the intercept $50 - 2 \\times 20 = 10$, which is off the graph.\n\nCheck: $2 \\times 30 + 10 = 70$.\n\nIn this lesson we find slopes and intercepts of best-fit lines on axes that do not start at zero.",
    "一张横轴从 $20$ 开始的图上，直线经过 $(20, 50)$ 和 $(30, 70)$。它的斜率是 $\\frac{70 - 50}{30 - 20} = 2$，倒推到 $x = 0$ 得截距 $50 - 2 \\times 20 = 10$，它在图外。\n\n检验：$2 \\times 30 + 10 = 70$。\n\n本课我们在不从零开始的坐标轴上求出最佳拟合直线的斜率和截距。",
  ),
);

/** decLine writes y = mx + b with decimal coefficients. */
const decLine = (m: Q, b: Q) => `y = ${dec(m)}x ${b.sign() < 0 ? "-" : "+"} ${dec(b.abs())}`;

/** transformationsOfBestFitLines finds best-fit lines after every data value is shifted or scaled. */
export const transformationsOfBestFitLines = topic(
  "transformations-of-best-fit-lines",
  t("Transformations of Best-Fit Lines", "最佳拟合直线的变换"),
  t(
    "Find the new best-fit line when every data value is increased by a constant or multiplied by a constant.",
    "当每个数据值都加上或乘以一个常数时，求出新的最佳拟合直线。",
  ),
  ["trend-lines"],
  ["S-ID.B.6.a"],
  [
    kp(
      "shifting-every-output",
      t("Shifting every output", "每个输出值平移"),
      t(
        "If every $y$-value in a data set increases by $k$, every point moves up $k$ units, and so does the best-fit line: $y = mx + b$ becomes $y = mx + (b + k)$. The slope stays the same because the shape of the data does not change. If every $x$-value increases by $k$ instead, the line moves right, and the new intercept is $b - mk$.\n\n> **Watch out.** A change in every $y$-value adds $k$ to the intercept itself, but a change in every $x$-value changes it by $-mk$, the slope times the shift. Increasing $x$ moves the line right, so replace $x$ with $x - k$, not $x + k$.",
        "如果数据集中每个 $y$ 值都增加 $k$，每个点都向上移动 $k$ 个单位，最佳拟合直线也一样：$y = mx + b$ 变为 $y = mx + (b + k)$。数据的形状没有变化，所以斜率不变。如果改为每个 $x$ 值都增加 $k$，直线向右移动，新的截距为 $b - mk$。\n\n> **注意。** 每个 $y$ 值的变化直接加到截距上，而每个 $x$ 值的变化使截距改变 $-mk$，即斜率乘以平移量。增大 $x$ 使直线向右移，所以用 $x - k$ 代替 $x$，而不是 $x + k$。",
      ),
      (rng) => {
        const m = Q.of(rng.nonZero(-30, 30), 10);
        const b = Q.of(rng.int(10, 900), 10);
        const k = rng.nonZero(-9, 9);
        const shiftX = rng.bool(0.4);
        const answer = shiftX ? b.sub(m.mul(Q.of(k))) : b.add(Q.of(k));
        const verb = (en: boolean) => (k > 0 ? (en ? `increased by $${k}$` : `增加 $${k}$`) : en ? `decreased by $${-k}$` : `减少 $${-k}$`);
        const mk = m.mul(Q.of(k));
        const mkText = m.abs().eq(Q.one) ? paren(dec(mk)) : `${paren(dec(m))} \\times ${paren(k)}`;
        const mcoef = m.eq(Q.one) ? "" : m.eq(Q.one.neg()) ? "-" : dec(m);
        const ab = Math.abs(k);
        return numberProblem({
          prompt: t(
            `A line of best fit for a data set is $${decLine(m, b)}$. Every ${shiftX ? "$x$" : "$y$"}-value in the data set is ${verb(true)}, and a new line of best fit $y = mx + c$ is found. What is the value of $c$?`,
            `某数据集的最佳拟合直线为 $${decLine(m, b)}$。把数据集中每个${shiftX ? " $x$ " : " $y$ "}值都${verb(false)}，得到新的最佳拟合直线 $y = mx + c$。求 $c$ 的值。`,
          ),
          answer,
          form: "decimal",
          mistakes: apart(answer, [
            [
              b,
              shiftX
                ? "This is the original intercept. Moving the line sideways changes its intercept, because the slope is not $0$."
                : "This is the original intercept. Every point moves, so the line and its intercept move too.",
              shiftX
                ? "这是原来的截距。斜率不为 $0$，所以直线左右平移会改变截距。"
                : "这是原来的截距。每个点都移动了，直线和截距也随之移动。",
            ],
            shiftX
              ? [
                  b.add(mk),
                  `This replaces $x$ with $x ${k > 0 ? "+" : "-"} ${ab}$, which moves the line the wrong way.`,
                  `这里用 $x ${k > 0 ? "+" : "-"} ${ab}$ 代替了 $x$，使直线移向了相反的方向。`,
                ]
              : [
                  b.sub(Q.of(k)),
                  `This moves the line ${k > 0 ? "down" : "up"} instead of ${k > 0 ? "up" : "down"}.`,
                  `这里把直线向${k > 0 ? "下" : "上"}移了，而不是向${k > 0 ? "上" : "下"}。`,
                ],
            shiftX
              ? [
                  b.sub(Q.of(k)),
                  `This changes the intercept by $${-k}$ as if every $y$-value had changed. A shift in $x$ changes it by the slope times the shift.`,
                  `这里像每个 $y$ 值都变化一样，使截距改变了 $${-k}$。$x$ 的平移使截距改变斜率乘以平移量。`,
                ]
              : [
                  b.add(mk),
                  `This changes the intercept by the slope times $${k}$, as for a shift in $x$. A shift in $y$ adds $${k}$ itself.`,
                  `这里像 $x$ 平移一样，使截距改变了斜率乘以 $${k}$。$y$ 的平移是直接加上 $${k}$。`,
                ],
          ]),
          solution: shiftX
            ? t(
                `**Step 1: Replace $x$.** ${k > 0 ? "Increasing" : "Decreasing"} every $x$ by $${ab}$ moves the line $${ab}$ units to the ${k > 0 ? "right" : "left"}:${steps(`y = ${mcoef}(x ${k > 0 ? "-" : "+"} ${ab}) + ${dec(b)}`)}**Step 2: Expand to find the intercept.**${steps(`c = ${dec(b)} - ${mkText} = ${dec(answer)}`)}**Check.** The old intercept $(0, ${dec(b)})$ moves to $(${k}, ${dec(b)})$, and the new line passes through it: $${dec(mk)}${dplus(answer)} = ${dec(b)}$.`,
                `**第一步：替换自变量。** 每个 $x$ 都${k > 0 ? "增加" : "减少"} $${ab}$，直线向${k > 0 ? "右" : "左"}移动 $${ab}$ 个单位：${steps(`y = ${mcoef}(x ${k > 0 ? "-" : "+"} ${ab}) + ${dec(b)}`)}**第二步：展开求截距。**${steps(`c = ${dec(b)} - ${mkText} = ${dec(answer)}`)}**检验。** 原来的截距点 $(0, ${dec(b)})$ 移到 $(${k}, ${dec(b)})$，新直线经过它：$${dec(mk)}${dplus(answer)} = ${dec(b)}$。`,
              )
            : t(
                `**Step 1: Move the line.** Every point moves ${k > 0 ? "up" : "down"} $${ab}$ units, so the line does too and its slope is unchanged.\n\n**Step 2: Find the intercept.**${steps(`c = ${dec(b)} ${k > 0 ? "+" : "-"} ${ab} = ${dec(answer)}`)}**Check.** $${dec(answer)} - ${dec(b)} = ${k}$, the change in every $y$-value.`,
                `**第一步：移动直线。** 每个点都向${k > 0 ? "上" : "下"}移动 $${ab}$ 个单位，直线也一样，斜率不变。\n\n**第二步：求截距。**${steps(`c = ${dec(b)} ${k > 0 ? "+" : "-"} ${ab} = ${dec(answer)}`)}**检验。** $${dec(answer)} - ${dec(b)} = ${k}$，正是每个 $y$ 值的变化量。`,
              ),
        });
      },
    ),
    kp(
      "scaling-every-output",
      t("Scaling every output", "每个输出值伸缩"),
      t(
        "If every $y$-value is multiplied by a constant $c$, for example to convert units, the best-fit line $y = mx + b$ becomes $y = cmx + cb$: both the slope and the intercept are multiplied by $c$. Converting a line in meters, $y = 1.5x + 4$, to centimeters gives $y = 150x + 400$.\n\n> **Watch out.** Multiplying every $y$-value multiplies the slope and the intercept by $c$; it does not add $c$, and it does not divide by $c$. Neither part of the line stays as it was.",
        "如果每个 $y$ 值都乘以常数 $c$（例如换算单位），最佳拟合直线 $y = mx + b$ 就变为 $y = cmx + cb$：斜率和截距都乘以 $c$。把以米为单位的直线 $y = 1.5x + 4$ 换算成厘米，得到 $y = 150x + 400$。\n\n> **注意。** 每个 $y$ 值都乘以 $c$，斜率和截距也都乘以 $c$；既不是加上 $c$，也不是除以 $c$。直线的这两部分都会改变。",
      ),
      (rng) => {
        const m = Q.of(rng.nonZero(-40, 40), 10);
        const b = Q.of(rng.int(5, 200), 10);
        const c = rng.pick([2, 3, 4, 5, 10, 12, 100]);
        const askSlope = rng.bool();
        const answer = (askSlope ? m : b).mul(Q.of(c));
        const orig = askSlope ? m : b;
        const name = askSlope ? "p" : "q";
        const part = askSlope ? "slope" : "intercept";
        const partZh = askSlope ? "斜率" : "截距";
        const product = orig.abs().eq(Q.one) ? `${orig.sign() < 0 ? "-" : ""}${c}` : `${c} \\times ${paren(dec(orig))} = ${dec(answer)}`;
        return numberProblem({
          prompt: t(
            `A line of best fit for a data set is $${decLine(m, b)}$. Every $y$-value in the data set is multiplied by $${c}$, and a new line of best fit $y = px + q$ is found. What is the value of $${askSlope ? "p" : "q"}$?`,
            `某数据集的最佳拟合直线为 $${decLine(m, b)}$。把数据集中每个 $y$ 值都乘以 $${c}$，得到新的最佳拟合直线 $y = px + q$。求 $${askSlope ? "p" : "q"}$ 的值。`,
          ),
          answer,
          form: "decimal",
          mistakes: apart(answer, [
            [
              orig,
              `This is the original ${part}. Multiplying every $y$-value by $${c}$ multiplies it by $${c}$ too.`,
              `这是原来的${partZh}。每个 $y$ 值都乘以 $${c}$，它也要乘以 $${c}$。`,
            ],
            [
              orig.add(Q.of(c)),
              `This adds $${c}$ to the ${part} instead of multiplying by $${c}$.`,
              `这里把${partZh}加上了 $${c}$，而不是乘以 $${c}$。`,
            ],
            [orig.div(Q.of(c)), `This divides the ${part} by $${c}$ instead of multiplying.`, `这里把${partZh}除以了 $${c}$，而不是乘以。`],
          ]),
          solution: t(
            `**Step 1: Scale the line.** Multiplying every $y$-value by $${c}$ multiplies the whole right side by $${c}$, so both the slope and the intercept are multiplied by $${c}$.\n\n**Step 2: Compute.**${steps(`${name} = ${product}`)}**Check.** Dividing back by $${c}$ returns the original ${part}: $\\frac{${dec(answer)}}{${c}} = ${dec(orig)}$.`,
            `**第一步：伸缩直线。** 每个 $y$ 值都乘以 $${c}$，整个右边就乘以 $${c}$，所以斜率和截距都乘以 $${c}$。\n\n**第二步：计算。**${steps(`${name} = ${product}`)}**检验。** 再除以 $${c}$ 就回到原来的${partZh}：$\\frac{${dec(answer)}}{${c}} = ${dec(orig)}$。`,
          ),
        });
      },
    ),
  ],
  t(
    "A best-fit line is $y = 2x + 5$. Adding $3$ to every $y$-value moves every point up $3$, so the new line is $y = 2x + 8$; multiplying every $y$-value by $10$ instead gives $y = 20x + 50$.\n\nCheck: the point $(2, 9)$ on the first line moves to $(2, 12)$, and $2 \\times 2 + 8 = 12$.\n\nIn this lesson we find new best-fit lines after every data value is shifted or scaled.",
    "某条最佳拟合直线为 $y = 2x + 5$。每个 $y$ 值都加上 $3$，每个点都向上移动 $3$，新直线为 $y = 2x + 8$；若改为每个 $y$ 值都乘以 $10$，则得 $y = 20x + 50$。\n\n检验：原直线上的点 $(2, 9)$ 移到 $(2, 12)$，而 $2 \\times 2 + 8 = 12$。\n\n本课我们求出数据平移或伸缩后的新最佳拟合直线。",
  ),
);

// ---------------------------------------------------------------------------
// Models

/** quadraticVsExponentialModels tells linear, quadratic and exponential data apart and compares their growth. */
export const quadraticVsExponentialModels = topic(
  "quadratic-vs-exponential-models",
  t("Quadratic vs. Exponential Models", "二次模型与指数模型的比较"),
  t(
    "Tell linear, quadratic and exponential data apart by their differences and ratios, and compare how fast quadratic and exponential functions grow.",
    "根据差和比区分一次、二次和指数数据，并比较二次函数与指数函数增长的快慢。",
  ),
  ["linear-vs-exponential-models", "graphs-of-general-quadratic-functions"],
  ["F-LE.A.1", "F-LE.A.3"],
  [
    kp(
      "classifying-tables",
      t("Classifying tables of values", "判断表格的类型"),
      t(
        "For inputs that go up by $1$: if the outputs have a constant difference, the data are linear; if the differences themselves change by a constant amount (constant second differences), the data are quadratic; if the outputs have a constant ratio, the data are exponential. The outputs $2, 5, 10, 17, 26$ have differences $3, 5, 7, 9$, which change by $2$ each time, so they are quadratic.\n\n> **Watch out.** Growing differences alone do not make data exponential: check whether the differences change by a constant amount, which means quadratic, or whether each output is the same multiple of the one before, which means exponential.",
        "当自变量每次增加 $1$ 时：若函数值的差恒定，数据是一次的；若差本身每次变化一个恒定的量（二阶差恒定），数据是二次的；若函数值的比恒定，数据是指数的。函数值 $2, 5, 10, 17, 26$ 的差为 $3, 5, 7, 9$，每次增加 $2$，所以是二次的。\n\n> **注意。** 差越来越大并不说明数据是指数的：要看差是否每次变化一个恒定的量（那是二次的），还是每个函数值都是前一个的同一倍数（那才是指数的）。",
      ),
      (rng) => {
        const kind = rng.int(0, 2);
        const xs = [0, 1, 2, 3, 4];
        const ys =
          kind === 0
            ? (() => {
                const m = rng.nonZero(-9, 9);
                const b = rng.int(-10, 20);
                return xs.map((x) => m * x + b);
              })()
            : kind === 1
              ? (() => {
                  const a = rng.nonZero(-3, 3);
                  const bb = rng.int(-6, 6);
                  const c = rng.int(-10, 20);
                  return xs.map((x) => a * x * x + bb * x + c);
                })()
              : (() => {
                  const a = rng.int(1, 6);
                  const g = rng.int(2, 4);
                  return xs.map((x) => a * g ** x);
                })();
        const options = [t("Linear", "一次函数"), t("Quadratic", "二次函数"), t("Exponential", "指数函数")];
        const d1 = ys.slice(1).map((y, i) => y - ys[i]!);
        const d2 = d1.slice(1).map((d, i) => d - d1[i]!);
        const table = `$$\\begin{array}{c|ccccc} x & ${xs.join(" & ")} \\\\ \\hline y & ${ys.join(" & ")} \\end{array}$$`;
        const listEn = (ds: readonly number[]) => ds.map((d) => `$${d}$`).join(", ");
        const listZh = (ds: readonly number[]) => ds.map((d) => `$${d}$`).join("、");
        const y0 = ys[0]!;
        const g = kind === 2 ? ys[1]! / y0 : 0;
        const decide = [
          t("**Step 2: Decide.** The differences are constant, so the data are linear.", "**第二步：判断。** 差恒定，所以数据是一次的。"),
          t(
            `**Step 2: Find the second differences.** The differences change by ${listEn(d2)}, a constant amount, so the data are quadratic.`,
            `**第二步：求二阶差。** 差每次变化 ${listZh(d2)}，是恒定的量，所以数据是二次的。`,
          ),
          t(
            `**Step 2: Find the ratios.** The differences change by ${listEn(d2)}, which is not constant, but each output is $${g}$ times the one before, a constant ratio, so the data are exponential.`,
            `**第二步：求比值。** 差的变化量为 ${listZh(d2)}，并不恒定，但每个函数值都是前一个的 $${g}$ 倍，比值恒定，所以数据是指数的。`,
          ),
        ][kind]!;
        const check = [
          t(
            `**Check.** Starting from $${y0}$ and adding $${d1[0]}$ four times gives $${y0} + 4 \\times ${paren(d1[0]!)} = ${ys[4]}$, the last output.`,
            `**检验。** 从 $${y0}$ 开始加四次 $${d1[0]}$，得 $${y0} + 4 \\times ${paren(d1[0]!)} = ${ys[4]}$，正是最后一个函数值。`,
          ),
          t(
            `**Check.** Rebuilding from the first difference: $${d1[0]}$, then adding $${d2[0]}$ each time gives ${listEn(d1)}, the differences in the table.`,
            `**检验。** 从第一个差 $${d1[0]}$ 开始，每次加 $${d2[0]}$，得 ${listZh(d1)}，正是表中的差。`,
          ),
          t(
            `**Check.** $${y0} \\times ${g}^{4} = ${ys[4]}$, the last output.`,
            `**检验。** $${y0} \\times ${g}^{4} = ${ys[4]}$，正是最后一个函数值。`,
          ),
        ][kind]!;
        const solution = t(
          `**Step 1: Find the differences.** The outputs go up by ${listEn(d1)}.\n\n${decide.en}\n\n${check.en}`,
          `**第一步：求差。** 函数值依次变化 ${listZh(d1)}。\n\n${decide["zh-CN"]}\n\n${check["zh-CN"]}`,
        );
        return reasoned(
          pickChoice(
            rng,
            t(`Which type of function best models the data in the table? ${table}`, `哪种函数最适合表示下表中的数据？${table}`),
            options[kind]!,
            options.filter((_, i) => i !== kind),
            solution,
          ),
          [
            [
              "Linear",
              `The differences ${listEn(d1)} are not constant, so the data are not linear.`,
              `差 ${listZh(d1)} 并不恒定，所以数据不是一次的。`,
            ],
            [
              "Quadratic",
              kind === 0
                ? "The differences are already constant. Quadratic data have differences that change by a constant amount."
                : `The differences change by ${listEn(d2)}, which is not constant, so the data are not quadratic.`,
              kind === 0
                ? "差本身已经恒定。二次数据的差是每次变化一个恒定的量。"
                : `差的变化量为 ${listZh(d2)}，并不恒定，所以数据不是二次的。`,
            ],
            [
              "Exponential",
              kind === 0
                ? "The outputs change by adding the same amount each time, not by multiplying by the same number."
                : "The outputs are not multiplied by the same number each time, so the data are not exponential.",
              kind === 0 ? "函数值每次加上同一个数，而不是乘以同一个数。" : "函数值并不是每次都乘以同一个数，所以数据不是指数的。",
            ],
          ],
        );
      },
    ),
    kp(
      "exponential-eventually-exceeds-quadratic",
      t("Exponential growth overtakes quadratic growth", "指数增长最终超过二次增长"),
      t(
        "An increasing exponential function $b^{x}$ with $b > 1$ multiplies by $b$ at each step, while a quadratic adds a growing but steady amount. A quadratic can be larger for small inputs, but the exponential function eventually exceeds it and stays larger. For example, $10x^{2}$ is greater than $2^{x}$ at $x = 5$ ($250$ versus $32$), but $2^{x}$ is greater at $x = 10$ ($1024$ versus $1000$).\n\n> **Watch out.** Which function is larger depends on the input, so evaluate both at the given $x$ instead of relying on which one “grows faster”. Square the input for $f$ before multiplying by the coefficient, and raise the base to the power for $g$.",
        "递增的指数函数 $b^{x}$（$b > 1$）每一步乘以 $b$，而二次函数每一步增加的量虽然在变大，却增长得平稳。对较小的自变量，二次函数可能更大，但指数函数最终会超过它并一直更大。例如在 $x = 5$ 时 $10x^{2}$ 比 $2^{x}$ 大（$250$ 对 $32$），但在 $x = 10$ 时 $2^{x}$ 更大（$1024$ 对 $1000$）。\n\n> **注意。** 哪个函数更大取决于自变量，所以要在给定的 $x$ 处把两者都算出来，而不是只凭“谁增长得快”来判断。求 $f$ 时先把自变量平方再乘以系数，求 $g$ 时把底数乘方。",
      ),
      (rng) => {
        const a = rng.int(1, 12);
        const g = rng.pick([2, 3]);
        const n = rng.int(1, g === 2 ? 14 : 9);
        const fq = a * n * n;
        const fe = g ** n;
        const options = [t("$f(x) > g(x)$", "$f(x) > g(x)$"), t("$f(x) < g(x)$", "$f(x) < g(x)$"), t("$f(x) = g(x)$", "$f(x) = g(x)$")];
        const correct = fq > fe ? 0 : fq < fe ? 1 : 2;
        const quad = a === 1 ? "x^{2}" : `${a}x^{2}`;
        const fWork = n === 1 ? `f(1) = ${fq}` : `f(${n}) = ${a === 1 ? "" : `${a} \\times `}${n}^{2} = ${fq}`;
        const gWork = n === 1 ? `g(1) = ${fe}` : `g(${n}) = ${g}^{${n}} = ${fe}`;
        const rel = fq > fe ? ">" : fq < fe ? "<" : "=";
        return reasoned(
          pickChoice(
            rng,
            t(
              `The functions $f$ and $g$ are defined by $f(x) = ${quad}$ and $g(x) = ${g}^{x}$. Which statement is true when $x = ${n}$?`,
              `函数 $f$ 与 $g$ 定义为 $f(x) = ${quad}$，$g(x) = ${g}^{x}$。当 $x = ${n}$ 时，哪个说法正确？`,
            ),
            options[correct]!,
            options.filter((_, i) => i !== correct),
            t(
              `**Step 1: Evaluate both functions.**${steps(fWork, gWork)}**Step 2: Compare.** So $f(${n}) ${rel} g(${n})$.\n\n**Check.** $${fq} - ${fe} = ${fq - fe}$, which is ${fq > fe ? "positive" : fq < fe ? "negative" : "zero"}, so $f(${n}) ${rel} g(${n})$.`,
              `**第一步：分别求两个函数值。**${steps(fWork, gWork)}**第二步：比较。** 所以 $f(${n}) ${rel} g(${n})$。\n\n**检验。** $${fq} - ${fe} = ${fq - fe}$，${fq > fe ? "是正数" : fq < fe ? "是负数" : "等于零"}，所以 $f(${n}) ${rel} g(${n})$。`,
            ),
          ),
          [
            ["$f(x) > g(x)$", `$f(${n}) = ${fq}$ is not greater than $g(${n}) = ${fe}$.`, `$f(${n}) = ${fq}$ 并不大于 $g(${n}) = ${fe}$。`],
            ["$f(x) < g(x)$", `$f(${n}) = ${fq}$ is not less than $g(${n}) = ${fe}$.`, `$f(${n}) = ${fq}$ 并不小于 $g(${n}) = ${fe}$。`],
            [
              "$f(x) = g(x)$",
              `The values $f(${n}) = ${fq}$ and $g(${n}) = ${fe}$ are not equal.`,
              `$f(${n}) = ${fq}$ 与 $g(${n}) = ${fe}$ 并不相等。`,
            ],
          ],
        );
      },
    ),
  ],
  t(
    "Compare $x^{2}$ with $2^{x}$. At $x = 3$ the quadratic is larger, $9$ against $8$, but at $x = 5$ the exponential has overtaken it, $25$ against $32$, and it stays ahead from then on.\n\nCheck: $2^{5} = 2 \\times 2 \\times 2 \\times 2 \\times 2 = 32$.\n\nIn this lesson we tell linear, quadratic and exponential data apart and compare how quadratic and exponential functions grow.",
    "比较 $x^{2}$ 与 $2^{x}$。在 $x = 3$ 时二次函数更大，$9$ 对 $8$；但在 $x = 5$ 时指数函数已经超过它，$25$ 对 $32$，此后一直领先。\n\n检验：$2^{5} = 2 \\times 2 \\times 2 \\times 2 \\times 2 = 32$。\n\n本课我们区分一次、二次和指数数据，并比较二次函数与指数函数增长的快慢。",
  ),
);

// ---------------------------------------------------------------------------
// Percentages

/** reciprocalPercents are percents p for which 100 is a clean percent of p in return: y is (10000/p)% of x when x is p% of y. */
const reciprocalPercents = [10, 20, 25, 40, 50, 80, 125, 160, 200, 250, 400, 500, 625, 800] as const;

/** findingPercentagesRepresentedByVariables relates percentages of variables to each other. */
export const findingPercentagesRepresentedByVariables = topic(
  "finding-percentages-represented-by-variables",
  t("Finding Percentages Represented by Variables", "求变量所表示的百分比"),
  t(
    'Turn statements such as "$x$ is $p\\%$ of $y$" into equations, and use them to find what percent one variable is of another.',
    "把“$x$ 是 $y$ 的 $p\\%$”这样的说法写成方程，并据此求一个变量是另一个变量的百分之几。",
  ),
  ["finding-a-percentage-given-two-numbers", "many-variable-equations"],
  ["7.RP.A.3", "A-CED.A.4"],
  [
    kp(
      "reversing-a-percentage",
      t("Reversing a percentage", "反过来求百分比"),
      t(
        '"$x$ is $p\\%$ of $y$" means $x = \\frac{p}{100}y$. To find what percent $y$ is of $x$, solve for $y$: $y = \\frac{100}{p}x$, which is $\\frac{100}{p} \\times 100\\%$ of $x$. If $x$ is $25\\%$ of $y$, then $y = 4x$, so $y$ is $400\\%$ of $x$.\n\n> **Watch out.** Reversing a percent divides by it; it does not subtract it from $100$ or add it to $100$. After solving for $y$, the multiple of $x$ still has to be written as a percent by multiplying by $100$.',
        "“$x$ 是 $y$ 的 $p\\%$”表示 $x = \\frac{p}{100}y$。要求 $y$ 是 $x$ 的百分之几，就解出 $y$：$y = \\frac{100}{p}x$，即 $x$ 的 $\\frac{100}{p} \\times 100\\%$。若 $x$ 是 $y$ 的 $25\\%$，则 $y = 4x$，所以 $y$ 是 $x$ 的 $400\\%$。\n\n> **注意。** 反过来求百分比要做除法，而不是用 $100$ 减去它或加上它。解出 $y$ 后，还要把 $x$ 的倍数乘以 $100$ 写成百分数。",
      ),
      (rng) => {
        const p = rng.pick(reciprocalPercents);
        const [a, b] = rng.pick([
          ["x", "y"],
          ["a", "b"],
          ["m", "n"],
          ["p", "q"],
        ] as const);
        const answer = Q.of(10000, p);
        const there = dec(Q.of(p, 100));
        const back = dec(Q.of(100, p));
        return numberProblem({
          prompt: t(
            `The positive number $${a}$ is $${p}\\%$ of $${b}$. The number $${b}$ is what percent of $${a}$?`,
            `正数 $${a}$ 是 $${b}$ 的 $${p}\\%$。$${b}$ 是 $${a}$ 的百分之几？`,
          ),
          answer,
          form: "decimal",
          unit: "%",
          mistakes: apart(answer, [
            [
              p,
              `This is the given percent: $${a}$ is $${p}\\%$ of $${b}$. The question asks the reverse.`,
              `这是已知的百分比：$${a}$ 是 $${b}$ 的 $${p}\\%$。题目问的是反过来的关系。`,
            ],
            [
              100 - p,
              `This subtracts $${p}$ from $100$. Reversing a percent divides by it instead.`,
              `这里用 $100$ 减去了 $${p}$。反过来求百分比要做除法。`,
            ],
            [
              100 + p,
              `This adds $${p}$ to $100$. Reversing a percent divides by it instead.`,
              `这里用 $100$ 加上了 $${p}$。反过来求百分比要做除法。`,
            ],
            [
              Q.of(100, p),
              `This is the multiple, $${b} = ${back}${a}$, not yet written as a percent. Multiply it by $100$.`,
              `这是倍数，$${b} = ${back}${a}$，还没有写成百分数。要乘以 $100$。`,
            ],
          ]),
          solution: t(
            `**Step 1: Write the equation.**${steps(`${a} = ${there}${b}`)}**Step 2: Solve for $${b}$.**${steps(`${b} = \\frac{${a}}{${there}} = ${back}${a}`)}**Step 3: Write the multiple as a percent.** $${back}$ is $${dec(answer)}\\%$, so $${b}$ is $${dec(answer)}\\%$ of $${a}$.\n\n**Check.** Going there and back returns to the start: $${there} \\times ${back} = 1$.`,
            `**第一步：列方程。**${steps(`${a} = ${there}${b}`)}**第二步：解出另一个变量。**${steps(`${b} = \\frac{${a}}{${there}} = ${back}${a}`)}**第三步：把倍数写成百分数。** $${back}$ 就是 $${dec(answer)}\\%$，所以 $${b}$ 是 $${a}$ 的 $${dec(answer)}\\%$。\n\n**检验。** 一去一回回到原处：$${there} \\times ${back} = 1$。`,
          ),
        });
      },
    ),
    kp(
      "chaining-percentages",
      t("Chaining percentages", "连续的百分比"),
      t(
        "If $x$ is $p\\%$ of $y$ and $y$ is $q\\%$ of $z$, then $x = \\frac{p}{100} \\times \\frac{q}{100}z$. Multiply the decimal forms of the two percents to find what percent $x$ is of $z$. If $x$ is $30\\%$ of $y$ and $y$ is $40\\%$ of $z$, then $x = 0.3 \\times 0.4z = 0.12z$, so $x$ is $12\\%$ of $z$. A percent greater than $100$ works the same way.\n\n> **Watch out.** Percents of percents multiply; they do not add or subtract. Multiply the decimal forms, not the whole-number percents, and write the result as a percent at the end.",
        "若 $x$ 是 $y$ 的 $p\\%$，$y$ 是 $z$ 的 $q\\%$，则 $x = \\frac{p}{100} \\times \\frac{q}{100}z$。把两个百分数的小数形式相乘，就得到 $x$ 是 $z$ 的百分之几。若 $x$ 是 $y$ 的 $30\\%$，$y$ 是 $z$ 的 $40\\%$，则 $x = 0.3 \\times 0.4z = 0.12z$，所以 $x$ 是 $z$ 的 $12\\%$。大于 $100$ 的百分数也同样处理。\n\n> **注意。** 百分数的百分数要相乘，而不是相加或相减。要把小数形式相乘，而不是把百分数的整数部分相乘，最后再写成百分数。",
      ),
      (rng) => {
        const p = rng.int(1, 30) * 10;
        const q = rng.int(1, 30) * 10;
        const answer = Q.of(p * q, 100);
        const P = Q.of(p, 100);
        const R = Q.of(q, 100);
        const prod = Q.of(p * q, 10000);
        const co = (v: Q, x: string) => `${v.eq(Q.one) ? "" : dec(v)}${x}`;
        const chainLine = P.eq(Q.one) || R.eq(Q.one) ? `x = ${co(prod, "z")}` : `x = ${dec(P)} \\times ${co(R, "z")} = ${co(prod, "z")}`;
        return numberProblem({
          prompt: t(
            `The number $x$ is $${p}\\%$ of $y$, and $y$ is $${q}\\%$ of $z$. If $z$ is positive, $x$ is what percent of $z$?`,
            `数 $x$ 是 $y$ 的 $${p}\\%$，$y$ 是 $z$ 的 $${q}\\%$。若 $z$ 为正数，$x$ 是 $z$ 的百分之几？`,
          ),
          answer,
          form: "decimal",
          unit: "%",
          mistakes: apart(answer, [
            [p + q, "This adds the percents. A percent of a percent multiplies them.", "这里把两个百分数相加了。百分数的百分数要相乘。"],
            [
              p * q,
              `This multiplies $${p}$ by $${q}$ as whole numbers. Multiply the decimals $${dec(P)}$ and $${dec(R)}$ instead.`,
              `这里把 $${p}$ 和 $${q}$ 当作整数相乘了。应当把小数 $${dec(P)}$ 和 $${dec(R)}$ 相乘。`,
            ],
            [
              Math.abs(p - q),
              "This subtracts the percents. A percent of a percent multiplies them.",
              "这里把两个百分数相减了。百分数的百分数要相乘。",
            ],
            [
              prod,
              `This is the decimal $${dec(prod)}$ from $x = ${co(prod, "z")}$, not yet written as a percent. Multiply it by $100$.`,
              `这是 $x = ${co(prod, "z")}$ 中的小数 $${dec(prod)}$，还没有写成百分数。要乘以 $100$。`,
            ],
          ]),
          solution: t(
            `**Step 1: Write both statements as equations.** $x = ${co(P, "y")}$ and $y = ${co(R, "z")}$.\n\n**Step 2: Substitute.**${steps(chainLine)}**Step 3: Write it as a percent.** $${dec(prod)}$ is $${dec(answer)}\\%$, so $x$ is $${dec(answer)}\\%$ of $z$.\n\n**Check.** If $z = 100$, then $y$ is $${q}\\%$ of $100$, which is $${q}$, and $x$ is $${p}\\%$ of $${q}$, which is $${dec(answer)}$: $${dec(answer)}$ out of $100$.`,
            `**第一步：把两句话写成方程。** $x = ${co(P, "y")}$，$y = ${co(R, "z")}$。\n\n**第二步：代入。**${steps(chainLine)}**第三步：写成百分数。** $${dec(prod)}$ 就是 $${dec(answer)}\\%$，所以 $x$ 是 $z$ 的 $${dec(answer)}\\%$。\n\n**检验。** 若 $z = 100$，则 $y$ 是 $100$ 的 $${q}\\%$，即 $${q}$；$x$ 是 $${q}$ 的 $${p}\\%$，即 $${dec(answer)}$，正是 $100$ 中的 $${dec(answer)}$。`,
          ),
        });
      },
    ),
  ],
  t(
    "If $x$ is $50\\%$ of $y$, then $x = 0.5y$, so $y = 2x$ and $y$ is $200\\%$ of $x$.\n\nCheck: with $y = 20$, $x = 10$, and $20$ is $200\\%$ of $10$.\n\nIn this lesson we write percent statements about variables as equations and use them to reverse and chain percentages.",
    "若 $x$ 是 $y$ 的 $50\\%$，则 $x = 0.5y$，所以 $y = 2x$，$y$ 是 $x$ 的 $200\\%$。\n\n检验：取 $y = 20$，则 $x = 10$，而 $20$ 是 $10$ 的 $200\\%$。\n\n本课我们把关于变量的百分数说法写成方程，并用它们反求和连续求百分比。",
  ),
);

/** returnChanges pairs a percentage change with the opposite change that undoes it, both clean. */
const returnChanges = [
  [-20, 25],
  [-50, 100],
  [-60, 150],
  [-75, 300],
  [-80, 400],
  [-36, 56.25],
  [-68, 212.5],
  [-90, 900],
  [25, -20],
  [100, -50],
  [150, -60],
  [300, -75],
  [400, -80],
  [60, -37.5],
  [900, -90],
] as const;

/** furtherSuccessivePercentageChanges finds net changes and the changes that undo earlier ones. */
export const furtherSuccessivePercentageChanges = topic(
  "further-successive-percentage-changes",
  t("Further Successive Percentage Changes", "进一步的连续百分比变化"),
  t(
    "Find the net percentage change after an increase and a decrease, and the percentage change that returns a quantity to its original value.",
    "求先增后减后的净百分比变化，以及使数量恢复原值所需的百分比变化。",
  ),
  ["applying-percentages-in-succession", "finding-original-values-from-percentage-decreases"],
  ["7.RP.A.3"],
  [
    kp(
      "net-percentage-change",
      t("The net percentage change", "净百分比变化"),
      t(
        "Successive percentage changes multiply: an increase of $p\\%$ multiplies by $1 + \\frac{p}{100}$ and a decrease of $q\\%$ multiplies by $1 - \\frac{q}{100}$. The net change is the product minus $1$, written as a percent. An increase of $20\\%$ followed by a decrease of $20\\%$ multiplies by $1.2 \\times 0.8 = 0.96$, a net decrease of $4\\%$, not a net change of $0$.\n\n> **Watch out.** Do not add or subtract the two percents: the second change is taken of the new amount. The product of the factors is the final value as a fraction of the original, so subtract $1$ before writing the change as a percent.",
        "连续的百分比变化要相乘：增加 $p\\%$ 相当于乘以 $1 + \\frac{p}{100}$，减少 $q\\%$ 相当于乘以 $1 - \\frac{q}{100}$。净变化等于乘积减去 $1$，再写成百分数。先增加 $20\\%$ 再减少 $20\\%$，相当于乘以 $1.2 \\times 0.8 = 0.96$，即净减少 $4\\%$，而不是没有变化。\n\n> **注意。** 不要把两个百分数直接相加或相减：第二次变化是以新的数量为基准的。各倍数的乘积是最终值相对原值的倍数，要先减去 $1$，再写成百分数。",
      ),
      (rng) => {
        const p = rng.int(1, 12) * 5;
        const q = rng.int(1, 12) * 5;
        const upFirst = rng.bool();
        const factor = Q.of(100 + p, 100).mul(Q.of(100 - q, 100));
        const net = factor.sub(Q.one).mul(Q.of(100));
        const item = rng.pick([
          { en: "The price of a jacket", zh: "一件夹克的价格" },
          { en: "The population of a town", zh: "一个小镇的人口" },
          { en: "The value of a stock", zh: "一只股票的价值" },
        ]);
        const first = upFirst ? [`increased by $${p}\\%$`, `增加了 $${p}\\%$`] : [`decreased by $${q}\\%$`, `减少了 $${q}\\%$`];
        const second = upFirst ? [`decreased by $${q}\\%$`, `减少了 $${q}\\%$`] : [`increased by $${p}\\%$`, `增加了 $${p}\\%$`];
        const up = dec(Q.of(100 + p, 100));
        const down = dec(Q.of(100 - q, 100));
        const mid = upFirst ? 100 + p : 100 - q;
        const end = dec(factor.mul(Q.of(100)));
        return numberProblem({
          prompt: t(
            `${item.en} ${first[0]} and then ${second[0]}. What is the net percentage change? Use a negative number for a decrease.`,
            `${item.zh}先${first[1]}，然后又${second[1]}。净百分比变化是多少？减少用负数表示。`,
          ),
          answer: net,
          form: "decimal",
          unit: "%",
          mistakes: apart(net, [
            [
              p - q,
              `This adds the changes, $${p} - ${q}$. The second change is taken of the new amount, so the factors multiply.`,
              `这里把两次变化相加了：$${p} - ${q}$。第二次变化以新的数量为基准，所以倍数要相乘。`,
            ],
            [p + q, "This adds the two percents and treats the decrease as an increase.", "这里把两个百分数相加，把减少当成了增加。"],
            [
              net.neg(),
              `This has the wrong sign: the value ends ${net.sign() < 0 ? "lower" : "higher"} than it started.`,
              `符号错了：最终的数值比开始时${net.sign() < 0 ? "低" : "高"}。`,
            ],
            [
              factor.mul(Q.of(100)),
              `This is the final value as a percent of the original, $${end}\\%$. Subtract $100\\%$ to get the change.`,
              `这是最终值占原值的百分比 $${end}\\%$。要减去 $100\\%$ 才是变化量。`,
            ],
          ]),
          solution: t(
            `**Step 1: Write each change as a factor.** An increase of $${p}\\%$ multiplies by $${up}$ and a decrease of $${q}\\%$ multiplies by $${down}$.\n\n**Step 2: Multiply the factors.**${steps(`${up} \\times ${down} = ${dec(factor)}`)}**Step 3: Subtract $1$.**${steps(`${dec(factor)} - 1 = ${dec(factor.sub(Q.one))}`)}The net change is $${dec(net)}\\%$.\n\n**Check.** Starting from $100$, the first change gives $${mid}$ and the second gives $${end}$, which is $${dec(net)}$ from $100$.`,
            `**第一步：把每次变化写成倍数。** 增加 $${p}\\%$ 相当于乘以 $${up}$，减少 $${q}\\%$ 相当于乘以 $${down}$。\n\n**第二步：倍数相乘。**${steps(`${up} \\times ${down} = ${dec(factor)}`)}**第三步：减去一。**${steps(`${dec(factor)} - 1 = ${dec(factor.sub(Q.one))}`)}净变化为 $${dec(net)}\\%$。\n\n**检验。** 从 $100$ 开始，第一次变化后为 $${mid}$，第二次变化后为 $${end}$，与 $100$ 相差 $${dec(net)}$。`,
          ),
        });
      },
    ),
    kp(
      "undoing-a-percentage-change",
      t("Undoing a percentage change", "抵消一次百分比变化"),
      t(
        "A decrease of $20\\%$ is not undone by an increase of $20\\%$, because the increase is taken of a smaller amount. After a $20\\%$ decrease the value is $0.8$ of the original, so it must be multiplied by $\\frac{1}{0.8} = 1.25$ to return, an increase of $25\\%$. In general, divide $1$ by the factor of the first change, subtract $1$, and write the result as a percent.\n\n> **Watch out.** The change that undoes another is taken of the new amount, so it is not the same percent in the opposite direction. Repeating the first change moves further away instead of back.",
        "减少 $20\\%$ 后再增加 $20\\%$ 并不能回到原值，因为增加是以较小的量为基准的。减少 $20\\%$ 后数值为原来的 $0.8$，要回到原值必须乘以 $\\frac{1}{0.8} = 1.25$，即增加 $25\\%$。一般地，用 $1$ 除以第一次变化的倍数，减去 $1$，再写成百分数。\n\n> **注意。** 抵消一次变化的百分比以新的数量为基准，所以并不是方向相反的同一个百分比。重复第一次变化只会离原值更远。",
      ),
      (rng) => {
        const [first, back] = rng.pick(returnChanges);
        const start = rng.int(2, 60) * 20;
        const factor = Q.of(100 + first, 100);
        const after = Q.of(start).mul(factor);
        const answer = Q.parse(String(back));
        const up = first > 0;
        const inv = Q.one.div(factor);
        const opposite = after.mul(Q.of(100 - first, 100));
        return numberProblem({
          prompt: t(
            `A quantity of $${start}$ ${up ? "increased" : "decreased"} by $${Math.abs(first)}\\%$ to $${dec(after)}$. By what percent must the new amount change to return to $${start}$? Use a negative number for a decrease.`,
            `一个数量从 $${start}$ ${up ? "增加" : "减少"}了 $${Math.abs(first)}\\%$，变为 $${dec(after)}$。新数量要变化百分之几才能回到 $${start}$？减少用负数表示。`,
          ),
          answer,
          form: "decimal",
          unit: "%",
          mistakes: apart(answer, [
            [
              -first,
              `This reverses the first change at the same size. It is taken of $${dec(after)}$, not of $${start}$, so it gives $${dec(opposite)}$, not $${start}$.`,
              `这里用同样大小的百分比反向变化。它以 $${dec(after)}$ 而不是 $${start}$ 为基准，得到的是 $${dec(opposite)}$，而不是 $${start}$。`,
            ],
            [
              first,
              `This repeats the first change, which moves the amount further from $${start}$.`,
              `这里重复了第一次变化，使数量离 $${start}$ 更远了。`,
            ],
            [
              Math.abs(first),
              `This uses the size of the first change, $${Math.abs(first)}\\%$, without working out the change from $${dec(after)}$.`,
              `这里直接用了第一次变化的大小 $${Math.abs(first)}\\%$，没有从 $${dec(after)}$ 算起。`,
            ],
          ]),
          solution: t(
            `**Step 1: Write the first change as a factor.** The new amount is $${dec(factor)}$ times the original.\n\n**Step 2: Take the reciprocal.** To return, multiply by${steps(`\\frac{1}{${dec(factor)}} = ${dec(inv)}`)}**Step 3: Subtract $1$.**${steps(`${dec(inv)} - 1 = ${dec(answer.div(Q.of(100)))}`)}The change is $${dec(answer)}\\%$.\n\n**Check.** $${dec(after)} \\times ${dec(inv)} = ${start}$, the original amount.`,
            `**第一步：把第一次变化写成倍数。** 新数量是原来的 $${dec(factor)}$ 倍。\n\n**第二步：取倒数。** 要回到原值，需乘以${steps(`\\frac{1}{${dec(factor)}} = ${dec(inv)}`)}**第三步：减去一。**${steps(`${dec(inv)} - 1 = ${dec(answer.div(Q.of(100)))}`)}变化为 $${dec(answer)}\\%$。\n\n**检验。** $${dec(after)} \\times ${dec(inv)} = ${start}$，正是原来的数量。`,
          ),
        });
      },
    ),
  ],
  t(
    "A price rises $10\\%$ and then falls $10\\%$. The factors multiply, $1.1 \\times 0.9 = 0.99$, so the net change is a decrease of $1\\%$, not $0$.\n\nCheck: $100$ becomes $110$, and $10\\%$ less than $110$ is $99$.\n\nIn this lesson we find net percentage changes and the changes that undo earlier ones.",
    "价格先上涨 $10\\%$，再下降 $10\\%$。倍数相乘，$1.1 \\times 0.9 = 0.99$，所以净变化是减少 $1\\%$，而不是没有变化。\n\n检验：$100$ 变为 $110$，$110$ 减少 $10\\%$ 是 $99$。\n\n本课我们求净百分比变化，以及抵消先前变化所需的百分比。",
  ),
);

// ---------------------------------------------------------------------------
// Rates and ratios

/** rateUnits pairs a smaller unit of time with a larger one and the number of small units in a large one. */
const rateUnits = [
  { small: "seconds", smallZh: "秒", big: "minutes", bigZh: "分钟", n: 60 },
  { small: "minutes", smallZh: "分钟", big: "hours", bigZh: "小时", n: 60 },
  { small: "hours", smallZh: "小时", big: "days", bigZh: "天", n: 24 },
  { small: "days", smallZh: "天", big: "weeks", bigZh: "周", n: 7 },
] as const;

/** rateMachines are things that make items at a steady rate. */
const rateMachines = [
  { en: "A printer prints", zh: "一台打印机", verbZh: "打印", what: "pages", whatZh: "页" },
  { en: "A machine fills", zh: "一台机器", verbZh: "灌装", what: "bottles", whatZh: "瓶" },
  { en: "A bakery bakes", zh: "一家面包店", verbZh: "烤制", what: "loaves", whatZh: "个面包" },
] as const;

/** algebraicExpressionsWithRatesAndRatios writes expressions for rates in variables and evaluates ratios of variables. */
export const algebraicExpressionsWithRatesAndRatios = topic(
  "algebraic-expressions-with-rates-and-ratios",
  t("Algebraic Expressions With Rates and Ratios", "含比率与比的代数式"),
  t(
    "Write expressions for quantities produced at a rate given in variables, converting units of time, and evaluate expressions from a ratio of two variables.",
    "为以字母给出的速率所产生的量写出代数式（含时间单位换算），并由两个变量的比求代数式的值。",
  ),
  ["unit-rates", "constructing-algebraic-expressions"],
  ["6.RP.A.3.d", "A-SSE.A.1"],
  [
    kp(
      "rates-in-variables",
      t("Rates given in variables", "以字母给出的速率"),
      t(
        "If a machine makes $n$ items every $s$ seconds, its rate is $\\frac{n}{s}$ items per second. In $m$ minutes there are $60m$ seconds, so it makes $\\frac{n}{s} \\times 60m = \\frac{60nm}{s}$ items. Convert the time to the unit of the rate before multiplying, and check the expression with simple numbers such as $n = 2$, $s = 1$, $m = 1$.\n\n> **Watch out.** The rate is items divided by time, $\\frac{n}{s}$, not $\\frac{s}{n}$. A larger unit of time holds more of the smaller units, so converting multiplies by $60$; it does not divide.",
        "如果一台机器每 $s$ 秒生产 $n$ 件产品，它的速率是每秒 $\\frac{n}{s}$ 件。$m$ 分钟有 $60m$ 秒，所以它生产 $\\frac{n}{s} \\times 60m = \\frac{60nm}{s}$ 件。相乘之前先把时间换算成速率所用的单位，并可以用 $n = 2$、$s = 1$、$m = 1$ 这样的简单数值检验代数式。\n\n> **注意。** 速率是数量除以时间，即 $\\frac{n}{s}$，而不是 $\\frac{s}{n}$。较大的时间单位包含多个较小的单位，所以换算时要乘以 $60$，而不是除以。",
      ),
      (rng) => {
        const u = rng.pick(rateUnits);
        const mac = rng.pick(rateMachines);
        const [n, s, m] = rng.pick([
          ["n", "s", "m"],
          ["p", "k", "h"],
          ["a", "b", "c"],
          ["x", "y", "t"],
        ] as const);
        const correct = mathText(`\\frac{${u.n}${n}${m}}{${s}}`);
        const wrong = [
          mathText(`\\frac{${n}${m}}{${u.n}${s}}`),
          mathText(`\\frac{${u.n}${s}${m}}{${n}}`),
          mathText(`\\frac{${n}${s}}{${u.n}${m}}`),
          mathText(`\\frac{${n}${m}}{${s}}`),
        ];
        const one = u.small.slice(0, -1);
        return reasoned(
          pickChoice(
            rng,
            t(
              `${mac.en} $${n}$ ${mac.what} every $${s}$ ${u.small}. At this rate, which expression gives the number of ${mac.what} it makes in $${m}$ ${u.big}?`,
              `${mac.zh}每 $${s}$ ${u.smallZh}${mac.verbZh} $${n}$ ${mac.whatZh}。按这个速率，哪个代数式表示它在 $${m}$ ${u.bigZh}内${mac.verbZh}的数量？`,
            ),
            correct,
            wrong,
            t(
              `**Step 1: Find the rate.** The rate is $\\frac{${n}}{${s}}$ ${mac.what} per ${one}.\n\n**Step 2: Convert the time.** $${m}$ ${u.big} are $${u.n}${m}$ ${u.small}.\n\n**Step 3: Multiply.**${steps(`\\frac{${n}}{${s}} \\times ${u.n}${m} = \\frac{${u.n}${n}${m}}{${s}}`)}**Check.** Try $${n} = 6$, $${s} = 2$ and $${m} = 2$: the rate is $3$ ${mac.what} per ${one}, and $2$ ${u.big} are $${2 * u.n}$ ${u.small}, so $${6 * u.n}$ ${mac.what}. The expression gives $\\frac{${u.n} \\times 6 \\times 2}{2} = ${6 * u.n}$.`,
              `**第一步：求速率。** 速率为每${u.smallZh} $\\frac{${n}}{${s}}$ ${mac.whatZh}。\n\n**第二步：换算时间。** $${m}$ ${u.bigZh}等于 $${u.n}${m}$ ${u.smallZh}。\n\n**第三步：相乘。**${steps(`\\frac{${n}}{${s}} \\times ${u.n}${m} = \\frac{${u.n}${n}${m}}{${s}}`)}**检验。** 取 $${n} = 6$、$${s} = 2$、$${m} = 2$：速率为每${u.smallZh} $3$ ${mac.whatZh}，$2$ ${u.bigZh}等于 $${2 * u.n}$ ${u.smallZh}，共 $${6 * u.n}$ ${mac.whatZh}。代数式给出 $\\frac{${u.n} \\times 6 \\times 2}{2} = ${6 * u.n}$。`,
            ),
          ),
          [
            [
              wrong[0]!.en,
              `This divides by $${u.n}$ instead of multiplying. $${m}$ ${u.big} hold $${u.n}${m}$ ${u.small}, more than $${m}$.`,
              `这里除以了 $${u.n}$，而不是乘以。$${m}$ ${u.bigZh}包含 $${u.n}${m}$ ${u.smallZh}，比 $${m}$ 多。`,
            ],
            [
              wrong[1]!.en,
              `This uses $\\frac{${s}}{${n}}$, the time for one item, instead of the rate $\\frac{${n}}{${s}}$.`,
              `这里用的是 $\\frac{${s}}{${n}}$，即生产一件所需的时间，而不是速率 $\\frac{${n}}{${s}}$。`,
            ],
            [
              wrong[2]!.en,
              `This multiplies $${n}$ by $${s}$ and divides by the time. The rate divides $${n}$ by $${s}$, and the total multiplies the rate by the time.`,
              `这里把 $${n}$ 乘以 $${s}$，再除以时间。速率是 $${n}$ 除以 $${s}$，总数是速率乘以时间。`,
            ],
            [
              wrong[3]!.en,
              `This leaves out the conversion: $${m}$ ${u.big} are $${u.n}${m}$ ${u.small}, not $${m}$.`,
              `这里漏掉了换算：$${m}$ ${u.bigZh}等于 $${u.n}${m}$ ${u.smallZh}，而不是 $${m}$。`,
            ],
          ],
        );
      },
    ),
    kp(
      "expressions-from-a-ratio",
      t("Expressions from a ratio", "由比求代数式的值"),
      t(
        "An equation such as $3a = 5b$ fixes the ratio of $a$ to $b$: dividing both sides by $3b$ gives $\\frac{a}{b} = \\frac{5}{3}$. Other expressions follow from the ratio. For example, $\\frac{a + b}{b} = \\frac{a}{b} + 1 = \\frac{8}{3}$ and $\\frac{a - b}{b} = \\frac{a}{b} - 1 = \\frac{2}{3}$. Split the fraction so that each part is a multiple of $\\frac{a}{b}$ or a number.\n\n> **Watch out.** From $3a = 5b$ the ratio $\\frac{a}{b}$ is $\\frac{5}{3}$, not $\\frac{3}{5}$: the coefficient of $a$ ends up in the denominator. Then build the expression from the right ratio, $\\frac{a}{b}$ or $\\frac{b}{a}$, as its denominator requires.",
        "像 $3a = 5b$ 这样的方程确定了 $a$ 与 $b$ 的比：两边同除以 $3b$，得 $\\frac{a}{b} = \\frac{5}{3}$。其他代数式可以由这个比得到。例如 $\\frac{a + b}{b} = \\frac{a}{b} + 1 = \\frac{8}{3}$，$\\frac{a - b}{b} = \\frac{a}{b} - 1 = \\frac{2}{3}$。把分式拆开，使每一部分都是 $\\frac{a}{b}$ 的倍数或一个数。\n\n> **注意。** 由 $3a = 5b$ 得 $\\frac{a}{b} = \\frac{5}{3}$，而不是 $\\frac{3}{5}$：$a$ 的系数最后在分母上。然后根据分母选用正确的比 $\\frac{a}{b}$ 或 $\\frac{b}{a}$ 来求代数式。",
      ),
      (rng) => {
        const k = rng.int(2, 9);
        let j = rng.int(2, 9);
        while (j === k) j = rng.int(2, 9);
        const ratio = Q.of(j, k);
        const kind = rng.int(0, 3);
        const answer = [ratio, ratio.add(Q.one), ratio.sub(Q.one), Q.one.div(ratio).add(Q.one)][kind]!;
        const exprs = ["\\frac{a}{b}", "\\frac{a + b}{b}", "\\frac{a - b}{b}", "\\frac{a + b}{a}"];
        const expr = exprs[kind]!;
        const inv = Q.of(k, j);
        const withNums = [`\\frac{${j}}{${k}}`, `\\frac{${j} + ${k}}{${k}}`, `\\frac{${j} - ${k}}{${k}}`, `\\frac{${j} + ${k}}{${j}}`][
          kind
        ]!;
        const split = [
          t(
            `**Step 2: Read off the value.** The expression is $\\frac{a}{b}$ itself, so it is $${answer.toLatex()}$.`,
            `**第二步：读出结果。** 所求的就是 $\\frac{a}{b}$，所以值为 $${answer.toLatex()}$。`,
          ),
          t(
            `**Step 2: Split the fraction.**${steps(`\\frac{a + b}{b} = \\frac{a}{b} + 1 = ${answer.toLatex()}`)}`,
            `**第二步：拆开分式。**${steps(`\\frac{a + b}{b} = \\frac{a}{b} + 1 = ${answer.toLatex()}`)}`,
          ),
          t(
            `**Step 2: Split the fraction.**${steps(`\\frac{a - b}{b} = \\frac{a}{b} - 1 = ${answer.toLatex()}`)}`,
            `**第二步：拆开分式。**${steps(`\\frac{a - b}{b} = \\frac{a}{b} - 1 = ${answer.toLatex()}`)}`,
          ),
          t(
            `**Step 2: Split the fraction.** Here the denominator is $a$, so use $\\frac{b}{a} = ${inv.toLatex()}$:${steps(`\\frac{a + b}{a} = 1 + \\frac{b}{a} = ${answer.toLatex()}`)}`,
            `**第二步：拆开分式。** 这里分母是 $a$，所以用 $\\frac{b}{a} = ${inv.toLatex()}$：${steps(`\\frac{a + b}{a} = 1 + \\frac{b}{a} = ${answer.toLatex()}`)}`,
          ),
        ][kind]!;
        const gap = kind === 0 ? "\n\n" : "";
        return numberProblem({
          prompt: t(
            `If $${k}a = ${j}b$ and $a$ and $b$ are not $0$, what is the value of $${exprs[kind]}$?`,
            `若 $${k}a = ${j}b$，且 $a$、$b$ 都不为 $0$，求 $${exprs[kind]}$ 的值。`,
          ),
          answer,
          form: "fraction",
          mistakes: apart(answer, [
            [
              inv,
              `This is $\\frac{b}{a}$, the ratio upside down. From $${k}a = ${j}b$, $\\frac{a}{b} = ${ratio.toLatex()}$.`,
              `这是 $\\frac{b}{a}$，比被颠倒了。由 $${k}a = ${j}b$ 得 $\\frac{a}{b} = ${ratio.toLatex()}$。`,
            ],
            [
              ratio,
              `This is $\\frac{a}{b}$. The expression $${expr}$ still has to be built from it.`,
              `这是 $\\frac{a}{b}$。还要由它求出 $${expr}$。`,
            ],
            [
              inv.add(Q.one),
              `This is $\\frac{b}{a} + 1$, which uses the ratio upside down. Here $\\frac{a}{b} = ${ratio.toLatex()}$.`,
              `这是 $\\frac{b}{a} + 1$，用了颠倒的比。这里 $\\frac{a}{b} = ${ratio.toLatex()}$。`,
            ],
            [
              Q.of(j + k, j * k),
              `This is $\\frac{1}{${j}} + \\frac{1}{${k}}$, which does not come from the ratio $\\frac{a}{b}$.`,
              `这是 $\\frac{1}{${j}} + \\frac{1}{${k}}$，并不是由比 $\\frac{a}{b}$ 得来的。`,
            ],
            [
              j - k,
              `This subtracts the coefficients. The ratio divides them: $\\frac{a}{b} = ${ratio.toLatex()}$.`,
              `这里把系数相减了。比是系数相除：$\\frac{a}{b} = ${ratio.toLatex()}$。`,
            ],
          ]),
          solution: t(
            `**Step 1: Find the ratio.** Divide both sides of $${k}a = ${j}b$ by $${k}b$:${steps(`\\frac{a}{b} = ${ratio.toLatex()}`)}${split.en}${gap}**Check.** Take $a = ${j}$ and $b = ${k}$, which satisfy $${k}a = ${j}b$. Then $${expr} = ${withNums} = ${answer.toLatex()}$.`,
            `**第一步：求比。** 把 $${k}a = ${j}b$ 两边同除以 $${k}b$：${steps(`\\frac{a}{b} = ${ratio.toLatex()}`)}${split["zh-CN"]}${gap}**检验。** 取 $a = ${j}$，$b = ${k}$，它们满足 $${k}a = ${j}b$。于是 $${expr} = ${withNums} = ${answer.toLatex()}$。`,
          ),
        });
      },
    ),
  ],
  t(
    "A printer prints $30$ pages every $2$ minutes, a rate of $15$ pages per minute. In $h$ hours there are $60h$ minutes, so it prints $15 \\times 60h = 900h$ pages.\n\nCheck: in $1$ hour it prints $15 \\times 60 = 900$ pages.\n\nIn this lesson we write expressions for rates given in variables and evaluate expressions from a ratio of two variables.",
    "一台打印机每 $2$ 分钟打印 $30$ 页，速率为每分钟 $15$ 页。$h$ 小时有 $60h$ 分钟，所以它打印 $15 \\times 60h = 900h$ 页。\n\n检验：$1$ 小时打印 $15 \\times 60 = 900$ 页。\n\n本课我们为以字母给出的速率写出代数式，并由两个变量的比求代数式的值。",
  ),
);

/** satPrepDataTopics lists the SAT Math Prep geometry, data and problem-solving topics in prerequisite order. */
export const satPrepDataTopics: readonly TopicDef[] = [
  modelingGeometryProblemsWithQuadraticEquations,
  solvingProblemsWithEmbeddedRightTriangles,
  barGraphs,
  calculatingProbabilitiesFromFrequencyTables,
  bestFitLinesWithCompressedAxes,
  transformationsOfBestFitLines,
  quadraticVsExponentialModels,
  findingPercentagesRepresentedByVariables,
  furtherSuccessivePercentageChanges,
  algebraicExpressionsWithRatesAndRatios,
];
