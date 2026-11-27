import type { Figure, KnowledgePointDef, Problem, Rng, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { type Mark, type Point, poly, Q, sketch } from "@ga/subject-math";

import { numberProblem, solutionsProblem, steps, why } from "../problems.ts";
import { reasoned } from "../wrong-reasons.ts";
import { mathText, pickChoice } from "./grade-4-fractions.ts";

// SAT Math Prep, advanced math: inputs and extreme values of quadratic functions, transformations and tables of
// exponential functions, times and units in exponential models, features of graphs in context, and systems of a
// quadratic and a constant.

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
function kp(id: string, title: Text, explanation: Text, generate: (rng: Rng) => Problem, figure?: Figure): KnowledgePointDef {
  return figure ? { id, title, explanation, figure, generate } : { id, title, explanation, generate };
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

/** SetSlip is a wrong solution set with what to say about it in English and Chinese. */
type SetSlip = readonly [readonly string[], string, string];

/** apartSets keeps the set slips that differ from earlier ones, as mistakes. */
function apartSets(slips: readonly SetSlip[]) {
  const seen = new Set<string>();
  const out: { values: readonly string[]; why: Text }[] = [];
  for (const [values, en, zh] of slips) {
    const key = [...values].sort().join(",");
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ values, why: t(en, zh) });
  }
  return out;
}

/** paren wraps a negative number in parentheses. */
const paren = (n: number) => (n < 0 ? `(${n})` : `${n}`);

/** pw writes b to the power e, leaving out an exponent of 1. */
const pw = (b: number | string, e: number) => (e === 1 ? `${b}` : `${b}^{${e}}`);

/** terms writes a sum of integers with its signs, leaving out zero terms. */
function terms(values: readonly number[]): string {
  const kept = values.filter((v) => v !== 0);
  if (kept.length === 0) return "0";
  return kept.map((v, i) => (i === 0 ? `${v}` : `${v < 0 ? "-" : "+"} ${Math.abs(v)}`)).join(" ");
}

/** shifted writes x − h as a factor, or x when h is 0. */
const shifted = (h: number) => {
  const q = Q.of(h);
  return q.isZero() ? "x" : `(${poly([1, "x"], [q.neg(), ""])})`;
};

/** Coef is a number or a rational. */
type Coef = number | Q;

/** lead writes a leading coefficient in front of a product: nothing for 1 and a minus sign for −1. */
const lead = (a: number) => (a === 1 ? "" : a === -1 ? "-" : `${a}`);

/** quadratic writes ax² + bx + c. */
const quadratic = (a: Coef, b: Coef, c: Coef) => poly([a, "x^{2}"], [b, "x"], [c, ""]);

// ---------------------------------------------------------------------------
// Quadratic functions

/** determiningInputsOfQuadraticFunctionsForGivenOutputs solves f(x) = k for quadratic functions. */
export const determiningInputsOfQuadraticFunctionsForGivenOutputs = topic(
  "determining-inputs-of-quadratic-functions-for-given-outputs",
  t("Determining Inputs of Quadratic Functions for Given Outputs", "由函数值求二次函数的自变量"),
  t(
    "Find every input of a quadratic function that gives a stated output, by factoring or by taking square roots.",
    "通过因式分解或开平方，求出使二次函数取给定值的所有自变量。",
  ),
  ["solving-quadratic-equations-by-factoring"],
  ["F-IF.A.2", "A-REI.B.4"],
  [
    kp(
      "outputs-of-standard-form-quadratics",
      t("Outputs of quadratics in standard form", "标准式二次函数的函数值"),
      t(
        "To find the inputs where $f(x) = k$, set the formula equal to $k$, move $k$ to the left so that one side is $0$, and factor. For $f(x) = x^{2} - 2x + 1$ and $f(x) = 9$, the equation $x^{2} - 2x - 8 = 0$ factors as $(x - 4)(x + 2) = 0$, so $x = 4$ or $x = -2$. A quadratic function usually reaches a given output at two inputs.\n\n> **Watch out.** Move $k$ to the left before you factor: factoring the formula as it stands finds where $f(x) = 0$, not where $f(x) = k$. A factor $(x - p)$ is zero at $x = p$, so the sign flips when you read a solution off it.",
        "要求出 $f(x) = k$ 时的自变量，令函数式等于 $k$，把 $k$ 移到左边使一边为 $0$，再因式分解。对于 $f(x) = x^{2} - 2x + 1$ 且 $f(x) = 9$，方程 $x^{2} - 2x - 8 = 0$ 分解为 $(x - 4)(x + 2) = 0$，所以 $x = 4$ 或 $x = -2$。二次函数通常在两个自变量处取得同一个函数值。\n\n> **注意。** 先把 $k$ 移到左边再分解：直接分解原来的函数式，求出的是 $f(x) = 0$ 的位置，而不是 $f(x) = k$ 的位置。因式 $(x - p)$ 在 $x = p$ 时为零，所以从因式读出解时要变号。",
      ),
      (rng) => {
        const r1 = rng.int(-9, 9);
        let r2 = rng.int(-9, 9);
        while (r2 === r1) r2 = rng.int(-9, 9);
        const k = rng.nonZero(-12, 20);
        const b = -(r1 + r2);
        const c = r1 * r2 + k;
        const at = (r: number) => `f(${r}) = ${terms([r * r, b * r, c])} = ${k}`;
        return solutionsProblem({
          prompt: t(
            `The function $f$ is defined by $f(x) = ${quadratic(1, b, c)}$. Find all values of $x$ for which $f(x) = ${k}$.`,
            `函数 $f$ 定义为 $f(x) = ${quadratic(1, b, c)}$。求使 $f(x) = ${k}$ 的所有 $x$ 的值。`,
          ),
          values: [String(r1), String(r2)],
          mistakes: apartSets([
            [
              [String(-r1), String(-r2)],
              "These are the numbers in the factors with their signs kept. A factor $(x - p)$ is zero at $x = p$, so each sign flips.",
              "这是因式中的数，符号没有变。因式 $(x - p)$ 在 $x = p$ 时为零，所以每个符号都要变。",
            ],
            [
              [String(r1)],
              "This is only one of the inputs. The other factor is zero at a second input, and $f$ reaches the output there too.",
              "这只是其中一个自变量。另一个因式在第二个自变量处为零，$f$ 在那里也取得这个函数值。",
            ],
            [
              [String(r1 + r2), String(r1 * r2)],
              "These are the sum and the product of the inputs, not the inputs themselves. Factor and set each factor equal to $0$.",
              "这是两个自变量的和与积，不是自变量本身。应当因式分解，再令每个因式为 $0$。",
            ],
          ]),
          solution: t(
            `**Step 1: Make one side zero.** Set $f(x) = ${k}$ and move $${k}$ to the left:${steps(`${quadratic(1, b, c)} = ${k}`, `${quadratic(1, b, r1 * r2)} = 0`)}**Step 2: Factor and solve.** Two numbers with product $${r1 * r2}$ and sum $${b}$ give the factors:${steps(`${shifted(r1)}${shifted(r2)} = 0`)}So $x = ${r1}$ or $x = ${r2}$.\n\n**Check.** $${at(r1)}$ and $${at(r2)}$.`,
            `**第一步：使一边为零。** 令 $f(x) = ${k}$，把 $${k}$ 移到左边：${steps(`${quadratic(1, b, c)} = ${k}`, `${quadratic(1, b, r1 * r2)} = 0`)}**第二步：分解并求解。** 积为 $${r1 * r2}$、和为 $${b}$ 的两个数给出因式：${steps(`${shifted(r1)}${shifted(r2)} = 0`)}所以 $x = ${r1}$ 或 $x = ${r2}$。\n\n**检验。** $${at(r1)}$，$${at(r2)}$。`,
          ),
        });
      },
    ),
    kp(
      "outputs-of-vertex-form-quadratics",
      t("Outputs of quadratics in vertex form", "顶点式二次函数的函数值"),
      t(
        "When $f(x) = a(x - h)^{2} + k$, solve $f(x) = v$ by undoing the operations around the square: subtract $k$, divide by $a$, then take both square roots. For $f(x) = 2(x - 1)^{2} + 3$ and $f(x) = 21$: $(x - 1)^{2} = 9$, so $x - 1 = \\pm 3$ and $x = 4$ or $x = -2$. The two inputs are equally far from $h$.\n\n> **Watch out.** Take the square root only once the square is alone, and take both roots, $+$ and $-$. Dropping the negative root loses an input, and skipping the square root gives $x - h = d^{2}$ instead of $x - h = \\pm d$.",
        "当 $f(x) = a(x - h)^{2} + k$ 时，解 $f(x) = v$ 要依次撤销平方外的运算：减去 $k$，除以 $a$，再取正负两个平方根。对于 $f(x) = 2(x - 1)^{2} + 3$ 且 $f(x) = 21$：$(x - 1)^{2} = 9$，所以 $x - 1 = \\pm 3$，$x = 4$ 或 $x = -2$。两个自变量到 $h$ 的距离相等。\n\n> **注意。** 要等平方单独留在一边时才开平方，而且正负两个根都要取。丢掉负根会少一个自变量；忘了开平方，会得到 $x - h = d^{2}$，而不是 $x - h = \\pm d$。",
      ),
      (rng) => {
        const a = rng.pick([1, 2, 3, 4, -1, -2, -3]);
        const h = rng.int(-8, 8);
        const k = rng.int(-15, 15);
        const d = rng.int(1, 7);
        const v = a * d * d + k;
        const isolate = [`${lead(a)}${shifted(h)}^{2} = ${v - k}`, ...(a === 1 ? [] : [`${shifted(h)}^{2} = ${d * d}`])];
        const shift = k === 0 ? "" : ` ${k < 0 ? "-" : "+"} ${Math.abs(k)}`;
        return solutionsProblem({
          prompt: t(
            `The function $f$ is defined by $f(x) = ${lead(a)}${shifted(h)}^{2} ${k < 0 ? "-" : "+"} ${Math.abs(k)}$. Find all values of $x$ for which $f(x) = ${v}$.`,
            `函数 $f$ 定义为 $f(x) = ${lead(a)}${shifted(h)}^{2} ${k < 0 ? "-" : "+"} ${Math.abs(k)}$。求使 $f(x) = ${v}$ 的所有 $x$ 的值。`,
          ),
          values: [String(h - d), String(h + d)],
          mistakes: apartSets([
            [
              [String(h + d)],
              `This uses only the positive square root. The square is $${d * d}$ also when $${poly([1, "x"], [-h, ""])} = ${-d}$.`,
              `这里只取了正的平方根。当 $${poly([1, "x"], [-h, ""])} = ${-d}$ 时，平方同样是 $${d * d}$。`,
            ],
            [
              [String(-h - d), String(-h + d)],
              `This reads the center as $${-h}$. The square is $${shifted(h)}^{2}$, which is centered at $x = ${h}$.`,
              `这里把中心读成了 $${-h}$。平方是 $${shifted(h)}^{2}$，中心在 $x = ${h}$。`,
            ],
            [
              [String(h - d * d), String(h + d * d)],
              `This skips the square root: the distance from $${h}$ is $\\sqrt{${d * d}} = ${d}$, not $${d * d}$.`,
              `这里忘了开平方：到 $${h}$ 的距离是 $\\sqrt{${d * d}} = ${d}$，不是 $${d * d}$。`,
            ],
          ]),
          solution: t(
            `**Step 1: Get the square alone.** Set $f(x) = ${v}$ and undo the operations around the square:${steps(...isolate)}**Step 2: Take both square roots.**${steps(`${poly([1, "x"], [-h, ""])} = \\pm ${d}`)}So $x = ${h - d}$ or $x = ${h + d}$.\n\n**Check.** Both inputs are $${d}$ from $${h}$, so the square is $${d * d}$ for each: $f(${h + d}) = ${lead(a)}(${d})^{2}${shift} = ${v}$, and $f(${h - d})$ gives the same, since $(${-d})^{2} = ${d * d}$.`,
            `**第一步：让平方单独留在一边。** 令 $f(x) = ${v}$，依次撤销平方外的运算：${steps(...isolate)}**第二步：取正负两个平方根。**${steps(`${poly([1, "x"], [-h, ""])} = \\pm ${d}`)}所以 $x = ${h - d}$ 或 $x = ${h + d}$。\n\n**检验。** 两个自变量到 $${h}$ 的距离都是 $${d}$，所以平方都是 $${d * d}$：$f(${h + d}) = ${lead(a)}(${d})^{2}${shift} = ${v}$，而 $f(${h - d})$ 的值相同，因为 $(${-d})^{2} = ${d * d}$。`,
          ),
        });
      },
    ),
  ],
  t(
    "Knowing an output of a function and asking for the input turns the formula into an equation. If $f(x) = x^{2} + 4x - 1$ and we want $f(x) = 4$, then $x^{2} + 4x - 5 = 0$, which factors as $(x + 5)(x - 1) = 0$: the inputs are $1$ and $-5$.\n\nCheck: $f(1) = 1 + 4 - 1 = 4$ and $f(-5) = 25 - 20 - 1 = 4$.\n\nIn this lesson we find every input of a quadratic function that gives a stated output, by factoring or by taking square roots.",
    "已知函数值求自变量，就是把函数式变成一个方程。若 $f(x) = x^{2} + 4x - 1$，要使 $f(x) = 4$，则 $x^{2} + 4x - 5 = 0$，分解为 $(x + 5)(x - 1) = 0$：自变量是 $1$ 和 $-5$。\n\n检验：$f(1) = 1 + 4 - 1 = 4$，$f(-5) = 25 - 20 - 1 = 4$。\n\n本课我们通过因式分解或开平方，求出使二次函数取给定值的所有自变量。",
  ),
);

/** findingExtremeValuesOfQuadraticFunctionsInFactoredForm finds vertices from the zeros of a(x − p)(x − q). */
export const findingExtremeValuesOfQuadraticFunctionsInFactoredForm = topic(
  "finding-extreme-values-of-quadratic-functions-in-factored-form",
  t("Finding Extreme Values of Quadratic Functions in Factored Form", "求因式分解式二次函数的最值"),
  t(
    "Find where a quadratic in factored form reaches its minimum or maximum, and that extreme value, from the midpoint of its zeros.",
    "利用零点的中点，求出因式分解式二次函数取得最小值或最大值的位置及最值。",
  ),
  ["roots-of-quadratic-functions", "the-axis-of-symmetry-of-a-parabola"],
  ["F-IF.C.8.a"],
  [
    kp(
      "the-vertex-is-midway-between-the-zeros",
      t("The vertex is midway between the zeros", "顶点在两个零点正中间"),
      t(
        "The zeros of $f(x) = a(x - p)(x - q)$ are $p$ and $q$. A parabola is symmetric about its axis, so the vertex lies halfway between the zeros, at $x = \\frac{p + q}{2}$. That is where $f$ reaches its minimum when $a > 0$ and its maximum when $a < 0$. For $f(x) = (x - 2)(x + 8)$ the vertex is at $x = \\frac{2 + (-8)}{2} = -3$.\n\n> **Watch out.** The zeros of $(x - p)(x - q)$ are $p$ and $q$, not $-p$ and $-q$. Add them and then halve: without the division by $2$ the point is not between the zeros at all.",
        "$f(x) = a(x - p)(x - q)$ 的零点是 $p$ 和 $q$。抛物线关于对称轴对称，所以顶点位于两个零点的正中间，即 $x = \\frac{p + q}{2}$。当 $a > 0$ 时 $f$ 在此取得最小值，当 $a < 0$ 时取得最大值。对于 $f(x) = (x - 2)(x + 8)$，顶点在 $x = \\frac{2 + (-8)}{2} = -3$ 处。\n\n> **注意。** $(x - p)(x - q)$ 的零点是 $p$ 和 $q$，不是 $-p$ 和 $-q$。先相加再除以 $2$：不除以 $2$，得到的点根本不在两个零点之间。",
      ),
      (rng) => {
        const a = rng.pick([1, 2, 3, -1, -2, -3]);
        const p = rng.int(-10, 10);
        let q = rng.int(-10, 10);
        while (q === p) q = rng.int(-10, 10);
        const mid = Q.of(p + q, 2);
        const gap = Q.of(Math.abs(q - p), 2).toLatex();
        return numberProblem({
          prompt: t(
            `The function $f$ is defined by $f(x) = ${lead(a)}${shifted(p)}${shifted(q)}$. For what value of $x$ does $f$ reach its ${a > 0 ? "minimum" : "maximum"} value?`,
            `函数 $f$ 定义为 $f(x) = ${lead(a)}${shifted(p)}${shifted(q)}$。$x$ 取何值时 $f$ 取得${a > 0 ? "最小" : "最大"}值？`,
          ),
          answer: mid,
          form: "fraction",
          mistakes: apart(mid, [
            [
              Q.of(-(p + q), 2),
              `This takes the zeros as $${-p}$ and $${-q}$. A factor $(x - p)$ is zero at $x = p$, so the zeros are $${p}$ and $${q}$.`,
              `这里把零点当成了 $${-p}$ 和 $${-q}$。因式 $(x - p)$ 在 $x = p$ 时为零，所以零点是 $${p}$ 和 $${q}$。`,
            ],
            [
              Q.of(p + q),
              "This is the sum of the zeros. The vertex is at their midpoint, so the sum is divided by $2$.",
              "这是两个零点的和。顶点在它们的中点，所以要把和除以 $2$。",
            ],
            [
              Q.of(q - p, 2),
              "This is half the difference of the zeros, the distance from a zero to the vertex, not the vertex itself.",
              "这是两个零点之差的一半，即零点到顶点的距离，不是顶点本身。",
            ],
            [
              Q.of(a * p * q),
              "This is $f(0)$, the $y$-intercept. The question asks for the $x$-coordinate of the vertex.",
              "这是 $f(0)$，即 $y$ 轴截距。题目问的是顶点的横坐标。",
            ],
          ]),
          solution: t(
            `**Step 1: Read the zeros.** Each factor is zero at one input, so the zeros are $x = ${p}$ and $x = ${q}$.\n\n**Step 2: Take the midpoint.** The parabola is symmetric, so its vertex is halfway between the zeros:${steps(`x = \\frac{${p} + ${paren(q)}}{2} = ${mid.toLatex()}`)}Since $a ${a > 0 ? ">" : "<"} 0$, the parabola opens ${a > 0 ? "up" : "down"} and $f$ has its ${a > 0 ? "minimum" : "maximum"} there.\n\n**Check.** The zeros $${p}$ and $${q}$ are both $${gap}$ units from $${mid.toLatex()}$, so it is exactly halfway between them.`,
            `**第一步：读出零点。** 每个因式在一个自变量处为零，所以零点是 $x = ${p}$ 和 $x = ${q}$。\n\n**第二步：取中点。** 抛物线是对称的，所以顶点在两个零点的正中间：${steps(`x = \\frac{${p} + ${paren(q)}}{2} = ${mid.toLatex()}`)}由于 $a ${a > 0 ? ">" : "<"} 0$，抛物线开口向${a > 0 ? "上" : "下"}，$f$ 在此取得${a > 0 ? "最小" : "最大"}值。\n\n**检验。** 零点 $${p}$ 和 $${q}$ 到 $${mid.toLatex()}$ 的距离都是 $${gap}$，所以它恰好在两者正中间。`,
          ),
        });
      },
    ),
    kp(
      "the-extreme-value",
      t("The extreme value", "最值"),
      t(
        "After finding the $x$-coordinate of the vertex, substitute it into the function to get the minimum or maximum value. For $f(x) = 2(x - 1)(x - 7)$, the vertex is at $x = 4$, so the minimum value is $f(4) = 2(3)(-3) = -18$. Each factor at the vertex is half the distance between the zeros, with opposite signs.\n\n> **Watch out.** The extreme value is an output, $f$ at the vertex, not the $x$-coordinate of the vertex. Keep the leading coefficient $a$: it scales the product of the factors and decides its sign.",
        "求出顶点的横坐标后，把它代入函数，就得到最小值或最大值。对于 $f(x) = 2(x - 1)(x - 7)$，顶点在 $x = 4$ 处，所以最小值为 $f(4) = 2(3)(-3) = -18$。在顶点处，两个因式的值都是两零点间距离的一半，符号相反。\n\n> **注意。** 最值是函数值，即 $f$ 在顶点处的值，不是顶点的横坐标。不要丢掉首项系数 $a$：它要乘以两个因式的积，并决定结果的符号。",
      ),
      (rng) => {
        const a = rng.pick([1, 2, 3, 4, -1, -2, -3]);
        const p = rng.int(-10, 10);
        const half = rng.int(1, 7);
        const q = p + 2 * half;
        const mid = p + half;
        const value = -a * half * half;
        const near = a * (1 - half * half);
        return numberProblem({
          prompt: t(
            `The function $f$ is defined by $f(x) = ${lead(a)}${shifted(p)}${shifted(q)}$. What is the ${a > 0 ? "minimum" : "maximum"} value of $f$?`,
            `函数 $f$ 定义为 $f(x) = ${lead(a)}${shifted(p)}${shifted(q)}$。$f$ 的${a > 0 ? "最小" : "最大"}值是多少？`,
          ),
          answer: value,
          mistakes: apart(value, [
            [
              mid,
              `This is the $x$-coordinate of the vertex. The ${a > 0 ? "minimum" : "maximum"} value is the output there, $f(${mid})$.`,
              `这是顶点的横坐标。${a > 0 ? "最小" : "最大"}值是那里的函数值 $f(${mid})$。`,
            ],
            [
              a * p * q,
              "This is $f(0)$, the $y$-intercept. The extreme value is the output at the vertex, which is not at $x = 0$.",
              "这是 $f(0)$，即 $y$ 轴截距。最值是顶点处的函数值，而顶点不在 $x = 0$ 处。",
            ],
            [
              -value,
              `This has the wrong sign. At the vertex the factors are $${half}$ and $${-half}$, with opposite signs.`,
              `符号错了。在顶点处两个因式分别是 $${half}$ 和 $${-half}$，符号相反。`,
            ],
            [
              -half * half,
              `This leaves out the leading coefficient $${a}$, which multiplies the product of the factors.`,
              `这里漏掉了首项系数 $${a}$，它要乘以两个因式的积。`,
            ],
          ]),
          solution: t(
            `**Step 1: Find the vertex.** The zeros are $${p}$ and $${q}$, and the vertex is halfway between them, at $x = ${mid}$.\n\n**Step 2: Evaluate there.** Each factor is $${half}$ away from its zero, with opposite signs:${steps(`f(${mid}) = ${lead(a)}(${half})(${-half}) = ${value}`)}So the ${a > 0 ? "minimum" : "maximum"} value is $${value}$.\n\n**Check.** One step away, $f(${mid + 1}) = ${lead(a)}(${half + 1})(${1 - half}) = ${near}$, which is ${a > 0 ? "greater" : "less"} than $${value}$, as it should be next to a ${a > 0 ? "minimum" : "maximum"}.`,
            `**第一步：求顶点。** 零点是 $${p}$ 和 $${q}$，顶点在它们正中间，即 $x = ${mid}$。\n\n**第二步：代入求值。** 每个因式离各自零点的距离都是 $${half}$，符号相反：${steps(`f(${mid}) = ${lead(a)}(${half})(${-half}) = ${value}`)}所以${a > 0 ? "最小" : "最大"}值是 $${value}$。\n\n**检验。** 往旁边走一步，$f(${mid + 1}) = ${lead(a)}(${half + 1})(${1 - half}) = ${near}$，${a > 0 ? "大于" : "小于"} $${value}$，正符合${a > 0 ? "最小" : "最大"}值附近的情况。`,
          ),
        });
      },
    ),
  ],
  t(
    "A parabola is symmetric, so its lowest or highest point sits halfway between the two places where it crosses the $x$-axis. For $f(x) = (x - 1)(x - 9)$ the zeros are $1$ and $9$, so the vertex is at $x = 5$ and the minimum value is $f(5) = (4)(-4) = -16$.\n\nCheck: $f(4) = (3)(-5) = -15$ and $f(6) = (5)(-3) = -15$, both above $-16$.\n\nIn this lesson we find where a quadratic in factored form reaches its minimum or maximum, and what that value is.",
    "抛物线是对称的，所以它的最低点或最高点位于它与 $x$ 轴的两个交点的正中间。对于 $f(x) = (x - 1)(x - 9)$，零点是 $1$ 和 $9$，所以顶点在 $x = 5$ 处，最小值为 $f(5) = (4)(-4) = -16$。\n\n检验：$f(4) = (3)(-5) = -15$，$f(6) = (5)(-3) = -15$，都大于 $-16$。\n\n本课我们求出因式分解式二次函数取得最小值或最大值的位置，以及这个最值。",
  ),
);

/** findingExtremeValuesOfQuadraticFunctionsInStandardForm finds vertices of ax² + bx + c from −b/(2a). */
export const findingExtremeValuesOfQuadraticFunctionsInStandardForm = topic(
  "finding-extreme-values-of-quadratic-functions-in-standard-form",
  t("Finding Extreme Values of Quadratic Functions in Standard Form", "求标准式二次函数的最值"),
  t(
    "Find where a quadratic in standard form reaches its minimum or maximum using $x = -\\frac{b}{2a}$, and evaluate the extreme value.",
    "用 $x = -\\frac{b}{2a}$ 求出标准式二次函数取得最小值或最大值的位置，并求出最值。",
  ),
  ["the-axis-of-symmetry-of-a-parabola"],
  ["F-IF.C.8.a"],
  [
    kp(
      "the-vertex-from-the-coefficients",
      t("The vertex from the coefficients", "由系数求顶点"),
      t(
        "For $f(x) = ax^{2} + bx + c$, the axis of symmetry and the vertex are at $x = -\\frac{b}{2a}$. The parabola opens up and has a minimum when $a > 0$, and opens down and has a maximum when $a < 0$. For $f(x) = -3x^{2} + 12x + 5$, the vertex is at $x = -\\frac{12}{2(-3)} = 2$, where $f$ has its maximum.\n\n> **Watch out.** The formula has both a minus sign and a $2$: $x = -\\frac{b}{2a}$. Dropping the minus sign gives the mirror image of the vertex, and dropping the $2$ doubles it. The constant $c$ plays no part in where the vertex is.",
        "对于 $f(x) = ax^{2} + bx + c$，对称轴与顶点在 $x = -\\frac{b}{2a}$ 处。当 $a > 0$ 时抛物线开口向上，有最小值；当 $a < 0$ 时开口向下，有最大值。对于 $f(x) = -3x^{2} + 12x + 5$，顶点在 $x = -\\frac{12}{2(-3)} = 2$ 处，$f$ 在此取得最大值。\n\n> **注意。** 公式里既有负号也有 $2$：$x = -\\frac{b}{2a}$。丢掉负号会得到顶点关于纵轴的对称点，丢掉 $2$ 会使结果加倍。常数 $c$ 与顶点的横坐标无关。",
      ),
      (rng) => {
        const a = rng.pick([1, 2, 3, 4, 5, -1, -2, -3, -4]);
        const h = rng.nonZero(-8, 8);
        const b = -2 * a * h;
        const c = rng.int(-20, 20);
        const side = a * (h + 1) * (h + 1) + b * (h + 1) + c;
        return numberProblem({
          prompt: t(
            `The function $f$ is defined by $f(x) = ${quadratic(a, b, c)}$. For what value of $x$ does $f$ reach its ${a > 0 ? "minimum" : "maximum"} value?`,
            `函数 $f$ 定义为 $f(x) = ${quadratic(a, b, c)}$。$x$ 取何值时 $f$ 取得${a > 0 ? "最小" : "最大"}值？`,
          ),
          answer: h,
          mistakes: apart(h, [
            [-h, "This drops the minus sign in $x = -\\frac{b}{2a}$.", "这里丢掉了 $x = -\\frac{b}{2a}$ 中的负号。"],
            [
              Q.of(-b, a),
              "This is $-\\frac{b}{a}$: the $2$ in the denominator of $-\\frac{b}{2a}$ is missing.",
              "这是 $-\\frac{b}{a}$：漏掉了 $-\\frac{b}{2a}$ 分母中的 $2$。",
            ],
            [
              c,
              "This is the constant term, which gives the $y$-intercept, not the vertex.",
              "这是常数项，它给出的是 $y$ 轴截距，不是顶点。",
            ],
          ]),
          solution: t(
            `**Step 1: Read the coefficients.** Here $a = ${a}$ and $b = ${b}$.\n\n**Step 2: Use the vertex formula.**${steps(`x = -\\frac{b}{2a} = -\\frac{${b}}{2 \\times ${paren(a)}} = ${h}`)}Since $a ${a > 0 ? ">" : "<"} 0$, this is where $f$ has its ${a > 0 ? "minimum" : "maximum"}.\n\n**Check.** Inputs one unit either side of $${h}$ give the same output: $f(${h - 1}) = ${side}$ and $f(${h + 1}) = ${side}$, so the graph is symmetric about $x = ${h}$.`,
            `**第一步：读出系数。** 这里 $a = ${a}$，$b = ${b}$。\n\n**第二步：用顶点公式。**${steps(`x = -\\frac{b}{2a} = -\\frac{${b}}{2 \\times ${paren(a)}} = ${h}`)}由于 $a ${a > 0 ? ">" : "<"} 0$，$f$ 在此取得${a > 0 ? "最小" : "最大"}值。\n\n**检验。** 在 $${h}$ 两侧各一个单位处函数值相同：$f(${h - 1}) = ${side}$，$f(${h + 1}) = ${side}$，所以图象关于 $x = ${h}$ 对称。`,
          ),
        });
      },
    ),
    kp(
      "the-extreme-value-from-standard-form",
      t("The extreme value from standard form", "由标准式求最值"),
      t(
        "Substitute $x = -\\frac{b}{2a}$ back into the function to find the minimum or maximum value. For $f(x) = 2x^{2} - 8x + 3$, the vertex is at $x = 2$, and the minimum value is $f(2) = 8 - 16 + 3 = -5$. The extreme value is the $y$-coordinate of the vertex, not its $x$-coordinate.\n\n> **Watch out.** Substitute the vertex's $x$-coordinate with its sign: $f(-3)$ needs $b \\times (-3)$, not $b \\times 3$. The answer is the value of $f$ there, not $x$ itself and not the constant $c$.",
        "把 $x = -\\frac{b}{2a}$ 代回函数，就得到最小值或最大值。对于 $f(x) = 2x^{2} - 8x + 3$，顶点在 $x = 2$ 处，最小值为 $f(2) = 8 - 16 + 3 = -5$。最值是顶点的纵坐标，不是横坐标。\n\n> **注意。** 代入顶点横坐标时要带上符号：$f(-3)$ 需要算 $b \\times (-3)$，不是 $b \\times 3$。答案是 $f$ 在那里的值，既不是 $x$ 本身，也不是常数 $c$。",
      ),
      (rng) => {
        const a = rng.pick([1, 2, 3, -1, -2, -3]);
        const h = rng.nonZero(-7, 7);
        const b = -2 * a * h;
        const c = rng.int(-20, 20);
        const value = a * h * h + b * h + c;
        const vertexForm = `${lead(a)}${shifted(h)}^{2}${value === 0 ? "" : ` ${value < 0 ? "-" : "+"} ${Math.abs(value)}`}`;
        const sub = `f(${h}) = ${lead(a)}(${h})^{2} ${b * h < 0 ? "-" : "+"} ${Math.abs(b * h)}${c === 0 ? "" : ` ${c < 0 ? "-" : "+"} ${Math.abs(c)}`}`;
        return numberProblem({
          prompt: t(
            `The function $f$ is defined by $f(x) = ${quadratic(a, b, c)}$. What is the ${a > 0 ? "minimum" : "maximum"} value of $f$?`,
            `函数 $f$ 定义为 $f(x) = ${quadratic(a, b, c)}$。$f$ 的${a > 0 ? "最小" : "最大"}值是多少？`,
          ),
          answer: value,
          mistakes: apart(value, [
            [
              h,
              `This is the $x$-coordinate of the vertex. The ${a > 0 ? "minimum" : "maximum"} value is $f(${h})$.`,
              `这是顶点的横坐标。${a > 0 ? "最小" : "最大"}值是 $f(${h})$。`,
            ],
            [
              c,
              "This is the constant term, $f(0)$. The vertex is not at $x = 0$, so the extreme value is a different output.",
              "这是常数项 $f(0)$。顶点不在 $x = 0$ 处，所以最值是另一个函数值。",
            ],
            [
              a * h * h - b * h + c,
              `This is $f(${-h})$: the sign of $${h}$ was lost when it was multiplied by $b$.`,
              `这是 $f(${-h})$：把 $${h}$ 乘以 $b$ 时丢了符号。`,
            ],
            [
              -value,
              `This has the wrong sign. Evaluating $f(${h})$ term by term gives $${value}$.`,
              `符号错了。逐项计算 $f(${h})$ 得 $${value}$。`,
            ],
          ]),
          solution: t(
            `**Step 1: Find the vertex.**${steps(`x = -\\frac{${b}}{2 \\times ${paren(a)}} = ${h}`)}**Step 2: Evaluate there.**${steps(`${sub} = ${value}`)}So the ${a > 0 ? "minimum" : "maximum"} value is $${value}$.\n\n**Check.** In vertex form $f(x) = ${vertexForm}$; expanding it gives back $${quadratic(a, b, c)}$, and its ${a > 0 ? "smallest" : "largest"} value, at $x = ${h}$, is $${value}$.`,
            `**第一步：求顶点。**${steps(`x = -\\frac{${b}}{2 \\times ${paren(a)}} = ${h}`)}**第二步：代入求值。**${steps(`${sub} = ${value}`)}所以${a > 0 ? "最小" : "最大"}值是 $${value}$。\n\n**检验。** 写成顶点式 $f(x) = ${vertexForm}$；展开后正是 $${quadratic(a, b, c)}$，它在 $x = ${h}$ 处取得${a > 0 ? "最小" : "最大"}值 $${value}$。`,
          ),
        });
      },
    ),
  ],
  t(
    "Even without the zeros, the coefficients locate the vertex: it is at $x = -\\frac{b}{2a}$. For $f(x) = x^{2} - 6x + 11$, the vertex is at $x = -\\frac{-6}{2} = 3$, and the minimum value is $f(3) = 9 - 18 + 11 = 2$.\n\nCheck: completing the square gives $f(x) = (x - 3)^{2} + 2$, which is smallest, $2$, at $x = 3$.\n\nIn this lesson we find the vertex of a quadratic in standard form and its minimum or maximum value.",
    "即使不知道零点，系数也能确定顶点：它在 $x = -\\frac{b}{2a}$ 处。对于 $f(x) = x^{2} - 6x + 11$，顶点在 $x = -\\frac{-6}{2} = 3$ 处，最小值为 $f(3) = 9 - 18 + 11 = 2$。\n\n检验：配方得 $f(x) = (x - 3)^{2} + 2$，它在 $x = 3$ 处取得最小值 $2$。\n\n本课我们求出标准式二次函数的顶点及其最小值或最大值。",
  ),
);

// ---------------------------------------------------------------------------
// Exponential functions

/** power writes a(b)^{e}. */
const power = (a: number, b: string, e: string) => `${a}(${b})^{${e}}`;

/** transformingExponentialFunctions evaluates exponential functions shifted up, down, left or right. */
export const transformingExponentialFunctions = topic(
  "transforming-exponential-functions",
  t("Transforming Exponential Functions", "指数函数的变换"),
  t(
    "Evaluate and describe exponential functions after vertical and horizontal translations.",
    "求出并描述指数函数经过竖直平移和水平平移后的结果。",
  ),
  ["graphing-exponential-growth-functions", "horizontal-translations-of-functions"],
  ["F-BF.B.3", "F-LE.A.2"],
  [
    kp(
      "vertical-shifts-of-exponential-functions",
      t("Vertical shifts", "竖直平移"),
      t(
        "If $g(x) = f(x) + k$, every output of $f$ is increased by $k$. For $f(x) = a \\cdot b^{x}$, the $y$-intercept moves from $a$ to $a + k$ and the horizontal asymptote moves from $y = 0$ to $y = k$. With $f(x) = 3(2)^{x}$ and $g(x) = f(x) - 5$, $g(2) = 12 - 5 = 7$.\n\n> **Watch out.** The shift $k$ is added after the power is computed: $f(x) + k = a \\cdot b^{x} + k$, not $(a + k)b^{x}$. Without it you would report a value of $f$, not of $g$. The asymptote moves to $y = k$, not to $y = -k$.",
        "若 $g(x) = f(x) + k$，则 $f$ 的每个函数值都增加 $k$。对于 $f(x) = a \\cdot b^{x}$，$y$ 轴截距从 $a$ 变为 $a + k$，水平渐近线从 $y = 0$ 变为 $y = k$。若 $f(x) = 3(2)^{x}$，$g(x) = f(x) - 5$，则 $g(2) = 12 - 5 = 7$。\n\n> **注意。** 平移量 $k$ 是在算完幂之后再加上的：$f(x) + k = a \\cdot b^{x} + k$，不是 $(a + k)b^{x}$。不加 $k$，得到的是 $f$ 的值而不是 $g$ 的值。渐近线移到 $y = k$，不是 $y = -k$。",
      ),
      (rng) => {
        const a = rng.int(1, 9);
        const b = rng.int(2, 5);
        const k = rng.nonZero(-20, 20);
        const n = rng.int(0, 3);
        const askAsymptote = rng.bool(0.25);
        const value = askAsymptote ? k : a * b ** n + k;
        const g = `f(x) ${k < 0 ? "-" : "+"} ${Math.abs(k)}`;
        const fn = a * b ** n;
        return numberProblem({
          prompt: askAsymptote
            ? t(
                `The function $f$ is defined by $f(x) = ${power(a, String(b), "x")}$, and $g(x) = ${g}$. The graph of $g$ has the horizontal asymptote $y = c$. What is the value of $c$?`,
                `函数 $f$ 定义为 $f(x) = ${power(a, String(b), "x")}$，且 $g(x) = ${g}$。$g$ 的图象有水平渐近线 $y = c$。求 $c$ 的值。`,
              )
            : t(
                `The function $f$ is defined by $f(x) = ${power(a, String(b), "x")}$, and $g(x) = ${g}$. What is the value of $g(${n})$?`,
                `函数 $f$ 定义为 $f(x) = ${power(a, String(b), "x")}$，且 $g(x) = ${g}$。求 $g(${n})$ 的值。`,
              ),
          answer: value,
          mistakes: apart(
            value,
            askAsymptote
              ? [
                  [
                    0,
                    "This is the asymptote of $f$. Adding $k$ to every output moves the asymptote by $k$ too.",
                    "这是 $f$ 的渐近线。每个函数值都加上 $k$，渐近线也随之移动 $k$。",
                  ],
                  [
                    a + k,
                    "This is the $y$-intercept of $g$, the value at $x = 0$. The asymptote is the level the graph approaches but never reaches.",
                    "这是 $g$ 的 $y$ 轴截距，即 $x = 0$ 处的值。渐近线是图象无限趋近却达不到的高度。",
                  ],
                  [
                    -k,
                    `This moves the asymptote the wrong way. $g(x) = ${g}$ moves every output by $${k}$.`,
                    `这里渐近线移动的方向反了。$g(x) = ${g}$ 让每个函数值都变化 $${k}$。`,
                  ],
                ]
              : [
                  [
                    fn,
                    `This is $f(${n})$. The value of $g$ also includes the shift of $${k}$.`,
                    `这是 $f(${n})$。$g$ 的值还要加上平移量 $${k}$。`,
                  ],
                  [
                    (a + k) * b ** n,
                    `This adds $${k}$ to the coefficient $${a}$ before the power. The shift is added to the output, after the power.`,
                    `这里在算幂之前就把 $${k}$ 加到了系数 $${a}$ 上。平移量要在算完幂之后加到函数值上。`,
                  ],
                  [
                    a * b ** (n + k > 0 ? 1 : 0) + k,
                    `This uses the wrong power of $${b}$. The exponent is $${n}$, so $f(${n}) = ${a} \\times ${pw(b, n)} = ${fn}$.`,
                    `这里 $${b}$ 的指数用错了。指数是 $${n}$，所以 $f(${n}) = ${a} \\times ${pw(b, n)} = ${fn}$。`,
                  ],
                  [
                    a * b * n + k,
                    `This multiplies $${b}$ by $${n}$ instead of raising $${b}$ to the power $${n}$.`,
                    `这里把 $${b}$ 乘以 $${n}$，而不是求 $${b}$ 的 $${n}$ 次幂。`,
                  ],
                ],
          ),
          solution: askAsymptote
            ? t(
                `**Step 1: Find the asymptote of $f$.** As $x$ decreases, $${power(a, String(b), "x")}$ gets closer and closer to $0$, so the graph of $f$ approaches $y = 0$.\n\n**Step 2: Shift it.** Adding $${k}$ to every output moves the asymptote to $y = 0 ${k < 0 ? "-" : "+"} ${Math.abs(k)} = ${k}$, so $c = ${k}$.\n\n**Check.** Since $${power(a, String(b), "x")}$ is positive for every $x$, $g(x)$ is always greater than $${k}$, and it gets as close to $${k}$ as we like as $x$ decreases.`,
                `**第一步：求原函数的渐近线。** 当 $x$ 减小时，$${power(a, String(b), "x")}$ 越来越接近 $0$，所以 $f$ 的图象趋近于 $y = 0$。\n\n**第二步：平移。** 每个函数值都加上 $${k}$，渐近线移到 $y = 0 ${k < 0 ? "-" : "+"} ${Math.abs(k)} = ${k}$，所以 $c = ${k}$。\n\n**检验。** 因为对每个 $x$，$${power(a, String(b), "x")}$ 都是正数，所以 $g(x)$ 总大于 $${k}$；当 $x$ 减小时，$g(x)$ 要多接近 $${k}$ 就有多接近。`,
              )
            : t(
                `**Step 1: Evaluate $f$.**${steps(`f(${n}) = ${a} \\times ${pw(b, n)} = ${fn}`)}**Step 2: Add the shift.**${steps(`g(${n}) = ${fn} ${k < 0 ? "-" : "+"} ${Math.abs(k)} = ${value}`)}**Check.** Undo the shift: $${value} ${k < 0 ? "+" : "-"} ${Math.abs(k)} = ${fn}$, which is $f(${n})$.`,
                `**第一步：求原函数的值。**${steps(`f(${n}) = ${a} \\times ${pw(b, n)} = ${fn}`)}**第二步：加上平移量。**${steps(`g(${n}) = ${fn} ${k < 0 ? "-" : "+"} ${Math.abs(k)} = ${value}`)}**检验。** 撤销平移：$${value} ${k < 0 ? "+" : "-"} ${Math.abs(k)} = ${fn}$，正是 $f(${n})$。`,
              ),
        });
      },
    ),
    kp(
      "horizontal-shifts-of-exponential-functions",
      t("Horizontal shifts", "水平平移"),
      t(
        "If $g(x) = f(x - h)$, the graph of $f$ moves $h$ units to the right, and $g$ takes at $x$ the value that $f$ takes at $x - h$. For $f(x) = 5(3)^{x}$ and $g(x) = f(x - 2)$, $g(4) = f(2) = 45$. Writing $g(x) = 5(3)^{x - 2}$ shows the same thing.\n\n> **Watch out.** To evaluate $g(n)$, put $n - h$ into $f$: the shift changes the input, not the output. Adding $h$ to the input, or subtracting $h$ from the output, gives a different value.",
        "若 $g(x) = f(x - h)$，则 $f$ 的图象向右平移 $h$ 个单位，$g$ 在 $x$ 处的值等于 $f$ 在 $x - h$ 处的值。对于 $f(x) = 5(3)^{x}$ 与 $g(x) = f(x - 2)$，$g(4) = f(2) = 45$。写成 $g(x) = 5(3)^{x - 2}$ 也能看出这一点。\n\n> **注意。** 求 $g(n)$ 时，要把 $n - h$ 代入 $f$：平移改变的是自变量，不是函数值。给自变量加上 $h$，或者从函数值中减去 $h$，都会得到别的值。",
      ),
      (rng) => {
        const a = rng.int(1, 9);
        const b = rng.int(2, 4);
        const h = rng.nonZero(-3, 4);
        const e = rng.int(0, 3);
        const n = e + h;
        const value = a * b ** e;
        const arg = h > 0 ? `x - ${h}` : `x + ${-h}`;
        const atN = Q.of(a).mul(Q.of(b).pow(n));
        return numberProblem({
          prompt: t(
            `The function $f$ is defined by $f(x) = ${power(a, String(b), "x")}$, and $g(x) = f(${arg})$. What is the value of $g(${n})$?`,
            `函数 $f$ 定义为 $f(x) = ${power(a, String(b), "x")}$，且 $g(x) = f(${arg})$。求 $g(${n})$ 的值。`,
          ),
          answer: value,
          mistakes: apart(value, [
            [
              atN,
              `This is $f(${n})$. The function $g$ takes at $${n}$ the value of $f$ at $${n} ${h > 0 ? "-" : "+"} ${Math.abs(h)} = ${e}$.`,
              `这是 $f(${n})$。$g$ 在 $${n}$ 处的值等于 $f$ 在 $${n} ${h > 0 ? "-" : "+"} ${Math.abs(h)} = ${e}$ 处的值。`,
            ],
            [
              Q.of(a).mul(Q.of(b).pow(n + h)),
              `This moves the input the wrong way, to $f(${n + h})$. The input of $f$ is $${n} ${h > 0 ? "-" : "+"} ${Math.abs(h)}$.`,
              `这里自变量移动的方向反了，算成了 $f(${n + h})$。$f$ 的自变量是 $${n} ${h > 0 ? "-" : "+"} ${Math.abs(h)}$。`,
            ],
            [
              Q.of(a * b ** e - h),
              `This shifts the input correctly but also takes $${h}$ off the output. The shift belongs only in the input.`,
              `这里自变量平移对了，却又从函数值中减去了 $${h}$。平移只作用在自变量上。`,
            ],
            [
              atN.sub(Q.of(h)),
              `This takes $${h}$ off the output of $f(${n})$. The shift belongs in the input, not on the output.`,
              `这里从 $f(${n})$ 的值中减去了 $${h}$。平移作用在自变量上，而不是函数值上。`,
            ],
          ]),
          solution: t(
            `**Step 1: Find the input of $f$.**${steps(`g(${n}) = f(${n} ${h > 0 ? "-" : "+"} ${Math.abs(h)}) = f(${e})`)}**Step 2: Evaluate $f$.**${steps(`f(${e}) = ${a} \\times ${pw(b, e)} = ${value}`)}**Check.** Written out, $g(x) = ${a}(${b})^{${arg}}$, so $g(${n}) = ${e === 1 ? `${a}(${b})` : `${a}(${b})^{${e}}`} = ${value}$.`,
            `**第一步：求原函数的自变量。**${steps(`g(${n}) = f(${n} ${h > 0 ? "-" : "+"} ${Math.abs(h)}) = f(${e})`)}**第二步：求原函数的值。**${steps(`f(${e}) = ${a} \\times ${pw(b, e)} = ${value}`)}**检验。** 写出来，$g(x) = ${a}(${b})^{${arg}}$，所以 $g(${n}) = ${e === 1 ? `${a}(${b})` : `${a}(${b})^{${e}}`} = ${value}$。`,
          ),
        });
      },
    ),
  ],
  t(
    "Adding a number to an exponential function lifts its whole graph, and replacing $x$ by $x - h$ slides the graph sideways. If $f(x) = 2(3)^{x}$, then $g(x) = f(x) + 4$ has $g(1) = 6 + 4 = 10$, and $k(x) = f(x - 2)$ has $k(4) = f(2) = 18$.\n\nCheck: written out, $k(x) = 2(3)^{x - 2}$, and $k(4) = 2(3)^{2} = 18$.\n\nIn this lesson we evaluate and describe exponential functions after vertical and horizontal shifts.",
    "给指数函数加上一个数，整个图象就上移；把 $x$ 换成 $x - h$，图象就左右平移。若 $f(x) = 2(3)^{x}$，则 $g(x) = f(x) + 4$ 满足 $g(1) = 6 + 4 = 10$，$k(x) = f(x - 2)$ 满足 $k(4) = f(2) = 18$。\n\n检验：写出来，$k(x) = 2(3)^{x - 2}$，$k(4) = 2(3)^{2} = 18$。\n\n本课我们求出并描述指数函数经过竖直平移和水平平移后的结果。",
  ),
);

/** expTable writes a two-row table of values. */
function expTable(xs: readonly number[], ys: readonly Q[]): string {
  return `$$\\begin{array}{c|${"c".repeat(xs.length)}} x & ${xs.join(" & ")} \\\\ \\hline f(x) & ${ys.map((y) => y.toLatex()).join(" & ")} \\end{array}$$`;
}

/** identifyingExponentialFunctionsFromTabularData finds the initial value and growth factor of an exponential table. */
export const identifyingExponentialFunctionsFromTabularData = topic(
  "identifying-exponential-functions-from-tabular-data",
  t("Identifying Exponential Functions From Tabular Data", "由表格数据确定指数函数"),
  t(
    "Recognize a constant ratio between consecutive outputs and use it to write the exponential function given by a table.",
    "识别相邻函数值之间的恒定比值，并据此写出表格所给的指数函数。",
  ),
  ["linear-vs-exponential-models", "graphing-exponential-growth-functions"],
  ["F-LE.A.2", "F-LE.A.1.a"],
  [
    kp(
      "writing-the-function-from-a-table",
      t("Writing the function from a table", "由表格写出函数"),
      t(
        "In a table of $f(x) = a \\cdot b^{x}$ with inputs going up by $1$, each output is $b$ times the one before, and the output at $x = 0$ is $a$. If the table gives $f(0) = 3$, $f(1) = 12$ and $f(2) = 48$, the ratio is $4$ and the function is $f(x) = 3(4)^{x}$. A constant difference instead of a constant ratio would mean the function is linear.\n\n> **Watch out.** The initial value $a$ is the output at $x = 0$, not at $x = 1$, and it goes in front of the power, with $b$ as the base. Compare consecutive outputs by dividing, not subtracting: the differences of an exponential table are not constant.",
        "在自变量每次增加 $1$ 的 $f(x) = a \\cdot b^{x}$ 的表格中，每个函数值都是前一个的 $b$ 倍，$x = 0$ 处的函数值为 $a$。若表格给出 $f(0) = 3$、$f(1) = 12$、$f(2) = 48$，比值为 $4$，函数为 $f(x) = 3(4)^{x}$。如果相邻函数值的差恒定而不是比值恒定，函数就是一次函数。\n\n> **注意。** 初始值 $a$ 是 $x = 0$ 处的函数值，不是 $x = 1$ 处的；它写在幂的前面，而 $b$ 是底数。比较相邻函数值要用除法，不用减法：指数函数表格中相邻函数值的差并不恒定。",
      ),
      (rng) => {
        const decay = rng.bool(0.3);
        const [b, bs, a] = decay
          ? (() => {
              const d = rng.pick([2, 3, 4]);
              return [Q.of(1, d), `\\frac{1}{${d}}`, rng.int(1, 4) * d ** 3] as const;
            })()
          : (() => {
              const g = rng.int(2, 6);
              return [Q.of(g), String(g), rng.int(2, 9)] as const;
            })();
        const xs = [0, 1, 2, 3];
        const ys = xs.map((x) => Q.of(a).mul(b.pow(x)));
        const y1 = ys[1]!.toLatex();
        const off = decay ? `\\frac{1}{${b.d + 1n}}` : String(Number(b.n) + 1);
        const correct = mathText(`f(x) = ${power(a, bs, "x")}`);
        const wrong = [
          mathText(`f(x) = ${y1}(${bs})^{x}`),
          mathText(`f(x) = ${power(a, off, "x")}`),
          mathText(`f(x) = ${a} + ${ys[1]!.sub(Q.of(a)).toLatex()}x`.replace("+ -", "- ")),
          mathText(`f(x) = ${bs}(${a})^{x}`),
        ];
        return reasoned(
          pickChoice(
            rng,
            t(
              `The table shows values of an exponential function $f$. ${expTable(xs, ys)}Which equation defines $f$?`,
              `下表给出指数函数 $f$ 的一些值。${expTable(xs, ys)}哪个方程定义了 $f$？`,
            ),
            correct,
            wrong,
            t(
              `**Step 1: Read the initial value.** The output at $x = 0$ is $${a}$, so $a = ${a}$.\n\n**Step 2: Find the ratio.** Each output is the one before times${steps(`\\frac{${y1}}{${a}} = ${bs}`)}so $b = ${bs}$ and $f(x) = ${power(a, bs, "x")}$.\n\n**Check.** $f(3) = ${power(a, bs, "3")} = ${ys[3]!.toLatex()}$, the last entry of the table.`,
              `**第一步：读出初始值。** $x = 0$ 处的函数值为 $${a}$，所以 $a = ${a}$。\n\n**第二步：求比值。** 每个函数值都是前一个乘以${steps(`\\frac{${y1}}{${a}} = ${bs}`)}所以 $b = ${bs}$，$f(x) = ${power(a, bs, "x")}$。\n\n**检验。** $f(3) = ${power(a, bs, "3")} = ${ys[3]!.toLatex()}$，正是表中最后一个值。`,
            ),
          ),
          [
            [
              wrong[0]!.en,
              `This uses $f(1) = ${y1}$ as the initial value. The initial value is the output at $x = 0$, which is $${a}$.`,
              `这里把 $f(1) = ${y1}$ 当成了初始值。初始值是 $x = 0$ 处的函数值，即 $${a}$。`,
            ],
            [
              wrong[1]!.en,
              `This has the wrong base. Each output is $${bs}$ times the one before, not $${off}$ times.`,
              `底数错了。每个函数值是前一个的 $${bs}$ 倍，不是 $${off}$ 倍。`,
            ],
            [
              wrong[2]!.en,
              "This is linear: it adds the same amount each step. It fits the first two entries, but the later outputs are found by multiplying.",
              "这是一次函数：每一步加上同样的量。它符合前两个值，但后面的函数值是乘出来的。",
            ],
            [
              wrong[3]!.en,
              `This swaps the initial value and the ratio. The initial value $${a}$ goes in front, and the ratio $${bs}$ is the base.`,
              `这里把初始值和比值弄反了。初始值 $${a}$ 写在前面，比值 $${bs}$ 是底数。`,
            ],
          ],
        );
      },
    ),
    kp(
      "the-initial-value-from-a-table",
      t("The initial value from a table without x = 0", "由不含 x = 0 的表格求初始值"),
      t(
        "If the table does not include $x = 0$, find the ratio $b$ from two consecutive outputs, then divide backward to reach $x = 0$. A table with $f(1) = 10$, $f(2) = 20$ and $f(3) = 40$ has ratio $2$, so $f(0) = \\frac{10}{2} = 5$ and $f(x) = 5(2)^{x}$. Dividing by the ratio moves one step to the left.\n\n> **Watch out.** To step back from $x = n$ to $x = 0$, divide by $b$ exactly $n$ times. Subtracting $b$, or dividing only once when $n$ is more than $1$, gives the wrong starting value.",
        "如果表格不含 $x = 0$，先由两个相邻函数值求出比值 $b$，再向前倒除到 $x = 0$。若表格给出 $f(1) = 10$、$f(2) = 20$、$f(3) = 40$，比值为 $2$，所以 $f(0) = \\frac{10}{2} = 5$，$f(x) = 5(2)^{x}$。除以比值相当于向左移动一步。\n\n> **注意。** 从 $x = n$ 退回到 $x = 0$，要恰好除以 $b$ 共 $n$ 次。减去 $b$，或者在 $n$ 大于 $1$ 时只除一次，得到的初始值都不对。",
      ),
      (rng) => {
        const g = rng.int(2, 5);
        const a = rng.int(1, 12);
        const start = rng.int(1, 3);
        const xs = [start, start + 1, start + 2];
        const ys = xs.map((x) => Q.of(a * g ** x));
        const y0 = ys[0]!.toLatex();
        const back = start === 1 ? `\\frac{${y0}}{${g}}` : `\\frac{${y0}}{${g}^{${start}}}`;
        return numberProblem({
          prompt: t(
            `The table shows values of the exponential function $f(x) = a \\cdot b^{x}$, where $a$ and $b$ are constants. ${expTable(xs, ys)}What is the value of $a$?`,
            `下表给出指数函数 $f(x) = a \\cdot b^{x}$（$a$、$b$ 为常数）的一些值。${expTable(xs, ys)}求 $a$ 的值。`,
          ),
          answer: a,
          mistakes: apart(a, [
            [
              ys[0]!,
              `This is $f(${start})$, the first output in the table. The value of $a$ is the output at $x = 0$.`,
              `这是表中第一个函数值 $f(${start})$。$a$ 是 $x = 0$ 处的函数值。`,
            ],
            [
              g,
              `This is $b$, the ratio between consecutive outputs, not the initial value $a$.`,
              `这是相邻函数值的比值 $b$，不是初始值 $a$。`,
            ],
            [
              ys[0]!.div(Q.of(g)).mul(Q.of(start === 1 ? g : 1)),
              `This divides by $${g}$ only once, which reaches $x = ${start - 1}$. Going back to $x = 0$ takes $${start}$ divisions.`,
              `这里只除了一次 $${g}$，只退到 $x = ${start - 1}$。退回到 $x = 0$ 需要除 $${start}$ 次。`,
            ],
            [
              ys[0]!.sub(Q.of(g)),
              `This subtracts the ratio. Stepping back one input divides by $${g}$; it does not subtract it.`,
              `这里减去了比值。自变量每退一步要除以 $${g}$，而不是减去它。`,
            ],
          ]),
          solution: t(
            `**Step 1: Find the ratio.** Each output is $${g}$ times the one before, for example $\\frac{${ys[1]!.toLatex()}}{${y0}} = ${g}$, so $b = ${g}$.\n\n**Step 2: Divide back to $x = 0$.** The first entry is at $x = ${start}$, so divide by $${g}$ ${start === 1 ? "once" : `$${start}$ times`}:${steps(`a = f(0) = ${back} = ${a}`)}**Check.** $f(${start}) = ${a} \\times ${pw(g, start)} = ${y0}$, which matches the table.`,
            `**第一步：求比值。** 每个函数值都是前一个的 $${g}$ 倍，例如 $\\frac{${ys[1]!.toLatex()}}{${y0}} = ${g}$，所以 $b = ${g}$。\n\n**第二步：倒除到零处。** 第一个值在 $x = ${start}$ 处，所以除以 $${g}$ ${start === 1 ? "一次" : `$${start}$ 次`}：${steps(`a = f(0) = ${back} = ${a}`)}**检验。** $f(${start}) = ${a} \\times ${pw(g, start)} = ${y0}$，与表格相符。`,
          ),
        });
      },
    ),
  ],
  t(
    "In a table of an exponential function, each output is the one before multiplied by the same number. The outputs $5, 15, 45, 135$ at $x = 0, 1, 2, 3$ have ratio $3$, and the output at $x = 0$ is $5$, so $f(x) = 5(3)^{x}$.\n\nCheck: $5(3)^{3} = 5 \\times 27 = 135$, the last entry.\n\nIn this lesson we read the initial value and the growth factor from a table and write the exponential function.",
    "在指数函数的表格中，每个函数值都是前一个乘以同一个数。$x = 0, 1, 2, 3$ 处的函数值 $5, 15, 45, 135$ 的比值为 $3$，$x = 0$ 处的函数值为 $5$，所以 $f(x) = 5(3)^{x}$。\n\n检验：$5(3)^{3} = 5 \\times 27 = 135$，正是最后一个值。\n\n本课我们从表格中读出初始值和增长倍数，写出指数函数。",
  ),
);

/** calculatingUnknownTimesInExponentialModels finds when a doubling or halving model reaches a value. */
export const calculatingUnknownTimesInExponentialModels = topic(
  "calculating-unknown-times-in-exponential-models",
  t("Calculating Unknown Times in Exponential Models", "求指数模型中的未知时间"),
  t(
    "Find when an exponential model reaches a value by counting doubling, tripling or halving periods.",
    "通过数翻倍、增至三倍或减半的周期数，求出指数模型达到某个值的时间。",
  ),
  ["solving-exponential-growth-problems"],
  ["F-LE.A.2", "A-SSE.B.3.c"],
  [
    kp(
      "counting-periods",
      t("Counting doubling and halving periods", "数翻倍与减半的周期"),
      t(
        "If a quantity doubles every $d$ hours, then after $n$ doubling periods it is $2^{n}$ times as large, which takes $nd$ hours. A culture of $300$ bacteria that doubles every $4$ hours reaches $300 \\times 2^{3} = 2400$ after $3$ periods, that is after $12$ hours. Divide the target by the starting amount, write the result as a power of the factor, and multiply the exponent by the length of a period.\n\n> **Watch out.** The question asks for a time, so multiply the number of periods by the length of a period. Dividing the change in amount by $d$ treats the growth as linear, which it is not.",
        "如果一个量每 $d$ 小时翻一倍，那么经过 $n$ 个翻倍周期后它变为原来的 $2^{n}$ 倍，用时 $nd$ 小时。$300$ 个细菌每 $4$ 小时翻一倍，经过 $3$ 个周期达到 $300 \\times 2^{3} = 2400$，即 $12$ 小时。把目标值除以初始值，把结果写成倍数的幂，再用指数乘以一个周期的长度。\n\n> **注意。** 题目问的是时间，所以要用周期数乘以一个周期的长度。把数量的变化除以 $d$，是把增长当成了线性的，而它并不是。",
      ),
      (rng) => {
        const kind = rng.pick([
          { f: 2, en: "doubles", zh: "翻一倍" },
          { f: 3, en: "triples", zh: "增至三倍" },
          { f: 0.5, en: "is halved", zh: "减半" },
        ]);
        const d = rng.int(2, 12);
        const n = rng.int(2, kind.f === 3 ? 4 : 6);
        const start = kind.f === 0.5 ? rng.int(1, 9) * 2 ** n * 5 : rng.int(1, 30) * 10;
        const end = kind.f === 0.5 ? start / 2 ** n : start * kind.f ** n;
        const thing = rng.pick([
          { en: "A culture of bacteria", zh: "一种细菌培养物", unitEn: "bacteria", unitZh: "个细菌" },
          { en: "The mass of a substance", zh: "一种物质的质量", unitEn: "grams", unitZh: "克" },
        ]);
        const answer = n * d;
        const factor = kind.f === 0.5 ? `\\left(\\frac{1}{2}\\right)^{${n}}` : `${kind.f}^{${n}}`;
        return numberProblem({
          prompt: t(
            `${thing.en} starts at $${start}$ ${thing.unitEn} and ${kind.en} every $${d}$ hours. After how many hours will it be $${end}$ ${thing.unitEn}?`,
            `${thing.zh}最初为 $${start}$ ${thing.unitZh}，每 $${d}$ 小时${kind.zh}。经过多少小时后它会变为 $${end}$ ${thing.unitZh}？`,
          ),
          answer,
          mistakes: apart(answer, [
            [
              n,
              `This is the number of periods. Each period lasts $${d}$ hours, so the time is $${n} \\times ${d}$ hours.`,
              `这是周期数。每个周期 $${d}$ 小时，所以时间是 $${n} \\times ${d}$ 小时。`,
            ],
            [
              answer + d,
              `This counts one period too many. After $${n}$ periods the amount is already $${end}$.`,
              `这里多算了一个周期。经过 $${n}$ 个周期，数量就已经是 $${end}$ 了。`,
            ],
            [
              Q.of(Math.abs(end - start), d),
              `This divides the change in amount by $${d}$, as if the amount changed by the same number each hour. It changes by the same factor each period instead.`,
              `这里把数量的变化除以 $${d}$，好像数量每小时变化同样多。实际上它是每个周期变为同样的倍数。`,
            ],
            [
              d * (n - 1),
              `This counts one period too few. After $${n - 1}$ periods the amount has not yet reached $${end}$.`,
              `这里少算了一个周期。经过 $${n - 1}$ 个周期，数量还没有达到 $${end}$。`,
            ],
          ]),
          solution: t(
            `**Step 1: Find the overall factor.** Divide the target by the starting amount:${steps(`\\frac{${end}}{${start}} = ${factor}`)}So the amount goes through $${n}$ periods.\n\n**Step 2: Convert periods to hours.** Each period is $${d}$ hours:${steps(`${n} \\times ${d} = ${answer}`)}It takes $${answer}$ hours.\n\n**Check.** $${start} \\times ${factor} = ${end}$ ${thing.unitEn}, the target amount.`,
            `**第一步：求总倍数。** 用目标值除以初始值：${steps(`\\frac{${end}}{${start}} = ${factor}`)}所以数量经历了 $${n}$ 个周期。\n\n**第二步：把周期换成小时。** 每个周期 $${d}$ 小时：${steps(`${n} \\times ${d} = ${answer}`)}需要 $${answer}$ 小时。\n\n**检验。** $${start} \\times ${factor} = ${end}$ ${thing.unitZh}，正是目标值。`,
          ),
        });
      },
    ),
    kp(
      "solving-for-time-in-the-exponent",
      t("Solving for time in the exponent", "求指数中的时间"),
      t(
        "A model such as $V(t) = 800(1.5)^{\\frac{t}{3}}$ grows by the factor $1.5$ every $3$ units of time. To find when $V(t) = 800(1.5)^{4}$, match the exponents: $\\frac{t}{3} = 4$, so $t = 12$. When both sides have the same base, equal values mean equal exponents.\n\n> **Watch out.** The exponent is $\\frac{t}{k}$, not $t$. Matching it to $m$ gives $\\frac{t}{k} = m$, so multiply: $t = mk$, which is neither $m$ nor $\\frac{m}{k}$.",
        "像 $V(t) = 800(1.5)^{\\frac{t}{3}}$ 这样的模型每过 $3$ 个时间单位增长为原来的 $1.5$ 倍。要求出 $V(t) = 800(1.5)^{4}$ 的时刻，就令指数相等：$\\frac{t}{3} = 4$，所以 $t = 12$。两边底数相同时，值相等意味着指数相等。\n\n> **注意。** 指数是 $\\frac{t}{k}$，不是 $t$。令它等于 $m$ 得 $\\frac{t}{k} = m$，所以要相乘：$t = mk$，既不是 $m$，也不是 $\\frac{m}{k}$。",
      ),
      (rng) => {
        const a = rng.int(2, 90) * 10;
        const base = rng.pick(["1.5", "1.2", "0.8", "2", "3", "0.5", "1.05"]);
        const k = rng.int(2, 12);
        const m = rng.int(2, 9);
        const answer = m * k;
        return numberProblem({
          prompt: t(
            `The function $V(t) = ${a}(${base})^{\\frac{t}{${k}}}$ models a value $t$ years after it was first recorded. For what value of $t$ is $V(t) = ${a}(${base})^{${m}}$?`,
            `函数 $V(t) = ${a}(${base})^{\\frac{t}{${k}}}$ 表示首次记录 $t$ 年后的某个值。$t$ 取何值时 $V(t) = ${a}(${base})^{${m}}$？`,
          ),
          answer,
          mistakes: apart(answer, [
            [
              m,
              `This is the value of $\\frac{t}{${k}}$, the number of $${k}$-year periods. The time $t$ is $${k}$ times that.`,
              `这是 $\\frac{t}{${k}}$ 的值，即 $${k}$ 年周期的个数。时间 $t$ 是它的 $${k}$ 倍。`,
            ],
            [
              Q.of(m, k),
              `This divides $${m}$ by $${k}$. From $\\frac{t}{${k}} = ${m}$, multiply both sides by $${k}$.`,
              `这里用 $${m}$ 除以了 $${k}$。由 $\\frac{t}{${k}} = ${m}$，应当两边同乘 $${k}$。`,
            ],
            [
              k,
              `This is the length of one period, $${k}$ years. The value reaches the target after $${m}$ periods.`,
              `这是一个周期的长度 $${k}$ 年。要经过 $${m}$ 个周期才达到目标值。`,
            ],
            [
              m + k,
              `This adds $${k}$ to $${m}$. Undoing a division by $${k}$ means multiplying by $${k}$.`,
              `这里把 $${k}$ 加到了 $${m}$ 上。撤销除以 $${k}$ 要乘以 $${k}$。`,
            ],
          ]),
          solution: t(
            `**Step 1: Match the exponents.** Both sides are $${a}$ times a power of $${base}$, so the exponents are equal:${steps(`\\frac{t}{${k}} = ${m}`)}**Step 2: Solve for $t$.** Multiply both sides by $${k}$:${steps(`t = ${m} \\times ${k} = ${answer}`)}**Check.** With $t = ${answer}$, the exponent is $\\frac{${answer}}{${k}} = ${m}$, so $V(${answer}) = ${a}(${base})^{${m}}$.`,
            `**第一步：令指数相等。** 两边都是 $${a}$ 乘以 $${base}$ 的幂，所以指数相等：${steps(`\\frac{t}{${k}} = ${m}`)}**第二步：求出时间。** 两边同乘 $${k}$：${steps(`t = ${m} \\times ${k} = ${answer}`)}**检验。** 当 $t = ${answer}$ 时，指数为 $\\frac{${answer}}{${k}} = ${m}$，所以 $V(${answer}) = ${a}(${base})^{${m}}$。`,
          ),
        });
      },
    ),
  ],
  t(
    "A sample of $200$ bacteria that doubles every $3$ hours becomes $400$, then $800$, then $1600$: after $3$ doublings, which take $9$ hours, it has $1600$ bacteria. The number of periods is the exponent, and the time is that number times the length of a period.\n\nCheck: $200 \\times 2^{3} = 1600$ and $3 \\times 3 = 9$.\n\nIn this lesson we find when an exponential model reaches a value by counting periods or matching exponents.",
    "$200$ 个细菌每 $3$ 小时翻一倍，依次变为 $400$、$800$、$1600$：经过 $3$ 次翻倍，用时 $9$ 小时，就有 $1600$ 个细菌。周期数就是指数，时间等于周期数乘以一个周期的长度。\n\n检验：$200 \\times 2^{3} = 1600$，$3 \\times 3 = 9$。\n\n本课我们通过数周期或令指数相等，求出指数模型达到某个值的时间。",
  ),
);

/** TimeUnits pairs a larger unit of time with a smaller one and the number of small units in a large one. */
const timeUnits = [
  { big: "years", bigZh: "年", small: "months", smallZh: "月", n: 12, s: "m" },
  { big: "days", bigZh: "天", small: "hours", smallZh: "小时", n: 24, s: "h" },
  { big: "hours", bigZh: "小时", small: "minutes", smallZh: "分钟", n: 60, s: "m" },
  { big: "weeks", bigZh: "周", small: "days", smallZh: "天", n: 7, s: "d" },
] as const;

/** convertingUnitsOfTimeInExponentialModels rewrites exponential models for a different unit of time. */
export const convertingUnitsOfTimeInExponentialModels = topic(
  "converting-units-of-time-in-exponential-models",
  t("Converting Units of Time in Exponential Models", "指数模型中的时间单位换算"),
  t(
    "Rewrite an exponential model when time is measured in a different unit, and count growth periods across units.",
    "当时间用不同的单位度量时改写指数模型，并跨单位计算增长周期数。",
  ),
  ["modeling-exponential-growth-with-functions"],
  ["F-LE.A.2", "A-SSE.B.3.c", "N-Q.A.1"],
  [
    kp(
      "changing-the-time-variable",
      t("Changing the time variable", "改变时间变量"),
      t(
        "If $P = 500(1.04)^{t}$ with $t$ in years, and $m$ is the time in months, then $t = \\frac{m}{12}$. Substituting gives $P = 500(1.04)^{\\frac{m}{12}}$. Divide the new time variable by the number of small units in one large unit, and keep the base unchanged.\n\n> **Watch out.** A smaller unit gives a larger number for the same time, so the new variable is divided, $\\frac{m}{12}$, not multiplied, $12m$. Leave the base and the starting amount alone: only the exponent changes.",
        "若 $P = 500(1.04)^{t}$，其中 $t$ 以年为单位，而 $m$ 表示以月为单位的时间，则 $t = \\frac{m}{12}$。代入得 $P = 500(1.04)^{\\frac{m}{12}}$。用新的时间变量除以一个大单位所含的小单位个数，底数保持不变。\n\n> **注意。** 同样长的时间，用较小的单位度量得到的数更大，所以新变量要除，写成 $\\frac{m}{12}$，而不是乘，写成 $12m$。底数和初始量都不变：只有指数改变。",
      ),
      (rng) => {
        const u = rng.pick(timeUnits);
        const a = rng.int(2, 99) * 10;
        const base = rng.pick(["1.02", "1.04", "1.1", "1.25", "0.9", "0.85", "1.5", "2"]);
        const s = u.s;
        const correct = mathText(`P = ${a}(${base})^{\\frac{${s}}{${u.n}}}`);
        const wrong = [
          mathText(`P = ${a}(${base})^{${u.n}${s}}`),
          mathText(`P = ${a}\\left(\\frac{${base}}{${u.n}}\\right)^{${s}}`),
          mathText(`P = ${a}(${base})^{${s}}`),
          mathText(`P = \\frac{${a}}{${u.n}}(${base})^{${s}}`),
        ];
        const one = u.big.slice(0, -1);
        return reasoned(
          pickChoice(
            rng,
            t(
              `The equation $P = ${a}(${base})^{t}$ models a quantity $P$ after $t$ ${u.big}. Which equation models $P$ after $${s}$ ${u.small}?`,
              `方程 $P = ${a}(${base})^{t}$ 表示经过 $t$ ${u.bigZh}后的量 $P$。哪个方程表示经过 $${s}$ ${u.smallZh}后的 $P$？`,
            ),
            correct,
            wrong,
            t(
              `**Step 1: Relate the units.** There are $${u.n}$ ${u.small} in one ${one}, so $${s}$ ${u.small} are $\\frac{${s}}{${u.n}}$ ${u.big}:${steps(`t = \\frac{${s}}{${u.n}}`)}**Step 2: Substitute.** Replace $t$ and keep the starting amount and the base:${steps(`P = ${a}(${base})^{\\frac{${s}}{${u.n}}}`)}**Check.** After $${s} = ${u.n}$ ${u.small}, that is one ${one}, the exponent is $\\frac{${u.n}}{${u.n}} = 1$, so $P = ${a}(${base})$, the same as the original model at $t = 1$.`,
              `**第一步：换算单位。** 一${u.bigZh}有 $${u.n}$ ${u.smallZh}，所以 $${s}$ ${u.smallZh}等于 $\\frac{${s}}{${u.n}}$ ${u.bigZh}：${steps(`t = \\frac{${s}}{${u.n}}`)}**第二步：代入。** 替换 $t$，初始量和底数保持不变：${steps(`P = ${a}(${base})^{\\frac{${s}}{${u.n}}}`)}**检验。** 经过 $${s} = ${u.n}$ ${u.smallZh}，即一${u.bigZh}，指数为 $\\frac{${u.n}}{${u.n}} = 1$，所以 $P = ${a}(${base})$，与原模型在 $t = 1$ 时相同。`,
            ),
          ),
          [
            [
              wrong[0]!.en,
              `This multiplies by $${u.n}$ instead of dividing. After one ${one} it would give $${u.n}$ growth periods instead of $1$.`,
              `这里乘以了 $${u.n}$，而不是除以它。按它计算，一${u.bigZh}后会经历 $${u.n}$ 个增长周期，而不是 $1$ 个。`,
            ],
            [
              wrong[1]!.en,
              `This divides the base by $${u.n}$. The growth factor per ${one} stays $${base}$; only the exponent changes.`,
              `这里把底数除以了 $${u.n}$。每${u.bigZh}的增长倍数仍是 $${base}$，只有指数改变。`,
            ],
            [
              wrong[2]!.en,
              `This does not convert the units: it applies the factor $${base}$ every ${u.small.slice(0, -1)} instead of every ${one}.`,
              `这里没有换算单位：它让每${u.smallZh}都乘以 $${base}$，而不是每${u.bigZh}。`,
            ],
            [
              wrong[3]!.en,
              `This divides the starting amount by $${u.n}$. The amount at time $0$ is still $${a}$; only the exponent changes.`,
              `这里把初始量除以了 $${u.n}$。时刻 $0$ 的量仍是 $${a}$，只有指数改变。`,
            ],
          ],
        );
      },
    ),
    kp(
      "growth-factors-across-units",
      t("Growth factors across units", "跨单位的增长倍数"),
      t(
        "To find the total growth over a long time when the growth period is given in a smaller unit, convert the time to the smaller unit and count the periods. A quantity that doubles every $6$ hours goes through $\\frac{48}{6} = 8$ doublings in $2$ days, since $2$ days are $48$ hours, so it grows by a factor of $2^{8} = 256$.\n\n> **Watch out.** Each period multiplies the quantity by the factor, so $n$ periods give the factor to the power $n$, not the factor times $n$. Count the periods in the small unit, not the number of large units.",
        "当增长周期用较小的单位给出时，要求较长时间内的总增长倍数，就把时间换算成较小的单位，再数周期数。一个每 $6$ 小时翻一倍的量，在 $2$ 天即 $48$ 小时内经历 $\\frac{48}{6} = 8$ 次翻倍，所以增长为原来的 $2^{8} = 256$ 倍。\n\n> **注意。** 每个周期都让数量乘以那个倍数，所以 $n$ 个周期得到的是倍数的 $n$ 次幂，而不是倍数乘以 $n$。周期数要按较小的单位来数，而不是数大单位的个数。",
      ),
      (rng) => {
        const u = rng.pick(timeUnits);
        const factor = rng.pick([2, 3]);
        const periods = rng.int(2, factor === 2 ? 8 : 5);
        const bigs = rng.int(1, 3);
        const total = bigs * u.n;
        if (total % periods !== 0) return convertingUnitsOfTimeInExponentialModels.knowledgePoints[1]!.generate(rng);
        const len = total / periods;
        const answer = factor ** periods;
        const span = bigs === 1 ? u.big.slice(0, -1) : u.big;
        return numberProblem({
          prompt: t(
            `A quantity ${factor === 2 ? "doubles" : "triples"} every $${len}$ ${u.small}. By what factor does it grow in $${bigs}$ ${span}?`,
            `一个量每 $${len}$ ${u.smallZh}${factor === 2 ? "翻一倍" : "增至三倍"}。经过 $${bigs}$ ${u.bigZh}，它增长为原来的多少倍？`,
          ),
          answer,
          form: "integer",
          mistakes: apart(answer, [
            [
              factor * periods,
              `This multiplies $${factor}$ by the number of periods. Each period multiplies the quantity by $${factor}$, so the factors multiply: $${factor}^{${periods}}$.`,
              `这里用 $${factor}$ 乘以周期数。每个周期都让数量乘以 $${factor}$，这些倍数要连乘：$${factor}^{${periods}}$。`,
            ],
            [
              factor ** bigs,
              `This counts $${bigs}$ periods, one for each of the ${u.big}. A period lasts only $${len}$ ${u.small}.`,
              `这里按 $${bigs}$ 个周期计算，每${u.bigZh}算一个。实际上一个周期只有 $${len}$ ${u.smallZh}。`,
            ],
            [
              periods,
              `This is the number of periods. The growth factor is $${factor}$ raised to that number.`,
              `这是周期数。增长倍数是 $${factor}$ 的这么多次幂。`,
            ],
            [
              factor ** (periods + 1),
              `This counts one period too many. $${total}$ ${u.small} hold exactly $${periods}$ periods of $${len}$.`,
              `这里多算了一个周期。$${total}$ ${u.smallZh}恰好包含 $${periods}$ 个 $${len}$ ${u.smallZh}的周期。`,
            ],
          ]),
          solution: t(
            `**Step 1: Convert to the small unit.** There are $${u.n}$ ${u.small} in one ${u.big.slice(0, -1)}:${steps(`${bigs} \\times ${u.n} = ${total}`)}**Step 2: Count the periods.**${steps(`\\frac{${total}}{${len}} = ${periods}`)}**Step 3: Raise the factor to that power.**${steps(`${factor}^{${periods}} = ${answer}`)}**Check.** $${periods}$ periods of $${len}$ ${u.small} last $${periods} \\times ${len} = ${total}$ ${u.small}, which is $${bigs}$ ${span}.`,
            `**第一步：换算成较小的单位。** 一${u.bigZh}有 $${u.n}$ ${u.smallZh}：${steps(`${bigs} \\times ${u.n} = ${total}`)}**第二步：数周期。**${steps(`\\frac{${total}}{${len}} = ${periods}`)}**第三步：求倍数的幂。**${steps(`${factor}^{${periods}} = ${answer}`)}**检验。** $${periods}$ 个 $${len}$ ${u.smallZh}的周期共 $${periods} \\times ${len} = ${total}$ ${u.smallZh}，即 $${bigs}$ ${u.bigZh}。`,
          ),
        });
      },
    ),
  ],
  t(
    "A savings balance that grows by $6\\%$ a year follows $B = 1000(1.06)^{t}$ with $t$ in years. Measured in months $m$, one year is $12$ months, so $t = \\frac{m}{12}$ and $B = 1000(1.06)^{\\frac{m}{12}}$.\n\nCheck: after $m = 24$ months the exponent is $\\frac{24}{12} = 2$, the same as after $t = 2$ years.\n\nIn this lesson we rewrite exponential models for another unit of time and count growth periods across units.",
    "每年增长 $6\\%$ 的存款余额满足 $B = 1000(1.06)^{t}$，其中 $t$ 以年为单位。若用月数 $m$ 度量，一年是 $12$ 个月，所以 $t = \\frac{m}{12}$，$B = 1000(1.06)^{\\frac{m}{12}}$。\n\n检验：$m = 24$ 个月时指数为 $\\frac{24}{12} = 2$，与 $t = 2$ 年时相同。\n\n本课我们把指数模型改写为用另一种时间单位表示，并跨单位计算增长周期数。",
  ),
);

// ---------------------------------------------------------------------------
// Interpreting graphs

/** LinearContext is a linear model whose intercept and slope have meanings. */
interface LinearContext {
  readonly en: (b: number, m: number) => string;
  readonly zh: (b: number, m: number) => string;
  readonly intercept: Text;
  readonly slope: Text;
  readonly others: readonly Text[];
  /** othersWhy say why each of the others is not the intercept or the slope. */
  readonly othersWhy: readonly Text[];
}

const linearContexts: readonly LinearContext[] = [
  {
    en: (b, m) => `The total cost $C$, in dollars, of a gym membership for $n$ months is modeled by $C = ${m}n + ${b}$.`,
    zh: (b, m) => `健身房会员 $n$ 个月的总费用 $C$（美元）可用 $C = ${m}n + ${b}$ 表示。`,
    intercept: t("The one-time fee charged when joining", "入会时收取的一次性费用"),
    slope: t("The cost of each additional month", "每增加一个月的费用"),
    others: [t("The number of months of membership", "会员的月数"), t("The total cost after one month", "一个月后的总费用")],
    othersWhy: [
      t(
        "This is the input $n$, which varies along the graph; it is not a fixed feature of the graph.",
        "这是输入 $n$，它沿着图象变化，不是图象的某个固定特征。",
      ),
      t(
        "This is the output at $n = 1$, which is the intercept plus the slope, not either one alone.",
        "这是 $n = 1$ 时的输出，等于截距加斜率，而不是其中某一个。",
      ),
    ],
  },
  {
    en: (b, m) =>
      `The amount of fuel $F$, in liters, left in a generator $h$ hours after it is switched on is modeled by $F = ${b} - ${m}h$.`,
    zh: (b, m) => `发电机开机 $h$ 小时后剩余的燃料 $F$（升）可用 $F = ${b} - ${m}h$ 表示。`,
    intercept: t("The amount of fuel in the generator when it is switched on", "发电机开机时的燃料量"),
    slope: t("The amount of fuel used each hour", "每小时消耗的燃料量"),
    others: [
      t("The number of hours until the fuel runs out", "燃料耗尽所需的小时数"),
      t("The amount of fuel left after one hour", "一小时后剩余的燃料量"),
    ],
    othersWhy: [
      t(
        "This is where the graph meets the $h$-axis, where $F = 0$: the horizontal intercept, not the vertical one or the slope.",
        "这是图象与 $h$ 轴的交点，即 $F = 0$ 处：横轴截距，既不是纵轴截距，也不是斜率。",
      ),
      t(
        "This is the output at $h = 1$, which is the intercept minus the fuel used in one hour, not either one alone.",
        "这是 $h = 1$ 时的输出，等于截距减去一小时的用量，而不是其中某一个。",
      ),
    ],
  },
  {
    en: (b, m) => `The height $H$, in centimeters, of a tree $y$ years after it was planted is modeled by $H = ${m}y + ${b}$.`,
    zh: (b, m) => `一棵树种下 $y$ 年后的高度 $H$（厘米）可用 $H = ${m}y + ${b}$ 表示。`,
    intercept: t("The height of the tree when it was planted", "树种下时的高度"),
    slope: t("The growth of the tree each year", "树每年长高的量"),
    others: [t("The age of the tree", "树的年龄"), t("The height of the tree after one year", "树一年后的高度")],
    othersWhy: [
      t(
        "This is about the input $y$, which varies along the graph; it is not a fixed feature of the graph.",
        "这与输入 $y$ 有关，它沿着图象变化，不是图象的某个固定特征。",
      ),
      t(
        "This is the output at $y = 1$, which is the intercept plus the slope, not either one alone.",
        "这是 $y = 1$ 时的输出，等于截距加斜率，而不是其中某一个。",
      ),
    ],
  },
];

/** axes draws the two axes of a model graph, named x and y, out to (w, h). */
const axes = (w: number, h: number, x: string, y: string): Mark[] => [
  { kind: "segment", a: [0, 0], b: [w, 0] },
  { kind: "segment", a: [0, 0], b: [0, h] },
  { kind: "label", at: [w, 0], text: x, dir: "e" },
  { kind: "label", at: [0, h], text: y, dir: "n" },
];

/** costModelFigure graphs C = 25n + 40 (drawn 25 to a unit up), marking the intercept 40 and a slope step of 1 across and 25 up. */
const costModelFigure: Figure = {
  svg: sketch([
    ...axes(5, 6, "n", "C"),
    { kind: "segment", a: [0, 1.6], b: [4.2, 5.8] },
    { kind: "segment", a: [2, 3.6], b: [3, 3.6], dashed: true },
    { kind: "segment", a: [3, 3.6], b: [3, 4.6], dashed: true },
    { kind: "dot", at: [0, 1.6] },
    { kind: "label", at: [0, 1.6], text: "40", dir: "w" },
    { kind: "label", at: [2.5, 3.6], text: "1", dir: "s" },
    { kind: "label", at: [3, 4.1], text: "25", dir: "e" },
  ]),
  alt: t(
    "The graph of C = 25n + 40 is a line that starts at 40 on the C-axis and rises 25 for each step of 1 in n.",
    "C = 25n + 40 的图象是一条直线，从 C 轴上的 40 开始，n 每增加 1，C 上升 25。",
  ),
};

/** heightModelFigure graphs h(t) = −16t² + 64t + 80 (drawn 32 to a unit up), marking the h-intercept, the vertex and the t-intercept. */
const heightModelFigure: Figure = {
  svg: sketch([
    ...axes(6, 5.5, "t", "h"),
    ...Array.from({ length: 40 }, (_, i): Mark => {
      const at = (t: number): Point => [t, (-16 * t * t + 64 * t + 80) / 32];
      return { kind: "segment", a: at((5 * i) / 40), b: at((5 * (i + 1)) / 40) };
    }),
    { kind: "dot", at: [0, 2.5] },
    { kind: "dot", at: [2, 4.5] },
    { kind: "dot", at: [5, 0] },
    { kind: "label", at: [0, 2.5], text: "(0, 80)", dir: "w" },
    { kind: "label", at: [2, 4.5], text: "(2, 144)", dir: "n" },
    { kind: "label", at: [5, 0], text: "(5, 0)", dir: "s" },
  ]),
  alt: t(
    "The graph of h(t) = −16t² + 64t + 80 starts at the launch height (0, 80), rises to the vertex (2, 144), the maximum height, and meets the t-axis at (5, 0), when the object lands.",
    "h(t) = −16t² + 64t + 80 的图象从发射高度 (0, 80) 开始，上升到顶点 (2, 144)，即最大高度，再在 (5, 0) 与 t 轴相交，此时物体落地。",
  ),
};

/** identifyingGraphPropertiesInModelingContexts matches intercepts, slopes and vertices of model graphs with their meanings. */
export const identifyingGraphPropertiesInModelingContexts = topic(
  "identifying-graph-properties-in-modeling-contexts",
  t("Identifying Graph Properties in Modeling Contexts", "在建模情境中识别图象特征"),
  t(
    "Say what the intercepts, slope and vertex of the graph of a model mean in its context.",
    "说明模型图象的截距、斜率和顶点在情境中的含义。",
  ),
  ["graphs-of-functions", "interpreting-linear-expressions"],
  ["F-IF.B.4", "F-LE.B.5"],
  [
    kp(
      "intercepts-and-slopes-of-linear-models",
      t("Intercepts and slopes of linear models", "线性模型的截距与斜率"),
      t(
        "On the graph of a linear model, the vertical intercept is the output when the input is $0$, which is usually a starting amount or a fixed fee. The slope is the change in the output for each increase of $1$ in the input, which is a rate. For $C = 25n + 40$, the $C$-intercept $40$ is the cost before any months are counted and the slope $25$ is the cost per month.\n\n> **Watch out.** The intercept is one amount at the start, and the slope is a rate per unit of input. Neither is the input itself, and the output after one unit of input is the intercept and the slope together, not either one alone.",
        "在线性模型的图象上，纵轴截距是输入为 $0$ 时的输出，通常表示初始量或固定费用。斜率是输入每增加 $1$ 时输出的变化量，表示一个变化率。对于 $C = 25n + 40$，$C$ 轴截距 $40$ 是还没计算任何月份时的费用，斜率 $25$ 是每月的费用。\n\n> **注意。** 截距是开始时的一个量，斜率是每单位输入的变化率。两者都不是输入本身；输入为一个单位时的输出要把截距和斜率合起来，而不是其中某一个。",
      ),
      (rng) => {
        const ctx = rng.pick(linearContexts);
        const b = rng.int(20, 300);
        const m = rng.int(2, 19);
        const askIntercept = rng.bool();
        const correct = askIntercept ? ctx.intercept : ctx.slope;
        return reasoned(
          pickChoice(
            rng,
            t(
              `${ctx.en(b, m)} What does the ${askIntercept ? "vertical intercept" : "slope"} of the graph of this equation represent?`,
              `${ctx.zh(b, m)}这个方程的图象的${askIntercept ? "纵轴截距" : "斜率"}表示什么？`,
            ),
            correct,
            [askIntercept ? ctx.slope : ctx.intercept, ...ctx.others],
            askIntercept
              ? t(
                  `**Step 1: Find the intercept.** The vertical intercept is the output when the input is $0$. Here the constant term is $${b}$.\n\n**Step 2: Say what it means.** At the start, before the input has grown at all, the amount is $${b}$: ${ctx.intercept.en.toLowerCase()}.\n\n**Check.** Setting the input to $0$ removes the term with $${m}$ and leaves only $${b}$, so the intercept is the value at the start.`,
                  `**第一步：找出截距。** 纵轴截距是输入为 $0$ 时的输出。这里常数项是 $${b}$。\n\n**第二步：说明含义。** 在开始时，输入还没有增加，量为 $${b}$：${ctx.intercept["zh-CN"]}。\n\n**检验。** 令输入为 $0$，含 $${m}$ 的项消失，只剩 $${b}$，所以截距就是开始时的值。`,
                )
              : t(
                  `**Step 1: Find the slope.** The slope is the change in the output for each increase of $1$ in the input. Here the input is multiplied by $${m}$, so each step changes the output by $${m}$.\n\n**Step 2: Say what it means.** A change for each unit of input is a rate: ${ctx.slope.en.toLowerCase()}.\n\n**Check.** Raising the input from $0$ to $1$ changes the output from $${b}$ by $${m}$, and every further step of $1$ changes it by $${m}$ again.`,
                  `**第一步：找出斜率。** 斜率是输入每增加 $1$ 时输出的变化量。这里输入乘以 $${m}$，所以每一步输出变化 $${m}$。\n\n**第二步：说明含义。** 每单位输入的变化量是一个变化率：${ctx.slope["zh-CN"]}。\n\n**检验。** 输入从 $0$ 增加到 $1$，输出从 $${b}$ 变化 $${m}$；以后每增加 $1$，输出都再变化 $${m}$。`,
                ),
          ),
          [
            askIntercept
              ? [
                  ctx.slope.en,
                  "This is what the slope means: the change for each increase of $1$ in the input.",
                  "这是斜率的含义：输入每增加 $1$ 时的变化量。",
                ]
              : [
                  ctx.intercept.en,
                  "This is what the vertical intercept means: the output when the input is $0$.",
                  "这是纵轴截距的含义：输入为 $0$ 时的输出。",
                ],
            ...ctx.others.map((o, i) => [o.en, ctx.othersWhy[i]!.en, ctx.othersWhy[i]!["zh-CN"]] as const),
          ],
        );
      },
      costModelFigure,
    ),
    kp(
      "features-of-a-projectile-graph",
      t("Features of the graph of a height model", "高度模型图象的特征"),
      t(
        "For a height model $h(t) = -16t^{2} + vt + s$, the $h$-intercept $s$ is the height at time $0$, the launch height. The vertex $(t, h)$ gives the time of the highest point and the maximum height. The positive $t$-intercept is the time when the height is $0$, when the object reaches the ground.\n\n> **Watch out.** The two coordinates of the vertex mean different things: its $t$-coordinate is a time and its $h$-coordinate is a height. Likewise the $h$-intercept is the starting height, while the positive $t$-intercept is the landing time.",
        "对于高度模型 $h(t) = -16t^{2} + vt + s$，$h$ 轴截距 $s$ 是时刻 $0$ 的高度，即发射高度。顶点 $(t, h)$ 给出到达最高点的时刻和最大高度。正的 $t$ 轴截距是高度为 $0$ 的时刻，即物体落地的时刻。\n\n> **注意。** 顶点的两个坐标含义不同：$t$ 坐标是时间，$h$ 坐标是高度。同样，$h$ 轴截距是起始高度，而正的 $t$ 轴截距是落地时间。",
      ),
      (rng) => {
        const v = rng.int(2, 12) * 8;
        const s = rng.int(0, 30) * 2;
        const feature = rng.pick(["intercept", "vertexY", "vertexX", "zero"] as const);
        const meanings: Record<typeof feature, Text> = {
          intercept: t("The height of the ball when it was thrown", "球被抛出时的高度"),
          vertexY: t("The greatest height the ball reaches", "球达到的最大高度"),
          vertexX: t("The time it takes the ball to reach its greatest height", "球到达最高点所用的时间"),
          zero: t("The time it takes the ball to hit the ground", "球落地所用的时间"),
        };
        const askEn: Record<typeof feature, string> = {
          intercept: "the $h$-intercept",
          vertexY: "the $h$-coordinate of the vertex",
          vertexX: "the $t$-coordinate of the vertex",
          zero: "the positive $t$-intercept",
        };
        const askZh: Record<typeof feature, string> = {
          intercept: " $h$ 轴截距",
          vertexY: "顶点的 $h$ 坐标",
          vertexX: "顶点的 $t$ 坐标",
          zero: "正的 $t$ 轴截距",
        };
        const whyEn: Record<typeof feature, string> = {
          intercept: "This is what the $h$-intercept represents: the height at $t = 0$.",
          vertexY: "This is what the $h$-coordinate of the vertex represents: the height at the highest point.",
          vertexX: "This is what the $t$-coordinate of the vertex represents: the time of the highest point.",
          zero: "This is what the positive $t$-intercept represents: the time when the height is $0$.",
        };
        const whyZh: Record<typeof feature, string> = {
          intercept: "这是 $h$ 轴截距的含义：$t = 0$ 时的高度。",
          vertexY: "这是顶点 $h$ 坐标的含义：最高点的高度。",
          vertexX: "这是顶点 $t$ 坐标的含义：到达最高点的时刻。",
          zero: "这是正的 $t$ 轴截距的含义：高度为 $0$ 的时刻。",
        };
        const top = Q.of(v, 32).toLatex();
        const peak = (v / 8) ** 2 + s;
        const checkEn: Record<typeof feature, string> = {
          intercept: `$h(0) = ${s}$: at the moment of the throw the ball is $${s}$ feet up.`,
          vertexY: `The vertex is at $t = -\\frac{${v}}{2(-16)} = ${top}$, and $h(${top}) = ${peak}$ is larger than the height at any other time.`,
          vertexX: `The vertex is at $t = -\\frac{${v}}{2(-16)} = ${top}$ seconds, the moment the ball stops rising and starts to fall.`,
          zero: "At the positive $t$-intercept $h(t) = 0$: the ball is $0$ feet above the ground, so it is on the ground.",
        };
        const checkZh: Record<typeof feature, string> = {
          intercept: `$h(0) = ${s}$：抛出的那一刻，球离地 $${s}$ 英尺。`,
          vertexY: `顶点在 $t = -\\frac{${v}}{2(-16)} = ${top}$ 处，$h(${top}) = ${peak}$ 比其他任何时刻的高度都大。`,
          vertexX: `顶点在 $t = -\\frac{${v}}{2(-16)} = ${top}$ 秒处，此时球停止上升并开始下落。`,
          zero: "在正的 $t$ 轴截距处 $h(t) = 0$：球离地 $0$ 英尺，也就是落在地上。",
        };
        const stepEn: Record<typeof feature, string> = {
          intercept: "The $h$-intercept is the point where $t = 0$, so it gives the height at the moment the ball is thrown.",
          vertexY: "The vertex is the highest point of the graph, and its $h$-coordinate is a height.",
          vertexX: "The vertex is the highest point of the graph, and its $t$-coordinate is a time.",
          zero: "The positive $t$-intercept is where $h = 0$, so it gives the time when the height is $0$.",
        };
        const stepZh: Record<typeof feature, string> = {
          intercept: " $h$ 轴截距是 $t = 0$ 的点，所以它给出球被抛出那一刻的高度。",
          vertexY: "顶点是图象的最高点，它的 $h$ 坐标是一个高度。",
          vertexX: "顶点是图象的最高点，它的 $t$ 坐标是一个时间。",
          zero: "正的 $t$ 轴截距是 $h = 0$ 的位置，所以它给出高度为 $0$ 的时刻。",
        };
        const model = `h(t) = -16t^{2} + ${v}t${s ? ` + ${s}` : ""}`;
        const others = (Object.keys(meanings) as (typeof feature)[]).filter((k) => k !== feature);
        return reasoned(
          pickChoice(
            rng,
            t(
              `A ball is thrown upward. Its height, in feet, $t$ seconds after it is thrown is $${model}$. What does ${askEn[feature]} of the graph of $h$ represent?`,
              `一个球被向上抛出。抛出 $t$ 秒后它的高度（英尺）为 $${model}$。$h$ 的图象的${askZh[feature]}表示什么？`,
            ),
            meanings[feature],
            others.map((k) => meanings[k]),
            t(
              `**Step 1: Say what the feature measures.** ${stepEn[feature]}\n\n**Step 2: Match it to the context.** So ${askEn[feature]} represents this: ${meanings[feature].en.toLowerCase()}.\n\n**Check.** ${checkEn[feature]}`,
              `**第一步：说明这个特征度量什么。**${stepZh[feature]}\n\n**第二步：联系情境。** 所以${askZh[feature]}表示：${meanings[feature]["zh-CN"]}。\n\n**检验。** ${checkZh[feature]}`,
            ),
          ),
          others.map((k) => [meanings[k].en, whyEn[k], whyZh[k]] as const),
        );
      },
      heightModelFigure,
    ),
  ],
  t(
    "A taxi ride that costs $C = 2n + 3$ dollars for $n$ miles charges $3$ dollars before the car moves and adds $2$ dollars for each mile. On the graph, $3$ is the vertical intercept and $2$ is the slope.\n\nCheck: a $1$-mile ride costs $2 + 3 = 5$ dollars, which is $2$ more than the starting $3$.\n\nIn this lesson we say what the intercepts, slopes and vertices of model graphs mean in their contexts.",
    "一次出租车行程 $n$ 英里的费用为 $C = 2n + 3$ 美元：车还没开就收 $3$ 美元，每行驶一英里再加 $2$ 美元。在图象上，$3$ 是纵轴截距，$2$ 是斜率。\n\n检验：行驶 $1$ 英里的费用是 $2 + 3 = 5$ 美元，比起步的 $3$ 美元多 $2$ 美元。\n\n本课我们说明模型图象的截距、斜率和顶点在情境中的含义。",
  ),
);

// ---------------------------------------------------------------------------
// Systems of nonlinear equations

/** solvingConstantQuadraticSystemsOfEquations intersects a parabola with a horizontal line. */
export const solvingConstantQuadraticSystemsOfEquations = topic(
  "solving-constant-quadratic-systems-of-equations",
  t("Solving Constant-Quadratic Systems of Equations", "解常数与二次函数组成的方程组"),
  t(
    "Solve systems made of a quadratic equation and a horizontal line, and count their solutions.",
    "解由二次方程与水平直线组成的方程组，并判断解的个数。",
  ),
  ["solving-systems-of-nonlinear-equations", "the-vertex-form-of-a-parabola"],
  ["A-REI.C.7", "A-REI.D.11"],
  [
    kp(
      "sum-of-the-x-coordinates",
      t("The sum of the x-coordinates", "横坐标之和"),
      t(
        "Solving $y = x^{2} + bx + c$ together with $y = k$ means solving $x^{2} + bx + (c - k) = 0$. The $x$-coordinates of the two intersection points are the roots of this equation, so their sum is $-b$ and they lie symmetrically about $x = -\\frac{b}{2}$. The value of $k$ changes the roots but not their sum.\n\n> **Watch out.** Subtract $k$ before reading the constant term: the product of the roots is $c - k$, not $c$. The sum is $-b$, with a minus sign. Both points have $y$-coordinate $k$, which says nothing directly about their $x$-coordinates.",
        "把 $y = x^{2} + bx + c$ 与 $y = k$ 联立，就是解 $x^{2} + bx + (c - k) = 0$。两个交点的横坐标是这个方程的根，所以它们的和为 $-b$，并关于 $x = -\\frac{b}{2}$ 对称。$k$ 的值会改变两个根，但不改变它们的和。\n\n> **注意。** 先减去 $k$ 再读常数项：两根之积是 $c - k$，不是 $c$。两根之和是 $-b$，带负号。两个点的纵坐标都是 $k$，这并不直接说明它们的横坐标。",
      ),
      (rng) => {
        const r1 = rng.int(-9, 9);
        let r2 = rng.int(-9, 9);
        while (r2 === r1) r2 = rng.int(-9, 9);
        const k = rng.nonZero(-15, 15);
        const b = -(r1 + r2);
        const c = r1 * r2 + k;
        const askProduct = rng.bool(0.3);
        const answer = askProduct ? r1 * r2 : r1 + r2;
        const combine = askProduct ? `${paren(r1)} \\times ${paren(r2)} = ${answer}` : `${r1} + ${paren(r2)} = ${answer}`;
        return numberProblem({
          prompt: t(
            `The system $y = ${quadratic(1, b, c)}$ and $y = ${k}$ has two solutions, $(x_{1}, y_{1})$ and $(x_{2}, y_{2})$. What is the value of $x_{1} ${askProduct ? "\\cdot" : "+"} x_{2}$?`,
            `方程组 $y = ${quadratic(1, b, c)}$ 与 $y = ${k}$ 有两个解 $(x_{1}, y_{1})$ 和 $(x_{2}, y_{2})$。求 $x_{1} ${askProduct ? "\\cdot" : "+"} x_{2}$ 的值。`,
          ),
          answer,
          mistakes: apart(
            answer,
            askProduct
              ? [
                  [
                    c,
                    `This is the constant $${c}$ before $y = ${k}$ is moved over. After subtracting $${k}$ the constant is $${c - k}$.`,
                    `这是把 $y = ${k}$ 移过来之前的常数 $${c}$。减去 $${k}$ 后，常数是 $${c - k}$。`,
                  ],
                  [
                    -(r1 * r2),
                    `This has the wrong sign. For $x^{2} + bx + C = 0$ the product of the roots is $C$ itself, here $${c - k}$.`,
                    `符号错了。对于 $x^{2} + bx + C = 0$，两根之积就是 $C$，这里是 $${c - k}$。`,
                  ],
                  [
                    r1 + r2,
                    "This is the sum of the $x$-coordinates. The question asks for their product.",
                    "这是横坐标之和。题目问的是它们的积。",
                  ],
                  [
                    c + k,
                    `This adds $${k}$ to the constant. Moving $y = ${k}$ to the left subtracts it.`,
                    `这里把 $${k}$ 加到了常数上。把 $y = ${k}$ 移到左边要减去它。`,
                  ],
                ]
              : [
                  [
                    b,
                    `This is the coefficient of $x$. The sum of the roots is its opposite, $${-b}$.`,
                    `这是 $x$ 的系数。两根之和是它的相反数 $${-b}$。`,
                  ],
                  [
                    2 * k,
                    `This is $y_{1} + y_{2}$: both $y$-coordinates are $${k}$. The question asks for the $x$-coordinates.`,
                    `这是 $y_{1} + y_{2}$：两个纵坐标都是 $${k}$。题目问的是横坐标。`,
                  ],
                  [
                    c - k,
                    `This is the constant term $${c - k}$, which is the product of the roots, not their sum.`,
                    `这是常数项 $${c - k}$，它是两根之积，不是两根之和。`,
                  ],
                ],
          ),
          solution: t(
            `**Step 1: Substitute and make one side zero.** Put $y = ${k}$ into the quadratic equation:${steps(`${quadratic(1, b, c)} = ${k}`, `${quadratic(1, b, c - k)} = 0`)}**Step 2: Factor and combine.**${steps(`${shifted(r1)}${shifted(r2)} = 0`)}So $x_{1}$ and $x_{2}$ are $${r1}$ and $${r2}$, and their ${askProduct ? "product" : "sum"} is${steps(combine)}**Check.** In $${quadratic(1, b, c - k)} = 0$ the sum of the roots is the opposite of the coefficient of $x$, $${-b}$, and their product is the constant term, $${c - k}$.`,
            `**第一步：代入并使一边为零。** 把 $y = ${k}$ 代入二次方程：${steps(`${quadratic(1, b, c)} = ${k}`, `${quadratic(1, b, c - k)} = 0`)}**第二步：分解并计算。**${steps(`${shifted(r1)}${shifted(r2)} = 0`)}所以 $x_{1}$、$x_{2}$ 为 $${r1}$ 和 $${r2}$，它们的${askProduct ? "积" : "和"}是${steps(combine)}**检验。** 在 $${quadratic(1, b, c - k)} = 0$ 中，两根之和是 $x$ 的系数的相反数 $${-b}$，两根之积是常数项 $${c - k}$。`,
          ),
        });
      },
    ),
    kp(
      "counting-intersections-with-a-horizontal-line",
      t("Counting intersections with a horizontal line", "判断与水平直线的交点个数"),
      t(
        "The parabola $y = a(x - h)^{2} + m$ has its vertex at height $m$. If it opens up ($a > 0$), a horizontal line $y = k$ meets it twice when $k > m$, once when $k = m$, and never when $k < m$. If it opens down, the inequalities reverse. So you can count the solutions by comparing $k$ with the height of the vertex.\n\n> **Watch out.** Check which way the parabola opens before comparing: a line above the vertex meets an upward parabola twice but a downward one not at all. The height of the vertex is $m$, not $h$.",
        "抛物线 $y = a(x - h)^{2} + m$ 的顶点高度为 $m$。若它开口向上（$a > 0$），水平直线 $y = k$ 在 $k > m$ 时与它交于两点，$k = m$ 时交于一点，$k < m$ 时没有交点。若开口向下，不等号方向相反。所以比较 $k$ 与顶点的高度就能判断解的个数。\n\n> **注意。** 比较之前先看抛物线的开口方向：顶点上方的直线与开口向上的抛物线交于两点，与开口向下的抛物线却没有交点。顶点的高度是 $m$，不是 $h$。",
      ),
      (rng) => {
        const a = rng.pick([1, 2, 3, -1, -2, -3]);
        const h = rng.int(-8, 8);
        const m = rng.int(-12, 12);
        const rel = rng.pick([-1, 0, 1]);
        const k = m + rel * rng.int(1, 9);
        const count = k === m ? 1 : k > m === a > 0 ? 2 : 0;
        const rhs = Q.of(k - m, a);
        const twiceSide = a > 0 ? "above" : "below";
        const neverSide = a > 0 ? "below" : "above";
        const twiceZh = a > 0 ? "上方" : "下方";
        const neverZh = a > 0 ? "下方" : "上方";
        return numberProblem({
          prompt: t(
            `How many solutions does the system $y = ${lead(a)}${shifted(h)}^{2} ${m < 0 ? "-" : "+"} ${Math.abs(m)}$ and $y = ${k}$ have?`,
            `方程组 $y = ${lead(a)}${shifted(h)}^{2} ${m < 0 ? "-" : "+"} ${Math.abs(m)}$ 与 $y = ${k}$ 有几个解？`,
          ),
          answer: count,
          form: "integer",
          mistakes: apart(count, [
            [
              0,
              `No solution happens only when the line is ${neverSide} the vertex, where this parabola never reaches. Here the line is ${k === m ? "at the vertex" : k > m ? "above the vertex" : "below the vertex"}.`,
              `只有当直线在顶点${neverZh}，即抛物线到不了的地方时，才无解。这里直线${k === m ? "经过顶点" : k > m ? "在顶点上方" : "在顶点下方"}。`,
            ],
            [
              1,
              `One solution happens only when the line passes through the vertex, at $y = ${m}$. Here the line is $y = ${k}$.`,
              `只有当直线经过顶点，即 $y = ${m}$ 时，才恰有一个解。这里直线是 $y = ${k}$。`,
            ],
            [
              2,
              `Two solutions need the line ${twiceSide} the vertex, on the side this parabola opens toward. Here the line is ${k === m ? "at the vertex" : k > m ? "above the vertex" : "below the vertex"}.`,
              `只有当直线在顶点${twiceZh}，即抛物线开口的一侧时，才有两个解。这里直线${k === m ? "经过顶点" : k > m ? "在顶点上方" : "在顶点下方"}。`,
            ],
          ]),
          solution: t(
            `**Step 1: Read the vertex and the direction.** The vertex is at height $${m}$, and since $a = ${a}$ is ${a > 0 ? "positive" : "negative"}, the parabola opens ${a > 0 ? "up" : "down"}.\n\n**Step 2: Compare the line with the vertex.** The line $y = ${k}$ is ${k === m ? "at the height of the vertex, so it touches the parabola once" : k > m ? `above the vertex, so it meets the parabola ${a > 0 ? "twice" : "nowhere"}` : `below the vertex, so it meets the parabola ${a > 0 ? "nowhere" : "twice"}`}. The system has $${count}$ solution${count === 1 ? "" : "s"}.\n\n**Check.** Setting the two equal and isolating the square gives $${shifted(h)}^{2} = ${rhs.toLatex()}$. The right side is ${rhs.isZero() ? "zero, so there is one solution" : rhs.sign() > 0 ? "positive, so there are two square roots and two solutions" : "negative, and no square is negative, so there is no solution"}.`,
            `**第一步：读出顶点与开口方向。** 顶点高度为 $${m}$，由于 $a = ${a}$ 是${a > 0 ? "正数" : "负数"}，抛物线开口向${a > 0 ? "上" : "下"}。\n\n**第二步：比较直线与顶点。** 直线 $y = ${k}$ ${k === m ? "与顶点等高，所以与抛物线只有一个公共点" : k > m ? `在顶点上方，所以与抛物线${a > 0 ? "交于两点" : "没有交点"}` : `在顶点下方，所以与抛物线${a > 0 ? "没有交点" : "交于两点"}`}。方程组有 $${count}$ 个解。\n\n**检验。** 令两式相等并让平方单独留在一边，得 $${shifted(h)}^{2} = ${rhs.toLatex()}$。右边${rhs.isZero() ? "为零，所以只有一个解" : rhs.sign() > 0 ? "为正，有两个平方根，所以有两个解" : "为负，而平方不可能是负数，所以无解"}。`,
          ),
        });
      },
    ),
  ],
  t(
    "Where the parabola $y = x^{2} - 4x + 1$ meets the line $y = 6$, both equations hold, so $x^{2} - 4x + 1 = 6$. Then $x^{2} - 4x - 5 = 0$ and $(x - 5)(x + 1) = 0$: the two points have $x = 5$ and $x = -1$.\n\nCheck: $25 - 20 + 1 = 6$ and $1 + 4 + 1 = 6$.\n\nIn this lesson we solve systems made of a quadratic and a horizontal line, and count their solutions.",
    "抛物线 $y = x^{2} - 4x + 1$ 与直线 $y = 6$ 相交处，两个方程同时成立，所以 $x^{2} - 4x + 1 = 6$。于是 $x^{2} - 4x - 5 = 0$，$(x - 5)(x + 1) = 0$：两个交点的横坐标是 $x = 5$ 和 $x = -1$。\n\n检验：$25 - 20 + 1 = 6$，$1 + 4 + 1 = 6$。\n\n本课我们解由二次方程与水平直线组成的方程组，并判断解的个数。",
  ),
);

/** satPrepAdvancedTopics lists the SAT Math Prep advanced math topics in prerequisite order. */
export const satPrepAdvancedTopics: readonly TopicDef[] = [
  determiningInputsOfQuadraticFunctionsForGivenOutputs,
  findingExtremeValuesOfQuadraticFunctionsInFactoredForm,
  findingExtremeValuesOfQuadraticFunctionsInStandardForm,
  transformingExponentialFunctions,
  identifyingExponentialFunctionsFromTabularData,
  calculatingUnknownTimesInExponentialModels,
  convertingUnitsOfTimeInExponentialModels,
  identifyingGraphPropertiesInModelingContexts,
  solvingConstantQuadraticSystemsOfEquations,
];
