import type { Figure, KnowledgePointDef, Problem, Rng, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { linear, type Mark, type Point, plane, Q, radical, sketch } from "@ga/subject-math";

import { expressionProblem, numberProblem, radicalProblem, withMistakes } from "../problems.ts";
import { type Reason, reasoned } from "../wrong-reasons.ts";
import { type Pair, type Walk, walkThrough } from "./early-grades-more-kit.ts";
import { pickChoice } from "./grade-4-fractions.ts";
import { introduced } from "./grade-6-kit.ts";

// SAT Math Fundamentals, geometry: problems given as descriptions of congruent and similar figures, borders, functions
// for areas and volumes, inscribed shapes, composite solids, circles and trigonometric ratios.

/** topic builds a TopicDef with the common fields filled in. */
function topic(
  id: string,
  title: Text,
  summary: Text,
  prerequisites: string[],
  standards: string[],
  knowledgePoints: KnowledgePointDef[],
  intro?: readonly [scene: Pair, check: Pair, plan: Pair],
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
    ...(intro && { intro: introduced(...intro) }),
  };
}

/** kp builds a KnowledgePointDef. */
function kp(id: string, title: Text, explanation: Text, generate: (rng: Rng) => Problem, figure?: Figure): KnowledgePointDef {
  return figure ? { id, title, explanation, figure, generate } : { id, title, explanation, generate };
}

/** Why is a wrong number with the reason a learner reaches it, in English and Chinese. */
type Why = readonly [value: number | Q, en: string, zh: string];

/** asQ turns a number into a rational number. */
const asQ = (v: number | Q): Q => (v instanceof Q ? v : Q.of(v));

/** worked builds a number problem worked in labelled steps with a check, answering each distinct wrong value with its reason. */
function worked(
  prompt: Pair,
  answer: number | Q,
  walk: readonly Walk[],
  check: Pair,
  whys: readonly Why[],
  extra: { readonly form?: "integer" | "decimal"; readonly unit?: string; readonly solveFor?: string } = {},
): Problem {
  const right = asQ(answer);
  const kept = whys.filter(([v], i) => !asQ(v).eq(right) && whys.findIndex(([w]) => asQ(w).eq(asQ(v))) === i);
  return numberProblem({
    prompt: t(prompt[0], prompt[1]),
    answer,
    ...extra,
    mistakes: kept.map(([value, en, zh]) => ({ value, why: t(en, zh) })),
    solution: walkThrough(walk, check),
  });
}

/** surd builds a problem answered in simplest radical form, worked in steps, answering each distinct wrong response with its reason. */
function surd(
  prompt: Pair,
  answer: readonly [number | Q, number],
  walk: readonly Walk[],
  check: Pair,
  reasons: readonly Reason[],
): Problem {
  const right = radical(answer[0], answer[1]);
  const kept = reasons.filter(([r], i) => r !== right && reasons.findIndex(([s]) => s === r) === i);
  return withMistakes(
    radicalProblem({
      prompt: t(prompt[0], prompt[1]),
      answer,
      wrong: kept.map(([r]) => r),
      solution: walkThrough(walk, check),
    }),
    kept.map(([response, en, zh]) => ({ response, why: t(en, zh) })),
  );
}

/** triples are Pythagorean triples with the hypotenuse last. */
const triples = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
  [6, 8, 10],
  [9, 12, 15],
  [20, 21, 29],
  [12, 16, 20],
] as const;

/** letters are triangle names for descriptions. */
const triangleNames = [
  ["A", "B", "C", "D", "E", "F"],
  ["P", "Q", "R", "S", "T", "U"],
  ["J", "K", "L", "M", "N", "O"],
  ["A", "B", "C", "X", "Y", "Z"],
] as const;

/** squareFreePart splits n into k²m with m square-free. */
function squareFreePart(n: number): [number, number] {
  let k = 1;
  let m = n;
  for (let f = 2; f * f <= m; f++) {
    while (m % (f * f) === 0) {
      m /= f * f;
      k *= f;
    }
  }
  return [k, m];
}

// ---------------------------------------------------------------------------
// Right triangles with radicals

/** solvingGeometryProblemsByManipulatingRadicals finds lengths and areas in exact radical form. */
export const solvingGeometryProblemsByManipulatingRadicals = topic(
  "solving-geometry-problems-by-manipulating-radicals",
  t("Solving Geometry Problems by Manipulating Radicals", "通过根式运算解几何问题"),
  t(
    "Find lengths with the Pythagorean theorem and give them in simplest radical form, and work back from radical lengths to areas.",
    "用勾股定理求长度并写成最简根式，再由根式表示的长度求面积。",
  ),
  ["diagonals-of-squares", "surds"],
  ["8.G.B.7", "HSN.RN.A.2"],
  [
    kp(
      "hypotenuse-in-radical-form",
      t("A hypotenuse in radical form", "用根式表示斜边"),
      t(
        "When the legs of a right triangle are not part of a Pythagorean triple, the hypotenuse $\\sqrt{a^2 + b^2}$ is irrational. Give it exactly by taking the square factors out of the root rather than rounding it.\n\n$$\\sqrt{4^2 + 6^2} = \\sqrt{52} = 2\\sqrt{13}$$\n\n> **Watch out.** Add the squares of the legs, not the legs themselves, and do not stop at $\\sqrt{52}$: simplest form takes out every square factor.",
        "当直角三角形的两条直角边不构成勾股数时，斜边 $\\sqrt{a^2 + b^2}$ 是无理数。不要取近似值，而是把根号里的平方因数提出来，给出精确值。\n\n$$\\sqrt{4^2 + 6^2} = \\sqrt{52} = 2\\sqrt{13}$$\n\n> **注意。** 要把两条直角边的平方相加，不是把直角边相加；也不要停在 $\\sqrt{52}$：最简形式要提出所有平方因数。",
      ),
      (rng) => {
        let a = 0;
        let b = 0;
        let k = 1;
        let m = 1;
        do {
          a = rng.int(2, 12);
          b = rng.int(2, 12);
          [k, m] = squareFreePart(a * a + b * b);
        } while (m === 1 || k === 1);
        const n = a * a + b * b;
        return surd(
          [
            `A right triangle has legs of lengths $${a}$ and $${b}$. What is the length of its hypotenuse, in simplest radical form?`,
            `一个直角三角形两条直角边的长分别为 $${a}$ 和 $${b}$。它的斜边长是多少？用最简根式表示。`,
          ],
          [k, m],
          [
            [
              ["Use the Pythagorean theorem", "用勾股定理"],
              ["The square of the hypotenuse is the sum of the squares of the legs:", "斜边的平方等于两条直角边的平方和："],
              [`c^2 = ${a}^2 + ${b}^2 = ${a * a} + ${b * b} = ${n}`],
            ],
            [
              ["Simplify the root", "化简根式"],
              [`$${n} = ${k * k} \\times ${m}$, and $${k * k}$ is a square:`, `$${n} = ${k * k} \\times ${m}$，其中 $${k * k}$ 是平方数：`],
              [`c = \\sqrt{${n}} = \\sqrt{${k * k} \\times ${m}} = ${radical(k, m)}`],
            ],
          ],
          [
            `Squaring back, $(${radical(k, m)})^2 = ${k * k} \\times ${m} = ${n}$, and $${m}$ has no square factor left.`,
            `平方回去：$(${radical(k, m)})^2 = ${k * k} \\times ${m} = ${n}$，而 $${m}$ 已没有平方因数。`,
          ],
          [
            [
              radical(1, n),
              `This is the right value but not in simplest form; take the square factor $${k * k}$ out of the root.`,
              `这个值是对的，但不是最简形式；要把平方因数 $${k * k}$ 从根号里提出来。`,
            ],
            [
              String(a + b),
              "This adds the legs; the hypotenuse is the square root of the sum of their squares.",
              "这里把直角边相加了；斜边是它们平方和的平方根。",
            ],
            [
              radical(k, squareFreePart(Math.abs(a * a - b * b))[1]),
              "This subtracts the squares of the legs; for the hypotenuse, add them.",
              "这里把两条直角边的平方相减了；求斜边要相加。",
            ],
          ],
        );
      },
    ),
    kp(
      "areas-from-radical-lengths",
      t("Areas from radical lengths", "由根式长度求面积"),
      t(
        "Squaring a radical length clears the root, so areas found from radical lengths are often whole numbers. A square with diagonal $d$ has side $\\frac{d}{\\sqrt{2}}$, so its area is $\\frac{d^2}{2}$; with $d = 3\\sqrt{6}$ the area is $\\frac{54}{2} = 27$.\n\n> **Watch out.** Square both factors: $(3\\sqrt{6})^2 = 9 \\times 6 = 54$, not $3 \\times 6$. And from a diagonal, halve the square; the side is not half the diagonal.",
        "把根式长度平方会消去根号，所以由根式长度求出的面积常常是整数。对角线为 $d$ 的正方形边长为 $\\frac{d}{\\sqrt{2}}$，面积为 $\\frac{d^2}{2}$；当 $d = 3\\sqrt{6}$ 时，面积为 $\\frac{54}{2} = 27$。\n\n> **注意。** 两个因数都要平方：$(3\\sqrt{6})^2 = 9 \\times 6 = 54$，不是 $3 \\times 6$。由对角线求面积时，要把平方除以 $2$；边长不是对角线的一半。",
      ),
      (rng) => {
        const k = rng.int(2, 9);
        const m = rng.pick([2, 3, 5, 6, 7, 10]);
        const kind = rng.pick(["diagonal", "side"] as const);
        const d2 = k * k * m;
        const area = kind === "diagonal" ? Q.of(d2, 2) : Q.of(d2);
        const len = radical(k, m);
        const square: Walk = [
          ["Square the length", "把长度平方"],
          ["Square the whole number and the root separately:", "整数部分和根式分别平方："],
          [`(${len})^2 = ${k}^2 \\times ${m} = ${k * k} \\times ${m} = ${d2}`],
        ];
        return worked(
          [
            kind === "diagonal"
              ? `The diagonal of a square has length $${len}$. What is the area of the square?`
              : `Each side of a square has length $${len}$. What is the area of the square?`,
            kind === "diagonal"
              ? `一个正方形的对角线长为 $${len}$。这个正方形的面积是多少？`
              : `一个正方形的边长为 $${len}$。这个正方形的面积是多少？`,
          ],
          area,
          kind === "diagonal"
            ? [
                square,
                [
                  ["Halve it", "除以二"],
                  [
                    "Two sides $s$ and the diagonal form an isosceles right triangle, so $2s^2$ is the diagonal squared:",
                    "两条边 $s$ 与对角线构成等腰直角三角形，所以 $2s^2$ 等于对角线的平方：",
                  ],
                  [`2s^2 = ${d2}`, `s^2 = ${area.toLatex()}`],
                ],
              ]
            : [
                square,
                [
                  ["Read the area", "得出面积"],
                  [`The area of a square is its side squared, so it is $${d2}$.`, `正方形的面积是边长的平方，所以是 $${d2}$。`],
                ],
              ],
          kind === "diagonal"
            ? [
                `A square of area $${area.toLatex()}$ has diagonal squared $2 \\times ${area.toLatex()} = ${d2} = (${len})^2$.`,
                `面积为 $${area.toLatex()}$ 的正方形，对角线的平方是 $2 \\times ${area.toLatex()} = ${d2} = (${len})^2$。`,
              ]
            : [`The side is $\\sqrt{${d2}} = ${len}$, as given.`, `边长是 $\\sqrt{${d2}} = ${len}$，与已知相同。`],
          [
            [
              Q.of(d2),
              "This is the diagonal squared; the area is half of it, since $2s^2 = d^2$.",
              "这是对角线的平方；由 $2s^2 = d^2$，面积是它的一半。",
            ],
            [
              Q.of(d2, 4),
              kind === "diagonal"
                ? "This treats the side as half the diagonal; the side is the diagonal divided by $\\sqrt{2}$."
                : "This divides by $4$; the side is given, so the area is just its square.",
              kind === "diagonal"
                ? "这里把边长当成对角线的一半；边长是对角线除以 $\\sqrt{2}$。"
                : "这里除以了 $4$；已知的是边长，面积就是它的平方。",
            ],
            [
              Q.of(k * m),
              `This multiplies $${k}$ by $${m}$ without squaring $${k}$; $(${len})^2 = ${k * k} \\times ${m}$.`,
              `这里没有把 $${k}$ 平方就乘以 $${m}$；$(${len})^2 = ${k * k} \\times ${m}$。`,
            ],
            [
              Q.of(k * k),
              `This squares only the $${k}$; squaring $\\sqrt{${m}}$ gives $${m}$, which multiplies in too.`,
              `这里只把 $${k}$ 平方了；$\\sqrt{${m}}$ 平方得 $${m}$，也要乘进去。`,
            ],
          ],
        );
      },
    ),
  ],
  [
    [
      "A ramp rises $4$ feet over a run of $6$ feet. Its length is $\\sqrt{4^2 + 6^2} = \\sqrt{52}$ feet, which is not a whole number, but it can still be written exactly.",
      "一段坡道在 $6$ 英尺的水平距离上升高 $4$ 英尺。它的长度是 $\\sqrt{4^2 + 6^2} = \\sqrt{52}$ 英尺，不是整数，但仍然可以精确地写出来。",
    ],
    [
      "$52 = 4 \\times 13$, so $\\sqrt{52} = 2\\sqrt{13}$, and $(2\\sqrt{13})^2 = 4 \\times 13 = 52$.",
      "$52 = 4 \\times 13$，所以 $\\sqrt{52} = 2\\sqrt{13}$，而 $(2\\sqrt{13})^2 = 4 \\times 13 = 52$。",
    ],
    [
      "find lengths in simplest radical form, find areas from radical lengths, and add like radicals in a perimeter.",
      "用最简根式表示长度，由根式长度求面积，并在周长中合并同类根式。",
    ],
  ],
);

// ---------------------------------------------------------------------------
// Congruence

/** congruentPairFigure draws △ABC ≅ △DEF, the second a mirror image, with matching sides marked by equal numbers of ticks. */
const congruentPairFigure: Figure = (() => {
  const [A, B, C, D, E, F]: Point[] = [
    [0, 0],
    [4, 0],
    [1, 3],
    [10, 0],
    [6, 0],
    [9, 3],
  ];
  const tri = (p: Point, q: Point, r: Point, names: string): Mark[] => [
    { kind: "polygon", points: [p, q, r] },
    { kind: "ticks", a: p, b: q, count: 1 },
    { kind: "ticks", a: q, b: r, count: 2 },
    { kind: "ticks", a: p, b: r, count: 3 },
    { kind: "arc", vertex: p, from: q, to: r },
    { kind: "label", at: p, text: names[0]!, dir: "s" },
    { kind: "label", at: q, text: names[1]!, dir: "s" },
    { kind: "label", at: r, text: names[2]!, dir: "n" },
  ];
  return {
    svg: sketch([...tri(A!, B!, C!, "ABC"), ...tri(D!, E!, F!, "DEF")]),
    alt: t(
      "Triangles ABC and DEF, the second a mirror image of the first. AB and DE have one tick, BC and EF two, AC and DF three, and angles A and D are marked equal.",
      "三角形 ABC 与 DEF，后者是前者的镜像。AB 与 DE 各有一道短线，BC 与 EF 各两道，AC 与 DF 各三道，角 A 与角 D 标为相等。",
    ),
  };
})();

/** solvingProblemsDescribingCongruentTriangles uses corresponding parts of congruent triangles given in words. */
export const solvingProblemsDescribingCongruentTriangles = topic(
  "solving-problems-describing-congruent-triangles",
  t("Solving Problems Describing Congruent Triangles", "解描述全等三角形的问题"),
  t(
    "Use the order of the vertices in a congruence statement to match sides and angles, and solve for unknown lengths and angles.",
    "根据全等式中顶点的顺序找出对应边与对应角，求未知的长度和角度。",
  ),
  ["properties-of-congruence"],
  ["HSG.CO.B.7"],
  [
    kp(
      "corresponding-sides",
      t("Corresponding sides", "对应边"),
      t(
        "A congruence statement such as $\\triangle ABC \\cong \\triangle DEF$ lists matching vertices in the same order: $A$ with $D$, $B$ with $E$ and $C$ with $F$. So side $AB$ matches $DE$, and matching sides have equal lengths. Setting their expressions equal gives an equation to solve.\n\n> **Watch out.** Match sides by the order of the letters, not by where they appear in a picture. And when the length is asked, substitute $x$ back; $x$ itself is not the length.",
        "像 $\\triangle ABC \\cong \\triangle DEF$ 这样的全等式按相同顺序列出对应顶点：$A$ 对 $D$，$B$ 对 $E$，$C$ 对 $F$。所以边 $AB$ 对应 $DE$，对应边长度相等。令它们的表达式相等，就得到一个可以求解的方程。\n\n> **注意。** 要按字母的顺序找对应边，不要看图中的位置。题目问边长时，要把 $x$ 代回去；$x$ 本身不是边长。",
      ),
      (rng) => {
        const [A, B, C, D, E, F] = rng.pick(triangleNames);
        const pair = rng.pick([
          [`${A}${B}`, `${D}${E}`],
          [`${B}${C}`, `${E}${F}`],
          [`${A}${C}`, `${D}${F}`],
        ] as const);
        const x = rng.int(2, 12);
        const p = rng.int(2, 6);
        const q = rng.int(1, p - 1);
        const r = rng.int(1, 9);
        const s = (p - q) * x + r;
        const ask = rng.bool();
        const len = q * x + s;
        const walk: Walk[] = [
          [
            ["Match the sides", "找出对应边"],
            [
              `In the congruence, $${pair[0]}$ and $${pair[1]}$ are in the same places, so they are corresponding sides and are equal:`,
              `在全等式中，$${pair[0]}$ 与 $${pair[1]}$ 位置相同，是对应边，所以相等：`,
            ],
            [`${linear(p, r)} = ${linear(q, s)}`],
          ],
          [
            ["Solve the equation", "解方程"],
            [`Subtract $${linear(q, 0)}$ and $${r}$ from both sides:`, `两边同时减去 $${linear(q, 0)}$ 和 $${r}$：`],
            [...(p - q === 1 ? [] : [`${p - q}x = ${s - r}`]), `x = ${x}`],
          ],
          ...(ask
            ? []
            : [
                [
                  ["Find the length", "求边长"],
                  ["Substitute $x$ back:", "把 $x$ 代回去："],
                  [`${pair[0]} = ${p} \\times ${x} + ${r} = ${len}`],
                ] satisfies Walk,
              ]),
        ];
        return worked(
          [
            `$\\triangle ${A}${B}${C} \\cong \\triangle ${D}${E}${F}$, with $${pair[0]} = ${linear(p, r)}$ and $${pair[1]} = ${linear(q, s)}$. What is ${ask ? "the value of $x$" : `the length of $${pair[0]}$`}?`,
            `$\\triangle ${A}${B}${C} \\cong \\triangle ${D}${E}${F}$，且 $${pair[0]} = ${linear(p, r)}$，$${pair[1]} = ${linear(q, s)}$。${ask ? "$x$ 的值" : `$${pair[0]}$ 的长`}是多少？`,
          ],
          ask ? x : len,
          walk,
          [
            `With $x = ${x}$, $${pair[0]} = ${p} \\times ${x} + ${r} = ${len}$ and $${pair[1]} = ${q} \\times ${x} + ${s} = ${len}$, equal as they should be.`,
            `$x = ${x}$ 时，$${pair[0]} = ${p} \\times ${x} + ${r} = ${len}$，$${pair[1]} = ${q} \\times ${x} + ${s} = ${len}$，两者相等，符合要求。`,
          ],
          ask
            ? [
                [len, `This is the length of $${pair[0]}$; the question asks for $x$.`, `这是 $${pair[0]}$ 的长；题目问的是 $x$。`],
                [
                  Q.of(s + r, p + q),
                  "This adds the $x$-terms and the constants of both sides; move them to opposite sides by subtracting.",
                  "这里把两边的含 $x$ 项和常数分别相加了；应该通过相减把它们移到等号两边。",
                ],
                [
                  x + 1,
                  `With $x = ${x + 1}$ the sides are $${p * (x + 1) + r}$ and $${q * (x + 1) + s}$, which are not equal.`,
                  `$x = ${x + 1}$ 时两边分别是 $${p * (x + 1) + r}$ 和 $${q * (x + 1) + s}$，并不相等。`,
                ],
              ]
            : [
                [
                  x,
                  `This is the value of $x$; substitute it to find the length of $${pair[0]}$.`,
                  `这是 $x$ 的值；还要代入求出 $${pair[0]}$ 的长。`,
                ],
                [
                  p * x,
                  `This leaves out the constant; $${pair[0]} = ${linear(p, r)}$ includes $+ ${r}$.`,
                  `这里漏掉了常数；$${pair[0]} = ${linear(p, r)}$ 还要加上 $${r}$。`,
                ],
                [
                  len + r,
                  `This adds $${r}$ twice; $${p} \\times ${x} + ${r}$ is already $${len}$.`,
                  `这里把 $${r}$ 加了两次；$${p} \\times ${x} + ${r}$ 已经等于 $${len}$。`,
                ],
              ],
        );
      },
      congruentPairFigure,
    ),
    kp(
      "corresponding-angles-of-congruent-triangles",
      t("Corresponding angles", "对应角"),
      t(
        "Corresponding angles of congruent triangles are equal, and the angles of each triangle add up to $180^\\circ$. Given two angles named in different triangles, match each to its partner through the congruence statement, then subtract from $180^\\circ$ to find the third.\n\n> **Watch out.** Subtract both known angles from $180^\\circ$, not just one, and use $180^\\circ$ even when nothing says the triangle is right.",
        "全等三角形的对应角相等，每个三角形的内角和为 $180^\\circ$。如果已知的两个角分别在不同的三角形里，先根据全等式把它们对应到同一个三角形，再用 $180^\\circ$ 减去它们求出第三个角。\n\n> **注意。** 要从 $180^\\circ$ 中减去两个已知角，不是只减一个；没有说是直角三角形时，也不要用 $90^\\circ$。",
      ),
      (rng) => {
        const [A, B, C, D, E, F] = rng.pick(triangleNames);
        const b = rng.int(25, 85);
        const c = rng.int(25, 150 - b);
        const a = 180 - b - c;
        const ask = rng.pick([D, A] as const);
        return worked(
          [
            `$\\triangle ${A}${B}${C} \\cong \\triangle ${D}${E}${F}$. If $\\angle ${B} = ${b}^\\circ$ and $\\angle ${F} = ${c}^\\circ$, what is the measure of $\\angle ${ask}$?`,
            `$\\triangle ${A}${B}${C} \\cong \\triangle ${D}${E}${F}$。若 $\\angle ${B} = ${b}^\\circ$，$\\angle ${F} = ${c}^\\circ$，则 $\\angle ${ask}$ 的度数是多少？`,
          ],
          a,
          [
            [
              ["Match the angles", "找出对应角"],
              [
                `$\\angle ${F}$ corresponds to $\\angle ${C}$ and $\\angle ${E}$ to $\\angle ${B}$, so in $\\triangle ${A}${B}${C}$, $\\angle ${B} = ${b}^\\circ$ and $\\angle ${C} = ${c}^\\circ$.`,
                `$\\angle ${F}$ 对应 $\\angle ${C}$，$\\angle ${E}$ 对应 $\\angle ${B}$，所以在 $\\triangle ${A}${B}${C}$ 中，$\\angle ${B} = ${b}^\\circ$，$\\angle ${C} = ${c}^\\circ$。`,
              ],
            ],
            [
              ["Use the angle sum", "用内角和"],
              [
                `The angles of a triangle add up to $180^\\circ$, and $\\angle ${D}$ matches $\\angle ${A}$:`,
                `三角形内角和为 $180^\\circ$，而 $\\angle ${D}$ 对应 $\\angle ${A}$：`,
              ],
              [`\\angle ${A} = \\angle ${D} = 180^\\circ - ${b}^\\circ - ${c}^\\circ = ${a}^\\circ`],
            ],
          ],
          [`$${a}^\\circ + ${b}^\\circ + ${c}^\\circ = 180^\\circ$.`, `$${a}^\\circ + ${b}^\\circ + ${c}^\\circ = 180^\\circ$。`],
          [
            [
              b,
              `This is $\\angle ${B}$, which matches $\\angle ${E}$; $\\angle ${ask}$ is the third angle.`,
              `这是 $\\angle ${B}$，它对应 $\\angle ${E}$；$\\angle ${ask}$ 是第三个角。`,
            ],
            [
              c,
              `This is $\\angle ${F}$, which matches $\\angle ${C}$; $\\angle ${ask}$ is the third angle.`,
              `这是 $\\angle ${F}$，它对应 $\\angle ${C}$；$\\angle ${ask}$ 是第三个角。`,
            ],
            [
              180 - b,
              `This subtracts only $${b}^\\circ$; subtract $${c}^\\circ$ as well.`,
              `这里只减去了 $${b}^\\circ$；还要减去 $${c}^\\circ$。`,
            ],
            [
              180 - c,
              `This subtracts only $${c}^\\circ$; subtract $${b}^\\circ$ as well.`,
              `这里只减去了 $${c}^\\circ$；还要减去 $${b}^\\circ$。`,
            ],
            [
              90 - b,
              "This uses $90^\\circ$ as if the triangle were right; the three angles add up to $180^\\circ$.",
              "这里把它当成了直角三角形用 $90^\\circ$；三个角的和是 $180^\\circ$。",
            ],
          ],
          { unit: "°" },
        );
      },
      congruentPairFigure,
    ),
  ],
  [
    [
      "Two triangular tiles are cut from the same pattern, so one fits exactly on the other. Writing $\\triangle ABC \\cong \\triangle DEF$ records which corner lands on which: $A$ on $D$, $B$ on $E$ and $C$ on $F$.",
      "两块三角形瓷砖用同一个模板切出，一块能和另一块完全重合。写成 $\\triangle ABC \\cong \\triangle DEF$，就记下了哪个角落在哪个角上：$A$ 落在 $D$，$B$ 落在 $E$，$C$ 落在 $F$。",
    ],
    [
      "If $AB = 7$, then $DE = 7$, because $AB$ and $DE$ use the first two letters of each name.",
      "如果 $AB = 7$，那么 $DE = 7$，因为 $AB$ 和 $DE$ 都用了各自名称的前两个字母。",
    ],
    [
      "match sides and angles through a congruence statement, solve for unknown lengths and angles, and find a perimeter.",
      "根据全等式找出对应边与对应角，求未知的长度和角度，并求周长。",
    ],
  ],
);

/** criteriaFigure marks the three equal parts each congruence criterion uses on one triangle: SSS, SAS, ASA and AAS. */
const criteriaFigure: Figure = (() => {
  const marks: Mark[] = [];
  const parts: readonly (readonly ["side" | "angle", number])[][] = [
    [
      ["side", 0],
      ["side", 1],
      ["side", 2],
    ],
    [
      ["side", 0],
      ["angle", 1],
      ["side", 1],
    ],
    [
      ["angle", 0],
      ["side", 0],
      ["angle", 1],
    ],
    [
      ["angle", 0],
      ["angle", 1],
      ["side", 1],
    ],
  ];
  ["SSS", "SAS", "ASA", "AAS"].forEach((name, i) => {
    const o = i * 5.5;
    const v: Point[] = [
      [o, 0],
      [o + 4, 0],
      [o + 1.2, 2.8],
    ];
    marks.push({ kind: "polygon", points: v }, { kind: "label", at: [o + 2, -0.4], text: name, dir: "s" });
    let ticks = 0;
    for (const [kind, j] of parts[i]!) {
      const [p, q, r] = [v[j]!, v[(j + 1) % 3]!, v[(j + 2) % 3]!];
      if (kind === "side") marks.push({ kind: "ticks", a: p, b: q, count: ++ticks });
      else marks.push({ kind: "arc", vertex: p, from: q, to: r });
    }
  });
  return {
    svg: sketch(marks),
    alt: t(
      "Four triangles marking the equal parts each criterion uses: SSS, all three sides; SAS, two sides and the angle between them; ASA, two angles and the side between them; AAS, two angles and a side not between them.",
      "四个三角形，标出每种判定所用的相等部分：SSS，三条边；SAS，两边及其夹角；ASA，两角及其夹边；AAS，两角及其中一角的对边。",
    ),
  };
})();

/** similarPairFigure draws △ABC ∼ △DEF, the second 1.5 times the first, with equal angles marked. */
const similarPairFigure: Figure = (() => {
  const base: Point[] = [
    [0, 0],
    [4, 0],
    [1, 2.6],
  ];
  const big: Point[] = base.map(([x, y]) => [6 + 1.5 * x, 1.5 * y]);
  const tri = (v: Point[], names: string): Mark[] => [
    { kind: "polygon", points: v },
    { kind: "arc", vertex: v[0]!, from: v[1]!, to: v[2]! },
    { kind: "arc", vertex: v[1]!, from: v[2]!, to: v[0]!, accent: true },
    { kind: "label", at: v[0]!, text: names[0]!, dir: "s" },
    { kind: "label", at: v[1]!, text: names[1]!, dir: "s" },
    { kind: "label", at: v[2]!, text: names[2]!, dir: "n" },
  ];
  return {
    svg: sketch([...tri(base, "ABC"), ...tri(big, "DEF")]),
    alt: t(
      "Triangle ABC and the larger similar triangle DEF, 1.5 times its size, in the same position; angles A and D are equal, and so are angles B and E.",
      "三角形 ABC 与放大 1.5 倍、摆放方式相同的相似三角形 DEF；角 A 与角 D 相等，角 B 与角 E 也相等。",
    ),
  };
})();

/** parallelCutFigure draws △ABC with D on AB and E on AC, DE parallel to BC. */
const parallelCutFigure: Figure = {
  svg: sketch([
    {
      kind: "polygon",
      points: [
        [0, 0],
        [6, 0],
        [2, 4.5],
      ],
    },
    { kind: "segment", a: [0.8, 1.8], b: [4.4, 1.8] },
    { kind: "label", at: [2, 4.5], text: "A", dir: "n" },
    { kind: "label", at: [0, 0], text: "B", dir: "s" },
    { kind: "label", at: [6, 0], text: "C", dir: "s" },
    { kind: "label", at: [0.8, 1.8], text: "D", dir: "w" },
    { kind: "label", at: [4.4, 1.8], text: "E", dir: "e" },
    { kind: "arrows", a: [0.8, 1.8], b: [4.4, 1.8], count: 1 },
    { kind: "arrows", a: [0, 0], b: [6, 0], count: 1 },
  ]),
  alt: t(
    "Triangle ABC with D on AB and E on AC; DE is parallel to BC, cutting off the smaller triangle ADE.",
    "三角形 ABC，D 在 AB 上，E 在 AC 上；DE 平行于 BC，截出较小的三角形 ADE。",
  ),
};

/** reasoningAboutCongruentTriangles decides which criterion shows two triangles congruent and what follows. */
export const reasoningAboutCongruentTriangles = topic(
  "reasoning-about-congruent-triangles",
  t("Reasoning About Congruent Triangles", "全等三角形的推理"),
  t(
    "Decide which congruence criterion applies to given information about two triangles, and which statements must then be true.",
    "根据两个三角形的已知条件判断适用哪条全等判定，以及由此必然成立的结论。",
  ),
  ["solving-problems-describing-congruent-triangles", "combining-congruence-criteria-for-triangles"],
  ["HSG.SRT.B.5"],
  [
    kp(
      "choosing-a-criterion",
      t("Choosing a criterion", "选择判定方法"),
      t(
        "Two triangles are congruent by SSS, SAS, ASA or AAS: three pairs of equal sides, two sides and the angle between them, two angles and the side between them, or two angles and a side not between them. Two sides and an angle that is not between them, or three angles alone, are not enough.\n\n> **Watch out.** Counting sides and angles is not enough; check where the angle sits. An angle between the two sides gives SAS, but an angle outside them gives nothing.",
        "两个三角形可由 SSS、SAS、ASA 或 AAS 判定全等：三组对应边相等；两边及其夹角相等；两角及其夹边相等；两角及其中一角的对边相等。两边及其中一边的对角相等，或者只有三个角相等，都不足以判定全等。\n\n> **注意。** 只数边和角的个数是不够的，还要看角的位置。角夹在两边之间是 SAS，角不在两边之间则什么也不能判定。",
      ),
      (rng) => {
        const [A, B, C, D, E, F] = rng.pick(triangleNames);
        const facts = {
          SSS: [`${A}${B} = ${D}${E}`, `${B}${C} = ${E}${F}`, `${A}${C} = ${D}${F}`],
          SAS: [`${A}${B} = ${D}${E}`, `\\angle ${B} = \\angle ${E}`, `${B}${C} = ${E}${F}`],
          ASA: [`\\angle ${A} = \\angle ${D}`, `${A}${B} = ${D}${E}`, `\\angle ${B} = \\angle ${E}`],
          AAS: [`\\angle ${A} = \\angle ${D}`, `\\angle ${B} = \\angle ${E}`, `${B}${C} = ${E}${F}`],
          none: rng.pick([
            [`${A}${B} = ${D}${E}`, `${B}${C} = ${E}${F}`, `\\angle ${A} = \\angle ${D}`],
            [`\\angle ${A} = \\angle ${D}`, `\\angle ${B} = \\angle ${E}`, `\\angle ${C} = \\angle ${F}`],
          ]),
        };
        const which = rng.pick(["SSS", "SAS", "ASA", "AAS", "none"] as const);
        const shown = rng.shuffle(facts[which]);
        const label = (k: keyof typeof facts) =>
          k === "none" ? t("They cannot be shown congruent from this information", "由这些条件不能判定全等") : t(k, k);
        const others = (["SSS", "SAS", "ASA", "AAS", "none"] as const).filter((k) => k !== which);
        const angles = facts.none[0]!.includes("angle");
        const kind = which === "none" ? (angles ? "AAA" : "SSA") : which;
        const needs = {
          SSS: ["three pairs of equal sides", "三组对应边相等"],
          SAS: ["two pairs of sides and the angles between them", "两组对应边及其夹角相等"],
          ASA: ["two pairs of angles and the sides between them", "两组对应角及其夹边相等"],
          AAS: ["two pairs of angles and a pair of sides not between them", "两组对应角及一组非夹边相等"],
          SSA: ["two pairs of sides and angles not between them", "两组对应边及一组非夹角相等"],
          AAA: ["three pairs of angles and no sides", "三组对应角相等而没有边"],
        } as const;
        const count = { SSS: [3, 0], SAS: [2, 1], ASA: [1, 2], AAS: [1, 2], SSA: [2, 1], AAA: [0, 3] }[kind];
        const places: Record<typeof kind, Pair> = {
          SSS: [
            `$${A}${B}$, $${B}${C}$ and $${A}${C}$ are all three sides, so this is SSS.`,
            `$${A}${B}$、$${B}${C}$、$${A}${C}$ 是全部三条边，所以是 SSS。`,
          ],
          SAS: [
            `$\\angle ${B}$ lies between $${A}${B}$ and $${B}${C}$, so this is SAS.`,
            `$\\angle ${B}$ 夹在 $${A}${B}$ 与 $${B}${C}$ 之间，所以是 SAS。`,
          ],
          ASA: [
            `$${A}${B}$ joins the vertices of $\\angle ${A}$ and $\\angle ${B}$, so the side lies between the angles: ASA.`,
            `$${A}${B}$ 连接 $\\angle ${A}$ 与 $\\angle ${B}$ 的顶点，边夹在两角之间：ASA。`,
          ],
          AAS: [
            `$${B}${C}$ does not join $${A}$ and $${B}$, so the side is not between the angles: AAS.`,
            `$${B}${C}$ 不连接 $${A}$ 与 $${B}$，边不在两角之间：AAS。`,
          ],
          SSA: [
            `$\\angle ${A}$ is not between $${A}${B}$ and $${B}${C}$, whose shared vertex is $${B}$, so this is not SAS.`,
            `$${A}${B}$ 与 $${B}${C}$ 的公共顶点是 $${B}$，$\\angle ${A}$ 不夹在它们之间，所以不是 SAS。`,
          ],
          AAA: ["Only angles are given, with no side at all.", "只给了角，一条边也没有。"],
        };
        const checks: Record<typeof kind, Pair> = {
          SSS: ["No angle is needed: three sides fix a triangle completely.", "不需要角：三条边就完全确定了三角形。"],
          SAS: [
            "Had the angle not been between the two sides, the triangles could have differed.",
            "如果这个角不夹在两边之间，两个三角形就可能不同。",
          ],
          ASA: [
            "Had the side been opposite one of the angles, the criterion would be AAS instead.",
            "如果这条边是其中一个角的对边，判定就变成 AAS。",
          ],
          AAS: [
            `Had the side been $${A}${B}$, between the angles, the criterion would be ASA instead.`,
            `如果这条边是夹在两角之间的 $${A}${B}$，判定就变成 ASA。`,
          ],
          SSA: [
            "Two sides and an angle not between them can form two different triangles, so they do not prove congruence.",
            "两边及其中一边的对角可以组成两个不同的三角形，所以不能证明全等。",
          ],
          AAA: [
            "Equal angles fix the shape but not the size: a triangle and a larger copy have the same angles.",
            "相等的角只确定形状，不确定大小：一个三角形和它放大后的图形角都相同。",
          ],
        };
        const why = (k: (typeof others)[number]): Reason =>
          k === "none"
            ? [
                label(k).en,
                `These facts are ${needs[kind][0]}, which is the ${kind} criterion, so the triangles are congruent.`,
                `这些条件是${needs[kind][1]}，正是 ${kind} 判定，所以两个三角形全等。`,
              ]
            : [
                label(k).en,
                `${k} needs ${needs[k][0]}, but these facts are ${needs[kind][0]}.`,
                `${k} 需要${needs[k][1]}，而这些条件是${needs[kind][1]}。`,
              ];
        return reasoned(
          pickChoice(
            rng,
            t(
              `In $\\triangle ${A}${B}${C}$ and $\\triangle ${D}${E}${F}$, $${shown.join("$, $")}$. Which criterion shows that the triangles are congruent?`,
              `在 $\\triangle ${A}${B}${C}$ 与 $\\triangle ${D}${E}${F}$ 中，$${shown.join("$，$")}$。用哪条判定可以说明这两个三角形全等？`,
            ),
            label(which),
            rng.shuffle(others).map(label),
            walkThrough(
              [
                [
                  ["Count the equal parts", "数相等的部分"],
                  [
                    `The facts give $${count[0]}$ pair${count[0] === 1 ? "" : "s"} of sides and $${count[1]}$ pair${count[1] === 1 ? "" : "s"} of angles.`,
                    `这些条件给出 $${count[0]}$ 组边和 $${count[1]}$ 组角。`,
                  ],
                ],
                [["See where they sit", "看它们的位置"], places[kind]],
              ],
              checks[kind],
            ),
          ),
          others.map(why),
        );
      },
      criteriaFigure,
    ),
    kp(
      "what-congruence-implies",
      t("What congruence implies", "全等的推论"),
      t(
        "Once two triangles are known to be congruent, every pair of corresponding parts is equal, not only the parts used to prove it. Read the correspondence from the order of the letters; a statement that pairs a side with a non-corresponding side need not be true.\n\n> **Watch out.** Read each part by the positions of its letters in the two names. A side whose letters sit in different positions is not the matching side, even if the triangles look alike.",
        "一旦知道两个三角形全等，所有对应部分都相等，而不只是用来证明全等的那些部分。根据字母顺序读出对应关系；把一条边与不对应的边配对的说法不一定成立。\n\n> **注意。** 要根据字母在两个名称中的位置来读每个部分。字母位置不同的边不是对应边，即使两个三角形看起来很像。",
      ),
      (rng) => {
        const names = rng.pick(triangleNames);
        const first = rng.shuffle(names.slice(0, 3));
        const second = rng.shuffle(names.slice(3, 6));
        const side = (i: number, j: number, v: readonly string[]) => [v[i]!, v[j]!].sort().join("");
        const parts: [string, string][] = [
          [side(0, 1, first), side(0, 1, second)],
          [side(1, 2, first), side(1, 2, second)],
          [side(0, 2, first), side(0, 2, second)],
          ...[0, 1, 2].map((i): [string, string] => [`\\angle ${first[i]}`, `\\angle ${second[i]}`]),
        ];
        const bad: [string, string][] = [
          [side(0, 1, first), side(1, 2, second)],
          [side(1, 2, first), side(0, 2, second)],
          [side(0, 2, first), side(0, 1, second)],
          ...[0, 1, 2].map((i): [string, string] => [`\\angle ${first[i]}`, `\\angle ${second[(i + 1) % 3]}`]),
        ];
        const good = rng.pick(parts);
        const opt = ([x, y]: [string, string]) => t(`$${x} = ${y}$`, `$${x} = ${y}$`);
        const pairing = [0, 1, 2].map((i) => `$${first[i]}$ with $${second[i]}$`);
        const pairingZh = [0, 1, 2].map((i) => `$${first[i]}$ 与 $${second[i]}$`);
        const why = (i: number): Reason => [
          opt(bad[i]!).en,
          `The letters pair $${parts[i]![0]}$ with $${parts[i]![1]}$, not with $${bad[i]![1]}$.`,
          `字母顺序把 $${parts[i]![0]}$ 与 $${parts[i]![1]}$ 对应，而不是与 $${bad[i]![1]}$ 对应。`,
        ];
        return reasoned(
          pickChoice(
            rng,
            t(
              `$\\triangle ${first.join("")} \\cong \\triangle ${second.join("")}$. Which statement must be true?`,
              `$\\triangle ${first.join("")} \\cong \\triangle ${second.join("")}$。下列哪个说法一定成立？`,
            ),
            opt(good),
            rng.sample(bad, 3).map(opt),
            walkThrough(
              [
                [
                  ["Read the correspondence", "读出对应关系"],
                  [
                    `The order of the letters pairs ${pairing[0]}, ${pairing[1]} and ${pairing[2]}.`,
                    `字母顺序把 ${pairingZh[0]}、${pairingZh[1]}、${pairingZh[2]} 对应起来。`,
                  ],
                ],
                [
                  ["Match the part", "找出对应部分"],
                  [
                    `So $${good[0]}$ corresponds to $${good[1]}$, and corresponding parts of congruent triangles are equal.`,
                    `所以 $${good[0]}$ 与 $${good[1]}$ 对应，而全等三角形的对应部分相等。`,
                  ],
                ],
              ],
              [
                `Each letter of $${good[0]}$ sits in the same position in $\\triangle ${first.join("")}$ as its partner in $${good[1]}$ does in $\\triangle ${second.join("")}$.`,
                `$${good[0]}$ 的每个字母在 $\\triangle ${first.join("")}$ 中的位置，与 $${good[1]}$ 中对应字母在 $\\triangle ${second.join("")}$ 中的位置相同。`,
              ],
            ),
          ),
          [0, 1, 2, 3, 4, 5].map(why),
        );
      },
      congruentPairFigure,
    ),
  ],
  [
    [
      "A carpenter checks that two triangular braces have sides $3$, $4$ and $5$ feet. Without measuring any angle, she knows the braces are identical, because three sides fix a triangle.",
      "一位木匠核对两块三角形支架，三边都是 $3$、$4$、$5$ 英尺。她不用量任何角，就知道两块支架完全相同，因为三条边确定了一个三角形。",
    ],
    [
      "Three pairs of equal sides is the SSS criterion, so every matching angle is equal too.",
      "三组对应边相等是 SSS 判定，所以每组对应角也相等。",
    ],
    [
      "choose the criterion that proves two triangles congruent, see what congruence then implies, and spot information that is not enough.",
      "选出能证明两个三角形全等的判定方法，看全等能推出什么，并识别不足以判定全等的条件。",
    ],
  ],
);

// ---------------------------------------------------------------------------
// Similarity

/** workingWithDescriptionsOfSimilarShapes finds lengths, perimeters and areas of similar figures described in words. */
export const workingWithDescriptionsOfSimilarShapes = topic(
  "working-with-descriptions-of-similar-shapes",
  t("Working With Descriptions of Similar Shapes", "处理对相似图形的描述"),
  t(
    "Use the scale factor between similar figures described in words to find lengths, perimeters and areas.",
    "利用文字描述的相似图形之间的相似比，求长度、周长和面积。",
  ),
  ["areas-of-similar-polygons"],
  ["HSG.SRT.A.2", "7.G.A.1"],
  [
    kp(
      "lengths-of-similar-shapes",
      t("Lengths of similar shapes", "相似图形的长度"),
      t(
        "In similar figures every length is multiplied by the same scale factor $k$. Find $k$ by dividing a length of the new figure by the matching length of the original, then multiply any other length, and the perimeter too, by $k$.\n\n> **Watch out.** Similar figures scale by multiplying, not by adding the same amount to every side. Lengths and perimeters use $k$ itself; only areas use $k^2$.",
        "在相似图形中，每个长度都乘以同一个相似比 $k$。用新图形的一个长度除以原图形中对应的长度求出 $k$，再把其他任何长度（包括周长）乘以 $k$。\n\n> **注意。** 相似图形是按倍数缩放的，不是每条边加上同样的长度。长度和周长用 $k$ 本身；只有面积才用 $k^2$。",
      ),
      (rng) => {
        const w = rng.int(2, 12);
        const l = w + rng.int(1, 10);
        const k = rng.pick([Q.of(2), Q.of(3), Q.of(3, 2), Q.of(5, 2), Q.of(4), Q.of(1, 2)]);
        const W = Q.of(w).mul(k);
        if (!W.isInteger()) return workingWithDescriptionsOfSimilarShapes.knowledgePoints[0]!.generate(rng);
        const ask = rng.pick(["length", "perimeter"] as const);
        const L = Q.of(l).mul(k);
        const value = ask === "length" ? L : L.add(W).mul(Q.of(2));
        const [kl, Wl, Ll] = [k.toLatex(), W.toLatex(), L.toLatex()];
        return worked(
          [
            `Rectangle $R$ is $${w}$ cm wide and $${l}$ cm long. Rectangle $S$ is similar to $R$, and its shorter side is $${Wl}$ cm. What is the ${ask === "length" ? "length of the longer side" : "perimeter"} of $S$, in centimeters?`,
            `长方形 $R$ 宽 $${w}$ cm、长 $${l}$ cm。长方形 $S$ 与 $R$ 相似，它的短边长 $${Wl}$ cm。$S$ 的${ask === "length" ? "长边" : "周长"}是多少厘米？`,
          ],
          value,
          [
            [
              ["Find the scale factor", "求相似比"],
              [`Divide the shorter side of $S$ by the shorter side of $R$:`, `用 $S$ 的短边除以 $R$ 的短边：`],
              [`k = \\frac{${Wl}}{${w}} = ${kl}`],
            ],
            [
              ["Scale the longer side", "换算长边"],
              [`Every length of $S$ is $${kl}$ times the matching length of $R$:`, `$S$ 的每个长度都是 $R$ 对应长度的 $${kl}$ 倍：`],
              [`${l} \\times ${kl} = ${Ll}`],
            ],
            ...(ask === "length"
              ? []
              : [
                  [
                    ["Add the sides", "求周长"],
                    ["The perimeter is twice the sum of the two sides:", "周长是两边之和的两倍："],
                    [`2(${Wl} + ${Ll}) = ${value.toLatex()}`],
                  ] satisfies Walk,
                ]),
          ],
          ask === "length"
            ? [
                `The sides of $S$ are in the same ratio as those of $R$: $\\frac{${Ll}}{${Wl}} = \\frac{${l}}{${w}}$.`,
                `$S$ 的两边之比与 $R$ 相同：$\\frac{${Ll}}{${Wl}} = \\frac{${l}}{${w}}$。`,
              ]
            : [
                `The perimeter of $R$ is $2(${w} + ${l}) = ${2 * (w + l)}$, and $${2 * (w + l)} \\times ${kl} = ${value.toLatex()}$, the same.`,
                `$R$ 的周长是 $2(${w} + ${l}) = ${2 * (w + l)}$，而 $${2 * (w + l)} \\times ${kl} = ${value.toLatex()}$，结果相同。`,
              ],
          ask === "length"
            ? [
                [
                  Q.of(l).add(W).sub(Q.of(w)),
                  `This adds the same amount, $${W.sub(Q.of(w)).toLatex()}$, to the longer side; similar figures multiply every length by $${kl}$.`,
                  `这里给长边加了同样的量 $${W.sub(Q.of(w)).toLatex()}$；相似图形是把每个长度乘以 $${kl}$。`,
                ],
                [
                  Q.of(l).mul(k).mul(k),
                  `This multiplies by $${kl}$ twice, as for an area; a length is multiplied by $${kl}$ once.`,
                  `这里乘了两次 $${kl}$，那是面积的算法；长度只乘一次 $${kl}$。`,
                ],
                [Q.of(l), "This is the longer side of $R$; scale it to $S$.", "这是 $R$ 的长边；还要换算到 $S$。"],
              ]
            : [
                [Q.of(2 * (w + l)), "This is the perimeter of $R$; scale it to $S$.", "这是 $R$ 的周长；还要换算到 $S$。"],
                [
                  L.add(W),
                  `This adds one long side and one short side; the perimeter has two of each.`,
                  `这里只加了一条长边和一条短边；周长包括各两条。`,
                ],
                [
                  Q.of(2 * (w + l))
                    .mul(k)
                    .mul(k),
                  `This multiplies the perimeter by $${kl}^2$; a perimeter is a length, so multiply by $${kl}$.`,
                  `这里把周长乘以 $${kl}^2$；周长是长度，只乘以 $${kl}$。`,
                ],
              ],
        );
      },
    ),
    kp(
      "areas-of-similar-shapes",
      t("Areas of similar shapes", "相似图形的面积"),
      t(
        "When lengths are multiplied by $k$, areas are multiplied by $k^2$, because area involves two lengths multiplied together. So doubling every side of a figure multiplies its area by $4$; conversely, an area ratio of $9$ means a length ratio of $3$.\n\n> **Watch out.** An area ratio is not a length ratio. To go from lengths to areas, square $k$; to go from areas back to lengths, take the square root.",
        "当长度乘以 $k$ 时，面积乘以 $k^2$，因为面积是两个长度相乘。所以把图形的每条边都扩大到 $2$ 倍，面积就扩大到 $4$ 倍；反过来，面积比为 $9$ 意味着长度比为 $3$。\n\n> **注意。** 面积比不是长度比。由长度求面积要把 $k$ 平方；由面积求长度要开平方。",
      ),
      (rng) => {
        const k = rng.int(2, 5);
        const a = rng.int(3, 20);
        const fromArea = rng.bool();
        const side = rng.int(2, 9);
        return fromArea
          ? worked(
              [
                `Two triangles are similar. The larger has $${k * k}$ times the area of the smaller. If a side of the smaller triangle is $${side}$ inches long, how long is the matching side of the larger triangle, in inches?`,
                `两个三角形相似，大三角形的面积是小三角形的 $${k * k}$ 倍。若小三角形的一条边长 $${side}$ 英寸，大三角形中对应边长多少英寸？`,
              ],
              side * k,
              [
                [
                  ["Turn the area ratio into a length ratio", "把面积比化为长度比"],
                  ["The area ratio is the square of the length ratio, so take its square root:", "面积比是长度比的平方，所以开平方："],
                  [`k = \\sqrt{${k * k}} = ${k}`],
                ],
                [
                  ["Scale the side", "换算边长"],
                  [`Multiply the side of the smaller triangle by $${k}$:`, `把小三角形的边长乘以 $${k}$：`],
                  [`${side} \\times ${k} = ${side * k}`],
                ],
              ],
              [
                `The length ratio is $\\frac{${side * k}}{${side}} = ${k}$, and $${k}^2 = ${k * k}$ is the area ratio given.`,
                `长度比为 $\\frac{${side * k}}{${side}} = ${k}$，而 $${k}^2 = ${k * k}$ 正是已知的面积比。`,
              ],
              [
                [
                  side * k * k,
                  `This multiplies the side by the area ratio $${k * k}$; a length is multiplied by its square root, $${k}$.`,
                  `这里把边长乘以面积比 $${k * k}$；长度应乘以它的平方根 $${k}$。`,
                ],
                [
                  side + k,
                  `This adds $${k}$ to the side; similar figures multiply lengths.`,
                  `这里给边长加了 $${k}$；相似图形是把长度相乘。`,
                ],
                [
                  side * 2 * k,
                  `This multiplies by $2 \\times ${k}$; the length ratio is $\\sqrt{${k * k}} = ${k}$, not twice it.`,
                  `这里乘以 $2 \\times ${k}$；长度比是 $\\sqrt{${k * k}} = ${k}$，不是它的两倍。`,
                ],
              ],
            )
          : worked(
              [
                `Two hexagons are similar, and each side of the larger is $${k}$ times as long as the matching side of the smaller. If the smaller hexagon has an area of $${a}$ square inches, what is the area of the larger, in square inches?`,
                `两个六边形相似，大六边形的每条边是小六边形对应边的 $${k}$ 倍。若小六边形的面积为 $${a}$ 平方英寸，大六边形的面积是多少平方英寸？`,
              ],
              a * k * k,
              [
                [
                  ["Square the length ratio", "把长度比平方"],
                  [
                    "Area involves two lengths, so the area ratio is the square of the length ratio:",
                    "面积涉及两个长度相乘，所以面积比是长度比的平方：",
                  ],
                  [`${k}^2 = ${k * k}`],
                ],
                [
                  ["Scale the area", "换算面积"],
                  [`Multiply the area of the smaller hexagon by $${k * k}$:`, `把小六边形的面积乘以 $${k * k}$：`],
                  [`${a} \\times ${k * k} = ${a * k * k}`],
                ],
              ],
              [
                `Dividing back, $${a * k * k} \\div ${a} = ${k * k} = ${k}^2$, the square of the length ratio.`,
                `反过来相除，$${a * k * k} \\div ${a} = ${k * k} = ${k}^2$，正是长度比的平方。`,
              ],
              [
                [
                  a * k,
                  `This multiplies the area by $${k}$, the length ratio; areas use its square, $${k * k}$.`,
                  `这里把面积乘以长度比 $${k}$；面积要用它的平方 $${k * k}$。`,
                ],
                [
                  a * 2 * k,
                  `This multiplies by $2 \\times ${k}$; squaring $${k}$ means $${k} \\times ${k}$, not $2 \\times ${k}$.`,
                  `这里乘以 $2 \\times ${k}$；把 $${k}$ 平方是 $${k} \\times ${k}$，不是 $2 \\times ${k}$。`,
                ],
                [
                  a + k * k,
                  `This adds $${k * k}$ to the area; the area is multiplied by $${k * k}$.`,
                  `这里给面积加了 $${k * k}$；面积应乘以 $${k * k}$。`,
                ],
              ],
            );
      },
    ),
  ],
  [
    [
      "An architect builds a model of a house at one twentieth of its real size. The model's walls are easy to measure, but she needs the real floor area to order tiles.",
      "一位建筑师按实物的二十分之一做了一个房屋模型。模型的墙很容易量，但她需要真实的地板面积来订购瓷砖。",
    ],
    [
      "Check: if the model's floor is twice as wide as it is long, is the real floor too? And is the real floor twenty times the model's area?",
      "检验：如果模型的地板宽是长的两倍，真实的地板也是这样吗？真实地板的面积是模型的二十倍吗？",
    ],
    [
      "In this lesson we find the scale factor between similar figures described in words, multiply lengths and perimeters by it, and multiply areas by its square.",
      "本课我们求出文字描述的相似图形之间的相似比，把长度和周长乘以它，把面积乘以它的平方。",
    ],
  ],
);

/** solvingAngleProblemsFromDescriptionsOfSimilarTriangles finds angles of similar triangles described in words. */
export const solvingAngleProblemsFromDescriptionsOfSimilarTriangles = topic(
  "solving-angle-problems-from-descriptions-of-similar-triangles",
  t("Solving Angle Problems From Descriptions of Similar Triangles", "由相似三角形的描述解角度问题"),
  t(
    "Match the angles of similar triangles from a similarity statement and use the angle sum of a triangle to find unknown angles.",
    "根据相似式找出相似三角形的对应角，再利用三角形内角和求未知角。",
  ),
  ["the-aa-similarity-criterion"],
  ["HSG.SRT.A.2"],
  [
    kp(
      "matching-angles",
      t("Matching angles of similar triangles", "相似三角形的对应角"),
      t(
        "Similar triangles have equal corresponding angles, even though their sides differ in size. In $\\triangle ABC \\sim \\triangle DEF$ the letters pair up in order, so $\\angle A = \\angle D$, $\\angle B = \\angle E$ and $\\angle C = \\angle F$. Combine this with the $180^\\circ$ angle sum to find any missing angle.\n\n> **Watch out.** Pair the angles by their places in the similarity statement, not by which letters look alike, and remember that the angles stay the same size even when the sides grow.",
        "相似三角形的对应角相等，尽管它们的边长不同。在 $\\triangle ABC \\sim \\triangle DEF$ 中字母按顺序对应，所以 $\\angle A = \\angle D$，$\\angle B = \\angle E$，$\\angle C = \\angle F$。再结合内角和 $180^\\circ$，就能求出任何缺失的角。\n\n> **注意。** 要按相似式中字母的位置来配对角，而不是看字母像不像；还要记住，即使边变长了，角的大小也不变。",
      ),
      (rng) => {
        const [A, B, C, D, E, F] = rng.pick(triangleNames);
        const a = rng.int(20, 100);
        const b = rng.int(20, 160 - a);
        const c = 180 - a - b;
        return worked(
          [
            `$\\triangle ${A}${B}${C} \\sim \\triangle ${D}${E}${F}$, $\\angle ${A} = ${a}^\\circ$ and $\\angle ${E} = ${b}^\\circ$. What is the measure of $\\angle ${F}$?`,
            `$\\triangle ${A}${B}${C} \\sim \\triangle ${D}${E}${F}$，$\\angle ${A} = ${a}^\\circ$，$\\angle ${E} = ${b}^\\circ$。$\\angle ${F}$ 的度数是多少？`,
          ],
          c,
          [
            [
              ["Match the angles", "找对应角"],
              [
                `$${A}$ is first in $\\triangle ${A}${B}${C}$ and $${D}$ is first in $\\triangle ${D}${E}${F}$, so they correspond:`,
                `$${A}$ 在 $\\triangle ${A}${B}${C}$ 中排第一，$${D}$ 在 $\\triangle ${D}${E}${F}$ 中排第一，所以它们是对应角：`,
              ],
              [`\\angle ${D} = \\angle ${A} = ${a}^\\circ`],
            ],
            [
              ["Use the angle sum", "利用内角和"],
              [
                `The angles of $\\triangle ${D}${E}${F}$ add up to $180^\\circ$:`,
                `$\\triangle ${D}${E}${F}$ 的三个角之和为 $180^\\circ$：`,
              ],
              [`\\angle ${F} = 180^\\circ - ${a}^\\circ - ${b}^\\circ = ${c}^\\circ`],
            ],
          ],
          [`$${a}^\\circ + ${b}^\\circ + ${c}^\\circ = 180^\\circ$.`, `$${a}^\\circ + ${b}^\\circ + ${c}^\\circ = 180^\\circ$。`],
          [
            [
              a,
              `This is $\\angle ${D}$, which matches $\\angle ${A}$; $\\angle ${F}$ is the third angle.`,
              `这是与 $\\angle ${A}$ 对应的 $\\angle ${D}$；$\\angle ${F}$ 是第三个角。`,
            ],
            [
              b,
              `This is $\\angle ${E}$, which is given; $\\angle ${F}$ is the third angle.`,
              `这是已知的 $\\angle ${E}$；$\\angle ${F}$ 是第三个角。`,
            ],
            [
              180 - a,
              `This subtracts only $\\angle ${D}$ from $180^\\circ$; subtract $\\angle ${E}$ as well.`,
              `这里只从 $180^\\circ$ 中减去了 $\\angle ${D}$；还要减去 $\\angle ${E}$。`,
            ],
            [
              180 - b,
              `This subtracts only $\\angle ${E}$ from $180^\\circ$; subtract $\\angle ${D} = \\angle ${A}$ as well.`,
              `这里只从 $180^\\circ$ 中减去了 $\\angle ${E}$；还要减去 $\\angle ${D} = \\angle ${A}$。`,
            ],
          ],
          { unit: "°" },
        );
      },
      similarPairFigure,
    ),
    kp(
      "angles-given-by-expressions",
      t("Angles given by expressions", "用表达式表示的角"),
      t(
        "When an angle is written as an expression such as $(3x + 10)^\\circ$, find its matching angle in the similar triangle and set the two equal. Solving gives $x$, and substituting back gives the angle; check that it is between $0^\\circ$ and $180^\\circ$.\n\n> **Watch out.** Corresponding angles of similar triangles are equal, not supplementary, so set the expression equal to the matching angle, not to $180^\\circ$ minus it. And answer what is asked: $x$ is not the angle.",
        "当角用 $(3x + 10)^\\circ$ 这样的表达式表示时，找出它在相似三角形中的对应角，令两者相等。解方程求出 $x$，再代回求出角的度数，并检查它在 $0^\\circ$ 到 $180^\\circ$ 之间。\n\n> **注意。** 相似三角形的对应角相等，而不是互补，所以要令表达式等于对应角，而不是等于 $180^\\circ$ 减去它。还要回答题目所问的量：$x$ 不是角的度数。",
      ),
      (rng) => {
        const [A, B, C, D, E, F] = rng.pick(triangleNames);
        const x = rng.int(5, 25);
        const p = rng.int(2, 5);
        const angle = rng.int(30, 120);
        const r = angle - p * x;
        const which = rng.pick([
          [B, E],
          [C, F],
          [A, D],
        ] as const);
        const ask = rng.bool();
        const [U, V] = which;
        return worked(
          [
            `$\\triangle ${A}${B}${C} \\sim \\triangle ${D}${E}${F}$, with $\\angle ${U} = (${linear(p, r)})^\\circ$ and $\\angle ${V} = ${angle}^\\circ$. What is ${ask ? "the value of $x$" : `the measure of $\\angle ${U}$ plus $x$`}?`,
            `$\\triangle ${A}${B}${C} \\sim \\triangle ${D}${E}${F}$，$\\angle ${U} = (${linear(p, r)})^\\circ$，$\\angle ${V} = ${angle}^\\circ$。${ask ? "$x$ 的值" : `$\\angle ${U}$ 的度数与 $x$ 之和`}是多少？`,
          ],
          ask ? x : angle + x,
          [
            [
              ["Match the angles", "找对应角"],
              [
                `$${U}$ and $${V}$ sit in the same place in the similarity statement, so the angles are equal:`,
                `$${U}$ 和 $${V}$ 在相似式中位置相同，所以这两个角相等：`,
              ],
              [`${linear(p, r)} = ${angle}`],
            ],
            [
              ["Solve for x", "解方程"],
              [`Move the constant to the right, then divide by $${p}$:`, `把常数移到右边，再除以 $${p}$：`],
              [`${p}x = ${angle - r}`, `x = ${x}`],
            ],
            ...(ask
              ? []
              : [
                  [
                    ["Add the angle and x", "求和"],
                    [
                      `$\\angle ${U}$ equals $\\angle ${V} = ${angle}^\\circ$, so the sum is:`,
                      `$\\angle ${U}$ 等于 $\\angle ${V} = ${angle}^\\circ$，所以和为：`,
                    ],
                    [`${angle} + ${x} = ${angle + x}`],
                  ] satisfies Walk,
                ]),
          ],
          [
            `$${p} \\times ${x} ${r < 0 ? "-" : "+"} ${Math.abs(r)} = ${angle}$, which matches $\\angle ${V}$.`,
            `$${p} \\times ${x} ${r < 0 ? "-" : "+"} ${Math.abs(r)} = ${angle}$，与 $\\angle ${V}$ 相等。`,
          ],
          ask
            ? [
                [
                  Q.of(angle + r, p),
                  `This adds $${r}$ to $${angle}$ instead of subtracting it; undo the constant by doing the opposite.`,
                  `这里把 $${r}$ 加到了 $${angle}$ 上，而不是减去它；消去常数要做相反的运算。`,
                ],
                [
                  Q.of(180 - angle - r, p),
                  `This sets the expression equal to $180^\\circ - ${angle}^\\circ$; corresponding angles are equal, not supplementary.`,
                  `这里令表达式等于 $180^\\circ - ${angle}^\\circ$；对应角相等，而不是互补。`,
                ],
                [
                  angle,
                  `This is the angle itself, $${angle}^\\circ$; the question asks for $x$.`,
                  `这是角本身的度数 $${angle}^\\circ$；题目问的是 $x$。`,
                ],
              ]
            : [
                [angle, `This is the angle alone; add $x = ${x}$ to it.`, `这只是角的度数；还要加上 $x = ${x}$。`],
                [x, `This is $x$ alone; add the angle, $${angle}^\\circ$, to it.`, `这只是 $x$；还要加上角的度数 $${angle}^\\circ$。`],
                [
                  180 - angle + x,
                  `This uses $180^\\circ - ${angle}^\\circ$ for the angle; corresponding angles are equal, so $\\angle ${U} = ${angle}^\\circ$.`,
                  `这里把角当成了 $180^\\circ - ${angle}^\\circ$；对应角相等，所以 $\\angle ${U} = ${angle}^\\circ$。`,
                ],
              ],
        );
      },
    ),
  ],
  [
    [
      "A sign maker enlarges a triangular warning sign for a highway. The new sign is three times as wide, but its corners must look exactly like the old ones.",
      "一位招牌师傅为高速公路放大一块三角形警示牌。新牌子宽了三倍，但它的角必须和原来的一模一样。",
    ],
    [
      "Check: if a corner of the small sign measures $50^\\circ$, does the matching corner of the big sign measure $150^\\circ$?",
      "检验：如果小牌子的一个角是 $50^\\circ$，大牌子上对应的角是 $150^\\circ$ 吗？",
    ],
    [
      "In this lesson we match the angles of similar triangles from a similarity statement, use the angle sum to find missing angles, and solve for angles given by expressions.",
      "本课我们根据相似式找出相似三角形的对应角，利用内角和求缺失的角，并求出用表达式表示的角。",
    ],
  ],
);

/** reasoningAboutSimilarTriangles uses proportional sides of similar triangles, including triangles cut by a parallel line. */
export const reasoningAboutSimilarTriangles = topic(
  "reasoning-about-similar-triangles",
  t("Reasoning About Similar Triangles", "相似三角形的推理"),
  t(
    "Find unknown sides of similar triangles, including a triangle cut by a line parallel to one side.",
    "求相似三角形的未知边，包括被平行于一边的直线所截的三角形。",
  ),
  ["the-triangle-proportionality-theorem"],
  ["HSG.SRT.B.5"],
  [
    kp(
      "proportional-sides",
      t("Proportional sides", "对应边成比例"),
      t(
        "In similar triangles the ratios of corresponding sides are all equal to the scale factor. If $\\triangle ABC \\sim \\triangle DEF$, then $\\frac{DE}{AB} = \\frac{EF}{BC} = \\frac{DF}{AC}$, so one known pair of sides gives the scale factor and every other side follows from it.\n\n> **Watch out.** Build the scale factor as new over old for the same pair of sides, and multiply by it; turning the fraction upside down, or adding the difference of a pair, gives a wrong side.",
        "在相似三角形中，对应边的比都等于相似比。若 $\\triangle ABC \\sim \\triangle DEF$，则 $\\frac{DE}{AB} = \\frac{EF}{BC} = \\frac{DF}{AC}$，所以一组已知的对应边给出相似比，其余各边都可以由它求出。\n\n> **注意。** 相似比要用同一组对应边，按“所求三角形比已知三角形”来写，再用它去乘；把分数倒过来，或者加上一组边的差，都会得到错误的边长。",
      ),
      (rng) => {
        const [A, B, C, D, E, F] = rng.pick(triangleNames);
        const [p, q, r] = rng.pick(triples);
        const k = rng.pick([2, 3, 4]);
        const flip = rng.bool();
        const sides = [p, q, r];
        const big = sides.map((s) => s * k);
        const ask = rng.int(0, 2);
        const known = (ask + 1) % 3;
        const names = [`${A}${B}`, `${B}${C}`, `${A}${C}`];
        const names2 = [`${D}${E}`, `${E}${F}`, `${D}${F}`];
        const [small, large, sn, ln] = flip ? [big, sides, names2, names] : [sides, big, names, names2];
        const answer = large[ask]!;
        const [sa, sk, lk] = [small[ask]!, small[known]!, large[known]!];
        const ratio = `\\frac{${lk}}{${sk}}`;
        const scale = Q.of(lk, sk);
        return worked(
          [
            `$\\triangle ${A}${B}${C} \\sim \\triangle ${D}${E}${F}$, with $${sn[0]} = ${small[0]}$, $${sn[1]} = ${small[1]}$, $${sn[2]} = ${small[2]}$ and $${ln[known]} = ${large[known]}$. What is $${ln[ask]}$?`,
            `$\\triangle ${A}${B}${C} \\sim \\triangle ${D}${E}${F}$，$${sn[0]} = ${small[0]}$，$${sn[1]} = ${small[1]}$，$${sn[2]} = ${small[2]}$，$${ln[known]} = ${large[known]}$。$${ln[ask]}$ 是多少？`,
          ],
          answer,
          [
            [
              ["Find the scale factor", "求相似比"],
              [
                `$${ln[known]}$ corresponds to $${sn[known]}$, so divide the new side by the old one:`,
                `$${ln[known]}$ 与 $${sn[known]}$ 是对应边，所以用所求三角形的边除以已知三角形的边：`,
              ],
              [`\\frac{${ln[known]}}{${sn[known]}} = ${ratio}${scale.isInteger() ? ` = ${scale.toLatex()}` : ""}`],
            ],
            [
              ["Scale the matching side", "换算对应边"],
              [`$${ln[ask]}$ corresponds to $${sn[ask]} = ${sa}$:`, `$${ln[ask]}$ 与 $${sn[ask]} = ${sa}$ 是对应边：`],
              [`${ln[ask]} = ${sa} \\times ${ratio} = ${answer}`],
            ],
          ],
          [
            `$\\frac{${answer}}{${sa}} = ${ratio}$, the same ratio as $\\frac{${lk}}{${sk}}$.`,
            `$\\frac{${answer}}{${sa}} = ${ratio}$，与 $\\frac{${lk}}{${sk}}$ 的比相同。`,
          ],
          [
            [
              sa + lk - sk,
              `This adds the difference $${lk} - ${sk}$ to $${sn[ask]}$; similar triangles multiply their sides by the scale factor.`,
              `这里给 $${sn[ask]}$ 加上了差 $${lk} - ${sk}$；相似三角形是把边乘以相似比。`,
            ],
            [
              sa,
              `This is $${sn[ask]}$ itself; multiply it by the scale factor $${ratio}$.`,
              `这是 $${sn[ask]}$ 本身；还要乘以相似比 $${ratio}$。`,
            ],
            [
              Q.of(sa * sk, lk),
              `This multiplies by $\\frac{${sk}}{${lk}}$, the scale factor upside down; use $${ratio}$.`,
              `这里乘以 $\\frac{${sk}}{${lk}}$，把相似比倒过来了；应乘以 $${ratio}$。`,
            ],
          ],
        );
      },
      similarPairFigure,
    ),
    kp(
      "a-parallel-line-in-a-triangle",
      t("A line parallel to a side", "平行于一边的直线"),
      t(
        "A line through two sides of a triangle and parallel to the third cuts off a smaller triangle similar to the whole one, because the corresponding angles are equal. It also divides the two sides in the same ratio: if $DE \\parallel BC$ with $D$ on $AB$ and $E$ on $AC$, then $\\frac{AD}{DB} = \\frac{AE}{EC}$.\n\n> **Watch out.** The segment ratio $\\frac{AD}{DB}$ compares two pieces of a side, but $\\triangle ADE$ and $\\triangle ABC$ have scale factor $\\frac{AD}{AB}$, a piece over the whole side. Use the whole side when you find $DE$.",
        "一条与三角形一边平行、并与另外两边相交的直线，截出一个与原三角形相似的小三角形，因为对应角相等。它还把这两边分成相同的比：若 $DE \\parallel BC$，$D$ 在 $AB$ 上，$E$ 在 $AC$ 上，则 $\\frac{AD}{DB} = \\frac{AE}{EC}$。\n\n> **注意。** 线段比 $\\frac{AD}{DB}$ 比较的是一条边的两段，而 $\\triangle ADE$ 与 $\\triangle ABC$ 的相似比是 $\\frac{AD}{AB}$，即一段比整条边。求 $DE$ 时要用整条边。",
      ),
      (rng) => {
        const ad = rng.int(2, 9);
        const db = rng.int(2, 9);
        const m = rng.int(1, 4);
        const ae = ad * m;
        const ec = db * m;
        const bc = rng.int(2, 6) * (ad + db);
        const ask = rng.pick(["EC", "DE"] as const);
        const de = Q.of(bc * ad, ad + db);
        const value = ask === "EC" ? Q.of(ec) : de;
        const prompt: Pair = [
          `In $\\triangle ABC$, point $D$ is on $AB$ and point $E$ is on $AC$, with $DE \\parallel BC$. If $AD = ${ad}$, $DB = ${db}$, $AE = ${ae}$ and $BC = ${bc}$, what is $${ask}$?`,
          `在 $\\triangle ABC$ 中，点 $D$ 在 $AB$ 上，点 $E$ 在 $AC$ 上，且 $DE \\parallel BC$。若 $AD = ${ad}$，$DB = ${db}$，$AE = ${ae}$，$BC = ${bc}$，则 $${ask}$ 是多少？`,
        ];
        if (ask === "EC") {
          return worked(
            prompt,
            value,
            [
              [
                ["Set up the side ratio", "列出比例"],
                ["The parallel line divides $AB$ and $AC$ in the same ratio:", "平行线把 $AB$ 和 $AC$ 分成相同的比："],
                [`\\frac{AE}{EC} = \\frac{AD}{DB}`, `\\frac{${ae}}{EC} = \\frac{${ad}}{${db}}`],
              ],
              [
                ["Solve for the segment", "求线段"],
                ["Cross-multiply and divide:", "交叉相乘再相除："],
                [`EC = ${ae} \\times \\frac{${db}}{${ad}} = ${ec}`],
              ],
            ],
            [
              `$\\frac{${ae}}{${ec}}$ and $\\frac{${ad}}{${db}}$ are equal, since $${ae} \\times ${db} = ${ad} \\times ${ec}$.`,
              `$\\frac{${ae}}{${ec}}$ 与 $\\frac{${ad}}{${db}}$ 相等，因为 $${ae} \\times ${db} = ${ad} \\times ${ec}$。`,
            ],
            [
              [
                Q.of(ae * ad, db),
                `This multiplies $AE$ by $\\frac{${ad}}{${db}}$, the ratio upside down; $EC$ matches $DB$, so multiply by $\\frac{${db}}{${ad}}$.`,
                `这里把 $AE$ 乘以 $\\frac{${ad}}{${db}}$，比例倒过来了；$EC$ 对应 $DB$，应乘以 $\\frac{${db}}{${ad}}$。`,
              ],
              [
                Q.of(ae + db - ad),
                `This adds the difference $DB - AD$ to $AE$; the sides are divided in the same ratio, not by the same difference.`,
                `这里给 $AE$ 加上了差 $DB - AD$；两边是按相同的比分割的，而不是相差同样的长度。`,
              ],
              [
                Q.of(ae * (ad + db), ad),
                "This is the whole side $AC$; subtract $AE$ to get $EC$.",
                "这是整条边 $AC$；减去 $AE$ 才是 $EC$。",
              ],
            ],
          );
        }
        return worked(
          prompt,
          value,
          [
            [
              ["Name the similar triangles", "找相似三角形"],
              [
                "Because $DE \\parallel BC$, $\\triangle ADE \\sim \\triangle ABC$, and the whole side $AB$ is:",
                "因为 $DE \\parallel BC$，所以 $\\triangle ADE \\sim \\triangle ABC$，整条边 $AB$ 为：",
              ],
              [`AB = ${ad} + ${db} = ${ad + db}`],
            ],
            [
              ["Scale the base", "换算底边"],
              ["The scale factor is $\\frac{AD}{AB}$, so:", "相似比为 $\\frac{AD}{AB}$，所以："],
              [`DE = ${bc} \\times \\frac{${ad}}{${ad + db}} = ${de.toLatex()}`],
            ],
          ],
          [
            `$\\frac{DE}{BC} = \\frac{${de.toLatex()}}{${bc}}$ equals $\\frac{AD}{AB} = \\frac{${ad}}{${ad + db}}$.`,
            `$\\frac{DE}{BC} = \\frac{${de.toLatex()}}{${bc}}$ 等于 $\\frac{AD}{AB} = \\frac{${ad}}{${ad + db}}$。`,
          ],
          [
            [
              Q.of(bc * db, ad + db),
              `This uses $\\frac{DB}{AB}$; the small triangle $ADE$ has the side $AD$, so use $\\frac{AD}{AB}$.`,
              `这里用了 $\\frac{DB}{AB}$；小三角形 $ADE$ 的边是 $AD$，应该用 $\\frac{AD}{AB}$。`,
            ],
            [
              Q.of(bc * ad, db),
              `This uses $\\frac{AD}{DB}$, two pieces of the side; the scale factor is a piece over the whole side, $\\frac{AD}{AB}$.`,
              `这里用了 $\\frac{AD}{DB}$，是一条边的两段之比；相似比是一段比整条边，即 $\\frac{AD}{AB}$。`,
            ],
            [
              Q.of(bc - db),
              "This subtracts $DB$ from $BC$; the triangles are similar, so scale $BC$ by a ratio instead.",
              "这里从 $BC$ 中减去了 $DB$；两个三角形相似，应把 $BC$ 按比例缩放。",
            ],
          ],
        );
      },
      parallelCutFigure,
    ),
  ],
  [
    [
      "A surveyor wants the width of a river without crossing it. She sights a tree on the far bank and pegs out a small triangle on her own side whose sides line up with a much larger one reaching the tree.",
      "一位测量员想不过河就知道河有多宽。她瞄准对岸的一棵树，在自己这一侧钉出一个小三角形，它的边与一直延伸到树的大三角形的边对齐。",
    ],
    [
      "Check: if the small triangle's sides are $3$, $4$ and $5$ metres and the large one's shortest side is $30$ metres, is its longest side $50$ metres or $32$ metres?",
      "检验：如果小三角形的三边分别是 $3$、$4$、$5$ 米，大三角形最短的边是 $30$ 米，它最长的边是 $50$ 米还是 $32$ 米？",
    ],
    [
      "In this lesson we find unknown sides of similar triangles from the scale factor, including a triangle cut by a line parallel to one side.",
      "本课我们利用相似比求相似三角形的未知边，包括被平行于一边的直线所截的三角形。",
    ],
  ],
);

/** solvingParallelLineProblemsFromDescriptions solves for angles formed by parallel lines and a transversal described in words. */
export const solvingParallelLineProblemsFromDescriptions = topic(
  "solving-parallel-line-problems-from-descriptions",
  t("Solving Parallel Line Problems From Descriptions", "由描述解平行线问题"),
  t(
    "Use the angle pairs formed by a transversal of parallel lines, described in words, to set up and solve equations.",
    "利用文字描述的平行线被截线所截形成的角，列方程并求解。",
  ),
  ["parallel-lines-and-transversals"],
  ["8.G.A.5"],
  [
    kp(
      "equal-angle-pairs",
      t("Equal angle pairs", "相等的角对"),
      t(
        "When a transversal crosses two parallel lines, corresponding angles, alternate interior angles and alternate exterior angles are equal. If the two angles of such a pair are given as expressions, set them equal and solve for the variable.\n\n> **Watch out.** These pairs are equal, so do not add them to $180$. When you gather the $x$ terms on one side, move the constants to the other side with their signs changed.",
        "当一条截线与两条平行线相交时，同位角、内错角、外错角都相等。如果这样一对角用表达式给出，就令它们相等，解出变量。\n\n> **注意。** 这些角对是相等的，不要把它们加起来等于 $180$。把含 $x$ 的项移到一边时，常数移到另一边要变号。",
      ),
      (rng) => {
        const [pair, zh] = rng.pick([
          ["corresponding angles", "同位角"],
          ["alternate interior angles", "内错角"],
          ["alternate exterior angles", "外错角"],
        ] as const);
        const x = rng.int(5, 30);
        const p = rng.int(2, 6);
        const q = rng.int(1, p - 1);
        const angle = rng.int(30, 150);
        const r = angle - p * x;
        const s = angle - q * x;
        return worked(
          [
            `Two parallel lines are cut by a transversal. Two of the angles formed are ${pair}, with measures $(${linear(p, r)})^\\circ$ and $(${linear(q, s)})^\\circ$. What is the value of $x$?`,
            `两条平行线被一条截线所截，所成的两个角是${zh}，度数分别为 $(${linear(p, r)})^\\circ$ 和 $(${linear(q, s)})^\\circ$。$x$ 的值是多少？`,
          ],
          x,
          [
            [
              ["Set the angles equal", "令两角相等"],
              [`${pair[0]!.toUpperCase()}${pair.slice(1)} of parallel lines are equal:`, `平行线的${zh}相等：`],
              [`${linear(p, r)} = ${linear(q, s)}`],
            ],
            [
              ["Solve for x", "解方程"],
              [
                `Gather the $x$ terms on the left and the constants on the right${p - q === 1 ? "" : `, then divide by $${p - q}$`}:`,
                `把含 $x$ 的项移到左边，常数移到右边${p - q === 1 ? "" : `，再除以 $${p - q}$`}：`,
              ],
              [...(p - q === 1 ? [] : [`${p - q}x = ${s - r}`]), `x = ${x}`],
            ],
          ],
          [
            `Both angles measure $${angle}^\\circ$: $${p} \\times ${x} ${r < 0 ? "-" : "+"} ${Math.abs(r)} = ${q} \\times ${x} ${s < 0 ? "-" : "+"} ${Math.abs(s)} = ${angle}$.`,
            `两个角都是 $${angle}^\\circ$：$${p} \\times ${x} ${r < 0 ? "-" : "+"} ${Math.abs(r)} = ${q} \\times ${x} ${s < 0 ? "-" : "+"} ${Math.abs(s)} = ${angle}$。`,
          ],
          [
            [
              Q.of(180 - r - s, p + q),
              `This adds the angles to $180$; ${pair} are equal, not supplementary.`,
              `这里把两个角加起来等于 $180$；${zh}相等，而不是互补。`,
            ],
            [
              angle,
              `This is the measure of each angle, $${angle}^\\circ$; the question asks for $x$.`,
              `这是每个角的度数 $${angle}^\\circ$；题目问的是 $x$。`,
            ],
            [
              Q.of(s + r, p - q),
              `This moves $${r}$ to the right without changing its sign; it becomes $${-r}$ there.`,
              `这里把 $${r}$ 移到右边时没有变号；移过去应变成 $${-r}$。`,
            ],
          ],
        );
      },
    ),
    kp(
      "supplementary-angle-pairs",
      t("Supplementary angle pairs", "互补的角对"),
      t(
        "Consecutive interior angles, on the same side of the transversal and between the parallel lines, are supplementary: they add up to $180^\\circ$. So their expressions are added and set equal to $180$, not set equal to each other.\n\n> **Watch out.** After adding, combine both $x$ terms before dividing. And if the question asks for an angle, substitute $x$ back into that angle's own expression.",
        "同旁内角位于截线同侧、两条平行线之间，它们互补：和为 $180^\\circ$。所以要把它们的表达式相加并令其等于 $180$，而不是令它们相等。\n\n> **注意。** 相加后要先合并两个含 $x$ 的项再相除。如果题目问的是角，就把 $x$ 代回这个角自己的表达式。",
      ),
      (rng) => {
        const x = rng.int(5, 30);
        const p = rng.int(1, 5);
        const q = rng.int(1, 5);
        const a1 = rng.int(40, 140);
        const r = a1 - p * x;
        const s = 180 - a1 - q * x;
        const ask = rng.bool();
        const other = 180 - a1;
        const sl = s < 0 ? `(${s})` : `${s}`;
        return worked(
          [
            `Two parallel lines are cut by a transversal. Two consecutive interior angles have measures $(${linear(p, r)})^\\circ$ and $(${linear(q, s)})^\\circ$. What is ${ask ? "the value of $x$" : "the measure of the second angle, in degrees"}?`,
            `两条平行线被一条截线所截，两个同旁内角的度数分别为 $(${linear(p, r)})^\\circ$ 和 $(${linear(q, s)})^\\circ$。${ask ? "$x$ 的值" : "第二个角的度数"}是多少？`,
          ],
          ask ? x : other,
          [
            [
              ["Add the angles to 180", "两角之和为 180"],
              ["Consecutive interior angles are supplementary:", "同旁内角互补："],
              [`${linear(p, r)} + ${linear(q, s)} = 180`],
            ],
            [
              ["Solve for x", "解方程"],
              [`Combine the $x$ terms and the constants, then divide by $${p + q}$:`, `合并含 $x$ 的项和常数项，再除以 $${p + q}$：`],
              [`${p + q}x = ${180 - r - s}`, `x = ${x}`],
            ],
            ...(ask
              ? []
              : [
                  [
                    ["Find the second angle", "求第二个角"],
                    ["Substitute $x$ into the second expression:", "把 $x$ 代入第二个表达式："],
                    [`${q} \\times ${x} + ${sl} = ${other}`],
                  ] satisfies Walk,
                ]),
          ],
          [
            `The first angle is $${p} \\times ${x} + ${r < 0 ? `(${r})` : r} = ${a1}^\\circ$, and $${a1}^\\circ + ${other}^\\circ = 180^\\circ$.`,
            `第一个角是 $${p} \\times ${x} + ${r < 0 ? `(${r})` : r} = ${a1}^\\circ$，而 $${a1}^\\circ + ${other}^\\circ = 180^\\circ$。`,
          ],
          ask
            ? [
                [
                  Q.of(s - r, p - q || 1),
                  "This sets the two angles equal; consecutive interior angles add up to $180^\\circ$.",
                  "这里令两个角相等；同旁内角之和为 $180^\\circ$。",
                ],
                [
                  Q.of(180 - r - s, p),
                  `This divides by $${p}$ only; the two $x$ terms combine to $${p + q}x$.`,
                  `这里只除以了 $${p}$；两个含 $x$ 的项合并后是 $${p + q}x$。`,
                ],
                [
                  a1,
                  `This is the first angle, $${a1}^\\circ$; the question asks for $x$.`,
                  `这是第一个角的度数 $${a1}^\\circ$；题目问的是 $x$。`,
                ],
              ]
            : [
                [
                  a1,
                  `This is the first angle; the second is $180^\\circ - ${a1}^\\circ$, since the two are supplementary.`,
                  `这是第一个角；两角互补，所以第二个角是 $180^\\circ - ${a1}^\\circ$。`,
                ],
                [
                  90,
                  "This splits $180^\\circ$ evenly; the two angles are equal only when the transversal is perpendicular.",
                  "这里把 $180^\\circ$ 平分了；只有截线与平行线垂直时两个角才相等。",
                ],
                [
                  Q.of(360 - other, 2),
                  `This is halfway between the first angle and $180^\\circ$; the second angle is $180^\\circ$ minus the first.`,
                  `这是第一个角与 $180^\\circ$ 的中间值；第二个角是 $180^\\circ$ 减去第一个角。`,
                ],
              ],
        );
      },
    ),
  ],
  [
    [
      "A town lays out two parallel streets, and a diagonal avenue cuts across both. A planner knows the angle at one corner and needs every other corner angle for the curb drawings.",
      "一个小镇修了两条平行的街道，一条斜向的大道横穿它们。规划师知道一个路口的角度，需要求出其他所有路口的角来画路缘图。",
    ],
    [
      "Check: if the avenue meets the first street at $70^\\circ$, which corners on the second street are $70^\\circ$ too, and which are $110^\\circ$?",
      "检验：如果大道与第一条街成 $70^\\circ$，第二条街上哪些角也是 $70^\\circ$，哪些是 $110^\\circ$？",
    ],
    [
      "In this lesson we set equal angle pairs equal, add supplementary pairs to $180^\\circ$, and solve the equations for $x$ and for the angles.",
      "本课我们令相等的角对相等，把互补的角对相加等于 $180^\\circ$，再解方程求出 $x$ 和角的度数。",
    ],
  ],
);

/** workingWithDescriptionsOfSimilarSolids scales surface areas and volumes of similar solids. */
export const workingWithDescriptionsOfSimilarSolids = topic(
  "working-with-descriptions-of-similar-solids",
  t("Working With Descriptions of Similar Solids", "处理对相似立体的描述"),
  t(
    "Use the scale factor of similar solids described in words: lengths scale by $k$, surface areas by $k^2$ and volumes by $k^3$.",
    "利用文字描述的相似立体的相似比：长度按 $k$、表面积按 $k^2$、体积按 $k^3$ 变化。",
  ),
  ["surface-areas-and-volumes-of-similar-solids"],
  ["HSG.GMD.A.3", "7.G.A.1"],
  [
    kp(
      "volumes-from-a-length-ratio",
      t("Volumes from a length ratio", "由长度比求体积"),
      t(
        "If two solids are similar with every length of the second $k$ times the matching length of the first, its surface area is $k^2$ times as large and its volume $k^3$ times as large, because volume multiplies three lengths. A cone twice as tall and twice as wide holds $8$ times as much.\n\n> **Watch out.** Match the power to the measure: $k$ for lengths, $k^2$ for surface areas, $k^3$ for volumes. And $k^3$ means $k \\times k \\times k$, not $3k$.",
        "如果两个立体相似，第二个的每个长度是第一个对应长度的 $k$ 倍，那么它的表面积是 $k^2$ 倍，体积是 $k^3$ 倍，因为体积是三个长度相乘。一个高和宽都是原来 $2$ 倍的圆锥，容积是原来的 $8$ 倍。\n\n> **注意。** 指数要与所求的量相配：长度用 $k$，表面积用 $k^2$，体积用 $k^3$。而 $k^3$ 是 $k \\times k \\times k$，不是 $3k$。",
      ),
      (rng) => {
        const solid = rng.pick([
          ["cylinders", "圆柱"],
          ["cones", "圆锥"],
          ["rectangular boxes", "长方体盒子"],
          ["pyramids", "棱锥"],
        ] as const);
        const r1 = rng.int(2, 6);
        const k = rng.int(2, 4);
        const v = rng.int(5, 40);
        const kind = rng.pick(["volume", "area"] as const);
        const value = kind === "volume" ? v * k ** 3 : v * k * k;
        const vol = kind === "volume";
        const [n, power] = vol ? [3, k ** 3] : [2, k * k];
        return worked(
          [
            `Two ${solid[0]} are similar. A height of the larger is $${r1 * k}$ cm and the matching height of the smaller is $${r1}$ cm. If the smaller has a ${kind === "volume" ? `volume of $${v}$ cubic` : `surface area of $${v}$ square`} centimeters, what is the ${kind === "volume" ? "volume" : "surface area"} of the larger?`,
            `两个${solid[1]}相似。大的一个高为 $${r1 * k}$ cm，小的对应的高为 $${r1}$ cm。若小的${kind === "volume" ? `体积为 $${v}$ 立方厘米` : `表面积为 $${v}$ 平方厘米`}，大的${kind === "volume" ? "体积" : "表面积"}是多少？`,
          ],
          value,
          [
            [
              ["Find the scale factor", "求相似比"],
              ["Divide the matching heights:", "用对应的高相除："],
              [`k = \\frac{${r1 * k}}{${r1}} = ${k}`],
            ],
            [
              [vol ? "Cube it for volume" : "Square it for area", vol ? "体积用立方" : "面积用平方"],
              [
                vol
                  ? "Volume multiplies three lengths, so it scales by $k^3$:"
                  : "Surface area multiplies two lengths, so it scales by $k^2$:",
                vol ? "体积是三个长度相乘，所以按 $k^3$ 变化：" : "表面积是两个长度相乘，所以按 $k^2$ 变化：",
              ],
              [`${k}^${n} = ${power}`, `${v} \\times ${power} = ${value}`],
            ],
          ],
          [
            `$${value} \\div ${v} = ${power} = ${k}^${n}$, the ${vol ? "cube" : "square"} of the height ratio.`,
            `$${value} \\div ${v} = ${power} = ${k}^${n}$，正是高之比的${vol ? "立方" : "平方"}。`,
          ],
          vol
            ? [
                [v * k, `This multiplies by $${k}$, the length ratio; volumes use $${k}^3$.`, `这里乘以长度比 $${k}$；体积要用 $${k}^3$。`],
                [
                  v * k * k,
                  `This multiplies by $${k}^2$, the area ratio; volumes use $${k}^3$.`,
                  `这里乘以面积比 $${k}^2$；体积要用 $${k}^3$。`,
                ],
                [
                  v * 3 * k,
                  `This multiplies by $3 \\times ${k}$; $${k}^3$ means $${k} \\times ${k} \\times ${k} = ${k ** 3}$.`,
                  `这里乘以 $3 \\times ${k}$；$${k}^3$ 是 $${k} \\times ${k} \\times ${k} = ${k ** 3}$。`,
                ],
              ]
            : [
                [
                  v * k,
                  `This multiplies by $${k}$, the length ratio; surface areas use $${k}^2$.`,
                  `这里乘以长度比 $${k}$；表面积要用 $${k}^2$。`,
                ],
                [
                  v * k ** 3,
                  `This multiplies by $${k}^3$, the volume ratio; surface areas use $${k}^2$.`,
                  `这里乘以体积比 $${k}^3$；表面积要用 $${k}^2$。`,
                ],
                [
                  v * 2 * k,
                  `This multiplies by $2 \\times ${k}$; $${k}^2$ means $${k} \\times ${k} = ${k * k}$.`,
                  `这里乘以 $2 \\times ${k}$；$${k}^2$ 是 $${k} \\times ${k} = ${k * k}$。`,
                ],
              ],
        );
      },
    ),
    kp(
      "volumes-from-an-area-ratio",
      t("Volumes from a surface area ratio", "由表面积比求体积"),
      t(
        "To go from a ratio of surface areas to a ratio of volumes, pass through the length ratio. Take the square root of the area ratio to get $k$, then cube $k$: surface areas in the ratio $4 : 9$ mean lengths in the ratio $2 : 3$ and volumes in the ratio $8 : 27$.\n\n> **Watch out.** Do not use the area ratio for volumes, and do not square it: first take its square root to reach the lengths, then cube.",
        "要由表面积之比求体积之比，先求长度之比。对面积比开平方得到 $k$，再把 $k$ 立方：表面积之比为 $4 : 9$，意味着长度之比为 $2 : 3$，体积之比为 $8 : 27$。\n\n> **注意。** 不要直接用面积比去算体积，也不要把面积比平方：先开平方得到长度比，再立方。",
      ),
      (rng) => {
        const [p, q] = rng.pick([
          [1, 2],
          [1, 3],
          [2, 3],
          [3, 4],
          [2, 5],
          [3, 5],
          [1, 4],
          [4, 5],
        ] as const);
        const unit = rng.int(1, 6);
        const vSmall = p ** 3 * unit;
        const value = q ** 3 * unit;
        return worked(
          [
            `The surface areas of two similar solids are in the ratio $${p * p} : ${q * q}$. The smaller solid has a volume of $${vSmall}$ cubic meters. What is the volume of the larger solid, in cubic meters?`,
            `两个相似立体的表面积之比为 $${p * p} : ${q * q}$。较小立体的体积为 $${vSmall}$ 立方米。较大立体的体积是多少立方米？`,
          ],
          value,
          [
            [
              ["Find the length ratio", "求长度比"],
              ["Take the square root of each term of the area ratio:", "对面积比的每一项开平方："],
              [`\\sqrt{${p * p}} : \\sqrt{${q * q}} = ${p} : ${q}`],
            ],
            [
              ["Cube it for volume", "体积用立方"],
              ["Volumes are in the ratio of the cubes:", "体积之比是长度比的立方："],
              [`${p}^3 : ${q}^3 = ${p ** 3} : ${q ** 3}`],
            ],
            [
              ["Scale the volume", "换算体积"],
              [`Multiply the smaller volume by $\\frac{${q ** 3}}{${p ** 3}}$:`, `把较小的体积乘以 $\\frac{${q ** 3}}{${p ** 3}}$：`],
              [`${vSmall} \\times \\frac{${q ** 3}}{${p ** 3}} = ${value}`],
            ],
          ],
          [
            `$${vSmall} : ${value} = ${p ** 3} : ${q ** 3}$, the cube of $${p} : ${q}$.`,
            `$${vSmall} : ${value} = ${p ** 3} : ${q ** 3}$，正是 $${p} : ${q}$ 的立方。`,
          ],
          [
            [
              Q.of(vSmall * q * q, p * p),
              `This scales the volume by the area ratio $${p * p} : ${q * q}$; volumes use the cube of the length ratio.`,
              `这里按面积比 $${p * p} : ${q * q}$ 换算体积；体积要用长度比的立方。`,
            ],
            [
              Q.of(vSmall * q, p),
              `This scales by the length ratio $${p} : ${q}$ only; volumes use its cube, $${p ** 3} : ${q ** 3}$.`,
              `这里只按长度比 $${p} : ${q}$ 换算；体积要用它的立方 $${p ** 3} : ${q ** 3}$。`,
            ],
            [
              Q.of(vSmall * q ** 4, p ** 4),
              "This squares the area ratio; take its square root first, then cube.",
              "这里把面积比平方了；应先开平方，再立方。",
            ],
          ],
        );
      },
    ),
  ],
  [
    [
      "A toy company makes a small and a large version of the same model boat. Paint covers the outside, and the hull is filled with foam.",
      "一家玩具公司生产同一款模型船的大小两个版本。船外面要刷漆，船身里要填泡沫。",
    ],
    [
      "Check: if the large boat is twice as long, does it need twice as much paint and twice as much foam?",
      "检验：如果大船的长度是小船的两倍，它需要的漆和泡沫也都是两倍吗？",
    ],
    [
      "In this lesson we scale lengths of similar solids by $k$, surface areas by $k^2$ and volumes by $k^3$, and pass from an area ratio to a volume ratio through the lengths.",
      "本课我们把相似立体的长度乘以 $k$，表面积乘以 $k^2$，体积乘以 $k^3$，并通过长度比由面积比求出体积比。",
    ],
  ],
);

// ---------------------------------------------------------------------------
// Areas and functions of shapes

/** borderProblems finds the area of a border around a rectangle and the width of a border from its area. */
export const borderProblems = topic(
  "border-problems",
  t("Border Problems", "边框问题"),
  t(
    "Find the area of a border of uniform width around a rectangle, and find the width of a border from a given area.",
    "求长方形周围等宽边框的面积，并由给定面积求边框的宽度。",
  ),
  ["finding-areas-between-shapes", "solving-quadratic-equations-by-factoring"],
  ["HSA.CED.A.1", "7.G.B.6"],
  [
    kp(
      "area-of-a-border",
      t("The area of a border", "边框的面积"),
      t(
        "A border of width $x$ around a $w$ by $l$ rectangle adds $x$ on every side, so the outer rectangle measures $(w + 2x)$ by $(l + 2x)$. The border's area is the outer area minus the inner area; a common mistake is to add $x$ only once to each dimension.\n\n> **Watch out.** The border sits on both sides of each dimension, so add $2x$, not $x$. Then subtract the inner rectangle: the outer area alone includes the rug.",
        "宽为 $x$ 的边框围在 $w \\times l$ 的长方形四周，每一边都加上 $x$，所以外面的长方形尺寸是 $(w + 2x)$ 乘 $(l + 2x)$。边框面积等于外部面积减去内部面积；常见错误是每个方向只加一次 $x$。\n\n> **注意。** 每个方向的两侧都有边框，所以要加 $2x$，而不是 $x$。然后减去里面的长方形：外部面积本身还包括地毯。",
      ),
      (rng) => {
        const w = rng.int(3, 15);
        const l = w + rng.int(0, 10);
        const x = rng.int(1, 4);
        const value = (w + 2 * x) * (l + 2 * x) - w * l;
        const [W, L] = [w + 2 * x, l + 2 * x];
        return worked(
          [
            `A rectangular rug measuring $${w}$ ft by $${l}$ ft lies in the middle of a floor and is surrounded by a strip of floor $${x}$ ft wide on every side. What is the area of the strip, in square feet?`,
            `一块 $${w}$ ft 乘 $${l}$ ft 的长方形地毯铺在地板中央，四周各留出宽 $${x}$ ft 的一圈地板。这一圈的面积是多少平方英尺？`,
          ],
          value,
          [
            [
              ["Find the outer rectangle", "求外面的长方形"],
              [`The strip adds $${x}$ ft on both sides of each dimension:`, `这一圈在每个方向的两侧各加 $${x}$ ft：`],
              [`${w} + 2 \\times ${x} = ${W}`, `${l} + 2 \\times ${x} = ${L}`],
            ],
            [
              ["Subtract the rug", "减去地毯"],
              ["The strip is the outer area minus the rug's area:", "这一圈的面积等于外部面积减去地毯面积："],
              [`${W} \\times ${L} - ${w} \\times ${l} = ${W * L} - ${w * l} = ${value}`],
            ],
          ],
          [
            `Split the strip into two long pieces $${L} \\times ${x}$ and two short pieces $${w} \\times ${x}$: $2 \\times ${L * x} + 2 \\times ${w * x} = ${value}$.`,
            `把这一圈分成两条 $${L} \\times ${x}$ 的长条和两条 $${w} \\times ${x}$ 的短条：$2 \\times ${L * x} + 2 \\times ${w * x} = ${value}$。`,
          ],
          [
            [
              (w + x) * (l + x) - w * l,
              `This adds $${x}$ only once to each dimension; the strip lies on both sides, so add $${2 * x}$.`,
              `这里每个方向只加了一次 $${x}$；两侧都有这一圈，应加 $${2 * x}$。`,
            ],
            [
              W * L,
              `This is the whole outer rectangle, rug included; subtract the rug's $${w * l}$ square feet.`,
              `这是包括地毯在内的整个外部长方形；还要减去地毯的 $${w * l}$ 平方英尺。`,
            ],
            [
              2 * x * (w + l),
              `This adds strips along the rug's sides but leaves out the four $${x} \\times ${x}$ corners.`,
              `这里只算了沿地毯各边的长条，漏掉了四个 $${x} \\times ${x}$ 的角。`,
            ],
          ],
        );
      },
    ),
    kp(
      "width-of-a-border",
      t("The width of a border", "边框的宽度"),
      t(
        "If the total area including a border of width $x$ is known, write $(w + 2x)(l + 2x)$ equal to that area and solve the quadratic. Only the positive solution makes sense as a width, so reject the negative root.\n\n> **Watch out.** Expanding $(w + 2x)(l + 2x)$ gives a $4x^2$ term; dropping it turns the quadratic into a wrong linear equation.",
        "如果已知包括宽为 $x$ 的边框在内的总面积，就令 $(w + 2x)(l + 2x)$ 等于这个面积，解这个二次方程。只有正根可以作为宽度，舍去负根。\n\n> **注意。** 展开 $(w + 2x)(l + 2x)$ 会得到 $4x^2$ 项；漏掉它，二次方程就变成了错误的一次方程。",
      ),
      (rng) => {
        const w = rng.int(4, 16);
        const l = w + rng.int(0, 8);
        const x = rng.int(1, 5);
        const total = (w + 2 * x) * (l + 2 * x);
        const other = Q.of(-(2 * x + w + l), 2);
        return worked(
          [
            `A photo measuring $${w}$ in by $${l}$ in is placed in a frame of uniform width $x$ inches. The photo and frame together cover $${total}$ square inches. What is $x$?`,
            `一张 $${w}$ in 乘 $${l}$ in 的照片装在宽度均匀为 $x$ 英寸的相框里。照片和相框合起来的面积为 $${total}$ 平方英寸。$x$ 是多少？`,
          ],
          x,
          [
            [
              ["Write the equation", "列方程"],
              [
                `The frame adds $x$ on both sides, so the outer sides are $${w} + 2x$ and $${l} + 2x$:`,
                `相框在两侧各加 $x$，所以外边长为 $${w} + 2x$ 和 $${l} + 2x$：`,
              ],
              [`(${w} + 2x)(${l} + 2x) = ${total}`],
            ],
            [
              ["Expand and rearrange", "展开并整理"],
              ["Multiply out and move everything to one side:", "展开后把所有项移到一边："],
              [`4x^2 + ${2 * (w + l)}x + ${w * l} = ${total}`, `4x^2 + ${2 * (w + l)}x - ${total - w * l} = 0`],
            ],
            [
              ["Factor and choose", "分解并取根"],
              ["Factor, then keep the root that can be a width:", "分解因式，再取能作为宽度的根："],
              [`(x - ${x})(4x + ${2 * (w + l) + 4 * x}) = 0`, `x = ${x} \\text{ or } x = ${other.toLatex()}`],
            ],
          ],
          [
            `$(${w} + ${2 * x})(${l} + ${2 * x}) = ${w + 2 * x} \\times ${l + 2 * x} = ${total}$.`,
            `$(${w} + ${2 * x})(${l} + ${2 * x}) = ${w + 2 * x} \\times ${l + 2 * x} = ${total}$。`,
          ],
          [
            [
              2 * x,
              `This is $2x$, the total the frame adds to each dimension; the width of the frame is $x$.`,
              `这是 $2x$，即相框给每个方向增加的总长；相框的宽是 $x$。`,
            ],
            [
              Q.of(total - w * l, 2 * (w + l)),
              "This drops the $4x^2$ term after expanding; solve the full quadratic.",
              "这里展开后漏掉了 $4x^2$ 项；要解完整的二次方程。",
            ],
            [other, "This is the negative root; a width cannot be negative.", "这是负根；宽度不能是负数。"],
          ],
          { solveFor: "x" },
        );
      },
    ),
  ],
  [
    [
      "A gardener lays a gravel path of the same width all the way around a rectangular lawn. She knows the lawn's size and how much gravel she bought.",
      "一位园丁在长方形草坪四周铺一条等宽的碎石小路。她知道草坪的大小，也知道买了多少碎石。",
    ],
    [
      "Check: if the path is $1$ m wide, does the outer edge grow by $1$ m or by $2$ m in each direction?",
      "检验：如果小路宽 $1$ m，外边缘在每个方向上增加 $1$ m 还是 $2$ m？",
    ],
    [
      "In this lesson we find the area of a border as the outer area minus the inner one, and find a border's width by solving a quadratic.",
      "本课我们用外部面积减去内部面积求边框面积，并通过解二次方程求边框的宽度。",
    ],
  ],
);

/** constructingFunctionsRepresentingPropertiesOf2dShapes writes areas and perimeters of shapes as functions of a length. */
export const constructingFunctionsRepresentingPropertiesOf2dShapes = topic(
  "constructing-functions-representing-properties-of-2d-shapes",
  t("Constructing Functions Representing Properties of 2D Shapes", "构造表示平面图形性质的函数"),
  t(
    "Write the area or perimeter of a rectangle described in words as a function of one of its lengths.",
    "把文字描述的长方形的面积或周长写成其某一长度的函数。",
  ),
  ["constructing-algebraic-expressions", "area-of-rectangles-and-squares", "distributive-law-for-polynomials"],
  ["HSF.BF.A.1", "HSA.CED.A.2"],
  [
    kp(
      "area-as-a-function",
      t("Area as a function of a length", "面积作为长度的函数"),
      t(
        "To write an area as a function, express every length of the shape in terms of one variable first, using the description. Then multiply as the area formula says. A rectangle whose length is $3$ more than twice its width $w$ has area $A(w) = w(2w + 3)$.\n\n> **Watch out.** Multiply the width by every term of the length, the constant too, and multiply rather than add: $w + (2w + 3)$ is half a perimeter, not an area.",
        "要把面积写成函数，先根据描述用一个变量表示图形的每个长度，再按面积公式相乘。长比宽 $w$ 的 $2$ 倍多 $3$ 的长方形，面积为 $A(w) = w(2w + 3)$。\n\n> **注意。** 要用宽去乘长的每一项，包括常数项；而且是相乘而不是相加：$w + (2w + 3)$ 是半个周长，不是面积。",
      ),
      (rng) => {
        const p = rng.int(2, 5);
        const q = rng.nonZero(-6, 8);
        const wq = `${Math.abs(q) === 1 ? "" : Math.abs(q)}w`;
        const answer = `${p}w^2 ${q < 0 ? "-" : "+"} ${wq}`;
        const [more, zh] = q > 0 ? [`${q} more than`, `多 ${q}`] : [`${-q} less than`, `少 ${-q}`];
        const len = linear(p, q, "w");
        const flipped = `${p}w^2 ${q < 0 ? "+" : "-"} ${wq}`;
        return expressionProblem({
          prompt: t(
            `The length of a rectangle is ${more} ${p} times its width $w$. Write the area $A(w)$ of the rectangle.`,
            `一个长方形的长比宽 $w$ 的 ${p} 倍${zh}。写出这个长方形的面积 $A(w)$。`,
          ),
          answer,
          prefix: "A(w) =",
          mistakes: [
            {
              response: linear(p + 1, q, "w"),
              why: t(
                `This adds the width to the length; the area multiplies them, $w(${len})$.`,
                `这里把宽和长相加了；面积是把它们相乘，即 $w(${len})$。`,
              ),
            },
            {
              response: flipped,
              why: t(
                `This flips the sign of the $w$ term; the length is ${more} ${p}w, so the term is $${q < 0 ? "-" : "+"} ${wq}$.`,
                `这里把 $w$ 项的符号弄反了；长是 $${len}$，所以这一项是 $${q < 0 ? "-" : "+"} ${wq}$。`,
              ),
            },
            {
              response: `2w + 2(${len})`,
              why: t("This is the perimeter; the area is width times length.", "这是周长；面积是宽乘以长。"),
            },
            {
              response: `${p}w^2 ${q < 0 ? "-" : "+"} ${Math.abs(q)}`,
              why: t(
                `This multiplies only $${p}w$ by $w$; the constant $${q}$ must be multiplied by $w$ too.`,
                `这里只把 $${p}w$ 乘以了 $w$；常数 $${q}$ 也要乘以 $w$。`,
              ),
            },
          ],
          solution: walkThrough(
            [
              [
                ["Write the length", "写出长"],
                [`The length is ${more} ${p} times the width:`, `长比宽的 ${p} 倍${zh}：`],
                [`\\text{length} = ${len}`],
              ],
              [
                ["Multiply width by length", "宽乘以长"],
                ["Distribute $w$ over both terms:", "把 $w$ 分配到两项上："],
                [`A(w) = w(${len}) = ${answer}`],
              ],
            ],
            [
              `At $w = 10$ the rectangle is $10$ by $${10 * p + q}$, with area $${100 * p + 10 * q}$, and $${p} \\times 100 ${q < 0 ? "-" : "+"} ${Math.abs(q)} \\times 10 = ${100 * p + 10 * q}$.`,
              `当 $w = 10$ 时长方形为 $10$ 乘 $${10 * p + q}$，面积为 $${100 * p + 10 * q}$，而 $${p} \\times 100 ${q < 0 ? "-" : "+"} ${Math.abs(q)} \\times 10 = ${100 * p + 10 * q}$。`,
            ],
          ),
        });
      },
    ),
    kp(
      "area-from-a-fixed-perimeter",
      t("Area from a fixed perimeter", "周长一定时的面积"),
      t(
        "If a rectangle's perimeter $P$ is fixed and its width is $x$, the length is what remains of half the perimeter, $\\frac{P}{2} - x$. So the area is $A(x) = x\\left(\\frac{P}{2} - x\\right)$, a quadratic function whose value depends on the shape.\n\n> **Watch out.** The perimeter counts each side twice, so the width and length add up to half of it, not to all of it.",
        "如果长方形的周长 $P$ 一定、宽为 $x$，那么长等于半周长减去宽，即 $\\frac{P}{2} - x$。所以面积为 $A(x) = x\\left(\\frac{P}{2} - x\\right)$，这是一个二次函数，它的值随形状变化。\n\n> **注意。** 周长把每条边算了两次，所以宽与长之和是周长的一半，而不是整个周长。",
      ),
      (rng) => {
        const half = rng.int(6, 40);
        const P = 2 * half;
        const x = rng.int(1, half - 1);
        const value = x * (half - x);
        return worked(
          [
            `A rectangle has a perimeter of $${P}$ meters and a width of $x$ meters, so its area is a function $A(x)$. What is $A(${x})$, in square meters?`,
            `一个长方形周长为 $${P}$ 米、宽为 $x$ 米，所以它的面积是函数 $A(x)$。$A(${x})$ 是多少平方米？`,
          ],
          value,
          [
            [
              ["Write the length", "写出长"],
              ["Width and length add up to half the perimeter:", "宽与长之和是周长的一半："],
              [`\\frac{${P}}{2} = ${half}`, `\\text{length} = ${half} - x`],
            ],
            [["Write the area function", "写出面积函数"], ["Area is width times length:", "面积等于宽乘以长："], [`A(x) = x(${half} - x)`]],
            [
              ["Evaluate", "代入求值"],
              [`Substitute $x = ${x}$:`, `代入 $x = ${x}$：`],
              [`A(${x}) = ${x}(${half} - ${x}) = ${x} \\times ${half - x} = ${value}`],
            ],
          ],
          [
            `A $${x}$ by $${half - x}$ rectangle has perimeter $2(${x} + ${half - x}) = ${P}$, as given.`,
            `$${x}$ 乘 $${half - x}$ 的长方形周长为 $2(${x} + ${half - x}) = ${P}$，与已知相符。`,
          ],
          [
            [
              x * (P - x),
              `This takes the length as $${P} - x$; width and length add up to half the perimeter, $${half}$.`,
              `这里把长当成了 $${P} - x$；宽与长之和是周长的一半，即 $${half}$。`,
            ],
            [
              x * (P - 2 * x),
              `This uses $${P} - 2x$, which is both lengths together; halve it to get one length.`,
              `这里用了 $${P} - 2x$，那是两条长边之和；除以 $2$ 才是一条长边。`,
            ],
            [
              half * x,
              `This takes the length as $${half}$; subtract the width: the length is $${half} - x$.`,
              `这里把长当成了 $${half}$；还要减去宽：长是 $${half} - x$。`,
            ],
          ],
        );
      },
    ),
  ],
  [
    [
      "A farmer has a fixed length of fence and wants to pen in a rectangular field. Making the field wider makes it shorter, and the area changes as she tries different widths.",
      "一位农民有一段长度固定的篱笆，想围出一块长方形的地。地越宽就越短，她试不同的宽度时，面积也随之变化。",
    ],
    [
      "Check: with $20$ m of fence, is a $2$ m wide pen $8$ m long or $18$ m long?",
      "检验：用 $20$ m 篱笆，宽 $2$ m 的围栏长是 $8$ m 还是 $18$ m？",
    ],
    [
      "In this lesson we write every length of a rectangle in terms of one variable, multiply them into an area function, and evaluate it.",
      "本课我们用一个变量表示长方形的每个长度，把它们相乘写成面积函数，再求函数值。",
    ],
  ],
);

// ---------------------------------------------------------------------------
// Inscribed shapes

/** on is the point at distance r from the origin in direction d degrees. */
const on = (d: number, r: number): Point => [r * Math.cos((d * Math.PI) / 180), r * Math.sin((d * Math.PI) / 180)];

/** circleAt draws a circle of radius r about the origin. */
const circleAt = (r: number): Mark => ({ kind: "polygon", points: Array.from({ length: 96 }, (_, i) => on(i * 3.75, r)) });

/** equilateralInCircleFigure shows an equilateral triangle inscribed in a circle, with the radius to the top vertex and the height through the center. */
const equilateralInCircleFigure: Figure = (() => {
  const [a, b, c] = [on(90, 3), on(210, 3), on(330, 3)];
  const m: Point = [0, -1.5];
  return {
    svg: sketch([
      circleAt(3),
      { kind: "polygon", points: [a, b, c] },
      { kind: "segment", a: [0, 0], b: m, dashed: true },
      { kind: "segment", a: [0, 0], b: a, accent: true },
      { kind: "right", vertex: m, from: c, to: a },
      { kind: "dot", at: [0, 0] },
      { kind: "label", at: [0, 0], text: "O", dir: "e" },
      { kind: "label", at: [0, 1.5], text: "r", dir: "w", italic: true },
      { kind: "label", at: [0, -0.75], text: "r/2", dir: "w" },
      { kind: "side", a: c, b: a, text: "s" },
    ]),
    alt: t(
      "An equilateral triangle with side s inscribed in a circle with center O. The radius r runs from O to the top vertex, and the height from that vertex continues through O for another r/2 to the midpoint of the bottom side, so the height is 3r/2.",
      "一个边长为 s 的正三角形内接于圆心为 O 的圆。半径 r 从 O 连到顶端的顶点；从该顶点出发的高经过 O，再延伸 r/2 到底边中点，所以高为 3r/2。",
    ),
  };
})();

/** circleInEquilateralFigure shows the circle inscribed in an equilateral triangle, with its radius to the midpoint of the bottom side. */
const circleInEquilateralFigure: Figure = (() => {
  const [a, b, c] = [on(90, 3), on(210, 3), on(330, 3)];
  const m: Point = [0, -1.5];
  return {
    svg: sketch([
      { kind: "polygon", points: [a, b, c] },
      circleAt(1.5),
      { kind: "segment", a: [0, 0], b: m, accent: true },
      { kind: "segment", a: a, b: [0, 0], dashed: true },
      { kind: "right", vertex: m, from: c, to: a },
      { kind: "dot", at: [0, 0] },
      { kind: "label", at: [0, 0], text: "O", dir: "e" },
      { kind: "label", at: [0, -0.75], text: "r", dir: "w", italic: true },
      { kind: "side", a: b, b: c, text: "s" },
    ]),
    alt: t(
      "A circle inscribed in an equilateral triangle with side s, centered at O. The radius r runs from O straight down to the midpoint of the bottom side, meeting it at a right angle; the dashed rest of the height, from O up to the top vertex, is twice as long.",
      "一个圆内切于边长为 s 的正三角形，圆心为 O。半径 r 从 O 竖直向下连到底边中点，与底边垂直；高的其余部分（从 O 到顶端顶点，虚线）是它的两倍长。",
    ),
  };
})();

/** triangleOnDiameterFigure shows a triangle inscribed in a circle with side AB a diameter and the right angle at C. */
const triangleOnDiameterFigure: Figure = (() => {
  const [a, b, c] = [on(180, 3), on(0, 3), on(65, 3)];
  return {
    svg: sketch([
      circleAt(3),
      { kind: "polygon", points: [a, b, c] },
      { kind: "right", vertex: c, from: a, to: b },
      { kind: "segment", a: c, b: [c[0], 0], dashed: true },
      { kind: "dot", at: [0, 0] },
      { kind: "label", at: a, text: "A", dir: "w" },
      { kind: "label", at: b, text: "B", dir: "e" },
      { kind: "label", at: c, text: "C", dir: "n" },
      { kind: "label", at: [c[0], c[1] / 2], text: "h", dir: "e", italic: true },
    ]),
    alt: t(
      "Triangle ABC inscribed in a circle with AB a diameter through the center. The angle at C is a right angle, and a dashed height h drops from C to AB.",
      "△ABC 内接于圆，AB 是过圆心的直径。C 处的角是直角，从 C 到 AB 的虚线是高 h。",
    ),
  };
})();

/** equilateralTrianglesInscribedInCircles relates the side and area of an inscribed equilateral triangle to the radius. */
export const equilateralTrianglesInscribedInCircles = topic(
  "equilateral-triangles-inscribed-in-circles",
  t("Equilateral Triangles Inscribed in Circles", "圆的内接正三角形"),
  t(
    "Relate the side length and area of an equilateral triangle to the radius of the circle through its vertices.",
    "建立正三角形的边长、面积与其外接圆半径之间的关系。",
  ),
  ["squares-inscribed-in-circles", "area-of-equilateral-triangles", "medians-and-centroids"],
  ["HSG.C.A.3", "HSG.CO.D.13"],
  [
    kp(
      "side-from-the-radius",
      t("The side from the radius", "由半径求边长"),
      t(
        "The center of the circle is the centroid of the inscribed equilateral triangle, which lies two thirds of the way down each height. So the radius $r$ is two thirds of the height, the height is $\\frac{3r}{2}$, and the side is $s = r\\sqrt{3}$.\n\n> **Watch out.** The radius runs from the center to a vertex, so it is two thirds of the height, not half of it. And the side is $r\\sqrt{3}$, not the diameter $2r$ and not $r\\sqrt{2}$, which belongs to a square.",
        "圆心就是内接正三角形的重心，位于每条高从顶点往下三分之二处。所以半径 $r$ 是高的三分之二，高为 $\\frac{3r}{2}$，边长为 $s = r\\sqrt{3}$。\n\n> **注意。** 半径从圆心到顶点，所以它是高的三分之二，而不是一半。边长是 $r\\sqrt{3}$，不是直径 $2r$，也不是属于正方形的 $r\\sqrt{2}$。",
      ),
      (rng) => {
        const r = rng.int(2, 24);
        const back = rng.bool();
        const H = Q.of(3 * r, 2).toLatex();
        return back
          ? worked(
              [
                `An equilateral triangle with sides of length $${radical(r, 3)}$ is inscribed in a circle. What is the radius of the circle?`,
                `一个边长为 $${radical(r, 3)}$ 的正三角形内接于一个圆。这个圆的半径是多少？`,
              ],
              r,
              [
                [
                  ["Recall the side", "回忆边长公式"],
                  [
                    "The side of an equilateral triangle inscribed in a circle of radius $r$ is $r\\sqrt{3}$:",
                    "半径为 $r$ 的圆的内接正三角形边长为 $r\\sqrt{3}$：",
                  ],
                  [`r\\sqrt{3} = ${radical(r, 3)}`],
                ],
                [["Divide by the root", "除以根式"], ["Divide both sides by $\\sqrt{3}$:", "两边同时除以 $\\sqrt{3}$："], [`r = ${r}`]],
              ],
              [
                `With $r = ${r}$ the height is $\\frac{3}{2} \\times ${r} = ${H}$, and a side of $${radical(r, 3)}$ has height $\\frac{\\sqrt{3}}{2} \\times ${radical(r, 3)} = ${H}$.`,
                `当 $r = ${r}$ 时高为 $\\frac{3}{2} \\times ${r} = ${H}$，而边长 $${radical(r, 3)}$ 对应的高为 $\\frac{\\sqrt{3}}{2} \\times ${radical(r, 3)} = ${H}$。`,
              ],
              [
                [
                  3 * r,
                  `This multiplies the side by $\\sqrt{3}$; divide by $\\sqrt{3}$ to undo $r\\sqrt{3}$.`,
                  `这里把边长乘以了 $\\sqrt{3}$；要除以 $\\sqrt{3}$ 才能消去 $r\\sqrt{3}$ 中的根式。`,
                ],
                [
                  Q.of(r, 2),
                  `This halves $${r}$; the side is $r\\sqrt{3}$, so the radius is $${r}$ itself.`,
                  `这里把 $${r}$ 除以了 $2$；边长是 $r\\sqrt{3}$，所以半径就是 $${r}$。`,
                ],
                [2 * r, `This is the diameter, $2r$; the question asks for the radius.`, `这是直径 $2r$；题目问的是半径。`],
              ],
            )
          : surd(
              [
                `An equilateral triangle is inscribed in a circle of radius $${r}$. What is the side length of the triangle, in simplest radical form?`,
                `一个正三角形内接于半径为 $${r}$ 的圆。这个三角形的边长是多少？用最简根式表示。`,
              ],
              [r, 3],
              [
                [
                  ["Find the height", "求高"],
                  [
                    "The center lies two thirds of the way down the height, so the height is $\\frac{3}{2}$ of the radius:",
                    "圆心位于高从顶点往下三分之二处，所以高是半径的 $\\frac{3}{2}$：",
                  ],
                  [`h = \\frac{3}{2} \\times ${r} = ${H}`],
                ],
                [
                  ["Find the side", "求边长"],
                  [
                    "The height of an equilateral triangle is $\\frac{\\sqrt{3}}{2}$ of the side, so divide by that:",
                    "正三角形的高是边长的 $\\frac{\\sqrt{3}}{2}$，所以除以它：",
                  ],
                  [`s = ${H} \\times \\frac{2}{\\sqrt{3}} = ${radical(r, 3)}`],
                ],
              ],
              [
                `The height of a side $${radical(r, 3)}$ is $\\frac{\\sqrt{3}}{2} \\times ${radical(r, 3)} = ${H}$, and two thirds of it is $${r}$, the radius.`,
                `边长 $${radical(r, 3)}$ 对应的高为 $\\frac{\\sqrt{3}}{2} \\times ${radical(r, 3)} = ${H}$，它的三分之二是 $${r}$，正是半径。`,
              ],
              [
                [
                  radical(r, 2),
                  "This uses $r\\sqrt{2}$, the side of a square in the circle; a triangle's side is $r\\sqrt{3}$.",
                  "这里用了 $r\\sqrt{2}$，那是内接正方形的边长；正三角形的边长是 $r\\sqrt{3}$。",
                ],
                [
                  radical(2 * r, 3),
                  `This uses the diameter $${2 * r}$ in place of the radius; the side is $${r}\\sqrt{3}$.`,
                  `这里用直径 $${2 * r}$ 代替了半径；边长是 $${r}\\sqrt{3}$。`,
                ],
                [
                  radical(Q.of(r, 2), 3),
                  "This multiplies the radius by $\\frac{\\sqrt{3}}{2}$, which turns a side into a height; the radius is not a side.",
                  "这里把半径乘以 $\\frac{\\sqrt{3}}{2}$，那是由边长求高的算法；半径不是边长。",
                ],
                [
                  String(2 * r),
                  "This is the diameter; a side of the triangle is shorter than a diameter.",
                  "这是直径；三角形的边比直径短。",
                ],
              ],
            );
      },
      equilateralInCircleFigure,
    ),
    kp(
      "area-from-the-radius",
      t("The area from the radius", "由半径求面积"),
      t(
        "With side $s = r\\sqrt{3}$, the area of the inscribed equilateral triangle is $\\frac{\\sqrt{3}}{4}s^2 = \\frac{\\sqrt{3}}{4} \\cdot 3r^2 = \\frac{3\\sqrt{3}}{4}r^2$. Equivalently, it is half the base times the height $\\frac{3r}{2}$.\n\n> **Watch out.** Square the side, not the radius: $s^2 = 3r^2$. The factor in front is $\\frac{\\sqrt{3}}{4}$, not $\\frac{\\sqrt{3}}{2}$, which gives a height from a side.",
        "由边长 $s = r\\sqrt{3}$，内接正三角形的面积为 $\\frac{\\sqrt{3}}{4}s^2 = \\frac{\\sqrt{3}}{4} \\cdot 3r^2 = \\frac{3\\sqrt{3}}{4}r^2$。也可以用底乘高 $\\frac{3r}{2}$ 再除以 $2$ 求得。\n\n> **注意。** 要把边长平方，而不是把半径平方：$s^2 = 3r^2$。前面的系数是 $\\frac{\\sqrt{3}}{4}$，不是由边长求高用的 $\\frac{\\sqrt{3}}{2}$。",
      ),
      (rng) => {
        const r = rng.int(2, 30);
        const c = Q.of(3 * r * r, 4);
        const H = Q.of(3 * r, 2).toLatex();
        return surd(
          [
            `An equilateral triangle is inscribed in a circle of radius $${r}$. What is the area of the triangle, in simplest radical form?`,
            `一个正三角形内接于半径为 $${r}$ 的圆。这个三角形的面积是多少？用最简根式表示。`,
          ],
          [c, 3],
          [
            [
              ["Find the side", "求边长"],
              ["The side of the inscribed equilateral triangle is $r\\sqrt{3}$:", "内接正三角形的边长为 $r\\sqrt{3}$："],
              [`s = ${radical(r, 3)}`, `s^2 = ${3 * r * r}`],
            ],
            [
              ["Use the area formula", "用面积公式"],
              ["An equilateral triangle has area $\\frac{\\sqrt{3}}{4}s^2$:", "正三角形的面积为 $\\frac{\\sqrt{3}}{4}s^2$："],
              [`\\frac{\\sqrt{3}}{4} \\times ${3 * r * r} = ${radical(c, 3)}`],
            ],
          ],
          [
            `Half the base times the height gives the same: $\\frac{1}{2} \\times ${radical(r, 3)} \\times ${H} = ${radical(c, 3)}$.`,
            `用底乘高的一半也得到同样结果：$\\frac{1}{2} \\times ${radical(r, 3)} \\times ${H} = ${radical(c, 3)}$。`,
          ],
          [
            [
              radical(Q.of(r * r, 4), 3),
              `This squares the radius $${r}$ in place of the side; the side is $${radical(r, 3)}$, so $s^2 = ${3 * r * r}$.`,
              `这里用半径 $${r}$ 代替边长来平方；边长是 $${radical(r, 3)}$，所以 $s^2 = ${3 * r * r}$。`,
            ],
            [
              radical(Q.of(3 * r * r, 2), 3),
              "This uses $\\frac{\\sqrt{3}}{2}s^2$; the area of an equilateral triangle is $\\frac{\\sqrt{3}}{4}s^2$.",
              "这里用了 $\\frac{\\sqrt{3}}{2}s^2$；正三角形的面积是 $\\frac{\\sqrt{3}}{4}s^2$。",
            ],
            [
              radical(c, 2),
              "This has $\\sqrt{2}$ in place of $\\sqrt{3}$; the factor is $\\frac{\\sqrt{3}}{4}$.",
              "这里把 $\\sqrt{3}$ 写成了 $\\sqrt{2}$；系数是 $\\frac{\\sqrt{3}}{4}$。",
            ],
            [
              String(3 * r * r),
              `This is $s^2$ alone; multiply it by $\\frac{\\sqrt{3}}{4}$.`,
              `这只是 $s^2$；还要乘以 $\\frac{\\sqrt{3}}{4}$。`,
            ],
          ],
        );
      },
    ),
  ],
  [
    [
      "A jeweller cuts a triangular gem with three equal sides to sit inside a round setting, each corner just touching the rim.",
      "一位珠宝匠把一颗三边相等的三角形宝石切好，放进圆形的托座里，三个角刚好碰到边缘。",
    ],
    [
      "Check: if the setting has radius $1$ cm, can a side of the gem be as long as $2$ cm, the full diameter?",
      "检验：如果托座半径为 $1$ cm，宝石的一条边能长到 $2$ cm，也就是整条直径吗？",
    ],
    [
      "In this lesson we use the center two thirds of the way down each height to relate the side and area of an inscribed equilateral triangle to the radius.",
      "本课我们利用圆心位于每条高三分之二处这一点，建立内接正三角形的边长、面积与半径之间的关系。",
    ],
  ],
);

/** circlesInscribedInEquilateralTriangles relates the radius of the inscribed circle to the side of an equilateral triangle. */
export const circlesInscribedInEquilateralTriangles = topic(
  "circles-inscribed-in-equilateral-triangles",
  t("Circles Inscribed in Equilateral Triangles", "正三角形的内切圆"),
  t(
    "Relate the radius and area of the circle inscribed in an equilateral triangle to the side of the triangle.",
    "建立正三角形内切圆的半径、面积与三角形边长之间的关系。",
  ),
  ["equilateral-triangles-inscribed-in-circles"],
  ["HSG.C.A.3"],
  [
    kp(
      "inradius-from-the-side",
      t("The radius from the side", "由边长求半径"),
      t(
        "The inscribed circle of an equilateral triangle has the same center as the circumscribed one, the centroid, but its radius reaches only from the center to the middle of a side: one third of the height. With side $s$ the height is $\\frac{\\sqrt{3}}{2}s$, so the radius is $\\frac{\\sqrt{3}}{6}s$, half the circumradius.\n\n> **Watch out.** The inscribed radius reaches a side, not a vertex, so it is one third of the height; two thirds of the height is the radius of the circle through the vertices.",
        "正三角形的内切圆与外接圆圆心相同，都是重心，但内切圆半径只从圆心到边的中点，即高的三分之一。边长为 $s$ 时高为 $\\frac{\\sqrt{3}}{2}s$，所以内切圆半径为 $\\frac{\\sqrt{3}}{6}s$，是外接圆半径的一半。\n\n> **注意。** 内切圆半径到达的是边，不是顶点，所以它是高的三分之一；高的三分之二是过三个顶点的外接圆半径。",
      ),
      (rng) => {
        const k = rng.int(1, 30);
        const s = 6 * k;
        return surd(
          [
            `A circle is inscribed in an equilateral triangle with sides of length $${s}$. What is the radius of the circle, in simplest radical form?`,
            `一个圆内切于边长为 $${s}$ 的正三角形。这个圆的半径是多少？用最简根式表示。`,
          ],
          [k, 3],
          [
            [
              ["Find the height", "求高"],
              [
                "The height of an equilateral triangle is $\\frac{\\sqrt{3}}{2}$ of the side:",
                "正三角形的高是边长的 $\\frac{\\sqrt{3}}{2}$：",
              ],
              [`h = \\frac{\\sqrt{3}}{2} \\times ${s} = ${radical(3 * k, 3)}`],
            ],
            [
              ["Take one third", "取三分之一"],
              ["The center is one third of the way up from a side:", "圆心位于从边往上三分之一处："],
              [`r = \\frac{1}{3} \\times ${radical(3 * k, 3)} = ${radical(k, 3)}`],
            ],
          ],
          [
            `The circumradius is $\\frac{2}{3} \\times ${radical(3 * k, 3)} = ${radical(2 * k, 3)}$, twice $${radical(k, 3)}$, as it should be.`,
            `外接圆半径为 $\\frac{2}{3} \\times ${radical(3 * k, 3)} = ${radical(2 * k, 3)}$，正好是 $${radical(k, 3)}$ 的两倍。`,
          ],
          [
            [
              radical(2 * k, 3),
              "This is two thirds of the height, the radius of the circle through the vertices; the inscribed radius is one third.",
              "这是高的三分之二，即外接圆半径；内切圆半径是高的三分之一。",
            ],
            [radical(3 * k, 3), "This is the whole height; the radius is one third of it.", "这是整条高；半径是它的三分之一。"],
            [
              String(2 * k),
              `This divides the side $${s}$ by $3$; take one third of the height, not of the side.`,
              `这里把边长 $${s}$ 除以 $3$；应取高的三分之一，而不是边长的。`,
            ],
            [
              radical(k, 2),
              "This has $\\sqrt{2}$ in place of $\\sqrt{3}$; the height is $\\frac{\\sqrt{3}}{2}$ of the side.",
              "这里把 $\\sqrt{3}$ 写成了 $\\sqrt{2}$；高是边长的 $\\frac{\\sqrt{3}}{2}$。",
            ],
          ],
        );
      },
      circleInEquilateralFigure,
    ),
    kp(
      "area-of-the-inscribed-circle",
      t("The area of the inscribed circle", "内切圆的面积"),
      t(
        "Once the radius $r = \\frac{\\sqrt{3}}{6}s$ is known, the circle's area is $\\pi r^2 = \\pi \\cdot \\frac{3s^2}{36} = \\frac{\\pi s^2}{12}$. The root disappears when the radius is squared, so the area is a rational multiple of $\\pi$.\n\n> **Watch out.** Square the whole radius, the $6$ in the denominator as well as the root: $\\left(\\frac{\\sqrt{3}}{6}\\right)^2 = \\frac{3}{36} = \\frac{1}{12}$.",
        "求出半径 $r = \\frac{\\sqrt{3}}{6}s$ 后，圆的面积为 $\\pi r^2 = \\pi \\cdot \\frac{3s^2}{36} = \\frac{\\pi s^2}{12}$。半径平方后根号消失，所以面积是 $\\pi$ 的有理数倍。\n\n> **注意。** 要把整个半径平方，分母的 $6$ 和根号都要平方：$\\left(\\frac{\\sqrt{3}}{6}\\right)^2 = \\frac{3}{36} = \\frac{1}{12}$。",
      ),
      (rng) => {
        const s = rng.int(2, 40);
        const c = Q.of(s * s, 12);
        return worked(
          [
            `A circle is inscribed in an equilateral triangle with sides of length $${s}$. The area of the circle is $k\\pi$. What is $k$?`,
            `一个圆内切于边长为 $${s}$ 的正三角形，圆的面积为 $k\\pi$。$k$ 是多少？`,
          ],
          c,
          [
            [
              ["Find the radius", "求半径"],
              [
                "The inscribed radius is one third of the height, $\\frac{\\sqrt{3}}{6}$ of the side:",
                "内切圆半径是高的三分之一，即边长的 $\\frac{\\sqrt{3}}{6}$：",
              ],
              [`r = \\frac{\\sqrt{3}}{6} \\times ${s}`],
            ],
            [
              ["Square the radius", "把半径平方"],
              ["The area is $\\pi r^2$, so square every factor:", "面积为 $\\pi r^2$，所以每个因数都要平方："],
              [`r^2 = \\frac{3 \\times ${s * s}}{36} = ${c.toLatex()}`, `\\pi r^2 = ${c.toLatex()}\\pi`],
            ],
          ],
          [
            `$${c.toLatex()} \\times 12 = ${s * s} = ${s}^2$, matching the area $\\frac{\\pi s^2}{12}$.`,
            `$${c.toLatex()} \\times 12 = ${s * s} = ${s}^2$，与面积 $\\frac{\\pi s^2}{12}$ 相符。`,
          ],
          [
            [
              Q.of(s * s, 3),
              "This uses the radius of the circle through the vertices; the inscribed circle has half that radius.",
              "这里用了过顶点的外接圆半径；内切圆的半径只有它的一半。",
            ],
            [
              Q.of(s * s, 6),
              "This squares $\\frac{\\sqrt{3}}{6}$ wrongly; $\\left(\\frac{\\sqrt{3}}{6}\\right)^2 = \\frac{3}{36} = \\frac{1}{12}$.",
              "这里把 $\\frac{\\sqrt{3}}{6}$ 平方算错了；$\\left(\\frac{\\sqrt{3}}{6}\\right)^2 = \\frac{3}{36} = \\frac{1}{12}$。",
            ],
            [
              Q.of(s * s, 36),
              "This takes the radius as $\\frac{s}{6}$, leaving out the $\\sqrt{3}$; squaring it gives a factor of $3$.",
              "这里把半径当成了 $\\frac{s}{6}$，漏掉了 $\\sqrt{3}$；把它平方会多出因数 $3$。",
            ],
            [
              Q.of(s * s, 4),
              "This takes the radius as half the side; it is $\\frac{\\sqrt{3}}{6}$ of the side.",
              "这里把半径当成了边长的一半；半径是边长的 $\\frac{\\sqrt{3}}{6}$。",
            ],
          ],
        );
      },
    ),
  ],
  [
    [
      "A sign maker paints a round logo inside a triangular road sign with three equal sides, so that the circle touches each edge of the triangle once.",
      "一位招牌师傅在一块三边相等的三角形路牌里画一个圆形标志，让圆与三角形的每条边各相切一次。",
    ],
    [
      "Check: is the circle's radius the distance from the center to a corner, or to the middle of an edge?",
      "检验：圆的半径是从圆心到角的距离，还是到边中点的距离？",
    ],
    [
      "In this lesson we find the radius of the circle inscribed in an equilateral triangle as one third of the height, and from it the circle's area.",
      "本课我们求出正三角形内切圆的半径，即高的三分之一，再由它求出圆的面积。",
    ],
  ],
);

/** areasOfInscribedTriangles finds areas of triangles inscribed in circles with a side along a diameter. */
export const areasOfInscribedTriangles = topic(
  "areas-of-inscribed-triangles",
  t("Areas of Inscribed Triangles", "内接三角形的面积"),
  t(
    "Find areas of triangles inscribed in a circle, using the right angle opposite a diameter.",
    "利用直径所对的角是直角，求圆的内接三角形的面积。",
  ),
  ["angles-in-inscribed-right-triangles", "areas-of-triangles"],
  ["HSG.C.A.2"],
  [
    kp(
      "triangle-on-a-diameter",
      t("A triangle on a diameter", "以直径为边的三角形"),
      t(
        "If one side of an inscribed triangle is a diameter, the angle opposite it is a right angle. The diameter is then the hypotenuse, so the Pythagorean theorem gives the missing leg, and the area is half the product of the two legs.\n\n> **Watch out.** The diameter is the hypotenuse, not a leg, so it is not the base for the height $AC$. Double the given radius to get the diameter before using the Pythagorean theorem.",
        "如果内接三角形的一边是直径，那么它所对的角是直角。直径就是斜边，于是可以用勾股定理求出另一条直角边，面积等于两条直角边乘积的一半。\n\n> **注意。** 直径是斜边，不是直角边，所以它不能和 $AC$ 搭配当底和高。用勾股定理之前，先把已知的半径乘以 $2$ 得到直径。",
      ),
      (rng) => {
        const [a, b, c] = rng.pick(triples);
        const k = rng.int(1, 4);
        const [p, q] = rng.bool() ? [a * k, b * k] : [b * k, a * k];
        const d = c * k;
        const r = Q.of(d, 2);
        const area = Q.of(p * q, 2).toLatex();
        return worked(
          [
            `Triangle $ABC$ is inscribed in a circle of radius $${r.toLatex()}$, and $AB$ is a diameter. If $AC = ${p}$, what is the area of triangle $ABC$?`,
            `$\\triangle ABC$ 内接于半径为 $${r.toLatex()}$ 的圆，$AB$ 是直径。若 $AC = ${p}$，则 $\\triangle ABC$ 的面积是多少？`,
          ],
          Q.of(p * q, 2),
          [
            [
              ["Find the right angle", "找直角"],
              [
                "$AB$ is a diameter, so the angle at $C$ is a right angle and $AB$ is the hypotenuse:",
                "$AB$ 是直径，所以 $C$ 处是直角，$AB$ 是斜边：",
              ],
              [`AB = 2 \\times ${r.toLatex()} = ${d}`],
            ],
            [
              ["Find the other leg", "求另一条直角边"],
              ["Use the Pythagorean theorem:", "用勾股定理："],
              [`BC = \\sqrt{${d}^2 - ${p}^2} = \\sqrt{${d * d - p * p}} = ${q}`],
            ],
            [
              ["Find the area", "求面积"],
              ["The legs are the base and the height:", "两条直角边就是底和高："],
              [`\\frac{1}{2} \\times ${p} \\times ${q} = ${area}`],
            ],
          ],
          [`$${p}^2 + ${q}^2 = ${p * p} + ${q * q} = ${d * d} = ${d}^2$.`, `$${p}^2 + ${q}^2 = ${p * p} + ${q * q} = ${d * d} = ${d}^2$。`],
          [
            [
              Q.of(p * d, 2),
              `This uses the diameter $${d}$ as a leg; it is the hypotenuse, so find $BC$ first.`,
              `这里把直径 $${d}$ 当成了直角边；它是斜边，要先求出 $BC$。`,
            ],
            [
              Q.of(p * q),
              `This is $${p} \\times ${q}$ without the $\\frac{1}{2}$; a triangle is half the rectangle.`,
              `这是没有乘 $\\frac{1}{2}$ 的 $${p} \\times ${q}$；三角形是长方形的一半。`,
            ],
            [
              r.mul(Q.of(p)),
              `This multiplies $AC$ by the radius $${r.toLatex()}$; the other leg is $BC = ${q}$, not a radius.`,
              `这里用了半径 $${r.toLatex()}$；另一条直角边是 $BC = ${q}$，不是半径。`,
            ],
          ],
        );
      },
      triangleOnDiameterFigure,
    ),
    kp(
      "greatest-inscribed-triangle-on-a-diameter",
      t("The height above a diameter", "直径上方的高"),
      t(
        "A triangle with a diameter of length $2r$ as its base has area $\\frac{1}{2} \\cdot 2r \\cdot h = rh$, where $h$ is the distance of the third vertex from the diameter. That distance is at most $r$, reached when the third vertex is halfway around, so the largest such triangle has area $r^2$.\n\n> **Watch out.** The base is the whole diameter $2r$, not the radius, and the area still needs its $\\frac{1}{2}$. The greatest height is the radius $r$, not the diameter.",
        "以长为 $2r$ 的直径为底的三角形，面积为 $\\frac{1}{2} \\cdot 2r \\cdot h = rh$，其中 $h$ 是第三个顶点到直径的距离。这个距离最大为 $r$，此时第三个顶点在半圆的正中，所以这样的三角形面积最大为 $r^2$。\n\n> **注意。** 底是整条直径 $2r$，不是半径，面积仍然要乘 $\\frac{1}{2}$。高最大是半径 $r$，不是直径。",
      ),
      (rng) => {
        const r = rng.int(3, 15);
        const max = rng.bool();
        const h = rng.int(1, r - 1);
        const H = max ? r : h;
        return worked(
          max
            ? [
                `Triangle $PQR$ is inscribed in a circle of radius $${r}$, with $PQ$ a diameter. What is the greatest possible area of triangle $PQR$?`,
                `$\\triangle PQR$ 内接于半径为 $${r}$ 的圆，$PQ$ 是直径。$\\triangle PQR$ 的面积最大可能是多少？`,
              ]
            : [
                `Triangle $PQR$ is inscribed in a circle of radius $${r}$, with $PQ$ a diameter. Point $R$ is $${h}$ units from the line $PQ$. What is the area of triangle $PQR$?`,
                `$\\triangle PQR$ 内接于半径为 $${r}$ 的圆，$PQ$ 是直径。点 $R$ 到直线 $PQ$ 的距离为 $${h}$。$\\triangle PQR$ 的面积是多少？`,
              ],
          max ? r * r : r * h,
          [
            [["Find the base", "求底"], ["The base is the diameter:", "底是直径："], [`PQ = 2 \\times ${r} = ${2 * r}`]],
            [
              ["Find the height", "求高"],
              max
                ? [
                    "$R$ is farthest from $PQ$ halfway around the circle, one radius away:",
                    "$R$ 在半圆正中时离 $PQ$ 最远，距离为一个半径：",
                  ]
                : ["The height is the distance from $R$ to $PQ$:", "高是 $R$ 到 $PQ$ 的距离："],
              [`h = ${H}`],
            ],
            [
              ["Find the area", "求面积"],
              ["Half the base times the height:", "底乘高的一半："],
              [`\\frac{1}{2} \\times ${2 * r} \\times ${H} = ${r * H}`],
            ],
          ],
          [
            `The area is $rh = ${r} \\times ${H} = ${r * H}$, as the formula says.`,
            `面积为 $rh = ${r} \\times ${H} = ${r * H}$，与公式相符。`,
          ],
          max
            ? [
                [
                  2 * r * r,
                  "This leaves out the $\\frac{1}{2}$ of the triangle area formula.",
                  "这里漏掉了三角形面积公式中的 $\\frac{1}{2}$。",
                ],
                [
                  Q.of(r * r, 2),
                  `This uses the radius $${r}$ as the base; the base is the diameter, $${2 * r}$.`,
                  `这里把半径 $${r}$ 当成了底；底是直径 $${2 * r}$。`,
                ],
                [
                  4 * r * r,
                  `This takes the height as the diameter and drops the $\\frac{1}{2}$; the greatest height is the radius $${r}$.`,
                  `这里把高当成了直径，还漏掉了 $\\frac{1}{2}$；高最大是半径 $${r}$。`,
                ],
              ]
            : [
                [
                  2 * r * h,
                  "This leaves out the $\\frac{1}{2}$ of the triangle area formula.",
                  "这里漏掉了三角形面积公式中的 $\\frac{1}{2}$。",
                ],
                [
                  Q.of(r * h, 2),
                  `This uses the radius $${r}$ as the base; the base is the diameter, $${2 * r}$.`,
                  `这里把半径 $${r}$ 当成了底；底是直径 $${2 * r}$。`,
                ],
                [
                  r * r,
                  `This is the greatest possible area, with height $${r}$; here the height is $${h}$.`,
                  `这是高为 $${r}$ 时的最大面积；本题的高是 $${h}$。`,
                ],
              ],
        );
      },
    ),
  ],
  [
    [
      "A designer stretches a triangular sail inside a round frame: one edge runs straight across the middle of the circle, and the third corner is tied to the rim.",
      "一位设计师在圆形框架里绷一面三角形的帆：一条边正好穿过圆心横贯整个圆，第三个角系在边框上。",
    ],
    [
      "Check: where on the rim should the third corner go to make the sail as large as possible, and how high is it then?",
      "检验：第三个角系在边框的哪个位置，帆的面积最大？这时它有多高？",
    ],
    [
      "In this lesson we use the right angle opposite a diameter to find areas of inscribed triangles, and find the greatest such area.",
      "本课我们利用直径所对的角是直角求内接三角形的面积，并求出这种三角形的最大面积。",
    ],
  ],
);

// ---------------------------------------------------------------------------
// Solids

/** constructingFunctionsRepresentingPropertiesOfRectangularSolids writes volumes and surface areas of boxes as functions. */
export const constructingFunctionsRepresentingPropertiesOfRectangularSolids = topic(
  "constructing-functions-representing-properties-of-rectangular-solids",
  t("Constructing Functions Representing Properties of Rectangular Solids", "构造表示长方体性质的函数"),
  t(
    "Write the volume or surface area of a rectangular box described in words as a function of one length.",
    "把文字描述的长方体的体积或表面积写成某一长度的函数。",
  ),
  ["surface-areas-of-rectangular-solids", "constructing-functions-representing-properties-of-2d-shapes"],
  ["HSF.BF.A.1"],
  [
    kp(
      "volume-of-an-open-box",
      t("The volume of a folded box", "折叠盒子的体积"),
      t(
        "Cutting a square of side $x$ from each corner of an $a$ by $b$ sheet and folding up the sides makes an open box. Each cut takes $x$ off both ends of a side, so the base is $(a - 2x)$ by $(b - 2x)$ and the height is $x$: $V(x) = x(a - 2x)(b - 2x)$.\n\n> **Watch out.** Each side loses a square at both of its ends, so subtract $2x$, not $x$. And the box's height is the cut $x$: the base area alone is not a volume.",
        "从 $a \\times b$ 的纸板四个角各剪去边长为 $x$ 的正方形，再把四边折起，就做成一个无盖盒子。每条边的两端各被剪去 $x$，所以底面为 $(a - 2x)$ 乘 $(b - 2x)$，高为 $x$：$V(x) = x(a - 2x)(b - 2x)$。\n\n> **注意。** 每条边的两端都剪去了一个正方形，所以要减去 $2x$，而不是 $x$。盒子的高就是剪去的 $x$：只有底面积还不是体积。",
      ),
      (rng) => {
        const a = rng.int(8, 30);
        const b = rng.int(8, 30);
        const x = rng.int(1, Math.floor(Math.min(a, b) / 2) - 1);
        const value = x * (a - 2 * x) * (b - 2 * x);
        const [A, B] = [a - 2 * x, b - 2 * x];
        return worked(
          [
            `An open box is made from a $${a}$ cm by $${b}$ cm sheet of cardboard by cutting a square of side $x$ cm from each corner and folding up the sides. The volume of the box is $V(x)$ cubic centimeters. What is $V(${x})$?`,
            `用一张 $${a}$ cm 乘 $${b}$ cm 的纸板，从四个角各剪去边长 $x$ cm 的正方形，再把四边折起，做成一个无盖盒子。盒子的体积为 $V(x)$ 立方厘米。$V(${x})$ 是多少？`,
          ],
          value,
          [
            [
              ["Write the function", "写出函数"],
              [
                "Each side loses $x$ at both ends, and the folded flaps make the height $x$:",
                "每条边两端各剪去 $x$，折起的部分使高为 $x$：",
              ],
              [`V(x) = x(${a} - 2x)(${b} - 2x)`],
            ],
            [
              ["Evaluate", "代入求值"],
              [`Substitute $x = ${x}$:`, `代入 $x = ${x}$：`],
              [`V(${x}) = ${x} \\times ${A} \\times ${B} = ${value}`],
            ],
          ],
          [
            `The flaps fold up from a $${A}$ by $${B}$ base: $${A} + 2 \\times ${x} = ${a}$ and $${B} + 2 \\times ${x} = ${b}$, the sheet's sides.`,
            `折起的边围着 $${A}$ 乘 $${B}$ 的底面：$${A} + 2 \\times ${x} = ${a}$，$${B} + 2 \\times ${x} = ${b}$，正是纸板的边长。`,
          ],
          [
            [
              x * (a - x) * (b - x),
              `This subtracts $x$ only once from each side; a square comes off both ends, so subtract $${2 * x}$.`,
              `这里每条边只减了一次 $x$；两端都剪去了正方形，应减去 $${2 * x}$。`,
            ],
            [
              A * B,
              `This is the base area, $${A} \\times ${B}$; multiply by the height $${x}$ for the volume.`,
              `这是底面积 $${A} \\times ${B}$；还要乘以高 $${x}$ 才是体积。`,
            ],
            [
              x * a * b,
              `This uses the whole sheet as the base; cutting the corners shortens each side by $${2 * x}$.`,
              `这里把整张纸板当成了底面；剪去四角后每条边都短了 $${2 * x}$。`,
            ],
          ],
        );
      },
    ),
    kp(
      "surface-area-as-a-function",
      t("Surface area as a function", "表面积作为函数"),
      t(
        "A rectangular box with length $l$, width $w$ and height $h$ has surface area $2lw + 2lh + 2wh$, one pair of faces for each pair of dimensions. Write each dimension in terms of one variable from the description, then substitute and simplify.\n\n> **Watch out.** A closed box has six faces in three matching pairs, so every product appears twice. Surface area adds face areas; multiplying all three dimensions gives the volume instead.",
        "长、宽、高分别为 $l$、$w$、$h$ 的长方体，表面积为 $2lw + 2lh + 2wh$，每两个尺寸对应一对面。先根据描述用一个变量表示每个尺寸，再代入并化简。\n\n> **注意。** 有盖的盒子有六个面，两两相同组成三对，所以每个乘积都要算两次。表面积是把各面面积相加；把三个尺寸相乘得到的是体积。",
      ),
      (rng) => {
        const p = rng.int(2, 4);
        const h = rng.int(1, 9);
        const answer = `${2 * p}x^2 + ${2 * h * (p + 1)}x`;
        return expressionProblem({
          prompt: t(
            `A closed rectangular box has width $x$, length $${p}x$ and height $${h}$. Write its surface area $S(x)$.`,
            `一个有盖的长方体盒子宽为 $x$、长为 $${p}x$、高为 $${h}$。写出它的表面积 $S(x)$。`,
          ),
          answer,
          prefix: "S(x) =",
          mistakes: [
            {
              response: `${p}x^2 + ${h * (p + 1)}x`,
              why: t(
                "This counts one face of each pair; a closed box has two of each, so double every term.",
                "这里每对面只算了一个；有盖的盒子每种面各有两个，每一项都要乘以 $2$。",
              ),
            },
            {
              response: `${p * h}x^2`,
              why: t(
                "This multiplies length, width and height, which gives the volume; surface area adds the areas of the faces.",
                "这里把长、宽、高相乘，得到的是体积；表面积是把各面的面积相加。",
              ),
            },
            {
              response: `${2 * p}x^2 + ${2 * h * p}x`,
              why: t(
                `This leaves out the two $x$ by $${h}$ end faces, worth $${2 * h}x$.`,
                `这里漏掉了两个 $x$ 乘 $${h}$ 的侧面，共 $${2 * h}x$。`,
              ),
            },
            {
              response: `${2 * p}x^2 + ${h * (p + 1)}x`,
              why: t(
                `This doubles the top and bottom but counts each side face once; the side faces give $${2 * h * (p + 1)}x$.`,
                `这里上下两个面算了两次，但每个侧面只算了一次；侧面共 $${2 * h * (p + 1)}x$。`,
              ),
            },
          ],
          solution: walkThrough(
            [
              [
                ["List the pairs of faces", "列出三对面"],
                ["Top and bottom, front and back, and the two ends:", "上下两面、前后两面和左右两面："],
                [`2(${p}x)(x) = ${2 * p}x^2`, `2(${p}x)(${h}) = ${2 * p * h}x`, `2(x)(${h}) = ${2 * h}x`],
              ],
              [
                ["Add them", "相加"],
                ["Combine the like terms:", "合并同类项："],
                [`S(x) = ${2 * p}x^2 + ${2 * p * h}x + ${2 * h}x = ${answer}`],
              ],
            ],
            [
              `At $x = 1$ the box is $${p}$ by $1$ by $${h}$, with surface area $2(${p} + ${p * h} + ${h}) = ${2 * p + 2 * h * (p + 1)}$, and $${2 * p} + ${2 * h * (p + 1)} = ${2 * p + 2 * h * (p + 1)}$.`,
              `当 $x = 1$ 时盒子为 $${p}$ 乘 $1$ 乘 $${h}$，表面积为 $2(${p} + ${p * h} + ${h}) = ${2 * p + 2 * h * (p + 1)}$，而 $${2 * p} + ${2 * h * (p + 1)} = ${2 * p + 2 * h * (p + 1)}$。`,
            ],
          ),
        });
      },
    ),
  ],
  [
    [
      "A packaging company folds boxes from flat sheets of cardboard. The volume depends on how big a square is cut from each corner, and the cardboard needed depends on the box's dimensions.",
      "一家包装公司用平整的纸板折盒子。体积取决于每个角剪去的正方形有多大，所需纸板则取决于盒子的尺寸。",
    ],
    [
      "Check: if you cut a $2$ cm square from each corner of a $10$ cm sheet, is the base $8$ cm or $6$ cm across?",
      "检验：如果从 $10$ cm 纸板的每个角剪去 $2$ cm 的正方形，底面的边长是 $8$ cm 还是 $6$ cm？",
    ],
    [
      "In this lesson we write the volume and surface area of a box as functions of one length and evaluate them.",
      "本课我们把盒子的体积和表面积写成某一长度的函数，并求函数值。",
    ],
  ],
);

/** constructingFunctionsRepresentingVolumesOfCylindersConesAndPyramids writes volumes of round and pointed solids as functions. */
export const constructingFunctionsRepresentingVolumesOfCylindersConesAndPyramids = topic(
  "constructing-functions-representing-volumes-of-cylinders-cones-and-pyramids",
  t("Constructing Functions Representing Volumes of Cylinders, Cones, and Pyramids", "构造表示圆柱、圆锥和棱锥体积的函数"),
  t(
    "Write the volume of a cylinder, cone or pyramid whose dimensions are related as a function of one length.",
    "当圆柱、圆锥或棱锥的尺寸相互关联时，把体积写成某一长度的函数。",
  ),
  ["volumes-of-right-cones"],
  ["HSG.GMD.A.3", "HSF.BF.A.1"],
  [
    kp(
      "volume-functions-with-pi",
      t("Volume functions of round solids", "圆形立体的体积函数"),
      t(
        "If a cylinder's or cone's height is a multiple of its radius, $h = cr$, substitute into the volume formula to get a function of $r$ alone: a cylinder gives $\\pi r^2 (cr) = c\\pi r^3$ and a cone gives $\\frac{1}{3}\\pi r^2 (cr) = \\frac{c}{3}\\pi r^3$.\n\n> **Watch out.** If the height is given as a multiple of the diameter, the diameter is $2r$, so the height is twice that multiple of $r$. Only the cone takes the factor $\\frac{1}{3}$, and only the radius is squared.",
        "如果圆柱或圆锥的高是半径的倍数 $h = cr$，把它代入体积公式，就得到只含 $r$ 的函数：圆柱为 $\\pi r^2 (cr) = c\\pi r^3$，圆锥为 $\\frac{1}{3}\\pi r^2 (cr) = \\frac{c}{3}\\pi r^3$。\n\n> **注意。** 如果高是直径的倍数，直径是 $2r$，所以高是 $r$ 的两倍那么多倍。只有圆锥才乘 $\\frac{1}{3}$，而且只有半径要平方。",
      ),
      (rng) => {
        const c = rng.int(2, 12);
        const cone = rng.bool();
        const diameter = rng.bool();
        const hc = diameter ? 2 * c : c;
        const value = cone ? Q.of(hc, 3) : Q.of(hc);
        const third = cone ? "\\frac{1}{3}" : "";
        return worked(
          [
            `The height of a ${cone ? "cone" : "cylinder"} is $${c}$ times its ${diameter ? "diameter" : "radius"}, and its radius is $r$. Its volume can be written as $V(r) = k\\pi r^3$. What is $k$?`,
            `一个${cone ? "圆锥" : "圆柱"}的高是其${diameter ? "直径" : "半径"}的 $${c}$ 倍，半径为 $r$。它的体积可写成 $V(r) = k\\pi r^3$。$k$ 是多少？`,
          ],
          value,
          [
            [
              ["Write the height", "写出高"],
              diameter
                ? [`The diameter is $2r$, so the height is $${c}$ times $2r$:`, `直径为 $2r$，所以高是 $2r$ 的 $${c}$ 倍：`]
                : [`The height is $${c}$ times the radius:`, `高是半径的 $${c}$ 倍：`],
              [`h = ${hc}r`],
            ],
            [
              ["Substitute into the volume", "代入体积公式"],
              [
                cone ? "A cone has volume $\\frac{1}{3}\\pi r^2 h$:" : "A cylinder has volume $\\pi r^2 h$:",
                cone ? "圆锥的体积为 $\\frac{1}{3}\\pi r^2 h$：" : "圆柱的体积为 $\\pi r^2 h$：",
              ],
              [`V(r) = ${third}\\pi r^2 (${hc}r) = ${value.toLatex()}\\pi r^3`],
            ],
          ],
          [
            `At $r = 1$ the height is $${hc}$, and the volume ${cone ? `$\\frac{1}{3}\\pi \\times 1 \\times ${hc}$` : `$\\pi \\times 1 \\times ${hc}$`} is $${value.toLatex()}\\pi$.`,
            `当 $r = 1$ 时高为 $${hc}$，体积 ${cone ? `$\\frac{1}{3}\\pi \\times 1 \\times ${hc}$` : `$\\pi \\times 1 \\times ${hc}$`} 等于 $${value.toLatex()}\\pi$。`,
          ],
          [
            cone
              ? [
                  Q.of(hc),
                  "This leaves out the $\\frac{1}{3}$; a cone holds one third of a cylinder.",
                  "这里漏掉了 $\\frac{1}{3}$；圆锥的体积是圆柱的三分之一。",
                ]
              : [
                  Q.of(hc, 3),
                  "This uses the cone's $\\frac{1}{3}$; a cylinder's volume is $\\pi r^2 h$.",
                  "这里用了圆锥的 $\\frac{1}{3}$；圆柱的体积是 $\\pi r^2 h$。",
                ],
            diameter
              ? [
                  Q.of(c, cone ? 3 : 1),
                  `This takes the height as $${c}r$; the diameter is $2r$, so the height is $${hc}r$.`,
                  `这里把高当成了 $${c}r$；直径是 $2r$，所以高是 $${hc}r$。`,
                ]
              : [
                  Q.of(2 * c, cone ? 3 : 1),
                  `This doubles the radius as if it were a diameter; the height is $${c}r$.`,
                  `这里把半径当成直径加倍了；高是 $${c}r$。`,
                ],
            [
              Q.of(hc * hc, cone ? 3 : 1),
              `This squares the height factor $${hc}$; only the radius is squared, so $k$ has $${hc}$ to the first power.`,
              `这里把高的系数 $${hc}$ 平方了；只有半径要平方，$k$ 中的 $${hc}$ 是一次方。`,
            ],
            [
              Q.of(hc, 2),
              `This divides by $2$; ${cone ? "a cone divides by $3$" : "a cylinder has no fraction in front"}.`,
              `这里除以了 $2$；${cone ? "圆锥是除以 $3$" : "圆柱的公式前面没有分数"}。`,
            ],
          ],
        );
      },
    ),
    kp(
      "volume-function-of-a-pyramid",
      t("The volume function of a pyramid", "棱锥的体积函数"),
      t(
        "A pyramid has volume one third of base area times height. If a square pyramid has base side $x$ and a height related to $x$, such as $x + 3$, then $V(x) = \\frac{1}{3}x^2(x + 3)$, and evaluating the function gives the volume for any particular base.\n\n> **Watch out.** The base of a square pyramid has area $x^2$, not $x$, and the $\\frac{1}{3}$ is part of every pyramid's volume. Check whether the height is more or less than the side before you write it.",
        "棱锥的体积等于底面积乘高的三分之一。如果正四棱锥底面边长为 $x$，高与 $x$ 有关，比如 $x + 3$，那么 $V(x) = \\frac{1}{3}x^2(x + 3)$，代入具体的值就得到相应的体积。\n\n> **注意。** 正四棱锥的底面积是 $x^2$，不是 $x$，而且每个棱锥的体积都要乘 $\\frac{1}{3}$。写高的时候要看清是“多”还是“少”。",
      ),
      (rng) => {
        const d = rng.nonZero(-2, 9);
        const x = rng.int(3, 12);
        if (x + d <= 0 || ((x * x * (x + d)) % 3 !== 0 && rng.bool(0.6)))
          return constructingFunctionsRepresentingVolumesOfCylindersConesAndPyramids.knowledgePoints[1]!.generate(rng);
        const value = Q.of(x * x * (x + d), 3);
        return worked(
          [
            `A square pyramid has base side $x$ meters, and its height is $${Math.abs(d)}$ meters ${d > 0 ? "more" : "less"} than its base side. The volume is $V(x)$ cubic meters. What is $V(${x})$?`,
            `一个正四棱锥底面边长为 $x$ 米，高比底面边长${d > 0 ? "多" : "少"} $${Math.abs(d)}$ 米。体积为 $V(x)$ 立方米。$V(${x})$ 是多少？`,
          ],
          value,
          [
            [
              ["Write the function", "写出函数"],
              [
                `The base area is $x^2$ and the height is $${linear(1, d)}$; a pyramid takes one third:`,
                `底面积为 $x^2$，高为 $${linear(1, d)}$；棱锥要乘三分之一：`,
              ],
              [`V(x) = \\frac{1}{3}x^2(${linear(1, d)})`],
            ],
            [
              ["Evaluate", "代入求值"],
              [`Substitute $x = ${x}$:`, `代入 $x = ${x}$：`],
              [`V(${x}) = \\frac{1}{3} \\times ${x * x} \\times ${x + d} = ${value.toLatex()}`],
            ],
          ],
          [
            `A prism on the same base with the same height holds $${x * x} \\times ${x + d} = ${x * x * (x + d)}$, three times $${value.toLatex()}$.`,
            `同底等高的棱柱体积为 $${x * x} \\times ${x + d} = ${x * x * (x + d)}$，正好是 $${value.toLatex()}$ 的三倍。`,
          ],
          [
            [
              Q.of(x * x * (x + d)),
              "This leaves out the $\\frac{1}{3}$; a pyramid holds one third of the prism on the same base.",
              "这里漏掉了 $\\frac{1}{3}$；棱锥的体积是同底等高棱柱的三分之一。",
            ],
            [
              Q.of(x * x * (x - d), 3),
              `This uses a height $${Math.abs(d)}$ ${d > 0 ? "less" : "more"} than the side; it is $${Math.abs(d)}$ ${d > 0 ? "more" : "less"}, $${x + d}$.`,
              `这里用的高比边长${d > 0 ? "少" : "多"} $${Math.abs(d)}$；实际是${d > 0 ? "多" : "少"} $${Math.abs(d)}$，即 $${x + d}$。`,
            ],
            [
              Q.of(x * (x + d), 3),
              `This uses the side $${x}$ as the base area; a square base has area $${x}^2 = ${x * x}$.`,
              `这里把边长 $${x}$ 当成了底面积；正方形底面的面积是 $${x}^2 = ${x * x}$。`,
            ],
          ],
        );
      },
    ),
  ],
  [
    [
      "A candle maker pours wax into cone-shaped and pyramid-shaped moulds whose heights are tied to their widths, so one measurement fixes the whole mould.",
      "一位蜡烛匠把蜡倒进圆锥形和棱锥形的模具里，模具的高与宽是关联的，所以量一个尺寸就能确定整个模具。",
    ],
    [
      "Check: if a cone is as tall as its diameter and its radius is $1$, is its height $1$ or $2$?",
      "检验：如果一个圆锥的高等于它的直径，半径为 $1$，它的高是 $1$ 还是 $2$？",
    ],
    [
      "In this lesson we write every dimension of a cylinder, cone or pyramid in terms of one length and substitute into the volume formula.",
      "本课我们用一个长度表示圆柱、圆锥或棱锥的每个尺寸，再代入体积公式。",
    ],
  ],
);

/** compositeSolids finds volumes of solids made of simpler solids joined or removed. */
export const compositeSolids = topic(
  "composite-solids",
  t("Composite Solids", "组合体"),
  t(
    "Find the volume of a solid made by joining simpler solids or by removing one from another.",
    "求由简单立体拼接或挖去而成的组合体的体积。",
  ),
  ["volumes-of-spheres", "volumes-of-right-cones"],
  ["HSG.GMD.A.3", "7.G.B.6"],
  [
    kp(
      "joined-round-solids",
      t("Round solids joined together", "拼接的圆形立体"),
      t(
        "The volume of a solid made of pieces joined together is the sum of the volumes of the pieces. A cylinder topped by a hemisphere of the same radius has volume $\\pi r^2 h + \\frac{2}{3}\\pi r^3$; a cone on top adds $\\frac{1}{3}\\pi r^2 h$. Keep answers as multiples of $\\pi$.\n\n> **Watch out.** A hemisphere is half a sphere, $\\frac{2}{3}\\pi r^3$, not $\\frac{4}{3}\\pi r^3$, and a cone keeps its $\\frac{1}{3}$. Add every piece: leaving out the top leaves only the cylinder.",
        "由几部分拼成的立体，体积等于各部分体积之和。顶部加一个同半径半球的圆柱，体积为 $\\pi r^2 h + \\frac{2}{3}\\pi r^3$；顶部加一个圆锥则加上 $\\frac{1}{3}\\pi r^2 h$。答案保留为 $\\pi$ 的倍数。\n\n> **注意。** 半球是半个球，体积为 $\\frac{2}{3}\\pi r^3$，不是 $\\frac{4}{3}\\pi r^3$；圆锥要保留 $\\frac{1}{3}$。每一部分都要加上：漏掉顶部就只剩圆柱了。",
      ),
      (rng) => {
        const r = rng.pick([3, 6, 9, 3, 6]);
        const h = rng.int(2, 12);
        const top = rng.pick(["hemisphere", "cone"] as const);
        const ht = rng.int(2, 12);
        const cyl = r * r * h;
        const extra = top === "hemisphere" ? Q.of(2 * r ** 3, 3) : Q.of(r * r * ht, 3);
        const value = extra.add(Q.of(cyl));
        const hemi = top === "hemisphere";
        return worked(
          [
            hemi
              ? `A silo is a cylinder of radius $${r}$ m and height $${h}$ m topped by a hemisphere of the same radius. Its volume is $k\\pi$ cubic meters. What is $k$?`
              : `A solid is a cylinder of radius $${r}$ cm and height $${h}$ cm with a cone of the same radius and height $${ht}$ cm on top. Its volume is $k\\pi$ cubic centimeters. What is $k$?`,
            hemi
              ? `一个筒仓由半径 $${r}$ m、高 $${h}$ m 的圆柱和顶部同半径的半球组成。它的体积为 $k\\pi$ 立方米。$k$ 是多少？`
              : `一个立体由半径 $${r}$ cm、高 $${h}$ cm 的圆柱和顶部同半径、高 $${ht}$ cm 的圆锥组成。它的体积为 $k\\pi$ 立方厘米。$k$ 是多少？`,
          ],
          value,
          [
            [
              ["The cylinder", "圆柱"],
              ["A cylinder has volume $\\pi r^2 h$:", "圆柱的体积为 $\\pi r^2 h$："],
              [`\\pi \\times ${r}^2 \\times ${h} = ${cyl}\\pi`],
            ],
            [
              [hemi ? "The hemisphere" : "The cone", hemi ? "半球" : "圆锥"],
              [
                hemi ? "A hemisphere is half a sphere, $\\frac{2}{3}\\pi r^3$:" : "A cone has volume $\\frac{1}{3}\\pi r^2 h$:",
                hemi ? "半球是半个球，体积为 $\\frac{2}{3}\\pi r^3$：" : "圆锥的体积为 $\\frac{1}{3}\\pi r^2 h$：",
              ],
              [
                hemi
                  ? `\\frac{2}{3}\\pi \\times ${r}^3 = ${extra.toLatex()}\\pi`
                  : `\\frac{1}{3}\\pi \\times ${r}^2 \\times ${ht} = ${extra.toLatex()}\\pi`,
              ],
            ],
            [
              ["Add the pieces", "相加"],
              ["The solid is the two pieces together:", "这个立体由两部分拼成："],
              [`k = ${cyl} + ${extra.toLatex()} = ${value.toLatex()}`],
            ],
          ],
          [
            `$${value.toLatex()} - ${cyl} = ${extra.toLatex()}$, the ${hemi ? "hemisphere" : "cone"} on top.`,
            `$${value.toLatex()} - ${cyl} = ${extra.toLatex()}$，正是顶部${hemi ? "半球" : "圆锥"}的部分。`,
          ],
          hemi
            ? [
                [
                  Q.of(cyl + (4 * r ** 3) / 3),
                  "This adds a whole sphere, $\\frac{4}{3}\\pi r^3$; the top is a hemisphere, half of that.",
                  "这里加了一个整球 $\\frac{4}{3}\\pi r^3$；顶部是半球，只有它的一半。",
                ],
                [Q.of(cyl), "This is the cylinder alone; add the hemisphere on top.", "这只是圆柱；还要加上顶部的半球。"],
                [
                  Q.of(cyl + r ** 3),
                  `This adds $${r}^3$ without the factor $\\frac{2}{3}$; a hemisphere is $\\frac{2}{3}\\pi r^3$.`,
                  `这里加了 $${r}^3$，漏掉了系数 $\\frac{2}{3}$；半球的体积是 $\\frac{2}{3}\\pi r^3$。`,
                ],
              ]
            : [
                [
                  Q.of(cyl + r * r * ht),
                  "This adds the cone without its $\\frac{1}{3}$; a cone holds one third of a cylinder.",
                  "这里加圆锥时漏掉了 $\\frac{1}{3}$；圆锥的体积是圆柱的三分之一。",
                ],
                [Q.of(cyl), "This is the cylinder alone; add the cone on top.", "这只是圆柱；还要加上顶部的圆锥。"],
                [
                  Q.of(r * r * (h + ht), 3),
                  "This treats the whole solid as one cone; only the top piece takes the $\\frac{1}{3}$.",
                  "这里把整个立体当成了一个圆锥；只有顶部那一部分才乘 $\\frac{1}{3}$。",
                ],
              ],
        );
      },
    ),
    kp(
      "solids-with-a-hole",
      t("Solids with a part removed", "挖去一部分的立体"),
      t(
        "When a hole is cut out of a solid, subtract the volume of the hole from the volume of the original solid. For a cube of side $s$ with a cylindrical hole of radius $r$ drilled straight through, the volume left is $s^3 - \\pi r^2 s$, because the hole is as long as the cube.\n\n> **Watch out.** Subtract the volume of the piece removed, a cube's $s^3$, not its face area $s^2$. Cutting out a corner does not shorten every edge of the block.",
        "从立体中挖去一个洞时，用原立体的体积减去洞的体积。一个棱长为 $s$ 的正方体被钻穿一个半径为 $r$ 的圆柱形孔，剩余体积为 $s^3 - \\pi r^2 s$，因为孔的长度与正方体的棱长相同。\n\n> **注意。** 要减去挖掉部分的体积，即正方体的 $s^3$，而不是它一个面的面积 $s^2$。切去一个角并不会让木块的每条棱都变短。",
      ),
      (rng) => {
        const a = rng.int(4, 12);
        const b = rng.int(4, 12);
        const c = rng.int(4, 12);
        const s = rng.int(1, Math.min(a, b, c) - 1);
        const value = a * b * c - s ** 3;
        return worked(
          [
            `A wooden block is a rectangular prism measuring $${a}$ in by $${b}$ in by $${c}$ in. A cube with edges of $${s}$ in is cut out of one corner. What is the volume of the remaining wood, in cubic inches?`,
            `一块木块是 $${a}$ in 乘 $${b}$ in 乘 $${c}$ in 的长方体，从一角切去一个棱长 $${s}$ in 的正方体。剩下木块的体积是多少立方英寸？`,
          ],
          value,
          [
            [
              ["The whole block", "整块木块"],
              ["Multiply the three dimensions:", "把三个尺寸相乘："],
              [`${a} \\times ${b} \\times ${c} = ${a * b * c}`],
            ],
            [
              ["The piece removed", "切去的部分"],
              ["A cube's volume is its edge cubed:", "正方体的体积是棱长的立方："],
              [`${s}^3 = ${s ** 3}`],
            ],
            [
              ["Subtract", "相减"],
              ["Take the removed cube away from the block:", "从木块中减去切掉的正方体："],
              [`${a * b * c} - ${s ** 3} = ${value}`],
            ],
          ],
          [`$${value} + ${s ** 3} = ${a * b * c}$, the whole block.`, `$${value} + ${s ** 3} = ${a * b * c}$，正是整块木块。`],
          [
            [
              a * b * c - s * s,
              `This subtracts $${s}^2$, the area of one face of the cube; its volume is $${s}^3 = ${s ** 3}$.`,
              `这里减去的是 $${s}^2$，即正方体一个面的面积；它的体积是 $${s}^3 = ${s ** 3}$。`,
            ],
            [a * b * c, "This is the whole block; subtract the cube that was cut out.", "这是整块木块；还要减去切掉的正方体。"],
            [
              a * b * c - 3 * s,
              `This subtracts $3 \\times ${s}$; $${s}^3$ means $${s} \\times ${s} \\times ${s}$.`,
              `这里减去的是 $3 \\times ${s}$；$${s}^3$ 是 $${s} \\times ${s} \\times ${s}$。`,
            ],
            [
              (a - s) * (b - s) * (c - s),
              "This shortens every edge of the block by the cube's edge; cutting a corner removes only the small cube.",
              "这里把木块的每条棱都减去了正方体的棱长；切去一个角只去掉那个小正方体。",
            ],
          ],
        );
      },
    ),
  ],
  [
    [
      "A grain silo is a cylinder with a dome on top, and a woodworker cuts a notch out of a block. Each shape is built from simpler solids.",
      "一座粮仓是顶上有圆顶的圆柱，一位木匠从一块木头上切下一个缺口。每个形状都是由更简单的立体组成的。",
    ],
    [
      "Check: should the dome's volume be added to the cylinder's, and the notch's be subtracted from the block's?",
      "检验：圆顶的体积应加到圆柱上，缺口的体积应从木块中减去吗？",
    ],
    [
      "In this lesson we add the volumes of solids joined together and subtract the volume of a part that is removed.",
      "本课我们把拼接在一起的立体体积相加，并减去挖去部分的体积。",
    ],
  ],
);

// ---------------------------------------------------------------------------
// Circles and trigonometry

/** radiusTriangleFigure shows two radii OA and OB with central angle θ and the chord AB, marking the equal radii and the equal base angles. */
const radiusTriangleFigure: Figure = (() => {
  const [a, b] = [on(200, 3), on(320, 3)];
  return {
    svg: sketch([
      circleAt(3),
      { kind: "polygon", points: [[0, 0], a, b] },
      { kind: "ticks", a: [0, 0], b: a, count: 1 },
      { kind: "ticks", a: [0, 0], b: b, count: 1 },
      { kind: "arc", vertex: [0, 0], from: a, to: b, label: "θ", accent: true },
      { kind: "arc", vertex: a, from: b, to: [0, 0] },
      { kind: "arc", vertex: b, from: [0, 0], to: a },
      { kind: "label", at: [0, 0], text: "O", dir: "n" },
      { kind: "label", at: a, text: "A", dir: "sw" },
      { kind: "label", at: b, text: "B", dir: "se" },
    ]),
    alt: t(
      "A circle with center O and points A and B on it. The radii OA and OB are marked equal and form a central angle θ; triangle OAB is isosceles, with equal base angles at A and B.",
      "以 O 为圆心的圆上有点 A、B。半径 OA 与 OB 标记为相等，夹圆心角 θ；△OAB 是等腰三角形，A、B 处的两个底角相等。",
    ),
  };
})();

/** chord120Figure shows a 120° central angle split by the perpendicular from the center into two 30-60-90 triangles. */
const chord120Figure: Figure = (() => {
  const [a, b] = [on(210, 3), on(330, 3)];
  const m: Point = [0, -1.5];
  return {
    svg: sketch([
      circleAt(3),
      { kind: "polygon", points: [[0, 0], a, b] },
      { kind: "segment", a: [0, 0], b: m, dashed: true },
      { kind: "right", vertex: m, from: b, to: [0, 0] },
      { kind: "arc", vertex: [0, 0], from: m, to: b, label: "60°", accent: true },
      { kind: "side", a: [0, 0], b: a, text: "r" },
      { kind: "label", at: [0, -0.75], text: "r/2", dir: "w" },
      { kind: "label", at: [1.3, -1.5], text: "r√3/2", dir: "s" },
      { kind: "label", at: [0, 0], text: "O", dir: "n" },
      { kind: "label", at: a, text: "A", dir: "sw" },
      { kind: "label", at: b, text: "B", dir: "se" },
    ]),
    alt: t(
      "A circle with center O and a chord AB whose central angle is 120°. The perpendicular from O to AB bisects the angle and the chord, making two 30-60-90 triangles with hypotenuse r, short leg r/2 and long leg r√3/2, so AB = r√3.",
      "以 O 为圆心的圆中，弦 AB 所对的圆心角为 120°。从 O 向 AB 作垂线，平分该角和弦，得到两个 30-60-90 三角形：斜边 r，短直角边 r/2，长直角边 r√3/2，所以 AB = r√3。",
    ),
  };
})();

/** isoscelesTrianglesInCircles uses the isosceles triangle formed by two radii and a chord. */
export const isoscelesTrianglesInCircles = topic(
  "isosceles-triangles-in-circles",
  t("Isosceles Triangles in Circles", "圆中的等腰三角形"),
  t(
    "Use the isosceles triangle formed by two radii and a chord to find angles and chord lengths.",
    "利用两条半径与一条弦构成的等腰三角形求角度和弦长。",
  ),
  ["central-angles-and-arcs", "thirty-sixty-ninety-triangles"],
  ["HSG.C.A.2"],
  [
    kp(
      "angles-of-a-radius-triangle",
      t("Angles of a triangle with two radii", "含两条半径的三角形的角"),
      t(
        "Two radii and the chord joining their ends form an isosceles triangle, because the radii are equal. Its base angles, at the chord, are equal, so each is $\\frac{180^\\circ - \\theta}{2}$, where $\\theta$ is the central angle between the radii.\n\n> **Watch out.** The two base angles are equal to each other, not to the central angle. Subtract the central angle from $180^\\circ$ before halving, and going back, subtract both base angles.",
        "两条半径与连接其端点的弦构成等腰三角形，因为两条半径相等。它在弦上的两个底角相等，各为 $\\frac{180^\\circ - \\theta}{2}$，其中 $\\theta$ 是两条半径所夹的圆心角。\n\n> **注意。** 两个底角彼此相等，而不是等于圆心角。要先用 $180^\\circ$ 减去圆心角再除以 $2$；反过来求圆心角时，要减去两个底角。",
      ),
      (rng) => {
        const theta = 2 * rng.int(10, 80);
        const back = rng.bool();
        const base = (180 - theta) / 2;
        const equal: Walk = [
          ["Use the equal radii", "利用相等的半径"],
          [
            "$OA$ and $OB$ are radii, so triangle $OAB$ is isosceles and its base angles are equal:",
            "$OA$ 和 $OB$ 都是半径，所以 $\\triangle OAB$ 是等腰三角形，两个底角相等：",
          ],
          ["\\angle OAB = \\angle OBA"],
        ];
        return back
          ? worked(
              [
                `Points $A$ and $B$ lie on a circle with center $O$, and $\\angle OAB = ${base}^\\circ$. What is the measure of the central angle $\\angle AOB$?`,
                `点 $A$、$B$ 在以 $O$ 为圆心的圆上，$\\angle OAB = ${base}^\\circ$。圆心角 $\\angle AOB$ 的度数是多少？`,
              ],
              theta,
              [
                equal,
                [
                  ["Use the angle sum", "利用内角和"],
                  ["Subtract both base angles from $180^\\circ$:", "用 $180^\\circ$ 减去两个底角："],
                  [`\\angle AOB = 180^\\circ - 2 \\times ${base}^\\circ = ${theta}^\\circ`],
                ],
              ],
              [
                `$${theta}^\\circ + ${base}^\\circ + ${base}^\\circ = 180^\\circ$.`,
                `$${theta}^\\circ + ${base}^\\circ + ${base}^\\circ = 180^\\circ$。`,
              ],
              [
                [
                  180 - base,
                  `This subtracts only one base angle; $\\angle OBA$ is also $${base}^\\circ$.`,
                  `这里只减去了一个底角；$\\angle OBA$ 也是 $${base}^\\circ$。`,
                ],
                [
                  90 - base,
                  `This halves $180^\\circ$ before subtracting; the central angle is $180^\\circ - 2 \\times ${base}^\\circ$.`,
                  `这里先把 $180^\\circ$ 除以了 $2$；圆心角是 $180^\\circ - 2 \\times ${base}^\\circ$。`,
                ],
                [
                  2 * base,
                  "This is the sum of the two base angles; subtract it from $180^\\circ$.",
                  "这是两个底角之和；还要用 $180^\\circ$ 减去它。",
                ],
              ],
              { unit: "°" },
            )
          : worked(
              [
                `Points $A$ and $B$ lie on a circle with center $O$, and the central angle $\\angle AOB = ${theta}^\\circ$. What is the measure of $\\angle OAB$?`,
                `点 $A$、$B$ 在以 $O$ 为圆心的圆上，圆心角 $\\angle AOB = ${theta}^\\circ$。$\\angle OAB$ 的度数是多少？`,
              ],
              base,
              [
                equal,
                [
                  ["Share what is left", "平分剩下的度数"],
                  ["The two equal base angles share what is left of $180^\\circ$:", "两个相等的底角平分 $180^\\circ$ 剩下的部分："],
                  [`\\angle OAB = \\frac{180^\\circ - ${theta}^\\circ}{2} = ${base}^\\circ`],
                ],
              ],
              [
                `$${theta}^\\circ + ${base}^\\circ + ${base}^\\circ = 180^\\circ$.`,
                `$${theta}^\\circ + ${base}^\\circ + ${base}^\\circ = 180^\\circ$。`,
              ],
              [
                [
                  180 - theta,
                  "This is what both base angles share; halve it for one of them.",
                  "这是两个底角共有的度数；除以 $2$ 才是一个底角。",
                ],
                [
                  theta / 2,
                  "This halves the central angle; subtract it from $180^\\circ$ first, then halve.",
                  "这里把圆心角除以了 $2$；应先用 $180^\\circ$ 减去它，再除以 $2$。",
                ],
                [
                  theta,
                  "This is the central angle; the base angles are equal to each other, not to it.",
                  "这是圆心角；两个底角彼此相等，而不是等于圆心角。",
                ],
                [
                  90 + theta / 2,
                  "This adds the central angle to $180^\\circ$; subtract it instead.",
                  "这里把圆心角加到了 $180^\\circ$ 上；应该减去它。",
                ],
              ],
              { unit: "°" },
            );
      },
      radiusTriangleFigure,
    ),
    kp(
      "chord-lengths-from-special-angles",
      t("Chord lengths from special central angles", "特殊圆心角所对的弦长"),
      t(
        "For special central angles the radius triangle has known shape. A $60^\\circ$ angle makes it equilateral, so the chord equals the radius; $90^\\circ$ makes an isosceles right triangle with chord $r\\sqrt{2}$; and $120^\\circ$ splits into two $30$-$60$-$90$ triangles, giving chord $r\\sqrt{3}$.\n\n> **Watch out.** Match the root to the angle: $60^\\circ$ gives $r$, $90^\\circ$ gives $r\\sqrt{2}$ and $120^\\circ$ gives $r\\sqrt{3}$. When you split the triangle in half, double the half chord at the end.",
        "对于特殊的圆心角，半径三角形的形状是已知的。$60^\\circ$ 时它是正三角形，弦长等于半径；$90^\\circ$ 时是等腰直角三角形，弦长为 $r\\sqrt{2}$；$120^\\circ$ 时可以分成两个 $30$-$60$-$90$ 三角形，弦长为 $r\\sqrt{3}$。\n\n> **注意。** 根式要与角相配：$60^\\circ$ 得 $r$，$90^\\circ$ 得 $r\\sqrt{2}$，$120^\\circ$ 得 $r\\sqrt{3}$。把三角形分成两半时，最后要把半条弦乘以 $2$。",
      ),
      (rng) => {
        const r = rng.int(2, 15);
        const [theta, m] = rng.pick([
          [60, 1],
          [90, 2],
          [120, 3],
        ] as const);
        const chord: Record<typeof theta, Pair> = {
          60: ["the $60^\\circ$ chord, $r$", "$60^\\circ$ 所对的弦长 $r$"],
          90: ["the $90^\\circ$ chord, $r\\sqrt{2}$", "$90^\\circ$ 所对的弦长 $r\\sqrt{2}$"],
          120: ["the $120^\\circ$ chord, $r\\sqrt{3}$", "$120^\\circ$ 所对的弦长 $r\\sqrt{3}$"],
        };
        const other = (n: 1 | 2 | 3): Pair => chord[n === 1 ? 60 : n === 2 ? 90 : 120];
        const AB = radical(r, m);
        const walks: Record<typeof theta, readonly Walk[]> = {
          60: [
            [
              ["Find the base angles", "求底角"],
              ["The base angles share what is left of $180^\\circ$:", "两个底角平分 $180^\\circ$ 剩下的部分："],
              ["\\frac{180^\\circ - 60^\\circ}{2} = 60^\\circ"],
            ],
            [
              ["Name the triangle", "判断三角形"],
              [
                "All three angles are $60^\\circ$, so the triangle is equilateral and the chord equals the radius:",
                "三个角都是 $60^\\circ$，所以三角形是正三角形，弦长等于半径：",
              ],
              [`AB = ${r}`],
            ],
          ],
          90: [
            [
              ["Name the triangle", "判断三角形"],
              [
                "The radii meet at a right angle, so they are the legs of an isosceles right triangle:",
                "两条半径成直角，所以它们是等腰直角三角形的两条直角边：",
              ],
              [`OA = OB = ${r}`],
            ],
            [
              ["Use the Pythagorean theorem", "用勾股定理"],
              ["The chord is the hypotenuse:", "弦是斜边："],
              [`AB = \\sqrt{${r}^2 + ${r}^2} = ${AB}`],
            ],
          ],
          120: [
            [
              ["Split the triangle", "把三角形分成两半"],
              [
                "The perpendicular from $O$ halves the angle and the chord, making two $30$-$60$-$90$ triangles with hypotenuse $r$:",
                "从 $O$ 作垂线，平分该角和弦，得到两个斜边为 $r$ 的 $30$-$60$-$90$ 三角形：",
              ],
              [`\\text{half of } AB = \\frac{\\sqrt{3}}{2} \\times ${r} = ${radical(Q.of(r, 2), 3)}`],
            ],
            [
              ["Double the half chord", "把半条弦加倍"],
              ["The chord is twice the half:", "弦长是一半的两倍："],
              [`AB = 2 \\times ${radical(Q.of(r, 2), 3)} = ${AB}`],
            ],
          ],
        };
        const checks: Record<typeof theta, Pair> = {
          60: [
            `All three sides of triangle $OAB$ are $${r}$, so its angles are all $60^\\circ$.`,
            `$\\triangle OAB$ 三边都是 $${r}$，所以三个角都是 $60^\\circ$。`,
          ],
          90: [`$(${AB})^2 = ${2 * r * r} = ${r}^2 + ${r}^2$.`, `$(${AB})^2 = ${2 * r * r} = ${r}^2 + ${r}^2$。`],
          120: [
            `In each half, $\\left(${radical(Q.of(r, 2), 1)}\\right)^2 + \\left(${radical(Q.of(r, 2), 3)}\\right)^2 = ${Q.of(r * r, 4).toLatex()} + ${Q.of(3 * r * r, 4).toLatex()} = ${r}^2$.`,
            `在每一半中，$\\left(${radical(Q.of(r, 2), 1)}\\right)^2 + \\left(${radical(Q.of(r, 2), 3)}\\right)^2 = ${Q.of(r * r, 4).toLatex()} + ${Q.of(3 * r * r, 4).toLatex()} = ${r}^2$。`,
          ],
        };
        const w1 = other(m === 3 ? 2 : 3);
        const w3 = other(m === 1 ? 2 : 1);
        return surd(
          [
            `A circle has radius $${r}$. Chord $AB$ subtends a central angle of $${theta}^\\circ$. What is the length of $AB$, in simplest radical form?`,
            `一个圆的半径为 $${r}$，弦 $AB$ 所对的圆心角为 $${theta}^\\circ$。$AB$ 的长是多少？用最简根式表示。`,
          ],
          [r, m],
          walks[theta],
          checks[theta],
          [
            [
              radical(r, m === 3 ? 2 : 3),
              `This uses ${w1[0]}; here the angle is $${theta}^\\circ$.`,
              `这里用了${w1[1]}；本题的角是 $${theta}^\\circ$。`,
            ],
            [
              String(2 * r),
              "This is the diameter; only a $180^\\circ$ central angle has a chord that long.",
              "这是直径；只有 $180^\\circ$ 的圆心角所对的弦才这么长。",
            ],
            [
              radical(r, m === 1 ? 2 : 1),
              `This uses ${w3[0]}; here the angle is $${theta}^\\circ$.`,
              `这里用了${w3[1]}；本题的角是 $${theta}^\\circ$。`,
            ],
            [
              radical(Q.of(r, 2), m === 1 ? 3 : m),
              m === 1
                ? "This is the height of the equilateral triangle; the chord is one of its sides."
                : "This is half the chord; double it to get $AB$.",
              m === 1 ? "这是正三角形的高；弦是它的一条边。" : "这是半条弦；乘以 $2$ 才是 $AB$。",
            ],
          ],
        );
      },
      chord120Figure,
    ),
  ],
  [
    [
      "A clockmaker cuts a straight brace across the round face of a clock from one hour mark to another. The two hands' lengths to those marks are both one radius.",
      "一位钟表匠在圆形钟面上从一个刻度到另一个刻度装一根直的支撑杆。从圆心到这两个刻度的距离都是一个半径。",
    ],
    [
      "Check: if the marks are $60^\\circ$ apart, is the brace shorter than, equal to or longer than the radius?",
      "检验：如果两个刻度相隔 $60^\\circ$，支撑杆比半径短、等长还是更长？",
    ],
    [
      "In this lesson we use the isosceles triangle formed by two radii and a chord to find its angles and, for special central angles, the chord's length.",
      "本课我们利用两条半径与一条弦构成的等腰三角形求它的角，并求出特殊圆心角所对的弦长。",
    ],
  ],
);

/** translatedCircleFigure shows the circle of radius 2 about (−3, 2), dashed, moved 5 right and 4 down to the circle about (2, −2). */
const translatedCircleFigure: Figure = {
  svg: plane({ xMin: -6, xMax: 5, yMin: -5, yMax: 5 }, [
    { kind: "circle", center: [-3, 2], r: 2, dashed: true },
    { kind: "circle", center: [2, -2], r: 2, accent: true },
    { kind: "segment", a: [-3, 2], b: [2, -2], dashed: true },
    { kind: "point", at: [-3, 2], label: "(−3, 2)", dir: "n" },
    { kind: "point", at: [2, -2], label: "(2, −2)", dir: "s", accent: true },
  ]),
  alt: t(
    "A dashed circle of radius 2 centered at (−3, 2) and the same circle moved 5 units right and 4 units down, centered at (2, −2). The two circles have the same radius; only the center moved.",
    "一个以 (−3, 2) 为圆心、半径为 2 的虚线圆，以及把它向右平移 5 个单位、向下平移 4 个单位后以 (2, −2) 为圆心的圆。两个圆半径相同，只有圆心移动了。",
  ),
};

/** dilatedCircleFigure shows the circle of radius 1.5 about (1, 1), dashed, dilated about its center by 2 to radius 3. */
const dilatedCircleFigure: Figure = {
  svg: plane({ xMin: -3, xMax: 5, yMin: -3, yMax: 5 }, [
    { kind: "circle", center: [1, 1], r: 1.5, dashed: true },
    { kind: "circle", center: [1, 1], r: 3, accent: true },
    { kind: "segment", a: [1, 1], b: [4, 1], accent: true },
    { kind: "point", at: [1, 1], dir: "n" },
    { kind: "label", at: [1.75, 1], text: "1.5", dir: "s" },
    { kind: "label", at: [3.25, 1], text: "3", dir: "s" },
  ]),
  alt: t(
    "A dashed circle of radius 1.5 centered at (1, 1) and its dilation about the center by a factor of 2: a circle with the same center and radius 3.",
    "一个以 (1, 1) 为圆心、半径为 1.5 的虚线圆，以及以圆心为中心按比例 2 放大后的圆：圆心相同，半径为 3。",
  ),
};

/** transformingCircles finds the equations of circles after translations and dilations. */
export const transformingCircles = topic(
  "transforming-circles",
  t("Transforming Circles", "圆的变换"),
  t(
    "Find the center and radius of a circle in the coordinate plane after it is translated or dilated.",
    "求坐标平面内的圆经过平移或伸缩后的圆心和半径。",
  ),
  ["equations-of-circles", "translations-of-geometric-figures"],
  ["HSG.GPE.A.1", "HSG.C.A.1"],
  [
    kp(
      "translating-a-circle",
      t("Translating a circle", "平移圆"),
      t(
        "Translating a circle moves its center and keeps its radius. The circle $(x - h)^2 + (y - k)^2 = r^2$ has center $(h, k)$; moving it $a$ units right and $b$ units up puts the center at $(h + a, k + b)$, so the new equation is $(x - h - a)^2 + (y - k - b)^2 = r^2$.\n\n> **Watch out.** The center of $(x - h)^2$ has $x$-coordinate $h$, the opposite of the sign shown. Moving right or up adds; moving left or down subtracts. The horizontal move changes only $x$, the vertical move only $y$.",
        "平移圆会移动圆心而不改变半径。圆 $(x - h)^2 + (y - k)^2 = r^2$ 的圆心为 $(h, k)$；向右平移 $a$ 个单位、向上平移 $b$ 个单位后圆心为 $(h + a, k + b)$，新方程为 $(x - h - a)^2 + (y - k - b)^2 = r^2$。\n\n> **注意。** $(x - h)^2$ 对应的圆心横坐标是 $h$，与式子中显示的符号相反。向右或向上平移要加，向左或向下平移要减。水平平移只改变 $x$，竖直平移只改变 $y$。",
      ),
      (rng) => {
        const h = rng.nonZero(-6, 6);
        const k = rng.nonZero(-6, 6);
        const r2 = rng.pick([4, 9, 16, 25, 5, 10, 13]);
        const a = rng.nonZero(-5, 5);
        const b = rng.nonZero(-5, 5);
        const ask = rng.pick(["x", "y"] as const);
        const value = ask === "x" ? h + a : k + b;
        const eq = `(${linear(1, -h)})^2 + (${linear(1, -k, "y")})^2 = ${r2}`;
        const sg = (n: number): string => (n < 0 ? `(${n})` : `${n}`);
        const [c0, move, wrongMove] = ask === "x" ? [h, a, b] : [k, b, a];
        return worked(
          [
            `The circle $${eq}$ is moved $${Math.abs(a)}$ ${Math.abs(a) === 1 ? "unit" : "units"} ${a > 0 ? "right" : "left"} and $${Math.abs(b)}$ ${Math.abs(b) === 1 ? "unit" : "units"} ${b > 0 ? "up" : "down"}. What is the ${ask}-coordinate of the center of the new circle?`,
            `把圆 $${eq}$ 向${a > 0 ? "右" : "左"}平移 $${Math.abs(a)}$ 个单位、向${b > 0 ? "上" : "下"}平移 $${Math.abs(b)}$ 个单位。新圆圆心的 ${ask} 坐标是多少？`,
          ],
          value,
          [
            [
              ["Read the center", "读出圆心"],
              ["The center has the opposite signs of the numbers inside the brackets:", "圆心的坐标与括号内数的符号相反："],
              [`(${h}, ${k})`],
            ],
            [
              ["Move the center", "移动圆心"],
              [
                "Add the horizontal move to $x$ and the vertical move to $y$; the radius stays the same:",
                "把水平平移量加到 $x$ 上，竖直平移量加到 $y$ 上；半径不变：",
              ],
              [`(${h} + ${sg(a)}, ${k} + ${sg(b)}) = (${h + a}, ${k + b})`],
            ],
          ],
          [
            `Moving $(${h + a}, ${k + b})$ back by $${sg(-a)}$ and $${sg(-b)}$ returns it to $(${h}, ${k})$.`,
            `把 $(${h + a}, ${k + b})$ 反向移动 $${sg(-a)}$ 和 $${sg(-b)}$，就回到 $(${h}, ${k})$。`,
          ],
          [
            [
              c0 - move,
              "This moves the center the wrong way; right and up add, left and down subtract.",
              "这里把圆心往反方向移了；向右、向上要加，向左、向下要减。",
            ],
            [
              -c0 + move,
              `This reads the center's ${ask}-coordinate as $${-c0}$; the center is at the opposite sign, $${c0}$.`,
              `这里把圆心的 ${ask} 坐标读成了 $${-c0}$；圆心坐标符号相反，是 $${c0}$。`,
            ],
            [
              c0 + wrongMove,
              `This uses the ${ask === "x" ? "vertical" : "horizontal"} move; the ${ask}-coordinate changes only with the ${ask === "x" ? "horizontal" : "vertical"} move.`,
              `这里用了${ask === "x" ? "竖直" : "水平"}平移量；${ask} 坐标只随${ask === "x" ? "水平" : "竖直"}平移而改变。`,
            ],
          ],
        );
      },
      translatedCircleFigure,
    ),
    kp(
      "dilating-a-circle",
      t("Dilating a circle about its center", "以圆心为中心伸缩圆"),
      t(
        "A dilation about the center by a factor $k$ keeps the center and multiplies the radius by $k$. In the equation the right side is the radius squared, so it is multiplied by $k^2$: $(x - h)^2 + (y - k)^2 = r^2$ becomes $(x - h)^2 + (y - k)^2 = k^2 r^2$.\n\n> **Watch out.** The number on the right is the radius squared, not the radius, so multiply it by the square of the scale factor. Multiplying by the factor itself, or adding it, gives the wrong circle.",
        "以圆心为中心、比例为 $k$ 的伸缩保持圆心不变，把半径乘以 $k$。方程右边是半径的平方，所以要乘以 $k^2$：$(x - h)^2 + (y - k)^2 = r^2$ 变为 $(x - h)^2 + (y - k)^2 = k^2 r^2$。\n\n> **注意。** 右边的数是半径的平方，不是半径，所以要乘以比例的平方。乘以比例本身或加上它，得到的都是错误的圆。",
      ),
      (rng) => {
        const h = rng.nonZero(-6, 6);
        const k = rng.nonZero(-6, 6);
        const r2 = rng.pick([1, 4, 9, 2, 3, 5, 7]);
        const f = rng.pick([2, 3, 4, 5]);
        const value = r2 * f * f;
        const lhs = `(${linear(1, -h)})^2 + (${linear(1, -k, "y")})^2`;
        const R = Number.isInteger(Math.sqrt(r2)) ? `${Math.sqrt(r2)}` : radical(1, r2);
        return worked(
          [
            `The circle $${lhs} = ${r2}$ is dilated about its center by a scale factor of $${f}$. The new circle has equation $${lhs} = c$. What is $c$?`,
            `以圆心为中心，把圆 $${lhs} = ${r2}$ 按比例 $${f}$ 放大，新圆的方程为 $${lhs} = c$。$c$ 是多少？`,
          ],
          value,
          [
            [
              ["Read the radius", "读出半径"],
              ["The right side is the radius squared:", "右边是半径的平方："],
              [`r^2 = ${r2}`, `r = ${R}`],
            ],
            [
              ["Scale the radius", "伸缩半径"],
              [
                `The dilation multiplies the radius by $${f}$, so the right side is multiplied by $${f}^2$:`,
                `伸缩把半径乘以 $${f}$，所以右边乘以 $${f}^2$：`,
              ],
              [`c = ${r2} \\times ${f}^2 = ${r2} \\times ${f * f} = ${value}`],
            ],
          ],
          [
            `The new radius is $${f} \\times ${R}$, and $(${f} \\times ${R})^2 = ${f * f} \\times ${r2} = ${value}$.`,
            `新半径为 $${f} \\times ${R}$，而 $(${f} \\times ${R})^2 = ${f * f} \\times ${r2} = ${value}$。`,
          ],
          [
            [
              r2 * f,
              `This multiplies $r^2$ by $${f}$; the radius is multiplied by $${f}$, so $r^2$ is multiplied by $${f * f}$.`,
              `这里把 $r^2$ 乘以 $${f}$；半径乘以 $${f}$，所以 $r^2$ 要乘以 $${f * f}$。`,
            ],
            [
              r2 + f,
              `This adds $${f}$; a dilation multiplies, so multiply $r^2$ by $${f}^2$.`,
              `这里加上了 $${f}$；伸缩是相乘，应把 $r^2$ 乘以 $${f}^2$。`,
            ],
            [
              f * f,
              `This is $${f}^2$ alone; multiply it by the original $r^2 = ${r2}$.`,
              `这只是 $${f}^2$；还要乘以原来的 $r^2 = ${r2}$。`,
            ],
          ],
        );
      },
      dilatedCircleFigure,
    ),
  ],
  [
    [
      "A game designer slides a round target across the screen and then zooms in on it. The target's centre moves, and its size changes.",
      "一位游戏设计师把一个圆形靶子在屏幕上平移，再把它放大。靶子的圆心移动了，大小也变了。",
    ],
    [
      "Check: when the target slides, does its radius change? When it is enlarged about its centre, does the centre move?",
      "检验：靶子平移时，半径会变吗？以圆心为中心放大时，圆心会动吗？",
    ],
    [
      "In this lesson we move a circle's center for a translation and scale its radius for a dilation, and read both off the equation.",
      "本课我们在平移时移动圆心，在伸缩时缩放半径，并从方程中读出它们。",
    ],
  ],
);

/** calculatingTrigonometricRatiosFromDescriptions finds trigonometric ratios in right triangles described in words. */
export const calculatingTrigonometricRatiosFromDescriptions = topic(
  "calculating-trigonometric-ratios-from-descriptions",
  t("Calculating Trigonometric Ratios From Descriptions", "由描述计算三角比"),
  t(
    "Find sines, cosines and tangents in right triangles described in words, including from the ratios of the complementary angle.",
    "在文字描述的直角三角形中求正弦、余弦、正切，包括利用余角的三角比。",
  ),
  ["trigonometric-functions-of-complementary-angles"],
  ["HSG.SRT.C.6", "HSG.SRT.C.7"],
  [
    kp(
      "ratios-from-named-sides",
      t("Ratios from named sides", "由指明的边求三角比"),
      t(
        "Without a picture, first decide which side is the hypotenuse: it is opposite the right angle, so in a triangle with the right angle at $C$ it is $AB$. Then for angle $A$, the opposite side is $BC$ and the adjacent side is $AC$; find any missing side with the Pythagorean theorem and form the ratio.\n\n> **Watch out.** Sine is opposite over hypotenuse, cosine is adjacent over hypotenuse, and tangent is opposite over adjacent. The hypotenuse is never on top, and the side opposite angle $A$ is the one that does not touch $A$.",
        "没有图时，先确定哪条边是斜边：它是直角所对的边，所以直角在 $C$ 的三角形中斜边是 $AB$。对于角 $A$，对边是 $BC$，邻边是 $AC$；用勾股定理求出缺少的边，再写出比值。\n\n> **注意。** 正弦是对边比斜边，余弦是邻边比斜边，正切是对边比邻边。斜边从不在分子上；角 $A$ 的对边是不与 $A$ 相接的那条边。",
      ),
      (rng) => {
        const [p, q, r] = rng.pick(triples);
        const flip = rng.bool();
        const [bc, ac] = flip ? [p, q] : [q, p];
        const known = rng.pick(["BC", "AC"] as const);
        const fn = rng.pick(["\\sin", "\\cos", "\\tan"] as const);
        const value = fn === "\\sin" ? Q.of(bc, r) : fn === "\\cos" ? Q.of(ac, r) : Q.of(bc, ac);
        const form: Record<typeof fn, Pair> = {
          "\\sin": ["opposite over hypotenuse", "对边比斜边"],
          "\\cos": ["adjacent over hypotenuse", "邻边比斜边"],
          "\\tan": ["opposite over adjacent", "对边比邻边"],
        };
        const ratio = {
          "\\sin": `\\frac{BC}{AB} = \\frac{${bc}}{${r}}`,
          "\\cos": `\\frac{AC}{AB} = \\frac{${ac}}{${r}}`,
          "\\tan": `\\frac{BC}{AC} = \\frac{${bc}}{${ac}}`,
        }[fn];
        const cos: Why = [Q.of(ac, r), "This is $\\cos A$, adjacent over hypotenuse.", "这是 $\\cos A$，邻边比斜边。"];
        const sin: Why = [Q.of(bc, r), "This is $\\sin A$, opposite over hypotenuse.", "这是 $\\sin A$，对边比斜边。"];
        const tan: Why = [Q.of(bc, ac), "This is $\\tan A$, opposite over adjacent.", "这是 $\\tan A$，对边比邻边。"];
        const flipped = (side: number): Why => [
          Q.of(r, side),
          "This puts the hypotenuse on top; it belongs in the denominator, so the ratio is less than $1$.",
          "这里把斜边放在了分子上；斜边应在分母上，所以比值小于 $1$。",
        ];
        const whys: Record<typeof fn, readonly Why[]> = {
          "\\sin": [cos, flipped(bc), tan],
          "\\cos": [
            sin,
            flipped(ac),
            [
              Q.of(ac, bc),
              "This is adjacent over opposite, $\\frac{1}{\\tan A}$; cosine has the hypotenuse below.",
              "这是邻边比对边，即 $\\frac{1}{\\tan A}$；余弦的分母是斜边。",
            ],
          ],
          "\\tan": [
            [Q.of(ac, bc), "This is the tangent upside down; tangent is opposite over adjacent.", "这是把正切倒过来了；正切是对边比邻边。"],
            sin,
            cos,
          ],
        };
        return worked(
          [
            `In triangle $ABC$, $\\angle C = 90^\\circ$, $AB = ${r}$ and $${known} = ${known === "BC" ? bc : ac}$. What is $${fn} A$?`,
            `在 $\\triangle ABC$ 中，$\\angle C = 90^\\circ$，$AB = ${r}$，$${known} = ${known === "BC" ? bc : ac}$。$${fn} A$ 是多少？`,
          ],
          value,
          [
            [
              ["Name the sides", "确定各边"],
              [
                "The hypotenuse is opposite the right angle at $C$. For angle $A$, $BC$ is opposite and $AC$ is adjacent:",
                "斜边是直角 $C$ 所对的边。对于角 $A$，$BC$ 是对边，$AC$ 是邻边：",
              ],
              [`\\text{hypotenuse} = AB = ${r}`],
            ],
            [
              ["Find the missing side", "求缺少的边"],
              ["Use the Pythagorean theorem:", "用勾股定理："],
              [
                known === "BC"
                  ? `AC = \\sqrt{${r}^2 - ${bc}^2} = \\sqrt{${r * r - bc * bc}} = ${ac}`
                  : `BC = \\sqrt{${r}^2 - ${ac}^2} = \\sqrt{${r * r - ac * ac}} = ${bc}`,
              ],
            ],
            [
              ["Form the ratio", "写出比值"],
              [`$${fn} A$ is ${form[fn][0]}:`, `$${fn} A$ 是${form[fn][1]}：`],
              [`${fn} A = ${ratio} = ${value.toLatex()}`],
            ],
          ],
          [
            `$${bc}^2 + ${ac}^2 = ${bc * bc + ac * ac} = ${r}^2$, so the sides fit a right triangle with hypotenuse $${r}$.`,
            `$${bc}^2 + ${ac}^2 = ${bc * bc + ac * ac} = ${r}^2$，所以这些边构成斜边为 $${r}$ 的直角三角形。`,
          ],
          whys[fn],
        );
      },
    ),
    kp(
      "ratios-of-the-other-acute-angle",
      t("Ratios of the other acute angle", "另一个锐角的三角比"),
      t(
        "The two acute angles of a right triangle are complementary, and the side opposite one is adjacent to the other. So $\\sin A = \\cos B$ and $\\cos A = \\sin B$, while $\\tan B = \\frac{1}{\\tan A}$. A ratio given for one angle therefore gives the ratios of the other directly.\n\n> **Watch out.** The side opposite $A$ is adjacent to $B$, so the sides swap roles when you move to the other angle. Do not reuse angle $A$'s ratio of the same name, and do not simply copy the given value.",
        "直角三角形的两个锐角互余，一个角的对边就是另一个角的邻边。所以 $\\sin A = \\cos B$，$\\cos A = \\sin B$，而 $\\tan B = \\frac{1}{\\tan A}$。因此已知一个角的三角比，就能直接得到另一个角的三角比。\n\n> **注意。** $A$ 的对边是 $B$ 的邻边，换到另一个角时两条直角边的角色互换。不要沿用角 $A$ 的同名三角比，也不要直接照抄已知的值。",
      ),
      (rng) => {
        const [p, q, r] = rng.pick(triples);
        const flip = rng.bool();
        const [opp, adj] = flip ? [p, q] : [q, p];
        const given = rng.pick(["\\sin", "\\cos"] as const);
        const ask = rng.pick(["\\sin", "\\cos", "\\tan"] as const);
        const givenValue = given === "\\sin" ? Q.of(opp, r) : Q.of(adj, r);
        const value = ask === "\\sin" ? Q.of(adj, r) : ask === "\\cos" ? Q.of(opp, r) : Q.of(adj, opp);
        const ratio = {
          "\\sin": `\\frac{AC}{AB} = \\frac{${adj}}{${r}}`,
          "\\cos": `\\frac{BC}{AB} = \\frac{${opp}}{${r}}`,
          "\\tan": `\\frac{AC}{BC} = \\frac{${adj}}{${opp}}`,
        }[ask];
        return worked(
          [
            `In right triangle $ABC$ with $\\angle C = 90^\\circ$, $${given} A = ${givenValue.toLatex()}$. What is $${ask} B$?`,
            `在直角三角形 $ABC$ 中，$\\angle C = 90^\\circ$，$${given} A = ${givenValue.toLatex()}$。$${ask} B$ 是多少？`,
          ],
          value,
          [
            [
              ["Build a triangle", "构造三角形"],
              [
                `Choose sides that match $${given} A = ${givenValue.toLatex()}$, with the third side from the Pythagorean theorem:`,
                `取与 $${given} A = ${givenValue.toLatex()}$ 相符的边长，第三边由勾股定理求出：`,
              ],
              [`AB = ${r}`, `BC = ${opp}`, `AC = ${adj}`],
            ],
            [
              ["Swap to angle B", "换到另一个锐角"],
              [`For angle $B$, the opposite side is $AC$ and the adjacent side is $BC$:`, `对于角 $B$，对边是 $AC$，邻边是 $BC$：`],
              [`${ask} B = ${ratio} = ${value.toLatex()}`],
            ],
          ],
          [
            `$${opp}^2 + ${adj}^2 = ${r}^2$, and ${ask === "\\tan" ? `$\\tan B = ${value.toLatex()}$ is the reciprocal of $\\tan A = ${Q.of(opp, adj).toLatex()}$` : `$${ask} B$ equals $${ask === "\\sin" ? "\\cos" : "\\sin"} A = ${value.toLatex()}$, as complementary angles require`}.`,
            `$${opp}^2 + ${adj}^2 = ${r}^2$，且${ask === "\\tan" ? `$\\tan B = ${value.toLatex()}$ 是 $\\tan A = ${Q.of(opp, adj).toLatex()}$ 的倒数` : `$${ask} B$ 等于 $${ask === "\\sin" ? "\\cos" : "\\sin"} A = ${value.toLatex()}$，符合余角关系`}。`,
          ],
          [
            [
              ask === "\\sin" ? Q.of(opp, r) : ask === "\\cos" ? Q.of(adj, r) : Q.of(opp, adj),
              `This is $${ask} A$; for angle $B$ the opposite and adjacent sides swap.`,
              `这是 $${ask} A$；对于角 $B$，对边和邻边互换。`,
            ],
            [
              Q.of(r, adj),
              "This puts the hypotenuse on top; in sine and cosine the hypotenuse is the denominator.",
              "这里把斜边放在了分子上；正弦和余弦的分母是斜边。",
            ],
            givenValue.eq(value)
              ? [
                  Q.of(adj, opp),
                  "This is $\\tan B$, opposite over adjacent; the ratio asked for has the hypotenuse below.",
                  "这是 $\\tan B$，对边比邻边；所求的比值分母是斜边。",
                ]
              : [
                  givenValue,
                  `This copies the given $${given} A$; angle $B$ has its own ratio.`,
                  `这是照抄已知的 $${given} A$；角 $B$ 有自己的三角比。`,
                ],
          ],
        );
      },
    ),
  ],
  [
    [
      "A ramp builder is told only that a ramp rises 5 metres along a 13-metre slope, with no drawing. She still needs the angle's sine, cosine and tangent.",
      "一位坡道施工员只被告知：坡道沿 13 米长的斜面升高 5 米，没有图。她仍然需要求出这个角的正弦、余弦和正切。",
    ],
    [
      "Check: in that ramp, which length is the hypotenuse, and how long is the horizontal run?",
      "检验：在这个坡道中，哪段长度是斜边？水平距离是多少？",
    ],
    [
      "In this lesson we name the sides from a description, find the missing one, and read the ratios of both acute angles.",
      "本课我们根据描述确定各边，求出缺少的边，并读出两个锐角的三角比。",
    ],
  ],
);

/** satFundamentalsGeometryTopics are the geometry topics written for SAT Math Fundamentals. */
export const satFundamentalsGeometryTopics: readonly TopicDef[] = [
  solvingGeometryProblemsByManipulatingRadicals,
  solvingProblemsDescribingCongruentTriangles,
  reasoningAboutCongruentTriangles,
  workingWithDescriptionsOfSimilarShapes,
  solvingAngleProblemsFromDescriptionsOfSimilarTriangles,
  reasoningAboutSimilarTriangles,
  solvingParallelLineProblemsFromDescriptions,
  workingWithDescriptionsOfSimilarSolids,
  borderProblems,
  constructingFunctionsRepresentingPropertiesOf2dShapes,
  equilateralTrianglesInscribedInCircles,
  circlesInscribedInEquilateralTriangles,
  areasOfInscribedTriangles,
  constructingFunctionsRepresentingPropertiesOfRectangularSolids,
  constructingFunctionsRepresentingVolumesOfCylindersConesAndPyramids,
  compositeSolids,
  isoscelesTrianglesInCircles,
  transformingCircles,
  calculatingTrigonometricRatiosFromDescriptions,
];
