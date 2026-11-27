import type { KnowledgePointDef, Problem, Rng, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { paren, poly } from "@ga/subject-math";

import { numberProblem, steps, why } from "../problems.ts";
import { type Reason, reasoned } from "../wrong-reasons.ts";
import { pickChoice } from "./grade-4-fractions.ts";

// ACT Math Fundamentals, functions: exponential equations whose exponent is quadratic, nested compositions, terms of
// recurrences that are not arithmetic or geometric, and which of several functions eventually exceeds the others.

/** topic builds a TopicDef with the common fields filled in. */
function topic(
  id: string,
  title: Text,
  summary: Text,
  prerequisites: string[],
  standards: string[],
  knowledgePoints: KnowledgePointDef[],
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
  };
}

/** kp builds a KnowledgePointDef. */
function kp(id: string, title: Text, explanation: Text, generate: (rng: Rng) => Problem): KnowledgePointDef {
  return { id, title, explanation, generate };
}

/** Mistake is a wrong value with what to say about it. */
type Mistake = ReturnType<typeof why>;

/** firsts keeps the first mistake of each value. */
const firsts = (m: Mistake, i: number, all: readonly Mistake[]): boolean => all.findIndex((n) => n.value === m.value) === i;

/** signed writes " + v" or " - |v|" after a term, and nothing for zero. */
const signed = (v: number, s = "") => (v === 0 ? "" : ` ${v < 0 ? "-" : "+"} ${Math.abs(v)}${s}`);

/** times writes " + m(v)" or " - |m|(v)" after a term, with no coefficient 1, and nothing for m = 0. */
const times = (m: number, v: number) => (m === 0 ? "" : ` ${m < 0 ? "-" : "+"} ${Math.abs(m) === 1 ? paren(v) : `${Math.abs(m)}(${v})`}`);

/** nonzero picks a nonzero integer in [-m, m]. */
const nonzero = (rng: Rng, m: number) => rng.pick([...Array(2 * m + 1).keys()].map((i) => i - m).filter((v) => v !== 0));

/** factored writes (x - r)(x - s). */
const factored = (r: number, s: number) => `(${poly([1, "x"], [-r, ""])})(${poly([1, "x"], [-s, ""])})`;

// ---------------------------------------------------------------------------
// Quadratic exponents

/** solutionsText names the solutions of an equation as an answer option. */
const solutionsText = (r: number, s: number): Text =>
  r === s ? t(`$x = ${r}$ only`, `只有 $x = ${r}$`) : t(`$x = ${r}$ or $x = ${s}$`, `$x = ${r}$ 或 $x = ${s}$`);

/** solvingExponentialEquationsWithAQuadraticExponent solves exponential equations that lead to a quadratic in x. */
export const solvingExponentialEquationsWithAQuadraticExponent: TopicDef = {
  ...topic(
    "solving-exponential-equations-with-a-quadratic-exponent",
    t("Solving Exponential Equations with a Quadratic Exponent", "解指数为二次式的指数方程"),
    t(
      "Solve an exponential equation whose exponent is quadratic by writing both sides as powers of one base, equating the exponents and solving the quadratic.",
      "把两边写成同底数的幂、令指数相等，再解所得的二次方程，从而解指数为二次式的指数方程。",
    ),
    ["solving-exponential-equations", "solving-quadratic-equations-by-factoring"],
    ["HSA.REI.B.4b"],
    [
      kp(
        "a-quadratic-exponent-equal-to-a-number",
        t("A quadratic exponent equal to a number", "二次指数等于一个数"),
        t(
          "To solve $2^{x^{2} - 2x} = 8$, write $8 = 2^{3}$ and equate the exponents: $x^{2} - 2x = 3$. Move everything to one side and factor: $x^{2} - 2x - 3 = (x - 3)(x + 1) = 0$, so $x = 3$ or $x = -1$. A quadratic exponent usually gives two solutions; check both in the original equation.\n\n> **Watch out.** Equate the exponent with $3$, the power of $2$, not with $8$: $x^{2} - 2x = 8$ would give $x = 4$ or $x = -2$, and $2^{16 - 8} = 256$, not $8$.",
          "解 $2^{x^{2} - 2x} = 8$ 时，把 $8$ 写成 $2^{3}$，令指数相等：$x^{2} - 2x = 3$。移项并分解：$x^{2} - 2x - 3 = (x - 3)(x + 1) = 0$，所以 $x = 3$ 或 $x = -1$。指数为二次式时通常有两个解；要在原方程中检验这两个解。\n\n> **注意。** 指数要等于 $3$（$8$ 是 $2$ 的 $3$ 次幂），而不是等于 $8$：$x^{2} - 2x = 8$ 会得到 $x = 4$ 或 $x = -2$，而 $2^{16 - 8} = 256$，不是 $8$。",
        ),
        (rng) => {
          const b = rng.pick([2, 3, 5]);
          let r = 0;
          let s = 0;
          let n = 0;
          // x² - (r + s)x = n with n = -rs, so that b^n is a whole number or a unit fraction of moderate size.
          do {
            [r, s] = [nonzero(rng, 5), nonzero(rng, 5)];
            n = -r * s;
          } while (r <= s || n === 0 || Math.abs(n) > (b === 2 ? 6 : b === 3 ? 4 : 3));
          const value = n > 0 ? `${b ** n}` : `\\frac{1}{${b ** -n}}`;
          const exponent = poly([1, "x^{2}"], [-(r + s), "x"]);
          const larger = rng.bool();
          return numberProblem({
            prompt: t(
              `What is the ${larger ? "larger" : "smaller"} solution of $${b}^{${exponent}} = ${value}$?`,
              `方程 $${b}^{${exponent}} = ${value}$ 的${larger ? "较大" : "较小"}解是多少？`,
            ),
            answer: larger ? r : s,
            solveFor: "x",
            mistakes: [
              why(
                larger ? s : r,
                `This is the ${larger ? "smaller" : "larger"} solution; the question asks for the ${larger ? "larger" : "smaller"} one.`,
                `这是${larger ? "较小" : "较大"}的解；题目问的是${larger ? "较大" : "较小"}的解。`,
              ),
              why(
                -r,
                `The sign is flipped: the factor $${poly([1, "x"], [-r, ""])}$ is zero at $x = ${r}$.`,
                `符号反了：因式 $${poly([1, "x"], [-r, ""])}$ 在 $x = ${r}$ 时为零。`,
              ),
              why(
                -s,
                `The sign is flipped: the factor $${poly([1, "x"], [-s, ""])}$ is zero at $x = ${s}$.`,
                `符号反了：因式 $${poly([1, "x"], [-s, ""])}$ 在 $x = ${s}$ 时为零。`,
              ),
              why(
                n,
                `This is the value of the exponent, $${n}$, not a value of $x$; solve the quadratic $${exponent} = ${n}$.`,
                `这是指数的值 $${n}$，不是 $x$ 的值；要解二次方程 $${exponent} = ${n}$。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: write both sides as powers of $${b}$.** $${value} = ${b}^{${n}}$, so the exponents are equal:${steps(`${exponent} = ${n}`)}**Step 2: solve the quadratic.**${steps(`${poly([1, "x^{2}"], [-(r + s), "x"], [-n, ""])} = 0`, `${factored(r, s)} = 0`)}The solutions are $x = ${r}$ and $x = ${s}$, and the ${larger ? "larger" : "smaller"} one is $${larger ? r : s}$.\n\n**Check.** At $x = ${larger ? r : s}$ the exponent is $${paren(larger ? r : s)}^{2}${times(-(r + s), larger ? r : s)} = ${n}$, and $${b}^{${n}} = ${value}$.`,
              `**第一步：把两边写成以 $${b}$ 为底的幂。** $${value} = ${b}^{${n}}$，所以指数相等：${steps(`${exponent} = ${n}`)}**第二步：解二次方程。**${steps(`${poly([1, "x^{2}"], [-(r + s), "x"], [-n, ""])} = 0`, `${factored(r, s)} = 0`)}解为 $x = ${r}$ 和 $x = ${s}$，${larger ? "较大" : "较小"}的是 $${larger ? r : s}$。\n\n**检验。** $x = ${larger ? r : s}$ 时指数为 $${paren(larger ? r : s)}^{2}${times(-(r + s), larger ? r : s)} = ${n}$，且 $${b}^{${n}} = ${value}$。`,
            ),
          });
        },
      ),
      kp(
        "powers-of-a-common-base-on-both-sides",
        t("Powers of a common base on both sides", "两边都是同一底数的幂"),
        t(
          "When the bases differ, rewrite them as powers of one base first. In $3^{x^{2}} = 9^{x + 4}$, write $9^{x + 4} = (3^{2})^{x + 4} = 3^{2x + 8}$. Then $x^{2} = 2x + 8$, so $x^{2} - 2x - 8 = (x - 4)(x + 2) = 0$ and $x = 4$ or $x = -2$. Multiply the whole exponent $x + 4$ by $2$, not only $x$.\n\n> **Watch out.** $9^{x + 4}$ is $3^{2x + 8}$, not $3^{2x + 4}$: the equation $x^{2} = 2x + 4$ gives $x = 1 \\pm \\sqrt{5}$, and neither solves $3^{x^{2}} = 9^{x + 4}$.",
          "底数不同时，先把它们写成同一底数的幂。在 $3^{x^{2}} = 9^{x + 4}$ 中，$9^{x + 4} = (3^{2})^{x + 4} = 3^{2x + 8}$。于是 $x^{2} = 2x + 8$，即 $x^{2} - 2x - 8 = (x - 4)(x + 2) = 0$，$x = 4$ 或 $x = -2$。要把整个指数 $x + 4$ 乘以 $2$，而不只是 $x$。\n\n> **注意。** $9^{x + 4}$ 是 $3^{2x + 8}$，不是 $3^{2x + 4}$：方程 $x^{2} = 2x + 4$ 得到 $x = 1 \\pm \\sqrt{5}$，它们都不满足 $3^{x^{2}} = 9^{x + 4}$。",
        ),
        (rng) => {
          const g = rng.pick([2, 3, 5]);
          const k = rng.pick([2, 3]);
          const d = rng.int(-3, 3);
          // x² + dx = k(x + c) has roots r and s with r + s = k - d and rs = -kc.
          const options: (readonly [number, number])[] = [];
          for (let r = -9; r <= 9; r++) {
            const s = k - d - r;
            if (r > s && s >= -9 && (r * s) % k === 0 && r * s !== 0) options.push([r, s]);
          }
          const [r, s] = rng.pick(options);
          const c = -(r * s) / k;
          const big = g ** k;
          const left = poly([1, "x^{2}"], [d, "x"]);
          const inner = poly([1, "x"], [c, ""]);
          const expanded = poly([k, "x"], [k * c, ""]);
          // The slip of multiplying only x by k gives x² + dx = kx + c.
          const disc = (d - k) ** 2 + 4 * c;
          const root = Math.sqrt(disc);
          const slipRoots = disc >= 0 && Number.isInteger(root) ? [(k - d + root) / 2, (k - d - root) / 2] : undefined;
          // Each wrong pair with what it gets wrong; a pair naming the same solutions as the answer is not wrong.
          const pairs: (readonly [number, number, string, string])[] = [
            [
              -r,
              -s,
              `Both signs are flipped: $${factored(r, s)} = 0$ gives $x = ${r}$ and $x = ${s}$.`,
              `两个符号都反了：$${factored(r, s)} = 0$ 给出 $x = ${r}$ 和 $x = ${s}$。`,
            ],
            [
              r,
              -s,
              `The second solution has the wrong sign: $${poly([1, "x"], [-s, ""])} = 0$ gives $x = ${s}$.`,
              `第二个解的符号错了：$${poly([1, "x"], [-s, ""])} = 0$ 给出 $x = ${s}$。`,
            ],
            [
              -r,
              s,
              `The first solution has the wrong sign: $${poly([1, "x"], [-r, ""])} = 0$ gives $x = ${r}$.`,
              `第一个解的符号错了：$${poly([1, "x"], [-r, ""])} = 0$ 给出 $x = ${r}$。`,
            ],
          ];
          if (slipRoots?.every(Number.isInteger))
            pairs.unshift([
              slipRoots[0]!,
              slipRoots[1]!,
              `This multiplies only $x$ by $${k}$: $${k}(${inner})$ is $${expanded}$, not $${poly([k, "x"], [c, ""])}$.`,
              `这里只把 $x$ 乘了 $${k}$：$${k}(${inner})$ 是 $${expanded}$，不是 $${poly([k, "x"], [c, ""])}$。`,
            ]);
          // Dropping the constant gives x² + dx = kx, a spare distractor for when a sign flip names the true solutions.
          pairs.push([
            Math.max(0, k - d),
            Math.min(0, k - d),
            `This drops the constant: the exponent $${expanded}$ has the term $${k * c}$, so the equation is $${left} = ${expanded}$, not $${left} = ${poly([k, "x"])}$.`,
            `这里丢掉了常数项：指数 $${expanded}$ 含有 $${k * c}$，所以方程是 $${left} = ${expanded}$，而不是 $${left} = ${poly([k, "x"])}$。`,
          ]);
          const same = (p: number, q: number) => (p === r && q === s) || (p === s && q === r);
          const kept = pairs.filter(([p, q]) => !same(p, q));
          const reasons: Reason[] = kept.map(([p, q, en, zh]) => [solutionsText(p, q).en, en, zh]);
          const at = (v: number) => `${paren(v)}^{2}${times(d, v)} = ${v * v + d * v}`;
          const right = (v: number) => `${k}(${v}${signed(c)}) = ${k * (v + c)}`;
          return reasoned(
            pickChoice(
              rng,
              t(
                `What are the solutions of $${g}^{${left}} = ${big}^{${inner}}$?`,
                `方程 $${g}^{${left}} = ${big}^{${inner}}$ 的解是什么？`,
              ),
              solutionsText(r, s),
              kept.map(([p, q]) => solutionsText(p, q)),
              t(
                `**Step 1: write both sides as powers of $${g}$.** $${big} = ${g}^{${k}}$, so $${big}^{${inner}} = ${g}^{${expanded}}$; the whole exponent $${inner}$ is multiplied by $${k}$.\n\n**Step 2: equate the exponents and solve.**${steps(`${left} = ${expanded}`, `${poly([1, "x^{2}"], [d - k, "x"], [-k * c, ""])} = 0`, `${factored(r, s)} = 0`)}So $x = ${r}$ or $x = ${s}$.\n\n**Check.** At $x = ${r}$ the exponents are $${at(r)}$ and $${right(r)}$; at $x = ${s}$ they are $${at(s)}$ and $${right(s)}$.`,
                `**第一步：把两边写成以 $${g}$ 为底的幂。** $${big} = ${g}^{${k}}$，所以 $${big}^{${inner}} = ${g}^{${expanded}}$；整个指数 $${inner}$ 都乘以 $${k}$。\n\n**第二步：令指数相等并求解。**${steps(`${left} = ${expanded}`, `${poly([1, "x^{2}"], [d - k, "x"], [-k * c, ""])} = 0`, `${factored(r, s)} = 0`)}所以 $x = ${r}$ 或 $x = ${s}$。\n\n**检验。** $x = ${r}$ 时两边指数为 $${at(r)}$ 和 $${right(r)}$；$x = ${s}$ 时为 $${at(s)}$ 和 $${right(s)}$。`,
              ),
            ),
            reasons,
          );
        },
      ),
    ],
  ),
  intro: t(
    "To solve $2^{x^{2} - x} = 4^{x + 2}$, write $4 = 2^{2}$, so the right side is $2^{2x + 4}$. Equal powers of $2$ have equal exponents: $x^{2} - x = 2x + 4$, so $x^{2} - 3x - 4 = (x - 4)(x + 1) = 0$ and $x = 4$ or $x = -1$.\n\nCheck: at $x = 4$ both sides are $2^{12}$, since $16 - 4 = 12$ and $2(4) + 4 = 12$; at $x = -1$ both are $2^{2}$.\n\nIn this lesson we solve exponential equations whose exponent is a quadratic, first with a number on the right, then with powers of two different bases.",
    "解 $2^{x^{2} - x} = 4^{x + 2}$：把 $4$ 写成 $2^{2}$，右边就是 $2^{2x + 4}$。以 $2$ 为底的幂相等，指数就相等：$x^{2} - x = 2x + 4$，所以 $x^{2} - 3x - 4 = (x - 4)(x + 1) = 0$，$x = 4$ 或 $x = -1$。\n\n检验：$x = 4$ 时两边都是 $2^{12}$，因为 $16 - 4 = 12$，$2(4) + 4 = 12$；$x = -1$ 时两边都是 $2^{2}$。\n\n本课我们解指数为二次式的指数方程，先是右边为一个数的情形，再是两边为不同底数的幂的情形。",
  ),
};

// ---------------------------------------------------------------------------
// Nested composition

/** Fn is a function of the composition problems: its formula and its values. */
interface Fn {
  readonly latex: string;
  readonly f: (x: number) => number;
  readonly at: (v: number) => string;
}

/** linearFn is ax + b. */
function linearFn(a: number, b: number): Fn {
  return {
    latex: poly([a, "x"], [b, ""]),
    f: (x) => a * x + b,
    at: (v) => `${a === 1 ? paren(v) : a === -1 ? `-(${v})` : `${a}(${v})`}${b === 0 ? "" : ` ${b < 0 ? "-" : "+"} ${Math.abs(b)}`}`,
  };
}

/** squareFn is x² + c. */
function squareFn(c: number): Fn {
  return {
    latex: poly([1, "x^{2}"], [c, ""]),
    f: (x) => x * x + c,
    at: (v) => `${paren(v)}^{2}${c === 0 ? "" : ` ${c < 0 ? "-" : "+"} ${Math.abs(c)}`}`,
  };
}

/** reasoningWithNestedFunctionComposition evaluates and solves with compositions of three functions or of a function with itself. */
export const reasoningWithNestedFunctionComposition: TopicDef = {
  ...topic(
    "reasoning-with-nested-function-composition",
    t("Reasoning With Nested Function Composition", "嵌套函数复合的推理"),
    t(
      "Evaluate a composition of three functions from the inside out, and find the input that a function composed with itself sends to a given value.",
      "由内向外求三个函数复合的值，并求出使函数与自身复合后得到给定值的输入。",
    ),
    ["function-composition"],
    ["HSF.BF.A.1c"],
    [
      kp(
        "evaluating-a-triple-composition",
        t("Evaluating a triple composition", "求三重复合的值"),
        t(
          "Work from the innermost function outward. With $f(x) = 2x - 1$ and $g(x) = x^{2} + 1$, to find $f(g(f(2)))$: first $f(2) = 3$, then $g(3) = 10$, then $f(10) = 19$. Each output becomes the next input; the order matters, since $g(f(f(2))) = g(5) = 26$.\n\n> **Watch out.** Apply every function once: stopping after two gives $g(f(2)) = 10$, not $f(g(f(2))) = 19$. Count the names, three here, before you start.",
          "从最里层的函数向外算。设 $f(x) = 2x - 1$，$g(x) = x^{2} + 1$，求 $f(g(f(2)))$：先算 $f(2) = 3$，再算 $g(3) = 10$，最后 $f(10) = 19$。每一步的输出是下一步的输入；顺序很重要，因为 $g(f(f(2))) = g(5) = 26$。\n\n> **注意。** 每个函数都要用一次：只算两层得到的是 $g(f(2)) = 10$，而不是 $f(g(f(2))) = 19$。开始前先数一数函数名，这里有三个。",
        ),
        (rng) => {
          const f = linearFn(rng.pick([-3, -2, 2, 3]), nonzero(rng, 5));
          const g = squareFn(rng.int(-5, 5));
          const order = rng.pick([
            ["f", "g", "f"],
            ["g", "f", "g"],
            ["f", "f", "g"],
            ["g", "f", "f"],
          ] as const);
          const x = rng.int(-3, 3);
          const fns = { f, g };
          // Evaluate the innermost name first: order lists the outermost function first.
          const inner = [...order].reverse();
          const values: number[] = [x];
          for (const name of inner) values.push(fns[name].f(values[values.length - 1]!));
          const answer = values[values.length - 1]!;
          const call = order.reduceRight((acc, name) => `${name}(${acc})`, `${x}`);
          const work = inner.map((name, i) => {
            const sub = order.slice(order.length - 1 - i).reduceRight((acc, nm) => `${nm}(${acc})`, `${x}`);
            return `${sub} = ${i === 0 ? "" : `${name}(${values[i]}) = `}${fns[name].at(values[i]!)} = ${values[i + 1]}`;
          });
          // The slip of applying the outermost function first.
          const outsideIn = order.reduce((v, name) => fns[name].f(v), x);
          const mid = `${order[1]}(${order[2]}(${x}))`;
          return numberProblem({
            prompt: t(
              `If $f(x) = ${f.latex}$ and $g(x) = ${g.latex}$, what is the value of $${call}$?`,
              `若 $f(x) = ${f.latex}$，$g(x) = ${g.latex}$，则 $${call}$ 的值是多少？`,
            ),
            answer,
            mistakes: [
              why(
                outsideIn,
                `This applies $${order[0]}$ first, reading the names left to right; the innermost function, $${order[2]}$, acts first.`,
                `这是按从左到右的顺序先用了 $${order[0]}$；应先用最里层的函数 $${order[2]}$。`,
              ),
              why(
                values[2]!,
                `This is $${mid}$, the middle step; $${order[0]}$ still has to be applied to $${values[2]}$.`,
                `这是中间一步 $${mid}$ 的值；还要再对 $${values[2]}$ 用一次 $${order[0]}$。`,
              ),
              why(
                f.f(g.f(x)),
                `This is $f(g(${x}))$, only two functions; $${call}$ has three.`,
                `这是 $f(g(${x}))$，只用了两个函数；$${call}$ 有三个。`,
              ),
              why(
                g.f(f.f(x)),
                `This is $g(f(${x}))$, only two functions; $${call}$ has three.`,
                `这是 $g(f(${x}))$，只用了两个函数；$${call}$ 有三个。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: evaluate the innermost function.**${steps(work[0]!)}**Step 2: feed each output into the next function out.**${steps(work[1]!, work[2]!)}**Check.** Read from the right, $${call}$ applies $${inner[0]}$, then $${inner[1]}$, then $${inner[2]}$: $${values.join(" \\to ")}$.`,
              `**第一步：先算最里层的函数。**${steps(work[0]!)}**第二步：把每一步的输出代入外面一层的函数。**${steps(work[1]!, work[2]!)}**检验。** 从右往左读，$${call}$ 依次用 $${inner[0]}$、$${inner[1]}$、$${inner[2]}$：$${values.join(" \\to ")}$。`,
            ),
          });
        },
      ),
      kp(
        "an-input-for-a-self-composition",
        t("An input for a self-composition", "自复合的输入"),
        t(
          "To solve $f(f(x)) = 13$ with $f(x) = 3x - 2$, work backward, undoing the outer function first: $f(u) = 13$ gives $u = 5$, and $f(x) = 5$ gives $x = \\frac{7}{3}$. Or expand: $f(f(x)) = 3(3x - 2) - 2 = 9x - 8$, and $9x - 8 = 13$ gives the same $x = \\frac{7}{3}$. Stopping at $u = 5$ answers $f(x) = 13$, not $f(f(x)) = 13$.\n\n> **Watch out.** $f(f(x))$ is neither $2f(x)$ nor $(f(x))^{2}$: with $f(x) = 3x - 2$, $f(f(2)) = f(4) = 10$, while $2f(2) = 8$ and $(f(2))^{2} = 16$.",
          "解 $f(f(x)) = 13$，其中 $f(x) = 3x - 2$：可以倒推，先还原外层函数：由 $f(u) = 13$ 得 $u = 5$，再由 $f(x) = 5$ 得 $x = \\frac{7}{3}$。也可以展开：$f(f(x)) = 3(3x - 2) - 2 = 9x - 8$，由 $9x - 8 = 13$ 得到同样的 $x = \\frac{7}{3}$。停在 $u = 5$ 解的是 $f(x) = 13$，而不是 $f(f(x)) = 13$。\n\n> **注意。** $f(f(x))$ 既不是 $2f(x)$，也不是 $(f(x))^{2}$：设 $f(x) = 3x - 2$，$f(f(2)) = f(4) = 10$，而 $2f(2) = 8$，$(f(2))^{2} = 16$。",
        ),
        (rng) => {
          const a = rng.pick([-3, -2, 2, 3, 4]);
          const b = nonzero(rng, 6);
          const f = linearFn(a, b);
          const x = rng.int(-5, 5);
          const u = f.f(x);
          const v = f.f(u);
          return numberProblem({
            prompt: t(
              `If $f(x) = ${f.latex}$, for what value of $x$ is $f(f(x)) = ${v}$?`,
              `若 $f(x) = ${f.latex}$，当 $x$ 取何值时 $f(f(x)) = ${v}$？`,
            ),
            answer: x,
            solveFor: "x",
            mistakes: [
              why(
                u,
                `This is $u = f(x)$, the input of the outer $f$; one more step, $f(x) = ${u}$, gives $x$.`,
                `这是 $u = f(x)$，即外层 $f$ 的输入；还要再解一步 $f(x) = ${u}$ 才得到 $x$。`,
              ),
              why(
                f.f(v),
                `This applies $f$ to $${v}$ instead of undoing it: $f(${v}) = ${f.f(v)}$.`,
                `这是把 $f$ 作用在 $${v}$ 上，而不是还原 $f$：$f(${v}) = ${f.f(v)}$。`,
              ),
              why(
                -x,
                `The sign is wrong: $f(f(${-x})) = f(${f.f(-x)}) = ${f.f(f.f(-x))}$, not $${v}$.`,
                `符号错了：$f(f(${-x})) = f(${f.f(-x)}) = ${f.f(f.f(-x))}$，不是 $${v}$。`,
              ),
            ].filter(firsts),
            solution: t(
              `Work backward, undoing the outer $f$ first.\n\n**Step 1: undo the outer $f$.** Write $u = f(x)$. Then $f(u) = ${v}$ means $${poly([a, "u"], [b, ""])} = ${v}$, so $u = ${u}$.\n\n**Step 2: undo the inner $f$.** $f(x) = ${u}$ means $${f.latex} = ${u}$, so $x = ${x}$.\n\n**Check.** $f(${x}) = ${f.at(x)} = ${u}$ and $f(${u}) = ${f.at(u)} = ${v}$.`,
              `倒推，先还原外层的 $f$。\n\n**第一步：还原外层的 $f$。** 设 $u = f(x)$。$f(u) = ${v}$ 即 $${poly([a, "u"], [b, ""])} = ${v}$，所以 $u = ${u}$。\n\n**第二步：还原内层的 $f$。** $f(x) = ${u}$ 即 $${f.latex} = ${u}$，所以 $x = ${x}$。\n\n**检验。** $f(${x}) = ${f.at(x)} = ${u}$，$f(${u}) = ${f.at(u)} = ${v}$。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "Let $f(x) = x + 3$ and $g(x) = 2x$. To find $f(g(f(1)))$, start inside: $f(1) = 4$, then $g(4) = 8$, then $f(8) = 11$.\n\nCheck: $f(g(f(x))) = 2(x + 3) + 3 = 2x + 9$, and at $x = 1$ this is $11$.\n\nIn this lesson we evaluate compositions of three functions from the inside out, and we work backward to find the input that a function composed with itself sends to a given value.",
    "设 $f(x) = x + 3$，$g(x) = 2x$。求 $f(g(f(1)))$ 时从里层开始：$f(1) = 4$，再 $g(4) = 8$，最后 $f(8) = 11$。\n\n检验：$f(g(f(x))) = 2(x + 3) + 3 = 2x + 9$，$x = 1$ 时等于 $11$。\n\n本课我们由内向外求三个函数复合的值，并倒推求出使函数与自身复合后得到给定值的输入。",
  ),
};

// ---------------------------------------------------------------------------
// Nonstandard recurrences

/** Recurrence is a rule of the recurrence problems: its LaTeX and its next term from the previous two and the index. */
interface Recurrence {
  readonly latex: string;
  readonly next: (prev: number, prev2: number, n: number) => number;
  readonly show: (prev: number, prev2: number, n: number) => string;
}

/** twoTermRecurrences are rules built from the two previous terms for constants p and q. */
function twoTermRecurrences(p: number, q: number): Recurrence[] {
  return [
    {
      latex: `a_{n} = ${poly([1, "a_{n-1}"], [p, "a_{n-2}"])}`,
      next: (x, y) => x + p * y,
      show: (x, y) => `${paren(x)} ${p < 0 ? "-" : "+"} ${Math.abs(p) === 1 ? "" : Math.abs(p)}${Math.abs(p) === 1 ? paren(y) : `(${y})`}`,
    },
    {
      latex: "a_{n} = a_{n-1} \\cdot a_{n-2}",
      next: (x, y) => x * y,
      show: (x, y) => `(${x})(${y})`,
    },
    {
      latex: `a_{n} = a_{n-1} - a_{n-2} ${q < 0 ? "-" : "+"} ${Math.abs(q)}`,
      next: (x, y) => x - y + q,
      show: (x, y) => `${paren(x)} - ${paren(y)} ${q < 0 ? "-" : "+"} ${Math.abs(q)}`,
    },
  ];
}

/** indexRecurrences are rules built from the previous term and the index n for a constant p. */
function indexRecurrences(p: number): Recurrence[] {
  return [
    { latex: `a_{n} = n \\cdot a_{n-1} - ${p}`, next: (x, _, n) => n * x - p, show: (x, _, n) => `${n}(${x}) - ${p}` },
    { latex: `a_{n} = a_{n-1} + n^{2}`, next: (x, _, n) => x + n * n, show: (x, _, n) => `${paren(x)} + ${n}^{2}` },
    { latex: `a_{n} = (a_{n-1})^{2} - ${p}`, next: (x) => x * x - p, show: (x) => `(${x})^{2} - ${p}` },
    { latex: `a_{n} = 2a_{n-1} - n`, next: (x, _, n) => 2 * x - n, show: (x, _, n) => `2(${x}) - ${n}` },
  ];
}

/** computingTermsFromNonstandardRecurrences computes terms of recurrences that are neither arithmetic nor geometric. */
export const computingTermsFromNonstandardRecurrences: TopicDef = {
  ...topic(
    "computing-terms-from-nonstandard-recurrences",
    t("Computing Terms From Nonstandard Recurrences", "由非标准递推式计算项"),
    t(
      "Compute terms of a sequence defined by a rule that uses the two previous terms, or the previous term and its position, one term at a time.",
      "对用前两项、或用前一项及其位置定义的数列，逐项计算各项。",
    ),
    ["recursive-sequences"],
    ["HSF.IF.A.3"],
    [
      kp(
        "rules-using-two-previous-terms",
        t("Rules using two previous terms", "用前两项的递推式"),
        t(
          "A rule such as $a_{n} = a_{n-1} + 2a_{n-2}$ needs two starting terms. With $a_{1} = 1$ and $a_{2} = 3$: $a_{3} = 3 + 2(1) = 5$, $a_{4} = 5 + 2(3) = 11$, $a_{5} = 11 + 2(5) = 21$. Write each term down before computing the next, and keep track of which term is $a_{n-1}$ and which is $a_{n-2}$.\n\n> **Watch out.** In $a_{4} = a_{3} + 2a_{2}$ the doubled term is $a_{2} = 3$, two places back: $5 + 2(3) = 11$, not $3 + 2(5) = 13$.",
          "像 $a_{n} = a_{n-1} + 2a_{n-2}$ 这样的规则需要两个初始项。设 $a_{1} = 1$，$a_{2} = 3$：$a_{3} = 3 + 2(1) = 5$，$a_{4} = 5 + 2(3) = 11$，$a_{5} = 11 + 2(5) = 21$。每算出一项就记下来再算下一项，并分清哪一项是 $a_{n-1}$、哪一项是 $a_{n-2}$。\n\n> **注意。** 在 $a_{4} = a_{3} + 2a_{2}$ 中，乘以 $2$ 的是往前两位的 $a_{2} = 3$：$5 + 2(3) = 11$，不是 $3 + 2(5) = 13$。",
        ),
        (rng) => {
          const rule = rng.pick(twoTermRecurrences(rng.pick([-2, -1, 2, 3]), nonzero(rng, 4)));
          const [a1, a2] = rule.latex.includes("cdot") ? [rng.pick([-2, -1, 2]), rng.pick([-2, 2, 3])] : [rng.int(-4, 5), rng.int(-4, 5)];
          const target = rule.latex.includes("cdot") ? rng.int(4, 5) : rng.int(5, 6);
          const terms = [a1, a2];
          for (let n = 3; n <= target; n++) terms.push(rule.next(terms[n - 2]!, terms[n - 3]!, n));
          const answer = terms[target - 1]!;
          const swapped = [a1, a2];
          for (let n = 3; n <= target; n++) swapped.push(rule.next(swapped[n - 3]!, swapped[n - 2]!, n));
          const work = terms.slice(2).map((v, i) => `a_{${i + 3}} = ${rule.show(terms[i + 1]!, terms[i]!, i + 3)} = ${v}`);
          return numberProblem({
            prompt: t(
              `A sequence has $a_{1} = ${a1}$, $a_{2} = ${a2}$ and $${rule.latex}$ for $n \\ge 3$. What is $a_{${target}}$?`,
              `数列满足 $a_{1} = ${a1}$，$a_{2} = ${a2}$，且当 $n \\ge 3$ 时 $${rule.latex}$。$a_{${target}}$ 是多少？`,
            ),
            answer,
            mistakes: [
              why(
                swapped[target - 1]!,
                "This swaps the roles of $a_{n-1}$ and $a_{n-2}$ in the rule; $a_{n-1}$ is the term just before.",
                "这里把规则中 $a_{n-1}$ 和 $a_{n-2}$ 的位置弄反了；$a_{n-1}$ 是紧挨着的前一项。",
              ),
              why(
                terms[target - 2]!,
                `This is $a_{${target - 1}}$, one term short of $a_{${target}}$.`,
                `这是 $a_{${target - 1}}$，比 $a_{${target}}$ 少算了一项。`,
              ),
              why(
                rule.next(answer, terms[target - 2]!, target + 1),
                `This is $a_{${target + 1}}$, one term past $a_{${target}}$.`,
                `这是 $a_{${target + 1}}$，比 $a_{${target}}$ 多算了一项。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: start from the two given terms.** $a_{1} = ${a1}$ and $a_{2} = ${a2}$; in $${rule.latex}$, $a_{n-1}$ is the term just before and $a_{n-2}$ the one before that.\n\n**Step 2: compute one term at a time.**${steps(...work)}**Check.** The list $${terms.join(", ")}$ has $${target}$ terms, and its last term is $a_{${target}} = ${answer}$.`,
              `**第一步：从给出的两项开始。** $a_{1} = ${a1}$，$a_{2} = ${a2}$；在 $${rule.latex}$ 中，$a_{n-1}$ 是紧挨着的前一项，$a_{n-2}$ 是再前一项。\n\n**第二步：逐项计算。**${steps(...work)}**检验。** 数列 $${terms.join(", ")}$ 共 $${target}$ 项，最后一项是 $a_{${target}} = ${answer}$。`,
            ),
          });
        },
      ),
      kp(
        "rules-using-the-position",
        t("Rules using the position", "用项的位置的递推式"),
        t(
          "Some rules use the position $n$ as well as the previous term. For $a_{n} = n \\cdot a_{n-1} - 1$ with $a_{1} = 2$: $a_{2} = 2(2) - 1 = 3$, $a_{3} = 3(3) - 1 = 8$, $a_{4} = 4(8) - 1 = 31$. Use the position of the term being computed, not of the previous one.\n\n> **Watch out.** For $a_{3}$ the position is $n = 3$: $a_{3} = 3(3) - 1 = 8$, not $2(3) - 1 = 5$.",
          "有些规则除了前一项还用到位置 $n$。对于 $a_{n} = n \\cdot a_{n-1} - 1$，$a_{1} = 2$：$a_{2} = 2(2) - 1 = 3$，$a_{3} = 3(3) - 1 = 8$，$a_{4} = 4(8) - 1 = 31$。要用正在计算的这一项的位置，而不是前一项的位置。\n\n> **注意。** 算 $a_{3}$ 时位置是 $n = 3$：$a_{3} = 3(3) - 1 = 8$，不是 $2(3) - 1 = 5$。",
        ),
        (rng) => {
          const rule = rng.pick(indexRecurrences(rng.int(1, 3)));
          const squares = rule.latex.includes("^{2} -");
          const a1 = squares ? rng.int(1, 3) : rng.int(-3, 5);
          const target = squares ? 3 : rng.int(4, 5);
          const terms = [a1];
          for (let n = 2; n <= target; n++) terms.push(rule.next(terms[n - 2]!, 0, n));
          const answer = terms[target - 1]!;
          // The slip of using the previous position n - 1.
          const shifted = [a1];
          for (let n = 2; n <= target; n++) shifted.push(rule.next(shifted[n - 2]!, 0, n - 1));
          const work = terms.slice(1).map((v, i) => `a_{${i + 2}} = ${rule.show(terms[i]!, 0, i + 2)} = ${v}`);
          return numberProblem({
            prompt: t(
              `A sequence has $a_{1} = ${a1}$ and $${rule.latex}$ for $n \\ge 2$. What is $a_{${target}}$?`,
              `数列满足 $a_{1} = ${a1}$，且当 $n \\ge 2$ 时 $${rule.latex}$。$a_{${target}}$ 是多少？`,
            ),
            answer,
            mistakes: [
              why(
                shifted[target - 1]!,
                "This uses the position of the previous term, $n - 1$, in place of $n$; each term uses its own position.",
                "这里用了前一项的位置 $n - 1$ 代替 $n$；每一项要用它自己的位置。",
              ),
              why(
                terms[target - 2]!,
                `This is $a_{${target - 1}}$, one term short of $a_{${target}}$.`,
                `这是 $a_{${target - 1}}$，比 $a_{${target}}$ 少算了一项。`,
              ),
              why(
                rule.next(answer, 0, target + 1),
                `This is $a_{${target + 1}}$, one term past $a_{${target}}$.`,
                `这是 $a_{${target + 1}}$，比 $a_{${target}}$ 多算了一项。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: read the rule.** In $${rule.latex}$, $n$ is the position of the term being computed, so $a_{2}$ uses $n = 2$, $a_{3}$ uses $n = 3$, and so on.\n\n**Step 2: compute one term at a time.**${steps(...work)}**Check.** The list $${terms.join(", ")}$ has $${target}$ terms, and its last term is $a_{${target}} = ${answer}$.`,
              `**第一步：读懂规则。** 在 $${rule.latex}$ 中，$n$ 是正在计算的这一项的位置，所以 $a_{2}$ 用 $n = 2$，$a_{3}$ 用 $n = 3$，依此类推。\n\n**第二步：逐项计算。**${steps(...work)}**检验。** 数列 $${terms.join(", ")}$ 共 $${target}$ 项，最后一项是 $a_{${target}} = ${answer}$。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "A sequence has $a_{1} = 2$, $a_{2} = 3$ and $a_{n} = a_{n-1} \\cdot a_{n-2} - 1$. Compute one term at a time: $a_{3} = 3(2) - 1 = 5$, $a_{4} = 5(3) - 1 = 14$, $a_{5} = 14(5) - 1 = 69$.\n\nCheck: $a_{5}$ must use the two terms just before it, $a_{4} = 14$ and $a_{3} = 5$, and $14 \\cdot 5 - 1 = 69$.\n\nIn this lesson we compute terms of sequences whose rule uses the two previous terms, or the previous term and its position.",
    "数列满足 $a_{1} = 2$，$a_{2} = 3$，$a_{n} = a_{n-1} \\cdot a_{n-2} - 1$。逐项计算：$a_{3} = 3(2) - 1 = 5$，$a_{4} = 5(3) - 1 = 14$，$a_{5} = 14(5) - 1 = 69$。\n\n检验：$a_{5}$ 要用紧挨着它的两项 $a_{4} = 14$ 和 $a_{3} = 5$，而 $14 \\cdot 5 - 1 = 69$。\n\n本课我们计算由前两项、或由前一项及其位置定义的数列的项。",
  ),
};

// ---------------------------------------------------------------------------
// Eventual dominance

/** Growth is a function of the dominance problems: its LaTeX and the rank of its growth, higher growing faster. */
interface Growth {
  readonly latex: string;
  readonly rank: number;
  /** p is the coefficient a of a·x^k, or the divisor c of b^x / c. */
  readonly p: number;
  /** q is the exponent k of a·x^k, or the base b of b^x / c. */
  readonly q: number;
}

/** power is a·x^k. */
const power = (a: number, k: number): Growth => ({ latex: poly([a, k === 1 ? "x" : `x^{${k}}`]), rank: k, p: a, q: k });

/** exponential is b^x / c, ranked above every power and by its base. */
const exponential = (b: number, c: number): Growth => ({
  latex: c === 1 ? `${b}^{x}` : `\\frac{${b}^{x}}{${c}}`,
  rank: 10 + b,
  p: c,
  q: b,
});

/** gcd is the greatest common divisor of two positive integers. */
const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

/** ratio writes n / d in lowest terms as a coefficient, and nothing when it is 1. */
const ratio = (n: number, d: number) => {
  const [m, e] = [n / gcd(n, d), d / gcd(n, d)];
  return m === e ? "" : e === 1 ? `${m}` : `\\frac{${m}}{${e}}`;
};

/** decidingWhichFunctionEventuallyExceedsTheOthers compares how fast powers and exponentials grow. */
export const decidingWhichFunctionEventuallyExceedsTheOthers: TopicDef = {
  ...topic(
    "deciding-which-function-eventually-exceeds-the-others",
    t("Deciding Which Function Eventually Exceeds the Others", "判断哪个函数最终超过其他函数"),
    t(
      "Decide which of several functions is greatest for all large inputs, and find the first whole number at which an exponential function overtakes a power.",
      "判断几个函数中哪一个在输入足够大时最大，并求出指数函数第一次超过幂函数的整数。",
    ),
    ["quadratic-vs-exponential-models"],
    ["HSF.LE.A.3"],
    [
      kp(
        "the-eventual-winner",
        t("The eventual winner", "最终的胜者"),
        t(
          "For large $x$, growth type matters more than coefficients. An exponential $b^{x}$ with $b > 1$ eventually exceeds every power of $x$, however large its coefficient; among powers, the higher exponent wins, so $x^{3}$ eventually exceeds $1000x^{2}$ (once $x > 1000$); among exponentials, the larger base wins. A large coefficient only delays the crossing.\n\n> **Watch out.** Do not judge by the value at a small input: at $x = 10$, $1000x^{2} = 100000$ is far above $x^{3} = 1000$, yet from $x = 1001$ on $x^{3}$ is the larger.",
          "当 $x$ 很大时，增长的类型比系数更重要。底数 $b > 1$ 的指数函数 $b^{x}$ 最终会超过任何 $x$ 的幂，不论幂的系数多大；幂函数之间，指数高的胜出，所以 $x^{3}$ 最终会超过 $1000x^{2}$（当 $x > 1000$ 时）；指数函数之间，底数大的胜出。大系数只会推迟交点出现的时间。\n\n> **注意。** 不要只看较小输入时的值：$x = 10$ 时 $1000x^{2} = 100000$ 远大于 $x^{3} = 1000$，但从 $x = 1001$ 起 $x^{3}$ 更大。",
        ),
        (rng) => {
          const coef = () => rng.pick([10, 50, 100, 500, 1000]);
          const ks = rng.sample([1, 2, 3, 4], 3).sort((x, y) => x - y);
          const fns: Growth[] = [power(coef(), ks[0]!), power(coef(), ks[1]!)];
          if (rng.bool(0.6)) {
            const [b1, b2] = rng.sample([2, 3, 5], 2).sort((x, y) => x - y) as [number, number];
            fns.push(exponential(b1, rng.pick([1, 100, 1000])));
            fns.push(rng.bool() ? exponential(b2, rng.pick([1000, 10000])) : power(coef(), ks[2]!));
          } else {
            fns.push(power(coef(), ks[2]!), power(rng.pick([1, 2]), ks[2]! + 1));
          }
          const named = rng.shuffle(fns).map((g, i) => ({ ...g, name: ["f", "g", "h", "k"][i]! }));
          const best = named.reduce((a, b) => (b.rank > a.rank ? b : a));
          const label = (g: (typeof named)[number]): Text => t(`$${g.name}(x) = ${g.latex}$`, `$${g.name}(x) = ${g.latex}$`);
          const list = named.map((g) => `$${g.name}(x) = ${g.latex}$`);
          const others = named.filter((g) => g !== best);
          const runner = others.reduce((a, b) => (b.rank > a.rank ? b : a));
          const exps = named.filter((g) => g.rank > 10);
          const pows = named.filter((g) => g.rank < 10);
          const names = (gs: typeof named, zh: boolean) =>
            gs.length === 0 ? (zh ? "无" : "none") : gs.map((g) => `$${g.name}$`).join(zh ? "、" : ", ");
          const reasons: Reason[] = others.map((g) =>
            g.rank > 10
              ? [
                  label(g).en,
                  `$${g.name}(x)$ is an exponential with base $${g.q}$, smaller than the base $${best.q}$ of $${best.name}(x)$, so it falls behind.`,
                  `$${g.name}(x)$ 是底数为 $${g.q}$ 的指数函数，底数小于 $${best.name}(x)$ 的底数 $${best.q}$，所以会落后。`,
                ]
              : best.rank > 10
                ? [
                    label(g).en,
                    `$${g.name}(x)$ is a power of $x$; the exponential $${best.name}(x)$ eventually exceeds it, whatever the coefficient $${g.p}$.`,
                    `$${g.name}(x)$ 是 $x$ 的幂；不论系数 $${g.p}$ 多大，指数函数 $${best.name}(x)$ 最终都会超过它。`,
                  ]
                : [
                    label(g).en,
                    `$${g.name}(x)$ has exponent $${g.q}$, lower than the exponent $${best.q}$ of $${best.name}(x)$, so it is eventually passed despite its coefficient $${g.p}$.`,
                    `$${g.name}(x)$ 的次数是 $${g.q}$，低于 $${best.name}(x)$ 的次数 $${best.q}$，所以尽管系数为 $${g.p}$，最终还是会被超过。`,
                  ],
          );
          const check =
            runner.rank > 10
              ? t(
                  `**Check.** $\\frac{${best.name}(x)}{${runner.name}(x)} = ${ratio(runner.p, best.p)}\\left(\\frac{${best.q}}{${runner.q}}\\right)^{x}$, which grows without bound because $\\frac{${best.q}}{${runner.q}} > 1$.`,
                  `**检验。** $\\frac{${best.name}(x)}{${runner.name}(x)} = ${ratio(runner.p, best.p)}\\left(\\frac{${best.q}}{${runner.q}}\\right)^{x}$，因为 $\\frac{${best.q}}{${runner.q}} > 1$，这个比值会无限增大。`,
                )
              : best.rank > 10
                ? t(
                    `**Check.** From $x$ to $x + 1$, $${best.name}(x)$ is multiplied by $${best.q}$, while $${runner.name}(x)$ is multiplied by $\\left(\\frac{x + 1}{x}\\right)^{${runner.q}}$, which gets closer to $1$ as $x$ grows and so falls below $${best.q}$.`,
                    `**检验。** 从 $x$ 到 $x + 1$，$${best.name}(x)$ 乘以 $${best.q}$，而 $${runner.name}(x)$ 乘以 $\\left(\\frac{x + 1}{x}\\right)^{${runner.q}}$；随着 $x$ 增大，这个因数越来越接近 $1$，于是小于 $${best.q}$。`,
                  )
                : t(
                    `**Check.** For $x > 0$, $${best.latex} > ${runner.latex}$ exactly when $x > ${runner.p / best.p}$, and each lower power is passed in the same way once $x$ is large enough.`,
                    `**检验。** 当 $x > 0$ 时，$${best.latex} > ${runner.latex}$ 当且仅当 $x > ${runner.p / best.p}$；次数更低的幂在 $x$ 足够大时也同样被超过。`,
                  );
          return reasoned(
            pickChoice(
              rng,
              t(
                `Which of these functions is greater than the other three for all sufficiently large values of $x$? ${list.join(", ")}`,
                `当 $x$ 足够大时，下列哪个函数的值大于其他三个？${list.join("，")}`,
              ),
              label(best),
              others.map(label),
              t(
                `**Step 1: sort the functions by type.** Exponentials: ${names(exps, false)}. Powers of $x$: ${names(pows, false)}.\n\n**Step 2: compare.** ${
                  best.rank > 10
                    ? `An exponential with base greater than $1$ eventually exceeds every power of $x$${exps.length > 1 ? ", and of two exponentials the one with the larger base wins" : ""}. So $${best.name}(x) = ${best.latex}$ is eventually the greatest, whatever the coefficients.`
                    : `There is no exponential, so the highest power of $x$ wins, whatever the coefficients: $${best.name}(x) = ${best.latex}$ is eventually the greatest.`
                }\n\n${check.en}`,
                `**第一步：按类型把函数分类。** 指数函数：${names(exps, true)}。$x$ 的幂：${names(pows, true)}。\n\n**第二步：比较。** ${
                  best.rank > 10
                    ? `底数大于 $1$ 的指数函数最终会超过任何 $x$ 的幂${exps.length > 1 ? "，两个指数函数中底数大的胜出" : ""}。所以不论系数如何，$${best.name}(x) = ${best.latex}$ 最终最大。`
                    : `这里没有指数函数，所以不论系数如何，$x$ 的最高次幂胜出：$${best.name}(x) = ${best.latex}$ 最终最大。`
                }\n\n${check["zh-CN"]}`,
              ),
            ),
            reasons,
          );
        },
      ),
      kp(
        "where-an-exponential-overtakes",
        t("Where an exponential overtakes", "指数函数在何处反超"),
        t(
          "To find the first whole number $n$ where $2^{n} > 10n$, make a table: $2^{5} = 32 < 50$, $2^{6} = 64 > 60$, and from there on the exponential stays ahead. So the first such $n$ is $6$. At small inputs the power may be ahead; the exponential only overtakes later.\n\n> **Watch out.** Keep the factor $n$ on the right: solving $2^{n} > 10$ gives $n = 4$, but $2^{4} = 16$ is less than $10(4) = 40$.",
          "要求使 $2^{n} > 10n$ 的第一个正整数 $n$，可以列表：$2^{5} = 32 < 50$，$2^{6} = 64 > 60$，此后指数函数一直领先。所以第一个这样的 $n$ 是 $6$。在输入较小时幂函数可能领先，指数函数要稍后才反超。\n\n> **注意。** 右边的因数 $n$ 不能丢：解 $2^{n} > 10$ 得 $n = 4$，但 $2^{4} = 16$ 小于 $10(4) = 40$。",
        ),
        (rng) => {
          const b = rng.pick([2, 3]);
          const k = rng.pick([1, 2]);
          const c =
            k === 1
              ? rng.pick(b === 2 ? [3, 4, 5, 6, 8, 10, 12, 16, 20, 25, 30] : [5, 10, 15, 20, 30, 50, 100])
              : rng.pick(b === 2 ? [1, 2, 3, 4, 5, 8, 10] : [3, 5, 10, 20, 50, 100]);
          const g = (n: number) => c * n ** k;
          // For these constants b^n ≤ g(n) at n = 2, and b^n / g(n) increases from n = 3 on, so the first crossing is final.
          let n = 2;
          while (b ** n <= g(n)) n++;
          const powLatex = poly([c, k === 1 ? "n" : "n^{2}"]);
          return numberProblem({
            prompt: t(
              `What is the smallest whole number $n \\ge 2$ for which $${b}^{n} > ${powLatex}$?`,
              `使 $${b}^{n} > ${powLatex}$ 成立的最小整数 $n \\ge 2$ 是多少？`,
            ),
            answer: n,
            mistakes: [
              why(
                n - 1,
                `At $n = ${n - 1}$, $${b}^{${n - 1}} = ${b ** (n - 1)}$ is not greater than $${g(n - 1)}$.`,
                `$n = ${n - 1}$ 时 $${b}^{${n - 1}} = ${b ** (n - 1)}$ 并不大于 $${g(n - 1)}$。`,
              ),
              why(
                n + 1,
                `The inequality holds at $n = ${n + 1}$, but it already holds at $n = ${n}$, which is smaller.`,
                `$n = ${n + 1}$ 时不等式成立，但 $n = ${n}$ 时已经成立，而且更小。`,
              ),
              why(
                Math.ceil(Math.log(c) / Math.log(b)),
                `This compares $${b}^{n}$ with $${c}$ alone and drops the factor $${k === 1 ? "n" : "n^{2}"}$ on the right.`,
                `这是只拿 $${b}^{n}$ 和 $${c}$ 比较，丢掉了右边的因数 $${k === 1 ? "n" : "n^{2}"}$。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: tabulate both sides near the crossing.**${steps(`${b}^{${n - 1}} = ${b ** (n - 1)} \\le ${g(n - 1)}`)}So $n = ${n - 1}$ does not work.\n\n**Step 2: the first whole number that works.**${steps(`${b}^{${n}} = ${b ** n} > ${g(n)}`)}From $n = ${n}$ on, the exponential stays ahead, so the answer is $${n}$.\n\n**Check.** One step further, $${b}^{${n + 1}} = ${b ** (n + 1)} > ${g(n + 1)}$: the exponential's lead keeps growing.`,
              `**第一步：在交点附近列出两边的值。**${steps(`${b}^{${n - 1}} = ${b ** (n - 1)} \\le ${g(n - 1)}`)}所以 $n = ${n - 1}$ 不成立。\n\n**第二步：第一个成立的整数。**${steps(`${b}^{${n}} = ${b ** n} > ${g(n)}`)}从 $n = ${n}$ 起指数函数一直领先，所以答案是 $${n}$。\n\n**检验。** 再往后一步，$${b}^{${n + 1}} = ${b ** (n + 1)} > ${g(n + 1)}$：指数函数的领先越来越大。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "Compare $f(x) = 100x^{2}$ and $g(x) = 2^{x}$. At $x = 10$, $f = 10000$ and $g = 1024$; at $x = 14$, $f = 19600$ and $g = 16384$; at $x = 15$, $f = 22500$ and $g = 32768$. The exponential overtakes at $x = 15$ and stays ahead.\n\nCheck: at $x = 16$, $f = 25600$ while $g = 65536$; each step doubles $g$ but raises $f$ by much less.\n\nIn this lesson we decide which of several functions is eventually the greatest, and find the first whole number at which an exponential overtakes a power.",
    "比较 $f(x) = 100x^{2}$ 和 $g(x) = 2^{x}$。$x = 10$ 时 $f = 10000$，$g = 1024$；$x = 14$ 时 $f = 19600$，$g = 16384$；$x = 15$ 时 $f = 22500$，$g = 32768$。指数函数在 $x = 15$ 处反超，并一直领先。\n\n检验：$x = 16$ 时 $f = 25600$，而 $g = 65536$；每走一步 $g$ 翻倍，$f$ 却增加得少得多。\n\n本课我们判断几个函数中哪一个最终最大，并求出指数函数第一次超过幂函数的整数。",
  ),
};

/** actFundamentalsFunctionTopics are the ACT Math Fundamentals function topics. */
export const actFundamentalsFunctionTopics: TopicDef[] = [
  solvingExponentialEquationsWithAQuadraticExponent,
  reasoningWithNestedFunctionComposition,
  computingTermsFromNonstandardRecurrences,
  decidingWhichFunctionEventuallyExceedsTheOthers,
];
