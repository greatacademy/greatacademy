import type { KnowledgePointDef, Problem, Rng, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { dec, linear, num, Q } from "@ga/subject-math";

import { numberProblem, steps, why } from "../problems.ts";
import { reasoned } from "../wrong-reasons.ts";
import { mathText, pickChoice } from "./grade-4-fractions.ts";

// SAT Math Prep, algebra: equivalent equations, linear equations solved by structure, numerical word problems,
// linear models in context and in tables, intercepts and shifts of lines, and percentage inequalities.

/** topic builds a TopicDef with the common fields filled in. */
function topic(
  id: string,
  title: Text,
  summary: Text,
  prerequisites: string[],
  standards: string[],
  knowledgePoints: KnowledgePointDef[],
  intro: Text,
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
    intro,
  };
}

/** kp builds a KnowledgePointDef. */
function kp(id: string, title: Text, explanation: Text, generate: (rng: Rng) => Problem): KnowledgePointDef {
  return { id, title, explanation, generate };
}

/** eq writes the equation ax + b = c. */
const eq = (a: number, b: number, c: number) => `${linear(a, b)} = ${c}`;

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

/** chain shows the lines of a derivation as display math, leaving out a line equal to the one before. */
const chain = (...lines: readonly string[]) => steps(...lines.filter((l, i) => l !== lines[i - 1]));

/** paren wraps a negative number in parentheses. */
const paren = (n: number) => (n < 0 ? `(${n})` : `${n}`);

/** pq wraps a negative rational in parentheses. */
const pq = (v: Q) => (v.sign() < 0 ? `\\left(${v.toLatex()}\\right)` : v.toLatex());

/** plus writes "+ n" or "- |n|" after a term, and nothing for 0. */
const plus = (n: number) => (n === 0 ? "" : ` ${n < 0 ? "-" : "+"} ${Math.abs(n)}`);

/** times writes a number times a value, leaving out a factor of 1 and writing a factor of −1 as a minus sign. */
const times = (a: number, v: string) => (a === 1 ? v : a === -1 ? `-${v}` : `${a} \\times ${v}`);

/** coef writes the coefficient of a letter: nothing for 1 and a minus sign for −1. */
const coef = (a: number) => (a === 1 ? "" : a === -1 ? "-" : `${a}`);

// ---------------------------------------------------------------------------
// Linear equations in one variable

/** findingEquivalentEquations recognizes equations with the same solutions and uses them to evaluate expressions. */
export const findingEquivalentEquations = topic(
  "finding-equivalent-equations",
  t("Finding Equivalent Equations", "寻找等价方程"),
  t(
    "Recognize equations with the same solutions, and use a multiple of an equation to evaluate an expression directly.",
    "识别解相同的方程，并利用方程的倍数直接求代数式的值。",
  ),
  ["two-step-equations"],
  ["A-REI.A.1"],
  [
    kp(
      "recognizing-equivalent-equations",
      t("Recognizing equivalent equations", "识别等价方程"),
      t(
        "Two equations are equivalent when they have exactly the same solutions. Adding the same number to both sides, or multiplying both sides by the same nonzero number, gives an equivalent equation. Changing only one side, or only some of the terms, does not. For example, $3x + 2 = 8$ and $6x + 4 = 16$ are equivalent because the second is the first with both sides doubled.\n\n> **Watch out.** Multiplying both sides by $k$ multiplies every term by $k$: the $x$-term, the constant on the left and the right side. Leaving out one of them, or changing a sign, gives an equation with a different solution.",
        "两个方程的解完全相同时，它们是等价方程。两边同时加上同一个数，或两边同时乘以同一个非零数，得到的方程与原方程等价；只改变一边或只改变部分项则不然。例如 $3x + 2 = 8$ 与 $6x + 4 = 16$ 等价，因为后者是把前者两边都乘以 $2$。\n\n> **注意。** 两边同乘以 $k$，每一项都要乘以 $k$：含 $x$ 的项、左边的常数和右边。漏乘其中一项，或者改变了符号，得到的方程的解就不同了。",
      ),
      (rng) => {
        const a = rng.int(2, 9);
        const b = rng.nonZero(-9, 9);
        const c = rng.int(-20, 20);
        const k = rng.int(2, 5);
        const root = Q.of(c - b, a);
        const solves = (A: number, B: number, C: number) => Q.of(C - B, A).eq(root);
        const candidates: [number, number, number][] = [
          [k * a, b, k * c],
          [k * a, k * b, c],
          [a + k, b + k, c + k],
          [k * a, k * b, k * c + k],
          [a, k * b, k * c],
          [k * a, -k * b, k * c],
        ];
        const whys: readonly (readonly [string, string])[] = [
          [
            `This multiplies the $x$-term and the right side by $${k}$ but not the constant $${b}$.`,
            `这里把含 $x$ 的项和右边乘以了 $${k}$，却没有乘常数 $${b}$。`,
          ],
          [`This multiplies the left side by $${k}$ but leaves the right side as it was.`, `这里把左边乘以了 $${k}$，右边却没变。`],
          [
            `This adds $${k}$ to every term. Adding $${k}$ to both sides adds it once to each side, not to each term.`,
            `这里给每一项都加上了 $${k}$。两边同加 $${k}$，是每一边加一次，而不是每一项都加。`,
          ],
          [
            `This multiplies both sides by $${k}$ and then adds $${k}$ to the right side only.`,
            `这里两边同乘 $${k}$ 后，又只给右边加了 $${k}$。`,
          ],
          [
            `This leaves the $x$-term unmultiplied while the other terms are multiplied by $${k}$.`,
            `这里其他项都乘以了 $${k}$，含 $x$ 的项却没有乘。`,
          ],
          [`This changes the sign of the constant term when multiplying.`, `这里在相乘时改变了常数项的符号。`],
        ];
        const wrong = candidates.filter(([A, B, C]) => !solves(A, B, C)).map(([A, B, C]) => mathText(eq(A, B, C)));
        return reasoned(
          pickChoice(
            rng,
            t(`Which equation is equivalent to $${eq(a, b, c)}$?`, `哪个方程与 $${eq(a, b, c)}$ 等价？`),
            mathText(eq(k * a, k * b, k * c)),
            wrong,
            t(
              `**Step 1: Multiply both sides by the same number.** Multiplying both sides by $${k}$ multiplies every term by $${k}$:${steps(`${k}(${linear(a, b)}) = ${k} \\times ${paren(c)}`, eq(k * a, k * b, k * c))}**Step 2: Compare with the choices.** This is the equivalent equation. The other choices change only some of the terms, so their solutions are different.\n\n**Check.** From $${linear(a, 0)} = ${c - b}$ the first equation gives $x = ${root.toLatex()}$, and from $${linear(k * a, 0)} = ${k * (c - b)}$ the new one gives the same $x = ${root.toLatex()}$.`,
              `**第一步：两边乘以同一个数。** 两边同乘以 $${k}$，每一项都乘以 $${k}$：${steps(`${k}(${linear(a, b)}) = ${k} \\times ${paren(c)}`, eq(k * a, k * b, k * c))}**第二步：与选项比较。** 这就是等价方程。其他选项只改变了部分项，所以它们的解不同。\n\n**检验。** 由 $${linear(a, 0)} = ${c - b}$，原方程的解是 $x = ${root.toLatex()}$；由 $${linear(k * a, 0)} = ${k * (c - b)}$，新方程的解也是 $x = ${root.toLatex()}$。`,
            ),
          ),
          candidates.map(([A, B, C], i) => [mathText(eq(A, B, C)).en, whys[i]![0], whys[i]![1]] as const),
        );
      },
    ),
    kp(
      "evaluating-a-multiple-of-an-equation",
      t("Evaluating a multiple of one side", "求一边的倍数的值"),
      t(
        "When an expression is a multiple of one side of an equation, you do not need to solve for the variable. If $4x - 3 = 9$, then $8x - 6$ is twice the left side, so it equals twice the right side: $8x - 6 = 18$. Look for the factor that turns the given side into the expression you need.\n\n> **Watch out.** The question asks for the value of the expression, not of $x$. Multiply the right side by the same factor that turns the left side into the expression, and do not add or remove the constant again afterward.",
        "当所求代数式是方程某一边的倍数时，不必先解出未知数。若 $4x - 3 = 9$，则 $8x - 6$ 是左边的 $2$ 倍，所以它等于右边的 $2$ 倍：$8x - 6 = 18$。关键是找到把已知一边变成所求代数式的倍数。\n\n> **注意。** 题目问的是代数式的值，不是 $x$ 的值。左边乘以几倍变成所求代数式，右边就乘以同样的倍数，之后不要再加上或减去常数。",
      ),
      (rng) => {
        const a = rng.int(2, 9);
        const b = rng.nonZero(-9, 9);
        const c = rng.int(-15, 30);
        const k = rng.pick([2, 3, 4, 5, -1, -2, -3]);
        const value = k * c;
        const root = Q.of(c - b, a);
        const scaled = k === -1 ? `-(${linear(a, b)})` : `${k}(${linear(a, b)})`;
        return numberProblem({
          prompt: t(
            `If $${eq(a, b, c)}$, what is the value of $${linear(k * a, k * b)}$?`,
            `若 $${eq(a, b, c)}$，求 $${linear(k * a, k * b)}$ 的值。`,
          ),
          answer: value,
          mistakes: apart(value, [
            [
              root,
              `This is the value of $x$. The question asks for $${linear(k * a, k * b)}$, which is $${k}$ times the left side.`,
              `这是 $x$ 的值。题目问的是 $${linear(k * a, k * b)}$，它是左边的 $${k}$ 倍。`,
            ],
            [
              c,
              `This is the value of the left side itself. The expression is $${k}$ times it.`,
              `这是左边本身的值。所求代数式是它的 $${k}$ 倍。`,
            ],
            [
              k * c + b,
              `This multiplies the right side by $${k}$ and then adds the constant $${b}$ again. The constant is already part of $${k}$ times the left side.`,
              `这里把右边乘以 $${k}$ 后又加上了常数 $${b}$。常数已经包含在左边的 $${k}$ 倍之中了。`,
            ],
            [
              k * c - k * b,
              `This removes the constant $${k * b}$, which gives $${linear(k * a, 0)}$. The expression keeps its constant.`,
              `这里去掉了常数 $${k * b}$，得到的是 $${linear(k * a, 0)}$ 的值。所求代数式保留着常数。`,
            ],
          ]),
          solution: t(
            `**Step 1: Compare the expression with the left side.** Every term of the expression is $${k}$ times a term of the left side:${steps(`${linear(k * a, k * b)} = ${scaled}`)}**Step 2: Multiply the right side by the same factor.**${steps(`${k} \\times ${paren(c)} = ${value}`)}**Check.** The equation gives $x = ${root.toLatex()}$, and then $${linear(k * a, k * b)} = ${k * a}\\left(${root.toLatex()}\\right)${plus(k * b)} = ${value}$.`,
            `**第一步：把代数式与左边比较。** 代数式的每一项都是左边对应项的 $${k}$ 倍：${steps(`${linear(k * a, k * b)} = ${scaled}`)}**第二步：右边乘以同样的倍数。**${steps(`${k} \\times ${paren(c)} = ${value}`)}**检验。** 由方程得 $x = ${root.toLatex()}$，于是 $${linear(k * a, k * b)} = ${k * a}\\left(${root.toLatex()}\\right)${plus(k * b)} = ${value}$。`,
          ),
        });
      },
    ),
  ],
  t(
    "If $2x + 1 = 7$, then $x = 3$. Doubling both sides gives $4x + 2 = 14$, which also has $x = 3$ as its only solution, and it tells us at once that $4x + 2$ equals $14$.\n\nCheck: $4 \\times 3 + 2 = 14$.\n\nIn this lesson we recognize equivalent equations and use a multiple of an equation to evaluate an expression.",
    "若 $2x + 1 = 7$，则 $x = 3$。两边同乘以 $2$ 得 $4x + 2 = 14$，它的解同样只有 $x = 3$，而且它直接告诉我们 $4x + 2$ 等于 $14$。\n\n检验：$4 \\times 3 + 2 = 14$。\n\n本课我们识别等价方程，并利用方程的倍数求代数式的值。",
  ),
);

/** solvingEquationsByCombiningTerms collects like terms on each side before solving. */
export const solvingEquationsByCombiningTerms = topic(
  "solving-equations-by-combining-terms",
  t("Solving Equations by Combining Terms", "合并同类项解方程"),
  t(
    "Solve linear equations whose sides contain several variable terms and constants by combining like terms first.",
    "先合并同类项，再解两边含有多个未知项和常数项的一元一次方程。",
  ),
  ["two-step-equations", "combining-like-terms"],
  ["A-REI.B.3"],
  [
    kp(
      "combining-terms-on-one-side",
      t("Combining terms on one side", "合并一边的同类项"),
      t(
        "When one side has several $x$-terms and several constants, add the $x$-terms together and the constants together first. Then the equation has the form $ax + b = c$ and you solve it in two steps. For $5x + 3 - 2x + 4 = 19$, combining gives $3x + 7 = 19$, so $3x = 12$ and $x = 4$.\n\n> **Watch out.** Each term keeps the sign in front of it: in $5x + 3 - 2x + 4$ the $x$-terms are $5x$ and $-2x$. Combine every $x$-term and every constant before moving anything across the equals sign.",
        "当一边有多个含 $x$ 的项和多个常数项时，先把含 $x$ 的项相加、常数项相加。这样方程化为 $ax + b = c$ 的形式，再分两步求解。对于 $5x + 3 - 2x + 4 = 19$，合并得 $3x + 7 = 19$，所以 $3x = 12$，$x = 4$。\n\n> **注意。** 每一项都带着它前面的符号：在 $5x + 3 - 2x + 4$ 中，含 $x$ 的项是 $5x$ 和 $-2x$。先把所有含 $x$ 的项和所有常数项都合并，再移项。",
      ),
      (rng) => {
        const a1 = rng.int(2, 9);
        let a2 = rng.nonZero(-7, 7);
        while (a1 + a2 === 0) a2 = rng.nonZero(-7, 7);
        const a = a1 + a2;
        const b1 = rng.nonZero(-9, 9);
        const b2 = rng.nonZero(-9, 9);
        const x = rng.int(-8, 10);
        const c = a * x + b1 + b2;
        const left = `${linear(a1, b1)} ${a2 < 0 ? "-" : "+"} ${Math.abs(a2) === 1 ? "" : Math.abs(a2)}x ${b2 < 0 ? "-" : "+"} ${Math.abs(b2)}`;
        return numberProblem({
          prompt: t(`Solve $${left} = ${c}$.`, `解方程 $${left} = ${c}$。`),
          answer: x,
          solveFor: "x",
          mistakes: apart(x, [
            [
              Q.of(c - b1 - b2, a1),
              `This leaves out the second $x$-term, $${linear(a2, 0)}$. The $x$-terms combine to $${linear(a, 0)}$.`,
              `这里漏掉了第二个含 $x$ 的项 $${linear(a2, 0)}$。含 $x$ 的项合并后是 $${linear(a, 0)}$。`,
            ],
            [
              Q.of(c + b1 + b2, a),
              `This adds the constants to the right side instead of subtracting them. Moving $${b1 + b2}$ across the equals sign changes its sign.`,
              `这里把常数加到了右边，而不是减去。把 $${b1 + b2}$ 移到等号另一边要变号。`,
            ],
            [
              Q.of(c - b1 + b2, a),
              `This gets the sign of $${b2}$ wrong. The constants combine to $${b1} ${b2 < 0 ? "-" : "+"} ${Math.abs(b2)} = ${b1 + b2}$.`,
              `这里 $${b2}$ 的符号弄错了。常数合并为 $${b1} ${b2 < 0 ? "-" : "+"} ${Math.abs(b2)} = ${b1 + b2}$。`,
            ],
            [
              Q.of(c - b1 - b2, a1 - a2 || 1),
              `This gets the sign of the second $x$-term wrong. The $x$-terms combine to $${a1} ${a2 < 0 ? "-" : "+"} ${Math.abs(a2)} = ${a}$ times $x$.`,
              `这里第二个含 $x$ 的项的符号弄错了。含 $x$ 的项合并为 $${a1} ${a2 < 0 ? "-" : "+"} ${Math.abs(a2)} = ${a}$ 个 $x$。`,
            ],
          ]),
          solution: t(
            `**Step 1: Combine like terms.** The $x$-terms give $${linear(a, 0)}$ and the constants give $${b1 + b2}$:${chain(`${linear(a, b1 + b2)} = ${c}`)}**Step 2: Solve.**${chain(`${linear(a, b1 + b2)} = ${c}`, `${linear(a, 0)} = ${c - b1 - b2}`, `x = ${x}`).replace(`$$${linear(a, b1 + b2)} = ${c}$$\n\n`, "")}**Check.** With $x = ${x}$, the left side is $${left.replace(/(-?\d*)x/g, (_, d: string) => `${d === "" ? "" : d === "-" ? "-" : `${d} \\times `}${paren(x)}`)}$, which is $${c}$.`,
            `**第一步：合并同类项。** 含 $x$ 的项合并为 $${linear(a, 0)}$，常数合并为 $${b1 + b2}$：${chain(`${linear(a, b1 + b2)} = ${c}`)}**第二步：求解。**${chain(`${linear(a, b1 + b2)} = ${c}`, `${linear(a, 0)} = ${c - b1 - b2}`, `x = ${x}`).replace(`$$${linear(a, b1 + b2)} = ${c}$$\n\n`, "")}**检验。** 当 $x = ${x}$ 时，左边为 $${left.replace(/(-?\d*)x/g, (_, d: string) => `${d === "" ? "" : d === "-" ? "-" : `${d} \\times `}${paren(x)}`)}$，等于 $${c}$。`,
          ),
        });
      },
    ),
    kp(
      "combining-terms-on-both-sides",
      t("Combining terms on both sides", "合并两边的同类项"),
      t(
        "If both sides have several terms, simplify each side on its own, then move the $x$-terms to one side and the constants to the other. For $4x + 9 - x = x + 2 + 15$, the sides simplify to $3x + 9 = x + 17$; subtracting $x$ and $9$ gives $2x = 8$, so $x = 4$.\n\n> **Watch out.** An $x$-term moved to the other side changes sign: from $3x + 9 = x + 17$ you subtract $x$ from both sides, which leaves $2x$, not $4x$. Simplify each side completely before moving terms.",
        "如果两边都有多个项，先分别化简每一边，再把含 $x$ 的项移到一边、常数项移到另一边。对于 $4x + 9 - x = x + 2 + 15$，两边化简为 $3x + 9 = x + 17$；两边减去 $x$ 和 $9$ 得 $2x = 8$，所以 $x = 4$。\n\n> **注意。** 含 $x$ 的项移到另一边要变号：由 $3x + 9 = x + 17$，两边同减 $x$，剩下 $2x$，而不是 $4x$。先把每一边完全化简，再移项。",
      ),
      (rng) => {
        const p = rng.int(3, 9);
        const q = rng.int(1, p - 1);
        const r = rng.int(1, 6);
        const x = rng.int(-6, 9);
        const b1 = rng.int(-9, 12);
        const b2 = rng.nonZero(-9, 9);
        // Left: px + b1 - qx; right: rx + b2 + b3 with (p - q - r)x + b1 = b2 + b3.
        const a = p - q - r;
        if (a === 0) return solvingEquationsByCombiningTerms.knowledgePoints[1]!.generate(rng);
        const b3 = a * x + b1 - b2;
        if (b3 === 0) return solvingEquationsByCombiningTerms.knowledgePoints[1]!.generate(rng);
        const lhs = `${linear(p, b1)} - ${q === 1 ? "" : q}x`;
        const rhs = `${linear(r, b2)} ${b3 < 0 ? "-" : "+"} ${Math.abs(b3)}`;
        const side = (p - q) * x + b1;
        return numberProblem({
          prompt: t(`Solve $${lhs} = ${rhs}$.`, `解方程 $${lhs} = ${rhs}$。`),
          answer: x,
          solveFor: "x",
          mistakes: apart(x, [
            [
              Q.of(b2 + b3 - b1, p - q + r),
              `This adds $${linear(r, 0)}$ to the left side instead of subtracting it. Moving an $x$-term across the equals sign changes its sign.`,
              `这里把 $${linear(r, 0)}$ 加到了左边，而不是减去。含 $x$ 的项移到等号另一边要变号。`,
            ],
            [
              Q.of(b2 + b3 + b1, a),
              `This adds $${b1}$ to the right side instead of subtracting it.`,
              `这里把 $${b1}$ 加到了右边，而不是减去。`,
            ],
            [
              Q.of(b2 + b3 - b1, p + q - r || 1),
              `This adds $${linear(q, 0)}$ on the left instead of subtracting it, so the left side does not simplify to $${linear(p - q, b1)}$.`,
              `这里在左边加上了 $${linear(q, 0)}$，而不是减去，所以左边没有化简成 $${linear(p - q, b1)}$。`,
            ],
            [
              -x,
              `This has the wrong sign. Dividing $${b2 + b3 - b1}$ by $${a}$ gives $${x}$.`,
              `符号错了。$${b2 + b3 - b1}$ 除以 $${a}$ 得 $${x}$。`,
            ],
          ]),
          solution: t(
            `**Step 1: Simplify each side.**${steps(`${linear(p - q, b1)} = ${linear(r, b2 + b3)}`)}**Step 2: Collect terms and solve.** Subtract $${linear(r, 0)}$ and $${b1}$ from both sides:${chain(`${linear(a, 0)} = ${b2 + b3 - b1}`, `x = ${x}`)}**Check.** With $x = ${x}$, both sides of $${linear(p - q, b1)} = ${linear(r, b2 + b3)}$ equal $${side}$: $${times(p - q, paren(x))}${plus(b1)} = ${side}$ and $${times(r, paren(x))}${plus(b2 + b3)} = ${side}$.`,
            `**第一步：分别化简两边。**${steps(`${linear(p - q, b1)} = ${linear(r, b2 + b3)}`)}**第二步：移项合并并求解。** 两边同减 $${linear(r, 0)}$ 和 $${b1}$：${chain(`${linear(a, 0)} = ${b2 + b3 - b1}`, `x = ${x}`)}**检验。** 当 $x = ${x}$ 时，$${linear(p - q, b1)} = ${linear(r, b2 + b3)}$ 的两边都等于 $${side}$：$${times(p - q, paren(x))}${plus(b1)} = ${side}$，$${times(r, paren(x))}${plus(b2 + b3)} = ${side}$。`,
          ),
        });
      },
    ),
  ],
  t(
    "The equation $3x + 5 + 2x - 1 = 24$ has two $x$-terms and two constants on the left. Combined, they give $5x + 4 = 24$, so $5x = 20$ and $x = 4$.\n\nCheck: $12 + 5 + 8 - 1 = 24$.\n\nIn this lesson we combine like terms on one or both sides before solving a linear equation.",
    "方程 $3x + 5 + 2x - 1 = 24$ 的左边有两个含 $x$ 的项和两个常数项。合并后得 $5x + 4 = 24$，所以 $5x = 20$，$x = 4$。\n\n检验：$12 + 5 + 8 - 1 = 24$。\n\n本课我们先合并一边或两边的同类项，再解一元一次方程。",
  ),
);

/** manipulatingLinearEquationsContainingBinomials treats a repeated binomial as a single quantity. */
export const manipulatingLinearEquationsContainingBinomials = topic(
  "manipulating-linear-equations-containing-binomials",
  t("Manipulating Linear Equations Containing Binomials", "变形含二项式的一次方程"),
  t(
    "Find the value of a binomial such as $x - 4$ directly from an equation, without solving for $x$ first.",
    "不先求出 $x$，直接由方程求出 $x - 4$ 这类二项式的值。",
  ),
  ["equations-with-parentheses"],
  ["A-SSE.A.1", "A-REI.B.3"],
  [
    kp(
      "treating-a-binomial-as-one-quantity",
      t("Treating a binomial as one quantity", "把二项式看作一个整体"),
      t(
        "When a question asks for the value of a binomial that already appears in the equation, treat that binomial as a single unknown. If $3(x - 4) = 21$, then $x - 4$ is the number that gives $21$ when tripled, so $x - 4 = 7$. Finding $x$ first and then subtracting gives the same result with more work and more chances for error.\n\n> **Watch out.** The question asks for the binomial or a multiple of it, not for $x$. Divide by the factor outside the parentheses first, then apply the multiple the question asks for.",
        "当题目要求的二项式已经出现在方程中时，把它看作一个整体未知量。若 $3(x - 4) = 21$，则 $x - 4$ 乘以 $3$ 等于 $21$，所以 $x - 4 = 7$。先求 $x$ 再相减也能得到同样的结果，但步骤更多，更容易出错。\n\n> **注意。** 题目问的是二项式或它的倍数，而不是 $x$。先除以括号外的因数，再乘以题目要求的倍数。",
      ),
      (rng) => {
        const k = rng.int(2, 9);
        const p = rng.nonZero(-9, 9);
        const v = rng.nonZero(-9, 12);
        const m = rng.pick([1, 2, 3, 5, -1, -2]);
        const bin = linear(1, p);
        const value = m * v;
        const target = m === 1 ? bin : m === -1 ? `-(${bin})` : `${m}(${bin})`;
        return numberProblem({
          prompt: t(
            `If $${k}(${bin}) = ${k * v}$, what is the value of $${target}$?`,
            `若 $${k}(${bin}) = ${k * v}$，求 $${target}$ 的值。`,
          ),
          answer: value,
          mistakes: apart(value, [
            [
              v - p,
              "This is the value of $x$. The question asks for the binomial, which can be found without solving for $x$.",
              "这是 $x$ 的值。题目问的是二项式，不必解出 $x$ 就能求出。",
            ],
            [
              m * (v - p),
              `This multiplies $x$ by $${m}$ instead of multiplying the binomial $${bin}$.`,
              `这里是用 $${m}$ 乘以 $x$，而不是乘以二项式 $${bin}$。`,
            ],
            [
              k * v,
              `This is the value of $${k}(${bin})$, the left side. Dividing by $${k}$ gives the binomial itself.`,
              `这是左边 $${k}(${bin})$ 的值。除以 $${k}$ 才得到二项式本身。`,
            ],
            [
              m * k * v,
              `This multiplies the right side by $${m}$ without dividing by $${k}$ first.`,
              `这里没有先除以 $${k}$，就把右边乘以了 $${m}$。`,
            ],
          ]),
          solution: t(
            `**Step 1: Divide by the factor outside.** Divide both sides by $${k}$:${steps(`${bin} = ${v}`)}${m === 1 ? `**Step 2: Read off the value.** The question asks for $${bin}$ itself, so the value is $${value}$.` : `**Step 2: Take the multiple.**${steps(`${target} = ${m} \\times ${paren(v)} = ${value}`)}`}${m === 1 ? "\n\n" : ""}**Check.** Solving gives $x = ${v - p}$, and $${k}(${v - p}${plus(p)}) = ${k} \\times ${paren(v)} = ${k * v}$, as given.`,
            `**第一步：除以括号外的因数。** 两边同除以 $${k}$：${steps(`${bin} = ${v}`)}${m === 1 ? `**第二步：读出结果。** 题目问的就是 $${bin}$，所以值为 $${value}$。` : `**第二步：乘以所求的倍数。**${steps(`${target} = ${m} \\times ${paren(v)} = ${value}`)}`}${m === 1 ? "\n\n" : ""}**检验。** 解得 $x = ${v - p}$，而 $${k}(${v - p}${plus(p)}) = ${k} \\times ${paren(v)} = ${k * v}$，与已知相符。`,
          ),
        });
      },
    ),
    kp(
      "spotting-a-hidden-binomial",
      t("Spotting a hidden binomial", "发现隐藏的二项式"),
      t(
        "Sometimes the binomial is hidden: $5x - 10 = 35$ does not show $x - 2$, but factoring the left side does, since $5x - 10 = 5(x - 2)$. Then $5(x - 2) = 35$ gives $x - 2 = 7$. Factor out the common factor that makes the needed binomial appear.\n\n> **Watch out.** Factor out the number that leaves exactly the binomial in the parentheses, then divide the right side by that same number. Stopping at $x$, or forgetting to divide the right side, answers a different question.",
        "有时二项式是隐藏的：$5x - 10 = 35$ 中看不到 $x - 2$，但把左边因式分解就能看到，因为 $5x - 10 = 5(x - 2)$。于是 $5(x - 2) = 35$ 给出 $x - 2 = 7$。提取公因数，让所需的二项式出现。\n\n> **注意。** 提取的公因数要让括号里恰好剩下所需的二项式，右边也要除以同一个数。停在 $x$ 上，或者忘了除右边，回答的就是另一个问题了。",
      ),
      (rng) => {
        const k = rng.int(2, 9);
        const p = rng.nonZero(-9, 9);
        const v = rng.nonZero(-9, 12);
        const bin = linear(1, p);
        return numberProblem({
          prompt: t(`If $${eq(k, k * p, k * v)}$, what is the value of $${bin}$?`, `若 $${eq(k, k * p, k * v)}$，求 $${bin}$ 的值。`),
          answer: v,
          mistakes: apart(v, [
            [v - p, `This is the value of $x$. The question asks for $${bin}$.`, `这是 $x$ 的值。题目问的是 $${bin}$。`],
            [
              k * v,
              `This is the right side, $${k}$ times the binomial. Divide it by $${k}$.`,
              `这是右边，是二项式的 $${k}$ 倍。要把它除以 $${k}$。`,
            ],
            [
              k * v - k * p,
              `This is $${linear(k, 0)}$, the left side without its constant. The binomial is $\\frac{1}{${k}}$ of the whole left side.`,
              `这是去掉常数的 $${linear(k, 0)}$ 的值。二项式是整个左边的 $\\frac{1}{${k}}$。`,
            ],
            [
              v + p,
              `This gets the sign of $${p}$ wrong. With $x = ${v - p}$, the binomial is $${v - p}${plus(p)} = ${v}$.`,
              `这里 $${p}$ 的符号弄错了。当 $x = ${v - p}$ 时，二项式为 $${v - p}${plus(p)} = ${v}$。`,
            ],
          ]),
          solution: t(
            `**Step 1: Factor the left side.** Both terms are multiples of $${k}$:${steps(`${k}(${bin}) = ${k * v}`)}**Step 2: Divide both sides by the factor.**${steps(`${bin} = ${v}`)}**Check.** Solving gives $x = ${v - p}$, and $${k} \\times ${paren(v - p)}${plus(k * p)} = ${k * v}$, as given.`,
            `**第一步：把左边因式分解。** 两项都是 $${k}$ 的倍数：${steps(`${k}(${bin}) = ${k * v}`)}**第二步：两边同除以公因数。**${steps(`${bin} = ${v}`)}**检验。** 解得 $x = ${v - p}$，而 $${k} \\times ${paren(v - p)}${plus(k * p)} = ${k * v}$，与已知相符。`,
          ),
        });
      },
    ),
  ],
  t(
    "If $4(x + 3) = 28$, the quantity $x + 3$ is whatever gives $28$ when multiplied by $4$, so $x + 3 = 7$, with no need to find $x$ first.\n\nCheck: $x = 4$ gives $4(4 + 3) = 28$.\n\nIn this lesson we find the value of a binomial directly from an equation that contains it, even when it is hidden.",
    "若 $4(x + 3) = 28$，则 $x + 3$ 乘以 $4$ 等于 $28$，所以 $x + 3 = 7$，不必先求 $x$。\n\n检验：$x = 4$ 时，$4(4 + 3) = 28$。\n\n本课我们直接由含二项式的方程求出二项式的值，即使它是隐藏的。",
  ),
);

// ---------------------------------------------------------------------------
// Word problems and modeling

/** Step is one operation applied to a number in a word problem: adding, subtracting or multiplying by n. */
interface Step {
  readonly op: "add" | "sub" | "mul";
  readonly n: number;
}

/** stepFor builds a random operation of a word problem. */
function stepFor(rng: Rng): Step {
  return { op: rng.pick(["add", "sub", "mul"] as const), n: rng.int(2, 9) };
}

/** apply performs a step. */
const apply = (s: Step, v: Q) => (s.op === "add" ? v.add(Q.of(s.n)) : s.op === "sub" ? v.sub(Q.of(s.n)) : v.mul(Q.of(s.n)));

/** undo reverses a step. */
const undo = (s: Step, v: Q) => (s.op === "add" ? v.sub(Q.of(s.n)) : s.op === "sub" ? v.add(Q.of(s.n)) : v.div(Q.of(s.n)));

/** doEn and doZh name a step; undoEn and undoZh name its reverse. */
const doEn = (s: Step) => (s.op === "add" ? `add $${s.n}$` : s.op === "sub" ? `subtract $${s.n}$` : `multiply by $${s.n}$`);
const doZh = (s: Step) => (s.op === "add" ? `加上 $${s.n}$` : s.op === "sub" ? `减去 $${s.n}$` : `乘以 $${s.n}$`);
const undoEn = (s: Step) => (s.op === "add" ? `subtract $${s.n}$` : s.op === "sub" ? `add $${s.n}$` : `divide by $${s.n}$`);
const undoZh = (s: Step) => (s.op === "add" ? `减去 $${s.n}$` : s.op === "sub" ? `加上 $${s.n}$` : `除以 $${s.n}$`);

/** numericalWordProblems translates statements about an unknown number into linear equations. */
export const numericalWordProblems = topic(
  "numerical-word-problems",
  t("Numerical Word Problems", "数字应用题"),
  t("Translate statements about an unknown number into a linear equation and solve it.", "把关于未知数的叙述翻译成一次方程并求解。"),
  ["two-step-equations"],
  ["A-CED.A.1"],
  [
    kp(
      "translating-a-statement",
      t("Translating a statement into an equation", "把叙述翻译成方程"),
      t(
        "Let $n$ stand for the unknown number and translate the words in order: “times” multiplies, “more than” adds, “less than” subtracts in reverse order, and “the result is” becomes the equals sign. “$7$ less than $3$ times a number is $20$” becomes $3n - 7 = 20$, so $n = 9$.\n\n> **Watch out.** “$7$ less than $3n$” is $3n - 7$, not $7 - 3n$. When you solve, undo the addition or subtraction before the multiplication, and undo each with its opposite.",
        "设未知数为 $n$，按顺序翻译：“倍”表示乘，“多”表示加，“少”表示减，“结果是”就是等号。“一个数的 $3$ 倍减去 $7$ 等于 $20$”写成 $3n - 7 = 20$，所以 $n = 9$。\n\n> **注意。** “$3n$ 减去 $7$”是 $3n - 7$，不是 $7 - 3n$。求解时先撤销加减，再撤销乘法，每一步都用相反的运算。",
      ),
      (rng) => {
        const a = rng.int(2, 9);
        const b = rng.int(1, 20);
        const n = rng.int(-6, 15);
        const more = rng.bool();
        const c = more ? a * n + b : a * n - b;
        const prompt = more
          ? t(
              `When $${b}$ is added to $${a}$ times a number, the result is $${c}$. What is the number?`,
              `一个数的 $${a}$ 倍加上 $${b}$，结果是 $${c}$。这个数是多少？`,
            )
          : t(
              `$${b}$ less than $${a}$ times a number is $${c}$. What is the number?`,
              `一个数的 $${a}$ 倍减去 $${b}$，结果是 $${c}$。这个数是多少？`,
            );
        const equation = more ? `${a}n + ${b} = ${c}` : `${a}n - ${b} = ${c}`;
        return numberProblem({
          prompt,
          answer: n,
          mistakes: apart(n, [
            [
              Q.of(more ? c + b : c - b, a),
              `This ${more ? "adds" : "subtracts"} $${b}$ instead of ${more ? "subtracting" : "adding"} it. Undo ${more ? "an addition with a subtraction" : "a subtraction with an addition"}.`,
              `这里${more ? "加上" : "减去"}了 $${b}$，应当${more ? "减去" : "加上"}它。${more ? "加法要用减法撤销" : "减法要用加法撤销"}。`,
            ],
            [
              Q.of(c - a, b),
              `This swaps the roles of $${a}$ and $${b}$: the number is multiplied by $${a}$, and $${b}$ is ${more ? "added" : "subtracted"}.`,
              `这里把 $${a}$ 和 $${b}$ 的作用弄反了：这个数乘以 $${a}$，而 $${b}$ 是${more ? "加上" : "减去"}的。`,
            ],
            [
              Q.of(c, a),
              `This divides by $${a}$ without first undoing the ${more ? "addition" : "subtraction"} of $${b}$.`,
              `这里没有先撤销${more ? "加上" : "减去"} $${b}$，就直接除以了 $${a}$。`,
            ],
            [
              Q.of(more ? a * c + b : a * c - b),
              `This applies the operations to the result $${c}$ instead of undoing them.`,
              `这里是对结果 $${c}$ 再做一遍这些运算，而不是撤销它们。`,
            ],
          ]),
          solution: t(
            `**Step 1: Write the equation.** Let $n$ be the number. The statement says${steps(equation)}**Step 2: Solve.** ${more ? `Subtract $${b}$` : `Add $${b}$`}, then divide by $${a}$:${steps(`${a}n = ${more ? c - b : c + b}`, `n = ${n}`)}**Check.** $${a} \\times ${paren(n)} ${more ? "+" : "-"} ${b} = ${c}$, the stated result.`,
            `**第一步：列方程。** 设这个数为 $n$。叙述给出${steps(equation)}**第二步：求解。** ${more ? `减去 $${b}$` : `加上 $${b}$`}，再除以 $${a}$：${steps(`${a}n = ${more ? c - b : c + b}`, `n = ${n}`)}**检验。** $${a} \\times ${paren(n)} ${more ? "+" : "-"} ${b} = ${c}$，正是所说的结果。`,
          ),
        });
      },
    ),
    kp(
      "two-numbers-from-a-sum-and-a-difference",
      t("Two numbers from their sum and difference", "由和与差求两个数"),
      t(
        "When two numbers are described together, write both in terms of one unknown. If the sum is $40$ and one number is $6$ more than the other, call the smaller $n$ and the larger $n + 6$. Then $n + (n + 6) = 40$, so $2n = 34$, $n = 17$, and the larger number is $23$.\n\n> **Watch out.** After solving for $n$, check which number the question asks for: $n$ is the smaller one, and the larger is $n$ plus the difference. Splitting the sum in half ignores the difference.",
        "当题目同时描述两个数时，用一个未知数表示两者。若两数之和为 $40$，且一个数比另一个大 $6$，设较小的数为 $n$，较大的数为 $n + 6$。则 $n + (n + 6) = 40$，$2n = 34$，$n = 17$，较大的数是 $23$。\n\n> **注意。** 解出 $n$ 后，看清题目问的是哪个数：$n$ 是较小的数，较大的数是 $n$ 加上差。把和平均分成两半，就忽略了差。",
      ),
      (rng) => {
        const small = rng.int(-5, 40);
        const d = rng.int(2, 19);
        const big = small + d;
        const s = small + big;
        const askBig = rng.bool();
        const answer = askBig ? big : small;
        return numberProblem({
          prompt: t(
            `The sum of two numbers is $${s}$, and one number is $${d}$ more than the other. What is the ${askBig ? "larger" : "smaller"} number?`,
            `两个数之和是 $${s}$，其中一个数比另一个大 $${d}$。${askBig ? "较大" : "较小"}的数是多少？`,
          ),
          answer,
          mistakes: apart(answer, [
            askBig
              ? [small, `This is the smaller number. The larger one is $${d}$ more.`, `这是较小的数。较大的数比它大 $${d}$。`]
              : [big, `This is the larger number. The smaller one is $${d}$ less.`, `这是较大的数。较小的数比它小 $${d}$。`],
            [s - d, `This is $2n$, twice the smaller number. Divide by $2$.`, `这是 $2n$，即较小数的 $2$ 倍。还要除以 $2$。`],
            [
              Q.of(s, 2),
              `This splits the sum in half, as if the numbers were equal. One is $${d}$ more than the other.`,
              `这里把和平均分成了两半，好像两个数相等。实际上一个比另一个大 $${d}$。`,
            ],
            [s + d, "This is twice the larger number. Divide by $2$.", "这是较大数的 $2$ 倍。还要除以 $2$。"],
          ]),
          solution: t(
            `**Step 1: Write both numbers with one unknown.** Let the smaller number be $n$, so the larger is $n + ${d}$:${steps(`n + (n + ${d}) = ${s}`)}**Step 2: Solve.**${steps(`2n = ${s - d}`, `n = ${small}`)}The smaller number is $${small}$ and the larger is $${small} + ${d} = ${big}$.\n\n**Check.** $${small} + ${paren(big)} = ${s}$ and $${big} - ${paren(small)} = ${d}$.`,
            `**第一步：用一个未知数表示两个数。** 设较小的数为 $n$，则较大的数为 $n + ${d}$：${steps(`n + (n + ${d}) = ${s}`)}**第二步：求解。**${steps(`2n = ${s - d}`, `n = ${small}`)}较小的数是 $${small}$，较大的数是 $${small} + ${d} = ${big}$。\n\n**检验。** $${small} + ${paren(big)} = ${s}$，$${big} - ${paren(small)} = ${d}$。`,
          ),
        });
      },
    ),
  ],
  t(
    "“Five more than twice a number is $17$” becomes $2n + 5 = 17$. Subtracting $5$ gives $2n = 12$, so the number is $6$.\n\nCheck: $2 \\times 6 + 5 = 17$.\n\nIn this lesson we translate statements about unknown numbers into linear equations and solve them.",
    "“一个数的 $2$ 倍加上 $5$ 等于 $17$”写成 $2n + 5 = 17$。减去 $5$ 得 $2n = 12$，所以这个数是 $6$。\n\n检验：$2 \\times 6 + 5 = 17$。\n\n本课我们把关于未知数的叙述翻译成一次方程并求解。",
  ),
);

/** multistepNumericalWordProblems undoes a chain of operations, or solves an equation with the unknown on both sides. */
export const multistepNumericalWordProblems = topic(
  "multistep-numerical-word-problems",
  t("Multistep Numerical Word Problems", "多步数字应用题"),
  t(
    "Solve word problems in which a number goes through several operations, or is compared with a multiple of itself.",
    "解决一个数经过多次运算，或与自身的倍数比较的应用题。",
  ),
  ["numerical-word-problems"],
  ["A-CED.A.1"],
  [
    kp(
      "undoing-a-chain-of-operations",
      t("Undoing a chain of operations", "逆推一连串运算"),
      t(
        "If a number goes through several operations in a row, work backward from the result and undo each operation in reverse order: undo the last operation first. Multiplication is undone by division and addition by subtraction. If a number is doubled, then $5$ is subtracted, giving $17$, add $5$ to get $22$ and then halve to get $11$.\n\n> **Watch out.** Undo the operations in reverse order, the last one first, and undo all of them: stopping after one or two leaves a number partway through the chain.",
        "如果一个数依次经过几次运算，就从结果出发倒推，按相反的顺序撤销每次运算：先撤销最后一步。乘法用除法撤销，加法用减法撤销。若一个数先乘以 $2$ 再减去 $5$ 得 $17$，先加 $5$ 得 $22$，再除以 $2$ 得 $11$。\n\n> **注意。** 要按相反的顺序撤销运算，先撤销最后一步，而且每一步都要撤销：只撤销一两步，得到的只是运算中途的一个数。",
      ),
      (rng) => {
        let chain3: Step[] = [];
        do chain3 = [stepFor(rng), stepFor(rng), stepFor(rng)];
        while (!chain3.some((c) => c.op === "mul"));
        const [s1, s2, s3] = chain3 as [Step, Step, Step];
        const n = Q.of(rng.int(-5, 12));
        const result = apply(s3, apply(s2, apply(s1, n)));
        const back = [undo(s3, result), undo(s2, undo(s3, result))];
        const forward = undo(s3, undo(s2, undo(s1, result)));
        const inOrder = undo(s1, undo(s2, undo(s3, result)));
        const after1 = apply(s1, n);
        const after2 = apply(s2, after1);
        const plusOne = apply(s3, apply(s2, apply(s1, inOrder.add(Q.one))));
        return numberProblem({
          prompt: t(
            `Start with a number, ${doEn(s1)}, then ${doEn(s2)}, and then ${doEn(s3)}. The result is $${result.toLatex()}$. What was the number?`,
            `从一个数开始，先${doZh(s1)}，再${doZh(s2)}，然后${doZh(s3)}，结果是 $${result.toLatex()}$。原来的数是多少？`,
          ),
          answer: n,
          mistakes: apart(n, [
            [
              forward,
              "This undoes the operations in the order they were done. Undo the last operation first.",
              "这里按原来的顺序撤销运算。应当先撤销最后一步。",
            ],
            [
              inOrder.add(Q.one),
              `Starting from this number, the three operations give $${plusOne.toLatex()}$, not $${result.toLatex()}$.`,
              `从这个数出发，做这三步运算得到 $${plusOne.toLatex()}$，而不是 $${result.toLatex()}$。`,
            ],
            [back[0]!, "This undoes only the last operation. Two more remain.", "这里只撤销了最后一步运算，还有两步没有撤销。"],
            [
              back[1]!,
              `This undoes only the last two operations. The first one remains: ${undoEn(s1)}.`,
              `这里只撤销了后两步运算。第一步还没有撤销：${undoZh(s1)}。`,
            ],
            [result, "This is the result itself. The operations still have to be undone.", "这是结果本身，还要把运算撤销。"],
          ]),
          solution: t(
            `**Step 1: Undo the last operation.** Starting from $${result.toLatex()}$, ${undoEn(s3)} to get $${back[0]!.toLatex()}$.\n\n**Step 2: Undo the middle operation.** ${undoEn(s2).replace(/^./, (c) => c.toUpperCase())} to get $${back[1]!.toLatex()}$.\n\n**Step 3: Undo the first operation.** ${undoEn(s1).replace(/^./, (c) => c.toUpperCase())} to get $${n.toLatex()}$.\n\n**Check.** Going forward from $${n.toLatex()}$: ${doEn(s1)} to get $${after1.toLatex()}$, ${doEn(s2)} to get $${after2.toLatex()}$, and ${doEn(s3)} to get $${result.toLatex()}$.`,
            `**第一步：撤销最后一步运算。** 从 $${result.toLatex()}$ 开始，${undoZh(s3)}得 $${back[0]!.toLatex()}$。\n\n**第二步：撤销中间一步运算。** ${undoZh(s2)}得 $${back[1]!.toLatex()}$。\n\n**第三步：撤销第一步运算。** ${undoZh(s1)}得 $${n.toLatex()}$。\n\n**检验。** 从 $${n.toLatex()}$ 正向计算：${doZh(s1)}得 $${after1.toLatex()}$，${doZh(s2)}得 $${after2.toLatex()}$，${doZh(s3)}得 $${result.toLatex()}$。`,
          ),
        });
      },
    ),
    kp(
      "comparing-a-number-with-a-multiple-of-itself",
      t("Comparing a number with a multiple of itself", "把一个数与它的倍数比较"),
      t(
        "Some statements use the unknown number on both sides. “When $4$ is added to a number and the sum is tripled, the result is $10$ more than twice the number” becomes $3(n + 4) = 2n + 10$. Expanding gives $3n + 12 = 2n + 10$, so $n = -2$.\n\n> **Watch out.** The multiplier applies to the whole sum: $3(n + 4)$ is $3n + 12$, not $3n + 4$. Then collect the $n$-terms on one side by subtracting, not adding.",
        "有些叙述在等号两边都用到未知数。“一个数加 $4$ 后再乘以 $3$，结果比这个数的 $2$ 倍多 $10$”写成 $3(n + 4) = 2n + 10$。展开得 $3n + 12 = 2n + 10$，所以 $n = -2$。\n\n> **注意。** 乘数作用于整个和：$3(n + 4)$ 是 $3n + 12$，不是 $3n + 4$。然后用减法把含 $n$ 的项移到同一边，而不是用加法。",
      ),
      (rng) => {
        const a = rng.int(1, 9);
        const k = rng.int(2, 6);
        const m = rng.int(1, 9);
        if (m === k) return multistepNumericalWordProblems.knowledgePoints[1]!.generate(rng);
        const n = rng.int(-8, 15);
        // k(n + a) = mn + c
        const c = k * (n + a) - m * n;
        const twice = m === 1 ? "the number" : `$${m}$ times the number`;
        const twiceZh = m === 1 ? "这个数" : `这个数的 $${m}$ 倍`;
        const rel = c >= 0 ? `$${c}$ more than ${twice}` : `$${-c}$ less than ${twice}`;
        const relZh = c >= 0 ? `比${twiceZh}多 $${c}$` : `比${twiceZh}少 $${-c}$`;
        const side = k * (n + a);
        return numberProblem({
          prompt: t(
            `When $${a}$ is added to a number and the sum is multiplied by $${k}$, the result is ${rel}. What is the number?`,
            `一个数加上 $${a}$ 后再乘以 $${k}$，结果${relZh}。这个数是多少？`,
          ),
          answer: n,
          mistakes: apart(n, [
            [
              Q.of(c - a, k - m),
              `This multiplies only $n$ by $${k}$, not the $${a}$ added to it. The product is $${linear(k, k * a, "n")}$.`,
              `这里只把 $n$ 乘以了 $${k}$，没有乘加上的 $${a}$。乘积是 $${linear(k, k * a, "n")}$。`,
            ],
            [
              Q.of(c - k * a, k + m),
              `This adds $${linear(m, 0, "n")}$ to the left side instead of subtracting it from both sides.`,
              `这里把 $${linear(m, 0, "n")}$ 加到了左边，而不是两边同减它。`,
            ],
            [
              -n,
              `This has the wrong sign. Dividing $${c - k * a}$ by $${k - m}$ gives $${n}$.`,
              `符号错了。$${c - k * a}$ 除以 $${k - m}$ 得 $${n}$。`,
            ],
            [
              Q.of(c + k * a, k - m),
              `This adds $${k * a}$ to the right side instead of subtracting it.`,
              `这里把 $${k * a}$ 加到了右边，而不是减去。`,
            ],
          ]),
          solution: t(
            `**Step 1: Write and expand the equation.** Let the number be $n$:${steps(`${k}(n + ${a}) = ${linear(m, c, "n")}`, `${linear(k, k * a, "n")} = ${linear(m, c, "n")}`)}**Step 2: Collect terms and solve.** Subtract $${linear(m, 0, "n")}$ and $${k * a}$ from both sides:${chain(`${linear(k - m, 0, "n")} = ${c - k * a}`, `n = ${n}`)}**Check.** With $n = ${n}$, the left side is $${k}(${n} + ${a}) = ${side}$ and the right side is $${times(m, paren(n))}${plus(c)} = ${side}$.`,
            `**第一步：列方程并展开。** 设这个数为 $n$：${steps(`${k}(n + ${a}) = ${linear(m, c, "n")}`, `${linear(k, k * a, "n")} = ${linear(m, c, "n")}`)}**第二步：移项合并并求解。** 两边同减 $${linear(m, 0, "n")}$ 和 $${k * a}$：${chain(`${linear(k - m, 0, "n")} = ${c - k * a}`, `n = ${n}`)}**检验。** 当 $n = ${n}$ 时，左边为 $${k}(${n} + ${a}) = ${side}$，右边为 $${times(m, paren(n))}${plus(c)} = ${side}$。`,
          ),
        });
      },
    ),
  ],
  t(
    "A number is tripled, then $4$ is added, and the result is $19$. Working backward, subtract $4$ to get $15$, then divide by $3$ to get $5$.\n\nCheck: $3 \\times 5 + 4 = 19$.\n\nIn this lesson we undo chains of operations and solve statements that compare a number with a multiple of itself.",
    "一个数乘以 $3$，再加上 $4$，结果是 $19$。倒推：减去 $4$ 得 $15$，再除以 $3$ 得 $5$。\n\n检验：$3 \\times 5 + 4 = 19$。\n\n本课我们逆推一连串运算，并解把一个数与它的倍数比较的问题。",
  ),
);

/** Charge is a pricing context for linear models: a first unit at one price and further units at another. */
interface Charge {
  readonly en: (first: number, each: number) => string;
  readonly zh: (first: number, each: number) => string;
  readonly unitEn: string;
  readonly unitZh: string;
}

const charges: readonly Charge[] = [
  {
    en: (f, e) => `A plumber charges $\\$${f}$ for the first hour of work and $\\$${e}$ for each additional hour.`,
    zh: (f, e) => `一位水管工第一小时收费 $${f}$ 美元，之后每小时收费 $${e}$ 美元。`,
    unitEn: "hours",
    unitZh: "小时",
  },
  {
    en: (f, e) => `A taxi ride costs $\\$${f}$ for the first mile and $\\$${e}$ for each additional mile.`,
    zh: (f, e) => `乘坐出租车第一英里收费 $${f}$ 美元，之后每英里收费 $${e}$ 美元。`,
    unitEn: "miles",
    unitZh: "英里",
  },
  {
    en: (f, e) => `A parking garage charges $\\$${f}$ for the first day and $\\$${e}$ for each additional day.`,
    zh: (f, e) => `一个停车场第一天收费 $${f}$ 美元，之后每天收费 $${e}$ 美元。`,
    unitEn: "days",
    unitZh: "天",
  },
];

/** linearModelsPresentedInUnsimplifiedForm reads rates and starting values from models such as C = 50 + 30(h − 1). */
export const linearModelsPresentedInUnsimplifiedForm = topic(
  "linear-models-presented-in-unsimplified-form",
  t("Linear Models Presented in Unsimplified Form", "未化简形式的线性模型"),
  t(
    "Work with linear models written as a first charge plus a rate times the remaining units, such as $C = 50 + 30(h - 1)$.",
    "处理写成“首段费用加上单价乘以剩余数量”形式的线性模型，例如 $C = 50 + 30(h - 1)$。",
  ),
  ["interpreting-linear-expressions", "equations-with-parentheses"],
  ["A-SSE.A.1", "F-LE.B.5"],
  [
    kp(
      "simplifying-the-model",
      t("Simplifying the model", "化简模型"),
      t(
        "A model like $C = 50 + 30(h - 1)$ says the first hour costs $50$ and each hour after the first costs $30$. Expanding gives $C = 30h + 20$: the slope $30$ is still the cost per additional hour, but the constant $20$ is not the cost of the first hour. Expand and collect terms to write the model as $C = mh + b$.\n\n> **Watch out.** Expanding $30(h - 1)$ gives $30h - 30$, so the constant becomes $50 - 30 = 20$. The constant $b$ is the first charge minus one rate, not the first charge, and $m$ is the rate.",
        "像 $C = 50 + 30(h - 1)$ 这样的模型表示第一小时收费 $50$，之后每小时收费 $30$。展开得 $C = 30h + 20$：斜率 $30$ 仍然是每增加一小时的费用，但常数 $20$ 并不是第一小时的费用。展开并合并同类项，把模型写成 $C = mh + b$ 的形式。\n\n> **注意。** 展开 $30(h - 1)$ 得 $30h - 30$，所以常数变为 $50 - 30 = 20$。常数 $b$ 是首段费用减去一个单价，而不是首段费用本身；$m$ 才是单价。",
      ),
      (rng) => {
        const each = rng.int(3, 40);
        const first = each + rng.int(2, 60);
        const ch = rng.pick(charges);
        const b = first - each;
        const askSlope = rng.bool();
        const answer = askSlope ? each : b;
        return numberProblem({
          prompt: t(
            `${ch.en(first, each)} The total cost, in dollars, for $n$ ${ch.unitEn} is $C = ${first} + ${each}(n - 1)$. When this is written as $C = mn + b$, what is the value of $${askSlope ? "m" : "b"}$?`,
            `${ch.zh(first, each)}$n$ ${ch.unitZh}的总费用（美元）为 $C = ${first} + ${each}(n - 1)$。把它写成 $C = mn + b$ 的形式时，$${askSlope ? "m" : "b"}$ 的值是多少？`,
          ),
          answer,
          mistakes: apart(answer, [
            askSlope
              ? [b, "This is $b$, the constant term. The value of $m$ is the coefficient of $n$.", "这是常数项 $b$。$m$ 是 $n$ 的系数。"]
              : [
                  each,
                  "This is $m$, the cost of each additional unit. The value of $b$ is the constant term.",
                  "这是 $m$，即每增加一个单位的费用。$b$ 是常数项。",
                ],
            askSlope
              ? [
                  first,
                  "This is the charge for the first unit, not the rate for each additional unit.",
                  "这是第一个单位的收费，不是之后每个单位的费率。",
                ]
              : [
                  first,
                  `This is the charge for the first unit. Expanding $${each}(n - 1)$ subtracts $${each}$ from it.`,
                  `这是第一个单位的收费。展开 $${each}(n - 1)$ 时要从中减去 $${each}$。`,
                ],
            [
              first + each,
              `This adds $${each}$ instead of subtracting it: $${each}(n - 1) = ${each}n - ${each}$.`,
              `这里加上了 $${each}$，而不是减去：$${each}(n - 1) = ${each}n - ${each}$。`,
            ],
            askSlope
              ? [
                  -each,
                  `The rate is positive: each additional unit adds $${each}$ dollars.`,
                  `费率是正的：每增加一个单位就多 $${each}$ 美元。`,
                ]
              : [
                  -each,
                  `This is the constant from $${each}(n - 1)$ alone. It still has to be added to $${first}$.`,
                  `这只是 $${each}(n - 1)$ 展开后的常数，还要与 $${first}$ 相加。`,
                ],
          ]),
          solution: t(
            `**Step 1: Expand the parentheses.**${steps(`C = ${first} + ${each}n - ${each}`)}**Step 2: Collect the constants.**${steps(`C = ${each}n + ${b}`)}So $m = ${each}$ and $b = ${b}$.\n\n**Check.** For $n = 1$ the simplified model gives $${each} + ${b} = ${first}$, the charge for the first unit, just as the original model does.`,
            `**第一步：展开括号。**${steps(`C = ${first} + ${each}n - ${each}`)}**第二步：合并常数。**${steps(`C = ${each}n + ${b}`)}所以 $m = ${each}$，$b = ${b}$。\n\n**检验。** 当 $n = 1$ 时，化简后的模型给出 $${each} + ${b} = ${first}$，正是第一个单位的收费，与原模型一致。`,
          ),
        });
      },
    ),
    kp(
      "solving-the-model-for-an-input",
      t("Finding the input for a given total", "由总量求输入"),
      t(
        "To find how many units give a certain total, substitute the total and solve, keeping the binomial together at first. If $C = 50 + 30(h - 1)$ and $C = 230$, then $30(h - 1) = 180$, so $h - 1 = 6$ and $h = 7$. Undo the first charge, then the rate, then the shift.\n\n> **Watch out.** Dividing by the rate gives $h - 1$, the number of units after the first. Add $1$ at the end to count the first unit too.",
        "要求出多少数量对应某个总量，把总量代入并求解，先把二项式看作一个整体。若 $C = 50 + 30(h - 1)$ 且 $C = 230$，则 $30(h - 1) = 180$，$h - 1 = 6$，$h = 7$。依次撤销首段费用、单价和平移。\n\n> **注意。** 除以单价得到的是 $h - 1$，即第一个单位之后的数量。最后要加上 $1$，把第一个单位也算进去。",
      ),
      (rng) => {
        const each = rng.int(3, 40);
        const first = each + rng.int(2, 60);
        const ch = rng.pick(charges);
        const n = rng.int(2, 20);
        const total = first + each * (n - 1);
        return numberProblem({
          prompt: t(
            `${ch.en(first, each)} The total cost, in dollars, for $n$ ${ch.unitEn} is $C = ${first} + ${each}(n - 1)$. For how many ${ch.unitEn} is the total cost $\\$${total}$?`,
            `${ch.zh(first, each)}$n$ ${ch.unitZh}的总费用（美元）为 $C = ${first} + ${each}(n - 1)$。总费用为 $${total}$ 美元时，$n$ 是多少？`,
          ),
          answer: n,
          mistakes: apart(n, [
            [
              n - 1,
              "This is $n - 1$, the number of units after the first. Add $1$ to count the first unit.",
              "这是 $n - 1$，即第一个单位之后的数量。要加上 $1$，把第一个单位算进去。",
            ],
            [
              Q.of(total, each),
              `This divides the whole total by $${each}$, but the first unit costs $${first}$, not $${each}$.`,
              `这里把总费用直接除以 $${each}$，但第一个单位收费 $${first}$，不是 $${each}$。`,
            ],
            [
              Q.of(total - first, each).add(Q.of(-1)),
              `This subtracts $1$ at the end instead of adding it. From $n - 1 = ${n - 1}$, add $1$.`,
              `这里最后减去了 $1$，而不是加上。由 $n - 1 = ${n - 1}$，应加上 $1$。`,
            ],
            [
              n + 1,
              `This counts one unit too many. For $${n + 1}$ ${ch.unitEn} the cost would be $${total + each}$ dollars.`,
              `这里多算了一个单位。$${n + 1}$ ${ch.unitZh}的费用是 $${total + each}$ 美元。`,
            ],
          ]),
          solution: t(
            `**Step 1: Undo the first charge.** Substitute the total and subtract $${first}$:${steps(`${first} + ${each}(n - 1) = ${total}`, `${each}(n - 1) = ${total - first}`)}**Step 2: Undo the rate and the shift.** Divide by $${each}$, then add $1$:${steps(`n - 1 = ${n - 1}`, `n = ${n}`)}**Check.** $${first} + ${each} \\times ${n - 1} = ${total}$ dollars.`,
            `**第一步：撤销首段费用。** 代入总费用，减去 $${first}$：${steps(`${first} + ${each}(n - 1) = ${total}`, `${each}(n - 1) = ${total - first}`)}**第二步：撤销单价和平移。** 除以 $${each}$，再加上 $1$：${steps(`n - 1 = ${n - 1}`, `n = ${n}`)}**检验。** $${first} + ${each} \\times ${n - 1} = ${total}$ 美元。`,
          ),
        });
      },
    ),
  ],
  t(
    "A bike rental charges $\\$12$ for the first hour and $\\$5$ for each hour after that, so $C = 12 + 5(h - 1)$. Expanding gives $C = 5h + 7$, and for $4$ hours the cost is $5 \\times 4 + 7 = 27$ dollars.\n\nCheck: $12 + 5 \\times 3 = 27$.\n\nIn this lesson we simplify linear models written as a first charge plus a rate, and solve them for an input.",
    "租自行车第一小时收费 $12$ 美元，之后每小时收费 $5$ 美元，所以 $C = 12 + 5(h - 1)$。展开得 $C = 5h + 7$，租 $4$ 小时的费用是 $5 \\times 4 + 7 = 27$ 美元。\n\n检验：$12 + 5 \\times 3 = 27$。\n\n本课我们化简写成“首段费用加单价”形式的线性模型，并由总量求输入。",
  ),
);

/** modelingGeometryProblemsUsingLinearEquations sets up linear equations from perimeters and angle sums. */
export const modelingGeometryProblemsUsingLinearEquations = topic(
  "modeling-geometry-problems-using-linear-equations",
  t("Modeling Geometry Problems Using Linear Equations", "用一次方程建模几何问题"),
  t(
    "Set up and solve linear equations from perimeters of rectangles and from the angle sum of a triangle.",
    "根据长方形的周长和三角形的内角和列出并求解一次方程。",
  ),
  ["modeling-with-linear-equations", "perimeter", "angles-of-a-triangle"],
  ["A-CED.A.1", "8.G.A.5"],
  [
    kp(
      "rectangles-with-related-sides",
      t("Rectangles with related sides", "边长相关的长方形"),
      t(
        "If one side of a rectangle is described in terms of the other, call the shorter side $w$ and write the longer side using $w$. The perimeter is $2(\\text{length} + \\text{width})$. A rectangle whose length is $3$ more than twice its width and whose perimeter is $42$ gives $2(w + 2w + 3) = 42$, so $6w + 6 = 42$ and $w = 6$.\n\n> **Watch out.** The perimeter counts each side twice, so length plus width is half the perimeter. After finding $w$, check whether the question asks for the width or the length.",
        "如果长方形的一条边用另一条边来描述，就设较短的边为 $w$，用 $w$ 表示较长的边。周长等于 $2(\\text{长} + \\text{宽})$。长比宽的 $2$ 倍多 $3$、周长为 $42$ 的长方形给出 $2(w + 2w + 3) = 42$，所以 $6w + 6 = 42$，$w = 6$。\n\n> **注意。** 周长把每条边都算了两次，所以长加宽只是周长的一半。求出 $w$ 后，看清题目问的是宽还是长。",
      ),
      (rng) => {
        const k = rng.int(1, 4);
        const d = rng.int(1, 9);
        const w = rng.int(2, 20);
        const l = k * w + d;
        const p = 2 * (w + l);
        const askLength = rng.bool();
        const answer = askLength ? l : w;
        const rel = k === 1 ? `$${d}$ more than its width` : `$${d}$ more than $${k}$ times its width`;
        const relZh = k === 1 ? `比宽多 $${d}$` : `比宽的 $${k}$ 倍多 $${d}$`;
        return numberProblem({
          prompt: t(
            `The length of a rectangle is ${rel}. The perimeter of the rectangle is $${p}$ centimeters. What is the ${askLength ? "length" : "width"} of the rectangle, in centimeters?`,
            `一个长方形的长${relZh}，周长是 $${p}$ 厘米。这个长方形的${askLength ? "长" : "宽"}是多少厘米？`,
          ),
          answer,
          unit: "cm",
          mistakes: apart(answer, [
            askLength
              ? [w, "This is the width. The question asks for the length.", "这是宽。题目问的是长。"]
              : [l, "This is the length. The question asks for the width.", "这是长。题目问的是宽。"],
            [
              Q.of(p - d, k + 1),
              "This uses the perimeter as length plus width. The perimeter counts each side twice.",
              "这里把周长当成了长加宽。周长把每条边都算了两次。",
            ],
            [
              Q.of(p - 2 * d, 2 * (k + 1)).add(Q.of(askLength ? d : 0)),
              `This adds $${d}$ to the width without first multiplying the width by $${k}$.`,
              `这里没有先把宽乘以 $${k}$，就加上了 $${d}$。`,
            ],
            [Q.of(p, 2), "This is half the perimeter, the length and the width together.", "这是周长的一半，即长与宽的和。"],
          ]),
          solution: t(
            `**Step 1: Write the sides with one unknown.** Let the width be $w$, so the length is $${linear(k, d, "w")}$.\n\n**Step 2: Use the perimeter.**${steps(`2(w + ${linear(k, d, "w")}) = ${p}`, `${linear(2 * (k + 1), 2 * d, "w")} = ${p}`, `${linear(2 * (k + 1), 0, "w")} = ${p - 2 * d}`, `w = ${w}`)}The width is $${w}$ centimeters and the length is $${k === 1 ? "" : `${k} \\times `}${w} + ${d} = ${l}$ centimeters.\n\n**Check.** $2(${l} + ${w}) = ${p}$ centimeters, the given perimeter.`,
            `**第一步：用一个未知数表示两边。** 设宽为 $w$，则长为 $${linear(k, d, "w")}$。\n\n**第二步：利用周长。**${steps(`2(w + ${linear(k, d, "w")}) = ${p}`, `${linear(2 * (k + 1), 2 * d, "w")} = ${p}`, `${linear(2 * (k + 1), 0, "w")} = ${p - 2 * d}`, `w = ${w}`)}宽是 $${w}$ 厘米，长是 $${k === 1 ? "" : `${k} \\times `}${w} + ${d} = ${l}$ 厘米。\n\n**检验。** $2(${l} + ${w}) = ${p}$ 厘米，正是已知的周长。`,
          ),
        });
      },
    ),
    kp(
      "angles-of-a-triangle-in-terms-of-x",
      t("Triangle angles in terms of x", "用 x 表示的三角形内角"),
      t(
        "The three angles of a triangle add up to $180^\\circ$. When the angles are given as expressions in $x$, add the expressions, set the sum equal to $180$, and solve. Angles of $x^\\circ$, $2x^\\circ$ and $(x + 20)^\\circ$ give $4x + 20 = 180$, so $x = 40$ and the angles are $40^\\circ$, $80^\\circ$ and $60^\\circ$.\n\n> **Watch out.** The angles of a triangle add up to $180^\\circ$, not $360^\\circ$. When the question asks for an angle, substitute $x$ into each expression; $x$ itself is usually not an angle of the triangle.",
        "三角形三个内角之和为 $180^\\circ$。当内角用含 $x$ 的式子表示时，把它们相加，令和等于 $180$ 并求解。内角为 $x^\\circ$、$2x^\\circ$、$(x + 20)^\\circ$ 时，$4x + 20 = 180$，所以 $x = 40$，三个角分别是 $40^\\circ$、$80^\\circ$、$60^\\circ$。\n\n> **注意。** 三角形的内角和是 $180^\\circ$，不是 $360^\\circ$。题目问角时，要把 $x$ 代入每个式子；$x$ 本身通常不是三角形的一个角。",
      ),
      (rng) => {
        for (;;) {
          const a1 = rng.int(1, 4);
          const a2 = rng.int(1, 4);
          const a3 = rng.int(1, 3);
          const b2 = rng.int(-20, 30);
          const b3 = rng.int(-20, 30);
          const s = a1 + a2 + a3;
          const rest = 180 - b2 - b3;
          if (rest % s !== 0) continue;
          const x = rest / s;
          const angles = [a1 * x, a2 * x + b2, a3 * x + b3];
          if (angles.some((v) => v <= 0)) continue;
          const largest = Math.max(...angles);
          const askX = rng.bool();
          const answer = askX ? x : largest;
          const e1 = linear(a1, 0);
          const e2 = linear(a2, b2);
          const e3 = linear(a3, b3);
          return numberProblem({
            prompt: t(
              `The angles of a triangle measure $(${e1})^\\circ$, $(${e2})^\\circ$ and $(${e3})^\\circ$. What is ${askX ? "the value of $x$" : "the measure, in degrees, of the largest angle"}?`,
              `一个三角形的三个内角分别是 $(${e1})^\\circ$、$(${e2})^\\circ$ 和 $(${e3})^\\circ$。${askX ? "$x$ 的值" : "最大的角是多少度"}？`,
            ),
            answer,
            mistakes: apart(answer, [
              askX
                ? [largest, "This is the largest angle. The question asks for $x$.", "这是最大的角。题目问的是 $x$。"]
                : [
                    x,
                    "This is the value of $x$. Substitute it into each expression to find the angles.",
                    "这是 $x$ 的值。要把它代入每个式子求出各角。",
                  ],
              [
                Q.of(180 + b2 + b3, s),
                `This adds the constants to $180$ instead of subtracting them.`,
                `这里把常数加到了 $180$ 上，而不是减去。`,
              ],
              [
                Q.of(360 - b2 - b3, s),
                "This uses $360^\\circ$, the angle sum of a quadrilateral. The angles of a triangle add up to $180^\\circ$.",
                "这里用了 $360^\\circ$，那是四边形的内角和。三角形的内角和是 $180^\\circ$。",
              ],
              [Math.min(...angles), "This is the smallest angle of the triangle.", "这是三角形中最小的角。"],
            ]),
            solution: t(
              `**Step 1: Set the sum equal to $180$.** Add the three expressions:${chain(`${linear(s, b2 + b3)} = 180`, `${linear(s, 0)} = ${rest}`, `x = ${x}`)}**Step 2: Find the angles.** Substituting $x = ${x}$ gives angles of $${angles.join("^\\circ$, $")}^\\circ$, so the largest is $${largest}^\\circ$.\n\n**Check.** $${angles.join(" + ")} = 180$.`,
              `**第一步：令内角和等于一百八十度。** 把三个式子相加：${chain(`${linear(s, b2 + b3)} = 180`, `${linear(s, 0)} = ${rest}`, `x = ${x}`)}**第二步：求出各角。** 代入 $x = ${x}$，三个角分别是 $${angles.join("^\\circ$、$")}^\\circ$，最大的角是 $${largest}^\\circ$。\n\n**检验。** $${angles.join(" + ")} = 180$。`,
            ),
          });
        }
      },
    ),
  ],
  t(
    "A rectangle whose length is $4$ more than its width and whose perimeter is $28$ has sides $w$ and $w + 4$, so $2(w + w + 4) = 28$, $4w + 8 = 28$ and $w = 5$.\n\nCheck: the sides are $5$ and $9$, and $2(5 + 9) = 28$.\n\nIn this lesson we set up and solve linear equations from perimeters and from the angle sum of a triangle.",
    "一个长方形的长比宽多 $4$，周长为 $28$，它的两边是 $w$ 和 $w + 4$，所以 $2(w + w + 4) = 28$，$4w + 8 = 28$，$w = 5$。\n\n检验：两边是 $5$ 和 $9$，$2(5 + 9) = 28$。\n\n本课我们根据周长和三角形的内角和列出并求解一次方程。",
  ),
);

// ---------------------------------------------------------------------------
// Linear functions

/** findingAFunctionInputForAGivenOutput solves f(x) = c for linear functions. */
export const findingAFunctionInputForAGivenOutput = topic(
  "finding-a-function-input-for-a-given-output",
  t("Finding a Function Input for a Given Output", "由函数值求自变量"),
  t(
    "Find the input of a linear function that produces a given output by solving an equation.",
    "通过解方程，求出使一次函数取给定值的自变量。",
  ),
  ["introduction-to-functions"],
  ["F-IF.A.2"],
  [
    kp(
      "solving-f-of-x-equals-c",
      t("Solving f(x) = c", "解 f(x) = c"),
      t(
        "Evaluating $f(4)$ means substituting $4$ for $x$. The reverse question, “for what value of $x$ is $f(x) = 17$?”, means setting the formula equal to $17$ and solving. For $f(x) = 3x - 4$, the equation $3x - 4 = 17$ gives $x = 7$, so $f(7) = 17$.\n\n> **Watch out.** The number given is an output, so it goes on the right of $f(x) = \\ldots$, not in place of $x$. Undo the constant first, then the coefficient.",
        "求 $f(4)$ 是把 $4$ 代入 $x$。反过来问“$x$ 取何值时 $f(x) = 17$”，就是令函数式等于 $17$ 并求解。对于 $f(x) = 3x - 4$，方程 $3x - 4 = 17$ 给出 $x = 7$，所以 $f(7) = 17$。\n\n> **注意。** 给出的数是函数值，所以它放在 $f(x) = \\ldots$ 的右边，而不是代替 $x$。先撤销常数，再撤销系数。",
      ),
      (rng) => {
        const a = rng.pick([-8, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9]);
        const b = rng.int(-15, 15);
        const x = rng.int(-9, 12);
        const c = a * x + b;
        return numberProblem({
          prompt: t(
            `The function $f$ is defined by $f(x) = ${linear(a, b)}$. For what value of $x$ is $f(x) = ${c}$?`,
            `函数 $f$ 定义为 $f(x) = ${linear(a, b)}$。$x$ 取何值时 $f(x) = ${c}$？`,
          ),
          answer: x,
          mistakes: apart(x, [
            [
              a * c + b,
              `This is $f(${c})$: it substitutes $${c}$ for $x$. Here $${c}$ is the output, so set $f(x) = ${c}$.`,
              `这是 $f(${c})$：把 $${c}$ 代入了 $x$。这里 $${c}$ 是函数值，应令 $f(x) = ${c}$。`,
            ],
            [Q.of(c + b, a), `This adds $${b}$ to $${c}$ instead of subtracting it.`, `这里把 $${b}$ 加到了 $${c}$ 上，而不是减去。`],
            [
              Q.of(c, a),
              `This divides by $${a}$ without first removing the constant $${b}$.`,
              `这里没有先去掉常数 $${b}$，就直接除以了 $${a}$。`,
            ],
            [
              c - b,
              `This is $${linear(a, 0)}$, not $x$. Divide by $${a}$ as well.`,
              `这是 $${linear(a, 0)}$ 的值，不是 $x$。还要除以 $${a}$。`,
            ],
          ]),
          solution: t(
            `**Step 1: Set the formula equal to the output.**${steps(`${linear(a, b)} = ${c}`)}**Step 2: Solve.** Undo the constant, then divide by $${a}$:${chain(`${linear(a, 0)} = ${c - b}`, `x = ${x}`)}**Check.** $f(${x}) = ${a} \\times ${paren(x)}${plus(b)} = ${c}$.`,
            `**第一步：令函数式等于给定的值。**${steps(`${linear(a, b)} = ${c}`)}**第二步：求解。** 先撤销常数，再除以 $${a}$：${chain(`${linear(a, 0)} = ${c - b}`, `x = ${x}`)}**检验。** $f(${x}) = ${a} \\times ${paren(x)}${plus(b)} = ${c}$。`,
          ),
        });
      },
    ),
    kp(
      "inputs-of-functions-with-fractions",
      t("Inputs of functions with fractional coefficients", "含分数系数的函数的自变量"),
      t(
        "If the function has a fractional coefficient, clear the fraction after isolating the term with $x$. For $f(x) = \\frac{2}{3}x + 5$ and $f(x) = 13$, subtract $5$ to get $\\frac{2}{3}x = 8$, then multiply by $\\frac{3}{2}$ to get $x = 12$.\n\n> **Watch out.** To undo multiplying by $\\frac{p}{q}$, multiply by its reciprocal $\\frac{q}{p}$, not by $\\frac{p}{q}$ again. Remove the constant before you do this.",
        "如果函数含有分数系数，先把含 $x$ 的项单独留在一边，再消去分数。对于 $f(x) = \\frac{2}{3}x + 5$ 且 $f(x) = 13$，减去 $5$ 得 $\\frac{2}{3}x = 8$，再乘以 $\\frac{3}{2}$ 得 $x = 12$。\n\n> **注意。** 撤销乘以 $\\frac{p}{q}$，要乘以它的倒数 $\\frac{q}{p}$，而不是再乘一次 $\\frac{p}{q}$。做这一步之前要先去掉常数。",
      ),
      (rng) => {
        const [p, q] = rng.pick([
          [1, 2],
          [1, 3],
          [2, 3],
          [3, 4],
          [1, 4],
          [2, 5],
          [3, 5],
          [5, 2],
          [4, 3],
        ] as const);
        const sign = rng.sign();
        const m = Q.of(sign * p, q);
        const x = q * rng.nonZero(-6, 8);
        const b = rng.int(-12, 12);
        const c = m.mul(Q.of(x)).add(Q.of(b));
        const rest = c.sub(Q.of(b));
        return numberProblem({
          prompt: t(
            `The function $f$ is defined by $f(x) = ${linear(m, b)}$. For what value of $x$ is $f(x) = ${c.toLatex()}$?`,
            `函数 $f$ 定义为 $f(x) = ${linear(m, b)}$。$x$ 取何值时 $f(x) = ${c.toLatex()}$？`,
          ),
          answer: x,
          mistakes: apart(x, [
            [
              rest.mul(m),
              `This multiplies by $${m.toLatex()}$ instead of by its reciprocal $${Q.one.div(m).toLatex()}$.`,
              `这里乘以了 $${m.toLatex()}$，而不是它的倒数 $${Q.one.div(m).toLatex()}$。`,
            ],
            [
              m.mul(c).add(Q.of(b)),
              `This is $f(${c.toLatex()})$: it substitutes the output for $x$.`,
              `这是 $f(${c.toLatex()})$：把函数值代入了 $x$。`,
            ],
            [
              c.add(Q.of(b)).div(m),
              `This adds $${b}$ instead of subtracting it before clearing the fraction.`,
              `这里在消去分数之前加上了 $${b}$，而不是减去。`,
            ],
            [
              -x,
              "This has the wrong sign. Check the sign of the coefficient when multiplying by its reciprocal.",
              "符号错了。乘以倒数时要注意系数的符号。",
            ],
          ]),
          solution: t(
            `**Step 1: Isolate the $x$-term.** Set the formula equal to $${c.toLatex()}$ and remove the constant:${chain(`${linear(m, b)} = ${c.toLatex()}`, `${linear(m, 0)} = ${rest.toLatex()}`)}**Step 2: Multiply by the reciprocal.**${steps(`x = ${rest.toLatex()} \\times ${pq(Q.one.div(m))} = ${x}`)}**Check.** $f(${x}) = ${m.toLatex()} \\times ${paren(x)}${plus(b)} = ${c.toLatex()}$.`,
            `**第一步：让含未知数的项单独留在一边。** 令函数式等于 $${c.toLatex()}$，去掉常数：${chain(`${linear(m, b)} = ${c.toLatex()}`, `${linear(m, 0)} = ${rest.toLatex()}`)}**第二步：乘以倒数。**${steps(`x = ${rest.toLatex()} \\times ${pq(Q.one.div(m))} = ${x}`)}**检验。** $f(${x}) = ${m.toLatex()} \\times ${paren(x)}${plus(b)} = ${c.toLatex()}$。`,
          ),
        });
      },
    ),
  ],
  t(
    "For $f(x) = 2x + 3$, asking when $f(x) = 11$ means solving $2x + 3 = 11$: $2x = 8$, so $x = 4$.\n\nCheck: $f(4) = 8 + 3 = 11$.\n\nIn this lesson we find the input of a linear function that gives a stated output.",
    "对于 $f(x) = 2x + 3$，问 $x$ 取何值时 $f(x) = 11$，就是解 $2x + 3 = 11$：$2x = 8$，所以 $x = 4$。\n\n检验：$f(4) = 8 + 3 = 11$。\n\n本课我们求出使一次函数取给定值的自变量。",
  ),
);

/** linearFunctionsContainingUnknownParameters finds a missing coefficient from a known value of the function. */
export const linearFunctionsContainingUnknownParameters = topic(
  "linear-functions-containing-unknown-parameters",
  t("Linear Functions Containing Unknown Parameters", "含未知参数的一次函数"),
  t(
    "Use a known value of a linear function to find an unknown constant in its formula, then use the completed function.",
    "利用一次函数的一个已知函数值求出式中的未知常数，再使用完整的函数。",
  ),
  ["finding-a-function-input-for-a-given-output"],
  ["F-IF.A.2", "A-CED.A.1"],
  [
    kp(
      "finding-the-parameter",
      t("Finding the parameter", "求参数"),
      t(
        "If $f(x) = ax + 7$ for some constant $a$ and $f(3) = 22$, substitute $x = 3$ and $f(x) = 22$: $3a + 7 = 22$, so $a = 5$. The known input and output give an equation whose only unknown is the parameter.\n\n> **Watch out.** Substitute the input for $x$ and the output for $f(x)$, not the other way around. Then solve for the parameter, undoing the constant before dividing by the input.",
        "若 $f(x) = ax + 7$（$a$ 为常数）且 $f(3) = 22$，代入 $x = 3$ 与 $f(x) = 22$：$3a + 7 = 22$，所以 $a = 5$。已知的自变量与函数值给出一个只含参数的方程。\n\n> **注意。** 把自变量代入 $x$，把函数值代入 $f(x)$，不要弄反。然后解出参数：先撤销常数，再除以自变量。",
      ),
      (rng) => {
        const a = rng.nonZero(-8, 9);
        const b = rng.int(-15, 15);
        const p = rng.nonZero(-6, 8);
        const value = a * p + b;
        const slopeUnknown = rng.bool();
        const formula = slopeUnknown ? `ax ${b < 0 ? "-" : "+"} ${Math.abs(b)}` : `${linear(a, 0)} + b`;
        const answer = slopeUnknown ? a : b;
        const pa = `${coef(p)}a`;
        return numberProblem({
          prompt: t(
            `The function $f$ is defined by $f(x) = ${formula}$, where $${slopeUnknown ? "a" : "b"}$ is a constant. If $f(${p}) = ${value}$, what is the value of $${slopeUnknown ? "a" : "b"}$?`,
            `函数 $f$ 定义为 $f(x) = ${formula}$，其中 $${slopeUnknown ? "a" : "b"}$ 是常数。若 $f(${p}) = ${value}$，求 $${slopeUnknown ? "a" : "b"}$ 的值。`,
          ),
          answer,
          mistakes: apart(
            answer,
            slopeUnknown
              ? [
                  [
                    Q.of(value + b, p),
                    `This adds $${b}$ to $${value}$ instead of subtracting it.`,
                    `这里把 $${b}$ 加到了 $${value}$ 上，而不是减去。`,
                  ],
                  [
                    Q.of(value, p),
                    `This divides by $${p}$ without first removing the constant $${b}$.`,
                    `这里没有先去掉常数 $${b}$，就直接除以了 $${p}$。`,
                  ],
                  [
                    value - b,
                    `This is the value of $${pa}$, not $a$. Divide by $${p}$ as well.`,
                    `这是 $${pa}$ 的值，不是 $a$。还要除以 $${p}$。`,
                  ],
                ]
              : [
                  [
                    value + a * p,
                    `This adds $${a * p}$ to $${value}$ instead of subtracting it.`,
                    `这里把 $${a * p}$ 加到了 $${value}$ 上，而不是减去。`,
                  ],
                  [
                    value,
                    `This is $f(${p})$ itself. Subtract $${linear(a, 0)}$ at $x = ${p}$, which is $${a * p}$.`,
                    `这是 $f(${p})$ 本身。还要减去 $x = ${p}$ 时 $${linear(a, 0)}$ 的值 $${a * p}$。`,
                  ],
                  [
                    value - a,
                    `This subtracts $${a}$, the value of $${linear(a, 0)}$ at $x = 1$. At $x = ${p}$ it is $${a * p}$.`,
                    `这里减去了 $${a}$，那是 $x = 1$ 时 $${linear(a, 0)}$ 的值。$x = ${p}$ 时它是 $${a * p}$。`,
                  ],
                ],
          ),
          solution: slopeUnknown
            ? t(
                `**Step 1: Substitute the known value.** Put $x = ${p}$ and $f(${p}) = ${value}$ into the formula:${steps(`${pa}${plus(b)} = ${value}`)}**Step 2: Solve for $a$.**${chain(`${pa} = ${value - b}`, `a = ${a}`)}**Check.** $f(${p}) = ${a} \\times ${paren(p)}${plus(b)} = ${value}$.`,
                `**第一步：代入已知的值。** 把 $x = ${p}$ 和 $f(${p}) = ${value}$ 代入函数式：${steps(`${pa}${plus(b)} = ${value}`)}**第二步：解出参数。**${chain(`${pa} = ${value - b}`, `a = ${a}`)}**检验。** $f(${p}) = ${a} \\times ${paren(p)}${plus(b)} = ${value}$。`,
              )
            : t(
                `**Step 1: Substitute the known value.** Put $x = ${p}$ and $f(${p}) = ${value}$ into the formula:${steps(`${num(a * p)} + b = ${value}`)}**Step 2: Solve for $b$.**${steps(`b = ${value}${plus(-a * p)} = ${b}`)}**Check.** $f(${p}) = ${a} \\times ${paren(p)}${plus(b)} = ${value}$.`,
                `**第一步：代入已知的值。** 把 $x = ${p}$ 和 $f(${p}) = ${value}$ 代入函数式：${steps(`${num(a * p)} + b = ${value}`)}**第二步：解出参数。**${steps(`b = ${value}${plus(-a * p)} = ${b}`)}**检验。** $f(${p}) = ${a} \\times ${paren(p)}${plus(b)} = ${value}$。`,
              ),
        });
      },
    ),
    kp(
      "using-the-completed-function",
      t("Using the completed function", "使用求出参数后的函数"),
      t(
        "After finding the parameter, write out the complete function before answering the actual question. If $f(x) = ax - 4$ and $f(2) = 6$, then $2a - 4 = 6$ gives $a = 5$, so $f(x) = 5x - 4$ and $f(-3) = -19$. Many wrong answers come from stopping once the parameter is found.\n\n> **Watch out.** Finding the parameter is only the first step. Write out the complete function and evaluate it at the new input, keeping the constant term.",
        "求出参数后，先写出完整的函数，再回答题目真正的问题。若 $f(x) = ax - 4$ 且 $f(2) = 6$，则 $2a - 4 = 6$，$a = 5$，所以 $f(x) = 5x - 4$，$f(-3) = -19$。很多错误答案来自求出参数后就停下了。\n\n> **注意。** 求出参数只是第一步。要写出完整的函数，再在新的自变量处求值，别丢了常数项。",
      ),
      (rng) => {
        const a = rng.pick([-7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8]);
        const b = rng.nonZero(-12, 12);
        const p = rng.pick([-5, -4, -3, -2, 2, 3, 4, 5, 6]);
        let r = rng.int(-6, 8);
        if (r === p) r = p + 1;
        const fp = a * p + b;
        const fr = a * r + b;
        return numberProblem({
          prompt: t(
            `The function $f$ is defined by $f(x) = ax ${b < 0 ? "-" : "+"} ${Math.abs(b)}$, where $a$ is a constant, and $f(${p}) = ${fp}$. What is the value of $f(${r})$?`,
            `函数 $f$ 定义为 $f(x) = ax ${b < 0 ? "-" : "+"} ${Math.abs(b)}$，其中 $a$ 为常数，且 $f(${p}) = ${fp}$。求 $f(${r})$ 的值。`,
          ),
          answer: fr,
          mistakes: apart(fr, [
            [a, `This is the value of $a$. The question asks for $f(${r})$.`, `这是 $a$ 的值。题目问的是 $f(${r})$。`],
            [a * r, `This leaves out the constant $${b}$ when evaluating $f(${r})$.`, `求 $f(${r})$ 时漏掉了常数 $${b}$。`],
            [
              fp * r + b,
              `This uses $f(${p}) = ${fp}$ as the slope. The slope is $a = ${a}$.`,
              `这里把 $f(${p}) = ${fp}$ 当成了斜率。斜率是 $a = ${a}$。`,
            ],
            [
              fp + r,
              `This adds $${r}$ to $f(${p})$. The function multiplies the input by $a$ and adds $${b}$.`,
              `这里把 $${r}$ 加到了 $f(${p})$ 上。函数是把自变量乘以 $a$ 再加上 $${b}$。`,
            ],
          ]),
          solution: t(
            `**Step 1: Find the parameter.** Substitute $x = ${p}$ and $f(${p}) = ${fp}$:${steps(`${p}a${plus(b)} = ${fp}`, `${p}a = ${fp - b}`, `a = ${a}`)}So $f(x) = ${linear(a, b)}$.\n\n**Step 2: Evaluate the completed function.**${steps(`f(${r}) = ${a} \\times ${paren(r)}${plus(b)} = ${fr}`)}**Check.** The completed function gives back the known value: $f(${p}) = ${a} \\times ${paren(p)}${plus(b)} = ${fp}$.`,
            `**第一步：求参数。** 代入 $x = ${p}$ 和 $f(${p}) = ${fp}$：${steps(`${p}a${plus(b)} = ${fp}`, `${p}a = ${fp - b}`, `a = ${a}`)}所以 $f(x) = ${linear(a, b)}$。\n\n**第二步：用完整的函数求值。**${steps(`f(${r}) = ${a} \\times ${paren(r)}${plus(b)} = ${fr}`)}**检验。** 完整的函数还原出已知的值：$f(${p}) = ${a} \\times ${paren(p)}${plus(b)} = ${fp}$。`,
          ),
        });
      },
    ),
  ],
  t(
    "If $f(x) = ax + 1$ and $f(2) = 9$, then $2a + 1 = 9$, so $a = 4$ and $f(x) = 4x + 1$. Now any value can be found, such as $f(5) = 21$.\n\nCheck: $f(2) = 4 \\times 2 + 1 = 9$.\n\nIn this lesson we find an unknown constant in a linear function from one of its values, then use the completed function.",
    "若 $f(x) = ax + 1$ 且 $f(2) = 9$，则 $2a + 1 = 9$，所以 $a = 4$，$f(x) = 4x + 1$。这样就能求出任何函数值，例如 $f(5) = 21$。\n\n检验：$f(2) = 4 \\times 2 + 1 = 9$。\n\n本课我们利用一次函数的一个函数值求出式中的未知常数，再使用完整的函数。",
  ),
);

/** Scenario is a context for a linear function given in a table. */
interface Scenario {
  readonly en: string;
  readonly zh: string;
  readonly xEn: string;
  readonly xZh: string;
  readonly yEn: string;
  readonly yZh: string;
  readonly rateEn: string;
  readonly rateZh: string;
}

const scenarios: readonly Scenario[] = [
  {
    en: "The table shows the total cost $C$, in dollars, of renting a kayak for $h$ hours.",
    zh: "下表给出租用皮划艇 $h$ 小时的总费用 $C$（美元）。",
    xEn: "h",
    xZh: "h",
    yEn: "C",
    yZh: "C",
    rateEn: "dollars per hour",
    rateZh: "美元每小时",
  },
  {
    en: "The table shows the height $H$, in centimeters, of a plant $d$ days after it was measured for the first time.",
    zh: "下表给出一株植物在首次测量后第 $d$ 天的高度 $H$（厘米）。",
    xEn: "d",
    xZh: "d",
    yEn: "H",
    yZh: "H",
    rateEn: "centimeters per day",
    rateZh: "厘米每天",
  },
  {
    en: "The table shows the amount of water $W$, in liters, in a tank $m$ minutes after a pump was turned on.",
    zh: "下表给出水泵打开 $m$ 分钟后水箱中的水量 $W$（升）。",
    xEn: "m",
    xZh: "m",
    yEn: "W",
    yZh: "W",
    rateEn: "liters per minute",
    rateZh: "升每分钟",
  },
];

/** tableOf writes a two-row table of a linear function. */
function tableOf(x: string, y: string, xs: readonly number[], m: number, b: number): string {
  return `$$\\begin{array}{c|${"c".repeat(xs.length)}} ${x} & ${xs.join(" & ")} \\\\ \\hline ${y} & ${xs.map((v) => m * v + b).join(" & ")} \\end{array}$$`;
}

/** linearFunctionsAsTablesInApplications reads rates and starting values of linear models from tables. */
export const linearFunctionsAsTablesInApplications = topic(
  "linear-functions-as-tables-in-applications",
  t("Linear Functions as Tables in Applications", "应用情境中以表格表示的一次函数"),
  t(
    "Read the rate of change and the starting value of a linear model from a table, and use them to predict.",
    "从表格中读出线性模型的变化率与初始值，并用它们进行预测。",
  ),
  ["linear-functions-in-tabular-form"],
  ["F-LE.A.2", "F-LE.B.5"],
  [
    kp(
      "rate-from-a-table",
      t("The rate of change in context", "情境中的变化率"),
      t(
        "In a table of a linear model, the rate of change is the change in the output divided by the change in the input between any two columns. The inputs need not be consecutive: if the cost goes from $26$ at $2$ hours to $50$ at $5$ hours, the rate is $\\frac{50 - 26}{5 - 2} = 8$ dollars per hour.\n\n> **Watch out.** When the inputs go up by more than $1$, the change between columns is not the rate: divide it by the change in the input. A single output divided by its input is not the rate either, because of the starting value.",
        "在线性模型的表格中，变化率等于任意两列之间输出的变化量除以输入的变化量。输入不必连续：若费用在 $2$ 小时时为 $26$，在 $5$ 小时时为 $50$，变化率为 $\\frac{50 - 26}{5 - 2} = 8$ 美元每小时。\n\n> **注意。** 当输入每次增加的不止 $1$ 时，相邻两列的差不是变化率，要再除以输入的变化量。用某一个输出除以它的输入也不是变化率，因为还有初始值。",
      ),
      (rng) => {
        const sc = rng.pick(scenarios);
        const m = rng.int(2, 15);
        const b = rng.int(5, 60);
        const start = rng.int(1, 4);
        const gap = rng.int(2, 4);
        const xs = [start, start + gap, start + 2 * gap, start + 3 * gap];
        const y0 = m * xs[0]! + b;
        const y3 = m * xs[3]! + b;
        return numberProblem({
          prompt: t(
            `${sc.en} ${tableOf(sc.xEn, sc.yEn, xs, m, b)}The relationship is linear. What is the rate of change, in ${sc.rateEn}?`,
            `${sc.zh}${tableOf(sc.xZh, sc.yZh, xs, m, b)}两者之间是线性关系。变化率是多少${sc.rateZh}？`,
          ),
          answer: m,
          mistakes: apart(m, [
            [
              m * gap,
              `This is the change in the output between two columns, which are $${gap}$ apart in the input. Divide by $${gap}$.`,
              `这是相邻两列之间输出的变化量，而两列的输入相差 $${gap}$。还要除以 $${gap}$。`,
            ],
            [b, `This is the starting value at input $0$, not the rate of change.`, `这是输入为 $0$ 时的初始值，不是变化率。`],
            [
              Q.of(y0, xs[0]!),
              "This divides one output by its input. Because the model has a starting value, the rate must come from the change between two columns.",
              "这里用一个输出除以它的输入。因为模型有初始值，变化率必须由两列之间的变化求出。",
            ],
            [m + b, "This is the output at input $1$, the starting value plus the rate.", "这是输入为 $1$ 时的输出，即初始值加变化率。"],
          ]),
          solution: t(
            `**Step 1: Find the changes between two columns.** From the first column to the second, the input increases by $${gap}$ and the output by $${m * xs[1]! + b} - ${y0} = ${m * gap}$.\n\n**Step 2: Divide.**${steps(`\\frac{${m * gap}}{${gap}} = ${m}`)}The rate of change is $${m}$ ${sc.rateEn}.\n\n**Check.** From the first column to the last: $\\frac{${y3} - ${y0}}{${xs[3]} - ${xs[0]}} = \\frac{${3 * m * gap}}{${3 * gap}} = ${m}$.`,
            `**第一步：求两列之间的变化量。** 从第一列到第二列，输入增加 $${gap}$，输出增加 $${m * xs[1]! + b} - ${y0} = ${m * gap}$。\n\n**第二步：相除。**${steps(`\\frac{${m * gap}}{${gap}} = ${m}`)}变化率是 $${m}$ ${sc.rateZh}。\n\n**检验。** 从第一列到最后一列：$\\frac{${y3} - ${y0}}{${xs[3]} - ${xs[0]}} = \\frac{${3 * m * gap}}{${3 * gap}} = ${m}$。`,
          ),
        });
      },
    ),
    kp(
      "predicting-from-a-table",
      t("Predicting from a table", "根据表格预测"),
      t(
        "To predict a value not in the table, find the rate of change, then work back to the starting value at input $0$ and write the model $y = mx + b$. If the table gives $26$ at $2$ and $50$ at $5$, the rate is $8$ and the starting value is $26 - 2 \\times 8 = 10$, so at $12$ the model gives $8 \\times 12 + 10 = 106$.\n\n> **Watch out.** The prediction needs both the rate and the starting value: the rate times the input alone leaves out the starting value. Use the rate per unit of input, not the change between columns.",
        "要预测表格中没有的值，先求出变化率，再倒推输入为 $0$ 时的初始值，写出模型 $y = mx + b$。若表格给出 $2$ 对应 $26$、$5$ 对应 $50$，变化率为 $8$，初始值为 $26 - 2 \\times 8 = 10$，所以输入为 $12$ 时模型给出 $8 \\times 12 + 10 = 106$。\n\n> **注意。** 预测既要用变化率，也要用初始值：只用变化率乘以输入，就漏掉了初始值。要用每单位输入的变化率，而不是相邻两列的差。",
      ),
      (rng) => {
        const sc = rng.pick(scenarios);
        const m = rng.int(2, 15);
        const b = rng.int(5, 60);
        const start = rng.int(1, 4);
        const gap = rng.int(1, 3);
        const xs = [start, start + gap, start + 2 * gap];
        const target = xs[2]! + rng.int(4, 15);
        const value = m * target + b;
        const y0 = m * xs[0]! + b;
        return numberProblem({
          prompt: t(
            `${sc.en} ${tableOf(sc.xEn, sc.yEn, xs, m, b)}The relationship is linear. What is the value of $${sc.yEn}$ when $${sc.xEn} = ${target}$?`,
            `${sc.zh}${tableOf(sc.xZh, sc.yZh, xs, m, b)}两者之间是线性关系。当 $${sc.xZh} = ${target}$ 时，$${sc.yZh}$ 的值是多少？`,
          ),
          answer: value,
          mistakes: apart(value, [
            [
              m * target,
              `This is the rate times the input, without the starting value $${b}$.`,
              `这是变化率乘以输入，漏掉了初始值 $${b}$。`,
            ],
            [
              m * gap * target + b,
              `This uses $${m * gap}$, the change between columns, as the rate. The columns are $${gap}$ apart, so the rate is $${m}$.`,
              `这里把相邻两列的差 $${m * gap}$ 当成了变化率。两列相差 $${gap}$，所以变化率是 $${m}$。`,
            ],
            [
              m * xs[2]! + b + m,
              `This is the value just one unit after the last column, at $${sc.xEn} = ${xs[2]! + 1}$.`,
              `这是最后一列之后一个单位，即 $${sc.xEn} = ${xs[2]! + 1}$ 处的值。`,
            ],
            [
              y0 * target,
              `This multiplies the first output by $${target}$, as if the relationship were proportional.`,
              `这里把第一个输出乘以了 $${target}$，好像两者成正比。`,
            ],
          ]),
          solution: t(
            `**Step 1: Find the rate.** ${gap === 1 ? `Each column the input increases by $1$ and the output by $${m}$, so the rate is $${m}$.` : `Between columns the input increases by $${gap}$ and the output by $${m * gap}$, so the rate is $\\frac{${m * gap}}{${gap}} = ${m}$.`}\n\n**Step 2: Find the starting value.** Work back from the first column to input $0$:${steps(`${y0} - ${xs[0] === 1 ? `${m}` : `${xs[0]} \\times ${m}`} = ${b}`)}**Step 3: Write the model and predict.** The model is $${sc.yEn} = ${m}${sc.xEn} + ${b}$, so${steps(`${m} \\times ${target} + ${b} = ${value}`)}**Check.** The model gives back the last column of the table: $${m} \\times ${xs[2]} + ${b} = ${m * xs[2]! + b}$.`,
            `**第一步：求变化率。** ${gap === 1 ? `每一列输入增加 $1$，输出增加 $${m}$，所以变化率是 $${m}$。` : `相邻两列之间输入增加 $${gap}$，输出增加 $${m * gap}$，所以变化率是 $\\frac{${m * gap}}{${gap}} = ${m}$。`}\n\n**第二步：求初始值。** 从第一列倒推到输入为 $0$：${steps(`${y0} - ${xs[0] === 1 ? `${m}` : `${xs[0]} \\times ${m}`} = ${b}`)}**第三步：写出模型并预测。** 模型为 $${sc.yZh} = ${m}${sc.xZh} + ${b}$，所以${steps(`${m} \\times ${target} + ${b} = ${value}`)}**检验。** 模型还原出表格的最后一列：$${m} \\times ${xs[2]} + ${b} = ${m * xs[2]! + b}$。`,
          ),
        });
      },
    ),
  ],
  t(
    "A table shows a phone plan costing $\\$35$ for $1$ gigabyte, $\\$45$ for $3$ and $\\$55$ for $5$. The cost rises $\\$10$ for every $2$ gigabytes, a rate of $5$ dollars per gigabyte, so the cost for $0$ gigabytes is $35 - 5 = 30$ and $C = 5g + 30$.\n\nCheck: $5 \\times 5 + 30 = 55$, the last entry.\n\nIn this lesson we read rates and starting values from tables of linear models and use them to predict.",
    "一张表格给出某手机套餐的费用：$1$ GB 为 $35$ 美元，$3$ GB 为 $45$ 美元，$5$ GB 为 $55$ 美元。每多 $2$ GB 费用增加 $10$ 美元，即每 GB $5$ 美元，所以 $0$ GB 时的费用为 $35 - 5 = 30$，$C = 5g + 30$。\n\n检验：$5 \\times 5 + 30 = 55$，正是最后一个值。\n\n本课我们从线性模型的表格中读出变化率与初始值，并用它们进行预测。",
  ),
);

// ---------------------------------------------------------------------------
// Graphs of linear equations

/** findingInterceptsOfLinesInSlopeInterceptForm finds the intercepts of y = mx + b. */
export const findingInterceptsOfLinesInSlopeInterceptForm = topic(
  "finding-intercepts-of-lines-in-slope-intercept-form",
  t("Finding Intercepts of Lines in Slope-Intercept Form", "求斜截式直线的截距"),
  t(
    "Find where a line given in slope-intercept form crosses the axes, including lines described by a slope and a point.",
    "求以斜截式给出的直线与坐标轴的交点，包括用斜率和一点描述的直线。",
  ),
  ["slope-intercept-form"],
  ["A-REI.D.10", "F-IF.C.7"],
  [
    kp(
      "the-x-intercept",
      t("The x-intercept", "x 轴截距"),
      t(
        "The $y$-intercept of $y = mx + b$ is $(0, b)$. The $x$-intercept is where $y = 0$, so solve $0 = mx + b$ to get $x = -\\frac{b}{m}$. For $y = 4x - 10$, the $x$-intercept is at $x = \\frac{10}{4} = \\frac{5}{2}$, which is between $2$ and $3$.\n\n> **Watch out.** The $x$-intercept has a minus sign, $-\\frac{b}{m}$, and divides $b$ by $m$, not $m$ by $b$. The number $b$ itself is the $y$-intercept.",
        "直线 $y = mx + b$ 的 $y$ 轴截距点为 $(0, b)$。$x$ 轴截距处 $y = 0$，解 $0 = mx + b$ 得 $x = -\\frac{b}{m}$。对于 $y = 4x - 10$，$x$ 轴截距在 $x = \\frac{10}{4} = \\frac{5}{2}$ 处，介于 $2$ 和 $3$ 之间。\n\n> **注意。** $x$ 轴截距带负号，是 $-\\frac{b}{m}$，是 $b$ 除以 $m$，而不是 $m$ 除以 $b$。$b$ 本身是 $y$ 轴截距。",
      ),
      (rng) => {
        const m = rng.nonZero(-9, 9);
        const b = rng.nonZero(-20, 20);
        const x = Q.of(-b, m);
        return numberProblem({
          prompt: t(
            `The line $y = ${linear(m, b)}$ crosses the $x$-axis at the point $(a, 0)$. What is the value of $a$?`,
            `直线 $y = ${linear(m, b)}$ 与 $x$ 轴交于点 $(a, 0)$。求 $a$ 的值。`,
          ),
          answer: x,
          form: "fraction",
          mistakes: apart(x, [
            [b, "This is the $y$-intercept, where the line crosses the $y$-axis.", "这是 $y$ 轴截距，即直线与 $y$ 轴的交点。"],
            [
              Q.of(b, m),
              `This drops the minus sign: from $${linear(m, 0)} = ${-b}$, $x = ${x.toLatex()}$.`,
              `这里丢了负号：由 $${linear(m, 0)} = ${-b}$ 得 $x = ${x.toLatex()}$。`,
            ],
            [
              Q.of(-m, b),
              "This divides $m$ by $b$. The $x$-intercept divides $-b$ by $m$.",
              "这里用 $m$ 除以了 $b$。$x$ 轴截距是 $-b$ 除以 $m$。",
            ],
            [
              m * b,
              "This multiplies $m$ and $b$. Solving $mx + b = 0$ divides instead.",
              "这里把 $m$ 和 $b$ 相乘了。解 $mx + b = 0$ 要用除法。",
            ],
          ]),
          solution: t(
            `**Step 1: Set $y = 0$.** At the $x$-intercept the $y$-coordinate is $0$:${steps(`0 = ${linear(m, b)}`)}**Step 2: Solve for $x$.**${chain(`${linear(m, 0)} = ${-b}`, `x = ${x.toLatex()}`)}So $a = ${x.toLatex()}$.\n\n**Check.** $${times(m, pq(x))}${plus(b)} = 0$, so the point $(${x.toLatex()}, 0)$ is on the line.`,
            `**第一步：令纵坐标为零。** 在 $x$ 轴截距处 $y = 0$：${steps(`0 = ${linear(m, b)}`)}**第二步：解出横坐标。**${chain(`${linear(m, 0)} = ${-b}`, `x = ${x.toLatex()}`)}所以 $a = ${x.toLatex()}$。\n\n**检验。** $${times(m, pq(x))}${plus(b)} = 0$，所以点 $(${x.toLatex()}, 0)$ 在直线上。`,
          ),
        });
      },
    ),
    kp(
      "intercepts-from-a-slope-and-a-point",
      t("Intercepts from a slope and a point", "由斜率与一点求截距"),
      t(
        "If a line has slope $m$ and passes through $(p, q)$, its $y$-intercept is $b = q - mp$, because $q = mp + b$. A line with slope $3$ through $(2, 1)$ has $b = 1 - 6 = -5$. Once $b$ is known, the $x$-intercept is $-\\frac{b}{m}$, here $\\frac{5}{3}$.\n\n> **Watch out.** Substitute the point with $x = p$ and $y = q$, and subtract $mp$, the slope times $p$, not $p$ alone. The $y$-intercept and the $x$-intercept are different numbers; check which one the question asks for.",
        "若直线斜率为 $m$ 且经过 $(p, q)$，则它的 $y$ 轴截距为 $b = q - mp$，因为 $q = mp + b$。斜率为 $3$、经过 $(2, 1)$ 的直线有 $b = 1 - 6 = -5$。求出 $b$ 后，$x$ 轴截距为 $-\\frac{b}{m}$，这里是 $\\frac{5}{3}$。\n\n> **注意。** 代入点时 $x = p$、$y = q$，要减去斜率乘以 $p$ 的积 $mp$，而不只是 $p$。$y$ 轴截距和 $x$ 轴截距是不同的数，要看清题目问的是哪一个。",
      ),
      (rng) => {
        const m = rng.nonZero(-6, 6);
        const p = rng.nonZero(-6, 6);
        const q = rng.int(-10, 10);
        const b = q - m * p;
        if (b === 0) return findingInterceptsOfLinesInSlopeInterceptForm.knowledgePoints[1]!.generate(rng);
        const askY = rng.bool();
        const answer = askY ? Q.of(b) : Q.of(-b, m);
        const xi = Q.of(-b, m);
        return numberProblem({
          prompt: t(
            `A line has slope $${m}$ and passes through the point $(${p}, ${q})$. What is the ${askY ? "$y$-coordinate of its $y$-intercept" : "$x$-coordinate of its $x$-intercept"}?`,
            `一条直线的斜率为 $${m}$，经过点 $(${p}, ${q})$。它的${askY ? " $y$ 轴截距点的纵坐标" : " $x$ 轴截距点的横坐标"}是多少？`,
          ),
          answer,
          form: "fraction",
          mistakes: apart(answer, [
            [
              q + m * p,
              `This adds $${m * p}$ to $${q}$. From $${q} = ${m * p} + b$, subtract: $b = ${q}${plus(-m * p)}$.`,
              `这里把 $${m * p}$ 加到了 $${q}$ 上。由 $${q} = ${m * p} + b$，应当相减：$b = ${q}${plus(-m * p)}$。`,
            ],
            [
              q - p,
              `This subtracts $${p}$ instead of the slope times $${p}$, which is $${m * p}$.`,
              `这里减去的是 $${p}$，而不是斜率乘以 $${p}$ 的积 $${m * p}$。`,
            ],
            askY
              ? [xi, "This is the $x$-intercept. The question asks for the $y$-intercept.", "这是 $x$ 轴截距。题目问的是 $y$ 轴截距。"]
              : [b, "This is the $y$-intercept. The question asks for the $x$-intercept.", "这是 $y$ 轴截距。题目问的是 $x$ 轴截距。"],
            [
              Q.of(p - q, m),
              `This mixes up the coordinates of the point. Substitute $x = ${p}$ and $y = ${q}$ into $y = mx + b$.`,
              `这里把点的坐标弄混了。应把 $x = ${p}$、$y = ${q}$ 代入 $y = mx + b$。`,
            ],
          ]),
          solution: t(
            `**Step 1: Find the $y$-intercept.** Substitute the point into $y = ${linear(m, 0)} + b$:${steps(`${q} = ${m} \\times ${paren(p)} + b`, `b = ${b}`)}So the line is $y = ${linear(m, b)}$.\n\n${askY ? `**Step 2: Read the answer.** The $y$-intercept is $(0, ${b})$, so its $y$-coordinate is $${b}$.` : `**Step 2: Find the $x$-intercept.** Set $y = 0$:${chain(`${linear(m, 0)} = ${-b}`, `x = ${xi.toLatex()}`)}`}${askY ? "\n\n" : ""}**Check.** The line passes through the given point: $${m} \\times ${paren(p)}${plus(b)} = ${q}$.`,
            `**第一步：求纵轴截距。** 把点代入 $y = ${linear(m, 0)} + b$：${steps(`${q} = ${m} \\times ${paren(p)} + b`, `b = ${b}`)}所以直线为 $y = ${linear(m, b)}$。\n\n${askY ? `**第二步：读出答案。** $y$ 轴截距点是 $(0, ${b})$，所以纵坐标是 $${b}$。` : `**第二步：求横轴截距。** 令 $y = 0$：${chain(`${linear(m, 0)} = ${-b}`, `x = ${xi.toLatex()}`)}`}${askY ? "\n\n" : ""}**检验。** 直线经过已知点：$${m} \\times ${paren(p)}${plus(b)} = ${q}$。`,
          ),
        });
      },
    ),
  ],
  t(
    "The line $y = 2x - 6$ crosses the $y$-axis at $(0, -6)$ and the $x$-axis where $y = 0$: $2x - 6 = 0$, so $x = 3$.\n\nCheck: $2 \\times 3 - 6 = 0$.\n\nIn this lesson we find both intercepts of a line, including a line given by its slope and one point.",
    "直线 $y = 2x - 6$ 与 $y$ 轴交于 $(0, -6)$，与 $x$ 轴交于 $y = 0$ 处：$2x - 6 = 0$，所以 $x = 3$。\n\n检验：$2 \\times 3 - 6 = 0$。\n\n本课我们求出直线的两个截距，包括用斜率和一点给出的直线。",
  ),
);

/** analyzingLinearEquationsOfShiftedLines writes the equations of lines translated up, down, left or right. */
export const analyzingLinearEquationsOfShiftedLines = topic(
  "analyzing-linear-equations-of-shifted-lines",
  t("Analyzing Linear Equations of Shifted Lines", "分析平移后直线的方程"),
  t("Find the equation and intercepts of a line after it is shifted vertically or horizontally.", "求直线竖直或水平平移后的方程与截距。"),
  ["finding-intercepts-of-lines-in-slope-intercept-form"],
  ["F-BF.B.3"],
  [
    kp(
      "vertical-shifts-of-lines",
      t("Vertical shifts of lines", "直线的竖直平移"),
      t(
        "Shifting the graph of $y = mx + b$ up by $k$ units adds $k$ to every $y$-value, giving $y = mx + b + k$. The slope does not change, and the $y$-intercept moves from $b$ to $b + k$. Shifting down by $k$ subtracts $k$ instead. For example, $y = 2x - 3$ shifted up $5$ units is $y = 2x + 2$.\n\n> **Watch out.** Up adds $k$ to the constant and down subtracts it. Write the new equation first, then set $y = 0$ in it; the $x$-intercept of the old line no longer applies.",
        "把 $y = mx + b$ 的图象向上平移 $k$ 个单位，每个 $y$ 值都加上 $k$，得到 $y = mx + b + k$。斜率不变，$y$ 轴截距从 $b$ 变为 $b + k$。向下平移 $k$ 个单位则减去 $k$。例如 $y = 2x - 3$ 向上平移 $5$ 个单位得 $y = 2x + 2$。\n\n> **注意。** 向上平移给常数加上 $k$，向下平移则减去 $k$。先写出新的方程，再在新方程中令 $y = 0$；原直线的 $x$ 轴截距已经不适用了。",
      ),
      (rng) => {
        const m = rng.nonZero(-6, 6);
        const b = rng.int(-10, 10);
        const k = rng.int(1, 12);
        const up = rng.bool();
        const nb = up ? b + k : b - k;
        if (nb === 0) return analyzingLinearEquationsOfShiftedLines.knowledgePoints[0]!.generate(rng);
        const answer = Q.of(-nb, m);
        return numberProblem({
          prompt: t(
            `The graph of $y = ${linear(m, b)}$ is shifted ${up ? "up" : "down"} $${k}$ units. What is the $x$-coordinate of the $x$-intercept of the new graph?`,
            `把 $y = ${linear(m, b)}$ 的图象向${up ? "上" : "下"}平移 $${k}$ 个单位。新图象的 $x$ 轴截距点的横坐标是多少？`,
          ),
          answer,
          form: "fraction",
          mistakes: apart(answer, [
            [nb, "This is the $y$-intercept of the new line, not its $x$-intercept.", "这是新直线的 $y$ 轴截距，不是 $x$ 轴截距。"],
            [Q.of(-b, m), "This is the $x$-intercept of the original line, before the shift.", "这是平移前原直线的 $x$ 轴截距。"],
            [
              Q.of(-(up ? b - k : b + k), m),
              `This shifts the line ${up ? "down" : "up"} instead of ${up ? "up" : "down"}.`,
              `这里把直线向${up ? "下" : "上"}平移了，而不是向${up ? "上" : "下"}。`,
            ],
            [
              Q.of(nb, m),
              `This drops the minus sign: from $${linear(m, 0)} = ${-nb}$, $x = ${answer.toLatex()}$.`,
              `这里丢了负号：由 $${linear(m, 0)} = ${-nb}$ 得 $x = ${answer.toLatex()}$。`,
            ],
          ]),
          solution: t(
            `**Step 1: Write the shifted line.** Shifting ${up ? "up" : "down"} $${k}$ units ${up ? "adds" : "subtracts"} $${k}$:${steps(`y = ${linear(m, nb)}`)}**Step 2: Set $y = 0$ and solve.**${chain(`${linear(m, 0)} = ${-nb}`, `x = ${answer.toLatex()}`)}**Check.** $${times(m, pq(answer))}${plus(nb)} = 0$, so the new line crosses the $x$-axis at $x = ${answer.toLatex()}$.`,
            `**第一步：写出平移后的直线。** 向${up ? "上" : "下"}平移 $${k}$ 个单位，就是${up ? "加上" : "减去"} $${k}$：${steps(`y = ${linear(m, nb)}`)}**第二步：令纵坐标为零并求解。**${chain(`${linear(m, 0)} = ${-nb}`, `x = ${answer.toLatex()}`)}**检验。** $${times(m, pq(answer))}${plus(nb)} = 0$，所以新直线与 $x$ 轴交于 $x = ${answer.toLatex()}$。`,
          ),
        });
      },
    ),
    kp(
      "horizontal-shifts-of-lines",
      t("Horizontal shifts of lines", "直线的水平平移"),
      t(
        "Shifting $y = mx + b$ to the right by $h$ units replaces $x$ with $x - h$, giving $y = m(x - h) + b = mx + (b - mh)$. The slope stays the same but the $y$-intercept changes by $-mh$. Shifting $y = 3x + 1$ right by $2$ gives $y = 3(x - 2) + 1 = 3x - 5$, so its $y$-intercept is $-5$.\n\n> **Watch out.** Shifting right replaces $x$ with $x - h$, and shifting left with $x + h$. The $y$-intercept changes by the slope times the shift, not by the shift alone.",
        "把 $y = mx + b$ 向右平移 $h$ 个单位，就是用 $x - h$ 代替 $x$，得到 $y = m(x - h) + b = mx + (b - mh)$。斜率不变，但 $y$ 轴截距改变 $-mh$。把 $y = 3x + 1$ 向右平移 $2$ 个单位得 $y = 3(x - 2) + 1 = 3x - 5$，它的 $y$ 轴截距为 $-5$。\n\n> **注意。** 向右平移用 $x - h$ 代替 $x$，向左平移用 $x + h$ 代替 $x$。$y$ 轴截距的变化量是斜率乘以平移量，而不只是平移量。",
      ),
      (rng) => {
        const m = rng.nonZero(-6, 6);
        const b = rng.int(-10, 10);
        const h = rng.int(1, 8);
        const right = rng.bool();
        const shift = right ? h : -h;
        const nb = b - m * shift;
        const arg = right ? `x - ${h}` : `x + ${h}`;
        return numberProblem({
          prompt: t(
            `The graph of $y = ${linear(m, b)}$ is shifted $${h}$ units to the ${right ? "right" : "left"}. What is the $y$-coordinate of the $y$-intercept of the new graph?`,
            `把 $y = ${linear(m, b)}$ 的图象向${right ? "右" : "左"}平移 $${h}$ 个单位。新图象的 $y$ 轴截距点的纵坐标是多少？`,
          ),
          answer: nb,
          mistakes: apart(nb, [
            [
              b + m * shift,
              `This shifts the line to the ${right ? "left" : "right"} instead: it replaces $x$ with $${right ? `x + ${h}` : `x - ${h}`}$.`,
              `这相当于向${right ? "左" : "右"}平移：用 $${right ? `x + ${h}` : `x - ${h}`}$ 代替了 $x$。`,
            ],
            [
              right ? b - h : b + h,
              `This changes the intercept by the shift $${h}$ alone. It changes by the slope times the shift, $${-m * shift}$.`,
              `这里截距只改变了平移量 $${h}$。实际的变化量是斜率乘以平移量，即 $${-m * shift}$。`,
            ],
            [
              right ? b + h : b - h,
              `This moves the intercept by $${h}$ as if the line were shifted vertically. A horizontal shift changes it by $${-m * shift}$.`,
              `这里像竖直平移一样把截距移动了 $${h}$。水平平移使它改变 $${-m * shift}$。`,
            ],
            [
              b,
              "This is the $y$-intercept of the original line. A horizontal shift changes it unless the slope is $0$.",
              "这是原直线的 $y$ 轴截距。除非斜率为 $0$，水平平移会改变它。",
            ],
          ]),
          solution: t(
            `**Step 1: Replace $x$.** Shifting ${right ? "right" : "left"} $${h}$ units replaces $x$ with $${arg}$:${steps(`y = ${coef(m)}(${arg})${plus(b)}`)}**Step 2: Expand.**${steps(`y = ${linear(m, nb)}`)}The new $y$-intercept is $${nb}$.\n\n**Check.** The old $y$-intercept $(0, ${b})$ moves to $(${shift}, ${b})$, and the new line passes through it: $${m} \\times ${paren(shift)}${plus(nb)} = ${b}$.`,
            `**第一步：替换自变量。** 向${right ? "右" : "左"}平移 $${h}$ 个单位，就是用 $${arg}$ 代替 $x$：${steps(`y = ${coef(m)}(${arg})${plus(b)}`)}**第二步：展开。**${steps(`y = ${linear(m, nb)}`)}新的 $y$ 轴截距为 $${nb}$。\n\n**检验。** 原来的 $y$ 轴截距点 $(0, ${b})$ 移到 $(${shift}, ${b})$，新直线经过它：$${m} \\times ${paren(shift)}${plus(nb)} = ${b}$。`,
          ),
        });
      },
    ),
  ],
  t(
    "Shifting $y = 2x + 1$ up $3$ units gives $y = 2x + 4$, and shifting it right $3$ units gives $y = 2(x - 3) + 1 = 2x - 5$. Both keep the slope $2$, but their intercepts change differently.\n\nCheck: the point $(0, 1)$ moves right to $(3, 1)$, and $2 \\times 3 - 5 = 1$.\n\nIn this lesson we write the equations of shifted lines and find their intercepts.",
    "把 $y = 2x + 1$ 向上平移 $3$ 个单位得 $y = 2x + 4$，向右平移 $3$ 个单位得 $y = 2(x - 3) + 1 = 2x - 5$。两者斜率都是 $2$，但截距的变化不同。\n\n检验：点 $(0, 1)$ 向右移到 $(3, 1)$，而 $2 \\times 3 - 5 = 1$。\n\n本课我们写出平移后直线的方程，并求出它们的截距。",
  ),
);

// ---------------------------------------------------------------------------
// Linear inequalities

/** modelingAndSolvingPercentageProblemsWithOneVariableLinearInequalities models budgets and passing scores. */
export const modelingAndSolvingPercentageProblemsWithOneVariableLinearInequalities = topic(
  "modeling-and-solving-percentage-problems-with-one-variable-linear-inequalities",
  t("Modeling and Solving Percentage Problems With One-Variable Linear Inequalities", "用一元一次不等式建模并解决百分数问题"),
  t(
    "Model discounts, taxes and required percentages with linear inequalities, and round the solution in the direction the context requires.",
    "用一次不等式为折扣、税费和所需百分比建模，并按情境要求的方向取整。",
  ),
  ["modeling-with-one-step-inequalities", "percent-of-a-number"],
  ["A-CED.A.1", "7.EE.B.4"],
  [
    kp(
      "budgets-with-discounts",
      t("Budgets with discounts", "有折扣的预算"),
      t(
        "A discount of $d\\%$ means each item costs $(1 - \\frac{d}{100})$ times its price. To stay within a budget, the number of items $n$ must satisfy $\\text{discounted price} \\times n \\le \\text{budget}$. Because $n$ counts items, the answer is the greatest whole number that satisfies the inequality, so round down.\n\n> **Watch out.** Use the price after the discount, not the original price and not the amount of the discount. Round down: rounding up would go over the budget.",
        "打 $d\\%$ 的折扣意味着每件商品的价格变为原价的 $(1 - \\frac{d}{100})$ 倍。要不超出预算，件数 $n$ 必须满足 $\\text{折后价} \\times n \\le \\text{预算}$。由于 $n$ 是件数，答案是满足不等式的最大整数，所以要向下取整。\n\n> **注意。** 要用折后价，既不是原价，也不是折扣的金额。要向下取整：向上取整会超出预算。",
      ),
      (rng) => {
        const price = rng.int(8, 60);
        const d = rng.pick([10, 20, 25, 30, 40, 50]);
        const each = Q.of(price * (100 - d), 100);
        const n = rng.int(3, 20);
        const budget = Math.floor(each.mul(Q.of(n)).toNumber()) + rng.int(0, Math.max(1, Math.floor(each.toNumber()) - 1));
        const ratio = Q.of(budget).div(each);
        const max = Math.floor(ratio.toNumber());
        return numberProblem({
          prompt: t(
            `A store sells notebooks for $\\$${price}$ each and is offering a $${d}\\%$ discount on every notebook. What is the greatest number of notebooks a customer can buy with $\\$${budget}$?`,
            `一家商店的笔记本每本售价 $${price}$ 美元，现在每本都打 $${d}\\%$ 的折扣。顾客用 $${budget}$ 美元最多能买多少本笔记本？`,
          ),
          answer: max,
          form: "integer",
          mistakes: apart(max, [
            [
              Math.floor(budget / price),
              `This uses the original price of $\\$${price}$. With the discount each notebook costs $\\$${dec(each)}$.`,
              `这里用的是原价 $${price}$ 美元。打折后每本只要 $${dec(each)}$ 美元。`,
            ],
            [
              max + 1,
              `This rounds up. $${max + 1}$ notebooks would cost $\\$${dec(each.mul(Q.of(max + 1)))}$, more than $\\$${budget}$.`,
              `这里向上取整了。$${max + 1}$ 本要 $${dec(each.mul(Q.of(max + 1)))}$ 美元，超过了 $${budget}$ 美元。`,
            ],
            [
              Math.floor(budget / ((price * d) / 100)),
              `This divides by the amount of the discount, $\\$${dec(Q.of(price * d, 100))}$, instead of by the discounted price.`,
              `这里除以的是折扣的金额 $${dec(Q.of(price * d, 100))}$ 美元，而不是折后价。`,
            ],
          ]),
          solution: t(
            `**Step 1: Find the discounted price.**${steps(`${price} \\times ${dec(Q.of(100 - d, 100))} = ${dec(each)}`)}**Step 2: Write and solve the inequality.**${steps(`${dec(each)}n \\le ${budget}`, `n \\le \\frac{${budget}}{${dec(each)}}`)}This is ${ratio.isInteger() ? `exactly $${max}$` : `between $${max}$ and $${max + 1}$`}.\n\n**Step 3: Round down.** The number of notebooks is a whole number, so the greatest possible number is $${max}$.\n\n**Check.** $${max}$ notebooks cost $${max} \\times ${dec(each)} = ${dec(each.mul(Q.of(max)))}$ dollars, within the budget, while $${max + 1}$ would cost $${dec(each.mul(Q.of(max + 1)))}$ dollars, more than $${budget}$.`,
            `**第一步：求折后价。**${steps(`${price} \\times ${dec(Q.of(100 - d, 100))} = ${dec(each)}`)}**第二步：列出并解不等式。**${steps(`${dec(each)}n \\le ${budget}`, `n \\le \\frac{${budget}}{${dec(each)}}`)}它${ratio.isInteger() ? `恰好等于 $${max}$` : `介于 $${max}$ 和 $${max + 1}$ 之间`}。\n\n**第三步：向下取整。** 笔记本的数量是整数，所以最多能买 $${max}$ 本。\n\n**检验。** $${max}$ 本要 $${max} \\times ${dec(each)} = ${dec(each.mul(Q.of(max)))}$ 美元，在预算之内；而 $${max + 1}$ 本要 $${dec(each.mul(Q.of(max + 1)))}$ 美元，超过了 $${budget}$。`,
          ),
        });
      },
    ),
    kp(
      "reaching-a-required-percentage",
      t("Reaching a required percentage", "达到所需百分比"),
      t(
        "To score at least $p\\%$ on a test of $N$ questions, the number of correct answers $c$ must satisfy $c \\ge \\frac{p}{100} \\times N$. Since $c$ is a whole number, round up to the next whole number when $\\frac{p}{100} \\times N$ is not an integer. At least $70\\%$ of $45$ questions means $c \\ge 31.5$, so at least $32$ correct answers.\n\n> **Watch out.** Round up here, not down: $31$ correct answers out of $45$ is less than $70\\%$. The percentage applies to the correct answers, not to the questions missed.",
        "要在 $N$ 道题的测验中至少得到 $p\\%$，答对题数 $c$ 必须满足 $c \\ge \\frac{p}{100} \\times N$。由于 $c$ 是整数，当 $\\frac{p}{100} \\times N$ 不是整数时要向上取整。$45$ 道题至少答对 $70\\%$ 意味着 $c \\ge 31.5$，所以至少答对 $32$ 道。\n\n> **注意。** 这里要向上取整，而不是向下：$45$ 道题答对 $31$ 道不到 $70\\%$。百分比针对的是答对的题，而不是答错的题。",
      ),
      (rng) => {
        const p = rng.pick([60, 65, 70, 75, 80, 85, 90]);
        const n = rng.int(12, 80);
        const need = Q.of(p * n, 100);
        const min = Math.ceil(need.toNumber());
        return numberProblem({
          prompt: t(
            `To pass a certification exam, a candidate must answer at least $${p}\\%$ of the $${n}$ questions correctly. What is the least number of questions the candidate must answer correctly to pass?`,
            `要通过一项资格考试，考生必须答对 $${n}$ 道题中的至少 $${p}\\%$。考生至少要答对多少道题才能通过？`,
          ),
          answer: min,
          form: "integer",
          mistakes: apart(min, [
            [
              Math.floor(need.toNumber()),
              `This rounds down. $${Math.floor(need.toNumber())}$ correct answers is less than $${dec(need)}$, so it falls short of $${p}\\%$.`,
              `这里向下取整了。答对 $${Math.floor(need.toNumber())}$ 道少于 $${dec(need)}$，达不到 $${p}\\%$。`,
            ],
            [
              n - min,
              "This is the greatest number of questions the candidate can miss, not the number to answer correctly.",
              "这是考生最多能答错的题数，不是要答对的题数。",
            ],
            [
              min + 1,
              `This is one more than needed: $${min}$ correct answers already reach $${p}\\%$.`,
              `这比所需的多一道：答对 $${min}$ 道就已经达到 $${p}\\%$ 了。`,
            ],
            [
              Math.ceil(((100 - p) * n) / 100),
              `This uses $${100 - p}\\%$, the part that may be wrong, instead of $${p}\\%$.`,
              `这里用的是可以答错的 $${100 - p}\\%$，而不是 $${p}\\%$。`,
            ],
          ]),
          solution: t(
            `**Step 1: Write the inequality.** The number correct $c$ must satisfy${steps(`c \\ge \\frac{${p}}{100} \\times ${n} = ${dec(need)}`)}**Step 2: Round to a whole number.** ${need.isInteger() ? `The bound is a whole number, so the least number is $${min}$.` : `The number of correct answers is whole, so round up: the least number is $${min}$.`}\n\n**Check.** $${min} \\ge ${dec(need)}$, but $${min - 1} < ${dec(need)}$, so $${min}$ is the least number that passes.`,
            `**第一步：列出不等式。** 答对题数 $c$ 必须满足${steps(`c \\ge \\frac{${p}}{100} \\times ${n} = ${dec(need)}`)}**第二步：取整。** ${need.isInteger() ? `这个界限是整数，所以最少是 $${min}$ 道。` : `答对的题数是整数，所以向上取整：最少是 $${min}$ 道。`}\n\n**检验。** $${min} \\ge ${dec(need)}$，而 $${min - 1} < ${dec(need)}$，所以 $${min}$ 是能通过的最少题数。`,
          ),
        });
      },
    ),
  ],
  t(
    "With $\\$50$ to spend and pens at $\\$4$ each after a $20\\%$ discount from $\\$5$, the number of pens $n$ satisfies $4n \\le 50$, so $n \\le 12.5$. Only whole pens can be bought, so the answer is $12$.\n\nCheck: $12$ pens cost $48$ dollars, and $13$ would cost $52$.\n\nIn this lesson we model discounts and required percentages with inequalities and round the way the context requires.",
    "有 $50$ 美元，钢笔原价 $5$ 美元，打 $20\\%$ 的折扣后每支 $4$ 美元，钢笔数 $n$ 满足 $4n \\le 50$，所以 $n \\le 12.5$。只能买整支，所以答案是 $12$。\n\n检验：$12$ 支要 $48$ 美元，$13$ 支要 $52$ 美元。\n\n本课我们用不等式为折扣和所需百分比建模，并按情境要求的方向取整。",
  ),
);

/** satPrepAlgebraTopics lists the SAT Math Prep algebra topics in prerequisite order. */
export const satPrepAlgebraTopics: readonly TopicDef[] = [
  findingEquivalentEquations,
  solvingEquationsByCombiningTerms,
  manipulatingLinearEquationsContainingBinomials,
  numericalWordProblems,
  multistepNumericalWordProblems,
  linearModelsPresentedInUnsimplifiedForm,
  modelingGeometryProblemsUsingLinearEquations,
  findingAFunctionInputForAGivenOutput,
  linearFunctionsContainingUnknownParameters,
  linearFunctionsAsTablesInApplications,
  findingInterceptsOfLinesInSlopeInterceptForm,
  analyzingLinearEquationsOfShiftedLines,
  modelingAndSolvingPercentageProblemsWithOneVariableLinearInequalities,
];
